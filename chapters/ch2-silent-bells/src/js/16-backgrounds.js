/* ---------- backgrounds (Chapter II colour code: tide turquoise; no forge, no snow, no frozen lake, no aurora) ---------- */
const R2=mulberry(22),SHARDS=[...Array(16)].map(()=>({x:R2()*W,y:30+R2()*330,s:14+R2()*30,r:R2()*6,v:(R2()-.5)*.6,o:R2()*6}));
/* aucun éclat posé sur la capuche du Veilleur, ni figé dans le puits : ceux-là flottent plus haut, de part et d'autre de sa voûte */
for(const s of SHARDS){if(s.y>200&&s.y<270&&s.x>400&&s.x<530){s.x+=s.x<460?-122:92;s.y-=160}else if(Math.abs(s.x-HX+6)<62&&s.y>GY-250){s.x-=104;s.y-=74}}
/* rust on iron, verdigris on bronze */
/* ---------- cached static layers ----------
   The parts of a background that never move (skies, seas, floors, stone, hull frames, rocks) are drawn once into an off-screen canvas
   (one per layer, only the rows it needs) and laid with one drawImage per frame. A layer is rebuilt only when the pixel scale SC
   changes (a resize) or lost its pixels (LB.mem). Layers keep the painter's order: what moves is drawn live between two layers. */
/* LB.cacheLayer (shared/js/00-lb.js) : the drawing helpers of this chapter read the global ctx, so it is swapped to the layer's while fn runs */
function bgCache(w,h,fn,o){return LB.cacheLayer(w,h,x=>{const keep=ctx;ctx=x;try{fn()}finally{ctx=keep}},o)}
/* Phase II · the hold of the wreck, breached (maquette c2-combats, P2: BG2 + FAR2 + BR2, drawn here with the maquette's own code and colours).
   Everything fixed is drawn once in two cached layers (1a: wall, breach, frames, bells, rain streaks, grain; 1c: flooded floor, wreck, mist, grain);
   only the pools of light under the lantern and the Elder are live. Maquette ground G=424 -> game GY (one translate). */
const CALE=(()=>{
const MG=424,TAU=Math.PI*2;
const gl=(c,x,y,r,rgb,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
/* la chaîne commune, dans les deux tons de l'endroit (n ne sert plus : le pas vient de la taille) */
function chaine(c,p,n,s,col,hi){return LB.chaine.de(col,hi).bz(c,p,s*1.26,{v:.5})}
const dy=()=>GY-MG;
/* live: the pool of lantern light that repaints the stone, and the red of the Elder on the floor (maquette draw(): overlay + screen on the ground row) */
const LANT={x:327,y:MG-166};
function lights(hx,bx,f){const c=ctx;c.save();c.beginPath();c.rect(0,GY-2,W,H);c.clip();
 c.translate(hx,GY+6);c.scale(1,.42);let g=c.createRadialGradient(0,0,0,0,0,270*f);g.addColorStop(0,'rgba(255,222,120,.75)');g.addColorStop(.45,'rgba(255,196,96,.26)');g.addColorStop(1,'rgba(255,190,90,0)');c.globalCompositeOperation='overlay';c.fillStyle=g;c.fillRect(-300,-300,600,600);c.globalCompositeOperation='screen';c.globalAlpha=.45;c.fillRect(-300,-300,600,600);c.restore();
 gl(c,hx,GY-166,200*f,'255,221,112',.46)}
/* the rusted bells of the deck: chain and bell in one sprite per bell (same drawing as the maquette), origin at the attachment (x,20) */
const CLOCHES=[[112,92,1],[236,140,.72],[372,66,.58],[884,104,.9]];
function clocheSprite(x,l,s,i){const w=110,h=Math.ceil(l+92);
  return DA2.plane('p1','cloche'+i,SC,()=>bgCache(w,h,()=>{const c=ctx;c.translate(55,10);chaine(c,[[0,0],[2,l*.35],[-2,l*.65],[0,l]],Math.round(l/11),5*s+2,'#241d1f','#867060');c.save();c.translate(0,l);c.rotate((i%2?1:-1)*.07);c.scale(s,s);DK.pendue(c,x<LANT.x?1:-1,90+i);c.restore()},{k:SC}))}
return{lights,chaine,CLOCHES,clocheSprite,dy}})();
/* heavy slow pendulums: each bell is a damped spring (own period) that a screen shake kicks the moment it starts, so the swing
   begins with the impact, in step with it, then dies down by itself (decay, s). Looks only: nothing in the game reads it. */
const CLOCHE_T={per:[6.3,8.1,5.2,7.2],ph:[0,2.1,4.0,5.3],dir:[1,-1,1,-1],base:.02,kick:.34,full:14,min:.8,decay:4.2,max:.4,vmax:1.1};   // max = swing the bell approaches (soft limit, never a stop), vmax = speed cap (x max x w) so that the shocks of the entry do not pile up
let cloT=null,cloSh=0,cloS=null;
/* poussée donnée aux cloches par la réaction de l'eau (46-water-fx.js) : sens > 0 vers la droite (l'Ancien), k = force relative d'un coup d'écran */
function cloKick(sens,k){if(!cloS)return;const K=CLOCHE_T;CALE.CLOCHES.forEach((_c,i)=>{const w=2*Math.PI/K.per[i];cloS[i].v-=sens*k*K.kick*w})}
function drawCloches(t){const K=CLOCHE_T,dt=cloT==null?0:clamp(t-cloT,0,.1);cloT=t;
  if(!cloS)cloS=CALE.CLOCHES.map(()=>({a:0,v:0}));
  const sh=S.shake||0,d=sh-cloSh;cloSh=sh;const kick=d>K.min?Math.min(1,d/K.full):0;
  CALE.CLOCHES.forEach(([x,l,s],i)=>{const q=cloS[i],w=2*Math.PI/K.per[i];
    if(kick)q.v+=K.dir[i]*kick*K.kick*w;
    q.v=clamp(q.v,-K.max*K.vmax*w,K.max*K.vmax*w);
    for(let n=0;n<4&&dt;n++){const h=dt/4;q.v+=(-w*w*q.a-(2/K.decay)*q.v)*h;q.a+=q.v*h}
    q.a=clamp(q.a,-K.max*2,K.max*2);
    const c=CALE.clocheSprite(x,l,s,i),a=K.max*Math.tanh(q.a/K.max)+K.base*Math.sin(2*Math.PI*t/K.per[i]+K.ph[i]);
    ctx.save();ctx.translate(x,20+CALE.dy());ctx.rotate(a);ctx.drawImage(c,-55,-10,c.width/SC,c.height/SC);ctx.restore()})}

function bg1(fin){
  DEC.CALE.fond(ctx);DEC.CALE.vie(ctx,rt);   // muraille, membrures, brèche sur le large (17-decors.js) ; fin : même décor (écran de fin de phase II)
  drawCloches(rt);
  // the ceiling and its hatch seen from below (maquette A15, 86-cine-ancien.js): the leaf opens for the Watcher's drop, then stays shut all through the fight
  CA.ceiling();
  ctx.lineCap='butt';ctx.lineWidth=3;
  DEC.CALE.haut(ctx);DEC.CALE.sol(ctx);   // courbes sous le pont (après le plafond), plancher noyé
  CALE.lights(HX+64.7,692,1+.05*Math.sin(rt*Math.PI*6)+.03*Math.sin(rt*Math.PI*14));
}

/* Phase I · the mirror hall at the foot of the Lighthouse: sea stone, arches open on the mist, floating mirror shards,
   a flooded floor that mirrors the hall (mirrorFloor, laid after the figures) and, on a stone step just above the water
   (so the water reflects it), the hatch down to the hold of the wreck: rusted, chained, a muffled bell tolling beneath */
const HATCH={x:470,w:150,face:16,top:12,toll:7.5,pre:1.2};   // toll: seconds between two muffled tolls under the hatch (phase I); pre: s before the leaves lift when the winch starts to turn (cinematic phase I -> II)
function hatchTop(){const h=HATCH,y1=GY-h.face,y0=y1-h.top;return{y0,y1,l0:h.x-h.w/2+10,r0:h.x+h.w/2-10,l1:h.x-h.w/2,r1:h.x+h.w/2}}
const HRING=[...Array(15)].map((_,i)=>[4.2*Math.sin(i/14*Math.PI*2),-3*Math.cos(i/14*Math.PI*2)]);
/* one leaf: four oak planks, two straps hinged on the outer edge, its thickness at the front; th = angle from flat */
function hatchLeaf(sd,th){const h=HATCH,T=hatchTop(),B=BOIS_S,hx0=sd<0?T.l0:T.r0,hx1=sd<0?T.l1:T.r1,c=Math.cos(th),s=Math.sin(th),half=h.w/2,at=(u,b)=>{const hx=hx1+(hx0-hx1)*b,y=T.y1+(T.y0-T.y1)*b;return[hx+(h.x-sd*-.6-hx)*c*u,y-half*s*.8*u]},po=LB.bois.pose,q=(u0,b0,u1,b1)=>po([at(u0,b0),at(u0,b1),at(u1,b1),at(u1,b0)]);
  {const a=at(0,0),b=at(1,0);ctx.fillStyle='#07080c';ctx.beginPath();[at(0,1),at(1,1),b,[b[0],b[1]+4],[a[0],a[1]+4],a].forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.fill();B.planche(ctx,po([a,[a[0],a[1]+3.6],[b[0],b[1]+3.6],b]),half,5,.2,sd+191,{noeud:0})}
  const n=4,J=[0,.23,.5,.74,1];for(let i=n-1;i>=0;i--)B.planche(ctx,q(0,J[i]+.012,1,J[i+1]-.012),half,13,.54+.06*(i%2)-.03*i,sd*5+i+201,{noeud:(i+(sd>0?1:0))%2,j:1});
  for(const b of[.16,.66])B.bande(ctx,q(0,b,.82,b+.2),half*.82,5,.46,Math.round(b*10)+sd+211,{pointe:9,ep:[.4,1],clous:[.12,.42,.7],q:1.4,coule:0})}
/* k = 0 closed ... 1 open (the winch pulls on the two chains, the leaves swing up on their outer hinges) */
function drawHatch(k){const h=HATCH,T=hatchTop(),y1=GY-h.face;
  DEC.SALLE.socle(ctx);   // la marche de pierre, pièce par pièce (17-decors.js)
  let g;
  // the opening (dark, a faint sea light from the hold below)
  ctx.beginPath();ctx.moveTo(T.l0,T.y0);ctx.lineTo(T.r0,T.y0);ctx.lineTo(T.r1,T.y1);ctx.lineTo(T.l1,T.y1);ctx.closePath();
  g=ctx.createLinearGradient(0,T.y0,0,T.y1);g.addColorStop(0,'#000');g.addColorStop(1,'#0a1414');ctx.fillStyle=g;ctx.fill();
  if(k>0){ctx.save();ctx.clip();glow(h.x,T.y1,70,'rgba(79,224,204,.8)',.35*k);ctx.restore()}
  // the two leaves (rusted iron plates), swinging up from flat (0) to nearly upright
  const th=k*Math.PI/2*.92;
  if(!k){const c=vspr('panneau',h.w+20,30,()=>{ctx.translate(10-T.l1,8-T.y0);for(const sd of[-1,1])hatchLeaf(sd,0)});ctx.drawImage(c,T.l1-10,T.y0-8,c.width/SC,c.height/SC)}
  else for(const sd of[-1,1])hatchLeaf(sd,th);
  // the chains of the winch: from the drum to each leaf (they never come off: slack at rest, taut while the wheel turns, they pull the leaves up)
  {const Z=WINCH,x0=h.x-h.w/2-12,y0=Z.y+MIR_DY-12,tirer=()=>{const dy=MIR_DY+TRE.j;for(const sd of[-1,1]){const hx1=sd<0?T.l1:T.r1,f1={x:hx1+(h.x-hx1)*Math.cos(th),y:T.y1-h.w/2*Math.sin(th)*.8},px=lerp(hx1,f1.x,Z.q),py=lerp(T.y1,f1.y,Z.q);
    winchChain(Z.x+sd*(Z.r+5),Z.y+dy,px,py-2,sd);BOIS_S.tige(ctx,HRING.map(q=>[px+q[0],py-1+q[1]]),1.9,.5)}};
    /* au repos elles ne bougent pas : cuites ; en direct quand le treuil tourne ou quand un grand coup les secoue */if(!k&&!S.hatchPre&&TRE.amp<.02){const e=vspr('treuil',h.w+24,T.y1-y0+16,()=>{ctx.translate(-x0,-y0);const a=[TRE.j,TRE.vib];TRE.j=TRE.vib=0;tirer();[TRE.j,TRE.vib]=a});ctx.drawImage(e,x0,y0,e.width/SC,e.height/SC)}else tirer()}}
/* the muffled toll under the hatch: a ring on the water at the foot of the step (date in S.hatchRing) */
function hatchRing(){if(!S.hatchRing)return;const q=gt-S.hatchRing;if(q<0||q>2)return;
  ctx.strokeStyle=`rgba(200,250,240,${.35*(1-q/2)})`;ctx.lineWidth=1.5;for(let i=0;i<2;i++){const r=20+q*70+i*16;ctx.beginPath();ctx.ellipse(HATCH.x,GY+3,r,r*.1,0,0,Math.PI*2);ctx.stroke()}}
/* Phase I · the closed hall at the foot of the Lighthouse (decor of 30 Nov 2026, docs/decisions/2026-11-30-decor-phase1.md; replaces the sea windows and the A14 background).
   Fixed layer (mirFrame, pre-rendered once): the great lit arch behind the Voice (unchanged: the only big source of light with the lantern), the dark stone, a vault in depth
   (two nested arches) between two pillars, the beam and the supports of the winch, a staircase on the left, a cracked mirror and a small one, debris, the fringe of the vault.
   Live (salleVie, sprites made once, no gradient per frame): the winch wheel, ropes that sway, drips with rings; the chains are drawn by drawHatch (they hold the leaves).
   DECOR: x in game px, y in mockup units (floor 424, laid on the game floor by MIR_DY). All colours stay darker than the characters and the attacks.
   WINCH: x / y of the axle, r of the wheel, drum = radius of the drum the chains leave, sag = slack of the chains at rest (px), q = where on each leaf they hold (0 hinge .. 1 free edge),
   turns = turns of the wheel over the whole opening, jolt = jolt of a big attack (px, shake rise needed `min`, `full` = rise for the full jolt, decay s), vib = vibration of the chains (px).
   ROPES = [x, length, period s, amplitude px]; HALL_DRIPS = [x, period s]; HALL_DRIP: fall time and ring life (s). PROVISIONAL, to tune by eye. */
/* le bois de la salle des miroirs : brun éteint, froid du grand miroir ; le même que la poutre du phare */
const BOIS_S=LB.bois.de({bois:['#0d0b0e','#2b1f1c','#57402f','#87694a','#b39a78','#e6e8cc'],chaud:['#170d0b','#3d2519','#75492a','#b0763f','#e2ab69','#ffe4b0'],fer:['#0a090d','#211b1e','#463834','#785a4b','#b39480','#e6dcc4'],jour:(x,y)=>x>250&&y<300?.55*Math.max(0,1-(x-330)/230):0});
const WINCH={x:470,y:148,r:27,drum:11,sag:9,q:.59,turns:1.4,jolt:3.2,min:5,full:14,decay:.5,vib:4};
const HALL_DRIPS=[[140,3.1],[330,4.3],[520,5.2],[650,3.7],[810,4.7]],HALL_DRIP={fall:.55,ring:.9};
const MIR_MX=676,MIR_CX=735,MIR_DX=MIR_CX-MIR_MX,MIR_DY=GY-424;
const MIR_MIST=[[396,44,.24,4],[452,30,.12,9],[516,40,.08,12]].map(([y,h,a,k])=>{const q=mulberry(k);
  return{y,h,a,b:[...Array(8)].map(()=>({px:q()*1100-60,w:90+q()*170,py:q()*h*.4,ph:q()*6}))}});
const MIR_G=424,OUV_P=new Path2D(`M548 ${MIR_G-22}L548 218C550 134 604 70 ${MIR_MX} 38C748 70 802 134 804 218L804 ${MIR_G-22}Z`);
/* ---- live: the winch, the ropes, the drips (sprites made once, moved each frame) ---- */
const vspr=(id,w,h,fn)=>DA2.plane('p2','vue'+id,SC,()=>bgCache(w,h,fn,{k:SC}));
/* la grande roue du treuil : six jantes chevillées l'une à l'autre, huit rais, un cercle de fer, un moyeu en bout de bois fretté. Même bois que la poutre */
function wheelSprite(){const R=WINCH.r,w=2*R+18,T=Math.PI*2,B=BOIS_S;return vspr('wheel',w,w,()=>{const c=ctx,ar=(r0,r1,a0,a1,dx,dy)=>(u,v)=>{const a=a0+(a1-a0)*u,r=r1+(r0-r1)*v;return[(dx||0)+Math.cos(a)*r,(dy||0)+Math.sin(a)*r]},an=(r,l,col,dx,dy)=>{c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.arc(dx||0,dy||0,r,0,T);c.stroke()};c.translate(w/2,w/2);
  /* l'épaisseur, en retrait vers le point de fuite */an(R+.5,8.5,'rgba(3,3,8,.5)',2.6,3.4);an(R,8,'#0d0a0c',1.8,2.2);
  for(let i=0;i<8;i++){const a=i*T/8+.2,C=Math.cos(a),S_=Math.sin(a),q=(r,k,o)=>[C*r-S_*k+(o||0),S_*r+C*k+(o||0)*1.2];ctx.fillStyle='#0d0a0c';ctx.beginPath();[q(8,-2.6,1.6),q(R,-2,1.6),q(R,2,1.6),q(8,2.6,1.6)].forEach((p,k)=>k?c.lineTo(...p):c.moveTo(...p));c.fill();const g=S_*.4-C*.9<0?1:0;B.planche(c,LB.bois.pose([q(7,-2.7),q(7,2.7),q(R-2.5,2),q(R-2.5,-2)]),R,8,.46+.06*(i%3-1),i+131,{noeud:0,j:C>.1||(Math.abs(C)<=.1&&S_<0)?0:1})}
  for(let i=0;i<6;i++){const a=i*T/6-.35,m=a+T/12,k=-Math.sin(m)*.75-Math.cos(m)*.3;B.planche(c,ar(R-4.6,R+3,a+.012,a+T/6-.012),R*T/6,11,.44+.12*k,i+151,{noeud:i%3===1?1:0,j:k>0?0:1})}
  /* le cercle de fer, battu, et ses clous */an(R+3.2,2.6,B.M(.2,1,[0,0]));for(let i=0;i<40;i++){const a=i*T/40,k=-Math.sin(a+.08)*.8-Math.cos(a+.08)*.35;c.strokeStyle=B.M(.4+.3*k+.05*((i*7)%3-1),1,[0,0]);c.lineWidth=1.7;c.beginPath();c.arc(0,0,R+3.1,a,a+T/40+.01);c.stroke()}
  for(let i=0;i<12;i++){const a=i*T/12-.18;B.clou(c,Math.cos(a)*(R-.8),Math.sin(a)*(R-.8),1.25,.5,i+3,0)}
  /* le tambour et le moyeu */an(WINCH.drum/2,WINCH.drum+2,'rgba(3,3,8,.5)',1.8,2.4);B.planche(c,ar(6,WINCH.drum+.5,0,T),50,8,.36,171,{noeud:0,net:1});for(let i=0;i<24;i++){const a=i*T/24,k=-Math.sin(a+.1)*.8-Math.cos(a+.1)*.35;c.strokeStyle=B.M(.42+.32*k,1,[0,0]);c.lineWidth=2.2;c.beginPath();c.arc(0,0,WINCH.drum-.4,a,a+T/24+.02);c.stroke()}
  for(let k=5;k>0;k--){c.fillStyle=B.W(k%2?.5:.32,1,[0,0]);c.beginPath();c.arc(-.2*k,.1*k,k*1.35,0,T);c.fill()}an(7,1,B.W(.05,.9,[0,0]));B.clou(c,0,0,2.6,.46,9,0)})}
/* state of the winch: the jolt of the big attacks (rise of S.shake, like the bells), progress of the opening (S.hatchPre: the wheel turns and the chains tauten; S.hatchK: the leaves lift) */
const TRE={sh:0,amp:0,t:null,j:0,vib:0,taut:0,ang:0};
function winchState(){const Z=WINCH,dt=TRE.t==null?0:clamp(rt-TRE.t,0,.1);TRE.t=rt;
  const sh=S.shake||0,d=sh-TRE.sh;TRE.sh=sh;if(d>Z.min)TRE.amp=Math.min(1,TRE.amp+d/Z.full);TRE.amp*=Math.pow(.02,dt/Z.decay);
  const pre=S.hatchPre||0,k=S.hatchK||0;TRE.j=Math.sin(rt*38)*TRE.amp*Z.jolt;TRE.vib=TRE.amp*Z.vib;
  TRE.taut=Math.min(1,.3+.7*pre);TRE.ang=2*Math.PI*Z.turns*(.35*pre+.65*k)}
/* a chain from the drum (a) to a point of a leaf (b): slack at rest, taut when the winch turns, it vibrates after a big attack; the common links */
function winchChain(ax,ay,bx,by,side){const Z=WINCH,sag=Z.sag*(1-TRE.taut),mx=(ax+bx)/2+Math.sin(rt*31+side*2)*TRE.vib,my=(ay+by)/2+sag,P=[];
  for(let i=0;i<=30;i++){const u=i/30,v=1-u;P.push([v*v*ax+2*v*u*mx+u*u*bx,v*v*ay+2*v*u*my+u*u*by])}LB.chaine.de('#5a3822','#e2aa76').fil(ctx,P,5,.55)}
function salleVie(){winchState();const Z=WINCH,y=MIR_DY;
  // drips: a drop falls, a ring opens on the water
  for(const[x,per]of HALL_DRIPS){const u=(rt+x*.013)%per,f=u/HALL_DRIP.fall;
    if(f<1)ell(x,50+y+f*f*(GY-y-50),1.3,3,'rgba(170,235,230,.32)');
    else{const q=(u-HALL_DRIP.fall)/HALL_DRIP.ring;if(q<1){ctx.strokeStyle=`rgba(190,240,232,${.3*(1-q)})`;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,GY+4,3+16*q,1+3.5*q,0,0,Math.PI*2);ctx.stroke()}}}
  // the wheel of the winch: turns with the opening, jolts at the big attacks
  /* la chaîne passe par-dessus, dans la gorge : elle descend de part et d'autre, la jante la cache à moitié */{const R=Z.r+5,l=R+9,e=vspr('gorge',2*l,l+9,()=>{const P=[];for(let i=0;i<=24;i++){const e=Math.PI+Math.PI*i/24;P.push([l+Math.cos(e)*R,l+Math.sin(e)*R])}LB.chaine.de('#5a3822','#e2aa76').fil(ctx,P,5,.5)});ctx.drawImage(e,Z.x-l,Z.y+y+TRE.j-l,e.width/SC,e.height/SC)}
  const c=wheelSprite();ctx.save();ctx.translate(Z.x,Z.y+y+TRE.j);ctx.rotate(TRE.ang+TRE.amp*Math.sin(rt*29)*.03);ctx.drawImage(c,-c.width/SC/2,-c.height/SC/2,c.width/SC,c.height/SC);ctx.restore()}
/* the mist of the mirror hall: it drifts low on the water */
function mirMist(b){for(const m of b.b){ctx.save();ctx.translate(m.px+Math.sin(rt*.9+m.ph)*20,b.y+MIR_DY+m.py);ctx.scale(m.w,b.h*.6);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(140,214,198,${b.a})`);g.addColorStop(1,'rgba(140,214,198,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.fill();ctx.restore()}}
function bg2(){
  DEC.SALLE.fond(ctx);DEC.SALLE.vie(ctx,rt);   // mur, quai, piliers, escalier, galerie, grand miroir (17-decors.js) ; reflets, poussière, chaînes
  salleVie();   // winch, ropes, drips (live)
  for(const b of MIR_MIST)if(b.y<400)mirMist(b);
  // floating mirror shards (same positions as the shard rain)
  roomTick();   // the hall closes in (24-p1-boss.js): the mirrors count the rages
  for(const [si,s] of SHARDS.entries()){if(S.shardGone&&S.shardGone[si]>gt)continue;const ra=roomShard(si)*(S.reA>0&&behindClone(s.x,s.y)?1-.85*S.reA:1);if(ra<=0)continue;const cv=S.cine&&S.phase===2?CV.shard(si):null;   // cinematics of phase I (85-cine-voix.js): the mirrors light up, then go out one by one
    ctx.save();ctx.globalAlpha*=ra*(cv?1-CINE_V.die.off*cv.off:1);ctx.translate(s.x+Math.sin(rt*.4+s.o)*12,s.y+Math.cos(rt*.5+s.o)*8);ctx.rotate(s.r+rt*s.v);
    RPR.eclat(si,s.s);roomCrack(si,s.s);if(cv)CV.shardLit(s.s,cv);ctx.restore()}
  // the flooded floor, then the mist over the water
  DEC.SALLE.sol(ctx);
  for(const b of MIR_MIST)if(b.y>=400)mirMist(b);
  drawHatch(S.hatchK||0);
}
/* the water of the mirror hall reflects what stands above it (copied from the frame itself, flipped and squashed) */
const MIRROR={src:220,a:.42,dy:0};   /* dy : descente des personnages (ACT_DY) ; le reflet part de leurs pieds, le trait d'eau reste au bord */
/* l'eau reflète en ondulant : bandes d'un reflet réduit */
/* VUE : la caméra des scènes de la Voix (draw, 50-counters.js) ; le reflet relit l'image, il doit la connaître */
const VUE={x:W/2,y:H/2,z:1};
let REF_=null;const REF_T={n:16,k:.6,f:1.5,amp:[.5,5]};
function refletOnde(c,sc,h,E){const T=REF_T,bw=Math.round(LB.ailes.rw(c)*T.k),bh=Math.round(h*.5*sc*T.k);if(!REF_)REF_=document.createElement('canvas');if(REF_.width!==bw||REF_.height!==bh){REF_.width=bw;REF_.height=bh}
  const x=REF_.getContext('2d');x.globalCompositeOperation='copy';x.setTransform(1,0,0,-1,0,bh);x.drawImage(c,0,Math.round(((GY+MIRROR.dy-h-VUE.y)*VUE.z+H/2)*sc),LB.ailes.rw(c),Math.round(h*VUE.z*sc),0,0,bw,bh);
  const tm=LB.motion.reduced()?0:rt,H2=h*.5;ctx.scale(1,-2);   /* l'appelant a posé translate(0,GY) scale(1,-.5) : on revient au repère droit */
  for(let i=0;i<T.n;i++){const u=i/T.n,a=T.amp[0]+(T.amp[1]-T.amp[0])*u*u,dx=Math.sin(tm*T.f+i*1.15)*a+Math.sin(tm*T.f*.6-i*.7)*a*.6;ctx.drawImage(REF_,0,Math.floor(u*bh),bw,Math.ceil(bh/T.n),VUE.x-(W/2+E)/VUE.z+dx-3,u*H2,(W+2*E)/VUE.z+6,H2/T.n+.5)}}
function mirrorFloor(){
  const c=ctx.canvas,sc=c.width/W,h=MIRROR.src,E=LB.ailes.E||0;   /* E : ailes de l'écran (LB.ailes) ; l'eau reflète tout le canvas */
  ctx.save();ctx.beginPath();ctx.rect(-E,GY,W+2*E,H-GY);ctx.clip();
  if(!(S.lagRef&&CV.lagWater(MIRROR.a))){ctx.save();ctx.globalAlpha=MIRROR.a;ctx.translate(0,GY);ctx.scale(1,-.5);try{refletOnde(c,sc,h,E)}catch(e){}ctx.restore()}   // entry of phase I: the water shows the keeper late (CV.lagWater)
  mirrorVeil(E);voiceStretch();
  ctx.restore();mirrorLine(E);
}
/* la nappe : voile sombre, stries, trait clair. Posée AVANT les personnages quand ils sont descendus (ACT_DY), elle reste alors collée à la marche, au pixel près */
function mirrorVeil(E){
  const g=ctx.createLinearGradient(0,GY,0,H);g.addColorStop(0,'rgba(20,80,92,.06)');g.addColorStop(1,'rgba(2,9,18,.46)');ctx.fillStyle=g;ctx.fillRect(-E,GY,W+2*E,H-GY);
  ctx.strokeStyle='rgba(170,240,230,.10)';ctx.lineWidth=1;for(let i=0;i<9;i++){const y=GY+5+i*i*1.3,o=Math.sin(rt*1.2+i)*20;ctx.beginPath();ctx.moveTo(-20-E+o,y);ctx.lineTo(W+20+E+o,y);ctx.stroke()}}
function mirrorLine(E){ctx.strokeStyle='rgba(205,250,245,.35)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-E,GY+.5);ctx.lineTo(W+E,GY+.5);ctx.stroke()}
/* PERSONNAGES DESCENDUS (ACT_DY) : deux reflets séparés, sans calque neuf à chaque image.
   1. mirrorNappe, AVANT les personnages : le reflet du décor, le voile, les stries, le trait, à leur place d'avant, sur toute la largeur ; puis une photo (petite, 0,6) du bandeau.
   2. mirrorPersos, APRÈS : seconde photo ; la différence des deux photos (calques minuscules, opérations de fusion, aucune lecture de pixels) ne garde que ce que les personnages
      ont ajouté ; ce reste se reflète depuis leurs pieds, par-dessus la nappe (assombrit l'eau de a, puis y ajoute le personnage à a). */
const PC={};function pc(n,w,h){let c=PC[n];if(!c)c=PC[n]=document.createElement('canvas');if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c.getContext('2d')}
function mirrorBande(n,dy,x0,x1){const c=ctx.canvas,sc=c.width/W,h=MIRROR.src,T=REF_T,E=LB.ailes.E||0,rw=LB.ailes.rw(c),tw=W+2*E,bw=Math.max(1,Math.round((x1-x0)/tw*rw*T.k*.5)),bh=Math.round(h*.5*sc*T.k*.5),x=pc(n,bw,bh);   /* demi-définition, et seulement la colonne x0..x1 */
  x.setTransform(1,0,0,-1,0,bh);x.globalCompositeOperation='copy';x.drawImage(c,Math.round((x0+E)/tw*rw),Math.round(((GY+dy-h-VUE.y)*VUE.z+H/2)*sc),Math.max(1,Math.round((x1-x0)/tw*rw)),Math.round(h*VUE.z*sc),0,0,bw,bh);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';return x}
/* les colonnes utiles : contre = toute la largeur ; un sort en vol = bande continue ; sinon deux morceaux (Veilleur et dôme, Voix), sans le milieu vide */
function mirrorRg(){const E=LB.ailes.E||0;if(RIP.k||S.cnt)return[[-E,W+E]];
  const a=Math.max(-E,HX-130+(S.heroDX||0)),m=HX+180+(S.heroDX||0),vx=voicePos(0).x,v=vx-180,b=Math.min(W+E,vx+160);
  if(v<=m)return[[a,b]];for(const th of S.threats)if(th.tl!=null&&th.ti!=null&&!th.done&&gt>=th.tl-.05&&gt<=th.ti+.3)return[[a,b]];return[[a,m],[v,b]]}
function mirrorNappe(dy){const E=LB.ailes.E||0,c=ctx.canvas,sc=c.width/W,h=MIRROR.src;MIRROR.cv=c;MIRROR.arm=dy;
  ctx.save();ctx.beginPath();ctx.rect(-E,GY,W+2*E,H-GY);ctx.clip();
  if(!(S.lagRef&&CV.lagWater(MIRROR.a))){ctx.save();ctx.globalAlpha=MIRROR.a;ctx.translate(0,GY);ctx.scale(1,-.5);try{refletOnde(c,sc,h,E)}catch(e){}ctx.restore()}
  mirrorVeil(E);ctx.restore();mirrorLine(E);MIRROR.rg=mirrorRg();MIRROR.rg.forEach((r,i)=>mirrorBande('sd'+i,dy,r[0],r[1]))}
/* les contres assombrissent tout le décor (nuit, noir) avant de dessiner l'esprit : la photo « décor seul » est reprise à ce moment-là, sinon la différence couvrirait toute l'image */
const ESP_CORPS0=LB.esprit.corps;LB.esprit.corps=function(c){if(MIRROR.arm&&c.canvas===MIRROR.cv){const E=LB.ailes.E||0;MIRROR.rg=[[-E,W+E]];mirrorBande('sd0',MIRROR.arm,-E,W+E);MIRROR.arm=0}return ESP_CORPS0.apply(this,arguments)};
function persRg(dy,I,x0,x1){const E=LB.ailes.E||0,T=REF_T,sa=mirrorBande('sa'+I,dy,x0,x1),sd=PC['sd'+I],bw=sa.canvas.width,bh=sa.canvas.height;if(!sd||sd.width!==bw||sd.height!==bh)return;
  const m=pc('m'+I,bw,bh),k=pc('k'+I,bw,bh),am=pc('am'+I,bw,bh),g=pc('g'+I,bw,bh),dbl=(x,n)=>{x.globalCompositeOperation='lighter';for(let i=0;i<n;i++)x.drawImage(x.canvas,0,0);x.globalCompositeOperation='source-over'};
  m.globalCompositeOperation='copy';m.drawImage(sa.canvas,0,0);m.globalCompositeOperation='difference';m.drawImage(sd,0,0);m.globalCompositeOperation='source-over';dbl(m,1);   /* ce qui diffère */
  k.fillStyle='rgb(128,128,128)';k.fillRect(0,0,bw,bh);k.globalCompositeOperation='luminosity';k.drawImage(m.canvas,0,0);k.globalCompositeOperation='source-over';dbl(k,2);   /* masque gris : 0 ou 1 */
  am.globalCompositeOperation='copy';am.drawImage(sa.canvas,0,0);am.globalCompositeOperation='multiply';am.drawImage(k.canvas,0,0);   /* les personnages seuls, sur noir */
  g.fillStyle='rgb(30,77,89)';g.fillRect(0,0,bw,bh);g.globalCompositeOperation='multiply';g.drawImage(k.canvas,0,0);g.globalCompositeOperation='source-over';am.globalCompositeOperation='lighter';am.drawImage(g.canvas,0,0);am.globalCompositeOperation='source-over';   /* + le fond d'eau qui revient sous eux */
  g.globalCompositeOperation='copy';g.fillStyle='#fff';g.fillRect(0,0,bw,bh);g.globalCompositeOperation='difference';g.globalAlpha=Math.min(1,2*MIRROR.a);g.drawImage(k.canvas,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';   /* 1 - 2a·masque */
  const tm=LB.motion.reduced()?0:rt,H2=MIRROR.src*.5,N=8,tw=W+2*E,sx=0,sw=bw,sl=(src,op,al)=>{ctx.globalCompositeOperation=op;ctx.globalAlpha=al;for(let i=0;i<N;i++){const u=i/N,a=T.amp[0]+(T.amp[1]-T.amp[0])*u*u,dx=Math.sin(tm*T.f+i*1.15*2)*a+Math.sin(tm*T.f*.6-i*.7*2)*a*.6;ctx.drawImage(src,sx,Math.floor(u*bh),sw,Math.ceil(bh/N),x0+dx,u*H2,x1-x0,H2/N+.5)}};
  ctx.save();ctx.beginPath();ctx.rect(-E,GY,W+2*E,H-GY);ctx.clip();ctx.translate(0,GY+dy);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='low';
  sl(g.canvas,'multiply',1);sl(am.canvas,'lighter',MIRROR.a*1.17>1?1:MIRROR.a);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  ctx.restore()}
function mirrorPersos(dy){MIRROR.arm=0;const E=LB.ailes.E||0;(MIRROR.rg||[]).forEach((r,i)=>persRg(dy,i,r[0],r[1]));ctx.save();ctx.beginPath();ctx.rect(-E,GY,W+2*E,H-GY);ctx.clip();ctx.translate(0,dy);voiceStretch();ctx.restore()}

/* décor A19 (42-p3-da.js), avec le bâton de l'ancienne Veilleuse : le même au combat, dans les cinématiques et sur les cartes */
function bg3(){P3DA.decor()}

