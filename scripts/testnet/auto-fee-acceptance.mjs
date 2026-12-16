#!/usr/bin/env node
/**
 * Testnet acceptance for "auto" fees in GranteeSignerClient.
 *
 * A simulation without a fee amount skips the chain's fee deduction (about
 * 18k gas in uxion, about 26k in IBC denoms), so a 1uxion send estimated that
 * way and multiplied by 1.4 ran out of gas. This sends three such
 * transactions with `fee: "auto"` and the default 1.4 multiplier, through
 * the built @burnt-labs/abstraxion-core:
 *
 *   1. a 1uxion send, fee granted by the granter, paid in uxion;
 *   2. the same send, fee granted by a treasury contract;
 *   3. the same send, fee granted by the granter, paid in IBC USDC.
 *
 * For each it prints both simulations, the gas limit, the gas used and the
 * limit a single empty-fee simulation would have produced.
 *
 * Setup: the granter (MNEMONIC, a funded classic account) grants a fresh
 * session key the treasury's authz grants and a one-hour fee allowance, then
 * calls the treasury's deploy_fee_grant, as the dashboard does. The session
 * key is thrown away afterwards; the authz grants and the granter's allowance
 * expire after an hour.
 *
 * Usage (after `pnpm build`):
 *   MNEMONIC_FILE=/path/to/mnemonic node scripts/testnet/auto-fee-acceptance.mjs
 *
 * Env: MNEMONIC or MNEMONIC_FILE (required), RPC_URL, TREASURY, IBC_FEE_DENOM.
 * The granter needs some uxion and some IBC_FEE_DENOM; the treasury needs
 * uxion and a grant config the granter can satisfy.
 */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

// Load the built packages and their dependencies from abstraxion-core, which
// has them installed. CommonJS, because the ESM build's deep imports need a
// bundler.
const coreDir = new URL("../../packages/abstraxion-core/", import.meta.url);
const require = createRequire(new URL("package.json", coreDir));

const { GranteeSignerClient } = require("./dist/index.js");
const { DirectSecp256k1HdWallet } = require("@cosmjs/proto-signing");
const { GasPrice, calculateFee } = require("@cosmjs/stargate");
const { SigningCosmWasmClient } = require("@cosmjs/cosmwasm");
const { MsgGrant } = require("cosmjs-types/cosmos/authz/v1beta1/tx");
const {
  MsgGrantAllowance,
} = require("cosmjs-types/cosmos/feegrant/v1beta1/tx");
const {
  BasicAllowance,
} = require("cosmjs-types/cosmos/feegrant/v1beta1/feegrant");
const { MsgExecuteContract } = require("cosmjs-types/cosmwasm/wasm/v1/tx");

const RPC_URL =
  process.env.RPC_URL ?? "https://rpc.xion-testnet-2.burnt.com:443";
// The treasury the xion.js integration tests use on xion-testnet-2.
const TREASURY =
  process.env.TREASURY ??
  "xion1sv6kdau6mvjlzkthdhpcl53e8zmhaltmgzz9jhxgkxhmpymla9gqrh0knw";
// USDC from Noble, accepted by the globalfee params at 0.005.
const IBC_FEE_DENOM =
  process.env.IBC_FEE_DENOM ??
  "ibc/6490A7EAB61059BFC1CDDEB05917DD70BDF3A611654162A1A47DB930D40D8AF4";
const MULTIPLIER = 1.4;

const mnemonic = (
  process.env.MNEMONIC ??
  (process.env.MNEMONIC_FILE
    ? readFileSync(process.env.MNEMONIC_FILE, "utf8")
    : "")
).trim();
if (!mnemonic) {
  console.error("Set MNEMONIC or MNEMONIC_FILE to a funded testnet account.");
  process.exit(2);
}

const granterWallet = await DirectSecp256k1HdWallet.fromMnemonic(mnemonic, {
  prefix: "xion",
});
const [{ address: granter }] = await granterWallet.getAccounts();
const sessionWallet = await DirectSecp256k1HdWallet.generate(24, {
  prefix: "xion",
});
const [{ address: grantee }] = await sessionWallet.getAccounts();
console.log(`granter  ${granter}\ngrantee  ${grantee}\ntreasury ${TREASURY}`);

// --- Setup: grants from the granter, as the dashboard creates them ---------
const granterClient = await SigningCosmWasmClient.connectWithSigner(
  RPC_URL,
  granterWallet,
  { gasPrice: GasPrice.fromString("0.001uxion") },
);
const expiration = {
  seconds: BigInt(Math.floor(Date.now() / 1000) + 3600),
  nanos: 0,
};
const typeUrls = await granterClient.queryContractSmart(TREASURY, {
  grant_config_type_urls: {},
});
const grantMsgs = [];
for (const msgTypeUrl of typeUrls) {
  const config = await granterClient.queryContractSmart(TREASURY, {
    grant_config_by_type_url: { msg_type_url: msgTypeUrl },
  });
  grantMsgs.push({
    typeUrl: "/cosmos.authz.v1beta1.MsgGrant",
    value: MsgGrant.fromPartial({
      granter,
      grantee,
      grant: {
        authorization: {
          typeUrl: config.authorization.type_url,
          value: Buffer.from(config.authorization.value, "base64"),
        },
        expiration,
      },
    }),
  });
}
const setupMsgs = [
  ...grantMsgs,
  {
    typeUrl: "/cosmos.feegrant.v1beta1.MsgGrantAllowance",
    value: MsgGrantAllowance.fromPartial({
      granter,
      grantee,
      allowance: {
        typeUrl: "/cosmos.feegrant.v1beta1.BasicAllowance",
        value: BasicAllowance.encode(
          BasicAllowance.fromPartial({ expiration }),
        ).finish(),
      },
    }),
  },
  {
    typeUrl: "/cosmwasm.wasm.v1.MsgExecuteContract",
    value: MsgExecuteContract.fromPartial({
      sender: granter,
      contract: TREASURY,
      msg: Buffer.from(
        JSON.stringify({
          deploy_fee_grant: { authz_granter: granter, authz_grantee: grantee },
        }),
      ),
      funds: [],
    }),
  },
];
// Setup is not under test; give it a wide margin.
const setup = await granterClient.signAndBroadcast(granter, setupMsgs, 2);
if (setup.code !== 0) {
  throw new Error(`setup failed: ${setup.rawLog}`);
}
console.log(`setup    ${setup.transactionHash} (${setup.gasUsed} gas)\n`);

// --- The three sends --------------------------------------------------------
const sendOneUxion = [
  {
    typeUrl: "/cosmos.bank.v1beta1.MsgSend",
    value: {
      fromAddress: granter,
      toAddress: granter,
      amount: [{ denom: "uxion", amount: "1" }],
    },
  },
];

async function run(label, gasPrice, treasuryAddress) {
  const client = await GranteeSignerClient.connectWithSigner(
    RPC_URL,
    sessionWallet,
    {
      granterAddress: granter,
      granteeAddress: grantee,
      treasuryAddress,
      gasPrice: GasPrice.fromString(gasPrice),
    },
  );
  const estimates = [];
  const simulate = client.simulate.bind(client);
  client.simulate = async (...args) => {
    const gas = await simulate(...args);
    estimates.push(gas);
    return gas;
  };

  const result = await client.signAndBroadcast(granter, sendOneUxion, "auto");
  const [emptyFeeGas, withFeeGas] = estimates;
  const singlePassLimit = Math.round(emptyFeeGas * MULTIPLIER);
  const ok = result.code === 0;
  console.log(
    [
      `${ok ? "PASS" : "FAIL"} ${label}`,
      `  tx                ${result.transactionHash}`,
      `  code              ${result.code}${ok ? "" : ` ${result.rawLog}`}`,
      `  simulate, no fee  ${emptyFeeGas}`,
      `  simulate, fee     ${withFeeGas}`,
      `  gas limit         ${result.gasWanted}`,
      `  gas used          ${result.gasUsed}`,
      `  single-pass limit ${singlePassLimit}${
        singlePassLimit < Number(result.gasUsed)
          ? " (would run out of gas)"
          : ""
      }`,
      `  fee               ${calculateFee(Number(result.gasWanted), GasPrice.fromString(gasPrice)).amount.map((c) => c.amount + c.denom)}`,
    ].join("\n"),
  );
  client.disconnect();
  return ok;
}

const results = [
  await run("1uxion send, granter pays in uxion", "0.001uxion"),
  await run("1uxion send, treasury pays in uxion", "0.001uxion", TREASURY),
  await run("1uxion send, granter pays in IBC USDC", `0.005${IBC_FEE_DENOM}`),
];
granterClient.disconnect();
process.exit(results.every(Boolean) ? 0 : 1);
