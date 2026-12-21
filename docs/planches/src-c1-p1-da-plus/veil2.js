  /* ===== PLANCHE : le Veilleur éclairé par sa lanterne (plans posés dans ses formes) ===== */
  const BR=(n,s,x,y,w,h,a,l)=>{let z=s;const r=()=>(z=(z*16807)%2147483647)/2147483647;let d='';for(let i=0;i<n;i++){const X=x+r()*w,Y=y+r()*h,L=l*(.5+r()),A=a+(r()-.5)*.4;d+='M'+X.toFixed(1)+' '+Y.toFixed(1)+'q'+(Math.cos(A)*L*.5+(r()-.5)*3).toFixed(1)+' '+(Math.sin(A)*L*.5).toFixed(1)+' '+(Math.cos(A)*L).toFixed(1)+' '+(Math.sin(A)*L).toFixed(1)}return new Path2D(d)};
  const TV={cl:BR(9,31,-84,-66,70,34,2.62,20),cs:BR(9,47,-88,-40,76,34,2.85,22),ro:BR(12,53,-14,-84,24,70,1.45,14),ho:BR(5,71,-10,-124,14,32,1.3,9)};
  function cape2(c,w,v,rim){c.lineCap='round';
    c.strokeStyle='rgba(134,150,226,.17)';c.lineWidth=4;c.stroke(TV.cl);c.strokeStyle='rgba(6,5,30,.22)';c.lineWidth=5;c.stroke(TV.cs);
    /* plis : trois vallées sombres et leur arête, qui suivent les deux pans du vent */
    for(let i=0;i<3;i++){const ex=-98+i*20+w*(6-i),ey=-40+i*12+v*(6-i*1.5),mx=-46+i*9+w*2,my=-52+i*13+v*2;
      c.fillStyle='rgba(6,5,30,.42)';c.beginPath();c.moveTo(-4+i*2,-84+i*9);c.quadraticCurveTo(mx,my-3,ex,ey);c.quadraticCurveTo(mx+5,my+6,-3+i*2,-74+i*9);c.fill();
      c.strokeStyle='rgba(150,166,238,.42)';c.lineWidth=1.1;c.beginPath();c.moveTo(-4+i*2,-85+i*9);c.quadraticCurveTo(mx,my-4,ex,ey-1);c.stroke()}
    /* lumière de la lanterne sur le pan intérieur */
    c.fillStyle='rgba(255,196,112,'+(.10+.2*rim)+')';c.fill(Pd('M4 -70C-4 -44 -10 -22 -22 -2L10 -2L16 -80Z'));
    /* galon de laiton au bas de la cape */
    c.strokeStyle='rgba(226,190,120,.62)';c.lineWidth=1.5;c.beginPath();c.moveTo(-94+v*6+3,-15+w*3);c.bezierCurveTo(-66,-17,-46,-10.5,-28,-6.5);c.stroke()}
  function robe2(c,rim){const k=.12+.32*rim;c.save();c.clip(Pd(B9.robe));c.strokeStyle='rgba(6,5,30,.32)';c.lineWidth=2.2;c.lineCap='round';c.stroke(TV.ro);c.restore();
    c.save();c.clip(Pd(B9.tab));c.fillStyle='rgba(150,84,72,.26)';c.fill(Pd('M4 -88C8 -62 12 -34 14 -6L18 -13C16 -38 13 -62 9 -88Z'));c.fill(Pd('M0 -48L28 -46L24 -36L4 -38Z'));c.fillStyle='rgba(255,226,150,'+k+')';c.fill(Pd('M11 -89L16 -89C18 -64 21 -40 29 -9L23 -13C18 -40 15 -64 11 -89Z'));c.restore();
    c.fillStyle='rgba(255,196,112,'+k*.7+')';c.fill(Pd('M17 -88C20 -64 24 -38 30 -13L26 -12C22 -38 18 -62 15 -88Z'))}
  function cap2(c){c.save();c.clip(Pd(B9.hood));c.lineCap='round';c.strokeStyle='rgba(134,150,226,.18)';c.lineWidth=3;c.stroke(TV.ho);
    c.strokeStyle='rgba(6,5,30,.4)';c.lineWidth=1.6;c.stroke(Pd('M-6 -90C-10 -104 -6 -118 3 -127M-1 -90C-4 -102 -1 -112 3 -119'));
    c.fillStyle='rgba(2,2,16,.62)';c.fill(Pd('M7 -120C19 -119 25 -110 22 -95Q14 -89 6 -90C2 -103 3 -112 7 -120Z'));c.restore()}
  function trim2(c){tr(c,'M8 -131.2Q23 -130.6 28 -113','rgba(255,214,140,.8)',1.3);tr(c,'M-10.5 -98Q-14 -124 5 -130.8','rgba(150,166,238,.6)',1)}
