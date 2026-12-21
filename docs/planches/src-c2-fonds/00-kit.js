/* ================= Planche « fonds et cinés du C2, refonte » : aides communes =================
   Méthode docs/decisions/2026-12-21-refonte-da.md : une vraie lumière (la lune ou le grand miroir, froide ; la lanterne, chaude), de la matière au pinceau cuite dans les calques,
   des ombres portées, des plans séparés. PL.on() : Après ; PL.set(false) : le jeu actuel. Rien ici ne touche au combat. */
const PL=(()=>{let on=true;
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
/* pierres une à une dans un tracé : chaque pierre prend son ton de lum(x,y) (0 à 1), bruité, puis une touche ; joints sombres, arête claire en haut */
function pierres(c,clip,box,seed,o){const r=rn(seed),[x0,y0,w,h]=box;c.save();if(clip)c.clip(clip);rect(c,x0,y0,w,h,o.joint);
  for(let y=y0;y<y0+h;y+=o.h){let x=x0-r()*o.w[1];while(x<x0+w){const sw=o.w[0]+r()*(o.w[1]-o.w[0]),mx=x+sw/2,my=y+o.h/2;let k=o.lum(mx,my)+(r()-.5)*(o.jeu||.16);let col=ton(o.pal,cl(k));const ch=o.chaud?o.chaud(mx,my):0;if(ch>.02)col=mix(col,ton(o.palC,cl(ch+(r()-.5)*.12)),cl(ch*1.25));
      const a=r()*1.6,b=r()*1.4;c.fillStyle=col;c.beginPath();c.moveTo(x+.8+a,y+.8);c.lineTo(x+sw-.8-b,y+.8+b*.3);c.lineTo(x+sw-.8,y+o.h-.8-a*.4);c.lineTo(x+.8,y+o.h-.8);c.closePath();c.fill();
      c.fillStyle=ch>.12?'rgba(255,222,160,'+(.12+ch*.4)+')':'rgba('+o.lis+','+(.05+cl(k)*.3)+')';c.fillRect(x+2+a,y+.9,sw-4-a-b,1);
      if(r()<.16){c.strokeStyle='rgba(2,8,12,.35)';c.lineWidth=1;c.beginPath();c.moveTo(x+sw*(.2+r()*.5),y+1);c.lineTo(x+sw*(.3+r()*.4),y+o.h*.55);c.lineTo(x+sw*(.2+r()*.5),y+o.h-1);c.stroke()}
      x+=sw}}
  c.restore()}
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
return{on:()=>on,set:b=>{on=!!b},DA,TAU,cl,ez,lp,rn,lg,rect,cumulus,B,P,AX,XL,XR,XW,still,pp,poly,line,mix,ton,put,bande,fenetre,spr,puff,brumes,lune,nuage,crete,houle,pierres,borde,solFuite,N:{}};
})();
/* bois rompu de tout premier plan : E = arête du haut (de gauche à droite), virures parallèles, tranche claire à facettes ; pal = [ombre, moyen, clair] */
PL.rompu=(c,F,E,o)=>{const {B,rn,cl,pp,poly,line,ton,TAU}=PL,{pal,lis,seed}=o,r=rn(seed),h=o.h||17,p=pp(F),a=E[0],z=E[E.length-1],m=o.pente==null?(z[1]-a[1])/(z[0]-a[0])*.55:o.pente,x0=Math.min(...F.map(q=>q[0])),x1=Math.max(...F.map(q=>q[0])),yA=Math.min(...E.map(q=>q[1]-m*(q[0]-a[0]))),Y=(x,i)=>yA+m*(x-a[0])+i*h,n=Math.ceil((H+20-yA+Math.abs(m)*(x1-x0))/h);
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
PL.pendue=(c,s,seed)=>{const {B,rn,cl,pp,poly,line,ton,TAU}=PL,r=rn(seed),RO=['#17171a','#5e3c2d','#a57652'],w=y=>y<6?6+y*1.5:15+9*Math.pow((y-6)/38,2.2)+(y-6)*.09,Yh=44,N=9,ed=u=>Yh+Math.sqrt(Math.max(0,1-u*u))*4.5;
  const cote=u=>{const L=[];for(let i=0;i<=10;i++){const y=Yh*i/10;L.push([u*w(y),y+Math.sqrt(Math.max(0,1-u*u))*4.5*i/10])}return L};
  c.strokeStyle='#0d0b0d';c.lineWidth=5.4;c.beginPath();c.arc(0,-3,5.4,Math.PI,0);c.stroke();c.strokeStyle='#7a5844';c.lineWidth=2.6;c.stroke();
  c.fillStyle='#08080a';c.beginPath();c.ellipse(0,Yh,w(Yh),4.8,0,0,TAU);c.fill();c.fillStyle='#120d0d';c.beginPath();c.arc(0,Yh+7,4.6,0,TAU);c.fill();c.fillStyle='#6b4534';c.beginPath();c.arc(s*1.2,Yh+5.8,2.2,0,TAU);c.fill();
  const G=[...cote(-1),...cote(1).reverse()],T=[...cote(-1)];for(let i=1;i<=16;i++){const u=-1+i/8;T.push([u*w(Yh),ed(u)-(i%5===2?3.4:i%4===1?1.6:0)])}T.push(...cote(1).reverse());const p=pp(T);
  c.fillStyle=RO[0];c.fill(p);c.save();c.clip(p);
  for(let i=0;i<N;i++){const u0=-1+2*i/N,u1=u0+2/N+.02,a=(u0+u1)/2*s,k=cl(.4+.5*Math.sin((a+.12)*1.5)-(a>.82?.22:0)+(r()-.5)*.09);poly(c,[...cote(u0),...cote(u1).reverse()],ton(RO,k))}
  B(c,null,[-28,0,56,50],22,'rgba(206,112,58,.24)',seed+1,1.55,13,2.6);B(c,null,[-28,0,56,50],20,'rgba(8,8,12,.3)',seed+2,1.55,15,2.2);B(c,null,[-26,4,52,40],6,'rgba(104,160,142,.5)',seed+3,1.57,12,1.7);
  for(const y of[13,36]){for(const [d,col,l]of[[0,'rgba(6,6,8,.75)',3.4],[-1.2,'rgba(196,142,100,.55)',1.1]]){c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.ellipse(0,y+d,w(y),4.5*y/Yh,0,0,Math.PI);c.stroke()}}
  c.restore();c.strokeStyle='rgba(8,8,10,.85)';c.lineWidth=1.3;c.stroke(p);line(c,cote(s).map(([x,y])=>[x-s*.6,y]),'rgba('+(s>0?'255,206,146':'176,232,214')+',.75)',1.5)};
