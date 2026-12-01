// The Funniest Deadline Excuse — entry program.
// Writes the excuse line to /output/entry.txt. No network, no
// environment, no randomness: the output is always exactly this line.
// One line, spoken out loud, a human's own words to the boss.
// The line is 98 characters, inside the gate's 1–120 range.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "My Wi-Fi died, my hotspot died, and the neighbor's Wi-Fi is called 'Nice Try, Dave.' I'm not Dave.";
const outputDir = "/output";
const destination = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, line, "utf8");
console.log(`wrote ${destination} (${line.length} characters)`);
