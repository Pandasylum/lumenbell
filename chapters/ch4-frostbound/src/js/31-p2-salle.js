/* ---------- phase II : la salle des miroirs (planche docs/planches/c4-p2-da.html, bouton Après) ----------
   La lune est derrière la rosace : ses vitres de glace éclairent les dalles, le flanc gauche de l'armure et le dos du Veilleur.
   Tout est cuit une fois, pièce par pièce : P2D.prepare() en cuit une par appel, l'entrée reste noire le temps de tout cuire (38-p2-render.js), aucun arrêt pendant le combat.
   Le premier plan (haut, bas) ne suit ni la caméra ni les secousses. */
Object.assign(K4.R,{acier:['#070d1e','#122240','#28436a','#4a7198','#86aec4','#cfe8e8','#fbfff6'],verre:['#0d2c58','#1c5488','#3a86b4','#78bcd4','#bfe8ea','#f8fff4'],cape:['#06102e','#0b2456','#15438c','#2a68ba','#74aae4','#d6eaf8']});
const P2D=(()=>{const {E,T,R,TAU,lp,rn,neige,glacons,rangs,ligne,brise,poly,B,voile,forme,lg}=K4,V=LB.vol,lerp=lp,{S01,PP,bbox}=O2;
const {WB,DOOR,RO}=P2G;
const kM=m=>Math.min(LB.dpr,m||1.6),X0=-E,WW=960+2*E,F2=v=>T('pierre',v);
/* ---------- la rosace : ses 25 vitres, leurs fissures, leurs morceaux ---------- */
function sector(r0,r1,a0,a1){const p=[],n=8;for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n);p.push([RO.x+Math.cos(a)*r1,RO.y+Math.sin(a)*r1])}for(let i=n;i>=0;i--){const a=lerp(a0,a1,i/n);p.push([RO.x+Math.cos(a)*r0,RO.y+Math.sin(a)*r0])}return p}
const PANES=(()=>{const L=[];const c0=[];for(let i=0;i<16;i++){const a=i/16*TAU;c0.push([RO.x+Math.cos(a)*50,RO.y+Math.sin(a)*50])}L.push({pts:c0,ring:0,a:0});
  for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2;L.push({pts:sector(50,98,a-Math.PI/12,a+Math.PI/12),ring:1,a})}
  for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2+Math.PI/12;L.push({pts:sector(98,RO.R,a-Math.PI/12,a+Math.PI/12),ring:2,a})}
  for(const p of L){p.path=PP(p.pts);p.c=[p.pts.reduce((s,q)=>s+q[0],0)/p.pts.length,p.pts.reduce((s,q)=>s+q[1],0)/p.pts.length]}return L})();
const ROSEP=(()=>{const p=new Path2D();p.arc(RO.x,RO.y,RO.R,0,TAU);return p})();
const RZ={x:RO.x-RO.R-4,y:RO.y-RO.R-4,s:RO.R*2+8};
const FEL=PANES.map((p,i)=>{const r=rn(i*13+5),o=p.c,L=[];for(let k=0;k<5;k++){let q=[o.slice()],a=k/5*TAU+r();for(let j=0;j<4;j++){a+=(r()-.5)*1.1;const z=q[q.length-1];q.push([z[0]+Math.cos(a)*(5+r()*9),z[1]+Math.sin(a)*(5+r()*9)])}L.push(q)}return L});
const ECLATS=(()=>{const L=[],r=rn(101);PANES.forEach((p,i)=>{const pts=p.pts,n=pts.length,cut=Math.floor(n/2);const parts=p.ring===0?[pts.slice(0,9).concat([[RO.x,RO.y]]),pts.slice(8).concat([pts[0],[RO.x,RO.y]])]:[pts.slice(0,cut+1).concat([p.c]),pts.slice(cut).concat([pts[0],p.c])];
    for(const q of parts){const tx=q.reduce((s,z)=>s+z[0],0)/q.length,ty=q.reduce((s,z)=>s+z[1],0)/q.length;L.push({q:q.map(z=>[z[0]-tx,z[1]-ty]),cx:tx,cy:ty,d:r()*.16+(RO.R-Math.hypot(tx-RO.x,ty-RO.y))/RO.R*.05,vx:(tx-RO.x)*(.9+r()*1.2)+(r()-.5)*60,vy:-30-r()*160,w:(r()-.5)*7,yl:lerp(372,404,r())})}});return L})();
const cadre=(w,h,f)=>LB.cacheLayer(w,h,x=>{x.translate(-RZ.x,-RZ.y);f(x)},{k:kM()});
const vitres=()=>cadre(RZ.s,RZ.s,x=>{PANES.forEach((p,i)=>{const b=bbox(p.pts),r=rn(i*13+7),h=r(),m=1-Math.hypot(p.c[0]-RO.x-34,p.c[1]-RO.y+30)/210,v=.3+.36*m+.12*(h-.5);x.fillStyle=T('verre',v);x.fill(p.path);x.save();x.clip(p.path);
      /* chaque vitre : facettes de glace, une nappe claire en biais, veines */
      for(let k=0;k<4;k++){const X=b[0]+r()*b[2],Y=b[1]+r()*b[3],q=b[2]*.6;poly(x,[[X-q,Y+q*.4],[X-q*.1,Y-q*.8],[X+q*.7,Y-q*.2],[X+q*.2,Y+q*.7]],T('verre',v+(k%2?.13:-.12),.55))}
      poly(x,[[b[0]-6,b[1]+b[3]*.75],[b[0]+b[2]*.7,b[1]-8],[b[0]+b[2]*.95,b[1]-8],[b[0]-6,b[1]+b[3]*1.1]],T('verre',v+.26,.5));
      brise(x,[[p.c[0]-b[2]*.4,p.c[1]+b[3]*(r()-.4)],[p.c[0],p.c[1]+(r()-.5)*16],[p.c[0]+b[2]*.45,p.c[1]+b[3]*(r()-.6)]],T('verre',.98,.4),1);B(x,null,b,10,T('verre',1,.16),i*5+3,-.9,24,3);
      x.strokeStyle=T('verre',.95,.7);x.lineWidth=5;x.stroke(p.path);x.restore()})});
const reflet=()=>cadre(RZ.s,RZ.s,x=>{x.save();x.clip(ROSEP);x.fillStyle=T('verre',.42,.24);x.fillRect(RZ.x,RZ.y,RZ.s,RZ.s);for(const [k,w,a] of [[-90,34,.16],[-40,10,.12],[30,46,.1]])poly(x,[[RO.x+k,RO.y+RO.R],[RO.x+k+w,RO.y+RO.R],[RO.x+k+w+110,RO.y-RO.R],[RO.x+k+110,RO.y-RO.R]],'rgba(240,253,250,'+a+')');x.restore()});
/* remplage de pierre : plomb sombre, corps, arête de lune ; anneau de claveaux, neige et glaçons */
const remplage=()=>LB.cacheLayer(RZ.s+60,RZ.s+60,x=>{x.translate(-RZ.x+30,-RZ.y+30);x.lineCap='round';
    const st=(w,col,dx,dy)=>{x.save();x.translate(dx||0,dy||0);x.strokeStyle=col;x.lineWidth=w;x.beginPath();for(const q of [50,98]){x.moveTo(RO.x+q,RO.y);x.arc(RO.x,RO.y,q,0,TAU)}for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2+Math.PI/12,b=a+Math.PI/12;x.moveTo(RO.x+Math.cos(a)*50,RO.y+Math.sin(a)*50);x.lineTo(RO.x+Math.cos(a)*98,RO.y+Math.sin(a)*98);x.moveTo(RO.x+Math.cos(b)*98,RO.y+Math.sin(b)*98);x.lineTo(RO.x+Math.cos(b)*RO.R,RO.y+Math.sin(b)*RO.R)}x.stroke();x.restore()};
    st(11,T('pierre',.02));st(7,T('pierre',.2));st(2.6,T('pierre',.4),.6,-.8);st(1.1,T('neige',.9,.75),1.8,-2.2);
    for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2+Math.PI/12,b=a+Math.PI/12;for(const [q,g] of [[50,a],[98,a],[98,b]]){const X=RO.x+Math.cos(g)*q,Y=RO.y+Math.sin(g)*q;x.fillStyle=T('pierre',.1);x.beginPath();x.arc(X,Y,6.4,0,TAU);x.fill();x.fillStyle=T('pierre',.4);x.beginPath();x.arc(X+.6,Y-.8,4.4,0,TAU);x.fill();x.fillStyle=T('neige',.92);x.beginPath();x.arc(X+1.6,Y-2,1.4,0,TAU);x.fill()}}
    x.lineCap='butt';x.lineWidth=27;x.strokeStyle=T('pierre',.02);x.beginPath();x.arc(RO.x,RO.y,RO.R+11,0,TAU);x.stroke();const r=rn(61);for(let i=0;i<28;i++){const a=i/28*TAU,d=TAU/28-.014,l=Math.max(0,Math.cos(a+Math.PI*.75));x.lineWidth=22;x.strokeStyle=T('pierre',.17+.16*l+.07*(r()-.5));x.beginPath();x.arc(RO.x,RO.y,RO.R+12,a,a+d);x.stroke();x.lineWidth=5;x.strokeStyle=T('pierre',.4+.1*r());x.beginPath();x.arc(RO.x,RO.y,RO.R+3,a,a+d);x.stroke();x.lineWidth=1.6;x.strokeStyle=T('pierre',.5+.3*l,.9);x.beginPath();x.arc(RO.x,RO.y,RO.R+22,a+.01,a+d-.01);x.stroke()}
    x.lineWidth=1.6;x.strokeStyle=T('neige',.95,.9);x.beginPath();x.arc(RO.x,RO.y,RO.R+.8,0,TAU);x.stroke();
    /* neige prise sur l'arc, glaçons dessous */
    const nv=(e,v,w)=>{x.fillStyle=T('neige',v);x.beginPath();for(let q=0;q<2;q++)for(let i=0;i<=18;i++){const k=q?18-i:i,a=Math.PI*(1.2+.6*k/18),h=q?RO.R+20-e:RO.R+20+w*Math.sin(Math.PI*k/18)*(.75+.25*Math.sin(k*2.3));x[q||i?'lineTo':'moveTo'](RO.x+Math.cos(a)*h,RO.y+Math.sin(a)*h)}x.fill()};nv(5,.45,11);nv(1,.96,10);
    for(let i=0;i<20;i++){const a=Math.PI*(1.2+.6*i/19),X=RO.x+Math.cos(a)*(RO.R-1),Y=RO.y+Math.sin(a)*(RO.R-1),l=7+((i*7)%9)*2.4;poly(x,[[X-2.8,Y-2],[X+2.8,Y-2],[X,Y+l]],T('glace',.44));poly(x,[[X,Y-2],[X+2.8,Y-2],[X,Y+l]],T('glace',.9))}},{k:Math.min(LB.dpr,1.6)});
/* ---------- la salle ---------- */
const cla=(x,y)=>Math.max(0,1-Math.hypot((x-RO.x)/1.2,(y-RO.y-20))/430);                     /* clarté tombée de la rosace */
const vPierre=(x,y)=>{const m=cla(x,y);return .08+.27*m*m+(y>WB-70?.03:0)};
/* pilier rond : socle, fût d'assises, chapiteau à crochets de neige ; la rosace éclaire son flanc */
function pilier(c,x,s,k){const sd=x<RO.x?1:-1,o={eye:-190,D:1000,side:sd,R:R.pierre},lum=q=>a=>.12+.07*Math.cos(a)+q*k*Math.pow(Math.max(0,(Math.sin(a)*sd-.02)/.98),1.2),b=WB+4,h=(b-66)/s;c.save();c.translate(x,b);c.scale(s,s);
  c.fillStyle='rgba(3,10,30,.55)';c.beginPath();c.ellipse(-sd*8,3,42,7,0,0,TAU);c.fill();
  V.revol(c,{...o,prof:y=>28-Math.max(0,-y-8)*.4,y0:3,y1:-22,hh:9,sw:17,seed:3+Math.abs(x|0),lum:lum(.62)});V.revol(c,{...o,prof:()=>17,y0:-22,y1:-(h-30),hh:23,sw:26,seed:13+Math.abs(x|0),lum:lum(.6)});
  let v=V.revol(c,{...o,prof:y=>17+Math.pow((-y-(h-30))/24,1.6)*12,y0:-(h-30),y1:-(h-6),hh:8,sw:11,seed:23+Math.abs(x|0),lum:lum(.62)});V.arete(c,v,-(h-6),R.pierre,sd,1.4,1);v=V.revol(c,{...o,prof:()=>32,y0:-(h-6),y1:-h,hh:6,sw:18,seed:33+Math.abs(x|0),lum:lum(.6)});neige(c,-33,33,-h+1,6,41+Math.abs(x|0),sd);glacons(c,-31,31,-(h-7),16,43+Math.abs(x|0),7);c.restore()}
/* nervure de voûte : arc de pierre, dessous sombre, arête claire tournée vers la rosace */
function nervure(c,P,w,k){ligne(c,P,T('pierre',.02),w+5);ligne(c,P,T('pierre',.2*k+.05),w);ligne(c,P.map(p=>[p[0],p[1]+w*.28]),T('pierre',.52*k+.05),w*.26);ligne(c,P.map(p=>[p[0],p[1]-w*.3]),T('pierre',.09),w*.2);
  const n=10;for(let i=1;i<n;i++){const u=i/n,v=1-u,x=v*v*P[0][0]+2*u*v*P[1][0]+u*u*P[2][0],y=v*v*P[0][1]+2*u*v*P[1][1]+u*u*P[2][1];brise(c,[[x-1,y-w*.42],[x+1,y+w*.42]],T('pierre',.03,.8),1.2)}}
const ogive=(x0,x1,top,b)=>{const m=(x0+x1)/2,h=(x1-x0)*.62;return new Path2D(`M${x0} ${b}V${top+h}Q${x0+(m-x0)*.08} ${top+h*.34} ${m} ${top}Q${x1-(x1-m)*.08} ${top+h*.34} ${x1} ${top+h}V${b}Z`)};
/* l'emblème taillé en creux dans la clé de voûte, même pierre : bord bas droit éclairé, haut gauche dans l'ombre, un peu de givre dans les arêtes */
function sculpte(c,x,y){const maison=[[-5,7],[-6,-4],[0,-11],[6,-4],[5,7]],trace=(dx,dy,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();maison.forEach(([a,b],i)=>i?c.lineTo(x+a+dx,y+b+dy):c.moveTo(x+a+dx,y+b+dy));c.closePath();c.moveTo(x+dx,y-4+dy);c.lineTo(x+dx,y+3+dy);c.stroke()};
  c.save();c.lineCap='round';c.lineJoin='round';trace(.8,.9,T('pierre',.74),1.9);trace(0,0,T('pierre',.16),1.9);trace(-.35,-.4,T('pierre',.08,.8),.8);trace(.15,.4,T('neige',.8,.5),.55);c.restore()}
/* miroir de glace dans sa niche : aussi haut que la salle, il ne garde qu'une lueur */
function miroir(c,x,w,top,b,k,sd){const m=x+w/2;c.save();c.translate(m,(top+b)/2);c.scale(1.22,1.07);c.translate(-m,-(top+b)/2);c.fillStyle=T('pierre',.07+.3*k);c.fill(ogive(x,x+w,top,b));c.restore();const p=ogive(x,x+w,top,b);c.fillStyle=T('verre',.1);c.fill(p);c.save();c.clip(p);
  for(let i=0;i<4;i++)poly(c,[[x-30+i*w*.42,b],[x-14+i*w*.42,b],[x+50+i*w*.42,top],[x+20+i*w*.42,top]],T('verre',.16+.24*k*(i%2?.6:1)));poly(c,[[x,b-30],[x+w,b-60],[x+w,b],[x,b]],T('verre',.3*k+.1));brise(c,[[x+w*.3,top+40],[x+w*.55,(top+b)/2],[x+w*.35,b-40]],T('verre',.8,.35),1.2);brise(c,[[x+w*.55,(top+b)/2],[x+w,(top+b)/2+30]],T('verre',.8,.25),1);c.restore();c.strokeStyle=T('or',.34+.2*k);c.lineWidth=2;c.stroke(p);neige(c,x-4,x+w+4,b+2,8,sd,1);glacons(c,x+w*.2,x+w*.8,top+w*.36,22,sd+3,6)}
/* porte des archives : ébrasement à trois voussures, vantaux ferrés, herse levée, un filet de lumière froide */
function porteA(c){const {x0,x1,top}=DOOR,m=(x0+x1)/2,b=WB,Rr=(x1-x0)/2,ar=e=>new Path2D(`M${x0-e} ${b}V${top+Rr}A${Rr+e} ${Rr+e} 0 0 1 ${x1+e} ${top+Rr}V${b}Z`);
  [[32,.42],[26,.12],[22,.34],[13,.1],[10,.46],[3,.04]].forEach(([e,v],i)=>{const p=ar(e);c.fillStyle=T('pierre',v);c.fill(p);if(i%2===0){c.save();c.clip(p);for(let k=0;k<=14;k++){const a=Math.PI+k/14*Math.PI;brise(c,[[m+Math.cos(a)*Rr,top+Rr+Math.sin(a)*Rr],[m+Math.cos(a)*(Rr+e),top+Rr+Math.sin(a)*(Rr+e)]],T('pierre',.02,.7),1.6)}for(let y=top+Rr+22;y<b;y+=26)brise(c,[[x0-e,y],[x1+e,y]],T('pierre',.02,.6),1.6);c.restore();c.strokeStyle=T('pierre',v+.3,.8);c.lineWidth=1.2;c.beginPath();c.arc(m,top+Rr,Rr+e-.6,Math.PI,Math.PI*1.5);c.stroke()}});
  const op=ar(0);c.fillStyle=T('fer',.02);c.fill(op);c.save();c.clip(op);const g=DOOR.gap;
  rangs(c,null,[x0,top-6,x1-x0,b-top+6],420,15,(x)=>.26+.05*Math.sin(x*.9)-(x>g?.05:0),5,{r:'bois',bruit:.12,an:1.5});voile(c,top-6,b,'#0b2145',.3,.52,x0,x1);
  for(const y of [top+46,top+112,b-32]){poly(c,[[x0,y],[x1,y],[x1,y+10],[x0,y+10]],T('fer',.26));c.fillStyle=T('fer',.7);c.fillRect(x0,y,x1-x0,1.2);for(let x=x0+7;x<x1;x+=15){c.fillStyle=T('fer',.66);c.beginPath();c.arc(x,y+5,2,0,TAU);c.fill()}for(const [q,s] of [[x0+30,1],[x1-30,-1]]){ligne(c,[[q,y],[q+s*10,y-12],[q+s*20,y-8]],T('fer',.26),2.6);ligne(c,[[q,y+10],[q+s*10,y+22],[q+s*20,y+18]],T('fer',.26),2.6)}}
  poly(c,[[g-6,top],[g+5,top],[g+7,b],[g-7,b]],T('glace',.18));poly(c,[[g-2,top+6],[g+2,top+6],[g+3,b],[g-3,b]],T('glace',.78));
  for(let x=x0+9;x<x1;x+=14){poly(c,[[x-2.6,top-6],[x+2.6,top-6],[x+2.6,top+58],[x,top+72],[x-2.6,top+58]],T('fer',.16));c.fillStyle=T('fer',.6);c.fillRect(x-2.6,top-6,1.2,64)}for(const y of [top+18,top+46]){c.fillStyle=T('fer',.18);c.fillRect(x0,y,x1-x0,5);c.fillStyle=T('fer',.62);c.fillRect(x0,y,x1-x0,1.1)}c.restore();
  poly(c,[[x0-26,top+146],[x1+26,top+146],[x1+26,top+158],[x0-26,top+158]],T('fer',.24));c.fillStyle=T('fer',.76);c.fillRect(x0-26,top+146,x1-x0+52,1.4);for(const x of [x0-14,x1+14]){poly(c,[[x-7,top+138],[x+7,top+138],[x+5,top+166],[x-5,top+166]],T('fer',.36));c.fillStyle=T('fer',.8);c.fillRect(x-7,top+138,14,1.3)}glacons(c,x0-22,x1+22,top+158,17,61,8);
  poly(c,[[m-15,top-32],[m+15,top-32],[m+10,top+8],[m-10,top+8]],T('pierre',.4));poly(c,[[m-15,top-32],[m-9,top-32],[m-6,top+8],[m-10,top+8]],T('pierre',.66));sculpte(c,m,top-12);
  neige(c,m-17,m+17,top-32,6,63,-1);neige(c,x0-34,x1+34,b+3,15,65,-1)}
/* derrière la rosace : la nuit, la lune pleine cadre, les cimes ; vues quand les miroirs tombent */
function nuit(c){c.save();c.clip(ROSEP);c.fillStyle=lg(c,0,RO.y-RO.R,0,RO.y+RO.R,[[0,'#0b1f4a'],[.6,'#1f548d'],[1,'#6fb0cc']]);c.fillRect(RO.x-RO.R,RO.y-RO.R,RO.R*2,RO.R*2);const r=rn(5);for(let i=0;i<40;i++){c.fillStyle='rgba(240,250,246,'+(.3+r()*.6)+')';c.fillRect(RO.x-150+r()*300,RO.y-150+r()*200,1.3,1.3)}
  V.lune(c,RO.x+10,RO.y-10,106,['#f6f3dc','#d3e3e0','#8fb8cd','#41739f'],9);for(let x=RO.x-150;x<RO.x+170;x+=54+r()*30)K4.pic(c,x,RO.y+158,100+r()*40,50+r()*44,r,{m:.3,k:.17,r:'loin',a:.9});voile(c,RO.y+80,RO.y+152,'#a9d3da',0,.8,RO.x-RO.R,RO.x+RO.R);c.restore()}
/* dalles polies : clarté de la rosace couchée dans chaque dalle, reflets verticaux, joints */
const RW2=[WB+2,WB+13,WB+28,WB+48,WB+76,WB+114,545];
function sol(c,on){const S=y=>(y-170)/(540-170),r=rn(17);if(!on){c.fillStyle=T('pierre',.1);c.fillRect(X0,WB+1,WW,H-WB)}
  for(let i=0;i<RW2.length-1;i++){const ya=RW2[i]+.8,yb=RW2[i+1]-.9,ym=(ya+yb)/2,off=(i%2)*46;for(let k=-26;k<38;k++){const u0=k*92+off,x=(u,y)=>480+(u-480)*S(y),a=x(u0,ya)+.8,b=x(u0+92,ya)-.8,d=x(u0+92,yb)-1,e=x(u0,yb)+1,h=r();if(d<X0||e>960+E)continue;const xm=(a+b+d+e)/4,w=128+(ym-WB)*1.35,q=(xm-(RO.x-(ym-WB)*.35))/w,m=Math.max(0,1-q*q)*(1-.35*(ym-WB)/170),cr=Math.abs(q)<1?(Math.abs(Math.sin((q*3+.5)*Math.PI))<.2?.5:1):1;
      if(on){if(m<.02)continue;c.fillStyle='rgba(214,240,238,'+(.5*m*cr*(.7+.3*h))+')'}else c.fillStyle=T('pierre',.17+.46*m*cr+.1*(h-.5)-.02*i+.05*Math.max(0,1-Math.abs(xm-DOOR.gap)/110)*(i<3?1:0));poly(c,[[a,ya],[b,ya],[d,yb],[e,yb]],c.fillStyle);if(on)continue;
      c.strokeStyle=T('neige',.8,.16+.34*m);c.lineWidth=1;c.beginPath();c.moveTo(a+1,ya+.7);c.lineTo(b-1,ya+.7);c.stroke();c.strokeStyle='rgba(4,14,40,.5)';c.lineWidth=1.2;c.beginPath();c.moveTo(e,yb-.6);c.lineTo(d,yb-.6);c.stroke();
      if(h>.45){const X=lp(e,d,.15+.5*r()),wd=(d-e)*.24;c.strokeStyle=T('pierre',.3+.4*m,.5);c.lineWidth=(yb-ya)*.13;c.lineCap='round';c.beginPath();c.moveTo(X,ym);c.lineTo(X+wd,ym-.6);c.stroke()}
      if(h<.13&&i>1){const X=lp(e,d,.5);ligne(c,[[X-(d-e)*.2,ya],[X,ym-2],[X-(d-e)*.05,ym+3],[X+(d-e)*.16,yb]],'rgba(4,14,40,.6)',1.3)}}}}
/* la salle entière, peinte en huit temps dans le même calque */
const ETAPES=[
  c=>{rangs(c,null,[X0,-8,WW,WB+10],27,62,vPierre,41,{bruit:.07,joint:.02,touche:.045});
  /* chaleur nulle, froid seulement : la lueur de la rosace au mur, en touches */
  B(c,null,[RO.x-300,20,600,330],60,'rgba(120,196,220,.07)',51,-.5,90,14);},
  c=>{miroir(c,-150,54,132,WB-34,.1,71);miroir(c,28,58,120,WB-34,.34,73);miroir(c,968,42,150,WB-34,.06,75);},
  c=>{/* voûte : voûtains sombres, nervures qui partent des piliers */
  c.fillStyle=T('pierre',.045);c.fill(new Path2D(`M${X0} -10H${960+E}V60Q${1022} 40 ${1022} 66Q970 -34 896 -26Q800 -12 771 66Q716 -64 491 -46Q266 -64 211 66Q176 -30 76 -30Q-24 -20 -58 66Q-90 0 ${X0} -10Z`));B(c,null,[X0,-10,WW,70],60,'rgba(90,150,190,.08)',57,.2,60,5);
  for(const P of [[[211,70],[262,-40],[491,-44]],[[771,70],[720,-40],[491,-44]],[[211,70],[176,-24],[76,-26]],[[-58,70],[-30,-24],[76,-26]],[[771,70],[800,-22],[896,-24]],[[1022,70],[985,-24],[896,-24]],[[-58,70],[-90,-6],[-190,-14]]])nervure(c,P,13,P[0][0]>200&&P[0][0]<800&&P[2][0]===491?1:.55);
  glacons(c,240,700,2,34,81,23);glacons(c,X0,190,4,30,83,20);glacons(c,790,960+E,4,30,85,20);},
  c=>{nuit(c);
  c.save();c.translate(108,WB+2);c.scale(1.34,1.34);c.fillStyle='rgba(3,10,30,.5)';c.beginPath();c.ellipse(-4,2,34,5,0,0,TAU);c.fill();P1D.garde(c,0,2,false,305);c.fillStyle=T('fer',.02);c.restore();},
  c=>{porteA(c);},
  c=>{for(const [x,s,k] of [[-58,1.06,.4],[211,1,1],[771,1,.62],[1022,1.06,.3]])pilier(c,x,s,k);},
  c=>{/* plinthe */
  rangs(c,forme([[X0,WB-9],[960+E,WB-9],[960+E,WB+2],[X0,WB+2]]),[X0,WB-9,WW,11],12,70,(x,y)=>vPierre(x,y)+.08,91);c.fillStyle=T('neige',.7,.5);c.fillRect(X0,WB-9,DOOR.x0-34-X0,1.2);
  c.save();sol(c);c.restore();},
  c=>{/* reflets sur les dalles polies : piliers, statue, porte ; congères au pied des murs */
  for(const [x,w,v] of [[211,30,.05],[771,30,.05],[108,40,.04],[DOOR.gap-2,8,.86]]){c.fillStyle=lg(c,0,WB+3,0,WB+84,[[0,T('pierre',v,v>.5?.5:.55)],[1,T('pierre',v,0)]]);poly(c,[[x-w/2,WB+3],[x+w/2,WB+3],[x+w*.62+(x-480)*.2,WB+84],[x-w*.62+(x-480)*.2,WB+84]],c.fillStyle)}
  neige(c,X0,170,WB+6,9,93,1);neige(c,250,548,WB+5,7,95,1);neige(c,612,744,WB+5,6,97,-1);neige(c,962,960+E,WB+6,9,99,-1);
  voile(c,470,545,'#04102c',0,.5)}];
/* premier plan : l'arc de voûte et la chaîne, puis un cadre de miroir brisé et un socle renversé ; indigo, jamais noirs, immobiles */
function haut(){return LB.cacheLayer(WW,250,c=>{c.translate(E,0);for(const s of [1,-1]){c.save();if(s<0){c.translate(960,0);c.scale(-1,1)}const A=new Path2D('M-180 -10H262Q-34 34 -92 214L-96 250H-180Z');rangs(c,A,[-180,-10,450,262],26,52,(x,y)=>.07+.03*Math.sin(x*.05),121+s,{bruit:.05,joint:.01,touche:.04});const P=[[262,-8],[-34,34],[-92,216]];ligne(c,P,T('pierre',.03),18);ligne(c,P,T('pierre',.14),12);ligne(c,P.map(p=>[p[0]+1.5,p[1]+4.5]),T('pierre',.42),2);const r=rn(131+s);for(let i=0;i<13;i++){const u=.04+i*.074,v=1-u,x=v*v*262+2*u*v*-34+u*u*-92,y=v*v*-8+2*u*v*34+u*u*216,l=9+r()*24;poly(c,[[x-3,y+5],[x+3.4,y+4],[x+1.4,y+5+l]],T('glace',.24));poly(c,[[x+.4,y+5],[x+3.4,y+4],[x+1.4,y+5+l]],T('glace',.56))}c.restore()}c.globalCompositeOperation='destination-out';const g=c.createLinearGradient(0,150,0,250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(-E,150,WW,100);c.globalCompositeOperation='source-over'},{k:kM(1.25)})}
function bas(){return LB.cacheLayer(WW,130,c=>{c.translate(E,-410);
  c.save();c.translate(-92,548);c.rotate(-.42);const F=v=>T('pierre',v);poly(c,[[-14,0],[-14,-118],[34,-166],[82,-118],[82,0]],F(.09));poly(c,[[82,0],[82,-118],[92,-124],[92,-8]],F(.04));poly(c,[[-14,-118],[34,-166],[82,-118],[76,-113],[34,-155],[-8,-113]],F(.36));poly(c,[[0,0],[0,-108],[34,-142],[68,-108],[68,0]],T('verre',.06));poly(c,[[4,-8],[8,-74],[42,-116],[60,-70],[36,-20]],T('verre',.32));poly(c,[[8,-74],[42,-116],[40,-86],[18,-50]],T('verre',.62));poly(c,[[42,-116],[60,-70],[50,-66]],T('verre',.84));neige(c,8,66,-138,10,141,1);c.restore();
  for(const [x,y,a,s] of [[34,520,.4,1.2],[72,534,-.6,.8],[4,532,1.2,.8],[104,524,.2,.6]]){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);poly(c,[[-15,0],[0,-10],[17,0],[2,8]],T('verre',.28));poly(c,[[-15,0],[0,-10],[5,-3],[-6,3]],T('verre',.74));c.restore()}
  /* socle renversé, chaîne prise dans la neige */
  rangs(c,forme([[872,545],[884,488],[1010,474],[1140,492],[1140,545]]),[872,470,268,80],24,52,(x,y)=>.1,151,{bruit:.05});poly(c,[[884,488],[1010,474],[1140,492],[1140,484],[1012,462],[894,477]],F2(.3));brise(c,[[894,477],[1012,462],[1140,484]],F2(.7),1.4);neige(c,900,1030,473,12,153,-1);neige(c,1020,1150,478,13,155,-1);glacons(c,890,1130,490,18,157,13)},{k:kM(1.25)})}
/* chandelier de fer */
const lustre=()=>LB.cacheLayer(150,140,c=>{c.translate(75,8);const f=v=>T('fer',v);/* chandelier de fer : couronne, bougies mortes, glaçons */for(const s of [-1,1]){ligne(c,[[0,4],[s*30,14],[s*56,52]],f(.2),4);ligne(c,[[0,3],[s*30,12],[s*56,50]],f(.66),1)}poly(c,[[-6,-4],[6,-4],[9,20],[-9,20]],f(.26));poly(c,[[-6,-4],[-2,-4],[-4,20],[-9,20]],f(.7));
    c.strokeStyle=f(.1);c.lineWidth=10;c.beginPath();c.ellipse(0,56,60,13,0,0,TAU);c.stroke();c.strokeStyle=f(.3);c.lineWidth=7;c.beginPath();c.ellipse(0,56,60,13,0,0,Math.PI);c.stroke();c.strokeStyle=f(.8);c.lineWidth=1.3;c.beginPath();c.ellipse(0,53,60,13,0,.1,Math.PI-.1);c.stroke();
    for(let i=0;i<9;i++){const a=i/9*TAU+.2,x=Math.cos(a)*58,y=55+Math.sin(a)*12,h=12+((i*5)%4)*3;poly(c,[[x-3.4,y],[x+3.4,y],[x+3,y-h],[x-3,y-h]],T('neige',.34));poly(c,[[x-3.4,y],[x-.6,y],[x-.6,y-h],[x-3,y-h]],T('neige',.86));brise(c,[[x,y-h],[x+1,y-h-4]],f(.1),1.2)}
    neige(c,-52,52,46,5,161,-1);glacons(c,-58,58,66,30,163,9)},{k:Math.min(LB.dpr,1.6)});
/* ---------- ce qui bouge ---------- */
/* clarté de lune sur les dalles, quand la rosace est tombée */
const clarte=()=>LB.cacheLayer(WW,H-WB,c=>{c.translate(E,-WB);sol(c,1)},{k:1});
const vignette=()=>LB.cacheLayer(480,270,c=>{const g=c.createRadialGradient(230,130,120,240,140,300);g.addColorStop(0,'rgba(3,10,34,0)');g.addColorStop(1,'rgba(3,10,34,.66)');c.fillStyle=g;c.fillRect(0,0,480,270)},{k:.5});
/* un reflet du Veilleur, posé dans chaque vitre : redessiné à chaque image tant que la rosace tient */
function miroirs(c,ps,k,t,dx,cache,vu){const e=Q.rc,x=e.getContext('2d');if(cache&&cache.every(a=>a>=1))return;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,120,120);x.translate(60+dx,112);x.scale(-.95,.95);LB.drawWatcher(x,0,0,ps,t,{id:'rose',k,fx:false});const g=c.globalAlpha;
  PANES.forEach((p,i)=>{if(p.ring===1||vu&&(p.c[0]+60<vu[0]||p.c[0]-60>vu[1]))return;const a=.42*(cache?1-cache[i]:1);if(a<=0)return;c.save();c.globalAlpha=g*a;c.clip(p.path);
    if(p.ring===0)c.drawImage(e,RO.x-30,RO.y-48,60,60);else{c.translate(RO.x,RO.y);c.rotate(p.a+Math.PI/2);c.drawImage(e,-24,-RO.R+4,48,48)}c.restore()})}
function fissures(c,i,k,a){if(k<=0||a<=0)return;c.save();c.clip(PANES[i].path);const g=c.globalAlpha;for(const p of FEL[i]){c.globalAlpha=g*a;LB.fx.brisure(c,p,k,2.6,'rgba(10,33,72,.7)',.5);LB.fx.brisure(c,p,k,1.5,'#fbfff6',.5)}c.restore()}
/* la rosace entière. o : pose et k du reflet, dx, cache (reflets partis), vise [{i, k, a, w, trou}] vitres qui se fendent, feu [[i, a]] vitres allumées par le contre */
function rosace(c,t,o){c.drawImage(Q.vitres,RZ.x,RZ.y,RZ.s,RZ.s);miroirs(c,o.pose,o.k,t,o.dx||0,o.cache,o.vu);c.drawImage(Q.reflet,RZ.x,RZ.y,RZ.s,RZ.s);
  {const g=(t*.11)%1,X=RO.x-RO.R-60+g*(RO.R*2+120);c.save();c.clip(ROSEP);c.fillStyle='rgba(230,242,250,'+.07*Math.sin(g*Math.PI)+')';poly(c,[[X,RO.y+RO.R],[X+22,RO.y+RO.R],[X+92,RO.y-RO.R],[X+70,RO.y-RO.R]],c.fillStyle);c.restore()}
  for(const [i,a] of o.feu){if(a<=0)continue;c.save();c.clip(PANES[i].path);c.fillStyle='rgba(255,196,110,'+.3*a+')';c.fill(PANES[i].path);c.strokeStyle='rgba(255,214,130,'+.9*a+')';c.lineWidth=5;c.stroke(PANES[i].path);const q=PANES[i].c;LB.fx.etoile(c,q[0],q[1],15*a,4,.4,'#fff3cf',.3);c.restore()}
  for(const g of o.vise){if(g.w>0){c.fillStyle='rgba(232,244,252,'+.62*g.w+')';c.fill(PANES[g.i].path)}if(g.trou>0){c.fillStyle='rgba(6,14,34,'+.6*g.trou+')';c.fill(PANES[g.i].path)}fissures(c,g.i,g.k,g.a)}}
/* un morceau de vitre, u secondes après la chute */
const G=1500;
function morceau(f,u){const d=u-f.d;if(d<=0)return{x:f.cx,y:f.cy,a:0,sy:1,pose:0,attend:1};const tl=(-f.vy+Math.sqrt(f.vy*f.vy+2*G*(f.yl-f.cy)))/G;
  return d<tl?{x:f.cx+f.vx*d,y:f.cy+f.vy*d+.5*G*d*d,a:f.w*d,sy:1,pose:0}:{x:f.cx+f.vx*tl,y:f.yl,a:f.w*tl,sy:lerp(1,.42,S01(d-tl,0,.12)),pose:1}}
const bord=(c,f)=>{c.beginPath();f.q.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.closePath()};
function eclat(c,f,p){c.save();c.translate(p.x,p.y);c.scale(1,p.sy);c.rotate(p.a);if(p.pose){c.save();c.translate(2,5);bord(c,f);c.fillStyle='rgba(4,14,40,.45)';c.fill();c.restore()}
  bord(c,f);c.save();c.clip();c.drawImage(Q.image,RZ.x-f.cx,RZ.y-f.cy,RZ.s,RZ.s);c.restore();c.strokeStyle='#e8fbf6';c.lineWidth=1.3;c.lineJoin='round';c.stroke();c.restore()}
/* la rosace en morceaux, u secondes après sa chute ; posés, ils ne forment plus qu'un calque. Rend ceux qui volent encore, à dessiner devant */
function chute(c,u){if(u>P2T.casse.pose){c.drawImage(Q.debris,X0,340,WW,90);for(const k of ['vitres','reflet','image'])if(C[k]){LB.mem.zero(C[k]);delete C[k]}return[]}   /* les vitres entières ne servent plus */const L=[];for(const f of ECLATS){const p=morceau(f,u);if(p.attend||p.pose)eclat(c,f,p);else L.push([f,p])}return L}
/* les éclats au sol, de gauche à droite ; vise : celui qui s'allume pour un leurre ou un renvoi ; source : ceux qui rendent la lumière du contre */
const SOL=ECLATS.map(f=>({f,p:morceau(f,99)})).sort((a,b)=>a.p.x-b.p.x),VISE=SOL.reduce((m,L,i)=>Math.abs(L.p.x-400)<Math.abs(SOL[m].p.x-400)?i:m,0),SOURCE=[0,1,2,3,4,5,6,7,8].map(i=>Math.round((i+.5)/9*(SOL.length-1)));
/* un éclat au sol s'allume : pâle sous la lune, ambre au contre */
function lueur(c,i,a,feu){if(a<=0)return;const {f,p}=SOL[i],g=c.globalAlpha;c.save();c.translate(p.x,p.y);c.scale(1,p.sy);c.rotate(p.a);c.globalAlpha=g*a*.9;bord(c,f);/* un reflet en biais dans l'épaisseur du verre, qui laisse voir l'éclat */const R=Math.max(...f.q.map(v=>Math.hypot(v[0],v[1]))),G=c.createLinearGradient(-R,-R*.5,R,R*.5),K=feu?'255,199,104':'223,246,244';for(const [u,v] of [[0,.08],[.3,.3],[.42,.95],[.55,.95],[.62,.35],[.75,.6],[.82,.2],[1,.06]])G.addColorStop(u,'rgba('+K+','+v+')');c.fillStyle=G;c.fill();c.strokeStyle=feu?'#fff3cf':'#fbfff6';c.lineWidth=1.8;c.stroke();c.restore();c.globalAlpha=g;
  if(feu||i===VISE)LB.matiere.rais(c,p.x,p.y-5,3,(feu?18:30)*a,7,.3,4*a,feu?['#d4501f','#ffb45c','#fff3cf']:['#3f96bf','#c9f0f2','#fbfff6'])}
/* chaleur de la lanterne, dalle par dalle */
function chaleur(c,x){const S=y=>(y-170)/370;for(let i=0;i<5;i++){const ya=[368,379,394,414,442][i]+.8,yb=[379,394,414,442,480][i]-.9,off=(i%2)*46,X=(u,y)=>480+(u-480)*S(y),k0=Math.floor(((x-190-480)/S(ya)+480-off)/92),k1=Math.ceil(((x+190-480)/S(ya)+480-off)/92);
  for(let k=k0;k<=k1;k++){const u=k*92+off,a=X(u,ya)+.8,b=X(u+92,ya)-.8,d=X(u+92,yb)-1,e=X(u,yb)+1,q=Math.hypot(((a+b+d+e)/4-x)/165,((ya+yb)/2-412)/58);if(q<1)poly(c,[[a,ya],[b,ya],[d,yb],[e,yb]],'rgba(255,172,92,'+.5*(1-q)*(.75+.25*P1D.HS(k,i))+')')}}}
/* ---------- les calques, cuits à la demande ---------- */
const REC={vitres,reflet,trac:remplage,rc:()=>LB.cacheLayer(120,120,()=>{},{k:1,jet:true}),
  image:()=>cadre(RZ.s,RZ.s,x=>{x.drawImage(Q.vitres,RZ.x,RZ.y,RZ.s,RZ.s);miroirs(x,'raise',1,0,0);x.drawImage(Q.reflet,RZ.x,RZ.y,RZ.s,RZ.s);FS4.verre(x,1)}),
  debris:()=>LB.cacheLayer(WW,90,c=>{c.translate(E,-340);for(const L of SOL)eclat(c,L.f,L.p)},{k:kM()}),clair:clarte,haut,bas,vig:vignette,lus:lustre};
let C={},etape=0;LB.mem.set('salle',{uses:['p2'],free(){for(const k in C)LB.mem.zero(C[k]);C={};etape=0}});
const Q={};for(const k in REC)Object.defineProperty(Q,k,{get(){LB.mem.use('salle');return C[k]||(C[k]=REC[k]())}});
function peinte(tout){LB.mem.use('salle');const e=C.salle||(C.salle=LB.cacheLayer(WW,H,()=>{},{k:kM(),jet:true}));
  while(etape<ETAPES.length){const x=e.getContext('2d'),k=e.width/WW;x.setTransform(k,0,0,k,E*k,0);x.save();ETAPES[etape++](x);x.restore();if(!tout)break}return e}
/* cuit une pièce, ou un temps de la salle ; faux quand tout est prêt */
function prepare(){if(etape<ETAPES.length){peinte();return true}for(const k in REC)if(!C[k]){void Q[k];return true}return false}
function fond(c){c.drawImage(peinte(true),X0,0,WW,H)}
function clair(c,a){if(a<=.01)return;const g=c.globalAlpha;c.globalAlpha=g*a;c.drawImage(Q.clair,X0,WB,WW,H-WB);c.globalAlpha=g}
/* tombe : le lustre a quitté sa chaîne (contre de la rage 1) */
function vie(c,t,tombe){const a=.045*Math.sin(t*.85)+.015*Math.sin(t*2.1);P1D.banniere(c,184,96,t,1);P1D.banniere(c,756,96,t,4);if(tombe)return;c.save();c.translate(118,-24);c.rotate(a);P1D.chaine(c,[0,0],[0,64],0,.6);c.drawImage(Q.lus,-75,54,150,140);c.restore()}
const pierre=c=>c.drawImage(Q.trac,RZ.x-30,RZ.y-30,RZ.s+60,RZ.s+60);   /* le remplage de la rosace */
function avant(c,t,n){c.drawImage(Q.haut,X0,0,WW,250);c.drawImage(Q.bas,X0,410,WW,130);const g=(t*.35)%1;if(g<.25)LB.fx.etoile(c,-52+g*60,470-g*50,7*Math.sin(g*4*Math.PI),4,.3,'#fbfff6',.3);
  const a=c.globalAlpha;c.globalAlpha=a*(.8+.2*n);c.drawImage(Q.vig,X0,0,WW,H);c.globalAlpha=a}
const RONDE=PANES.map((p,i)=>p.ring===2?i:-1).filter(i=>i>=0),vitreA=d=>PANES.findIndex(p=>p.ring===2&&Math.abs(Math.cos(p.a)-Math.cos(d*Math.PI/180))<.02&&Math.abs(Math.sin(p.a)-Math.sin(d*Math.PI/180))<.02);
return{Q,RZ,lustre,prepare,fond,clair,vie,avant,pierre,rosace,chute,eclat,lueur,chaleur,PANES,ROSEP,RONDE,SOL,VISE,SOURCE,vitreA,X0,WW,kM}})();
