/* ---------- LB.mem : mémoire des calques pré-rendus, un jeu de calques par « ensemble », libéré hors de son écran ----------
   Un ensemble (« set ») regroupe des calques qu'un module construit à la demande et garde en cache (décor, boss, scène de menu).
   Il déclare les écrans qui s'en servent (uses) et une fonction free() qui REND LE MODULE RECONSTRUCTIBLE : après free(), le premier accès reconstruit
   (le module appelle LB.mem.use(nom) à chaque accès). Aucun calque libéré n'est donc jamais dessiné vide.
   - LB.mem.set(nom,{uses:[écrans],free:fn}) : déclare l'ensemble.
   - legue:[écrans] (facultatif) : l'écran d'après s'en sert encore un moment (la dépouille du boss dans l'entrée suivante) : libéré après LB.MEM_T.idle ms sans usage, pas à la porte.
   - LB.mem.use(nom) : à appeler à chaque accès à l'ensemble (le construit s'il n'existe pas encore : c'est le module qui le fait).
     Hors de ses écrans, l'usage est « de passage » : l'ensemble est libéré quand plus personne ne s'en sert depuis LB.MEM_T.idle ms.
   - LB.mem.enter(écran) : l'écran courant change ; les ensembles construits qui ne servent pas à ce nouvel écran sont libérés tout de suite.
   - LB.mem.attend(écran, puis) : l'écran qui vient (LB.prep, shared/js/11-prep.js) ; ses ensembles, construits d'avance, ne sont plus « de passage ». Oublié au prochain enter.
     puis (facultatif) : l'écran d'encore après, quand les deux s'enchaînent sans arrêt possible (l'intro du C1 et l'entrée du Colosse) ou que le premier emprunte des pièces au second : ses ensembles restent construits pendant le premier.
   - LB.mem.canvas() / LB.mem.zero(c) : créer un calque suivi (libérable) / en libérer les pixels (taille 0). Les références faibles évitent de retenir les calques jetables.
   - LB.mem.onLost(fn) : un module qui garde un calque hors ensemble et hors LB.cacheLayer (cache par clé, sprite) vide son cache dans fn ; l'accès suivant le refait.
   - LB.mem.stat() : {nom:{built,screens}} pour les sondes (tests/mem-probe.js).
   Rien ne tourne en continu : un seul setTimeout par ensemble, seulement pendant un usage de passage. */
LB.MEM_T={idle:1500};   /* ms sans usage avant de libérer un ensemble utilisé hors de ses écrans */
LB.mem=(()=>{
  const sets=new Map();let scr=null,suit=null,puis=null;
  const sert=s=>s.uses.has(scr)||(suit!==null&&s.uses.has(suit))||(puis!==null&&s.uses.has(puis));
  const zero=c=>{if(c){c.width=c.height=0}};
  const mkTrack=()=>{
    let refs=[];
    return{
      add(c){if(refs.length>=256)refs=refs.filter(r=>r.deref());refs.push(new WeakRef(c));return c},
      free(){for(const r of refs){const c=r.deref();if(c)zero(c)}refs=[]}}};
  function free(s){if(!s.built)return;s.built=false;if(s.timer){clearTimeout(s.timer);s.timer=0}s.free()}
  function arm(s){
    if(s.timer)return;
    const go=()=>{s.timer=0;const left=LB.MEM_T.idle-(performance.now()-s.last);
      if(left>5){s.timer=setTimeout(go,left);return}
      if(s.built&&!sert(s))free(s)};
    s.timer=setTimeout(go,LB.MEM_T.idle)}
  /* Calque vidé par le navigateur (mémoire graphique saturée, contexte perdu). Réparation commune, dans l'ordre (repair) : tout ensemble construit est libéré, le prochain accès le refait ;
     les images de LB.da sont rendues ; chaque calque de LB.cacheLayer encore vivant est redessiné sur place, dans son ordre de création (un calque fait à partir d'un autre le retrouve plein) ;
     puis les caches déclarés par onLost sont vidés. Un calque neuf fait avec LB.cacheLayer ou LB.ailes.layer est donc réparé d'office (contrôle : tests/calques.js).
     Deux détections : les événements contextlost / contextrestored des calques (LB.cacheLayer les branche via watch), et un calque témoin relu toutes les 2 s
     (le navigateur peut vider un calque sans événement). Au plus une remise à neuf toutes les 3 s : si le vide persiste, le jeu ne boucle pas. */
  let lastLost=-1e9;
  const sen=document.createElement('canvas');sen.width=sen.height=8;
  const senFill=()=>{const x=sen.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,8,8)};senFill();
  const rd=document.createElement('canvas');rd.width=rd.height=1;const rdx=rd.getContext('2d',{willReadFrequently:true});
  let nLost=0,back=0,cached=[],gen=0;const hooks=[];
  /* calque de LB.cacheLayer : la recette (redraw) vit sur le calque, la liste ne le retient pas */
  function keep(c,redraw){if(typeof WeakRef!=='function')return;c.__re=redraw;if(cached.length>=512)cached=cached.filter(r=>{const e=r.deref();return e&&e.width});cached.push(new WeakRef(c))}
  function repair(){gen++;senFill();sets.forEach(s=>{if(s.built)free(s)});if(LB.da)LB.da.free();
    const l=cached;cached=[];for(const r of l){const c=r.deref();if(!c||!c.width||!c.height)continue;cached.push(r);c.width=c.width;try{c.__re(c)}catch(e){LB.journal.note(e)}}
    for(const f of hooks)try{f()}catch(e){LB.journal.note(e)}}
  function lost(){const t=performance.now();if(t-lastLost<3000)return false;lastLost=t;
    if(++nLost>=2&&!LB.lowMem){try{localStorage.setItem('lb-lowmem','1')}catch(e){}}   /* 2 pertes : finesse tactile au prochain chargement (jamais en plein combat) */
    repair();return true}
  /* contexte rendu : ce qui a été redessiné pendant la perte est resté vide ; une seule réparation pour tous les calques, sans compter une perte de plus */
  function restored(){if(!lost()&&!back)back=setTimeout(()=>{back=0;repair()},120)}
  function watch(c){c.addEventListener('contextlost',lost);c.addEventListener('contextrestored',restored);return c}
  function probe(){rdx.clearRect(0,0,1,1);rdx.drawImage(sen,0,0,1,1);return rdx.getImageData(0,0,1,1).data[3]>200||lost()}
  watch(sen);setInterval(()=>{if(!document.hidden)probe()},2000);
  return{
    watch,keep,lost,probe,onLost(f){hooks.push(f)},get gen(){return gen},   /* gen : change à chaque réparation, avant tout repeint ; un cache par clé la compare */
    set(name,o){sets.set(name,{name,uses:new Set(o.uses||[]),legue:new Set(o.legue||[]),free:o.free,built:false,last:0,timer:0});return name},
    use(name){const s=sets.get(name);if(!s)return;s.built=true;if(!sert(s)){s.last=performance.now();arm(s)}},
    enter(screen){if(screen===scr)return;const q=screen===suit?puis:null;scr=screen;suit=puis=null;/* l'écran attendu arrive : celui d'après devient l'écran attendu */if(q)suit=q;sets.forEach(s=>{if(!s.built||sert(s))return;if(s.legue.has(screen)){s.last=performance.now();arm(s)}else free(s)})},
    attend(screen,apres){if(screen===scr){/* on prépare l'écran affiché : celui qui est attendu le reste */if(apres)suit=apres;return}suit=screen;puis=apres||null},attendu:()=>suit,apres:()=>puis,
    screen:()=>scr,
    tracker:mkTrack,zero,
    stat(){const o={};sets.forEach((s,n)=>{o[n]={built:s.built,screens:[...s.uses]}});return o}}
})();
/* ---------- LB.rogne : un calque presque vide ne garde que sa partie peinte ----------
   LB.boite(L) : sa boîte peinte [x, y, l, h] en pixels du calque, null s'il est vide. Trois moitiés de suite, chaque pixel renforcé à chaque fois : un trait fin ou pâle n'échappe pas ; huit pixels de marge.
   LB.rogne(L) : le calque réduit à sa boîte, à la même finesse et au pixel entier (même image une fois posé), l'original vidé ; L lui-même s'il est plein. Sa recette le suit (LB.mem.keep). R._z : la place de la boîte dans l'original, en parts [x, y, l, h].
   LB.place(R,B) : où poser R quand l'original se posait en B = [x, y, l, h]. */
LB.boite=L=>{let s=L,w=L.width,h=L.height;const T=[];for(let i=0;i<3;i++){const p=[w,h];w=Math.ceil(w/2);h=Math.ceil(h/2);const e=document.createElement('canvas');e.width=w;e.height=h;const x=e.getContext('2d',{willReadFrequently:i===2});x.globalCompositeOperation='lighter';for(let j=0;j<4;j++)x.drawImage(s,0,0,p[0]/2,p[1]/2);s=e;T.push(e)}
  const D=s.getContext('2d').getImageData(0,0,w,h).data;T.forEach(LB.mem.zero);let a=w,b=h,e=-1,f=-1;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(D[(j*w+i)*4+3]){if(i<a)a=i;if(i>e)e=i;if(j<b)b=j;f=j}
  if(e<0)return null;a=Math.max(0,a-1)*8;b=Math.max(0,b-1)*8;return[a,b,Math.min(L.width,(e+2)*8)-a,Math.min(L.height,(f+2)*8)-b]};
LB.rogne=L=>{const W=L.width,H=L.height,B=W&&H?LB.boite(L):null;if(!B||B[2]*B[3]>W*H*.92)return L;const R=LB.cacheLayer(B[2],B[3],c=>c.drawImage(L,-B[0],-B[1]),{jet:true,k:1});R._z=[B[0]/W,B[1]/H,B[2]/W,B[3]/H];const re=L.__re;if(re)LB.mem.keep(R,e=>{const t=document.createElement('canvas');t.width=W;t.height=H;re(t);e.getContext('2d').drawImage(t,-B[0],-B[1]);LB.mem.zero(t)});LB.mem.zero(L);return R};
LB.place=(R,B)=>{const z=R._z;return z?[B[0]+B[2]*z[0],B[1]+B[3]*z[1],B[2]*z[2],B[3]*z[3]]:B};
