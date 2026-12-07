/* ---------- aides de dessin communes au menu, à l'intro et à l'outro du C3 ----------
   Planche validée le 8 déc. 2026 : docs/planches/c3-cine-da.html (menu, intro, outro recalés sur le décor dans la DA du C1 ;
   décision docs/decisions/2026-12-08-c3-menu-cines-da-c1.md). Aucun Math.random (rng à graine).
   FX3 : caméra, clignement des yeux, et ce que gardent l'outro 5 (le nord) et le carton (inchangés).
   SC3 : le décor du combat (DEC, 06-da.js) avec ses options de scène, une touche chaude en petit sprite, des ondes en traits fins,
   personnages à contre-jour (liseré côté lune). Pas de halo additif ni de rayon. Veilleur du combat : échelle 1, pieds à y 432, x 230.
   Villageois : 0,42 au pied de la tour ; sur le chemin des offrandes, de 0,42 (y 436) à 1,3 (bord bas de l'image). */
const FX3=(()=>{
  const sm=u=>{u=cl(u,0,1);return u*u*(3-2*u)};
  const GYW=432;                                   /* sol du décor (H*.8) */
  function glow(c,x,y,r,rgb,a){if(a<=0||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
  const clampCam=(z,fx,fy)=>[z,cl(fx,480/z,W-480/z),cl(fy,270/z,H-270/z)];
  function cam(c,z,fx,fy){c.save();c.translate(480,270);c.scale(z,z);c.translate(-fx,-fy)}
  function vig(c,a){const g=c.createRadialGradient(480,270,200,480,270,620);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+a+')');c.fillStyle=g;c.fillRect(0,0,W,H)}
  /* bancs de brume : un sprite par couleur, posé en dérive (méthode du menu du C2) */
  const SPR={};
  function sprite(rgb){let e=SPR[rgb];if(e)return e;e=document.createElement('canvas');e.width=256;e.height=70;const x=e.getContext('2d');x.setTransform(1,0,0,.27,128,35);
    const g=x.createRadialGradient(0,0,0,0,0,128);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.fillRect(-128,-130,256,260);return SPR[rgb]=e}
  function mist(c,t,y,n,rgb,a,seed,sp){const r=rng(seed),e=sprite(rgb);c.save();for(let i=0;i<n;i++){const w=140+r()*160,px=((r()*1500+t*(sp||4)*(.6+r()*.8))%1500)-270,py=y+(r()-.5)*40;c.globalAlpha=Math.min(1,a*(.6+r()*.5));c.drawImage(e,px-w,py-w*.27,2*w,2*w*.27*1.0)}c.restore()}
  /* clignement irrégulier : le cycle du Chapitre I, repris au Chapitre II */
  const CYC=[[5.2,1.4],[2.6,.9],[7.8,2.2],[3.4,.6],[4.4,1.8],[2.1,1.1]],CL=CYC.reduce((s,[a,b])=>s+a+b,0);
  function oeil(t,M,Dn){M=M||1.1;Dn=Dn||.9;t=((t%CL)+CL)%CL;for(const[on,off]of CYC){if(t<on)return t<M&&on>M?sm(t/M):1;t-=on;if(t<off)return t<Dn?1-sm(t/Dn):0;t-=off}return 1}
  return{sm,GYW,glow,clampCam,cam,vig,mist,oeil}
})();
const SC3=(()=>{
  const GY=432,VX=230,RIM=DEC.RIM,MOON=DEC.MOON,TX=DEC.TX,TP=DEC.TP;
  const sm=u=>{u=clp(u,0,1);return u*u*(3-2*u)};
  const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
  const pv=y=>.42+(y-436)*(1.3-.42)/(540-436);
  const pathX=(y,u)=>{const v=(y-GY)/(540-GY);return lerp(TX-26+(210-TX+26)*v,TX+26+(430-TX-26)*v,u)};
  function cam(c,z,fx,fy){[z,fx,fy]=FX3.clampCam(z,fx,fy);c.save();c.translate(480,270);c.scale(z,z);c.translate(-fx,-fy)}
  const shade=(c,a)=>{if(a>0){c.fillStyle='rgba(2,8,6,'+a+')';c.fillRect(0,0,W,H)}};
  const lift=(c,a)=>{if(a>0){c.fillStyle='rgba(206,208,168,'+a+')';c.fillRect(0,0,W,H)}};
  const scene=(c,t,o)=>DEC.draw(c,t,Object.assign({noCortege:true,noVig:true},o||{}));
  const WARM=LB.cacheLayer(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,186,98,1)');g.addColorStop(.4,'rgba(255,186,98,.35)');g.addColorStop(1,'rgba(255,186,98,0)');c.fillStyle=g;c.fillRect(0,0,64,64)},{k:1});
  const warm=(c,x,y,r,a)=>{if(a<=0)return;c.globalAlpha=a;c.drawImage(WARM,x-r,y-r,2*r,2*r);c.globalAlpha=1};
  const MIST=LB.cacheLayer(128,40,c=>{const g=c.createRadialGradient(64,20,0,64,20,64);g.addColorStop(0,'rgba(178,198,164,1)');g.addColorStop(1,'rgba(178,198,164,0)');c.translate(64,20);c.scale(1,.31);c.translate(-64,-20);c.fillStyle=g;c.fillRect(0,-44,128,128)},{k:1});
  function mist(c,t,y,n,a,seed,sp){const r=rnd(seed);for(let i=0;i<n;i++){const w=160+r()*200,x=((r()*1400+t*(sp||4)*(.6+r()*.8))%1400)-220,yy=y+(r()-.5)*30;c.globalAlpha=a*(.6+r()*.5);c.drawImage(MIST,x-w/2,yy-w*.16,w,w*.32)}c.globalAlpha=1}
  function eyes(c,x,y,s,a,d){if(a<=.01)return;d=d||12;c.save();c.translate(x,y);c.scale(s,s);
    const g=c.createRadialGradient(0,0,0,0,0,16+d);g.addColorStop(0,'rgba(185,207,90,'+.3*a+')');g.addColorStop(1,'rgba(185,207,90,0)');c.fillStyle=g;c.fillRect(-16-d,-16-d,32+2*d,32+2*d);
    for(const sg of[-1,1]){c.save();c.translate(sg*d,0);c.scale(sg,1);c.rotate(.16);c.globalAlpha=Math.min(1,a*1.3);
      c.fillStyle='#b9cf5a';c.beginPath();c.moveTo(-8,2);c.quadraticCurveTo(0,-7,9,-3);c.quadraticCurveTo(2,5,-8,2);c.fill();
      c.fillStyle='#f4ffc4';c.beginPath();c.moveTo(-4,1);c.quadraticCurveTo(0,-3.5,4.5,-2);c.quadraticCurveTo(1,2,-4,1);c.fill();c.restore()}
    c.restore()}
  const WOOD=[[338,377,.5],[398,391,.42],[560,384,.5],[606,398,.55],[812,388,.5],[148,368,.42]];
  function veil(c,x,pose,t,o){c.fillStyle='rgba(0,0,0,.38)';c.beginPath();c.ellipse(x,GY+1,30,5,0,0,TAU);c.fill();return LB.drawWatcher(c,x,GY,pose,t,o||{})}
  const vill=(c,x,y,s,t,o,flip)=>{c.save();c.translate(x,0);if(flip)c.scale(-1,1);villageois(c,0,y,s,t,o);c.restore()};
  function sheaf(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,1,10,2.5,0,0,TAU);c.fill();c.strokeStyle='#b39f63';c.lineWidth=1.6;c.lineCap='round';
    for(let q=-3;q<=3;q++){c.beginPath();c.moveTo(q*1.2,0);c.lineTo(q*3.2,-22);c.stroke();c.fillStyle='#cdbb7c';c.beginPath();c.ellipse(q*3.2,-24,1.4,3,q*.15,0,TAU);c.fill()}
    c.strokeStyle='#6e5530';c.lineWidth=2;c.beginPath();c.moveTo(-5,-9);c.lineTo(5,-9);c.stroke();c.restore()}
  const LP={x:500,y:408,s:.85};
  function lanterne(c,lit,t){const {x,y,s}=LP;c.save();c.translate(x,y);c.scale(s,s);
    c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,71,14,3,0,0,TAU);c.fill();
    c.strokeStyle='#0d1410';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(0,-4);c.lineTo(0,70);c.stroke();c.strokeStyle=RIM(.3);c.lineWidth=1.2;c.beginPath();c.moveTo(1.8,-2);c.lineTo(1.8,70);c.stroke();
    c.fillStyle='#3e3018';c.beginPath();c.moveTo(-12,6);c.lineTo(0,-12);c.lineTo(12,6);c.closePath();c.fill();c.fillStyle='#6a5428';c.beginPath();c.moveTo(12,6);c.lineTo(0,-12);c.lineTo(2,6);c.closePath();c.fill();
    c.fillStyle=lit>0?'rgba(255,214,140,'+(.35+.55*lit)+')':'#0c1612';c.fillRect(-9,6,18,30);
    c.strokeStyle='#5a4622';c.lineWidth=1.8;c.strokeRect(-9,6,18,30);c.beginPath();c.moveTo(0,6);c.lineTo(0,36);c.stroke();c.strokeStyle=RIM(.35);c.lineWidth=1;c.beginPath();c.moveTo(9,6);c.lineTo(9,36);c.stroke();
    c.fillStyle='#3e3018';c.fillRect(-11,36,22,5);
    if(lit>0){const f=.85+.15*Math.sin(t*14);c.fillStyle='rgba(255,236,190,'+lit+')';c.beginPath();c.ellipse(0,24,3.2,8.5*f*lit,0,0,TAU);c.fill()}
    c.restore();if(lit>0)warm(c,x,y+21*s,34,.55*lit)}
  const ring=(c,x,y,r,rgb,a,lw,sy)=>{if(a<=0)return;c.save();c.translate(x,y);c.scale(1,sy||1);c.strokeStyle='rgba('+rgb+','+a+')';c.lineWidth=lw||2;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.restore()};
  function sonneur(c,x,y,s,t,o){o=o||{};const ph=t*3.1;c.save();c.translate(x,y);c.scale(s,s);
    c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(2,1,24,4,0,0,TAU);c.fill();
    c.fillStyle='#120d08';c.beginPath();c.moveTo(-16,0);c.lineTo(-14,-9);c.lineTo(14,-9);c.lineTo(17,0);c.fill();c.fillStyle='#241a10';c.fillRect(-14,-10,28,2.4);
    c.fillStyle='#09110d';c.beginPath();c.moveTo(-15,-9);c.quadraticCurveTo(-18,-26,-9,-38);c.lineTo(10,-38);c.quadraticCurveTo(20,-24,18,-9);c.closePath();c.fill();
    c.fillStyle='#16241d';c.beginPath();c.moveTo(-15,-9);c.quadraticCurveTo(-18,-26,-9,-38);c.lineTo(-5,-37);c.quadraticCurveTo(-11,-24,-9,-9);c.fill();
    c.strokeStyle=RIM(.45);c.lineWidth=1;c.beginPath();c.moveTo(-15,-9);c.quadraticCurveTo(-18,-26,-9,-38);c.stroke();
    c.save();c.translate(-1,-44);c.rotate(-.12+.04*Math.sin(ph*.5));
    c.fillStyle='#070d0a';c.beginPath();c.moveTo(-9,4);c.quadraticCurveTo(-13,-8,-3,-14);c.quadraticCurveTo(9,-14,11,-3);c.quadraticCurveTo(12,4,5,7);c.closePath();c.fill();
    c.fillStyle='#8a6c52';c.beginPath();c.moveTo(-9,-1);c.quadraticCurveTo(-11,3,-7,6);c.quadraticCurveTo(-3,7,-1,3);c.quadraticCurveTo(-3,-1,-9,-1);c.fill();
    c.fillStyle='#2e1a12';c.beginPath();c.ellipse(-6,3.4,2.2,1.2+1.5*(.5+.5*Math.sin(ph*2)),0,0,TAU);c.fill();
    c.strokeStyle=RIM(.5);c.lineWidth=.8;c.beginPath();c.moveTo(-10,-4);c.quadraticCurveTo(-11,-10,-3,-14);c.stroke();c.restore();
    const sw=Math.sin(ph*2)*.5,hx=-23,hy=-34;
    c.lineCap='round';c.strokeStyle='#070d0a';c.lineWidth=7;c.beginPath();c.moveTo(-6,-33);c.quadraticCurveTo(-18,-28,hx,hy);c.stroke();c.strokeStyle='#16241d';c.lineWidth=5;c.stroke();
    c.fillStyle='#8a6c52';c.beginPath();c.ellipse(hx,hy,2.6,2.2,0,0,TAU);c.fill();
    c.save();c.translate(hx,hy);c.rotate(sw);c.strokeStyle='#6a5428';c.lineWidth=1.2;c.beginPath();c.moveTo(0,0);c.lineTo(0,5);c.stroke();
    c.fillStyle='#8a6e32';c.beginPath();c.moveTo(-6,15);c.quadraticCurveTo(-6,6,0,5);c.quadraticCurveTo(6,6,6,15);c.closePath();c.fill();c.fillStyle='#c9a65e';c.beginPath();c.moveTo(-6,15);c.quadraticCurveTo(-6,6,0,5);c.lineTo(-1.5,15);c.fill();
    c.fillStyle='#2a1e0c';c.beginPath();c.arc(0,16,1.8,0,TAU);c.fill();c.restore();
    if(o.chime>0)for(let k=0;k<2;k++)ring(c,hx,hy+10,8+o.chime*22+k*8,'226,214,160',(1-o.chime)*.6,1.2);
    c.restore()}
  function notes(c,x,y,t,k){for(let n=0;n<5;n++){const u=((t/1.8)+n*.2)%1,nx=x+Math.sin(u*6+n)*19*k,ny=y-u*95*k;c.fillStyle='rgba(234,244,186,'+(.75*(1-u))+')';c.save();c.translate(nx,ny);c.scale(k,k);c.beginPath();c.ellipse(0,0,4.4,3.1,-.5,0,TAU);c.fill();c.fillRect(3.2,-15,1.6,15);c.restore()}}
  const SON={x:912,y:GY+52,s:1.45};
  function bellRoots(c,t){const a=TP(TX-11,-150),b=TP(TX+11,-150);c.lineCap='round';
    for(let i=0;i<5;i++){const x0=lerp(a[0],b[0],i/4),y0=a[1]-6,len=46+((i*37)%5)*9,sw=Math.sin(t*.7+i)*1.6,pts=[];for(let s=0;s<=8;s++){const u=s/8;pts.push([x0+sw*u*u+Math.sin(u*3+i)*3,y0+u*len])}
      const A=[],B=[];pts.forEach((p,s)=>{const w=(6.5-s*.6)/2;A.push([p[0]-w,p[1]]);B.push([p[0]+w,p[1]])});c.fillStyle='#08120d';c.beginPath();A.concat(B.slice().reverse()).forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();
      c.strokeStyle=RIM(.28);c.lineWidth=.8;c.beginPath();B.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}}
  return{GY,VX,RIM,MOON,TX,TP,sm,pv,pathX,cam,shade,lift,scene,warm,mist,eyes,WOOD,veil,vill,sheaf,LP,lanterne,ring,sonneur,notes,SON,bellRoots};
})();
