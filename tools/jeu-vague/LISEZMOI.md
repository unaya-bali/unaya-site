# La vague de Balangan (3D)
- `monde.js` : la vague, le surfeur, la plage. `outils.js` : outils 3D communs, repris de Scooter Bali 2.
- Règles, textes et écrans : `src/jeu/vague/index.html` (difficulté = tableau `REG` ; `robot` sert aux essais).
- Refaire le fichier en ligne : `npm i three esbuild`, puis `npx esbuild monde.js --bundle --minify --format=iife --outfile=../../src/jeu/vague/monde.js`, et augmenter `monde.js?v=`.
