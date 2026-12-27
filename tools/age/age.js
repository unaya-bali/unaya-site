{
/* « Votre villa dans 5 ans » : 7 images de la même villa 3D (tools/jeux-3d/s_age.py), le temps au doigt et un curseur pour comparer. */
const $=i=>document.getElementById('va-'+i),va=$('app'),l=va.dataset.lang,calme=matchMedia('(prefers-reduced-motion:reduce)').matches,L=TEXTES[l];
const S=['n0','n1','n2','n3','n4','n5'].map(k=>$(k)),C=$('c5'),sc=$('sc'),N=S.length-1;let f=0,x=50,raf=0,n=-1,touche=false;
function rendre(){
 const a=Math.min(N,Math.floor(f)),q=f-a;S.forEach((e,i)=>{e.style.opacity=i===a?1:i===a+1?q:0});C.style.opacity=f/N;
 $('sans').style.clipPath=`inset(0 ${100-x}% 0 0)`;$('ligne').style.left=x+'%';$('poi').setAttribute('aria-valuenow',Math.round(x));
 $('t1').style.opacity=x<24?0:1;$('t2').style.opacity=x>76?0:1;
 const r=$('temps');r.value=f*100;r.style.setProperty('--p',f/N*100+'%');
 const k=Math.round(f);if(k!==n){n=k;r.setAttribute('aria-valuetext',L.e[k][0]);$('quand').textContent=L.e[k][0];$('x1').textContent=L.e[k][1];$('x2').textContent=L.e[k][2];[...$('dates').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===k))}}
function aller(z,d){cancelAnimationFrame(raf);const a=f,t0=performance.now();if(calme||!d){f=z;rendre();return}$('jouer').textContent=L.pause;const pas=t=>{const q=Math.min(1,(t-t0)/d);f=a+(z-a)*q;rendre();if(q<1)raf=requestAnimationFrame(pas);else fin()};raf=requestAnimationFrame(pas);va.dataset.joue=1}
function fin(){cancelAnimationFrame(raf);delete va.dataset.joue;$('jouer').textContent=f>=N?L.encore:L.jouer}
$('dates').innerHTML=L.e.map(e=>`<button type="button">${e[3]}</button>`).join('');[...$('dates').children].forEach((b,i)=>b.onclick=()=>{touche=true;aller(i,Math.max(350,Math.abs(i-f)*350));});
$('temps').oninput=e=>{touche=true;fin();f=e.target.value/100;rendre();fin()};
$('jouer').onclick=()=>{touche=true;if(va.dataset.joue)return fin();if(f>=N)f=0;aller(N,(N-f)*1700)};
const bouge=e=>{const r=sc.getBoundingClientRect();x=Math.max(2,Math.min(98,(e.clientX-r.left)/r.width*100));rendre()};let prise=false;
sc.addEventListener('pointerdown',e=>{if(e.button)return;prise=true;sc.setPointerCapture(e.pointerId);bouge(e)});sc.addEventListener('pointermove',e=>prise&&bouge(e));for(const k of['pointerup','pointercancel'])sc.addEventListener(k,()=>prise=false);
$('poi').onkeydown=e=>{const d={ArrowLeft:-4,ArrowRight:4}[e.key];if(d){e.preventDefault();x=Math.max(2,Math.min(98,x+d));rendre()}};
$('msg').value=L.msg;$('copie').textContent=L.cp;$('copie').onclick=async()=>{try{await navigator.clipboard.writeText($('msg').value);$('copie').textContent=L.fait}catch(z){$('msg').focus();$('msg').select()}};
$('wa').href='https://wa.me/6285190211324?text='+encodeURIComponent(L.wa);
rendre();fin();
// une première lecture toute seule, quand les images sont là et que la scène est à l'écran
if(!calme)Promise.all([...S,C].map(i=>i.decode().catch(()=>0))).then(()=>new IntersectionObserver((v,o)=>{if(v[0].isIntersecting){o.disconnect();setTimeout(()=>touche||aller(N,8500),900)}},{threshold:.6}).observe(sc));
}
