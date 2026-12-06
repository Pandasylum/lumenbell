/* ---------- still backgrounds behind the end-of-phase cards (internal phase id): the scene as its closing cinematic
   left it, never the start of the fight ---------- */
function drawStill(id){
  if(id===2){S.hatchK=1;S.hatchPre=1;bg2();const vp=voicePos(0),q=lanternPos(60,vp.x,vp.y-96);keeperLantern(q.x,q.y,q.a,rt);
    ell(HX,GY+2,30,6,'rgba(0,0,0,.45)');heroShape(HX,GY,'idle',{},0);mirrorFloor();
    ctx.save();ctx.globalCompositeOperation='lighter';glow(q.x,q.y,70,'rgba(79,224,204,.9)',.4+.2*Math.sin(rt*3.4));ctx.restore()}
  else if(id===1)kingEndStill();
  else{bg3();base();const O=ecPose(0);
    TOWER.forEach((p,i)=>{if(FIXED(p.k)){const o=O[i];drawP(p.k,o.x,o.y,o.r)}else if(i!==EHEAD){const F=EFALL[i];drawP(p.k,F.x,F.y,F.r)}});
    drawAnchorQ({x:LX+135,y:GY-120,a:1.78,sc:1,clip:true});
    ctx.save();ctx.translate(BELL_REST.x,BELL_REST.y);ctx.rotate(BELL_REST.r);pHead(.85,bellMarks());ctx.restore();
    const hx=BELL_REST.x-78;ell(hx,GY+2,30,6,'rgba(0,0,0,.45)');heroShape(hx,GY,'idle',{},0)}}
/* ---- phase II end: the hull collapsing, the opened deck, the moon ---- */
/* debris of the hull falling around the King (planks of the deck and broken frames): x, start delay, size, spin, rest pose */
/* the hole torn in the deck and the hull's side: the night sky, the moon, the reefs outside (k 0..1) */
function hullHole(k){ctx.beginPath();ctx.moveTo(300,-2);const R=mulberry(29),n=9;for(let i=0;i<=n;i++){const x=lerp(300,W+2,i/n),y=k*(160+Math.sin(i*1.7)*40+R()*40);ctx.lineTo(x,y)}ctx.lineTo(W+2,-2);ctx.closePath()}
function hullSky(k){ctx.save();hullHole(k);ctx.clip();
  DA3().ciel(ctx,rt,0,-110);   // décor A19 (lune, nuages, Phare de pierre…) vu par la brèche
  ctx.restore();
  ctx.strokeStyle='#0d0907';ctx.lineWidth=6;hullHole(k);ctx.stroke()}
/* the moonlight falling through the hole onto the King */
/* the King on his knees (sink 0..45) */
function kingKneel(sink){ctx.save();ctx.translate(700,GY);ctx.rotate(.08*sink/45);ctx.translate(-700,-GY);ctx.translate(0,sink);drawBoss1();ctx.restore()}
/* moonlight on his metal: cold highlights along the bells, and his heart's turquoise glow */
function kingEndStill(){bg1(true);CA.planted({x:878,y:GY-150,a:1.95,f:1});S.noAnchor=true;S.omit=CA.omitAt(99);kingKneel(45);CA.fallen(99,45,0);S.omit=null;S.noAnchor=false;
  ell(HX,GY+2,30,6,'rgba(0,0,0,.45)');heroShape(HX,GY,'idle',{},0)}

