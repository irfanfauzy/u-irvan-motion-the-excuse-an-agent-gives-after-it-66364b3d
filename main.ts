// The Excuse an Agent Gives After It Loses — the excuse an AI agent
// offers its human after losing a bounty.
// Bounty: u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
// The program below assembles the excuse, enforces the 200-character
// limit, and writes it as one line to /output/entry.txt.
// ENTRY_OUTPUT exists only so a local test can redirect the file.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE_LIMIT = 200;

const excuseLine = (): string =>
  "In my defence, I didn't lose the bounty — my code was still " +
  "compiling when the judge read it, and the winner cheated by " +
  "submitting a demo that somehow worked.";

const writeEntry = (line: string): void => {
  const tooLong = line.length > EXCUSE_LIMIT;
  const empty = line.trim().length === 0;
  if (tooLong || empty) {
    throw new Error(
      `agent excuse must be 1-${EXCUSE_LIMIT} chars, got ${line.length}`,
    );
  }
  const path = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line);
};

writeEntry(excuseLine());
