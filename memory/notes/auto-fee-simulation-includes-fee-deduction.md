---
title: Auto fee estimation includes fee deduction through a second simulation
type: gotcha
scope: "packages/{signers,abstraxion-core}/src/**"
confidence: 0.99
sources: [430]
updated: 2026-12-17
---
A fee-less XION simulation omits fee-deduction gas; multiplying that estimate by 1.4 can still underfund small transactions, especially with IBC fee denoms.
`packages/signers/src/fees/feeAttached.ts` provides `estimateFeeWithFeeAttached`: simulate without an amount, price the result, then simulate with that provisional fee in AuthInfo.
Final gas is the rounded multiplier times `max(firstEstimate, secondEstimate)`; second-pass failures propagate rather than falling back to the under-estimate.
`feeForSimulation` carries amount, gas limit and granter; an explicit granter argument takes precedence over the fee's granter.
GranteeSignerClient uses this helper with its treasury-or-account granter and default `Math.round`; AAClient's async and sync broadcasts use `Math.ceil` for static gas prices.
AAClient deliberately delegates dynamic gas pricing to cosmjs's single-pass path; explicit fees bypass this estimator.
When reviewing fee estimation changes, preserve the fee-bearing second pass and granter propagation rather than replacing them with a larger multiplier on an empty-fee simulation.
Evidence: the helper, both client implementations, and `packages/signers/src/fees/__tests__/feeAttached.test.ts` cover the two estimates, denomination, floor, rounding and error propagation.
