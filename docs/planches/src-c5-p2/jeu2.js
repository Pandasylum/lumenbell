/* ================= Le jeu de la phase II : le géant frappe, le Veilleur répond =================
   Même horloge, mêmes gestes, même barre des timings que la phase I (jeu.js). Ici : pistes du géant, visée de la barre, ouverture (il couvre le vieil homme), vieil homme assis qui réagit. */
/* pièces communes aux deux planches, gardées de la phase I : S01, cloche, dessVeilleur, secoue, CD.choc, gestes */
const VX0=[896,404],VC=[886,336],E5=(o,...k)=>Object.assign({},o,...k);
/* piste du géant : comme piste, sans chemin d'angle caché, et une allure de plus, « coup » : le geste arrive lancé et s'arrête net sur la touche */
function pisteG(K,base){K=K.filter(k=>present(k[0]));const F=[];let P=Object.assign({},base);for(const [t,o,e] of K){P=Object.assign({},P,o);/* une main qu'on déplace n'est plus posée */if(o&&o.fx!=null&&o.fl==null)P.fl=0;if(o&&o.nx!=null&&o.fp==null)P.fp=0;F.push([t,P,e])}prises(F);const n=F.length,lib=e=>!e||e==='coup',M=F.map((f,i)=>{const m={};if(i&&i<n-1&&!f[2]&&lib(F[i+1][2])){const a=F[i-1],z=F[i+1],h0=f[0]-a[0],h1=z[0]-f[0];for(const k in f[1]){const d0=(f[1][k]-a[1][k])/h0,d1=(z[1][k]-f[1][k])/h1;if(d0*d1>0)m[k]=(h0+h1)*3/((2*h1+h0)/d0+(h1+2*h0)/d1)}}return m});
  return t=>{if(t<=F[0][0])return F[0][1];for(let i=0;i<n-1;i++){const [a,A]=F[i],[b,Z,e]=F[i+1];if(t<b){const h=b-a,u=(t-a)/h,R={},k=e==='in'?u*u*u:e==='vif'?u*u:e==='out'?1-(1-u)**3:e==='lin'?u:-1;for(const c in Z){const q=A[c],w=Z[c];if(typeof w!=='number')R[c]=w;else if(k>=0)R[c]=lp(q,w,k);else{const m=(M[i][c]||0)*h;if(e==='coup')R[c]=q+m*u+(w-q-m)*u*u;else{const v=u*u*(3-2*u);R[c]=q+(w-q)*v+u*(1-u)*(m*(1-u)-(M[i+1][c]||0)*h*u)}}}return R}}return F[n-1][1]}}
/* à chaque clé, la main vient sur la barre du côté de l'avant-bras ; entre deux clés, le poing tourne autour de la barre */
function prises(F){let a=0,b=0;const co=(g,d)=>Math.abs(d)>1.7?(g||Math.sign(d)):0;for(const f of F){const P=f[1];if(P.gc!==undefined&&P.fixe)continue;const G=GT.geo(Object.assign({},P,{gc:0,gl:0}),0);a=P.prise>.5?co(a,G.d1):a;b=P.deux>.5?co(b,G.d2):b;f[1]=Object.assign({},P,{gc:a,gl:b})}}
const RG=o=>Object.assign({},GT.REPOS,o);
/* visée : la pose est décalée pour que le bout (ou la base) de la barre touche un point du monde ; x bouge le corps, y la main */
const vise=(o,q,z,n,y,h)=>{const P=Object.assign({},o);y=y||'gy';for(let i=0;i<20;i++){const G=GT.geo(RG(P),0),b=G[n||'bout'],s=RG(P).s;if(z!=null)P[y]=RG(P)[y]+(z-b[1])/s;if(q!=null){if(h)P[h]=RG(P)[h]+(q-b[0])/s;else P.x=RG(P).x+q-b[0]}}return P};
/* mains posées à un endroit du monde : p la proche, l la lointaine */
const tient=(o,m)=>{const P=RG(o),s=P.s,co=Math.cos(P.rot),si=Math.sin(P.rot),f=([X,Y])=>{const x=(X-P.x)/s-6,y=(Y-P.Y)/s-P.dy+186;return[6+x*co+y*si,-186-x*si+y*co]},R=Object.assign({},o);if(m.p){[R.nx,R.ny]=f(m.p);R.fp=1}if(m.l){[R.fx,R.fy]=f(m.l);R.fl=1}return R};
/* la barre plantée dans la dalle, à portée de main */
const plP=x0=>vise({x:x0+6,rot:-.1,dy:10,ba:.16,pg:150,gx:64,gy:-150,n1:104,n2:112,tr:-.02,prise:1,deux:0,fd:0,fx:-150,fy:-170,ff:.4,f1:100,f2:104},null,HY+9,'base');
/* ---- ouverture ---- to : départ de la riposte vers le vieil homme ; il lâche tout, plante sa barre, tourne le dos et le couvre ; ts : l'appui ; hit : le coup dans son dos */
/* double (Difficile) : l'armure se referme sous le premier coup et cède ailleurs, un second appui l'achève */
const ouvG=(to,o)=>{const R=ouv(to,Object.assign({av:.34},o)),h=R.hit;R.gu=R.manque?R.ts+2.4:h+(R.gros?3.15:2.7);if(R.double){R.op2=h+.6;R.ts2=R.op2+.28;R.hit2=R.ts2+.17;R.gu=R.hit2+2.7}return R};
const COU={u:1,x:738,dy:26,rot:.4,tx:6,ty:10,tr:.3,prise:0,deux:0,fd:0,nx:176,ny:-250,na:.35,nf:.5,ne:.4,n1:112,n2:118,ns:.9,fx:196,fy:-150,fa:-.75,ff:.45,fe:.45,f1:112,f2:118,fs:1,ec:0,ax:6,by:0,oeil:0};
const clesG=(O,x0,fin)=>{const pl=plP(x0),h=O.gros?1.5:1.05,K=[[O.to+.02,{}],[O.to+.2,E5(pl,{gy:pl.gy-26,rot:-.02,tr:.12})],[O.to+.33,E5(pl,{tr:.2}),'vif'],[O.to+.46,{prise:0,nx:70,ny:-200,u:.12,x:x0+30,tr:.24}],[O.to+.68,{u:.55,x:x0+96,rot:.1,dy:18,nx:-20,ny:-170,ns:0,n1:110,n2:112,fx:20,fy:-150,na:0,nf:.4,oeil:0,tr:.1}],[O.tc-.02,E5(COU,{rot:.32,dy:18})],[O.tc+.1,E5(COU,{rot:.46,dy:34})],[(O.manque?O.ts+.4:O.hit)-.02,E5(COU)]];
  const ret=(t)=>[[t,{u:.96}],[t+.34,{u:.5,x:x0+108,rot:.06,dy:14,nx:30,ny:-160,ns:0,fx:-10,fy:-150,tr:.02,tx:0,ty:0}],[t+.62,{u:.06,x:x0+34,rot:-.06,dy:10,nx:80,ny:-190,ns:-1,fx:-130,fy:-160,tr:-.06}],[t+.8,E5(pl,{oeil:1})],[t+1.05,E5(pl,{rot:-.16,dy:14})],[t+1.6,RG({x:x0})]];
  if(O.manque)K.push(...ret(O.ts+.75));else{if(O.double){K.push([O.hit+.08,E5(COU,{x:750,rot:.24,dy:16,tr:.06,ty:-4}),'out'],[O.hit+.36,E5(COU,{x:750,rot:.46,dy:36,tr:.36,ax:-8,by:-10})],[O.hit2-.02,E5(COU,{x:748,rot:.44,dy:34,tr:.32,by:-14})]);O=Object.assign({},O,{hit:O.hit2})}K.push([O.hit+.09,E5(COU,{x:756,rot:.12,dy:10,tr:-.1,ty:-6,tx:-10,ax:-4,nf:.05,ff:.05}),'out'],[O.hit+.42,E5(COU,{x:764,rot:.56,dy:46,tr:.42,ty:20})],[O.hit+h,E5(COU,{x:760,rot:.5,dy:40,tr:.36,ty:16})],...(fin||ret(O.hit+h)))}
  K.plante=[O.to+.33,O.manque?O.ts+.75+.86:O.hit+h+.86];return K};
/* le vieil homme assis, vivant : main et lanterne qui se lèvent (o.lv), tête qui se tourne (o.tr), recul (o.re) */
const vieux=(c,t,o)=>AG.assis(c,...VX0,t,Object.assign({s:1.1},o));
/* lumière de l'ouverture */
/* où la riposte tape : le dos, ou l'endroit que ce coup-là va casser (o.ou : 'ep', l'épaulière) */
const ouG=(G,o)=>o.ou?[G[o.ou][0]-26,G[o.ou][1]-6]:G.dos;
function dessOuvG(c,t,o,X){const L=X.L,C=ouG(X.Gt(o.tc),o),P=ouG(X.G,o),d0=t-o.tc;lueur(c,t,o.to+.05,o.tc,L,[C[0]-14,C[1]-6],96);
  /* l'acier craque sous elle : quelques étincelles et un peu de poussière, bien moins que sous l'appui */if(d0>=0&&d0<.5){HALO(c,P[0]-8,P[1],34,.6*(1-ez(cl(d0/.25))));LB.fx.gerbe(c,P[0]-12,P[1],d0/.5,6,34,'#ffd58a',5);CD.bouffee(c,P[0]-10,P[1]+6,d0,20,14,61,{vx:-20,dur:.5,n:5})}
  if(o.trou&&!o.ou)failleOuv(c,t,o,X.G,plaie2,0,1,X.P.u);else failleOuv(c,t,o,P,plaque2,.3,o.ou?.68:1,X.P.u);if(o.double){const q=X.G.ep2?PT2(X.G):P;failleOuv(c,t,{op:o.op2,hit:o.hit2},q,plaque2,1.1,.86);toucheG(c,t,{ts:o.ts2,hit:o.hit2},L,q,X)}
  if(o.manque)return;toucheG(c,t,o,L,P,X)}
/* le choc se voit là où la pièce cède, pas forcément là où la lumière est entrée */const pointC5=(o,G,P)=>{const f=CHOCS.on&&o.gros&&C5F[o.fin];return f&&f.point?f.point(G,P):P};
const PT2=G=>[lp(G.dos[0],G.ep2[0],.72),lp(G.dos[1],G.ep2[1],.72)+22];
function toucheG(c,t,o,L,P,X){
  if(!o.gros){const a=S01(t,o.ts,o.hit-o.ts),b=S01(t,o.ts+.1,.26);if(a>0&&b<1){const q=arc(L,P,18);LB.fx.ruban(c,v=>q(v)[0],v=>q(v)[1],b,a,1.25,t,RUBO);if(a<1){const p=q(a);LB.fx.etoile(c,p[0],p[1],17,6,t*8,'#fffaf0',.34)}}}
  else if(!contre5(c,t,o,X,P,'devant')){const e=t-o.ts;if(e>0&&e<3)large(c,()=>{FD.charge(c,e,L,o.hit-o.ts);FD.foudre(c,e,o.hit-o.ts,P,!!o.ult,HY+4)});dansEclair(c,t,o,P,X&&X.corps)}
  P=pointC5(o,X.G,P);const d=t-o.hit;if(d>=0&&d<1.8){const k=o.gros?1.8:1.1;touche5(c,P,d,k);LB.fx.gerbe(c,P[0],P[1],cl(d/.95),Math.round(24*k),160*k,'#ffd58a',11);
    if(!o.gros||!CHOCS.on)CD.bouffee(c,P[0]-26,P[1]+34,d-.05,38*k,30*k,17,{vx:-110,dur:.9,v:.56,n:10});CD.bouffee(c,P[0]-60,HY+5,d-.35,100,34,19,{vx:-40,dur:1.3})}}
/* éclats d'armure : plaques d'acier qui tournent, tombent lourd, rebondissent une fois et restent au sol */
function eclats(c,x,y,d,n,seed,o){if(d<0)return;o=o||{};for(let i=0;i<n;i++){const a=H2(i,seed),b=H2(i,seed+2),e=H2(i,seed+4),vx=(a-.5+(o.dx||0))*(330+200*e),vy=-(120+300*b),g=900,sol=HY+4+e*20,z=(9+15*b)*(o.k||1);let T0=(-vy+Math.sqrt(vy*vy+2*g*Math.max(1,sol-y)))/g,X,Y,q;if(d<T0){X=x+vx*d;Y=y+vy*d+g*d*d/2;q=d*(6+7*a)+i}else{const r=d-T0,v1=170*b,T1=2*v1/g,u=Math.min(r,T1);X=x+vx*T0+vx*.3*u;Y=sol-v1*u+g*u*u/2;q=T0*(6+7*a)+i+u*4;if(r<.5&&i%2===0)CD.bouffee(c,X,sol,r,18,14,seed+i,{dur:.5,n:4,g:6})}
  const pz=d>T0+.4;c.save();if(pz){c.fillStyle='rgba(4,4,8,.4)';c.beginPath();c.ellipse(X,sol+3,z*1.1,z*.24,0,0,TAU);c.fill()}c.translate(X,Y);if(pz)c.scale(1,.55);c.rotate(q);const L=[[-z,-z*.3],[-z*.5,-z*.8],[z*.1,-z*.55],[z*.8,-z*.7],[z*1.05,z*.1],[z*.5,z*.3],[z*.4,z*.75],[-z*.2,z*.4],[-z*.8,z*.6]];poly(c,L.map(p=>[p[0]+2,p[1]+2.6]),T(o.m||'acier',.02));poly(c,L,T(o.m||'acier',.3+.2*(i%3===0)));poly(c,[L[0],L[1],L[2],L[3],[z*.5,-z*.1],[-z*.6,z*.05]],T(o.m||'acier',.62+.2*a));brise(c,[L[0],L[1],L[2],L[3]],T(o.m||'acier',1),1.4);if(i%4===1&&!o.m){brise(c,[L[8],L[7],L[6]],T('laiton',.1),4);brise(c,[L[8],L[7],L[6]],T('laiton',.6),2.2)}c.restore()}}
const pasG=p=>p.pg||(p.pg=p.f.pas.map(q=>({t:q.t,x:q.x-6,y:HY+(q.i?9:3)-(p.marches?p.marches(q.x):0),k:2.1})));
/* ce que le coup fait tomber du géant */
const debrisG=(c,t,p,X,ou)=>debris(c,t,p.chocs||[],'g',[X.G.ep,X.G.ep2],(X.P.pieds||[]).map(q=>q.x),e=>ou(e,X.G),e=>e.p||(e.p=ou(e,X.Gt(e.t+.1))));
function rendre2(c,p,t,amb){if(!p.f){{const f=GT.marche(pisteG(p.K,GT.REPOS),p.len,{pas:p.pas,sol:p.marches}),L=chocsDe(p,'g','g');p.f=s=>encaisseG(f(s),s,L);p.f.pas=f.pas}const z=[];for(const q of p.f.pas)if((q.k||1)>=1&&!p.sansG)z.push([q.t,1.5*q.k*q.k]);p.secP=z}
  const P=p.f(t),bl=p.bl?p.bl(t):0,B=barreDe(p,t);if(p.mains)Object.assign(P,p.mains(t));const X={t,P,p,G:GT.geo(P,amb,B),L:[HX+48,HY-142],Gt:s=>GT.geo(p.f(s),amb,barreDe(p,s)),bout:s=>GT.geo(p.f(s),amb,barreDe(p,s)).bout,base:s=>GT.geo(p.f(s),amb,barreDe(p,s)).base},o=p.ouv,[sx,sy]=secoue(t,(p.sec||[]).concat(p.secP));
  const Pc=o&&o.gros?ouG(X.Gt(o.hit),o):null;c.save();c.translate(sx,sy);if(Pc)contre5(c,t,o,X,Pc,'cadre');S2.arriere(c,amb,1,etatDecor(p,t));creux5(c,p,t,S2,2);restes(c,p,t);if(p.nuit){const n=p.nuit(t);if(n>0){c.fillStyle='rgba(6,7,14,'+n+')';c.fillRect(-190,-20,1340,600)}}
  if(p.sol)p.sol(c,t,X);if(p.dos)p.dos(c,t,X);
  const V=c=>{if(p.vieux)p.vieux(c,t,X,amb);else{const r=o?cloche(t,o.to+.1,o.to+.5,(o.manque?o.ts:o.hit)+1.8):0;vieux(c,amb,{re:r,tr:.1*r})}},dv=P.u>.45||p.vieuxDevant&&p.vieuxDevant(t);
  if(Pc)contre5(c,t,o,X,ouG(X.G,o),'fond');if(!dv)V(c);
  /* ses pas : la semelle reste dans la cendre */if(!p.sansG)traces(c,t,pasG(p));traces(c,t,pasV(p));
  /* la poussière de chaque pas */if(!p.sansG)(X.corps=c=>GT.draw(c,P,amb,{pieds:P.pieds,barre:B,bl,it:CHOCS.on&&p.tient?p.tient(t):null,elan:0,milieu:dv?V:0,cendre:p.cendre,barreFond:p.barreFond}))(c);if(Pc)contre5(c,t,o,X,ouG(X.G,o),'habit');
  if(!p.sansG)for(const q of p.f.pas){const d=t-q.t;if(d>0&&d<1)CD.bouffee(c,q.x-10,HY+9-(p.marches?p.marches(q.x):0),d,(q.k>1?120:62),(q.k>1?44:20),(q.t*10|0)%90,{dur:q.k>1?1:.7,n:q.k>1?20:8})}
  if(p.mil)p.mil(c,t,X);if(p.sansV!==1)dessVeilleur(c,t,p,X);
  for(const b of p.beats||[])if(b.k==='tap'&&!b.muet)CD.choc(c,...(b.p||GARDE),t-b.t,b.f||1.2,b.t|0);
  if(p.dev)p.dev(c,t,X);if(o)dessOuvG(c,t,o,X);if(!p.sansG)debrisG(c,t,p,X,(e,G)=>e.pt?e.pt(G):e.g==='tete'?visage(G.tete):e.o===2&&G.ep2?PT2(G):o?ouG(G,o):G.dos);S2.avant(c,amb);if(p.fin)p.fin(c,t,X);c.restore()}
/* la barre plantée reste où elle est ; il la reprend, elle revient à sa main sans saut */
function barreDe(p,t){const L=p.plantes||(p.K.plante?[p.K.plante]:[]);for(const [a,b,Z0] of L){if(t<a||t>b+.3)continue;const Z=(typeof Z0==='function'?Z0(t):Z0)||p['_'+a]||(p['_'+a]=(()=>{const P=p.f(a),G=GT.geo(P,0);return{q:G.base,a:P.ba}})());if(t<=b)return Z;const w=ez((t-b)/.3),P=p.f(t),G=GT.geo(P,0);return{q:[lp(Z.q[0],G.base[0],w),lp(Z.q[1],G.base[1],w)],a:lp(Z.a,P.ba,w)}}return null}
/* dalle fendue sous un poids : branches qui courent du point de chute, bord clair vers le jour */
function fissure(c,x,y,r,k,seed,a){if(k<=0)return;c.save();c.globalAlpha*=a==null?1:a;c.lineCap='round';for(let i=0;i<7;i++){const g=i*TAU/7+H2(i,seed)*.7,l=r*(.55+.6*H2(i,seed+1))*k,L=[[x,y]],n=5;for(let j=1;j<=n;j++){const u=j/n,w=(H2(i*7+j,seed+2)-.5)*.7;L.push([x+Math.cos(g+w)*l*u,y+Math.sin(g+w)*l*u*.24])}for(let j=1;j<L.length;j++){const w=(1-(j-1)/n)*4.6+.6;c.strokeStyle='rgba(10,10,14,.85)';c.lineWidth=w;c.beginPath();c.moveTo(...L[j-1]);c.lineTo(...L[j]);c.stroke();c.strokeStyle=T('cendre',.98,.6);c.lineWidth=.9;c.beginPath();c.moveTo(L[j-1][0],L[j-1][1]+w*.6);c.lineTo(L[j][0],L[j][1]+w*.5);c.stroke()}}c.restore()}

/* ---- le décor s'abîme et ne revient pas ----
   p.etat(t) dit ce qui manque ; sinon il suit ses blessures : après la rage 1, la balustrade, trois marches et une dalle ; après la rage 2 (Difficile), toute la volée du fond */
const DEC1=()=>({f:1,p:enFacile(1,2)}),DEC2=()=>NIV==='difficile'?{f:2,p:2}:DEC1();
/* ce que les contres ont cassé reste cassé : v la verrière (ultime), b les blocs tombés de la voûte (rage 2). Les cinématiques ne les ont pas encore */
const etatDecor=(p,t)=>{if(p.etat)return p.etat(t);if(!p.apres&&!p.bl)return null;const n=p.apres||(p.id==='fin'||p.id==='ultime'?2:p.bl(0)),E=n>1?DEC2():n?DEC1():null;if(E&&n>1&&CHOCS.on){if(p.id==='fin'||p.id==='ultime'&&t>=p.ouv.hit)E.v=1;if(NIV==='difficile')E.b=1}return E};
/* éclats d'un morceau : ils partent du choc, retombent, rebondissent une fois et restent là. k : ce qu'ils sont (S2.eclatDe) ; haut : seulement en l'air, ou seulement au sol */
const ECL2={garde:{Z:[303,372],n:7,k:[0,0,1],x:[322,470],g:3},m:{Z:[303,372],n:6,k:[2,2,1,2],x:[336,520],g:7},dalle:{Z:[432,446],n:8,k:[3],x:[326,580],g:11},m2:{Z:[303,372],n:5,k:[2,2,1],x:[330,500],g:19}};
function eclats2(c,d,e,haut){if(d<0)return;const {Z,n,k,x,g}=e;for(let i=0;i<n;i++){const a=H2(i,g),b=H2(i,g+1),q=H2(i,g+2),X1=lp(x[0],x[1],(i+.2+.6*a)/n),/* ils laissent voir le trou de la dalle */Y1=X1>350&&X1<508?(b<.5?HY-17+22*b:HY+34+20*(b-.5)):HY-14+52*b,T0=.42+.34*q,G=1500,y0=Z[1]+(b-.5)*46,vy=(Y1-y0-G*T0*T0/2)/T0,T1=.26+.1*a,r=d-T0,air=r<T1;if(haut!==air)continue;let X,Y,w;const X0=lp(Z[0],X1,.84);if(r<0){const u=d/T0;X=lp(Z[0]+(a-.5)*30,X0,u);Y=y0+vy*d+G*d*d/2;w=i*1.7+d*(9+8*a)}else{const u=cl(r/T1);X=lp(X0,X1,u);Y=Y1-26*Math.sin(PI*u)*(.5+q);w=lp(i*1.7+T0*(9+8*a),Math.round((i*1.7+T0*(9+8*a))/PI)*PI+(a-.5)*.5,ez(u))}
  const s=(.62+.4*q)*(1+.12*(Y1-HY)/20);if(!air){c.fillStyle='rgba(4,5,10,.42)';c.beginPath();c.ellipse(X1,Y1+5*s,24*s,4.6*s,0,0,TAU);c.fill()}c.save();c.translate(X,Y);c.rotate(w);c.scale(s,s);S2.eclatDe(c,k[i%k.length],i);c.restore();if(r>=0&&r<.5&&i%2===0)CD.bouffee(c,X0,Y1,r,24,16,g+i,{dur:.5,n:4})}}
/* ce qui reste au sol : ceux du sort en cours, puis ceux des rages passées */
function restes(c,p,t){const E=etatDecor(p,0);if(E&&!p.etat){eclats2(c,99,ECL2.garde,false);eclats2(c,99,ECL2.m,false);if(E.p>1)eclats2(c,99,ECL2.dalle,false);if(E.f>1)eclats2(c,99,ECL2.m2,false);if(E.b)blocs2(c,99,[700,300],false);if(p.id==='fin'&&E.v)verreSol2(c,1)}if(p.restes)p.restes(c,t)}
/* un morceau du décor vole vers la garde, tourne, et éclate en ce qu'il est */
const volM=(c,t,n,a,b,A,q0,s,e,dq)=>{const Z=[GARDE[0]+34,GARDE[1]-4];if(t<a)return;if(t<b){const u=(t-a)/(b-a),k=u*(.7+.3*u),X=lp(A[0],Z[0],k),Y=lp(A[1],Z[1],k)-40*Math.sin(PI*k);S2.poseM(c,n,X,Y,q0-k*(dq||2.2),s,1);const G=[];for(let i=0;i<22;i++){const v=k-i*.022;if(v>0)G.push([lp(A[0],Z[0],v)+(H2(i,2)-.5)*56,lp(A[1],Z[1],v)-40*Math.sin(PI*v)+(H2(i,4)-.5)*50+i,1.6+3*H2(i,6),i])}CD.grains(c,G,.74)}else{eclats2(c,t-b,e,true);CD.bouffee(c,Z[0]+16,Z[1]+14,t-b,66,70,87+e.g,{vx:90,dur:1.1,n:20})}};
