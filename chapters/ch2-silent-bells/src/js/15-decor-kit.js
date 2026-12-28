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
    /* crêtes : une lame claire, plus vive sur le chemin de lune ; au rang de l'horizon, minuscules et séparées, celles hors du chemin font un seul tracé */
    const m0=Math.ceil((Math.max(o.x0,va-lam)/lam*Math.PI+ph)/Math.PI),m1=Math.floor((Math.min(o.x1,vb+lam)/lam*Math.PI+ph)/Math.PI),Lu=o.lune;
    const G=i?null:new Path2D();for(let m=m0;m<=m1;m++){const x=(m*Math.PI-ph)/Math.PI*lam,yy=f(x);let k=0;if(Lu){const w=Lu.w[0]+(Lu.w[1]-Lu.w[0])*d;k=cl(1-Math.abs(x-Lu.x)/w)}
      const l=lam*(.2+.2*k),h=1+A*(.16+.3*k)*(.7+.3*Math.sin(t*2.1+m*2.3+i));const g=G&&k<=.05?G:c;if(g===c){c.fillStyle=k>.05?'rgba('+Lu.rgb+','+(.22+Lu.a*k)+')':o.cr;c.beginPath()}g.moveTo(x-l,yy+A*.5+h*.3);g.quadraticCurveTo(x-l*.2,yy-.4,x,yy-.2);g.quadraticCurveTo(x+l*.2,yy-.2,x+l,yy+A*.5+h*.3);g.quadraticCurveTo(x,yy+h*1.1,x-l,yy+A*.5+h*.3);if(g===c)c.fill()}if(G){c.fillStyle=o.cr;c.fill(G)}}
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
return{DA,TAU,cl,ez,lp,rn,lg,rect,cumulus,B,P,AX,XL,XR,XW,still,pp,poly,line,mix,ton,put,bande,fenetre,spr,puff,brumes,lune,houle,borde,solFuite};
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
  /* l'anse : une seule barre ronde, fermée ; elle sort d'une platine rivée sur le cerveau de la cloche. dv 0 : le pied du fond et l'arc, derrière la platine ; dv 1 : la platine, puis le pied de devant, soudé */
  const barre=(pt,w)=>{for(const [g,k,d] of[[1.04,.2,0],[.82,.42,.08],[.52,.66,.17],[.22,1,.29]]){c.strokeStyle=ton(RO,k);c.lineWidth=w*g;c.beginPath();pt.forEach(([x,y],i)=>i?c.lineTo(x+s*w*d*.7,y-w*d):c.moveTo(x+s*w*d*.7,y-w*d));c.stroke()}},
    anse=dv=>{const X=5.4,L=(x0,y0)=>Array.from({length:19},(_,i)=>{const a=Math.PI*(1+i/18);return[Math.cos(a)*X,-6+Math.sin(a)*6.2]});c.save();c.lineJoin='round';c.lineCap='butt';const arc=L(),fo=-s*X,av=s*X;
      if(!dv){barre([[fo,1],[fo,-2.5],...(s>0?arc:arc.slice().reverse()),[av,-2.500]],3.3);c.restore();return}
      const pl=(y,rx,ry,k)=>{c.fillStyle=ton(RO,k);c.beginPath();c.ellipse(0,y,rx,ry,0,0,TAU);c.fill()};pl(2.6,9.8,3.5,.02);pl(1.500,9.4,3.2,.26);pl(.2,9.2,3,.5);pl(-.1,7.8,2.2,.62);
      /* le pied du fond ressort de la platine, celui de devant s'y pose, chacun dans son cordon de soudure */
      for(const [x,y] of[[fo,-1.2],[av,.7]]){c.fillStyle=ton(RO,.06);c.beginPath();c.ellipse(x,y+.5,3,1.5,0,0,TAU);c.fill();barre([[x,-6.4],[x,y]],3.3);c.fillStyle=ton(RO,.42);c.beginPath();c.ellipse(x,y+.3,2.6,1.1,0,0,Math.PI);c.fill();c.fillStyle=ton(RO,.85);c.beginPath();c.ellipse(x+s*.8,y+.5,1,.4,0,0,TAU);c.fill()}
      for(const x of[-1.3,1.7]){c.fillStyle=ton(RO,.05);c.beginPath();c.arc(x,1.1,1.05,0,TAU);c.fill();c.fillStyle=ton(RO,.8);c.beginPath();c.arc(x+s*.2,.8,.7,0,TAU);c.fill()}c.restore()};
  anse(0);
  const cote=u=>{const L=[];for(let i=0;i<=10;i++){const y=Yh*i/10;L.push([u*w(y),y+Math.sqrt(Math.max(0,1-u*u))*4.5*i/10])}return L};
  c.fillStyle='#08080a';c.beginPath();c.ellipse(0,Yh,w(Yh),4.8,0,0,TAU);c.fill();c.fillStyle='#120d0d';c.beginPath();c.arc(0,Yh+7,4.6,0,TAU);c.fill();c.fillStyle='#6b4534';c.beginPath();c.arc(s*1.2,Yh+5.8,2.2,0,TAU);c.fill();
  const T=[...cote(-1)];for(let i=1;i<=16;i++){const u=-1+i/8;T.push([u*w(Yh),ed(u)-(i%5===2?3.4:i%4===1?1.6:0)])}T.push(...cote(1).reverse());const p=pp(T);
  c.fillStyle=RO[0];c.fill(p);c.save();c.clip(p);
  for(let i=0;i<N;i++){const u0=-1+2*i/N,u1=u0+2/N+.02,a=(u0+u1)/2*s,k=cl(.4+.5*Math.sin((a+.12)*1.5)-(a>.82?.22:0)+(r()-.5)*.09);poly(c,[...cote(u0),...cote(u1).reverse()],ton(RO,k))}
  B(c,null,[-28,0,56,50],22,'rgba(206,112,58,.24)',seed+1,1.55,13,2.6);B(c,null,[-28,0,56,50],20,'rgba(8,8,12,.3)',seed+2,1.55,15,2.2);B(c,null,[-26,4,52,40],6,'rgba(104,160,142,.5)',seed+3,1.57,12,1.7);
  for(const y of[13,36]){for(const [d,col,l]of[[0,'rgba(6,6,8,.75)',3.4],[-1.2,'rgba(196,142,100,.55)',1.1]]){c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.ellipse(0,y+d,w(y),4.5*y/Yh,0,0,Math.PI);c.stroke()}}
  c.restore();c.strokeStyle='rgba(8,8,10,.85)';c.lineWidth=1.3;c.stroke(p);line(c,cote(s).map(([x,y])=>[x-s*.6,y]),'rgba('+(s>0?'255,206,146':'176,232,214')+',.75)',1.5);anse(1)};
DK.pierre=(c,F,l,h,k,q,g,pal,lis)=>LB.pierre(c,F,l,h,k,q,g,{pal,lis,nuit:'3,10,16'});   /* la pierre commune, dans la nuit du chapitre */
/* ---------- le Phare de pierre (dessin A17 : même silhouette, sommet vide, joug sans cloche), redessiné en volume ----------
   Repère : pied en (0,0), fût ±70 à ±46, galerie à -250, beffroi, toit, flèche à -412. o = {pal:[ombre, moyen, clair], rim, jo joint, s côté de la lumière (1 droite), toit, bois, brume:[rgb,a bas,a haut], epave} */
/* l'épave échouée au pied du Phare */
DK.epave=(c,o)=>{const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),{TAU,cl,rn,poly,line,ton}=DK,s=o.s||1;c.save();c.lineCap='round';c.lineJoin='round';
  /* épave prise dans les fondations, derrière le pied : coque brisée en volume */
  /* elle est échouée à côté de la tour, jamais dedans : o.epave = [décalage, hauteur] */
  const bo=o.bois.map(hx),[ex,ey]=o.epave.length?o.epave:[56,2],lp=(a,b,u)=>a+(b-a)*u,q2=(a,b,d)=>u=>[0,1].map(i=>(1-u)*(1-u)*a[i]+2*u*(1-u)*b[i]+u*u*d[i]),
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
      c.fillStyle=ton(o.bois,.4);c.fill(V);c.save();c.clip(V);for(let i=0;i<14;i++){const u=i/13,p=T_(u),k=.36+.26*pli(u)*s+.2*(s>0?u:(1-u)),w=1.9+.8*q();poly(c,[[p[0]-w,p[1]],[p[0]+w,p[1]],[p[0]+w*1.5+4*(1-u),p[1]+30],[p[0]+w+5*(1-u),p[1]+52],[p[0]-w+4*(1-u),p[1]+52],[p[0]-w*1.3+3*(1-u),p[1]+28]],ton(o.bois,cl(k)))}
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
    c.restore();c.restore();c.restore()};
/* le Phare : la tour commune (shared/js/33-phare.js), l'épave derrière ; o.seul : l'épave sans la tour ; o.nu : la tour sans l'épave (elle tangue, 83-cine-houle.js) */
DK.phare=(c,o)=>{const e=o.epave&&!o.nu;if(e)DK.epave(c,o);if(!e||!o.seul)LB.phare(c,o)};
/* palettes du Phare : nuit (lune à gauche ou à droite), aube */
DK.NUIT_P={pal:['#123440','#3d7075','#a9d9c8'],rim:'#e2fff2',jo:'#0a2029',lis:'222,255,242',toit:['#0c2430','#235059','#7db7ab'],bois:['#1c1a1e','#4a3f3b','#a08c78']};
DK.AUBE_P={pal:['#30284a','#75566d','#f0b38a'],rim:'#ffe9c4',jo:'#2a2138',lis:'255,228,190',toit:['#251f3a','#523f5c','#cf8c78'],bois:['#2a1e28','#6b4a48','#d79a74'],mousse:'rgba(70,84,84,.3)',boisJ:'#6a4a3c',fer:'#c98a5e'};
/* voile d'air sur un calque déjà peint (à appeler dans le calque) */
DK.air=(c,x0,y0,w,h,rgb,a0,a1)=>{c.save();c.globalCompositeOperation='source-atop';c.fillStyle=DK.lg(c,0,y0,0,y0+h,[[0,`rgba(${rgb},${a0})`],[1,`rgba(${rgb},${a1})`]]);c.fillRect(x0,y0,w,h);c.restore()};
