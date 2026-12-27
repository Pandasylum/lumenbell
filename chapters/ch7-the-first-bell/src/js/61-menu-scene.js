/* ---------- scène du menu : BLOCS GRIS, à remplacer par la planche validée (même composition partout : Veilleur à gauche, lune à droite ; référence docs/planches/hub-menus.html) ---------- */
LB.menuScene('mScene',A=>{const {lg,css,crete,lune}=LB.vol,L=[742,170,90],SOL=432;let fond=null,x=168;
  return{build(){const g=-A.E-20,w=W+2*A.E+40;x=168-146*Math.min(1,A.E/120);   /* écran large : le Veilleur s'écarte des boutons */
      fond=A.calque(c=>{c.fillStyle=lg(c,0,0,0,H,[[0,'#161c2b'],[1,'#3d475c']]);c.fillRect(g,0,w,H);lune(c,...L,['#eef2f8','#c3cbd9','#8791a5','#5b6579'],9);
      crete(c,g,g+w,350,40,7,['#141926','#1e2534','#2b3446','#3a4559','#57647c','#8b98b0'],L[0],SOL+10);c.fillStyle=lg(c,0,SOL,0,H,[[0,'#313a4c'],[1,'#10141d']]);c.fillRect(g,SOL,w,H-SOL)})},
    libere(){fond=null},
    draw(c,t,R){A.pose(fond);LB.watcherShadow(c,x,SOL+20);LB.drawWatcher(c,x,SOL+20,'idle',t,{glow:.45,breath:!R})}}});
