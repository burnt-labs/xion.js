/**
 * Unit tests for the npm dependency-train verifier's semver core.
 *
 * Run with node:test rather than vitest deliberately: the script under test
 * is zero-dependency so it can run in CI *before* `pnpm install`, and a test
 * that needed the workspace installed to run would quietly undo that.
 *
 *   node --test "scripts/__tests__/*.test.mjs"
 *
 * The cases here are the ones that matter for this repo: everything internal
 * is on 0.x or 1.0.0-alpha.N, which is exactly where naive caret matching is
 * wrong in the dangerous direction — it reports a train as resolvable when
 * npm would refuse to install it.
 */

import test from "node:test";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

import {
  cmpSemver,
  fetchPackument,
  rangeSatisfiable,
  waitForLocalVersions,
} from "../verify-npm-dependency-train.mjs";

/** `rangeSatisfiable(...).ok` — the only bit most cases care about. */
function satisfied(range, published) {
  return rangeSatisfiable(range, published).ok;
}

test("cmpSemver: orders by major, minor, patch", () => {
  assert.ok(cmpSemver("1.0.0", "0.9.9") > 0);
  assert.ok(cmpSemver("0.2.0", "0.10.0") < 0);
  assert.ok(cmpSemver("1.0.1", "1.0.0") > 0);
  assert.equal(cmpSemver("1.2.3", "1.2.3"), 0);
});

test("cmpSemver: a release outranks its own prereleases", () => {
  assert.ok(cmpSemver("1.0.0", "1.0.0-alpha.1") > 0);
  assert.ok(cmpSemver("1.0.0-alpha.1", "1.0.0") < 0);
});

test("cmpSemver: prerelease identifiers compare numerically, not as strings", () => {
  // The bug this guards: "alpha.10" < "alpha.9" under string comparison.
  assert.ok(cmpSemver("1.0.0-alpha.10", "1.0.0-alpha.9") > 0);
  assert.ok(cmpSemver("1.0.0-alpha.2", "1.0.0-alpha.21") < 0);
});

test("cmpSemver: numeric identifiers sort below alphanumeric ones", () => {
  assert.ok(cmpSemver("1.0.0-1", "1.0.0-alpha") < 0);
  assert.ok(cmpSemver("1.0.0-alpha", "1.0.0-beta") < 0);
});

test("cmpSemver: a shorter prerelease chain sorts first", () => {
  assert.ok(cmpSemver("1.0.0-alpha", "1.0.0-alpha.1") < 0);
});

test("exact pins match only themselves", () => {
  assert.ok(satisfied("1.0.0-alpha.2", ["1.0.0-alpha.1", "1.0.0-alpha.2"]));
  assert.ok(!satisfied("1.0.0-alpha.3", ["1.0.0-alpha.1", "1.0.0-alpha.2"]));
  assert.equal(
    rangeSatisfiable("1.0.0-alpha.3", ["1.0.0-alpha.2"]).reason,
    "version 1.0.0-alpha.3 not on npm",
  );
});

test("caret on 0.x is minor-locked", () => {
  // The headline regression: 0.2.0 is a breaking release relative to ^0.1.0.
  assert.ok(!satisfied("^0.1.0-alpha.24", ["0.2.0"]));
  assert.ok(!satisfied("^0.1.0", ["0.2.0", "0.3.1"]));
  assert.ok(satisfied("^0.1.0", ["0.1.5"]));
  assert.ok(!satisfied("^0.1.5", ["0.1.2"]), "must still respect >= base");
});

test("caret on 0.0.x is patch-locked", () => {
  assert.ok(!satisfied("^0.0.1", ["0.0.2"]));
  assert.ok(satisfied("^0.0.1", ["0.0.1"]));
});

test("caret on >=1.x allows the rest of the major", () => {
  assert.ok(satisfied("^1.2.0", ["1.5.0"]));
  assert.ok(!satisfied("^1.2.0", ["2.0.0"]));
  assert.ok(!satisfied("^1.2.0", ["1.1.9"]));
});

test("prerelease anchors match npm caret semantics", () => {
  // npm treats the prerelease as the lower bound while retaining the normal
  // caret upper bound for stable releases.
  assert.ok(satisfied("^1.0.0-alpha.2", ["1.0.1"]));
  assert.ok(satisfied("^1.0.0-alpha.2", ["1.5.0"]));
  assert.ok(!satisfied("^1.0.0-alpha.2", ["2.0.0"]));

  // Prerelease candidates remain limited to the tuple named by the range.
  assert.ok(satisfied("^1.0.0-alpha.2", ["1.0.0-alpha.30"]));
  assert.ok(satisfied("^1.0.0-alpha.2", ["1.0.0"]));
  assert.ok(!satisfied("^1.0.0-alpha.2", ["1.1.0-alpha.1"]));
  assert.ok(!satisfied("^1.0.0-alpha.30", ["1.0.0-alpha.2"]));
});

test("a prerelease never satisfies a release range", () => {
  // 1.1.0-alpha.1 is NOT a valid install for ^1.0.0 under npm's rules.
  assert.ok(!satisfied("^1.0.0", ["1.1.0-alpha.1"]));
  assert.ok(satisfied("^1.0.0", ["1.1.0-alpha.1", "1.1.0"]));
});

test("tilde is minor-locked on every major", () => {
  assert.ok(satisfied("~1.2.0", ["1.2.9"]));
  assert.ok(!satisfied("~1.2.0", ["1.3.0"]));
  assert.ok(!satisfied("~0.1.0", ["0.2.0"]));
});

test("an unrewritten workspace: protocol is always a failure", () => {
  const verdict = rangeSatisfiable("workspace:*", ["1.0.0"]);
  assert.equal(verdict.ok, false);
  assert.match(verdict.reason, /unrewritten workspace/);
});

test("exotic range syntax fails loudly rather than guessing", () => {
  for (const range of [">=1.0.0", "1.x", "*", "1.0.0 || 2.0.0"]) {
    const verdict = rangeSatisfiable(range, ["1.0.0", "2.0.0"]);
    assert.equal(verdict.ok, false, `${range} should not be accepted`);
    assert.match(verdict.reason, /unsupported range syntax/);
  }
});

test("range matches are reported as range matches, exact pins are not", () => {
  assert.equal(rangeSatisfiable("^1.0.0", ["1.0.0"]).viaRange, undefined);
  assert.equal(rangeSatisfiable("^1.0.0", ["1.2.0"]).viaRange, true);
});

test("registry timeouts fail with package-specific context", async () => {
  const timeout = new Error("request aborted");
  timeout.name = "TimeoutError";

  await assert.rejects(
    fetchPackument("@burnt-labs/timeout-test", {
      fetchImpl: async () => {
        throw timeout;
      },
      timeoutMs: 25,
    }),
    /registry request timed out after 25ms for @burnt-labs\/timeout-test/,
  );
});

/** A registry whose answers change per read, on a clock that only sleeps move. */
function fakeRegistry(reads, downloads = [() => new Response("archive")]) {
  const integrity =
    "sha512-" + createHash("sha512").update("archive").digest("base64");
  let count = 0;
  let clock = 0;
  const seen = {};
  return {
    seen,
    options: {
      waitMs: 60,
      pollMs: 15,
      now: () => clock,
      sleep: async (ms) => {
        clock += ms;
      },
      fetchImpl: async (url, init) => {
        if (url.endsWith(".tgz")) {
          return downloads[Math.min(count++, downloads.length - 1)](url, init);
        }
        const name = decodeURIComponent(new URL(url).pathname.slice(1));
        const n = (seen[name] = (seen[name] ?? 0) + 1);
        const answer = reads[name][Math.min(n, reads[name].length) - 1];
        if (answer instanceof Error) throw answer;
        return {
          ok: true,
          status: 200,
          json: async () => ({
            versions: Object.fromEntries(
              answer.map((v) => [
                v,
                {
                  dist: {
                    tarball: `https://registry.npmjs.org/${name}/-/${name.split("/").at(-1)}-${v}.tgz`,
                    integrity,
                  },
                },
              ]),
            ),
          }),
        };
      },
    },
  };
}

test("a version npm serves late is waited for, not reported missing", async () => {
  const slow = { name: "@burnt-labs/wait-slow", version: "1.0.0-alpha.2" };
  const ready = { name: "@burnt-labs/wait-ready", version: "1.0.0-alpha.5" };
  const { seen, options } = fakeRegistry({
    [slow.name]: [
      ["1.0.0-alpha.1"],
      new Error("socket hang up"),
      ["1.0.0-alpha.1", "1.0.0-alpha.2"],
    ],
    [ready.name]: [["1.0.0-alpha.5"]],
  });

  assert.deepEqual(await waitForLocalVersions([slow, ready], options), []);
  assert.equal(seen[slow.name], 3);
  assert.equal(seen[ready.name], 1, "a package already there is read once");
  // The checks after the wait must see the version it waited for.
  const doc = await fetchPackument(slow.name);
  assert.ok(doc.versions["1.0.0-alpha.2"]);
});

test("a version that never appears is reported once the wait runs out", async () => {
  const lost = { name: "@burnt-labs/wait-lost", version: "1.0.0-alpha.2" };
  const { seen, options } = fakeRegistry({ [lost.name]: [["1.0.0-alpha.1"]] });

  assert.deepEqual(await waitForLocalVersions([lost], options), [lost]);
  assert.equal(seen[lost.name], 5);
});

const pack = { name: "@burnt-labs/archive", version: "1.0.0-alpha.3" };
const published = { [pack.name]: [[pack.version]] };

test("wait for a downloadable archive after npm lists the version", async () => {
  const { options, seen } = fakeRegistry(published, [
    () => new Response(null, { status: 404 }),
    () => {
      throw new Error("timeout");
    },
    () => new Response("archive"),
  ]);
  const requests = [];
  const fetch = options.fetchImpl;
  options.fetchImpl = (url, init) => {
    if (url.endsWith(".tgz")) requests.push([url, init.redirect]);
    return fetch(url, init);
  };
  assert.deepEqual(await waitForLocalVersions([pack], options), []);
  assert.equal(seen[pack.name], 3);
  assert.deepEqual(
    requests,
    Array(3).fill([
      "https://registry.npmjs.org/@burnt-labs/archive/-/archive-1.0.0-alpha.3.tgz",
      "error",
    ]),
  );
});

test("an unavailable archive still fails at the deadline with a published manifest", async () => {
  const { options, seen } = fakeRegistry(published, [
    () => new Response("missing", { status: 404 }),
  ]);
  assert.deepEqual(await waitForLocalVersions([pack], options), [pack]);
  assert.equal(seen[pack.name], 5);
});

test("reject incorrect archive bytes without retrying", async () => {
  const { options, seen } = fakeRegistry(published, [
    () => new Response("other"),
  ]);
  await assert.rejects(
    waitForLocalVersions([pack], options),
    /integrity mismatch/,
  );
  assert.equal(seen[pack.name], 1);
});

test("reject absent integrity and unexpected URLs before a download", async () => {
  for (const dist of [
    undefined,
    { tarball: "https://example.org/archive.tgz", integrity: "sha512-test" },
    {
      tarball:
        "https://registry.npmjs.org/@burnt-labs/archive/-/archive-1.0.0-alpha.3.tgz",
    },
  ]) {
    const { options } = fakeRegistry(published);
    let reads = 0;
    options.fetchImpl = async () => {
      reads++;
      return Response.json({ versions: { [pack.version]: { dist } } });
    };
    await assert.rejects(
      waitForLocalVersions([pack], options),
      /Invalid npm tarball metadata/,
    );
    assert.equal(reads, 1);
  }
});
