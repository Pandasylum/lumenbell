/* ---------- planche des menus C5, C6, C7 : ce que les trois scènes partagent ----------
   Même recette que les menus des Chapitres I à IV : LB.menuScene (canvas à la forme de l'écran), décor validé, Veilleur du jeu à gauche,
   un seul fragment du boss dans l'ombre, ses yeux qui s'ouvrent et se ferment, le reste perdu dans la brume. Titre et boutons : LB.menu. */
const MENU7=(()=>{
  const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>{u=cl(u);return u*u*(3-2*u)},lp=(a,b,u)=>a+(b-a)*u;
  /* place du Veilleur : x 168 comme au C4, il s'écarte des boutons quand l'écran est large */
  const place=A=>168-146*Math.min(1,A.E/120);
  /* un personnage déjà validé, mis à l'ombre : son dessin garde un peu de matière, un filet de lumière sur le bord */
  function ombre(A,dessin,o){const v=A.calque(dessin,o),e=v.e,w=e.width,h=e.height,k=o.k||A.S;
    const plein=LB.vol.mk(w,h),p=plein.getContext('2d');p.drawImage(e,0,0);p.globalCompositeOperation='source-in';p.fillStyle='#000';p.fillRect(0,0,w,h);
    const s=A.lisere(plein,o.fond,o.rive,o.dx*k,o.dy*k,o.a),q=s.getContext('2d');q.globalCompositeOperation='source-atop';q.globalAlpha=o.mat||.1;q.drawImage(e,0,0);q.globalAlpha=1;
    q.globalCompositeOperation='destination-in';q.scale(k,k);q.translate(-v.x,-v.y);(o.masque||[]).forEach(f=>{q.fillStyle=f(q);q.fillRect(v.x,v.y,v.w,v.h)});
    LB.mem.zero(plein);LB.mem.zero(e);return{...v,e:s,bx:LB.vol.decoupe(s)}}
  const degrade=(x0,y0,x1,y1,L)=>q=>{const g=q.createLinearGradient(x0,y0,x1,y1);L.forEach(([u,a])=>g.addColorStop(u,`rgba(0,0,0,${a})`));return g};
  /* nuit douce derrière le titre, comme aux autres chapitres */
  const nuit=(rgb,a)=>LB.cacheLayer(480,270,c=>{const g=c.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.translate(240,100);c.scale(170,86);c.fillStyle=g;c.fillRect(-1,-1,2,2)},{k:.5});
  /* le décor remonte de LEVE : la rencontre du mur et du sol passe derrière lui, il pose les pieds sur la dalle comme en jeu */
  const LEVE=44;
  function veilleur(c,x,y,t,R,rgb){
    /* sa lanterne éclaire la dalle où il se tient */c.save();c.globalCompositeOperation='screen';c.translate(x+30,y+4);c.scale(104,17);{const g=c.createRadialGradient(0,0,0,0,0,1),a=.3+.03*Math.sin(t*1.3);g.addColorStop(0,`rgba(255,196,104,${a})`);g.addColorStop(.5,`rgba(255,180,90,${a*.4})`);g.addColorStop(1,'rgba(255,180,90,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2)}c.restore();
    c.fillStyle=`rgba(${rgb},.36)`;c.beginPath();c.moveTo(x-20,y);c.quadraticCurveTo(x,y-5,x+20,y);c.lineTo(x-24,y+40);c.quadraticCurveTo(x-44,y+46,x-62,y+40);c.closePath();c.fill();
    LB.watcherShadow(c,x,y);LB.drawWatcher(c,x,y,'idle',t,{glow:.45,breath:!R})}
  return{cl,ez,lp,place,ombre,degrade,nuit,veilleur,LEVE}})();
