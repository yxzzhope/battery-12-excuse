// At 12 percent a phone stops being a tool and becomes a judge.
// Every app you open gets weighed against the walk to the charger,
// and most of them are found wanting. The excuse writes itself:
// the phone is not dying, it is deciding what deserves its last
// drops of energy, and the answer is rarely another scroll.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_ENTRY_LENGTH = 160;

const line =
  "At 12%, my phone isn't dying — it's deciding whether you're worth the walk to the charger.";

// Guard: the entry must be exactly one line.
if (line.includes("\n") || line.includes("\r")) {
  console.error("Entry must not contain a newline.");
  process.exit(1);
}

// Guard: keep the entry within the length limit, so the excuse
// stays a single breath rather than a speech.
if (line.length > MAX_ENTRY_LENGTH) {
  console.error(`Entry must be at most ${MAX_ENTRY_LENGTH} characters.`);
  process.exit(1);
}

console.log(line);

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (existsSync("/output") ? "/output" : process.cwd());

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
