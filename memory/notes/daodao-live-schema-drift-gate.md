---
title: DaoDAO type validation tracks the live testnet schema
type: module
scope: "**/*daodao*"
confidence: 0.99
sources: [427]
updated: 2026-12-13
---
The DaoDAO schema gate regenerates types from the live `xion-testnet-2` indexer, so upstream schema changes can fail otherwise unrelated PRs.
`.github/workflows/daodao-indexer-schema-validation.yml` compares `daodao-indexer-api*` files against a backup and explicitly fails on drift; timestamp metadata is outside that comparison.
The generator fetches the complete `/openapi.json`, not just formulas used by SDK runtime callers.
Regenerate with `pnpm generate:daodao-indexer-types` in `packages/signers`, review the generated changes, and commit them rather than hand-editing the generated interface.
Use the repository generator: it also deduplicates colliding operation keys and updates their path references after running `openapi-typescript`.
Review drift separately from runtime impact: a changed formula in the full generated schema need not have an SDK caller.
