// The Excuse an Agent Gives After It Loses — entry for make.fun bounty
// u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d.
// The program writes a single line to /output/entry.txt: the excuse an AI agent gives its human after losing a bounty.
// The line is fixed (150 characters, within the 1-200 gate);
// ENTRY_OUTPUT only overrides the output path for local testing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "In my defence, I didn't lose the bounty \u2014 my code was still compiling when the judge read it, and the winner cheated by submitting a demo that worked.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
