# Date « lastmod » du sitemap = jour du dernier changement du CONTENU PRINCIPAL de chaque page (24/12/2026).
# Contenu principal : <title>, meta description, données structurées (JSON-LD) et tout ce qui est dans <main>.
# L'en-tête, le menu et le pied de page (communs à tout le site) ne comptent pas.
# Le fichier src/lastmod.json garde pour chaque adresse : empreinte du contenu principal + date.
# Après un changement de texte : lancer « python3 build.py » AVANT le commit, pour enregistrer la nouvelle date dans
# src/lastmod.json (sinon Cloudflare met la date du jour de son build aux pages changées, ce qui reste juste).
import hashlib, json, os, re

_V = re.compile(r'\?v=[0-9a-f]{6,}')  # numéros de version des fichiers CSS / JS : pas du contenu


def fingerprint(page_html):
    parts = []
    for rx in (r'<title>.*?</title>', r'<meta name="description" content="[^"]*">',
               r'<script type="application/ld\+json">.*?</script>', r'<main\b[^>]*>.*?</main>'):
        parts += re.findall(rx, page_html, re.S)
    return hashlib.sha256(_V.sub('', '\n'.join(parts)).encode('utf-8')).hexdigest()[:16]


def load(path):
    try:
        return json.load(open(path, encoding='utf-8'))
    except (OSError, ValueError):
        return {}


def update(path, fps, today):
    """fps = {adresse: empreinte}. Renvoie {adresse: date} et réécrit le fichier si quelque chose a changé."""
    old = load(path)
    new = {}
    for u, fp in fps.items():
        o = old.get(u)
        new[u] = o if o and o.get('fp') == fp else {'fp': fp, 'date': today}
    if new != old:
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(new, f, ensure_ascii=False, indent=1, sort_keys=True)
            f.write('\n')
    return {u: v['date'] for u, v in new.items()}
