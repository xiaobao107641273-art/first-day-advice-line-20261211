// First Day Advice entry: assertion, pipeline, enforcement in one line.
// Deterministic, no network; writes exactly that line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const advice =
  "Your first job isn't the task — it's earning the second one: verify before you report, and say 'I don't know' before you guess.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice, "utf8");
