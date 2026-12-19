/* ===== Planche : éléments des tours II (eau), III (ronce), IV (givre), sur le hub fusionné. Même grammaire que le feu de la tour I :
   un plan derrière la silhouette, un dans la baie derrière la cloche, un devant sur la galerie et l'égout ; la pierre prend la teinte ;
   lueurs aux tailles du hub ; l'élément enfle si rien n'est touché, répond au doigt, retombe en 1,6 s à la victoire. Réglages : EL_T. ===== */
const EL_T={
  eau:{c:['#0f4852','#1f8f8f','#4fe0cc','#d6fff6'],rgb:'79,224,204',fall:[[-21,-90,-5,2.6,62],[21,-90,7,3,84]],front:{w:[6,10],dash:7,v:46},drops:9,foam:6},
  ronce:{c:['#121a0e','#33471f','#6f8a35','#cfe07a'],rgb:'185,207,90',turns:.082,w:[6,2.2],thorn:4.2,every:4,leaves:7,reach:[-150,-176]},
  givre:{c:['#2f5f8c','#7fbde6','#c9ecff','#ffffff'],rgb:'159,210,240',
    back:[[-14,-122,-2.0,42,8,0],[15,-122,-1.15,46,8.5,0],[-19,-108,-2.65,26,6,.3],[20,-106,-.5,28,6,.2],[-5,-142,-1.78,30,5.5,.65],[8,-144,-1.38,32,5.5,.8]],
    front:[[-19,-92,-1.95,11,3.4,.15],[19,-92,-1.2,13,3.6,.05],[19,-128,-1.1,10,3,.5],[-19,-128,-2.05,9,3,.6]],
    ice:[[-20,-86,17,3.4,0],[-12,-86,9,2.4,.25],[-4,-86,12,2.6,.4],[5,-86,8,2.2,.3],[13,-86,14,3,.1],[20,-86,20,3.6,0],[-18,-125,12,2.8,.2],[-9,-125,7,2,.55],[10,-125,9,2.2,.45],[18,-125,14,3,.1]],
    snow:12,glint:5,breath:{n:4,life:6,fall:96,r:[3,7]}}
};
VFX_T.el[2]='eau';VFX_T.el[3]='ronce';VFX_T.el[4]='givre';
HUB_CH.push({n:4,title:'Frostbound',path:'ch4/index.html',bell:{rate:.667,vol:.6,lp:1200}});   // planche seule : la tour IV ouverte
const vfxMem={end:{},lit:[]};
const elHw=(y,h)=>y>-7?26:y>-80?21+(y+7)/73*6:y>-93?22:y>-122?15:y>-128?20:20*Math.pow(Math.max(0,1-(-128-y)/(50+h)),1.5);
function elBell(c,n,col,frozen,bump){const SW=HUB_T.swing,sw=frozen?Math.sin(T*42)*.035*bump:(ringAt[n]!=null&&T>=ringAt[n]?Math.sin((T-ringAt[n])*SW.speed)*SW.amp*Math.max(0,1-(T-ringAt[n])/SW.dur):0);
  c.save();c.translate(0,-118);c.rotate(sw);c.fillStyle=col;c.fill(P.bell);c.restore()}
const elBump=n=>{const re=vfx.react[n]==null?null:T-vfx.react[n];return re==null||re<0?0:Math.max(0,1-re/VFX_T.react.dur)};
function elGlow(t,rgb,f,a0){const F=VFX_T.fire,sel=card===t.n,k=vcl(f/F.base),b=elBump(t.n);glow(cx,t.x,t.y-108*t.s,(sel?F.glowSel:F.glow)*t.s*(1+VFX_T.react.swell*b),rgb,(sel?.85:.6)*k*a0);glow(cx,t.x,t.y,F.foot*t.s,rgb,.2*k*a0)}
const elOut=p=>{const o=new Path2D();o.rect(-90,-330,180,400);o.addPath(p);return o};
/* ---------- II · l'eau : la tour déborde. Chutes aux deux bouts de la galerie (derrière), eau qui monte dans la baie, nappe qui dévale le fût, écume au pied ---------- */
function elEau(c,t,f){const E=EL_T.eau,C=E.c,{x,y,s,n}=t,p=spire(n),b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4);
  c.save();c.translate(x,y);c.scale(s,s);
  c.save();c.clip(elOut(p),'evenodd');
  E.fall.forEach(([x0,y0,dx,w,L],i)=>{const ww=w*k*(1+.5*big)*(1-.4*b),N=10;for(let j=0;j<3;j++){const q=[1,.5,.14][j];c.fillStyle=C[j+1>3?3:j+(j?1:0)];c.beginPath();
      for(let m=0;m<=N;m++){const u=m/N,yy=y0+u*u*L,xx=x0+dx*Math.sqrt(u)+Math.sin(T*5+u*7+i)*.8;c.lineTo(xx-ww*q*Math.pow(1-u,.6),yy)}
      for(let m=N;m>=0;m--){const u=m/N,yy=y0+u*u*L,xx=x0+dx*Math.sqrt(u)+Math.sin(T*5+u*7+i)*.8;c.lineTo(xx+ww*q*Math.pow(1-u,.6),yy)}c.closePath();c.fill()}});
  c.restore();
  /* la pierre mouillée : bandes mates dans la silhouette, liseré clair */
  c.save();c.clip(p);c.fillStyle='rgba(31,143,143,'+(.2*k)+')';c.fillRect(-30,-126,60,140);c.fillStyle='rgba(79,224,204,'+(.12*k)+')';c.fillRect(-30,-96,60,110);c.restore();
  c.save();c.beginPath();c.rect(-40,-130,80,140);c.clip();c.strokeStyle='rgba(200,255,244,'+(.42*k)+')';c.lineWidth=1.1;c.stroke(p);c.restore();
  /* baie : l'eau monte dedans, sa surface clapote ; la cloche en ombre devant */
  c.save();c.clip(P2.win);c.fillStyle=C[0];c.fill(P2.win);const lv=-97-(13+8*big)*k;c.fillStyle=C[1];c.beginPath();c.moveTo(-10,-94);for(let i=0;i<=10;i++){const xx=-10+i*2;c.lineTo(xx,lv+Math.sin(T*3+i*.9)*1.1)}c.lineTo(10,-94);c.closePath();c.fill();
  c.fillStyle=C[2];c.beginPath();for(let i=0;i<=10;i++){const xx=-10+i*2;c.lineTo(xx,lv+Math.sin(T*3+i*.9)*1.1)}for(let i=10;i>=0;i--){const xx=-10+i*2;c.lineTo(xx,lv+1.6+Math.sin(T*3+i*.9)*1.1)}c.closePath();c.fill();c.restore();
  elBell(c,n,'#0a1c26');
  /* nappe qui sort de la baie, passe la galerie et dévale le fût */
  const F=E.front,rib=(q,col)=>{c.fillStyle=col;c.beginPath();const N=16,pt=(u,sd)=>{const yy=-95+u*99,w=(F.w[0]+(F.w[1]-F.w[0])*u)*k*(1+.35*big)*(1-.3*b)*q*(yy>-93&&yy<-84?1.25:1),xx=Math.sin(T*2.4+u*9)*1.1*u;return[xx+sd*w,yy]};
    for(let m=0;m<=N;m++){const a=pt(m/N,-1);c.lineTo(a[0],a[1])}for(let m=N;m>=0;m--){const a=pt(m/N,1);c.lineTo(a[0],a[1])}c.closePath();c.fill()};
  rib(1,C[1]);rib(.62,C[2]);
  c.fillStyle=C[3];for(let i=0;i<F.dash;i++){const u=((T*F.v/99+i/F.dash)%1),yy=-95+u*99,xx=(i%3-1)*2.2*k+Math.sin(T*2.4+u*9)*1.1*u;c.globalAlpha=k*(.9-.5*u);c.fillRect(xx-.6,yy,1.3,5+u*4)}c.globalAlpha=1;
  /* écume au pied, gouttes qui sautent */
  for(let i=0;i<E.foam;i++){const a=i/E.foam*TAU,xx=Math.cos(a)*(9+3*Math.sin(T*2+i))+(i-2.5)*2,yy=4+Math.sin(T*3+i*2)*1.2;c.fillStyle=i%2?C[3]:C[2];c.globalAlpha=k;c.beginPath();c.ellipse(xx,yy,3.4*k,1.5,0,0,TAU);c.fill()}
  {const r=rnd(23);for(let i=0;i<E.drops;i++){const v=((T/1.1+r())%1),sd=r()<.5?-1:1,x0=r()<.5?sd*26:sd*4,vx=sd*(6+r()*10),xx=x0+vx*v,yy=(r()<.5?2:6)-(18+r()*12)*v+44*v*v;c.globalAlpha=(1-v)*k;c.fillStyle=i%2?C[3]:C[2];c.fillRect(xx,yy,2/Math.max(.6,s),2/Math.max(.6,s))}}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.85+.15*Math.sin(T*2.2))}
/* ---------- III · la ronce : deux tiges épineuses montent en hélice autour du fût (derrière puis devant), entrent dans la baie, gagnent le toit ---------- */
function elRonce(c,t,f){const E=EL_T.ronce,C=E.c,{x,y,s,n}=t,p=spire(n),h=(n%3)*5,b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4);
  const top=8+(E.reach[0]-8)*vcl(k)+(E.reach[1]-E.reach[0])*big,sq=1-.035*Math.sin(T*1.4)+.14*b;
  c.save();c.translate(x,y);c.scale(s,s);
  const vine=i=>{const fr=new Path2D(),bk=new Path2D(),th=[];let pf=0,pb=0,j=0;for(let yy=8;yy>=top;yy-=2.5,j++){const u=(8-yy)/(8-top),a=i*Math.PI+(8-yy)*E.turns+Math.sin(T*.8+yy*.05)*.07*(.3+u),X=(elHw(yy,h)+3.2)*sq,xx=Math.sin(a)*X,front=Math.cos(a)>-.12;
      if(front){pf?fr.lineTo(xx,yy):fr.moveTo(xx,yy);pf=1;pb=0;if(j%E.every===2)th.push([xx,yy,Math.sin(a)>=0?1:-1,1-u])}else{pb?bk.lineTo(xx,yy):bk.moveTo(xx,yy);pb=1;pf=0}}return{fr,bk,th}};
  const V=[vine(0),vine(1)],st=(pa,col,w,ox,oy)=>{c.save();c.translate(ox||0,oy||0);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(pa);c.restore()};
  /* derrière : les tiges qui passent dans le dos de la tour débordent de la silhouette */
  c.save();c.clip(elOut(p),'evenodd');V.forEach(v=>{st(v.bk,C[0],E.w[0]*1.05);st(v.bk,C[1],E.w[0]*.5,-.5,-.5)});c.restore();
  /* la pierre verdit, la baie garde la lueur du chapitre */
  c.save();c.clip(p);c.fillStyle='rgba(111,138,53,'+(.16*k)+')';c.fillRect(-30,top-6,60,20-top);c.restore();
  c.save();c.clip(P2.win);c.fillStyle='#1a2410';c.fill(P2.win);c.globalAlpha=.5*k*(.75+.25*Math.sin(T*1.8));c.fillStyle='#b9cf5a';c.fill(P2.win);c.globalAlpha=1;
  if(top<-100){const g=vcl((-100-top)/20);st(new Path2D('M-10 -97Q-2 -104 2 -112Q5 -118 '+(1+3*Math.sin(T*.9))+' '+(-112-8*g)),C[0],3.4);st(new Path2D('M10 -99Q4 -103 0 -100'),C[0],2.8)}c.restore();
  c.globalAlpha=.5*k;c.fillStyle='#b9cf5a';c.fill(P2.slit);c.globalAlpha=1;
  elBell(c,n,'#0d120a');
  /* devant : tige sombre, corps, liseré clair côté lune, épines */
  const side=x<W/2?1:-1;V.forEach(v=>{st(v.fr,C[0],E.w[0]);st(v.fr,C[1],E.w[0]*.62,side*.5,-.4);st(v.fr,C[2],E.w[0]*.2,side*1.5,-1.1);
    v.th.forEach(([tx,ty,sd,u])=>{const z=E.thorn*(.6+.4*u);c.fillStyle=C[1];c.beginPath();c.moveTo(tx,ty-z*.45);c.lineTo(tx+sd*z*1.5,ty-z*1.1);c.lineTo(tx,ty+z*.45);c.closePath();c.fill();c.fillStyle=C[3];c.beginPath();c.moveTo(tx+sd*z*.7,ty-z*.72);c.lineTo(tx+sd*z*1.5,ty-z*1.1);c.lineTo(tx+sd*z*.8,ty-z*.35);c.closePath();c.fill()})});
  /* racines au pied, feuilles qui tombent */
  [[-24,6,-34,-6,-40,4],[22,5,34,-8,42,2],[-8,7,-16,14,-28,12]].forEach(q=>{const d=new Path2D('M'+q[0]+' '+q[1]+'Q'+q[2]+' '+q[3]+' '+q[4]+' '+q[5]);c.globalAlpha=k;st(d,C[0],4.2);st(d,C[1],2,0,-.6)});c.globalAlpha=1;
  {const r=rnd(61);for(let i=0;i<E.leaves;i++){const v=((T/4.2+r())%1),xx=(r()-.5)*56+Math.sin(T*1.2+i*2)*5,yy=top+10+v*(-top)*.9,z=2.6/Math.max(.6,s)*.8;c.globalAlpha=Math.sin(v*Math.PI)*k;c.fillStyle=i%2?C[3]:C[2];c.save();c.translate(xx,yy);c.rotate(T*1.5+i);c.beginPath();c.moveTo(-z,0);c.lineTo(0,-z*.5);c.lineTo(z,0);c.lineTo(0,z*.5);c.closePath();c.fill();c.restore()}}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.6)}
/* ---------- IV · le givre : la tour gèle. Cristaux derrière le toit, stalactites sous la galerie et l'égout, cloche prise dans la glace, souffle froid qui descend ---------- */
function elGivre(c,t,f){const E=EL_T.givre,C=E.c,{x,y,s,n}=t,p=spire(n),h=(n%3)*5,b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4),side=x<W/2?1:-1;
  const shard=([sx,sy,a,len,w,th],i)=>{const g=vcl((f-th)/.25)*(1-.25*b);if(g<=0)return;const L=len*g*(1+.02*Math.sin(T*1.3+i)),ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux,tx=sx+ux*L,ty=sy+uy*L,mx=sx+ux*L*.3,my=sy+uy*L*.3;
    c.fillStyle=C[0];c.beginPath();c.moveTo(sx-nx*w*.5,sy-ny*w*.5);c.lineTo(mx-nx*w*.62,my-ny*w*.62);c.lineTo(tx,ty);c.lineTo(mx+nx*w*.62,my+ny*w*.62);c.lineTo(sx+nx*w*.5,sy+ny*w*.5);c.closePath();c.fill();
    c.fillStyle=C[1];c.beginPath();c.moveTo(sx,sy);c.lineTo(mx+side*nx*w*.62*Math.sign(nx*side||1),my+side*ny*w*.62*Math.sign(nx*side||1));c.lineTo(tx,ty);c.closePath();c.fill();
    c.fillStyle=C[2];c.beginPath();c.moveTo(sx+ux*L*.12,sy+uy*L*.12);c.lineTo(mx+nx*w*.16,my+ny*w*.16);c.lineTo(tx,ty);c.lineTo(mx-nx*w*.1,my-ny*w*.1);c.closePath();c.fill()};
  c.save();c.translate(x,y);c.scale(s,s);
  c.save();c.clip(elOut(p),'evenodd');E.back.forEach(shard);c.restore();
  /* la pierre givre du haut vers le bas, bord en dents ; liseré de glace */
  const yF=-96+(84*vcl(k*.75+big*.4));c.save();c.clip(p);c.fillStyle='rgba(201,236,255,'+(.2*k)+')';c.beginPath();c.moveTo(-30,-190);c.lineTo(30,-190);c.lineTo(30,yF);for(let i=0;i<=12;i++){const xx=30-i*5;c.lineTo(xx,yF+(i%2?7:0)+Math.sin(i*2.3)*3)}c.closePath();c.fill();
  c.fillStyle='rgba(127,189,230,'+(.16*k)+')';c.fillRect(-30,-190,60,62);c.restore();
  c.save();c.beginPath();c.rect(-40,-190,80,yF+196);c.clip();c.strokeStyle='rgba(225,244,255,'+(.6*k)+')';c.lineWidth=1.1;c.stroke(p);c.restore();
  /* baie : cloche prise dans la glace, elle ne sonne plus (elle tremble au doigt) */
  c.save();c.clip(P2.win);c.fillStyle='#16324c';c.fill(P2.win);c.globalAlpha=.5*k;c.fillStyle=C[1];c.fill(P2.win);c.globalAlpha=1;c.restore();
  elBell(c,n,'#0d1c2c',true,b);c.save();c.translate(0,-118);c.globalAlpha=.55*k;c.strokeStyle=C[2];c.lineWidth=1;c.stroke(P.bell);c.restore();c.globalAlpha=.55*k;c.fillStyle=C[2];c.fill(P2.slit);c.globalAlpha=1;
  /* stalactites */
  E.ice.forEach(([ix,iy,len,w,th],i)=>{const g=vcl((f-th)/.25);if(g<=0)return;const L=len*g*(1+.5*big)-b*2;c.fillStyle=C[0];c.beginPath();c.moveTo(ix-w,iy);c.lineTo(ix+w,iy);c.lineTo(ix+.3,iy+L);c.closePath();c.fill();
    c.fillStyle=C[2];c.beginPath();c.moveTo(ix-side*w,iy);c.lineTo(ix-side*w*.1,iy);c.lineTo(ix+.3,iy+L);c.closePath();c.fill();
    const d=((T*.35+i*.37)%1);if(d<.25&&g>=1){c.fillStyle=C[3];c.globalAlpha=1-d*4;c.fillRect(ix-.2,iy+L+d*60,1.4,2.4);c.globalAlpha=1}});
  E.front.forEach(shard);
  /* souffle froid qui descend de la baie et s'étale au pied */
  {const B=E.breath;for(let i=0;i<B.n;i++){const v=((T/B.life+i/B.n)%1),r=B.r[0]+v*(B.r[1]-B.r[0]),sx=-side*(4+Math.pow(v,1.6)*30)+Math.sin(T*.6+i*2)*3*v,sy=-98+v*B.fall,a=Math.min(1,v*5)*(1-v)*k;c.globalAlpha=.2*a;c.fillStyle="#cfe8f8";c.beginPath();c.ellipse(sx,sy,r*1.3,r*.8,0,0,TAU);c.fill()}c.globalAlpha=1}
  /* neige fine, éclats de lumière sur les pointes */
  {const r=rnd(83);for(let i=0;i<E.snow;i++){const v=((T/6+r())%1),xx=(r()-.5)*90+Math.sin(T*.9+i)*5,yy=-190+v*200;c.globalAlpha=Math.sin(v*Math.PI)*.8*k;c.fillStyle=C[3];c.fillRect(xx,yy,1.8/Math.max(.6,s),1.8/Math.max(.6,s))}c.globalAlpha=1}
  for(let i=0;i<E.glint;i++){const q=E.back[i],g=vcl((f-q[5])/.25);if(g<1)continue;const tw=Math.max(0,Math.sin(T*1.7+i*2.4)),z=5*tw*tw,gx=q[0]+Math.cos(q[2])*q[3],gy=q[1]+Math.sin(q[2])*q[3];if(z<.6)continue;
    c.fillStyle=C[3];c.beginPath();c.moveTo(gx,gy-z);c.lineTo(gx+z*.22,gy-z*.22);c.lineTo(gx+z,gy);c.lineTo(gx+z*.22,gy+z*.22);c.lineTo(gx,gy+z);c.lineTo(gx-z*.22,gy+z*.22);c.lineTo(gx-z,gy);c.lineTo(gx-z*.22,gy-z*.22);c.closePath();c.fill()}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.75)}
const EL_FN={eau:elEau,ronce:elRonce,givre:elGivre};
function elDraw(c,t){const n=t.n,st=shown[n],fn=EL_FN[VFX_T.el[n]];if(!fn)return false;const T0=T;if(rm())T=0;
  try{if(st==='play'){fn(c,t,vfxF(n,st));return true}if(st==='done'){lit(c,t);const f=vfxF(n,st);if(f>.01)fn(c,t,f);return true}}finally{T=T0}return false}
/* planche seule : après « Entrer », pas de chapitre : retour comme après une victoire ; bandeau pour choisir la tour qui souffre */
function elAfter(c){vfx.enter=null;vfx.spark=null;leaving=false;const hc=$('hcard');hc.classList.remove('vfx-out','vfx-in');close();$('hcGo').disabled=false;$('hub').classList.remove('vfx-leave');try{amb.start()}catch(e){}vfxMem.end[c.n]=1;celebrate();vfx.idle=0;vfx.next=0}
function elPick(k){vfxMem.end={};vfxMem.lit=[];for(let i=1;i<k;i++){vfxMem.end[i]=1;vfxMem.lit.push(i)}for(const o of [vfx.react,vfx.wire,vfx.wireDone,vfx.fAt,lightAt,ringAt])for(const q in o)delete o[q];vfx.spark=null;vfx.enter=null;vfx.idle=0;vfx.next=0;close();apply(states());if(geo)paintTowers()}
{const bar=document.createElement('div');bar.id='elBar';bar.innerHTML='<button data-k="1">I feu</button><button data-k="2" class="on">II eau</button><button data-k="3">III ronce</button><button data-k="4">IV givre</button><button data-k="v">Victoire</button><button data-k="g">Loupe</button>';let cur=2;
  bar.addEventListener('click',e=>{const k=e.target.dataset.k;if(k==null)return;e.stopPropagation();if(k==='g'){window.__zoom=window.__zoom?0:1;e.target.classList.toggle('on',!!window.__zoom);return}if(k==='v'){vfxMem.end[cur]=1;celebrate();return}cur=+k;bar.querySelectorAll('button[data-k]').forEach(b=>{if(b.dataset.k!=='g')b.classList.toggle('on',b.dataset.k===k)});elPick(cur)});
  bar.addEventListener('pointerdown',e=>e.stopPropagation());document.body.appendChild(bar);window.__elPick=k=>{cur=k;elPick(k)};vfxMem.end[1]=1;vfxMem.lit=[1]}
/* loupe de planche : agrandit autour de la tour qui souffre (les tours III et IV sont loin, donc petites) */
function elZoom(){if(!window.__zoom||!geo||vfx.enter)return false;const n=[1,2,3,4].find(n=>shown[n]==='play')||1,t=geo.towers[n-1],z=Math.min(3,H*.75/(200*t.s)),bx=t.x*D,by=(t.y-85*t.s)*D;cx.setTransform(z,0,0,z,W*D/2-bx*z,H*D*.5-by*z);return true}
