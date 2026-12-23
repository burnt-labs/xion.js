---
"@burnt-labs/signers": patch
"@burnt-labs/abstraxion-core": patch
"@burnt-labs/account-management": patch
---

Fix valid XION account addresses being rejected by DAO DAO discovery and AA API lookups in fresh npm installs with @scure/base 2.5.1. Preserve checksum, prefix, contract length and canonical address checks.
