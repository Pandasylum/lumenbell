/* ---------- d'une salle à l'autre : la courte montée ----------
   Le dessin est C7M.PS (docs/planches/src-c7-passage) : un seul mouvement de caméra, de la salle quittée à la suivante, puis au sommet du Premier. Ici : quand la cage se bâtit, quand il part, ce qui suit.
   S.m.pas = { k la salle quittée, u où il en est (s), T sa durée, v son allure, I la salle telle qu'il la laisse, blessures comprises, fini } ; S.m.pr = le Premier qui attend au sommet, assis (debout en Épreuve : une suite de la phase II).
   Mouvement réduit : pas de passage, le noir d'avant (quitte, peintM). */
const PS=C7M.PS;
let BATI=null;   /* la cage en chantier : { k, L ce qui reste à peindre, t la prochaine pièce } */
LB.mem.set('passage',{uses:['p1'],free(){PS.libere();BATI=null}});
const batis7=k=>{BATI=null;if(!LB.motion.reduced())BATI={k,L:null,t:0}};
const suitPret=k=>k<M7T.salles-1?IMAGES.pret(k+2):SOMMET.pret();
/* sous le texte de la phase I : la salle 1 et son géant */
function*tiede1(){const la=()=>S.m&&S.m.k>=0;/* la montée a commencé sans l'attendre : ne pas remettre sa salle à zéro */while(!IMAGES.pret(1)&&!la())yield'attend';if(la())return;C7M.entre(0);yield;if(!la())yield*C7M.pretG(0)}
/* une pièce à la fois, jamais pendant qu'il se bat : le temps que le géant se lève, puis une fois qu'il est percé */
function batit7(){const M=S.m,b=BATI;if(!b||b.k!==M.k||gt<b.t||!M.p||!(M.gagne||heureM()<M.p.t-.2))return;
  if(!b.L){/* la fin de la cage reprend la bordure de la salle qui vient */if(b.k<M7T.salles-1&&!IMAGES.pret(b.k+2))return;LB.mem.use('passage');b.L=PS.etapes(b.k)}
  if(b.L.length){b.L.shift()();b.t=gt+M7T.bati}else BATI=null}
/* le sommet, prêté au passage : son décor, le Premier qui attend, ses premiers plans */
function monte7(){if(!SOMMET.pret())return false;LB.mem.use('premier');if(!S.m.pr)for(const _ of pose7());return true}
/* le même travail, un pas à la fois, pendant la mort du sixième géant (frappe7) : rien ne s'arrête quand la caméra part */
function*prepare7(){const M=S.m;yield*SOMMET.peu();if(S.m!==M||M.pr)return;LB.mem.use('premier');yield*pose7()}
function*pose7(){const M=S.m,C=C7P,avant=S.p;S.p=neufP();const debout=S.d.trial;if(debout)ouvreP();else{regle7(C,C7M.ET.n);C.EA.neuf()}M.pr=S.p;S.p=avant;/* son manteau tombe d'abord en place, par petits pas */if(!debout){const F=C.EA.F;while(!F.t.tiede(10))yield;yield*tiedeP()}
  /* en Épreuve il est déjà debout ; sinon il est encore assis, et l'entrée de la phase II reprend là */const lui=(c,T,a)=>debout?C.premier(c,M.pr.F,T,a):C.EA.peint(c,Math.min(P2E.vu,T),a);
  M.pr.vu=0;PS.sommet({HX:C.HX,GY:C.GY,fond(c,a){const SL=C.SL;/* son heure commence quand on le voit : son manteau se calcule pas à pas depuis zéro */if(!M.pr.vu){M.pr.vu=1;M.pr.o=gt}const T=gt-M.pr.o;SL.cx=480;SL.zoom=1;SL.vent=[0,0];SL.decor(c,a,{sc:.5,ba:.012*Math.sin(T*.7)});lui(c,T,a)},avant(c,a){C.SL.avant(c,a)}});
  /* ses calques se cuisent ici, dessinés à blanc */const e=document.createElement('canvas');e.width=960;e.height=540;const c=e.getContext('2d');const a=gt;for(const f of [()=>C.SL.decor(c,a,{sc:.5}),()=>lui(c,0,a),()=>C.SL.avant(c,a)]){yield;C.SL.cx=480;C.SL.zoom=1;C.SL.vent=[0,0];f()}LB.mem.zero(e)}
/* juste avant de partir, le géant à terre : les blessures de la salle se taillent d'avance pour part7, un morceau par image */
const GARDE_AV=1.9;   /* s avant de partir */
function avantPart7(){const M=S.m;if(!M.Q||heureM()<M.fin-GARDE_AV||!C7M.CUITES[M.k+1])return;if(M.blanc7!==M.Q){M.blanc7=M.Q;M.av7=PS.prevoit(M.Q,heureM(),gt+3)}
  if(M.av7&&M.av7.next().done)M.av7=null}
/* il part : dès que ce qui vient est là */
function part7(){const M=S.m,k=M.k;if(!suitPret(k)){if(k<M7T.salles-1)IMAGES.charge(k+2);return}if(k===M7T.salles-1&&!monte7())return;
  if(BATI&&BATI.L)while(BATI.L.length)BATI.L.shift()();BATI=null;PS.pose(k);LB.mem.use('passage');
  M.pas={k,u:0,T:PS.trajet().T,v:M.court||S.d.trial?M7T.passe.vu:M7T.passe.neuf,I:PS.garde(M.Q,heureM(),gt+3),fini:false}}
function avancePas(dt){const M=S.m,p=M.pas,k=p.k;if(S.mode==='play')S.runT+=dt;if(p.fini)return;
  /* de retour du menu, tout est à refaire */if(!IMAGES.pret(k+1)||!(k<M7T.salles-1?IMAGES.pret(k+2):monte7())){IMAGES.charge(k+1);if(k<M7T.salles-1)IMAGES.charge(k+2);gt-=dt;return}
  if(!PS.juste(k)){PS.pose(k);p.T=PS.trajet().T}
  p.u=Math.min(p.T,p.u+dt*p.v);if(p.u<p.T)return;LB.mem.zero(p.I);p.I=null;
  if(k===M7T.salles-1){p.fini=true;if(S.mode==='ko')cartePhase();return}
  M.pas=null;M.Q=null;M.p=null;M.arrive=true;salle(k+1);ouvreSalle()}
function peintPas(c,a){const p=S.m.pas,k=p.k;if(!PS.juste(k)||!IMAGES.pret(k+1)||!(k<M7T.salles-1?IMAGES.pret(k+2):monte7())){c.fillStyle='#04050f';c.fillRect(0,0,W,H);return}
  LB.mem.use('passage');PS.image(c,p.u,a,p.I&&p.I.width?p.I:null)}
/* la phase II commence là où le passage l'a laissé : même sommet, même Premier, sans noir */
function reste7(avant){const M=avant.m;if(M&&M.pas&&M.pas.fini&&M.pr&&S.p)Object.assign(S.p,{F:M.pr.F,o:M.pr.o,noir:gt-9,vient:true})}
