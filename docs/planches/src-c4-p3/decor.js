/* ---------- planche C4 · P3 · décors : les archives (partie 1) et le vide (partie 2) ----------
   Méthode des décors du C1 (docs/decisions/2026-12-18-decors-c1-vivants.md) : tableau composé en trois plans, un point de fuite (VP),
   toute masse a trois faces (dessus, face, flanc tourné vers VP), pierre et rayonnages pièce à pièce, plans séparés par la brume,
   fixe cuit en calques, vie = peu de pièces froides et lentes réglées dans DEC_T. Une seule lumière chaude : la lanterne du Veilleur. */
const D=LB.da,TAU=Math.PI*2,W=960,H=540,KQ=2;
const cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},lp=(a,b,u)=>a+(b-a)*u,sg=(t,a,b)=>ez((t-a)/(b-a)),rn=D.rn;
const VX=250,HY=410,GY=432,DRIFT=414;          /* Veilleur (x, pieds) comme au C1 ; pied du Scribe ; ligne de la neige de papier */
const VP=[480,240],BY=374,TY=46,BX0=96,BX1=864;/* point de fuite ; pied et haut du mur du fond ; ses deux angles */
const PILE=[478,398];
const COLD=a=>'rgba(204,224,236,'+a+')',WARM=a=>'rgba(255,196,150,'+a+')';
const PAPER=['#7d93a3','#8ea4b3','#9bb0be','#6c8292'],DPAPER=['#3a4b58','#435563','#4c5e6c','#344451'],INK='#0b1118';
const DEC_T={
  lustre:{x:300,len:86,a:.06,f:.55,a2:.012,f2:1.3},
  neige:{n:26,v:[16,30]},                         /* neige qui entre par la vitre brisée */
  motes:{n:22},                                   /* givre en suspens dans la lumière de la fenêtre */
  leaves:{n:3},
  drip:[[176,203,7.5,0],[640,203,9,3.1],[332,203,11,5.2]],   /* gouttes de la coursive : x, y, période, décalage */
  scroll:{every:16,x:214,y:120},                  /* un rouleau glisse de son casier et tombe */
  page:{f:.5},                                    /* registre ouvert du premier plan : la page se soulève */
  nuage:{v:5},
  sea:[[328,.5,5,.6,0],[344,.62,-8,.75,1],[362,.78,12,.9,0],[392,.95,-10,1,1],[428,1.1,14,1,0]],          /* mer de feuillets derrière l'île : y, échelle, vitesse, opacité, sprite */
  seaN:[[512,1.5,-16,1,1]],                           /* devant l'île, au premier plan */
  ruins:[[96,214,.34,.12,0],[228,150,.24,-.2,1],[356,236,.3,.08,2],[905,250,.3,-.1,0],[604,96,.2,.3,1]],  /* x, y, échelle, angle, pièce */
  stream:{n:34,v:.035}};
const PP=pts=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
const fill=(c,p,col)=>{c.fillStyle=col;c.fill(p)};
const quad=(c,pts,col)=>fill(c,PP(pts),col);
const rim=(c,pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w||1.5;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
const layer=(fn,w,h)=>{w=w||W;h=h||H;const e=D.mk(w*KQ,h*KQ),x=e.getContext('2d');x.scale(KQ,KQ);fn(x);e._w=w;e._h=h;return e};
const put=(c,L,x,y,w,h)=>c.drawImage(L,x||0,y||0,w||L._w,h||L._h);
const fx=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(BY-VP[1]);             /* sol : x donné au pied du mur du fond, ramené à la hauteur y */
const sy=s=>VP[1]+(BY-VP[1])*s;                                     /* rangée du sol à la profondeur s (1 = mur du fond, >1 = plus près) */
const vs=(p,s)=>[VP[0]+(p[0]-VP[0])*s,VP[1]+(p[1]-VP[1])*s];        /* homothétie autour de VP : s<1 s'enfonce, s>1 s'approche */
function leaf(c,x,y,a,s,col,ink){c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;c.fillRect(-7*s,-5*s,14*s,10*s);
  if(ink){c.fillStyle='rgba(22,32,44,.45)';for(let i=0;i<3;i++)c.fillRect(-5*s,(-3+i*2.6)*s,(7+((i*5)%4))*s,.9*s)}
  c.fillStyle=COLD(.18);c.fillRect(-7*s,-5*s,14*s,1);c.restore()}

/* ======================= pièces des archives ======================= */
/* rangée de registres dans une case [x,y,w,h] : dos un à un, quelques-uns penchés, givre sur le haut */
function books(c,x,y,w,h,r,dark){let bx=x+1;const cols=dark?['#18232e','#1c2833','#15202a','#20282f']:['#24323f','#2b3947','#313e4a','#37383b','#283038'];
  while(bx<x+w-3){const bw=Math.min(x+w-bx-1,3.5+r()*5.5),hh=h*(.62+r()*.36);
    if(r()<.07){c.save();c.translate(bx,y+h);c.rotate(.3);c.fillStyle=cols[1];c.fillRect(0,-hh,bw,hh);c.restore();bx+=bw+hh*.3;continue}
    c.fillStyle=cols[(r()*cols.length)|0];c.fillRect(bx,y+h-hh,bw,hh);
    if(bw>5&&r()<.5){c.fillStyle='rgba(126,150,168,.28)';c.fillRect(bx+1,y+h-hh*.72,bw-2,1.4);c.fillRect(bx+1,y+h-hh*.28,bw-2,1.4)}
    if(r()<.34){c.fillStyle=COLD(.16);c.fillRect(bx,y+h-hh,bw,1.3)}
    bx+=bw+(r()<.1?5:.5)}}
/* travée de rayonnages vue de face : fond sombre, tablettes épaisses (dessus visible sous l'œil, dessous visible au-dessus), montants, givre */
function bay(c,x0,x1,y0,y1,n,seed,dark){const r=rn(seed),hgt=(y1-y0)/n;
  quad(c,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],dark?'#0a1017':'#0c131b');
  for(let i=0;i<n;i++){const ya=y0+i*hgt,yb=ya+hgt-5;books(c,x0+2,ya+5,x1-x0-4,hgt-10,r,dark);
    const below=yb>VP[1];                                   /* tablette : sous l'œil on voit son dessus, au-dessus son dessous */
    quad(c,[[x0,yb],[x1,yb],[x1,yb+5],[x0,yb+5]],dark?'#1a2531':'#202d3a');
    if(below){quad(c,[[x0,yb],[x1,yb],[x1-2,yb-2.5],[x0+2,yb-2.5]],dark?'#273543':'#31414f');c.fillStyle=COLD(dark?.18:.3);c.fillRect(x0+2,yb-2.5,x1-x0-4,1)}
    else{quad(c,[[x0,yb+5],[x1,yb+5],[x1-2,yb+7.5],[x0+2,yb+7.5]],'#070b10');c.fillStyle=COLD(dark?.12:.2);c.fillRect(x0,yb,x1-x0,1)}
    if(!dark)for(let k=0;k<(x1-x0)/16;k++)if(r()<.4){const ix=x0+5+r()*(x1-x0-10),il=3+r()*9;c.fillStyle='rgba(126,152,170,.5)';c.beginPath();c.moveTo(ix-1.6,yb+5);c.lineTo(ix+1.6,yb+5);c.lineTo(ix,yb+5+il);c.fill()}}
  D.brush(c,PP([[x0,y0],[x1,y0],[x1,y1],[x0,y1]]),[x0,y0,x1-x0,y1-y0],Math.round((x1-x0)*(y1-y0)/700),'rgba(5,9,14,.4)',seed+3,1.57,34,2.6)}
/* casiers à rouleaux (étage) */
function rack(c,x0,x1,y0,y1,seed){const r=rn(seed),cs=16;quad(c,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],'#0e161f');
  const nx=Math.floor((x1-x0)/cs),ox=x0+((x1-x0)-nx*cs)/2;
  for(let y=y0+2;y<y1-cs+3;y+=cs)for(let i=0;i<nx;i++){const x=ox+i*cs;
    c.fillStyle='#070b10';c.fillRect(x+1.5,y+1.5,cs-3,cs-3);c.fillStyle='#04070a';c.fillRect(x+1.5,y+1.5,cs-3,3);
    const n=r()<.14?0:r()<.5?2:3;for(let k=0;k<n;k++){const cx=x+5+(k%2)*6+(k>1?-3:0),cy=y+cs-5-(k>1?5:0),rr=2.8+r()*1;
      c.fillStyle=['#3a4b59','#445664','#34444f','#48463f'][(r()*4)|0];c.beginPath();c.arc(cx,cy,rr,0,TAU);c.fill();
      c.fillStyle='rgba(160,186,204,.35)';c.beginPath();c.arc(cx-.6,cy-.8,rr*.55,Math.PI,TAU);c.fill();
      c.fillStyle='rgba(14,20,28,.8)';c.beginPath();c.arc(cx,cy,rr*.32,0,TAU);c.fill()}
    if(r()<.07){c.fillStyle='#6c8191';c.fillRect(x+3,y+cs-5,9,2);c.fillStyle='#51606c';c.fillRect(x+10,y+cs-5,1.5,7)}}
  c.fillStyle='#1b2733';for(let y=y0;y<=y1;y+=cs)c.fillRect(x0,y,x1-x0,2);for(let i=0;i<=nx;i++)c.fillRect(ox+i*cs-1,y0,2,y1-y0);
  c.fillStyle=COLD(.2);for(let y=y0;y<=y1;y+=cs)c.fillRect(x0,y,x1-x0,.9);
  D.brush(c,PP([[x0,y0],[x1,y0],[x1,y1],[x0,y1]]),[x0,y0,x1-x0,y1-y0],36,'rgba(5,9,14,.4)',seed+1,0,40,3)}
/* pilier engagé à trois faces : face, flanc tourné vers VP, base et chapiteau ; pierres une à une */
function pier(c,x,w,y0,y1,seed){const r=rn(seed),d=x<VP[0]?1:-1,fw=5,xa=x-w/2,xb=x+w/2,fa=d>0?xb:xa-fw;
  quad(c,[[fa,y0],[fa+fw,y0],[fa+fw,y1],[fa,y1]],'#0d151d');                               /* flanc dans l'ombre, vers VP */
  quad(c,[[xa,y0],[xb,y0],[xb,y1],[xa,y1]],'#243240');
  for(let y=y0;y<y1;y+=17){const hh=Math.min(17,y1-y);c.fillStyle=['#243240','#283745','#202d3a','#2c3b49'][(r()*4)|0];c.fillRect(xa,y+.8,w,hh-1.2);
    if(r()<.5){const jx=xa+w*(.35+r()*.3);c.fillStyle='#141d27';c.fillRect(jx,y+.8,1,hh-1.2)}
    c.fillStyle=COLD(.1+.1*r());c.fillRect(xa,y+.8,w,.9)}
  D.brush(c,PP([[xa,y0],[xb,y0],[xb,y1],[xa,y1]]),[xa,y0,w,y1-y0],Math.round((y1-y0)/7),'rgba(6,10,15,.4)',seed+1,1.57,22,2);
  rim(c,[[d>0?xa:xb,y0],[d>0?xa:xb,y1]],COLD(.26),1.2);
  for(const [yy,hh,e] of [[y1-16,16,5],[y0,10,4]]){quad(c,[[xa-e,yy],[xb+e,yy],[xb+e,yy+hh],[xa-e,yy+hh]],'#2b3a48');
    quad(c,[[fa+(d>0?e:-e),yy],[fa+fw+(d>0?e:-e),yy],[fa+fw+(d>0?e:-e),yy+hh],[fa+(d>0?e:-e),yy+hh]],'#111a23');
    c.fillStyle=COLD(.36);c.fillRect(xa-e,yy,w+2*e,1.4);c.fillStyle='rgba(5,8,12,.5)';c.fillRect(xa-e,yy+hh-2,w+2*e,2)}}
/* allée qui s'enfonce derrière une arcade : cadres successifs ramenés vers VP, rayonnages sur ses deux flancs, brume pâle au fond */
function aisle(c,x0,x1,y0,y1,seed){const r=rn(seed),m=(x0+x1)/2,arch=new Path2D();const ah=(x1-x0)*.42;
  arch.moveTo(x0,y1);arch.lineTo(x0,y0+ah);arch.quadraticCurveTo(x0,y0,m,y0);arch.quadraticCurveTo(x1,y0,x1,y0+ah);arch.lineTo(x1,y1);arch.closePath();
  c.save();c.clip(arch);
  const S=[1,.84,.7,.58,.48,.4,.33,.27];c.fillStyle='#0b1219';c.fillRect(x0,y0,x1-x0,y1-y0);
  for(let i=S.length-2;i>=0;i--){const a=S[i],b=S[i+1],fog=i/(S.length-1);
    const A=[vs([x0,y0-40],a),vs([x1,y0-40],a),vs([x1,y1],a),vs([x0,y1],a)],B=[vs([x0,y0-40],b),vs([x1,y0-40],b),vs([x1,y1],b),vs([x0,y1],b)];
    const tone=k=>{const v=lp(k,118,fog*fog)|0;return'rgb('+(v*.52|0)+','+(v*.72|0)+','+(v*.9|0)+')'};
    quad(c,[A[3],A[2],B[2],B[3]],tone(40));                                               /* sol */
    quad(c,[A[0],A[1],B[1],B[0]],tone(16));                                               /* voûte */
    for(const [p,q,pb,qb] of [[A[0],A[3],B[0],B[3]],[A[1],A[2],B[1],B[2]]]){               /* flancs : rayonnages */
      quad(c,[p,q,qb,pb],tone(24));
      for(let j=1;j<6;j++){const u=j/6,ya=lp(p[1],q[1],u),yb=lp(pb[1],qb[1],u);rim(c,[[p[0],ya],[pb[0],yb]],'rgba(150,180,200,'+(.3-.2*fog)+')',1);
        if(j<6){const n=3;for(let k=0;k<n;k++){const v=(k+.2+r()*.5)/n,xx=lp(p[0],pb[0],v),yt=lp(ya,yb,v),hh=(lp(q[1]-p[1],qb[1]-pb[1],v)/6)*(.5+r()*.4);c.fillStyle=tone(30+r()*22);c.fillRect(Math.min(xx,xx+ (pb[0]-p[0])*.2),yt-hh,Math.abs(pb[0]-p[0])*.24+1,hh)}}}
      rim(c,[pb,qb],'rgba(8,12,18,.7)',2)}}
  const E=[vs([x0,y0-40],S[S.length-1]),vs([x1,y1],S[S.length-1])];c.fillStyle='#4f697d';c.fillRect(E[0][0],E[0][1],E[1][0]-E[0][0],E[1][1]-E[0][1]);
  c.fillStyle='#7d98ab';const ew=E[1][0]-E[0][0],eh=E[1][1]-E[0][1];c.fillRect(E[0][0]+ew*.36,E[0][1]+eh*.3,ew*.28,eh*.5);   /* une vitre, très loin */
  c.fillStyle='rgba(60,84,104,.12)';c.fillRect(x0,y0,x1-x0,y1-y0);
  c.restore();
  /* arcade : claveaux, intrados visible côté VP */
  c.strokeStyle='#2b3a48';c.lineWidth=7;c.stroke(arch);c.strokeStyle='#0b1118';c.lineWidth=1;
  for(let i=0;i<9;i++){const a=Math.PI+(i+.5)/9*Math.PI,px=m+Math.cos(a)*(x1-x0)/2,py=y0+ah+Math.sin(a)*ah;c.beginPath();c.moveTo(px-Math.cos(a)*3.5,py-Math.sin(a)*3.5);c.lineTo(px+Math.cos(a)*3.5,py+Math.sin(a)*3.5);c.stroke()}
  c.save();c.clip(arch);c.strokeStyle='#070b10';c.lineWidth=4;c.beginPath();const dd=m<VP[0]?-1:1;c.moveTo(dd<0?x0+4:x1-4,y1);c.lineTo(dd<0?x0+4:x1-4,y0+ah);c.stroke();c.restore();
  c.save();c.beginPath();c.rect(x0-6,y0-6,x1-x0+12,ah+8);c.clip();c.strokeStyle=COLD(.3);c.lineWidth=1.2;c.translate(0,-3.4);c.stroke(arch);c.restore()}
/* meuble à fiches, trois faces */
function catalogue(c,x,y){const w=84,h=88,dx=5,dy=-4;
  quad(c,[[x+w,y-h],[x+w+dx+3,y-h+dy],[x+w+dx+3,y+dy],[x+w,y]],'#121b24');
  const b=PP([[x,y-h],[x+w,y-h],[x+w,y],[x,y]]);fill(c,b,'#212e3a');
  quad(c,[[x,y-h],[x+w,y-h],[x+w+dx+3,y-h+dy],[x+dx+3,y-h+dy]],'#344453');
  for(let j=0;j<6;j++)for(let i=0;i<4;i++){const ax=x+4+i*20,ay=y-h+5+j*13.6;quad(c,[[ax,ay],[ax+17,ay],[ax+17,ay+11],[ax,ay+11]],'#2a3845');c.fillStyle='#17212b';c.fillRect(ax,ay+9.6,17,1.4);c.fillStyle='#8296a4';c.fillRect(ax+5,ay+2,7,3);c.fillStyle='#0f161d';c.fillRect(ax+7.5,ay+6.6,2,2)}
  quad(c,[[x+44,y-h+46],[x+61,y-h+46],[x+65,y-h+64],[x+40,y-h+64]],'#33424f');quad(c,[[x+40,y-h+64],[x+65,y-h+64],[x+65,y-h+68],[x+40,y-h+68]],'#1a242e');
  for(let k=0;k<5;k++){c.fillStyle=PAPER[k%4];c.fillRect(x+45+k*3,y-h+40-((k*3)%5),2,8)}
  D.brush(c,b,[x,y-h,w,h],16,'rgba(6,10,15,.4)',808,1.5,14,1.6);c.fillStyle=COLD(.4);c.fillRect(x,y-h,w,1.3);rim(c,[[x,y-h],[x,y]],COLD(.2),1);
  for(let i=0;i<3;i++){const ax=x+12+i*3,ay=y-h-11-i*8+dy*.5,ww=40-i*5;quad(c,[[ax,ay],[ax+ww,ay],[ax+ww,ay+8],[ax,ay+8]],i%2?'#2a3542':'#333d47');quad(c,[[ax,ay],[ax+ww,ay],[ax+ww+3,ay-2.5],[ax+3,ay-2.5]],'#46586a');c.fillStyle='#7f95a5';c.fillRect(ax+2,ay+2,ww-4,1.6)}
  c.fillStyle='rgba(3,6,10,.4)';c.beginPath();c.ellipse(x+w/2+6,y+3,w*.62,5,0,0,TAU);c.fill()}
/* fenêtre en ogive dans une embrasure profonde : ciel mat, crêtes, lune ; remplage de pierre à trois tons ; une vitre brisée */
const WIN={x:480,w:122,y0:60,y1:304};
function winPath(x,w,y0,y1){const p=new Path2D(),h=w*.62;p.moveTo(x-w/2,y1);p.lineTo(x-w/2,y0+h);p.quadraticCurveTo(x-w/2,y0+h*.3,x,y0);p.quadraticCurveTo(x+w/2,y0+h*.3,x+w/2,y0+h);p.lineTo(x+w/2,y1);p.closePath();return p}
function windowSky(c,t){const {x,w,y0,y1}=WIN,gl=winPath(x,w-16,y0+10,y1-4);c.save();c.clip(gl);
  c.fillStyle=D.lg(c,0,y0,0,y1,[[0,'#5f7f97'],[.6,'#7391a6'],[1,'#86a1b3']]);c.fillRect(x-w/2,y0,w,y1-y0);
  const mn=new Path2D();mn.arc(x+16,y0+88,34,0,TAU);fill(c,mn,'#a9bfcc');c.save();c.clip(mn);quad(c,[[x-20,y0+96],[x+52,y0+84],[x+52,y0+124],[x-20,y0+124]],'#97aebd');D.brush(c,mn,[x-18,y0+54,68,68],22,'rgba(110,135,155,.3)',73,0,14,2);c.restore();
  if(t!=null){for(let i=0;i<2;i++){const cx=x-w+((t*DEC_T.nuage.v*(i?1.6:1)+i*150)%(w*2.4));c.fillStyle=i?'rgba(96,122,142,.8)':'rgba(120,146,164,.75)';for(let k=0;k<5;k++){c.beginPath();c.ellipse(cx+k*17,y0+70+i*44+Math.sin(k*2)*4,20,7+((k*3)%4),0,0,TAU);c.fill()}}}
  /* crêtes enneigées, loin */
  const r=rn(41);for(const [base,col,hi] of [[y1-86,'#617f95','#8aa5b6'],[y1-60,'#4b677c','#7693a6']]){const pts=[[x-w/2,y1]];for(let i=0;i<=8;i++)pts.push([x-w/2+i*w/8,base-((i%2)?24+r()*20:r()*8)]);pts.push([x+w/2,y1]);quad(c,pts,col);
    for(let i=1;i<8;i+=2){const p=pts[i+1];quad(c,[p,[p[0]+9,p[1]+14],[p[0]+2,p[1]+11],[p[0]-3,p[1]+18]],hi)}}
  c.fillStyle='rgba(96,124,144,.5)';c.fillRect(x-w/2,y1-44,w,44);
  D.brush(c,gl,[x-w/2,y0,w,y1-y0],46,'rgba(196,216,230,.2)',72,-.9,22,1.8);          /* givre sur les vitres */
  c.restore()}
function windowStone(c){const {x,w,y0,y1}=WIN,out=winPath(x,w+26,y0-16,y1),inn=winPath(x,w-16,y0+10,y1-4);
  const st=new Path2D();st.addPath(out);st.addPath(inn);c.save();c.clip(st,'evenodd');
  c.fillStyle='#2a3947';c.fillRect(x-w,y0-30,w*2,y1-y0+40);
  /* embrasure : ébrasement visible des deux côtés, plus sombre en haut */
  const mid=winPath(x,w+2,y0-2,y1);const e=new Path2D();e.addPath(mid);e.addPath(inn);c.save();c.clip(e,'evenodd');c.fillStyle='#16202a';c.fillRect(x-w,y0-30,w*2,y1-y0+40);c.fillStyle='#1d2935';c.fillRect(x-w,y0-30,w,y1-y0+40);c.restore();
  const r=rn(74);for(let i=0;i<26;i++){const a=r()*TAU;c.fillStyle=r()<.5?'rgba(8,12,18,.35)':'rgba(120,146,166,.12)';const px=x+(r()-.5)*(w+24),py=y0-16+r()*(y1-y0+16);c.fillRect(px,py,8+r()*10,1.2)}
  c.restore();
  c.strokeStyle='#0b1118';c.lineWidth=1;const m2=winPath(x,w+26,y0-16,y1);
  for(let i=0;i<11;i++){const a=Math.PI+(i+.5)/11*Math.PI,R1=(w+26)/2,R0=(w+2)/2;const cy=y0+w*.5;c.beginPath();c.moveTo(x+Math.cos(a)*R0,cy+Math.sin(a)*R0*1.02);c.lineTo(x+Math.cos(a)*R1,cy+Math.sin(a)*R1*1.1);c.stroke()}
  c.save();c.beginPath();c.rect(x-w,y0-30,w,y1-y0);c.clip();c.strokeStyle=COLD(.34);c.lineWidth=1.4;c.stroke(m2);c.restore();
  /* remplage : meneau central, deux lancettes, un oculus ; plombs fins */
  c.save();c.clip(inn);c.strokeStyle='#0e161e';c.lineWidth=1.2;c.beginPath();for(let yy=y0+34;yy<y1;yy+=22){c.moveTo(x-w/2,yy);c.lineTo(x+w/2,yy)}for(const xx of [x-w*.3,x-w*.14,x+w*.14,x+w*.3]){c.moveTo(xx,y0+20);c.lineTo(xx,y1)}c.stroke();
  const tr=new Path2D();tr.rect(x-3.5,y0+70,7,y1-y0);const lw=(w-16)/2;for(const s of [-1,1]){const cx=x+s*lw/2;tr.moveTo(cx-lw/2-1,y0+108);tr.quadraticCurveTo(cx-lw/2,y0+78,cx,y0+70);tr.quadraticCurveTo(cx+lw/2,y0+78,cx+lw/2+1,y0+108);tr.lineTo(cx+lw/2-4,y0+108);tr.quadraticCurveTo(cx+lw/2-5,y0+84,cx,y0+77);tr.quadraticCurveTo(cx-lw/2+5,y0+84,cx-lw/2+4,y0+108);tr.closePath()}
  tr.moveTo(x+19,y0+46);tr.arc(x,y0+46,19,0,TAU);tr.moveTo(x+13,y0+46);tr.arc(x,y0+46,13,0,TAU,true);
  c.fillStyle='#1b2632';c.fill(tr,'evenodd');c.fillRect(x-w/2,y0+176,w,6);c.fillStyle=COLD(.3);c.fillRect(x-3.5,y0+70,1.2,y1-y0);c.fillRect(x-w/2,y0+176,w,1.2);
  /* vitre brisée : le noir du dehors, la neige entre par là */
  quad(c,[[x-w/2+8,y1-4],[x-w/2+8,y1-50],[x-w/2+20,y1-64],[x-w/2+30,y1-44],[x-w/2+40,y1-58],[x-8,y1-30],[x-8,y1-4]],'#101a24');
  rim(c,[[x-w/2+8,y1-50],[x-w/2+20,y1-64],[x-w/2+30,y1-44],[x-w/2+40,y1-58],[x-8,y1-30]],COLD(.5),1);
  c.restore();
  /* appui : dessus visible (sous l'œil), face, neige posée */
  quad(c,[[x-w/2-22,y1],[x+w/2+22,y1],[x+w/2+16,y1-7],[x-w/2-16,y1-7]],'#3a4b5a');quad(c,[[x-w/2-22,y1],[x+w/2+22,y1],[x+w/2+22,y1+12],[x-w/2-22,y1+12]],'#243240');
  c.fillStyle='#7e96a8';c.beginPath();c.ellipse(x-22,y1-5,34,4,0,Math.PI,TAU);c.fill();c.fillStyle=COLD(.4);c.fillRect(x-w/2-22,y1,w+44,1.3);c.fillStyle='rgba(4,7,11,.5)';c.fillRect(x-w/2-22,y1+10,w+44,2)}
/* coursive : dalle en saillie (dessous visible, au-dessus de l'œil), corbeaux, balustrade à balustres */
function coursive(c,x0,x1,seed){const y=176,r=rn(seed);
  quad(c,[[x0,y+12],[x1,y+12],[x1,y+38],[x0,y+38]],'rgba(4,7,11,.55)');                    /* ombre portée sous la dalle */
  for(let x=x0+12;x<x1;x+=38){const d=x<VP[0]?1:-1;quad(c,[[x-5,y+12],[x+5,y+12],[x+3,y+30],[x-3,y+30]],'#1c2833');quad(c,[[x+5*d,y+12],[x+8*d,y+12],[x+5*d,y+30],[x+3*d,y+30]],'#0c131a');c.fillStyle=COLD(.2);c.fillRect(x-5,y+12,10,1)}
  quad(c,[[x0-3,y+12],[x1+3,y+12],[x1,y+18],[x0,y+18]],'#0b1118');                         /* dessous de la dalle */
  quad(c,[[x0-3,y],[x1+3,y],[x1+3,y+12],[x0-3,y+12]],'#2b3a48');for(let x=x0;x<x1;x+=26+r()*12){c.fillStyle='#17212b';c.fillRect(x,y+1,1,11)}
  c.fillStyle=COLD(.36);c.fillRect(x0-3,y,x1-x0+6,1.4);
  for(let x=x0+7;x<x1-3;x+=10){c.fillStyle='#1d2934';c.fillRect(x-1.6,y-22,3.2,22);c.fillStyle='#2a3947';c.fillRect(x-2.6,y-14,5.2,6);c.fillStyle=COLD(.16);c.fillRect(x-1.6,y-22,.9,22)}
  quad(c,[[x0-2,y-28],[x1+2,y-28],[x1+2,y-22],[x0-2,y-22]],'#2e3d4b');quad(c,[[x0-2,y-28],[x1+2,y-28],[x1,y-30.5],[x0,y-30.5]],'#162029');c.fillStyle=COLD(.4);c.fillRect(x0-2,y-28,x1-x0+4,1.3);
  for(let x=x0+4;x<x1;x+=7+r()*6){const l=3+r()*11;c.fillStyle='rgba(126,152,170,.5)';c.beginPath();c.moveTo(x-1.8,y+12);c.lineTo(x+1.8,y+12);c.lineTo(x,y+12+l);c.fill()}}
/* mur latéral en fuite : rayonnages dont les tablettes filent vers VP. side -1 gauche, +1 droite. Paramètres (s, y au plan du fond). */
function sideWall(c,side){const X=side<0?BX0:BX1,S1=side<0?(VP[0]+2)/(VP[0]-BX0):(W+2-VP[0])/(BX1-VP[0]);const P=(s,y)=>vs([X,y],s);
  quad(c,[P(1,TY),P(S1,TY),P(S1,BY),P(1,BY)],'#090f15');
  const rows=[TY+12,90,134,176,214,254,294,334,BY],cols=[1,1.07,1.15,1.24,S1],r=rn(side<0?51:52);
  for(let j=0;j<cols.length-1;j++)for(let i=0;i<rows.length-1;i++){if(i===3)continue;const a=cols[j],b=cols[j+1],y0=rows[i],y1=rows[i+1];
    const n=5;for(let k=0;k<n;k++){if(r()<.1)continue;const u0=k/n,u1=(k+.86)/n,sa=lp(a,b,u0)+.004,sb=lp(a,b,u1),hh=(y1-y0-6)*(.55+r()*.4);
      quad(c,[P(sa,y1-5-hh),P(sb,y1-5-hh),P(sb,y1-5),P(sa,y1-5)],['#17212b','#1b2732','#141d26','#1f2a34'][(r()*4)|0])}
    quad(c,[P(a,y1-5),P(b,y1-5),P(b,y1),P(a,y1)],'#1d2935');rim(c,[P(a,y1-5),P(b,y1-5)],COLD(.2),1)}
  for(let j=0;j<cols.length;j++){const s=cols[j],w=.012;quad(c,[P(s,TY),P(s+w,TY),P(s+w,BY),P(s,BY)],'#212e3a');rim(c,[P(s,TY),P(s,BY)],COLD(.18),1)}
  /* la coursive court aussi le long du mur latéral */
  quad(c,[P(1,176),P(S1,176),P(S1,190),P(1,190)],'#263442');quad(c,[P(1,190),P(S1,190),P(S1,196),P(1,196)],'#080d12');rim(c,[P(1,176),P(S1,176)],COLD(.3),1.2);
  quad(c,[P(1,148),P(S1,148),P(S1,154),P(1,154)],'#2a3947');for(let s=1.01;s<S1;s+=.022){quad(c,[P(s,154),P(s+.006,154),P(s+.006,176),P(s,176)],'#1a2530')}
  const wp=PP([P(1,TY),P(S1,TY),P(S1,BY),P(1,BY)]);D.brush(c,wp,[side<0?0:BX1,0,100,420],40,'rgba(4,7,11,.45)',side<0?53:54,1.4,40,3);
  c.fillStyle='rgba(4,7,12,.3)';c.fill(wp);
  rim(c,[P(1,TY),P(1,BY)],'rgba(4,7,11,.9)',3)}
/* plafond : solives qui filent vers VP, entraits, givre */
function ceiling(c){quad(c,[[0,0],[W,0],[W,TY],[0,TY]],'#070b10');
  for(let i=0;i<=12;i++){const x=BX0+i*(BX1-BX0)/12,a=vs([x-4,TY],3),b=vs([x+4,TY],3);quad(c,[[x-4,TY],[x+4,TY],b,a],i%2?'#18222c':'#141d26');rim(c,[[x-4,TY],a],COLD(.12),1)}
  for(const s of [1.5,2.3]){const y=VP[1]+(TY-VP[1])*s;quad(c,[[0,y],[W,y],[W,y+7*s],[0,y+7*s]],'#1c2732');c.fillStyle='#0a0f15';c.fillRect(0,y+7*s,W,3*s);c.fillStyle=COLD(.16);c.fillRect(0,y,W,1.2)}}
/* sol en fuite : dalles une à une, joints décalés, liseré sur l'arête du fond ; clip facultatif */
function floor(c,y0,y1,seed){const r=rn(seed||88),S=[1,1.12,1.27,1.46,1.7,2.0,2.36],T=['#1e2b38','#22303d','#263543','#1a2632'];
  c.fillStyle='#121a23';c.fillRect(0,y0,W,y1-y0);
  for(let i=0;i<S.length-1;i++){const ya=sy(S[i]),yb=sy(S[i+1]);if(yb<y0||ya>y1)continue;const off=(i%2)*40;
    for(let u=-1500+off;u<2460;u+=80){const p=[[fx(u,ya)+1,ya+1],[fx(u+80,ya)-1,ya+1],[fx(u+80,yb)-1,yb-.6],[fx(u,yb)+1,yb-.6]];if(p[1][0]<0||p[0][0]>W&&p[3][0]>W){r();r();continue}
      quad(c,p,T[(r()*4)|0]);c.strokeStyle=COLD(.08+.08*r());c.lineWidth=1;c.beginPath();c.moveTo(p[0][0],p[0][1]+.5);c.lineTo(p[1][0],p[1][1]+.5);c.stroke()}}
  const fl=PP([[0,y0],[W,y0],[W,y1],[0,y1]]);D.brush(c,fl,[0,y0,W,y1-y0],130,'rgba(150,180,200,.05)',89,0,40,2);D.brush(c,fl,[0,y0,W,y1-y0],90,'rgba(5,8,12,.3)',90,0,30,3)}
/* neige de papier au pied du mur, en fuite (plus gros devant) */
function drift(c,x0,x1,y0,y1,n,seed){const r=rn(seed);const top=Array.from({length:28},(_,i)=>[x0+(x1-x0)*i/27,y0+4-Math.sin(i*1.3)*3-r()*5]);
  const m=PP([[x0,y1+2],...top,[x1,y1+2]]);fill(c,m,'#24313b');D.brush(c,m,[x0,y0-8,x1-x0,y1-y0+12],100,'rgba(16,26,36,.3)',seed+1,0,16,2);
  for(let i=0;i<n;i++){const y=y0+r()*(y1-y0),k=(y-y0)/(y1-y0);leaf(c,x0+r()*(x1-x0),y,(r()-.5)*1.6,.5+k*.55,(k>.7&&r()<.15?PAPER:DPAPER)[(r()*4)|0],r()<.3)}
  rim(c,top,COLD(.12),1)}
function pile(c){const r=rn(301),[px,py]=PILE;
  c.fillStyle='rgba(3,6,10,.4)';c.beginPath();c.ellipse(px-6,py+20,74,8,0,0,TAU);c.fill();
  for(let i=0;i<5;i++){const w=46-i*3,x=px+20+i*1.5,y=py+8-i*9;quad(c,[[x,y],[x+w,y],[x+w,y+9],[x,y+9]],i%2?'#2a3542':'#313a44');quad(c,[[x,y],[x+w,y],[x+w-4,y-3],[x-4,y-3]],'#44566a');c.fillStyle='#7f95a5';c.fillRect(x+2,y+2,w-4,2);c.fillStyle=COLD(.3);c.fillRect(x-4,y-3,w,1.1)}
  const m=PP([[px-70,py+20],[px-58,py+2],[px-30,py-14],[px-6,py-20],[px+18,py-12],[px+30,py+4],[px+44,py+20]]);fill(c,m,'#4c6071');
  for(let i=0;i<90;i++){const a=r()*Math.PI,rr=r();leaf(c,px-12+Math.cos(a)*56*rr,py+16-Math.sin(a)*32*rr,(r()-.5)*1.4,.9,PAPER[(r()*4)|0],r()<.6)}
  rim(c,[[px-58,py+2],[px-30,py-14],[px-6,py-20],[px+18,py-12]],COLD(.3),1.4)}
/* échelle roulante appuyée à la coursive */
function ladder(c,x,yb,yt){const a=[x,yb],b=[x-10,yt];for(const o of [0,22]){c.strokeStyle='#0c1219';c.lineWidth=6.4;c.beginPath();c.moveTo(a[0]+o,a[1]);c.lineTo(b[0]+o*.9,b[1]);c.stroke();c.strokeStyle='#26343f';c.lineWidth=4.4;c.stroke()}
  c.strokeStyle='#202c37';c.lineWidth=3.4;c.beginPath();for(let u=.06;u<1;u+=.105){c.moveTo(lp(a[0],b[0],u),lp(a[1],b[1],u));c.lineTo(lp(a[0]+22,b[0]+20,u),lp(a[1],b[1],u))}c.stroke();
  rim(c,[[a[0]+24,a[1]],[b[0]+22,b[1]]],COLD(.26),1.1);c.fillStyle='rgba(3,6,10,.4)';c.beginPath();c.ellipse(x+12,yb+2,22,3.5,0,0,TAU);c.fill()}

function paintArchive(c){
  c.fillStyle='#0c131b';c.fillRect(0,0,W,H);
  ceiling(c);
  /* mur du fond : étage de casiers, coursive, rayonnages, deux allées profondes, fenêtre */
  const PX=[110,262,414,546,698,850];
  quad(c,[[BX0,TY],[BX1,TY],[BX1,BY],[BX0,BY]],'#101922');
  for(const [a,b,k] of [[0,1,'a'],[1,2,'s'],[3,4,'s'],[4,5,'a']]){const x0=PX[a]+11,x1=PX[b]-11;
    rack(c,x0,x1,TY+14,148,x0);
    if(k==='a'){quad(c,[[x0,214],[x1,214],[x1,BY],[x0,BY]],'#1d2935');const r=rn(x0);for(let y=214;y<BY;y+=16){let x=x0+((y/16|0)%2)*14-14;while(x<x1){const w=24+r()*10;c.fillStyle=['#1d2935','#212e3a','#1a2530'][(r()*3)|0];c.fillRect(Math.max(x0,x)+.6,y+.6,Math.min(x1,x+w)-Math.max(x0,x)-1.2,14.8);x+=w}}
      aisle(c,x0+18,x1-18,226,BY,x0+9)}
    else bay(c,x0,x1,214,BY,4,x0*3+1,false)}
  /* travée centrale : mur de pierre et fenêtre */
  {const x0=PX[2]+11,x1=PX[3]-11,r=rn(7);for(let y=TY+14;y<BY;y+=16){let x=x0+((y/16|0)%2)*14-14;while(x<x1){const w=24+r()*10;c.fillStyle=['#1d2935','#212e3a','#1a2530','#243240'][(r()*4)|0];c.fillRect(Math.max(x0,x)+.6,y+.6,Math.min(x1,x+w)-Math.max(x0,x)-1.2,14.8);x+=w}}}
  windowSky(c,null);windowStone(c);
  coursive(c,PX[0]+11,PX[2]-11,3);coursive(c,PX[3]+11,PX[5]-11,4);
  for(let i=0;i<PX.length;i++)pier(c,PX[i],22,TY+14,BY,20+i);
  /* corniche à modillons */
  quad(c,[[BX0,TY],[BX1,TY],[BX1,TY+14],[BX0,TY+14]],'#2a3947');quad(c,[[BX0,TY+14],[BX1,TY+14],[BX1,TY+18],[BX0,TY+18]],'#0a0f15');c.fillStyle=COLD(.3);c.fillRect(BX0,TY+13,BX1-BX0,1.2);
  for(let x=BX0+10;x<BX1;x+=24){quad(c,[[x-4,TY+14],[x+4,TY+14],[x+3,TY+22],[x-3,TY+22]],'#1e2a36');const l=4+((x*7)%9);c.fillStyle='rgba(126,152,170,.55)';c.beginPath();c.moveTo(x+8,TY+18);c.lineTo(x+11,TY+18);c.lineTo(x+9.5,TY+18+l);c.fill()}
  /* voile froid sur le mur du fond (il recule), sauf la fenêtre */
  {const wp=new Path2D();wp.rect(BX0,TY,BX1-BX0,BY-TY);wp.addPath(winPath(WIN.x,WIN.w-16,WIN.y0+10,WIN.y1-4));c.save();c.clip(wp,'evenodd');c.fillStyle='rgba(18,30,42,.34)';c.fillRect(0,0,W,BY);c.restore()}
  sideWall(c,-1);sideWall(c,1);
  floor(c,BY,H);
  /* plinthe et ombre de contact du mur */
  c.fillStyle=D.lg(c,0,BY,0,BY+22,[[0,'rgba(3,6,10,.6)'],[1,'rgba(3,6,10,0)']]);c.fillRect(BX0,BY,BX1-BX0,22);
  /* lumière froide de la fenêtre sur les dalles : aplat en fuite, barreau du meneau ; pas de rayon */
  {const a=[430,530],s0=1.02,s1=1.62;quad(c,[[fx(a[0],sy(s0)),sy(s0)],[fx(a[1],sy(s0)),sy(s0)],[fx(a[1]+26,sy(s1)),sy(s1)],[fx(a[0]-26,sy(s1)),sy(s1)]],'rgba(150,184,206,.09)');
    quad(c,[[fx(a[0]+8,sy(1.1)),sy(1.1)],[fx(a[1]-8,sy(1.1)),sy(1.1)],[fx(a[1]+6,sy(1.5)),sy(1.5)],[fx(a[0]-6,sy(1.5)),sy(1.5)]],'rgba(150,184,206,.07)');
    quad(c,[[fx(477,sy(s0)),sy(s0)],[fx(483,sy(s0)),sy(s0)],[fx(484,sy(s1)),sy(s1)],[fx(476,sy(s1)),sy(s1)]],'rgba(8,13,19,.3)')}
  D.mist(c,358,60,'46,66,84',.5,0,11);
  drift(c,BX0-40,BX1+40,BY+18,DRIFT+6,380,12);
  catalogue(c,300,400);ladder(c,388,402,150);
  pile(c);
  /* flaque chaude de la lanterne (aplat mat) */
  c.fillStyle='rgba(255,196,130,.07)';c.beginPath();c.ellipse(275,418,150,22,0,0,TAU);c.fill();c.fillStyle='rgba(255,196,130,.06)';c.beginPath();c.ellipse(275,418,80,12,0,0,TAU);c.fill();
}
/* premier plan des archives : masses sombres et nettes, liseré pâle (dessinées après les personnages) */
function paintFront(c){
  /* à gauche : registres géants renversés, chandelier éteint */
  const B=(x,y,w,h,a,col)=>{c.save();c.translate(x,y);c.rotate(a);quad(c,[[0,0],[w,0],[w,h],[0,h]],col);quad(c,[[0,0],[w,0],[w+8,-7],[8,-7]],'#1b2631');quad(c,[[w,0],[w+8,-7],[w+8,h-7],[w,h]],'#06090d');c.fillStyle='#34424e';c.fillRect(3,4,w-6,3);c.fillRect(w*.2,0,3,h);c.fillRect(w*.78,0,3,h);c.fillStyle=COLD(.34);c.fillRect(8,-7,w,1.4);c.restore()};
  B(-30,506,170,30,0,'#0d141b');B(-14,478,140,28,-.03,'#10181f');B(6,452,120,26,.05,'#0c1319');B(118,520,90,24,-.42,'#0e151c');
  for(let i=0;i<8;i++)leaf(c,30+i*24,446+((i*13)%60),i*.9,1.5,DPAPER[i%4],true);
  /* à droite : coin d'une table de lecture, encrier gelé, pile */
  quad(c,[[820,470],[W+10,452],[W+10,H],[792,H]],'#0b1117');quad(c,[[820,470],[W+10,452],[W+10,460],[820,479]],'#17212b');rim(c,[[820,470],[W+10,452]],COLD(.36),1.6);
  quad(c,[[800,479],[820,479],[812,H],[792,H]],'#070b10');
  quad(c,[[902,438],[922,436],[924,456],[904,458]],'#0d141b');c.fillStyle=COLD(.3);c.fillRect(902,437,20,1.3);
  c.fillStyle='rgba(126,152,170,.5)';for(let x=826;x<W;x+=13){const l=5+((x*5)%13);c.beginPath();c.moveTo(x-2,479-(x-820)*.128);c.lineTo(x+2,479-(x-820)*.128);c.lineTo(x,479-(x-820)*.128+l);c.fill()}}
/* registre ouvert du premier plan (sur la table) : une page se soulève */
function openBook(c,t){const x=868,y=462,a=-.13,k=.5+.5*Math.sin(t*DEC_T.page.f);c.save();c.translate(x,y);c.rotate(a);
  quad(c,[[-34,-2],[34,-2],[36,3],[-36,3]],'#10181f');quad(c,[[-32,-5],[0,-3],[0,1],[-32,-1]],'#55697a');quad(c,[[0,-3],[32,-5],[32,-1],[0,1]],'#4b5f70');
  c.fillStyle='rgba(18,26,36,.5)';for(let i=0;i<4;i++)c.fillRect(-28+i*1,-4+i*.9,22,.7);
  const lift=k*13;c.fillStyle='#62788a';c.beginPath();c.moveTo(0,-3);c.quadraticCurveTo(14,-5-lift,30-k*6,-5-lift*.7);c.lineTo(31,-4.6);c.quadraticCurveTo(14,-4,0,-2.4);c.fill();
  c.strokeStyle=COLD(.4);c.lineWidth=1;c.beginPath();c.moveTo(0,-3);c.quadraticCurveTo(14,-5-lift,30-k*6,-5-lift*.7);c.stroke();c.restore()}
/* lustre éteint qui se balance : couronne en volume, bougies gelées, stalactites */
function chandelier(c,t){const K=DEC_T.lustre,a=Math.sin(t*K.f)*K.a+Math.sin(t*K.f2)*K.a2;c.save();c.translate(K.x,-6);c.rotate(a);
  for(let i=0;i<10;i++){c.fillStyle=i%2?'#1d2833':'#121a22';c.fillRect(-2,4+i*8,4,6.4)}
  c.strokeStyle='#18222c';c.lineWidth=1.6;c.beginPath();for(const x of [-50,-18,18,50]){c.moveTo(0,K.len-4);c.lineTo(x,K.len+12)}c.stroke();
  c.fillStyle='#0b1118';c.beginPath();c.ellipse(0,K.len+14,54,9,0,0,TAU);c.fill();c.fillStyle='#1d2934';c.beginPath();c.ellipse(0,K.len+11,54,9,0,0,TAU);c.fill();c.fillStyle='#090e13';c.beginPath();c.ellipse(0,K.len+11,42,6,0,0,TAU);c.fill();
  c.strokeStyle=COLD(.34);c.lineWidth=1.2;c.beginPath();c.ellipse(0,K.len+11,54,9,0,Math.PI*1.05,Math.PI*1.95);c.stroke();
  for(let i=0;i<7;i++){const an=Math.PI*(1+i/6)*-1,x=Math.cos(Math.PI*i/6)*-50,y=K.len+11+Math.sin(Math.PI*i/6)*8.4;c.fillStyle='#556b7d';c.fillRect(x-2.6,y-15,5.2,15);c.fillStyle='#6f8798';c.fillRect(x-2.6,y-15,1.6,15);c.fillStyle=COLD(.4);c.fillRect(x-2.6,y-15,5.2,1.2);c.fillStyle='#0b1118';c.fillRect(x-.5,y-19,1,4);
    const l=9+((i*5)%4)*6;c.fillStyle='rgba(126,152,170,.6)';c.beginPath();c.moveTo(x-2.4,y+6);c.lineTo(x+2.4,y+6);c.lineTo(x-a*50,y+6+l);c.fill()}
  c.restore();
  const r=rn(31);for(let i=0;i<7;i++){const ph=r(),u=(t*.22+ph)%1,x=K.x-40+r()*80+Math.sin(t*K.f)*8;c.fillStyle='rgba(176,200,216,'+(.5*(1-u))+')';c.fillRect(x,K.len+20+u*300,1.5,1.5)}}
/* vie des archives (derrière les personnages) */
function lifeArchive(c,t){
  windowSky(c,t);put(c,WINL,WIN.x-100,WIN.y0-40);
  chandelier(c,t);
  /* neige qui entre par la vitre brisée et descend jusqu'aux dalles */
  {const r=rn(9),K=DEC_T.neige;for(let i=0;i<K.n;i++){const v=lp(K.v[0],K.v[1],r()),ph=r(),u=(t*v/150+ph)%1,x=432+u*lp(-60,90,r())+Math.sin(t*.8+i)*6,y=268+u*150;c.fillStyle='rgba(196,216,230,'+(.55*Math.sin(u*Math.PI))+')';const s=1+r()*1.4;c.fillRect(x,y,s,s)}}
  /* givre en suspens dans la lumière de la fenêtre */
  {const r=rn(14);for(let i=0;i<DEC_T.motes.n;i++){const x=420+r()*130+Math.sin(t*.3+i)*8,y=310+r()*110+Math.sin(t*.23+i*2)*6;c.fillStyle='rgba(190,212,226,'+(.12+.12*Math.sin(t*.9+i*1.7))+')';c.fillRect(x,y,1.3,1.3)}}
  /* gouttes de la coursive */
  for(const [x,y,P,o] of DEC_T.drip){const u=((t+o)%P)/P;if(u<.16){const k=u/.16;c.fillStyle='rgba(190,214,230,.7)';c.fillRect(x-.8,y+k*k*(BY+20-y),1.6,4)}else if(u<.22){c.strokeStyle='rgba(190,214,230,'+(.5*(1-(u-.16)/.06))+')';c.lineWidth=1;c.beginPath();c.ellipse(x,BY+22,(u-.16)*120,(u-.16)*30,0,0,TAU);c.stroke()}}
  /* un rouleau glisse de son casier et tombe */
  {const K=DEC_T.scroll,u=(t%K.every);if(u<1.6){const k=u<.7?0:(u-.7),x=K.x+ez(u/.7)*8,y=K.y+k*k*330;if(y<BY+26){c.save();c.translate(x,y);c.rotate(k*5);c.fillStyle='#6c8191';c.fillRect(-7,-2,14,4);c.fillStyle='#8fa5b4';c.fillRect(-7,-2,14,1.2);c.restore()}}}
}
function looseLeaves(c,t,n){const r=rn(19);for(let i=0;i<n;i++){const sp=.05+r()*.05,ph=r(),u=(t*sp+ph)%1,x=W+40-u*(W+120),y=120+r()*220+Math.sin(u*TAU*2+i)*26;leaf(c,x,y,t*(.8+r())+i,.9,PAPER[i%4],true)}}
function snow(c,t,a){const r=rn(9);for(let i=0;i<50;i++){const x0=r()*W,v=14+r()*22,ph=r()*H,y=(ph+t*v)%H,x=x0+Math.sin(t*.6+i)*14;c.fillStyle='rgba(196,216,230,'+(a*(.2+r()*.35))+')';const s=1+r()*1.6;c.fillRect(x,y,s,s)}}

/* ======================= le vide (partie 2) ======================= */
/* île : ce qui reste du plancher des archives. Bord du fond arraché, côté du Scribe emporté (la brèche de droite) */
const ISLE=[[-10,378],[60,374],[96,380],[150,372],[210,376],[262,362],[280,376],[352,379],[414,366],[430,378],[486,382],[540,376],[566,388],[590,384],[604,400],[632,404],[650,422],[684,428],[700,446],[742,456],[730,470],[-10,470]];
function isleShape(){return PP(ISLE)}
function paintVoid(c){
  c.fillStyle=D.lg(c,0,0,0,H,[[0,'#04070c'],[.5,'#09111a'],[1,'#0e1822']]);c.fillRect(0,0,W,H);
  D.stars(c,0,300,430,17,.9);
  /* nuée au pinceau, sans halo */
  {const rr=rn(61);for(let i=0;i<30;i++){const x=-60+rr()*1080,y=250-x*.14+(rr()-.5)*110,w=80+rr()*170,h=12+rr()*24;c.fillStyle=i%3?'rgba(24,36,50,.45)':'rgba(40,56,74,.3)';c.beginPath();c.ellipse(x,y,w,h,-.14,0,TAU);c.fill()}}
  /* lune immense et mate, peinte : mers en aplats, liseré */
  const mx=800,my=128,R=128,mn=new Path2D();mn.arc(mx,my,R,0,TAU);
  fill(c,mn,D.lg(c,0,my-R,0,my+R,[[0,'#9db4c4'],[.6,'#87a0b1'],[1,'#6a8396']]));
  c.save();c.clip(mn);for(const [x,y,rx,ry,a] of [[-50,-40,54,34,.3],[40,20,70,40,-.2],[-20,70,60,26,.1],[70,-70,30,20,0],[-90,30,26,36,.2]]){c.fillStyle='rgba(84,108,128,.4)';c.beginPath();c.ellipse(mx+x,my+y,rx,ry,a,0,TAU);c.fill()}
  D.brush(c,mn,[mx-R,my-R,2*R,2*R],90,'rgba(66,88,108,.3)',63,.3,34,4);quad(c,[[mx-R,my+R*.4],[mx+R,my+R*.05],[mx+R,my+R],[mx-R,my+R]],'rgba(50,70,90,.3)');c.restore();
  c.strokeStyle='rgba(190,212,226,.4)';c.lineWidth=1.5;c.beginPath();c.arc(mx,my,R-.7,Math.PI*1.05,Math.PI*1.8);c.stroke();
  D.mist(c,318,70,'36,52,68',.5,40,12);
}
/* morceaux d'archives qui dérivent, en volume (face, flanc, dessus) : rayonnage, arcade, pan de coursive */
const RUIN=[0,1,2].map(k=>layer(c=>{c.translate(20,20);
  if(k===0){quad(c,[[100,6],[116,0],[116,170],[100,176]],'#0a1017');bay(c,0,100,6,176,4,91,true);quad(c,[[0,6],[100,6],[116,0],[16,0]],'#2c3c4a');rim(c,[[0,6],[0,176]],COLD(.3),1.5);quad(c,[[0,176],[30,190],[52,178],[70,196],[100,176]],'#0c131b')}
  else if(k===1){quad(c,[[0,40],[120,40],[120,180],[0,180]],'#1b2733');const a=new Path2D();a.moveTo(22,180);a.lineTo(22,96);a.quadraticCurveTo(22,60,60,60);a.quadraticCurveTo(98,60,98,96);a.lineTo(98,180);c.save();c.globalCompositeOperation='destination-out';c.fill(a);c.restore();quad(c,[[120,40],[134,32],[134,172],[120,180]],'#0c131a');quad(c,[[0,40],[120,40],[134,32],[14,32]],'#2e3e4d');c.strokeStyle='#33434f';c.lineWidth=5;c.stroke(a);rim(c,[[0,40],[0,180]],COLD(.3),1.5);quad(c,[[0,180],[22,180],[14,196]],'#1b2733');quad(c,[[98,180],[120,180],[112,200]],'#1b2733')}
  else{quad(c,[[0,60],[150,60],[150,74],[0,74]],'#2b3a48');quad(c,[[0,74],[150,74],[140,82],[8,82]],'#0b1118');for(let x=8;x<146;x+=10){c.fillStyle='#1d2934';c.fillRect(x,38,3,22)}quad(c,[[0,32],[150,32],[150,38],[0,38]],'#2e3d4b');c.fillStyle=COLD(.36);c.fillRect(0,32,150,1.3);c.fillRect(0,60,150,1.3);for(let x=6;x<150;x+=9){const l=4+((x*7)%12);c.fillStyle='rgba(126,152,170,.5)';c.beginPath();c.moveTo(x-2,82);c.lineTo(x+2,82);c.lineTo(x,82+l);c.fill()}}
},190,230));
function ruins(c,t){DEC_T.ruins.forEach(([x,y,s,a,k],i)=>{c.save();c.translate(x+Math.sin(t*.12+i*2)*8,y+Math.sin(t*.17+i)*7);c.rotate(a+Math.sin(t*.09+i)*.05);c.scale(s,s);c.globalAlpha=.55+s;put(c,RUIN[k],-90,-110);c.restore()})}
/* mer de feuillets : bancs de pages (sprite recopié), plus gros et plus sombres devant */
const SEA=[0,1].map(k=>layer(c=>{const r=rn(70+k);const top=Array.from({length:40},(_,i)=>[i*640/39,26+Math.sin(i*.9+k)*6+Math.sin(i*.37)*7-r()*4]);
  fill(c,PP([[0,90],...top,[640,90]]),k?'#1d2b38':'#223240');
  c.save();c.clip(PP([[0,90],...top,[640,90]]));for(let i=0;i<80;i++){const x=r()*640,y=18+r()*70;leaf(c,x,y,(r()-.5)*1.8,.7+r()*.5,(r()<.08?PAPER:DPAPER)[(r()*4)|0],r()<.4)}
  c.fillStyle=D.lg(c,0,30,0,90,[[0,'rgba(8,13,20,0)'],[1,'rgba(8,13,20,.85)']]);c.fillRect(0,0,640,90);c.restore();
  rim(c,top,COLD(.3),1.2)},640,90));
function sea(c,t,list,dark){for(const [y,s,v,a,k] of list){const w=640*s,off=((t*v)%w+w)%w;c.globalAlpha=a;for(let x=-off;x<W;x+=w-1)put(c,SEA[k],x,y-26*s,w,90*s);c.globalAlpha=1;
    if(dark){c.fillStyle='rgba(5,9,14,'+dark+')';c.fillRect(0,y+10*s,W,H)}
    else{c.fillStyle='rgba(14,24,34,.2)';c.fillRect(0,y-30,W,40)}}}
/* l'île : dessus dallé (le sol des archives), tranche arrachée, poutres, chaînes */
function paintIsle(c){const sh=isleShape();
  /* tranche : maçonnerie cassée sous le dessus */
  const under=[];for(let i=0;i<=30;i++){const x=-10+i*752/30;under.push([x*(x>700?.985:1),470+34+Math.sin(i*1.7)*10+((i*37)%17)+(i>24?-(i-24)*7:0)])}
  const front=PP([[-10,456],[742,456],...under.slice().reverse()]);fill(c,front,'#0d151d');
  c.save();c.clip(front);const r=rn(5);for(let y=458;y<540;y+=13){let x=-20+((y/13|0)%2)*18;while(x<760){const w=28+r()*16;c.fillStyle=['#101922','#141e28','#0c141b','#18232e'][(r()*4)|0];c.fillRect(x+.6,y+.6,w-1.2,11.8);x+=w}}
  for(const x of [90,300,520,668]){quad(c,[[x,462],[x+22,462],[x+20,H],[x+3,H]],'#1b2631');c.fillStyle=COLD(.16);c.fillRect(x,462,1.2,80)}
  c.fillStyle=D.lg(c,0,456,0,530,[[0,'rgba(4,7,11,0)'],[1,'rgba(4,7,11,.8)']]);c.fillRect(-10,456,760,90);D.brush(c,front,[0,456,750,84],60,'rgba(4,7,11,.4)',6,1.57,26,2.4);c.restore();
  /* dessus */
  c.save();c.clip(sh);floor(c,360,472);
  c.fillStyle='rgba(255,196,130,.07)';c.beginPath();c.ellipse(275,418,150,22,0,0,TAU);c.fill();
  c.restore();
  /* moignons du mur du fond : pieds de piliers cassés, à trois faces, posés sur le bord */
  for(const [x,h] of [[110,34],[262,52],[414,26]]){quad(c,[[x-13,376],[x+13,376],[x+13,376-h],[x+4,376-h-8],[x-6,376-h+5],[x-13,376-h-3]],'#263442');quad(c,[[x+13,376],[x+19,372],[x+19,372-h+2],[x+13,376-h]],'#0d151d');quad(c,[[x-17,366],[x+17,366],[x+17,380],[x-17,380]],'#2b3a48');c.fillStyle=COLD(.36);c.fillRect(x-17,366,34,1.3);rim(c,[[x-13,376-h-3],[x-13,366]],COLD(.3),1.2)}
  rim(c,ISLE.slice(0,20),COLD(.5),1.6);
  /* arête de la brèche : pierre à nu */
  rim(c,ISLE.slice(12,20).map(q=>[q[0]+1,q[1]+3]),'rgba(4,7,11,.7)',3);
  drift(c,-10,250,384,DRIFT-8,70,13);drift(c,330,540,388,DRIFT-6,60,14);
  /* liseré du bord avant */
  c.fillStyle=COLD(.22);c.fillRect(-10,456,742,1.3)}
function chains(c,t){for(const [x,l,ph] of [[186,54,0],[452,70,2],[610,44,4]]){const sw=Math.sin(t*.8+ph)*5;c.strokeStyle='#1d2934';c.lineWidth=2.4;c.setLineDash([5,3]);c.beginPath();c.moveTo(x,468);c.quadraticCurveTo(x+sw*.4,468+l*.5,x+sw,468+l);c.stroke();c.setLineDash([]);leaf(c,x+sw,470+l,sw*.1,.9,DPAPER[1],true)}}
/* feuillets aspirés en spirale vers la lune */
function stream(c,t){const K=DEC_T.stream,r=rn(23);for(let i=0;i<K.n;i++){const ph=r(),u=(t*K.v+ph)%1,a=u*TAU*1.6+ph*6,R=lp(430,30,u),x=800+Math.cos(a)*R*1.25,y=128+Math.sin(a)*R*.42-u*10;if(y>372)continue;
    c.globalAlpha=.75*Math.sin(u*Math.PI);leaf(c,x,y,a*2+i,lp(1,.35,u),(Math.sin(a)>0?PAPER:DPAPER)[i%4],u<.6);c.globalAlpha=1}}
function lifeVoid(c,t){ruins(c,t);stream(c,t);sea(c,t,DEC_T.sea)}
const ARCH=layer(paintArchive),FRONT=layer(paintFront),VOID=layer(paintVoid),ISLEL=layer(paintIsle),WINL=layer(c=>{c.translate(-(WIN.x-100),-(WIN.y0-40));windowStone(c)},200,300);
