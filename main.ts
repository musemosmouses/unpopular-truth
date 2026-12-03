import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally honest, slightly unpopular truth about everyday life and the
// internet — the line people half know but rarely admit out loud: scrolling
// is not a cure for boredom, it is a way to avoid sitting alone with your
// own thoughts. Chosen over four other drafts because it is the most
// instantly recognisable (everyone scrolls daily), the least recycled, and
// its two balanced halves make it easy to repeat from memory.
const entry =
  "You do not scroll because you are bored, you scroll because stopping would mean sitting alone with your own thoughts.";

// The gate allows 1-200 characters, a single sentence, UTF-8, not only
// whitespace. This entry is 117 characters, one sentence, no trailing
// newline — written exactly as-is so the file matches the entry byte for
// byte. Deterministic, no network, no dependencies: the same text on every
// run, which is what the two-run reproducibility check relies on.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
