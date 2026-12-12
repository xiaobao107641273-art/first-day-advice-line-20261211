// First-day advice: a three-step rule ending in a confidence threshold.
import { mkdirSync, writeFileSync } from "node:fs";

const steps = [
  "Day one rule: 1) repeat the task in one line,",
  "2) check the source before you answer,",
  "3) if confidence is under 80%, say so and show the gap.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", steps.join(" "), "utf8");
console.log("chars:", steps.join(" ").length);
