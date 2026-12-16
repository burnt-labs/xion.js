---
"@burnt-labs/signers": minor
"@burnt-labs/abstraxion-core": minor
"@burnt-labs/abstraxion-js": minor
---

Estimate `"auto"` fees with the fee attached to the simulation.

A simulation without a fee amount skips the chain's fee deduction, which costs about 18k gas in uxion and about 26k in IBC denoms. The delivered transaction pays that gas, so a small transaction estimated that way and multiplied by 1.4 could run out of gas (a 1uxion send paying in IBC USDC did).

- `GranteeSignerClient.signAndBroadcast` and `AAClient.signAndBroadcast` / `signAndBroadcastSync` with `"auto"` or a multiplier now simulate twice: once as before, then again with the resulting fee (and the fee granter) in AuthInfo. The gas limit comes from the second estimate. Explicit `StdFee`s are unchanged.
- `simulate()` on `GranteeSignerClient`, `AAClient` and `RequireSigningClient`, and `simulateWithNilPubkey`, take an optional fee. Without one they return the same estimate as before.
- New in `@burnt-labs/signers`: `estimateFeeWithFeeAttached` and `feeForSimulation`.
- `AAClient` with a dynamic (fee market) gas price keeps the single cosmjs estimate.
