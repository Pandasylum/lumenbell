/* ---------- OUT3 : outils des scènes spectaculaires du C3 (planche docs/planches/src-c3-spectacle, validée le 25 déc. 2026) ----------
   Tout est fonction du temps de la scène : aucune mémoire d'une image à l'autre. Les aplats de tout l'écran (nuit, bandes, voile) passent par geo : ailes comprises (LB.ailes), arène ou film (LB.cine). ---------- */
const OUT3=(()=>{
const {HZ:hz,cl:c1,sm:lis,eo:vif,w:fen,lp:mel,rais:rais_,bouffee:bouf,brume:brum,nuee:nue,poudre:poud,bois:gbois,corps:gcorps}=LB.grands,TAU_=Math.PI*2;
const piste=BN.FC.piste,bmp_=(v,a,b)=>v<=0||v>=a+b?0:v<a?lis(v/a):1-lis((v-a)/b),chocs=(v,L)=>L.reduce((z,[t,f])=>v<t?z:z+f*Math.exp(-(v-t)*6.5),0);
/* caméra : [temps, zoom, x, y] ; un quatrième terme 'c' coupe (le plan saute) */
const camera=K=>{const z=piste(K.map(k=>[k[0],Math.log(k[1]),k[4]])),x=piste(K.map(k=>[k[0],k[2],k[4]])),y=piste(K.map(k=>[k[0],k[3],k[4]]));return v=>[Math.exp(z(v)),x(v),y(v)]};
/* pose la caméra sur c, sans jamais montrer le bord du décor ; sec : secousse (px), coupée par le réglage */
const vise=(c,[z,x,y],v,sec)=>{const s=LB.access.get('shake')?sec||0:0;if(z>=1){x=Math.max(480/z,Math.min(960-480/z,x));y=Math.max(270/z,Math.min(540-270/z,y))}c.translate(480+Math.sin(v*83)*s,270+Math.cos(v*71)*s*.7);c.scale(z,z);c.translate(-x,-y)};
/* toute la toile : w, h en px ; k px par unité ; off : décalage du monde quand l'arène est élargie */
const geo=c=>{const v=c.canvas,w=LB.ailes.rw(v),h=v.height;return{w,h,k:h/540,off:(w-v.width)/2}};
const plein=(c,fn)=>{const G=geo(c);c.save();LB.ailes.raw(c);c.globalAlpha=1;c.globalCompositeOperation='source-over';fn(G);c.restore()},voile=(c,col)=>plein(c,G=>{c.fillStyle=col;c.fillRect(0,0,G.w,G.h)});
let TL={};LB.mem.set('c3-scenes',{uses:[],free(){for(const n in TL)LB.mem.zero(TL[n]);TL={}}});LB.mem.onLost(()=>{TL={}});
/* toile de travail à la taille de l'écran, vide ; pose(g) y met le repère de c */
const toile_=(n,c,k)=>{LB.mem.use('c3-scenes');const G=geo(c),o=TL[n]||(TL[n]=LB.mem.watch(document.createElement('canvas'))),w=Math.round(G.w*(k||1)),h=Math.round(G.h*(k||1));if(o.width!==w||o.height!==h){o.width=w;o.height=h}const g=o.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);return g};
/* la nuit, percée de lumières [x, y, rayon, force] dans le repère de c ; peinte au tiers, elle est floue */
const noir=(c,n,H_,col)=>{if(n<.01)return;const q=.34,M=c.getTransform(),off=geo(c).off,z=Math.hypot(M.a,M.b)*q,o=toile_('noir',c,q),A=o.canvas;o.fillStyle=col||'#03060b';o.fillRect(0,0,A.width,A.height);o.globalCompositeOperation='destination-out';for(const [x,y,r,k]of H_||[]){if(!(r>1)||!(k>0))continue;const X_=(M.a*x+M.e+off)*q,Y=(M.d*y+M.f)*q,g=o.createRadialGradient(X_,Y,0,X_,Y,r*z),f=Math.min(1,k);g.addColorStop(0,'rgba(0,0,0,'+f+')');g.addColorStop(.35,'rgba(0,0,0,'+f*.8+')');g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.fillRect(X_-r*z,Y-r*z,2*r*z,2*r*z)}
  plein(c,G=>{c.globalAlpha=n;c.drawImage(A,0,0,A.width,A.height,0,0,G.w,G.h)})};
const halo=(c,x,y,r,rgb,a)=>{if(a<.01)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(.35,'rgba('+rgb+','+a*.38+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
/* bandes de cinéma */
const bandes=(c,k)=>{if(k>0)plein(c,G=>{const h=G.h*.075*k;c.fillStyle='#000';c.fillRect(0,0,G.w,h);c.fillRect(0,G.h-h,G.w,h)})};
/* le Veilleur, à sa place, poussé de dx */
const veilleur=(c,v,p,o,dx)=>{c.save();c.translate(HXF+(dx||0),HYF);const r=LB.drawWatcher(c,0,0,p,v,Object.assign({fresh:1},o||{}));c.restore();return r&&r.lx!=null?[HXF+(dx||0)+r.lx,HYF+r.ly]:[HXF+60,HYF-200]};
/* un corps qui éclate : l'image de ce corps, coupée en morceaux (cellules autour de graines) ; chaque morceau part du centre du coup, tourne, tombe à sa place au sol et y reste, avec une tranche de bois clair */
const couper=(B,n,sd)=>{const P=[];for(let i=0;i<n;i++){let b=null,bd=-1;for(let k=0;k<12;k++){const q=[mel(B[0],B[2],hz(i*12+k,sd)),mel(B[1],B[3],hz(i*12+k,sd+1))],d=P.length?Math.min(...P.map(p=>Math.hypot(p[0]-q[0],p[1]-q[1]))):1;if(d>bd){bd=d;b=q}}P.push(b)}
  return P.map((p,i)=>{let L=[[B[0],B[1]],[B[2],B[1]],[B[2],B[3]],[B[0],B[3]]];P.forEach((q,j)=>{if(i===j)return;const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,nx=q[0]-p[0],ny=q[1]-p[1],R=[];for(let k=0;k<L.length;k++){const a=L[k],b=L[(k+1)%L.length],da=(a[0]-mx)*nx+(a[1]-my)*ny,db=(b[0]-mx)*nx+(b[1]-my)*ny;if(da<=0)R.push(a);if(da*db<0){const t=da/(da-db);R.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}L=R});
    /* bords en échardes, dans le fil du bois (vertical) */const Z=[];for(let k=0;k<L.length;k++){const a=L[k],b=L[(k+1)%L.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.max(1,Math.round(l/13));for(let j=0;j<m;j++){const t=j/m,h=(hz(i*31+k*7+j,sd+4)-.5)*(j?17:4);Z.push([a[0]+(b[0]-a[0])*t+h*.25,a[1]+(b[1]-a[1])*t+h*1.3])}}
    const g=L.reduce((z,q)=>[z[0]+q[0]/L.length,z[1]+q[1]/L.length],[0,0]);return{g,P:Z.map(q=>[q[0]-g[0],q[1]-g[1]]),r:Math.max(...Z.map(q=>Math.hypot(q[0]-g[0],q[1]-g[1])))}}).filter(z=>z.r>6)};
const chemin=(c,P)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()};
/* un morceau cuit : sa face, sa tranche (même découpe, trois bois), et ce qu'il en reste vu de loin (noir) */
const cuireMorceaux=(L,im,k,B)=>L.filter(z=>{const n=Math.ceil(z.r*2*k)+4,mk=fn=>{const e=document.createElement('canvas');e.width=e.height=n;const g=e.getContext('2d');g.setTransform(k,0,0,k,n/2,n/2);fn(g);return e};
  z.f=mk(g=>{chemin(g,z.P);g.clip();g.drawImage(im,-z.g[0]+B[0],-z.g[1]+B[1],im.width/k,im.height/k)});const D=z.f.getContext('2d').getImageData(0,0,n,n).data;let a=0;for(let i=3;i<D.length;i+=64)a+=D[i]>128?1:0;if(a*16/(n*n)<.1)return false;
  const t=col=>mk(g=>{g.setTransform(1,0,0,1,0,0);g.drawImage(z.f,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,n,n)});z.t=['#17110b','#6f5331','#b8935c'].map(t);z.n=n/k;return true});
const poserMorceau=(c,z,a,ep,noirci)=>{c.save();if(ep){const C=Math.cos(-a),S_=Math.sin(-a);c.rotate(a);z.t.forEach((e,i)=>{const o=ep*[1,.62,.28][i],x=.55*o,y=o;c.drawImage(e,x*C-y*S_-z.n/2,x*S_+y*C-z.n/2,z.n,z.n)});c.drawImage(z.f,-z.n/2,-z.n/2,z.n,z.n)}else{c.rotate(a);c.drawImage(z.f,-z.n/2,-z.n/2,z.n,z.n)}if(noirci>0){c.globalAlpha*=noirci;c.drawImage(z.t[0],-z.n/2,-z.n/2,z.n,z.n)}c.restore()};
/* où est l'œil du Cerf, d'après sa pose */
const oeilCerf=P=>{const C=Math.cos,Z=Math.sin,cp=C(P.pitch),sn=Z(P.pitch),a=P.pitch+P.neck,H=[120,-200],n0=[H[0]-238*cp+62*sn,H[1]-238*sn-62*cp],J=[n0[0]-84*C(a)+98*Z(a),n0[1]-84*Z(a)-98*C(a)],h=a+P.head;return[P.x+.84*(J[0]+P.bx-48*C(h)-45*Z(h)),P.y+.84*(J[1]+P.drop-48*Z(h)+45*C(h)),h]};
/* crête noire du premier plan, avec ses herbes */
const crete=(c,y,col,sd,v)=>{c.fillStyle=col;c.beginPath();c.moveTo(-460,760);const h=x=>y+9*Math.sin(x*.011+sd)+5*Math.sin(x*.031+sd*2);for(let x=-460;x<=1420;x+=20)c.lineTo(x,h(x));c.lineTo(1420,760);c.fill();c.beginPath();for(let i=0;i<190;i++){const x=-450+i*9.8+7*hz(i,sd),l=7+17*hz(i,sd+1),b=(hz(i,sd+2)-.5)*9+Math.sin(v*1.6+x*.02)*3;c.moveTo(x-1.8,h(x)+3);c.quadraticCurveTo(x+b*.3,h(x)-l*.6,x+b,h(x)-l);c.quadraticCurveTo(x+b*.3+1.4,h(x)-l*.5,x+2,h(x)+3)}c.fill()};
/* le lointain vient vers nous : g (0 à 1) grossit le fond autour de la lune (z fois), le héros et le boss gardent leur taille ; le sol devient une crête noire dans la brume */
const lointain=(c,T,g,z,dessin,o)=>{o=o||{};const zf=1+(z-1)*g,py=182+(o.dy==null?66:o.dy)*g;c.save();if(g>0){c.translate(708-(o.dx||0)*g,py);c.scale(zf,zf);c.translate(-708,-182)}dessin();c.restore();if(g<=0)return;
  c.save();c.globalAlpha=g;halo(c,708-(o.dx||0),py,118*zf*1.75,o.rgb||'222,236,226',.3);const G=c.createLinearGradient(0,300,0,500);G.addColorStop(0,'rgba(8,20,32,0)');G.addColorStop(1,'rgba(6,16,27,.92)');c.fillStyle=G;c.fillRect(-500,300,1960,460);nue(c,120,1100,500,74,1,T,8,o.br||['#1c3644','#3d6271','#8fb0b2'],.42);c.restore();
  c.save();c.globalAlpha=Math.min(1,g*1.6);c.translate(0,70*(1-g));crete(c,o.sol||486,o.col||'#050d16',3,T);c.restore()};
/* un corps du jeu (dessiné sur X) à contre-jour */
const contreJour=(fn,k,bord,nuit,li)=>{if(k<.02){fn();return}const c=X;gcorps(c,g=>{X=g;try{fn()}finally{X=c}},{sombre:k,nuit:nuit||'5,10,14',bord:[0,4,bord||'#f1ecc4',li==null?Math.min(1,k):li]})};
const coupeCam=L=>{/* L : suites [de, à, [[t,z,x,y]…]] ; chaque suite est un plan */const P=L.map(([a,b,K])=>[a,b,camera(K)]);return v=>{for(const [a,b,f]of P)if(v<b)return f(Math.max(a,v));return P[P.length-1][2](v)}};
/* poussière du sol */
const poud5=(c,x,y,u,k,sd)=>{if(u<=0||u>=1.3)return;const q=c1(u/1.3),A=c.globalAlpha;for(let i=0;i<9;i++){const a=(hz(i,sd)-.5)*2,d=(24+90*hz(i,sd+1))*k*vif(q),R=(26+36*hz(i,sd+2))*k*(.4+.9*vif(q));c.globalAlpha=A*.42*(1-lis(q));c.drawImage(bouf(['#3b3a26','#6d6a48','#a9a277'],i%3),x+a*d*1.5-R,y-(1-Math.abs(a))*d*.6-R*.8,2*R,1.5*R)}c.globalAlpha=A};
/* un œil dans le noir : amande verte, pupille, feu autour */
const yeux1=(c,x,y,s,k,v,g)=>{if(k<.02)return;halo(c,x,y,46+30*g,'150,220,80',.5*k);c.save();c.translate(x+Math.sin(v*1.7)*.8,y);c.rotate(.24*s);c.scale(1,k);for(const [z,col]of[[1,'#3f7a22'],[.82,'#9fe04e'],[.5,'#eaffb0']]){c.fillStyle=col;c.beginPath();c.moveTo(-11*z,0);c.quadraticCurveTo(0,-8*z,11*z,0);c.quadraticCurveTo(0,6.4*z,-11*z,0);c.fill()}c.fillStyle='#0b1a08';c.beginPath();c.ellipse(-1.2*s,0,1.5+.5*(1-g),5,0,0,TAU_);c.fill();c.restore()};
return{TAU_,piste,bmp_,chocs,camera,coupeCam,vise,geo,plein,voile,toile_,noir,halo,bandes,veilleur,couper,chemin,cuireMorceaux,poserMorceau,oeilCerf,crete,lointain,contreJour,poud5,yeux1}})();
