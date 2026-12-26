"""Images 3D des jeux : PNG de Blender -> WebP du site, images de partage (1200x630) et cartes de la page des jeux (720x954).
python3 tools/jeux-3d/partage.py <dossier des PNG>"""
import sys,os,subprocess
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright as P
R=Path(__file__).resolve().parents[2];S=Path(sys.argv[1]);D=R/'src/jeu/3d';D.mkdir(exist_ok=True)
nom={'acc-prix-p':'accueil-prix','acc-prix-l':'accueil-prix-l','acc-bali-p':'accueil-bali','acc-bali-l':'accueil-bali-l','acc-vf-p':'accueil-vrai-faux','acc-vf-l':'accueil-vrai-faux-l','acc-villa-p':'accueil-ma-villa','acc-villa-l':'accueil-ma-villa-l'}
for f in sorted(S.glob('*.png')):
    if f.stem in('acc-villa-l',):continue
    Image.open(f).convert('RGB').save(D/(nom.get(f.stem,f.stem)+'.webp'),quality=82,method=6)
J={'prix':('acc-prix','Guess the price in Bali'),'bali':('acc-bali','Which Bali is made for you?'),'vrai-faux':('acc-vf','True or false: Bali'),'ma-villa':('acc-villa','Run your villa in Bali')}
G=[x for x in R.rglob('*.woff2') if 'dist' not in x.parts];C=next(x for x in G if 'cormorant' in x.name and '-latin-600.' in x.name);jo=next(x for x in G if 'jost' in x.name and 'latin' in x.name)
logo='<svg viewBox="17.5 11.5 65 75" height="54"><g fill="none" stroke="#D2A48C" stroke-linecap="round"><path d="M20 14V54A30 30 0 0 0 80 54V14" stroke-width="5"/><path d="M34 14V53A16 16 0 0 0 66 53V14" stroke-width="2.4"/></g><circle cx="50" cy="30" r="5" fill="#D2A48C"/></svg>'
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');q=b.new_page(viewport={'width':1200,'height':630})
    for k,(im,t) in J.items():
        l,h=S/(im+'-l.png'),S/(im+'-p.png')
        if l.exists():
            Path('/tmp/partage.html').write_text(f'''<meta charset=utf8><style>@font-face{{font-family:C;src:url(file://{C})}}@font-face{{font-family:J;src:url(file://{jo})}}body{{margin:0;width:1200px;height:630px;overflow:hidden;background:#2b1b27;position:relative;color:#fbf4ee}}img{{position:absolute;height:675px;width:1200px;left:255px;top:-20px}}i{{position:absolute;inset:0;background:linear-gradient(90deg,#2b1b27 30%,#2b1b27d0 41%,#2b1b2700 62%)}}div{{position:absolute;left:64px}}</style><img src="file://{l}"><i></i><div style="top:52px;display:flex;align-items:center;gap:18px;font:36px C;letter-spacing:.2em">{logo}UNAYA</div><div style="bottom:128px;font:92px/1.02 C;width:560px">{t}</div><div style="bottom:62px;font:30px J;color:#d2a48c">unayabali.com/jeu/{k}</div>''')
            q.goto('file:///tmp/partage.html');q.wait_for_timeout(500);q.screenshot(path='/tmp/partage.png');Image.open('/tmp/partage.png').convert('RGB').save(R/f'src/jeu/partage/{k}.jpg',quality=86,optimize=True,progressive=True)
        if h.exists():
            i=Image.open(h).convert('RGB');w=i.width;H=round(w*954/720);y=round(i.height*{'ma-villa':.06,'prix':.06,'vrai-faux':.12,'bali':.10}[k]);y=min(y,i.height-H) if i.height>H else 0;i.crop((0,y,w,y+min(H,i.height))).resize((720,954),Image.LANCZOS).save(R/f'src/jeu/partage/c-{k}.jpg',quality=86,optimize=True,progressive=True)
    b.close()
