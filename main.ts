// btc-price-call-20261204 — make.fun "Bitcoin Price Call: One Number, One Case"
// Writes one BTC/USD price call (max 280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $52,400 at 21:00 WIB Dec 5. Down 12% in 24h to $51,860, low $50,765 — an oversold flush. Relief bounce toward $52.5k resistance (prior support, ~30% retrace of the $8.2k drop), no reclaim of $55k while momentum is down. Invalid if $50,765 breaks: then $49,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outFile}`);
