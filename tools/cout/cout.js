{
/* « Le vrai coût d'une villa » : fourchettes en millions de rupiah. Chaque chiffre a sa source dans construire.py et en bas de la page. */
const TAUX=18400,REC=10; // 1 USD = 18 400 IDR (25/12/2026) · reconstruire = 10 millions par m² (milieu de 8 à 12)
const F={ // par taille : 0 = 1 ou 2 chambres, 1 = 3 chambres, 2 = 4 ou 5 chambres
 notaire:[.01,.02],avocat:[20,60],taxe:.10,
 meubles:[[150,450],[250,750],[500,1500]],          // une fois
 equipe:[[4,12],[8,14],[15,27]],                     // par mois : ménage, piscine, jardin
 energie:[[2,6],[4,8],[5,12]],                       // par mois : électricité, eau, internet
 village:[8,35],                                     // par an : banjar et taxe foncière
 assurance:[.001,.004],repar:[.01,.03],              // par an, part du prix de reconstruction
 terrain:[[3,30],[25,60]]                            // prolongation : par are et par an
};
const $=i=>document.getElementById('vc-'+i),vc=$('app'),l=vc.dataset.lang,fr=l==='fr',calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=TEXTES;const L=T[l];
const e={prix:4500,ans:25,ch:1,m2:180,ares:3,meuble:1,taxe:2,plus:0,zone:1,dev:'idr'},touche={m2:0,ares:0};
const nb=(x,d)=>x.toLocaleString(fr?'fr-FR':'en-US',{maximumFractionDigits:d,minimumFractionDigits:0});
const usd=m=>{const u=m*1e6/TAUX,p=u<1000?10:u<20000?100:u<200000?1000:u<2e6?5000:1e4;return Math.round(u/p)*p};
const rup=m=>m>=1000?[m/1000,m>=10000?1:m<2000?2:1,L.mds]:[m>=100?Math.round(m/5)*5:m,m<10?1:0,L.mil];
function arg(a,b){ // un montant ou une fourchette
 if(e.dev==='usd'){const s=x=>nb(usd(x),0);return b===undefined||usd(a)===usd(b)?(fr?s(a)+' $':'$'+s(a)):fr?`${s(a)} à ${s(b)} $`:`$${s(a)} to $${s(b)}`}
 const m=x=>fr?`${nb(x[0],x[1])}\u00a0${x[2].replace(' ','\u00a0')}`:`IDR ${nb(x[0],x[1])} ${x[2]}`,A=rup(a);if(b===undefined)return m(A);
 let B=rup(b);A[1]=Math.min(1,A[1]);B[1]=Math.min(1,B[1]);if(a>=1000||b<1000){const p=Math.max(A[1],B[1]);if(nb(A[0],p)===nb(B[0],p))return m(B);return fr?`${nb(A[0],A[1])} à ${nb(B[0],B[1])}\u00a0${B[2].replace(' ','\u00a0')}`:`IDR ${nb(A[0],A[1])} to ${nb(B[0],B[1])} ${B[2]}`}
 return a===0?`0 ${L.a} ${m(B).replace('IDR ','')}`:`${m(A)} ${L.a} ${m(B).replace('IDR ','')}`}
function calc(){
 const n=e.ans+e.plus,c=e.ch,v=e.m2*REC,k=(q,x)=>[q[0]*x,q[1]*x],R=[];
 const add=(id,g,f)=>R.push({id,g,f});
 add('notaire',0,k(F.notaire,e.prix));add('avocat',0,F.avocat);
 if(e.taxe)add('taxe',0,[e.taxe===1?e.prix*F.taxe:0,e.prix*F.taxe]);
 if(!e.meuble)add('meubles',0,F.meubles[c]);
 add('equipe',1,k(F.equipe[c],12*n));add('energie',1,k(F.energie[c],12*n));add('repar',1,k(F.repar,v*n));add('village',1,k(F.village,n));add('assurance',1,k(F.assurance,v*n));
 if(e.plus)add('terrain',2,k(F.terrain[e.zone],e.ares*e.plus));
 const s=j=>R.reduce((t,r)=>t+r.f[j],0);
 return{R,n,cache:[s(0),s(1)],total:[e.prix+s(0),e.prix+s(1)]}}
const pas=x=>x<1000?50:x<5000?100:x<10000?250:500,ARR=x=>{const p=pas(x);return Math.round(x/p)*p};
const P2=p=>ARR(500*Math.pow(40,p/1000)),P1=x=>Math.round(1000*Math.log(x/500)/Math.log(40));
function champs(){
 $('prix').value=P1(e.prix);$('v-prix').textContent=arg(e.prix);$('prix').setAttribute('aria-valuetext',arg(e.prix));
 $('ans').value=e.ans;$('v-ans').textContent=L.ans(e.ans);$('m2').value=e.m2;$('v-m2').textContent=nb(e.m2,0)+' m²';$('ares').value=e.ares;$('v-ares').textContent=L.ares(nb(e.ares,1),nb(e.ares*100,0));
 for(const g of vc.querySelectorAll('[data-g]'))for(const b of g.children)b.setAttribute('aria-pressed',String(e[g.dataset.g])===b.dataset.v);
 for(const r of vc.querySelectorAll('input[type=range]'))r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%');
 $('bloc-plus').hidden=!e.plus}
function rendre(){
 champs();const C=calc(),n=C.n,mo=x=>x/(12*n),pc=C.cache.map(x=>Math.round(x/e.prix*20)*5);
 $('b-tot').textContent=arg(...C.total);
 $('aff').textContent=arg(e.prix);$('aff2').textContent=L.aff2(arg(e.prix/e.ans),e.ans);
 $('tot').textContent=arg(...C.total);$('tot2').textContent=L.tot2(n,arg(...C.total.map(mo)));
 $('cache').textContent=L.cache(arg(...C.cache),pc);
 const max=Math.max(...C.R.map(r=>r.f[0]+r.f[1]));
 $('liste').innerHTML=[0,1,2].map(g=>{const r=C.R.filter(x=>x.g===g).sort((a,b)=>b.f[0]+b.f[1]-a.f[0]-a.f[1]);if(!r.length)return'';
  return`<h3>${L.g[g](n)}</h3>`+r.map(x=>{const t=L.p[x.id],par=g===1?`<small>${L.mois(arg(...x.f.map(mo)))}</small>`:'';return`<div class="li"><b>${t[0]}</b><span class="mt">${arg(...x.f)}${par}</span><i style="--w:${Math.max(1.5,(x.f[0]+x.f[1])/max*100)}%"></i><p>${typeof t[1]==='function'?t[1](e,C):t[1]}</p></div>`}).join('')}).join('');
 $('msg').value='Hello,\n\nI’m interested in the villa. Before we go further, could you please answer these questions?\n\n'+D.filter(d=>!d[1]||d[1](e)).map((d,i)=>`${i+1}. ${d[0]}`).join('\n')+'\n\nThank you!';$('copie').textContent=L.cp;
 $('wa').href='https://wa.me/6285190211324?text='+encodeURIComponent(L.wa(arg(e.prix),e.ans,arg(...C.total),n))}
const D=[['How many years are left on the lease, and what is the exact end date?'],['Who pays the 10% tax on the lease: you, the landowner, or me? Is it already included in the price?'],['Is an extension written in the lease? At what price, and how is that price set?'],['Can I see the land certificate and the lease, and does the landowner agree to the transfer?'],['Do the PBG and SLF permits exist for this villa?'],['Which furniture and equipment is included? Is there a written list?',e=>e.meuble],['Can I see the last 12 months of bills: electricity, water, internet, staff?'],['How much are the monthly banjar contributions, and is there a yearly land tax (PBB) to pay?'],['What has been repaired or replaced in the last 3 years: roof, pool pump, air conditioners?']];
const maj=()=>rendre();
$('prix').oninput=x=>{e.prix=P2(+x.target.value);maj()};
for(const k of['ans','m2','ares'])$(k).oninput=x=>{e[k]=+x.target.value;if(k in touche)touche[k]=1;maj()};
for(const b of vc.querySelectorAll('[data-pas]'))b.onclick=()=>{const d=+b.dataset.pas,k=b.dataset.k;if(k==='prix'){const x=e.prix;e.prix=Math.min(20000,Math.max(500,ARR(x+d*pas(d<0?x-1:x))))}else e.ans=Math.min(40,Math.max(5,e.ans+d));maj()};
for(const g of vc.querySelectorAll('[data-g]'))for(const b of g.children)b.onclick=()=>{const k=g.dataset.g;e[k]=k==='dev'?b.dataset.v:+b.dataset.v;if(k==='ch'){if(!touche.m2)e.m2=[110,180,280][e.ch];if(!touche.ares)e.ares=[1.5,3,5][e.ch]}maj()};
$('start').onclick=()=>{$('calc').scrollIntoView({behavior:calme?'auto':'smooth'})};
$('voir').onclick=()=>{$('res').scrollIntoView({behavior:calme?'auto':'smooth'})};
$('copie').onclick=async()=>{try{await navigator.clipboard.writeText($('msg').value);$('copie').textContent=L.fait}catch(x){$('msg').focus();$('msg').select()}};
const col=()=>{const q=vc.querySelector('.q');q.style.setProperty('--haut',Math.min(90,innerHeight-q.offsetHeight-20)+'px')};new ResizeObserver(col).observe(vc.querySelector('.q'));addEventListener('resize',col);
rendre();
}
