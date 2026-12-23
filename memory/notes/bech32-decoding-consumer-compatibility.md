---
title: Bech32 decoding uses the signers finite-limit compatibility wrapper
type: dependency
scope: "packages/{signers,abstraxion-core,account-management}/src/**"
confidence: 0.99
sources: [438]
updated: 2026-12-23
---
Use `fromBech32` from `@burnt-labs/signers` for account discovery rather than the raw CosmJS decoder.
`packages/signers/src/crypto/hex-validation.ts` maps the default or explicit `Infinity` limit to `Number.MAX_SAFE_INTEGER`, while passing explicit finite limits through unchanged; `normalizeBech32` uses this same wrapper.
CosmJS 0.39's default Infinity conflicts with the safe-integer limit check in consumer-resolved `@scure/base` 2.5.1; the root `@cosmjs/encoding>@scure/base: ~2.2.0` override masks that difference in workspace tests.
`crypto/__tests__/bech32-compat.test.ts` therefore mocks a strict decoder and checks decoding, normalization, explicit limits, checksum rejection and prefix validation.
The wrapper retains CosmJS decoding validation; DAO DAO strategy and AA API address-source callers separately enforce contract payload length and canonical re-encoding, so compatibility fixes must preserve those caller checks.
See [[daodao-live-schema-drift-gate]] for the separate live-schema validation path.
