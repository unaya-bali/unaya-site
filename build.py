#!/usr/bin/env python3
"""Génère le site Unaya Management dans le dossier dist/.

Utilisation :  python3 build.py
Les textes des pages sont dans src/pages/fr/ et src/pages/en/ (HTML).
L'en-tête, le menu et le pied de page sont définis ci-dessous, une seule fois pour tout le site.
"""
import json, os, re, json, shutil, html, hashlib

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC, DIST = os.path.join(ROOT, 'src'), os.path.join(ROOT, 'dist')
SITE = 'https://unayabali.com'
ROUTES = json.load(open(os.path.join(SRC, 'routes.json'), encoding='utf-8'))
PORTAL = 'https://owners.unayabali.com'
# Réservation en ligne : 'beds24' (paiement Xendit actif via la passerelle Beds24) ou 'whatsapp' (demande de disponibilité)
BOOKING_MODE = 'beds24'
WHATSAPP = {'VillaSuma': '6285190211324', 'VillaYuga': '6281330617077', 'VillaRumahJambu': '6285190211324'}
# Cloudflare Turnstile (case anti-robot) : clé PUBLIQUE du widget (la clé secrète va dans Cloudflare, variable TURNSTILE_SECRET)
TURNSTILE_SITEKEY = '0x4AAAAAAFl92qPSywb2bEJt'
SOCIAL = {'instagram': 'https://www.instagram.com/unayabali/', 'linktree': 'https://linktr.ee/Unaya_Management', 'facebook': 'https://www.facebook.com/61596220109877/', 'expat': 'https://www.expat.com/en/business/144786_unaya-bali-grup.html'}
OWNER_PAGES = ['Proprietaires', 'ProprietairesServices', 'ProprietairesTarifs', 'ConfierMaVilla', 'VerifierContrat', 'VillaCinqAns']  # VillaCinqAns : privé (clé) tant que Seb n'a pas donné son accord, 27/12/2026
INVEST_PAGES = ['Investir', 'Terrains', 'TerrainMelasti', 'TerrainMelasti795', 'VillasAVendre', 'ArawaVillas', 'ArawaVillaB', 'ArawaVillaD', 'VillaYugaVente', 'HeartOfBinginVente', 'VraiCout']  # VraiCout : public depuis le 27/12/2026 (accord de Seb)
INVEST_SUB = {'fr': [('Investir', 'Le guide pour investir'), ('VillasAVendre', 'Villas à vendre'), ('Terrains', 'Terrains disponibles'), ('VraiCout', 'Le vrai coût')], 'en': [('Investir', 'Investment guide'), ('VillasAVendre', 'Villas for sale'), ('Terrains', 'Available land'), ('VraiCout', 'The real cost')]}
NOINDEX = ('Merci', 'Paiement', 'Diagnostic', 'VillaCinqAns')  # pages hors moteurs de recherche et hors sitemap / IndexNow (Diagnostic : 17/12/2026)
BEDS24 = {'VillaSuma': '359817', 'VillaYuga': '359816', 'VillaRumahJambu': '359818'}  # propriétés Unaya

T = {  # textes communs
 'fr': dict(nav=[('Proprietaires','Propriétaires'),('Villas','Nos villas'),('Investir','Investir à Bali'),('ServicesVoyageurs','Services voyageurs'),('APropos','À propos'),('Contact','Contact')],
            book='Réserver', owner='Confier ma villa', menu='Menu', skip='Aller au contenu', main_menu='Menu principal',
            sub=[('Proprietaires',"Vue d'ensemble"),('ProprietairesServices','Nos services'),('ProprietairesTarifs','Formules & tarifs'),('ConfierMaVilla','Confier ma villa'),('VerifierContrat','Vérifier mon contrat')], sub_label='Propriétaires', portal='Espace propriétaire',
            f_nav='Navigation', f_contact='Contact', f_company='Société', f_links=[('Proprietaires','Propriétaires'),('Villas','Nos villas'),('Investir','Investir à Bali'),('VillasAVendre','Villas à vendre'),('Terrains','Terrains'),('ServicesVoyageurs','Services voyageurs'),('FAQ','FAQ'),('Contact','Contact')], f_zh='Zones & guides', f_zones=[('ZoneUluwatu','Uluwatu & Jimbaran'),('ZoneTanahLot','Tanah Lot & Canggu'),('ZoneSeminyak','Seminyak & Kerobokan'),('Guides','Nos guides'),('GuideGestion','Gestion de villa'),('GuideRendement','Combien rapporte une villa'),('GuideLeasehold','Le leasehold expliqué'),('GuideOuLoger','Où louer à Bali')],
            legal=[('MentionsLegales','Mentions légales'),('Confidentialite','Confidentialité'),('Conditions','Conditions de réservation')],
            country='Indonésie', build='Unaya Build — Investir à Bali', ogloc='fr_FR'),
 'en': dict(nav=[('Proprietaires','Owners'),('Villas','Our villas'),('Investir','Invest in Bali'),('ServicesVoyageurs','Guest services'),('APropos','About'),('Contact','Contact')],
            book='Book', owner='List my villa', menu='Menu', skip='Skip to content', main_menu='Main menu',
            sub=[('Proprietaires','Overview'),('ProprietairesServices','Our services'),('ProprietairesTarifs','Plans & pricing'),('ConfierMaVilla','List my villa'),('VerifierContrat','Check my contract')], sub_label='Owners', portal='Owner portal',
            f_nav='Navigation', f_contact='Contact', f_company='Company', f_links=[('Proprietaires','Owners'),('Villas','Our villas'),('Investir','Invest in Bali'),('VillasAVendre','Villas for sale'),('Terrains','Land'),('ServicesVoyageurs','Guest services'),('FAQ','FAQ'),('Contact','Contact')], f_zh='Areas & guides', f_zones=[('ZoneUluwatu','Uluwatu & Jimbaran'),('ZoneTanahLot','Tanah Lot & Canggu'),('ZoneSeminyak','Seminyak & Kerobokan'),('Guides','Our guides'),('GuideGestion','Villa management'),('GuideRendement','Villa rental income'),('GuideLeasehold','Leasehold explained'),('GuideOuLoger','Where to stay in Bali')],
            legal=[('MentionsLegales','Legal notice'),('Confidentialite','Privacy'),('Conditions','Booking terms')],
            country='Indonesia', build='Unaya Build — Invest in Bali', ogloc='en_US'),
}

DESC = {
 ('fr','Villas'):"Nos villas privées avec piscine à Bali : SUMA Bali et Rumah Jambu à Uluwatu, YUGA Bali à Tanah Lot. Gérées par Unaya, réservation en direct.",
 ('en','Villas'):"Our private pool villas in Bali: SUMA Bali and Rumah Jambu in Uluwatu, YUGA Bali in Tanah Lot. Managed by Unaya, book direct.",
 ('fr','SiteWeb'):"Un site web pour votre villa à Bali : plus de visibilité, une meilleure expérience voyageurs, un marketing rentable et plus de réservations directes. Inclus dans nos formules.",
 ('en','SiteWeb'):"A website for your Bali villa: more visibility, a better guest experience, cost-effective marketing and more direct bookings. Included in our plans.",
 ('fr','Terrains'):"Terrains à Bali sélectionnés et vérifiés par Unaya Build : titre foncier, zonage, accès. Bail ou PT PMA, construction et mise en location.",
('en','Terrains'):"Land in Bali selected and checked by Unaya Build: land title, zoning, access. Leasehold or PT PMA, construction and renting out.",
('fr','VillasAVendre'):"Villas à vendre à Bali choisies par Unaya : villas avec piscine à Uluwatu, en bail (leasehold), à habiter ou à louer, gestion locative possible.",
('en','VillasAVendre'):"Villas for sale in Bali chosen by Unaya: pool villas in Uluwatu, leasehold, to live in or rent out, with rental management available.",
('fr','HeartOfBinginVente'):"Villa de 3 chambres à vendre au cœur de Bingin, Uluwatu : 250 m² sur 500 m² de terrain, piscine 11 × 5 m, meublée. 4,5 milliards IDR, bail 15 + 10 ans.",
('en','HeartOfBinginVente'):"3-bedroom villa for sale in the heart of Bingin, Uluwatu: 250 m² on 500 m² of land, 11 × 5 m pool, furnished. IDR 4.5 billion, leasehold 15 + 10 years.",
('fr','ArawaVillas'):"Arawa Villas à Balangan, Uluwatu : 2 villas de 2 chambres avec piscine privée, livrées meublées fin décembre 2026, dès 3,1 milliards IDR (≈ 170 000 USD) en bail.",
('en','ArawaVillas'):"Arawa Villas in Balangan, Uluwatu: two 2-bedroom villas with private pool, handed over furnished end of December 2026, from IDR 3.1 billion (≈ USD 170,000) leasehold.",
('fr','ArawaVillaB'):"Arawa Villas, villa B à Balangan : 2 chambres en suite, piscine privée, parcelle de 91,80 m², livrée meublée fin décembre 2026, dès 3,1 milliards IDR (≈ 170 000 USD).",
('en','ArawaVillaB'):"Arawa Villas, villa B in Balangan: 2 en-suite bedrooms, private pool, 91.80 m² plot, handed over furnished end of December 2026, from IDR 3.1 billion (≈ USD 170,000).",
('fr','ArawaVillaD'):"Arawa Villas, villa D à Balangan : 2 chambres en suite, piscine privée, parcelle de 105,41 m² avec rangement, livrée meublée fin décembre 2026, dès 3,6 milliards IDR (≈ 195 000 USD).",
('en','ArawaVillaD'):"Arawa Villas, villa D in Balangan: 2 en-suite bedrooms, private pool, 105.41 m² plot with storage, handed over furnished end of December 2026, from IDR 3.6 billion (≈ USD 195,000).",
('fr','TerrainMelasti795'):"Terrain d'angle de 795 m² en zone rose à Melasti, Uluwatu : chemin privé, vue dégagée, 5 min de la plage. Bail dès 4 ares ou pleine propriété.",
('en','TerrainMelasti795'):"795 m² pink-zone corner plot in Melasti, Uluwatu: private lane, open view, 5 min from the beach. Leasehold from 4 ares or freehold.",
('fr','TerrainMelasti'):"Terrain de 500 m² en zone rose à Melasti, Uluwatu, au bord d'un ruisseau : bail 30 ans (IDR 3,15 Md) ou pleine propriété (IDR 4,95 Md), à 5 min de la plage.",
('en','TerrainMelasti'):"500 m² creekside pink-zone plot in Melasti, Uluwatu: 30-year lease (IDR 3.15 bn) or freehold (IDR 4.95 bn), 5 min from the beach.",
 ('fr','Experiences'):"Unaya Experiences : excursions privées à Bali avec guide francophone ou chauffeur, départ de votre villa. 10 circuits à la journée, activités et calcul du prix en ligne.",
('en','Experiences'):"Unaya Experiences: private day trips in Bali with a French-speaking guide or a driver, from your villa. 10 day tours, activities and an online price calculator.",
 ('fr','Investir'):"Investir à Bali : bail ou PT PMA, acheter ou faire construire, taxes et location en règle. Unaya Build vous accompagne du terrain à la mise en location.",
 ('en','Investir'):"Investing in Bali: leasehold or PT PMA, buying or building, taxes and legal renting. Unaya Build supports you from the land to renting out your villa.",
 ('fr','Main'):"Unaya Bali gère votre villa : annonces, voyageurs, entretien, rapport mensuel, dès 18 % sans frais fixes. Et 3 villas avec piscine à louer à Uluwatu et Tanah Lot.",
 ('en','Main'):"Unaya Bali manages your villa: listings, guests, upkeep and a monthly report, from 18% with no fixed fees. Plus 3 pool villas for rent in Uluwatu and Tanah Lot.",
 ('fr','Contact'):"Contactez Unaya Bali sur WhatsApp (+62 851 9021 1324) ou par e-mail : gestion de villa, réservation ou service voyageur. Réponse sous 24 h, bureau à Jimbaran.",
 ('en','Contact'):"Contact Unaya Bali on WhatsApp (+62 851 9021 1324) or by email: villa management, bookings or guest services. Reply within 24 hours, office in Jimbaran.",
 ('fr','APropos'):"Unaya Bali, agence de gestion de villas à Jimbaran : peu de villas, suivies de près, une équipe sur place 7 j/7 et des comptes clairs chaque mois.",
 ('en','APropos'):"Unaya Bali, a boutique villa management agency in Jimbaran: fewer villas, closely managed, a team on the ground 7 days a week and clear monthly accounts.",
 ('fr','FAQ'):"Questions fréquentes sur la gestion de villa à Bali avec Unaya (commission, rapport, revenus) et sur la réservation de nos villas (acompte, annulation, arrivée).",
 ('en','FAQ'):"Frequently asked questions about villa management in Bali with Unaya (commission, reports, payouts) and booking our villas (deposit, cancellation, check-in).",
 ('fr','ServicesVoyageurs'):"Transfert aéroport, chauffeur privé, location de scooter livré à la villa et excursions à Bali : demande en une minute, confirmation sur WhatsApp.",
 ('en','ServicesVoyageurs'):"Airport transfer, private driver, scooter rental delivered to your villa and day trips in Bali: request in a minute, confirmed on WhatsApp.",
 ('fr','Conditions'):"Conditions de réservation des villas Unaya en direct : acompte de 30 %, solde 14 jours avant l'arrivée (30 en haute saison), annulation et règles de la maison.",
 ('en','Conditions'):"Booking terms for Unaya villas booked direct: 30% deposit, balance 14 days before arrival (30 in high season), cancellation and house rules.",
 ('fr','Confidentialite'):"Politique de confidentialité du site Unaya Bali : données collectées par les formulaires et les réservations, utilisation, conservation et vos droits.",
 ('en','Confidentialite'):"Unaya Bali privacy policy: data collected through forms and bookings, how it is used and stored, and your rights.",
 ('fr','MentionsLegales'):"Mentions légales du site unayabali.com, édité par PT Unaya Bali Grup (NIB 3009260021018), Jimbaran, Bali, Indonésie.",
 ('en','MentionsLegales'):"Legal notice for unayabali.com, published by PT Unaya Bali Grup (NIB 3009260021018), Jimbaran, Bali, Indonesia.",
 ('fr','VillaSuma'):"SUMA Bali à Balangan, Uluwatu : 5 suites, piscine privée, jusqu'à 10 voyageurs, à 5 minutes de la plage. Réservation directe.",
 ('en','VillaSuma'):"SUMA Bali in Balangan, Uluwatu: 5 suites, private pool, up to 10 guests, 5 minutes from the beach. Book direct.",
 ('fr','VillaYuga'):"YUGA Bali à Nyanyi : 4 chambres, piscine privée, vue sur les rizières, à 5 minutes de Nuanu. Jusqu'à 8 voyageurs. Réservation directe.",
 ('en','VillaYuga'):"YUGA Bali in Nyanyi: 4 bedrooms, private pool, rice-field views, 5 minutes from Nuanu. Up to 8 guests. Book direct.",
 ('fr','VillaRumahJambu'):"Rumah Jambu : maison balinaise authentique avec jardin tropical, au cœur du village de Balangan, Uluwatu. 2 chambres, 4 voyageurs.",
 ('en','VillaRumahJambu'):"Rumah Jambu: an authentic Balinese house with a tropical garden in the heart of Balangan village, Uluwatu. 2 bedrooms, 4 guests.",
 ('fr','Proprietaires'):"Confiez votre villa à Unaya Management : location, entretien et rapport financier chaque mois, sans frais fixes. Uluwatu / Jimbaran, Tanah Lot / Canggu West, Seminyak / Kerobokan.",
 ('en','Proprietaires'):"Entrust your villa to Unaya Management: rentals, maintenance and a monthly financial report, with no fixed fees. Uluwatu / Jimbaran, Tanah Lot / Canggu West, Seminyak / Kerobokan.",
 ('fr','ProprietairesServices'):"Marketing, réservations, accueil des voyageurs, entretien et comptabilité : tous les services Unaya Management pour votre villa à Bali.",
 ('en','ProprietairesServices'):"Marketing, bookings, guest welcome, maintenance and accounting: every Unaya Management service for your Bali villa.",
 ('fr','ProprietairesTarifs'):"Gestion complète à partir de 18 % ou Marketing seul à 11 %. Sans frais fixes, commission calculée après plateformes et taxe d'hébergement.",
 ('en','ProprietairesTarifs'):"Full Management from 18% or Marketing Only at 11%. No fixed fees, commission calculated after platform fees and accommodation tax.",
 ('fr','Diagnostic'):"Diagnostic gratuit de votre villa à Bali : votre prix face aux villas voisines et ce qu'elle pourrait vous rapporter avec Unaya.",
 ('en','Diagnostic'):"Free check-up of your Bali villa: your price next to the villas around you and what it could earn you with Unaya.",
 ('fr','ConfierMaVilla'):"Présentez-nous votre villa à Bali et recevez une estimation de revenus gratuite et sans engagement sous 24 h.",
 ('en','ConfierMaVilla'):"Tell us about your Bali villa and receive a free, no-obligation income estimate within 24 hours.",
}

# Version des fichiers CSS/JS (change à chaque modification → le navigateur recharge la nouvelle version)
INDEXNOW_KEY = 'af1d1088d769f3c8db2e2ce5758b1914'
FX_SKIP = set()  # effets (bouton magnétique, cartes inclinables, apparition au défilement) sur toutes les pages sauf celles-ci — validé par Seb le 09/12/2026
ASSET_V = hashlib.md5(b''.join(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f), 'rb').read() for f in ('assets/css/site.css', 'assets/js/site.js'))).hexdigest()[:8]

def url(name, lang):
    base, _, anchor = name.partition('#')
    return ROUTES[base][lang] + (('#' + anchor) if anchor else '')

def subnav(lang, page):
    t = T[lang]
    if page in INVEST_PAGES:
        cur = {'TerrainMelasti': 'Terrains', 'TerrainMelasti795': 'Terrains', 'ArawaVillas': 'VillasAVendre', 'ArawaVillaB': 'VillasAVendre', 'ArawaVillaD': 'VillasAVendre', 'VillaYugaVente': 'VillasAVendre', 'HeartOfBinginVente': 'VillasAVendre'}.get(page, page)
        return f'<nav class="subnav" aria-label="{"Investir à Bali" if lang == "fr" else "Invest in Bali"}">' + ''.join(
            f'<a href="{url(n, lang)}"{" aria-current=\"page\"" if n == cur else ""}>{lbl}</a>' for n, lbl in INVEST_SUB[lang]) + '</nav>'
    if page not in OWNER_PAGES: return ''
    return f'<nav class="subnav" aria-label="{t["sub_label"]}">' + ''.join(
        f'<a href="{url(n, lang)}"{" aria-current=\"page\"" if n == page else ""}>{lbl}</a>' for n, lbl in t['sub']) + f'<a class="subnav-portal" href="{PORTAL}">{t["portal"]} ↗</a></nav>'

def with_subnav(body, lang, page):
    sn = subnav(lang, page)
    if not sn: return body
    b = body.lstrip()
    if b.startswith('<section class="u-hero'):
        i = b.index('</section>') + len('</section>')
        return b[:i] + '\n' + sn + b[i:]
    if (page in INVEST_PAGES or page in ('VerifierContrat', 'VillaCinqAns')) and '<section' in body:
        i = body.index('</section>', body.index('<section')) + len('</section>')
        return body[:i] + '\n' + sn + body[i:]
    return sn + '\n' + body

def header(lang, page):
    t = T[lang]; other = 'en' if lang == 'fr' else 'fr'
    nav = ''.join(f'<a href="{url(n, lang)}"{" aria-current=\"page\"" if (n == page or (n == "Proprietaires" and page in OWNER_PAGES) or (n == "Investir" and page in INVEST_PAGES)) else ""}>{lbl}</a>' for n, lbl in t['nav'])
    langsw = (f'<a class="lang" href="{url(page, other)}" hreflang="{other}"><strong>FR</strong> · EN</a>' if lang == 'fr'
              else f'<a class="lang" href="{url(page, other)}" hreflang="{other}">FR · <strong>EN</strong></a>')
    return_sub = None
    sub = ''
    if page in OWNER_PAGES:
        sub = f'<nav class="subnav" aria-label="{t["sub_label"]}">' + ''.join(
            f'<a href="{url(n, lang)}"{" aria-current=\"page\"" if n == page else ""}>{lbl}</a>' for n, lbl in t['sub']) + f'<a class="subnav-portal" href="{PORTAL}">{t["portal"]} ↗</a></nav>'
    book_target = '#reserver' if page in BEDS24 else url('Villas', lang)
    if page == 'Diagnostic':  # page personnelle d'un prospect : logo + langue seulement, un seul appel à l'action dans la page
        return f'''<a class="skip" href="#contenu">{t['skip']}</a>
<header class="site-header">
<div class="site-header__in">
<a class="site-header__logo" href="{url('Main', lang)}"><img src="/assets/logos/unaya-management-horizontal.svg" alt="Unaya Management" width="176" height="40"></a>
<div class="site-header__actions">{langsw}</div>
</div>
</header>
'''
    return f'''<a class="skip" href="#contenu">{t['skip']}</a>
<header class="site-header">
<div class="site-header__in">
<a class="site-header__logo" href="{url('Main', lang)}"><img src="/assets/logos/unaya-management-horizontal.svg" alt="Unaya Management" width="176" height="40"></a>
<nav class="site-nav" id="site-nav" aria-label="{t['main_menu']}">{nav}<a class="nav-lang" href="{url(page, other)}" hreflang="{other}">{'English' if lang == 'fr' else 'Français'}</a></nav>
<div class="site-header__actions">{langsw}<a class="btn" href="{url('ConfierMaVilla', lang)}">{t['owner']}</a><a class="btn btn--plein" href="{book_target}">{t['book']}</a>
<button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="{t['menu']}"><svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true"><path d="M0 1h22M0 8h22M0 15h22" stroke="currentColor" stroke-width="1.6"/></svg></button></div>
</div>
</header>
'''

def footer(lang, page):
    t = T[lang]; other = 'en' if lang == 'fr' else 'fr'
    L = 'color: #E9DED6; text-decoration: none;'
    H = 'font-size: 13px; letter-spacing: 0.28em; text-transform: uppercase; color: #D2A48C; margin-bottom: 6px;'
    links = ''.join(f'<a href="{url(n, lang)}" style="{L}">{lbl}</a>\n' for n, lbl in t['f_links'])
    legal = ''.join(f'<a href="{url(n, lang)}" style="color: #CDBFB6; text-decoration: none;">{lbl}</a>\n' for n, lbl in t['legal'])
    sw = ('<strong style="font-weight: 500;">FR</strong> · EN' if lang == 'fr' else 'FR · <strong style="font-weight: 500;">EN</strong>')
    return f'''<footer style="background: #3F2A3A; color: #E9DED6; font-size: 15px;">
<div style="max-width: 1280px; margin: 0 auto; padding: 80px 32px 40px; display: flex; flex-wrap: wrap; gap: 56px;">
<div style="flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 18px;">
<img src="/assets/logos/unaya-management-vertical-fonce.svg" alt="Unaya Management" style="width: 170px; height: auto; display: block;" loading="lazy">
<span style="font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 22px; color: #D2A48C;">Uniquely cared for.</span>
<div class="f-social"><a href="{SOCIAL['instagram']}" target="_blank" rel="noopener" aria-label="Instagram Unaya"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg><span>@unayabali</span></a><a href="{SOCIAL['facebook']}" target="_blank" rel="noopener" aria-label="Facebook Unaya"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a0 0 0 0 1 0 0z"/></svg><span>Facebook</span></a><a href="{SOCIAL['linktree']}" target="_blank" rel="noopener" aria-label="Linktree Unaya"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3v18M5 8l7-5 7 5M5 14h14M7 19h10"/></svg><span>Linktree</span></a></div>
</div>
<div style="flex: 1 1 200px; min-width: 0; display: flex; flex-direction: column; gap: 10px;">
<div style="{H}">{t['f_nav']}</div>
{links}<a href="{PORTAL}" style="{L} margin-top: 6px; color: #D2A48C;">{t['portal']} ↗</a>
</div>
<div style="flex: 1 1 200px; min-width: 0; display: flex; flex-direction: column; gap: 10px;">
<div style="{H}">{t['f_zh']}</div>
{''.join(f'<a href="{url(n, lang)}" style="{L}">{lbl}</a>' + chr(10) for n, lbl in t['f_zones'])}</div>
<div style="flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 10px;">
<div style="{H}">{t['f_contact']}</div>
<span>Jalan Balangan Hijau VI No. 15<br>Jimbaran, Kuta Selatan<br>Badung, Bali — {t['country']}</span>
<a href="{wa_url(lang, page)}" target="_blank" rel="noopener" style="color: #E9DED6;">WhatsApp {WA_SHOW}</a>
<a href="mailto:info@unayabali.com" style="color: #E9DED6;">info@unayabali.com</a>
</div>
<div style="flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 10px;">
<div style="{H}">{t['f_company']}</div>
<span>PT Unaya Bali Grup</span>
<span>NIB 3009260021018</span>
<a href="{url('Investir', lang)}" style="color: #D2A48C; text-decoration: none;">{t['build']} →</a>
</div>
</div>
<div style="max-width: 1280px; margin: 0 auto; padding: 24px 32px 40px; border-top: 1px solid #5A3552; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; font-size: 13px; color: #CDBFB6;">
<span>© 2026 PT Unaya Bali Grup</span>
<div style="display: flex; flex-wrap: wrap; gap: 24px;">
{legal}<a href="{url(page, other)}" hreflang="{other}" style="color: #CDBFB6; text-decoration: none;">{sw}</a>
</div>
</div>
</footer>'''

def slug(s):
    s = re.sub(r'[*()]', '', s).strip().lower()
    for a, b in [('é','e'),('è','e'),('ê','e'),('à','a'),('ç','c'),('ô','o'),('°','')]:
        s = s.replace(a, b)
    return re.sub(r'[^a-z0-9]+', '_', s).strip('_')[:40] or 'champ'

def fix_forms(body, lang, page):
    """Formulaires : noms de champs, envoi vers la fonction Cloudflare /api/form (Resend), anti-spam."""
    n = [0]
    def one(m):
        if 'data-beds24' in m.group(1) or 'data-wa' in m.group(1):  # bloc réservation : géré par site.js
            return m.group(0)
        n[0] += 1
        inner = m.group(2)
        inner = re.sub(r'(<label[^>]*>)([^<]+?)(<(?:input|select|textarea))', lambda k: f'{k.group(1)}{k.group(2)}{k.group(3)} name="{slug(k.group(2))}"', inner)
        inner = re.sub(r'<label style="display: flex; gap: 10px;[^"]*"><input type="checkbox"', lambda k: k.group(0) + ' name="consentement" required', inner)
        inner = inner.replace('<button type="button"', '<button type="submit"')
        inner = re.sub(r'(<(?:input|select)[^>]*?)(name="(?:nom|nom_complet|name|full_name|e_mail|email)")', r'\1\2 required', inner)
        if TURNSTILE_SITEKEY:
            ts = f'<div class="cf-turnstile" data-sitekey="{TURNSTILE_SITEKEY}" data-language="{lang}" data-theme="light" style="margin:4px 0"></div>'
            k = inner.rfind('<button type="submit"')
            inner = inner[:k] + ts + inner[k:] if k >= 0 else inner + ts
        fname = f'{page.lower()}-{lang}' + (f'-{n[0]}' if n[0] > 1 else '')
        return (f'<form name="{fname}" method="POST" action="/api/form"{m.group(1)}>'
                f'<input type="hidden" name="form-name" value="{fname}"><input type="hidden" name="lang" value="{lang}"><p class="hp" aria-hidden="true"><label>Site web <input name="site_web" tabindex="-1" autocomplete="off" aria-hidden="true"></label></p>' + inner + '</form>')
    return re.sub(r'<form([^>]*)>(.*?)</form>', one, body, flags=re.S)

def fix_booking(body, lang, page):
    propid = BEDS24[page]
    a = body.index('<aside id="reserver"'); b = body.index('</aside>', a) + len('</aside>')
    aside = body[a:b]
    # Prix « à partir de » mis à jour automatiquement depuis Beds24 (/api/prices, voir assets/js/site.js)
    aside = aside.replace('<aside id="reserver"', f'<aside id="reserver" data-prices="{page}"', 1)
    aside = aside.replace("<span style=\"font-family: 'Cormorant Garamond', serif; font-size: 40px;", "<span data-price=\"villa\" style=\"font-family: 'Cormorant Garamond', serif; font-size: 40px;", 1)
    aside = aside.replace("<span style=\"font-family: 'Cormorant Garamond', serif; font-size: 30px;", "<span data-price=\"room\" style=\"font-family: 'Cormorant Garamond', serif; font-size: 30px;", 1)
    I = "font-family: 'Jost', sans-serif; font-size: 16px; padding: 12px; border: 1px solid #A8705A; background: #F7F2EE; color: #2E2429; width: 100%;"
    L = "flex: 1 1 130px; display: flex; flex-direction: column; gap: 6px; font-size: 13px; letter-spacing: 0.16em; text-transform: uppercase; color: #D2A48C;"
    lab = dict(fr=('Arrivée','Départ','Voyageurs','Vérifier les disponibilités','voyageur','voyageurs'), en=('Check-in','Check-out','Guests','Check availability','guest','guests'))[lang]
    maxg = {'VillaSuma': 10, 'VillaYuga': 8, 'VillaRumahJambu': 4}[page]
    opts = ''.join(f'<option value="{g}"{" selected" if g == 2 else ""}>{g} {lab[4] if g == 1 else lab[5]}</option>' for g in range(1, maxg + 1))
    wa = BOOKING_MODE == 'whatsapp'
    if wa:
        lab = lab[:3] + (('Demander la disponibilité sur WhatsApp',) if lang == 'fr' else ('Ask for availability on WhatsApp',)) + lab[4:]
    vname = {'VillaSuma': 'SUMA Bali', 'VillaYuga': 'YUGA Bali', 'VillaRumahJambu': 'Rumah Jambu'}[page]
    attr = f'data-wa="{WHATSAPP[page]}" data-villa="{vname}"' if wa else f'data-beds24="{propid}"'
    note = ''
    if wa:
        note = ('<p style="margin: 0; font-size: 14px; color: #E9DED6;">La réservation en ligne ouvre très bientôt. En attendant, envoyez-nous vos dates : nous vous répondons rapidement sur WhatsApp avec la disponibilité et le prix.</p>' if lang == 'fr'
                else '<p style="margin: 0; font-size: 14px; color: #E9DED6;">Online booking opens very soon. In the meantime, send us your dates: we reply quickly on WhatsApp with availability and price.</p>')
    form = (f'<form {attr} style="display: flex; flex-direction: column; gap: 16px;">' + note +
            f'<div style="display: flex; flex-wrap: wrap; gap: 12px;"><label style="{L}">{lab[0]}<input type="date" name="checkin" required style="{I}"></label>'
            f'<label style="{L}">{lab[1]}<input type="date" name="checkout" required style="{I}"></label></div>'
            f'<label style="{L}">{lab[2]}<select name="numadult" style="{I}">{opts}</select></label>'
            f'<button type="submit" style="font-family: \'Jost\', sans-serif; padding: 16px; background: #D2A48C; color: #3F2A3A; border: none; font-size: 14px; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 500; cursor: pointer;">{lab[3]}</button></form>')
    i = aside.index('<div style="display: flex; flex-wrap: wrap; gap: 12px;">')
    j = aside.index('</button>', i) + len('</button>')
    aside = aside[:i] + form + aside[j:]
    if not wa:
        aside = aside.replace('Calendrier synchronisé en temps réel (Beds24) · Paiement sécurisé', 'Paiement sécurisé · Acompte 30 % à la réservation, solde 14 jours avant l\'arrivée (<a href="/fr/conditions-reservation/" style="color: inherit;">conditions</a>)').replace('Real-time synchronised calendar (Beds24) · Secure payment', 'Secure payment · 30% deposit at booking, balance 14 days before arrival (<a href="/booking-terms/" style="color: inherit;">terms</a>)')
    if wa:
        aside = aside.replace('Calendrier synchronisé en temps réel (Beds24) · Paiement sécurisé', 'Réponse rapide sur WhatsApp · Sans engagement').replace('Real-time synchronised calendar (Beds24) · Secure payment', 'Quick reply on WhatsApp · No commitment')
    return body[:a] + aside + body[b:]


# ---- Conversion (15/11/2026) : WhatsApp partout, barre de réservation mobile, villas sur l'accueil ----
WA_MAIN = '6285190211324'
WA_SHOW = '+62 851 9021 1324'
VNAME = {'VillaSuma': 'SUMA Bali', 'VillaYuga': 'YUGA Bali', 'VillaRumahJambu': 'Rumah Jambu'}
PRICE0 = {'VillaSuma': 5800000, 'VillaYuga': 2900000, 'VillaRumahJambu': 1200000}  # repli si /api/prices ne répond pas
ROOM0 = {'VillaSuma': 1040000, 'VillaYuga': 650000}  # prix d'une chambre, repli (15/11/2026)
def wa_text(lang, page):
    fr = lang == 'fr'
    if page in VNAME:
        return (f"Bonjour Unaya, je suis intéressé(e) par {VNAME[page]}. Mes dates : " if fr else f"Hello Unaya, I'm interested in {VNAME[page]}. My dates: ")
    if page in ('ArawaVillaB', 'ArawaVillaD'):
        v = page[-1]
        return (f"Bonjour Unaya, je suis intéressé(e) par la villa {v} des Arawa Villas à Balangan." if fr else f"Hello Unaya, I'm interested in villa {v} at Arawa Villas in Balangan.")
    if page == 'VillaYugaVente':
        return ("Bonjour Unaya, je suis intéressé(e) par YUGA Bali à vendre à Nyanyi." if fr else "Hello Unaya, I'm interested in YUGA Bali for sale in Nyanyi.")
    if page == 'HeartOfBinginVente':
        return ("Bonjour Unaya, je suis intéressé(e) par la Heart of Bingin Villa à vendre." if fr else "Hello Unaya, I'm interested in the Heart of Bingin Villa for sale.")
    if page in ('VillasAVendre', 'ArawaVillas'):
        return ("Bonjour Unaya, je suis intéressé(e) par les Arawa Villas à Balangan." if fr else "Hello Unaya, I'm interested in Arawa Villas in Balangan.")
    if page == 'TerrainMelasti795':
        return ("Bonjour Unaya, je souhaite des informations sur le terrain de 795 m² à Melasti." if fr else "Hello Unaya, I'd like information about the 795 m² Melasti plot.")
    if page in ('Terrains', 'TerrainMelasti'):
        return ("Bonjour Unaya, je souhaite des informations sur le terrain de Melasti." if fr else "Hello Unaya, I'd like information about the Melasti land.")
    if page == 'Investir':
        return ("Bonjour Unaya, je souhaite des informations pour investir à Bali." if fr else "Hello Unaya, I'd like information about investing in Bali.")
    if page in OWNER_PAGES:
        return ("Bonjour Unaya, je souhaite des informations sur la gestion de ma villa." if fr else "Hello Unaya, I'd like information about managing my villa.")
    if page in ('ServicesVoyageurs', 'Experiences'):
        return ("Bonjour Unaya, je voudrais réserver un service pendant mon séjour : " if fr else "Hello Unaya, I'd like to book a service during my stay: ")
    if page == 'Villas':
        return ("Bonjour Unaya, je cherche une villa. Mes dates : " if fr else "Hello Unaya, I'm looking for a villa. My dates: ")
    return ("Bonjour Unaya, " if fr else "Hello Unaya, ")
def wa_url(lang, page):
    from urllib.parse import quote
    return f'https://wa.me/{WA_MAIN}?text={quote(wa_text(lang, page))}'
WA_SVG = '<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.5 6.5 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.4Z"/></svg>'
def wa_float(lang, page):
    if page in NOINDEX or page in ('VraiCout', 'NuitsJeudi'):  # VraiCout : la barre du résultat est à cette place, et la page a son bouton WhatsApp
        return ''
    lbl = 'Écrire sur WhatsApp' if lang == 'fr' else 'Chat on WhatsApp'
    return f'<a class="wa-float{" wa-float--bar" if page in BEDS24 else ""}" href="{wa_url(lang, page)}" target="_blank" rel="noopener" aria-label="{lbl}">{WA_SVG}<span>WhatsApp</span></a>'
def fmt_idr(n, lang):
    return 'IDR ' + (f'{n:,}'.replace(',', ' ') if lang == 'fr' else f'{n:,}')
def bk_bar(lang, page):
    if page not in BEDS24:
        return ''
    fr = lang == 'fr'
    return (f'<div class="bk-bar" data-prices="{page}" aria-hidden="false"><div class="bk-bar__p"><small>{"À partir de" if fr else "From"}</small>'
            f'<strong data-price="villa">{fmt_idr(PRICE0[page], lang)}</strong><small>{"/ nuit · villa entière" if fr else "/ night · entire villa"}</small></div>'
            f'<a class="bk-bar__b" href="#reserver">{"Disponibilités" if fr else "Availability"}</a></div>')
def villa_cards(lang):
    src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tools', f'Vil_old_{lang}.html'), encoding='utf-8').read()  # cartes simples de l'ancienne page Nos villas
    cards = re.findall(r'<a class="vl-card".*?</a>', src, flags=re.S)
    return [add_price(c, lang) for c in cards]
def add_price(card, lang):
    m = re.search(r'href="[^"]*/(suma|yuga|rumah-jambu)/"', card)
    if not m:
        return card
    page = {'suma': 'VillaSuma', 'yuga': 'VillaYuga', 'rumah-jambu': 'VillaRumahJambu'}[m.group(1)]
    fr = lang == 'fr'
    price = (f'<span class="vl-card__price" data-prices="{page}">{"À partir de" if fr else "From"} <strong data-price="villa">{fmt_idr(PRICE0[page], lang)}</strong> {"/ nuit" if fr else "/ night"}</span>')
    if page in ROOM0:
        night = '/ nuit' if fr else '/ night'
        price = (f'<span class="vl-mode">{"À la chambre ou villa entière" if fr else "By the room or the whole villa"}</span>'
                 f'<span class="vl-card__price vl-prices" data-prices="{page}">'
                 f'<span class="vl-p"><small>{"Villa entière dès" if fr else "Whole villa from"}</small> <strong data-price="villa">{fmt_idr(PRICE0[page], lang)}</strong> {night}</span>'
                 f'<span class="vl-p"><small>{"Chambre dès" if fr else "Room from"}</small> <strong data-price="room">{fmt_idr(ROOM0[page], lang)}</strong> {night}</span></span>')
    if '<!--PRICE-->' in card:
        return card.replace('<!--PRICE-->', price, 1)
    return card.replace('<p>', price + '<p>', 1)
def home_villas(lang):
    fr = lang == 'fr'
    cards = ''.join(villa_cards(lang))
    h = 'Nos villas' if fr else 'Our villas'
    sub = ('Réservez en direct sur notre site : −15 % dès 7 nuits, −20 % dès 28 nuits.' if fr else 'Book direct on our website: −15% from 7 nights, −20% from 28 nights.')
    more = ('Voir toutes les villas' if fr else 'See all villas')
    return (f'<section class="u-sec h-villas hm-sec" id="villas"><div class="u-wrap"><div class="u-head u-head--c"><h2>{h}</h2><p>{sub}</p></div>'
            f'<div class="vl-grid">{cards}</div><p class="hm-c" style="margin:36px 0 0"><a class="u-btn u-btn--line" href="{url("Villas", lang)}">{more}</a></p></div></section>\n')
def contact_wa(lang):
    fr = lang == 'fr'
    return (f'<div class="c-item c-item--wa"><span class="c-wa-ic">{WA_SVG}</span><div><strong>WhatsApp</strong><span><a href="{wa_url(lang, "Contact")}" target="_blank" rel="noopener">{WA_SHOW}</a><br>'
            f'{"Le plus rapide : réponse en général dans l’heure, de 8 h à 20 h." if fr else "The fastest way: we usually reply within the hour, 8 am to 8 pm."}</span></div></div>')

# ---- Photos allégées (15/11/2026) : WebP en 800 / 1200 / 1600 px (générées par tools/webp.py) ----
IMG_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets', 'images')
def _variants(name):
    return [w for w in (800, 1200, 1600) if os.path.exists(os.path.join(IMG_DIR, f'{name}-{w}.webp'))]
def webpify(page_html):
    def srcset(name, ws):
        return ', '.join(f'/assets/images/{name}-{w}.webp {w}w' for w in ws)
    def img(m):
        tag = m.group(0); name = m.group(1); ws = _variants(name)
        if not ws or 'srcset=' in tag:
            return tag
        full = 'fetchpriority="high"' in tag
        sizes = '100vw' if full else '(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 720px'
        mid = 1200 if 1200 in ws else ws[-1]
        tag = tag.replace(f'src="/assets/images/{name}.jpg"', f'src="/assets/images/{name}-{mid}.webp" srcset="{srcset(name, ws)}" sizes="{sizes}" data-full="/assets/images/{name}-{ws[-1]}.webp"', 1)
        return tag
    page_html = re.sub(r'<img [^>]*src="/assets/images/([a-z0-9-]+)\.jpg"[^>]*>', img, page_html)
    def source(m):
        media, name = m.group(1), m.group(2); ws = _variants(name)
        return f'<source media="{media}" srcset="{srcset(name, ws)}" sizes="100vw">' if ws else m.group(0)
    page_html = re.sub(r'<source media="([^"]*)" srcset="/assets/images/([a-z0-9-]+)\.jpg">', source, page_html)
    return page_html

def fill_alts(body, lang):
    """Images sans description : on reprend le titre le plus proche qui suit (carte, circuit, section)."""
    def one(m):
        tag = m.group(0)
        after = body[m.end():m.end() + 2500]
        h = re.search(r'<(h1|h2|h3|strong)[^>]*>(.*?)</\1>', after, flags=re.S)
        if h and h.group(1) in ('h1', 'h2'):  # image de fond d'une section : décorative, on la laisse vide
            return tag
        if not h:
            return tag
        txt = html.unescape(re.sub(r'<[^>]+>', ' ', h.group(2)))
        txt = re.sub(r'\s+', ' ', txt).strip()[:110]
        if not txt:
            return tag
        return tag.replace('alt=""', f'alt="{html.escape(txt)}"', 1)
    return re.sub(r'<img [^>]*alt=""[^>]*>', one, body)

# Chiffres réels (Beds24), valeurs de secours au 18/12/2026 : sur le site ils sont remplacés en direct par /api/stats
STATS = dict(guests='319', countries='24', booking='9,8', since=('juillet 2026', 'July 2026'))
def stats_band(lang):
    fr = lang == 'fr'
    items = [(STATS['guests'], f"voyageurs accueillis depuis {STATS['since'][0]}" if fr else f"guests welcomed since {STATS['since'][1]}"),
             (STATS['countries'], 'nationalités' if fr else 'nationalities'),
             ((STATS['booking'] if fr else STATS['booking'].replace(',', '.')) + '/10', 'SUMA Bali sur Booking.com' if fr else 'SUMA Bali on Booking.com')]
    live = ['guests', 'countries', '']
    li = ''.join(f'<div class="st-i"><strong{" data-live=" + chr(34) + live[i] + chr(34) if live[i] else ""}>{n}</strong><span>{t}</span></div>' for i, (n, t) in enumerate(items))
    return f'<section class="st-band" aria-label="{"Unaya en chiffres" if fr else "Unaya in numbers"}"><div class="st-in">{li}</div></section>\n'

OWNER_NEXT = {
 'fr': dict(h='Continuer la visite', p='Toutes les pages pour les propriétaires, en un clic.', more='Voir la page', items={
   'Proprietaires': ('yuga-drone.jpg', 'Vue d’ensemble', 'Pourquoi Unaya, nos chiffres et les 4 étapes pour nous confier votre villa.'),
   'ProprietairesServices': ('suma-chambre-1.jpg', 'Nos services', 'Les 5 pôles : marketing, voyageurs, équipe, entretien et comptabilité.'),
   'ProprietairesTarifs': (None, 'Formules & tarifs', '18 % ou 11 %, sans frais fixe. Le calcul de la commission expliqué.'),
   'ConfierMaVilla': ('suma-entree.jpg', 'Confier ma villa', 'Votre estimation de revenus gratuite, avec une réponse sous 24 h.')},
   portal=('Espace propriétaire', 'Réservations, revenus, dépenses et relevés, en temps réel.', 'Ouvrir ↗')),
 'en': dict(h='Keep exploring', p='Every page for owners, one click away.', more='View page', items={
   'Proprietaires': ('yuga-drone.jpg', 'Overview', 'Why Unaya, our numbers and the 4 steps to hand over your villa.'),
   'ProprietairesServices': ('suma-chambre-1.jpg', 'Our services', 'The 5 areas: marketing, guests, team, upkeep and accounting.'),
   'ProprietairesTarifs': (None, 'Plans & pricing', '18% or 11%, no fixed fees. How the commission is calculated.'),
   'ConfierMaVilla': ('suma-entree.jpg', 'List my villa', 'Your free income estimate, with a reply within 24 hours.')},
   portal=('Owner portal', 'Bookings, income, expenses and statements, in real time.', 'Open ↗')),
}

# Turnstile (anti-robot) chargé seulement quand un formulaire approche de l'écran ou reçoit le focus (15/11/2026)
TS_LAZY = ("<script>(function(){var d=0;function L(){if(d)return;d=1;var s=document.createElement('script');"
           "s.src='https://challenges.cloudflare.com/turnstile/v0/api.js';s.async=true;document.head.appendChild(s);}"
           "var t=document.querySelectorAll('.cf-turnstile');if(!('IntersectionObserver' in window)){L();return;}"
           "var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){L();io.disconnect();}});},{rootMargin:'800px'});"
           "t.forEach(function(el){io.observe(el);});document.addEventListener('focusin',function(e){if(e.target.closest&&e.target.closest('form'))L();});"
           "document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-open-dialog]'))L();});})();</script>")

def owner_next(lang, page):
    t = OWNER_NEXT[lang]
    fr = lang == 'fr'
    pct = ('<span class="on-card__img on-card__pct" aria-hidden="true"><b>18<small>%</small></b><i></i><b>11<small>%</small></b></span>')
    cards = ''.join(f'<a class="on-card" href="{url(k, lang)}">{(f"<span class=on-card__img><img src=/assets/images/{img} alt=\"\" loading=lazy></span>") if img else pct}<span class="on-card__b"><strong>{h}</strong><span>{d}</span><em>{t["more"]} →</em></span></a>'
                    for k, (img, h, d) in t['items'].items() if k != page)
    ph, pd, pb = t['portal']
    phone = '<span class="on-card__img on-card__ph" aria-hidden="true"><span class="on-ph">' + ''.join(f'<i style="height:{h}%"></i>' for h in (40, 58, 50, 74, 66, 88, 80)) + '</span></span>'
    cards += f'<a class="on-card on-card--portal" href="https://owners.unayabali.com">{phone}<span class="on-card__b"><strong>{ph}</strong><span>{pd}</span><em>{pb}</em></span></a>'
    return f'<section class="u-sec on-next"><div class="u-wrap"><div class="u-head u-head--c"><h2>{t["h"]}</h2><p>{t["p"]}</p></div><div class="on-grid">{cards}</div></div></section>\n'

ZONE_IMG = {'zone-uluwatu-jimbaran.jpg': 'ZoneUluwatu', 'zone-tanah-lot-canggu.jpg': 'ZoneTanahLot', 'zone-seminyak-kerobokan.jpg': 'ZoneSeminyak'}
def zone_links(body, lang):
    # les cartes « Là où nous sommes » deviennent des liens vers les pages zones (balises appariées)
    out, pos = [], 0
    while True:
        a = body.find('<div class="u-card">', pos)
        if a < 0: break
        depth, k = 0, a
        for m in re.finditer(r'<div\b|</div>', body[a:]):
            depth += 1 if m.group(0) == '<div' else -1
            if depth == 0: k = a + m.end(); break
        card = body[a:k]
        im = re.search(r'/assets/images/(zone-[a-z-]+\.jpg)', card)
        if im and im.group(1) in ZONE_IMG:
            card = f'<a class="u-card zn-card" href="{url(ZONE_IMG[im.group(1)], lang)}">' + card[len('<div class="u-card">'):-len('</div>')] + '</a>'
        out.append(body[pos:a] + card); pos = k
    return ''.join(out) + body[pos:]

def seo_h1(body, lang, page):
    kw = KW.H1.get((lang, page))
    if kw:
        body = re.sub(r'<p class="hm-hero__k">[^<]*</p><h1>(.*?)</h1>', lambda m: f'<h1 class="hm-hero__k">{kw}</h1><p class="hm-h1">{m.group(1)}</p>', body, count=1, flags=re.S)
    t = KW.H1_TEXT.get((lang, page))
    if t:
        body = body.replace(f'<h1>{t[0]}</h1>', f'<h1>{t[1]}</h1>', 1)
    return body

# Textes alternatifs des grandes photos restées sans description (09/12/2026, consigne SEO)
IMG_ALT = {
 'yuga-nuit': ('YUGA Bali éclairée la nuit, piscine et rizières, Nyanyi Tanah Lot', 'YUGA Bali lit up at night, pool and rice fields, Nyanyi Tanah Lot'),
 'suma-piscine': ('Piscine de SUMA Bali, Balangan Uluwatu', 'SUMA Bali swimming pool, Balangan Uluwatu'),
 'suma-piscine-2': ('Piscine et terrasse de SUMA Bali, Balangan Uluwatu', 'SUMA Bali pool and terrace, Balangan Uluwatu'),
 'suma-g1': ('SUMA Bali et sa piscine éclairée à la tombée de la nuit, Balangan Uluwatu', 'SUMA Bali and its lit pool at dusk, Balangan Uluwatu'),
 'suma-chambre-1': ('Chambre de SUMA Bali, villa gérée par Unaya', 'Bedroom at SUMA Bali, a villa managed by Unaya'),
 'suma-terrasse': ('Terrasse de SUMA Bali', 'SUMA Bali terrace'),
 'suma-jardin': ('Jardin de SUMA Bali', 'SUMA Bali garden'),
 'yuga-terrasse': ('Terrasse de YUGA Bali face aux rizières', 'YUGA Bali terrace facing the rice fields'),
 'yuga-transats': ('Transats au bord de la piscine de YUGA Bali', 'Sun loungers by the YUGA Bali pool'),
 'yuga-piscine': ('Piscine de YUGA Bali, Nyanyi Tanah Lot', 'YUGA Bali pool, Nyanyi Tanah Lot'),
 'yuga-drone': ('YUGA Bali vue du ciel, entre les rizières de Nyanyi', 'Aerial view of YUGA Bali among the Nyanyi rice fields'),
 'arawa-allee': ('Allée des Arawa Villas à Balangan', 'Driveway of Arawa Villas in Balangan'),
 'arawa-facade': ('Façade des Arawa Villas, Balangan Uluwatu', 'Arawa Villas front, Balangan Uluwatu'),
 'arawa-piscine': ('Piscine d’une villa Arawa, Balangan', 'Pool of an Arawa villa, Balangan'),
 'arawa-piscine-2': ('Piscine privée d’une villa Arawa à vendre, Balangan', 'Private pool of an Arawa villa for sale, Balangan'),
 'arawa-salon': ('Salon d’une villa Arawa', 'Living room of an Arawa villa'),
 'terrain-melasti-plage': ('Plage de Melasti, Uluwatu, près des terrains à vendre', 'Melasti beach, Uluwatu, near the land for sale'),
 'heart-of-bingin-piscine': ('Piscine de la Heart of Bingin Villa, Bingin Uluwatu', 'Heart of Bingin Villa pool, Bingin Uluwatu'),
 'heart-of-bingin-salon-2': ('Salon de la Heart of Bingin Villa', 'Heart of Bingin Villa living room'),
 'zone-uluwatu-jimbaran': ('Uluwatu et Jimbaran', 'Uluwatu and Jimbaran'),
 'zone-tanah-lot-canggu': ('Tanah Lot et Canggu', 'Tanah Lot and Canggu'),
 'zone-seminyak-kerobokan': ('Seminyak et Kerobokan', 'Seminyak and Kerobokan'),
}
def img_alts(body, lang):
    def one(m):
        tag = m.group(0); k = re.search(r'/assets/images/([a-z0-9-]+)\.(?:jpg|webp)', tag)
        if not k: return tag
        name = k.group(1) if k.group(1) in IMG_ALT else re.sub(r'-\d{3,4}$', '', k.group(1))
        if name not in IMG_ALT: return tag
        return tag.replace('alt=""', f'alt="{html.escape(IMG_ALT[name][0 if lang == "fr" else 1])}"', 1)
    return re.sub(r'<img [^>]*alt=""[^>]*>', one, body)

def transform(body, lang, page):
    body = seo_h1(body, lang, page)
    if page in ("Main", "Proprietaires"): body = zone_links(body, lang)
    if page.startswith('Zone'):  # lien vers le guide gestion et la page propriétaires (consigne SEO 09/12/2026)
        g = ('<p>Vous avez une villa dans le secteur ? Lisez notre guide <a href="/fr/guides/gestion-de-villa-a-bali/">gestion de villa à Bali</a> ou découvrez <a href="/fr/proprietaires/">notre gestion de villa à Bali</a>.</p>' if lang == 'fr'
             else '<p>Own a villa in the area? Read our guide to <a href="/guides/villa-management-in-bali/">villa management in Bali</a> or see <a href="/owners/">how we manage villas in Bali</a>.</p>')
        i = body.find('<div class="u-wrap zn-intro">')
        if i >= 0:
            j = body.find('</div></section>', i)
            body = body[:j] + g + body[j:]
    body = body.replace('<a href="#">info@unayabali.com</a>', '<a href="mailto:info@unayabali.com">info@unayabali.com</a>')
    body = body.replace('<a href="#" style="font-size: 20px;">info@unayabali.com</a>', '<a href="mailto:info@unayabali.com" style="font-size: 20px;">info@unayabali.com</a>')
    if page == 'Main':
        body = body.replace('<!-- 5. ZONES -->\n<section ', '<!-- 5. ZONES -->\n<section id="zones" ', 1)
        alt = 'SUMA Bali et sa piscine éclairée à la tombée de la nuit, Balangan Uluwatu' if lang == 'fr' else 'SUMA Bali and its lit pool at dusk, Balangan Uluwatu'
        body = body.replace('<div class="h-home__arch"><img src="/assets/logos/unaya-management-vertical-fonce.svg" alt="Unaya Management"></div>',
                            f'<div class="h-home__arch h-home__arch--photo"><img src="/assets/images/suma-g1.jpg" alt="{alt}" fetchpriority="high"></div>', 1)
        imgs = re.findall(r'<span class="h-door__img"><img src="https://images\.unsplash\.com[^"]*"', body)
        for old, new in zip(imgs, ['/assets/images/yuga-drone.jpg', '/assets/images/suma-piscine-2.jpg']):
            body = body.replace(old, '<span class="h-door__img"><img src="' + new + '"', 1)
        body = body.replace('<!-- VILLAS -->', home_villas(lang), 1)
    if page in OWNER_PAGES:
        nxt = owner_next(lang, page)
        i = body.rfind('<section class="u-cta"')
        body = body[:i] + nxt + body[i:] if i >= 0 else body.rstrip() + '\n' + nxt
    if page == 'Villas':
        body = re.sub(r'<a class="vl-card".*?</a>', lambda m: add_price(m.group(0), lang), body, flags=re.S)
        body = re.sub(r'<article class="vl-card.*?</article>', lambda m: add_price(m.group(0), lang), body, flags=re.S)
        nj = ('Vous partez bientôt ?', 'Les nuits encore libres cette semaine') if lang == 'fr' else ('Leaving soon?', 'Nights still free this week')  # « Les nuits du jeudi » : public depuis le 27/12/2026 (accord de Seb)
        body = body.replace('<div class="vl-filters vr-filters"', f'<p style="text-align:center;margin:0 0 22px">{nj[0]} <a href="{url("NuitsJeudi", lang)}" style="text-decoration:underline;text-underline-offset:4px">{nj[1]}</a></p><div class="vl-filters vr-filters"', 1)
    if page == 'Contact':
        body = body.replace('<div class="c-side"><div class="c-item">', '<div class="c-side">' + contact_wa(lang) + '<div class="c-item">', 1)
    if page in BEDS24:
        body = body.replace('<!-- GALERIE -->\n<section ', '<!-- GALERIE -->\n<section data-gallery ', 1)
        body = re.sub(r'<a href="#"( style="position: absolute;[^"]*")>', r'<a href="#" data-open-gallery\1>', body)
        body = fix_booking(body, lang, page)
    if '<form' in body:
        body = fix_forms(body, lang, page)
    body = fill_alts(body, lang)
    body = img_alts(body, lang)
    # images : chargement différé sauf la première
    first = [True]
    def lazy(m):
        if first[0]: first[0] = False; return m.group(0)
        return m.group(0).replace('<img ', '<img loading="lazy" ', 1)
    body = re.sub(r'<img [^>]+>', lazy, body)
    return body

# ---- SEO (14/11/2026) ----
GOOGLE_VERIFY = ''  # code « google-site-verification » de la Search Console (méthode « balise HTML »), si utilisé
import sys as _s; _s.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tools'))
import seo_keywords as KW
SEO_TITLES = {
 ('fr','Main'): 'Unaya Bali — Gestion de villas et locations de vacances à Bali',
 ('en','Main'): 'Unaya Bali — Villa Management & Holiday Villas in Bali',
 ('fr','Villas'): 'Villas à louer à Bali avec piscine (Uluwatu, Tanah Lot) — Unaya Bali',
 ('en','Villas'): 'Private Pool Villas for Rent in Bali (Uluwatu, Tanah Lot) — Unaya Bali',
 ('fr','VillaSuma'): 'SUMA Bali, Balangan Uluwatu — villa 5 chambres avec piscine | Unaya Bali',
 ('en','VillaSuma'): 'SUMA Bali, Balangan Uluwatu — 5-Bedroom Pool Villa | Unaya Bali',
 ('fr','VillaYuga'): 'YUGA Bali, Nyanyi Tanah Lot — villa 4 chambres avec piscine | Unaya Bali',
 ('en','VillaYuga'): 'YUGA Bali, Nyanyi Tanah Lot — 4-Bedroom Pool Villa | Unaya Bali',
 ('fr','VillaRumahJambu'): 'Rumah Jambu, Uluwatu — maison balinaise avec jardin | Unaya Bali',
 ('en','VillaRumahJambu'): 'Rumah Jambu, Uluwatu — Authentic Balinese House | Unaya Bali',
 ('fr','Proprietaires'): 'Gestion locative de villa à Bali — Unaya Bali',
 ('en','Proprietaires'): 'Bali Villa Management for Owners — Unaya Bali',
 ('fr','ProprietairesTarifs'): 'Tarifs gestion de villa à Bali, commission dès 18 % — Unaya Bali',
 ('en','ProprietairesTarifs'): 'Bali Villa Management Fees, Commission from 18% — Unaya Bali',
 ('fr','ProprietairesServices'): 'Services de gestion de villa à Bali — Unaya Bali',
 ('en','ProprietairesServices'): 'Bali Villa Management Services — Unaya Bali',
 ('fr','ConfierMaVilla'): 'Confier ma villa en gestion à Bali — Unaya Bali',
 ('en','ConfierMaVilla'): 'List Your Villa for Management in Bali — Unaya Bali',
 ('fr','VerifierContrat'): 'Contrat de gestion villa Bali : 10 points à vérifier | Unaya',
 ('en','VerifierContrat'): 'Bali Villa Management Contract: 10 Points to Check | Unaya',
 ('fr','Investir'): 'Investir dans une villa à Bali : le guide — Unaya Bali',
 ('en','Investir'): 'Investing in a Villa in Bali: the Guide — Unaya Bali',
 ('fr','Terrains'): 'Terrains à Bali (bail, zone rose) — Unaya Bali',
 ('en','Terrains'): 'Land for Lease in Bali (Pink Zone) — Unaya Bali',
 ('fr','ServicesVoyageurs'): 'Transfert aéroport, chauffeur et scooter à Bali — Unaya Bali',
 ('en','ServicesVoyageurs'): 'Bali Airport Transfer, Private Driver & Scooter Rental — Unaya Bali',
 ('fr','Experiences'): 'Excursions privées à Bali avec guide francophone — Unaya Experiences',
 ('en','Experiences'): 'Private Day Trips in Bali with a Guide or Driver — Unaya Experiences',
 ('fr','APropos'): 'À propos — Unaya Bali, gestion de villas à Uluwatu',
 ('en','APropos'): 'About Us — Unaya Bali, Villa Management in Uluwatu',
 ('fr','Contact'): 'Contact — Unaya Bali, gestion de villas à Jimbaran, Bali',
 ('en','Contact'): 'Contact Unaya Bali — Villa Management in Jimbaran, Bali',
 ('fr','FAQ'): 'Questions fréquentes — gestion et location de villas | Unaya Bali',
 ('en','FAQ'): 'FAQ — Villa Management & Villa Rentals in Bali | Unaya Bali',
 ('fr','TerrainMelasti'): 'Terrain de 500 m² à Melasti, Uluwatu — bail ou pleine propriété | Unaya Bali',
 ('fr','TerrainMelasti795'): 'Terrain de 795 m² à Melasti, Uluwatu — bail ou pleine propriété | Unaya Bali',
 ('en','TerrainMelasti795'): '795 m² Land in Melasti, Uluwatu — Leasehold or Freehold | Unaya Bali',
 ('en','TerrainMelasti'): '500 m² Land in Melasti, Uluwatu — Leasehold or Freehold | Unaya Bali',
}
OG_IMG = {'VerifierContrat': 'og-contrat-{}.jpg', 'VraiCout': 'og-cout-{}.jpg', 'VillaCinqAns': 'og-age-{}.jpg', 'NuitsJeudi': 'og-jeudi-{}.jpg'}  # image de partage propre à une page (sinon og-unaya.jpg)
DESC[('fr','VerifierContrat')] = 'Quelqu’un gère votre villa à Bali ? Passez votre contrat de gestion au scanner : 10 questions, 2 minutes, et les questions à envoyer à votre gérant.'
DESC[('en','VerifierContrat')] = 'Does someone manage your villa in Bali? Scan your management contract: 10 questions, 2 minutes, and the questions to send your manager.'
SEO_TITLES[('fr','VraiCout')] = 'Vrai coût d’une villa à Bali : le calcul complet | Unaya'
SEO_TITLES[('en','VraiCout')] = 'Real Cost of a Villa in Bali: Calculator | Unaya'
DESC[('fr','VraiCout')] = 'Notaire, taxe, personnel, réparations, prolongation du bail : entrez le prix de l’annonce et voyez ce que la villa coûte vraiment. Gratuit, sans inscription.'
DESC[('en','VraiCout')] = 'Notary, tax, staff, repairs, lease extension: enter the asking price and see what the villa really costs. Free, no sign-up.'
SEO_TITLES[('fr','VillaCinqAns')] = 'Entretien d’une villa à Bali : la vôtre dans 5 ans | Unaya'
SEO_TITLES[('en','VillaCinqAns')] = 'Bali Villa Maintenance: Yours in 5 Years | Unaya'
DESC[('fr','VillaCinqAns')] = 'La même villa à Bali, avec et sans entretien, de 6 mois à 5 ans. Glissez pour comparer, et copiez les 6 photos à demander quand vous vivez loin.'
DESC[('en','VillaCinqAns')] = 'The same Bali villa with and without care, from 6 months to 5 years. Slide to compare, and copy the 6 photos to ask for when you live far away.'
SEO_TITLES[('fr','NuitsJeudi')] = 'Villa à Bali dernière minute : les nuits du jeudi | Unaya'
SEO_TITLES[('en','NuitsJeudi')] = 'Last-Minute Bali Villas: Thursday Nights | Unaya'
DESC[('fr','NuitsJeudi')] = 'Les nuits encore libres dans nos trois villas à Bali sur les 7 prochains jours, avec le prix en direct. Réservation immédiate, sans plateforme.'
DESC[('en','NuitsJeudi')] = 'The nights still free in our three Bali villas over the next 7 days, with live prices. Book direct, no platform in between.'
SEO_TITLES.update(KW.TITLES)
DESC.update(KW.DESCS)
import lastmod as _LM
import zones as _ZN, articles as _AR, yuga_sale as _YS
for _m in (_ZN.META, _AR.META, _YS.META):
    for _k, (_t, _d) in _m.items(): SEO_TITLES[_k] = _t; DESC[_k] = _d
ORG_ID = SITE + '/#organisation'
LODGING = {
 'VillaSuma': dict(name='SUMA Bali', loc='Balangan, Uluwatu', img='suma-g1.jpg', rooms=5, guests=10, checkin='15:00'),
 'VillaYuga': dict(name='YUGA Bali', loc='Nyanyi, Tanah Lot', img='yuga-g1.jpg', rooms=4, guests=8, checkin='14:00'),
 'VillaRumahJambu': dict(name='Rumah Jambu', loc='Balangan, Uluwatu', img='rj-g1.jpg', rooms=2, guests=4, checkin='15:00'),
}
# Fil d'Ariane gardé quand le title SEO change (29/12/2026)
CRUMB = {'HeartOfBinginVente': {'fr': 'Heart of Bingin Villa', 'en': 'Heart of Bingin Villa'}}
PARENT = {'NuitsJeudi':'Villas','VillaCinqAns':'Proprietaires','VraiCout':'Investir','VillaYugaVente':'VillasAVendre','HeartOfBinginVente':'VillasAVendre','VillaSuma':'Villas','VillaYuga':'Villas','VillaRumahJambu':'Villas','TerrainMelasti':'Terrains','TerrainMelasti795':'Terrains','ArawaVillas':'VillasAVendre','ArawaVillaB':'ArawaVillas','ArawaVillaD':'ArawaVillas',
          'ProprietairesServices':'Proprietaires','ProprietairesTarifs':'Proprietaires','ConfierMaVilla':'Proprietaires','VerifierContrat':'Proprietaires','SiteWeb':'Proprietaires','GuideLeasehold':'Guides','GuideRendement':'Guides','GuideGestion':'Guides','GuideCout':'Guides','GuideOuLoger':'Guides','GuideTerrain':'Guides'}

def jsonld(lang, page, title, body):
    canon = SITE + url(page, lang)
    org = {'@type': ['Organization', 'LocalBusiness', 'RealEstateAgent'], '@id': ORG_ID, 'knowsAbout': ['Villa management in Bali', 'Holiday villa rentals in Bali', 'Villas for sale in Bali', 'Land for sale in Bali', 'Gestion de villa à Bali', 'Location de villa à Bali'], 'priceRange': '$$', 'name': 'Unaya Villa Management', 'alternateName': ['Unaya Management', 'Unaya Bali', 'Unaya Bali Grup', 'PT Unaya Bali Grup', 'Unaya'],
           'url': SITE + '/', 'logo': SITE + '/assets/images/og-unaya.jpg', 'email': 'info@unayabali.com', 'telephone': '+62 851 9021 1324',
           'address': {'@type': 'PostalAddress', 'streetAddress': 'Jalan Balangan Hijau VI No. 15', 'addressLocality': 'Jimbaran, Kuta Selatan', 'addressRegion': 'Bali', 'addressCountry': 'ID'},
           'areaServed': [{'@type': 'Place', 'name': n} for n in ('Uluwatu', 'Jimbaran', 'Canggu', 'Seminyak', 'Tanah Lot', 'Bali, Indonesia')], 'sameAs': [SOCIAL['instagram'], SOCIAL['facebook'], SOCIAL['expat'], SOCIAL['linktree'], 'https://www.instagram.com/yuga_nyanyi_bali/', 'https://www.instagram.com/suma_bali_/']}
    graph = [org, {'@type': 'WebSite', '@id': SITE + '/#website', 'url': SITE + '/', 'name': 'Unaya Villa Management', 'alternateName': ['Unaya Bali', 'Unaya Management'], 'publisher': {'@id': ORG_ID}, 'inLanguage': ['fr', 'en']}]
    if page in LODGING:
        v = LODGING[page]
        graph.append({'@type': 'LodgingBusiness', '@id': canon + '#villa', 'name': v['name'], 'url': canon, 'image': SITE + '/assets/images/' + v['img'],
                      'description': DESC.get((lang, page), ''), 'address': {'@type': 'PostalAddress', 'addressLocality': v['loc'], 'addressRegion': 'Bali', 'addressCountry': 'ID'},
                      'numberOfRooms': v['rooms'], 'petsAllowed': page == 'VillaRumahJambu', 'checkinTime': v['checkin'], 'checkoutTime': '11:00',
                      'amenityFeature': [{'@type': 'LocationFeatureSpecification', 'name': n, 'value': True} for n in ('Private pool', 'Wi-Fi', 'Air conditioning', 'Kitchen', 'Free parking')],
                      'telephone': '+62 851 9021 1324', 'priceRange': 'IDR', 'parentOrganization': {'@id': ORG_ID}})
    if page in _AR.A:
        a = _AR.A[page]; t = a[lang]
        graph.append({'@type': 'Article', '@id': canon + '#article', 'headline': t['h1'], 'description': t['desc'], 'image': SITE + '/assets/images/' + a['img'],
                      'datePublished': a.get('pub', _AR.ISO) + 'T00:00:00+08:00', 'dateModified': a.get('iso', _AR.ISO) + 'T00:00:00+08:00', 'inLanguage': lang, 'mainEntityOfPage': canon, 'author': {'@id': ORG_ID}, 'publisher': {'@id': ORG_ID}})
    if page in ('FAQ', 'Investir', 'Proprietaires', 'ConfierMaVilla', 'Terrains', 'GuideCout', 'GuideTerrain', 'VraiCout') or page.startswith('Zone'):
        qa = re.findall(r'<details(?![^>]*f-more)[^>]*>\s*<summary[^>]*>(.*?)</summary>(.*?)</details>', body, re.S)
        clean = lambda x: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', html.unescape(x))).strip()
        if qa: graph.append({'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': clean(q), 'acceptedAnswer': {'@type': 'Answer', 'text': clean(a)}} for q, a in qa]})
    if page != 'Main':
        home = T[lang]['nav'] and ('Accueil' if lang == 'fr' else 'Home')
        items = [(home, SITE + url('Main', lang))]
        if page in PARENT: items.append((dict(T[lang]['nav']).get(PARENT[page]) or {'VillasAVendre': ('Villas à vendre', 'Villas for sale'), 'Terrains': ('Terrains', 'Land for sale'), 'Villas': ('Villas', 'Villas'), 'ArawaVillas': ('Arawa Villas', 'Arawa Villas')}.get(PARENT[page], (PARENT[page],) * 2)[lang == 'en'], SITE + url(PARENT[page], lang)))
        items.append((_AR.A.get(page, {}).get(lang, {}).get('crumb') or CRUMB.get(page, {}).get(lang) or re.split(r' — | \| | ?: ', title)[0], canon))  # « crumb » : fil d'Ariane gardé quand le title SEO change (28/12/2026)
        graph.append({'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(items)]})
    return '<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False).replace('</', '<\\/') + '</script>'

def layout(lang, page, title, desc, body):
    other = 'en' if lang == 'fr' else 'fr'
    canon = SITE + url(page, lang)
    out = webpify(_layout(lang, page, title, desc, body))
    # version des scripts propres à certaines pages (évite qu'un navigateur garde l'ancienne version en cache)
    base = os.path.dirname(os.path.abspath(__file__))
    def _ver(m):  # version des scripts de page (cache navigateur 7 jours)
        f = os.path.join(base, 'assets/js', m.group(1))
        return m.group(0) if not os.path.exists(f) else f'/assets/js/{m.group(1)}?v={hashlib.md5(open(f, "rb").read()).hexdigest()[:8]}"'
    out = re.sub(r'/assets/js/((?:arawa-charts|invest|diagnostic|contrat|cout|age|jeudi)\.js)"', _ver, out)
    if page in ('Diagnostic', 'VerifierContrat', 'VraiCout', 'VillaCinqAns', 'NuitsJeudi'):
        css = {'VerifierContrat': 'contrat.css', 'VraiCout': 'cout.css', 'VillaCinqAns': 'age.css', 'NuitsJeudi': 'jeudi.css'}.get(page, 'diagnostic.css')
        f = os.path.join(base, 'assets/css', css)
        out = out.replace(f'/assets/css/{css}"', f'/assets/css/{css}?v={hashlib.md5(open(f, "rb").read()).hexdigest()[:8]}"')
    return out

# Pages qui s'ouvrent plus vite (01/01/2027) : le navigateur télécharge la page suivante quand la souris ou le doigt s'approche du lien.
# « prefetch » seulement : la page n'est pas exécutée (aucun appel prix, compteur ou réservation). Ignoré par les navigateurs qui ne connaissent pas.
SPECULATION = '<script type="speculationrules">' + json.dumps({'prefetch': [{'where': {'and': [{'href_matches': '/*'}] + [{'not': {'href_matches': x}} for x in ('/api/*', '/jeu/*', '/sekolah/*', '/payment/*', '/fr/paiement/*', '/assets/*', '/villa/*', '/*\\?(.+)')]}, 'eagerness': 'moderate'}]}) + '</script>'

def _layout(lang, page, title, desc, body):
    other = 'en' if lang == 'fr' else 'fr'
    canon = SITE + url(page, lang)
    return f'''<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{canon}">{'<meta name="robots" content="noindex, nofollow">' if page == 'Diagnostic' else '<meta name="robots" content="noindex">' if page in NOINDEX else ''}{f'<meta name="google-site-verification" content="{GOOGLE_VERIFY}">' if GOOGLE_VERIFY else ''}
<link rel="alternate" hreflang="{lang}" href="{canon}">
<link rel="alternate" hreflang="{other}" href="{SITE + url(page, other)}">
<link rel="alternate" hreflang="x-default" href="{SITE + url(page, 'en')}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Unaya Bali"><meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="{canon}"><meta property="og:image" content="{SITE}/assets/images/{OG_IMG.get(page, "og-unaya.jpg").format(lang)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Unaya Management"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{SITE}/assets/images/{OG_IMG.get(page, "og-unaya.jpg").format(lang)}"><meta property="og:locale" content="{T[lang]['ogloc']}">
<meta name="color-scheme" content="only light">
<link rel="icon" href="/assets/logos/symbole.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/jost-v20-latin-regular.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/cormorant-garamond-v21-latin-regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v={ASSET_V}">
{jsonld(lang, page, title, body)}
</head>
<body{' class="fxp"' if page not in FX_SKIP else ''}>
{header(lang, page)}
<main id="contenu">
{with_subnav(body, lang, page)}
</main>
{footer(lang, page)}
{bk_bar(lang, page)}{wa_float(lang, page)}
<script src="/assets/js/site.js?v={ASSET_V}" defer></script>{TS_LAZY if TURNSTILE_SITEKEY and 'cf-turnstile' in body else ''}
{SPECULATION}
</body>
</html>
'''

def build():
    if os.path.exists(DIST): shutil.rmtree(DIST)
    shutil.copytree(os.path.join(ROOT, 'assets'), os.path.join(DIST, 'assets'))
    urls = []; fps = {}
    for lang in ('fr', 'en'):
        d = os.path.join(SRC, 'pages', lang)
        for fn in sorted(os.listdir(d)):
            page = fn[:-5]
            raw = open(os.path.join(d, fn), encoding='utf-8').read()
            m = re.match(r'<!-- title: (.*?) -->\n', raw)
            title = m.group(1) if m else 'Unaya Management'
            title = SEO_TITLES.get((lang, page)) or title.replace('— Unaya Management', '— Unaya Bali')
            body = raw[m.end():] if m else raw
            desc = DESC.get((lang, page)) or DESC[(lang, 'Main')]
            out = layout(lang, page, title, desc, transform(body, lang, page))
            path = os.path.join(DIST, url(page, lang).strip('/'), 'index.html')
            os.makedirs(os.path.dirname(path), exist_ok=True)
            open(path, 'w', encoding='utf-8').write(out)
            if page not in NOINDEX: urls.append((SITE + url(page, lang), SITE + url(page, 'fr'), SITE + url(page, 'en'))); fps[SITE + url(page, lang)] = _LM.fingerprint(out)
    import datetime as _dt
    today = _dt.datetime.now(_dt.timezone(_dt.timedelta(hours=8))).date().isoformat()  # jour à Bali
    lastmod = _LM.update(os.path.join(SRC, 'lastmod.json'), fps, today)  # vraie date de dernier changement du contenu principal (24/12/2026)
    open(os.path.join(DIST, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + ''.join(f'<url><loc>{u}</loc><lastmod>{lastmod[u]}</lastmod><xhtml:link rel="alternate" hreflang="fr" href="{fr}"/><xhtml:link rel="alternate" hreflang="en" href="{en}"/><xhtml:link rel="alternate" hreflang="x-default" href="{en}"/></url>\n' for u, fr, en in urls) + '</urlset>\n')
    open(os.path.join(DIST, '_headers'), 'w').write(('/*\n  Strict-Transport-Security: max-age=31536000\n  X-Frame-Options: SAMEORIGIN\n  Content-Security-Policy: frame-ancestors \'self\'; base-uri \'self\'; object-src \'none\'\n  Permissions-Policy: geolocation=(), microphone=(), payment=(self)\n'
        '/assets/*\n  Cache-Control: public, max-age=604800\n'
        '/diagnostic/\n  X-Robots-Tag: noindex, nofollow\n  Referrer-Policy: same-origin\n  Cache-Control: public, max-age=300\n'
        '/fr/diagnostic/\n  X-Robots-Tag: noindex, nofollow\n  Referrer-Policy: same-origin\n  Cache-Control: public, max-age=300\n'
        '/villa/unaya.vcf\n  Content-Type: text/vcard; charset=utf-8\n'
        '/api/svc/catalog.json\n  Cache-Control: public, max-age=3600\n  Access-Control-Allow-Origin: https://web-production-5f236.up.railway.app\n  Vary: Origin\n'))
    shutil.copytree(os.path.join(SRC, 'jeu'), os.path.join(DIST, 'jeu'))  # jeux : /jeu/ et 6 jeux publics ; tresor et annonce privés (clé dans functions/_middleware.js) ; hors menu et sitemap (24/12/2026)
    shutil.copytree(os.path.join(SRC, 'sekolah'), os.path.join(DIST, 'sekolah'))  # L'école Unaya, leçons de l'équipe : privé (clé dans functions/_middleware.js), hors menu et sitemap (27/12/2026)
    shutil.copytree(os.path.join(SRC, 'villa'), os.path.join(DIST, 'villa'))  # carte de visite des propriétaires, ouverte par QR code : /villa/ NE DOIT PLUS CHANGER D'ADRESSE (QR imprimés) ; noindex, hors menu et sitemap (01/01/2027)
    import svc_catalog; svc_catalog.build(DIST)  # catalogue des services pour l'espace voyageur de l'ERP (11/12/2026)
    open(os.path.join(DIST, INDEXNOW_KEY + '.txt'), 'w').write(INDEXNOW_KEY)  # clé publique IndexNow (Bing, Yandex…)
    open(os.path.join(DIST, 'robots.txt'), 'w').write(f'User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n')
    shutil.copy(os.path.join(SRC, '404.html'), os.path.join(DIST, '404.html')) if os.path.exists(os.path.join(SRC, '404.html')) else None
    print(f'{len(urls)} pages générées dans dist/')

if __name__ == '__main__':
    build()
