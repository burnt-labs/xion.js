---
"@burnt-labs/account-management": major
"@burnt-labs/abstraxion-js": major
"@burnt-labs/abstraxion-react": major
"@burnt-labs/signers": patch
---

Remove the Numia indexer, which was deprecated in favour of the DaoDao indexer.

- `@burnt-labs/account-management`: `NumiaAccountStrategy`, `NumiaIndexerConfig` and `extractIndexerAuthToken` are removed. An indexer config must set `type` to `"daodao"` or `"subquery"`; a config without `type` used to fall back to Numia and now throws.
- `@burnt-labs/abstraxion-js`: `IndexerConfig` follows the same rule, and the `extractIndexerAuthToken` re-export is removed.
- `@burnt-labs/abstraxion-react`: `indexerAuthToken` is removed from `AbstraxionContext`.
- `@burnt-labs/signers`: the `numia` entry of the `mockIndexerResponses` test fixture is removed.

Migrate an untyped or `type: "numia"` config to `{ type: "daodao", url, chainId }`, with `url` from `getDaoDaoIndexerUrl` in `@burnt-labs/constants`.
