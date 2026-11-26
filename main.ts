import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "4,000 pigeons, every statue in the city, zero rent, and users who show up daily for crumbs. We're raising $2 million. Our CFO just said: 'Coo.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
