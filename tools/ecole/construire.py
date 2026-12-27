"""« L'école Unaya » (idée 39), pour l'équipe : python3 tools/ecole/construire.py → src/sekolah/index.html
Page privée /sekolah/ (clé de l'équipe + clé de Seb, empreintes dans functions/_middleware.js). Images 3D : tools/jeux-3d/s_ecole.py → assets/images/ecole/.
Sources des règles (relevées le 27/12/2026) : piscine = CDC, Virginia Dept. of Health, Washington DOH ; gaz = ESDM Migas, Pertamina 135 ; électricité = PLN 123 / PLN Mobile ; urgences = 112, 113, 118/119, 110."""
import os
I=os.path.dirname(os.path.abspath(__file__));lire=lambda n:open(os.path.join(I,n),encoding='utf-8').read()
LOGO='<svg viewBox="17.5 11.5 65 75" aria-hidden="true"><g fill="none" stroke="#D2A48C" stroke-linecap="round"><path d="M20 14V54A30 30 0 0 0 80 54V14" stroke-width="5"/><path d="M34 14V53A16 16 0 0 0 66 53V14" stroke-width="2.4"/></g><circle cx="50" cy="30" r="5" fill="#D2A48C"/></svg>'
lec=lire('lecons.js')
for a,b in ((' ?','\u00a0?'),(' !','\u00a0!'),(' :','\u00a0:'),('« ','«\u00a0'),(' »','\u00a0»')):lec=lec.replace(a,b)
h=lire('page.html').replace('@@LOGO@@',LOGO).replace('@@LECONS@@',lec).replace('@@JS@@',lire('ecole.js'))
d=os.path.join(I,'../../src/sekolah');os.makedirs(d,exist_ok=True);open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(h);print('ok',len(h))
