/* ---------- NS2 : phase II. Cinq contres, chacun sa matière et son choc ; l'ombre de la lame sans filet ; l'éclat de vitrail ---------- */
const NS2=(()=>{const N=NS4,sin=Math.sin,cos=Math.cos,S01=O2.S01,PI=Math.PI,Sl=VY+8;const B3=P=>u=>[G4.bz(P,0,u),G4.bz(P,1,u)];
/* la cuirasse où le feu est entré : cassures blanches, puis rouges, flammes qui restent, vapeur de la glace */
function plaie(c,p,e,o){N.balafre(c,p[0],p[1],e,{R:o.R||52,n:o.n||5,seed:o.seed,vie:1,dir:o.dir});N.accroche(c,o.fl||[[p[0]-10,p[1]+10,34],[p[0]+8,p[1]+4,42],[p[0]+22,p[1]+14,28]],gt,es((e-.06)/.14)*(1-es((e-.55)/.4)),o.seed);
  N.bouffee(c,p[0],p[1]-8,e-.12,{n:10,d:58,r:15,monte:84,vie:.92,seed:o.seed,a:-PI/2,ouv:2.2});N.braises(c,p[0],p[1],e,{n:26,R:150,dir:o.bd,ouv:o.bo,seed:41+o.seed,vie:.95})}
/* estoc rendu : un trait de feu qui perce la cuirasse et ressort dans son dos */
function lance(c,s,t,Tc,Th,e,CU){const A=[VX+96,VY-70],an=Math.atan2(CU[1]-A[1],CU[0]-A[0]),L=Math.hypot(CU[0]-A[0],CU[1]-A[1]),X=u=>[lerp(A[0],CU[0],u),lerp(A[1],CU[1],u)-16*sin(PI*Math.min(1,u))];
  if(e<0){const u=Math.pow(S01(t,Tc+.12,Th-Tc-.12),1.25);if(u<=0){N.masse(c,A[0],A[1],15*S01(t,Tc,.12),gt*2,{fx:.9,fy:-.3});return}
    N.flux(c,X,v=>3+17*Math.pow(v,1.6)*(1+.12*sin(gt*40)),Math.max(0,u-.75),u,gt,{v:5,vol:11,n:15,dents:1.5});
    const p=X(u),q=X(Math.min(1,u+.03)),a=Math.atan2(q[1]-p[1],q[0]-p[0]);c.save();c.translate(p[0],p[1]);c.rotate(a);for(const [l,w,col] of [[74,8,'#ffb14e'],[66,5,'#ffe9ae'],[54,2.4,'#fffdf0']]){c.fillStyle=col;c.beginPath();c.moveTo(l,0);c.quadraticCurveTo(l*.3,-w*1.3,-l*.5,0);c.quadraticCurveTo(l*.3,w*1.3,l,0);c.fill()}c.restore();return}
  /* de part en part */
  if(e<.34){const u0=es((e-.05)/.25),u1=es(e/.1);N.flux(c,u=>[CU[0]+cos(an)*(20+190*u),CU[1]+sin(an)*(20+190*u)-10*u],u=>21*Math.pow(1-u,.7)+3,u0,u1,gt,{v:5,vol:8,dents:1.6})}
  plaie(c,CU,e,{seed:1,bd:an,bo:1.6,R:56});N.deflag(c,CU[0],CU[1],e,{R:92,dir:an+PI,ouv:2.5,n:9,seed:3,vie:.5});N.deflag(c,CU[0]+22,CU[1]-10,e-.03,{R:80,dir:an,ouv:1.6,n:7,seed:8,vie:.46});
  N.debris(c,CU[0]+20,CU[1],e,{r0:30,n:15,v:460,s:.62,dir:an-.15,ouv:1.3,sol:Sl,vie:1.3,seed:41});N.debris(c,CU[0]-8,CU[1],e,{r0:30,n:8,v:260,s:.5,dir:PI+.5,ouv:1.6,sol:Sl,vie:1.3,seed:44})}
/* couronne : la rosace rassemble le feu, douze lames de lumière convergent, le heaume rougit et la glace fond en ruisseaux */
function couronne(c,s,t,Tc,Th,e,L,hw){const R=Th-.24,o=[P2G.RO.x,P2G.RO.y];
  if(t>Tc+.02&&t<R+.02){const k=S01(t,Tc+.04,.18),a=1-S01(t,R-.12,.14);N.faisceau(c,L,o,3,34,es(k),a,gt);if(k>=1)for(let i=0;i<7;i++){const an=i/7*TAU+gt*1.3,r=44+70*S01(t,Tc+.24,.4);N.meche(c,o[0]+cos(an)*r,o[1]+sin(an)*r,8*a,an+1.9,i%2?'#ff9a35':'#ffe08a')}}
  if(t>R-.1){const a=1-S01(t,Th+.04,.26);P2D.RONDE.forEach((i,j)=>N.faisceau(c,P2D.PANES[i].c,hw,15,5.5,es(S01(t,R-.1+j*.012,.22)),a*(.55+.2*sin(j*2.4)),gt+j))}
  if(e<-.12)return;const ch=es((e+.12)/.12)*(1-es((e-.5)/.4));if(ch>0){/* le métal prend la couleur de la braise, par le haut */N.masse(c,hw[0],hw[1]-6,24*ch*(e<0?1:1+.5*Math.exp(-e*9)),gt*1.6,{tons:N.OR,j0:1,fy:-1,al:.92*(1-S01(e,.18,.3))})}
  if(e<0)return;N.deflag(c,hw[0],hw[1]-8,e,{R:104,dir:-PI/2,ouv:3.3,n:12,seed:5,vie:.62,monte:90});
  /* l'eau chaude coule sur les épaules et tombe */
  for(let i=0;i<6;i++){const x=hw[0]-34+i*13+9*N.HZ(i,1),y0=hw[1]+10+((i*5)%3)*7,dl=.05+.09*N.HZ(i,4),k1=es((e-dl)/.42),k0=Math.max(k1-.22-.3*N.HZ(i,8),es((e-dl-.2)/.4));if(k1-k0>.04)N.flux(c,u=>[x+(x-hw[0])*.6*u+2*sin(u*9+i),y0+92*u*u+16*u],u=>3.4*(1.1-.5*u)+(u>k1-.12?1.6:0),k0,k1,gt,{tons:e<.3?['#d4501f','#ff9a35','#ffe08a','#fff6d2']:['#2f7fae','#86cfe0','#d9f3f2','#fbfff6'],vol:0,dents:0,n:8,roule:.12,couches:3})}
  N.debris(c,hw[0],hw[1]-10,e,{r0:30,n:15,v:330,s:.5,dir:-PI/2,ouv:3.6,sol:Sl,vie:1.3,seed:52,ech:.7});N.bouffee(c,hw[0],hw[1]-20,e-.08,{n:12,d:74,r:19,monte:110,vie:.95,seed:6,a:-PI/2,ouv:3});N.braises(c,hw[0],hw[1],e,{n:26,R:150,dir:-PI/2,ouv:3.8,seed:43,vie:.95})}
/* éclats : chaque morceau de rosace au sol renvoie sa lame ; elles montent se croiser sous la cuirasse et la soulèvent */
function verre(c,s,t,Tc,Th,e,CU){const R=Th-.24;
  P2D.SOURCE.forEach((i,j)=>{const p=[P2D.SOL[i].p.x,P2D.SOL[i].p.y-4],l=es(S01(t,Tc+.1+j*.05,.16))*(1-S01(t,Th+.1,.35));if(l>0)N.accroche(c,[[p[0],p[1]+3,22+6*sin(j)]],gt,l,j);
    if(t>R-.08)N.faisceau(c,p,CU,11,7,es(S01(t,R-.08+j*.02,.22)),(1-S01(t,Th+.05,.28))*.85,gt+j)});
  if(e<0)return;plaie(c,CU,e,{seed:3,bd:-PI/2,bo:2.8,R:50,dir:.4});N.deflag(c,CU[0],CU[1]+8,e,{R:112,dir:-PI/2-.15,ouv:2.7,n:12,seed:9,vie:.6,monte:80});
  N.debris(c,CU[0],CU[1],e,{r0:30,n:24,v:440,s:.58,dir:-PI/2,ouv:2.9,sol:Sl,vie:1.35,seed:61,ech:.85})}
/* orbe : l'ombre qu'elle a envoyée revient en feu ; une boule lourde, qui tourne, et qui éclate sur le heaume */
function orbe(c,s,t,Tc,Th,e,L,hw){const l=Tc+.25,A=[L[0],L[1]-26];
  if(e<0){if(t<l){const q=S01(t,Tc,.25);for(let i=0;i<5;i++){const u=(q*1.4+i*.2)%1,a=i*1.26+q*5,r=54*(1-u);N.meche(c,L[0]+cos(a)*r,L[1]-26*es(q)+sin(a)*r,7*(1-u*.5)*q,a+2.2,i%2?'#0c2347':'#ff9a35')}N.masse(c,L[0],L[1]-26*es(q),5+15*es(q),gt*1.7,{fy:-.7});return}
    const at=u=>{const q=1-u,x=(A[0]+hw[0])/2,y=Math.min(A[1],hw[1])-150;return[q*q*A[0]+2*q*u*x+u*u*hw[0],q*q*A[1]+2*q*u*y+u*u*hw[1]]},u=S01(t,l,Th-l),v=Math.pow(u,1.15),p=at(v),p2=at(Math.max(0,v-.03)),d=Math.hypot(p[0]-p2[0],p[1]-p2[1])||1,fx=(p[0]-p2[0])/d,fy=(p[1]-p2[1])/d;
    /* traîne de fumée d'encre, puis de feu */
    for(let i=1;i<9;i++){const w=v-i*.055;if(w<=0)break;const z=at(w);N.volute(c,z[0]+5*sin(i*3+gt*4),z[1]-3*i,9+2.2*i,i*2,.62*(1-i/9),N.FUM)}
    N.flux(c,at,w=>22*Math.pow(cl((w-v+.42)/.42),1.2)+1,Math.max(0,v-.42),v,gt,{v:4,vol:9,dents:.2});N.masse(c,p[0],p[1],25,gt*2.4,{fx:-fx*.9,fy:-fy*.9,n:15,rot:gt*5});return}
  /* des lambeaux d'ombre brûlent en retombant */
  if(e>.1&&e<1.05)for(let i=0;i<7;i++){const a=-2.9+i*.97+N.HZ(i,3)*.6,v=.6+.8*N.HZ(i,7),x=hw[0]+cos(a)*(20+e*210*v),y=hw[1]+sin(a)*(16+e*150*v)+290*e*e,z=(.45+.5*N.HZ(i,5))*(1-e*.9)*S01(e,.1,.12);if(z<.05)continue;SO4.lambeau(c,x,y,a+e*6*v,z);N.flux(c,u=>[x+3*sin(u*6+i),y+4-40*z*u],u=>9*z*Math.pow(1.02-u,.8),0,1,gt+i*.4,{plein:1,n:5,vol:0,dents:.6})}
  N.balafre(c,hw[0],hw[1]+8,e,{R:40,n:5,seed:9});N.deflag(c,hw[0],hw[1],e,{R:122,n:15,seed:11,vie:.74,monte:86});N.debris(c,hw[0],hw[1],e,{r0:30,n:18,v:400,s:.55,sol:Sl,vie:1.35,seed:71});
  N.bouffee(c,hw[0],hw[1],e-.2,{n:10,d:80,r:19,monte:80,vie:.9,seed:9,tons:N.FUM,al:.75});N.braises(c,hw[0],hw[1],e,{n:34,R:190,seed:44,vie:1});N.accroche(c,[[hw[0]-14,hw[1]+14,34],[hw[0]+6,hw[1]+6,44],[hw[0]+24,hw[1]+18,30]],gt,es((e-.4)/.15)*(1-es((e-.7)/.3)),5)}
/* talon : un front de flammes court sur la dalle gelée, laisse l'eau derrière lui, et soulève la glace qui tient ses pieds */
function talonSol(c,O,u,a){if(u<=0||a<=0)return;const X1=P2G.motte[0]-40,rx=18+(X1-O[0])*u,ry=Math.min(rx*.1,24),g=c.globalAlpha;c.globalAlpha=g*a;
  c.fillStyle='rgba(12,42,85,.4)';c.beginPath();c.moveTo(O[0],O[1]-4);c.quadraticCurveTo(O[0]+rx*.6,O[1]-ry*1.1,O[0]+rx*.94,O[1]-ry*.3);c.quadraticCurveTo(O[0]+rx,O[1],O[0]+rx*.94,O[1]+ry*.45);c.quadraticCurveTo(O[0]+rx*.5,O[1]+ry*1.15,O[0],O[1]+7);c.fill();
  for(let i=0;i<7;i++){const v=.25+.1*i;if(v>.93)break;N.accroche(c,[[O[0]+rx*v,O[1]+ry*.8*sin(i*2.4),(9+7*N.HZ(i,3))*(1.3-v)]],gt,1,i)}
  /* le front : quinze langues qui penchent dans la course, fondues en une seule vague */
  const L=[];for(let i=0;i<15;i++){const z=-.72+1.44*((i*7)%15)/14,x=O[0]+cos(z)*rx-10*N.HZ(i,2)+3*sin(gt*21+i),y=O[1]+sin(z)*ry+5,q=(1-.42*z*z)*Math.min(1,u*5),h=(40+34*N.HZ(i,6)+11*sin(gt*19+i*2.2))*q*(1+.3*u),b=(20+rx*.045)*q;
    L.push([v=>[x-12+30*v*v*(.6+u)+5*sin(v*5-gt*16+i),y-h*v],v=>b*Math.pow(1.03-v,.75)*(1+.14*sin(v*9-gt*18+i)),0,1,i*.29])}
  L.sort((p,q)=>p[0](0)[1]-q[0](0)[1]);N.fondu(c,L,gt,{plein:1,n:6,dents:.7,roule:.4});
  N.bouffee(c,O[0]+rx-46,O[1]-6,(gt*1.6)%.8,{n:5,d:26,r:9,monte:50,vie:.75,seed:11,al:.6});N.braises(c,O[0]+rx-6,O[1]-14,(gt*2.2)%.45,{n:9,R:64,dir:-1.9,ouv:1.5,seed:13+Math.floor(gt*2.2)%9,vie:.45});c.globalAlpha=g}
function talon(c,s,t,e,M){if(e<0)return;const p=[M[0]-18,M[1]-4];N.fonte(c,p[0],VY+5,e,96,1.5);N.deflag(c,p[0],p[1]-6,e,{R:128,dir:-PI/2-.1,ouv:2.4,n:13,seed:13,vie:.66,monte:96});
  N.debris(c,p[0],p[1]-4,e,{r0:30,n:30,v:520,s:.86,dir:-PI/2-.15,ouv:2.3,sol:Sl,vie:1.5,seed:81,ech:.35});N.bouffee(c,p[0],p[1]-20,e-.06,{n:14,d:100,r:21,monte:120,vie:1,seed:12,a:-PI/2,ouv:2.7});N.braises(c,p[0],p[1]-10,e,{n:30,R:190,dir:-PI/2,ouv:2.5,seed:45,vie:1});N.accroche(c,[[p[0]-34,VY+4,34],[p[0]-8,VY+7,46],[p[0]+22,VY+5,40],[p[0]+48,VY+3,26]],gt,es((e-.08)/.15)*(1-es((e-.6)/.4)),7)}
/* aiguillage : foudre et final restent ceux de la série */
function contre(c,s,t,L,hw){const Tc=s.c.t,k=s.c.k,Th=s.th,e=t-Th;if(t<Tc)return true;if(k==='lance')lance(c,s,t,Tc,Th,e,P2G.cuirasse);else if(k==='couronne')couronne(c,s,t,Tc,Th,e,L,hw);else if(k==='eclats')verre(c,s,t,Tc,Th,e,P2G.cuirasse);else if(k==='orbe')orbe(c,s,t,Tc,Th,e,L,hw);else if(k==='talon')talon(c,s,t,e,P2G.motte);else return false;return true}
/* éclat de vitrail renvoyé : une écharde de verre qui tourne, avec sa traîne de givre */
function eclat(c,x,y,a,l){N.bloc(c,5,x,y,a,l/30)}
function vol(c,X,u,w,l,T,rot){const p=X(u);N.flux(c,X,v=>w*Math.max(.15,v),Math.max(0,u-.6),u,T,{tons:N.FROID,al:.85,vol:5,dents:.2,v:4,couches:3});const q=X(Math.min(1,u+.03)),r=X(Math.max(0,u-.03));N.bloc(c,5,p[0],p[1],rot!=null?rot:Math.atan2(q[1]-r[1],q[0]-r[0])+PI,l/27)}
/* flaque d'ombre : la même place et la même forme ; elle se fond dans la dalle par ses bords et s'y étire en doigts, le givre y tourne au fond */
function flaque(c,p,a){if(p<=0||a<=0)return;const e=es(p),rx=28+124*e,ry=7+25*e,x=VX+6,y=VY+7,g=c.globalAlpha,bd=(k,s,d)=>{c.beginPath();const n=26;for(let i=0;i<=n;i++){const q=i%n,an=q/n*TAU,am=(i-.5)/n*TAU,z=k*(1+.05*sin(q*2.6+s)+.035*sin(gt*3+q)+(q%2?d*(.5+.5*N.HZ(q,2)):-d*.35)),X=x+cos(an)*rx*z,Y=y+sin(an)*ry*z;i?c.quadraticCurveTo(x+cos(am)*rx*z*.97,y+sin(am)*ry*z*.97,X,Y):c.moveTo(X,Y)}c.fill()};
  SO4.filetN(c,[[560,403],[560,412],[VX+60,y+10*e],[VX+60,y-10*e]],g*a);
  for(const [k,s,d,al,col] of [[1.1,0,.16,.2,'#0a2148'],[1.03,1,.13,.42,'#071a3c'],[.95,2,.09,.8,'#04102c'],[.72,4,.05,.8,'#020a1f']]){c.globalAlpha=g*a*al;c.fillStyle=col;bd(k,s,d)}
  c.globalAlpha=g*a;for(let i=0;i<5;i++)LB.fx.virgule(c,x,y,rx*(.86-.16*i),ry*(.84-.16*i),gt*(1.1+.2*i)+i*1.9,gt*(1.1+.2*i)+i*1.9+1.7,(5.6-i*.8)*e,['#1c4a7a','#12305c','#2b77a8','#0f2850','#1c4a7a'][i]);
  /* des doigts d'ombre se dressent sur le bord et retombent */
  for(let i=0;i<9;i++){const an=i/9*TAU+.3,q=(gt*.9+i*.37)%1,h=(9+13*N.HZ(i,5))*sin(PI*q)*e,X=x+cos(an)*rx*.93,Y=y+sin(an)*ry*.93;if(h<2)continue;c.fillStyle='#04102c';c.beginPath();c.moveTo(X-6,Y+1);c.quadraticCurveTo(X-3,Y-h*.4,X+4*cos(an+gt),Y-h);c.quadraticCurveTo(X+3,Y-h*.35,X+6,Y+1);c.fill()}c.globalAlpha=g}
/* colonne : l'ombre monte en torsade vers la boule, brins qui se croisent, lambeaux arrachés ; aucun filet clair */
function colonne(c,t,w,reste){const B=P2G.boule,xc=B[0]-12,y=VY+6,l=34*reste+6,H=y-B[1]-8,X=o=>u=>[lerp(xc+l*.45,B[0],u)+sin(u*7-t*8+o)*(12*reste+4)*(1-u*.7)+(o?cos(o)*l*.3*(1-u):0),y-H*u];
  for(const [o,z] of [[2.1,.62],[4.2,.62],[0,1]])N.flux(c,X(o),u=>(l*.62*Math.pow(1-u,1.4)+5*reste+4.5)*z,0,1,t+o,{tons:N.NUIT,al:w*(o?.8:.95),vol:o?2:4,v:3,n:11,dents:.5,monte:16,plein:1});
  for(let i=0;i<4;i++){const q=(t*1.7+i*.25)%1,p=X(0)(q);LB.fx.virgule(c,p[0],p[1],(1-q)*l*.7+8,5,.2,2.9,2.6*w*sin(PI*q),i%2?'#2b77a8':'#1c4a7a')}}
return{contre,talonSol,vol,eclat,flaque,colonne}})();
