import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "In 2030, your lease will include a 47-page addendum on whether your monstera is a subtenant, a pet, or legally load-bearing.";

// Respect the harness-provided output directory; fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, prediction, "utf8");
