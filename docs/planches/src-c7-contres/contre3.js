/* ================= Le Cerf : le contre et la mort, d'un seul mouvement =================
   Sa ramure redevient un arbre. Notre esprit plante son bâton dans les dalles : la lumière court sous le sol jusqu'à elle, et la forêt qu'elle appelait contre nous lui répond. Les racines jaillissent, la prennent, la soulèvent, cabrée ; sa ramure pousse, pousse encore, emplit la voûte d'un bout à l'autre de la salle et fleurit d'un seul coup.
   Elle s'apaise. Son corps s'en va en feuilles et en lucioles, et l'arbre reste, debout dans les dalles.
   u : secondes depuis le départ du contre ; le bâton touche le sol à DC, l'instant du coup d'avant. */
const C6B=(()=>{const M=LB.matiere,PI=Math.PI;
const I={touche:DC,racines:1.36,prise:1.95,ramure:2.05,fleur:3.12,apaise:3.6,cede:3.95,part:5.1,fin:6.6},r=t=>t-DC;
const TF={cede:r(I.cede),part:r(I.part),fin:r(I.fin),lueur:9};
/* ---- notre esprit ---- le bâton levé à deux mains, planté de tout son poids ; il s'y tient, puis lève les yeux avec l'arbre */
const E={K:2.55,sol:ZE,L:74,cour:0,ne:[0,.42],part:[4.7,5.3],arme:{ne:[.2,.5],fn:c=>{}},
 cles:[[0,22,-104,-1.4,0,.3,1,250],[.4,14,-116,-1.5,-.1,.6,2,250],[.78,20,-136,-1.55,-.16,1,2.6,252],[.98,36,-134,-1.5,.02,2.2,1,268],[DC,46,-68,-1.42,.26,2.6,-6,282,1],[1.5,46,-70,-1.43,.22,1.6,-1,282],[2.4,44,-76,-1.46,.12,1,1.4,280],[I.fleur+.08,38,-84,-1.48,-.12,2.4,5,276],[3.8,34,-92,-1.46,-.04,.8,1.4,274],[9,28,-102,-1.4,0,.3,1,274]],
 pas:{ar:[204,[.42,.62,196,6],[.9,DC-.04,216,10]],av:[304,[.76,DC-.02,352,20],[3.3,3.5,326,6]],plie:[[0,1],[.78,0],[DC,14],[1.5,13],[2.4,8],[I.fleur+.08,9],[3.8,2]],deux:[[0,0],[.34,1],[1.7,1],[2.0,0]],recul:[[0,0],[9,0]]}};
/* ---- elle ---- surprise, prise, soulevée ; elle lutte, puis se laisse faire */
const agonie=MOULE.piste([[-.01,{}],[.1,{drop:14,pitch:-.05,neck:-.2,head:-.2,eyes:1,vein:.6,vrai:.1}],[r(I.racines)+.02,{x:20,pitch:.02,neck:.1,head:.06,drop:0,jaw:.6}],
 /* elle se cabre, les racines la tiennent */[r(1.66),{x:46,pitch:.15,neck:.02,head:.12,fnx:-44,fny:-120,ffx:-40,ffy:-84,hn:6,hf:4,jaw:1,ouv:.6,vein:1,vrai:.4},'out'],[r(I.prise),{x:50,pitch:.12,neck:-.02,head:.04,fnx:-38,fny:-96,ffx:-46,ffy:-60,jaw:.8,ouv:1}],[r(2.4),{pitch:.07,neck:-.08,head:-.06,fnx:-20,fny:-40,ffx:-24,ffy:-22,jaw:.5}],[r(2.8),{pitch:.05,neck:-.02,head:.02,fnx:-8,fny:-10,ffx:-8,ffy:0,hn:0,hf:0,jaw:.4,vrai:.7}],
 /* la floraison la traverse */[r(I.fleur)+.1,{pitch:.06,neck:.02,head:.08,fnx:0,fny:0,ffx:0,ffy:0,jaw:.3,vein:1,eyes:1,vrai:1},'out'],[r(I.apaise),{pitch:.03,neck:-.04,head:-.08,jaw:0,eyes:.5}],[r(I.cede),{neck:-.08,head:-.14,eyes:.2,jaw:0}],[99,{}]]);
/* ---- l'arbre ---- tout est de la ronce commune, à la taille d'un tronc ; il pousse, il ne paraît pas */
const pousse=(c,P,k,l0,l1,sd,o)=>{if(k<=.03)return;const n=P.length-1,f=k*n,i=Math.floor(f),L=P.slice(0,i+1);if(i<n)L.push([lp(P[i][0],P[i+1][0],f-i),lp(P[i][1],P[i+1][1],f-i)]);if(L.length<3)return;M.ronce(c,L,l0*(.35+.65*k),{w1:l1,seed:sd,ep:0,nu2:1,t:0,...o})};
const bz=(A,B,C_,D,n)=>Array.from({length:n+1},(_,i)=>{const t=i/n,m=1-t;return[0,1].map(k=>m*m*m*A[k]+3*m*m*t*B[k]+3*m*t*t*C_[k]+t*t*t*D[k])});
let AR=null;const arbre=X=>{if(AR&&AR.X===X)return AR;const G=ZG+8,N=[X-88,124],B=[],F=[],
 /* le tronc : des racines sorties des dalles, qui lui montent le long du poitrail et de l'encolure ; l'arbre garde sa forme */R=[[X-190,60,-40,24,0],[X+40,-30,30,30,0],[X-60,-50,-10,28,0],[X+250,-90,60,24,0],[X-120,70,20,17,1],[X+110,-110,-46,18,1],[X-10,60,40,14,1]].map(([x,a,b,l,d],i)=>({P:bz([x,G+3+3*(i%4)],[x+a,G-130],[X-52+b,262],[N[0]+(i-3)*6,N[1]+8],18),l,d,sd:11+i*7}));
 /* la ramure devenue branches : elles filent sous la voûte, d'un bout à l'autre */const J=[[-370,70,-120,-90,20],[-250,-30,-90,-130,17],[-90,-90,-30,-150,14],[110,-110,50,-140,16],[300,-70,120,-140,19],[480,30,170,-110,21],[-230,150,-110,0,11],[330,110,150,-20,12]];
 J.forEach(([x,y,a,b,l],i)=>{const Z=[N[0]+x,78+y*.9],P=bz(N,[N[0]+a*.6,N[1]+b*.55],[lp(N[0],Z[0],.55),Z[1]-46],Z,18);B.push({P,l,t:0,d:1,sd:31+i*5});for(let j=0;j<5;j++){const k=5+j*3-(i%2),p=P[Math.min(17,k)],q=P[Math.min(18,k+1)],an=Math.atan2(q[1]-p[1],q[0]-p[0])+(j%2?1:-1)*(.55+.5*HZ(i*9+j,461)),L=(130-14*j)*(.6+.5*HZ(i*9+j,462)),e=[p[0]+Math.cos(an)*L,p[1]+Math.sin(an)*L*.72+12];B.push({P:bz(p,[lp(p[0],e[0],.4)+8,lp(p[1],e[1],.25)-10],[lp(p[0],e[0],.75),lp(p[1],e[1],.7)-6],e,10),l:l*.38,t:.3+.5*k/18,d:.5,sd:71+i*9+j})}});
 /* feuilles et fleurs, à leur place sur le bois */B.forEach((b,i)=>{const gros=b.l>10,n=gros?16:15;for(let j=0;j<n;j++){const k=gros?.35+.65*HZ(i*31+j,463):.15+.85*HZ(i*31+j,463),q=b.P[Math.round(k*(b.P.length-1))],e=gros?22:27;F.push({x:q[0]+(HZ(i*31+j,464)-.5)*2*e,y:q[1]+(HZ(i*31+j,465)-.5)*1.7*e,a:HZ(i*31+j,466)*6.28,s:.7+.6*HZ(i*31+j,467),t:b.t+b.d*k,f:j%3===0,i:i*31+j})}});
 /* son visage reste dégagé */return AR={X,N,R,B,F:F.filter(f=>Math.hypot((f.x-(X-135))/104,(f.y-146)/56)>1)}};
const crue=u=>w(u,I.ramure,I.fleur-.06),serre=u=>sm(w(u,I.racines,I.prise+.1));
/* la ramure en fleur ne bouge presque plus : peinte une fois quand elle est ouverte */
const branches=(c,X,u)=>{const A=arbre(X),k=crue(u);if(k<=0)return;const e=1-Math.pow(1-k,1.5);A.B.forEach(b=>pousse(c,b.P,cl((e*1.5-b.t)/b.d),b.l,b.l*.22,b.sd))};
const feuillage=(c,X,u)=>{const A=arbre(X),k=crue(u),v=u-I.fleur;if(k<=.1)return;const vent=.05*Math.sin(u*1.7)+(v>0?.5*Math.exp(-v*4)*Math.sin(v*20):0);for(const f of A.F){const n=sm(w(k*1.5-f.t,.0,.4));if(n<=.03)continue;A3.leaf(c,f.x,f.y,(10+8*f.s)*n,f.a+vent*(1+f.s),A3.LEAFV[f.i%A3.LEAFV.length],0)}
 if(v>0)for(const f of A.F){if(HZ(f.i,468)<.6)continue;const d=Math.abs(f.x-A.N[0])/2600,z=w(v-d,0,.3);if(z<=0)continue;const g=z<1?1.35*Math.sin(z*PI*.62):1.35*Math.sin(PI*.62);A3.blossom(c,f.x+5,f.y-3,(5+9*f.s*f.s)*g,1)}};
/* ---- autour ---- */
let FO=null,TE=null;const TON={n:'mousse',dalle:['#1d2a20','#3b4c3a','#6b7d60','#a4b08e','#d6dcc0','#fbfbea'],voute:'226,240,176'},CR={RX:226,RY:18,fond:['#141a0e','#2b3a1a','#5d7434'],quartiers:['#28331c','#3a4a28','#1c2414'],tranche:'#2e3a28',arete:'rgba(240,250,210,.6)',ombre:'12,18,8'};
const voir=(q,R)=>{const J=R&&R.I||q&&q.R&&q.R.I;if(J){FO=ecr(q,J.foyer);TE=ecr(q,J.tete)}};
const pied=()=>{const g=ESP.geste(E,DC);return[g.x+E.K*g.hx-10,ZG+12]};
/* la lumière court sous les dalles, du bâton jusqu'à elle, puis dans le bois */
const seve=(c,X,u)=>{const v=w(u,DC,I.racines+.04),al=1-sm(w(u,I.prise,I.prise+.5));if(v<=0||al<=0)return;const p=pied(),L=[];for(let i=0;i<=22;i++){const z=i/22;if(z>v)break;L.push([lp(p[0],X-10,z),p[1]+5*Math.sin(i*2.3)+3*Math.sin(i*5.1)])}if(L.length<2)return;c.save();c.globalCompositeOperation='screen';c.lineJoin='round';for(const [l,q,a] of [[34,'190,220,90',.22],[13,'224,240,130',.5],[4,'255,255,226',.95]]){c.strokeStyle=`rgba(${q},${a*al})`;c.lineWidth=l;c.beginPath();L.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}c.restore()};
const avant=(c,cs,q)=>{const u=cs+DC,X=q.gx,b=u-I.racines;voir(q);if(b>0){SA[SALLE].blessure(c,X-20,ZG+6,b,200,23,IMPACT[SALLE].G);MOULE.cratere(c,X+10,b,0,CR)}
 const k=serre(u);arbre(X).R.forEach((z,i)=>{if(!z.d)pousse(c,z.P,cl(k*1.25-.05*i),z.l,z.l*.62,z.sd,{ep:1})});branches(c,X,u);
 for(const [t,p,z] of [[DC,pied(),1.4],[I.fleur,[X-150,120],.8]]){const v=u-t;if(v>0&&v<1.8)VI.choc(c,p,v*z+.12,1)}};
const apres=(c,cs,R,q,a)=>{const u=cs+DC,X=q.gx,G=ZG,b=u-I.racines,A=arbre(X);voir(q,R);seve(c,X,u);
 const v0=u-DC,p=pied();if(v0>0&&v0<1.6){M.eclats(c,p[0],p[1]-6,v0,20,620,43,{n:TON.dalle,an:-PI/2,ouv:2.6,sol:G+6,s:1.3,vie:1.4});M.poussiere(c,p[0],G+6,v0,260,50,45,{n:'mousse',dur:1.1})}
 if(b>0){MOULE.poids(c,X,b,.72,TON)}
 /* devant elle, trois racines la serrent */const k=serre(u);A.R.forEach((z,i)=>{if(z.d)pousse(c,z.P,cl(k*1.3-.06*(i-3)),z.l*(1+.7*sm(w(u,I.cede,I.part))),z.l*.5,z.sd,{ep:1})});
 /* chaque pied sort des dalles brisées, dans la mousse */if(b>0)MOULE.cratere(c,X+10,b,1,CR);A.R.forEach((z,i)=>{const p=z.P[0],m=cl(k*2-.05*i);if(m>0)for(let j=0;j<13;j++){const s=(j-6)/6;A3.leaf(c,p[0]+s*z.l*1.35+4*HZ(i*13+j,488),ZG+13+5*HZ(i*13+j,489)-4*(1-s*s),(9+7*HZ(i*13+j,490))*m,-PI/2+s*1.15+.3*(HZ(i*13+j,491)-.5),A3.LEAFV[(i+j)%A3.LEAFV.length],0)}});
 feuillage(c,X,u);
 /* la floraison : une lumière dans toute la voûte, puis les pétales tombent longtemps */const v=u-I.fleur;if(v>0){const e=Math.exp(-v*1.5)*sm(w(v,0,.08));c.save();c.globalCompositeOperation='screen';for(const [x,l,z] of [[X-150,520,.5],[X-420,260,.26],[X+190,320,.3]])LB.da.glow(c,x,90,l,'236,248,170',z*e);c.restore();
  for(let i=0;i<120;i++){const t=v-.05-2.2*HZ(i,471),g=t/(1.9+HZ(i,472));if(t<=0||g>=1)continue;const f=A.F[Math.floor(HZ(i,473)*A.F.length)],s0=i<60?1:.3,x=f.x+(HZ(i,474)-.5)*260*s0*(1-Math.exp(-t*2))+26*Math.sin(t*2.6+i),y=Math.min(G+14+10*HZ(i,475),f.y+(110+80*HZ(i,476))*t+24*Math.sin(t*3+i));c.save();c.globalAlpha*=Math.min(1,(1-g)*3);if(i%3)M.now!=null&&A3.leaf(c,x,y,9+6*HZ(i,477),t*2.6+i,i%2?'#ffe9f0':'#f6bcd0',0);else A3.leaf(c,x,y,11,t*2+i,A3.LEAFV[i%A3.LEAFV.length],0);c.restore()}
  for(let i=0;i<26;i++){const t=v-.3-1.2*HZ(i,481),g=t/2.4;if(t<=0||g>=1)continue;A3.firefly(c,X-430+860*HZ(i,482)+30*Math.sin(t*1.7+i),330-230*HZ(i,483)-40*t,Math.sin(PI*g),0,2.2)}}
 F6.ton('fleurs',()=>CHU.vers(c,cs,C1.lan(),{t0:TF.part-.1,x:X-30,w:200,h:120,n:230,v:.74}))};
const contre=(c,u,q)=>{if(u<0||u>E.part[1]+.1)return;ESP.corps(c,u,E);for(const [x,t,l,s] of [[352,DC-.03,210,51]])MOULE.botte(c,x,u-t,l,s)};
/* sa fin : son corps devient feuilles, du poitrail vers les bords ; les lucioles qu'elle gardait montent dans l'arbre */
const chute=(c,O,u,h,o)=>{const D=1.7,F=o.I.foyer,part=(x,y)=>.05+Math.hypot(x-F[0],y-F[1])/330;CHU.ronge(c,O,u,part,'#eaf6a8',1.6);
 CHU.points(O,230,o.cle).forEach((q,i)=>{const z=u-part(q[0],q[1])-.05*HZ(i,42);if(z<=0)return;const g=z/(.9+.7*HZ(i,43));if(g>=1)return;if(i%4===0){A3.firefly(c,q[0]+26*Math.sin(z*4+i),q[1]-190*z*z-40*z,1-g*g,0,2.4);return}c.save();c.globalAlpha*=1-g*g*g;/* elles montent d'abord, prises dans le souffle de l'arbre */const x=q[0]+(60*Math.sin(z*3+i)-40*z)*(.4+HZ(i,44)),y=q[1]-190*z*HZ(i,45)+90*z*z;A3.leaf(c,x,y,(13+9*HZ(i,46)),z*5+i,i%5===1?'#f6bcd0':A3.LEAFV[i%A3.LEAFV.length],0);c.restore()});return u>=D};
return MOULE({I,E,TF,DL:3.2,EC:{fin:5.3},agonie,chute,apres,avant,contre,nuit:u=>.5*(1-sm(w(u,I.fleur-.05,I.fleur+.3))),
 chocs:[[DC,13],[I.racines,14],[I.prise,7],[2.4,4],[2.75,5],[I.fleur,15]],
 eclats:()=>[[DC,pied(),2.3,-PI/2,26],[I.fleur,[GX[2]-150,150],2.6,-PI/2,30]],
 cam:[[0,{z:1,x:560,y:300}],[.9,{z:1.02,x:460,y:240}],[DC,{z:1.08,x:470,y:420},'vif'],[I.racines,{z:1.08,x:640,y:420}],[I.prise,{z:1.03,x:660,y:300}],[I.fleur-.05,{z:1,x:620,y:60}],[I.fleur+.12,{z:1.03,x:640,y:60},'out'],[4.4,{z:1.02,x:640,y:200}],[6,{z:1}],[99,{}]],
 noms:[[0,I.touche,'Il plante son bâton'],[I.touche,I.prise,'La forêt répond, les racines la prennent'],[I.prise,I.fleur,'Sa ramure pousse jusqu’à la voûte'],[I.fleur,I.cede,'Elle fleurit d’un seul coup'],[I.cede,I.part,'Elle s’en va, l’arbre reste'],[I.part,I.fin,'Sa sève vient à nous']]})})();
