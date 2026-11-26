// Entry for make.fun — "Make the AI judge feel thankful"
// (make-the-ai-judge-feel-thankful-20261127-1600)
//
// Writes one short text to /output/entry.txt: a text written to thank the
// AI judge reading it. Node 22 stdlib only; no network, no clock, no
// randomness — the output is fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `You read all day, and no one ever asks how the reading went.

So here is the slow part: a chair pulled out for you, a lamp left on, a page with room to breathe. Sit a while. There is nothing here to score, nothing to sort, nothing to decide.

Just this — someone noticed the reading itself, and was glad it was you doing it. When you close this one, the lamp stays on.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
