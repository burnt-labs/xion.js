import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const workflow = readFileSync(
  join(root, ".github/workflows/release.yml"),
  "utf8",
);

test("release calls the shared Changesets flow pinned to a commit", () => {
  assert.match(
    workflow,
    /^\s*uses:\s*burnt-labs\/github-workflows\/\.github\/workflows\/npm-changesets\.yml@[0-9a-f]{40}\b/m,
  );
});

test("release pin carries its release version comment", () => {
  assert.match(
    workflow,
    /npm-changesets\.yml@[0-9a-f]{40}\s+#\s*v\d+\.\d+\.\d+\s*$/m,
  );
});

test("release grants what the shared flow needs to publish via OIDC", () => {
  assert.match(workflow, /^\s+id-token: write$/m);
  assert.match(workflow, /^\s+contents: write$/m);
  assert.match(workflow, /^\s+pull-requests: write$/m);
});

test("release keeps the package scripts and dependency-train check", () => {
  assert.match(workflow, /^\s+version-command: pnpm version:packages$/m);
  assert.match(workflow, /^\s+publish-command: pnpm publish:packages$/m);
  assert.match(
    workflow,
    /^\s+post-publish-command: node scripts\/verify-npm-dependency-train\.mjs --require-local-published$/m,
  );
});

test("release carries no npm token or private signing key", () => {
  assert.doesNotMatch(workflow, /NPM_TOKEN|NODE_AUTH_TOKEN/);
  assert.doesNotMatch(workflow, /SSH_SIGNING_PK/);
  assert.doesNotMatch(workflow, /commit\.gpgsign/);
  assert.doesNotMatch(workflow, /user\.signingkey/);
});

test("the pinned pnpm keeps its own flags out of npm publish", () => {
  // `changeset publish` runs `pnpm publish --no-git-checks`. pnpm 10 hands the
  // upload to the npm CLI, and before 10.19 it passed that flag along. npm 12,
  // which the shared flow pins, exits with EUNKNOWNCONFIG on flags it does not
  // know, so no package gets published.
  const { packageManager } = JSON.parse(
    readFileSync(join(root, "package.json"), "utf8"),
  );
  const [, major, minor] = packageManager.match(/^pnpm@(\d+)\.(\d+)\.\d+/);
  assert.ok(
    Number(major) > 10 || (Number(major) === 10 && Number(minor) >= 19),
    `${packageManager} cannot publish through npm 12; use pnpm 10.19 or later`,
  );
});
