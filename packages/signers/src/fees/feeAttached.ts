import { calculateFee, GasPrice, StdFee } from "@cosmjs/stargate";
import { Fee } from "cosmjs-types/cosmos/tx/v1beta1/tx";

/**
 * Builds the AuthInfo `Fee` for a simulation. With no fee it carries only
 * `granter`, which is what clients have always sent; with a fee it carries
 * the amount, gas limit and granter the signed transaction will carry.
 */
export function feeForSimulation(fee?: StdFee, granter?: string): Fee {
  return Fee.fromPartial({
    granter: granter ?? fee?.granter,
    amount: fee?.amount.map(({ denom, amount }) => ({ denom, amount })),
    gasLimit: fee ? BigInt(fee.gas) : undefined,
  });
}

/**
 * Runs one simulation of the transaction being estimated. With `fee`
 * undefined it simulates as clients always have (no fee amount); with a fee
 * it must put that fee (amount, gas limit and granter) into the simulated
 * transaction's AuthInfo.
 */
export type SimulateWithFee = (fee?: StdFee) => Promise<number>;

export interface FeeAttachedEstimateOptions {
  /** Fee granter to carry on both passes and on the returned fee. */
  readonly granter?: string;
  /**
   * Rounds `estimate * multiplier` to a whole gas limit. Defaults to
   * `Math.round`; cosmjs clients use `Math.ceil`.
   */
  readonly roundGas?: (gas: number) => number;
}

/**
 * Estimates an "auto" fee with the fee attached to the simulation.
 *
 * A simulation sent without a fee amount never runs the ante handler's fee
 * deduction, but the delivered transaction does. On XION that costs about
 * 18k gas for uxion and about 26k gas for IBC (feeabs) denoms, so on small
 * transactions an empty-fee estimate times the usual 1.4 multiplier runs out
 * of gas.
 *
 * First pass: simulate with no fee amount and price `estimate * multiplier`
 * at `gasPrice`. Second pass: simulate again with that fee attached and size
 * the gas limit from the second estimate. The first estimate is kept as a
 * floor in case the second ever comes back lower.
 */
export async function estimateFeeWithFeeAttached(
  simulate: SimulateWithFee,
  gasPrice: GasPrice,
  multiplier: number,
  options: FeeAttachedEstimateOptions = {},
): Promise<StdFee> {
  const roundGas = options.roundGas ?? Math.round;
  const withGranter = (fee: StdFee): StdFee =>
    options.granter ? { ...fee, granter: options.granter } : fee;

  const firstEstimate = await simulate(undefined);
  const firstFee = withGranter(
    calculateFee(roundGas(firstEstimate * multiplier), gasPrice),
  );

  const secondEstimate = await simulate(firstFee);
  const gasLimit = roundGas(
    Math.max(firstEstimate, secondEstimate) * multiplier,
  );
  return withGranter(calculateFee(gasLimit, gasPrice));
}
