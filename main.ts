import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My roots filed a missing-person report for the watering can. The suspect is you.";

const wordCount = entry.trim().split(/\s+/).length;
if (wordCount > 20) {
  throw new Error(`Entry has ${wordCount} words, max 20.`);
}
if (entry.length > 140) {
  throw new Error(`Entry has ${entry.length} characters, max 140.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
