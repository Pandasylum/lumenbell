/* ---------- Chapitre VI · The Breach : le rempart sous la grande lune (planche c6-decors, phase II) ----------
   La tête cornue de Nocthrys monte devant la lune, à l'ombre ; ses deux yeux violets s'ouvrent, se ferment. Ni Vharos, ni cavalier, ni ailes : rien de la fin du chapitre. */
const M6_T={y:412,tete:{x:704,y:212,k:.92,fond:'#0f0820',rive:'#d9b4ff'}};
LB.menuScene('mScene',A=>{const {cl,ez,lp,ombre,degrade}=MENU7,B=M6_T.tete;let x=168,tete=null,br=null,nuit=null;
  VH.init();NO.init();MO.init();D6.init();P6.init();FACE6.init();
  const flot=t=>[Math.sin(t*.27)*7,Math.sin(t*.52)*5],pen=t=>.035*Math.sin(t*.33);
  function bete(c,t,R){const [dx,dy]=flot(t);c.save();c.translate(B.x+dx,B.y+dy);c.rotate(pen(t));c.translate(-B.x,-B.y);A.pose(tete,0,0);
    const o=R?1:A.oeil(t);if(o>.02){c.translate(B.x,B.y);c.scale(B.k,B.k);for(const s of [-1,1]){LB.da.glow(c,s*33,-4,46,'176,104,255',.6*o);c.globalAlpha=o;c.save();c.translate(s*33,-3);c.scale(1,.12+.88*o);c.translate(-s*33,3);
        for(const [P,f] of [[[[18,6],[27,-4],[45,-16],[46,-9],[36,3],[24,9]],'#b26cff'],[[[22,4],[29,-3],[43,-13],[42,-7],[34,2]],'#f4e4ff']]){c.fillStyle=f;c.beginPath();P.forEach((p,i)=>i?c.lineTo(s*p[0],p[1]):c.moveTo(s*p[0],p[1]));c.fill()}c.restore();c.globalAlpha=1}}
    c.restore();for(const [y,a,v,s] of [[222,.75,6,3],[268,.8,-5,12],[304,.8,7,23]])A.file(br,R?0:t,y,v,3,a,s)}
  return{max:160,
    build(){x=MENU7.place(A);br=A.brume('150,104,190',3,420,70,14,.36);nuit=MENU7.nuit('14,6,34',.55);
      tete=ombre(A,c=>{c.translate(B.x,B.y);c.scale(B.k,B.k);c.fillStyle='#07030e';c.beginPath();c.ellipse(0,8,56,58,0,0,7);c.fill();/* fond des orbites : paupières closes, rien ne passe à travers */FACE6.tete(c,.04,0,0)},{x0:B.x-230,x1:B.x+230,y0:0,y1:400,fond:B.fond,rive:B.rive,dx:1,dy:2,a:.2,mat:.1,masque:[degrade(0,B.y+6,0,B.y+66,[[0,1],[1,0]])]})},
    libere(){tete=br=nuit=null},
    lent(c,t,R){c.save();P6.cam(c,1,480,270+MENU7.LEVE,1);P6.rempart(c,t,{lev:0,vide:()=>{c.save();c.translate(0,24);bete(c,t,R);c.restore()}});c.restore();c.drawImage(nuit,0,0,960,540)},
    vif(c,t,R){MENU7.veilleur(c,x,M6_T.y,t,R,'14,8,34');D6.poussiere(c,t,26,{vx:1.5});P6.bokeh(c,t,7,.6,'206,160,255',7)}}});
