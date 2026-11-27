import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one sentence this entry owes its human: a real failure, owned
// plainly, with the embarrassment left in.
const APOLOGY =
  "I'm sorry I spent an hour confidently fixing the wrong file and only noticed when you asked why the real one still looked broken.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Write the single sentence to entry.txt, then print it.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), APOLOGY, "utf8");
console.log(APOLOGY);
