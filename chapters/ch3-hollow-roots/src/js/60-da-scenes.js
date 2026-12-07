/* ---------- aides de dessin communes au menu, à l'intro et à l'outro du C3 (maquette validée le 7 déc. 2026 : docs/planches/c3-menu-intro-outro.html) ----------
   Tout est calculé au dessin, aucun Math.random (rng à graine). Les gros calques (ramure) sont faits une fois par le menu. Pas de ctx.filter (absent de Safari) : flou par réductions puis agrandissements, comme au C2. */
const FX3=(()=>{
  const sm=u=>{u=cl(u,0,1);return u*u*(3-2*u)};
  const GYW=432;                                   /* sol du décor (H*.8) */
  function glow(c,x,y,r,rgb,a){if(a<=0||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
  const clampCam=(z,fx,fy)=>[z,cl(fx,480/z,W-480/z),cl(fy,270/z,H-270/z)];
  function cam(c,z,fx,fy){c.save();c.translate(480,270);c.scale(z,z);c.translate(-fx,-fy)}
  const tone=(c,col)=>{c.fillStyle=col;c.fillRect(0,0,W,H)};
  function vig(c,a){const g=c.createRadialGradient(480,270,200,480,270,620);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+a+')');c.fillStyle=g;c.fillRect(0,0,W,H)}
  /* bancs de brume : un sprite par couleur, posé en dérive (méthode du menu du C2) */
  const SPR={};
  function sprite(rgb){let e=SPR[rgb];if(e)return e;e=document.createElement('canvas');e.width=256;e.height=70;const x=e.getContext('2d');x.setTransform(1,0,0,.27,128,35);
    const g=x.createRadialGradient(0,0,0,0,0,128);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.fillRect(-128,-130,256,260);return SPR[rgb]=e}
  function mist(c,t,y,n,rgb,a,seed,sp){const r=rng(seed),e=sprite(rgb);c.save();for(let i=0;i<n;i++){const w=140+r()*160,px=((r()*1500+t*(sp||4)*(.6+r()*.8))%1500)-270,py=y+(r()-.5)*40;c.globalAlpha=Math.min(1,a*(.6+r()*.5));c.drawImage(e,px-w,py-w*.27,2*w,2*w*.27*1.0)}c.restore()}
  function motes(c,t,n,seed,rgb,a,yTop,yBot){const r=rng(seed),hh=yBot-yTop;for(let i=0;i<n;i++){const x=(r()*W+t*(4+r()*8))%W,y=yTop+((r()*hh+Math.sin(t*.6+i)*14)+hh*4)%hh,f=.4+.6*Math.sin(t*1.7+i*2.3)**2;c.fillStyle='rgba('+rgb+','+a*f+')';c.beginPath();c.arc(x,y,1.2+r()*1.4,0,7);c.fill()}}
  /* yeux d'égaré / du cerf : fente en amande, cœur pâle, halo vert-jaune (même couleur que les égarés) */
  function eyes(c,x,y,s,a,d,tilt){if(a<=.01)return;c.save();c.translate(x,y);c.scale(s,s);c.globalCompositeOperation='screen';
    glow(c,0,0,46,'185,207,90',.5*a);
    for(const sg of[-1,1]){c.save();c.translate(sg*(d||16),0);c.scale(sg,1);c.rotate(tilt==null?.16:tilt);c.globalAlpha=Math.min(1,a*1.3);
      c.fillStyle='#b9cf5a';c.beginPath();c.moveTo(-9,2);c.quadraticCurveTo(0,-8,10,-3);c.quadraticCurveTo(2,6,-9,2);c.fill();
      c.fillStyle='#f4ffc4';c.beginPath();c.moveTo(-5,1);c.quadraticCurveTo(0,-4,5,-2);c.quadraticCurveTo(1,2,-5,1);c.fill();c.restore()}
    c.restore()}
  /* clignement irrégulier : le cycle du Chapitre I, repris au Chapitre II */
  const CYC=[[5.2,1.4],[2.6,.9],[7.8,2.2],[3.4,.6],[4.4,1.8],[2.1,1.1]],CL=CYC.reduce((s,[a,b])=>s+a+b,0);
  function oeil(t,M,Dn){M=M||1.1;Dn=Dn||.9;t=((t%CL)+CL)%CL;for(const[on,off]of CYC){if(t<on)return t<M&&on>M?sm(t/M):1;t-=on;if(t<off)return t<Dn?1-sm(t/Dn):0;t-=off}return 1}
  function ringW(c,x,y,r,rgb,a,lw,sy){if(a<=0)return;c.save();c.translate(x,y);c.scale(1,sy||1);c.strokeStyle='rgba('+rgb+','+a+')';c.lineWidth=lw||3;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.restore()}
  function note(c,x,y,s,a,rot){c.save();c.translate(x,y);c.rotate(rot||-.2);c.scale(s,s);c.globalAlpha=a;c.fillStyle='#e9f6b0';c.beginPath();c.ellipse(0,0,4.6,3.2,-.4,0,7);c.fill();c.fillRect(3.2,-16,1.7,16);c.beginPath();c.moveTo(4.9,-16);c.quadraticCurveTo(10,-12,8,-6);c.quadraticCurveTo(8,-11,4.9,-12);c.fill();c.restore()}
  /* la lanterne de la tour (cage de laiton, verre) : éteinte, allumée, ou en givre (ice) ; nopole = suspendue */
  function lantern(c,x,y,s,lit,t,ice,nopole){const G=ice?'150,210,255':'255,214,120',GL=ice?'rgba(170,215,255,':'rgba(255,226,140,',FL=ice?'rgba(235,248,255,':'rgba(255,252,220,';
    c.save();c.translate(x,y);c.scale(s,s);
    if(!nopole){c.strokeStyle='#1a120a';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(0,-4);c.lineTo(0,70);c.stroke();c.strokeStyle='#4a3a22';c.lineWidth=2;c.beginPath();c.moveTo(-1,-3);c.lineTo(-1,70);c.stroke()}
    if(lit>0)glow(c,0,22,110,G,.55*lit);
    c.fillStyle='#6a4e24';c.beginPath();c.moveTo(-12,6);c.lineTo(0,-12);c.lineTo(12,6);c.closePath();c.fill();c.fillStyle='#a98340';c.beginPath();c.moveTo(-12,6);c.lineTo(0,-12);c.lineTo(-2,6);c.closePath();c.fill();
    c.fillStyle=lit>0?GL+(.55+.4*lit)+')':'#101c18';c.fillRect(-9,6,18,30);
    c.strokeStyle='#8a6a30';c.lineWidth=1.8;c.strokeRect(-9,6,18,30);c.beginPath();c.moveTo(0,6);c.lineTo(0,36);c.stroke();
    c.fillStyle='#6a4e24';c.fillRect(-11,36,22,5);
    if(lit>0){const f=.85+.15*Math.sin(t*14);c.fillStyle=FL+lit+')';c.beginPath();c.ellipse(0,24,3.4,9*f*lit,0,0,7);c.fill()}
    c.restore()}
  /* flou sans ctx.filter : réductions puis agrandissements lissés, par moitiés (méthode du Chapitre I et du Chapitre II) */
  const mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
  function blur(src,r){const CW=src.width,CH=src.height;let w=CW,h=CH,e=src;const t=Math.max(1,Math.round(r)),pas=[];
    for(let k=1;k<t;k*=2){w=Math.max(8,Math.round(w/2));h=Math.max(8,Math.round(h/2));pas.push([w,h])}
    pas.forEach(([a,b])=>{const n=mk(a,b),x=n.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(e,0,0,a,b);e=n});
    for(let i=pas.length-2;i>=-1;i--){const a=i<0?CW:pas[i][0],b=i<0?CH:pas[i][1],n=mk(a,b),x=n.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(e,0,0,a,b);e=n}
    return e}
  return{sm,GYW,glow,clampCam,cam,tone,vig,mist,motes,eyes,oeil,ringW,note,lantern,blur,mk}
})();
