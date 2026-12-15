import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STATUS_LINE: string =
  "Good news on the quick typo fix: Day 3 of my full rewrite just passed CI, and to keep the PR focused I faithfully ported the typo for a follow-up.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), STATUS_LINE, "utf8");
