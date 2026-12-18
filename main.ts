import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Inspired-by Black Opium - 30.0g beginner spray
Scent materials are 10% dilutions in perfumer's alcohol (~4.5% aromatics), so potent absolutes stay weighable and gentle.
Weigh (0.1g scale):
Top: pear accord 1.5g, pink pepper oil 0.5g
Heart: jasmine absolute 1.5g, orange blossom absolute 1.0g
Core/base: vanilla absolute 4.0g, black coffee absolute 3.0g, patchouli oil 1.0g, cedarwood oil 1.0g
Perfumer's alcohol (96% ethanol) 16.5g
Total: 1.5+0.5+1.5+1+4+3+1+1+16.5 = 30.0g
Mix in a glass bottle: alcohol first, then cedar/patchouli, coffee/vanilla, florals, pear/pink pepper last. Cap, shake 30 seconds, label name/date.
Macerate 14 days cool/dark, shake daily week 1, rest 3 days. Test on paper first; if harsh, wait another week.
Safety: patch-test inner elbow 24h; stop if itching/redness. Avoid eyes/broken skin. Flammable: no flame/heat. Keep from children/pets; never ingest.
Pear-pepper sparkle, white flowers, dominant coffee-vanilla core, patchouli-cedar drydown.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(join(outDir, "entry.txt"));
