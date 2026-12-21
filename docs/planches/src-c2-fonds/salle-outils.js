/* ===== Salle des miroirs : outils (injectés dans la portée de DEC, 17-decors.js) =====
   Lumière posée surface par surface (pierre, planche, dalle), jamais en halo : chaque pièce prend son ton selon la source froide et la source chaude. Tout est cuit dans les calques. */
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mel=(a,b,k)=>{k=k<0?0:k>1?1:k;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]},
  rg=(a,o)=>'rgba('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+','+(o==null?1:o)+')';
const borne=v=>v<0?0:v>1?1:v;
/* ton d'une surface : ombre -> froid (kf) -> chaud (kc), avec une variation v propre à la pièce */
const ton=(M,kf,kc,v)=>{const b=mel(mel(M.o,M.f,kf),M.c,kc),k=1+(v||0);return[Math.min(255,b[0]*k),Math.min(255,b[1]*k),Math.min(255,b[2]*k)]};
/* pierres : assises irrégulières, chacune peinte d'un ton (lum(x,y) -> [froid, chaud]) ; arête claire seulement là où la lumière passe, joint noyé dans l'ombre */
function pierres(c,clip,box,seed,o){const r=rnd(seed),[x0,y0,w,h]=box;c.save();if(clip)c.clip(clip);let y=y0;
  while(y<y0+h){const hh=o.h*(.86+r()*.3);let x=x0-r()*o.w[1];
    while(x<x0+w){const sw=o.w[0]+r()*(o.w[1]-o.w[0]),mx=x+sw/2,my=y+hh/2,L=o.lum(mx,my),v=(r()-.5)*(o.v==null?.24:o.v),t=ton(o.M,L[0],L[1],v),k=Math.max(L[0],L[1]);
      c.fillStyle=rg(ton(o.M,L[0]*(o.j||.6),L[1]*(o.j||.6)*.85,-.2));c.fillRect(x,y,sw+1,hh+1);
      const e=1.1+r()*1.1,q=()=>r()*2.2;c.fillStyle=rg(t);c.beginPath();c.moveTo(x+e+q(),y+e);c.lineTo(x+sw-e-q(),y+e);c.lineTo(x+sw-e,y+e+q());c.lineTo(x+sw-e,y+hh-e-q());c.lineTo(x+sw-e-q(),y+hh-e);c.lineTo(x+e+q(),y+hh-e);c.lineTo(x+e,y+hh-e-q());c.lineTo(x+e,y+e+q());c.closePath();c.fill();
      /* deux touches dans la pierre, ombre au pied, accroche en tête */
      const a=ton(o.M,L[0]*1.35+.05,L[1]*1.3,.14+v),n=ton(o.M,L[0]*.5,L[1]*.5,-.14);
      c.lineCap='round';c.strokeStyle=rg(a,.5);c.lineWidth=hh*.2;c.beginPath();c.moveTo(x+sw*(.16+r()*.2),y+hh*(.28+r()*.1));c.lineTo(x+sw*(.5+r()*.3),y+hh*(.3+r()*.1));c.stroke();
      c.strokeStyle=rg(n,.55);c.lineWidth=hh*.18;c.beginPath();c.moveTo(x+sw*(.2+r()*.3),y+hh*.8);c.lineTo(x+sw*(.7+r()*.2),y+hh*(.76+r()*.08));c.stroke();
      if(k>.16){c.fillStyle=rg(ton(o.M,L[0]*1.5+.12,L[1]*1.5,.4),Math.min(.85,k*1.3));c.fillRect(x+3,y+e,sw-6,1.2)}
      if(r()<.07){c.strokeStyle=rg(n,.8);c.lineWidth=1.1;c.beginPath();c.moveTo(x+sw*.3,y+e);c.lineTo(x+sw*.42,y+hh*.45);c.lineTo(x+sw*.36,y+hh*.7);c.stroke()}
      x+=sw}
    y+=hh}
  c.restore()}
/* bordé : longues planches (mêmes règles que pierres), fil du bois, abouts cloués ; cour(x,y) -> y : courbure de la coque */
function bordes(c,clip,box,seed,o){const r=rnd(seed),[x0,y0,w,h]=box,cb=o.cour||((x,y)=>y);c.save();if(clip)c.clip(clip);c.lineCap='butt';
  for(let y=y0;y<y0+h;y+=o.h){let x=x0-r()*o.w[1];
    while(x<x0+w){const sw=o.w[0]+r()*(o.w[1]-o.w[0]),v=(r()-.5)*(o.v==null?.26:o.v),n=Math.max(1,Math.round(sw/26));
      for(let i=0;i<n;i++){const xa=x+sw*i/n,xb=x+sw*(i+1)/n,L=o.lum((xa+xb)/2,y+o.h/2),t=ton(o.M,L[0],L[1],v),ya=cb(xa,y),yb=cb(xb,y),za=cb(xa,y+o.h),zb=cb(xb,y+o.h);
        c.fillStyle=rg(t);c.beginPath();c.moveTo(xa,ya);c.lineTo(xb+.6,yb);c.lineTo(xb+.6,zb);c.lineTo(xa,za);c.closePath();c.fill();
        c.strokeStyle=rg(ton(o.M,L[0]*.4,L[1]*.4,-.45),.9);c.lineWidth=1.8;c.beginPath();c.moveTo(xa,za-.6);c.lineTo(xb+.6,zb-.6);c.stroke();
        const k=Math.max(L[0],L[1]);if(k>.1){c.strokeStyle=rg(ton(o.M,L[0]*1.4+.1,L[1]*1.4,.35),Math.min(.8,k*1.1));c.lineWidth=1.1;c.beginPath();c.moveTo(xa,ya+.8);c.lineTo(xb+.6,yb+.8);c.stroke()}
        c.strokeStyle=rg(ton(o.M,L[0]*.6,L[1]*.6,-.22),.5);c.lineWidth=.9+r();for(let j=0;j<2;j++){const u=.2+r()*.6;c.beginPath();c.moveTo(xa+r()*6,ya+(za-ya)*u);c.lineTo(xb-r()*8,yb+(zb-yb)*(u+(r()-.5)*.08));c.stroke()}}
      const L=o.lum(x,y+o.h/2),d=rg(ton(o.M,L[0]*.3,L[1]*.3,-.5),.95);c.fillStyle=d;const yy=cb(x,y);c.fillRect(x-.8,yy,1.7,o.h);c.fillRect(x+3,yy+o.h*.24,1.9,1.9);c.fillRect(x+3,yy+o.h*.66,1.9,1.9);c.fillRect(x-6,yy+o.h*.24,1.9,1.9);c.fillRect(x-6,yy+o.h*.66,1.9,1.9);
      x+=sw}}
  c.restore()}
/* sol en fuite vers V : rangées ys (croissantes), pas p en bas d'écran ; dalle(c, quad, x, y, rang, hasard) peint chaque pièce */
function solFuite(V,ys,p,seed,cb,dec){const r=rnd(seed),bas=ys[ys.length-1],X=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(bas-V[1]);
  for(let j=0;j<ys.length-1;j++){const a=ys[j],b=ys[j+1],s=dec?((j*.37)%1)*p:0,n=Math.ceil((W/2+AX+60)/p*(bas-V[1])/(a-V[1]))+1;
    for(let i=-n;i<=n;i++){const x=V[0]+i*p+s;cb([[X(x,a),a],[X(x+p,a),a],[X(x+p,b),b],[X(x,b),b]],(X(x,a)+X(x+p,a)+X(x,b)+X(x+p,b))/4,(a+b)/2,j,r,i)}}}
/* dalle peinte : fond d'ombre, face au ton, accroche du bord loin, une touche */
function dallePeinte(c,q,M,L,r,e){const v=(r()-.5)*.26,m=[(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,(q[0][1]+q[2][1])/2],s=1-(e||.03);
  poly(c,q,rg(ton(M,L[0]*.4,L[1]*.35,-.4)));const g=q.map(p=>[m[0]+(p[0]-m[0])*s,p[1]+(p[1]<m[1]?.8:-.9)]);poly(c,g,rg(ton(M,L[0],L[1],v)));
  const k=Math.max(L[0],L[1]);if(k>.08)line(c,[g[0],g[1]],rg(ton(M,L[0]*1.4+.1,L[1]*1.4,.35),Math.min(.9,k*1.2)),1.1);
  const w=g[1][0]-g[0][0],h=g[2][1]-g[1][1],y=g[0][1]+h*(.35+r()*.3),x=g[0][0]+w*(.15+r()*.3);c.lineCap='round';line(c,[[x,y],[x+w*(.25+r()*.3),y]],rg(ton(M,L[0]*(r()<.5?1.3:.6),L[1]*(r()<.5?1.3:.7),v),.6),Math.max(1,h*.16))}
/* touches de lumière puis d'ombre dans une forme */
const peau=(c,p,b,n,seed,lu,om,an,l,w)=>{B(c,p,b,n,lu,seed,an,l,w);B(c,p,b,n,om,seed+3,an+.1,l*1.1,w*1.15)};
/* pièce à trois tons : la même forme décalée à l'opposé de la lumière laisse un bord clair, puis un ventre sombre */
function relief(c,p,lit,mid,sh,dx,dy,k){c.save();c.clip(p);c.fillStyle=lit;c.fill(p);c.translate(dx,dy);c.fillStyle=mid;c.fill(p);if(sh){c.translate(dx*(k||3),dy*(k||3));c.fillStyle=sh;c.fill(p)}c.restore()}
