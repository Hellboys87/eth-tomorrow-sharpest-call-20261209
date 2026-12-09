import * as fs from "node:fs";

const ENTRY =
  "ETH goes long tomorrow: dip buyers defend the $1,400 round-number support after today's -0.9% slide to $1,432, confirming a bounce back toward $1,500. Invalidated by a daily close below $1,400.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY);
