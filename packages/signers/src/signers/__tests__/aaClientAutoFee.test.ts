/**
 * AAClient "auto" fees are estimated with the fee attached.
 *
 * A simulation without a fee amount skips the chain's fee deduction (about
 * 18k gas in uxion, about 26k in IBC denoms), so cosmjs's single-pass "auto"
 * estimate ran out of gas on small transactions. AAClient re-simulates with
 * the first-pass fee and sizes the gas limit from the second estimate.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { SigningCosmWasmClient } from "@cosmjs/cosmwasm";
import { calculateFee, GasPrice, type StdFee } from "@cosmjs/stargate";
import { Decimal } from "@cosmjs/math";
import type { AASigner } from "../../interfaces";

vi.mock("@cosmjs/tendermint-rpc", () => ({
  Comet38Client: { connect: vi.fn().mockResolvedValue({}) },
}));

import { AAClient } from "../utils/client";

const SENDER = "xion1z53wwe7md6cewz9sqwqzn0aavpaun0gw0exn2r";
const PRICE = GasPrice.fromString("0.001uxion");
// Measured on xion-testnet-2 for a 1uxion send.
const EMPTY_FEE_GAS = 51_698;
const FEE_GAS = 69_491;

const msgs = [
  {
    typeUrl: "/cosmos.bank.v1beta1.MsgSend",
    value: {
      fromAddress: SENDER,
      toAddress: SENDER,
      amount: [{ denom: "uxion", amount: "1" }],
    },
  },
];

async function setup(gasPrice: unknown = PRICE) {
  const client = await AAClient.connectWithSigner(
    "https://rpc.example",
    {} as AASigner,
    { gasPrice: gasPrice as GasPrice },
  );
  const simulate = vi
    .spyOn(client, "simulate")
    .mockImplementation(async (_signer, _messages, _memo, fee?: StdFee) =>
      fee ? FEE_GAS : EMPTY_FEE_GAS,
    );
  const broadcast = vi
    .spyOn(SigningCosmWasmClient.prototype, "signAndBroadcast")
    .mockResolvedValue({ code: 0 } as Awaited<
      ReturnType<SigningCosmWasmClient["signAndBroadcast"]>
    >);
  const broadcastSync = vi
    .spyOn(SigningCosmWasmClient.prototype, "signAndBroadcastSync")
    .mockResolvedValue("HASH");
  return { client, simulate, broadcast, broadcastSync };
}

describe('AAClient "auto" fee', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("re-simulates with the first-pass fee and signs with the second estimate", async () => {
    const { client, simulate, broadcast } = await setup();

    await client.signAndBroadcast(SENDER, msgs, "auto", "memo");

    expect(simulate).toHaveBeenCalledTimes(2);
    expect(simulate.mock.calls[0][3]).toBeUndefined();
    expect(simulate.mock.calls[1][3]).toEqual(
      calculateFee(Math.ceil(EMPTY_FEE_GAS * 1.4), PRICE),
    );
    expect(broadcast).toHaveBeenCalledWith(
      SENDER,
      msgs,
      calculateFee(Math.ceil(FEE_GAS * 1.4), PRICE),
      "memo",
      undefined,
    );
  });

  it("treats a number as the multiplier", async () => {
    const { client, broadcast } = await setup();

    await client.signAndBroadcast(SENDER, msgs, 1.3);

    const fee = broadcast.mock.calls[0][2] as StdFee;
    expect(fee.gas).toBe(String(Math.ceil(FEE_GAS * 1.3)));
  });

  it("does the same for signAndBroadcastSync", async () => {
    const { client, simulate, broadcastSync } = await setup();

    await expect(
      client.signAndBroadcastSync(SENDER, msgs, "auto"),
    ).resolves.toBe("HASH");

    expect(simulate).toHaveBeenCalledTimes(2);
    expect(broadcastSync.mock.calls[0][2]).toEqual(
      calculateFee(Math.ceil(FEE_GAS * 1.4), PRICE),
    );
  });

  it("passes an explicit fee through without simulating", async () => {
    const { client, simulate, broadcast } = await setup();
    const fee: StdFee = {
      amount: [{ denom: "uxion", amount: "300" }],
      gas: "300000",
    };

    await client.signAndBroadcast(SENDER, msgs, fee);

    expect(simulate).not.toHaveBeenCalled();
    expect(broadcast.mock.calls[0][2]).toBe(fee);
  });

  it("leaves a dynamic gas price to cosmjs", async () => {
    const { client, simulate, broadcast } = await setup({
      denom: "uxion",
      minGasPrice: new GasPrice(Decimal.fromUserInput("0.001", 3), "uxion"),
    });

    await client.signAndBroadcast(SENDER, msgs, "auto");

    expect(simulate).not.toHaveBeenCalled();
    expect(broadcast.mock.calls[0][2]).toBe("auto");
  });

  it("leaves a missing gas price to cosmjs's own error", async () => {
    const { client, simulate, broadcast } = await setup(null);

    await client.signAndBroadcast(SENDER, msgs, "auto");

    expect(simulate).not.toHaveBeenCalled();
    expect(broadcast.mock.calls[0][2]).toBe("auto");
  });
});
