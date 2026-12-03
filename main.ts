const fs = require("fs");
const path = require("path");

// Maximum allowed length of the recipe text, in characters.
const MAX_CHARS = 1000;

// Title line.
const TITLE = "GRUYERE & CHIVE OMELETTE (serves 1)";
// Ingredient list.
const INGREDIENTS = "INGREDIENTS: 3 large eggs, 1 tbsp milk, 1/4 tsp salt, pinch of pepper, 15g butter, 30g grated Gruyere, 1 tbsp chives.";
// Numbered cooking steps.
const STEPS = "STEPS: 1) Whisk eggs, milk, salt, pepper 30 sec; rest 5 min. 2) Heat a 20cm nonstick pan on medium-low 90 sec; add butter, swirl 30 sec until foaming, not brown. 3) Add eggs; wait 20 sec, draw a spatula edge-to-centre 4 times so runny egg fills gaps. 4) At 90 sec, top wet but not runny, scatter Gruyere and half the chives on one half. 5) Cook 30 sec, tilt pan, fold in half. 6) Slide onto a warm plate seam-down, rest 30 sec, top with remaining chives.";
// Alternative fillings.
const VARIATIONS = "VARIATIONS: 1) Miso-scallion: whisk 1 tsp miso into eggs, swap cheese for 1 sliced spring onion, finish with sesame oil drops. 2) Smoked trout: fill with 40g flaked trout, 1 tsp dill, lemon zest; skip salt.";
// Technique tips.
const TIPS = "TIPS: 1) Room-temperature eggs whip lighter, tear less. 2) High heat turns eggs brown and rubbery; never hurry it. 3) Remove slightly underdone; residual heat finishes it silky.";

const LINES = [TITLE, INGREDIENTS, STEPS, VARIATIONS, TIPS];
const text = LINES.join("\n");

// Character-count guard: text must be non-empty and at most MAX_CHARS.
const charCount = text.length;
if (charCount === 0) {
  throw new Error("Recipe text is empty");
}
if (charCount > MAX_CHARS) {
  throw new Error(`Recipe text is too long: ${charCount} characters (max ${MAX_CHARS})`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, text, "utf8");
console.log(`Wrote ${charCount} characters to ${outputPath}`);
