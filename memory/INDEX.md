# Team memory index

_Generated; do not edit by hand. Read full notes with memory_read._

## dependency
- **Bech32 decoding uses the signers finite-limit compatibility wrapper** (`bech32-decoding-consumer-compatibility`) ["packages/{signers,abstraxion-core,account-management}/src/**"] — Use `fromBech32` from `@burnt-labs/signers` for account disc

## gotcha
- **Auto fee estimation includes fee deduction through a second simulation** (`auto-fee-simulation-includes-fee-deduction`) ["packages/{signers,abstraxion-core}/src/**"] — A fee-less XION simulation omits fee-deduction gas; multiply
- **Embedded authentication controls must preserve host form submission** (`embedded-auth-controls-preserve-host-form-submission`) ["packages/abstraxion-react/**"] — `AbstraxionEmbed` can be nested inside a consumer's form; it
- **Release verification requires installable npm tarballs after every publish attempt** (`release-verification-requires-installable-tarballs`) ["{scripts/verify-npm-dependency-train.mjs,scripts/__tests__/verify-npm-dependency-train.test.mjs,.github/workflows/release.yml}"] — A listed npm version is not sufficient evidence of an instal

## module
- **DaoDAO type validation tracks the live testnet schema** (`daodao-live-schema-drift-gate`) ["**/*daodao*"] — The DaoDAO schema gate regenerates types from the live `xion
