/* ---------- Chapitre V · Ashen Vigil : la salle sous la tour (planche c5-decors, phase I) ----------
   Le jour gris tombe par la voûte crevée et joue le rôle de la lune : la cagoule de fer du Désenchaîné s'y découpe, ses deux fentes pâles s'ouvrent et se ferment.
   Au fond du couloir, une ombre courbée et sa petite lanterne blanche : L'Argenté veille. On devine le duo, rien de plus. */
const M5_T={y:412,geant:{x:796,y:574,s:1.05,fond:'#0e1117',rive:'#dfe6ea',t:1.7},vieux:{x:296,y:347,s:.36,lan:[270.7,286]},cendre:'176,182,190'};
LB.menuScene('mScene',A=>{const {cl,ez,lp,ombre,degrade}=MENU7,G=M5_T.geant,O=M5_T.vieux;let x=168,tete=null,vieux=null,br=null,nuit=null,jour=null;
  DZ.init();AG.init();S1.init();
  const respire=t=>Math.sin(t*.7)*2.6;
  function geant(c,t,R){c.save();c.globalCompositeOperation='screen';c.globalAlpha=.85+.15*Math.sin(t*.23);c.drawImage(jour,470,-60,560,520);c.restore();A.pose(tete,Math.sin(t*.31)*1.6,respire(t));
    for(const [y,a,v,s] of [[262,.5,5,3],[300,.7,-4,11]])A.file(br,R?0:t,y,v,3,a,s);
    const o=R?1:A.oeil(t);if(o<.02)return;c.save();c.translate(G.x+Math.sin(t*.31)*1.6,G.y+respire(t));c.scale(G.s,G.s);c.translate(-56,-306);c.rotate(-.04);c.scale(.94,.94);
    for(const E of [[[-57,-37],[-42,-30],[-43,-26.5],[-56,-32]],[[-24,-29],[9,-40.5],[8,-36],[-17,-25.5]]]){const my=E.reduce((a,z)=>a+z[1],0)/4,q=E.map(z=>[z[0],my+(z[1]-my)*(.1+.9*o)]),mx=E.reduce((a,z)=>a+z[0],0)/4;
      LB.da.glow(c,mx,my,34,'224,236,246',.8*o);c.globalAlpha=o;c.fillStyle='#f4f8fa';c.beginPath();q.forEach((z,i)=>i?c.lineTo(...z):c.moveTo(...z));c.fill();c.globalAlpha=1}
    c.restore()}
  return{max:160,
    build(){x=MENU7.place(A);br=A.brume(M5_T.cendre,3,420,70,14,.34);nuit=MENU7.nuit('8,10,14',.62);
      jour=LB.cacheLayer(560,520,c=>{const g=c.createRadialGradient(280,250,20,280,250,255);g.addColorStop(0,'rgba(206,216,224,.62)');g.addColorStop(.5,'rgba(186,198,208,.34)');g.addColorStop(1,'rgba(150,162,174,0)');c.fillStyle=g;c.fillRect(0,0,560,520)},{k:.5});   /* le jour gris derrière la cagoule : la lune de ce menu */
      tete=ombre(A,c=>DZ.draw(c,G.x,G.y,G.t,{s:G.s,oeil:0}),{x0:470,x1:1130,y0:60,y1:540,fond:G.fond,rive:G.rive,dx:-1.2,dy:1.8,a:.12,mat:.16,masque:[degrade(0,250,0,372,[[0,1],[.45,.6],[1,0]])]});
      vieux=ombre(A,c=>AG.draw(c,O.x,O.y,1,{s:O.s}),{x0:220,x1:370,y0:230,y1:360,k:3,fond:'#1a1d22',rive:'#eef2f4',dx:-.5,dy:.6,a:.1,mat:.12,masque:[degrade(0,318,0,350,[[0,1],[1,.0]])]})},
    libere(){tete=vieux=br=nuit=jour=null},
    lent(c,t,R){c.save();c.translate(0,-MENU7.LEVE);S1.arriere(c,t,0,{chaine:0,barre:0,main:0,geant:c=>{c.save();c.translate(0,24);geant(c,t,R);c.restore()}});
      A.pose(vieux,0,0);{const p=O.lan,g=.8+.2*Math.sin(t*1.9)*Math.sin(t*.7+1);LB.da.glow(c,p[0],p[1],26,'240,246,255',.75*g);c.fillStyle='#ffffff';c.beginPath();c.ellipse(p[0],p[1],1.7,2.7,0,0,7);c.fill()}c.restore();c.drawImage(nuit,0,0,960,540)},
    vif(c,t,R){MENU7.veilleur(c,x,M5_T.y,t,R,'8,10,16');c.save();c.translate(0,-MENU7.LEVE);S1.avant(c,t);c.restore()}}});
