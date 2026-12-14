/**
 * Unit tests for indexer config conversion
 */

import { describe, it, expect } from "vitest";
import { convertIndexerConfig } from "../indexerConfigUtils";

describe("convertIndexerConfig", () => {
  it("returns undefined without a config", () => {
    expect(convertIndexerConfig(undefined)).toBeUndefined();
  });

  it("passes a DaoDao config through with its chain", () => {
    expect(
      convertIndexerConfig({
        type: "daodao",
        url: "https://daodaoindexer.burnt.com",
        chainId: "xion-mainnet-1",
      }),
    ).toEqual({
      type: "daodao",
      url: "https://daodaoindexer.burnt.com",
      chainId: "xion-mainnet-1",
    });
  });

  it("keeps a DaoDao timeout", () => {
    expect(
      convertIndexerConfig({
        type: "daodao",
        url: "https://daodaoindexer.burnt.com",
        chainId: "xion-mainnet-1",
        timeout: 5000,
      }),
    ).toEqual({
      type: "daodao",
      url: "https://daodaoindexer.burnt.com",
      chainId: "xion-mainnet-1",
      timeout: 5000,
    });
  });

  it("takes the Subquery code ID from the smart account contract", () => {
    expect(
      convertIndexerConfig(
        { type: "subquery", url: "https://sq.example.com" },
        { codeId: 5 } as never,
      ),
    ).toEqual({ type: "subquery", url: "https://sq.example.com", codeId: 5 });
  });

  it("rejects a config without a type", () => {
    expect(() =>
      convertIndexerConfig({ url: "https://indexer.example.com" } as never),
    ).toThrow(/set indexer.type to "daodao" or "subquery"/);
  });
});
