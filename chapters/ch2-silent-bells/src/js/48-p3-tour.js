/* Phase III : la tour vivante. Appelée par sceneTour (42-p3-da.js) avec les mêmes poses, lampes et temps que le jeu. */
(function(){
const{TAU,PI,cl,lp,S01,es,G,TX,ENC,BRZ,BRF,LAI,FER,LUM,LUV,CY,TIER,rayon,rev,filet,rivets,chaine,lueur,cuire,poser,eclat,plaque}=NV;
/* un cran d'horloge : attend, part, dépasse un peu, se cale */
const cran=(t,per,dec,pas)=>{const v=(t+dec)/per,n=Math.floor(v),u=(v-n)*per,k=u<.2?es(u/.2)*1.0:1+Math.sin((u-.2)*38)*.16*Math.exp(-(u-.2)*13);return(n+k)*pas};NV.cran=cran;
/* spin : le Phare tourne tout entier (Morse) : tout ce qui est posé sur la fonte fait le tour, rien n'est écrasé */NV.spin=0;NV.leve=0;
NV.tord=0;NV.serre=0;const ROT={t0:t=>cran(t,1.7,0,TAU/16)+NV.spin,t1:t=>-cran(t,1.7,.45,TAU/14)+NV.spin+.16*NV.tord,t2:t=>cran(t,1.7,.9,TAU/12)+NV.spin-.24*NV.tord};
/* ce qui tourne sur un étage : côtes, clous de lèvre, fenêtres */
function fenetre(c,x,y,w,h,a,lum){const f=(m)=>{const W=w+m,H=h+m;c.beginPath();c.moveTo(x-W,y+m*.8);c.lineTo(x-W,y-H*.55);c.quadraticCurveTo(x-W,y-H,x,y-H-m*.3);c.quadraticCurveTo(x+W,y-H,x+W,y-H*.55);c.lineTo(x+W,y+m*.8);c.closePath()};
  f(3.4);c.fillStyle=LAI.encre;c.fill();f(2.6);c.fillStyle=x>30?LAI.ombre:LAI.base;c.fill();f(.8);c.fillStyle='#08222c';c.fill();
  if(lum>0){const g=c.globalAlpha;c.globalAlpha=g*lum;f(-.2);c.fillStyle='#34b9d0';c.fill();c.fillStyle=LUM;c.fillRect(x-w*.72,y-h*.72,w*1.1,h*.62);c.fillStyle=LUV;c.fillRect(x-w*.6,y-h*.62,w*.5,h*.4);c.globalAlpha=g}
  c.fillStyle=ENC;c.fillRect(x-.6,y-h,1.2,h);c.fillRect(x-w,y-h*.46,w*2,1.1);
  c.fillStyle=LAI.clair;c.fillRect(x-w-2.6,y+1,w*2+5.2,2)}
const NF={t0:8,t1:7,t2:6};
function vifEtage(c,q,nom,t,lum){const T=TIER[nom],{R,h,e,P}=T,f=ROT[nom](t),sx=q.sx,sy=q.sy;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(sx,sy);if(nom==='t2'){RIP.lache(c,'b',q,NV);RIP.casse.sauf(c,'b',0,1)}
  /* côtes de fonte : du col à la lèvre */
  const nc=NF[nom]*2;c.lineCap='round';for(let i=0;i<nc;i++){const a=f+(i+.5)*TAU/nc,z=Math.cos(a);if(z<.1)continue;const s=Math.sin(a),pt=y=>{const r=rayon(P,y);return[r*s,y+e*r*z]},A=pt(-h*.66),B=pt(-h*.42),D=pt(-h*.24);
    const o=s<.45;c.strokeStyle=o?BRZ.ombre:BRZ.nuit;c.lineWidth=1+3.2*z;c.beginPath();c.moveTo(...A);c.quadraticCurveTo(...B,...D);c.stroke();c.strokeStyle=s<-.1&&s>-.85?BRZ.vif:o?BRZ.clair:BRZ.ombre;c.lineWidth=.6+1.1*z;c.beginPath();c.moveTo(A[0]-1.6*z,A[1]);c.quadraticCurveTo(B[0]-1.8*z,B[1],D[0]-1.8*z,D[1]);c.stroke()}
  for(let i=0;i<NF[nom];i++){const a=f+i*TAU/NF[nom],z=Math.cos(a);if(z<.3)continue;const s=Math.sin(a);if(nom==='t2'&&s<-.6)continue;const y=-h*.30,r=rayon(P,y)*.985;fenetre(c,r*s,y+e*r*z,6.2*z,17,a,lum*(z<.4?z/.4:1))}
  rivets(c,-h*.075,R*.945,e,26,f,2.1);c.restore();
  if(lum>0)for(let i=0;i<NF[nom];i++){const a=f+i*TAU/NF[nom],z=Math.cos(a);if(z<.3)continue;const r=rayon(P,-h*.3);lueur(c,q.x+r*Math.sin(a)*sx,q.y+(-h*.42+e*r*z)*sy,20*sx*z+4,CY,.34*lum*z)}}
/* le fût sombre derrière les anneaux : fentes de lumière volée, visibles quand un anneau part */
const FUT=NV.memo(()=>cuire(-60,-262,120,230,c=>{for(const[y0,y1,r0,r1]of[[-100,-60,54,60],[-178,-146,44,50],[-262,-222,37,41]]){rev(c,[[y0,r0],[y1,r1]],-.1,{t:{...BRF,base:'#161d2a',clair:'#222c39',vif:'#303c48',ombre:'#0d1420',nuit:'#080d16',refl:'#183038'}});for(let i=-2;i<=2;i++){const x=Math.sin(i*.52)*r0*.94;c.fillStyle='#0b3b48';c.fillRect(x-3,y0+3,6,y1-y0-8);c.fillStyle='#6fe6f4';c.fillRect(x-1.2,y0+5,2.4,y1-y0-12)}}})),fut=c=>{c.save();c.translate(TX,G);poser(c,FUT());c.restore()};
/* plateau tournant : galerie, dents d'engrenage, garde-corps */
const PB=[[-256,47],[-250,58],[-243,60],[-237,50],[-233,44]],PLA=NV.memo(()=>cuire(-70,-284,140,64,c=>{rev(c,PB,-.17,{t:BRZ});filet(c,-245.5,60,-.17,4);filet(c,-235,46,-.17,2.4)}));
function plateau(c,dx,th){c.save();c.translate(TX+dx,G-68*NV.leve);poser(c,PLA());
  for(let k=0;k<20;k++){const a=th*1+k*TAU/20,z=Math.cos(a);if(z<.08)continue;const x=57*Math.sin(a),y=-238-9.6*z,w=5.5*z+.8;c.fillStyle=LAI.encre;c.fillRect(x-w-.6,y-.6,w*2+1.2,8.2);c.fillStyle=x>22?LAI.ombre:LAI.base;c.fillRect(x-w,y,w*2,7);c.fillStyle=x>22?LAI.base:LAI.vif;c.fillRect(x-w,y,w*1.1,2)}c.restore()}
/* hélice : un seul long bras étrangle la tour ; ph : le bras glisse en serrant.
   Aux deux bords, il déborde de la fonte et se recourbe : sa part de devant tourne le coin et recouvre la part de derrière, qui continue le même chemin. Aucun bout coupé au bord du mur. */
const TOUR=2.62,HY=u=>lp(-262,-16,u)*(1+.24*NV.leve),HR=u=>lp(60,121,Math.pow(u,.85)),NH=26,H_=new Float32Array(NH*2),A0=-PI,HL=u=>lp(25,8,Math.pow(cl(u),1.5));
/* le crochet : près d'un bord (d radians), le bras descend plus vite qu'ailleurs, à gauche vers le haut, à droite vers le bas */
const CRO=.5,croc=d=>{d=Math.atan2(Math.sin(d),Math.cos(d))/CRO;return d*Math.exp(.5-d*d/2)};
/* son point à l'angle a, posé en i */
const S0=-.4;/* angle où le bras sort de la fonte : il part de la paroi, puis s'en écarte */
function point(t,a,dx,i){const u=(a-A0)/(TOUR*TAU),gl=(1+.035*Math.sin(a*1.5-t*1.7)-.07*NV.serre)*(1-.28*cl(1-(a-S0)/.7)),R=HR(cl(u))*gl,b=a+NV.spin;H_[i*2]=TX+dx*(1-cl(u))*.9+R*Math.sin(b);H_[i*2+1]=G+HY(u)+Math.sin(a*1.5-t*1.7+1)*2.2-.2*R*Math.cos(b)+HL(u)*(.3*croc(b-PI/2)-.62*croc(b+PI/2))}
/* l'ombre qu'il porte sur la fonte : pas sur les crochets, qui sont au-dessus du vide */
const ombreH=(c,n,w,g,d)=>RIP.ombre(c,H_.subarray(g*2),n-g-d,w);
/* pt : ce morceau porte la pointe, il s'effile (la tour tourne, la pointe fait le tour avec elle) */
function segment(c,t,A,B,dx,pt,devant,g,d){for(let i=0;i<NH;i++)point(t,lp(A,B,i/(NH-1)),dx,i);
  const ua=(A-A0)/(TOUR*TAU),ub=(B-A0)/(TOUR*TAU);if(devant)ombreH(c,NH,(HL(ua)+HL(ub))/2,g,d);NV.tentacule(c,H_,NH,HL(ua),HL(ub),{v:1,file:1,vd:g>1?HL(ua)*2.1:0,fine:pt,sansVent:!devant,ep:f=>(pt&&f>.45?1-.95*Math.pow((f-.45)/.55,1.5):1)*(1+.09*Math.sin(lp(A,B,f)*1.5-t*1.7+2.4)+(PHG.actif()?PHG.renfle(lp(ua,ub,f)):0))})}
function helice(c,t,face,dx){if(NV.eveil<.12)return;const a0=A0,fin=a0+TOUR*TAU*NV.eveil,sp=NV.spin,s0=S0,COIN=.36;
  if(!face){for(let k=-2;k<3;k++){if(PI*1.5+k*TAU+.2-sp<s0+.3)continue;const A=Math.max(s0,PI/2+k*TAU-.1-sp),B=PI*1.5+k*TAU+.1-sp;if(A<fin&&B>a0+.3)segment(c,t,A,Math.min(B,fin),dx,B>=fin)}return}
  for(let k=-1;k<4;k++){const bord=-PI/2+k*TAU-COIN-sp,A=Math.max(s0,bord),B=PI/2+k*TAU+COIN-sp;if(A>=fin||B<s0+.3)continue;const g=A===bord?6:1,/* où la pointe quitte la fonte */Q=fin-.57;
    if(B<fin||Q-A<.9||Q+sp-k*TAU>1.45){if(fin-A>.3){const r_=A===s0&&Math.cos(s0+sp)>.15;let L_,x_,y_;const biais=f=>{/* vue de biais quand elle arrive au bord */c.save();c.translate(x_-3,0);c.scale(Math.max(.3,Math.cos(s0+sp)),1);c.translate(3-x_,0);f();c.restore()};if(r_){point(t,s0,dx,0);x_=H_[0];y_=H_[1];biais(()=>L_=RIP.trou(c,x_-3,y_,19,17,.2,8))}segment(c,t,A,Math.min(B,fin),dx,B>=fin,1,g,B<fin?6:1);if(r_)biais(()=>RIP.levre(c,L_,x_-3,y_,.35))}}
    else{/* le bout : il se décolle de la tour, la pointe s'enroule */const n=NH,m=15;for(let i=0;i<m;i++)point(t,lp(A,Q,i/(m-1)),dx,i);
      const x=H_[m*2-2],y=H_[m*2-1],an=Math.atan2(y-H_[m*2-3],x-H_[m*2-4]),q=NV.pousse(x,y,an,62,n-m+1,u=>-(2.2+4.6*u)+.5*Math.sin(t*1.4-u*3));for(let i=1;i<=n-m;i++){H_[(m-1+i)*2]=q[i*2];H_[(m-1+i)*2+1]=q[i*2+1]}ombreH(c,n,13,g,8);NV.tentacule(c,H_,n,HL((A-a0)/(TOUR*TAU)),.8,{v:-1,pw:1.5,file:1,vd:26})}}}
/* le bras libre de gauche (celui qui fouette) : racine sous la cloche du deuxième étage */
const NB=30,F_=new Float32Array(NB*2);

function poseRepos(t,out){return NV.pousse(TX-56,G-187*(1+.24*NV.leve),PI*.80,152,NB,u=>.9+(u>.5?(u-.5)*17:0)+1.0*Math.sin(t*1.5-u*4.2)*(.25+u),out)}
NV.reposG=poseRepos;const R1=new Float32Array(NB*2),R2=new Float32Array(NB*2);
NV.brasGauche=(c,t,s,V)=>{const E=NV.eveil;if(E<.1)return;if(E<1){NV.tentacule(c,NV.pousse(TX-56,G-187,PI*.80,152*E,NB,u=>.9+(u>.5?(u-.5)*17:0)+1.0*Math.sin(t*1.5-u*4.2)*(.25+u),R1),NB,22*lp(.5,1,E),2.6,{v:1,pw:1.1});return}const f=s.sansTour===1&&t>s.tw[0]&&t<s.tw[1],p=f?NV.fouetPose(t,s.tw[0],s.tw[1]-.7,V.imp,F_):poseRepos(t,R1);NV.tentacule(c,p,NB,22,.8,{v:1,pw:1.1,rond:1})};
/* fouet : le bras au repos se ramasse, se cambre haut derrière, puis l'onde part de la racine et la pointe claque la dernière, à l'instant ti */
const HAUT=[[TX-56,G-187],[TX-120,G-330],[TX-262,G-368],[TX-226,G-250]],eio=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
NV.fouetPose=(t,t0,ti,imp,out)=>{const base=poseRepos(t,R1),h=NV.courbe(HAUT,NB,9,7,t*7,R2),C=[[TX-56,G-187],[TX-190,G-262],[TX-330,imp.y-150],[imp.x,imp.y]],q=NV.courbe(C,NB,0,0,0),o=out||F_,a=ti-.28;
  for(let i=0;i<NB;i++){const u=i/(NB-1);let k1=eio(S01(t,t0+.10*u*(a-t0),(a-t0)*(1-.10))),k2=cl((t-a-.1*u)/(.28-.1*u)),k3=eio(S01(t,ti+.04+.12*(1-u),.54));k2=k2*k2*(1.0);
    /* l'onde de claquement : une bosse qui court vers la pointe */
    const bx=Math.exp(-Math.pow((u-cl((t-a)/.28))/.2,2))*Math.sin(PI*cl((t-a)/.28))*34,x=lp(lp(base[i*2],h[i*2],k1),q[i*2],k2),y=lp(lp(base[i*2+1],h[i*2+1],k1),q[i*2+1],k2)-bx;
    const rec=t>ti?Math.sin((t-ti)*26-u*5)*7*Math.exp(-(t-ti)*7)*Math.sin(PI*u):0;o[i*2]=lp(x,base[i*2],k3);o[i*2+1]=lp(y+rec,base[i*2+1],k3)}return o};
/* bras libre de droite : il cherche l'ancre, lentement */
const brasDroit=(c,t)=>{const E=NV.eveil;if(E<.1)return;const p=NV.pousse(TX+48,G-172*(1+.24*NV.leve),-.35,150*E,26,u=>-1.5*Math.sin(u*3.4)+(u>.5?(u-.5)*17:0)+.7*Math.sin(t*1.25-u*4)*u*1.4);NV.tentacule(c,p,26,20*lp(.5,1,E),.8,{v:1,pw:1.15})};
/* points de blessure : le métal chauffe là, juste avant que le contre frappe. Aucune boule posée (« les petites billes en métal rendent bizarre », Kevin, 29 déc. 2026) */
const CL={bas:[[-84,-34],[-58,-28],[-30,-25]],mi:[[-54,-199],[-33,-205],[-10,-208]],haut:[[-34,-334],[-17,-338],[0,-340],[17,-338],[34,-334]]},OU={spike:'bas',kwave:'bas',tide:'bas',whip:'mi',chunk:'mi',night:'haut',morse:'haut',dazzle:'haut'};
function clous(c,t,s,q){const z=OU[s.ripSp],k=s.riposte?S01(t,s.riposte-.5,.42)*(1-S01(t,s.riposte+.06,.55)):0;for(const n of['bas','mi']){for(let i=0;i<CL[n].length;i++){const[x,y]=CL[n][i];if(n==='mi'&&!i)continue;const X=TX+x+(n==='mi'?q*1.1:0);if(z===n&&k>0){lueur(c,X,G+y,26*k+8,'255,214,120',.95*k);PHC.joue()||eclat(c,X,G+y,20*k,'#fff6d2',.2+i)}}}
  if(z==='haut'&&k>0)for(const[x,y]of CL.haut){lueur(c,TX+x,G+y+2,24*k+6,'255,214,120',.9*k);PHC.joue()||eclat(c,TX+x,G+y+2,17*k,'#fff6d2',x)}}
/* runes gravées de la cloche de tête : elles glissent autour quand le haut pivote */
const RU=[...ANCIEN.o.GLY,...ANCIEN.o.GLY];
function vifTete(c,q,th,t,feu){c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx,q.sy);RIP.lache(c,'t',q,NV);RIP.casse.sauf(c,'t',0,1);const e=NV.ET;
  for(let i=0;i<RU.length;i++){const a=th+i*TAU/RU.length,z=Math.cos(a);if(z<.2)continue;const r=rayon(NV.PT,-10)*.93,x=r*Math.sin(a),y=-10+e*r*z;c.save();c.translate(x,y);c.scale(z,1);c.lineCap='round';c.lineJoin='round';c.strokeStyle='rgba(12,4,7,.92)';c.lineWidth=3;c.stroke(NV.P2(RU[i]));if(feu>0){c.globalAlpha*=feu;c.strokeStyle='#ffcf7d';c.lineWidth=1.3;c.stroke(NV.P2(RU[i]))}else{c.translate(.9,.9);c.strokeStyle='rgba(255,207,151,.6)';c.lineWidth=1;c.stroke(NV.P2(RU[i]))}c.restore()}
  rivets(c,20,52,e,10,th,2.1);
  /* battant : il balance en retard sur les crans */
  const cb=gt-S.bossFlash,b=.16*Math.sin(t*2.2)+.1*Math.sin(t*5.1)+(cb>0&&cb<2.4?.62*Math.exp(-cb*2)*Math.sin(cb*9.5):0);const cou=Math.abs(q.r||0)>.5?-(q.r)*.35:0;/* il pend du fond de la cloche : le bord de devant passe sur son anneau, la tige et la boule dépassent */c.save();{const R=rayon(NV.PT,30)*.93;c.beginPath();c.moveTo(-R,30);c.ellipse(0,30,R,Math.abs(e)*R,0,PI,TAU);c.lineTo(R,200);c.lineTo(-R,200);c.closePath();c.clip()}c.translate(0,33);c.rotate(b+cou);c.scale(.95,.95);{const z=NV.piece('battant');c.drawImage(z.img,z.ox,z.oy,z.w,z.h)}c.restore();c.restore()}
/* les griffes : les montants de la lanterne se prolongent jusqu'à la cloche et se referment sur sa lèvre, fers plats de cuivre qui s'affinent. Cloche tombée ou volée : il n'en reste rien, jamais un bout de tube posé (« les deux tubes gris moche », Kevin, 29 déc. 2026) */
function griffes(c,g,q,th){const S_=g.sx,ici=q&&Math.abs(q.x-g.x)<22&&g.y-q.y<92&&g.y-q.y>50;if(!ici)return;const BR=ANCIEN.o.BR,ca=Math.cos(q.r||0),sa=Math.sin(q.r||0),W=(x,y)=>[q.x+(x*ca-y*sa)*q.sx,q.y+(x*sa+y*ca)*q.sy];c.save();c.lineJoin='round';
  for(let i=0;i<6;i++){const a=th+PI/6+i*PI/3,z=Math.cos(a),s=Math.sin(a);if(z<.35)continue;/* au bord, la cloche est crevée : rien à serrer */const A=[g.x+45*S_*s,g.y-(38-5*z)*S_],w=(3+2.6*z)/2,B=W(61*s,30+NV.ET*61*z+3),C=W(54*s,30+NV.ET*54*z-11),M=[Math.max(-1,Math.min(1,s*1.2))*8+(A[0]+B[0])/2,(A[1]+B[1])/2+1],
    f=(u,v)=>{c.beginPath();c.moveTo(A[0]+u*w,A[1]);c.quadraticCurveTo(M[0]+u*w,M[1],B[0]+u*w*.9,B[1]);c.lineTo(C[0]+(u+v)*w*.2,C[1]);c.lineTo(B[0]+v*w*.9,B[1]+w*.6);c.quadraticCurveTo(M[0]+v*w,M[1],A[0]+v*w,A[1]);c.closePath()},o=s>.3;
    f(-1,1);c.strokeStyle=FER.encre;c.lineWidth=2.4;c.stroke();c.fillStyle=BR[o?1:2];c.fill();f(-1,.2);c.fillStyle=BR[o?2:3];c.fill();f(-1,-.5);c.fillStyle=BR[o?3:5];c.fill();
    c.fillStyle=FER.encre;c.fillRect(A[0]-w-2.6,A[1]-4.4,w*2+5.2,8.8);c.fillStyle=BR[o?2:3];c.fillRect(A[0]-w-1.6,A[1]-3.4,w*2+3.2,6.8);c.fillStyle=BR[o?3:4];c.fillRect(A[0]-w-1.6,A[1]-3.4,w*2+3.2,1.7);ANCIEN.o.rivet(c,A[0],A[1]+.4,1.5)}c.restore()}
/* la petite lanterne pend à une potence rivée sur la galerie, plus jamais dans le vide quand les lampes tournent */
function crochet(c,dx,q,t,cu){const x=TX+dx+48,y=G-250,X=TX+dx+82,Y=G-262;for(const[k,w,o]of[[FER.encre,7.4,0],[FER.base,5.2,0],[FER.vif,1.4,-1.2]]){c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x,y+4+o);c.lineTo(x+16,Y-5+o);c.lineTo(X,Y-2+o);c.stroke()}ANCIEN.o.rivet(c,x+4,y+3,2.4);const b=.05*Math.sin(t*1.7)+(cu>0&&cu<2.4?.4*Math.exp(-cu*1.9)*Math.sin(cu*8):0);q.r=b;q.x=X-Math.sin(b)*40;q.y=Y+40*Math.cos(b)-1}
/* amarres et ceinture */
const AM=NV.memo(()=>{const L=[];/* par tronçons de trois maillons : des cadres serrés, sans vide */for(const[p,n]of[[[[TX-62,G-150],[TX-120,G-110],[TX-170,G-60],[TX-226,G+2]],15],[[[TX+60,G-160],[TX+128,G-104],[TX+168,G-70],[TX+232,G+2]],16]])for(let k=1;k<=n;k+=3)L.push(cuire(TX-240,G-270,480,280,c=>chaine(c,p,n,8,BRZ,k,Math.min(n,k+2))));return L}),amarres=c=>{for(const b of AM())poser(c,b)};
const attache=q=>{const s=q.sx,t=q.sy,a=q.r||0,x=-2*s,y=70*t;return[q.x+x*Math.cos(a)-y*Math.sin(a),q.y+x*Math.sin(a)+y*Math.cos(a)]};
const CP=NV.memo(()=>cuire(670,G-33,32,23,c=>plaque(c,`M676 ${G-29}L696 ${G-29}L698 ${G-14}L674 ${G-14}Z`,LAI.base,[[`M676 ${G-29}L686 ${G-29}L685 ${G-14}L674 ${G-14}Z`,LAI.clair]],null,2)));
/* la même chaîne quand le poing la tire : deux maillons cuits (face, profil), posés le long de la courbe */
const MAI=NV.memo(()=>[0,1].map(i=>cuire(-14,-9,28,18,c=>{const a=i?-6.5:-19.5,l=6.5-a;chaine(c,[[a,0],[a+l/3,0],[a+l*2/3,0],[6.5,0]],2-i,7,BRZ,2-i,2-i)}))),chaineVive=(c,p,n)=>{const M=MAI(),f=(u,k)=>{const v=1-u;return v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k]};let x=p[0][0],y=p[0][1];for(let i=1;i<=n;i++){const X=f(i/n,0),Y=f(i/n,1);c.save();c.translate((x+X)/2,(y+Y)/2);c.rotate(Math.atan2(Y-y,X-x));c.scale(Math.hypot(X-x,Y-y)/13,1);poser(c,M[i%2]);c.restore();x=X;y=Y}};
const CE=NV.memo(()=>cuire(480,G-80,230,90,c=>{chaine(c,[[500,G-58],[526,G-8],[612,G-2],[683,G-19]],15,7);plaque(c,`M676 ${G-29}L696 ${G-29}L698 ${G-14}L674 ${G-14}Z`,LAI.base,[[`M676 ${G-29}L686 ${G-29}L685 ${G-14}L674 ${G-14}Z`,LAI.clair]],null,2)})),ceinture=(c,q)=>{const m=PHG.actif()&&NV.poingD;if(m){chaineVive(c,[[500+m[0],G-58+m[1]],[526+m[0]*.6,G-8+m[1]*.45],[612,G-2],[683,G-19]],15);poser(c,CP())}else poser(c,CE());if(q){const e=attache(q);chaine(c,[[689,G-19],[752,G-2],[Math.min(812,(e[0]+752)/2+30),G-4],e],14,7)}};
/* lambeau de cape coincé sous le pied : le bleu et l'or du Veilleur. Un drap froissé, couché sur les planches : ses plis partent du pied qui le pince, son bout est arraché.
   bord haut et bord bas, du pied (0) au bout (1) ; un pli = [place, largeur, creux ou crête] */
const CAP={haut:[[34,-3],[16,-9],[-2,-15],[-20,-11],[-36,-15],[-54,-9],[-70,-12],[-86,-6],[-101,-10]],bas:[[34,3],[16,5],[-3,9],[-20,8],[-38,12],[-54,9],[-68,11],[-80,8],[-91,10]],
  bout:[[-101,-10],[-94,-5],[-108,-3],[-96,1],[-106,5],[-88,5],[-91,10]]};
const lambeau=(c,t)=>{const x=TX-150,on=(p)=>{const k=cl((10-p[0])/110);return[p[0],p[1]+k*k*(p[1]<2?3:1)*Math.sin(t*1.6+p[0]*.03)]},H=CAP.haut.map(on),B=CAP.bas.map(on),Z=CAP.bout.map(on),
   co=(L,f)=>{f?c.moveTo(...L[0]):c.lineTo(...L[0]);for(let i=1;i<L.length-1;i++)c.quadraticCurveTo(L[i][0],L[i][1],(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2);c.lineTo(...L[L.length-1])},
   tr=()=>{c.beginPath();co(H,1);for(const p of Z.slice(1,-1))c.lineTo(...p);co([...B].reverse());c.closePath()},en=(k,v)=>{const i=k*(H.length-1),j=Math.min(H.length-2,i|0),f=i-j,a=[lp(H[j][0],H[j+1][0],f),lp(H[j][1],H[j+1][1],f)],b=[lp(B[j][0],B[j+1][0],f),lp(B[j][1],B[j+1][1],f)];return[lp(a[0],b[0],v),lp(a[1],b[1],v)]},
   /* un pli : une langue qui naît au pied, s'ouvre et meurt avant le bout */pli=(k0,k1,v0,v1,l,col)=>{const U=[],D_=[];for(let i=0;i<=8;i++){const f=i/8,k=lp(k0,k1,f),v=lp(v0,v1,f)+.07*Math.sin(f*7+v0*9),w=l*Math.sin(PI*Math.pow(f,.7));U.push(en(k,v-w));D_.unshift(en(k,v+w))}c.fillStyle=col;c.beginPath();co(U,1);co(D_);c.fill()};
  c.save();c.translate(x,G);
  /* son ombre sur les planches */c.save();c.translate(-3,4);tr();c.fillStyle='rgba(2,6,14,.5)';c.fill();c.restore();
  tr();c.fillStyle='#1d2558';c.fill();c.save();c.clip();
  pli(0,1,.12,.1,.17,'#37437f');pli(.04,.72,.62,.74,.15,'#2c3870');pli(0,.98,.34,.42,.10,'#0f1538');pli(.1,.84,.9,.93,.12,'#0f1538');pli(.3,1,.62,.60,.07,'#121a42');
  pli(.05,.66,.10,.05,.06,'#5a69ae');pli(.42,.98,.22,.17,.05,'#6d7cbd');pli(.12,.5,.6,.66,.045,'#46549a');
  /* sous le pied, il s'enfonce dans l'ombre */const g=c.createLinearGradient(-26,0,16,0);g.addColorStop(0,'rgba(6,8,22,0)');g.addColorStop(1,'rgba(6,8,22,.8)');c.fillStyle=g;c.fillRect(-26,-24,70,44);c.restore();
  /* le galon, cousu au bord, arraché avec le bout : il suit la déchirure et s'interrompt */c.save();tr();c.clip();c.lineJoin='round';c.lineCap='round';for(const[a,b]of[[0,3],[4,6]])for(const[w,col,o]of[[5,'#2e2430',.5],[3.4,'#7d6844',0],[1,'#bda36c',.6]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=a;i<=b;i++)i===a?c.moveTo(Z[i][0]+2.4,Z[i][1]+o):c.lineTo(Z[i][0]+2.4,Z[i][1]+o);c.stroke()}c.restore();
  c.restore()};
/* pièces du phare, de l'arrière vers l'avant */
const mt=(c,pose,n,p)=>{const q=pose[n];if(q)NV.mettre(c,NV.piece(p||n)||{nom:p||n},q)};
const FIXE=new Set(['ancre','piedL','piedR','brasLB','harpon','poing','t0']);
const AR=['ancre','piedL','harpon'];
NV.lampeOuv=(s,t,i)=>{let o=.34;for(const B of s.cast||[])if(B.side===i){const p=B.pre??.7;o=Math.max(o,lp(.34,1,es(S01(t,B.ts-p,p*.9))*(1-S01(t,B.ts+B.D,.5))));if(t<B.ts&&t>B.ts-p)o=Math.min(o,lp(.34,.86,S01(t,B.ts-p,p)))}
  for(const V of s.vise||[])if(V.side===i){const a=V.a??V.h-.95,k=S01(t,a,Math.max(.1,V.h-a)),sh=t<V.h?.06*Math.sin(t*50)*k:0;o=Math.max(o,lp(.34,1,k*k*(1-S01(t,V.h+.08,.4)))+sh)}return cl(o)};
/* la Sans-Fond tient ses lampes : un bras sort de la galerie, s'enroule autour de la console puis serre la cloche de la lampe. ph 0 : tours de derrière, 1 : devant la console, 2 : devant la cloche */
NV.etreinte=(c,q,xa,ya,xb,yb,ph)=>RIP.etr(NV,PHG,ANCIEN,c,q,xa,ya,xb,yb,ph);
/* le morceau déboîté : le coup le chasse hors de l'axe (la lumière du fût paraît dans la fente), un bras de la Sans-Fond l'agrippe et le tire d'un coup sec à sa place. Temps en secondes */
const DB={sort:.09,pend:.50,cale:.80,bras:.10,prise:.44,lache:.98,fin:1.36},ZO=['mi','haut','bas'];let dbT=-9,dbN=-1,dbZ='mi';
const deboite=(u)=>{if(u<0||u>1.3)return 0;if(u<DB.sort){const k=u/DB.sort;return 1-(1-k)*(1-k)*(1-k)}if(u<DB.pend)return 1+.13*Math.sin((u-DB.sort)*21)*Math.exp(-(u-DB.sort)*5);if(u<DB.cale){const k=(u-DB.pend)/(DB.cale-DB.pend);return 1+.10*Math.sin(Math.min(1,k*2.4)*PI)-k*k*k}const w=u-DB.cale;return-.16*Math.sin(w*30)*Math.exp(-w*11)};
const MORC={mi:{n:['t2','rR1','rR2','cage','tete','veilleuse'],dx:32,r:.06,py:-206,lamp:1},bas:{n:['t1','rL2','rR0'],dx:36,r:-.055,py:-130},haut:{n:['tete'],dx:34,dy:-20,r:.40,py:-318}};
const zoneDe=s=>OU[s.ripSp]&&s.riposte?OU[s.ripSp]:null;
function deplace(pose,LQ,k,M){const a=M.r*k,co=Math.cos(a),si=Math.sin(a),f=q=>{const x=q.x-TX,y=q.y-(G+M.py);q.x=TX+x*co-y*si+M.dx*k;q.y=G+M.py+x*si+y*co+(M.dy||0)*k;q.r=(q.r||0)+a};for(const n of M.n)if(pose[n]&&Math.abs(pose[n].x-TX)<100)f(pose[n]);if(M.lamp)for(let i=0;i<2;i++)f(LQ[i])}
/* le bras qui remet en place : il sort du fût (de la lanterne pour la cloche), passe devant le morceau, crochète son bord droit, tire, relâche */
const NR=30,RP=new Float32Array(NR*2);
function remet(c,t,u,k,z){if(u<DB.bras||u>DB.fin)return;const E=NV.eveil*(u<DB.prise?eio(cl((u-DB.bras)/(DB.prise-DB.bras))):1-eio(cl((u-DB.lache)/(DB.fin-DB.lache))));if(E<.06)return;const ten=S01(u,DB.pend-.06,.12)*(1-S01(u,DB.cale,.14)),D=MORC[z].dx*k;
  const Q=z==='haut'?[[TX-34,G-300],[TX-104,G-352-8*ten],[TX-30+D*.6,G-372],[TX+52+D,G-338]]:z==='mi'?[[TX-66,G-158],[TX-158+22*ten,G-226],[TX-30+D*.5,G-246+10*ten],[TX+76+D,G-207]]:[[TX-114,G-88],[TX-206+26*ten,G-142],[TX-40+D*.5,G-176+12*ten],[TX+100+D,G-121]];
  const m=20,q=NV.courbe(Q,NR,5*(1-ten),7,t*9,NV.tampon()),n=NR,at=f=>{const x=f*(NR-1),i=Math.min(NR-2,x|0),r=x-i;return[lp(q[i*2],q[i*2+2],r),lp(q[i*2+1],q[i*2+3],r)]};
  for(let i=0;i<m;i++){const p=at(E*i/(m-1));RP[i*2]=p[0];RP[i*2+1]=p[1]}const x=RP[m*2-2],y=RP[m*2-1],an=Math.atan2(y-RP[m*2-3],x-RP[m*2-4]),b=NV.pousse(x,y,an,34*E+10,n-m+1,v=>2.2+3.2*v*E+.3*Math.sin(t*8));for(let i=1;i<=n-m;i++){RP[(m-1+i)*2]=b[i*2];RP[(m-1+i)*2+1]=b[i*2+1]}
  NV.tentacule(c,RP,n,z==='haut'?17:21,3,{v:-1,pw:1.5,rond:1,ep:v=>1-.10*ten*Math.sin(PI*v)})}
/* V = {pose, LQ, s, t, corps, assise, voile, nuit, bas, sansBras} */
NV.tour=(c,t,s,V)=>{const{pose,LQ,nuit,bas}=V,lum=(1-nuit)*(1-bas);NV.tT=t;NV.thT=LQ.th+NV.spin;let dx=(pose.cage?pose.cage.x:TX)-TX;const th=LQ.th+NV.spin;
  /* il se dresse (dernier assaut) : les étages se déploient comme une longue-vue, le cœur de lumière paraît entre eux */
  const lv=.24*NV.leve;if(lv){for(const n in pose)if(!FIXE.has(n)){const h=G-pose[n].y;pose[n].y-=h*lv*(n==='brasLH'||n==='brasRH'?.45:1)}for(let i=0;i<2;i++)LQ[i].y-=284*lv}
  /* coup reçu : rien ne bascule. Le socle, les pieds, l'ancre, les chaînes et le tissu tiennent ; les anneaux tintent l'un après l'autre, les étages se tordent d'un cran et reviennent, les lampes balancent au bout de leur bras, la cloche oscille dans ses griffes */
  const cu=gt-S.bossFlash,ec=(d,k)=>{const u=cu-d;return u<=0||u>2?0:Math.exp(-u*k)},on=(d,k,w)=>{const u=cu-d;return ec(d,k)*Math.sin(u*w)};NV.tord=cu>=0&&cu<2?on(0,3.2,10):0;NV.serre=cu>=0&&cu<1.4?Math.sin(Math.min(1,cu*4)*PI/2)*Math.exp(-cu*2.6):0;
  if(cu>=0&&cu<2){['rL0','rL1','rL2','rR0','rR1','rR2'].forEach((n,i)=>{const q=pose[n];if(q&&Math.abs(q.x-TX)<20){q.y-=4.5*Math.abs(on(.03*i,5,21));q.r=(q.r||0)+(i%2?1:-1)*.035*on(.03*i,4.5,24)}});
    if(pose.tete&&Math.abs(pose.tete.x-TX)<30){const q=pose.tete,a=.075*on(.04,2.6,13);q.r=(q.r||0)+a;q.x+=28*a;q.y-=5*Math.abs(on(.02,5,16))}}
  /* un morceau se déboîte : celui que le contre a frappé ; sans contre, chacun son tour */
  if(S.bossFlash!==dbT){dbT=S.bossFlash;dbN++;dbZ=zoneDe(s)||ZO[dbN%3]}let zq=dbZ;if(zq==='haut'&&!(pose.tete&&Math.abs(pose.tete.x-TX)<60))zq='bas';const kd=cu<DB.fin?deboite(cu):0;if(kd){deplace(pose,LQ,kd,MORC[zq]);if(pose.cage)dx=pose.cage.x-TX}
  PHG.tour(c,s,pose,LQ);if(!RIP.f())PHC.tour(c,s,pose,LQ);const cf=cu>=0&&cu<.9?1-S01(cu,.25,.65):0;NV.flash=!PHC.joue()&&cu>=0&&cu<.16?1-cu/.16:0;
  for(let i=0;i<2;i++){const q=LQ[i],bl=on(.02+.05*i,2.7,11+i*2)*(i?-1:1);q.r+=.20*bl;q.y+=5*bl;q.bat=cu>=0&&cu<2?-.7*on(.08,2.2,9+i):0;q.ouv=NV.lampeOuv(s,t,i);if(cf>0)q.ouv*=1-.85*cf;q.feu=s.eteinte&&s.eteinte(t,i)?0:RPR.allum('lampe')}
  amarres(c);
  const axe=(q)=>{const yb=(pose.cage?pose.cage.y:G-286)+38+8*q.z,xa=TX+dx+(q.z<0?33:42)*Math.sin(q.al),r=q.r,my=(27-60*((q.sx+q.sy)/2)*(.42+.58*Math.abs(Math.sin(q.al))))*1,xb=q.x-Math.sin(r)*my*.86,ybb=q.y+Math.cos(r)*my*.86;return[xa,yb-26,xb,ybb]},cons=(q)=>{const a=axe(q);NV.etreinte(c,q,...a,0);NV.console_(c,...a,q.z);NV.etreinte(c,q,...a,1)};
  const lam=(q,i)=>{NV.lampe(c,q,q.ouv,q.feu*(1-bas*.5));/* la bouche reste devant le bras */const av=Math.cos(q.al)>=-.12;c.save();if(av){const s=(q.sx+q.sy)/2,y=27*q.sy,R=38.5*s;c.beginPath();c.rect(q.x-300,q.y-300,600,600);c.ellipse(q.x-y*Math.sin(q.r),q.y+y*Math.cos(q.r),R,R*(.26+.6*Math.abs(Math.cos(q.al))),q.r,0,TAU);c.clip('evenodd')}NV.etreinte(c,q,...axe(q),2);c.restore()};
  /* lampe au repos : elle ne bouge pas, un calque ; dès qu'elle pivote ou s'ouvre, dessin direct */
  const duo=(q,i)=>NV.lot('lampe'+i,c,[q.x*8,q.y*8,q.r*900,q.al*250,q.sx*400,q.ouv*120,q.feu*(1-bas*.5)*60,dx*8,(q.bat||0)*60,NV.eveil*40,(pose.cage?pose.cage.y:0)*4,PHG.actif()&&NV.gorge?NV.gorge.p*200:0],q.x-(q.x>TX+dx?128:62),q.y-62,190,124,k=>{const o=c;c=k;try{cons(q,i);lam(q,i)}finally{c=o}});
  for(let i=0;i<2;i++)if(LQ[i].z<-.08){duo(LQ[i],i)}
  helice(c,t,false,dx);
  lambeau(c,t);
  /* étage du haut déboîté : le haut du fût part avec lui */const hausse=zq==='mi'&&Math.abs(kd)>.02,suit=zq==='mi'?28*kd:0;
  /* pieds, bras, harpon, ancre, fût et premier étage ne bougent pas : un seul calque */
  const ann=(c,n)=>{if(pose[n])NV.mettre(c,{nom:'anneau'},pose[n])},etages=(id,N,y,h)=>NV.lot(id,c,NV.clePose(pose,N),TX-155,y,310,h,c=>{/* l'ombre de la cloche du dessus sur l'anneau qu'elle coiffe */if(id!=='bas')RPR.coiffeP(c,pose,id==='mi'?'t1':'t2');if(id==='mi'){mt(c,pose,'t1','t1f');mt(c,pose,'t2','t2d')}else mt(c,pose,...(id==='bas'?['t1','t1d']:['t2','t2f']));RPR.assis(c,pose[{bas:'rL0',mi:'rL2',hauts:'rR1'}[id]]);for(const n of N)if(n[0]==='r')ann(c,n)});
  NV.lot('pieds',c,NV.clePose(pose,AR),TX-250,60,570,G-28,c=>{for(const n of AR){const pl=n==='ancre'&&pose.ancre&&Math.abs(pose.ancre.y-G+104)<30;if(pl){c.save();c.beginPath();c.rect(TX-100,-200,500,G+203);c.clip()}mt(c,pose,n,n==='piedL'?'pied':n);if(pl)c.restore();if(n==='ancre'&&pose.ancre)V.assise(c,pose.ancre)}});
  
  NV.lot('socle',c,[...NV.clePose(pose,['piedR','t0']),lv*300,hausse?1:0],TX-160,G-290,350,330,c=>{mt(c,pose,'piedR','pied');
  if(lv){c.save();c.translate(0,G);c.scale(1,1+lv);c.translate(0,-G)}if(hausse){c.save();c.beginPath();c.rect(TX-90,G-218,180,240);c.clip()}fut(c);if(hausse)c.restore();if(lv)c.restore();RPR.semelle(c,pose.t0);mt(c,pose,'t0','t0f')});etages('bas',['t1','rL0','rL1'],G-160,120);
  const et=(n)=>{if(pose[n])vifEtage(c,pose[n],n,t,lum*RPR.allum(n))},an=(n,k)=>{const q=pose[n];if(!q)return;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx*.5,q.sy*1.25);rivets(c,0,60,-.12,14,ROT[k](t)*1.5+1,2.7);c.restore()};
  et('t0');an('rL0','t1');an('rL1','t0');brasDroit(c,t);etages('mi',['t1','t2','rL2','rR0'],G-250,190);et('t1');an('rL2','t2');an('rR0','t1');c.save();c.translate(suit*1.07,suit*-.5);if(NV.eveil<1||!PHC.gauche(c,t,s,V)&&!PHG.gauche(c,t))NV.brasGauche(c,t,s,V);c.restore();etages('hauts',['t2','rR1','rR2'],G-310,190);et('t2');an('rR1','t0');an('rR2','t2');
  /* les brèches des étages sont dans la fonte : le bras qui serre passe devant */RIP.plaiesPh(c,pose,1);PHG.monte(c,LQ);helice(c,t,true,dx);
  /* les deux bras serrent la tour : épaule boulonnée sur la fonte ; la main gauche tient le harpon, la droite s'appuie au quai */
  if(zq!=='haut')remet(c,t,cu,kd,zq);/* sa racine sort de derrière l'épaule ou le coude */
  /* l'épaule pèse sur la tour : son ombre d'abord */for(const n of['brasLH','brasRH'])if(pose[n])RPR.ombrePiece(NV,c,n,pose[n]);
  mt(c,pose,'brasLH');mt(c,pose,'brasLB');
  NV.lot('poing',c,NV.clePose(pose,['brasRH','poing']),TX+30,G-225,220,250,c=>{mt(c,pose,'brasRH');mt(c,pose,'poing')});clous(c,t,s,suit);
  plateau(c,dx,th);
  /* la lanterne du sommet : verre, la Sans-Fond dedans, colonnes qui tournent */
  if(pose.cage){const q=pose.cage;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx,q.sy);{const b=NV.piece('cageFond');c.drawImage(b.img,b.ox,b.oy,b.w,b.h)}NV.colonnes(c,th,false);c.save();c.beginPath();c.rect(-41,-40,82,78);c.clip();NV.cale('cage',c,-41,-40,82,78,V.corps,s.riposte||(gt-S.bossFlash<1)||s.gueule?null:'r');c.restore();
    c.save();c.beginPath();c.rect(-40,-37,80,72);c.clip();c.globalAlpha=.16;c.fillStyle='#eafeff';const g=((th*20+t*7)%150+150)%150-75;for(const[o,w]of[[0,9],[14,3]]){c.beginPath();c.moveTo(g+o,40);c.lineTo(g+o+w,40);c.lineTo(g+o+w+26,-40);c.lineTo(g+o+26,-40);c.fill()}c.restore();
    c.globalAlpha=1;{const z=NV.piece('roue');c.save();c.beginPath();c.rect(-41,-38,82,76);c.clip();for(const[x,y,k,d]of[[-27,22,.86,1],[26,25,.78,-1.1]]){lueur(c,x,y,38,'190,248,255',RPR.allum('cage'));c.save();c.translate(x,y);c.rotate(ROT.t1(t)*d*1.4+x);c.scale(k,k);c.drawImage(z.img,z.ox,z.oy,z.w,z.h);c.restore()}c.restore()}NV.cageAvant(c,th);c.restore()}
  if(pose.tete){mt(c,pose,'tete');vifTete(c,pose.tete,th,t,s.ripSp&&OU[s.ripSp]==='haut'&&s.riposte?S01(t,s.riposte-.5,.4)*(1-S01(t,s.riposte+.1,.5)):0);const q=pose.tete;lueur(c,q.x-Math.sin(q.r||0)*34,q.y+Math.cos(q.r||0)*34,46,'255,190,104',.32*(1-nuit))}
  if(pose.cage)griffes(c,pose.cage,pose.tete,th);
  if(zq==='haut'&&pose.cage&&cu<DB.fin){/* il sort de derrière la lanterne, passe devant la cloche */const g=pose.cage;c.save();c.beginPath();c.rect(0,-300,1400,1300);c.rect(g.x-47*g.sx,g.y-44*g.sy,94*g.sx,90*g.sy);c.clip('evenodd');remet(c,t,cu,kd,zq);c.restore()}
  /* il se recale : un claquement de fonte, deux éclats au joint */
  {const u=cu-DB.cale;if(u>0&&u<.22&&kd!==null){const k=1-u/.22,y=G+({mi:-206,bas:-112,haut:-318})[zq],w=zq==='haut'?54:zq==='mi'?70:98;for(const sg of[-1,1]){lueur(c,TX+sg*w,y,30*k+6,'255,214,150',.7*k);eclat(c,TX+sg*(w+14*u/.22),y,15*k,'#fff1cf',sg*.3)}}}
  RIP.plaiesPh(c,pose,2);if(pose.veilleuse&&pose.cage&&Math.abs(pose.veilleuse.x-TX-80)<30)crochet(c,dx,pose.veilleuse,t,cu);
  mt(c,pose,'veilleuse');
  for(let i=0;i<2;i++)if(LQ[i].z>=-.08){duo(LQ[i],i)}
  ceinture(c,pose.ancre);
  if(nuit>0)V.voile(nuit);
  for(let i=0;i<2;i++){const q=LQ[i];if(q.z>=-.12&&q.feu){const m=V.bouche(q);if(!i)NV.bouche0=m;lueur(c,m[0],m[1],34+34*q.ouv,'150,244,255',(.3+.35*q.ouv)*(1-bas*.6)*RPR.allum('lampe'))}}
  lueur(c,TX+dx,G-282*(1+lv),96,CY,.22*lum*RPR.allum('cage'));
  if(NV.flash>0)for(const n of['ancre','piedL','brasLH','brasLB','harpon','t0','t1','t2','brasRH','poing','cage','tete'])if(pose[n])NV.blanc(c,n==='piedL'?'pied':n==='cage'?'cageFace':/^t\d/.test(n)?n+'f':n,pose[n],.42*NV.flash);NV.flash=0};
/* contre de l'anneau, voir sorts.js */NV.ROT=ROT;NV.lambeau=lambeau;
/* ce que le combat dessine sur chaque pièce, prêté aux cinématiques (40-phare-matiere.js) */
{const K_={TX,G,ROT,vifEtage,vifTete,plateau,griffes,crochet,rivets,fut};NV.vifP=(c,p,q)=>RPR.matP(K_,NV,c,p,q);NV.futP=(c,n,q)=>RPR.fut(K_,c,n,q);NV.consP=(c,d)=>RPR.consP(NV,c,d);NV.griffP=(c,g,q)=>griffes(c,g,q,NV.thT||0);NV.rouesP=(c,p,q)=>RPR.rouesP(K_,NV,c,p,q)}

/* forme II : la chaîne s'arrête à la jambe (l'ancre vole avec la ronde) */
NV.ceinture2=c=>{ceinture(c,null);chaine(c,[[689,G-19],[740,G-2],[790,G-6],[828,G-30]],10,7)};NV.NB=NB;
/* l'épave de l'Ancien, telle que la fin de la phase II la laisse ; puis chaque pièce part de la place qu'elle y occupe (repère du Phare) */
const EPAVE={t0:[4,-14,-.05,.96],t1:[0,-42,-.07,.94],t2:[-4,-72,-.1,.92],tete:[-68,-145,-.55,1],cage:[-18,-66,-.1,.94],poing:[138,-35,-.43,1.05],brasRH:[95,-105,-.39,1],epL:[-243,58,-1.66,1.1],epR:[190,44,1.72,1.3],harpon:[-262,18,1.118,1],brasLB:[-125,62,1.04,1],brasLH:[-60,52,.54,1],ancre:[140,21,-.25,1],veilleuse:[30,44,.3,1],piedL:[-112,-4,0,1],piedR:[88,-2,0,1.05],yL:[-60,-124,-.1,1],yR:[60,-128,.1,1],cape:[-196,8,1.4,.8]};
const AU_SOL=new Set(['ancre','harpon','epL','epR','brasLB','brasLH','poing','veilleuse']);
NV.epave=(n,E)=>{const q=EPAVE[n];if(q)return{x:q[0],y:q[1],r:q[2],sx:q[3]*(E.sx<0?-1:1),sy:q[3]};/* anneaux : les cercles des jambes, cachés sous la jupe */const i=+n[2]||0,d=n[1]==='L'?-1:1;return{...E,x:d*(38+i*8),y:-10-i*6,r:0}};
NV.auSol=n=>AU_SOL.has(n);
NV.dessineEpave=(c,t)=>{const v=S01(t,1.9,1.6);c.save();c.translate(TX-700+Math.sin(t*47)*v*2.4,G-GY+Math.sin(t*39)*v*1.7);CA.epave();c.restore()};
})();
