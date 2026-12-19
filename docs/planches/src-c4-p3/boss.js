/* ---------- planche C4 · P3 · boss : la plume (le parasite), le Scribe de givre, le Grand Blanc ----------
   Recette des boss du C3 (finition) : chaque pièce a trois tons (ombre, aplat, plan clair étroit côté source froide), liseré pâle sur l'arête,
   la lanterne du Veilleur est la seule touche chaude, lueur volée rare, nette et fixe. Aucun grand halo.
   Fil conducteur : l'aileron du Grand Blanc EST la plume du Scribe (même dessin : vane()), œil pâle fixe compris. */
const BOSS_T={
  quill:{len:104,vane:[20,78,34],eye:[.22,-.24]},       /* longueur ; barbes : départ, longueur, hauteur ; œil (part de la longueur, de la hauteur) */
  vein:{n:5,v:.35},                                     /* veines d'encre du bras : grains pâles qui vont de la lanterne éteinte à la plume */
  shark:{len:440,gash:[.37,.73],rings:[[1,15,1],[.68,11,-1],[.42,8,1]],eyes:[[.062,-5,3.2],[.086,-27,4.4],[.12,-31,5.2],[.152,-25,3.6],[.137,-9,2.6],[.172,-37,2.8],[.046,-14,2.2]]}};
/* barbes de plume, base le long de x (0..L), pointe vers -y. Même tracé pour la plume et pour l'aileron. */
const VANE=[[0,0],[.1,-.34],[.24,-.66],[.4,-.9],[.52,-1],[.6,-.97],[.66,-.78],[.74,-.5],[.86,-.2],[1,0]];
function vane(c,L,Hh,o){o=o||{};const pts=VANE.map(([u,v])=>[u*L,v*Hh]);if(o.deep){pts.unshift([-.06*L,o.deep]);pts.push([1.05*L,o.deep])}
  const f=PP(pts);fill(c,f,INK);c.save();c.clip(f);
  quad(c,[[.5*L,-Hh*1.05],[.74*L,-Hh],[1.06*L,0],[.6*L,0]],'#1a2533');                       /* plan arrière, un ton plus clair */
  const rq=u=>{const v=1-u;return[v*v*.04*L+2*v*u*.2*L+u*u*.55*L,-(2*v*u*.75+u*u*.98)*Hh]};
  c.strokeStyle='rgba(74,96,116,.55)';c.lineWidth=Math.max(.5,L*.011);c.beginPath();
  for(let i=1;i<15;i++){const p=rq(i/15),k=1-i/15;c.moveTo(p[0],p[1]);c.lineTo(p[0]+L*(.1+.3*k),p[1]+Hh*(.16+.2*k));c.moveTo(p[0],p[1]);c.lineTo(p[0]-L*.05,p[1]+Hh*.14)}c.stroke();
  /* barbes fendues : entailles sombres sur le bord de fuite */
  for(const u of [.68,.78,.9]){const i=VANE.findIndex(q=>q[0]>=u),a=VANE[i-1],b=VANE[i],k=(u-a[0])/(b[0]-a[0]),x=u*L,y=lp(a[1],b[1],k)*Hh;c.strokeStyle='#04070b';c.lineWidth=Math.max(.8,L*.018);c.beginPath();c.moveTo(x+L*.02,y-1);c.lineTo(x-L*.13,y+Hh*.26);c.stroke()}
  c.strokeStyle='#8ea6b7';c.lineWidth=Math.max(.9,L*.026);c.lineCap='round';c.beginPath();c.moveTo(.02*L,o.deep||0);c.lineTo(.04*L,0);c.quadraticCurveTo(.2*L,-.75*Hh,.55*L,-.98*Hh);c.stroke();   /* rachis pâle */
  c.restore();
  rim(c,pts.slice(o.deep?1:0,o.deep?pts.length-1:pts.length),COLD(.2),Math.max(.7,L*.012));rim(c,pts.slice(o.deep?1:0,o.deep?6:5),COLD(.55),Math.max(.9,L*.018));
  /* l'œil : pâle, fixe, mat ; pupille en fente */
  const e=o.eye==null?0:o.eye,ex=BOSS_T.quill.eye[0]*L,ey=BOSS_T.quill.eye[1]*Hh,s=L*.052;
  if(e>.02){c.fillStyle='#04070b';c.beginPath();c.ellipse(ex,ey,s*1.5,s*1.1*e+.4,-.5,0,TAU);c.fill();c.fillStyle='#bfd0db';c.beginPath();c.ellipse(ex,ey,s,s*.72*e,-.5,0,TAU);c.fill();c.fillStyle='#06090d';c.save();c.translate(ex,ey);c.rotate(-.5);c.fillRect(-s*.14,-s*.6*e,s*.28,s*1.2*e);c.restore()}
  else{c.strokeStyle='rgba(120,146,166,.5)';c.lineWidth=Math.max(.5,L*.012);c.beginPath();c.moveTo(ex-s,ey+s*.5);c.lineTo(ex+s,ey-s*.5);c.stroke()}}
/* la plume : origine au bec, hampe vers +x. o.eye 0..1 */
function quill(c,x,y,a,al,o){o=o||{};const K=BOSS_T.quill;c.save();c.translate(x,y);c.rotate(a);c.globalAlpha*=al;
  c.strokeStyle='#0a0f15';c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(3,0);c.lineTo(K.len,0);c.stroke();c.strokeStyle='#8ea6b7';c.lineWidth=1.1;c.beginPath();c.moveTo(6,-.5);c.lineTo(K.len,-.5);c.stroke();
  quad(c,[[0,0],[9,-2.2],[9,2.2]],INK);
  c.translate(K.vane[0],0);vane(c,K.vane[1],K.vane[2],{eye:o.eye});
  c.restore()}

/* ======================= le Scribe de givre ======================= */
/* repère monde. o.w : avancée de la ligne (0..1) ; o.hand : main imposée ; o.qa : angle de la plume ; o.slump : tête qui tombe ; o.quill ;
   o.vein : veines d'encre (0..1) ; o.eye : œil de la plume ; o.face : visage revenu (fin) ; o.warm : lanterne du Veilleur */
const ROBE=PP([[604,432],[598,396],[604,360],[622,336],[646,316],[664,296],[680,272],[700,246],[726,222],[756,206],[784,204],[806,218],[818,248],[822,300],[822,370],[818,432]]);
function pupitre(c,warm){
  c.fillStyle='rgba(3,6,10,.4)';c.beginPath();c.ellipse(598,434,34,5,0,0,TAU);c.fill();
  quad(c,[[572,432],[618,432],[610,423],[580,423]],'#1b2631');quad(c,[[572,432],[618,432],[618,436],[572,436]],'#0d141b');
  quad(c,[[588,424],[602,424],[600,338],[592,338]],'#1e2a36');quad(c,[[602,424],[607,421],[605,338],[600,338]],'#0c131a');rim(c,[[588,424],[592,340]],WARM(.2*warm),1.2);
  const top=PP([[546,330],[644,296],[660,312],[562,348]]);fill(c,top,'#2c3a48');
  quad(c,[[562,348],[660,312],[660,321],[562,357]],'#141d27');quad(c,[[546,330],[562,348],[562,357],[546,339]],'#1d2934');
  D.brush(c,top,[546,296,114,60],14,'rgba(8,12,18,.4)',301,-.33,20,2);
  rim(c,[[546,330],[644,296]],COLD(.38),1.6);rim(c,[[546,330],[562,348]],WARM(.35*warm),1.6);
  for(let i=0;i<7;i++){const x=566+i*14,l=4+((i*5)%4)*4,y=357-(x-562)*.367;c.fillStyle='rgba(126,152,170,.55)';c.beginPath();c.moveTo(x-2,y);c.lineTo(x+2,y-.7);c.lineTo(x,y+l);c.fill()}
  /* la page du pupitre : jamais touchée par la naissance */
  quad(c,[[562,331],[630,307],[640,318],[572,343]],'#9db1bf');
  c.strokeStyle='rgba(26,36,48,.5)';c.lineWidth=1;c.beginPath();for(let i=0;i<5;i++){c.moveTo(570+i*2,333+i*2.2);c.lineTo(612+i*2,318+i*2.2)}c.stroke();
  quad(c,[[646,298],[656,295],[658,304],[648,307]],'#0b1118');c.fillStyle=COLD(.3);c.fillRect(646,297,10,1.2)}
function scribe(c,t,o){
  const sl=o.slump||0,warm=o.warm==null?1:o.warm,vein=o.vein==null?1:o.vein;
  /* givre qui gagne les dalles autour de lui, en fuite */
  c.fillStyle='rgba(3,6,10,.4)';c.beginPath();c.ellipse(712,GY+3,124,10,0,0,TAU);c.fill();
  c.fillStyle='rgba(120,150,172,.16)';c.beginPath();c.ellipse(706,GY+4,150,15,0,0,TAU);c.fill();
  c.strokeStyle='rgba(170,198,216,.3)';c.lineWidth=1;c.beginPath();for(let i=0;i<9;i++){const a=Math.PI*(.05+i*.11),x0=706+Math.cos(a)*118,y0=GY+4+Math.sin(a)*9;c.moveTo(x0,y0);c.lineTo(706+Math.cos(a)*(150+((i*7)%5)*8),GY+4+Math.sin(a)*(15+((i*3)%4)*2));}c.stroke();
  /* vertèbres qui percent la robe le long du dos voûté */
  const VB=[[733,215],[752,205],[772,201],[792,206],[808,220],[818,242],[823,268]];
  VB.forEach(([x,y],i)=>{const a=Math.atan2(y-290,x-740),s=5-i*.3;c.save();c.translate(x,y);c.rotate(a);quad(c,[[-3,-s],[5,-s*.4],[6,s*.5],[-3,s]],'#4d667c');quad(c,[[-3,-s],[5,-s*.4],[2,0],[-3,0]],'#7f9bb0');rim(c,[[-3,-s],[7,-s*.4]],COLD(.6),1.1);c.restore()});
  /* robe : aplat, ombres en plans, plan clair étroit du dos (côté fenêtre) */
  fill(c,ROBE,'#48617a');
  c.save();c.clip(ROBE);
  quad(c,[[590,440],[592,340],[640,312],[690,300],[704,360],[672,440]],'#24364a');                 /* pan avant dans l'ombre */
  quad(c,[[594,372],[640,350],[690,346],[700,360],[640,368],[598,384]],'#3d556c');                 /* dessus des genoux */
  quad(c,[[704,250],[742,226],[752,300],[744,440],[708,440],[716,330]],'#3a5168');                 /* creux sous le bras */
  quad(c,[[764,202],[808,212],[830,290],[830,440],[798,440],[792,320],[778,250]],'#5d7991');
  quad(c,[[772,200],[802,206],[820,236],[824,300],[812,280],[800,236]],'#86a3b8');                 /* arête givrée du dos */
  for(const [x0,x1,y0] of [[612,634,384],[652,668,372],[690,700,362],[726,738,330],[760,768,300],[786,796,310]]){c.fillStyle='rgba(14,24,36,.5)';c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(x0-6,410,x0+4,440);c.lineTo(x1+6,440);c.quadraticCurveTo(x1-2,410,x0+3,y0);c.fill()}
  D.brush(c,ROBE,[600,200,226,236],60,'rgba(14,24,34,.32)',401,1.2,22,2.2);
  D.brush(c,ROBE,[740,200,90,140],22,'rgba(176,202,220,.2)',402,.9,16,1.6);
  /* souvenirs pris dans la glace du dos : un visage, une cloche */
  const ice=PP([[744,240],[784,230],[804,264],[798,306],[758,312],[738,282]]);fill(c,ice,'rgba(112,144,166,.6)');quad(c,[[744,240],[784,230],[790,244],[752,254]],'rgba(170,198,216,.35)');
  c.save();c.clip(ice);c.strokeStyle='rgba(186,208,224,.55)';c.lineWidth=1.6;c.beginPath();
  c.moveTo(762,252);c.quadraticCurveTo(754,262,758,272);c.lineTo(754,278);c.lineTo(760,280);c.quadraticCurveTo(758,290,768,294);c.stroke();
  c.beginPath();c.moveTo(782,268);c.quadraticCurveTo(782,256,790,256);c.quadraticCurveTo(798,256,798,268);c.lineTo(802,278);c.lineTo(778,278);c.closePath();c.stroke();
  c.restore();rim(c,[[744,240],[784,230],[804,264]],COLD(.5),1.2);
  c.restore();
  rim(c,[[756,206],[784,204],[806,218],[818,248],[822,300],[822,370]],COLD(.5),2);
  rim(c,[[598,396],[604,360],[622,336],[646,316]],WARM(.3*warm),1.6);
  /* ourlet pris dans la glace : pointes et bourrelet de givre */
  for(let i=0;i<16;i++){const x=606+i*14,l=7+((i*7)%5)*4;quad(c,[[x-4,GY+1],[x+4,GY+1],[x+((i*3)%5-2),GY-l]],i%3?'#7d98ab':'#a4bccb')}
  quad(c,[[596,GY-2],[826,GY-2],[834,GY+5],[590,GY+5]],'#5e798e');c.fillStyle=COLD(.4);c.fillRect(598,GY-2,226,1.3);
  /* lanterne éteinte à la ceinture */
  const lx=634,ly=352;c.strokeStyle='#0e151c';c.lineWidth=2;c.beginPath();c.moveTo(lx+4,ly-18);c.lineTo(lx,ly);c.stroke();
  quad(c,[[lx-10,ly],[lx+10,ly],[lx+8,ly+4],[lx-8,ly+4]],'#141c25');quad(c,[[lx-8,ly+4],[lx+8,ly+4],[lx+10,ly+26],[lx-10,ly+26]],'#2c3f51');quad(c,[[lx-8,ly+4],[lx-2,ly+4],[lx-3,ly+26],[lx-10,ly+26]],'#3c5266');
  c.fillStyle='rgba(8,12,18,.7)';c.fillRect(lx-4,ly+8,8,15);
  c.strokeStyle='#0e151c';c.lineWidth=2;c.beginPath();c.moveTo(lx,ly+4);c.lineTo(lx,ly+26);c.stroke();
  quad(c,[[lx-12,ly+26],[lx+12,ly+26],[lx+8,ly+32],[lx-8,ly+32]],'#141c25');c.fillStyle=COLD(.35);c.fillRect(lx-10,ly,20,1.2);rim(c,[[lx-10,ly+26],[lx-8,ly+4]],WARM(.25*warm),1);
  /* main lointaine, agrippée au bord du pupitre : doigts longs, noircis d'encre */
  for(let i=0;i<4;i++){const x=640+i*5,y=302-i*1.8;quad(c,[[x,y-3],[x+4,y-4.4],[x+2.6,y+11],[x-.6,y+12]],'#6d889c');quad(c,[[x-.6,y+7],[x+2.9,y+6],[x+2.6,y+11],[x-.6,y+12]],'#121a24')}
  /* bras qui écrit */
  const w=o.w==null?0:o.w,hand=o.hand||[lp(580,618,w),lp(334,320,w)+Math.sin(w*TAU*6)*1.2],qa=o.qa==null?-1.9:o.qa;
  const sh=[700,262],el=[lp(sh[0],hand[0],.45)+10,lp(sh[1],hand[1],.45)+30+(hand[1]<300?-8:0)];
  const sleeve=PP([[sh[0]-14,sh[1]-16],[sh[0]+16,sh[1]+4],[el[0]+16,el[1]+12],[hand[0]+18,hand[1]+5],[hand[0]+11,hand[1]-11],[el[0]-8,el[1]-16]]);
  fill(c,sleeve,'#2e4358');c.save();c.clip(sleeve);quad(c,[[sh[0]-20,sh[1]-24],[sh[0]+24,sh[1]-10],[el[0]+4,el[1]-6],[el[0]-26,el[1]-26]],'#4b657d');quad(c,[[el[0]-10,el[1]-18],[hand[0]+11,hand[1]-12],[hand[0]+13,hand[1]-6],[el[0]-4,el[1]-10]],'#5a7489');
  D.brush(c,sleeve,[hand[0]-10,Math.min(hand[1],sh[1])-30,160,120],16,'rgba(10,18,28,.4)',404,.5,18,2);
  /* veines d'encre : de la plume vers le cœur */
  if(vein>0){c.strokeStyle='rgba(6,10,15,'+(.85*vein)+')';c.lineCap='round';for(let k=0;k<3;k++){c.lineWidth=1.8-k*.4;c.beginPath();c.moveTo(hand[0]+8,hand[1]-2+k*3);c.bezierCurveTo(lp(hand[0],el[0],.5)+6,lp(hand[1],el[1],.5)-8+k*7,el[0]-6+k*8,el[1]-10+k*5,lp(el[0],sh[0],.5*vein+.3*k*vein),lp(el[1],sh[1],.5*vein+.3*k*vein)+k*3);c.stroke()}}
  c.restore();
  rim(c,[[sh[0]-14,sh[1]-16],[el[0]-8,el[1]-16],[hand[0]+11,hand[1]-11]],COLD(.38),1.4);
  if(vein>0){c.strokeStyle='rgba(6,10,15,'+(.7*vein)+')';c.lineWidth=1.3;c.beginPath();c.moveTo(sh[0]-6,sh[1]-10);c.quadraticCurveTo(sh[0]-10,sh[1]-26,sh[0]-22,sh[1]-34);c.moveTo(sh[0]+2,sh[1]+6);c.quadraticCurveTo(672,300,lx+6,ly-8);c.stroke();
    /* grains pâles : ce qui reste de son Lumen remonte vers la plume (fixes, sans pulsation) */
    const K=BOSS_T.vein;for(let i=0;i<K.n;i++){const u=(t*K.v+i/K.n)%1,p=u<.4?[lp(lx+6,sh[0]+2,u/.4),lp(ly-8,sh[1]+6,u/.4)-Math.sin(u/.4*Math.PI)*8]:u<.7?[lp(sh[0],el[0],(u-.4)/.3),lp(sh[1],el[1],(u-.4)/.3)-4]:[lp(el[0],hand[0]+6,(u-.7)/.3),lp(el[1],hand[1],(u-.7)/.3)-4];
      c.fillStyle='rgba(196,216,230,'+(.8*vein)+')';c.fillRect(p[0]-1,p[1]-1,2,2)}}
  /* main : doigts d'os, bouts noirs */
  quad(c,[[hand[0]-7,hand[1]-6],[hand[0]+9,hand[1]-9],[hand[0]+12,hand[1]+3],[hand[0]-2,hand[1]+5]],'#7f9aad');quad(c,[[hand[0]-7,hand[1]-6],[hand[0]+9,hand[1]-9],[hand[0]+9,hand[1]-5],[hand[0]-6,hand[1]-2]],'#a3bac9');
  for(let i=0;i<3;i++){quad(c,[[hand[0]-7+i*3,hand[1]-5+i*3],[hand[0]-12+i*2,hand[1]-1+i*3],[hand[0]-11+i*2,hand[1]+2+i*3],[hand[0]-5+i*3,hand[1]-1+i*3]],i?'#5d778b':'#7f9aad');quad(c,[[hand[0]-12+i*2,hand[1]-1+i*3],[hand[0]-15+i*2,hand[1]+1+i*3],[hand[0]-11+i*2,hand[1]+2+i*3]],'#0b1118')}
  rim(c,[[hand[0]-7,hand[1]-6],[hand[0]-2,hand[1]+5]],WARM(.3*warm),1);
  if(o.quill!==false)quill(c,hand[0]-4,hand[1]+3,qa,1,{eye:o.eye});
  if(o.w!=null&&!o.hand){c.strokeStyle='rgba(8,12,18,.8)';c.lineWidth=1.4;c.beginPath();c.moveTo(580,337);c.lineTo(hand[0]-4,hand[1]+4);c.stroke()}
  /* tête : capuche profonde, penchée ; sl la laisse tomber */
  c.save();c.translate(704,236);c.rotate(-.16*sl);c.translate(-704,-236+sl*10);
  const hood=PP([[650,250],[640,226],[646,200],[664,182],[690,172],[716,178],[734,196],[738,222],[726,248],[700,264],[672,266]]);
  fill(c,hood,'#3f586f');c.save();c.clip(hood);quad(c,[[700,168],[744,184],[744,272],[712,272]],'#5d7991');quad(c,[[668,174],[724,178],[716,194],[676,190]],'#86a3b8');quad(c,[[640,224],[660,236],[700,262],[672,270],[646,254]],'#263a4e');
  D.brush(c,hood,[636,170,104,96],18,'rgba(14,24,34,.38)',403,1.1,16,2);c.restore();
  rim(c,[[646,200],[664,182],[690,172],[716,178],[734,196],[738,222]],COLD(.58),1.8);
  const face=PP([[650,254],[644,236],[648,212],[662,200],[684,206],[692,228],[684,250],[668,262]]);fill(c,face,'#05080d');
  quad(c,[[646,228],[636,240],[646,242],[652,236]],'#587286');quad(c,[[652,238],[662,236],[660,246],[650,248]],'#42586a');
  if(o.face>0){c.save();c.globalAlpha=o.face;quad(c,[[650,214],[664,206],[676,212],[672,226],[652,228]],'#6d889c');quad(c,[[652,228],[672,226],[676,244],[662,254],[650,248]],'#5d778b');
    c.strokeStyle='#0f1820';c.lineWidth=1.3;c.beginPath();c.moveTo(656,231);c.quadraticCurveTo(662,234,668,230);c.stroke();rim(c,[[650,214],[664,206],[676,212]],COLD(.5),1.1);c.restore()}
  rim(c,[[636,240],[646,228]],WARM(.45*warm),1.2);rim(c,[[650,248],[652,238]],WARM(.3*warm),1);
  /* barbe de stalactites, trois tons */
  for(let i=0;i<9;i++){const x=640+i*4.6,l=58+((i*5)%4)*16-i*3,sw=Math.sin(t*.9+i)*1.2;
    quad(c,[[x-4,244+i*1.2],[x+4,244+i*1.2],[x+sw,244+l]],i%2?'#9fb6c6':'#7f99ab');quad(c,[[x-4,244+i*1.2],[x-1,244+i*1.2],[x+sw,244+l]],i%2?'#c0d2dd':'#a2b9c8')}
  c.restore();
}
function breath(c,t,on){if(!on)return;for(let k=0;k<3;k++){const u=((t*.35+k/3)%1);if(u>.7)continue;const a=.22*Math.sin(u/.7*Math.PI);
  c.fillStyle='rgba(170,196,214,'+a+')';c.beginPath();c.ellipse(628-u*20,240-u*46,5+u*14,3+u*7,-.4,0,TAU);c.fill()}}

/* ======================= le Grand Blanc ======================= */
/* repère : (X,Y) centre du corps, tête à gauche. o.a inclinaison ; o.jaw 0..1 (mâchoires) ; o.bite 0..1 (la seconde mâchoire jaillit de la gorge) ;
   o.clip : ligne sous laquelle il disparaît ; o.t temps */
const SL=BOSS_T.shark.len;
function hw(u){return u<.3?66*Math.pow(Math.sin(u/.3*Math.PI/2),.62):Math.max(3,66*Math.pow(1-(u-.3)/.66,1.35))}
function spine(u,t){return Math.sin(TAU*(u*.85-t*.32))*u*u*16+Math.sin(t*.8)*2}
function tooth(c,x,y,dx,dy,w,col,hi){const l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w;quad(c,[[x-nx,y-ny],[x+nx,y+ny],[x+dx,y+dy]],col);if(hi)quad(c,[[x-nx,y-ny],[x-nx*.2,y-ny*.2],[x+dx,y+dy]],hi)}
function finRay(c,len,ang,col,claw){c.save();c.rotate(ang);c.strokeStyle='#0a0f15';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-5,len,0);c.stroke();c.strokeStyle=col;c.lineWidth=1.6;c.stroke();if(claw)quad(c,[[len-2,-2.6],[len+11,1],[len-2,2.6]],INK);c.restore()}
function pectoral(c,t,far){const pa=Math.sin(t*1.3+(far?1:0))*.12,n=5;c.rotate(.5+pa);
  for(let i=0;i<n-1;i++){const a0=-.2+i*.2,a1=a0+.2,l0=(98-i*9)*.82,l1=(98-(i+1)*9)*.82;
    quad(c,[[0,0],[Math.cos(a0)*l0,Math.sin(a0)*l0],[Math.cos((a0+a1)/2)*l0*.8,Math.sin((a0+a1)/2)*l0*.8],[Math.cos(a1)*l1,Math.sin(a1)*l1]],far?'#22313f':PAPER[i%4]);
    if(!far){c.save();c.rotate(a0+.1);c.fillStyle='rgba(18,26,36,.45)';for(let k=0;k<3;k++)c.fillRect(22+k*14,-1+k,10,1);c.restore()}}
  for(let i=0;i<n;i++)finRay(c,98-i*9,-.2+i*.2,far?'#3a4d5e':'#9fb5c4',true)}
function shark(c,X,Y,o){const t=o.t,jaw=o.jaw||0,bite=o.bite||0,N=44,K=BOSS_T.shark,warm=o.warm==null?1:o.warm;
  c.save();if(o.clip!=null){c.beginPath();c.rect(-50,-300,W+100,o.clip+300);c.clip()}
  c.translate(X,Y);c.rotate(o.a||0);c.translate(-SL*.45,0);
  const yAt=u=>spine(u,t),top=[],bot=[];for(let i=0;i<=N;i++){const u=i/N,x=u*SL,y=yAt(u),h=hw(u);top.push([x,y-h]);bot.push([x,y+h*.82])}
  /* nageoire lointaine */
  c.save();c.translate(SL*.33,yAt(.33)+hw(.33)*.5);c.scale(.8,.8);pectoral(c,t,true);c.restore();
  /* queue : deux plumes déchirées */
  {const tx=SL*.95,ty=yAt(.95),fl=Math.sin(t*1.9)*.14;c.save();c.translate(tx-4,ty);c.save();c.rotate(-1.02+fl);vane(c,124,34,{});c.restore();c.save();c.rotate(.92-fl*.8);c.scale(1,-1);vane(c,78,24,{});c.restore();c.restore();
    for(let i=0;i<4;i++)leaf(c,tx+34+i*8,ty-60+i*30+Math.sin(t*2+i)*4,.6+i*.2+t*.2,.8,PAPER[i%4],true)}
  /* petits ailerons d'encre */
  for(const [u,s,dn] of [[.74,1,0],[.8,.8,1]]){c.save();c.translate(SL*u,yAt(u)+(dn?hw(u)*.7:-hw(u)+3));if(dn)c.scale(1,-1);vane(c,36*s,26*s,{deep:8});c.restore()}
  /* l'aileron : la plume du Scribe, base enfoncée dans le dos ; l'œil est le même */
  c.save();c.translate(SL*.33,yAt(.36)-hw(.36)+6);vane(c,104,122,{deep:40,eye:1});
  for(let i=0;i<4;i++){const yy=-100+i*24,xx=60+i*7;quad(c,[[xx,yy],[xx+10,yy+4+Math.sin(t*4+i)*2],[xx+2,yy+10]],PAPER[i%4])}c.restore();
  /* corps : trois tons */
  const body=PP([...top,...bot.slice().reverse()]);fill(c,body,'#4b667e');
  c.save();c.clip(body);
  fill(c,PP([...top,...top.slice().reverse().map(q=>[q[0],q[1]+16+(q[0]<SL*.3?8:0)])]),'#263849');                      /* dos dans l'ombre */
  fill(c,PP([...bot.map((q,i)=>[q[0],yAt(i/N)+hw(i/N)*.2]),...bot.slice().reverse()]),'#8099ab');                         /* ventre pâle, mat */
  fill(c,PP([...bot.map((q,i)=>[q[0],yAt(i/N)+hw(i/N)*.56]),...bot.slice().reverse()]),'#a3b8c6');
  /* peau de feuillets : écailles de pages, certaines se décollent sur le vide */
  {const r=rn(507);for(let row=0;row<3;row++)for(let u=.27;u<.9;u+=.046){const v=[-.3,.02,.36][row],x=u*SL+row*9,y=yAt(u)+hw(u)*v,peel=r()<.24?Math.max(0,Math.sin(t*1.6+u*20+row))*.7:0,s=.9+hw(u)/60;
      const col=row===0?['#2f4356','#374c60','#2a3d4f']:row===1?['#4f6a82','#587389','#476178']:['#7f98aa','#8aa2b3','#748da0'];
      if(peel>.05){c.fillStyle='#04070b';c.fillRect(x-7*s,y-5*s,14*s,10*s)}
      c.save();c.translate(x+peel*4,y-peel*5);c.rotate(.16+peel+(r()-.5)*.3);c.fillStyle=col[(r()*3)|0];c.fillRect(-7*s,-5*s,14*s,10*s);c.fillStyle='rgba(6,12,20,.4)';c.fillRect(-7*s,3.6*s,14*s,1.4*s);c.fillRect(5.6*s,-5*s,1.4*s,10*s);c.fillStyle=COLD(.14);c.fillRect(-7*s,-5*s,14*s,1);
      if(r()<.35){c.fillStyle='rgba(8,14,22,.4)';for(let k=0;k<3;k++)c.fillRect(-5*s,(-3+k*2.4)*s,(6+((k*5)%4))*s,.8*s)}c.restore()}
    /* côtes qui saillent sous la peau : la bête est décharnée */
    c.lineCap='round';for(let u=.3;u<.86;u+=.05){const x=u*SL,y=yAt(u),h=hw(u);c.strokeStyle='rgba(8,14,22,.3)';c.lineWidth=4.5;c.beginPath();c.moveTo(x+6,y-h*.86);c.quadraticCurveTo(x-9,y-h*.3,x+2,y+h*.7);c.stroke();c.strokeStyle='rgba(190,210,224,.16)';c.lineWidth=1.4;c.beginPath();c.moveTo(x+10,y-h*.84);c.quadraticCurveTo(x-5,y-h*.3,x+6,y+h*.68);c.stroke()}}
  /* crâne à nu : plaques de glace sur le museau */
  {const pl=[[[4,-4],[40,-36],[70,-48],[58,-12],[20,2]],[[58,-12],[70,-48],[108,-56],[98,-22]],[[98,-22],[108,-56],[142,-58],[132,-26]],[[20,2],[58,-12],[98,-22],[90,2],[44,10]]];
    pl.forEach((p,i)=>{const q=p.map(([x,y])=>[x,y+yAt(x/SL)]);fill(c,PP(q),['#6b879c','#5a768c','#647f95','#7b95a8'][i]);rim(c,[q[0],q[1],q[2]],COLD(.42),1.2)});
    c.strokeStyle='#0b1118';c.lineWidth=1;c.beginPath();c.moveTo(34,-30+yAt(.08));c.lineTo(44,-14+yAt(.1));c.lineTo(38,-4+yAt(.09));c.moveTo(86,-40+yAt(.2));c.lineTo(92,-24+yAt(.2));c.stroke()}
  D.brush(c,body,[0,-70,SL,140],110,'rgba(10,18,28,.34)',508,0,34,2.4);
  D.brush(c,body,[0,-70,SL*.6,60],40,'rgba(184,206,222,.16)',509,0,26,1.6);
  /* ouïes : fentes ouvertes sur le vide, l'encre en coule comme du sang */
  for(let i=0;i<5;i++){const u=.222+i*.024,x=u*SL,y=yAt(u),h=hw(u),g=PP([[x,y-h*.46],[x+8,y-h*.1],[x+6,y+h*.34],[x+2,y+h*.36],[x+3,y-h*.08]]);fill(c,g,'#04070b');
    c.save();c.clip(g);c.fillStyle='rgba(200,214,228,.7)';for(let k=0;k<4;k++)c.fillRect(x+((k*3)%5),y-h*.4+k*h*.2,1.2,1.2);c.restore();rim(c,[[x,y-h*.46],[x+8,y-h*.1],[x+6,y+h*.34]],COLD(.38),1);
    c.strokeStyle='rgba(6,10,15,.8)';c.lineWidth=1.5;c.beginPath();c.moveTo(x+4,y+h*.34);c.bezierCurveTo(x+16,y+h*.6,x+30+Math.sin(t*2+i)*5,y+h*.5,x+44+i*5,y+h*.78+Math.sin(t*1.7+i)*4);c.stroke()}
  /* le flanc se fend : une gueule de côtes sur le vide, la lueur volée au fond (fixe) */
  {const op=.22+.78*ez(Math.sin(t*.55)*.5+.5),[U0,U1]=K.gash,M=20,up=[],dn=[];
    for(let i=0;i<=M;i++){const u=lp(U0,U1,i/M),q=Math.pow(Math.sin(Math.PI*i/M),.8),y=yAt(u)+hw(u)*.1;up.push([u*SL,y-q*hw(u)*.5*op]);dn.push([u*SL,y+q*hw(u)*.46*op])}
    const gash=PP([...up,...dn.slice().reverse()]);fill(c,gash,'#03060a');
    c.save();c.clip(gash);c.fillStyle='rgba(200,214,228,.75)';for(let k=0;k<24;k++)c.fillRect(lp(U0,U1,((k*37)%100)/100)*SL,yAt(.5)-20+((k*23)%40),1.3,1.3);
    const lx=.55*SL,ly=yAt(.55)+4;D.glow(c,lx,ly,26,'176,204,222',.5*op);c.fillStyle='#c4d5e0';c.beginPath();c.ellipse(lx,ly,5,3.4,0,0,TAU);c.fill();c.restore();
    for(let i=1;i<M;i++){const a=up[i],b=dn[i],gap=b[1]-a[1];if(i%2)tooth(c,a[0],a[1]-1,3,gap*.86,2.6,'#93abbb','#bccdd8');else tooth(c,b[0],b[1]+1,-3,-gap*.86,2.6,'#7b94a6','#a5bac8')}
    c.strokeStyle='#080c12';c.lineWidth=3.2;c.lineJoin='round';c.beginPath();up.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));dn.slice().reverse().forEach(q=>c.lineTo(q[0],q[1]));c.closePath();c.stroke();rim(c,up.map(q=>[q[0],q[1]-2]),COLD(.36),1)}
  /* yeux à l'encre sur les feuillets : ils s'ouvrent l'un après l'autre et fixent le Veilleur */
  [[.31,-.5],[.5,.56],[.63,-.52],[.8,-.1]].forEach(([u,v],i)=>{const x=u*SL,y=yAt(u)+hw(u)*v,op=cl(Math.sin(t*.7+i*1.9)*1.4+.5),s=6-i*.5;
    c.save();c.translate(x,y);c.rotate(.12);quad(c,[[-13,-9],[13,-10],[14,9],[-12,10]],'#7c94a6');
    c.strokeStyle=INK;c.lineWidth=1.2;c.beginPath();c.moveTo(-s*1.7,0);c.quadraticCurveTo(0,-s*1.2*op-.5,s*1.7,0);c.quadraticCurveTo(0,s*1.2*op+.5,-s*1.7,0);c.stroke();
    if(op>.08){c.save();c.beginPath();c.moveTo(-s*1.7,0);c.quadraticCurveTo(0,-s*1.2*op,s*1.7,0);c.quadraticCurveTo(0,s*1.2*op,-s*1.7,0);c.clip();c.fillStyle='#bccdd8';c.beginPath();c.arc(-s*.5,0,s*.85,0,TAU);c.fill();c.fillStyle='#0a0f15';c.fillRect(-s*.5-.8,-s*.7,1.6,s*1.4);c.restore()}
    c.restore()});
  c.restore();
  /* échine : dos de registres plantés comme des vertèbres */
  for(let u=.5;u<.9;u+=.043){const x=u*SL,y=yAt(u)-hw(u),a=Math.atan2(yAt(u+.02)-hw(u+.02)-y,.02*SL),h=11*(1.15-u);c.save();c.translate(x,y+2);c.rotate(a);quad(c,[[0,2],[2,-h],[13,-h+2],[15,2]],((u*100)|0)%2?'#2a3846':'#34424e');quad(c,[[2,-h],[13,-h+2],[13,-h+5],[2,-h+3]],'#566a7c');c.fillStyle=COLD(.5);c.fillRect(2,-h,11,1.1);c.restore()}
  rim(c,top.slice(1,N-2),COLD(.55),2);
  /* ---- la tête ---- */
  const y0=yAt(.1),m0=[SL*.03,yAt(.03)+7],m1=[SL*.2,yAt(.2)+28],jo=jaw*.62;
  const HG=m1,jawPts=[[0,0],[-30,-2],[-70,-9],[-76,-1],[-62,14],[-22,22],[10,14]],rot=(p,a)=>[HG[0]+p[0]*Math.cos(a)-p[1]*Math.sin(a),HG[1]+p[0]*Math.sin(a)+p[1]*Math.cos(a)];
  const farJ=jawPts.map(p=>rot([p[0]+5,p[1]+2],-jo*1.28)),nearJ=jawPts.map(p=>rot(p,-jo));
  /* intérieur : le vide, des couronnes de dents qui tournent en sens contraires, la lueur volée tout au fond */
  if(jaw>.03){const inside=PP([m0,[SL*.1,y0+16],m1,farJ[0],farJ[1],farJ[2],farJ[3]]);fill(c,inside,'#03060a');c.save();c.clip(inside);
    const gx=SL*.155,gy=lp(m1[1],farJ[2][1],.42),R=26*jaw+6;
    for(const [k,n,sens] of K.rings){const rr=R*k;c.fillStyle=k>.9?'#16202a':'#0b1118';c.beginPath();c.ellipse(gx,gy,rr*.62,rr,0,0,TAU);c.fill();
      for(let i=0;i<n;i++){const an=i/n*TAU+t*.5*sens;tooth(c,gx+Math.cos(an)*rr*.62,gy+Math.sin(an)*rr,-Math.cos(an)*rr*.2,-Math.sin(an)*rr*.3,1.8,k>.9?'#9fb5c4':k>.5?'#6c8597':'#465c6e')}}
    D.glow(c,gx,gy,R*.5,'176,204,222',.6);c.fillStyle='#c4d5e0';c.beginPath();c.ellipse(gx,gy,R*.09+1,R*.13+1,0,0,TAU);c.fill();
    c.restore()}
  /* mâchoire lointaine */
  fill(c,PP(farJ),'#3c5367');for(let k=0;k<8;k++){const p=[lp(farJ[2][0],farJ[0][0],k/8+.04),lp(farJ[2][1],farJ[0][1],k/8+.04)];tooth(c,p[0],p[1],1,-(8+((k*5)%7)),2,'#6c8597')}
  /* la seconde mâchoire, qui jaillit de la gorge */
  if(bite>.02){const gx=SL*.16,gy=lp(m1[1],nearJ[2][1],.45),ex=gx-bite*74,ey=gy+bite*10;c.strokeStyle='#0a0f15';c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(gx,gy);c.lineTo(ex+14,ey);c.stroke();c.strokeStyle='#2c3f51';c.lineWidth=8;c.stroke();
    const g2=.3+.5*Math.abs(Math.sin(t*9));quad(c,[[ex+18,ey-7],[ex-12,ey-3-g2*9],[ex-16,ey-g2*6],[ex+14,ey]],'#8fa8b9');quad(c,[[ex+18,ey+7],[ex-12,ey+3+g2*9],[ex-16,ey+g2*6],[ex+14,ey]],'#718b9d');
    for(let k=0;k<5;k++){const u=k/4;tooth(c,lp(ex+10,ex-14,u),lp(ey-2,ey-g2*7,u),-1,5,1.5,'#c0d1dc');tooth(c,lp(ex+10,ex-14,u),lp(ey+2,ey+g2*7,u),-1,-5,1.5,'#a9bfcd')}}
  /* mâchoire proche : os pâle, gencive d'encre, aiguilles */
  fill(c,PP(nearJ),'#7c96a8');quad(c,[nearJ[3],nearJ[4],nearJ[5],nearJ[6],[lp(nearJ[6][0],nearJ[3][0],.5),lp(nearJ[6][1],nearJ[3][1],.5)+3]],'#5f798c');
  c.strokeStyle='#080c12';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(nearJ[0][0],nearJ[0][1]);c.lineTo(nearJ[1][0],nearJ[1][1]);c.lineTo(nearJ[2][0],nearJ[2][1]);c.stroke();
  const LT=[];for(let k=0;k<10;k++){const u=k/10+.05,p=[lp(nearJ[2][0],nearJ[0][0],u),lp(nearJ[2][1],nearJ[0][1],u)],l=9+((k*7)%9);tooth(c,p[0],p[1]-1,((k*3)%5)-2,-l,2.3,'#a9bfcd','#cad8e1');LT.push([p[0],p[1]-l])}
  for(let k=0;k<6;k++){const u=k/6+.08,p=[lp(nearJ[4][0],nearJ[5][0],u),lp(nearJ[4][1],nearJ[5][1],u)];tooth(c,p[0],p[1]-1,2,6+((k*5)%8),2,'#8ea6b7','#b6c9d5')}
  quad(c,[nearJ[1],nearJ[2],[nearJ[2][0]+6,nearJ[2][1]+5],[nearJ[1][0],nearJ[1][1]+5]],'#93abbb');
  rim(c,[nearJ[4],nearJ[5],nearJ[6]],WARM(.3*warm),1.4);
  /* mâchoire du haut : gencive d'encre, deux rangs d'aiguilles */
  c.strokeStyle='#080c12';c.lineWidth=4.2;c.beginPath();c.moveTo(m0[0],m0[1]);c.quadraticCurveTo(SL*.1,y0+17,m1[0],m1[1]);c.stroke();
  const UT=[];for(let k=0;k<12;k++){const u=k/12+.03,v=1-u,x=v*v*m0[0]+2*v*u*SL*.1+u*u*m1[0],y=v*v*m0[1]+2*v*u*(y0+17)+u*u*m1[1],l=7+((k*5)%11)*(1+jaw*.3);
    if(k%2)tooth(c,x+3,y+1,1,l*.6,1.8,'#5f798c');tooth(c,x,y+1,((k*7)%5)-2,l,2.4,'#b4c8d4','#d0dde5');UT.push([x,y+l])}
  /* filets d'encre tendus entre les dents */
  if(jaw>.12){c.strokeStyle='rgba(6,10,15,.75)';c.lineWidth=1.1;for(const [a,b] of [[2,2],[5,4],[8,7],[10,9]]){const p=UT[a],q=LT[Math.min(b,LT.length-1)];c.beginPath();c.moveTo(p[0],p[1]-3);c.quadraticCurveTo((p[0]+q[0])/2+6,(p[1]+q[1])/2+8*(1-jaw),q[0],q[1]+3);c.stroke()}}
  /* orbite vide qui pleure de l'encre ; autour, une grappe d'yeux pâles, fixes */
  {const ex=SL*.1,ey=y0-15;c.strokeStyle='rgba(6,10,15,.85)';c.lineCap='round';for(let k=0;k<3;k++){c.lineWidth=3-k*.8;c.beginPath();c.moveTo(ex-3+k*5,ey+5);c.bezierCurveTo(ex-2+k*7,ey+16,ex+6+k*9,ey+22,ex+5+k*12,ey+34+k*5);c.stroke();const u=(t*.5+k*.31)%1;c.fillStyle='rgba(6,10,15,'+(1-u)+')';c.fillRect(ex+4+k*12,ey+36+k*5+u*u*50,2,5)}
    c.fillStyle='#03060a';c.beginPath();c.ellipse(ex,ey,11,8.6,-.2,0,TAU);c.fill();c.strokeStyle=COLD(.4);c.lineWidth=1.2;c.beginPath();c.ellipse(ex,ey,11,8.6,-.2,Math.PI*1.1,Math.PI*1.9);c.stroke();
    c.fillStyle='#c4d5e0';c.fillRect(ex-1.5,ey-.5,2,2)}
  K.eyes.forEach(([u,dy,s0],i)=>{const s=s0*.82,x=u*SL,y=yAt(u)+dy,an=-.5+i*.23;c.fillStyle='#05080c';c.beginPath();c.ellipse(x,y,s+3.4,s*.62+2.4,an,0,TAU);c.fill();
    c.fillStyle='#b4c6d2';c.beginPath();c.ellipse(x,y,s,s*.5,an,0,TAU);c.fill();c.save();c.translate(x,y);c.rotate(an);c.fillStyle='#05080c';c.fillRect(-.7,-s*.5,1.4,s);c.restore();
    c.strokeStyle='rgba(6,10,15,.7)';c.lineWidth=1.1;c.beginPath();c.moveTo(x,y+s*.6);c.lineTo(x+1.5,y+s*.6+4+((i*5)%7));c.stroke()});
  /* encre qui goutte de la gueule */
  for(let k=0;k<4;k++){const u=(t*.7+k*.27)%1,x=m0[0]+16+k*17,y=lp(m0[1],m1[1],k/4)+14+u*u*70;c.fillStyle='rgba(6,10,15,'+(.8*(1-u))+')';c.fillRect(x,y,1.8,5)}
  /* nageoire proche : hampes de plume, becs en griffes, pages tendues entre elles */
  c.save();c.translate(SL*.3,yAt(.3)+hw(.3)*.52);pectoral(c,t,false);c.restore();
  c.restore()}
/* l'aileron qui fend la neige de papier : la plume, grandie */
function finCut(c,x,y,t,s,eye){c.save();c.translate(x-52*s,y+4);c.scale(s,s);vane(c,104,122,{deep:30,eye:eye==null?1:eye});c.restore();
  const r=rn((x|0)+3);for(let i=0;i<22;i++){const dx=-48+r()*120,dy=r()*10;leaf(c,x-30*s+dx,y+2-dy*(1-Math.abs(dx)/120)*1.6,(r()-.5)*2+t*2*(r()-.5),.8,PAPER[(r()*4)|0],r()<.5)}}
function spray(c,x,y,d,n,seed,v,floorY){if(d<0||d>1.4)return;const r=rn(seed);for(let i=0;i<n;i++){const a=-Math.PI/2+(r()-.5)*2.2,s=v*(.4+r()),px=x+Math.cos(a)*s*d+(r()-.5)*30,py=y+Math.sin(a)*s*d+160*d*d;
  if(py>(floorY||y)+10)continue;c.globalAlpha=1-cl((d-.9)/.5);leaf(c,px,py,r()*6+d*(r()-.5)*8,.8,PAPER[(r()*4)|0],r()<.5);c.globalAlpha=1}}
