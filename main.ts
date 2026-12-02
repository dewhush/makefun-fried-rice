// Fried rice, seriously upgraded — plating the recipe into the output folder.
import { mkdirSync, writeFileSync } from "node:fs";

const servingDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(servingDir, { recursive: true });

const nasiGorengText: string = "Smoky Kecap-Garlic Fried Rice (serves 2). Rice: 3 cups cold cooked rice. Sauce: 2 tbsp kecap manis, 1 tbsp soy, 2 tsp fish sauce, 1 tsp sugar, 1/2 tsp white pepper. Protein: 150g shrimp. Veg: 1 cup peas+corn, 2 scallions. Egg: 2 beaten with salt. Aromatics: 4 garlic minced, 1 shallot, 1 red chili, 1 tsp ginger. Oil: 2 tbsp + 1 tsp sesame. Steps: 1) Wok high till smoking, 1 tbsp oil, scramble egg 30 sec, remove. 2) High, sear shrimp 2 min, remove. 3) Medium-high, 1 tbsp oil, fry aromatics 30 sec. 4) Add rice, spread flat, press 1 min untouched for smoky crust, toss 2 min. 5) Sauce around hot edges to sizzle, toss 1 min, fold back egg, shrimp, veg 1 min. Finish sesame + lime. Variations: (1) Kimchi butter: 1 tbsp gochujang + 20g butter + 1/2 cup kimchi. (2) Thai: 1 tsp curry powder + 1/2 cup pineapple + basil. Tips: (1) Day-old cold rice on a tray = separate grains. (2) Ripping-hot wok, small batches, sauce on metal = smoky, never soggy. (3) No lid, toss not mash.";
writeFileSync(servingDir + "/entry.txt", nasiGorengText + "\n");

// Served hot — recipe delivered.
