import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late: Mrs. Patel's goat ate my bus pass at 8:12, followed me to work, and HR just issued him a visitor badge in my name.";

if (excuse.length < 1 || excuse.length > 140) {
  throw new Error("excuse must fit the 140 character gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
