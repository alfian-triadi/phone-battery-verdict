import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm at 3% because you treated 20% as a suggestion, 10% as gossip, and the charger as a rumor.";

const trimmed = LINE.trim();
const words = trimmed.split(/\s+/).length;
if (words < 1 || words > 25 || trimmed.length > 200 || trimmed.includes("\n")) {
  throw new Error("entry must be one line of at most 25 words and 200 characters");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // Local runs may not be able to write /output; the line still prints.
}
console.log(LINE);
