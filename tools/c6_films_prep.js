/* ---------- ce que chaque plan demande ---------- (lu par c6_films.js, à la fin du code des films : L_, D6, P6, R6… sont ceux de la planche)
   PIECES : une pièce = des calques, sa cuisson (faire) et ce qu'elle rend (rend). BESOIN : les pièces de chaque plan. Une pièce déjà là n'est pas refaite ; celles que le plan ne demande plus sont rendues d'abord. */
const zero_=o=>{if(o&&o.getContext)LB.mem.zero(o)},rendL=(o,...K)=>{for(const k of K){const v=o[k];if(v){zero_(v);zero_(v.L)}delete o[k]}},
 /* ne garder d'un calque que sa partie peinte */serre=(o,...K)=>{for(const k of K){const L=o[k];if(L&&L.getContext&&!L._r)o[k]=D6.rogne(L)}},
 /* les plans larges : sur téléphone le film est à un pixel par unité, 1,2 suffit */LARGE=/^(loin|village|rue|centre|nues|cloche)/,
 calque=(k,f,q)=>({faire(){L_[k]=plein(f,q);serre(L_,k)},rend(){rendL(L_,k)}}),premier=k=>({faire(){P6.init({[k]:1})},rend(){rendL(P6.Q,k)}}),
 /* un lieu : les pièces que les lieux ont en commun (merlons, potence, débris) ne partent qu'à la fin du film */lieu_=(n,K,fini)=>({*faire(){if(n===3){yield*mur_();yield}yield*D6.etapes(n,1);yield;P6.init({['l'+n]:1});fini()},rend(){rendL(D6.F,...K);if(n===3){rendL(P6.Q,'an1','an2');delete LIEUX.breche}if(n===2){rendL(PS.Q,'r2','r3','rI','bas');rendL(P6.Q,'luneR')}}}),
 PORTE_=['p0','p1','p2','p2a','pI','pJ','pK'],
 mur_=function*(){if(!D6.F.p1){yield*D6.etapes(1);rendL(D6.F,...PORTE_.filter(k=>k!=='p1'))}},
 PIECES={
  base:{faire(){P6.init({base:1})},rend(){rendL(P6.Q,'aV','aR')}},lune:premier('lune'),chaine:premier('chaine'),
  porte:lieu_(1,[...PORTE_,'q0','qn','q1'],()=>{rendL(D6.F,'p0','p2');serre(D6.F,'p1','qn')}),rempart:lieu_(2,['rI','r0','rA','rB','r2','r3','rp','rT','s0','s1','s2'],()=>{const F=D6.F;rendL(F,'r0','rT','p1');serre(F,'rA','rB','rp','s1');/* le rempart ouvert se taille dans les calques entiers, qui ne servent plus ensuite */PS.rempartOuvert(document.createElement('canvas').getContext('2d'),0,{fond(){}});rendL(F,'r2','r3','rI');serre(PS.Q,'r2','r3','rI')}),breche:lieu_(3,['b0','b1','b2','t1'],()=>{rendL(D6.F,'b0','p1');serre(D6.F,'t1')}),
  /* les pans de mur tombés sont découpés dans le mur de la porte */
  ruine:{*faire(){yield*mur_();yield;P6.init({ruine:1})},rend(){rendL(P6.Q,'ruine')}},
  doyen:{*faire(){VH.init();yield;DY.init()},rend(){}},
  loin0:calque('l0',c=>loin(c,0)),loin2:calque('l2',c=>loin(c,2)),loin3:calque('l3',c=>loin(c,3)),loin4:calque('l4',c=>loin(c,4)),loin4b:{faire(){L_.l4b=plein(PS.loinCasse);rendL(L_,'l4');LA_.delete('loin4')},rend(){rendL(L_,'l4b')}},dalle:{faire(){L_.dal=dalle20()},rend(){rendL(L_,'dal')}},
  village:calque('av',c=>{loinAv(c,0);VIL_.village=[[...MA],[...CHM]]}),village2:calque('av2',c=>{loinAv(c,1);VIL_.village2=[[...MA],[...CHM]]}),
  rue0:calque('r0',c=>ruelle(c,0)),rue1:calque('r1',c=>ruelle(c,1)),rue2:calque('r2',c=>ruelle(c,2)),maisons:{*faire(){yield*R6.init()},rend(){R6.rend()}},
  statue:{faire(){L_.st=statue();CEL.st=cellules(L_.st,[420,240,790,482],20,3,(x,y)=>1-(y-250)/215,[600-180,GY-200])},rend(){rendL(L_,'st');delete CEL.st}},
  cloche:calque('cb',c=>cloche7(c)),nues1:calque('m1',c=>nappe(c,346,16,3,4)),nues2:calque('m2',c=>nappe(c,392,24,5,3)),nues3:calque('m3',c=>nappe(c,434,34,9,3)),
  ...Object.fromEntries([0,1,2,3,4,5,6].map(i=>['centre'+i,calque('c'+i,c=>centre(c,i))]))};
const LOIN_=['base','lune','loin0','loin2','loin3','loin4'],RUE_=['base','rue0','rue1','rue2','maisons'],CENTRE_=[0,1,2,3,4,5,6].map(i=>'centre'+i).concat('nues1','nues2','nues3'),CHOIX_=['base','breche','doyen'],
 BESOIN={0:[...LOIN_,'village'],1:RUE_,2:RUE_,3:[...RUE_,'doyen'],4:['base','lune','porte','doyen'],5:[...LOIN_,'village2'],15:['ruine',...CHOIX_],16:CHOIX_,17:[...LOIN_,'loin4b','village2'],18:[...CHOIX_,'statue'],19:['base','ruine','rempart','chaine'],20:['base','dalle','chaine'],21:CENTRE_,22:CENTRE_,23:['cloche']},LA_=new Set();
/* un fond lent (tunnel de la brèche, ruines) coûte trois fois le reste de l'image : il se peint dans un calque, une bande par image, puis le calque fini remplace le précédent.
   bandes : leurs bords, à coût égal (le sol jonché coûte plus que le ciel). Entre deux, le calque affiché suit la caméra. Caméra trop vite (coup, élan) ou plan neuf : le fond se peint en direct. */
const FOND_T={bandes:[0,.7,.8,.86,1],marge:14,zoom:.02,glisse:12,vieux:1.2},FD0={a:null,b:null},FM={a:null,b:null},   /* calques du film, calques du menu */
 calque_=(c,k,FD)=>{const w=c.canvas.width+2*FOND_T.marge,h=c.canvas.height+2*FOND_T.marge;let o=FD[k];if(!o||o.L.width!==w||o.L.height!==h){o=FD[k]={L:document.createElement('canvas'),pret:0};o.L.width=w;o.L.height=h;o.c=o.L.getContext('2d',{alpha:false});if(LB.quality)LB.quality.attach(o.c)}return o},
 bande_=(o,i,B)=>{const c=o.c,h=o.L.height,y0=Math.round(B[i]*h),y1=Math.round(B[i+1]*h),M=o.M,m=FOND_T.marge;c.save();c.setTransform(1,0,0,1,0,0);c.beginPath();c.rect(0,y0,o.L.width,y1-y0);c.clip();c.setTransform(M.a,M.b,M.c,M.d,M.e+m,M.f+m);const V=P6.V,G={...V};Object.assign(V,o.V);o.f(c);Object.assign(V,G);c.restore()},
 fond_=(c,t,f,FD_,B)=>{const FD=FD_||FD0,M=c.getTransform(),T_=FOND_T,x=c.canvas.width/2,y=c.canvas.height/2;B=B||T_.bandes;const a=calque_(c,'a',FD),b=calque_(c,'b',FD);
  /* de l'image du calque à celle d'aujourd'hui */const suit=o=>M.multiply(o.M.inverse()),loin_=o=>{const D=suit(o);return Math.abs(D.a-1)>T_.zoom||Math.hypot(D.a*x+D.c*y+D.e-x,D.b*x+D.d*y+D.f-y)>T_.glisse||t<o.t||t-o.t>T_.vieux};
  if(a.pret&&!loin_(a)){c.save();c.setTransform(suit(a));c.drawImage(a.L,-T_.marge,-T_.marge);c.restore()}else f(c);
  if(!b.f||loin_(b)){b.M=M;/* la caméra de cet instant, décalée de la marge : les plans du lointain partent d'elle */b.V={...P6.V,M:P6.V.M&&new DOMMatrix().translate(T_.marge,T_.marge).multiply(P6.V.M)};b.t=t;b.f=f;b.k=0}bande_(b,b.k++,B);if(b.k>=B.length-1){b.pret=1;a.pret=0;a.f=b.f=null;FD.a=b;FD.b=a}},
 fondRend=(FD=FD0)=>{for(const k of ['a','b']){if(FD[k])LB.mem.zero(FD[k].L);FD[k]=null}FD.t=null};
/* cuit ce qui manque au plan n, une étape par yield */
const PREPARE=function*(n){LB.mem.use('films6');for(const k of BESOIN[n]){if(LA_.has(k))continue;D6.finesse(LB.coarse&&LARGE.test(k)?1.2:0);const r=PIECES[k].faire();D6.finesse();if(r&&r.next)yield*r;LA_.add(k);yield}},
 rend_=k=>{PIECES[k].rend();LA_.delete(k)},
 LIBERE=()=>{for(const k of [...LA_])rend_(k);for(const k in D6.F)rendL(D6.F,k);M6.LC.forEach(zero_);M6.LC.length=0;fondRend();for(const o of [US,LIEUX])for(const k in o)delete o[k];PLAN_=-1};
let PLAN_=-1;LB.mem.set('films6',{uses:['intro','outro'],free:LIBERE});
/* au premier dessin d'un plan : ce que ni lui ni le suivant ne demandent est rendu, ce qui manque est cuit (d'habitude déjà fait pendant le plan d'avant) */
/* ordre(L) : les plans du film dans l'ordre, tous préparés avant lui ; un plan ne rend alors que ce qui ne servira plus */let ORDRE_=null;const VIL_={};const ordre_=L=>{ORDRE_=L},
 pret_=n=>{LB.mem.use('films6');if(PLAN_===n)return;if(LB.prep.actif()){for(const _ of PREPARE(n));return}const i=ORDRE_?ORDRE_.indexOf(n):-1,V=new Set((i<0?[n]:ORDRE_.slice(i)).flatMap(k=>BESOIN[k]));for(const k of [...LA_])if(!V.has(k))rend_(k);fondRend();for(const _ of PREPARE(n));PLAN_=n;/* les fenêtres et les cheminées de ce village-ci : les deux sont cuits d'avance */const v=BESOIN[n].find(k=>VIL_[k]);if(v)[MA,CHM].forEach((L,i)=>{L.length=0;L.push(...VIL_[v][i])})},
 DESSINE=(c,n,t,d)=>{pret_(n);c.save();N[n](c,cl(t/d),t,LB.lang.cur);c.restore();D6.vign(c,.42)},
 /* le fond du carton « à suivre » : la Première Cloche derrière la nuée */
 SUIVRE=(c,t)=>{pret_(23);const M=c.getTransform(),q=Math.pow(.5+.5*Math.sin(t*1.7),3);cam(c,lp(1.06,1,ez(cl(t/8))),480,270);met(c,L_.cb);LB.da.glow(c,480,470,210+90*q,'245,245,255',.24+.34*q);for(const [y,h,a,v,s] of [[452,40,.3,9,5],[492,50,.4,-13,9],[528,46,.45,17,13]])D6.brume(c,y,h,a,t*v,'214,214,236',s);
  const r=rn(91);for(let i=0;i<44;i++){const u=(r()+t*(.015+.03*r()))%1,x=-170+r()*1300+Math.sin(t*.6+i)*16,y=560-u*560,z=(.7+r()*1.8)*Math.sin(Math.PI*u);c.fillStyle=`rgba(244,244,255,${.75*Math.sin(Math.PI*u)})`;c.beginPath();c.arc(x,y,Math.max(.1,z),0,7);c.fill()}c.setTransform(M)};
/* le rempart du menu (61-menu-scene.js) : mêmes dessins, calques à lui, plus hauts ; ceux du combat en pause et du film restent à leur place. leve : de combien le décor remonte */
const MIENS=[{},{}],chez=f=>{const O=[D6.F,P6.Q],G=O.map((o,i)=>{const v={...o};for(const k in o)delete o[k];Object.assign(o,MIENS[i]);return v});try{f()}finally{O.forEach((o,i)=>{MIENS[i]={...o};for(const k in o)delete o[k];Object.assign(o,G[i])})}},
 MENU6={leve:44,bandes:[0,.3,.55,.8,1],cuit(){D6.haut(600);D6.finesse(LB.coarse?1.2:0);try{chez(()=>{D6.init(2);P6.init({base:1,l2:1});const F=D6.F;rendL(F,'r0','rT');serre(F,'rI','rA','rB','r2','r3','rp','s1')})}finally{D6.haut(540);D6.finesse()}},rend(){fondRend(FM);for(const o of MIENS)for(const k in o)rendL(o,k)},
  calques:()=>[...MIENS,L_,D6.F,P6.Q,PS.Q].flatMap(o=>Object.entries(o)).map(([k,v])=>[k,v&&v.L||v]).filter(([,v])=>v&&v.getContext),
  peint(c,t,vide){c.save();P6.cam(c,1,480,270+MENU6.leve,1);chez(()=>{fond_(c,t,c=>P6.rempart(c,t,{arriere:1}),FM,MENU6.bandes);vide();P6.rempart(c,t,{lev:0,avant:1})});c.restore()},bokeh:P6.bokeh};
