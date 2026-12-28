// Chapitre I, phases II et III : rages fixes et ultimes (docs/decisions/2026-12-27-c1-ultimes-rages-fixes.md), dans les trois difficultés, sur build/out/test.html en temps simulé, sans rendu.
//  - chaque rage et chaque ultime joue toujours la même suite de coups, tout arrêté : la riposte part, le palier est payé ;
//  - un seul coup raté : 1 PV, la suite va au bout, aucune riposte, puis la même suite recommence ;
//  - après une rage, chaque sort ordinaire finit par son coup de queue (deux après la rage 2 du Difficile, aucun en Facile : deux coups au plus par sort) ;
//  - les trois ultimes se dessinent d'un bout à l'autre, et une défaite en plein ultime rend le Colosse au combat.
const path=require('path');const launch=require('./launch'),{horloge}=require('./horloge'),leger=require('./leger');
const F='ram stomp',G='ram stomp geyser',cl=n=>'claw '.repeat(n).trim(),r=(k,n)=>Array(n).fill(k).join(' ');
// [phase, seconde vie, PV (rang du palier, ou 'fin'), suites attendues Facile, Normal, Difficile]
const CAS={
 'Fonderie, rage 1':[2,0,0,['clawA clawB tail','clawA clawB rock rock tail','fall fall fall clawA clawB tail']],
 'Fonderie, rage 2':[2,0,1,[null,null,'fall fall fall rock rock tail tail']],
 'Fonderie, ultime':[2,0,'fin',['clawA wave wave pique','clawA clawB wave wave lave pique','clawA clawB clawA wave wave wave lave pique']],
 'Clocher 1, rage 1':[3,0,0,['blast gs gs','blast gs gs gs blast','blast gs gs gs blast blast']],
 'Clocher 1, rage 2':[3,0,1,[null,null,'blast ice ice ice ice ice blast']],
 'Clocher 1, ultime':[3,0,'fin',[F+' claw vol',G+' claw claw vol',G+' claw claw blast blast vol']],
 'Clocher 2, rage 1':[3,1,0,['blast wave wave','blast wave wave wave claw claw blast','blast wave wave wave claw claw blast blast']],
 'Clocher 2, rage 2':[3,1,1,[null,null,'blast whip whip whip whip blast blast blast']],
 'Clocher 2, ultime':[3,1,'fin',['gs feu feu gs','gs gs feu feu feu boule boule gs','gs gs gs feu feu feu feu boule boule gs']]};
(async()=>{const errs=[],b=await launch();const c=await b.newContext({viewport:{width:960,height:540}});await horloge(c);await leger(c);const pg=await c.newPage();pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+path.resolve(__dirname,'../build/out/test.html'));await pg.evaluate(()=>window.__avance(300));
// joue le combat depuis un état : note les coups résolus ; rate = rang du coup à manquer (0 : aucun) ; s'arrête à la riposte, à la fin de phase, ou quand deux suites ont été jouées
await pg.evaluate(()=>{window.__joue=(d,ph,v2,pal,rate,basique)=>{const T=window.__t;T.applyDiff(d);T.goPhase(ph);if(T.getPaused())T.start();const S=T.getR()||T.getQ(),D=T.getDIFF().bd,L=ph===2?D.rages:D.rages3,fin=pal==='fin',LG=[],vus=new Set;
  if(ph===3)S.healed=!!v2;S.mode='play';S.boss.s='idle';S.boss.t=0;S.boss.wait=.1;S.bhp=fin?1:L[pal];S.php=9;
  if(ph===2){S.rn=S.rend=fin?L.length:pal;S.enraged=S.rend>0;S.rage2=S.rend>1}else{S.u5=fin||pal>0;S.u55=fin;S.rage=fin?L.length:pal;S.last='greatsword'}
  if(basique){S.bhp=ph===2?D.hp:D.hp3;S.rn=S.rend=S.rage=basique;S.enraged=true;S.rage2=basique>1;S.u5=S.u55=true;S.last=ph===2?'claws':'greatsword'}
  const pv=S.bhp;let suite=[],n=0,cn=null,atk=null;
  for(let i=0;i<60*60;i++){const a=S.atk;
   if(a){const h=a.hits.find(h=>!h.done);if(h&&h.at-a.t<.06&&n+1!==rate&&(S.pl.s==='ready'||S.pl.s==='recover'||S.pl.s==='hurt')){S.pl.s='ready';T.press()}}
   T.adv(1/60);for(const q of [a,S.atk])if(q)for(const h of q.hits)if(h.done&&!vus.has(h)){vus.add(h);n++;suite.push(h.k+(h.ok?'':'!'))}
   if(basique&&!S.atk&&suite.length){LG.push(suite);break}
   if(S.mode==='lost'){LG.push(suite.concat('MORT'));break}
   if(S.cn||S.mode==='lake'||S.mode==='finale'){LG.push(suite);cn=S.cn?S.cn.k:S.mode;break}
   if(S.boss.s==='fail'&&suite.length){LG.push(suite);suite=[];if(LG.length>2)break}}
  return{L:LG.map(s=>s.join(' ')),cn,php:9-S.php,bhp:S.bhp,pv}}});
const dit=(ok,m)=>{if(!ok){errs.push(m);console.log('KO',m)}};let nb=0;
for(const[nom,[ph,v2,pal,att]]of Object.entries(CAS))for(const[i,d]of['easy','normal','hard'].entries()){if(!att[i])continue;const A=att[i],qui=nom+' ('+d+')',N=A.split(' ').length;
 for(let k=0;k<2;k++){const o=await pg.evaluate(a=>window.__joue(...a),[d,ph,v2,pal,0]);dit(o.L.length===1&&o.L[0]===A&&o.cn&&o.php===0,qui+' tout arrêté : '+JSON.stringify(o)+' ; attendu : '+A)}
 for(const x of[1,N]){const o=await pg.evaluate(a=>window.__joue(...a),[d,ph,v2,pal,x]),R=A.split(' ');R[x-1]+='!';dit(o.L.length===2&&o.L[0]===R.join(' ')&&o.L[1]===A&&o.cn&&o.php===1&&o.bhp===o.pv,qui+' coup '+x+' raté : '+JSON.stringify(o)+' ; attendu : '+R.join(' ')+' puis la même suite entière')}nb++}
for(const[d,n]of[['easy',1],['normal',1],['hard',1],['hard',2]])for(const[ph,q]of[[2,'tail'],[3,'blast']]){const o=await pg.evaluate(a=>window.__joue(...a),[d,ph,0,0,0,n]),L=(o.L[0]||'').split(' ');let k=0;while(L[L.length-1-k]===q)k++;const veut=d==='easy'?0:n;dit(k===veut,`phase ${ph} (${d}) après la rage ${n} : ${k} coup(s) de queue, attendu ${veut} (${o.L[0]})`)}
// le dessin des trois ultimes, d'un bout à l'autre, puis une défaite en plein ultime : aucune erreur de script, le Colosse revient au repos
for(const d of['easy','hard'])for(const[ph,v2]of[[2,0],[3,0],[3,1]])for(const mort of[0,1]){const o=await pg.evaluate(async([d,ph,v2,mort])=>{const T=window.__t;T.applyDiff(d);T.goPhase(ph);if(T.getPaused())T.start();const S=T.getR()||T.getQ();if(ph===3){S.healed=!!v2;S.u5=S.u55=true}else S.rn=S.rend=2;
 S.mode='play';S.boss.s='idle';S.boss.t=0;S.boss.wait=.1;S.bhp=1;S.php=mort?1:9;let t=0;
 for(;t<16&&S.mode!=='lake'&&S.mode!=='finale'&&!(S.mode==='lost'&&S.lt2>1.2);t+=1/60){const a=S.atk,h=a&&a.hits.find(h=>!h.done);if(!mort&&h&&h.at-a.t<.06&&S.pl.s!=='act'){S.pl.s='ready';T.press()}if(S.mode==='lost')S.lt2=(S.lt2||0)+1/60;if(Math.round(t*60)%12)T.adv(1/60);else await window.__avance(1000/60)}
 return{mode:S.mode,atk:S.atk&&S.atk.kind,cn:!!S.cn,m:!!(S.atk&&S.atk.m)}},[d,ph,v2,mort]);dit(mort?o.mode==='lost'&&!o.m:o.mode!=='lost',`dessin, phase ${ph}${v2?' (seconde vie)':''} ${d}${mort?', défaite':''} : ${JSON.stringify(o)}`)}
console.log(nb+' suites jouées, erreurs :',errs);await b.close();process.exit(errs.length?1:0)})();
