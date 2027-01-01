/* ---------- phase I : la marche, les sorts posés dans le monde, les contres en passant ----------
   Tout vit dans S.f. cam : avance de la terrasse. Chaque sort connaît son impact (th) et l'avance prévue à cet instant (ch) : il tombe sur le Veilleur sans jamais sauter, même après un recul ou un bond.
   La partie est une file de Frères : le premier de la file reçoit son combo, les suivants attendent plus loin et se replacent en marchant si la suite change (coup manqué, critique). */
const HU=P1D.VP[0]+(VX-P1D.VP[0])/P1D.S(VY);                                                   /* le Veilleur, ramené au rang de référence des places u */
const Uh=(cam,y,dx)=>cam+P1D.VP[0]+(VX+(dx||0)-P1D.VP[0])/P1D.S(y);                           /* point du monde sous lui, à dx près, au rang y */
const fat=()=>LB.HERO_T.release.fatigue[S.dk];
const brechesP1=()=>S.dk==='easy'?P1T.ult.brechesFacile:P1T.ult.breches;
function neufP1(){return{cam:0,m:[],off:[],br:[],file:[],gaps:[],murs:[],q:[],act:[],sec:[],cur:null,etat:'attend',rang:0,lourd:0,tire:neufTir(),n:0,r1:null,r2:null,ult:null,END:1e9,r:[0,0,0],chute:null,charge:null,touche:-9,frappe:null,base:0,dernier:null,nb:0,garde:-9,ent:null}}
/* ---------- la marche ---------- */
const mAt=(m,t)=>{let v=0;for(const s of m)v+=(s.b-v)*es((t-s.t0)/s.d);return v};             /* m : suite de changements d'allure {t0, d, b}, chacun fondu sur le précédent */
const allure=(b,d,t0)=>{const F=S.f;if(t0==null)F.m=F.m.filter(s=>s.t0<=gt);F.m.push({t0:t0==null?gt:t0,d,b})};
const glisse=(amt,d,t0)=>S.f.off.push({amt,d,t0:t0==null?gt:t0,u:0});                         /* recul, bond : un déplacement en plus, en douceur */
function camA(t){const F=S.f;let x=F.cam,d=t-gt;if(d<=0)return x;const m=F.m;
  if(m.every(s=>gt>=s.t0+s.d))x+=P1T.v*mAt(m,gt)*d;else for(let i=0;i<16;i++)x+=P1T.v*mAt(m,gt+d*(i+.5)/16)*d/16;
  for(const o of F.off)x+=o.amt*(es((t-o.t0)/o.d)-o.u);
  for(const g of F.gaps)if(!g.saute&&g.th<t)x+=(P1T.breche.w)*es((t-g.th)/P1T.breche.bond);
  for(const q of F.q)if(q.k==='mur'&&!q.res&&!q.saute&&q.th<t)x+=P1T.mur.bond[0]*es((t-q.th)/P1T.mur.bond[1]);
  return x}
/* ---------- la file des Frères ---------- */
const frere=u=>{const F=S.f,i=F.n++;return{i,v:i%3,s:[1,.96,1.03][i%3],dy:[0,-6,3][i%3],u,uT:u,vit:0,y:BY,c:[],passe:false,tc:null,bl:F.bl||0,tB:-99,jets:[],yaw:0,relit:0}};
/* un combo : ses coups, le premier signe en 0 */
function combo(mots,derriere){const E=P1T.ecart,L=[];let th=0,av=null,neuf=false;
  for(const m of mots.replace('|','')){if(m===' '){neuf=true;continue}const q=Object.assign({dir:1,hold:0},MOTS[m]);if(q.dir<0&&!derriere)continue;if(q.long)q.long=q.long[S.dk];
    if(av)th+=(av.long||0)+(q.echo?P1T.echo:q.dir<0||av.dir<0?E.rappel:q.g==='tenir'||q.g==='lacher'?E.tenir:E.def);
    q.a=q.echo?P1T.echo:P1T.annonce[q.k]+q.hold;
    if(neuf&&av)th=Math.max(th,av.r+(av.long||0)+LB.combo.SOUFFLE+q.a);neuf=false;   /* un sort à la fois : son signe vient après le dernier coup du précédent */
    q.r=th;L.push(q);av=q}
  const d=Math.max(...L.map(q=>q.a-q.r));L.forEach(q=>{q.r+=d});return{L,fin:av.r+(av.long||0),murs:L.filter(q=>q.k==='mur').length}}
const lourdP1=o=>o.r==='seul'&&LOURD1.test(rangDe(o.n))?LB.repitLourd():0;
const rangDe=r=>{const m=tirage(S.f.tire,RANGS[S.dk],r,COMBO1).join(' ');return S.dk!=='easy'&&r%2?'|'+m:m};
/* la suite prévue, si tout réussit : un rôle par Frère */
function roles(n){const thr=seuils(),L=[];let pv=S.bossHp-(S.f.frappe?S.f.frappe.n:0),r=S.f.rang;if(S.f.etat==='solo'&&S.f.cur&&!S.f.frappe&&pv>1){pv--;r++}
  while(L.length<n){if(pv<=LB.BOSS_RULES.finalHp){L.push({r:'ult'});break}
    const k=thr.indexOf(pv);if(k>=0){for(let i=0;i<3;i++)L.push({r:k?'devant':'barre',i})}else L.push({r:'seul',n:r++});pv--}
  return L}
/* place chaque Frère de la file d'après celui d'avant. Hors de l'écran, il se pose librement ; à l'écran, il marche vers sa place.
   vide : rien n'est encore montré (reprise de la phase), tous se posent d'un coup */
function range(vide){const F=S.f,R=roles(9),B=P1T.breche,V=P1T.v,bord=vide?-1e9:F.cam+480+(540+P1D.E)/P1D.S(BY),g=F.gaps.find(g=>!g.saute&&!g.ult);
  let pu=F.cur&&F.cur.b?F.cur.b.uT:F.dernier!=null?F.dernier:F.base+VX+P1T.contre.avant-V*.4,st=0;
  for(let i=0;i<R.length;i++){const o=R[i];let b=F.file[i];if(!b&&pu>F.cam+P1T.frere.marge+400)break;
    if(!(o.i>0)){const u=!i&&g?g.u:o.r==='seul'&&rangDe(o.n)[0]==='|'&&(i||F.cur)?pu-P1T.contre.avant-VX+HU+B.avant:null;st=u==null?pu-P1T.contre.avant-VX+V*(P1T.pause+(i?lourdP1(R[i-1]):F.lourd)):u+B.w+B.rive-HU+V*.3}   /* une brèche s'ouvrira avant lui */
    let u;if(o.r==='seul'){const C=combo(rangDe(o.n),true);u=Math.max(i||F.dernier!=null?pu+P1T.frere.pas:0,st+V*(C.fin+P1T.vide+1.5)+C.murs*P1T.mur.bond[0]+VX+P1T.passe)}
    else if(o.r==='barre')u=st+V*(P1T.r1.form+.5-P1T.r1.frein/2)+VX+P1T.r1.x0[o.i];
    else if(o.r==='devant')u=st+V*P1T.r2.devant[o.i][2]+VX+P1T.passe;
    else u=st+V*(P1T.ult.leve+P1T.ult.vagues[2]+P1T.ult.tc+1.5)+brechesP1().length*B.w+VX+P1T.passe+P1T.ult.ecart;
    if(!b){b=frere(vide?u:Math.max(u,bord));F.file.push(b);F.br.push(b)}else if(b.u>bord&&!vide)b.u=Math.max(u,bord);
    b.role=o.r;b.uT=u;b.yT=o.r==='ult'?VY+4:null;pu=u}
  while(F.file.length>R.length&&F.file[F.file.length-1].u>bord-5)F.br.splice(F.br.indexOf(F.file.pop()),1)}   /* après le dernier : personne, tant qu'on ne l'a pas vu */
/* la dalle cède devant lui juste après un contre : elle se fend, tombe, le gouffre s'ouvre (même annonce que dans l'ultime) */
function cede(){const F=S.f,o=roles(1)[0],B=P1T.breche;if(o.r==='seul'&&rangDe(o.n)[0]==='|')F.gaps.push({u:F.cam+HU+B.avant,w:B.w,th:1e9,t:gt+B.avant/P1T.v,n:F.nb++})}
/* il s'arrête le temps d'un long flot, sous son dôme ; tout le chœur arrive au même instant : une seule fois */
function arretTenir(th,long){if(S.f.m.some(s=>s.t0===th+long))return;allure(0,.35,th-.35);allure(1,.5,th+long)}
/* ---------- armer un Frère : son combo reçoit ses instants ---------- */
const derriere=()=>S.f.br.filter(b=>b.passe&&b.u<S.f.cam+VX-30).sort((a,b)=>b.u-a.u)[0];
function pose(q,b,t){if(q.long)arretTenir(t+q.r,q.long);Object.assign(q,{b,ne:gt,th:t+q.r,t0:t+q.r-q.a,res:null,n:S.f.n*7+S.f.q.length});q.ch=camA(q.th);if(q.k==='mur'){q.u=Uh(q.ch,VY,P1T.mur.dx);q.t0=q.th-2.2;S.f.murs.push(q)}b.c.push(q);S.f.q.push(q);return q}
function solo(){const F=S.f,b=F.file.shift(),d=derriere(),C=combo(rangDe(F.rang),d),t=gt+.05;F.lourd=lourdP1({r:'seul',n:F.rang});F.cur={b,L:C.L,ok:0,parf:0,rate:false,fin:t+C.fin};
  C.L.sort((x,y)=>x.r-y.r).forEach(q=>pose(q,q.dir<0?d:b,t));
  b.uT=camA(t+C.fin+P1T.vide+1.5)+VX+P1T.passe;F.etat='solo';range()}
/* ---------- la leçon : un mur de glace, le Veilleur attend à son pied ---------- */
function lecon(){const F=S.f,L=P1T.lecon,b=F.file[0],cam=F.cam+P1T.v*(L.arret+L.frein/2),q={k:'mur',g:'lacher',lecon:1,b,t0:gt+L.leve,th:1e9,u:Uh(cam,VY,L.dx),res:null,n:3,ch:cam};
  F.murs.push(q);F.q.push(q);b.c.push(q);F.etat='lecon';F.lecon=q;allure(0,L.frein,gt+L.arret)}
/* ---------- rage 1 : la barrière, le souffle commun, trois éclats ---------- */
function rage1(){const F=S.f,T=P1T.r1,neuve=!F.r1,B=neuve?F.file.splice(0,3):F.r1.B,R={B,t0:gt};crie(1);
  if(neuve){let d=T.form;for(let i=0;i<2;i++){R.form1=gt+d+.5;R.tS=R.form1-T.frein;R.camS=F.cam+P1T.v*(R.tS-gt+T.frein/2);d=Math.max(d,...B.map((b,k)=>Math.abs(b.u-(R.camS+VX+T.x1[k]))/T.court))}
    R.form0=gt;B.forEach((b,k)=>{b.bar={k,u0:b.u,u1:R.camS+VX+T.x1[k],a:gt+k*.25,b:R.form1-.5+k*.25};b.role='barre'});allure(0,T.frein,R.tS);R.lift=R.form1-T.leve;R.cond=R.form1-.1;R.h0=R.form1+T.souffle}
  else{R.form0=F.r1.form0;R.form1=F.r1.form1;R.camS=F.r1.camS;R.lift=gt+.2;R.cond=gt+.5;R.h0=gt+T.relance;glisse(T.pousse,1.1)}
  R.h1=R.h0+T.tenue[S.dk];R.blocs=T.blocs.slice(0,T.nBlocs[S.dk]).map(x=>R.h1+x);R.tc=R.part0=1e9;F.r1=R;
  const L=[{k:'souffle',g:'tenir',th:R.h0,long:R.h1-R.h0},...R.blocs.map((th,i)=>({k:'bloc',g:'bloc',th,i}))];L.forEach((q,i)=>{q.b=B[Math.max(0,i-1)];q.res=null;q.t0=q.th-1;F.q.push(q)});
  F.cur={L,ok:0,parf:0,rate:false,rage:1,fin:R.blocs[R.blocs.length-1]};F.etat='rage1'}
/* ---------- rage 2 (Difficile) : le chœur, dans son dos ---------- */
function rage2(){const F=S.f,T=P1T.r2,t=gt;crie(2);
  const D=F.br.filter(b=>b.passe).sort((a,b)=>b.u-a.u).slice(0,3),A=F.file.splice(0,3),L=[];
  D.forEach((b,k)=>{b.suit={k,u0:b.u,t0:t+.3*k};b.tc=b.tc==null?t-9:b.tc});
  const P=(m,b,r,o)=>{const q=Object.assign({dir:1,hold:0,r},MOTS[m],o);q.a=P1T.annonce[q.k];return pose(q,b,t)};
  T.joints.forEach(([k,r])=>D.forEach((b,i)=>{const m={gel:'g',lance:'l',pages:'P'}[k],q=P(m,b,r,{dir:-1,long:k==='pages'?T.flot:0});q.rg=i;q.nb=D.length;if(i){F.q.pop();q.dup=1}else L.push(q)}));
  T.devant.forEach((d,j)=>{const b=A[j];b.serie=d.slice(0,2).map(([k,r])=>{const q=P(k==='gel'?'g':'l',b,r);L.push(q);return q});b.uT=camA(t+d[2])+VX+P1T.passe});
  F.r2={t0:t,D,A,t1:t+T.devant[2][2]-.5,joints:L.filter(q=>q.dir<0).map(q=>q.th)};F.cur={b:A[2],L,ok:0,parf:0,rate:false,rage:2,fin:t+T.devant[2][1][1]};F.etat='rage2';range()}
/* ---------- ultime : trois déferlantes, la dalle qui s'ouvre, la dernière lanterne ---------- */
function ultime(){const F=S.f,T=P1T.ult,B=P1T.breche,b=F.file.shift(),t=gt+T.leve;crie(2);S.finalDone=true;S.rageNext=0;
  b.uT=F.cam+P1T.v*(T.leve+T.vagues[2]+T.tc+1.5)+brechesP1().length*B.w+VX+P1T.passe+T.ecart;b.yT=VY+4;b.role='ult';
  const camF=b.uT-T.ecart-VX-P1T.contre.avant+P1T.v*(P1T.contre.vol+P1T.fin.seuil);F.END=camF+480+80/P1D.SA;
  F.ult={b,t0:gt,tA:gt,cam:b.uT-camA(t)};vagues(t);F.etat='ultime'}
function vagues(t){const F=S.f,U=F.ult;U.th=P1T.ult.vagues.map(x=>t+x);U.gaps=false;U.tc=null;
  const L=U.th.map((th,i)=>({k:'vague',i,g:i===1?'cote':'saut',th,t0:th-P1T.ult.vol,ch:camA(th),b:U.b,res:null,n:i}));U.q=(U.q||[]).filter(q=>gt-q.th<2).concat(L);F.q.push(...L);F.cur={b:U.b,L,ok:0,parf:0,rate:false,rage:3,fin:U.th[2]}}
/* une déferlante l'emporte : il glisse loin en arrière, et tout recommence à la même distance */
function emporte(){const F=S.f,U=F.ult,t=gt+P1T.ult.relance;F.q=F.q.filter(q=>q.k!=='vague'||q.res);U.q=U.q.filter(q=>q.t0<gt+.01);F.gaps=F.gaps.filter(g=>!g.ult);
  glisse(-(camA(t)-(U.b.uT-U.cam)),1.15);vagues(t)}
/* ---------- tour de jeu ---------- */
function crie(n){son('colere');TF.rage();secoue(CHOC.rage);S.rageNext=0}
function tourP1(){const n=LB.rageState.check(S,seuils(),true);if(LB.rageState.isFinal(S,true))return ultime();const r=n||S.rageNext;S.rageNext=0;if(n)S.f.tire.L.length=Math.min(S.f.tire.L.length,S.f.rang);   /* les combos pas encore armés se retirent à la taille d'après la rage */if(r===1)rage1();else if(r)rage2();else solo()}
const libre=()=>!S.f.chute&&!S.f.off.length&&!S.f.gaps.some(g=>!g.saute);   /* aucune brèche à franchir avant le prochain sort */
/* après un sort raté il presse le pas : le signe suivant vient LB.RECUP.rate après le dernier coup, comme partout ; sa marche ordinaire le ferait attendre deux fois plus que s'il avait réussi */
const avantP1=b=>P1T.contre.avant+(b.role==='ult'?P1T.ult.ecart:0);   /* la distance où part le contre */
function presse(b){const F=S.f,c=F.cur,P=P1T.presse,V=P1T.v,but=b.u-VX-avantP1(b),t0=gt;if(c.presse||!c.rate)return;c.presse=1;
  let d=Math.max(.3,c.fin+P.fin-t0);while(d<4&&but-camA(t0+d)>V*(P.pas-1)*d)d+=.05;const m=but-camA(t0+d);if(m>0)glisse(m,d,t0)}
function passe(b,ok,rage){const F=S.f,c=F.cur;b.passe=true;F.dernier=b.u;F.cur=null;F.etat='pause';if(rage)F.lourd=0;const C=P1T.contre,vol=rage?C.esprit:C.vol;S.suite=ok?gt+vol-C.vol+P1T.pause+LB.repit()+F.lourd:Math.max(gt,c.fin+LB.recup('rate',F.lourd?'lourd':null));
  if(ok){if(!rage)F.rang++;contreA(b,gt+vol,LB.hitDmg(1,LB.perfSeries(visees(c.L),c.parf)),rage);if(c.rage>1)marque(2,gt+(rage===3?C.dos:vol));if(rage===1)CF4.p1.part('fr2');if(rage===3){allure(0,C.pas,gt);CF4.p1.part('freres',{x:P1D.PX(b.u-F.cam-P1T.v*C.pas/2,b.y),y:b.y+b.dy,u0:b.u})}}
  if(rage!==3)cede();range()}
/* le contre d'une rage court d'un Frère à l'autre, du plus près au plus loin ; ceux qui arrivent ensuite portent déjà la marque (frere) */
function marque(n,t){const F=S.f;F.bl=n;for(const b of F.br)if(b.bl<n){b.bl=n;b.tB=t+Math.min(.6,Math.abs(b.u-F.cam-VX-P1T.contre.avant)/1200);b.jets.push({e:n,t:b.tB,u:null,s:1})}}
function contreA(b,t,n,rage){if(b)b.tc=t;S.f.frappe={t,n:LB.bossDmg(S.bossHp,seuils(),n),rage};son('riposte')}
function frappeP1(){const F=S.f,k=F.frappe;F.frappe=null;LB.parfait.contre(k.n>=2);S.bossHp=Math.max(0,S.bossHp-k.n);son(S.bossHp?'lanterne':'impact');F.sec.push([gt,k.rage?7:2]);
  if(k.rage){if(S.bossHp)son('impact');son('flamme');LB.impact.stop();TF.coup(VX+230,VY-60,LB.motion.reduced())}
  LB.feats.unlock('k-riposte');vies();if(S.bossHp<=0){const D=P1T.fin;tombe();FIN1.commence(F.ult.b,P1T.v*mAt(F.m,gt));F.fin=gt+D.porte-D.tire;allure(0,.5);allure(1,.7,gt+D.marche);F.etat='fin'}else range()}
/* ---------- un coup est jugé à son impact ---------- */
function reussi(q,parf,tenu){const F=S.f,c=F.cur,p=S.pl;q.res='ok';LB.hero.stopped(p,tenu);if(tenu===true){S.fat0=gt;F.act.forEach(a=>{if(a.rel==null)a.rel=gt});return arretC4(VX+70,VY-90)}if(q.g==='saut'||q.g==='lacher')LB.hero.saute();if(parf)S.perfects++;if(q.g==='bloc')son('arret');
  if(!c||!c.L.includes(q))return;c.ok++;if(parf)c.parf++;LB.parfait.arret(VX+70,VY-90,VY+4,parf,c.parf===c.ok&&!c.rate)}
function rate(q){if(q.long)passeC4(q.th+q.long);const F=S.f,c=F.cur,suiv=F.q.filter(x=>!x.res&&x!==q&&x.th>gt).sort((a,b)=>a.th-b.th)[0];q.res='rate';q.hit=1;q.tr=gt;if(c)c.rate=true;LB.parfait.fin();
  LB.hero.hurt(S.pl,suiv?suiv.th-gt:99);S.hp--;S.hits++;F.touche=gt;F.charge=null;F.act.forEach(a=>{if(a.rel==null)a.rel=gt});son('touche');if(q.k==='lance')son('eclat');F.sec.push([gt,5]);secoue(CHOC.touche);LB.feats.hit(q.g==='tenir'?'hold':'tap');vies();
  if(S.hp<=0){meurt();allure(0,.6);return}
  if(q.k==='vague')emporte();else if(F.etat!=='rage1'&&F.etat!=='lecon')glisse(-P1T.recul[0],P1T.recul[1])}
function juger(){const F=S.f,p=S.pl;let n=null;for(const q of F.q)if(!q.res&&(!n||q.th<n.th))n=q;if(n&&n.g==='tenir'&&!F.gaps.some(g=>!g.saute&&g.th<n.th))leveC4(F,P1T.marche.grand);
  for(const q of F.q.slice()){if(q.res==='ok'||q.res==='rate')continue;
    if(q.res==='tient'){if(lacheC4(q,q.th+q.long-CASSE.fin)){if(briseC4(q))rate(q)}else if(gt>=q.th+q.long)reussi(q,false,true);continue}
    if(gt<q.th)continue;
    if(q.g==='tenir'){if(q.k!=='souffle')serreC4(q,gt,q.th+CASSE.grace);if(tenuC4())q.res='tient';else if(gt>=q.th+(q.k==='souffle'?0:CASSE.grace))rate(q);continue}
    if(!q.nul&&LB.hero.stops(p))reussi(q,LB.hero.perfect(p,gt),q.g==='lacher'?'release':false);else if(q.k==='mur'&&gt<q.th+P1T.marche.tard)q.nul=1;else rate(q)}
  F.q=F.q.filter(q=>!(q.res==='ok'||q.res==='rate'))}
/* ---------- un seul bouton : le prochain danger décide du geste ---------- */
const VUE={saut:1.4,cote:1.4,bloc:1.2,tenir:1.6,lacher:2.6,breche:.6};
function cible(){const F=S.f;let m=null;for(const q of F.q)if(!q.res&&q.th>gt-(q.g==='tenir'&&q.k!=='souffle'?CASSE.grace:.03)&&(!m||q.th<m.th)&&(q.lecon||q.th-gt<VUE[q.g]))m=q;
  for(const g of F.gaps)if(!g.saute&&g.th-gt<VUE.breche&&(!m||g.th<m.th))m=Object.assign(g,{g:'breche'});return m}
function appuieP1(){const F=S.f,p=S.pl;if(F.chute)return;let q=cible();if(q&&q.lecon&&F.cam+HU<q.u-170)q=null;const g=q?q.g:'saut';   /* mur de la leçon encore loin : un saut ordinaire */
  if(p.s!=='ready'){LB.hero.press(p,p.g,gt);return}
  S.held=true;S.pressT=gt;
  if(g==='lacher'){F.charge={t0:gt,q};F.act.push({k:'charge',t0:gt,rel:null});son('charge');return}
  if(!LB.hero.press(p,g==='bloc'||g==='tenir'?'block':'dodge',gt))return;
  if(g==='bloc'){F.garde=gt;return}
  if(g==='tenir'){F.act.push({k:'tenir',t0:gt,rel:null});return}
  if(g==='breche'&&q.th-gt<=LB.hero.dur('dodge').act+.02){q.saute=true;const B=P1T.breche;glisse(q.u+q.w+B.rive-F.cam-HU-P1T.v*(B.bond+.06),B.bond,gt+.06)}
  F.act.push({lg:q&&q.k==='boule'?Math.max(.52,q.th+P1T.marche.saut-gt-.06):.52,k:g==='cote'?'cote':'saut',t0:gt,rel:gt});son('elan');}
function relacheP1(){const F=S.f,c=F.charge,d=gt-S.pressT;for(const a of F.act)if(a.rel==null)a.rel=gt;if(!c)return;F.charge=null;
  if(LB.hero.judgeRelease(d,S.dk)!=='ok'&&!(c.q.lecon&&d>=LB.HERO_T.release.min)){F.act=F.act.filter(a=>a.k!=='charge'||a.t0!==c.t0);return}
  const q=c.q,A=LB.hero.dur('dodge').act,b=P1T.mur.bond;
  if(q.lecon){q.th=gt+.22;F.lecon=null;LB.lecon.reussie();allure(1,P1T.lecon.part)}
  if(!LB.hero.press(S.pl,'dodge',gt))return;F.act.push({lg:q.k==='boule'?Math.max(.72,q.th+P1T.marche.grand-gt-.04):.72,k:'grand',t0:gt,rel:gt,c:c.t0,cam:F.cam});son('bond');
  if(q.k==='mur'&&q.th-gt<=A+.02){q.saute=true;LB.feats.unlock('4-bond');glisse(b[0]+(q.lecon?20:0),b[1],gt+.04)}}
/* ---------- chute dans une brèche : le noir, un PV, il reprend un peu avant ---------- */
function tombeDans(g){const F=S.f;F.chute={t0:gt,g};F.charge=null;F.act=[];S.held=false;allure(0,.1);LB.feats.hit('tap');LB.feats.unlock('4-glisse');S.hp--;S.hits++;son('vide');vies();LB.parfait.fin();if(F.cur)F.cur.parf=-9;if(S.hp<=0)meurt()}
/* ---------- les bruits suivent l'image : chaque sort, dalle et pas sonne à son instant, une fois ---------- */
function bruits(){const F=S.f,joue=(o,L)=>{o.sons=o.sons||0;while(o.sons<L.length&&gt>=o[L[o.sons][1]]+L[o.sons][2]){const [k,r,d]=L[o.sons++];if(gt<o[r]+d+.3)son(k)}};
  if(S.mode==='play'){for(const q of F.q)if(!q.dup)joue(q,BRUIT[q.k==='pages'&&q.long?'pagesTour':q.k]);for(const g of F.gaps)joue(g,BRUIT.dalle)}
  for(const k in F.cf||{})if(GC4S[k])bruitsC4(F.cf[k],F.cf[k].t0,GC4S[k]);
  if(F.ent)joue(F.ent,BRUIT.entree);if(F.mort)joue(F.mort,BRUIT.fin);
  if(F.fin!=null&&!F.porte&&gt>=F.fin+P1T.fin.ouvre[0]){F.porte=1;son('porte')}
  const e=F.ent&&gt-F.ent.t0<P1T.entree.marche,n=Math.floor(gt/BRUIT.pas);if(n!==F.pied&&!F.chute&&S.mode!=='dead'&&(e||mAt(F.m,gt)>.3)&&!F.act.some(a=>gt-a.t0<.7))son('pasNeige',1,n%2?1:.93);F.pied=n}
/* ---------- une image du monde, dans tous les modes ---------- */
function mondeP1(dt){const F=S.f,V=P1T.v;if(S.mode==='intro'){if(!F.ent)entreeP1();P1D.prepare()||G4.prets()||G4.init()}   /* pièces cuites pendant l'entrée, une par image */
  if(S.bossHp<=2)P1D.prepare(true);   /* la porte se cuit pièce par pièce, bien avant d'être vue */
  F.cam+=V*mAt(F.m,gt)*dt;
  F.off=F.off.filter(o=>{const u=es((gt-o.t0)/o.d);F.cam+=o.amt*(u-o.u);o.u=u;return u<1});if(F.mort)FIN1.avance();
  /* les Frères se replacent en marchant, jamais d'un coup */
  for(const b of F.br){const B=b.bar,C=b.suit;let v=0;
    if(B){const a=ez((gt-B.a)/(B.b-B.a)),z=B.p0?ez((gt-B.p0-B.k*.2)/2):0,u=lerp(B.u0,B.u1,a);b.u=z?lerp(u,B.z,z):u;b.y=lerp(BY,P1T.r1.y1[B.k],a*(1-z));b.sc=1+.05*a*(1-z)*B.k;v=Math.max(bell((gt-(B.a+B.b)/2)/(B.b-B.a)*2),z>0&&z<1?1:0);RET.barre(b,B,dt);if(z>=1){b.bar=null;b.y=BY;b.sc=1}}
    else if(C&&F.r2&&F.r2.D.includes(b)){b.u=lerp(C.u0,F.cam+P1T.r2.suit[C.k],es((gt-C.t0)/P1T.r2.form));b.yaw=Math.max(b.yaw,es((gt-C.t0)/.95));v=1}
    else{const d=b.uT-b.u,p=RET.pas(b,d,dt);if(b.vd){b.u+=p;v=p>0?1:0}else if(Math.abs(d)<=p){b.u=b.uT}else{b.u+=Math.sign(d)*p;v=p>0&&d<0?Math.min(1,Math.abs(d)/20):0}
      if(b.yT!=null){const y=b.yT-b.y;b.y+=Math.sign(y)*Math.min(Math.abs(y),18*dt)}}
    for(const j of b.jets)if(j.u==null&&gt>=j.t){j.u=b.u;j.s=b.yaw>.5?-1:1}
    b.vit+=(v-b.vit)*Math.min(1,dt*6);
    {const N=P1T.genou,bas=b.tc!=null&&gt>b.tc+N.apres&&b.relit<.05&&v<.3;b.gen=cl((b.gen||0)+(bas?dt/N.duree:-dt/N.leve))}   /* battu, il tombe à genoux ; il se relève si sa lanterne se rallume ou s'il doit marcher */
    b.c=b.c.filter(q=>gt<q.th+(q.long||0)+7)}
  F.br=F.br.filter(b=>b.u>F.cam-900);F.gaps=F.gaps.filter(g=>g.u>F.cam-500);F.murs=F.murs.filter(q=>q.u>F.cam-500);F.act=F.act.filter(a=>a.rel==null||gt-a.rel<1.6);F.sec=F.sec.filter(s=>gt-s[0]<.4);
  while(F.m.length>1&&gt>=F.m[1].t0+F.m[1].d)F.m.shift();
  for(const g of F.gaps)if(!g.saute)g.th=mAt(F.m,gt)>.5?gt+(g.u+3-F.cam-HU)/V:1e9;
  for(const q of F.murs)if(!q.res&&!q.lecon&&!F.off.length)q.th=gt+(q.u-Uh(0,VY,P1T.mur.dx)-F.cam)/V;
  for(const b of F.br)for(const q of b.c)if(gt<q.th&&q.k!=='mur')q.ch+=(camA(q.th)-q.ch)*(q.th-gt<.15?1:Math.min(1,dt*8));
  if(F.ult)for(const q of F.ult.q)if(gt<q.th)q.ch=camA(q.th);
  bruits();
  /* tension : la rage serre le cadre et lève la tempête */
  const R=F.r1,T=[R&&gt>R.form1-.8&&gt<R.part0,F.r2&&gt<F.r2.t1,F.ult&&S.mode==='play'];if(!F.mort)for(let i=0;i<3;i++)F.r[i]=cl(F.r[i]+(T[i]?1:-1)*dt/1.1);
  const c=F.chute,K=P1T.breche;if(c){const d=gt-c.t0;if(d>=K.chute.revient&&!c.fait&&S.hp>0){c.fait=1;F.off=[];F.cam=c.g.u-K.retour-HU;F.m=[{t0:gt-9,d:1,b:1}];S.pl=LB.hero.create()}if(d>=K.chute.clair[0]+K.chute.clair[1])F.chute=null}}
/* ---------- le combat ---------- */
/* la scène d'entrée (une fois, puis on peut la passer) : ils parlent deux à deux, se tournent vers lui ; le premier s'approche, la main tendue vers la lanterne, et reprend sa place */
function entreeP1(){const F=S.f;F.ent={t0:gt};P1T.entree.x.forEach((x,i)=>{const b=frere(x);b.uT=x;F.file.push(b);F.br.push(b)})}
/* le combat part d'où l'entrée s'arrête ; sans entrée (reprise), les Frères sont déjà à leur place */
function departP1(){const F=S.f,L=P1T.lecon,le=!S.d.trial&&!LB.lecon.faite()&&L.on[S.dk],neuve=!F.file.length;F.ent=null;F.dernier=null;
  F.base=F.cam+(le?P1T.v*(L.arret+L.frein/2+.8)+P1T.mur.bond[0]+20:0);RET.depart(le,neuve);range(neuve);if(F.file[0].pose)F.file[0].uT=F.file[0].u;if(le)lecon();else{F.etat='pause';S.suite=gt+P1T.marche.calme}}
function avanceP1(dt){const F=S.f,p=S.pl;S.runT+=dt;LB.hero.step(p,dt);
  if(S.held&&(F.charge&&!F.charge.q.lecon||F.act.some(a=>a.k==='tenir'&&a.rel==null))&&gt-ft0()>fat()){cedeC4(F);F.charge=null}   /* fatigue commune : la tenue cède */
  if(F.r1&&F.r1.h0<=gt&&!F.r1.pousse){F.r1.pousse=1;glisse(-P1T.r1.pousse,F.r1.h1-F.r1.h0,F.r1.h0)}
  juger();if(S.mode!=='play')return;
  if(!F.chute)for(const g of F.gaps)if(!g.saute&&F.cam+HU>=g.u+3){g.saute=true;if(LB.hero.stops(p)){LB.hero.saute();const B=P1T.breche;glisse(g.u+g.w+B.rive-F.cam-HU,B.bond)}else{g.saute=false;tombeDans(g)}break}
  if(S.mode!=='play')return;
  if(F.frappe&&gt>=F.frappe.t)frappeP1();
  const c=F.cur,fini=c&&c.L.every(q=>q.res==='ok'||q.res==='rate'),pres=b=>b.u-F.cam-VX<=avantP1(b);
  if(F.etat==='lecon'){if(!F.lecon&&!F.off.length){F.etat='pause';S.suite=gt+.3;F.base=F.cam;range()}}
  else if(F.etat==='pause'){if(gt>=S.suite&&libre()&&!F.frappe&&RET.pret())tourP1()}
  else if(F.etat==='solo'){if(fini)presse(c.b);if(fini&&pres(c.b)&&gt>c.fin+.3)passe(c.b,!c.rate,0)}
  else if(F.etat==='rage1'){const R=F.r1,T=P1T.r1;if(fini&&gt>c.fin+T.fin){F.cur=null;
      if(c.rate){F.etat='pause';S.suite=gt+.5+LB.repit()}
      else{R.lunge=gt;R.tc=gt+T.elan;R.part0=R.tc+T.ouvre;R.B.forEach((b,k)=>{b.tc=R.tc+k*.12;b.passe=true;b.bar.p0=R.part0;b.bar.z=R.camS+VX+T.x0[k];b.uT=b.bar.z});F.dernier=R.camS+VX+T.x0[2]-P1T.v*T.repart+60;
        marque(1,R.tc);CF4.p1.part('fr1');contreA(null,R.tc,LB.hitDmg(1,LB.perfSeries(visees(c.L),c.parf)),1);allure(1,1.4,R.tc+T.repart);F.etat='pause';S.suite=R.tc+T.repart+.9}}}
  else if(F.etat==='rage2'){const R=F.r2;for(const b of R.A)if(!b.passe&&b!==R.A[2]&&pres(b)&&b.serie.every(q=>q.res)){b.passe=true;if(b.serie.every(q=>q.res==='ok')){b.tc=gt+P1T.contre.vol;son('riposte')}}
    if(fini)presse(c.b);if(fini&&pres(c.b)&&gt>c.fin+.3){R.t1=gt+.4;R.D.forEach(b=>{b.uT=b.u;b.suit=null});R.fini=gt;passe(c.b,!c.rate,1)}}
  else if(F.etat==='ultime'){const U=F.ult,B=P1T.breche;
    if(!U.gaps&&U.q.some(q=>q.i===1&&q.res==='ok'&&q.th===U.th[1])&&gt>U.th[2]-.95){U.gaps=true;let u=camA(U.th[2])+HU;for(const [i,x] of brechesP1().entries()){u+=i?B.w+B.rive+P1T.v*(x-brechesP1()[0]-B.bond):P1T.v*x;F.gaps.push({u,w:B.w,th:1e9,ult:1,t:U.th[2]+x,n:90+i})}}
    if(fini&&!c.rate&&libre()&&pres(c.b)&&gt>c.fin+.3)passe(c.b,true,3)}}
