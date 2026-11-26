import { mkdirSync, writeFileSync } from "node:fs";

const line = "You've pressed all twelve buttons, so now we're touring your indecision floor by floor.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
