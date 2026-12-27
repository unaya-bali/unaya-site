"""« Votre villa dans 5 ans » (partie propriétaires, idée 33) : python3 tools/age/construire.py
→ src/pages/{fr,en}/VillaCinqAns.html, assets/css/age.css, assets/js/age.js. Images : tools/jeux-3d/s_age.py → assets/images/age/.
Sources des durées (relevées le 27/12/2026) : voir « src » dans page.json."""
import os, re, json
ICI = os.path.dirname(os.path.abspath(__file__)); RAC = os.path.dirname(os.path.dirname(ICI))
lire = lambda n: open(os.path.join(ICI, n), encoding='utf-8').read()
def ecrire(n, t): open(os.path.join(RAC, n), 'w', encoding='utf-8').write(t)
def fr(t):
    for a, b in (('« ', '«\u00a0'), (' »', '\u00a0»'), (' ?', '\u00a0?'), (' !', '\u00a0!'), (' :', '\u00a0:'), (' ;', '\u00a0;')): t = t.replace(a, b)
    return t
tx = lire('textes.js'); a, b = tx.index('\nfr:'), tx.index('\nen:'); tx = tx[:a] + re.sub(r"(?<!msg)(?<=\S)\u00a0\?\u00a0:", ' ? :', fr(tx[a:b])) + tx[b:]
ecrire('assets/js/age.js', lire('age.js').replace('TEXTES', '(' + tx.strip() + ')', 1)); ecrire('assets/css/age.css', lire('age.css'))
T = json.loads(lire('page.json')); corps = lire('page.html')
def img(m):
    k, i = m.group(1), m.group(2)
    return (f'<img{f" id=va-{i}" if i else ""} src="/assets/images/age/{k}.webp" srcset="/assets/images/age/{k}-800.webp 800w, /assets/images/age/{k}.webp 1260w" sizes="(min-width:1100px) 1180px, 150vw" alt="" width="1260" height="1260" decoding="async" draggable="false">')
for l in ('fr', 'en'):
    t = T[l]; f = fr if l == 'fr' else (lambda x: x)
    c = corps.replace('{{lang}}', l).replace('{{points}}', ''.join(f'<li><h3>{f(t[f"p{i}t"])}</h3><p>{f(t[f"p{i}"])}</p></li>' for i in range(1, 7)))
    c = re.sub(r'\{\{img:(\w+):(\w*)\}\}', img, c)
    c = re.sub(r'\{\{(\w+)\}\}', lambda m: f(t[m.group(1)]), c); ecrire(f'src/pages/{l}/VillaCinqAns.html', c)
print('ok')
