/* ---------- les blessures des Frères de givre (planche docs/planches/c4-freres-blessures-2.html, décision docs/decisions/2026-12-23-blessures-v2.md) ----------
   L'exception : on ne cherche pas à les exploser, le corps, la capuche, les bras et la robe restent entiers. Dessinées par BR4 (24-p1-boss.js).
   1, rage 1 : un cristal sur deux casse dans leur dos, le bord de la pèlerine se déchire, la neige tombe. 2, rage 2 ou contre de l'ultime : les derniers cristaux, une déchirure un peu plus haute. */
const FB=(()=>{const {T,cl,ez,lp,poly,ligne,brise,cristal,TAU}=K4,sin=Math.sin,cos=Math.cos,H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
/* b.bl : état ; b.tB : instant du choc qui l'y met ; b.jets : ce qui est tombé, {e : le choc, t : son instant, u : où il se tenait, s : -1 s'il tournait le dos à la porte} */
const N=b=>!b.bl?0:gt<b.tB?b.bl-1:b.bl;
const traj=(c,L)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))},pol=(c,L,col)=>{traj(c,L);c.closePath();c.fillStyle=col;c.fill()};
/* bord déchiré : chaque segment se casse encore en deux ou trois dents */
const dech=(P,g,am)=>{const R=[P[0]];for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,m=Math.max(1,Math.round(l/7));for(let j=1;j<=m;j++){const v=j/m,k=j<m?(H(i*7+j,g)-.5)*am:0;R.push([lp(A[0],B[0],v)-(B[1]-A[1])/l*k,lp(A[1],B[1],v)+(B[0]-A[0])/l*k])}}return R};
/* la déchirure de la pèlerine : bord B, dehors F, vus de trois quarts ; elle tourne avec le dos */
const D=[null,{B:[[3,-72],[7,-83],[5,-89],[13,-97],[17,-89],[25,-86],[36,-87]],F:[[46,-87],[46,-58],[3,-58]]},{B:[[-6,-72],[-1,-85],[-3,-92],[7,-103],[12,-95],[18,-99],[25,-95],[36,-96]],F:[[46,-96],[46,-58],[-6,-58]]}],TH=-1.02;
const cut={},bord=(n,v)=>cut[n+'.'+v]||(cut[n+'.'+v]={B:dech(D[n].B.map((p,i)=>[p[0]*[1,1.06,.95][v]+(i%2?v:-v)*.8,p[1]]),v+n*3,4),F:D[n].F});
/* ouvre la découpe : tout ce qui se dessine avant ferme() est coupé */
function ouvre(c,n,v,th){const e=bord(n,v),sf=sin(th)/sin(TH),ar=Math.max(0,-cos(th)),M=p=>[p[0]*sf+ar*1.3*(p[0]-19),p[1]],Z=e.B.concat(e.F).map(M);c.save();const p=new Path2D();p.rect(-260,-260,520,540);Z.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();c.clip(p,'evenodd');return[{B:e.B.filter(p=>p[0]<25&&p[1]<-75).map(M),d:3}]}
function ferme(c,L,w,W,g){c.restore();for(const e of L)tranche(c,e,w,g)}
/* referme, puis la tranche : l'envers sombre, l'étoffe claire et gelée, le givre pris dans les fils */
function tranche(c,e,w,g){const B=e.B,n=B.length;if(n<3)return;const dir=p=>e.d===2?[0,-1]:e.d===3?[.3,1]:[e.d,0];
  const I=B.map((p,i)=>{const d=dir(p),l=i&&i<n-1?w*(.5+1.7*H(i,g)):0;return[p[0]-d[0]*l,p[1]-d[1]*l]});c.lineJoin='round';
  traj(c,I);c.strokeStyle='rgba(3,9,24,.65)';c.lineWidth=w*.8;c.stroke();pol(c,[...B,...I.slice().reverse()],T('robe',.72));for(let i=1;i<n-1;i++)pol(c,[B[i],I[i],[(I[i][0]+I[i+1][0])/2,(I[i][1]+I[i+1][1])/2]],T('robe',i%2?.5:.92));
  /* fils raides de givre */
  for(let i=2;i<n-1;i+=2){const p=B[i],l=3+6*H(i,g+3);pol(c,[[p[0]-1.3,p[1]-1],[p[0]+1.4,p[1]-.6],[p[0]+.7,p[1]+l]],T(i%4?'glace':'robe',i%4?.86:.6))}}
/* moignon de cristal : le pied reste, la cassure est franche */
const moignon=(c,x,y,a,l,w,k)=>{c.save();c.translate(x,y);c.rotate(a);const h=l*(.24+.12*H(k,3));pol(c,[[-w,3],[-w*.95,-h*.7],[-w*.2,-h*1.15],[w*.3,-h*.6],[w,-h],[w,3]],T('glace',.34));pol(c,[[0,3],[-w*.2,-h*1.15],[w*.3,-h*.6],[w,-h],[w,3]],T('glace',.66));pol(c,[[-w*.95,-h*.7],[-w*.2,-h*1.15],[w*.3,-h*.6],[-w*.1,-h*.35]],'#f4fcf8');c.restore()};
/* ---- posture : [bas, incliné vers l'avant, tête, bras] ---- */
const PQ=[[0,0,0],[2.5,.06,.07],[5,.11,.13]];
function pli(b,t){const n=N(b);if(!b.bl)return PQ[0];const u=b.tB==null?99:gt-b.tB,A=PQ[Math.max(0,n-1)],B=PQ[n],e=u<0?1:ez(cl((u-.45)/1)),k=u<0||u>3?0:Math.sin(Math.min(1,u/.09)*Math.PI/2)*Math.exp(-Math.max(0,u-.14)*3.2),r=sin(t*1.25+b.i*1.7)*n;
  return[lp(A[0],B[0],e)+r*.9-3*k,lp(A[1],B[1],e)+r*.012-.2*k,lp(A[2],B[2],e)+r*.014-.3*k]}
const recul=b=>{const u=!b.bl?-1:gt-b.tB;return u<0?0:8*(1-Math.exp(-u*9))*(1-ez(cl((u-1.4)/1.6)))};
/* ---- ce qui part ---- */
const pan=(P,v)=>c=>{pol(c,P.map(p=>[p[0]+1.2,p[1]+1.8]),T('robe',.08));pol(c,P,T('robe',v));const n=P.length,m=P.reduce((a,q)=>[a[0]+q[0]/n,a[1]+q[1]/n],[0,0]);pol(c,[P[0],P[1],P[2],m],T('robe',v+.2));pol(c,[P[2],P[3],m],T('robe',v-.18));traj(c,P.slice(0,3));c.strokeStyle='#eef9f4';c.lineWidth=1.8;c.stroke()};
const crx=(l,w)=>c=>cristal(c,0,l/2,0,l,w,.02);
const lam=pan([[-8,-15],[5,-14],[9,-2],[4,14],[0,6],[-5,16],[-10,2]],.42);
/* dessin, départ, vitesse, angle posé, tours, aplati posé, retard */
const JET=[null,[[lam,18,-84,95,-110,1.7,1,.45,.04],[crx(34,5.4),24,-104,150,-190,1.5,2,1,0],[crx(24,4.6),22,-90,200,-120,1.75,2,1,.03]],
 [[lam,10,-90,110,-130,-1.6,-1,.45,.03],[crx(30,5),18,-108,120,-220,1.5,2,1,0],[crx(22,4.4),24,-84,190,-110,1.7,2,1,.02]]];
const GR=430;
/* X(u) : place à l'écran, depuis le Frère, d'un point de la terrasse */
function vole(c,b,s,X){for(const j of b.jets){const u0=gt-j.t,cx=j.u==null?0:X(j.u);if(u0<0)continue;JET[j.e].forEach((p,i)=>{const k=1+.25*(H(i,b.v+j.e)-.5)*2,u=u0-p[8];if(u<0)return;const vy=p[4]*k,h=p[2],D_=3+i*2.6+b.v,tf=(-vy+Math.sqrt(vy*vy-2*GR*(h-D_)))/GR,z=Math.min(u,tf),d=u-tf;let x=p[1]+p[3]*k*z,y=h+vy*z+GR*z*z/2,a=lp(0,p[5]+p[6]*TAU,z/tf),q=1;
    if(d>0){const m=cl(d/.34);x+=p[3]*k*.09*(1-(1-m)*(1-m));y=D_-7*sin(m*Math.PI)*(p[7]<1?.3:1);q=lp(1,p[7],m)}else if(p[7]<1)q=.62+.38*cos(z*9+i);
    c.save();c.translate(cx+x*s*j.s,y*s);if(d>0){c.fillStyle='rgba(6,22,60,.34)';c.beginPath();c.ellipse(0,4,17*s*(p[7]<1?1:.8),3.4*s,0,0,TAU);c.fill()}c.scale(s,s*q);c.rotate(a);c.lineCap='round';p[0](c);c.restore()});
  const u=u0;if(u>1.1)continue;const o=[18,-96],A=c.globalAlpha;for(let i=0;i<14;i++){const a=H(i,b.v+4)*TAU,w=80+210*H(i,6),x=o[0]+cos(a)*w*u,y=o[1]+(sin(a)*w-110)*u+430*u*u;if(y>4)continue;const z=(1.4+2.6*H(i,8))*(1-u/1.4);c.save();c.globalAlpha=A*(1-cl((u-.6)/.5));c.translate(cx+x*s*j.s,y*s);c.rotate(a+u*8);pol(c,[[-z*2,0],[0,-z*.8],[z*2.3,z*.2],[-z*.3,z*.9]],[T('glace',.95),T('glace',.7),T('robe',.7),T('glace',.5),T('neige',.98)][i%5]);c.restore()}}}
/* les cristaux cassés : un sur deux d'abord, puis tous */
const casse=(n,i)=>n>1||n===1&&i%2===0;
return{N,pli,recul,ouvre,ferme,casse,moignon,vole}})();
