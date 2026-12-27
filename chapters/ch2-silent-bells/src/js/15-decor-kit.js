/* ---------- Trousse des décors du Chapitre II refaits (DK) ----------
   Planche validée par Kevin le 21 décembre 2026 : docs/planches/c2-fonds.html ; décision docs/decisions/2026-12-21-fonds-c2.md. Méthode : docs/decisions/2026-12-21-refonte-da.md.
   Une vraie lumière (la lune ou le grand miroir, froide ; la lanterne, chaude), de la matière au pinceau cuite dans les calques, des ombres portées, des plans séparés.
   Aides de dessin, calques posés au pixel, et les pièces reprises d'un décor à l'autre : lune, nuages, crêtes, houle, bordé, récif, navire, Phare de pierre, bois rompu, cloche pendue. */
const DK=(()=>{
const DA=LB.da,{TAU,cl,ez,lp,rn,lg,rect,cumulus}=DA,B=DA.brush,P=d=>new Path2D(d);
const AX=LB.ailes.X,XL=-AX,XR=W+AX,XW=W+2*AX,still=()=>LB.motion.reduced();
const pp=p=>{const t=new Path2D();p.forEach((q,i)=>i?t.lineTo(q[0],q[1]):t.moveTo(q[0],q[1]));t.closePath();return t};
const poly=(c,p,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<p.length;i++)i?c.lineTo(p[i][0],p[i][1]):c.moveTo(p[i][0],p[i][1]);c.closePath();c.fill()};
const line=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<p.length;i++)i?c.lineTo(p[i][0],p[i][1]):c.moveTo(p[i][0],p[i][1]);c.stroke()};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,k)=>{const x=hx(a),y=hx(b);k=cl(k);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const ton=(pal,k)=>k<.5?mix(pal[0],pal[1],k*2):mix(pal[1],pal[2],k*2-1);          /* pal = [ombre, moyen, clair], k de 0 à 1 */
/* calques de combat, par phase (comme DEC : libérés hors de la phase) */
const SCN={s:'p2',c:'p1',r:'p3'};
function put(c,id,fn,y0,y1,x0,x1){const k=SC;y0=y0||0;y1=y1||H;x0=Math.floor((x0||0)*k)/k;x1=x1||W;if(!x0&&x1===W)return bande(c,id,fn,y0,y1,XL,XR);
  const e=DA2.plane(SCN[id[0]],'n-'+id,k,()=>LB.cacheLayer(x1-x0,y1,q=>{q.translate(-x0,0);fn(q)},{k,y0}));pose(c,e,x0+(x0<W/2?-AX:AX),Math.floor(y0*k)/k,k)}
/* un calque cuit à l'échelle de l'écran se pose au pixel près : simple copie, sans rééchantillonnage (la pose à une fraction de pixel coûte plusieurs fois plus) ; sous un zoom de caméra, pose ordinaire */
const GT=CanvasRenderingContext2D.prototype.getTransform,ST=CanvasRenderingContext2D.prototype.setTransform;   // le vrai repère : celui du jeu cache le décalage des ailes, qui tombe entre deux pixels
function pose(c,e,x,y,k){const t=GT.call(c);if(!t.b&&!t.c&&Math.abs(t.a-k)<1e-4&&Math.abs(t.d-k)<1e-4){const X=Math.round(x*k+t.e),Y=Math.round(y*k+t.f),l=c.imageSmoothingEnabled;ST.call(c,1,0,0,1,0,0);c.imageSmoothingEnabled=false;for(const [a,b,w,h] of pleins(e))c.drawImage(e,a,b,w,h,X+a,Y+b,w,h);c.imageSmoothingEnabled=l;ST.call(c,t)}else c.drawImage(e,x,y,e.width/k,e.height/k)}
/* fenêtre rectangulaire alignée sur les pixels : un bord à une fraction de pixel ferait passer tout ce qu'elle contient par un masque lissé */
function fenetre(c,x,y,w,h){const t=GT.call(c);c.beginPath();if(t.b||t.c)c.rect(x,y,w,h);else{ST.call(c,1,0,0,1,0,0);const a=Math.floor(x*t.a+t.e),b=Math.floor(y*t.d+t.f);c.rect(a,b,Math.ceil((x+w)*t.a+t.e)-a,Math.ceil((y+h)*t.d+t.f)-b);ST.call(c,t)}c.clip()}
/* rectangles peints d'un calque (cases de 32 px, une de marge) : le vide transparent n'est plus posé. Calculé une fois par calque, sur une copie réduite */
const PLN=new WeakMap();function pleins(e){let L=PLN.get(e);if(L&&L.w===e.width&&L.h===e.height)return L;const N=32,Q=4,cw=Math.ceil(e.width/N),ch=Math.ceil(e.height/N),m=document.createElement('canvas');m.width=cw*Q;m.height=ch*Q;const q=m.getContext('2d',{willReadFrequently:true});q.imageSmoothingQuality='high';q.drawImage(e,0,0,e.width*Q/N,e.height*Q/N);const D=q.getImageData(0,0,cw*Q,ch*Q).data,O=new Uint8Array(cw*ch);m.width=m.height=0;
  for(let y=0;y<ch*Q;y++)for(let x=0;x<cw*Q;x++)if(D[(y*cw*Q+x)*4+3]){const a=x/Q|0,b=y/Q|0;for(let v=Math.max(0,((y-1)/Q)|0);v<=Math.min(ch-1,((y+1)/Q)|0);v++)for(let u=Math.max(0,((x-1)/Q)|0);u<=Math.min(cw-1,((x+1)/Q)|0);u++)O[v*cw+u]=1;O[b*cw+a]=1}
  L=[];const pris=new Uint8Array(cw*ch);for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){if(!O[y*cw+x]||pris[y*cw+x])continue;let w=1;while(x+w<cw&&O[y*cw+x+w]&&!pris[y*cw+x+w])w++;let h=1;for(;y+h<ch;h++){let ok=1;for(let u=x;u<x+w;u++)if(!O[(y+h)*cw+u]||pris[(y+h)*cw+u]){ok=0;break}if(!ok||(x&&O[(y+h)*cw+x-1]&&!pris[(y+h)*cw+x-1])||(x+w<cw&&O[(y+h)*cw+x+w]&&!pris[(y+h)*cw+x+w]))break}
    for(let v=y;v<y+h;v++)pris.fill(1,v*cw+x,v*cw+x+w);L.push([x*N,y*N,Math.min(w*N,e.width-x*N),Math.min(h*N,e.height-y*N)])}
  L.w=e.width;L.h=e.height;PLN.set(e,L);return L}
const SPR={};const spr=(id,w,h,fn,k)=>SPR[id]||(SPR[id]=LB.cacheLayer(w,h,fn,{k:k||1.5}));
const puff=rgb=>spr('p'+rgb,64,32,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(.5,'rgba('+rgb+',.42)');g.addColorStop(1,'rgba('+rgb+',0)');c.scale(1,.5);c.fillStyle=g;c.fillRect(0,0,64,64)},1);
/* brume basse qui dérive : [y, largeur, vitesse, opacité] */
function brumes(c,L,rgb,t,x0,x1){const sp=puff(rgb);x0=x0==null?XL:x0;x1=x1==null?XR:x1;const o=c.globalAlpha;for(let i=0;i<L.length;i++){const [y,w,v,a]=L[i],span=x1-x0+w*1.4;for(let j=0;j<2;j++){const x=x0-w*1.2+(((i*.37+j*.5)*span+t*v)%span+span)%span;c.globalAlpha=o*a;c.drawImage(sp,x,y-w*.1,w,w*.2)}}c.globalAlpha=o}
/* lune à la gouache : disque mat, mers peintes, bord clair, une lueur courte (pas de halo) */
function lune(c,x,y,R,cols,o){o=o||{};if(o.lueur!==0){const g=c.createRadialGradient(x,y,R*.9,x,y,R*1.75);g.addColorStop(0,'rgba('+(o.rgb||'150,226,206')+','+(o.lueur||.3)+')');g.addColorStop(1,'rgba('+(o.rgb||'150,226,206')+',0)');c.fillStyle=g;c.fillRect(x-R*2,y-R*2,R*4,R*4)}
  const m=new Path2D();m.arc(x,y,R,0,TAU);c.fillStyle=lg(c,0,y-R,0,y+R,[[0,cols[0]],[.55,cols[1]],[1,cols[2]]]);c.fill(m);c.save();c.clip(m);
  [[-.4,-.3,.34,.24,.3],[-.1,-.52,.2,.12,0],[.3,-.2,.26,.2,.5],[-.52,.22,.2,.26,.1],[.05,.28,.3,.17,-.2],[.5,.34,.18,.22,.4],[-.18,.62,.24,.1,0],[.62,-.12,.1,.16,0]].forEach(([a,b,w,h,q],i)=>{c.fillStyle='rgba('+(o.mer||'62,132,130')+','+(i%2?.2:.27)+')';c.beginPath();c.ellipse(x+a*R,y+b*R,w*R,h*R,q,0,TAU);c.fill()});
  B(c,null,[x-R,y-R,2*R,2*R],Math.round(R*.8),'rgba(244,255,248,.13)',9,-.35,R*.36,R*.06);B(c,null,[x-R,y,2*R,R],Math.round(R*.45),'rgba('+(o.mer||'62,132,130')+',.13)',19,-.35,R*.4,R*.065);
  c.strokeStyle='rgba(250,255,250,.8)';c.lineWidth=Math.max(1.4,R*.02);c.beginPath();c.arc(x,y,R-c.lineWidth/2,3.4,5.9);c.stroke();c.restore()}
/* nuage cuit, base fondue */
const nuage=(id,cols,seed,L)=>spr('nu'+id,360,120,q=>{cumulus(q,180,82,300,66,seed,cols[0],cols[1],cols[2],L||[400,-60]);q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,48,0,80,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,48,360,72)});
/* crête éclairée d'un côté : versant clair, versant moyen, versant d'ombre. s = 1 : lumière à droite */
function crete(c,x0,x1,base,amp,seed,cols,s,bas){const r=rn(seed),p=new Path2D();let x=x0,y=base;p.moveTo(x0,bas);p.lineTo(x0,y);while(x<x1){const st=26+r()*54,ny=base+(r()-.62)*amp*2.4;p.quadraticCurveTo(x+st*.5,(y+ny)/2+(r()-.4)*9,x+st,ny);x+=st;y=ny}p.lineTo(x+4,bas);p.closePath();
  c.save();c.fillStyle=cols[0];c.fill(p);c.clip(p);c.save();c.translate(-s*amp*.6,amp*.24);c.fillStyle=cols[1];c.fill(p);c.restore();c.save();c.translate(-s*amp*1.6,amp*.8);c.fillStyle=cols[2];c.fill(p);c.restore();
  B(c,null,[x0,base-amp,x1-x0,amp*3],Math.round((x1-x0)/22),'rgba(220,255,240,.08)',seed*3,.5,amp*1.4,3);c.strokeStyle=cols[3];c.lineWidth=1.6;c.stroke(p);c.restore()}
/* une bande d'un calque, à sa place exacte, ailes comprises : ne garder que ce qui n'est pas troué ni caché */
function bande(c,id,fn,y0,y1,xa,xb){const k=SC;xa=Math.floor(xa*k)/k;const e=DA2.plane(SCN[id[0]],'n-'+id,k,()=>LB.cacheLayer(xb-xa,y1,q=>{q.translate(-xa,0);fn(q)},{k,y0}));pose(c,e,xa,Math.floor(y0*k)/k,k)}
/* la mer : rangs de houle en aplats, crêtes pointues qui avancent ; la lune se pose sur les crêtes de son chemin. Rien n'est créé par image.
   o = {x0,x1,y0 horizon,y1 bas,n rangs,far,mid,near tons,amp,lam:[loin,près],v vitesse,lune:{x,w:[loin,près],rgb,a},cr couleur des crêtes} */
const COLS=new Map();
/* va, vb : bornes de la vue ; chaque rang n'est rempli que jusque sous le rang suivant, qui le couvre */
function houle(c,t,o,va,vb){const n=o.n;va=va==null?o.x0:Math.max(o.x0,va);vb=vb==null?o.x1:Math.min(o.x1,vb);const RY=i=>{const d=Math.pow(i/(n-1),1.7);return o.y0+(o.y1-o.y0)*d*.94+1+(.5+d*(o.amp||9))*.22+2};let T=COLS.get(o);if(!T){T=[];for(let i=0;i<n;i++)T.push(ton([o.near,o.mid,o.far],1-Math.pow(i/(n-1),.7)));COLS.set(o,T)}
  c.lineCap='round';
  for(let i=0;i<n;i++){const u=i/(n-1),d=Math.pow(u,1.7),y=o.y0+(o.y1-o.y0)*d*.94+1,A=(.5+d*(o.amp||9)),lam=o.lam[0]+(o.lam[1]-o.lam[0])*d,ph=t*(o.v||.5)*(1.3-.6*d)*(i%2?1:.8)+i*1.9,st=lam/7,bob=Math.sin(t*.9+i*1.3)*A*.22;
    const xa=o.x0+Math.max(0,Math.floor((va-o.x0)/st)-1)*st,xb=vb+st*2,bas=i<n-1?Math.min(o.y1+2,RY(i+1)):o.y1+2;c.fillStyle=T[i];c.beginPath();c.moveTo(xa,bas);
    const f=x=>{const k=x/lam*Math.PI+ph;return y+bob-A*(1-Math.pow(Math.abs(Math.sin(k)),.8))*(.62+.38*Math.sin(x*.0071+i*2.1+t*.13))};
    let xe=xa;for(let x=xa;x<=Math.min(xb,o.x1+st);x+=st){c.lineTo(x,f(x));xe=x}c.lineTo(xe,bas);c.fill();
    /* crêtes : une lame claire, plus vive sur le chemin de lune */
    const m0=Math.ceil((Math.max(o.x0,va-lam)/lam*Math.PI+ph)/Math.PI),m1=Math.floor((Math.min(o.x1,vb+lam)/lam*Math.PI+ph)/Math.PI),Lu=o.lune;
    for(let m=m0;m<=m1;m++){const x=(m*Math.PI-ph)/Math.PI*lam,yy=f(x);let k=0;if(Lu){const w=Lu.w[0]+(Lu.w[1]-Lu.w[0])*d;k=cl(1-Math.abs(x-Lu.x)/w)}
      const l=lam*(.2+.2*k),h=1+A*(.16+.3*k)*(.7+.3*Math.sin(t*2.1+m*2.3+i));c.fillStyle=k>.05?'rgba('+Lu.rgb+','+(.22+Lu.a*k)+')':o.cr;c.beginPath();c.moveTo(x-l,yy+A*.5+h*.3);c.quadraticCurveTo(x-l*.2,yy-.4,x,yy-.2);c.quadraticCurveTo(x+l*.2,yy-.2,x+l,yy+A*.5+h*.3);c.quadraticCurveTo(x,yy+h*1.1,x-l,yy+A*.5+h*.3);c.fill()}}
  if(o.lune){const Lu=o.lune;c.fillStyle='rgba('+Lu.rgb+',1)';const g=c.globalAlpha;for(let i=0;i<(Lu.n||26);i++){const q=(i*.618)%1,d=q*q,y=o.y0+2+d*(o.y1-o.y0)*.94,w=Lu.w[0]+(Lu.w[1]-Lu.w[0])*d,x=Lu.x+(((i*.377)%1)-.5)*w*1.7+Math.sin(t*.8+i*2)*4,b=Math.sin(t*1.9+i*1.7);if(b<-.35)continue;const l=(4+d*30)*(.6+.4*b),h=.7+d*2.2;c.globalAlpha=g*Lu.a*(.35+.5*b);c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-h,x+l,y);c.quadraticCurveTo(x,y+h,x-l,y);c.fill()}c.globalAlpha=g}}
/* bordé : planches longues, même principe, avec fil du bois et clous. o.dy(x) : courbure de la virure */
function borde(c,clip,box,seed,o){const r=rn(seed),[x0,y0,w,h]=box;c.save();if(clip)c.clip(clip);rect(c,x0,y0-20,w,h+40,o.joint);const D=o.dy||(()=>0);
  for(let y=y0-(o.dy?o.h*2:0);y<y0+h+(o.dy?o.h*2:0);y+=o.h){let x=x0-r()*o.w[1];while(x<x0+w){const sw=o.w[0]+r()*(o.w[1]-o.w[0]),jit=(r()-.5)*(o.jeu||.2),N=Math.max(1,Math.round(sw/46));
      for(let i=0;i<N;i++){const a=x+1+(sw-2)*i/N,b=x+1+(sw-2)*(i+1)/N+(i<N-1?.6:0),mx=(a+b)/2,my=y+o.h/2+D(mx);let k=o.lum(mx,my)+jit,col=ton(o.pal,cl(k));const ch=o.chaud?o.chaud(mx,my):0;if(ch>.02)col=mix(col,ton(o.palC,cl(ch+jit*.5)),cl(ch*1.25));
        c.fillStyle=col;c.beginPath();c.moveTo(a,y+.9+D(a));c.lineTo(b,y+.9+D(b));c.lineTo(b,y+o.h-.7+D(b));c.lineTo(a,y+o.h-.7+D(a));c.closePath();c.fill();
        c.strokeStyle=ch>.12?'rgba(255,216,150,'+(.1+ch*.4)+')':'rgba('+o.lis+','+(.06+cl(k)*.34)+')';c.lineWidth=1.1;c.beginPath();c.moveTo(a,y+1.5+D(a));c.lineTo(b,y+1.5+D(b));c.stroke()}
      c.lineCap='round';for(let i=0;i<Math.round(sw/26);i++){const a=x+4+r()*(sw-30),yy=y+4+r()*(o.h-8),l=12+r()*34;c.strokeStyle=r()<.7?'rgba(2,8,12,.3)':'rgba('+o.lis+',.1)';c.lineWidth=.7+r()*1.1;c.beginPath();c.moveTo(a,yy+D(a));c.quadraticCurveTo(a+l/2,yy+D(a+l/2)+(r()-.5)*2,Math.min(x+sw-3,a+l),yy+D(a+l));c.stroke()}
      for(const a of[x+4,x+sw-6]){c.fillStyle='rgba(2,8,12,.7)';c.fillRect(a,y+o.h*.28+D(a),2,2);c.fillRect(a,y+o.h*.68+D(a),2,2);c.fillStyle='rgba('+o.lis+',.18)';c.fillRect(a,y+o.h*.28-.8+D(a),2,.8)}
      x+=sw}}
  c.restore()}
/* sol en fuite, planche par planche ou dalle par dalle : lum(x, y) donne le ton ; V point de fuite, ys rangées, pas largeur au bas de l'écran */
function solFuite(c,V,ys,pas,seed,o){const r=rn(seed),yb=H,fx=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(yb-V[1]),n=Math.ceil((XW/2+60)*((yb-V[1])/(ys[0]-V[1]))/pas)+1;
  c.save();rect(c,XL-10,ys[0],XW+20,ys[ys.length-1]-ys[0],o.joint);
  for(let i=-n;i<=n;i++){const dec=o.bois?r():0,xb=V[0]+i*pas;
    const cuts=[];if(o.bois){let y=ys[0];const L=[];L.push(y);y+=(10+dec*52);while(y<ys[ys.length-1]-10){L.push(y);y+=(y-V[1])*(.42+r()*.4)}L.push(ys[ys.length-1]);for(let j=0;j<L.length-1;j++)cuts.push([L[j],L[j+1],0])}else for(let j=0;j<ys.length-1;j++)cuts.push([ys[j],ys[j+1],(j%2)*.5]);
    for(const [ya,yz,sh] of cuts){const a=fx(xb+sh*pas,ya),b=fx(xb+(1+sh)*pas,ya),d=fx(xb+(1+sh)*pas,yz),e=fx(xb+sh*pas,yz),mx=(a+b+d+e)/4,my=(ya+yz)/2;if(mx<XL-90||mx>XR+90)continue;
      const jit=(r()-.5)*(o.jeu||.16),N=o.bois?Math.max(1,Math.round((yz-ya)/16)):1,lw=.7+(my-V[1])*.004;
      for(let q=0;q<N;q++){const y1=ya+(yz-ya)*q/N,y2=ya+(yz-ya)*(q+1)/N,U=y=>(y-ya)/(yz-ya),A=a+(e-a)*U(y1),Bb=b+(d-b)*U(y1),D=b+(d-b)*U(y2),E=a+(e-a)*U(y2),m=(A+Bb+D+E)/4,y=(y1+y2)/2,k=o.lum(m,y)+jit,ch=o.chaud?o.chaud(m,y):0;let col=ton(o.pal,cl(k));if(ch>.02)col=mix(col,ton(o.palC,cl(ch+jit*.6)),cl(ch*1.2));
        poly(c,[[A+lw,y1+(q?-.4:.8)],[Bb-lw,y1+(q?-.4:.8)],[D-lw,y2-(q<N-1?0:.8)],[E+lw,y2-(q<N-1?0:.8)]],col)}
      const k0=o.lum(mx,ya),h0=o.chaud?o.chaud(mx,ya):0;c.strokeStyle=h0>.12?'rgba(255,220,156,'+(.14+h0*.45)+')':'rgba('+o.lis+','+(.06+.4*cl(k0))+')';c.lineWidth=1.1;c.beginPath();c.moveTo(a+lw+.6,ya+1.3);c.lineTo(b-lw-.6,ya+1.3);c.stroke();
      if(o.bois){for(let q=0;q<3;q++){const u=.15+r()*.7,v0=r()*.6,v1=v0+.2+r()*.3,X=(u,v)=>(a+(b-a)*u)*(1-v)+(e+(d-e)*u)*v;c.strokeStyle='rgba(2,8,12,.26)';c.lineWidth=.8;c.beginPath();c.moveTo(X(u,v0),ya+(yz-ya)*v0);c.lineTo(X(u,Math.min(.96,v1)),ya+(yz-ya)*Math.min(.96,v1));c.stroke()}
        c.fillStyle='rgba(2,8,12,.75)';c.fillRect(a+(b-a)*.22,ya+3,1.8,1.4);c.fillRect(a+(b-a)*.74,ya+3,1.8,1.4)}}}
  c.restore()}
return{DA,TAU,cl,ez,lp,rn,lg,rect,cumulus,B,P,AX,XL,XR,XW,still,pp,poly,line,mix,ton,put,bande,fenetre,spr,puff,brumes,lune,nuage,crete,houle,borde,solFuite};
})();
/* bois rompu de tout premier plan : E = arête du haut (de gauche à droite), virures parallèles, tranche claire à facettes ; pal = [ombre, moyen, clair] */
DK.rompu=(c,F,E,o)=>{const {B,rn,cl,pp,poly,line,ton,TAU}=DK,{pal,lis,seed}=o,r=rn(seed),h=o.h||17,p=pp(F),a=E[0],z=E[E.length-1],m=o.pente==null?(z[1]-a[1])/(z[0]-a[0])*.55:o.pente,x0=Math.min(...F.map(q=>q[0])),x1=Math.max(...F.map(q=>q[0])),yA=Math.min(...E.map(q=>q[1]-m*(q[0]-a[0]))),Y=(x,i)=>yA+m*(x-a[0])+i*h,n=Math.ceil((H+20-yA+Math.abs(m)*(x1-x0))/h);
  c.save();c.fillStyle=pal[0];c.fill(p);c.clip(p);
  for(let i=0;i<n;i++){let x=x0-r()*60;while(x<x1){const w=70+r()*90,b=Math.min(x+w,x1+4),k=(o.k||.3)*(1-i/n*.55)+(r()-.5)*.13,P4=[[x,Y(x,i)],[b,Y(b,i)],[b,Y(b,i+1)],[x,Y(x,i+1)]];poly(c,P4,ton(pal,cl(k)));poly(c,[[x,Y(x,i)],[b,Y(b,i)],[b,Y(b,i)+h*.3],[x,Y(x,i)+h*.3]],ton(pal,cl(k+.13)));poly(c,[[x,Y(x,i)+h*.72],[b,Y(b,i)+h*.72],[b,Y(b,i+1)],[x,Y(x,i+1)]],ton(pal,cl(k-.12)));
      if(r()<.6){const j=r()<.5,u=x+r()*w*.7,q=h*(.25+r()*.55),l=14+r()*34;line(c,[[u,Y(u,i)+q],[u+l*.5,Y(u+l*.5,i)+q+1.2],[u+l,Y(u+l,i)+q]],j?'rgba(2,8,12,.45)':'rgba('+lis+',.2)',1.1)}
      line(c,[[b,Y(b,i)],[b,Y(b,i+1)]],'rgba(2,7,10,.9)',1.8);for(const u of[x+6,b-7])for(const q of[.3,.72]){const v=Y(u,i)+h*q;c.fillStyle='#03090c';c.beginPath();c.arc(u,v,1.7,0,TAU);c.fill();c.fillStyle='rgba('+lis+',.45)';c.beginPath();c.arc(u-.5,v-.6,.7,0,TAU);c.fill()}x=b}
    line(c,[[x0,Y(x0,i+1)],[x1,Y(x1,i+1)]],'rgba(2,7,10,.95)',2);line(c,[[x0,Y(x0,i+1)+1.7],[x1,Y(x1,i+1)+1.7]],'rgba('+lis+',.16)',1)}
  B(c,p,[x0,yA-20,x1-x0,H+20-yA],Math.round((x1-x0)*.16),'rgba(2,8,12,.26)',seed+4,Math.atan(m),46,4.2);B(c,p,[x0,yA-20,x1-x0,H+20-yA],Math.round((x1-x0)*.09),'rgba('+lis+',.09)',seed+5,Math.atan(m),40,3.6);
  /* tranche rompue : chaque pan prend son ton selon sa pente */
  const e=o.ep||8;for(let i=0;i<E.length-1;i++){const [a,b]=E[i],[d,f]=E[i+1],q=cl(.62-(f-b)/(d-a)*.3*(o.s||1));poly(c,[[a,b],[d,f],[d-1,f+e*(.7+r()*.5)],[a+1,b+e*(.7+r()*.5)]],ton(pal,q*(o.kt||.9)))}
  c.restore();line(c,E,'rgba('+lis+',.7)',1.5)};
/* cloche pendue de la cale : même rouille que l'Ancien, en pans qui tournent autour de l'axe ; s = côté de la lumière */
DK.pendue=(c,s,seed)=>{const {B,rn,cl,pp,poly,line,ton,TAU}=DK,r=rn(seed),RO=['#17171a','#5e3c2d','#a57652'],w=y=>y<6?6+y*1.5:15+9*Math.pow((y-6)/38,2.2)+(y-6)*.09,Yh=44,N=9,ed=u=>Yh+Math.sqrt(Math.max(0,1-u*u))*4.5;
  const cote=u=>{const L=[];for(let i=0;i<=10;i++){const y=Yh*i/10;L.push([u*w(y),y+Math.sqrt(Math.max(0,1-u*u))*4.5*i/10])}return L};
  c.strokeStyle='#0d0b0d';c.lineWidth=5.4;c.beginPath();c.arc(0,-3,5.4,Math.PI,0);c.stroke();c.strokeStyle='#7a5844';c.lineWidth=2.6;c.stroke();
  c.fillStyle='#08080a';c.beginPath();c.ellipse(0,Yh,w(Yh),4.8,0,0,TAU);c.fill();c.fillStyle='#120d0d';c.beginPath();c.arc(0,Yh+7,4.6,0,TAU);c.fill();c.fillStyle='#6b4534';c.beginPath();c.arc(s*1.2,Yh+5.8,2.2,0,TAU);c.fill();
  const T=[...cote(-1)];for(let i=1;i<=16;i++){const u=-1+i/8;T.push([u*w(Yh),ed(u)-(i%5===2?3.4:i%4===1?1.6:0)])}T.push(...cote(1).reverse());const p=pp(T);
  c.fillStyle=RO[0];c.fill(p);c.save();c.clip(p);
  for(let i=0;i<N;i++){const u0=-1+2*i/N,u1=u0+2/N+.02,a=(u0+u1)/2*s,k=cl(.4+.5*Math.sin((a+.12)*1.5)-(a>.82?.22:0)+(r()-.5)*.09);poly(c,[...cote(u0),...cote(u1).reverse()],ton(RO,k))}
  B(c,null,[-28,0,56,50],22,'rgba(206,112,58,.24)',seed+1,1.55,13,2.6);B(c,null,[-28,0,56,50],20,'rgba(8,8,12,.3)',seed+2,1.55,15,2.2);B(c,null,[-26,4,52,40],6,'rgba(104,160,142,.5)',seed+3,1.57,12,1.7);
  for(const y of[13,36]){for(const [d,col,l]of[[0,'rgba(6,6,8,.75)',3.4],[-1.2,'rgba(196,142,100,.55)',1.1]]){c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.ellipse(0,y+d,w(y),4.5*y/Yh,0,0,Math.PI);c.stroke()}}
  c.restore();c.strokeStyle='rgba(8,8,10,.85)';c.lineWidth=1.3;c.stroke(p);line(c,cote(s).map(([x,y])=>[x-s*.6,y]),'rgba('+(s>0?'255,206,146':'176,232,214')+',.75)',1.5)};
/* ---------- le Phare de pierre (dessin A17 : même silhouette, sommet vide, joug sans cloche), redessiné en volume ----------
   Repère : pied en (0,0), fût ±70 à ±46, galerie à -250, beffroi, toit, flèche à -412. o = {pal:[ombre, moyen, clair], rim, jo joint, s côté de la lumière (1 droite), toit, bois, brume:[rgb,a bas,a haut], epave} */
DK.phare=(c,o)=>{const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),{TAU,cl,rn,lg,B,P,poly,ton}=DK,r=rn(o.seed||12),s=o.s||1,pal=o.pal,TL=s*.95,
  w=y=>70+(46-70)*(-y/250),e=y=>10*(-y/250),X=(th,y,k)=>(k||1)*w(y)*Math.sin(th),Y=(th,y)=>y-e(y)*Math.cos(th);
  const lum=th=>cl(.5+.55*Math.cos(th-TL)-.12+(Math.abs(th)>1.25&&th*s<0?.1:0));
  c.save();c.lineCap='round';c.lineJoin='round';
  /* épave prise dans les fondations, derrière le pied : coque brisée en volume */
  /* elle est échouée à côté de la tour, jamais dedans : o.epave = [décalage, hauteur] */
  if(o.epave&&!o.nu){const bo=o.bois,[ex,ey]=o.epave.length?o.epave:[56,2];c.save();c.translate(ex,ey);c.save();c.translate(62,8);c.rotate(-.36);
    const HP=P('M-34 -2Q10 -44 96 -46L122 -58L116 -36L128 -30L112 -20Q70 16 -20 16Z');c.fillStyle=bo[0];c.fill(HP);c.save();c.clip(HP);
    for(let i=0;i<6;i++){const y=-44+i*10;c.fillStyle=ton(bo,.75-i*.13);c.beginPath();c.moveTo(-40,y+34);c.quadraticCurveTo(20,y+4,130,y-8);c.lineTo(130,y+1);c.quadraticCurveTo(20,y+13,-40,y+43);c.fill();c.strokeStyle='rgba(4,8,14,.6)';c.lineWidth=1.4;c.beginPath();c.moveTo(-40,y+43);c.quadraticCurveTo(20,y+13,130,y+1);c.stroke()}
    B(c,null,[-34,-58,160,74],36,'rgba(4,8,14,.24)',5,-.3,30,3);c.restore();c.strokeStyle=o.rim;c.globalAlpha=.7;c.lineWidth=1.5;c.stroke(P('M-34 -2Q10 -44 96 -46L122 -58'));c.globalAlpha=1;
    for(const x of[24,52,80]){c.strokeStyle=bo[0];c.lineWidth=5;c.beginPath();c.moveTo(x,-34-x*.1);c.quadraticCurveTo(x+4,-56,x+14,-66-x*.1);c.stroke();c.strokeStyle=ton(bo,.8);c.lineWidth=1.3;c.stroke()}
    c.restore();
    c.strokeStyle=bo[0];c.lineWidth=7;c.beginPath();c.moveTo(108,-24);c.lineTo(134,-152);c.stroke();c.strokeStyle=ton(bo,.8);c.lineWidth=1.8;c.beginPath();c.moveTo(110,-28);c.lineTo(135.5,-150);c.stroke();
    c.strokeStyle=bo[0];c.lineWidth=5;c.beginPath();c.moveTo(108,-102);c.lineTo(156,-120);c.stroke();c.strokeStyle=ton(bo,.7);c.lineWidth=1.3;c.beginPath();c.moveTo(109,-104);c.lineTo(156,-121.5);c.stroke();
    c.fillStyle=ton(bo,.45);c.fill(P('M112 -101L150 -115Q156 -92 146 -74L138 -84L134 -62L124 -78L118 -66Z'));c.fillStyle=ton(bo,.85);c.globalAlpha=.5;c.fill(P('M134 -109L150 -115Q156 -92 146 -74L142 -80Q146 -96 134 -109Z'));c.globalAlpha=1;c.restore();if(o.seul){c.restore();return}}   /* o.seul : l'épave sans la tour ; o.nu : la tour sans l'épave (elle tangue, 83-cine-houle.js) */
  /* ---- fût : pierres une à une sur le cylindre ---- */
  const H0=250,N=17,fut=new Path2D();fut.moveTo(-70,0);fut.lineTo(-46,-H0);fut.quadraticCurveTo(0,-H0-20,46,-H0);fut.lineTo(70,0);fut.quadraticCurveTo(0,8,-70,0);
  c.fillStyle=o.jo;c.fill(fut);c.save();c.clip(fut);
  for(let i=0;i<N;i++){const y0=-H0*i/N,y1=-H0*(i+1)/N;let th=-1.62-(i%2)*.22-r()*.1;while(th<1.6){const dt=.34+r()*.2,a=th+.02,b=th+dt-.02,m=(a+b)/2,k=lum(m)+(r()-.5)*.2-(i<3?.07*(3-i):0);
      c.fillStyle=ton(pal,k);c.beginPath();c.moveTo(X(a,y0),Y(a,y0)-.8);c.lineTo(X(m,y0),Y(m,y0)-.8);c.lineTo(X(b,y0),Y(b,y0)-.8);c.lineTo(X(b,y1),Y(b,y1)+.8);c.lineTo(X(m,y1),Y(m,y1)+.8);c.lineTo(X(a,y1),Y(a,y1)+.8);c.closePath();c.fill();
      c.strokeStyle='rgba('+o.lis+','+(.06+.42*cl(k)*cl(k))+')';c.lineWidth=1;c.beginPath();c.moveTo(X(a,y1),Y(a,y1)+1.4);c.lineTo(X(m,y1),Y(m,y1)+1.4);c.lineTo(X(b,y1),Y(b,y1)+1.4);c.stroke();th+=dt}}
  B(c,null,[-70,-250,140,250],70,'rgba('+o.lis+',.07)',21,1.45,34,4);B(c,null,[s>0?-70:0,-250,70,250],60,'rgba(3,10,18,.16)',23,1.5,40,6);
  B(c,null,[-72,-46,144,50],46,o.mousse||'rgba(40,110,92,.3)',25,1.5,20,4.5);
  /* coulures sous la galerie */
  for(let i=0;i<9;i++){const x=-42+r()*84;c.strokeStyle='rgba(3,10,18,.2)';c.lineWidth=2+r()*3;c.beginPath();c.moveTo(x,-246);c.lineTo(x*1.08,-246+30+r()*60);c.stroke()}
  c.restore();
  /* baies : embrasure épaisse, noir au fond */
  [[-14,-186,1],[10,-116,1.12]].forEach(([x,y,k])=>{c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=ton(pal,.3);c.fill(P('M-11 20V0Q0 -18 11 0V20Z'));c.fillStyle='#04090f';c.fill(P('M-7 19V1Q0 -12 7 1V19Z'));c.fillStyle=ton(pal,.85);c.fill(P(s>0?'M-7 19V1Q-6 -4 -3 -7L-3 19Z':'M7 19V1Q6 -4 3 -7L3 19Z'));c.fillStyle=ton(pal,.9);c.fillRect(-12,19,24,3.4);c.fillStyle='rgba(3,8,14,.5)';c.fillRect(-12,22.4,24,2.4);c.restore()});
  c.strokeStyle=o.rim;c.lineWidth=2;c.globalAlpha=.85;c.beginPath();c.moveTo(s*69,-1);c.lineTo(s*45.4,-H0);c.stroke();c.globalAlpha=1;
  /* porte : voussoirs, marches */
  {c.fillStyle=ton(pal,.42);c.fill(P('M-29 3V-42Q0 -84 29 -42V3Z'));for(let i=0;i<9;i++){const a=Math.PI*(1-i/8),x=Math.cos(a)*24,y=-44-Math.sin(a)*24;c.save();c.translate(x,y);c.rotate(Math.PI/2-a);c.fillStyle=ton(pal,cl(.45+.4*s*Math.cos(a)));c.fillRect(-4.2,-5,8.4,10);c.restore()}
    c.fillStyle='#03080d';c.fill(P('M-19 3V-42Q0 -68 19 -42V3Z'));c.fillStyle=ton(pal,.8);c.fill(P(s>0?'M-19 3V-42Q-17 -49 -13 -53L-13 3Z':'M19 3V-42Q17 -49 13 -53L13 3Z'));
    for(let i=0;i<3;i++){c.fillStyle=ton(pal,.4+i*.05);c.fillRect(-26-i*7,1+i*5,52+i*14,5);c.fillStyle=ton(pal,.92);c.fillRect(-26-i*7,.4+i*5,52+i*14,1.5)}}
  /* ---- galerie : corbeaux, dessous dans l'ombre, dalle ronde, garde-corps ---- */
  const gy=-250;for(let i=0;i<9;i++){const th=-1.3+i*2.6/8,x=52*Math.sin(th),y=gy-6*Math.cos(th);c.fillStyle=ton(pal,cl(lum(th)-.15));c.fill(P(`M${x-4} ${y+16}L${x-5} ${y-2}H${x+5}L${x+4} ${y+6}Z`));c.fillStyle='rgba(3,8,14,.45)';c.fillRect(x-s*4.6-(s>0?0:2),y-2,2,14)}
  c.fillStyle=ton(pal,.08);c.beginPath();c.ellipse(0,gy-1,60,11,0,0,TAU);c.fill();
  c.fillStyle=lg(c,-64,0,64,0,s>0?[[0,ton(pal,.12)],[.5,ton(pal,.5)],[.85,ton(pal,.95)],[1,ton(pal,.7)]]:[[0,ton(pal,.7)],[.15,ton(pal,.95)],[.5,ton(pal,.5)],[1,ton(pal,.12)]]);c.fill(P(`M-64 ${gy-4}Q0 ${gy-22} 64 ${gy-4}V${gy-13}Q0 ${gy-31} -64 ${gy-13}Z`));
  c.strokeStyle=o.rim;c.globalAlpha=.8;c.lineWidth=1.5;c.beginPath();c.moveTo(-64,gy-13);c.quadraticCurveTo(0,gy-31,64,gy-13);c.stroke();c.globalAlpha=1;
  const by=gy-20;
  /* piles du fond, joug, puis piles de devant */
  const pile=(x,y,w,h,k)=>{c.fillStyle=ton(pal,k);c.fillRect(x-w/2,y-h,w,h);c.fillStyle=ton(pal,cl(k+.38));c.fillRect(s>0?x+w/2-w*.36:x-w/2,y-h,w*.36,h);c.fillStyle='rgba(3,8,14,.4)';for(let q=9;q<h;q+=11)c.fillRect(x-w/2,y-q,w,1);c.fillStyle=ton(pal,k*.7);c.fillRect(x-w/2-2,y-h,w+4,4);c.fillRect(x-w/2-2,y-4,w+4,5);c.fillStyle='rgba('+o.lis+',.5)';c.fillRect(x-w/2-2,y-4,w+4,1.1)};
  pile(-20,by-3,7,60,.1);pile(20,by-3,7,60,.16);
  {/* le joug : une poutre équarrie, sa face et son dessous, prise dans les piles ; deux frettes d'où pendent les ferrures */const J=hx(o.boisJ||'#4c3a30'),z=(k,t)=>'#'+J.map((a,i)=>Math.round(cl((a*(k>1?1:k)+(k>1?(t[i]-a)*(k-1):0))/255)*255).toString(16).padStart(2,'0')).join(''),L=o.lis.split(',').map(Number),F=hx(o.fer||'#9a6a4e'),fz=k=>'#'+F.map((a,i)=>Math.round(k>1?a+(L[i]-a)*(k-1):a*k).toString(16).padStart(2,'0')).join(''),
      K=LB.bois.de({bois:[z(.22),z(.5),z(.82),z(1.12,L),z(1.42,L),z(1.85,L)],fer:[fz(.1),fz(.22),fz(.42),fz(.68),fz(1),fz(1.6)]}),rp=LB.bois.rectP;
    K.planche(c,rp(-34,-312.5,68,4),90,7,.12,41,{noeud:0,net:1});K.planche(c,rp(-34,-323,68,10.8),90,20,.5,43,{noeud:2,cl:u=>s>0?-.1+.14*u:.04-.14*u});c.fillStyle='rgba(3,6,10,.45)';c.fillRect(-28.5,-323,4,15);c.fillRect(24.5,-323,4,15);
    for(const x of[-14,14])K.bande(c,LB.bois.pose([[x-3,-323.6],[x+3,-323.6],[x+3,-308],[x-3,-308]]),22,8,.42,x+60,{clous:[.22,.62],q:1,ep:[.5,.6],coule:0})
    /* ferrures vides : une chaîne rompue, un crochet nu */
    c.strokeStyle='#0c0a0c';c.lineWidth=4.4;c.beginPath();c.moveTo(-14,-311);c.lineTo(-14,-303);c.moveTo(14,-311);c.lineTo(14,-304);c.stroke();
    {const K=LB.chaine.de('#6e4a38',o.fer||'#b88664'),P=[];for(let i=0;i<=12;i++)P.push([-14+Math.sin(i*.3)*.5,-305+i*2.6]);K.fil(c,P,5,.55);c.strokeStyle='#120c0c';c.lineWidth=4;c.beginPath();c.moveTo(14,-304);c.lineTo(14,-297);c.arc(10,-296,4,0,2.5);c.stroke();c.strokeStyle=o.fer||'#9a6a4e';c.lineWidth=1.4;c.stroke()}}
  pile(-33,by+2,11,66,.3);pile(33,by+2,11,66,.46);
  /* garde-corps : montants puis lisse courbe, une travée arrachée */
  for(let i=0;i<13;i++){const th=-1.45+i*2.9/12,x=61*Math.sin(th),y=gy-12-9*Math.cos(th);if(i===7)continue;c.strokeStyle='#0b151c';c.lineWidth=2.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+(i===6?3:0),y-17);c.stroke();c.strokeStyle='rgba('+o.lis+','+(.12+.5*lum(th))+')';c.lineWidth=.9;c.beginPath();c.moveTo(x+s,y);c.lineTo(x+s+(i===6?3:0),y-17);c.stroke()}
  const lisse=(a,b)=>{c.beginPath();for(let i=0;i<=10;i++){const th=a+(b-a)*i/10,x=61*Math.sin(th),y=gy-29-9*Math.cos(th);i?c.lineTo(x,y):c.moveTo(x,y)}};
  lisse(-1.45,.02);c.strokeStyle='#0b151c';c.lineWidth=3.6;c.stroke();c.strokeStyle='rgba('+o.lis+',.4)';c.lineWidth=1.2;c.stroke();lisse(.5,1.45);c.strokeStyle='#0b151c';c.lineWidth=3.6;c.stroke();c.strokeStyle='rgba('+o.lis+',.75)';c.lineWidth=1.2;c.stroke();
  /* ---- toit : cloche d'ardoises, rangs courbes ---- */
  const T=new Path2D('M-52 -330Q-26 -340 -9 -382L0 -398L9 -382Q26 -340 52 -330Q0 -318 -52 -330Z');c.fillStyle='rgba(3,8,14,.8)';c.beginPath();c.ellipse(0,-330,46,6,0,0,TAU);c.fill();
  c.fillStyle=o.toit[0];c.fill(T);c.save();c.clip(T);const tw=y=>{const u=cl((-330-y)/66);return 52*Math.pow(1-u,1.9)+7*(1-u)*u*2+1};
  for(let i=0;i<9;i++){const y0=-326-i*8,y1=y0-8.6;let th=-1.6-(i%2)*.15;while(th<1.6){const dt=.3,m=th+dt/2,k=lum(m)*.95+(r()-.5)*.2;c.fillStyle=ton(o.toit,k);const f=(q,y)=>[tw(y)*1.06*Math.sin(q),y+5*Math.cos(q)*(1-i/11)];poly(c,[f(th+.015,y0-.4),f(m,y0+1.2),f(th+dt-.015,y0-.4),f(th+dt-.015,y1),f(th+.015,y1)],c.fillStyle);th+=dt}}
  c.restore();c.strokeStyle=o.rim;c.globalAlpha=.85;c.lineWidth=1.7;c.stroke(P(s>0?'M1 -397L9 -382Q26 -340 52 -330':'M-1 -397L-9 -382Q-26 -340 -52 -330'));c.globalAlpha=1;
  c.strokeStyle='#0b151c';c.lineWidth=3;c.beginPath();c.moveTo(0,-396);c.lineTo(0,-414);c.stroke();c.strokeStyle=o.rim;c.lineWidth=1;c.beginPath();c.moveTo(s*.9,-396);c.lineTo(s*.9,-414);c.stroke();c.fillStyle='#0b151c';c.beginPath();c.arc(0,-400,3.4,0,TAU);c.fill();
  c.restore()};
/* palettes du Phare : nuit (lune à gauche ou à droite), aube */
DK.NUIT_P={pal:['#123440','#3d7075','#a9d9c8'],rim:'#e2fff2',jo:'#0a2029',lis:'222,255,242',toit:['#0c2430','#235059','#7db7ab'],bois:['#1c1a1e','#4a3f3b','#a08c78']};
DK.AUBE_P={pal:['#30284a','#75566d','#f0b38a'],rim:'#ffe9c4',jo:'#2a2138',lis:'255,228,190',toit:['#251f3a','#523f5c','#cf8c78'],bois:['#2a1e28','#6b4a48','#d79a74'],mousse:'rgba(70,84,84,.3)',boisJ:'#6a4a3c',fer:'#c98a5e'};
/* voile d'air sur un calque déjà peint (à appeler dans le calque) */
DK.air=(c,x0,y0,w,h,rgb,a0,a1)=>{c.save();c.globalCompositeOperation='source-atop';c.fillStyle=DK.lg(c,0,y0,0,y0+h,[[0,`rgba(${rgb},${a0})`],[1,`rgba(${rgb},${a1})`]]);c.fillRect(x0,y0,w,h);c.restore()};
/* ---------- grande épave dans l'eau : ligne d'eau en y 0, longueur ~270, arrière à gauche, brisée à droite (membrures à nu), deux mâts ----------
   o = {pal bois [ombre, moyen, clair], lis, s côté de la lumière, voile [ombre, moyen, clair]} */
DK.navire=(c,o)=>{const {B,P,poly,line,ton,rn,cl}=DK,r=rn(o.seed||5),pal=o.pal,s=o.s||1;c.save();c.lineCap='round';c.lineJoin='round';
  const L=(a,b,u)=>a+(b-a)*u,mat=(x,y,h,q,w,sv)=>{c.save();c.translate(x,y);c.rotate(q);
    c.strokeStyle=pal[0];c.lineWidth=.9;for(const [a,b] of[[-h*.3,.96],[-h*.2,.96],[h*.26,.96],[h*.17,.7]]){c.beginPath();c.moveTo(a,4);c.lineTo(0,-h*b);c.stroke()}for(let j=1;j<8;j++){const v=j/9;c.beginPath();c.moveTo(-h*.3*(1-v),-h*.96*v);c.lineTo(-h*.2*(1-v),-h*.96*v);c.stroke()}
    poly(c,[[-w,4],[w,4],[w*.5,-h],[-w*.5,-h]],ton(pal,.18));poly(c,s>0?[[w*.2,4],[w,4],[w*.5,-h],[0,-h]]:[[-w,4],[-w*.2,4],[0,-h],[-w*.5,-h]],ton(pal,.8));poly(c,[[-w*.5,-h],[-w*.2,-h-9],[0,-h-2],[w*.3,-h-13],[w*.5,-h]],ton(pal,.4));
    c.fillStyle=ton(pal,.2);c.beginPath();c.ellipse(0,-h*.62,w*2.6,w,0,0,7);c.fill();
    for(const [v,l,t] of sv){c.save();c.translate(0,-h*v);c.rotate(t);poly(c,[[-l,-1.2],[0,-2.6],[l,-1.2],[l,1.2],[0,2.4],[-l,1.2]],ton(pal,.25));line(c,[[-l,-1.4],[0,-2.6],[l,-1.4]],'rgba('+o.lis+',.5)',1);
      const F=P(`M${-l*.92} 1.5Q0 4 ${l*.86} 1.5Q${l*.98} ${l*.34} ${l*.8} ${l*.62}L${l*.62} ${l*.44}L${l*.5} ${l*.84}L${l*.24} ${l*.5}L${l*.06} ${l*.72}L${-l*.2} ${l*.4}L${-l*.44} ${l*.66}L${-l*.6} ${l*.3}L${-l*.86} ${l*.44}Q${-l*.98} ${l*.2} ${-l*.92} 1.5Z`);
      c.fillStyle=ton(o.voile,.42);c.fill(F);c.save();c.clip(F);B(c,null,[-l,0,l*2,l],16,'rgba('+o.lis+',.13)',9,1.4,l*.6,5);c.fillStyle=ton(o.voile,.85);c.globalAlpha=.55;c.fill(P(s>0?`M${l*.3} 0Q${l*.62} ${l*.3} ${l*.5} ${l}H${l*1.1}V0Z`:`M${-l*.3} 0Q${-l*.62} ${l*.3} ${-l*.5} ${l}H${-l*1.1}V0Z`));c.globalAlpha=1;for(const q of[-.5,0,.48]){c.strokeStyle='rgba(4,14,20,.28)';c.lineWidth=1;c.beginPath();c.moveTo(l*q,2);c.quadraticCurveTo(l*q+3,l*.4,l*q-1,l);c.stroke()}c.restore();c.restore()}
    c.restore()};
  /* membrures à nu, loin (l'autre bord), puis le creux */
  for(let i=0;i<5;i++){const x=86+i*17,h=64-i*9;c.strokeStyle=ton(pal,.05);c.lineWidth=6;c.beginPath();c.moveTo(x-4,8);c.quadraticCurveTo(x-20,-h*.55,x-6,-h);c.stroke()}
  mat(-40,-40,188,-.1,4.4,[[.84,38,.06],[.5,52,-.05]]);mat(38,-34,132,.16,3.8,[[.74,34,-.1]]);
  const top=[[-140,-92],[-104,-86],[-100,-66],[-58,-60],[-54,-48],[0,-42],[58,-46],[84,-52]];
  const HP=new Path2D();HP.moveTo(-140,-92);for(const q of top.slice(1))HP.lineTo(q[0],q[1]);[[92,-40],[82,-34],[98,-24],[88,-16],[102,-6],[94,12]].forEach(q=>HP.lineTo(q[0],q[1]));HP.lineTo(-112,12);HP.quadraticCurveTo(-134,-30,-140,-92);HP.closePath();
  c.fillStyle=pal[0];c.fill(HP);c.save();c.clip(HP);
  const yT=x=>{for(let i=1;i<top.length;i++)if(x<=top[i][0])return L(top[i-1][1],top[i][1],(x-top[i-1][0])/(top[i][0]-top[i-1][0]));return -52};
  for(let k=0;k<9;k++){let x=-146;while(x<112){const l=26+r()*50,j=(r()-.5)*.24,Y=(x,q)=>{const a=-58+Math.pow((x-10)/150,2)*-34;return L(a,16,q/7)};const f=cl(.42+s*x/330-k*.035+j);c.fillStyle=ton(pal,f);poly(c,[[x+.7,Y(x,k)+.8],[x+l/2,Y(x+l/2,k)+.8],[x+l-.7,Y(x+l,k)+.8],[x+l-.7,Y(x+l,k+1)-.5],[x+l/2,Y(x+l/2,k+1)-.5],[x+.7,Y(x,k+1)-.5]],c.fillStyle);
      line(c,[[x+1,Y(x,k)+1.4],[x+l/2,Y(x+l/2,k)+1.4],[x+l-1,Y(x+l,k)+1.4]],'rgba('+o.lis+','+(.05+f*.32)+')',1);x+=l}}
  poly(c,[[-142,-94],[-100,-88],[-98,-64],[-138,-66]],ton(pal,.36));for(let i=0;i<3;i++){c.fillStyle='#050d13';c.fillRect(-131+i*11,-82+i*.8,7,10);c.fillStyle='rgba('+o.lis+',.35)';c.fillRect(-131+i*11,-72+i*.8,7,1.2)}
  for(let i=0;i<4;i++){const x=-70+i*36;c.fillStyle='#050d13';c.fillRect(x,-30+i*1.2,11,9);c.fillStyle='rgba('+o.lis+',.4)';c.fillRect(x-1,-21+i*1.2,13,1.4)}
  B(c,null,[-146,-20,260,34],60,'rgba(38,104,90,.34)',11,1.4,18,4);B(c,null,[-146,-96,260,110],60,'rgba(3,12,18,.2)',13,.1,46,3.4);c.restore();
  line(c,top,ton(pal,.95),2.6);line(c,top.map(([a,b])=>[a,b+3.4]),'rgba(3,12,18,.5)',1.6);
  for(let i=0;i<9;i++){const x=-52+i*14,y=yT(x);c.fillStyle=ton(pal,.45);if(i!==4&&i!==5)c.fillRect(x,y-9,2.4,9)}line(c,[[-54,-57],[-2,-51]],ton(pal,.8),1.8);line(c,[[30,-53],[62,-55]],ton(pal,.85),1.8);
  /* membrures à nu, près : courbes à trois tons */
  for(let i=0;i<5;i++){const x=104+i*19,h=70-i*11+r()*8;c.strokeStyle=pal[0];c.lineWidth=8;c.beginPath();c.moveTo(x,12);c.quadraticCurveTo(x+14,-h*.5,x-2,-h);c.stroke();c.strokeStyle=ton(pal,.55);c.lineWidth=4.6;c.stroke();c.strokeStyle='rgba('+o.lis+',.75)';c.lineWidth=1.3;c.beginPath();c.moveTo(x+s*3,12);c.quadraticCurveTo(x+14+s*3,-h*.5,x-2+s*3,-h);c.stroke()}
  line(c,[[92,-8],[196,2]],pal[0],7);line(c,[[92,-10],[196,0]],ton(pal,.7),1.8);
  c.restore()};
/* grand récif : facettes prises par la lumière, pied mouillé ; (x, y) milieu du pied */
/* crete : points du haut imposés (8), pour un rocher qui porte une tour */
DK.recif=(c,x,y,w,h,seed,pal,lis,s,sec,crete)=>{const {rn,pp,poly,line,ton,B,rect}=DK,r=rn(seed),n=7,T=crete||[];if(!crete)for(let i=0;i<=n;i++){const u=i/n;T.push([x-w+2*w*u+(i&&i<n?(r()-.5)*w*.16:0),i===0||i===n?y:y-h*Math.pow(Math.sin(Math.PI*(u*.86+.07)),1.2)*(.5+r()*.75)])}
  c.save();const F=pp(T);c.fillStyle=pal[0];c.fill(F);c.clip(F);
  for(let i=0;i<n;i++){const [a,b]=T[i],[d,e]=T[i+1],up=(e-b)*s<0,mx=(a+d)/2+(r()-.5)*w*.12,my=(b+e)/2+h*(.24+r()*.2);poly(c,[[a,b],[d,e],[mx,my]],ton(pal,up?.5+r()*.16:.86+r()*.14));poly(c,[[a,b],[mx,my],[a+(r()-.5)*w*.1,y+2],[a-w*.05,y+2]],ton(pal,up?.12:.34+r()*.1));poly(c,[[d,e],[mx,my],[a+(r()-.5)*w*.1,y+2],[d,y+2]],ton(pal,up?.3+r()*.1:.55+r()*.12))}
  B(c,null,[x-w,y-h,2*w,h],Math.round(w*.7),'rgba(2,10,16,.24)',seed+2,1.1,h*.34,3);B(c,null,[x-w,y-h,2*w,h],Math.round(w*.4),'rgba('+lis+',.12)',seed+4,1.1,h*.26,2.4);if(!sec)rect(c,x-w,y-h*.13,2*w,h*.14,'rgba(2,14,20,.42)');c.restore();
  c.lineCap='round';for(let i=0;i<n;i++)if((T[i+1][1]-T[i][1])*s>0||i%3===0)line(c,[T[i],T[i+1]],'rgba('+lis+',.7)',1.5)};
