/* ---------- NAIS3 : la naissance du Cerf (planche docs/planches/src-c3-spectacle, scène 1, validée le 25 déc. 2026) ----------
   v : secondes depuis le départ du dernier contre (S.transT), moins film.retard (la hache finit d'abord). Le feu s'éteint, tout devient noir ; deux yeux s'ouvrent dans le bois ; la souche éclate en ses vrais morceaux ; il se cabre, noir, devant une lune énorme ;
   ses sabots retombent et la lumière revient. Instants : SP.p3a.naiss.film (06-tables.js). Jusqu'à la nuit, l'image est celle de la souche (48-p3-fx.js) ; ensuite la scène peint tout elle-même. ---------- */
const NAIS3=(()=>{
const {HZ:hz,cl:c1,sm:lis,eo:vif,w:fen,lp:mel,rais:rais_,bouffee:bouf,brume:brum,nuee:nue,poudre:poud,bois:gbois,corps:gcorps}=LB.grands,{TAU_,piste,bmp_,chocs,camera,coupeCam,vise,voile,noir,halo,bandes,veilleur,lointain,contreJour,couper,chemin,cuireMorceaux,poserMorceau,oeilCerf,crete,toile_,poud5,yeux1,geo}=OUT3;let v=0;
LB.mem.set('c3-naiss',{uses:['p3'],free(){if(E1.im)LB.mem.zero(E1.im);for(const z of E1.P||[]){LB.mem.zero(z.f);z.t.forEach(LB.mem.zero)}E1.im=null;E1.P=null;if(RS1)LB.mem.zero(RS1);RS1=null}});LB.mem.onLost(()=>{E1.im=null;RS1=null});
const N1=SP.p3a.naiss.film;
const K1={STX:700,STY:474,CX:700,CY:498,stumpPose:B3.stumpPose,armsRest:D3.armsRest};
/* temps de la vieille naissance qu'on montre avant l'éclat (son dessin de la souche fermée, puis des yeux) */
const u1=v=>v<2.35?v-.9:v<N1.yeux?mel(1.42,1.49,fen(v,2.35,N1.yeux)):1.49;
const CAM1=camera([[2.2,1.27,632,322],[2.9,1.5,680,300],[3.9,2.5,703,262],[4.6,2.75,703,258],[5.55,3.0,703,262],[5.6,1.12,560,268,'c'],[5.601,1.12,560,268],[6.15,1.02,540,262],[6.95,.8,520,236],[8.3,.77,520,236],[8.62,1.0,500,268,'c'],[8.75,1.08,560,300],[9.5,1,500,270],[12,1,480,270]]);
const cam1=v=>v<5.599?CAM1(v):CAM1(Math.max(v,5.601));
/* le corps du Cerf, de l'éclat au repos */
const PI1={x:piste([[5.6,742],[6.1,706],[7,700],[12,700]]),y:piste([[5.6,498],[5.9,486],[6.35,498],[12,498]]),
 pit:piste([[5.6,.42],[6.0,.2],[6.3,.12],[6.8,.74],[7.1,.68],[7.7,.76],[8.3,.7],[8.62,-.1,'c'],[8.85,-.13],[9.4,.02],[10,0],[12,0]]),
 nk:piste([[5.6,-.3],[6.1,-.1],[6.8,.02],[7.2,.16],[8.1,.2],[8.35,.05],[8.62,-.36,'c'],[8.95,-.42],[9.7,.05],[10.2,0],[12,0]]),
 hd:piste([[5.6,-.5],[6.2,-.1],[6.8,-.1],[7.15,.42],[8.0,.46],[8.3,.1],[8.62,-.2,'c'],[9.0,-.3],[9.7,.04],[12,0]]),
 dr:piste([[5.6,40],[5.95,-20],[6.25,18],[6.8,48],[8.3,46],[8.62,34,'c'],[8.8,40],[9.4,4],[12,0]]),
 bx:piste([[5.6,60],[6.2,10],[6.8,26],[8.3,22],[8.62,-14,'c'],[8.95,-20],[9.6,0],[12,0]]),
 jaw:piste([[5.6,.9],[6.2,.3],[6.9,.35],[7.1,1],[8.1,.95],[8.5,.3],[8.62,.7],[9.3,.1],[12,0]])};
const haut1=v=>lis(fen(v,6.3,6.8))*(1-Math.pow(fen(v,8.3,8.62),2.2));
const cerf1=(c,v)=>{const h=haut1(v),a=lis(fen(v,5.6,6.2)),pa=Math.sin((v-6.8)*7.5)*h,p0=(k,o)=>o[k];
  const sol={fn:[-122,0],ff:[-80,-9],hn:[118,0],hf:[154,-9]},dep={fn:[-150,-150],ff:[-110,-170],hn:[150,-70],hf:[180,-90]},f={};
  for(const k in sol)f[k]=[mel(dep[k][0],sol[k][0],a),mel(dep[k][1],sol[k][1],a*a)];
  f.fn=[mel(f.fn[0],-150+10*pa,h),mel(f.fn[1],-318-24*pa,h)];f.ff=[mel(f.ff[0],-96-12*pa,h),mel(f.ff[1],-272+26*pa,h)];
  c.save();BN.drawStag(c,B3.stagPose({t:v+20,x:PI1.x(v),y:PI1.y(v),pal:2,bx:PI1.bx(v),drop:PI1.dr(v)+2*Math.sin(v*2.4)*fen(v,9.4,10),pitch:PI1.pit(v),neck:PI1.nk(v)+.012*Math.sin(v*33)*bmp_(v-7,.2,1),head:PI1.hd(v)+.02*Math.sin(v*37)*bmp_(v-7,.2,1),jaw:PI1.jaw(v),vein:.9*h+.5*bmp_(v-5.6,.1,.8),eyes:1,ear:Math.max(.9*bmp_(v-7,.2,1.1),.6*bmp_(v-8.6,.05,.6)),feet:f,sec:0,lie:1,ob:lis(fen(v,N1.choc,N1.choc+.8))}));c.restore()};
/* la souche qui éclate : ses vrais morceaux */
const E1={B:[430,150,925,492],n:30};
const image1=(c,z)=>{LB.mem.use('c3-naiss');const k=(z||geo(c).k)*1.5;if(E1.im&&E1.k===k)return E1.im;RS1=null;const e=E1.im=document.createElement('canvas');E1.k=k;e.width=Math.ceil((E1.B[2]-E1.B[0])*k);e.height=Math.ceil((E1.B[3]-E1.B[1])*k);const g=e.getContext('2d');g.setTransform(k,0,0,k,-E1.B[0]*k,-E1.B[1]*k);const St=B3.stumpPose({t:9,crown:1,sh:{R:'torn'},noTete:1,noAnt:true,split:.12,vein:0,trail:0});BN.drawStump(g,St);const A=D3.armsRest(9);delete A.R;BN.bras2(g,St,A,0);
  E1.P=cuireMorceaux(couper(E1.B,E1.n,41),e,k,E1.B).map((z,i)=>{const base=z.g[1]>418,dx=z.g[0]-706,dy=z.g[1]-330,s=Math.sign(dx)||1,pres=!base&&(i%6===2);
    return Object.assign(z,{base,pres,vx:s*(70+230*hz(i,51))+dx*1.2,vy:-(230+330*hz(i,52))+dy*.6,w:(hz(i,53)-.5)*7,sol:base?0:474+42*hz(i,54),a1:(hz(i,55)-.5)*2.6})});
  return e};
/* un morceau : où il est, d secondes après l'éclat (le temps ralentit pendant qu'il se cabre) */
const ral1=v=>{const d=v-N1.eclat;return d<=0?0:d<.42?d:.42+(d-.42)*mel(.55,1,fen(v,7.4,8.6))};
const place1=(z,d)=>{if(z.base){const e=vif(d/.25);return{x:z.g[0]+(z.g[0]-706)*.05*e,y:z.g[1]+7*e,a:(z.g[0]-706)*.0006*e,s:1,au:1}}
  const g=900,T=(-z.vy+Math.sqrt(z.vy*z.vy+2*g*(z.sol-z.g[1])))/g,k=Math.min(d,T),r=Math.max(0,d-T),e=Math.exp(-r*5);
  return{x:Math.max(436+60*hz(z.r,3),z.g[0]+z.vx*k+z.vx*.12*(1-e)),y:Math.min(z.sol,z.g[1]+z.vy*k+g*k*k/2)-(r>0?Math.abs(Math.sin(r*10))*12*e:0),a:d<T?z.w*k*(1-.3*k/T):mel(z.w*T*.7,z.a1,1-Math.exp(-r*9)),s:1,au:r>0?1:0,r}};
const morceaux1=(c,v,quoi)=>{const im=image1(c),k=E1.k,d=ral1(v);if(v<N1.eclat)return;
  E1.P.forEach((z,i)=>{const q=place1(z,d),G=quoi==='pres'?z.pres:!z.pres&&(quoi==='sol'?q.au:!q.au);if(!G)return;
    if(z.pres){/* ceux qui viennent vers l'objectif : ils grossissent, noirs, et sortent du cadre */const t=d/.55;if(t>=1)return;const s=1+3.4*t*t,x=mel(z.g[0],(i%2?1180:-190)+90*hz(i,60),t),y=z.g[1]-170*Math.sin(t*2.4)+210*t*t;c.save();c.translate(x,y);c.scale(s,s);poserMorceau(c,z,z.w*t*.8,6,.25+.6*t);c.restore();return}
    if(q.au&&!z.base){c.fillStyle='rgba(4,12,18,.5)';c.beginPath();c.ellipse(q.x+5,z.sol+5+z.r*.3,z.r*.95,5+z.r*.12,0,0,TAU_);c.fill()}
    c.save();c.translate(q.x,q.y);const p=q.au&&!z.base?lis(fen(q.r,0,.12)):0;c.scale(1,1-.42*p);poserMorceau(c,z,q.a,z.base?0:7,sombre_*.8);c.restore()})};let sombre_=0;
/* le choc des sabots couche ce qui restait debout : les morceaux glissent derrière lui, à plat, et y restent jusqu'au bout du chapitre */
const rep1=i=>{const g=i%5<2,u=hz(i,71);return{x:g?492+118*u:742+176*u,y:452+22*hz(i,72),a:(hz(i,73)-.5)*.7,s:.5+.2*hz(i,74)}};
const restes1=(c,v)=>{const L=E1.P.map((z,i)=>[z,rep1(i),i]).filter(e=>!e[0].pres).sort((a,b)=>a[1].y-b[1].y),n=v-N1.choc;for(const [z,R,i]of L){const q=fen(n,.03+.1*hz(i,75),.5+.2*hz(i,76)),e=vif(q),p=place1(z,ral1(v)),k0=z.base?1:.58,x=mel(p.x,R.x,e),y=mel(p.y,R.y,q*q)-(60+50*hz(i,77))*Math.sin(Math.PI*q)*(1-q*.4),k=mel(k0,.4,lis(q)),s=mel(1,R.s,e);
    if(q>=1||!z.base){c.fillStyle='rgba(4,12,18,.5)';c.beginPath();c.ellipse(x+4,Math.max(y,R.y)+4,z.r*s,3+z.r*.1*s,0,0,TAU_);c.fill()}
    c.save();c.translate(x,y);c.scale(s,s*k);poserMorceau(c,z,mel(p.a,R.a+(z.P.length%2?1.2:-1.2),e),mel(z.base?0:7,9,q),.25);c.restore()}};
/* les mêmes, cuits, pour les scènes d'après */
let RS1=null;const restesPoses=c=>{const d=c.getTransform().d;/* cuit dans un calque : sa hauteur n'est pas celle de l'écran, l'échelle vient du repère */if(!E1.im||E1.k<d*1.45)image1(c,d);if(!RS1){const k=Math.min(2.25,d)*1.3,e=document.createElement('canvas');e.width=620*k;e.height=130*k;const g=e.getContext('2d');g.setTransform(k,0,0,k,-430*k,-390*k);restes1(g,99);RS1=e}c.drawImage(RS1,430,390,620,130)};
const sol1=()=>[[N1.eclat,14],[N1.eclat+.12,9],[N1.choc,16],[N1.choc+.12,8]];
/* le bois se fend de haut en bas : la fente commune (LB.fx.fente), son bord sombre, puis le jour vert qu'elle laisse voir ; deux gerçures en partent. q : ce qui est ouvert */
const VERT1=['#10200c','#2f5220','#5f9038','#9ccf66','#d2f2a6','#fbffe8'],BRAN1=[[1,-13,15],[2,12,19]];
const fissure1=(c,F,q,k,v)=>{const S_=(F[0][0]|0)%50,n=F.length-1,m=n*q,sou=[];/* la ligne suit le fil : une courbe, que la cassure déchire menu */for(let i=0;i<=22;i++){const u=i/22*m,a=Math.min(n-1,u|0),z=lis(u-a);sou.push([mel(F[a][0],F[a+1][0],z),mel(F[a][1],F[a+1][1],u-a)])}
  const ou=(Q,l,s)=>{const P=LB.fx.casse(Q,3.2,2.1,s),f=z=>(i,u)=>.12+l*z*Math.pow(Math.sin(Math.PI*Math.min(1,.04+.96*u)),.75);LB.fx.fente(c,P,f(1),['#0a1307','#1c2f10','rgba(170,206,112,.4)'],s,1);const A=c.globalAlpha;c.globalAlpha=A*(.75+.25*Math.sin(v*13+s));LB.fx.fente(c,P,f(.42),['#d6f7a0','#86bf4c','#f2ffd4'],s,1);c.globalAlpha=A};
  c.save();c.globalAlpha*=Math.min(1,q*5);LB.matiere.coule(c,sou,u=>8*k*Math.sin(Math.PI*c1(.08+.9*u)),.3*q,v,VERT1);ou(sou,2.7*k*(.35+.65*q),S_);BRAN1.forEach(([i,dx,dy],j)=>{const z=c1((m-i)*1.4);if(z<.1||!F[i])return;const p=sou[Math.min(22,Math.round(i/m*22))];ou([p,[p[0]+dx*z*.55*k,p[1]+dy*z*.3],[p[0]+dx*z*k,p[1]+dy*z]],1.1*k,S_+j+3)});c.restore()};
function peint(c,t){const T=t;image1(c);c.save();
  const ap=v>=N1.eclat,d=v-N1.eclat,lum=lis(fen(v,N1.choc,N1.choc+1.1)),gr=ap?lis(fen(v,5.9,7.1))*(1-lis(fen(v,N1.choc-.25,N1.choc+.16))):0;
  const gronde=ap?0:1.7*lis(fen(v,...N1.gronde)),se=chocs(v,sol1())+gronde;vise(c,cam1(v),v,se);
  /* 1. le monde. Pendant qu'il se cabre, le lointain vient vers nous et la lune grossit derrière lui ; lui ne change pas de taille */
  lointain(c,T,gr,2.62,()=>decor(c,W,H,t,{noCortege:true,noSonneur:true,branch:BRANCH.back}),{dx:20});
  if(ap){/* le jour vert qu'il gardait en lui sort d'un coup, derrière lui */const f=Math.exp(-d*2.1);const L={r:900,a:[]};for(let i=0;i<17;i++)L.a.push([i*TAU_/17+.3*hz(i,5),.03+.06*hz(i,3),.6+.5*hz(i,6)]);rais_(c,706,330,L,.75*f,'198,240,140');halo(c,706,330,520,'190,236,130',.8*f)}
  const ombre=ap?mel(.95,.0,lum):0;
  /* 2. la souche fermée, puis ses restes */
  if(!ap){c.save();BN.naitre(c,mel(1.42,1.49,fen(v,2.35,N1.yeux)),T,K1);c.restore()}
  else{BRANCH.set({k:'sol'});sombre_=gr;const tombes=()=>{BRANCH.ground(c);CH.morceau(c,2,...P2.ramure.sol[1],1);BN.armDown(c,1,K1.STX,K1.STY)};/* la ramure du Chef, la branche et le bras de la souche sont déjà à terre : ils y sont encore au combat */if(v<N1.choc){tombes();morceaux1(c,v,'sol')}else{restes1(c,v);tombes()}}
  /* 3. la nuit d'avant l'éclat : il ne reste que la sève, puis rien, puis deux yeux */
  if(!ap){const n=1,L=[HXF+62,HYF-150],y=vif(fen(v,N1.yeux,N1.yeux+.16))*(1-bmp_(v-N1.clin,.07,.12)),gg=lis(fen(v,...N1.gronde));
    const Lh=veilleur(c,T,'idle',{},0);noir(c,.985*n,[[Lh[0],Lh[1],120+8*Math.sin(v*9),.75],[703,300,190,.10*(y)+.2*gg]]);
    /* dernières braises dans les fentes */const br=n*(1-lis(fen(v,2.7,3.8)));if(br>0)for(let i=0;i<16;i++){const x=610+190*hz(i,1),h=300+170*hz(i,2);halo(c,x,h,16+10*hz(i,3),'255,120,40',.55*br*(.5+.5*Math.sin(v*7+i)))}
    if(y>.02||gg>0){const y0_=277;for(const [x,s]of[[686,1],[727,-1]]){yeux1(c,x,y0_,s,y,v,gg)}
      /* la fente s'ouvre du dedans : un fil de jour vert qui tremble et s'élargit */if(gg>0){halo(c,706,300,190,'176,232,110',.42*gg);for(const [F,z_,d0]of[[[[706,352],[699,372],[711,398],[702,428],[709,470]],1,0],[[[664,286],[655,316],[664,346],[648,384],[652,430]],.8,.2],[[[750,282],[760,312],[751,346],[768,392],[762,440]],.8,.35]]){const g2=c1((gg-d0)/(1-d0));if(g2<=0)continue;fissure1(c,F,g2,z_,v)}
        const G=[];for(let i=0;i<14;i++){const q=(v*1.3+hz(i,4))%1;G.push([703+(hz(i,5)-.5)*70*q,300+(hz(i,6)-.5)*200-30*q,2*(1-q)*gg,i+v*5])}LB.matiere.grains(c,VERT1,G,.86,.9);}}}
  /* 4. la bête : noire contre la lune, puis la lumière lui revient */
  if(ap){const lisr=mel(.95,0,lum);
    c.save();c.translate(0,0);gcorps(c,g=>cerf1(g,v),{sombre:ombre*.96,nuit:'5,10,17',bord:lisr>.03?[0,4,'#eaf3dc',lisr]:null,z:[330,-40,1130,540]});c.restore();
    /* son œil brûle dans le noir */if(ombre>.05){const q=oeilCerf({pitch:PI1.pit(v),neck:PI1.nk(v),head:PI1.hd(v),bx:PI1.bx(v),drop:PI1.dr(v),x:PI1.x(v),y:PI1.y(v)});halo(c,q[0],q[1],54,'170,236,90',.75*ombre);c.save();c.globalAlpha=ombre;c.translate(q[0],q[1]);c.rotate(q[2]);c.fillStyle='#c9ff7a';c.beginPath();c.ellipse(0,0,8,3.6,-.15,0,TAU_);c.fill();c.fillStyle='#fbffe2';c.beginPath();c.ellipse(0,0,4,1.9,-.15,0,TAU_);c.fill();c.restore()}
    if(v<N1.choc)morceaux1(c,v,'air');const b=700;
    gbois(c,b,320,d,60,760,71,-1.57,3.2,512,['#130e09','#3a2b19','#594028','#a08457']);gbois(c,b,250,d-.03,36,900,72,-1.4,2.2,516);
    if(d<1.5)nue(c,430,960,512,120*vif(d/.4),(1-lis(fen(d,.35,1.5))),T,5,['#3a4a3a','#7a8c64','#c3cf94'],.5);
    /* son souffle */{const q=v-7.05;if(q>0&&q<1.5)brum(c,[260,-120,740,260],g=>{for(let i=0;i<16;i++){const s=q-i*.05;if(s<=0||s>1)continue;const m=oeilCerf({pitch:PI1.pit(v),neck:PI1.nk(v),head:PI1.hd(v),bx:PI1.bx(v),drop:PI1.dr(v),x:PI1.x(v),y:PI1.y(v)}),x=m[0]-46-150*vif(s)-20*hz(i,2),y=m[1]-18-90*s+30*(hz(i,3)-.5)*(1+s),R=12+44*s;g.globalAlpha=.55*(1-s)*Math.min(1,s*8);g.drawImage(bouf(['#8fa79c','#c7d6c6','#f3f6e6'],i%4),x-R,y-R,2*R,2*R)}g.globalAlpha=1})}
    /* le choc des sabots */{const q=v-N1.choc;if(q>0){poud(c,600,506,q*1.5,1.8,81);gbois(c,600,500,q,26,430,83,-1.57,2.6,518,['#1a1a14','#2c2c22','#4b4633','#817757']);LB.fx.onde(c,600,504,60+720*vif(q/.7),8+44*c1(q/.7),c1(q/.7),14,['#5d7469','#dfe8cf'],2);if(q<1.4)nue(c,360,860,518,60*vif(q/.35),1-lis(fen(q,.25,1.4)),T,6,['#35505a','#6d8c8c','#b9cfc0'],.5)}}
    /* le Veilleur : repoussé par l'éclat, il lève sa lumière ; le choc le fait glisser */
    {const x=-46*vif(fen(v,N1.eclat+.05,N1.eclat+.5))-26*vif(fen(v,N1.choc+.05,N1.choc+.5))+72*lis(fen(v,9.7,10.6)),hu=Math.max(bmp_(v-N1.eclat-.02,.06,.5),bmp_(v-N1.choc-.03,.06,.45)),le=lis(fen(v,6.3,6.8))*(1-lis(fen(v,8.3,8.6)));
      const mar=fen(v,9.7,10.6),p=hu>.05?['hurt',{k:hu*.8}]:mar>0&&mar<1?['walk',{vit:70}]:le>.02?['raise',{k:le,glow:1}]:['idle',{}];const g0=toile_('v',c);g0.setTransform(c.getTransform());const L=veilleur(g0,T,p[0],p[1],x);g0.setTransform(1,0,0,1,0,0);g0.globalCompositeOperation='source-atop';g0.fillStyle='rgba(4,9,16,'+.55*gr+')';g0.fillRect(0,0,g0.canvas.width,g0.canvas.height);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(g0.canvas,0,0);c.restore();halo(c,L[0],L[1],130,'255,196,104',.4+.2*gr)}
    morceaux1(c,v,'pres');
    /* feuilles arrachées à la voûte */RAM.leafRain(c,700,100,d,30,5);RAM.leafRain(c,520,80,v-N1.choc,30,7)}
  c.restore();DEC.front(c);bandes(c,lis(fen(v,2.3,3))*(1-lis(fen(v,9.4,10.2))))}
const FN={over:1,fin:c=>{const k=lis(fen(v,...N1.nuit))*.985;if(k>0)voile(c,'rgba(3,6,11,'+k+')')}},FT={tout:peint,over:1,vg:()=>lis(fen(v,9.4,11))};
return{restes:restesPoses,cuire:c=>{image1(c)},film:u=>{v=u;return v<N1.nuit[1]?FN:FT}}})();
