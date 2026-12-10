// Donut Duel: Recipes Go Head to Head — make.fun program/v1 entry.
// Writes our best donut recipe to /output/entry.txt and exits immediately.
// Node 22, built-ins only, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Brown-Butter Brioche Donuts with Maple Glaze (makes 8)\n" +
  "\n" +
  "Dough: 250g bread flour, 30g caster sugar, 5g instant yeast, 4g fine salt, 1 egg + 1 yolk, 120ml warm whole milk (40C), 40g soft unsalted butter, 1 tsp vanilla extract.\n" +
  "\n" +
  "1. Whisk flour, sugar, yeast and salt in a bowl. Add milk, egg, yolk and vanilla; knead 5 min until smooth.\n" +
  "2. Beat in the butter a spoonful at a time; knead 8 min more until glossy and stretchy.\n" +
  "3. Cover and rise 60-75 min in a warm spot (about 25C) until doubled.\n" +
  "4. Roll to 1.5cm thick. Cut 8cm rounds with 3cm holes. Rest on floured paper 20 min until puffy.\n" +
  "5. Fry in oil at 175C (350F), 60-75 seconds a side, until deep golden. Drain on a rack 5 min.\n" +
  "6. Glaze: melt 30g butter until nutty brown; whisk with 120g icing sugar, 2 tbsp maple syrup, 1 tbsp warm milk and a pinch of salt. Dip the tops; scatter 30g toasted chopped hazelnuts. Eat warm.";

// The gate requires 1-1000 characters; fail loudly instead of writing an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe is ${RECIPE.length} characters, outside the 1-1000 gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
