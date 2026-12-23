import { describe, expect, it, vi } from "vitest";
import {
  fromBech32,
  normalizeBech32,
  toBech32,
  validateBech32Address,
} from "../hex-validation";

// A fresh npm install can resolve @scure/base 2.5.1. The workspace override
// still permits Infinity, so enforce the consumer's limit check in this test.
vi.mock(import("@cosmjs/encoding"), async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    fromBech32(address: string, limit = Infinity) {
      if (!Number.isSafeInteger(limit)) throw new RangeError("invalid limit");
      return actual.fromBech32(address, limit);
    },
  };
});

describe("Bech32 compatibility with a strict decoder", () => {
  const bytes = new Uint8Array(32).fill(42);
  const account = toBech32("xion", bytes);

  it("decodes, validates and normalizes smart accounts with a finite limit", () => {
    expect(fromBech32(account)).toEqual({ prefix: "xion", data: bytes });
    expect(fromBech32(account, Infinity).data).toEqual(bytes);
    expect(normalizeBech32(account.toUpperCase())).toBe(account);
    expect(() =>
      validateBech32Address(account, "account", "xion"),
    ).not.toThrow();
  });

  it("preserves explicit limits and rejects invalid checksums and prefixes", () => {
    expect(fromBech32(account, account.length).data).toEqual(bytes);
    expect(() => fromBech32(account, account.length - 1)).toThrow();
    const corrupt = account.slice(0, -1) + (account.endsWith("q") ? "p" : "q");
    expect(() => fromBech32(corrupt)).toThrow();
    expect(() => normalizeBech32(corrupt)).toThrow();
    expect(() => validateBech32Address(account, "account", "cosmos")).toThrow(
      /expected prefix/,
    );
  });
});
