/* ---------- LB.parfait : le parfait et le critique se voient et s'entendent (commun aux chapitres ; planche docs/planches/parfait-critique.html, Kevin, 19 déc. 2026) ----------
   Aucune règle ne change (fenêtre du parfait : LB.hero ; critique = toute la série en parfaits = 2 PV : LB.perfSeries, LB.hitDmg). Aucun mot à l'écran, rien sur le Veilleur ni sa lanterne.
   Parfait : l'image s'arrête plus longtemps qu'à un arrêt simple, la caméra se resserre d'un coup sec, la garde passe à l'or et renvoie la lumière (LB.contre, 27-contre.js), un tintement clair sonne.
     Un cristal de lumière monte et reste en l'air, gardé. Chaque parfait de la série ajoute un éclat à la rangée et sonne une note plus haut.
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
    choc:{stop:.16,cam:.6,sec:.35},
    garde:{dx:26,dy:84,gap:28,r:13,monte:.3,flotte:3},
    ting:{vol:.6,gamme:[1,1.122,1.26,1.335,1.498,1.682,1.888,2],rompu:.3},
    chute:{t:.7,g:1100},
    crit:{vol:.2,ecart:.03,cam:1.9,stop:.1,sec:1,k:1,cloche:.55,ting:[.45,1.6]}};
  const H=[];let O={},ST=null,hudAt=0,hudArgs=null;
  const now=()=>performance.now()/1000,sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  const fixe=()=>!!(O.fixe&&O.fixe()),son=(n,v,r)=>{try{if(O.son)O.son(n,v,r)}catch(e){}},cam=k=>{const t=LB.fx_tf;if(t&&!fixe())t.tape(k)};
  const eclat=(c,x,y,r,rot,terne,a,inc)=>{c.save();c.globalAlpha=a;LB.contre.cristal(c,x,y,r,rot,terne,inc);c.restore()},OR=[[6,'#f7a83c',1],[3,'#fff0b8',.7]],FILE=[[13,'#d9782c',1],[8,'#ffc85e',.85],[4,'#fffdf0',.65]];
  const place=(i,n)=>{const a=H[0],G=T.garde;return[a.px+G.dx+(i-(n-1)/2)*G.gap,a.py-G.dy]};
  function rompre(){const n=now();H.forEach((h,i)=>{if(h.m!=='garde')return;const p=place(i,H.length);h.m='chute';h.x=p[0];h.y=p[1];h.t=n})}
  function arret(x,y,sol,parfait,serie){LB.contre.note(x,y,sol,parfait);if(!(T.k>0))return;
    if(!parfait){rompre();return}
    if(LB.tuto&&!O.scene)LB.tuto.note('parfait');const C=T.choc,G=T.ting;if(O.stop)O.stop(C.stop);if(O.choc)O.choc(C.sec);cam(C.cam);
    if(serie){H.push({px:x,py:y,gy:sol,t:now(),m:'garde'});son('ting',G.vol,G.gamme[Math.min(H.filter(h=>h.m==='garde').length,G.gamme.length)-1])}
    else son('ting',G.rompu,1)}
  function contre(crit){if(LB.tuto&&!O.scene)LB.tuto.note('riposte');if(!(T.k>0))return;const g=H.filter(h=>h.m==='garde');if(!g.length)return;
    if(crit&&!O.scene&&LB.feats&&LB.feats.crit)LB.feats.crit();
    if(!crit||!O.cible){rompre();return}
    const n=now(),c=O.cible();g.forEach((h,i)=>{const p=place(H.indexOf(h),H.length);h.m='file';h.x=p[0];h.y=p[1];h.t=n+i*T.crit.ecart;h.c=c});
    hudAt=n+T.crit.vol+(g.length-1)*T.crit.ecart+.5}
  function frappe(p){const C=T.crit;ST={t:now(),p,seed:Math.random()*1e4|0};hudAt=0;if(hudArgs)LB.hud.boss.apply(LB.hud,hudArgs);
    if(O.stop)O.stop(C.stop);if(O.choc)O.choc(C.sec);cam(C.cam);son('cloche',C.cloche,1);son('ting',C.ting[0],C.ting[1])}
  function draw(c){LB.contre.finit(c);if(!H.length&&!ST)return;const n=now(),fx=fixe(),G=T.garde,mx=(a,b,u)=>a+(b-a)*u;
    let arrive=null;
    for(let i=H.length-1;i>=0;i--){const h=H[i],e=n-h.t;
      if(h.m==='garde'){   /* l'éclat naît au point du coup, monte au bout d'un ruban, puis tourne sur place */
        const p=place(i,H.length),v=Math.max(0,Math.min(1,e/G.monte)),u=sm(v),X=w=>mx(h.px,p[0],sm(w))+(fx?0:Math.sin(w*Math.PI)*30),Y=w=>mx(h.py,p[1],sm(w));
        if(!fx&&v<1)LB.fx.ruban(c,X,Y,Math.max(0,v-.5),v,1-v*.5,n%60,OR);else if(!fx&&e<G.monte+.3)LB.fx.etoile(c,p[0],p[1],30*(1-(e-G.monte)/.3),6,.3,'#fff3bf',.35);
        eclat(c,X(v),Y(v)+(fx?0:Math.sin(n*2.4+i)*G.flotte*u),G.r*(1.7-.5*u),fx?.6:n%600*2.2+i*1.7+(1-u)*9,false,1,fx?0:.12*Math.sin(n*1.7+i))}
      else if(h.m==='chute'){if(e>T.chute.t){H.splice(i,1);continue}
        eclat(c,h.x,Math.min(h.gy-4,h.y+.5*T.chute.g*e*e),G.r*(1.2-.4*e/T.chute.t),e*7+i,true,1-e/T.chute.t,e*3)}
      else{if(e<0){eclat(c,h.x,h.y,G.r*1.2,n%600*2.2+i*1.7,false,1);continue}
        /* il bascule la pointe en avant et file, chacun par son chemin */
        const u=e/T.crit.vol,arc=(i-1)*46-20,X=v=>mx(h.x,h.c[0],v*v*v)-Math.sin(Math.min(1,v*3)*Math.PI)*12,Y=v=>{const k=v*v*v;return mx(h.y,h.c[1],k)+Math.sin(k*Math.PI)*arc};
        if(u>=1){arrive=h.c;H.splice(i,1);continue}
        LB.fx.ruban(c,X,Y,Math.max(0,u-.5),u,1,n%60,FILE);eclat(c,X(u),Y(u),G.r*1.23,fx?.6:e*22+i,false,1,Math.PI/2*Math.min(1,u*2))}}
    if(arrive&&!H.some(h=>h.m==='file'))frappe(arrive);
    if(ST){const d=n-ST.t;if(d>LB.impact.T.life){ST=null;return}LB.impact.draw(c,d,ST.p,T.crit.k,ST.seed)}}
  return{T,init:o=>{O=o||{}},arret,fin:rompre,contre,draw,
    reset(){LB.contre.reset();H.length=0;ST=null;hudAt=0;hudArgs=null},
    hud(n,max,m){hudArgs=[n,max,m];return hudAt&&now()<hudAt?Math.min(max,n+1):n}}})();
