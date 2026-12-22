/* ---------- LB.parfait : le parfait et le critique se voient et s'entendent (commun aux chapitres ; planche docs/planches/parfait-critique.html, Kevin, 19 déc. 2026) ----------
   Aucune règle ne change (fenêtre du parfait : LB.hero ; critique = toute la série en parfaits = 2 PV : LB.perfSeries, LB.hitDmg). Aucun mot à l'écran, rien sur le Veilleur ni sa lanterne.
   Parfait : l'image s'arrête plus longtemps qu'à un arrêt simple, la caméra se resserre d'un coup sec, une grande étoile blanche à rayons éclate au point d'impact, un tintement clair sonne.
     L'étoile ne s'éteint pas : un éclat blanc monte et reste en l'air, gardé. Chaque parfait de la série ajoute un éclat à la rangée et sonne une note plus haut.
   Série rompue (un arrêt hors fenêtre, ou la série finit sans contre) : les éclats gardés ternissent et tombent.
   Critique : au contre, les éclats gardés filent sur le boss et frappent une seconde fois, juste après le coup : deux coups, deux cases du HUD qui tombent l'une après l'autre, la cloche sonne.
   T : réglages (secondes, pixels ; k = 0 coupe tout). Heure réelle : tout vit pendant l'arrêt sur image.
   init(o) : branchement d'un chapitre, une fois. o.son(nom, vol, rate) joue 'ting' ou 'cloche' ; o.stop(d) arrêt sur image de d s ; o.choc(k) secousse et voile du chapitre (k de 0 à 1) ;
     o.cible() point du boss [x, y] ; o.fixe() mouvement réduit ; o.scene : scène du Tutoriel, rien n'est noté ni compté.
   arret(x, y, sol, parfait, serie) : un arrêt réussi au point (x, y), sol dessous ; parfait = cet arrêt ; serie = tous les arrêts de la série le sont encore.
   fin() : la série s'arrête sans contre. contre(crit) : le contre touche, crit = 2 PV vraiment retirés. draw(c) : après les personnages. reset() : nouvelle phase.
   hud(n, max, repères) : PV du boss à afficher (le second PV d'un critique tombe au second coup) ; appelé par LB.hud.boss. ---------- */
LB.parfait=(()=>{
  const T={k:1,
    choc:{stop:.16,cam:.6,sec:.35,etoile:58,rayons:7,long:110,vie:.3},
    garde:{dx:26,dy:84,gap:28,r:13,monte:.3,flotte:3},
    ting:{vol:.6,gamme:[1,1.122,1.26,1.335,1.498,1.682,1.888,2],rompu:.3},
    chute:{t:.7,g:1100},
    crit:{vol:.2,ecart:.03,cam:1.9,stop:.1,sec:1,k:.62,cloche:.55,ting:[.45,1.6],eclats:{n:18,v:340,g:420,sz:5,vie:.7}}};
  const COL={clair:'#fffbea',ambre:'#ff9d3a',or:'#ffc15a',terne:'#8d8068',sombre:'#4a4336'};
  const H=[],F=[];let O={},ST=null,hudAt=0,hudArgs=null;
  const now=()=>performance.now()/1000,sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  const fixe=()=>!!(O.fixe&&O.fixe()),son=(n,v,r)=>{try{if(O.son)O.son(n,v,r)}catch(e){}},cam=k=>{const t=LB.fx_tf;if(t&&!fixe())t.tape(k)};
  const eclat=(c,x,y,r,rot,terne,a)=>{c.save();c.globalAlpha=a;LB.impact.star(c,x,y,r*1.5,4,rot,terne?COL.sombre:COL.ambre,.36);LB.impact.star(c,x,y,r,4,rot,terne?COL.terne:COL.clair,.34);c.restore()};
  const place=(i,n)=>{const a=H[0],G=T.garde;return[a.px+G.dx+(i-(n-1)/2)*G.gap,a.py-G.dy]};
  function rompre(){const n=now();H.forEach((h,i)=>{if(h.m!=='garde')return;const p=place(i,H.length);h.m='chute';h.x=p[0];h.y=p[1];h.t=n})}
  function arret(x,y,sol,parfait,serie){if(!(T.k>0))return;
    if(!parfait){rompre();return}
    if(LB.tuto&&!O.scene)LB.tuto.note('parfait');const C=T.choc,G=T.ting;F.push({x,y,t:now(),seed:Math.random()*1e4|0});if(O.stop)O.stop(C.stop);if(O.choc)O.choc(C.sec);cam(C.cam);
    if(serie){H.push({px:x,py:y,gy:sol,t:now(),m:'garde'});son('ting',G.vol,G.gamme[Math.min(H.filter(h=>h.m==='garde').length,G.gamme.length)-1])}
    else son('ting',G.rompu,1)}
  function contre(crit){if(LB.tuto&&!O.scene)LB.tuto.note('riposte');if(!(T.k>0))return;const g=H.filter(h=>h.m==='garde');if(!g.length)return;
    if(crit&&!O.scene&&LB.feats&&LB.feats.crit)LB.feats.crit();
    if(!crit||!O.cible){rompre();return}
    const n=now(),c=O.cible();g.forEach((h,i)=>{const p=place(H.indexOf(h),H.length);h.m='file';h.x=p[0];h.y=p[1];h.t=n+i*T.crit.ecart;h.c=c});
    hudAt=n+T.crit.vol+(g.length-1)*T.crit.ecart+.5}
  function frappe(p){const C=T.crit;ST={t:now(),p,seed:Math.random()*1e4|0};hudAt=0;if(hudArgs)LB.hud.boss.apply(LB.hud,hudArgs);
    if(O.stop)O.stop(C.stop);if(O.choc)O.choc(C.sec);cam(C.cam);son('cloche',C.cloche,1);son('ting',C.ting[0],C.ting[1])}
  function draw(c){if(!H.length&&!F.length&&!ST)return;const n=now(),fx=fixe(),C=T.choc;
    for(let i=F.length-1;i>=0;i--){const f=F[i],u=(n-f.t)/C.vie;if(u>=1){F.splice(i,1);continue}
      c.save();c.globalAlpha=1-u*u;
      if(!fx){let z=f.seed+3;const rn=()=>(z=(z*16807)%2147483647)/2147483647;c.lineCap='round';c.strokeStyle=COL.clair;
        for(let j=0;j<C.rayons;j++){const a=j/C.rayons*Math.PI*2+rn()*.5,l=C.long*(.6+rn()*.4),q=Math.min(1,u*2.2),q0=Math.max(0,q-.45);
          c.lineWidth=5*(1-u);c.beginPath();c.moveTo(f.x+Math.cos(a)*l*q0,f.y+Math.sin(a)*l*q0);c.lineTo(f.x+Math.cos(a)*l*q,f.y+Math.sin(a)*l*q);c.stroke()}}
      LB.impact.star(c,f.x,f.y,C.etoile*(1-.55*u),8,.2+u,COL.or,.36);LB.impact.star(c,f.x,f.y,C.etoile*.72*(1-.6*u),8,.2+u,COL.clair,.34);c.restore()}
    let arrive=null;
    for(let i=H.length-1;i>=0;i--){const h=H[i],e=n-h.t,G=T.garde;
      if(h.m==='garde'){const p=place(i,H.length),u=sm(e/G.monte),f=fx?0:Math.sin(n*2.4+i)*G.flotte;
        eclat(c,h.px+(p[0]-h.px)*u,h.py+(p[1]-h.py)*u+f*u,G.r*(1.6-.6*u),fx?0:n*.9+i,false,1)}
      else if(h.m==='chute'){if(e>T.chute.t){H.splice(i,1);continue}
        eclat(c,h.x,Math.min(h.gy-4,h.y+.5*T.chute.g*e*e),G.r*(1-.4*e/T.chute.t),e*3+i,true,1-e/T.chute.t)}
      else{if(e<0){eclat(c,h.x,h.y,G.r,0,false,1);continue}
        const u=Math.min(1,e/T.crit.vol),k=u*u*u,q=Math.max(0,u-.22),k0=q*q*q,X=a=>h.x+(h.c[0]-h.x)*a,Y=a=>h.y+(h.c[1]-h.y)*a;
        c.save();c.lineCap='round';c.strokeStyle=COL.ambre;c.lineWidth=9;c.beginPath();c.moveTo(X(k0),Y(k0));c.lineTo(X(k),Y(k));c.stroke();c.strokeStyle=COL.clair;c.lineWidth=5;c.stroke();c.restore();
        if(u>=1){arrive=h.c;H.splice(i,1)}}}
    if(arrive&&!H.some(h=>h.m==='file'))frappe(arrive);
    if(ST){const d=n-ST.t,E=T.crit.eclats;if(d>Math.max(E.vie,LB.impact.T.life)){ST=null;return}
      LB.impact.draw(c,d,ST.p,T.crit.k,ST.seed);
      if(!fx){let z=ST.seed+7;const rn=()=>(z=(z*16807)%2147483647)/2147483647;
        for(let j=0;j<E.n;j++){const a=-Math.PI*rn(),v=E.v*(.4+rn()*.6),L=E.vie*(.5+rn()*.5),w=E.sz*(.6+rn()*.8);if(d>L)continue;
          c.globalAlpha=1-d/L;c.fillStyle=j%3?COL.clair:COL.or;c.fillRect(ST.p[0]+Math.cos(a)*v*d,ST.p[1]+Math.sin(a)*v*d+E.g*d*d,w,w)}c.globalAlpha=1}}}
  return{T,init:o=>{O=o||{}},arret,fin:rompre,contre,draw,
    reset(){H.length=F.length=0;ST=null;hudAt=0;hudArgs=null},
    hud(n,max,m){hudArgs=[n,max,m];return hudAt&&now()<hudAt?Math.min(max,n+1):n}}})();
