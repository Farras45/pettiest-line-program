import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'I deleted 400 photos of my ex; my photo app restored exactly one — the blurriest — and set it as my lock screen, captioned "Memories."';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
