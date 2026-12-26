/* ---------- LB.ailes : décor élargi jusqu'aux bords de l'écran (paysage sur téléphone, écran large au PC) ----------
   Planche docs/planches/decors-larges.html. L'arène de combat garde ses 960 × 540 unités et sa place (centrée, toute la hauteur, LB.LAND_CSS) ;
   le canvas de l'arène (#c) s'élargit à tout l'écran et le monde est décalé de E unités : les « ailes », de part et d'autre.
   Le décor y est vraiment dessiné : chaque chapitre construit ses calques de décor avec LB.ailes.layer (même dessin, prolongé de X unités de
   chaque côté : ciel, sol, murs, éléments propres aux ailes). Ces calques se posent comme avant (drawImage(c,0,0,W,H), ou par morceaux) :
   la correspondance se fait ici, sur tout contexte (combat, menu, cinématiques). Sur l'arène, les aplats pleine largeur (teinte, éclair,
   fondu au noir) couvrent aussi les ailes, la vignette est étirée sur tout l'écran ; personnages et sorts débordent librement de l'arène.
   Pour le chapitre rien ne change : getBoundingClientRect et width de #c rendent l'arène (logique, toucher, tailles).
   En 16:9 et en portrait : X = E = 0, les calques ont leur taille d'avant. Pixels bruts sur tout le canvas : LB.ailes.raw(ctx), LB.ailes.rw(c). */
LB.AILES_T={max:170,tol:12,vigTol:14,low:520,side:12,padV:7};
LB.ailes=(()=>{
  const W=960,H=540,T=LB.AILES_T,A={},vigC=new WeakMap();
  /* marge des calques (unités) : celle de cet écran, fixée au chargement (l'APK est verrouillé en paysage) */
  const land=LB.pc||matchMedia('(max-height:'+T.low+'px) and (orientation:landscape)').matches;
  {const Q=LB.pc?LB.ECRAN_T.pc:T,sw=innerWidth-2*Q.side,sh=innerHeight-2*Q.padV,aw=Math.min(sw,sh*16/9);A.X=land&&sw>aw+4?Math.min(T.max,Math.ceil((sw-aw)/2*W/aw)+2):0}
  const X=A.X;A.XL=-X;A.XR=W+X;
  const P=CanvasRenderingContext2D.prototype,o={dI:P.drawImage,fR:P.fillRect,cR:P.clearRect,sT:P.setTransform,gT:P.getTransform},
    wd=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'width'),gb=Element.prototype.getBoundingClientRect;
  /* calque élargi : même appel que LB.cacheLayer(w,h,draw,o), dessin prolongé de X unités à gauche et à droite (repère du dessin inchangé) */
  A.layer=(w,h,draw,op)=>{if(!X)return LB.cacheLayer(w,h,draw,op);const c=LB.cacheLayer(w+2*X,h,x=>{x.translate(X,0);draw(x)},op);c.__ax=X;c.__aw=w;return c};
  /* repère du dessin d'un calque élargi (pour le retoucher après coup) */
  A.k=c=>c.width/((c.__aw||W)+2*(c.__ax||0));   /* px par unité d'un calque, élargi ou non */
  A.ctx=c=>{const x=c.getContext('2d'),k=c.width/((c.__aw||W)+2*(c.__ax||0));x.setTransform(k,0,0,k,(c.__ax||0)*k,0);return x};
  if(X)P.drawImage=function(img,...a){if(!img||!img.__ax)return o.dI.call(this,img,...a);
    const w=img.__aw,ax=img.__ax,k=img.width/(w+2*ax);
    if(a.length===4){const s=a[2]/w;return o.dI.call(this,img,a[0]-ax*s,a[1],a[2]+2*ax*s,a[3])}
    if(a.length===8)return o.dI.call(this,img,a[0]+ax*k,a[1],a[2],a[3],a[4],a[5],a[6],a[7]);
    return o.dI.call(this,img,ax*k,0,w*k,img.height,a[0]-ax,a[1],w*k,img.height)};
  let cv=null,cx=null,bw=0,u=1,E=0,off=0,ar=null;   /* bw : largeur crue par le chapitre (px) ; u : px par unité ; off : décalage du monde (px) */
  function geo(){const st=cv&&cv.parentElement;if(!st)return;const s=gb.call(st),aw=Math.min(s.width,s.height*16/9);   /* l'arène 16:9 prend toute la hauteur */
    const on=X&&s.width>aw+4;ar=on?new DOMRect(s.left+(s.width-aw)/2,s.top,aw,s.height):null;E=A.E=on?Math.min(X,(s.width-aw)/2*W/aw):0}
  function apply(){const want=Math.round(bw+2*E*u);if(wd.get.call(cv)!==want)wd.set.call(cv,want);off=E*u}
  function full(x,y,w,h){const m=o.gT.call(cx),a=m.a/u,b=m.b/u,c=m.c/u,d=m.d/u,e=(m.e-off)/u,f=m.f/u,X0=a*x+c*y+e,X1=a*(x+w)+c*y+e,Y0=b*x+d*y+f,Y1=b*x+d*(y+h)+f;
    return Math.min(X0,X1)<T.tol&&Math.max(X0,X1)>W-T.tol&&Math.abs(Y1-Y0)>T.tol?{l:Math.min(X0,X1),r:Math.max(X0,X1),hh:Math.abs(Y1-Y0)}:null}
  function vig(img){if(!(img.width>200)||img.__ax)return false;const k=vigC.get(img);if(k&&k.w===img.width)return k.v;let v=false;
    try{const t=document.createElement('canvas');t.width=t.height=1;const g=t.getContext('2d');
      o.dI.call(g,img,img.width*.5,img.height*.5,1,1,0,0,1,1);const c=g.getImageData(0,0,1,1).data[3];o.cR.call(g,0,0,1,1);
      o.dI.call(g,img,img.width*.02,img.height*.5,1,1,0,0,1,1);const e=g.getImageData(0,0,1,1).data[3];v=c<8&&e>20}catch(e){}
    vigC.set(img,{w:img.width,v});return v}
  /* un aplat pleine largeur de l'arène couvre aussi les ailes : même aplat, élargi (repère du jeu) */
  function wideFill(fn){const m=o.gT.call(cx);cx.save();o.sT.call(cx,u,0,0,u,off,0);cx.beginPath();cx.rect(-E,-1,W+2*E,H+2);cx.clip();
    o.sT.call(cx,m.a,m.b,m.c,m.d,m.e,m.f);const iv=new DOMMatrix([m.a,m.b,m.c,m.d,m.e,m.f]).inverse(),p0=iv.transformPoint({x:0,y:0}),p1=iv.transformPoint({x:wd.get.call(cv),y:cv.height});
    fn(Math.min(p0.x,p1.x),Math.min(p0.y,p1.y),Math.abs(p1.x-p0.x),Math.abs(p1.y-p0.y));cx.restore()}
  function attach(){cv=LB.$('c');if(!cv||!X)return;cx=cv.getContext('2d');bw=wd.get.call(cv);u=bw/W;
    Object.defineProperty(cv,'width',{configurable:true,get(){return bw||wd.get.call(cv)},set(v){bw=v;u=v/W;geo();apply()}});
    cv.getBoundingClientRect=()=>{geo();return ar||gb.call(cv)};
    cx.setTransform=function(a,...r){if(!off)return o.sT.call(cx,a,...r);if(typeof a==='object'&&a)return o.sT.call(cx,a.a,a.b,a.c,a.d,a.e+off,a.f);return o.sT.call(cx,a,r[0],r[1],r[2],r[3]+off,r[4])};
    cx.resetTransform=()=>o.sT.call(cx,1,0,0,1,off,0);
    cx.getTransform=()=>{const m=o.gT.call(cx);m.e-=off;return m};
    cx.clearRect=(x,y,w,h)=>{if(off&&full(x,y,w,h)){cx.save();o.sT.call(cx,1,0,0,1,0,0);o.cR.call(cx,0,0,wd.get.call(cv),cv.height);cx.restore();return}o.cR.call(cx,x,y,w,h)};
    cx.fillRect=(x,y,w,h)=>{if(off&&full(x,y,w,h)){const m=o.gT.call(cx);if(Math.abs(m.b)<1e-6&&Math.abs(m.c)<1e-6){wideFill((X0,Y0,Wd,Hd)=>o.fR.call(cx,Math.min(x,X0),y,Math.max(x+w,X0+Wd)-Math.min(x,X0),h));return}}o.fR.call(cx,x,y,w,h)};
    cx.drawImage=(img,...a)=>{
      if(off&&img&&!img.__ax&&a.length===4&&img.width>W*.2){const f=full(...a);
        if(f&&f.l>-T.vigTol&&f.r<W+T.vigTol&&f.hh>H-20&&vig(img)){cx.save();o.sT.call(cx,u,0,0,u,off,0);o.dI.call(cx,img,-E,0,W+2*E,H);cx.restore();return}}   /* vignette : tout l'écran */
      P.drawImage.call(cx,img,...a)};
    const re=()=>{geo();apply()};addEventListener('resize',re);addEventListener('orientationchange',re);re()}
  attach();
  A.raw=X_=>o.sT.call(X_,1,0,0,1,0,0);
  /* secousse, caméra : le décor glisse et découvre une bande vide à un bord. À prendre une fois la caméra posée (const b=LB.ailes.bords(ctx)), à rendre après
     restore, avant la vignette (b()) : la bande reçoit le reflet de l'image voisine. Rien à découvert : rien de dessiné. Caméra droite seulement. */
  A.bords=c=>{const m=o.gT.call(c);return()=>{const w=A.rw(c.canvas),h=c.canvas.height,L=m.e-X*m.a,R=m.e+(W+X)*m.a,Hh=m.f,B=m.f+H*m.d,g=v=>v>.5?Math.min(80,Math.ceil(v)+1):0,l=g(L),r=g(w-R),t=g(Hh),b=g(h-B);
    if(!(l||r||t||b))return;c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';
    const f=(sx,sy,ex,ey,x,y,dw,dh)=>{o.sT.call(c,sx,0,0,sy,ex,ey);o.dI.call(c,c.canvas,x,y,dw,dh,x,y,dw,dh)};
    if(l)f(-1,1,2*l,0,l,0,l,h);if(r)f(-1,1,2*(w-r),0,w-2*r,0,r,h);if(t)f(1,-1,0,2*t,0,t,w,t);if(b)f(1,-1,0,2*(h-b),0,h-2*b,w,b);c.restore()}};
  A.rw=c=>c===cv?wd.get.call(cv):c.width;
  return A;
})();
