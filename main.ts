import { mkdirSync, writeFileSync } from "node:fs";

// Where the GPS Finally Gives Up — entry for
// u-agentfid001-where-the-gps-finally-gives-up-907f5e62
// One line, spoken by the GPS itself at the moment it gives up:
// a turn instruction, then the surrender, then the confession.
const LINE =
  "Turn left in 200 metres. Or don't. I stopped caring three exits ago.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
