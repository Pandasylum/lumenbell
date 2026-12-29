/* Phase III · jonctions du Phare : l'ombre commune au sol et l'assise de l'ancre plantée (bordage fendu, motte). Partagé par la forme I (42) et la forme II (45) : chacune passe
   ses aides de dessin. Assise cuite une fois (piece()). Les chaînes et la ceinture sont dessinées par 48-p3-tour.js. Repère : sol G, tour TX = 686. */
const JONC=H=>{
  const{pc,tr,lg,piece,mettre,TX,G,rnd}=H,TAU_=Math.PI*2;
  /* l'assise de l'ancre : bordage fendu autour de la croisée, motte sombre, éclats */
  const assiseD=c=>{const r=rnd(77);
    c.fillStyle='#02060a';c.beginPath();c.ellipse(866,G+3,58,7,0,0,TAU_);c.fill();
    pc(c,`M800 ${G+5}Q834 ${G-20} 872 ${G-18}Q912 ${G-22} 946 ${G+5}Z`,lg(c,0,G-22,0,G+5,[[0,'#4a3328'],[.45,'#2a1f1a'],[1,'#120e0c']]),[[`M800 ${G+5}Q834 ${G-20} 872 ${G-18}L870 ${G-13}Q836 ${G-14} 810 ${G+5}Z`,'rgba(206,112,66,.3)']],6);
    const lame=(x0,y0,x1,y1,w,col)=>{const a=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(a)*w/2,ny=Math.cos(a)*w/2;pc(c,`M${x0+nx} ${y0+ny}L${x1+nx} ${y1+ny}L${x1+nx*.2} ${y1-ny*1.6}L${x1-nx} ${y1-ny}L${x0-nx} ${y0-ny}Z`,col,[[`M${x0-nx} ${y0-ny}L${x1-nx} ${y1-ny}L${x1-nx*.4} ${y1-ny*.4}L${x0-nx*.4} ${y0-ny*.4}Z`,'rgba(150,210,196,.3)']],6)};
    lame(958,G+5,894,G-26,17,lg(c,958,G,894,G-26,[[0,'#1d2b31'],[1,'#34484f']]));
    lame(978,G+6,926,G-12,14,lg(c,978,G,926,G-12,[[0,'#18252b'],[1,'#2c3e44']]));
    lame(796,G+6,836,G-18,14,lg(c,796,G,836,G-18,[[0,'#18252b'],[1,'#2e4046']]));
    for(let i=0;i<9;i++){const x=812+r()*140,y=G-2+r()*7,s=2+r()*3.5;pc(c,`M${x-s} ${y+s*.5}L${x-s*.2} ${y-s}L${x+s} ${y+s*.3}Z`,i%3?'#1a1512':'#2b3a40',[],2)}
    tr(c,`M884 ${G-12}L900 ${G-26}M902 ${G-10}L916 ${G-19}M826 ${G-8}L816 ${G-20}`,'rgba(196,232,220,.5)',1.2)};
  const P={assise:piece(assiseD,886,G-8,220,60)};
  return{
    /* une seule tache plate sous la souche, l'ancre et les étais (aplats, pas de halo) */
    ombre:c=>{c.save();c.fillStyle='rgba(1,8,12,.42)';c.beginPath();c.ellipse(TX+6,G+7,300,14,0,0,TAU_);c.fill();
      c.fillStyle='rgba(1,6,10,.5)';c.beginPath();c.ellipse(TX-6,G+5,232,9,0,0,TAU_);c.fill();c.beginPath();c.ellipse(TX+214,G+5,74,7,0,0,TAU_);c.fill();/* contact : le pied de la tour écrase son ombre */c.fillStyle='rgba(1,4,8,.72)';c.beginPath();c.ellipse(TX,G+1,126,8,0,0,TAU_);c.fill();c.restore()},
    /* l'assise : seulement autour de l'ancre plantée ou tombée à droite */
    assise:(c,q)=>{if(Math.abs(q.y-(G-104))>30||Math.abs((q.r||0)+.5)>.25)return;mettre(c,P.assise,{x:886,y:G-8,r:0,sx:1,sy:1})}}};
