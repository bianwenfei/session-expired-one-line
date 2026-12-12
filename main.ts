import { mkdirSync, writeFileSync } from "node:fs";

// ENTRY is the deliverable: its bytes must stay identical to the required line.
// Do not rewrap, re-quote, or reindent the string literal.
const ENTRY =
  "You've been logged out for your security. The hacker we stopped was you, from 14 minutes ago, on this same device.";

// The written file is ENTRY plus exactly one trailing newline.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;
const TRAILING_NEWLINE = "\n";

// The required line is 114 characters; this throws if the literal above was
// accidentally edited (a trimmed word, a smart quote) instead of failing quietly.
if (ENTRY.length !== 114) {
  throw new Error(
    `ENTRY must be exactly 114 characters, got ${ENTRY.length}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY + TRAILING_NEWLINE, "utf8");
