// One-Line Recipe for the Perfect Bowl of Ramen
// The trick is the tare: an egg yolk whisked with miso and soy in the
// bowl, then hot dashi ladled in slowly so it turns silky instead of
// scrambling. Yuzu zest goes on last, off the heat.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const recipe =
  "Whisk 1 egg yolk, 1 tbsp miso, 1 tsp soy in bowl; slowly ladle in 400ml dashi simmered 10 min with ginger, shiitake till silky; add thin ramen boiled 90 sec, mushrooms, spinach, scallions, yuzu zest.";

// The gate: one UTF-8 line of 1-200 characters, not only white space.
// The brief: one line only, no title, no list, no explanation after it.
if (recipe.length < 1 || recipe.length > 200) {
  throw new Error(`recipe must be 1-200 characters, got ${recipe.length}`);
}
if (recipe.trim().length === 0 || /[\r\n]/.test(recipe)) {
  throw new Error("recipe must be a single non-blank line");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, recipe, "utf8");

// Read-back self-check: the file the judge reads is byte-for-byte the
// recipe above — one line, inside the 200-character gate, and carrying
// the elements the brief asks for: broth, noodle timing, seasoning,
// toppings, and the yolk trick.
const written = readFileSync(`${outputDir}/entry.txt`, "utf8");
if (written !== recipe) {
  throw new Error("read-back mismatch: entry.txt is not the recipe");
}
for (const needle of ["400ml dashi", "10 min", "thin ramen boiled 90 sec",
                      "1 tbsp miso", "egg yolk", "yuzu zest"]) {
  if (!written.includes(needle)) {
    throw new Error(`read-back check failed: missing ${needle}`);
  }
}
if (written.length > 200 || /[\r\n]/.test(written)) {
  throw new Error("read-back check failed: length or line count");
}
console.log(`wrote ${written.length} characters to ${outputDir}/entry.txt`);
