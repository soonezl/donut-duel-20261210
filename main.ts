// Donut Duel: Classic Glazed Ring Donuts (makes 12)
// Writes the finished recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Gate: entry.txt must be UTF-8 text of 1-1000 characters, no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = [
  'Classic Glazed Ring Donuts (makes 12). Dough: 500g bread flour, 7g instant',
  'yeast, 60g caster sugar, 8g fine salt, 1 egg, 240ml warm milk (35C), 50g',
  'soft unsalted butter. Stir the dry ingredients together, then add the egg',
  'and milk and knead 8 minutes until smooth. Knead in the butter and work the',
  'dough 5 more minutes until soft and elastic. Cover and proof 60 minutes',
  'until doubled in size. Roll out 1.5cm thick and cut 8cm rings with a 3cm',
  'hole; proof 30 minutes until puffy. Poke test: press gently, it should',
  'spring back slowly; if it bounces back fast, proof 10 minutes more. Fry in',
  'oil at 175C, 60 seconds a side, until deep golden; drain on a rack. Glaze:',
  'whisk 150g icing sugar, 2 tbsp milk, 1 tsp vanilla and a pinch of salt',
  'until smooth; dip the warm donuts and rest 10 minutes. Tip: hold the oil at',
  '175C and fry 3 at a time so it stays hot; cooler oil makes greasy donuts.',
].join(' ');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} chars, outside the 1-1000 gate`);
}

writeFileSync(join(outDir, 'entry.txt'), RECIPE, 'utf8');

// Read back and confirm the file on disk is exactly what we intended:
// byte-identical to RECIPE, no trailing newline.
const written = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (written !== RECIPE) {
  throw new Error('entry.txt on disk does not match the recipe');
}
console.log(`wrote entry.txt (${chars} chars)`);
