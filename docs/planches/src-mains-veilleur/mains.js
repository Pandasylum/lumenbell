/* PROPOSITION, rien dans le jeu : les mains du Veilleur sur le squelette de main du Premier (BR7.os3, src-c7-premier/bras7.js), à sa taille, dans ses aplats sans cerne noir.
   Il regarde à droite : la main proche est la droite (on voit le dos), celle du fond la gauche (on voit la paume). s : 1 la gauche, -1 la droite ; r : la face vue, comme pour le Premier. */
const MV7=(()=>{const TON={bord:'#6f4438',ombre:'#a87a5c',peau:'#d9b08a',jour:'#f0cda4'},K=.55,cl=x=>x<0?0:x>1?1:x,{os3,tourne,coque}=BR7;
 const doigt=(c,Q,w,z)=>{c.lineCap='round';c.lineJoin='round';const tr=(l,k,dx,dy)=>{c.strokeStyle=k;c.lineWidth=l;c.beginPath();Q.forEach((p,i)=>i?c.lineTo(p[0]+dx,p[1]+dy):c.moveTo(p[0]+dx,p[1]+dy));c.stroke()};tr(w*2+1.5,TON.bord,0,0);tr(w*2-.2,z<-13?TON.ombre:TON.peau,0,0);if(z>=-13)tr(w*.75,TON.jour,-.2,-w*.42)};
 /* part : 0 tout ; 1 la paume et ce qui est derrière la hampe ; 2 les doigts et le pouce, devant elle. haut : le sens du ciel dans le repère de la main, pour la lumière */
 function main(c,o){const r=o.r,R=tourne(r),s=o.s,D=Math.cos(r),{L,pouce}=os3(o.d,o.ec==null?.08:o.ec),I=[],moy=P=>P.slice(1).reduce((q,p)=>q+p[2],0)/(P.length-1),pl=P=>P.map(R).map(p=>[p[0],p[1]*s,p[2]]);c.save();c.scale(K*(o.kx||1),K);
  L.forEach(P=>{const Q=pl(P),z=moy(Q);I.push({z,d:1,f:()=>doigt(c,Q,2.6,z)})});{const Q=pl(o.pouce||pouce),z=moy(Q);I.push({z:o.pz==null?z:o.pz,d:1,f:()=>doigt(c,Q,2.9,o.pz==null?z:o.pz)})}
  I.push({z:.9,d:0,f(){const h=coque([[-3,5.4],[6,8.4],[15,9.6],[18.4,6.4],[19,-1],[16.6,-8.6],[11,-9.6],[4,-7.8],[-3,-5.4]].flatMap(([x,y])=>[R([x,y,3]),R([x,y*.92,-3.2])])).map(p=>[p[0],p[1]*s]),n=h.length,p=new Path2D();h.forEach((A,i)=>{const B=h[(i+1)%n],Z=h[(i+n-1)%n];if(!i)p.moveTo((Z[0]+A[0])/2,(Z[1]+A[1])/2);p.quadraticCurveTo(A[0],A[1],(A[0]+B[0])/2,(A[1]+B[1])/2)});p.closePath();
   c.lineJoin='round';c.strokeStyle=TON.bord;c.lineWidth=1.5;c.stroke(p);c.fillStyle=TON.peau;c.fill(p);c.save();c.clip(p);
   /* deux aplats : le dessous à l'ombre, le dessus à la lanterne */c.fillStyle=TON.ombre;c.beginPath();c.moveTo(-6,13);c.lineTo(22,13);c.lineTo(20,4.6);c.quadraticCurveTo(9,7.4,-6,2.6);c.fill();c.fillStyle=TON.jour;c.beginPath();c.moveTo(-4,-13);c.lineTo(21,-13);c.lineTo(17.5,-5.6);c.quadraticCurveTo(8,-7.4,-4,-3.4);c.fill();
   if(D<-.3){c.strokeStyle=TON.ombre;c.lineWidth=1.2;c.lineCap='round';c.beginPath();c.moveTo(2,1);c.quadraticCurveTo(9,1.4,12,-6);c.stroke()}c.restore();
   if(D>.3)for(const P of L){const q=R([P[0][0]-.2,P[0][1],3]);c.fillStyle='#ffe2bd';c.beginPath();c.ellipse(q[0],q[1]*s-.4,1.7,1.4,0,0,7);c.fill();c.fillStyle=TON.ombre;c.beginPath();c.ellipse(q[0]+1.5,q[1]*s+1.2,1.1,.8,.6,0,7);c.fill()}}});
  I.sort((a,b)=>a.z-b.z).forEach(x=>{if(!o.part||(o.part===2)===(x.d===1&&x.z>.9))x.f()});c.restore()}
 const PRISE=[.6,1.42,1.5,1.56,1.62];
 /* la prise : h le point de la hampe, a son angle (du talon à la lanterne), u la direction de l'avant-bras ; loin : la main gauche */
 function prise(c,h,a,u,loin,part){const p=a+Math.PI/2,f=u?Math.atan2(u[1],u[0]):p;let d=Math.atan2(Math.sin(f-p),Math.cos(f-p));/* si l'avant-bras vient de l'autre côté, la main se pose de l'autre côté */d=Math.max(-.6,Math.min(.6,d*.6));c.save();c.translate(h[0],h[1]);c.rotate(p+d);c.translate(-16.5*K*.86,0);
  /* le pouce se couche sur la hampe, vers la lanterne */main(c,loin?{s:1,r:Math.PI-.2,d:PRISE,ec:.05,kx:.86,part,pouce:[[4,6,-2],[11,9.6,-7],[16.6,11.2,-9]]}:{s:-1,r:.18,d:PRISE,ec:.05,kx:.86,pz:-1,pouce:[[7,5,-1],[13,10.5,.4],[17.4,15.6,.6]]});c.restore()}
 /* la main libre au bout de l'avant-bras ; f : 0 ouverte, 1 fermée */
 function libre(c,H,u,f,loin){c.save();c.translate(H[0]-u[0]*5,H[1]-u[1]*5);c.rotate(Math.atan2(u[1],u[0]));const q=i=>.12+.09*i+f*(1.5+.08*i);main(c,{s:loin?1:-1,r:loin?-2.8:.3,d:[.05+1.1*f,q(0),q(1),q(2),q(3)],ec:.12});c.restore()}
 return{main,prise,libre,K}})();
