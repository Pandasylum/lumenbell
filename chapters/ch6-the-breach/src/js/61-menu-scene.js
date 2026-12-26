/* ---------- scène du menu : le rempart sous la grande lune (planche validée docs/planches/menus-c5-c7.html, décision 2026-12-25-menus-c5-c7.md) ----------
   La tête cornue de Nocthrys monte devant la lune, à l'ombre ; ses deux yeux violets s'ouvrent, se ferment. Ni Vharos, ni cavalier, ni ailes : rien de la fin du chapitre.
   Le décor remonte (C6.films.menu.leve) : la rencontre du mur et du sol passe derrière le Veilleur, il pose les pieds sur la dalle comme en jeu. */
const MENU_T={y:412,tete:{x:704,y:212,k:.92,fond:'#0f0820',rive:'#d9b4ff'},flot:[[.27,7],[.52,5]],pen:[.33,.035],brume:[[222,.75,6,3],[268,.8,-5,12],[304,.8,7,23]]};
LB.menuScene('mScene',A=>{const B=MENU_T.tete,D=C6.films.menu,PAUP=[[[[18,6],[27,-4],[45,-16],[46,-9],[36,3],[24,9]],'#b26cff'],[[[22,4],[29,-3],[43,-13],[42,-7],[34,2]],'#f4e4ff']];let x=168,tete=null,br=null,nuit=null;
  const onde=([v,a],t)=>a*Math.sin(t*v);
  /* un personnage du jeu mis à l'ombre : son dessin garde un peu de matière, un filet de lumière sur le bord, le bas se perd dans la brume */
  function ombre(dessin,o){const v=A.calque(dessin,o),e=v.e,w=e.width,h=e.height,k=A.S,plein=LB.vol.mk(w,h),p=plein.getContext('2d');p.drawImage(e,0,0);p.globalCompositeOperation='source-in';p.fillStyle='#000';p.fillRect(0,0,w,h);
    const s=A.lisere(plein,o.fond,o.rive,o.dx*k,o.dy*k,o.a),q=s.getContext('2d');q.globalCompositeOperation='source-atop';q.globalAlpha=o.mat;q.drawImage(e,0,0);q.globalAlpha=1;
    q.globalCompositeOperation='destination-in';q.scale(k,k);q.translate(-v.x,-v.y);const g=q.createLinearGradient(0,o.perd[0],0,o.perd[1]);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(v.x,v.y,v.w,v.h);
    LB.mem.zero(plein);LB.mem.zero(e);return{...v,e:s,bx:LB.vol.decoupe(s)}}
  function bete(c,t,R){c.save();c.translate(B.x+onde(MENU_T.flot[0],t),B.y+onde(MENU_T.flot[1],t));c.rotate(onde(MENU_T.pen,t));c.translate(-B.x,-B.y);A.pose(tete,0,0);
    const o=R?1:A.oeil(t);if(o>.02){c.translate(B.x,B.y);c.scale(B.k,B.k);for(const s of [-1,1]){LB.da.glow(c,s*33,-4,46,'176,104,255',.6*o);c.globalAlpha=o;c.save();c.translate(s*33,-3);c.scale(1,.12+.88*o);c.translate(-s*33,3);
      for(const [P,f] of PAUP){c.fillStyle=f;c.beginPath();P.forEach((p,i)=>i?c.lineTo(s*p[0],p[1]):c.moveTo(s*p[0],p[1]));c.fill()}c.restore();c.globalAlpha=1}}
    c.restore();for(const [y,a,v,s] of MENU_T.brume)A.file(br,R?0:t,y,v,3,a,s)}
  /* sa lanterne éclaire la dalle où il se tient ; son ombre vient vers nous */
  function veilleur(c,y,t,R){c.save();c.globalCompositeOperation='screen';c.translate(x+30,y+4);c.scale(104,17);const g=c.createRadialGradient(0,0,0,0,0,1),a=.3+.03*Math.sin(t*1.3);g.addColorStop(0,`rgba(255,196,104,${a})`);g.addColorStop(.5,`rgba(255,180,90,${a*.4})`);g.addColorStop(1,'rgba(255,180,90,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
    c.fillStyle='rgba(14,8,34,.36)';c.beginPath();c.moveTo(x-20,y);c.quadraticCurveTo(x,y-5,x+20,y);c.lineTo(x-24,y+40);c.quadraticCurveTo(x-44,y+46,x-62,y+40);c.closePath();c.fill();LB.watcherShadow(c,x,y);LB.drawWatcher(c,x,y,'idle',t,{glow:.45,breath:!R})}
  return{max:160,
    build(){x=168-146*Math.min(1,A.E/120);   /* écran large : le Veilleur s'écarte des boutons */
      br=A.brume('150,104,190',3,420,70,14,.36);nuit=LB.cacheLayer(480,270,c=>{const g=c.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,'rgba(14,6,34,.55)');g.addColorStop(1,'rgba(14,6,34,0)');c.translate(240,100);c.scale(170,86);c.fillStyle=g;c.fillRect(-1,-1,2,2)},{k:.5});
      D.cuit();tete=ombre(c=>{c.translate(B.x,B.y);c.scale(B.k,B.k);c.fillStyle='#07030e';c.beginPath();c.ellipse(0,8,56,58,0,0,7);c.fill();/* fond des orbites : paupières closes, rien ne passe à travers */C6.tete(c)},{x0:B.x-230,x1:B.x+230,y0:0,y1:400,fond:B.fond,rive:B.rive,dx:1,dy:2,a:.2,mat:.1,perd:[B.y+6,B.y+66]})},
    libere(){tete=br=null;LB.mem.zero(nuit);nuit=null;D.rend()},
    lent(c,t,R){D.peint(c,t,()=>{c.save();c.translate(0,24);bete(c,t,R);c.restore()});c.drawImage(nuit,0,0,960,540)},
    vif(c,t,R){veilleur(c,MENU_T.y,t,R);C6.D6.poussiere(c,t,26,{vx:1.5});D.bokeh(c,t,7,.6,'206,160,255',7)}}});
