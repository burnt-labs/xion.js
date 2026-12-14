/**
 * Utilities for converting user-facing indexer configs to AccountIndexerConfig
 *
 * These utilities are generic and work with any user-facing indexer config type
 * that matches the shape of the discriminated union (DaoDao or Subquery).
 */

import type {
  UserIndexerConfig,
  AccountIndexerConfig,
} from "../../types/indexer";
import type { SmartAccountContractConfig } from "../../types";

/**
 * Convert user-facing indexer config to internal AccountIndexerConfig
 * Handles type conversion and derives codeId from smartAccountContract for Subquery indexers
 *
 * @param indexerConfig - User-facing indexer configuration
 * @param smartAccountContract - Smart account contract config (required for Subquery codeId)
 * @returns AccountIndexerConfig for use with account strategies, or undefined if no indexer config
 * @throws Error if Subquery indexer is used without codeId in smartAccountContract,
 *         or if `type` is missing or unknown
 */
export function convertIndexerConfig(
  indexerConfig: UserIndexerConfig | undefined,
  smartAccountContract?: SmartAccountContractConfig,
): AccountIndexerConfig | undefined {
  if (!indexerConfig) {
    return undefined;
  }

  if (indexerConfig.type === "daodao") {
    return {
      type: "daodao" as const,
      url: indexerConfig.url,
      chainId: indexerConfig.chainId,
      ...(indexerConfig.timeout !== undefined && {
        timeout: indexerConfig.timeout,
      }),
    };
  }

  // Handle Subquery indexer
  if (indexerConfig.type === "subquery") {
    if (!smartAccountContract?.codeId) {
      throw new Error(
        "Code ID is required when using Subquery indexer. Provide smartAccountContract with codeId.",
      );
    }
    return {
      type: "subquery" as const,
      url: indexerConfig.url,
      codeId: smartAccountContract.codeId,
    };
  }

  throw new Error(
    `Unsupported indexer type ${JSON.stringify((indexerConfig as { type?: unknown }).type)}: set indexer.type to "daodao" or "subquery".`,
  );
}
