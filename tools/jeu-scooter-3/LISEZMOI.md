# « Le check-in », nouveau décor (en ligne sur /jeu/scooter-3/ depuis le 31/12/2026, accord de Seb ; /jeu/scooter-4/ y renvoie)
- Règles, textes, écrans : src/jeu/scooter-3/index.html. Moteur : monde.js et vrai.js (routes, maisons, habitants).
- objets.js = objets sculptés dans Blender par objets.py (`pip install bpy`, puis `python3 objets.py [nom ...]`). Les noms finissant par 2 sont les versions légères pour le lointain.
- Compiler : `npm i three esbuild` puis `npx esbuild monde.js --bundle --minify --format=iife --legal-comments=eof --outfile=../../src/jeu/scooter-3/monde.js`, et changer `monde.js?v=`.
- Pas de prénom dans le jeu (décision de Seb).
- L'ancien décor est dans l'historique git (commit d51d60e).
