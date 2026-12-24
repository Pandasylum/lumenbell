/* ===== Contres de rage et d'ultime du Colosse (C1, phase III) : sa propre masse, puis la cloche et le Veilleur géant (planche seule ; rien dans le jeu avant validation) =====
   u = secondes depuis le départ du contre ; la cloche sonne à .55, le coup tombe à 1, comme aujourd'hui. */
const CFK=window.CFK={on:false};
{const Z=LB.grands,{TAU,cl,sm,eo,w,lp,HZ,sec,lisse,bouffee,brume,braises,corps,nuit,coup}=Z,FX=LB.fx,RING=.55;
const NEIG=['#c4ccef','#eceffd','#ffffff'],PIERRE=['#4a4478','#8d86b8','#e8e2f6'];
const poly=(c,P,col)=>{c.fillStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};

/* ---------- la rage : la cloche lui arrache sa masse du dos ; elle monte, et lui retombe dessus, deux fois ---------- */
const TM={part:.62,coups:[1,1.46],fin:4.6};
CFK.masse={
 nuit(c,u){nuit(c,.4*sm(w(u,.5,.92))*(1-sm(w(u,1.5,2.6))))},
 /* où elle est : null quand elle est rangée dans son dos ; en vol, entre son dos et l'épaule qu'elle va frapper */
 ou(u){const k=COL3.k;if(!k||u<TM.part||u>=TM.coups[1])return null;const e=k.enclume,dos=[e[0]-19*C3,e[1]-68*C3],ep=[e[0]-38,e[1]-66];
  if(u<1){const q=w(u,TM.part,1),h=120*4*q*(1-q)*(1-.25*q);return{x:lp(dos[0],ep[0],sm(q))+34*Math.sin(Math.PI*q),y:lp(dos[1],ep[1],q*q*q)-h,a:lp(-1.08,1.5+TAU,Math.pow(q,.8)),k:1+.42*Math.sin(Math.PI*q),q}}
  const q=w(u,...TM.coups);if(q<.07)return{x:ep[0],y:ep[1]+10,a:1.5,k:1,q};const v=(q-.07)/.93;return{x:lp(ep[0],dos[0],v)+58*Math.sin(Math.PI*v),y:lp(ep[1]+10,dos[1],v*v)-120*4*v*(1-v),a:lp(1.5,-1.08+TAU,Math.pow(v,.9)),k:1+.12*Math.sin(Math.PI*v),q}},
 dessin(c,m,al){c.save();c.globalAlpha*=al;c.translate(m.x,m.y);c.rotate(m.a);c.scale(C3*m.k,C3*m.k);COLOSSE.marteauSeul(c);c.restore()},
 /* son ombre grandit sur lui et sur les dalles pendant qu'on ne la voit plus */
 ombre(c,u,x){const k=sm(w(u,.7,.99));if(k<=0||u>1.04)return;c.save();c.fillStyle='rgba(8,6,28,'+.62*k+')';c.beginPath();c.ellipse(x+46,DECK+2,lp(40,150,k),lp(5,17,k),0,0,TAU);c.fill();c.restore()},
 poussiere(c,u,x,av){if(u<1||u>4)return;brume(c,[x-520,-120,x+470,DECK+120],g=>{TM.coups.forEach((h,n)=>{const F=[1,1.3][n],N=av?16:26;for(let i=0;i<N;i++){const q=(u-h-.04*HZ(i,n))/(1.1+1.2*HZ(i,n+3));if(q<=0||q>=1)continue;const sd=i%2?1:-1,d=(40+300*HZ(i,n+5))*F*eo(q*1.4),y=DECK+(av?14:-4)-(18+74*HZ(i,n+7))*eo(q)*F*(av?.45:1),R=(24+34*HZ(i,n+6))*F*(.5+eo(q));g.globalAlpha=(av?.6:.85)*Math.min(1,q*16)*(1-sm(w(q,.3,1)));g.drawImage(bouffee(PIERRE,i%4),x+sd*d-R*1.4,y-R*.8,2.8*R,1.6*R)}});g.globalAlpha=1})},
 blocs(c,u,x,av){for(let i=0;i<16;i++){if((i%2===0)!==!!av)continue;const q=u-1-.02*HZ(i,1);if(q<0||q>1.9)continue;const s=i%4<2?-1:1,vx=s*(60+300*HZ(i,2)),vy=-(420+420*HZ(i,3)),r=9+17*HZ(i,4),sol=DECK+6-r*.3;let y=DECK+vy*q+620*q*q,X=x+s*40+vx*q,ro=q*(4+7*HZ(i,5))*s;const T=-vy/620;if(q>T){y=sol;X=x+s*40+vx*(T+.15*eo((q-T)*3));ro=T*(4+7*HZ(i,5))*s}if(X>1120||X<-140)continue;c.save();c.globalAlpha*=1-w(q,1.55,1.9);CFK.dg.pierre2(c,X,Math.min(sol,y)-r*.2,r/11,ro,i);c.restore()}},
 derriere(c,u,t,x){if(u>5)return;this.nuit(c,u);this.poussiere(c,u,x,0);this.blocs(c,u,x,0);this.ombre(c,u,x)},
 devant(c,u,t,x,L,tete){if(u<1.1)Z.charge(c,L,u,.5);k3ondesCloche(c,u-RING,tete,1.35);const k=COL3.k,e=k.enclume;
  /* l'onde la décroche : les attaches sautent */{const d=u-TM.part;if(d>0&&d<.8){const X=e[0]-19*C3,Y=e[1]-60*C3;coup(c,[X,Y],d,.7,-1.4,11);k3shards(c,X,Y,d,14,['#2c1534','#6a3050','#cfd8ff'],300,17,DECK+5)}}
  /* la traînée, puis elle : quelques images fondues le long de sa course */const m=this.ou(u);if(m){for(let i=4;i>0;i--){const b=this.ou(u-i*.013);if(b&&u-i*.013<TM.coups[0]===u<TM.coups[0])this.dessin(c,b,.13*(5-i)/2)}this.dessin(c,m,1)}
  TM.coups.forEach((h,n)=>{const d=u-h,p=n?[e[0]-30,e[1]-34]:[e[0]-36,e[1]-8];if(d<0||d>1.6)return;const F=[1.35,1.7][n];if(d<.6)coup(c,p,d,F,-1.57,n+21);k3shards(c,p[0],p[1],d,[30,22][n],['#2a2348','#4c4670','#6a3050','#cfd8ff'],[430,400][n],n*13+5,DECK+5);braises(c,p[0],p[1],d,[46,40][n],[430,460][n],n*9+3,-1.57,2.6,1.1,'#fff0c2')});
  /* l'onde du choc court sur les dalles */TM.coups.forEach((h,n)=>{const q=(u-h)/.55;if(q<=0||q>=1)return;for(const[z,col]of[[1,'#8d86b8'],[.5,'#f4eeff']]){c.save();c.globalAlpha*=(1-q)*(1-q);c.strokeStyle=col;c.lineWidth=13*z*(1-q)+1;c.beginPath();c.ellipse(x,DECK+6,80+430*eo(q),(80+430*eo(q))*.1,0,0,TAU);c.stroke();c.restore()}});
  this.blocs(c,u,x,1);this.poussiere(c,u,x,1)},
 cam(c,u){const e=cl(sec(u,TM.coups,1)),k=sm(w(u,.72,.98))*(1-sm(w(u,1.8,2.6)));if(k<=0)return;const z=1+.13*k+.05*e;c.translate(480,270);c.scale(z,z);c.translate(-Math.min(lp(480,560,k),958-480/z),-lp(270,270/z+2,k))},
 /* il pousse son cri, la masse s'arrache, il lève les yeux ; écrasé deux fois, il se relève sous le poids */
 pose(u,T){const D=K3_DOS,s=u-T,elan={...D,lean:.17,tete:.2,drop:9,plie:.5,off:[-34,-6],nn:[40,-34],jaw:7,dN:8},cri={...D,lean:-.2,tete:-.06,drop:7,sx:1.05,off:[-112,2],nn:[62,-74],jaw:17,yeux:1,dF:-16},arr={...D,lean:-.34,tete:-.2,drop:12,plie:.4,off:[-120,-30],nn:[84,-60],jaw:19,yeux:1,dN:20},voit={...D,lean:-.2,tete:-.55,drop:12,plie:.5,off:[-78,-84],nn:[30,-120],jaw:9,yeux:1},
   ecr={...D,lean:.4,tete:.72,drop:32,plie:1,sx:1.1,off:[-84,92],nn:[-24,-40],jaw:19,yeux:1,dF:-18,dN:34},reb={...ecr,lean:.26,tete:.5,drop:22,plie:.8,sx:1.02,jaw:12},ec2={...ecr,lean:.5,tete:.86,drop:36,sx:1.13,off:[-96,98],nn:[-40,-80]},pou={...D,lean:.3,tete:.5,drop:24,plie:.85,off:[-88,94],nn:[-30,-40],jaw:8,yeux:.6};
  const o=s<0?k3keys(u,[[0,D],[.17,elan],[.31,cri],[TM.part,{...cri,lean:-.25,tete:.08}],[TM.part+.1,arr],[.88,voit],[T,{...voit,drop:16}]]):k3keys(s,[[0,{...voit,drop:16}],[.045,ecr],[.17,ecr],[.36,reb],[.46,reb],[.5,ec2],[1.05,ec2],[1.6,pou],[1.85,pou],[2.6,D]]);
  o.fissure=.4+.5*sm(w(s,0,.1))*(1-sm(w(s,1.8,2.7)));o.flash=0;const e=cl(sec(u,TM.coups,1));o.dx+=Math.sin(u*74)*9*e+(s>1.05&&s<1.9?Math.sin(u*46)*2.4:0);return o},
 corps(c,fn,u){const e=cl(sec(u,TM.coups,1)),k=sm(w(u,.7,.98))*(1-sm(w(u,1.02,1.2)));corps(c,fn,{sombre:.5*k,nuit:'10,8,34',bord:[2,6,'#fff2cf',Math.max(e,.5*k)],z:[380,-60,1110,DECK+40],dedans:()=>{}})}};
/* ---------- l'ultime : trois coups de cloche dressent le Veilleur géant ; il prend la lumière de la cloche et l'abat sur lui ---------- */
const IMP=2.3,TT={coups:[1.02,1.41,1.8],sonne:[.56,.95,1.34],trait:[.04,.32],recule:[.3,.46],prend:[1.5,1.96],part:[3.15,3.95],tinte:[IMP,IMP+.42,IMP+.8]};
CFK.cloche={
 nuit(c,u){nuit(c,.36*sm(w(u,.6,1.05))*(1-sm(w(u,2.2,3.4))));const k=this.lueur(u);if(k>0){const e=cl(sec(u,TT.sonne,1)),x=BELL[0],y=BELL[1]+40,G=c.createRadialGradient(x,y,4,x,y,210);G.addColorStop(0,'rgba(255,214,130,'+(.08+.3*e)*k+')');G.addColorStop(.4,'rgba(240,156,70,'+(.1+.16*e)*k+')');G.addColorStop(1,'rgba(200,100,50,0)');c.fillStyle=G;c.fillRect(x-210,y-210,420,420)}},
 /* ---- la cloche mène tout : la lumière la réveille, elle recule, puis se lance trois fois, battant contre la lèvre ---- */
 ang(u){const d=(u-TT.sonne[0])/(TT.sonne[1]-TT.sonne[0]);if(u<TT.recule[0])return null;if(d<0)return lp(0,.8,sm(w(u,...TT.recule)))*(u<TT.recule[1]?1:Math.cos(Math.PI*Math.pow(w(u,TT.recule[1],TT.sonne[0]),1.6)))-(u>TT.recule[1]?.18*w(u,TT.recule[1],TT.sonne[0]):0);return u>9?null:-.98*Math.cos(Math.PI*d)*(d<2?1:Math.exp(-(d-2)*.17))*(1-w(u,6.5,9))},
 /* l'heure du combat : le coup du jeu tombe quand la cloche de lumière touche le Colosse */
 IMP,combat:v=>v<IMP?v/IMP:v-IMP+1,
 lueur:u=>sm(w(u,TT.trait[1]-.04,TT.trait[1]+.1))*(1-sm(w(u,2.4,4.4))),
 /* derrière elle : la baie du beffroi s'embrase, elle s'y découpe */
 fondCloche(c,u){const k=this.lueur(u);if(k<=0)return;const e=cl(sec(u,TT.sonne,1)),x=BELL[0],y=BELL[1]+36;c.save();c.beginPath();c.moveTo(x-66,y+150);c.lineTo(x-66,y-46);c.quadraticCurveTo(x-60,y-92,x,y-108);c.quadraticCurveTo(x+60,y-92,x+66,y-46);c.lineTo(x+66,y+150);c.closePath();c.clip();const G=c.createRadialGradient(x,y,6,x,y,170);G.addColorStop(0,'rgba(255,246,206,'+(.8+.2*e)*k+')');G.addColorStop(.3,'rgba(255,196,96,'+.85*k+')');G.addColorStop(.7,'rgba(214,108,44,'+.45*k+')');G.addColorStop(1,'rgba(140,60,40,0)');c.fillStyle=G;c.fillRect(x-80,y-120,160,280);c.restore();
  const L={r:520,a:[]};for(let i=0;i<9;i++)L.a.push([-.42+i*.13,.03+.035*HZ(i,3),.6+.5*HZ(i,6)]);for(let i=0;i<5;i++)L.a.push([2.55+i*.28,.035,.4]);Z.rais(c,x,y+10,L,(.16+.45*e)*k,'255,208,120')},
 /* sur elle : le bronze prend feu, un éclat à chaque coup là où le battant touche */
 surCloche(c,u,a){const k=this.lueur(u);if(k<=0)return;const e=cl(sec(u,TT.sonne,1)),s=.74;c.save();c.translate(BELL[0],BELL[1]-18);c.scale(s,s);c.rotate(a);const A=c.globalAlpha;c.globalAlpha=A*k*(.06+.3*e);c.fillStyle='#ffd98a';c.beginPath();c.moveTo(-15,12);c.bezierCurveTo(-34,22,-32,60,-46,82);c.quadraticCurveTo(-54,94,-63,103);c.lineTo(63,103);c.quadraticCurveTo(54,94,46,82);c.bezierCurveTo(32,60,34,22,15,12);c.fill();c.globalAlpha=A*k;c.strokeStyle='#fff4c8';c.lineWidth=3;c.beginPath();c.ellipse(0,103.5,61,7.4,0,0,Math.PI);c.stroke();c.restore();
  TT.sonne.forEach((h,n)=>{const d=u-h;if(d<0||d>.5)return;const g=n%2?1:-1,q=a+g*.0,l=(g>0?-1:1),X=BELL[0]-Math.sin(q)*77+l*Math.cos(q)*44,Y=BELL[1]-18+Math.cos(q)*77+l*Math.sin(q)*44;coup(c,[X,Y],d,.62,l>0?-.1:Math.PI+.1,n+4);braises(c,X,Y,d,22,130,n*5+2,l>0?-.3:Math.PI+.3,1.6,.6)})},
 /* la caméra monte à la cloche, le premier coup la rejette au large */
 cam(c,u){const k=sm(w(u,.06,.4))*(1-eo(w(u,TT.sonne[0]+.03,TT.sonne[0]+.34))),z=1+1.05*k,e=k>0||u<1?0:0;if(k<=0)return;c.translate(lp(480,480,k),lp(270,270,k));c.scale(z,z);c.translate(-lp(480,376,k),-lp(270,196,k))},
 front(u,n,X){const h=TT.sonne[n],q=w(u,h,TT.coups[n]);return[u<h?-1:q<1?Math.pow(q,1.25):1+(u-TT.coups[n])*1.6,X-BELL[0]]},
 /* le son, en croissants d'or, ils partent de la bouche de la cloche */
 ondes(c,u,X){const B0=[BELL[0]+14,BELL[1]+40];TT.sonne.forEach((h,n)=>{const[q0,D]=this.front(u,n,X);if(q0<=0||q0>1.7)return;for(let j=0;j<4;j++){const q=q0-j*.15;if(q<=.02)continue;const r=40+D*1.05*q,l=[13,14,17][n]*(1-j*.2)*(.5+.5*Math.min(1,q)),al=(1-sm(w(q,.8,1.35)))*(1-j*.2),A=c.globalAlpha;c.globalAlpha=A*al;for(const[z,col]of[[1,'#b4631f'],[.72,'#ffc45a'],[.32,'#fff6d2']]){c.fillStyle=col;c.beginPath();const o=.92,m=18;for(let i=0;i<=m;i++){const a=.02+lp(-o,o,i/m);c.lineTo(B0[0]+Math.cos(a)*r,B0[1]+Math.sin(a)*r*.92)}for(let i=m;i>=0;i--){const b=lp(-o,o,i/m),a=.02+b,e=l*z*Math.pow(Math.cos(b/o*1.5708),.8);c.lineTo(B0[0]+Math.cos(a)*(r-e),B0[1]+Math.sin(a)*(r-e)*.92)}c.closePath();c.fill()}c.globalAlpha=A}})},
 /* la lumière du Veilleur monte à la cloche */
 trait(c,u,t,L){const k=w(u,...TT.trait);if(k<=0||u>TT.trait[1]+.05)return;const b=[BELL[0],BELL[1]+48],px=v=>lp(L[0],b[0],v)-26*Math.sin(Math.PI*v),py=v=>lp(L[1],b[1],v)-62*Math.sin(Math.PI*v),e=k*k*(1.7-.7*k);FX.ruban(c,px,py,Math.max(0,k<1?e-.6:.4+(u-TT.trait[1])*3.8),Math.min(.999,e),1.15,t,[[9,'#b4531f',1],[5.6,'#f09a38',.85],[2.6,'#fff8dc',.6]]);if(k<1){Z.tete(c,px(e),py(e),8);braises(c,px(e),py(e),(u*3)%.4,8,40,5,1.6,4,.5)}},
/* ---- le géant : la lumière du Veilleur, que chaque coup de cloche dresse un peu plus ---- */
 GE:null,K:2.9,
 geste(u){if(!this.GE){const P=[[0,24,-114,-1.62,-.06,.3,1],[1.34,24,-114,-1.62,-.06,.5,2],[1.5,40,-104,-1.05,.06,.6,2],[1.66,42,-104,-.98,.08,.5,1.6],[1.96,14,-120,-2.0,-.14,.6,1.8],[2.14,8,-118,-2.25,-.18,.4,1.4],[IMP,44,-106,-.24,.26,1.5,4.6],[IMP+.07,46,-101,-.16,.32,1.6,4.6],[3.1,45,-102,-.18,.28,.5,1.6],[9,45,-102,-.18,.28,.3,1]];this.GE=v=>{let i=0;while(i<P.length-2&&v>=P[i+1][0])i++;const A=P[i],B=P[i+1],q=w(v,A[0],B[0]),e=i===5?q*q*q:sm(q);return A.map((a,j)=>lp(a,B[j],e))}}const g=this.GE(u);return{hx:g[1],hy:g[2],sa:g[3],le:g[4],ca:g[5],ve:g[6]}},
 xg:u=>lp(170,236,sm(w(u,1.4,1.62)))-34*sm(w(u,1.72,2.1))+165*eo(w(u,2.16,IMP)),
 bout(u){const g=this.geste(u),q=Math.cos(g.sa),a=g.sa+(q>0||Math.sin(g.sa)<0?.35*q:-.1*q),l=76+18*Math.max(0,q);return[this.xg(u)+this.K*(g.hx+Math.cos(a)*l),DECK+this.K*(g.hy+Math.sin(a)*l)]},
 forme:u=>.4*eo(w(u,.56,.9))+.34*eo(w(u,.95,1.25))+.26*eo(w(u,1.34,1.55)),
 geant(c,u){const f=this.forme(u),z=w(u,...TT.part);if(f<=0||z>=1)return;const x=this.xg(u),D=LB.dpr||1,B=[-160,H+160];
  {const k=f*(1-z),G=c.createRadialGradient(0,0,4,0,0,220);G.addColorStop(0,'rgba(255,214,120,'+.6*k+')');G.addColorStop(1,'rgba(255,170,70,0)');c.save();c.translate(x+10,DECK+6);c.scale(1,.16);c.fillStyle=G;c.fillRect(-230,-230,460,460);c.restore()}
  if(!this.T1)[this.T1,this.T2]=[0,1].map(()=>{const e=document.createElement('canvas');e.width=W*D;e.height=B[1]*D;return e});
  const t=this.T1.getContext('2d'),m=this.T2.getContext('2d'),g=this.geste(u);t.setTransform(D,0,0,D,0,160*D);t.globalCompositeOperation='source-over';t.clearRect(0,-160,W,B[1]);
  t.save();t.translate(x,DECK);t.scale(this.K,this.K);LB.drawWatcher(t,0,0,'idle',u,{sy:1,glow:0,lit:true,breath:false,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:0,vent:g.ve}});t.restore();
  m.setTransform(1,0,0,1,0,0);m.clearRect(0,0,this.T2.width,this.T2.height);m.drawImage(this.T1,0,0);
  let G;const plein=(op,col)=>{t.globalCompositeOperation=op;t.fillStyle=col;t.fillRect(0,-160,W,B[1])};plein('color','#ffb52e');plein('screen','#a8641a');
  G=t.createLinearGradient(0,30,0,DECK);G.addColorStop(0,'rgba(255,240,190,.42)');G.addColorStop(.45,'rgba(255,206,110,.2)');G.addColorStop(1,'rgba(240,140,40,.3)');plein('source-over',G);
  t.globalCompositeOperation='destination-in';t.drawImage(this.T2,0,-160,W,B[1]);
  const top=lp(DECK+30,-210,f);G=t.createLinearGradient(0,top-60,0,top+20);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'#000');plein('destination-in',G);G=t.createLinearGradient(0,DECK-70,0,DECK+6);G.addColorStop(0,'#000');G.addColorStop(1,'rgba(0,0,0,.25)');plein('destination-in',G);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.16*(1-z);for(const[p,q]of[[-5,0],[5,0],[0,-5],[0,5]])c.drawImage(this.T1,p,q-160,W,B[1]);c.restore();c.save();c.globalAlpha=.94*(1-sm(z));c.drawImage(this.T1,0,-160,W,B[1]);c.restore();
  this.poudre(c,u,x)},
 poudre(c,u,x){for(let i=0;i<84;i++){const n=i%3,t0=i<42?TT.sonne[n]+.3*HZ(i,1):TT.part[0]+.75*HZ(i,1),v=u-t0;if(v<0||v>1)continue;const X=x+(HZ(i,2)-.45)*220+Math.sin(v*6+i)*8,Z=(i<42?DECK-90*n:DECK-350*(1-HZ(i,3)))-(120+190*HZ(i,4))*v,q=(2+3.6*HZ(i,5))*(1-v);c.fillStyle=i%3?'#ffcf6e':'#fff6d6';c.beginPath();c.moveTo(X,Z-q*1.7);c.lineTo(X+q*.8,Z);c.lineTo(X,Z+q*1.7);c.lineTo(X-q*.8,Z);c.fill()}},
 /* ---- la cloche de lumière : elle sort du bronze, grandit au bout du bâton, et tombe sur lui ---- */
 grande(u){const a=TT.prend[0];if(u<a||u>=TT.part[1])return null;const k=sm(w(u,...TT.prend)),B=[BELL[0],BELL[1]-18],P=this.bout(u),v=u-IMP;let x=lp(B[0],P[0],k),y=lp(B[1],P[1],k)-90*Math.sin(Math.PI*k),s=lp(.74,1.7,sm(w(u,a+.1,2.1)))+.85*w(u,2.14,IMP);
  const sw=u<2.12?.5*Math.sin((u-a)*7)*w(u,a,a+.2)*(1-w(u,2,2.12)):u<IMP?.42*Math.sin(Math.PI*w(u,2.12,IMP)):0;let r=sw;if(v>=0){r=0;TT.tinte.forEach((h,i)=>{const d=u-h;if(d>=0)r+=(i%2?-1:1)*.1*Math.exp(-d*5)*Math.cos(d*26)})}
  return{x,y,s:s*(v>=0?1+.05*Math.exp(-v*9)*Math.cos(v*40):1),r,al:sm(w(u,a,a+.14))*(1-sm(w(u,...TT.part))),v}},
 profil(c,e){c.beginPath();c.moveTo(-15-e,10-e);c.bezierCurveTo(-36-e,20,-33-e,60,-47-e,82);c.quadraticCurveTo(-54-e,94,-64-e,104);c.quadraticCurveTo(0,118+e,64+e,104);c.quadraticCurveTo(54+e,94,47+e,82);c.bezierCurveTo(33+e,60,36+e,20,15+e,10-e);c.quadraticCurveTo(0,4-e,-15-e,10-e);c.closePath()},
 dessinCloche(c,b,u){c.save();c.translate(b.x,b.y);c.rotate(b.r);c.scale(b.s,b.s);const A=c.globalAlpha*b.al,e=Math.max(...TT.tinte.map(h=>u>=h?Math.exp(-(u-h)*7):0));
  c.save();c.globalAlpha=A*(.2+.24*e);c.fillStyle='#ffc766';this.profil(c,8);c.fill();this.profil(c,3.5);c.fill();c.restore();
  /* anse */c.globalAlpha=A;c.lineWidth=7;c.strokeStyle='#c47a1e';c.beginPath();c.ellipse(0,2,11,11,0,Math.PI,TAU);c.stroke();c.lineWidth=3;c.strokeStyle='#ffe9a8';c.beginPath();c.ellipse(-.6,1,11,11,0,Math.PI,TAU);c.stroke();
  c.globalAlpha=A*(b.v>=0?lp(.9,.66,w(b.v,.05,.3)):.92);const G=c.createLinearGradient(-60,0,60,0);G.addColorStop(0,'#d98420');G.addColorStop(.26,'#ffd36a');G.addColorStop(.4,'#fff2c0');G.addColorStop(.56,'#ffc850');G.addColorStop(1,'#b9641a');c.fillStyle=G;this.profil(c,0);c.fill();c.globalAlpha=A;
  c.save();this.profil(c,0);c.clip();for(const[y,l,col]of[[24,3,'#b4631f'],[27,1.4,'#fff2c0'],[70,2.4,'#b4631f'],[73,1.2,'#fff2c0'],[86,4,'#c47a1e'],[90,1.6,'#fff6d6']]){c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.moveTo(-70,y-6);c.quadraticCurveTo(0,y+9,70,y-6);c.stroke()}
  /* sa lanterne, gravée dans le bronze */c.strokeStyle='#b4631f';c.lineWidth=2.2;c.lineJoin='round';c.beginPath();c.moveTo(-8,40);c.lineTo(8,40);c.lineTo(6,58);c.lineTo(-6,58);c.closePath();c.moveTo(-10,40);c.lineTo(0,33);c.lineTo(10,40);c.stroke();c.fillStyle='#fffbe6';c.beginPath();c.ellipse(0,50,2.4,4.6,0,0,TAU);c.fill();
  if(e>.02){c.globalAlpha=A*.7*e;c.fillStyle='#fffbe6';c.fillRect(-80,-20,160,150)}c.restore();
  c.strokeStyle='#fff6d6';c.lineWidth=2;c.globalAlpha=A;c.beginPath();c.moveTo(-64,104);c.quadraticCurveTo(0,118,64,104);c.stroke();c.lineWidth=1.4;c.beginPath();c.moveTo(-15,10);c.bezierCurveTo(-36,20,-33,60,-47,82);c.quadraticCurveTo(-54,94,-64,104);c.stroke();c.restore()},
 /* elle tombe : sa traînée ; elle touche : tout part du sol */
 frappe(c,u){const b=this.grande(u);if(!b)return;if(u>2.12&&u<IMP+.12){const N=30,d=Math.max(2.12,u-.11),e=Math.min(u,IMP);if(e>d)for(const[col,l]of[['rgba(226,131,42,.5)',116],['rgba(255,207,110,.6)',74],['rgba(255,251,230,.75)',30]]){const P=[],Q=[];for(let i=0;i<=N;i++){const q=i/N,g=this.grande(lp(d,e,q)),g2=this.grande(lp(d,e,q)+.003),D=[g2.x-g.x,g2.y-g.y],n=Math.hypot(D[0],D[1])||1,h=l*q*(1-w(u,IMP,IMP+.12)),o=50*g.s;P.push([g.x-D[1]/n*h,g.y+o+D[0]/n*h]);Q.unshift([g.x+D[1]/n*h,g.y+o-D[0]/n*h])}c.fillStyle=col;c.beginPath();P.concat(Q).forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.fill()}}
  this.dessinCloche(c,b,u);const v=u-IMP;if(v<0)return;const X=b.x,Y=DECK+4;
  TT.tinte.forEach((h,n)=>{const q=(u-h)/.7;if(q<=0||q>=1)return;for(const[z,col]of[[1,'#c47a1e'],[.6,'#ffcf6e'],[.25,'#fffbe6']]){c.save();c.globalAlpha*=(1-q)*(1-q);c.strokeStyle=col;c.lineWidth=(n?12:22)*z*(1-q)+.6;c.beginPath();c.ellipse(X,Y,130+(n?380:560)*eo(q),(130+(n?380:560)*eo(q))*.12,0,0,TAU);c.stroke();c.beginPath();c.ellipse(X,b.y+90,120+(n?300:440)*eo(q),130+(n?300:440)*eo(q),0,Math.PI*1.02,Math.PI*1.98);c.stroke();c.restore()}});
  if(v<.6)for(const s of[-1,1])coup(c,[X+s*152,Y-8],v,1.25,s>0?-.5:Math.PI+.5,s+40);k3shards(c,X,Y,v,40,['#2a2348','#4c4670','#8d86b8','#ffe0a0'],520,77,DECK+5);for(const s of[-1,1])braises(c,X+s*150,Y-6,v,30,420,s+60,s>0?-.6:Math.PI+.6,1.5,1.2,'#ffe9b0')},
 derriere(c,u,t,X,Y){this.nuit(c,u);CFK.dg.eboulis(c,u-IMP+1.62);this.jour(c,u,X,Y);if(u<IMP)this.geant(c,u)},
 jour(c,u,X,Y){const e=cl(sec(u,[IMP],1));if(e<.02)return;const G=c.createRadialGradient(X,Y,20,X,Y,430);G.addColorStop(0,'rgba(255,240,200,'+.7*e+')');G.addColorStop(.4,'rgba(240,180,96,'+.28*e+')');G.addColorStop(1,'rgba(160,100,90,0)');c.fillStyle=G;c.fillRect(-150,-60,1260,660)},
 /* dans la fin : lui, puis la cloche, derrière le Veilleur */
 liens(c,u){if(u>=IMP){this.geant(c,u);this.frappe(c,u)}},
 devant(c,u,t,X,Y,L,tete,co,K){if(u<1.1)Z.charge(c,L,u,.14);this.trait(c,u,t,L);this.ondes(c,u,X);if(u<IMP)this.frappe(c,u);
  if(u>IMP&&u<IMP+2.4)brume(c,[X-420,DECK-150,X+420,DECK+120],g=>{for(let i=0;i<26;i++){const q=(u-IMP-.05*HZ(i,1))/(1+1.1*HZ(i,3));if(q<=0||q>=1)continue;const s=i%2?1:-1,R=(26+34*HZ(i,6))*(.5+eo(q)),x=X+s*(50+250*HZ(i,5))*eo(q*1.4);g.globalAlpha=.7*Math.min(1,q*14)*(1-sm(w(q,.3,1)));g.drawImage(bouffee(NEIG,i%4),x-R*1.4,DECK+10-56*HZ(i,7)*eo(q)-R*.8,2.8*R,1.6*R)}g.globalAlpha=1})},
 /* chaque coup de cloche le fait reculer ; il lève les yeux, il se couvre, trop tard */
 pose(){const u=CFK.uu,D=K3_DOS,h={...D,lean:-.08,tete:-.16,drop:4,off:[-20,8],nn:[16,-8],jaw:6,yeux:1},rec={...D,lean:-.2,tete:-.24,drop:6,off:[-104,-30],nn:[52,-60],jaw:14,yeux:1,dF:-12},rep={...D,lean:.02,tete:0,drop:8,plie:.2,off:[-50,-10],nn:[20,-20],jaw:8,yeux:1},voit={...D,lean:-.2,tete:-.55,drop:12,plie:.5,off:[-78,-84],nn:[30,-120],jaw:12,yeux:1},cou={...voit,lean:-.1,tete:-.4,drop:20,plie:.8,off:[-70,-120],nn:[-10,-130],jaw:17},S=TT.coups;
  const o={...k3keys(Math.min(u,IMP),[[0,D],[.3,h],[S[0]-.03,h],[S[0]+.08,rec],[S[1]-.03,rep],[S[1]+.08,{...rec,lean:-.26}],[S[2]-.05,{...rep,tete:-.3}],[S[2]+.1,voit],[2.1,voit],[2.2,cou],[IMP,{...cou,drop:26}]])};o.fissure=.4;return o},
 corps(c,fn_){const u=CFK.uu,sx=this.secousse(u),fn=x=>{x.save();x.translate(sx,0);fn_(x);x.restore()},e=cl(sec(u,[IMP],1)),k=sm(w(u,.6,1))*(1-sm(w(u,3.2,4)));corps(c,fn,{sombre:.36*k*(1-.6*w(u,IMP,IMP+.1)),nuit:'12,8,34',bord:[-6,3,'#ffdf9a',Math.max(.8*k*this.forme(u),e)],z:[380,-40,1110,DECK+40],dedans:()=>{}})},
 /* dans la fin : la cloche le plie à genoux d'un coup (sa pose à genoux, avancée), chaque tintement le secoue */
 fin(p,g,k){for(const f in g){const a=p[f],b=g[f];if(f==='t')continue;if(typeof b==='number'&&typeof a==='number')p[f]=lp(a,b,k);else if(Array.isArray(b)&&Array.isArray(a)&&typeof b[0]==='number')p[f]=b.map((x,i)=>lp(a[i],x,k))}},
 secousse(u){let x=0;TT.tinte.forEach((h,i)=>{const d=u-h;if(d>=0&&d<1)x+=Math.sin(d*62)*(i?9:13)*Math.exp(-d*6)});return x}};
CFK.corps=(fn,x)=>{const o=ctx;x.corps(o,g=>{ctx=g;try{fn()}finally{ctx=o}},x.u)};
}
