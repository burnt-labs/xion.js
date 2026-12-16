import { describe, it, expect, vi } from "vitest";
import { calculateFee, GasPrice, type StdFee } from "@cosmjs/stargate";
import { estimateFeeWithFeeAttached, feeForSimulation } from "../feeAttached";

const UXION = GasPrice.fromString("0.001uxion");
const USDC = GasPrice.fromString(
  "0.005ibc/6490A7EAB61059BFC1CDDEB05917DD70BDF3A611654162A1A47DB930D40D8AF4",
);

describe("feeForSimulation", () => {
  it("carries only the granter when no fee is given", () => {
    const fee = feeForSimulation(undefined, "xion1granter");
    expect(fee.amount).toEqual([]);
    expect(fee.gasLimit).toBe(0n);
    expect(fee.granter).toBe("xion1granter");
  });

  it("carries amount, gas limit and granter when a fee is given", () => {
    const fee = feeForSimulation({
      amount: [{ denom: "uxion", amount: "73" }],
      gas: "72377",
      granter: "xion1treasury",
    });
    expect(fee.amount).toEqual([{ denom: "uxion", amount: "73" }]);
    expect(fee.gasLimit).toBe(72377n);
    expect(fee.granter).toBe("xion1treasury");
  });

  it("prefers an explicit granter over the fee's", () => {
    const fee = feeForSimulation(
      { amount: [], gas: "1", granter: "xion1fee" },
      "xion1explicit",
    );
    expect(fee.granter).toBe("xion1explicit");
  });
});

describe("estimateFeeWithFeeAttached", () => {
  it("re-simulates with the first-pass fee and sizes gas from the second estimate", async () => {
    // Measured on xion-testnet-2: 51,698 with no fee, 69,491 with a uxion fee.
    const simulate = vi
      .fn<(fee?: StdFee) => Promise<number>>()
      .mockResolvedValueOnce(51_698)
      .mockResolvedValueOnce(69_491);

    const fee = await estimateFeeWithFeeAttached(simulate, UXION, 1.4, {
      granter: "xion1treasury",
    });

    expect(simulate).toHaveBeenCalledTimes(2);
    expect(simulate.mock.calls[0][0]).toBeUndefined();
    expect(simulate.mock.calls[1][0]).toEqual({
      ...calculateFee(Math.round(51_698 * 1.4), UXION),
      granter: "xion1treasury",
    });
    expect(fee).toEqual({
      ...calculateFee(Math.round(69_491 * 1.4), UXION),
      granter: "xion1treasury",
    });
    // Delivered gas for that send was 76,626; the old limit was 72,377.
    expect(Number(fee.gas)).toBeGreaterThan(76_626);
  });

  it("prices the fee in the gas price denom (IBC USDC)", async () => {
    const simulate = vi
      .fn<(fee?: StdFee) => Promise<number>>()
      .mockResolvedValueOnce(51_698)
      .mockResolvedValueOnce(78_003);

    const fee = await estimateFeeWithFeeAttached(simulate, USDC, 1.4);

    expect(simulate.mock.calls[1][0]?.amount[0].denom).toBe(USDC.denom);
    expect(fee).toEqual(calculateFee(Math.round(78_003 * 1.4), USDC));
    expect(fee.granter).toBeUndefined();
  });

  it("never sizes below the first estimate", async () => {
    const simulate = vi
      .fn<(fee?: StdFee) => Promise<number>>()
      .mockResolvedValueOnce(60_000)
      .mockResolvedValueOnce(50_000);

    const fee = await estimateFeeWithFeeAttached(simulate, UXION, 1.4);

    expect(fee.gas).toBe(String(Math.round(60_000 * 1.4)));
  });

  it("uses the caller's rounding", async () => {
    const simulate = vi
      .fn<(fee?: StdFee) => Promise<number>>()
      .mockResolvedValueOnce(10_001)
      .mockResolvedValueOnce(10_001);

    const fee = await estimateFeeWithFeeAttached(simulate, UXION, 1.3, {
      roundGas: Math.ceil,
    });

    expect(fee.gas).toBe(String(Math.ceil(10_001 * 1.3)));
  });

  it("propagates a second-pass failure", async () => {
    const simulate = vi
      .fn<(fee?: StdFee) => Promise<number>>()
      .mockResolvedValueOnce(50_000)
      .mockRejectedValueOnce(new Error("insufficient funds"));

    await expect(
      estimateFeeWithFeeAttached(simulate, UXION, 1.4),
    ).rejects.toThrow("insufficient funds");
  });
});
