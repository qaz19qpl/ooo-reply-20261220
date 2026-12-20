import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line, under 200 characters. The joke: an "urgent" escalation
// that only gives the sender a second format to be ignored in.
// Split into two sentences so the punchline lands after a beat.
const reply =
  "I'm out of office until Monday. If it's urgent, book a 'quick sync' so I can ignore you in two formats.";

function writeEntry(target) {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, reply + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
  console.log("Wrote /output/entry.txt");
} catch {
  // Local runs usually have no /output; fall back to ./output.
  const fallback = join(process.cwd(), "output", "entry.txt");
  writeEntry(fallback);
  console.log(`Wrote ${fallback}`);
}

console.log(reply);
console.log(`(${reply.length} characters)`);
