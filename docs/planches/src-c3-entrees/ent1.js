/* ---------- l'entrée des Égarés (phase I). Vit à côté de la bande (29-egares-bande). Même histoire : trois villageois à la bougie, leurs racines jaillissent, ils deviennent les Égarés.
   Chacun se transforme à sa façon ; tout est une fonction de u, temps depuis le début de l'entrée. ---------- */
const ENT1=(()=>{
const {mix,sm,cl}=EG,A={on:true,dur:12.2,step:8.98,cri:[9.25,9.6,10.9],bandes:[10.6,.8]},w=(u,a,b)=>cl((u-a)/(b-a)),ein=x=>{x=cl(x);return x*x},sec=x=>1-Math.pow(1-cl(x),2.6);
const EA=[sm,ein,sec],suite=(K,z0)=>{let p=Object.assign({},z0);const S=[[-99,p,0]];for(const [t,o,e]of K){p=Object.assign({},p,o);S.push([t,p,e||0])}return S},
  lit=(S,u)=>{let n=1;while(n<S.length&&S[n][0]<u)n++;if(n>=S.length)return S[S.length-1][1];const a=S[n-1],b=S[n],q=EA[b[2]]((u-a[0])/(b[0]-a[0])),o={};for(const z in a[1])o[z]=mix(a[1][z],b[1][z],q);return o};
/* bougies : e éteinte, l lâchée ; p les racines percent ; g la pousse ; vi marche (départ, durée) */
const Q0={3:{vi:[1.35,2.05],e:4.0,l:4.42,p:5.12,dx:34},4:{vi:[1.95,2.1],e:4.22,l:5.42,p:6.1,dx:14},5:{vi:[2.5,2.05],e:4.4,l:6.35,p:6.92,dx:10}};
const PG={3:[[5.6,0],[5.98,.25],[6.3,.44],[6.5,.47],[6.86,.74],[7.08,.77],[7.6,1]],4:[[6.28,0],[6.68,.25],[7.02,.42],[7.3,.45],[7.75,.8],[7.95,.83],[8.35,1]],5:[[7.05,0],[7.42,.25],[8.0,.72],[8.2,.75],[8.62,1]]};
const gA=(i,u)=>{const K=PG[i];if(u<=K[0][0])return 0;let n=1;while(n<K.length-1&&K[n][0]<u)n++;const a=K[n-1],b=K[n];return mix(a[1],b[1],sm(w(u,a[0],b[0])))};
/* le villageois. le buste penché (+ vers l'avant), cr genoux, tt tête (+ levée), x glissé ; nx ny nk main de devant et son poids, fx fy fk main du fond ; tr tremblement */
const V0={le:0,cr:0,tt:0,x:0,nx:-23,ny:-9,nk:0,fx:-19,fy:-6,fk:0,tr:0,ro:0};
const PV={
 3:[[3.4,{}],[3.75,{nx:-25,ny:-19,nk:1,fx:-22,fy:-15,fk:1,tt:-.12}],[4.0,{tr:.4}],[4.12,{le:-.1,tt:.12,tr:.8},2],[4.36,{tr:.5}],[4.5,{le:.52,cr:1.35,tt:-.3,nx:-9,ny:-19,fx:-5,fy:-14,tr:1.2,x:-3},2],[4.72,{le:.4,cr:1.1}],[4.9,{le:.78,cr:2,tt:-.5,nx:-7,ny:-15,tr:1.8}],[5.06,{le:.84,cr:2.15}],[5.18,{le:-.52,cr:.25,tt:.62,nx:-31,ny:-46,fx:27,fy:-40,tr:.6,ro:1,x:6},2],[5.34,{le:-.56,tr:1.2}],[5.6,{le:.62,cr:1.5,tt:-.3,nx:-27,ny:-2,fx:-19,fy:2,x:0},1],[5.7,{le:.54,cr:1.3}],[6.0,{le:.6}]],
 4:[[4.2,{}],[4.45,{tt:.12,nx:-24,ny:-13,nk:1,fx:-20,fy:-9,fk:1}],[4.75,{tt:.05,tr:.5}],[5.1,{le:-.06,tr:.6}],[5.2,{le:-.2,x:7,tt:.2},2],[5.42,{le:-.16}],[5.55,{le:.3,cr:.9,nx:-13,ny:-40,fx:-6,fy:-42,tt:-.35,tr:1.4},2],[5.82,{le:.5,cr:1.7,tr:1.8}],[6.0,{le:.62,cr:2.5,x:-2},1],[6.06,{}],[6.18,{le:.95,cr:2.55,nx:-32,ny:-2,fx:-26,fy:0,tt:-.2,ro:1},2],[6.6,{le:.9,tr:1.6}],[6.8,{}]],
 5:[[4.6,{}],[4.8,{tt:.14,nx:-23,ny:-12,nk:1,fx:-19,fy:-9,fk:1}],[5.12,{}],[5.22,{x:8,le:-.18,tt:.22,tr:.5},2],[5.9,{x:12,le:-.1,tr:.7}],[6.14,{x:16,le:-.22,tt:.05,tr:1}],[6.38,{le:.36,cr:1.1,nx:-8,ny:-16,fx:-4,fy:-12,tt:-.35,tr:1.8},2],[6.75,{le:.55,cr:1.7,tt:-.5}],[6.88,{le:.6,cr:1.85}],[7.0,{le:-.45,cr:0,tt:.66,nx:-37,ny:-54,fx:29,fy:-57,ro:1,tr:.8},2],[7.4,{le:-.5}],[7.6,{}]]};
const SV={},SE={};for(const i in PV)SV[i]=suite(PV[i],V0);
/* l'égaré : mêmes lettres que la défaite. g genou, r bras levé, a bras tendu, b buste, n tête, h bassin, tw épaules, l lf pieds levés, m bouche, w racines, sp racines dressées */
const E0={g:0,r:0,a:0,b:0,n:0,h:0,tw:0,l:0,lf:0,m:0,e:0,w:0,ou:0,x:0,tr:0};
const PE={
 /* le meneur : plié en deux, il se déplie par à-coups, lance le bras au ciel et l'abat au sol, puis se dresse */
 3:[[5.6,{b:.5,g:.35,n:.1}],[6.3,{b:.66,g:.5,h:-6,tw:.5,tr:.6}],[6.5,{b:.72,g:.56,tr:1.4}],[6.86,{b:-.34,g:.08,h:14,r:.5,n:-.1,tw:-1.2,m:.7,w:.2,ou:.8,tr:.4,e:.7},2],[7.08,{b:-.4,r:.58,h:17,m:1,e:1,tr:1}],[7.22,{b:.62,g:.55,h:-14,r:0,a:.3,tw:1.2,m:.5,w:-.2,tr:0},1],[7.34,{b:.7,g:.62}],[7.6,{b:.6,g:.5,tw:.8,n:-.1,m:.2}],[8.1,{b:.06,g:.06,h:4,a:0,tw:0,n:0,ou:0,w:0}],[8.55,{b:-.05,h:9,x:0}]],
 /* le tordu : à quatre pattes, il se relève en poussant sur sa massue, un genou après l'autre */
 4:[[6.28,{b:.75,g:.6,a:.1}],[7.02,{b:.72,g:.62,tr:1.2,h:-8}],[7.3,{b:.8,g:.7,tr:1.6}],[7.75,{b:.2,g:.4,h:10,tw:1.3,r:.15,m:.8,w:.2,e:.6,lf:0},2],[7.95,{b:.24,g:.36,tr:.8,e:1}],[8.2,{b:-.18,g:.02,h:12,tw:-.6,l:12,m:.5,tr:0}],[8.36,{b:.2,h:-4,l:0,tw:.2,g:.16},1],[8.7,{b:-.02,h:7,g:0,m:.2,w:0,tw:0,r:0}]],
 /* la vieille : elle pousse d'un trait vers le ciel, bras levés, puis tout retombe */
 5:[[7.05,{b:-.4,r:.5,g:0,h:10}],[8.0,{b:-.36,r:.6,h:12,n:-.1,m:1,w:.25,ou:1,tr:1,e:.6}],[8.2,{b:-.42,e:1,tr:1.6}],[8.42,{b:.42,r:.05,g:.4,h:-8,tw:.8,m:.4,w:-.15,tr:0},1],[8.75,{b:.02,g:.04,h:8,tw:0,m:.2,n:0,w:0,ou:0}]]};
/* tous ensemble : le meneur fait un pas qui ébranle le sol, puis ils grondent */
const FINS=(i,d)=>[...(i===3?[[8.68,{b:-.14,h:12,l:3,n:-.06}],[8.84,{b:-.2,h:15,l:26,tw:-.6}],[A.step,{b:.24,h:-8,l:0,g:.24,tw:.4},1],[9.1,{g:.3,b:.28}]]:[[8.98,{}],[9.1,{g:.1,b:.1}]]),
  [A.cri[0]+d,{b:-.22,h:13,g:0,tw:-.7,r:.12,n:-.12,m:.1,w:-.15}],[A.cri[0]+.14+d,{b:-.26}],[A.cri[1]+d,{b:.34,h:-12,g:.22,tw:.9,r:.42,a:.1,n:.02,m:1,w:.34,ou:1,tr:1.5},2],[A.cri[2]-.35+d,{b:.26,h:-9,r:.36,tr:1.1}],[A.cri[2]+.45+d,{b:0,h:0,g:0,tw:0,r:0,a:0,n:0,m:.25,w:0,ou:0,tr:0}]];
[3,4,5].forEach((i,n)=>{SE[i]=suite(PE[i].concat(FINS(i,[0,.16,.09][n])),Object.assign({},E0))});
const GEN=i=>-EG.N9[i].hip-37,vib=(u,i)=>Math.sin(u*47+i*2);
function pose(i,u){const o=lit(SE[i],u),t=o.tr*vib(u,i),r=sm(w(u,A.cri[2]+.2,A.dur));
  return{hx:o.h+t*1.5,crouch:GEN(i)*o.g,bow:o.b+t*.008,tw:o.tw,raise:o.r,reach:o.a,nod:o.n,pas:44*o.g,pasF:12*o.g,lev:o.l,levF:o.lf,mouth:o.m,mr:r,vrac:1,eyes:o.e,ouv:o.ou,rac:o.w+t*.02,calme:r,sol:1}}
const dxE=(i,u)=>{const d=Q0[i].dx,t=i===3?A.step:A.cri[1]+(i===4?.16:.09);return d*(1-sm(w(u,t-.24,t)))},ov=t=>{const u=t-S.cineT0,v={tellK:.5*sm(w(u,A.cri[0],A.cri[1]))*(1-sm(w(u,A.cri[2]-.3,A.cri[2]+.5)))+.55*choc(u),rg:.75*sm(w(u,A.cri[1]-.1,A.cri[1]+.1))*(1-sm(w(u,A.cri[2]-.2,A.cri[2]+.7)))};for(const i of[3,4,5])v[i]={dx:dxE(i,u)};return v};
/* le réseau court du poing du meneur vers les deux autres */
const reseau=t=>sm(w(t-S.cineT0,7.24,8.9)),relie=t=>t-S.cineT0>7.24?[3,4,5]:[];
/* chocs : [temps, force, x] */
const CH=[[5.14,.5,612],[6.12,.4,850],[6.94,.35,720],[7.22,1,575],[8.36,.55,840],[8.42,.35,715],[A.step,1.25,600]];
const choc=u=>{let k=0;for(const [t,f]of CH){const v=u-t;if(v>0&&v<.6)k=Math.max(k,Math.min(1,f)*Math.sin(Math.min(1,v/.08)*1.57)*(1-v/.6))}return k};
const secousse=u=>{let x=0,y=0;for(const [t,f]of CH){const v=u-t;if(v>=0&&v<.5){const k=f*Math.exp(-v*9);x+=Math.sin(v*70)*3.4*k;y+=Math.cos(v*62)*5*k}}const c=sm(w(u,A.cri[1]-.05,A.cri[1]+.1))*(1-sm(w(u,A.cri[2]-.6,A.cri[2]))) ;return[x+Math.sin(u*61)*1.5*c,y+Math.sin(u*73)*1.3*c]};
/* arrivée : null dès que l'égaré est entier */
const arr=(i,t)=>{const u=t-S.cineT0;return gA(i,u)>=1?null:{u,E:1,wd:1,wt:0,r:1,g:1}};
function villageois(i,u,t,hM,c){const Q=SL[i],z=Q0[i],vs=Q.s*1.25*.98,D=EG.N9[i],[a,d]=z.vi,q=cl((u-a)/d),e=1-Math.pow(1-q,1.7),L=300,o=lit(SV[i],u),t2=o.tr*vib(u,i),on=1-sm((q-.86)/.14),
    x=Q.x-4+z.dx+L*(1-e)+(o.x+t2*.7)*vs,vent=[1,sm(w(u,z.e-.5,z.e-.1))],fl=(1-sm(w(u,z.e-.12,z.e)))*(1-.35*vent[1]*(.5+.5*Math.sin(u*23+i)));
  return VI.villageois(c||X,x,Q.y,vs,t,{id:(c?'z':'a')+i,k:i,drap:D.drap,ph:(L*e)/(22*vs)*Math.PI,still:1-on,a:cl((u-a)/.25),fl,pen:[11*vent[1],6*vent[1]],noCandle:u>=z.l,crouch:o.cr,roots:o.ro*sec(w(u,z.p,z.p+.22)),lp:o.le+t2*.012,tt:o.tt+t2*.02,mN:[o.nx+t2*.5,o.ny,o.nk],mF:[o.fx-t2*.5,o.fy,o.fk],hM})}
function vill(i,a,t){const Q=SL[i],u=a.u,g=gA(i,u);HZ=hzE(Q);if(g<=0&&u>=Q0[i].vi[0])villageois(i,u,t);HZ=0;return g>0?Math.max(g,.001):0}
/* la bougie lâchée : elle tombe, rebondit, roule, puis le bois ou le pied la recouvre */
const BO={},depart=i=>{if(!BO[i]){const c=document.createElement('canvas');c.width=c.height=2;const H0=HZ,p=villageois(i,Q0[i].l-.001,S.cineT0+Q0[i].l-.001,null,c.getContext('2d')).b;HZ=H0;BO[i]=p}return BO[i]};
function bougies(u,t){for(const i of[3,4,5]){const z=Q0[i],v=u-z.l,Q=SL[i];if(v<0||u<z.vi[0])continue;const fin=i===3?7.22:z.p+1.2;if(u>fin+.1)continue;const p=depart(i),s=Q.s*1.2,sol=Q.y+5,T=Math.sqrt(2*Math.max(1,sol-p[1])/760),q=v/T,b=v-T;let y,x=p[0]-26*Math.min(v,T),r=-1.5*Math.min(1,q)*q;if(q<1)y=p[1]+(sol-p[1])*q*q;else{const B=.22;y=sol-(b<B?9*Math.sin(b/B*Math.PI):0);x-=30*sec(b/.8);r=-1.5-.5*Math.sin(Math.min(1,b/.8)*3.1)*(1-cl(b/.8))}
  HZ=hzE(Q);X.save();X.translate(x,y);X.rotate(r);X.globalAlpha*=1-w(u,fin,fin+.1);VI.bougie(X,0,8*s*0,t,0,0,i,null,s*1.02);X.restore();HZ=0}}
/* le couvre-chef de la vieille : il part du crâne au moment du cri et vole derrière elle */
function chapeau(i,Q,sz,t){if(i%3!==2)return;const u=t-S.cineT0,K=PG[i];let tl=chapeau.tl;if(!tl){let a=K[0][0],b=K[K.length-1][0];for(let n=0;n<30;n++){const m=(a+b)/2;TRZ.mo(Math.max(.001,clE((gA(i,m)-TF.t0)/(1-TF.t0))))<EG.HT[1]?a=m:b=m}tl=chapeau.tl=b}
  const v=u-tl;if(v<0||v>2.6)return;const gk=clE((gA(i,tl)-TF.t0)/(1-TF.t0)),o=pose(i,tl),oE=Object.assign({},o,{mo:EG.HT[1],k:i}),q=EG.sq(i,oE,S.cineT0+tl),D=EG.N9[i],hr=-q.hr-D.lean*.5-(o.bow||0)*.45,h=EG.hatM(q,i,EG.HT[1],hr),s0=skA(gk),k=SL[i].s*1.25*.98,x0=Q.x+(EKX+dxA(gk)+s0*h[0])*sz+dxE(i,tl),y0=Q.y+s0*h[1]*sz,cx=x0+Math.sin(h[2])*28*k,cy=y0-Math.cos(h[2])*28*k,
   vy=-150,G=430,sol=Q.y-7,T=(-vy+Math.sqrt(vy*vy+2*G*(sol-cy)))/G,vv=Math.min(v,T),b=v-T,x=cx+62*vv+(b>0?16*sec(b/.5):0),y=v<T?cy+vy*v+.5*G*v*v:sol-(b<.24?7*Math.sin(b/.24*Math.PI):0),a=mix(h[2],Math.PI*2+.06,sm(vv/T))+(b>0&&b<.5?.14*Math.sin(b*19)*(1-b*2):0),al=1-sm(w(v,2,2.6));if(al<=0)return;
  X.save();HZ=hzE(Q);X.globalAlpha*=al;X.translate(x,y);X.rotate(a);X.scale(k,k);X.translate(0,28);EG.ctx(X,Math.min(2.6,Math.ceil(ctxMain.canvas.width/W*k*1.3*2)/2));EG.coiffe(i,D.drap);HZ=0;X.restore()}
/* éclats de bois et de laine, terre, poussière, feuilles */
const ECO=['#c0a266','#8a6b3c','#3f301e'],TER=['#5b4a33','#3b2f20','#7c6847'],LAI=['#6b5940','#473a29','#2c2319'];
const FE=Array.from({length:54},(_,i)=>({x:120+RN(i+3)*860,h:RN(i+41),v:RN(i+9),p:RN(i+77)*6.3,n:i%3}));
const feuille=(x,y,z,r,c)=>{X.save();X.translate(x,y);X.rotate(r);X.fillStyle=c;X.beginPath();X.moveTo(-z*1.7,0);X.quadraticCurveTo(0,-z,z*1.7,0);X.quadraticCurveTo(0,z*.8,-z*1.7,0);X.fill();X.restore()};
const CF=['#8a6a2e','#5f4a22','#6f6a30'];
function devant(u){
  /* le sol répond aux coups */
  const E=[[5.14,612,494,-92,14,ECO,1.1],[6.12,858,500,-62,12,ECO,1],[6.94,726,474,-88,12,ECO,.9]];
  for(const [t,x,y,h,n,c,s]of E){const v=u-t;if(v>0&&v<.8){eclats(X,x+14*s,y+h*s,v,n,c,260,t*10|0,y+8,620);eclats(X,x+6*s,y+(h+16)*s,v,6,LAI,150,(t*10|0)+3,y+8,520)}}
  for(const [t,f,x]of CH){const v=u-t,big=f>.9,y=t>8.9||big?500:t===8.36?505:480;if(v>0&&v<.8&&t!==5.14&&t!==6.12&&t!==6.94)for(let j=0;j<(big?3:2);j++)eclats(X,x+(j-1)*26*f,y,v,Math.round(7*f),TER,120+130*f,(t*10|0)+20+j,y+7,640);if(v>0)poudre(x,y+4,v*(big?1:1.3),.4+.6*f,x)}
  /* feuilles jetées par le pas, en allant vers le Veilleur */
  for(let i=0;i<FE.length;i++){const f=FE[i],y=468+f.h*66,t0=A.step+Math.abs(f.x-600)/1150,v=u-t0,T=1.3+f.v;if(v>0&&v<T){const q=v/T,up=Math.sin(Math.PI*Math.pow(q,.45));feuille(f.x+(f.x<600?-1:1)*46*sec(q)+Math.sin(v*3+f.p)*12*up,y-(26+f.v*62)*up,2.6+f.h*2.2,f.p+v*4*(1-q),CF[f.n])}}
  /* et celles qui se détachent des branches */
  for(let i=0;i<34;i++){const f=FE[i],t0=(i%3===0?5.2:i%3===1?7.2:9.05)+f.h*.7,v=u-t0;if(v<0||v>5)continue;const y=90+f.v*110+v*(62+f.h*40),sol=476+f.h*50;if(y>sol+30)continue;const yy=Math.min(sol,y);feuille(f.x+Math.sin(v*2.1+f.p)*22*(y<sol?1:0)+Math.sin(sol*0),yy,2.4+f.v*2,Math.sin(v*2.1+f.p)*.9+f.p*.2,CF[f.n]);}}
/* Veilleur : il avance vers les bougies, lève sa lanterne quand la première s'éteint, recule au pas du meneur */
const AV=46;
function hero(u){const D=2.9,L=280+AV;if(u<D){const q=u/D,f=.45;return{pose:'walk',o:{vit:L/D*(1+f*(1-2*q))},dx:AV-L*(1-q-f*(q-q*q))}}
  const r0=A.step+.3,r1=r0+.5;if(u<r0)return{pose:u<4.05?'idle':'raise',o:u<4.05?{}:{k:.75*sm(w(u,4.05,4.9))+.25*sm(w(u,5.14,5.3)),glow:1},dx:AV-10*sm(w(u,5.14,5.4))};
  if(u<r1){const q=w(u,r0,r1);return{pose:'hurt',o:{k:.55*Math.sin(Math.min(1,q*1.4)*Math.PI)},dx:(AV-10)*(1-sec(q))}}
  return{pose:'raise',o:{k:.8*sm(w(u,r1,r1+.3))*(1-sm(w(u,10.7,11.5))),glow:1},dx:0}}
const CAM=[[0,1.6,60,400],[2.0,1.45,260,400],[3.7,1.22,565,400],[4.4,1.27,560,400],[5.06,1.42,570,400],[5.2,1.3,560,400],[6.1,1.36,590,400],[6.9,1.3,590,400],[7.2,1.25,570,400],[8.5,1.2,560,400],[8.9,1.24,540,400],[A.step+.16,1.15,510,322],[A.cri[1]-.05,1.17,500,322],[A.cri[1]+.2,1.06,480,286],[11.2,1,480,270]];
function cam(u){let n=1;while(n<CAM.length-1&&CAM[n][0]<u)n++;const a=CAM[n-1],b=CAM[n],q=sm(w(u,a[0],b[0])),s=secousse(u);return[mix(a[1],b[1],q),mix(a[2],b[2],q)+s[0],mix(a[3],b[3],q)+s[1]]}
/* poussière douce, dans la lumière de la lune */
let PSP=null;function poudre(x,y,v,k,seed){if(v<=0||v>=1.5)return;if(!PSP){PSP=document.createElement('canvas');PSP.width=PSP.height=64;const c=PSP.getContext('2d'),g=c.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(140,150,116,.62)');g.addColorStop(.5,'rgba(112,126,98,.34)');g.addColorStop(1,'rgba(90,106,84,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}
  const q=v/1.5,al=Math.min(1,v/.06)*(1-q)*(1-q);for(let j=0;j<7;j++){const sd=(j-3)/3,r=(12+30*sec(q)*(.7+RN(seed+j)*.5))*k,xx=x+sd*(20+92*sec(q))*k,yy=y-(4+RN(seed+j+9)*20*sec(q))*k;X.save();X.globalAlpha*=al*.85;X.drawImage(PSP,xx-r*1.5,yy-r*.8,r*3,r*1.6);X.restore()}}
const PENTE={3:[.52,.72],4:[.55,.55],5:[-.42,.95]};
return{A,PENTE,on:()=>A.on&&S.mode==='intro'&&S.ph===1,arr,vill,villageois,pose,ov,reseau,relie,bougies,chapeau,devant,hero,cam,gA}})();
