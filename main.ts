import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You've been logged out for your security. The hacker we stopped was you, from 14 minutes ago, on this same device.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
