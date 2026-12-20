/* Planche « décors élargis » (paysage sur téléphone). L'arène de combat garde ses 960 × 540 unités ; le canvas #c s'élargit jusqu'aux bords de
   l'écran et le monde est décalé de E unités. Chaque calque ou aplat du décor qui couvre toute la largeur de l'arène (ciel, murs, sol, eau,
   brume, fondus) est aussitôt prolongé dans les deux ailes, dans l'ordre du dessin : les personnages et les sorts, dessinés après, passent
   par-dessus et débordent naturellement de l'arène (le boss n'est plus coupé au bord de l'arène). La vignette de la phase est étirée sur toute
   la largeur. Ni la logique, ni les positions, ni le toucher ne changent : pour le chapitre, l'arène reste 960 × 540. */
window.AIL=(()=>{
  const W=960,H=540,M=5,A={on:true};A.full=()=>0;
  const P=CanvasRenderingContext2D.prototype,o={dI:P.drawImage,fR:P.fillRect,cR:P.clearRect,sT:P.setTransform,rT:P.resetTransform,gT:P.getTransform};
  const wd=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'width'),gb=Element.prototype.getBoundingClientRect;
  let once=0,cv=null,bw=0,u=1,E=0,off=0,ar=null;   /* bw : largeur crue par le chapitre (px) ; u : px par unité ; off : décalage du monde (px) */
  function geo(){const st=document.getElementById('stage');if(!st)return;const s=gb.call(st),aw=Math.min(s.width,s.height*16/9);   /* l'arène 16:9 prend toute la hauteur */
    const on=A.on&&s.width>aw+4;ar=on?new DOMRect(s.left+(s.width-aw)/2,s.top,aw,s.height):null;E=on?(s.width-aw)/2*W/aw:0}
  function apply(){if(!cv)return;const want=Math.round(bw+2*E*u);if(wd.get.call(cv)!==want)wd.set.call(cv,want);off=E*u}
  function isMain(c){return cv&&c.canvas===cv}
  function cur(c){const m=o.gT.call(c);return[m.a/u,m.b/u,m.c/u,m.d/u,(m.e-off)/u,m.f/u]}
  function full(c,x,y,w,h){const m=cur(c),X0=m[0]*x+m[2]*y+m[4],X1=m[0]*(x+w)+m[2]*y+m[4],Y0=m[1]*x+m[3]*y+m[5],Y1=m[1]*x+m[3]*(y+h)+m[5];
    return Math.min(X0,X1)<12&&Math.max(X0,X1)>W-12&&Math.abs(Y1-Y0)>12?{l:Math.min(X0,X1),r:Math.max(X0,X1),hh:Math.abs(Y1-Y0)}:null}
  /* prolonge un dessin dans les deux ailes : reflet décalé de M unités (le bord exact d'un calque est souvent ombré) */
  /* mémoire des ailes : quand une image de l'arène passe par un tampon (pause figée, transition), les ailes gardent le dernier décor */
  const snap=document.createElement('canvas'),sx=snap.getContext('2d');let fr=0,sfr=-1,drew=0,dec=0;
  function wings(c0,draw){if(!E)return;dec=1;const m=o.gT.call(c0),cw=wd.get.call(cv),ch=cv.height;
    if(sfr!==fr){sfr=fr;if(snap.width!==cw||snap.height!==ch){snap.width=cw;snap.height=ch}o.cR.call(sx,0,0,cw,ch)}
    sx.globalAlpha=c0.globalAlpha;sx.globalCompositeOperation=c0.globalCompositeOperation;sx.fillStyle=c0.fillStyle;sx.filter=c0.filter||'none';
    for(const c of [c0,sx])for(const s of [-1,1]){c.save();o.sT.call(c,1,0,0,1,0,0);c.beginPath();s<0?c.rect(0,0,off+1,ch):c.rect(off+W*u-1,0,cw,ch);c.clip();
      o.sT.call(c,-u,0,0,u,s<0?off+2*M*u:off+2*(W-M)*u,0);c.transform(m.a/u,m.b/u,m.c/u,m.d/u,(m.e-off)/u,m.f/u);draw(c);c.restore()}}
  const vigC=new WeakMap(),DEC=new WeakSet();
  /* seuls les calques pré-rendus du décor (LB.cacheLayer) se prolongent : jamais un tampon où sont peints les personnages */
  A.DEC=DEC;
  if(typeof LB!=='undefined'&&LB.cacheLayer){const cL=LB.cacheLayer;LB.cacheLayer=(...a)=>{const c=cL(...a);DEC.add(c);return c}}
  function vig(img){if(!(img.width>200))return false;const k=vigC.get(img);if(k&&k.w===img.width)return k.v;let v=false;
    try{const t=document.createElement('canvas');t.width=t.height=1;const g=t.getContext('2d');
      o.dI.call(g,img,img.width*.5,img.height*.5,1,1,0,0,1,1);const c=g.getImageData(0,0,1,1).data[3];o.cR.call(g,0,0,1,1);
      o.dI.call(g,img,img.width*.02,img.height*.5,1,1,0,0,1,1);const e=g.getImageData(0,0,1,1).data[3];v=c<8&&e>20}catch(e){}
    vigC.set(img,{w:img.width,v});return v}
  /* setTransform(1,0,0,1,0,0) sur le canvas de l'arène = travail en pixels bruts sur tout le canvas (copie, ombrage d'un bloc) : pas de décalage */
  P.setTransform=function(a,...r){if(isMain(this)&&off){if(typeof a==='object'&&a)return o.sT.call(this,a.a,a.b,a.c,a.d,a.e+off,a.f);return o.sT.call(this,a,r[0],r[1],r[2],r[3]+off,r[4])}return o.sT.call(this,a,...r)};
  P.resetTransform=function(){if(isMain(this)&&off)return o.sT.call(this,1,0,0,1,off,0);return o.rT.call(this)};
  P.getTransform=function(){const m=o.gT.call(this);if(isMain(this)&&off)m.e-=off;return m};
  P.clearRect=function(x,y,w,h){if(isMain(this)&&off&&full(this,x,y,w,h)){this.save();o.sT.call(this,1,0,0,1,0,0);o.cR.call(this,0,0,wd.get.call(cv),cv.height);this.restore();return}return o.cR.call(this,x,y,w,h)};
  P.fillRect=function(x,y,w,h){const r=o.fR.call(this,x,y,w,h);if(isMain(this)&&off&&full(this,x,y,w,h))wings(this,g=>o.fR.call(g,x,y,w,h));return r};
  P.drawImage=function(img,...a){if(isMain(this))drew=1;
    if(isMain(this)&&off&&img){let dx,dy,dw,dh;if(a.length===2){[dx,dy]=a;dw=img.width;dh=img.height}else if(a.length===4)[dx,dy,dw,dh]=a;else[,,,,dx,dy,dw,dh]=a;
      let f=!img.__actor&&full(this,dx,dy,dw,dh);   /* calque du décor (LB.cacheLayer), ou image posée pile sur l'arène (calque propre au chapitre) */
      if(f&&!DEC.has(img)&&(img.width===bw||img.width===wd.get.call(cv)||f.l<-14||f.r>W+14||img instanceof HTMLVideoElement))f=null;   /* tampon de l'arène ou grande image de personnage : jamais prolongé */
      if(f){if(f.l>-14&&f.r<W+14&&f.hh>H-20&&vig(img)){   /* vignette : étirée sur tout l'écran */
          this.save();o.sT.call(this,u,0,0,u,0,0);this.globalCompositeOperation=this.globalCompositeOperation;o.dI.call(this,img,0,0,W+2*E,H);this.restore();return}
        const r=o.dI.call(this,img,...a);wings(this,g=>o.dI.call(g,img,...a));return r}}
    return o.dI.call(this,img,...a)};
  function hook(){cv=document.getElementById('c');if(!cv)return false;
    Object.defineProperty(cv,'width',{configurable:true,get(){return bw||wd.get.call(cv)},set(v){bw=v;u=v/W;geo();apply()}});
    cv.getBoundingClientRect=function(){geo();return ar||gb.call(cv)};
    bw=wd.get.call(cv);u=bw/W;return true}
  if(!hook())document.addEventListener('DOMContentLoaded',hook);
  (function tick(){requestAnimationFrame(()=>{
    if(off&&drew&&!dec&&sfr>=0){const c=cv.getContext('2d'),cw=wd.get.call(cv),ch=cv.height;c.save();o.sT.call(c,1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='destination-over';
      c.beginPath();c.rect(0,0,off+1,ch);c.rect(off+W*u-1,0,cw,ch);c.clip();o.dI.call(c,snap,0,0);c.restore()}
    drew=dec=0;fr++;tick()})})();
  addEventListener('resize',()=>{geo();apply()});
  /* pour un chapitre qui travaille en pixels bruts sur tout le canvas (C3 : masse du chef en volume) */
  A.raw=X=>o.sT.call(X,1,0,0,1,0,0);A.rw=c=>c===cv?wd.get.call(cv):c.width;
  A.set=on=>{A.on=on;document.documentElement.classList.toggle('ail',on);geo();apply()};
  document.documentElement.classList.add('ail');setTimeout(()=>{geo();apply()},0);
  return A;
})();
