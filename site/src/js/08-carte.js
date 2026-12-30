/* ---------- LB.carte : la carte des Flèches, brodée (planche validée : docs/planches/carte-monde.html) ----------
   Au Hub seulement (10-hub.js) : le bouton « Carte », et l'ouverture à l'arrivée quand une tour vient de s'ouvrir : le paquet de soie se dénoue, la brume s'ouvre sur la zone, le chemin se coud et le petit Veilleur le suit, la carte reste un instant puis se fond sur le Hub.
   Rien n'est chargé avec la page : l'image, la brume, les noms et les trajets sont dans carte.js (racine du site, build/build_site.py), pris à l'ouverture et rendus à la fermeture. La tour du centre n'y est pas : le Hub la prête (o.sept), seulement quand elle s'est montrée.
   Temps : la table T de la scène. Pièces reprises : LB.laiton et LB.signe (le sceau), LB.drawWatcher (le Veilleur brodé). Aucun Math.random. */
LB.carte=(()=>{
const MAX=7;   /* six tours dans l'image ; la septième, au centre, prêtée par le Hub */
/* toutes les toiles d'une ouverture, rendues à la fermeture : la mémoire n'attend pas le ramassage du navigateur (une soixantaine de Mo) */
let TOILES=[];const toileDe=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;TOILES.push(e);return e};
const FONDU=500;   /* ms : au Hub, la carte se referme en douceur */
let cur=null,CSS=null;
/* le sceau de laiton : disque, jante et signe des Veilleurs, pièces communes */
const sceau=()=>{const e=toileDe(192,192),c=e.getContext('2d'),L=LB.laiton.de(['#160f08','#3d2d14','#70582b','#9c7f45','#c8ac70']),R=90,TAU=Math.PI*2;c.translate(96,96);
 L.jante(c,(t,k)=>{const a=t*TAU,q=R*.9*(1-k);return[Math.cos(a)*q,Math.sin(a)*q]},56,[[0,1,0]],{v:.44,sd:3,taches:7});L.bord(c,R,{v:.5,sd:5,n:56});LB.signe.forge(c,0,4,5.4,(v,a)=>L.T('laiton',v,a),{v:.7,e:1.6});return e};
/* le Veilleur du joueur (lui ou elle), tourné à droite et à gauche comme au jeu, recadré : 220 px de haut ; ax, ay ses pieds, lx, ly sa lanterne */
const veilleurs=(femme,q)=>{const dir=q==='d'?1:-1,W=900,e=toileDe(W,W),c=e.getContext('2d',{willReadFrequently:true});c.translate(450,700);c.scale(dir*3,3);const R=LB.drawWatcher(c,0,0,'idle',.4,{femme:femme?1:0,far:dir<0,id:'carte-'+q});
 const d=c.getImageData(0,0,W,W).data;let x0=W,y0=W,x1=0,y1=0;for(let y=0;y<W;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>200){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
 const s=220/(y1-y0||1),m=16,w=Math.ceil((x1-x0)*s)+2*m,h=220+2*m,img=toileDe(w,h);img.getContext('2d').drawImage(e,x0,y0,x1-x0,y1-y0,m,m,(x1-x0)*s,220);const px=v=>(v-x0)*s+m,py=v=>(v-y0)*s+m;
 return{img,w,h,ax:px(450),ay:py(700),lx:px(450+R.lx*dir*3),ly:py(700+R.ly*3)}};
/* broder tout d'un bloc figeait le Hub plus d'une seconde : L, une pièce par image, puis fin() ; rend de quoi arrêter */
const parImage=(L,fin,ms)=>{let r=0,i=0;const pas=()=>{const t=performance.now();while(i<L.length&&performance.now()-t<(ms||8))L[i++]();r=requestAnimationFrame(i<L.length?pas:fin)};r=requestAnimationFrame(pas);return()=>cancelAnimationFrame(r)};
/* carte.js, puis ses images ; rien n'est gardé après la fermeture */
const charge=(racine,fait,rate)=>{const s=document.createElement('script');s.src=racine+'carte.js';s.onerror=()=>{s.remove();rate()};
 s.onload=()=>{const A=window.LB_CARTE;delete window.LB_CARTE;s.remove();if(!A)return rate();const img=u=>new Promise((ok,non)=>{const e=new Image();e.onload=()=>ok(e);e.onerror=non;e.src=u});
  Promise.all([img(A.fond),Promise.all(Object.keys(A.brume).map(z=>Promise.all(A.brume[z].map(img)).then(l=>[z,l]))),document.fonts&&document.fonts.load?document.fonts.load('800 20px "Alegreya SC"').catch(()=>{}):0])
   .then(([fond,brume])=>fait(fond,Object.fromEntries(brume),A.data),rate)};document.head.appendChild(s)};
/* à l'arrivée au Hub, la carte due se charge d'avance ; tout est rendu à la fermeture */
let PRE=null;const precharge=racine=>PRE||(PRE=new Promise((ok,non)=>charge(racine,(...a)=>ok(a),()=>{PRE=null;non()})));
const style=()=>{if(CSS)return;CSS=document.createElement('style');CSS.textContent='#lbCarte{position:fixed;inset:0;z-index:130;touch-action:none;animation:lbcarte .3s ease}#lbCarte.part{opacity:0;transition:opacity '+FONDU+'ms ease;pointer-events:none}#lbCarte canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .45s ease}#lbCarte.pret canvas{opacity:1}#lbCarte.sans canvas{transition:none}'+
 '#lbCarte .mbtn{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:max(12px,env(safe-area-inset-right,0px));width:56px;height:48px;padding:0;cursor:pointer}#lbCarte .mbtn svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}@keyframes lbcarte{from{opacity:0}}'+
 '';document.head.appendChild(CSS)};
/* la tour du centre en peinture sur soie, sur le gabarit de la pièce prêtée par le Hub : des lavis, puis le filet d'or. Peinte par le code, jamais posée dans l'image. */
const peinte7=src=>{const W=src.width,H=src.height,e=toileDe(W,H),g=e.getContext('2d');g.scale(W/579,H/1218);let a=4177;const h=()=>(a=a*48271%2147483647)/2147483647;
 const chem=(P,l)=>{g.beginPath();if(l){g.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length-1;i++)g.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);g.lineTo(...P[P.length-1])}else P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p))};
 /* un lavis : un ton clair au cœur, plus soutenu au bord, des flaques de pigment */
 const lavis=(P,clair,dense,l)=>{const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);g.save();chem(P,l);g.closePath();g.fillStyle=clair;g.fill();g.clip();g.strokeStyle=dense;for(const [w,al] of [[26,.22],[14,.3],[5,.45]]){g.lineWidth=w;g.globalAlpha=al;g.stroke()}
  for(let i=0,n=(x1-x0)*(y1-y0)/230|0;i<n;i++){const x=x0+h()*(x1-x0),y=y0+h()*(y1-y0),r=4+h()*11;g.globalAlpha=.05+h()*.09;g.fillStyle=h()<.5?dense:'#c3cdee';g.beginPath();g.ellipse(x,y,r,r*(.5+h()*.5),h()*3,0,Math.PI*2);g.fill()}g.restore()};
 /* le volume rond : l'ombre tourne sur la droite */
 const rond=(P,om)=>{const X=P.map(p=>p[0]),x0=Math.min(...X),x1=Math.max(...X),d=g.createLinearGradient(x0,0,x1,0);[[0,.16],[.14,0],[.3,0],[.55,.18],[.76,.5],[1,.7]].forEach(([u,al])=>d.addColorStop(u,'rgba('+om+','+al+')'));chem(P);g.closePath();g.fillStyle=d;g.fill()};
 /* le filet d'or mat : il s'affine et se perd par endroits */
 const filet=(P,w,l,al=1)=>{let Q=P;if(l){Q=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];for(let k=0;k<10;k++){const t=k/10;Q.push([0,1].map(j=>.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t*t+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t**3)))}}Q.push(P[P.length-1])}
  g.lineCap='round';g.strokeStyle='#a48c62';let s=h()*60;for(let i=1;i<Q.length;i++){const p=Q[i-1],q=Q[i],L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.ceil(L/7));for(let k=0;k<n;k++){s+=L/n;g.globalAlpha=al*Math.max(.25,Math.min(1,1.1+Math.sin(s/67)*Math.sin(s/29)));g.lineWidth=w*(.85+.3*Math.sin(s/41));g.beginPath();g.moveTo(p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n);g.lineTo(p[0]+(q[0]-p[0])*(k+1)/n,p[1]+(q[1]-p[1])*(k+1)/n);g.stroke()}}g.globalAlpha=1};
 const arc=(x,y,w,ht)=>{const P=[[x-w/2,y],[x-w/2,y-ht+w/2]];for(let i=1;i<12;i++){const t=Math.PI+Math.PI*i/12;P.push([x+Math.cos(t)*w/2,y-ht+w/2+Math.sin(t)*w*.62])}P.push([x+w/2,y-ht+w/2],[x+w/2,y]);return P};
 const socle=[[236,590],[352,590],[372,720],[396,860],[440,1060],[150,1060],[192,860],[218,720]];lavis(socle,'#68769f','#2c3260');rond(socle,'22,26,62');
 for(const P of [[[222,700],[192,860],[160,1040],[214,1040],[236,860],[250,640]],[[362,700],[396,860],[430,1040],[374,1040],[354,860],[338,640]]])lavis(P,'#606ea0','#2e3666');
 const fut=[[228,372],[352,372],[346,480],[352,592],[290,602],[236,592],[232,480]];lavis(fut,'#6c7aac','#303868');rond(fut,'24,28,66');
 for(const x0 of [222,326]){const P=[[x0,372],[x0+28,372],[x0+26,506],[x0+14,524],[x0+2,506]];lavis(P,'#ece4d6','#a8a0aa');filet([...P,P[0]],2.6,0,.75)}
 const lant=[[212,230],[368,230],[362,350],[218,350]];lavis(lant,'#b0c0e8','#626ea6');rond(lant,'52,60,118');
 for(const [x,w] of [[240,34],[290,44],[340,34]]){const P=arc(x,344,w,96);lavis(P,'#e2e8fa','#b6c0e2');filet(P,3.2)}
 lavis(arc(290,314,28,48),'#f4cc80','#aa7852');
 const balc=[[202,344],[290,338],[378,344],[366,392],[290,400],[214,392]];lavis(balc,'#bcc8ec','#6e7cb2');rond(balc,'56,64,120');g.fillStyle='rgba(66,76,130,.8)';for(let x=224;x<366;x+=16)g.fillRect(x-3,354,6,28);
 const dome=[[212,226],[226,176],[258,148],[290,140],[322,148],[354,176],[368,226]];lavis([...dome,[290,238]],'#4a64b0','#1c2868');
 lavis([[208,206],[372,206],[368,236],[212,236]],'#808cbe','#424c84');for(const x of [214,252,292,332,366])lavis([[x-7,214],[x,168],[x+7,214]],'#92a0d0','#50609c');
 for(const [x,y,ht] of [[290,772,60],[262,744,34],[318,648,30],[280,704,30],[258,548,28],[288,500,30],[322,462,28]]){const grand=ht>50,P=arc(x,y,grand?30:16,ht);lavis(P,grand?'#e6ecfa':'#14162e',grand?'#aab4da':'#0c0e20');if(grand)filet(P,3)}
 filet(dome,3.8,1);filet([[290,140],[290,206]],2.6);filet([[208,234],[290,242],[372,234]],3.6,1);filet([[218,236],[220,344]],3.2);filet([[362,236],[360,344]],2.8);
 filet([[202,346],[290,338],[378,346]],3.4,1);filet([[214,392],[290,402],[366,392]],3.4,1);filet([[234,394],[232,480],[238,590]],3.6,1);filet([[346,394],[348,480],[350,590]],2.8,1);filet([[234,592],[290,604],[350,592]],3.2,1);
 filet([[234,594],[218,720],[192,860],[172,960]],3.8,1);filet([[350,594],[372,720],[396,860],[420,960]],3,1);filet([[250,640],[236,860],[216,990]],2.4,1,.7);filet([[338,640],[354,860],[372,990]],2.2,1,.6);
 /* le pied se fond dans la mer de nuages */g.globalCompositeOperation='destination-out';const f=g.createLinearGradient(0,880,0,1060);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'#000');g.fillStyle=f;g.fillRect(0,880,579,340);return e};
/* o = {pose : voir plus bas, n : la zone atteinte, arrivee : à l'arrivée au Hub (sans bouton, un appui passe), sept : la tour du centre {img, ax, ay, k : échelle, pts, centre, debout}, onPret : la première image est montrée (27-seuil.js y retire la soie posée), onPart : dès que la carte commence à se retirer, racine : '' au Hub, '../' dans un chapitre, attend : dans une tour, attend(pret) est appelé une fois la carte immobile (27-seuil.js) et elle reste tant que pret() n'a pas été appelé ; un appui l'amène à sa fin, onFin : à la fin de l'ouverture ou d'un appui, onFerme} ; rend {ferme, passe} */
/* t0 : le dépliage commence à cet instant (s) ; la soie posée au Hub (o.pose) est la première image à POSE_AT : paquet noué à la première visite, paquet qui se déroule ensuite. La page de la tour reprend à cet instant, pour que sa première image soit la même */
const POSE_AT={neuf:.3,revu:.2};
const CALME=400;   /* le calme compte depuis la première image de la soie posée (o.depuis) : la page qui lit son code montre déjà la soie immobile, ce temps vaut calme ; sans soie posée, depuis l'ouverture. Un seul réglage : o.depuis (27-seuil.js) */
/* ms : dans une tour, un temps calme avant la carte (Kevin, 29 déc. : « faudrait un petit délais ») ; la broderie en fait partie */
const PARAIT=250;   /* ms : la toile vient d'apparaître (elle se fond en 450 ms), le dépliage peut commencer sans perdre ses premières images */
const SON_VOL=1.6;   /* niveau du bruit de soie (bus effets) : mesuré face à la musique du Hub × 0,42 */
function ouvre(o){
 if(cur)return cur;style();const n=Math.max(1,Math.min(o.sept?MAX:MAX-1,o.n||1)),box=document.createElement('div');box.id='lbCarte';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
 const cv=document.createElement('canvas');box.appendChild(cv);let btn=null,sc=null,mort=false;const lang=()=>{const t=LB._('Map','Carte');box.setAttribute('aria-label',t);if(btn){btn.setAttribute('aria-label',LB._('Back','Retour'))}if(sc)sc.langue(LB.lang.cur)};
 const joue=!!o.arrivee,ne=o.depuis!=null?o.depuis:performance.now();let lan=null;
 if(!joue){btn=document.createElement('button');btn.type='button';btn.className='tpill mbtn';btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';btn.addEventListener('click',()=>self.ferme());box.appendChild(btn)}
 if(joue)box.className=o.t0?'arrivee sans':'arrivee';if(o.pose){box.style.visibility='hidden';box.style.pointerEvents='none'}document.body.appendChild(box);lang();
 /* le bruit de la soie, une fois par ouverture (29 déc.) : il part avec le dépliage, à la première image montrée, jamais pendant que la carte se brode */let q=0;const son=()=>{if(mort||!LB.audio||!LB.audio.has)return;if(LB.audio.has('carte')){try{LB.audio.play('carte',{vol:SON_VOL})}catch(e){}}else if(o.attend&&q++<8)setTimeout(son,40)};
 /* o.pose(canvas) : la première image (la soie pliée, posée là) est rendue à cette fonction, puis tout est rendu : rien ne s'affiche, rien ne joue (le Hub s'en sert pour poser la carte à l'appui sur « Entrer », 10-hub.js) */const pose=()=>{if(mort)return;sc.S.t=POSE_AT[o.revu?'revu':'neuf'];sc.retaille();try{o.pose(cv)}catch(e){LB.journal.note(e)}self.ferme()};
 const taille=()=>{if(sc)sc.retaille()};addEventListener('resize',taille);
 let part=false,pret=!o.attend,voulu=false;const lache=()=>{if(pret)return;const t0=performance.now(),id=setTimeout(()=>{if(lan&&!mort&&!lan.finie)lan.montre()},LB.VEILLE.apres);if(LB.veilleuse){lan=LB.veilleuse(box);lan.avance(0)}
  o.attend(()=>{pret=true;clearTimeout(id);if(lan)lan.pleine();setTimeout(()=>fin(),voulu||!sc?0:Math.max(0,(o.revu?.25:sc.tient)*1000-performance.now()+t0))},k=>{if(lan&&!pret)lan.avance(k)})},
  fin=vu=>{if(mort||part)return;if(vu===false)pret=true;if(!pret){voulu=true;if(sc)sc.fige();return}const clot=()=>{self.ferme();if(o.onFin)o.onFin(vu!==false)};   /* vu : false seulement si carte.js manque */
  if(!joue||vu===false)return clot();part=true;box.classList.add('part');if(o.onPart)o.onPart();setTimeout(clot,FONDU)};   /* vu : false seulement si carte.js manque */
 const self=cur={ferme(){if(mort)return;mort=true;cur=null;PRE=null;libere(!!o.garde&&!self.sansGarde);if(sc)sc.ferme();if(lan)lan.rend();cv.width=cv.height=0;for(const e of TOILES)LB.mem.zero(e);TOILES=[];box.remove();removeEventListener('resize',taille);if(o.onFerme)o.onFerme()},passe:fin,langue:lang,ouverte:()=>!mort,part:()=>part,joue};
 if(joue)box.addEventListener('pointerdown',fin);
 if(btn)try{btn.focus({preventScroll:true})}catch(e){}
 if(o.sept)o={...o,sept:{...o.sept,img:peinte7(o.sept.img)}};
 precharge(o.racine||'').then(([fond,brume,data])=>{if(mort)return;const femme=LB.heroine();const B={sceau:null,veil:{},sept:o.sept||null},avant=['d','g'].map(q=>()=>{B.veil[(femme?'f':'h')+q]=veilleurs(femme,q)});if(joue)avant.push(()=>{B.sceau=sceau()});sc=scene(cv,fond,brume,data,B);sc.S.femme=femme;box.dataset.cousu=sc.deja(n).join();   /* lu par tests/carte.js */sc.onFin=()=>fin();if(o.attend)sc.onFixe=lache;if(voulu)sc.fige();
  sc[joue?'ouvre':'montre'](n,LB.lang.cur,avant,part=>o.pose?pose():setTimeout(()=>requestAnimationFrame(()=>{if(mort)return;box.classList.add('pret');if(o.onPret)o.onPret();if(!part)return son();setTimeout(()=>requestAnimationFrame(()=>{if(mort)return;son();part()}),PARAIT)}),o.attend?Math.max(0,CALME-performance.now()+ne):0),!!o.revu,o.t0||0,o.tranche)},joue?()=>fin(false):()=>self.ferme());
 return self}
/* les couches brodées (fond, trajets, titre, bordures), gardées d'une scène à l'autre et sur l'appareil (IndexedDB, clé = version du code et des images de la carte) : la page d'une tour les reprend au lieu de les broder ; absent, refusé ou d'une autre version : on les refait, comme avant */
const CACHE={ec:1,fond:{},trajet:{},titre:{},brd:null,stock:{},stockBrd:{},sauve:{}};
const VC='@@VCARTE@@',BD='lb-carte-couches';let BDP=null,BDKO=false;
const bd=()=>BDKO||!window.indexedDB?Promise.reject(new Error('sans stockage')):BDP||(BDP=new Promise((ok,non)=>{try{const r=indexedDB.open(BD,1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=()=>non(r.error)}catch(e){non(e)}}).catch(e=>{BDKO=true;throw e}));
const req=r=>new Promise((ok,non)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>non(r.error)});
const aSauver=()=>{const L=[],un=(k,c,m)=>{if(c&&c.getContext&&!CACHE.sauve[k])L.push([k,c,m])};
 for(const n in CACHE.fond)un('fond|'+n,CACHE.fond[n],{});for(const k in CACHE.trajet)un('trajet|'+CACHE.ec+'|'+k,CACHE.trajet[k],{});for(const l in CACHE.titre)un('titre|'+l,CACHE.titre[l],{});
 if(CACHE.brd&&CACHE.brd.length>=4)CACHE.brd.forEach((b,i)=>un('brd|'+CACHE.brd.cle+'|'+i,b.c,{x:b.x,y:b.y,w:b.w,h:b.h}));return L};
/* garde ce qui est prêt et pas encore gardé (max pièces par appel, pour ne pas saccader le Hub) ; rend le nombre gardé */
const sauve=max=>{if(BDKO||!window.indexedDB)return Promise.resolve(0);const L=aSauver().slice(0,max||99);if(!L.length)return Promise.resolve(0);L.forEach(([k])=>{CACHE.sauve[k]=1});
 return Promise.all(L.map(([k,c,m])=>new Promise(ok=>{try{c.toBlob(b=>ok(b?[k,b,m]:null),'image/webp',1)}catch(e){ok(null)}}))).then(R=>bd().then(db=>new Promise((ok,non)=>{const t=db.transaction('c','readwrite'),o=t.objectStore('c');
   o.delete(IDBKeyRange.upperBound(VC+'|',true));o.delete(IDBKeyRange.lowerBound(VC+'|\uffff',true));let n=0;R.forEach((x,i)=>{if(x){o.put({b:x[1],m:x[2]},VC+'|'+x[0]);n++}else delete CACHE.sauve[L[i][0]]});t.oncomplete=()=>ok(n);t.onerror=t.onabort=()=>non(t.error)}))).catch(()=>{L.forEach(([k])=>{delete CACHE.sauve[k]});return 0})};
/* à la fermeture les toiles sont rendues (LB.mem.zero) : ce qui est prêt est d'abord pris en photo pour l'appareil (garde), puis retiré des couches partagées */
const libere=garde=>{if(garde)try{sauve()}catch(e){}for(const k of ['fond','trajet','titre'])for(const q in CACHE[k])if(CACHE[k][q].getContext)delete CACHE[k][q];if(CACHE.brd&&CACHE.brd[0]&&CACHE.brd[0].c.getContext)CACHE.brd=null};
/* reprend ce qui est gardé pour la tour n : rend quand c'est décodé (jamais d'erreur : sans rien, la scène brode comme avant) */
const couches=(n,lang)=>bd().then(db=>{const o=db.transaction('c').objectStore('c'),P=VC+'|',R=k=>IDBKeyRange.bound(P+k+'|',P+k+'|\uffff');
 return Promise.all([req(o.get(P+'fond|'+n)),req(o.get(P+'titre|'+lang)),req(o.getAllKeys(R('trajet'))),req(o.getAll(R('trajet'))),req(o.getAllKeys(R('brd'))),req(o.getAll(R('brd')))])}).then(([f,t,tk,tv,bk,bv])=>{
 const dec=(rec,fait)=>createImageBitmap(rec.b).then(fait);const L=[];
 if(f&&!CACHE.fond[n])L.push(dec(f,e=>{CACHE.fond[n]||(CACHE.fond[n]=e)}));if(t&&!CACHE.titre[lang])L.push(dec(t,e=>{CACHE.titre[lang]||(CACHE.titre[lang]=e)}));
 tk.forEach((k,i)=>{const [ec,z]=String(k).slice(VC.length+8).split('|');if(CACHE.stock[ec]&&CACHE.stock[ec][z])return;L.push(dec(tv[i],e=>{(CACHE.stock[ec]=CACHE.stock[ec]||{})[z]=e;if(+ec===CACHE.ec&&!CACHE.trajet[z])CACHE.trajet[z]=e}))});
 bk.forEach((k,i)=>{const [cle,j]=String(k).slice(VC.length+5).split('|');if(CACHE.stockBrd[cle]&&CACHE.stockBrd[cle][+j])return;L.push(dec(bv[i],e=>{const A=CACHE.stockBrd[cle]=CACHE.stockBrd[cle]||Object.assign([],{cle:+cle});A[+j]={c:e,...bv[i].m}}))});
 return Promise.all(L).then(()=>{for(const c in CACHE.stockBrd){const A=CACHE.stockBrd[c];if(!(A[0]&&A[1]&&A[2]&&A[3]))delete CACHE.stockBrd[c]}})}).then(()=>1,()=>0);
/* la scène : une toile cv, l'image de la carte IMG, la brume FOG[zone] (deux moitiés), D les noms et trajets (carte.js), BTN le sceau et le Veilleur. Coordonnées 2400 x 1500. */
function scene(cv,IMG,FOG,D,BTN){const W=2400,H=1500,TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,ease=u=>u*u*(3-2*u),lp=(a,b,u)=>a+(b-a)*u,
T={blason:[190,1330,130,190,185],mer:[1268,712,560,230],merSrc:[1200,712,330,150],   /* merSrc : des nuages seuls, sans rempart ni tour, sinon leurs doubles flottent */pied:34,noeud:.62,roule:1.45,br0:1.4,brume:1.3,fil0:2.45,titre:112,filMin:1.7,vit:290,bout:.1,cam0:1.4,cam:1.6,tient:1.5,dpr:1.5,zoom:2.6,vite:1.5},doux=u=>{u=cl(u);return u*u*u*(u*(6*u-15)+10)};
const P7=BTN.sept,LEGS={...D.legs},CENTRE={...D.centre},NOMS=D.noms,DEBOUT={...D.debout};if(P7){LEGS[7]=P7.pts;CENTRE[7]=P7.centre;DEBOUT[7]=P7.debout}
/* la traversée qui se joue dans un chapitre (D.suite) : cachée tant que sa tour est la dernière, déjà cousue à l'ouverture de la suivante, et ensuite (Kevin) */
const SUITE=D.suite||{};for(const z in SUITE)LEGS[z+'s']=SUITE[z];const deja=n=>{const L=[];for(let z=1;z<n;z++){L.push(z);if(SUITE[z])L.push(z+'s')}return L};
const courbe=P=>{const L=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],d=P[i+1],e=P[Math.min(P.length-1,i+2)];for(let k=0;k<24;k++){const t=k/24,f=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t);L.push([f(0),f(1)])}}L.push(P[P.length-1]);return L};
/* ---------- UNE SEULE RECETTE DE BRODERIE : titre, bordure, chemin, Veilleur ----------
   Brins de même taille (u = px de la toile par px d'écran à plat), même or terni, même lumière (en haut à gauche), même ombre courte.
   m : toile dont l'alpha est la forme ; couleurs : true garde les teintes de m (le Veilleur), sinon l'or. La direction des brins suit la forme (en travers de chaque trait). */
const OR=[163,128,61],hasard=(x,y)=>((x*7+y*13)%9)/9;
const broder=(m,u,couleurs,sansOmbre,uni)=>{   /* uni : un seul or quel que soit l'angle du brin (le chemin) */const w=m.width,h=m.height,S=m.getContext('2d').getImageData(0,0,w,h).data,D=new Float32Array(w*h);for(let i=0;i<w*h;i++)D[i]=S[i*4+3]>110?1e4:0;
 for(let y=1;y<h;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(D[i])D[i]=Math.min(D[i],D[i-1]+1,D[i-w]+1,D[i-w-1]+1.41,D[i-w+1]+1.41)}
 for(let y=h-2;y>=0;y--)for(let x=w-2;x>0;x--){const i=y*w+x;if(D[i])D[i]=Math.min(D[i],D[i+1]+1,D[i+w]+1,D[i+w+1]+1.41,D[i+w-1]+1.41)}
 const at=(x,y)=>D[Math.max(0,Math.min(h-1,y))*w+Math.max(0,Math.min(w-1,x))],b=toileDe(w,h),q=b.getContext('2d');q.drawImage(m,0,0);q.globalCompositeOperation='source-in';
 if(couleurs){q.globalCompositeOperation='source-over';q.clearRect(0,0,w,h);q.drawImage(m,0,0)}else{q.fillStyle='rgb('+OR+')';q.fillRect(0,0,w,h)}
 q.globalCompositeOperation='source-atop';q.lineCap='round';const pas=Math.max(1.3,.5*u),L=.95*u,R=Math.max(3,Math.round(1.4*u)),J=Math.max(2,Math.round(R/3)),d1=Math.max(1,Math.round(.4*u));
 for(let y=pas/2;y<h;y+=pas)for(let x=pas/2;x<w;x+=pas){const X=Math.round(x),Y=Math.round(y);if(!at(X,Y))continue;let sx=0,sy=0;for(let v=-R;v<=R;v+=J)for(let z=-R;z<=R;z+=J){const gx=at(X+z+d1,Y+v)-at(X+z-d1,Y+v),gy=at(X+z,Y+v+d1)-at(X+z,Y+v-d1),a=2*Math.atan2(gy,gx),n=Math.hypot(gx,gy);sx+=Math.cos(a)*n;sy+=Math.sin(a)*n}
  const a=Math.atan2(sy,sx)/2,ex=Math.cos(a)*L,ey=Math.sin(a)*L,soie=uni?.5:Math.pow(Math.abs(Math.sin(a-.75)),2),g=hasard(X,Y),k=.8+.5*soie+.3*g,i=(Y*w+X)*4,C=couleurs?[S[i]*1.12+8,S[i+1]*1.12+8,S[i+2]*1.12+14]:OR;
  /* chaque brin : son sillon sombre, puis son dos au jour */for(const [f,l] of [[.55,.44],[1.14,.24]]){q.lineWidth=Math.max(.7,l*u);q.strokeStyle='rgb('+[C[0]*k*f,C[1]*k*f,C[2]*k*f].map(v=>Math.min(255,Math.round(v)))+')';q.beginPath();q.moveTo(X-ex,Y-ey);q.lineTo(X+ex,Y+ey);q.stroke()}}
 /* le relief : le haut au jour, le bas dans l'ombre, un bord sombre d'un brin */const bord=toileDe(w,h),o=bord.getContext('2d');o.drawImage(b,0,0);o.globalCompositeOperation='source-atop';o.fillStyle='rgba(255,236,180,.3)';o.fillRect(0,0,w,h);o.globalCompositeOperation='destination-out';o.drawImage(m,(uni?.36:.28)*u,(uni?.36:.45)*u);q.drawImage(bord,0,0);
 if(sansOmbre)return b;const e=toileDe(w,h),p=e.getContext('2d');p.shadowColor='rgba(2,3,14,.85)';p.shadowBlur=.7*u;p.shadowOffsetX=.45*u;p.shadowOffsetY=.85*u;p.drawImage(b,0,0);return e};

/* un trajet : des points de fil d'or, posés un à un jusqu'à la part u */
/* le modèle : les points qui sortent d'Aelwid à la tour I (Kevin). EC = cadre de la tour I / échelle : même taille à l'écran et même creux sombre à toutes les tours */
let EC=CACHE.ec;const POINTS={},maille=k=>{const e=Math.round(100*cadre(1).k/k)/100;if(e!==EC){EC=CACHE.ec=e;for(const q in POINTS)delete POINTS[q];for(const q in LEGB)delete LEGB[q];COUT=null;const st=CACHE.stock[e];if(st)for(const q in st)LEGB[q]=st[q]}},
 points=k=>{if(POINTS[k])return POINTS[k];const S=[];for(const P of LEGS[k]||[]){const L=courbe(P);let d=0,a=L[0];for(let i=1;i<L.length;i++){d+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(a&&d>=15*EC){S.push([a,L[i]]);a=null;d=0}else if(!a&&d>=4.5*EC){a=L[i];d=0}}}return POINTS[k]=S};
/* le chemin est cousu : chaque point sort d'un petit trou, bombe et brille au milieu, replonge ; l'étoffe se fronce à peine */
const poly=(g,P,t)=>{g.fillStyle=t;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill()};
const point=(g,a,b,G)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,P=(u,v)=>[a[0]+dx*u+nx*v,a[1]+dy*u+ny*v],
 F=(k,ox,oy)=>{const A=[],D=[];for(let i=0;i<=8;i++){const u=i/8,e=k*G*Math.pow(Math.sin(Math.PI*(.03+.94*u)),.35);A.push(P(u,e));D.unshift(P(u,-e))}return[...A,...D].map(([x,y])=>[x+ox*G,y+oy*G])};
 /* les deux bouts plongent */for(const q of [a,b]){g.fillStyle='rgba(3,4,16,.45)';g.beginPath();g.arc(q[0],q[1],1.9*G,0,TAU);g.fill()}
 poly(g,F(2,.5,1.5),'rgba(5,6,20,.5)');poly(g,F(1.8,0,0),'#a8853f');poly(g,[P(.18,0),P(.5,-1.2*G),P(.82,0),P(.5,-.1*G)],'rgba(236,212,146,.75)')};
const fil=(g,k,u,G,cuit)=>{const S=points(k),n=Math.floor(S.length*u),B=trajet(k);if(n<=(cuit||0))return;g.save();g.beginPath();for(let i=cuit||0;i<n;i++){const [a,b]=S[i],x=Math.min(a[0],b[0])-6,y=Math.min(a[1],b[1])-6;g.rect(x,y,Math.abs(a[0]-b[0])+14,Math.abs(a[1]-b[1])+16)}g.clip();g.drawImage(B,0,0,W,H);g.restore()};
const aiguille=(g,k,u,G0)=>{const S=points(k),N=S.length*u,n=Math.floor(N),G=G0*1.6;
 if(u>0&&u<1){/* l'aiguille d'or : elle pique dessus dessous et tire le fil */const f=N-n,[a,b]=S[Math.min(n,S.length-1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,tx=dx/l,ty=dy/l,h=Math.sin(Math.PI*f)*22*G,x=a[0]+dx*f,y=a[1]+dy*f,an=Math.atan2(dy,dx)+(f-.5)*1.3,ca=Math.cos(an),sa=Math.sin(an),E=[x,y-h],T=[x+ca*34*G,y-h+sa*34*G],Q=[E[0]-ca*4*G,E[1]-sa*4*G];
  g.lineCap='round';for(const [col,w] of [['rgba(5,6,20,.6)',4],['#b38a45',2.4],['#f2dca0',.8]]){g.strokeStyle=col;g.lineWidth=w*G;g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+Q[0])/2-ty*7*G,(a[1]+Q[1])/2+tx*7*G,Q[0],Q[1]);g.stroke()}
  g.fillStyle='rgba(3,4,16,.35)';g.beginPath();g.ellipse(x+ca*14*G,y+5*G,20*G,2.5*G,an,0,TAU);g.fill();
  poly(g,[[E[0]-ca*9*G+sa*2.6*G,E[1]-sa*9*G-ca*2.6*G],T,[E[0]-ca*9*G-sa*2.6*G,E[1]-sa*9*G+ca*2.6*G]],'#c9a45c');poly(g,[[E[0]-ca*9*G+sa*2.6*G,E[1]-sa*9*G-ca*2.6*G],T,[E[0]-ca*9*G,E[1]-sa*9*G]],'#fbeab8');g.fillStyle='#2a1c10';g.beginPath();g.ellipse(E[0]-ca*4*G,E[1]-sa*4*G,3.2*G,1.1*G,an,0,TAU);g.fill()}};
/* les points finis sont cuits dans un calque, un par un ; seul le point en cours vit */
/* chaque trajet, brodé une fois avec la même recette, puis découvert point après point */
const LEGB=CACHE.trajet,trajet=k=>LEGB[k]||(LEGB[k]=(()=>{const m=toileDe(1600,1000),q=m.getContext('2d');q.scale(2/3,2/3);q.lineCap='butt';q.strokeStyle='#000';q.lineWidth=5.6*EC;for(const [a,b] of points(k)){q.beginPath();q.moveTo(a[0],a[1]);q.lineTo(b[0],b[1]);q.stroke()}return broder(m,4.44*2/3*EC,false,false,true)})());
let COUT=null;const coutures=(g,n,uf,G)=>{const fin=Math.floor(points(n).length*uf),cle=n+'|'+EC+'|'+G.toFixed(3);if(!COUT||COUT.cle!==cle||COUT.fin>fin){COUT={cle,fin:0,cv:toileDe(1600,1000)};const q=COUT.cv.getContext('2d');q.scale(2/3,2/3);for(const z of deja(n))fil(q,z,1,G)}
 if(fin>COUT.fin){const q=COUT.cv.getContext('2d');fil(q,n,uf,G,COUT.fin);COUT.fin=fin}g.drawImage(COUT.cv,0,0,W,H);aiguille(g,n,uf,G)};
/* le titre, brodé au point de satin : des brins serrés en travers de chaque trait */
const TIT=CACHE.titre;const titre=l=>TIT[l]||(TIT[l]=(()=>{const t=l==='en'?'The Bound Spires':'Les Flèches liées',w=1240,h=260,m=toileDe(w,h),q=m.getContext('2d');q.font='800 136px "Alegreya SC",serif';const fs=Math.min(136,136*1180/q.measureText(t).width);q.font='800 '+fs+'px "Alegreya SC",serif';q.fillStyle=q.strokeStyle='#000';q.lineWidth=3;q.lineJoin='round';q.fillText(t,24,176);q.strokeText(t,24,176);return broder(m,w/(620*1.12)*4.44)})());
const FONDS=CACHE.fond,NEUF={};
/* la brume s'effiloche avant la bordure : un masque au bord déchiqueté, en mèches molles, mer visible tout autour (600 x 375 = un quart de la carte) */
let MQ=null;const masque=()=>MQ||(MQ=(()=>{const e=toileDe(600,375),q=e.getContext('2d');let g=31;const rnd=()=>(g=(g*16807)%2147483647)/2147483647;q.scale(.25,.25);
 q.filter='blur(9px)';q.fillStyle='#000';q.beginPath();q.ellipse(W/2,H/2,900,520,0,0,TAU);q.fill();q.fillRect(330,330,W-660,H-660);q.filter='none';
 const meche=(x,y,rx,ry)=>{q.save();q.translate(x,y);q.scale(rx,ry);const d=q.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,'rgba(0,0,0,1)');d.addColorStop(.5,'rgba(0,0,0,.85)');d.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=d;q.fillRect(-1,-1,2,2);q.restore()},
 /* des langues de brume, chacune à sa distance du bord : jamais un bord droit */creux=(t,p)=>34*Math.sin(t*.011+p)+22*Math.sin(t*.027+p*2.3);
 for(let x=330;x<W-300;x+=46){for(const [y,sg,p] of [[268,1,1],[H-268,-1,4]])meche(x+rnd()*30,y+sg*(creux(x,p)+rnd()*40),70+rnd()*90,50+rnd()*60)}
 for(let y=320;y<H-300;y+=44){for(const [x,sg,p] of [[268,1,2],[W-268,-1,5]])meche(x+sg*(creux(y,p)+rnd()*40),y+rnd()*30,65+rnd()*85,42+rnd()*52)}
 /* le Phare est au ras de la mer : une langue va le couvrir */meche(285,975,215,235);meche(270,985,190,200);
 /* de même au nord : ni la Flèche Hrim ni Naust ne pointent au-dessus */meche(1165,245,200,175);meche(1165,250,170,150);meche(1800,245,200,175);meche(1795,250,170,150);
 return e})());
const borner=e=>{const q=e.getContext('2d');q.save();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-in';q.drawImage(masque(),0,0,e.width,e.height);q.restore();return e};
const fond=n=>FONDS[n]||(FONDS[n]=(()=>{const e=toileDe(1600,1000),q=e.getContext('2d');q.scale(2/3,2/3);q.drawImage(IMG,0,0,W,H);const m=toileDe(1600,1000),k=m.getContext('2d');k.scale(2/3,2/3);for(let z=n+1;z<=6;z++)for(const f of FOG[z])k.drawImage(f,0,0,W,H);q.drawImage(borner(m),0,0,W,H);return e})());
let VOL=null;
/* les deux moitiés de la brume qui s'ouvre, à petite taille : elle est floue */
const neuf=n=>NEUF[n]||(NEUF[n]=(FOG[n]||[]).map(f=>{const e=toileDe(600,375);e.getContext('2d').drawImage(f,0,0,600,375);return e}));
const c=cv.getContext('2d'),S={mode:'carte',n:1,t:0,lang:'fr',cam:null,large:true};let raf=0,last=0,vw=1,vh=1,dpr=1;
/* la soie : la carte garde son échelle ; devant l'onde, l'étoffe est rassemblée en cinq plis obliques qui s'ouvrent l'un après l'autre */
let toile=null;
const PLIS=[[0,.17],[.17,.40],[.40,.53],[.53,.80],[.80,1]],NC=56;let NL=4;
/* l'état de l'étoffe au point s (0 à 1 en largeur) : q ouverture de son pli, v pente (- creux, + crête) */
const etat=(s,u)=>{let k=0;while(k<4&&s>PLIS[k][1])k++;const [a,b]=PLIS[k],l=(s-a)/(b-a),q=doux((u-.04-k*.135)/.42),f=u>.04+k*.135+.3?.05*Math.sin((u-k*.135)*26)*Math.max(0,1-u)*2.4:0;return{q,v:Math.sin(l*TAU)*(1-q+f),h:(.5-.5*Math.cos(l*TAU))*(1-q)}};
/* les nœuds de l'étoffe, rang par rang : le bas suit le haut avec un léger retard, les plis penchent */
function mailles(u,m){const x0=cv.width/2-W*m.k*dpr/2+(W/2-m.x)*m.k*dpr,y0=cv.height/2-H*m.k*dpr/2+(H/2-m.y)*m.k*dpr,Mw=W*m.k*dpr,Mh=H*m.k*dpr,R=[];
 for(let j=0;j<=NL;j++){const v=j/NL,uj=u>=1?1:cl(u-.07*v*(1-u)),pente=.15*(v-.5)*(1-doux(u)),P=[];let x=x0;
  for(let i=0;i<=NC;i++){const s=i/NC,e=etat(cl(s+pente*(i&&i<NC?1:0)),uj);if(i){const a=etat(cl((i-.5)/NC+pente),uj);x+=Mw/NC*Math.max(i===1||i===NC?.92:0,1-(1-a.q)*(.62+.33*Math.pow(Math.min(1,Math.abs(a.v)),2.2)))}P.push([Math.round(x),Math.round(y0+Mh*v-Mh*.035*e.h*(.6+.4*Math.sin(v*3+s*9))),e.v,e.q])}R.push(P)}
 if(serre>0){const g=v=>Math.exp(-v*v),cx=(R[0][0][0]+R[0][NC][0]+R[NL][0][0]+R[NL][NC][0])/4,cy=y0+Mh/2,ox=(cv.width/2-cx)*serre;
  R.forEach((L,j)=>{const v=j/NL,k=lp(1,.6,serre)*(1-.64*serre*g((v-.5)/.13)+.17*serre*(g((v-.33)/.09)+g((v-.67)/.09)));for(const p of L){p[0]=Math.round(cx+(p[0]-cx)*k+ox);p[1]=Math.round(cy+(p[1]-cy)*(1-.1*serre))}})}
 for(let q=0;q<6;q++)for(const L of R){let av=L[0][1];for(let i=1;i<NC;i++){const y=L[i][1];L[i][1]=(av+2*y+L[i+1][1])/4;av=y}}
 return{R,x0,y0,Mw,Mh}}
let serre=0;
const galon=(P,a)=>{c.save();c.globalAlpha=a;c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();/* sans contour : le galon porte son ombre sur la soie */c.shadowColor='rgba(8,9,24,.75)';c.shadowOffsetY=1.6*dpr;c.strokeStyle='#8a7042';c.lineWidth=2.2*dpr;c.stroke();c.shadowColor='transparent';c.setLineDash([1.6*dpr,3*dpr]);c.strokeStyle='#cdb071';c.lineWidth=1*dpr;c.stroke();c.restore()};
const contour=(R,d)=>{const P=[],x=(j,i)=>R[j][i][0]+(i===0?d:i===NC?-d:0);
 for(let i=0;i<=NC;i++)P.push([x(0,i),R[0][i][1]+d]);for(let j=1;j<NL;j++)P.push([x(j,NC),R[j][NC][1]]);for(let i=NC;i>=0;i--)P.push([x(NL,i),R[NL][i][1]-d]);for(let j=NL-1;j>0;j--)P.push([x(j,0),R[j][0][1]]);return P};
/* le cordon d'or, le fil du chemin : deux tours à la taille et une boucle ; s (secondes) : un brin est tiré, la boucle glisse, le nœud cède, le cordon tombe */
const bez=P=>{const L=[P[0]];for(let i=1;i+2<P.length;i+=3){const a=L[L.length-1];for(let k=1;k<=14;k++){const t=k/14,m=1-t,f=j=>m*m*m*a[j]+3*m*m*t*P[i][j]+3*m*t*t*P[i+1][j]+t*t*t*P[i+2][j];L.push([f(0),f(1)])}}return L};
/* un cordon torsadé, or terni : deux brins qui tournent en biais, aucun reflet continu */
const torsade=(L,w)=>{w*=dpr;c.lineCap='round';c.lineJoin='round';const tr=(col,l,dy)=>{c.strokeStyle=col;c.lineWidth=l;c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]+dy):c.moveTo(p[0],p[1]+dy));c.stroke()};tr('rgba(6,7,20,.6)',w+1.2*dpr,1.2*dpr);tr('#86672f',w,0);
 let d=0,n=0;for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l;d+=l;while(d>=2.3*dpr){d-=2.3*dpr;const q=1-d/l,x=a[0]+(b[0]-a[0])*q,y=a[1]+(b[1]-a[1])*q,h=w*.42,ex=(tx-ty)*h,ey=(ty+tx)*h;c.strokeStyle=n++%2?'#bc9a57':'#5a421c';c.lineWidth=1.1*dpr;c.beginPath();c.moveTo(x-ex,y-ey);c.lineTo(x+ex,y+ey);c.stroke()}}};
const gland=(p,an)=>{const d=dpr;c.save();c.translate(p[0],p[1]);c.rotate(an);c.lineCap='round';for(let i=-3;i<=3;i++){c.strokeStyle=i%2?'#a8873f':'#7a5c28';c.lineWidth=1*d;c.beginPath();c.moveTo(i*.5*d,3*d);c.quadraticCurveTo(i*1.3*d,8*d,i*1.9*d+(i%3)*d,(13+(i*i)%4)*d);c.stroke()}c.fillStyle='#86672f';c.beginPath();c.ellipse(0,2.5*d,3*d,3.6*d,0,0,TAU);c.fill();c.fillStyle='#5a421c';c.fillRect(-3*d,3.4*d,6*d,1.2*d);c.restore()};
/* le sceau de laiton, pendu au nœud (ou au brin qui glisse) par un court cordon : une image rigide qui tourne et tombe, jamais déformée */
const sceau=(p,s)=>{const d=dpr,im=BTN&&BTN.sceau;if(!im)return;const w=30*d,an=.1*Math.sin(s*9)*doux((s-.14)/.2)+.24*Math.sin((s-.37)*16)*cl((s-.37)/.12),x=p[0]+Math.sin(-an)*9*d,y=p[1]+Math.cos(an)*9*d;
 torsade([p,[x,y]],2.2);c.save();c.translate(x,y);c.rotate(an);c.shadowColor='rgba(2,3,14,.55)';c.shadowBlur=3*d;c.shadowOffsetX=2*d;c.shadowOffsetY=4*d;c.drawImage(im,-w/2,-2*d,w,w);c.restore()};
function cordon(R,s,derriere){const j=NL/2,a=R[j][0],b=R[j][NC],cx=(a[0]+b[0])/2,y=(a[1]+b[1])/2,d=dpr,h=Math.min((b[0]-a[0])/2+1.5*d,30*d),
 tire=doux((s-.14)/.2),f=cl((s-.56)/.42);if(f>=1)return;
 c.save();
 if(s<.37){if(derriere){for(const e of [-4,4])torsade(bez([[cx-h,y+e*d],[cx-h*.8,y+(e-8)*d],[cx+h*.8,y+(e-8)*d],[cx+h,y+e*d]]),2.6)}
 else{/* serré : deux tours qui épousent la taille, puis la boucle s'affaisse */
  const S=0;for(const e of [-4,4])torsade(bez([[cx-h,y+e*d],[cx-h*.6,y+(e+6)*d+S*.8],[cx+h*.6,y+(e+6)*d+S*(e>0?1.2:.6)],[cx+h,y+e*d+(e>0?S*.5:0)]]),3.2);
  const K=[cx,y+6.5*d+S*.8],r=1-tire;if(r>.03)for(const e of [-1,1])torsade(bez([K,[K[0]+e*10*d*r,K[1]-13*d*r],[K[0]+e*24*d*r,K[1]-9*d*r],[K[0]+e*21*d*r,K[1]],[K[0]+e*17*d*r,K[1]+7*d*r],[K[0]+e*6*d*r,K[1]+4*d*r],K]),2.6);
  const g=[K[0]-21*d,K[1]+34*d+S],t=[K[0]+(21+12*tire)*d,K[1]+(34+6*tire)*d+S*.6];
  torsade(bez([K,[K[0]-12*d,K[1]+6*d],[K[0]-21*d,K[1]+16*d],g]),2.6);torsade(bez([K,[K[0]+(14+14*tire)*d,K[1]+5*d],[t[0]+3*d,t[1]-14*d],t]),2.6);gland(g,.2);gland(t,-.15-.2*tire);
  c.fillStyle='#86672f';if(tire<.9){c.beginPath();c.ellipse(K[0],K[1],4*d*(1-tire*.6),3.2*d*(1-tire*.6),0,0,TAU);c.fill()}sceau(K,s)}}
 else{/* dénoué : le tour se desserre et descend en entourant toujours l'étoffe */
  const bas=cv.height-y+90*d,chute=bas*f*f,yl=y+d*4+44*d*doux((s-.37)/.3)+chute,L=200*d*1.9,TH=Math.PI*.84,
  /* les bords de l'étoffe à la hauteur du tour : le raccord est exact */bords=v=>{const N=R.length-1,haut=R[0][0][1],t=cl((v-haut)/(R[N][0][1]-haut))*N,k=Math.min(N-1,t|0),u=t-k;return[lp(R[k][0][0],R[k+1][0][0],u),lp(R[k][NC][0],R[k+1][NC][0],u)]},
  un=()=>{const [g,dr]=bords(yl-chute),mid=(g+dr)/2,demi=(dr-g)/2+4*d,prof=Math.min(13*d,demi*.42),k=doux((s-.37)/.12),
   th0=lp(Math.PI/2,TH,k),pendA=lp(34,58,k)*d,tour=demi*1.3,
   /* L = brin pendant + enroulé + bout libre : rien ne s'allonge ni ne raccourcit */PHI=lp(Math.min(2*TAU,(L-pendA-10*d)/tour),th0,doux((s-.64)/.12)),
   P=[],pt=ph=>{const th=th0-ph;return[mid+demi*Math.cos(th),yl+prof*Math.sin(th)-8*d*ph/TAU,Math.sin(th)>=-.02]},
   a0=pt(0),n=16;for(let i=n;i>0;i--){const t=i/n;P.push([a0[0]+Math.sin(t*5+s*11)*5*d*t+lp(4,18,k)*d*t,a0[1]+pendA*t,true])}
   for(let i=0;i<=96;i++)P.push(pt(PHI*i/96));
   const z=P[P.length-1],reste=Math.max(10*d,L-pendA-PHI*tour),m=20;for(let i=1;i<=m;i++){const t=i/m;P.push([z[0]+Math.sin(t*6-s*13)*6*d*t-6*d*t,z[1]+reste*t,z[2]])}
   return P},
  trace=P=>{let run=[];const fin=()=>{if(run.length>1){if(!derriere){c.strokeStyle='rgba(2,3,14,.34)';c.lineWidth=4.5*d;c.lineCap='round';c.beginPath();run.forEach((p,i)=>i?c.lineTo(p[0]+2*d,p[1]+5*d):c.moveTo(p[0]+2*d,p[1]+5*d));c.stroke()}torsade(run,derriere?2.8:3.2)}run=[]};
   for(let i=0;i<P.length;i++){const p=P[i],ici=p[2]!==derriere;if(ici)run.push(p);else{if(run.length){run.push(p);fin()}const q=P[i+1];if(q&&q[2]!==derriere)run.push(p)}}fin()};
  const P=un();trace(P);
  for(const [p,an] of [[P[0],.25*Math.sin(s*14)],[P[P.length-1],-.25*Math.sin(s*12)]])if(p[2]!==derriere)gland(p,an);
  if(!derriere)sceau(P[16],s)}
 c.restore()}
/* les plis du paquet convergent vers le nœud */
const fronces=(R,a)=>{c.save();c.lineCap='butt';for(const f of [.16,.34,.52,.7,.86]){const i=Math.round(f*NC);for(const [col,w,dx] of [['rgba(4,6,24,'+.5*a+')',6,0],['rgba(178,196,246,'+.32*a+')',2,5]]){c.strokeStyle=col;c.lineWidth=w*dpr;c.beginPath();R.forEach((L,j)=>c[j?'lineTo':'moveTo'](L[i][0]+dx*dpr,L[i][1]));c.stroke()}}c.restore()};
/* la bordure brodée : un ourlet replié, deux filets d'or terni, entre eux une vague et de petites flammes au point de satin, un coin à chaque angle.
   Peinte une fois (même soie que le titre : brins serrés, le reflet tourne avec eux), puis posée par ses quatre côtés (sans g : un côté de plus est brodé, rien n'est posé) ; en unités de 1 px écran à plat. */
const coudre=g=>{if(!CACHE.brd||CACHE.brd.cle!==Math.min(1.3,tout().k*dpr*1.3)){const st=CACHE.stockBrd[Math.min(1.3,tout().k*dpr*1.3)];if(st)CACHE.brd=st}const U=.75/tout().k,s=Math.min(1.3,tout().k*dpr*1.3),u=U*s,B=16;
 if(!CACHE.brd||CACHE.brd.cle!==s||CACHE.brd.length<4){const w=W/U,h=H/U,h1=(i,k)=>{const x=Math.sin(i*91.7+k*47.3)*43758.5453;return x-Math.floor(x)};if(!CACHE.brd||CACHE.brd.cle!==s){CACHE.brd=[];CACHE.brd.cle=s}let fait=0;
  /* les quatre côtés (x le long du bord, y vers la carte), chacun dans sa bande, déjà tourné : la lumière vient du même côté pour les quatre */
  [[0,0,0,w,0,0,w,B],[w,0,Math.PI/2,h,w-B,0,B,h],[w,h,Math.PI,w,0,h-B,w,B],[0,h,-Math.PI/2,h,0,0,B,h]].forEach(([ox,oy,rot,len,bx,by,bw,bh],c4)=>{if(c4<CACHE.brd.length||!g&&fait++)return;
   const toile2=()=>toileDe(Math.ceil(bw*u),Math.ceil(bh*u)),repere=c=>{c.setTransform(u,0,0,u,-bx*u,-by*u);c.translate(ox,oy);c.rotate(rot)},fond2=toile2(),m=toile2(),f=fond2.getContext('2d'),q=m.getContext('2d');repere(f);repere(q);q.fillStyle=q.strokeStyle='#000';q.lineCap='round';q.lineJoin='round';
   const bord=x=>3.5+.35*Math.sin(x*.047+c4*2)+.22*Math.sin(x*.13+c4),ligne=(P,n,l)=>{q.lineWidth=l;q.beginPath();for(let i=0;i<=n;i++){const p=P(i/n);q[i?'lineTo':'moveTo'](p[0],p[1])}q.stroke()},forme=(P,L,n)=>{for(let i=0;i<n;i++){const a=P(i/n),b2=P((i+1)/n);q.lineWidth=Math.max(.4,L((i+.5)/n));q.beginPath();q.moveTo(a[0],a[1]);q.lineTo(b2[0],b2[1]);q.stroke()}};
   /* l'ourlet replié, un ton plus sombre : de l'étoffe, pas de la broderie */f.fillStyle='rgba(8,10,32,.82)';f.beginPath();f.moveTo(0,0);f.lineTo(len,0);for(let x=len;x>=0;x-=6)f.lineTo(x,bord(x));f.closePath();f.fill();
   f.strokeStyle='rgba(132,152,214,.34)';f.lineWidth=.6;f.beginPath();for(let x=3;x<=len-3;x+=6)f[x>3?'lineTo':'moveTo'](x,bord(x));f.stroke();
   for(const y of [5,13.2])ligne(t=>{const x=5+t*(len-10);return[x,y+.18*Math.sin(x*.21+y)+.12*Math.sin(x*.57)]},Math.round(len/4),1.25);
   const a=15.5,z=len-15.5,N=Math.max(1,Math.round((z-a)/30)),T=(z-a)/N;
   for(let k=0;k<N;k++){const x=a+k*T;forme(t=>[x+t*T,9.1-1.8*Math.sin(t*TAU)],t=>1.15+1.25*Math.abs(Math.sin(t*TAU)),14);
    const fx=x+T*.25;forme(t=>[fx+.5*Math.sin(t*3.1)*t,11.6-t*3.4],t=>2.8*Math.pow(Math.sin(Math.PI*Math.min(1,t*.82+.12)),1.3)*(1-t*.55),7);const nx=x+T*.75;forme(t=>[nx-.8+1.6*t,7],t=>1.9*Math.sin(Math.PI*(t*.8+.1)),3)}
   /* le coin de tête de ce côté : le carré des filets et quatre pétales */const x=9.1,y=9.1;for(const [dx,dy,ex,ey] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])ligne(t=>[x+4.6*lp(dx,ex,t),y+4.6*lp(dy,ey,t)],2,1.35);
   for(let i=0;i<4;i++){const an=Math.PI/4+i*Math.PI/2;forme(t=>[x+Math.cos(an)*(.9+3.3*t),y+Math.sin(an)*(.9+3.3*t)],t=>2.3*Math.sin(Math.PI*(t*.8+.14)),6)}
   f.fillStyle='rgba(8,10,32,.85)';f.fillRect(x-4.4,y-4.4,8.8,8.8);
   f.setTransform(1,0,0,1,0,0);f.globalAlpha=.8;f.drawImage(broder(m,u),0,0);f.globalAlpha=1;CACHE.brd.push({c:fond2,x:bx*u/s,y:by*u/s,w:fond2.width/s,h:fond2.height/s})})}
 if(g)for(const b of CACHE.brd)g.drawImage(b.c,b.x,b.y,b.w,b.h)};
let DOS=null;const dosDe=(tw,th,k)=>{if(!DOS||DOS.width!==tw){DOS=toileDe(tw,th);const g=DOS.getContext('2d');g.fillStyle='#1c2450';g.fillRect(0,0,tw,th);g.setTransform(k,0,0,k,0,0);g.globalAlpha=.62;coudre(g);g.globalAlpha=1}return DOS};
/* l'étoffe roulée : la carte peinte à plat, une fois */
const etoffe=n=>{const k=tout().k*dpr,tw=Math.round(W*k),th=Math.round(H*k),cle=n+S.lang+'|'+tw;
 if(!toile||toile.cle!==cle){toile=toileDe(tw,th);toile.cle=cle;const g=toile.getContext('2d');g.setTransform(k,0,0,k,0,0);contenu(g,n,tout().k,0,0,true)}return[tw,th]};
function soie(u,n,m,s){const [tw,th]=etoffe(n);
 serre=s==null?0:1-doux((s-.34)/.5);NL=serre>0?20:4;const {R,x0,y0,Mw}=mailles(u,m);
 /* elle entre par la gauche, opaque, d'un seul paquet avec son galon */const entre=s==null?Math.round((1-doux(u*T.roule/.4))*-(R[0][NC][0]+20)):Math.round((1-doux(s/.25))*-(Math.max(R[0][NC][0],R[NL][NC][0])+40*dpr));for(const L of R)for(const p of L)p[0]+=entre;
 c.save();c.setTransform(1,0,0,1,0,0);if(s!=null){cordon(R,s,true)}
 /* ombre sur le Hub */const O=contour(R,0);c.fillStyle='rgba(2,3,12,.36)';c.beginPath();O.forEach((p,i)=>i?c.lineTo(p[0]+6*dpr,p[1]+10*dpr):c.moveTo(p[0]+6*dpr,p[1]+10*dpr));c.fill();
 /* rien ne dépasse du contour : les bandes qui débordaient faisaient des pointes en bas */c.save();c.beginPath();O.forEach((p,i)=>{const y=p[1]+(i<=NC?1.5:(i>NC+NL-1&&i<=2*NC+NL)?-1.5:0)*dpr*serre;i?c.lineTo(p[0],y):c.moveTo(p[0],y)});c.clip();
 const sw=tw/NC,sh=th/NL;
 /* à plat : l'étoffe d'un seul tenant, sans une seule bande */let plat=0;while(plat<NC&&R.every(L=>L[plat+1][3]>=1))plat++;
 const bandes=(tex,i0,vu)=>{for(let j=0;j<NL;j++)for(let i=i0;i<NC;i++){if(vu&&!vu(i,j))continue;const a=R[j][i],b=R[j][i+1],d=R[j+1][i],e=R[j+1][i+1],bas=j===NL-1,w=Math.max(b[0]-a[0],e[0]-d[0]),src=Math.min(sw+3,tw-i*sw),hs=Math.min(sh+1,th-j*sh);c.setTransform(w/sw,(bas?e[1]-d[1]:b[1]-a[1])/sw,(d[0]-a[0])/sh,(d[1]-a[1])/sh,a[0],a[1]);c.drawImage(tex,i*sw,j*sh,src,hs,0,0,src,hs)}};
 const COUPE=[[.06,0],[.25,.17],[.385,.4],[.52,.53],[.655,.8],[.85,1.12]],coupe=v=>{if(v<=COUPE[0][0])return 0;for(let k=1;k<COUPE.length;k++){const [a,p]=COUPE[k-1],[b,q]=COUPE[k];if(v<=b)return lp(p,q,(v-a)/(b-a))}return 1.12};
 const X=(j,s)=>{if(s>1){const a=R[j][NC];return[a[0]+(s-1)*Mw,a[1]]}const t=cl(s)*NC,i=Math.min(NC-1,t|0),f=t-i,a=R[j][i],b=R[j][i+1];return[lp(a[0],b[0],f),lp(a[1],b[1],f)]},SF=R.map((L,j)=>{const v=j/NL,uj=cl(u-.07*v*(1-u));return coupe(uj)+.09*(.5-v)*Math.min(1,coupe(uj)*4)*(1-doux(u))});
 /* sous le dos, rien ne se voit : ces bandes-là ne sont pas peintes */bandes(toile,plat,(i,j)=>i<=Math.ceil(cl(Math.max(SF[j],SF[j+1]))*NC));
 if(plat){c.setTransform(1,0,0,1,0,0);const l=plat*sw;c.drawImage(toile,0,0,l,th,R[0][0][0],R[0][0][1],R[0][plat][0]-R[0][0][0],R[NL][0][1]-R[0][0][1])}
 c.setTransform(1,0,0,1,0,0);
 /* les creux dans la nuit, les crêtes au clair de lune */
 const ton=v=>v>0?'rgba(172,194,246,'+(Math.min(1,v)*.26).toFixed(3)+')':'rgba(3,5,22,'+(Math.min(1,-v)*.6).toFixed(3)+')';
 for(let i=0,fin=Math.min(NC,Math.ceil(cl(Math.max(...SF))*NC)+1);i<fin;i++){const va=R[2][i][2],vb=R[2][i+1][2];if(Math.abs(va)<.02&&Math.abs(vb)<.02)continue;const A=R[1][i],Z=R[3][i],B=R[1][i+1],dx=Z[0]-A[0],dy=Z[1]-A[1],l2=dx*dx+dy*dy,h=((B[0]-A[0])*dy-(B[1]-A[1])*dx)/l2,g=c.createLinearGradient(A[0],A[1],A[0]+dy*h+.01,A[1]-dx*h);g.addColorStop(0,ton(va));g.addColorStop(1,ton(vb));c.fillStyle=g;c.beginPath();for(let j=0;j<=NL;j++)c.lineTo(R[j][i][0],R[j][i][1]);for(let j=NL;j>=0;j--)c.lineTo(R[j][i+1][0],R[j][i+1][1]);c.fill()}
/* le pli qui se retourne : à sa droite, on voit encore le dos de la soie ; la coupe est nette */
 if(SF.some(v=>v<1)){const dos=()=>{c.beginPath();for(let j=0;j<=NL;j++){const s0=cl(SF[j]);c.lineTo(...X(j,s0))}for(let i=Math.ceil(cl(SF[NL])*NC);i<=NC;i++)c.lineTo(R[NL][i][0],R[NL][i][1]);for(let j=NL-1;j>=0;j--)c.lineTo(R[j][NC][0],R[j][NC][1]);for(let i=NC;i>=Math.ceil(cl(SF[0])*NC);i--)c.lineTo(R[0][i][0],R[0][i][1]);c.closePath()};
  c.save();dos();c.clip();/* le dos est uni : un aplat, puis les seules bandes qui portent le galon */c.fillStyle='#1c2450';c.fill();bandes(dosDe(tw,th,tout().k*dpr),Math.max(0,Math.floor(cl(Math.min(...SF))*NC)-1),(i,j)=>i<2||i>=NC-2||j===0||j===NL-1);c.setTransform(1,0,0,1,0,0);
  /* les plis du dos */for(let i=0;i<NC;i++){const va=R[NL>>1][i][2],vb=R[NL>>1][i+1][2];if(Math.abs(va)<.02&&Math.abs(vb)<.02)continue;const v=(va+vb)/2;c.fillStyle=v>0?'rgba(172,194,246,'+(Math.min(1,v)*.3).toFixed(3)+')':'rgba(3,5,22,'+(Math.min(1,-v)*.66).toFixed(3)+')';c.beginPath();for(let j=0;j<=NL;j++)c.lineTo(R[j][i][0]-.5,R[j][i][1]);for(let j=NL;j>=0;j--)c.lineTo(R[j][i+1][0]+.5,R[j][i+1][1]);c.fill()}
  c.restore();
  /* l'arête du pli : son ombre sur la carte, son jour sur la soie */if(SF.some(v=>v>0)){c.save();const O=contour(R,0);c.beginPath();O.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.clip();const trait=(dx,col,l)=>{c.strokeStyle=col;c.lineWidth=l*dpr;c.beginPath();for(let j=0;j<=NL;j++){const p=X(j,Math.max(0,SF[j]));c.lineTo(p[0]+dx*dpr,p[1])}c.stroke()};trait(-4,'rgba(2,3,14,.42)',7);trait(1,'rgba(150,172,232,.75)',2.2);c.restore()}}
 if(s!=null&&serre>.01)fronces(R,serre);
 c.restore();
 if(s!=null){cordon(R,s,false)}c.restore()}
/* le petit Veilleur brodé, posé là où l'on est : la pièce du jeu passée par la même recette, cernée d'un fil d'or ; une image par sens, jamais étirée */
const VEIL={},veilleur=nom=>{const v=BTN&&BTN.veil&&BTN.veil[nom];if(!v)return null;return VEIL[nom]||(VEIL[nom]=(()=>{const {w,h,img}=v,u=h/36,or=toileDe(w,h),o=or.getContext('2d');for(let k=0;k<20;k++){const a=k*Math.PI/10;o.drawImage(img,Math.cos(a)*.3*u,Math.sin(a)*.3*u)}o.globalCompositeOperation='destination-out';o.drawImage(img,0,0);
 const e=toileDe(w,h),q=e.getContext('2d');q.drawImage(broder(or,u),0,0);/* le corps est brodé lui aussi : des brins pris à ses couleurs, le dessin du jeu à peine par-dessus pour les traits, le tout mat comme le fil de la carte */const c0=toileDe(w,h),b=c0.getContext('2d');b.drawImage(broder(img,1.1*u,true,true),0,0);b.globalAlpha=.6;b.drawImage(img,0,0);b.globalAlpha=1;b.globalCompositeOperation='source-atop';b.fillStyle='rgba(34,34,72,.2)';b.fillRect(0,0,w,h);q.drawImage(c0,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(30,28,60,.1)';q.fillRect(0,0,w,h);return Object.assign({},v,{img:e,u})})())};
const route=n=>{const L=LEGS[n].flatMap(courbe),D=[0];for(let i=1;i<L.length;i++)D.push(D[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));return f=>{const d=cl(f)*D[D.length-1];let i=1;while(i<L.length-1&&D[i]<d)i++;const t=(d-D[i-1])/((D[i]-D[i-1])||1);return{x:lp(L[i-1][0],L[i][0],t),y:lp(L[i-1][1],L[i][1],t),dx:L[Math.min(L.length-1,i+4)][0]-L[Math.max(0,i-4)][0],d}}};
/* la couture avance à vitesse régulière : un trajet long prend plus de temps qu'un court (jamais moins de filMin) ; juste une prise et un arrêt doux, la part bout à chaque bout */
const duree=n=>{let d=0;for(const P of LEGS[n]||[]){const L=courbe(P);for(let i=1;i<L.length;i++)d+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1])}return Math.max(T.filMin,d/T.vit)};
const regulier=u=>{u=cl(u);const b=T.bout,v=1/(1-b);return u<b?v*u*u/(2*b):u>1-b?1-v*(1-u)*(1-u)/(2*b):v*(u-b/2)};
const marcheur=(g,n,wf,k,temps)=>{const P=route(n)(wf),A=DEBOUT[n]||[0,0],av=cl((wf-.8)/.2);P.x+=A[0]*av;P.y+=A[1]*av;/* à l'arrivée, un pas de côté pour ne cacher aucun nom */const marche=wf>0&&wf<1,v=veilleur((S.femme?'f':'h')+(P.dx<-4&&marche?'g':'d'));if(!v)return;const haut=Math.max(42,Math.min(66,190*k))/k,e=haut/(v.h-32),an=marche?.07*Math.sin(P.d*.09):0,saut=marche?Math.abs(Math.sin(P.d*.09))*haut*.05:0;
 g.save();g.translate(P.x,P.y-saut);g.fillStyle='rgba(2,3,14,.45)';g.beginPath();g.ellipse(0,saut,haut*.22,haut*.05,0,0,TAU);g.fill();g.rotate(an);g.drawImage(v.img,-v.ax*e,-v.ay*e,v.w*e,v.h*e);
 /* sa lanterne : le seul point de lumière */const lx=(v.lx-v.ax)*e,ly=(v.ly-v.ay)*e,R=haut*.26*(1+.05*Math.sin(temps*5)),h=g.createRadialGradient(lx,ly,0,lx,ly,R);h.addColorStop(0,'rgba(255,190,100,.3)');h.addColorStop(.35,'rgba(255,160,60,.11)');h.addColorStop(1,'rgba(255,160,60,0)');g.globalCompositeOperation='lighter';g.fillStyle=h;g.fillRect(lx-R,ly-R,2*R,2*R);g.restore()};
/* de la mer unie, prise juste au-dessus du blason, au bord fondu : de quoi l'effacer */
let PA=null;const patch=()=>PA||(PA=(()=>{const [x,y,w,h,dy]=T.blason,e=toileDe(w,h),q=e.getContext('2d'),k=IMG.width/W;q.drawImage(IMG,(x-w/2)*k,(y-h/2-dy)*k,w*k,h*k,0,0,w,h);q.globalCompositeOperation='destination-in';q.translate(w/2,h/2);q.scale(w/2,h/2);const d=q.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,'#000');d.addColorStop(.78,'#000');d.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=d;q.fillRect(-1,-1,2,2);return e})());
/* la mer de nuages du centre s'écarte (u de 0 à 1) et la tour y est : deux pans pris dans la mer peinte, au bord fondu, partent de chaque côté ; une frange reste à son pied */
let MER=null;const mer=()=>MER||(MER=(()=>{const [x,y,w,h]=T.mer,e=toileDe(w,h),q=e.getContext('2d'),k=IMG.width/W;const [sx,sy,sw,sh]=T.merSrc;q.drawImage(IMG,(sx-sw/2)*k,(sy-sh/2)*k,sw*k,sh*k,0,0,w,h);q.globalCompositeOperation='destination-in';q.translate(w/2,h/2);q.scale(w/2,h/2);const d=q.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,'#000');d.addColorStop(.62,'#000');d.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=d;q.fillRect(-1,-1,2,2);return e})());
function sept(g,u){const [x,y,w,h]=T.mer,m=mer(),[px,py]=P7.pied,k=P7.k,pied=py-T.pied;
 /* elle monte de la mer à mesure que les nuages s'en vont */g.save();g.beginPath();g.rect(px-w/2,0,w,pied+14);g.clip();g.globalAlpha=cl(u*1.5);g.drawImage(P7.img,px-P7.ax*k,pied-P7.ay*k+(1-u)*90,P7.img.width*k,P7.img.height*k);g.restore();
 /* la frange au pied */g.drawImage(m,0,0,w,h,px-w*.19,pied-h*.13,w*.38,h*.34);
 if(u<1){g.globalAlpha=1-u*u;for(const s of [-1,1])g.drawImage(m,s<0?0:w/2,0,w/2,h,px+(s<0?-w*.6:0)+s*u*w*.3,pied-h*.82,w*.6,h*1.25);g.globalAlpha=1}}
/* la carte à plat : image, brume, fil, noms ; k = échelle à l'écran, ub la brume qui s'ouvre, uf le fil */
function contenu(g,n,k,ub,uf,o,cam){g.drawImage(fond(n),0,0,W,H);
 if(o&&ub<1){const e=ease(ub);g.globalAlpha=1-e*e;VOL=VOL||toileDe(600,375);const q=VOL.getContext('2d');q.clearRect(0,0,600,375);neuf(n).forEach((im,i)=>q.drawImage(im,(i?1:-1)*e*330/4,-e*10));g.drawImage(borner(VOL),0,0,W,H);g.globalAlpha=1}
 if(P7&&n===7)sept(g,o?ease(cl((S.t-(S.noeud?T.noeud:0)-T.br0)/T.brume)):1);
 maille(o?cadre(n).k:tout().k);const gros=Math.max(1,3.6/(4.6*k));if(o)coutures(g,n,uf,Math.max(1,3.6/(4.6*cadre(n).k)));else for(const z of [...deja(n),n])fil(g,z,1,gros)
 /* au zoom, le titre et le blason s'effacent en fondu : jamais coupés par le cadre */const loin=cl(1-(k/tout().k-1.02)/.16);if(loin<1){const [x,y,w,h,dy]=T.blason;g.globalAlpha=1-loin;g.drawImage(patch(),x-w/2,y-h/2);g.globalAlpha=1}if(loin>0){g.globalAlpha=loin;g.drawImage(titre(S.lang),T.titre-13,T.titre-44,620*1.12,130*1.12);g.globalAlpha=1}coudre(g);
 /* le Veilleur passe sous les noms : ils restent lisibles */ marcheur(g,n,o?regulier((S.t-(S.noeud?T.noeud:0)-T.fil0-.22)/duree(n)):1,k,S.t)
 for(const [z,nm,x,y,sz,q] of NOMS){if(z>n)continue;const a=o&&z===n?cl((ub-.5)/.5):1;if(!a)continue;/* à l'écran aussi le rang se lit : Flèches, puis Aelwid et Kroazen, puis les villages */const s2=Math.max(sz,(q===3?9:q?13:sz>=34?13.5:sz>=28?11:8.6)/k),txt=typeof nm==='string'?nm:nm[S.lang==='en'?1:0];
  const b=nom(txt,s2,q,k),bord=cam?Math.min(x-b.w/2-(cam.x-vw/2/k),cam.x+vw/2/k-x-b.w/2,y-b.b-(cam.y-vh/2/k),cam.y+vh/2/k-y+b.b-b.h):99;/* un nom que le cadre couperait s'efface, comme le titre */g.globalAlpha=a*cl(bord*k/14);g.drawImage(b.img,x-b.w/2,y-b.b,b.w,b.h)}
 g.globalAlpha=1}
/* un nom, cousu au point de satin comme le titre : fil mat, des brins en travers, son ombre sur la soie */
const NM={},nom=(txt,s2,q,k)=>{const e=k*dpr<=.55?.5:k*dpr<=1.15?1:2,cle=txt+'|'+Math.round(s2)+'|'+e;return NM[cle]||(NM[cle]=(()=>{const f=(q>=2?'italic 700 ':q?'700 ':'800 ')+s2*e+'px '+(q>=2?'"Alegreya Sans",serif':'"Alegreya SC",serif'),sp=(q===3?s2*.06:q?s2*.35:1)*e+'px',pose=c=>{c.font=f;c.letterSpacing=sp;c.textAlign='center';c.lineJoin='round'};
 const t=toileDe(1,1).getContext('2d');pose(t);const w=Math.ceil(t.measureText(txt).width+s2*e),h=Math.ceil(s2*e*1.6),base=s2*e*1.1,m=toileDe(w,h),c=m.getContext('2d');pose(c);c.fillStyle=c.strokeStyle=q?'#8f95b4':'#c2b698';c.lineWidth=s2*e*.04;c.strokeText(txt,w/2,base);c.fillText(txt,w/2,base);
 const img=toileDe(w,h),o=img.getContext('2d');pose(o);o.shadowColor='rgba(8,10,30,.75)';o.shadowBlur=s2*e*.22;o.strokeStyle='rgba(10,13,36,.3)';o.lineWidth=s2*e*.24;o.strokeText(txt,w/2,base);o.strokeText(txt,w/2,base);o.shadowColor='transparent';o.fillStyle=o.strokeStyle=q?'#a9afcb':'#f0e6c8';o.lineWidth=s2*e*.025;o.strokeText(txt,w/2,base);o.fillText(txt,w/2,base);
 return{img,w:w/e,h:h/e,b:base/e}})())};
const taille=max=>{dpr=Math.min(max||2,devicePixelRatio||1);vw=cv.clientWidth;vh=cv.clientHeight;cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr)};
const borne=m=>{const hw=vw/2/m.k,hh=vh/2/m.k;m.x=2*hw>=W?W/2:Math.max(hw,Math.min(W-hw,m.x));m.y=2*hh>=H?H/2:Math.max(hh,Math.min(H-hh,m.y));return m};
const cadre=n=>{const P=LEGS[n]?LEGS[n].flat():[],X=P.map(p=>p[0]).concat(CENTRE[n][0]-170,CENTRE[n][0]+170),Y=P.map(p=>p[1]).concat(CENTRE[n][1]-270,CENTRE[n][1]+150),a=Math.min(...X)-90,b=Math.max(...X)+90,d=Math.min(...Y)-70,e=Math.max(...Y)+90;
 return borne({k:Math.max(Math.min(vw/(b-a),vh/(e-d),.75),Math.max(vw/W,vh/H)),x:(a+b)/2,y:(d+e)/2})};
const tout=()=>({k:Math.min(vw/W,vh/H)*.86,x:W/2,y:H/2}),pres=n=>borne({k:Math.max(vw/W*1.55,vh/H*1.5),x:CENTRE[n][0],y:CENTRE[n][1]});
function peint(){if(S.mode==='attend')return;const o=S.mode==='ouvre',tn=S.noeud?T.noeud:0,t=o?S.t-tn:99,n=S.n,
 v=o&&!S.revu,pose=v?doux((t-T.roule)/.8):1,ub=v?cl((t-T.br0)/T.brume):1,uf=v?regulier((t-T.fil0)/duree(n)):1;   /* tour déjà connue : le chemin est tracé, elle se déplie seulement */
 let m=S.cam;if(o){const a=tout(),b=cadre(n),u=S.revu?0:doux((t-T.cam0)/T.cam),k=a.k*Math.pow(b.k/a.k,u);m={k,x:lp(a.x,b.x,u),y:lp(a.y,b.y,u)}}
 c.setTransform(1,0,0,1,0,0);
 c.clearRect(0,0,cv.width,cv.height);c.fillStyle='rgba(5,6,14,.86)';c.fillRect(0,0,cv.width,cv.height);
 if(o&&t<T.roule){soie(cl(t/T.roule),n,m,S.noeud&&S.t<1.5?S.t:null)}else{c.setTransform(m.k*dpr,0,0,m.k*dpr,cv.width/2-m.x*m.k*dpr,cv.height/2-m.y*m.k*dpr);
  contenu(c,n,m.k,ub,uf,o,m);
  }
 c.setTransform(dpr,0,0,dpr,0,0);
}
const fixe=()=>S.revu?T.roule+.02:T.fil0+duree(S.n)+(S.noeud?T.noeud:0),fin=()=>fixe()+T.tient;   /* fixe : le chemin est cousu, plus rien ne bouge */
function boucle(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;S.t+=dt*(S.revu?T.vite:1);if(api.onFixe&&(S.fige||S.t>=fixe())){S.t=fixe();peint();const f=api.onFixe;api.onFixe=null;return f()}peint();if(S.t<fin())raf=requestAnimationFrame(boucle);else if(api.onFin)api.onFin()}
/* la carte ouverte au Hub : entière d'abord ; un appui rapproche, un glissé la déplace */
let halte=()=>{};
const pret=(n,lang,avant,dpr0,k,L,fin,ms)=>{cancelAnimationFrame(raf);halte();S.mode='attend';S.t=0;S.n=n;S.lang=lang;taille(dpr0);
 halte=parImage([...avant,()=>masque(),()=>fond(n),()=>maille(k()),...[...deja(n),n].map(z=>()=>trajet(z)),()=>titre(lang),...[0,1,2,3].map(()=>()=>coudre(null)),...['d','g'].map(q=>()=>veilleur((S.femme?'f':'h')+q)),...L],fin,ms)};
const api={onFin:null,onFixe:null,tient:T.tient,fige(){S.fige=true},deja,montre(n,lang,avant,vu){S.revu=false;S.entree=false;pret(n,lang,avant,2,()=>tout().k,[],()=>{S.mode='carte';S.cam=tout();peint();vu()})},
 /* l'ouverture à l'arrivée : tout se brode avant la première image */ouvre(n,lang,avant,vu,revu,t0,ms){S.revu=!!revu;S.noeud=!revu;S.entree=true;toile=null;DOS=null;pret(n,lang,avant,T.dpr,()=>cadre(n).k,[()=>neuf(n),()=>etoffe(n)],()=>{S.mode='ouvre';S.t=t0||0;peint();vu(()=>{last=performance.now();raf=requestAnimationFrame(boucle)})},ms)},
 retaille(){taille(S.entree?T.dpr:2);if(S.mode==='carte')S.cam=tout();peint()},ferme(){cancelAnimationFrame(raf);halte()},langue(l){S.lang=l;peint()},S};
let p=null;cv.style.touchAction='none';
cv.addEventListener('pointerdown',e=>{if(S.mode!=='carte')return;p={x:e.clientX,y:e.clientY,cx:S.cam.x,cy:S.cam.y,d:0};try{cv.setPointerCapture(e.pointerId)}catch(x){}});
cv.addEventListener('pointermove',e=>{if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.d=Math.max(p.d,Math.hypot(dx,dy));S.cam=borne({k:S.cam.k,x:p.cx-dx/S.cam.k,y:p.cy-dy/S.cam.k});peint()});
cv.addEventListener('pointerup',e=>{if(!p)return;if(p.d<6){const r=cv.getBoundingClientRect(),m=S.cam,x=m.x+(e.clientX-r.left-vw/2)/m.k,y=m.y+(e.clientY-r.top-vh/2)/m.k,base=tout().k;S.cam=borne(m.k>base*1.2?tout():{k:base*T.zoom,x,y});peint()}p=null});
return api}

return{ouvre,precharge,MAX,POSE_AT,couches,sauve};
})();
