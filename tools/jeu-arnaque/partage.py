"""Images de partage 1200 × 630 de « Arnaque ou pas ? » et « Le ménage parfait » (site construit servi sur localhost:8801)."""
import io, os
from PIL import Image
from playwright.sync_api import sync_playwright as P
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/jeu/partage/'); B = 'http://localhost:8801'
LOGO = '<svg viewBox="17.5 11.5 65 75" height="52"><g fill="none" stroke="#D2A48C" stroke-linecap="round"><path d="M20 14V54A30 30 0 0 0 80 54V14" stroke-width="5"/><path d="M34 14V53A16 16 0 0 0 66 53V14" stroke-width="2.4"/></g><circle cx="50" cy="30" r="5" fill="#D2A48C"/></svg>'
with P() as p:
    b = p.chromium.launch(); q = b.new_page(viewport={'width': 1200, 'height': 630}, locale='en-GB')
    q.goto(B + '/jeu/menage/?lang=en'); q.wait_for_timeout(500); ch = q.evaluate("()=>{const s=[...document.querySelectorAll('#home svg')].sort((a,b)=>b.innerHTML.length-a.innerHTML.length)[0];s.setAttribute('preserveAspectRatio','xMidYMin slice');return [...document.querySelectorAll('svg')].filter(x=>x.querySelector('defs')&&!x.querySelector('[class]')).map(x=>x.outerHTML).join('')+'<div class=im>'+s.outerHTML+'</div>'}")
    for g, t, im in (('arnaque', 'Scam or not?<br>Bali edition', '<img class=im src="/jeu/arnaque/accueil-large.svg" style="object-fit:cover;object-position:50% 20%">'), ('menage', 'Guest-ready', ch)):
        q.goto(B + '/jeu/')
        q.evaluate("h=>{document.head.innerHTML='';document.body.innerHTML=h}", f'''<style>@font-face{{font-family:C;src:url(/assets/fonts/cormorant-garamond-v21-latin-600.woff2)}}@font-face{{font-family:J;src:url(/assets/fonts/jost-v20-latin-500.woff2)}}body{{margin:0;background:#2b1b27;color:#f7f2ee;width:1200px;height:630px;overflow:hidden;position:relative}}.im{{position:absolute;right:0;top:0;width:760px;height:630px}}.im svg{{width:100%;height:100%}}</style>{im}<div style="position:absolute;inset:0;background:linear-gradient(90deg,#2b1b27 37%,#2b1b27cc 46%,#2b1b2700 62%)"></div><div style="position:absolute;left:64px;top:56px;display:flex;gap:18px;align-items:center;font:42px C;letter-spacing:.2em">{LOGO}UNAYA</div><div style="position:absolute;left:64px;bottom:60px;width:620px"><div style="font:92px/1 C">{t}</div><div style="font:32px J;color:#d2a48c;margin-top:22px">unayabali.com/jeu/{g}</div></div>''')
        q.evaluate('document.fonts.ready'); q.wait_for_timeout(500)
        Image.open(io.BytesIO(q.screenshot())).convert('RGB').save(O + g + '.jpg', quality=84)
    b.close()
