import { tmpdir } from "node:os";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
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

test("the pinned pnpm keeps its own flags out of npm publish", () => {
  // `changeset publish` runs `pnpm publish --no-git-checks`. pnpm 10 hands the
  // upload to the npm CLI, and before 10.19 it passed that flag along. npm 12,
  // which the release job pins, exits with EUNKNOWNCONFIG on flags it does not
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

test("only the publish job runs on GitHub-hosted Linux after shared quality", () => {
  assert.match(workflow, /required-quality\.yml@[0-9a-f]{40} # v\d+\.\d+\.\d+/);
  assert.match(
    workflow,
    /needs: quality\n    runs-on:\n      group: github-linux\n      labels: github-amd64/,
  );
  assert.match(workflow, /github.ref == 'refs\/heads\/main'/);
  assert.match(workflow, /cancel-in-progress: false/);
  assert.match(workflow, /test "\$RUNNER_ENVIRONMENT" = github-hosted/);
  assert.match(workflow, /NPM_CONFIG_PROVENANCE: "true"/);
  assert.match(workflow, /id-token: write/);
  assert.match(workflow, /contents: write/);
  assert.doesNotMatch(
    workflow,
    /pull-requests: write|secrets\.|version-script:|SSH_SIGNING_PK/,
  );
  assert.match(workflow, /persist-credentials: false/);
  assert.doesNotMatch(workflow, /registry-url:|pull-requests:/);
  assert.match(workflow, /uses: changesets\/action\/publish@[0-9a-f]{40}/);
  assert.match(workflow, /NPM_CONFIG_REGISTRY: https:\/\/registry\.npmjs\.org/);
  assert.match(workflow, /script: pnpm publish:packages/);
  assert.match(
    workflow,
    /!cancelled\(\).*steps\.changesets\.outcome == 'failure'.*steps\.changesets\.outcome == 'success'/,
  );
  assert.match(
    workflow,
    /node scripts\/verify-npm-dependency-train.mjs --require-local-published/,
  );
});

function step(id) {
  const source = workflow.split("id: " + id + "\n")[1].split("\n      - ")[0];
  return source.split("run: |\n")[1].replace(/^          /gm, "");
}

function run(t, script, files, env = {}) {
  const cwd = mkdtempSync(join(tmpdir(), "release-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const f of files) {
    const target = join(cwd, f);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, "test");
  }
  const output = join(cwd, "output");
  writeFileSync(output, "");
  execFileSync("bash", ["-eo", "pipefail", "-c", script], {
    cwd,
    env: { PATH: process.env.PATH, GITHUB_OUTPUT: output, ...env },
  });
  return readFileSync(output, "utf8").trim();
}

test("pending changesets stop publication until a signed version PR consumes them", (t) => {
  const consumed = [
    ".changeset/README.md",
    ".changeset/pre/verona-display-names.md",
    ".changeset/pre.json",
  ];
  assert.equal(run(t, step("plan"), consumed), "publish=true");
  for (const f of [
    ".changeset/new changes.md",
    ".changeset/old/changes.json",
  ]) {
    assert.equal(run(t, step("plan"), [...consumed, f]), "publish=false");
  }
  assert.match(
    workflow,
    /id: current\n        if: steps.plan.outputs.publish == 'true'/,
  );
  assert.match(
    workflow,
    /if: steps.current.outputs.publish == 'true'\n        id: changesets/,
  );
});

test("the publication check accepts only the current main commit", (t) => {
  const script = "gh() { echo mock-head; }\n" + step("current");
  assert.equal(run(t, script, [], { GITHUB_SHA: "mock-head" }), "publish=true");
  assert.equal(run(t, script, [], { GITHUB_SHA: "old" }), "");
});

test("reject self-hosting, missing OIDC and static npm credentials", (t) => {
  const guard = step("credentials");
  const good = {
    RUNNER_ENVIRONMENT: "github-hosted",
    ACTIONS_ID_TOKEN_REQUEST_URL: "https://example.invalid/oidc",
    HOME: ".",
  };
  assert.equal(run(t, guard, [], good), "");
  for (const invalid of [
    { RUNNER_ENVIRONMENT: "self-hosted" },
    { ACTIONS_ID_TOKEN_REQUEST_URL: "" },
    { NODE_AUTH_TOKEN: "example" },
    { NPM_TOKEN: "example" },
  ]) {
    assert.throws(() => run(t, guard, [], { ...good, ...invalid }));
  }
  assert.throws(() =>
    run(t, 'echo "_authToken = example" > .npmrc\n' + guard, [], good),
  );
  assert.equal(
    run(
      t,
      "echo '_authToken=\${NODE_AUTH_TOKEN}' > .npmrc\n" + guard,
      [],
      good,
    ),
    "",
  );
});
