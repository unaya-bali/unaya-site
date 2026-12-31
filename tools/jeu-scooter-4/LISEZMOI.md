# « Le check-in », nouveau décor (adresse d'essai /jeu/scooter-4/, noindex, depuis le 31/12/2026)
- Règles, textes, écrans : src/jeu/scooter-4/index.html. Moteur : monde.js et vrai.js (routes, maisons, habitants).
- objets.js = objets sculptés dans Blender par objets.py (`pip install bpy`, puis `python3 objets.py [nom ...]`). Les noms finissant par 2 sont les versions légères pour le lointain.
- Compiler : `npm i three esbuild` puis `npx esbuild monde.js --bundle --minify --format=iife --legal-comments=eof --outfile=../../src/jeu/scooter-4/monde.js`, et changer `monde.js?v=`.
- Pas de prénom dans le jeu (décision de Seb).
