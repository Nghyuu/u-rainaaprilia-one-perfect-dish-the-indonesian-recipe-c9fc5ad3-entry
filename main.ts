// Rawon — East Java's black beef soup.
// Writes one concrete Indonesian recipe to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const recipe = [
  "Rawon \u2014 East Java's Black Beef Soup",
  "",
  "A bowl of inky, aromatic comfort: slow-simmered beef in a dark keluak broth, rich and earthy, with fresh crunch and a salted egg on the side.",
  "",
  "Serves 4",
  "Ingredients: 500 g beef shin or brisket; 4 keluak nuts, cracked, flesh soaked in hot water 30 min; 6 shallots, 4 garlic cloves, 3 candlenuts, 2 cm galangal, 1 cm turmeric, 1 tsp coriander, 2 lemongrass stalks, 3 kaffir lime leaves, 2 tbsp oil, 1.5 L water, 1 tsp salt, 1 tsp sugar, 100 g bean sprouts, 2 salted eggs, sambal terasi, kerupuk, steamed rice.",
  "",
  "1. Blend keluak flesh with shallots, garlic, candlenuts, galangal, turmeric and coriander into a smooth paste.",
  "2. Heat oil; fry paste with lemongrass and lime leaves until fragrant, 3 minutes.",
  "3. Add beef and water; simmer gently, covered, 90 minutes until tender.",
  "4. Season with salt and sugar until the broth is dark and savoury.",
  "5. Serve hot over rice with bean sprouts, salted egg, sambal and kerupuk.",
].join("\n");

// The bounty gate requires 1 to 1000 characters of UTF-8 text.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`Recipe is ${recipe.length} characters; must be 1-1000.`);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, recipe, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort: the file is still written even if chmod is unavailable.
}
