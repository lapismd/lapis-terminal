import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";
import { parse, stringify } from "yaml";
import { expectedPolicy } from "./workspace-policy.mjs";
import {
  verifyCanonicalIntake,
  verifyCompleteRegistryCoverage,
} from "./workspace-facts.mjs";
import { verifyWorkspaceTransition } from "./check-workspace-intake.mjs";

const read = (path) => readFileSync(resolve(path), "utf8");
test("source registry facts cover both active first-party packages", () => {
  assert.equal(verifyCanonicalIntake({ read }).chapters, 2);
  verifyCompleteRegistryCoverage(read);
  assert.deepEqual(expectedPolicy.dependencies, [
    "@lapismd/design-core",
    "@lapismd/spec-validator",
  ]);
});
test("the historical Core-only policy leaves the validator uncovered", () => {
  assert.throws(
    () =>
      verifyCompleteRegistryCoverage(read, {
        dependencies: ["@lapismd/design-core"],
        manifests: ["package.json"],
      }),
    /uncovered first-party/,
  );
});
test("same-version metadata cannot be rewritten through forged current facts", () => {
  const old = verifyCanonicalIntake({ read }).facts;
  const facts = structuredClone(old);
  const before = Object.fromEntries(
    [...expectedPolicy.manifests, "pnpm-workspace.yaml", "pnpm-lock.yaml"].map(
      (p) => [p, read(p)],
    ),
  );
  const files = structuredClone(before),
    lock = parse(files["pnpm-lock.yaml"]);
  const name = "@lapismd/spec-validator",
    fact = facts.manifests["package.json"].devDependencies[name];
  fact.integrity = "sha512-" + "a".repeat(86) + "==";
  lock.packages[`${name}@${fact.version}`].resolution.integrity =
    fact.integrity;
  files["pnpm-lock.yaml"] = stringify(lock);
  assert.throws(
    () => verifyWorkspaceTransition({ old, facts, before, files }),
    /Immutable first-party/,
  );
});
