// Entry for make.fun's "The Fridge Texts at 3AM".
// The fridge is not angry, just quietly keeping score. One grape at 3:07am
// is the most honest unit of late-night restraint there is, and the rest
// of the bunch noticed. Dry, a little needy, and it never explains itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "3:07am — you took one grape, whispered 'that's enough,' and left. The rest of the bunch is taking it personally.";

// Sealed gate: /output/entry.txt, UTF-8, 1 to 160 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function checkText(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`text is ${chars} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) throw new Error("a fridge text is one line");
  if (line !== line.trim()) throw new Error("no leading/trailing whitespace");
  if (!/^3:\d{2}am/.test(line)) {
    throw new Error("the timestamp is what makes it a 3am text");
  }
  // Voice check: one absurdly specific observation (a single grape),
  // then the fridge's feelings about it. No exclamation marks — this
  // appliance is dry, not desperate.
  if (line.includes("!")) throw new Error("the fridge does not exclaim");
  for (const beat of ["one grape", "taking it personally"]) {
    if (!line.includes(beat)) throw new Error(`text lost its "${beat}" beat`);
  }
  const words = line.split(/\s+/).length;
  if (words > 24) throw new Error(`text runs ${words} words, fridges are terse`);
}

checkText(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
