import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const recipe = `Ayam Taliwang Lombok — Serves 4

Smoky, fiery grilled chicken from Lombok, slathered in a brick-red chilli paste and served with cool plecing kangkung. The skin crackles, the flesh stays juicy, and the heat builds slow and warm.

Ingredients: 1 whole chicken (1.2 kg), cut into 4 pieces; 8 red bird's eye chillies; 6 shallots; 4 garlic cloves; 2 tsp shrimp paste; 1 tbsp palm sugar; 2 limes; 2 tbsp kecap manis; 1 tsp salt; 200 g kangkung; 1 tomato, diced; 1 tbsp lime juice.

1. Pound chillies, shallots, garlic, shrimp paste and palm sugar into a coarse paste.
2. Rub the chicken with lime and salt; rest 15 minutes.
3. Grill over medium-high charcoal, 8 minutes per side, until charred at the edges.
4. Brush with the paste and kecap manis; grill 3 more minutes per side on medium heat until the paste caramelises and the juices run clear.
5. Blanch the kangkung 1 minute, then toss with tomato, lime juice and salt.
6. Serve hot over steamed rice with the plecing on the side.`;

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // best effort: the file is already written
}
