"""Jeu « Arnaque ou pas ? » : python3 tools/jeu-arnaque/construire.py → src/jeu/arnaque/index.html (textes dans messages.js)."""
import os
ICI = os.path.dirname(os.path.abspath(__file__)); RAC = os.path.dirname(os.path.dirname(ICI))
lire = lambda n: open(os.path.join(ICI, n), encoding='utf-8').read()
def fr(t):  # espaces insécables du français
    for a, b in (('« ', '«\u00a0'), (' »', '\u00a0»'), (' ?', '\u00a0?'), (' !', '\u00a0!'), (' :', '\u00a0:'), (' €', '\u00a0€'), (' %', '\u00a0%'), (' Rp', '\u00a0Rp')): t = t.replace(a, b)
    return t
page = lire('page.html'); a, b = page.index("\nfr:{title"), page.index("\nen:{title"); page = page[:a] + fr(page[a:b]) + page[b:]
html = page.replace('/*MESSAGES*/', fr(lire('messages.js')))
open(os.path.join(RAC, 'src/jeu/arnaque/index.html'), 'w', encoding='utf-8').write(html)
print(len(html))
