---
title: Embedded authentication controls must preserve host form submission
type: gotcha
scope: "packages/abstraxion-react/**"
confidence: 1.0
sources: [441]
updated: 2026-12-30
---
`AbstraxionEmbed` can be nested inside a consumer's form; its login action must not submit that form.
In the checked-out component, the login button omits `type`, while `handleLogin` only calls `login().catch(console.error)`; native form submission therefore remains enabled. The modal close button already uses `type="button"`.
PR #441 proposes making the login control explicitly `type="button"`; do not assume that open fix is already present.
The existing integration test clicks the login button outside a form, so checking that `login()` ran does not detect this bug.
For embedded auth control changes, exercise a surrounding form: login should run without submission, while a separate real submit button must still submit.
