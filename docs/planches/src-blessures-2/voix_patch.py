TITRE='Blessures de la Voix'
# tout passe par VB.n() : 0 avant (rendu du jeu, inchangé), 1 ou 2 après
sub("return{draw,mouv,orbite,ST,gl,line,H,ez,cl,lp,lame,cuit,verre,side}})();","VOM.limb=limb;return{draw,mouv,orbite,ST,gl,line,H,ez,cl,lp,lame,cuit,verre,side}})();")
sub("const VO=(()=>{","const VOM={};const VO=(()=>{")
sub("const VOP=(()=>{",rd('voix_corps.js')+"const VOP=(()=>{")
sub("P.chant=ch;return P}})();","P.chant=ch;return VB.pose(P,i,S.vPose||ko>0?0:VB.calme(VA.pose(i,cast,ko,ill),i))}})();")
# robe : ouverte par le bas ; pt donne la forme vivante du tissu
sub("const L=[];for(let k=0;k<n;k++){let th=turn","const NB=VB.n();if(NB)VB.robeAv(c,s,T,P,a,NB,turn,pt);const L=[];for(let k=0;k<n;k++){let th=turn")
sub("return{pt,V,Q,m}}","if(NB)VB.robeAp(c,s,T,NB);return{pt,V,Q,m}}")
# capuche
sub("c.beginPath();av();ar();c.quadraticCurveTo(41,-49,31,-50);","const NB=VB.n();if(NB)VB.capuAv(c,s,T,m,tp,NB);c.beginPath();av();ar();c.quadraticCurveTo(41,-49,31,-50);")
sub("c.fillStyle='#05020b';c.beginPath();c.ellipse(lx,ly,32,38.6,.02,0,TAU);c.fill();\n  return[lx,ly]}","c.fillStyle='#05020b';c.beginPath();c.ellipse(lx,ly,32,38.6,.02,0,TAU);c.fill();\n  if(NB)VB.capuAp(c,s,T,NB);\n  return[lx,ly]}")
# manche proche, avant-bras nu, griffes
sub("manche(c,s,A0,0,T,P);mantelet(c,s,T,P,a);","  if(VB.n()&&!(P.defait>.3))VB.mancheN(c,s,A0,T,P);else manche(c,s,A0,0,T,P);mantelet(c,s,T,P,a);")
sub("const {E,W,an}=A,k=lp(.60,.38,ez((-sin(an)-.1)/.8)),B=","const {E,W,an}=A,k=!i&&VB.n()?.02:lp(.60,.38,ez((-sin(an)-.1)/.8)),B=")
sub("q=pouce?20:29,","cs=VB.griffe(i,j),q=(pouce?20:29)*cs,")
sub("limb(c,[p2,p3,p4],[2.6,2.1,.3]);","limb(c,[p2,p3,p4],cs<1?[2.6,2.4,1.7]:[2.6,2.1,.3]);")
# rubans, mantelet
sub("const l=R[4]*(1+Math.max(-.3,","const l=R[4]*VB.ruban(r)*(1+Math.max(-.3,")
sub("*(1-u*u*.92)+.35);","*(1-u*u*(VB.ruban(r)<1?.45:.92))+.35);")
sub("cote(D,3,1);cote(G,0,-1);","cote(VB.mant(D,1),3,1);cote(VB.mant(G,-1),0,-1);")
sub("const cote=(Z,o,g)=>{Z.forEach((z,j)=>{const lx","const cote=(Z,o,g)=>{Z.forEach((z,j)=>{if(!z)return;const lx")
# main à la gorge
sub("const h=s.h[i];if(!h||","if(!i&&P.plaie>0&&!tk){wx=lp(wx,-13,P.plaie);wy=lp(wy,-6,P.plaie)}const h=s.h[i];if(!h||")
sub("if(!F.noFace)visage(c,s,T,P,F,o,main);","  if(!F.noFace){visage(c,s,T,P,F,o,main);VB.souffle(c,T,VB.n(),o[0]+20,o[1]-10)}")
sub("y1=54+18*g","y1=(VB.n()>1?0:54)+18*g")
sub("BLC.voix();","BLC.voix();VB.choc();",2)
sub("BLC.voix();VB.choc();","if(!VB.n())BLC.voix();VB.choc();",2)
sub("c.lineCap='round';for(let i=0;i<m;i++){const th=L[i][0];if(Math.abs(th+.35)<1)","if(NB)VB.robeB(c,s,()=>{c.moveTo(V[0][0][0],V[0][0][1]);side(c,V[0],5);for(let i=0;i<m;i++)hem(i);rev(c,V[m],5);c.closePath()});c.lineCap='round';for(let i=0;i<m;i++){const th=L[i][0];if(Math.abs(th+.35)<1)")
