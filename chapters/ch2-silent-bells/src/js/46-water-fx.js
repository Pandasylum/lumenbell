/* Planches C2 P1 (la Voix Creuse, phase I) et C2 P2 (l'Ancien de Rouille, phase II) : réactions de l'eau, 6 décembre 2026.
   Tout se passe DANS l'eau (eau au sol de la salle des miroirs, eau de cale), jamais sur le terrain, aucune aide visuelle (ni pointillé ni repère).
   Dessin seulement : aucun temps, aucune fenêtre, aucune valeur de combat ne change ; tout se lit sur les menaces (S.threats) et le contre (S.cnt).
   Les contres de la Voix restent en ambre, sans flash ni voile (décision du 30/11) : on ajoute seulement leur trace dans l'eau. Le glas ne laisse rien dans l'eau.
   Les orbes réelles et les illusions sont dessinées de la même façon. Mobile : aucun calque ni dégradé créé par image (sprites de glowC), nombres plafonnés ; mouvement réduit : tout est atténué.
   Les constantes visuelles sont dans WX (une table par phase). La garde (WX.garde) est la même fonction pour les phases I, II et III (42-beacon-da-game.js l'appelle aussi). */
const WX={
  eau:'214,255,244',
  /* garde partagée : la même pour les trois phases (reprise de la P3, PR 259) */
  G:{spark:'191,240,255',sparkR:36,rays:4,ride:{w:42,a:.8,dur:.6},crater:{w:72,seed:7,dur:1},burst:{w:72,seed:7}},
  /* phase I, la Voix : constantes de la planche C2 P1 */
  V:{vio:'190,160,255',pale:'226,214,255',froid:'200,235,255',amb:'255,190,90',or:'255,226,150',sombre:'2,16,22',
    charge:{n:6,rise:70,spread:14,a:.7},                       // volée : gouttes aspirées de l'eau vers le visage
    sillage:{n:4,pas:9,a:.3},reflet:{k:.12,min:8,max:30,a:.35}, // volée : court sillage mauve, reflet sous l'orbe
    ill:{n:7,w:22,a:.8,pas:.1},                                  // illusion dissoute : gouttes violettes
    plouf:{fall:.3,u:.7,glint:2,y:12,n:8,w:40},                  // éclat paré ou esquivé : plouf, luit au fond, 2 s
    crete:{a:.55,lignes:3,pts:9,mir:110,ill:.7},                 // plainte : crête claire, reflets qui ondulent, fêlures
    cadre:{dur:3.2,n:3,v:.9},                                    // cadre vide du miroir : ruisselle
    cri:{creux:{w:60,h:8,a:.5},onde:{a:.6,lag:.12},gouttes:7,dur:1.1,frem:.25}, // cri : creux, onde, gouttes du plafond, miroirs qui frémissent
    echo:{rise:.9,drop:150,w:60,pluie:{n:6,w:70,dur:1.4}},                // échos : le reflet se lève de l'eau, pluie de ronds
    mir:{ring:'190,150,255',a:.4,y:8},                           // miroir allumé : son reflet dans l'eau
    dance:{pluie:{n:6,w:60,dur:1.4}},
    /* contres (ambre) */
    c:{perle:{a:.5,y:3,w:5},ride:{w:70,dur:.35},etin:{a:.6,w:3},
       tint:{n:5,w:13},dome:{a:.8,ry:.075},choc:{ry:.07,w:4},gerbe:{n:7,w:26,h:34},pluie:{n:10,w:80,dur:1},danse:{a:.5,rx:30,ry:7}}},
  /* phase II, l'Ancien : constantes de la planche C2 P2 */
  E:{bois:'#3a3434',fer:'#6a3a24',rouille:'150,80,40',or:'255,226,150',amb:'255,176,70',
    plank:{n:6,w:6,fall:50,a:.7,gicle:{n:14,w:60,h:40},flot:{len:30,th:6}},
    retrait:{max:.95,x1:630,seam:46,a:.55,ret:.3,fillk:.3,ep:[150,360,520],lame:[0,.45,.7],cloche:.5},
    ruisselle:{dur:1.4,n:10,a:.5,k:.35},
    ancre:{gerbe:{n:12,w:50,h:60},ride:70,dur:.8,sill:{pre:.25,post:.4,a:.5}},
    chaine:{n:4,gicle:{n:12,w:40,h:40},pas:9},
    film:{n:9,a:.38,hole:180},
    c:{goutte:{n:8,dur:1.7,fall:.7},lame:{a:.6},mur:{h:70,w:52,a:.35,back:70},pluie:{n:12,w:380,x:490,dur:1},gerbe:{n:7,w:26,h:34},ond:{ry:.08,n:4},fin:{n:3,w:26,g:34}},
    cap:10,fade:.8,vie:30},
  cap:{gouttes:18}};
const wxRM=()=>typeof LB!=='undefined'&&LB.motion&&LB.motion.reduced()?.4:1;
const wxN=n=>wxRM()<1?Math.max(2,Math.round(n*.5)):n;
/* halo plat (ellipse) : un sprite de glowC étiré, aucun dégradé créé */
function wxHalo(x,y,rx,ry,rgb,a){if(a<=0||rx<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);glowC(0,0,rx,rgb,a*wxRM());ctx.restore()}
/* ride à plat qui s'élargit (u 0..1, w = demi-largeur finale) */
function wxRide(x,u,w,a,rgb,y){if(u<=0||u>=1)return;const e=eout(u),Y=y==null?GY+4:y;ctx.strokeStyle=`rgba(${rgb||WX.eau},${.75*a*(1-u)*wxRM()})`;ctx.lineWidth=2.8*(1-u)+.6;ctx.beginPath();ctx.ellipse(x,Y,6+w*e,2+w*.15*e,0,0,Math.PI*2);ctx.stroke()}
/* gerbe de gouttes (u 0..1) : n gouttes, portée w, hauteur h, elles retombent dans l'eau */
function wxDrops(x,u,n,w,h,seed,rgb,y){if(u<=0||u>=1)return;n=wxN(n);const Y=y==null?GY+2:y;ctx.fillStyle=`rgba(${rgb||WX.eau},${.9*(1-u*u)*wxRM()})`;
  for(let i=0;i<n;i++){const r1=(i*.618+seed*.37)%1,r2=(i*.382+seed*.71)%1,d=i%2?1:-1,px=x+d*w*(.2+.8*r1)*u,py=Y-h*(.35+.65*r2)*4*u*(1-u),r=(1.3+2.2*r2)*(1-u*.5);ctx.beginPath();ctx.arc(px,py,r,0,Math.PI*2);ctx.fill()}}
/* cratère d'écume (u 0..1 sur 1 s) : creux clair, deux rides, une couronne de gouttes (même dessin que la P3) */
function wxCrater(x,u,w,seed,rgb){if(u<=0||u>=1)return;rgb=rgb||WX.eau;wxHalo(x,GY+5,w*(.45+.55*eout(u)),w*.16,rgb,.85*(1-u));
  ctx.strokeStyle=`rgba(4,30,36,${.55*(1-u)*wxRM()})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,GY+5,w*.32*(1-u*.4),w*.05,0,0,Math.PI*2);ctx.stroke();
  wxRide(x,u,w,1,rgb);wxRide(x,u*1.5-.3,w*.7,.8,rgb);wxDrops(x,clamp(u*1.4,0,1),18,w*.9,w*1.1,seed,rgb);wxDrops(x,clamp(u*1.6,0,1),10,w*.5,w*1.5,seed+3,rgb)}
/* sillage à plat entre x0 et x1 */
function wxStreak(x0,x1,rgb,a,w,y){if(a<=0||Math.abs(x1-x0)<2)return;const Y=y==null?GY+3:y;ctx.save();ctx.lineCap='round';ctx.globalAlpha=Math.min(1,a*wxRM());
  ctx.strokeStyle=`rgba(${rgb},.35)`;ctx.lineWidth=w*2.4;ctx.beginPath();ctx.moveTo(x0,Y);ctx.lineTo(x1,Y);ctx.stroke();
  ctx.strokeStyle=`rgba(${rgb},.95)`;ctx.lineWidth=w;ctx.stroke();ctx.restore()}
/* pluie de ronds : n gouttes tombent d'en haut autour de x (u 0..1 sur toute la durée), chacune fait un rond dans l'eau en arrivant */
function wxRain(x,w,u,n,seed,rgb,top){if(u<=0||u>=1)return;n=wxN(n);const T=top==null?GY-110:top;
  for(let i=0;i<n;i++){const r=(i*.618+seed*.37)%1,px=x+(r-.5)*2*w,v=(u*1.5-i/n*.5)/.5;if(v<=0||v>=1.6)continue;
    if(v<1){ctx.fillStyle=`rgba(${rgb||WX.eau},${.8*wxRM()})`;ctx.beginPath();ctx.arc(px,lerp(T,GY+2,v*v),1.8,0,Math.PI*2);ctx.fill()}
    else wxRide(px,(v-1)/.6,16,.9,rgb||WX.eau)}}
/* ---------- la garde partagée (planche C2 P3 section 3, reprise en P1 et P2) ---------- */
/* un éclat bleu bref à la pointe de l'arc, une ride au pied du Veilleur, un cratère d'eau sur la parade parfaite, une gerbe quand la garde est brisée ;
   l'arc lui-même reste celui du jeu (28-hero-draw.js, phase III). Repère du jeu, ligne d'eau GY : la même fonction sert les trois phases. */
WX.garde=function(){const Z=WX.G,A=S.arc;
  if(A&&gt-A.t0<.6){const u=gt-A.t0,k=u/(GUARD_FX.arc.dur+.06);
    if(k<1){const a=1-k,cx=HX+16,cy=GY-80,R=GUARD_FX.arc.r*(A.perfect?1.25:1),px=cx+Math.cos(A.a)*R,py=cy+Math.sin(A.a)*R;glowC(px,py,Z.sparkR,Z.spark,.95*a);
      if(A.perfect&&S.phase!==3){ctx.save();ctx.lineCap='round';ctx.strokeStyle=`rgba(255,251,234,${a})`;ctx.lineWidth=GUARD_FX.arc.w*1.4*(1-.5*k);ctx.beginPath();ctx.arc(cx,cy,R,A.a-GUARD_FX.arc.span,A.a+GUARD_FX.arc.span);ctx.stroke();ctx.restore()}   /* parfait : l'arc blanc plus grand, le même signal qu'aux Chapitres I et III (phase III : arc du héros, 28-hero-draw.js) */
      ctx.save();ctx.lineCap='round';ctx.strokeStyle=`rgba(226,248,255,${a})`;ctx.lineWidth=2.2;ctx.beginPath();
      for(let i=0;i<Z.rays;i++){const an=i*Math.PI/2+.4,r=(8+14*eout(k))*a+3;ctx.moveTo(px-Math.cos(an)*r,py-Math.sin(an)*r);ctx.lineTo(px+Math.cos(an)*r,py+Math.sin(an)*r)}
      ctx.stroke();ctx.restore()}
    wxRide(HX,u/Z.ride.dur,Z.ride.w,Z.ride.a,Z.spark);
    if(A.perfect)wxCrater(HX+16+Math.cos(A.a)*GUARD_FX.arc.r*1.25,u/Z.crater.dur,Z.crater.w,Z.crater.seed,Z.spark)}   /* parfait : le cratère d'eau sous la parade, au point d'impact (comme la braise du Chapitre I et la sève du Chapitre III) */
  if(S.domeBurst!=null&&gt-S.domeBurst<1)wxCrater(HX,gt-S.domeBurst,Z.burst.w,Z.burst.seed,Z.spark)};
/* d'où vient la menace, pour l'arc des phases I et II (le jeu ne l'a que pour la phase III) : angle de l'arc à partir de la lanterne */
WX.angle=function(th){const k=th&&th.k;
  if(S.phase===2)return th&&th.ill?Math.PI+.15:-.15;
  if(k==='plank'||k==='rafter')return Math.PI-.5;
  if(k==='dchain')return -Math.PI/2;
  return -.15};
/* ---------- objets qui restent dans l'eau (phase II) ---------- */
WX.st=function(){return S.wx||(S.wx={fl:[],sp:[],cd:[]})};   // état du combat en cours (S est refait à chaque combat)
WX.fl=function(){return WX.st().fl};
WX.addFl=function(kind,x,seed){const E=WX.E,L=WX.fl();L.push({kind,x,seed,t0:gt,fade:null});while(L.length>E.cap)L.shift()};
WX.drawFl=function(){const L=WX.fl(),E=WX.E;if(!L.length)return;
  for(let i=L.length-1;i>=0;i--){const q=L[i];
    if(q.fade==null&&((S.cnt&&S.cnt.k===1&&S.cnt.t>=q.t0)||gt-q.t0>E.vie))q.fade=Math.max(gt,q.t0);   // elles restent jusqu'à la fin de la série (le contre), puis s'estompent
    const f=q.fade==null?1:1-(gt-q.fade)/E.fade;if(f<=0){L.splice(i,1);continue}
    const a=Math.min(1,(gt-q.t0)/.25)*f,bob=Math.sin(gt*1.6+q.seed*7)*1.2,y=GY+6+bob;
    ctx.save();ctx.globalAlpha=a;
    if(q.kind==='plank'){ctx.translate(q.x,y);ctx.rotate(.22*(q.seed%2?1:-1)+Math.sin(gt*1.1+q.seed)*.04);const l=E.plank.flot.len,t=E.plank.flot.th;ctx.fillStyle=E.bois;ctx.fillRect(-l,-t/2,l*2,t);ctx.fillStyle='rgba(180,245,222,.34)';ctx.fillRect(-l,-t/2,l*2,1.2);ctx.fillStyle='#0a0f12';ctx.fillRect(-l,t/2-1,l*2,1.4)}
    else{ctx.strokeStyle='#0a0f12';ctx.lineWidth=2.6;for(let j=0;j<3;j++){ctx.beginPath();ctx.ellipse(q.x+(j-1)*E.chaine.pas,y+(j%2)*1.5,5,j%2?2.2:3.6,j*.5,0,Math.PI*2);ctx.stroke()}
      ctx.strokeStyle='#8a6a48';ctx.lineWidth=1.3;for(let j=0;j<3;j++){ctx.beginPath();ctx.ellipse(q.x+(j-1)*E.chaine.pas,y+(j%2)*1.5,5,j%2?2.2:3.6,j*.5,0,Math.PI*2);ctx.stroke()}}
    ctx.restore();
    if(((gt-q.t0)*.45+q.seed)%1<.5)wxRide(q.x,((gt-q.t0)*.45+q.seed)%1*2,14,.35*f,WX.eau)}};
/* les cloches rouillées de la cale (24-backgrounds.js) sont des pendules : on leur donne une poussée (sens > 0 : vers la droite, vers l'Ancien) */
WX.cloches=function(sens,k){if(typeof cloKick==='function')cloKick(sens,k*wxRM())};
/* ================================ PHASE I · la Voix ================================ */
/* positions mémorisées d'une orbe ou d'un éclat quand le joueur l'a paré / esquivé (th.wxp), lues par WX.voice */
WX.orb=function(th,x,y,r,a){const V=WX.V;
  if(th.done&&(th.res==='ok'||th.res==='fooled')&&!th.wxp)th.wxp={x,y};
  if(gt<th.tl){const k=clamp((gt-th.t0)/(th.tl-th.t0),0,1),h=voiceHand(th.src,1,th),n=wxN(V.charge.n);   // la charge aspire de fines gouttes de l'eau vers le visage
    ctx.save();ctx.fillStyle=`rgba(${V.vio},${V.charge.a*k*wxRM()})`;
    for(let i=0;i<n;i++){const q=clamp(k*1.25-i*.07,0,1),px=h.x+(i-(n-1)/2)*V.charge.spread*(1-.55*q),py=lerp(GY+2,h.y,q*q*(3-2*q));if(q>0&&q<1){ctx.beginPath();ctx.arc(px,py,1.6+1.2*(1-q),0,Math.PI*2);ctx.fill()}}
    ctx.restore();wxRide(h.x,k,22,.6,V.vio);return}
  const hd=voiceHand(th.src,1,th),dx=hd.x-x,dy=hd.y-y,l=Math.hypot(dx,dy)||1;   // réelles et illusions : exactement le même dessin
  for(let j=1;j<=V.sillage.n;j++)glowC(x+dx/l*j*V.sillage.pas,y+dy/l*j*V.sillage.pas,r*(1.1-.18*j),'190,150,255',V.sillage.a*(1-j/(V.sillage.n+1))*a*wxRM());
  const sh=clamp(1-(GY-y)/400,.25,1);wxHalo(x,GY+clamp(V.reflet.min+(GY-y)*V.reflet.k,V.reflet.min,V.reflet.max),r*1.9*sh,r*.5*sh,V.vio,V.reflet.a*a)};
WX.shard=function(th,x,y,ang,o,a){const V=WX.V;
  if(th.done&&th.res!=='hit'&&!th.wxp){th.wxp=1;const L=WX.st().sp;L.push({x,y,t:th.okT,s:th.fi||1});while(L.length>WX.cap.gouttes/2)L.shift()}
  if(gt>=th.tl){const l=44,tx=Math.cos(ang),ty=Math.sin(ang);ctx.save();ctx.lineCap='round';ctx.globalAlpha=a*wxRM();ctx.strokeStyle=`rgba(${V.froid},.5)`;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x-tx*l,y-ty*l);ctx.lineTo(x,y);ctx.stroke();
    ctx.strokeStyle='rgba(246,252,255,.7)';ctx.lineWidth=.8;ctx.stroke();ctx.restore()}};
/* la crête d'une plainte : l'eau se soulève sous la vague, le reflet des miroirs ondule, les fêlures proches luisent en violet (appelé par drawOrbs avec la position de la vague) */
WX.wail=function(th,x,hw,a){const V=WX.V,al=a*(th.ill?V.crete.ill:1);if(al<=0)return;
  wxHalo(x,GY+7,hw*.95,10,V.pale,V.crete.a*al);
  ctx.save();ctx.lineCap='round';ctx.strokeStyle=`rgba(240,234,255,${.6*al*wxRM()})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-hw*.8,GY+3);ctx.quadraticCurveTo(x,GY-3,x+hw*.8,GY+3);ctx.stroke();
  for(let j=0;j<V.crete.lignes;j++){const y=GY+9+j*6;ctx.strokeStyle=`rgba(${V.vio},${.24*al*wxRM()})`;ctx.lineWidth=1.2;ctx.beginPath();
    for(let i=0;i<=V.crete.pts;i++){const q=i/V.crete.pts,px=x-hw+q*hw*2,py=y+Math.sin(gt*8+q*7+j*1.7)*2.2*Math.sin(Math.PI*q);i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke()}
  ctx.restore();
  if(Math.abs(x-HX)<hw)wxRide(HX,((gt*2)%1),30,.4*al,V.pale);
  for(const [si,s] of SHARDS.entries()){if(S.shardGone&&S.shardGone[si]>gt)continue;const m=shardPos(si),d=Math.abs(m.x-x);if(d>=V.crete.mir)continue;const p=1-d/V.crete.mir;
    glowC(m.x,m.y,40,V.vio,.5*p*al*wxRM());ctx.save();ctx.lineCap='round';ctx.strokeStyle=`rgba(${V.pale},${.6*p*al*wxRM()})`;ctx.lineWidth=1.4;ctx.beginPath();
    [[0,-30],[22,-6],[12,24]].forEach(([dx,dy])=>{ctx.moveTo(m.x,m.y);ctx.lineTo(m.x+dx,m.y+dy)});ctx.stroke();ctx.restore()}};
/* un miroir qui s'allume (avant la danse : tout du long ; pendant la danse : au passage de l'orbe) : son reflet apparaît dans l'eau en même temps */
WX.miroir=function(m,a,ring){const V=WX.V;if(a<=0)return;
  wxHalo(m.x,GY+V.mir.y+(GY-m.y)*.06,34,7,V.mir.ring,V.mir.a*a);
  if(ring){ctx.save();ctx.strokeStyle=`rgba(${V.pale},${.8*a*wxRM()})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(m.x,m.y,26,38,0,0,Math.PI*2);ctx.stroke();ctx.restore();glowC(m.x,m.y,56,V.vio,.55*a*wxRM())}};
/* tout ce que la Voix laisse dans l'eau, lu sur les menaces et sur le contre (appelé une fois par image, phase I) */
WX.voice=function(){const V=WX.V;if(S.phase!==2||S.cine)return;
  for(const th of S.threats){if(gt<th.t0-.1)continue;
    if(th.k==='orb'&&th.done&&th.wxp){const u=gt-th.okT;
      if(th.res==='ok'&&th.real){wxDrops(HX+14,u/V.plouf.u,10,40,46,3,V.vio);wxRide(HX+14,u/V.plouf.u,34,.9,V.vio)}   // une orbe parée éclabousse au pied du Veilleur
      else if(th.res==='fooled'&&u<1.4){const n=wxN(V.ill.n);ctx.fillStyle=`rgba(${V.vio},${V.ill.a*wxRM()})`;   // une illusion dissoute retombe en gouttes violettes qui font des ronds
        for(let i=0;i<n;i++){const v=(u-i*V.ill.pas*.6)/.6,px=th.wxp.x+(i-(n-1)/2)*V.ill.w/(n/2);if(v<=0)continue;
          if(v<.6){ctx.beginPath();ctx.arc(px,lerp(th.wxp.y,GY+2,(v/.6)*(v/.6)),2,0,Math.PI*2);ctx.fill()}else wxRide(px,(v-.6)/.5,15,.8,V.vio)}}}
    else if(th.k==='shard'){
      if(th.fly&&!th.fa&&th.fi===0&&gt>=th.t0&&!th.wcd){th.wcd=1;const L=WX.st().cd;L.push({si:th.si,t:th.t0});while(L.length>6)L.shift()}
      if(th.fly&&th.dn&&th.fi===0&&!th.fa){const m=shardPos(th.si);wxRain(m.x,V.dance.pluie.w,(gt-th.t0)/V.dance.pluie.dur,V.dance.pluie.n,th.si+1,V.vio)}   // danse : l'explosion d'un miroir fait pleuvoir des ronds
      if(th.from!=null)wxRain(voicePos(th.from).x,V.echo.pluie.w,(gt-th.t0)/V.echo.pluie.dur,V.echo.pluie.n,th.from*3,V.vio)}   // échos : les éclats d'un reflet retombent en pluie de ronds
    else if(th.k==='cri'){const sp=voicePos(th.w),Z=V.cri;
      if(gt<th.tl+.3){const k=clamp((gt-th.t0)/(th.tl-th.t0),0,1),f=1-clamp((gt-th.tl)/.3,0,1);   // le son appuie sur l'eau : elle se creuse sous la Voix
        wxHalo(sp.x,GY+5,Z.creux.w*(1+.5*k),Z.creux.h*(1+.5*k),V.sombre,Z.creux.a*k*f);wxRide(sp.x,1-k*.9,Z.creux.w,.5*k*f,V.pale)}
      if(gt>=th.tl){const u=(gt-th.tl)/(th.ti-th.tl+.1),R=Math.abs(sp.x-HX)+50;   // une onde concentrique file vers le Veilleur
        for(let j=0;j<2;j++){const v=u-j*Z.onde.lag;if(v>0&&v<1){ctx.strokeStyle=`rgba(${V.pale},${Z.onde.a*(1-v)*(j?.6:1)*wxRM()})`;ctx.lineWidth=3*(1-v)+.8;ctx.beginPath();ctx.ellipse(sp.x,GY+4,10+R*eout(v),3+R*eout(v)*.09,0,0,Math.PI*2);ctx.stroke()}}
        const q=(gt-th.tl)/Z.dur;if(q<1){wxRain(W*.5,W*.45,q,Z.gouttes,th.n*5+1,V.froid,0);   // des gouttes tombent du plafond
          if(q<Z.frem*2)for(const [si] of SHARDS.entries()){if(S.shardGone&&S.shardGone[si]>gt)continue;const m=shardPos(si);glowC(m.x,m.y,36,V.vio,.3*(1-q/(Z.frem*2))*(.5+.5*Math.sin(gt*42+si))*wxRM())}}}}   // les miroirs frémissent
  }
  for(const q of WX.st().sp){const u=gt-q.t,Z=V.plouf,x=q.x;if(u<0||u>Z.fall+Z.glint)continue;   // un éclat paré ou esquivé : plouf, ride, luit au fond, s'éteint en 2 s
    if(u<Z.fall){ctx.fillStyle=`rgba(${V.froid},.9)`;ctx.beginPath();ctx.arc(x,lerp(q.y,GY+3,(u/Z.fall)*(u/Z.fall)),2.2,0,Math.PI*2);ctx.fill()}
    else{const v=(u-Z.fall)/Z.u;wxDrops(x,v,Z.n,Z.w,34,q.s,V.froid);wxRide(x,v,30,.9,V.froid);const l=1-(u-Z.fall)/Z.glint;if(l>0)wxHalo(x,GY+Z.y,18,6,V.froid,.8*l*(.75+.25*Math.sin(gt*9+x)))}}
  for(const q of WX.st().cd){const u=gt-q.t;if(u<0||u>=V.cadre.dur)continue;const m=shardPos(q.si),f=1-clamp((u-V.cadre.dur+.8)/.8,0,1);   // le cadre vide du miroir ruisselle quelques secondes
    for(let i=0;i<V.cadre.n;i++){const w=(u*V.cadre.v+i/V.cadre.n)%1,px=m.x+(i-1)*m.s*.45,py=lerp(m.y+m.s*.4,GY+2,w*w);ctx.strokeStyle=`rgba(${V.froid},${.55*f*wxRM()})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(px,py-7*w);ctx.lineTo(px,py);ctx.stroke();wxRide(px,(w-.9)*10,10,.6*f,V.froid)}}
  /* un reflet de la rage se lève de l'eau (S.echoT : début de l'apparition, 36-boss-hollow-voice.js) */
  if(S.echoT!=null&&gt-S.echoT<V.echo.rise)for(const i of[1,2]){const p=voicePos(i),u=(gt-S.echoT)/V.echo.rise;wxRide(p.x,u,V.echo.w,.8,V.vio);wxRide(p.x,u-.25,V.echo.w*.7,.6,V.vio)}
  WX.voiceCounter()};
/* trace des contres dans l'eau : ambre, sans flash ni voile */
WX.voiceCounter=function(){const c=S.cnt;if(!c||c.k!==2||S.cine)return;const B=WX.V,V=B,Z=B.c,k=cnt2k(c,(gt-c.t)/c.dur),sp=c.spell,vp=voicePos(0),L=frzLamp(),AM='255,176,50';
  if(sp==='volley'){const u=k/KH,P=FRZ.pearl;   // les perles rasent l'eau en partant et y laissent un sillage d'ambre
    if(k>=0&&u>P.tight&&k<KH+.12){const w=clamp((u-P.tight)/(1-P.tight),0,1),x=lerp(HX+10,vp.x,eout(w)),x0=lerp(HX+10,vp.x,eout(Math.max(0,w-.3)));wxStreak(HX+10,x,AM,Z.perle.a*(1-.4*w),Z.perle.w,GY+Z.perle.y);wxStreak(x0,x,'255,236,170',Z.perle.a,Z.perle.w*.4,GY+Z.perle.y)}
    if(k>=KH)wxRide(vp.x,(k-KH)/(Z.ride.dur*1.4),Z.ride.w,1,AM)}   // une ride d'ambre s'ouvre sous la Voix à l'impact
  else if(sp==='rain'){const G=FRZ.gerbe;   // le reflet des étincelles court sur l'eau ; les éclats posés au fond se rallument au moment de l'impact
    if(k>=G.from&&k<KH+.12)for(let j=0;j<wxN(6);j++){const u=clamp((k-G.from-j*.004)/(KH-G.from),0,1);if(u<=0||u>=1)continue;wxHalo(lerp(L.x,vp.x,eout(u))+(j-2.5)*6,GY+8+(j%3)*3,14,4,AM,.7)}
    if(k>=KH&&k<KH+.3){const f=1-(k-KH)/.3;for(const q of WX.st().sp)if(gt-q.t>V.plouf.fall&&gt-q.t<V.plouf.fall+V.plouf.glint)wxHalo(q.x,GY+V.plouf.y,20,7,AM,.9*f)}}
  else if(sp==='wail'){if(k>CNT2.from&&k<CNT2.to){const e=(k-CNT2.from)/(CNT2.to-CNT2.from),u=Math.min(1,e*CNT2.reach);   // les larmes d'or tombent dans l'eau en tintant, de petites rides dorées
      if(u>=.35)for(let i=0;i<wxN(Z.tint.n);i++){const x=vp.x-22+(i*29)%46,v=(gt*1.7+i*.21)%1;wxRide(x,v,Z.tint.w,.9,WX.V.or)}}}
  else if(sp==='cri'){const Q=FRZ.dome;if(k>=0&&k<SPEC.end){const r=Q.r*eout(clamp(k/KH,0,1)),al=k<KH?1:1-clamp((k-KH)/(SPEC.end-KH),0,1);   // le bord du dôme se pose sur l'eau, chaque anneau de choc devient une ride qui file jusqu'aux murs
      ctx.save();ctx.lineCap='round';ctx.strokeStyle=`rgba(255,214,130,${Z.dome.a*al*wxRM()})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(L.x,GY+4,r,r*Z.dome.ry,0,0,Math.PI*2);ctx.stroke();ctx.restore();wxHalo(L.x,GY+5,r*1.05,r*.12,AM,.3*al);
      for(let j=0;j<3;j++){const v=(k-KH*.55-j*.07)/.42;if(v>0&&v<1){const rr=Q.r+560*eout(v);ctx.strokeStyle=`rgba(255,200,100,${.6*(1-v)*wxRM()})`;ctx.lineWidth=Z.choc.w*(1-v)+1;ctx.beginPath();ctx.ellipse(L.x,GY+4,rr,rr*Z.choc.ry,0,0,Math.PI*2);ctx.stroke()}}}}
  else if(sp==='echo'){if(k>=KH&&k<SPEC.end){const t=specT(k);   // la colonne arrache une gerbe d'eau en montant ; l'eau retombe en pluie dorée autour de la Voix
      if(t<.6)wxDrops(vp.x,t/.6,Z.gerbe.n,Z.gerbe.w,Z.gerbe.h,5,WX.V.or);
      if(t>.25)wxRain(vp.x,Z.pluie.w,(t-.25)/.75,Z.pluie.n,9,WX.V.or)}}
  else if(sp==='dance'&&c.mi){const D=FRZ.dance,M=c.mi.map(shardPos).sort((a,b)=>a.x-b.x),n=M.length+1;   // chaque miroir touché projette un reflet ambre dans l'eau, l'un après l'autre
    if(k>=D.from&&k<SPEC.end)for(let i=1;i<n;i++){const kb=D.from+(KH-D.from)*i/n,t=(k-kb)/D.fade;if(t<0||t>=1)continue;wxHalo(M[i-1].x,GY+B.mir.y+(GY-M[i-1].y)*.06,Z.danse.rx+20*t,Z.danse.ry,AM,Z.danse.a*2*(1-t));wxRide(M[i-1].x,t,34,.7,WX.V.or)}}};
/* ================================ PHASE II · l'Ancien ================================ */
/* 0..1 : jusqu'où l'eau de cale s'est retirée vers l'Ancien (profond : lame de fond, double vague) */
WX.retrait=function(){const R=WX.E.retrait;let m=0,deep=false;
  for(const th of S.threats){let r=0,d=false;
    if(th.k==='wave'&&!th.anchor&&th.t0<=gt+.01&&gt<th.tl+R.ret){r=gt<th.tl?eio(clamp((gt-th.t0)/(th.tl-th.t0),0,1)):1-eio((gt-th.tl)/R.ret);d=!!(th.pat&&th.pat.spell==='dwave')}   // juste avant la vague : la mer reprend son élan
    else if(th.k==='lame'&&gt>=th.t0&&gt<th.ti){const u=(gt-th.t0)/(th.ti-th.t0),a=R.lame;r=u<a[1]?eio(u/a[1]):1-eio(clamp((u-a[1])/(a[2]-a[1]),0,1));d=true}
    if(r>m){m=r;deep=d}}
  return{k:m*R.max,deep}};
WX.elder=function(){const E=WX.E;if(S.phase!==1||S.cine)return;
  /* 1. le retrait de l'eau, planches découvertes ; en profondeur (lame de fond) : les épaves et les cloches tirées */
  const rt_=WX.retrait();
  if(rt_.k>.01){const R=E.retrait,e=lerp(-20,R.x1,rt_.k/R.max),a=R.a*Math.min(1,rt_.k/.2)*wxRM();
    if(rt_.deep&&!WX.pulled){WX.pulled=gt;WX.cloches(1,R.cloche)}
    ctx.save();ctx.fillStyle=`rgba(24,15,11,${a})`;ctx.fillRect(0,GY+1,Math.max(0,e),34);
    ctx.strokeStyle=`rgba(0,0,0,${.45*Math.min(1,rt_.k/.2)})`;ctx.lineWidth=1.4;ctx.beginPath();for(let x=R.seam/2;x<e;x+=R.seam){ctx.moveTo(x,GY+1);ctx.lineTo(x+5,GY+35)}ctx.moveTo(0,GY+12);ctx.lineTo(e,GY+12);ctx.moveTo(0,GY+24);ctx.lineTo(e,GY+24);ctx.stroke();
    ctx.strokeStyle=`rgba(180,245,222,${.2*Math.min(1,rt_.k/.2)})`;ctx.beginPath();for(let x=R.seam/2;x<e;x+=R.seam){ctx.moveTo(x+2,GY+1);ctx.lineTo(x+7,GY+35)}ctx.stroke();
    if(rt_.deep)for(const x of R.ep){if(x>e-20)continue;ctx.strokeStyle=`rgba(8,4,4,${.8*Math.min(1,rt_.k/.3)})`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-28,GY+30);ctx.quadraticCurveTo(x-18,GY+6,x-4,GY+14);ctx.moveTo(x-4,GY+30);ctx.quadraticCurveTo(x+4,GY+4,x+22,GY+12);ctx.moveTo(x+14,GY+32);ctx.lineTo(x+30,GY+20);ctx.stroke()}   // épaves au fond
    ctx.restore();wxHalo(e,GY+14,16,22,WX.eau,.5*Math.min(1,rt_.k/.2));
  }else WX.pulled=null;
  for(const th of S.threats){
    /* 2. après le passage de la vague : l'eau ruisselle entre les planches ; les cloches oscillent au passage de la crête */
    if((th.k==='wave'||th.k==='lame')&&gt>=th.ti+.05){const u=(gt-th.ti-.05)/E.ruisselle.dur;
      if(!th.wk){th.wk=1;WX.cloches(-1,E.retrait.cloche*.7)}
      if(u<1){ctx.save();ctx.lineCap='round';ctx.strokeStyle=`rgba(${WX.eau},${E.ruisselle.a*(1-u)*wxRM()})`;
        for(let i=0;i<wxN(E.ruisselle.n);i++){const x=(HX+60+(i*67)%520)-u*46,y=GY+4+(i%4)*8,l=14+(i%3)*8;ctx.lineWidth=1.4+(i%2);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-l,y+1.5);ctx.stroke()}ctx.restore()}}
    /* 3. harpon et planche */
    if(th.k==='hpOut'&&gt>=th.rc){const P=PLANK,u=gt-th.rc;
      if(gt<th.p2+.1){const q=plankPos(th,gt),n=wxN(E.plank.n);ctx.fillStyle=`rgba(${WX.eau},${E.plank.a*wxRM()})`;   // la planche ruisselle en vol
        for(let i=0;i<n;i++){const v=(gt*2.2+i/n)%1;ctx.beginPath();ctx.arc(q.x+(i-(n-1)/2)*E.plank.w*1.6+Math.sin(i*3)*3,q.y+v*v*E.plank.fall,1.4+1.3*(1-v),0,Math.PI*2);ctx.fill()}}
      if(u<.9){wxDrops(P.q.x,u/.9,E.plank.gicle.n,E.plank.gicle.w,E.plank.gicle.h,3,WX.eau);wxRide(P.q.x,u/.9,46,.9,WX.eau)}   // à l'arrachage, l'eau gicle autour du trou
      if(gt>=th.p2+.5&&!th.wf2){th.wf2=1;for(const d of[-1,1]){WX.addFl('plank',P.q.x-18+d*20,d+2);}}   // la planche cassée tombe dans l'eau et y flotte
      if(th.wf2){const v=(gt-th.p2-.5)/.7;if(v<1&&v>0){wxDrops(P.q.x,v,10,50,28,5,WX.eau);wxRide(P.q.x-8,v,34,.9,WX.eau)}}}
    /* 4. combo de l'ancre : gerbe et onde à chaque impact, sillage sur un balayage */
    if((th.k==='sweep'||th.k==='slam')&&th.ti!=null&&gt>=th.ti-E.ancre.sill.pre){
      if(gt>=th.ti&&th.wxx==null)th.wxx=clamp(S.clapTip?S.clapTip.x:HX+54,HX-30,640);
      if(th.wxx!=null){const u=(gt-th.ti)/E.ancre.dur;if(u<1){wxDrops(th.wxx,u,E.ancre.gerbe.n,E.ancre.gerbe.w,E.ancre.gerbe.h,th.ti*3%7,WX.eau);wxRide(th.wxx,u,E.ancre.ride,1,WX.eau);wxRide(th.wxx,u*1.5-.3,E.ancre.ride*.7,.8,WX.eau)}}
      if(th.k==='sweep'&&th.cb&&th.cb.types[th.cb.tis.indexOf(th.ti)]==='sweep'&&S.clapTip&&gt<th.ti+E.ancre.sill.post){const H=S.clapHist,a=H&&H.length?H[Math.max(0,H.findIndex(h=>h.t>=gt-.25))]:null;   // sur un balayage, l'ancre laisse un sillage d'eau
        if(a)wxStreak(clamp(a.x,0,W),clamp(S.clapTip.x,0,W),WX.eau,E.ancre.sill.a*(1-clamp((gt-th.ti)/E.ancre.sill.post,0,1)),3)}}
    /* 5. chaîne du plafond : à l'arrivée l'eau éclabousse, des maillons restent dans l'eau */
    if(th.k==='dchain'&&!th.wc){const at=th.done&&th.res==='ok'?th.okT+.4:th.ti;if(gt>=at){th.wc=gt;WX.addFl('links',HX+16,th.ti*5%7)}}
    if(th.k==='dchain'&&th.wc!=null){const u=(gt-th.wc)/.8;if(u<1){wxDrops(HX+16,u,E.chaine.gicle.n,E.chaine.gicle.w,E.chaine.gicle.h,4,WX.eau);wxRide(HX+16,u,44,.9,WX.eau)}}
  }
  WX.drawFl();
  WX.elderCounter()};
/* contres de l'Ancien : l'or dans l'eau (ruisselle, sillage, mur doré, rides) */
WX.elderCounter=function(){const c=S.cnt,E=WX.E;if(!c||c.k!==1||S.cine)return;
  const sp=c.spell,k=(gt-c.t)/c.dur,hk=c.hitAt/c.dur,A={x:S.orbX,y:S.orbY},H=heartPos(),Z=E.c,OR=E.or,gd=g=>clamp(g,0,1);
  if(sp==='harpoon'){const tp=S.harpTip,hd=S.harpHand;   // la chaîne ruisselle : des gouttes dorées tombent dans l'eau au passage de l'or
    if(tp&&hd&&k>.04&&k<hk+1.4){const P=[tp,hd,{x:H.x-84,y:H.y-40},H],ls=[0,1,2].map(i=>Math.hypot(P[i+1].x-P[i].x,P[i+1].y-P[i].y)),L=ls[0]+ls[1]+ls[2],n=wxN(Z.goutte.n);
      for(let j=0;j<n;j++){let s=(j+.5)/n*L,i=0;while(i<2&&s>ls[i]){s-=ls[i];i++}const f=s/(ls[i]||1),px=lerp(P[i].x,P[i+1].x,f),py=lerp(P[i].y,P[i+1].y,f),kp=.1+(j+.5)/n*(hk-.1),age=(k-kp)*c.dur/Z.goutte.fall;   // age : temps écoulé depuis le passage de l'or
        if(age<=0||age>=Z.goutte.dur/Z.goutte.fall)continue;if(age<1){ctx.fillStyle=`rgba(${OR},${.9*wxRM()})`;ctx.beginPath();ctx.arc(px,lerp(py,GY+2,age*age),2,0,Math.PI*2);ctx.fill()}else wxRide(px,(age-1)/.6,14,.9,OR)}}}
  else if(sp==='wave'||sp==='dwave'||sp==='lame'){const lame=sp==='lame',g=gd((k-.12)/(hk-.12)/.62);   // la lame d'or fend l'eau de cale, sillage doré et gerbes ; (rage 1) l'eau se dresse en mur doré derrière elle
    if(k>.12&&k<.85){const xb=lerp(HX+40,640,eout(g)),al=Math.max(1-gd((k-.42)/.4),.05)*(1-gd((g-.85)/.15)),h=lame?1.4:1;wxStreak(HX+40,xb,OR,Z.lame.a*al,3.4*h);wxDrops(xb,(gt*3)%1,E.c.gerbe.n,E.c.gerbe.w,E.c.gerbe.h,Math.floor(gt*3)%5,OR);wxHalo(xb,GY+6,40,8,'255,200,110',.6*al)
      if(sp==='dwave'&&k>.2){const g2=gd((k-.2)/.3);wxStreak(HX+40,lerp(HX+40,640,eout(g2)),OR,Z.lame.a*al*.8,2.6)}
      if(lame){const M=Z.mur,up=k<hk?eout(gd((k-.12)/(hk-.12))):1-gd((k-hk)/.18),h2=M.h*up,x2=xb-M.back;   // derrière la lame d'ambre
        if(h2>2){ctx.save();ctx.globalAlpha=M.a*wxRM();ctx.fillStyle='rgba(255,200,100,1)';ctx.beginPath();ctx.moveTo(x2-M.w/2,GY+6);for(let i=0;i<=6;i++){const u=i/6;ctx.lineTo(x2-M.w*.4*(1-u*.4)+Math.sin(gt*11+i)*2,GY+6-h2*u)}for(let i=6;i>=0;i--){const u=i/6;ctx.lineTo(x2+M.w*.4*(1-u*.4)+Math.sin(gt*9+i)*2,GY+6-h2*u)}ctx.lineTo(x2+M.w/2,GY+6);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,244,214,.6)';ctx.fillRect(x2-4,GY+6-h2*.9,8,h2*.9);ctx.restore();wxHalo(x2,GY+4-h2*.5,40,h2*.6,'255,214,130',.4*up)}}}
    if(lame&&k>=hk&&k<hk+.35)wxRain(Z.pluie.x,Z.pluie.w,(k-hk)/.35,Z.pluie.n,6,OR,GY-120)}   // puis l'eau retombe sur toute la cale
  else if(sp==='rust'){const KK=KING_K,s=(k-KK.surge[0])/(KK.surge[1]-KK.surge[0]),kk=(k-.12)/(hk-.12)*.8;   // la rouille s'ouvre en cercle doré autour du Veilleur : l'onde court sur l'eau
    if(s>0&&s<1){const rx=40+760*eout(s);ctx.strokeStyle=`rgba(255,226,140,${.7*(1-s)*wxRM()})`;ctx.lineWidth=8*(1-s)+1;ctx.beginPath();ctx.ellipse(A.x,GY+4,rx,rx*.07,0,0,Math.PI*2);ctx.stroke()}
    if(kk>0&&kk<.5){const rx=800*kk;ctx.strokeStyle=`rgba(255,226,140,${.5*(1-kk*2)*wxRM()})`;ctx.lineWidth=5*(1-kk*2)+1;ctx.beginPath();ctx.ellipse(A.x,GY+4,rx,rx*.07,0,0,Math.PI*2);ctx.stroke()}}
  else if(sp==='finish'){const F=SP.finish,T=gt-c.t,n=F.strikes,bx=A.x+24,hx=headPos().x;   // à chaque résonance, l'eau frissonne sous le fil, de plus en plus fort
    for(let i=0;i<n;i++){const age=T-finishAt(i);if(age<0||age>.7)continue;const g=.4+.6*i/Math.max(1,n-1),u=age/.7;
      for(let j=0;j<Z.fin.n;j++){const x=lerp(bx,hx,(j+1)/(Z.fin.n+1));wxRide(x,u,Z.fin.w+Z.fin.g*g,.6+.4*g,OR);
        ctx.strokeStyle=`rgba(${WX.eau},${.3*g*(1-u)*wxRM()})`;ctx.lineWidth=1.2;ctx.beginPath();for(let q=-4;q<=4;q++){const px=x+q*8,py=GY+6+Math.sin(gt*40+q*2+j)*2.5*g*(1-u);q>-4?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke()}}}
  else if(sp==='sweep'){const kk=(k-.12)/(hk-.12)*.8;   // l'écho de la clochette court aussi sur l'eau, en rides dorées, jusqu'au pied de l'Ancien
    if(kk>0)for(let i=0;i<Z.ond.n;i++){const q=kk*1.4-i*.18;if(q>0&&q<1){const rx=430*q;ctx.strokeStyle=`rgba(255,226,150,${.8*(1-q)*wxRM()})`;ctx.lineWidth=5*(1-q)+1;ctx.beginPath();ctx.ellipse(A.x,GY+4,rx,rx*Z.ond.ry,0,0,Math.PI*2);ctx.stroke()}}}};
/* la pellicule de rouille sur l'eau : dérive lentement, s'ouvre en cercle doré autour du Veilleur après le contre de la rage 1 et reste ouverte (appelé après le nuage) */
WX.film=function(){const R=S.rust,E=WX.E.film;if(S.phase!==1||S.cine||!R||gt<R.st)return;
  const a=clamp((gt-R.st)/(R.tc-R.st),0,1)*rustDens(),cl=rustClear();if(a<=.02)return;
  for(let i=0;i<wxN(E.n);i++){const x=((i*115+gt*(4+(i%3)*2.5))%(W+240))-120,d=Math.abs(x-HX),q=1-cl*(1-clamp(d/E.hole,0,1));if(q<.03)continue;
    wxHalo(x,GY+6+(i%3)*8,70+(i%4)*24,7+(i%2)*3,WX.E.rouille,E.a*a*q)}
  if(cl>0){ctx.strokeStyle=`rgba(255,214,130,${.4*cl*wxRM()})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(HX,GY+5,E.hole,E.hole*.07,0,0,Math.PI*2);ctx.stroke()}};
/* point d'entrée de la phase : appelé par draw() (44-counters-help-frame.js) */
WX.water=function(ph){if(ph===1)WX.elder();else if(ph===2)WX.voice()};
