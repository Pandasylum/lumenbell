/* ---------- Proposition : la salle des cloches (hauts faits), une page par chapitre, tout sur un seul axe ----------
   Injecté dans une copie du hub (build.py). Reprend LB.vol, LB.da, la charte des boutons, et la cloche tournée du Clocher (C1, 44-p3-decor.js). */
{const {TAU,cl,ez,lp,rn,lg,poly,B,mx,css,ramp,teinte,recif,crete,lune,nuee}=LB.vol;
const AN=LB.FEATS,GA={};AN.forEach(f=>GA[f.id]=f);
LB.FEATS=TXS.map(t=>{const a=GA[t[0]]||{},o=t[7]||{},g=String(o.p||t[0][0]),f={id:t[0],grp:/\d/.test(g)?+g:g,g:o.g||a.g,h:{en:t[3],fr:t[4]},c:{en:t[5],fr:t[6]},s:o.s,q:o.q,u:o.u};
  if(o.tiers)f.tiers=o.tiers.map(x=>({en:x[0],fr:x[1]}));else f.t={en:t[1],fr:t[2]};return f});
const T_={swing:{dur:2.2,amp:.26,speed:7.4},entree:{pas:.05,amp:.11},snd:{rate:1.7,vol:.45},marge:.5};
const N1=['#0b1024','#16203f','#2c3a63','#53648f','#93a4cb','#dfe7fa'];
/* une page : teinte des cloches rallumées (robe, 8 tons), gravure, ciel, crêtes, nuées, pierre */
const BRZ=['#33202c','#4d3130','#6d4833','#8f623a','#b58446','#dbb066','#f6dfa6','#fff4e6'],FER=['#0f1326','#191f37','#242c49','#313b5b','#434f73','#5b688f','#8290b6','#b4bfde'];
const PG={
 k:{mk:'lantern',n:{en:'Skills',fr:'Compétences'},lis:'#ffe08a',C:BRZ,ciel:[[0,'#0a1026'],[.5,'#1d2a55'],[.85,'#51659b'],[1,'#8fa0cc']],R:N1,lu:['#fdfbf3','#dfe3ef','#aab4d2','#6f7ca6'],P:['#0b0f20','#161d36','#28314f','#434f76','#7784ad','#cdd7f2'],sol:'tours'},
 1:{num:'I',n:{en:'Chapter I · Ember Bridge',fr:'Chapitre I · Ember Bridge'},lis:'#ffb673',C:BRZ,ciel:[[0,'#120c2a'],[.45,'#3d2a5c'],[.8,'#96587c'],[1,'#e0977f']],R:['#160f2c','#2c1f48','#54396e','#8a5f8c','#c795a4','#ffe0cc'],lu:['#fbeae6','#e6c5cc','#b98fae','#7e5d8c'],P:['#140c1e','#251833','#40294c','#644468','#98708a','#efc9bd'],sol:'pont'},
 2:{num:'II',n:{en:'Chapter II · Silent Bells',fr:'Chapitre II · Silent Bells'},lis:'#b5f5dc',C:['#1b2b2f','#2a4442','#3c645a','#56846e','#8aa97f','#c6c78a','#efe8b6','#fffbe8'],ciel:[[0,'#061a26'],[.5,'#124049'],[.85,'#3d8383'],[1,'#8cc2b2']],R:['#06181f','#0f2f38','#235358','#4b8783','#94c4b6','#e6faef'],lu:['#f3fbf2','#cfe7dc','#93bdb6','#548a8c'],P:['#07161c','#11282f','#214248','#3b6568','#74a09c','#d2efe4'],sol:'recifs'},
 3:{num:'III',n:{en:'Chapter III · Hollow Roots',fr:'Chapitre III · Hollow Roots'},lis:'#e0f2ae',C:['#26281a','#404327','#5e6133','#827f41','#ab9f55','#d1c373','#f0e6a8','#fffbe2'],ciel:[[0,'#0a1712'],[.5,'#1d3a2b'],[.85,'#5a7d55'],[1,'#a9bd85']],R:['#0a1611','#172c20','#315039','#5f8158','#a4bd86','#f0f7d2'],lu:['#fbfae6','#e2e6bf','#aebb8d','#71875f'],P:['#0c140f','#1a271c','#2f402e','#4c6146','#84977a','#dbe6c4'],sol:'bois'},
 4:{num:'IV',n:{en:'Chapter IV · Frostbound',fr:'Chapitre IV · Frostbound'},lis:'#e4f6ff',C:['#1f2c49','#34496f','#527099','#7899c0','#a5c5e0','#cfe5f4','#eef8fd','#ffffff'],ciel:[[0,'#071634'],[.5,'#15376b'],[.85,'#4a82bb'],[1,'#a9d0ea']],R:['#0a1a3a','#173463','#33619a','#6b9dcb','#b3d7ef','#ffffff'],lu:['#ffffff','#e6eff8','#b1c9e2','#6f93bd'],P:['#0b1730','#172a50','#2c4677','#4d6da3','#8db0d8','#eaf6ff'],sol:'glace',neige:1},
 L:{mk:'spires',n:{en:'The long road',fr:'Longue haleine'},lis:'#ffe08a',C:BRZ,sol:'tours'},V:{mk:'vigil',n:{en:'Vigils',fr:'Veillées'},lis:'#ffe08a',C:BRZ,sol:'tours'}};
for(const k of['L','V'])PG[k]=Object.assign({},PG.k,PG[k]);
const ORD=['k',1,2,3,4,'L','V'];
/* ---------- gravures : celles du jeu, plus les nouvelles ---------- */
const flocon=(c,x,y,r)=>{for(let i=0;i<6;i++){const a=i*TAU/6+TAU/12,X=Math.cos(a),Y=Math.sin(a);c.moveTo(x,y);c.lineTo(x+X*r,y+Y*r);const m=.6*r,q=.32*r;for(const s of[-1,1]){const b=a+s*.75;c.moveTo(x+X*m,y+Y*m);c.lineTo(x+X*m+Math.cos(b)*q,y+Y*m+Math.sin(b)*q)}}};
const NG={
 boulet(c){c.moveTo(3.5,38);c.arc(-3,38,6.5,0,TAU);c.moveTo(4.6,31);c.ellipse(3,31.6,2.6,1.7,-.8,0,TAU);c.moveTo(8.6,27);c.ellipse(6.8,27.6,2.6,1.7,-.8,0,TAU);c.moveTo(12.4,23);c.ellipse(10.6,23.6,2.6,1.7,-.8,0,TAU);c.moveTo(-6,35.4);c.quadraticCurveTo(-5,33.6,-3,33.8)},
 miroir(c){c.moveTo(7,30);c.ellipse(0,30,7,8,0,0,TAU);c.moveTo(0,38);c.lineTo(0,46);c.moveTo(-2.4,46);c.lineTo(2.4,46);c.moveTo(-3,32);c.lineTo(2,25);c.moveTo(0,33);c.lineTo(3.4,28)},
 quille(c){c.moveTo(-3.4,45);c.bezierCurveTo(-7,38,-3,34,-2.2,30);c.bezierCurveTo(-4,24,-2,22,0,22);c.bezierCurveTo(2,22,4,24,2.2,30);c.bezierCurveTo(3,34,7,38,3.4,45);c.closePath();c.moveTo(-2.3,29.4);c.lineTo(2.3,29.4);c.moveTo(-10,26);c.lineTo(-7,29);c.moveTo(10,26);c.lineTo(7,29);c.moveTo(-11,35);c.lineTo(-8,35);c.moveTo(11,35);c.lineTo(8,35)},
 flocon(c){flocon(c,0,34,11)},
 trialG(c){c.moveTo(11,34);c.arc(0,34,11,0,TAU);flocon(c,0,34,7)},
 saut(c){c.moveTo(-11,44);c.lineTo(-6,44);c.moveTo(6,44);c.lineTo(11,44);c.moveTo(-7,40);c.quadraticCurveTo(0,17,7,38);c.moveTo(3,35.4);c.lineTo(7.2,39);c.lineTo(9,33.6);c.moveTo(1.8,25);c.arc(0,25,1.8,0,TAU)},
 crevasse(c){c.moveTo(-12,30);c.lineTo(-4.5,30);c.lineTo(-6,36);c.lineTo(-3.4,40);c.lineTo(-4.6,46);c.moveTo(12,30);c.lineTo(4.5,30);c.lineTo(3,35);c.lineTo(5,40);c.lineTo(3.6,46);c.moveTo(0,21);c.lineTo(0,38);c.moveTo(-2.8,34.8);c.lineTo(0,38);c.lineTo(2.8,34.8)},
 bond(c){c.moveTo(-3,45);c.lineTo(-2,35);c.lineTo(0,31.5);c.lineTo(2.2,36);c.lineTo(3.4,45);c.moveTo(0,31.5);c.lineTo(.4,45);c.moveTo(-11,43);c.bezierCurveTo(-8,16,8,16,10.6,40);c.moveTo(7.4,37.4);c.lineTo(10.7,41);c.lineTo(12.4,36.2);c.moveTo(-11,45);c.lineTo(11,45)},
 freres(c){for(const [x,y,s] of [[-7,1,.8],[7,1,.8],[0,0,1]]){const h=k=>45-k*s+y*0;c.moveTo(x-5*s,45);c.quadraticCurveTo(x-5.4*s,h(12),x,h(21));c.quadraticCurveTo(x+5.4*s,h(12),x+5*s,45);c.moveTo(x-2*s,h(11.5));c.quadraticCurveTo(x,h(17),x+2*s,h(11.5))}c.moveTo(-12,45);c.lineTo(12,45)},
 heaume(c){c.moveTo(-7,44);c.lineTo(-8,32);c.quadraticCurveTo(-7,23,0,22);c.quadraticCurveTo(7,23,8,32);c.lineTo(7,44);c.quadraticCurveTo(0,47,-7,44);c.moveTo(-6,32.5);c.lineTo(6,32.5);c.moveTo(0,32.5);c.lineTo(0,41);c.moveTo(-3.6,37);c.lineTo(-3.6,40);c.moveTo(3.6,37);c.lineTo(3.6,40)},
 piege(c){for(let i=0;i<5;i++){c.moveTo(-9+i*3.6,43-i*3.8);c.lineTo(-7+i*3.6,40.9-i*3.8)}c.moveTo(-9.6,36);c.lineTo(-3.4,42.4);c.moveTo(7,29);c.lineTo(11,24);c.moveTo(2,22);c.lineTo(2.6,25);c.moveTo(10,35);c.lineTo(7.4,34)},
 douze(c){for(let i=0;i<12;i++){const a=i*TAU/12-TAU/4,x=Math.cos(a)*10.5,y=34+Math.sin(a)*10.5,q=i?1.1:2.2;c.moveTo(x+q,y);c.arc(x,y,q,0,TAU)}c.moveTo(-2,39);c.lineTo(-1.4,32);c.quadraticCurveTo(0,28,1.4,32);c.lineTo(2,39);c.closePath()},
 plume(c){c.moveTo(-9,46);c.quadraticCurveTo(-3,36,8,22);c.quadraticCurveTo(-4,24,-6,38);c.quadraticCurveTo(4,38,8,22);c.moveTo(-1,46);c.lineTo(10,46)},
 souvenir(c){c.moveTo(-10,42);c.quadraticCurveTo(-7,46,0,45.4);c.quadraticCurveTo(7,46,10,42);c.moveTo(-6,37);c.lineTo(-3,25);c.lineTo(7,23);c.lineTo(5,34);c.closePath();c.moveTo(-1.4,28.6);c.lineTo(4,27.6);c.moveTo(-2.4,32);c.lineTo(2.6,31)},
 oups(c){c.moveTo(-9,45);c.lineTo(-6,29);c.lineTo(3,26.6);c.lineTo(4.4,40);c.closePath();c.moveTo(-4,33);c.lineTo(0,32);c.moveTo(-4.6,36.6);c.lineTo(0,35.6);c.moveTo(9,22);c.lineTo(9,34);c.moveTo(9.6,38.6);c.arc(9,38.6,.6,0,TAU)},
 dents(c){c.moveTo(-11,28);c.quadraticCurveTo(0,20,11,28);for(let i=0;i<5;i++){const x=-9+i*4.5;c.lineTo;c.moveTo(x-2,27.4-1.6*Math.cos(x*.12)-1);c.lineTo(x,33.6);c.lineTo(x+2,27.4-1.6*Math.cos(x*.12)-1)}c.moveTo(-11,41);c.quadraticCurveTo(0,49,11,41);for(let i=0;i<4;i++){const x=-6.8+i*4.5;c.moveTo(x-2,43.6);c.lineTo(x,37);c.lineTo(x+2,43.6)}},
 aileron(c){c.moveTo(-6,39);c.quadraticCurveTo(-2,25,8,22);c.quadraticCurveTo(4,31,7,39);for(const y of[40,44.6]){c.moveTo(-11,y);c.quadraticCurveTo(-7.4,y-3,-3.7,y);c.quadraticCurveTo(0,y+3,3.7,y);c.quadraticCurveTo(7.4,y-3,11,y)}},
 tasse(c){c.moveTo(-8,31);c.lineTo(6,31);c.quadraticCurveTo(6,43,-1,43);c.quadraticCurveTo(-8,43,-8,31);c.moveTo(6,33);c.quadraticCurveTo(11.6,32.6,10.6,36.6);c.quadraticCurveTo(9.4,39.6,4.8,38.8);c.moveTo(-10,46);c.lineTo(8,46);for(const x of[-4,1]){c.moveTo(x,28);c.quadraticCurveTo(x-2.4,25.6,x,23.6);c.quadraticCurveTo(x+2,22,x,20)}},
 tortue(c){c.moveTo(-9,40);c.quadraticCurveTo(-8,27,0,27);c.quadraticCurveTo(7,27,7.6,40);c.closePath();c.moveTo(7.4,38);c.quadraticCurveTo(9,31,11.6,33);c.quadraticCurveTo(13,35.6,10,37.6);c.moveTo(-6,40);c.lineTo(-6.6,44);c.moveTo(4,40);c.lineTo(4.6,44);c.moveTo(-3.6,40);c.lineTo(-2,33);c.lineTo(2,33);c.lineTo(3.6,40);c.moveTo(-2,33);c.lineTo(-4.6,29.6);c.moveTo(2,33);c.lineTo(4.4,29.6)}
};
const grave=(c,g)=>{if(NG[g]){c.beginPath();NG[g](c)}else GLYPH(c,g)};
/* ---------- la cloche : tournée au tour (celle du Clocher), pivot en (0, 0), bouche en y = 104 ---------- */
const PR=[[12,15],[15,21.5],[20,26],[30,29.5],[44,32.5],[58,35.5],[70,39],[82,45],[92,53],[99,60],[103,63]],lar=y=>{for(let i=1;i<PR.length;i++)if(y<=PR[i][0]){const a=PR[i-1],b=PR[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return 63};
const ST=[[-1,-.9,2],[-.9,-.74,1],[-.74,-.5,0],[-.5,-.22,1],[-.22,.06,2],[.06,.3,3],[.3,.5,4],[.5,.62,5],[.62,.74,6],[.74,.86,4],[.86,.95,3],[.95,1,7]];
function robe(c,C,on,g,tint,pal,neige){
  c.strokeStyle=C[0];c.lineWidth=6.4;c.beginPath();c.arc(0,9,7.4,Math.PI,0);c.stroke();c.strokeStyle=C[4];c.lineWidth=2.4;c.beginPath();c.arc(0,9,7.6,Math.PI*1.25,Math.PI*1.95);c.stroke();
  ST.forEach(([a,b,k])=>{const p=[],q=[];PR.forEach(([y])=>{const w=lar(y),d=Math.sin(Math.acos(Math.max(-1,Math.min(1,(a+b)/2))))*w*.085;p.push([a*w-.3,y+d]);q.push([b*w+.3,y+d])});poly(c,[...p,...q.reverse()],C[k])});
  c.fillStyle=C[4];c.beginPath();c.ellipse(0,13,15,4,0,0,TAU);c.fill();c.fillStyle=C[6];c.beginPath();c.ellipse(4,12.4,9,2.2,0,0,TAU);c.fill();
  const an=(y,e,k)=>{const w=lar(y)-.4;c.lineWidth=e;c.strokeStyle=k;c.beginPath();c.ellipse(0,y,w,w*.085,0,0,Math.PI);c.stroke()};
  [[23,1.4],[27.5,2.6],[pal?78:79,pal?0:1.4],[88.5,4]].forEach(([y,e])=>{if(!e)return;an(y+e*.7,1.6,css(C[0],.75));an(y,e,css(C[2],.9));c.save();c.beginPath();c.rect(-6,0,80,120);c.clip();an(y-e*.25,Math.max(.8,e*.42),css(C[6],.75));c.restore()});
  const S=new Path2D();PR.forEach(([y,w],i)=>i?S.lineTo(-w,y):S.moveTo(-w,y));for(let a=Math.PI;a>=0;a-=.2)S.lineTo(Math.cos(a)*63,103+Math.sin(a)*5.4);PR.slice().reverse().forEach(([y,w])=>S.lineTo(w,y));S.closePath();
  B(c,S,[-62,14,124,92],44,css(C[7],.1),7,1.5,22,2.6);B(c,S,[-62,30,124,76],40,css(C[0],.2),8,1.5,26,3);
  if(on)B(c,S,[-58,46,40,56],16,'rgba(255,176,96,.2)',12,1.45,20,3.4);   /* la lanterne, en bas à gauche */
  else B(c,S,[-60,14,120,60],26,'rgba(170,184,226,.07)',21,.1,26,5);      /* poussière */
  if(g){c.lineCap='round';c.lineJoin='round';const K=1.72,L=(dx,dy,w,k)=>{c.save();c.translate(dx,54+dy);c.scale(K,K);c.translate(0,-34);grave(c,g);c.strokeStyle=k;c.lineWidth=w/K;c.stroke();c.restore()};
    if(on){L(1,1.4,5,css(C[7],.5));L(0,0,5.4,css(C[0],.92));L(0,.2,2.7,tint)}else{L(.9,1.2,3.6,css(C[6],.34));L(0,0,3.6,css(C[0],.95))}}
  if(pal){const [n,k]=pal,w=12.5;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*w,y=79.6+Math.sqrt(1-(x/43)**2)*4,l=(q,kk)=>poly(c,[[x,y-q],[x+q,y],[x,y+q],[x-q,y]],kk);l(4.8,css(C[0],.95));l(3.2,i<k?(on?tint:C[6]):C[2])}}
  if(neige&&!on)B(c,S,[-30,12,60,14],14,'rgba(230,244,255,.4)',31,.1,16,3)}
const spCloche=(C,on,g,tint,pal,ng,s)=>LB.cacheLayer(150,126,c=>{c.translate(75,10);robe(c,C,on,g,tint,pal,ng)},{k:LB.dpr*s});
function cloche(c,sp,x,y,s,ang,rel,on,C){c.save();c.translate(x,y);c.scale(s,s);c.rotate(ang);c.drawImage(sp,-75,-10,150,126);
  c.fillStyle=css(C[0]);c.beginPath();c.ellipse(0,103.5,58,5.6,0,0,TAU);c.fill();c.fillStyle=css(mx(C[1],'#05060e',.3));c.beginPath();c.ellipse(-6,102,46,3.2,0,Math.PI,TAU);c.fill();
  c.save();c.beginPath();c.rect(-62,103.5,124,40);c.ellipse(0,103.5,60.6,7.4,0,0,TAU);c.clip();c.translate(0,31);c.rotate(rel);poly(c,[[-2.6,60],[2.6,60],[2.6,76],[-2.6,76]],css(C[0]));for(const [a,b,r,k] of[[0,76,8,0],[1.5,75,5.8,2],[3.2,73.4,2.7,5]]){c.fillStyle=css(C[k]);c.beginPath();c.arc(a,b,r,0,TAU);c.fill()}c.restore();
  const l=(y,w,k,a,b)=>{c.strokeStyle=css(k);c.lineWidth=w;c.beginPath();c.ellipse(0,y,60.8,7.4,0,a,b);c.stroke()};l(103.5,5.4,C[2],0,Math.PI);l(102.6,2.2,C[4],.02,Math.PI*.8);l(102.4,1.8,C[7],.08,Math.PI*.38);c.restore()}
/* ---------- le lieu : une baie de clocher ouverte sur le pays du chapitre ---------- */
function pierres(c,x,y,w,h,R,o){const r=rn(o.seed);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=css(R[0]);c.fillRect(x,y,w,h);
  for(let j=0,Y=y;Y<y+h;j++){const H=o.h*(.85+r()*.3);for(let X=x-r()*o.w;X<x+w;){const L=o.w*(.6+r()*.8),u=cl((X+L/2-x)/w),v=o.lum(u,(Y-y)/h)+(r()-.5)*.09,e=o.h*.05+.4;
      poly(c,[[X+e,Y+e+r()],[X+L-e,Y+e+r()],[X+L-e,Y+H-e],[X+e,Y+H-e-r()]],css(ramp(R,v)));c.fillStyle=css(ramp(R,v+.2),.55);c.fillRect(X+e,Y+e,L-2*e,Math.max(1,o.h*.045));
      c.fillStyle=css(ramp(R,o.s>0?v+.26:v-.08),.5);c.fillRect(o.s>0?X+L-e*2:X+e,Y+e,Math.max(1,o.h*.05),H-2*e);
      if(r()<.3){c.strokeStyle=css(ramp(R,v+(r()<.5?.14:-.12)),.5);c.lineWidth=o.h*.05;c.beginPath();const a=X+L*(.2+r()*.4),b=Y+H*(.3+r()*.5);c.moveTo(a,b);c.quadraticCurveTo(a+L*.12,b-2,a+L*.25,b+1);c.stroke()}X+=L}Y+=H}
  B(c,null,[x,y,w,h],Math.round(w*h/(o.h*o.h*2)),css(R[0],.2),o.seed+3,.1,o.h*1.6,o.h*.16);c.restore()}
function neigeSur(c,x0,x1,y,e,seed){const r=rn(seed),p=[[x0,y+e*.4]],n=Math.max(4,Math.round((x1-x0)/(e*2.4)));for(let i=0;i<=n;i++)p.push([lp(x0,x1,i/n),y-e*(.5+r()*.6)*(i&&i<n?1:.3)]);for(let i=n;i>=0;i--)p.push([lp(x0,x1,i/n),y+e*(.15+r()*.55)]);
  poly(c,p,'#a9c9e6');c.save();c.translate(0,-e*.22);poly(c,p.map(q=>[q[0],q[1]>y?y+(q[1]-y)*.35:q[1]]),'#f4fbff');c.restore()}
function lieu(c,G){const {W,H,g,u,bx0,bx1,yB}=G,P=PG[g],hz=yB*.78,mR=Math.min(yB*.34,W*.2),Mx=W*.5+Math.min(W*.24,yB*.55),My=yB*.36,w=bx1-bx0;
  c.fillStyle=lg(c,0,0,0,hz,P.ciel);c.fillRect(0,0,W,H);const r=rn(11);for(let i=0;i<110;i++){c.fillStyle='rgba(240,240,255,'+(.15+r()*.6)+')';c.fillRect(r()*W,r()*r()*hz*.8,r()<.88?1.2:2.2,1.2)}
  B(c,null,[0,hz*.1,W,hz*.6],34,css(P.R[4],.05),41,-.05,W*.18,yB*.03);
  lune(c,Mx,My,mR,P.lu,9);
  const banc=(x,y,w,h,s,k)=>{const e=LB.cacheLayer(w,h,q=>{nuee(q,{w,h,z:h*.3,R:P.R,seed:s,b:k,lx:Mx-x,larg:W*.4,dos:1});q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,h*.42,0,h*.86,[[0,'rgba(0,0,0,0)'],[1,'#000']]);q.fillRect(-2,-2,w+4,h+4);q.fillStyle=lg(q,0,0,w,0,[[0,'#000'],[.04,'#000'],[.28,'rgba(0,0,0,0)'],[.72,'rgba(0,0,0,0)'],[.96,'#000'],[1,'#000']]);q.fillRect(-2,-2,w+4,h+4)},{jet:1});c.drawImage(e,x,y,w,h);e.width=0};
  banc(bx0-w*.1,yB*.34,w*.62,yB*.17,5,.42);banc(Mx-mR*.3,yB*.43,w*.5,yB*.14,8,.46);
  const L2=teinte(P.R,P.ciel[2][1],.45),L3=teinte(P.R,P.ciel[2][1],.2);
  if(P.sol!=='recifs'){crete(c,0,W,hz*.86,yB*.13,P.num?23+g:11,L2,Mx,hz*1.2);crete(c,0,W,hz*.97,yB*.09,29,L3,Mx,hz*1.25)}
  c.fillStyle=lg(c,0,hz*.7,0,hz*1.05,[[0,css(P.ciel[2][1],0)],[1,css(P.ciel[2][1],.75)]]);c.fillRect(0,hz*.7,W,H);
  const tr=(x,h,v)=>LB.da.fleche(c,x,hz*1.08,hz*1.08-h,css(ramp(P.R,v)),css(P.R[0])),mer=(y,z,s,b)=>{c.save();c.translate(0,y);nuee(c,{w:W,h:H-y,z,R:P.R,seed:s,b,lx:Mx,larg:W*.42,dos:2});c.restore()};
  if(P.sol==='tours'){[[.2,.5,.3],[.34,.36,.4],[.43,.27,.48],[.8,.42,.36]].forEach(([x,h,v])=>tr(bx0+w*x,yB*h,v));mer(hz*.93,yB*.05,5,.3);mer(hz*1.06,yB*.07,17,.2)}
  else if(P.sol==='pont'){tr(bx0+w*.17,yB*.52,.22);mer(hz*.95,yB*.05,5,.32);
    const y=hz*.97,a=w*.115,R3=P.R;c.fillStyle=css(R3[1]);c.fillRect(0,y,W,yB*.052);c.beginPath();for(let x=bx0+w*.04;x<W+a;x+=a){c.moveTo(x-a*.5,y);c.lineTo(x-a*.5,H);c.lineTo(x-a*.38,H);c.lineTo(x-a*.38,y+yB*.2);c.quadraticCurveTo(x-a*.36,y+yB*.05,x,y+yB*.05);c.quadraticCurveTo(x+a*.36,y+yB*.05,x+a*.38,y+yB*.2);c.lineTo(x+a*.38,H);c.lineTo(x+a*.5,H);c.lineTo(x+a*.5,y)}c.fill();
    c.fillStyle=css(R3[4],.8);c.fillRect(0,y,W,Math.max(1.2,yB*.006));for(let x=bx0+w*.04;x<W+a;x+=a){c.fillStyle=css(R3[3],.7);c.fillRect(x+(x<Mx?a*.47:-a*.5),y+yB*.05,a*.03,H);c.strokeStyle=css(R3[3],.7);c.lineWidth=yB*.006;c.beginPath();c.moveTo(x-a*.38,y+yB*.2);c.quadraticCurveTo(x-a*.36,y+yB*.05,x,y+yB*.05);c.stroke()}mer(hz*1.16,yB*.06,17,.2)}
  else if(P.sol==='recifs'){tr(bx0+w*.2,yB*.5,.3);c.fillStyle=lg(c,0,hz,0,H,[[0,css(P.R[3])],[.3,css(P.R[2])],[1,css(P.R[0])]]);c.fillRect(0,hz,W,H);const q=rn(7);for(let i=0;i<90;i++){const y=hz+q()*q()*(H-hz),k=1-Math.min(1,Math.abs(Mx-0)/W),d=(y-hz)/(H-hz)+.12,x=Mx+(q()-.5)*W*(.25+d*1.6);c.fillStyle=css(P.R[q()<.4+k*.2?5:4],.5-.25*d);c.fillRect(x,y,W*.03*(.4+d*2)*(.4+q()),Math.max(1.2,yB*.007*d*2))}
    recif(c,bx0+w*.2,hz*1.1,w*.1,yB*.13,5,1,P.R,P.R[2]);recif(c,bx0+w*.86,hz*1.12,w*.12,yB*.24,12,-1,P.R,P.R[2]);recif(c,bx0+w*.52,hz*1.2,w*.08,yB*.09,19,1,P.R,P.R[1])}
  else if(P.sol==='bois'){tr(bx0+w*.36,yB*.4,.42);mer(hz*.98,yB*.045,5,.3);
    [[.07,.9,.17],[.25,.55,.3],[.6,.5,.32],[.93,1,.14],[.79,.62,.26]].forEach(([x,k,v],i)=>{const X=bx0+w*x,q=w*.022*k*1.5,s=X<Mx?1:-1,q2=rn(60+i),top=-10,bot=hz*1.12+yB*.1*k,T0=css(ramp(P.R,v)),S=new Path2D();S.moveTo(X-q*2.4,bot);S.quadraticCurveTo(X-q*.9,bot-yB*.12*k,X-q*.8,hz*.6);S.lineTo(X-q*.55,top);S.lineTo(X+q*.55,top);S.lineTo(X+q*.8,hz*.6);S.quadraticCurveTo(X+q*.9,bot-yB*.12*k,X+q*2.6,bot);S.closePath();c.fillStyle=T0;c.fill(S);
      c.save();c.clip(S);c.fillStyle=css(ramp(P.R,v+.22));c.fill(S);c.save();c.translate(-s*q*.42,-q*.2);c.fillStyle=T0;c.fill(S);c.restore();B(c,S,[X-q*2,0,q*4,bot],26,css(P.R[0],.4),70+i,1.55,yB*.12,q*.14);c.restore();
      c.strokeStyle=T0;c.lineCap='round';for(let j=0;j<3;j++){const y=yB*(.12+j*.15+q2()*.06),d=j%2?1:-1,l=w*(.05+q2()*.05)*k;c.lineWidth=q*(.55-j*.1);c.beginPath();c.moveTo(X,y+q);c.quadraticCurveTo(X+d*l*.5,y,X+d*l,y-yB*.09);c.stroke();c.lineWidth=q*.22;c.beginPath();c.moveTo(X+d*l*.5,y+q*.2);c.quadraticCurveTo(X+d*l*.7,y+yB*.01,X+d*l*1.2,y-yB*.01);c.stroke()}});mer(hz*1.14,yB*.05,17,.18)}
  else{tr(bx0+w*.22,yB*.48,.42);const q=rn(4);[[.05,.24,.1],[.16,.13,.07],[.36,.1,.06],[.62,.12,.08],[.78,.2,.09],[.94,.3,.11]].forEach(([x,h,l],i)=>recif(c,bx0+w*x,hz*1.08,w*l,yB*h*1.3,30+i,bx0+w*x<Mx?1:-1,P.R,P.R[3]));
    for(let j=0;j<3;j++){const y=hz*(1.03+j*.09),S=new Path2D();S.moveTo(0,H);S.lineTo(0,y);for(let x=0;x<=W;x+=W/9)S.quadraticCurveTo(x+W/18,y-yB*(.02+q()*.04),x+W/9,y+yB*(q()-.5)*.02);S.lineTo(W,H);S.closePath();c.fillStyle=css(ramp(P.R,.72-j*.2));c.fill(S);c.save();c.clip(S);c.translate(0,yB*.022);c.fillStyle=css(ramp(P.R,.56-j*.18));c.fill(S);c.restore();B(c,S,[0,y,W,yB*.2],26,css(P.R[4],.16),80+j,.04,W*.08,yB*.01)}
    for(let i=0;i<130;i++){c.globalAlpha=.25+q()*.6;c.fillStyle='#fff';c.beginPath();c.arc(q()*W,q()*yB,(.7+q()*q()*2.4)*Math.max(.8,u),0,TAU);c.fill()}c.globalAlpha=1}
  c.fillStyle=lg(c,0,0,0,yB*.5,[[0,css(P.R[0],.62)],[1,css(P.R[0],0)]]);c.fillRect(0,0,W,yB*.5)
  c.fillStyle=css(P.R[0],.2);c.fillRect(0,0,W,H);
  /* piliers : face à l'ombre, tranche intérieure éclairée par la lune */
  const e=G.ep;for(const s of[1,-1]){const x=s>0?0:bx1+e,wd=s>0?bx0-e:W-bx1-e,xi=s>0?bx0-e:bx1;
    pierres(c,x,0,wd,H,P.P,{seed:s>0?31:67,h:30*u,w:62*u,s,lum:(a)=>.2+.13*(s>0?a:1-a)});pierres(c,xi,0,e,H,P.P,{seed:s>0?41:43,h:30*u,w:e*2.2,s,lum:()=>s>0?.62:.3});
    c.fillStyle=css(P.P[5],s>0?.6:.22);c.fillRect(s>0?bx0-1.6:bx1,0,1.6,H);c.fillStyle=css(P.P[0],.7);c.fillRect(s>0?xi:bx1+e-2,0,2,H)}
  /* appui de la baie : le texte se pose dessus */
  const a=G.ap;poly(c,[[bx0-e,yB+a],[bx1+e,yB+a],[bx1,yB],[bx0,yB]],css(P.P[3]));{const q=rn(9),n=11;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n-.003;poly(c,[[lp(bx0,bx1,t0),yB],[lp(bx0,bx1,t1),yB],[lp(bx0-e,bx1+e,t1),yB+a],[lp(bx0-e,bx1+e,t0),yB+a]],css(ramp(P.P,.62+.2*(1-Math.min(1,Math.abs(lp(bx0,bx1,t0)-Mx)/(w*.5)))+(q()-.5)*.08)))}}
  B(c,null,[bx0,yB,w,a],30,css(P.P[5],.2),77,0,w*.05,a*.1);c.fillStyle=css(P.P[5],.85);c.fillRect(bx0-e,yB+a-1,w+2*e,Math.max(1.4,2*u));
  pierres(c,0,yB+a,W,H-yB-a,P.P,{seed:91,h:38*u,w:90*u,s:1,lum:(x,y)=>.17-.1*y});
  c.fillStyle=lg(c,0,yB+a,0,H,[[0,css(P.P[0],.35)],[.3,css(P.P[0],.66)],[1,css(P.P[0],.86)]]);c.fillRect(0,yB+a,W,H);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,yB+a,W,5*u);
  if(P.neige)neigeSur(c,bx0-e,bx1+e,yB+a*.35,a*.6,5);
  /* poutres : dessous à l'ombre, face, dessus éclairé ; étriers */
  G.rows.forEach((R,j)=>{const y=R.y,h=G.po,x0=bx0-e*.5,x1=bx1+e*.5,W_=['#1c1524','#2e2434','#463747','#66505a','#94787a','#dcbfb0'].map(k=>mx(k,P.P[2],.32));
    c.fillStyle='rgba(0,0,0,.28)';c.fillRect(bx0,y+h*.42,w,h*.34);
    poly(c,[[x0,y-h*.5],[x1,y-h*.5],[x1,y+h*.5],[x0,y+h*.5]],css(W_[2]));poly(c,[[x0,y-h*.5],[x1,y-h*.5],[x1,y-h*.2],[x0,y-h*.2]],css(W_[4]));poly(c,[[x0,y+h*.3],[x1,y+h*.3],[x1,y+h*.5],[x0,y+h*.5]],css(W_[0]));
    c.save();c.beginPath();c.rect(x0,y-h*.5,x1-x0,h);c.clip();B(c,null,[x0,y-h*.2,w,h*.55],70,css(W_[0],.5),5+j,.01,w*.07,h*.06);B(c,null,[x0,y-h*.2,w,h*.5],44,css(W_[4],.3),15+j,.01,w*.05,h*.05);B(c,null,[x0,y-h*.5,w,h*.28],40,css(W_[5],.4),25+j,.01,w*.05,h*.05);c.restore();
    c.fillStyle=css(W_[5],.8);c.fillRect(x0,y-h*.5,x1-x0,Math.max(1,h*.06));
    for(const s of[1,-1]){const x=s>0?bx0:bx1;poly(c,[[x,y+h*.5],[x+s*h*2.1,y+h*.5],[x,y+h*2.6]],css(W_[1]));poly(c,[[x+s*h*2.1,y+h*.5],[x+s*h*1.6,y+h*.5],[x,y+h*2.1],[x,y+h*2.6]],css(W_[s>0?3:2]))}
    if(P.neige)neigeSur(c,x0,x1,y-h*.5,h*.42,40+j);
    R.x.forEach(x=>{const q=G.s;poly(c,[[x-12*q,y-h*.62],[x+12*q,y-h*.62],[x+12*q,y+h*.62],[x-12*q,y+h*.62]],css(mx('#171a2b',P.P[1],.3)));poly(c,[[x+7*q,y-h*.62],[x+12*q,y-h*.62],[x+12*q,y+h*.62],[x+7*q,y+h*.62]],css(P.P[4],.55));c.fillStyle=css(P.P[5],.7);for(const d of[-.3,.3]){c.beginPath();c.arc(x-1*q,y+h*d,1.9*q,0,TAU);c.fill()}})})}
/* ---------- état ---------- */
const tr=o=>LB._(o.en,o.fr),got=f=>Math.min(f.tiers?f.tiers.length:1,+(LB.feats.state().got[f.id]||0)),lit=f=>got(f)>0;
const cache=f=>f.s&&!lit(f),titre=f=>cache(f)?LB._('To unlock','À débloquer'):tr(f.tiers?f.tiers[Math.max(0,got(f)-1)]:f.t);
const fmt=n=>LB.lang.cur==='fr'?String(n).replace(/\B(?=(\d{3})+$)/g,'\u202f'):n.toLocaleString('en-US');
function avance(f){const n=LB.feats.state().n;if(f.u==='fin'||f.u==='hard'||f.u==='trial')return[1,2,3,4].filter(c=>n[f.u+c]===1).length;return+n[f.u]||0}
/* ---------- la page ---------- */
const CSS=`
:root #hfeat{padding:0;display:block;background:var(--night)}
#hfeat #hfCv{position:absolute;inset:0;width:100%;height:100%}
#hfeat .fh{position:absolute;left:0;right:0;top:0;height:var(--h0);display:flex;align-items:center;justify-content:center;gap:.6em;pointer-events:none;text-shadow:0 2px 0 var(--night),0 0 12px var(--night)}
#hfeat .fh h2{margin:0;font:800 var(--f0)/1 var(--font-display);letter-spacing:.03em;color:var(--acc)}#hfeat .fh small{font:700 calc(var(--f0)*.62)/1 var(--font-display);color:var(--fg);opacity:.8}
#hfeat .ftot{position:absolute;left:0;top:0;width:var(--lp);height:var(--h0);display:grid;place-items:center;font:700 calc(var(--f0)*.62)/1 var(--font-display);color:var(--fg);opacity:.85;text-shadow:0 0 8px var(--night)}
#hfeat #hfClose{position:absolute;left:auto;right:0;top:0;width:max(48px,var(--lp));height:max(48px,var(--h0));font-size:calc(var(--f0)*1.15);display:grid;place-items:center;text-shadow:0 0 8px var(--night)}
#hfeat .fi{position:absolute;left:50%;transform:translateX(-50%);top:var(--yi);width:min(var(--wi),94vw);text-align:center;display:grid;gap:var(--gi);justify-items:center}
#hfeat .fi h3{margin:0;font:800 var(--f1)/1.06 var(--font-display);letter-spacing:.02em;color:var(--mc);text-shadow:0 2px 0 var(--night)}
#hfeat .fi p{margin:0;font:500 var(--f2)/1.25 var(--font-body);color:var(--fg);text-wrap:balance}
#hfeat .fi .co{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:0 .9em;font:500 var(--f3)/1.3 var(--font-body);color:color-mix(in srgb,var(--fg) 72%,var(--matter))}
#hfeat .fi .co i{flex:none;width:.5em;height:.5em;transform:rotate(45deg);background:color-mix(in srgb,var(--fg) 40%,transparent);margin-right:-.4em}#hfeat .fi.on .co i{background:var(--mc)}
#hfeat .fi .co b{font:700 1.02em/1.2 var(--font-display);color:var(--mc);letter-spacing:.03em}
#hfeat .fi.off h3{color:color-mix(in srgb,var(--mc) 62%,#8a93b4)}
#hfeat .ft{position:absolute;left:0;right:0;bottom:max(var(--b0),env(safe-area-inset-bottom,0px));display:flex;justify-content:center;gap:var(--g4)}
:root #hfeat .ft .mbtn{min-width:var(--w4);min-height:var(--h4);padding:2px 8px 3px;display:grid;grid-auto-flow:column;align-items:center;justify-content:center;gap:9px;font:800 var(--f4)/1 var(--font-display);color:var(--fg)}
#hfeat .ft svg{width:1.45em;height:1.45em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#hfeat .ft small{font:700 .74em/1 var(--font-display);opacity:.78}
:root #hfeat .ft .mbtn[aria-pressed=true]{color:var(--ink)}:root #hfeat .ft .mbtn[aria-pressed=true]::after{background-color:var(--mc)!important;background-image:var(--ch-tl)!important}
`;
if(window.__tout){const s=LB.feats.state();LB.FEATS.forEach(f=>{if(f.id!=='V-chimes')s.got[f.id]=f.tiers?f.tiers.length:1});s.n={tally:2731,perfects:618,crits:57};for(const c of[1,2,3,4])for(const k of['fin','hard','trial'])s.n[k+c]=1;LB.store.set(LB.key('feats'),JSON.stringify(s))}
let el=null;
function monte(cv,info){if(el)return el;const st=document.createElement('style');st.textContent=CSS;document.head.append(st);const h=document.getElementById('hfeat'),x=document.getElementById('hfClose'),t=document.getElementById('hfTitle'),n=document.getElementById('hfCount');
  h.querySelector('.hsbox').remove();const d=document.createElement('div');d.className='fh';const h2=document.createElement('h2');const pg=document.createElement('small');h2.append(t);d.append(h2,pg);n.className='ftot';info.className='fi';info.innerHTML='<h3></h3><p></p><div class="co"></div>';const f=document.createElement('div');f.className='ft';
  h.append(cv,d,n,info,f,x);
  const SV={k:'<svg viewBox="0 0 24 24"><path d="M9 6h6M6.5 10h11l-1.8 10H8.300zM12 3v3M12 12.500q3 3.500 0 5q-3-1.500 0-5"/></svg>',L:'<svg viewBox="0 0 24 24"><path d="M2 21h20M4 21L7 9l3 12M9.500 21L13 3l3.500 18M15.500 21l3-10 3 10"/></svg>',V:'<svg viewBox="0 0 24 24"><path d="M15.500 3.500a9 9 0 1 0 5 12.500a7.500 7.500 0 0 1-5-12.500"/></svg>'};
  for(const g of ORD){const b=document.createElement('button');b.type='button';b.className='mbtn';b.dataset.g=g;b.innerHTML='<span>'+(PG[g].num||SV[g])+'</span><small></small>';f.append(b)}return el={h,info,f,n,pg}}
LB.feats.hall=(cv,info)=>{const cx=cv.getContext('2d');let g='k',sel=null,on=false,raf=0,G=null,bg=null,sw={},cle='';const mem={};monte(cv,info);
  const liste=()=>LB.FEATS.filter(f=>String(f.grp)===String(g));
  function geom(){const W=innerWidth,H=innerHeight,low=H<=520,S=low?H/412:Math.min(W/1920,H/1080)*1.0,L=liste(),n=L.length,V=low?{h0:36,f0:23,f1:21,f2:15.5,f3:14.5,gi:1,wi:880,f4:18,w4:96,h4:44,g4:7,b0:5,bas:128,ap:11,po:13,ep:22,mx:.055}:{h0:92,f0:46,f1:46,f2:27,f3:23,gi:8,wi:1300,f4:30,w4:168,h4:72,g4:16,b0:30,bas:330,ap:34,po:30,ep:56,mx:.085};
    for(const k of['h0','f0','f1','f2','f3','gi','wi','f4','w4','h4','g4','b0'])el.h.style.setProperty('--'+k,(k==='f3'||k==='f2'?Math.max(14,V[k]*S):k==='h4'?Math.max(44,V[k]*S):V[k]*S)+'px');
    const pl=(m,v,k)=>Math.max(0,m-v*S)*k,yB=H-V.bas*S-pl(14,V.f2,1.25)-pl(14,V.f3,1.3)-pl(44,V.h4,1)-(low?5:0),ap=V.ap*S,u=low?.62*S:S*1.25,ep=V.ep*S,bx0=Math.max(W*V.mx,low?44:0)+ep,bx1=W-bx0,po=V.po*S;el.h.style.setProperty('--lp',(bx0-ep)+'px');el.h.style.setProperty('--yi',(yB+ap+(low?5:20)*S)+'px');
    let best=null;for(let r=1;r<=3;r++){const co=Math.ceil(n/r),y0=V.h0*S+po*.5,hh=(yB-y0-3*S)/r,s=Math.min((bx1-bx0-ep*.4)/co/142,(hh-po*.7)/123,low?1:1.55*S);if(!best||s>best.s*1.04)best={s,r,co,y0,hh}}
    const {s,r,y0}=best,hh=Math.min(best.hh,(s*123+po*.7)*1.3),rows=[];let i=0;const base=Math.floor(n/r),ex=n%r,pas=Math.min((bx1-bx0-ep*.4)/best.co,s*205);
    for(let j=0;j<r;j++){const m=base+(j<ex?1:0),y=y0+j*hh+(best.hh-hh)*r*.35;rows.push({y,x:Array.from({length:m},(_,k)=>W/2+(k-(m-1)/2)*pas),it:L.slice(i,i+m)});i+=m}
    return{W,H,g,u,bx0,bx1,yB,ap,ep,po,s,rows,low}}
  function pose(){if(!on)return;G=geom();const d=LB.dpr,k=[g,G.W,G.H].join();cv.width=Math.round(G.W*d);cv.height=Math.round(G.H*d);
    if(cle!==k){if(bg)bg.width=0;bg=LB.cacheLayer(G.W,G.H,c=>lieu(c,G),{k:d,jet:1});cle=k}
    const P=PG[g];G.b=[];G.rows.forEach(R=>R.x.forEach((x,i)=>{const f=R.it[i],o=lit(f),C=o?P.C:FER;G.b.push({f,x,y:R.y+G.po*.5,o,C,sp:spCloche(C,o,cache(f)?null:f.g,P.lis,f.tiers?[f.tiers.length,got(f)]:null,P.neige,G.s*1.06)})}));dessine(performance.now())}
  const angle=(f,now,lag)=>{const w=sw[f.id];if(!w)return 0;const t=(now-w.t)/1000-(lag||0);return t<0||t>T_.swing.dur?0:w.a*Math.sin(t*T_.swing.speed)*Math.pow(1-t/T_.swing.dur,2)};
  function dessine(now){if(!on||!G)return;const d=LB.dpr,c=cx;c.setTransform(d,0,0,d,0,0);c.drawImage(bg,0,0,G.W,G.H);let bouge=false;
    for(const b of G.b){const w=sw[b.f.id];if(w){if((now-w.t)/1000>T_.swing.dur+.3)delete sw[b.f.id];else bouge=true}const S=sel===b.f.id,a=angle(b.f,now),s=G.s*(S?1.06:1);
      cloche(c,b.sp,b.x,b.y,s,a,.9*(angle(b.f,now,.16)-a),b.o,b.C);
      if(S){const q=G.po*.46,y=b.y-G.po*.5;poly(c,[[b.x,y-q],[b.x+q,y],[b.x,y+q],[b.x-q,y]],css(PG[g].P[0],.8));poly(c,[[b.x,y-q*.68],[b.x+q*.68,y],[b.x,y+q*.68],[b.x-q*.68,y]],PG[g].lis)}}
    raf=bouge?requestAnimationFrame(dessine):0}
  const lance=()=>{if(!raf&&on)raf=requestAnimationFrame(dessine)};
  function sonne(o){if(!LB.audio)return;const n=['haut-fait','cloche'].find(k=>LB.audio.has(k)),h=n&&LB.audio.play(n,{vol:T_.snd.vol*(o?1:.35),rate:T_.snd.rate*(o?1:.7)});if(h)h.stop(LB.audio.now()+1.4,.3)}
  function choisit(f,bruit){sel=mem[g]=f.id;if(bruit){sw[f.id]={t:performance.now(),a:T_.swing.amp};sonne(lit(f))}texts();lance()}
  function page(x,anime){g=/\d/.test(x)?+x:x;const L=liste(),f=L.find(f=>f.id===mem[g])||L.find(lit)||L[0];sel=mem[g]=f.id;sw={};if(anime&&!LB.motion.reduced())L.forEach((f,i)=>sw[f.id]={t:performance.now()+i*T_.entree.pas*1000,a:T_.entree.amp});pose();texts();lance()}
  function texts(){if(!sel)return;const f=LB.FEATS.find(f=>f.id===sel),P=PG[f.grp],H=el.h;H.style.setProperty('--mc',P.lis);el.pg.textContent=tr(P.n);info.classList.toggle('off',!lit(f));info.classList.toggle('on',lit(f));
    info.querySelector('h3').textContent=titre(f);info.querySelector('p').textContent=cache(f)?tr(P.n):tr(f.h);const co=info.querySelector('.co');co.innerHTML='';
    if(!cache(f)){co.append(document.createElement('i'));const s=document.createElement('span');s.textContent=tr(f.c);co.append(s);if(f.q){const v=avance(f),m=f.q[Math.min(f.q.length-1,got(f))],b=document.createElement('b');b.textContent=got(f)>=f.q.length?fmt(v):fmt(Math.min(v,m))+' / '+fmt(m);co.append(b)}}
    el.f.querySelectorAll('button').forEach(b=>{const L=LB.FEATS.filter(f=>String(f.grp)===b.dataset.g),n=L.filter(lit).length,on=b.dataset.g===String(g),nm=tr(PG[b.dataset.g].n);b.setAttribute('aria-pressed',String(on));b.style.setProperty('--mc',PG[b.dataset.g].lis);b.querySelector('small').textContent=n+' / '+L.length;b.title=nm;b.setAttribute('aria-label',nm+', '+n+' / '+L.length)})}
  cv.addEventListener('click',e=>{if(!G)return;const b=G.b.find(b=>Math.abs(e.clientX-b.x)<Math.max(24,68*G.s)&&e.clientY>b.y-G.po&&e.clientY<b.y+122*G.s);if(b)choisit(b.f,true)});
  el.f.addEventListener('click',e=>{const b=e.target.closest('button');if(b)page(b.dataset.g,true)});
  addEventListener('keydown',e=>{if(!on)return;const L=liste(),i=L.findIndex(f=>f.id===sel);if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();choisit(L[(i+(e.key==='ArrowRight'?1:-1)+L.length)%L.length],true)}});
  addEventListener('resize',()=>{if(on)pose()});addEventListener('lb-feat',()=>{if(on){pose();texts()}});
  return{open(){on=true;page(g,true)},close(){on=false;cancelAnimationFrame(raf);raf=0;if(bg)bg.width=0;bg=null;cle='';cv.width=cv.height=1},layout(){pose()},texts,page,choisit,
    count:()=>({got:LB.FEATS.filter(lit).length,all:LB.FEATS.filter(f=>f.id!=='V-chimes').length})}};
/* ---------- la cloche en combat : même plaque, nouvelle cloche ---------- */
LB.feats.apercu=(f,W)=>{const P=PG[f.grp];return spCloche(P.C,true,f.g,P.lis,null,0,W)};
LB.feats.PG=PG;LB.feats.cloche=cloche;LB.feats.titre=titre}
