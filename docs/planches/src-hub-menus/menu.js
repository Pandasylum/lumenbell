/* Scènes de menu redessinées (planche) : un canvas posé à la place de l'ancien, à la forme de l'écran. Repère 960 x 540, prolongé de E unités de chaque côté en paysage large : rien n'est rogné en haut. */
const MN=(()=>{const menu=document.getElementById('menu'),old=menu.querySelector('canvas.mscene'),cv=document.createElement('canvas'),S=1.5;cv.className='mscene';cv.id='mscene2';cv.setAttribute('aria-hidden','true');old.after(cv);const cx0=cv.getContext('2d');let c=cx0,fond=null,fx=null,bande=0,tf=-9;
  let sc=null,E=0,raf=0,on=false,t0=0,last=0,VW=0,cout=[0,0];
  const taille=()=>{const a=innerWidth/Math.max(1,innerHeight);return Math.max(0,Math.min(170,(540*a-960)/2))};
  function mesure(){const e=a4(taille());if(sc&&e===E&&cv.width>1)return;E=e;VW=960+2*E;cv.width=Math.round(VW*S);cv.height=540*S;API.E=E;sc=null}
  const a4=v=>Math.round(v*2)/2;
  /* calque : de -E-m à 960+E+m, y0 à y1 */
  const calque=(draw,o)=>{o=o||{};const m=o.m==null?18:o.m,x0=o.x0==null?-E-m:o.x0,x1=o.x1==null?960+E+m:o.x1,y0=o.y0||0,y1=o.y1==null?540:o.y1,k=o.k||S,e=PK.mk(Math.round((x1-x0)*k),Math.round((y1-y0)*k)),q=e.getContext('2d');q.scale(k,k);q.translate(-x0,-y0);draw(q);API.px+=e.width*e.height*4;return{e,x:x0,y:y0,w:x1-x0,h:y1-y0,bx:PK.decoupe(e)}};
  const pose=(b,dx,dy,a)=>{if(a!=null)c.globalAlpha=a;PK.pose(c,b.e,b.bx||(b.bx=PK.decoupe(b.e)),b.x+(dx||0),b.y+(dy||0),b.w,b.h);if(a!=null)c.globalAlpha=1};
  function image(t){const R=LB.motion.reduced();if(R)t=7;const s=API.scene,rep=()=>{c.setTransform(S,0,0,S,E*S,0);c.globalAlpha=1};
    /* scène en deux temps : lent() (décor, bouge de moins d'un pixel par image) gardé dans un calque et repeint par bandes, 15 fois par seconde ; vif() (Veilleur, braises) à chaque image */
    if(s.lent&&!PLN.brut){if(!fond||fond.width!==cv.width){fond=PK.mk(cv.width,cv.height);fx=fond.getContext('2d',{alpha:false});API.px+=cv.width*cv.height*4;tf=-9}
      const n=vite()?4:2,tout=R||Math.abs(t-tf)>.3,h=cv.height/n;tf=t;bande=(bande+1)%n;c=fx;c.save();c.setTransform(1,0,0,1,0,0);if(!tout){const a=Math.round(bande*h),b=Math.round((bande+1)*h);c.beginPath();c.rect(0,a,cv.width,b-a);c.clip()}rep();try{s.lent(c,t,R)}finally{c.restore();c=cx0}
      c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(fond,0,0);rep();s.vif(c,t,R);return}
    rep();s.draw?s.draw(c,t,R):(s.lent(c,t,R),s.vif(c,t,R))}
  const vite=()=>PLN.ips===60&&!LB.lowMem&&!lent;
  /* 30 i/s, comme les menus du jeu ; 60 au choix (PLN.ips), rendu à 30 si l'appareil ne suit pas (écart moyen > 21 ms sur 45 images) ou en mode économe */
  let lent=false,ec=0,ne=0,prev=0;
  function boucle(ts){const d=ts-prev;prev=ts;if(vite()&&d<120){ec+=d;if(++ne===45){lent=ec/ne>21;ec=ne=0}}if(!vite()&&ts-last<26)return;last=ts;const a=performance.now();image((ts-t0)/1000);cout[0]+=performance.now()-a;cout[1]++}
  function maj(){const o=!menu.hidden&&!document.hidden&&PLN.apres;cv.style.display=PLN.apres?'':'none';old.style.display=PLN.apres?'none':'';if(o===on)return;on=o;if(!o){if(raf){LB.loop.remove(raf);raf=0}return}pret();t0=t0||performance.now()-7000;raf=LB.loop.add(boucle)}
  function pret(){mesure();if(!sc){API.px=0;fond=null;API.scene.build();sc=1}}
  const API={get lent(){return lent},E:0,S,px:0,scene:null,calque,pose,cv,image,cout,monte(s){API.scene=s;PLN.majs.push(maj);PLN.mn=API;new MutationObserver(maj).observe(menu,{attributes:true,attributeFilter:['hidden']});document.addEventListener('visibilitychange',maj);addEventListener('resize',()=>{if(on)pret()});maj()},
    /* rythme des yeux du Chapitre I : [allumé, éteint] (s) */
    oeil(t){const C=[[5.2,1.4],[2.6,.9],[7.8,2.2],[3.4,.6],[4.4,1.8],[2.1,1.1]],L=33.5,l=u=>u*u*(3-2*u);t=((t%L)+L)%L;for(const [a,b] of C){if(t<a)return t<1.1?l(t/1.1):1;t-=a;if(t<b)return t<.9?1-l(t/.9):0;t-=b}return 1},
    /* bande de brume peinte (bouffées écrasées), fondue aux bouts */
    brume(rgb,seed,w,h,n,a){return calque(q=>{const r=PK.rn(seed);for(let i=0;i<n;i++){const x=w*(.14+r()*.72),y=h*(.35+r()*.3),R=w*(.1+r()*.14),g=q.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');q.save();q.translate(x,y);q.scale(R,h*(.2+r()*.14));q.fillStyle=g;q.beginPath();q.arc(0,0,1,0,PK.TAU);q.fill();q.restore()}},{x0:0,x1:w,y0:0,y1:h,k:.75})},
    file(b,t,y,v,n,a,seed){const r=PK.rn(seed),sp=960+2*E+b.w*1.2;for(let i=0;i<n;i++){const x=((r()*sp*.4+i*sp/n+t*v*(.8+r()*.4))%sp+sp)%sp-E-b.w*1.1;c.globalAlpha=a*(.75+.25*Math.sin(t*.23+i*2.1));c.drawImage(b.e,x,y+(r()-.5)*b.h*.3,b.w,b.h)}c.globalAlpha=1},
    /* masque -> silhouette teintée, avec liseré du côté (dx, dy) de la source */
    liseré(src,fill,rim,dx,dy,a){const w=src.width,h=src.height,m=PK.mk(w,h),q=m.getContext('2d');q.drawImage(src,0,0);q.globalCompositeOperation='source-in';q.fillStyle=rim;q.fillRect(0,0,w,h);const n=PK.mk(w,h),p=n.getContext('2d');p.drawImage(src,-dx,-dy);p.globalCompositeOperation='source-in';p.drawImage(src,0,0);p.fillStyle=fill;p.fillRect(0,0,w,h);const o=PK.mk(w,h),z=o.getContext('2d');z.drawImage(src,0,0);z.globalCompositeOperation='source-in';z.fillStyle=fill;z.fillRect(0,0,w,h);z.globalCompositeOperation='source-atop';z.globalAlpha=a==null?1:a;z.drawImage(m,0,0);z.globalAlpha=1;z.globalCompositeOperation='source-over';z.drawImage(n,0,0);return o}};
  return API})();
