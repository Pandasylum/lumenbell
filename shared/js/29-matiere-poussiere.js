/* ================= La poussière qui déferle (LB.matiere.deferle) =================
   Un mur de poussière, de cendre ou de neige qui roule au sol : la même matière que la bouffée, en grand. Des volutes naissent à la queue, montent, basculent au front.
   Jamais de corps lisse ni de bord tracé : la silhouette, c'est l'endroit où les volutes s'effilochent. Tout est fonction du temps.
   n matière (rampe) ; o = {t temps, X front, Xs source (à droite du front), H hauteur, sol, v ton, a présence, creux : [x, y, r] ce qui tient bon au milieu (le dôme) et qu'elle épouse, pente(x) : de combien le sol monte sous elle, chaud : lueur au bord du creux, g grains} */
{const M=LB.matiere,{H:hz,ez,cl,lp}=M,PI=Math.PI,TAU=PI*2,fr=x=>x-Math.floor(x);
/* la neige : des creux bleutés au blanc */M.R.neige=['#3f3d6e','#6d6fa8','#a2a5d6','#ced1f0','#ebedfd','#ffffff'];
/* de la poudre en paquets : B = amas [x, y, rayon, tirage], chacun avec son dessous à l'ombre, son dos au jour et ce qui s'en détache ; jamais des boules. v ton, a présence, g grains par amas */
M.paquets=(c,n,B,v,a,g)=>{B=B.filter(q=>q[2]>.4);if(!B.length)return;a=a==null?1:a;const L=[],G=[];B.forEach(([x,y,r,i],j)=>{i=i==null?j:Math.abs(i|0);/* gros, un paquet se défait en trois volutes inégales : une seule ferait une lentille */if(r<9)L.push([x,y,r*.66,i]);else for(let k=0;k<3;k++){const b=k*2.1+hz(i,85)*TAU,e=.3+.5*hz(i+k*7,86);L.push([x+Math.cos(b)*r*e*1.1,y+Math.sin(b)*r*e*.8,r*(.62-.12*k),i+k*3])}});M.nuage(c,n,L.map(q=>[q[0]+q[2]*.35,q[1]+q[2]*.7,q[2]*1.1,q[3]]),cl(v-.2),.9*a);M.nuage(c,n,L,v,.95*a);M.nuage(c,n,L.map(q=>[q[0]-q[2]*.4,q[1]-q[2]*.55,q[2]*.55,q[3]+5]),cl(v+.2),.85*a);
  for(const [x,y,r,i] of L)for(let j=0;j<(g==null?3:g);j++){const e=hz(i*5+j,81),w=hz(i*5+j,82)*TAU,d=r*(1.3+2.6*e);G.push([x+Math.cos(w)*d*1.3,y+Math.sin(w)*d,(.35+.16*r)*(.5+.8*hz(i*5+j,83)),w*3])}if(G.length)M.grains(c,n,G,cl(v+.16),.85*a)};
M.deferle=(c,n,o)=>{const {t,X,Xs,sol,creux:V}=o,L=Xs-X,a=o.a==null?1:o.a;if(a<=.01||L<30)return;const Y=o.pente||(()=>0),v=o.v==null?.54:o.v,
  /* à la naissance elle est basse et s'étire ; elle ne se dresse qu'une fois assez longue */H=o.H*(.16+.84*ez((L-20)/330)),
  /* sa hauteur : des paquets inégaux qui avancent avec elle, une queue qui retombe jusqu'au sol */
  h=x=>{const d=x-X,s=x+t*330;return H*ez(cl((Xs-x)/90))*(.14+.86*ez((Xs-x)/430))*(.8+.16*Math.sin(s*.0171)+.09*Math.sin(s*.041+1.7)+.05*Math.sin(s*.083))*(d<H*.5?lp(.62,1,ez(cl(d/(H*.5)+.35))):1)},
  pas=Math.max(30,H*.2),nb=Math.max(4,Math.round((L+H*.2)/pas)),dx=(L+H*.2)/nb,vit=.95,vu=(x,r)=>x+3.4*r>-190&&x-3.4*r<1150;
  c.save();c.globalAlpha*=a;if(V){const q=new Path2D();q.rect(-400,-300,1800,1100);q.moveTo(V[0]+V[2],V[1]);q.arc(V[0],V[1],V[2],0,PI,true);q.ellipse(V[0],V[1],V[2],7,0,PI,0,true);q.closePath();c.clip(q,'evenodd')}
  /* un rang de volutes, à la hauteur q (0 le sol, 1 la crête) ; f sa vitesse, z sa taille, j sa suite de tirages. Chacune tourne sur elle-même en avançant */
  const rang=(q,z,f,j,dy)=>{const B=[],p=fr(t*vit*f+j*.37),m0=Math.floor(t*vit*f+j*.37);for(let i=0;i<=nb;i++){const k=i-m0,w=hz(k,j),e=hz(k,j+1),x0=Xs+6-dx*(i+p)+dx*.7*(w-.5),x=Math.max(X-H*.02,x0),hx=h(x),b=t*(2.1+1.3*e)+k*2.4,r=(8+hx*.17)*z*(.62+.85*e)*Math.min(1,(i+p)/1.6,(nb+1-i-p)/1.1)*Math.min(1,.35+hx/90);if(r<1.2||!vu(x,r))continue;
      B.push([x-r*.5*Math.cos(b),sol-Y(x)-hx*(q+(w-.5)*.2)-r*.34*Math.sin(b)+(dy||0),r,Math.abs(k)+j*3])}return B};
  /* son ombre sur les dalles, prise dans la même matière */{const B=[];for(let i=0;i<=nb;i++){const x=X+L*i/nb,r=12+H*.05;if(vu(x,r))B.push([x,sol+8-Y(x),r*Math.min(1,.4+h(x)/70),i+90])}M.nuage(c,n,B,.06,.42)}
  /* le cœur, sombre et plein ; puis le ventre ; puis les volutes du dessus, chacune avec son dessous à l'ombre et son dos au jour */
  M.nuage(c,n,rang(.72,1.12,.8,3),cl(v-.14),.92);M.nuage(c,n,rang(.42,1.3,.86,11),cl(v-.24),1);M.nuage(c,n,rang(.2,1.2,.94,19),cl(v-.27),1);
  /* le front : une volute énorme qui se casse vers l'avant */const N=[],fy=h(X+H*.3),cx=X+H*.2,cy=sol-Y(X)-fy*.52,fk=Math.min(1,H/60);for(let i=0;i<11;i++){const u=fr(i/11+t*.42),b=.3*PI-u*1.55*PI,e=hz(i,61),R=fy*(.34+.1*Math.sin(t*3+i*2));N.push([cx+Math.cos(PI-b)*R*-1.05*-1,cy-Math.sin(b+.9)*R*1.02,(8+fy*.13)*(.7+.6*e)*Math.sin(PI*cl(.08+u*.9))*fk,i+130,b])}
  M.nuage(c,n,N.map(q=>[q[0]+q[2]*.3,q[1]+q[2]*.55,q[2]*1.15,q[3]]),cl(v-.2),.95);M.nuage(c,n,N,cl(v+.03),.85);
  const haut=rang(.9,.92,1,27),mil=rang(.6,.86,1.08,35),bas=rang(.3,.8,1.16,43);for(const [B,k] of [[haut,.06],[mil,-.03],[bas,-.1]]){M.nuage(c,n,B.map(q=>[q[0]+q[2]*.35,q[1]+q[2]*.6,q[2],q[3]]),cl(v+k-.22),.78);M.nuage(c,n,B,cl(v+k),.78);M.nuage(c,n,B.map(q=>[q[0]-q[2]*.42,q[1]-q[2]*.5,q[2]*.52,q[3]+7]),cl(v+k+.22),.76)}
  M.nuage(c,n,N.map(q=>[q[0]-q[2]*.4,q[1]-q[2]*.45,q[2]*.55,q[3]+5]),cl(v+.18),.7);
  /* des lambeaux quittent la crête, en arrière */{const B=[];for(let i=0;i<9;i++){const u=fr(t*(.55+.3*hz(i,71))+hz(i,72)),x=X+H*.2+(L*.8)*hz(i,73)+40*u,hx=h(x),r=(5+hx*.09)*(.6+.8*hz(i,74))*Math.sin(PI*u);if(hx>16&&vu(x,r))B.push([x,sol-Y(x)-hx*(.98+.3*u*hz(i,75)),r,i+160])}M.nuage(c,n,B,cl(v+.1),.5)}
  /* le pied : elle racle le sol, langues inégales */{const B=rang(0,.62,1.35,51,-3);if(V)for(const q of B)q[2]*=.55+.45*ez(cl(Math.abs(q[0]-V[0])/V[2]));M.nuage(c,n,B,cl(v-.06),.8)}
  /* la lanterne chauffe ce qui passe sur le dôme */if(V&&X<V[0]+V[2]*1.05){const e=cl((V[0]+V[2]*1.1-X)/60),C=[];for(let i=0;i<16;i++){const b=-.12-fr(t*.8+i/16)*2.9,x=V[0]+Math.cos(b)*V[2]*1.13,y=V[1]+Math.sin(b)*V[2]*1.05;if(x<X+8||x>Xs-50||sol-Y(x)-y>h(x))continue;C.push([x,y,(6+7*hz(i,8))*Math.sin(PI*fr(t*.8+i/16)),i])}M.nuage(c,n,C,cl(v+.12),.6*e);
    if(o.chaud){const B=C.filter((q,i)=>i%2).map(q=>[q[0],q[1],q[2]*1.5,q[3]]);M.nuage(c,o.chaud,B,.62,.34*e)}}
  c.restore();
  /* ce qu'elle emporte */const G=[],g=o.g==null?56:o.g;for(let i=0;i<g;i++){const s=fr(hz(i,1)+t*(.9+.6*hz(i,2))),x=Xs-(L+90)*s,z=hz(i,3),y=sol-Y(x)-h(Math.max(x,X))*(.5+.75*z)-6*Math.sin(t*9+i);if(V&&Math.hypot((x-V[0])/1.1,y-V[1])<V[2])continue;G.push([x,y,(1.1+2.6*hz(i,5)*hz(i,6))*Math.min(1,s*9,(1-s)*9),i+t*11])}M.grains(c,n,G,cl(v+.28),.85*a)};
}
