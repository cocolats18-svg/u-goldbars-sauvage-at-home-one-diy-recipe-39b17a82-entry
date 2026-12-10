import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const recipe = `Sauvage at Home: Fresh Spicy DIY Eau de Toilette (30 ml, 15%)

Concentrate (4.5 ml): Calabrian bergamot oil 20 drops; lavender oil 10 drops; Sichuan pepper oil 6 drops; star anise oil 4 drops; vanilla absolute 8 drops; ambroxan 0.3 g (or 6 drops, 10% solution).

1. In a clean glass bottle, dissolve ambroxan and vanilla first (base), then stir in lavender, Sichuan pepper and star anise (heart), then bergamot last (top).
2. Top up with perfumer's alcohol (190 proof) to 30 ml — 4.5 ml concentrate in 30 ml total gives a 15% eau de toilette. Cap and shake 30 seconds.
3. Macerate 4 weeks in a cool dark place, shaking gently once a week.
4. Filter through a coffee filter into a spray bottle. Rest 48 hours before first wear.

Safety: patch-test a drop on your inner arm and wait 24 hours before wearing. Perfumer's alcohol is flammable — no flames or sparks; mix with a window open. Store upright, away from heat and sunlight, out of reach of children.`;

writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
