/* ---------- l'entrée de la Voix Creuse (planche docs/planches/c2-entree-voix.html, décision docs/decisions/2026-12-23-voix-animations.md) ----------
   Le Veilleur avance dans la salle ; une forme passe de miroir en miroir. Dix éclats quittent la salle et montent le grand miroir : on y voit la salle et le Veilleur.
   Elle arrive du fond, couvre son reflet, pose la main sur la glace, qui se fêle sous la paume, puis cède. Elle s'agrippe aux montants, se baisse, sort, se redresse.
   L'eau montre encore la gardienne qu'elle était, puis elle chante. Les instants sont dans EZ, les sons dans CSFX (87). Corps du combat (VO), prises communes avec 86-cine-voix-mort.js. */
const EV=(()=>{
const TAU=Math.PI*2,{ez,sg,piste,gerbe,ride}=MV,lp=(a,b,k)=>a+(b-a)*k,cl=v=>v<0?0:v>1?1:v,hz=VO.H;
const EZ={calme:[7.9,.9],marche:[-.2,1.45],passe:[.75,.125,.5],arche:[1.15,1.0],eclats:[1.5,.06,.75],fond:[2.95,.95],paume:[3.62,.36],fele:[4.0,.45],cede:4.5,prise:[4.42,.26],sort:[4.7,.75],lache:[5.3,.6],
  reflet:[5.75,.3,6.65,.3],onde:6.6,chant:[7.0,.3,8.0,.6],titre:6.85,fin:8.9};
/* le grand miroir : la glace de la baie. Son bord est celui de l'arche (arche(), plus bas), rentré de VB ; dix facettes autour d'un cœur décalé */
const MI={x:VPOS[0].x,y:GY-164},VB=5,COE=[-30,-22],BAIE={x:744,h:86,n:214,b:384,l:104},BV=[[0,.36],[.36,.74],[.74,1.35],[1.35,2],[2,2.5]],
  bv=s=>{const B=BAIE,l=B.l-VB,h=B.h+VB,q=1-s;if(s<=1)return[3*q*q*s*(l*.54)+3*q*s*s*(l*.98)+s*s*s*l,q*q*q*h+3*q*q*s*(h+12)+3*q*s*s*(h+54)+s*s*s*B.n];return s<=2?[l,lp(B.n,B.b-VB,s-1)]:[l*(5-2*s),B.b-VB]},
  bvD=(a,b,g)=>{const P=[],n=b>1&&a<1?9:a<1?7:1;for(let j=0;j<=n;j++){const p=bv(lp(a,b,j/n));P.push([BAIE.x+(g?-p[0]:p[0])-MI.x,p[1]-MI.y])}return g?P.reverse():P},
  BO=[...BV.map(v=>bvD(v[0],v[1],0)),...BV.slice().reverse().map(v=>bvD(v[0],v[1],1))],OG=BO.map(P=>P[0]);
const TON=[['#c4f0df','#5aa79f'],['#8fd3c3','#2f7478'],['#6f9fb4','#2c4a68'],['#4f8f98','#1c4a56'],['#3f7f88','#163f4b'],['#5f8fa6','#223c58'],['#5b78a4','#262f58'],['#6e88ae','#2d3d66'],['#86c6be','#2f6f74'],['#b4ead8','#4a938f']];
const FA=OG.map((a,i)=>{const b=OG[(i+1)%10],c=[(a[0]+b[0]+COE[0])/3,(a[1]+b[1]+COE[1])/3];const R=P=>P.map(q=>[q[0]-c[0],q[1]-c[1]]);return{a,b,c,p:R([a,b,COE]),bo:R(BO[i]),P:R([...BO[i],COE])}});
const TOUR=BO.flatMap(P=>P.slice(1)),trace=c=>{TOUR.forEach((p,i)=>i?c.lineTo(MI.x+p[0],MI.y+p[1]):c.moveTo(MI.x+p[0],MI.y+p[1]));c.closePath()},tour=c=>{c.beginPath();trace(c)};
const poly=(c,P)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()};
/* ---- pose de la Voix ---- */
const K={bg:piste([[4.4,0],[5.4,.2],[6.0,.06],[6.9,-.1],[7.2,.62],[7.8,.55],[8.7,0]]),bd:piste([[4.4,0],[5.4,-.2],[6.0,0],[6.9,.1],[7.2,-1.0],[7.8,-.85],[8.7,0]]),
  serre:piste([[2.5,-.3],[3.6,-.3],[3.95,1.0],[4.3,1.1],[4.45,1.2],[5.3,1.35],[5.9,.2],[6.9,-.3],[7.2,1.2],[7.8,.9],[8.7,0]]),
  tete:piste([[2.5,.12],[3.4,-.10],[3.9,-.20],[4.42,-.05],[4.62,-.38],[5.05,-.36],[5.6,.05],[6.1,-.26],[6.65,-.22],[6.95,-.12],[7.2,.24],[7.8,.18],[8.7,0]]),
  buste:piste([[2.5,.03],[3.5,-.02],[3.95,-.07],[4.42,.05],[4.66,-.20],[5.05,-.19],[5.6,.02],[6.1,-.06],[6.95,-.07],[7.2,.09],[7.8,.06],[8.7,0]]),
  x:piste([[2.5,16],[3.2,-9],[3.8,0],[4.42,5],[4.66,-14],[5.1,-20],[5.7,-3],[6.6,0],[7.2,5],[8.6,0]]),
  y:piste([[2.5,0],[3.8,6],[4.4,2],[4.66,34],[5.1,30],[5.7,-4],[6.2,2],[6.95,8],[7.22,-12],[7.8,-7],[8.6,0]]),
  vent:piste([[2.5,.35],[3.5,.1],[4.45,.2],[4.6,1.1],[5.4,.6],[6.1,.12],[6.95,.2],[7.2,1.5],[7.9,.9],[8.75,0]])};
const PAS=t=>{const u=sg(t,...EZ.fond);return Math.sin(u*Math.PI*3)};   /* trois balancements : elle marche dans la glace */
const PAU=[-72,-30];
function pose(t){const P={mains:false};for(const k in K)P[k]=K[k](t);
  P.x+=PAS(t)*5;P.buste+=PAS(t)*.022;const ch=ez(sg(t,EZ.chant[0],EZ.chant[1]))*(1-ez(sg(t,EZ.chant[2],EZ.chant[3])));P.chant=ch;P.choc=.9*ch+.5*ez(sg(t,EZ.cede,.1))*(1-ez(sg(t,EZ.cede+.2,.8)));
  const m=ez(sg(t,...EZ.paume)),pr=ez(sg(t,...EZ.prise)),lz=1-ez(sg(t,...EZ.lache)),po=t>EZ.fele[0]&&t<EZ.cede?1.4*Math.sin(t*70)*sg(t,...EZ.fele):0;
  /* prises : la paume sur la glace, puis les montants (repère du corps : la prise reste sur le montant pendant que le corps avance) */
  const kx=P.x/.95,ky=P.y/.95,GA=[-86-kx,-8-ky],DR=[88-kx,6-ky];
  P.cib=[[lp(lp(-40,PAU[0]+po,m),GA[0],pr),lp(lp(34,PAU[1],m),GA[1],pr),Math.max(.9*(t<4.4?1:0),pr)*(t<EZ.lache[0]?1:lz),lp(lp(-2.2,-1.45,m),-2.75,pr)],
    [lp(46,DR[0],pr),lp(38,DR[1],pr),Math.max(.9*(t<4.4?1:0),pr)*(t<EZ.lache[0]+.12?1:1-ez(sg(t,EZ.lache[0]+.12,.6))),lp(1.2,-.3,pr)]];
  for(const Z of P.cib)Z[4]=Z[2];
  P.devant=t>EZ.cede-.1&&t<EZ.lache[0]+.35;
  /* paupière : elle s'ouvre quand la paume se pose ; elle regarde l'eau, puis le Veilleur */
  P.ferme=lp(.18,1,ez(sg(t,3.6,.3)))*(1-.5*ch);const e=ez(sg(t,5.75,.3))*(1-ez(sg(t,6.6,.3)));P.voir=t<8.4?[lp(-6,-2,e),lp(2,9,e)]:null;return P}
/* taille et pied : du fond du miroir jusqu'à la salle */
const prof=t=>{const u=sg(t,...EZ.fond),s=lp(.72,.86,u),k=ez(sg(t,...EZ.sort));return{s:lp(s,1,k),y:lp(lp(GY-18,GY-8,u),GY,k)}};
const monde=(t,q)=>{const P=pose(t),f=prof(t),vy=VPOS[0].y;return{x:MI.x+(P.x+q[0]*.95)*f.s,y:f.y+(vy+P.y-6+q[1]*.95-GY)*f.s}};
const PALM=()=>PALM.v||(PALM.v=(q=>[q.x+3,q.y-20])(monde(4.0,PAU)));
/* ---- les miroirs de la salle : allumés l'un après l'autre par la lanterne, une forme passe dedans ---- */
const ORD=SHARDS.map((s,i)=>i).sort((a,b)=>SHARDS[a].x-SHARDS[b].x),RG=[];ORD.forEach((i,r)=>RG[i]=r);
const quand=i=>EZ.passe[0]+RG[i]*EZ.passe[1]*.8;
function eclaire(i,t){const u=t-quand(i),a=ez(sg(t,quand(i),.22)),b=1-.72*ez(sg(t,quand(i)+.55,.8)),c=.62*Math.exp(-Math.pow((t-7.25-(15-RG[i])*.03)/.22,2));return{on:Math.max(.10,a*b,c),off:0,u}}
function passante(s,st){const u=st.u/EZ.passe[2];if(u<=0||u>=1)return;const c=ctx,F=RPR.P,x=lp(-1.15,1.15,u)*s;c.save();c.beginPath();F.forEach((p,i)=>i?c.lineTo(p[0]*s,p[1]*s):c.moveTo(p[0]*s,p[1]*s));c.closePath();c.clip();
  c.fillStyle='rgba(196,246,230,.62)';c.fillRect(-2*s,-2*s,4*s,4*s);c.fillStyle='#2a1650';c.beginPath();c.moveTo(x-.10*s,-.95*s);c.bezierCurveTo(x+.28*s,-.62*s,x+.34*s,-.1*s,x+.62*s,1.2*s);c.lineTo(x-.62*s,1.2*s);c.bezierCurveTo(x-.40*s,.1*s,x-.36*s,-.5*s,x-.10*s,-.95*s);c.fill();
  c.fillStyle='#8f78d2';c.beginPath();c.ellipse(x,-.28*s,.17*s,.21*s,0,0,TAU);c.fill();c.fillStyle='#dff6ff';c.beginPath();c.ellipse(x,-.27*s,.11*s,.05*s,0,0,TAU);c.fill();c.restore()}
/* la même forme, plus grande, glisse dans la verrière du fond et regarde le Veilleur */
function arche(c){c.beginPath();c.moveTo(640,384);c.lineTo(640,214);c.bezierCurveTo(642,140,690,98,744,86);c.bezierCurveTo(800,98,846,140,848,214);c.lineTo(848,384);c.closePath()}
function fantome(t){const u=sg(t,...EZ.arche);if(u<=0||u>=1)return;const c=ctx,x=lp(596,900,u),a=Math.sin(Math.PI*u);c.save();arche(c);c.clip();c.globalAlpha=.9*Math.min(1,a*1.6);VO.gl(c,x-6,216,120,'150,232,214',.5);c.save();c.translate(x,384+3*Math.sin(u*14));c.scale(.70,.70);c.translate(-VPOS[0].x,-GY);
  S.vPose={bg:-.9,bd:.5,serre:-.6,tete:-.12+.3*u,buste:.10,x:0,y:0,vent:1.1,chant:0,choc:0,mains:false,ferme:1,voir:[-6,3],cib:[[-44,-20,1,-2.4,1],[40,30,1,1.1,1]]};drawVoice(0,1,0,0);S.vPose=null;c.restore();c.globalAlpha=1;c.fillStyle='rgba(16,58,66,.52)';c.fillRect(630,80,230,310);
  c.fillStyle='rgba(214,255,244,.10)';for(const z of[0,70]){c.beginPath();c.moveTo(650+z,390);c.lineTo(690+z,390);c.lineTo(800+z,80);c.lineTo(770+z,80);c.closePath();c.fill()}c.restore()}
/* ---- une facette : verre peint, dégradé de la lumière, filet clair d'un côté, ombre de l'autre ---- */
function facette(c,i,al,plein){const f=FA[i],p=f.p;c.save();c.globalAlpha*=al;poly(c,f.P);const g=c.createLinearGradient(p[0][0],p[0][1],p[2][0]*.6+p[1][0]*.4,p[2][1]*.6+p[1][1]*.4);g.addColorStop(0,TON[i][0]);g.addColorStop(1,TON[i][1]);
  const o=c.globalAlpha;c.globalAlpha=o*plein;c.fillStyle=g;c.fill();c.save();c.clip();c.fillStyle='rgba(236,255,248,.30)';for(const[z,w]of[[-.32,.16],[.02,.05]]){const L=130;c.beginPath();c.moveTo(z*L-20,L);c.lineTo((z+w)*L-20,L);c.lineTo((z+w)*L+46,-L);c.lineTo(z*L+46,-L);c.closePath();c.fill()}c.restore();c.globalAlpha=o;
  c.lineJoin='round';c.lineCap='round';c.strokeStyle='rgba(6,24,34,.55)';c.lineWidth=1.3;c.beginPath();c.moveTo(p[1][0],p[1][1]);c.lineTo(p[2][0],p[2][1]);c.lineTo(p[0][0],p[0][1]);c.stroke();/* le chant de la glace ne brille que pendant le vol : posée, elle entre dans la pierre */if(plein>.2){c.globalAlpha=o*cl((plein-.2)/.6);c.strokeStyle='rgba(226,255,246,.92)';c.lineWidth=2;c.beginPath();f.bo.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}c.restore()}
/* les éclats arrivent en arc, tournent sur eux-mêmes, et se posent avec un petit rebond ; en se posant ils deviennent clairs : on voit au travers */
const arr=i=>{const E=EZ.eclats;return E[0]+[5,3,7,1,6,0,8,2,9,4][i]*E[1]};
const pose1=(t,i)=>sg(t,arr(i),EZ.eclats[2]);
function vol(t){for(let i=0;i<10;i++){const u=pose1(t,i);if(u<=0||t>=EZ.cede)continue;const f=FA[i],tx=MI.x+f.c[0],ty=MI.y+f.c[1];
    if(u<1){const q=shardPos(i),e=u*u*(3-2*u),mx=(q.x+tx)/2+(ty-q.y)*.35,my=Math.min(q.y,ty)-70-50*hz(i,3),x=(1-e)*(1-e)*q.x+2*e*(1-e)*mx+e*e*tx,y=(1-e)*(1-e)*q.y+2*e*(1-e)*my+e*e*ty,w=1-e;
      for(let j=3;j>=0;j--){const e2=Math.max(0,e-j*.035),X=(1-e2)*(1-e2)*q.x+2*e2*(1-e2)*mx+e2*e2*tx,Y=(1-e2)*(1-e2)*q.y+2*e2*(1-e2)*my+e2*e2*ty;ctx.save();ctx.translate(j?X:x,j?Y:y);ctx.rotate(w*w*(i%2?2.6:-2.3));ctx.scale(lp(.28,1,e)*(1-.72*Math.abs(Math.sin(w*Math.PI*2.2))),lp(.28,1,e));if(j){ctx.globalAlpha=.10*Math.min(1,u*5);poly(ctx,f.p);ctx.fillStyle=TON[i][0];ctx.fill()}else facette(ctx,i,Math.min(1,u*5),1);ctx.restore()}}
    else{const v=t-arr(i)-EZ.eclats[2],b=1+.05*Math.exp(-v*9)*Math.cos(v*30),cl0=lp(1,.16,ez((v-.1)/.38));ctx.save();ctx.translate(tx,ty);ctx.scale(b,b);facette(ctx,i,1,cl0);
      if(v<.3){ctx.globalAlpha=.55*(1-v/.3);poly(ctx,f.P);ctx.fillStyle='#e9fff7';ctx.fill()}ctx.restore()}}}
/* ---- l'autre côté : la salle renversée, plus profonde, et le Veilleur, petit, dans sa lumière d'or ---- */

/* ce que montre la glace : 0 le Veilleur, 1 la femme que la Voix était (GARD), 2 la Voix. Les morceaux du miroir basculent un par un d'une image à la suivante (TOUR_).
   M : le temps de la scène, en secondes vraies ; pendant les bascules, le temps des gestes (t) coule au ralenti (tm) */
const TOUR_=[[3.7,.036,.36,[1,0,9,8,7,6,5,4,3,2]],[5.4,.036,.36,[8,9,0,7,1,6,2,5,3,4]]];let M=0;   /* départ, écart, durée, ordre : d'abord en tournant autour du cœur, puis depuis le visage de la femme */
const bascule=(n,i)=>{const[a,e,d,o]=TOUR_[n];return sg(M,a+o.indexOf(i)*e,d)},finTour=n=>TOUR_[n][0]+9*TOUR_[n][1]+TOUR_[n][2];
function interieur(c){
  let g=c.createLinearGradient(0,MI.y-190,0,GY);g.addColorStop(0,'#0d2f3a');g.addColorStop(.55,'#0a1c30');g.addColorStop(.72,'#12384a');g.addColorStop(1,'#06131f');c.fillStyle=g;c.fillRect(MI.x-120,MI.y-200,240,420);
  /* arches en enfilade, dalles qui fuient */
  for(let i=0;i<4;i++){const s=1-.2*i,y=lp(GY,GY-66,i/4+.1),w=74*s,h=250*s;c.strokeStyle=`rgba(${70+i*22},${140+i*20},${150+i*14},${.55-.07*i})`;c.lineWidth=7*s;c.beginPath();c.moveTo(MI.x-w,y);c.lineTo(MI.x-w,y-h*.6);c.quadraticCurveTo(MI.x-w*.9,y-h*.92,MI.x,y-h);c.quadraticCurveTo(MI.x+w*.9,y-h*.92,MI.x+w,y-h*.6);c.lineTo(MI.x+w,y);c.stroke()}
  c.strokeStyle='rgba(120,206,200,.22)';c.lineWidth=1.2;for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(MI.x+i*8,GY-66);c.lineTo(MI.x+i*40,GY);c.stroke()}for(let i=1;i<6;i++){const y=GY-66+66*(i/6)**1.8;c.beginPath();c.moveTo(MI.x-120,y);c.lineTo(MI.x+120,y);c.stroke()}}
const DX=BAIE.x-MI.x,DY=BAIE.b-GY-2;
/* une image entière dans le repère de la salle : la pièce, puis la figure */
function image(c,n,t){c.save();c.translate(DX,DY);interieur(c);
  if(n===0){const l=1-.85*ez(sg(M,TOUR_[0][0]-.35,.6)),x=MI.x-26,y=GY-34,s=.56;VO.gl(c,x+22,y-94,92,'255,196,110',.85*l);c.save();c.translate(x,y);c.scale(-s,s);LB.drawWatcher(c,0,0,'idle',rt,{lamp:l,breath:true,anim:false});c.restore();c.fillStyle='rgba(12,44,62,.16)';c.fillRect(MI.x-120,MI.y-200,240,420)}
  /* triste, la main sur le cœur ; elle relève les yeux, puis la Voix prend sa place, visage sur visage */
  if(n===1){const h=monde(t,[-3,-92]),y=prof(t).y-8-DY,z=(y+DY-h.y)/155,x=h.x+12*z-DX,e=ez(sg(M,4.75,.45));VO.gl(c,x,y-120,120,'150,232,214',.5);GARD.dessine(c,x,y,z,z,{t:rt,tend:0,tete:lp(-.24,-.12,e),ouvre:lp(.3,.85,e)});c.fillStyle='rgba(12,44,62,.14)';c.fillRect(MI.x-120,MI.y-200,240,420)}
  c.restore();if(n===2){corps(t,1);voile(c,t)}}
const CO=[null,null];/* une image cuite par figure et par peinture, le temps d'une bascule : un morceau ne coûte qu'une copie */
const RX=MI.x-125,RY=MI.y-190,RW=250,RH=320;
function cuite(j,n,t){const k=ctx.canvas.width/W*1.7;if(!CO[j]||Math.abs(CO[j].k-k)>.01){CO[j]=LB.cacheLayer(RW,RH,()=>{},{k});CO[j].k=k}const im=CO[j],x=im.getContext('2d'),g=ctx,q=im.width/RW;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,im.width,im.height);x.setTransform(q,0,0,q,-RX*q,-RY*q);ctx=x;try{image(x,n,t)}finally{ctx=g}return im}
const enTour=()=>TOUR_.findIndex((q,n)=>M>=q[0]&&M<finTour(n));
function dedans(t){const c=ctx,f=1-ez(sg(t,5.35,.7));if(f<=0||pose1(t,3)<1)return;const n=enTour();
  c.save();if(n<0){c.beginPath();for(let i=0;i<10;i++)if(pose1(t,i)>=1)secteur(c,i);c.clip();c.globalAlpha=f;if(M<finTour(1))image(c,M<TOUR_[0][0]?0:1,t);else{c.translate(DX,DY);interieur(c)}c.restore();return}
  const A=cuite(0,n,t),B=cuite(1,n+1,t),pose=im=>c.drawImage(im,RX,RY,RW,RH);tour(c);c.fillStyle='#0a1f2a';c.fill();c.clip();
  for(const[im,v]of[[A,0],[B,1]]){let k=0;c.save();c.beginPath();for(let i=0;i<10;i++)if(bascule(n,i)===v){secteur(c,i);k++}if(k){c.clip();pose(im)}c.restore()}
  for(let i=0;i<10;i++){const u=bascule(n,i);if(u<=0||u>=1)continue;/* le morceau pivote sur son axe, du cœur vers le bord : il s'amincit, montre sa tranche, puis son autre face */
    const F=FA[i],e=u*u*(3-2*u),co=Math.cos(Math.PI*e),z=Math.max(.035,Math.abs(co)),an=Math.atan2((F.a[1]+F.b[1])/2-COE[1],(F.a[0]+F.b[0])/2-COE[0]),x=MI.x+F.c[0],y=MI.y+F.c[1],lu=1-Math.abs(co);
    c.save();c.translate(x,y);c.rotate(an);c.scale(1,z);c.rotate(-an);poly(c,F.P);c.save();c.clip();c.translate(-x,-y);pose(co>0?A:B);c.fillStyle=co>0?`rgba(3,14,24,${.55*lu})`:`rgba(${n?'206,190,255':'214,255,244'},${.75*lu})`;c.fillRect(RX,RY,RW,RH);c.restore();
    c.lineJoin='round';c.strokeStyle=n?'#d8ccff':'#dffff4';c.globalAlpha=.35+.6*lu;c.lineWidth=1.600;c.stroke();c.restore()}
  c.restore()}
const secteur=(c,i)=>{const F=FA[i];F.P.forEach((q,j)=>c[j?'lineTo':'moveTo'](MI.x+F.c[0]+q[0],MI.y+F.c[1]+q[1]));c.closePath()};
/* l'épaisseur : la glace est prise dans la pierre. L'arche lui fait de l'ombre en haut et à gauche, son biseau suit la courbe, clair du côté de la lanterne */
function biseau(t){if(t>=EZ.cede)return;const c=ctx;let n=0;c.save();c.beginPath();for(let i=0;i<10;i++)if(pose1(t,i)>=1){secteur(c,i);n++}if(n){c.clip();c.lineJoin='round';
  c.save();c.translate(7,9);for(const[w,a]of[[26,.2],[16,.26]]){tour(c);c.strokeStyle=`rgba(3,16,24,${a})`;c.lineWidth=w;c.stroke()}c.restore();
  const g=c.createLinearGradient(BAIE.x-BAIE.l,0,BAIE.x+BAIE.l,0);g.addColorStop(0,'#7fc0b2');g.addColorStop(.3,'#3d7f80');g.addColorStop(1,'#1c4a54');tour(c);c.strokeStyle='#06181f';c.lineWidth=17;c.stroke();c.strokeStyle=g;c.lineWidth=14;c.stroke();c.strokeStyle='rgba(4,18,26,.8)';c.lineWidth=3.4;c.stroke();
  /* le reflet court sur le biseau */tour(c);c.setLineDash([46,90,22,140]);c.lineDashOffset=-60;c.strokeStyle='rgba(226,255,246,.5)';c.lineWidth=8;c.stroke();c.setLineDash([]);tour(c);c.strokeStyle=g;c.lineWidth=5;c.stroke()}c.restore()}
/* ---- la fêlure part de la paume ---- */
const FEL=[-2.75,-2.0,-1.25,-.45,.3,1.05,1.75,2.55].map((a,i)=>{const P=[[13*Math.cos(a),(9+9*hz(i,19))*Math.sin(a)]],l=[92,120,150,130,120,150,140,70][i];for(let j=1;j<6;j++){const u=j/5,d=a+(hz(i,j+20)-.5)*.55*(j>1);P.push([Math.cos(d)*(12+l*u),Math.sin(d)*(12+l*u)])}return P});
function felure(t){const u=sg(t,...EZ.fele);if(t<EZ.fele[0]||t>=EZ.cede)return;const[x,y]=PALM(),c=ctx;c.save();tour(c);c.clip();c.translate(x,y);c.lineCap='round';c.lineJoin='round';
  /* par à-coups : trois poussées */const q=u<.33?.32*ez(u/.12):u<.66?.32+.33*ez((u-.33)/.12):.65+.35*ez((u-.66)/.12);
  /* des fentes dans le verre (LB.fx.fente) : le vide, l'épaisseur du verre, l'arête qui prend la lumière ; plus larges sous la paume, elles s'affinent */
  const FT=['#04101a','#4f7f8c','#effffa'],fend=(P,k,l,sd)=>{const n=P.length-1,m=n*cl(k),e=Math.floor(m),L=P.slice(0,e+1);if(e<n)L.push([lp(P[e][0],P[e+1][0],m-e),lp(P[e][1],P[e+1][1],m-e)]);if(m>.05)LB.fx.fente(c,L,(j,v)=>l*Math.pow(1-v,.8)+.15,FT,sd,1)};
  FEL.forEach((P,i)=>{const n=q*5;fend(P,q,2.7,i+3);for(let j=1;j<5;j++){if(n<=j)continue;const a=Math.atan2(P[j][1],P[j][0])+(j%2?.8:-.8),l=14+20*hz(i,j+40),B=[P[j],[P[j][0]+Math.cos(a)*l*.5,P[j][1]+Math.sin(a)*l*.5],[P[j][0]+Math.cos(a+.3)*l,P[j][1]+Math.sin(a+.3)*l]];fend(B,n-j,1.3,i*5+j)}
    if(i%2&&n>2.5){const A=P[2],B=FEL[(i+1)%8][2];fend([A,[(A[0]+B[0])/2*1.06,(A[1]+B[1])/2*1.06],B],(n-2.5)/1.2,1.2,i+60)}});
  c.restore();VO.gl(c,x,y,30+50*q,'170,120,255',.26*q)}
/* ---- la glace cède : les facettes se brisent en morceaux qui partent de la paume, tournent et tombent dans l'eau ---- */
const MOR=[];FA.forEach((f,i)=>{const A=f.a,B=f.b,C=COE,m=(p,q,k)=>[lp(p[0],q[0],k),lp(p[1],q[1],k)],k1=.35+.3*hz(i,1),k2=.35+.3*hz(i,2),k3=.4+.2*hz(i,4),ab=m(A,B,k1),bc=m(B,C,k2),ca=m(C,A,k3);
  for(const[P,j]of[[[A,ab,ca],0],[[ab,B,bc],1],[[ab,bc,ca],2],[[ca,bc,C],3]]){const x=(P[0][0]+P[1][0]+P[2][0])/3,y=(P[0][1]+P[1][1]+P[2][1])/3;MOR.push({P:P.map(q=>[q[0]-x,q[1]-y]),x,y,i,j,bord:j<2,k:i*4+j})}});
function initMor(){const[px,py]=PALM();for(const q of MOR){const dx=MI.x+q.x-px,dy=MI.y+q.y-py,d=Math.hypot(dx,dy)||1,tard=q.bord&&hz(q.k,7)>.45;q.t=tard?EZ.lache[0]-.05+.5*hz(q.k,8):EZ.cede+d/2600;const v=tard?18:(230+260*hz(q.k,9))*(1-d/520);
    q.vx=dx/d*v+(tard?0:-46*hz(q.k,10));q.vy=tard?0:dy/d*v*.75-70;q.w=(hz(q.k,11)-.5)*(tard?4:9);q.f=3+7*hz(q.k,12);q.tard=tard;q.yf=GY+4+34*hz(q.k,13);q.s=tard?1:lp(1,1.3,hz(q.k,14))}MOR.ok=1}
function morceaux(t,av){if(t<EZ.cede)return;if(!MOR.ok)initMor();const c=ctx;for(const q of MOR){if((!q.tard&&(q.k*7)%10<4)!==av)continue;const u=t-q.t,X=v=>MI.x+q.x+q.vx*(1-Math.exp(-1.3*v))/1.3,Y=v=>MI.y+q.y+q.vy*v+(q.tard?450:560)*v*v;
    if(q.tf==null){let T=0;while(Y(T)<q.yf&&T<3)T+=.008;q.tf=T}
    if(u<q.tf){const v=Math.max(0,u),fl=Math.cos(q.f*v);c.save();c.translate(X(v),Y(v));c.rotate(q.w*v);const z=lp(1,q.s,cl(v*2));c.scale(z*(Math.abs(fl)*.8+.2),z);{const G=[0,1].map(k=>q.P.reduce((s,p)=>s+p[k],0)/q.P.length),a=TON[q.i],n=q.P.length,ep=5*(1-Math.abs(fl))+2;
      /* la tranche, puis des pans qui prennent chacun leur lumière */c.globalAlpha=q.tard?.5:lp(.35,.74,cl(v*5))/* du verre : on voit la salle au travers */;c.save();c.translate(ep*.8,ep);poly(c,q.P);c.fillStyle='#160d30';c.fill();c.restore();
      const lum=fl>0?a[q.j%2?0:1]:'#6c62a6';for(let i=0;i<n;i++){const A=q.P[i],B=q.P[(i+1)%n];c.fillStyle=lum;c.beginPath();c.moveTo(G[0],G[1]);c.lineTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.closePath();c.fill();const k=hz(q.k*3+i,17)+.35*Math.sin(q.w*v*2+i*2);c.fillStyle=k>.55?'rgba(214,240,250,'+cl(.8*(k-.3))+')':'rgba(24,14,60,'+cl(.42*(.6-k))+')';c.fill()}
      /* un reflet glisse sur la face, l'arête n'accroche que par endroits */c.save();poly(c,q.P);c.clip();const g0=G[0]+60*Math.sin(q.w*v+q.k);c.fillStyle='rgba(236,250,255,.42)';c.beginPath();c.moveTo(g0-12,-200);c.lineTo(g0+8,-200);c.lineTo(g0-52,200);c.lineTo(g0-72,200);c.closePath();c.fill();c.restore();
      const A=q.P[0],B=q.P[1],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1;c.fillStyle='#e6fff6';c.beginPath();c.moveTo(A[0]+dx*.08,A[1]+dy*.08);c.lineTo(A[0]+dx*.4-dy/L*1.6,A[1]+dy*.4+dx/L*1.6);c.lineTo(A[0]+dx*.8,A[1]+dy*.8);c.closePath();c.fill()}c.restore()}
    else{const w=u-q.tf,x=X(q.tf);if(w<.38)gerbe(x,q.yf,w/.38,13+q.j*3,15+12*hz(q.k,15),q.k,q.k%3>0);ride(x,w/1.1,34+20*hz(q.k,16),.5,q.yf)}}}
/* poussière de verre et souffle violet au moment où la glace cède */
function eclat(t){const u=(t-EZ.cede)/.9;if(u<=0||u>=1)return;const[x,y]=PALM(),e=1-(1-u)**3,c=ctx;VO.gl(c,x,y,90+190*e,'176,130,255',.5*(1-u)**2);c.save();for(let i=0;i<30;i++){const a=i*2.4+hz(i,31),d=(60+230*hz(i,32))*e;c.globalAlpha=(1-u)*.9;c.fillStyle=i%3?'#d9fff2':'#d9c4ff';c.beginPath();c.ellipse(x+Math.cos(a)*d-20*e,y+Math.sin(a)*d*.8+150*u*u,1+1.6*hz(i,33),1+1.6*hz(i,33),0,0,TAU);c.fill()}c.restore()}
/* ---- la Voix ---- */
const corps=(t,al)=>{const c=ctx,f=prof(t);c.globalAlpha=al;c.save();c.translate(MI.x,f.y);c.scale(f.s,f.s);c.translate(-VPOS[0].x,-GY);S.vPose=pose(t);drawVoice(0,1,0,0);S.vPose=null;c.restore();c.globalAlpha=1};
/* la profondeur la voile de vert sombre, de moins en moins */
const voile=(c,t)=>{const v=.34*(1-sg(t,...EZ.fond))+.10;c.fillStyle=`rgba(12,44,58,${v})`;c.fillRect(MI.x-120,MI.y-200,240,420)};
function voix(t){if(M<finTour(1))return;const P=pose(t),c=ctx,k=ez(sg(t,EZ.cede,.62));
  if(t>EZ.cede+.2){const o=.5*ez(sg(t,EZ.cede+.2,.5));c.save();c.globalAlpha=o;c.fillStyle='#04121c';c.beginPath();c.ellipse(MI.x+P.x,GY+3,82,7,0,0,TAU);c.fill();c.restore()}
  const seuil=BAIE.b-VB;
  c.save();if(k<1){/* hors de la glace : d'abord ce qui dépasse devant (tête, mains), puis tout */
    if(t<EZ.cede){tour(c);c.clip()}else{c.beginPath();c.rect(0,0,W,seuil);c.clip();const h=monde(t,[-3,-60]);c.beginPath();trace(c);const R=112+300*k;c.moveTo(h.x+R,h.y);c.ellipse(h.x,h.y,R,R,0,0,TAU);c.clip()}}
  corps(t,1);c.restore();
  /* le bas de la robe passe le seuil en fondu : ni arc de coupe, ni apparition d'un coup */
  const o=k<1?ez(sg(t,EZ.cede,.22)):0;if(o>0){c.save();c.beginPath();c.rect(0,seuil,W,H-seuil);c.clip();corps(t,o);c.restore()}
  if(t<EZ.cede)voile(c,t)}
/* buée autour de la paume : la glace blanchit sous la main */
function buee(t){const a=ez(sg(t,3.8,.3))*(1-ez(sg(t,4.35,.12)));if(a<=0)return;const[x,y]=PALM();VO.gl(ctx,x,y,34,'214,255,244',.5*a)}
/* ---- le chant : ondes larges, l'eau se creuse, la cape du Veilleur claque ---- */
function chant(t){const u=(t-EZ.chant[0]-.12)/1.5;if(u<=0||u>=1)return;const f=monde(t,[-4,-96]),c=ctx;c.save();c.lineCap='round';for(let i=0;i<4;i++){const q=u*1.5-i*.17;if(q<=0||q>=1)continue;const R=50+470*(1-(1-q)**2),a=(1-q)**1.4;c.globalAlpha=a*.8;for(const s of[Math.PI,0])LB.matiere.cri(c,f.x+(s?-1:1)*R*.72,f.y,s,R*(s?.62:.42),R*.24,(9+16*q)*(1-q*.5),t,'c2violet',i*2+(s?0:1))}
  c.restore();VO.gl(c,f.x,f.y,150,'176,130,255',.30*Math.sin(Math.PI*Math.min(1,u*1.3)));for(let i=0;i<3;i++)ride(MI.x-10,u*1.25-i*.16,430,.55,GY+16)}
/* ---- le Veilleur : trois pas, il s'arrête, lève la lanterne ; il suit la forme, recule d'un pas quand la glace cède, tient contre le chant ---- */
const VX=piste([[-.2,-128],[1.25,0],[4.5,0],[4.85,-15],[5.6,-15],[6.4,0],[7.05,0],[7.35,-10],[8.6,0]]),
  VA_=piste([[1.0,-1.42],[1.7,-1.62],[2.9,-1.66],[4.4,-1.60],[4.62,-1.12],[5.2,-1.18],[6.2,-1.42],[6.95,-1.40],[7.2,-1.05],[7.9,-1.12],[8.7,-1.42]]),VL=piste([[1.0,0],[1.7,-.03],[3.4,.03],[4.4,.04],[4.62,-.10],[5.4,-.04],[6.2,.03],[6.9,.02],[7.2,.13],[7.9,.10],[8.7,0]]);
function heros(t){S.heroDX=VX(t);const v=(VX(t+.02)-VX(t-.02))/.04;S.heroVit=Math.abs(v)>8&&t<1.3?v:0;S.heroPose=S.heroVit?null:{staffA:VA_(t),lean:VL(t)};
  const c=t-EZ.cede,s=t-EZ.chant[0]-.25;S.heroAnim=s>0&&s<1.6?{cape:.5*Math.exp(-1.6*s)+.10*Math.sin(s*17)*Math.exp(-1.5*s),capeUp:.3*Math.exp(-2*s),vent:1.2+3*Math.exp(-1.6*s),lampe:.25*Math.cos(s*9)*Math.exp(-1.8*s),tete:.10*Math.exp(-2*s)}:c>0&&c<1.4?{cape:.4*Math.exp(-2.6*c),capeUp:.2*Math.exp(-3*c),vent:1.2+2.4*Math.exp(-2.4*c),lampe:-.3*Math.cos(c*10)*Math.exp(-2.6*c),tete:-.10*Math.exp(-3*c)}:t>1.2&&t<4.5?{tete:-.08*ez(sg(t,1.3,.5))}:null}
/* ---- caméra, nuit, reflet ---- */
const CAM={z:piste([[0,1.62],[1.0,1.5],[2.3,1.22],[2.9,1.28],[4.0,1.62],[4.42,1.72],[4.7,1.34],[5.4,1.24],[5.9,1.27],[6.5,1.27],[7.0,1.04],[7.6,1],[8.8,1]]),x:piste([[0,215],[.8,285],[2.3,600],[2.9,640],[4.0,700],[4.42,706],[4.75,566],[5.4,552],[5.9,546],[6.5,546],[7.0,490],[7.6,480]]),y:piste([[0,330],[1.0,308],[2.3,262],[2.9,262],[4.0,232],[4.42,226],[4.7,258],[5.4,280],[5.9,324],[6.5,324],[7.0,276],[7.6,270]])};
const cam=t=>{const z=CAM.z(t),hw=W/2/z,hh=H/2/z;return{z,x:Math.max(hw,Math.min(W-hw,CAM.x(t))),y:Math.max(hh,Math.min(H-hh,CAM.y(t)))}};
const NUIT=piste([[0,.62],[1.2,.52],[2.6,.44],[4.4,.52],[4.8,.26],[5.6,.12],[6.6,.10],[7.4,0]]);
const reflet=t=>{const[a,b,c,d]=EZ.reflet;return ez(sg(t,a,b))*(1-ez(sg(t,c,d)))};
/* la femme dans l'eau, à l'entrée : triste, sans larmes (la Voix ne pleure pas ici) : la main sur le cœur, la lanterne basse, elle relève à peine les yeux */
const geste=t=>({tend:0,tete:lp(-.26,-.18,ez(sg(t,6.0,.4))),ouvre:lp(.35,.75,ez(sg(t,6.0,.3)))});
function onde(t){MV.veilleuse(t,reflet(t));const u=(t-EZ.onde)/1.0;for(let i=0;i<3;i++)ride(MI.x,u*1.2-i*.14,170,.8,GY+44)}
function entree(t){const vp={x:VPOS[0].x,y:VPOS[0].y};S.lagRef=null;S.vPose=null;S.calme=ez(sg(t,...EZ.calme));heros(t);CV.lagSnap(t,vp);const n=NUIT(t);if(n>.004)fadeAll(n);
  fantome(t);dedans(t);if(t<EZ.cede)voix(t);vol(t);buee(t);felure(t);biseau(t);if(t>=EZ.cede){morceaux(t,false);voix(t);morceaux(t,true)}eclat(t);chant(t);
  const s=t-EZ.cede;S.shake=s>0&&s<.5?7*(1-s/.5):t>EZ.fele[0]&&t<EZ.cede?1.6*sg(t,...EZ.fele):t>7.1&&t<7.7?4*(1-(t-7.1)/.6):0}
/* le temps des gestes : le même que la scène, sauf de RA à RA+RL, où il coule presque à l'arrêt le temps de lire le Veilleur, la femme, puis la Voix. RP : ce que la scène y gagne */
const RP=2.6,RA=2.9,RF=.4,RV=.93,RL=RP/RV+RF,tm=T=>{const u=Math.max(0,Math.min(RL,T-RA)),b=Math.max(0,u-(RL-RF));return T-RV*(u<RF?u*u/(2*RF):u-RF/2-b*b/(2*RF))},
  TM=t=>{let a=t,b=t+RP+.01;for(let i=0;i<40;i++){const m=(a+b)/2;if(tm(m)<t)a=m;else b=m}return(a+b)/2};
/* au dehors (sons, titre, caméra), les instants sont ceux de la scène */
const EX=Object.assign({},EZ);for(const k in EX){const v=EX[k];EX[k]=Array.isArray(v)?v.slice():TM(v);if(Array.isArray(v)){EX[k][0]=TM(v[0]);if(k==='chant'||k==='reflet')EX[k][2]=TM(v[2])}}EX.tours=TOUR_.map((q,n)=>[q[0],finTour(n)]);
const d=f=>T=>f(tm(T));
return{EZ:EX,arr,quand,cam:d(cam),reflet:d(reflet),geste:d(geste),onde:d(onde),eclaire:(i,T)=>eclaire(i,tm(T)),passante,entree:T=>{M=T;entree(tm(T))},noir:d(t=>1-ez(sg(t,.05,.55)))}})();
