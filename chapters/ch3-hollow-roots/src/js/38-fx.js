/* ---------- P1 · pinceau des sorts et des contres (planche validée /mnt/project-files/planches/c3-p1-sorts.html, 7 déc. 2026) : aplats 4 tons du C1 (écorce, sève), contres en traits d'ambre empilés du C2. Dessin seul. ---------- */
const INK='#060a04';
const BK=['#120c07','#2b1e12','#4a3420','#7a5a38'];
const VE=['#14240a','#4a6e1c','#9cc23a','#e6f8a0'];
const AMB=['rgba(255,190,80,.5)','#ffae2a','#ffe08a','#fffbea'];
const HXF=hx,HYF=HY,HS=1,DOMER=136,PIMP=[HXF+98,HYF-98],KI=SP.p1.riposte.hit;let TN=0;
function P(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
function star(c,x,y,r,n,rot,col,k){if(!(r>0))return;k=k==null?.42:k;const p=[];for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,d=i%2?r*k:r*(i%4?1:.72);p.push([x+Math.cos(a)*d,y+Math.sin(a)*d])}P(c,p,col)}
function rndS(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function eclats(c,x,y,t,n,col,v,seed,sol,g){if(t<0||t>.8)return;g=g==null?500:g;const r=rndS(seed);
 for(let i=0;i<n;i++){const a=-Math.PI*.5+(r()-.5)*4,s=v*(.4+r()),px=x+Math.cos(a)*s*t,py=Math.min(sol==null?1e9:sol,y+Math.sin(a)*s*t+g*t*t),d=(3+r()*7)*(1-t/.8),q=r()*6+t*9;
  c.fillStyle=Array.isArray(col)?col[i%col.length]:col;c.beginPath();c.moveTo(px+Math.cos(q)*d,py+Math.sin(q)*d);c.lineTo(px+Math.cos(q+2.2)*d,py+Math.sin(q+2.2)*d);c.lineTo(px+Math.cos(q+4)*d*.7,py+Math.sin(q+4)*d*.7);c.closePath();c.fill()}}
function strk(c,pts,L){c.lineCap='round';c.lineJoin='round';for(const [w,col] of L){c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}}
function amberLine(c,pts,w,al){if(al<=0)return;strk(c,pts,[[w*3.2,'rgba(255,190,80,'+.28*al+')'],[w,'rgba(255,214,120,'+.92*al+')'],[w*.38,'rgba(255,251,234,'+al+')']])}
function gl(c,x,y,r,rgb,a){if(a<=0||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(.4,'rgba('+rgb+','+a*.35+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function croissant(c,x,y,rot,r,col,th){c.fillStyle=col;c.beginPath();c.arc(x,y,r,rot-1.1,rot+1.1);c.arc(x-Math.cos(rot)*r*th,y-Math.sin(rot)*r*th,r*(1-th*.2),rot+1.0,rot-1.0,true);c.closePath();c.fill()}
function diamond(c,x,y,s,col){P(c,[[x,y-s],[x+s*.7,y],[x,y+s],[x-s*.7,y]],col)}
const bump=(t,a,b,c2)=>t<a||t>c2?0:t<b?ez((t-a)/(b-a)):1-ez((t-b)/(c2-b));
const lp2=(A,B,u)=>[lerp(A[0],B[0],u),lerp(A[1],B[1],u)];
function bz2(a,m,b,u){return[(1-u)*(1-u)*a[0]+2*(1-u)*u*m[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*m[1]+u*u*b[1]]}
/* flamme découpée (forme du C1), en tons d'ambre : la lumière du Veilleur qui brûle sans feu */
function flammeA(c,x,y,w,h,l,ph,a){if(h<2)return;c.save();c.globalAlpha=a==null?1:a;
 [[1,'#c9701c'],[.7,'#ffae2a'],[.38,'#ffe08a'],[.16,'#fffbea']].forEach(([s,col],j)=>{const q=Math.sin(ph+j)*w*.5,hh=h*(s*.75+.25),ww=w*s;
  c.fillStyle=col;c.beginPath();c.moveTo(x-ww,y);c.lineTo(x-ww*.85+q*.2,y-hh*.38);c.lineTo(x-ww*.25,y-hh*.34);c.lineTo(x+l*s+q,y-hh);c.lineTo(x+ww*.3+l*.4*s,y-hh*.55);c.lineTo(x+ww*.95,y-hh*.62);c.lineTo(x+ww*.7,y-hh*.3);c.lineTo(x+ww,y);c.closePath();c.fill()});c.restore()}

function handW(i,o,t){const S=SL[i],sw=Math.sin(t*1.1+i*1.7),rs=o.raise||0,rc=o.reach||0,lean=.17+RN(i+3)*.1+rc*.18-rs*.1+(o.bow||0),a=-lean+sw*.012;
 const hx=lerp(-62,-44,rs)-rc*128,hy=lerp(-28,-180,rs)+sw*4+rc*(-4),xr=hx*Math.cos(a)-hy*Math.sin(a),yr=hx*Math.sin(a)+hy*Math.cos(a),s=S.s*SZ[i];
 return[S.x+(o.stag||0)+s*((o.lung||0)+xr),S.y+s*(-80+yr)]}
const chest=i=>{const S=SL[i],s=S.s*SZ[i];return[S.x-30*s,S.y-150*s]};

function shieldHit(c,d){if(d<0||d>.4)return;const u=d/.4;c.save();c.strokeStyle='rgba(205,238,255,'+(1-u)+')';c.lineWidth=6*(1-u)+1;c.beginPath();c.ellipse(HXF+82*HS,HYF-76*HS,(34+14*u)*HS,(92+10*u)*HS,0,-1.3,1.3);c.stroke();c.restore()}
function impactV(c,p,d,cols,seed){if(d<0)return;if(d<.2){star(c,p[0],p[1],46*(1-d*3),8,.3,cols[0],.4);star(c,p[0],p[1],22*(1-d*4),8,.7,'#fffbea',.4)}eclats(c,p[0],p[1],d,16,cols,240,seed,HYF+4)}
/* le halo qui se referme sur le Veilleur : il atteint le bord du dôme à l'instant où il faut relâcher */
function closingRing(c,A,tau){const w=A-tau;if(w<0||w>1.5)return;const r=DOMER+150*ez(w/1.5),al=(1-w/1.5)*.9+.1;
 c.save();for(const [lw,col] of [[7,'rgba(255,190,80,'+.25*al+')'],[2.6,'rgba(255,214,120,'+.85*al+')'],[1,'rgba(255,251,234,'+al+')']]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(HXF,HYF,r,Math.PI,0);c.stroke()}c.restore()}
/* repère de la Boule (tenir / lâcher / reprendre), même ambre que le dôme du Veilleur : un halo se referme sur lui juste avant chaque passage (lever la garde),
   l'arc du dôme reste allumé et se vide pendant qu'il faut tenir, puis s'ouvre en un anneau clair à la fin du passage (lâcher). Toujours visible : la Boule n'a pas d'autre signal. */
function passCue(c,t,pa,pb){const lead=.6,w=pa-t;
  if(w>0&&w<lead){const k=w/lead,r=DOMER+70*ez(k),al=1-k*.5;c.save();for(const [lw,col] of [[7,'rgba(255,190,80,'+.25*al+')'],[2.6,'rgba(255,214,120,'+.85*al+')'],[1,'rgba(255,251,234,'+al+')']]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(HXF,HYF,r,Math.PI,0);c.stroke()}c.restore()}
  if(t>=pa&&t<pb){const k=(pb-t)/(pb-pa),b=.5+.5*Math.sin(t*12);c.save();c.lineCap='round';
    c.strokeStyle='rgba(255,190,80,'+(.2+.1*b)+')';c.lineWidth=11;c.beginPath();c.arc(HXF,HYF,DOMER+4,Math.PI,0);c.stroke();
    for(const [lw,col] of [[8,'rgba(255,190,80,.4)'],[3,'rgba(255,224,138,.95)']]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(HXF,HYF,DOMER+4,Math.PI,Math.PI+Math.PI*k);c.stroke()}c.restore()}
  const d=t-pb;if(d>=0&&d<.5){const u=d/.5;c.save();c.globalAlpha=1-u;c.strokeStyle='rgba(255,251,234,.95)';c.lineWidth=6*(1-u)+1;c.beginPath();c.arc(HXF,HYF,DOMER+8+46*ez(u),Math.PI,0);c.stroke();c.restore()}}
/* l'effet du relâcher : le dôme s'ouvre en croissants d'ambre qui poussent doucement */
function relFx(c,tau,t0){const d=tau-t0;if(d<0||d>.7)return;const u=d/.7;
 c.save();c.globalAlpha=1-u;c.strokeStyle='rgba(255,214,120,.9)';c.lineWidth=5*(1-u)+1;c.beginPath();c.arc(HXF,HYF,DOMER+40*u,Math.PI,0);c.stroke();c.restore();
 for(let k=0;k<3;k++){const q=clp((d-k*.07)/.5,0,1);if(q<=0||q>=1)continue;const x=HXF+DOMER*.6+150*ez(q),r=34+46*q,cy=HYF-r*.7;c.save();c.globalAlpha=(1-q*q)*.9;croissant(c,x,cy,0,r,AMB[0],.5);croissant(c,x,cy,0,r*.86,AMB[2],.42);croissant(c,x,cy,0,r*.6,AMB[3],.3);c.restore()}
 if(d<.2){star(X,HXF+DOMER,HYF-60,40*(1-d*4),10,.2,'rgba(255,214,120,.8)',.4)}}

/* plaque d'écorce veinée de sève (Écorce vive) */
function slab(c,x,y,r,rot,gk){c.save();c.translate(x,y);c.rotate(rot);
 const S=[[-1,-.25],[-.55,-.95],[.25,-1],[1,-.35],[.9,.45],[.2,1],[-.7,.75]].map(p=>[p[0]*r,p[1]*r*.64]);
 P(c,S.map(p=>[p[0]*1.13,p[1]*1.18]),INK);P(c,S,BK[1]);
 P(c,[S[0],S[1],S[2],[r*.05,-r*.08],[-r*.6,r*.02]],BK[2]);P(c,[S[1],S[2],[r*.1,-r*.42],[-r*.45,-r*.36]],BK[3]);
 P(c,[S[3],S[4],S[5],[r*.15,r*.1]],'rgba(6,4,2,.55)');
 c.strokeStyle='rgba(8,5,2,.75)';c.lineWidth=1.4;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-r*.75+i*r*.4,-r*.45);c.lineTo(-r*.68+i*r*.42,r*.42);c.stroke()}
 c.lineJoin='miter';c.lineCap='round';[[5.5,VE[1]],[2.6,VE[2]],[1,VE[3]]].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=w*(.5+.5*gk);c.beginPath();c.moveTo(-r*.72,-r*.05);c.lineTo(-r*.2,r*.1);c.lineTo(r*.12,-r*.28);c.lineTo(r*.6,-r*.1);c.moveTo(-r*.2,r*.1);c.lineTo(r*.04,r*.44);c.moveTo(r*.12,-r*.28);c.lineTo(r*.02,-r*.55);c.stroke()});
 c.restore()}
function slabBits(c,x0,y0,d,seed,al){const r=rndS(seed);for(let i=0;i<4;i++){const vx=(r()-.3)*170,vy=-80-r()*120,tm=Math.min(d,.55),gx=x0+vx*tm,gy=Math.min(HYF+6-i*2,y0+vy*tm+700*tm*tm),rot=r()*6+tm*9*(i%2?1:-1);
 c.save();c.globalAlpha=al;c.translate(gx,gy);c.rotate(rot);const s=14+r()*8;P(c,[[-s,-s*.5],[s*.2,-s*.7],[s,-s*.1],[s*.4,s*.6],[-s*.7,s*.4]],INK);P(c,[[-s*.85,-s*.4],[s*.2,-s*.58],[s*.85,-s*.1],[s*.35,s*.48],[-s*.6,s*.3]],BK[2]);c.strokeStyle=VE[2];c.lineWidth=1.6;c.beginPath();c.moveTo(-s*.5,0);c.lineTo(s*.4,-s*.1);c.stroke();c.restore()}}
/* épine : base d'écorce, crochet, pointe de sève qui luit */
function thorn2(c,x,y,ang,s,al,amber){c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);c.globalAlpha*=al==null?1:al;
 const O=[[-28,-10],[-8,-8],[10,-5],[22,-3],[32,2],[18,3],[0,8],[-20,10],[-30,4]];
 P(c,O.map(p=>[p[0]*1.08,p[1]*1.4]),amber?'rgba(255,190,80,.55)':INK);P(c,O,amber?AMB[1]:BK[2]);
 P(c,[[-28,-10],[-8,-8],[10,-5],[22,-3],[32,2],[12,-1],[-6,-3],[-24,-4]],amber?AMB[2]:BK[3]);
 P(c,[[-20,10],[0,8],[18,3],[32,2],[10,5],[-8,7]],amber?'#c9701c':BK[0]);
 P(c,[[14,-3.4],[32,2],[13,3.4],[17,0]],amber?AMB[3]:VE[2]);P(c,[[22,-1.6],[32,2],[22,2.4],[25,.4]],amber?'#fff':VE[3]);
 c.strokeStyle=amber?'rgba(255,251,234,.8)':'rgba(8,5,2,.6)';c.lineWidth=1.2;c.beginPath();c.moveTo(-24,-1);c.lineTo(6,0);c.stroke();
 c.restore();if(!amber){X.save();X.globalCompositeOperation='screen';gl(X,x+Math.cos(ang)*30*s,y+Math.sin(ang)*30*s,16*s,'185,207,90',.55*(al==null?1:al));X.restore()}}
/* rose : pâle, pétales en trois couronnes, aucune lueur verte (elle ne blesse pas) ; w = fanée */
function rose2(c,x,y,rot,s,w,al){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.globalAlpha*=al==null?1:al;
 if(w<.5){const g=c.createRadialGradient(0,0,0,0,0,30);g.addColorStop(0,'rgba(255,244,236,'+.35*(1-w*2)+')');g.addColorStop(1,'rgba(255,244,236,0)');c.fillStyle=g;c.fillRect(-30,-30,60,60)}
 const C=w>0?[['#ead8cc','#8a7058'],['#c7a9a3','#6d5844'],['#f6ebe2','#9a8064'],['#c98a92','#6a4a3a'],['#4f7a34','#5a4a30']].map(p=>w>.5?p[1]:p[0]):['#ead8cc','#c7a9a3','#f6ebe2','#c98a92','#4f7a34'];
 for(let k=0;k<5;k++){const a=k*1.2566+.6;P(c,[[0,0],[Math.cos(a-.25)*11,Math.sin(a-.25)*11],[Math.cos(a)*17,Math.sin(a)*17],[Math.cos(a+.25)*11,Math.sin(a+.25)*11]],C[4])}
 for(let k=0;k<5;k++){const a=k*1.2566,d=w*6;P(c,[[0,0],[Math.cos(a-.55)*10,Math.sin(a-.55)*10+d],[Math.cos(a-.2)*14,Math.sin(a-.2)*14+d],[Math.cos(a+.25)*13.5,Math.sin(a+.25)*13.5+d],[Math.cos(a+.6)*9,Math.sin(a+.6)*9+d]],C[1]);
  P(c,[[0,0],[Math.cos(a-.5)*9,Math.sin(a-.5)*9+d],[Math.cos(a-.15)*12.5,Math.sin(a-.15)*12.5+d],[Math.cos(a+.25)*11.5,Math.sin(a+.25)*11.5+d],[Math.cos(a+.5)*7,Math.sin(a+.5)*7]],C[0])}
 for(let k=0;k<4;k++){const a=k*1.5708+.8;P(c,[[0,0],[Math.cos(a-.6)*7,Math.sin(a-.6)*7],[Math.cos(a)*9,Math.sin(a)*9],[Math.cos(a+.6)*7,Math.sin(a+.6)*7]],C[2])}
 c.fillStyle=C[3];c.beginPath();c.arc(0,0,3.6,0,7);c.fill();c.strokeStyle='rgba(120,60,70,.6)';c.lineWidth=1;c.beginPath();c.arc(.6,.4,2,0,4.6);c.stroke();
 c.restore()}
function petalsFall(c,x,y,d,seed,cols){if(d<0||d>1.2)return;const r=rndS(seed);for(let i=0;i<7;i++){const vx=(r()-.5)*70,tm=d,px=x+vx*tm+Math.sin(tm*6+i)*8,py=Math.min(HYF+4,y+20*tm+90*tm*tm*r());
 c.save();c.globalAlpha=d>.8?1-(d-.8)/.4:1;c.translate(px,py);c.rotate(tm*4+i);c.fillStyle=cols[i%cols.length];c.beginPath();c.ellipse(0,0,4.5,2.4,0,0,7);c.fill();c.restore()}}
/* liane : corde de vigne épaisse, feuilles et épines */
function liana(c,pts,al,dry){c.save();c.globalAlpha=al==null?1:al;strk(c,pts,[[9,INK],[6,dry?'#3a2c18':'#2c4318'],[3.2,dry?'#5a4426':'#5f8a2a'],[1.1,dry?'#7a6038':'#b9cf5a']]);
 let acc=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);acc+=L;if(acc>24){acc=0;const an=Math.atan2(b[1]-a[1],b[0]-a[0]),sd=i%2?1:-1,nx=-Math.sin(an)*sd,ny=Math.cos(an)*sd;
  P(c,[[b[0],b[1]],[b[0]+nx*9+Math.cos(an)*6,b[1]+ny*9+Math.sin(an)*6],[b[0]+nx*4+Math.cos(an)*12,b[1]+ny*4+Math.sin(an)*12]],dry?'#4a3a22':'#3f6a24');
  P(c,[[b[0],b[1]],[b[0]+nx*6+Math.cos(an)*6,b[1]+ny*6+Math.sin(an)*6],[b[0]+nx*2+Math.cos(an)*10,b[1]+ny*2+Math.sin(an)*10]],dry?'#6a5434':'#86ad3c');
  P(c,[[b[0]-Math.cos(an)*3,b[1]-Math.sin(an)*3],[b[0]-nx*7,b[1]-ny*7],[b[0]+Math.cos(an)*3,b[1]+Math.sin(an)*3]],BK[2])}}c.restore()}
/* ronce : tiges tordues qui jaillissent d'une fente du sol, crochets, liseré vert côté lumière ; h hauteur (0..1), ph balancement */
function ronce(c,x,y,h,ph,seed,burn){if(h<=0)return;const r=rndS(seed);c.save();c.translate(x,y);
 c.fillStyle='#0a0704';c.beginPath();c.ellipse(0,1,30,6,0,0,7);c.fill();
 for(let k=0;k<3;k++){const sd=k-1,H=(118+r()*34)*(1-Math.abs(sd)*.22)*h,bend=(sd*26-10+(r()-.5)*10)*(.6+.4*h),cur=sd>0?1:-1,
   a=[sd*9,2],m=[sd*14+bend*.2-14,-H*.5],e=[bend+Math.sin(ph+k)*3,-H],tip=[e[0]+cur*22*h,e[1]+18*h];
   const P3=[];for(let i=0;i<=10;i++){const u=i/10;P3.push(i<10?bz2(a,m,e,u):e)}P3.push(tip);
   const w0=24-Math.abs(sd)*5;const A=[],B=[];for(let i=0;i<P3.length;i++){const p=P3[i],q=P3[Math.min(P3.length-1,i+1)],o=P3[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,w=w0*(1-i/P3.length)*.5+.6;A.push([p[0]-dy/l*w,p[1]+dx/l*w]);B.push([p[0]+dy/l*w,p[1]-dx/l*w])}
   P(c,A.map(p=>[p[0]-1.5,p[1]]).concat(B.slice().reverse().map(p=>[p[0]+1.5,p[1]])),INK);P(c,A.concat(B.slice().reverse()),burn?lerpC(BK[1],'#ffae2a',burn):BK[1]);
   P(c,B.concat(P3.slice().reverse()),burn?lerpC(BK[2],'#ffe08a',burn):BK[2]);
   strk(c,B,[[1.4,burn?'rgba(255,240,200,'+(.5+.5*burn)+')':'rgba(185,207,90,.75)']]);
   for(let i=2;i<P3.length-2;i+=2){const p=P3[i],q=P3[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),s2=i%4?1:-1,nx=-Math.sin(an)*s2,ny=Math.cos(an)*s2,L=12*h;
    P(c,[[p[0]+Math.cos(an)*3,p[1]+Math.sin(an)*3],[p[0]+nx*(w0*.4+L)+Math.cos(an)*5,p[1]+ny*(w0*.4+L)+Math.sin(an)*5],[p[0]-Math.cos(an)*3,p[1]-Math.sin(an)*3]],burn?'#ffd25e':VE[1]);
    diamond(c,p[0]+nx*(w0*.4+L)+Math.cos(an)*5,p[1]+ny*(w0*.4+L)+Math.sin(an)*5,1.6,burn?'#fffbea':VE[3])}}
 c.restore()}
function lerpC(a,b,u){const pa=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),pb=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return'rgb('+pa.map((v,i)=>Math.round(v+(pb[i]-v)*u)).join(',')+')'}
/* fente du sol qui s'ouvre (signal d'une ronce) : sève verte dans une fissure, comme la faille de braise du C1 */
function crack(c,x,y,k,w){if(k<=0)return;const P2=[];for(let i=0;i<=6;i++)P2.push([x-w+2*w*i/6,y+(i%2?3:-2)*k]);c.save();strk(c,P2,[[8*k,INK],[5*k,VE[1]],[2.4*k,VE[2]],[1*k,VE[3]]]);c.globalCompositeOperation='screen';gl(c,x,y,40*k,'185,207,90',.5*k);c.restore()}
function flowers(c,x,y,d,seed){if(d<=0)return;const r=rndS(seed*7+3);for(let i=0;i<6;i++){const fx=x-40+r()*70,fy=y+2+r()*8,g=ezo((d-i*.06)/.5);if(g<=0)continue;
 c.save();c.translate(fx,fy);c.scale(g,g);c.strokeStyle='#4f7a34';c.lineWidth=1.2;c.beginPath();c.moveTo(0,0);c.lineTo(0,-7);c.stroke();
 c.fillStyle=i%3?'#efe6d2':'#e6efc9';for(let k=0;k<5;k++){const a=k*1.2566;c.beginPath();c.ellipse(Math.cos(a)*3,-7+Math.sin(a)*2,2.6,1.5,a,0,7);c.fill()}c.fillStyle='#d9a441';c.fillRect(-1,-8,2,2);c.restore()}}

/* ---------- les contres (ambre) ---------- */
function bossHurt(o,u){if(u<0||u>1)return;o.stag=Math.sin(u*44)*5*(1-u);o.bow=(o.bow||0)-.1*bump(u,0,.1,1);o.eyes=.3+.7*u}
function column(c,x,y,u){if(u<0||u>.6)return;const ga=1-u/.6;c.save();c.globalAlpha=.75*ga;P(c,[[x-30*ga,y],[x-9*ga,-10],[x+9*ga,-10],[x+30*ga,y]],'rgba(255,214,110,.55)');P(c,[[x-11*ga,y],[x-3*ga,-10],[x+3*ga,-10],[x+11*ga,y]],'#fffbea');c.restore()}
function hitStar(c,p,u,big){if(u<0||u>.5)return;const v=u/.5;star(c,p[0],p[1],(big||170)*(1-v*.7),14,.1,'rgba(255,214,110,.8)',.4);star(c,p[0],p[1],(big||170)*.48*(1-v),14,.4,'#fffbea',.4);
 c.save();c.globalAlpha=1-v;for(let i=0;i<12;i++){const a=i*TAU/12+.2,L=(60+50*(i%3))*ez(clp(v*2.2,0,1));amberLine(c,[[p[0]+Math.cos(a)*L*.3,p[1]+Math.sin(a)*L*.3],[p[0]+Math.cos(a)*L,p[1]+Math.sin(a)*L]],3,1)}c.restore()}
/* rayon au sol : une fissure de lumière court le long d'un chemin posé au sol, croissants qui la suivent, colonne sous l'égaré */
function groundRay(c,path,u,onPass){const f=ez(clp(u/KI,0,1)),L=[0];for(let i=1;i<path.length;i++)L.push(L[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));const tot=L[L.length-1],at=f*tot;
 const pts=[path[0]];let front=path[0];for(let i=1;i<path.length;i++){if(L[i]<=at)pts.push(path[i]);else{const q=(at-L[i-1])/(L[i]-L[i-1]);front=lp2(path[i-1],path[i],q);pts.push(front);break}front=path[i]}
 const fade=1-clp((u-KI-.1)/.6,0,1);if(fade>0){c.save();c.globalAlpha=fade;const J=pts.map((p,i)=>[p[0],p[1]+((i*37)%7-3)*1.2]);strk(c,J,[[10,'rgba(255,190,80,.45)'],[5,'#ffe08a'],[2,'#fffbea']]);c.restore()}
 if(u<KI+.05){for(let k=0;k<3;k++){const q=clp((u-k*.06)/KI,0,1);if(q<=0||q>=1)continue;const p=lp2(path[0],front,q/Math.max(.01,f)*f/Math.max(.01,f)),r=18+(30+10*k)*q,cy=p[1]-r*.62;c.save();c.globalAlpha=1-q*q*q;croissant(c,p[0],cy,0,r,'rgba(255,214,110,.55)',.5);croissant(c,p[0],cy,0,r*.86,'#ffe9a0',.42);croissant(c,p[0],cy,0,r*.6,'#fffbea',.3);c.restore()}
  for(let i=0;i<pts.length;i+=2)flammeA(c,pts[i][0],pts[i][1]+2,6,(12+10*Math.sin(TN*15+i))*fade,Math.sin(TN*3+i)*4,TN*14+i,.9)}
 if(onPass)onPass(at,L);return front}

/* une cloche d'ambre (aplats, sans contour sombre) ; x, y = sommet ; s échelle ; jig = vibration du bord */
function bell(c,x,y,s,al,jig){c.save();c.translate(x,y);c.scale(s*(1+(jig||0)),s);c.globalAlpha=al;
 const O=[[-10,0],[10,0],[22,10],[30,40],[38,70],[50,84],[-50,84],[-38,70],[-30,40],[-22,10]];
 P(c,O.map(p=>[p[0]*1.14,p[1]*1.08-4]),'rgba(255,190,80,.35)');P(c,O,'#ffae2a');
 P(c,[[-10,0],[-2,0],[-12,40],[-20,80],[-46,82],[-36,68],[-28,40],[-20,10]],'#ffd25e');P(c,[[-6,4],[-2,4],[-10,40],[-16,76],[-24,76],[-18,40]],'#fffbea');
 P(c,[[10,0],[22,10],[30,40],[38,70],[50,84],[30,84],[24,50],[16,12]],'#d9831f');
 P(c,[[-52,80],[52,80],[56,90],[-56,90]],'#ffe08a');P(c,[[-52,80],[0,80],[0,85],[-54,85]],'#fffbea');
 c.fillStyle='#ffe08a';c.fillRect(-4,-14,8,14);c.beginPath();c.arc(0,-16,8,Math.PI,0);c.lineWidth=4;c.strokeStyle='#ffae2a';c.stroke();
 c.fillStyle='rgba(120,60,10,.45)';c.beginPath();c.ellipse(0,90,50,6,0,0,7);c.fill();c.fillStyle='#ffe08a';c.beginPath();c.arc(Math.sin(TN*30)*6*(jig?1:0),94,7,0,7);c.fill();
 c.restore()}

const feet=i=>[SL[i].x-10,SL[i].y];
/* la lumière gagne le réseau de racines : du meneur vers chaque égaré, une colonne et une étoile à l'arrivée */
function rageSpread(u,t0,w){const L=feet(LD),hit={};IDS.forEach(i=>{if(i===LD)return;const F=feet(i),st=t0+Math.hypot(F[0]-L[0],F[1]-L[1])/700,q=clp((u-st)/.22,0,1);if(q<=0)return;
 const m=[lerp(L[0],F[0],.5),Math.min(L[1],F[1])-18],pts=[];for(let k=0;k<=12;k++){const p=bz2(L,m,F,k/12*q);pts.push([p[0],p[1]+((k*37)%7-3)*1.4])}
 amberLine(X,pts,w||4,1-clp((u-st-.7)/.5,0,1));if(q>=1){const v=u-st-.22;column(X,F[0],F[1],v);hitStar(X,chest(i),v,90);hit[i]=st+.22}});return hit}
/* la lueur verte de la rage est arrachée : elle monte, vire à l'ambre et s'éteint */
function rageRip(u,t0){IDS.forEach((i,j)=>{const S=SL[i],s=S.s*SZ[i],v=u-t0-j*.07;if(v<0||v>1.5)return;const a=1-v/1.5;
 for(let k=0;k<12;k++){const r=RN(i*13+k),x=S.x+(r-.5)*110*s+Math.sin(v*5+k)*10,y=S.y-(70+RN(k+i*3)*220)*s-v*(120+120*r);
  if(v<.35)diamond(X,x,y,3+2*r,'rgba(185,207,90,'+a+')');else flammeA(X,x,y,4+3*r,(16+14*r)*a,Math.sin(v*4+k)*4,TN*14+k,a)}})}
function groundRings(c,p,u,n,R){for(let i=0;i<n;i++){const q=clp((u-i*.15)/.9,0,1);if(q>0&&q<1){c.save();c.strokeStyle='rgba(255,214,120,'+(1-q)+')';c.lineWidth=10*(1-q)+1;c.beginPath();c.ellipse(p[0],p[1],40+R*q,8+R*.16*q,0,0,TAU);c.stroke();c.restore()}}}
function bolt(c,a,b,seed,w,al){const r=rndS(seed),pts=[a];const n=9;for(let k=1;k<n;k++){const q=k/n;pts.push([lerp(a[0],b[0],q)+(r()-.5)*46,lerp(a[1],b[1],q)+(r()-.5)*12])}pts.push(b);
 strk(c,pts,[[w*2.6,'rgba(255,190,80,'+.35*al+')'],[w,'rgba(255,224,138,'+al+')'],[w*.4,'rgba(255,255,244,'+al+')']]);return pts}
/* ---------- le villageois (nouveau dessin, même pinceau que les égarés : aplats, plans éclairés, liseré de bougie) ----------
   De trois quarts, tourné vers le Veilleur (gauche). Origine : le sol sous les pieds. Hauteur ~100 unités à l'échelle 1 (un peu plus petit que le Veilleur).
   o.ph phase de marche ; o.lit 0..1 lumière ambrée reçue (le Veilleur le tient) ; o.lie 0..1 couché sur le dos ; o.fall 0..1 tombé face contre terre ;
   o.roots 0..1 racines d'un égaré caché ; o.out bougie éteinte ; o.grab 0..1 bras tendus pour saisir ; o.noCandle la bougie est posée au sol par l'appelant */
const VCL=[['#6a5538','#4a3a26','#8a7350'],['#4d5560','#343a44','#6d7682'],['#6b4a3c','#4a3128','#8c6a58']];
function villageois(c,px,py,s,t,o){o=o||{};const k=o.k||0,cl3=VCL[k%3],ph=o.ph==null?t*5:o.ph,lie=o.lie||0,fall=o.fall||0,rt=o.roots||0,lit=o.lit||0,gb=o.grab||0;
 const walk=o.still?0:1,st=Math.sin(ph)*walk,bob=Math.abs(Math.cos(ph))*1.6*walk,pu=.5+.5*Math.sin(t*2.6+k);
 c.save();if(o.a!=null)c.globalAlpha*=o.a;c.translate(px,py);c.scale(s,s);
 /* ombre au sol */
 c.fillStyle='rgba(0,0,0,'+(.35*(1-lie*.3))+')';c.beginPath();c.ellipse(lie*40,1,24+lie*30,4.5,0,0,7);c.fill();
 /* aura : lueur douce qui pulse (crème), ambrée quand le Veilleur le tient */
 {const r=70,cx=-6,cy=-58,g=c.createRadialGradient(cx,cy,0,cx,cy,r),a=(.16+.1*pu)*(1-lie*.5)*(o.out?.3:1);
  const rr=Math.round(lerp(236,255,lit)),gg=Math.round(lerp(240,196,lit)),bb=Math.round(lerp(204,92,lit));
  g.addColorStop(0,'rgba('+rr+','+gg+','+bb+','+(a+.22*lit)+')');g.addColorStop(1,'rgba('+rr+','+gg+','+bb+',0)');c.fillStyle=g;c.fillRect(cx-r,cy-r,2*r,2*r)}
 if(lie>0){c.translate(0,-17*lie);c.rotate(1.5*ez(lie))}
 if(fall>0){c.rotate(-1.45*ez(fall))}
 c.translate(0,-bob);
 const lean=.06+gb*.25;c.rotate(-lean*(1-lie));
 /* pieds (sabots) qui alternent sous l'ourlet */
 const f1=st*7,f2=-st*7;
 c.fillStyle='#1b130c';c.beginPath();c.ellipse(-4+f2,-1.5,6,2.6,0,0,7);c.fill();
 c.fillStyle='#2a1d12';c.beginPath();c.ellipse(-4+f1,-1.2,6.5,2.8,0,0,7);c.fill();
 /* racines d'un égaré caché : elles jaillissent du dos (même pinceau que les égarés) */
 if(rt>0){/* comme les racines-bois des égarés : épaisses, fourchues, liseré vert, elles déchirent le manteau */
  for(let i=0;i<4;i++){const a0=[6+i*2,-58-i*6],L=(40+i*12)*rt,an=-1.25-i*.28+Math.sin(t*28+i)*.04*rt,e=[a0[0]+Math.cos(an)*L*.55+L*.25,a0[1]+Math.sin(an)*L],m=[a0[0]+L*.55,a0[1]-L*.25];
   const pts=[];for(let j=0;j<=8;j++)pts.push(bz2(a0,m,e,j/8));
   strk(c,pts,[[9-i,INK],[6.5-i*.8,BK[1]],[2.2,BK[2]]]);strk(c,pts.slice(2),[[1.2,'rgba(185,207,90,'+(.9*rt)+')']]);
   const f=pts[5],f2=[f[0]+10*rt,f[1]-14*rt];strk(c,[f,f2],[[4,INK],[2.4,BK[2]]]);diamond(c,e[0],e[1],2.2,'rgba(230,248,160,'+rt+')')}}
 /* manteau de laine : le corps */
 const sw=st*2.2;
 const body=[[-13,-76],[-17,-60],[-21,-30],[-24+sw,-4],[-12+sw*.6,-1],[2+sw*.3,-3],[13+sw*.4,-1],[21+sw,-5],[19,-34],[17,-62],[15,-78]];
 P(c,body.map(p=>[p[0]*1.06,p[1]*1.02+.6]),'#120c07');P(c,body,cl3[0]);
 /* plan d'ombre du dos, plan éclairé de devant (la bougie) */
 P(c,[[15,-78],[17,-62],[19,-34],[21+sw,-5],[13+sw*.4,-1],[8,-30],[8,-62]],cl3[1]);
 P(c,[[-13,-76],[-17,-60],[-21,-30],[-24+sw,-4],[-18+sw*.7,-3],[-14,-32],[-9,-64]],cl3[2]);
 /* plis de la laine */
 c.strokeStyle='rgba(10,6,3,.4)';c.lineWidth=1.3;c.lineCap='round';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-6+i*7,-50);c.quadraticCurveTo(-7+i*7+sw*.3,-26,-9+i*8+sw*.8,-4);c.stroke()}
 /* ourlet clair et ceinture de corde */
 c.strokeStyle='rgba(230,214,170,.35)';c.lineWidth=1.4;c.beginPath();c.moveTo(-24+sw,-4);c.lineTo(-12+sw*.6,-1);c.lineTo(2+sw*.3,-3);c.lineTo(13+sw*.4,-1);c.lineTo(21+sw,-5);c.stroke();
 c.strokeStyle='#2b2014';c.lineWidth=2.4;c.beginPath();c.moveTo(-18,-42);c.lineTo(18,-44);c.stroke();c.strokeStyle='#8a7550';c.lineWidth=1.2;c.beginPath();c.moveTo(-12,-41);c.lineTo(-14,-30);c.stroke();
 /* châle sur les épaules */
 P(c,[[-15,-80],[-19,-66],[-10,-58],[6,-60],[18,-66],[16,-80],[2,-86]],'#3a2f22');
 P(c,[[-15,-80],[-19,-66],[-10,-58],[-6,-70],[-4,-82]],'#5a4a34');
 /* capuche, tête penchée : il marche les yeux clos */
 c.save();c.translate(-2,-84);c.rotate(.18+.03*Math.sin(t*1.3+k));
 P(c,[[-12,0],[-14,-10],[-10,-20],[0,-25],[11,-21],[15,-10],[13,2],[2,5]],'#120c07');
 P(c,[[-11,0],[-13,-10],[-9,-19],[0,-23],[10,-19],[13,-9],[12,1],[2,4]],'#463826');
 P(c,[[-11,0],[-13,-10],[-9,-19],[-2,-21],[-5,-10]],'#5e4c34');
 /* visage dans l'ombre, bas du visage éclairé par la bougie */
 P(c,[[-13,-9],[-12,-15],[-8,-17],[-3,-14],[-2,-6],[-6,0],[-11,-2]],'#2a1d13');
 P(c,[[-13,-9],[-11,-3],[-7,-1],[-4,-5],[-8,-8]],o.out?'#7a6248':'#d9b08a');
 P(c,[[-13,-9],[-12,-12],[-10,-11],[-10,-8]],o.out?'#5e4a36':'#c69a74');
 if(rt>.3){c.fillStyle=EYE;c.beginPath();c.ellipse(-9,-11,1.7,1.1,-.2,0,7);c.fill();c.globalCompositeOperation='screen';const ge=c.createRadialGradient(-9,-11,0,-9,-11,9);ge.addColorStop(0,'rgba(185,207,90,'+(.7*rt)+')');ge.addColorStop(1,'rgba(185,207,90,0)');c.fillStyle=ge;c.fillRect(-18,-20,18,18);c.globalCompositeOperation='source-over'}
 else{c.strokeStyle='#3a2616';c.lineWidth=1;c.beginPath();c.moveTo(-11.5,-10.5);c.quadraticCurveTo(-9.5,-9.5,-7.5,-10.6);c.stroke()}
 c.restore();
 /* bras : manches qui ramènent la bougie contre la poitrine (ou tendus pour saisir) */
 const hx=lerp(-21,-34,gb),hy=lerp(-50,-62,gb);
 c.lineCap='round';c.strokeStyle='#120c07';c.lineWidth=9.5;c.beginPath();c.moveTo(-6,-72);c.quadraticCurveTo(-12,-56,hx+2,hy);c.stroke();
 c.strokeStyle=cl3[1];c.lineWidth=7.5;c.stroke();c.strokeStyle=cl3[2];c.lineWidth=2.4;c.beginPath();c.moveTo(-9,-66);c.quadraticCurveTo(-13,-55,hx+3,hy-2);c.stroke();
 c.fillStyle=o.out?'#7a6248':'#d9b08a';c.beginPath();c.ellipse(hx,hy+1,3.6,3,0,0,7);c.fill();
 /* la bougie, dans sa coupelle de laiton */
 if(!o.noCandle&&!gb)candle(c,hx-1,hy-1,t,o.out,lit,k);
 /* liseré chaud de la bougie sur le devant */
 if(!o.out){c.strokeStyle='rgba(255,206,120,'+(.45+.25*lit)+')';c.lineWidth=1.3;c.beginPath();c.moveTo(-14,-74);c.lineTo(-18,-60);c.lineTo(-21,-32);c.stroke()}
 c.restore()}
/* bougie : coupelle, cire, flamme en goutte (trois tons) et halo ; x, y = la main */
function candle(c,x,y,t,out,lit,k){const f=.85+.15*Math.sin(t*11+(k||0)*2)+.06*Math.sin(t*23),L=lit||0;
 c.fillStyle='#8a6a2a';c.beginPath();c.ellipse(x,y+1,5.4,1.8,0,0,7);c.fill();c.fillStyle='#c9a24a';c.fillRect(x-4.6,y-.6,9.2,1.2);
 c.fillStyle='#efe6cc';c.fillRect(x-2,y-12,4,12);c.fillStyle='#cfc4a6';c.fillRect(x+.8,y-12,1.2,12);
 if(out){c.fillStyle='rgba(150,150,140,.35)';for(let i=0;i<3;i++){const u=((t*.8+i*.33)%1);c.beginPath();c.arc(x+Math.sin(u*6+i)*3,y-14-u*18,1.5+u*2.5,0,7);c.fill()}return}
 const hg=c.createRadialGradient(x,y-16,0,x,y-16,26+10*L);hg.addColorStop(0,'rgba(255,214,120,'+(.55+.3*L)+')');hg.addColorStop(1,'rgba(255,214,120,0)');c.fillStyle=hg;c.fillRect(x-36,y-52,72,72);
 const h=(8+3*L)*f;c.fillStyle='#ff9a35';c.beginPath();c.moveTo(x,y-13-h);c.quadraticCurveTo(x+3.4,y-15,x,y-12);c.quadraticCurveTo(x-3.4,y-15,x,y-13-h);c.fill();
 c.fillStyle='#ffe08a';c.beginPath();c.moveTo(x,y-13-h*.8);c.quadraticCurveTo(x+2.2,y-15,x,y-12.6);c.quadraticCurveTo(x-2.2,y-15,x,y-13-h*.8);c.fill();
 c.fillStyle='#fffbea';c.beginPath();c.ellipse(x,y-14.6,.9,1.8,0,0,7);c.fill()}
/* le villageois endormi dans la mousse, repoussé sur le dos : tête vers le bois, mains croisées, il respire */
function sleeper(c,x,y,s,t,k,al){const cl3=VCL[(k||0)%3],br=1+.04*Math.sin(t*2.2+(k||0));c.save();c.globalAlpha*=al;c.translate(x,y);c.scale(s,s);
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,1,52,5,0,0,7);c.fill();
 const M=[[-50,-1],[-46,-9],[-28,-14],[-8,-19*br],[14,-21*br],[30,-17],[40,-8],[44,-1]];
 P(c,M.map(p=>[p[0]*1.04,p[1]*1.12+.5]),'#120c07');P(c,M,cl3[0]);
 P(c,[[-50,-1],[-46,-6],[-28,-9],[-8,-12*br],[14,-13*br],[30,-10],[44,-1]],cl3[1]);
 P(c,[[-46,-9],[-28,-14],[-8,-19*br],[14,-21*br],[12,-17*br],[-8,-15*br],[-28,-11]],cl3[2]);
 c.strokeStyle='rgba(10,6,3,.4)';c.lineWidth=1.2;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-34+i*16,-12);c.quadraticCurveTo(-30+i*16,-6,-36+i*16,-1);c.stroke()}
 c.strokeStyle='#2b2014';c.lineWidth=2.2;c.beginPath();c.moveTo(0,-18*br);c.lineTo(2,-2);c.stroke();
 /* sabots */
 c.fillStyle='#1b130c';c.beginPath();c.ellipse(-52,-4,3.4,5.5,.3,0,7);c.fill();c.beginPath();c.ellipse(-47,-6,3.2,5,.1,0,7);c.fill();
 /* mains croisées sur la poitrine */
 c.fillStyle='#d9b08a';c.beginPath();c.ellipse(18,-21*br,4,3,0,0,7);c.fill();c.strokeStyle=cl3[1];c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(28,-16);c.lineTo(20,-20*br);c.stroke();
 /* capuche et visage tourné vers le ciel, yeux clos */
 P(c,[[30,-6],[32,-17],[40,-22],[50,-18],[54,-8],[50,0],[36,1]],'#120c07');P(c,[[31,-6],[33,-16],[40,-21],[49,-17],[53,-8],[49,-1],[36,0]],'#463826');
 P(c,[[36,-12],[39,-19],[46,-19],[48,-13],[44,-9]],'#d9b08a');P(c,[[36,-12],[39,-19],[42,-19],[40,-12]],'#c69a74');
 c.strokeStyle='#3a2616';c.lineWidth=1;c.beginPath();c.moveTo(41,-15.5);c.quadraticCurveTo(43,-14.5,45,-15.6);c.stroke();
 c.restore()}
