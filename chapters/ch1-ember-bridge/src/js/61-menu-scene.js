/* ---------- scène du menu : le pont tel qu'en jeu, Veilleur seul, Colosse deviné devant la lune (planche docs/planches/hub-menus.html) ----------
   Scène commune LB.menuScene (shared/js/34-menu-scene.js). Le lointain et le tablier sont ceux de la phase I (déjà éclairés par la lune) ;
   le Colosse n'est qu'une ombre cornue, à peine modelée, qui respire derrière un banc de nuages. La lumière chaude vient de la lanterne, dalle par dalle (BRD.lum). */
const MS_T={
  colosse:{x:745,y:336,s:.8,pose:COL_P.repos,k:1.18,ox:718,oy:150},   /* silhouette du jeu, agrandie k autour de (ox,oy) */
  matiere:.05,   /* part de la peinture du jeu qui se devine dans l'ombre */
  nuit:{x:480,y:225,rx:330,ry:200}   /* ombre du ciel derrière les textes du menu : centre, rayons */
};
LB.menuScene('mscene',A=>{const {TAU,cl,lp,mk,lg,B}=LB.vol,L=[618,176,158];
const rgb=h=>[1,3,5].map(j=>parseInt(h.slice(j,j+2),16)).join(','),NU=['#2a1a3a','#452c50','#6b4663','#9b6a76','#cf9c8a','#f6d6b6'];let loin,pont,ombre,banc,banc2,br,vx=124;
function build(){const E=A.E,S=A.S;vx=lp(124,24,cl(E/120));pEns();
  /* l'ombre : la silhouette du Colosse du jeu, liseré de lune à gauche, corps mangé par la brume */
  const w=Math.round(960*S),h=Math.round(540*S),e=mk(w,h),x=e.getContext('2d'),C=MS_T.colosse,p=C.pose;x.setTransform(S,0,0,S,0,0);x.translate(C.ox,C.oy);x.scale(C.k,C.k);x.translate(-C.ox,-C.oy);x.translate(C.x,C.y);x.scale(C.s,C.s);
  COLOSSE.draw(x,{lean:p[0],drop:p[1],sx:p[2],dF:p[3],dN:p[4],off:[p[5],p[6]],t:0,warm:1,smoke:0,look:0,eyes:0});
  const peint=mk(w,h);peint.getContext('2d').drawImage(e,0,0);   /* la matière du jeu, rendue à peine visible dans l'ombre : cornes, arcade, feu de la crête */
  {const t=x;t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='source-in';t.fillStyle='#000';t.fillRect(0,0,w,h)}
  const o=A.lisere(e,'#26132f','#f4c9a4',-2.6*S,-1.1*S,.9),q=o.getContext('2d');q.globalCompositeOperation='source-atop';q.globalAlpha=MS_T.matiere;q.drawImage(peint,0,0);q.globalAlpha=1;q.setTransform(S,0,0,S,0,0);
  B(q,null,[540,40,420,260],70,'rgba(120,70,98,.2)',5,-.5,46,9);B(q,null,[620,60,340,260],60,'rgba(12,5,20,.4)',7,-.4,50,11);q.fillStyle=lg(q,0,140,0,240,[[0,'rgba(108,66,92,0)'],[1,'rgba(108,66,92,.95)']]);q.fillRect(0,100,960,300);q.fillStyle=lg(q,770,0,850,0,[[0,'rgba(52,34,76,0)'],[1,'rgba(52,34,76,.9)']]);q.fillRect(760,0,200,540);
  q.globalCompositeOperation='destination-in';q.fillStyle=lg(q,0,176,0,250,[[0,'#000'],[1,'rgba(0,0,0,0)']]);q.fillRect(0,0,960,540);q.fillStyle=lg(q,776,0,838,0,[[0,'#000'],[1,'rgba(0,0,0,0)']]);q.fillRect(0,0,960,540);ombre=LB.vol.serre({e:o,x:0,y:0,w:960,h:540,bx:LB.vol.decoupe(o)});LB.mem.zero(e);LB.mem.zero(peint);
  const fin=(q,x0,x1,m)=>{q.globalCompositeOperation='destination-in';q.fillStyle=lg(q,x0,0,x1,0,[[0,'rgba(0,0,0,0)'],[m,'#000'],[1-m,'#000'],[1,'rgba(0,0,0,0)']]);q.fillRect(x0,0,x1-x0,600)};
  banc=A.calque(q=>{for(const [x,y,w,h,s,a,b] of [[500,196,430,72,21,NU[4],NU[2]],[720,200,440,84,22,NU[3],NU[2]],[460,238,400,66,23,NU[3],NU[1]],[660,246,500,76,24,NU[3],NU[1]]])LB.vol.nues(q,x,y,w,h,s,rgb(a),rgb(b),1,1);q.globalCompositeOperation='destination-in';q.fillStyle=lg(q,0,262,0,345,[[0,'#000'],[1,'rgba(0,0,0,0)']]);q.fillRect(0,0,1300,540);fin(q,470,1170,.2)},{x0:470,x1:1170,y0:130,y1:356});
  banc2=A.calque(q=>{for(let x=-E-60,i=0;x<1000+E;x+=210,i++){const k=Math.abs(x+190-L[0])<330;LB.vol.nues(q,x,282+i%2*8,380,50,35+i,rgb(NU[k?4:3]),rgb(NU[1]),1,1);LB.vol.nues(q,x+90,312+i%3*5,380,52,55+i,rgb(NU[3]),rgb(NU[1]),1,1)}q.globalCompositeOperation='destination-in';q.fillStyle=lg(q,0,318,0,362,[[0,'#000'],[1,'rgba(0,0,0,0)']]);q.fillRect(-E-40,0,1400,540)},{m:40,y0:240,y1:366});
  /* le lointain et la nuit derrière le titre : un seul calque, un peu plus large que l'écran */
  loin=A.calque(c=>{c.save();c.translate(480,0);c.scale(1.01,1);c.translate(-480,0);c.drawImage(pFar(),0,0,W,H);c.restore();const N=MS_T.nuit;c.save();c.scale(1,N.ry/N.rx);const y=N.y*N.rx/N.ry,g=c.createRadialGradient(N.x,y,N.rx*.3,N.x,y,N.rx);g.addColorStop(0,'rgba(30,16,52,.5)');g.addColorStop(1,'rgba(30,16,52,0)');c.fillStyle=g;c.fillRect(N.x-N.rx,y-N.rx,N.rx*2,N.rx*2);c.restore()},{m:4});pont=LB.vol.decoupe(pBridge());{loin.m=1;banc2.m=20;const F=[{e:pBridge(),x:0,y:0,w:W,h:H,m:5,n:.5}],Z=[-E,960+E];loin.bx=LB.vol.visible(loin,F,Z);banc2.bx=LB.vol.visible(banc2,[{...F[0],n:2}],Z)};
  br=A.brume('226,164,150',3,420,70,14,.3)}
function yeux(c,e,dy){if(e<=.01)return;for(const [i,x] of [692,733].entries()){const m=i?-1:1,y=146+dy;c.save();c.translate(x,y);c.globalAlpha=e*.5;c.fillStyle='#8e2f1c';c.beginPath();c.ellipse(0,0,15,8,m*.2,0,TAU);c.fill();c.globalAlpha=e;c.scale(m,.35+.65*e);
    for(const [k,col] of [[1.22,'#d4501f'],[1,'#ffb347'],[.62,'#fff0b0']]){c.fillStyle=col;c.beginPath();c.moveTo(-9*k,-3.4*k);c.quadraticCurveTo(1*k,-3*k,10*k,2*k);c.quadraticCurveTo(0,3.6*k,-6*k,1.2*k);c.closePath();c.fill()}c.restore()}c.globalAlpha=1}
function lent(c,t,R){const E=A.E,o=R?0:Math.sin(t*.13)*5,re=R?0:Math.sin(t*.85),e=R?1:A.oeil(t);
  A.pose(loin,o*.15);c.save();c.translate(o*.15,0);BRD.sky(t,c);c.restore();
  /* il respire : la masse se soulève, les cornes un peu après */
  c.save();c.translate(o*.35,0);const k=1+re*.006;c.translate(718,300);c.scale(k,k*(1+re*.004));c.translate(-718,-300);A.pose(ombre);yeux(c,e,0);c.restore();
  A.pose(banc,o*.45+(R?0:Math.sin(t*.09)*22),re*1.6);A.file(br,t,196,9,3,.5,11);A.pose(banc2,o*.55+(R?0:Math.sin(t*.07+2)*16),Math.sin(t*.4)*1.2);A.file(br,t,292,-13,4,.55,23);
  c.save();c.translate(o,0);LB.vol.pose(c,pBridge(),pont,0,0,W,H);c.save();c.beginPath();c.rect(-E+(E?64:0)-(E?0:20),0,960+2*E-(E?128:-40),H);c.clip();BRD.archGlow(t,c);c.restore();BRD.lum(t,c,null,0,1,vx);c.restore()}
/* ce qui vit vite : braises qui sortent de derrière le banc de nuages, cendre et braises des arches, Veilleur */
function vif(c,t,R){const o=R?0:Math.sin(t*.13)*5;const E=A.E;
  if(!R){c.save();c.beginPath();c.rect(560,20,400+E,160);c.clip();LB.fx.braises(c,{n:12,life:5,rise:170,spread:300},t,740,268,.8,2,17);c.restore()}
  c.save();c.translate(o,0);BRD.front(t,c,true);LB.drawWatcher(c,vx,DECK,'idle',t,{glow:.45,breath:!R});c.restore()}
const libere=()=>{loin=pont=ombre=banc=banc2=br=null};
return{max:LB.ailes.X,build,libere,lent,vif}});   /* max : le lointain et le pont du jeu ne sont prolongés que de LB.ailes.X (0 sur ordinateur) */
