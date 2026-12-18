// cat-ooo-18 — the cat's out-of-office auto-reply, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and echoed to stdout
// byte-for-byte. Gate: UTF-8 text of 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "AUTO-REPLY: I, the cat, am acting manager while my human vacations. Urgent? Leave a cardboard box by the door. Gary from Accounting left two. I approved the smaller one.";

// Count characters (code points), not UTF-16 units, to match the gate.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 200 || entry.trim().length === 0) {
  throw new Error(`entry of ${charCount} chars fails gate 1-200 / non-whitespace`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
