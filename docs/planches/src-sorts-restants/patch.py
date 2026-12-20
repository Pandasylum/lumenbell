# Points d'accroche dans les pages construites : (texte du jeu, texte de la planche). Chaque texte doit exister une seule fois.
C2=[
 ("glowC(0,0,s*2.2,'170,225,255',.62);ctx.drawImage(shardSprite(),-36*f,-42*f,72*f,84*f);ctx.restore();","if(VD.on)VD.dard(th,s);else{glowC(0,0,s*2.2,'170,225,255',.62);ctx.drawImage(shardSprite(),-36*f,-42*f,72*f,84*f)}ctx.restore();"),
 ("if(gt>=th.tl){ctx.strokeStyle='rgba(220,245,255,.5)';","if(gt>=th.tl&&!VD.on){ctx.strokeStyle='rgba(220,245,255,.5)';"),
 ("x=o.x;y=o.y;ang=Math.atan2(ty-y,tx-x);glowC(x,y,30*SP.mirror.draw,'220,200,255',.8*k)}","x=o.x;y=o.y;ang=Math.atan2(ty-y,tx-x);if(VD.on)th.vk=k;else glowC(x,y,30*SP.mirror.draw,'220,200,255',.8*k)}"),
 ("if(!th.sf){th.sf=1;burst(tx+30,ty-20,10,'#f2ecff',5,.4)}","if(!th.sf){th.sf=1;if(!VD.on)burst(tx+30,ty-20,10,'#f2ecff',5,.4)}"),
 ("p=Math.min(p,1);x=lerp(o.x,tx,ein(p));y=lerp(o.y,ty,ein(p));ang=Math.atan2(ty-o.y,tx-o.x)}","p=Math.min(p,1);x=lerp(o.x,tx,ein(p));y=lerp(o.y,ty,ein(p));ang=Math.atan2(ty-o.y,tx-o.x);if(VD.on&&th.done&&th.res!=='hit'){const Q=VD.plonge(th,o,tx,ty);x=Q.x;y=Q.y;a=Q.a;ang=Q.ang}}"),
 ("burst(m.x,m.y,22,'#ece4ff',6,.9,.2);burst(m.x,m.y,12,'#9a86c8',4,1,.3);MUSIC.fx('crackGlass');S.shake","if(VD.on)VD.casse(m.x,m.y);else{burst(m.x,m.y,22,'#ece4ff',6,.9,.2);burst(m.x,m.y,12,'#9a86c8',4,1,.3)}MUSIC.fx('crackGlass');S.shake"),
 ("if(gt>=th.tl){const l=44,","if(gt>=th.tl&&!VD.on){const l=44,"),
 ("L.push({x,y,t:th.okT,s:th.fi||1})","L.push({x:VD.on&&th.vlx!=null?th.vlx:x,y,t:th.okT,s:th.fi||1})"),
 ("if(u<Z.fall){ctx.fillStyle=`rgba(${V.froid},.9)`;","if(u<Z.fall&&VD.on){}else if(u<Z.fall){ctx.fillStyle=`rgba(${V.froid},.9)`;"),
 ("function craquelure(x,y,k){if(k<=0)return;","function craquelure(x,y,k){if(k<=0)return;if(VD.on)return VD.felures(x,y,k);"),
 ("glowC(m.x,m.y,50,'190,150,255',.7);ctx.strokeStyle='#bfeee2';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(m.x,m.y,26,38,0,0,Math.PI*2);ctx.stroke();","if(VD.on)VD.allume(+si,m,1);else{glowC(m.x,m.y,50,'190,150,255',.7);ctx.strokeStyle='#bfeee2';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(m.x,m.y,26,38,0,0,Math.PI*2);ctx.stroke()}"),
 ("{glowC(m.x,m.y,46,'200,170,255',.6*(1-Math.abs(pp-q)/.15));","{if(VD.on)VD.allume(th.vsi,m,1-Math.abs(pp-q)/.15);else glowC(m.x,m.y,46,'200,170,255',.6*(1-Math.abs(pp-q)/.15));"),
 ("  mirrorTells();frzDraw();","  mirrorTells();frzDraw();if(VD.on)VD.morceaux();"),
 ("    g=s.g||(s.g=ctx.createLinearGradient(-s.s,-s.s,s.s,s.s),","    if(VD.on&&VD.salle){VD.miroir(s.s);roomCrack(si,s.s);if(cv)CV.shardLit(s.s,cv);ctx.restore();continue}\n    g=s.g||(s.g=ctx.createLinearGradient(-s.s,-s.s,s.s,s.s),"),
 ("function shard(x,y,s,a){ctx.save();","function shard(x,y,s,a){if(VD.on)return VD.petit(x,y,s,a);ctx.save();"),
 # comparateur : garde automatique, sort forcé (rien de cela ne va dans le jeu)
 ("else if(stops(th)){success(","else if((VD.garde&&VD.run)||stops(th)){success("),
 ("  if(rage===1)criR();\n  else if(rage)echoR();","  if(VD.force){const F=VD.force;VD.force=null;({rain,dance:()=>{dance()},echo:echoR})[F]()}\n  else if(rage===1)criR();\n  else if(rage)echoR();"),
]
C3=[
 ("function armQ(c,a,i,u,sap,amb,fall,t){if(u<=0)return;","function armQ(c,a,i,u,sap,amb,fall,t){if(u<=0)return;if(VD.on)return VD.bras(c,a,i,u,sap,amb,fall,t,[VX+a.E,GY+2]);"),
 ("function ronce(c,x,y,h,ph,seed,burn){if(h<=0)return;","function ronce(c,x,y,h,ph,seed,burn){if(h<=0)return;if(VD.on)return VD.ronce(c,x,y,h,ph,seed,burn);"),
 # comparateur : garde automatique (rien de cela ne va dans le jeu)
 ("if(inwin)okTh(th,th.ti-p.at<=D.perfect);else missTh(th)}","if(inwin||(VD.garde&&VD.run))okTh(th,false);else missTh(th)}"),
]
