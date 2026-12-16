import { customAccountFromAny, getRpcClient } from "./utils";
import {
  estimateFeeWithFeeAttached,
  feeForSimulation,
} from "@burnt-labs/signers";
import {
  DeliverTxResponse,
  SigningCosmWasmClient,
  SigningCosmWasmClientOptions,
} from "@cosmjs/cosmwasm";
import {
  AccountData,
  EncodeObject,
  encodePubkey,
  OfflineSigner,
} from "@cosmjs/proto-signing";
import {
  type Account,
  createProtobufRpcClient,
  GasPrice,
  type SignerData,
  type StdFee,
  Coin,
} from "@cosmjs/stargate";
import { AuthInfo, TxRaw } from "cosmjs-types/cosmos/tx/v1beta1/tx";
import { MsgExec } from "cosmjs-types/cosmos/authz/v1beta1/tx";
import { CometClient, HttpEndpoint } from "@cosmjs/tendermint-rpc";
import { Uint53 } from "@cosmjs/math";
import { encodeSecp256k1Pubkey } from "@cosmjs/amino";
import {
  ServiceClientImpl,
  SimulateRequest,
} from "cosmjs-types/cosmos/tx/v1beta1/service";
import { SignMode } from "cosmjs-types/cosmos/tx/signing/v1beta1/signing";

export interface GranteeSignerOptions {
  readonly granterAddress: string;
  readonly granteeAddress: string;
  readonly treasuryAddress?: string;
}

/**
 * CosmJS 0.39 also accepts a `DynamicGasPriceConfig` (Osmosis fee market) as
 * `gasPrice`. XION has a fixed minimum gas price and this client computes
 * "auto" fees itself, so it keeps taking a plain `GasPrice`.
 */
export type GranteeSignerClientOptions = Omit<
  SigningCosmWasmClientOptions,
  "gasPrice"
> & {
  readonly gasPrice?: GasPrice;
};

export class GranteeSignerClient extends SigningCosmWasmClient {
  protected readonly granterAddress: string;
  private readonly _granteeAddress: string;
  private readonly _signer: OfflineSigner;
  private readonly _gasPrice?: GasPrice;
  private readonly _treasury?: string;
  private readonly _defaultGasMultiplier = 1.4; // cosmjs 0.32.4 default

  public get granteeAddress(): string {
    return this._granteeAddress;
  }

  public async getGranteeAccountData(): Promise<AccountData | undefined> {
    return this._signer.getAccounts().then((accounts) => {
      for (const account of accounts) {
        if (account.address === this._granteeAddress) {
          return account;
        }
      }
    });
  }

  public static async connectWithSigner(
    endpoint: string | HttpEndpoint,
    signer: OfflineSigner,
    options: GranteeSignerClientOptions & GranteeSignerOptions,
  ): Promise<GranteeSignerClient> {
    const tmClient = await getRpcClient(endpoint);
    return GranteeSignerClient.createWithSigner(tmClient, signer, options);
  }

  public static createWithSigner(
    cometClient: CometClient,
    signer: OfflineSigner,
    options: GranteeSignerClientOptions & GranteeSignerOptions,
  ): GranteeSignerClient {
    return new GranteeSignerClient(cometClient, signer, options);
  }

  protected constructor(
    cometClient: CometClient | undefined,
    signer: OfflineSigner,
    {
      granterAddress,
      granteeAddress,
      gasPrice,
      treasuryAddress,
      ...options
    }: GranteeSignerClientOptions & GranteeSignerOptions,
  ) {
    super(cometClient, signer, { ...options, gasPrice });
    if (granterAddress === undefined) {
      throw new Error("granterAddress is required");
    }
    this.granterAddress = granterAddress;

    if (granteeAddress === undefined) {
      throw new Error("granteeAddress is required");
    }
    this._granteeAddress = granteeAddress;
    this._gasPrice = gasPrice;
    this._treasury = treasuryAddress;
    this._signer = signer;
  }

  public async getAccount(searchAddress: string): Promise<Account | null> {
    const account =
      await this.forceGetQueryClient().auth.account(searchAddress);
    if (!account) {
      return null;
    }
    return customAccountFromAny(account);
  }

  public async getAllBalances(address: string): Promise<readonly Coin[]> {
    return this.forceGetQueryClient().bank.allBalances(address);
  }

  private transformForMsgExec(
    signerAddress: string,
    messages: readonly EncodeObject[],
  ): { signerAddress: string; messages: readonly EncodeObject[] } {
    if (signerAddress === this.granterAddress) {
      signerAddress = this.granteeAddress;

      messages = [
        {
          typeUrl: "/cosmos.authz.v1beta1.MsgExec",
          value: MsgExec.fromPartial({
            grantee: this.granteeAddress,
            msgs: messages.map((msg) => this.registry.encodeAsAny(msg)),
          }),
        },
      ];
    }

    return { signerAddress, messages };
  }

  /**
   * Simulates the transaction and returns the gas it used.
   *
   * Without `fee` the simulated AuthInfo carries only the granter, so the
   * chain skips fee deduction and the estimate leaves out its gas (about 18k
   * for uxion, about 26k for IBC denoms). Pass the fee the transaction will
   * pay to include it; `signAndBroadcast` with `"auto"` or a multiplier does
   * this itself.
   */
  public async simulate(
    signerAddress: string,
    messages: readonly EncodeObject[],
    memo: string | undefined,
    feeGranter?: string,
    fee?: StdFee,
  ): Promise<number> {
    const {
      signerAddress: transformedSignerAddress,
      messages: transformedMessages,
    } = this.transformForMsgExec(signerAddress, messages);

    const { sequence } = await this.getSequence(transformedSignerAddress);
    const accountFromSigner = (await this._signer.getAccounts()).find(
      (account) => account.address === transformedSignerAddress,
    );

    if (!accountFromSigner) {
      throw new Error("No account found.");
    }

    const pubkey = encodeSecp256k1Pubkey(accountFromSigner.pubkey);

    const queryClient = this.getQueryClient();
    if (!queryClient) {
      throw new Error("Couldn't get query client");
    }

    const rpc = createProtobufRpcClient(queryClient);
    const queryService = new ServiceClientImpl(rpc);

    const authInfo = AuthInfo.fromPartial({
      fee: feeForSimulation(fee, feeGranter),
      signerInfos: [
        {
          publicKey: encodePubkey(pubkey),
          modeInfo: {
            single: {
              mode: SignMode.SIGN_MODE_DIRECT,
            },
          },
          sequence: BigInt(sequence),
        },
      ],
    });
    const authInfoBytes = AuthInfo.encode(authInfo).finish();

    const txBodyEncodeObject = {
      typeUrl: "/cosmos.tx.v1beta1.TxBody",
      value: {
        messages: transformedMessages,
        memo: memo,
      },
    };
    const bodyBytes = this.registry.encode(txBodyEncodeObject);

    const tx = TxRaw.fromPartial({
      bodyBytes,
      authInfoBytes,
      signatures: [new Uint8Array([10])],
    });

    const request = SimulateRequest.fromPartial({
      txBytes: TxRaw.encode(tx).finish(),
    });

    const { gasInfo } = await queryService.Simulate(request);

    if (!gasInfo) {
      throw new Error("No gas info returned");
    }

    return Uint53.fromString(gasInfo.gasUsed.toString()).toNumber();
  }

  public async signAndBroadcast(
    signerAddress: string,
    messages: readonly EncodeObject[],
    fee: StdFee | "auto" | number,
    memo = "",
  ): Promise<DeliverTxResponse> {
    const {
      signerAddress: transformedSignerAddress,
      messages: transformedMessages,
    } = this.transformForMsgExec(signerAddress, messages);

    let usedFee: StdFee;

    const granter = this._treasury ? this._treasury : this.granterAddress;

    if (fee == "auto" || typeof fee === "number") {
      if (!this._gasPrice) {
        throw new Error(
          "Gas price must be set in the client options when auto gas is used",
        );
      }
      const multiplier =
        typeof fee == "number" ? fee : this._defaultGasMultiplier;
      // Two passes: the second simulation carries the fee from the first, so
      // the estimate includes the gas the chain spends deducting it.
      usedFee = await estimateFeeWithFeeAttached(
        (simFee) =>
          this.simulate(
            transformedSignerAddress,
            transformedMessages,
            memo,
            granter,
            simFee,
          ),
        this._gasPrice,
        multiplier,
        { granter },
      );
    } else {
      usedFee = { ...fee, granter };
    }

    const txRaw = await this.sign(
      transformedSignerAddress,
      transformedMessages,
      usedFee,
      memo,
      undefined,
    );
    const txBytes = TxRaw.encode(txRaw).finish();
    return this.broadcastTx(
      txBytes,
      this.broadcastTimeoutMs,
      this.broadcastPollIntervalMs,
    );
  }

  public async sign(
    signerAddress: string,
    messages: readonly EncodeObject[],
    fee: StdFee,
    memo: string,
    explicitSignerData?: SignerData,
  ): Promise<TxRaw> {
    // Figure out if the signerAddress is a granter
    if (signerAddress === this.granterAddress) {
      signerAddress = this.granteeAddress;
      // Wrap the signerAddress in a MsgExec
      messages = [
        {
          typeUrl: "/cosmos.authz.v1beta1.MsgExec",
          value: MsgExec.fromPartial({
            grantee: signerAddress,
            msgs: messages.map((msg) => this.registry.encodeAsAny(msg)),
          }),
        },
      ];
    }

    return super.sign(signerAddress, messages, fee, memo, explicitSignerData);
  }
}
