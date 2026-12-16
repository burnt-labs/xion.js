/**
 * "auto" fees are estimated with the fee attached.
 *
 * A simulation without a fee amount skips the chain's fee deduction (about
 * 18k gas in uxion, about 26k in IBC denoms), so an empty-fee estimate times
 * 1.4 ran out of gas on small transactions. These tests run
 * GranteeSignerClient's real simulate, sign and encode path; only the RPC
 * transport and the broadcast are faked.
 */
import { describe, it, expect, vi } from "vitest";
import { sha256 } from "@cosmjs/crypto";
import { DirectSecp256k1Wallet, encodePubkey } from "@cosmjs/proto-signing";
import { encodeSecp256k1Pubkey } from "@cosmjs/amino";
import { calculateFee, GasPrice, type StdFee } from "@cosmjs/stargate";
import type { CometClient } from "@cosmjs/tendermint-rpc";
import { BaseAccount } from "cosmjs-types/cosmos/auth/v1beta1/auth";
import {
  QueryAccountRequest,
  QueryAccountResponse,
} from "cosmjs-types/cosmos/auth/v1beta1/query";
import {
  SimulateRequest,
  SimulateResponse,
} from "cosmjs-types/cosmos/tx/v1beta1/service";
import { AuthInfo, Fee, TxRaw } from "cosmjs-types/cosmos/tx/v1beta1/tx";
import { GranteeSignerClient } from "../GranteeSignerClient";

const CHAIN_ID = "xion-testnet-2";
const GRANTER =
  "xion1sv6kdau6mvjlzkthdhpcl53e8zmhaltmgzz9jhxgkxhmpymla9gqrh0knw";
const TREASURY =
  "xion10f7l88m0afqzwvfcnzrd2rxk5z9mzwxkzlvlg36fu2yqqxgxh4nsvncw7f";
const USDC =
  "ibc/6490A7EAB61059BFC1CDDEB05917DD70BDF3A611654162A1A47DB930D40D8AF4";

// Measured on xion-testnet-2 for a 1uxion send: 51,698 gas with no fee, 69,491 with a uxion fee,
// 78,003 with an IBC USDC fee; delivered 76,626.
const EMPTY_FEE_GAS = 51_698;
const UXION_FEE_GAS = 69_491;
const USDC_FEE_GAS = 78_003;

/** Answers Simulate by whether the simulated AuthInfo carries a fee amount. */
function fakeCometClient(
  accounts: Map<string, BaseAccount>,
  simulatedFees: Fee[],
): CometClient {
  return {
    abciQuery: async ({ path, data }: { path: string; data: Uint8Array }) => {
      if (path === "/cosmos.auth.v1beta1.Query/Account") {
        const { address } = QueryAccountRequest.decode(data);
        const account = accounts.get(address);
        if (!account) {
          return { code: 22, log: "account not found", height: 100 };
        }
        return {
          code: 0,
          log: "",
          height: 100,
          value: QueryAccountResponse.encode({
            account: {
              typeUrl: "/cosmos.auth.v1beta1.BaseAccount",
              value: BaseAccount.encode(account).finish(),
            },
          }).finish(),
        };
      }
      if (path === "/cosmos.tx.v1beta1.Service/Simulate") {
        const { txBytes } = SimulateRequest.decode(data);
        const { authInfoBytes } = TxRaw.decode(txBytes);
        const fee = AuthInfo.decode(authInfoBytes).fee ?? Fee.fromPartial({});
        simulatedFees.push(fee);
        const denom = fee.amount[0]?.denom;
        const gasUsed =
          denom === undefined
            ? EMPTY_FEE_GAS
            : denom === "uxion"
              ? UXION_FEE_GAS
              : USDC_FEE_GAS;
        return {
          code: 0,
          log: "",
          height: 100,
          value: SimulateResponse.encode(
            SimulateResponse.fromPartial({
              gasInfo: { gasUsed: BigInt(gasUsed), gasWanted: 0n },
            }),
          ).finish(),
        };
      }
      throw new Error(`unexpected query ${path}`);
    },
    status: async () => ({ nodeInfo: { network: CHAIN_ID } }),
    disconnect: () => undefined,
  } as unknown as CometClient;
}

async function setup(gasPrice: string, treasuryAddress?: string) {
  const privkey = sha256(new TextEncoder().encode("eng-2229 session key"));
  const wallet = await DirectSecp256k1Wallet.fromKey(privkey, "xion");
  const [grantee] = await wallet.getAccounts();
  const accounts = new Map([
    [
      grantee.address,
      BaseAccount.fromPartial({
        address: grantee.address,
        pubKey: encodePubkey(encodeSecp256k1Pubkey(grantee.pubkey)),
        accountNumber: 7n,
        sequence: 3n,
      }),
    ],
  ]);
  const simulatedFees: Fee[] = [];
  const client = GranteeSignerClient.createWithSigner(
    fakeCometClient(accounts, simulatedFees),
    wallet,
    {
      granterAddress: GRANTER,
      granteeAddress: grantee.address,
      gasPrice: GasPrice.fromString(gasPrice),
      treasuryAddress,
    },
  );
  const broadcast = vi
    .spyOn(client, "broadcastTx")
    .mockResolvedValue({ code: 0 } as Awaited<
      ReturnType<typeof client.broadcastTx>
    >);
  return { client, simulatedFees, broadcast };
}

const sendOneUxion = [
  {
    typeUrl: "/cosmos.bank.v1beta1.MsgSend",
    value: {
      fromAddress: GRANTER,
      toAddress: GRANTER,
      amount: [{ denom: "uxion", amount: "1" }],
    },
  },
];

function broadcastFee(broadcast: ReturnType<typeof vi.spyOn>): Fee {
  const txBytes = broadcast.mock.calls[0][0] as Uint8Array;
  const fee = AuthInfo.decode(TxRaw.decode(txBytes).authInfoBytes).fee;
  if (!fee) throw new Error("broadcast tx has no fee");
  return fee;
}

describe('GranteeSignerClient "auto" fee', () => {
  it("re-simulates with the first-pass fee and the granter in AuthInfo", async () => {
    const { client, simulatedFees } = await setup("0.001uxion");

    await client.signAndBroadcast(GRANTER, sendOneUxion, "auto");

    expect(simulatedFees).toHaveLength(2);
    const [first, second] = simulatedFees;
    expect(first.amount).toEqual([]);
    expect(first.granter).toBe(GRANTER);

    const firstPassFee = calculateFee(
      Math.round(EMPTY_FEE_GAS * 1.4),
      GasPrice.fromString("0.001uxion"),
    );
    expect(second.amount).toEqual(firstPassFee.amount);
    expect(second.gasLimit).toBe(BigInt(firstPassFee.gas));
    expect(second.granter).toBe(GRANTER);
  });

  it("signs with a gas limit from the second estimate", async () => {
    const { client, broadcast } = await setup("0.001uxion");

    await client.signAndBroadcast(GRANTER, sendOneUxion, "auto");

    const expected: StdFee = calculateFee(
      Math.round(UXION_FEE_GAS * 1.4),
      GasPrice.fromString("0.001uxion"),
    );
    const fee = broadcastFee(broadcast);
    expect(fee.gasLimit).toBe(BigInt(expected.gas));
    expect(fee.amount).toEqual(expected.amount);
    expect(fee.granter).toBe(GRANTER);
    // The single-pass limit (72,377) was below the 76,626 delivered.
    expect(fee.gasLimit).toBeGreaterThan(76_626n);
  });

  it("uses a numeric fee as the multiplier on the second estimate", async () => {
    const { client, broadcast } = await setup("0.001uxion");

    await client.signAndBroadcast(GRANTER, sendOneUxion, 1.6);

    expect(broadcastFee(broadcast).gasLimit).toBe(
      BigInt(Math.round(UXION_FEE_GAS * 1.6)),
    );
  });

  it("carries the treasury as granter on both passes and the signed fee", async () => {
    const { client, simulatedFees, broadcast } = await setup(
      "0.001uxion",
      TREASURY,
    );

    await client.signAndBroadcast(GRANTER, sendOneUxion, "auto");

    expect(simulatedFees.map((f) => f.granter)).toEqual([TREASURY, TREASURY]);
    expect(broadcastFee(broadcast).granter).toBe(TREASURY);
  });

  it("simulates and pays in the gas price denom (IBC USDC)", async () => {
    const { client, simulatedFees, broadcast } = await setup(`0.005${USDC}`);

    await client.signAndBroadcast(GRANTER, sendOneUxion, "auto");

    expect(simulatedFees[1].amount[0].denom).toBe(USDC);
    const fee = broadcastFee(broadcast);
    expect(fee.gasLimit).toBe(BigInt(Math.round(USDC_FEE_GAS * 1.4)));
    expect(fee.amount[0].denom).toBe(USDC);
  });

  it("does not simulate when given an explicit fee", async () => {
    const { client, simulatedFees, broadcast } = await setup("0.001uxion");

    await client.signAndBroadcast(GRANTER, sendOneUxion, {
      amount: [{ denom: "uxion", amount: "200" }],
      gas: "200000",
    });

    expect(simulatedFees).toHaveLength(0);
    expect(broadcastFee(broadcast).gasLimit).toBe(200_000n);
  });

  it("simulate() attaches a fee only when given one", async () => {
    const { client, simulatedFees } = await setup("0.001uxion");
    const grantee = client.granteeAddress;

    await expect(
      client.simulate(grantee, sendOneUxion, "", GRANTER),
    ).resolves.toBe(EMPTY_FEE_GAS);
    await expect(
      client.simulate(grantee, sendOneUxion, "", GRANTER, {
        amount: [{ denom: "uxion", amount: "100" }],
        gas: "100000",
      }),
    ).resolves.toBe(UXION_FEE_GAS);

    expect(simulatedFees[0].amount).toEqual([]);
    expect(simulatedFees[1].amount).toEqual([
      { denom: "uxion", amount: "100" },
    ]);
    expect(simulatedFees[1].gasLimit).toBe(100_000n);
    expect(simulatedFees[1].granter).toBe(GRANTER);
  });
});
