/* ===== L'esprit de lumière : la signature des grands contres (planche seule ; rien dans le jeu avant validation) =====
   Le Veilleur se dresse derrière lui-même, aussi haut que le boss, en lumière. Son bâton devient une arme, une par boss, et il frappe avec lui.
   Aux ultimes, l'esprit entier. Aux rages, son bras seul avec l'arme, plus petit, un seul coup (E.bras) : ça monte jusqu'à l'ultime (Kevin, 24 déc.).
   Une scène donne : K taille, sol, cles [t, main x, main y, angle du bâton, buste, cape, vent, x au sol], ne et part [début, fin], L longueur du bâton, arme(c, u) peinte dans le repère du bout
   (x le long du bâton, y du côté où il frappe, même unité que lui). Tout est fonction de u. */
const ESP={};
{const {TAU,W,H,cl,sm,eo,w,lp,HZ}=LB.grands,PI=Math.PI,OR=['#8e4714','#d98a26','#ffc850','#ffe9a8','#fffbe6'];ESP.OR=OR;
let T1=null,T2=null;const D=()=>LB.dpr||4/3;
/* clés lissées ; 7e valeur d'une clé après x : 1 = elle arrive sec (coup) */
ESP.geste=(E,u)=>{const P=E.cles;let i=0;while(i<P.length-2&&u>=P[i+1][0])i++;const A=P[i],B=P[i+1],q=w(u,A[0],B[0]),e=B[8]?q*q*q:sm(q);return{hx:lp(A[1],B[1],e),hy:lp(A[2],B[2],e),sa:lp(A[3],B[3],e),le:lp(A[4],B[4],e),ca:lp(A[5],B[5],e),ve:lp(A[6],B[6],e),x:lp(A[7],B[7],e)}};
/* le bout du bâton et son angle à l'écran */
ESP.bout=(E,u,r)=>{const g=ESP.geste(E,u),L=(E.L||76)+(r||0),q=Math.cos(g.sa),a=g.sa+(q>0||Math.sin(g.sa)<0?.35*q:-.1*q)*(E.cour==null?1:E.cour);return[g.x+E.K*(g.hx+Math.cos(a)*L),E.sol+E.K*(g.hy+Math.sin(a)*L),a]};
ESP.main=(E,u)=>{const g=ESP.geste(E,u);return[g.x+E.K*g.hx,E.sol+E.K*g.hy]};
ESP.vie=(E,u)=>eo(w(u,...E.ne))*(1-sm(w(u,...E.part)));
/* son corps : le vrai dessin du Veilleur, teint en or, qui monte du sol puis se défait en poudre */
ESP.corps=(c,u,E)=>{const f=eo(w(u,...E.ne)),z=w(u,...E.part);if(f<=0||z>=1)return;const d=D(),HB=H+320,g=ESP.geste(E,u),x=g.x;
  if(!E.bras){const k=f*(1-z),G=c.createRadialGradient(0,0,4,0,0,220);G.addColorStop(0,'rgba(255,214,120,'+.6*k+')');G.addColorStop(1,'rgba(255,170,70,0)');c.save();c.translate(x+10,E.sol+4);c.scale(1,.16);c.fillStyle=G;c.fillRect(-230,-230,460,460);c.restore()}
  if(!T1)[T1,T2]=[0,1].map(()=>{const e=document.createElement('canvas');e.width=(W+240)*d;e.height=HB*d;return e});
  const t=T1.getContext('2d'),m=T2.getContext('2d');t.setTransform(d,0,0,d,120*d,240*d);t.globalAlpha=1;t.globalCompositeOperation='source-over';t.clearRect(-120,-240,W+240,HB);
  t.save();t.translate(x,E.sol);t.scale(E.K*(E.mir||1),E.K);LB.drawWatcher(t,0,0,'idle',u,{id:'esprit',sy:1,glow:0,lit:true,breath:false,hand:[g.hx,g.hy],sa:g.sa,L:E.L||76,anim:{lean:g.le,cape:g.ca,capeUp:E.capeUp||0,vent:g.ve}});t.restore();
  m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='copy';m.drawImage(T1,0,0);
  let G;const pl=(op,col)=>{t.globalCompositeOperation=op;t.fillStyle=col;t.fillRect(-120,-240,W+240,HB)};pl('color','#ffb52e');pl('screen','#a8641a');
  G=t.createLinearGradient(0,30,0,E.sol);G.addColorStop(0,'rgba(255,240,190,.42)');G.addColorStop(.45,'rgba(255,206,110,.2)');G.addColorStop(1,'rgba(240,140,40,.3)');pl('source-over',G);
  t.globalCompositeOperation='destination-in';t.drawImage(T2,-120,-240,W+240,HB);
  if(E.bras){const h=[x+E.K*g.hx,E.sol+E.K*g.hy],b=ESP.bout(E,u),ta=[2*h[0]-b[0],2*h[1]-b[1]];m.setTransform(d,0,0,d,120*d,240*d);m.globalCompositeOperation='source-over';m.clearRect(-120,-240,W+240,HB);
    /* l'avant-bras et la main, sans la tête ni la cape : fondu vers l'épaule */{const e=[x+E.K*(4+g.le*60),E.sol-E.K*92],q=[lp(h[0],e[0],1.05),lp(h[1],e[1],1.05)];G=m.createLinearGradient(h[0],h[1],q[0],q[1]);G.addColorStop(0,'rgba(0,0,0,.42)');G.addColorStop(.5,'rgba(0,0,0,.36)');G.addColorStop(1,'rgba(0,0,0,0)');m.lineCap='round';m.strokeStyle=G;for(const l of[34,30,26,22,18,14]){m.lineWidth=l*E.K*(E.br||1);m.beginPath();m.moveTo(h[0]+(h[0]-q[0])*.12,h[1]+(h[1]-q[1])*.12);m.lineTo(q[0],q[1]);m.stroke()}}
    m.lineCap='round';m.strokeStyle='rgba(0,0,0,.3)';for(const l of[34,27,21,15,10]){m.lineWidth=l*E.K*.9;m.beginPath();m.moveTo(lp(h[0],ta[0],.7),lp(h[1],ta[1],.7));m.lineTo(b[0],b[1]);m.stroke()}
    t.globalCompositeOperation='destination-in';t.drawImage(T2,-120,-240,W+240,HB)}
  const top=lp(E.sol+30,-250,f);G=t.createLinearGradient(0,top-60,0,top+20);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'#000');pl('destination-in',G);if(!E.bras)G=t.createLinearGradient(0,E.sol-70,0,E.sol+6);if(!E.bras){G.addColorStop(0,'#000');G.addColorStop(1,'rgba(0,0,0,.25)');pl('destination-in',G)}
  const P=(a,b)=>c.drawImage(T1,a-120,b-240,W+240,HB);c.save();const A=c.globalAlpha;c.globalCompositeOperation='lighter';c.globalAlpha=A*.16*(1-z);for(const[p,q]of[[-5,0],[5,0],[0,-5],[0,5]])P(p,q);c.restore();c.save();c.globalAlpha*=.94*(1-sm(z));P(0,0);c.restore();
  for(let i=0;i<84;i++){const t0=i<42?E.ne[0]+(E.ne[1]-E.ne[0])*HZ(i,1):E.part[0]+(E.part[1]-E.part[0])*HZ(i,1),v=u-t0;if(v<0||v>1)continue;const X=x+(HZ(i,2)-.45)*220+Math.sin(v*6+i)*8,Z=(i<42?E.sol-240*HZ(i,6):E.sol-350*(1-HZ(i,3)))-(120+190*HZ(i,4))*v,q=(2+3.6*HZ(i,5))*(1-v);c.fillStyle=i%3?'#ffcf6e':'#fff6d6';c.beginPath();c.moveTo(X,Z-q*1.7);c.lineTo(X+q*.8,Z);c.lineTo(X,Z+q*1.7);c.lineTo(X-q*.8,Z);c.fill()}};
/* une pièce d'or : halo, corps en dégradé, facette claire, arête vive. P et F : Path2D (contour, facette) ; z : [x0,y0,x1,y1] du dégradé */
ESP.or=(c,P,F,z,e)=>{const A=c.globalAlpha;c.save();c.lineJoin='round';c.globalAlpha=A*.2;c.strokeStyle='#ffb648';c.lineWidth=9;c.stroke(P);c.lineWidth=4.5;c.stroke(P);c.globalAlpha=A;const G=c.createLinearGradient(...z);G.addColorStop(0,OR[1]);G.addColorStop(.45,OR[2]);G.addColorStop(.8,OR[3]);G.addColorStop(1,OR[4]);c.fillStyle=G;c.fill(P);if(F){c.fillStyle=OR[1];c.globalAlpha=A*.55;c.fill(F);c.globalAlpha=A}c.strokeStyle=OR[4];c.lineWidth=.9;c.stroke(P);if(e>.02){c.globalAlpha=A*e;c.fillStyle='#fffbe6';c.fill(P)}c.restore()};
/* l'arme au bout du bâton : elle pousse de la lanterne (k 0 à 1) */
ESP.arme=(c,u,E)=>{const k=sm(w(u,...E.arme.ne)),v=ESP.vie(E,u);if(k<=0||v<=0)return;const b=ESP.bout(E,u),h=ESP.main(E,u);/* la hampe, devant le boss elle aussi */{const A=c.globalAlpha,G=c.createLinearGradient(h[0],h[1],b[0],b[1]);G.addColorStop(0,'rgba(217,138,38,0)');G.addColorStop(.35,'#d98a26');G.addColorStop(1,'#ffc850');c.save();c.globalAlpha=A*v*Math.min(1,k*1.6);c.lineCap='round';c.strokeStyle=G;c.lineWidth=5.4*E.K;c.beginPath();c.moveTo(h[0],h[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle='rgba(255,244,206,.85)';c.lineWidth=1.3*E.K;c.beginPath();c.moveTo(lp(h[0],b[0],.3),lp(h[1],b[1],.3)-1.3*E.K);c.lineTo(b[0],b[1]-1.3*E.K);c.stroke();c.restore()}c.save();c.globalAlpha*=v*Math.min(1,k*1.6);c.translate(b[0],b[1]);c.rotate(b[2]);c.scale(E.K*(.35+.65*k),E.K*k);E.arme.fn(c,u,k);c.restore()};
/* le sillage d'un coup : la surface balayée par l'arme de t0 à t1, qui s'éteint en d ; pt(t) = [pointe, talon] à l'écran */
ESP.sillage=(c,u,E,t0,t1,pt,d)=>{d=d||.28;if(u<=t0||u>t1+d)return;const e=Math.min(u,t1),s=Math.max(t0,e-.16),al=1-w(u,t1,t1+d),N=36;if(e-s<.004)return;const A=c.globalAlpha;for(const[col,k]of[['rgba(217,120,36,.55)',1],['rgba(255,200,92,.8)',.62],['rgba(255,251,230,.95)',.2]]){const O=[],I=[];for(let i=0;i<=N;i++){const q=i/N,[p,h]=pt(lp(s,e,q)),z=k*Math.pow(q,.7);O.push(p);I.unshift([lp(p[0],h[0],z),lp(p[1],h[1],z)])}c.globalAlpha=A*al;c.fillStyle=col;c.beginPath();O.concat(I).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill()}c.globalAlpha=A};
/* pointe et talon d'une lame dans le repère du bout [x, y] */
ESP.pts=(E,a,b)=>t=>{const B=ESP.bout(E,t),C=Math.cos(B[2]),S=Math.sin(B[2]),f=p=>[B[0]+E.K*(p[0]*C-p[1]*S),B[1]+E.K*(p[0]*S+p[1]*C)];return[f(a),f(b)]};
/* la nuit se ferme autour, sa lumière éclaire le sol et le boss */
ESP.nuit=(c,u,E,k)=>{const v=ESP.vie(E,u)*(E.bras?.7:1);LB.grands.nuit(c,(k==null?.42:k)*v);if(v<=0)return;const g=ESP.geste(E,u),G=c.createRadialGradient(g.x+40,E.sol-230,20,g.x+40,E.sol-230,520);G.addColorStop(0,'rgba(255,196,96,'+.34*v+')');G.addColorStop(.45,'rgba(226,140,52,'+.14*v+')');G.addColorStop(1,'rgba(160,80,30,0)');c.fillStyle=G;c.fillRect(-120,-160,1200,860)};
/* une entaille de lumière sur le boss : P points de l'entaille, u depuis le coup */
ESP.entaille=(c,P,u,l)=>{if(u<0||u>.9)return;const q=eo(w(u,0,.07)),f=1-sm(w(u,.14,.9)),A=c.globalAlpha,n=P.length,N=24,at=v=>{const m=v*(n-1),i=Math.min(n-2,Math.floor(m)),r=m-i;return[lp(P[i][0],P[i+1][0],r),lp(P[i][1],P[i+1][1],r)]};for(const[col,k]of[['#d9661c',1],['#ffcf6e',.62],['#fffbe6',.28]]){const O=[],I=[];for(let i=0;i<=N;i++){const v=i/N*q,p=at(v),a=at(Math.max(0,v-.02)),b=at(Math.min(1,v+.02)),d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,h=l*k*(.25+.75*f)*Math.sin(PI*Math.min(1,i/N*.96+.02));O.push([p[0]-(b[1]-a[1])/d*h,p[1]+(b[0]-a[0])/d*h]);I.unshift([p[0]+(b[1]-a[1])/d*h,p[1]-(b[0]-a[0])/d*h])}c.globalAlpha=A*Math.min(1,f*1.6);c.fillStyle=col;c.beginPath();O.concat(I).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill()}c.globalAlpha=A};
/* les armes, dans le repère du bout ; unité du Veilleur (il mesure 150) */
const P2=s=>new Path2D(s);
ESP.ARMES={
 /* la faux : longue lame courbe du côté où elle va */
 faux:(()=>{const P=P2('M-9 -7L8 -9C26 -9 40 6 41 34C42 58 32 82 14 100C22 76 24 54 17 36C12 22 2 12 -9 9Z'),F=P2('M-9 -7L8 -9C26 -9 40 6 41 34C42 58 32 82 14 100C30 74 34 52 28 32C22 14 8 4 -9 1Z');return c=>{ESP.or(c,P,F,[40,0,8,20]);c.fillStyle=OR[4];c.beginPath();c.ellipse(-3,1,3,5,0,0,TAU);c.fill()}})(),
 /* la hache : grand croissant, contre-lame derrière */
 hache:(()=>{const P=P2('M-8 6C-14 22 -26 34 -40 40C-22 62 22 66 46 42C30 36 16 24 12 6L12 -7C16 -14 22 -20 32 -24C16 -34 -8 -34 -22 -24C-14 -20 -9 -14 -8 -7Z'),F=P2('M-8 6C-14 22 -26 34 -40 40C-34 48 -26 53 -17 56C-4 46 4 28 6 6Z');return c=>{ESP.or(c,P,F,[0,-30,0,58]);c.strokeStyle=OR[0];c.lineWidth=1.4;c.globalAlpha*=.6;c.beginPath();c.moveTo(-25,42);c.quadraticCurveTo(3,56,33,42);c.stroke()}})(),
 /* la lame du glaive : droite, large, dans l'axe */
 lame:(()=>{const P=P2('M-4 -9L10 -11L78 -7L104 0L78 7L10 11L-4 9Z'),F=P2('M-4 0L104 0L78 7L10 11L-4 9Z');return c=>{ESP.or(c,P,F,[0,-10,0,10]);c.fillStyle=OR[1];c.fillRect(-5,-13,6,26);c.fillStyle=OR[4];c.fillRect(-5,-13,2,26)}})(),
 /* l'ancre : verge, deux pattes, jas */
 ancre:(()=>{const P=P2('M-6 -3.6H46C45 -16 38 -28 27 -34L8 -29L11 -57L30 -48C46 -42 57 -28 60 -9L69 0L60 9C57 28 46 42 30 48L11 57L8 29L27 34C38 28 45 16 46 3.6H-6Z'),F=P2('M-6 0H69L60 9C57 28 46 42 30 48L11 57L21 40C40 34 50 20 52 3.6H-6Z'),J=P2('M-1 -21C3 -23 6 -21 5.4 -17L5 17C6 21 3 23 -1 21C-4 20 -4 17 -2.6 15L-2.6 -15C-4 -17 -4 -20 -1 -21Z');return c=>{ESP.or(c,P,F,[0,-50,40,50]);c.strokeStyle=OR[0];c.lineWidth=1.3;const A=c.globalAlpha;c.globalAlpha=A*.55;c.beginPath();c.moveTo(14,-50);c.lineTo(25,-36);c.moveTo(14,50);c.lineTo(25,36);c.stroke();c.globalAlpha=A;ESP.or(c,J,null,[0,-22,0,22])}})(),
 /* le harpon : pointe à deux barbes */
 harpon:(()=>{const P=P2('M-6 -3H34L22 -16C40 -14 60 -8 82 0C60 8 40 14 22 16L34 3H-6Z'),F=P2('M-6 0H82C60 8 40 14 22 16L34 3H-6Z');return c=>ESP.or(c,P,F,[0,-14,0,14])})()};
}
