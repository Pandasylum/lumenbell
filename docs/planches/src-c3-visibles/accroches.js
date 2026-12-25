/* Points de branchement dans le jeu : la liste de ce qu'il faudra coder. [ancien, nouveau] ; RC.on faux = le jeu d'aujourd'hui. */
const fs=require('fs'),path=require('path'),lire=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
module.exports=[
 /* bras du chef (37-chef-sorts.js, 38-p2-render.js) */
 ["(()=>{\n  const {sm,cl,band}=RAM.kit,FT=",require('./bras.js')()+"(()=>{\n  const {sm,cl,band}=RAM.kit,FT="],
 ["burn=v<.3?0:RGc((v-.3-i*.08)/.45,0,1)*(1-RGp(v,BIG.hit+.4,BIG.hit+.9));\n","burn=v<.3?0:RGc((v-.3-i*.08)/.45,0,1)*(1-RGp(v,BIG.hit+.4,BIG.hit+.9));\n    if(RC.on){const G=RAM.brasPied(a,i),t1=ti-BRAS.sort,q=(t-t1)/(BRAS.sort-ETR.grow[1]),z=Math.pow(clp(q,0,1),.85),u2=q<=0?null:q<1?lerp(-G.F+.03,.72,z*z*(3-2*z)):uu;RAM.armQ2(X,a,i,u2,R.hit!=null&&t>=R.hit?0:sap,burn,R.hit!=null&&t>R.hit?t-R.hit-i*.05:0,t);if(u2!=null){const d=t-t1;D2.ENT2.poudre(X,G.B[0],GY+2,d,.8,60+i);eclats(X,G.B[0],GY-6,d,20,[...RACINE_FX.terre,'#3a2c1a'],250,140+i,GY+6)}return}\n"],
 ["X.restore();brumeArche(BRUME_ARCHE.pied,R.vk*R.fade)}","X.restore();if(RC.on&&R.cv==null){BRAS.crever(X,E,t);BRAS.liens(X,E,t)}brumeArche(BRUME_ARCHE.pied,R.vk*R.fade)}"],
 ["const TG2=mkTangle(221,",`/* sort : secondes entre la sortie de terre et le coup. liens : les ronces qui ceinturent la masse repassent devant le pied de chaque bras : il en sort, il n'est pas posé dessus */
const BRAS={sort:1.25,
  /* la terre crevée : des mottes de tailles inégales, face claire et face à l'ombre, jetées par la sortie du bras */
  crever(c,E,t){E.forEach((th,i)=>{const v=t-(th.ti-BRAS.sort);if(v<-.04||v>.95)return;const G=RAM.brasPied(ETR.arch[i%ETR.arch.length],i),x0=G.B[0],r=rndS(210+i*9);for(let q=0;q<24;q++){const a=r(),b=r(),s=2.6+7*b*b,d=q*.011,w=v-d,vx=(a-.5)*230,vy=190+210*r()*(1-Math.abs(a-.5)),rt=(r()-.5)*9;if(w<=0)continue;const T1=2*vy/760,e=Math.min(w,T1),x=x0+(a-.5)*46+vx*e,y=GY+7-vy*e+380*e*e,z=1-clp((w-T1)/.35,0,1);if(z<=0)continue;c.save();c.translate(x,y);c.rotate(rt*e);c.scale(z,z);const K=[];for(let j=0;j<7;j++){const g=j/7*TAU+r()*.5,l=s*(.62+.5*r());K.push([Math.cos(g)*l,Math.sin(g)*l*.72])}const F=(k,dx,dy,col)=>{c.fillStyle=col;c.beginPath();K.forEach((p,j)=>c[j?'lineTo':'moveTo'](p[0]*k+dx,p[1]*k+dy));c.fill()};F(1,0,0,'#1e190e');F(.8,-s*.08,-s*.12,'#3a2f1b');F(.45,-s*.2,-s*.24,'#64512f');c.restore()}})},
  liens(c,E,t){c.save();c.beginPath();let n=0;E.forEach((th,i)=>{if(t<th.ti-BRAS.sort-.06)return;n++;const G=RAM.brasPied(ETR.arch[i%ETR.arch.length],i),m=Math.round(G.F*54),P=G.P.slice(0,m+1);P.forEach((p,j)=>{const w=38+44*(1-j/m);c.moveTo(p[0]+w,p[1]);c.ellipse(p[0],p[1],w,18,0,0,TAU)})});if(n){c.clip();const [g,rg,vk]=window.__BD,W_=c.canvas.width,H_=c.canvas.height,L=BRAS.cv||(BRAS.cv=document.createElement('canvas'));if(L.width!==W_||L.height!==H_){L.width=W_;L.height=H_}/* même sève et même ombre que la masse : aucun raccord visible */const l=L.getContext('2d');l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,W_,H_);l.setTransform(c.getTransform());const X0=X;X=l;RAM.binds(g,t,rg);RAM.volShade(l,GY,vk);X=X0;c.setTransform(1,0,0,1,0,0);c.drawImage(L,0,0)}c.restore()}};
const TG2=mkTangle(221,`],
 ['TRZ.bindSh(X,bindPts,bind,vk);binds(','window.__BD=[bind,rgm,vk];TRZ.bindSh(X,bindPts,bind,vk);binds('],
 ['rageUnder(t);RAM.armVide(t);','rageUnder(t);RAM.armVide(t);RAM.armVide2(t);'],
 /* ronces des rages (28-p1-render.js) */
 ['const VT1=mkTangle(111,',"window.RC={on:true};\n"+lire('ronces.js')+'const VT1=mkTangle(111,'],
 ["  drawTangle(X,VT1,g,{col:'#28321f'","  if(RC.on)RF.peint(X,VT1,1,g,{rg:.6*Math.min(1,R.vk),v:R.cv==null?null:t-R.cv,fin:R.kind==='fin',fall});else drawTangle(X,VT1,g,{col:'#28321f'"],
 ["  drawTangle(X,VT1F,t-R.st+RGT.tangle[R.kind],","  if(RC.on)RF.peint(X,VT1F,2,t-R.st+RGT.tangle[R.kind],{gros:1,rg:Math.min(1,R.vk),v:R.cv==null?null:t-R.cv,fin:R.kind==='fin',fall:R.hit!=null&&t>R.hit?t-R.hit:null});else drawTangle(X,VT1F,t-R.st+RGT.tangle[R.kind],"],
 /* arc de feu du dernier contre (29-egares-sorts.js, drawEnd) */
 ['const drawEnd=(t,L)=>{',lire('onde.js')+'window.__OF=OF;const drawEnd=(t,L)=>{'],
 ['if(v>0){const sh=Math.sin(t*50)*2*v;X.save();','if(v>0&&RC.on)OF.bouclier(r,v,t);if(v>0){if(!RC.on){const sh=Math.sin(t*50)*2*v;X.save();'],
 ["paroi(r,5*v+1.4,'#fff6d8',v);X.restore();","paroi(r,5*v+1.4,'#fff6d8',v);X.restore()}"],
 ['    if(z>0&&R<1500){X.save();const N=60;','    if(RC.on)OF.onde(v,E,t);else if(z>0&&R<1500){X.save();const N=60;'],
 ["  {const u=GC3.u('egares',now),fn=","  if(RC.on&&enFin(1))window.__OF.arriere(now);{const u=GC3.u('egares',now),fn="],
 /* la cloche étranglée (80-cine.js, plans C et E) */
 ['intro[0]=(p,t,lt,st,c)=>{',lire('cloche.js')+'intro[0]=(p,t,lt,st,c)=>{'],
 ['c.translate(-TX,-cy);bride(c,t);c.restore();','c.translate(-TX,-cy);if(RC.on)BR3(c,t,clp((lt+.06)/.84,0,1),ti*.8);else bride(c,t);c.restore();'],
 ["  const r=veil(c,x,u<1?'walk':k>.02?'raise':'idle',lt","  if(RC.on)lache(c,t,lt-E.leve-.25);const r=veil(c,x,u<1?'walk':k>.02?'raise':'idle',lt"],
 ['  return{plan3:FS.plan,','  window.__FI={intro,outro};return{plan3:FS.plan,']];
