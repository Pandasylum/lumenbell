/* ================= C4 · P2 · la rosace et la Sentinelle, redessinées =================
   Mêmes pivots, mêmes poses, même jeu d'épée que la planche validée. Acier froid de Veilleur, liserés d'or passé, gel qui la soude au sol.
   Plaque : ton d'ombre, puis des couches de plus en plus claires qui glissent vers la rosace (en haut à gauche), arête vive, touches. */
const AC=K4.T,KP=K4;
function plaque(c,d,bb,v,o){o=o||{};const p=typeof d==='string'?P2(d):d,r=o.r||'acier',s=o.w||Math.min(bb[2],bb[3])*.085,n=o.n||4,sd=(bb[0]*7+bb[1]*3+301)|0,far=o.far?.6:1;v=v==null?.5:v;
  c.fillStyle=AC(r,v-.36*far);c.fill(p);c.save();c.clip(p);for(let k=1;k<=n;k++){c.save();c.translate(-k*s,-k*s*.55);c.fillStyle=AC(r,v-.36*far+k/n*.5*far);c.fill(p);c.restore()}
  const big=[bb[0]-60,bb[1]-60,bb[2]+120,bb[3]+120],band=(dx,dy,col)=>{const q=new Path2D();q.rect(...big);q.addPath(p,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(q,'evenodd')};
  band(s*.55,s*.3,AC(r,v+.02));                                                                /* bord qui tourne, sous l'arête */
  KP.B(c,null,bb,Math.round(bb[2]*bb[3]/170)+3,AC(r,1,.1),sd,o.an==null?-1.25:o.an,15,2);KP.B(c,null,bb,Math.round(bb[2]*bb[3]/200)+3,AC(r,0,.2),sd+9,o.an==null?-1.1:o.an,13,2.4);
  band(-1.6,-1,AC(r,v-.1,.8));band(1.7,1.1,AC(r,Math.min(1,v+.46*far+.04)));c.restore();return p}
const galon=(c,P,w,v)=>{v=v||.5;KP.ligne(c,P,AC('or',.08),w+1.6);KP.ligne(c,P,AC('or',v),w);KP.ligne(c,P.map(q=>[q[0]-.4,q[1]-w*.26]),AC('or',v+.34),w*.34)};
const clous=(c,L,v)=>{for(const [x,y] of L){c.fillStyle=AC('acier',.04);c.beginPath();c.arc(x+.6,y+.8,2.4,0,TAU);c.fill();c.fillStyle=AC('or',v||.6);c.beginPath();c.arc(x,y,1.9,0,TAU);c.fill();c.fillStyle=AC('or',1);c.fillRect(x-1,y-1.2,1,1)}};
const fente=(c,P,w)=>{KP.ligne(c,P,AC('acier',.02),w||2);KP.ligne(c,P.map(q=>[q[0]+.5,q[1]+(w||2)*.75]),AC('acier',.78,.7),.9)};
/* mailles : rangs d'anneaux */
function mailles(c,p,b,v){c.fillStyle=AC('acier',v-.12);c.fill(p);c.save();c.clip(p);for(let y=b[1],j=0;y<b[1]+b[3];y+=4.4,j++){const P=new Path2D();for(let x=b[0]+(j%2)*2.6;x<b[0]+b[2];x+=5.2){P.moveTo(x-2.4,y);P.arc(x,y,2.4,Math.PI,0,true)}c.strokeStyle=AC('acier',v+.22-.1*(j/(b[3]/4.4)));c.lineWidth=1.2;c.stroke(P)}c.fillStyle=DA.lg(c,b[0],0,b[0]+b[2],0,[[0,'rgba(7,13,30,0)'],[1,'rgba(7,13,30,.6)']]);c.fillRect(...b);c.restore()}
/* ---------- rosace ---------- */
initRose=function(){const {T,poly,B}=KP,cadre=(w,h,f,k)=>LB.cacheLayer(w,h,x=>{x.translate(-RZ.x,-RZ.y);f(x)},{k:k||Math.min(LB.dpr,1.6)});
  ROSE.base=cadre(RZ.s,RZ.s,x=>{PANES.forEach((p,i)=>{const b=bbox(p.pts),r=rn(i*13+7),h=r(),m=1-Math.hypot(p.c[0]-RO.x-34,p.c[1]-RO.y+30)/210,v=.3+.36*m+.12*(h-.5);x.fillStyle=T('verre',v);x.fill(p.path);x.save();x.clip(p.path);
      /* chaque vitre : facettes de glace, une nappe claire en biais, veines */
      for(let k=0;k<4;k++){const X=b[0]+r()*b[2],Y=b[1]+r()*b[3],q=b[2]*.6;poly(x,[[X-q,Y+q*.4],[X-q*.1,Y-q*.8],[X+q*.7,Y-q*.2],[X+q*.2,Y+q*.7]],T('verre',v+(k%2?.13:-.12),.55))}
      poly(x,[[b[0]-6,b[1]+b[3]*.75],[b[0]+b[2]*.7,b[1]-8],[b[0]+b[2]*.95,b[1]-8],[b[0]-6,b[1]+b[3]*1.1]],T('verre',v+.26,.5));
      KP.brise(x,[[p.c[0]-b[2]*.4,p.c[1]+b[3]*(r()-.4)],[p.c[0],p.c[1]+(r()-.5)*16],[p.c[0]+b[2]*.45,p.c[1]+b[3]*(r()-.6)]],T('verre',.98,.4),1);B(x,null,b,10,T('verre',1,.16),i*5+3,-.9,24,3);
      x.strokeStyle=T('verre',.95,.7);x.lineWidth=5;x.stroke(p.path);x.restore()})});
  ROSE.over=cadre(RZ.s,RZ.s,x=>{x.save();x.clip(ROSEP);x.fillStyle=T('verre',.42,.24);x.fillRect(RZ.x,RZ.y,RZ.s,RZ.s);for(const [k,w,a] of [[-90,34,.16],[-40,10,.12],[30,46,.1]])poly(x,[[RO.x+k,RO.y+RO.R],[RO.x+k+w,RO.y+RO.R],[RO.x+k+w+110,RO.y-RO.R],[RO.x+k+110,RO.y-RO.R]],'rgba(240,253,250,'+a+')');x.restore()});
  /* remplage de pierre : plomb sombre, corps, arête de lune ; anneau de claveaux, neige et glaçons */
  ROSE.trac=LB.cacheLayer(RZ.s+60,RZ.s+60,x=>{x.translate(-RZ.x+30,-RZ.y+30);x.lineCap='round';
    const st=(w,col,dx,dy)=>{x.save();x.translate(dx||0,dy||0);x.strokeStyle=col;x.lineWidth=w;x.beginPath();for(const q of [50,98]){x.moveTo(RO.x+q,RO.y);x.arc(RO.x,RO.y,q,0,TAU)}for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2+Math.PI/12,b=a+Math.PI/12;x.moveTo(RO.x+Math.cos(a)*50,RO.y+Math.sin(a)*50);x.lineTo(RO.x+Math.cos(a)*98,RO.y+Math.sin(a)*98);x.moveTo(RO.x+Math.cos(b)*98,RO.y+Math.sin(b)*98);x.lineTo(RO.x+Math.cos(b)*RO.R,RO.y+Math.sin(b)*RO.R)}x.stroke();x.restore()};
    st(11,T('pierre',.02));st(7,T('pierre',.2));st(2.6,T('pierre',.4),.6,-.8);st(1.1,T('neige',.9,.75),1.8,-2.2);
    for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2+Math.PI/12,b=a+Math.PI/12;for(const [q,g] of [[50,a],[98,a],[98,b]]){const X=RO.x+Math.cos(g)*q,Y=RO.y+Math.sin(g)*q;x.fillStyle=T('pierre',.1);x.beginPath();x.arc(X,Y,6.4,0,TAU);x.fill();x.fillStyle=T('pierre',.4);x.beginPath();x.arc(X+.6,Y-.8,4.4,0,TAU);x.fill();x.fillStyle=T('neige',.92);x.beginPath();x.arc(X+1.6,Y-2,1.4,0,TAU);x.fill()}}
    x.lineCap='butt';x.lineWidth=27;x.strokeStyle=T('pierre',.02);x.beginPath();x.arc(RO.x,RO.y,RO.R+11,0,TAU);x.stroke();const r=rn(61);for(let i=0;i<28;i++){const a=i/28*TAU,d=TAU/28-.014,l=Math.max(0,Math.cos(a+Math.PI*.75));x.lineWidth=22;x.strokeStyle=T('pierre',.17+.16*l+.07*(r()-.5));x.beginPath();x.arc(RO.x,RO.y,RO.R+12,a,a+d);x.stroke();x.lineWidth=5;x.strokeStyle=T('pierre',.4+.1*r());x.beginPath();x.arc(RO.x,RO.y,RO.R+3,a,a+d);x.stroke();x.lineWidth=1.6;x.strokeStyle=T('pierre',.5+.3*l,.9);x.beginPath();x.arc(RO.x,RO.y,RO.R+22,a+.01,a+d-.01);x.stroke()}
    x.lineWidth=1.6;x.strokeStyle=T('neige',.95,.9);x.beginPath();x.arc(RO.x,RO.y,RO.R+.8,0,TAU);x.stroke();
    /* neige prise sur l'arc, glaçons dessous */
    const nv=(e,v,w)=>{x.fillStyle=T('neige',v);x.beginPath();for(let q=0;q<2;q++)for(let i=0;i<=18;i++){const k=q?18-i:i,a=Math.PI*(1.2+.6*k/18),h=q?RO.R+20-e:RO.R+20+w*Math.sin(Math.PI*k/18)*(.75+.25*Math.sin(k*2.3));x[q||i?'lineTo':'moveTo'](RO.x+Math.cos(a)*h,RO.y+Math.sin(a)*h)}x.fill()};nv(5,.45,11);nv(1,.96,10);
    for(let i=0;i<20;i++){const a=Math.PI*(1.2+.6*i/19),X=RO.x+Math.cos(a)*(RO.R-1),Y=RO.y+Math.sin(a)*(RO.R-1),l=7+((i*7)%9)*2.4;poly(x,[[X-2.8,Y-2],[X+2.8,Y-2],[X,Y+l]],T('glace',.44));poly(x,[[X,Y-2],[X+2.8,Y-2],[X,Y+l]],T('glace',.9))}},{k:Math.min(LB.dpr,1.6)});
  ROSE.rc=document.createElement('canvas');ROSE.rc.width=120;ROSE.rc.height=120;
  ROSE.cr=PANES.map((p,i)=>{const r=rn(i*13+5),o=p.c,L=[];for(let k=0;k<5;k++){let q=[o.slice()],a=k/5*TAU+r();for(let j=0;j<4;j++){a+=(r()-.5)*1.1;const z=q[q.length-1];q.push([z[0]+Math.cos(a)*(5+r()*9),z[1]+Math.sin(a)*(5+r()*9)])}L.push(q)}return L});
  ROSE.snap=cadre(RZ.s,RZ.s,x=>{x.drawImage(ROSE.base,RZ.x,RZ.y,RZ.s,RZ.s);roseRefl(x,'raise',1,0);x.drawImage(ROSE.over,RZ.x,RZ.y,RZ.s,RZ.s);for(let i=0;i<PANES.length;i++)paneCracks(x,i,1,.8)});
  const r=rn(101);ROSE.sh=[];PANES.forEach((p,i)=>{const pts=p.pts,n=pts.length,cut=Math.floor(n/2);const parts=p.ring===0?[pts.slice(0,9).concat([[RO.x,RO.y]]),pts.slice(8).concat([pts[0],[RO.x,RO.y]])]:[pts.slice(0,cut+1).concat([p.c]),pts.slice(cut).concat([pts[0],p.c])];
    for(const q of parts){const tx=q.reduce((s,z)=>s+z[0],0)/q.length,ty=q.reduce((s,z)=>s+z[1],0)/q.length;ROSE.sh.push({q:q.map(z=>[z[0]-tx,z[1]-ty]),cx:tx,cy:ty,d:r()*.16+(RO.R-Math.hypot(tx-RO.x,ty-RO.y))/RO.R*.05,vx:(tx-RO.x)*(.9+r()*1.2)+(r()-.5)*60,vy:-30-r()*160,w:(r()-.5)*7,yl:lerp(372,404,r())})}})};
drawTracery=c=>c.drawImage(ROSE.trac,RZ.x-30,RZ.y-30,RZ.s+60,RZ.s+60);
paneCracks=(c,i,k,a)=>{if(k<=0||a<=0)return;c.save();c.clip(PANES[i].path);const g=c.globalAlpha;for(const p of ROSE.cr[i]){c.globalAlpha=g*a;LB.fx.brisure(c,p,k,2.6,'rgba(10,33,72,.7)',.5);LB.fx.brisure(c,p,k,1.5,'#fbfff6',.5)}c.restore()};
drawShard=(c,f,p)=>{if(p.land&&p.x>540&&p.y>GY+2)return;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,p.sy);c.beginPath();f.q.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.closePath();if(p.land){c.save();c.translate(2,5);c.fillStyle='rgba(4,14,40,.45)';c.fill();c.restore();c.beginPath();f.q.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.closePath()}c.save();c.clip();c.drawImage(ROSE.snap,RZ.x-f.cx,RZ.y-f.cy,RZ.s,RZ.s);c.restore();c.strokeStyle='#e8fbf6';c.lineWidth=1.3;c.lineJoin='round';c.stroke();c.restore()};
/* ---------- l'armure ---------- */
bodyLayer=()=>LB.cacheLayer(SB.w,SB.h,c=>{c.translate(SB.ox,SB.oy);const F={far:1},C=KP.cristal;
  P1D.chaine(c,[160,2],[42,-156],10,1);
  /* couronne de gel : les cristaux ont percé le dos */
  for(const [x,y,a,l,w,v] of [[-60,-262,-.72,58,8,-.16],[56,-258,.74,64,9,-.1],[-46,-274,-.36,74,9,-.1],[42,-272,.4,82,10,-.02],[-72,-250,-1.08,38,7,-.06],[70,-246,1.12,44,7,.04],[26,-280,.16,52,7,.06],[-32,-280,-.12,46,6,-.02]])C(c,x,y,a,l,w,v);
  /* lanterne morte, pleine de glace, à la hanche */
  KP.brise(c,[[44,-172],[54,-152]],AC('fer',.5),2.4);KP.poly(c,[[36,-150],[70,-150],[60,-163],[46,-163]],AC('fer',.3));KP.poly(c,[[55,-163],[60,-163],[70,-150],[58,-150]],AC('fer',.16));KP.poly(c,[[39,-150],[67,-150],[64,-116],[42,-116]],AC('glace',.26));KP.poly(c,[[42,-148],[52,-148],[50,-122],[44,-119]],AC('glace',.86));KP.poly(c,[[55,-148],[60,-146],[56,-130]],AC('glace',.66));for(const x of [40,53,65]){c.fillStyle=AC('fer',.18);c.fillRect(x,-150,2,34)}c.fillStyle=AC('fer',.34);c.fillRect(37,-118,32,5);KP.neige(c,38,68,-161,4,3,-1);KP.glacons(c,38,68,-113,14,5,5);
  /* jambe arrière, puis jambe avant : cuissot à lames, genouillère à oreille, grève à arête, soleret articulé */
  plaque(c,'M2 -158L42 -158Q44 -122 37 -94L9 -94Q2 -122 2 -158Z',[2,-158,42,64],.36,F);plaque(c,'M9 -86Q3 -50 13 -12L36 -12Q46 -50 38 -86Z',[3,-86,43,74],.36,F);fente(c,[[24,-80],[25,-46],[24,-16]],1.6);plaque(c,'M30 -98Q52 -100 50 -80Q38 -78 30 -84Z',[30,-100,22,22],.42,F);plaque(c,'M4 -90Q22 -110 43 -91Q41 -72 23 -66Q6 -72 4 -90Z',[4,-110,39,44],.42,F);plaque(c,'M10 -16L38 -16L50 1L4 1Z',[4,-16,46,17],.34,F);
  plaque(c,'M-68 -158L-22 -158Q-17 -122 -27 -94L-59 -94Q-70 -122 -68 -158Z',[-70,-158,53,64],.52);fente(c,[[-66,-130],[-44,-124],[-21,-130]],2);fente(c,[[-64,-112],[-44,-106],[-23,-112]],2);
  plaque(c,'M-60 -88Q-68 -48 -58 -12L-30 -12Q-19 -44 -20 -66Q-20 -82 -28 -90Z',[-68,-90,49,78],.54);KP.poly(c,[[-50,-84],[-45,-84],[-47,-16],[-52,-16]],AC('acier',.84,.75));galon(c,[[-59,-22],[-45,-19],[-28,-23]],2.4);
  plaque(c,'M-64 -98Q-90 -102 -88 -74Q-72 -72 -58 -82Z',[-90,-102,32,30],.56);plaque(c,'M-70 -94Q-46 -116 -19 -96Q-20 -72 -44 -64Q-68 -72 -70 -94Z',[-70,-116,51,52],.62);KP.ligne(c,[[-46,-108],[-48,-88],[-44,-68]],AC('acier',.95,.9),1.6);clous(c,[[-45,-89]]);
  plaque(c,'M-60 -18L-28 -18L-20 1L-98 1Q-94 -12 -60 -18Z',[-98,-18,78,19],.54);for(const x of [-66,-52,-39])fente(c,[[x,-15],[x-5,-1]],1.5);
  /* jupe de mailles, braconnière, tassettes à trois lames */
  mailles(c,P2('M-70 -166L48 -166L50 -120Q34 -108 22 -118Q8 -104 -8 -116Q-24 -104 -38 -116Q-56 -106 -72 -122Z'),[-74,-168,126,64],.36);
  plaque(c,'M4 -166L50 -166L54 -124Q34 -114 10 -122Z',[4,-166,50,50],.42,F);fente(c,[[6,-150],[52,-151]],1.8);fente(c,[[8,-136],[53,-138]],1.8);galon(c,[[10,-122],[34,-116],[54,-125]],2,.4);
  plaque(c,'M-80 -166L-22 -166L-20 -142L-26 -116Q-50 -106 -76 -122L-84 -146Z',[-84,-166,64,58],.56);fente(c,[[-83,-150],[-52,-146],[-20,-150]],2);fente(c,[[-80,-135],[-52,-130],[-23,-134]],2);galon(c,[[-75,-121],[-50,-109],[-27,-117]],2.6);clous(c,[[-52,-158],[-72,-158],[-32,-158]]);
  plaque(c,'M-60 -194L40 -194L50 -160Q-10 -148 -72 -160Z',[-72,-194,122,44],.5);fente(c,[[-65,-178],[-10,-170],[45,-178]],2.2);galon(c,[[-71,-161],[-10,-150],[49,-161]],2.6);
  /* cuirasse : poitrail bombé, cannelures qui montent en gerbe, pansière en pointe */
  plaque(c,'M-60 -270Q-88 -240 -80 -211Q-68 -190 -50 -184L32 -184Q48 -196 53 -222Q57 -250 43 -270Q-8 -290 -60 -270Z',[-88,-290,145,106],.56,{w:9,n:5});
  for(const [x0,x1] of [[-62,-54],[-52,-46],[-41,-38],[6,-22],[20,-14],[33,-6]]){fente(c,[[x0,-262],[lerp(x0,x1,.4)-3,-238],[x1-1,-216]],2)}
  KP.ligne(c,[[-24,-280],[-36,-248],[-34,-224]],AC('acier',.02),3);KP.ligne(c,[[-26.5,-280],[-38.5,-248],[-36.5,-224]],AC('acier',1),1.7);
  plaque(c,'M-76 -211Q-52 -216 -36 -248Q-20 -216 51 -213Q46 -196 32 -184L-50 -184Q-68 -194 -76 -211Z',[-76,-248,127,64],.5,{w:6});galon(c,[[-77,-211],[-52,-217],[-36,-248],[-20,-217],[51,-214]],3);clous(c,[[-62,-203],[-46,-207],[-26,-207],[-6,-205],[16,-204],[38,-204]]);
  /* emblème passé de l'ordre */
  {const x=-6,y=-250;c.lineJoin='round';for(const [w,v] of [[3.4,.06],[1.9,.66]]){c.strokeStyle=AC('or',v);c.lineWidth=w;c.beginPath();c.moveTo(x-6,y+9);c.lineTo(x-7,y-5);c.lineTo(x,y-14);c.lineTo(x+7,y-5);c.lineTo(x+6,y+9);c.closePath();c.moveTo(x,y-4);c.lineTo(x,y+5);c.stroke()}}
  /* ceinture, gorgerin à trois lames */
  plaque(c,'M-55 -196L36 -196L38 -184L-57 -184Z',[-57,-196,95,12],.3,{r:'bois',n:2,w:2});KP.poly(c,[[-34,-199],[-14,-199],[-14,-181],[-34,-181]],AC('or',.16));KP.poly(c,[[-32,-197],[-16,-197],[-16,-183],[-32,-183]],AC('or',.56));KP.poly(c,[[-28,-193],[-20,-193],[-20,-187],[-28,-187]],AC('or',.12));
  plaque(c,'M-46 -270Q-10 -300 30 -278L27 -258Q-10 -276 -43 -254Z',[-46,-300,76,46],.52);fente(c,[[-45,-264],[-10,-284],[29,-269]],2);galon(c,[[-46,-271],[-26,-282],[-8,-287],[14,-284],[30,-278]],2.4);
  /* fentes de gel dans l'acier, givre qui remonte des jambes */
  for(const P of [[[-60,-240],[-50,-228],[-54,-218],[-44,-206]],[[24,-258],[18,-242],[26,-232],[16,-222]],[[-40,-78],[-34,-60],[-42,-44],[-36,-30]]]){LB.fx.brisure(c,P,1,2.4,'#0b1c3a',.4);LB.fx.brisure(c,P,1,1.3,'#c9f0f2',.4)}
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=DA.lg(c,0,-150,0,0,[[0,'rgba(134,207,224,0)'],[1,'rgba(134,207,224,.3)']]);c.fillRect(-SB.ox,-150,SB.w,150);c.fillStyle=DA.lg(c,-60,0,150,0,[[0,'rgba(7,13,30,0)'],[1,'rgba(7,13,30,.34)']]);c.fillRect(-60,-SB.oy,SB.w,SB.h);c.restore();
  KP.glacons(c,-78,46,-119,24,71,7);KP.glacons(c,-62,44,-159,12,73,9);KP.glacons(c,-88,-60,-74,16,75,5);
  /* le gel la soude au sol : cristaux montés sur les pieds, congère */
  for(const [x,a,l,w,v] of [[-112,-.6,34,8,-.1],[-92,-.35,52,9,-.04],[-72,-.12,66,9,.02],[64,.2,60,10,-.1],[84,.42,48,9,-.04],[108,.66,34,8,.02],[-18,-.08,44,8,-.12],[2,.1,54,8,-.06],[-124,-.9,22,6,.06],[124,.95,24,6,.08],[-56,.16,40,7,.08],[46,-.1,40,7,.06]])C(c,x,2,a,l,w,v);
  KP.neige(c,-150,140,5,20,81,-1);KP.neige(c,-112,-34,0,12,83,-1);KP.neige(c,26,104,1,11,85,-1);P1D.chaine(c,[-150,2],[-62,-170],14,1);KP.neige(c,-166,-134,5,10,87,-1);KP.neige(c,146,182,5,10,89,-1)},{k:2});
paulLayer=(C,mir)=>LB.cacheLayer(SB.w,SB.h,c=>{c.translate(SB.ox,SB.oy);if(mir){c.translate(-26,0);c.scale(-1,1)}c.translate(-70,-254);c.scale(.86,.86);c.translate(50,252);const o=mir?{far:1}:{},v=mir?.38:.6;
  plaque(c,'M-84 -218Q-56 -204 -22 -212L-24 -192Q-56 -182 -82 -198Z',[-84,-218,62,36],v-.06,o);galon(c,[[-82,-199],[-56,-185],[-25,-193]],2,mir?.36:.5);plaque(c,'M-88 -234Q-56 -218 -18 -226L-20 -207Q-56 -198 -86 -214Z',[-88,-234,70,36],v-.03,o);
  plaque(c,'M-88 -234Q-96 -272 -60 -288Q-26 -296 -12 -268Q-8 -246 -17 -224Q-54 -214 -88 -234Z',[-96,-296,88,82],v,{...o,w:7,n:5});for(const P of [[[-84,-246],[-72,-268],[-50,-280]],[[-70,-236],[-60,-262],[-42,-280]],[[-48,-230],[-42,-256],[-30,-278]]])fente(c,P,1.8);
  plaque(c,'M-34 -282Q-24 -310 -8 -302Q-4 -282 -16 -264Z',[-34,-310,30,46],v+.04,o);galon(c,[[-33,-282],[-23,-303],[-8,-302]],2,mir?.36:.56);galon(c,[[-88,-235],[-54,-220],[-17,-227]],3,mir?.38:.54);clous(c,[[-76,-233],[-54,-224],[-32,-226]],mir?.4:.62);
  const K=KP.cristal;K(c,-74,-276,-.7,40,7,-.06);K(c,-60,-284,-.34,52,8,.02);K(c,-46,-287,.02,34,6,.08);K(c,-84,-262,-1.1,26,6,.06);KP.neige(c,-90,-26,-274,12,mir?91:93,-1);KP.glacons(c,-84,-24,-198,20,mir?95:97,6)},{k:2});
function plCoude(C,o,v){return LB.cacheLayer(60,60,c=>{c.translate(30,30);plaque(c,'M-10 -13Q8 -24 27 -6Q30 0 27 6Q8 24 -10 13Z',[-10,-24,40,48],v-.04,o);const p=new Path2D();p.ellipse(0,0,14,13,0,0,TAU);plaque(c,p,[-14,-13,28,26],v+.06,o);galon(c,[[22,-9],[28,0],[22,9]],1.8,o.far?.38:.54);clous(c,[[0,0]],o.far?.4:.66)},{k:2})}
limbLayers=(C,warm)=>{const far=!warm,o=far?{far:1}:{},v=far?.36:.56,mk=(w,h,f)=>LB.cacheLayer(w,h,c=>{c.translate(14,h/2);f(c)},{k:2});return{
  upper:mk(UA+28,40,c=>{plaque(c,`M-8 -15Q${UA/2} -18 ${UA+4} -13V13Q${UA/2} 18 -8 15Z`,[-8,-18,UA+12,36],v,{...o,an:0});for(const x of [.28,.52,.76])fente(c,[[UA*x,-16],[UA*x+3,0],[UA*x,16]],1.8)}),
  fore:mk(FA+30,40,c=>{plaque(c,`M-6 -13Q${FA/2} -15 ${FA-6} -11L${FA+8} -17V17L${FA-6} 11Q${FA/2} 15 -6 13Z`,[-6,-17,FA+14,34],v+.02,{...o,an:0});KP.ligne(c,[[2,-5],[FA-8,-4]],AC('acier',far?.6:.95,.8),1.5);galon(c,[[FA+6,-15.5],[FA+8,0],[FA+6,15.5]],2.4,far?.38:.56);fente(c,[[FA-6,-11],[FA-6,11]],1.6)}),
  fist:mk(44,40,c=>{plaque(c,'M-14 -14L8 -16L17 -9L17 9L-10 15L-17 2Z',[-17,-16,34,31],v+.04,o);for(const [x,h] of [[-6,12],[1,13],[8,12]]){fente(c,[[x,-h],[x+1.5,h-3]],1.6)}plaque(c,'M-13 -17L5 -20L9 -12L-10 -9Z',[-13,-20,22,11],v+.14,{...o,n:2,w:2})}),
  cou:plCoude(C,o,v)}};
couter=(c,Ep,S,Hd,C)=>{const a1=Math.atan2(S[1]-Ep[1],S[0]-Ep[0]),a2=Math.atan2(Hd[1]-Ep[1],Hd[0]-Ep[0]);let b=(a1+a2)/2;if(Math.abs(a1-a2)>Math.PI)b+=Math.PI;const L=C===ARMF?SENT.far:SENT.near;c.save();c.translate(Ep[0],Ep[1]);c.rotate(b+Math.PI);c.drawImage(L.cou,-30,-30,60,60);c.restore()};
/* heaume : barbute à crête, ouverture en T bordée d'or, vide ; la neige tient sur le dôme, les glaçons pendent des joues */
helmArt=(c,broken)=>{plaque(c,'M6 -8Q28 -10 40 4L37 15Q20 9 4 12Z',[4,-10,36,25],.4,{far:1});fente(c,[[7,2],[38,8]],1.4);
  c.save();c.beginPath();c.rect(-60,-96,122,102);c.clip();plaque(c,HELM,[-40,-78,76,87],.6,{w:7,n:5});c.restore();c.save();c.clip(HELM);
  KP.poly(c,[[-30,-60],[-37,-47],[-31,-42],[-40,-22],[-30,5],[-22,2],[-28,-22],[-22,-44],[-8,-72],[-22,-72]],AC('acier',.8,.75));KP.poly(c,[[8,-64],[36,-40],[36,6],[16,2],[22,-26]],AC('acier',.12,.5));
  fente(c,[[-8,-46],[14,-44],[29,-34]],2);fente(c,[[-2,-20],[12,-16],[28,-18]],1.8);for(let i=0;i<4;i++){c.fillStyle=AC('acier',.02);c.beginPath();c.ellipse(4+i*6,-29+i*.8,1.7,3.4,.1,0,TAU);c.fill()}c.restore();
  /* crête */
  c.save();c.beginPath();c.moveTo(-30,-62);c.quadraticCurveTo(-8,-86,16,-74);c.quadraticCurveTo(34,-60,36,-32);c.lineTo(30,-33);c.quadraticCurveTo(27,-56,12,-66);c.quadraticCurveTo(-6,-74,-26,-57);c.closePath();c.fillStyle=AC('acier',.3);c.fill();c.restore();galon(c,[[-29,-60],[-8,-77],[14,-70],[29,-52],[33,-33]],2.4,.56);
  c.save();c.lineJoin='round';for(const [w,v] of [[7.4,.06],[4.8,.44],[1.6,.86]]){c.lineWidth=w;c.strokeStyle=AC('or',v);c.stroke(TOP)}c.restore();c.save();c.clip(HELM);fillP(c,TOP,'#01030a');c.save();c.clip(TOP);KP.poly(c,[[-40,-48],[-10,-48],[-10,-44],[-30,-43]],'rgba(28,72,120,.6)');c.restore();c.restore();clous(c,[[2,-51],[20,-12],[14,-3]]);
  KP.neige(c,-26,27,-66,9,101,-1);for(const [x,y,l] of [[-37,-14,15],[-32,2,20],[-25,4,13],[-39,-22,10]]){KP.poly(c,[[x-2.6,y],[x+2.6,y],[x,y+l]],AC('glace',.5));KP.poly(c,[[x-2.6,y],[x-.2,y],[x,y+l]],AC('glace',.95))}
  if(broken){const hp=PP(HOLE);c.save();c.globalCompositeOperation='destination-out';fillP(c,hp,'#000');c.restore();c.save();c.clip(HELM);c.clip(hp);const far=BRK.map(([x,y])=>[x+4,y-8]).reverse();fillP(c,PP(BRK.concat(far)),AC('acier',.1));KP.brise(c,far,AC('acier',.7),1.5);c.restore();c.save();c.clip(HELM);KP.brise(c,BRK,AC('acier',.02),5);c.translate(0,2);KP.brise(c,BRK,'#e8fbf6',1.8);c.restore()}};
helmLayers=()=>{const mk=f=>LB.cacheLayer(HM.w,HM.h,c=>{c.translate(HM.ox,HM.oy);f(c)},{k:2});return{whole:mk(c=>helmArt(c,false)),broken:mk(c=>helmArt(c,true)),chunk:LB.cacheLayer(70,50,c=>{c.translate(39,85);const hp=PP(HOLE);c.save();c.clip(hp);plaque(c,HELM,[-40,-78,76,87],.6,{w:7,n:5});galon(c,[[-29,-60],[-8,-77],[14,-70],[29,-52]],2.4,.56);KP.neige(c,-26,27,-66,9,101,-1);c.restore();c.save();c.clip(HELM);KP.brise(c,BRK,'#e8fbf6',1.8);c.restore()},{k:2})}};
/* grande épée : gouttière, tranchant de gel, garde tombante, pommeau en lanterne */
swordLayer=()=>LB.cacheLayer(SW.w,SW.h,c=>{c.translate(SW.ox,SW.oy);const {poly,brise,ligne}=KP,A=v=>AC('acier',v);
  poly(c,[[10,-12],[196,-9],[SW_L,0],[196,9],[10,12]],A(.3));poly(c,[[10,-12],[196,-9],[SW_L,0],[10,0]],A(.78));poly(c,[[10,-4],[176,-3],[186,0],[10,0]],A(.36));poly(c,[[10,0],[186,0],[176,3],[10,4]],A(.58));poly(c,[[196,-9],[SW_L,0],[186,0]],A(.96));poly(c,[[196,9],[SW_L,0],[186,0]],A(.44));KP.B(c,PP([[10,-12],[196,-9],[SW_L,0],[196,9],[10,12]]),[10,-12,230,24],34,A(1).replace(',1)',',.3)'),81,0,26,1.4);
  brise(c,[[12,-11.6],[196,-8.8],[SW_L,0]],'#fbfff6',1.5);
  /* croûte de gel sur le tranchant */
  for(const [x,l,h,v] of [[40,34,7,.9],[86,26,5,.8],[122,40,8,.94],[166,24,5,.86]]){poly(c,[[x,-11],[x+l*.3,-11-h],[x+l*.55,-9.6-h*.5],[x+l,-9.5],[x+l*.5,-6]],AC('glace',v));poly(c,[[x+l*.3,-11-h],[x+l*.55,-9.6-h*.5],[x+l*.5,-6]],AC('glace',v-.34))}for(const [x,l] of [[58,13],[104,18],[148,11],[182,15]])poly(c,[[x-4,10],[x+4,10],[x+1,10+l]],AC('glace',.72));
  poly(c,[[-50,-5.4],[6,-5.4],[6,5.4],[-50,5.4]],AC('bois',.12));for(let x=-48;x<4;x+=6){brise(c,[[x,-5],[x+4,5]],AC('bois',.5),2);brise(c,[[x,-5],[x+1.6,-1]],AC('bois',.86),1.2)}
  plaque(c,'M2 -36Q14 -30 13 -9L13 9Q14 30 2 36L16 37Q25 24 24 9L24 -9Q25 -24 16 -37Z',[2,-37,23,74],.56,{w:3});galon(c,[[17,-34],[22,-20],[22,20],[17,34]],2.2);
  plaque(c,'M-70 0L-60 -11L-48 -5V5L-60 11Z',[-70,-11,22,22],.6,{w:2.4,r:'or'});poly(c,[[-63,-4],[-55,-4],[-55,4],[-63,4]],AC('glace',.7))},{k:2});
/* lambeau de cape bleue : plis lourds, ourlet déchiré, pris par le givre */
capeScrap=(c,TT)=>{const s=k=>Math.sin(TT*.8+k)*3,n=11,X0_=-92,X1=88,L=[-150,-176,-158,-122,-108,-128,-98,-118,-94,-126,-142,-186];c.save();c.translate(SX,GY);for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,a=lerp(-64,50,u),b=lerp(-64,50,v),A=lerp(X0_,X1,u)+s(i*.5),Bq=lerp(X0_,X1,v)+s(i*.5+.5),ya=L[i],yb=L[i+1],lum=[.62,.34,.5,.2,.32,.14,.26,.4,.2,.5,.3][i];c.fillStyle=AC('cape',lum);c.beginPath();c.moveTo(a,-268);c.lineTo(b,-268);c.quadraticCurveTo(lerp(b,Bq,.85),-222,Bq,yb);c.lineTo((A+Bq)/2,Math.max(ya,yb)+9);c.lineTo(A,ya);c.quadraticCurveTo(lerp(a,A,.85),-222,a,-268);c.fill();c.strokeStyle=AC('cape',lum+.3,.8);c.lineWidth=1.3;c.beginPath();c.moveTo(lerp(a,A,.4),-250);c.quadraticCurveTo(lerp(a,A,.9),-218,A,ya);c.stroke();
    KP.poly(c,[[A-2.4,ya-2],[A+2.6,ya-1],[A+.4,ya+8+(i%3)*4]],AC('glace',.8))}c.restore()};
/* le souffle froid coule du heaume vide */
sentFrost=(c,st,part)=>{if(part===0||LB.lowMem)return;const hx=NECK[0]-24,hy=NECK[1]-30,t=TTG,sp=st.split>0?1.6:1;for(let k=0;k<4;k++){const u=(t*.28*sp+k/4)%1,g=c.globalAlpha;c.globalAlpha=g*.5*Math.sin(u*Math.PI);LB.fx.virgule(c,hx-8-u*26,hy+12+u*u*76,8+u*16,6+u*10,2+k,4.9+k,4,k%2?'#dff6f4':'#86cfe0');c.globalAlpha=g}};
let TTG=0;
sentShadow=c=>{fillP(c,P2('M560 418L700 420Q820 436 900 474L720 482Q640 452 560 418Z'),'rgba(4,14,40,.42)')};
initSent=()=>{SENT.body=bodyLayer();SENT.paul=paulLayer(ARMC);SENT.fpaul=paulLayer(ARMF,1);SENT.helm=helmLayers();SENT.sword=swordLayer();SENT.near=limbLayers(ARMC,2);SENT.far=limbLayers(ARMF,0);initRose()};
