/* ================= L'entrée du Phare Noyé (C2, phase III), proposition « Après » =================
   Mêmes instants que le jeu (rupture 3,5 s, pièces de 4,9 à 9,5 s, allumage 10,1 s, faisceau 11,7 s), même longueur.
   Le Veilleur approche de l'épave ; trois bras sortent du cœur, cherchent, se plaquent, tirent : l'épave cède. La Sans-Fond s'arrache par la brèche, se cale sur deux bras d'appui
   et bâtit : chaque pièce est au sol, un bras va la prendre, la porte, l'abat à sa place. Elle rentre dans la cage, et la lumière descend la tour, étage par étage.
   Repère des maquettes (sol G, centre TX). Dans DA3 : pièces et poses du jeu. */
{
const cl1=v=>v<0?0:v>1?1:v,ez=v=>{v=cl1(v);return v*v*(3-2*v)},sg=(t,a,d)=>cl1((t-a)/d),hz=NV.H1,BU=3.5,RB=50,C0={x:TX-18,y:G-66};
const piste=K=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));for(let i=0;i<n;i++)m.push(i===0||i===n-1?0:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
  return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*K[i][1]+(u3-2*u2+u)*h*m[i]+(3*u2-2*u3)*K[i+1][1]+(u3-u2)*h*m[i+1]}};
const pic=(t,a,mo,de)=>t<a?0:t<a+mo?ez((t-a)/mo):Math.exp(-(t-a-mo)/de);
/* ---------- les pièces : jetées par la rupture, elles retombent ; puis prises une à une ---------- */
const REP={t0:[4,-12,-.03,.96],t1:[16,-26,.09,.94],t2:[-10,-52,-.13,.92],tete:[-172,-34,-1.02,1],cage:[-34,-46,-.22,.94],yL:[-116,-10,-.2,1],yR:[126,-14,.25,1],brasRH:[168,-24,-1.05,1],piedL:[-112,-4,0,1],piedR:[88,-2,0,1.05]};
const LOURD={t0:9,t1:8,t2:8,cage:6,tete:11,poing:5,harpon:6,ancre:7,epL:4,epR:4,brasLH:4,brasRH:4},SEG=LISTE.filter(l=>l[0]!=='cape').sort((a,b)=>a[4]-b[4]);
/* le choc d'une pièce posée court dans celles qui sont déjà en place */
const chocs=(t,sauf)=>{let y=0;for(const[n,,,,st,d]of SEG){const u=t-st-d;if(n===sauf||u<0||u>.5||!LOURD[n])continue;y+=LOURD[n]*.42*Math.exp(-u*9)*Math.sin(u*34)}return y};
function poseP([n,,E0,T,st,d,lift],i,t){const sol=NV.auSol(n),E=NV.epave(n,E0),a=n[0]==='r'&&n[2]>='0';let R=E;
  if(REP[n]){const r=REP[n];R={x:r[0],y:r[1],r:r[2],sx:r[3]*(E.sx<0?-1:1),sy:r[3]}}
  const f=sg(t,BU,.62+.02*(i%5)),h=REP[n]?44+44*hz(i,3):0;let q=mix(E,R,f);q.y-=h*4*f*(1-f);q.r+=(f>0&&f<1&&REP[n]?Math.sin(f*Math.PI)*(i%2?.5:-.45):0);
  {const u=t-BU-.62-.02*(i%5);if(u>0&&u<.3&&REP[n])q.y-=7*Math.sin(u/.3*Math.PI)}
  if(sol){const u=t-BU;if(u>0&&u<.35)q.y-=9*Math.sin(u/.35*Math.PI)}
  /* tirée d'abord sur place, levée, portée au-dessus, puis abattue */
  const tir=sg(t,st-.16,.16);if(tir>0&&t<st+d){q.x+=Math.sin(t*63+i)*1.6*tir*(1-sg(t,st,.2));q.r+=.04*tir*(1-sg(t,st,.3))}
  const u=sg(t,st,d*.84),k=ez(u),v=sg(t,st+d*.84,d*.16),H_=a?6:18;
  if(u>0){const x0=q.x,y0=q.y;q=mix(q,T,k);q.y-=Math.sin(Math.PI*Math.min(1,u))*lift*.7+H_*k*(1-v*v);q.r+=Math.sin(Math.PI*u)*(x0<T.x?.16:-.16)*(1-.4*k)}
  const p=t-st-d;if(p>=0){q.y+=-3.2*Math.exp(-p*9)*Math.abs(Math.sin(p*20))+chocs(t,n);q.r+=.02*Math.exp(-p*7)*Math.sin(p*30)}
  if(u<=0||t<st+d*.84)q.y=Math.min(q.y,sol?Math.max(R.y,-4):-2);
  return abs(q)}
/* ---------- le corps ---------- */
const X_=piste([[3.4,TX-18],[3.62,TX-20],[3.95,TX-26],[4.25,TX-12],[4.8,TX-22],[5.4,TX-30],[5.9,TX+8],[6.4,TX-12],[7.0,TX+10],[7.5,TX-14],[7.9,TX+14],[8.45,TX-6],[9.0,TX+8],[9.45,TX],[9.9,TX]]),
  Y_=piste([[3.4,G-60],[3.62,G-82],[3.9,G-176],[4.12,G-226],[4.4,G-212],[4.9,G-196],[5.5,G-204],[6.0,G-214],[6.6,G-250],[7.1,G-306],[7.6,G-326],[8.3,G-330],[8.9,G-338],[9.2,G-336],[9.62,G-292],[9.9,G-281]]),
  R_=piste([[3.45,.24],[3.62,.42],[3.85,.80],[4.08,1.12],[4.35,.98],[4.6,1],[9.15,1],[9.62,.68],[9.9,.61]]),
  ET=piste([[3.45,.6],[3.72,.72],[4.08,.10],[4.24,-.12],[4.5,.1],[4.72,.16],[5.1,0],[8.9,0],[9.15,-.12],[9.42,.42],[9.8,.05]]),SE=piste([[3.45,.42],[3.7,.44],[4.05,.04],[4.3,.0],[9.1,0],[9.3,.10],[9.45,.34],[9.85,.04]]),
  RO=piste([[3.45,-.1],[3.8,-.16],[4.1,.10],[4.5,-.12],[5.4,-.09],[5.9,.10],[6.4,-.08],[7,.09],[7.5,-.10],[7.9,.10],[8.45,-.08],[9.1,.03],[9.5,0]]),
  GO=piste([[3.9,0],[4.3,0],[4.5,.30],[5.0,.20],[5.35,0]]),GU=piste([[3.5,.25],[4.1,.5],[4.3,.3],[4.5,1.5],[5.0,1.3],[5.4,.7],[8.9,.7],[9.4,.4],[9.9,.62]]);
function corpsB(t){const e=.03,vx=(X_(t+e)-X_(t-e))/(2*e),vy=(Y_(t+e)-Y_(t-e))/(2*e),s=t>4.6&&t<9.1?1:0,tr=pic(t,4.42,.08,.3)*2.4;
  return{t,x:X_(t)+Math.sin(t*59)*tr,y:Y_(t)+4*Math.sin(t*2.1)*s+chocs(t)*.6,r:RB*R_(t),k:R_(t),rot:RO(t),af:.05+.045*Math.sin(t*2.6)*s+.10*pic(t,4.16,.06,.16),et:ET(t)+cl1((Math.abs(vy)-90)/900)*.14,se:SE(t),lean:RO(t)*.5,plie:Math.max(-.4,Math.min(.4,-vx/620)),gon:GO(t),fend:0}}
const defD=B=>{const af=B.af,k=af>0?1-.93*af:1-af*.5;return(X,Y)=>{let h=.14-Y;const s=X<0?-1:1,ax=Math.abs(X);if(h>=0){const v=Math.min(1.35,h);let H_=h*k*(1+B.et);let x=X*(1-.5*B.et*v)*(1-B.se*(.55+.25*v))*(1+af*(.30-.10*v))*(1+B.gon*.42*Math.sin(Math.PI*Math.min(1,v/1.25)));H_*=1+B.gon*.16;x+=B.lean*H_+B.plie*H_*h*.8;return[x,.14-H_]}
   const q=-h;return[X*(1-B.se*.5)*(1+af*.34)+B.plie*-.25*q,.14+q*(1-.62*Math.max(0,af))]}};
const mondeB=(B,X,Y)=>{const p=B.def(X,Y),a=Math.cos(B.rot),b=Math.sin(B.rot);return[B.x+(p[0]*a-p[1]*b)*B.r,B.y+(p[0]*b+p[1]*a)*B.r]};
/* ---------- les bras : [racine, plan, largeur] ; 0 et 1 = appuis, les autres portent ---------- */
const BR=[[-.86,0,.40],[.86,0,.40],[-.50,1,.30],[.52,1,.30],[-.95,0,.27],[.95,0,.27],[-.24,1,.27],[.26,1,.27],[-.62,0,.24],[.64,0,.24]].map(([u,av,w],i)=>({u,av,w,i,s:u<0?-1:1,ph:i*1.9,T:[]}));
/* qui porte quoi : le bras libre depuis le plus longtemps, du côté de la pièce */
for(const l of SEG){const st=l[4],x=(REP[l[0]]?REP[l[0]][0]:NV.epave(l[0],l[2]).x)+l[3].x*.5,s=x<0?-1:1;let b=null,bz=1e9;for(const q of BR.slice(2)){const f=q.T.length?q.T[q.T.length-1]:null,li=f?f[4]+f[5]+.12:0,z=Math.max(0,li-(st-.34))*20+li*.5+(q.s!==s?1.4:0);if(z<bz){bz=z;b=q}}b.T.push(l)}
const HAUT_={t0:-62,t1:-58,t2:-88,tete:-34,cage:-34,harpon:-52,ancre:-40};
const prise=(l,t,P)=>{const q=P[l[0]],h=(HAUT_[l[0]]||-8),r=q.r||0;if(l[0]==='harpon'){const a=27,b=-64;return[q.x+(a*Math.cos(r)-b*Math.sin(r))*q.sx,q.y+(a*Math.sin(r)+b*Math.cos(r))*q.sy]}return[q.x-Math.sin(r)*h,q.y+Math.cos(r)*h]};
/* appuis : sol, puis bords des étages à mesure qu'ils sont posés [t, dx, y] ; entre deux, le bras se lève et se repose */
const APP=[[2.55,-128,G+8],[3.98,-150,G+7],[6.95,-84,G-96],[7.72,-70,G-184],[9.12,-42,G-262]];
const appui=(b,t)=>{const o=b.s>0?.16:0;let i=0;while(i<APP.length-1&&t>=APP[i+1][0]+o)i++;const a=APP[i],n=APP[i+1];let x=TX-b.s*a[1],y=a[2];if(n){const u=ez(sg(t,n[0]+o-.34,.34));x=lp(x,TX-b.s*n[1],u);y=lp(y,n[2],u)-46*Math.sin(Math.PI*u)}return[x,y]};
/* les trois premiers bras, avant la rupture : [départ, chemin de la pointe] */
const TOT=[{b:0,t:1.75,x:piste([[1.75,C0.x],[2.02,C0.x-34],[2.28,C0.x-60],[2.42,C0.x-86],[2.55,TX-128]]),y:piste([[1.75,C0.y],[2.02,C0.y-34],[2.28,C0.y-58],[2.42,C0.y-52],[2.55,G+8]])},
  {b:1,t:2.05,x:piste([[2.05,C0.x],[2.35,C0.x+28],[2.62,C0.x+78],[2.76,C0.x+116],[2.88,TX+128]]),y:piste([[2.05,C0.y],[2.35,C0.y-50],[2.62,C0.y-92],[2.76,C0.y-70],[2.88,G+8]])},
  {b:2,t:2.35,x:piste([[2.35,C0.x],[2.7,C0.x+10],[2.95,C0.x-20],[3.12,TX-66]]),y:piste([[2.35,C0.y],[2.7,C0.y-96],[2.95,C0.y-128],[3.12,G-158]])}];
const TA=[];for(let i=0;i<13;i++)TA.push(new Float32Array(128));
/* un bras : arc de cercle de la racine à la pointe, mou de longueur rho, une onde qui voyage, la pointe qui s'enroule ; la figure est posée exactement sur ses deux bouts */
function arcB(out,x0,y0,x1,y1,rho,sn,t,ph,on,cu){const n=26,c=Math.hypot(x1-x0,y1-y0)||1,B=2*Math.sqrt(6*(1-1/rho))*sn,A=Math.atan2(y1-y0,x1-x0)-B/2;let X=0,Y=0;out[0]=0;out[1]=0;
  for(let i=1;i<n;i++){const u=(i-.5)/(n-1),h=A+B*u+on*Math.sin(u*6.2-t*3.3+ph)*u+(u>.8?-sn*cu*(u-.8)*5:0);X+=Math.cos(h);Y+=Math.sin(h);out[i*2]=X;out[i*2+1]=Y}
  const l=X*X+Y*Y||1,dx=x1-x0,dy=y1-y0,a=(dx*X+dy*Y)/l,b=(dy*X-dx*Y)/l;for(let i=0;i<n;i++){const p=out[i*2],q=out[i*2+1];out[i*2]=x0+p*a-q*b;out[i*2+1]=y0+p*b+q*a}return n}
function brasT(c,av,B,t,P){const ret=1-ez(sg(t,9.28,.5));if(ret<=.02)return;
  for(const b of BR){if(b.av!==av)continue;const e=TOT[b.i],g=e?1:ez(sg(t,BU+.12+b.i*.035,.42));if(g<=0)continue;const r=mondeB(B,b.u,b.av?.16:.2);let x,y,rho=1.2,on=.35,cu=1.4;
    /* repos : il pend, il ondule, jamais sous le sol */
    const rx=r[0]+b.s*(34+16*(b.i%3))+12*Math.sin(t*1.7+b.ph),ry=Math.min(G+2,r[1]+92+12*(b.i%4)+9*Math.sin(t*2.2+b.ph));x=rx;y=ry;rho=1.32;
    if(b.i<2){[x,y]=appui(b,t);rho=1.12+.05*Math.sin(t*2.6+b.ph);on=.10;cu=.9}
    else for(const l of b.T){const st=l[4],d=l[5],p=prise(l,t,P),va=ez(sg(t,st-.42,.3)),lache=ez(sg(t,st+d+.06,.3));if(va<=0)break;x=lp(x,p[0],va);y=lp(y,p[1],va)-26*Math.sin(Math.PI*va);rho=lp(rho,1.09,va);on=lp(on,.09,va);cu=lp(cu,2.6,va);
      if(lache>0){x=lp(x,rx,lache);y=lp(y,ry,lache)-20*Math.sin(Math.PI*lache);rho=lp(rho,1.32,lache);on=lp(on,.35,lache);cu=lp(cu,1.4,lache)}}
    if(b.i===2&&t<BU+.9){const k=1-ez(sg(t,BU+.3,.5));x=lp(x,TX-150,k);y=lp(y,G-60,k)}
    x=lp(r[0],x,g*ret);y=lp(r[1],y,g*ret);const w=b.w*RB*Math.min(1,.5+.5*B.k)*(.45+.55*g)*(.4+.6*ret),n=arcB(TA[b.i],r[0],r[1],x,y,rho,b.i===2||b.i===3?-b.s*-1:b.s*-1,t,b.ph,on,cu);
    NV.tentacule(c,TA[b.i],n,w,Math.max(.8,w*.07),{v:b.s,crocs:b.i<2,pw:.85,racine:.3})}}
/* ---------- avant la rupture ---------- */
const PLAQ=[[2.55,TX-128,G+4],[2.88,TX+128,G+4],[3.12,TX-66,G-150]];
function dehors(c,t){for(const e of TOT){const u=t-e.t;if(u<=0||t>=BU)continue;const te=sg(t,3.14,.34),x=e.x(t),y=e.y(t),s=e.b===1?1:-1,rx=C0.x+s*(e.b===2?-3:10),ry=C0.y+4,w=(e.b===2?14:18)*ez(sg(t,e.t,.4)),rho=lp(1.28,1.05,ez(te))+.02*Math.sin(t*50)*te;
    const n=arcB(TA[10+e.b],rx,ry,x+Math.sin(t*61)*1.2*te,y,rho,e.b===2?1:-s,t,e.b*2,.34*(1-te),1.7*(1-.4*te));NV.tentacule(c,TA[10+e.b],n,w,Math.max(1.2,w*.12),{v:s,crocs:e.b<2,pw:.85,racine:0})}
  /* la gueule du cœur recouvre les racines */if(t>1.75&&t<BU)gl(c,C0.x,C0.y+3,26,'120,244,236',.95*ez(sg(t,1.75,.4)));
  for(const[h,x,y]of PLAQ){const k=(t-h)/.55;if(k>0&&k<1)CFX.poussiere(c,x,y,k,34,h*10|0)}}
/* tôles arrachées, encre et eau : ce que la rupture jette, chaque morceau suit sa courbe et touche le sol */
const TOL=[];for(let i=0;i<26;i++){const a=-2.95+2.75*hz(i,5),v=210+300*hz(i,6);TOL.push({vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,s:4+9*hz(i,7),w:(hz(i,8)-.5)*16,yf:G+6+34*hz(i,9),k:i})}
function toles(c,t){const u=t-BU;if(u<=0||u>3.2)return;const g=880;for(const q of TOL){const y0=C0.y,a=.5*g,b=q.vy,d=y0-q.yf,tf=(-b+Math.sqrt(b*b-4*a*d))/(2*a),v=Math.min(u,tf),r=u-tf,x=C0.x+q.vx*(v+(r>0?Math.min(.25,r)*.3:0)),y=y0+b*v+a*v*v-(r>0&&r<.25?9*Math.sin(r/.25*Math.PI):0),ro=q.w*(v+(r>0?Math.min(.25,r)*.4:0)),al=1-sg(u,2.2,.9);
    c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(ro);const s=q.s;c.scale(1,r>0?.6:.35+.65*Math.abs(Math.cos(q.w*v*.7+q.k)));c.beginPath();c.moveTo(-s,-s*.5);c.lineTo(s*.2,-s*.8);c.lineTo(s,-s*.05);c.lineTo(s*.45,s*.7);c.lineTo(-s*.6,s*.5);c.closePath();c.strokeStyle='#1b0e19';c.lineWidth=1.6;c.lineJoin='round';c.stroke();c.fillStyle=q.k%4?'#6d3a34':'#2f6f74';c.fill();c.beginPath();c.moveTo(-s,-s*.5);c.lineTo(s*.2,-s*.8);c.lineTo(0,0);c.closePath();c.fillStyle=q.k%4?'#cf835a':'#8fe0d2';c.fill();c.restore()}}
function souffle(c,t){const u=(t-BU)/.75;if(u<=0||u>=1)return;const e=1-(1-u)**3;gl(c,C0.x,C0.y-10,120+190*e,'120,240,232',Math.min(1,1.25*(1-u)**1.5));gl(c,C0.x,C0.y-6,60+60*e,'226,255,250',(1-u)**4);
  /* gouttes d'encre et d'eau de cale, en gerbe haute */c.save();for(let i=0;i<46;i++){const a=-Math.PI/2+(hz(i,41)-.5)*2.5,v=170+330*hz(i,42),q=u*.75*1.25,q0=.06+.10*hz(i,44),x=C0.x+Math.cos(a)*v*(q+q0),y=C0.y+Math.sin(a)*v*(q+q0)+420*q*q,s=(1.6+3.4*hz(i,43)**2)*(1-u*.7)*Math.min(1,.4+u*8);if(y>G+30)continue;c.fillStyle=i%3===0?'#0f3b48':i%3===1?'#5fd6cc':'#d9fff2';c.beginPath();c.ellipse(x,y,s*.62,s*1.35,Math.atan2(Math.sin(a)*v+840*q,Math.cos(a)*v)-Math.PI/2,0,TAU);c.fill()}
  c.restore();ring(c,C0.x,G+5,60+330*e,9+26*e,`rgba(214,255,244,${.55*(1-u)})`,5*(1-u)+1)}
/* ---------- la Sans-Fond ---------- */
function monstreP(c,t,P,enCage){const B=corpsB(t);B.def=defD(B);const o=t<4.05?.15+.85*ez(sg(t,3.85,.25)):1,cl0=pic(t,4.2,.05,.12);let vx=-.72,vy=.35,w=.001,sx=0,sy=0;for(const l of SEG){const st=l[4],a=ez(sg(t,st-.3,.3))*(1-ez(sg(t,st+l[5],.2)));if(a>0){const q=P[l[0]];sx+=a*Math.max(-1,Math.min(1,(q.x-B.x)/170));sy+=a*Math.max(-.6,Math.min(1,(q.y-B.y)/170));w+=a}}
  const f=ez(cl1(w))*(t<9?1:0);vx=lp(vx,sx/w,f*.85);vy=lp(vy,sy/w,f*.85);const y=[0,1,2,3].map(i=>Math.max(0,(o*(1-.8*cl0)+.18*pic(t,4.45,.1,.4))*(1-(((t+i*.05)%2.9)<.12?.9:0))));
  const J=(X,Y)=>{const a=B.def(X,Y),b=B.def(X+.3,Y),d=B.def(X-.3,Y),h=B.def(X,Y-.3),g=B.def(X,Y+.3);return[(b[0]-d[0])/.6,(b[1]-d[1])/.6,(g[0]-h[0])/.6,(g[1]-h[1])/.6,a[0],a[1]]},m=J(0,-.34);m[0]=Math.min(m[0],1.35);const gy=-.34*RB,fa=[m[0],m[1],m[2],Math.max(.12,m[3]),m[4]*RB-m[2]*gy,m[5]*RB-Math.max(.12,m[3])*gy];
  c.save();c.translate(B.x,B.y);c.scale(B.k,B.k);NV.corps(c,0,0,RB,t+20,1,GU(t),{rot:B.rot,def:B.def,bras:enCage?()=>{}:(c,av)=>{c.save();c.rotate(-B.rot);c.scale(1/B.k,1/B.k);c.translate(-B.x,-B.y);brasT(c,av,B,t,P);c.restore()},yeux:y,vise:[vx,vy],face:fa,lum:1,ys:Math.max(.3,Math.min(1,Math.abs(m[3])*1.15))});c.restore()}
function piecesP(c,P,t){const dans=t>9.62;for(const[n,cal]of LISTE){const q=P[n];if(!q||n==='cape')continue;if(n==='cage'){mettre(c,PC.cageFond,q);if(dans){c.save();c.translate(q.x,q.y);c.rotate(q.r);c.beginPath();c.rect(-41*q.sx,-44*q.sy,82*q.sx,82*q.sy);c.clip();c.rotate(-q.r);c.translate(-q.x,-q.y);monstreP(c,t,P,true);c.restore()}mettre(c,PC.cageFace,q);continue}mettre(c,PC[cal],q)}}
/* ---------- la scène ---------- */
const AL=10.1,DA_=.95;
MP.entree=(c,t,rt_)=>{let sh=t>1.75&&t<BU?1+3*ez(sg(t,3.1,.4)):0;for(const p of PLAQ)sh=Math.max(sh,5*pic(t,p[0],.01,.13));sh=Math.max(sh,15*pic(t,BU,.01,.26),7*pic(t,4.0,.01,.14),4*pic(t,4.45,.1,.4));for(const l of SEG)if(LOURD[l[0]])sh=Math.max(sh,LOURD[l[0]]*.75*pic(t,l[4]+l[5],.01,.12));if(sh<.4)sh=0;
  c.fillStyle='rgba(1,8,12,.6)';c.beginPath();c.ellipse(TX,G+6,210,11,0,0,TAU);c.fill();
  const P={};LISTE.forEach((l,i)=>{if(l[0]!=='cape')P[l[0]]=poseP(l,i,t)});
  /* la cape de l'Ancien : soulevée par le souffle, elle retombe à gauche, comme dans le jeu */
  {const E=NV.epave('cape',P_.cape[2]),k=sg(t,BU,1.3);if(t>=BU){c.save();c.filter=`brightness(${lp(1,.62,k)})`;mettre(c,PC.cape,abs({...E,x:lp(E.x,-228,k)+Math.sin(k*TAU*1.5)*18*(1-k),y:lp(E.y,-14,k*k*.4+k*.6)-46*Math.sin(Math.PI*k)*(1-k),r:lp(E.r||0,1.48,ez(k)),sx:lp(E.sx,E.sx*.68,k),sy:lp(E.sy,E.sy*.55,k)}));c.restore()}}
  chaines(c,ez(sg(t,8.9,1.1)),sg(t,8.9,.4));
  if(t<BU){NV.dessineEpave(c,t);if(t>1.6)gl(c,C0.x,C0.y,60+90*sg(t,1.6,1.9),'111,240,255',.25+.45*sg(t,1.6,1.9));dehors(c,t)}
  else if(t<AL+DA_){const k=sg(t,AL,DA_),y=lp(G-440,G+40,ez(k));if(k>0){c.save();c.beginPath();c.rect(TX-420,y,900,900);c.clip()}piecesP(c,P,t);if(t<=9.62)monstreP(c,t,P,false);if(k>0){c.restore();
      c.save();c.beginPath();c.rect(TX-420,-400,900,y+400);c.clip();NV.montee(c,t,(c,t,s,l)=>{s.cast=l;sceneTour(c,t,s)});c.restore();
      /* la lumière descend : une bande douce, collée à la largeur de la tour */
      const w=lp(46,150,cl1((y-(G-400))/400)),a=Math.sin(Math.PI*Math.min(1,k*1.02));c.save();c.translate(TX,y);c.scale(1,.24);gl(c,0,0,w*1.7,'150,248,238',.9*a);c.restore();for(let i=0;i<14;i++){const v=(t*2.3+hz(i,51))%1;c.fillStyle=`rgba(214,255,244,${a*(1-v)})`;c.beginPath();c.arc(TX+(hz(i,52)*2-1)*w,y-6-34*v*hz(i,53)+10*v,1+1.4*hz(i,54),0,TAU);c.fill()}}}
  else NV.montee(c,t,(c,t,s,l)=>{s.cast=l;sceneTour(c,t,s)});
  toles(c,t);souffle(c,t);
  /* poussière et écailles de rouille quand une pièce se pose */
  SEG.forEach(([n,,,T,st,d],i)=>{const k=(t-st-d)/.6;if(k<=0||k>=1)return;const q=P[n],L_=LOURD[n]||2;if(T.y>-40)CFX.poussiere(c,q.x,G+2,k,30+4*L_,i);c.save();for(let j=0;j<4+L_*.7;j++){const s=hz(j,i+60)*2-1,v=k*.6,x=q.x+s*(26+60*v),y=q.y+8*hz(j,i+61)-70*v*hz(j,i+62)+330*v*v;c.globalAlpha=1-k;c.fillStyle=j%3?'#c47046':'#ffcf96';c.beginPath();c.ellipse(x,y,1.1+1.3*hz(j,i+63),.8+hz(j,i+64),s,0,TAU);c.fill()}c.restore()});
  /* la lanterne prend : lueur, sans étoile */
  const ig=sg(t,AL-.05,.25);if(ig>0)gl(c,TX,G-284,120+130*pic(t,AL,.12,.4),'140,244,248',.40+.22*pic(t,AL,.1,.4));
  const s=sg(t,11.7,1.4);if(s>0&&s<1)NV.cone(c,NV.bouche0||[TX-142,G-273],lp(940,-60,s),9,52,1,t,G+4);
  if(t>=BU)CFX.eclair(c,.35*(1-sg(t,BU,.5)));CFX.air(c,t);return sh};
/* ---------- caméra (repère du jeu) et Veilleur ---------- */
const CZ=piste([[0,1.72],[.8,1.6],[1.9,1.42],[3.2,1.72],[3.48,1.8],[3.7,1.34],[4.3,1.22],[5.2,1.15],[7.0,1.09],[8.6,1.1],[9.65,1.62],[10.15,1.66],[10.95,1.12],[11.6,1],[13.8,1]]),
  CX=piste([[0,250],[.8,330],[1.9,650],[3.2,716],[3.48,722],[3.7,625],[4.3,590],[5.2,552],[7.0,530],[8.6,560],[9.65,742],[10.15,746],[10.95,560],[11.6,480],[13.8,480]]),
  CY=piste([[0,392],[.8,385],[1.9,360],[3.2,376],[3.48,378],[3.7,318],[4.3,262],[5.2,292],[7.0,284],[8.6,262],[9.65,190],[10.15,186],[10.95,262],[11.6,270],[13.8,270]]);
MP.cam=t=>{const z=CZ(t),hw=480/z,hh=270/z;return{z,x:Math.max(hw,Math.min(960-hw,CX(t))),y:Math.max(hh,Math.min(540-hh,CY(t)))}};
const VX=piste([[-.2,-96],[1.35,34],[2.52,34],[2.72,26],[3.5,24],[3.78,-26],[4.4,-26],[4.75,-34],[5.6,-34],[6.6,-10],[7.8,-10],[10.4,0],[13.8,0]]),
  VA=piste([[1.2,-1.42],[1.9,-1.62],[2.5,-1.66],[2.68,-1.30],[3.4,-1.36],[3.6,-.98],[4.3,-1.02],[4.55,-.92],[5.2,-1.0],[6.2,-1.42],[8.8,-1.46],[10.1,-1.5],[10.4,-1.2],[11.3,-1.42]]),VL=piste([[1.2,0],[1.9,.06],[2.5,.07],[2.68,-.07],[3.4,-.02],[3.58,-.20],[4.0,-.10],[4.55,-.17],[5.2,-.10],[6.2,-.02],[8.8,-.05],[10.2,-.07],[10.45,-.12],[11.3,0]]);
MP.heros=t=>{S.heroDX=VX(t);const v=(VX(t+.02)-VX(t-.02))/.04;S.heroVit=t<1.4&&Math.abs(v)>8?v:0;S.heroPose=S.heroVit||t>11.35?null:{staffA:VA(t),lean:VL(t)};
  const e=(a,f)=>{const u=t-a;return u>0&&u<1.7?f*Math.exp(-2.1*u):0},b=e(BU+.04,1),r=e(4.5,.9),i=e(9.2,.45)+e(6.8,.3)+e(AL+.05,.5),m=b+r+i,haut=ez(sg(t,3.9,.5))*(1-ez(sg(t,11.0,.4)));
  S.heroAnim=S.heroVit||t>11.35?null:{cape:.5*m+.08*Math.sin(t*17)*m,capeUp:.28*m,vent:1.2+3*m,lampe:.3*Math.cos(t*9)*m,tete:-.13*haut-.05*ez(sg(t,1.3,.4))*(1-ez(sg(t,2.5,.2)))}};
MP.gestes=[[0,1.4,'Il approche de l’épave'],[1.75,3.1,'Trois bras sortent du cœur'],[3.1,3.5,'Ils tirent'],[3.5,4.4,'L’épave cède, elle s’arrache'],[4.4,4.9,'Elle hurle'],[4.9,6.8,'Le socle : elle prend, porte, abat'],[6.8,9.2,'Elle grimpe avec la tour'],[9.2,10.1,'Elle rentre dans la cage'],[10.1,11.4,'La lumière descend la tour'],[11.7,13.1,'Premier faisceau, le dôme',1]];
}
