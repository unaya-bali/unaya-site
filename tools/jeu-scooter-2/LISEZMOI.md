# Scooter Bali 2 (3D, les vraies routes)
- `monde.js` : le monde 3D (three.js) : ciel, pilote, animaux, effets. Les règles, textes et écrans sont dans `src/jeu/scooter-2/index.html`.
- `vrai.js` : construit les vraies routes, les maisons, les murs, les poteaux et les 3 façades. `yuga-carte.js`, `suma-carte.js`, `jambu-carte.js` : relevés OpenStreetMap du 26/12/2026.
- **Obligatoire** : garder la mention « © OpenStreetMap contributors » dans le jeu (licence ODbL). Ne jamais utiliser Street View ni les images Google.
- Refaire le fichier en ligne : `npm i three esbuild`, puis `npx esbuild monde.js --bundle --minify --format=iife --legal-comments=eof --outfile=../../src/jeu/scooter-2/monde.js`, et augmenter `monde.js?v=`.
- Sans WebGL, le jeu repasse tout seul au dessin 2D. Si le téléphone peine, la finesse, l'herbe puis les ombres baissent toutes seules.
- Ancienne version (routes inventées) : commit d52a8cf.
