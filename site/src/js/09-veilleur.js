/* ---------- le choix du Veilleur ou de la Veilleuse (Kevin, 28 déc. 2026) : au tout premier lancement, après la langue ; ensuite, au Hub seulement, par le petit bouton en bas à gauche.
   Même héros, mêmes gestes, même progression, mêmes hauts faits : seul le dessin change (LB.heroine, shared/js/04-store.js). Aucun mot à l'écran : les deux silhouettes suffisent. ---------- */
const VEIL=(()=>{
const T_={vue:[250,260],pied:[122,246],eclat:.5,garde:.35,dpr:2};   /* vue : largeur et hauteur montrées ; pied : où il se tient ; eclat : durée de la lumière qui couvre l'échange au Hub (s) ; garde : le même appui que la langue ne choisit pas (s) */
let fin=null,des=0,boucle=0,B=[],bascule=-9,vise=null;
const noms=()=>LB.lang.cur==='fr'?['Le Veilleur','La Veilleuse']:['The Watcher, a man','The Watcher, a woman'];   /* pas par LB._ : ici, les deux noms à la fois */
/* ---- premier lancement ---- */
function peins(){const g=$('gateVeil');if($('gate').hidden||g.hidden)return;const t=LB.motion.reduced()?0:performance.now()/1000;
  B.forEach((b,i)=>{const cv=b.firstChild,on=!b.classList.contains('ghost'),r=cv.getBoundingClientRect(),d=Math.min(T_.dpr,LB.dpr),w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w)return;
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const c=cv.getContext('2d'),k=w/T_.vue[0];c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,...T_.vue);
    const [x,y]=T_.pied;c.save();c.translate(x,y);c.scale(1,.16);const s=c.createRadialGradient(0,0,4,0,0,78);s.addColorStop(0,on?'rgba(255,205,120,.42)':'rgba(150,170,230,.12)');s.addColorStop(1,'rgba(255,205,120,0)');c.fillStyle=s;c.beginPath();c.arc(0,0,78,0,7);c.fill();c.restore();
    LB.drawWatcher(c,x,y,'idle',t+i*.7,{id:'choix'+i,femme:i,glow:on?.6:.12,breath:!LB.motion.reduced()})})}
/* montre les deux silhouettes à la place des langues ; suite() ouvre le Hub. Rend false si l'écran n'est pas prêt : le Hub s'ouvre sans demander */
function demande(suite){const g=$('gateVeil');if(!g||!B.length)return false;fin=suite;des=performance.now()+T_.garde*1000;$('gateLang').hidden=true;g.prepend($('gateBrand'));textes();g.hidden=false;boucle=LB.loop.add(peins);B[0].focus({preventScroll:true});return true}
function choisit(i){if(!fin||performance.now()<des)return;const f=fin;fin=null;LB.heroine(!!i);LB.loop.remove(boucle);textes();f()}
/* ---- au Hub ---- */
function change(){if(vise!==null)return;vise=!LB.heroine();if(LB.motion.reduced())pose();else bascule=T;textes()}
function pose(){if(vise!==null){LB.heroine(vise);vise=null}}
/* la lumière de la lanterne grandit, couvre l'échange, puis retombe (appelé à chaque image par le Hub, avant et après le Veilleur) */
function avant(){if(vise!==null&&T-bascule>=T_.eclat/2)pose()}
function eclat(c,x,y,s){const u=(T-bascule)/T_.eclat;if(u<0||u>=1)return;const a=Math.sin(u*Math.PI);c.save();c.globalCompositeOperation='lighter';for(const [dx,dy,r] of [[0,-108,58],[2,-66,70],[4,-26,64]])glow(c,x+dx*s,y+dy*s,r*s,'255,214,150',.62*a);c.restore()}
function textes(){const n=noms(),f=vise!==null?vise:LB.heroine(),b=$('veilBtn'),t=LB._('Change Watcher','Changer de Veilleur');B.forEach((q,i)=>q.setAttribute('aria-label',n[i]));$('gateVeil').setAttribute('aria-label',t);
  b.classList.toggle('elle',f);b.title=t;b.setAttribute('aria-label',t+' : '+n[f?1:0])}
function monte(){B=[...$('gateVeil').querySelectorAll('button')];
  B.forEach((b,i)=>{const vif=()=>B.forEach(q=>q.classList.toggle('ghost',q!==b));b.addEventListener('focus',vif);b.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&(e.movementX||e.movementY)&&b.classList.contains('ghost'))b.focus({preventScroll:true})});b.addEventListener('click',()=>choisit(i))});
  $('veilBtn').addEventListener('click',e=>{e.stopPropagation();tick();change()});textes()}
LB.choixVeilleur=demande;
return{monte,textes,avant,eclat}})();
