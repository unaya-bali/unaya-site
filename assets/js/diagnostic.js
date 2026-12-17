/* Page « diagnostic » personnelle (17/12/2026, v2 « complète et professionnelle » le même jour).
   Lit le jeton dans l'adresse (?t=…), charge les données publiques de l'annonce depuis l'ERP
   (GET <data-api><jeton>.json) et remplit la page. Rien n'est envoyé ailleurs.
   Chaque section ne s'affiche QUE si ses données existent : jamais de chiffre inventé.
   Graphiques : SVG dessinés ici (pas de bibliothèque), redessinés si la largeur change.
   Blocs lus (format ERP, consigne POUR_ERP du 17/12/2026 15 h 25) — noms tolérants (plusieurs orthographes) :
   villa, sector, bedrooms, rating, reviews, photo_url, prices[], market{median_night_idr, season, listings_compared, gap_pct,
   price_that_rents_idr{}}, estimate{today, unaya, money_left, nights, avg_today, avg_unaya, *_pct}, activity_code{kbli, shown},
   neighbours[], seasons[] ou {}, calendar{}, monthly[], listing_check{}, position_approx{}, case{} ou [], updated_on. */
(function () {
  var root = document.getElementById('dg'); if (!root) return;
  var fr = document.documentElement.lang === 'fr';
  var $ = function (k) { return root.querySelector('[data-dg="' + k + '"]'); };
  var NS = 'http://www.w3.org/2000/svg';
  var C = { aub: '#3F2A3A', cui: '#A8705A', rose: '#D2A48C', gris: '#CDBFB6', ink: '#2E2429', mute: '#7B7175', line: '#E6DBD3', green: '#3E7D5A', orange: '#C98A2B', red: '#B3473C' };
  var T = fr ? {
    nights: 'nuits', br: 'ch.', brL: 'chambres', br1L: 'chambre', rev: 'avis', per: '/ nuit',
    gross: 'Revenus', fee: 'Plateformes', tax: 'Taxe PBJT', com: 'UNAYA', you: 'Pour vous',
    me: 'Votre villa', med: 'Médiane', medL: 'Médiane du secteur', villa: 'Villa',
    below: function (p) { return 'Vous êtes ' + p + ' % sous le prix médian de vos voisines.'; },
    above: function (p) { return 'Vous êtes ' + p + ' % au-dessus du prix médian de vos voisines.'; },
    mnote: function (n, d, s) { return 'Prix relevés' + (n ? ' sur ' + n + ' annonces' : '') + (s ? ' · ' + s : '') + (d ? ' · relevé du ' + d : '') + '.'; },
    hyp: function (f, x, c, dn, dp) { return 'Hypothèses : frais des plateformes ' + f + ', taxe PBJT ' + x + ' comprise dans le prix, commission UNAYA ' + c + ' calculée sur ce qui reste (jamais sur les revenus bruts). Gérée par UNAYA : ' + dn + ' et ' + dp + ' (prix par saison et plus de plateformes, d’après les relevés du marché). Les charges de la villa (personnel, électricité, entretien) ne sont pas comptées.'; },
    dn: function (v) { return v === 0 ? 'mêmes nuits' : (v > 0 ? '+' : '−') + Math.abs(v) + ' % de nuits'; },
    dp: function (v) { return v === 0 ? 'même prix moyen' : (v > 0 ? '+' : '−') + Math.abs(v) + ' % de prix moyen'; },
    gainNeg: 'à vérifier ensemble',
    cN: 'nuits louées', cO: 'taux de remplissage', cA: 'prix moyen par nuit', cW: 'pour le propriétaire', cR: 'note des voyageurs',
    since: function (p) { return 'Chiffres réels' + (p ? ', ' + p : '') + ', lus dans notre comptabilité.'; },
    wa: function (v) { return 'Bonjour, j’ai vu le diagnostic de ' + v + ', j’aimerais en parler'; },
    date: function (d) { return 'au ' + d; },
    tPrice: 'votre prix face au marché', tPriceUnder: 'sous la médiane', tPriceOver: 'au-dessus de la médiane', tPriceEq: 'au prix du marché',
    tNights: 'nuits prises sur 30 jours', tNightsSub: function (n) { return 'vos voisines : ' + n; },
    tGain: 'de plus par an pour vous', tRating: 'note des voyageurs',
    seasons: { low: 'Basse', mid: 'Moyenne', high: 'Haute', very_high: 'Très haute', christmas: 'Noël' },
    seasonsL: { low: 'basse saison', mid: 'moyenne saison', high: 'haute saison', very_high: 'très haute saison', christmas: 'Noël et Nouvel An' },
    lgMine: 'Votre prix', lgMed: 'Médiane du marché', lgRents: 'Prix qui se loue (estimation UNAYA)',
    seTake: function (s, v) { return 'En ' + s + ', une villa comme la vôtre se loue ' + v + ' de plus par nuit que votre prix actuel.'; },
    seOk: 'Votre prix suit déjà le marché sur les saisons relevées.',
    seNote: function (n) { return 'Médianes et prix « qui se loue » calculés sur les annonces du même secteur et du même nombre de chambres' + (n ? ' (jusqu’à ' + n + ' annonces par saison)' : '') + '. Une saison sans relevé n’a pas de barre.'; },
    calYou: 'Vous', calNb: 'Voisines (médiane)', calD: function (n) { return n + ' prochains jours'; },
    calTake: function (a, b) { return 'Sur les 30 prochains jours : ' + a + ' nuits prises chez vous, ' + b + ' chez vos voisines.'; },
    calNote: function (d) { return 'Pris = réservé ou bloqué par l’hôte (on ne voit pas la différence de l’extérieur).' + (d ? ' Lu le ' + d + '.' : ''); },
    taken: 'pris', free: 'libre',
    moToday: 'Aujourd’hui', moUnaya: 'Avec UNAYA',
    moTake: function (a, b) { return 'Sur 12 mois, pour vous : ' + a + ' aujourd’hui, ' + b + ' avec UNAYA.'; },
    ck: {
      both: 'Votre villa est sur Airbnb et Booking.com.', one: function (p) { return 'Votre villa est seulement sur ' + p + ' : les voyageurs des autres plateformes ne la voient pas.'; },
      vary: 'Votre prix change selon la saison.', single: 'Même prix toute l’année : trop bas en haute saison, parfois trop haut en basse saison.',
      min: function (n) { return n <= 2 ? 'Séjour minimum de ' + n + ' nuit' + (n > 1 ? 's' : '') + ' : les courts séjours peuvent réserver.' : 'Séjour minimum de ' + n + ' nuits : des voyageurs qui cherchent 2 ou 3 nuits ne vous trouvent pas.'; },
      photos: function (n) { return n >= 20 ? n + ' photos sur l’annonce.' : 'Seulement ' + n + ' photos : les voyageurs veulent voir chaque pièce.'; },
      c55203: 'L’annonce affiche le code d’activité à jour (55203).', c55193: 'L’annonce affiche l’ancien code d’activité (55193).', cNone: 'L’annonce n’affiche pas de code d’activité.', cOther: function (c) { return 'Code d’activité affiché : ' + c + '.'; },
      zoneOk: function (z) { return 'Zone' + (z ? ' ' + z : '') + ' : les villas de location y sont prévues.'; }, zoneNo: function (z) { return 'Zone' + (z ? ' ' + z : '') + ' : à vérifier avec le plan de zonage.'; },
      note: function (d) { return 'Lu sur votre annonce publique' + (d ? ' le ' + d : '') + '.'; }
    },
    code55193: '<p class="dg-code__pill"><span>55193 sur votre annonce</span><b>→</b><span class="on">55203 aujourd’hui</span></p><p>Depuis août 2026, les plateformes retirent les annonces sans licence valable. Vers juin 2027, elles vérifieront chaque annonce automatiquement avec le registre officiel.</p>',
    codeNone: '<p class="dg-code__pill"><span>Aucun code affiché</span><b>→</b><span class="on">55203</span></p><p>Depuis août 2026, les plateformes retirent les annonces sans licence valable. Vers juin 2027, elles vérifieront chaque annonce automatiquement avec le registre officiel.</p>',
    codeEnd: '<div class="dg-code__box"><strong>Prenez de l’avance.</strong><span>On vérifie votre dossier avec notre notaire. Et si vous nous confiez la villa en gestion complète, la mise à jour est offerte : on fait les démarches et on paie.</span></div><p class="dg-note">Codes lus sur votre annonce publique. On ne voit pas votre dossier : il est peut-être déjà à jour.</p>',
    fx1: function (g) { return 'Effet estimé : + ' + g + ' par an pour vous, commission déduite, avec le même nombre de nuits.'; },
    fx1gap: function (p) { return 'Aujourd’hui : ' + p + ' % sous la médiane de vos voisines.'; },
    fx2: function (p) { return 'Aujourd’hui : seulement sur ' + p + '.'; },
    fx3: function (a, b) { return 'Aujourd’hui : ' + a + ' nuits libres sur les 30 prochains jours (vos voisines : ' + b + ').'; },
    m: {
      count: function (n) { return n + ' annonces comparables relevées (même secteur, même nombre de chambres).'; },
      date: function (d) { return 'Données lues le ' + d + '.'; },
      prices: function (l) { return 'Votre prix relevé : ' + l + '.'; },
      seasons: 'Saisons UNAYA : basse, moyenne, haute, très haute, Noël et Nouvel An.',
      est: 'L’estimation sur un an garde le même nombre de nuits dans les deux colonnes (aucun gain de remplissage compté) ; la colonne UNAYA prend le prix qui se loue, calculé sur nos ventes réelles.',
      conf: function (c) { return 'Fiabilité de l’estimation du marché : ' + c + '.'; },
      confW: { low: 'faible (peu d’annonces)', medium: 'moyenne', high: 'bonne' },
      cal: function (d) { return 'Calendriers lus' + (d ? ' le ' + d : '') + ' sur les annonces publiques.'; },
      pub: 'Seulement des informations publiques : aucune donnée privée, voisines anonymes, position arrondie à environ 1 km.',
      est2: 'Ce qui est estimé : le prix qui se loue, les nuits par mois, l’estimation sur un an. Ce qui est relevé : vos prix, ceux des voisines, les calendriers, la note.'
    }
  } : {
    nights: 'nights', br: 'br', brL: 'bedrooms', br1L: 'bedroom', rev: 'reviews', per: '/ night',
    gross: 'Income', fee: 'Platforms', tax: 'PBJT tax', com: 'UNAYA fee', you: 'For you',
    me: 'Your villa', med: 'Median', medL: 'Area median', villa: 'Villa',
    below: function (p) { return 'You are ' + p + '% below the median price of your neighbours.'; },
    above: function (p) { return 'You are ' + p + '% above the median price of your neighbours.'; },
    mnote: function (n, d, s) { return 'Prices seen' + (n ? ' on ' + n + ' listings' : '') + (s ? ' · ' + s : '') + (d ? ' · checked ' + d : '') + '.'; },
    hyp: function (f, x, c, dn, dp) { return 'Assumptions: platform fees ' + f + ', PBJT tax ' + x + ' included in the price, UNAYA fee ' + c + ' on what is left (never on gross income). Managed by UNAYA: ' + dn + ' and ' + dp + ' (seasonal pricing and more platforms, based on market data). Villa running costs (staff, power, upkeep) are not included.'; },
    dn: function (v) { return v === 0 ? 'same nights' : (v > 0 ? '+' : '−') + Math.abs(v) + '% nights'; },
    dp: function (v) { return v === 0 ? 'same average price' : (v > 0 ? '+' : '−') + Math.abs(v) + '% average price'; },
    gainNeg: 'to look at together',
    cN: 'nights rented', cO: 'occupancy', cA: 'average price per night', cW: 'for the owner', cR: 'guest rating',
    since: function (p) { return 'Real figures' + (p ? ', ' + p : '') + ', from our accounts.'; },
    wa: function (v) { return 'Hello, I saw the check-up for ' + v + ', I’d like to talk about it'; },
    date: function (d) { return 'as of ' + d; },
    tPrice: 'your price vs the market', tPriceUnder: 'below the median', tPriceOver: 'above the median', tPriceEq: 'at market price',
    tNights: 'nights taken out of 30', tNightsSub: function (n) { return 'your neighbours: ' + n; },
    tGain: 'more a year for you', tRating: 'guest rating',
    seasons: { low: 'Low', mid: 'Mid', high: 'High', very_high: 'Peak', christmas: 'Xmas' },
    seasonsL: { low: 'low season', mid: 'mid season', high: 'high season', very_high: 'peak season', christmas: 'Christmas and New Year' },
    lgMine: 'Your price', lgMed: 'Market median', lgRents: 'Price that rents (UNAYA estimate)',
    seTake: function (s, v) { return 'In ' + s + ', a villa like yours rents for ' + v + ' more per night than your current price.'; },
    seOk: 'Your price already follows the market in the seasons we checked.',
    seNote: function (n) { return 'Medians and “price that rents” worked out from listings in the same area with the same number of bedrooms' + (n ? ' (up to ' + n + ' listings per season)' : '') + '. A season with no data has no bar.'; },
    calYou: 'You', calNb: 'Neighbours (median)', calD: function (n) { return 'next ' + n + ' days'; },
    calTake: function (a, b) { return 'Over the next 30 days: ' + a + ' nights taken at yours, ' + b + ' at your neighbours.'; },
    calNote: function (d) { return 'Taken = booked or blocked by the host (from outside, the two look the same).' + (d ? ' Read on ' + d + '.' : ''); },
    taken: 'taken', free: 'free',
    moToday: 'Today', moUnaya: 'With UNAYA',
    moTake: function (a, b) { return 'Over 12 months, for you: ' + a + ' today, ' + b + ' with UNAYA.'; },
    ck: {
      both: 'Your villa is on Airbnb and Booking.com.', one: function (p) { return 'Your villa is only on ' + p + ': guests on the other platforms never see it.'; },
      vary: 'Your price changes with the season.', single: 'Same price all year: too low in high season, sometimes too high in low season.',
      min: function (n) { return n <= 2 ? 'Minimum stay of ' + n + ' night' + (n > 1 ? 's' : '') + ': short stays can book.' : 'Minimum stay of ' + n + ' nights: guests looking for 2 or 3 nights don’t find you.'; },
      photos: function (n) { return n >= 20 ? n + ' photos on the listing.' : 'Only ' + n + ' photos: guests want to see every room.'; },
      c55203: 'The listing shows the current activity code (55203).', c55193: 'The listing shows the old activity code (55193).', cNone: 'The listing shows no activity code.', cOther: function (c) { return 'Activity code shown: ' + c + '.'; },
      zoneOk: function (z) { return 'Zone' + (z ? ' ' + z : '') + ': rental villas are allowed there.'; }, zoneNo: function (z) { return 'Zone' + (z ? ' ' + z : '') + ': to check against the zoning plan.'; },
      note: function (d) { return 'Read on your public listing' + (d ? ' on ' + d : '') + '.'; }
    },
    code55193: '<p class="dg-code__pill"><span>55193 on your listing</span><b>→</b><span class="on">55203 today</span></p><p>Since August 2026, platforms remove listings without a valid licence. Around June 2027, they will check every listing automatically against the official register.</p>',
    codeNone: '<p class="dg-code__pill"><span>No code shown</span><b>→</b><span class="on">55203</span></p><p>Since August 2026, platforms remove listings without a valid licence. Around June 2027, they will check every listing automatically against the official register.</p>',
    codeEnd: '<div class="dg-code__box"><strong>Get ahead.</strong><span>We check your file with our notary. And if you hand us the villa in full management, the update is on us: we do the paperwork and pay for it.</span></div><p class="dg-note">Codes read on your public listing. We can’t see your file: it may already be up to date.</p>',
    fx1: function (g) { return 'Estimated effect: + ' + g + ' a year for you, after our fee, with the same number of nights.'; },
    fx1gap: function (p) { return 'Today: ' + p + '% below your neighbours’ median.'; },
    fx2: function (p) { return 'Today: only on ' + p + '.'; },
    fx3: function (a, b) { return 'Today: ' + a + ' free nights over the next 30 days (your neighbours: ' + b + ').'; },
    m: {
      count: function (n) { return n + ' comparable listings checked (same area, same number of bedrooms).'; },
      date: function (d) { return 'Data read on ' + d + '.'; },
      prices: function (l) { return 'Your price as seen: ' + l + '.'; },
      seasons: 'UNAYA seasons: low, mid, high, peak, Christmas and New Year.',
      est: 'The one-year estimate keeps the same number of nights in both columns (no occupancy gain counted); the UNAYA column uses the price that rents, based on our real sales.',
      conf: function (c) { return 'Reliability of the market estimate: ' + c + '.'; },
      confW: { low: 'low (few listings)', medium: 'medium', high: 'good' },
      cal: function (d) { return 'Calendars read' + (d ? ' on ' + d : '') + ' on the public listings.'; },
      pub: 'Public information only: no private data, anonymous neighbours, position rounded to about 1 km.',
      est2: 'What is estimated: the price that rents, nights per month, the one-year estimate. What is read: your prices, your neighbours’, the calendars, the rating.'
    }
  };
  var SEASON_ORDER = ['low', 'mid', 'high', 'very_high', 'christmas'];
  var num = function (v) { if (v === null || v === undefined || v === '' || typeof v === 'boolean') return NaN; v = Number(v); return isFinite(v) ? v : NaN; };
  var pick = function (o) { if (!o || typeof o !== 'object') return undefined; for (var i = 1; i < arguments.length; i++) { var v = o[arguments[i]]; if (v !== undefined && v !== null && v !== '') return v; } return undefined; };
  var arr = function (x) { return Array.isArray(x) ? x : []; };
  var grp = function (n) { return Math.round(n).toLocaleString(fr ? 'fr-FR' : 'en-US').replace(/\u202f|\u00a0/g, fr ? '\u00a0' : ','); };
  var idr = function (n) { return 'IDR\u00a0' + grp(n); };
  var mio = function (n) { var m = n / 1e6, s = (Math.abs(m) >= 100 ? Math.round(m) : Math.round(m * 10) / 10).toLocaleString(fr ? 'fr-FR' : 'en-US'); return fr ? s + '\u00a0M\u00a0IDR' : 'IDR\u00a0' + s + 'M'; };
  var mshort = function (n) { var m = n / 1e6, s = (Math.abs(m) >= 10 ? Math.round(m) : Math.round(m * 10) / 10).toLocaleString(fr ? 'fr-FR' : 'en-US'); return s + (fr ? '\u00a0M' : 'M'); };
  var dec = function (v) { return fr ? String(v).replace('.', ',') : String(v); };
  var pct = function (v) { return Math.round(v * 1000) / 10; };
  var P = function (v) { return dec(pct(v)) + (fr ? '\u00a0%' : '%'); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var dmy = function (s) { s = String(s || ''); var m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[3] + '/' + m[2] + '/' + m[1] : s; };
  var platName = function (x) { if (typeof x !== 'string') return x; var l = x.toLowerCase(); return l === 'airbnb' ? 'Airbnb' : /booking/.test(l) ? 'Booking.com' : l === 'vrbo' ? 'Vrbo' : x; };
  var show = function (k) { ['load', 'none', 'ok'].forEach(function (x) { $(x).hidden = x !== k; }); };
  var none = function () { show('none'); document.title = $('none').querySelector('h1').textContent + ' — Unaya Bali'; };
  var bool = function (v) { if (v === true || v === false) return v; if (v === 1 || v === 'yes' || v === 'true') return true; if (v === 0 || v === 'no' || v === 'false') return false; return undefined; };

  var tok = (new URLSearchParams(location.search).get('t') || '').trim();
  // le jeton suit le lien FR / EN
  if (tok) document.querySelectorAll('a[hreflang]').forEach(function (a) { a.href = a.href.split('?')[0] + '?t=' + encodeURIComponent(tok); });
  var isDemo = /^(demo|exemple|example)$/i.test(tok);
  if (!isDemo && !/^[A-Za-z0-9_-]{6,128}$/.test(tok)) return none();

  // Exemple (?t=demo) : chiffres fictifs, au format de l'ERP, avec tous les blocs pour montrer la page entière.
  function demo() {
    var col = function (g, c) { var f = Math.round(g * 0.15), x = Math.round(g * 0.1 / 1.1), n = g - f - x, k = c ? Math.round(n * 0.18) : 0; return { gross: g, platform_fees: f, pbjt: x, net_payout: n, unaya_commission: k, owner: n - k }; };
    var MN = [14, 11, 13, 14, 15, 17, 22, 23, 18, 14, 13, 6], PT = 2000000, PU = 2700000, months = [];
    var t0 = new Date(), y = t0.getFullYear(), mo = t0.getMonth() + 1;
    MN.forEach(function (n, i) { var mm = (mo + i) % 12, yy = y + Math.floor((mo + i) / 12); var a = col(n * PT, false), b = col(n * PU, true);
      months.push({ month: yy + '-' + (mm + 1 < 10 ? '0' : '') + (mm + 1), today: { nights: n, avg_idr: PT, gross: a.gross, owner: a.owner }, unaya: { nights: n, avg_idr: PU, gross: b.gross, owner: b.owner } }); });
    var nt = MN.reduce(function (s, n) { return s + n; }, 0), ta = col(nt * PT, false), ua = col(nt * PU, true);
    var days = []; for (var i = 0; i < 30; i++) { var dd = new Date(t0.getTime() + i * 864e5); days.push({ date: dd.toISOString().slice(0, 10), taken: [0, 1, 2, 3, 9, 10, 11, 12, 13, 20, 21, 27, 28, 29].indexOf(i) >= 0 }); }
    return { demo: true, villa: fr ? 'Villa Exemple' : 'Example Villa', sector: 'Tanah Lot / Nyanyi / Kedungu', bedrooms: 3, rating: 4.9, reviews: 63, photo_url: null,
      prices: [{ season: 'low', price_idr: 2000000, read_on: '2026-12-12' }, { season: 'high', price_idr: 2000000, read_on: '2026-12-12' }],
      market: { median_night_idr: 2600000, season: 'low', listings_compared: 12, gap_pct: -23, price_that_rents_idr: { low: 2300000, mid: 2500000, high: 2800000, very_high: 3100000, christmas: 3600000 }, confidence: 'medium' },
      estimate: { today: ta, unaya: ua, money_left: Math.max(0, ua.owner - ta.owner), nights: nt, avg_today: PT, avg_unaya: PU, platform_fee_pct: 15, pbjt_pct: 10, pbjt_included: true, commission_pct: 18 },
      activity_code: { kbli: ['55193'], shown: 'Old villa code (55193)' },
      neighbours: [
        { bedrooms: 3, distance_m: 400, platform: 'Airbnb', price_idr: 2450000, rating: 4.8, reviews: 41, pool: true, taken_30: 19 },
        { bedrooms: 3, distance_m: 600, platform: 'Booking.com', price_idr: 2600000, rating: 4.7, reviews: 88, pool: true, taken_30: 22 },
        { bedrooms: 3, distance_m: 900, platform: 'Airbnb', price_idr: 2750000, rating: 4.9, reviews: 25, pool: true, taken_30: 17 },
        { bedrooms: 3, distance_m: 1200, platform: 'Airbnb', price_idr: 3100000, rating: 4.95, reviews: 120, pool: true, taken_30: 24 },
        { bedrooms: 3, distance_m: 1500, platform: 'Booking.com', price_idr: 2300000, rating: 4.6, reviews: 34, pool: true, taken_30: 15 }],
      seasons: [
        { season: 'low', villa_idr: 2000000, median_idr: 2600000, rents_idr: 2300000, listings: 12 },
        { season: 'mid', median_idr: 2800000, rents_idr: 2500000, listings: 10 },
        { season: 'high', villa_idr: 2000000, median_idr: 3200000, rents_idr: 2800000, listings: 11 },
        { season: 'very_high', median_idr: 3500000, rents_idr: 3100000, listings: 8 },
        { season: 'christmas', median_idr: 4100000, rents_idr: 3600000, listings: 9 }],
      calendar: { villa: { taken_30: 14, taken_60: 22, taken_90: 30 }, neighbours_median: { taken_30: 19, taken_60: 33, taken_90: 45 }, read_on: '2026-12-16', next_30: days },
      monthly: months,
      listing_check: { platforms: ['Airbnb'], price_varies: false, min_stay: 3, photos: 14, zone_villa_ok: true, zone: 'Pariwisata' },
      position_approx: { lat: -8.62, lng: 115.09 },
      case: { villa: 'YUGA Bali', area: 'Canggu', period: fr ? 'octobre – novembre 2026' : 'October – November 2026', nights: 48, occupancy: 0.79, adr: 1900000, owner: 61000000, rating: 4.9, reviews: 36, note: fr ? 'Exemple : chiffres fictifs.' : 'Example: made-up figures.' },
      updated_on: new Date().toISOString().slice(0, 10) };
  }

  var load = isDemo ? Promise.resolve(demo())
    : fetch(root.getAttribute('data-api') + encodeURIComponent(tok) + '.json', { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  load.then(function (d) { render(fromErp(d)); }).catch(function (e) { if (window.console) console.warn('diagnostic', e); none(); });

  // Format de l'ERP (/p/<jeton>.json) → format de la page.
  function fromErp(d) {
    if (!d || typeof d.villa !== 'string') return d;
    var m = d.market || {}, e = d.estimate || {}, t = e.today || {}, u = e.unaya || {};
    // dernier prix relevé par saison
    var byS = {}, best = {};
    arr(d.prices).forEach(function (x) { if (x && num(x.price_idr) > 0 && String(x.read_on || '') >= (best[x.season] || '')) { best[x.season] = String(x.read_on || ''); byS[x.season] = num(x.price_idr); } });
    var price = byS[m.season]; if (!(price > 0)) price = num(e.avg_today);
    var lastRead = Object.keys(best).map(function (k) { return best[k]; }).sort().pop() || '';
    // saisons
    var sraw = d.seasons, seasons = [];
    if (sraw && !Array.isArray(sraw) && Array.isArray(sraw.rows)) sraw = sraw.rows;
    if (sraw && !Array.isArray(sraw) && typeof sraw === 'object') sraw = Object.keys(sraw).map(function (k) { var o = sraw[k]; return (o && typeof o === 'object') ? Object.assign({ season: k }, o) : null; });
    arr(sraw).forEach(function (s) { if (!s) return; var k = pick(s, 'season', 'key', 'code');
      seasons.push({ k: k, mine: num(pick(s, 'villa_price_idr', 'villa_idr', 'villa_price_idr', 'villa', 'mine', 'price_idr', 'listing_idr')), med: num(pick(s, 'market_median_idr', 'median_idr', 'median_night_idr', 'median', 'market_idr')),
        rents: num(pick(s, 'rents_idr', 'price_that_rents_idr', 'price_that_rents', 'rents', 'unaya_idr')), n: num(pick(s, 'market_listings', 'listings', 'listings_compared', 'count', 'n', 'peers', 'estimate_listings')) }); });
    if (!seasons.length) {
      var ptr = m.price_that_rents_idr || {};
      SEASON_ORDER.forEach(function (k) { var o = { k: k, mine: byS[k] || NaN, med: k === m.season ? num(m.median_night_idr) : NaN, rents: num(ptr[k]), n: k === m.season ? num(m.listings_compared) : NaN };
        if (o.mine > 0 || o.med > 0 || o.rents > 0) seasons.push(o); });
    }
    seasons.sort(function (a, b) { return SEASON_ORDER.indexOf(a.k) - SEASON_ORDER.indexOf(b.k); });
    // voisines (anonymes)
    var nbo = d.neighbours && !Array.isArray(d.neighbours) ? d.neighbours : null, nbMed = nbo ? num(pick(nbo, 'median_idr', 'median')) : NaN;
    var nbs = arr(nbo ? pick(nbo, 'listings', 'rows') : (d.neighbours || m.neighbours)).map(function (n) { var tk30 = pick(n, 'taken_30', 'days_taken_30'); if (tk30 && typeof tk30 === 'object') tk30 = num(tk30.taken) >= 0 && num(tk30.read) > 0 ? Math.round(num(tk30.taken) * 30 / num(tk30.read)) : NaN; var pl0 = pick(n, 'platform', 'source', 'site'); return n && {
      br: num(pick(n, 'bedrooms', 'br')), dist: num(pick(n, 'distance_m', 'distance', 'dist_m')), plat: platName(pl0),
      price: num(pick(n, 'price_idr', 'night_idr', 'price_night_idr', 'price', 'median_idr')), rating: num(pick(n, 'rating')), reviews: num(pick(n, 'reviews')),
      pool: bool(pick(n, 'pool')), taken: num(tk30), label: typeof n.label === 'string' ? n.label : '' }; }).filter(function (n) { return n && n.price > 0; });
    // calendrier
    var c = d.calendar || {}, cv = pick(c, 'villa', 'mine', 'listing') || c, cn = pick(c, 'neighbours_median', 'neighbours', 'median', 'sector') || {};
    var tk = function (o, n, pre) { if (!o || typeof o !== 'object') return NaN; var ob = o[(pre || '') + n]; if (ob && typeof ob === 'object') { var a = num(ob.taken), b = num(pick(ob, 'read', 'of')); return a >= 0 ? Math.round(b > 0 && b !== n ? a * n / b : a) : NaN; } var v = num(pick(o, (pre || '') + 'taken_' + n, (pre || '') + 'days_taken_' + n, 'taken' + n, String(n))); var r = num(pick(o, 'read_' + n, 'days_read_' + n));
      if (v >= 0 && r > 0 && r !== n) v = v * n / r; return v >= 0 ? Math.round(v) : NaN; };
    var cal = { me: {}, nb: {}, read: pick(c, 'villa_read_on', 'read_on', 'as_of', 'date', 'updated_on'), days: [] };
    [30, 60, 90].forEach(function (n) { cal.me[n] = tk(c, n, 'villa_'); if (!(cal.me[n] >= 0)) cal.me[n] = tk(cv, n);
      cal.nb[n] = tk(c, n, 'neighbours_median_'); ['sector_median_', 'median_', 'neighbours_'].forEach(function (pre) { if (!(cal.nb[n] >= 0)) cal.nb[n] = tk(c, n, pre); }); if (!(cal.nb[n] >= 0)) cal.nb[n] = tk(cn, n); });
    arr(pick(c, 'next_30', 'days', 'next_days')).forEach(function (x) { if (!x) return; var st = pick(x, 'status', 'state'); var tb = bool(pick(x, 'taken', 'busy', 'booked'));
      if (tb === undefined && st) tb = /taken|booked|blocked|busy|unavail/i.test(String(st)) ? true : /free|open|avail/i.test(String(st)) ? false : undefined;
      if (tb !== undefined) cal.days.push({ d: String(pick(x, 'date', 'day') || ''), t: tb }); });
    // mois par mois
    var mon = arr(d.monthly && !Array.isArray(d.monthly) ? d.monthly.rows : d.monthly).map(function (x) { if (!x) return null; var a = x.today || {}, b = pick(x, 'unaya', 'managed') || {};
      return { m: String(pick(x, 'month', 'm', 'ym') || ''), a: num(pick(a, 'owner', 'owner_idr', 'for_owner')), b: num(pick(b, 'owner', 'owner_idr', 'for_owner')), an: num(a.nights), bn: num(b.nights) }; })
      .filter(function (x) { return x && x.a >= 0 && x.b >= 0; });
    // annonce
    var lc = d.listing_check || {}, plats = pick(lc, 'platforms', 'found_on', 'platform');
    if (Array.isArray(plats)) plats = plats.map(platName);
    if (typeof plats === 'string') plats = plats.split(/\s*[,+&\/]\s*|\s+and\s+|\s+et\s+/i);
    var op = bool(lc.one_price), pv = op === true ? false : op === false ? true : bool(pick(lc, 'price_varies', 'variable_prices', 'prices_vary', 'seasonal_prices'));
    var pm = pick(lc, 'prices', 'price_mode'); if (pv === undefined && typeof pm === 'string') pv = /var|season/i.test(pm) ? true : /single|one|same|unique/i.test(pm) ? false : undefined;
    if (pv === undefined) { var ks = Object.keys(byS); if (ks.length >= 2) { var vs = ks.map(function (k) { return byS[k]; }); pv = Math.max.apply(null, vs) > Math.min.apply(null, vs); } }
    var ac = d.activity_code || lc.activity_code || null, kb = ac ? (Array.isArray(ac.kbli) ? ac.kbli : (ac.kbli ? [ac.kbli] : [])).map(String) : null;
    if (kb && !kb.length && arr(lc.kbli).length) kb = lc.kbli.map(String);
    var zone = pick(lc, 'zoning', 'zone_villa_ok', 'villa_allowed', 'zone_ok', 'villa_planned'); if (zone && typeof zone === 'object') zone = pick(zone, 'villa_allowed', 'ok');
    var check = { plats: arr(plats).map(String).filter(Boolean), vary: pv, min: num(pick(lc, 'min_stay_nights', 'min_stay', 'min_nights', 'minimum_stay')), photos: num(pick(lc, 'photos', 'photo_count', 'nb_photos')),
      kbli: kb, zone: bool(zone), zname: typeof pick(lc, 'zone', 'zone_name') === 'string' ? pick(lc, 'zone', 'zone_name') : '', zcol: lc.zoning && typeof lc.zoning === 'object' ? String(pick(lc.zoning, 'meaning') || '') : '', read: pick(lc, 'read_on', 'as_of') || lastRead };
    // position (arrondie)
    var pa = d.position_approx || {}, ce = pick(pa, 'sector_centre', 'sector_center', 'center', 'centre') || {};
    var pos = { lat: num(pick(pa, 'lat', 'latitude')), lng: num(pick(pa, 'lng', 'lon', 'longitude')) };
    if (!(isFinite(pos.lat) && isFinite(pos.lng))) pos = { lat: num(pick(ce, 'lat', 'latitude')), lng: num(pick(ce, 'lng', 'lon', 'longitude')) };
    var cases = Array.isArray(d.cases) && d.cases.length ? d.cases : Array.isArray(d.case) ? d.case : (d.case ? [d.case] : []);
    return { demo: !!d.demo, updated: d.updated_on,
      villa: { name: d.villa, area: d.sector, bedrooms: d.bedrooms, rating: d.rating, reviews: d.reviews, photo: d.photo_url },
      market: { price: price, median: m.median_night_idr, season: T.seasonsL[m.season] || m.season, count: m.listings_compared, as_of: dmy((nbo && nbo.as_of) || d.updated_on), gap_pct: m.gap_pct, nbMed: nbMed, confidence: m.confidence, neighbours: nbs },
      byS: byS, seasons: seasons, cal: cal, monthly: mon, check: check, pos: pos, cases: cases,
      estimate: { today: { nights: e.nights, price: e.avg_today }, unaya: { nights: e.nights, price: e.avg_unaya },
        platform_fee: num(e.platform_fee_pct) / 100, pbjt: num(e.pbjt_pct) / 100, commission: num(e.commission_pct) / 100,
        pbjt_included: e.pbjt_included !== false, erp: { today: t, unaya: u, money_left: e.money_left } } };
  }

  // ---------- petits outils SVG ----------
  function svg(w, h) { var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 ' + w + ' ' + h); s.setAttribute('width', '100%'); s.setAttribute('role', 'img'); s.style.display = 'block'; s.style.overflow = 'visible'; return s; }
  function el(s, tag, at, txt) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; s.appendChild(e); return e; }
  function txt(s, x, y, t, o) { o = o || {}; return el(s, 'text', { x: x, y: y, 'font-family': 'Jost, sans-serif', 'font-size': o.size || 13, fill: o.fill || C.ink, 'text-anchor': o.anchor || 'start', 'font-weight': o.weight || 400 }, t); }
  function width(box) { return Math.max(300, Math.min(1016, box.clientWidth || (root.clientWidth - 40) || 340)); }
  function legend(box, items) { box.innerHTML = items.map(function (i) { return '<span><i style="background:' + i[1] + '"></i>' + esc(i[0]) + '</span>'; }).join(''); }
  var redraw = [];
  var lastW = 0; window.addEventListener('resize', function () { var w = root.clientWidth; if (Math.abs(w - lastW) < 40) return; lastW = w; redraw.forEach(function (f) { f(); }); });

  // barres horizontales (voisines)
  function hbars(box, rows, median) {
    var W = width(box), valW = W < 480 ? 92 : 120, rowH = 44, H = rows.length * rowH + 22, s = svg(W, H), bw = W - valW - 6;
    var mx = Math.max.apply(null, rows.map(function (r) { return r.p; }).concat(median > 0 ? [median] : [])) * 1.04;
    rows.forEach(function (r, i) { var y = i * rowH;
      txt(s, 0, y + 14, r.l, { size: 13, fill: r.me ? C.cui : C.ink, weight: r.me ? 500 : 400 });
      el(s, 'rect', { x: 0, y: y + 20, width: bw, height: 12, rx: 6, fill: '#F1E9E3' });
      el(s, 'rect', { x: 0, y: y + 20, width: Math.max(6, r.p / mx * bw), height: 12, rx: 6, fill: r.me ? C.cui : C.gris });
      txt(s, W, y + 31, mio(r.p), { size: 14, anchor: 'end', weight: r.me ? 500 : 400, fill: r.me ? C.cui : C.ink }); });
    if (median > 0) { var x = median / mx * bw; el(s, 'line', { x1: x, x2: x, y1: 16, y2: H - 18, stroke: C.aub, 'stroke-width': 2, 'stroke-dasharray': '4 4' }); txt(s, Math.min(Math.max(x, 40), bw - 40), H - 2, T.med + ' ' + mshort(median), { size: 12.5, anchor: 'middle', fill: C.aub, weight: 500 }); }
    box.innerHTML = ''; box.appendChild(s);
  }
  // colonnes groupées
  function cols(box, groups, series, opts) {
    opts = opts || {}; var W = width(box), H = opts.h || (W < 480 ? 240 : 300), padL = 40, padB = 26, padT = 18, s = svg(W, H);
    var mx = 0; groups.forEach(function (g) { g.v.forEach(function (v) { if (v > mx) mx = v; }); }); if (!(mx > 0)) return;
    var step = niceStep(mx), top = Math.ceil(mx / step) * step, ch = H - padB - padT, gw = (W - padL) / groups.length;
    for (var y = 0; y <= top + 1; y += step) { var yy = padT + ch - y / top * ch; el(s, 'line', { x1: padL, x2: W, y1: yy, y2: yy, stroke: C.line, 'stroke-width': 1 }); txt(s, padL - 6, yy + 4, mshort(y).replace(/\u00a0?M$/, '') , { size: 11, anchor: 'end', fill: C.mute }); }
    txt(s, 0, 10, opts.unit || 'M IDR', { size: 11, fill: C.mute });
    var nS = series.length, inner = Math.min(gw * 0.78, nS * 26), bw = inner / nS;
    groups.forEach(function (g, i) { var x0 = padL + i * gw + (gw - inner) / 2;
      g.v.forEach(function (v, j) { if (!(v > 0)) return; var h = v / top * ch; var r = el(s, 'rect', { x: x0 + j * bw + 1, y: padT + ch - h, width: Math.max(2, bw - 2), height: h, rx: 2, fill: series[j] });
        el(r, 'title', {}, g.l + ' · ' + mio(v)); });
      txt(s, padL + i * gw + gw / 2, H - 8, g.l, { size: W < 480 && groups.length > 8 ? 10.5 : 12, anchor: 'middle', fill: C.ink }); });
    box.innerHTML = ''; box.appendChild(s);
  }
  function niceStep(mx) { var raw = mx / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
  // cascade horizontale : revenus → plateformes → PBJT → UNAYA → pour vous
  function fall(box, c, withCom) {
    var W = width(box), rows = [[T.gross, 0, c.G, C.aub, mio(c.G)], [T.fee, c.G - c.F, c.G, C.gris, '− ' + mio(c.F)], [T.tax, c.G - c.F - c.X, c.G - c.F, C.gris, '− ' + mio(c.X)]];
    if (withCom) rows.push([T.com, c.net, c.net + c.C, C.rose, '− ' + mio(c.C)]);
    rows.push([T.you, 0, c.net, C.cui, mio(c.net)]);
    var labW = W < 420 ? 86 : 104, valW = W < 420 ? 92 : 110, bw = W - labW - valW - 8, rowH = 30, s = svg(W, rows.length * rowH);
    rows.forEach(function (r, i) { var y = i * rowH, x1 = labW + r[1] / c.G * bw, x2 = labW + r[2] / c.G * bw;
      txt(s, 0, y + 19, r[0], { size: 13, weight: i === rows.length - 1 ? 500 : 400 });
      el(s, 'rect', { x: x1, y: y + 6, width: Math.max(2, x2 - x1), height: 18, rx: 2, fill: r[3] });
      if (i > 0 && i < rows.length - 1) el(s, 'line', { x1: x1, x2: x1, y1: y + 24, y2: y + 36, stroke: C.mute, 'stroke-width': 1, 'stroke-dasharray': '2 2' });
      txt(s, W, y + 19, r[4], { size: 13, anchor: 'end', weight: i === rows.length - 1 ? 500 : 400, fill: i === rows.length - 1 ? C.cui : C.ink }); });
    box.innerHTML = ''; box.appendChild(s);
  }
  // carte du secteur (tuiles OpenStreetMap), cercle flou d'environ 1 km, jamais de point exact
  function map(box, lat, lng, label) {
    var W = box.clientWidth || 340, H = box.clientHeight || 300, z = 14, n = Math.pow(2, z);
    var wx = (lng + 180) / 360 * 256 * n, sl = Math.sin(lat * Math.PI / 180), wy = (0.5 - Math.log((1 + sl) / (1 - sl)) / (4 * Math.PI)) * 256 * n;
    var ox = wx - W / 2, oy = wy - H / 2, html = '';
    for (var tx = Math.floor(ox / 256); tx <= Math.floor((ox + W) / 256); tx++) for (var ty = Math.floor(oy / 256); ty <= Math.floor((oy + H) / 256); ty++) {
      // tuiles OpenStreetMap : leur règle d'usage demande l'origine du site (pas l'adresse complète, qui contient le jeton)
      html += '<img alt="" loading="lazy" referrerpolicy="origin" src="https://tile.openstreetmap.org/' + z + '/' + tx + '/' + ty + '.png" style="left:' + Math.round(tx * 256 - ox) + 'px;top:' + Math.round(ty * 256 - oy) + 'px">';
    }
    var r = 1000 / (156543.03 * Math.cos(lat * Math.PI / 180) / n);
    html += '<span class="dg-map__zone" style="width:' + Math.round(r * 2) + 'px;height:' + Math.round(r * 2) + 'px"></span>';
    if (label) html += '<span class="dg-map__lab">' + esc(label) + '</span>';
    box.innerHTML = html;
  }

  function render(d) {
    var v = d && d.villa || {}, m = d && d.market || {}, e = d && d.estimate || {};
    var t0 = e.today || {}, u0 = e.unaya || {};
    var N0 = num(t0.nights), P0 = num(t0.price), NU = num(u0.nights), PU = num(u0.price);
    if (!v.name || !(N0 > 0 && P0 > 0 && NU > 0 && PU > 0)) return none();
    var fee = num(e.platform_fee); if (!(fee >= 0 && fee < 0.5)) fee = 0.15;
    var tax = num(e.pbjt); if (!(tax >= 0 && tax < 0.5)) tax = 0.10;
    var com = num(e.commission); if (!(com > 0 && com < 0.5)) com = 0.18;
    var rN = NU / N0, rP = PU / P0, incl = e.pbjt_included !== false, erp = e.erp || null, touched = false;
    var name = String(v.name);
    document.title = (fr ? 'Diagnostic : ' : 'Check-up: ') + name + ' — Unaya Bali';
    show('ok'); // d'abord afficher, pour que les graphiques connaissent leur largeur
    $('demo').hidden = !d.demo;
    $('name').textContent = name;
    if (d.updated) $('date').textContent = T.date(dmy(d.updated));
    var meta = [];
    if (v.area) meta.push(String(v.area));
    if (num(v.bedrooms) > 0) meta.push(v.bedrooms + ' ' + (v.bedrooms == 1 ? T.br1L : T.brL));
    if (num(v.rating) > 0) meta.push('★ ' + dec(v.rating) + (num(v.reviews) > 0 ? ' (' + v.reviews + ' ' + T.rev + ')' : ''));
    $('meta').textContent = meta.join(' · ');
    if (v.photo && /^(https:\/\/|\/assets\/)/.test(v.photo)) { var im = $('photo'); im.alt = name; im.src = v.photo; im.hidden = false; im.onerror = function () { im.hidden = true; }; }
    $('fvilla').value = name; $('ftoken').value = d.demo ? 'demo' : tok;
    $('wa').href = $('wa2').href = 'https://wa.me/6285190211324?text=' + encodeURIComponent(T.wa(name));
    var mp = num(m.price), md = num(m.median), gap = NaN;
    if (m.gap_pct != null && isFinite(num(m.gap_pct))) gap = -num(m.gap_pct); // même % que l'ERP (positif = sous la médiane)
    else if (mp > 0 && md > 0) gap = Math.round((1 - mp / md) * 100);
    var gs = function (x) { return dec(Math.abs(x)); };
    var cal = d.cal || { me: {}, nb: {}, days: [] }, ck = d.check || {};

    // 4) prix face aux voisines
    var nbs = arr(m.neighbours);
    var nbRows = function () {
      var rows = nbs.slice(0, 12).map(function (n, i) {
        var l = n.label || [T.villa + (n.br > 0 ? ' ' + n.br + ' ' + T.br : ''), n.dist >= 0 ? (n.dist >= 1000 ? dec(Math.round(n.dist / 100) / 10) + ' km' : Math.round(n.dist / 100) * 100 + ' m') : '', n.plat || ''].filter(Boolean).join(' · ');
        return { l: l || (T.villa + ' ' + (i + 1)), p: n.price }; });
      if (mp > 0) rows.push({ l: T.me, p: mp, me: true });
      rows.sort(function (a, b) { return a.p - b.p; }); return rows; };
    if (nbs.length || (mp > 0 && md > 0)) {
      var drawNb = function () { var rows = nbRows(); if (!nbs.length && md > 0) rows.push({ l: T.medL, p: md }); hbars($('nbchart'), rows, nbs.length ? (m.nbMed > 0 ? m.nbMed : md) : NaN); };
      $('s-nb').hidden = false; drawNb(); redraw.push(drawNb);
      if (isFinite(gap) && gap !== 0) { $('gap').textContent = gap > 0 ? T.below(gs(gap)) : T.above(gs(gap)); $('gap').hidden = false; }
      $('mktnote').textContent = T.mnote(num(m.count) > 0 ? m.count : (nbs.length || 0), m.as_of ? String(m.as_of) : '', m.season ? String(m.season) : '');
    }

    // 5) prix par saison
    var ss = arr(d.seasons).filter(function (s) { return s.mine > 0 || s.med > 0 || s.rents > 0; });
    if (ss.length >= 2 && ss.some(function (s) { return s.med > 0 || s.rents > 0; })) {
      var hasM = ss.some(function (s) { return s.mine > 0; }), hasD = ss.some(function (s) { return s.med > 0; }), hasR = ss.some(function (s) { return s.rents > 0; });
      var series = [], lg = [];
      if (hasM) { series.push(C.cui); lg.push([T.lgMine, C.cui]); } if (hasD) { series.push(C.gris); lg.push([T.lgMed, C.gris]); } if (hasR) { series.push(C.aub); lg.push([T.lgRents, C.aub]); }
      legend($('selegend'), lg);
      var drawSe = function () { cols($('sechart'), ss.map(function (s) { var vv = []; if (hasM) vv.push(s.mine); if (hasD) vv.push(s.med); if (hasR) vv.push(s.rents); return { l: T.seasons[s.k] || s.k, v: vv }; }), series); };
      $('s-seasons').hidden = false; drawSe(); redraw.push(drawSe);
      var worst = null; ss.forEach(function (s) { var ref = s.rents > 0 ? s.rents : s.med; if (s.mine > 0 && ref > s.mine && (!worst || ref - s.mine > worst.d)) worst = { k: s.k, d: ref - s.mine }; });
      if (worst) { $('setake').textContent = T.seTake(T.seasonsL[worst.k] || worst.k, mio(worst.d)); $('setake').hidden = false; }
      else if (hasM) { $('setake').textContent = T.seOk; $('setake').hidden = false; }
      $('senote').textContent = T.seNote(Math.max.apply(null, ss.map(function (s) { return s.n > 0 ? s.n : 0; })) || 0);
    }

    // 6) calendrier
    var calN = [30, 60, 90].filter(function (n) { return cal.me[n] >= 0; });
    if (calN.length || cal.days.length) {
      $('s-cal').hidden = false;
      if (calN.length) {
        var drawCal = function () {
          var box = $('calchart'), W = width(box), hasNb = calN.some(function (n) { return cal.nb[n] >= 0; }), rowH = hasNb ? 74 : 50, s = svg(W, calN.length * rowH + 20), bw = W - 70;
          calN.forEach(function (n, i) { var y = i * rowH; txt(s, 0, y + 14, T.calD(n), { size: 13, weight: 500 });
            [[T.calYou, cal.me[n], C.cui], hasNb ? [T.calNb, cal.nb[n], C.gris] : null].forEach(function (r, j) { if (!r || !(r[1] >= 0)) return; var yy = y + 22 + j * 24;
              el(s, 'rect', { x: 0, y: yy, width: bw, height: 14, rx: 3, fill: '#F1E9E3' }); el(s, 'rect', { x: 0, y: yy, width: Math.max(3, r[1] / n * bw), height: 14, rx: 3, fill: r[2] });
              txt(s, W, yy + 12, r[1] + ' / ' + n, { size: 13, anchor: 'end', fill: j ? C.ink : C.cui, weight: j ? 400 : 500 }); }); });
          var ly = calN.length * rowH + 12; el(s, 'rect', { x: 0, y: ly - 9, width: 10, height: 10, fill: C.cui }); txt(s, 16, ly, T.calYou, { size: 12 });
          if (hasNb) { el(s, 'rect', { x: 70, y: ly - 9, width: 10, height: 10, fill: C.gris }); txt(s, 86, ly, T.calNb, { size: 12 }); }
          box.innerHTML = ''; box.appendChild(s); };
        drawCal(); redraw.push(drawCal);
      }
      if (cal.days.length) { var dh = '';
        cal.days.slice(0, 30).forEach(function (x) { var dt = x.d.match(/^(\d{4})-(\d{2})-(\d{2})/); dh += '<span class="' + (x.t ? 'on' : '') + '" title="' + esc(dmy(x.d)) + ' · ' + (x.t ? T.taken : T.free) + '">' + (dt ? Number(dt[3]) : '') + '</span>'; });
        $('days').innerHTML = dh + '<p class="dg-days__lg"><span class="on"></span>' + T.taken + '<span></span>' + T.free + '</p>'; $('days').hidden = false; }
      if (cal.me[30] >= 0 && cal.nb[30] >= 0) { $('caltake').textContent = T.calTake(cal.me[30], cal.nb[30]); $('caltake').hidden = false; }
      $('calnote').textContent = T.calNote(cal.read ? dmy(cal.read) : '');
    }

    // 7) carte du secteur
    var pos = d.pos || {};
    if (isFinite(pos.lat) && isFinite(pos.lng) && Math.abs(pos.lat) <= 85) {
      var lat = Math.round(pos.lat * 100) / 100, lng = Math.round(pos.lng * 100) / 100; // jamais plus précis qu'environ 1 km
      $('s-map').hidden = false; var drawMap = function () { map($('map'), lat, lng, v.area ? String(v.area) : ''); }; drawMap(); redraw.push(drawMap);
    }

    // 8) mois par mois
    var mon = arr(d.monthly);
    if (mon.length >= 6) {
      legend($('molegend'), [[T.moToday, C.gris], [T.moUnaya, C.aub]]);
      var mlab = function (s, short) { var x = s.match(/^(\d{4})-(\d{2})/); if (!x) return s; var dt = new Date(Number(x[1]), Number(x[2]) - 1, 15); var l = dt.toLocaleDateString(fr ? 'fr-FR' : 'en-US', { month: 'short' }).replace('.', ''); return short ? l.charAt(0).toUpperCase() : l; };
      var drawMo = function () { var W = width($('mochart')); cols($('mochart'), mon.slice(0, 12).map(function (x) { return { l: mlab(x.m, W < 560), v: [x.a, x.b] }; }), [C.gris, C.aub]); };
      $('s-month').hidden = false; drawMo(); redraw.push(drawMo);
      var sa = mon.slice(0, 12).reduce(function (s, x) { return s + x.a; }, 0), sb = mon.slice(0, 12).reduce(function (s, x) { return s + x.b; }, 0);
      $('motake').textContent = T.moTake(mio(sa), mio(sb)); $('motake').hidden = false;
    }

    // 9) estimation sur un an (curseurs = vos chiffres d'aujourd'hui ; colonne UNAYA = mêmes écarts que l'estimation de l'ERP)
    var sn = $('n'), sp = $('p');
    var pmin = Math.max(100000, Math.floor(Math.min(P0, PU) * 0.4 / 50000) * 50000), pmax = Math.ceil(Math.max(P0, PU) * 2 / 50000) * 50000;
    sp.min = pmin; sp.max = pmax; sp.value = P0; sn.value = Math.min(330, Math.max(30, N0));
    $('hyp').textContent = T.hyp(P(fee), P(tax), P(com), T.dn(Math.round((rN - 1) * 100)), T.dp(Math.round((rP - 1) * 100)));
    function col(n, p, withCom, G0) {
      var G = G0 > 0 ? G0 : n * p, F = G * fee, X = incl ? G * tax / (1 + tax) : G * tax, base = G - F - X, Cm = withCom ? base * com : 0;
      return { n: n, p: p, G: G, F: F, X: X, C: Cm, net: base - Cm };
    }
    function html(c, withCom) {
      var r = function (l, val, cls) { return '<div class="dg-row' + (cls ? ' ' + cls : '') + '"><span>' + l + '</span><span>' + val + '</span></div>'; };
      return r(grp(c.n) + ' ' + T.nights + ' × ' + mio(c.p), '') +
        r(T.gross, mio(c.G)) + r(T.fee + ' ' + P(fee), '− ' + mio(c.F)) + r(T.tax + ' ' + P(tax), '− ' + mio(c.X)) +
        r(T.com + ' ' + P(com), withCom ? '− ' + mio(c.C) : '—') + r(T.you, mio(c.net), 'dg-row--tot');
    }
    var cur = null, firstGain = NaN;
    function update() {
      var n = touched ? Number(sn.value) : N0, p = touched ? Number(sp.value) : P0, a, b;
      if (!touched && erp && num(erp.today && erp.today.gross) > 0 && num(erp.unaya && erp.unaya.gross) > 0) {
        a = col(N0, P0, false, num(erp.today.gross)); b = col(NU, PU, true, num(erp.unaya.gross));
        if (num(erp.today.owner) >= 0) a.net = num(erp.today.owner);
        if (num(erp.unaya.owner) >= 0) b.net = num(erp.unaya.owner);
        ['platform_fees', 'pbjt', 'unaya_commission'].forEach(function (k, i) { var key = ['F', 'X', 'C'][i]; if (num(erp.today[k]) >= 0 && key !== 'C') a[key] = num(erp.today[k]); if (num(erp.unaya[k]) >= 0) b[key] = num(erp.unaya[k]); });
      } else if (!touched) { a = col(N0, P0, false); b = col(NU, PU, true); }
      else { a = col(n, p, false); b = col(Math.min(330, Math.round(n * rN)), Math.round(p * rP / 10000) * 10000, true); }
      $('nout').textContent = grp(n) + ' ' + T.nights; $('pout').textContent = idr(p);
      $('today').innerHTML = html(a, false); $('unaya').innerHTML = html(b, true);
      var gain = (!touched && erp && num(erp.money_left) >= 0) ? num(erp.money_left) : b.net - a.net;
      if (!touched) firstGain = gain;
      $('gain').textContent = gain > 0 ? '+ ' + mio(gain) : T.gainNeg;
      cur = [a, b]; drawFall();
    }
    function drawFall() { if (!cur) return; if (cur[0].G > 0) fall($('fall0'), cur[0], false); if (cur[1].G > 0) fall($('fall1'), cur[1], true); }
    redraw.push(drawFall);
    var go = function () { touched = true; update(); };
    sn.addEventListener('input', go); sp.addEventListener('input', go);
    update();

    // 2) résumé en 4 chiffres
    var tiles = [];
    if (isFinite(gap)) tiles.push([gap === 0 ? '0' : (gap > 0 ? '−' : '+') + gs(gap) + (fr ? '\u00a0%' : '%'), T.tPrice, gap > 0 ? T.tPriceUnder : gap < 0 ? T.tPriceOver : T.tPriceEq]);
    if (cal.me[30] >= 0) tiles.push([cal.me[30] + ' / 30', T.tNights, cal.nb[30] >= 0 ? T.tNightsSub(cal.nb[30] + ' / 30') : '']);
    if (firstGain > 0) tiles.push(['+ ' + mio(firstGain), T.tGain, '']);
    if (num(v.rating) > 0) tiles.push(['★ ' + dec(v.rating), T.tRating, num(v.reviews) > 0 ? v.reviews + ' ' + T.rev : '']);
    if (tiles.length >= 2) { $('tiles').innerHTML = tiles.map(function (x) { return '<div class="dg-tile"><strong>' + esc(x[0]) + '</strong><span>' + esc(x[1]) + '</span>' + (x[2] ? '<small>' + esc(x[2]) + '</small>' : '') + '</div>'; }).join(''); $('s-tiles').hidden = false; }

    // 3) l'annonce vue par un voyageur
    var li = [], add = function (c, t) { li.push('<li class="dg-ck--' + c + '"><i aria-hidden="true"></i><span>' + esc(t) + '</span></li>'); };
    var pl = ck.plats || [];
    if (pl.length) { var low = pl.join(' ').toLowerCase(); if (/airbnb/.test(low) && /booking/.test(low)) add('g', T.ck.both); else add('o', T.ck.one(pl.join(', '))); }
    if (ck.vary === true) add('g', T.ck.vary); else if (ck.vary === false) add('r', T.ck.single);
    if (ck.min > 0) add(ck.min <= 2 ? 'g' : ck.min <= 4 ? 'o' : 'r', T.ck.min(ck.min));
    if (ck.photos > 0) add(ck.photos >= 20 ? 'g' : 'o', T.ck.photos(ck.photos));
    var kb = ck.kbli;
    if (kb) { if (kb.indexOf('55203') >= 0) add('g', T.ck.c55203); else if (kb.indexOf('55193') >= 0) add('o', T.ck.c55193); else if (!kb.length) add('r', T.ck.cNone); else add('o', T.ck.cOther(kb.join(', '))); }
    if (ck.zone === true) add('g', T.ck.zoneOk(ck.zname)); else if (ck.zone === false) add('o', T.ck.zoneNo(ck.zname));
    if (li.length >= 2) { $('check').innerHTML = li.join(''); $('checknote').textContent = T.ck.note(ck.read ? dmy(ck.read) : ''); $('s-check').hidden = false; }

    // 10) code d'activité (seulement si 55193 ou aucun code)
    if (kb && kb.indexOf('55203') < 0 && (kb.indexOf('55193') >= 0 || !kb.length)) { $('code').innerHTML = (kb.length ? T.code55193 : T.codeNone) + T.codeEnd; $('s-code').hidden = false; }

    // 11) ce qu'on changerait en premier : l'effet chiffré seulement quand les données le donnent
    var fx = function (k, t) { if (t) { $(k).textContent = t; $(k).hidden = false; } };
    fx('fx1', firstGain > 0 ? T.fx1(mio(firstGain)) : (isFinite(gap) && gap > 0 ? T.fx1gap(gs(gap)) : ''));
    if (pl.length && !(/airbnb/i.test(pl.join(' ')) && /booking/i.test(pl.join(' ')))) fx('fx2', T.fx2(pl.join(', ')));
    if (cal.me[30] >= 0 && cal.nb[30] >= 0) fx('fx3', T.fx3(30 - cal.me[30], 30 - cal.nb[30]));

    // période « 2026-10 → 2026-11 » → « oct. 2026 – nov. 2026 » ; note de l'ERP (en anglais, technique) → phrase courte dans la langue de la page
    var period = function (p) { return p.replace(/(\d{4})-(\d{2})/g, function (_, y, mm) { return new Date(Number(y), Number(mm) - 1, 15).toLocaleDateString(fr ? 'fr-FR' : 'en-US', { month: 'long', year: 'numeric' }); }).replace(/\s*(→|->)\s*/, ' – '); };
    var vname = function (v) { v = String(v); return /^yuga\b/i.test(v) ? 'YUGA Bali' : /^suma\b/i.test(v) ? 'SUMA Bali' : v; }; // noms officiels sur le site
    var cnote = function (c) { var n = String(c.note || ''); if (/by the room/i.test(n)) return fr ? 'Cette villa se loue aussi chambre par chambre : les nuits et le prix moyen sont comptés par chambre.' : 'This villa is also rented by the room: nights and average price are counted per room.'; return d.demo ? n : ''; };
    // 12) cas réels UNAYA (seulement si l'ERP les fournit)
    var ch = '';
    arr(d.cases).forEach(function (c) { if (!c || !c.villa) return; var st = [];
      if (num(c.nights) > 0) st.push([grp(c.nights), T.cN]);
      if (num(c.occupancy) > 0) st.push([Math.round(c.occupancy <= 1 ? c.occupancy * 100 : c.occupancy) + (fr ? '\u00a0%' : '%'), T.cO]);
      if (num(c.adr) > 0) st.push([mio(c.adr), T.cA]);
      if (num(c.owner) > 0) st.push([mio(c.owner), T.cW]);
      if (num(c.rating) > 0) st.push(['★ ' + dec(c.rating), T.cR + (num(c.reviews) > 0 ? ' (' + c.reviews + ' ' + T.rev + ')' : '')]);
      if (!st.length) return;
      ch += '<div class="dg-casebox"><h3>' + esc(vname(c.villa) + (c.area ? ', ' + c.area : '')) + '</h3><p class="dg-sub2">' + esc(T.since(c.period ? period(String(c.period)) : '')) + '</p><div class="dg-case">' +
        st.map(function (s) { return '<div class="dg-stat"><strong>' + esc(s[0]) + '</strong><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>' + (cnote(c) ? '<p class="dg-note">' + esc(cnote(c)) + '</p>' : '') + '</div>'; });
    if (ch) { $('cases').innerHTML = ch; $('casehead').hidden = false; }

    // 16) méthode et sources
    var ml = [];
    if (num(m.count) > 0) ml.push(T.m.count(m.count));
    var pr = Object.keys(d.byS || {}).sort(function (a, b) { return SEASON_ORDER.indexOf(a) - SEASON_ORDER.indexOf(b); }).map(function (k) { return (T.seasonsL[k] || k) + ' ' + mio(d.byS[k]); });
    if (pr.length) ml.push(T.m.prices(pr.join(' · ')));
    if (d.updated) ml.push(T.m.date(dmy(d.updated)));
    if (cal.read) ml.push(T.m.cal(dmy(cal.read)));
    ml.push(T.m.seasons, T.m.est);
    if (m.confidence && T.m.confW[m.confidence]) ml.push(T.m.conf(T.m.confW[m.confidence]));
    ml.push(T.m.est2, T.m.pub);
    $('method').innerHTML = ml.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    $('pdf').addEventListener('click', function () { root.querySelectorAll('.dg-faq details').forEach(function (x) { x.open = true; }); window.print(); });
    lastW = root.clientWidth;
  }
  // impression : redessiner à la largeur A4, puis revenir
  window.addEventListener('beforeprint', function () { redraw.forEach(function (f) { f(); }); });
  window.addEventListener('afterprint', function () { redraw.forEach(function (f) { f(); }); });
})();
