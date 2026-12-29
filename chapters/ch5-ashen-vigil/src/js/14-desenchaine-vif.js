/* ================= Le Désenchaîné qui bouge =================
   Le géant validé (DZ), pièce par pièce, sur un squelette : bassin, buste qui penche, deux épaulières qui roulent, tête, bras et jambes articulés, barre. Mêmes pièces, mêmes tons.
   Pose P, en coordonnées du monde : hx, hy bassin ; s taille ; rot buste (négatif : penché vers le Veilleur) ; bas écrasement des tassettes ;
   tx, ty, tr tête ; ax, ay, ar épaule lointaine ; bx, by, br épaule proche ;
   ex, ey : l'épaule lointaine seule, sans son épaulière (couché, le bras sort plus à gauche d'elle) ;
   main lointaine : fx, fy, fam angle, ff repli, fe écart, f1, f2 longueurs (raccourci), fs côté du coude ;
   main proche : nx, ny, nam, nf, prise 0 ou 1 (1 : elle tient la barre), inc inclinaison du poing, pg prise sur la barre (62 debout), n1, n2, ns ; barre : ba angle, qx, qy sa base ; pieds : p1x, p1y, p2x, p2y ; oeil ; eff effort (tremblement). */
const DV=(()=>{const {T,TAU,lp,poly,lanterne,chaine,oeillet}=K5,{cale,pose,J,PRISE}=DZ,W0=[6,-186],C1=[[-26,-160],[-74,-98],[-72,0]],C2=[[46,-160],[84,-90],[106,0]],Q={},an=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
const REC={bas:()=>DZ.bas(0,1)};[[C1,.34,1,11],[C2,.5,0,13]].forEach(([C,v,far,sd],i)=>[1,2,3].forEach(p=>{const o=C[p-1];REC[i+'-'+p]=()=>cale(200,190,100,p===3?120:80,c=>{c.translate(-o[0],-o[1]);DZ.jambe(c,...C,v,0,far,sd,p)},1.9)}));GEANT5.cuve(REC,Q,f=>DZ.ton(0,f));
/* deux os, a vers z ; s côté du pli */
const os=(a,z,l1,l2,s)=>{const dx=z[0]-a[0],dy=z[1]-a[1],l=Math.hypot(dx,dy)||1,m=(l1+l2)*.998,k0=l>m?l/m:1;l1*=k0;l2*=k0;const k=Math.max(-l1,Math.min(l1,(l1*l1-l2*l2+l*l)/(2*l))),h=Math.sqrt(Math.max(0,l1*l1-k*k))*s;return[a[0]+dx/l*k-dy/l*h,a[1]+dy/l*k+dx/l*h]};
function geo(P,t){const s=P.s,X=P.hx-10*s,Y=P.hy+172*s,co=Math.cos(P.rot),si=Math.sin(P.rot),br=Math.sin(t*1.15)*2.6,R=p=>[W0[0]+(p[0]-W0[0])*co-(p[1]-W0[1])*si,W0[1]+(p[0]-W0[0])*si+(p[1]-W0[1])*co],L=(x,y)=>[(x-X)/s,(y-Y)/s],M=p=>[X+p[0]*s,Y+p[1]*s];
  const S2=R([J.S2[0]+P.ax+(P.ex||0),J.S2[1]+P.ay+(P.ey||0)+br]),S1=R([J.S[0]+12+P.bx,J.S[1]+18+P.by+br]),H2=L(P.fx,P.fy),E2=os(S2,H2,P.f1,P.f2,P.fs);
  /* la barre : sa base et son angle ; la main la tient à pg de la base */const u=[Math.sin(P.ba),-Math.cos(P.ba)],q=L(P.qx,P.qy),h=[q[0]+u[0]*P.pg,q[1]+u[1]*P.pg],/* le poignet reste toujours du même côté de la barre, coude en dehors : le bras ne se retourne jamais ; inc incline un peu le poing */aP=P.ba-Math.PI-P.inc,pr=[h[0]-Math.cos(aP)*PRISE,h[1]-Math.sin(aP)*PRISE],n=L(P.nx,P.ny),k=P.prise,H1=[lp(n[0],pr[0],k),lp(n[1],pr[1],k)],E1=os(S1,H1,P.n1,P.n2,P.ns);
  return{X,Y,R,L,M,S1,S2,H1,H2,E1,E2,u,q,h,aP,br,ep:M(R([96+P.bx,-330+P.by])),ep2:M(R([-96+P.ax,-330+P.ay])),coude:M(E2),tete:M(R([-30+P.tx,-400+P.ty]))}}
const D=(c,L,x,y,r)=>{c.save();c.translate(x||0,y||0);if(r)c.rotate(r);pose(c,L);c.restore()},entrer=(c,P,G)=>{c.save();c.translate(G.X,G.Y);c.scale(P.s,P.s)},pencher=(c,r)=>{c.translate(W0[0],W0[1]);c.rotate(r);c.translate(-W0[0],-W0[1])};
/* corps : tout sauf les avant-bras, les mains et la barre */
function corps(c,P,t,G,pieds){const q=DZ.Q[0],b=G.br;entrer(c,P,G);
  if(pieds){c.fillStyle='rgba(6,5,9,.5)';c.beginPath();const a=G.L(P.p1x,P.p1y),z=G.L(P.p2x,P.p2y);c.ellipse((a[0]+z[0])/2+4,Math.max(a[1],z[1])+4,Math.abs(z[0]-a[0])/2+80,11,0,0,TAU);c.fill()}
  c.save();pencher(c,P.rot*.7);DZ.cape(c,t,0);c.restore();
  const jb=(i,C,f)=>{const l1=Math.hypot(C[1][0]-C[0][0],C[1][1]-C[0][1]),l2=Math.hypot(C[2][0]-C[1][0],C[2][1]-C[1][1]),h=C[0],F=G.L(...f),K=os(h,F,l1,l2,i?-1:1),part=(p,A,B,o,z,al)=>{c.save();c.translate(A[0],A[1]);c.rotate(an(A,B)-an(o,z));pose(c,Q[i+'-'+p]);c.restore()};part(1,h,K,C[0],C[1]);if(pieds)D(c,Q[i+'-3'],F[0],F[1]);part(2,K,F,C[1],C[2])};
  jb(0,C1,[P.p1x,P.p1y]);jb(1,C2,[P.p2x,P.p2y]);
  c.save();c.translate(0,-172);c.scale(1,1-.4*P.bas);c.translate(0,172);pose(c,Q.bas);c.restore();
  DZ.hautBras(c,G.S2,G.E2,.36,1);
  c.save();pencher(c,P.rot);D(c,q.buste,Math.sin(t*.47)*1.1,b);
  {const a=Math.sin(t*1.05)*.07-P.rot,X=-10,Y=-300+b;DZ.maillons(c,[[X,Y+4],[X,Y+10],[X-a*18,Y+20],[X-a*30,Y+30]],6,.6);lanterne(c,X-Math.sin(a)*72,Y+82,1.75,0,{a,t,halo:0})}
  D(c,q.ep2,-96+P.ax,-290+b+P.ay,-.16+P.ar);D(c,q.col,0,b);
  c.save();c.translate(-56+Math.sin(t*.47)*2.2+P.tx,-306+Math.sin(t*1.15-.35)*3.2+P.ty);c.rotate(P.tr-P.rot+.018*Math.sin(t*.8));c.scale(.94,.94);pose(c,q.tete);
  const cg=P.oeil*(1-Math.max(0,1-Math.abs((t%5.5)-5)/.1));for(const E of [[[-57,-37],[-42,-30],[-43,-26.5],[-56,-32]],[[-24,-29],[9,-40.5],[8,-36],[-17,-25.5]]]){const my=E.reduce((a,z)=>a+z[1],0)/4,R=E.map(z=>[z[0],my+(z[1]-my)*cg]);if(cg>.05){c.fillStyle='rgba(201,206,211,.28)';c.beginPath();R.forEach((z,i)=>i?c.lineTo(z[0]+(i>1?1:0),z[1]+(i>1?3:-3)):c.moveTo(z[0]-3,z[1]-3));c.fill()}poly(c,R,T('argent',.9))}
  c.restore();c.restore();
  DZ.hautBras(c,G.S1,G.E1,.52,0);c.save();pencher(c,P.rot);D(c,q.ep,96+P.bx,-296+b+P.by,.12+P.br);c.restore();c.restore()}
/* bras : avant-bras, mains et barre. lointain, proche : lesquels */
function bras(c,P,t,G,lointain,proche,dune){entrer(c,P,G);
  if(lointain){const {S2,E2,H2}=G,A=an(E2,H2);DZ.mainLibre(c,H2[0]+Math.cos(A)*8,H2[1]+Math.sin(A)*8,P.fam,-1,.5,{t,f:P.ff,e:P.fe});DZ.poignet(c,...H2,Math.atan2(Math.sin(A)+Math.sin(P.fam),Math.cos(A)+Math.cos(P.fam)),.46);DZ.avantBras(c,S2,E2,H2,.42,0,1,1);
    const w=Math.sin(t*1.2+1)*5,q=[lp(E2[0],H2[0],.74),lp(E2[1],H2[1],.74)+22];oeillet(c,q[0],q[1],7,.46);chaine(c,[q,[q[0]+1,q[1]+22],[q[0]+w*.5,q[1]+45],[q[0]-2+w,q[1]+68]],11,6,.46)}
  if(proche){const {S1,E1,H1,aP}=G,A=an(E1,H1);/* tant que la dune cache le corps, le bras entier passe devant elle, depuis l'épaulière */if(dune){DZ.hautBras(c,S1,E1,.52,0);c.save();pencher(c,P.rot);D(c,DZ.Q[0].ep,96+P.bx,-296+G.br+P.by,.12+P.br);c.restore()}
    const k=P.prise>.6,am=k?aP:P.nam,mo=Math.atan2(Math.sin(A)+Math.sin(am),Math.cos(A)+Math.cos(am));if(k)DZ.mainPrise(c,H1[0],H1[1],am,.56);else DZ.mainLibre(c,H1[0]+Math.cos(A)*8,H1[1]+Math.sin(A)*8,am,1,.56,{t,f:P.nf,e:.7});DZ.poignet(c,H1[0],H1[1],mo,.52);DZ.avantBras(c,S1,E1,[H1[0]-Math.cos(mo)*5,H1[1]-Math.sin(mo)*5],.54,0,0,0)}
  c.restore()}
/* la barre, et le bout de chaîne qui y pend */
function barre(c,P,t,G){const {u,q,h}=G;entrer(c,P,G);c.save();c.translate(q[0],q[1]);c.rotate(P.ba);DZ.barre(c);c.restore();if(P.prise>0){const k=P.prise,n=[-u[1],u[0]],m=[h[0]+u[0]*232+n[0]*15,h[1]+u[1]*232+n[1]*15],w=Math.sin(t*1.1)*8;c.globalAlpha=k;oeillet(c,m[0],m[1],10,.5);chaine(c,[m,[m[0]+2,m[1]+36],[m[0]+2+w*.5,m[1]+72],[m[0]+w,m[1]+108]],9,9,.5)}c.restore()}
return{geo,corps,bras,barre,Q,os}})();
