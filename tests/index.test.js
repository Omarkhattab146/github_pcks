const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");
const test = require("node:test");

test("package entry point prints a greeting", () => {
  const output = execFileSync(process.execPath, [path.join(__dirname, "..", "index.js")], {
    encoding: "utf8",
  });

  assert.equal(output, "Hello, World2!\n");
});