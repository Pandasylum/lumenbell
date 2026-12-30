/* ---------- le Premier et le sommet : ses gestes, son manteau, ses quatre sorts, ses rages ----------
   Fabriqué par tools/c7_premier.py d'après les planches validées (docs/planches/src-c7-p2), ne pas retoucher ici. */
const C7P=(()=>{'use strict';
const P_={};
const O_={toile_:()=>document.createElement('canvas'),calque_:(...a)=>LB.cacheLayer(...a),vu_:e=>e,guide_:f=>LB.esprit.guide(f),FERME_:1,LARGE_:[-190,-160,1340,740],VOILE_:.2},{FERME_,LARGE_}=O_,K_=C7K_(O_,['S7','UM','LI','SL','VIF','FIN','M6','EF','MA','ARM','IMP_','MA_','EA','US_']);
const {K6,D6,K7,BR7,PR,UM_DH,NB,OM,EB,US,CL7}=K_;
const S7=(()=>{const {T,TAU,cl,lp,rn,lg,poly,piece,galon}=K6,
 {TISSU}=K7,
 W=960,
 H=540,
 AI=170,
 F={};
const met=(c,L,dx,dy)=>c.drawImage(L,-AI+(dx||0),dy||0,W+2*AI,H);
const LU=[785,214],
 CX=785;
const NAC=['#26305f','#4c5890','#8791bd','#c0c1d6','#e9e0de','#fff8ec'];
const HN=40,
 nue=(z,sd,b,h,larg,lx)=>LB.cacheLayer(1500,h+HN,C7C.trace_16(HN,LU,NAC,b,h,larg,lx,sd,z),{jet:true,k:1.300});
const CO=[[-40,376,.62,'VI',1],[262,358,.5,'I',1],[348,342,.4,'II',0],[568,338,.42,'III',1],[892,344,.44,'V',0],[455,340,.4,'IV',0]];
const arc=(x,w,yb,yn,ys)=>new Path2D(`M${x-w} ${yb}L${x-w} ${yn}Q${x-w} ${lp(yn,ys,.62)} ${x} ${ys}Q${x+w} ${lp(yn,ys,.62)} ${x+w} ${yn}L${x+w} ${yb}Z`);
const PROF=y=>{const u=y/214;return u<.1?38+u*120:u<.62?lp(50,74,(u-.1)/.52)+6*Math.sin((u-.1)/.52*Math.PI)*-.6:74+44*Math.pow((u-.62)/.38,1.700)};
const sonne=C7C.sonne_2(F,PROF,T,TAU,lg);
function toile(c,t,o){const w=66,h=107;c.save();c.beginPath();c.rect(-w,-h,2*w,2*h);c.clip();c.drawImage(F.toile,-w,-h,2*w,2*h);c.translate(17,146);PR.premier(c,0,0,t,{s:.94,cr:'nuit',j:1,sansC:1,vent:.15,h:[-14,-108],lev:.35,a:.06,mn:1,...o});c.restore();c.save();c.beginPath();c.rect(-w,-h,2*w,2*h);c.clip();c.drawImage(F.vernis,-w,-h,2*w,2*h);c.restore()}
const CADRES={};
const cadre=C7C.cadre(CADRES,T,cl);
const oriflamme=(c,x,y,w,h,t,ph,v)=>{const vt=SL.vent||[0,0],ra=VIF.rafale(t/.8-ph*.5);t+=vt[1]*7;const X=(u,s)=>x+s*w/2*(1-.18*vt[0]*u)+Math.sin(t*1.250+ph-u*3.400)*(12+10*vt[0]+5*ra)*u*u+u*u*(16-62*vt[0]+20*ra),Y=u=>y+h*u,BAS=1+24/h,N=26,
    onde=u=>Math.cos(t*1.250+ph-u*3.400)*Math.min(1,u),pd=u=>.12*Math.sin(t*1.250+ph-u*3.400)*Math.min(1,u),
    bord=(f,a,b)=>{const P=[];for(let i=0;i<=N;i++){const u=a+(b-a)*i/N;P.push([X(u,f(u)),Y(u)])}return P},
    pan=(f,g,col)=>poly(c,bord(f,0,BAS).concat(bord(g,0,BAS).reverse()),col),
    ton=(r,k)=>lg(c,0,y,0,Y(BAS),Array.from({length:9},(_,i)=>[i/8,T(r,k+onde(BAS*i/8)*.16)])),
    DE=[[1,10],[.5,5],[0,16],[-.5,5],[-1,22]],PL_=[[-.62,-.2,.13],[.2,.52,.1]];
  c.save();c.beginPath();const S=bord(()=>1,0,1+DE[0][1]/h).concat(DE.slice(1,4).map(([s,d])=>[X(1+d/h,s),Y(1+d/h)]),bord(()=>-1,0,1+DE[4][1]/h).reverse());S.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();
  pan(()=>-1.1,()=>1.1,ton('ivoire',v));pan(()=>-1.1,()=>-.5,ton('ivoire',v-.16));
  /* deux plis souples, qui vont jusqu'aux pointes */for(const [a,b,o] of PL_)pan(u=>a+pd(u),u=>b+pd(u)-.1*u,`rgba(40,40,84,${o})`);
  pan(()=>.86,()=>1.1,ton('nuit',.46));pan(()=>-1.1,()=>-.86,ton('nuit',.34));c.restore();
  /* l'emblème tissé dedans : il suit la même onde que l'étoffe */
  {const k=w/22;LB.tisse(c,TISSU,(a,b)=>{const u=.42+b*k/h,s=a*k*2/w,d=pd(u);let l=onde(u)*.3;for(const [p,q,o] of PL_)if(s>p+d&&s<q+d-.1*u)l-=o*1.3;return[X(u,s),Y(u),l]},{...TISSU,w:1.3*k})}galon(c,[[x-w*.66,y],[x+w*.66,y]],4,.5,'fer')};
const fond=C7C.fond_3(AI,CO,CX,D6,F,HN,K7,TAU,met);
function avant(c,t){const r=rn(51);for(let i=0;i<44;i++){const x=-AI+((r()*1300+t*(5+r()*9))%1300),y=((r()*H-t*(2+r()*5))%H+H)%H,z=.7+r()*1.700,s=.5+.5*Math.sin(t*(1+r())+i),q=Math.max(0,1-Math.abs(x-CX)/520);c.fillStyle=`rgba(255,248,232,${(.12+.6*q)*s})`;c.fillRect(x+Math.sin(t*.6+i)*9,y,z,z)}
  D6.brume(c,500,34,.1,t*9,'210,215,240',5)}
function init(){}
return{nue,HN,CO,init,fond,avant,sonne,cadre,toile,oriflamme,F,LU,arc,CO}})();
const UM=(()=>{const {T,piece,cale,coude,lueur,cligne,tic,TAU,cl,ez,lp,rn,poly,ligne,etoffe}=K6;
const Q={},
 X0=785,
 Y0=468;
K6.R.nuit=['#030207','#0a0814','#171428','#2d2947','#565279','#a3a2cb','#f6f6ff'];
K6.R.toile=['#25232e','#4b4854','#77747f','#a6a4aa','#d3d1d2','#f1f0ee','#ffffff'];
const lis=(A,i,u)=>{const g=k=>A[Math.max(0,Math.min(A.length-1,k))],a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);return .5*(2*b+(d-a)*u+(2*a-5*b+4*d-e)*u*u+(3*b-a-3*d+e)*u*u*u)};
const cont=C7C.cont(lis);
const tr=L=>'M'+L.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
const ferme=P=>{const n=P.length,L=[];for(let i=0;i<n;i++)for(let k=0;k<7;k++){const u=k/7,g=j=>P[(i+j+n)%n],f=q=>.5*(2*g(0)[q]+(g(1)[q]-g(-1)[q])*u+(2*g(-1)[q]-5*g(0)[q]+4*g(1)[q]-g(2)[q])*u*u+(3*g(0)[q]-g(-1)[q]-3*g(1)[q]+g(2)[q])*u*u*u);L.push([f(0),f(1)])}return L};
const fus=C7C.fus(T,lp);
const ride=(c,x,y,a,l,k,v)=>{const u=Math.cos(a)*l,w=Math.sin(a)*l,P=[[x-u,y-w],[x-w/l*k,y+u/l*k],[x+u,y+w]];ligne(c,P,T('nuit',.03,.62),1.3);ligne(c,P.map(p=>[p[0]+.9,p[1]+1.3]),T('nuit',v+.3,.4),.7)};
const pores=(c,r,n,x,y,w,h)=>{for(let i=0;i<n;i++){const X=x+r()*w,Y=y+r()*h,z=.5+r()*.8;c.fillStyle=T('nuit',.02,.7);c.beginPath();c.arc(X,Y,z,0,TAU);c.fill();c.fillStyle=T('nuit',.66,.32);c.fillRect(X-.3,Y+z,.9,.5)}};
const perle=(c,x,y,z,s)=>{c.fillStyle=T('nuit',.04);c.beginPath();c.ellipse(x+.7,y+1,z*1.25,z,0,0,TAU);c.fill();c.fillStyle=T('nuit',.38);c.beginPath();c.ellipse(x,y,z,z*.82,0,0,TAU);c.fill();c.fillStyle=T('nuit',.78,.8);c.beginPath();c.ellipse(x+s*z*.35,y-z*.25,z*.34,z*.26,0,0,TAU);c.fill()};
const veine=(c,r,x,y,a,n,l)=>{const L=[[x,y]];for(let k=0;k<n;k++){a+=(r()-.5)*.95;x+=Math.cos(a)*l;y+=Math.sin(a)*l;L.push([x,y]);if(k===1||k===3){const b=a+(r()<.5?-.8:.8);ligne(c,[[x,y],[x+Math.cos(b)*l*.7,y+Math.sin(b)*l*.7],[x+Math.cos(b+.3)*l*1.3,y+Math.sin(b+.3)*l*1.3]],'rgba(150,128,222,.26)',.7)}}ligne(c,L,'rgba(14,9,32,.5)',2.3);ligne(c,L,'rgba(156,134,228,.25)',.9)};
const entaille=(c,x,y,z,v)=>{const P=[[x,y],[x+z*.6,y+z*.5],[x+z,y+z*1.5]];ligne(c,P,T('nuit',.02,.85),1.6);ligne(c,P.map(p=>[p[0]+1.1,p[1]]),T('nuit',v+.36,.6),.7)};
const avale=C7C.avale(T,TAU,fus,lp,poly);
const corne=C7C.corne(T,cont,entaille,ligne,piece,poly,tr);
const jour=(c,a,d,v)=>{/* jour.mat : la pièce est cuite sans son fil de lumière */if(jour.mat)return;const w=c.canvas.width,h=c.canvas.height,m=document.createElement('canvas'),k=c.getTransform().a;m.width=w;m.height=h;const x=m.getContext('2d');x.drawImage(c.canvas,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#dfe3f2';x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out';v?x.drawImage(c.canvas,0,-v*(d||2)*k):x.drawImage(c.canvas,-(d||2)*k,(d||2)*.25*k);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=a;c.drawImage(m,0,0);c.restore()};
const TORS=[[[2,60],[-2,-20],[2,-110],[2,-205],[-4,-286],[-10,-318]],[128,78,62,104,116,86]];
const torse=C7C.torse(TORS,avale,cale,cont,corne,entaille,fus,jour,perle,piece,pores,ride,rn,tr,veine);
const bras=C7C.bras_3(T,cale,cont,corne,entaille,fus,jour,ligne,piece,pores,ride,rn,tr,veine);
const TETE=ferme([[-20,72],[-46,44],[-57,2],[-50,-44],[-22,-82],[24,-97],[76,-84],[112,-48],[118,-14],[84,4],[56,30],[30,62],[4,80]]);
const tete=C7C.tete_2(T,TAU,TETE,avale,cale,entaille,fus,jour,perle,piece,pores,ride,rn,tr,veine);
const cour=C7C.cour(cale,corne,jour,piece);
const globeO=()=>cale(104,104,52,52,c=>LB.oeil.globe(c,0,0,40,{tons:['#a99bc9','#6d5b98','#33265a','#0d081c'],r:25,veines:17,fourche:1,veine:'rgba(58,16,78,.62)'}),4),
 irisO=()=>cale(64,64,32,32,c=>{LB.oeil.iris(c,0,0,25,T,{trou:.6,n:74});LB.oeil.eclipse(c,0,0,14.5,T)},4.5);
const etat=C7C.etat(cl,ez,tic);
const LIB=C7C.LIB(X0,Y0,lp);
const paume=s=>{const r=s.roi,b2=Math.sin(s.t*1.05-.7),P=s.prise?[546,26]:[404+44*(1-s.mar)+34*s.son+46*r,(140+UM_DH)-60*(1-s.mar)-30*s.son+b2*3-64*r];return[P,s.prise?[580,36]:[P[0]+lp(34,24,r),P[1]+lp(-22,34,r)]]};
const doigts=C7C.doigts(UM_DH,lp,paume,tic);
const premier=C7C.premier(K6,T,TAU,cl,cont,coude,doigts,etoffe,ligne,lp,lueur,piece,tr);
const PUITS=[X0,462,214,32];
const rot=C7C.rot(T,cale,ferme,ligne,piece,pores,ride,rn,tr);
const epau=C7C.epau(cale,ferme,fus,piece,pores,ride,rn,tr);
const fente=C7C.fente_3(LIB,TAU,cligne);
const init=C7C.init_3(Q,bras,cour,epau,globeO,irisO,rot,tete,torse);
return{fente,init,etat,premier,PUITS,tr,X0}})();
const SL=(()=>{const {T,TAU,cl,lp,rn,lg,poly,chaine,lueur}=K6,
 AI=170,
 VX=785,
 HY=330,
 DC=1100,
 R0=820,
 HS=300,
 Q={};
let VOY=0;
const SCEAU=.932,
 glisse=s=>VOY*(1-s/SCEAU);
const pj=(X,h,Z)=>{const s=DC/(DC-Z);return[VX+(X-VX)*s+glisse(s),HY+(132-h)*s,s]},
 pa=(a,r,h)=>pj(VX+Math.cos(a)*r,h,Math.sin(a)*r);
const DEG=Math.PI/180,
 AX=[-123.75,-101.25,-78.75,-56.25,-33.75,-18.5,18.5,37.5,60,82.5,105,127.5],
 AC=i=>(AX[i+6]-90)*DEG,
 PB=i=>AC(i+1)-AC(i),
 MUR=0;
let FERME=0;
const TROU=[785,453,39,11],
 EL=(a,k,d)=>{const [px,py,rx,ry]=UM.PUITS;const y=py+Math.sin(a)*ry*k;return[px+Math.cos(a)*rx*k+glisse((y-HY)/132),y+(d||0)]};
const collier=C7C.collier(T,TAU,TROU,lg);
const fond_trou=C7C.fond_trou(TAU,TROU,doigts);
function doigts(c,t,tir,lum,A){const [x,y,rx,ry]=TROU;A.forEach((a,i)=>{const X=x+Math.cos(a)*(rx-5),Y=y+Math.sin(a)*(ry-2)+3,l=(13+((i*7)%4)*4+(24+((i*5)%3)*9)*tir)*(1-.5*lum*(1-tir))*(.85+.15*Math.sin(t*1.1+i*2));
  K6.ruban(c,K6.chaineT(X,Y,-1.57+.75*Math.cos(a)+.2*Math.sin(t*.9+i),l,{t,n:10,amp:.5,vit:1.5,ph:i*1.7,curl:.9*(Math.cos(a)<0?-1:1)}),4.4+2.4*tir,{r:'nuit',v:.05,pointe:.1,bord:0,om:0})})}
const devantTrou=C7C.devantTrou(TAU,TROU,collier,doigts,lg);
function filets(c,t,lum,coup,loin){const f=(1-.8*lum)*(1+.8*(coup||0));for(let i=0;i<13;i++){const a=i*TAU/13+.3;if(loin&&Math.sin(a)>-.1)continue;const k=[.955,.51,.97][i%3],[X,Y]=EL(a,k,2),l=(13+((i*7)%5)*6)*f*(.6+.4*Math.sin(t*.9+i*2));if(l>2)K6.ruban(c,K6.chaineT(X,Y,-1.57+.35*Math.sin(t*.7+i),l,{t,n:9,amp:.6,vit:1.3,ph:i*1.3,curl:.7*(i%2?1:-1)}),2.6,{r:'nuit',v:.05,pointe:.1,bord:0,om:0})}}
const tour=t=>(((t*2.7+1.571)/TAU-.72)%1+1)%1;
const NAM=AC(MUR)+PB(MUR)/2,
 NO=[Math.cos(NAM),Math.sin(NAM)];
const EC=[VX+NO[0]*(R0+34),NO[1]*(R0+34)];
const TF=[-.8,.6],
 TS=[.6,.8],
 TK=1.3,
 tp=(a,b,h)=>pj(EC[0]+(TF[0]*a+TS[0]*b)*TK,h,EC[1]+(TF[1]*a+TS[1]*b)*TK);
function plans(c){c.drawImage(SL.C,-AI,-140,1300,680)}
const EC_=()=>DC/(DC-EC[1]);
function accoudoir(c){const q=(a,b,h)=>tp(a,b,h),L=[q(-30,56,28),q(-30,56,126),q(-32,59,126),q(-32,59,134),q(-32,41,134),q(36,41,134),q(36,59,126),q(30,56,126),q(30,44,126),q(30,44,28),q(30,56,28)],b=q(33,50,139);c.save();c.beginPath();/* face, bout avant, tablette */for(const P of [[q(-30,56,28),q(-30,56,126),q(30,56,126),q(30,56,28)],[q(30,56,28),q(30,56,126),q(30,44,126),q(30,44,28)],[q(-32,59,126),q(-32,59,134),q(-32,41,134),q(36,41,134),q(36,41,126),q(36,59,126)]]){let s=0;P.forEach((p,i)=>{const n=P[(i+1)%P.length];s+=p[0]*n[1]-n[0]*p[1]});if(s<0)P.reverse();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()}c.moveTo(b[0]+8.4*b[2],b[1]);c.arc(b[0],b[1],8.4*b[2],0,TAU);c.clip();if(SL.C)c.drawImage(SL.C,-AI+glisse(EC_()),-140,1300,680);c.restore()}
const cloche=C7C.cloche_5(S7,VX,chaine,lueur);
const rogne=e=>{const W=e.width,H=e.height,k=W/480,D=e.getContext('2d').getImageData(0,0,W,H).data;let a=W,b=0,h=H,l=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(D[(y*W+x)*4+3]){if(x<a)a=x;if(x>b)b=x;if(y<h)h=y;l=y}const n=document.createElement('canvas');n.width=b-a+1;n.height=l-h+1;n.getContext('2d').drawImage(e,-a,-h);n.z=[a/k,h/k,n.width/k,n.height/k];LB.mem.zero(e);return n};
const RAIS=[[452,330,46,112,.2,0],[492,424,20,56,.16,1.3],[404,238,16,48,.12,2.1]],
 lame=C7C.lame(poly);
function rais(c,t,s){c.save();c.globalCompositeOperation='screen';RAIS.forEach((q,i)=>{c.globalAlpha=(.82+.18*Math.sin(t*.45+q[5]))*(1-.4*VIF.voile(t))*(1-.45*(s.roi||0));{const e=Q.r[i],z=e.z;c.drawImage(e,110+z[0],-150+z[1],z[2],z[3])}});c.restore();
  const r=rn(19);for(let i=0;i<40;i++){const u=((r()+t*(.012+r()*.02))%1),z=r()*2-1,x=lp(452,330,u)+z*lp(40,100,u)+8*Math.sin(t*.5+i),y=-20+u*480;c.fillStyle=`rgba(255,250,236,${(.2+.6*r())*Math.sin(Math.PI*u)*(.5+.5*Math.sin(t*(.8+r())+i))})`;const q=.8+r()*1.6;c.fillRect(x,y,q,q)}}
function voiles(c,t){for(const [i,h,ph,v] of [[-5,150,0,.5],[-4,126,1.7,.54],[-3,112,3.1,.58]]){const z=pa(AC(i),R0-60,HS+190),s=z[2];S7.oriflamme(c,z[0],z[1],34*s*1.15,h*s*1.5,t*.8+ph,ph,v)}}
function lune(c,t,s){/* halo derrière lui : il se découpe */lueur(c,S7.LU[0],S7.LU[1],300,.13+.02*Math.sin(t*.6),'214,220,250')}
const traine=C7C.traine_2(HY,PR,TAU,TROU,VX,chaine,cl,lp);
const W0=[EC[0]-40,EC[1]+14],
 W1=[VX-412.300+49.7835,-90.500],
 pose=(X,h,Z)=>{const p=pj(X,h,Z);return{x:p[0],y:p[1],s:1.18*p[2]/.924}},
 sur=()=>pose(W0[0],28,W0[1]);
return{accoudoir,pointes(c,t){if(FERME)filets(c,t,.4*Math.sin(Math.PI*cl((tour(t)-.2)/.8)),0,1)},EC,pj,AC,TROU,W0,W1,pose,sur,traine,init(I){FERME=FERME_;K6.R.nuit=NB;SL.C=I.salle;SL.C0=I.ciel;Object.assign(S7.F,{cloche:I.b,tours:I.t});Q.g=I.g;Q.d=I.d;Q.r=Q.r||RAIS.map(q=>rogne(lame(q)));VIF.init()},*initP(I){yield*VIF.initP(()=>{SL.C0=I.ciel});SL.init(I)},rends(){for(const n of ['C','C0'])SL[n]=null;for(const n of ['cloche','tours'])S7.F[n]=null;Q.g=Q.d=null;for(const e of Q.r||[])LB.mem.zero(e);Q.r=null;VIF.rends()},fond(c,t,s,o){c.save();c.beginPath();c.rect(-AI,-140,1300,680);c.clip();c.drawImage(SL.C0,0,0,SL.C0.width,SL.C0.height*546/680,-AI+glisse(0),-140,1300,546);c.save();c.translate(glisse(0),0);VIF.ciel(c,t,{v:SL.vent?SL.vent[0]:0,rep:cl((Math.abs(o&&o.ba||0)-.03)/.09)});lune(c,t,s);c.restore();plans(c);VIF.salle(c,t,glisse);voiles(c,t);if(FERME)filets(c,t,.4*Math.sin(Math.PI*cl((tour(t)-.2)/.8)),o&&o.coup);c.restore()},decor(c,t,o){o=o||{};const s={t};SL.fond(c,t,s,o);SL.cloche(c,t,0,0,o.ba,o.bt);SL.rais(c,t,s);SL.tir=o.tir||0;const u=tour(t);fond_trou(c,t,SL.tir,(o.sc==null?1:o.sc)*Math.sin(Math.PI*cl((u-.05)/.4)))},tir:0,avant(c,t,pres){if(FERME)devantTrou(c,t,SL.tir);if(!pres)SL.cadre(c);S7.avant(c,t);const g=c.createRadialGradient(560,250,300,560,250,760);g.addColorStop(0,'rgba(8,7,22,0)');g.addColorStop(1,'rgba(8,7,22,.55)');c.fillStyle=g;c.fillRect(-AI,-140,1300,680)},cam(c,z,X,Y){const hw=600/z,hh=270/z;X=hw>=650?480:Math.max(-170+hw,Math.min(1130-hw,X));Y=Math.max(-140+hh,Math.min(540-hh,Y));SL.cx=X;c.translate(480,270);c.scale(z,z);c.translate(-X,-Y)},Q,voiles,cloche,rais,cadre(c){c.save();const z=SL.zoom||1,q=1+(z-1)*1.7;c.translate(SL.cx,270);c.scale(q,q);c.translate(-SL.cx-(SL.cx-480)*.3,-270);c.drawImage(Q.g,-AI,-140,145,645);c.drawImage(Q.d,-AI+1260,-140,40,670);c.restore()},cx:480}})();
const VIF=(()=>{const {cl,rn,lg,TAU}=K6,
 AI=170,
 PER=1400,
 LX=S7.LU[0],
 LY=S7.LU[1],
 RL=132,
 ss=x=>x*x*(3-2*x),
 mod=(a,n)=>((a%n)+n)%n;
const RG=[[26,5,.34,250,284,3.2,392,620,-340,1.2],[38,8,.28,220,322,6,436,620,-250,1.8],[54,13,.2,190,362,10,446,560,-300,2.4]];
const BA=[[-60,150,330,40,11,7],[150,84,260,30,13,5],[720,120,330,42,17,7],[640,226,260,30,19,9],[230,250,300,30,23,9]];
let K=1.3,
 L=null;
const rafale=t=>Math.pow(.5+.5*Math.sin(t*.41+1.3*Math.sin(t*.13)),4);
const toile=(w,h,k,f)=>{const e=document.createElement('canvas');e.width=Math.round(w*k);e.height=Math.round(h*k);const g=e.getContext('2d');g.scale(k,k);f(g);return e};
function rang(R,k){const [z,sd,b,h,y,,bas]=R,H=bas-y+S7.HN+6,s=S7.nue(z,sd,b,h,k?1e9:1,1e6),q=s.width/1500;
  const queue=toile(100,H,K,g=>{g.drawImage(s,PER*q,0,100*q,H*q,0,0,100,H);g.globalCompositeOperation='destination-in';g.fillStyle=lg(g,0,0,100,0,[[0,'#000'],[1,'rgba(0,0,0,0)']]);g.fillRect(0,0,100,H)});
  return toile(PER,H,K,g=>{g.drawImage(s,0,0,PER*q,H*q,0,0,PER,H);g.drawImage(queue,0,0,100,H);LB.mem.zero(queue);LB.mem.zero(s)})}
/* un nuage ou un banc par étape, vraiment peint (LB.prep) ; init : d'un trait */
function* initP(av){if(L)return;const R_=[],B_=[],va=e=>{LB.prep.peint(e,true);return e};for(const R of RG){const S=va(rang(R,0));yield;const C=va(rang(R,1));yield;R_.push({S,C,T:toile(1308,R[6]-R[4]+S7.HN+6,K,()=>{}),h:R[6]-R[4]+S7.HN+6})}
  /* chaque banc est cuit deux fois : la lune à sa droite, la lune à sa gauche */for(const [x,y,w,h,s] of BA){B_.push([1,-1].map(g=>toile(w*1.5,h*2.4,1.5,c=>{LB.vol.nues(c,w*.25,h*.8,w,h*1.3,s,'150,160,204','44,57,112',.9,1);/* le côté de la lune s'éclaire */c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,g>0?w*.25:w*1.25,0,g>0?w*1.25:w*.25,0,[[0,'rgba(251,233,214,0)'],[1,'rgba(251,233,214,.42)']]);c.fillRect(0,0,w*1.5,h*2.4)})).map(va));yield}
  if(av)av();L={R:R_,B:B_,
  /* la lune même du ciel cuit, découpée à son bord */lune:toile(2*RL+4,2*RL+4,1.6,c=>{c.beginPath();c.arc(RL+2,RL+2,RL,0,TAU);c.clip();c.translate(RL+2-LX,RL+2-LY);c.drawImage(SL.C0,-AI,-140,1300,680)}),
  ombre:toile(200,60,1,c=>{for(const [x,y,r,a] of [[70,32,58,.5],[118,28,66,.55],[96,36,48,.4]]){c.save();c.translate(x,y);c.scale(1,.42);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(9,10,38,${a})`);g.addColorStop(.5,`rgba(9,10,38,${a*.6})`);g.addColorStop(1,'rgba(9,10,38,0)');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}})};}
function init(){for(const _ of initP());}
const bx=(q,t)=>{const m=q[2]*.8,W=1300+2*m;return mod(q[0]+AI+m+t*q[5],W)-AI-m};
const voile=t=>{let v=0;for(const q of BA){if(Math.abs(q[1]-LY)>RL+20)continue;v+=ss(cl(1-Math.abs(bx(q,t)-LX)/(q[2]*.5+RL)))*q[2]/330}return Math.min(1,v)};
const ETO=(()=>{const r=rn(83),E=[];for(let i=0;i<46;i++)E.push([-AI+r()*1300,-130+r()*330,.8+r()*1.1,.7+r()*1.9,r()*TAU]);return E})();
const etoiles=C7C.etoiles(ETO,LX,LY,rn);
function bancs(c,t){let pres=0;BA.forEach((q,i)=>{const x=bx(q,t),w=q[2],h=q[3],y=q[1]+Math.sin(t*.11+i*2)*3,m=ss(cl((x-LX)/240+.5));if(x+w*.75<-AI||x-w*.75>1130)return;if(Math.abs(x-LX)<w*.75+RL&&Math.abs(y-LY)<RL+2*h)pres=1;for(const [e,a] of [[L.B[i][0],m<.99?1:0],[L.B[i][1],m]])if(a>.01){c.globalAlpha=a;c.drawImage(e,x-w*.75,y-h*1.8,w*1.5,h*2.4)}c.globalAlpha=1});
  /* un banc qui passe devant la lune s'éclaire par transparence */if(pres){c.globalAlpha=.62;c.drawImage(L.lune,LX-RL-2,LY-RL-2,2*RL+4,2*RL+4);c.globalAlpha=1}}
function mer(i,t,v){const R=RG[i],o=L.R[i],g=o.T.getContext('2d'),x=-mod(R[8]*-1-AI-t*R[5]-26*v*(i+1),PER);if(o.x!=null&&Math.abs(x-o.x)<2){o.dx=x-o.x;return}o.x=x;o.dx=0;const deux=e=>{for(const X of [x,x+PER])if(X<1304&&X>-PER-4)g.drawImage(e,X+4,0,PER,o.h)};
  g.setTransform(K,0,0,K,0,0);g.globalCompositeOperation='copy';g.fillStyle='rgba(0,0,0,0)';g.fillRect(0,0,1308,o.h);g.globalCompositeOperation='source-over';deux(o.C);
  const P=R[7],m=g.createLinearGradient(LX+AI+4-P,0,LX+AI+4+P,0);for(let j=0;j<=8;j++)m.addColorStop(j/8,`rgba(0,0,0,${ss(1-Math.abs(j/4-1))})`);g.globalCompositeOperation='destination-in';g.fillStyle=m;g.fillRect(0,0,1308,o.h);
  g.globalCompositeOperation='destination-over';deux(o.S);g.globalCompositeOperation='source-over';
  /* chaque tour teinte la brume à son pied */g.globalCompositeOperation='source-atop';for(const [X,rgb,a] of [[-150,'255,170,110',.4],[60,'90,215,205',.3],[270,'190,225,120',.26],[580,'150,205,245',.3],[820,'255,205,190',.3],[1020,'180,130,255',.4]]){const y=R[3]*.25+S7.HN,b=a*(.85+.15*Math.sin(t*1.3+X)),q=g.createRadialGradient(X+AI+4,y,4,X+AI+4,y,170);q.addColorStop(0,`rgba(${rgb},${b})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(X+AI-170,0,340,o.h)}g.globalCompositeOperation='source-over'}
const pose=(c,i,t)=>{const o=L.R[i];const y=RG[i][4]-S7.HN+RG[i][9]*Math.sin(t*.5-i*1.1),h=Math.min(o.h,406-y);c.drawImage(o.T,0,0,1308*K,h*K,-AI-4+o.dx,y,1308,h)};
function ciel(c,t,o){VIF.t=t;for(let i=0;i<3;i++)mer(i,t,o.v);etoiles(c,t);bancs(c,t);pose(c,0,t);{c.drawImage(S7.F.tours,-AI,236,1300,160)}
  for(const [x,y,s,n,k] of S7.CO)if(k){const Y=y+12*s-109*s,p=Math.min(1,.55+.45*Math.pow(.5+.5*Math.sin(t*1.1+x),2)+.5*o.rep);LB.da.glow(c,x,Y,(44*s+14)*(.85+.3*p+.7*o.rep),K7.HA[n],p);c.globalAlpha=.85*p;c.fillStyle='#fff';c.fillRect(x-1.2,Y-3*s,2.4,7*s);c.globalAlpha=1}
  pose(c,1,t);D6.vols(c,t,250,214,6,.8);D6.vols(c,t*.8+9,600,176,4,.55);pose(c,2,t)}
const bas=c=>{for(const i of [1,2])pose(c,i,VIF.t)};
function salle(c,t,gl){c.save();c.beginPath();c.rect(-AI,404,1300,136);c.clip();for(const [y,k,v,d,a] of [[432,1.7,15,0,.5],[486,2.9,25,900,.6]]){const w=200*k,W=1300+w+260;c.globalAlpha=a;c.drawImage(L.ombre,mod(t*v+d,W)-AI-w+gl((y-330)/132),y-30*k*.6,w,60*k*.6)}c.restore();
  const n=Math.floor(t/7),u=t-n*7,r=rn(n*13+5),X=352+r()*180+gl(.6);if(u<2.6)for(let i=0;i<9;i++){const d=r()*.5,x=X+(r()-.5)*16,z=.8+r()*1.9,v=u-d,S=426+r()*16,y=92+330*v*v;if(v<0)continue;const sol=y>S,a=sol?cl(1-(v-Math.sqrt((S-92)/330))/.7):.85;if(a<=0)continue;const q=sol?v-Math.sqrt((S-92)/330):0;c.fillStyle=`rgba(188,194,220,${a})`;c.fillRect(x+q*(r()-.5)*26,sol?S-Math.max(0,20*q-70*q*q):y,z,z*(sol?.8:1.6))}}
const rends=()=>{if(!L)return;for(const o of L.R)for(const n of ['S','C','T'])LB.mem.zero(o[n]);for(const p of L.B)p.forEach(LB.mem.zero);LB.mem.zero(L.lune);LB.mem.zero(L.ombre);L=null};
return{init,initP,rends,ciel,bas,salle,voile,rafale,t:0}})();
{const {T,bz,poly,ligne,ESP,K,PI,Sn,Cs,GY,HX,PX,E1,BX,BY,RD,GARDE,BL,OB,AM,lueur,eclat,tonDe,BLC,OBC,B0,AV0,AR0,RET,HACHE,GARDEE,rater,H0,SAUT,GU_,rang,ACHEVE,NS,espritDe,espritC,lienC,PI_,EV,RP,eo_,REV,CH,chF,chM,chI,chO,BLU,BLT,morceau,BR,prend,KC,TB,EC,ecSol,CHARGE,TOUR,DEBOUT,RY,FL,ryS,FY,CL_,clF,CLB,CLR,RG,HR,LD,ech,mx,onde,PF,NA,surA,DP,PA,FAC,vPlein,CPN,CPM,CPD,avalee,capeFin,sansCape,BUTE,duel,LANT,ES,AVE,ARE,PUITS,E0,EP,PG,FO,NE,prise,LOIN_,prevu,TR,LEVE,LEVEP,VOL,deroule,dire,T0_,un1,TD_,VT,VP}=K_.B_;
const {cl,sm,lp,w,HZ,meche,piste,TAU}=OM;
const mil=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
function bande(c,f,a,b,e,col,al,n){if(b-a<=.004||al===0)return;if(e>=9&&(col[0]===BL[1]&&col[2]===BL[3]||col[0]===AM[1]||col[0]==='#8fa6d8'))return LB.matiere.lame(c,v=>f(lp(a,b,v)),e,al==null?1:al,0,col[0]===AM[1]?'or':['#1a224e','#334080','#7f92cb','#c3d0f3','#eef4ff','#ffffff']);/* la lumière d'une lame : la pièce commune */n=n||18;const P=[],N=[];for(let i=0;i<=n;i++)P.push(f(lp(a,b,i/n)));for(let i=0;i<=n;i++){const p=P[Math.max(0,i-1)],q=P[Math.min(n,i+1)],h=Math.hypot(q[0]-p[0],q[1]-p[1])||1;N.push([-(q[1]-p[1])/h,(q[0]-p[0])/h])}
  const A=c.globalAlpha;c.globalAlpha=A*(al==null?1:al);for(const [k,j] of [[1,0],[.66,1],[.3,2]]){c.fillStyle=col[j];c.beginPath();const z=i=>e*.5*k*Math.pow(Sn(PI*Math.min(1,i/n*.98+.01)),.7)*(P[i][2]==null?1:P[i][2]);for(let i=0;i<=n;i++)c.lineTo(P[i][0]+N[i][0]*z(i),P[i][1]+N[i][1]*z(i));for(let i=n;i>=0;i--)c.lineTo(P[i][0]-N[i][0]*z(i),P[i][1]-N[i][1]*z(i));c.fill()}c.globalAlpha=A}
function fil(c,P,s,v,so){const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=D[D.length-1],n=Math.round(L/(s*1.42)),at=d=>{let i=1;while(i<P.length-1&&D[i]<d)i++;const u=cl((d-D[i-1])/((D[i]-D[i-1])||1));return[lp(P[i-1][0],P[i][0],u),lp(P[i-1][1],P[i][1],u)]};if(n<1)return;
  if(so!=null){c.save();c.strokeStyle='rgba(4,5,18,.5)';c.lineWidth=s*.8;c.lineCap='round';c.beginPath();let on=0;for(const p of P){if(p[1]>so-46){on?c.lineTo(p[0]+2,Math.max(so+3,p[1]+3)):c.moveTo(p[0]+2,Math.max(so+3,p[1]+3));on=1}else on=0}c.stroke();c.restore()}
  PR.filP(c,P,s,v>.42?.29:.24)}
const surP=(P,u)=>{const m=cl(u)*(P.length-1),i=Math.min(P.length-2,Math.floor(m));return mil(P[i],P[i+1],m-i)};
function court(c,P,u,k,col){if(u<=0||u>1.35)return;const a=cl(u-.42),b=cl(u),e=9*k*(u>1?1-(u-1)/.35:1);if(b-a>.03)EF.flot(c,v=>surP(P,v),v=>e*(.25+.75*cl((v-a)/(b-a))),a,b,u*2,tonDe(col),{nf:6,vit:420});if(u<1){const p=surP(P,u);lueur(c,p[0],p[1],60*k,col===BL?'226,234,255':'255,206,120',.9)}}
const traits=(c,p,u,n,v,sd,an,ou,col)=>EF.eclats(c,p,u,n,v,sd,an,ou,tonDe(col));
const choc=(c,p,u,k,an,sd,col)=>{if(!col&&k>=.8)return EF.coup(c,p,u,k,null,sd||3);EF.choc(c,p,u,k,tonDe(col),sd||3);traits(c,p,u,Math.round(6+5*k),300+170*k,sd||3,an==null?-1.2:an,2.6,col)};
function poudre(c,x,u,n,sd,k){if(u>0&&u<1)EF.poussiere(c,x,GY+7,u*1.1,(46+5*n)*k,(20+2.4*n)*k,sd,{dur:1.1,v:.58,a:.85,g:n*2})}
function pierres(c,x,y,d,n,sd,k,vx){if(d<0)return;for(let i=0;i<n;i++){const h=HZ(i,sd),z=(4+8*h*h)*k,g=1200,v=(HZ(i,sd+1)-.5)*340*k+(vx||0),vy=-(120+300*HZ(i,sd+2))*Math.sqrt(k),sol=GY+3+15*HZ(i,sd+3)-z*.4,X0=x+(HZ(i,sd+4)-.5)*46*k,t1=(-vy+Math.sqrt(vy*vy+2*g*Math.max(1,sol-y)))/g,D=Math.min(d,t1),q=cl((d-t1)/.22),X=X0+v*D+v*.09*sm(q),Y=d<t1?y+vy*d+g/2*d*d:sol-z*1.2*Sn(PI*q),r=(D*(4+5*h)+q*.8)*(v<0?-1:1)+i;
  c.fillStyle='rgba(4,5,18,.4)';c.beginPath();c.ellipse(X+2,sol+z*.5,z*(1.1-.5*cl((sol-Y)/120)),z*.26,0,0,TAU);c.fill();EF.caillou(c,(i*3+sd)%6,X,Y,d<t1?r:lp(r,Math.round(r/PI)*PI+(h-.5)*.5,sm(q)),z/19,sm(q))}}
Object.assign(US,C7C.objet(HZ,K7,PI,PR,Sn,T,TAU,US,bande,bz,cl,ligne,lp,meche,mil,poly,surP));
const sol=C7C.sol(Cs,PI,SL,Sn,T,TAU,ligne,mil,poly);
const botte=(L,t)=>{let x=L[0];for(let i=1;i<L.length;i++){const [a,b,X,h]=L[i];if(t>=b){x=X;continue}if(t<=a)break;const q=(t-a)/(b-a),s=X<x?1:-.6,z=Sn(PI*q);return[lp(x,X,sm(q)),-(h||9)*z,s*(-.3*z*(1-q)+.14*z*q)]}return[x,0,0]};
function corps(F,t){if(F.lu)return F.lu(t);if(F.hal)return EA.points(F.grand,t);let p=F.P(t),A=botte(F.av,t),Z=botte(F.ar,t),X=(A[0]+Z[0])/2+3.5*E1+p.px;let sx=0,sa=0;/* le choc le secoue, puis il se raidit */for(const [h,k] of F.chocs||[]){const d=t-h;if(d>=0&&d<.7){const e=Math.exp(-d*6)*k;sx+=Sn(d*46)*2.2*e;sa+=Sn(d*31)*.035*e}}
  const vo=F.vo?F.vo(t):0,bx=p.bx+sx-3*vo,a=p.a+sa-.07*vo,V=(x,y)=>[X+(bx+x*Cs(a)-y*Sn(a))*E1,GY+(-112+p.by+x*Sn(a)+y*Cs(a))*E1];p=BR7.place(p,bx,a);return{p,A,Z,X,bx,a,vo,tete:V(-4,-100),cou:V(0,-72),torse:V(-14,-40),dos:V(29,-74),main:[X+p.hx*E1,GY+p.hy*E1],lan:[X+(p.x-9)*E1,GY+(p.y+40)*E1],mlan:[X+p.x*E1,GY+p.y*E1]}}
function premier(c,F,t,a){if(F.grand)return EA.peint(c,t,a,F.grand);const q=corps(F,t),p=q.p;return PR.premier(c,q.X,GY,a,C7C.objet_6(Cs,E1,F,SL,Sn,a,c,p,q,t))}
function acheve(c,F,t,h){if(rang(t,h-.2,h+.14)){const A=corps(F,Math.min(t,h)).lame,v=w(t,h-.2,h);bande(c,u=>mil(A,[HX+10,GY-66],u),Math.max(0,v-.8),v,30*(1-w(t,h,h+.14)),BL.slice(1),1,16)}
  if(t>=h&&t<h+2)choc(c,[HX+12,GY-66],t-h,ACHEVE,PI,321,BLC);poudre(c,HX-20,w(t,h+.7,h+1.5),10,323,.9)}
const EF=(()=>{const M=LB.matiere,
 N6=[0,1,2,3,4,5],
 R=C7C.R_3(),
 ton=n=>R[n];
const marbre=(a,b)=>N6.map(i=>'#'+T('marbre',a+b*i).match(/[\d.]+/g).slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')),
 pierre=()=>R.pierre7||(R.dalle7=marbre(.04,.115),M.sol.n=R.pierre7=marbre(.08,.17));
const de=n=>(pierre(),ton(n));
const choc=C7C.choc(GY,HX,M,R,de);
const coup=(c,p,u,k,an,sd)=>{pierre();if(k<1.5)return K.coup(c,u,p,k,sd,an,GY+6,R.acier);/* le très grand coup d'un contre : la même explosion, ses éclats gardent leur taille */if(u<0||u>1.4)return;M.boom(c,p[0],p[1],u,116*k,{ton:'or',bord:'feu',nuit:R.pierre7,dur:.7,seed:3+(sd|0)%7});M.eclats(c,p[0],p[1],u,26,620,sd,{n:R.acier,sol:GY+6,s:1.1,vie:1.3})};
const caillou=(c,i,x,y,a,s,couche)=>{c.save();c.translate(x,y);c.scale(1,1-.34*couche);M.eclat(c,de('dalle7'),i,0,0,a,s);c.restore()};
const eclats=C7C.eclats(Cs,GY,HZ,M,Sn,de);
const GAMME6=n=>{const r=de(n);return typeof r==='string'?M.R[r]:r};
const bandeC=(c,P,t,v,f,nf,tn,large)=>LB.passe.voiles(c,P,t,GAMME6(tn),v,f,nf,large);
const flot=C7C.flot(HZ,M,PI,Sn,bandeC,cl,de,lp);
const boule=(c,tn,x,y,r,t,k,h)=>{const n=de(tn==='lum7'?'blanc7':tn);lueur(c,x,y,r*3,h,.5);M.boule(c,n,x,y,r,t,7);M.bouleDessus(c,n,x,y,r,t,7,k)};
const traine=(c,P,e,tn,t)=>{if(e>1.5&&Math.hypot(P[0][0]-P[P.length-1][0],P[0][1]-P[P.length-1][1])>8)flot(c,v=>surP(P,v),v=>e*(.12+.88*v),0,1,t,tn,{nf:10,nl:tn==='or'?4:0,vit:640,clair:tn==='encre7'?.42:.6})};
return{boule,traine,bras:(c,tn,x,y,r,R,t,a)=>M.bras(c,de(tn),x,y,r,R,t,a),grains:(c,tn,G,v,a)=>M.grains(c,de(tn),G,v,a),de,caillou,choc,coup,eclats,flot,nuage:(c,tn,B,v,a)=>M.nuage(c,de(tn),B,v,a),poussiere:(c,x,y,d,l,h,sd,o)=>{pierre();M.poussiere(c,x,y,d,l,h,sd,o)},bouffee:(c,tn,x,y,d,l,h,sd,o)=>M.bouffee(c,de(tn),x,y,d,l,h,sd,o)}})();
const MA=(()=>{const {T,cl,lp,poly,ligne}=K6,
 U=1.18/.924,
 TAU=Math.PI*2,
 HZ=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)},
 sm=x=>{x=cl(x);return x*x*(3-2*x)},
 w=(t,a,b)=>cl((t-a)/(b-a));
const ecran=p=>SL.pj(p[0]*U,p[1]*U,p[2]*U);
const EST=SL.EC.map(v=>v/U),
 sol=(x,z)=>{const d=Math.hypot(x-EST[0],z-EST[1])*U;return(d<112?28:d<150?14:0)/U};
const TOE=-28,
 TAL=12,
 tour=th=>{const p=th<0?TOE:TAL;return[p-p*Math.cos(th),-p*Math.sin(th)]};
const courbe=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return lp(K[i-1][1],K[i][1],sm((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K[K.length-1][1]};
function pied(L,t){let q=L[0],th=0,x=q[0],z=q[1],h=sol(x,z);const N=L.length;for(let i=1;i<N;i++){const [a,b,X,Z,lev]=L[i],d=b-a,x0=i>1?L[i-1][2]:L[0][0],z0=i>1?L[i-1][3]:L[0][1],fort=(L.roule||1)*Math.min(1,Math.hypot(X-x0,Z-z0)/45);
  if(t<a-.36)break;const ha=sol(x0,z0),hb=sol(X,Z);if(t<a){th=-.5*fort*sm(w(t,a-.36,a));x=x0;z=z0;h=ha;break}
  if(t<b){const u=(t-a)/d,e=sm(Math.pow(u,1.05));x=lp(x0,X,e);z=lp(z0,Z,e);h=lp(ha,hb,ha>hb?sm(w(u,.42,1)):sm(w(u,0,.5)))+(lev||6)*Math.sin(Math.PI*u);th=fort*courbe([[0,-.5],[.34,-.3],[.68,.06],[1,.24]],u);break}
  x=X;z=Z;h=hb;if(t<b+.17)th=.24*fort*(1-sm(w(t,b,b+.17)))}
 return{x,z,h,th}}
function bake(F){const HZ_=60,A=new Map(),M=new Map(),Y=new Map(),L=[],memo=(C,i,f)=>{i=Math.max(0,i);let v=C.get(i);if(!v)C.set(i,v=f(i));return v},
 brut=i=>memo(A,i,i=>{const t=i/HZ_,a=pied(F.L[0],t),z=pied(F.L[1],t);return[a,z,(a.x+z.x)/2,(a.z+z.z)/2]}),
 moy=(r,f)=>{let s=0,g=0;for(let j=-r;j<=r;j++){const v=1+Math.cos(Math.PI*j/(r+1));s+=v*f(j);g+=v}return s/g},
 /* le corps ne s'arrête jamais tout à fait entre deux pas : son poids le porte */milieu=i=>memo(M,i,i=>{const x=moy(17,j=>brut(i+j)[2]),z=moy(17,j=>brut(i+j)[3]);let H=-1e9;for(const [f,dh] of [[brut(i)[0],-8],[brut(i)[1],11]]){const o=tour(f.th),dx=f.x+o[0]-(x+dh+3),y=f.h+14-o[1];H=Math.max(H,-(y+Math.sqrt(Math.max(400,95*95-dx*dx))))}return{x,z,hb:H-9}}),
 place=i=>memo(Y,i,i=>({x:milieu(i).x,z:milieu(i).z,by:moy(7,j=>milieu(i+j).hb)})),
 lu=t=>{const f=Math.max(0,t)*HZ_,i=Math.floor(f),k=f-i,a=place(i),z=place(i+1);return{x:lp(a.x,z.x,k),z:lp(a.z,z.z,k),by:lp(a.by,z.by,k)}},
 vide=t=>{for(const C of [A,M,Y])for(const i of C.keys())if(i>=t*HZ_-30||i<t*HZ_-600)C.delete(i)};
 return{lire(t){const g=lu(t);for(const d of L){const k=t<d.t?sm(w(t,d.t-.4,d.t)):1-sm(w(t,d.t,d.t+.35));if(k>0)for(const n of ['x','z','by'])g[n]+=d[n]*k}return g},
  refait(t,f){const a=this.lire(t);while(L.length&&L[0].t<t-1.5)L.shift();f();vide(t);const b=this.lire(t);L.push({t,x:a.x-b.x,z:a.z-b.z,by:a.by-b.by})}}}
const lire=(b,t)=>b.lire(t);
const taille=(a,av)=>{const h=.34*av;return[h,1.08*(a-h)]};
US.taille=taille;
US.VE=42;
US.g=h=>sm(h/US.VE);
US.G=h=>{const u=Math.min(1,h/US.VE);return US.VE*(u*u*u-u*u*u*u/2)+Math.max(0,h-US.VE)};
const pose=C7C.pose(U,US,ecran,lire,lp,pied,sol,taille,tour);
const NB=21,
 NN=22,
 DT=1/120;
const col=v=>{const a=lp(-2.75,1.05,v);/* tour des épaules, vu de dessus */const x=8+24*Math.cos(a*.5-.05)*(1-.55*Math.abs(a/2.75)**3),z=lp(-23,19,Math.pow(v,.9));return[lp(lp(-15,x,sm(v*2.2)),15,sm((v-.72)/.28)),-66-4*Math.sin(Math.PI*v),z+3*v*v]};
const DI=12,
 DJ=5,
 fendu=(F,t)=>F.us?F.us(t)>1:false;
const CUT=10,
 DENT=n=>{const u=n/3;return .15+1.25*HZ(n,83)*(n%2?1:.35)+1.5*Math.max(0,1-Math.abs(u-13.4)/1.5)+1.7*Math.max(0,1-Math.abs(u-6.2)/1.1)+1.1*Math.max(0,1-Math.abs(u-17.6)/.8)},
 dent=u=>{const n=Math.floor(u*3),k=u*3-n;return lp(DENT(n),DENT(n+1),k)},
 coupee=(F,t)=>!!(F.court||F.cut&&F.cut(t));
const longueur=v=>lp(172,244,Math.pow(Math.sin(Math.PI*cl(v*.86+.07)),1.4));
const TIEDE=new Map();
function tisse(F){const pts=NB*NN,X=new Float64Array(pts*3),P=new Float64Array(pts*3),id=(i,j)=>(i*NN+j)*3,ancre=(t)=>{const p=pose(F,t);p.C=[];for(let i=0;i<NB;i++){const c=col(i/(NB-1));p.C.push(p.V(c[0],c[1],c[2]))}return p};
 const L=[];for(let i=0;i<NB;i++)L.push(longueur(i/(NB-1))/(NN-1));const LG=new Map(),larg=(i,j)=>{const k=i*64+j+(F.court?4096:0);let v=LG.get(k);if(v==null)LG.set(k,v=larg_(i,j));return v},larg_=(i,j)=>{const a=col(i/(NB-1)),b=col((i+1)/(NB-1)),d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);return lp(d*1.05,F.court?34:23,Math.pow(j/(NN-1),.85))};
 let p=ancre(0);for(let i=0;i<NB;i++)for(let j=0;j<NN;j++){const k=id(i,j),c=p.C[i];/* assis, il l'a étalé : du siège sur les marches, vers nous et derrière lui */const v=i/(NB-1),d=j*L[i];X[k]=P[k]=c[0]+Math.min(d*.34,34);X[k+1]=P[k+1]=c[1]-Math.max(0,d-30)*.55;X[k+2]=P[k+2]=c[2]+Math.min(d*.3,16)*v}
 /* la chaîne */const NC=46,cx=new Float64Array(NC*3),cp=new Float64Array(NC*3),bout=[SL.TROU[0]/U,2,(1100-1100*132/(SL.TROU[1]-330))/U],ep=q=>q.V(43+(q.q.tw||0),-62+(q.q.rl||0),14);{const e=ep(p);for(let i=0;i<NC;i++)for(let d=0;d<3;d++)cx[i*3+d]=cp[i*3+d]=lp(e[d],bout[d],i/(NC-1))}
 /* la chaîne monte les marches de l'estrade en pente douce : sur une arête vive, un maillon saute d'une marche à l'autre */const pente=(x,z)=>{const d=Math.hypot(x-EST[0],z-EST[1])*U;return(14*(1-sm((d-108)/26))+14*(1-sm((d-146)/26)))/U};
 /* le tabard : deux lisières de longueur fixe. Chacune part de la ceinture, tend jusqu'à son genou si le genou pousse, puis pend. p1, v1 : l'angle du haut ; p2, v2 : celui du bas ; zéro, droit vers le sol, plus vers l'avant */const NP=25,LT=78,tb=[0,1].map(()=>({p1:0,v1:0,p2:0,v2:0}));let neuf=1,vx0=0,ax_=0,gx0=null;
 const tabard=p=>{const gx=p.g.x;{const v=gx0==null?0:(gx-gx0)/DT;ax_+=((v-vx0)/DT-ax_)*.08;vx0=v;gx0=gx}
  const S=tb.map((B,e)=>{const A=e?p.V(12,3,0):p.V(-17,2,0),a0=[A[0]-gx,-A[1]],/* l'étoffe sort de la ceinture dans l'axe du ventre, puis tourne sur la cuisse */a=[a0[0]-5*Math.sin(p.a),a0[1]+5*Math.cos(p.a)],h=[p.bx+(e?11:-8),p.by+6],an=PR.chev(e?p.pp:p.pl),k=PR.genou(h,an),l=Math.hypot(k[0]-h[0],k[1]-h[1])||1,nx=-(k[1]-h[1])/l,ny=(k[0]-h[0])/l,R=e?lp(-5,9,cl(-ny*1.25)):lp(8,10,cl(-ny)),K=[k[0]+nx*R,k[1]+ny*R];
   const d=Math.min(LT-8,Math.max(30,Math.hypot(K[0]-a[0],K[1]-a[1]))),q1=Math.atan2(a[0]-K[0],K[1]-a[1]),/* le devant du tibia */q2=Math.atan2(k[0]-an[0],an[1]-k[1])-(e?.12:.04);
   /* un pendule lourd, retenu par la jambe : elle le pousse, elle ne le tire jamais */const pend=(f,v,w2,am,mi,sx)=>{let V=v+(-w2*Math.sin(f)+sx*Math.cos(f)-am*v)*DT,F_=f+V*DT;if(F_<mi){const g=(mi-F_)*.14;F_+=g;V=Math.max(V,Math.min(4,g/DT*.35))}return[F_,V]};
   if(neuf){B.p1=q1;B.p2=Math.max(0,q2)}[B.p1,B.v1]=pend(B.p1,B.v1,24,6.5,q1,-Math.max(-2.5,Math.min(2.5,ax_/90))*-1);[B.p2,B.v2]=pend(B.p2,B.v2,34,6,Math.max(-.5,Math.min(q2,B.p1)),-B.v1*.9);B.p1=Math.min(B.p1,Math.max(q1,1.1));
   return{a:a0,d,B}});neuf=0;
  const trace=()=>S.map(({a,d,B})=>{const P=[a.slice()],ds=LT/(NP-1);let x=a[0],y=a[1];for(let i=1;i<NP;i++){const s=(i-.5)*ds,f=lp(p.a,lp(B.p1,B.p2,sm((s-d+11)/22)),sm(s/13));x-=Math.sin(f)*ds;y+=Math.cos(f)*ds;P.push([x,y])}return P});
  /* les deux bords tiennent à la même étoffe : sa largeur ne change jamais d'un coup, assis il la pose à plat sur ses deux cuisses */{const [A,Z]=S,q=1-sm(p.S*3),tire=(v,a,b)=>Math.max(-.03,Math.min(.03,(v<a?a-v:v>b?b-v:0)*.12))*q,l=29*Math.cos(A.B.p1),d=A.d,e=tire(A.B.p1-Z.B.p1,(23-l)/d,(36-l)/d);A.B.p1+=e*.4;Z.B.p1-=e*.6;const r=Math.max(18,LT-d),m=(P=>{const n=NP-1,f=A.B.p2;return(P[1][n][0]-P[0][n][0])*Math.cos(f)+(P[1][n][1]-P[0][n][1])*Math.sin(f)})(trace()),k=Math.max(-.03,Math.min(.03,(m<25?25-m:m>37?37-m:0)/r*.12))*q;A.B.p2+=k*.5;Z.B.p2-=k*.5}
  const P=trace();
  return Float32Array.from(P.flatMap(L=>L.flat()))};
 const PRE=F.pre||4,FR=30,out=[],G=760,N0=Math.round(PRE/DT),K0=F.mou?null:JSON.stringify([F.pre,F.debout,F.court,F.lourd,coupee(F,0),fendu(F,0),SL.TROU,ep(p),p]),W0=[X,P,cx,cp];/* l'étoffe se pose avant le premier instant : pour une même pose de départ ce repos est toujours le même, calculé une fois (tiede : n pas à la fois), puis repris */
 let s=0;const pas=()=>{const t=s*DT-PRE;p=ancre(Math.max(0,t));const pan=tabard(p);const NJ=F.court?CUT+1:NN,casse=coupee(F,Math.max(0,t)),ouvert=fendu(F,Math.max(0,t)),siege=p.S>.02,ouvre=sm(w(t,F.debout-.4,F.debout+2.4)),hx=p.V(0,0,0),dais=28/U,air=F.lourd?.984:.9972,vm=F.lourd?1.9:4,vh=F.lourd?.4:4;/* au combat, ses gestes sont vifs : l'étoffe reste lourde, elle ne s'envole pas et ne se met pas en boule */
  for(let k=0;k<pts*3;k+=3){if(k/3%NN>=NJ)continue;for(let d=0;d<3;d++){const v=Math.max(-vm,Math.min(d===1?vh:vm,(X[k+d]-P[k+d])*air));P[k+d]=X[k+d];X[k+d]+=v}X[k+1]-=G*DT*DT;/* l'air de la salle */X[k]+=Math.sin(t*1.1+k*.013)*2.2*DT*DT*(k/3%NN)}
  for(let it=0;it<9;it++){for(let i=0;i<NB;i++){let k=id(i,0);X[k]=p.C[i][0];X[k+1]=p.C[i][1];X[k+2]=p.C[i][2];for(let j=1;j<NJ;j++){if(casse&&j===CUT+1)continue;const a=id(i,j-1),b=id(i,j),x=X[b]-X[a],y=X[b+1]-X[a+1],z=X[b+2]-X[a+2],d=Math.hypot(x,y,z)||1,e=(d-L[i])/d*(j===1?1:.5),f=j===1?0:e;X[b]-=x*e;X[b+1]-=y*e;X[b+2]-=z*e;X[a]+=x*f;X[a+1]+=y*f;X[a+2]+=z*f}}
   for(let i=0;i<NB-1;i++)for(let j=1;j<NJ;j++){if(ouvert&&j>DJ+1&&i>=DI&&i<DI+3)continue;const a=id(i,j),b=id(i+1,j),x=X[b]-X[a],y=X[b+1]-X[a+1],z=X[b+2]-X[a+2],d=Math.hypot(x,y,z)||1,l=larg(i,j),e=d>l?(d-l)/d*.4:d<l*.82?(d-l*.82)/d*.22:0;X[a]+=x*e;X[a+1]+=y*e;X[a+2]+=z*e;X[b]-=x*e;X[b+1]-=y*e;X[b+2]-=z*e}
   for(let k=0;k<pts*3;k+=3){if(k/3%NN>=NJ)continue;/* le corps, le siège, le sol */const y=X[k+1],top=hx[1]+58,bas=ouvre*cl((hx[1]+30-y)/130),x0=hx[0]+lp(6,36,bas),dx=(X[k]-x0)/lp(21,56,bas),dz=(X[k+2]-hx[2])/lp(17,30,bas),r=dx*dx+dz*dz;if(y<top&&r<1){const e=1/Math.sqrt(r||1e-4);const ex=(X[k]-x0)*(Math.min(e,3)-1),ez=(X[k+2]-hx[2])*(Math.min(e,3)-1);X[k]+=ex;X[k+2]+=ez;P[k]+=ex*.9;P[k+2]+=ez*.9}
    if(F.debout>0){/* le trône reste là : l'étoffe en glisse, elle ne le traverse pas */const a=EST[0]-30,b=EST[0]+46,c=EST[1]-34,e=EST[1]+22,H=dais+44;if(X[k]>a&&X[k]<b&&X[k+2]>c&&X[k+2]<e&&y<H&&y>dais){/* il sort par la face la plus proche */const u=H-y,v=e-X[k+2],w_=X[k]-a;if(u<=v&&u<=w_){X[k+1]=H;P[k+1]=H;P[k]+=(X[k]-P[k])*.2;P[k+2]+=(X[k+2]-P[k+2])*.2}else if(v<=w_){X[k+2]=e;P[k+2]=e}else{X[k]=a;P[k]=a}}}
    {/* lourd, tenu aux épaules : le dos du manteau reste dans son dos */const v=(k/3/NN|0)/(NB-1),q=k/3%NN;if(q>1){const m=hx[0]+lp(-32,8+40*bas,sm(v/.4)),d=m-X[k];if(d>0){X[k]+=d*.3;P[k]+=d*.29}}}
    {const q=k/3%NN,g=q>NN*.5?1-cl((X[k+1]-sol(X[k],X[k+2])-2)/30):0;if(g>0){const v=(k/3/NN|0)/(NB-1),z=hx[2]+lp(-58,40,v)*(q/NN),d=(z-X[k+2])*.012*g;X[k+2]+=d;P[k+2]+=d}}
    const h=sol(X[k],X[k+2])+.6+.9*((k/3/NN|0)%2);if(X[k+1]<h){X[k+1]=h;if(it===6){P[k]=lp(P[k],X[k],.16);P[k+2]=lp(P[k+2],X[k+2],.16);P[k+1]=h}}}}
  /* chaîne : elle glisse dans le collier, la bête en garde le mou */const e=ep(p);{/* elle passe sur le bord du collier, du côté où il est */const r=(SL.TROU[2]-4)/U;bout[0]=SL.TROU[0]/U+Math.max(-r,Math.min(r,(e[0]-SL.TROU[0]/U)*.5))}const D=(Math.hypot(e[0]-bout[0],e[1]-bout[1],e[2]-bout[2])*1.02+(F.mou?F.mou(t):3))/(NC-1);for(let i=0;i<NC*3;i+=3){for(let d=0;d<3;d++){/* du fer : il ne rebondit pas, il ne file jamais plus vite que la main qui le tire */const v=Math.max(-2.2,Math.min(2.2,(cx[i+d]-cp[i+d])*(t<0?.9:.975)));cp[i+d]=cx[i+d];cx[i+d]+=v}cx[i+1]-=G*1.3*DT*DT}
  for(let it=0;it<26;it++){for(let d=0;d<3;d++){cx[d]=e[d];cx[(NC-1)*3+d]=bout[d]}for(let q=1;q<NC;q++){const i=it%2?NC-q:q,a=i*3-3,b=i*3,x=cx[b]-cx[a],y=cx[b+1]-cx[a+1],z=cx[b+2]-cx[a+2],d=Math.hypot(x,y,z)||1,f=(d-D)/d,wa=i===1?0:i===NC-1?1:.5;cx[a]+=x*f*wa;cx[a+1]+=y*f*wa;cx[a+2]+=z*f*wa;cx[b]-=x*f*(1-wa);cx[b+1]-=y*f*(1-wa);cx[b+2]-=z*f*(1-wa)}
   for(let i=3;i<NC*3-3;i+=3){const h=pente(cx[i],cx[i+2])+1.6;if(cx[i+1]<h){cx[i+1]=h;if(it===25){cp[i]=lp(cp[i],cx[i],.7);cp[i+2]=lp(cp[i+2],cx[i+2],.7);cp[i+1]=h}}}/* elle ne se plie pas en paquet : un maillon garde ses distances avec le second */for(let i=1;i<NC-2;i++){const a=i*3-3,b=i*3+3,x=cx[b]-cx[a],y=cx[b+1]-cx[a+1],z=cx[b+2]-cx[a+2],d=Math.hypot(x,y,z)||1,f=d<D*1.75?(d-D*1.75)/d*.3:0;if(i>1){cx[a]+=x*f;cx[a+1]+=y*f;cx[a+2]+=z*f}if(i<NC-3){cx[b]-=x*f;cx[b+1]-=y*f;cx[b+2]-=z*f}}}
  if(t>=-1e-6&&Math.round(t/DT)%(120/FR)===0)out.push([Float32Array.from(X),Float32Array.from(cx),pan]);if(++s===N0&&K0){TIEDE.size>5&&TIEDE.delete(TIEDE.keys().next().value);TIEDE.set(K0,{a:W0.map(a=>a.slice()),tb:tb.map(o=>({...o})),v:[neuf,vx0,ax_,gx0]})}};
 {const d=K0&&TIEDE.get(K0);if(d){W0.forEach((a,i)=>a.set(d.a[i]));tb.forEach((o,i)=>Object.assign(o,d.tb[i]));[neuf,vx0,ax_,gx0]=d.v;s=N0}}
 return{FR,out,NC,vieux:0,tiede(n){while(n-->0&&s<N0)pas();return s>=N0},va(t){const fin=Math.floor(Math.max(0,t)*FR)+1;while(out.length<=fin+1)pas();while(this.vieux<fin-3*FR)out[this.vieux++]=null}}}
const image=(b,t,q)=>{b.va(t);const f=Math.max(0,Math.min(b.out.length-1.001,t*b.FR)),i=Math.floor(f),k=f-i,A=b.out[i][q],Z=b.out[i+1][q],n=A.length/3,R=[];for(let j=0;j<n;j++)R.push(ecran([lp(A[j*3],Z[j*3],k),lp(A[j*3+1],Z[j*3+1],k),lp(A[j*3+2],Z[j*3+2],k)]));return R};
const monde=(b,t)=>{b.va(t);const i=Math.max(0,Math.min(b.out.length-1,Math.round(t*b.FR)));return b.out[i][0]};
const haut=(M,i,j)=>{const q=(i*NN+j)*3;return M[q+1]-sol(M[q],M[q+2])};
const traine=C7C.traine(NB,NN,T,cl,haut,ligne,lp);
function pose_(E,M){for(let n=0;n<4;n++){const R=E.map(p=>p.slice());for(let i=0;i<NB;i++)for(let j=NN>>1;j<NN;j++){const k=sm(1-(haut(M,i,j)-8)/26);if(k<=0)continue;let y=0,g=0;for(const [a,b] of [[i-1,j],[i+1,j],[i,j-1],[i,j+1],[i-2,j],[i+2,j]])if(a>=0&&a<NB&&b>=0&&b<NN){y+=R[a*NN+b][1];g++}E[i*NN+j][1]=lp(R[i*NN+j][1],Math.max(R[i*NN+j][1],y/g),k*.8)}}return E}
const reste=C7C.reste(DI,DJ,HZ,T,ligne,lp,sm);
const dechire=C7C.dechire(CUT,HZ,NB,T,dent,ligne,lp);
function peint(c,F,t){if(!coupee(F,t))return pans(c,F,t,0,NN-1);if(!F.court)pans(c,F,t,CUT+1,NN-1);pans(c,F,t,0,CUT)}
function pans(c,F,t,J0,J1){const court=J1===CUT,fd=!F.court&&!J0&&fendu(F,t),M=monde(F.t,t),E=court?image(F.t,t,0):pose_(image(F.t,t,0),M),e=(i,j)=>E[i*NN+j],sc=e(8,0)[2],ench=[],envers=[];
 for(let i=0;i<NB-1;i++){/* chaque lé, coupé là où il se retourne : pendu on voit la doublure, couché on voit l'étoffe */const S=[];for(let j=J0;j<J1;j++){const A=e(i,j),B_=e(i+1,j),C=e(i,j+1),D=e(i+1,j+1);S[j]=((B_[0]-A[0])*(C[1]-A[1])-(B_[1]-A[1])*(C[0]-A[0])+(B_[0]-D[0])*(D[1]-C[1])-(B_[1]-D[1])*(D[0]-C[0]));/* couché, on n'en voit que le dessus */if(S[j]>0&&Math.max(haut(M,i,j),haut(M,i,j+1),haut(M,i+1,j),haut(M,i+1,j+1))<12)S[j]=-S[j]}
  const run=[];let a=J0;for(let j=J0+1;j<=J1;j++)if(j===J1||(S[j]>0)!==(S[a]>0)){let s=0;for(let k=a;k<j;k++)s+=S[k];if(s>0){/* couché au sol, on n'en voit que le dessus */let H=0;for(let k=a;k<=j;k++){const q=(i*NN+k)*3;H=Math.max(H,M[q+1]-sol(M[q],M[q+2]))}if(H<5)s=-s}run.push([a,j,s]);a=j}/* un repli minuscule suit son voisin */for(let k=run.length-1;k>=0;k--)if(run.length>1&&(run[k][1]-run[k][0]<3||Math.abs(run[k][2])<24*sc)){const v=k?k-1:1,r=run[k],n=run[v];run[v]=[Math.min(r[0],n[0]),Math.max(r[1],n[1]),Math.abs(r[2])>Math.abs(n[2])?r[2]:n[2]];run.splice(k,1)}
  for(const [a,b,s] of run)ench.push({i,a,b,dos:s>0});envers.push(run.length?run[run.length-1][2]>0:false)}
 /* l'ourlet : galon d'or dans l'étoffe, un liseré bleu au bord ; peint avec son lé, pour que les lés plus proches le couvrent */
 /* la doublure porte le même galon, vu de dos : du talon au pan du fond, l'ourlet ne s'interrompt jamais et pose sur la pierre */const ourletD=i=>{const q=(j,k)=>{const A=e(j,NN-1),B_=e(j,NN-2);return[lp(A[0],B_[0],k),lp(A[1],B_[1],k)]};if(haut(M,i,NN-1)<6){ligne(c,[q(i,0),q(i+1,0)].map(p=>[p[0]+.6*sc,p[1]+2.2*sc]),'rgba(8,7,26,.55)',3.4*sc)}poly(c,[q(i,0),q(i+1,0),q(i+1,.42),q(i,.42)],T('or7',i%2?.5:.38));ligne(c,[q(i,.08),q(i+1,.08)],T('or7',.72),1.1*sc)};
 const ourlet=i=>{if(envers[i]||haut(M,i,NN-1)<5||haut(M,i+1,NN-1)<5)return;const q=(i,k)=>{const A=e(i,NN-1),B_=e(i,NN-2);return[lp(A[0],B_[0],k),lp(A[1],B_[1],k)]};poly(c,[q(i,.5),q(i+1,.5),q(i+1,.85),q(i,.85)],T('or7',i%2?.72:.44));ligne(c,[q(i,0),q(i+1,0)],T('nuit',.4),1.6*sc)};
 let bord=null;for(const pass of [1,0]){if(!pass&&!court)bord=traine(c,E,M,sc);for(const {i,a,b,dos} of ench){if((dos?1:0)!==pass||J0&&fendu(F,t)&&i>=DI&&i<DI+3)continue;const D=[],G=[];for(let j=a;j<=b;j++){D.push(e(i,j));G.push(e(i+1,j))}
  const n=b-a,m=[(D[0][0]+G[0][0])/2,(D[0][1]+G[0][1])/2],z=[(D[n][0]+G[n][0])/2,(D[n][1]+G[n][1])/2],g=c.createLinearGradient(m[0],m[1],z[0]+.01,z[1]+.01),s=dos?-1:1;
  for(let k=0;k<=n;k+=Math.max(1,Math.min(2,n-k||1))){const J=Math.min(a+k,NN-2),u=k/n,p=(i*NN+J)*3,q=((i+1)*NN+J)*3,d=(i*NN+J+1)*3,ux=M[q]-M[p],uy=M[q+1]-M[p+1],uz=M[q+2]-M[p+2],vx=M[d]-M[p],vy=M[d+1]-M[p+1],vz=M[d+2]-M[p+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
   const pl=(i%2?.09:-.07)*Math.min(1,J/NN*2.5),li=Math.max(0,s*(-.42*nx+.84*nz)+.5*Math.abs(ny)),v=.1*J/NN;g.addColorStop(cl(u),dos?T('nuit',cl(.2+.26*li+pl)):T('ivoire',cl((court?.47:.3)+(court?.42:.52)*li+pl-v)))}
  c.fillStyle=g;c.strokeStyle=g;c.lineWidth=.8*sc;c.lineJoin='round';const plein=(D,G)=>{c.beginPath();D.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let j=n;j>=0;j--)c.lineTo(G[j][0],G[j][1]);c.closePath();c.fill();c.stroke()};if(fd&&i===DI+1&&b>DJ){const q=DJ+2-a;if(q>1){const h=G.slice(0,q),l=D.slice(0,q);D.length=G.length=0;D.push(...l);G.push(...h);c.beginPath();l.concat(h.reverse()).forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}continue}if(fd&&(i===DI||i===DI+2)&&b>DJ){reste(c,i,a,D,G,sc,plein);continue}if(court&&b===CUT){dechire(c,e,i,a,sc,dos);continue}plein(D,G);
  const LI=dos?[]:D.slice(a?0:2).filter((p,k)=>{const q=(i*NN+a+(a?0:2)+k)*3;return M[q+1]-sol(M[q],M[q+2])>3});if(LI.length>1)ligne(c,LI,T('ivoire',i%2?.96:.2,i%2?.5:.42),(i%2?1:1.3)*sc);if(!court&&b===NN-1)dos?ourletD(i):ourlet(i)}}
 /* le galon du bord descend jusqu'à l'ourlet et s'y fond */const P=[];for(let j=J0;j<=J1;j++){if(court&&j>CUT-dent(NB-1))break;P.push(e(NB-1,j));if(j>NN*.6&&haut(M,NB-1,j)<5)break}{const z=P[P.length-1],y=bord&&z&&bord(z[0]);if(y!=null&&y>z[1])P.push([lp(z[0],P[P.length-2][0],-.3),y-1.2*sc])}ligne(c,P,T('or7',.3),2.6*sc);ligne(c,P.map(p=>[p[0]-.5*sc,p[1]]),T('or7',.78),1.3*sc)}
const ombre=C7C.ombre(CUT,NB,NN,TAU,U,cl,coupee,ecran,image,monde,pied,pose,sm,sol,w);
const pan=(F,t)=>{const b=F.t;b.va(t);const f=Math.max(0,Math.min(b.out.length-1.001,t*b.FR)),i=Math.floor(f),k=f-i,A=b.out[i][2],Z=b.out[i+1][2],n=A.length/4;return[0,1].map(e=>Array.from({length:n},(_,j)=>[0,1].map(d=>{const o=(e*n+j)*2+d;return lp(A[o],Z[o],k)})))};
const file=(F,t)=>image(F.t,t,1);
function balance(F){const A=[];let a=0,v=0,m1=null,m2=null,i=0;const pas=()=>{const p=pose(F,i/120),x=p.g.x+p.q.x;if(m2!=null){const acc=(x-2*m1+m2)*14400;v+=(-26*Math.sin(a)-cl(Math.abs(acc)/500)*Math.sign(acc)*2.9-1.8*v)/120;a+=v/120}m2=m1;m1=x;A.push(a);i++};return t=>{const k=Math.max(0,Math.round(t*120));while(A.length<=k)pas();return A[k]}}
function monter(F){F.b=bake(F);F.t=tisse(F);F.bal=balance(F);return F}
return{U,coupee,ecran,sol,allant:(F,t)=>Math.abs(lire(F.b,t+.06).x-lire(F.b,Math.max(0,t-.06)).x)/.12,pose,monter,peint,ombre,pan,file,EST,sm,w,courbe}})();
const ARM=(()=>{const {T,piece,cale,pose,ligne,poly,cl,lp}=K6,
 {sm,w,ecran,sol,EST,courbe}=MA,
 PI2=PI/2;
const Q=[];
const signe=(c,x,y,s,v,a)=>{c.save();c.translate(x,y);c.rotate(a==null?PI2:a);K7.embleme(c,0,0,s,v);c.restore()};
const cuir=(c,a,b,r)=>{piece(c,`M${a} ${-r}Q${(a+b)/2} ${-r*1.18} ${b} ${-r}L${b} ${r}Q${(a+b)/2} ${r*1.18} ${a} ${r}Z`,.3,{r:'brun',w:1.6,n:4,t:.4});for(let x=a+3;x<b-1;x+=4.4){ligne(c,[[x-1.4,-r],[x+.4,0],[x+1.6,r]],T('or7',.2),1.7);ligne(c,[[x-1.6,-r],[x,-.4]],T('or7',.74),.9)}};
const hampe=(c,a,b,r)=>{piece(c,`M${a} ${-r}L${b} ${-r}L${b} ${r}L${a} ${r}Z`,.4,{r:'brun',w:1.5,n:4,t:.5});ligne(c,[[a+1,-r*.45],[b-1,-r*.45]],T('brun',.78,.55),1);for(let x=a+9;x<b-6;x+=17){ligne(c,[[x,-r*.1],[x+8,r*.15]],T('brun',.1,.6),.8)}};
const virole=(c,x,l,r,v)=>{piece(c,`M${x} ${-r}L${x+l} ${-r}L${x+l} ${r}L${x} ${r}Z`,v||.56,{r:'or7',w:1.4,n:4,t:.2});ligne(c,[[x+l/2,-r],[x+l/2,r]],T('or7',.12,.8),.9)};
const verre=(c,x,y,r)=>{c.fillStyle=T('or7',.08);c.beginPath();c.arc(x+.5,y+.7,r+1.9,0,TAU);c.fill();c.fillStyle=T('or7',.66);c.beginPath();c.arc(x,y,r+1.3,0,TAU);c.fill();c.fillStyle=T('nuit',.44);c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-r*.3,y-r*.35,r*.34,0,TAU);c.fill()};
const halle=C7C.halle(PI2,T,cuir,hampe,ligne,piece,poly,signe,verre,virole);
function init(){Q[2]=cale(250,66,118,28,halle,2.8)}
const D=[{L:128,f:12,th:.08,pc:1},{L:121,f:0,th:.05,pc:-1},{L:124,f:5,th:.06,pc:-1}],
 PRISE=[5.35,6.05],
 TIRE=[10.35,11];
const F0x=E=>E.x0-63;
let ici=2;
const cannes={};
function canne(E,i){const k0=i+'';if(cannes[k0])return cannes[k0];const d=D[i],P0=[F0x(E),EST[1]-30],K=[[0,0,P0[0],P0[1]]],F=E.F;for(let k=2;k<=E.T.n+1;k+=2){const f=k>E.T.n,a=f?E.arrive-.15:E.quand(k)-.06,b=a+.74,p=MA.pose(F,f?E.arrive+2.2:b+.62);K.push([a,b,p.g.x+p.q.x-(i===2?0:5),p.g.z-13])}return cannes[k0]=K}
function touche(K,t){let x=K[0][2],z=K[0][3],h=sol(x,z),leve=0;for(let i=1;i<K.length;i++){const [a,b,X,Z]=K[i];if(t<=a)break;const x0=K[i-1][2],z0=K[i-1][3];if(t<b){const u=(t-a)/(b-a),e=sm(u);x=lp(x0,X,e);z=lp(z0,Z,e);leve=Sn(PI*u);h=lp(sol(x0,z0),sol(X,Z),sm(w(u,.3,1)))+11*leve;break}x=X;z=Z;h=sol(X,Z)}return{x,z,h,leve}}
const AN=E=>[[E.T.debout+.55,PI2+.1],[E.T.debout+.95,PI2-.04],[E.T.debout+1.95,4.76],[E.T.pas,4.68],[E.HA+.4,4.66],[E.HA+1.3,4.56],[E.RE-.5,4.56],[E.RE+.3,4.68],[E.AC-.04,4.68],[E.AC+.16,4.98],[E.AC+.62,4.6],[E.AC+.95,4.7],[E.TI-.1,4.6],[E.TI+.5,4.66],[E.arrive+.5,4.66],[E.arrive+1.9,4.4],[E.len,4.42]];
function etat(E,F,p,t,ent,i){const d=D[i],loc=P=>{const e=ecran(P);return[(e[0]-p.O[0])/p.s,(e[1]-p.O[1])/p.s]},q=p.q,Hq=[q.x+(p.S>.5?p.bx*.4:0),q.y];
 if(!ent&&!F.an){/* au combat : la pose donne l'angle ; talon posé, il ne glisse pas : c'est l'arme qui penche autour de lui quand il bouge */const an_=F.plante&&q.ap>0?lp(q.an,Math.acos(Math.max(-.7,Math.min(.7,(F.plante(q)-p.g.x-q.x)/(d.L-q.gl)))),sm(q.ap)):q.an,u=[Cs(an_),Sn(an_)],y=lp(q.y,-(d.L-q.gl)*u[1]-8*sm(MA.allant(F,t)/50),q.ap),g=[q.x-q.gl*u[0],y-q.gl*u[1]],z=q.gl+q.p2;return{h:[q.x,y],g,an:an_,ou:0,k:1,pc:-1,h2:[g[0]+z*u[0],g[1]+z*u[1]],dm:q.dm,talon:[g[0]+d.L*u[0],g[1]+d.L*u[1]],fer:[g[0]-66*u[0],g[1]-66*u[1]],tip:[g[0]-112*u[0],g[1]-112*u[1]],lame:[g[0]-68*u[0]-28*u[1],g[1]-68*u[1]+28*u[0]]}}
 if(!ent){const A=F.an?F.an(t,i):4.4;return{h:Hq,g:Hq,an:A,ou:0,k:1,pc:i===2?-1:1}}
 const K=canne(E,i),LE=d.L-d.f*(1-sm(w(t,...TIRE))),c=touche(i?K:K.slice(0,1),t),tip=loc([c.x,c.h,c.z]);
 /* appuyée, puis redressée sous son poids */const th=d.th*courbe([[6.3,1],[E.T.leve+.6,1.3],[8.2,1.2],[9.7,.5],[E.T.debout+.5,.2]],t),r=sm(w(t,E.T.debout-.2,E.T.debout+1.1));
 let dx=Hq[0]-tip[0],dy=Hq[1]-tip[1];const n=Math.hypot(dx,dy)||1;let a=lp(th,Math.atan2(dx,-dy),i?r:0);const G=[tip[0]+Sn(a)*LE,tip[1]-Cs(a)*LE];
 let h=G,an=PI2+a;if(!i){const l=sm(w(t,E.T.debout+.5,E.T.debout+1.35));h=[lp(G[0],Hq[0],l),lp(G[1],Hq[1],l)];const A=courbe(AN(E),t),al=al_(E,t);an=lp(PI2+a,A,sm(w(t,E.T.debout+.5,E.T.debout+.95)))+al}
 /* la main quitte le genou, s'ouvre, se referme doigt après doigt */const m=sm(w(t,...PRISE)),g0=1-sm(w(t,4.6,PRISE[0]+.1)),H=[lp(Hq[0]+22*g0,h[0],m)-7*Sn(PI*m),lp(Hq[1]+7*g0,h[1],m)-9*Sn(PI*m)],f=k=>cl(1-w(t,PRISE[1]-.02+k*.07,PRISE[1]+.2+k*.07));
 return{h:H,g:h,an,ou:[f(4),f(0),f(1),f(2),f(3)],k:m,pc:d.pc,bas:t<PRISE[0]+.22?lp(.75,.12,sm(w(t,PRISE[0]-.15,PRISE[0]+.2))):null,fente:d.f?loc([F0x(E),sol(F0x(E),EST[1]-30),EST[1]-30]):null,plante:d.f&&t<TIRE[1]-.02,tip:c,sol:loc([c.x,sol(c.x,c.z),c.z])}}
const al_=(E,t)=>{const g=E.allure(t-.2);return sm(w(t,E.T.pas,E.T.pas+.8))*(.022*g.tw+.03*g.ploie)};
const bras=C7C.bras_4(BR7,Cs,K6,PI,PI2,Sn,cl,lp,sm);
const fente=(c,e,i)=>{if(e.fente){const [x,y]=e.fente,r=i?6:9;poly(c,[[x-r-3,y+.4],[x-r*.4,y-2.6],[x+r*.5,y-2],[x+r+4,y+.8],[x+r*.4,y+2.6],[x-r*.5,y+2.2]],T('marbre',.06));ligne(c,[[x-r-3,y+.8],[x-r*.5,y+2.6],[x+r*.4,y+3],[x+r+4,y+1.2]],T('marbre',.72),1);ligne(c,[[x+r+3,y+.8],[x+r+9,y-1.4],[x+r+13,y-.6]],T('marbre',.08),1.1);ligne(c,[[x-r-2,y+.4],[x-r-8,y+2]],T('marbre',.08),1.1)}};
const peint=C7C.peint(PI2,Q,TAU,cl,pose,sol);
const poing7=C7C.poing7(BR7,Q,pose);
const main=C7C.main_3(BR7,Cs,PI,Sn,cl,lp,poing7,sm);
function balance(F){const A=[];let a=0,v=0,m1=null,m2=null,i=0;const pas=()=>{const p=MA.pose(F,i/120),x=p.g.x+p.bx;if(m2!=null){const acc=Math.max(-500,Math.min(500,(x-2*m1+m2)*14400));v+=(-34*Sn(a)-acc*.011-2.2*v)/120;a+=v/120}m2=m1;m1=x;A.push(a);i++};return t=>{const k=Math.max(0,Math.round(t*120));while(A.length<=k)pas();return A[k]}}
const bras2=C7C.bras2(BR7,PI,PI2,Sn,bras,cl,lp,sm),
 main2=(c,b)=>{poing7(c,b.e,b,true)};
const esprit=C7C.esprit(Cs,PI,Q,Sn,bras,cl,lp,main,main2,pose,sm,w);
return{init,esprit,etat,bras2,main2,bras,fente,peint,main,balance,D,get ici(){return ici}}})();
US.ARM=ARM;
const IMP_=(()=>{const brise=K6.brise||ligne;
const TON={b:['#5f74c8','#a9bcff','#ffffff'],o:['#2a1660','#7a4ce0','#d9c6ff']},
 RG_={b:'206,220,255',o:'150,104,255'},
 DUREE=5.2;
const TN={b:'pierre7',o:'encre7'};
function plaques(c,x,y,d,k,sd,ton,dev){if(d<0||d>DUREE+1.1)return;const e=d<.07?d/.07*1.25:d<.2?lp(1.25,1,(d-.07)/.13):1,f=e*(1-sm(w(d,DUREE,DUREE+1))),R=70*k,ry=.2,n=9,chaud=Math.exp(-d*.55)*f,A=[];if(f<=0)return;
 for(let i=0;i<=n;i++)A.push(i/n*TAU+(i%n?(HZ(i,sd)-.5)*.42:0));const P=(a,r,h)=>[x+Cs(a)*R*r,y+Sn(a)*R*r*ry-(h||0)];
 if(!dev){/* le creux, et la lumière restée dedans */const L=[];for(let i=0;i<18;i++){const a=i/18*TAU,r=.62+.22*HZ(i,sd+1);L.push(P(a,r*f))}poly(c,L,'rgba(5,5,18,.92)');lueur(c,x,y,R*1.25,RG_[ton],.55*chaud);
  c.save();c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();c.globalAlpha=Math.min(1,chaud*1.2);for(let i=0;i<n;i++){const a=A[i];bande(c,v=>P(a+.12*Sn(v*5+i),v*.95),0,1,6.5*k,TON[ton],1,7)}c.restore()}
 const Q=[];for(let i=0;i<n;i++){const a0=A[i]+.05,a1=A[i+1]-.05,m=(a0+a1)/2;if((Sn(m)>.12)!==!!dev)continue;Q.push([Sn(m),i,a0,a1,m])}Q.sort((a,b)=>a[0]-b[0]);
 for(const [,i,a0,a1,m] of Q){const h=(9+15*HZ(i,sd+2))*k*f,r0=.3+.12*HZ(i,sd+3),r1=.86+.34*HZ(i,sd+4),g=.07*f,I0=P(a0,r0+g,0),I1=P(a1,r0+g,0),O1=P(a1,r1*(.94+.1*HZ(i,sd+5))+g,h*.8),O0=P(a0,r1+g,h),M=P(m,r1*1.07+g,h),ep=7*k*Math.min(1,f*2),v=.3+.07*HZ(i,sd+6)+(Cs(m)>0?.1:0);
  c.fillStyle=`rgba(4,5,16,${.5*Math.min(1,f)})`;c.beginPath();c.ellipse((O0[0]+O1[0])/2,(O0[1]+O1[1])/2+h+2,Math.abs(O1[0]-O0[0])*.55+5*k,4*k,0,0,TAU);c.fill();
  /* la tranche, claire du côté de la lune, puis le dessus */poly(c,[O0,M,O1,[O1[0],O1[1]+ep],[M[0],M[1]+ep],[O0[0],O0[1]+ep]],T('marbre',.12));{/* le dessus : la vraie dalle, prise dans l'image du sol avec ses joints et ses filets d'or, couchée sur le morceau qui bascule */const F_=[I0,I1,O1,M,O0];poly(c,F_,T('marbre',v));if(SL.C){const [A_,B_,C_]=[P(a0,r0,0),P(a1,r0,0),P(m,r1*1.07,0)],u=B_[0]-A_[0],p=B_[1]-A_[1],s_=C_[0]-A_[0],z=C_[1]-A_[1],D=u*z-s_*p;if(Math.abs(D)>40){const U=I1[0]-I0[0],W=I1[1]-I0[1],S=M[0]-I0[0],Z=M[1]-I0[1],a=(U*z-S*p)/D,b=(W*z-Z*p)/D,g_=(S*u-U*s_)/D,h_=(Z*u-W*s_)/D;c.save();c.beginPath();F_.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip();c.save();c.transform(a,b,g_,h_,I0[0]-a*A_[0]-g_*A_[1],I0[1]-b*A_[0]-h_*A_[1]);const K_=SL.C.width/1300,x0=x-R*1.6,y0=y-R*.5;c.drawImage(SL.C,(x0+170)*K_,(y0+140)*K_,R*3.2*K_,R*K_,x0,y0,R*3.2,R);c.restore();/* elle s'incline : la lune la prend de l'autre côté */c.fillStyle=Cs(m)>0?`rgba(196,206,240,${.2*f})`:`rgba(6,8,30,${.26*f})`;c.fill();c.restore()}}}brise(c,[O0,M,O1],T('marbre',.78),1.3);if(chaud>.05){c.globalAlpha=.8*chaud;brise(c,[O0,I0,I1,O1],TON[ton][1],1.5);c.globalAlpha=1}}}
const couronne=C7C.couronne_2(Cs,EF,HZ,Sn,TAU,TN,sm,w);
function gerbe(c,x,y,d,k,sd,ton){if(d>0&&d<1.7)EF.bouffee(c,TN[ton],x,y+6,d,92*k,96*k,sd,{dur:1.6,v:ton==='o'?.42:.6,a:.8,g:30})}
const brulure=C7C.brulure(EF,GY,HZ,RG_,Sn,lp,sm,w);
const V=(q,F)=>typeof q.x==='function'?q.x(F):q.x;
function dos(c,F,t){for(const [i,q] of (F.imp||[]).entries()){const d=t-q.t;if(d<0)continue;const x=V(q,F),y=q.y||GY+5,s=q.sorte;if(d<.4){/* l'éclair du choc éclaire la salle, jamais les visages */c.fillStyle=`rgba(${RG_[q.ton]},${.2*q.k*Math.exp(-d*13)})`;c.fillRect(...LARGE_);lueur(c,q.fx||x,q.fy||y-30,330*q.k,RG_[q.ton],.75*Math.exp(-d*9))}
  if(s==='dalle'){plaques(c,x,y,d,q.k,31+i*17,q.ton,false);couronne(c,x,y,d,q.k,41+i*13,q.ton,false)}if(s==='brulure')brulure(c,x,q.x1,d,q.k,q.ton);if(s==='garde'){plaques(c,HX+6,GY+4,d,q.k*.62,31+i*17,q.ton,false);couronne(c,HX+40,GY+5,d,q.k*.7,43+i*13,q.ton,false)}}}
const dev=C7C.dev(GY,HX,V,couronne,gerbe,pierres,plaques);
const cam=(F,t,Z)=>{let k=0,X=0,Y=0;for(const q of LB.access.get('shake')&&F.imp||[]){const d=t-q.t;if(d>=0&&d<1.2){const z=.05*q.k*Math.min(1,d*30)*Math.exp(-d*6);if(z>k){k=z;X=V(q,F);Y=GY-60}}}return k>.0005?[Z[0]*(1+k),lp(Z[1],X,k/(1+k)),lp(Z[2],Y,k/(1+k))]:Z};
const vent=(F,t)=>{let k=0;for(const q of F.imp||[]){const d=t-q.t;if(d>0&&d<3)k=Math.max(k,.55*q.k*sm(d/.12)*Math.exp(-d*1.7))}return k};
const secousse=F=>(F.imp||[]).map(q=>[q.t,9*q.k]);
const SONS=C7C.SONS();
const sons=F=>{const L=[];for(const q of [...(F.imp||[]),...(F.bruits||[])])for(const [n,v,r,d] of SONS[q.son||q.sorte]||[])L.push([q.t+(d||0),n,v*(q.v||Math.min(1.1,.55+.45*(q.k||1))),r||1]);return L.sort((a,b)=>a[0]-b[0])};
return{dos,dev,cam,vent,secousse,sons}})();
const touche=(c,p,d,sd,k,an)=>{if(d<0||d>.6)return;ESP.eclat(c,p,d,.8*(k||1),an||0,sd);traits(c,p,d,Math.round(12*(k||1)),380,sd,an||0,2)};
const pierreV=(X,g)=>{const T_=corps(X.F,X.tc+PI_.h).torse,B=[T_[0]-34,T_[1]+16];if(g<PI_.h){const v=w(g,PI_.a,PI_.h);return[lp(BR.x,B[0],v),lp(BR.y,B[1],v)-26*Sn(PI*v),BR.a+3.4*v,BR.s]}if(g<PI_.sol){const v=w(g,PI_.h,PI_.sol);return[lp(B[0],BR.x+16,v),lp(B[1],BR.y,v*v)-46*Sn(PI*v)*(1-.4*v),BR.a+lp(3.4,.3,v),BR.s]}const q=w(g,PI_.sol,PI_.fin);return[lp(BR.x+16,BR.x,q),BR.y-8*Sn(PI*q),BR.a+.3*(1-sm(q)),BR.s]};
const ecVol=(X,i,g)=>{const a=.26,f=NS.eclats.frappe[i],h=EC.h[i];if(g<a||g>=h)return null;const S0=EV[i];if(g<f){const v=w(g,a,a+.2),k=1-(1-v)*(1-v);return{x:lp(CLB[0],S0[0],k),y:lp(CLB[1],S0[1],k)-34*Sn(PI*k)*(i?-.6:1)-2*Sn(g*24+i),a:lp(-7,0,k)+.1*Sn(g*20+i*2),l:lp(20,74,k)}}const B=ecBut(X,i,h),v=w(g,f,h),z=v*v*.4+v*.6,an=Math.atan2(B[1]-S0[1],B[0]-S0[0]);return{x:lp(S0[0],B[0],z),y:lp(S0[1],B[1],z),a:an,l:80,A:S0,B,z}};
const clVol=(X,g)=>{const f=NS.cloche.frappe[0],h=clocheS.contre.h,S0=[246,146],P=corps(X.F,X.tc+h).tete;if(g<f){const v=sm(w(g,0,f)),n=1-v,M=[CLB[0]-46,S0[1]-30];return[n*n*CLB[0]+2*n*v*M[0]+v*v*S0[0],n*n*CLB[1]+2*n*v*M[1]+v*v*S0[1],1]}const v=w(g,f,h),z=v*v*.4+v*.6;return[lp(S0[0],P[0],z),lp(S0[1],P[1],z)-12*Sn(PI*z),1]};
function remonte(c,g,x1,dev){const f=NS.rayon.frappe[0],h=rayonS.contre.h,a=w(g,f,h),al=1-sm(w(g,h+.05,h+.45));if(a<=0||al<=0)return;if(dev){c.save();c.globalAlpha*=al;EF.flot(c,v=>[lp(RP[0],x1,v),RP[1]+2.5*Sn(v*11)],v=>13*Math.pow(Sn(PI*cl(v/Math.max(.05,a)*.94+.05)),.5),Math.max(0,a-.75),a,g,'or',{nl:12,nf:16,vit:900,clair:.7});c.restore();if(a<1)lueur(c,lp(RP[0],x1,a),RP[1]-10,90,'255,206,120',.9);return}
 const d=g-h;if(d<=0||d>.62)return;const q=eo_(w(d,0,.12)),z=1-sm(w(d,.12,.5));c.save();/* on le voit au travers */c.globalAlpha*=.62*z;for(const [dx,l,H] of [[-34,15,210],[30,17,250],[-2,30,350]])EF.flot(c,v=>[x1+dx*(1+.9*v)+5*Sn(v*9-d*16),GY+6-H*q*v],v=>l*(1-.72*v)*(1-.4*w(d,.1,.6)),0,1,g,'or',{nl:7,nf:12,vit:900,clair:.68});c.restore();lueur(c,x1,GY-70,260,'255,206,120',.8*z)}
const espritM=(B,ferme)=>{const U=NE.ult.cles[0],V=NE.ult.pas;const L=B.tc;if(!L.length)return null;const a=L[0],n=B.n||L.length,z=B.vif?B.vif.z:L[L.length-1],per=B.perd,ap=t=>{let k=0;for(const h of L)if(t>=h)k+=sm(w(t,h,h+.16))/n;return k},E={K:2.2,sol:GY-6,L:78,cour:.5,frappe:[],ne:[a,a+.4],part:per!=null?[per,per+.35]:ferme!=null?[ferme,ferme+.5]:[LOIN_,LOIN_+1],
  geste(t){const k=ap(t),b=LB.marteler.bat(L,t),f=z==null?0:sm(w(t,z,z+.15)),r=z==null?0:sm(w(t,z+.28,z+.78)),v=[lp(lp(10,24,k)+6*b,56,f),-100-4*b+2*f,lp(-.62+.1*b,-.3,f),lp(.06+.12*k+.07*b,.34,f),.9+.7*b+f,1.6+1.6*b,lp(26,44,k)+22*f].map((a,i)=>lp(a,U[i+1],r));E.K=lp(2.2,NE.ult.K,r);return{hx:v[0],hy:v[1]-14*Sn(PI*r),sa:v[2],le:v[3],ca:v[4],ve:v[5],x:v[6]}},
  pas:{ar:[2,...(z==null?[]:[[z+.02,z+.16,26,7],[z+.3,z+.5,V.ar[0],9]])],av:[84,...(z==null?[]:[[z-.02,z+.13,150,13],[z+.52,z+.72,V.av[0],8]])],plie:[[a,5],[z==null?a+1:z,z==null?11:9],[z==null?a+2:z+.15,z==null?11:14],[z==null?a+3:z+.78,z==null?11:1],[LOIN_,1]],deux:z==null?[[a,1],[LOIN_,1]]:[[a,1],[z+.3,1],[z+.6,0],[LOIN_,0]]}};return E};
function brisure(c,P,d,k,sd){if(d<0||d>1.1)return;choc(c,P,d,Math.max(.62,.8*k),0,sd);for(let j=0;j<9;j++){const a=-.5+(HZ(j,sd)-.5)*3.4,v=(130+200*HZ(j,sd+1))*k,x=P[0]+Cs(a)*v*d,y=Math.min(GY+4,P[1]+Sn(a)*v*d*.8-70*d+620*d*d);eclat(c,x,y,j+d*10,(11+12*HZ(j,sd+2))*Math.sqrt(k),1-sm(w(d,.7,1.1)),d*13+j)}}
const chA=u=>.1+(CH.tours*TAU+.1)*Math.pow(w(u,CH.tap,CH.fin),.94);
function trou(c){if(!SL.C0)return;const z=SL.C0.width/1300,P=BLT.map(p=>[BLU.x+p[0],BLU.y+p[1]*1.02]);c.save();c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();c.drawImage(SL.C0,(BLU.x-6+170)*z,(BLU.y-8+140)*z,(BLU.w+12)*z,(BLU.h+16)*z,BLU.x-6,BLU.y-8,BLU.w+12,BLU.h+16);VIF.bas(c);c.restore();
 for(const [L,v] of [[[[72,4],[68,13],[71,21],[66,29],[70,41]],.2],[[[4,37],[6,27],[1,19],[5,11],[0,3]],.6]])ligne(c,L.map(p=>[BLU.x+p[0],BLU.y+p[1]]),T('marbre',v),2.2);for(const x of [13,30,47,60]){const X=BLU.x+x,Y=BLU.y+41;poly(c,[[X-4,Y+2],[X-3,Y-3],[X-1,Y-6-3*HZ(x,3)],[X+1,Y-3],[X+4,Y-5],[X+4,Y+2]],T('marbre',.3));poly(c,[[X-3,Y-3],[X-1,Y-6-3*HZ(x,3)],[X,Y]],T('marbre',.62))}}
function pose_(c){c.fillStyle='rgba(4,5,18,.5)';c.beginPath();c.ellipse(BR.x+3,BR.y+33,56,6,0,0,TAU);c.fill();morceau(c,BR.x,BR.y,BR.a,BR.s);for(const [x,y,z] of [[-62,33,6],[-50,38,3.4],[58,36,5],[70,33,3]]){const X=BR.x+x,Y=BR.y+y;poly(c,[[X-z,Y],[X-z*.3,Y-z],[X+z*.8,Y-z*.5],[X+z,Y+z*.3],[X,Y+z*.5]],T('marbre',.26));poly(c,[[X-z,Y],[X-z*.3,Y-z],[X+z*.8,Y-z*.5],[X,Y-z*.1]],T('marbre',.6))}}
const roc=C7C.roc(BR,CH,KC,chA,chO,cl,sm,w);
const rocA=u=>.16*Sn(chA(u)*2)*w(u,CH.tap,CH.tap+.2)-(4*PI-.5)*sm(w(u,CH.arr,CH.tap+.06))-.5*w(u,CH.arr,1.9);
const rocS=(u,F)=>u>CH.tap?lp(1.95,1.5*(1+(Sn(chA(u))>0?.46:.2)*Sn(chA(u))),sm(w(u,CH.tap,CH.tap+.25))):lp(F.deja?BR.s:1,1.95,sm(w(u,CH.arr,2.2)));
const solP=(M,X,u,g)=>{const x0=M[0]-34,P=[],n=34,sy=GY+3;for(let i=0;i<=n;i++){const v=i/n;let x,y;if(v<.24){const p=bz([M,[M[0]-14,M[1]+(sy-M[1])*.55],[x0-12,sy-5],[lp(x0,X,.16)-10,sy]],v/.24);x=p[0];y=p[1]}else{const k=(v-.24)/.76;x=lp(lp(x0,X,.16)-10,X,k);const e=g!=null?1-w(g,0,.3):1-sm(w(u,1.36,1.6));y=sy-Math.max(0,Sn(k*13-u*24))*12*e*(.35+.65*k)+4*Sn(k*7+1)*(1-e*.5)}P.push([x,y])}return P};
function chPts(F,t,u,g,X){const EF=chF(X);if(u<CH.part)return null;const C0_=prend(F),q=corps(F,t),M=[q.main[0],q.main[1]+4],x0=M[0]-34,sy=GY+3,n=34;
 if(u<CH.arr){const out=u<CH.retour,X=out?lp(x0,-150,Math.pow(w(u,CH.part,1.3),.85)):lp(-150,C0_[0],sm(w(u,CH.retour,CH.prise))),P=solP(M,X,u,null),h=sm(w(u,CH.retour+.06,CH.prise)),te=sm(w(u,CH.prise,CH.arr));return P.map((p,i)=>{const v=i/n,y=lp(p[1],C0_[1]+4,h*Math.pow(v,5)),d=mil(M,C0_,v);return[lp(p[0],d[0],te),lp(y,d[1]+2*Sn(u*95+v*9)*Sn(PI*v),te)]})}
 const vol=u=>{const P=[];for(let i=0;i<=n;i++){const v=i/n,C=roc(Math.max(CH.arr,u-.17*(1-v)),F);P.push([lp(M[0],C[0],v),lp(M[1],C[1],v)])}return P};if(u<=CH.tap)return vol(u);/* elle s'enroule sur le dôme derrière la pierre, un tour au-dessus de l'autre */const rond=u=>{const P=[],A=chA(u),e=chO(.1,.78),m=70;for(let i=0;i<=m;i++){const v=i/m;if(v<.3){const k=v/.3;P.push([lp(M[0],e[0],k),lp(M[1],e[1],k)+Sn(PI*k)*(7+4*Sn(u*21)),1])}else{const k=(v-.3)/.7,a=.1+(A-.1)*k,z=lp(.78,1,Math.pow(k,6)),p=chO(a,z);P.push([p[0],p[1]+9-a*1.9,Sn(a)>0||k>.96&&Sn(A)>0?1:0])}}return P};if(u<=EF)return rond(u);
 /* lâchée après le coup, elle retombe devant nous */const d=u-chM(X),k=sm(w(d,0,.34)),A=EF<=CH.tap?vol(CH.tap):rond(EF),B0_=solP(M,HX-6,u,g==null?.3:g),b=g!=null?1-sm(w(g,1.05,1.7)):1-sm(w(d,.7,1.3));if(b<=.02)return null;const B=A.map((_,i)=>{const v=i/(A.length-1)*(B0_.length-1),j=Math.min(B0_.length-2,Math.floor(v));return mil(B0_[j],B0_[j+1],v-j)}),P=A.map((p,i)=>[lp(p[0],lp(M[0]-34,B[i][0],b),k),lp(p[1],B[i][1],k*k)]);
 if(X&&X.rate){/* plus de dôme : la chaîne se resserre et suit la pierre jusqu'à lui */const o=chute_(u,X),z=A[A.length-1],e=w(u,EF,X.uM),se=EF>CH.tap?.45*e*(1-k):0;P.forEach((p,i)=>{const v=Math.pow(i/(P.length-1),2)*(1-k);p[0]=lp(p[0]+(o[0]-z[0])*v,HX+20,p[2]===undefined&&i>P.length*.3?se:0);p[1]+=(o[1]-z[1])*v})}
 return P}
const chute_=(u,X)=>{const a=roc(chF(X),X.F),v=w(u,chF(X),X.uM),k=v*v*.5+v*.5;return[lp(a[0],chI[0],k),lp(a[1],chI[1],k)]};
const tombe=(d,O)=>{const k=w(d,0,.5),q=w(d,.5,TB),A=rocA(O[2]||CH.tap),S0=O[2]?rocS(O[2],{}):1.95,A1=Math.round(A/TAU+.35)*TAU+BR.a;return[lp(O[0],BR.x,k),d<.5?lp(O[1],BR.y,k*k)-70*Sn(PI*k)*(1-k*.4):BR.y-9*Sn(PI*q),lp(A,A1,sm(k))-.6*Sn(PI*k)+.09*Sn(PI*q),lp(S0,BR.s,sm(k))]};
function rondeau(c,P,u,X,dev){let L=[];const jette=()=>{if(L.length>1)fil(c,L,9.4,.52,GY);L=[]};for(const p of P){if(!!p[2]===dev)L.push(p);else{if(L.length)L.push(p);jette()}}jette();const a=chA(u),o=roc(u,X.F),s=rocS(u,X.F);if((Sn(a)>0||u<CH.tap+.1)!==dev)return;
 {const T=[];for(let j=0;j<=10;j++){const q=Math.max(CH.tap,u-.15+.15*j/10);T.push(roc(q,X.F))}bande(c,v=>surP(T,v),0,1,50*s*.6,['#4b588f','#6f7fb6','#aebbe2'],.3,12)}
 {/* son ombre glisse sur la dalle, devant la vitre quand il passe devant */const d=Math.max(0,Sn(a));c.fillStyle=`rgba(4,5,18,${.38+.2*d})`;c.beginPath();c.ellipse(o[0]+3,GY+4+(Sn(a)>0?46:20)*Sn(a),46*s*.84,6+4*d,0,0,TAU);c.fill()}morceau(c,o[0],o[1],rocA(u),s);
 if(dev)for(const h of [CH.tap,CH.tap+.62,CH.tap+1.24]){const e=u-h;if(e>0&&e<.35){pierres(c,o[0],o[1],e,4,811+Math.round(h*10),.6);poudre(c,HX+RD*.6,e/.35,6,813,.7)}}}
const chaineS={nom:'La chaîne',coups:P=>[{t:CH.tap,sorte:'garde',x:HX+RD,k:1.15}],bruits:[[CH.part,'chaine',.8],[CH.arr,'arrache',1],[CH.tap+.5,'chaine',.8],[CH.tap+1.1,'chaine',.9],[CH.fin+.5,'arrache',.6]],dur:CH.fin,apres:.24,pause:'moyen',fin:.55,gestes:()=>[{k:'saut',t:CH.T},{k:'tenir',de:CH.tap-.24,t:CH.fin,ca:-.42,coups:[CH.tap,CH.tap+.62,CH.tap+1.24].filter(t=>t<CH.fin-.1)}],sec:[[CH.arr,8],[CH.tap,12],[CH.tap+.62,4],[CH.tap+1.24,4]],vent:u=>u>2.1?.45*sm(w(u,2.1,2.4))*Math.exp(-Math.max(0,u-CH.fin)*2):0,
 /* la hallebarde plantée le tient. Il lance de la hanche, tire de tout son dos, puis tourne avec la pierre et tombe avec elle */clesH:C7C.clesH(CH,REV),
 av:[[.7,.92,AV0-32,11],[1.56,1.76,AV0-14,8],[2.52,2.74,AV0-48,13],[4.8,5.1,AV0,7]],ar:[[.06,.34,AR0+26,8],[1.8,2.04,AR0+44,8],[2.44,2.66,AR0+16,9],[4.9,5.2,AR0,7]],
 sansQ:u=>u>.36&&u<CH.fin+.7,
 dos(c,u,X){const g=X.g;if(u>.3&&u<CH.part+.03&&g==null){/* le mou qu'il ramasse avant de lancer */const q=corps(X.F,X.t),k=sm(w(u,.3,.6)),M=[q.main[0],q.main[1]+4],P=[];for(let i=0;i<=16;i++){const v=i/16;P.push([M[0]+Sn(v*PI)*34*k+v*20*k-lp(0,70,sm(w(u,.72,CH.part)))*v,Math.min(GY+3,M[1]+v*lp(34,150,k)-Sn(v*PI)*10)])}fil(c,P,9.4,.5,GY)}
  const P=chPts(X.F,X.t,u,g,X);X.pch=P;if(P&&u>CH.tap&&u<=chF(X))rondeau(c,P,u,X,false);if(P&&u<CH.arr){fil(c,P,9.4,.52,GY);if(u<CH.retour){/* elle racle : étincelles et poussière sous sa tête */const x=P[P.length-1][0];for(let i=0;i<6;i++){const d=u-CH.part-.05-i*.055;if(d>0&&d<.3){const p=[lp(PX-90,-150,cl(w(CH.part+.05+i*.055,CH.part,1.3))),GY+2];traits(c,p,d*1.4,10,260,41+i,-.6,1.7,['#ffcf8a','#fffbe6'],700)}}poudre(c,x+60,w(u,CH.part,1.9),12,47,1)}}
  if(u>CH.arr){const d=u-CH.arr;const C=prend(X.F);pierres(c,C[0],C[1]+10,d,X.F.deja?5:12,221,X.F.deja?.6:1,190);poudre(c,C[0],w(d,0,1),10,223,1)}},
 dev(c,u,X){const g=X.g,P=X.pch;if(u<CH.arr)return;if(u>CH.tap&&u<=chF(X)){if(P)rondeau(c,P,u,X,true);return}const EF=chF(X),d=u-chM(X);if(u<=CH.tap){/* la traînée de la pierre dans l'air */const L=[];for(let j=0;j<=12;j++)L.push(roc(Math.max(CH.arr,u-.16+.16*j/12),X.F));if(u>1.95)bande(c,v=>surP(L,v),0,1,54*rocS(u,X.F)*.62,['#4b588f','#6f7fb6','#aebbe2'],.34,16);for(let j=0;j<10;j++){/* des miettes s'en détachent */const t0=1.8+j*.09,q=u-t0;if(q>0&&q<.5){const o=roc(t0,X.F),e=roc(t0+.02,X.F),z=3+4*HZ(j,5);const x=o[0]+(e[0]-o[0])*14*q+20*(HZ(j,6)-.5),y=o[1]+(e[1]-o[1])*14*q+500*q*q;poly(c,[[x-z,y],[x,y-z],[x+z,y+z*.3],[x,y+z*.8]],T('marbre',.4+.3*HZ(j,7)))}}}
  if(P&&!(u>2.24&&u<CH.tap-.01))fil(c,P,9.4,.52,GY);else if(P){const M=P[0],B=P[Math.min(6,P.length-1)],l=Math.hypot(B[0]-M[0],B[1]-M[1])||1,e=[(B[0]-M[0])/l,(B[1]-M[1])/l],v=Math.min(1,l/40);if(v>.3)fil(c,[[M[0]+e[0]*8,M[1]-4+e[1]*8],[M[0]+e[0]*24,M[1]-2+e[1]*24],[M[0]+e[0]*60*v,M[1]+e[1]*60*v]],9.4,.52,GY)}
  if(d<0){const o=u>EF?chute_(u,X):roc(u,X.F),s_=rocS(u,X.F),a=rocA(u);if(o[1]>300){c.fillStyle=`rgba(4,5,18,${.4*w(o[1],300,400)})`;c.beginPath();c.ellipse(o[0],GY+6,44*s_,6,0,0,TAU);c.fill()}morceau(c,o[0],o[1],a,s_);/* deux tours de chaîne le tiennent */for(const k of [-9,9]){const L=[];for(let i=0;i<=8;i++){const v=i/8,y=lp(-20,20,v),x=k+5*Sn(PI*v);L.push([o[0]+(x*Cs(a)-y*Sn(a))*s_,o[1]+(x*Sn(a)+y*Cs(a))*s_])}PR.filP(c,L,6.6,.25)}if(u>1.76&&u<2.12)poudre(c,o[0]-30,w(u,1.76,2.3),9,229,1)}
  else{/* il rebondit sur notre garde, entier, et retombe au pied de la brèche */const O=X.rate?[...chI,X.uM]:[...roc(EF,X.F),EF];pierres(c,O[0],O[1],d,16,231,1,60);if(d<TB){const B=tombe(d,O);morceau(c,...B)}poudre(c,O[0],w(d,0,1),12,233,1.1);poudre(c,BR.x,w(d,.42,1.4),14,235,1.1);if(d<.5)lueur(c,O[0],O[1],110,'226,234,255',.6*Math.exp(-d*9))}},
 reste(c,u,F,X){/* la balustrade n'est plus là, et ne revient pas ; le bloc, lui, reste au sol */if(u>=CH.arr||F.deja)trou(c);if((F.deja&&u<CH.arr||u>=chM(X)+TB)&&!(X&&X.g>PI_.a&&X.g<PI_.fin))pose_(c)},
 marque(c,u,X){if(u>2.24&&u<CH.tap-.01){const P=chPts(X.F,X.t,u,null);if(P)fil(c,P,9.4,.52,GY)}/* la rayure qu'elle laisse dans la dalle */const k=cl(w(u,CH.part,1.3)),a=1-sm(w(u,4.4,5.6));if(k>0&&a>0){const f=v=>[lp(PX-100,-150,v),GY+5+1.6*Sn(v*11)];c.save();c.globalAlpha*=a;bande(c,f,0,k,3.4,['#0b0e22','#0b0e22',T('marbre',.6)],.8,24);c.restore()}},
 contre:C7C.contre(AR0,AV0,BR,EF,GY,H0,NS,PI_,REV,TAU,choc,espritC,lienC,morceau,pierreV,pierres,piste,poudre,sm,touche,w),
 rate:{touche:.14,tot:3.46,chute:.14,dev(c,g){choc(c,[HX+10,GY-80],g,1,-2.2,13,BLC)}}};
let FA=null;
let FB=null;
function ancien(c,x,y,s,sens,o,a,al){if(al<=.02||s<=.05)return;if(!FA)[FA,FB]=[0,1].map(()=>{const e=document.createElement('canvas');e.width=520;e.height=440;return e});const g=FA.getContext('2d'),b=FB.getContext('2d');for(const q of [g,b]){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,520,440)}b.setTransform(2,0,0,2,260-2*HX,400-2*GY);LB.drawWatcher(b,HX,GY,'idle',a,{id:'a',femme:0,lanternCol:'#e8f0ff',breath:false,...o});b.setTransform(1,0,0,1,0,0);
 /* ses creux deviennent bleus, ses clairs restent blancs : on lit encore le manteau, le capuchon, le bâton */g.drawImage(FB,0,0);g.globalCompositeOperation='screen';const l=g.createLinearGradient(0,40,0,410);l.addColorStop(0,'rgb(132,158,236)');l.addColorStop(.55,'rgb(84,108,200)');l.addColorStop(1,'rgb(52,70,158)');g.fillStyle=l;g.fillRect(0,0,520,440);g.globalCompositeOperation='source-over';g.fillStyle='rgba(188,206,255,.34)';g.fillRect(0,0,520,440);/* il se défait vers le bas */const f=b.createLinearGradient(0,330,0,408);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,.85)');b.globalCompositeOperation='destination-out';b.fillStyle=f;b.fillRect(0,320,520,120);g.globalCompositeOperation='destination-in';g.drawImage(FB,0,0);
 c.save();c.translate(x,y);c.scale(sens*s,s);c.globalAlpha*=al;c.drawImage(FA,-130,-200,260,220);c.restore()}
const ecPos=C7C.ecPos(EC,GARDE,PI,Sn,TAU,corps,ecSol,lp,sm,w);
const ronde=(i,u,X)=>{const p=ronde_(i,u);if(!X||!X.rate)return p;/* plus de dôme : ils se referment sur lui */const a=X.uB!=null?X.uB:X.uM-.24,k=sm(w(u,a,X.uM));if(k<=0)return p;if(p.q>.55){const z=ronde_(i,a);return{...z,al:z.al*(1-w(u,a,a+.16)),b:Math.max(z.b,w(u,a,a+.16))}}return{...p,x:lp(p.x,HX+(p.sens<0?26:-26),k),y:lp(p.y,GY+4,k),s:lp(p.s,1.1,k),al:p.al*(1-sm(w(u,X.uM-.02,X.uM+.3))),rx:p.rx==null?null:lp(p.rx,40,k),b:Math.max(p.b||0,sm(w(u,X.uM-.05,X.uM+.2)))}};
const ronde_=(i,u)=>{const S0=ecSol(i),e=EC.T2+i*EC.pas,t1=e-.32,b=w(u,EC.pleine-.66+i*.16,EC.pleine-.3+i*.16),q=b*b*(3-2*b),rx=RD+62;if(u<t1)return{x:S0[0],y:S0[1]+19,s:1.16,sens:-1,o:DEBOUT,al:sm(w(u,EC.appel+i*.1,EC.appel+.4+i*.1)),nait:w(u,EC.appel+i*.1,EC.appel+.45+i*.1),front:1};if(u<e){const v=w(u,t1,e),k=v*v*.6+v*.4;return{x:lp(S0[0],HX+rx,k),y:lp(S0[1]+19,GY+6,k),s:1.16,sens:-1,o:TOUR,al:1,front:1}}const an=(u-e)*(6.6+2.4*q)+.02,z=Sn(an);return{an,q,x:lp(HX+Cs(an)*rx,CLB[0],q)+Cs(an)*30*q*(1-q),y:lp(GY+2+z*rx*.2,CLB[1]+20,q),s:lp(1.12+.14*z,.12,q),sens:z>0?-1:1,o:TOUR,al:(1-w(b,.85,1))*(z>0?.95:.7),front:z>0,rx:lp(rx,24,q),cy:lp(GY-34,CLB[1],q),b}};
const bouE=u=>CLR*Math.pow(EC.T.reduce((m,_,i)=>m+sm(w(u,EC.pleine-.5+i*.16,EC.pleine-.28+i*.16)),0)/EC.T.length,.6);
function lesTrois(c,u,dev,a,X){for(let i=0;i<EC.T.length;i++){const p=ronde(i,u,X);if(p.al<=0)continue;if(p.an!=null){/* leur lumière s'étire derrière eux */const n=Math.min(2.9,p.an);for(const [dy,e] of [[-22,17],[-66,24]]){const f=z=>[lp(HX,CLB[0],p.q)+Cs(z)*p.rx,p.cy+(dy+34)*(1-p.q)+Sn(z)*p.rx*.2-20*(p.an-z)*(1-p.q)];/* une traîne d'un seul trait, coupée là où elle passe derrière le dôme */let z0=p.an-n;while(z0<p.an-.02){const m=Math.floor(z0/PI+1e-6),z1=Math.min(p.an,(m+1)*PI);if((m%2===0)===dev&&z1-z0>.05)son(c,f,z0,z1,e*(1-.6*p.q),(dev?.95:.5)*(1-p.b),i*2+(e>20?1:0),u,24);z0=z1+1e-4}}}
  if(p.front===(dev?true:false)||(p.an==null&&dev)){if(p.nait!=null&&p.nait<1)for(let j=0;j<4;j++)meche(c,[0,1,2,3,4].map(k=>[p.x+(j-1.5)*13+5*Sn(k+j+u*9),GY+2-k*26*p.nait]),7,BL[2],.7*Sn(PI*p.nait));ancien(c,p.x,p.y+(p.nait!=null?14*(1-p.nait):0),p.s,p.sens,p.o,a+i*1.3,.92*p.al);lueur(c,p.x,p.y-60*p.s,90*p.s,'190,208,255',.35*p.al)}}}
const eclatsS={nom:'Les éclats',coups:P=>EC.T.map((t,i)=>({t,sorte:'garde',x:GARDE[0],k:.7+.2*i,son:'eclat'})),dur:EC.rel,pause:'lourd',fin:.45,gestes:()=>[...EC.T.map(t=>({k:'tap',t})),{k:'tenir',de:EC.T2-.24,t:EC.rel,rel:1,ca:-.35,ca3:-1.5,coups:[EC.T2,EC.T2+.35,EC.T2+.7]}],sec:EC.T.map(t=>[t-EC.vol,4]),vent:u=>u>EC.appel?.35*sm(w(u,EC.appel,EC.appel+.3))*(1-sm(w(u,EC.pleine-.5,EC.pleine))):0,
 /* trois coups de taille, chacun de tout le corps ; puis il relève l'arme et les appelle */clesH:C7C.clesH_3(EC,HACHE,REV),
 av:[[.72,.94,AV0-22,9],[1.4,1.6,AV0-34,8],[2.09,2.33,AV0-14,8],[2.91,3.13,AV0-48,11],[4.9,5.17,AV0,7]],ar:[[2.15,2.37,AR0+12,6],[5.05,5.35,AR0,6]],
 dos(c,u,X){for(let i=0;i<EC.T.length;i++){const h=EC.T[i];if(rang(u,h-.44,h+.1)){/* le fil de la lame laisse sa lumière dans l'air */const P=[];for(let j=0;j<=14;j++)P.push(corps(X.F,X.t0+Math.max(h-.44,u-.16+.16*j/14)).lame);bande(c,v=>surP(P,v),0,1,24*Sn(PI*w(u,h-.42,h+.1)),BL.slice(1),.55,18)}}
  const q=corps(X.F,X.t);if(q.fer&&u>EC.appel-.2&&u<EC.rel)lueur(c,q.fer[0],q.fer[1],90,'226,234,255',.7*sm(w(u,EC.appel-.2,EC.appel+.1))*(1-sm(w(u,EC.rel-.3,EC.rel))));if(X.g==null&&u>EC.appel)lesTrois(c,u,false,X.t,X)},
 dev(c,u,X){const g=X.g;for(let i=0;i<EC.T.length;i++){const h=EC.T[i],p=ecPos(X.F,X.t0,i,u);if(p&&(p.sol==null||u<EC.appel+.5+i*.1)){const al=p.sol>0?1-sm(w(u,EC.appel+.2+i*.1,EC.appel+.5+i*.1)):1,pu=p.sol>0?.35+.25*Sn(u*7+i)+sm(w(u,EC.appel-.3,EC.appel+.1)):0;
    if(p.vol!=null){/* il le porte devant lui, lancé de tout son poids */const k=sm(p.vol*1.6);ancien(c,p.x+70*k,GY+6-40*(1-k),lp(.55,1.2,k),-1,CHARGE,X.t+i,.95*sm(p.vol*3.4));bande(c,v=>{const k=v*v*.7+v*.3;return[lp(p.L[0],p.B[0],k)+20,lp(p.L[1],p.B[1],k)-14*Sn(PI*v)]},Math.max(0,p.vol-.6),p.vol,24,BL.slice(1),.7,14)}
    if(p.sol>0){c.fillStyle=`rgba(4,5,18,${.45*al})`;c.beginPath();c.ellipse(p.x+2,GY+5,17,3.4,0,0,TAU);c.fill()}lueur(c,p.x,p.y,56,'226,234,255',(.55+pu*.5)*al);eclat(c,p.x,p.y,p.a,p.l,al,u*2+i)}
   const d=u-h;if(d>=0&&d<.6){/* arrêté net, l'homme se défait en rubans */ancien(c,GARDE[0]+90+14*d,GY+6,1.2+.2*d,-1,CHARGE,X.t+i,.8*Math.pow(1-d/.6,2));for(let j=0;j<8;j++){const a=-1.2+HZ(j,61+i)*2.2,v=60+150*HZ(j,62+i),f=z=>[GARDE[0]+70+Cs(a+z*.7)*(v*d*1.6+34*z),GARDE[1]+30-90*(HZ(j,63)-.5)+Sn(a+z*.7)*(v*d*1.6+34*z)-40*d];bande(c,f,0,1,12*(1-d/.6),BL.slice(1),.8*(1-d/.6),7)}}}
  if(g!=null){/* la boule crève, ses deux éclats se dressent, l'esprit les frappe */if(g<.3)boule(c,CLB[0]+2.2*Sn(g*70),CLB[1]+1.8*Cs(g*83),CLR*(1+.25*w(g,.1,.26))*(1-w(g,.26,.3)),u,1);for(let i=0;i<EC.T.length;i++){const p=ecVol(X,i,g);if(!p)continue;if(p.A)EF.flot(c,v=>mil(p.A,p.B,v),v=>13*w(v,Math.max(0,p.z-.8),p.z),Math.max(0,p.z-.8),p.z,g,'or',{nf:8,nl:3,vit:700});lueur(c,p.x,p.y,p.A?60:46,'255,206,120',.55);eclat(c,p.x,p.y,p.a,p.l,1,u*2+i)}return}
  if(u<EC.appel||X.seul)return;lesTrois(c,u,true,X.t,X);if(!X.tient)return;const tr=u>=EC.pleine?1:0,fu=X.court?w(u,EC.rel,EC.rel+.42):0;/* au milieu d'un combo, relâchée, elle se dénoue et s'envole */if(fu>0)for(let j=0;j<9;j++){const a=j*TAU/9+fu*2,R=CLR*(.6+3.4*fu);son(c,z=>[CLB[0]+Cs(a+z)*(R+20*z),CLB[1]-60*fu*fu+Sn(a+z)*(R+20*z)*.8],0,.8,9,.9*Sn(PI*fu),j,u,8)}if(!fu)nourrit(c,bouE(u),u,w(u,EC.pleine-.5,EC.pleine));boule(c,CLB[0]+tr*2.2*Sn(u*70)*(1-fu),CLB[1]+tr*1.8*Cs(u*83)*(1-fu),bouE(u)*(1-sm(fu*1.6)),u,tr*w(u,EC.pleine,EC.pleine+.2))},
 contre:{dur:2.8,h:EC.h[0],h0:.7,/* la boule crève : l'esprit frappe ses deux éclats, coup droit, puis revers */arrets:[[.56,.04],[.86,.04],[EC.h[1],.1]],bruits:[[.4,'elan',.8],[.56,'eclat',.6],[.72,'elan',.8],[.86,'eclat',.7],[EC.h[1],'garde',.8]],
  H:piste([[0,{hx:26,hy:-104,sa:-1.5,q:-.04,glow:1}],[.5,{...H0}]],H0),
  /* il se couvre avec la hampe, tenue large ; le premier la lui rabat dessus, le second la lui arrache d'une main et lui renverse le buste */clesH:C7C.clesH_6(REV),
  av:[[.8,.96,AV0+16,6],[1.1,1.32,AV0+44,9],[2.2,2.48,AV0,8]],ar:[[.76,.92,AR0+26,8],[1.04,1.22,AR0+62,11],[1.95,2.25,AR0,8]],chocs:[[EC.h[0],.9],[EC.h[1],1.2]],
  dos(c,g,X){espritC(c,espritDe(X.CT||'eclats',X),g,[[.42,.62],[.76,.98]])},
  dev(c,g,X){lienC(c,espritDe(X.CT||'eclats',X),g,X);traits(c,CLB,g-.27,14,380,71,0,2.6);lueur(c,CLB[0],CLB[1],130,'255,226,170',g>.27?Math.exp(-(g-.27)*8):0);NS.eclats.frappe.forEach((f,i)=>touche(c,EV[i],g-f,75+i,.9,i?-.5:.2));EC.h.forEach((h,i)=>{const d=g-h;if(d>=0){const P=ecBut(X,i,h);brisure(c,P,d,.78+.1*i,81+i*7);/* l'éclat se brise sur l'acier : ses morceaux retombent */if(d<.9)for(let j=0;j<6;j++){const a=2.4+(HZ(j,83+i)-.5)*2.6,v=90+130*HZ(j,84+i),x=P[0]+Cs(a)*v*d,y=Math.min(GY+2,P[1]+Sn(a)*v*d*.7-60*d+560*d*d);eclat(c,x,y,j+d*9,15+8*HZ(j,86),1-sm(w(d,.55,.9)),d*12+j)}}})}},
 rate:{touche:.36,tot:4.1,chute:.2,dev(c,g,X){lache(c,g,X,bouE);choc(c,[HX+2,GY-88],g,1.3,-PI/2,141,BLC)}}};
const ecBut=(X,i,h)=>{if(X.but)return X.but[i];const q=corps(X.F,X.tc+h);/* le premier au buste, le second à l'épaule, sous le visage */return i?[lp(q.torse[0],q.tete[0],.55)-6,lp(q.torse[1],q.tete[1],.55)]:[q.torse[0]-12,q.torse[1]]};
function lache(c,g,X,ray,N){if(X.uB==null||g>=0||g<-.2)return;const r=ray(X.uB),k=w(g,-.2,0),y=lp(CLB[1],GY-92,k*k);EF.traine(c,[0,.25,.5,.75,1].map(v=>[lp(CLB[0],HX+2,k*v),lp(CLB[1],y,v)]),r*.5*k,N?'encre7':'lum7',g+3);boule(c,lp(CLB[0],HX+2,k),y,r,3+g,0,N)}
const courant=(S,l,a,k)=>{if(k>=1)return FL.chemin(S,l,64,a,1);const q=Math.min(FL.fin,a*(S[2]||1.5)),p=FL.chemin(S,S[4]?l*S[4]:l,64,q,0);/* l'ombre part du sol : elle se lève jusqu'à sa poitrine, sinon on croirait à un saut */if(S[3])p[1]-=S[3]*sm(w(q,.12,.5));return k<=0?p:mil(p,FL.chemin(S,l,64,a,1),k)};
const nappeM=C7C.nappeM(EF,FL,GY,RY,cl,courant,lp,sm,w);
function nappe(c,S,u,u1,k,dev){const tete=u-RY.part,queue=Math.max(0,u-u1);if(tete<=0||queue>=FL.fin)return;const f=(l,o)=>v=>{const p=courant(S,l,v,k);return[p[0]+2.5*Sn(v*22-u*30+l*9)*(o||0),p[1]+3*Sn(v*17-u*26+l*7)*(o||0)]},n=28;
 /* une trentaine de filets, aucun ne part ni ne finit avec les autres : le courant n'a pas de bout, il se défait. Les larges font son corps, les fins courent dedans */const z=queue,b=Math.min(FL.fin,tete);
 for(let j=0;j<26;j++){const gros=j<9,l=(gros?(j+.5)/9:HZ(j,31))*.56;if((l<.3)!==dev)continue;const r1=HZ(j,3),r2=HZ(j,4),b_=Math.min(FL.fin*(1-.16*r2),tete-(gros?.03:0)-.2*r1*r1*sm(tete*4)),z_=queue>0?Math.max(0,queue-(gros?.02:0)-.24*r2*sm(queue*4)):0,L=b_-z_;if(L<.03)continue;son(c,f(l,1),z_,b_,gros?19-3*Math.abs(j-3.5)*.6:5+5*HZ(j,5),(gros?.3:.62)*(dev?1:.65),j,u,gros?26:22,[z_>0?Math.min(.5,.2/L):Math.min(.2,.02/L),Math.min(.6,.26/L)])}
 /* des éclats de lumière filent dedans, plus vite que lui */if(dev)for(let j=0;j<7;j++){const v=((u*1.5+HZ(j,7)*FL.fin)%FL.fin),a=Math.max(z,v-.16);if(v<b&&v-a>.02)bande(c,f(.04+.24*HZ(j,8),1),a,v,8,['#ffffff','#ffffff','#ffffff'],.85,8)}}
const lameX=u=>lp(PX-120,-190,w(u,RY.coup,RY.coup+.7));
const tLame=x=>RY.coup+.7*w(PX-120-x,0,PX+70);
const jeuF=(i,k)=>(HZ(i,k)-.5);
function devant(c,i,a,b,d,h){const yb=j=>FY+11+17*HZ(j,515),xj=j=>7*jeuF(j,516),k=sm(d/.07)*lp(1,.34+.2*h,sm(w(d,.1,.42)))+.05*Math.exp(-d*5)*Sn(d*42),L=17*(.55+.9*h)*k,X=v=>785+(v-785)/ech(FY),XA=X(b),XB=X(a),y0=FY+3,g2=3*HZ(i,517),H0_=[mx(XA,yb(i+1))+xj(i+1)+g2,yb(i+1)],H1=[mx(XB,yb(i))+xj(i)-g2,yb(i)],A0=[mx(XA,y0)+xj(i+3),y0],B0_=[mx(XB,y0)+xj(i+2),y0],t_=(h-.45)*.8*L,A1=[A0[0]+2,A0[1]-L-t_],B1=[B0_[0]+2,B0_[1]-L+t_],mh=.3+.4*HZ(i,518),M1=[lp(A1[0],B1[0],mh),lp(A1[1],B1[1],mh)+4*jeuF(i,519)],P=[A1,M1,B1,H1,H0_];
 /* son ombre dans la faille */poly(c,[A1,B1,[B0_[0],FY+4],[A0[0],FY+4]],'rgba(5,6,22,.55)');
 const C=SL.C;if(C){const q=C.width/1300,det=(H1[0]-H0_[0])*(A0[1]-H0_[1])-(A0[0]-H0_[0])*(H1[1]-H0_[1]),px=H1[0]-H0_[0],py=H1[1]-H0_[1],qx=A0[0]-H0_[0],qy=A0[1]-H0_[1],Ux=px,Uy=py,Vx=A1[0]-H0_[0],Vy=A1[1]-H0_[1],m=(Ux*qy-Vx*py)/det,n=(Vx*px-Ux*qx)/det,o=(Uy*qy-Vy*py)/det,r=(Vy*px-Uy*qx)/det;c.save();c.beginPath();P.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();c.save();c.transform(m,o,n,r,H0_[0]-m*H0_[0]-n*H0_[1],H0_[1]-o*H0_[0]-r*H0_[1]);const x0=Math.max(-169,A0[0]-60),y=FY-8;c.drawImage(C,(x0+170)*q,(y+140)*q,(B0_[0]-A0[0]+130)*q,46*q,x0,y,B0_[0]-A0[0]+130,46);c.restore();
  const G_=c.createLinearGradient(0,Math.min(A1[1],B1[1]),0,Math.max(H0_[1],H1[1])),l=h>.5?'196,208,246':'8,10,34';G_.addColorStop(0,`rgba(${l},${.32*Math.min(1,k*1.6)})`);G_.addColorStop(.8,`rgba(${l},0)`);c.fillStyle=G_;c.fillRect(-190,FY-40,1340,90);c.restore()}
 ligne(c,[A1,M1,B1],T('marbre',.86,.85),1.4);/* la cassure des côtés meurt vers le sol */ligne(c,[B1,mil(B1,H1,.62)],T('marbre',.08,.7),1.3)}
function faille(c,u,dev){if(u<=RY.coup)return;const x=lameX(u),X=v=>785+(v-785)/ech(FY),n=30,pas=(PX-108+190)/n,mort=1-sm(w(u,RY.saut+.5,RY.saut+1.9)),bord=(i,s)=>{const x0=PX-108-i*pas,d=u-tLame(x0),o=d<=0?0:sm(d/.08)*lp(1,.42,sm(w(d,.15,.7)));return[x0+9*jeuF(i,501+s),FY+s*(1+5.5*o*(.25+1.5*HZ(i,503+s))),o,d]};
 const m=Math.min(n,Math.floor((PX-108-x)/pas)),H=[],B=[];for(let i=0;i<=m;i++){H.push(bord(i,-1));B.push(bord(i,1))}H.push([x,FY,0,0]);
 const dalle=(i,s)=>{/* une dalle du bord : son côté libre se soulève, l'autre reste au sol */const a=PX-108-i*pas*2.5,b=a-pas*2.5+1,d=u-tLame((a+b)/2);if(d<=0||a<-190)return;const h=HZ(i,511+s);if(s>0){devant(c,i,a,b,d,h);return}const k=sm(d/.07)*lp(1,.36+.14*h,sm(w(d,.1,.42)))+.05*Math.exp(-d*5)*Sn(d*42),L=(s<0?30:17)*(.65+.7*h)*k,y0=s<0?FY-17:FY+4,y1=s<0?FY-3:FY+24,XA=X(b),XB=X(a),Q=[[mx(XA,y0),y0],[mx(XB,y0),y0],[mx(XB,y1),y1],[mx(XA,y1),y1]],inc=(h-.4)*.7*L,P=s<0?[Q[0],Q[1],[Q[2][0]+2,Q[2][1]-L+inc],[Q[3][0]+2,Q[3][1]-L-inc]]:[[Q[0][0],Q[0][1]-L-inc],[Q[1][0],Q[1][1]-L+inc],Q[2],Q[3]];
  if(s<0){/* sa tranche cassée, tournée vers nous, éclairée par la faille */const g=c.createLinearGradient(0,P[3][1],0,FY);g.addColorStop(0,T('marbre',.5));g.addColorStop(.35,T('marbre',.3));g.addColorStop(1,mort>.02?`rgba(${lp(20,150,mort)|0},${lp(24,174,mort)|0},${lp(52,246,mort)|0},1)`:T('marbre',.1));poly(c,[P[3],mil(P[3],P[2],.4+.2*h).map((v,q)=>q?v+3*h:v),P[2],[Q[2][0],FY],[Q[3][0],FY]],g)}
  colle(c,Q,P);poly(c,P,s<0?'rgba(6,8,30,.3)':`rgba(214,224,255,${.2*k})`);ligne(c,s<0?[P[3],P[2]]:[P[0],P[1]],T('marbre',.86,.9),1.4);if(s>0)ligne(c,[P[1],P[2]],T('marbre',.08,.7),1.2)};
 if(!dev){if(m>0){/* le vide, sa lèvre du fond, et la lumière au fond */const f=[...H,...B.slice().reverse()];poly(c,f,'#05071a');c.save();c.beginPath();f.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();const g=c.createLinearGradient(0,FY-8,0,FY+8);g.addColorStop(0,T('marbre',.34));g.addColorStop(.4,`rgba(110,136,226,${.85*mort})`);g.addColorStop(1,`rgba(236,242,255,${mort})`);c.fillStyle=g;c.fillRect(-190,FY-10,1300,20);c.restore();ligne(c,B.map(p=>[p[0],p[1]]),T('marbre',.72,.8),1.2)}
  for(let i=0;i<14;i++)dalle(i,-1);return}
 /* le rideau de lumière : il jaillit sous la lame et retombe derrière elle */const pr=w(u,RY.coup,RY.coup+.7),vie=1-sm(w(u,RY.coup+.62,RY.coup+.78)),haut=lp(128,58,sm(w(pr,.05,.62)));
 for(let i=0;i<34;i++){const x0=PX-112-i*(PX+70)/33+8*jeuF(i,521),d=u-tLame(x0);if(d<=0||d>.62)continue;const q=HZ(i,522),h=(d<.05?sm(d/.05):Math.exp(-(d-.05)*3.4))*lp(128,58,sm(w(PX-112-x0,20,360)))*(.55+.55*q),pn=10+26*q+90*d;son(c,v=>[x0+pn*v*v+3*Sn(v*6+u*22+i),FY-h*v],0,1,(11+9*HZ(i,523))*(1-d*.9),.95*(1-w(d,.3,.62)),i,u,12,[.05,.75])}
 if(vie>0){/* la lame elle-même, au bout de la déchirure : elle se courbe vers nous comme une étrave */lueur(c,x+18,FY-haut*.35,haut*1.25,'150,176,255',.6*vie);for(let j=0;j<5;j++){const h=haut*(1-.13*j)*sm(w(u,RY.coup,RY.coup+.06));son(c,v=>[x+j*9+4*Sn(v*5+u*30+j)-20*Sn(PI*v*.55)+(34+8*j)*v*v,FY+2-h*v],0,1,(j?19:25),vie*(j?.95:1.25),50+j,u,18,[.04,.55])}bande(c,v=>[x-20*Sn(PI*v*.55)+34*v*v,FY+3-haut*v],0,1,8,['#dfe8ff','#ffffff','#ffffff'],vie,16)}
 for(let i=0;i<14;i++)dalle(i,1)}
const rayonS={nom:'Le rayon',coups:P=>[{t:RY.T,sorte:'brulure',x:PX-110,x1:HX+RD-30,k:1,son:'rayon',fx:HX+RD,fy:GY-70},{t:RY.coup,sorte:'dalle',x:Math.min(P(RY.coup).fer[0],PX-100),k:1.25,son:'hallebarde'}],dur:RY.saut,apres:SAUT[1],pause:'lourd',fin:.62,gestes:()=>[{k:'tenir',de:RY.T-.22,t:RY.fin,ca:-.45,ca3:-.66,coups:[RY.T,RY.T+.4,RY.T+.8]},{k:'saut',t:RY.saut}],sec:[[RY.part,5],[RY.coup,11]],vent:u=>.4*sm(w(u,RY.part,RY.part+.2))*(1-sm(w(u,RY.fin-.2,RY.fin+.3)))+(u>RY.coup?.5*Math.exp(-(u-RY.coup)*2):0),
 /* appuyé sur l'arme, il ouvre la lanterne de l'autre main ; la lumière le pousse en arrière. Puis il arme derrière l'épaule et fend la dalle */clesH:C7C.clesH_4(HACHE,REV,RY),av:[[.74,.98,AV0-26,8],[3.02,3.22,AV0-8,9],[3.26,3.44,AV0-56,12],[4.55,4.82,AV0,7]],ar:[[3,3.2,AR0+12,6],[4.7,4.96,AR0,6]],
 marque(c,u,X){/* la lanterne prend toute la lumière de la salle */const n=sm(w(u,.7,RY.part))*(1-sm(w(u,RY.fin-.1,RY.fin+.5)));if(n>0){c.fillStyle=`rgba(4,5,20,${.42*n})`;c.fillRect(...LARGE_);const S=ryS(corps(X.F,X.t)),k=sm(w(u,RY.part-.03,RY.part+.06))*(1-sm(w(u,RY.fin-.2,RY.fin+.2)));if(k>0){lueur(c,S[0],S[1],330,'176,198,255',.62*k);LB.matiere.gerbes(c,S[0],S[1],[-3.05,-2.6,-2.2,-1.75,-1.3,-.8,-.4,.1],u*2,420,.42*k,'claire',.1);}}faille(c,u,false)},
 dos(c,u,X){const q=corps(X.F,X.t),S=ryS(q);if(rang(u,.62,RY.part)){/* la lumière du lieu revient à la lanterne */const k=w(u,.62,RY.part);for(let i=0;i<15;i++){const a=-PI+(HZ(i,3)*1.3-.15)*PI,r=lp(150,16,cl(k*1.35-.35*HZ(i,4))),l=34*(1-k*.5);bande(c,v=>[S[0]+Cs(a+.5*v*k)*(r+l*v),Math.min(GY+2,S[1]+Sn(a+.5*v*k)*(r+l*v)*.8)],0,1,6,BL.slice(1),Sn(PI*k)*.9,7)}}
  if(rang(u,3.2,3.62)){const P=[],a=Math.max(3.2,u-.17);let L=0;/* la trace du fer : une courbe, sans facette ni bout cassé */for(let j=0;j<=30;j++){const q=corps(X.F,X.t0+lp(a,u,j/30)).lame,z=P[P.length-1],d=z?Math.hypot(q[0]-z[0],q[1]-z[1]):9;if(d>=3){P.push(q);if(z)L+=d}}if(L>30)bande(c,v=>surP(P,v),0,1,Math.min(46*Sn(PI*w(u,3.2,3.62)),L*.22),BL.slice(1),.95,48)}if(q.fer&&u>RY.fin&&u<RY.coup+.1)lueur(c,q.fer[0],q.fer[1],84,'226,234,255',.8*sm(w(u,RY.fin,RY.fin+.3)));
  if(u>RY.part&&u<RY.fin+1.3){lueur(c,S[0],S[1],150,'226,234,255',.75*(1-w(u,RY.fin-.1,RY.fin+.4)));nappe(c,S,u,RY.fin-.58,X.k,false)}},
 dev(c,u,X){const e=u-RY.coup;if(e>0){/* le fer mord la dalle, la lame part */const o=corps(X.F,X.t0+RY.coup).fer,O=[Math.min(o[0],PX-100),GY];if(e<1.4)ESP.eclat(c,[O[0],GY-4],e,1,-PI/2,241,BLC);pierres(c,O[0],GY-6,e,12,243,1,-130);poudre(c,O[0],w(e,0,.9),12,245,1.1);faille(c,u,true);for(let i=0;i<5;i++){const t0=RY.coup+.08+i*.12;pierres(c,lameX(t0)+20,GY,u-t0,3,247+i,.6,60)}}
  if(X.g!=null&&X.g>.18)return;const q=corps(X.F,X.t),S=ryS(q);if(u>RY.part&&u<RY.fin+1.3){nappe(c,S,u,RY.fin-.58,X.k,true);if(!X.rate||X.uB!=null)for(let i=0;i<3;i++){if(X.uB!=null&&RY.T+i*.4>=X.uB)break;/* il pèse sur le dôme : des traits rejaillissent là où il touche */const d=u-RY.T-i*.4;traits(c,[HX+Cs(-.45)*RD,GY+Sn(-.45)*RD],d,14,230,101+i,-1,1.8,[BL[2],BL[4]],300)}}},
 contre:C7C.contre_2(AR0,AV0,ESP,GY,H0,NS,PI,REV,RP,choc,corps,espritC,lienC,lp,pierres,piste,poudre,remonte,w),
 rate:{touche:.14,tot:2.02,chute:.14,dev(c,g){choc(c,[HX+10,GY-54],g,.9,-2.6,115,BLC)}}};
const branle=u=>{const d=u-CL_.toc,f=u>CL_.coup?.014*Math.exp(-(u-CL_.coup)*2)*Sn((u-CL_.coup)*30):0;return f+(d<-.75?0:d<-.25?-.07*sm(w(d,-.75,-.25)):d<0?lp(-.07,.12,sm(w(d,-.25,0))):.12*Cs(d*3.2)*Math.exp(-d*.6))};
const levre=u=>{const a=branle(u);return[785-284*Sn(a),-174+284*Cs(a)]};
const houle=(d,R,D)=>{const e=(R-d)/150;if(e<=0||d<0)return 0;const f=e<.34?sm(e/.34):e<1.55?1-sm((e-.34)/1.21):0,b=e>1.55&&e<2.1?.07*Sn(PI*(e-1.55)/.55):0;return(f+b)*lp(168,76,Math.pow(cl(d/D),.8))*(1-.6*w(d,D,D*1.6))*(1-sm(w(R/D,1.12,1.95)))};
const colle=(c,Q,P)=>{/* l'image du sol, portée de Q (à plat) à P (soulevée) */const C=SL.C;if(!C)return poly(c,P,T('marbre',.42));const k=C.width/1300,xa=Math.max(-169,Math.min(Q[0][0],Q[3][0])-3),xb=Math.min(1129,Math.max(Q[1][0],Q[2][0])+3),ya=Q[0][1]-3,yb=Q[2][1]+3;if(xb-xa<2)return;const ux=Q[1][0]-Q[0][0],vx=Q[3][0]-Q[0][0],vy=Q[3][1]-Q[0][1],a=(P[1][0]-P[0][0])/ux,b=(P[1][1]-P[0][1])/ux,cc=(P[3][0]-P[0][0]-a*vx)/vy,dd=(P[3][1]-P[0][1]-b*vx)/vy;c.save();c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=T('marbre',.32);c.fill();c.clip();c.transform(a,b,cc,dd,P[0][0]-a*Q[0][0]-cc*Q[0][1],P[0][1]-b*Q[0][0]-dd*Q[0][1]);c.drawImage(C,(xa+170)*k,(ya+140)*k,(xb-xa)*k,(yb-ya)*k,xa,ya,xb-xa,yb-ya);c.restore()};
function dalles(c,u,x0,dev){const {X0,R,D}=onde(u,x0);if(R<=0||u>CL_.rel+.6)return;const repos=1-sm(w(u,CL_.rel-.6,CL_.rel+.6));
 for(let r=0;r<RG.length-1;r++){if((RG[r]>=440)!==dev)continue;const y0=RG[r],y1=RG[r+1],s0=ech(y0),s1=ech(y1),dr=Math.abs(r-2)*9,n=Math.floor((X0-14)/LD);
  for(let q=-14;q<=n;q++){const h1=HZ(q*7+r,411),h2=HZ(q*5+r*3,412),X=q*LD+(r%2)*29+r*7,X_=X+LD-1;if(X_>X0-14||mx(X_,y1)<-190)continue;const dg=X0-X+dr,dd_=X0-X_+dr;if(R<dd_)continue;const Hg=houle(dg,R,D)*HR[r],Hd=houle(dd_,R,D)*HR[r],m=(Hg+Hd)/2,v=1+(h1-.5)*.3,t_=(h2-.5)*.22*m,rs=(1.2+3*h2)*w(R-dd_,0,60)*repos*(1-.5*w(dg,D,D*1.8));if(m+rs<.8)continue;
   const G=Hg*v+rs,K_=Hd*v+rs*.5,Q=[[mx(X,y0),y0],[mx(X_,y0),y0],[mx(X_,y1),y1],[mx(X,y1),y1]],P=[[Q[0][0],y0-(G+t_)*s0],[Q[1][0],y0-(K_+t_)*s0],[Q[2][0],y1-(K_-t_)*s1],[Q[3][0],y1-(G-t_)*s1]].map(p=>[p[0]-m*.1,p[1]]),l=Math.min(1,m/26);
   /* les tranches : le côté, puis la face tournée vers nous ; pierre sombre, en assises, éclairée d'en dessous par le son */const face=C7C.face_2(T,c,h1,h2,l,ligne,lp,mil,poly);
   face(Q[1],Q[2],P[1],P[2],.15,0);face(Q[3],Q[2],P[3],P[2],.26,1);colle(c,Q,P);
   /* sa pente prend la lumière ou la perd */const pe=(P[0][1]-P[1][1])/LD;c.save();c.globalAlpha*=l;poly(c,P,pe>0?`rgba(214,224,255,${Math.min(.3,.36*pe)})`:`rgba(6,8,30,${Math.min(.42,-.5*pe)})`);c.restore();ligne(c,[P[3],P[2]],T('marbre',.84,.9),1.5);ligne(c,[P[0],P[3]],T('marbre',.66,.6),.9);
   if(m>14&&h1>.55){/* la lumière du son sort des joints */const z=m*s1*(.5+.5*h2),x=P[3][0];meche(c,[0,1,2,3,4].map(j=>[x+2*Sn(j+q),lp(Q[3][1],Q[3][1]-z,j/4)]),5*s1*l,BL[2],.55*l)}}}}
function suie(c,u,x0){const {R,D,X0}=onde(u,x0);for(let i=0;i<9;i++){const d=D*(.04+.17*i),t0=CL_.coup+(CL_.saut-CL_.coup)*Math.pow(d/(D+26),1/.92);poudre(c,mx(X0-d,GY),w(u,t0+.02,t0+1.05),6,151+i*3,.85,'#8d97c4');pierres(c,mx(X0-d,GY),GY-24,u-t0-.06,3,171+i,.8,-70)}}
function son(c,f,a0,a1,e,al,sd,u,n,fi){/* fi : ses bouts s'effilent sur cette part de sa longueur */if(al<=.01)return;n=n||34;const P=[];for(let i=0;i<=n;i++)P.push(f(lp(a0,a1,i/n)));const G=P.map((p,i)=>{const a=lp(a0,a1,i/n),q=P[Math.max(0,i-1)],z=P[Math.min(n,i+1)],h=Math.hypot(z[0]-q[0],z[1]-q[1])||1,k=(e*(.22+.5*Math.pow(.5+.5*Sn(a*3+sd*2.1+u*4.6),1.4)+.38*Math.pow(.5+.5*Sn(a*7+sd*5.3-u*9),2))+e*.1*Sn(a*31+u*60+sd))*(fi?sm(cl(i/n/fi[0]))*sm(cl((1-i/n)/fi[1])):1);return[-(z[1]-q[1])/h*k,(z[0]-q[0])/h*k]});
 c.save();c.globalCompositeOperation='screen';for(const [k,o,col] of [[3.2,.1,'112,140,236'],[2.1,.2,'138,164,248'],[1.25,.36,'176,198,255'],[.62,.42,'232,240,255']]){c.fillStyle=`rgba(${col},${o*al})`;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0]+G[i][0]*k,p[1]+G[i][1]*k):c.moveTo(p[0]+G[i][0]*k,p[1]+G[i][1]*k));for(let i=n;i>=0;i--)c.lineTo(P[i][0]-G[i][0]*k,P[i][1]-G[i][1]*k);c.closePath();c.fill()}c.restore()}
const galbe=v=>{let i=1;while(i<PF.length-1&&PF[i][0]<v)i++;const a=PF[i-1],b=PF[i],k=cl((v-a[0])/(b[0]-a[0]));return[lp(a[1],b[1],k),lp(a[2],b[2],k)]};
const anne=C7C.anne(CLB,CLR,CL_,Cs,GY,HX,HZ,NA,PI,Sn,cl,galbe,levre,lp,sm,w);
const serre=(q,u,X)=>{if(!X||!X.rate)return q;const k=sm(w(u,X.uB!=null?X.uB:X.uM-.2,X.uM));if(k<=0)return q;return{...q,x:lp(q.x,HX+4,k),y:lp(q.y,GY-8-110*(1-q.v),k),rx:lp(q.rx,16+20*q.v,k),mort:sm(w(u,X.uM-.02,X.uM+.28))}};
function lumiereCloche(c,u,dev,al,X){const L_=[],A0=dev?0:PI;for(let i=0;i<NA;i++){const q=serre(anne(i,u),u,X);if(q.mort){if(q.mort>=1)return;if(!i)al*=1-q.mort}if(!q.on)break;L_.push(q)}
 const n=L_.length-1;if(n<1)return;const vif=al*sm(w(L_[0].a,0,.18))*(1-sm(w(L_[0].b,.55,1)));if(vif<=.01)return;
 /* un point de la robe : z du bas (0) au cerveau (1), a son angle */
 const S=(z,a)=>{const m=cl(z)*n,i=Math.min(n-1,m|0),k=m-i,A=surA(L_[i],a),B=surA(L_[i+1],a);return[lp(A[0],B[0],k),lp(A[1],B[1],k),lp(L_[i].rx,L_[i+1].rx,k)]},R0=L_[0].rx,ex=R0/196,G0=c.globalAlpha;
 const tour=(z0,z1,m)=>{const P=[];for(let j=0;j<=24;j++)P.push(S(z0,A0+PI*j/24));for(let j=1;j<=m;j++)P.push(S(lp(z0,z1,j/m),A0+PI));for(let j=1;j<=24;j++)P.push(S(z1,A0+PI-PI*j/24));for(let j=1;j<m;j++)P.push(S(lp(z1,z0,j/m),A0));return P};
 c.save();c.globalAlpha=G0*vif;
 /* en travers : bleu profond sur les flancs, un large reflet du côté de la grande cloche, presque rien de face */const x0=L_[0].x,lisse=(L,o)=>{const g=c.createLinearGradient(x0-R0,0,x0+R0,0);for(const[v,k,q]of L)g.addColorStop(v,`rgba(${lp(52,236,q)|0},${lp(70,243,q)|0},${lp(146,255,q)|0},${k*o})`);return g},
 /* une moulure : une bande du galbe, pleine, le dessous dans l'ombre */moule=(z0,z1,o)=>{const m=lp(z0,z1,.42);poly(c,tour(z0,z1,2),lisse([[0,.6,.6],[.06,.95,.85],[.2,.85,.55],[.5,.7,.5],[.7,.85,.75],[.86,1,1],[.95,.95,.85],[1,.6,.5]],o));poly(c,tour(z0,m,1),lisse([[0,.6,.15],[.5,.5,.2],[.86,.45,.6],[1,.6,.25]],o*.7))};
 c.save();c.beginPath();tour(0,1,16).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=lisse(dev?[[0,.6,.6],[.04,.9,.75],[.13,.72,.3],[.3,.36,.12],[.48,.18,.15],[.62,.24,.35],[.74,.5,.7],[.84,.82,1],[.91,.75,.6],[.97,.88,.3],[1,.6,.5]]:[[0,.8,.05],[.5,.5,0],[1,.8,.1]],dev?.9:.62);c.fill();c.clip();
 /* la matière : des voiles de lumière qui coulent du cerveau à la lèvre, serrés sur les flancs */
 const V=[[],[],[],[]],N=dev?72:24;for(let i=0;i<N;i++){const k=i%24,f=(HZ(k,701)+u*(.42+.22*HZ(k,702))-(i/24|0)*.035+1)%1,z=1-f,q=HZ(k,703)*2-1,e=Math.sign(q)*(1-Math.pow(1-Math.abs(q),2.1)),a=A0+PI*(.5+.5*e*(dev?1:-1)),p=S(z,a),b=Math.abs(Cs(a)),l=cl(.42+.4*Cs(a)+.3*(HZ(k,704)-.5)-(dev?0:.3)),r=(6+9*HZ(k,705))*lp(.45,1,p[2]/196)*(.35+.75*b)*Math.min(1,f*7,(1-f)*9+.35)*ex*[1,.8,.55][i/24|0];V[Math.min(3,l*4|0)].push([p[0],p[1],r])}
 V.forEach((B,k)=>B.length&&EF.nuage(c,'lum7',B,[.22,.44,.68,.95][k],dev?.5:.3));
 /* de larges plis doux suivent le galbe */if(dev)for(let j=0;j<5;j++){const a=A0+PI*(.05+.9*(j+.5*HZ(j,711))/4.4)+.05*Sn(u*2.2+j*2);son(c,z=>S(z,a),.06,.97,(10+9*HZ(j,712))*ex,vif*(dev?.3:.14)*(.45+.6*Math.abs(Cs(a))),31+j,u*.5,18,[.3,.3])}
 c.restore();
 /* l'épaule, puis la lèvre : deux moulures pleines, le dessous sombre, le reflet au même endroit que sur la robe */
 if(n>4)moule(.71,.75,dev?.5:.2);moule(0,.12,dev?.95:.5);
 /* le cerveau : fermé, bombé */if(dev&&n===NA-1){const q=L_[n],h=q.rx*.36,P=[];for(let j=0;j<=14;j++)P.push(surA(q,PI*j/14));for(let j=0;j<=14;j++){const a=PI+PI*j/14;P.push([q.x+Cs(a)*q.rx,q.y+Cs(a)*q.rx*q.tilt+Sn(a)*h])}const g=c.createRadialGradient(q.x+q.rx*.5,q.y-h*.3,1,q.x+q.rx*.1,q.y+h*.2,q.rx*1.1);g.addColorStop(0,'rgba(226,236,255,.6)');g.addColorStop(.5,'rgba(140,166,234,.4)');g.addColorStop(1,'rgba(110,134,214,.36)');poly(c,P,g)}
 /* elle éclaire : la lumière déborde d'elle */if(dev){const p=S(.45,PI*.5);lueur(c,p[0]+R0*.3,p[1],R0*1.25,'176,200,255',.3*vif)}
 /* des grains pris dans la coulée */if(dev){const P=[];for(let i=0;i<22;i++){const f=(HZ(i,731)+u*(.6+.4*HZ(i,732)))%1,p=S(1-f,PI*HZ(i,733));P.push([p[0],p[1],(1+1.8*HZ(i,734))*Sn(PI*f)*ex,i+u*5])}EF.grains(c,'lum7',P,.95,.9)}
 c.restore();
 /* la lèvre pose sa lumière sur les dalles */if(dev){const q=L_[0];if(q.a>.8){const k=(q.a-.8)*5*(1-q.b);c.save();c.translate(q.x,GY+16);c.scale(1,.24);lueur(c,0,0,q.rx*1.25,'150,176,250',.55*k);c.restore()}}}
const onde3=C7C.onde3(CL_,Cs,EF,HZ,PI,Sn,levre);
let OG=null;
function ombreG(c,X,k){if(k<=.01||!SL.C)return;if(!OG){OG=document.createElement('canvas');OG.width=650;OG.height=340}const g=OG.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,650,340);g.setTransform(.5,0,0,.5,85,70);const x=corps(X.F,X.t).X;g.save();g.translate(x-70,GY+30);g.scale(1.95,1.95);g.translate(-x,-GY);X.F.grand.nuC=1;premier(g,X.F,X.t,X.t);X.F.grand.nuC=0;g.restore();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#05061a';g.fillRect(0,0,650,340);/* sur la pierre elle est noire ; sur les nuages, elle n'est qu'un voile */if(!OG.s){const e=OG.s=document.createElement('canvas');e.width=650;e.height=340;const q=e.getContext('2d');q.drawImage(SL.C,0,0,650,340);q.fillStyle='rgba(0,0,0,.62)';q.fillRect(0,0,650,340)}g.globalCompositeOperation='destination-in';g.drawImage(OG.s,0,0);/* elle meurt au ras du sol */g.globalCompositeOperation='destination-out';const l=g.createLinearGradient(0,258,0,290);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=l;g.fillRect(0,258,650,90);c.save();c.globalAlpha*=k;for(const [a,b] of [[0,0],[3,1.5],[-3,2]]){c.globalAlpha=k*.3;c.drawImage(OG,-170+a,-140+b,1300,680)}c.restore()}
function chute(c,u,t0,k,sd){[92,320,610,930].forEach((x,i)=>{for(let j=0;j<4;j++){const d=u-t0-.05*j-.08*HZ(i*4+j,sd);if(d<=0||d>1.3)continue;const X=x+(HZ(i*4+j,sd+1)-.5)*62,y=172+230*d*d+30*d,l=26+70*d;meche(c,[[X,y-l],[X+2*Sn(j+d*3),y-l*.5],[X-2,y]],(3+3*HZ(j,sd+2))*k,'#a7afd2',.6*(1-d/1.3))}pierres(c,x+(HZ(i,sd+4)-.5)*50,176,u-t0-.05*i,2,sd+5+i,.55*k,0)})}
const bouR=u=>CLR*Math.pow(w(u,CL_.T+.42,clF()),.6);
function boule(c,x,y,r,t,k,N){if(r<2)return;const o=N===OB;EF.boule(c,o?'encre7':'lum7',x,y,r,t,k||0,o?'146,104,255':'226,234,255')}
const nourrit=(c,r,t,q,N)=>{if(r>1&&q>0&&q<1)EF.bras(c,N===OB?'encre7':'lum7',CLB[0],CLB[1],r,30+44*Sn(PI*Math.pow(q,.8)),t,Math.min(1,q*6)*(1-sm(w(q,.8,1))))};
const clocheS={nom:'La cloche de lumière',coups:P=>[{t:CL_.coup,sorte:'dalle',x:P(CL_.coup).lan[0],k:1.25,son:'hallebarde'},{t:CL_.toc,sorte:'air',x:785,y:120,k:.9,son:'cloche'}],dur:CL_.rel,pause:'lourd',fin:.45,gestes:()=>[{k:'saut',t:CL_.saut},{k:'tenir',de:CL_.T-.24,t:CL_.rel,rel:1,ca:-PI/2,coups:[CL_.T]}],ba:branle,/* la vue se serre et se baisse pendant le silence, le coup la rejette */cam:u=>{const k=sm(w(u,1.95,2.72))*(1-sm(w(u,CL_.toc+.02,CL_.toc+.62)))+.12*(u>CL_.toc?Math.exp(-(u-CL_.toc)*5):0);return[1+.24*k,lp(480,452,k),lp(270,300,k)]},/* le souffle : drapeaux et nuages */vent:u=>{const f=(t0,k)=>{const d=u-t0;return d>0?k*sm(d/.16)*Math.exp(-d*1.5):0};return f(CL_.coup,.4)+f(CL_.toc,1)},sec:[[CL_.coup,12],[CL_.coup+.4,6],[CL_.saut,5],[CL_.toc,13]],
 /* le talon sonne la dalle de tout son poids ; puis il se relève, dresse l'arme vers la cloche au bout du bras, et l'abat vers nous */
 clesH:C7C.clesH_2(CL_,REV),
 av:[[.7,.93,AV0-34,12],[1.82,2.08,AV0-12,8],[2.58,2.79,AV0-52,12],[5.25,5.52,AV0,7]],ar:[[1.88,2.14,AR0+14,7],[5.4,5.7,AR0,6]],
 marque(c,u,X){/* avant le coup, la salle retient son souffle : tout s'éteint, sauf le fer. Puis la cloche sonne */const d=u-CL_.toc,n=d<0?sm(w(u,1.95,2.6)):lp(.1,.5,sm(w(d,.12,.6)))*(1-sm(w(u,CL_.rel,CL_.rel+.6)));if(n>0){c.fillStyle=`rgba(4,5,20,${.66*n})`;c.fillRect(...LARGE_)}if(d>-.01&&d<2.2){const m=levre(u),k=Math.exp(-Math.max(0,d)*2.1);lueur(c,m[0],m[1]-6,190,'236,242,255',k);lueur(c,m[0],m[1]+20,620,'150,176,250',.75*k)}ombreG(c,X,d<0?0:sm(d/.05)*(1-sm(w(d,.5,1.25))));chute(c,u,CL_.coup+.05,.8,301);chute(c,u,CL_.toc+.04,1.2,331);onde3(c,u,false)
  if(u>CL_.coup)dalles(c,u,corps(X.F,X.t0+CL_.coup).lan[0],false)},
 dos(c,u,X){const q=corps(X.F,X.t),x0=u>CL_.coup?corps(X.F,X.t0+CL_.coup).lan[0]:0;
  if(u>CL_.coup){const d=u-CL_.coup;EF.choc(c,[x0,GY-6],d,1.3,'lum7',121);traits(c,[x0,GY-4],d,20,420,123,-PI/2,2.8,[BL[2],BL[4]]);pierres(c,x0-6,GY-8,d,11,127,1.15,-90);poudre(c,x0,w(u,CL_.coup,CL_.coup+.9),14,125,1.2);if(d<.34)bande(c,v=>mil(q.lan,q.fer,v),Math.max(0,d/.2-.5),Math.min(1,d/.2),13*(1-w(d,.2,.34)),BL.slice(1),.9,10)}
  /* le fer appelle la cloche : sa réponse descend le long de l'arme */if(rang(u,2.12,CL_.toc)){const M=levre(u);for(let i=0;i<4;i++){const e=w(u,2.12+i*.1,2.46+i*.07);if(e<=0||e>=1)continue;const p=mil(M,q.tip,sm(e)),r=lp(118,9,Math.pow(e,.7));bande(c,v=>{const a=v*TAU;return[p[0]+Cs(a)*r,p[1]-44*Sn(PI*e)+Sn(a)*r*.2]},0,1,7*(1-.4*e),BL.slice(1),.85*Sn(PI*e),30)}}
  if(q.fer&&u<CL_.rel+.1){const k=sm(w(u,2.1,2.5))*(1-sm(w(u,CL_.rel-.2,CL_.rel+.1)));lueur(c,q.fer[0],q.fer[1],84+10*Sn(u*24),'226,234,255',Math.max(k,.7*sm(w(u,CL_.coup+.1,CL_.coup+.25))*(1-sm(w(u,1.4,1.7)))))}
  if(rang(u,2.61,3.07)){/* la taille : le fil de la lame reste dans l'air */const P=[],t1=Math.min(u,2.85);for(let j=0;j<=14;j++)P.push(corps(X.F,X.t0+lp(Math.max(2.61,u-.24),t1,j/14)).lame);bande(c,v=>surP(P,v),0,1,44*(1-w(u,2.81,3.07)),BL.slice(1),.95,20)}
  if(X.g==null)lumiereCloche(c,Math.min(u,CL_.rel),false,1,X)},
 dev(c,u,X){if(u>CL_.coup){const x0=corps(X.F,X.t0+CL_.coup).lan[0];dalles(c,u,x0,true);suie(c,u,x0)}onde3(c,u,true);const rs=X.rate===1&&u>=CL_.saut;if(u>CL_.saut-.12)poudre(c,HX,w(u,CL_.saut-.12,CL_.saut+.7),9,129,.8);if(rs&&u<CL_.saut+1.4){choc(c,[HX+6,GY-22],u-CL_.saut,1,-PI/2,131,BLC);pierres(c,HX+4,GY-10,u-CL_.saut,9,133,1)}
  if(X.g!=null)return;lumiereCloche(c,u,true,1,X);if(!X.tient)return;const tr=u>=CL_.pleine?1:0;nourrit(c,bouR(u),u,w(u,CL_.T+.42,clF()));boule(c,CLB[0]+tr*2.2*Sn(u*70),CLB[1]+tr*1.8*Cs(u*83),bouR(u),u,tr*w(u,CL_.pleine,CL_.pleine+.2))},
 contre:{dur:3.2,h:.72,h0:.56,/* la boule monte au-dessus de lui, l'esprit la frappe comme une cloche ; elle sonne sur son casque, et la grande cloche lui répond */arrets:[[.5,.05]],bruits:[[.36,'elan',1],[.5,'garde',.7],[.74,'cloche',.55]],
  ba:g=>g>.72?.075*Sn((g-.72)*3.4)*Math.exp(-(g-.72)*1.1):0,
  H:piste([[0,{hx:26,hy:-104,sa:-1.5,q:-.04,glow:1}],[.5,{...H0}]],H0),
  /* la boule le frappe à la tête : une main lâche, l'autre rattrape la hampe ; un genou à terre, il s'y appuie, puis se relève dessus */
  clesH:C7C.clesH_5(REV),
  av:[[.92,1.14,AV0+44,9],[2.65,2.95,AV0,8]],ar:[[.68,.9,AR0+54,10],[1.32,1.56,AR0+72,6],[2.45,2.77,AR0,9]],chocs:[[.72,1.3]],
  dos(c,g){espritC(c,NS.cloche,g,[[.38,.66]])},
  dev(c,g,X){lienC(c,NS.cloche,g,X);const h=.72,f=NS.cloche.frappe[0];if(g<h){const p=clVol(X,g),L=[];for(let j=0;j<=8;j++)L.push(clVol(X,Math.max(0,g-.14+.14*j/8)));EF.traine(c,L,CLR*.62*sm(w(g,.05,.2)),g>f?'or':'lum7',g);boule(c,p[0],p[1],CLR*p[2],3+g,1)}else brisure(c,corps(X.F,X.tc+h).tete,g-h,.92,143);
   touche(c,clVol(X,f),g-f,145,1.2,.2);poudre(c,AR0+20,w(g,1.56,2.26),8,137,.7)}},
 rate:{touche:.3,tot:4.2,chute:.2,dev(c,g,X){lache(c,g,X,bouR);choc(c,[HX+2,GY-88],g,1.5,-PI/2,141,BLC);poudre(c,HX,w(g,0,1),14,143,1.2)}}};
function volB(P,g){if(g<.26){const q=g/.26,a=PI*1.0*q*q;return[CLB[0]-Sn(a)*46,CLB[1]+(1-Cs(a))*9-6*Sn(a),1-.14*Sn(a)]}const v=w(g,.26,.56),z=.35*v+.65*v*v,A=[CLB[0],CLB[1]+18],M=[lp(A[0],P[0],.42),Math.min(A[1],P[1])-52],n=1-z;return[n*n*A[0]+2*n*z*M[0]+z*z*P[0],n*n*A[1]+2*n*z*M[1]+z*z*P[1],1]}
const pareC={dur:4.3,h:PA.h,nom:'pare',arrets:[[.56,.04],[.86,.04],[PA.bris,.05]],taps:[PA.tap],
 H:t=>t<1.5?eclatsS.contre.H(t):pareH(t),
 cles:[[.3,{x:-66,y:-140}],[.52,{x:-60,y:-160,a:-.02,by:26,ra:-.04,hx:-12,hy:-140,lant:1.6,v:.7}],[.7,{x:-62,y:-172,a:.03,bx:5,by:24}],[.86,{a:.06,bx:8,by:26}],[1.2,{x:-44,y:-168,a:.1,bx:9,by:22,lant:1.9}],[1.7,{x:-38,y:-166,a:.13,bx:11}],[1.84,{x:-86,y:-152,a:-.16,bx:-9,by:26,v:1},'vif'],[2.2,{x:-80,y:-150}],[PA.h+.04,{x:-34,y:-190,hx:12,hy:-160,a:.36,bx:22,by:8,ra:.34,bal:.8,v:1.2,lant:.8,clos:1},'vif'],[2.6,{a:.3,bx:24,by:14,bal:-.6}],[3.1,{hx:-14,hy:-148,a:.02,bx:6,by:24,ra:-.16,x:-62,y:-112,bal:.3,clos:.2,v:.6}],[3.5,{by:12}],REV(4.1)],
 /* la hampe en travers, tenue large, sous son dôme ; puis un coup d'estoc, et la lumière part de la pointe */clesH:[[.3,{dm:1,p2:46,tw:-8,x:-58}],[.52,{x:-56,y:-154,ap:0,an:.92,a:-.02,by:12,ra:-.04,v:.7}],[.78,{a:.03,bx:4,an:1}],[1.08,{a:.06,bx:7,an:1.08}],[1.3,{x:-46,y:-146,an:.8,a:.08,by:12}],[1.7,{x:-24,y:-124,an:.05,p2:32,a:.08,bx:9,by:12}],[1.84,{x:-58,y:-122,an:0,a:-.22,bx:-12,by:16,v:1},'vif'],[2.2,{x:-53}],[PA.h+.04,{x:-48,y:-166,an:1.7,pl:39,dm:0,tw:4,hx:20,hy:-134,a:.35,bx:20,by:5,ra:.34,v:1.2,clos:1},'vif'],[2.6,{a:.29,bx:22,by:9,an:1.95}],[3.1,{ap:1,x:-66,an:1.52,gl:14,hx:-2,hy:-140,a:.02,bx:6,by:14,ra:-.16,clos:.2,v:.6}],[3.5,{by:8}],[3.72,{ap:0,pl:0,dm:1,p2:22,y:-141,an:1.6,by:3,tw:-10,x:-55,gl:-10}],REV(4.1)],
 av:[[2.44,2.66,AV0+36,9],[3.6,3.86,AV0,8]],ar:[[2.36,2.56,AR0+56,10],[3.35,3.65,AR0,8]],chocs:[[EC.h[0],.3],[EC.h[1],.3],[PA.h,1.2]],
 but:[0,1,2].map(i=>{const a=PI+.2+.2*i;return[DP[0]+Cs(a)*DP[1],GY+Sn(a)*DP[1]]}),
 /* ce qu'on entend : ses éclats arrêtés, la charge puis le trait */bruits:[[EC.h[0],'garde',.55],[EC.h[1],'garde',.6],[1.82,'rayon',.8],[2.14,'elan',1],[PA.bris,'eclat',.9],[PA.h,'dalle',.7]],
 dos(c,g,X){eclatsS.contre.dos(c,g,{...X,CT:'pare'})},
 /* X.rp : on n'a pas bloqué ; il baisse sa garde, son dôme s'éteint, rien ne lui revient */dev(c,g,X){const rp=X.rp;{const E=espritDe('pare',X);eclatsS.contre.dev(c,Math.min(g,1.6),{...X,CT:'pare',l:null});lienC(c,E,g,X)}const dm=sm(w(g,.36,.58))*(rp==null?1:1-sm(w(g,rp+.25,rp+.8)));if(dm>0&&(g<PA.bris||rp!=null))K.dome(c,DP[0],GY,{a:dm,t:g+4,r:DP[1],ca:PI+.35,ch:EC.h.reduce((m,h)=>g>=h&&g-h<.6?g-h:m,-1)});if(g>=PA.bris&&rp==null)K.brise(c,DP[0],GY,DP[1],(g-PA.bris)/LB.DOME_CRUSH,{bleu:1,ca:PI+.76});
  const q=corps(X.F,X.tc+Math.min(g,PA.h)),A=q.tip||[q.lan[0]-8,q.lan[1]-14];if(rang(g,1.2,1.82)){const k=w(g,1.2,1.82);for(let i=0;i<12;i++){const a=HZ(i,3)*TAU,r=lp(90,12,cl(k*1.3-.3*HZ(i,4)));bande(c,v=>[A[0]+Cs(a+.6*v)*(r+26*v),A[1]+Sn(a+.6*v)*(r+26*v)],0,1,5,BL.slice(1),Sn(PI*k),6)}}
  if(g>1.8&&g<2.12){const v=w(g,1.8,PA.tap),z=1-w(g,PA.tap,2.12);bande(c,u=>mil(A,GARDE,u),Math.max(0,v-.75),v,24*z,BL.slice(1),z,16);lueur(c,...mil(A,GARDE,v),70,'226,234,255',z)}
  if(rp!=null)return;/* la lanterne de l'esprit brise son dôme au bord, et va jusqu'à lui */touche(c,[DP[0]+Cs(PI+.76)*DP[1],GY+Sn(PI+.76)*DP[1]],g-PA.bris,193,1.1,0);if(g>=PA.h)choc(c,q.torse,g-PA.h,.95,.1,191)}};
const pareH=piste([[1.5,{}],[2.02,{...H0}]],H0);
const SORTS={chaine:chaineS,eclats:eclatsS,rayon:rayonS,cloche:clocheS};
const regle=C7C.regle(FAC,SORTS);
const ptE=(G,t,x,y)=>{const q=corpsE(G,t),p=q.p,a=p.a;return[q.X+(p.bx+x*Cs(a)-y*Sn(a))*ES,BY+(-112+p.by+x*Sn(a)+y*Cs(a))*ES]};
const rayV=(O,t)=>CLR*1.12*Math.pow(w(t,O.t+.55,vPlein(O)),.6);
function vortexO(c,t,O,dev){if(t<O.t+.1||t>=Math.max(O.r,O.uB||0))return;const n=26,D=vPlein(O)-O.t-.1;for(let i=0;i<n;i++){const t0=O.t+.08+(D-.6)*i/n,d=t-t0;if(d<=0||d>.8)continue;const s=i%2?1:-1,a0=1.2+HZ(i,601)*1.5,f=v=>{const q=cl(d/.62-.34*(1-v)),z=q*q*(3-2*q),an=a0*s+z*(4.6+HZ(i,602)),R=lp(RD*.98,CLR*.7,Math.pow(z,.75));return[lp(HX,CLB[0],z)+Sn(an)*R,lp(GY-RD*.74-16*HZ(i,603),CLB[1],z)-Cs(an)*R*.3,/* vu par la tranche sur les côtés ; l'autre moitié du tour est peinte de l'autre côté */Math.pow(cl((dev?-1:1)*Cs(an)*1.25+.12),.6)]};const v0=cl((d-.62)/.18),B=[];/* un lambeau d'encre, en voiles : sans bord */for(let j=0;j<=6;j++){const u=lp(v0,1,j/6),p=f(u),r=(7+4*HZ(i,604))*p[2]*Sn(PI*(.12+.8*j/6));if(r>.8)B.push([p[0],p[1],r])}if(B.length)EF.nuage(c,'encre7',B,i%4?.3:.55,.9)}
 if(dev){const r=rayV(O,t),p=w(t,vPlein(O),vPlein(O)+.15);nourrit(c,r,t,w(t,O.t+.55,vPlein(O)),OB);boule(c,CLB[0]+p*2.2*Sn(t*70),CLB[1]+p*1.8*Cs(t*83),r,t,p,OB)}}
function boulO(c,t,O,P,h){const g=t-O.r;if(g<0||g>=h)return;const k=.56/h,f=v=>{const p=volB(P,Math.max(0,(g-.13*(1-v))*k));return[p[0],p[1]]};if(g*k>.2)EF.traine(c,[0,.2,.4,.6,.8,1].map(f),CLR*.7*sm(w(g*k,.2,.32)),'encre7',t);const p=volB(P,g*k);boule(c,p[0],p[1],CLR*1.12*p[2],t,1,OB)}
const crevO=(c,p,d,k)=>{if(d<0||d>1.2)return;lueur(c,p[0],p[1],(150+230*w(d,0,.12))*k,'146,104,255',.85*Math.exp(-d*5));EF.choc(c,p,d,1.35*k,'encre7',14);traits(c,p,d,12,430*k,613,-.5,2.8,OBC)};
function drapO(G,t,O){const S=ptE(G,t,17,-68),g=cl((t-O.t+CPD)/(CPD+.03)),re=O.brise!=null?1-sm(w(t,O.brise+.42,O.brise+1.05)):1,v=O.nu?0:sm(w(O.brise!=null?Math.min(t,O.brise):t,O.t+.42,vPlein(O)-.02)),b=O.brise!=null&&t>=O.brise?sm(w(t,O.brise,O.brise+.2)):0,hY=GY-RD-16+b*92,ch=O.uB!=null?w(t,O.uB,O.uB+.2):0,A=t*3,k=Math.pow(g,1.5)*re;
 /* l'arête du drap : l'arche, le sommet du dôme, puis sa chute de l'autre côté */const arche=u=>{if(u<.58)return bz([S,[S[0]-92,S[1]-170],[HX+230,hY-176],[HX+44,hY+5]],u/.58);const a=lp(.33,-1.62,(u-.58)/.42);return[HX+Sn(a)*(RD+17),GY-Cs(a)*(RD+17)*(1-b*.6)+(a<-1.5?4:0)]},
  pend=u=>[S[0]+22*u+78*u*u,lp(S[1],BY-2,u)],leve=u=>[S[0]+500*u,S[1]-220*u-620*u*u];
 const R=[],det=sm(w(v,.2,.5));for(let i=0;i<=CPN;i++){const u=i/CPN,s=Math.pow(cl(g*1.2-.2*u),1.5)*re,n=1-s,a=pend(u),l=leve(u),e=arche(u);let p=[0,1].map(q=>n*n*a[q]+2*n*s*l[q]+s*s*e[q]);p[1]+=(4+9*Sn(PI*s))*Sn(u*13-A*2.2)*Math.min(1,u*4)*(1-.7*w(u,.55,.7)*s);
  /* le bout remonte dans la boule, le reste suit ; ce qui la tenait à ses épaules s'étire et casse */const z=cl(v*2.1-(1-u)*1.1);if(z>0){const an=z*3.4+i*.12,r=(1-z)*60;/* lâchée trop tôt : elle retombe avec la boule */p=mil(p,[lp(CLB[0],HX+2,ch)+Cs(an)*r*.7,lp(CLB[1],GY-92,ch*ch)+Sn(an)*r*.4],sm(z))}R.push([p[0],p[1],u,z,s,lp(1,Math.pow(Math.min(1,u/.42),.8),det)])}
 return{R,k,v,b,S,det,vif:sm(w(g,.12,.5))*Math.min(1,re*3)}}
function capeO(c,G,t,O,dev){/* dev : 0 l'intérieur derrière le dôme, 1 devant nous, 2 tout le drap, derrière le Premier */if(!sansCape(O,t))return;const D=drapO(G,t,O),{R,k,b}=D,n=R.length-1,A=t*3;if(dev===2&&(O.brise==null||avalee(O))&&D.det>0)/* ce qui en reste à ses épaules : des lambeaux */for(let i=0;i<8;i++){const p=ptE(G,t,-10+6*i,-66+2*i),l=(34+46*HZ(i,631))*D.det;meche(c,[0,1,2,3,4,5].map(j=>[p[0]+j*(3+1.5*HZ(i,632))+4*Sn(j*.9+i+A)*j/5,p[1]+l*j/5]),17-HZ(i,633)*7,i%3?OB[0]:'#110a2c',/* ils s'éteignent avec lui */1-(G.eteint?G.eteint(t):0))}if(t>=vPlein(O)+.02&&(O.brise==null||avalee(O)))return;
 /* son ombre sur la dalle */if(dev===2&&k>.3){c.save();c.globalAlpha*=.4*(1-D.v);c.fillStyle='#04030e';c.beginPath();c.ellipse(lp(D.S[0],HX+60,.55),GY+7,250*k,9,0,0,TAU);c.fill();c.restore()}
 c.save();if(dev===1){c.beginPath();c.rect(-200,-60,HX+214+200,700);c.clip()}else if(dev===2&&O.brise!=null){c.beginPath();c.rect(HX+212,-60,1200,700);c.clip()}
 /* la largeur du drap : le bord du fond, l'arête, puis le pan qui pend vers nous et ondule */const haut=(i,m)=>{const [x,y,u,z]=R[i],q=(1-z),s=m/CPM,pend=(lp(lp(52,168,sm(w(u,0,.24))),74,sm(w(u,.34,.6)))+10*Sn(u*31+A)+7*Sn(u*17-A*1.4))*lp(.55,1,R[i][4])*(1+b*.2)*Math.min(1,.35+(n-i)/5)*R[i][5];/* de l'autre côté, le pan s'écarte du dôme */const c_=u>.58?lp(.33,-1.62,(u-.58)/.42):.33;/* en vol, il pend de travers à sa course ; posé, il tombe */const o=R[Math.max(0,i-3)],r=R[Math.min(n,i+3)],h=Math.hypot(r[0]-o[0],r[1]-o[1])||1,f=sm(w(R[i][4],.4,.9)),dx=lp((r[1]-o[1])/h,u>.58?-Sn(c_)*.9:0,f),dy=lp(-(r[0]-o[0])/h,u>.58?Math.max(.28,Cs(c_)):1,f);return[x+(s-.18)*q*pend*dx,y+(s-.18)*q*pend*dy+3*Sn(m*1.9+u*22-A)*s*q]};
 if(!dev){/* sous le drap, le dôme s'assombrit : la nuit de la cape, sans bord */const f=w(k,.85,1)*(1-D.v)*(1-b);if(f>0){c.save();c.beginPath();c.rect(HX-RD-20,GY-RD-20,2*RD+40,RD+22);c.clip();const g=c.createRadialGradient(HX,GY-20,RD*.2,HX,GY-10,RD);g.addColorStop(0,'rgba(7,5,26,.75)');g.addColorStop(.6,'rgba(7,5,26,.5)');g.addColorStop(1,'rgba(7,5,26,0)');c.globalAlpha*=f;c.fillStyle=g;c.fillRect(HX-RD-20,GY-RD-20,2*RD+40,RD+22);c.restore()}c.restore();return}
 const V=[.1,.34,.16,.5,.2,.08,.42,.24,.12];for(let m=0;m<CPM;m++){const P=[],Q=[];for(let i=0;i<=n;i++){P.push(haut(i,m));Q.push(haut(i,m+1.06))}poly(c,[...P,...Q.reverse()],D.vif<.3?(m%3?OB[0]:'#110a2c'):V[m]>.4?'#2a1c5a':V[m]>.3?OB[1]:V[m]>.15?'#110a2c':OB[0])}
 /* l'arête accroche la lune, l'ourlet aussi ; les plis filent sur toute sa longueur */const L=m=>R.map((p,i)=>haut(i,m));const li=(m,e,col,a)=>{const P=L(m);bande(c,v=>surP(P,v),0,1,e,[col,col,col],a*(.12+.88*D.vif),34)};li(.3,6,OB[2],.6);li(.2,2,OB[3],.55);li(3.4,7,OB[1],.7);li(6.3,6,OB[1],.65);
 /* elle fume : l'ourlet se défait dans l'air, sans bord net */{const B=[[],[]];for(let i=2;i<=n;i++)for(let j=0;j<2;j++){const f=(t*.8+HZ(i*2+j,651))%1,p=haut(i,CPM-.5+f*1.6),r=(9+11*HZ(i*2+j,652))*(1-R[i][3])*D.vif*Sn(PI*(.15+.8*f));if(r>1.5)B[j].push([p[0]+6*Sn(i*3+t*3),p[1]+4*f,r])}EF.nuage(c,'encre7',B[0],.2,.8);EF.nuage(c,'encre7',B[1],.42,.6)}
 /* le bord s'effiloche */for(let i=4;i<n;i+=2){const p=haut(i,CPM),q=1-R[i][3];if(q<.2)continue;const l=(12+20*HZ(i,621))*q*D.vif;if(l<2)continue;meche(c,[0,1,2,3,4].map(j=>[p[0]+j*(R[i][2]>.58?-1.5:2.4)+3*Sn(j+i+A*2),p[1]+l*j/4]),8*q,OB[i%4?0:1],.95)}c.restore()}
const MA_=(()=>{const M=LB.marteler,
 PAS=1/60,
 AV=.6;
const etat=C7C.etat_2(AV,BUTE,M,PAS,lp,w);
return{etat,bouclier(c,B,t,dx){const u=t-B.t+BUTE+.2,f=sm(w(t,B.t1+.12,B.t1+.36));if(u<0||f>=1||B.perd!=null&&t>B.perd+LB.DOME_CRUSH)return;c.save();c.globalAlpha*=1-f;M.bouclier(c,HX+dx,GY,t,{u,rep:t<B.t||t>=B.t1?null:etat(B,t).rep,casse:B.perd!=null&&t>=B.perd?t-B.perd:null});c.restore()}}})();
const frontM=(B,t,M)=>duel(M,t<B.t-BUTE?LB.marteler.BRAS.p0:MA_.etat(B,t).V.k);
function pousseM(c,t,B,M){if(t<B.t-BUTE-.02||t>=B.t1||B.perd!=null&&t>=B.perd)return;const e=MA_.etat(B,t),V=e.V,uF=V.k,F=duel(M,uF),k=sm(w(t,B.t-BUTE,B.t-BUTE+.2)),q=LB.marteler.bat(B.tc,t),n=V.L.length/(B.n||B.tc.length),G=[HX+112+V.dx,GY-84];
 /* l'encre qui file de ses mains à la boule ; l'onde qui y court annonce chaque choc */if(uF<.95)EF.flot(c,v=>duel(M,lp(1,uF,v)),v=>(9+13*v)*k*(1-.35*n)*(1+(V.sp==null?0:.42*Math.exp(-Math.pow((v-V.sp)/.2,2)))),0,1,t,'encre7',{clair:.5,nl:6,nf:10});
 /* notre lumière : elle grossit à chaque appui, de la vitre à la boule */if(V.L.length)EF.flot(c,v=>{const u=lp(-.02,uF,v),p=duel(M,Math.max(0,u));return[lp(G[0],p[0],w(v,0,.2)),lp(G[1],p[1],w(v,0,.2))]},v=>(9+15*n+8*q)*(.6+.4*v)*(1+.16*Sn(v*17-t*27)),0,w(t,B.t,B.t+.07),t,'or',{nl:14,nf:24,vit:820});
 lueur(c,F[0],F[1],120+90*q,'255,206,120',V.L.length?.4+.45*q:0);boule(c,F[0]+2.4*Sn(t*71),F[1]+2*Cs(t*83),CLR*1.12*(1+.07*q),t,1,OB);
 if(V.fr<.3)EF.choc(c,[F[0]-24,F[1]],V.fr,.5,'encre7',3);for(const h of B.tc){const d=t-h-.05;if(d>=0&&d<.4)EF.choc(c,duel(M,Math.max(0,uF-.1)),d,.6+.45*n,'or',(h*31)|0)}}
function ouvertO(c,t,p,op,tp,fe){const k=sm(w(t,op,op+.22))*(1-sm(w(t,fe,fe+.14)));if(k<=.01)return;const q=.86+.14*Sn((t-op)*15),h=t>=tp+.07?1.35:1;lueur(c,p[0],p[1],(74+66*k)*h,'255,196,104',.95*k*q);lueur(c,p[0],p[1],36*q*h,'255,240,200',k);
 LB.fx.etoile(c,p[0],p[1],(13+21*k)*q*h,8,t*1.4,'#ffd98c',.42);LB.fx.etoile(c,p[0],p[1],(8+14*k)*q*h,8,t*1.4+.39,'#fffaf0',.5)}
function perceO(c,t,tp,p,a){const d=t-tp;if(d<0||d>1)return;if(d<.34){const q=w(d,0,.07);K.rayon(c,LANT,mil(LANT,p,q),5.4,d<.2?1:1-w(d,.2,.34),a)}if(d>.06){choc(c,p,d-.06,.9,0,5)}}
function traverseM(c,t,B,M){const u=t-B.perd;if(B.perd==null||u<0||u>.6)return;const A=duel(M,MA_.etat(B,B.perd).V.k),k=w(u,0,.42),f=v=>[lp(A[0],HX-210,v),A[1]+16*Sn(PI*v)],p=f(k*(.55+.45*k)),al=1-sm(w(u,.3,.6));c.save();c.globalAlpha*=al;EF.traine(c,[0,.2,.4,.6,.8,1].map(v=>f(k*(.55+.45*k)*v)),CLR*.7,'encre7',t);boule(c,p[0],p[1],CLR*1.12*(1-.35*k),t,1,OB);c.restore()}
function corpsE(G,t){const p=BR7.place(G.P(t),G.P(t).bx,G.P(t).a),A=botte(G.av,t),Z=botte(G.ar,t),X=(A[0]+Z[0])/2+3.5*ES;return{p,X,P:{...p,dx:(X-BX)/ES,pl:(A[0]-X)/ES,pp:(Z[0]-X)/ES,l1:A[1]/ES,l2:Z[1]/ES,r1:A[2],r2:Z[2]},main:[X+p.x*ES,BY+p.y*ES],main2:[X+p.hx*ES,BY+p.hy*ES]}}
const blanc=C7C.blanc(BX,BY,EB,PUITS,corpsE);
function poingO(c,F,G,t,h,amb){const v=t<h?Math.pow(w(t,h-.24,h),1.6):1-sm(w(t,h+.1,h+.44));if(v<=0)return;const q=corpsE(G,t),A=q.main,B=[lp(A[0],GARDE[0]+30,v),lp(A[1],GARDE[1]-4,v)-26*Sn(PI*v)],M=[lp(A[0],B[0],.5),lp(A[1],B[1],.5)-34*v],f=u=>{const n=1-u;return[n*n*A[0]+2*n*u*M[0]+u*u*B[0],n*n*A[1]+2*n*u*M[1]+u*u*B[1]+3*Sn(u*9+amb*7)*Sn(PI*u)]};
 /* le bras d'ombre : plein, avec ses veines, il s'épaissit vers le poing */const N=22,g=[],d=[],m=[];for(let i=0;i<=N;i++){const u=i/N,p=f(u),n=f(Math.min(1,u+.03)),o=f(Math.max(0,u-.03)),l=Math.hypot(n[0]-o[0],n[1]-o[1])||1,e=(13+15*u+3*Sn(u*14+amb*5))*(.7+.3*v),nx=-(n[1]-o[1])/l,ny=(n[0]-o[0])/l;g.push([p[0]+nx*e,p[1]+ny*e]);d.push([p[0]-nx*e,p[1]-ny*e]);m.push([p[0]+nx*e*.35,p[1]+ny*e*.35])}
 poly(c,[...g,...d.slice().reverse()],OB[0]);poly(c,[...g,...m.slice().reverse()],OB[1]);ligne(c,g,OB[3],1.8);for(let j=0;j<3;j++)bande(c,u=>{const p=f(u);return[p[0]+Sn(u*8+j*2)*7,p[1]+(j-1)*8+Cs(u*7+j)*4]},.08+.12*j,.62+.12*j,4,OB.slice(2),.8,12);
 const z=f(.94),an=Math.atan2(B[1]-z[1],B[0]-z[0]);for(let j=0;j<6;j++){const s=j/5-.5;meche(c,[[B[0]+30,B[1]+s*30],[B[0]+66,B[1]+s*56-8],[B[0]+98+10*Sn(amb*6+j),B[1]+s*76-18]],11,OB[0],.8*v)}
 c.save();c.translate(B[0],B[1]);c.rotate(an);c.scale(lp(.6,1,v),lp(.6,1,v));/* le poing serré : quatre phalanges, le pouce par-dessus */poly(c,[[-30,-24],[10,-31],[30,-24],[34,0],[28,24],[6,30],[-30,24]],OB[0]);[[-22,-1],[-8,1.5],[6,1.5],[19,-1]].forEach(([y,k],i)=>{c.fillStyle=OB[1];c.beginPath();c.ellipse(26+k,y,12,8.4,0,0,TAU);c.fill();c.fillStyle=OB[2];c.beginPath();c.ellipse(28+k,y-2.4,8,4,0,0,TAU);c.fill();c.strokeStyle=OB[4];c.globalAlpha*=.5;c.lineWidth=1.3;c.beginPath();c.ellipse(27+k,y-1,11,7.4,0,-1.9,-.3);c.stroke();c.globalAlpha/=.5});poly(c,[[-14,12],[6,4],[22,10],[20,19],[2,20],[-14,24]],OB[1]);poly(c,[[-10,13],[6,6],[20,11],[4,13]],OB[2]);c.restore()}
function chaineE(c,G,t,h){const u=t-h,b=u<-.2?0:u<.3?Math.pow(w(u,-.2,.13),.85):1-sm(w(u,.3,.8));if(b<=.02)return;/* rentrée, elle s'efface en quelques images au lieu de disparaître d'un coup */const reste=1-sm(w(u,.4,.8));c.save();c.globalAlpha*=reste;const q=corpsE(G,t),M=q.main2,x0=M[0]-60,X=lp(x0,-160,b),P=[],n=44,sy=GY+1;for(let i=0;i<=n;i++){const v=i/n;if(v<.2){const p=bz([M,[M[0]-16,M[1]+(sy-M[1])*.6],[x0+6,sy-8],[lp(x0,X,.14)-8,sy]],v/.2);P.push([p[0],p[1]])}else{const k=(v-.2)/.8,x=lp(lp(x0,X,.14)-8,X,k);P.push([x,sy-Math.max(0,Sn(k*15-u*24))*13*(.35+.65*k)*(1-sm(w(u,.3,.7)))])}}
 fil(c,P,13,.52,{pres:1,sol:GY+9});/* l'ombre court sur les maillons */bande(c,v=>{const p=surP(P,v);return[p[0],p[1]-5+4*Sn(v*30-t*20)]},0,1,9,OB.slice(1),.75,40);const x=P[n][0];if(u<.2)for(let i=0;i<5;i++){const d=u+.15-i*.055;if(d>0&&d<.3)traits(c,[lp(PX-60,-160,cl(w(-.15+i*.055,-.2,.13))),GY+2],d*1.4,8,250,241+i,-.6,1.5,[OB[3],OB[4]],700)}c.restore()}
const nappeO=(c,t,t0,t1,k,dev)=>{const S=[PX-74,GY-8,1.2,20,1.8],u=t-t0+RY.part+FL.D[0];if(u>RY.part&&t<t1+1.2){nappeM(c,S,u,t1-t0+RY.part+FL.D[0]-.18,k,dev)}};
const fissO=(c,x0,t,h,t1)=>{const k=w(t,h,h+.36),al=1-sm(w(t,t1,t1+.7));if(k<=0||al<=0)return;c.save();c.globalAlpha*=al;EF.flot(c,v=>[lp(x0,PX-80,v)+4*Sn(v*9),GY-3+6*v+2.5*Sn(v*13-t*3)],v=>11*Math.pow(Sn(PI*cl(v/k*.94+.05)),.5),0,k,t,'encre7',{clair:.3,nf:8,vit:240});c.restore()};
const cri=(c,p,u)=>{for(let i=0;i<4;i++){const d=u-i*.17;if(d<=0||d>.6)continue;for(let j=0;j<9;j++){const a=-PI+(j-4)*.24-.2,r=24+230*d,l=60*(1-d/.6);bande(c,v=>[p[0]+Cs(a+.1*v)*(r+l*v),p[1]+Sn(a+.1*v)*(r+l*v)],0,1,7*(1-d/.6),BL.slice(1),.8*(1-d/.6),7)}}};
const monte_=(c,F,t,t0,t1)=>{const k=w(t,t0,t0+.9),al=1-sm(w(t,t1,t1+.5));if(k<=0||al<=0)return;const q=corps(F,t),r=SL.TROU,A=[r[0]-14,r[1]-6],C=EA.dosL()||[q.dos,mil(A,q.dos,.5),A],L=[...C.slice().reverse()],S=[0];L.unshift([r[0]-3,r[1]+5]);for(let i=1;i<L.length;i++)S.push(S[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));
 const tot=S[S.length-1],at=d=>{let i=1;while(i<L.length-1&&S[i]<d)i++;return mil(L[i-1],L[i],cl((d-S[i-1])/((S[i]-S[i-1])||1)))},k1=sm(k)*(.35+.65*al)*.97,N=72;
 c.save();c.globalAlpha*=Math.min(1,al*1.6);/* deux bras de l'Umbryn (la pièce commune du C6) s'enroulent à la chaîne, tour après tour ; là où ils passent derrière, elle les recouvre */
 for(const [e,ph,amp,su,v,k2] of [[4.2,PI,8,-1,.2,.82],[8.2,0,9.5,1,.3,1]]){const P=[],Z=[],kk=k1*k2;for(let i=0;i<=N;i++){const u=i/N*kk,d=u*tot,p=at(d),n=at(d+3),o=at(Math.max(0,d-3)),l=Math.hypot(n[0]-o[0],n[1]-o[1])||1,g=d/62*TAU+ph-t*1.1,m=amp*Math.min(1,d/40)*(1-.45*u)+1.6*Sn(t*2.3+d*.05);P.push([p[0]-(n[1]-o[1])/l*Sn(g)*m,p[1]+(n[0]-o[0])/l*Sn(g)*m]);Z.push(Cs(g)<-.1?p:null)}
  P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(N,i+1)];p[2]=Math.atan2(b[1]-a[1],b[0]-a[0])});K6.ruban(c,P,e,{t,r:'nuit',v,suc:su,coussins:1,eff:.55,min:.6});
  {c.save();c.beginPath();for(const p of Z)if(p){c.moveTo(p[0]+9,p[1]);c.arc(p[0],p[1],9,0,TAU)}c.clip();EA.chaine(c);c.restore()}}c.restore()};
function lambeaux(c,p,d,n,sd,r){if(d<0)return;const cape=r==='ivoire',m=cape?6:4;
 if(!cape)for(let i=0;i<3;i++){const v=[(HZ(i,sd)-.3)*260,-(150+160*HZ(i,sd+1))],T1=.62+.2*HZ(i,sd+2),e=Math.min(d,T1),so=GY+5+10*HZ(i,sd+3),k=e/T1,x=p[0]+v[0]*e,y=p[1]+v[1]*e+(so-p[1]-v[1]*T1)*k*k;EF.caillou(c,i,x,y,d<T1?d*9+i:.2*i,.42,d<T1?0:1)}
 const Q=[];for(let i=0;i<m;i++)Q.push([HZ(i,sd+3),i]);Q.sort((a,b)=>a[0]-b[0]);
 for(const [z,i] of Q){const l=(cape?50:27)*(.75+.5*HZ(i,sd+4)),g=l*(cape?.62:.55),T1=(cape?1.15:.8)+.5*HZ(i,sd+2),/* la cape part derrière lui, jamais devant son visage */vx=cape?70+34*i+30*HZ(i,sd):(HZ(i,sd)-.38)*210,vy=-(cape?70+110*HZ(i,sd+1):120+170*HZ(i,sd+1)),so=GY+5+13*z,D=Math.min(d,T1),q=D/T1,/* il part vite, puis plane en travers */x=p[0]+(cape?16:0)+vx*T1*(1-Math.pow(1-q,2))*.75+18*Sn(D*5+i*2)*q*(1-q)*2,y0=p[1]+(cape?16+9*i:0),y=y0+vy*D*(1-.45*q)+(so-y0-vy*T1*.55)*Math.pow(q,2.2),a=lp((HZ(i,sd+5)-.5)*2+Sn(D*4.2+i)*.7,(HZ(i,sd+6)-.5)*.3,sm(q)),
   P=(v,e)=>{/* au bout du vol, le bout le plus bas se pose d'abord */const po=sm(w(d,T1-.2+.16*v,T1+.12+.24*v)),u=v-.5,on=Sn(v*5.2-D*9+i*2)*(1-.5*q),bo=.86+.14*Sn(v*9+i+e*2),/* en l'air */X=u*l,Y=e*g*.5*bo*(.72+.28*Sn(D*3.4+i))+on*l*.15,ax=Cs(a)*X-Sn(a)*Y,ay=Sn(a)*X+Cs(a)*Y,/* couché : la largeur suit la dalle, le milieu garde une bosse */sx=u*l*1.04+e*3*Sn(v*4+i),sy=e*g*.17*bo-(3.5+3*HZ(i,sd+7))*Sn(PI*v)*(1-.55*e*e)-1.6*Sn(v*11+i*3)*(e<0?1:.4);return[x+lp(ax,sx,po),y+lp(ay,sy,po)]},
   L=e=>[0,.17,.33,.5,.67,.83,1].map(v=>P(v,e)),h=cl((so-y)/150),et=cape&&i%3!==1?'ivoire':'nuit',v0=et==='ivoire'?.72:.36;
  c.save();c.globalAlpha*=.42*(1-.75*h);c.fillStyle='#04050f';c.beginPath();c.ellipse(x+3,so+3,l*(.52+.12*h),g*.15+1.5,0,0,TAU);c.fill();c.restore();
  /* la doublure dépasse d'un doigt au bord proche : c'est son épaisseur */if(et==='ivoire')K6.etoffe(c,[L(.8),L(1.16)],1,{r:'nuit',seed:sd+i*7,v:()=>.32,f:.2,ar:1});
  K6.etoffe(c,[L(-1),L(-.34),L(.34),L(1)],cape?4:3,{r:et,seed:sd+i*5,v:u=>v0-.16*u+.06*Sn(u*7+i),f:.6,ar:1.2});
  /* un bord garde son galon ; l'autre bout est déchiré, ses fils pendent */if(cape&&i%2===0)K6.galon(c,L(-.97),1.5,.52,'or7');
  for(const b of [0,1])for(let j=0;j<5;j++){const e=-.85+.42*j,o=P(b,e),z_=(b?1:-1)*(4+6*HZ(i*7+j,sd+8+b)),k=1-q;meche(c,[0,1,2,3].map(t=>[o[0]+z_*t/3,o[1]+t*(.5+1.6*k)+Sn(t+j+D*8)*(.4+1.4*k)]),2.6,T(et,(j%2?.82:.6)*(et==='ivoire'?1:.7)),1)}}}
function imageP(t,d){const K=[[0,{...E0,...LEVEP}],[t-d,{}],[t-d*.45,{x:-6,y:-156,a:.22,bx:16}],[t+.02,{x:-104,y:-146,hx:6,hy:-140,a:-.3,ra:.1,bx:-24,by:15,v:1.1},'vif'],[t+.6,{a:-.38,bx:-34}]];return{...image(t,d),P:piste(K,{...E0,...LEVEP}),nu:1,lame:()=>0}}
function image(t,d,poing){if(poing)return imageP(t,d);const K=[[0,{...E0,...LEVE}],[t-d,{}],[t-d*.45,{x:-34,y:-190,a:.2,la:-.9}],[t-.15,{x:-76,y:-164,gl:16,a:0,bx:-12,by:7,v:.8,la:-1.95}],[t+.02,{x:-104,y:-100,gl:34,p2:44,a:-.34,ra:.12,bx:-32,by:18,v:1.1,la:-3.2},'vif'],[t+.6,{a:-.4,bx:-38}]];
 return{t,d,P:piste(K,{...E0,...LEVE}),av:[AVE,[t-.3,t,AVE-112,12],[t+.01,t+.5,AVE-330,2]],ar:[ARE,[t-.12,t+.5,ARE-250,3]],noir:()=>0,image:1,al:u=>.6*sm(w(u,t-d,t-d*.6))*(1-sm(w(u,t+.06,t+.42)))}}
const feuO=(c,G,t,al,dev)=>{if(al<=.02)return;const q=corpsE(G,t),u=[Cs(q.p.la),Sn(q.p.la)],P=k=>[q.main[0]+u[0]*k,q.main[1]+u[1]*k],D=(66+(q.p.gl||0))*ES;if(!dev){for(const [k,r,o] of [[D,118,.6],[D*.55,80,.34]]){const p=P(k);lueur(c,p[0],p[1],r,'146,104,255',o*al*(.88+.12*Sn(t*9+k)))}return}
 for(let i=0;i<12;i++){const f=(t*(1.1+.5*HZ(i,521))+HZ(i,522))%1,p=P(D*(.6+.62*HZ(i,523))),l=(26+30*HZ(i,524))*(1-.4*f);meche(c,[0,1,2,3,4,5].map(j=>[p[0]+(HZ(i,525)-.5)*22+j*2.4+5*Sn(j*.9+i+t*8),p[1]-16*f-l*j/5]),7*(1-f),i%3?OB[0]:OB[3],.85*al*Sn(PI*f))}};
const defait=(c,t,h)=>{const u=t-h;if(u<-.02||u>1)return;for(let i=0;i<22;i++){const d=u-.16*HZ(i,511);if(d<=0||d>.75)continue;const k=d/.75,x=GARDE[0]-10-(330*d-150*d*d)-60*HZ(i,512),y=GY-128+96*HZ(i,513)-26*d,l=34+44*HZ(i,514);meche(c,[0,1,2,3,4,5,6,7].map(j=>[x+l*j/7,y+5*Sn(j*.7+i+t*7)*(.4+j/7)]),(6+5*HZ(i,515))*(1-k*.6),i%3?'#cfdcff':'#ffffff',.42*Sn(PI*Math.min(1,k*1.15+.08)))}};
const ombreA=C7C.ombreA(Cs,GY,Sn,cl,corpsE,lp);
function rage(k,m){const V=m.v,F_=m.d==='F',D=m.d==='D',seul=k==='fei',nc=m.rate||seul||V&&V.nc,h=TR.h0,L=deroule(k,F_,D),sword=k==='r1'||seul,fin=L[L.length-1],E=k==='ult'&&V&&V.m&&V.m.z!=null?/* après le marteler, il est déjà debout */{...NE.ult,ne:[-1,-.5]}:NE[k]||NE.r1;
  const VR=L.filter(q=>q[0]!=='feinte'),FE=L.filter(q=>q[0]==='feinte').map(q=>image(q[1],q[2].d,!sword)),OM_=V&&V.O||VR.filter(q=>q[0]==='ombre').map(([,t,o])=>({t,r:V&&o.rel?LOIN_:t+o.d,pl:t+o.d,rel:o.rel,cape:o.cape})),de_=t=>OM_.find(O=>O.t===t),CP=OM_.find(O=>O.cape),/* le tenir raté : celui du vortex d'encre dans la deuxième rage, le dernier dans les autres */OX=m.rate&&!seul?OM_[k==='r2'?0:OM_.length-1]:null;if(V)V.O=OM_;
  const beats=VR.map(([n,t,o])=>n==='ombre'?{k:'tenir',de:t-.24,t:t+o.d,rel:o.rel,ca:o.cape?-1.3:-.5,ca3:o.cape?-1.3:-.62,coups:o.cape?[t,t+.5]:[t,t+.4,t+.8]}:{k:n==='chaine'?'saut':'tap',t});
  /* après le dernier sort : la boule le frappe (en Difficile il la rattrape, on martèle), le point faible s'ouvre, on perce, notre esprit conclut */const OF=fin[0]==='ombre'?de_(fin[1]):null,bout=OF?(OF.brise==null?OF.r:OF.pl):fin[1]+.34,vm=V&&V.m,/* en direct, il dure ce que le joueur le fait durer : vm.L ses appuis, vm.z gagné, vm.perd perdu ; il reste à l'image même si la suite est ratée */mart=k==='ult'&&D&&(!nc||vm)?V?{k:'mart',t:bout+.95,vif:vm||{L:[],B:[]},n:vm?vm.n:8,tc:vm?vm.L:[],t1:vm&&vm.z!=null?vm.z+.3:LOIN_,perd:vm?vm.perd:null}:{k:'mart',t:bout+.95,tc:[0,1,2,3,4,5,6].map(i=>bout+.95+.2*i),t1:bout+2.45}:null,perdu=mart&&mart.perd!=null?mart.perd:null,/* quand il se remet d'une rage ratée */bt=perdu!=null?perdu+.3:mart&&nc?mart.t1+.2:bout,creve=mart?mart.t1:fin[2].rel?bout+VOL:null,op=(creve!=null?creve:bout)+(k==='r1'?.42:.36),tp=V?(V.tp==null?LOIN_:V.tp):op+.62,tc=nc?bout:tp+.14;if(mart)beats.push(mart);if(!nc)beats.push({k:'percer',t:tp});
  /* l'esprit */const K=[[0,{}],[TR.lev[1],{}]],av=[AVE],ar=[ARE],ker=(A)=>{const der=K[K.length-1][0];K.push(...A.filter(q=>q[0]>der+.01))};
  L.forEach(([n,t,o],i)=>{const der=i===L.length-1;if(n==='feinte'){const d=o.d,G0=sword?LEVE:LEVEP;ker([[t-d-.4,{...E0}],[t-d,{...G0}],[t+.45,{a:.15,bx:10}]]);return}
    if(n==='haut'){ker(EP.haut(t));av.push([t-.24,t-.02,AVE-104,12]);if(!der){ker([[t+.42,{...E0}]]);av.push([t+.2,t+.45,AVE-20,8])}}
    if(n==='poing'){ker(PG(t));av.push([t-.46,t-.3,AVE-20,6],[t-.2,t-.01,AVE-78,10]);if(!der){ker([[t+.55,{...E0}]]);av.push([t+.25,t+.5,AVE,8])}}
    if(n==='chaine'){ker(FO(t));ar.push([t-.7,t-.44,ARE+26,8]);av.push([t-.3,t-.12,AVE-58,10]);if(!der){ker([[t+.75,{...E0}]]);av.push([t+.5,t+.72,AVE,8]);ar.push([t+.76,t+.95,ARE,5])}}
    if(n==='ombre'){const OB_=de_(t),f=OB_.rel&&OB_.brise==null?OB_.r:OB_.pl;av.push([t-1.02,t-.78,AVE-30,8]);ar.push([t-.94,t-.72,ARE+(o.cape?20:2),6]);
      if(o.cape)/* il prend sa cape à deux mains, l'ouvre derrière lui, et l'abat par-dessus nous */ker([[t-.95,{x:26,y:-150,hx:46,hy:-140,a:.1,bx:8,by:8,ra:-.05,v:.6}],[t-.52,{x:22,y:-204,hx:44,hy:-196,a:.24,bx:14,by:2,ra:.14}],[t-.02,{x:-104,y:-166,hx:-84,hy:-158,a:-.34,bx:-26,by:20,ra:.14,v:1.2},'vif'],[t+.4,{x:-98,y:-172,hx:-78,hy:-162,a:-.28}]]);
      else if(sword)ker(EP.plante(t-.44));else{/* les deux poings dans la dalle */const q=t-.44;ker([[q-.62,{x:-46,y:-206,hx:-22,hy:-204,a:.13,bx:8,by:0,ra:.05,v:.6}],[q-.24,{x:-50,y:-214,hx:-28,hy:-212,a:.16}],[q,{x:-92,y:-46,hx:-64,hy:-50,a:-.62,bx:-24,by:44,ra:.3,v:1.2},'in']])}
      if(o.rel&&(V?OB_.brise==null:!(nc&&der)&&!(OX&&OX.t===t))){const c=der?creve:f+VOL;if(der&&mart)/* il rattrape la boule entre ses deux mains et la repousse de tout son poids */ker([[f+.1,{}],[f+.42,{x:-92,y:-146,hx:-80,hy:-128,a:-.06,bx:-2,by:14,ra:.05,v:.9},'vif'],[mart.t,{x:-104,y:-142,hx:-92,hy:-124,a:-.3,bx:-22,by:24}],...mart.tc.slice(1).map((h_,i)=>{const j=Math.min(i,6);return[h_+.06,{x:-104+7*j,hx:-92+7*j,a:-.3+.05*j,bx:-22+4*j,by:24-j}]}),...(perdu!=null?/* le bouclier cède : il tombe en avant, puis se redresse */[[perdu,{}],[perdu+.14,{x:-124,y:-132,hx:-112,hy:-114,a:-.44,bx:-32,by:28,v:1.2},'vif'],[perdu+.4,{a:-.38}],[perdu+1.1,{...E0}]]:[[c,{}]])]);else ker([[f+.12,{}],[c-.03,{x:-60,y:-138,hx:-20,hy:-140,a:-.12,bx:-6,by:12}]]);
        /* elle éclate sur lui : il recule de tout le corps */if(perdu!=null&&der)return;ker([[c+.12,{x:-34,y:-168,hx:26,hy:-160,a:.34,bx:20,by:6,ra:.4,v:1.3},'vif']]);if(!der){ker([[c+.42,{a:.2,bx:12}],[c+.78,{...E0}]]);ar.push([c+.04,c+.22,ARE+34,10],[c+.6,c+.8,ARE,6]);av.push([c+.3,c+.5,AVE,7])}else ar.push([c+.04,c+.22,ARE+40,10])}
      else if(!der){ker([[f+.02,{}],[f+.42,{...E0}]]);av.push([f+.12,f+.34,AVE,8])}}});
  const tour=k==='r1'?{x:-74,y:-190,hx:-10,hy:-120,a:-.14,bx:-10,by:15,ra:-.12,la:sword?-1.9:E0.la,ap:0,dm:0,tw:0}:k==='r2'?{x:-40,y:-74,hx:-22,hy:-70,a:-.5,bx:-20,by:42,ra:-.1}:{x:-30,y:-120,hx:40,hy:-128,a:.16,bx:10,by:14,ra:.24};
  const c0=tc+E.choc,t1=tc+E.tire[0],t2=tc+E.tire[1];
  if(!nc){/* le point faible : le poignet tendu, le dos tourné vers nous, ou la poitrine découverte ; la lumière le cloue */
    ker([[op+.1,{...tour,v:.8}],[tp+.06,{}],[tp+.17,{a:tour.a+.13,bx:tour.bx+9,ra:tour.ra+.2},'vif']]);
    if(k==='ult'){/* il se redresse et charge une dernière fois ; la lanterne le cueille en pleine poitrine */ker([[tc+.5,{x:-40,y:-120,hx:-6,hy:-140,a:.12,bx:8,by:6,ra:-.1,v:.7}],[tc+.95,{x:-20,y:-116,a:.02,bx:0,by:10,v:1}],[c0-.02,{x:-34,y:-120,hx:4,hy:-132,a:-.16,bx:-12,by:14,ra:-.1,v:1.1}],[c0+.13,{x:-58,y:-150,hx:20,hy:-150,a:.14,bx:8,by:12,ra:.24,v:1.2},'vif'],[c0+.42,{x:-40,y:-126,hx:6,hy:-134,a:-.06,bx:-6,by:16,ra:-.06}],[t2-.5,{a:-.09,bx:-8}],[t2,{a:.1,ra:.1,bx:4,by:3,x:-40,y:-120}],[t2+.8,{...E0}]]);av.push([tc+.7,tc+.95,AVE-56,10],[tc+1.06,c0-.02,AVE-78,10]);ar.push([tc+.86,tc+1.12,ARE-62,9]);av.push([t2-.1,t2+.2,AVE-66,8]);ar.push([t2+.1,t2+.4,ARE-64,6])}
    else{ker([[c0-.1,{}],[c0+.08,{x:-88,y:-140,hx:k==='r1'?-20:-52,hy:-128,a:-.12,bx:-8,by:14,ra:.04}],[t1,{x:k==='r1'?-80:-70,hx:k==='r1'?-60:-52}],[lp(t1,t2,.55),{x:-118,y:-128,hx:k==='r1'?-40:-84,hy:-124,a:-.3,ra:.14,bx:-28,by:14,la:sword?-4.3:E0.la,dm:0,tw:0,v:1.1}],[t2,{x:-60,y:-150,hx:0,hy:-140,a:.2,ra:.22,bx:12,by:6,la:sword?-4.1:E0.la,v:1.2},'vif'],[t2+(sword?1.1:.55),{...E0,a:.04}]]);av.push([t1+.1,t1+.36,AVE-88,9],[t2+.02,t2+.26,AVE,9]);ar.push([t2-.06,t2+.16,ARE+22,9],[t2+.4,t2+.62,ARE,6])}}
  else{if(V&&V.manque)ker([[op+.1,{...tour,v:.8}],[V.manque+.02,{}],[V.manque+.6,{...E0}]]);else ker([[bt+(sword?1.2:.7),{...E0}]]);av.push([bt+.3,bt+.6,AVE,8]);ar.push([bt+.5,bt+.75,ARE,5])}
  /* où l'ombre était, où elle monte, ce qu'elle garde */const N0_=V&&V.suite?{r1:.54,r2:.74,ult:1}[k]:{fei:.12,r1:.12,r2:.34,ult:(V?V.us<2:F_||!D)?.34:.55}[k],N1={fei:.46,r1:.54,r2:.74,ult:1}[k],RE={r1:.34,r2:.55,ult:0}[k];
  const G={P:piste(K,E0,RET),av,ar,lev:t=>V&&V.suite?1:w(t,...TR.lev),noir:t=>lp(N0_,N1,sm(w(t,TR.lev[1]-.7,h+.6))),arr:t=>nc?0:w(t,t1,t2+.45),reste:RE,eteint:t=>nc?0:k==='ult'?w(t,t2+1.7,t2+3.9):w(t,t2+.7,t2+2.4),lame:()=>sword?1:0,nu:!sword,sansCape:t=>!!CP&&sansCape(CP,t),sansQ:t=>L.some(([n,q])=>n==='chaine'&&t>q-.4&&t<q+.8)};
  /* l'encre gagne l'arme avant un vrai coup, et la quitte avant une feinte */{const Q=[[0,0]];let v=0;for(const [n,t,o] of L){const x=n==='feinte'?[t-o.d-.4,t-o.d,0]:sword?(n==='chaine'?[t-1.1,t-.8,0]:[t-1.05,t-.5,1]):null;if(!x)continue;const z=Q[Q.length-1][0];Q.push([Math.max(z+.01,x[0]),v],[Math.max(z+.02,x[1]),x[2]]);v=x[2]}G.arme=t=>{let i=0;while(i<Q.length-1&&Q[i+1][0]<=t)i++;const a=Q[i],b=Q[i+1];return(b?lp(a[1],b[1],sm(w(t,a[0],b[0]))):a[1])*(nc?1:1-sm(w(t,op,op+.4)))}}
  /* le Premier : il s'arc-boute sur la chaîne pendant que l'autre frappe */const genou=k==='ult';const KP=[[0,{}],[TR.cri-.1,{dm:0,p2:34,gl:0,tw:0,x:-62,a:-.06,by:6,ra:-.1}],[TR.cri+.12,{a:.16,bx:8,by:3,ra:.5,x:-68,hx:-14,hy:-146,v:1.1,tir:.9,tr:.6,clos:1},'vif'],[1.35,{a:.13,ra:.42}],/* la hallebarde lui sert de pilier : il pèse dessus et retient la chaîne de l'autre main */[2.1,{a:.1,bx:12,by:11,ra:-.16,hx:-22,hy:-134,x:-74,an:1.46,gl:16,clos:0,v:.6,tr:1}],[TR.lev[1],{a:.13,bx:14,by:14,ra:-.1}]];const pav=[AV0,[1.5,1.76,AV0-16,8]],par=[AR0,[1.72,2,AR0+34,9]],chocs=[[TR.cri+.1,.7]],PEN={a:.13,bx:14,by:14,ra:-.1,v:.6,x:-74,gl:16};
  for(const [n,t,o] of VR)if(n!=='ombre'){KP.push([t-.3,{a:.17,bx:17,by:11,x:-66,gl:8}],[t,{a:-.05,bx:2,by:20,ra:.05,x:-82,gl:22,v:.95},'vif'],[t+.14,{by:23,a:-.03}],[t+.42,{...PEN}]);chocs.push([t,.35])}else KP.push([t-.6,{a:.16,x:-68,gl:9}],[t-.42,{a:-.07,by:22,bx:3,x:-83,gl:23,v:1},'vif'],[t-.1,{a:.02,by:17,bx:7,x:-76,gl:17}],[t+o.d-.1,{a:.06,by:20,ra:-.14,x:-79,gl:20,v:.8}],[t+o.d+.4,{...PEN}]);
  if(!nc){const z=t2-.12;if(creve!=null)chocs.push([creve,.6]);chocs.push([tp+.07,.5],[z,1.3]);if(genou)KP.push([tc+.7,{a:-.24,bx:-2,by:40,x:-66,gl:34,an:1.5,ap:1,hx:-4,hy:-106,rp:-1.5,yp:-20,ra:-.3,v:.5}],[c0+.02,{a:-.3,by:41,ra:-.4,hx:-12}]);else KP.push([c0,{a:.1,by:14}]);KP.push([z,{a:-.2,bx:-10,by:genou?36:13,ra:-.1,hx:-34,hy:-122,tir:.9}],[z+.13,{a:.34,bx:22,by:6,ra:.4,hx:22,hy:-142,ap:0,pl:39,x:-58,y:-142,gl:0,an:1.26,rp:0,yp:0,v:1.2,tir:.2,tr:0,clos:1},'vif']);pav.push([z+.1,z+.32,AV0+26,10]);par.push([z-.02,z+.16,AR0+66,10]);
    if(genou)KP.push([z+.6,{a:.05,by:16,bx:10,ra:-.1,hx:4,hy:-128,ap:1,x:-68,gl:16,an:1.5,clos:1,lant:.6}],[z+1.1,{a:-.24,bx:-2,by:40,x:-66,gl:34,an:1.5,ap:1,hx:-4,hy:-106,rp:-1.5,yp:-20,ra:-.34,v:.45,lant:.45}],[z+3.2,{a:-.2,ra:-.12,clos:.2}]);
    else{KP.push([z+.55,{a:.1,by:13,bx:12,ra:-.1,hx:-2,hy:-134,ap:1,x:-68,gl:14,an:1.5,clos:.5,v:.6}],[z+1.3,{a:-.05,by:7,bx:0,ra:-.42,hx:-24,hy:-146,rx:.6,ry:1.4,clos:0}],[z+2,{ra:-.38}],[z+2.4,{ap:0,pl:0,dm:1,p2:22,y:-141,an:1.6,by:3,tw:-10,x:-55,gl:-10,ra:-.2}],[z+3,{...B0}]);par.push([z+1.6,z+1.9,AR0,8]);pav.push([z+2,z+2.3,AV0,7])}}
  else{KP.push([bt+1,{}],[bt+1.7,{a:.05,by:6,bx:4,tir:.7}])}
  const KP2=KP.sort((a,b)=>a[0]-b[0]).filter((q,i,A)=>!i||q[0]>A[i-1][0]+.001),u0=V?V.us:{r1:0,r2:1,ult:D?2:1}[k],u1={r1:1,r2:2,ult:2}[k],zb=t2-.02;
  const F={P:piste(KP2,B0,RET),av:pav,ar:par,beats,chocs,us:t=>!nc&&t>=zb?u1:u0,vo:t=>u0>1?1:u1>1&&!nc?sm(w(t,zb,zb+.8)):0,sec:[...VR.filter(q=>q[0]!=='ombre').map(q=>[q[1],4]),...OM_.map(O=>[O.cape?O.t:O.t-.44,8]),...(mart?mart.tc.map(h_=>[h_,3]):[]),...(!nc||!0?OM_.filter(O=>O.rel&&O!==OX&&!(nc&&O===OM_[OM_.length-1])).map((O,i,A)=>[mart&&O.cape?creve:O.r+VOL,11]):[]),...(nc?[]:[[tp+.07,7],[c0,k==='ult'?12:6],[t2,7]])].sort((a,b)=>a[0]-b[0]),ba:t=>.012*Sn(t*.7+2)+.03*Math.exp(-Math.max(0,t-TR.cri)*.6)*(t>TR.cri?Sn((t-TR.cri)*3.3):0)};
  let len=nc?bout+2.6:k==='ult'?t2+4.6:t2+3.2;F.passe=FE.map(q=>q.t);if(V)F.mals=V.mals;else if(seul){if(m.rate){/* on a bloqué l'image : elle traverse la garde, et nous sommes à découvert */const q=FE[0].t;beats.unshift({k:'tap',t:q,vide:1});F.mal=q+.16}}else if(m.rate){/* le dernier tenir de la rage, raté : rien fait, lâché trop tôt, pris trop tard */const O=OX,b=beats.find(q=>q.k==='tenir'&&Math.abs(q.de+.24-O.t)<.01),cede=m.rate===2||m.rate===4,tot=m.rate===4?O.r+GARDEE:O.t+(O.cape?.98:O.rel?.9:.6),ch=O.rel?.2:.14;rater(F,b,m.rate,O.t+(O.cape?.24:.14),tot,ch);F.mals=[F.mal];O.nu=!cede;O.uB=O.nu?null:tot;O.brise=O.nu?O.t+.02:tot;if(m.rate===1&&k!=='r2')for(const q of beats)if(q.t>b.t){q.rate=1;F.mals.push(q.t)}len=Math.max(len,F.mal+3)}
  const xP=O=>corpsE(G,O.t-.44).X-(sword?117:110),PF=k==='r1'?t=>corpsE(G,t).main:k==='r2'?t=>ptE(G,t,30,-33):t=>ptE(G,t,-10,-38),oB=O=>mart&&O.cape?mart.t-.33-O.r:VOL,but=O=>ptE(G,O.r+VOL,-6,-88),brisO=O=>O.brise!=null,restes=(c,t)=>{/* ce que notre esprit lui a arraché : cela reste au sol après la rage */if(nc||t<zb)return;const p=PZ||(PZ=k==='r1'?corps(F,zb).main:corps(F,zb).dos);if(k!=='ult'||!D)lambeaux(c,p,t-zb,k==='r1'?11:13,271,k==='r1'?'nuit':'ivoire');pierres(c,SL.TROU[0],SL.TROU[1]-8,t-t2+.1,k==='ult'?18:12,k==='ult'?283:281,k==='ult'?1.5:1.1)};let PZ=null,ME;
  F.imp=[];F.bruits=[{t:TR.cri,son:'cri',v:1}];for(const [n,t,o] of L){if(n==='feinte')F.bruits.push({t:t-.05,son:'feinte',v:1});else if(n==='ombre'){if(o.cape)F.bruits.push({t:t-.3,son:'feinte',v:1.3},{t,son:'ombre',v:.9});else F.imp.push({t:t-.44,sorte:'dalle',x:xP({t}),y:GY-8,loin:1,k:1.5,ton:'o',son:'ombre'});if(o.rel&&!(OX&&OX.t===t&&OX.nu)&&!(V&&de_(t).nu))F.bruits.push({t:t+.4,son:'vortex',v:1})}else if(n==='chaine')F.bruits.push({t:t-.2,son:'chaine',v:1.1});else{if(n==='poing')F.bruits.push({t:t-.3,son:'elan',v:1});F.imp.push({t,sorte:'garde',x:GARDE[0],k:n==='estoc'?.9:1.2,ton:'o',son:n==='poing'?'garde':'hallebarde'})}}
  const VO_=OM_.filter(O=>O.rel&&!brisO(O)).map(O=>({O,c:mart&&O.cape?creve:O.r+VOL}));for(const v of VO_)F.bruits.push({t:v.c,son:'creve',v:1});if(mart&&!V)for(const h_ of mart.tc)F.bruits.push({t:h_,son:'martele',v:.8});if(!nc)F.bruits.push({t:op,son:'etoile',v:.8},{t:tp+.02,son:'perce',v:1});
  F.hal=1;if(V)F.lu=V.lu;else F.grand=EA.combat(F,len);const vagues=(c,t,dev)=>{for(const O of OM_){if(t<O.t-.6||t>O.r+2)continue;const kd=O.kv!=null?O.kv:O.brise==null?1:O.nu?0:1-sm(w(t,O.brise,O.brise+.14));if(O.cape)capeO(c,G,t,O,dev?1:0);else nappeO(c,t,O.t,O.rel?prevu(O)-.75:/* sa queue a quitté le dôme quand on le lâche */O.r-.5,kd,dev);if(O.rel&&!O.nu&&(O.brise==null||t<O.brise))vortexO(c,t,O,dev);if(dev&&O.rel&&O.uB!=null)lache(c,t-(O.mal||F.mal),{uB:O.uB},t_=>rayV(O,t_),OB)}};
  return{len,F,G,L,choc:nc?null:c0,O:OM_,mart,restes,op,bout:bt,tc,c0,t2,zb,u1,vif:t=>!nc&&t>=tc&&t<tc+E.part[1],f(c,t,a,pose_){const u=t-tc,vif=!nc&&u>=0&&u<E.part[1],X={};if(vif&&u>=E.choc)X.prise=k==='ult'?[770,425]:prise(E,u);const nz=!nc?w(t,t2-.1,t2+.2):0;
    (pose_||scene)(c,F,t,a,{n1:k==='r1'?nz:1,n2:k==='ult'?nz:0,
     fond(c){/* la nuit se ferme quand il hurle */const n=sm(w(t,TR.cri,1.6))*(1-sm(w(t,V&&nc?LOIN_:nc?bout+1.5:t2+.6,V&&nc?LOIN_+1:nc?bout+2.4:t2+2)));c.fillStyle=`rgba(5,5,20,${.34*n})`;c.fillRect(-190,-20,1340,600);
      const ar_=sword?G.arme(t)*G.lev(t):0;if(ar_){ombreA(c,G,t,ar_);feuO(c,G,t,ar_)}/* la cape passe derrière lui : ses épaules et sa tête en cachent l'attache */if(CP)capeO(c,G,t,CP,2);blanc(c,G,t,a,X);if(CP){/* d'une cape à l'autre, sans saut */const z=t-CP.t+CPD,k=z>=0&&z<.18?1-z/.18:t<capeFin(CP)?w(t,capeFin(CP)-.18,capeFin(CP)):0;if(k>0)blanc(c,{...G,sansCape:0,al:()=>k},t,a,X)}if(ar_)feuO(c,G,t,ar_,1);for(const q of FE)if(t>q.t-q.d&&t<q.t+.5)blanc(c,q,t,a);
      for(const O of OM_)if(!O.cape){const xo=xP(O),d=t-O.t+.44;fissO(c,xo,t,O.t-.44,O.r+.1);if(sword&&d>0){/* la lame entre dans la dalle : lumière et pierres jaillissent de part et d'autre de lui */if(d<1.6)lueur(c,xo,GY-14,170,'226,234,255',.9*Math.exp(-d*6));EF.choc(c,[xo,GY-16],d,.95,'encre7',251)}}
      for(const [n,q] of L){if(n==='poing')poingO(c,F,G,t,q,a);if(n==='chaine')chaineE(c,G,t,q)}
      if(mart)pousseM(c,t,mart,corpsE(G,t).main);
      if(mart&&!vif&&(nc||u<0)){/* une fois le contre parti, il ne revient pas monter la garde */const E=ME===undefined?ME=espritM(mart,V&&V.manque):ME;if(E&&t>=E.ne[0]&&t<E.part[1])ESP.corps(c,t,E)}
      if(V&&V.manque)ouvertO(c,t,PF(t),op,LOIN_,V.manque);if(!nc){ouvertO(c,t,PF(t),op,tp,c0);perceO(c,t,tp,PF(t),a)}
      if(vif){GU_.v=null;const en=k==='r2'&&u>E.choc&&u<E.tire[1]+.3;if(en)enroule(c,G,E,t,u,false);ESP.corps(c,u,E);if(en)enroule(c,G,E,t,u,true);if(u>=E.choc&&u<E.choc+.95){/* l'éclat reste où elle a touché */const p=prise(E,E.choc);choc(c,p,u-E.choc,k==='ult'?2.4:1.3,.2,261);if(k==='ult')ESP.lumiere(c,p[0],p[1],1-sm(w(u,E.choc,E.choc+.6)),700,'255,214,140')}
       if(k==='ult'&&u>E.choc)heurt(c,G,t,u,E,c0)}},
     mil(c){if(t>TR.cri)monte_(c,F,t,TR.cri,nc?1e9:t1+.3);const T_=corps(F,TR.cri+.2).tete;cri(c,[T_[0]-14,T_[1]+8],t-TR.cri-.08);vagues(c,t,false);if(!V)restes(c,t);if(vif)GU_.v={E,C:[E.choc],u}},
     dev(c,r,v){GU_.v=null;if(perdu!=null)traverseM(c,t,mart,corpsE(G,perdu).main);for(const q of FE)defait(c,t,q.t);if(vif&&v.l)ESP.lien(c,v.l,u,E);vagues(c,t,true);for(const {O,c:cv} of VO_){if(mart&&O.cape){const f=frontM(mart,mart.t-.33,corpsE(G,mart.t-.33).main);if(t<mart.t-.33)boulO(c,t,O,f,oB(O))}else boulO(c,t,O,but(O),VOL);crevO(c,mart&&O.cape?corpsE(G,cv).main:but(O),t-cv,mart?1.5:1.1)}if(m.rate||V)for(const h_ of F.mals||[F.mal])choc(c,[HX+10,GY-60],t-h_,1.2,PI,291,OBC);for(const [n,q] of VR)if(n!=='ombre'&&n!=='chaine'&&t>=q&&!(F.mals||[]).includes(q))traits(c,GARDE,t-q,10,330,295,-.3,2,n==='poing'?[OB[3],OB[4]]:[BL[2],BL[4]])}})}}}
function enroule(c,G,E,t,u,dev){const q=corpsE(G,t),B=ESP.poingA(E,u),H=B[0],L=B[1],p=mil(H,L,.5),n=w(u,E.choc,1.76)*3,te=sm(w(u,1.76,2)),al=1-sm(w(u,E.tire[1],E.tire[1]+.3)),M=q.main2,h=Math.hypot(L[0]-H[0],L[1]-H[1])||1,ux=(L[0]-H[0])/h,uy=(L[1]-H[1])/h,at=a=>{/* a : le tour, en radians */const s=(a/TAU-1.5)*19-13*Cs(a)+4*Sn(a*.37),z=Cs(a)*10;return[p[0]+ux*s-uy*z,p[1]+uy*s+ux*z]};c.save();c.globalAlpha*=al;
 for(let i=0;i<3;i++){const a=i*TAU+(dev?0:PI),b=Math.min(a+PI,n*TAU);if(b-a<.5)continue;const P=[];for(let j=0;j<=10;j++)P.push(at(lp(a-.15,b+.15,j/10)));PR.filP(c,P,10,dev?.29:.17)}
 if(dev){const o=at(0),P=[];for(let i=0;i<=20;i++){const v=i/20,r=mil(M,o,v);P.push([r[0],r[1]+Sn(PI*v)*lp(60,4+3*Sn(u*80),te)])}fil(c,P,11,.44);if(u>1.7)court(c,P.slice().reverse(),w(u,1.7,2)*1.3,1.3,AM.slice(1))}c.restore()}
function heurt(c,G,t,u,E,c0){const d=u-E.choc,p=prise(E,u),k=Math.min(1,d*4)*(1-sm(w(u,E.tire[1]-.3,E.tire[1]+.2)));if(k<=0)return;lueur(c,p[0],p[1],210+20*Sn(t*31),'255,236,190',.8*k);for(let i=0;i<14;i++){const f=(t*1.9+HZ(i,301))%1,a=-PI/2+(HZ(i,302)-.5)*3.6,r=26+150*f;bande(c,v=>[p[0]+Cs(a+.3*v)*(r+34*v),p[1]+Sn(a+.3*v)*(r+34*v)],0,1,9*(1-f),i%2?AM.slice(1):BL.slice(1),k*(1-f),7)}}
const EA=(()=>{const {sm,w,U}=MA,
 X0=SL.W0[0]/U,
 Z0=SL.W0[1]/U;
const T_={leve:6.7,debout:10.3,pas:12.3,cad:1.14,dur:.8,n:13,/* il s'arrête devant le sceau, le regarde, repart */halte:4,arret:2.3,/* la chaîne le retient : il s'arrête, puis tire */accroc:9,tire:1.9};
const but=[0,0];
{const Z=SL.W1[1]/U;but[0]=SL.W1[0]/U;but[1]=Z}
const CH=[];
{const G=[[X0,Z0],[1036/U,-650/U],[862/U,-520/U],[690/U,-385/U],[545/U,-232/U],but],N=G.length-1,g=i=>G[Math.max(0,Math.min(N,i))];for(let i=0;i<=200;i++){const p=i/200*N,k=Math.min(N-1,Math.floor(p)),u=p-k,m=d=>{const a=g(k-1)[d],b=g(k)[d],c=g(k+1)[d],e=g(k+2)[d];return .5*(2*b+(c-a)*u+(2*a-5*b+4*c-e)*u*u+(3*b-a-3*c+e)*u*u*u)};CH.push([m(0),m(1)])}}
const AR=[0];
for(let i=1;i<CH.length;i++)AR.push(AR[i-1]+Math.hypot(CH[i][0]-CH[i-1][0],CH[i][1]-CH[i-1][1]));
const LG=AR[200],
 au=s=>{let i=1;while(i<200&&AR[i]<s)i++;const k=cl((s-AR[i-1])/(AR[i]-AR[i-1]));return[lp(CH[i-1][0],CH[i][0],k),lp(CH[i-1][1],CH[i][1],k)]};
const loin=[[X0-24,Z0-9]],
 pres=[[X0-10,Z0+9]];
loin.push([5.3,5.85,X0-16,Z0-9,3]);
pres.push([5.75,6.35,X0+10,Z0+9,3]);
loin.roule=pres.roule=.72;
const D0=T_.pas,
 quand=k=>D0+(k-1)*T_.cad+(k>T_.halte?T_.arret:0)+(k>T_.accroc?T_.tire:0),
 HA=quand(T_.halte)+T_.dur,
 RE=quand(T_.halte+1),
 AC=quand(T_.accroc)+T_.dur-.12,
 TI=quand(T_.accroc+1);
for(let k=1;k<=T_.n;k++){const f=k%2,t=quand(k);let p=au(LG*k/(T_.n-.35)),x=p[0],z=p[1]+(f?-9:9);if(k===T_.n){x=but[0]-34;z=but[1]-6}if(k===T_.n-1){x=but[0]+27;z=but[1]+4}/* le pied proche, du côté de la chaîne, traîne un peu */(f?loin:pres).push([t,t+T_.dur+(f?-.04:.06),x,z,f?7:3.5])}
const arrive=quand(T_.n)+T_.dur,
 len=arrive+9.6;
const Q0={bx:0,by:0,a:0,ec:0,ra:0,x:-66,y:-130,hx:0,hy:-146,siege:0,sx:0,sy:-106,clos:0,rx:0,ry:0,lant:1,v:.4};
const Pq=piste(C7C.liste(AC,HA,RE,TI,T_,arrive,len,quand),Q0);
const allure=C7C.allure(PI,T_,cl,quand,sm,w);
const mou=t=>lp(lp(46,34,sm(w(t,T_.pas+1,HA))),0,sm(w(t,AC-1.6,AC)))+14*sm(w(t,AC+.5,TI-.3))*(1-sm(w(t,TI-.3,TI+.2)))+3*sm(w(t,arrive,arrive+1.5));
const F0_=C7C.F0(MA,Pq,T_,allure,arrive,len,loin,mou,pres,sm,w);
let F0=F0_();
const neuf=()=>{F0=F0_()};
const GR=7.7*U;
let dosL=null;
const libre=p=>{const q=p.q,h=[p.bx+q.hx-(p.S>.5?0:3),q.hy];if(p.S>.5)return h;const r=BR7.place({hx:h[0],hy:h[1],by:p.by+112,tw:q.tw,rl:q.rl,dm:q.dm,ec:q.ec},p.bx,p.a+.03);return[r.hx,r.hy]};
function peint(c,t,a,G){const ent=!G,F=G||F0,p=MA.pose(F,t),q=p.q,C=MA.file(F,t),B0=C[C.length-1],T0=SL.TROU,z=(B0[0]-T0[0])/T0[2],AI_=ARM.ici,AE=AI_<0?null:ARM.etat(EA,F,p,t,ent,AI_);if(AE&&AE.fente){c.save();c.translate(p.O[0],p.O[1]);c.scale(p.s,p.s);ARM.fente(c,AE,AI_);c.restore()}if(!F.nuC)MA.ombre(c,F,t);/* nuC : lui seul, sans chaîne ni ombre au sol, pour son ombre sur le mur */
 const R=PR.premier(c,p.O[0],p.O[1],a,{s:p.s,jb:1,sansO:1,B:[p.bx-Sn(a*.6)*1.2*(1-p.S),p.by-.65*Sn(a*1.25)*(1-p.S)],assis:p.S>.5?sm(w(p.by,-104,-70)):0,a:p.a-lp(-.1,-.03,p.S>.5?sm(w(p.by,-104,-70)):0),ec:q.ec,ra:q.ra+(ent?.75*(p.a+q.ec+.05):0),pan:MA.pan(F,t),tw:q.tw,rl:q.rl,court:MA.coupee(F,t),gl:p.gl,gp:p.gp,pl:p.pl,pp:[p.pp[0],p.pp[1]+(q.yp||0),p.pp[2]+(q.rp||0)],us:G&&G.us?G.us(t):0,h:libre(p),h2:AE?AE.h:[q.x+(p.S>.5?p.bx*.4:0),q.y],clos:q.clos,rx:q.rx,ry:q.ry,lant:q.lant,flux:0,bal:F.bal(t),arme:AI_<0?null:{dm:AE.dm||0,bras2:(S,H)=>ARM.bras2(S,AE,H),main2:ARM.main2,bras:S=>ARM.bras(S,AE,AI_),peint:c=>ARM.peint(c,AE,AI_),main:(c,b)=>ARM.main(c,AE,b),bal:(F.balL||(F.balL=ARM.balance(F)))(t)},cape:c=>{c.save();if(ent&&t<T_.pas+1.9){/* au trône, l'étoffe reste entre les accoudoirs */const k=Math.pow(w(t,T_.pas+.5,T_.pas+1.9),2),q=(a,h)=>MA.ecran([MA.EST[0]+a,h,MA.EST[1]+27]),b=q(lp(34,130,k),0)[0],b2=q(lp(-34,130,sm(w(t,T_.pas+1.45,T_.pas+1.9))),0)[0],y=q(0,34)[1];c.beginPath();c.rect(-300,-300,b+300,y+300);c.rect(-300,y-.5,b2+300,900);c.clip()}MA.peint(c,F,t);c.restore()},dos:(c,an)=>{if(F.nuC)return;C.unshift([an[0],an[1],C[0][2]]);dosL=C;/* elle plonge dans le collier, derrière son bord avant */c.save();c.beginPath();c.ellipse(T0[0],T0[1],T0[2]+1,T0[3]+1,0,0,TAU);c.clip();PR.filP(c,[[...B0],[B0[0]-10*z,B0[1]+5,B0[2]],[T0[0]+T0[2]*z*.5,T0[1]+14,B0[2]],[T0[0]+T0[2]*z*.45,T0[1]+32,B0[2]]],GR,.2);c.restore();/* une seule chaîne : le collier, la pierre, son dos ; toujours devant le manteau et les jambes, derrière le bras */PR.filP(c,C,GR,.27)},/* puis, par-dessus l'épaulière, jusqu'à son poing */fil:(c,D,anneau)=>{const s=p.s/U;/* les premiers maillons du dos pendent à l'anneau, devant l'épaulière */if(!F.nuC){const L=[C[0]];let l=0;for(let i=1;i<C.length&&l<4;i++){const d=Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1])/(C[i][2]||1)/(GR*1.5),k=Math.min(1,(4-l)/d);L.push([lp(C[i-1][0],C[i][0],k),lp(C[i-1][1],C[i][1],k),C[i][2]]);l+=d}PR.filP(c,L,GR,.27)}anneau();PR.filP(c,D.map(q=>[q[0],q[1],s]).reverse(),GR,.27)}});if(ent&&t<T_.pas+2)SL.accoudoir(c);if(ent&&t<arrive)SL.pointes(c,a);return R}
const chaine=c=>{if(dosL)PR.filP(c,dosL,GR,.27)};
function garde(P,pas,len){const x=but[0]+27,z=but[1]+4;return MA.monter({L:[[[but[0]-34,but[1]-6]],[[x,z],...pas.map(([a,b,d,l])=>[a,b,x+d,z,l])]],len,debout:-3,arrive:-1,q:t=>({...Q0,...P(t)})})}
function combat(F,len){const pas=(L,X,z,x0)=>{const D=()=>[[X+(L[0]-x0)/K_E,z+(L[0]-x0>0?2:0)],...L.slice(1).map(([a,b,p,h])=>[a,b,X+(p-x0)/K_E,z+(p-x0>0?2:0),(h||9)/K_E])];return D},K_E=1.18;
 const g=()=>[pas(F.av,but[0]-34,but[1]-6,AV0)(),pas(F.ar,but[0]+27,but[1]+4,AR0)()];const G={L:g(),relit(t){G.b.refait(t,()=>{G.L=g()})},len:1e9,debout:-3,arrive:-1,lourd:1,us:F.us,cut:F.cut,plante:p=>but[0]-63.5+(p.pl||0),q:t=>{const p={...Q0,...F.P(t)},vo=F.vo?F.vo(t):0;/* le dos ployé, après sa deuxième blessure */if(vo){p.bx-=3*vo;p.by+=3*vo;p.a-=.03*vo;p.ec-=.24*vo;p.ra-=.06*vo}/* penché en avant, il garde la tête droite et nous regarde : jamais le menton levé */{const k=sm(w(-p.a,.02,.2));if(p.ra>-.12)p.ra=lp(p.ra,-.12,k)}for(const [h,k] of F.chocs||[]){const d=t-h;if(d>=0&&d<.7){const e=Math.exp(-d*6)*k;p.bx+=Sn(d*46)*2.2*e;p.a+=Sn(d*31)*.035*e}}return p}};return MA.monter(G)}
function points(G,t){const p=MA.pose(G,t),e=ARM.etat(null,G,p,t,false,2),q=p.q,L=(x,y)=>[p.O[0]+x*p.s,p.O[1]+y*p.s],V=(x,y)=>{const v=p.V(x,y);return L(v[0]-p.g.x,-v[1])};const cz=V(26,13-34*(1-cl((-p.by-68)/18)));return{p:q,X:p.O[0],/* la lanterne de sa ceinture */ceint:[cz[0],cz[1]+30],tete:V(-4,-100),cou:V(0,-72),torse:V(-14,-40),dos:V(29,-74),main:L(...libre(p)),lan:L(...e.talon),mlan:L(e.h[0]-30,Math.min(e.h[1],-150)-52),fer:L(...e.fer),pointe:L(...e.tip),tip:L(...e.tip),lame:L(...e.lame)}}
const ou=t=>{const p=MA.pose(F0,t);return p.O[0]};
return{chaine,dosL:()=>dosL,neuf,T:T_,x0:X0,allure,ou,AC,TI,HA,RE,quand,get F(){return F0},arrive,len,peint,garde,combat,points}})();
const VO=EA.arrive+.7;
const NO=VO+4.5;
const cadre1=piste([[0,{z:1,X:480,Y:270}],[1.2,{}],[4.8,{z:1.62,X:839,Y:272}],[EA.T.debout-.6,{z:1.72,X:852,Y:262}],[EA.T.pas,{z:1.62,X:839,Y:252}],[EA.HA,{z:1.4,X:EA.ou(EA.HA)-66,Y:286}],[EA.RE,{z:1.44,X:EA.ou(EA.HA)-70,Y:288}],/* la chaîne l'arrête, la caméra aussi */[EA.AC+.1,{z:1.36,X:EA.ou(EA.AC)-40,Y:292}],[EA.TI,{z:1.4,X:EA.ou(EA.AC)-44,Y:294}],[EA.arrive+.6,{z:1,X:480,Y:270}],[EA.len,{}]],{z:1,X:480,Y:270});
const EPR=()=>{const h=T0_+EC.T[0],K=eclatsS.clesH.filter(k=>k[0]<1.4).map(([t,...r])=>[t+T0_,...r]);return{h,ar:[AR0,[h+2.2,h+2.5,AR0+16,8]],cles:[[0,{}],[T0_-.2,{}],...K,[h+.85,{...B0}],/* il a vu ce qu'il voulait voir : il acquiesce, puis prend sa garde */[h+1.15,{ra:-.3,a:-.05}],[h+1.35,{ra:-.32}],[h+1.75,{ra:.02,a:0}],/* en garde : la hallebarde à deux mains, la pointe vers nous */[h+2.7,{dm:1,p2:34,tw:-9,ap:0,x:-56,y:-132,an:.62,by:9,a:-.07,ra:.05,v:.7}],[h+5,{y:-131}]],
 dos(c,F,t){const u=t-T0_;if(u>0&&u<1.2)un1(()=>eclatsS.dos(c,u,{F,t,t0:T0_,g:null,court:true}))},dev(c,F,t){const u=t-T0_;if(u>0)un1(()=>eclatsS.dev(c,u,{F,t,t0:T0_,g:null,court:true,seul:1}))}}};
const versFond=(c,t,a,al)=>{const {T0,T1}=VT;c.fillStyle=`rgba(5,5,20,${.34*sm(w(t,T0,T1))})`;c.fillRect(-190,-20,1340,600);return()=>{/* l'ombre arrachée est restée au bord du puits : elle bouge */const [hx,hy]=SL.TROU,k=1-.7*sm(w(t,T0+.4,T1));for(let i=0;i<13;i++){const x=hx-150+i*25,l=(20+40*HZ(i,331))*k*(.8+.5*sm(w(t,2.4,T0)));meche(c,[0,1,2,3,4,5,6].map(j=>{const u=j/6;return[x+l*u*1.6-14+(hx-x)*sm(w(t,T0,T1))*u*.5,hy+6+4*Sn(i*2+u*5+a*1.6)-l*.3*u*u*(1+Sn(a*2+i))]}),13*k*(al==null?1:al),OB[i%3?0:1],.95)}}};
const versMil=(c,F,t,o,a,r)=>{const u=t-o,{T0,T1}=VT;monte_(c,F,t,o+T0+.3,1e9);const q=r.att;brasO(c,q[3],q[5],q[4],sm(w(u,T1-.15,T1+.9)),a);brasO(c,q[1],q[6],q[0],sm(w(u,5.9,6.7)),a);if(u>TD_)lambeaux(c,[PX+62,BY-52],u-TD_,9,277,'ivoire')};
function brasO(c,A,E,B,k,a){if(k<=0)return;const f=v=>{const g=v*2,m=(p,q,u)=>mil(p,q,u);return v<.36?m(A,E,g):v>.64?m(E,B,g-1):bz([m(A,E,.72),E,E,m(E,B,.28)],(v-.36)/.28)};bande(c,f,0,k,23,[OB[0],OB[0],OB[1]],.95,22);for(let j=0;j<3;j++)bande(c,v=>{const p=f(v);return[p[0]+5*Sn(v*11+j*2+a*2),p[1]+5*Cs(v*9+j*2)]},.05,k*(.95-.1*j),3,OB.slice(2),.8,14);for(let i=0;i<5;i++){const u=(a*.6+HZ(i,341))%1,p=f(k*HZ(i,342));meche(c,[0,1,2,3,4].map(j=>[p[0]+6*Sn(j+i+a*3),p[1]-j*7-20*u]),6*(1-u),OB[0],k*Sn(PI*u))}}
const rendsP=()=>{OM.rendsC();for(const e of [FA,FB,OG&&OG.s,OG])if(e)LB.mem.zero(e);FA=FB=OG=null};
SL.cloche=CL7.cloche;
const APPELS=()=>[EA.combat,EA.peint,EA.neuf,EA.arrive,EA.len,EA.AC,EA.TI,EA.T,MA_.etat,MA_.bouclier,SL.init,SL.rends,SL.cam,SL.decor,SL.avant,PR.init,ARM.init,IMP_.dos,IMP_.dev,IMP_.cam,IMP_.vent,IMP_.secousse,IMP_.sons];
Object.assign(P_,{SORTS,SL,VIF,MA,EA,IMP_,EF,US,PR,ARM,corps,premier,choc,poudre,lache,piste,w,sm,B0,AV0,AR0,GY,HX,PX,GARDE,RD,BLC,CLB,H0,SAUT,EC,CL_,sol,rage,RET,HACHE,acheve,regle,pareC,MA_,frontM,BUTE,cadre1,VO,NO,dire,EPR,VT,VP,versFond,versMil,CL7,rendsP,APPELS});}
return P_})();
