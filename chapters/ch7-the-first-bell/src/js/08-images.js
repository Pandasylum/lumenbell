/* ---------- les salles peintes : une image par salle, hors de la page, chargée quand on en approche ----------
   Le build écrit images/<n>.js à côté de la page, comme les groupes de sons (build/build_chapter.py, clé « images » de chapter.json) : une page ouverte sans serveur ne peut pas lire une image à côté d'elle.
   IMAGES.charge(n) l'apporte et la décode ; IMAGES.garde([n…]) rend les autres. Jamais plus de deux salles en mémoire : celle où l'on est, celle d'après. C7M.CUITES est l'endroit où le dessin les lit. */
const IMAGES=(()=>{const L=new Map(),sac=()=>window.LB_IMG=window.LB_IMG||{};
  const decode=async(n,src)=>{const i=new Image();i.src=src;await i.decode();const e=document.createElement('canvas');e.width=i.width;e.height=i.height;e.getContext('2d').drawImage(i,0,0);return e};
  const pose=(n,o)=>{const src=sac()[n];delete sac()[n];if(!src)return rate(n,o);decode(n,src).then(e=>{if(L.get(n)!==o){LB.mem.zero(e);return}o.pret=true;C7M.CUITES[n]=e},()=>rate(n,o))};
  /* un fichier qui n'arrive pas : on le redemande, la salle attend dans le noir */const rate=(n,o)=>{if(L.get(n)===o){L.delete(n);setTimeout(()=>{if(o.veut&&!L.has(n))charge(n)},IMG_T.encore)}};
  function charge(n){if(L.has(n))return;const o={pret:false,veut:true};L.set(n,o);const s=document.createElement('script');s.src='images/'+n+'.js';s.onload=()=>{s.remove();pose(n,o)};s.onerror=()=>{s.remove();rate(n,o)};document.head.appendChild(s)}
  function rend(n){const o=L.get(n);if(!o)return;o.veut=false;L.delete(n);const e=C7M.CUITES[n];if(e)for(const q of e.mips||[e])LB.mem.zero(q);delete C7M.CUITES[n]}
  /* une image donnée à qui la gardera et la rendra lui-même */const prends=n=>{const e=C7M.CUITES[n];L.delete(n);delete C7M.CUITES[n];return e};
  /* des images gardées telles quelles, sans copie dans un canvas : le navigateur les décode et les lâche lui-même (les vues du hall, 62-films-dessin.js). Rend { nom : image } */
  const brute=n=>new Promise(r=>{const va=()=>{const s=document.createElement('script');s.src='images/'+n+'.js';s.onload=()=>{s.remove();const i=new Image();i.onload=()=>r([n,i]);i.onerror=encore;i.src=sac()[n];delete sac()[n]};s.onerror=()=>{s.remove();encore()};document.head.appendChild(s)},encore=()=>setTimeout(va,IMG_T.encore);va()});
  const brutes=N=>Promise.all(N.map(brute)).then(Object.fromEntries);
  return{charge,brutes,prends,pret:n=>!!(L.get(n)&&L.get(n).pret),garde(G){for(const n of [...L.keys()])if(!G.includes(n))rend(n)}}})();
/* ---------- TARD : un calque des planches ne prend sa mémoire qu'au premier dessin ----------
   La montée emporte le dessin de six chapitres et du sommet : leurs modules cuisaient d'avance des calques qu'elle ne montre jamais (cent mégaoctets). Même appel que LB.cacheLayer, même canvas rendu ; tant que personne ne le dessine, ne lit sa taille ou ne peint dessus, il est vide. */
/* un calque presque vide des films : rogné à ce qui est peint (LB.rogne), il se pose comme l'original (drawImage à quatre mesures, ci-dessous) ; L : la liste des calques à rendre */
const rogne7=(e,L)=>{const R=LB.rogne(e);if(R!==e){R.rogne7=true;R.l=e.l;R.h=e.h;L.push(R)}return R};
/* sous un texte, un dessin à blanc est rejoué, un calque de plus à chaque fois (LB.prep.point) ; celui qu'un autre demande se cuit avec lui */
const PIECE7={oui:false,n:0,fait(f,c){if(!this.oui)return f();if(!this.n)LB.prep.point();this.n++;try{f()}finally{this.n--}LB.prep.peint(c,true)},une(f){this.oui=true;try{f()}finally{this.oui=false;this.n=0}}};
const TARD=(()=>{const P=CanvasRenderingContext2D.prototype,C=HTMLCanvasElement.prototype;for(const f of ['drawImage','createPattern']){const d=P[f];P[f]=function(i,...a){if(i&&i.cuis)i.cuis();if(i&&i.rogne7&&a.length===4)a=LB.place(i,a);return d.call(this,i,...a)}}
  /* les palettes changées en cours de route (pile : [palette, teinte, valeur d'avant]) : un calque se peint avec celles de sa création */
  const pile=[],sous=(S,f)=>{const avant=[],met=(R,k,v)=>{avant.push([R,k,R[k]]);R[k]=v};for(let i=pile.length-1;i>=0;i--)for(const [R,k,v] of pile[i])met(R,k,v);for(const q of S)met(...q);try{f()}finally{for(let i=avant.length-1;i>=0;i--){const [R,k,v]=avant[i];R[k]=v}}};
  const tard=(w,h,draw,o)=>{o=o||{};const S=pile.flatMap(q=>q.map(([R,k])=>[R,k,R[k]]));const k=o.k||LB.dpr,rd=o.round||Math.ceil,ty=Math.floor((o.y0||0)*k),c=document.createElement('canvas');
    const rends=()=>{delete c.cuis;delete c.width;delete c.height;delete c.getContext};
    const cuis=()=>PIECE7.fait(cuis0,c),cuis0=()=>{rends();c.width=rd(w*k);c.height=Math.max(1,rd(h*k)-ty);const paint=e=>sous(S,()=>{const x=e.getContext('2d');x.setTransform(k,0,0,k,0,-ty);draw(x)});paint(c);if(LB.mem){LB.mem.watch(c);if(!o.jet)LB.mem.keep(c,paint)}};
    c.width=c.height=0;c.cuis=cuis;c.getContext=(...a)=>{cuis();return c.getContext(...a)};
    for(const n of ['width','height'])Object.defineProperty(c,n,{configurable:true,get(){cuis();return c[n]},set(v){/* vidé avant d'avoir servi : il reste vide */if(v){cuis();c[n]=v}}});
    return c};
  tard.pile=pile;return tard})();
