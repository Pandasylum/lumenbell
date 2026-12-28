/* ---------- outils des scènes, communs aux trois phases (planche docs/planches/src-c5-cines) ---------- */
const ajoute=(p,o)=>Object.assign(p,o);
/* cadre, dans les limites du décor */
const cadre=(T,t)=>{let a=T[0],b=T[0];for(let i=0;i<T.length;i++)if(T[i][0]<=t){a=T[i];b=T[Math.min(i+1,T.length-1)]}const u=a===b?0:ez(S01(t,a[0],b[0]-a[0])),k=lp(a[1],b[1],u),m=599.5*(1-1/k);return[k,Math.max(480-m,Math.min(480+m,lp(a[2],b[2],u))),Math.max(270/k,Math.min(540-270/k,lp(a[3],b[3],u)))]};

/* trois largeurs l'une dans l'autre : le bord d'un rayon se perd dans l'air */
const rayons=(c,x,y,A,t,l,a)=>A.forEach((g,i)=>{const r=g+.07*Math.sin(t*.7+i*2.1),L=l*(.72+.28*Math.sin(t*1.3+i*1.7)),g0=c.createRadialGradient(x,y,6,x,y,L);g0.addColorStop(0,'rgba(248,250,252,0)');g0.addColorStop(.1,'rgba(248,250,252,'+a*.36+')');g0.addColorStop(.38,'rgba(226,232,238,'+a*.2+')');g0.addColorStop(1,'rgba(214,221,228,0)');c.fillStyle=g0;for(const q of [1.5,.95,.45]){const w=(.05+.035*(i%3))*q,e=5*q;c.beginPath();c.moveTo(x+Math.cos(r+1.57)*e,y+Math.sin(r+1.57)*e);c.lineTo(x+Math.cos(r-w)*L,y+Math.sin(r-w)*L);c.lineTo(x+Math.cos(r+w)*L,y+Math.sin(r+w)*L);c.lineTo(x-Math.cos(r+1.57)*e,y-Math.sin(r+1.57)*e);c.fill()}});
/* ================= Le spectacle, commun à toutes les scènes =================
   Un temps de film (tf) étire, retient ou presse le plan ; la nuit se perce autour des lanternes ; le géant se découpe sur le jour ; le dernier contre fait mal avant chaque fin.
   Une scène de film = { p plan, r son rendu, len, tf, SEC secousses, gr(T) tremblement, cj(T) contre-jour [ombre, liseré], nuit(T), trous(T,t) lumières [x, y, rayon, force], apres(c,T,t), pres(c,T) tout près de l'objectif, cam }. */
const temps=K=>T=>{for(let i=1;i<K.length;i++)if(T<=K[i][0]){const a=K[i-1],b=K[i];return lp(a[1],b[1],(T-a[0])/(b[0]-a[0]))}const a=K[K.length-2],b=K[K.length-1];return b[1]+(T-b[0])*(b[1]-a[1])/(b[0]-a[0])};
let CJ=null,DANS=0,DERG=null,DERA=null,FILM5=0;
/* le géant passe par ici dès qu'une scène le met à contre-jour */
{const d0=GT.draw;GT.draw=(c,P,t,o)=>{if(FILM5)DERG=[P,t,o];if(!(CJ&&CJ[0]+CJ[1]>.01))return d0(c,P,t,o);DANS=1;const R=contreJour(c,CJ[0],CJ[1],z=>d0(z,P,t,o));DANS=0;return R};GT.nu=d0;
/* où est la lanterne du vieil homme, d'où qu'il soit dessiné */const a0=AV.draw;AV.draw=(c,P,...r)=>{if(FILM5)DERA=[MC(c),AV.geo(P).lant];return ARGCJ?contreJour(c,ARGCJ[0],ARGCJ[1],z=>a0(z,P,...r)):a0(c,P,...r)}}
/* posé sur le lit, il sort de l'ombre du géant peu à peu, sans saut de lumière */let LITCJ=0;{const a0=COUCHE5.pose;COUCHE5.pose=(c,...r)=>LITCJ>.01&&CJ&&!DANS?contreJour(c,CJ[0]*LITCJ,CJ[1]*LITCJ,z=>a0(z,...r)):a0(c,...r)}
const lantA=c=>{if(!DERA)return[-999,-999];const q=new DOMPoint(...DERA[1]).matrixTransform(DERA[0]).matrixTransform(MC(c).inverse());return[q.x,q.y]};

/* la nuit, percée de lumières */
const noirceur=(c,n,H,col)=>{if(n<.01)return;const M=MC(c),z=Math.hypot(M.a,M.b),o=toile(2,c),A=o.canvas;o.fillStyle=col||'#05060d';o.fillRect(0,0,A.width,A.height);o.globalCompositeOperation='destination-out';for(const [x,y,r,k] of H||[]){if(!(r>1)||!(k>0))continue;const q=new DOMPoint(x,y).matrixTransform(M),g=o.createRadialGradient(q.x,q.y,0,q.x,q.y,r*z);g.addColorStop(0,'rgba(0,0,0,'+Math.min(1,k)+')');for(const [e,v] of [[.2,.9],[.4,.66],[.6,.36],[.8,.11]])g.addColorStop(e,'rgba(0,0,0,'+Math.min(1,k)*v+')');g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.fillRect(q.x-r*z,q.y-r*z,2*r*z,2*r*z)}
  c.save();RAW(c);c.globalAlpha=n;c.drawImage(A,0,0);c.restore()};
/* un poids tombe : la cendre du sol part en deux rouleaux */
/* deux plans : la masse roule derrière les corps (dv 0), un filet bas passe devant leurs pieds (dv 1), plus près donc plus bas à l'image */
const ondeCendre=(c,x,y,d,k,seed,dv)=>{if(d<0||d>1.8)return;const bas=[0,7,2,9,4,8];for(let i=0;i<6;i++)for(const s of [-1,1]){const j=(i+(s>0?3:0))%6;if(dv)CD.bouffee(c,x+s*(70+i*104),y+13+bas[j],d-i*.075,86,17*k*(1-i*.09),seed+40+i*2+(s>0?1:0),{dur:.95,n:9,vx:s*120});else CD.bouffee(c,x+s*(46+i*92),y-20+bas[j],d-i*.065,100,64*k*(1-i*.1),seed+i*2+(s>0?1:0),{dur:1.1,n:17,vx:s*110})}};
const pluie=(c,T,L,t0,a,b)=>{for(const [d0,x,z,s] of L){const d=T-t0-d0;if(d>0&&d<.8)roc(c,x,-90+1500*d*d,z,d*2.4+s,s,.0)}};
/* le Veilleur est poussé : il glisse, les pieds dans la cendre */
const pousse=(E,L)=>{const p=E.p,m0=p.mil,dx=T=>{let x=0;for(const [t0,k,d] of L)x-=k*ez(S01(T,t0,d||.4));return x};E.dx=dx;p.sansV=1;p.mil=(c,t,X)=>{if(m0)m0.call(p,c,t,X);const x=dx(E.T);for(const [t0,k] of L)CD.bouffee(c,HX+x+34,HY+5,E.T-t0-.04,30+k*1.6,12+k*.4,61,{dur:.9,n:9,vx:-40});c.save();c.translate(x,0);dessVeilleur(c,t,p,X);c.restore()}};
/* le dernier contre de chaque phase est celui de la planche des sorts, joué tel quel : le plan de l'ultime, de son point faible jusqu'à la pose où la fin commence.
   coup : instant du choc dans le film ; dure : ce qui en est montré ensuite ; dec : ce que cela ajoute, toute la suite de la scène garde sa propre horloge */
const ultimeDe=(E,U,r,coup,dure,dec)=>{E.av={fin:coup+dure,dec:dec||0,joue:(c,T,amb)=>r(c,U,U.ouv.hit+T-coup,amb)};E.p.chocs=[];E.p.beats=[]};
/* les plans d'un même combat se connaissent : ce qui est tombé avant est encore là */
const combat=(...L)=>{const lot={};for(const p of L){p.lot=lot;lot[p.id]=p}return L[L.length-1]};
/* la cendre qu'un corps secoue : des flocons qui se détachent et tombent, jamais un ruban posé sur lui */
let EFFR=0;{const c0=D5.coulee;D5.coulee=(c,x,y,h,t,p,s)=>{if(!EFFR)return c0(c,x,y,h,t,p,s);s=s||1;const G=[],n=Math.round(9*Math.min(3,s)+1);for(let i=0;i<n;i++){const u=(t*(.75+.3*H2(i,71))+H2(i,72)+p*.37)%1,d=u*.95,Y=y-44+14*H2(i,73)+560*d*d;if(Y>y+h)continue;G.push([x+(H2(i,74)-.5)*46+(H2(i,75)-.5)*70*d,Y,(1.3+2.2*H2(i,76))*Math.min(1,s)*(1-u*.45),i+t*5])}CD.grains(c,G,.92,.95)}}
/* un choc en l'air, sur un corps : la poussière part de tous côtés, puis retombe. Aucune base plate */
const nuee=(c,x,y,d,r,seed,dur)=>{const D=dur||1.1,u=d/D;if(u<=0||u>=1)return;const e=1-Math.pow(1-u,3),B=[],G=[];for(let i=0;i<20;i++){const a=TAU*H2(i,seed),R=r*(.1+.75*H2(i,seed+1))*(.25+.75*e),k=(r*.3+7)*(.45+.9*H2(i,seed+2))*Math.sin(PI*Math.min(1,.28+u*.78));if(k>1)B.push([x+Math.cos(a)*R*1.1,y+Math.sin(a)*R*.85-r*.12*e+r*.75*u*u,k,i,Math.cos(a)<0?-1:1])}B.sort((p,q)=>p[1]-q[1]);CD.nuage(c,B,CD.jour(x)+.06,Math.min(.72,(1-u)*1.3));/* sa poudre fine, sans bord */{const X=x,Y=y+r*.5*u*u,q=r*(.7+.9*e),g=c.createRadialGradient(X,Y,0,X,Y,q),m=.34*Math.sin(PI*Math.min(1,.2+.8*u));g.addColorStop(0,'rgba(150,146,152,'+m+')');g.addColorStop(1,'rgba(150,146,152,0)');c.fillStyle=g;c.fillRect(X-q,Y-q,2*q,2*q)}for(let i=0;i<34;i++){const a=TAU*H2(i,seed+5),R=r*(.6+1.2*H2(i,seed+6))*e;G.push([x+Math.cos(a)*R,y+Math.sin(a)*R+r*1.7*u*u,(1.2+2.2*H2(i,seed+7))*(1-u*.6),i+d*8])}CD.grains(c,G,.85,Math.min(1,(1-u)*2))};
/* ce qui est posé au sol passe sous les corps ; ce qui vole passe devant. E.ondes [départ, x, force, graine], E.pous [départ, nombre, graine, trou], E.tas [départ, dessin(c, âge)] */
const plans=E=>{if(E.pl)return;E.pl=1;const p=E.p,s0=p.sol,v0=p.dev,W={};const X0=(o,X)=>W[o[0]]||(E.T<o[0]?0:W[o[0]]=typeof o[1]==='function'?o[1](X):o[1]);
  p.sol=(c,t,X)=>{if(s0)s0.call(p,c,t,X);const T=E.T;POUS.ici=1;for(const [a,n,g,z] of E.pous||[])poussiere(c,T,a,n,g,z);POUS.ici=0;for(const o of E.ondes||[])ondeCendre(c,X0(o,X),HY+5,T-o[0],o[2],o[3],0);for(const [a,f] of E.tas||[])if(T-a>=1.15)f(c,T-a)};
  p.dev=(c,t,X)=>{const T=E.T;EFFR=1;v0.call(p,c,t,X);EFFR=0;for(const [a,f] of E.tas||[])if(T>=a&&T-a<1.15)f(c,T-a);for(const o of E.ondes||[])ondeCendre(c,X0(o,X),HY+5,T-o[0],o[2],o[3],1)}};
/* le coup et la suite n'ont pas tout à fait la même pose : la fin du coup s'efface en un quart de seconde, sans saut */
const FONDU=.26,fonduAv=(c,d,f)=>{if(d>=FONDU)return;const o=toile5(9,c);o.setTransform(MC(c));o.save();f(o);o.restore();c.save();RAW(c);c.globalAlpha=1-S01(d,0,FONDU);c.drawImage(o.canvas,0,0);c.restore()};
function rendreFilm(c,E,T,amb){const A=E.av;if(!A)return suiteFilm(c,E,T,amb);if(T<A.fin)return A.joue(c,T,amb);suiteFilm(c,E,T-A.dec,amb);fonduAv(c,T-A.fin,o=>A.joue(o,T,amb))}
function suiteFilm(c,E,T,amb){FILM5=1;plans(E);const vo=E.voute!=null?E.voute:-34;/* d'où tombe la cendre de la voûte ; phase III : 58 */POUS.y=vo;POUS.l=408-vo;POUS.ici=0;E.T=T;const t=E.tf(T),p=E.p,gr=E.gr?E.gr(T):0,[sx,sy]=secoue(T,E.SEC||[]);c.save();const gv=bouge5()?gr:0;c.translate(sx+Math.sin(T*61)*gv,sy+Math.cos(T*73)*gv*.7);if(E.cj){const q=E.cj(T);CJ=q}
  E.r(c,p,t,amb);CJ=null;LITCJ=0;
  if(gr>.1)for(let i=0;i<30;i++){const x=60+i*33+9*H2(i,5),y=HY-14+50*H2(i,6),h=Math.abs(Math.sin(T*(17+6*H2(i,7))+i))*gr*(3+4*H2(i,8));K5.ombre(c,x+1,y+1.4,4.6,1.5,.5*(1-Math.min(.8,h/9)));c.save();c.translate(x,y-h);c.rotate(i+h*.12);caillou5(c,1.7+1.5*H2(i,9),i*3+1,.75,.62);c.restore()}
  if(E.nuit)noirceur(c,E.nuit(T),E.trous(T,t,c));if(E.apres)E.apres(c,T,t,amb);c.restore();
  if(E.pres){const q=E.cam(T+(E.av?E.av.dec:0));c.save();c.translate(q[1],q[2]);const k=Math.pow(q[0],.35)/q[0];c.scale(k,k);c.translate(-480,-270);E.pres(c,T);c.restore()}FILM5=0;POUS.y=70;POUS.l=310;POUS.ici=1}
const T5=T;
