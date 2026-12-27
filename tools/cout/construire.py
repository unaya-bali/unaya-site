"""« Le vrai coût d'une villa » (partie investir) : python3 tools/cout/construire.py
→ src/pages/{fr,en}/VraiCout.html, assets/css/cout.css, assets/js/cout.js. Demande de Seb du 27/12/2026 (idée 32).
Aucun revenu locatif promis. Fourchettes relevées le 27/12/2026 :
 notaire 1 à 2 % : Prestige Property 1-2 %, Propertia ~1 %, Rise Real Bali 1,5 % · avocat 20 à 60 M : Global Investments 20-60, Bali Villa Realty 31,5-61,25, Rise 35,4
 taxe 10 % du bail : PP 34/2017 (due par le bailleur, à vérifier dans le contrat) ; vendeur non-résident : souvent 20 % (PPh 26)
 meubles : Akura 150-250 (2-3 ch.), Best In Bali 200-400 (2 ch.), Genesis 210-590 (3 ch.), Bali Best Buy 35-80 k$ (3 ch.) et 60-150 k$ (4-5 ch.)
 équipe : Alpha Partner 4,1-7 M/mois, The Travellist 8-12 + 1-2, Solar Property 7-10 + 14,24 % + THR (3 ch.), Cabo 12-22 hors BPJS et THR (3-4 ch.) → ×1,225
 énergie : Cabo 1,5-2,5 (2 ch.), DDA 2-4, Anteyac 3,5-6,5 + eau + internet, Bali Estate Manager 3-10
 village : Anteyac banjar 8-25 M/an + PBB 200-800 USD/an · assurance 0,1 à 0,4 % : Rise 0,1-0,3, InvestLand 0,15-0,35, Anteyac 0,15-0,40
 réparations 1 à 3 % : Anteyac 1-1,5, Property Plaza 1-2, Bali Villa Hub 3 (Propertia et DDA disent 3-5) · reconstruction 8-12 M/m² : Propertia
 terrain : guide Unaya 25-60 M/are/an (quartiers recherchés), Uluwatu Property 3-30 ailleurs."""
import os, re, json, html
ICI = os.path.dirname(os.path.abspath(__file__)); RAC = os.path.dirname(os.path.dirname(ICI))
lire = lambda n: open(os.path.join(ICI, n), encoding='utf-8').read()
def ecrire(n, t): open(os.path.join(RAC, n), 'w', encoding='utf-8').write(t)
def fr(t):
    for a, b in (('« ', '«\u00a0'), (' »', '\u00a0»'), (' ?', '\u00a0?'), (' !', '\u00a0!'), (' :', '\u00a0:'), (' ;', '\u00a0;'), (' %', '\u00a0%'), (' m²', '\u00a0m²'), (' $', '\u00a0$')): t = t.replace(a, b)
    return re.sub(r'(?<=\d) (?=\d{3})', '\u00a0', t)
tx = lire('textes.js'); a, b = tx.index('\nfr:'), tx.index('\nen:'); tx = tx[:a] + fr(tx[a:b]).replace('?\u00a0:', '? :') + tx[b:]
ecrire('assets/js/cout.js', lire('cout.js').replace('TEXTES', tx.strip().rstrip(';'), 1)); ecrire('assets/css/cout.css', lire('cout.css'))
T = json.loads(lire('page.json')); corps = lire('page.html')
for l in ('fr', 'en'):
    t = T[l]; f = fr if l == 'fr' else (lambda x: x)
    c = corps.replace('{{lang}}', l).replace('{{lignes}}', ''.join('<tr>' + ''.join(f'<td>{f(x)}</td>' for x in r) + '</tr>' for r in t['lignes'])).replace('{{faq}}', ''.join(f'<details><summary>{f(q)}</summary><p>{f(r)}</p></details>' for q, r in t['faq']))
    c = re.sub(r'\{\{(\w+)\}\}', lambda m: f(t[m.group(1)]), c)
    ecrire(f'src/pages/{l}/VraiCout.html', c)
print('ok')
