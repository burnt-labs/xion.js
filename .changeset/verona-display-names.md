---
"@burnt-labs/abstraxion-react": minor
"@burnt-labs/abstraxion-react-native": minor
"@burnt-labs/account-management": minor
"@burnt-labs/constants": minor
---

Say Verona instead of XION in the text users see.

- `AbstraxionEmbed` in the React and React Native packages labels its login button "Sign in with Verona" by default. An app that sets `loginLabel` keeps its own label.
- `mainnetChainInfo` and `testnetChainInfo` are named "Verona Mainnet" and "Verona Testnet", and `xionCoin.coinDenom` is `VERONA`. Wallets show these names when they add the chain.
- `formatCoins`, `formatXionAmount` and the permission descriptions print amounts as "1 VERONA". **If your code compares `coinDenom`, or looks for " XION" at the end of a formatted amount, accept `VERONA` as well.**

`uxion`, the `xion` address prefix, chain IDs, message targets and every exported name are unchanged.
