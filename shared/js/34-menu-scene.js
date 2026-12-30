/* ---------- LB.menuScene : la scène d'un menu de chapitre (décision docs/decisions/2026-12-21-hub-menus.md) ----------
   LB.menuScene(id du canvas, A => scène) ; scène = {build(), libere(), draw(c,t,R)} ou {build(), libere(), lent(c,t,R), vif(c,t,R)}.
   Le canvas a la forme de l'écran : repère 960 x 540, prolongé de A.E unités de chaque côté en paysage large ; rien n'est rogné en haut sur téléphone.
   max (facultatif) : prolongement que le décor de la scène sait couvrir ; au-delà le canvas est rogné par le CSS (object-fit:cover), jamais de bande vide.
   lent : décor (bouge de moins d'un pixel par image), gardé dans un calque et repeint par bandes ; vif : Veilleur, braises, à chaque image.
   30 images/s ; boucle arrêtée dès que le menu se ferme ou qu'un film le couvre (LB.cine.active()), calques rendus après `libere` s ; mouvement réduit : une seule image fixe, yeux allumés. Aucun Math.random. */
LB.MENU_SCENE_T={S:1.5,        /* pixels par unité, quel que soit l'écran (fluidité mobile) */
  large:170,                   /* prolongement maximal de chaque côté (unités) */
  pas:26,                      /* écart mini entre deux images (ms) : 30 images/s à 60 et 90 Hz */
  bandes:2,saut:.3,            /* décor lent : repeint en n images ; après un trou de `saut` s, repeint entier */
  libere:3,fixe:7,             /* s de menu fermé avant de rendre la mémoire ; instant montré en mouvement réduit */
  oeil:{cycle:[[5.2,1.4],[2.6,.9],[7.8,2.2],[3.4,.6],[4.4,1.8],[2.1,1.1]],monte:1.1,descend:.9}};   /* yeux dans l'ombre : [allumé, éteint] (s), fondus lents */
LB.menuScene=(id,faire)=>{
  const T=LB.MENU_SCENE_T,S=LB.pc?Math.max(T.S,LB.dpr):T.S,V=LB.vol,menu=document.getElementById('menu'),cv=document.getElementById(id);if(!menu||!cv)return null;
  const cx=cv.getContext('2d');let c=cx,fond=null,fx=null,bande=0,tf=-9,E=0,pret=false,ouvert=false,raf=0,last=0,t0=0,vide=0,cache=0;
  const suivi=LB.mem.tracker();   /* calques faits par A.calque et A.lisere : leurs pixels sont rendus avec la scène, sans attendre le ramasse-miettes */
  /* calque : de -E-m à 960+E+m, y0 à y1 */
  const calque=(draw,o)=>{o=o||{};const m=o.m==null?18:o.m,x0=o.x0==null?-E-m:o.x0,x1=o.x1==null?960+E+m:o.x1,y0=o.y0||0,y1=o.y1==null?540:o.y1,k=o.k||S,e=suivi.add(V.mk(Math.round((x1-x0)*k),Math.round((y1-y0)*k))),q=e.getContext('2d');
    q.scale(k,k);q.translate(-x0,-y0);draw(q);return{e,x:x0,y:y0,w:x1-x0,h:y1-y0,bx:V.decoupe(e)}};
  const A={E:0,S,calque,
    pose(b,dx,dy,a){if(a!=null)c.globalAlpha=a;V.pose(c,b.e,b.bx||(b.bx=V.decoupe(b.e)),b.x+(dx||0),b.y+(dy||0),b.w,b.h);if(a!=null)c.globalAlpha=1},
    oeil(t){const O=T.oeil,L=O.cycle.reduce((s,[a,b])=>s+a+b,0),l=u=>u*u*(3-2*u);t=((t%L)+L)%L;for(const [a,b] of O.cycle){if(t<a)return t<O.monte?l(t/O.monte):1;t-=a;if(t<b)return t<O.descend?1-l(t/O.descend):0;t-=b}return 1},
    /* bande de brume peinte (bouffées écrasées), fondue aux bouts ; file : n bandes qui dérivent */
    brume(rgb,seed,w,h,n,a){return calque(q=>{const r=V.rn(seed);for(let i=0;i<n;i++){const x=w*(.14+r()*.72),y=h*(.35+r()*.3),R=w*(.1+r()*.14),g=q.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');q.save();q.translate(x,y);q.scale(R,h*(.2+r()*.14));q.fillStyle=g;q.beginPath();q.arc(0,0,1,0,V.TAU);q.fill();q.restore()}},{x0:0,x1:w,y0:0,y1:h,k:.75})},
    file(b,t,y,v,n,a,seed){const r=V.rn(seed),sp=960+2*E+b.w*1.2;for(let i=0;i<n;i++){const x=((r()*sp*.4+i*sp/n+t*v*(.8+r()*.4))%sp+sp)%sp-E-b.w*1.1;c.globalAlpha=a*(.75+.25*Math.sin(t*.23+i*2.1));c.drawImage(b.e,x,y+(r()-.5)*b.h*.3,b.w,b.h)}c.globalAlpha=1},
    /* masque -> silhouette teintée, avec liseré du côté (dx, dy) de la source */
    lisere(src,fill,rim,dx,dy,a){const w=src.width,h=src.height,teint=(e,col)=>{const m=V.mk(w,h),q=m.getContext('2d');q.drawImage(e,0,0);q.globalCompositeOperation='source-in';q.fillStyle=col;q.fillRect(0,0,w,h);return m};
      const m=teint(src,rim),n=V.mk(w,h),p=n.getContext('2d');p.drawImage(src,-dx,-dy);p.globalCompositeOperation='source-in';p.drawImage(src,0,0);p.fillStyle=fill;p.fillRect(0,0,w,h);
      const o=teint(src,fill),z=o.getContext('2d');z.globalCompositeOperation='source-atop';z.globalAlpha=a==null?1:a;z.drawImage(m,0,0);z.globalAlpha=1;z.globalCompositeOperation='source-over';z.drawImage(n,0,0);LB.mem.zero(m);LB.mem.zero(n);return suivi.add(o)}};
  const scene=faire(A);
  const repere=()=>{c.setTransform(S,0,0,S,E*S,0);c.globalAlpha=1};
  function image(t,R){
    if(!scene.lent){repere();scene.draw(c,t,R);return}
    if(!fond){fond=V.mk(cv.width,cv.height);fx=fond.getContext('2d',{alpha:false});tf=-9}
    const tout=R||Math.abs(t-tf)>T.saut,h=cv.height/T.bandes;tf=t;bande=(bande+1)%T.bandes;c=fx;c.save();c.setTransform(1,0,0,1,0,0);
    if(!tout){const a=Math.round(bande*h),b=Math.round((bande+1)*h);c.beginPath();c.rect(0,a,cv.width,b-a);c.clip()}
    repere();try{scene.lent(c,t,R)}finally{c.restore();c=cx}
    c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(fond,0,0);repere();scene.vif(c,t,R)}
  /* forme de l'écran : les calques ne sont refaits que si elle a changé */
  const rend=()=>{scene.libere();suivi.free();LB.mem.zero(fond);fond=fx=null;pret=false};
  function prepare(){const e=Math.round(2*Math.max(0,Math.min(T.large,scene.max==null?T.large:scene.max,(540*innerWidth/Math.max(1,innerHeight)-960)/2)))/2;if(pret&&e===E)return;
    A.E=E=e;cv.width=Math.round((960+2*E)*S);cv.height=540*S;suivi.free();LB.mem.zero(fond);fond=null;scene.build();pret=true}
  const libere=()=>{vide=0;if(ouvert)return;rend();cv.width=cv.height=1};
  /* sous la lanterne d'un film qui se prépare (LB.fondTexte), une fois le fond plein : plus rien ne se dessine pour rien, l'attente est plus courte */
  function boucle(ts){if(ts-last<T.pas)return;if(LB.fondTexte.couvre()){if(!cache)cache=ts;if(ts-cache>LB.FONDT_T.fondu*1500)return}else cache=0;last=ts;image((ts-t0)/1000,false)}
  function marche(){if(vide){clearTimeout(vide);vide=0}prepare();if(LB.motion.reduced()){image(T.fixe,true);return}if(raf)return;t0=performance.now()-T.fixe*1000;last=0;raf=LB.loop.add(boucle)}
  function maj(){const o=!menu.hidden&&!document.hidden&&!LB.cine.active()&&!LB.seuil.tient();if(o===ouvert)return;ouvert=o;if(o){marche();return}
    if(raf){LB.loop.remove(raf);raf=0}if(!document.hidden&&!vide)vide=setTimeout(libere,T.libere*1000)}
  LB.mem.onLost(()=>{if(!pret)return;rend();if(ouvert)marche()});   /* calques vidés par le navigateur : refaits (tests/calques.js) */
  new MutationObserver(maj).observe(menu,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',maj);addEventListener('resize',()=>{if(ouvert)marche()});
  LB.cine.guette(maj);LB.menuScene.pret=()=>!ouvert||!scene.pret||scene.pret();
  /* sous le seuil d'une tour (27-seuil.js) : calques faits et peints une fois, relus pour que le navigateur les peigne vraiment, avant que le menu paraisse */
  LB.seuil.scene({batir:prepare,pret:()=>!scene.pret||scene.pret(),peint(){for(let i=0;i<T.bandes;i++)image(T.fixe+i*.03,false);cx.getImageData(0,0,1,1)},part:maj});maj();return{}};
