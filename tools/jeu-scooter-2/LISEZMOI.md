# Scooter Bali 2 (3D)
- `monde.js` : le monde 3D (three.js). Les règles, textes et écrans sont dans `src/jeu/scooter-2/index.html`.
- Refaire le fichier en ligne : `npm i three esbuild`, puis `npx esbuild monde.js --bundle --minify --format=iife --outfile=../../src/jeu/scooter-2/monde.js`, et augmenter `monde.js?v=`.
- Sans WebGL, le jeu repasse tout seul au dessin 2D de Scooter Bali.
- Si le téléphone peine, la finesse, l'herbe puis les ombres baissent toutes seules.
