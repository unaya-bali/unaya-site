pieces=open(__file__.rsplit('/',1)[0]+'/pieces.js').read();tx=open(__file__.rsplit('/',1)[0]+'/textes.js').read()
LOGO='<svg viewBox="17.5 11.5 65 75" aria-hidden="true"><g fill="none" stroke="#D2A48C" stroke-linecap="round"><path d="M20 14V54A30 30 0 0 0 80 54V14" stroke-width="5"/><path d="M34 14V53A16 16 0 0 0 66 53V14" stroke-width="2.4"/></g><circle cx="50" cy="30" r="5" fill="#D2A48C"/></svg>'
html=r'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Le ménage parfait</title>
<meta name="description" content="Guests arrive in 60 seconds. Can you spot everything that’s wrong?">
<link rel="canonical" href="https://unayabali.com/jeu/menage/">
<meta property="og:image" content="https://unayabali.com/jeu/partage/menage.jpg?v=1"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:site_name" content="Unaya Bali"><meta property="og:title" content="Guest-ready"><meta property="og:description" content="Guests arrive in 60 seconds. Can you spot everything that’s wrong?"><meta property="og:url" content="https://unayabali.com/jeu/menage/">
<meta name="darkreader-lock">
<link rel="icon" href="/assets/logos/symbole.svg" type="image/svg+xml">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<style>
@font-face{font-family:'Cormorant Garamond';font-weight:600;font-display:swap;src:url(/assets/fonts/cormorant-garamond-v21-latin-600.woff2) format('woff2')}
@font-face{font-family:Jost;font-weight:400;font-display:swap;src:url(/assets/fonts/jost-v20-latin-regular.woff2) format('woff2')}
@font-face{font-family:Jost;font-weight:500 600;font-display:swap;src:url(/assets/fonts/jost-v20-latin-500.woff2) format('woff2')}
:root{color-scheme:dark;--aub:#3f2a3a;--deep:#2b1b27;--or:#d2a48c;--perle:#f7f2ee;--mute:#cdbcc4;--vert:#2f7a55;--rouge:#c2402a}
*{box-sizing:border-box;min-width:0}
html{height:100%}
body{margin:0;min-height:100%;position:relative;background:var(--deep);color:var(--perle);font:17px/1.45 Jost,"Avenir Next",sans-serif;overflow-x:clip}
h1,h2{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;line-height:1.06;margin:0;text-wrap:balance}
h1:focus,h2:focus{outline:0}
p,ul{margin:0;text-wrap:pretty}
button,.btn{font:500 18px/1.2 Jost,sans-serif;min-height:54px;padding:16px 22px;border:0;border-radius:27px;cursor:pointer;text-align:center;text-decoration:none;display:block;width:100%;touch-action:manipulation;color:inherit}
.main{background:var(--or);color:var(--deep)}
.ghost{background:none;color:var(--perle);box-shadow:inset 0 0 0 1.5px #ffffff66}
.main:active,.ghost:active{transform:scale(.98)}
:focus-visible{outline:3px solid var(--or);outline-offset:3px}
[hidden]{display:none!important}
.fine{font-size:15px;color:var(--mute)}
#lang{position:absolute;z-index:4;top:12px;right:12px;width:auto;min-height:44px;padding:8px 16px;font-size:15px;background:#2b1b27cc;color:var(--perle)}
.logo{position:absolute;z-index:2;top:12px;left:16px;height:44px;display:flex;align-items:center;gap:10px;font:600 21px "Cormorant Garamond",Georgia,serif;letter-spacing:.2em;background:#2b1b27cc;padding:0 14px 0 12px;border-radius:24px}
.logo svg{height:26px}
.wrap{max-width:560px;width:100%;margin:0 auto;padding:0 22px 34px;display:grid;gap:16px}
#home{min-height:100vh;min-height:100svh;display:flex;flex-direction:column}
#shot{position:relative;flex:1 1 0;min-height:280px;overflow:hidden;background:#efdcc6}
#shot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#shot::after{content:"";position:absolute;inset:0;background:linear-gradient(#2b1b2700 62%,#2b1b27)}
#home h1{font-size:clamp(46px,13.5vw,70px);margin-top:-4px}

#play{position:fixed;inset:0;display:flex;flex-direction:column;background:var(--deep);user-select:none;-webkit-user-select:none}
#bar{position:relative;z-index:3;background:var(--deep);padding:calc(8px + env(safe-area-inset-top)) 14px 8px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px}
#rm{font-size:16px;line-height:1.2}#rm b{display:block;font-weight:500}#rm small{font-size:15px;color:var(--mute);font-variant-numeric:tabular-nums}
#clk{font:600 46px/1 "Cormorant Garamond",Georgia,serif;font-variant-numeric:lining-nums tabular-nums;min-width:1.4em;text-align:center}
#clk.vite{color:#ff9a7a}#clk.moins{animation:moins .5s}
@keyframes moins{30%{transform:scale(1.35);color:#ff7a5c}}
#snd{grid-column:3;justify-self:end;width:auto;min-height:44px;padding:8px 16px;font-size:16px;background:var(--aub)}#snd[aria-pressed=false]{color:var(--mute);text-decoration:line-through}
#tps{position:absolute;left:0;right:0;bottom:-5px;height:5px;background:#ffffff26}#tps i{display:block;height:100%;background:var(--or);transform-origin:0 0}
#sc3{flex:1;min-height:0;position:relative;overflow:hidden;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#sc3>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;animation:entre .45s cubic-bezier(.2,.8,.3,1)}
@keyframes entre{from{transform:translateX(9%);opacity:0}}
.it{transform-box:fill-box;transform-origin:50% 60%}.it.pop{animation:pop .5s}
@keyframes pop{35%{transform:scale(1.14)}}
.it:focus{outline:0}.it:focus-visible .foc{stroke:#2b1b27}
.non{animation:non .35s}@keyframes non{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.goutte{animation:goutte 1.1s infinite ease-in;transform-box:fill-box}@keyframes goutte{70%{transform:translateY(18px);opacity:1}100%{transform:translateY(22px);opacity:0}}
.fx{pointer-events:none}.fx circle.r{animation:rond .7s forwards;transform-box:fill-box;transform-origin:center}@keyframes rond{from{transform:scale(.3)}to{transform:scale(1.5);opacity:0}}
.fx .v{animation:val .35s cubic-bezier(.3,1.7,.5,1);transform-box:fill-box;transform-origin:center}@keyframes val{from{transform:scale(0)}}
.aide{animation:aide 1.3s 3;transform-box:fill-box;transform-origin:center;opacity:0}@keyframes aide{0%{opacity:0;transform:scale(1.5)}40%{opacity:.95}100%{opacity:0;transform:scale(.8)}}
#toast{position:absolute;z-index:5;left:14px;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));max-width:480px;margin:auto;background:var(--deep);border-radius:16px;padding:12px 16px;box-shadow:0 8px 30px #2b1b2799;animation:up .22s;pointer-events:none;display:flex;gap:12px;align-items:center}
#toast b{font-weight:500;color:#ff9a7a;white-space:nowrap}
@keyframes up{from{transform:translateY(40%);opacity:0}}
#carte{position:absolute;inset:0;z-index:6;display:grid;place-content:center;justify-items:center;gap:8px;text-align:center;background:#2b1b27d9;padding:24px;animation:fondu .25s}
@keyframes fondu{from{opacity:0}}
#carte h2{font-size:clamp(44px,12.5vw,64px)}#carte p{font-size:19px}
#sheet{position:absolute;z-index:6;left:0;right:0;bottom:0;max-width:620px;margin:auto;background:var(--deep);border-radius:22px 22px 0 0;padding:20px 22px calc(20px + env(safe-area-inset-bottom));display:grid;gap:10px;box-shadow:0 -14px 44px #2b1b2788;animation:up .3s}
#sheet h2{font-size:32px}

#end{padding-top:72px}
#sc{font:600 clamp(80px,25vw,116px)/.85 "Cormorant Garamond",Georgia,serif;font-variant-numeric:lining-nums;color:var(--or)}
#end h1{font-size:clamp(40px,11.5vw,56px)}
.avis{background:var(--perle);color:var(--deep);border-radius:18px;padding:17px 18px;display:grid;gap:8px}
.avis small{font-size:15px;color:#6b5762}
.et{position:relative;width:max-content;font-size:27px;line-height:1;letter-spacing:3px;color:#d9ccd2}.et i{position:absolute;inset:0 auto 0 0;overflow:hidden;white-space:nowrap;font-style:normal;color:#c98a2b}
.lg{display:flex;align-items:center;gap:12px}.lg b{font:600 30px/1 "Cormorant Garamond",Georgia,serif;font-variant-numeric:lining-nums}
#end h2.s{font-size:31px;margin-top:8px}
#list{list-style:none;padding:0;display:grid;gap:14px}
#list li{display:grid;grid-template-columns:26px 1fr;gap:11px}#list b{font-weight:500;display:block}#list span{color:var(--mute)}
#list li::before{content:"";width:24px;height:24px;border-radius:7px;box-shadow:inset 0 0 0 2px var(--or);margin-top:1px}
.cta{background:var(--or);color:var(--deep);border-radius:18px;padding:20px 18px;display:grid;gap:12px}
.cta h2{font-size:34px}.cta .btn{background:var(--deep);color:var(--perle)}
.cta a.t{color:var(--deep);text-align:center;min-height:44px;display:grid;place-items:center;text-underline-offset:4px}
#txt{width:100%;font:16px/1.4 Jost,sans-serif;background:var(--aub);color:var(--perle);border:0;border-radius:12px;padding:12px;height:100px;resize:none}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01s!important;transition:none!important}.aide{animation:none!important;opacity:.9}}
</style>
</head>
<body>
<button id="lang" type="button"></button>
<main id="home">
  <div id="shot" aria-hidden="true"></div>
  <div class="logo">@@LOGO@@UNAYA</div>
  <div class="wrap"><h1 data-t="title"></h1><p data-t="sub"></p><button id="start" class="main" type="button" data-t="play"></button><button id="train" class="ghost" type="button" data-t="train"></button><p class="fine" data-t="rule"></p></div>
</main>
<main id="play" hidden>
  <div id="bar"><div id="rm"><b id="rn"></b><small id="rc" role="status"></small></div><div id="clk" role="timer"></div><button id="snd" type="button" aria-pressed="true" data-t="snd"></button><div id="tps"><i></i></div></div>
  <div id="sc3"></div>
  <div id="toast" role="status" hidden></div>
  <div id="carte" role="status" hidden><h2 id="c1"></h2><p id="c2"></p></div>
  <div id="sheet" role="dialog" aria-labelledby="sh" hidden><h2 id="sh" tabindex="-1"></h2><p id="sf"></p><button id="next" class="main" type="button" data-t="tn"></button></div>
</main>
<main id="end" hidden><div class="wrap">
  <p id="sc"></p><h1 id="et" tabindex="-1"></h1><p id="es"></p>
  <div id="avis"><p class="fine" data-t="rv" style="margin-bottom:8px"></p><div class="avis"><div class="lg"><div class="et" aria-hidden="true">★★★★★<i id="st">★★★★★</i></div><b id="nb"></b></div><p id="av"></p><small data-t="rev"></small></div></div>
  <button id="again" class="main" type="button" data-t="again"></button>
  <button id="share" class="ghost" type="button"></button><textarea id="txt" readonly hidden></textarea>
  <div id="ms"><h2 class="s" id="lh"></h2><ul id="list" style="margin-top:14px"></ul></div>
  <div class="cta" id="cta"><h2 data-t="cta"></h2><p data-t="ctp"></p><a id="wa" class="btn" target="_blank" rel="noopener" data-t="ctw"></a><a id="fo" class="t" data-t="ctl"></a></div>
  <a class="btn ghost" href="/jeu/" data-t="gx"></a>
</div></main>
<script>
{
const $=i=>document.getElementById(i);
const GAME_URL='https://unayabali.com/jeu/menage/',WA='6285190211324',TEMPS=60;
@@TX@@
@@PIECES@@
const SALLES=['chambre','bain','terrasse'],NOMS=['ch','ba','te'];
const q=new URLSearchParams(location.search).get('lang');
let l=['fr','en','id'].includes(q)?q:/^fr/i.test(navigator.language)?'fr':/^(id|ms|jv|su)\b/i.test(navigator.language)?'id':'en';
let view='home',mode='jeu',salle=0,plan=[],vu=[],reste=TEMPS,arret=true,av=0,calme=0,gl=0,tm=0,son=true,ac=null,fini=false,ouvert=null;
const mel=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cle=(s,k)=>s+'.'+k,nomE=k=>E[k.split('.')[1]];
const total=()=>plan.flat().length;
function note(f,d,t,g=.12){if(!son)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),v=ac.createGain(),n=ac.currentTime+(t||0);o.type='sine';o.frequency.value=f;v.gain.setValueAtTime(0,n);v.gain.linearRampToValueAtTime(g,n+.012);v.gain.exponentialRampToValueAtTime(.0008,n+d);o.connect(v).connect(ac.destination);o.start(n);o.stop(n+d+.02)}catch(e){}}
const S={ok:()=>{note(784,.25);note(1175,.4,.08)},non:()=>{note(196,.22,0,.16);note(156,.28,.1,.16)},piece:()=>{[659,784,988,1319].forEach((f,i)=>note(f,.4,i*.09))},tic:()=>note(990,.06,0,.05),ding:()=>{note(880,.7);note(698,1,.35)}};
const dessin=(s,mal,interactif)=>{const p=P[s];return `<svg viewBox="0 0 390 620" preserveAspectRatio="xMidYMid meet" ${interactif?'':'aria-hidden="true"'}>${p.fond}${p.z.map(z=>z.s||`<g class="it" data-k="${z.k}"${interactif&&(z.o||mal.includes(z.k))?' tabindex="0" role="button"':''}>${mal.includes(z.k)?z.m:z.o}</g>`).join('')}<g class="fx"></g></svg>`};
function entre(){
 const s=SALLES[salle];$('sc3').innerHTML=dessin(s,plan[salle].filter(k=>!vu.includes(cle(s,k))),true);noms();barre();calme=0;
}
function noms(){for(const g of $('sc3').querySelectorAll('.it[role]')){const z=P[SALLES[salle]].z.find(z=>z.k===g.dataset.k),i=P[SALLES[salle]].z.filter(z=>z.k).indexOf(z);g.setAttribute('aria-label',T[l][NOMS[salle]]+' '+(i+1))}}
function barre(){
 const s=SALLES[salle],n=plan[salle].length,f=plan[salle].filter(k=>vu.includes(cle(s,k))).length;
 $('rn').textContent=T[l][NOMS[salle]];$('rc').textContent=f+' / '+n;$('clk').hidden=$('tps').hidden=mode==='train';horl();
}
function horl(){const r=Math.max(0,Math.ceil(reste));if($('clk').textContent!==String(r)){$('clk').textContent=r;if(r<=10&&r>0&&!arret&&mode==='jeu')S.tic()}$('clk').classList.toggle('vite',r<=10);$('tps').firstChild.style.transform=`scaleX(${Math.max(0,reste/TEMPS)})`}
function boucle(t){
 if(view!=='play')return;const d=Math.min(.25,(t-av)/1000);av=t;
 if(!arret&&!document.hidden){calme+=d;if(mode==='jeu'){reste-=d;horl();if(reste<=0){reste=0;fin(false);return}}
  if(calme>(mode==='train'?12:8)){calme=0;indice()}}
 requestAnimationFrame(boucle);
}
const centre=z=>[z.b[0]+z.b[2]/2,z.b[1]+z.b[3]/2];
const fx=()=>$('sc3').querySelector('.fx');
function indice(){const s=SALLES[salle],r=plan[salle].filter(k=>!vu.includes(cle(s,k)));if(!r.length)return;const z=P[s].z.find(z=>z.k===r[Math.random()*r.length|0]),[x,y]=centre(z);
 fx().insertAdjacentHTML('beforeend',`<circle class="aide" cx="${x}" cy="${y}" r="42" fill="none" stroke="#fff" stroke-width="6"/>`);const n=fx().lastElementChild;setTimeout(()=>n.remove(),4000)}
function toast(x,p){$('toast').innerHTML='';if(p){const b=document.createElement('b');b.textContent=p;$('toast').append(b)}const s=document.createElement('span');s.textContent=x;$('toast').append(s);$('toast').hidden=true;$('toast').offsetWidth;$('toast').hidden=false;clearTimeout(tm);tm=setTimeout(()=>$('toast').hidden=true,2600)}
function punit(n){if(mode!=='jeu')return;reste=Math.max(0,reste-n);$('clk').classList.remove('moins');$('clk').offsetWidth;$('clk').classList.add('moins')}
function trouve(z){
 const s=SALLES[salle],g=$('sc3').querySelector(`[data-k="${z.k}"]`),[x,y]=centre(z);vu.push(cle(s,z.k));calme=0;
 g.innerHTML=z.o;if(!z.o)g.removeAttribute('tabindex');g.classList.remove('pop');g.getBoundingClientRect();g.classList.add('pop');
 fx().insertAdjacentHTML('beforeend',`<circle class="r" cx="${x}" cy="${y}" r="40" fill="none" stroke="#fff" stroke-width="7"/><g class="v"><circle cx="${x}" cy="${y}" r="17" fill="#2f7a55" stroke="#fff" stroke-width="3"/><path d="M${x-7} ${y+.5}l5 5.500l9.500-11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`);
 const v=fx().lastElementChild;setTimeout(()=>v.remove(),1500);
 S.ok();try{navigator.vibrate?.(35)}catch(e){}barre();$('toast').hidden=true;
 const reussi=plan[salle].every(k=>vu.includes(cle(s,k)));
 if(mode==='train'){arret=true;ouvert=z.k;feuille();$('sheet').hidden=false;$('sh').focus({preventScroll:true});return}
 toast(E[z.k][l][0]);if(reussi)suite();
}
function feuille(){$('sh').textContent=E[ouvert][l][0];$('sf').textContent=E[ouvert][l][1]}
function suite(){
 arret=true;const g=++gl,der=salle===2;setTimeout(()=>{if(g!==gl)return;S.piece();$('toast').hidden=true;$('c1').textContent=T[l].ok[salle];$('c2').textContent=der?'':T[l].nx+T[l][NOMS[salle+1]];$('carte').hidden=false},650);
 setTimeout(()=>{if(g!==gl)return;$('carte').hidden=true;if(der){fin(true);return}salle++;entre();arret=false},2150);
}
function tape(e){
 if(arret||view!=='play')return;const svg=$('sc3').firstElementChild,m=svg.getScreenCTM();if(!m)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());vise(p.x,p.y);
}
function vise(x,y){
 const s=SALLES[salle],ech=390/Math.max(300,$('sc3').clientWidth),mg=12*Math.max(1,ech);
 const dist=z=>{const[a,b,c,d]=z.b,dx=Math.max(a-x,0,x-a-c),dy=Math.max(b-y,0,y-b-d);return Math.hypot(dx,dy)},loin=z=>{const[a,b]=centre(z);return Math.hypot(a-x,b-y)};
 const mal=z=>plan[salle].includes(z.k)&&!vu.includes(cle(s,z.k)),Z=P[s].z.filter(z=>z.k);
 const c=Z.filter(z=>mal(z)&&dist(z)<=mg).sort((a,b)=>loin(a)-loin(b))[0];if(c){trouve(c);return}
 const d=Z.filter(z=>!mal(z)&&(z.o)&&dist(z)<=2).sort((a,b)=>z0(a)-z0(b)||loin(a)-loin(b))[0];
 if(d&&vu.includes(cle(s,d.k)))return;
 fx().insertAdjacentHTML('beforeend',`<g><path d="M${x-10} ${y-10}l20 20M${x+10} ${y-10}l-20 20" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M${x-10} ${y-10}l20 20M${x+10} ${y-10}l-20 20" stroke="#c2402a" stroke-width="5.500" stroke-linecap="round"/></g>`);const n=fx().lastElementChild;setTimeout(()=>n.remove(),600);
 S.non();if(d){const g=$('sc3').querySelector(`[data-k="${d.k}"]`);g.classList.remove('non');g.getBoundingClientRect();g.classList.add('non');punit(3);toast(D[l][d.k]||D[l].ok,mode==='jeu'?'−3 '+T[l].s:'')}else{punit(1);if(mode==='jeu')toast(D[l].ok,'−1 '+T[l].s)}
}
const z0=z=>z.d?0:1;
const etoiles=()=>Math.max(1,Math.round((5-4*Math.pow(1-vu.length/total(),.8))*10)/10);
function fin(ok){
 arret=true;gl++;fini=ok;const voir=()=>{$('carte').hidden=true;view='end';texts();scrollTo(0,0);$('et').focus({preventScroll:true})};
 $('toast').hidden=true;if(mode==='train'||ok){voir();return}
 S.ding();try{navigator.vibrate?.([60,60,60])}catch(e){}$('c1').textContent=T[l].ding;$('c2').textContent='';$('carte').hidden=false;const g=gl;setTimeout(()=>{if(g===gl)voir()},1700);
}
function texts(){
 const L=T[l];document.documentElement.lang=l;document.title=L.title;
 for(const e of document.querySelectorAll('[data-t]'))e.textContent=L[e.dataset.t]||'';
 $('lang').textContent=l==='en'?'FR':'EN';$('lang').setAttribute('aria-label',l==='en'?'Passer en français':'Switch to English');$('lang').hidden=view==='play';
 for(const k of ['home','play','end'])$(k).hidden=view!==k;
 if(view!=='end')return;
 const f=vu.length,n=total(),e=etoiles(),tr=mode==='train';
 const man=plan.flatMap((r,i)=>r.map(k=>cle(SALLES[i],k))).filter(k=>!vu.includes(k)),nm=k=>nomE(k)[l];
 $('sc').textContent=f+' / '+n;$('et').textContent=tr?L.tend:L.r[f===n?4:e>=4?3:e>=3?2:e>=2?1:0];$('es').textContent=tr?L.tes(n):L.es(f,n,Math.max(0,Math.floor(reste)));
 $('avis').hidden=tr;$('st').style.width=e/5*100+'%';$('nb').textContent=l==='en'?e.toFixed(1):e.toFixed(1).replace('.',',');
 const pire=['cheveu','tache','papier','feuilles','clim','porte','bouchon','brosse','chaussette','lampe'],mk=man.map(k=>k.split('.')[1]),w=pire.find(k=>mk.includes(k))||mk[0];
 $('av').textContent=!w?L.good:l==='id'?L.bad(E[w].id[0]):E[w][l][2];
 const li=man.length?man:plan.flatMap((r,i)=>r.map(k=>cle(SALLES[i],k)));
 $('lh').textContent=man.length?L.miss:L.all;$('list').innerHTML=li.map(k=>`<li><div><b>${nm(k)[0]}</b><span>${nm(k)[1]}</span></div></li>`).join('');
 $('cta').hidden=l==='id';$('share').hidden=tr;$('share').textContent=L.share;$('txt').hidden=true;
 $('wa').href=`https://wa.me/${WA}?text=${encodeURIComponent(L.wa||'')}`;$('fo').href=l==='fr'?'/fr/proprietaires/':'/owners/';
}
function begin(m){
 mode=m;gl++;vu=[];salle=0;reste=TEMPS;fini=false;ouvert=null;let der='';
 // le même défaut (poubelle, serviette) ne revient pas dans deux pièces d'une même partie
 const pris=new Set();plan=SALLES.map(s=>{const t=P[s].z.filter(z=>z.m!=null).map(z=>z.k);if(m==='train')return t;const r=mel(t).filter(k=>!pris.has(k)).slice(0,P[s].n);r.forEach(k=>pris.add(k));return r});
 for(const i of ['carte','sheet','toast'])$(i).hidden=true;view='play';texts();entre();arret=true;const g=gl;
 $('c1').textContent=T[l][NOMS[0]];$('c2').textContent=T[l].go;$('carte').hidden=false;note(660,.01,0,.001);
 setTimeout(()=>{if(g!==gl)return;$('carte').hidden=true;arret=false;av=performance.now()},1500);av=performance.now();requestAnimationFrame(boucle);
}
$('start').onclick=()=>begin('jeu');$('train').onclick=()=>begin('train');$('again').onclick=()=>begin('jeu');
$('sc3').addEventListener('pointerdown',tape);
$('sc3').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!arret){const g=e.target.closest('.it');if(g){e.preventDefault();const z=P[SALLES[salle]].z.find(z=>z.k===g.dataset.k);vise(...centre(z))}}});
$('next').onclick=()=>{$('sheet').hidden=true;ouvert=null;const s=SALLES[salle];if(plan[salle].every(k=>vu.includes(cle(s,k))))suite();else arret=false};
$('snd').onclick=()=>{son=!son;$('snd').setAttribute('aria-pressed',son)};
$('lang').onclick=()=>{l=l==='en'?'fr':'en';texts()};
$('share').onclick=async()=>{const e=etoiles(),m=T[l].msg(l==='en'?e.toFixed(1):e.toFixed(1).replace('.',','))+GAME_URL;
 if(navigator.share&&/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)){try{await navigator.share({text:m});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(m);$('share').textContent=T[l].done}catch(e){$('txt').value=m;$('txt').hidden=false;$('txt').select()}};
window.essai={get G(){return{plan,vu,salle,reste,view,arret,mode}},P,set reste(v){reste=v}};
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${DEFS}</svg>`);
$('shot').innerHTML=dessin('chambre',['cadre','cheveu','lampe','drap','poubelle'],false).replace('meet',innerWidth>700?'meet':'slice').replace('0 0 390 620','0 40 390 460');texts();
}
</script>
<script src="/assets/js/fete.js?v=5" data-n="#sc" data-paliers="7,10,13" data-pluie="petale"></script>
</body>
</html>
'''
html=html.replace('@@LOGO@@',LOGO).replace('@@TX@@',tx).replace('@@PIECES@@',pieces)
open(__file__.rsplit('/',3)[0]+'/src/jeu/menage/index.html','w').write(html)
