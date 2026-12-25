/* ---------- contres finaux de la planche docs/planches/contres-finaux-suite.html (validée le 25 déc. 2026 ; docs/decisions/2026-12-25-c3-contres-finaux.md) ----------
   L'esprit de lumière du Veilleur (LB.esprit) prend un vrai objet du lieu et le rend au boss ; le Veilleur le guide de loin. Aucune foudre. Rages 1 et 2 : 29-contres-rages.js (le muret : 29-contres-muret.js) ;
   ultimes : 29-contres-ultimes.js ; Égarés, rage 1, sans esprit : 29-contres-voute.js et GC3 (29-contres-rage.js).
   CF3.k, CF3.u : la scène en cours et les secondes depuis le départ du contre, lues dans S à chaque image (maj, appelée par drawScene) : la fin d'une phase continue sur la même horloge, sans mémoire.
   Une scène (CF3[k]) : E l'esprit, C les chocs, GU le Veilleur s'il fait un autre geste, fin ; fond(c, u) derrière le boss, corps(c, dessin du boss, u), dev(c, u, lanterne) devant, sec(u) la secousse, zoom les coups de la vue.
   nrm : l'ultime ouvre d'un coup la blessure que la rage 2 n'a pas faite (Facile, Normal). Temps : CF3_T (06-tables.js). ---------- */
const CF3=(()=>{const ESP=LB.esprit,EL=LB.elements,T=CF3_T,BOSS=['','egares','chef','souche','cerf'],
 ici=()=>S.ph===3?S.part===2?4:3:S.ph||1;
/* quel contre se joue, et depuis quand : [nom, u] ou null */
const quel=t=>{if(!S)return null;const n=ici(),m=S.mode,c=S.cfx;
  if(n===3&&m==='trans')return['souche',t-S.transT];
  if(n>1&&(m==='ko'||m==='card'&&S.cleared))return n===3?null:[BOSS[n],t-S.koT];
  if(!c||!c.ser||t<c.t0||m!=='play'&&m!=='dead')return null;
  const u=t-c.t0,r=c.ser.fin?'':c.ser.rage;if(c.ser.fin?n===1:!r)return null;const k=BOSS[n]+r;return u<=(T.fin[k]||99)+(k==='cerf2'?0:T.efface)?[k,u]:null};
/* calques gardés d'une image à l'autre : un ensemble par phase, rendu à la sortie ; vide() oublie ce qui a été cuit */
const TL={};[1,2,3].forEach(n=>{TL[n]=[];LB.mem.set('c3-contres-'+n,{uses:['p'+n],free(){TL[n].splice(0).forEach(([e,vide])=>{LB.mem.zero(e);vide()})}})});
const passe=(c,fn)=>{const F=A.f();if(!F)return;const q=(A.u-(T.fin[A.k]||99))/T.efface;if(q<=0){fn(F,c);return}
  const g=OUT3.toile_('v',c),M=c.getTransform();M.e+=OUT3.geo(c).off;g.save();g.setTransform(M);fn(F,g);g.restore();c.save();LB.ailes.raw(c);c.globalAlpha=Math.max(0,1-q);c.drawImage(g.canvas,0,0);c.restore()};
const A={EL:Object.assign({},EL,{noir:ESP.noir,jour:ESP.jour,lumiere:ESP.lumiere,lien:ESP.lien}),k:'',u:-1,vr:-1,nrm:false,quel,
 maj(t){const q=quel(t);A.k=q?q[0]:'';A.u=q?q[1]:-1;A.vr=-1;A.nrm=!!(S&&S.cfx&&S.cfx.nrm)},
 dur:()=>S.dk==='hard',
 /* la scène en cours, ou null */
 f(){const F=A[A.k];return F&&F.dev?F:null},
 /* le boss dessiné dans l'écran X des phases I et II, pris par la scène */
 ens(F,fn){const o=X;F.corps(o,g=>{X=g;try{fn()}finally{X=o}},A.u)},
 toile(w,h,vide){const n=S&&S.ph||1,e=LB.mem.watch(document.createElement('canvas'));LB.mem.use('c3-contres-'+n);e.width=w;e.height=h;TL[n].push([e,vide]);return e},
 /* outils du décor (12-lieu.js, 13-decor.js) et bras de la souche tombé (45-p3-corps.js) */
 get A3(){return DV.outils},brasD:(...a)=>BN.armDown(...a),
 /* derrière, puis devant le boss ; à la fin d'une rage, ce qui est resté au sol s'efface au lieu de disparaître d'un coup (le muret du cerf, lui, reste : 12-lieu.js) */
 fond(c){passe(c,(F,g)=>F.fond(g,A.u))},dev(c,L){passe(c,(F,g)=>F.dev(g,A.u,L))},
 fini:()=>A.u>(T.fin[A.k]||99),
 secousse(){const F=A.f();return F?F.sec(A.u):0},
 /* la vue se resserre à chaque coup, autour du boss : [grandissement, centre], ou null */
 cadre(){const F=A.f(),V=T.vue;if(!F||!F.zoom||!LB.access.get('shake'))return null;const z=EL.camera(A.u,F.zoom);return z>1.0005?[z,V[0]-(V[0]-W/2)/z,V[1]-(V[1]-H/2)/z]:null},
 /* souche, Facile et Normal : son bras droit part au premier coup de hache (0 à 1) */
 bras:u=>Math.max(0,Math.min(1,(u-T.bras[0])/T.bras[1])),
 /* rage 2 du cerf : le temps du boss attend pendant que l'esprit arrache le muret */
 tempsCerf:v=>v<=0?v:v<T.cerf2.H?v*SP.p3b.riposte.hit/T.cerf2.H:v-T.cerf2.plus};
ESP.guide(()=>{const F=A.f();if(!F||!F.E)return null;const g=F.GU||F,p=g.part||g.E.part;return A.u>p[1]+T.guide?null:{E:g.E,C:g.C,part:p,u:A.u}});
return A})();
