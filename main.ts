import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Keep your mother's voicemails, even the boring ones about groceries, because one ordinary Tuesday her voice will be the thing you cannot get back.";

const outputPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, line, "utf8");
