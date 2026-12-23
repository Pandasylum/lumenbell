/* C3 : ce qui se tient entoure d'abord le Veilleur, sur la même orbite que la ronde de feuilles (petit et sombre derrière, grand devant). La garde levée, chaque élément finit son tour, sort par la droite et se range sur la boule :
   rien ne traverse le dôme. Glissé dans D3 (48-p3-fx.js), avant chgBloom ; lu aussi par la boule du chef (c3-tenirs-boule.js). Temps des sorts : T3, inchangés. */
const CER=(()=>{const A={},W3=(u,a,b)=>cl((u-a)/((b-a)||1),0,1),AP=.3,D_=.32,V0=4.6,NB=20,PAS=.011,ENT=.7;   /* ENT : angle d'entrée sur l'orbite, devant lui à droite : le souffle y arrive déjà couché dans le sens du tour */
const orb=(a,R,h)=>{const z=Math.sin(a);return[VX+6+Math.cos(a)*R*(1+.07*z),GYW-h+z*R*AP,z]},prof=z=>1+.42*z;
/* chemin de la tête du souffle, u s après son entrée à droite du Veilleur : elle ferme l'anneau en fe s, puis il tourne d'un pas égal */
const tour=(u,fe)=>V0*u+(TAU-V0*fe)/(1-Math.exp(-5))*(1-Math.exp(-5*u/fe));
const quand=(a,fe)=>{let x=0,y=6;for(let i=0;i<26;i++){const m=(x+y)/2;tour(m,fe)<a?x=m:y=m}return x};
/* o = {key, mat, N, seed, a, b : tenue, f0 : entrée de la tête, fe, fin : dernier élément nourri, src(i) : d'où il part, M, W : rubans d'air, ar, av : leurs couleurs} */
const SET={};
const jeu=o=>{const k=o.key+'|'+S.dk;if(SET[k])return SET[k];const r=rnd(o.seed+5),L=(n,part)=>{const E=[],nr=Math.round(n*part);for(let i=0;i<n;i++){const an=i<nr,lag=an?TAU*((i*.618034)%1):0,tb=an?o.f0+quand(lag,o.fe):lerp(o.f0+o.fe,o.fin,(i-nr+.5)/Math.max(1,n-nr));E.push({i,tb,lag:an?lag:tour(tb-o.f0,o.fe),R:DOME+30+r()*36,h:12+158*((i*.755)%1),q:r(),n:i})}return E};
  return SET[k]={E:L(o.N,.72),V:L(o.M,.6)}};
const boule=(o,st,t)=>{const k=vk(o,st,t),B=vballC(o,t);return{C:B.C,r:RB()*B.sc*(.22+.78*k)}};
/* où est l'élément e à l'instant t : [x, y, z, étape] (0 il arrive, 1 il tourne, 2 il est sur la boule) */
A.place=(o,e,st,t)=>{const ch=st&&st.ch!=null?st.ch:1e9,fr=ch>1e8?ez(W3(t,o.b-.2,o.b+.06)):0,R=e.R*(1-.2*sm(W3(t,o.f0+o.fe,o.b)))*(1-.62*fr),H=lerp(e.h,76,.45*fr),   /* pas tenu : l'anneau se referme sur lui, et c'est là qu'il est touché */
   ang=x=>ENT+tour(x-o.f0,o.fe)-e.lag,E0=()=>orb(ENT,R,e.h);
  const au=()=>{const B=boule(o,st,t),a=e.n*2.39996,q=B.r*.86*Math.sqrt((e.n+.5)/o.N);return[B.C[0]+Math.cos(a)*q,B.C[1]+Math.sin(a)*q]};
  if(t<e.tb){const u=1-(e.tb-t)/D_;if(u<0)return null;const s=o.src(e.i),E=E0(),m=[E[0]+Math.max(30,(s[0]-E[0])*.75),E[1]-(E[1]-s[1])*.16-8],p=bzAt(s,m,E,u);
    const z=E[2]*u*u*u;if(t<=ch)return[p[0],p[1],z,0];const g=au(),k=sm(W3(t,ch,ch+.16))*u*u;return[lerp(p[0],g[0],k),lerp(p[1],g[1],k),.01,0]}
  if(t<=ch)return[...orb(ang(t),R,H),1];
  let tc=e.tb,d=0;if(e.tb<ch){const a0=ang(ch);d=(TAU*9-a0)%TAU;tc=ch+.03+Math.max(.2,o.b-vAct()-ch-.22)*d/TAU;if(t<tc){const v=(t-ch)/(tc-ch);return[...orb(a0+d*v,R,e.h),1]}}
  else if(e.tb>ch+.16){const g=au();return[g[0],g[1],1,2]}
  const k=ez(W3(t,tc,tc+.16)),E=orb(0,R,e.h),g=au();return[lerp(E[0],g[0],k),lerp(E[1],g[1],k)-18*Math.sin(k*Math.PI),lerp(.01,1,k),k<1?1.5:2]};
/* les rubans d'air : larges au milieu, effilés aux bouts ; ils suivent le même chemin, passent derrière lui puis devant */
const rubans=(c,o,st,t,dos)=>{const ok=st&&st.res==='ok',f=st&&st.res&&!ok?t-st.rt:-1,tt=f>=0?st.rt:t;if(ok||f>.3||t<o.f0-D_)return;
  const B=boule(o,st,tt);for(const e of jeu(o).V){const P=[];let sur=0;for(let k=0;k<=NB;k++){const p=A.place(o,e,st,tt-k*PAS*(o.L||1));if(!p||o.nu&&!p[3])break;if(p[3]===2||tt>=(st&&st.ch!=null?st.ch:1e9)&&Math.hypot(p[0]-B.C[0],p[1]-B.C[1])<B.r*.9){if(P.length)break;sur++;continue}if(f>=0){const s=ez(W3(f,0,.2));p[0]=lerp(p[0],HB[0],s*.8);p[1]=lerp(p[1],HB[1],s*.8)}P.push(p)}
    const n=P.length;if(n<4)continue;const W=(o.W||8)*(e.gros||1)*(.7+.6*e.q)*(1-.7*sur/NB),w=P.map((p,k)=>{const a=P[Math.max(0,k-1)],b=P[Math.min(n-1,k+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,s=Math.pow(Math.sin(Math.PI*(k+.35)/(n-.3)),.8)*W*prof(p[2])*.5;return[-(b[1]-a[1])/l*s,(b[0]-a[0])/l*s]});
    let i=0;while(i<n){while(i<n&&(P[i][2]<0)!==!!dos)i++;const a=Math.max(0,i-1);while(i<n&&(P[i][2]<0)===!!dos)i++;const b=Math.min(n-1,i);if(b-a<2)continue;const al=(f>=0?1-W3(f,.12,.3):1)*(e.q>.5?1:.72);
      for(const [q,col]of dos?[[1,o.ar]]:[[1,o.av],[.4,o.fil]]){c.fillStyle=col;c.save();c.globalAlpha*=al;c.beginPath();for(let k=a;k<=b;k++)k>a?c.lineTo(P[k][0]+w[k][0]*q,P[k][1]+w[k][1]*q):c.moveTo(P[k][0]+w[k][0]*q,P[k][1]+w[k][1]*q);for(let k=b;k>=a;k--)c.lineTo(P[k][0]-w[k][0]*q,P[k][1]-w[k][1]*q);c.closePath();c.fill();c.restore()}}}};
/* un sort qui l'entoure, une passe : LEC.dos, derrière lui ; sinon devant */
A.anneau=(c,t,o)=>{const st=vstOf(o.b);if(t<o.f0-D_)return;const J=jeu(o);
  if(LEC.dos){const f=st&&st.res?1-W3(t,st.rt,st.rt+.3):1,k=sm(W3(t,o.f0+.05,o.f0+o.fe))*(st&&st.ch!=null?1-sm(W3(t,st.ch+.2,o.b-vAct())):1)*f*(1-W3(t,o.b,o.b+.2));if(k>0){c.fillStyle='rgba(6,10,14,'+.36*k+')';c.beginPath();c.ellipse(VX+6,GYW+7,DOME+52,(DOME+52)*AP,0,0,TAU);c.fill()}}
  if(LEC.dos)rubans(c,o,st,t,1);
  vortex(c,t,o.key,Object.assign({nat:()=>null,birth:i=>J.E[i].tb-D_,cer(i,x,V,s){const e=J.E[i],p=A.place(o,e,s,x);if(!p)return null;const z=p[3]===2?0:p[2],a=x*(5+e.q*4)+i*1.7;return[p[0],p[1],p[3]===2?e.n*5.8:a,V.sz[i]*1.45*(p[3]===2?.9:prof(z))*Math.min(1,p[3]?1:.35+W3(x,e.tb-D_,e.tb)),1,p[3]===2?1:p[3]===0||p[3]===1.5?.01:p[2]]}},o));
  if(!LEC.dos)rubans(c,o,st,t,0)};
A.dos=f=>{if(!window.__AP)return;LEC.dos=1;f();LEC.dos=0};
/* le brame (et le même souffle au début de la rage 1 et du dernier assaut du cerf) : il sort de la gueule, s'enroule autour du Veilleur et ne cesse pas ; tenu, il part droit dans la boule */
const SOUF=LEC.souffle,G=()=>CTN.gueule||MOUTH;
LEC.souffle=(c,lt,Q,from)=>{if(!window.__AP)return SOUF(c,lt,Q,from);const g=G();
  A.anneau(c,lt,{key:'souf'+from+Q.big,mat:'gust',N:92,seed:16,a:from-.05,b:Q.big,f0:from-.34,fe:.46,fin:Q.big-vAct()-.12,src:i=>[g[0]+((i*.37)%1-.5)*14,g[1]+((i*.61)%1-.5)*18],M:22,W:17,ar:'rgba(112,130,122,.3)',av:'rgba(216,226,206,.27)',fil:'rgba(240,246,228,.3)'})};
/* rage 2 du cerf : les fleurs de sa ramure s'envolent et tournent autour du Veilleur */
A.petales=(c,lt,[a,b])=>{const F=BN.BM.list;A.anneau(c,lt,{key:'petales',mat:'petal',N:96,seed:31,a:a-.05,b,f0:a-.38,fe:.52,fin:b-vAct()-.12,src:i=>F.length?[F[(i*5)%F.length].x,F[(i*5)%F.length].y]:[530+((i*.37)%1-.5)*80,170+((i*.61)%1-.5)*60],M:12,W:9,nu:1,ar:'rgba(120,108,124,.35)',av:'rgba(236,212,220,.3)',fil:'rgba(255,244,244,.3)'})};
/* dernier assaut de la souche. Premier tenir : les deux racines qui se referment donnent leur écorce à la boule, de la pointe au pied, et rentrent sous terre ; second : le bras fauche, terre, écorce et feuilles se lèvent et tournent */
const griffe=(s,v)=>bzAt([VX+s*100,GYW+10],[VX+s*150,GYW-120],[VX+s*34,GYW-150],v);
A.etau=(c,lt,T,b)=>{const st=vstOf(b),raté=st&&st.res&&st.res!=='ok',tx=raté?Math.min(lt,st.rt):lt,pris=st&&st.ch!=null?ez(W3(tx,st.ch+.04,b-vAct()-.06)):0,rentre=raté?ez(W3(lt,Math.max(b,st.rt)+.2,Math.max(b,st.rt)+.6)):0,u=ez(pg(lt,1.6,2.4))*(1-pris)*(1-rentre);
  if(u>.01)etau(c,u,pris?0:pg(lt,b-.6,b)*.6+3.4*ez(W3(lt,b-.16,b+.05)),T)};   /* pas tenu : elles se referment d'un coup sur lui, puis rentrent */
A.serres=(c,lt,[a,b])=>vortex(c,lt,'serres'+b,{mat:'bark',N:44,seed:29,a,b,nat:()=>null,soft:1,cer(i,t,V,st){if(!st||st.ch==null||t<st.ch)return null;const s=i%2?1:-1,v=.12+.86*((i*.618)%1),T=Math.max(.2,b-vAct()-st.ch-.34),tl=st.ch+.03+T*(1-v),u=W3(t,tl,tl+.3);if(u<=0)return null;
  const P=griffe(s,v),B=vballC({b},t),kk=RB()*B.sc*(.22+.78*vk({a,b},st,t)),an=i*2.39996,q=kk*.86*Math.sqrt((i+.5)/44),g=[B.C[0]+Math.cos(an)*q,B.C[1]+Math.sin(an)*q],k=sm(u),p1=Math.atan2(P[1]-GYW,P[0]-VX),p2=Math.atan2(g[1]-GYW,g[0]-VX),r1=Math.hypot(P[0]-VX,P[1]-GYW),r2=Math.hypot(g[0]-VX,g[1]-GYW),f=lerp(p1<-Math.PI/2*0-3.3?p1+TAU:p1,p2,k),r=lerp(r1,r2,k)+34*Math.sin(k*Math.PI);
  return u>=1?[g[0],g[1],an*2,V.sz[i]*1.3,1,1]:[VX+Math.cos(f)*r,GYW+Math.sin(f)*r,t*7+i,V.sz[i]*1.45*Math.min(1,.4+u*3),1,1]}});
A.debris=(c,lt,[a,b],B)=>A.anneau(c,lt,{key:'debris',mat:'bark',N:92,seed:41,a:a-.05,b,f0:a-.36,fe:.5,fin:b-vAct()-.12,src:i=>[B[0]+((i*.37)%1-.5)*90,GYW+6-((i*.61)%1)*20],M:14,W:14,nu:1,ar:'rgba(84,80,60,.4)',av:'rgba(176,166,126,.3)',fil:'rgba(232,224,184,.25)'});
/* son bras : il part en arrière, fauche le sol vers le Veilleur juste avant, puis reste levé et tourne avec le sort ; il retombe au contact */
A.bras=(L,lt,[a,b])=>{const mx=(p,q,k)=>[lerp(p[0],q[0],k),lerp(p[1],q[1],k)],av=ez(W3(lt,a-.66,a-.48))*(1-W3(lt,a-.48,a-.44)),fa=ez(W3(lt,a-.48,a-.3)),le=sm(W3(lt,a-.26,a+.08)),re=sm(W3(lt,b-.02,b+.5)),w=(lt-a)*6.2;let f=mx(L.fi,[-210,-120],av),e=mx(L.el,[-190,-170],av);if(fa>0){f=mx([-210,-120],[-330,-16],fa);e=mx([-190,-170],[-250,-120],fa)}
  if(le>0){f=mx(f,[-282+34*Math.cos(w),-196+30*Math.sin(w)],le);e=mx(e,[-226,-206],le)}if(re>0){f=mx(f,L.fi,re);e=mx(e,L.el,re)}if(lt<a-.66)return;L.fi=f;L.el=e;L.dir=le>.5&&re<.5?[-.6,-1]:fa>0&&re<.5?[-1,.3]:[-.3,1];L.open=le>0&&re<1?1:fa>0?.6:L.open};
A.main=L=>[STX+L.fi[0]-20,STY+L.fi[1]];
/* la charge du cerf : il recule plus loin, et ce sont ses bois qui touchent le bord du dôme, au choc, jamais avant ; il est repoussé d'autant */
A.recul=150;
/* la boule du chef (phase II) prête sa tenue et son heure à l'anneau */
A.pour=(st,f)=>{const x=VXS;VXS=[st];f();VXS=x};A.vb=vballC;A.vk=vk;A.bord=(...a)=>SN.bord(...a);A.tour=tour;A.orb=orb;A.prof=prof;A.D=D_;A.ENT=ENT;A.ball=()=>BALL;
return window.__CER=A})();
