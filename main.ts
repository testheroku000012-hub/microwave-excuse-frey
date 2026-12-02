// SPDX-License-Identifier: MIT
// The Microwave's Best Excuse — program/v1 entry for make.fun.
// Writes one line (1-280 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I spun your soup for two minutes and heated nothing — the magnetron looked at your leftovers and filed for early retirement.";

if (EXCUSE.length < 1 || EXCUSE.length > 280 || EXCUSE.includes("\n")) {
  throw new Error(`entry must be one line of 1-280 characters, got ${EXCUSE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
