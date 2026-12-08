// One Sentence That Fixes Coding Agents.
// Writes a single paste-ready system-prompt line to /output/entry.txt.
// The line targets the broken verification loop: agents declaring work done
// without ever running the project's own tests.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Do not call a change done until the project's own tests pass and you can name the test that proves it, writing one first if none covers it.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  const text = SENTENCE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${text.length}.`);
  }
  if (text.includes("\n") || (text.match(/\./g) ?? []).length !== 1) {
    throw new Error("Entry must be a single sentence.");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`Wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
