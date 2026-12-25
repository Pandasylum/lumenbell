/* ===== Colosse, phase I : les deux nouveaux contres. u : secondes depuis le départ du contre ; tout se redessine d'après u ===== */
const CD=(()=>{const G_=LB.grands,{cl,sm,eo,lp,w,HZ}=G_,TAU=Math.PI*2,CX=BX-44,Y=DECK;const O={on:false,k:'',u:0,coupe:0};
const TON=['#241430','#4a3050','#6d4a62','#8d6472','#b98c88'];
const poly=(c,P,col)=>{c.fillStyle=col;c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.fill()};
const trait=(c,P,l,col)=>{c.strokeStyle=col;c.lineWidth=l;c.lineCap=c.lineJoin='round';c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.stroke()};
/* un bloc taillé, vu de trois quarts : face, chant éclairé par la lune, dessous sombre */
function bloc(c,x,y,l,h,r,sd,or){c.save();c.translate(x,y);c.rotate(r);const a=l/2,b=h/2,j=i=>(HZ(sd,i)-.5)*3.4,p=Math.min(11,l*.24),F=[[-a+j(1),-b+j(2)],[a-p+j(3),-b+j(4)],[a-p+j(5),b+j(6)],[-a+j(7),b+j(8)]];
 poly(c,[F[1],[F[1][0]+p,F[1][1]+5],[F[2][0]+p,F[2][1]-4],F[2]],TON[1]);poly(c,F,sd%3?TON[2]:'#7b5468');
 poly(c,[F[3],F[2],[F[2][0],F[2][1]-h*.26],[F[3][0]+l*.3,F[3][1]-h*.16]],'rgba(36,20,48,.4)');
 poly(c,[F[0],F[1],[F[1][0]-2,F[1][1]+3.4],[F[0][0]+3.4,F[0][1]+3.6],[F[3][0]+3,F[3][1]-2],F[3]],TON[4]);
 if(l>44&&sd%2){const m=j(12)*3-a*.1;trait(c,[[m,-b+4],[m+1,b-1]],1.8,TON[0]);trait(c,[[m+2.2,-b+5],[m+3,b-2]],1,'rgba(214,176,170,.5)')}
 if(HZ(sd,13)>.62)trait(c,[[a*.2+j(9),-b+5],[a*.34+j(10),-b*.1],[a*.16+j(11),b*.4]],1.2,TON[0]);
 if(or>.02){c.globalAlpha=Math.min(1,or);trait(c,[F[3],F[2]],4.6,'#e2832a');trait(c,[F[3],F[2]],2,'#fff1c0');c.globalAlpha=1}c.restore()}
const gravat=(c,x,y,s,sd)=>{c.fillStyle='rgba(14,6,24,.5)';c.beginPath();c.ellipse(x+2*s,y+1,11*s,2.4*s,0,0,TAU);c.fill();bloc(c,x,y-5*s,20*s,11*s,(HZ(sd,3)-.5)*.3,sd,0)};
const eclat=(c,x,y,z,r,i)=>{const C=Math.cos(r)*z,S=Math.sin(r)*z,q=.62+.3*HZ(i,71),f=TON[1+i%3];poly(c,[[x+C*1.25,y+S*1.25],[x-S*q,y+C*q],[x-C,y-S],[x+S*q*1.1,y-C*q*1.1]],f);poly(c,[[x+C*1.25,y+S*1.25],[x+S*q*1.1,y-C*q*1.1],[x-C,y-S],[x+C*.1,y+S*.1]],TON[Math.min(4,2+i%3)])};
/* poussière de pierre, mauve comme la nuit du pont */
const poudre=(c,x,y,u,k,sd)=>{if(u<0||u>1.5)return;const A=c.globalAlpha,q=u/1.5,e=eo(q*1.3);for(let i=0;i<10;i++){const a=-Math.PI*(.02+.96*HZ(i,sd)),d=(26+120*HZ(i,sd+1))*k*e,R=(20+34*HZ(i,sd+2))*k*(.45+.9*e);c.globalAlpha=A*.62*(1-sm(q))*Math.min(1,u*22);c.drawImage(G_.bouffee(['#4b3450','#87667f','#c9a6a8'],i%4),x+Math.cos(a)*d-R,y+Math.sin(a)*d*.5-R,2*R,2*R)}c.globalAlpha=A};
const P_=()=>({...BRD.outils,XL:LB.ailes.XL,XR:LB.ailes.XR});

/* ================= l'ultime : le Veilleur de lumière, entier =================
   Le Veilleur lève sa lanterne. Derrière lui sa propre lumière se dresse, aussi haute que le Colosse, et répète chacun de ses gestes : un coup de bas en haut sous le menton, un coup de haut en bas quand il retombe. */
const geant=(()=>{const TP={leve:.3,forme:[.32,.98],coups:[1.3,1.97],chute:2.03,part:[2.75,3.55],fin:3.9},K=2.75;
 const POSE=piste([[0,{lean:0,tete:0,plie:0,dx:0,dy:0,rot:0,nn:[0,0],ff:[0,0],pend:0}],[.95,{lean:-.03,tete:.12,plie:.1,dx:4,dy:0,rot:0,nn:[0,0],ff:[0,0]}],[TP.coups[0]-.01,{lean:.02,tete:.16,plie:.25,dx:10,dy:0,rot:0,pend:0,nn:[0,0],ff:[0,0]}],
  [TP.coups[0]+.07,{lean:.34,tete:.8,plie:0,dx:22,dy:-60,rot:.1,nn:[56,-92],ff:[26,-96],pend:1},'o'],[TP.coups[0]+.4,{lean:.3,tete:.66,dx:50,dy:-104,rot:.19,nn:[64,-104],ff:[30,-104],pend:1},'o'],[TP.coups[1],{lean:.2,tete:.3,dx:54,dy:-84,rot:.12,pend:1},'i'],
  [TP.chute,{lean:-.12,tete:-.2,plie:.5,dx:58,dy:0,rot:.03,nn:[30,-30],ff:[10,-20],pend:0},'i'],[TP.chute+.08,{lean:-.4,tete:-.48,plie:1.25,dx:58,dy:6,rot:0,nn:[-6,34],ff:[14,30]},'o'],[2.95,{lean:-.3,tete:-.26,plie:1,dx:54,dy:3,nn:[-10,26],ff:[16,24]}],[TP.fin,{lean:0,tete:0,plie:0,dx:0,dy:0,nn:[0,0],ff:[0,0]}]]);
 /* un seul geste pour les deux : le petit et le grand */
 const GE=piste([[0,{hx:28,hy:-94,sa:-1.5,le:0,ca:.2,ve:1,gl:.6}],[TP.leve,{hx:24,hy:-114,sa:-1.6,le:-.06,gl:1}],[.9,{hx:24,hy:-114,sa:-1.62,le:-.06,ca:.4,ve:1.8}],[1.12,{hx:2,hy:-76,sa:-3.68,le:.2,ca:.4,ve:1.4}],[1.121,{sa:-3.68+TAU}],[1.19,{hx:0,hy:-78,sa:2.5,le:.24}],[1.25,{hx:26,hy:-98,sa:1.42,le:.2,ca:1,ve:3},'i'],[TP.coups[0],{hx:44,hy:-100,sa:-.02,le:.2,ca:1.4,ve:4}],[TP.coups[0]+.05,{hx:44,hy:-104,sa:-.8,le:.12}],[1.46,{hx:34,hy:-116,sa:-1.7,le:-.08,ca:1,ve:3},'o'],[1.74,{hx:12,hy:-120,sa:-2.6,le:-.14,ca:.5,ve:1.6}],[1.86,{hx:10,hy:-120,sa:-2.7,le:-.12}],[TP.coups[1],{hx:44,hy:-96,sa:-.12,le:.3,ca:1.5,ve:4.4},'i'],[TP.chute+.03,{hx:46,hy:-78,sa:.34,le:.36}],[2.5,{hx:44,hy:-78,sa:.26,le:.28,ca:.4,ve:1.4}],[2.95,{hx:28,hy:-94,sa:-1.5,le:0,ca:.3,ve:1,gl:.7}],[3.4,{hx:40,hy:-76,sa:-1.45,ca:0,ve:.6,gl:.6}],[9,{gl:.6}]]);
 const XG=u=>lp(150,lp(320,300,w(u,2.3,2.9)),eo(w(u,1.16,1.34)))+22*sm(w(u,1.86,2))-0;
 let toile=null,masque=null;
 const pose=(c,x,y,k,u,gl)=>{const g=GE(u);c.save();c.translate(x,y);c.scale(k,k);const r=LB.drawWatcher(c,0,0,'idle',u,{sy:1,glow:gl?0:g.gl,lit:true,breath:false,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:0,vent:g.ve}});c.restore();return r};
 /* où passe sa lanterne à l'instant u */
 const lant=u=>{const g=GE(u),q=Math.cos(g.sa),a=g.sa+(q>0||Math.sin(g.sa)<0?.35*q:-.1*q),l=[76+18*Math.max(0,q)];return[XG(u)+K*(g.hx+Math.cos(a)*l[0]),Y+K*(g.hy+Math.sin(a)*l[0])]};
 function heros(c,u){if(u>=2.95)return 0;c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(PX,Y+2,34,5,0,0,TAU);c.fill();pose(c,PX,Y,1,u);return 1}
 function grand(c,u){const[a,b]=TP.forme,f=w(u,a,b),z=w(u,TP.part[0],TP.part[1]);if(f<=0||z>=1)return;const x=XG(u),D=dpr;
  /* la lumière au sol, d'où il sort */{const k=sm(f)*(1-z),g=c.createRadialGradient(0,0,4,0,0,210);g.addColorStop(0,'rgba(255,214,120,'+.6*k+')');g.addColorStop(1,'rgba(255,170,70,0)');c.save();c.translate(x+10,Y+6);c.scale(1,.16);c.fillStyle=g;c.fillRect(-220,-220,440,440);c.restore()}
  if(!toile){toile=document.createElement('canvas');toile.width=W*D;toile.height=(H+160)*D;masque=document.createElement('canvas');masque.width=toile.width;masque.height=toile.height}
  const t=toile.getContext('2d');t.setTransform(D,0,0,D,0,160*D);t.globalCompositeOperation='source-over';t.clearRect(0,-160,W,H+160);pose(t,x,Y,K,u,1);
  /* une seule matière : la lumière, claire en haut, ses traits gardés */
  /* ses traits restent, sa couleur devient de l'or */const m=masque.getContext('2d');m.setTransform(1,0,0,1,0,0);m.clearRect(0,0,masque.width,masque.height);m.drawImage(toile,0,0);
  let g;const plein=(op,col)=>{t.globalCompositeOperation=op;t.fillStyle=col;t.fillRect(0,-160,W,H+160)};plein('color','#ffb52e');plein('screen','#a8641a');
  g=t.createLinearGradient(0,30,0,Y);g.addColorStop(0,'rgba(255,240,190,.42)');g.addColorStop(.45,'rgba(255,206,110,.2)');g.addColorStop(1,'rgba(240,140,40,.3)');plein('source-over',g);
  t.globalCompositeOperation='destination-in';t.drawImage(masque,0,-160,W,H+160);
  /* il monte du sol, puis s'efface par le haut */
  t.globalCompositeOperation='destination-in';const top=lp(Y+40,-200,eo(f));g=t.createLinearGradient(0,top-70,0,top+10);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');t.fillStyle=g;t.fillRect(0,-160,W,H+160);
  g=t.createLinearGradient(0,Y-70,0,Y+6);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,.25)');t.fillStyle=g;t.fillRect(0,-160,W,H+160);
  /* halo doux, puis le corps */c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.16*(1-z);for(const[p,q]of[[-5,0],[5,0],[0,-5],[0,5]])c.drawImage(toile,p,q-160,W,H+160);c.restore();c.save();c.globalAlpha=.94*(1-sm(z));c.drawImage(toile,0,-160,W,H+160);c.restore();
  /* sa lanterne éclaire */{const L=lant(u),k=f*(1-z),g=c.createRadialGradient(L[0],L[1],6,L[0],L[1],150);g.addColorStop(0,'rgba(255,244,200,'+.75*k+')');g.addColorStop(.35,'rgba(255,196,96,'+.28*k+')');g.addColorStop(1,'rgba(255,170,70,0)');c.fillStyle=g;c.fillRect(L[0]-150,L[1]-150,300,300)}
  /* poussière de lumière : elle monte quand il se forme, et quand il s'en va */
  for(let i=0;i<76;i++){const t0=i<26?a+.7*HZ(i,1):TP.part[0]+.75*HZ(i,1),v=u-t0;if(v<0||v>1)continue;const X=x+(HZ(i,2)-.45)*190+Math.sin(v*6+i)*8,Z=(i<26?Y:Y-330*(1-HZ(i,3)))-(120+190*HZ(i,4))*v,q=(2+3.4*HZ(i,5))*(1-v);c.fillStyle=i%3?'#ffcf6e':'#fff6d6';c.beginPath();c.moveTo(X,Z-q*1.7);c.lineTo(X+q*.8,Z);c.lineTo(X,Z+q*1.7);c.lineTo(X-q*.8,Z);c.fill()}}
 /* la traînée de la lanterne pendant les deux coups */
 /* bout de la lanterne et milieu du bâton : la traînée se fond vers la main */
 const lame=u=>{const g=GE(u),q=Math.cos(g.sa),a=g.sa+(q>0||Math.sin(g.sa)<0?.35*q:-.1*q),l=76+18*Math.max(0,q),p=r=>[XG(u)+K*(g.hx+Math.cos(a)*r),Y+K*(g.hy+Math.sin(a)*r)];return[p(l+9),p(l-30)]};
 function sillage(c,u){ESP.sillage(c,u,null,1.17,1.4,lame,.3);ESP.sillage(c,u,null,1.84,TP.chute+.02,lame,.3);
  /* en remontant, elle racle le dallage */const v=u-1.24;if(v>0&&v<.7){G_.braises(c,XG(1.24)+30,Y+4,v,16,300,91,-.7,.8,1.2);for(let i=0;i<8;i++){const X=XG(1.24)+20+(120+220*HZ(i,3))*v,Z=Y-(120+230*HZ(i,4))*v+620*v*v;if(Z<Y+6)eclat(c,X,Z,3+4*HZ(i,5),v*9+i,i)}}}
 /* le tablier après sa chute : dalles enfoncées, joints ouverts */
 function creux(c,u){const v=u-TP.chute;if(v<0)return;const P=P_(),img=MARQUES.pont(),X=CX+58,e=eo(v/.1);c.save();c.beginPath();c.rect(P.XL,P.FY+3,P.XR-P.XL,P.NY-P.FY-3);c.clip();let i=0;P.dalles((q,m,y)=>{i++;const d=Math.hypot((m-X)/185,(y-412)/34)+.3*(HZ(i,2)-.5);if(d>1)return;const k=(1-d)*e,ro=(HZ(i,4)-.5)*.26*k,dy=(HZ(i,5)-.35)*9*k,z=1-.13*k;poly(c,[[q[0][0]-1,q[0][1]-1],[q[1][0]+1,q[1][1]-1],[q[2][0]+2,q[2][1]+1],[q[3][0]-2,q[3][1]+1]],'#150a1c');const rt=p=>{const a=(p[0]-m)*z,b=(p[1]-y)*z;return[m+a-b*ro*2,y+b+a*ro+dy]},Q=q.map(rt);poly(c,[Q[3],Q[2],[Q[2][0],Q[2][1]+3+3*k],[Q[3][0],Q[3][1]+3+3*k]],'#2a1833');
   c.save();c.beginPath();Q.forEach((p,j)=>c[j?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.clip();c.translate(m,y+dy);c.rotate(ro);c.scale(z,z);c.translate(-m,-y);c.drawImage(img,0,0,W,H);c.restore();
   if(HZ(i,3)>.4)trait(c,[rt([lp(q[0][0],q[1][0],.3+.4*HZ(i,6)),q[0][1]]),rt([m+8*(HZ(i,7)-.5),y+2]),rt([lp(q[3][0],q[2][0],.25+.5*HZ(i,8)),q[2][1]])],1.6*Math.min(1,k*3),'#150a1c');trait(c,[Q[0],Q[1]],1,'rgba(255,226,198,.4)')});c.restore();
  const g=w(v,.5,1.2);if(g>0)[[498,381,.7],[534,384,.9],[588,379,.6],[848,386,.9],[884,390,.8]].forEach(([x,y,s],j)=>gravat(c,x,y,s*g,j))}
 /* l'heure de la scène du jeu (PONT) : il reste suspendu boule levée ; le premier coup le cueille, le second le met à genoux, puis tout reprend */
 const TPS=[[0,0],[.5,.5],[TP.coups[0],.53],[TP.coups[0]+.001,FP.coup-.005],[TP.coups[0]+.12,FP.coup+.1],[TP.coups[1],1.1],[TP.chute,FP.genou-.02],[TP.chute+.18,FP.genou+.13],[3,2.12]],DT=3-2.12;
 const temps=u=>{if(u>=3)return u-DT;let i=0;while(u>=TPS[i+1][0])i++;const A=TPS[i],B=TPS[i+1];return lp(A[1],B[1],w(u,A[0],B[0]))};
 /* il quitte le sol, tourne un peu, retombe ; ses jambes pendent. q : la pose de PONT, k : l'échelle du Colosse */
 const vol=(c,u,q,k)=>{const p=POSE(u);if(u>=TP.fin||u<.95)return;const z=u<TP.chute?1:1-sm(w(u,TP.chute,TP.chute+.12)),dx=u<TP.chute?p.dx-10:48*z;c.translate(dx/k,p.dy*.74*z/k);c.translate(40,-150);c.rotate(p.rot*z);c.translate(-40,150);const e=p.pend*z;if(e>0){const s=Math.sin(u*9)*5;q.F=[q.F[0]-14*e,q.F[1]+20*e+s*e,q.F[2]+.5*e];q.P=[q.P[0]-26*e,q.P[1]+26*e-s*e,q.P[2]+.62*e]}};
 const camera=(C,u)=>{const k=sm(w(u,2.7,3.6));return t=>{const a=C(0),b=C(t);return{...b,z:lp(a.z,b.z,k),x:lp(a.x,b.x,k),y:lp(a.y,b.y,k)}}};
 /* la lumière du chapitre : or pâle au cœur, fumée mauve de la pierre autour. Jamais de feu : il vit dedans */
 const LUM=['#5a4064','#a5798a','#f2c08e','#ffe9b4','#fffdf0'],COUPS=[[TP.coups[0],.05],[TP.chute,.075]],LE={K,sol:Y,ne:TP.forme,part:TP.part,cles:[[0,0,0,0,0,0,1,150],[9,0,0,0,0,0,1,150]]},vie=u=>eo(w(u,...TP.forme))*(1-sm(w(u,...TP.part)));let base=null;
 /* deux plaies, dans son repère à lui : du menton au front, puis du crâne au ventre */
 const PL=[[[-86,-150],[-70,-196],[-34,-226],[8,-240]],[[-44,-262],[-62,-206],[-46,-150],[-14,-96]]];
 const corps=(c,fn,u)=>{let g=null;const v=vie(u),e=u<TP.coups[0]?0:Math.max(Math.exp(-(u-TP.coups[0])*3.4),u<TP.coups[1]?0:Math.exp(-(u-TP.coups[1])*2));if(v<=0&&e<.02)return fn(c);EL.corps(c,x=>{g=fn(x)},{sombre:.34*v*(1-.7*e),nuit:'16,8,36',bord:[-3.6,1.4,'#ffdc98',Math.max(.6*v,cl(e*1.3))],dedans:x=>{TP.coups.forEach((h,i)=>{const d=u-h;if(d<0)return;const m=PL[i][1],f=Math.exp(-d*2.4),G=x.createRadialGradient(m[0],m[1],4,m[0],m[1],150);G.addColorStop(0,'rgba(255,250,222,'+.9*f+')');G.addColorStop(.35,'rgba(255,214,130,'+.5*f+')');G.addColorStop(1,'rgba(255,190,110,0)');x.fillStyle=G;x.fillRect(-400,-500,800,700);ESP.entaille(x,PL[i],d*.62,i?10:8)})}});return g};
 /* les pierres du parapet proche sautent devant nous et tombent sous le pont */
 const pierres=(c,u)=>{const v=u-TP.chute;if(v<0||v>1.5)return;for(let i=0;i<15;i++){const X0=CX+58+(HZ(i,40)-.5)*330,vx=(X0-CX-40)*(1.1+HZ(i,41)),vy=-(240+330*HZ(i,42)),X=X0+vx*v,Z=Y+22+vy*v+760*v*v;if(Z>600)continue;bloc(c,X,Z,15+26*HZ(i,43),11+12*HZ(i,44),(i%2?1:-1)*v*(3+5*HZ(i,45)),i,Math.max(0,1-v*2.4))}};
 return{T:TP,DT,temps,vol,camera,heros,corps,len:DT+FP.noir[0],
  cam(c,u){const z=1+.05*sm(w(u,1.2,1.32))*(1-sm(w(u,1.32,1.5)))+.05*sm(w(u,1.85,1.97))+.1*sm(w(u,TP.coups[1]-.03,TP.chute+.04))-.15*sm(w(u,2.5,3.6)),k=G_.sec(u,[...TP.coups,TP.chute],1),x=560,y=300-90*sm(w(u,TP.coups[0]-.02,1.5))*(1-sm(w(u,1.8,TP.chute))),a=Math.sin(u*83)*k*(u>TP.chute?15:9),b=Math.cos(u*71)*k*(u>TP.chute?17:9);const xx=Math.max(480/z,Math.min(960-480/z,x)),yy=Math.max(270/z,Math.min(540-270/z,y));c.translate(480+a*.5,270+b*.5);{const q=1+.02*(1-sm(w(u,2.7,3.6)));c.scale(z*q,z*q)};c.translate(-xx,-yy)},
  sous(c,u){G_.nuit(c,.42*sm(w(u,.25,.8))*(1-sm(w(u,2.4,3.3))));EL.noir(c,u,[TP.coups[0],TP.coups[1]],[.75,1]);{const e=Math.max(u<TP.coups[0]?0:.75*Math.exp(-(u-TP.coups[0])*3),u<TP.chute?0:Math.exp(-(u-TP.chute)*1.7));EL.jour(c,CX+20,Y-170,e,560,'255,240,196','214,150,110')}creux(c,u);if(u<TP.coups[0]-.06)grand(c,u)},
  sur(c,u){if(u>=TP.coups[0]-.06)grand(c,u);sillage(c,u);{const e=Math.max(.35*vie(u),u<TP.coups[0]?0:.8*Math.exp(-(u-TP.coups[0])*3),u<TP.chute?0:Math.exp(-(u-TP.chute)*1.8));EL.lumiere(c,CX,Y-150,e,680,'255,216,140');EL.lien(c,[PX+30,Y-(u<2?150:128)],u,LE)}TP.coups.forEach((t,i)=>{const v=u-t,q=lant(t);if(v<0||v>1)return;EL.eclat(c,q,v,i?2.8:2.3,i?1.2:-1,3+i,['#e8a24a','#ffe08a','#fffdf0']);/* la roche de son corps saute au point touché, dans le sens du coup */for(let j=0;j<(i?20:14);j++){const a=(i?1.1:-.7)+(HZ(j,50+i)-.5)*2.2,s=220+420*HZ(j,51+i),X=q[0]+Math.cos(a)*s*v*(1-.25*v),Z=q[1]+Math.sin(a)*s*v+520*v*v;if(Z<Y+8)eclat(c,X,Z,(5+10*HZ(j,52+i))*Math.min(1,.5+v*6),v*(j%2?9:-8),j+i*20)}EL.traits(c,q,v,i?46:36,i?820:760,11+i,i?-1.2:-1,i?4.6:2.4,['#ffd27a','#fffdf0']);G_.braises(c,q[0],q[1],v,40,460,60+i,i?.6:-1,1.4,1.2)});
   const v=u-TP.chute;if(v>0){poudre(c,CX-50,Y+6,v,1.5,60);poudre(c,CX+140,Y+6,v,1.5,61);pierres(c,u);for(const s of[-1,1])EL.boum(c,[CX+50+s*95,Y-6],v,.5,31+s,LUM,{d:.6,an:s>0?-.35:Math.PI+.35,ou:1.7});EL.traits(c,[CX+40,Y-10],v,60,880,17,-Math.PI/2,2.8,['#ffd27a','#fffdf0']);for(let j=0;j<18;j++){const a=-Math.PI*HZ(j,30),s=160+280*HZ(j,31),X=CX+40+(HZ(j,33)-.5)*200+Math.cos(a)*s*v,Z=Y+Math.sin(a)*s*v+560*v*v;if(Z<Y+6)eclat(c,X,Z,3+7*HZ(j,32),v*(j%2?10:-9),j)}}}}})();

/* ================= la rage : son bras seul =================
   Un bras de lumière, à peine plus grand que nature, sort du dallage à côté du Veilleur et fait le même geste que lui : un coup de lanterne, de bas en haut, sous le menton. Le Colosse recule, il ne quitte pas le sol : ça, c'est l'ultime. */
const bras=(()=>{const C=1.05,E={bras:1,K:2.35,sol:Y+4,L:80,ne:[.28,.62],part:[1.5,2],cour:.3,
  cles:[[0,20,-88,2.75,.1,.3,1,150],[.55,16,-92,2.8,.16,.4,1.4,150],[.84,4,-92,3,.24,.4,1.4,136],[.93,4,-92,3.05,.25,.4,1.4,134],[C,48,-98,-.1,.16,1.5,4.6,300,1],[C+.06,46,-106,-.7,.1,1.4,4,306],[C+.32,38,-116,-1.35,-.04,.8,2.4,300],[9,37,-116,-1.4,-.05,.3,1,298]]};
 const POSE=piste([[0,{lean:0,tete:0,plie:0,dx:0,dy:0,rot:0,nn:[0,0],ff:[0,0]}],[C-.1,{lean:-.02,tete:.1,plie:.15,dx:3}],[C-.01,{lean:.01,tete:.12,plie:.2,dx:5}],[C+.07,{lean:.24,tete:.66,plie:0,dx:20,dy:-7,rot:.04,nn:[44,-74],ff:[22,-70]},'o'],[C+.42,{lean:.2,tete:.5,plie:.3,dx:54,dy:0,rot:.03,nn:[50,-70],ff:[26,-66]},'o'],[1.9,{lean:-.14,tete:-.2,plie:.8,dx:50,dy:2,rot:0,nn:[2,14],ff:[8,16]}],[2.5,{lean:-.12,tete:-.14,plie:.6,dx:40,dy:1,nn:[-4,12],ff:[8,12]}],[3.3,{lean:0,tete:0,plie:0,dx:0,dy:0,nn:[0,0],ff:[0,0]}]]);
 const GE=piste([[0,{hx:28,hy:-94,sa:-1.5,le:0,ca:.2,ve:1,gl:.6}],[.28,{hx:24,hy:-112,sa:-1.6,le:-.06,gl:1}],[.5,{hx:24,hy:-112,sa:-1.62,le:-.06,ca:.4,ve:1.6}],[.8,{hx:2,hy:-76,sa:-3.68,le:.2,ca:.4,ve:1.4}],[.801,{sa:-3.68+TAU}],[.93,{hx:0,hy:-78,sa:2.6,le:.24}],[C,{hx:44,hy:-100,sa:-.02,le:.2,ca:1.4,ve:4},'i'],[C+.05,{hx:44,hy:-104,sa:-.8,le:.12}],[C+.2,{hx:36,hy:-114,sa:-1.5,le:-.04,ca:1,ve:3},'o'],[1.9,{hx:28,hy:-94,sa:-1.5,le:0,ca:.3,ve:1,gl:.7}],[2.6,{hx:40,hy:-76,sa:-1.45,ca:0,ve:.6,gl:.6}],[9,{gl:.6}]]);
 const pt=t=>{const b=ESP.bout(E,t,9),h=ESP.bout(E,t,-7);return[b,h]};
 return{T:{C},E,combat:u=>u,scene:t=>t,
  corps(R,u){const p=POSE(u);R.lean=p.lean;R.tete=p.tete;R.plie=p.plie;R.dx=p.dx;R.nn=p.nn.slice();R.ff=p.ff.slice();R.dN=0;R.flash=0;R.eteint=.6*w(u,C,C+.1)*(1-w(u,2.2,3.2));R.fissure=Math.max(0,1-Math.abs(u-C-.2)/.5);return p},jambes(){},
  heros(c,u){if(u>=2.6)return 0;const g=GE(u);c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(PX,Y+2,34,5,0,0,TAU);c.fill();c.save();c.translate(PX,Y);LB.drawWatcher(c,0,0,'idle',u,{sy:1,glow:g.gl,lit:true,breath:false,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:0,vent:g.ve}});c.restore();return 1},
  cam(c,u){const z=1+.05*sm(w(u,.86,1.08))*(1-sm(w(u,1.5,2.3))),k=G_.sec(u,[C],1),x=560,y=290;c.translate(480+Math.sin(u*83)*k*5,270+Math.cos(u*71)*k*5);c.scale(z*(1+.012*k),z*(1+.012*k));c.translate(-Math.max(480/z,Math.min(960-480/z,x)),-Math.max(270/z,Math.min(540-270/z,y)))},
  sous(c,u){ESP.nuit(c,u,E,.34);if(u<C-.05)ESP.corps(c,u,E)},
  sur(c,u){if(u>=C-.05)ESP.corps(c,u,E);ESP.sillage(c,u,E,C-.08,C+.05,pt,.2);
   {const v=ESP.vie(E,u);if(v>0){const L=ESP.bout(E,u,6),g=c.createRadialGradient(L[0],L[1],4,L[0],L[1],110);g.addColorStop(0,'rgba(255,244,200,'+.8*v+')');g.addColorStop(.35,'rgba(255,196,96,'+.3*v+')');g.addColorStop(1,'rgba(255,170,70,0)');c.fillStyle=g;c.fillRect(L[0]-110,L[1]-110,220,220)}}
   const v=u-C,q=ESP.bout(E,C,10);if(v>=0&&v<1.2){G_.coup(c,q,v,1.5,-.9,3,['#ffb347','#ffdf8e','#fffbe6']);G_.braises(c,q[0],q[1],v,30,380,60,-1,1.4,1.2);for(let i=0;i<14;i++){const a=-.9+(HZ(i,3)-.5)*1.4,s=180+260*HZ(i,4),X=q[0]+Math.cos(a)*s*v,Z=q[1]+Math.sin(a)*s*v+600*v*v;if(Z<Y+6)eclat(c,X,Z,3+6*HZ(i,5),v*(i%2?10:-9)+i,i)}}
   /* ses griffes raclent : il recule debout */if(v>.05&&v<1.5){poudre(c,CX+20,Y+7,v-.05,.75,60);poudre(c,CX+150,Y+7,v-.1,.8,61)}}}})();
return Object.assign(O,{geant,bras,bloc,poudre,eclat,gravat,poly,trait,TON,CX})})();
