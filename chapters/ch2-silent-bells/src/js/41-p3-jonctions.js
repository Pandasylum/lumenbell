/* Phase III · jonctions du Phare (planche « P3 cohérence » v2, validée) : une chaîne noue le harpon, la jambe, un piton sur la souche et l'ancre ;
   une ombre commune au sol ; l'assise de l'ancre plantée (bordage fendu, motte). Partagé par la forme I (42) et la forme II (45) : chacune passe ses aides de dessin.
   Pièces cuites une fois (piece()) ; la chaîne de l'ancre se dessine en direct, nouée au point de l'ancre (elle la suit si elle tombe). Repère : sol G, tour TX = 686. */
const JONC=H=>{
  const{pc,tr,riv,lg,chaine,piece,mettre,TX,G,RLIT,rnd}=H,TAU_=Math.PI*2,CH=['#6e4636','#e2a07a'];
  const noeud=(c,x,y,w,h,a)=>{c.save();c.translate(x,y);c.rotate(a);for(let k=0;k<3;k++){const yy=(k-1)*h*.36;pc(c,`M${-w} ${yy-2}Q0 ${yy+4} ${w} ${yy-2}L${w} ${yy+3}Q0 ${yy+9} ${-w} ${yy+3}Z`,'#4e3024',[[`M${-w} ${yy-2}Q0 ${yy+4} ${w} ${yy-2}L${w} ${yy}Q0 ${yy+6} ${-w} ${yy}Z`,'rgba(255,170,118,.35)']],4)}c.restore()};
  const piton=(c,x,y)=>{pc(c,`M${x-9} ${y-8}L${x+9} ${y-8}L${x+8} ${y+7}L${x-8} ${y+7}Z`,'#3a2420',[[`M${x-9} ${y-8}L${x+9} ${y-8}L${x+8} ${y-4}L${x-8} ${y-4}Z`,RLIT]],5);riv(c,[[x-4,y-1],[x+4,y-1]],1.8)};
  const etai=(c,x0,x1,y1,w)=>{const a=Math.atan2(y1-G,x1-x0),nx=-Math.sin(a)*w/2,ny=Math.cos(a)*w/2,l=(u,v,k)=>u+(v-u)*k;
    pc(c,`M${x0+nx} ${G+6+ny}L${x1+nx} ${y1+ny}L${x1-nx+3} ${y1-ny-2}L${x1-nx} ${y1-ny+4}L${x0-nx} ${G+6-ny}Z`,lg(c,x0,G,x1,y1,[[0,'#2a1d1c'],[1,'#4a3026']]),[[`M${x0+nx} ${G+6+ny}L${x1+nx} ${y1+ny}L${x1+nx*.3} ${y1+ny*.3}L${x0+nx*.3} ${G+6+ny*.3}Z`,RLIT]],8);
    tr(c,`M${l(x0,x1,.35)} ${l(G+6,y1,.35)}L${l(x0,x1,.7)} ${l(G+6,y1,.7)}`,'rgba(8,3,6,.7)',1.6);riv(c,[[l(x0,x1,.86),l(G+6,y1,.86)]],2)};
  /* la ceinture : chaîne du harpon à la souche (piton), étai de bordage en forme I ; en forme II la chaîne s'arrête à la jambe (l'ancre vole avec la ronde) */
  const ceintureD=forme=>c=>{
    if(forme===1)etai(c,930,864,G-74,12);
    piton(c,686,G-26);
    chaine(c,[[500,G-58],[526,G-8],[612,G-4],[683,G-20]],14,5.4,...CH);
    if(forme===2){chaine(c,[[689,G-20],[740,G-4],[790,G-8],[826,G-30]],10,5.4,...CH);piton(c,830,G-32)}
    noeud(c,499,G-60,8,13,-.06)};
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
  /* point d'attache de la chaîne sur l'ancre (repère de la pièce), calé sur la pose plantée A(150,-104,-.5,.66) : la chaîne suit l'ancre si elle tombe */
  const LOC=[-21,57.6];
  const attache=q=>{const s=q.sx??q.s??1,t=q.sy??q.s??1,a=q.r||0,x=LOC[0]*s,y=LOC[1]*t;return[q.x+x*Math.cos(a)-y*Math.sin(a),q.y+x*Math.sin(a)+y*Math.cos(a)]};
  const P={ceinture:piece(ceintureD(1),686,G-40,560,150),ceinture2:piece(ceintureD(2),686,G-40,560,150),assise:piece(assiseD,886,G-8,220,60),noeud:piece(c=>noeud(c,0,0,8,13,.05),0,0,40,40)};
  return{
    /* une seule tache plate sous la souche, l'ancre et les étais (aplats, pas de halo) */
    ombre:c=>{c.save();c.fillStyle='rgba(1,8,12,.42)';c.beginPath();c.ellipse(TX+6,G+7,300,14,0,0,TAU_);c.fill();
      c.fillStyle='rgba(1,6,10,.5)';c.beginPath();c.ellipse(TX-6,G+5,232,9,0,0,TAU_);c.fill();c.beginPath();c.ellipse(TX+214,G+5,74,7,0,0,TAU_);c.fill();c.restore()},
    /* forme I : q = pose de l'ancre ; la chaîne va du piton au nœud de l'ancre, où qu'elle soit */
    ceinture:(c,q)=>{mettre(c,P.ceinture,{x:686,y:G-40,r:0,sx:1,sy:1});if(!q)return;const e=attache(q);
      chaine(c,[[689,G-20],[752,G-4],[Math.min(812,(e[0]+752)/2+30),G-6],e],13,5.4,...CH);mettre(c,P.noeud,{x:e[0],y:e[1]-2,r:.05,sx:1,sy:1})},
    ceinture2:c=>mettre(c,P.ceinture2,{x:686,y:G-40,r:0,sx:1,sy:1}),
    /* l'assise : seulement autour de l'ancre plantée ou tombée à droite */
    assise:(c,q)=>{if(Math.abs(q.y-(G-104))>30||Math.abs((q.r||0)+.5)>.25)return;mettre(c,P.assise,{x:886,y:G-8,r:0,sx:1,sy:1})}}};
