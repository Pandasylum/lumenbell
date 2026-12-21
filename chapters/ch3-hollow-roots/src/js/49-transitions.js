/* ---------- TRZ : entrées, sorties et transitions des boss du C3 (planche docs/planches/c3-boss-transitions.html, validée le 19 déc. 2026) ----------
   Règles : la forme nouvelle naît de ce qui est déjà à l'écran (jamais un fondu entre deux dessins) ; un seul mouvement long et glissé ;
   rien ne se joue caché sous un éclair ni dans une coupe de caméra. Les temps sont dans 06-tables.js (P1.intro, arrive, end ; P2.split ; p3a.reveil, ko). */
const TRZ=(()=>{
  const c01=v=>v<0?0:v>1?1:v,sm=v=>{v=c01(v);return v*v*(3-2*v)},eio=v=>{v=c01(v);return v*v*v*(v*(v*6-15)+10)},
    back=v=>{v=c01(v);const x=v-1;return 1+2.2*x*x*x+1.2*x*x},mix=(a,b,k)=>a+(b-a)*k;
  const T={
    /* ---- P1 : le villageois devient égaré À VUE (ni fondu, ni cocon, ni trait de coupe). C'est le même corps qui change :
       FIN.egare (o.mo) est le dessin de l'égaré piloté par mo, de 0 (silhouette du villageois : petit, droit, robe de laine jusqu'aux pieds, capuche, bras court)
       à 1 (l'égaré). Dans l'ordre : il se voûte et grandit ; la laine fonce et se déchire en remontant, les jambes et les pieds de racines sortent ;
       la capuche glisse en arrière et tombe, le crâne d'écorce est dessous ; le bras s'allonge, la main devient une longue main de racines ;
       les plaques d'écorce poussent l'une après l'autre, la poitrine se déchire ; les racines du dos jaillissent ; la mâchoire tombe, les yeux s'allument. ---- */
    SK0:.6,
    arrival(i,a,t,K){if(a.u<0)return 0;const X=K.X,Q=K.SL[i],vs=Q.s*1.25,x0=Q.x-10,v1=a.u-a.wd-a.wt,v2=v1-a.r,g=c01(v2/a.g);
      if(a.u<a.wd){const q=c01(a.u/a.wd);K.villageois(X,x0+a.dx*(1-sm(q)),Q.y,vs,t,{k:i,ph:a.u*7,a:c01(a.u/.3)});return 0}
      if(v2<0){const r=sm(v1/a.r);K.villageois(X,x0,Q.y,vs,t,{k:i,ph:0,still:1,roots:0,grab:.5*r,noCandle:r>.5});return 0}
      K.puff(Q.x-30,Q.y,c01(g*1.3),Q.s*1.2);
      return Math.max(g,.001)},
    mo:g=>c01(g/.92),
    sk:g=>mix(T.SK0,1,eio(g/.8))*(1+.035*Math.sin(c01((g-.8)/.2)*Math.PI)),
    spk:g=>mix(.3,1,back((g-.55)/.4)),
    bow:g=>-.2*(1-sm(g/.3))+.2*Math.sin(c01((g-.15)/.7)*Math.PI),
    eyes:g=>sm((g-.8)/.2),
    mouth:(g,Bt)=>sm((g-.62)/.2)*(g>.95?Bt:1),
    /* ---- P1 : la chute. Les genoux plient, puis il bascule comme un arbre (lent, puis de plus en plus vite) ; ses yeux s'éteignent en tombant. ---- */
    lie(p,d){const w=c01(p/d);if(w<.1)return .35*(1-Math.pow(1-w/.1,2));const A=Math.pow((w-.1)/.9,1.45);return .35+.65*(1-Math.cbrt(1-A))},
    /* l'onde part du bord du dôme chargé (r1) : ceux qui sont dessous tombent à l'explosion même, les autres à son passage */
    fallD:(dx,E)=>Math.max(0,dx-E.r1)/E.speed,
    eyeOut:p=>p<=0?1:mix(1,.25,sm(p/1.1)),
    /* la caméra glisse vers le Veilleur puis revient (plus de coupe) */
    camK:u=>sm((u-3.6)/1.4)*(1-sm((u-5.3)/2.6)),
    /* ---- P2 : l'entrée où il hisse les égarés est dans 36-chef-masse.js (RAM.eg, RAM.cordes) ---- */
    /* la masse du chef en VOLUME. Tout le tas (butte, égarés, chef, ronces) est dessiné seul sur la toile, puis ombré d'un bloc comme une seule boule :
       grand plan d'ombre net côté sol et côté Veilleur, plan clair étroit côté lune, assise sombre au sol, ombre portée de chaque ronce. Aplats nets, aucun halo. Au code : à cuire en calque. */
    volK:q=>sm((q-.55)/.45),
    volIn(X){const c=X.canvas;let B=T._B;const cw=LB.ailes.rw(c);if(!B||B.width!==cw||B.height!==c.height){B=T._B=document.createElement('canvas');B.width=cw;B.height=c.height}
      const g=B.getContext('2d');g.clearRect(0,0,B.width,B.height);g.drawImage(c,0,0);X.save();LB.ailes.raw(X);X.clearRect(0,0,cw,c.height);X.restore()},
    bindSh(X,pts,g,k){if(g<=0||k<=0)return;X.save();X.globalCompositeOperation='source-atop';X.lineCap='round';X.lineJoin='round';
      for(let i=0;i<3;i++){const Q=pts(i).slice(0,Math.floor(16*g+1e-6)+1);if(Q.length<2)continue;X.strokeStyle='rgba(4,7,5,'+.5*k+')';X.lineWidth=13-i*2;X.beginPath();Q.forEach((p,j)=>j?X.lineTo(p[0]-3,p[1]+9-i):X.moveTo(p[0]-3,p[1]+9-i));X.stroke()}X.restore()},
    volOut(X,GY,k){RAM.volShade(X,GY,k);T.volEnd(X)},
    volEnd(X){X.save();LB.ailes.raw(X);X.globalCompositeOperation='destination-over';X.drawImage(T._B,0,0);X.restore()},
    /* ---- P3 : souche vers cerf. Le lien : la ramure posée sur la lune rentre dans la souche, les yeux s'éteignent, la fente s'ouvre sous sa poussée ;
       sa tête sort par la fente même, là où était le visage ; il plante ses antérieurs, se hisse dehors d'un seul élan, les deux moitiés s'écartent
       à mesure qu'il passe (jamais de fondu de la souche) ; il se cabre, brame, se pose. ---- */
    antSink:(lt,ts)=>330*Math.pow(c01((lt-(ts-.55))/.65),2),
    emerge(c,lt,tt,ts,K){const u=lt-ts,h=eio((u-.15)/1.25),g=eio((u-1.25)/1.75),st=sm((u-.95)/.6),rear=u>3.15?Math.sin(c01((u-3.15)/1.35)*Math.PI):0,
        sp=.5*sm(u/.9)+.5*sm((u-1.2)/1.5);
      K.drawStump(c,K.stumpPose({t:tt,split:Math.max(.001,sp),noAnt:u>.12,antRise:T.antSink(lt,ts),fog:.55*sm((u-1.6)/1.4),shake:2.2*(1-g)*(u<3?1:0)}));K.chunks(c,K.DEBRIS,lt-(ts-K.SPLIT_T));
      const bx=150*(1-g),drop=260*(1-h)+115*h*(1-g),pitch=.34+.2*h-.54*g+.02*g+rear*.26,
        lift=Math.sin(c01((u-.95)/.6)*Math.PI)*46,fx=bx-118,fy=-(170-drop)*.0-120*(1-st)+0,
        feet=rear>0&&g>=1?{fn:[-120-30*rear,-70*rear],ff:[-78-32*rear,-9-51*rear]}:{fn:[mix(bx-150,-120,st),mix(-130+drop*.45,0,st)-lift],ff:[mix(bx-112,-78,st),mix(-138+drop*.45,-9,st)-lift*.8],hn:[112+bx*.55,0],hf:[150+bx*.55,-9]};
      c.save();c.beginPath();c.rect(0,0,K.W,K.CY+16);c.clip();
      K.stag(c,{t:tt,pal:2,bx,drop,pitch:Math.max(0,pitch),neck:-.32*(1-h)+.1*h*(1-g)+rear*.02,head:.14*(1-h)+rear*.12,jaw:rear,vein:rear*.6+.35*h*(1-g),eyes:sm((u-.55)/.6),feet});c.restore();
      return rear},
    /* ---- P3 : le réveil. La souche sort de terre d'un seul mouvement (lent, plein, lent), comme le cerf sort de la souche. ---- */
    rise:(lt,RV)=>430*(1-eio((lt-RV.rise0)/(RV.rise1-RV.rise0)))};
  return T})();
