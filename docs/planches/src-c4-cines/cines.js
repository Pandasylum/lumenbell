/* ---------- planche C4 · intro et outro (Frostbound) ----------
   Même cadre que les cinés des Chapitres I à III (LB.cine) : un plan par carton, fondu au noir à chaque bout, légende sous l'image,
   titre LB.title sur le dernier plan de l'intro, carton « à suivre » LB.nextCard. Durées dans CINE4_D, autres temps dans CT4 (comme CINE3_D / CT au C3).
   Décors et personnages des planches validées : P1 (ciel, cimes, terrasse, Frères), P3 (archives, pupitre, Scribe). Veilleur du jeu.
   Tours : forme de la tour du Hub (LB.da.fleche), en ombre ; IV sans lueur ; V (non découverte) fenêtre sombre, petite lueur chaude derrière.
   Rendu du C1 : masses mates, liseré clair, une seule touche chaude (la lanterne du Veilleur, ou la lueur derrière la tour V). Aucun grand halo. */
const D=LB.da,{cl,ez,lp,rn,TAU}=D,W=960,H=540,sg=(t,a,b)=>ez((t-a)/(b-a)),_=LB._;
const CINE4_D={intro:[8,7,8,7,6],outro:[7,8,8,7,7]};
const CT4={
  i1:{z:[1,1.06],fx:[480,460],fy:[270,262],tw:[470,338,.8]},                     /* la tour IV de loin, contre la lune ; route ensevelie */
  i2:{z:1.42,fx:[520,560],fy:340,cyc:2.4},                                       /* archives : les novices copient le registre */
  i3:{z:[1.04,1.12],line:[.8,6.6]},                                              /* gros plan : la même page, l'encre qui pâlit */
  i4:{walk:[.2,6.6],from:-60,to:600,y:448,s:.82,ice:250,step:21,tw:[830,300,.26]},/* le bout des glaces : ses pas, les premiers */
  i4fin:{t:[2.4,3.2,5.6,6.5],x:[905,705],y:392,s:.17,sillon:120},             /* l'aileron au loin (validé ; window.C4_FIN=false l'éteint) : sort, fend la neige vers la gauche, s'enfonce ; échelle de la plume P3 ; longueur du sillon */
  i5:{walk:3.6,from:-70,titre:.6},                                               /* la terrasse : le Veilleur entre à sa place ; titre */
  o1:{z:1.45,fx:470,fy:322,va:[.4,2.6],x:440,part:[4.6,7]},                        /* la lanterne du Scribe reste éteinte */
  o2:{z:[1,1.07],gel:[.3,.72]},                                                  /* la page : une ligne a survécu */
  o3:{monte:[.8,7.2]},                                /* le givre couvre la page, puis la tour */
  o4:{tw:[560,368,176],flick:[2.3,.7]},                                          /* la tour V, cendre sur la neige */
  o5:{montee:2.2}                                                                /* carton « à suivre » */
};
const CH5='#c9ced3';   /* couleur du Chapitre V, argent (Kevin, 21 déc. ; le violet est pour le C6) : LB.CH_COL[5] au code */

/* ---------- pièces communes ---------- */
const flake=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
function snowfall(c,t,n,a,seed,v){const r=rn(seed||3);for(let i=0;i<n;i++){const x0=r()*W,s=.6+r()*1.4,vy=(v||1)*(16+r()*26)*s,y=(r()*H+t*vy)%(H+10)-5,x=((x0+Math.sin(t*.7+i)*12*s-t*8*s)%W+W)%W;flake(c,x,y,.6+s*.9,'rgba(226,238,248,'+(a*(.35+r()*.5))+')')}}
/* champ de neige : crêtes mates, arête claire côté lune, touches au pinceau */
function field(c,rows){rows.forEach(([base,amp,seed,col,lit],i)=>{const p=D.ridge(c,base,amp,seed,col);D.brush(c,p,[-40,base-40,1040,200],50,'rgba(70,90,110,.14)',seed+5,0,40,5);
  if(lit){c.save();c.clip(p);c.translate(0,2);c.strokeStyle=lit;c.lineWidth=1.4;c.stroke(p);c.restore()}})}
/* tour du Hub en ombre (LB.da.fleche) : liseré, masse, neige sur la collerette et l'égout ; o.win fenêtre, o.rime givre (0..1, monte du pied) */
function tower(c,x,by,ty,o){o=o||{};const s=(by-ty)/186,col=o.col||'#17212d';
  D.fleche(c,x+1.4,by,ty,o.rim||'rgba(206,222,236,.38)');D.fleche(c,x-1,by,ty,'rgba(206,222,236,.16)');
  D.fleche(c,x,by,ty,col,o.win||'#070b10');
  c.save();c.translate(x,by-8*s);c.scale(s,s);
  c.fillStyle='rgba(2,4,10,.35)';c.fillRect(-26,-180,26,190);                       /* versant à l'ombre (gauche, la lune est derrière à droite) */
  c.fillStyle=o.snow||'#a9bccb';[[-22,-93,44,2.6],[-20,-128.6,40,2.4],[-27,-5,54,3]].forEach(([a,b,w,h])=>{c.beginPath();c.ellipse(a+w/2,b,w/2,h,0,Math.PI,TAU);c.fill()});
  if(o.rime>0){const g=c.createLinearGradient(0,10,0,-180),k=o.rime;g.addColorStop(0,'rgba(214,232,244,.82)');g.addColorStop(cl(k*.9),'rgba(214,232,244,.7)');g.addColorStop(cl(k*.9+.08),'rgba(214,232,244,0)');g.addColorStop(1,'rgba(214,232,244,0)');
    c.restore();D.fleche(c,x,by,ty,g);c.save();c.translate(x,by-8*s);c.scale(s,s);
    const r=rn(12);c.strokeStyle='rgba(240,250,255,.55)';c.lineWidth=1/s;for(let i=0;i<26;i++){const y=8-r()*186*k*.95,xx=(r()-.5)*30;c.beginPath();c.moveTo(xx,y);c.lineTo(xx+(r()-.5)*6,y-4-r()*8);c.stroke()}}
  c.restore()}
/* ---------- la tour IV, découverte ici : la tour des archives prise dans le givre ----------
   Garde la lignée de la tour du Hub (fût effilé, collerette, flèche) mais refaite au rendu du C1 : trois faces, assises, liseré côté lune (à droite),
   terrasse en anneau (celle de la phase I), chambre de la cloche aux baies givrées (la cloche prise dans la glace), coulées de glace, glaçons,
   cristaux qui percent la pierre, couronne de glace à la pointe. Aucune lueur. Repère : pied en 0, hauteur 330 unités ; o.rime : givre qui monte (0..1). */
function towerIV(c,x,by,s,o){o=o||{};const r=rn(404),SIL=new Path2D();
  c.save();c.translate(x,by);c.scale(s,s);
  const P=(pts,col,sil)=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();c.fillStyle=col;c.fill(p);if(sil!==false)SIL.addPath(p);return p};
  const RIM='rgba(226,238,248,.7)',ICE='rgba(176,214,236,',SNOW='#c9d6e0';
  const rimL=(pts,w)=>{c.strokeStyle=RIM;c.lineWidth=(w||1.6);c.lineCap='round';c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
  const icicles=(x0,x1,y,n,l,seed)=>{const q=rn(seed);for(let i=0;i<n;i++){const xx=x0+(x1-x0)*(i+.5)/n+(q()-.5)*3,ll=l*(.35+q()*.9);c.fillStyle=i%3?'#9fc0d6':'#c6e0ef';c.beginPath();c.moveTo(xx-2.2,y);c.lineTo(xx+2.2,y);c.lineTo(xx+(q()-.5),y+ll);c.closePath();c.fill()}};
  const shard=(x0,y0,a,l,w)=>{c.save();c.translate(x0,y0);c.rotate(a);P([[-w,0],[w,0],[w*.25,-l]],'#7fa3bd',false);P([[0,0],[w,0],[w*.25,-l]],'#cfe6f3',false);c.strokeStyle='rgba(240,250,255,.7)';c.lineWidth=1;c.beginPath();c.moveTo(w,0);c.lineTo(w*.25,-l);c.stroke();c.restore()};
  /* rocher et glace au pied */
  P([[-70,14],[-52,-6],[-20,-10],[24,-8],[58,-4],[76,14]],'#2a3a4a');P([[0,-9],[24,-8],[58,-4],[76,14],[10,14]],'#3f5468',false);
  /* la glace a pris le pied : blocs et lames qui montent contre le fût */
  for(const [x0,w,h,a] of [[-46,22,52,-.18],[-30,16,84,-.08],[38,18,64,.14],[24,12,40,.05],[54,14,30,.3]]){c.save();c.translate(x0,4);c.rotate(a);
    P([[-w/2,0],[w/2,0],[w*.3,-h],[-w*.15,-h*.86]],'#7c9fb9');P([[0,0],[w/2,0],[w*.3,-h],[w*.05,-h*.9]],'#bcdaeb',false);c.strokeStyle='rgba(240,250,255,.75)';c.lineWidth=1.2;c.beginPath();c.moveTo(w/2,0);c.lineTo(w*.3,-h);c.stroke();c.restore()}
  /* fût bas : trois faces (ombre à gauche, face, flanc de lune à droite) */
  const body=P([[-33,0],[-27,-152],[27,-152],[33,0]],'#3e5267');P([[8,0],[10,-152],[27,-152],[33,0]],'#6a849b',false);P([[-33,0],[-27,-152],[-14,-152],[-17,0]],'#2a394a',false);
  c.save();c.clip(body);for(let y=-8,k=0;y>-152;y-=11,k++){c.fillStyle='rgba(14,22,32,.35)';c.fillRect(-34,y,68,1.1);for(let xx=-34+(k%2)*7;xx<34;xx+=14+r()*6)c.fillRect(xx,y,1,11)}
  D.brush(c,null,[-34,-152,68,152],40,'rgba(210,226,240,.12)',41,-1.5,14,2.4);c.restore();rimL([[33,0],[27,-152]]);
  /* coulées de glace sous la terrasse, meurtrières givrées */
  for(const [xx,l] of [[-20,70],[4,104],[18,58]]){c.fillStyle=ICE+'.45)';c.beginPath();c.moveTo(xx-5,-150);c.quadraticCurveTo(xx-6,-150+l*.6,xx-2,-150+l);c.quadraticCurveTo(xx+4,-150+l*.5,xx+5,-150);c.fill()}
  for(const y of [-50,-100]){c.fillStyle='#16212d';c.fillRect(-3,y-14,6,14);c.fillStyle=ICE+'.6)';c.fillRect(-3,y-3,6,3)}
  /* porte des archives au pied, là où arrive le pont : ogive, battants givrés */
  {const dp=new Path2D();dp.moveTo(-11,0);dp.lineTo(-11,-30);dp.quadraticCurveTo(-11,-42,0,-46);dp.quadraticCurveTo(11,-42,11,-30);dp.lineTo(11,0);dp.closePath();c.fillStyle='#16212d';c.fill(dp);
   c.strokeStyle='#5a7189';c.lineWidth=3;c.stroke(dp);c.fillStyle=ICE+'.35)';c.fillRect(-11,-8,22,8);c.fillStyle='#0d141b';c.fillRect(-.6,-44,1.2,44)}
  /* corniche : neige, glaçons */
  P([[-31,-150],[31,-150],[28,-160],[-28,-160]],'#4b6075');P([[8,-150],[31,-150],[28,-160],[8,-160]],'#7891a7',false);c.fillStyle=SNOW;c.fillRect(-30,-163,60,3.4);
  icicles(-30,30,-150,12,18,7);rimL([[31,-150],[28,-160]]);
  P([[-27,-160],[-27,-175],[27,-175],[27,-160]],'#3e5267',false);
  /* fût haut et chambre de la cloche : deux baies en ogive, givre dedans, la cloche prise dans la glace */
  const up=P([[-25,-175],[-21,-262],[21,-262],[25,-175]],'#435870');P([[6,-175],[7,-262],[21,-262],[25,-175]],'#6d879e',false);P([[-25,-175],[-21,-262],[-11,-262],[-13,-175]],'#2d3c4d',false);
  c.save();c.clip(up);for(let y=-184,k=0;y>-262;y-=10,k++){c.fillStyle='rgba(14,22,32,.32)';c.fillRect(-26,y,52,1)}c.restore();rimL([[25,-175],[21,-262]]);
  for(const bx of [-9,9]){const win=new Path2D();win.moveTo(bx-6,-200);win.lineTo(bx-6,-232);win.quadraticCurveTo(bx-6,-242,bx,-246);win.quadraticCurveTo(bx+6,-242,bx+6,-232);win.lineTo(bx+6,-200);win.closePath();
    c.fillStyle='#24384b';c.fill(win);c.save();c.clip(win);c.fillStyle=ICE+'.35)';c.fillRect(bx-6,-246,12,46);c.strokeStyle='rgba(226,240,250,.45)';c.lineWidth=.8;for(let i=0;i<5;i++){c.beginPath();c.moveTo(bx-6+i*3,-200);c.lineTo(bx-4+i*2.5,-240);c.stroke()}c.restore();
    c.strokeStyle='#1a2633';c.lineWidth=1.6;c.stroke(win)}
  /* la cloche, entre les baies, dans un bloc de glace */
  P([[-4,-216],[4,-216],[6,-206],[-6,-206]],'#6f8aa2',false);c.fillStyle=ICE+'.55)';c.fillRect(-7,-226,14,22);c.fillStyle='#a9c3d4';c.beginPath();c.moveTo(-3,-222);c.quadraticCurveTo(0,-227,3,-222);c.lineTo(5,-208);c.lineTo(-5,-208);c.fill();
  icicles(-24,24,-198,9,9,11);
  /* collerette et grands glaçons */
  P([[-34,-262],[34,-262],[30,-272],[-30,-272]],'#53697f');P([[8,-262],[34,-262],[30,-272],[8,-272]],'#7e97ad',false);c.fillStyle=SNOW;c.fillRect(-31,-275,62,3.4);
  icicles(-33,33,-262,14,30,13);rimL([[34,-262],[30,-272]]);
  /* flèche : face d'ombre, face de lune enneigée, couronne de glace à la pointe */
  P([[-28,-272],[0,-352],[28,-272]],'#33465a');P([[2,-272],[0,-352],[28,-272]],'#7a93a9',false);
  c.fillStyle=SNOW;c.beginPath();c.moveTo(2,-280);c.lineTo(0,-346);c.lineTo(20,-286);c.lineTo(12,-292);c.lineTo(8,-284);c.closePath();c.fill();
  for(let i=0;i<4;i++){c.strokeStyle='rgba(14,22,32,.35)';c.lineWidth=1;c.beginPath();c.moveTo(-24+i*5,-278-i*16);c.lineTo(24-i*5,-278-i*16);c.stroke()}
  rimL([[0,-352],[28,-272]]);
  shard(0,-350,0,26,3.4);shard(-3,-344,-.5,16,2.4);shard(3,-344,.5,18,2.4);shard(-1,-348,-.22,20,2.2);shard(2,-348,.25,21,2.2);
  /* cristaux qui percent la pierre */
  shard(-31,-60,-1.1,26,4);shard(-29,-110,-.9,18,3);shard(31,-84,1.05,22,3.4);shard(-23,-230,-1,16,2.6);shard(23,-188,1.1,14,2.4);shard(46,-162,1.2,12,2.2);
  /* neige au pied */
  c.fillStyle=SNOW;c.beginPath();c.ellipse(0,0,58,8,0,Math.PI,TAU);c.fill();
  /* givre qui monte (outro 3) : voile pâle clippé dans la tour, dentelles */
  if(o.rime>0){const k=o.rime,top=lp(14,-356,k);c.save();c.clip(SIL);const g=c.createLinearGradient(0,top+40,0,top);g.addColorStop(0,'rgba(222,238,248,.72)');g.addColorStop(1,'rgba(222,238,248,0)');
    c.fillStyle='rgba(222,238,248,.72)';c.fillRect(-80,top+40,160,400);c.fillStyle=g;c.fillRect(-80,top,160,40);
    const q=rn(12);c.strokeStyle='rgba(250,253,255,.7)';c.lineWidth=1;for(let i=0;i<80;i++){const y=14-q()*370;if(y<top)continue;const xx=(q()-.5)*70;c.beginPath();c.moveTo(xx,y);c.lineTo(xx+(q()-.5)*8,y-4-q()*9);c.stroke()}c.restore()}
  c.restore()}
/* le piton sous la tour : roche qui plonge dans la mer de nuages */
function pinnacle(c,x,by,s){c.save();c.translate(x,by);c.scale(s,s);
  const p=new Path2D();p.moveTo(-60,10);p.lineTo(-48,0);p.lineTo(52,0);p.lineTo(66,12);p.lineTo(80,120);p.lineTo(60,260);p.lineTo(-50,260);p.lineTo(-74,120);p.closePath();
  c.fillStyle='#2b3b4c';c.fill(p);c.save();c.clip(p);c.fillStyle='#4a6076';c.beginPath();c.moveTo(10,0);c.lineTo(52,0);c.lineTo(66,12);c.lineTo(80,120);c.lineTo(60,260);c.lineTo(20,260);c.closePath();c.fill();
  D.brush(c,null,[-80,0,160,260],60,'rgba(200,216,230,.14)',77,1.3,18,3);D.brush(c,null,[-80,0,160,260],40,'rgba(6,10,16,.3)',78,1.4,20,4);
  c.fillStyle='#b9c8d5';for(const [y,w] of [[40,40],[96,46],[150,30]]){c.beginPath();c.ellipse(22,y,w*.6,3.4,0,Math.PI,TAU);c.fill()}c.restore();
  c.strokeStyle='rgba(226,238,248,.6)';c.lineWidth=1.6;c.beginPath();c.moveTo(52,0);c.lineTo(66,12);c.lineTo(80,120);c.stroke();c.restore()}
/* le pont de la phase I (la terrasse) : tablier, rambarde, réverbères, statues ; arches et piles qui plongent dans les nuages ; vue de côté */
function bridgeIV(c,x0,x1,y,s,t){const th=12*s,r=rn(88);
  /* piles et arches */
  const span=86*s;for(let x=x0+span*.6;x<x1-10*s;x+=span){c.fillStyle='#233140';c.fillRect(x-7*s,y+th,14*s,170*s);c.fillStyle='rgba(206,222,236,.3)';c.fillRect(x+5*s,y+th,1.6*s,170*s)}
  c.fillStyle='#2e3e50';c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.lineTo(x1,y+th+10*s);for(let x=x1;x>x0;x-=span){const xa=Math.max(x0,x-span);c.lineTo(x,y+th+10*s);c.quadraticCurveTo((x+xa)/2,y+th-6*s,xa,y+th+10*s)}c.lineTo(x0,y+th);c.closePath();c.fill();
  c.fillStyle='#53697f';c.fillRect(x0,y,x1-x0,4*s);c.fillStyle='#c3d1dd';c.fillRect(x0,y-2*s,x1-x0,2.4*s);
  for(let x=x0+4;x<x1;x+=7*s){const l=(3+r()*9)*s;c.fillStyle=r()<.5?'#9fc0d6':'#c6e0ef';c.beginPath();c.moveTo(x-1.4*s,y+th);c.lineTo(x+1.4*s,y+th);c.lineTo(x,y+th+l);c.fill()}
  /* rambarde */
  c.fillStyle='#34465a';for(let x=x0+3*s;x<x1;x+=6*s)c.fillRect(x,y-11*s,2*s,10*s);c.fillStyle='#53697f';c.fillRect(x0,y-13*s,x1-x0,2.6*s);c.fillStyle='#c3d1dd';c.fillRect(x0,y-15*s,x1-x0,2*s);
  c.strokeStyle='rgba(226,238,248,.5)';c.lineWidth=1;c.beginPath();c.moveTo(x0,y-15*s);c.lineTo(x1,y-15*s);c.stroke();
  /* réverbères éteints et statues de veilleurs */
  for(let x=x0+60*s,k=0;x<x1-30*s;x+=110*s,k++){c.fillStyle='#1a232d';c.fillRect(x-1.4*s,y-60*s,2.8*s,48*s);c.fillRect(x-10*s,y-60*s,10*s,2*s);c.fillStyle='#4f7190';c.fillRect(x-12*s,y-56*s,5*s,7*s);
    const sx=x+55*s;c.fillStyle='#2f4053';c.beginPath();c.moveTo(sx-5*s,y-13*s);c.lineTo(sx+5*s,y-13*s);c.lineTo(sx+4*s,y-36*s);c.lineTo(sx,y-42*s);c.lineTo(sx-4*s,y-36*s);c.fill();c.fillStyle='#c3d1dd';c.beginPath();c.ellipse(sx,y-38*s,4*s,2*s,0,Math.PI,TAU);c.fill()}}
/* mer de nuages au pied */
function cloudSea(c,t,y){c.fillStyle='rgba(150,170,190,.55)';c.fillRect(-40,y+30,1040,400);D.mist(c,y,30,'196,212,226',.55,t*5,11);D.mist(c,y+30,30,'176,196,214',.6,-t*4,12);D.mist(c,y+64,26,'206,222,236',.5,t*3,13)}
/* la tour IV et son pont, posés dans le paysage (intro 1, intro 4, outro 3) */
function towerScene(c,t,tx,tby,ts,o,bx){pinnacle(c,tx,tby,ts);bridgeIV(c,bx==null?-40:bx,tx-28*ts,tby-1,ts,t);towerIV(c,tx,tby,ts,o)}
/* tour non découverte (forme de la tour du Hub, LB.da.fleche) : pierre GRISE comme les tours du hub, jamais un sommet noir ;
   allumée : fenêtre jaune (lum 0..1, elle faiblit) ; éteinte : fenêtre grise. */
function towerHub(c,x,by,ty,lum,o){o=o||{};const s=(by-ty)/186;
  D.fleche(c,x+1.6,by,ty,'rgba(214,222,236,.45)');
  c.save();c.translate(x,by-8*s);c.scale(s,s);const g=c.createLinearGradient(0,-178,0,8);g.addColorStop(0,'#6c7287');g.addColorStop(.5,'#565c70');g.addColorStop(1,'#3c4150');c.restore();
  D.fleche(c,x,by,ty,g,lum>0?'rgba(255,214,130,'+(.35+.6*lum)+')':'#6e7486');
  c.save();c.translate(x,by-8*s);c.scale(s,s);
  c.fillStyle='rgba(20,22,32,.28)';c.fillRect(-27,-180,25,190);                              /* versant à l'ombre */
  c.fillStyle='rgba(24,26,36,.18)';for(let y=-6;y>-128;y-=10.5)c.fillRect(-26,y,52,1);           /* assises */
  c.fillStyle='rgba(226,232,244,.5)';c.fillRect(-22,-92.6,44,1.1);c.fillRect(-20,-128.4,40,1);
  c.fillStyle=o.snow||'#a9a6a8';[[-22,-93,44,2.4],[-20,-128.6,40,2.2],[-27,-5,54,3]].forEach(([a,b,w,h])=>{c.beginPath();c.ellipse(a+w/2,b,w/2,h,0,Math.PI,TAU);c.fill()});
  c.restore()}
const twWin=(x,by,ty)=>{const s=(by-ty)/186;return[x,by-8*s-108*s,s]};
/* rocher sous la tour : masse sombre qui se perd dans la neige */
function spur(c,x,by,w){const p=new Path2D();p.moveTo(x-w,by+26);p.quadraticCurveTo(x-w*.6,by-4,x-w*.2,by-2);p.lineTo(x+w*.3,by-4);p.quadraticCurveTo(x+w*.7,by+2,x+w*1.1,by+26);p.closePath();
  c.fillStyle='#273544';c.fill(p);D.brush(c,p,[x-w,by-10,w*2.2,40],20,'rgba(190,206,220,.18)',7,-.2,14,2.4);c.fillStyle='#b4c4d1';c.beginPath();c.ellipse(x+w*.1,by-2,w*.55,4,0,Math.PI,TAU);c.fill()}
/* borne de la route ensevelie : piquet, chapeau de neige, congère au pied */
function borne(c,x,y,s){c.fillStyle='#1c2733';c.fillRect(x-3*s,y-30*s,6*s,30*s);c.fillStyle='rgba(206,222,236,.4)';c.fillRect(x+1.6*s,y-30*s,1.2*s,30*s);
  c.fillStyle='#c3d1dd';c.beginPath();c.ellipse(x,y-30*s,5*s,2.4*s,0,Math.PI,TAU);c.fill();c.fillStyle='#b2c2cf';c.beginPath();c.ellipse(x+2*s,y,16*s,5*s,0,Math.PI,TAU);c.fill()}
const exterior=(c,t)=>{c.drawImage(P1.L.sky,0,0,W,H);P1.moonClouds(c,t);c.globalAlpha=.75;c.drawImage(P1.L.far,-60,0,1300,H);c.globalAlpha=1};
const pal=(c,a,rgb)=>{if(a>0){c.fillStyle='rgba('+(rgb||'6,10,16')+','+a+')';c.fillRect(0,0,W,H)}};

/* ---------- intro 1 : la tour IV de loin, sans lueur ; la route ensevelie ---------- */
function i1(p,t,lt,c){const A=CT4.i1,[tx,tby,ts]=A.tw;c.save();D.cam(c,lp(A.z[0],A.z[1],ez(p)),lp(A.fx[0],A.fx[1],p),lp(A.fy[0],A.fy[1],p));
  exterior(c,t);c.globalAlpha=.6;c.drawImage(P1.L.far,-200,60,1300,H);c.globalAlpha=1;D.mist(c,300,26,'176,196,214',.22,t*6,4);
  towerScene(c,t,tx,tby,ts);cloudSea(c,t,tby+70);
  /* la falaise d'où part le pont, la route ensevelie dessus */
  const cl0=new Path2D();cl0.moveTo(-40,tby+4);cl0.lineTo(150,tby+6);cl0.quadraticCurveTo(190,tby+40,176,tby+90);cl0.lineTo(230,560);cl0.lineTo(-40,560);cl0.closePath();
  c.fillStyle='#8ea2b4';c.fill(cl0);D.brush(c,cl0,[-40,tby,280,300],50,'rgba(70,90,110,.16)',33,0,40,5);c.strokeStyle='rgba(236,244,250,.55)';c.lineWidth=1.6;c.stroke(cl0);
  for(let i=0;i<4;i++){const u=i/3;borne(c,lp(30,150,u),lp(520,tby+10,Math.pow(u,.7)),lp(1.5,.6,u))}
  c.restore();snowfall(c,t,90,.8,5);D.vign(c,.55)}

/* ---------- intro 2 : les archives, les novices copient le registre ---------- */
function desk(c,x,y,s,w){c.fillStyle='#141d27';c.fillRect(x-2*s,y-50*s,4*s,50*s);c.fillRect(x-14*s,y-3*s,28*s,3*s);
  const top=new Path2D();top.moveTo(x-26*s,y-50*s);top.lineTo(x+22*s,y-62*s);top.lineTo(x+24*s,y-56*s);top.lineTo(x-24*s,y-44*s);top.closePath();c.fillStyle='#2c3a48';c.fill(top);
  c.strokeStyle='rgba(204,224,236,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(x-26*s,y-50*s);c.lineTo(x+22*s,y-62*s);c.stroke();
  c.fillStyle='#9db1bf';c.beginPath();c.moveTo(x-20*s,y-51*s);c.lineTo(x+16*s,y-60*s);c.lineTo(x+17*s,y-56*s);c.lineTo(x-19*s,y-47*s);c.fill();
  c.strokeStyle='rgba(60,76,92,'+(w==null?.5:w)+')';c.lineWidth=.8;c.beginPath();for(let i=0;i<3;i++){c.moveTo(x-17*s,y-50*s+i*1.3*s);c.lineTo(x+(4+i*3)*s,y-55.6*s+i*1.3*s)}c.stroke()}
function registre(c,x,y,t){/* le registre d'origine : grand livre enchaîné à son lutrin de pierre, givré */
  c.fillStyle='rgba(3,6,10,.4)';c.beginPath();c.ellipse(x,y+2,40,6,0,0,TAU);c.fill();
  D.poly(c,[[x-12,y],[x+12,y],[x+8,y-70],[x-8,y-70]],'#23303d');D.poly(c,[[x+2,y],[x+12,y],[x+8,y-70],[x+2,y-70]],'#3a4c5d');D.poly(c,[[x-22,y],[x+22,y],[x+18,y-8],[x-18,y-8]],'#1c2732');
  D.poly(c,[[x-46,y-70],[x+46,y-86],[x+50,y-78],[x-42,y-62]],'#1a2430');
  D.poly(c,[[x-42,y-72],[x,y-80],[x+2,y-74],[x-40,y-66]],'#b3c3cf');D.poly(c,[[x,y-80],[x+42,y-88],[x+44,y-82],[x+2,y-74]],'#a2b5c3');
  c.strokeStyle='rgba(20,28,38,.7)';c.lineWidth=.9;c.beginPath();for(let i=0;i<4;i++){c.moveTo(x-36,y-71+i*1.6);c.lineTo(x-6,y-77.4+i*1.6);c.moveTo(x+6,y-80.6+i*1.6);c.lineTo(x+36,y-86.4+i*1.6)}c.stroke();
  c.strokeStyle='rgba(204,224,236,.55)';c.lineWidth=1.2;c.beginPath();c.moveTo(x-46,y-70);c.lineTo(x+46,y-86);c.stroke();
  c.strokeStyle='#2a3846';c.lineWidth=2;c.setLineDash([4,2.5]);c.beginPath();c.moveTo(x+40,y-80);c.quadraticCurveTo(x+30,y-30,x+10,y-12);c.stroke();c.setLineDash([]);
  for(let i=0;i<5;i++){c.fillStyle='#7d9cb3';c.beginPath();c.moveTo(x-40+i*18,y-64-i*3.4);c.lineTo(x-37+i*18,y-64-i*3.4);c.lineTo(x-38.5+i*18,y-58-i*3.4+(i%2)*3);c.fill()}}
function i2(p,t,lt,c){const A=CT4.i2;c.save();D.cam(c,A.z,lp(A.fx[0],A.fx[1],ez(p)),A.fy);
  P3.roomBack(c,t);pal(c,.18);c.save();c.translate(330,440);c.scale(1.5,1.5);registre(c,0,0,t);c.restore();
  [[520,428,0,.92],[650,432,1,.98],[790,436,2,1.04]].forEach(([x,y,v,s],i)=>{const cy=((t+i*.7)%A.cyc)/A.cyc,wr=Math.sin(cy*TAU)*4,lift=cy>.86?Math.sin((cy-.86)/.14*Math.PI)*6:0;
    P1.drawBro(c,x,y,{v,s,dy:0},{pose:{hn:[-52+wr,-58-lift],hf:[-13,-64],palm:'down'},w:.2,bob:0},t);
    desk(c,x-66*s,y+8,s*1.3,.35+.2*i)});
  P3.roomFront(c,t);c.restore();D.vign(c,.55)}

/* ---------- intro 3 : la même page, recopiée chaque jour ; lanterne de glace ; l'encre pâlit ---------- */
function inkLines(c,x,y,w,n,col,seed,until){const r=rn(seed);c.strokeStyle=col;c.lineCap='round';for(let i=0;i<n;i++){let xx=x;const yy=y+i*11;const lim=until==null?1:cl(until*n-i);if(lim<=0)break;
  while(xx<x+w*lim){const l=6+r()*20;c.lineWidth=1.6;c.beginPath();c.moveTo(xx,yy+(r()-.5));c.lineTo(Math.min(xx+l,x+w*lim),yy+(r()-.5));c.stroke();xx+=l+4+r()*5}}}
function sheetAt(c,x,y,a,w,h,ink,seed,until){c.save();c.translate(x,y);c.transform(1,0,-.3,.68,0,0);c.rotate(a);c.fillStyle='rgba(3,6,10,.4)';c.fillRect(-w/2+5,-h/2+7,w,h);
  c.fillStyle='#b3c4cf';c.fillRect(-w/2,-h/2,w,h);c.fillStyle='rgba(226,238,248,.5)';c.fillRect(-w/2,-h/2,w,2);c.fillStyle='rgba(70,90,110,.2)';c.fillRect(w/2-12,-h/2,12,h);
  inkLines(c,-w/2+18,-h/2+22,w-40,Math.floor((h-32)/11),ink,seed,until);c.restore()}
function iceLantern(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='#141c25';c.beginPath();c.moveTo(-22,-74);c.lineTo(0,-92);c.lineTo(22,-74);c.fill();c.fillRect(-24,-76,48,6);c.fillRect(-24,0,48,7);
  D.poly(c,[[-20,-70],[20,-70],[18,0],[-18,0]],'#5d7d97');D.poly(c,[[-20,-70],[-2,-70],[-2,0],[-18,0]],'#47647e');
  /* la flamme prise dans la glace : pâle, figée, sans lumière */
  c.fillStyle='rgba(214,234,246,.55)';c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(-9,-28,0,-50);c.quadraticCurveTo(9,-28,0,-14);c.fill();
  c.strokeStyle='rgba(236,246,252,.5)';c.lineWidth=1;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-16+i*8,-66+(i%2)*10);c.lineTo(-10+i*7,-40+(i%3)*12);c.stroke()}
  c.fillStyle='#141c25';c.fillRect(-2,-70,4,70);c.fillRect(-21,-38,42,3);
  for(let i=0;i<5;i++){c.fillStyle='#9fc0d6';c.beginPath();c.moveTo(-20+i*10,7);c.lineTo(-16+i*10,7);c.lineTo(-18+i*10,15+(i%2)*6);c.fill()}
  c.strokeStyle='rgba(226,238,248,.6)';c.lineWidth=1.2;c.beginPath();c.moveTo(20,-70);c.lineTo(18,0);c.stroke();c.restore()}
function i3(p,t,lt,c){const A=CT4.i3,z=lp(A.z[0],A.z[1],ez(p));
  c.save();D.cam(c,2.3,330,300);P3.roomBack(c,t);c.restore();pal(c,.6);
  c.save();D.cam(c,z,500,300);
  /* le pupitre, de près, en plongée */
  D.poly(c,[[-60,250],[1020,206],[1020,600],[-60,600]],'#1b2530');D.brush(c,null,[-60,206,1080,400],60,'rgba(8,12,18,.35)',91,-.04,60,4);
  D.poly(c,[[-60,250],[1020,206],[1020,214],[-60,258]],'#2c3a48');c.strokeStyle='rgba(204,224,236,.3)';c.lineWidth=1.4;c.beginPath();c.moveTo(-60,250);c.lineTo(1020,206);c.stroke();
  /* les copies des jours d'avant : la même page, l'encre plus pâle à chaque feuille (la plus ancienne en dessous) */
  const ink=['#0c131b','#1f2a36','#34414f','#4a5867','#617080'];
  for(let k=0;k<5;k++)sheetAt(c,190+k*26,372-k*9,-.12+k*.05,250,330,ink[k],40,null);
  /* la page du jour : la ligne s'écrit, plus pâle encore */
  const u=sg(lt,A.line[0],A.line[1]),PX=610,PY=360,PA=.04;
  c.save();c.translate(PX,PY);c.transform(1,0,-.3,.68,0,0);c.rotate(PA);c.fillStyle='rgba(3,6,10,.4)';c.fillRect(-120,-158,250,330);c.fillStyle='#b3c4cf';c.fillRect(-125,-165,250,330);c.fillStyle='rgba(226,238,248,.5)';c.fillRect(-125,-165,250,2);
  inkLines(c,-107,-143,210,9,'#7d8c9a',40,null);inkLines(c,-107,-143+9*11,210,5,'#8c9aa7',44,u);
  /* pointe de la plume : au bout de la ligne en cours */
  const n=Math.min(4,Math.floor(u*5)),f=u>=1?1:u*5-n;const lx=-107+210*f,ly=-143+(9+n)*11;const m=c.getTransform();c.restore();
  const pt=new DOMPoint(lx,ly).matrixTransform(m),k=c.getTransform().inverse(),q=pt.matrixTransform(k),hx=q.x,hy=q.y+Math.sin(t*14)*.6*(u>0&&u<1?1:0);
  /* la plume (pâle, celle des novices) */
  c.strokeStyle='#d9e4ec';c.lineWidth=2;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+70,hy-150);c.stroke();
  c.fillStyle='rgba(206,220,232,.92)';c.beginPath();c.moveTo(hx+24,hy-52);c.quadraticCurveTo(hx+56,hy-110,hx+74,hy-160);c.quadraticCurveTo(hx+82,hy-110,hx+44,hy-48);c.closePath();c.fill();
  c.fillStyle='rgba(150,170,188,.9)';c.beginPath();c.moveTo(hx+24,hy-52);c.quadraticCurveTo(hx+44,hy-100,hx+70,hy-150);c.lineTo(hx+36,hy-60);c.fill();
  c.fillStyle='#0c131b';c.beginPath();c.arc(hx,hy,1.6,0,TAU);c.fill();
  /* la main gantée de givre, dans la manche de la robe */
  c.fillStyle='#9fb3c3';c.beginPath();c.ellipse(hx+20,hy-26,15,10,-.9,0,TAU);c.fill();c.fillStyle='#c3d3de';c.beginPath();c.ellipse(hx+14,hy-30,7,5,-.9,0,TAU);c.fill();
  D.poly(c,[[hx+22,hy-40],[hx+36,hy-12],[hx+150,hy+96],[hx+214,hy+30],[hx+70,hy-58]],'#2e3e50');D.poly(c,[[hx+22,hy-40],[hx+70,hy-58],[hx+214,hy+30],[hx+190,hy+38],[hx+64,hy-44]],'#41556a');
  c.strokeStyle='rgba(206,222,236,.5)';c.lineWidth=1.6;c.beginPath();c.moveTo(hx+22,hy-40);c.lineTo(hx+70,hy-58);c.lineTo(hx+214,hy+30);c.stroke();
  for(let i=0;i<4;i++){c.fillStyle='#7d9cb3';c.beginPath();c.moveTo(hx+40+i*12,hy-38+i*12);c.lineTo(hx+44+i*12,hy-38+i*12);c.lineTo(hx+42+i*12,hy-30+i*12+(i%2)*4);c.fill()}
  iceLantern(c,870,262,1.9,t);c.restore();
  snowfall(c,t,24,.35,8,.5);D.vign(c,.6)}

/* ---------- intro 4 : le bout des glaces ; ses pas sont les premiers ---------- */
function i4(p,t,lt,c){const A=CT4.i4,[tx,tby,tty]=A.tw,u=sg(lt,A.walk[0],A.walk[1]),x=lp(A.from,A.to,u);
  exterior(c,t);D.mist(c,312,26,'176,196,214',.24,t*6,2);
  towerScene(c,t,tx,tby,tty,null,640);cloudSea(c,t,tby+24);field(c,[[352,8,41,'#62788c','rgba(206,222,236,.3)']]);
  field(c,[[380,10,42,'#7a8fa3','rgba(214,228,240,.35)']]);
  if(window.C4_FIN!==false)finFar(c,lt,t);   /* aileron validé le 21 déc. (docs/decisions/2026-12-21-c4-menu.md) */
  /* sol : la glace à gauche (facettes, fissures), la neige vierge ensuite */
  D.poly(c,[[-40,410],[1000,404],[1000,560],[-40,560]],'#b9c8d5');
  const ice=new Path2D();ice.moveTo(-40,408);ice.lineTo(A.ice-30,410);ice.quadraticCurveTo(A.ice+20,440,A.ice-10,480);ice.quadraticCurveTo(A.ice+60,520,A.ice+20,560);ice.lineTo(-40,560);ice.closePath();
  c.fillStyle='#6f8aa2';c.fill(ice);c.save();c.clip(ice);const r=rn(21);for(let i=0;i<9;i++){c.fillStyle=i%2?'rgba(150,180,204,.35)':'rgba(40,60,80,.25)';c.beginPath();const x0=r()*A.ice,y0=410+r()*150;c.moveTo(x0,y0);c.lineTo(x0+30+r()*50,y0+r()*10);c.lineTo(x0+10+r()*40,y0+20+r()*30);c.fill()}
  c.strokeStyle='rgba(226,238,248,.55)';c.lineWidth=1.1;for(let i=0;i<7;i++){c.beginPath();let xx=r()*A.ice,yy=410+r()*150;c.moveTo(xx,yy);for(let k=0;k<4;k++){xx+=12+r()*24;yy+=(r()-.5)*16;c.lineTo(xx,yy)}c.stroke()}c.restore();
  c.strokeStyle='rgba(236,244,250,.6)';c.lineWidth=1.6;c.stroke(ice);
  D.brush(c,null,[A.ice,410,760,150],60,'rgba(110,130,150,.12)',23,0,40,5);
  /* les pas : seulement là où il est passé, et seulement sur la neige */
  for(let fx=A.ice+16,k=0;fx<x-18;fx+=A.step,k++){const fy=A.y+(k%2?3:-2);c.fillStyle='rgba(70,92,114,.5)';c.beginPath();c.ellipse(fx,fy,6.5,2.4,0,0,TAU);c.fill();c.fillStyle='rgba(236,244,250,.6)';c.fillRect(fx-5,fy-2.6,10,1)}
  c.fillStyle='rgba(6,12,20,.35)';c.beginPath();c.ellipse(x,A.y+1,26*A.s,4,0,0,TAU);c.fill();
  c.save();c.translate(x,A.y);c.scale(A.s,A.s);try{LB.drawWatcher(c,0,0,u>0&&u<1?'walk':'idle',t,{id:3})}catch(e){console.error(e)}c.restore();
  D.mist(c,470,18,'214,228,240',.14,t*10,7);snowfall(c,t,80,.8,9);D.vign(c,.55)}

/* l'aileron du Grand Blanc, au loin : la plume de la planche P3 (vane), petite et sombre, qui fend la neige sans un regard pour le Veilleur.
   Sort de la neige, glisse vers la gauche en laissant un sillon qui se referme, s'enfonce. Aucune lueur, aucun œil. */
function finFar(c,lt,t){const F=CT4.i4fin,[a,b,d,e]=F.t;if(lt<a||lt>e)return;
  const u=sg(lt,a,e),x=lp(F.x[0],F.x[1],u),up=sg(lt,a,b)*(1-sg(lt,d,e)),L=104*F.s,Hh=122*F.s;
  /* sillon : la neige ouverte derrière l'aileron, qui se referme */
  const x0=Math.min(F.x[0],x+F.sillon);if(x0>x){const g=c.createLinearGradient(x,0,x0,0);g.addColorStop(0,'rgba(52,70,90,'+(.5*up+.2)+')');g.addColorStop(1,'rgba(52,70,90,0)');
    c.fillStyle=g;c.beginPath();c.ellipse((x+x0)/2,F.y+1,(x0-x)/2,1.6,0,0,TAU);c.fill();c.fillStyle='rgba(226,238,248,.45)';c.fillRect(x+4,F.y-1.4,(x0-x)*.6,1)}
  c.save();c.beginPath();c.rect(x-40,F.y-Hh-20,90,Hh+20+2);c.clip();
  c.translate(x-L*.3,F.y+(1-up)*Hh*1.05);P3.vane(c,L,Hh,{deep:6*F.s*5,eye:0});c.restore();
  /* neige soulevée au pied de l'aileron */
  const r=rn(31);for(let i=0;i<9;i++){const k=((t*1.6+r())%1),px=x+L*.2+k*18+r()*6,py=F.y-2-Math.sin(k*Math.PI)*(4+r()*5);flake(c,px,py,.7+r()*.6,'rgba(226,238,248,'+(.6*up*(1-k))+')')}}

/* ---------- intro 5 : la terrasse ; le Veilleur entre à sa place de combat ; titre ---------- */
function i5(p,t,lt,c){const E=CT4.i5;P1.decor(c,t,0);
  const act={};P1.BROS.forEach((b,i)=>{const pair=i%2===0,ph=t*1.6+i*.9+(pair?0:Math.PI),g=Math.max(0,Math.sin(ph));
    act[i]={pose:{hn:[P1.POSE.rest.hn[0]-10*g,P1.POSE.rest.hn[1]-14*g],hf:P1.POSE.rest.hf,palm:g>.3?'up':'hold'},face:pair?-1:1,bob:g*1.2}});
  P1.drawBros(c,t,0,act);
  const u=cl(lt/E.walk);P1.hero(c,t,lp(E.from,P1.VX,ez(u)),u<1?'walk':'idle');
  P1.mist(c,t,0,1);P1.snow(c,t,0);c.drawImage(P1.L.vig,0,0,W,H);
  LB.title(c,lt,E.titre,{col:LB.CH_COL[4],sub:_('Chapter IV · Frostbound','Chapitre IV · Frostbound')})}

/* ---------- outro 1 : la lanterne du Scribe reste éteinte ---------- */
function o1(p,t,lt,c){const O=CT4.o1,go=sg(lt,O.va[0],O.va[1]),back=sg(lt,O.part[0],O.part[1]),x=lp(P3.VX,O.x,go)-lp(0,O.x-P3.VX+90,back),walk=(lt>O.va[0]&&lt<O.va[1])||lt>O.part[0];
  c.save();D.cam(c,O.z,O.fx,O.fy);P3.roomBack(c,t);P3.pupitre(c,1);
  P3.scribe(c,t,{slump:.45,quill:false,warm:1,vein:0,face:1,hand:[604,326]});P3.breath(c,t,true);
  c.fillStyle='rgba(0,0,0,.38)';c.beginPath();c.ellipse(x,P3.HY+1,30,5,0,0,TAU);c.fill();
  c.save();if(lt>O.part[0]-.2){c.translate(x,0);c.scale(-1,1);c.translate(-x,0)}try{LB.drawWatcher(c,x,P3.HY,walk?'walk':'idle',t,{id:4,lamp:1,glow:.6})}catch(e){console.error(e)}c.restore();
  P3.roomFront(c,t);c.restore();D.vign(c,.55)}

/* ---------- outro 2 et 3 : la page ; une ligne a survécu ; le givre couvre la page ---------- */
const LINE=()=>_(['"...seven Sealed beneath seven towers.','They also call themselves the Bound."'],['« …sept Scellés sous sept tours.','Ils se disent aussi les Liés. »']);
function frost(c,k,seed){/* fougères de givre qui gagnent depuis les bords (k : 0..1) */
  if(k<=0)return;const r=rn(seed);c.save();c.lineCap='round';
  for(let i=0;i<90;i++){const side=i%4,a=r();let x=side===0?a*W:side===1?W:side===2?a*W:0,y=side===0?0:side===1?a*H:side===2?H:a*H;
    let ang=Math.atan2(270-y,480-x)+(r()-.5)*1.6;const L=(60+r()*200)*k,n=9;let px=x,py=y;c.strokeStyle='rgba(236,246,252,'+(.35+r()*.35)+')';
    for(let s=0;s<n;s++){ang+=(r()-.5)*.35;const nx=px+Math.cos(ang)*L/n,ny=py+Math.sin(ang)*L/n;c.lineWidth=1.3*(1-s/n)+.4;c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();
      const bl=L/n*1.1*(1-s/n*.6);c.lineWidth=.7;for(const sd of [-1,1]){const b=ang+sd*1.05;c.beginPath();c.moveTo(nx,ny);c.lineTo(nx+Math.cos(b)*bl,ny+Math.sin(b)*bl);c.stroke()}px=nx;py=ny}}
  c.restore();const g=c.createRadialGradient(480,280,lp(520,0,k),480,280,lp(640,260,k));g.addColorStop(0,'rgba(214,232,244,0)');g.addColorStop(1,'rgba(214,232,244,'+(.78*k)+')');c.fillStyle=g;c.fillRect(0,0,W,H)}
function page(c,t,lt,gel,line){
  D.poly(c,[[0,0],[W,0],[W,H],[0,H]],'#10171f');
  c.save();c.translate(480,280);c.rotate(-.03);
  c.fillStyle='rgba(3,6,10,.5)';c.fillRect(-372,-236,760,486);c.fillStyle='#a9bbc8';c.fillRect(-380,-244,760,486);
  c.fillStyle='rgba(70,90,110,.22)';c.fillRect(-380,-244,26,486);c.fillStyle='rgba(226,238,248,.45)';c.fillRect(-380,-244,760,2);
  D.brush(c,null,[-380,-244,760,486],60,'rgba(120,140,160,.12)',61,0,60,6);
  /* les lignes mangées par le gel : grises, interrompues */
  const r=rn(62);for(let i=0;i<14;i++){const y=-196+i*30;if(i===6||i===7)continue;let x=-320;while(x<320){const l=10+r()*40;c.strokeStyle='rgba(60,76,92,'+(.12+r()*.22)+')';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(Math.min(x+l,320),y);c.stroke();x+=l+10+r()*30}}
  /* la ligne lisible */
  if(line>0){c.globalAlpha=line;c.fillStyle='#141c26';c.font='italic 500 30px "Alegreya Sans",Georgia,serif';c.textAlign='left';const L=LINE();c.fillText(L[0],-320,-14);c.fillText(L[1],-320,20);c.globalAlpha=1}
  c.restore();frost(c,gel,71+0*t)}
function o2(p,t,lt,c){const O=CT4.o2;c.save();D.cam(c,lp(O.z[0],O.z[1],ez(p)),480,280);page(c,t,lt,lp(O.gel[0],O.gel[1],ez(p)),1);c.restore();snowfall(c,t,18,.3,4,.4);D.vign(c,.6)}
function o3(p,t,lt,c){const O=CT4.o3,A=CT4.i1,[tx,tby,ts]=A.tw;c.save();D.cam(c,lp(A.z[1],1,ez(p)),A.fx[1],A.fy[1]);
  exterior(c,t);c.globalAlpha=.6;c.drawImage(P1.L.far,-200,60,1300,H);c.globalAlpha=1;D.mist(c,300,26,'176,196,214',.22,t*6,4);
  towerScene(c,t,tx,tby,ts,{rime:sg(lt,O.monte[0],O.monte[1])});cloudSea(c,t,tby+70);
  const cl0=new Path2D();cl0.moveTo(-40,tby+4);cl0.lineTo(150,tby+6);cl0.quadraticCurveTo(190,tby+40,176,tby+90);cl0.lineTo(230,560);cl0.lineTo(-40,560);cl0.closePath();
  c.fillStyle='#9cb0c1';c.fill(cl0);c.strokeStyle='rgba(236,244,250,.55)';c.lineWidth=1.6;c.stroke(cl0);
  c.restore();snowfall(c,t,110,.85,6,1.2);D.vign(c,.55)}

/* ---------- outro 4 : la tour V ; la cendre se mêle à la neige ; ses Veilleurs l'ont quittée ---------- */
function ash(c,t,n,seed){const r=rn(seed);for(let i=0;i<n;i++){const s=.6+r()*1.2,x0=r()*W,y=(r()*H+t*(8+r()*14)*s)%(H+10)-5,x=((x0+Math.sin(t*.9+i)*18*s+t*10)%W+W)%W,a=t*(1+r()*2)+i;
  c.save();c.translate(x,y);c.rotate(a);c.fillStyle=r()<.5?'rgba(40,36,36,.8)':'rgba(170,160,152,.75)';c.beginPath();c.moveTo(-2.6*s,-1*s);c.lineTo(2.2*s,-1.6*s);c.lineTo(2.8*s,1*s);c.lineTo(-1.8*s,1.4*s);c.fill();c.restore()}}
function o4(p,t,lt,c){const O=CT4.o4,[tx,tby,tty]=O.tw,[wx,wy,s]=twWin(tx,tby,tty);
  c.save();D.cam(c,lp(1,1.06,ez(p)),lp(480,520,p),270);
  {const g=c.createLinearGradient(0,0,0,380);g.addColorStop(0,'#0b0a0b');g.addColorStop(.55,'#231e1e');g.addColorStop(1,'#4d423d');c.fillStyle=g;c.fillRect(0,0,W,H);D.stars(c,t,40,160,17,.35)}
  const hz=c.createLinearGradient(0,220,0,380);hz.addColorStop(0,'rgba(120,96,84,0)');hz.addColorStop(1,'rgba(120,96,84,.28)');c.fillStyle=hz;c.fillRect(0,220,W,160);
  c.globalAlpha=.5;c.drawImage(P1.L.far,-140,0,1300,H);c.globalAlpha=1;pal(c,.3,'46,38,34');
  D.mist(c,330,26,'150,136,128',.22,t*5,3);
  field(c,[[356,10,51,'#4b4f56','rgba(200,190,184,.25)']]);
  /* la lueur derrière la tour, petite, qui vacille et faiblit */
  const fl=cl(.6+.3*Math.sin(t*O.flick[0])*Math.sin(t*O.flick[1]+1)-.25*sg(lt,2,7));
  spur(c,tx,tby,64);towerHub(c,tx,tby,tty,fl);D.glow(c,wx,wy,10*s+8,'255,210,130',.35*fl);
  field(c,[[396,14,52,'#6a6a6f','rgba(210,200,194,.3)'],[446,18,53,'#85827f','rgba(222,214,208,.35)'],[504,14,54,'#9c9893','rgba(232,226,220,.4)']]);
  /* traînées de cendre sur la neige, et des pas qui partent de la tour, presque recouverts */
  D.brush(c,null,[-20,420,1000,140],90,'rgba(58,52,50,.22)',55,0,60,6);
  for(let k=0;k<11;k++){const u=k/10,x=lp(tx-24,300,u)+(k%2?5:-5)*lp(.4,1.4,u),y=lp(tby+30,522,Math.pow(u,1.4)),sc=lp(.45,1.5,u);c.fillStyle='rgba(60,56,58,'+(.18+.18*(1-u))+')';c.beginPath();c.ellipse(x,y,6*sc,2.2*sc,0,0,TAU);c.fill()}
  c.restore();snowfall(c,t,70,.7,12);ash(c,t,60,13);D.vign(c,.58)}

/* ---------- outro 5 : à suivre (LB.nextCard, même format qu'aux Chapitres I à III) ; emblème deviné : une braise sous la cendre ---------- */
function braise(c,lt,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#060404');g.addColorStop(.6,'#120c0a');g.addColorStop(1,'#21170f');c.fillStyle=g;c.fillRect(0,0,W,H);
  const k=ez(lt/CT4.o5.montee);c.save();c.globalAlpha=k;
  const heap=new Path2D();heap.moveTo(270,440);heap.quadraticCurveTo(380,322,480,316);heap.quadraticCurveTo(590,318,700,440);heap.closePath();
  c.fillStyle='#2b2624';c.fill(heap);D.brush(c,heap,[270,310,430,130],70,'rgba(150,138,130,.16)',81,-.1,18,3);
  c.strokeStyle='rgba(206,190,178,.35)';c.lineWidth=1.4;c.beginPath();c.moveTo(330,370);c.quadraticCurveTo(400,324,480,316);c.stroke();
  /* la braise : une fente sous la cendre qui respire, sans grand halo */
  const br=.6+.4*Math.sin(t*1.4)*Math.sin(t*.53+2);D.glow(c,486,392,46,'230,140,90',.32*br);
  c.strokeStyle='rgba(240,150,96,'+(.55+.4*br)+')';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(452,398);c.quadraticCurveTo(476,388,494,394);c.quadraticCurveTo(508,398,520,392);c.stroke();
  c.strokeStyle='rgba(255,214,170,'+(.5*br)+')';c.lineWidth=1;c.beginPath();c.moveTo(470,394);c.lineTo(490,391);c.stroke();
  /* un fil de fumée */
  c.strokeStyle='rgba(150,140,134,.18)';c.lineWidth=3;c.beginPath();c.moveTo(486,388);for(let i=1;i<=10;i++)c.lineTo(486+Math.sin(t*.8+i*.7)*(4+i*2),388-i*16);c.stroke();
  c.restore();
  /* cendres qui montent */
  const r=rn(121);for(let i=0;i<40;i++){const x=r()*W,u=(r()+t*(.03+r()*.05))%1,y=560-u*580,a=.5*Math.sin(u*Math.PI);c.save();c.translate(x+Math.sin(t+i)*10,y);c.rotate(t+i);c.fillStyle='rgba(170,158,150,'+a+')';c.fillRect(-1.5,-.7,3,1.4);c.restore()}
  D.mist(c,470,20,'80,68,62',.3,t*6,4);D.vign(c,.55)}
function o5(p,t,lt,c){LB.nextCard(c,lt,{n:5,name:'Ashen Vigil',col:CH5,decor:c=>braise(c,lt,t)})}

/* ---------- légendes (docs/textes/ch4.md, mot pour mot) ---------- */
const CAP4={
  intro:[["In this tower, the order once kept its records. Snow buried the road. Then the order's letters stopped coming.","Dans cette tour, l'ordre gardait autrefois ses archives. La neige a recouvert la route. Puis les lettres de l'ordre ont cessé d'arriver."],
    ["A few brothers, still novices, stayed behind. They watch over a ledger whose origin they have forgotten.","Quelques frères, encore novices, y sont restés. Ils veillent sur un registre dont ils ont oublié l'origine."],
    ["Every day, they copy the same page. Their lanterns have turned to ice, and their ink grows a little paler.","Chaque jour, ils en recopient la même page. Leurs lanternes se sont changées en glace, et leur encre pâlit un peu plus."],
    ["The Watcher followed the tower's last glimmer to the edge of the ice. His are the first footsteps in the snow.","Le Veilleur a suivi la dernière lueur de la tour jusqu'au bout des glaces. Ses pas sont les premiers dans la neige."],
    ['','']],
  outro:[["The Scribe's lantern stays dark. Here, no one will stay to keep it.","La lanterne du Scribe reste éteinte. Ici, personne ne restera pour la garder."],
    ["On the page, a single line has outlived the frost.","Sur la page, une seule ligne a survécu au gel."],
    ["Frost covers the page, then the tower. Come spring, the snow will not melt.","Le givre recouvre la page, puis la tour. Au printemps, la neige ne fondra pas."],
    ["Where ash mingles with the snow, another tower is failing. Its Watchers have left it.","Là où la cendre se mêle à la neige, une autre tour faiblit. Ses Veilleurs l'ont quittée."],
    ['Chapter V · Ashen Vigil. To be continued.','Chapitre V · Ashen Vigil. À suivre.']]};
const NOTE4={
  intro:['<b>Intro 1 · la tour IV de loin.</b> Une vraie tour de givre, éclairée par la lune (plus en contre-jour), <b>sans lueur</b>. La route est ensevelie : seules dépassent les bornes, de plus en plus petites jusqu\'au rocher de la tour. Lente avancée de la caméra.',
    '<b>Intro 2 · les novices.</b> Les archives de la phase III. Trois Frères (dessin de la phase I) copient à leur pupitre, tournés vers le registre d\'origine, enchaîné à son lutrin de pierre et givré. Leurs lanternes de glace à la main.',
    '<b>Intro 3 · la même page.</b> Gros plan sur un pupitre : les copies des jours d\'avant, la même page, l\'encre plus pâle à chaque feuille ; la ligne du jour s\'écrit, plus pâle encore. À droite, une lanterne changée en glace, la flamme prise dedans, sans lumière.',
    '<b>Intro 4 · le bout des glaces.</b> La glace s\'arrête, la neige commence, vierge. Le Veilleur passe de l\'une à l\'autre : derrière lui, ses pas, les seuls. La tour de givre au loin, éteinte.',
    '<b>Intro 5 · la terrasse, titre.</b> Le décor du combat de la phase I : les Frères récitent deux à deux, le Veilleur entre à sa place de combat. Titre LB.title, couleur du chapitre, sans légende (comme au C3).'],
  outro:['<b>Outro 1 · la lanterne du Scribe.</b> Les archives revenues, le Scribe à son pupitre, visage revenu, sa lanterne éteinte à la ceinture. Le Veilleur s\'avance jusqu\'au Scribe, s\'arrête devant la lanterne éteinte, puis se détourne et repart : personne ne restera.',
    '<b>Outro 2 · la page.</b> Gros plan : les lignes mangées par le gel, sauf une, lisible, écrite sur la page (FR ou EN selon la langue). Le givre gagne lentement les bords.',
    '<b>Outro 3 · le givre.</b> La tour de givre et son pont (même plan que l\'intro 1) : le givre monte du pied jusqu\'à la flèche. La page n\'est plus montrée : elle se couvre à la fin de l\'outro 2.',
    '<b>Outro 4 · la tour V.</b> Forme de la tour du Hub, pierre grise comme au hub, fenêtre allumée jaune, faible, qui vacille et faiblit. Cendre grise mêlée à la neige, traînées sur le sol ; des pas partent de la tour, presque recouverts.',
    '<b>Outro 5 · à suivre.</b> LB.nextCard tel quel (« LumenBell · chapitre V », nom en grand, légende teintée). Emblème deviné : une braise sous un tas de cendre, un fil de fumée, des cendres qui montent. Couleur du C5 proposée.']};

/* ---------- lecture (planche) : même découpage et mêmes fondus que LB.cine ---------- */
const PLANS=[...[i1,i2,i3,i4,i5].map((f,i)=>({k:'intro',i,f,lab:'Intro '+(i+1)})),...[o1,o2,o3,o4,o5].map((f,i)=>({k:'outro',i,f,lab:'Outro '+(i+1)}))];
const dur=P=>Math.max(LB.CINE_T.min,CINE4_D[P.k][P.i]);
const cv=document.getElementById('cv'),cx=cv.getContext('2d'),cap=document.getElementById('cap'),note=document.getElementById('note'),tl=document.querySelector('#tl i'),bar=document.getElementById('plans');
const KQ=2;cv.width=W*KQ;cv.height=H*KQ;
let cur=0,lt=0,T=0,mode='suite',paused=false,last=0,shot=false;
PLANS.forEach((P,i)=>{const b=document.createElement('button');b.textContent=P.lab;b.onclick=()=>go(i);bar.appendChild(b)});
function go(i){cur=i;lt=0;[...bar.children].forEach((b,j)=>b.classList.toggle('on',j===i));note.innerHTML=NOTE4[PLANS[i].k][PLANS[i].i];setCap()}
function setCap(){const P=PLANS[cur],q=CAP4[P.k][P.i];cap.textContent=_(q[0],q[1]);cap.style.color=P.k==='outro'&&P.i===4?CH5:''}
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const l=b.dataset.l;if(l==='pause'){paused=!paused;b.classList.toggle('on',paused);return}
  mode=l;document.querySelectorAll('[data-l]:not([data-l=pause])').forEach(x=>x.classList.toggle('on',x===b))});
document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{LB.lang.cur=b.dataset.g;document.querySelectorAll('[data-g]').forEach(x=>x.classList.toggle('on',x===b));setCap()});
function paint(P,l,t,fade){const d=dur(P);cx.setTransform(KQ,0,0,KQ,0,0);cx.globalAlpha=1;cx.clearRect(0,0,W,H);P.f(cl(l/d),t,l,cx);
  if(fade){const al=Math.min(1,l/LB.CINE_T.fade,(d-l)/LB.CINE_T.fade);cx.setTransform(KQ,0,0,KQ,0,0);cx.globalAlpha=1-cl(al);cx.fillStyle='#000';cx.fillRect(0,0,W,H);cx.globalAlpha=1}}
function frame(now){if(shot)return;const dt=Math.min(.05,(now-(last||now))/1000);last=now;
  if(!paused){lt+=dt;T+=dt}const P=PLANS[cur],d=dur(P),C=LB.CINE_T;
  if(lt>d){if(mode==='boucle')lt=0;else{const n=cur+1<PLANS.length?cur+1:0;go(n)}}
  cap.style.opacity=String(cl(Math.min(lt-C.capIn,d-C.capIn-lt)/C.capFade));
  paint(PLANS[cur],lt,T,true);tl.style.width=(100*lt/d)+'%';requestAnimationFrame(frame)}
/* captures : window.__shot(i, t[, lang]) dessine le plan i à l'instant t, sans fondu */
window.__shot=(i,l,g)=>{shot=true;if(g)LB.lang.cur=g;go(i);paint(PLANS[i],l,l+3,false);cap.style.opacity='1'};
go(0);requestAnimationFrame(frame);
