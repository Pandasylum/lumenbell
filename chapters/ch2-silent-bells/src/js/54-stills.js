/* ---------- still backgrounds behind the end-of-phase cards (internal phase id): the scene as its closing cinematic
   left it, never the start of the fight ---------- */
function drawStill(id){
  if(id===2){S.hatchK=1;S.hatchPre=1;bg2();const vp=voicePos(0),q=lanternPos(60,vp.x,vp.y-96);keeperLantern(q.x,q.y,q.a,rt);
    ell(HX,GY+2,30,6,'rgba(0,0,0,.45)');heroShape(HX,GY,'idle',{},0);mirrorFloor();
    ctx.save();ctx.globalCompositeOperation='lighter';glow(q.x,q.y,70,'rgba(79,224,204,.9)',.4+.2*Math.sin(rt*3.4));ctx.restore()}
  else if(id===1)CA.fige();   // the last tableau of the death (86-cine-ancien.js)
  else{bg3();base();const O=ecPose(0);
    TOWER.forEach((p,i)=>{if(FIXED(p.k)){const o=O[i];drawP(p.k,o.x,o.y,o.r)}else if(i!==EHEAD){const F=EFALL[i];drawP(p.k,F.x,F.y,F.r)}});
    drawAnchorQ({x:LX+135,y:GY-120,a:1.78,sc:1,clip:true});
    ctx.save();ctx.translate(BELL_REST.x,BELL_REST.y);ctx.rotate(BELL_REST.r);pHead(.85,bellMarks());ctx.restore();
    const hx=BELL_REST.x-78;ell(hx,GY+2,30,6,'rgba(0,0,0,.45)');heroShape(hx,GY,'idle',{},0)}}
