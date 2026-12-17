/* Page « diagnostic » personnelle (17/12/2026).
   Lit le jeton dans l'adresse (?t=…), charge les données publiques de l'annonce depuis l'ERP
   (GET <data-api><jeton>.json) et remplit la page. Rien n'est envoyé ailleurs.
   Format attendu (v1) — voir 00_ORCHESTRE/POUR_SITE.md, consigne du 17/12/2026 :
   { villa:{name, area, bedrooms, rating, reviews, photo},
     market:{price, median, season, count, as_of, neighbours:[{label, price}]},
     estimate:{today:{nights, price}, unaya:{nights, price}, platform_fee:0.15, pbjt:0.10, commission:0.18},
     case:{villa, area, period, nights, occupancy, adr, owner, rating, reviews} (facultatif) } */
(function () {
  var root = document.getElementById('dg'); if (!root) return;
  var fr = document.documentElement.lang === 'fr';
  var $ = function (k) { return root.querySelector('[data-dg="' + k + '"]'); };
  var T = fr ? {
    nights: 'nuits', night: 'nuit', br: 'chambres', br1: 'chambre', rev: 'avis', per: '/ nuit',
    gross: 'Revenus', fee: 'Plateformes', tax: 'Taxe PBJT', com: 'UNAYA', you: 'Pour vous',
    me: 'Votre villa', med: 'Médiane du secteur', below: function (p) { return 'Vous êtes ' + p + ' % sous le prix médian du secteur.'; },
    above: function (p) { return 'Vous êtes ' + p + ' % au-dessus du prix médian du secteur.'; },
    mnote: function (n, d, s) { return 'Prix relevés' + (n ? ' sur ' + n + ' annonces' : '') + (s ? ' · ' + s : '') + (d ? ' · relevé du ' + d : '') + '.'; },
    hyp: function (f, x, c, dn, dp) { return 'Hypothèses : frais des plateformes ' + f + ', taxe PBJT ' + x + ' comprise dans le prix, commission UNAYA ' + c + ' calculée sur ce qui reste (jamais sur les revenus bruts). Gérée par UNAYA : ' + dn + ' et ' + dp + ' (prix par saison et plus de plateformes, d’après les relevés du marché). Les charges de la villa (personnel, électricité, entretien) ne sont pas comptées.'; },
    dn: function (v) { return v === 0 ? 'mêmes nuits' : (v > 0 ? '+' : '−') + Math.abs(v) + ' % de nuits'; },
    dp: function (v) { return v === 0 ? 'même prix moyen' : (v > 0 ? '+' : '−') + Math.abs(v) + ' % de prix moyen'; },
    gainNeg: 'à vérifier ensemble', perYear: ' M IDR',
    cN: 'nuits louées', cO: 'taux de remplissage', cA: 'prix moyen par nuit', cW: 'pour le propriétaire', cR: 'note des voyageurs',
    since: function (p) { return 'Chiffres réels' + (p ? ', ' + p : '') + ', lus dans notre comptabilité.'; },
    wa: function (v) { return 'Bonjour, j’ai vu le diagnostic de ' + v + ', j’aimerais en parler'; }
  } : {
    nights: 'nights', night: 'night', br: 'bedrooms', br1: 'bedroom', rev: 'reviews', per: '/ night',
    gross: 'Income', fee: 'Platforms', tax: 'PBJT tax', com: 'UNAYA fee', you: 'For you',
    me: 'Your villa', med: 'Area median', below: function (p) { return 'You are ' + p + '% below the area median price.'; },
    above: function (p) { return 'You are ' + p + '% above the area median price.'; },
    mnote: function (n, d, s) { return 'Prices seen' + (n ? ' on ' + n + ' listings' : '') + (s ? ' · ' + s : '') + (d ? ' · checked ' + d : '') + '.'; },
    hyp: function (f, x, c, dn, dp) { return 'Assumptions: platform fees ' + f + ', PBJT tax ' + x + ' included in the price, UNAYA fee ' + c + ' on what is left (never on gross income). Managed by UNAYA: ' + dn + ' and ' + dp + ' (seasonal pricing and more platforms, based on market data). Villa running costs (staff, power, upkeep) are not included.'; },
    dn: function (v) { return v === 0 ? 'same nights' : (v > 0 ? '+' : '−') + Math.abs(v) + '% nights'; },
    dp: function (v) { return v === 0 ? 'same average price' : (v > 0 ? '+' : '−') + Math.abs(v) + '% average price'; },
    gainNeg: 'to look at together', perYear: 'M',
    cN: 'nights rented', cO: 'occupancy', cA: 'average price per night', cW: 'for the owner', cR: 'guest rating',
    since: function (p) { return 'Real figures' + (p ? ', ' + p : '') + ', from our accounts.'; },
    wa: function (v) { return 'Hello, I saw the check-up for ' + v + ', I’d like to talk about it'; }
  };
  var num = function (v) { v = Number(v); return isFinite(v) ? v : NaN; };
  var grp = function (n) { return Math.round(n).toLocaleString(fr ? 'fr-FR' : 'en-US').replace(/\u202f|\u00a0/g, fr ? '\u00a0' : ','); };
  var idr = function (n) { return 'IDR\u00a0' + grp(n); };
  var mio = function (n) { var m = n / 1e6, s = (Math.abs(m) >= 100 ? Math.round(m) : Math.round(m * 10) / 10).toLocaleString(fr ? 'fr-FR' : 'en-US'); return fr ? s + '\u00a0M\u00a0IDR' : 'IDR\u00a0' + s + 'M'; };
  var pct = function (v) { return Math.round(v * 1000) / 10; };
  var P = function (v) { return String(pct(v)).replace('.', fr ? ',' : '.') + (fr ? '\u00a0%' : '%'); };
  var show = function (k) { ['load', 'none', 'ok'].forEach(function (x) { $(x).hidden = x !== k; }); };
  var none = function () { show('none'); document.title = $('none').querySelector('h1').textContent + ' — Unaya Bali'; };

  var tok = (new URLSearchParams(location.search).get('t') || '').trim();
  // le jeton suit le lien FR / EN
  if (tok) document.querySelectorAll('a[hreflang]').forEach(function (a) { a.href = a.href.split('?')[0] + '?t=' + encodeURIComponent(tok); });
  var isDemo = /^(demo|exemple|example)$/i.test(tok);
  if (!isDemo && !/^[A-Za-z0-9_-]{6,128}$/.test(tok)) return none();

  var DEMO = { demo: true,
    villa: { name: fr ? 'Villa Exemple' : 'Example Villa', area: 'Bingin', bedrooms: 3, rating: 4.9, reviews: 48 },
    market: { price: 2100000, median: 2700000, season: fr ? 'haute saison' : 'high season', count: 9, as_of: '', neighbours: [
      { label: (fr ? 'Voisine' : 'Neighbour') + ' A', price: 2500000 }, { label: (fr ? 'Voisine' : 'Neighbour') + ' B', price: 2800000 }, { label: (fr ? 'Voisine' : 'Neighbour') + ' C', price: 3100000 }] },
    estimate: { today: { nights: 170, price: 2100000 }, unaya: { nights: 200, price: 2500000 }, platform_fee: 0.15, pbjt: 0.10, commission: 0.18 } };

  var load = isDemo ? Promise.resolve(DEMO)
    : fetch(root.getAttribute('data-api') + encodeURIComponent(tok) + '.json', { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  load.then(function (d) { return render(fromErp(d)); }).catch(none);

  // Format de l'ERP (/p/<jeton>.json, app/prospects.public_data) → format de la page. L'ancien format (démo) passe tel quel.
  var SEASON = fr ? { low: 'basse saison', mid: 'moyenne saison', high: 'haute saison', very_high: 'très haute saison', christmas: 'Noël et Nouvel An' }
    : { low: 'low season', mid: 'mid season', high: 'high season', very_high: 'peak season', christmas: 'Christmas and New Year' };
  function fromErp(d) {
    if (!d || typeof d.villa !== 'string') return d;
    var m = d.market || {}, e = d.estimate || {}, t = e.today || {}, u = e.unaya || {};
    var price = NaN, best = '';
    (Array.isArray(d.prices) ? d.prices : []).forEach(function (x) {
      if (x && x.season === m.season && num(x.price_idr) > 0 && String(x.read_on || '') >= best) { best = String(x.read_on || ''); price = num(x.price_idr); }
    });
    if (!(price > 0)) price = num(e.avg_today);
    var asOf = String(d.updated_on || '').replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$3/$2/$1');
    return { demo: !!d.demo,
      villa: { name: d.villa, area: d.sector, bedrooms: d.bedrooms, rating: d.rating, reviews: d.reviews, photo: d.photo_url },
      market: { price: price, median: m.median_night_idr, season: SEASON[m.season] || m.season, count: m.listings_compared, as_of: asOf,
        gap_pct: m.gap_pct, neighbours: [] },
      estimate: { today: { nights: e.nights, price: e.avg_today }, unaya: { nights: e.nights, price: e.avg_unaya },
        platform_fee: num(e.platform_fee_pct) / 100, pbjt: num(e.pbjt_pct) / 100, commission: num(e.commission_pct) / 100,
        pbjt_included: e.pbjt_included !== false,
        // montants exacts de l'ERP pour le premier affichage (avant de bouger les curseurs)
        erp: { today: t, unaya: u, money_left: e.money_left } },
      case: d.case };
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
    $('demo').hidden = !d.demo;
    $('name').textContent = name;
    var meta = [];
    if (v.area) meta.push(String(v.area));
    if (num(v.bedrooms) > 0) meta.push(v.bedrooms + ' ' + (v.bedrooms == 1 ? T.br1 : T.br));
    if (num(v.rating) > 0) meta.push('★ ' + (fr ? String(v.rating).replace('.', ',') : v.rating) + (num(v.reviews) > 0 ? ' (' + v.reviews + ' ' + T.rev + ')' : ''));
    $('meta').textContent = meta.join(' · ');
    if (v.photo && /^(https:\/\/|\/assets\/)/.test(v.photo)) { var im = $('photo'); im.alt = name; im.src = v.photo; im.hidden = false; im.onerror = function () { im.hidden = true; }; }
    $('fvilla').value = name; $('ftoken').value = d.demo ? 'demo' : tok;
    $('wa').href = 'https://wa.me/6285190211324?text=' + encodeURIComponent(T.wa(name));

    // Prix face aux voisines
    var mp = num(m.price), md = num(m.median), rows = [];
    if (mp > 0) rows.push({ l: T.me, p: mp, c: 'me' });
    if (md > 0) rows.push({ l: T.med, p: md, c: 'med' });
    (Array.isArray(m.neighbours) ? m.neighbours : []).slice(0, 6).forEach(function (n) { if (n && num(n.price) > 0) rows.push({ l: String(n.label || ''), p: num(n.price) }); });
    if (rows.length < 2) $('mkt').hidden = true; else {
      var mx = Math.max.apply(null, rows.map(function (r) { return r.p; }));
      $('bars').innerHTML = '';
      rows.forEach(function (r) {
        var li = document.createElement('li'); li.className = 'dg-bar' + (r.c ? ' dg-bar--' + r.c : '');
        var a = document.createElement('b'); a.textContent = r.l; var b = document.createElement('span'); b.textContent = idr(r.p) + ' ' + T.per;
        var tr = document.createElement('span'); tr.className = 'dg-bar__t'; var i = document.createElement('i'); i.style.width = Math.max(4, r.p / mx * 100) + '%'; tr.appendChild(i);
        li.appendChild(a); li.appendChild(b); li.appendChild(tr); $('bars').appendChild(li);
      });
      var g = NaN;
      if (m.gap_pct != null && isFinite(num(m.gap_pct))) g = -num(m.gap_pct); // même % que l'ERP (négatif = sous la médiane)
      else if (mp > 0 && md > 0) g = Math.round((1 - mp / md) * 100);
      var gs = function (x) { return String(Math.abs(x)).replace('.', fr ? ',' : '.'); };
      if (isFinite(g) && g !== 0) { $('gap').textContent = g > 0 ? T.below(gs(g)) : T.above(gs(g)); $('gap').hidden = false; }
      $('mktnote').textContent = T.mnote(num(m.count) > 0 ? m.count : 0, m.as_of ? String(m.as_of) : '', m.season ? String(m.season) : '');
    }

    // Estimation sur un an (curseurs = vos chiffres d'aujourd'hui ; colonne UNAYA = mêmes écarts que l'estimation de l'ERP)
    var sn = $('n'), sp = $('p');
    var pmin = Math.max(100000, Math.floor(Math.min(P0, PU) * 0.4 / 50000) * 50000), pmax = Math.ceil(Math.max(P0, PU) * 2 / 50000) * 50000;
    sp.min = pmin; sp.max = pmax; sp.value = P0; sn.value = Math.min(330, Math.max(30, N0));
    $('hyp').textContent = T.hyp(P(fee), P(tax), P(com), T.dn(Math.round((rN - 1) * 100)), T.dp(Math.round((rP - 1) * 100)));
    function col(n, p, withCom, G0) {
      var G = G0 > 0 ? G0 : n * p, F = G * fee, X = incl ? G * tax / (1 + tax) : G * tax, base = G - F - X, C = withCom ? base * com : 0;
      return { n: n, p: p, G: G, F: F, X: X, C: C, net: base - C };
    }
    function html(c, withCom) {
      var r = function (l, val, cls) { return '<div class="dg-row' + (cls ? ' ' + cls : '') + '"><span>' + l + '</span><span>' + val + '</span></div>'; };
      return r(grp(c.n) + ' ' + T.nights + ' × ' + mio(c.p), '') +
        r(T.gross, mio(c.G)) + r(T.fee + ' ' + P(fee), '− ' + mio(c.F)) + r(T.tax + ' ' + P(tax), '− ' + mio(c.X)) +
        r(T.com + ' ' + P(com), withCom ? '− ' + mio(c.C) : '—') + r(T.you, mio(c.net), 'dg-row--tot');
    }
    function update() {
      var n = touched ? Number(sn.value) : N0, p = touched ? Number(sp.value) : P0, a, b;
      if (!touched && erp && num(erp.today && erp.today.gross) > 0 && num(erp.unaya && erp.unaya.gross) > 0) {
        // premier affichage = les montants de l'ERP (mêmes revenus bruts, même calcul)
        a = col(N0, P0, false, num(erp.today.gross)); b = col(NU, PU, true, num(erp.unaya.gross));
        if (num(erp.today.owner) >= 0) a.net = num(erp.today.owner);
        if (num(erp.unaya.owner) >= 0) b.net = num(erp.unaya.owner);
      } else if (!touched) {
        a = col(N0, P0, false); b = col(NU, PU, true);
      } else {
        a = col(n, p, false); b = col(Math.min(330, Math.round(n * rN)), Math.round(p * rP / 10000) * 10000, true);
      }
      $('nout').textContent = grp(n) + ' ' + T.nights; $('pout').textContent = idr(p);
      $('today').innerHTML = html(a, false); $('unaya').innerHTML = html(b, true);
      var gain = (!touched && erp && num(erp.money_left) >= 0) ? num(erp.money_left) : b.net - a.net;
      $('gain').textContent = gain > 0 ? '+ ' + mio(gain) : T.gainNeg;
    }
    var go = function () { touched = true; update(); };
    sn.addEventListener('input', go); sp.addEventListener('input', go);
    update();

    // Cas réel d'une villa UNAYA (seulement si l'ERP le fournit)
    var c = d.case;
    if (c && c.villa) {
      var st = [];
      if (num(c.nights) > 0) st.push([grp(c.nights), T.cN]);
      if (num(c.occupancy) > 0) st.push([Math.round(c.occupancy <= 1 ? c.occupancy * 100 : c.occupancy) + (fr ? '\u00a0%' : '%'), T.cO]);
      if (num(c.adr) > 0) st.push([mio(c.adr), T.cA]);
      if (num(c.owner) > 0) st.push([mio(c.owner), T.cW]);
      if (num(c.rating) > 0 && st.length < 4) st.push(['★ ' + (fr ? String(c.rating).replace('.', ',') : c.rating), T.cR + (num(c.reviews) > 0 ? ' (' + c.reviews + ' ' + T.rev + ')' : '')]);
      if (st.length) {
        $('cname').textContent = String(c.villa) + (c.area ? ', ' + c.area : '');
        $('csub').textContent = T.since(c.period ? String(c.period) : '');
        $('cstats').innerHTML = '';
        st.forEach(function (s) { var dv = document.createElement('div'); dv.className = 'dg-stat'; var a = document.createElement('strong'); a.textContent = s[0]; var b = document.createElement('span'); b.textContent = s[1]; dv.appendChild(a); dv.appendChild(b); $('cstats').appendChild(dv); });
        if (c.note) $('cnote').textContent = String(c.note);
        $('case').hidden = false;
      }
    }
    show('ok');
  }
})();
