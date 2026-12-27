/* ================= Sa hallebarde =================
   Choisie par Kevin le 26 décembre 2026 (une épée et une masse avaient été dessinées : trop proches de L'Argenté désenchaîné, C5). Repère : (0,0) est au centre de la main, x va vers le talon.
   La lanterne ne le quitte pas : elle pend à l'anneau de sa ceinture et bat comme avant. */
const ARM=(()=>{const {T,piece,cale,pose,ligne,galon,poly,cl,lp}=K6,{sm,w,ecran,sol,EST,courbe}=MA,PI2=PI/2;
const Q=[];
/* le signe de l'ordre, debout quand l'arme est dressée */const signe=(c,x,y,s,v,a)=>{c.save();c.translate(x,y);c.rotate(a==null?PI2:a);K7.embleme(c,0,0,s,v);c.restore()};
/* poignée : cuir de la nuit, fil d'or serré */
const cuir=(c,a,b,r)=>{piece(c,`M${a} ${-r}Q${(a+b)/2} ${-r*1.18} ${b} ${-r}L${b} ${r}Q${(a+b)/2} ${r*1.18} ${a} ${r}Z`,.42,{r:'nuit',w:1.6,n:4,t:.4});for(let x=a+3;x<b-1;x+=4.4){ligne(c,[[x-1.4,-r],[x+.4,0],[x+1.6,r]],T('or7',.2),1.7);ligne(c,[[x-1.6,-r],[x,-.4]],T('or7',.74),.9)}};
const hampe=(c,a,b,r)=>{piece(c,`M${a} ${-r}L${b} ${-r}L${b} ${r}L${a} ${r}Z`,.4,{r:'brun',w:1.5,n:4,t:.5});ligne(c,[[a+1,-r*.45],[b-1,-r*.45]],T('brun',.78,.55),1);for(let x=a+9;x<b-6;x+=17){ligne(c,[[x,-r*.1],[x+8,r*.15]],T('brun',.1,.6),.8)}};
const virole=(c,x,l,r,v)=>{piece(c,`M${x} ${-r}L${x+l} ${-r}L${x+l} ${r}L${x} ${r}Z`,v||.56,{r:'or7',w:1.4,n:4,t:.2});ligne(c,[[x+l/2,-r],[x+l/2,r]],T('or7',.12,.8),.9)};
/* le verre blanc serti : le même signe que sa broche */
const verre=(c,x,y,r)=>{c.fillStyle=T('or7',.08);c.beginPath();c.arc(x+.5,y+.7,r+1.9,0,TAU);c.fill();c.fillStyle=T('or7',.66);c.beginPath();c.arc(x,y,r+1.3,0,TAU);c.fill();c.fillStyle=T('nuit',.44);c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-r*.3,y-r*.35,r*.34,0,TAU);c.fill()};
/* La hallebarde : le fer reprend la flamme de l'ordre, une hache devant, un croc derrière */
function halle(c){hampe(c,-66,112,3.1);cuir(c,-13,13,3.9);virole(c,13,3,4.7,.5);virole(c,-16,3,4.7,.5);virole(c,58,3.4,4.4,.45);piece(c,'M108 -4.6L118 -3.4L124 0L118 3.4L108 4.6Z',.5,{r:'acier7',w:1.4,n:3,t:.3});virole(c,105,4,5,.55);
 for(const m of [-1,1])piece(c,`M-66 ${m*2.4}L-40 ${m*2.6}L-44 ${m*4.6}L-66 ${m*5.4}Z`,m>0?.52:.34,{r:'acier7',w:1.1,n:3,t:.2});
 /* la hache, côté adversaire (+y) */piece(c,'M-56 4L-73 4Q-76 13 -88 24Q-72 33 -57 30Q-46 27 -41 19Q-53 14 -56 4Z',.58,{r:'acier7',w:2.6,n:5,t:.8});poly(c,[[-88,24],[-79,28.6],[-68,31.2],[-57,30],[-47,26],[-41,19],[-49,22.6],[-58,25],[-68,25.4],[-78,23.6]],T('acier7',.92));signe(c,-62,16,.52,.7,-PI2);
 /* le croc */piece(c,'M-58 -4L-71 -4Q-73 -13 -82 -21Q-66 -19 -58 -4Z',.38,{r:'acier7',w:2,n:4,t:.5});
 /* la flamme */piece(c,'M-72 -5L-80 -8.6Q-92 -8 -112 0Q-92 8 -80 8.6L-72 5Z',.6,{r:'acier7',w:1.8,n:4,t:.4});poly(c,[[-74,0],[-112,0],[-92,-6.6],[-80,-8],[-73,-4.6]],T('acier7',.34));poly(c,[[-78,5.6],[-92,6.6],[-112,0],[-92,4]],T('acier7',.95));ligne(c,[[-75,0],[-106,0]],T('acier7',.14,.8),1);
 piece(c,'M-54 -6L-76 -6L-76 6L-54 6Z',.54,{r:'or7',w:1.6,n:4,t:.3});verre(c,-65,0,3.2)}
function init(){Q[2]=cale(250,66,118,28,halle,2.8)}
/* ---------- la prise ---------- L : de la main au sol ; f : ce qui est planté dans la marche, avant qu'il l'en tire ; th : son penchant ; pc +1 : le pouce regarde la pointe */
const D=[{L:128,f:12,th:.08,pc:1},{L:121,f:0,th:.05,pc:-1},{L:124,f:5,th:.06,pc:-1}],PRISE=[5.35,6.05],TIRE=[10.35,11];
const F0x=E=>E.x0-63;
let ici=2;
/* où l'arme touche le sol pendant la marche : elle avance avec le pied proche, une fois sur deux pas, et ne glisse jamais */
const cannes={};function canne(E,i){const k0=i+'';if(cannes[k0])return cannes[k0];const d=D[i],P0=[F0x(E),EST[1]-30],K=[[0,0,P0[0],P0[1]]],F=E.F;for(let k=2;k<=E.T.n+1;k+=2){const f=k>E.T.n,a=f?E.arrive-.15:E.quand(k)-.06,b=a+.74,p=MA.pose(F,f?E.arrive+2.2:b+.62);K.push([a,b,p.g.x+p.q.x-(i===2?0:5),p.g.z-13])}return cannes[k0]=K}
function touche(K,t){let x=K[0][2],z=K[0][3],h=sol(x,z),leve=0;for(let i=1;i<K.length;i++){const [a,b,X,Z]=K[i];if(t<=a)break;const x0=K[i-1][2],z0=K[i-1][3];if(t<b){const u=(t-a)/(b-a),e=sm(u);x=lp(x0,X,e);z=lp(z0,Z,e);leve=Sn(PI*u);h=lp(sol(x0,z0),sol(X,Z),sm(w(u,.3,1)))+11*leve;break}x=X;z=Z;h=sol(X,Z)}return{x,z,h,leve}}
/* l'angle de l'arme une fois levée. pi/2 : vers le sol ; pi : vers nous ; 3pi/2 : dressée */
const AN=E=>[[E.T.debout+.55,PI2+.1],[E.T.debout+.95,PI2-.04],[E.T.debout+1.95,4.76],[E.T.pas,4.68],[E.HA+.4,4.66],[E.HA+1.3,4.56],[E.RE-.5,4.56],[E.RE+.3,4.68],[E.AC-.04,4.68],[E.AC+.16,4.98],[E.AC+.62,4.6],[E.AC+.95,4.7],[E.TI-.1,4.6],[E.TI+.5,4.66],[E.arrive+.5,4.66],[E.arrive+1.9,4.4],[E.len,4.42]];
/* l'arme à l'instant t, dans le repère du corps : h la main, an l'angle, ou l'ouverture des doigts, g où est la poignée (avant la prise, elle n'est pas dans la main) */
function etat(E,F,p,t,ent,i){const d=D[i],loc=P=>{const e=ecran(P);return[(e[0]-p.O[0])/p.s,(e[1]-p.O[1])/p.s]},q=p.q,Hq=[q.x+(p.S>.5?p.bx*.4:0),q.y];
 if(!ent&&!F.an){/* au combat : la pose donne l'angle ; talon posé, il ne glisse pas : c'est l'arme qui penche autour de lui quand il bouge */const an_=F.plante&&q.ap>0?lp(q.an,Math.acos(Math.max(-.7,Math.min(.7,(F.plante(q)-p.g.x-q.x)/(d.L-q.gl)))),sm(q.ap)):q.an,u=[Cs(an_),Sn(an_)],y=lp(q.y,-(d.L-q.gl)*u[1]-8*sm(MA.allant(F,t)/50),q.ap),g=[q.x-q.gl*u[0],y-q.gl*u[1]],z=q.gl+q.p2;return{h:[q.x,y],g,an:an_,ou:0,k:1,pc:-1,h2:[g[0]+z*u[0],g[1]+z*u[1]],dm:q.dm,talon:[g[0]+d.L*u[0],g[1]+d.L*u[1]],fer:[g[0]-66*u[0],g[1]-66*u[1]],tip:[g[0]-112*u[0],g[1]-112*u[1]],lame:[g[0]-68*u[0]-28*u[1],g[1]-68*u[1]+28*u[0]]}}
 if(!ent){const A=F.an?F.an(t,i):4.4;return{h:Hq,g:Hq,an:A,ou:0,k:1,pc:i===2?-1:1}}
 const K=canne(E,i),LE=d.L-d.f*(1-sm(w(t,...TIRE))),c=touche(i?K:K.slice(0,1),t),tip=loc([c.x,c.h,c.z]);
 /* appuyée, puis redressée sous son poids */const th=d.th*courbe([[6.3,1],[E.T.leve+.6,1.3],[8.2,1.2],[9.7,.5],[E.T.debout+.5,.2]],t),r=sm(w(t,E.T.debout-.2,E.T.debout+1.1));
 let dx=Hq[0]-tip[0],dy=Hq[1]-tip[1];const n=Math.hypot(dx,dy)||1;let a=lp(th,Math.atan2(dx,-dy),i?r:0);const G=[tip[0]+Sn(a)*LE,tip[1]-Cs(a)*LE];
 let h=G,an=PI2+a;if(!i){const l=sm(w(t,E.T.debout+.5,E.T.debout+1.35));h=[lp(G[0],Hq[0],l),lp(G[1],Hq[1],l)];const A=courbe(AN(E),t),al=al_(E,t);an=lp(PI2+a,A,sm(w(t,E.T.debout+.5,E.T.debout+.95)))+al}
 /* la main quitte le genou, s'ouvre, se referme doigt après doigt */const m=sm(w(t,...PRISE)),g0=1-sm(w(t,4.6,PRISE[0]+.1)),H=[lp(Hq[0]+22*g0,h[0],m)-7*Sn(PI*m),lp(Hq[1]+7*g0,h[1],m)-9*Sn(PI*m)],f=k=>cl(w(t,PRISE[0],PRISE[0]+.4)-w(t,PRISE[1]-.02+k*.07,PRISE[1]+.2+k*.07));
 return{h:H,g:h,an,ou:[f(4),f(0),f(1),f(2),f(3)],k:m,pc:d.pc,bas:t<PRISE[0]+.22?lp(.75,.12,sm(w(t,PRISE[0]-.15,PRISE[0]+.2))):null,fente:d.f?loc([F0x(E),sol(F0x(E),EST[1]-30),EST[1]-30]):null,plante:d.f&&t<TIRE[1]-.02,tip:c,sol:loc([c.x,sol(c.x,c.z),c.z])}}
/* la lame dressée garde un peu de retard sur ses pas : elle pèse */
const al_=(E,t)=>{const g=E.allure(t-.2);return sm(w(t,E.T.pas,E.T.pas+.8))*(.022*g.tw+.03*g.ploie)};
/* le bras qui la tient : le coude, puis le poignet, dans l'axe de l'avant-bras */
function bras(S,e,i){const th=e.pc>0?e.an:e.an+PI,ax=th+PI2,k=.72;let El=K6.coude(S,e.h,33,33,-1),xs=1,W_;for(let n=0;n<3;n++){const b=Math.atan2(El[1]-e.h[1],El[0]-e.h[0]),v=Cs(b-ax);xs=v<0?Math.min(-.3,Math.max(-1,v*2.6)):Math.max(.3,Math.min(1,v*2.6));W_=[e.h[0]+Cs(ax)*20*k*xs,e.h[1]+Sn(ax)*20*k*xs];El=K6.coude(S,W_,33,33,-1)}if(e.bas!=null){El=K6.coude(S,e.h,33,33,-1);const a=Math.atan2(e.h[1]-El[1],e.h[0]-El[0]);W_=[e.h[0]-Cs(a)*10,e.h[1]-Sn(a)*10];El=K6.coude(S,W_,33,33,-1)}return{El,W:W_,ax,xs,k,d:Math.hypot(W_[0]-S[0],W_[1]-S[1])}}
/* plantée, elle disparaît dans la marche : une fente aux bords levés, qui reste quand il l'a tirée */
const fente=(c,e,i)=>{if(e.fente){const [x,y]=e.fente,r=i?6:9;poly(c,[[x-r-3,y+.4],[x-r*.4,y-2.6],[x+r*.5,y-2],[x+r+4,y+.8],[x+r*.4,y+2.6],[x-r*.5,y+2.2]],T('marbre',.06));ligne(c,[[x-r-3,y+.8],[x-r*.5,y+2.6],[x+r*.4,y+3],[x+r+4,y+1.2]],T('marbre',.72),1);ligne(c,[[x+r+3,y+.8],[x+r+9,y-1.4],[x+r+13,y-.6]],T('marbre',.08),1.1);ligne(c,[[x-r-2,y+.4],[x-r-8,y+2]],T('marbre',.08),1.1)}};
const peint=(c,e,i)=>{ if(e.plante){c.save();c.beginPath();c.rect(-400,-500,800,500+e.fente[1]+.6);c.clip();pose(c,Q[i],e.g[0],e.g[1],e.an);c.restore();return}
 if(e.sol&&e.tip.h-sol(e.tip.x,e.tip.z)<12){const l=1-cl((e.tip.h-sol(e.tip.x,e.tip.z))/12);if(e.an<PI2+1){c.fillStyle=`rgba(14,10,34,${.5*l})`;c.beginPath();c.ellipse(e.sol[0]+3,e.sol[1]+1,i===1?22:9,i===1?4.4:2.6,0,0,TAU);c.fill()}}pose(c,Q[i],e.g[0],e.g[1],e.an)};
const main=(c,e,b)=>{if(e.bas!=null){/* posée sur le genou, à plat */const a=Math.atan2(e.h[1]-b.El[1],e.h[0]-b.El[0]);MN.repos(c,b.W[0],b.W[1],a+.25,.72,-1,{v:.64,pl:e.bas});return}c.save();c.translate(e.h[0],e.h[1]);c.rotate(b.ax);c.scale(b.xs,1);MN.hampe(c,0,0,0,b.k,1,{v:.64,m:'peau7',ou:e.ou,hw:4});c.restore()};
/* sa lanterne, à l'anneau de la ceinture : elle balance avec ses hanches */
function balance(F){const n=Math.round(F.len*120),A=[];let a=0,v=0,m1=null,m2=null;for(let i=0;i<=n;i++){const p=MA.pose(F,i/120),x=p.g.x+p.bx;if(m2!=null){const acc=Math.max(-500,Math.min(500,(x-2*m1+m2)*14400));v+=(-34*Sn(a)-acc*.011-2.2*v)/120;a+=v/120}m2=m1;m1=x;A.push(a)}return t=>A[Math.max(0,Math.min(n,Math.round(t*120)))]}
/* l'autre main : elle lâche la chaîne, s'ouvre, se referme sur la hampe sous la première */
const bras2=(S,e,H)=>{/* un bras ne s'allonge pas : trop loin, sa main remonte le manche vers l'autre */const h2=e.h2.slice(),dx=h2[0]-e.h[0],dy=h2[1]-e.h[1],l=Math.hypot(dx,dy)||1;for(let z=l;z>17&&Math.hypot(h2[0]-S[0],h2[1]-S[1])>74;z-=1){h2[0]=e.h[0]+dx/l*(z-1);h2[1]=e.h[1]+dy/l*(z-1)}
 const m=sm(cl(e.dm)),h=[lp(H[0],h2[0],m),lp(H[1],h2[1],m)+9*Sn(PI*m)],q={h,an:e.an,pc:-1,ou:Sn(PI*cl(e.dm*1.05))};return{e:q,...bras(S,q,2)}},main2=(c,b)=>{c.save();c.translate(b.e.h[0],b.e.h[1]);c.rotate(b.ax);c.scale(b.xs,1);MN.hampe(c,0,0,0,.78,1,{v:.68,m:'peau7',ou:b.e.ou,hw:4});c.restore()};
/* la même, dans les mains de son esprit blanc. P.la : où regarde la pointe ; P.gl, P.ap, P.dm, P.p2 : comme pour lui */
const esprit=(P,h,h2,t)=>{const an=P.la-PI+.012*Sn(t*.9),u=[Cs(an),Sn(an)],k=(P.ap||0)*sm(w(u[1],.8,.96)),gl=lp(P.gl||0,124+h2[1]/Math.max(.8,u[1]),k),m=sm(cl(P.dm||0)),z=P.p2==null?34:P.p2,g=[h2[0]-gl*u[0],h2[1]-gl*u[1]],H=[lp(h[0],h2[0]+z*u[0],m),lp(h[1],h2[1]+z*u[1],m)],e={h:h2,g,an,ou:0,k:1,pc:-1},q={h:H,an,pc:-1,ou:Sn(PI*cl((P.dm||0)*1.05))};
 return{h:H,gl,arme:{dm:P.dm||0,bras:S=>bras(S,e,2),bras2:S=>({e:q,...bras(S,q,2)}),main2,main:(c,b)=>main(c,e,b),bal:0,/* plantée par la pointe, elle disparaît dans la dalle */peint:c=>{c.save();c.beginPath();c.rect(-400,-500,800,504);c.clip();pose(c,Q[2],g[0],g[1],an);c.restore()}}}};
return{init,esprit,etat,bras2,main2,bras,fente,peint,main,balance,D,get ici(){return ici}}})();US.ARM=ARM;
