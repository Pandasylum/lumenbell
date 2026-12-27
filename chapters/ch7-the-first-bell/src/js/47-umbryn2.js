/* ---------- phase III, deuxième partie : le Premier est libre, il se bat à nos côtés ----------
   Même moteur (33-premier.js), dessin de 14-umbryn2.js. Il prend le premier choc, nous finissons le geste ; aucun contre ne le touche, chacun ouvre une plaie sur l'Umbryn, qui reste ouverte.
   La suite F porte en plus : Q la pose demandée, F.P la pose droite (C7D.pantin) ; suite les sorts en cours ; ct le contre du dernier ; m.rate vrai tant qu'il n'est pas gagné ; opt.plaies ses plaies ; vue la caméra du contre.
   F.base : ce qui reste d'un enchaînement à l'autre, { plaies, la ses doigts allumés, us la salle abîmée (sa voûte s'ouvre, ses dalles se lèvent) }.
   S.p.vieux : l'enchaînement d'avant, dont les traces au sol s'effacent. Un sort qui attend un geste (percer, marteler) retient son souffle (q.gel) : tout ce qui le suit attend avec lui.
   Ses rages (C7D.RAGES, la table de la planche) sont des enchaînements, comme en première partie : S.p.rg celle qui court, S.p.der la dernière jouée, pour qu'elle reparte sans le cri. Un raté coûte 1 PV, elle va au bout, puis repart tant qu'elle n'est pas touchée.
   L'ultime : sa jauge tombe à zéro, un silence, elle se remplit d'un coup (koD) ; le Premier prend le coup pour nous, et la troisième partie suit. */
LB.mem.set('umbryn2',{uses:['p3'],free:()=>SOMMET3D.rend()});
const SOMMET3D=sommetDe(P3T.images,C7D,()=>{C7D.PR.init();C7D.ARM.init();C7D.US_.init();C7D.CL7.init()});
/* le moteur lit les arrêts d'un contre sous « arrets » */
for(const CT of [...[...D3S.tous,D3S.dragon,'cer2'].map(n=>C7D.SORTS[n].contre),...Object.values(C7D.RAGES).map(G=>G.contre)])CT.arrets=CT.arret
function ouvreD(F){const p=S.p;F.m={rate:1,d:'N'};F.ct={h:0};F.suite=p.L;F.base={plaies:[],la:[0,0,0,0,0],us:0};F.opt=resteD(F.base);F.Q=F.P;F.P=C7D.pantin(F.Q);
  F.vue=(T,Z)=>{const k=S.p.contre;return k&&k.CT.cam&&T>k.tc?k.CT.cam(T-k.tc,Z):Z}}
/* la salle et elle, telles que le dernier enchaînement les a laissées */
const resteD=B=>{const{plaies,la,us}=B;return{plaies,la:()=>la,usure:()=>us}};
/* chaque sort une fois avant d'en revoir un ; une suite de deux dès que le premier est passé. En Difficile, sa première rage passée, les deux suites dures viennent d'abord, une fois chacune */
function choisitD(){const p=S.p,au=L=>L[Math.floor(Math.random()*L.length)],vus=p.vus,six=LB.choixVharos()==='sacrifier',tous=six?[...D3S.tous,D3S.dragon]:D3S.tous;if(!p.tas||!p.tas.length)p.tas=tous.slice();
  const suites=S.dk==='easy'?[]:D3S.suites.filter(L=>(six||!L.includes(D3S.dragon))&&L.some(n=>p.tas.includes(n))&&!vus.includes(L[0])),dur=(p.dur||[]).find(L=>!vus.includes(L[0])),seuls=p.tas.filter(n=>!vus.includes(n));
  const L=dur||(vus.length&&suites.length&&Math.random()<D3S.deux?au(suites):[au(seuls.length?seuls:tous.filter(n=>!vus.includes(n)))]);
  if(dur)p.dur=p.dur.filter(x=>x!==dur);p.tas=p.tas.filter(n=>!L.includes(n));return p.vus=L}
/* un raté, ou notre chute, l'a laissé devant : il revient d'un bond derrière nous */
function bondD(F,T){const [dx,dy]=C7D.px2(F,T),loin=Math.abs(dx)>D3T.bond[2];F.dou=t=>{const u=borne((t-T)/D3T.bond[0]),k=1-doux(u);return[dx*k,dy*k-(loin?D3T.bond[1]*Math.sin(Math.PI*u):0)]}}
function noueD(L){const p=S.p,F=p.F,B=F.base,G=p.rg&&C7D.RAGES[p.rg],T=heureP();bondD(F,T);B.la=F.opt.la(T,F);B.us=F.opt.usure(T,F);
  /* la plaie du dernier contre reste ouverte */if(!F.m.rate)for(const [n] of F.ct.plaie||[])if(!B.plaies.includes(n))B.plaies.push(n);
  p.vieux={L:F.suite.map(q=>({q,x:q.vu})),t:heureP()};F.suite=p.L;F.beats=[];F.ct=G?G.contre:C7D.SORTS[L[L.length-1]].contre;F.m.rate=1;F.opt=Object.assign(resteD(B),G&&G.o({la:B.la,us:B.us}),{repris:p.repris});for(const k in F)if(/^_/.test(k)||['co','gu','fiG'].includes(k))F[k]=null}
/* ---------- ses rages ---------- */
function rageD(k){const p=S.p,L=C7D.RAGES[k].L;p.repris=p.der===k;p.rg=p.der=k;enchaine(p.repris?L.slice(1):L)}
/* touchée : les attaques normales reprennent */
function calmeD(){const p=S.p;if(p.rg==='r1'&&S.dk==='hard')p.dur=D3S.dur;p.rg=p.der=null;p.repris=false}
/* le dernier coup porté : la barre reste à l'écran le temps qu'elle se remplisse, puis le rideau de la scène */
function koD(T){const p=S.p,k=p.contre;if(p.rideau)return;const t=p.rg==='ult'&&k?k.tc+C7D.UF.plein:T;if(p.rg==='ult'&&!p.pleine&&T>=t){p.pleine=true;S.bossHp=S.bossMax;vies()}if(p.rg!=='ult'||T>=t+D3T.jauge){p.rideau=true;sceneKo()}}
function gesteD(q,g,b){const o=S.p.o+q.t0;
  if(b.k==='percer'){g.o=o+b.op;g.fin=g.o+D3T.ouvre;g.cap=b.t-D3T.tient[0];g.tp=b.t}
  if(b.k==='tenir'&&b.rel)g.cap=b.t;
  if(b.k==='mart'){g.cap=b.t1-D3T.tient[1];const V=LB.marteler.arme({}),m=g.m={k:'mart',get t(){return q.t0+b.t},tc:[],n:b.but,but:0,der:g.t,t1:LOIN,tot:0,
      duel(t){LB.marteler.bras(V,this.tc.length,this.but,Math.max(0,t-(this.tc.length?this.tc[this.tc.length-1]:this.t)));return Object.assign({},V,{L:this.tc})}};q.m=m;S.p.F.beats.push(m)}}
/* tout ce qui vient après T attend d ; d négatif : on saute à l'instant du geste, ce qui restait avant lui ne se joue pas */
function glisseD(g,T,d){const p=S.p,F=p.F,k0=d<0?T-d:T,h=L=>L.filter(([t])=>t<=T||t>=k0).map(([t,...r])=>[t>T?t+d:t,...r]);
  pose2(F,h(F.keys),T);F.sec=h(F.sec);p.sons=h(p.sons);F.imp=F.imp.filter(b=>b.t<=T||b.t>=k0).map(b=>b.t>T?Object.assign({},b,{t:b.t+d}):b);p.fin+=d;
  p.L.forEach((q,i)=>{if(i>g.i)q.t0+=d});
  for(const x of p.G.slice(p.G.indexOf(g)+1)){for(const n of ['t','a','b','o','fin'])if(x[n]!=null)x[n]+=d;if(x.m)x.m.der+=d}}
function lacheD(q,T){const{t0,g}=q.gel;q.gel=null;glisseD(g,T,q.t0-t0-LOIN)}
function passeD(){const p=S.p,T=heureP();for(const q of p.L)if(q.gel&&q.gel.g.res)lacheD(q,T);const g=p.G.find(g=>!g.res&&g.cap!=null),q=g&&p.L[g.i];
  /* l'image s'arrête un instant sur chacun de ses vrais chocs */
  for(const o of p.L){const u=T-o.t0,A=o.s.arret||[];o.ar=o.ar||0;while(o.ar<A.length&&u>=A[o.ar][0]){if(u<A[o.ar][0]+D3T.tard)LB.impact.stop(A[o.ar][1]);o.ar++}}
  if(g&&g.k==='percer'&&p.rate&&gt>=g.o&&!q.gel){/* déjà touché : l'ouverture se referme sans nous attendre */g.res='passe';q.manque=true;return}
  if(g&&T-q.t0>g.cap){if(!q.gel){q.gel={t0:q.t0,g};glisseD(g,T,LOIN)}q.t0=T-g.cap}}
function perceD(g){const p=S.p,F=p.F,T=heureP(),q=p.L[g.i];g.res='ok';p.perce=gt;if(q.gel)lacheD(q,T);const d=T-g.tp-q.t0;q.t0+=d;glisseD(g,T,d);
  p.sons=p.sons.concat(g.sons.map(([t,...r])=>[T+t,...r])).sort((a,b)=>a[0]-b[0]);F.sec=F.sec.concat(g.sec.map(([t,k])=>[T+t,k]));LB.tuto.note('pierce');LB.feats.unlock('5-percer')}
/* le dernier appui repousse le souffle ; s'il vient avant l'heure de la planche, le sort se presse d'y arriver (D3T.presse), pour que la suite parte sans attendre */
function marteleD(g){const m=g.m,q=S.p.L[g.i];if(!m.fait){marteleU(g);if(g.res==='rate'&&q.gel)lacheD(q,heureP());if(g.res!=='ok')return;m.fait=1;m.t0=q.gel?null:q.t0;m.t1=LOIN;g.res=null}
  if(q.gel)g.res='ok';else{const T=heureP(),k=q.t0-T+g.cap;q.t0-=Math.min(Math.max(0,k),S.dt*D3T.presse);if(T-q.t0>=g.cap-.001)g.res='ok'}
  if(g.res){const T=heureP();m.t1=T+D3T.fin;if(q.gel)lacheD(q,T);else if(m.t0!=null&&q.t0<m.t0)glisseD(g,T,q.t0-m.t0)}}
function manqueD(g){manqueU(g);const q=S.p.L[g.i];if(q.gel)lacheD(q,heureP())}
/* raté : la suite attend que la bête soit redevenue sa main */
function partD(q){const p=S.p;p.fin=Math.max(p.fin,q.t0+q.s.dur+D3T.rentre)}
function repondD(F,CT){const p=S.p;F.ct=CT;F.m.rate=0}
/* où porte le contre : sur elle, jamais sur le Premier */
function cibleD(){const F=S.p.F,s=F.s;if(!s)return[600,200];const C=C7D,n=((F.ct.plaie||[])[0]||['flanc'])[0],v=D3T.vise[n];if(!v){const d=C.UM.doigts(s)[2];return[d[0],d[1]-20]}const Q=C.UM.LIB(s),P=n==='tete'?Q.T:Q.O;return[P[0]+v[0],P[1]+v[1]]}
/* nous tombons : son souffle s'éteint, le Premier met le genou à terre à côté de nous (sa pose vaincue, planche de la phase II) */
function poseD(T){for(const q of S.p.L){q.gel=null;if(q.m&&q.m.t1===LOIN)q.m.t1=T}}
function tombeD(T){const p=S.p,F=p.F,[a,b,c]=D3T.tombe;bondD(F,T);F.tombe=1;p.L=F.suite=p.L.filter(q=>q.t0<T+1);
  pose2(F,[[T-.01,brut(F,T-.01)],[T,brut(F,T)],[T+a,{...C7D.B0,a:.16,bx:8,ra:.1}],[T+b,{...C7D.B0,a:-.24,bx:-2,by:40,x:-66,gl:34,an:1.5,ap:1,rp:-1.5,yp:-20,ra:-.34,lant:.45}],[T+c,{ra:-.1,a:-.2,by:39}]],T);
  F.sec=F.sec.filter(q=>q[0]<T).concat([[T+b,P2T.mort.sec*.6]]);F.imp=F.imp.filter(q=>q.t<T+.05);p.sons=p.sons.filter(s=>s[0]<T+.1).concat(C7D.IMP_.sons({bruits:[{t:T+b,son:'hallebarde',v:.8}]}))}
/* l'entrée : elle crie, blessée, et le combat repart sans carte */
function entreD(){const p=S.p,C=C7D,s=C.SORTS.cri2,t0=D3T.entree[0];if(!p.F){ouvreP();const F=p.F;F.suite=p.L=[{n:'cri2',s,t0,der:true,x:null,kv:1}];pose2(F,[[0,{...C.B0}],...decale(s.clesH,t0).filter(k=>k[0]>t0)],0);F.sec=s.sec.map(([h,k])=>[h+t0,k]);p.sons=C.IMP_.sons({bruits:s.bruits.map(([t,son,v])=>({t:t+t0,son,v}))})}
  const T=heureP();sonneP(T);if(T>=t0+s.dur+D3T.entree[1])carteEntree()}
PARTIES[2]={...PARTIES[1],kit:()=>C7D,lieu:()=>SOMMET3D,mem:'umbryn2',scene:(c,t)=>sceneD(c,t),entre:entreD,ouvre:ouvreD,choisit:choisitD,noue:noueD,geste:gesteD,passe:passeD,perce:perceD,martele:marteleD,manque:manqueD,part:partD,repond:repondD,cible:cibleD,pose:poseD,tombe:tombeD,chute:D3T.chute,rage:rageD,calme:calmeD,ko:koD,fin:()=>suite3()&&S.p.rg==='ult'?C7D.UF.lance-C7D.UF.fin+D3T.genou:finU(),
  /* un sort retenu reprend son souffle, sinon la suite n'arrive jamais */conclut(){passeD();return false},contre:q=>S.p.rg?C7D.RAGES[S.p.rg].contre:q.s.contre};
