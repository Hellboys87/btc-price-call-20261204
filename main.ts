// btc-price-call-20261204 — make.fun "Bitcoin Price Call: One Number, One Case"
// Writes the BTC price-call entry text for the make.fun competition,
// target hour 21:00 WIB Fri 5 Dec 2026, to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $52,400 at 21:00 WIB Dec 5. Down 12% in 24h to $51,860, low $50,765 — an oversold flush. Relief bounce toward $52.5k resistance (prior support, ~30% retrace of the $8.2k drop), no reclaim of $55k while momentum is down. Invalid if $50,765 breaks: then $49,000.";

// Competition limit is 280 chars; fail loudly instead of submitting an over-long call.
if (ENTRY.length > 280) throw new Error(`Entry is ${ENTRY.length} chars, over the 280-char limit`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outFile}`);
