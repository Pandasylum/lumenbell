/* ---------- LB.impact : le coup porté des contres simples (commun à la série ; planche c3-contres v2 validée, 13 déc. 2026) ----------
   Un contre qui touche s'arrête un instant (arrêt sur image), l'écran tremble, un éclair bref, une étoile d'ambre à douze branches, deux ondes et des éclats
   (bois sombre et ambre) qui retombent. Aplats seulement : ni dégradé, ni halo. Les rages et les ultimes gardent leur foudre (26-foudre.js).
   T : réglages. stop(d) : arrêt sur image de d s (temps réel ; la boucle du chapitre ne fait pas avancer son horloge tant que hold(dt) répond vrai).
   draw(c, d, p, k, seed) : l'étoile, les ondes et les éclats, d = secondes depuis le coup, p = point, k = taille (1 coup plein, .4 écho).
   shake(d, k) : secousse à ajouter à celle du chapitre ; flash(d, k) : opacité de l'éclair (voile clair plein écran, au plus T.flashMax). ---------- */
LB.impact=(()=>{
  const T={stop:.09,shake:11,flash:.3,flashMax:.5,star:96,life:.8,starLife:.38,shards:22};
  let left=0;
  const bmp=(d,a,b)=>d<0||d>b?0:d<a?d/a:1-(d-a)/(b-a);
  const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
  function star(c,x,y,r,n,rot,col,k){if(r<=1)return;c.fillStyle=col;c.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,q=i%2?r*k:r*(i%4?1:.7);i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fill()}
  function draw(c,d,p,k,seed){if(d<0||d>T.life)return;k=k||1;
    if(d<T.starLife){const v=d/T.starLife;star(c,p[0],p[1],T.star*k*(1-v*.6),12,.2,'rgba(255,190,80,'+(.85*(1-v))+')',.32);star(c,p[0],p[1],T.star*k*.55*(1-v),12,.45,'rgba(255,236,170,'+(1-v)+')',.34);star(c,p[0],p[1],T.star*k*.22*(1-v),4,.2,'#fffbea',.3)}
    for(let i=0;i<2;i++){const q=Math.min(1,Math.max(0,(d-i*.08)/.5));if(q>0&&q<1){c.strokeStyle='rgba(255,226,150,'+(1-q)+')';c.lineWidth=(7-i*3)*(1-q)+1;c.beginPath();c.ellipse(p[0],p[1],(30+150*q)*k,(20+90*q)*k,0,0,Math.PI*2);c.stroke()}}
    const r=rnd(311+(seed||0)*17);for(let i=0;i<T.shards*k;i++){const a=r()*Math.PI*2,v=(220+r()*300)*k,x=p[0]+Math.cos(a)*v*d,y=p[1]+Math.sin(a)*v*d*.8+520*d*d,z=(3+r()*6)*(1-d/T.life);
      c.fillStyle=i%3?(i%2?'#1e2116':'#3a2b19'):(i%2?'#ffd27a':'#fffbea');c.beginPath();c.moveTo(x+z,y);c.lineTo(x-z*.6,y+z*.7);c.lineTo(x-z*.4,y-z*.8);c.fill()}}
  return{T,draw,star,
    shake:(d,k)=>bmp(d,.02,.45)*T.shake*(k||1),
    flash:(d,k)=>bmp(d,.015,.12)*T.flash*(k||1),
    stop:d=>{left=Math.max(left,d==null?T.stop:d)},
    hold:dt=>{if(left<=0)return false;left-=dt;return true}}})();
