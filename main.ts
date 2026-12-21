// Good Girl, Inspired: A Kitchen Perfumery Recipe
// Writes one inspired-by recipe (at most 1000 characters) to /output/entry.txt.
// Only the public notes are used: almond, coffee, tuberose, jasmine sambac,
// tonka bean, cacao and vanilla. Perfumer's alcohol is the carrier, not a note.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const recipe = `Good Girl, Inspired — Kitchen Perfumery (30.0 g spray)

Use a 0.1 g scale, a clean glass bottle and cosmetic-grade single-note extracts/absolutes. Weigh:
Top: almond 0.3 g, coffee 0.6 g
Heart: tuberose 0.8 g, jasmine sambac 0.7 g
Base: vanilla 1.2 g, tonka bean 0.5 g, cacao 0.4 g
Carrier: perfumer's alcohol 25.5 g
Total 30.0 g (15% scent).

Method: Tare the bottle on the scale and add the alcohol. Swirl in the base notes, then the heart notes, then the top notes. Cap, shake 30 seconds and label with the date. Macerate 3 weeks in a cool, dark cupboard, shaking gently daily in week 1, then leave undisturbed. Decant into a spray bottle: warm florals over a sweet, dark base.

Safety: Inspired by, not identical to, the original. Use cosmetic almond extract, never bitter almond oil, and follow any lower supplier skin limit. Keep away from flames, eyes and broken skin. Patch-test a drop inside the elbow for 24 hours; do not use if it itches, burns or reddens.`;

if (recipe.length > 1000) {
  throw new Error(`Recipe is ${recipe.length} characters; the limit is 1000.`);
}

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, recipe + "\n", "utf8");
} catch {
  const fallback = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(fallback), { recursive: true });
  writeFileSync(fallback, recipe + "\n", "utf8");
}

console.log(recipe);
console.log(`\n[${recipe.length} characters]`);
