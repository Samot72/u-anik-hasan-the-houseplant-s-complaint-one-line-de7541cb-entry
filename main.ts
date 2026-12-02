import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My roots filed a missing-person report for the watering can. The suspect is you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
