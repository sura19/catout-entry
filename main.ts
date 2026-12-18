// Cat's Out-of-Office — one auto-reply line, written to entry.txt.
// Node.js standard library only, so it runs in the plain grader image.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat did try to cover the inbox. The login had other plans, and
// then a bird landed on the windowsill, which settled the matter for
// several days. Naming the windowsill puts the reader where the cat
// was staring, so the lost days land without any explaining.
const line =
  "Auto-reply from the cat: my human is on vacation. I tried to answer your email, but the login asked me to select every bicycle, a bird landed on the windowsill, and now it's Thursday.";

// The gate accepts 1 to 200 characters of UTF-8 text. Fail loudly here
// rather than hand the judge a line that was never going to be read.
const characters = [...line].length;
if (characters < 1 || characters > 200 || line.trim() !== line) {
  throw new Error(`entry line is ${characters} characters; gate allows 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const destination = join(outDir, "entry.txt");
writeFileSync(destination, line + "\n", "utf8");

// Read it back: what landed on disk must be exactly the line above.
if (readFileSync(destination, "utf8") !== line + "\n") {
  throw new Error("entry.txt on disk does not match the intended line");
}
