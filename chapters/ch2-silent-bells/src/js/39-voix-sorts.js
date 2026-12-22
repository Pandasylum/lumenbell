/* ================= La Voix (phase I) : dessin des sorts =================
   Dessin seul : trajets clés, instants (t0, tl, ti) et cibles viennent de 38-spells.js. Une seule idée : tout ce qu'elle lance sort de sa gorge ou de son miroir, en filets continus.
   Traînées : LB.fx.ruban (commun), tons de la Voix. Éclats : la lame de verre du jeu (mirLame), cuite une fois. */
const VS=(()=>{
const TAU=Math.PI*2,{ez,H}=VO,sin=Math.sin,cos=Math.cos;
const TON={slow:[[13,'#121a4c',1],[9,'#3a50b8',.84],[5.4,'#8aa4ff',.62],[2.2,'#eef3ff',.4]],normal:[[13,'#1d0c3c',1],[9,'#5f3aa8',.84],[5.4,'#ae82f6',.62],[2.2,'#f5eeff',.4]],fast:[[13,'#3c0c3a',1],[9,'#a83a94',.84],[5.4,'#ff98e2',.62],[2.2,'#fff1fb',.4]],
  souf:[[7,'#6a48b4',.9],[4.4,'#b79cf0',.85],[2.2,'#f3ecff',.6]],verre:[[6,'#17474f',1],[4,'#5fa6a4',.8],[2.2,'#d8fff2',.5]],vio:[[7,'#2a1550',1],[4.6,'#7d55c8',.8],[2.2,'#e6d6ff',.5]],aig:[[7,'#2a1550',1],[5,'#a183e0',.9],[3,'#f4ecff',.85]],/* aiguilles des échos : coeur de verre clair (Kevin, 22 déc. 2026) */or:[[11,'#8a3c12',1],[7.6,'#e88a24',.85],[4.6,'#ffd070',.62],[2,'#fff6d6',.42]],orfin:[[6,'#b35a18',1],[4,'#ffb648',.8],[1.8,'#fff3cc',.5]]};
const rub=(px,py,v0,v1,z,ton,k)=>{const A=k&&k!==1?ton.map(q=>[q[0]*k,q[1],q[2]]):ton;LB.fx.ruban(ctx,px,py,v0,v1,z,gt,A)};
/* éclat cuit : u taille (rayon), b bascule (rad), teinte or facultative */
const lameOr=()=>VO.cuit('lameOr',44,60,x=>{x.drawImage(VO.lame(),0,0,44,60);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(255,176,60,.72)';x.fillRect(0,0,44,60);x.globalCompositeOperation='lighter';x.globalAlpha=.35;x.drawImage(VO.lame(),0,0,44,60)});
const lameVi=()=>VO.cuit('lameVi',44,60,x=>{x.drawImage(VO.lame(),0,0,44,60);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(150,110,235,.5)';x.fillRect(0,0,44,60)});
/* l'éclat lancé : une esquille de miroir, longue et cassée net. Verre translucide (on voit la salle au travers), facettes vives, reflet violet de la Voix, tranches claires par endroits ; jamais de contour */
const ESQ=[[1,-33],[7.6,-9],[5.2,-4],[9.2,6],[4.6,19],[2.6,14],[-2,27],[-8.4,8],[-5.6,3],[-9,-7]];
const esquille=()=>VO.cuit('esquille',44,68,x=>{x.translate(22,36);const f=(P,col)=>{x.fillStyle=col;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill()},E=ESQ,C=[.4,-3],l=(P,w,col)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='miter';x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()};
  f(E.map(p=>[p[0]+1.6,p[1]+1.2]),'rgba(8,14,34,.55)');f(E,'rgba(74,150,164,.6)');
  f([E[0],C,E[9]],'#e2fff8');f([E[9],C,E[6],E[7],E[8]],'rgba(150,224,216,.72)');f([E[0],E[1],E[2],C],'rgba(110,190,196,.62)');f([C,E[2],E[3],E[4],E[5]],'rgba(134,98,214,.74)');
  f([[-1,-22],[.6,-14],[-4.6,-4],[-6.6,-6.6]],'#ffffff');f([[-5,6],[-2.6,3],[-1.8,14],[-3.4,18]],'rgba(236,255,250,.75)');
  l([E[0],C,E[6]],.7,'rgba(244,255,252,.8)');l([C,E[3]],.6,'rgba(226,206,255,.75)');l([E[9],E[0],E[1]],1.05,'#f6fffd');l([E[2],E[3],E[4]],.9,'#d9c4ff');l([E[6],E[7]],.8,'#c8fff2')});
/* s taille, ang sens du vol, b bascule, fil 0 à 1 : la lumière remonte la tranche avant le départ ; trois petites esquilles l'accompagnent */
function eclatNet(x,y,s,ang,b,fil){if(s<=0)return;const f=cos(b||0),k=s/22,q=Math.min(1,fil||0);ctx.save();ctx.translate(x,y);ctx.rotate(ang+Math.PI/2);
  for(let i=0;i<3;i++){const a=gt*(1.6+i*.5)+i*2.1,X=(i-1)*13*k+sin(a)*2.5,Y=(6+i%2*15)*k+cos(a)*3,r=(3.2+i%2*1.4)*k;ctx.fillStyle=i%2?'#b79cf0':'#c8f6ec';ctx.beginPath();ctx.moveTo(X+cos(a)*r*1.7,Y+sin(a)*r*1.7);ctx.lineTo(X-sin(a)*r*.6,Y+cos(a)*r*.6);ctx.lineTo(X-cos(a)*r,Y-sin(a)*r);ctx.closePath();ctx.fill()}
  ctx.scale(k*(Math.abs(f)*.78+.22)*(f<0?-1:1),k);ctx.drawImage(esquille(),-22,-36,44,68);
  if(q>0){const u=q*6,n=Math.floor(u),P=[6,5,4,3,2,1,0];ctx.strokeStyle='#e9dcff';ctx.lineWidth=1.3;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(ESQ[6][0],ESQ[6][1]);let X=0,Y=0;for(let i=1;i<=Math.min(6,n+1);i++){const A=ESQ[P[i-1]],B=ESQ[P[i]],v=Math.min(1,u-i+1);X=A[0]+(B[0]-A[0])*v;Y=A[1]+(B[1]-A[1])*v;ctx.lineTo(X,Y)}ctx.stroke();LB.fx.etoile(ctx,X,Y,7+5*q,4,gt*2,'#fff',.3)}
  ctx.restore()}
function lame(x,y,u,a,b,al,im){if(al<=0||u<=0)return;const f=cos(b||0),o=ctx.globalAlpha;ctx.save();ctx.globalAlpha=o*al;ctx.translate(x,y);ctx.rotate(a);const k=u/22;ctx.scale(k*(Math.abs(f)*.78+.22)*(f<0?-1:1),k);ctx.drawImage(im||VO.lame(),-20,-32,44,60);
  if(f>.9){ctx.globalAlpha=o*al*(f-.9)*6;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-2,-23);ctx.lineTo(4,-6);ctx.lineTo(-2,12);ctx.lineTo(-8,-4);ctx.fill()}ctx.restore()}
/* croissant de son : bande pleine, pointes effilées, le ventre vers l'avant (repère tourné par l'appelant) */
function croissant(r,e,av,col,fr){const j=fr?sin(gt*44+r)*fr*.012:0,R=r*(1+j),a=Math.max(1,av+e*.5),b=Math.max(.5,av-e*.5);ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(-av*.35,0,a,R,0,-Math.PI/2,Math.PI/2);ctx.ellipse(-av*.35-e*.1,0,b,R,0,Math.PI/2,-Math.PI/2,true);ctx.closePath();ctx.fill()}
/* ---- d'où sort la voix : la gorge du corps i ---- */
const gorgeP=i=>{const g=voVu(i,'gor');if(g)return g;const p=voicePos(i),k=(VK[i]||1)*.95;return{x:p.x,y:p.y-14*k}};
/* filets de voix : de la gorge à l'orbe, en continu, pendant toute la charge */
function filets(A,B,k,ty,al){if(k<=0||k>=1)return;const dx=B.x-A.x,dy=B.y-A.y;ctx.save();ctx.globalAlpha*=al*Math.min(1,k*5)*Math.min(1,(1-k)*6+.25);
  for(let i=0;i<3;i++){const u=(gt*2.3+i/3)%1,s=(i-1)*26+(Math.abs(dx)<20?(i-1)*16:0),cx=A.x+dx*.35+s*.6-14,cy=A.y+dy*.5+Math.abs(s)*.5+16*(1-Math.abs(i-1)),px=v=>{const w=1-v;return w*w*A.x+2*w*v*cx+v*v*B.x},py=v=>{const w=1-v;return w*w*A.y+2*w*v*cy+v*v*B.y};
    rub(px,py,Math.max(0,u-.42),Math.min(1,u*1.1),Math.sin(Math.PI*Math.min(1,u+.1))*.9+.1,TON[ty||'normal'],.42)}
  ctx.restore()}
/* ---- l'orbe : une bille de voix dans du verre noir, couronne d'épines, pupille fendue ---- */
const bille=ty=>VO.cuit('bille_'+ty,48,48,x=>{const T=TON[ty];x.translate(24,24);const d=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,TAU);x.fill()};d(0,0,19,'#0b0418');d(0,0,17.6,T[1][1]);x.save();x.beginPath();x.arc(0,0,17.6,0,TAU);x.clip();d(4,5,18,T[0][1]);d(-3,-4,11.5,T[1][1]);
    x.fillStyle=T[2][1];x.beginPath();x.moveTo(-15,-3);x.quadraticCurveTo(-12,-15,2,-16);x.quadraticCurveTo(-8,-10,-10,-1);x.quadraticCurveTo(-12,3,-15,-3);x.fill();x.fillStyle=T[3][1];x.beginPath();x.ellipse(-7.5,-10,3.6,1.7,-.75,0,TAU);x.fill();x.fillStyle=T[2][1];x.globalAlpha=.55;x.beginPath();x.moveTo(15,4);x.quadraticCurveTo(10,15,-3,16);x.quadraticCurveTo(8,12,12,4);x.fill();x.restore()});
const SPD={slow:.7,normal:1,fast:1.5};
function epines(x,y,r,k,sp,vx,vy,ill,T){const n=9;ctx.beginPath();for(let i=0;i<n;i++){const g=ez(k*1.6-i*.066);if(g<=0)continue;const a=sp+i/n*TAU,d=.30,hi=r*(1.02+(.74+(i%2?-.2:0)+.07*sin(gt*9+i))*g),lo=r*.98,tx=x+cos(a+.24)*hi-vx*r*.5*g,ty=y+sin(a+.24)*hi-vy*r*.5*g;
    ctx.moveTo(x+cos(a-d)*lo,y+sin(a-d)*lo);ctx.quadraticCurveTo(x+cos(a-.02)*(lo+hi)*.52,y+sin(a-.02)*(lo+hi)*.52,tx,ty);ctx.quadraticCurveTo(x+cos(a+.22)*(lo+hi)*.47,y+sin(a+.22)*(lo+hi)*.47,x+cos(a+d)*lo,y+sin(a+d)*lo)}
  ctx.lineJoin='round';if(ill){ctx.setLineDash([4,3.4]);ctx.strokeStyle='rgba(243,236,255,.85)';ctx.lineWidth=1.4;ctx.stroke();ctx.setLineDash([])}else{ctx.strokeStyle='#0b0418';ctx.lineWidth=3.4;ctx.stroke();ctx.fillStyle=T[2][1];ctx.fill();ctx.strokeStyle=T[3][1];ctx.lineWidth=.9;ctx.stroke()}}
/* vx, vy : direction du vol (0 pendant la charge) ; o : ouverture de l'œil ; k : naissance (0 à 1) */
function orbe(x,y,r,ty,o){ty=ty||'normal';const T=TON[ty],sp=gt*2.6*SPD[ty],vx=o.vx||0,vy=o.vy||0,an=o.an||0,k=o.k==null?1:o.k,op=Math.min(1,o.op==null?1:o.op),rg=SP.orb.type[ty].col.match(/\d+,\d+,\d+/)[0];
  if(o.ill){   /* illusion : coquille creuse, en morceaux, rien au centre ; jamais d'ombre ni de traînée */
    ctx.save();ctx.globalAlpha*=o.al==null?1:o.al;glowC(x,y,r*2.5,'190,160,255',.4);epines(x,y,r*1.04,k,sp,vx*.5,vy*.5,true,T);
    for(let i=0;i<7;i++){const a=-gt*1.9+i/7*TAU,w=.31,R=r*1.12,e=r*.17;ctx.beginPath();ctx.arc(x,y,R+e,a-w,a+w);ctx.lineTo(x+cos(a+w*1.25)*R,y+sin(a+w*1.25)*R);ctx.arc(x,y,R-e,a+w,a-w,true);ctx.lineTo(x+cos(a-w*1.25)*R,y+sin(a-w*1.25)*R);ctx.closePath();ctx.lineJoin='round';ctx.strokeStyle='rgba(20,8,40,.9)';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=i%2?'#f4edff':'#d3c1f6';ctx.fill()}
    if(op>.05){ctx.save();ctx.translate(x+cos(an)*r*.18,y+sin(an)*r*.18);ctx.rotate(an);ctx.setLineDash([4,3]);ctx.strokeStyle='rgba(243,236,255,.8)';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(0,0,r*.55,r*.5*op,0,0,TAU);ctx.stroke();ctx.setLineDash([]);ctx.restore()}
    ctx.restore();return}
  ctx.save();ctx.globalAlpha*=o.al==null?1:o.al;glowC(x,y,r*2.8,rg,.62);epines(x,y,r,k,sp,vx,vy,false,T);
  const im=bille(ty),R=r*24/17.6;ctx.drawImage(im,x-R,y-R,R*2,R*2);
  /* la voix tourne dans le verre */
  ctx.lineCap='round';for(let i=0;i<2;i++){const a=gt*(3.4+i)*SPD[ty]+i*2.6;ctx.strokeStyle=i?T[2][1]:T[1][1];ctx.lineWidth=r*(.13-.04*i);ctx.beginPath();ctx.ellipse(x,y,r*.74,r*(.42+.12*sin(gt*2+i)),a,.3,2.3);ctx.stroke()}
  if(op>.03){ctx.save();ctx.translate(x+cos(an)*r*.2,y+sin(an)*r*.2);ctx.rotate(an);const w=r*.62,h=r*.56*op;ctx.fillStyle='#0b0418';ctx.beginPath();ctx.moveTo(-w,0);ctx.quadraticCurveTo(0,-h*1.7,w,0);ctx.quadraticCurveTo(0,h*1.7,-w,0);ctx.fill();ctx.fillStyle=T[2][1];ctx.beginPath();ctx.ellipse(0,0,w*.56,h*.72,0,0,TAU);ctx.fill();ctx.fillStyle='#0b0418';ctx.beginPath();ctx.ellipse(w*.06,0,r*.09+.6,h*.7,0,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-w*.18,-h*.28,r*.085,0,TAU);ctx.fill();ctx.restore()}
  ctx.restore()}
/* orbe esquivée ou dissoute : la coquille se fend, les morceaux gardent son élan, la voix s'échappe en deux filets */
function eclatOrbe(x,y,r,u,vx,vy,ty,ill,sd){if(u<=0||u>=1)return;const T=TON[ty||'normal'],e=1-(1-u)*(1-u);ctx.save();ctx.globalAlpha*=1-u*u;
  if(!ill)for(let i=0;i<2;i++){const s=i?1:-1,px=v=>x+vx*70*v*e+s*18*sin(v*3)*e,py=v=>y+vy*70*v*e+s*24*v*v*e;rub(px,py,Math.max(0,u*1.2-.6),Math.min(1,.25+u),1-u,T,.6)}
  for(let i=0;i<8;i++){const a=i/8*TAU+sd,d=(16+26*H(i,sd*7+2))*e,X=x+cos(a)*(r+d)+vx*46*e,Y=y+sin(a)*(r+d)+vy*46*e+34*u*u,s=r*(.52-.3*u);ctx.save();ctx.translate(X,Y);ctx.rotate(a+u*5*(i%2?1:-1));ctx.beginPath();ctx.moveTo(-s*.5,-s*.9);ctx.quadraticCurveTo(s*.6,0,-s*.5,s*.9);ctx.quadraticCurveTo(0,0,-s*.5,-s*.9);ctx.closePath();if(ill){ctx.strokeStyle='#f1e9ff';ctx.lineWidth=1.3;ctx.stroke()}else{ctx.fillStyle=i%2?T[2][1]:T[3][1];ctx.fill()}ctx.restore()}
  ctx.restore()}
/* ---- larmes ---- */
function larme(x,y,r,vy,al){ctx.save();ctx.globalAlpha*=al;const h=r*(2+vy*2.6);ctx.beginPath();ctx.moveTo(x,y-h);ctx.bezierCurveTo(x+r*.35,y-h*.5,x+r,y-r*.7,x+r,y);ctx.arc(x,y,r,0,Math.PI);ctx.bezierCurveTo(x-r,y-r*.7,x-r*.35,y-h*.5,x,y-h);ctx.fillStyle='#4b3aa6';ctx.fill();
  ctx.beginPath();ctx.moveTo(x-r*.05,y-h*.86);ctx.bezierCurveTo(x-r*.1,y-h*.5,x-r*.82,y-r*.6,x-r*.8,y+r*.05);ctx.quadraticCurveTo(x-r*.3,y+r*.5,x+r*.1,y-r*.1);ctx.quadraticCurveTo(x+r*.2,y-h*.4,x-r*.05,y-h*.86);ctx.fillStyle='#a99cf8';ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x-r*.36,y-r*.08,r*.2,r*.36,.2,0,TAU);ctx.fill();ctx.restore()}
return{TON,rub,eclatNet,lame,lameOr,lameVi,croissant,gorgeP,filets,orbe,eclatOrbe,larme}})();
/* ---- éclats de la pluie et de la danse : même départ, mêmes haltes, même arrivée, mais une courbe continue au lieu de segments ---- */
function fragPos(th,at){const m=th.fa?faceMirror():shardPos(th.si),k=clamp((at-th.t0)/th.fd,0,1),hx=m.x+(th.fi-(th.fn-1)/2)*46,hy=m.y-34+(th.fi%2)*18,Q=th.way?(th.fa?[m,...th.way]:[m,...th.way,{x:hx,y:hy}]):[m,{x:hx,y:hy}],L=Q.length-1;
  const e=1-Math.pow(1-k,1.55),u=Math.min(e*L,L-1e-6),i=Math.floor(u),f=u-i,p0=Q[Math.max(0,i-1)],p1=Q[i],p2=Q[i+1],p3=Q[Math.min(L,i+2)],cr=(a,b,c,d)=>.5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f*f*f),r=clamp((k-.85)/.15,0,1);
  return{x:clamp(cr(p0.x,p1.x,p2.x,p3.x),24,W-24)+Math.sin(rt*1.7+th.fi)*3*r,y:clamp(cr(p0.y,p1.y,p2.y,p3.y),24,GY-20)+Math.cos(rt*1.3+th.fi)*3*r}}
/* la vague de la plainte : la lame du jeu, ses éclats de verre refaits, des filets de voix couchés dans la crête */
function tearWave(x,h,ill,al,t){if(al<=0||h<3)return;const sc=h/100,d=ill?-1:1;ctx.save();ctx.translate(x+33*sc*d,0);ctx.scale(d,1);lameOn(ctx,GY,0,h,al*ctx.globalAlpha,t,'violet');ctx.translate(0,GY);ctx.scale(sc,sc);ctx.globalAlpha*=al;
  for(let i=0;i<3;i++){const y0=-34-i*22,px=v=>150-v*(150+i*16),py=v=>y0*Math.pow(v,1.4)-6+Math.sin(v*7-t*7+i*2)*3*v,u=(t*1.1+i*.33)%1;ctx.globalAlpha=al*.7*Math.sin(Math.PI*u);LB.fx.ruban(ctx,px,py,Math.max(0,u-.45),Math.min(.98,u+.1),.8,t,VS.TON.vio)}ctx.globalAlpha=al;
  for(let i=0;i<8;i++){const u=i/7;VS.lame(78-u*112+Math.sin(t*9+i)*3,-100*(.84+Math.sin(u*Math.PI)*.28)+Math.cos(t*8+i*2)*3,6.5+(i%3)*2.4,-1+u*.7+Math.sin(t*5+i)*.3,t*3+i*1.3,1,i%3?VS.lameVi():null)}
  for(let i=0;i<7;i++){const k=(t*1.35+i*.143)%1;VS.lame(-58-k*62+(i%3)*9,-100*(.98+(i%4)*.08)-30*k+k*k*140,6+(i%2)*2,-.6+k*4,t*6+i,1-k*k,i%2?VS.lameVi():null)}
  ctx.restore()}
/* les larmes : elles naissent dans l'œil du miroir, coulent, gonflent la flaque ; la flaque se bombe et devient la vague, sans saut */
function drawTears(th){const c=wailSrc(th),T0=Math.max(th.t0,th.tl-.75),f=clamp((gt-T0)/.6,0,1)*(1-clamp((gt-th.tl-.35)/.4,0,1));if(f<=0)return;const k0=c.a,n=th.ill?7:11,fy=c.fy+6,HH=GY-fy-4,x0=c.x0;ctx.save();ctx.globalAlpha*=k0;
  /* flaque : trois anneaux plats qui se remplissent */
  const e=VO.ez(f);for(const[r,col]of[[1,'rgba(44,26,104,.75)'],[.74,'rgba(110,88,214,.7)'],[.42,'rgba(214,202,255,.75)']]){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x0,GY+4,(64*r+4*Math.sin(gt*5+r*7))*e,(11*r)*e,0,0,Math.PI*2);ctx.fill()}
  for(let i=0;i<2;i++){const u=(gt*1.3+i*.5)%1;ctx.strokeStyle=`rgba(226,218,255,${.8*(1-u)*f})`;ctx.lineWidth=2*(1-u)+.4;ctx.beginPath();ctx.ellipse(x0,GY+4,20+70*u,3+11*u,0,0,Math.PI*2);ctx.stroke()}
  /* deux filets continus du miroir à la flaque, puis les larmes */
  for(let i=0;i<2;i++){const s=i?1:-1,A={x:c.fx-7*(th.ill?-1:1)+s*4,y:fy},px=v=>lerp(A.x,x0+s*8,v*v)+Math.sin(v*6+gt*3+i)*5*v*(1-v)*2,py=v=>A.y+HH*Math.pow(v,1.5),u=clamp((gt-T0)/.55,0,1),q=clamp((gt-th.tl-.15)/.45,0,1);ctx.globalAlpha=k0*.85*(1-q);if(u>.05)LB.fx.ruban(ctx,px,py,q,u,.62,gt,VS.TON.vio)}
  ctx.globalAlpha=k0*f;
  for(let i=0;i<n;i++){const k=(gt*1.45+i/n)%1,s=(i%2?1:-1)*(4+(i%3)*4);VS.larme(lerp(c.fx-7*(th.ill?-1:1)+s*.6,x0+s*2.2,k*k),fy+k*k*HH,2.7+(i%3)*.8,k,Math.min(1,k*9))}
  /* gouttes qui rejaillissent */
  for(let i=0;i<6;i++){const u=(gt*1.9+i/6)%1,s=i%2?1:-1;ctx.fillStyle='rgba(222,214,255,.9)';ctx.beginPath();ctx.arc(x0+s*(8+26*VO.H(i,5))*u*1.3,GY+2-60*(.4+.6*VO.H(i,6))*u*(1-u),1.9*(1-u*.5),0,Math.PI*2);ctx.fill()}
  ctx.globalAlpha=k0;const b=clamp((gt-th.tl+.3)/.3,0,1);if(b>0&&gt<th.tl)tearWave(x0,36*b*b,th.ill,b,gt);
  ctx.restore()}
/* ---- le Cri : elle aspire, le verre s'ouvre, le son part en croissants pleins ---- */
function criAspire(o,g,s){if(g<=0||g>=.999)return;ctx.save();ctx.globalAlpha*=Math.min(1,g*3);
  for(let i=0;i<26;i++){const u=(gt*1.25+VO.H(i,2))%1,a=VO.H(i,3)*Math.PI*2,R=(90+VO.H(i,4)*150)*s,tw=1.1*(i%2?1:-1),px=v=>o[0]+Math.cos(a+tw*v)*R*(1-v)*(1-v*.25),py=v=>o[1]+Math.sin(a+tw*v)*R*.8*(1-v)*(1-v*.25);ctx.globalAlpha=Math.min(1,g*3)*Math.sin(Math.PI*Math.min(1,u*1.05))*.95;LB.fx.ruban(ctx,px,py,Math.max(0,u*1.15-.4),Math.min(1,u*1.15),.3+.42*u,gt,i%3?VS.TON.souf:VS.TON.vio)}
  for(let i=0;i<8;i++){const u=(gt*.9+VO.H(i,12))%1,a=VO.H(i,13)*Math.PI*2+u*1.4,R=(1-u*u)*(120+VO.H(i,14)*90)*s;VS.lame(o[0]+Math.cos(a)*R,o[1]+Math.sin(a)*R*.8,(5+3*VO.H(i,15))*(1-u*.6),a+u*5,gt*5+i,Math.sin(Math.PI*u))}
  ctx.restore()}
function criBouche(x,y,s,a){if(a<=0)return;a=clamp(a,0,1);const e=VO.ez(a);ctx.save();ctx.translate(x,y);ctx.scale(s,s);glowC(0,4,64*e+8,'190,140,255',.6*a);
  /* le verre s'écarte : neuf lames autour du trou */
  for(let i=0;i<9;i++){const q=i/9*Math.PI*2+.25,r=(21+3*Math.sin(gt*38+i))*e;VS.lame(Math.cos(q)*r*.82,4+Math.sin(q)*r*1.18,9+3*(i%3),q+Math.PI/2+.25*Math.sin(gt*30+i),i%2?.5:2.7,a,i%2?VS.lameVi():null)}
  const P=[[0,-22],[5,-11],[11,-9],[9,1],[14,9],[7,15],[4,27],[-1,19],[-7,22],[-8,10],[-14,5],[-8,-4],[-9,-13],[-3,-11]],tr=k=>{ctx.beginPath();P.forEach((p,j)=>{const w=1+.10*Math.sin(gt*47+j*2.3),X=p[0]*k*e*w,Y=3+(p[1]-1)*k*e*w;j?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.closePath()};
  ctx.lineJoin='round';tr(1.22);ctx.fillStyle='#f3eaff';ctx.fill();tr(1.08);ctx.fillStyle='#8f5fe6';ctx.fill();tr(.92);ctx.fillStyle='#0b0218';ctx.fill();
  ctx.save();ctx.clip();glowC(0,12,20,'214,176,255',.9*a);ctx.strokeStyle='rgba(246,238,255,.95)';ctx.lineWidth=1.1;for(let i=-1;i<2;i++){ctx.beginPath();ctx.moveTo(i*2.5,-24);ctx.quadraticCurveTo(i*5+Math.sin(gt*70+i)*4,2,i*3,32);ctx.stroke()}ctx.restore();ctx.restore()}
function criDraw(th){if(gt>=th.ti+.4)return;const w=th.w,E=criEtat(w),vp=voicePos(w);let o,sA,sL,sB;
  if(w===0){const P=VA.pose(0,0,0,false);o=[vp.x+P.x,vp.y-96+P.y];sA=1.2+th.big*.5;sL=1+th.big*.6;sB=1.1+.5*th.big}else{o=[vp.x,vp.y+E.gonf*16-96*(VK[w]||1)*criSc(E)];sA=sL=sB=.7}
  {const v=voVu(w,'vis');if(v)o=[v.x,v.y]}
  if(!th.skA&&gt>=th.tl){th.skA=1;const sh=th.big?14:th.n===0?9:0;if(sh)S.shake=Math.max(S.shake,sh)}
  if(!th.skB&&gt>=th.ti){th.skB=1;S.shake=Math.max(S.shake,th.big?18:8)}
  criAspire(o,E.gonf,sA);criLueur(o,E.gonf*.32,sL);criBouche(o[0],o[1],sB,E.cri);
  const e=gt-th.tl,k=e/(th.ti-th.tl),I=criPt(),an=Math.atan2(I.y-o[1],I.x-o[0]),n=th.big?6:5;
  if(k>0&&k<1.28){
    for(let j=n-1;j>=0;j--){const u=k-j*.075;if(u<=0||u>1.22)continue;const f=u>1?1-(u-1)/.22:Math.min(1,u*7),r=(22+u*(th.big?122:68)*(1-j*.06)),ep=(th.big?24:16)*(1-j*.11)*(.55+.45*Math.min(1,u*3));
      ctx.save();ctx.globalAlpha*=f;ctx.translate(lerp(o[0],I.x,u),lerp(o[1],I.y,u));ctx.rotate(an);VS.croissant(r*1.03,ep*1.9,r*.42,'#1a0838',2);VS.croissant(r,ep*1.3,r*.42,j%2?'#7345cf':'#8d5cf0',2);VS.croissant(r*.9,ep*.42,r*.42+ep*.40,'#f3eaff',2);ctx.restore()}
    /* éclats de voix entraînés par la première onde */
    for(let i=0;i<(th.big?12:7);i++){const u=k-.05-VO.H(i,31)*.22;if(u<=0||u>1.1)continue;const s=(VO.H(i,32)-.5)*2*(20+u*(th.big?120:60)),X=lerp(o[0],I.x,u)-Math.sin(an)*s,Y=lerp(o[1],I.y,u)+Math.cos(an)*s;VS.lame(X,Y,6+5*VO.H(i,33),an+Math.PI/2+gt*6*(i%2?1:-1),gt*8+i,Math.min(1,u*6)*(u>1?0:1),i%2?VS.lameVi():null)}}
  if(th.big){const a=.30-(gt-th.ti)*1.1;if(gt>=th.ti&&a>0){ctx.fillStyle=`rgba(196,164,255,${a})`;ctx.fillRect(-40,-40,W+80,H+80)}}
  if(gt>=th.ti&&gt<th.ti+.4){const u=(gt-th.ti)/.4;for(let i=0;i<9;i++){const a=an+Math.PI+(i-4)*.34,r=14+(th.big?110:64)*(1-(1-u)*(1-u))*(.6+.4*VO.H(i,41));VS.lame(I.x+Math.cos(a)*r,I.y+Math.sin(a)*r+30*u*u,8*(1-u*.5),a+u*6,gt*9+i,1-u,i%2?VS.lameVi():null)}}}
/* ---- fin des Échos et du Cri : les éclats des reflets prennent place autour du Veilleur puis se referment en spirale ---- */
function drawEchoFinish(th){const Z=VOICE_FX.finish,cx=HX+10,cy=HY-10,cr=th.dbl?[[1,0,1],[Z.rIn,.5,-1]]:[[1,0,1]];
  const pos=(C,i,t)=>{const fo=clamp((t-th.t0)/(th.tl-th.t0),0,1),co=clamp((t-th.tl)/(th.ti-th.tl),0,1),R=lerp(Z.r0*C[0],20,co*co*(1.6*co-.6)),a=(i+C[1])*Math.PI*2/Z.n+C[2]*((t-th.t0)*.55+co*co*2.1),o=voicePos(1+i%2),e=VO.ez(clamp(fo*1.25-i*.03,0,1)),ox=o.x+Math.cos(i*2.4)*20*(1-e),oy=o.y-60+Math.sin(i*2.4)*26*(1-e);
    return[lerp(ox,cx+Math.cos(a)*R,e),lerp(oy,cy+Math.sin(a)*R*.55,e)-Math.sin(Math.PI*e)*70*(i%2?1:.5),a,fo,co]};
  if(th.done){if(th.res!=='ok')return;const q=(gt-th.okT)/Z.dis;if(q>=1)return;if(!th.sf){th.sf=1;MUSIC.fx('glints')}
    const e=1-(1-q)*(1-q);ctx.save();glowC(cx,cy,70+80*q,'255,210,130',.7*(1-q));
    for(const C of cr)for(let i=0;i<Z.n;i++){const a=(i+C[1])*Math.PI*2/Z.n+C[2]*((th.ti-th.t0)*.55+2.1),R=22+230*C[0]*e,px=v=>cx+Math.cos(a+C[2]*.7*v)*R*v,py=v=>cy+Math.sin(a+C[2]*.7*v)*R*.6*v+40*q*q*v;ctx.globalAlpha=1-q*q;VS.rub(px,py,Math.min(.8,q*.9),1,1-q,VS.TON.orfin);VS.lame(px(1),py(1),11*(1-q*.4),a+q*7,gt*9+i,1-q*q,VS.lameOr())}
    ctx.globalAlpha=1;for(let j=0;j<2;j++){const g=clamp((q-j*.16)/.84,0,1);if(g>0&&g<1){ctx.strokeStyle=j?`rgba(255,226,150,${.8*(1-g)})`:`rgba(236,228,255,${.85*(1-g)})`;ctx.lineWidth=6*(1-g)+.6;ctx.beginPath();ctx.ellipse(cx,cy,26+270*eout(g),(26+270*eout(g))*.55,0,0,Math.PI*2);ctx.stroke()}}ctx.restore();return}
  const fo=clamp((gt-th.t0)/(th.tl-th.t0),0,1),co=clamp((gt-th.tl)/(th.ti-th.tl),0,1);if(fo>=1&&!th.sf0){th.sf0=1;MUSIC.fx('echoArrive')}
  ctx.save();if(co>0)glowC(cx,cy,34+60*co,'200,166,255',.55*co);
  for(const C of cr)for(let i=0;i<Z.n;i++){const p=pos(C,i,gt),D=.20+.10*co,px=v=>pos(C,i,gt-(1-v)*D)[0],py=v=>pos(C,i,gt-(1-v)*D)[1];ctx.globalAlpha=Math.min(1,fo*5);VS.rub(px,py,0,1,.5+.6*Math.max(co,1-fo),VS.TON.aig,1.8);glowC(p[0],p[1],20,'206,176,255',.7);
    const q=pos(C,i,gt-.03),aim=Math.atan2(cy-p[1],cx-p[0])+Math.PI/2,mv=Math.atan2(p[1]-q[1],p[0]-q[0])+Math.PI/2;VS.lame(p[0],p[1],11+4*co,fo<1?mv:aim,fo<1?gt*7+i:.3*Math.sin(gt*3+i),1,i%2?VS.lameVi():null)}
  if(fo>=1){ctx.globalAlpha=1;const R=lerp(Z.r0,20,co*co*(1.6*co-.6));ctx.strokeStyle=`rgba(206,180,255,${.16+.5*co})`;ctx.lineWidth=1.5+3.5*co;ctx.beginPath();ctx.ellipse(cx,cy,R,R*.55,0,0,Math.PI*2);ctx.stroke()}
  ctx.restore()}
/* ---- toutes les attaques en vol (même lecture des menaces que le jeu) ---- */
function drawOrbs(){
  mirrorTells();frzDraw();mirMorceaux();const TAU=Math.PI*2;
  for(const th of S.threats){if(gt<th.t0)continue;
    if(th.k==='back'&&gt<th.tl){   /* l'illusion percée : ses morceaux passent derrière le Veilleur et s'y recollent ; l'anneau se ferme où elle va frapper */
      const k=(gt-th.t0)/(th.tl-th.t0),R=VOICE_FX.ring,rx=HX+30,ry=HY,B={x:HX-110,y:HY-56};ctx.save();
      for(let i=0;i<9;i++){const s=(i-4)*7,v0=clamp(k*1.5-i*.045,0,1),px=v=>lerp(rx,B.x,VO.ez(v))+Math.cos(i*2.1)*16*Math.sin(Math.PI*v),py=v=>lerp(ry,B.y,VO.ez(v))-(66+s)*Math.sin(Math.PI*v);if(v0<=0)continue;ctx.globalAlpha=1;VS.rub(px,py,Math.max(0,v0-.32),v0,.7*(1-Math.abs(v0-.5)),VS.TON.vio,.7);VS.lame(px(v0)+(v0>=1?Math.cos(i/9*TAU+gt*4)*17*(1-k*.2):0),py(v0)+(v0>=1?Math.sin(i/9*TAU+gt*4)*17*(1-k*.2):0),6,i+gt*6,gt*7+i,1,VS.lameVi())}
      if(k>.62)VS.orbe(B.x,B.y,17*VO.ez((k-.62)/.38),'normal',{k:(k-.62)/.38,op:(k-.62)/.38,an:0,al:VO.ez((k-.62)/.3)});
      ctx.globalAlpha=1;ctx.strokeStyle=`rgba(244,236,255,${.25+.65*k})`;ctx.lineWidth=2+2*k;ctx.beginPath();ctx.arc(rx,ry,R.r0*(1-k)+9,0,TAU);ctx.stroke();ctx.restore();continue}
    if(th.k==='orb'||th.k==='back'){const back=th.k==='back',h=back?{x:HX-110,y:HY-56}:voiceHand(th.src,1,th),tx=HX+(back?30:14),ty=HY,typ=th.ty||'normal';
      const D=Math.hypot(tx-h.x,ty-h.y)||1,vx=(tx-h.x)/D,vy=(ty-h.y)/D,r=17;
      const pos=q=>{if(th.vsi!=null){const m=shardPos(th.vsi),z=SP.dance.split,pp=Math.min(q,1.15);return pp<z?[lerp(h.x,m.x,pp/z),lerp(h.y,m.y,pp/z)]:[lerp(m.x,tx,(pp-z)/(1-z)),lerp(m.y,ty,(pp-z)/(1-z))]}
        const e=back?q:Math.pow(Math.min(q,1),ORB_MENACE.ease)*(q>1?q:1);return[lerp(h.x,tx,e),lerp(h.y,ty,e)-Math.sin(Math.PI*Math.min(e,1))*(back?20:40)]};
      if(gt<th.tl){const k=(gt-th.t0)/(th.tl-th.t0),g=VO.ez(k*1.15);WX.orb(th,h.x,h.y,r,1);VS.filets(VS.gorgeP(th.src),h,k,typ,th.src?.7:1);VS.orbe(h.x+Math.sin(gt*47)*.8*k,h.y+Math.cos(gt*41)*.8*k,3+14*g,typ,{k,op:(k-.35)/.5,an:Math.atan2(ty-h.y,tx-h.x),ill:!th.real});
        if(k>.05){ctx.strokeStyle=`rgba(${SP.orb.type[typ].col.match(/\d+,\d+,\d+/)[0]},${k*.9})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(h.x,h.y,32*(1-k)+19,0,TAU);ctx.stroke()}continue}
      let p=(gt-th.tl)/(th.ti-th.tl);
      if(th.done){if(th.res==='hit'||th.res==='pass'){if(gt-th.okT>.05)continue;p=1}
        else{const u=(gt-th.okT)/(th.res==='fooled'?.3:.5),q=pos(1);if(!back&&!th.wxp)WX.orb(th,q[0],q[1],r,1);if(u<1)VS.eclatOrbe(q[0],q[1],r,Math.max(.001,u),vx,vy,typ,!th.real,(th.t0*7)%6);continue}}
      if(th.vsi!=null){const m=shardPos(th.vsi),q=SP.dance.split,pp=Math.min(p,1.15);if(Math.abs(pp-q)<.15){mirAllume(th.vsi,m,1-Math.abs(pp-q)/.15);WX.miroir(m,1-Math.abs(pp-q)/.15,true)}
        if(pp>=q&&!th.pv){th.pv=1;mirCasse(m.x,m.y,5,150);MUSIC.fx('glints')}}
      const j=th.k==='orb'&&th.vsi==null?ORB_MENACE.jitter*Math.max(0,1-p*3):0,q=pos(p),x=q[0]+Math.sin(gt*47)*j,y=q[1],b=pos(Math.max(0,p-.02)),dl=Math.hypot(x-b[0],y-b[1])||1,ux=p>.03?(q[0]-b[0])/dl:vx,uy=p>.03?(q[1]-b[1])/dl:vy;
      if(!back)WX.orb(th,x,y,r,1);ctx.save();
      if(th.real){const sh=clamp(1-(GY-y)/400,.25,1);ell(x,GY+3,r*1.6*sh,5*sh,`rgba(0,0,0,${.5*sh})`)}
      if(th.real){const g=Math.min(1,p*5);VS.rub(v=>pos(p*v)[0],v=>pos(p*v)[1],Math.max(0,1-.34/Math.max(p,.05)*Math.min(1,p*2.2)),1,g,VS.TON[typ],1.05);
        for(let i=0;i<4;i++){const w=(gt*3+i*.27)%1,z=pos(Math.max(0,p-.04-w*.16)),s=(i%2?1:-1)*r*(.7+.5*w);ctx.fillStyle=VS.TON[typ][2][1];ctx.globalAlpha=(1-w)*g;const X=z[0]-uy*s,Y=z[1]+ux*s,l=9*(1-w);ctx.beginPath();ctx.moveTo(X+ux*l,Y+uy*l);ctx.quadraticCurveTo(X-uy*l*.35,Y+ux*l*.35,X-ux*l*1.5,Y-uy*l*1.5);ctx.quadraticCurveTo(X+uy*l*.35,Y-ux*l*.35,X+ux*l,Y+uy*l);ctx.fill()}ctx.globalAlpha=1}
      VS.orbe(x,y,r,typ,{vx:ux*Math.min(1,p*3),vy:uy*Math.min(1,p*3),op:1,an:Math.atan2(ty-y,tx-x),ill:!th.real});ctx.restore()}
    else if(th.k==='shard'){
      if(th.fly){if(!th.fa)(S.shardGone||(S.shardGone={}))[th.si]=Math.max(S.shardGone[th.si]||0,th.ti+1.2);
        if(!th.bk0){th.bk0=1;if(!th.fi){const m=th.fa?faceMirror():shardPos(th.si);mirCasse(m.x,m.y);MUSIC.fx('crackGlass');S.shake=Math.max(S.shake,7);if(th.rb)roomBreak()}}}
      if(th.from!=null&&!th.bk2){th.bk2=1;const v=voicePos(th.from);if(!S.threats.some(q=>q!==th&&q.from===th.from&&q.bk2&&q.pat===th.pat)){mirCasse(v.x,v.y-60,16,260);mirCasse(v.x,v.y+20,12,200)}}
      const o=th.from!=null?{x:voicePos(th.from).x,y:voicePos(th.from).y-90,s:24}:th.fly?{...fragPos(th,Math.min(gt,th.t0+th.fd)),s:SP.mirror.size}:shardPos(th.si),tx=HX+16,ty=HY-10,s=o.s*.8*SP.mirror.draw*MIR_FX.unite;
      let x,y,a=1,ang,b=0,g=1;
      if(gt<th.tl){const k=th.fly?clamp(1-(th.tl-gt)/th.tw,0,1):(gt-th.t0)/(th.tl-th.t0);x=o.x;y=o.y;ang=Math.atan2(ty-y,tx-x);
        if(th.fly){const kf=clamp((gt-th.t0)/th.fd,0,1),f=1-kf;b=f*f*16;g=VO.ez(kf*6+.25);if(kf<1){ctx.save();VS.rub(v=>fragPos(th,gt-(1-v)*.15).x,v=>fragPos(th,gt-(1-v)*.15).y,Math.max(0,1-(gt-th.t0)/.15),1,Math.min(1,f*2.2),VS.TON.verre,.95);ctx.restore()}ang+=f*f*MIR_FX.vrille*(th.fi%2?-1:1)}
        else g=VO.ez(k*3);
        /* il recule un peu avant de filer : le geste s'annonce */
        const rc=VO.ez((k-.45)/.55)*9;x-=Math.cos(ang)*rc;y-=Math.sin(ang)*rc;th.vk=k;WX.shard(th,x,y,ang,o,a);
        VS.eclatNet(x,y,s*g,ang,b,k);continue}
      let p=(gt-th.tl)/(th.ti-th.tl);if(th.done&&th.res==='hit'){if(gt-th.okT>.05)continue;p=1}p=Math.min(p,1);
      const a0=Math.atan2(ty-o.y,tx-o.x),bx=o.x-Math.cos(a0)*9,by=o.y-Math.sin(a0)*9;ang=a0;x=lerp(bx,tx,ein(p));y=lerp(by,ty,ein(p));
      if(th.done&&th.res!=='hit'){const Q=mirPlonge(th,o,tx,ty);if(Q.a<=0){WX.shard(th,Q.x,Q.y,Q.ang,o,0);continue}x=Q.x;y=Q.y;ang=Q.ang;WX.shard(th,x,y,ang,o,1);ctx.save();VS.rub(v=>lerp(th.vp[0],x,v),v=>lerp(th.vp[1],y,v*v),0,1,.9,VS.TON.verre,1.2);ctx.restore();VS.eclatNet(x,y,s*.9,ang,gt*14,0);continue}
      WX.shard(th,x,y,ang,o,a);ctx.save();VS.rub(v=>lerp(bx,tx,ein(p*v)),v=>lerp(by,ty,ein(p*v)),Math.max(0,1-.5/Math.max(p,.05)*Math.min(1,p*1.8)),1,Math.min(1,p*4),VS.TON.verre,1.9);ctx.restore();
      VS.eclatNet(x,y,s,ang,.2*Math.sin(gt*20),1)}
    else if(th.k==='cri')criDraw(th);
    else if(th.k==='cwave')drawEchoFinish(th);
    else if(th.k==='wail'&&gt<th.tl)drawTears(th);
    else if(th.k==='wail'){drawTears(th);let p=(gt-th.tl)/(th.ti-th.tl),a=1;if(th.done){if(th.res==='hit')continue;a=Math.max(0,1-(gt-th.okT)/.4)}
      const Wl=SP.wail,sc=wailSrc(th),x0=sc.x0,xe=th.ill?HX-Wl.reach-Wl.edge:HX+Wl.reach+Wl.edge,x=lerp(x0,xe,Math.min(p,1.25)),hw=lerp(36,128,eout(clamp((gt-th.tl)/.6,0,1)))*(th.done?.5+.5*a:1);
      for(let i=0;i<2;i++)wxRide(x0,(gt-th.tl)/.9-i*.16,70,.9,'200,170,255');WX.wail(th,x,hw,a);tearWave(x,hw,th.ill,a,gt)}}
  if(S.dodgeFlash!=null){const q=(gt-S.dodgeFlash)/VOICE_FX.flash.t;if(q>=0&&q<1){ctx.save();ctx.globalCompositeOperation='lighter';glow(HX+10,HY-10,VOICE_FX.flash.r,'rgba(190,255,245,.95)',.75*(1-q));ctx.restore()}}}
