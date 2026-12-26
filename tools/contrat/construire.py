"""« Passez votre contrat au scanner » (partie propriétaires) : python3 tools/contrat/construire.py
→ src/pages/{fr,en}/VerifierContrat.html, assets/css/contrat.css, assets/js/contrat.js. Les 10 questions sont dans questions.js."""
import os, re, json, subprocess, html
ICI = os.path.dirname(os.path.abspath(__file__)); RAC = os.path.dirname(os.path.dirname(ICI))
lire = lambda n: open(os.path.join(ICI, n), encoding='utf-8').read()
def ecrire(n, t): open(os.path.join(RAC, n), 'w', encoding='utf-8').write(t)
def fr(t):  # espaces insécables du français
    for a, b in (('« ', '«\u00a0'), (' »', '\u00a0»'), (' ?', '\u00a0?'), (' !', '\u00a0!'), (' :', '\u00a0:'), (' €', '\u00a0€'), (' %', '\u00a0%'), (' Rp', '\u00a0Rp')): t = t.replace(a, b)
    return re.sub(r'(?<=\d) (?=\d{3})', '\u00a0', t)
qs = lire('questions.js')
js = lire('contrat.js'); a, b = js.index('\nfr:{title'), js.index('\nen:{title'); js = js[:a] + fr(js[a:b]) + js[b:]
ecrire('assets/js/contrat.js', js.replace('/*QUESTIONS*/', '\n'.join(fr(x) if re.search(r"(\{k:.*)?fr:\{", x) else x for x in qs.split('\n'))))
ecrire('assets/css/contrat.css', lire('contrat.css'))
Q = json.loads(subprocess.run(['node', '-e', qs + ';console.log(JSON.stringify(Q))'], capture_output=True, text=True, check=True).stdout)
T = json.loads(lire('page.json')); corps = lire('page.html')
for l in ('fr', 'en'):
    t = T[l]; f = fr if l == 'fr' else (lambda x: x)
    pts = ''.join(f'<li><h3>{html.escape(f(q[l]["t"]), quote=False)}</h3><p>{html.escape(f(q[l]["c"]), quote=False)}</p></li>' for q in Q)
    c = corps.replace('{{points}}', pts).replace('{{lang}}', l)
    c = re.sub(r'\{\{(\w+)\}\}', lambda m: f(t[m.group(1)]), c)
    ecrire(f'src/pages/{l}/VerifierContrat.html', c)
print('ok')
