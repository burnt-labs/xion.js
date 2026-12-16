/**
 * Fee and gas calculation utilities for transaction construction
 */

export {
  formatGasPrice,
  getGasCalculation,
  type GasCalculationConfig,
} from "./gas";

export {
  estimateFeeWithFeeAttached,
  feeForSimulation,
  type FeeAttachedEstimateOptions,
  type SimulateWithFee,
} from "./feeAttached";
