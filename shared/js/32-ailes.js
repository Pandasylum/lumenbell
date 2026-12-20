/* ---------- LB.ailes : décor élargi jusqu'aux bords de l'écran (paysage sur téléphone) ----------
   Planche docs/planches/decors-larges.html. L'arène de combat garde ses 960 × 540 unités et sa place (centrée, toute la hauteur, LB.LAND_CSS) ;
   le canvas de l'arène (#c) s'élargit à tout l'écran et le monde est décalé de E unités (les « ailes », de part et d'autre).
   Chaque calque du décor qui couvre toute la largeur de l'arène (LB.cacheLayer ou image posée pile sur l'arène : ciel, murs, sol, eau) et chaque
   aplat pleine largeur (brume, teinte, éclair, fondu au noir) est prolongé aussitôt dans les deux ailes, dans l'ordre du dessin, en reflet décalé
   de AILES_T.m unités (le bord exact d'un calque est souvent ombré). Les personnages et les sorts, dessinés ensuite, débordent naturellement
   de l'arène : le boss n'est plus coupé au bord. La vignette de la phase est étirée sur tout l'écran.
   Jamais prolongés : un tampon de la taille de l'arène (il porte les personnages), une grande image qui dépasse l'arène (sprite), un calque
   marqué LB.ailes.actor(c). Pour le chapitre rien ne change : getBoundingClientRect et width de #c rendent l'arène (logique, toucher, tailles).
   Hors paysage bas (ordinateur, portrait), l'arène remplit déjà la scène : E = 0, aucun effet. Un chapitre qui travaille en pixels bruts
   sur tout le canvas utilise LB.ailes.raw(ctx) et LB.ailes.rw(canvas). */
LB.AILES_T={m:5,tol:12,vigTol:14};
LB.ailes=(()=>{
  const W=960,H=540,T=LB.AILES_T,A={E:0},DEC=new WeakSet(),ACT=new WeakSet(),vigC=new WeakMap();
  const cL=LB.cacheLayer;LB.cacheLayer=(...a)=>{const c=cL(...a);DEC.add(c);return c};
  const P=CanvasRenderingContext2D.prototype,o={dI:P.drawImage,fR:P.fillRect,cR:P.clearRect,sT:P.setTransform,gT:P.getTransform},
    wd=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'width'),gb=Element.prototype.getBoundingClientRect;
  let cv=null,cx=null,bw=0,u=1,E=0,off=0,ar=null;   /* bw : largeur crue par le chapitre (px) ; u : px par unité ; off : décalage du monde (px) */
  /* mémoire des ailes : une image passée par un tampon (pause figée, transition) garde le dernier décor sur les côtés */
  const snap=document.createElement('canvas'),sx=snap.getContext('2d');let fr=0,sfr=-1,drew=0,dec=0;
  function geo(){const st=cv&&cv.parentElement;if(!st)return;const s=gb.call(st),aw=Math.min(s.width,s.height*16/9);   /* l'arène 16:9 prend toute la hauteur */
    const on=s.width>aw+4;ar=on?new DOMRect(s.left+(s.width-aw)/2,s.top,aw,s.height):null;E=A.E=on?(s.width-aw)/2*W/aw:0}
  function apply(){const want=Math.round(bw+2*E*u);if(wd.get.call(cv)!==want)wd.set.call(cv,want);off=E*u}
  function full(x,y,w,h){const m=o.gT.call(cx),a=m.a/u,b=m.b/u,c=m.c/u,d=m.d/u,e=(m.e-off)/u,f=m.f/u,X0=a*x+c*y+e,X1=a*(x+w)+c*y+e,Y0=b*x+d*y+f,Y1=b*x+d*(y+h)+f;
    return Math.min(X0,X1)<T.tol&&Math.max(X0,X1)>W-T.tol&&Math.abs(Y1-Y0)>T.tol?{l:Math.min(X0,X1),r:Math.max(X0,X1),hh:Math.abs(Y1-Y0)}:null}
  function wings(draw){dec=1;const m=o.gT.call(cx),cw=wd.get.call(cv),ch=cv.height;
    if(sfr!==fr){sfr=fr;if(snap.width!==cw||snap.height!==ch){snap.width=cw;snap.height=ch}o.cR.call(sx,0,0,cw,ch)}
    sx.globalAlpha=cx.globalAlpha;sx.globalCompositeOperation=cx.globalCompositeOperation;sx.fillStyle=cx.fillStyle;sx.filter=cx.filter||'none';
    for(const c of [cx,sx])for(const s of [-1,1]){c.save();o.sT.call(c,1,0,0,1,0,0);c.beginPath();s<0?c.rect(0,0,off+1,ch):c.rect(off+W*u-1,0,cw,ch);c.clip();
      o.sT.call(c,-u,0,0,u,s<0?off+2*T.m*u:off+2*(W-T.m)*u,0);c.transform(m.a/u,m.b/u,m.c/u,m.d/u,(m.e-off)/u,m.f/u);draw(c);c.restore()}}
  function vig(img){if(!(img.width>200))return false;const k=vigC.get(img);if(k&&k.w===img.width)return k.v;let v=false;
    try{const t=document.createElement('canvas');t.width=t.height=1;const g=t.getContext('2d');
      o.dI.call(g,img,img.width*.5,img.height*.5,1,1,0,0,1,1);const c=g.getImageData(0,0,1,1).data[3];o.cR.call(g,0,0,1,1);
      o.dI.call(g,img,img.width*.02,img.height*.5,1,1,0,0,1,1);const e=g.getImageData(0,0,1,1).data[3];v=c<8&&e>20}catch(e){}
    vigC.set(img,{w:img.width,v});return v}
  function attach(){cv=LB.$('c');if(!cv)return;cx=cv.getContext('2d');bw=wd.get.call(cv);u=bw/W;
    Object.defineProperty(cv,'width',{configurable:true,get(){return bw||wd.get.call(cv)},set(v){bw=v;u=v/W;geo();apply()}});
    cv.getBoundingClientRect=()=>{geo();return ar||gb.call(cv)};
    cx.setTransform=function(a,...r){if(!off)return o.sT.call(cx,a,...r);if(typeof a==='object'&&a)return o.sT.call(cx,a.a,a.b,a.c,a.d,a.e+off,a.f);return o.sT.call(cx,a,r[0],r[1],r[2],r[3]+off,r[4])};
    cx.resetTransform=()=>o.sT.call(cx,1,0,0,1,off,0);
    cx.getTransform=()=>{const m=o.gT.call(cx);m.e-=off;return m};
    cx.clearRect=(x,y,w,h)=>{if(off&&full(x,y,w,h)){cx.save();o.sT.call(cx,1,0,0,1,0,0);o.cR.call(cx,0,0,wd.get.call(cv),cv.height);cx.restore();return}o.cR.call(cx,x,y,w,h)};
    cx.fillRect=(x,y,w,h)=>{drew=1;o.fR.call(cx,x,y,w,h);if(off&&full(x,y,w,h))wings(c=>o.fR.call(c,x,y,w,h))};
    cx.drawImage=(img,...a)=>{drew=1;
      if(off&&img&&!ACT.has(img)){let dx,dy,dw,dh;if(a.length===2){[dx,dy]=a;dw=img.width;dh=img.height}else if(a.length===4)[dx,dy,dw,dh]=a;else[,,,,dx,dy,dw,dh]=a;
        let f=full(dx,dy,dw,dh);
        if(f&&!DEC.has(img)&&(img.width===bw||img.width===wd.get.call(cv)||f.l<-T.vigTol||f.r>W+T.vigTol||img instanceof HTMLVideoElement))f=null;
        if(f){if(f.l>-T.vigTol&&f.r<W+T.vigTol&&f.hh>H-20&&vig(img)){cx.save();o.sT.call(cx,u,0,0,u,0,0);o.dI.call(cx,img,0,0,W+2*E,H);cx.restore();return}   /* vignette : tout l'écran */
          o.dI.call(cx,img,...a);wings(c=>o.dI.call(c,img,...a));return}}
      o.dI.call(cx,img,...a)};
    (function tick(){requestAnimationFrame(()=>{
      if(off&&drew&&!dec&&sfr>=0){cx.save();o.sT.call(cx,1,0,0,1,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='destination-over';
        cx.beginPath();cx.rect(0,0,off+1,cv.height);cx.rect(off+W*u-1,0,wd.get.call(cv),cv.height);cx.clip();o.dI.call(cx,snap,0,0);cx.restore()}
      drew=dec=0;fr++;tick()})})();
    const re=()=>{geo();apply()};addEventListener('resize',re);addEventListener('orientationchange',re);re()}
  attach();
  A.actor=c=>{if(c)ACT.add(c);return c};
  A.raw=X=>o.sT.call(X,1,0,0,1,0,0);
  A.rw=c=>c===cv?wd.get.call(cv):c.width;
  return A;
})();
