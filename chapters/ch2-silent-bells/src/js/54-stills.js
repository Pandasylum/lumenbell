/* ---------- still backgrounds behind the end-of-phase cards (internal phase id): the scene as its closing cinematic
   left it, never the start of the fight ---------- */
function drawStill(id){
  if(id===2){S.hatchK=1;S.hatchPre=1;bg2();const vp=voicePos(0),q=lanternPos(60,vp.x,vp.y-96);keeperLantern(q.x,q.y,q.a,rt);
    ell(HX,GY+2,30,6,'rgba(0,0,0,.45)');heroShape(HX,GY,'idle',{},0);mirrorFloor();
    ctx.save();ctx.globalCompositeOperation='lighter';glow(q.x,q.y,70,'rgba(79,224,204,.9)',.4+.2*Math.sin(rt*3.4));ctx.restore()}
  else if(id===1)CA.fige();   // the last tableau of the death (86-cine-ancien.js)
  else{   // the wreck of the new Lighthouse, as the death leaves it (45-p3-form2-da.js, mort)
    bg3();const D=DA4();ctx.save();ctx.translate(phOx(),phOy()+ACT_DY[3]);D.pts({x:HX+30-phOx(),y:HY-40-phOy()},{x:HX+60-phOx(),y:GY-100-phOy()});const r=D.mort(ctx,CINE_PH.out.from+outMortLen(),rt,true);ctx.restore();
    ctx.save();ctx.translate(0,ACT_DY[3]);ell(HX+r.dx,GY+2,30,6,'rgba(0,0,0,.45)');heroShape(HX+r.dx,GY,'idle',{},0);ctx.restore()}}
