/* ---------- TRZ : entrées, sorties et transitions des boss du C3, version « Après » (planche) ----------
   Modèle : la transition souche → cerf du jeu (emergence, 48-p3-fx.js), inchangée. Ses quatre règles, appliquées aux autres moments :
   1. la forme nouvelle naît de la matière qui est déjà à l'écran (jamais un fondu entre deux dessins) ;
   2. un seul mouvement long et glissé (départ et arrivée en douceur) ;
   3. un souffle à l'arrivée (il dépasse un peu, puis se pose) ;
   4. rien ne se joue caché sous un éclair ni dans une coupe de caméra.
   Aucun dessin nouveau : seuls les temps (tables), les courbes et l'enchaînement changent. */
const TRZ=(()=>{
  const c01=v=>v<0?0:v>1?1:v,sm=v=>{v=c01(v);return v*v*(3-2*v)},eio=v=>{v=c01(v);return v*v*v*(v*(v*6-15)+10)},
    back=v=>{v=c01(v);const x=v-1;return 1+2.2*x*x*x+1.2*x*x},mix=(a,b,k)=>a+(b-a)*k;
  /* tables : [objet, clé, valeur Après] ; set(false) remet celles du jeu */
  const P1t=SP.p1,P2t=SP.p2,RVt=SP.p3a.reveil;
  const TB=[
    /* P1 entrée : racines .45 → .6, croissance .55 → 1.5 ; le reste glisse de 1,1 s ; la caméra glisse du Veilleur au cortège au lieu de sauter */
    [P1t.intro,'roots',.5],[P1t.intro,'grow',2.1],[P1t.intro,'hum',[8.7,9.0,9.9]],[P1t.intro,'bars',[10,.7]],[P1t.intro,'dur',11.6],
    [P1t.intro,'cam',[[0,1.6,50,382],[1.9,1.55,170,382],[3.9,1.3,700,340],[8.6,1.3,700,340],[10.2,1,480,270]]],
    /* P1 renforts : même durée totale (1,3 s), la croissance prend la place de la marche */
    [P1t.arrive,'walk',.25],[P1t.arrive,'roots',.15],[P1t.arrive,'grow',.9],
    /* P1 chute : ils tombent avec l'onde du dôme (fallD), la bascule est un peu plus longue pour être lue */
    [P1t.end,'lie',1.0],
    /* P2 entrée : la fusion dure 0,6 s de plus */
    [P2t.intro,'dur',13.9],
    /* P2 chute : la masse s'ouvre en 2 s au lieu de 0,9 s (visible après l'éclair) */
    [P2t.split,'to',2.1],[P2t.split,'fall',[.5,2.2]],
    /* P3 réveil : la souche monte en 3,4 s au lieu de 2,4 s, la suite glisse de 1 s */
    [RVt,'rise1',12],[RVt,'eyesS',12.1],[RVt,'arms',12.6],[RVt,'roar',13.8],[RVt,'d',15.4],[SP.p3a.intro,'dur',15.4],
    /* P3 chute : le cerf reste couché derrière la carte de fin (la scène ne s'arrête plus à 21 s) */
    [D3.SC.ultc,'d',1e9],
    /* P3 souche vers cerf : 0,7 s de plus pour qu'il se hisse dehors */
    [SP.p3a.ko,'end',6.9]];
  const OLD=TB.map(([o,k])=>o[k]);
  const T={on:false,
    set(v){T.on=!!v;TB.forEach(([o,k,n],i)=>{o[k]=v?n:OLD[i]})},
    /* ---- P1 : le villageois devient égaré, une vraie métamorphose en quatre temps, sans aucun fondu :
       1. les racines sortent de terre et le ceinturent, anneau après anneau, des pieds à la tête ; il se débat, sa bougie s'éteint ;
       2. le cocon de racines enfle et s'étire jusqu'à la taille d'un égaré (le villageois est dedans, on ne le voit plus) ;
       3. le cocon craque du haut vers le bas : la tête, le bras, les racines du dos de l'égaré le percent, l'écorce vole en éclats ;
       4. il se redresse, ses yeux s'allument. ---- */
    G1:.3,G2:.52,G3:.84,
    pod(g){const a=sm(g/T.G1),b=sm((g-T.G1*.7)/(T.G2-T.G1*.7));return{h:mix(132,214,b),w:mix(30,60,b),up:a}},
    rings(K,i,g,t,top){const Q=K.SL[i],s=Q.s,P=T.pod(g),n=21,cx=Q.x-14,sh=Math.sin(t*38+i)*1.6*(g<T.G2?1:0),COL=['#3a2c1a','#2a2014','#1f160d','#33261a'];
      for(let k=0;k<n;k++){const u=(k+.5)/n;if(u>P.up||u>top)break;const born=sm((P.up-u)*n/2.2),y=Q.y-u*P.h*s,w=P.w*s*(.46+.66*Math.sin(Math.pow(u,.85)*Math.PI))*born,x=cx+sh*u+Math.sin(k*1.9+i)*3*s,
          tl=(k%2?1:-1)*(5+3*Math.sin(k*2.7))*s,sag=(7+3*Math.cos(k*1.7))*s,th=(10+3.5*Math.sin(k*2.1+i))*s*born,pt=v=>[x-w+2*w*v,y+tl*(v-.5)*2+Math.sin(v*Math.PI)*sag+Math.sin(v*9+k)*1.4*s-Math.pow(Math.abs(v-.5)*2,3)*6*s];
        for(const d of[0,1]){const Pts=[];for(let j=0;j<=6;j++)Pts.push(pt(d?.5+j/12:.5-j/12));K.rib(Pts,th,2.5*s,COL[k%4],'rgba(206,214,170,.34)')}}},
    arrival(i,a,t,K){if(a.u<0)return 0;const X=K.X,Q=K.SL[i],vs=Q.s*1.25,x0=Q.x-10,v1=a.u-a.wd-a.wt,v2=v1-a.r,g=c01(v2/a.g);
      if(a.u<a.wd){const q=c01(a.u/a.wd);K.villageois(X,x0+a.dx*(1-sm(q)),Q.y,vs,t,{k:i,ph:a.u*7,a:c01(a.u/.3)});return 0}
      if(v2<0){const r=sm(v1/a.r);K.villageois(X,x0,Q.y,vs,t,{k:i,ph:0,still:1,roots:v1<0?0:r,grab:v1<0?0:.25*r});return 0}
      K.puff(Q.x-30,Q.y,c01(g*1.3),Q.s*1.2);K.puff(Q.x+10,Q.y,c01(g*1.5-.1),Q.s*.9);
      if(g<T.G2){const st=sm(g/T.G1),sq=Math.sin(t*34+i)*2.2*st;
        if(g<T.G1*1.25){X.save();X.translate(x0+sq,Q.y);X.scale(1+.06*st,1+.12*st);X.translate(-x0,-Q.y);K.villageois(X,x0,Q.y,vs,t,{k:i,ph:0,still:1,roots:1,grab:.25+.5*st});X.restore()}
        T.rings(K,i,g,t,1);return 0}
      return g},
    cocoon(i,g,t,K){if(g>=T.G3+.12)return;const Q=K.SL[i],pe=sm((g-T.G2)/(T.G3-T.G2)),top=1-pe;
      T.rings(K,i,T.G2,t,top);
      const P=T.pod(T.G2),y=Q.y-top*P.h*Q.s;for(let k=0;k<3;k++){const v=(g-T.G2-k*.08)*2.6;if(v>0&&v<.8)K.eclats(K.X,Q.x-14+(k-1)*18*Q.s,y+k*14*Q.s,v,9,['#2a2014','#3a2c1a','#1f160d','#4a3a22'],230,41+i*7+k,Q.y+4)}},
    clip(){},
    sk:g=>mix(.93,1,back((g-T.G2)/.3)),
    spk:g=>mix(.08,1,back((g-T.G2-.05)/.3)),
    bow:g=>.3*(1-sm((g-T.G2-.08)/.34)),
    eyes:g=>sm((g-.82)/.18),
    /* ---- P1 : la chute. Les genoux plient, puis il bascule comme un arbre (lent, puis de plus en plus vite) ; ses yeux s'éteignent en tombant. ---- */
    lie(p,d){const w=c01(p/d);if(w<.1)return .35*(1-Math.pow(1-w/.1,2));const A=Math.pow((w-.1)/.9,1.45);return .35+.65*(1-Math.cbrt(1-A))},
    /* l'onde part du bord du dôme chargé (r1) : ceux qui sont dessous tombent à l'explosion même, les autres à son passage */
    fallD:(dx,E)=>Math.max(0,dx-E.r1)/E.speed,
    eyeOut:p=>p<=0?1:mix(1,.25,sm(p/1.1)),
    /* la caméra glisse vers le Veilleur puis revient (plus de coupe) */
    camK:u=>sm((u-3.6)/1.4)*(1-sm((u-5.3)/2.6)),
    /* ---- P2 : la fusion. Chaque égaré est hissé à son tour, du plus proche du bâton au plus loin. ---- */
    gq(fu,i,EG){if(!EG._rk){const cx=EG.reduce((s,E)=>s+E.to[0],0)/EG.length,o=EG.map((E,j)=>[Math.abs(E.from[0]-cx),j]).sort((a,b)=>a[0]-b[0]);EG._rk=[];o.forEach(([,j],r)=>{EG._rk[j]=r/Math.max(1,EG.length-1)})}
      return eio((fu-2.0-EG._rk[i]*1.3)/2.3)},
    /* ---- P2 : du volume. La butte : ombre, aplat, plan clair étroit côté lune, liseré pâle sur l'arête (recette des boss). ---- */
    moundVol(X,P,GY){const n=P.length-1,low=(i,k)=>[P[i][0],P[i][1]+(GY+8-P[i][1])*k],band=(a,b,k0,k1,col)=>{X.beginPath();for(let i=a;i<=b;i++){const p=low(i,k0);i===a?X.moveTo(p[0],p[1]):X.lineTo(p[0],p[1])}for(let i=b;i>=a;i--){const p=low(i,k1);X.lineTo(p[0],p[1])}X.closePath();X.fillStyle=col;X.fill()};
      band(1,n-1,0,.46,'#1c140b');band(Math.round(n*.5),n-2,0,.13,'#2b2215');
      X.strokeStyle='rgba(222,228,190,.5)';X.lineWidth=1.8;X.lineJoin='round';X.beginPath();for(let i=Math.round(n*.34);i<=n-1;i++){i===Math.round(n*.34)?X.moveTo(P[i][0],P[i][1]):X.lineTo(P[i][0],P[i][1])}X.stroke();
      X.fillStyle='rgba(0,0,0,.4)';X.beginPath();X.ellipse(715,GY+10,236,13,0,0,6.2832);X.fill()},
    /* chaque égaré pose une ombre mate sur ce qu'il recouvre ; ceux du haut, plus loin, sont un peu voilés */
    egShadow(X,q,split,E){if(E.top||E.to[1]>480)return;const a=.55*sm((q-.6)/.4)*(1-(split||0));if(a<=0)return;X.save();X.translate(16,12);X.fillStyle='rgba(3,5,2,'+a+')';X.beginPath();X.ellipse(-8,-92,44,96,0,0,6.2832);X.fill();X.restore()},
    egHz:(E,q)=>q*c01((.86-E.to[3])/.26)*.42,
    hoist:q=>Math.sin(c01(q)*Math.PI),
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
