/* ---------- LB.parfait : le parfait et le critique se voient et s'entendent (commun aux chapitres ; planche docs/planches/parfait-critique.html, Kevin, 19 déc. 2026) ----------
   Aucune règle ne change (fenêtre du parfait : LB.hero ; critique = toute la série en parfaits = 2 PV : LB.perfSeries, LB.hitDmg). Aucun mot à l'écran.
   Parfait : l'image s'arrête plus longtemps qu'à un arrêt simple, la caméra se resserre d'un coup sec, la garde passe à l'or et renvoie la lumière (LB.contre, 27-contre.js), un tintement clair sonne.
     Une petite lueur rejoint la lanterne du Veilleur et tourne autour, gardée. Chaque parfait de la série en ajoute une et sonne une note plus haut (28 déc. 2026, Kevin : « un truc plus discret autour de la lanterne » ; avant : une rangée de cristaux en l'air).
   Série rompue (un arrêt hors fenêtre, ou la série finit sans contre) : les lueurs gardées ternissent et tombent.
   Critique : au contre, les lueurs gardées filent sur le boss et frappent une seconde fois, juste après le coup : deux coups, deux cases du HUD qui tombent l'une après l'autre, la cloche sonne.
   T : réglages (secondes, pixels ; k = 0 coupe tout). Heure réelle : tout vit pendant l'arrêt sur image.
   init(o) : branchement d'un chapitre, une fois. o.son(nom, vol, rate) joue 'ting' ou 'cloche' ; o.stop(d) arrêt sur image de d s ; o.choc(k) secousse et voile du chapitre (k de 0 à 1) ;
     o.cible() point du boss [x, y] ; o.fixe() mouvement réduit ; o.scene : scène du Tutoriel, rien n'est noté ni compté.
   arret(x, y, sol, parfait, serie) : un arrêt réussi au point (x, y), sol dessous ; parfait = cet arrêt ; serie = tous les arrêts de la série le sont encore.
   fin() : la série s'arrête sans contre. contre(crit) : le contre touche, crit = 2 PV vraiment retirés. draw(c) : après les personnages. reset() : nouvelle phase.
   hud(n, max, repères) : PV du boss à afficher (le second PV d'un critique tombe au second coup) ; appelé par LB.hud.boss. ---------- */
LB.parfait=(()=>{
  const T={k:1,
    choc:{stop:.16,cam:.6,sec:.35},
    garde:{dx:26,dy:84,monte:.3,nait:.2},
    lueur:{r:3,tour:1.7,rx:24,ry:8,bas:3,pente:-.22,file:.5,suit:.07,loin:260},   /* rayon ; tour en rad/s ; demi-axes de la ronde, posée bas sous le toit de la lanterne, sa pente ; traîne (rad) ; suivi (s) ; au-delà de loin, ce n'est pas la lanterne du coup */
    ting:{vol:.6,gamme:[1,1.122,1.26,1.335,1.498,1.682,1.888,2],rompu:.3},
    chute:{t:.7,g:1100},
    crit:{vol:.2,ecart:.03,cam:1.9,stop:.1,sec:1,k:1,cloche:.55,ting:[.45,1.6]}};
  const H=[];let O={},ST=null,hudAt=0,hudArgs=null;
  const now=()=>LB.heure(),TAU=Math.PI*2,sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  const fixe=()=>!!(O.fixe&&O.fixe()),son=(n,v,r)=>{try{if(O.son)O.son(n,v,r)}catch(e){}},cam=k=>{const t=LB.fx_tf;if(t&&!fixe())t.tape(k)};
  /* où est la lanterne : notée à chaque Veilleur dessiné (jamais son esprit), par toile ; rendue dans le repère de draw */
  const VU=new WeakMap(),W_=LB.drawWatcher;let C0=null;
  LB.drawWatcher=(c,x,y,ps,t,o)=>{const r=W_(c,x,y,ps,t,o);if(H.length&&r&&r.lx!=null&&!(o&&(o.id==='esprit'||o.ink||o.dos)))VU.set(c,{x:r.lx,y:r.ly,M:c.getTransform(),w:now()});return r};
  function centre(c){const n=now(),a=H[0],v=VU.get(c),G=T.garde,L=T.lueur;let p=null;
    if(v&&n-v.w<.25){const q=c.getTransform().invertSelf().multiplySelf(v.M),x=q.a*v.x+q.c*v.y+q.e,y=q.b*v.x+q.d*v.y+q.f;if(Math.hypot(x-a.px,y-a.py)<L.loin)p=[x,y]}
    if(!p)p=C0&&n-C0.w<.5?[C0.x,C0.y]:[a.px-G.dx,a.py-G.dy*.5];
    if(!C0||n-C0.w>.5)C0={x:p[0],y:p[1]};else{const k=1-Math.exp(-(n-C0.w)/L.suit);C0.x+=(p[0]-C0.x)*k;C0.y+=(p[1]-C0.y)*k}C0.w=n;return C0}
  /* place d'une lueur ; z : devant (1) ou derrière (-1) la lanterne */
  const place=(i,n,t)=>{const L=T.lueur,o=C0||{x:0,y:0};
    const a=(fixe()?0:t%600*L.tour)+i*TAU/n,x=Math.cos(a)*L.rx,y=Math.sin(a)*L.ry,s=Math.sin(L.pente),k=Math.cos(L.pente);return[o.x+x*k-y*s,o.y+L.bas+x*s+y*k,Math.sin(a),a]};
  const rond=(c,x,y,r,col,a)=>{c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
  const lueur=(c,x,y,r,terne,a)=>{c.save();const A=c.globalAlpha*a;if(terne){rond(c,x,y,r,'#8d8068',A);rond(c,x-r*.2,y-r*.25,r*.5,'#b9ad93',A)}else{rond(c,x,y,r*1.9,'#f0a63e',A*.28);rond(c,x,y,r,'#ffdd8c',A);rond(c,x,y,r*.55,'#ffffff',A)}c.restore()};
  const OR=[[3,'#f7a83c',.8],[1.5,'#fff0b8',.8]],FILE=[[7,'#d9782c',.9],[4.5,'#ffc85e',.85],[2.2,'#fffdf0',.8]];
  function rompre(){const n=now();H.forEach((h,i)=>{if(h.m!=='garde')return;const p=place(i,H.length,n);h.m='chute';h.x=p[0];h.y=p[1];h.t=n})}
  function arret(x,y,sol,parfait,serie){LB.contre.note(x,y,sol,parfait);if(!(T.k>0))return;
    if(!parfait){rompre();return}
    if(LB.tuto&&!O.scene)LB.tuto.note('parfait');const C=T.choc,G=T.ting;if(O.stop)O.stop(C.stop);if(O.choc)O.choc(C.sec);cam(C.cam);
    if(serie){H.push({px:x,py:y,gy:sol,t:now(),m:'garde'});son('ting',G.vol,G.gamme[Math.min(H.filter(h=>h.m==='garde').length,G.gamme.length)-1])}
    else son('ting',G.rompu,1)}
  function contre(crit){if(LB.tuto&&!O.scene)LB.tuto.note('riposte');if(!(T.k>0))return;const g=H.filter(h=>h.m==='garde');if(!g.length)return;
    if(crit&&!O.scene&&LB.feats&&LB.feats.crit)LB.feats.crit();
    if(!crit||!O.cible){rompre();return}
    const n=now(),c=O.cible();g.forEach((h,i)=>{const p=place(H.indexOf(h),H.length,n);h.m='file';h.x=p[0];h.y=p[1];h.t=n+i*T.crit.ecart;h.c=c});
    hudAt=n+T.crit.vol+(g.length-1)*T.crit.ecart+.5}
  function frappe(p){const C=T.crit;ST={t:now(),p,seed:Math.random()*1e4|0};hudAt=0;if(hudArgs)LB.hud.boss.apply(LB.hud,hudArgs);
    if(O.stop)O.stop(C.stop);if(O.choc)O.choc(C.sec);cam(C.cam);son('cloche',C.cloche,1);son('ting',C.ting[0],C.ting[1])}
  function draw(c){LB.contre.finit(c);if(!H.length&&!ST)return;const n=now(),fx=fixe(),G=T.garde,mx=(a,b,u)=>a+(b-a)*u;
    let arrive=null;if(H.length)centre(c);
    for(let i=H.length-1;i>=0;i--){const h=H[i],e=n-h.t;
      if(h.m==='garde'){   /* la lueur naît au point du coup, rejoint la lanterne au bout d'un ruban, puis tourne autour */
        const p=place(i,H.length,n),v=Math.max(0,Math.min(1,e/G.monte)),u=sm(v),X=w=>mx(h.px,p[0],sm(w))+(fx?0:Math.sin(w*Math.PI)*22),Y=w=>mx(h.py,p[1],sm(w)),L=T.lueur;
        if(!fx&&v<1)LB.fx.ruban(c,X,Y,Math.max(0,v-.5),v,1-v*.5,n%60,OR);
        /* derrière la lanterne, elle s'efface : elle passe vraiment autour */
        const z=v<1?1:p[2],der=z<0?1-.9*sm(-z*2.2)*(1-sm((Math.abs(Math.cos(p[3]))-.35)/.35)):1,r=L.r*(1.5-.5*u)*(.86+.14*z);
        if(!fx&&v>=1)for(let j=5;j>0;j--){const q=place(i,H.length,n-L.file*j/5/L.tour);c.save();rond(c,q[0],q[1],r*(.75-.12*j),'#ffc85e',c.globalAlpha*.42*(1-j/6)*der);c.restore()}
        lueur(c,X(v),Y(v),r,false,der*(z<0?.8:1)*sm(e/G.nait))}
      else if(h.m==='chute'){if(e>T.chute.t){H.splice(i,1);continue}
        lueur(c,h.x,Math.min(h.gy-4,h.y+.5*T.chute.g*e*e),T.lueur.r*(1.1-.4*e/T.chute.t),true,1-e/T.chute.t)}
      else{if(e<0){lueur(c,h.x,h.y,T.lueur.r,false,1);continue}
        /* il bascule la pointe en avant et file, chacun par son chemin */
        const u=e/T.crit.vol,arc=(i-1)*46-20,X=v=>mx(h.x,h.c[0],v*v*v)-Math.sin(Math.min(1,v*3)*Math.PI)*12,Y=v=>{const k=v*v*v;return mx(h.y,h.c[1],k)+Math.sin(k*Math.PI)*arc};
        if(u>=1){arrive=h.c;H.splice(i,1);continue}
        LB.fx.ruban(c,X,Y,Math.max(0,u-.5),u,1,n%60,FILE);lueur(c,X(u),Y(u),T.lueur.r*(1+.6*u),false,1)}}
    if(arrive&&!H.some(h=>h.m==='file'))frappe(arrive);
    if(ST){const d=n-ST.t;if(d>LB.impact.T.life){ST=null;return}LB.impact.draw(c,d,ST.p,T.crit.k,ST.seed)}}
  return{T,lueur,ronde:n=>H.filter(h=>h.m==='garde').map((h,i,L)=>place(i,L.length,n==null?now():n)),init:o=>{O=o||{}},arret,fin:rompre,contre,draw,
    reset(){LB.contre.reset();H.length=0;ST=C0=null;hudAt=0;hudArgs=null},
    hud(n,max,m){hudArgs=[n,max,m];return hudAt&&now()<hudAt?Math.min(max,n+1):n}}})();
