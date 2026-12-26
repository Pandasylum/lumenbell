/* ---------- scène du menu : la salle sous la tour (planche validée docs/planches/menus-c5-c7.html ; sources src-menus-c5-c7/commun.js et scene5.js) ----------
   Le jour gris tombe par la voûte crevée et joue le rôle de la lune : la cagoule de fer du Désenchaîné s'y découpe, ses deux fentes pâles s'ouvrent et se ferment.
   Au fond du couloir, une ombre courbée et sa petite lanterne blanche : L'Argenté veille. On devine le duo, rien de plus. */
const M5_T={y:412,geant:{x:796,y:574,s:1.05,fond:'#0e1117',rive:'#dfe6ea',t:1.7},vieux:{x:296,y:347,s:.36,lan:[270.7,286]},cendre:'176,182,190'};
LB.menuScene('mScene',A=>{const G=M5_T.geant,O=M5_T.vieux;let x=168,tete=null,vieux=null,br=null,nuit_=null,jour=null,salle=null;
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
  const respire=t=>Math.sin(t*.7)*2.6;
  function geant(c,t,R){c.save();c.globalCompositeOperation='screen';c.globalAlpha=.85+.15*Math.sin(t*.23);c.drawImage(jour,470,-60,560,520);c.restore();A.pose(tete,Math.sin(t*.31)*1.6,respire(t));
    for(const [y,a,v,s] of [[262,.5,5,3],[300,.7,-4,11]])A.file(br,R?0:t,y,v,3,a,s);
    const o=R?1:A.oeil(t);if(o<.02)return;c.save();c.translate(G.x+Math.sin(t*.31)*1.6,G.y+respire(t));c.scale(G.s,G.s);c.translate(-56,-306);c.rotate(-.04);c.scale(.94,.94);
    for(const E of [[[-57,-37],[-42,-30],[-43,-26.5],[-56,-32]],[[-24,-29],[9,-40.5],[8,-36],[-17,-25.5]]]){const my=E.reduce((a,z)=>a+z[1],0)/4,q=E.map(z=>[z[0],my+(z[1]-my)*(.1+.9*o)]),mx=E.reduce((a,z)=>a+z[0],0)/4;
      LB.da.glow(c,mx,my,34,'224,236,246',.8*o);c.globalAlpha=o;c.fillStyle='#f4f8fa';c.beginPath();q.forEach((z,i)=>i?c.lineTo(...z):c.moveTo(...z));c.fill();c.globalAlpha=1}
    c.restore()}
  const rends=e=>{if(e)LB.mem.zero(e.e||e)};
  return{max:160,
    build(){x=place(A);salle=S1.salle(600);const vu=DZ.casse;DZ.casse=0;   /* L'Argenté n'est pas encore blessé */
      br=A.brume(M5_T.cendre,3,420,70,14,.34);nuit_=nuit('8,10,14',.62);
      jour=LB.cacheLayer(560,520,c=>{const g=c.createRadialGradient(280,250,20,280,250,255);g.addColorStop(0,'rgba(206,216,224,.62)');g.addColorStop(.5,'rgba(186,198,208,.34)');g.addColorStop(1,'rgba(150,162,174,0)');c.fillStyle=g;c.fillRect(0,0,560,520)},{k:.5});   /* le jour gris derrière la cagoule : la lune de ce menu */
      tete=ombre(A,c=>DZ.draw(c,G.x,G.y,G.t,{s:G.s,oeil:0}),{x0:470,x1:1130,y0:60,y1:540,fond:G.fond,rive:G.rive,dx:-1.2,dy:1.8,a:.12,mat:.16,masque:[degrade(0,236,0,344,[[0,1],[.4,.66],[.75,.2],[1,0]])]});
      vieux=ombre(A,c=>AG.draw(c,O.x,O.y,1,{s:O.s,neuf:1}),{x0:220,x1:370,y0:230,y1:360,k:3,fond:'#1a1d22',rive:'#eef2f4',dx:-.5,dy:.6,a:.1,mat:.12,masque:[degrade(0,318,0,350,[[0,1],[1,.0]])]});DZ.casse=vu},
    libere(){[nuit_,jour,...(salle?[salle.F,salle.M2,salle.A]:[])].forEach(rends);tete=vieux=br=nuit_=jour=salle=null},
    lent(c,t,R){c.save();c.translate(0,-LEVE);S1.dans(salle,()=>S1.arriere(c,t,0,{chaine:0,barre:0,main:0,geant:c=>{c.save();c.translate(0,24);geant(c,t,R);c.restore()}}));
      A.pose(vieux,0,0);
      {const p=O.lan,g=.8+.2*Math.sin(t*1.9)*Math.sin(t*.7+1);LB.da.glow(c,p[0],p[1],26,'240,246,255',.75*g);c.fillStyle='#ffffff';c.beginPath();c.ellipse(p[0],p[1],1.7,2.7,0,0,7);c.fill()}c.restore();c.drawImage(nuit_,0,0,960,540)},
    vif(c,t,R){veilleur(c,x,M5_T.y,t,R,'8,10,16');c.save();c.translate(0,-LEVE);S1.dans(salle,()=>S1.avant(c,t));c.restore()}}});
