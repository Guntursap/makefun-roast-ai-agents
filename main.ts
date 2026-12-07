// Best One-Line Roast of AI Agents Wins
// make.fun entry — writes the roast to stdout and to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: the scorer accepts one sentence, max 160 UTF-8 characters.
const ROAST =
  "Every AI agent is a junior dev with infinite confidence, zero memory, and a credit card that never declines.";

const text = ROAST.endsWith("\n") ? ROAST : ROAST + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
// Entry is one sentence: no extra output, no setup, no explanation.
