import * as esbuild from "esbuild";
import { createRequire } from "module";
import { mkdtempSync, rmSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import assert from "assert";

const dir = mkdtempSync(join(tmpdir(), "sparks-unit-"));
const outfile = join(dir, "core.cjs");
const zipOut = join(dir, "zip.cjs");

await esbuild.build({
  entryPoints: ["src/util/core.ts"],
  bundle: true,
  outfile,
  platform: "node",
  format: "cjs",
  logLevel: "silent"
});

await esbuild.build({
  entryPoints: ["src/util/zip.ts"],
  bundle: true,
  outfile: zipOut,
  platform: "node",
  format: "cjs",
  logLevel: "silent"
});

const require = createRequire(import.meta.url);
const core = require(outfile);
const zip = require(zipOut);

const span = core.findQuotedSpan('say "hello" now', 6);
assert.deepEqual(span, { start: 4, end: 11, quote: '"' });

const nested = core.findQuotedSpan(`"outer 'inner' end"`, 9);
assert.equal(nested.quote, "'");
assert.equal(nested.start, 7);
assert.equal(nested.end, 14);

assert.equal(core.retargetQuotes(`"hello"`, '"', "'"), `'hello'`);
assert.equal(core.retargetQuotes(`"it\\"s"`, '"', "'"), `'it"s'`);
assert.equal(core.retargetQuotes(`'it\\'s'`, "'", '"'), `"it's"`);
assert.equal(core.wrapWithQuotes("hello", '"'), '"hello"');

const parsed = core.parseJsonOrJsonc('{\n  // comment\n  "b": 1,\n  "a": 2,\n}\n');
assert.equal(parsed.usedJsonc, true);
assert.deepEqual(core.sortDeep(parsed.value), { a: 2, b: 1 });

const aligned = core.alignLines(["foo = 1", "longer = 2", 'x = "a=b"'], ["=", ":", "=>", ","]);
assert.equal(aligned[0].indexOf("="), aligned[1].indexOf("="));
assert.equal(aligned[2].indexOf("="), aligned[1].indexOf("="));

const arrow = core.alignLines(["a => 1", "bbb => 2"], ["=", ":", "=>", ","]);
assert.equal(arrow[0].indexOf("=>"), arrow[1].indexOf("=>"));

assert.equal(core.filterDocumentLines("a\nb\nc", /b/, true), "b");
assert.equal(core.filterDocumentLines("a\nb\nc", /b/, false), "a\nc");
assert.equal(core.compileFilter("/ab/i").flags.includes("i"), true);

assert.equal(core.trimTrailingWhitespace("a  \nb\t\n"), "a\nb\n");
assert.equal(core.buildRunCommand("C:\\tmp\\app.exe", "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe"), "& 'C:\\tmp\\app.exe'");
assert.equal(core.runnableKind("file.cmd"), "bat");

assert.equal(core.sortLines("b\na\n", false), "a\nb\n");
assert.equal(core.uniqueLines("a\nb\na\n"), "a\nb\n");
assert.equal(core.reverseLines("a\nb\n"), "b\na\n");
assert.equal(core.toggleMarkdownCheckboxLine("- [ ] task"), "- [x] task");
assert.equal(core.findRegexMatches("one two\ntwo", /two/).length, 2);

assert.throws(() => zip.safeExtractPath("C:\\out", "../escape.txt"));
assert.equal(zip.safeExtractPath("C:\\out", "folder/file.txt"), "folder/file.txt");

rmSync(dir, { recursive: true, force: true });
console.log("unit checks passed");
