import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { sourceIntakeReader } from "./source-intake-reader.mjs";

test("workspace intake binds source bytes and changed paths to one immutable range", () => {
  const directory = mkdtempSync(join(tmpdir(), "terminal-source-range-"));
  try {
    const event = join(directory, "event.json"),
      base = "b".repeat(40);
    writeFileSync(
      event,
      JSON.stringify({ pull_request: { base: { sha: base } } }),
    );
    const calls = [];
    const read = sourceIntakeReader(
      directory,
      (binary, args) => {
        calls.push([binary, args]);
        return args[0] === "rev-parse" ? "a".repeat(40) : "{}";
      },
      false,
      { GITHUB_EVENT_NAME: "pull_request", GITHUB_EVENT_PATH: event },
    );
    assert.equal(read.sourceSha, base);
    assert.equal(typeof read.changedFiles, "function");
    assert.equal(read("package.json"), "{}");
    assert.deepEqual(calls, [["git", ["show", `${base}:package.json`]]]);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
