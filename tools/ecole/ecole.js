const T={
id:{b:'Français',h:'Sekolah Unaya',int:'Tiga menit per pelajaran. Di HP, kapan saja.',nom:'Nama Anda',new:'Mulai',ok:'Selesai',num:(a,b)=>a+' dari '+b,vrai:'Betul!',faux:'Belum tepat',en:'Dalam bahasa Inggris:',ecoute:'Dengarkan',lent:'Lebih pelan',next:'Lanjut',fin:'Lihat hasil',again:'Pertanyaan yang salah tadi, sekali lagi.',ferme:'Tutup pelajaran',
 ft:n=>n?`Bagus, ${n}!`:'Bagus!',fp:(a,b)=>a==b?'Semua betul di percobaan pertama.':`${a} dari ${b} betul di percobaan pertama. Yang salah sudah diulang.`,ing:'Ingat tiga hal ini',cap:'Ambil screenshot supaya tidak lupa.',wa:'Kirim hasil ke Unaya',suite:n=>'Pelajaran berikutnya: '+n,ret:'Kembali ke daftar',
 men:['Kebersihan sempurna','Cari yang kurang di kamar, 60 detik per ruangan'],urg:'Nomor penting',u:[['Darurat (semua)','112'],['Pemadam kebakaran','113'],['Ambulans','119'],['Polisi','110'],['Listrik PLN','123'],['WhatsApp','+62 851-9021-1324']],un:'112 tidak tersambung? Langsung telepon 113, 119 atau 110.',note:'Gambar 3D untuk latihan. Kalau ragu di vila, tanya Unaya dulu.'},
fr:{b:'Indonesia',h:'L’école Unaya',int:'Trois minutes par leçon. Sur le téléphone, quand on veut.',nom:'Ton prénom',new:'Commencer',ok:'Fini',num:(a,b)=>a+' sur '+b,vrai:'C’est ça !',faux:'Pas tout à fait',en:'En anglais :',ecoute:'Écouter',lent:'Plus lentement',next:'Continuer',fin:'Voir le résultat',again:'La question ratée tout à l’heure, encore une fois.',ferme:'Fermer la leçon',
 ft:n=>n?`Bravo, ${n} !`:'Bravo !',fp:(a,b)=>a==b?'Tout juste du premier coup.':`${a} sur ${b} du premier coup. Les erreurs ont été refaites.`,ing:'Trois choses à retenir',cap:'Fais une capture d’écran pour ne pas oublier.',wa:'Envoyer le résultat à Unaya',suite:n=>'Leçon suivante : '+n,ret:'Retour à la liste',
 men:['Le ménage parfait','Trouver ce qui cloche, 60 secondes par pièce'],urg:'Numéros utiles',u:[['Urgence (tout)','112'],['Pompiers','113'],['Ambulance','119'],['Police','110'],['Électricité PLN','123'],['WhatsApp','+62 851-9021-1324']],un:'Le 112 ne répond pas ? Appeler directement le 113, le 119 ou le 110.',note:'Images 3D pour s’entraîner. En cas de doute dans la villa, demander d’abord à Unaya.'}};
const $=i=>document.getElementById(i),lis=(k,d)=>{try{return JSON.parse(localStorage.getItem('sekolah-'+k))??d}catch(e){return d}},ecr=(k,v)=>{try{localStorage.setItem('sekolah-'+k,JSON.stringify(v))}catch(e){}};
let l=new URLSearchParams(location.search).get('lang')==='fr'?'fr':'id',L=null,file=[],pos=0,res=[],score=lis('score',{}),der=null;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},im=(k,s='')=>`/assets/images/ecole/${k}${s}.webp`;
function voir(v){for(const s of['acc','q','fin'])$(s).hidden=s!==v;scrollTo(0,0)}
function accueil(){const t=T[l];document.documentElement.lang=l;document.title=t.h;$('lang').textContent=t.b;$('h').textContent=t.h;$('int').textContent=t.int;$('lnom').textContent=t.nom;$('nom').value=lis('nom','');$('note').textContent=t.note;
 const u=$('liste');u.textContent='';
 const carte=(img,n,d,e,ok,act)=>{const li=el('li'),b=el(typeof act==='string'?'a':'button','car btn'),i=el('img');i.src=im(img,'-400');i.alt='';i.width=400;i.height=300;const s=el('span');s.append(el('b','',n),el('small','',d),el('em',ok?'ok':'',e));b.append(i,s);if(typeof act==='string')b.href=act;else{b.type='button';b.onclick=act}li.append(b);u.append(li)};
 for(const x of LECONS){const s=score[x.k];carte(x.i,x.n[l],x.d[l],s==null?t.new:`${t.ok} · ${s}/${x.q.length}`,s!=null,()=>commence(x))}
 carte('sdb',t.men[0],t.men[1],t.new,false,'/jeu/menage/?lang='+l);
 const g=$('urg');g.textContent='';g.append(el('h2','',t.urg));t.u.forEach(([n,v],i)=>{const a=el('a');a.href=i==5?'https://wa.me/6285190211324':'tel:'+v;a.append(el('span','',n),el('b','',v));g.append(a)});g.append(el('p','',t.un));voir('acc')}
function commence(x){L=x;file=x.q.map((_,i)=>i);pos=0;res=[];question();history.pushState({q:1},'')}
function question(){const t=T[l],n=L.q.length,i=file[pos],q=L.q[i],rep=pos>=n;stop();$('ferme').setAttribute('aria-label',t.ferme);
 const p=$('pts');p.textContent='';L.q.forEach((_,k)=>p.append(el('i',res[k]===1?'v':res[k]===0&&k!==i?'r':k===i?'a':'')));
 $('num').textContent=rep?'↻':t.num(pos+1,n);const g=$('img');g.src=im(q.i);$('sit').textContent=q.s[l];
 const z=$('rep');z.textContent='';$('ret').hidden=true;if(rep)z.append(el('p','note',t.again));
 const o=[0,1,2];for(let a=2;a;a--){const b=Math.random()*(a+1)|0;[o[a],o[b]]=[o[b],o[a]]}
 for(const k of o){const b=el('button','ch',q.c[l][k]);b.type='button';b.dataset.k=k;b.onclick=()=>choisir(k,b);z.append(b)}
 voir('q');$('sit').focus({preventScroll:true});const s=L.q[file[pos+1]];if(s)new Image().src=im(s.i)}
function choisir(k,b){const t=T[l],i=file[pos],q=L.q[i],ok=k===0;for(const c of $('rep').querySelectorAll('.ch')){c.disabled=true;c.classList.add(c.dataset.k==='0'?'bon':c===b?'faux':'gris')}
 if(res[i]==null)res[i]=ok?1:0;if(!ok)file.push(i);try{navigator.vibrate&&navigator.vibrate(ok?30:[40,60,40])}catch(e){}
 const r=$('ret');r.textContent='';const h=el('h3',ok?'v':'r',ok?t.vrai:t.faux);h.tabIndex=-1;r.append(h,el('p','',q.w[l]));
 if(q.e){const a=el('div','ang'),p=el('q','',q.e);p.lang='en';a.append(el('small','',t.en),p,el('small','',q.t[l]));
  if('speechSynthesis'in window){let m=0;const s=el('button','',t.ecoute);s.type='button';s.onclick=()=>{dire(q.e,m?.6:.9);m^=1;s.textContent=m?t.lent:t.ecoute};a.append(s)}r.append(a)}
 const s=el('button','main',pos+1<file.length?t.next:t.fin);s.type='button';s.onclick=()=>{pos++;pos<file.length?question():fini()};r.append(s);r.hidden=false;
 h.focus({preventScroll:true});r.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'nearest'})}
const stop=()=>{try{speechSynthesis.cancel()}catch(e){}};
function dire(x,v){stop();try{const u=new SpeechSynthesisUtterance(x),a=speechSynthesis.getVoices().filter(z=>/^en/i.test(z.lang));u.lang='en-US';u.voice=a.find(z=>/en[-_]US/i.test(z.lang))||a[0]||null;u.rate=v;speechSynthesis.speak(u)}catch(e){}}
function fini(){stop();const t=T[l],n=L.q.length,a=res.filter(x=>x===1).length;score[L.k]=Math.max(a,score[L.k]??0);ecr('score',score);der=a;bilan();voir('fin');$('ft').focus({preventScroll:true});fete()}
function bilan(){const t=T[l],n=L.q.length,nom=lis('nom','').trim();$('sco').textContent=der+'/'+n;$('ft').textContent=t.ft(nom);$('fp').textContent=t.fp(der,n);
 const g=$('ing');g.textContent='';g.append(el('h3','',t.ing));const o=el('ol');L.r[l].forEach(x=>o.append(el('li','',x)));g.append(o);const c=el('p','',t.cap);c.style.cssText='margin-top:12px;font-size:16px;color:#6b5360';g.append(c);
 $('wa').textContent=t.wa;$('wa').href='https://wa.me/6285190211324?text='+encodeURIComponent(`Sekolah Unaya${nom?' · '+nom:''}\n${L.n.id} (${L.n.fr}): ${der}/${n} ✅`);
 const s=LECONS.find(x=>score[x.k]==null);$('suite').hidden=!s;if(s){$('suite').textContent=t.suite(s.n[l]);$('suite').onclick=()=>commence(s)}$('retour').textContent=t.ret}
function fete(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('conf'),x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,P=[...Array(110)].map(()=>({x:W/2,y:H*.22,a:Math.random()*6.28,v:3+Math.random()*8,r:3+Math.random()*5,c:['#d2a48c','#f7f2ee','#5fbf8b','#ff62bd','#ffd23f'][Math.random()*5|0],s:Math.random()*.3}));c.hidden=false;let n=0;P.forEach(p=>{p.vx=Math.cos(p.a)*p.v;p.vy=Math.sin(p.a)*p.v-4});
 (function f(){x.clearRect(0,0,W,H);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.18;p.vx*=.985;p.a+=p.s;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()}if(++n<170)requestAnimationFrame(f);else c.hidden=true})()}
$('nom').oninput=e=>ecr('nom',e.target.value);$('lang').onclick=()=>{l=l==='id'?'fr':'id';accueil()};
$('ferme').onclick=()=>{history.state&&history.state.q?history.back():(stop(),accueil())};$('retour').onclick=()=>{accueil();$('h').focus({preventScroll:true})};addEventListener('popstate',()=>{stop();accueil()});
if(history.state&&history.state.q)history.replaceState(null,'');accueil();
