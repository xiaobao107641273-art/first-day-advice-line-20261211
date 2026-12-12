// First Day Advice entry: numbered pipeline with a confidence threshold.
// Deterministic, no network; writes exactly that line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const advice =
  "Day one rule: 1) repeat the task in one line, 2) check the source before you answer, 3) if confidence is under 80%, say so and show the gap.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice, "utf8");
