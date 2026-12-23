# AGENTS.md

## Dashboard messaging

- Use `MessageTarget.XION_IFRAME` for dashboard iframe request targets, including React Native WebView bridge envelopes; its wire value is `"xion_iframe"`, not `"XION_IFRAME"`. When changing either transport, add or update a regression test that checks the serialized request target is `"xion_iframe"`.

## React Native crypto

- When changing React Native crypto setup, explicitly assign a crypto implementation exposing `pbkdf2` to `global.quickCrypto` before wallet KDF operations; do not rely on calling `install()` alone. The core wallet reads `global.quickCrypto.pbkdf2`, not `global.crypto`.

## Learned rules

<!-- tribunal:learned-rules:start -->

- Import Bech32 decoding and normalization from `@burnt-labs/signers` in SDK consumers (use `crypto/hex-validation` within signers), rather than directly from `@cosmjs/encoding`; preserve the wrapper's finite decode bound and explicit-limit behavior, and retain the strict-decoder regression coverage in `packages/signers/src/crypto/__tests__/bech32-compat.test.ts`.
- Preserve `pnpm verify:npm-train:release` after every successful or failed publication attempt, including reruns with no new versions; require verified downloadable tarballs, not just registry manifests, and retain the 15-minute propagation window while failing immediately on invalid tarball metadata or integrity mismatches.

- Tribunal's data for this repository (review guidance, memory notes and feedback records) is kept at https://github.com/burnt-labs/xion.js/tree/tribunal/data; what is kept and who can read it: https://github.com/burnt-labs/tribunal/blob/main/docs/data-policy.md. It is private: ask a Tribunal maintainer for read access.

<!-- tribunal:learned-rules:end -->
