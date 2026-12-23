/* ================= La mort de l'Ancien de Rouille (C2, phase II), proposition « Après » =================
   Le corps, ses pièces et leur chute sont ceux du jeu (CA.corps, CA.piece) ; seuls les instants changent, et quatre temps s'ajoutent :
   le dernier coup qui se grippe, l'effort pour se relever, la main au cœur, la lumière de la lune qui passe sur le fer.
   LORE : la lueur du cœur est une copie, fixe, elle ne s'éteint donc pas ; ce qui s'éteint, c'est sa lampe à lui. Pose finale inchangée : la phase III part d'elle. */
const MA=(()=>{
const TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},lp=(a,b,k)=>a+(b-a)*k,sg=(t,a,d)=>cl((t-a)/d),hz=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
const cle=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const[a,x]=K[i-1],[b,y]=K[i];return x+(y-x)*ez((t-a)/(b-a))}return K[K.length-1][1]};
const AZ={arme:[.5,.62],grippe:[1.2,1.36,1.5],lache:1.62,main:[5.3,.85],leve:[5.45,.8],lanterne:[5.9,.65],retombe:7.12,lune:[8.35,1.5],noir:[9.85,.7],fin:10.6,
  mort:{ancre:1.95,dA:.62,jambe:2.69,tient:3.12,glisse:3.8,choc:4.27,toll:7.25}};
/* instants du jeu et de la proposition : on passe des uns aux autres avec Avant / Après */
const M0=Object.assign({},CINE_A.mort),T0={};for(const k in CINE_A.tombe)T0[k]=CINE_A.tombe[k].t;const C0=CINE_A.cape.t;
let on_=false;const regle=v=>{on_=v;Object.assign(CINE_A.mort,v?AZ.mort:M0);const d=AZ.mort.choc-M0.choc,g=AZ.mort.glisse-M0.glisse;for(const k in T0)CINE_A.tombe[k].t=T0[k]+(v?(k==='harp'?g:d):0);CINE_A.cape.t=C0+(v?d:0)};
/* grippé : chaque cran bloqué secoue tout le corps d'un petit coup sec */
const cran=t=>{let s=0;for(const g of AZ.grippe){const u=t-g;if(u>0&&u<.4)s+=Math.exp(-u*13)*Math.sin(u*62)}return s};
function pose(t,b){if(!on_||t>20)return b;const p=b.p,s=cran(t),A=AZ.lache,m=AZ.mort,r=AZ.retombe;
  /* le torse tourne peu : au-delà, l'ouverture du cœur glisse hors de la cloche ; la pose finale garde la valeur du jeu */
  const tors=v=>v*lp(.28,1,ez(sg(t,r+.1,.6)));
  p.sp+=cle(t,[[0,0],[.11,.13],[.42,.03],[1.12,.12],[A,.07],[m.ancre,0],[m.choc+1,0],[6.05,.075],[r,.07],[r+.38,-.03],[r+.8,0]])+s*.022;
  p.ps+=cle(t,[[0,0],[.12,-.22],[.45,0],[1.12,-.40],[1.5,-.30],[m.ancre,0],[m.choc+1,0],[6.05,.14],[r,.12],[r+.5,0]])+s*.03;p.ps=tors(p.ps);
  p.tete+=cle(t,[[0,0],[.10,.26],[.4,-.05],[1.1,-.10],[A,.05],[m.ancre,0],[m.choc+1.1,0],[6.1,.34],[r-.12,.37],[r+.33,-.06],[r+.7,0]])+s*.05;
  b.bb+=cle(t,[[0,0],[.12,9],[.5,2],[1.1,-7],[A,3],[m.ancre,0],[m.choc+1.1,0],[5.75,-13],[6.1,-9],[r,-7],[r+.35,5],[r+.7,0]])+s*2.2+(t>5.4&&t<r?Math.sin(t*31)*.7*ez(sg(t,5.4,.3))*(1-ez(sg(t,6.1,.4))):0);
  /* le harpon levé pour frapper : la pointe vise le Veilleur, le bras se bloque, puis tombe d'un cran à l'autre jusqu'au sol */
  if(t<m.ancre+.05){const k=ez(sg(t,...AZ.arme)),c=t<AZ.grippe[1]?0:t<AZ.grippe[2]?.20*ez(sg(t,AZ.grippe[1],.09)):t<A?.20+.22*ez(sg(t,AZ.grippe[2],.09)):.42+.58*sg(t,A,.24)**2,w=k*(1-c),h0=p.hF[0],h1=p.hF[1];
    p.hF=[lp(h0,-196,w)+s*5,lp(h1,-292,w)-26*Math.sin(Math.PI*w)*.4+s*4];p.hang=lp(p.hang,3.02,w)+s*.05;p.eL+=-.34*w;p.wN=1;{const o=1-ez(sg(t,m.ancre-.35,.35));p.hN=[p.hN[0]+lp(0,16,w)+30*o+cle(t,[[0,0],[.12,24],[.5,0]]),p.hN[1]-cle(t,[[0,0],[.12,30],[.5,0]])+10*w+26*o]}p.main=lp(p.main,.95,k*(1-c))}
  /* la main proche quitte le sol et vient au cœur ; la lueur passe entre les doigts, rien ne répond ; elle glisse et retombe */
  if(t>AZ.main[0]&&t<r+1){const k=ez(sg(t,...AZ.main)),q=sg(t,r,.46),z=k*(1-q*q),tr=(1-q)*k*Math.sin(t*19)*.8,x=lp(p.hN[0],34,z),y=lp(p.hN[1],-86,z)-(q>0?0:Math.sin(Math.PI*k)*18);
    p.hN=[x+tr,y+tr*.6];p.main=lp(p.main,.12,z);p.eN+=-.16*z}
  /* la lampe, la sienne : elle se ravive devant la lanterne, vacille, puis meurt au dernier glas */
  if(t>5.2&&t<r)p.lampe=cle(t,[[5.2,.65],[6.35,1.12],[6.75,1.0],[r,.62]])*(t>6.55?1-.32*Math.max(0,Math.sin(t*23)*Math.sin(t*9.1)):1);
  return b}
/* le berceau du mécanisme : une traverse de fer rivée aux deux bords de la déchirure porte les axes des deux roues */
const FER=['#1c1016','#5a3026','#9a5a40','#e0a27c'];
function traverse(c){c.save();c.translate(-2,2);c.rotate(Math.atan2(-26,24));const b=(y,h,col)=>{c.fillStyle=col;c.fillRect(-66,y,134,h)};b(-6.5,13,FER[0]);b(-5,10,FER[1]);b(-5,3,FER[2]);c.fillStyle='rgba(130,240,255,.55)';c.fillRect(-52,3.6,104,1.4);c.restore()}
function pattes(c){for(const[x,y,a]of[[-41,43,-.82],[42,-46,-.82]]){c.save();c.translate(x,y);c.rotate(a);c.lineJoin='round';c.beginPath();c.moveTo(-13,-9);c.lineTo(10,-10);c.lineTo(14,-3);c.lineTo(13,8);c.lineTo(-11,9);c.lineTo(-15,1);c.closePath();c.fillStyle=FER[1];c.strokeStyle=FER[0];c.lineWidth=2.4;c.stroke();c.fill();c.fillStyle=FER[2];c.beginPath();c.moveTo(-13,-9);c.lineTo(10,-10);c.lineTo(13,-4);c.lineTo(-14,-3);c.closePath();c.fill();for(const q of[-6,6]){c.fillStyle=FER[0];c.beginPath();c.arc(q,2.4,3.3,0,TAU);c.fill();c.fillStyle=FER[3];c.beginPath();c.arc(q-.6,1.8,1.8,0,TAU);c.fill()}c.restore()}}
function moyeu(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=FER[0];c.beginPath();c.arc(0,0,8.5,0,TAU);c.fill();c.fillStyle=FER[2];c.beginPath();c.arc(0,0,6.6,0,TAU);c.fill();c.fillStyle=FER[1];c.beginPath();c.arc(.8,1,5,0,TAU);c.fill();c.fillStyle='#d6fcff';c.beginPath();c.arc(-1.2,-1.4,1.5,0,TAU);c.fill();c.restore()}
/* ---- matières : étincelles, écailles de rouille, poussière (calculées depuis l'instant, donc identiques à chaque passage) ---- */
function etinc(x,y,u,n,sd,dir=-1.57,ouv=2.4,v0=230){if(u<=0||u>=.75)return;const c=ctx;c.save();c.globalCompositeOperation='screen';c.lineCap='round';for(let i=0;i<n;i++){const l=.3+.42*hz(i,sd),k=u/l;if(k>=1)continue;const a=dir+(hz(i,sd+1)-.5)*ouv,v=v0*(.35+.8*hz(i,sd+2)),X=w=>x+Math.cos(a)*v*w,Y=w=>y+Math.sin(a)*v*w+330*w*w,w0=Math.max(0,u-.035);c.globalAlpha=1-k*k;c.strokeStyle=i%3?'#ffb45c':'#fff0c4';c.lineWidth=1.9*(1-k)+.4;c.beginPath();c.moveTo(X(w0),Y(w0));c.lineTo(X(u),Y(u));c.stroke()}
  if(u<.16){const k=1-u/.16;VO.gl(c,x,y,44,'255,190,110',.55*k)}c.restore()}
const ROU=['#8c4430','#a5563a','#d08a5c','#5d2c22'];
function rouille(x,y,u,n,sd,L,h){if(u<=0||u>=1.5)return;const c=ctx;c.save();for(let i=0;i<n;i++){const x0=x+(hz(i,sd)-.5)*L,y0=y+(hz(i,sd+1)-.5)*h,v=u-hz(i,sd+2)*.22;if(v<=0)continue;const vx=(hz(i,sd+3)-.5)*90,yy=y0-46*hz(i,sd+4)*v+430*v*v,so=GY+8+26*hz(i,sd+5),au=Math.min(yy,so);const f=yy>so?Math.max(0,1-(u-.75)/.75):1;if(f<=0)continue;const s=1.4+3.2*hz(i,sd+6);c.globalAlpha=f;c.fillStyle=ROU[i%4];c.save();c.translate(x0+vx*Math.min(v,.7),au);c.rotate(yy>so?i:i+v*9);c.scale(1,yy>so?.4:.35+.65*Math.abs(Math.sin(v*11+i)));c.beginPath();c.moveTo(-s,-s*.5);c.lineTo(s*.4,-s*.8);c.lineTo(s,s*.3);c.lineTo(-s*.3,s*.8);c.closePath();c.fill();c.restore()}c.restore()}
/* poussière soulevée : volutes rondes qui roulent au ras du plancher, plus claires vers la lune */
function nuage(x,y,u,w,h,sd,a=1){if(u<=0||u>=1)return;const c=ctx,e=1-(1-u)**3;c.save();for(let i=0;i<22;i++){const v=hz(i,sd)*2-1,px=x+v*w*(.35+.75*e),r=(9+17*hz(i,sd+1))*(.5+.9*e),py=y-r*.42-h*e*hz(i,sd+2)*(1-.55*v*v);VO.gl(c,px,py,r*1.7,i%3?'120,140,134':'172,176,150',.30*a*(1-u)**1.4)}c.restore()}
/* poussière qui descend du pont quand il s'écroule */
function plafond(u,sd){if(u<=0||u>=2.6)return;const c=ctx;c.save();for(let i=0;i<46;i++){const v=u-hz(i,sd)*.7;if(v<=0)continue;const y=58+36*v+58*v*v*(.4+.8*hz(i,sd+1)),x=-60+1080*hz(i,sd+2)+Math.sin(v*3+i)*4;c.globalAlpha=.6*cl(1-u/2.6)*cl(v*6);c.fillStyle=i%4?'#8f8a78':'#c3b795';c.beginPath();c.ellipse(x,y,.8+1.1*hz(i,sd+3),1.2+1.9*hz(i,sd+3),0,0,TAU);c.fill()}c.restore()}
/* la lune passe sur le fer : une lame de lumière froide qui suit la forme exacte du corps */
let CL=null;function lune(t){const u=sg(t,...AZ.lune);if(u<=0||u>=1)return;const T=ctx.getTransform(),W0=ctx.canvas.width,H0=ctx.canvas.height;if(!CL)CL=document.createElement('canvas');if(CL.width!==W0||CL.height!==H0){CL.width=W0;CL.height=H0}
  const x=CL.getContext('2d'),g0=ctx;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,W0,H0);x.setTransform(T);ctx=x;try{drawBoss1()}finally{ctx=g0}
  x.setTransform(T);const X=lp(860,520,ez(u)),g=x.createLinearGradient(X-46,GY-150,X+46,GY-116);g.addColorStop(0,'rgba(190,240,228,0)');g.addColorStop(.42,'rgba(190,240,228,.55)');g.addColorStop(.5,'rgba(236,255,248,.8)');g.addColorStop(.58,'rgba(190,240,228,.4)');g.addColorStop(1,'rgba(190,240,228,0)');
  x.globalCompositeOperation='source-in';x.fillStyle=g;x.fillRect(-400,-200,1800,GY+212);x.globalCompositeOperation='source-over';
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='soft-light';ctx.globalAlpha=Math.sin(Math.PI*u);ctx.drawImage(CL,0,0);ctx.globalCompositeOperation='screen';ctx.globalAlpha=.42*Math.sin(Math.PI*u);ctx.drawImage(CL,0,0);ctx.restore()}
function heros(t){const m=AZ.mort;if(t<m.choc-.02){const a=ez(sg(t,.55,.45))*(1-ez(sg(t,1.7,.6)));S.heroPose=a>0?{staffA:-1.42-.22*a,lean:-.09*a}:null}
  else if(t>AZ.lanterne[0]){S.heroAnim=null;const a=ez(sg(t,...AZ.lanterne)),b=ez(sg(t,8.1,.9)),c=ez(sg(t,8.5,.9));S.heroPose={staffA:-1.42+.42*a*(1-b),lean:.08*a*(1-b)+.07*c}}}
/* après la mort du jeu : ce que la proposition ajoute par-dessus */
function plus(t){const m=AZ.mort,q=ANCIEN.q;heros(t);
  etinc(690,GY-196,t-.02,26,3,-2.6,2.2,300);rouille(690,GY-190,t-.03,26,5,150,90);
  AZ.grippe.forEach((g,i)=>{const e=q&&q.hF?[660,GY-246]:[640,GY-250];etinc(e[0]-i*16,e[1]+i*4,t-g,18,11+i*7,-1.9,2.6,240);rouille(e[0]-10,e[1]+10,t-g,14,17+i,90,40)});
  etinc(664,GY-34,t-m.jambe-.05,20,41,-1.57,2.8,210);rouille(660,GY-70,t-m.jambe-.05,22,43,90,60);nuage(650,GY+10,sg(t,m.jambe+.22,1.1),120,20,47,.8);
  /* la pointe du harpon laboure le plancher */
  if(t>m.glisse&&t<m.glisse+.5){const k=sg(t,m.glisse,.24);etinc(lp(452,396,k),GY-3,(t-m.glisse)*.7,16,51,-2.5,1.4,220)}
  nuage(700,GY+14,sg(t,m.choc,2.1),330,70,61,1.5);nuage(700,GY+30,sg(t,m.choc+.06,1.7),240,34,67,1.2);rouille(700,GY-170,t-m.choc,54,71,230,150);etinc(690,GY-120,t-m.choc,22,73,-1.57,3,280);plafond(t-m.choc-.05,79);
  nuage(860,GY+10,sg(t,m.ancre+m.dA,1.2),130,34,83,1);
  rouille(740,GY-40,t-AZ.retombe-.42,16,89,90,30);nuage(866,GY+8,sg(t,AZ.retombe+.44,1),90,16,91,.8);rouille(666,GY-150,t-m.toll-.3,18,97,120,30);
  lune(t)}
const CAM={z:[[0,1],[.12,1.03],[.5,1],[1.15,1.10],[1.95,1.06],[2.7,1.16],[3.75,1.22],[4.27,1.06],[5.0,1.06],[6.25,1.36],[7.25,1.38],[8.3,1.34],[10.3,1.68]],x:[[0,480],[1.15,545],[1.95,560],[2.7,600],[3.75,590],[4.27,520],[5,520],[6.25,472],[7.25,476],[8.3,520],[10.3,690]],y:[[0,270],[1.15,262],[2.7,290],[3.75,300],[4.27,275],[5,275],[6.25,322],[7.25,324],[8.3,322],[10.3,322]]};
const cam=t=>{const z=cle(t,CAM.z),hw=W/2/z,hh=H/2/z,u=t-AZ.mort.choc,k=u>0?7*Math.exp(-6*u)*Math.sin(u*34):0;return{z,x:Math.max(hw,Math.min(W-hw,cle(t,CAM.x))),y:Math.max(hh,Math.min(H-hh,cle(t,CAM.y)+k))}};
const gestes=[[0,.5,'Vaincu, le fer cède'],[.5,1.2,'Il lève encore son harpon'],[1.2,1.95,'Le bras se grippe'],[1.95,2.7,'L’ancre l’entraîne'],[2.7,3.8,'Une jambe lâche, il se retient'],[3.8,5.3,'Il s’écroule'],[5.3,7.1,'La main au cœur, la lanterne'],[7.1,8.3,'Dernier glas, sa lampe s’éteint'],[8.3,9.85,'La lune passe, le cœur reste fixe']];
return{traverse,pattes,moyeu,get on(){return on_},set on(v){regle(v)},AZ,pose,plus,cam,gestes,len:AZ.fin,noir:t=>ez(sg(t,...AZ.noir))}})();MA.on=true;
