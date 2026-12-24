---
title: Release verification requires installable npm tarballs after every publish attempt
type: gotcha
scope: "{scripts/verify-npm-dependency-train.mjs,scripts/__tests__/verify-npm-dependency-train.test.mjs,.github/workflows/release.yml}"
confidence: 0.99
sources: [434, 437]
updated: 2026-12-24
---
A listed npm version is not sufficient evidence of an installable release: the manifest can propagate before its archive.
`waitForLocalVersions` in `scripts/verify-npm-dependency-train.mjs` polls only outstanding local versions for a 15-minute window, refreshing manifests and downloading canonical registry tarballs.
Readiness requires archive bytes matching the manifest's SHA-512 integrity; unexpected archive URLs, missing integrity, or integrity mismatches fail immediately rather than being treated as propagation delay. Downloads disallow redirects.
Tests cover delayed archives, manifests whose archives never arrive, immediate integrity failures, and malformed archive metadata.
`release.yml` runs `--require-local-published` after either a successful or failed publish action, including reruns with nothing new to publish; skipped or cancelled publication does not trigger it.
Preserve this installability gate rather than checking only version presence or the action's `published` output; dist-tag dependency checks remain a separate part of the verifier.
