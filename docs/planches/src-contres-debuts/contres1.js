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
const P_=()=>BRD._;

/* ================= la rage : le Veilleur de lumière =================
   Le Veilleur lève sa lanterne. Derrière lui sa propre lumière se dresse, aussi haute que le Colosse, et répète chacun de ses gestes : un coup de bas en haut sous le menton, un coup de haut en bas quand il retombe. */
const geant=(()=>{const TP={leve:.3,forme:[.32,.98],coups:[1.3,1.97],chute:2.03,part:[2.75,3.55],fin:3.9},K=2.75;
 const POSE=piste([[0,{lean:0,tete:0,plie:0,dx:0,dy:0,rot:0,nn:[0,0],ff:[0,0],pend:0}],[.95,{lean:-.03,tete:.12,plie:.1,dx:4,dy:0,rot:0,nn:[0,0],ff:[0,0]}],[TP.coups[0]-.01,{lean:.02,tete:.16,plie:.25,dx:10}],
  [TP.coups[0]+.07,{lean:.34,tete:.8,plie:0,dx:22,dy:-60,rot:.1,nn:[56,-92],ff:[26,-96],pend:1},'o'],[TP.coups[0]+.4,{lean:.3,tete:.66,dx:50,dy:-104,rot:.19,nn:[64,-104],ff:[30,-104],pend:1},'o'],[TP.coups[1],{lean:.2,tete:.3,dx:54,dy:-84,rot:.12,pend:1},'i'],
  [TP.chute,{lean:-.12,tete:-.2,plie:.5,dx:58,dy:0,rot:.03,nn:[30,-30],ff:[10,-20],pend:0},'i'],[TP.chute+.08,{lean:-.4,tete:-.48,plie:1.25,dx:58,dy:6,rot:0,nn:[-6,34],ff:[14,30]},'o'],[2.95,{lean:-.3,tete:-.26,plie:1,dx:54,dy:3,nn:[-10,26],ff:[16,24]}],[TP.fin,{lean:0,tete:0,plie:0,dx:0,dy:0,nn:[0,0],ff:[0,0]}]]);
 function corps(R,u){const p=POSE(u),v=u-TP.chute,s=v>.1&&v<1?Math.sin(v*44)*2*(1-v):0;R.lean=p.lean;R.tete=p.tete;R.plie=p.plie;R.dx=p.dx+s;R.nn=p.nn.slice();R.ff=p.ff.slice();R.dN=0;R.flash=0;R.eteint=.75*w(u,TP.coups[0],TP.coups[0]+.1)*(1-w(u,2.9,3.9));R.fissure=Math.max(0,1-Math.abs(u-1.7)/.6);return p}
 const jambes=(L,u)=>{const p=POSE(u).pend;if(p>0){const s=Math.sin(u*9)*3;L.f=[L.f[0]-10*p,L.f[1]+4*p+s*p,-.5*p];L.n=[L.n[0]-18*p,L.n[1]+10*p-s*p,-.62*p]}};
 /* un seul geste pour les deux : le petit et le grand */
 const GE=piste([[0,{hx:28,hy:-94,sa:-1.5,le:0,ca:.2,ve:1,gl:.6}],[TP.leve,{hx:24,hy:-114,sa:-1.6,le:-.06,gl:1}],[.9,{hx:24,hy:-114,sa:-1.62,le:-.06,ca:.4,ve:1.8}],[1.12,{hx:2,hy:-76,sa:-3.68,le:.2,ca:.4,ve:1.4}],[1.121,{sa:-3.68+TAU}],[1.19,{hx:0,hy:-78,sa:2.5,le:.24}],[1.25,{hx:26,hy:-98,sa:1.42,le:.2,ca:1,ve:3},'i'],[TP.coups[0],{hx:44,hy:-100,sa:-.02,le:.2,ca:1.4,ve:4}],[TP.coups[0]+.05,{hx:44,hy:-104,sa:-.8,le:.12}],[1.46,{hx:34,hy:-116,sa:-1.7,le:-.08,ca:1,ve:3},'o'],[1.74,{hx:12,hy:-120,sa:-2.6,le:-.14,ca:.5,ve:1.6}],[1.86,{hx:10,hy:-120,sa:-2.7,le:-.12}],[TP.coups[1],{hx:44,hy:-96,sa:-.12,le:.3,ca:1.5,ve:4.4},'i'],[TP.chute+.03,{hx:46,hy:-78,sa:.34,le:.36}],[2.5,{hx:44,hy:-78,sa:.26,le:.28,ca:.4,ve:1.4}],[2.95,{hx:28,hy:-94,sa:-1.5,le:0,ca:.3,ve:1,gl:.7}],[3.4,{hx:40,hy:-76,sa:-1.45,ca:0,ve:.6,gl:.6}],[9,{gl:.6}]]);
 const XG=u=>lp(150,lp(320,300,w(u,2.3,2.9)),eo(w(u,1.16,1.34)))+22*sm(w(u,1.86,2))-0;
 let toile=null,masque=null;
 const pose=(c,x,y,k,u,gl)=>{const g=GE(u);c.save();c.translate(x,y);c.scale(k,k);const r=LB.drawWatcher(c,0,0,'idle',u,{sy:1,glow:gl?0:g.gl,lit:true,breath:false,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:0,vent:g.ve}});c.restore();return r};
 /* où passe sa lanterne à l'instant u */
 const lant=u=>{const g=GE(u),q=Math.cos(g.sa),a=g.sa+(q>0||Math.sin(g.sa)<0?.35*q:-.1*q),l=[76+18*Math.max(0,q)];return[XG(u)+K*(g.hx+Math.cos(a)*l[0]),Y+K*(g.hy+Math.sin(a)*l[0])]};
 function heros(c,u){if(u>=3.4)return 0;c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(PX,Y+2,34,5,0,0,TAU);c.fill();pose(c,PX,Y,1,u);return 1}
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
 function sillage(c,u){for(const[a,b]of[[1.2,1.44],[1.86,TP.chute+.03]]){if(u<a||u>b+.16)continue;const e=Math.min(u,b),d=Math.max(a,u-.13),N=34;if(e<=d)continue;for(const[col,l]of[['rgba(226,131,42,.75)',26],['rgba(255,207,110,.9)',15],['#fffbe6',6]]){const P=[],Q=[];for(let i=0;i<=N;i++){const q=i/N,t=lp(d,e,q),p=lant(t),p2=lant(t+.004),D=[p2[0]-p[0],p2[1]-p[1]],n=Math.hypot(D[0],D[1])||1,h=l*Math.sin(q*Math.PI*.5)*Math.min(1,Math.sqrt((1-q)/.1))*(1-w(u,b,b+.16));P.push([p[0]-D[1]/n*h,p[1]+D[0]/n*h]);Q.unshift([p[0]+D[1]/n*h,p[1]-D[0]/n*h])}c.fillStyle=col;c.beginPath();P.concat(Q).forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.fill()}}
  /* en remontant, elle racle le dallage */const v=u-1.24;if(v>0&&v<.7){G_.braises(c,XG(1.24)+30,Y+4,v,16,300,91,-.7,.8,1.2);for(let i=0;i<8;i++){const X=XG(1.24)+20+(120+220*HZ(i,3))*v,Z=Y-(120+230*HZ(i,4))*v+620*v*v;if(Z<Y+6)eclat(c,X,Z,3+4*HZ(i,5),v*9+i,i)}}}
 /* le tablier après sa chute : dalles enfoncées, joints ouverts */
 function creux(c,u){const v=u-TP.chute;if(v<0)return;const P=P_(),img=pBridge(),X=CX+58,e=eo(v/.1);c.save();c.beginPath();c.rect(P.XL,P.FY+3,P.XR-P.XL,P.NY-P.FY-3);c.clip();let i=0;P.dalles((q,m,y)=>{i++;const d=Math.hypot((m-X)/185,(y-412)/34)+.3*(HZ(i,2)-.5);if(d>1)return;const k=(1-d)*e,ro=(HZ(i,4)-.5)*.26*k,dy=(HZ(i,5)-.35)*9*k,z=1-.13*k;poly(c,[[q[0][0]-1,q[0][1]-1],[q[1][0]+1,q[1][1]-1],[q[2][0]+2,q[2][1]+1],[q[3][0]-2,q[3][1]+1]],'#150a1c');const rt=p=>{const a=(p[0]-m)*z,b=(p[1]-y)*z;return[m+a-b*ro*2,y+b+a*ro+dy]},Q=q.map(rt);poly(c,[Q[3],Q[2],[Q[2][0],Q[2][1]+3+3*k],[Q[3][0],Q[3][1]+3+3*k]],'#2a1833');
   c.save();c.beginPath();Q.forEach((p,j)=>c[j?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.clip();c.translate(m,y+dy);c.rotate(ro);c.scale(z,z);c.translate(-m,-y);c.drawImage(img,0,0,W,H);c.restore();
   if(HZ(i,3)>.4)trait(c,[rt([lp(q[0][0],q[1][0],.3+.4*HZ(i,6)),q[0][1]]),rt([m+8*(HZ(i,7)-.5),y+2]),rt([lp(q[3][0],q[2][0],.25+.5*HZ(i,8)),q[2][1]])],1.6*Math.min(1,k*3),'#150a1c');trait(c,[Q[0],Q[1]],1,'rgba(255,226,198,.4)')});c.restore();
  const g=w(v,.5,1.2);if(g>0)[[498,381,.7],[534,384,.9],[588,379,.6],[848,386,.9],[884,390,.8]].forEach(([x,y,s],j)=>gravat(c,x,y,s*g,j))}
 /* l'heure du combat : le géant prend un quart de seconde de plus avant que le coup du jeu ne tombe */
 const RET=.25,combat=u=>u<TP.coups[0]?u*(TP.coups[0]-RET)/TP.coups[0]:u-RET,scene=t=>t<TP.coups[0]-RET?t*TP.coups[0]/(TP.coups[0]-RET):t+RET;
 return{T:TP,combat,scene,corps,jambes,heros,
  cam(c,u){const z=1+.05*sm(w(u,1.2,1.32))+.1*sm(w(u,TP.coups[1]-.03,TP.chute+.04))-.15*sm(w(u,2.5,3.6)),k=G_.sec(u,[...TP.coups,TP.chute],1),x=560,y=300,a=Math.sin(u*83)*k*(u>TP.chute?15:9),b=Math.cos(u*71)*k*(u>TP.chute?17:9);const xx=Math.max(480/z,Math.min(960-480/z,x)),yy=Math.max(270/z,Math.min(540-270/z,y));c.translate(480+a*.5,270+b*.5);c.scale(z*1.02,z*1.02);c.translate(-xx,-yy)},
  sous(c,u){G_.nuit(c,.42*sm(w(u,.25,.8))*(1-sm(w(u,2.4,3.3))));creux(c,u);if(u<TP.coups[0]-.06)grand(c,u)},
  sur(c,u){if(u>=TP.coups[0]-.06)grand(c,u);sillage(c,u);TP.coups.forEach((t,i)=>{const v=u-t,q=lant(t);if(v<0||v>1)return;G_.coup(c,q,v,i?1.5:1.35,i?1.2:-1,3+i,['#ffb347','#ffdf8e','#fffbe6']);G_.braises(c,q[0],q[1],v,22,360,60+i,i?.6:-1,1.4,1.2)});
   const v=u-TP.chute;if(v>0){poudre(c,CX-50,Y+6,v,1.5,60);poudre(c,CX+140,Y+6,v,1.5,61);DEF.heurt(c,Y,CX+58,v,1.6,55);for(let j=0;j<18;j++){const a=-Math.PI*HZ(j,30),s=160+280*HZ(j,31),X=CX+40+(HZ(j,33)-.5)*200+Math.cos(a)*s*v,Z=Y+Math.sin(a)*s*v+560*v*v;if(Z<Y+6)eclat(c,X,Z,3+7*HZ(j,32),v*(j%2?10:-9),j)}}}}})();
return Object.assign(O,{geant,lame:null,bloc,poudre,eclat,gravat,poly,trait,TON,CX})})();
/* ================= l'ultime : la lame du Veilleur =================
   Il arme sa boule ; la nuit se ferme et le temps retombe. Le Veilleur tire sa lumière en lame, le traverse, se tait, revient. Rien ne bouge. Puis tout s'ouvre d'un coup : le corps, le pylône, les créneaux. */
CD.lame=(()=>{const G_=LB.grands,{cl,sm,eo,lp,w,HZ}=G_,TAU=Math.PI*2,{poly,trait,bloc}=CD,Y=DECK;
 const T={nuit:.5,garde:.62,un:1.3,passe:.09,deux:1.86,ouvre:2.5,gel:.07},DT=T.ouvre+T.gel-FP.coup;
 /* l'instant de la scène du jeu : il reste suspendu boule levée, puis tout reprend au coup */
 const temps=u=>u<.5?u:u<T.ouvre?.5+.03*w(u,.5,T.ouvre):u<T.ouvre+T.gel?FP.coup:u-DT;
 /* les deux traits de coupe, à l'écran : [départ, arrivée] */
 const C1=[[210,382],[952,214]],C2=[[958,86],[250,398]];
 const noir=u=>sm(w(u,T.nuit,T.garde+.3))*(1-w(u,T.ouvre,T.ouvre+.12));
 const fuseau=(c,a,b,l,col,k0,k1)=>{k0=k0||0;k1=k1==null?1:k1;const D=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(D[0],D[1]),n=[-D[1]/L,D[0]/L],P=q=>[a[0]+D[0]*q,a[1]+D[1]*q];const m=lp(k0,k1,.62),A=P(k0),B=P(k1),M=P(m);c.fillStyle=col;c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(M[0]+n[0]*l*2,M[1]+n[1]*l*2,B[0],B[1]);c.quadraticCurveTo(M[0]-n[0]*l*2,M[1]-n[1]*l*2,A[0],A[1]);c.fill()};
 /* le décor tranché : la partie haute du pont glisse le long de la coupe, puis tombe. Ligne de coupe dans le pont */
 const LG=[[470,357],[640,352],[960,300]],PYLX=914;
 const haut=c=>{c.beginPath();c.moveTo(470,120);LG.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(1100,278);c.lineTo(1100,120);c.closePath()};
 let CU=null;const coupe=()=>{const b=pBridge();if(CU&&CU.b===b)return CU;const f=dans=>LB.ailes.layer(W,H,c=>{c.save();c.beginPath();if(!dans)c.rect(-200,-200,1400,1000);c.moveTo(470,120);LG.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(1100,278);c.lineTo(1100,120);c.closePath();c.clip('evenodd');c.drawImage(b,0,0,W,H);c.restore()},P_L());return CU={b,bas:f(0),haut:f(1)}};
 const P_L=()=>BRD._.LAYER;
 /* la coupe va jusqu'au ciel : les deux moitiés de la lune glissent l'une sur l'autre, puis se rejoignent */
 let ciel=null;function lune(c,u){const v=u-T.ouvre;if(v<0||v>2.6)return;const[lx,ly,lr]=BRD._.LU,k=eo(w(v,0,.16))*(1-sm(w(v,1.5,2.5)));if(k<=0)return;const src=c.canvas,M=c.getTransform();if(!ciel||ciel.width!==src.width||ciel.height!==src.height){ciel=document.createElement('canvas');ciel.width=src.width;ciel.height=src.height}
  const x=ciel.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(src,0,0);const a=Math.atan2(C1[1][1]-C1[0][1],C1[1][0]-C1[0][0]),C=Math.cos(a),S=Math.sin(a),R=lr*1.03;
  /* le ciel derrière elle */c.save();c.beginPath();c.arc(lx,ly,R,0,TAU);c.clip();const e=2.12*lr;c.setTransform(1,0,0,1,M.a*e,M.b*e);c.drawImage(ciel,0,0);c.restore();
  for(const s of[-1,1]){const d=[s*-C*34*k-S*-s*7*k,s*-S*34*k+C*s*7*k];c.save();c.translate(lx+d[0],ly+d[1]);c.rotate(a);c.beginPath();c.arc(0,0,R,s<0?Math.PI:0,s<0?TAU:Math.PI);c.closePath();c.clip();c.rotate(-a);c.translate(-lx-d[0],-ly-d[1]);const I=c.getTransform();c.setTransform(1,0,0,1,M.a*d[0]+M.c*d[1],M.b*d[0]+M.d*d[1]);c.drawImage(ciel,0,0);c.setTransform(I);c.restore();
   c.save();c.translate(lx+d[0],ly+d[1]);c.rotate(a);c.fillStyle='rgba(255,246,214,'+.9*k+')';c.fillRect(-R,-1.6,2*R,3.2);c.restore()}
  /* le trait traverse tout le ciel */const f=1-w(v,.05,.7);if(f>0){const P=q=>[lx+C*q,ly+S*q];for(const[col,l]of[['rgba(226,131,42,.55)',9],['rgba(255,207,110,.8)',4.5],['#fffdf0',2]])fuseau(c,P(-1100),P(700),l*f,col)}}
 function pont(c,u){if(u>=T.ouvre)lune(c,u);if(u<T.ouvre){c.drawImage(pBridge(),0,0,W,H);return}const K=coupe(),v=u-T.ouvre;c.drawImage(K.bas,0,0,W,H);
  /* tranche fraîche, claire, qui garde un fil d'or puis refroidit */
  const f=1-w(v,.5,2.4);
  /* le pylône : une tranche nette */poly(c,[[888,312.4],[941,303.4],[937,309],[893,316.5]],'#c79c98');trait(c,[[888,312],[941,303]],1.6,'rgba(255,238,214,.95)');if(f>0)trait(c,[[888,313],[941,304]],3.4*f,'rgba(255,190,90,'+f+')');
  [[492,34],[552,36],[618,34]].forEach(([x,l])=>{trait(c,[[x,357-(x-470)*.03],[x+l,357-(x+l-470)*.03]],1.5,'rgba(255,226,200,.8)');if(f>0)trait(c,[[x,357.5-(x-470)*.03],[x+l,357.5-(x+l-470)*.03]],1.6*f,'rgba(255,190,90,'+f+')')});
  /* la tête du pylône glisse sur sa coupe, bascule, s'écrase derrière lui */
  const g=v-.12;if(g>0&&g<1.6){const s=Math.min(1,g/.62),d=46*s*s,tb=Math.max(0,g-.5),r=-.05*s-1.9*tb*tb*1.5,fy=560*tb*tb,yy=258+d*.17+fy,sol=388;if(yy<sol){c.save();c.translate(PYLX-d-50*tb,yy);c.rotate(r);c.beginPath();c.rect(-46,-160,92,162+60);c.clip();c.drawImage(K.haut,-PYLX,-258,W,H);c.restore()}}
  /* les créneaux tranchés basculent dans le vide */
  if(g>0&&g<1.2)for(const [x,l]of[[492,34],[552,36],[618,34]]){const q=Math.max(0,g-.06*(x-492)/60),d=26*Math.min(1,q/.4)**2,t=Math.max(0,q-.3);c.save();c.beginPath();c.rect(300,-200,700,LGy(x)+200);c.clip();c.translate(x+l/2-d,350+420*t*t+d*.03);c.rotate(-1.6*t);c.beginPath();c.rect(-l/2-1,-12,l+2,LGy(x)-338);c.clip();c.drawImage(K.haut,-(x+l/2),-350,W,H);c.restore()}}
 const LGy=x=>x<640?357-(x-470)*.03:352-(x-640)*.1625;
 const chute=T.ouvre+1.02;
 /* ce qui reste de la tête du pylône, au pied du mur */
 function reste(c,u){const v=u-chute;if(v<0)return;const k=eo(v/.12);[[846,384,1.15,-.12],[874,389,1.5,.16],[902,384,1.0,-.3],[822,390,.7,.3],[930,391,.8,.1]].forEach(([x,y,s,r],i)=>{const h=Math.max(0,Math.sin(Math.min(1,v/.34)*Math.PI))*14*HZ(i,4);c.fillStyle='rgba(14,6,24,.5)';c.beginPath();c.ellipse(x+3,y+7*s,16*s*k,3.4*s,0,0,TAU);c.fill();bloc(c,x+(1-k)*(874-x),y-h,24*s,15*s,r+h*.02,i+4,0)});CD.poudre(c,872,388,v,1.15,71)}
 /* le Veilleur : où il est, où il regarde, son geste */
 const RES={on:false};
 const GE=piste([[0,{hx:28,hy:-94,sa:-1.5,le:0,gl:.6,ca:.2,ve:1}],[.4,{hx:20,hy:-106,sa:-1.8,le:-.05,gl:1}],[T.garde,{hx:18,hy:-104,sa:-1.7,le:-.05}],[T.garde+.3,{hx:6,hy:-66,sa:-3.5,le:.26,ca:.5,ve:1.6}],[T.un-.03,{hx:2,hy:-62,sa:-3.4,le:.34,ca:.6}],[T.un+T.passe,{hx:42,hy:-86,sa:-.42,le:.3,ca:1.5,ve:4.6},'i'],[T.un+.3,{hx:42,hy:-84,sa:-.32,le:.2,ca:1.2,ve:2.6}],[T.deux-.14,{hx:34,hy:-92,sa:-.8,le:.2,ca:.4,ve:1.2}],[T.deux-.02,{hx:8,hy:-108,sa:-2.3,le:.3,ca:.4}],[T.deux+T.passe,{hx:44,hy:-70,sa:.42,le:.36,ca:1.6,ve:4.8},'i'],[T.deux+.28,{hx:42,hy:-68,sa:.5,le:.3,ca:1,ve:2}],[T.ouvre-.14,{hx:36,hy:-72,sa:.3,le:.22,ca:.3,ve:1}],[T.ouvre-.02,{hx:26,hy:-92,sa:-1.42,le:.02,ca:.4,ve:1.2}],[T.ouvre+.12,{hx:26,hy:-93,sa:-1.5,le:.05,ca:1.3,ve:4},'o'],[T.ouvre+.7,{hx:28,hy:-94,sa:-1.5,le:0,ca:.3,ve:1.2,gl:.8}],[9,{gl:.6}]]);
 const LOIN=900;
 function place(u){if(u<T.un)return[PX-10*sm(w(u,T.garde,T.garde+.3)),1];if(u<T.un+T.passe)return[lp(PX-10,LOIN,w(u,T.un,T.un+T.passe)),1,1];if(u<T.deux-.3)return[LOIN+16*eo(w(u,T.un+T.passe,T.un+.4)),1];if(u<T.deux)return[LOIN+16,-1];if(u<T.deux+T.passe)return[lp(LOIN+16,PX,w(u,T.deux,T.deux+T.passe)),-1,1];if(u<T.ouvre-.24)return[PX-16*eo(w(u,T.deux+T.passe,T.deux+.4)),-1];return[PX-16*(1-sm(w(u,T.ouvre+.1,T.ouvre+.6))),1]}
 let LA=[0,0];
 function dirLame(u){return u>T.garde+.08&&u<T.ouvre-.1}
 function heros(c,u){if(u>=T.ouvre+.9)return null;const [x,f,vite]=place(u),g=GE(u);if(vite){LA=[x,Y-60];return LA}
  c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(x,Y+2,34,5,0,0,TAU);c.fill();c.save();c.translate(x,Y);c.scale(f,1);
  const r=LB.drawWatcher(c,0,0,'idle',u,{sy:1,glow:g.gl,lit:true,breath:false,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:0,vent:g.ve}});
  /* la lame : la lumière de la lanterne s'étire dans l'axe du bâton */
  const k=sm(w(u,T.garde+.1,T.garde+.42))*(1-sm(w(u,T.ouvre-.24,T.ouvre-.06)));if(k>.02&&r){const a=g.sa,A=[r.lx,r.ly],n=[A[0]+Math.cos(a)*118*k,A[1]+Math.sin(a)*118*k],z=[A[0]-Math.cos(a)*16,A[1]-Math.sin(a)*16],b=1+.08*Math.sin(u*60);[['#d9782c',8],['#ffcf6e',5.4],['#fffbe6',2.8]].forEach(([col,l])=>fuseau(c,z,n,l*b*(.5+.5*k),col))}
  c.restore();LA=r?[x+r.lx*f,Y+r.ly]:[x,Y-120];return LA}
 /* le corps : il reste une ombre dans la nuit, bordé par la lune ; la coupe est un fil, puis elle s'ouvre */
 const loc=(p,M)=>{const D=M.a*M.d-M.b*M.c;return[(M.d*(p[0]-M.e)-M.c*(p[1]-M.f))/D,(M.a*(p[1]-M.f)-M.b*(p[0]-M.e))/D]};
 const rig=o=>{const a=o.A(0,0),b=o.A(10,0);return[a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0])]};
 function corps(c,fn,u,t,os,ref){const n=noir(u),v=u-T.ouvre;
  const vif=v>0?1-sm(w(v,.6,2.6)):0;
  G_.corps(c,fn,{sombre:0,bord:[3,2,'#ffd9b8',.9*n],dedans:g=>{if(n>0){g.fillStyle='rgba(12,6,26,'+.76*n+')';g.fillRect(-1200,-1200,2400,2400)}const S=COL_S,X0=BX+COL_V.ox;const L=p=>[(p[0]-X0)/S,(p[1]-Y)/S];
   let mv=p=>p;if(v>=0){const A=rig(ref()),B=rig(os()),d=B[2]-A[2],C=Math.cos(d),Z=Math.sin(d);mv=p=>{const x=p[0]-A[0],y=p[1]-A[1];return[B[0]+x*C-y*Z,B[1]+x*Z+y*C]}}
   [[C1,T.un],[C2,T.deux]].forEach(([K,t0],i)=>{const e=u-t0-T.passe*.6;if(e<0)return;if(v<0){const f=.35+.65*Math.exp(-e*5);trait(g,[L(K[0]),L(K[1])],1.6,'rgba(255,240,206,'+f+')');return}
    /* ouverte : une entaille du buste, qui bouge avec lui, puis se referme en cicatrice */
    const q=i?[.24,.56]:[.46,.84],a=mv(L([lp(K[0][0],K[1][0],q[0]),lp(K[0][1],K[1][1],q[0])])),b=mv(L([lp(K[0][0],K[1][0],q[1]),lp(K[0][1],K[1][1],q[1])])),m=Math.min(1,v/.05)*(1-sm(w(v,.1,1)));
    const re=1-sm(w(v,.28,.72));if(re<=0)return;g.globalAlpha=re;fuseau(g,a,b,3.4+2*m,'#1c0c1e');fuseau(g,a,b,1.5+7*m,'#d4501f');fuseau(g,a,b,.8+5.4*m,'#ff9a35');if(vif>0){g.globalAlpha=vif*re;fuseau(g,a,b,.7+3.4*m,'#fff3c4');g.globalAlpha=1}})}})}
 /* devant : les deux passages, puis l'ouverture */
 function trainee(c,K,v,sd){if(v<0||v>.5)return;const k1=eo(v/T.passe),k0=sm(w(v,.05,.42)),z=1-w(v,.12,.5);[['#e2832a',15],['#ffcf6e',9],['#fffdf0',4.5]].forEach(([col,l])=>fuseau(c,K[0],K[1],l*z+.4,col,k0*.96,Math.max(k0*.96+.02,k1)));
  for(let i=0;i<14;i++){const q=HZ(i,sd);if(q>k1)continue;const x=lp(K[0][0],K[1][0],q),y=lp(K[0][1],K[1][1],q)+(HZ(i,sd+1)-.5)*70,l=(50+120*HZ(i,sd+2))*z,s=K[1][0]>K[0][0]?1:-1;trait(c,[[x,y],[x-s*l,y+l*.12]],1.4*z,'rgba(255,240,206,'+.8*z+')')}}
 function devant(c,u,co){trainee(c,C1,u-T.un,11);trainee(c,C2,u-T.deux,12);
  /* le dallage file sous ses pas */[[T.un,1],[T.deux,-1]].forEach(([t0,s])=>{for(let i=0;i<5;i++){const x=lp(PX,LOIN,(i+.4+.3*HZ(i,9))/5),v=u-t0-(s>0?i:4-i)*.018;c.globalAlpha=.55;CD.poudre(c,x,Y+8,v,.7+.4*HZ(i,8),80+i*3+(s>0?0:20));c.globalAlpha=1}});
  const v=u-T.ouvre;if(v<0)return;
  /* la lumière sort des deux coupes à la fois */[[C1,1],[C2,2]].forEach(([K,s])=>{const a=1-w(v,.04,.34);if(a>0){c.globalAlpha=a;[['#e2832a',10],['#fff4c8',4]].forEach(([col,l])=>fuseau(c,K[0],K[1],l*a,col,s>1?0:.3,s>1?.7:1));c.globalAlpha=1}
   const D=[K[1][0]-K[0][0],K[1][1]-K[0][1]],L=Math.hypot(D[0],D[1]),n=[-D[1]/L,D[0]/L];for(let i=0;i<9;i++){const x=co[0]+(i-4)*30*D[0]/L,y=co[1]-30+(i-4)*30*D[1]/L,z=i%2?1:-1;G_.braises(c,x,y,v,7,230,40+i+s*10,Math.atan2(n[1]*z,n[0]*z),.7,1.1)}});
  for(let i=0;i<34;i++){const a=-Math.PI*HZ(i,51),s=150+330*HZ(i,52),X=co[0]+(HZ(i,53)-.5)*120+Math.cos(a)*s*v,Z=co[1]-40+(HZ(i,54)-.5)*120+Math.sin(a)*s*v+560*v*v;if(Z<Y+10&&v<1.4)CD.eclat(c,X,Z,(3+8*HZ(i,55))*(1-w(v,1,1.4)),v*(i%2?11:-9)+i,i)}
  G_.coup(c,[co[0]-20,co[1]-30],v,1.7,-.5,5)}
 function cam(c,u){const f=sm(w(u,.45,T.un-.1))*(1-sm(w(u,T.un-.02,T.un+.06))),a=sm(w(u,T.un,T.un+.1))*(1-sm(w(u,T.deux-.04,T.deux+.06))),b=sm(w(u,T.deux+.02,T.deux+.2))*(1-sm(w(u,T.ouvre-.02,T.ouvre+.06))),z=1+.85*f+.12*a+.3*b,x=480+f*(330-480)+a*70-b*150,y=270+f*70+a*14+b*36,k=G_.sec(u,[T.ouvre,chute],1),q=u>=T.un&&u<T.un+.2||u>=T.deux&&u<T.deux+.2?3:0;c.translate(480+Math.sin(u*83)*(k*13+q),270+Math.cos(u*71)*(k*13+q));c.scale(z*1.015,z*1.015);c.translate(-Math.max(480/z,Math.min(960-480/z,x)),-Math.max(270/z,Math.min(540-270/z,y)))}
 const sous=(c,u)=>{const n=noir(u);if(n>0){c.fillStyle='rgba(7,4,20,'+.78*n+')';c.fillRect(-200,-200,1400,900);/* la lune reste, seule : il s'y découpe */const L=BRD._.LU,g=c.createRadialGradient(L[0],L[1],10,L[0],L[1],L[2]*1.9);g.addColorStop(0,'rgba(255,214,184,'+.34*n+')');g.addColorStop(.5,'rgba(255,196,170,'+.22*n+')');g.addColorStop(1,'rgba(255,180,160,0)');c.fillStyle=g;c.fillRect(-200,-200,1400,900)}reste(c,u)};
 return{T,DT,temps,pont,heros,corps,devant,cam,sous,len:DT+FP.noir[0]}})();
