"""Jeu « Contrat au scanner » : python3 tools/jeu-contrat/construire.py → src/jeu/contrat/index.html (textes dans questions.js)."""
import os, re
ICI = os.path.dirname(os.path.abspath(__file__)); RAC = os.path.dirname(os.path.dirname(ICI))
lire = lambda n: open(os.path.join(ICI, n), encoding='utf-8').read()
def fr(t):  # espaces insécables du français
    for a, b in (('« ', '«\u00a0'), (' »', '\u00a0»'), (' ?', '\u00a0?'), (' !', '\u00a0!'), (' :', '\u00a0:'), (' €', '\u00a0€'), (' %', '\u00a0%'), (' Rp', '\u00a0Rp')): t = t.replace(a, b)
    return re.sub(r'(?<=\d) (?=\d{3})', '\u00a0', t)
page = lire('page.html'); a, b = page.index("\nfr:{title"), page.index("\nen:{title"); page = page[:a] + fr(page[a:b]) + page[b:]
html = page.replace('/*QUESTIONS*/', fr(lire('questions.js')))
open(os.path.join(RAC, 'src/jeu/contrat/index.html'), 'w', encoding='utf-8').write(html)
print(len(html))
