# @burnt-labs/abstraxion-react

## 1.0.0-alpha.88

### Patch Changes

- Updated dependencies []:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.9

## 1.0.0-alpha.87

### Minor Changes

- [#432](https://github.com/burnt-labs/xion.js/pull/432) [`a31abea`](https://github.com/burnt-labs/xion.js/commit/a31abead333ff0c5fb56035880430ca91fd695fa) Thanks [@burntbotbot](https://github.com/apps/burntbotbot)! - Say Verona instead of XION in the text users see.
  - `AbstraxionEmbed` in the React and React Native packages labels its login button "Sign in with Verona" by default. An app that sets `loginLabel` keeps its own label.
  - `mainnetChainInfo` and `testnetChainInfo` are named "Verona Mainnet" and "Verona Testnet", and `xionCoin.coinDenom` is `VERONA`. Wallets show these names when they add the chain.
  - `formatCoins`, `formatXionAmount` and the permission descriptions print amounts as "1 VERONA". **If your code compares `coinDenom`, or looks for " XION" at the end of a formatted amount, accept `VERONA` as well.**

  `uxion`, the `xion` address prefix, chain IDs, message targets and every exported name are unchanged.

### Patch Changes

- Updated dependencies []:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.8

## 1.0.0-alpha.86

### Patch Changes

- Updated dependencies [[`c3dbc20`](https://github.com/burnt-labs/xion.js/commit/c3dbc2073692c7f382ea754a9fe15ab9f49c67e8)]:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.7

## 1.0.0-alpha.85

### Patch Changes

- [#412](https://github.com/burnt-labs/xion.js/pull/412) [`0ad5140`](https://github.com/burnt-labs/xion.js/commit/0ad5140363b1936e10a77dd0a03ef59768618153) Thanks [@2xburnt](https://github.com/2xburnt)! - Move to CosmJS 0.39 and carry account numbers as `bigint`, for xion v32 (Cosmos SDK 0.55).

  From v32 on, every new account (new smart accounts and the session keys created at login) gets an account number of at least 2^63. CosmJS 0.36 cannot decode those, so `getAccount`, `getSequence` and signing fail for them.
  - `customAccountFromAny` returns `accountNumber` as a `bigint` for every account type, and `AAClient` and `GranteeSignerClient` sign with the exact number.
  - `@cosmjs/cosmwasm-stargate` is replaced by `@cosmjs/cosmwasm` 0.39 (the old package stops at 0.38). `CosmWasmClient` re-exported from `@burnt-labs/abstraxion-js` now comes from `@cosmjs/cosmwasm`.
  - Breaking for callers: `Account.accountNumber` and `SequenceResponse.accountNumber` are `bigint` (CosmJS 0.39). Do not convert them with `Number()`.
  - `GranteeSignerClient` options keep taking a plain `GasPrice`.
  - CosmJS 0.39.0's `fromBech32` throws with `@scure/base` 2.3.0 or later (cosmos/cosmjs#1982). Until CosmJS ships the fix, apps should pin it, e.g. pnpm `"@cosmjs/encoding>@scure/base": "~2.2.0"` or npm `"overrides": { "@cosmjs/encoding": { "@scure/base": "~2.2.0" } }`.

- Updated dependencies [[`0ad5140`](https://github.com/burnt-labs/xion.js/commit/0ad5140363b1936e10a77dd0a03ef59768618153), [`cf02fd6`](https://github.com/burnt-labs/xion.js/commit/cf02fd6fedbc9c3235e2dc3b3874041035ba5827)]:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.6

## 1.0.0-alpha.84

### Patch Changes

- Updated dependencies [[`ad5dbeb`](https://github.com/burnt-labs/xion.js/commit/ad5dbeb9d039c731e155c402c7f74c4fc4a05b3c)]:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.5

## 1.0.0-alpha.83

### Patch Changes

- Updated dependencies [[`30e9d00`](https://github.com/burnt-labs/xion.js/commit/30e9d00782b99850505e5bb437fb7f59ed8a15b6)]:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.4

## 1.0.0-alpha.82

### Patch Changes

- Updated dependencies []:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.3

## 1.0.0-alpha.81

### Patch Changes

- Updated dependencies []:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.2

## 1.0.0-alpha.80

### Major Changes

- [#369](https://github.com/burnt-labs/xion.js/pull/369) [`4b655df`](https://github.com/burnt-labs/xion.js/commit/4b655df245495ad4d946ee3b5d874361cb97425d) Thanks [@ertemann](https://github.com/ertemann)! - refactor(abstraxion-react): rename from `@burnt-labs/abstraxion`. The React package keeps the JSX/provider/hooks surface; framework-agnostic controllers, strategies, and signing logic move out to the new `@burnt-labs/abstraxion-js` package.

- [#371](https://github.com/burnt-labs/xion.js/pull/371) [`fc68aa7`](https://github.com/burnt-labs/xion.js/commit/fc68aa7c3872ce7121e84298ecc7b9362b359131) Thanks [@ertemann](https://github.com/ertemann)! - `@burnt-labs/ui` is deprecated and not supported in v1.0.0. Its source has been removed from the active workspace; the last published version is `@burnt-labs/ui@1.0.0-alpha.26`. The legacy `<Abstraxion>` modal it powered is fully superseded by the iframe embed in `@burnt-labs/abstraxion-react` (`AbstraxionEmbed` + `AbstraxionProvider`). Consumers should migrate off `@burnt-labs/ui` and use the dashboard iframe embed or app-local UI primitives instead.

  The release checklist will run `npm deprecate @burnt-labs/ui@* "<message>"` manually once v1 ships.

### Patch Changes

- Updated dependencies [[`4b655df`](https://github.com/burnt-labs/xion.js/commit/4b655df245495ad4d946ee3b5d874361cb97425d), [`a4336ec`](https://github.com/burnt-labs/xion.js/commit/a4336ec4d63da10a6973b268246ef733aebd94f2)]:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.1

> **Renamed** from `@burnt-labs/abstraxion`. The package is the same React wrapper; the npm name changed in the v1 line. See the entry below for the alpha that introduced the rename, and the migration note when v1 ships.

## 1.0.0-alpha.79

### Patch Changes

- Updated dependencies [[`6b6a907`](https://github.com/burnt-labs/xion.js/commit/6b6a907230b6c56d151e88a6b7371e13379bd19a)]:
  - @burnt-labs/signers@1.0.0-alpha.9
  - @burnt-labs/abstraxion-core@1.0.0-alpha.70
  - @burnt-labs/account-management@1.0.0-alpha.11

## 1.0.0-alpha.78

### Minor Changes

- [#355](https://github.com/burnt-labs/xion.js/pull/355) [`e466751`](https://github.com/burnt-labs/xion.js/commit/e46675174d71aabd6ff24cc59016713938168ea2) Thanks [@ertemann](https://github.com/ertemann)! - Adopt `@burnt-labs/xion-types` as the source of truth for protobuf and contract types, consolidate the popup/redirect/iframe signing clients into a single `RequireSigningClient`, expose the manage-authenticators flow through the SDK, and tighten the SDK ↔ Dashboard message contract.

  ## Breaking changes (`@burnt-labs/abstraxion-core`)
  - **`IframeMessageType.ADD_AUTHENTICATORS`** and the `DashboardMessageType.ADD_AUTHENTICATORS_*` enum values have been **renamed** to `MANAGE_AUTHENTICATORS` / `MANAGE_AUTHENTICATORS_*` with no backward-compat aliases. These enums are the wire contract between the SDK and the Abstraxion Dashboard; the dashboard bundle on testnet/mainnet must be redeployed before this SDK version is published. The contract probe in `packages/abstraxion/tests/integration/message-contract.integration.test.ts` is the canonical pre-release gate.
  - **`PopupSigningClient`, `RedirectSigningClient`, and `IframeSigningClient` have been removed** and replaced by a single `RequireSigningClient` that handles all three transports behind one interface, including proper transaction simulation. Consumers that imported the per-mode clients directly must switch to `RequireSigningClient`.
  - **Protobuf types are no longer vendored.** All manually generated/kept protobuf and contract types have been removed in favor of `@burnt-labs/xion-types`. Consumers importing protobuf message types from `abstraxion-core` internals must import from `@burnt-labs/xion-types` instead.

  ## Migration to `@burnt-labs/xion-types`
  - `@burnt-labs/xion-types` is pinned to `29.0.0-rc1` across all packages (pnpm override + per-package `dependencies`).
  - `@burnt-labs/signers`: imports `AbstractAccount` and `MsgRegisterAccount` from `xion-types` subpaths; `uint64FromProto` widened to accept `Long | bigint` for cross-boundary compat.
  - `@burnt-labs/account-management`: `GrantConfigByTypeUrl` now extends `GrantConfig` from `xion-types`; the local `Any` interface has been removed and `TreasuryAny` from `xion-types` is used instead. `Params` is re-exported as `TreasuryParamsV2` for forward-compat with the upcoming chain upgrade.
  - `@burnt-labs/abstraxion-core`: adds a `ChainGrant` interface and uses `import type` for authz types from `xion-types`.

  ## New public API — Manage Authenticators flow (`@burnt-labs/abstraxion`)
  - **`useManageAuthenticators()`** — new hook that opens the dashboard manage-authenticators flow (add or remove) in popup, iframe (embedded), and redirect modes. Returns `{ manageAuthenticators, isSupported, manageAuthResult, clearManageAuthResult }`.
  - **`ManageAuthResult`** — exported type for the redirect-mode result (`{ success: true } | { success: false; error: string }`).
  - **`UseManageAuthenticatorsReturn`** — type export for the hook's return shape.

  ## SDK internals (`@burnt-labs/abstraxion-core`)
  - `PopupController.promptManageAuthenticators(signerAddress)` — opens a popup to the dashboard `manage-authenticators` view; resolves on `MANAGE_AUTHENTICATORS_SUCCESS`, rejects on cancel/error. Timeout: 10 min.
  - `IframeController.promptManageAuthenticators(signerAddress)` — sends `MANAGE_AUTHENTICATORS` via `MessageChannelManager` to the embedded iframe; resolves when the user completes the flow.
  - `RedirectController.promptManageAuthenticators(signerAddress)` — navigates to the dashboard manage-auth page; result available via `manageAuthResult` store after return.
  - `RedirectController.manageAuthResult` — new `ResultStore<ManageAuthResult>` (parallel to `signResult`). Subscribe, snapshot, and clear follow the same `useSyncExternalStore`-compatible pattern.
  - `waitForPopupMessage<T>` — shared private helper in `PopupController` that eliminates duplicated popup-message-waiting boilerplate across sign and manage-auth flows.
  - `DashboardMessageType` — three new enum values: `MANAGE_AUTHENTICATORS_SUCCESS`, `MANAGE_AUTHENTICATORS_REJECTED`, `MANAGE_AUTHENTICATORS_ERROR`.

  ## Direct grant decoding pipeline (`@burnt-labs/abstraxion-core`)
  - `fetchChainGrantsDecoded()` decodes chain grants directly from protobuf, eliminating the REST intermediate step that caused multiple session-invalidation bugs (#290, #336).
  - `compareChainGrantsToTreasuryGrants` now returns a typed `GrantComparisonResult` with reasons (`grant_missing`, `grant_mismatch`, `decode_error`); `decode_error` is non-fatal — session is preserved and a warning is logged.
  - Unknown limit/filter type URLs preserve raw bytes and fall back to byte-level comparison instead of returning `false`.
  - `decodeAuthorization` is wrapped in try/catch — corrupted bytes return `Unsupported` instead of throwing, preventing malformed treasury data from crashing session restore.

  ## TX payload utilities (`@burnt-labs/signers`)
  - **`validateTxPayload(payload, context)`** — pre-flight validation for transaction payloads before encoding/transport; logs issues without throwing so dev mistakes surface early.
  - **`normalizeMessages(messages)`** — dashboard-side normalization that converts post-JSON-transport CosmWasm `msg` fields from plain objects back to `Uint8Array` for protobuf encoding.
  - **`TxTransportPayload`** — shared type for the wire format used by popup, redirect, and iframe signing flows.
  - **`getTreasuryParamsMetadata(params)`** — backward-compat helper that returns `metadata` with fallback to `display_url` for pre-upgrade indexer responses.
  - Coins are sorted in grant encoding for deterministic comparison.
  - `NilPubKey` protobuf encoding fixed.
  - `AAClient` upgraded from `Tendermint37Client` to `Comet38Client` for consistency with `GranteeSignerClient`/`rpcClient` and proper CometBFT 0.38+ support.
  - `MsgInstantiateContract2` validation fixed.

  ## DaoDAO indexer typing (`@burnt-labs/signers`)
  - Generated typed API paths from the DaoDAO indexer OpenAPI spec.
  - Manually maintained response types with runtime type guards.
  - `xion-types` compatibility test for bigint boundary validation.
  - New scripts: `generate:daodao-indexer-types`, `generate:daodao-indexer-types:local`.

  ## Treasury strategy improvements (`@burnt-labs/account-management`)
  - `CompositeTreasuryStrategy` gains a racing mode (`Promise.any()` parallel execution) that resolves on first success, eliminating waits for slow DAODAO indexer timeouts. Constructor signature changed to `(strategies[], options)`.
  - DAODAO indexer treasury strategy is end-to-end typed against the generated indexer schema.

  ## Refactors
  - `resolveAuthAppUrl` and `buildDashboardUrl` extracted to `controllers/utils.ts`; used by both `PopupController` and `RedirectController`, removing duplicated `fetchConfig` call sites.
  - `ResultStore<T>` in `RedirectController` replaces the bespoke `signResult_` / `signResultSubscribers_` pattern, making both sign and manage-auth results consistent.

  ## Constants (`@burnt-labs/constants`)
  - Mainnet dashboard / iframe URL changed from `https://settings.mainnet.burnt.com` to `https://settings.burnt.com`.

### Patch Changes

- Updated dependencies [[`e466751`](https://github.com/burnt-labs/xion.js/commit/e46675174d71aabd6ff24cc59016713938168ea2)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.69
  - @burnt-labs/signers@1.0.0-alpha.8
  - @burnt-labs/account-management@1.0.0-alpha.10
  - @burnt-labs/constants@0.1.0-alpha.24

## 1.0.0-alpha.77

### Minor Changes

- [#340](https://github.com/burnt-labs/xion.js/pull/340) [`1a387ca`](https://github.com/burnt-labs/xion.js/commit/1a387cabe46a20c6a88fc32e51c8f88f99ccddf1) Thanks [@ertemann](https://github.com/ertemann)! - Add embedded wallets with popup, auto, and embedded authentication modes. Also add direct signing (`requireAuth`) for transactions that need meta-account authorization instead of session keys.

  ## What's new
  - **Popup mode** — opens auth app in a popup window; user stays on the dApp page, popup closes on success
  - **Auto mode** — automatically picks popup (desktop) or redirect (mobile/PWA) based on device detection
  - **Embedded mode** (`type: "embedded"`) — embeds dashboard inside your page via `MessageChannel`-based communication. New `<AbstraxionEmbed>` drop-in component handles all wiring — just place it in your layout and use hooks like any other mode
  - **Direct signing (`requireAuth: true`)** — meta-account signs transactions directly instead of using session keys; user pays gas from their XION balance. For txs that won't be secure using session keys, like big transfers, smart account management etc.
  - **`isDisconnected` flag** — `useAbstraxionAccount` now returns `isDisconnected: boolean`, true only after an explicit user logout. Prevents `<AbstraxionEmbed autoConnect>` from silently re-authenticating after logout
  - **`isAwaitingApproval` flag** — context exposes `isAwaitingApproval: boolean`, true while a `requireAuth` signing request is pending and the iframe needs to be visible

  Non user facing:
  - **Signing clients per auth mode** — `PopupSigningClient`, `RedirectSigningClient`, `IframeSigningClient` for direct signing in each mode
  - **`resolveAutoAuth` utility** — mobile/standalone detection heuristic (user-agent, touch, viewport, orientation, PWA)
  - **Wrong-wallet signing guard** — prevents signing from a wallet that doesn't match the connected account
  - **UTF-8-safe base64 encoding** — `toBase64`/`fromBase64` in `@burnt-labs/signers` for safe encoding of Unicode payloads (emoji, non-Latin scripts)
  - **Treasury grant restoration fix** — handles ABCI REST format change that broke session restoration (`decodeRestFormatAuthorization` in abstraxion-core)
  - **Embedded URL constants** — `getIframeUrl(chainId)` added to `@burnt-labs/constants` for per-chain dashboard URLs
  - **New core exports** — `MessageChannelManager`, `TypedEventEmitter`, `IframeMessageType`, `MessageTarget` from abstraxion-core; `AAClient`, `IframeController` from abstraxion
  - **`disconnected` state in account state machine** — new `AccountState` status distinct from `idle`, set only after an explicit logout. New `EXPLICITLY_DISCONNECTED` action and `AccountStateGuards.isDisconnected()` type guard. All four controllers dispatch this instead of `RESET` on disconnect
  - **`authMode` derived from controller instance** — `AbstraxionProvider` now derives `authMode` from the live controller type instead of re-running `resolveAutoAuth` on every render, preventing SSR/client hydration mismatches and viewport-resize flips

  ## AbstraxionEmbed redesign

  `<AbstraxionEmbed>` has been redesigned with full lifecycle control props replacing the single `autoConnect` boolean:
  - **`idleView`** (`"button" | "fullview" | "hidden"`, default `"button"`) — what to show before the user logs in
  - **`disconnectedView`** (same options, default: same as `idleView`) — what to show after an explicit logout
  - **`connectedView`** (`"hidden" | "visible"`, default `"hidden"`) — whether to keep the iframe visible after connecting
  - **`approvalView`** (`"modal" | "inline"`, default `"modal"`) — how to display the iframe when a `requireAuth` signing request is pending
  - **`loginLabel`**, **`loginButtonClassName`**, **`loginButtonStyle`** — customise the login button
  - **`modalClassName`**, **`modalStyle`** — customise the approval modal wrapper

  ## Dashboard changes (xion-dashboard-app `feat/embedded-wallets`)

  These dashboard changes are required for the new SDK modes to work:
  - **Popup mode support** — dashboard can now run inside a popup window opened by the SDK, communicating auth results back via `postMessage` and closing automatically on success
  - **Redirect-within-popup for OAuth** — when using popup mode, OAuth providers (Stytch) redirect inside the popup instead of opening yet another popup
  - **SignTransactionView** — new view for approving individual transactions sent via `requireAuth` / direct signing (popup, redirect, and embedded modes)
  - **Embedded mode** — dashboard renders inside an iframe with transparent background; old `IframeApp/` components removed in favor of the main app with `?iframe=true` search param
  - **LoginConnectConfirm** — new approval screen for no-grant-config flows (empty treasury or direct-signing-only grantee); shows app branding and "Connect / Deny / Use a different account"
  - **Empty treasury support** — treasury address present but no grant configs no longer throws; dashboard routes to `LoginConnectConfirm` instead of `LoginGrantApproval`
  - **SDK-only disconnect** — disconnect from the SDK side sends `HARD_DISCONNECT` and tears down the iframe; "Use a different account" stays within the iframe (no parent notification) so the user can re-login without a white-screen flash
  - **`switchAccount()`** hook function — new export from `useXionDisconnect`; clears session locally without notifying parent, used by "Use a different account" buttons
  - **Origin validation on callbacks** — `postMessage` origin checks upgraded for security in embedded/popup communication
  - **Wrong-address signing guard** — dashboard rejects signing requests if the requested signer doesn't match the logged-in account

  ## Packages changed
  - **`@burnt-labs/abstraxion`** — new `<AbstraxionEmbed>` component (redesigned), new controllers (`PopupController`, `IframeController`), signing clients, auto mode resolution, expanded `useAbstraxionSigningClient` with `requireAuth` support, `isDisconnected`/`isAwaitingApproval` context values, `authMode` derived from controller instance, new type exports (`EmbeddedAuthentication`, `PopupAuthentication`, `AutoAuthentication`, `SignResult`, `SigningClient`)
  - **`@burnt-labs/abstraxion-core`** — `MessageChannelManager`, `TypedEventEmitter`, iframe message types, `decodeRestFormatAuthorization` grant decoding, treasury grant restoration fix
  - **`@burnt-labs/account-management`** — `disconnected` account state, `EXPLICITLY_DISCONNECTED` action, `AccountStateGuards.isDisconnected()` type guard
  - **`@burnt-labs/constants`** — `getIframeUrl(chainId)`, per-chain dashboard URL constants for mainnet/testnet
  - **`@burnt-labs/signers`** — `toBase64`/`fromBase64` encoding utils, `ZKEmail` authenticator type support
  - **`demo-app`** — new demos: `popup-demo/`, `embedded-dynamic/`, `embedded-inline/`, `direct-signing-demo/` (with MetaMask via `useMetamask` hook); removed old `inline-demo/`

  For full details, usage examples, and migration guide see [`LATEST_VERSION_OVERVIEW.md`](../LATEST_VERSION_OVERVIEW.md) and the demo apps in [`apps/demo-app/`](../apps/demo-app/).

### Patch Changes

- Updated dependencies [[`1a387ca`](https://github.com/burnt-labs/xion.js/commit/1a387cabe46a20c6a88fc32e51c8f88f99ccddf1)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.68
  - @burnt-labs/account-management@1.0.0-alpha.9
  - @burnt-labs/constants@0.1.0-alpha.23
  - @burnt-labs/signers@1.0.0-alpha.7

## 1.0.0-alpha.76

### Patch Changes

- Updated dependencies [[`00ac279`](https://github.com/burnt-labs/xion.js/commit/00ac279a15f1845f62d63507ceb02ec70e5c5dc1)]:
  - @burnt-labs/account-management@1.0.0-alpha.8

## 1.0.0-alpha.75

### Patch Changes

- Updated dependencies [[`847ad14`](https://github.com/burnt-labs/xion.js/commit/847ad14b0d6c75f9f3272723176638ac246c4597)]:
  - @burnt-labs/constants@0.1.0-alpha.22
  - @burnt-labs/abstraxion-core@1.0.0-alpha.67
  - @burnt-labs/signers@1.0.0-alpha.6
  - @burnt-labs/account-management@1.0.0-alpha.7

## 1.0.0-alpha.74

### Patch Changes

- [#335](https://github.com/burnt-labs/xion.js/pull/335) [`6bf65b7`](https://github.com/burnt-labs/xion.js/commit/6bf65b758e6c6064d591e6ff694431b497b3e114) Thanks [@ertemann](https://github.com/ertemann)! - Consolidate some more code, add cache for treasury to better serve dashboard

- Updated dependencies [[`6bf65b7`](https://github.com/burnt-labs/xion.js/commit/6bf65b758e6c6064d591e6ff694431b497b3e114), [`70481a8`](https://github.com/burnt-labs/xion.js/commit/70481a85beba828767f71f6b7eb1374e2ceee0bc)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.66
  - @burnt-labs/account-management@1.0.0-alpha.6
  - @burnt-labs/constants@0.1.0-alpha.21
  - @burnt-labs/signers@1.0.0-alpha.5

## 1.0.0-alpha.73

### Patch Changes

- Updated dependencies [[`00fb815`](https://github.com/burnt-labs/xion.js/commit/00fb815df96b5707714dfd4bfe9f39d636c8b5b1)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.65
  - @burnt-labs/account-management@1.0.0-alpha.5

## 1.0.0-alpha.72

### Patch Changes

- Updated dependencies [[`4b572f0`](https://github.com/burnt-labs/xion.js/commit/4b572f0937ce567ea40868b6b63987d933f6ca9a)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.64
  - @burnt-labs/account-management@1.0.0-alpha.4
  - @burnt-labs/signers@1.0.0-alpha.4

## 1.0.0-alpha.71

### Patch Changes

- Updated dependencies [[`45e3a7b`](https://github.com/burnt-labs/xion.js/commit/45e3a7b6cb83b5fb812a382e09073285f32303d5)]:
  - @burnt-labs/account-management@1.0.0-alpha.3
  - @burnt-labs/signers@1.0.0-alpha.3
  - @burnt-labs/abstraxion-core@1.0.0-alpha.63

## 1.0.0-alpha.70

### Minor Changes

- [#314](https://github.com/burnt-labs/xion.js/pull/314) [`f7359df`](https://github.com/burnt-labs/xion.js/commit/f7359dfdb0d3de55f51b7d8abcfa2e3c7baeb8e9) Thanks [@ertemann](https://github.com/ertemann)! - This release introduces **Signer Mode**, allowing users to connect with external wallets (MetaMask, Keplr, OKX, Turnkey, etc.) without requiring dashboard redirects. We've also refactored Abstraxion with a new connector-based architecture for better flexibility and extensibility. The release includes automatic configuration defaults (rpcUrl, restUrl, gasPrice are now inferred from chainId), migration to AA API V2, and two new packages: `@burnt-labs/account-management` and `@burnt-labs/signers`. Indexer support has been added for fast account discovery using Numia, Subquery, and DaoDao indexers. The Direct Signer Mode has been removed in favor of the new Signer Mode. Existing redirect mode users require no changes, while signer mode users need to add an `authentication` config with `type: "signer"`, `aaApiUrl`, `getSignerConfig()`, and `smartAccountContract` settings.

### Patch Changes

- Updated dependencies [[`f7359df`](https://github.com/burnt-labs/xion.js/commit/f7359dfdb0d3de55f51b7d8abcfa2e3c7baeb8e9)]:
  - @burnt-labs/account-management@1.0.0-alpha.2
  - @burnt-labs/abstraxion-core@1.0.0-alpha.62
  - @burnt-labs/constants@0.1.0-alpha.20
  - @burnt-labs/signers@1.0.0-alpha.2

## 1.0.0-alpha.69

### Patch Changes

- Updated dependencies [[`79ee437`](https://github.com/burnt-labs/xion.js/commit/79ee437c11d45bdc877f6d232248bc555e22fd05), [`0a7eb51`](https://github.com/burnt-labs/xion.js/commit/0a7eb5105e15494e9aa9b9397b99324067217435)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.61
  - @burnt-labs/ui@0.1.0-alpha.17

## 1.0.0-alpha.68

### Minor Changes

- [#310](https://github.com/burnt-labs/xion.js/pull/310) [`9a659c3`](https://github.com/burnt-labs/xion.js/commit/9a659c3fe80bba10f76370c42f1c0b3574e7018d) Thanks [@ertemann](https://github.com/ertemann)! - Solve race conditions useAbstraxionAccount loading states

### Patch Changes

- [#310](https://github.com/burnt-labs/xion.js/pull/310) [`9a659c3`](https://github.com/burnt-labs/xion.js/commit/9a659c3fe80bba10f76370c42f1c0b3574e7018d) Thanks [@ertemann](https://github.com/ertemann)! - remove demo app of legacy modal

## 1.0.0-alpha.67

### Minor Changes

- [#305](https://github.com/burnt-labs/xion.js/pull/305) [`1fe18d9`](https://github.com/burnt-labs/xion.js/commit/1fe18d970666b0c448427fda55d5e7764059174b) Thanks [@BurntVal](https://github.com/BurntVal)! - # Breaking Changes

  ## React Native Crypto Setup Required

  ### What Changed
  - Added React Native support with `quickCrypto` fallback for KDF operations
  - Made `executeKdf` method static in `SignArbSecp256k1HdWallet`
  - Made `createWithSigner` method synchronous (removed async/await)

  ### Migration Guide

  #### For React Native Apps

  You must now install and configure crypto dependencies:

  ```bash
  npm install react-native-get-random-values react-native-quick-crypto
  ```

  Add this to your app's entry point (before any Abstraxion imports):

  ```typescript
  import "react-native-get-random-values";
  import crypto from "react-native-quick-crypto";

  // Set up global crypto for React Native
  if (
    typeof global !== "undefined" &&
    global.navigator?.product === "ReactNative"
  ) {
    global.quickCrypto = crypto;
  }
  ```

  #### For Web Apps

  No changes required - existing functionality remains the same.

### Patch Changes

- Updated dependencies [[`1fe18d9`](https://github.com/burnt-labs/xion.js/commit/1fe18d970666b0c448427fda55d5e7764059174b)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.60
  - @burnt-labs/constants@0.1.0-alpha.19

## 1.0.0-alpha.66

### Minor Changes

- [#296](https://github.com/burnt-labs/xion.js/pull/296) [`82e2876`](https://github.com/burnt-labs/xion.js/commit/82e28763ca97805cc6d24b0402af2a2b28f56bf1) Thanks [@justinbarry](https://github.com/justinbarry)! - Remove rest_url param from provider

- [#291](https://github.com/burnt-labs/xion.js/pull/291) [`e88eca8`](https://github.com/burnt-labs/xion.js/commit/e88eca8d15714d9c0e266f9fccc009610e9f353c) Thanks [@justinbarry](https://github.com/justinbarry)! - - **RPC Configuration:**
  - Added caching with 5-minute TTL to RPC config fetches, reducing redundant network requests
  - Added `clearConfigCache()` function for manual cache invalidation
  - **Treasury Grant Data:**
    - Introduced caching with 10-minute TTL for treasury data fetches
    - Added new function to fetch treasury grant data directly from the DaoDao indexer
    - Indexer URL is now configurable via `indexerUrl` parameter in provider configuration
    - Unified and simplified the treasury grant config API with improved fallback mechanisms
    - Added response validation for indexer data with proper type checking
    - Added `clearTreasuryCache()` function for manual cache invalidation
  - **Error Handling:**
    - Added specific error types: `TreasuryError`, `IndexerError`, `IndexerNetworkError`, `IndexerResponseError`, `TreasuryConfigError`, and `TreasuryValidationError`
    - Improved error logging with contextual information (status codes, URLs)
  - **Authentication:**
    - Fixed race condition in authentication with proper Promise-based queueing
    - Multiple concurrent authentication attempts now properly wait for the first to complete
  - **Refactoring:**
    - Replaced direct CosmWasmClient usage with a modular RPC client utility to eliminate RPC `status` calls on startup
    - Simplified deprecated functions to delegate to the new unified `getTreasuryGrantConfigs` function
    - Cleaned up and reorganized imports for better code clarity

### Patch Changes

- Updated dependencies [[`82e2876`](https://github.com/burnt-labs/xion.js/commit/82e28763ca97805cc6d24b0402af2a2b28f56bf1), [`e88eca8`](https://github.com/burnt-labs/xion.js/commit/e88eca8d15714d9c0e266f9fccc009610e9f353c), [`fa64a3f`](https://github.com/burnt-labs/xion.js/commit/fa64a3f3811c4d175c272d526f93b88ad564c975)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.59
  - @burnt-labs/constants@0.1.0-alpha.18

## 1.0.0-alpha.65

### Patch Changes

- Updated dependencies [[`b38363b`](https://github.com/burnt-labs/xion.js/commit/b38363b7f180e9240abf89ee4e64ca3475d07e7a)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.58

## 1.0.0-alpha.64

### Minor Changes

- [#287](https://github.com/burnt-labs/xion.js/pull/287) [`7b4de39`](https://github.com/burnt-labs/xion.js/commit/7b4de39fdd4880824b7a30fe22b071534e9aaabe) Thanks [@BurntVal](https://github.com/BurntVal)! - Implement new UI-less path for Abstraxion use. See demo-app for usage

### Patch Changes

- [#292](https://github.com/burnt-labs/xion.js/pull/292) [`9a6b001`](https://github.com/burnt-labs/xion.js/commit/9a6b001d8ee5e65ecfc18587bd0706e7c9d2eb5e) Thanks [@justinbarry](https://github.com/justinbarry)! - Replace demo link with a link to the quickstart app

## 1.0.0-alpha.63

### Minor Changes

- [#290](https://github.com/burnt-labs/xion.js/pull/290) [`0005d94`](https://github.com/burnt-labs/xion.js/commit/0005d94c254a64d712fa25e981364386c5c5dcd3) Thanks [@BurntVal](https://github.com/BurntVal)! - consolidate grant utility functions & improve grant decoding logic

### Patch Changes

- Updated dependencies [[`c8d253c`](https://github.com/burnt-labs/xion.js/commit/c8d253cef6dd5e1ecfb7c1a217d5a4c3e67eb8ba), [`0005d94`](https://github.com/burnt-labs/xion.js/commit/0005d94c254a64d712fa25e981364386c5c5dcd3)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.57

## 1.0.0-alpha.62

### Patch Changes

- Updated dependencies [[`0671c16`](https://github.com/burnt-labs/xion.js/commit/0671c1642fb2ab2241aeed4ce0daaecfd46c228a)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.56

## 1.0.0-alpha.61

### Patch Changes

- [#283](https://github.com/burnt-labs/xion.js/pull/283) [`5feab68`](https://github.com/burnt-labs/xion.js/commit/5feab68d40533214cf7c01a6d52cfcf23a6fdd9d) Thanks [@justinbarry](https://github.com/justinbarry)! - Remove references to deprecated `@burnt-labs/signers` package

## 1.0.0-alpha.60

### Patch Changes

- Updated dependencies [[`f2d6e5a`](https://github.com/burnt-labs/xion.js/commit/f2d6e5a8abf36d0bae7ffc85ad16552ad58ef5aa), [`d390f1e`](https://github.com/burnt-labs/xion.js/commit/d390f1e4df207cde79056b7919965b0f2e473f3d), [`5572077`](https://github.com/burnt-labs/xion.js/commit/557207735cece8a6050e9fb4aff4b398e3467cdb), [`3629b75`](https://github.com/burnt-labs/xion.js/commit/3629b750fa319205bab4c94d7252eda41484509f)]:
  - @burnt-labs/constants@0.1.0-alpha.17
  - @burnt-labs/signers@0.1.0-alpha.14
  - @burnt-labs/abstraxion-core@1.0.0-alpha.55

## 1.0.0-alpha.59

### Patch Changes

- [#277](https://github.com/burnt-labs/xion.js/pull/277) [`cfd3e01`](https://github.com/burnt-labs/xion.js/commit/cfd3e01e1ee3b161184a415debb5b87888a65549) Thanks [@justinbarry](https://github.com/justinbarry)! - \* Upgrade @cosmjs packages from 0.32.4 to 0.33.1 to support Comet38.
  - Reduce calls to RPC status endpoint.
- Updated dependencies [[`86c23e3`](https://github.com/burnt-labs/xion.js/commit/86c23e33ad080fcb465453564e1df93762efb75f), [`cfd3e01`](https://github.com/burnt-labs/xion.js/commit/cfd3e01e1ee3b161184a415debb5b87888a65549), [`7228469`](https://github.com/burnt-labs/xion.js/commit/72284694eb61be083829488e8916e46e9836b4e6)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.54

## 1.0.0-alpha.58

### Minor Changes

- [#270](https://github.com/burnt-labs/xion.js/pull/270) [`be7b831`](https://github.com/burnt-labs/xion.js/commit/be7b83152baff11d025f09efe7ddaa173768f659) Thanks [@BurntVal](https://github.com/BurntVal)! - implement strategy patterns for storage and redirect operations

### Patch Changes

- Updated dependencies [[`be7b831`](https://github.com/burnt-labs/xion.js/commit/be7b83152baff11d025f09efe7ddaa173768f659)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.53
  - @burnt-labs/constants@0.1.0-alpha.16
  - @burnt-labs/ui@0.1.0-alpha.17
  - @burnt-labs/signers@0.1.0-alpha.13

## 1.0.0-alpha.57

### Patch Changes

- Updated dependencies [[`41aa337`](https://github.com/burnt-labs/xion.js/commit/41aa3376963d394eae5dbd3356b61ceb71fe8db4), [`5f8bd03`](https://github.com/burnt-labs/xion.js/commit/5f8bd033ce2845ea74dfbb8cb4380aa5745e19f1)]:
  - @burnt-labs/constants@0.1.0-alpha.15
  - @burnt-labs/abstraxion-core@1.0.0-alpha.52
  - @burnt-labs/signers@0.1.0-alpha.13

## 1.0.0-alpha.56

### Minor Changes

- [#237](https://github.com/burnt-labs/xion.js/pull/237) [`cff2a3e`](https://github.com/burnt-labs/xion.js/commit/cff2a3e7eabdb1ab217ea7410ca30abfc81e8401) Thanks [@BurntVal](https://github.com/BurntVal)! - implement extended grant checks for legacy grant configs and treasury contracts

### Patch Changes

- Updated dependencies [[`cff2a3e`](https://github.com/burnt-labs/xion.js/commit/cff2a3e7eabdb1ab217ea7410ca30abfc81e8401)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.51
  - @burnt-labs/ui@0.1.0-alpha.16

## 1.0.0-alpha.55

### Patch Changes

- Updated dependencies [[`9fad9c4`](https://github.com/burnt-labs/xion.js/commit/9fad9c415c3131a9b7f4fbc837d299e7cb33fd0d), [`ad2160d`](https://github.com/burnt-labs/xion.js/commit/ad2160d2b5c8192c7b838a477454f64be14ad79c)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.50

## 1.0.0-alpha.54

### Minor Changes

- [#239](https://github.com/burnt-labs/xion.js/pull/239) [`6ca7dad`](https://github.com/burnt-labs/xion.js/commit/6ca7dad417a01b4a2594cdf4f935966cab62d442) Thanks [@BurntVal](https://github.com/BurntVal)! - simulation fix and granter override

### Patch Changes

- Updated dependencies [[`6ca7dad`](https://github.com/burnt-labs/xion.js/commit/6ca7dad417a01b4a2594cdf4f935966cab62d442)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.49

## 1.0.0-alpha.53

### Patch Changes

- Updated dependencies [[`5f5edf4`](https://github.com/burnt-labs/xion.js/commit/5f5edf4cf38546b9f726af9b685ea1ce39444551)]:
  - @burnt-labs/constants@0.1.0-alpha.14
  - @burnt-labs/abstraxion-core@1.0.0-alpha.48
  - @burnt-labs/signers@0.1.0-alpha.13

## 1.0.0-alpha.52

### Minor Changes

- [#233](https://github.com/burnt-labs/xion.js/pull/233) [`c971416`](https://github.com/burnt-labs/xion.js/commit/c97141600882ca3d6ac8e3603670b6da21592e28) Thanks [@justinbarry](https://github.com/justinbarry)! - Add a `useAbstraxionClient` hook to expose non-signing client.

## 1.0.0-alpha.51

### Minor Changes

- [#227](https://github.com/burnt-labs/xion.js/pull/227) [`6a1a037`](https://github.com/burnt-labs/xion.js/commit/6a1a0370d0145543b518c72c2141d4ebbbaf655c) Thanks [@BurntVal](https://github.com/BurntVal)! - introduce gasPrice param; provide documentation on "auto" fee use

### Patch Changes

- Updated dependencies [[`82733d9`](https://github.com/burnt-labs/xion.js/commit/82733d90a058249f006f358910836b708ae95e9c), [`bfdc30e`](https://github.com/burnt-labs/xion.js/commit/bfdc30e16b4028a561c7f1608f94fdec9faf8f83)]:
  - @burnt-labs/ui@0.1.0-alpha.15
  - @burnt-labs/abstraxion-core@1.0.0-alpha.47

## 1.0.0-alpha.50

### Minor Changes

- [#223](https://github.com/burnt-labs/xion.js/pull/223) [`387c49c`](https://github.com/burnt-labs/xion.js/commit/387c49c8e28821521e70ccb266c811b90ed3675e) Thanks [@BurntVal](https://github.com/BurntVal)! - Aims to fix performance issues, specifically around the useAbstraxionAccount hook

- [#218](https://github.com/burnt-labs/xion.js/pull/218) [`1e3bd4e`](https://github.com/burnt-labs/xion.js/commit/1e3bd4eb46d730f6a7e7dd31fa1728c78bac1d97) Thanks [@BurntVal](https://github.com/BurntVal)! - Introduce treasury contract parameter. Look into the Abstraxion/README or the demo-app/layout for more information

### Patch Changes

- Updated dependencies [[`1e3bd4e`](https://github.com/burnt-labs/xion.js/commit/1e3bd4eb46d730f6a7e7dd31fa1728c78bac1d97), [`147c8db`](https://github.com/burnt-labs/xion.js/commit/147c8dbe36b030edd4d97edcbb1a0f1674103011)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.46
  - @burnt-labs/constants@0.1.0-alpha.13
  - @burnt-labs/signers@0.1.0-alpha.13

## 1.0.0-alpha.49

### Minor Changes

- [#219](https://github.com/burnt-labs/xion.js/pull/219) [`076b30b`](https://github.com/burnt-labs/xion.js/commit/076b30b64fc373384b3f9ff4c5e99646a06487d7) Thanks [@justinbarry](https://github.com/justinbarry)! - Upgrade cosmjs dependencies to fix raw log parsing error

### Patch Changes

- Updated dependencies [[`076b30b`](https://github.com/burnt-labs/xion.js/commit/076b30b64fc373384b3f9ff4c5e99646a06487d7), [`4e84d2b`](https://github.com/burnt-labs/xion.js/commit/4e84d2b8c24a80b81dd79a2b3993df9249b88069)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.45
  - @burnt-labs/signers@0.1.0-alpha.13
  - @burnt-labs/constants@0.1.0-alpha.12

## 1.0.0-alpha.48

### Patch Changes

- [#205](https://github.com/burnt-labs/xion.js/pull/205) [`3f3aa37`](https://github.com/burnt-labs/xion.js/commit/3f3aa37f2e98fa8fb1abd0e3a4ad2b271ca1587a) Thanks [@justinbarry](https://github.com/justinbarry)! - Ship unminified code to help with downstream debugging

- Updated dependencies [[`3f3aa37`](https://github.com/burnt-labs/xion.js/commit/3f3aa37f2e98fa8fb1abd0e3a4ad2b271ca1587a), [`d5780ce`](https://github.com/burnt-labs/xion.js/commit/d5780ce742bba6a6cd7e1a872e4693f0dd078267), [`78cf088`](https://github.com/burnt-labs/xion.js/commit/78cf0886ccc1a4c023642c4a7d87f9196d637940), [`2df184a`](https://github.com/burnt-labs/xion.js/commit/2df184a661f74f6a9a412336f7df271d9f6f4b9c)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.44
  - @burnt-labs/constants@0.1.0-alpha.11
  - @burnt-labs/signers@0.1.0-alpha.12
  - @burnt-labs/ui@0.1.0-alpha.14

## 1.0.0-alpha.47

### Minor Changes

- [#198](https://github.com/burnt-labs/xion.js/pull/198) [`e9dd176`](https://github.com/burnt-labs/xion.js/commit/e9dd1766dbfe4994948e028b51c07eb6dd52cced) Thanks [@BurntVal](https://github.com/BurntVal)! - Update chainInfo vars across monorepo. Please view the abstraxion package readme for more info on opting into mainnet

### Patch Changes

- Updated dependencies [[`e9dd176`](https://github.com/burnt-labs/xion.js/commit/e9dd1766dbfe4994948e028b51c07eb6dd52cced)]:
  - @burnt-labs/constants@0.1.0-alpha.10
  - @burnt-labs/abstraxion-core@1.0.0-alpha.43

## 1.0.0-alpha.46

### Minor Changes

- [#190](https://github.com/burnt-labs/xion.js/pull/190) [`bcc35c9`](https://github.com/burnt-labs/xion.js/commit/bcc35c9ed8faf2edb6f1e19f06e8b8ced9530067) Thanks [@BurntVal](https://github.com/BurntVal)! - Introduce configurable redirect url param

- [#183](https://github.com/burnt-labs/xion.js/pull/183) [`750803b`](https://github.com/burnt-labs/xion.js/commit/750803b1a4235334322262d1e932f81d3ea13060) Thanks [@BurntVal](https://github.com/BurntVal)! - General cleanup and build optimization

### Patch Changes

- [#180](https://github.com/burnt-labs/xion.js/pull/180) [`33493c5`](https://github.com/burnt-labs/xion.js/commit/33493c5a33224d59e517ddd84aec3e35d1f5c291) Thanks [@dalechyn](https://github.com/dalechyn)! - fix: `useEffect` missing dependencies

- Updated dependencies [[`bcc35c9`](https://github.com/burnt-labs/xion.js/commit/bcc35c9ed8faf2edb6f1e19f06e8b8ced9530067), [`750803b`](https://github.com/burnt-labs/xion.js/commit/750803b1a4235334322262d1e932f81d3ea13060), [`b618cc8`](https://github.com/burnt-labs/xion.js/commit/b618cc8edc57463925e3e8945dd2c5ee55d87879), [`a0b5031`](https://github.com/burnt-labs/xion.js/commit/a0b5031f8766369b00562387b692450f396a9d7f)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.42
  - @burnt-labs/constants@0.1.0-alpha.9
  - @burnt-labs/signers@0.1.0-alpha.11
  - @burnt-labs/ui@0.1.0-alpha.13

## 1.0.0-alpha.45

### Minor Changes

- [#174](https://github.com/burnt-labs/xion.js/pull/174) [`b3ecf24`](https://github.com/burnt-labs/xion.js/commit/b3ecf24cf8c240c2b0c721ed803decca9f6a91a4) Thanks [@BurntVal](https://github.com/BurntVal)! - Refactor abstraxion to implement core; clean up and fix AbstraxionAuth class; impl unit tests for AbstraxionAuth

### Patch Changes

- Updated dependencies [[`a80ed9c`](https://github.com/burnt-labs/xion.js/commit/a80ed9c32f0c5c91a8ec7aacfba5bddddfc43f84), [`b3ecf24`](https://github.com/burnt-labs/xion.js/commit/b3ecf24cf8c240c2b0c721ed803decca9f6a91a4)]:
  - @burnt-labs/ui@0.1.0-alpha.12
  - @burnt-labs/abstraxion-core@1.0.0-alpha.41

## 1.0.0-alpha.44

### Minor Changes

- [#171](https://github.com/burnt-labs/xion.js/pull/171) [`2edf674`](https://github.com/burnt-labs/xion.js/commit/2edf674428695388127a24c93cd28e815db43425) Thanks [@BurntVal](https://github.com/BurntVal)! - Fix bugs introduced by previous patch related to abstraxion login flow

- [#170](https://github.com/burnt-labs/xion.js/pull/170) [`210bac1`](https://github.com/burnt-labs/xion.js/commit/210bac17b576cba3b470084aed6b07c991a91453) Thanks [@BurntVal](https://github.com/BurntVal)! - Fix connect/login logic

- [#167](https://github.com/burnt-labs/xion.js/pull/167) [`1cddf5b`](https://github.com/burnt-labs/xion.js/commit/1cddf5bd9c91393b93e177d8f625ab00d3d284c5) Thanks [@BurntNerve](https://github.com/BurntNerve)! - Added mobile UI fixes for dashboard

- [#162](https://github.com/burnt-labs/xion.js/pull/162) [`f018dc1`](https://github.com/burnt-labs/xion.js/commit/f018dc124615bbf467abbea35cb656852233593d) Thanks [@BurntVal](https://github.com/BurntVal)! - Improve polling mechanism

### Patch Changes

- Updated dependencies [[`e53a5bd`](https://github.com/burnt-labs/xion.js/commit/e53a5bd382481001f1968d3314c858de0fe2b5ea), [`1cddf5b`](https://github.com/burnt-labs/xion.js/commit/1cddf5bd9c91393b93e177d8f625ab00d3d284c5), [`f018dc1`](https://github.com/burnt-labs/xion.js/commit/f018dc124615bbf467abbea35cb656852233593d)]:
  - @burnt-labs/ui@0.1.0-alpha.11
  - @burnt-labs/abstraxion-core@1.0.0-alpha.40

## 1.0.0-alpha.43

### Minor Changes

- [#163](https://github.com/burnt-labs/xion.js/pull/163) [`aa57bfd`](https://github.com/burnt-labs/xion.js/commit/aa57bfdd0ed1651b652b2a9a39a2eeb54ab25d11) Thanks [@justinbarry](https://github.com/justinbarry)! - Fix issue where connected modal was not showing up when connected

## 1.0.0-alpha.42

### Minor Changes

- [#161](https://github.com/burnt-labs/xion.js/pull/161) [`deb1a8d`](https://github.com/burnt-labs/xion.js/commit/deb1a8dae04fe878a56e9e17d090b94c56069f44) Thanks [@justinbarry](https://github.com/justinbarry)! - Update the url used to check for grants to include the granter to avoid the rest node having to do a table scan.

### Patch Changes

- Updated dependencies [[`bed091d`](https://github.com/burnt-labs/xion.js/commit/bed091d74557457efb681734a27b46d97cdefbbe)]:
  - @burnt-labs/signers@0.1.0-alpha.10
  - @burnt-labs/ui@0.1.0-alpha.10
  - @burnt-labs/abstraxion-core@1.0.0-alpha.39

## 1.0.0-alpha.41

### Minor Changes

- [#157](https://github.com/burnt-labs/xion.js/pull/157) [`c1ed608`](https://github.com/burnt-labs/xion.js/commit/c1ed60803731b13b831169ed675049e7a257aeeb) Thanks [@BurntNerve](https://github.com/BurntNerve)! - Now exporting isConnecting state for dapps to utilize.

- [#139](https://github.com/burnt-labs/xion.js/pull/139) [`f09cc0b`](https://github.com/burnt-labs/xion.js/commit/f09cc0b7167e41673f7aeb0ce317896e2e4b5582) Thanks [@BurntVal](https://github.com/BurntVal)! - Extend abstraxion-core to allow for framework agnostic implementations

### Patch Changes

- Updated dependencies [[`958f66a`](https://github.com/burnt-labs/xion.js/commit/958f66ab7b82bdbb8a591d16b2cc399859e8508b), [`4c230d8`](https://github.com/burnt-labs/xion.js/commit/4c230d82f20b934acd77ea102e45a29ad3e148ae), [`f09cc0b`](https://github.com/burnt-labs/xion.js/commit/f09cc0b7167e41673f7aeb0ce317896e2e4b5582), [`8ec1c5b`](https://github.com/burnt-labs/xion.js/commit/8ec1c5b752f8136c9e6ba7fcfec16e85542d7c21)]:
  - @burnt-labs/constants@0.1.0-alpha.8
  - @burnt-labs/ui@0.1.0-alpha.9
  - @burnt-labs/abstraxion-core@1.0.0-alpha.38

## 1.0.0-alpha.40

### Minor Changes

- [#121](https://github.com/burnt-labs/xion.js/pull/121) [`12b995f`](https://github.com/burnt-labs/xion.js/commit/12b995f5c3216bad7537d4232ea2bbd2340ced32) Thanks [@BurntVal](https://github.com/BurntVal)! - Refactor Abstraxion to fetch config

### Patch Changes

- Updated dependencies [[`d6673bf`](https://github.com/burnt-labs/xion.js/commit/d6673bfa9d9a72472f4336758976aa3dd3a78785), [`1f006dd`](https://github.com/burnt-labs/xion.js/commit/1f006dd5ea7bfa67eb46d01057838b0d5287d466), [`8de24aa`](https://github.com/burnt-labs/xion.js/commit/8de24aa187e9316c9cf9a1f431f08e4ae629842e), [`12b995f`](https://github.com/burnt-labs/xion.js/commit/12b995f5c3216bad7537d4232ea2bbd2340ced32)]:
  - @burnt-labs/ui@0.1.0-alpha.8
  - @burnt-labs/constants@0.1.0-alpha.7
  - @burnt-labs/abstraxion-core@1.0.0-alpha.37

## 1.0.0-alpha.39

### Patch Changes

- Updated dependencies [[`6978612`](https://github.com/burnt-labs/xion.js/commit/697861259eff1199d143f79c7d8c0666eec4760b)]:
  - @burnt-labs/signers@0.1.0-alpha.9
  - @burnt-labs/abstraxion-core@1.0.0-alpha.36

## 1.0.0-alpha.38

### Patch Changes

- Updated dependencies [[`fafb2af`](https://github.com/burnt-labs/xion.js/commit/fafb2af44b647dcfce3bccd9b91b6d0ffefc4ed0)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.35

## 1.0.0-alpha.37

### Minor Changes

- [#114](https://github.com/burnt-labs/xion.js/pull/114) [`d7abb7a`](https://github.com/burnt-labs/xion.js/commit/d7abb7ab9f8f09dca90496f5cf42e97d6635304c) Thanks [@justinbarry](https://github.com/justinbarry)! - No longer show "connected" screen upon return to dapp

## 1.0.0-alpha.36

### Minor Changes

- [#109](https://github.com/burnt-labs/xion.js/pull/109) [`4594b46`](https://github.com/burnt-labs/xion.js/commit/4594b46fa3c668e02c5ccade8d3b7aae2e7c0d77) Thanks [@BurntVal](https://github.com/BurntVal)! - Impl Ethereum authenticator and signer

- [#113](https://github.com/burnt-labs/xion.js/pull/113) [`6ea5c28`](https://github.com/burnt-labs/xion.js/commit/6ea5c282a9cd4ca15068052a4b615cd902f6113d) Thanks [@justinbarry](https://github.com/justinbarry)! - Add a logout hook method to the `useAbstraxionSigningClient` hook.

  ```typescript
  const { client, signArb, logout } = useAbstraxionSigningClient();
  ```

### Patch Changes

- Updated dependencies [[`4594b46`](https://github.com/burnt-labs/xion.js/commit/4594b46fa3c668e02c5ccade8d3b7aae2e7c0d77), [`ace50e5`](https://github.com/burnt-labs/xion.js/commit/ace50e507e5d33b75092e3c4823ba0c5c6ad04d2)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.34
  - @burnt-labs/signers@0.1.0-alpha.8
  - @burnt-labs/ui@0.1.0-alpha.7

## 1.0.0-alpha.35

### Minor Changes

- # [#107](https://github.com/burnt-labs/xion.js/pull/107) [`2c33c31`](https://github.com/burnt-labs/xion.js/commit/2c33c3136280558ec505b401911244310432ebd3) Thanks [@justinbarry](https://github.com/justinbarry)! -

# Staking Grants

Add the ability for dapps to request staking grants be give via the dashboard. To request a grant, the dapp will need to set the `stake` prop to `true` in the config of the `abstraxion` provider.

```jsx
<AbstraxionProvider
  config={{
    stake: true,
  }}
>
  {children}
</AbstraxionProvider>
```

This will grant `StakeAuthorization` to delegate, undelegate, redelegate and a GenericAuthorization to exec a MsgWithdrawDelegatorReward msg along with a feegrant for these message to cover the fees.

# Bank Send Grants

Add the ability for dapps to request bank send grants be give via the dashboard. To request a grant, the dapp will need to set pass the requested `denom` and `amount` to the config of the `abstraxion` provider.

```jsx
<AbstraxionProvider
  config={{
    bank: [
      {
        denom: "uxion",
        amount: "1000000",
      },
    ],
  }}
>
  {children}
</AbstraxionProvider>
```

### Patch Changes

- Updated dependencies [[`6de3996`](https://github.com/burnt-labs/xion.js/commit/6de39966e4a308c740ab8e66eb00a4c1f2d479b4)]:
  - @burnt-labs/signers@0.1.0-alpha.7
  - @burnt-labs/ui@0.1.0-alpha.6
  - @burnt-labs/abstraxion-core@1.0.0-alpha.33

## 1.0.0-alpha.34

### Minor Changes

- [#101](https://github.com/burnt-labs/xion.js/pull/101) [`0236eea`](https://github.com/burnt-labs/xion.js/commit/0236eea22a4c5a9b0b9b413cac4a8b62038a4456) Thanks [@BurntNerve](https://github.com/BurntNerve)! - Refactored useAbstraxionSigningClient for better performance.

## 1.0.0-alpha.33

### Minor Changes

- [#94](https://github.com/burnt-labs/xion.js/pull/94) [`c695fbf`](https://github.com/burnt-labs/xion.js/commit/c695fbfa636dd149a2f7305cd87298c6cc84d67e) Thanks [@justinbarry](https://github.com/justinbarry)! - Update the following packages to the latest version:

  | Package                   | Version |
  | ------------------------- | ------- |
  | @cosmjs/cosmwasm-stargate | ^0.32.2 |
  | @cosmjs/proto-signing     | ^0.32.2 |
  | @cosmjs/stargate          | ^0.32.2 |
  | @cosmjs/tendermint-rpc    | ^0.32.2 |
  | cosmjs-types              | ^0.9.0  |

### Patch Changes

- Updated dependencies [[`c695fbf`](https://github.com/burnt-labs/xion.js/commit/c695fbfa636dd149a2f7305cd87298c6cc84d67e)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.32
  - @burnt-labs/signers@0.1.0-alpha.6

## 1.0.0-alpha.32

### Minor Changes

- [#97](https://github.com/burnt-labs/xion.js/pull/97) [`9ff23cb`](https://github.com/burnt-labs/xion.js/commit/9ff23cb244c271fb7438f2caef2b18ce4fa0afb8) Thanks [@justinbarry](https://github.com/justinbarry)! - Update default RPC/Rest Urls and allow for dapps to pass in rest url via the AbstraxionProvider.

  ```typescript
          <AbstraxionProvider
            config={{
              restUrl: "https://api.example.com",
            }}
          >
            {children}
          </AbstraxionProvider>

  ```

### Patch Changes

- Updated dependencies [[`9ff23cb`](https://github.com/burnt-labs/xion.js/commit/9ff23cb244c271fb7438f2caef2b18ce4fa0afb8)]:
  - @burnt-labs/constants@0.1.0-alpha.6
  - @burnt-labs/abstraxion-core@1.0.0-alpha.31

## 1.0.0-alpha.31

### Minor Changes

- [#88](https://github.com/burnt-labs/xion.js/pull/88) [`415f15a`](https://github.com/burnt-labs/xion.js/commit/415f15a50a85b55271e8ecf220801f67c4b3f7d1) Thanks [@BurntNerve](https://github.com/BurntNerve)! - Added new class for signArb functionality

## 1.0.0-alpha.30

### Minor Changes

- [#92](https://github.com/burnt-labs/xion.js/pull/92) [`a9a882a`](https://github.com/burnt-labs/xion.js/commit/a9a882a23ff3227591287e7dc28438f7644a7bfa) Thanks [@Peartes](https://github.com/Peartes)! - Pull GranteeSignerClient into a separate "core" package to help others reproduce abstraxion functionality

### Patch Changes

- Updated dependencies [[`a9a882a`](https://github.com/burnt-labs/xion.js/commit/a9a882a23ff3227591287e7dc28438f7644a7bfa)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.30

## 1.0.0-alpha.29

### Patch Changes

- Updated dependencies [[`874ef2b`](https://github.com/burnt-labs/xion.js/commit/874ef2b6e0096285beff6752c7e2dc1e1c276ba4)]:
  - @burnt-labs/constants@0.1.0-alpha.5

## 1.0.0-alpha.28

### Minor Changes

- [#87](https://github.com/burnt-labs/xion.js/pull/87) [`f46fa86`](https://github.com/burnt-labs/xion.js/commit/f46fa8672ccf38d66b9bde244eecef573ee86ded) Thanks [@justinbarry](https://github.com/justinbarry)! - Allow for dapp to pass in custom rpc url

### Patch Changes

- Updated dependencies [[`e60fb47`](https://github.com/burnt-labs/xion.js/commit/e60fb4714b8cdf90ad2cfbba5c77b8b78a11542b)]:
  - @burnt-labs/constants@0.1.0-alpha.4

## 1.0.0-alpha.27

### Minor Changes

- [#83](https://github.com/burnt-labs/xion.js/pull/83) [`7dd82fe`](https://github.com/burnt-labs/xion.js/commit/7dd82fe902ca1d0f64f91a1dd185be965beb6331) Thanks [@justinbarry](https://github.com/justinbarry)! - Add ability for a DAPP to request a token budget alongside contract exec privileges

## 1.0.0-alpha.26

### Patch Changes

- Updated dependencies [[`4a281fc`](https://github.com/burnt-labs/xion.js/commit/4a281fcfa7ead6cb91f935e853b0a1bf7b98dcc9)]:
  - @burnt-labs/constants@0.0.1-alpha.3
  - @burnt-labs/signers@0.1.0-alpha.5

## 1.0.0-alpha.25

### Major Changes

- [#57](https://github.com/burnt-labs/xion.js/pull/57) [`5e0d06f`](https://github.com/burnt-labs/xion.js/commit/5e0d06fd329422c7e0c7bcf63cc5929a8617502c) Thanks [@BurntNerve](https://github.com/BurntNerve)! - Moved display logic to internal "useModal" hook. Consumers will need to change their strategy from a custom piece of state within their app to utilizing this new hook. The login flow will now be a single tab experience.

### Minor Changes

- [#65](https://github.com/burnt-labs/xion.js/pull/65) [`39fabfe`](https://github.com/burnt-labs/xion.js/commit/39fabfe78b029e55aa417ec9751696d861a905b0) Thanks [@justinbarry](https://github.com/justinbarry)! - Now longer use a blanket export in package.json as it was causing some confusion for some bundlers. There is no longer a css alias for "@burnt-labs/abstraxion/style.css", dapps will need to `import "@burnt-labs/abstraxion/dist/index.css"` going forward.

### Patch Changes

- Updated dependencies [[`5e0d06f`](https://github.com/burnt-labs/xion.js/commit/5e0d06fd329422c7e0c7bcf63cc5929a8617502c), [`39fabfe`](https://github.com/burnt-labs/xion.js/commit/39fabfe78b029e55aa417ec9751696d861a905b0)]:
  - @burnt-labs/ui@0.1.0-alpha.5

## 0.1.0-alpha.24

### Minor Changes

- [#61](https://github.com/burnt-labs/xion.js/pull/61) [`105279a`](https://github.com/burnt-labs/xion.js/commit/105279afb824940e744a4366be25b83fb8fb74e0) Thanks [@justinbarry](https://github.com/justinbarry)! - Fix vite issue with graz package deep imports

## 0.1.0-alpha.23

### Minor Changes

- [#53](https://github.com/burnt-labs/xion.js/pull/53) [`2257a1f`](https://github.com/burnt-labs/xion.js/commit/2257a1f5249a1efaa6f7d15522ee330981ae8952) Thanks [@justinbarry](https://github.com/justinbarry)! - Add getAccount method in GranteeSignerClient to parse abstractaccount.v1.AbstractAccount type accounts

### Patch Changes

- Updated dependencies [[`2257a1f`](https://github.com/burnt-labs/xion.js/commit/2257a1f5249a1efaa6f7d15522ee330981ae8952)]:
  - @burnt-labs/signers@0.1.0-alpha.4

## 0.1.0-alpha.22

### Minor Changes

- [#42](https://github.com/burnt-labs/xion.js/pull/42) [`6a6fdd2`](https://github.com/burnt-labs/xion.js/commit/6a6fdd253a1dc81873d271d2ac5e87100ef18ff1) Thanks [@BurntVal](https://github.com/BurntVal)! - remove unnecessary packages from abstraxion and optimize modal backdrop

- [#47](https://github.com/burnt-labs/xion.js/pull/47) [`dd8680f`](https://github.com/burnt-labs/xion.js/commit/dd8680f6bc18e15a531993be048e9db83d79b488) Thanks [@BurntVal](https://github.com/BurntVal)! - persistence and related state cleanup

### Patch Changes

- Updated dependencies [[`6a6fdd2`](https://github.com/burnt-labs/xion.js/commit/6a6fdd253a1dc81873d271d2ac5e87100ef18ff1)]:
  - @burnt-labs/ui@0.1.0-alpha.4

## 0.1.0-alpha.21

### Minor Changes

- [#41](https://github.com/burnt-labs/xion.js/pull/41) [`a269cdf`](https://github.com/burnt-labs/xion.js/commit/a269cdf88722408e91b643d12ce4181ce26296f3) Thanks [@BurntVal](https://github.com/BurntVal)! - abstraxion dynamic url for grant creation on dashboard

- [#44](https://github.com/burnt-labs/xion.js/pull/44) [`56b9f87`](https://github.com/burnt-labs/xion.js/commit/56b9f87482a7210072eaa279960d1ff01ad5b4e0) Thanks [@justinbarry](https://github.com/justinbarry)! - Add grantee signer client to seamlessly handle granter/grantee relationships

### Patch Changes

- [#33](https://github.com/burnt-labs/xion.js/pull/33) [`e7e582b`](https://github.com/burnt-labs/xion.js/commit/e7e582be198bca6b3bd0cf42ad68d8f7428132cb) Thanks [@BurntVal](https://github.com/BurntVal)! - Updated designs

- Updated dependencies [[`e7e582b`](https://github.com/burnt-labs/xion.js/commit/e7e582be198bca6b3bd0cf42ad68d8f7428132cb)]:
  - @burnt-labs/ui@0.0.1-alpha.3

## 0.1.0-alpha.20

### Minor Changes

- [#37](https://github.com/burnt-labs/xion.js/pull/37) [`30b8913`](https://github.com/burnt-labs/xion.js/commit/30b891389890bb85486d2e5d1d49ca2c9a16f8b8) Thanks [@justinbarry](https://github.com/justinbarry)! - Change API endpoints to the 'live' infrastructure and the live stytch project id

### Patch Changes

- Updated dependencies [[`30b8913`](https://github.com/burnt-labs/xion.js/commit/30b891389890bb85486d2e5d1d49ca2c9a16f8b8)]:
  - @burnt-labs/signers@0.1.0-alpha.3

## 0.1.0-alpha.19

### Minor Changes

- [#36](https://github.com/burnt-labs/xion.js/pull/36) [`5a17b99`](https://github.com/burnt-labs/xion.js/commit/5a17b99b56e62535297bd2b5a1086df68ee82ee1) Thanks [@justinbarry](https://github.com/justinbarry)! - Remove webAuthn registration functionality

### Patch Changes

- [#36](https://github.com/burnt-labs/xion.js/pull/36) [`7f498ee`](https://github.com/burnt-labs/xion.js/commit/7f498ee6c58a897f0a6cda76ecb60b52dd495846) Thanks [@justinbarry](https://github.com/justinbarry)! - Simplify terms and conditions text

## 0.1.0-alpha.18

### Patch Changes

- [#26](https://github.com/burnt-labs/xion.js/pull/26) [`bda24ea`](https://github.com/burnt-labs/xion.js/commit/bda24ea57cd76814f59714aa9b4561e95635e947) Thanks [@justinbarry](https://github.com/justinbarry)! - Restore readme to the abstraxtion library

- [#26](https://github.com/burnt-labs/xion.js/pull/26) [`4f0fe61`](https://github.com/burnt-labs/xion.js/commit/4f0fe6140299a2a0aa242c3f1b22c26b327ea926) Thanks [@justinbarry](https://github.com/justinbarry)! - Fix package.json `main` path

- Updated dependencies [[`4f0fe61`](https://github.com/burnt-labs/xion.js/commit/4f0fe6140299a2a0aa242c3f1b22c26b327ea926)]:
  - @burnt-labs/constants@0.0.1-alpha.2
  - @burnt-labs/signers@0.0.1-alpha.2
  - @burnt-labs/ui@0.0.1-alpha.2

## 0.1.0-alpha.17

### Patch Changes

- [#23](https://github.com/burnt-labs/xion.js/pull/23) [`6d0da14`](https://github.com/burnt-labs/xion.js/commit/6d0da14174aec36f7901d92b1756b06bdcc76c6c) Thanks [@justinbarry](https://github.com/justinbarry)! - 1include both CommonJS and ESM formats in the release setup. Additionally, minification was disabled for these packages.

- [#23](https://github.com/burnt-labs/xion.js/pull/23) [`6d0da14`](https://github.com/burnt-labs/xion.js/commit/6d0da14174aec36f7901d92b1756b06bdcc76c6c) Thanks [@justinbarry](https://github.com/justinbarry)! - Release constants as a npm package

- [#23](https://github.com/burnt-labs/xion.js/pull/23) [`6d0da14`](https://github.com/burnt-labs/xion.js/commit/6d0da14174aec36f7901d92b1756b06bdcc76c6c) Thanks [@justinbarry](https://github.com/justinbarry)! - The eslint config file extend property was changed to point to "@burnt-labs/eslint-config-custom/next" or "@burnt-labs/eslint-config-custom/react" appropriately and `root` property was set to true.

- Updated dependencies [[`6d0da14`](https://github.com/burnt-labs/xion.js/commit/6d0da14174aec36f7901d92b1756b06bdcc76c6c), [`6d0da14`](https://github.com/burnt-labs/xion.js/commit/6d0da14174aec36f7901d92b1756b06bdcc76c6c), [`6d0da14`](https://github.com/burnt-labs/xion.js/commit/6d0da14174aec36f7901d92b1756b06bdcc76c6c), [`6d0da14`](https://github.com/burnt-labs/xion.js/commit/6d0da14174aec36f7901d92b1756b06bdcc76c6c)]:
  - @burnt-labs/signers@0.0.1-alpha.1
  - @burnt-labs/ui@0.0.1-alpha.1
  - @burnt-labs/constants@0.0.1-alpha.1

## 0.1.0-alpha.16

### Minor Changes

- 8c57207: Remove the advanced login options (Metamask and Keplr) from the AbstraxionSignin component. The showAdvanced state variable and related code have been deleted, simplifying the sign-in process for users.

## 0.0.1-alpha.15

### Patch Changes

- Initial Release
- Updated dependencies
  - @burnt-labs/signers@0.0.1-alpha.0
  - @burnt-labs/ui@0.0.1-alpha.0
