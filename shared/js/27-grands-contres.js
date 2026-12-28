/* ---------- LB.grands : outils des contres de rage et d'ultime (commun à la série ; planche docs/planches/contres-finaux.html validée, 24 déc. 2026) ----------
   Ces contres ne passent plus par la grande foudre : chacun a sa matière (feu, bois, poussière, rais) et ses temps, dans le chapitre (C3 : 29-contres-rage.js).
   Tout se dessine d'après u, secondes depuis le départ du contre : aucune mémoire d'une image à l'autre. Ni étoile, ni anneau, ni voile blanc ; un corps éclairé garde sa silhouette (corps).
   Mode économe (LB.lowMem) : moitié moins de braises, de copeaux et de bouffées. ---------- */
LB.grands=(()=>{
const eco=()=>LB.lowMem,FX=LB.fx,TAU=Math.PI*2,W=960,H=540,cl=v=>v<0?0:v>1?1:v,sm=v=>{v=cl(v);return v*v*(3-2*v)},eo=v=>1-Math.pow(1-cl(v),3),w=(u,a,b)=>cl((u-a)/(b-a)),lp=(a,b,k)=>a+(b-a)*k,HZ=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const FEU=['#b4531f','#f09a38','#ffd884'],VIF=['#e2832a','#ffcf6e','#fff8dc'],BRUN=['#1a130c','#2f2316','#4c3a24','#8a7450'];
/* secousse d'un coup : part sec, meurt vite */
const sec=(u,L,k)=>L.reduce((a,h)=>u<h?a:a+k*Math.exp(-(u-h)*7),0);
/* poly lissé par les milieux */
const lisse=(c,P,col)=>{const n=P.length;c.fillStyle=col;c.beginPath();c.moveTo((P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2);for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}c.fill()};
/* poussière chaude, en nuées pleines à trois tons : un grand fond clair sur lequel le corps se découpe */
/* une bouffée peinte : ventre sombre, corps, joue éclairée ; cuite une fois par jeu de tons */
let PU={};LB.mem.set('grands-nuees',{uses:['p1','p2','p3','p4'],free(){for(const k in PU)LB.mem.zero(PU[k]);PU={}}});LB.mem.onLost(()=>{PU={}});
const bouffee=(T,k)=>{const id=T.join()+k;LB.mem.use('grands-nuees');if(PU[id])return PU[id];const o=LB.mem.watch(document.createElement('canvas'));o.width=o.height=200;const g=o.getContext('2d'),bl=(x,y,R,col,a)=>{const G=g.createRadialGradient(x,y,R*.2,x,y,R);G.addColorStop(0,col);G.addColorStop(.35,col);G.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=G;g.beginPath();g.arc(x,y,R,0,TAU);g.fill()};
  for(let i=0;i<9;i++){const a=i/9*TAU+k;bl(100+Math.cos(a)*42,104+Math.sin(a)*34,38+14*HZ(i,k),T[0],.55)}bl(100,100,62,T[0],.8);for(let i=0;i<7;i++){const a=i/7*TAU+k*2;bl(92+Math.cos(a)*28,88+Math.sin(a)*22,30+12*HZ(i,k+3),T[1],.3)}for(let i=0;i<4;i++)bl(78+30*HZ(i,k+5),66+20*HZ(i,k+6),20+8*HZ(i,k+7),T[2],.24);return PU[id]=o};
/* tout ce qui est flou (nuées, fumées) se peint en petit, puis se pose agrandi : même image, une fraction du coût. z : zone [x0, y0, x1, y1] ; fn(g) dessine dans le même repère */
let BR=null;LB.mem.onLost(()=>{BR=null});
function brume(c,z,fn){const w=z[2]-z[0],h=z[3]-z[1],p=320,q=180;if(!BR){BR=LB.mem.watch(document.createElement('canvas'));BR.width=p;BR.height=q}const g=BR.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,p,q);g.setTransform(p/w,0,0,q/h,-z[0]*p/w,-z[1]*q/h);fn(g);c.drawImage(BR,0,0,p,q,z[0],z[1],w,h)}
function nuee(c,x0,x1,y,h,k,t,sd,T,al){if(k>.01)brume(c,[x0-170,y-h-175,x1+170,y+165],g=>nuee_(g,x0,x1,y,h,k,t,sd,T,al))}
function nuee_(c,x0,x1,y,h,k,t,sd,T,al){const A=c.globalAlpha,n=eco()?16:34;for(let i=0;i<n;i++){const v=HZ(i,sd),X=lp(x0,x1,(i+v)/n)+Math.sin(t*.6+i*2.1)*10,b=Math.sin(Math.PI*(.1+.8*(i+v)/n)),et=HZ(i,sd+2),Y=y-h*k*b*et*.95-12+Math.sin(t*.8+i)*6,R=(84+70*HZ(i,sd+4))*(.35+.65*k)*(1.15-.45*et);c.globalAlpha=A*(al||1)*sm(k*2.1-et*1.1)*(1-.35*et);c.save();c.translate(X,Y);c.rotate(Math.sin(t*.25+i)*.5);c.drawImage(bouffee(T,i%4),-R,-R,2*R,2*R);c.restore()}c.globalAlpha=A}
/* le feu : toutes les langues d'un même foyer se fondent, ton par ton. Une langue : [pied x, pied y, demi-largeur, hauteur, phase] */
function feu(c,L,t){LB.matiere.flammes(c,L,t)}
/* tête d'un trait de lumière */
function tete_(c,x,y,r){for(const [col,z]of [[FEU[1],1],[VIF[1],.72],[VIF[2],.42]]){c.fillStyle=col;c.beginPath();c.arc(x,y,r*z,0,TAU);c.fill()}}
/* braises qui filent, freinent et montent */
function braises(c,x,y,u,n,R,sd,an,ou,vie,col){if(eco())n=Math.ceil(n/2);vie=vie||1.1;if(u<0||u>vie*1.3)return;/* une braise : un corps sombre et rond, une queue qui s'effile derrière elle, le cœur clair ; jamais un losange */const B=[],P=(k,q)=>{c.beginPath();for(const[X,Y,z,C,S,l]of B){const w=z*k,p=(u,v)=>[X+C*u-S*v,Y+S*u+C*v],e=l*q+w*.4;c.moveTo(...p(w,0));c.bezierCurveTo(...p(w,w*.8),...p(-w*.4,w),...p(-e,w*.15*(z%1-.5)));c.bezierCurveTo(...p(-w*.4,-w),...p(w,-w*.8),...p(w,0))}c.fill()},A=c.globalAlpha;for(let i=0;i<n;i++){const L=vie*(.5+.8*HZ(i,sd)),q=u/L;if(q>=1)continue;const a=an+(HZ(i,sd+1)-.5)*ou,d=10+16*HZ(i,sd+6)+R*(.3+.9*HZ(i,sd+2))*(1-Math.exp(-3.4*u)),X=x+Math.cos(a)*d+Math.sin(u*7+i)*6*q,Y=y+Math.sin(a)*d-46*q*q+(HZ(i,sd+4)-.5)*8,z=(1.6+2.8*HZ(i,sd+3))*(1-q*q)*Math.min(1,.3+u*9),vx=Math.cos(a)*(1-q),vy=Math.sin(a)*(1-q)-.9*q,l=Math.hypot(vx,vy)||1;B.push([X,Y,z*.72,vx/l,vy/l,z*(1.2+3.4*(1-q))])}c.fillStyle=col||'#d9601f';c.globalAlpha=A*(col?.5:.8);P(1.25,1);c.globalAlpha=A;c.fillStyle=col||'#ffb648';P(.82,.7);c.fillStyle='#fff3cf';P(.42,.3)}
/* copeaux de bois : l'éclat commun (LB.matiere.eclat), aux tons du bois T ; ils partent du coup, tournent, retombent au sol */
function bois(c,x,y,u,n,v,sd,an,ou,sol,T){if(eco())n=Math.ceil(n/2);if(u<0||u>1.3)return;T=T||BRUN;const R=[T[0],T[0],T[1],T[1],T[2],T[T.length-1]];for(let i=0;i<n;i++){const a=an+(HZ(i,sd)-.5)*ou,s=v*(.35+HZ(i,sd+1)),X=x+Math.cos(a)*(s*u*(1-.2*u)+18*HZ(i,sd+6));let Y=y+Math.sin(a)*(s*u+18*HZ(i,sd+6))+620*u*u;if(sol!=null&&Y>sol)Y=sol-Math.abs(Math.sin((Y-sol)*.05))*7;const z=(3+17*Math.pow(HZ(i,sd+2),2.2))*(1-Math.pow(u/1.3,3))*Math.min(1,.25+u*8),r=HZ(i,sd+3)*6+u*(9+9*HZ(i,sd+4))*(i%2?1:-1);if(T.fil){/* vrai bois : l'éclisse commune, longue ou courte, mince ou trapue */const l=z*(1.1+1.5*HZ(i,sd+8));LB.elements.eclisse(c,T,i+sd,X,Y,r,l,Math.max(1.1,l*(.13+.2*HZ(i,sd+9))));continue}LB.matiere.eclat(c,R,HZ(i,sd+7)<.7?4+i%4:i%4,X,Y,r,z*(i%5?.05:.075))}}
/* le coup : une gerbe courte et dirigée (an : là où part la matière), un cœur écrasé contre le corps ; ni étoile, ni anneau, ni voile */
function coup(c,p,u,k,an,sd,TT){if(u<0||u>=.5)return;LB.matiere.boom(c,p[0],p[1],u*1.15,96*k,{ton:'or',bord:'feu',nuit:LB.matiere.sol.n,an,dur:.5,seed:sd,sansF:1})}
/* le corps peint à part, pour que l'ombre, le liseré et la lumière du dedans restent dans sa silhouette. Deux toiles de travail à la taille de l'écran, ailes comprises,
   rendues dès que plus personne ne s'en sert (LB.mem, usage de passage) ; ail : décalage du monde dans l'arène élargie (LB.ailes) */
let O1=null,O2=null;LB.mem.set('grands',{uses:[],free(){LB.mem.zero(O1);LB.mem.zero(O2);O1=O2=null}});
const ail=c=>c.canvas.id==='c'?(LB.ailes.E||0)*c.canvas.width/W:0;
const toile=(o,c)=>{LB.mem.use('grands');o=o||LB.mem.watch(document.createElement('canvas'));const w=LB.ailes.rw(c.canvas),h=c.canvas.height;if(o.width!==w||o.height!==h){o.width=w;o.height=h}const g=o.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);return g};
/* c : où il se pose ; fn(g) : son dessin ; o = {sombre, nuit : 'r,g,b', dedans(g), chaud(g, toile), bord : [dx, dy, couleur, force], z : zone du liseré [x0, y0, x1, y1], tout l'écran sinon} */
function corps(c,fn,o){const g=toile(O1,c),M=c.getTransform();O1=g.canvas;M.e+=ail(c);g.setTransform(M);fn(g);g.setTransform(M);g.globalAlpha=1;g.globalCompositeOperation='source-atop';
  if(o.sombre>0){g.fillStyle='rgba('+(o.nuit||'16,9,8')+','+o.sombre+')';g.fillRect(-300,-200,W+600,H+400)}if(o.dedans)o.dedans(g);if(o.chaud){g.globalAlpha=1;g.globalCompositeOperation='source-over';o.chaud(g,O1)}
  if(o.bord&&o.bord[3]>.02){const lg=O1.width,ht=O1.height,z=o.z,X0=z?Math.max(0,Math.floor(M.a*z[0]+M.e)):0,Y0=z?Math.max(0,Math.floor(M.d*z[1]+M.f)):0,L=(z?Math.min(lg,Math.ceil(M.a*z[2]+M.e)):lg)-X0,h_=(z?Math.min(ht,Math.ceil(M.d*z[3]+M.f)):ht)-Y0;
    if(L>8&&h_>8){const h=toile(O2,c),k=M.a,dx=o.bord[0]*k,dy=o.bord[1]*k;O2=h.canvas;h.save();h.beginPath();h.rect(X0,Y0,L,h_);h.clip();h.drawImage(O1,X0,Y0,L,h_,X0,Y0,L,h_);h.globalCompositeOperation='destination-out';h.drawImage(O1,dx,dy);h.globalCompositeOperation='source-in';h.fillStyle=o.bord[2];h.fillRect(X0,Y0,L,h_);h.restore();
      g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=o.bord[3];g.drawImage(O2,X0,Y0,L,h_,X0,Y0,L,h_)}}
  c.save();LB.ailes.raw(c);c.drawImage(O1,0,0);c.restore()}
/* l'air plie au passage d'un front : X sa place à l'écran (unités de l'arène), L sa demi-largeur, am l'écart. Recopie l'image déjà peinte, bande par bande */
function plie(c,X,L,am){const u=c.canvas.width/W,e=ail(c),lg=LB.ailes.rw(c.canvas),ht=c.canvas.height,p=5*u,x0=Math.max(0,(X-L)*u+e),x1=Math.min(lg,(X+L)*u+e);if(x1-x0<8||am<.4)return;const g=toile(O2,c);O2=g.canvas;c.save();LB.ailes.raw(c);g.drawImage(c.canvas,x0,0,x1-x0,ht,x0,0,x1-x0,ht);
  for(let x=x0;x<x1;x+=p){const v=((x-e)/u-X)/L,s=Math.max(x0,Math.min(x1-p-1,x-am*u*Math.sin(v*Math.PI)*(1-v*v)*1.6));c.drawImage(O2,s,0,p,ht,x,0,p+1,ht)}c.restore()}
/* rais de lumière : fuseaux qui s'ouvrent et s'éteignent au loin */
function rais(c,x,y,L,al,rgb){if(al<=.01||!L.a.length)return;const n=L.a.length;LB.matiere.gerbes(c,x,y,L.a.map(q=>q[0]),0,L.r*1.25,Math.min(1,al*2.2),rgb,1.5*L.a.reduce((s,q)=>s+q[1],0)/n)}
/* poussière de bois soulevée par un choc */
function poudre(c,x,y,u,k,sd){if(u<0||u>1.1)return;LB.matiere.poussiere(c,x,y+8*k,u,120*k,70*k,sd,{dur:1.15,v:.5})}
const nuit=(c,k)=>{if(k>0){c.fillStyle='rgba(3,5,14,'+k+')';c.fillRect(-260,-60,W+520,H+120)}};   /* plus large que les ailes : image penchée par la caméra comprise */
/* la lanterne se charge : la lumière est bue, brève, sans grande étoile */
function charge(c,L,u,run){const k=w(u,0,run),f=1-w(u,run,run+.2);if(f<=0)return;const A=c.globalAlpha;for(let i=0;i<7;i++){const q=(k*1.8+i/7)%1,r=(1-q)*(66+18*(i%3))+7,a=i*2.4+q*3.6;c.globalAlpha=A*f*Math.sin(Math.PI*q);FX.virgule(c,L[0],L[1],r,r*.86,a,a+1.1,5,VIF[0],.7);FX.virgule(c,L[0],L[1],r,r*.86,a+.15,a+.95,2.3,VIF[2],.72)}c.globalAlpha=A*f;FX.foyer(c,L[0],L[1],7+11*sm(k),u*3,VIF);c.globalAlpha=A}
/* bouffées cuites d'avance, pendant la préparation d'une phase : TT, liste de jeux de tons */
const cuire=TT=>TT.forEach(T=>{for(let i=0;i<4;i++)bouffee(T,i)});
return{TAU,W,H,cl,sm,eo,w,lp,HZ,FEU,VIF,BRUN,sec,lisse,bouffee,brume,nuee,feu,tete:tete_,braises,bois,coup,corps,plie,rais,poudre,nuit,charge,cuire}})();
