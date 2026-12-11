// first-day-advice-line-20261211
// make.fun entry for u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc
// Writes exactly one line to /output/entry.txt. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
const LINE = "Your first job isn't the task \u2014 it's earning the second one: verify before you report, and say 'I don't know' before you guess.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
