/* ---------- Boss de la P1 : les neuf égarés, de trois quarts, reliés par des racines (planche validée docs/planches/c3-boss-p1.html, 7 déc. 2026). Dessin seul : l'état vient de S (20-p1-logic.js). ---------- */
let X=null;
const TAU=6.2832,FOG=[30,58,44];let HZ=0;
const RN=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const beat=t=>Math.pow(.5+.5*Math.sin(t*Math.PI*2/.45),3);
/* brume : mélange de toute couleur vers le vert profond (profondeur des rangées) */
function mx(c){if(!HZ||!c)return c;let r,g,b,a=1,m;
  if(c[0]==='#'){const n=c.length===4?c.replace(/./g,(d,i)=>i?d+d:'#'):c;r=parseInt(n.slice(1,3),16);g=parseInt(n.slice(3,5),16);b=parseInt(n.slice(5,7),16)}
  else if((m=c.match(/rgba?\(([^)]+)\)/))){const p=m[1].split(',');r=+p[0];g=+p[1];b=+p[2];if(p.length>3)a=+p[3]}else return c;
  const h=HZ;return'rgba('+Math.round(r+(FOG[0]-r)*h)+','+Math.round(g+(FOG[1]-g)*h)+','+Math.round(b+(FOG[2]-b)*h)+','+a+')'}
function qp(p,f,s,w){X.beginPath();p.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.closePath();X.fillStyle=mx(f);X.fill();if(s){X.strokeStyle=mx(s);X.lineWidth=w||2;X.stroke()}}
function line(p,c,w){X.strokeStyle=mx(c);X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.beginPath();p.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.stroke()}
function glw(x,y,r,c0,c1){const g=X.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,c0);g.addColorStop(1,c1);X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,TAU);X.fill()}
function dt(x,y,r,c){X.fillStyle=mx(c);X.beginPath();X.arc(x,y,r,0,TAU);X.fill()}
function el(x,y,rx,ry,c,rot){X.fillStyle=mx(c);X.beginPath();X.ellipse(x,y,rx,ry,rot||0,0,TAU);X.fill()}
function bz(a,c,b,u){return[(1-u)*(1-u)*a[0]+2*(1-u)*u*c[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*c[1]+u*u*b[1]]}
function nr(a,c,b,u){const dx=2*(1-u)*(c[0]-a[0])+2*u*(b[0]-c[0]),dy=2*(1-u)*(c[1]-a[1])+2*u*(b[1]-c[1]),l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]}
function limb(a,c,b,w0,w1,f,rim){const N=14,P=[],Q=[];for(let i=0;i<=N;i++){const u=i/N,p=bz(a,c,b,u),n=nr(a,c,b,u),w=(w0+(w1-w0)*u)/2;P.push([p[0]+n[0]*w,p[1]+n[1]*w]);Q.push([p[0]-n[0]*w,p[1]-n[1]*w])}
  X.beginPath();P.concat(Q.slice().reverse()).forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.closePath();X.fillStyle=mx(f);X.fill();
  /* bouts arrondis : deux jointures de membre se fondent (disque au départ et à l'arrivée) au lieu de se couper net */
  if(w0>=8){const r0=w0/2;X.beginPath();X.arc(a[0],a[1],r0*.98,0,TAU);X.fill()}if(w1>=8){const r1=w1/2;X.beginPath();X.arc(b[0],b[1],r1*.98,0,TAU);X.fill()}
  if(rim)line(P,rim,Math.max(1,w0/10))}
function thorns(a,c,b,n,len,col){for(let i=1;i<=n;i++){const u=i/(n+1),p=bz(a,c,b,u),q=nr(a,c,b,u),s=i%2?1:-1;qp([[p[0],p[1]-2],[p[0]+q[0]*s*len,p[1]+q[1]*s*len-len*.3],[p[0]+3,p[1]+2]],col||'#6f8032')}}
function rib(P,w0,w1,f,rim){const L=P.length,A=[],B=[];for(let i=0;i<L;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(L-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(L-1))/2;A.push([P[i][0]-dy/l*w,P[i][1]+dx/l*w]);B.push([P[i][0]+dy/l*w,P[i][1]-dx/l*w])}
  X.beginPath();A.concat(B.reverse()).forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.closePath();X.fillStyle=mx(f);X.fill();if(rim)line(A,rim,1.6)}
const lerp=(a,b,u)=>a+(b-a)*u;
const CLOTH=[['#4a3b2a','#2b2116'],['#403449','#271e2f'],['#2d4641','#1a2b28'],['#59382c','#36201a'],['#47482e','#2b2c1a']];
const SKIN=['#85775c','#76846a','#8e8068'];
const RS0=[0,.25,0,.5,.1,0,.4,.15,.55],SZ=[1,1.04,.96,1.05,.98,1.03,.97,1.02,1];
const EYE='#d9ee7e';
/* ----- un égaré, de trois quarts, tourné vers la gauche (le Veilleur). Origine : le sol sous les pieds. 1 unité = 1 px à l'échelle 1 ----- */
function egareG(o){
  const t=o.t,k=o.k,b=o.beat,sw=Math.sin(t*1.1+k*1.7),cc=CLOTH[k%5],sk=SKIN[k%3],rg=o.rage||0,rs=o.raise||0,rc=o.reach||0,spk=(o.spk==null?1:o.spk)*(1+.45*rg),lie=o.lie||0;
  const lean=.17+RN(k+3)*.1+rc*.18-rs*.1+(o.bow||0), nod=b*(.05+.03*rg)+(o.nod||0);
  /* jambes et pieds : racines qui s'enfoncent dans le sol */
  limb([10,-80],[18,-46],[20,-3],24,16,'#120d08');
  limb([-8,-80],[-19,-46],[-15,-3],26,17,'#1e1710');
  for(let f=0;f<2;f++){const fx=f?20:-15;for(let j=0;j<3;j++){limb([fx,-4],[fx-12-j*6,2+j],[fx-28-j*8-(f?0:6),3+j*2],9-j,1,f?'#1a120b':'#2a1f13')}}
  X.save();X.translate(0,-80);X.rotate(-lean+sw*.012);
  /* bras de l'arrière */
  const hFar=[lerp(-56,-40,rs)-rc*70,lerp(-64,-176,rs)+sw*3+rc*8],eFar=[lerp(-8,-56,rs)-rc*30,lerp(-30,-112,rs)];
  limb([14,-80],[eFar[0]+10,eFar[1]-6],hFar,17,11,'#1a140d');claws(hFar,[-1,.35+rs*-.5],17,sk,.8);
  /* racines-bois dans le dos : épaisses, tordues, fourchues. C'est la silhouette qui menace */
  for(let i=0;i<4;i++){const u=i/3,a=[14-u*6,-38-u*40],sx=1+i*.12,
      e=[26+i*17*spk+Math.sin(t*1.5+i+k)*5*(1+rg),-100-(96+30*Math.sin(i*1.9+1))*spk],c=[a[0]+28+i*6,a[1]-70*spk+10];
    limb(a,c,e,24-i*2,2,i%2?'#1d170d':'#2b2315','rgba(185,207,90,'+(.32+.35*rg)+')');
    const f1=bz(a,c,e,.55),f2=bz(a,c,e,.78);
    limb(f1,[f1[0]-6,f1[1]-26*spk],[f1[0]-22*spk,f1[1]-56*spk],10,1.5,'#241c10','rgba(185,207,90,'+(.25+.3*rg)+')');
    limb(f2,[f2[0]+12,f2[1]-18*spk],[f2[0]+30*spk,f2[1]-44*spk],8,1.5,'#241c10');
    thorns(a,c,e,4,9);
    if(rg>.05||true)dt(e[0],e[1],2+3.5*rg,'rgba(235,255,150,'+(.35+.5*rg)+')')}
  /* torse : tunique déchirée, épaules larges */
  const hem=[];for(let i=0;i<=7;i++)hem.push([-28+i*8.6,4+(i%2?10+RN(k+i)*8:-2)]);
  qp([[-26,-88],[-6,-100],[14,-98],[34,-86],[38,-40]].concat(hem.slice().reverse()),cc[0],'#120d08',2);
  qp([[14,-98],[34,-86],[38,-40],[32,4],[8,2],[12,-40]],cc[1]);
  line([[34,-86],[38,-40],[32,4]],'rgba(185,207,90,'+(.45+.3*rg)+')',2);
  line([[-28,-8],[34,-12]],'#1a120a',5);line([[-22,-6],[-20,6]],'#2a1d10',2.5);
  line([[-18,-82],[-14,-44],[-20,-8]],'rgba(0,0,0,.3)',3);
  /* écorce qui gagne : épaulières et plaques sur le dos */
  qp([[6,-102],[34,-94],[46,-62],[26,-50],[4,-72]],'#2b2217','#3f3322',2);line([[6,-102],[34,-94],[46,-62]],'#86a63f',2.4);
  for(let q=0;q<4;q++)line([[12+q*7,-98+q*2],[14+q*7,-80+q*3]],'rgba(0,0,0,.35)',1.5);
  qp([[-26,-90],[-8,-102],[2,-92],[-10,-80]],'#2b2217','#3f3322',1.6);line([[-26,-90],[-8,-102]],'#6a8a38',1.8);
  qp([[18,-56],[38,-48],[36,-18],[18,-14],[12,-38]],'#241c12','#3a2e1c',2);line([[18,-56],[38,-48]],'#6a8a38',1.6);
  for(let i=0;i<3;i++){const y=-76+i*17;line([[-22,y],[-10,y+8+i*2],[-5,y+24]],'rgba(207,224,176,.5)',1.7);line([[-10,y+8],[0,y+4]],'rgba(207,224,176,.35)',1.2)}
  /* cou et tête, penchée en avant, bouche ouverte : elle fredonne */
  limb([-2,-96],[-12,-104],[-22,-108],22,16,sk);
  X.save();X.translate(-22,-108);X.scale(1.22,1.22);X.rotate(-.34-nod);
  dt(2,-14,19,'#16100a');
  qp([[-17,-8],[-14,-26],[-3,-36],[12,-32],[18,-16],[12,0],[-6,6]],sk,'#1a120a',1.6);
  X.fillStyle=mx('#17100a');X.beginPath();X.moveTo(-17,-12);X.quadraticCurveTo(-14,-40,4,-38);X.quadraticCurveTo(22,-36,20,-8);X.quadraticCurveTo(10,-22,-4,-26);X.quadraticCurveTo(-14,-24,-17,-12);X.fill();
  const mo=.25+.75*o.mouth;
  X.fillStyle='#0a0504';X.beginPath();X.ellipse(-8,-1,5.5,2+6*mo,0,0,TAU);X.fill();
  line([[-14,-16],[-6,-18]],'#120b06',2);
  line([[2,-30],[-2,-22],[0,-15]],'rgba(207,224,176,.6)',1.3);line([[8,-26],[4,-18]],'rgba(207,224,176,.45)',1.1);line([[-12,-9],[-14,0],[-10,4]],'rgba(207,224,176,.45)',1.1);
  if(k%3===0){limb([6,-36],[10,-46],[16,-58],6,1,'#2b2217');limb([0,-37],[0,-50],[-4,-60],5,1,'#2b2217')}
  const eg=(.55+.45*rg)*(o.eyes==null?1:o.eyes);
  X.save();X.globalCompositeOperation='screen';glw(-10,-13,26+14*rg,'rgba(185,207,90,'+.55*eg+')','rgba(185,207,90,0)');glw(4,-14,18+10*rg,'rgba(185,207,90,'+.38*eg+')','rgba(185,207,90,0)');X.restore();
  el(-10,-13,4.4,2.7,EYE,-.15);el(4,-14,3.1,2.3,EYE,-.1);
  X.restore();
  /* bras de devant : longs, aux doigts de racines */
  const hN=[lerp(-62,-44,rs)-rc*128,lerp(-28,-180,rs)+sw*4+rc*(-4)],eN=[lerp(-30,-70,rs)-rc*60,lerp(-46,-122,rs)+rc*(10)];
  limb([-20,-86],[eN[0]-8,eN[1]-14],eN,20,15,cc[0],'rgba(207,224,176,.18)');
  limb(eN,[lerp(eN[0],hN[0],.5),lerp(eN[1],hN[1],.5)+(rs?0:10)],hN,15,10,sk,'rgba(207,224,176,.25)');
  line([[eN[0]+2,eN[1]+3],[lerp(eN[0],hN[0],.5),lerp(eN[1],hN[1],.5)+6]],'rgba(207,224,176,.45)',1.4);
  claws(hN,[-1,.2+rs*-.6+rc*-.1],21,sk,1.1);
  X.restore();
  /* le signal : les racines des mains se tendent (dessinées par l'appelant) */
}
function claws(h,dir,len,col,sc){for(let j=0;j<5;j++){const a=Math.atan2(dir[1],dir[0])+(j-2)*.3,l=len*sc*(j===0||j===4?.78:1),e=[h[0]+Math.cos(a)*l*1.35,h[1]+Math.sin(a)*l*1.35],c=[h[0]+Math.cos(a)*l*.6,h[1]+Math.sin(a)*l*.6+5];limb(h,c,e,7.5*sc,1,col)}}

const SL=[
 {x:500,y:528,s:1.48},{x:735,y:534,s:1.36},{x:938,y:528,s:1.26},
 {x:610,y:494,s:1.1},{x:850,y:500,s:1.02},{x:720,y:474,s:.92},
 {x:815,y:458,s:.82},{x:915,y:450,s:.76},{x:660,y:462,s:.86}];
const clp=(v,a,b)=>v<a?a:v>b?b:v,ezo=u=>1-Math.pow(1-clp(u,0,1),3),pg=(T,a,b)=>clp((T-a)/(b-a),0,1);
/* ----- réseau de racines au sol : ils sont reliés, c'est un seul adversaire ----- */
function web(t,tellK,rg,aliveSet){
  const ids=aliveSet.slice().sort((a,b)=>SL[a].x-SL[b].x),links=[];
  for(let n=0;n<ids.length;n++){for(let m=n+1;m<ids.length;m++){const A=SL[ids[n]],B=SL[ids[m]],d=Math.hypot(A.x-B.x,(A.y-B.y)*2.4);if(d<190)links.push([A,B,ids[n]+ids[m]])}}
  for(const [A,B,seed] of links){const P=[],N=14,up=tellK*(34+RN(seed)*26);
    for(let i=0;i<=N;i++){const u=i/N,x=lerp(A.x-12,B.x-12,u),y=lerp(A.y,B.y,u)+2,arch=Math.sin(u*Math.PI);
      P.push([x,y-arch*up*(.7+.3*Math.sin(t*38+seed*3+i*.5)*(tellK>0?1:0))-Math.abs(Math.sin(u*7+seed))*3])}
    HZ=Math.max(0,(488-Math.min(A.y,B.y))/150)*.5;
    rib(P,10*(A.s+B.s)/2,3,'#2a2014','rgba(185,207,90,'+(.16+.26*tellK+.55*rg*(.6+.4*beat(t)))+')');HZ=0}
  /* racines libres qui partent du réseau vers la tour */
  for(const i of aliveSet){const S=SL[i];if(S.y>470)continue;const P=[];for(let j=0;j<=10;j++){const u=j/10;P.push([S.x+u*120,S.y+2-Math.sin(u*3.1)*(6+tellK*20)])}HZ=.35;rib(P,8,2,'#241a10','rgba(185,207,90,'+(.1+.3*rg)+')');HZ=0}
}
function puff(x,y,u,s){if(u<=0||u>=1)return;for(let i=0;i<6;i++){const a=i*1.05+RN(i)*2,d=u*(30+RN(i+4)*30)*s,sg=Math.cos(a)>0?1:-1;X.fillStyle='rgba(120,150,80,'+.35*(1-u)+')';X.beginPath();X.ellipse(x+Math.cos(a)*d,y-u*10*s-Math.abs(Math.sin(a))*d*.3,(6+u*10)*s,(3+u*5)*s,0,0,TAU);X.fill()}}
const SPORES=Array.from({length:46},(_,i)=>({x:380+RN(i)*580,y:RN(i+7)*430+60,v:6+RN(i+3)*14,p:i}));
