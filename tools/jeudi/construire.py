"""« Les nuits du jeudi » (idée 34) : python3 tools/jeudi/construire.py → src/pages/{fr,en}/NuitsJeudi.html, assets/css/jeudi.css, assets/js/jeudi.js
Disponibilités et prix : functions/api/jeudi.js (prix minimum de Seb dedans)."""
import os, re, json
ICI=os.path.dirname(os.path.abspath(__file__));RAC=os.path.dirname(os.path.dirname(ICI))
lire=lambda n:open(os.path.join(ICI,n),encoding='utf-8').read()
def ecrire(n,t):open(os.path.join(RAC,n),'w',encoding='utf-8').write(t)
def fr(t):
    for a,b in((' ?','\u00a0?'),(' !','\u00a0!'),(' :','\u00a0:')):t=t.replace(a,b)
    return t
ecrire('assets/js/jeudi.js',lire('jeudi.js'));ecrire('assets/css/jeudi.css',lire('jeudi.css'))
T=json.loads(lire('page.json'))
VI=[('yuga','YUGA Bali','yuga-piscine','VillaYuga'),('suma','SUMA Bali','suma-piscine','VillaSuma'),('rj','Rumah Jambu','rj-g3','VillaRumahJambu')]
R=json.load(open(os.path.join(RAC,'src/routes.json')))
for l in('fr','en'):
    t=T[l];f=fr if l=='fr' else(lambda x:x)
    im=lambda n:f'<img src="/assets/images/{n}-1200.webp" srcset="/assets/images/{n}-800.webp 800w, /assets/images/{n}-1200.webp 1200w" sizes="(min-width:900px) 380px, 100vw" alt="" width="1200" height="800" decoding="async">'
    c=''.join(f'<article class="nj-v" data-v="{k}" data-nom="{n}"><div class="ph">{im(i)}<div class="nm"><h2>{n}</h2><p>{f(t[k])}</p></div></div><div class="co"><div class="js" role="group" aria-label="{t["arr"]}"></div><div class="of" aria-live="polite"><p class="at">{t["att"]}</p></div><a class="tt" href="{R[r][l]}">{f(t["voir"])}</a></div></article>' for k,n,i,r in VI)
    h=lire('page.html').replace('{{cartes}}',c).replace('{{lang}}',l);h=re.sub(r'\{\{(\w+)\}\}',lambda m:f(t[m.group(1)]),h);ecrire(f'src/pages/{l}/NuitsJeudi.html',h)
print('ok')
