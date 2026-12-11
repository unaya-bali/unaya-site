# Catalogue des services voyageurs lisible par l'ERP (espace voyageur), 11/12/2026.
# Généré à chaque build À PARTIR DES PAGES CONSTRUITES (dist/…/services-voyageurs et …/experiences) :
# le site reste la seule source des prix, textes et noms de champs ; rien n'est recopié à la main.
import os, re, json, html as H

ERP_ORIGIN = 'https://web-production-5f236.up.railway.app'
SITE = 'https://unayabali.com'
PAGES = {'fr': ('fr/services-voyageurs', 'fr/experiences', '/fr/services-voyageurs/', '/fr/experiences/'),
         'en': ('guest-services', 'experiences', '/guest-services/', '/experiences/')}
SVC = ['transfert', 'chauffeur', 'scooter', 'experiences']

def txt(s):
    return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', s or ''))).strip()

def attr(tag, name):
    m = re.search(r'\b' + re.escape(name) + r'="([^"]*)"', tag)
    return H.unescape(m.group(1)) if m else None

def fields(form):
    out = []
    # chaque champ avec son libellé (le libellé est le texte de la balise <label> qui l'entoure)
    for lab in re.finditer(r'<label\b[^>]*>(.*?)</label>', form, re.S):
        inner = lab.group(1)
        for f in re.finditer(r'<(input|select|textarea)\b([^>]*)>', inner):
            tag, a = f.group(1), f.group(2)
            name = attr(a, 'name')
            if not name or name == 'site_web': continue
            d = {'name': name, 'label': txt(re.split(r'<(?:input|select|textarea)\b', inner)[0]) or txt(re.sub(r'<(?:select|textarea)\b.*?</(?:select|textarea)>', '', inner, flags=re.S)) or None,
                 'type': 'select' if tag == 'select' else 'textarea' if tag == 'textarea' else (attr(a, 'type') or 'text'),
                 'required': bool(re.search(r'\brequired\b', a))}
            for k in ('placeholder', 'min', 'value', 'accept'):
                v = attr(a, k)
                if v is not None: d[k] = v
            if re.search(r'\bmultiple\b', a): d['multiple'] = True
            if re.search(r'\bcapture="', a): d['capture'] = attr(a, 'capture')
            if tag == 'select':
                sel = re.search(r'<select\b[^>]*name="' + re.escape(name) + r'"[^>]*>(.*?)</select>', inner, re.S)
                d['options'] = [txt(o) for o in re.findall(r'<option[^>]*>(.*?)</option>', sel.group(1) if sel else '', re.S)]
            out.append(d)
    return out

def hidden(form):
    return {attr(a, 'name'): attr(a, 'value') for a in re.findall(r'<input\b([^>]*type="hidden"[^>]*)>', form) if attr(a, 'name')}

def money(s):
    m = re.search(r'([\d][\d\s ,.]*\d)', s or '')
    return int(re.sub(r'\D', '', m.group(1))) if m else None

def build(dist):
    cat = {'version': 1, 'source': SITE, 'erp_origin': ERP_ORIGIN, 'currency': 'IDR',
           'submit': {'token_url': SITE + '/api/form-token', 'form_url': SITE + '/api/form', 'method': 'POST',
                      'encoding': 'multipart/form-data',
                      'rules': ['GET token_url -> {"t": "..."}; send it as field t_ok; wait at least 3 s before POST (token valid 2 days)',
                                'send the hidden fields of the service as they are (form-name, lang, service_demande)',
                                'leave site_web empty (anti-robot)',
                                'extra fields: source=guest_portal and reservation=<Beds24 booking number>',
                                'scooter: at least one passport photo file is required',
                                'if turnstile.sitekey is set: show the Cloudflare Turnstile widget and send its value as cf-turnstile-response',
                                'answer from the ERP origin: JSON {"ok": true} or {"ok": false, "error": "..."}']},
           'turnstile': {}, 'services': {}}
    for lang, (svcdir, expdir, svcurl, expurl) in PAGES.items():
        s = open(os.path.join(dist, svcdir, 'index.html'), encoding='utf-8').read()
        e = open(os.path.join(dist, expdir, 'index.html'), encoding='utf-8').read()
        k = re.search(r'data-sitekey="([^"]+)"', s)
        if k: cat['turnstile'] = {'sitekey': k.group(1), 'script': 'https://challenges.cloudflare.com/turnstile/v0/api.js'}
        out = {}
        for sid in SVC:
            card = re.search(r'<article class="gs-card[^"]*" id="' + sid + r'">(.*?)</article>', s, re.S)
            if not card: raise SystemExit(f'svc_catalog: carte « {sid} » introuvable ({lang})')
            c = card.group(1)
            rows = [(txt(dt), txt(dd)) for dt, dd in re.findall(r'<dt>(.*?)</dt>\s*<dd>(.*?)</dd>', c, re.S)]
            item = {'name': txt(re.search(r'<h2>(.*?)</h2>', c, re.S).group(1)),
                    'text': txt((re.search(r'<p class="gs-card__p">(.*?)</p>', c, re.S) or [None, ''])[1]),
                    'badge': txt((re.search(r'<span class="gs-card__badge">(.*?)</span>', c, re.S) or [None, ''])[1]),
                    'note': txt((re.search(r'<p class="gs-note">(.*?)</p>', c, re.S) or [None, ''])[1]),
                    'rows': [{'label': a, 'price': b, 'amount_idr': money(b)} for a, b in rows],
                    'page': SITE + svcurl + '#' + sid}
            if sid == 'transfert':
                item['price'] = {'per': 'vehicle_per_trip', 'zones': [{'zone': a, 'amount_idr': money(b)} for a, b in rows]}
            elif sid == 'scooter':
                item['price'] = {'per': 'day', 'models': [{'model': a, 'amount_idr': money(b)} for a, b in rows]}
            elif sid == 'chauffeur':
                item['price'] = {'on_request': True, 'label': rows[0][1] if rows else ''}
            else:
                item['price'] = {'from_idr': money(item['badge']), 'per': 'day_per_group', 'label': item['badge'], 'url': SITE + expurl}
            dlg = re.search(r'data-open-dialog="([^"]+)"', c)
            form = None
            if dlg:
                d = re.search(r'id="' + re.escape(dlg.group(1)) + r'".*?(<form\b.*?</form>)', s, re.S)
                form = d.group(1) if d else None
            if sid == 'experiences':
                fm = re.search(r'<form name="experiences-[a-z]+".*?</form>', e, re.S)
                form = fm.group(0) if fm else None
                item['form_note'] = ('hidden field "estimation" is filled by the script of the experiences page (format: "… · <amount> IDR"); '
                                     'if it is left empty, the payment amount is entered by hand in the payment-link page')
            if not form: raise SystemExit(f'svc_catalog: formulaire « {sid} » introuvable ({lang})')
            item['form'] = {'hidden': hidden(form), 'fields': fields(form)}
            out[sid] = item
        cat['services'][lang] = out
    p = os.path.join(dist, 'api', 'svc', 'catalog.json')
    os.makedirs(os.path.dirname(p), exist_ok=True)
    json.dump(cat, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    return p
