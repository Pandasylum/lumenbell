/* ---------- phase I, L'Argenté : ses sorts, ses rages, ses scènes, branchés sur le combat commun (20-combat.js) ----------
   Les dessins : 21-p1-plans.js. Les scènes : 83-entree-p1.js, 84-fin-p1.js. */
PHASES[1]=Object.assign(combat5({ph:'p1',
  SORTS:{baton:{f:pBaton},chaine:{f:pChaine},vague:{f:pVague,tenir:1},rassemblee:{f:pRass,tenir:1}},
  rages:[()=>pRage1(),()=>pRage2()],noms:['rage1','rage2'],ultime:()=>pUltime(),
  /* sa lanterne est déjà au sol : l'ultime reprend là, sans la reposer */reprise:[3.1,Object.assign({},DM.garde,{x:540,pose2:1})],
  relais:()=>pRelais(),protege,garde:Object.assign({},PO.garde,{x:GX}),
  cible:(p,h)=>AV.geo(p.f(h)).poitrine,
  pose:p=>poseDe(p),rendre:(c,p,t,amb)=>rendre(c,p,t,amb)}),{
  uses:['jeu','p1'],
  entree(){const E=sEntree1();return{E,len:12,nom:9.1,sons:SON_E1,cam:t=>cadre(CAM_E1,t),noir:t=>ez(1-S01(t,.1,.7)),bandes:t=>1-S01(t,11.6,.35),dessine(c,t){rendreFilm(c,E,t,t+3)}}},
  /* la fin part de l'ultime qui vient de toucher : même plan, même horloge. dec : où en est la scène au moment du coup */
  sortie(U){if(!U||U.id!=='ultime'){U=rythmer(pUltime(),'p1');poseDe(U)}const E=pEveil(U),dec=DEC+EV.frappe;return{E,len:E.len,dec,sons:SON_EV,cam:t=>cadre(CAM_EV,t-DEC),noir:t=>ez(S01(t,E.len-1.05,.9)),bandes:t=>S01(t,dec,.35),dessine(c,t){rendreEveil(c,E,t,gt,cadre(CAM_EV,t-DEC))}}}});
/* ---- les sons des plans ---- [instant de dessin, son de SFX, volume, hauteur], calés sur les coups du plan */
const SONS5={
  baton:p=>p.beats.map((b,i)=>[b.t-.2,'fend',1,i?1.08:1]),
  chaine:p=>[[1.62,'chaine',.7],[p.beats[0].t-.42,'lancechaine'],[p.beats[1].t-.42,'lancechaine',.9,1.1]],
  vague:p=>[[1.95,'fend',.8,.8],[2.05,'vague'],[p.beats[1].t-.02,'plante',.6],[p.beats[2].t-.2,'fend',1,1.1]],
  rassemblee:p=>[[1.3,'souffle',.8],[p.beats[0].c-.12,'vague',.8,1.15],[p.beats[0].t+.8,'renvoi'],[p.beats[0].t+RV.H,'impact',.8],[6.5,'plante'],[6.56,'fissure',.8]],
  relais:p=>[[.35,'roche',.7],[p.beats[0].t-.2,'fend'],[2.5,'poing'],[p.beats[2].t-.2,'fend',1,1.08],[p.beats[3].t-.32,'poing',.8]],
  rage1:p=>[[.98,'plante'],[1.0,'gronde'],[1.72,'roche'],[p.beats[0].t-.2,'fend'],[4.36,'poing'],[p.beats[2].t-.2,'fend',1,1.08],[p.beats[3].c-.7,'vague'],[p.beats[4].t-.2,'fend',1.1,.95]],
  rage2:p=>[[1.32,'arrache'],[1.4,'gronde',.7],...[0,1,2,4].map(i=>[p.beats[i].t-.45,'lancechaine',1,.85]),[p.beats[3].c-.7,'vague'],[p.beats[3].c-.2,'chaine'],[p.beats[3].c+.4,'chaine',.9],[p.beats[3].c+1,'chaine',.9]],
  ultime:p=>[[2.02,'pose'],...[0,2,4].map(i=>[p.beats[i].t-.24,'fend',1.1,.88]),[p.beats[1].t-.1,'poing',.6],[p.beats[3].c-.72,'poing',.7],[p.beats[3].c-.7,'vague']]};
/* le contre : l'appel part avec l'appui (perce), le coup avec l'impact (frappe) ; ici ce qu'il reste à entendre entre les deux et après */
const CONTRE5={bras:o=>[[o.ts+.5,'embrase',.8],[o.hit+.02,'roche']],chaine:o=>[[o.ts+.3,'chaine'],[o.hit-.1,'lancechaine'],[o.hit+.05,'verre']],cendre:o=>[[o.ts+.35,'embrase'],[o.hit+.06,'verre'],[o.hit+.6,'braises']]};
function sonsDe(p){const L=[],un=(q,d,to)=>{const f=(SONS5['p'+S.ph]||SONS5)[q.id];if(f)for(const s of f(q))if(present(s[0])&&s[0]<to)L.push([s[0]+d,...s.slice(1)])};
  if(p.sorts){p.sorts.forEach(({q,D},i)=>un(q,D,i<p.sorts.length-1?q.ouv.to:LOIN));for(const b of p.beats)if(b.prot)L.push([b.t-1.2,'roche',.7],[b.t-.32,'poing',.8])}else un(p,0,LOIN);
  const o=p.ouv;if(o){L.push([o.tc-.02,'avale',.7]);if(o.faux||o.op2)L.push([(o.op2||o.op)-.3,'avale',.7,1.15]);if(o.gros)L.push(...CONTRE5[o.fin](o))}return L.sort((a,b)=>a[0]-b[0])}
