# @burnt-labs/abstraxion-react-native

## 1.0.0-alpha.28

### Patch Changes

- Updated dependencies []:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.9

## 1.0.0-alpha.27

### Minor Changes

- [#432](https://github.com/burnt-labs/xion.js/pull/432) [`a31abea`](https://github.com/burnt-labs/xion.js/commit/a31abead333ff0c5fb56035880430ca91fd695fa) Thanks [@burntbotbot](https://github.com/apps/burntbotbot)! - Say Verona instead of XION in the text users see.
  - `AbstraxionEmbed` in the React and React Native packages labels its login button "Sign in with Verona" by default. An app that sets `loginLabel` keeps its own label.
  - `mainnetChainInfo` and `testnetChainInfo` are named "Verona Mainnet" and "Verona Testnet", and `xionCoin.coinDenom` is `VERONA`. Wallets show these names when they add the chain.
  - `formatCoins`, `formatXionAmount` and the permission descriptions print amounts as "1 VERONA". **If your code compares `coinDenom`, or looks for " XION" at the end of a formatted amount, accept `VERONA` as well.**

  `uxion`, the `xion` address prefix, chain IDs, message targets and every exported name are unchanged.

### Patch Changes

- Updated dependencies []:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.8

## 1.0.0-alpha.26

### Patch Changes

- Updated dependencies [[`c3dbc20`](https://github.com/burnt-labs/xion.js/commit/c3dbc2073692c7f382ea754a9fe15ab9f49c67e8)]:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.7

## 1.0.0-alpha.25

### Major Changes

- [#408](https://github.com/burnt-labs/xion.js/pull/408) [`cf02fd6`](https://github.com/burnt-labs/xion.js/commit/cf02fd6fedbc9c3235e2dc3b3874041035ba5827) Thanks [@2xburnt](https://github.com/2xburnt)! - Apps configure only the network. `network: "mainnet" | "testnet"` resolves the chain ID, RPC, REST, gas price, fee granter, treasury indexer and, in signer mode, the AA API URL and address prefix:

  ```ts
  {
    network: "mainnet",
    treasury: "xion1...", // optional, app-specific
    authentication: { type: "signer", getSignerConfig },
  }
  ```

  - `@burnt-labs/constants`: new `XionNetwork`, `isXionNetwork`, `getChainIdForNetwork` (`mainnet` → `xion-mainnet-1`, `testnet` → `xion-testnet-2`), `getAaApiUrl` (`https://aa-api.mainnet.burnt.com`, `https://aa-api.testnet.burnt.com`) and `getAddressPrefix`.
  - `@burnt-labs/abstraxion-js`: `AbstraxionConfig.network` added and `chainId` made optional. Set one of them; if both are set they must name the same chain, otherwise normalization throws, and an unknown network also throws. In signer mode, `authentication.aaApiUrl` and `authentication.smartAccountContract` are optional overrides. `smartAccountContract.codeId` is deprecated and ignored, because the AA API and the chain report each account's code ID. Account creation no longer depends on `feeGranter`, since the AA API pays for new accounts with its own fee granter. A custom chain needs `feeGranter` only when grants are configured. A chain with no default AA API needs `aaApiUrl`, and the error names it. `createAccountCreationConfigFromConfig` no longer returns `codeId`. `XionNetwork` is re-exported.
  - **Breaking (alpha line):** code that reads `AbstraxionConfig.chainId`, `SignerAuthentication.aaApiUrl` / `smartAccountContract`, or the `codeId` from `createAccountCreationConfigFromConfig` now sees optional values (read `NormalizedAbstraxionConfig.chainId` for the resolved chain). A signer config without `smartAccountContract` on mainnet or testnet now discovers and creates accounts through the network's AA API. Indexer-only discovery (no creation) remains for a chain with no AA API and no `smartAccountContract`.
  - `@burnt-labs/account-management`: `SmartAccountContractConfig.codeId` and `AccountCreationConfig.feeGranter` are optional (deprecated). Code that reads them now sees `number | undefined` / `string | undefined`.
  - `@burnt-labs/abstraxion-react-native`: the provider accepts `network` without `chainId`. With neither set, it still defaults to testnet.

  Existing configs that pass `chainId`, `aaApiUrl`, `smartAccountContract: { codeId, addressPrefix }` and `feeGranter` keep working unchanged.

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

## 1.0.0-alpha.24

### Patch Changes

- Updated dependencies [[`ad5dbeb`](https://github.com/burnt-labs/xion.js/commit/ad5dbeb9d039c731e155c402c7f74c4fc4a05b3c)]:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.5

## 1.0.0-alpha.23

### Patch Changes

- [#406](https://github.com/burnt-labs/xion.js/pull/406) [`30e9d00`](https://github.com/burnt-labs/xion.js/commit/30e9d00782b99850505e5bb437fb7f59ed8a15b6) Thanks [@2xburnt](https://github.com/2xburnt)! - Smart-account addresses now come from the AA API. Signer mode no longer derives addresses in the SDK and no longer needs a contract checksum:

  ```ts
  authentication: {
    type: "signer",
    aaApiUrl,
    getSignerConfig,
    smartAccountContract: { codeId, addressPrefix: "xion" },
  }
  ```

  - `@burnt-labs/abstraxion-core`: `createEthWalletAccount` / `createSecp256k1Account` gain an options overload `{ addressSource: "aa-api", addressPrefix, rpcUrl? }`. Creation calls `GET /api/v2/account/address/{type}/{id}`, signs exactly the returned address and posts the existing create request; a failed, timed-out (10 s) or malformed lookup stops before signing, and a create response for another address is rejected. The positional seven-argument overloads still compile; their `checksum` argument is ignored. New exports: `resolveAAApiAccountAddress`, `findAAApiAccountAddress`, `normalizeAAApiIdentifier`, `AAApiAccountCreationOptions`, `AAApiAccountNotFoundError` (thrown by `checkAccountOnChain` only on HTTP 404). `getAccountAddress` / `checkAccountOnChain` accept an optional `{ signal }`.
  - `@burnt-labs/account-management`: `AAApiAccountStrategy` is exported and implements `version: "v2"` (`{ baseURL, version: "v2", rpcUrl, addressPrefix }`): `GET /api/v2/account/check/{type}/{id}`, then on-chain verification of the reported contract, its actual code ID and a matching authenticator. Only an HTTP 404 means "no account"; every other failure is a discovery error. `createCompositeAccountStrategy` with `aaApi.version: "v2"` contains only that strategy (no indexer, RPC or empty fallback). `checkAccountExists` matches EthWallet/Secp256K1 authenticators by type and normalized identifier and reports a missing match as an error instead of defaulting to index 0. `connectAccount` uses the aa-api creation overload. `SmartAccountContractConfig.checksum` is optional and ignored.
  - **Breaking (alpha line):** `RpcAccountStrategy` is now a deprecated adapter over `AAApiAccountStrategy` v2. It throws a migration error unless `aaApiUrl` is passed; `checksum`, `creator` and `codeId` are accepted but ignored. It now supports EthWallet and Secp256K1 only: JWT and Passkey lookups, which the checksum-based version handled, reject (use `AAApiAccountStrategy` v1 or an indexer strategy for JWT). Signer-config users already pass `aaApiUrl` and need no change.
  - `@burnt-labs/abstraxion-js`: signer mode discovers accounts only through the AA API v2 strategy and creates them with the aa-api address source; `signer.indexer` is no longer used for signer-mode discovery. `createAccountCreationConfigFromConfig` returns a config without a checksum.
  - `@burnt-labs/signers`: `normalizeSecp256k1PublicKey` accepts its own output for uncompressed keys (88-char base64 of a 65-byte `0x04…` key), so normalizing twice no longer throws.
  - `@burnt-labs/abstraxion-react-native`: re-exports the signer config type, so `smartAccountContract.checksum` is optional in its published declarations too.

  There is no legacy-checksum fallback. Accounts the AA API returns through its ordinary lookup are found regardless of age, and mainnet pre-v31 addresses are unchanged. A few historical testnet accounts created under an older checksum have no dedicated recovery path.

- Updated dependencies [[`30e9d00`](https://github.com/burnt-labs/xion.js/commit/30e9d00782b99850505e5bb437fb7f59ed8a15b6)]:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.4

## 1.0.0-alpha.22

### Patch Changes

- Updated dependencies []:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.3

## 1.0.0-alpha.21

### Patch Changes

- Updated dependencies []:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.2

## 1.0.0-alpha.20

### Major Changes

- [#370](https://github.com/burnt-labs/xion.js/pull/370) [`11d7977`](https://github.com/burnt-labs/xion.js/commit/11d7977e9f643ddc8dea4eb470223abedae6e111) Thanks [@ertemann](https://github.com/ertemann)! - feat(abstraxion-react-native): rewire onto the framework-agnostic `@burnt-labs/abstraxion-js` controllers/strategies instead of the legacy in-package implementation. Wires the new methods through the React Native hooks and refreshes the bundled demo (Expo SDK 54 / React Native 19).

### Patch Changes

- Updated dependencies [[`4b655df`](https://github.com/burnt-labs/xion.js/commit/4b655df245495ad4d946ee3b5d874361cb97425d), [`a4336ec`](https://github.com/burnt-labs/xion.js/commit/a4336ec4d63da10a6973b268246ef733aebd94f2)]:
  - @burnt-labs/abstraxion-js@1.0.0-alpha.1

## 1.0.0-alpha.19

### Patch Changes

- Updated dependencies []:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.70

## 1.0.0-alpha.18

### Patch Changes

- Updated dependencies [[`e466751`](https://github.com/burnt-labs/xion.js/commit/e46675174d71aabd6ff24cc59016713938168ea2)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.69
  - @burnt-labs/constants@0.1.0-alpha.24

## 1.0.0-alpha.17

### Patch Changes

- Updated dependencies [[`1a387ca`](https://github.com/burnt-labs/xion.js/commit/1a387cabe46a20c6a88fc32e51c8f88f99ccddf1)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.68
  - @burnt-labs/constants@0.1.0-alpha.23

## 1.0.0-alpha.16

### Patch Changes

- Updated dependencies [[`847ad14`](https://github.com/burnt-labs/xion.js/commit/847ad14b0d6c75f9f3272723176638ac246c4597)]:
  - @burnt-labs/constants@0.1.0-alpha.22
  - @burnt-labs/abstraxion-core@1.0.0-alpha.67

## 1.0.0-alpha.15

### Patch Changes

- Updated dependencies [[`6bf65b7`](https://github.com/burnt-labs/xion.js/commit/6bf65b758e6c6064d591e6ff694431b497b3e114)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.66
  - @burnt-labs/constants@0.1.0-alpha.21

## 1.0.0-alpha.14

### Patch Changes

- Updated dependencies [[`00fb815`](https://github.com/burnt-labs/xion.js/commit/00fb815df96b5707714dfd4bfe9f39d636c8b5b1)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.65

## 1.0.0-alpha.13

### Patch Changes

- Updated dependencies [[`4b572f0`](https://github.com/burnt-labs/xion.js/commit/4b572f0937ce567ea40868b6b63987d933f6ca9a)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.64

## 1.0.0-alpha.12

### Patch Changes

- Updated dependencies []:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.63

## 1.0.0-alpha.11

### Patch Changes

- Updated dependencies [[`f7359df`](https://github.com/burnt-labs/xion.js/commit/f7359dfdb0d3de55f51b7d8abcfa2e3c7baeb8e9)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.62
  - @burnt-labs/constants@0.1.0-alpha.20

## 1.0.0-alpha.10

### Minor Changes

- [#316](https://github.com/burnt-labs/xion.js/pull/316) [`0a7eb51`](https://github.com/burnt-labs/xion.js/commit/0a7eb5105e15494e9aa9b9397b99324067217435) Thanks [@BurntVal](https://github.com/BurntVal)! - Fix React Native Authentication Callback Flow

### Patch Changes

- Updated dependencies [[`79ee437`](https://github.com/burnt-labs/xion.js/commit/79ee437c11d45bdc877f6d232248bc555e22fd05), [`0a7eb51`](https://github.com/burnt-labs/xion.js/commit/0a7eb5105e15494e9aa9b9397b99324067217435)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.61

## 1.0.0-alpha.9

### Minor Changes

- [#315](https://github.com/burnt-labs/xion.js/pull/315) [`7fe0b61`](https://github.com/burnt-labs/xion.js/commit/7fe0b61c85be9961fa7358362507699fa398abb5) Thanks [@BurntVal](https://github.com/BurntVal)! - Improve loading logic and returned values for abstraxion-react-native

## 1.0.0-alpha.8

### Major Changes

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

## 1.0.0-alpha.7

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

## 1.0.0-alpha.6

### Patch Changes

- Updated dependencies [[`b38363b`](https://github.com/burnt-labs/xion.js/commit/b38363b7f180e9240abf89ee4e64ca3475d07e7a)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.58

## 1.0.0-alpha.5

### Patch Changes

- Updated dependencies [[`c8d253c`](https://github.com/burnt-labs/xion.js/commit/c8d253cef6dd5e1ecfb7c1a217d5a4c3e67eb8ba), [`0005d94`](https://github.com/burnt-labs/xion.js/commit/0005d94c254a64d712fa25e981364386c5c5dcd3)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.57

## 1.0.0-alpha.4

### Patch Changes

- Updated dependencies [[`0671c16`](https://github.com/burnt-labs/xion.js/commit/0671c1642fb2ab2241aeed4ce0daaecfd46c228a)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.56

## 1.0.0-alpha.3

### Patch Changes

- [#283](https://github.com/burnt-labs/xion.js/pull/283) [`5feab68`](https://github.com/burnt-labs/xion.js/commit/5feab68d40533214cf7c01a6d52cfcf23a6fdd9d) Thanks [@justinbarry](https://github.com/justinbarry)! - Remove references to deprecated `@burnt-labs/signers` package

## 1.0.0-alpha.2

### Patch Changes

- Updated dependencies [[`f2d6e5a`](https://github.com/burnt-labs/xion.js/commit/f2d6e5a8abf36d0bae7ffc85ad16552ad58ef5aa), [`d390f1e`](https://github.com/burnt-labs/xion.js/commit/d390f1e4df207cde79056b7919965b0f2e473f3d), [`5572077`](https://github.com/burnt-labs/xion.js/commit/557207735cece8a6050e9fb4aff4b398e3467cdb), [`3629b75`](https://github.com/burnt-labs/xion.js/commit/3629b750fa319205bab4c94d7252eda41484509f)]:
  - @burnt-labs/constants@0.1.0-alpha.17
  - @burnt-labs/signers@0.1.0-alpha.14
  - @burnt-labs/abstraxion-core@1.0.0-alpha.55

## 1.0.0-alpha.1

### Patch Changes

- [#277](https://github.com/burnt-labs/xion.js/pull/277) [`cfd3e01`](https://github.com/burnt-labs/xion.js/commit/cfd3e01e1ee3b161184a415debb5b87888a65549) Thanks [@justinbarry](https://github.com/justinbarry)! - \* Upgrade @cosmjs packages from 0.32.4 to 0.33.1 to support Comet38.
  - Reduce calls to RPC status endpoint.
- Updated dependencies [[`86c23e3`](https://github.com/burnt-labs/xion.js/commit/86c23e33ad080fcb465453564e1df93762efb75f), [`cfd3e01`](https://github.com/burnt-labs/xion.js/commit/cfd3e01e1ee3b161184a415debb5b87888a65549), [`7228469`](https://github.com/burnt-labs/xion.js/commit/72284694eb61be083829488e8916e46e9836b4e6)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.54

## 1.0.0-alpha.0

### Major Changes

- [#274](https://github.com/burnt-labs/xion.js/pull/274) [`0ab1773`](https://github.com/burnt-labs/xion.js/commit/0ab17737b0fd5a8a3027f7b3b90217e3a3180b64) Thanks [@BurntVal](https://github.com/BurntVal)! - Addition of the abstraxion-react-native package. View README for more information

### Patch Changes

- Updated dependencies [[`be7b831`](https://github.com/burnt-labs/xion.js/commit/be7b83152baff11d025f09efe7ddaa173768f659)]:
  - @burnt-labs/abstraxion-core@1.0.0-alpha.53
  - @burnt-labs/constants@0.1.0-alpha.16
  - @burnt-labs/signers@0.1.0-alpha.13
