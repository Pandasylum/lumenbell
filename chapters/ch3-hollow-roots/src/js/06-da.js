/* ---------- DA du C3 : décor, égarés, villageois, contres (portés de la planche validée docs/planches/c3-da.html et c3-p1.html, 7 déc. 2026) ---------- */
const LR=(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(','))(LB.BRAND.lantern);
const PAL={top:'#04101a',mid:'#0b3a3e',src:'#f0ffb0',mat:'#030a06',acc:'#b9cf5a',petal:'#cfe0b0',moss:'#3a7a3c',lant:LB.BRAND.lantern,lant2:'#fffbe3'};
const R=(n=>()=>{n=(n*16807)%2147483647;return n/2147483647});
function rng(s){let n=s;return()=>{n=(n*16807)%2147483647;return n/2147483647}}
const Lm=(a,b,t)=>a+(b-a)*t;
/* ---------- décor ---------- */
function decor(x,W,H,t,o){o=o||{};const GY=H*.8,K=W/960,sx=W*.78,sy=H*.46,B=.5+.5*Math.sin(t*Math.PI*2/1.8);
 /* ciel : nef de la forêt, vert-bleu profond */
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#04101a');g.addColorStop(.45,'#0b3a3e');g.addColorStop(.8,'#1f6a4a');g.addColorStop(1,'#0a2216');x.fillStyle=g;x.fillRect(0,0,W,H);
 /* grande source : le coeur creux de l'arbre-boss, lumière or-vert, côté monstre */
 let rg=x.createRadialGradient(sx,sy,0,sx,sy,W*.75);rg.addColorStop(0,'rgba(255,245,170,'+(.85+.1*B)+')');rg.addColorStop(.1,'rgba(220,250,140,.55)');rg.addColorStop(.35,'rgba(120,210,120,.2)');rg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=rg;x.fillRect(0,0,W,H);
 /* lointain : trois lignes de forêt dans la brume + lanternes du village */
 for(let L=0;L<4;L++){const r=rng(40+L),base=GY-24+L*6-(3-L)*0,n=[16,13,10,8][L],col=['rgba(26,84,70,.85)','rgba(18,64,52,.92)','rgba(11,44,36,.97)','rgba(6,28,22,1)'][L],wd=[10,16,24,34][L];
  x.fillStyle=col;for(let i=0;i<n;i++){const px=(i+r()*.7)/n*W*1.05-10,w=wd*(.7+r()*.7),sw=Math.sin(t*.35+i*1.9+L)*(1+L*.6),top=-20-r()*40;
   x.beginPath();x.moveTo(px-w*.6,base+10);x.quadraticCurveTo(px-w*.35+sw*.4,base*.5,px-w*.3+sw,top);x.lineTo(px+w*.3+sw,top);x.quadraticCurveTo(px+w*.35+sw*.4,base*.5,px+w*.6,base+10);x.fill();
   /* branches et feuillage sur le haut du tronc */
   for(let k=0;k<4;k++){const by=base*(.08+k*.17)+r()*20,bl=w*(1.2+r()*2.4)*(k%2?-1:1);x.beginPath();x.moveTo(px,by+8);x.quadraticCurveTo(px+bl*.5+sw,by-6,px+bl+sw,by-2+Math.sin(t*.6+i+k)*2);x.lineTo(px+bl+sw,by+3);x.quadraticCurveTo(px+bl*.5,by+4,px,by+14);x.fill();
    for(let q=0;q<3;q++){x.beginPath();x.ellipse(px+bl*(.6+q*.2)+sw,by-2+Math.sin(t*.8+i+q)*1.5,w*(.9+r()*.6),w*(.5+r()*.3),0,0,7);x.fill()}}
   if(L<3){x.fillStyle='rgba(235,255,170,'+(Math.abs(px-sx)<W*.45?.1:.025)+')';x.fillRect(px+(px<sx?w*.3:-w*.3)+sw,0,2,base);x.fillStyle=col}}
  if(L===1){let bq=x.createLinearGradient(0,GY*.5,0,GY);bq.addColorStop(0,'rgba(120,190,160,0)');bq.addColorStop(1,'rgba(120,190,160,.18)');x.fillStyle=bq;x.fillRect(0,GY*.5,W,GY*.5)}}
 const rv=rng(8);for(let i=0;i<9;i++){const px=W*(.08+i*.045)+rv()*10,py=GY-92-rv()*40,f=.6+.4*Math.sin(t*2.1+i*1.7);x.fillStyle='rgba(255,214,110,'+(.55*f)+')';x.beginPath();x.arc(px,py,1.8*K+1,0,7);x.fill();let q=x.createRadialGradient(px,py,0,px,py,12);q.addColorStop(0,'rgba(255,214,110,'+(.25*f)+')');q.addColorStop(1,'rgba(255,214,110,0)');x.fillStyle=q;x.fillRect(px-12,py-12,24,24)}
 /* la tour des Racines au loin : mousse, racines, sommet sans lumière ; seul le pied faiblit en vert */
 if(!o.noBoss){const tx2=W*.47,tb=GY-4;x.save();x.translate(tx2,tb);x.scale(2.1,2.1);x.translate(-tx2,-tb);{let hg=x.createRadialGradient(tx2,tb-90,10,tx2,tb-90,150);hg.addColorStop(0,'rgba(190,225,170,.55)');hg.addColorStop(1,'rgba(190,225,170,0)');x.fillStyle=hg;x.fillRect(tx2-170,tb-250,340,260)}x.fillStyle='#020b09';x.beginPath();x.moveTo(tx2-40,tb);x.lineTo(tx2-27,tb-150);x.lineTo(tx2-31,tb-160);x.lineTo(tx2+31,tb-160);x.lineTo(tx2+27,tb-150);x.lineTo(tx2+40,tb);x.fill();x.fillStyle='rgba(185,207,90,'+(.07+.04*Math.sin(t*1.1))+')';x.fillRect(tx2-9,tb-70,18,70);x.strokeStyle='rgba(185,207,90,.2)';x.lineWidth=1;for(let i=1;i<9;i++){x.beginPath();x.moveTo(tx2-38+i*1.4,tb-i*17);x.lineTo(tx2+38-i*1.4,tb-i*17);x.stroke()}x.fillStyle='#04120e';x.beginPath();x.moveTo(tx2-11,tb-128);x.lineTo(tx2-11,tb-150);x.quadraticCurveTo(tx2,tb-166,tx2+11,tb-150);x.lineTo(tx2+11,tb-128);x.fill();x.fillStyle='#8a7a3a';x.beginPath();x.moveTo(tx2-7,tb-130);x.quadraticCurveTo(tx2-7,tb-150,tx2,tb-152);x.quadraticCurveTo(tx2+7,tb-150,tx2+7,tb-130);x.lineTo(tx2+9,tb-127);x.lineTo(tx2-9,tb-127);x.closePath();x.fill();x.fillStyle='rgba(235,255,170,.35)';x.fillRect(tx2-7,tb-146,1.6,14);x.fillStyle='#04120e';x.fillRect(tx2-1,tb-127,2,4);x.strokeStyle='rgba(90,140,60,.35)';x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();x.moveTo(tx2-20+i*13,tb);x.quadraticCurveTo(tx2-18+i*12,tb-60,tx2-14+i*10,tb-100);x.stroke()}x.restore()}
 /* rayons divins depuis le coeur de l'arbre */
 x.save();x.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=Math.PI*(.72+i*.045)+Math.sin(t*.35+i*1.3)*.012;x.fillStyle='rgba(225,250,150,'+(.05+.035*Math.sin(t*.7+i))+')';const L=W*1.3,w=18+i*7;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+Math.cos(a)*L-w,sy+Math.sin(a)*L);x.lineTo(sx+Math.cos(a)*L+w,sy+Math.sin(a)*L);x.closePath();x.fill()}x.restore();
 /* brume lointaine animée */
 for(let i=0;i<3;i++){const my=GY-30-i*26,mx=((t*(7+i*3)+i*300)%(W+400))-200;let q=x.createRadialGradient(mx,my,0,mx,my,230);q.addColorStop(0,'rgba(140,200,170,.16)');q.addColorStop(1,'rgba(140,200,170,0)');x.fillStyle=q;x.fillRect(mx-230,my-110,460,220)}
 /* structure : nef de racines-arches qui plongent du plafond, balancées */
 x.fillStyle='#050e0a';const r2=rng(21);for(let i=0;i<8;i++){const px=(i/7.4)*W+r2()*30-20,len=H*(.22+r2()*.32),sw=Math.sin(t*.55+i*1.4)*5;x.beginPath();x.moveTo(px-26,-4);x.bezierCurveTo(px-14+sw*.3,len*.4,px+sw-10,len*.8,px+sw+r2()*14-7,len);x.bezierCurveTo(px+sw+12,len*.8,px+16+sw*.3,len*.4,px+26,-4);x.fill();
  x.fillStyle='rgba(225,250,150,'+(Math.abs(px-sx)<W*.3?.18:.05)+')';x.fillRect(px+(px<sx?18:-20),0,2,len*.7);x.fillStyle='#050e0a'}
 /* l'arbre-boss : tronc géant creux, éclairé de l'intérieur */
 if(!o.noBoss){const tx=sx,tw=W*.2;x.fillStyle='#030a06';x.beginPath();x.moveTo(tx-tw*.95,GY+10);x.bezierCurveTo(tx-tw*.55,GY-120,tx-tw*.7,GY-300,tx-tw*.45,-10);x.lineTo(tx+tw*.5,-10);x.bezierCurveTo(tx+tw*.7,GY-300,tx+tw*.6,GY-120,tx+tw,GY+10);x.fill();
  /* fissure-coeur lumineuse */
  const cw=tw*.34*(1+.06*B);let cg=x.createLinearGradient(0,sy-170,0,sy+190);cg.addColorStop(0,'rgba(255,250,200,0)');cg.addColorStop(.3,'rgba(255,248,180,.95)');cg.addColorStop(.6,'rgba(220,255,150,1)');cg.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=cg;x.beginPath();x.moveTo(tx-cw*.2,sy-170);x.quadraticCurveTo(tx-cw,sy,tx-cw*.35,sy+190);x.quadraticCurveTo(tx+cw*.1,sy+10,tx+cw*.2,sy-170);x.quadraticCurveTo(tx+cw*.9,sy,tx+cw*.3,sy+190);x.quadraticCurveTo(tx-cw*.2,sy+30,tx-cw*.2,sy-170);x.fill();
  /* fissures secondaires qui battent au pas de 0,45 s */
  const bt=Math.pow(.5+.5*Math.sin(t*Math.PI*2/.45),3);x.strokeStyle='rgba(235,255,170,'+(.25+.45*bt)+')';x.lineWidth=2;const r6=rng(5);for(let i=0;i<7;i++){let cx=tx+(r6()-.5)*tw*1.1,cy=sy-190+r6()*320;x.beginPath();x.moveTo(cx,cy);for(let k=0;k<4;k++){cx+=(r6()-.5)*26;cy+=22+r6()*20;x.lineTo(cx,cy)}x.stroke()}
  /* liseré de lumière sur le bord tourné vers le joueur : le monstre est contre-jour */
  x.fillStyle='rgba(235,255,170,.22)';x.beginPath();x.moveTo(tx-tw*.95,GY+10);x.bezierCurveTo(tx-tw*.55,GY-120,tx-tw*.7,GY-300,tx-tw*.45,-10);x.lineTo(tx-tw*.45+5,-10);x.bezierCurveTo(tx-tw*.7+6,GY-300,tx-tw*.55+6,GY-120,tx-tw*.95+8,GY+10);x.fill();
  /* racines-tentacules qui rampent vers le Veilleur */
  for(let i=0;i<6;i++){const ph=t*1.1+i*1.2,len=tw*(1.1+i*.16);x.strokeStyle='#030a06';x.lineWidth=16-i*1.8;x.lineCap='round';x.beginPath();x.moveTo(tx-tw*.6,GY+4);for(let k=1;k<=12;k++){const u=k/12;x.lineTo(tx-tw*.6-len*u,GY+4+Math.sin(ph*.5+u*3)*(2+u*3))}x.stroke();
   x.strokeStyle='rgba(220,255,150,'+(.2+.15*Math.sin(ph))+')';x.lineWidth=2;x.beginPath();x.moveTo(tx-tw*.6,GY+1);for(let k=1;k<=12;k++){const u=k/12;x.lineTo(tx-tw*.6-len*u,GY+1+Math.sin(ph*.5+u*3)*(2+u*3)-3)}x.stroke()}}

 /* avant-plan : troncs sombres côté Veilleur */
 x.fillStyle='#02070a';x.beginPath();x.moveTo(-10,0);x.lineTo(W*.07,0);x.quadraticCurveTo(W*.04,H*.5,W*.075,H);x.lineTo(-10,H);x.fill();
 /* sol : mousse, bord éclairé, veines qui pulsent au pas de la berceuse */
 g=x.createLinearGradient(0,GY,0,H);g.addColorStop(0,'#3a7a3c');g.addColorStop(.08,'#1a4426');g.addColorStop(1,'#050f08');x.fillStyle=g;x.fillRect(0,GY,W,H-GY);
 let gp=x.createRadialGradient(sx-W*.1,GY+8,0,sx-W*.1,GY+8,W*.6);gp.addColorStop(0,'rgba(235,255,160,.5)');gp.addColorStop(1,'rgba(235,255,160,0)');x.fillStyle=gp;x.fillRect(0,GY,W,H-GY);
 x.fillStyle='rgba(235,255,170,.55)';x.fillRect(0,GY,W,2);
 const r3=rng(5);for(let i=0;i<30;i++){const px=r3()*W,py=GY+6+r3()*(H-GY-10);x.fillStyle='rgba(120,190,80,'+(.1+r3()*.14)+')';x.beginPath();x.ellipse(px,py,14+r3()*22,3,0,0,7);x.fill()}
 {const rv2=rng(77);for(let i=0;i<9;i++){const pts=[];let px=rv2()*W,py=GY+10+rv2()*(H-GY-16);for(let k=0;k<6;k++){pts.push([px,py]);px+=(rv2()-.5)*110;py+=(rv2()-.35)*14;py=Math.min(H-4,Math.max(GY+6,py))}
  x.strokeStyle='rgba(8,24,12,.55)';x.lineWidth=5;x.lineJoin='round';x.beginPath();pts.forEach((q,k)=>k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();
  const pu=Math.pow(.5+.5*Math.sin(t*Math.PI*2/.45-Math.abs(pts[0][0]-sx)/90),3);x.strokeStyle='rgba(200,235,120,'+(.12+.4*pu*Math.max(0,1-Math.abs(pts[0][0]-sx)/W))+')';x.lineWidth=1.6;x.beginPath();pts.forEach((q,k)=>k?x.lineTo(q[0],q[1]-1):x.moveTo(q[0],q[1]-1));x.stroke()}}
 /* lore : le village honore la tour sans savoir pourquoi. Offrandes de fleurs et de bougies au pied de l'arbre-boss */
 if(!o.noBoss){const ro=rng(31);for(let i=0;i<26;i++){const fx=sx-W*.2+ro()*W*.3,fy=GY+6+ro()*(H-GY)*.32,hue=['#cfe0b0','#cfe0b0','#e6efc9','#b9cf5a'][i%4];x.fillStyle=hue;for(let k=0;k<5;k++){const a=k*Math.PI*2/5;x.beginPath();x.ellipse(fx+Math.cos(a)*4.4,fy+Math.sin(a)*2.6,3.6,2.1,a,0,7);x.fill()}x.fillStyle='#d9a441';x.fillRect(fx-1.4,fy-1.4,2.8,2.8)}
  for(let i=0;i<7;i++){const cx=sx-W*.19+i*W*.048+ro()*8,cy=GY+16+ro()*20,f=.7+.3*Math.sin(t*9+i*2);x.save();x.translate(cx,cy);x.scale(1.9,1.9);x.fillStyle='#e8dcb8';x.fillRect(-1.5,-8,3,8);let q=x.createRadialGradient(0,-10,0,0,-10,22);q.addColorStop(0,'rgba(255,214,110,'+.55*f+')');q.addColorStop(1,'rgba(255,214,110,0)');x.fillStyle=q;x.fillRect(-22,-32,44,44);x.fillStyle='#fffbe3';x.beginPath();x.ellipse(0,-10,1.6,3.2*f,0,0,7);x.fill();x.restore()}
  /* cortège lointain : quelques villageois (même dessin que le jeu, à l'échelle du lointain), bougie à la main, qui viennent déposer des gerbes */
  for(let i=0;i<3;i++){const u=((t*.012+i*.31)%1),vx=Lm(W*.3,sx-W*.2,u);villageois(x,vx,GY+3,.42+i*.03,t+i*2)}
  /* gerbes de blé liées au pied de l'arbre-boss (les villages continuent d'en laisser) */
  for(let i=0;i<5;i++){const gx=sx-W*.2+i*W*.062,gy=GY+30+(i%2)*14;x.save();x.translate(gx,gy);x.scale(1.7,1.7);x.strokeStyle='#cdb877';x.lineWidth=1.6;for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(k*1.2,0);x.lineTo(k*3.2,-22);x.stroke();x.fillStyle='#e6d596';x.beginPath();x.ellipse(k*3.2,-24,1.4,3,k*.15,0,7);x.fill()}x.strokeStyle='#8a6a3a';x.lineWidth=2;x.beginPath();x.moveTo(-5,-9);x.lineTo(5,-9);x.stroke();x.restore()}
  /* le Sonneur : petite silhouette assise à droite de la tour, rien ne le désigne ; il chante, des notes de lumière montent au pas de la berceuse. Il ne se lève qu'à la fin de la P3. */
  {const kx=sx+W*.17,ky=GY+52;x.save();x.translate(kx,ky);x.scale(1.9,1.9);x.fillStyle='#02080a';x.beginPath();x.moveTo(-13,0);x.quadraticCurveTo(-14,-14,-6,-20);x.lineTo(6,-20);x.quadraticCurveTo(14,-14,13,0);x.fill();x.beginPath();x.arc(0,-25,5,0,7);x.fill();
   x.fillStyle='rgba(235,255,170,.55)';x.beginPath();x.arc(-11,-4,1.5,0,7);x.fill();
   for(let n=0;n<5;n++){const u=((t/1.8)+n*.2)%1,nx=Math.sin(u*6+n)*10,ny=-32-u*50;x.fillStyle='rgba(240,255,190,'+(.8*(1-u))+')';x.beginPath();x.ellipse(nx,ny,2.4,1.7,-.5,0,7);x.fill();x.fillRect(nx+1.8,ny-8,1,8)}x.restore()}}
 /* air : poussières de lumière dans les rayons, lucioles, feuilles */
 const r4=rng(99);for(let i=0;i<70;i++){const px=(r4()*W+t*(5+r4()*10))%W,py=(r4()*GY+Math.sin(t*.7+i)*16+H)%GY,near=Math.max(0,1-Math.abs(px-sx)/(W*.6));const fl=i%6===0;x.fillStyle=fl?'rgba('+LR+','+(.4+.45*Math.sin(t*2+i))+')':'rgba(235,255,170,'+(.15+.45*near)+')';x.beginPath();x.arc(px,py,fl?2.4:1.4,0,7);x.fill()}
 /* ombre et vignette : le côté du Veilleur reste plus sombre */
 let vg=x.createLinearGradient(0,0,W*.6,0);vg.addColorStop(0,'rgba(0,6,4,.55)');vg.addColorStop(1,'rgba(0,6,4,0)');x.fillStyle=vg;x.fillRect(0,0,W,H);
 vg=x.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*1.0);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=vg;x.fillRect(0,0,W,H);
 return GY}
function egare(x,px,py,s,t,roots){x.save();x.translate(px,py);x.scale(s,s);
 const p=.5+.5*Math.sin(t*3);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,0,34,6,0,0,7);x.fill();
 let g=x.createRadialGradient(0,-70,0,0,-70,90);g.addColorStop(0,'rgba(185,207,90,'+(.18+.14*p)+')');g.addColorStop(1,'rgba(185,207,90,0)');x.fillStyle=g;x.fillRect(-100,-170,200,200);
 x.fillStyle='#2a1d12';x.beginPath();x.moveTo(-22,0);x.lineTo(-30,-70);x.lineTo(-14,-112);x.lineTo(12,-114);x.lineTo(26,-70);x.lineTo(30,0);x.closePath();x.fill();
 x.strokeStyle='#4a3320';x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-20+i*10,-100+i*4);x.lineTo(-22+i*11,-6);x.stroke()}
 x.fillStyle='#b9cf5a';x.fillRect(-9,-96,6,4);x.fillRect(3,-96,6,4);x.strokeStyle='rgba(207,224,176,.55)';x.lineWidth=1.2;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-14+i*14,-92);x.lineTo(-12+i*14,-70-i*4);x.stroke()}
 if(roots>0){x.strokeStyle='rgba(111,174,74,'+Math.min(1,roots)+')';x.lineWidth=3;for(let i=0;i<4;i++){const a=-.4+i*.35,L=60*roots;x.beginPath();x.moveTo(-26,-30);x.quadraticCurveTo(-26-L*.5,-30+Math.sin(a*3)*20,-26-L,-30+a*50);x.stroke()}}
 x.restore()}
function villageois(x,px,py,s,t){x.save();x.translate(px,py+Math.sin(t*4)*1.5);x.scale(s,s);
 const p=.5+.5*Math.sin(t*2.2);x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(0,0,28,5,0,0,7);x.fill();
 let g=x.createRadialGradient(0,-70,0,0,-70,100);g.addColorStop(0,'rgba(190,235,170,'+(.3+.15*p)+')');g.addColorStop(1,'rgba(190,235,170,0)');x.fillStyle=g;x.fillRect(-110,-180,220,220);
 x.fillStyle='#3a4a3a';x.beginPath();x.moveTo(-18,0);x.lineTo(-22,-70);x.lineTo(-10,-100);x.lineTo(10,-100);x.lineTo(22,-70);x.lineTo(18,0);x.closePath();x.fill();
 x.fillStyle='#8aa088';x.beginPath();x.arc(0,-108,11,0,7);x.fill();
 const f=.8+.2*Math.sin(t*10);x.fillStyle='#e8dcb8';x.fillRect(22,-64,5,18);let cg=x.createRadialGradient(24,-72,0,24,-72,34);cg.addColorStop(0,'rgba('+LR+','+.7*f+')');cg.addColorStop(1,'rgba('+LR+',0)');x.fillStyle=cg;x.fillRect(-10,-110,70,70);
 x.fillStyle=PAL.lant2;x.beginPath();x.ellipse(24,-72,3,6*f,0,0,7);x.fill();
 x.restore()}
const hx=170,GYc=432,HY=GYc+40,SX=750,HEART=[SX,250];
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=u=>1-Math.pow(1-cl(u,0,1),3),pr=(T,a,b)=>cl((T-a)/(b-a),0,1);
function rngd(sd){return rng(sd)}
function ring(x,cx,cy,r,col,a,lw){x.strokeStyle=col.replace('A',a);x.lineWidth=lw||3;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}
function shards(x,cx,cy,u,col,n,sd,sp){if(u<=0||u>=1)return;const r=rng(sd);for(let i=0;i<n;i++){const a=r()*6.28,v=(sp||90)*(.4+r());x.fillStyle=col.replace('A',(1-u).toFixed(2));x.save();x.translate(cx+Math.cos(a)*v*u,cy+Math.sin(a)*v*u+60*u*u);x.rotate(r()*6+u*6);x.fillRect(-3,-1.5,6,3);x.restore()}}
function blockFx(x,T,at){const u=pr(T,at,at+.4);if(u>0&&u<1){ring(x,hx+20,GYc-60,20+u*70,'rgba('+LR+',A)',(1-u).toFixed(2),4);x.fillStyle='rgba(255,251,227,'+(.14*(1-u))+')';x.fillRect(0,0,960,540)}}
/* contres (visuels) : un geste du Veilleur, une chose qui arrive. Chaque contre part de la main à t0+RP.go et ARRIVE sur la bande à t0+RP.hit
   (même instant que le PV perdu : choc, flash), puis éclate sans dépasser la riposte. Temps : SP.p1.riposte. Le décor y répond (lueurs, brins, lanternes). */
const BT=[720,392];
const rpT=T0=>{const R=SP.p1.riposte;return{go:R.go,hit:R.hit,tr:u=>pr(u,T0+R.go,T0+R.hit),bu:(u,d)=>pr(u,T0+R.hit,T0+R.hit+d)}};
const glow=(x,px,py,r,a,c)=>{const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba('+(c||LR)+','+a+')');g.addColorStop(1,'rgba('+(c||LR)+',0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)};
/* lueur du décor : la forêt s'éclaire un court instant au coup, plus fort près de la bande */
function decorLit(x,b,col){if(b<=0||b>=1)return;const a=.28*(1-b);x.save();x.globalCompositeOperation='screen';glow(x,BT[0],BT[1]+20,380,a,col);x.restore()}
/* cloche (Écorce vive, physique) : une cloche de lanterne file en arc, sonne en route, et l'onde s'ouvre sur la bande */
function cClo(x,T,t0){const q=rpT(t0),a=q.tr(T),b=q.bu(T,.6);
  if(a>0&&a<1){const e=ez(a),px=Lm(hx+40,BT[0]-60,e),py=Lm(GYc-90,BT[1],e)-Math.sin(e*Math.PI)*70;
    x.save();x.globalAlpha=1;x.translate(px,py);x.rotate(Math.sin(a*14)*.28);x.fillStyle='#e8d28a';x.beginPath();x.moveTo(-17,12);x.quadraticCurveTo(-15,-17,0,-21);x.quadraticCurveTo(15,-17,17,12);x.lineTo(22,18);x.lineTo(-22,18);x.fill();x.fillStyle='#fffbe3';x.beginPath();x.arc(0,22,4,0,7);x.fill();x.restore();
    for(let k=0;k<3;k++){const w=pr(a,k*.28,k*.28+.3);if(w>0&&w<1)ring(x,px,py,10+w*46,'rgba('+LR+',A)',(.6*(1-w)).toFixed(2),3)}}
  if(b>0&&b<1){for(let k=0;k<3;k++){const w=pr(b,k*.14,k*.14+.7);if(w>0&&w<1)ring(x,BT[0],BT[1],24+w*230,'rgba('+LR+',A)',(.8*(1-w)).toFixed(2),6-k)}decorLit(x,b)}}
/* éclats (Roses et épines, distance) : sept pétales-éclats filent en spirale, puis retombent en pétales sur la bande */
function cEcl(x,T,t0){const q=rpT(t0),a=q.tr(T),b=q.bu(T,.6);
  for(let i=0;i<7;i++){if(a>0&&a<1){const k=ez(a),sp=(i-3)*14*(1-k),px=Lm(hx+40,BT[0]-30,k),py=Lm(GYc-70,BT[1]+10,k)+Math.sin(i*2+a*9)*10*(1-k)+sp;
      x.fillStyle='rgba(235,255,170,'+(.4+.6*a)+')';x.beginPath();x.moveTo(px,py-7);x.lineTo(px+5,py);x.lineTo(px,py+7);x.lineTo(px-5,py);x.fill()}
    if(b>0&&b<1){const r=rng(40+i),an=r()*6.28,v=40+r()*70,px=BT[0]-30+Math.cos(an)*v*b,py=BT[1]+10+Math.sin(an)*v*b*.7+90*b*b;x.save();x.globalAlpha=1-b;x.translate(px,py);x.rotate(b*5+i);x.fillStyle=i%2?'#cfe0b0':'#e8c8c8';x.beginPath();x.ellipse(0,0,7,4,0,0,7);x.fill();x.restore()}}
  if(b>0&&b<1)ring(x,BT[0]-30,BT[1]+10,10+b*90,'rgba(235,255,170,A)',(.7*(1-b)).toFixed(2),4)}
/* rayon au sol (Liane-lasso, Sentier de ronces : arme et racine) : un trait de lumière court sur le sol, la mousse s'allume derrière lui, des racines jaillissent sous la bande */
function cRay(x,T,t0){const q=rpT(t0),a=q.tr(T),b=q.bu(T,.6),fy=GYc+12,ex=Lm(hx+30,BT[0],ez(a));
  if(a>0){const g=x.createLinearGradient(hx+30,0,ex,0);g.addColorStop(0,'rgba(212,240,164,0)');g.addColorStop(.85,'rgba(212,240,164,.75)');g.addColorStop(1,'rgba(255,255,230,1)');x.globalAlpha=b>0?1-b:1;x.fillStyle=g;x.fillRect(hx+30,fy-3,ex-hx-30,7);x.globalAlpha=1}
  const r=rng(12);for(let i=0;i<16;i++){const mx2=hx+60+r()*(BT[0]-hx-60),lit=a>0&&mx2<(a>=1?1e9:ex)?1:0;if(!lit)continue;const age=a>=1?1+b:(ex-mx2)/300,gl=Math.max(0,1-age*.8);
    x.strokeStyle='rgba(185,230,120,'+gl+')';x.lineWidth=3;x.beginPath();x.moveTo(mx2,fy+4);x.quadraticCurveTo(mx2+4,fy-14*gl,mx2+7,fy-26*gl);x.stroke()}
  if(b>0&&b<1){for(let i=0;i<5;i++){const px=BT[0]-90+i*45,h=(60+(i%2)*30)*Math.sin(Math.min(1,b*1.6)*Math.PI/2)*(1-b*.5);x.strokeStyle='rgba(255,255,230,'+(1-b)+')';x.lineWidth=5;x.beginPath();x.moveTo(px,fy+60);x.quadraticCurveTo(px+(i-2)*8,fy-h*.5,px+(i-2)*14,fy+56-h*1.6);x.stroke()}decorLit(x,b,'200,240,130')}}
/* onde douce (villageois, jamais de dégât) : une onde traverse le sol, les brins se courbent et des lucioles montent dans son sillage */
function cOnde(x,T,t0){const q=rpT(t0),a=q.tr(T),b=q.bu(T,.6),front=a>=1?Lm(BT[0],940,b):Lm(hx+60,BT[0],ez(a));if(a<=0)return;
  const al=1-(b>0?b:0);for(let k=0;k<3;k++){const r2=(front-hx-60)*.5-k*22;if(r2<=0)continue;x.strokeStyle='rgba(207,224,176,'+(.5*al*(1-k*.25))+')';x.lineWidth=3;x.beginPath();x.ellipse(front-r2*.5,GYc+14,r2*.55+8,22,0,0,7);x.stroke()}
  const rf=rng(3);for(let i=0;i<12;i++){const px=hx+90+rf()*650,d=px-front,bd=Math.abs(d)<90?-Math.sign(d)*(90-Math.abs(d))*.4:0;if(px>front+120)continue;
    x.strokeStyle='#5a9a42';x.lineWidth=3;x.beginPath();x.moveTo(px,GYc+16);x.quadraticCurveTo(px+bd*.5,GYc-8,px+bd+6,GYc-24);x.stroke();
    if(d<0&&al>0){const f=pr(-d,0,260);x.fillStyle='rgba(235,255,170,'+(.8*(1-f)*al)+')';x.beginPath();x.arc(px+Math.sin(T*5+i)*6,GYc-24-f*70,2.2,0,7);x.fill()}}
  if(b>0&&b<1)decorLit(x,b*.8+.2,'207,224,176')}
/* tir de lanterne (dernier assaut) : le Veilleur lance la lanterne, elle traverse la brume et éclate sur le cœur de l'arbre */
function cTir(x,T,t0){const q=rpT(t0),a=q.tr(T),b=q.bu(T,.6);
  if(a>0&&a<1){const px=Lm(hx+50,HEART[0]-30,a),py=Lm(GYc-110,HEART[1]+20,a);glow(x,px,py,40,1,LR);glow(x,px,py,14,1,'255,251,227')}
  if(b>0&&b<1){ring(x,HEART[0],HEART[1],20+b*240,'rgba(255,240,170,A)',(1-b).toFixed(2),8);x.fillStyle='rgba(255,251,227,'+(.35*(1-b))+')';x.fillRect(0,0,960,540)}}
/* acteurs */
function eg(x,px,t,roots,flip,lie){x.save();x.translate(px,0);if(flip)x.scale(-1,1);if(lie){x.translate(0,HY);x.rotate(lie*1.35);x.translate(0,-HY)}egare(x,0,HY,1.35,t,roots);x.restore()}
function vi(x,px,t,lie,sc){x.save();x.translate(px,0);if(lie){x.translate(0,HY);x.rotate(lie*1.3);x.translate(0,-HY)}villageois(x,0,HY,sc||1.0,t);x.restore()}
function thorn(x,px,py,rot,sc){x.save();x.translate(px,py);x.rotate(rot);if(sc)x.scale(sc,sc);x.fillStyle='#050d07';x.beginPath();x.moveTo(-26,0);x.lineTo(-6,-7);x.lineTo(10,-3);x.lineTo(24,0);x.lineTo(10,3);x.lineTo(-6,7);x.fill();x.fillStyle='#b9cf5a';x.beginPath();x.moveTo(24,0);x.lineTo(10,-3);x.lineTo(10,3);x.fill();let q=x.createRadialGradient(24,0,0,24,0,16);q.addColorStop(0,'rgba(185,207,90,.7)');q.addColorStop(1,'rgba(185,207,90,0)');x.fillStyle=q;x.fillRect(8,-16,32,32);x.restore()}
function rose(x,px,py,fade){x.save();x.translate(px,py);x.globalAlpha=1-fade;x.fillStyle='#cfe0b0';for(let k=0;k<6;k++){const a=k*1.047+fade*1.5;x.beginPath();x.ellipse(Math.cos(a)*9,Math.sin(a)*9+fade*30,8,5,a,0,7);x.fill()}x.fillStyle='#e8c8c8';x.beginPath();x.arc(0,fade*30,5,0,7);x.fill();x.restore()}
function bramble(x,px,h,glow){if(h<=0)return;x.save();x.translate(px,GYc+14);x.fillStyle='#050d07';for(let k=-2;k<=2;k++){x.beginPath();x.moveTo(k*9-5,0);x.quadraticCurveTo(k*12,-h*.5,k*18+Math.sin(k)*6,-h*(1-Math.abs(k)*.18));x.quadraticCurveTo(k*12+6,-h*.5,k*9+5,0);x.fill()}x.fillStyle='rgba(185,207,90,'+(.5+.5*glow)+')';for(let k=-2;k<=2;k++){x.beginPath();x.arc(k*18+Math.sin(k)*6,-h*(1-Math.abs(k)*.18),3,0,7);x.fill()}x.restore()}
function tellCrack(x,px,u){if(u<=0||u>=1)return;x.strokeStyle='rgba(185,207,90,'+(.9*u)+')';x.lineWidth=3;x.beginPath();x.moveTo(px-18,GYc+16);x.lineTo(px-4,GYc+10);x.lineTo(px+4,GYc+18);x.lineTo(px+18,GYc+12);x.stroke()}
function ringTenir(x,u){if(u<=0||u>=1)return;ring(x,hx+10,GYc-50,Lm(150,52,u),'rgba('+LR+',A)',.65,3);ring(x,hx+10,GYc-50,52,'rgba('+LR+',A)',.25,2)}
