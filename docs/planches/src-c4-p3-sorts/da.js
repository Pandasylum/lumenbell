/* ===== Planche C4 · P3 · la lumière raconte la scène (niveau de la planche c1-p1-da-plus, palette du C4) =====
   La lune passe derrière le Grand Blanc et le détache. Elle éclaire vraiment l'île, dalle par dalle, et y couche les ombres.
   Avalée, sa lumière part avec elle : l'île ne tient plus que par la lanterne, puis par ce qui filtre entre les côtes.
   Les fonctions qui portent le nom d'une pièce de decor.js la remplacent (même place, même repère). */
const LM={x:704,y:152,s:1.18};                          /* lune : centre, échelle (rayon 151) */
const ICY=a=>'rgba(226,244,252,'+a+')',NUIT=a=>'rgba(5,13,34,'+a+')',LAN=a=>'rgba(255,190,104,'+a+')';
/* mêmes joints que floor() : cb(quad, centre x, centre y) */
function dalles4(cb,sub){const S=[1,1.12,1.27,1.46,1.7,2.0,2.36],n=sub||1;for(let i=0;i<S.length-1;i++){const ya=sy(S[i]),yb=sy(S[i+1]),off=(i%2)*40;
  for(let u=-1500+off;u<2460;u+=80)for(let k=0;k<n;k++){const a=u+80*k/n,b=u+80*(k+1)/n,p=[[fx(a,ya)+(k?0:1),ya+1],[fx(b,ya)-(k<n-1?0:1),ya+1],[fx(b,yb)-(k<n-1?0:1),yb-.6],[fx(a,yb)+(k?0:1),yb-.6]];if(p[2][0]<-4||p[3][0]>W+4)continue;cb(p,(p[0][0]+p[2][0])/2,(ya+yb)/2,i)}}}
/* nuage à la gouache : une masse mate, un bord clair du côté de la lune, un ventre sombre */
function nuee(c,x,y,w,h,seed,col,lit,sh,L){const r=rn(seed),n=Math.round(4+w/60),S=new Path2D();for(let i=0;i<n;i++){const u=(i+.5)/n,e=Math.pow(Math.sin(u*Math.PI),.8),q=h*(.16+.4*e*(.55+r()*.7)),a=x+(u-.5)*w,b=y-q*.35;S.moveTo(a+q*2,b);S.ellipse(a,b,q*(1.5+r()*.7),q,0,0,TAU)}
  const l=Math.hypot(L[0]-x,L[1]-y)||1,ux=(L[0]-x)/l*.4,uy=(L[1]-y)/l*.8||-.6,k=h*.1;c.save();c.clip(S);c.fillStyle=lit;c.fillRect(x-w,y-h*2,w*2,h*4);
  c.save();c.translate(-ux*k,-uy*k);c.fillStyle=col;c.fill(S);c.restore();c.save();c.translate(-ux*k*3.4,-uy*k*3.8);c.fillStyle=sh;c.fill(S);c.restore();D.brush(c,null,[x-w*.5,y-h*.6,w,h],Math.round(w/13),sh,seed+5,.02,w*.12,h*.06);c.restore()}
function banc4(c,x,y,w,h,seed,col,lit,sh,L){const e=D.mk(w*3,h*4.8),q=e.getContext('2d');q.scale(2,2);nuee(q,w*.75,h*1.8,w,h,seed,col,lit,sh,[L[0]-x+w*.75,L[1]-y+h*1.8]);q.globalCompositeOperation='destination-out';q.fillStyle=D.lg(q,0,h*1.35,0,h*1.95,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,h*1.35,w*1.5,h*1.2);c.drawImage(e,x-w*.75,y-h*1.8,w*1.5,h*2.4)}

/* ---------- le ciel du vide ---------- */
function paintVoid(c){const L=[704,152];
  c.fillStyle=D.lg(c,0,0,0,352,[[0,'#071230'],[.32,'#0f2a52'],[.6,'#1f5078'],[.82,'#4a8aa6'],[1,'#8cc0cd']]);c.fillRect(0,0,W,H);
  D.brush(c,null,[-60,0,W+120,130],34,'rgba(70,130,200,.07)',41,-.08,280,17);D.brush(c,null,[-60,120,W+120,130],36,'rgba(120,196,220,.08)',43,-.06,250,14);D.brush(c,null,[-60,230,W+120,110],34,'rgba(214,242,246,.12)',47,-.03,230,9);D.brush(c,null,[-60,0,W+120,240],30,'rgba(4,12,36,.16)',48,-.1,260,18);
  const r=rn(5);for(let i=0;i<190;i++){const x=r()*W,y=r()*r()*250;c.fillStyle='rgba(226,242,255,'+(.2+r()*.65)+')';const s=r()<.9?1:2;c.fillRect(x,y,s,s)}
  D.glow(c,L[0],L[1],270,'150,206,230',.34);
  banc4(c,210,214,400,60,11,'#2d6288','#9fd0dd','rgba(18,50,86,.55)',L);banc4(c,930,236,330,64,23,'#34698c','#b4dde6','rgba(18,50,86,.55)',L);banc4(c,430,92,210,22,37,'#1b4470','#5f9cba','rgba(12,34,70,.5)',L);banc4(c,60,120,180,18,31,'#16396a','#4a86aa','rgba(10,30,64,.5)',L);
  /* crêtes de feuillets gelés, au loin : la même ligne décalée laisse un versant clair côté lune */
  const crete=(base,amp,seed,lit,mid,sh,k)=>{const q=rn(seed),P=[[-20,H]];let x=-20;while(x<W+40){P.push([x,base-amp*(.5+.5*Math.sin(x*.011+seed))*(P.length%2?.7+q()*.6:.15+q()*.5)]);x+=34+q()*70}P.push([W+40,H]);const p=PP(P);fill(c,p,lit);c.save();c.clip(p);for(const [d,e,col] of [[.55,.22,mid],[1.5,.8,sh]]){c.save();c.beginPath();c.rect(-60,0,L[0]+60,H);c.clip();c.translate(-amp*d,amp*e);fill(c,p,col);c.restore();c.save();c.beginPath();c.rect(L[0],0,W,H);c.clip();c.translate(amp*d,amp*e);fill(c,p,col);c.restore()}
    D.brush(c,null,[0,base-amp,W,amp*2.4],60,'rgba(230,248,252,'+.12*k+')',seed*3,.6,amp,2.6);D.brush(c,null,[0,base-amp*.4,W,amp*3],50,'rgba(8,28,60,'+.16*k+')',seed*5,.5,amp*1.2,4);c.restore();rim(c,P.slice(1,-1),ICY(.6*k),1.4)};
  crete(312,26,7,'#9ccad6','#74aec2','rgba(84,146,172,.6)',.55);c.fillStyle=D.lg(c,0,280,0,336,[[0,'rgba(150,208,220,0)'],[1,'rgba(150,208,220,.8)']]);c.fillRect(0,280,W,70);
  crete(334,16,19,'#86bacb','#5b98b2','rgba(58,120,150,.6)',.5);c.fillStyle=D.lg(c,0,312,0,356,[[0,'rgba(120,184,204,0)'],[1,'rgba(120,184,204,.75)']]);c.fillRect(0,312,W,60)}
/* la lune : disque mat, mers peintes, bord clair ; pièce à part (elle se fend, tombe, est avalée). Dessinée autour de (800,128), rayon 128 */
function paintMoon(c){const mx=800,my=128,R=128,mn=new Path2D();mn.arc(mx,my,R,0,TAU);
  fill(c,mn,D.lg(c,0,my-R,0,my+R,[[0,'#f3fafa'],[.55,'#d3e8ee'],[1,'#94bfcf']]));c.save();c.clip(mn);
  [[-.4,-.3,.34,.24,.3],[-.1,-.52,.2,.12,0],[.3,-.2,.26,.2,.5],[-.52,.22,.2,.26,.1],[.05,.28,.3,.17,-.2],[.5,.34,.18,.22,.4],[-.18,.62,.24,.1,0],[.62,-.12,.1,.16,0]].forEach(([x,y,a,b,q],i)=>{c.fillStyle=i%2?'rgba(118,168,190,.42)':'rgba(104,154,182,.5)';c.beginPath();c.ellipse(mx+x*R,my+y*R,a*R,b*R,q,0,TAU);c.fill();c.strokeStyle='rgba(246,253,255,.4)';c.lineWidth=1.6;c.beginPath();c.ellipse(mx+x*R,my+y*R,a*R,b*R,q,.3,2.4);c.stroke()});
  D.brush(c,null,[mx-R,my-R,2*R,2*R],110,'rgba(255,255,255,.16)',9,-.35,50,8);D.brush(c,null,[mx-R,my,2*R,R],70,'rgba(70,124,160,.16)',19,-.35,56,9);
  for(const [x,y,q] of [[-60,-70,7],[22,-88,5],[74,14,8],[-20,30,6],[-88,-8,5],[40,82,6],[0,-20,4]]){c.fillStyle='rgba(80,132,162,.5)';c.beginPath();c.ellipse(mx+x,my+y,q,q*.8,0,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=1.1;c.beginPath();c.ellipse(mx+x,my+y,q,q*.8,0,.4,2.6);c.stroke()}
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;c.beginPath();c.arc(mx,my,R-1.5,3.3,6);c.stroke();c.restore()}

const VOID=layer(paintVoid);
/* ---------- la mer de feuillets : quatre tons, du plus loin (pâle, dans la brume) au plus près (indigo, crête éclairée) ---------- */
const TON=[['#74adc2','#b9dbe2',['#7fb5c8','#8abfce','#6fa9bf','#98c9d5'],.5],['#3f7c9d','#93c6d4',['#4785a5','#528fad','#3a7596','#6aa3bb'],.55],['#1f4d76','#7db6ca',['#265780','#2f6690','#1d4872','#4f88a8'],.62],['#0e2446','#5d9ab6',['#17355d','#1f4470','#132c52','#3d7698'],.6]];
const SEA4=TON.map((K,j)=>[0,1].map(k=>layer(c=>{const r=rn(70+k+j*9),top=Array.from({length:40},(_,i)=>[i*640/39,26+Math.sin(i*.9+k)*6+Math.sin(i*.37)*7-r()*4]);top[39][1]=top[0][1];const P=PP([[0,90],...top,[640,90]]);fill(c,P,K[0]);c.save();c.clip(P);
  for(let i=0;i<110;i++){const x=r()*640,y=16+r()*r()*74;leaf(c,x,y,(r()-.5)*1.8,.7+r()*.5,K[2][(r()*4)|0],r()<.4)}
  D.brush(c,null,[0,14,640,30],46,'rgba(236,250,253,.16)',j*7+k+3,.1,34,3);c.fillStyle=D.lg(c,0,24,0,90,[[0,'rgba(6,20,48,0)'],[1,'rgba(6,20,48,'+(.25+.2*j)+')']]);c.fillRect(0,0,640,90);c.restore();rim(c,top,'rgba(232,248,252,'+K[3]+')',1.5)},640,90)));
function sea(c,t,list,front){if(!front){c.fillStyle='#0b2347';c.fillRect(-60,470,W+120,H-400)}list.forEach(([y,s,v,a,k],i)=>{const w=640*s,off=((t*v)%w+w)%w,j=front?3:Math.min(3,[0,0,1,2,2][i]);for(let x=-off-60;x<W+60;x+=w-1)put(c,SEA4[j][k],x,y-26*s+Math.sin(t*.7+i*1.4)*1.6,w,90*s)});if(!front)sillage(c,t)}
/* chemin de lune : des feuillets qui basculent et accrochent la lumière, sous l'astre seulement */
function sillage(c,t){const L=W_.moon*(1-cl(W_.dark*1.15))*(W_.ml==null?1:W_.ml)*(1-ez((W_.my-190)/90));if(L<.05)return;const r=rn(87);c.save();c.fillStyle='#f4fcff';for(let i=0;i<90;i++){const v=r(),y=334+v*v*150,sp=34+v*150,x=W_.mx+(r()+r()-1)*sp,ph=r()*TAU,f=.6+r()*1.3,k=Math.sin(t*f+ph);if(k<.05)continue;c.globalAlpha=L*k*(.8-.35*v);const w=(3+v*9)*(.5+.5*k);c.save();c.translate(x+Math.sin(t*.4+ph)*3,y);c.transform(1,-.08,.5,1,0,0);c.fillRect(-w/2,-1,w,1.4+v*2.2);c.restore()}c.restore()}

/* ---------- lumières posées au sol, dalle par dalle ---------- */
const nappe4=(cx,cy,rx,ry,cols,clip)=>layer(c=>{c.save();if(clip)c.clip(isleShape());dalles4((q,x,y)=>{const d=Math.hypot((x-cx)/rx,(y-cy)/ry);if(d<1)quad(c,q,cols[d<.34?0:d<.58?1:d<.8?2:3])},3);c.restore()});
const LANC=['rgba(255,196,110,.5)','rgba(255,176,92,.34)','rgba(240,150,84,.2)','rgba(220,132,84,.09)'],SOL={
  lanV:nappe4(300,414,176,44,LANC,true),lanA:nappe4(300,414,190,48,LANC,false),
  /* la lune : forte sous elle, éteinte aux bords ; créneaux de piliers cassés qui portent leur ombre vers nous */
  moon:layer(c=>{const r=rn(83);c.save();c.clip(isleShape());dalles4((q,x,y)=>{const k=Math.max(0,1-Math.abs(x-LM.x+40)/(430+(y-374)*2)),v=r();quad(c,q,k>.62?'rgba(206,238,248,'+(.34+.12*v)+')':k>.34?'rgba(160,212,232,'+(.24+.1*v)+')':k>.08?'rgba(110,176,210,'+(.13+.07*v)+')':'rgba(8,24,56,'+(.06+.1*v)+')');if(k>.06){c.strokeStyle='rgba(246,253,255,'+(.2+.45*k)+')';c.lineWidth=1.1;c.beginPath();c.moveTo(q[0][0],q[0][1]);c.lineTo(q[1][0],q[1][1]);c.stroke()}});
    D.brush(c,null,[300,378,430,80],110,'rgba(240,251,255,.12)',67,.02,34,3);D.brush(c,null,[0,374,740,90],120,'rgba(8,24,56,.14)',61,.02,40,4);
    for(const [x,h] of [[110,34],[262,52],[414,26]]){const dx=(x-LM.x)/230;quad(c,[[x-15,378],[x+15,378],[x+15+dx*h*1.5,378+h*1.15],[x-13+dx*h*1.5,378+h*1.15]],NUIT(.42))}
    rim(c,ISLE.slice(0,20).map(q=>[q[0],q[1]+1]),ICY(.85),2.4);c.restore();c.fillStyle=ICY(.5);c.fillRect(300,456,430,1.8);c.fillStyle=ICY(.22);c.fillRect(0,456,300,1.6)})};
const inIsle=(c,fn)=>{c.save();c.clip(isleShape());c.beginPath();c.rect(-20,372,W,90);c.clip();fn();c.restore()};
/* ombre portée : la silhouette couchée sur les dalles, à l'opposé de la source */
const OMBV=[[-24,0],[-52,14],[-42,50],[-22,84],[-15,112],[2,130],[18,120],[22,92],[24,60],[26,0]];
function ombre4(c,x,L,pts,a,dy){if(a<=.01)return;const dx=x-L[0],d=Math.max(90,HY-L[1]),l=Math.hypot(dx,d),ux=dx/l,uy=d/l,h0=-(dy||0);c.fillStyle=NUIT(a);c.beginPath();pts.forEach(([px,h],i)=>{const X=x+px+ux*(h+h0)*.95,Y=HY+3+uy*(h+h0)*.4;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();c.fill()}
const VIE=t=>.95+.05*Math.sin(t*5.1)*Math.sin(t*3.3+1);
/* l'île et ses lumières (remplace put(ISLEL) + chains) */
function isle4(c,T){put(c,ISLEL);const S=W_.S;W_.S=null;const m=W_.moon*(W_.ml==null?1:W_.ml)*(1-cl(W_.dark*1.1))*lp(1,.35,ez((W_.my-190)/90)),A=W_.adv;
  if(m>.02){c.save();c.globalAlpha*=m;c.drawImage(SOL.moon,0,0,W,H);c.restore()}
  if(A>0&&S&&!S.hide){/* ce qui filtre entre les côtes balaie les dalles, sous le ventre */const g=sPt(S,T,.52,.6),bx=lp(g[0],480,.25);inIsle(c,()=>dalles4((q,x,y)=>{const d=Math.hypot((x-bx)/250,(y-398)/62);if(d<1){const k=(1-d)*A*(S.clipY!=null?.3:1);quad(c,q,'rgba(196,232,246,'+(.34*k*(.85+.15*Math.sin(x*.09+T*1.3))).toFixed(3)+')')}},2))}
  c.save();c.globalAlpha*=VIE(T)*(W_.lan==null?1:W_.lan);c.drawImage(SOL.lanV,0,0,W,H);c.restore();
  inIsle(c,()=>{const vx=W_.vx||0,vy=W_.vy||0,src=A>0&&S?[S.X,S.Y]:[W_.mx,W_.my],k=A>0?(S&&S.clipY==null?.42:0):.46*m;ombre4(c,VX+vx,src,OMBV,k,vy);
    if(S&&!S.hide&&S.clipY==null&&A<=0){const x=S.X-60,s=.86;c.fillStyle=NUIT(.34*m);c.beginPath();c.ellipse(x+Math.min(0,(x-LM.x)*.3),424+(S.Y-200)*.04,190*s,12,0,0,TAU);c.fill();c.beginPath();c.ellipse(x-30+Math.min(0,(x-LM.x)*.3),428,60*s,8,-.5,0,TAU);c.fill()}});
  chains(c,T)}

/* ---------- les archives : la fenêtre éclaire la page et les dalles, la lanterne réchauffe les livres ---------- */
const LUMA=layer(c=>{const r=rn(84);
  /* clarté de la fenêtre : carreaux couchés sur les dalles, meneau compris */
  const pj=(x,s)=>[fx(lp(480,x,1+(s-1)*.5),sy(s)),sy(s)];for(let i=0;i<2;i++)for(let j=0;j<4;j++){const x0=428+i*56,x1=x0+48,s0=1.03+j*.17,s1=s0+.145,k=1-j*.17;quad(c,[pj(x0,s0),pj(x1,s0),pj(x1,s1),pj(x0,s1)],'rgba(176,222,240,'+(.3*k)+')');quad(c,[pj(x0+7,s0+.02),pj(x1-7,s0+.02),pj(x1-7,s1-.02),pj(x0+7,s1-.02)],'rgba(226,245,252,'+(.16*k)+')')}
  D.brush(c,null,[380,376,200,96],60,'rgba(236,250,255,.12)',91,.02,30,2.6);
  /* le mur autour de la baie prend le bleu clair, touche par touche */
  for(const [x,y,w,h,n,a] of [[384,70,60,240,44,.13],[516,70,60,240,44,.13],[270,60,130,300,40,.06],[566,60,130,300,40,.06]])D.brush(c,null,[x,y,w,h],n,'rgba(150,208,236,'+a+')',x+n,1.5,26,3);
  /* les livres et le meuble proches de la lanterne prennent l'ambre */
  const wp=PP([[96,214],[404,214],[404,404],[96,404]]);for(const [x,y,w,h,n,a] of [[276,246,84,150,60,.13],[262,230,130,170,60,.08]])D.brush(c,wp,[x,y,w,h],n,LAN(a),x+y,.1,20,6);
  D.glow(c,310,290,210,'255,164,84',.42);c.fillStyle=LAN(.75);for(const [x,y,w] of [[262,254,10],[286,300,12],[326,312,14],[344,326,10],[300,340,16],[320,354,12]])c.fillRect(x,y,w,1.4);
});
function lumRoom(c,T){c.drawImage(LUMA,0,0,W,H);c.save();c.globalAlpha*=VIE(T)*(W_.lan==null?1:W_.lan);c.drawImage(SOL.lanA,0,0,W,H);c.restore();
  const vx=W_.vx||0;c.save();c.beginPath();c.rect(0,378,W,90);c.clip();ombre4(c,VX+vx,[480,190],OMBV,.42,W_.vy||0);c.fillStyle=NUIT(.4);c.beginPath();c.moveTo(610,GY+2);c.lineTo(824,GY+2);c.lineTo(W+20,GY+40);c.lineTo(760,GY+46);c.closePath();c.fill();c.restore()}

/* ---------- la matière du Grand Blanc : touches de pinceau, dos baigné de lune, museau réchauffé par la lanterne ---------- */
function lumShark(c,body,top,o,A){const lan=o.lan||0,ml=o.ml==null?1:o.ml;
  D.brush(c,null,[SL*.24,-60,SL*.66,70],34,'rgba(120,190,222,.2)',611,.05,30,4);D.brush(c,null,[SL*.05,4,SL*.6,60],34,'rgba(232,247,252,.2)',612,-.08,24,3.2);D.brush(c,null,[SL*.2,-20,SL*.7,60],34,'rgba(6,20,52,.22)',613,.2,30,4.4);
  if(ml>0){const q=top.filter(p=>p[0]===p[0]&&p[1]===p[1]).map(p=>[p[0],p[1]+6]);c.lineCap='round';c.lineJoin='round';c.strokeStyle='rgba(150,210,236,'+.42*ml+')';c.lineWidth=11;c.beginPath();q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.strokeStyle='rgba(236,250,255,'+.4*ml+')';c.lineWidth=3.6;c.beginPath();q.forEach((p,i)=>i?c.lineTo(p[0],p[1]-3):c.moveTo(p[0],p[1]-3));c.stroke()}
  if(A>0){D.brush(c,null,[SL*.3,10,SL*.5,56],60,'rgba(216,242,251,'+.3*A+')',614,.1,22,3.4);D.brush(c,null,[SL*.34,-46,SL*.42,34],34,'rgba(196,230,246,'+.2*A+')',615,.1,20,3)}
  if(lan>.01){c.fillStyle=D.lg(c,-14,64,SL*.2,-4,[[0,'rgba(255,150,64,'+.62*lan+')'],[.5,'rgba(255,150,70,'+.24*lan+')'],[1,'rgba(255,150,70,0)']]);c.fillRect(-20,-70,SL*.6,150);D.brush(c,null,[0,-6,SL*.24,60],16,LAN(.3*lan),616,-.2,18,2.6)}}
const VGN=layer(c=>{const g=c.createRadialGradient(480,262,230,480,270,640);g.addColorStop(0,'rgba(4,12,34,0)');g.addColorStop(1,'rgba(4,12,34,1)');c.fillStyle=g;c.fillRect(0,0,W,H)});
function vign4(c,a){c.save();c.globalAlpha*=Math.min(1,a*.95);c.drawImage(VGN,0,0,W,H);c.restore()}
