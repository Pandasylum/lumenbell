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
/* la lune commune du jeu (LB.vol.lune : mers fondues, cratères, sphère qui tourne vers l'ombre) dans les verts du chapitre, et sa lueur courte (pas de halo) ; cols : du jour à l'ombre, la dernière teinte ses mers */
function lune(c,x,y,R,cols,o){o=o||{};if(o.lueur!==0){const g=c.createRadialGradient(x,y,R*.9,x,y,R*1.75);g.addColorStop(0,'rgba('+(o.rgb||'150,226,206')+','+(o.lueur||.3)+')');g.addColorStop(1,'rgba('+(o.rgb||'150,226,206')+',0)');c.fillStyle=g;c.fillRect(x-R*2,y-R*2,R*4,R*4)}
  LB.vol.lune(c,x,y,R,cols,14)}
/* nuage cuit : son ventre prend l'air du ciel, puis se défait en lambeaux ; jamais une bande sombre coupée droit devant la lune */
const nuage=(id,cols,seed,L)=>spr('nu'+id,360,120,q=>{const r=rn(seed+5),air=cols[1].slice(1).match(/../g).map(h=>parseInt(h,16)*.72|0).join(',');cumulus(q,180,82,300,66,seed,cols[0],cols[1],cols[2],L||[400,-60]);q.globalCompositeOperation='source-atop';q.fillStyle=lg(q,0,46,0,80,[[0,'rgba('+air+',0)'],[.4,'rgba('+air+',.3)'],[1,'rgba('+air+',.95)']]);q.fillRect(0,46,360,74);
  q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,42,0,84,[[0,'rgba(0,0,0,0)'],[.25,'rgba(0,0,0,.12)'],[.5,'rgba(0,0,0,.46)'],[.75,'rgba(0,0,0,.84)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,42,360,78);
  for(let i=0;i<20;i++){const R=8+13*r();q.save();q.translate(360*r(),50+26*r());q.scale(2.4+2*r(),1);const g=q.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,'rgba(0,0,0,'+(.2+.3*r())+')');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(-R,-R,2*R,2*R);q.restore()}});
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
DK.pierre=(c,F,l,h,k,q,g,pal,lis)=>LB.pierre(c,F,l,h,k,q,g,{pal,lis,nuit:'3,10,16'});   /* la pierre commune, dans la nuit du chapitre */
/* ---------- le Phare de pierre (dessin A17 : même silhouette, sommet vide, joug sans cloche), redessiné en volume ----------
   Repère : pied en (0,0), fût ±70 à ±46, galerie à -250, beffroi, toit, flèche à -412. o = {pal:[ombre, moyen, clair], rim, jo joint, s côté de la lumière (1 droite), toit, bois, brume:[rgb,a bas,a haut], epave} */
DK.phare=(c,o)=>{const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),{TAU,cl,rn,lg,B,P,poly,line,ton}=DK,r=rn(o.seed||12),s=o.s||1,pal=o.pal,TL=s*.95,
  w=y=>70+(46-70)*(-y/250),e=y=>10*(-y/250),X=(th,y,k)=>(k||1)*w(y)*Math.sin(th),Y=(th,y)=>y-e(y)*Math.cos(th);
  const lum=th=>cl(.5+.55*Math.cos(th-TL)-.12+(Math.abs(th)>1.25&&th*s<0?.1:0));
  c.save();c.lineCap='round';c.lineJoin='round';
  /* épave prise dans les fondations, derrière le pied : coque brisée en volume */
  /* elle est échouée à côté de la tour, jamais dedans : o.epave = [décalage, hauteur] */
  if(o.epave&&!o.nu){const bo=o.bois.map(hx),[ex,ey]=o.epave.length?o.epave:[56,2],lp=(a,b,u)=>a+(b-a)*u,q2=(a,b,d)=>u=>[0,1].map(i=>(1-u)*(1-u)*a[i]+2*u*(1-u)*b[i]+u*u*d[i]),
      G_=[0,.2,.42,.62,.82,1].map(v=>{const k=v*2,a=Math.min(1,k|0);return'#'+[0,1,2].map(i=>Math.round(lp(bo[a][i],bo[a+1][i],k-a)).toString(16).padStart(2,'0')).join('')}),K=LB.bois.de({bois:G_,fer:G_.map(h=>'#'+hx(h).map((v,i)=>Math.round(v*[.72,.8,.86][i]).toString(16).padStart(2,'0')).join(''))}),q=rn(83),nu=a=>'rgba(3,8,14,'+a+')';
    c.save();c.translate(ex,ey);
    /* une pièce ronde ou courbe : L son axe, w0 et w1 ses demi-largeurs ; le jour d'un côté */const fut_=(L,w0,w1,v,sd,o_)=>{const P_=(u,t)=>{const a=L(u),b=L(Math.min(1,u+.02)),d=L(Math.max(0,u-.02)),l=Math.hypot(b[0]-d[0],b[1]-d[1])||1,w=lp(w0,w1,u)*(1-2*t);return[a[0]+(b[1]-d[1])/l*w*-s*-1,a[1]-(b[0]-d[0])/l*w*-s*-1]},A=L(0),Z=L(1);K.planche(c,P_,Math.hypot(Z[0]-A[0],Z[1]-A[1])*1.6,(w0+w1)*2.4,v,sd,{net:1,bom:1.6,noeud:0,cl:(u,t)=>.34-.62*t,...o_})};
    /* le bout rompu d'un espar : des esquilles */const esq=(x,y,a,w,sd,n)=>{n=n||5;const r_=rn(sd);c.save();c.translate(x,y);c.rotate(a);for(let i=0;i<n;i++){const u=-w+2*w*i/(n-.4),h=3+(n<5?8:12)*r_()*r_()+2*r_(),e=2.3/n*w;poly(c,[[u-.3,2],[u+e,2],[u+e*(.2+.6*r_()),-h]],ton(o.bois,.25+.5*(s>0?i/4:1-i/4)));line(c,[[u+w*.3,1],[u+w*.2,-h+1]],nu(.6),.6)}c.restore()};
    c.save();c.translate(62,8);c.rotate(-.36);
    const H=q2([-34,-2],[10,-44],[122,-52]),B0=q2([-20,16],[70,20],[116,-22]),bord=(u,v)=>{const a=H(u),b=B0(u);return[lp(a[0],b[0],v),lp(a[1],b[1],v)]};
    /* dedans : l'autre bord, vu par-dessus la lisse, ses membrures dressées */poly(c,[...[0,.2,.4,.6,.8,.96].map(u=>{const p=H(u);return[p[0]+4,p[1]-7*Math.sin(Math.PI*Math.min(1,u+.1))]}),...[.96,.7,.4,0].map(u=>H(u))],ton(o.bois,.03));
    for(const [x,h,w,k] of[[24,40,2.9,.3],[52,45,3.1,.4],[80,34,2.8,.34],[101,22,2.5,.3]]){const y=-34-x*.1+6;fut_(q2([x,y],[x+3,y-h*.55],[x+14,y-h+3]),w,w*.72,k,x);esq(x+13.4,y-h+4,.42,w*.72,x+5)}
    /* le mât, planté dedans, tenu par ses cercles de fer ; repère de la vergue */
    c.restore();
    /* haubans rompus */for(const [a,b,d] of[[[131,-138],[104,-86],[66,-40]],[[131,-138],[116,-84],[88,-52]],[[133,-138],[143,-118],[139,-74]]]){const Q=q2(a,b,d),pend=d[0]>130;const L=[];for(let i=0;i<=8;i++){const e=Q(i/8);L.push(pend?[e[0]+1.1*Math.sin(i*1.1),e[1]]:e)}line(c,L,nu(.85),1.5);line(c,L.map(e=>[e[0]+s*.5,e[1]]),'rgba('+o.lis+',.22)',.6);
      /* celui de droite a rompu : il pend du mât, ses torons défaits */if(pend){const [x,y]=L[8];for(const [u,v] of[[-3.2,8],[-1.2,12],[.8,9.5],[2.8,6.5]])line(c,[[x,y-1],[x+u*.35,y+v*.45],[x+u,y+v]],nu(.85),.8)}}
    fut_(u=>[lp(107,134,u),lp(-14,-148,u)],4.2,3.1,.42,91,{noeud:1});esq(134,-147,.2,3,17);
    for(const u of[.22,.5,.86]){const x=lp(107,134,u),y=lp(-14,-148,u);c.save();c.translate(x,y);c.rotate(.2);c.fillStyle=nu(.9);c.fillRect(-4.6,-2.4,9.2,5.4);c.fillStyle=ton(o.bois,.3);c.fillRect(-4.6,-2.4,9.2,3.8);c.fillStyle=ton(o.bois,.86);c.fillRect(s>0?1.2:-4.2,-2.2,3,1.2);c.restore()}
    /* la voile : une toile lourde, déchirée, ses plis tombent de la vergue ; le jour la traverse au bord */
    {const T_=u=>[lp(112,152,u),lp(-102.5,-116.500,u)],bas=[34,40,27,46,38,20,33,17,28,36,22],V=new Path2D(),n=10,pli=u=>Math.sin(u*17+.6);V.moveTo(...T_(0));for(let i=1;i<=n;i++)V.lineTo(...T_(i/n));V.quadraticCurveTo(158,-96,T_(1)[0]-1,T_(1)[1]+bas[10]);for(let i=n-1;i>=0;i--){const p=T_(i/n);V.lineTo(p[0]+3+1.6*pli(i/n)+(i%2?1.5:-1.5),p[1]+bas[i]);if(i)V.lineTo(p[0]+1,p[1]+bas[i]*.72)}V.closePath();
      c.fillStyle=ton(o.bois,.4);c.fill(V);c.save();c.clip(V);for(let i=0;i<14;i++){const u=i/13,p=T_(u),k=.36+.26*pli(u)*s+.2*(s>0?u:1-u),w=1.9+.8*q();poly(c,[[p[0]-w,p[1]],[p[0]+w,p[1]],[p[0]+w*1.5+4*(1-u),p[1]+30],[p[0]+w+5*(1-u),p[1]+52],[p[0]-w+4*(1-u),p[1]+52],[p[0]-w*1.3+3*(1-u),p[1]+28]],ton(o.bois,cl(k)))}
      for(let i=0;i<16;i++){const u=q(),p=T_(u),l=8+26*q();line(c,[[p[0],p[1]+3*q()],[p[0]+2,p[1]+l*.5],[p[0]+3.4,p[1]+l]],q()<.5?nu(.35):'rgba('+o.lis+',.2)',.8)}
      /* l'ombre de la vergue, une couture, deux trous */poly(c,[T_(0),T_(1),[T_(1)[0],T_(1)[1]+5.500],[T_(0)[0],T_(0)[1]+5.500]],nu(.4));line(c,[[112,-84],[132,-90],[154,-97]],nu(.4),.8);for(const [x,y,z] of[[124,-86,2.6],[141,-98,2]]){c.globalCompositeOperation='destination-out';poly(c,[[x-z,y],[x-.4,y-z*1.3],[x+z,y-.5],[x+.3,y+z*1.6]],'#000');c.globalCompositeOperation='source-over'}c.restore();c.strokeStyle='rgba('+o.lis+',.35)';c.lineWidth=.8;c.stroke(V)}
    /* la vergue et ses rabans */fut_(u=>[lp(104,158,u),lp(-101,-121,u)],2.5,2,.5,93);for(const u of[.18,.36,.54,.72,.88]){const x=lp(104,158,u),y=lp(-101,-121,u);line(c,[[x-1.4,y-2.8],[x+.4,y],[x-.2,y+3.4]],nu(.8),2);line(c,[[x-1.2,y-2.8],[x+.6,y],[x,y+3]],ton(o.bois,.8),1)}line(c,[[127.500,-112],[133,-107],[127,-106],[133,-112]],nu(.9),2.4);line(c,[[127.500,-112.4],[133,-107.4],[127,-106.4],[133,-112.4]],ton(o.bois,.78),1.1);
    /* la muraille : bordages de chêne à clins, bouts rompus, un trou où l'on voit les membrures */
    c.save();c.translate(62,8);c.rotate(-.36);const NB=6,bout=[1,.9,.97,.86,.93,.82];poly(c,[...[0,.25,.5,.75,.84].map(u=>bord(u,0)),...[.84,.6,.3,0].map(u=>bord(u,1))],ton(o.bois,.02));for(let i=0;i<7;i++){const u=.12+i*.115;K.planche(c,(a,t)=>bord(u+.022*(t-.5),a),40,9,.16,i+3,{net:1,noeud:0})}
    for(let i=NB-1;i>=0;i--){const v0=i/NB,v1=(i+1.12)/NB,morc=i===2?[[0,.44],[.63,bout[i]]]:i===4?[[0,.3],[.31,bout[i]]]:[[0,.4+.13*(i%3)],[.405+.13*(i%3),bout[i]]];for(const [a,b] of morc){K.planche(c,(u,t)=>bord(lp(a,b,u)+(b<.99&&u>.96&&b!==morc[0][1]?.02*Math.sin(t*9+i):0),lp(v0,v1,t)),150*(b-a)*1.4,17,.5-.05*i,i*7+(a*20|0),{noeud:i%2,cl:(u,t)=>(t<.16?.16:0)-(t>.86?.2:0)+(s>0?.08*u:.08*(1-u))});
        if(b===bout[i]){const p=bord(b,(v0+v1)/2),z=bord(b-.03,(v0+v1)/2);esq(p[0]-1,p[1],Math.atan2(p[1]-z[1],p[0]-z[0])+Math.PI/2,3.4,i*11+31,3)}for(const u of[a+.03,(a+b)/2,b-.05]){const p=bord(u,lp(v0,v1,.45));K.clou(c,p[0],p[1],.8,.5,i+u*9|0,.2)}}
      const L=[];for(let k=0;k<=12;k++)L.push(bord(bout[i]*k/12,v0+1/NB+.02));if(i!==1)line(c,L,nu(.5),1.1)}
    /* la lisse, posée sur le bord */K.planche(c,(u,t)=>{const p=H(u);return[p[0],p[1]-2.6+4.6*t]},220,9,.66,77,{net:1,noeud:0});{const L=[];for(let k=0;k<=12;k++)L.push([H(k/12)[0],H(k/12)[1]+3]);line(c,L,nu(.55),1.6)}
    /* mousse et sel au ras de l'eau */for(let i=0;i<26;i++){const u=.03+.7*q(),p=bord(u,.78+.22*q());c.fillStyle=(o.mousse||'rgba(40,110,92,.3)').replace(/[\d.]+\)$/,'.42)');c.beginPath();c.ellipse(p[0],p[1],2+4*q(),1+1.4*q(),-.3,0,TAU);c.fill()}
    c.restore();c.restore();if(o.seul){c.restore();return}}   /* o.seul : l'épave sans la tour ; o.nu : la tour sans l'épave (elle tangue, 83-cine-houle.js) */
  /* ---- fût : pierres une à une sur le cylindre ---- */
  const H0=250,N=17,fut=new Path2D();fut.moveTo(-70,0);fut.lineTo(-46,-H0);fut.quadraticCurveTo(0,-H0-20,46,-H0);fut.lineTo(70,0);fut.quadraticCurveTo(0,8,-70,0);
  c.fillStyle=o.jo;c.fill(fut);c.save();c.clip(fut);
  const lit=v=>'rgba('+o.lis+','+v+')',nuit=a=>'rgba(3,10,16,'+a+')',pierre=(F,l,h,k,q,g,T_)=>DK.pierre(c,F,l,h,k,q,g==null?s:g,T_||pal,o.lis);
  /* le jour tourne sur le fût : plein côté lune, à l'ombre de l'autre, un reflet de mer au bord */
  const jourF=th=>cl(.1+.68*Math.pow(cl(.5+.52*Math.cos(th-TL)),2.1)+(th*s<-1.1?.07:0)),ombreG=y=>cl((y+H0+2)/52),qs=rn(77);
  for(let i=0;i<N;i++){const y0=-H0*i/N,y1=-H0*(i+1)/N;let th=-1.62-(i%2)*.22-r()*.1;while(th<1.6){const dt=.34+r()*.2,a=th+.012,b=th+dt-.012,m=(a+b)/2;th+=dt;if(b<-1.57||a>1.57)continue;const k=cl((jourF(m)+(r()-.5)*.17)*(.5+.5*ombreG((y0+y1)/2)));
      pierre((u,v)=>{const t=a+(b-a)*u,y=y0+(y1-y0)*v;return[X(t,y),Y(t,y)]},Math.max(5,w(y0)*(b-a)*Math.cos(m)),H0/N,k,qs)}}
  /* l'ombre portée de la galerie : elle épouse le rond, plus basse du côté de la nuit, et s'éteint par marches */
  for(let i=0;i<9;i++){const L=[],e=7+i*5.6;for(let k=0;k<=16;k++){const t=-1.57+3.14*k/16,y=-H0+e+3*Math.sin(t*5+i)*(i/9)-s*t*3.4;L.push([X(t,y),Y(t,y)])}poly(c,[[-60,-H0-30],[60,-H0-30],...L.reverse()],nuit(.115))}
  /* l'eau qui a coulé des corbeaux : des traînées qui s'effilent, bordées de sel */
  for(let i=0;i<11;i++){const t=-1.38+i*.276+(r()-.5)*.06,l=26+r()*74,y0=-H0+6,z=1.3+r()*2,q=(d,y)=>[X(t+(r()-.5)*.012,y)+d,Y(t,y)];poly(c,[q(-z,y0),q(z,y0),q(z*.8,y0+l*.4),q(z*.35,y0+l*.75),q(0,y0+l),q(-z*.5,y0+l*.7),q(-z*.7,y0+l*.35)],nuit(.2));if(t*s>-.2)line(c,[q(z+.6,y0+12),q(z*.7+.5,y0+l*.45),q(.5,y0+l*.85)],lit(.13),.7)}
  /* le sel des tempêtes : une laisse blanchie, irrégulière, et ses coulures */
  for(let i=0;i<46;i++){const t=-1.5+3*r(),y=-58-26*r()*r()-6*Math.sin(t*4),d=.03+.09*r(),A=(u,e)=>[X(t+u*d,y+e),Y(t+u*d,y+e)],a=(.05+.2*jourF(t))*(.6+.5*r());poly(c,[A(-1,0),A(-.3,-1.6-1.4*r()),A(.6,-1.2),A(1,.4),A(.3,1.8),A(-.5,1.4)],lit(a));if(r()<.5){const l=6+16*r();poly(c,[A(-.2,1),A(.15,1),A(0,l)],lit(a*.7))}}
  /* les algues : elles tiennent aux joints, montent en langues, puis pendent ; plus drues au ras de l'eau */
  {const M=o.mousse||'rgba(40,110,92,.3)',mc=M.match(/[\d.]+/g).slice(0,3).map(Number),al=(k,a)=>'rgba('+mc.map(v=>Math.round(v*k))+','+a+')';for(let i=0;i<120;i++){const u=r(),t=-1.54+3.08*r(),y=-3-58*Math.pow(u,1.7)*(.7+.3*Math.sin(t*5+1)),k=.28+1.05*jourF(t),z=(2.2+5*r())*(1-.45*u),cx=X(t,y),cy=Y(t,y),co=.35+.65*Math.cos(t),L=[];for(let n=0;n<9;n++){const g=n/9*TAU;L.push([cx+Math.cos(g)*z*co*(.7+.6*r()),cy+Math.sin(g)*z*.62*(.6+.7*r())])}poly(c,L,al(k*(.55+.6*r()),.5+.3*(1-u)));poly(c,L.map(([x,y],n)=>[cx+(x-cx)*.55+s*.8,cy+(y-cy)*.5-.8]),al(k*1.45,.5));
      if(r()<.55){const h=5+11*r()*(1-.4*u);for(let n=0;n<3;n++){const x=cx+(n-1)*z*.5*co;poly(c,[[x-.9,cy],[x+.9,cy],[x+.5+(r()-.5),cy+h*(.6+.4*r())]],al(k*(.5+.7*r()),.6))}}if(r()<.4)line(c,[[cx-z*co*.6,cy-z*.45],[cx,cy-z*.62],[cx+z*co*.5,cy-z*.4]],al(k*2.3,.8),.8)}}
  /* les pierres qui baignent restent noires */c.fillStyle=lg(c,0,-26,0,4,[[0,nuit(0)],[1,nuit(.55)]]);c.fillRect(-74,-26,148,34);
  c.restore();
  /* une ouverture creusée dans l'épaisseur du mur : a demi-largeur, ys départ de l'arc, bas ; claveaux et piédroits en pierres, le tableau vu en biais du côté du jour, le noir au fond */
  const baie=(a,ys,bas,ep,prof,nv,nj,sd)=>{const q=rn(sd),A=(R,t)=>[Math.cos(t)*R,ys-Math.sin(t)*R*1.08],PI=Math.PI,cont=(R,b)=>{const L=[[-R,b]];for(let i=0;i<=16;i++)L.push(A(R,PI*(1-i/16)));L.push([R,b]);return L},E=a+ep;
    /* l'ombre du cadre sur le mur, puis ses joints */for(const [e,al] of[[3.4,.16],[2,.26]])poly(c,cont(E,bas).map(([x,y])=>[x-s*e,y+e*.8]),nuit(al));poly(c,cont(E+.5,bas),o.jo);
    for(let i=0;i<nv;i++){const t0=PI*(1-i/nv)-.025,t1=PI*(1-(i+1)/nv)+.025,m=(t0+t1)/2,cle=i===(nv-1)/2,k=.3+.2*Math.cos(m)*s+.12*Math.sin(m)+(q()-.5)*.1;pierre((u,v)=>A(a+(E+(cle?2.2:0)-a)*v,t0+(t1-t0)*u),a*PI/nv+1,ep,k,q)}
    for(const g of[-1,1])for(let i=0;i<nj;i++){const y0=bas-(bas-ys)*i/nj,y1=bas-(bas-ys)*(i+1)/nj,l=i%2?2.4:0;pierre((u,v)=>{const x=a+(E+l-a)*u;return[g*(g>0?x:a+E+l-x),y0+(y1-y0)*v]},ep+l,(bas-ys)/nj,.36+.12*g*s+(q()-.5)*.1,q)}
    /* le tableau : la joue opposée à la lune la reçoit, l'autre est noire ; l'intrados tourne avec elle */
    const I=cont(a,bas),dx=s*prof,D_=I.map(([x,y])=>[x*.86+dx*.62,y===bas?bas:y+prof*.42]);poly(c,I,'#03070c');for(let i=0;i<I.length-1;i++){const m=(I[i][0]+I[i+1][0])/2,b=i===0||i===I.length-2,k=m*s<0?.72-.3*cl((i>8?16-i:i)/9):.07;const P4=[I[i],I[i+1],D_[i+1],D_[i]];poly(c,P4,ton(pal,cl(k)));if(b){const n=nj;for(let z=1;z<n;z++){const u=z/n,f=(A_,B_)=>[A_[0]+(B_[0]-A_[0])*u,A_[1]+(B_[1]-A_[1])*u];line(c,[f(I[i],I[i+1]),f(D_[i],D_[i+1])],nuit(.7),.9)}}else if(i%2)line(c,[I[i],D_[i]],nuit(.45),.7)}
    poly(c,D_,'#03070c');{const g=c.createLinearGradient(D_[0][0],0,D_[D_.length-1][0],0);g.addColorStop(s>0?0:1,'rgba(3,7,12,0)');g.addColorStop(s>0?.28:.72,'rgba(3,7,12,.55)');g.addColorStop(s>0?1:0,'rgba(3,7,12,.8)');c.fillStyle=g;c.fill(new Path2D('M'+I.map(e=>e.join(' ')).join('L')+'Z'))}
    /* l'arête du jour, par morceaux */{const L=s>0?I.slice(0,9):I.slice(-9);for(let i=0;i<L.length-1;i++)if(q()<.8)line(c,[L[i],L[i+1]],lit(.3+.4*q()),1)}return{I,D_}};
  [[-14,-186,1],[10,-116,1.12]].forEach(([x,y,k],n)=>{c.save();c.translate(x,y);c.scale(k,k);
    /* ce que l'appui a laissé couler */for(const [d,l] of[[-9,20],[-3,34],[5,25],[10,14]])poly(c,[[d-1.6,23],[d+1.4,23],[d+.2,23+l]],nuit(.26));
    baie(7.4,1,19,5.2,4.6,7,3,31+n);
    /* l'appui : une pierre qui dépasse, son ombre dessous */{const q=rn(9+n);poly(c,[[-14,24],[14,24],[12.5,28.4],[-13,28.4]],nuit(.5));pierre((u,v)=>[-14.4+28.8*u,24.6-5.2*v],28.8,5.2,.52,q);poly(c,[[-7.4,19.4],[7.4,19.4],[7.4+s*2,17],[-7.4+s*2.4,17]],ton(pal,.34))}
    c.restore()});
  c.strokeStyle=o.rim;c.lineWidth=1.5;c.globalAlpha=.8;for(let y=-3;y>-H0+22;){const l=7+22*r();if(r()<.85){c.beginPath();c.moveTo(s*(w(y)-1),y);c.lineTo(s*(w(y-l)-1),Math.max(-H0+20,y-l));c.stroke()}y-=l+1.5+2*r()}c.globalAlpha=1;
  /* porte : claveaux, piédroits, le tableau profond, le seuil usé et trois marches taillées */
  {baie(19,-42,3,9,9,9,4,51);const q=rn(61);/* le seuil dans l'ombre, puis les gonds d'une porte partie */poly(c,[[-19,3],[19,3],[17+s*5,-2.5],[-16+s*5,-2.5]],ton(pal,.26));for(const y of[-36,-12]){c.fillStyle='#0a1015';c.fillRect(-s*17-2.4,y,4.8,4.4);c.fillStyle='rgba(150,84,52,.9)';c.fillRect(-s*17-1.8,y,3.2,1.5)}
    for(let i=0;i<3;i++){const W=26+i*7,y=1+i*5,n=3+i,X0=-W;/* le dessus, creusé au milieu par les pas, puis le devant */poly(c,[[-W,y],[W,y],[W-3,y-2.6],[-W+3,y-2.6]],ton(pal,.62));poly(c,[[-11,y],[12,y],[8,y-2],[-8,y-2]],ton(pal,.44));poly(c,[[-W,y],[W,y],[W,y+5.4],[-W,y+5.4]],o.jo);let u=0;for(let k=0;k<n;k++){const z=k===n-1?1-u:1/n*(.8+.4*q()),a=X0+2*W*u,b=a+2*W*z;u+=z;pierre((p,v)=>[a+.4+(b-a-.8)*p,y+5-5*v],b-a,5,.33+.12*s*(a+b)/2/W+(q()-.5)*.08,q)}}
    /* algues sur les marches */const mc=(o.mousse||'rgba(40,110,92,.3)').match(/[\d.]+/g).slice(0,3);for(let i=0;i<26;i++){const x=(q()<.5?-1:1)*(16+24*q()),y=4+11*q();c.fillStyle='rgba('+mc+','+(.25+.3*q())+')';c.beginPath();c.ellipse(x,y,2+3*q(),1+1.3*q(),0,0,TAU);c.fill()}}
  /* ---- galerie, vue d'en dessous : le fût s'évase, des corbeaux portent la dalle ronde, pierre par pierre ---- */
  const gy=-250,ch=th=>[47*Math.sin(th),gy+15-10*Math.cos(th)],ca=(th,h)=>[63*Math.sin(th),gy-4-(h||0)-9*Math.cos(th)],mi=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],arc=(f,a,b,n)=>{const L=[];for(let i=0;i<=n;i++)L.push(f(a+(b-a)*i/n));return L},PI=Math.PI;
  /* au contact, l'ombre est noire */for(const [e,a] of[[7,.2],[4,.3]])poly(c,[...arc(ch,-PI/2,PI/2,18),...arc(t=>[47.6*Math.sin(t),gy+15-10*Math.cos(t)+e],-PI/2,PI/2,18).reverse()],'rgba(3,9,16,'+a+')');
  poly(c,[...arc(ch,-PI/2,PI/2,18),...arc(t=>ca(t),-PI/2,PI/2,18).reverse()],ton(pal,.03));
  for(let i=0;i<11;i++){const th=-1.38+i*2.76/10,d=.058,k=.3*lum(th)+.62*jourF(th),t0=th-d,t1=th+d,g=(t,u,h)=>{const p=mi(ch(t),ca(t),u);return[p[0],p[1]+(h||0)]},z=th*s>0?-1:1,o_=z>0?t1:t0,oi=o_+z*.05;
    /* un corbeau : deux ressauts, sa joue, sa face, l'arête prise par la lune */
    for(const [u0,u1,h0,h1] of[[0,.55,0,-1],[.45,1,2.2,0]]){poly(c,[g(o_,u0,h0),g(oi,u0,h0-1),g(oi,u1,h1-1),g(o_,u1,h1)],ton(pal,cl(k*.45)));poly(c,[g(t0,u0,h0),g(t1,u0,h0),g(t1,u1,h1),g(t0,u1,h1)],ton(pal,cl(k*.8+(r()-.5)*.08+(u0?.05:-.03))));poly(c,[g(t0,u0,h0),g(t1,u0,h0),g(t1,u0+.12,h0-.4),g(t0,u0+.12,h0-.4)],ton(pal,cl(k*.52)))}
    const q=z>0?t0:t1;c.strokeStyle='rgba('+o.lis+','+(.1+.5*k*k)+')';c.lineWidth=.8;c.beginPath();c.moveTo(...g(q,.05));c.lineTo(...g(q,1));c.stroke()}
  /* la dalle : deux assises, joints creusés, une pierre partie */
  {const as=(h0,h1,n,dk,sd,R)=>{const q=rn(sd),F=(t,h)=>[R*Math.sin(t),gy-4-h-9*Math.cos(t)];poly(c,[...arc(t=>F(t,h0),-PI/2,PI/2,20),...arc(t=>F(t,h1),-PI/2,PI/2,20).reverse()],ton(pal,.02));let t=-PI/2;for(let i=0;i<n;i++){const b=i===n-1?PI/2:t+PI/n*(.8+.4*q()),a=t+.012,e=b-.012,md=(a+e)/2,k=cl(.35*lum(md)+.68*jourF(md)+dk+(q()-.5)*.16),ec=q()<.25?.9:0;t=b;if(b>PI/2+.05)break;poly(c,[F(a,h0+.3),F(md,h0+.3),F(e,h0+.3+ec),F(e,h1-.3),F(md,h1-.3),F(a,h1-.3)],ton(pal,k));poly(c,[F(a,h0+.3),F(md,h0+.3),F(e,h0+.3+ec),F(e,h0+1.5),F(md,h0+1.5),F(a,h0+1.5)],ton(pal,k*.62));c.strokeStyle='rgba('+o.lis+','+(.14+.62*k*k)+')';c.lineWidth=.95;c.beginPath();c.moveTo(...F(a,h1-.6));c.lineTo(...F(md,h1-.6));c.lineTo(...F(e,h1-.6));c.stroke();if(q()<.4){c.strokeStyle='rgba(3,10,16,.5)';c.lineWidth=.6;const x=a+(e-a)*q();c.beginPath();c.moveTo(...F(x,h1-1));c.lineTo(...F(x+.02,(h0+h1)/2));c.lineTo(...F(x-.01,h0+1.4));c.stroke()}}};
    as(-1,4,13,-.12,31,62);as(4,9.6,11,.04,37,65)}
  const by=gy-20;
  /* le dessous du toit, vu d'en bas : voliges et chevrons, dans la nuit */
  {const y=-330,E=new Path2D();E.ellipse(0,y,51,8,0,0,TAU);c.fillStyle='#070d12';c.fill(E);c.save();c.clip(E);const bs=o.boisJ?hx(o.boisJ):[76,58,48];for(let i=0;i<15;i++){const a=PI*(i+.5)/15,x=Math.cos(a),z=Math.sin(a),k=.22+.4*cl(.5+.5*x*s);c.fillStyle='rgb('+bs.map(v=>v*k|0)+')';poly(c,[[x*8-1,y+z*1],[x*8+1,y+z*1],[x*53+1.9,y+z*9],[x*53-1.9,y+z*9]],c.fillStyle);c.strokeStyle='rgba('+o.lis+','+(.05+.16*k)+')';c.lineWidth=.6;c.beginPath();c.moveTo(x*8-s*.8,y+z);c.lineTo(x*53+s*1.7,y+z*9);c.stroke()}c.restore()}
  /* une pile : assises taillées, deux faces (celle du dedans se voit, on regarde du milieu), socle et tête en ressaut */
  const pile=(x,y,w,h,k,sd)=>{const q=rn(sd),g=x<0?1:-1,wf=w*.66,ws=w-wf,xo=x-g*w/2,xi=xo+g*wf,xs=xi+g*ws,kf=k,ks=cl(g*s>0?k+.34:k*.42),R=(a,b,y0,y1,v)=>{c.fillStyle=ton(pal,cl(v));c.fillRect(Math.min(a,b),y0,Math.abs(b-a),y1-y0)};
    R(xo,xs,y-h,y,0);let Y=y-5,i=0;while(Y>y-h+5){const H_=Math.min(Y-(y-h+4.5),8.5+3.5*q()),t=Y-H_,v=(q()-.5)*.13;R(xo+g*.2,xi-g*.25,t+.5,Y-.35,kf+v);R(xi+g*.25,xs,t+.5,Y-.35,ks+v*.8);R(xo+g*.2,xi-g*.25,Y-1.5,Y-.35,(kf+v)*.6);
      /* arête du haut, puis l'angle vif, ébréché */c.fillStyle='rgba('+o.lis+','+(.1+.3*kf)+')';c.fillRect(Math.min(xo,xi)+.3,t+.5,wf-.6,.7);c.fillStyle='rgba('+o.lis+','+(.16+.5*Math.max(kf,ks))+')';c.fillRect(xi-.4,t+.9+q(),.8,H_-1.9-2*q());if(q()<.45)R(xo+g*wf*(.2+.4*q()),xo+g*wf*(.5+.4*q()),t+H_*.4,t+H_*.4+1.1,kf+v-.14);if(i%2&&w>9)R(xo+g*wf*.46,xo+g*(wf*.46+.6),t+.6,Y-.4,.03);Y=t;i++}
    for(const [y0,y1,e] of[[y-5,y,2],[y-h,y-h+4.5,1.8]]){R(xo-g*e,xi+g*e*.4,y0,y1,kf+.05);R(xi+g*e*.4,xs+g*e,y0,y1,ks+.05);R(xo-g*e,xs+g*e,y1-1.1,y1,kf*.35);c.fillStyle='rgba('+o.lis+','+(.22+.4*Math.max(kf,ks))+')';c.fillRect(Math.min(xo-g*e,xs+g*e),y0,w+2*e,.9)}};
  pile(-19,by-3,7.5,59,.12,3);pile(19,by-3,7.5,59,.16,5);pile(-33,by+2,13,65,.32,7);pile(33,by+2,13,65,.44,9);
  {/* le joug : une poutre équarrie qui entre dans les piles, sa face et son dessous ; les platines des ferrures y sont clouées */const J=hx(o.boisJ||'#4c3a30'),z=(k,t)=>'#'+J.map((a,i)=>Math.round(cl((a*(k>1?1:k)+(k>1?(t[i]-a)*(k-1):0))/255)*255).toString(16).padStart(2,'0')).join(''),L=o.lis.split(',').map(Number),W_=['.22','.5','.82'].map(v=>z(+v)).concat([z(1.12,L),z(1.42,L),z(1.85,L)]),K=LB.bois.de({bois:W_,fer:W_}),rp=LB.bois.rectP,b=29;
    /* les mortaises, taillées dans la joue des piles : le noir, puis la lèvre de pierre */for(const g of[-1,1]){c.fillStyle='#04080c';c.fillRect(g<0?-b-.7:b-.5,-324,1.2,17.6);c.fillStyle=ton(pal,g*s<0?.8:.4);c.fillRect(g<0?-b-1.2:b-2.4,-306.4,3.6,1.2)}
    K.planche(c,rp(-b,-311.5,2*b,4.5),90,8,.08,41,{noeud:0,net:1});K.planche(c,rp(-b,-323,2*b,11.6),90,20,.5,43,{noeud:2,cl:u=>(s>0?-.1+.14*u:.04-.14*u)-.34*Math.exp(-u*16)-.34*Math.exp(-(1-u)*16)});
    /* l'ombre du toit sur la poutre et sur la tête des piles */c.fillStyle=lg(c,0,-334,0,-313,[[0,'rgba(2,6,11,.82)'],[.5,'rgba(2,6,11,.5)'],[1,'rgba(2,6,11,0)']]);c.fillRect(-42,-334,84,21);
    /* celle des platines */for(const x of[-14,14])for(const [e,a] of[[7,.2],[5.6,.3]]){c.fillStyle='rgba(3,5,9,'+a+')';c.beginPath();c.ellipse(x-s*1.4,-307,e,e*1.05,0,0,TAU);c.fill()}
    {const K=LB.chaine.de('#6e4a38',o.fer||'#b88664'),P=[];for(let i=0;i<=12;i++)P.push([-14+Math.sin(i*.3)*.5,-303+i*2.5]);K.attache(c,-14,-303,4.6,.55);K.fil(c,P,5,.55);
      /* le crochet nu : même platine, même fer que la chaîne */const t=new Path2D('M14 -303L14 -297');K.attache(c,14,-303,4.6,.55);K.ferP(c,t,3.2,.55,-s*Math.PI/2,1);K.crochet(c,14,-298,4.6,.55)}}
  /* garde-corps : montants puis lisse courbe, une travée arrachée */
  /* fer forgé, celui des chaînes : barres minces, main courante d'une pièce, arrachée à la brèche ; la rouille part des joints et coule */
  const G=LB.chaine.de('#20343a',o.fer||'#86aca0'),barre=(d,w,a)=>G.ferP(c,new Path2D(d),w,.6,a,1,1),pt=th=>[61*Math.sin(th),gy-29-9*Math.cos(th)];
  for(let i=0;i<13;i++){const th=-1.45+i*2.9/12,x=61*Math.sin(th),y=gy-12-9*Math.cos(th);if(i===7)continue;const tx=x+(i===6?3:0);barre(i===6?`M${x} ${y}Q${x-1} ${y-10} ${tx+2} ${y-14}`:`M${x} ${y}L${x} ${y-17}`,1.9,-s*Math.PI/2);if(i!==6){G.rouiller(c,[[x,y-16],[x,y-1],[x,y-8]],3.4,23+i,.7);c.fillStyle='rgba(122,62,36,.55)';c.beginPath();c.moveTo(x-.8,y-15.5);c.lineTo(x+.8,y-15.5);c.lineTo(x+.15,y-15.500+4+(i*7%5));c.fill()}}
  const lisse=(a,b,bout)=>{let d='';const Q=[];for(let i=0;i<=16;i++){const q=pt(a+(b-a)*i/16);Q.push(q);d+=(i?'L':'M')+q[0]+' '+q[1]}barre(d,2.9,0);G.rouiller(c,Q,3.2,51+Q.length*bout,.4);
    /* le bout arraché : tordu, aminci, déchiré */const [x,y]=pt(bout>0?b:a),t=bout>0?`M${x} ${y}q4 0 5 3.500`:`M${x} ${y}q-4 -.5 -4.500 -4`;barre(t,2,0);G.rouiller(c,[[x,y],[x+bout*2,y+bout]],4,7,1)};
  lisse(-1.45,.02,1);lisse(.5,1.45,-1);
  /* ---- toit : cloche d'ardoises, rangs courbes ---- */
  const T=new Path2D('M-52 -330Q-26 -340 -9 -382L0 -398L9 -382Q26 -340 52 -330Q0 -345 -52 -330Z');
  c.fillStyle=o.toit[0];c.fill(T);c.save();c.clip(T);const tw=y=>{const u=cl((-330-y)/66);return 52*Math.pow(1-u,1.9)+7*(1-u)*u*2+1};
  for(let i=0;i<9;i++){const y0=-329-i*8,y1=y0-8.6;let th=-1.6-(i%2)*.15;while(th<1.6){const dt=.3,m=th+dt/2,k=lum(m)*.95+(r()-.5)*.2;c.fillStyle=ton(o.toit,k);const f=(q,y)=>[tw(y)*1.06*Math.sin(q),y-7*Math.cos(q)*(1-i/11)],b0=r()<.16?1.6*r():0,a_=th;pierre((u,v)=>f(a_+.012+(dt-.024)*u,y0+1.1-b0-(9.4-b0)*v),Math.max(4,tw(y0)*dt*Math.cos(m)),9,cl(k-.05),qs,s,o.toit);th+=dt}}
  {for(let i=0;i<9;i++){const y=-329-i*8,L=[],M=[];for(let a=-10;a<=10;a++){const q=a*.16;L.push([tw(y)*1.06*Math.sin(q),y-.4-7*Math.cos(q)*(1-i/11)]);M.push([tw(y)*1.06*Math.sin(q),y+1.5-7*Math.cos(q)*(1-i/11)])}poly(c,L.concat(M.reverse()),'rgba(3,10,16,.34)')}}
  c.restore();line(c,Array.from({length:13},(_,i)=>{const u=i/12,x=-52+104*u;return[x,-330-15*u*(1-u)*2]}),ton(o.toit,.95),1);c.strokeStyle=o.rim;c.globalAlpha=.85;c.lineWidth=1.7;c.stroke(P(s>0?'M1 -397L9 -382Q26 -340 52 -330':'M-1 -397L-9 -382Q-26 -340 -52 -330'));c.globalAlpha=1;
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
