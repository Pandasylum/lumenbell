/* ---------- Chapitre VII · The First Bell : le sommet (planche c7-sommet) ----------
   La grande cloche à demi dans la brume, la lune dans l'arche ; une vieille main fermée sur une chaîne. De l'homme, rien d'autre. Rien n'annonce ce que tient la chaîne. */
const M7_T={y:412,main:{x:768,y:236,s:3.3,fond:'#12173a',rive:'#f4ead8'}};
LB.menuScene('mScene',A=>{const {cl,ez,lp,ombre,degrade}=MENU7,G=M7_T.main;let x=168,main=null,dos=null,pend=null,br=null,nuit=null,sol=null,voile=null;
  PR.init();SL.init({ferme:1});
  return{max:160,
    build(){x=MENU7.place(A);br=A.brume('206,204,226',3,440,80,14,.4);nuit=MENU7.nuit('10,14,44',.5);
      /* la mer de nuages entre dans la salle par la droite : elle couvre la dalle et le bas de la chaîne */
      sol=A.calque(c=>{for(const [y,sd,z,al] of [[404,5,26,1],[440,9,30,1],[478,14,34,1]]){const n=LB.cacheLayer(620,150,q=>{q.translate(0,40);LB.vol.nuee(q,{w:620,h:110,z,R:['#26305f','#4c5890','#8791bd','#c0c1d6','#e9e0de','#fff8ec'],seed:sd,b:.4,lx:200,larg:520,dos:2,fond:'#46518a'});q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-in';const w=q.canvas.width,g=q.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.2,'rgba(0,0,0,.92)');g.addColorStop(1,'#000');q.fillStyle=g;q.fillRect(0,0,w,q.canvas.height)},{k:1.5});c.globalAlpha=al;c.drawImage(n,566,y-40,680,150)}c.globalAlpha=1},{x1:1246,y0:356});
      /* et la brume avale le bras à droite, la cloche en haut */
      voile=A.calque(c=>{const r=LB.vol.rn(23);for(const [n,x0,x1,y0,y1,q0,k,a] of [[22,912,985,96,262,44,.7,.5],[46,960,1190,70,400,74,.62,.5],[16,690,1130,-14,26,90,.3,.42]])for(let i=0;i<n;i++){const X=x0+r()*(x1-x0),Y=y0+r()*(y1-y0),q=q0*(.8+r()*.9),g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${i%3?'72,84,142':'170,176,212'},${a})`);g.addColorStop(1,'rgba(72,84,142,0)');c.save();c.translate(X,Y);c.scale(q,q*k);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}},{x1:1230,k:.75});
      /* le bras vient de la droite, manche et canon du Premier (planche c7-premier) ; son corps reste hors de vue, dans la brume */
      const {chaine,poing}=K6,H=[0,0],E=[33,-7],S=[78,-5],an=Math.atan2(H[1]-E[1],H[0]-E[0]),u=[Math.cos(an),Math.sin(an)],P=[H[0]-u[0]*8,H[1]-u[1]*8],pr=c=>{c.translate(G.x,G.y);c.scale(G.s,G.s)};
      const o={fond:G.fond,rive:G.rive,dx:-1.4,dy:1.6,a:.6,mat:.46,x0:560,x1:1130,y0:0,y1:470,k:2},fondu=degrade(G.x+34*G.s,0,G.x+66*G.s,0,[[0,1],[1,0]]);
      dos=ombre(A,c=>{pr(c);chaine(c,[[1,-2],[10,-26],[40,-34],[80,-30]],8.4,9,.5)},{...o,masque:[fondu]});
      pend=ombre(A,c=>{pr(c);chaine(c,[[0,5],[-.5,30],[.5,60],[0,88]],8.4,8,.54)},{...o,masque:[degrade(0,G.y+34*G.s,0,G.y+62*G.s,[[0,1],[1,0]])]});
      main=ombre(A,c=>{pr(c);PR.os(c,S,E,13,12,9.5,'nuit',.5);poing(c,P[0],P[1],an,1,{v:.68,k:.86,m:'peau7'});PR.canon(c,E,PR.m2(E,P,.96),.52)},{...o,masque:[fondu]})},
    libere(){main=dos=pend=br=nuit=sol=voile=null},
    lent(c,t,R){SL.cx=480;SL.decor(c,t,{});{const y=Math.sin(t*.8)*2.2;A.pose(dos,0,y);c.save();c.translate(G.x,G.y+y);c.rotate(.035*Math.sin(t*.9));c.translate(-G.x,-G.y);A.pose(pend,0,0);c.restore();A.pose(main,0,y)}for(const [y,a,v,s] of [[-20,.7,4,5],[330,.8,6,3],[372,1,-5,12]])A.file(br,R?0:t,y,v,3,a,s);A.pose(voile,Math.sin(t*.16)*14,Math.sin(t*.3)*3);A.pose(sol,Math.sin(t*.12)*16,Math.sin(t*.37)*2);c.drawImage(nuit,0,0,960,540)},
    vif(c,t,R){MENU7.veilleur(c,x,M7_T.y,t,R,'10,12,36')}}});
