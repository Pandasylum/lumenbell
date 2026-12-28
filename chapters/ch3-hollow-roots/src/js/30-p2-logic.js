/* ---------- Phase II · La Ramure : sorts, passage de la Boule, tour du chef, contre (SP.p2) ----------
   Coupe du lot 11 : ces lignes vivaient dans 20-p1-logic.js, même code. SPELLS naît en phase I ; la table du chef lui est ajoutée, comme celle de la phase III (40-p3-logic.js). */
/* ---- phase II · La Ramure (SP.p2) : chaque menace garde dt = temps de l'impact depuis le départ du sort ; lead = avance de son apparition ---- */
Object.assign(SPELLS,{
  marcheur(dk){const c=P2.marcheur,o=[];for(let i=0;i<c.n[dk];i++){const h=c.hid[dk].includes(i);o.push({k:h?'hid':'vill',g:h?'tap':'rel',dt:P2.gap*(i+1),lead:P2.walk,i})}return{th:o,kind:'vill',cn:'liens'}},
  vfinal(dk){return{th:[{k:'vill',g:'rel',dt:P2.gap,lead:P2.walk,i:0}],kind:'vill',cn:'onde'}},
  fouet(dk,fin){   /* fin : ce fouet perd un coup au dernier assaut (8 au plus en Normal : les deux ; 10 en Difficile : le premier) */
    const c=P2.fouet;return{th:c.hit.slice(0,fin?2:c.n[dk]).map((h,j)=>({k:'fouet',g:'tap',dt:h,lead:c.lead,j})),kind:'att',cn:'fouet'}},
  racine(dk){const c=P2.racine;return{th:c.hit.slice(0,c.n[dk]).map((h,j)=>({k:'racine',g:'tap',dt:h,lead:c.lead,j})),kind:'att',cn:'pluie'}},
  /* Boule : la chaîne traverse (tenir jusqu'à la fin du passage), rappelée vers le haut, relancée au ras du sol : on relâche à l'impact comme pour un villageois. Difficile : Relâche piégée, un tap à trap entre les deux */
  boule(dk){const c=P2.boule,o=[];c.pass.forEach(([a,b],j)=>o.push({k:'pass',g:'pass',dt:b,w:b-a,lead:b,j}));c.contact.forEach((t,j)=>o.push({k:'ball',g:'rel',dt:t,lead:t,j,vtx:1,from:t-c.tenue[dk],sig:TENIR.sig}));
    if(dk==='hard')o.push({k:'trap',g:'tap',dt:c.trap,lead:c.trap});return{th:o,kind:'att',cn:'onde'}},
  etreinte(dk){const c=P2.etreinte,o=[],n=c.n[dk];for(let i=0;i<n;i++)o.push({k:'etr',g:'tap',dt:c.at+i*c.step,lead:c.lead,i,n,side:i%2?1:-1});
    o.push({k:'vill',g:'rel',dt:c.at+(n-1)*c.step+c.vill,lead:P2.walk,i:0});return{th:o,kind:'att',cn:'rage'}},
  glands(dk){return{th:P2.glands.hit.map((h,i)=>({k:'gland',g:'tap',dt:h,lead:P2.glands.lead,i,n:P2.glands.hit.length})),kind:'att',cn:'rage'}}
});
/* passage de la Boule (phase II) : la garde doit être tenue (appui avant pa + TENIR.passe) jusqu'à la fin du passage ; relâcher ou taper pendant le passage = 1 PV.
   Ne touche pas à l'état du bouclier (S.pl) : tenir n'est pas parer. */
function passStep(th){if(S.held&&gt>th.ti-th.w)th.vu=1;const pa=th.ti-th.w,lim=pa+(S.ph===3?TENIR.grace:TENIR.passe);
  if(gt<lim)return;
  /* la charge du cerf : ratée, le coup arrive avec les bois ; lâchée, le dôme se brise tout de suite ; prise trop tard, il cède au choc */
  if(S.ph===3&&(th.fi||!S.held||S.pressT>lim)){if(!th.fi){th.fi=gt;if(th.vu&&!S.held)briseC3(th.ser)}if(gt<th.ti)return;if(S.held){S.held=false;$('ward').classList.remove('down');briseC3(th.ser)}th.choc=1;missTh(th);return}
  if(!S.held||S.pressT>lim){th.res='miss';th.mT=gt;hurt(th);return}
  if(gt>=th.ti){th.res='ok';th.okT=S.fat0=gt;S.fb={t0:gt,perfect:false,dome:1}}}
/* le tour du chef (phase II) : rage, dernier assaut ou série tirée au hasard */
function turn2(){
  const n=LB.rageState.check(S,thrKeys(),true);
  if(n){S.roar={t0:gt,t1:gt+LB.rageState.dur(n),n};S.nextAt=S.roar.t1;S.shake=10;return}
  if(S.rageNext&&!S.finalDone){const r=S.rageNext;S.rageNext=0;plan([r===1?'etreinte':'glands'],gt,{rage:r});return}
  if(!S.finalDone&&LB.rageState.isFinal(S,true)){S.finalDone=true;S.roar={t0:gt,t1:gt+LB.BOSS_RULES.rageDur2,n:9};S.shake=10;plan(P2.final[S.dk],S.roar.t1,{fin:true,rage:9,starts:P2.finalAt[S.dk]});return}
  comboSeries()}
const restOf=ser=>S.dk==='hard'&&ser&&ser.combo?P1.rest.hard:0;
/* le contre d'une série : celui de son dernier sort ; rages et dernier assaut ont le leur */
const CN2={marcheur:'liens',fouet:'fouet',racine:'pluie',boule:'boule',vfinal:'onde'};   /* liens, fouet, pluie : contres propres (planche c3-contres v3, 38-p2-render.js) */
