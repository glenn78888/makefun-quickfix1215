import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STATUS_LINE: string =
  "Quick update on the two-minute typo fix: Day 3 of the full rewrite is green, and to keep the PR focused I carefully migrated the original typo unchanged.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), STATUS_LINE, "utf8");
