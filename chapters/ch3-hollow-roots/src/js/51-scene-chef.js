/* ---------- CHEF3 : la fusion et la chute du chef, vues par le film (planche docs/planches/src-c3-spectacle, scènes 4, validée le 25 déc. 2026) ----------
   Gestes et instants : ceux du jeu (38-p2-render.js, 39-fin-chef.js, SP.p2). Ici : la caméra, la lune qui grossit derrière lui, les mains de tout près, et la charge sous les dalles qui ouvre la phase III.
   MARQ : les fentes du sol et les dalles retournées, gardées jusqu'à la fin du chapitre (LIEU, 12-lieu.js). ---------- */
const CHEF3=(()=>{
const {HZ:hz,cl:c1,sm:lis,eo:vif,w:fen,lp:mel,rais:rais_,bouffee:bouf,brume:brum,nuee:nue,poudre:poud,bois:gbois,corps:gcorps}=LB.grands,{TAU_,piste,bmp_,chocs,camera,coupeCam,vise,voile,noir,halo,bandes,veilleur,lointain,contreJour,couper,chemin,cuireMorceaux,poserMorceau,oeilCerf,crete,toile_,poud5,yeux1,geo}=OUT3;let v=0;
/* --- la fusion ; v : secondes depuis le début de l'entrée --- */
const CAM4=coupeCam([[0,6.55,[[0,1.5,330,390],[.8,1.4,370,380],[2.3,1.25,640,280],[3.5,1.3,650,290],[4.4,1.55,660,240],[4.75,1.3,610,260],[5.8,1.25,600,270],[6.05,1.4,600,350],[6.55,1.4,600,360]]],
 [6.55,8.75,[[6.55,2.5,700,410],[7.3,2.7,704,385],[7.95,2.45,700,330],[8.75,2.15,694,285]]],
 [8.75,99,[[8.75,1.12,600,280],[9.6,.92,540,262],[11.1,.86,520,250],[11.5,.84,520,250],[11.9,.98,500,262],[13.6,1,480,270]]]]);
const lune4=v=>lis(fen(v,8.6,10.2))*(1-lis(fen(v,11.9,13.2)));
/* les mains : [instant de la prise, prise dans le repère de son buste, d'où elle vient (monde), taille, robe]. Elle se lance, s'ouvre, se referme d'un coup sec, puis tire */
const MA4=[[6.95,[-34,-34],[628,470],27,0],[7.3,[36,-22],[782,474],28,1],[7.62,[-30,-72],[612,440],27,0],[7.95,[42,-74],[806,440],28,1],[8.26,[-24,-90],[640,452],29,0],[8.5,[30,-112],[790,424],29,1]];
const mains4=(c,v)=>{const W_=FU.toW;if(!W_)return;EG.ctx(c,2.4);for(const [t0,loc,A,z,m]of MA4){const u=v-t0+.26;if(u<=0)continue;const q=fen(u,0,.26),d=v-t0,G=W_(loc),e=q*q*(3-2*q),tire=4*Math.exp(-Math.max(0,d)*6)*(d>0?Math.sin(d*34):0),s=m?1:-1,
    H=[mel(A[0],G[0]+s*7,e)+s*30*Math.sin(q*Math.PI),mel(A[1],G[1]+8,e)-34*Math.sin(q*Math.PI)+tire+(d>0?2*Math.sin(v*3+t0*5):0)],K=EG.plie(A,H,74,66,s*-1),P=EG.ligne(A,[K[0],K[1]+0],H,.34);
    const an=Math.atan2(G[1]-14-H[1],G[0]-s*12-H[0]),f=d>0?vif(d/.09):0;
    if(d>-.02){c.fillStyle='rgba(4,8,5,.42)';c.beginPath();c.ellipse(H[0]+4,H[1]+5,z*.62,z*.4,an,0,TAU_);c.fill()}
    RAM.rz(c,P,0,0,{w:k=>13-4.2*Math.sin(Math.PI*Math.min(1,k*1.15))*k-3.4*k+2.2*Math.exp(-Math.pow((k-.5)/.09,2)),epi:0,pas:5,le:7,sd:t0*10|0,back:0});EG.main(c,H,an,z,EG.BOISL,mel(1,.35,f),mel(0,.85,f),false,v*3+t0);
    if(d>0&&d<.6)eclats(c,H[0],H[1],d,8,['#5d6a3c','#6d5236','#a08455'],120,t0*100|0,520,420)}};
/* les égarés gardent la finesse du combat : un gros plan n'en recuit pas un second jeu */
const serre=K=>{ZE=Math.max(1,K[0]);return K};
/* le film de la fusion ; toW : du repère du chef au monde (38-p2-render.js) */
const FU={get sansNom(){return v<11},toW:null,pose:X_=>vise(X_,serre(CAM4(v)),v,chocs(v,[[6.02,8],[6.95,4],[7.3,4],[7.62,4],[7.95,5],[8.26,5],[8.5,6],[8.76,9],[11.5,9]])),
  fond:(x,D,t)=>lointain(x,t,lune4(v),2.25,D,{dy:74,rgb:'240,232,180',br:['#1f3a36','#4a6a58','#a8b48c'],col:'#07110f',sol:478}),
  corps:fn=>contreJour(fn,Math.max(.88*lune4(v),.3*lis(fen(v,6.5,6.9))*(v<8.75?1:0)),'#f6eec0','4,10,10'),
  apres:x=>{if(v>=6.55&&v<8.75){/* de tout près : la sève les tire vers lui */noir(x,.42,[[706,350,260,1],[700,250,220,.9]],'#04100c');mains4(x,v)}},
  fin:c=>{for(const d of[v-6.55,v-8.75])if(d>=0&&d<.14)voile(c,'rgba(2,6,6,'+(1-d/.14)*.8+')');bandes(c,1-lis(fen(v,12.4,13.3)))}};
/* La chute : gestes et temps du jeu jusqu'à 9,8 s. La lune grossit derrière lui quand la souche le jette, puis quand il lève son bâton une dernière fois ; ses yeux s'éteignent de tout près ; et ce qui dormait sous les dalles charge le Veilleur . */
const GY=482,S4={saut:[3.3,3.85,4.4,4.75],leve:[6.75,7.2,7.75,8.15],yeux:8.95,charge:10.62,front:[10.75,11.95],cabre:[11.9,12.3],plonge:[12.75,13.1],fin:14};
const CAM5=coupeCam([[0,S4.yeux,[[0,1,480,270],[1.2,1.05,520,260],[1.9,1.14,600,250],[2.7,1.28,650,250],[3.3,1.12,620,250],[3.9,.98,560,250],[4.35,1.0,580,262],[4.56,1.22,640,320],[5.6,1.24,640,320],[6.7,1.12,600,290],[7.2,.96,560,262],[7.7,.94,560,260],[8.15,1.25,620,320],[8.95,1.4,620,350]]],
 [S4.yeux,S4.charge,[[8.95,1.95,590,335],[9.8,2.1,585,345],[10.62,2.3,600,335]]],
 [S4.charge,99,[[10.62,1.75,560,452],[11.1,1.8,450,448],[11.95,1.6,320,400],[12.4,1.4,330,350],[12.9,1.4,335,355],[13.3,1.12,450,290],[14,1.02,480,270]]]]);
const lune5=u=>Math.max(lis(fen(u,S4.saut[0],S4.saut[1]))*(1-lis(fen(u,S4.saut[2],S4.saut[3])))*.8,lis(fen(u,S4.leve[0],S4.leve[1]))*(1-lis(fen(u,S4.leve[2],S4.leve[3]))));
/* tête de la charge : elle file sous les dalles, accélère, et se cabre devant la lanterne */
const tete5=u=>mel(640,296,Math.pow(fen(u,...S4.front),1.35));
const ARC5=Array.from({length:11},(_,i)=>{const x=640-i*33;let a=S4.front[0],b=S4.front[1];for(let k=0;k<22;k++){const m=(a+b)/2;tete5(m)>x?a=m:b=m}return{x,t:a,h:34+34*hz(i,91)+i*3,w:26+15*hz(i,92),e:11+i*.9+5*hz(i,93),y:GY+4+(i%3)*9}});
const DAL5=Array.from({length:26},(_,i)=>{const z=ARC5[Math.min(10,i*11/26|0)];return{x:z.x+(hz(i,95)-.5)*46,t:z.t+.02+.05*hz(i,96),vy:-210-190*hz(i,97),vx:(hz(i,98)-.62)*120,y:GY+2+hz(i,99)*26,r:7+9*hz(i,100),s:hz(i,101)*6}});
/* un éclat de dalle : la pierre du sol, avec sa tranche. En l'air il tourne ; à terre il est à plat, sa face vers le ciel, la tranche vers nous */
const dalle5=(c,z,u)=>{const v=u-z.t;if(v<0)return;const T=-2*z.vy/900,b=Math.min(v,T),q=fen(v,T,T+.25),x=z.x+z.vx*b+z.vx*.08*q,y=z.y+z.vy*b+450*b*b-5*Math.sin(q*Math.PI),r=z.r,C=DV.pal(),M=DV.mix,h=n=>hz(Math.round(z.s*97),n),a=v<T?z.s+v*(z.vx>0?7:-8):(h(1)-.5)*.16,f=v<T?.45+.4*Math.abs(Math.sin(v*9+z.s)):.36,e=r*(.3+.14*h(2)),t=.2*h(3);
  c.fillStyle='rgba(4,10,14,.45)';chemin(c,[[x-r*1.35,z.y+e+1],[x-r*.3,z.y-r*.1],[x+r*1.05,z.y+e*.4],[x+r*.8,z.y+e+2.4],[x-r*.8,z.y+e+3]]);c.fill();
  c.save();c.translate(x,y);c.rotate(a);const k=h(4)*.5-.25,P=[[-r*(.95+.1*h(5)),r*(.35-k)*f],[-r*(.6+.25*h(6)),-r*.75*f],[r*(.3+.3*h(7)),-r*(.95-k)*f],[r,-r*(.25+k)*f],[r*(.6+.25*h(8)),r*.8*f],[-r*.25,r*(.9+.2*h(9))*f]],bas=[P[0],P[5],P[4],P[3]];
  const S0=M(C.st[0],'#0a171d',.45),S1=M(C.st[0],C.st[1],.35),D0=M(M(C.st[1],C.sol[2],.5),C.st[0],t),D1=M(C.st[2],C.sol[0],.35);c.fillStyle=S0;chemin(c,bas.concat(bas.slice().reverse().map(p=>[p[0],p[1]+e])));c.fill();c.fillStyle=S1;chemin(c,[P[0],P[5],[P[5][0],P[5][1]+e],[P[0][0],P[0][1]+e]]);c.fill();
  c.fillStyle=D0;chemin(c,P);c.fill();c.fillStyle=M(D0,D1,.3);chemin(c,[P[1],P[2],[r*.25,r*.05*f],[-r*.5,r*.2*f]]);c.fill();c.fillStyle=M(D0,S0,.25);chemin(c,[P[5],P[4],[r*.3,r*.3*f]]);c.fill();c.strokeStyle=M(D0,D1,.75);c.lineWidth=.8;c.beginPath();c.moveTo(P[1][0],P[1][1]);c.lineTo(P[2][0],P[2][1]);c.lineTo(P[3][0],P[3][1]);c.stroke();c.restore()};
/* une fente : le joint entre deux rangées de dalles qui s'ouvre, le plus proche du point voulu ; deux joints de côté cèdent avec lui. Jamais un trait à travers une dalle */
const JO5={};
const joints5=(x,y,w_)=>{const K=(x|0)+'_'+(y|0)+'_'+(w_|0);if(JO5[K])return JO5[K];const L=[];DV.dalles(q=>L.push(q));let b=1e9,yr=y;for(const q of L){const m=(q[2][1]+q[3][1])/2,d=Math.abs(m-y);if(Math.min(q[2][0],q[3][0])<x+w_&&Math.max(q[2][0],q[3][0])>x-w_&&d<b){b=d;yr=m}}
  const co=[];for(const q of L){const m=(q[2][1]+q[3][1])/2;if(Math.abs(m-yr)<1.5&&q[2][0]>x-w_*.8&&q[2][0]<x+w_*.8)co.push([q[2],q[1]])}return JO5[K]={y:yr,co:co.slice(0,2)}};
const fente5=(c,x,y,w_,k)=>{if(w_<2)return;const J=joints5(x,y,Math.max(24,Math.round(w_/12)*12)),n=13,H=[],B=[],h=(i,m)=>hz(i*3+m,x|0),C=DV.pal(),M=DV.mix;for(let i=0;i<=n;i++){const q=i/n,e=Math.pow(Math.sin(Math.PI*q),.7)*(1.6+4*h(i,1))*k,d=(h(i,2)-.5)*2.2*k,X=x-w_+2*w_*q+(i&&i<n?(h(i,3)-.5)*w_*.09:0);H.push([X,J.y-e*.6+d*.4]);B.unshift([X+(h(i,4)-.5)*3,J.y+e*.75+d*.4])}
  const cote=J.co.map(([a,b])=>{const u=.75*k,d=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];return[[a[0]-2,a[1]+1],d,[a[0]+2.4,a[1]+1]]});
  /* le trou, la coupe des dalles du fond (on la voit d'en haut), la terre, les miettes restées au bord */c.fillStyle=M(C.terre,'#050b0f',.78);chemin(c,H.concat(B));c.fill();c.fillStyle=M(C.st[0],'#0a171d',.3);chemin(c,H.concat(H.map((p,i)=>[p[0],p[1]+Math.sin(Math.PI*i/n)*(1.1+.9*h(i,5))*k]).reverse()));c.fill();
  c.strokeStyle=M(C.sol[2],C.sol[0],.35);c.globalAlpha*=.6;c.lineWidth=.8;c.beginPath();for(let i=1;i<n;i++)if(h(i,6)<.7){const a=B[i],b=B[i+1];c.moveTo(a[0],a[1]+.4);c.lineTo(b[0],b[1]+.4)}c.stroke();c.globalAlpha/=.6;
  for(let i=1;i<n;i++)if(h(i,7)<.55){const p=B[n-i],s=(.9+1.7*h(i,8))*k,X=p[0],Y=p[1]+1.5+3*h(i,9);c.fillStyle=M(C.terre,C.st[0],h(i,2));chemin(c,[[X-s*1.3,Y+s*.5],[X-s*.5,Y-s*.7],[X+s*.6,Y-s*.6],[X+s*1.4,Y+s*.5]]);c.fill()}
  c.fillStyle=M(C.terre,'#050b0f',.78);for(const t of cote){chemin(c,t);c.fill()}};
const charge5=u=>{const c=X;if(u<S4.front[0]-.05)return;
  /* les fentes restent : la phase III s'ouvre sur ce sol-là */
  for(const z of ARC5)if(u>z.t)fente5(c,z.x,z.y+3,z.w*1.05*Math.min(1,(u-z.t)/.12),1);
  ARC5.forEach((z,i)=>{const v=u-z.t;if(v<0)return;const D_=Math.min(.62,11.95-z.t+.1),h=v<.16?vif(v/.16):v<D_?1-.1*Math.sin((v-.16)*9):Math.max(0,1-lis((v-D_)/.4));if(h<=0)return;
    const P=[];for(let j=0;j<=10;j++){const q=j/10;P.push([z.x+(q-.5)*2*z.w+5*Math.sin(q*6+u*9+i)*h,z.y+8-Math.sin(q*Math.PI)*(z.h+8)*h+(i%2?1:-1)*3*Math.sin(q*9)])}
    c.save();c.beginPath();c.rect(z.x-120,z.y-200,240,203);c.clip();RAM.rz(c,P,0,0,{w:q=>z.e*(.75+.35*Math.sin(Math.PI*q)),epi:1,pas:5,le:10,sd:i+3});c.restore()});
  DAL5.forEach(z=>dalle5(c,z,u));
  ARC5.forEach((z,i)=>{const v=u-z.t;if(v>0&&v<.7)eclats(c,z.x,z.y,v,4,['#2a1f13','#3a2c1a','#46513c'],170,500+i,z.y+6,700)});
  /* elle se cabre devant lui, plus haute que lui, hésite devant la flamme, puis plonge */
  const k=vif(fen(u,...S4.cabre))*(1-lis(fen(u,...S4.plonge)));if(k>.01){const f=lis(fen(u,12.3,12.6)),pl=lis(fen(u,...S4.plonge));for(const [dx,H,e,sd]of[[46,230,20,21],[0,330,32,7],[92,165,15,33]]){const P=[],n=14;for(let j=0;j<=n;j++){const q=j/n;P.push([330+dx+16*Math.sin(q*3.6+dx+u*2.4)*(.4+q)+k*(H*.2)*Math.sin(q*Math.PI)-k*(H*.42)*q*q*q*(1-.55*f)+30*pl*q,GY+16-H*k*Math.sin(Math.min(1,q*1.12)*1.5)+H*.3*Math.max(0,q-.72)*q*2.4*(1-f*.45)])}
      el(322+dx,GY+8,e*2.1,6,'rgba(4,6,3,.5)');c.save();c.beginPath();c.rect(100,0,700,GY+11);c.clip();RAM.rz(c,P,0,0,{w:q=>e*(1.1-.92*q),epi:1,pas:5,le:12,sd});c.restore()}
    fente5(c,350,GY+11,58,1.2)}};
/* les mêmes fentes et dalles retournées, une fois la charge passée : elles restent jusqu'au bout du chapitre */
const marques5=c=>{for(const z of ARC5)fente5(c,z.x,z.y+3,z.w*1.05,1);fente5(c,350,GY+11,58,1.2);DAL5.forEach(z=>dalle5(c,z,99))};
/* les fentes d'où la racine est sortie : elles sont là quand le combat commence */
const marques0=c=>{for(const [dx,dy,w_]of[[44,3,34],[-40,7,26],[86,9,24]])fente5(c,528+dx,470+dy,w_,1)};
const hero5=t=>{const u=t-S.koT;if(u<S4.charge)return null;const a=fen(u,11.35,11.8),dx=-46*lis(a);if(a>0&&a<1)return{pose:'walk',o:{vit:-46/.45*6*a*(1-a)*.6},dx};const k=lis(fen(u,11.8,12.05))*(1-lis(fen(u,13.1,13.7)));return k>.01?{pose:'raise',o:{k:.9*k},dx}:{pose:'idle',o:{lamp:1},dx}};
const CHU={toW:null,pose:X_=>vise(X_,serre(CAM5(v)),v,chocs(v,[[1.25,10],[S4.saut[1]-.05,8],[4.52,12],[8.12,10],[10.75,7],[11.95,10],[13.05,7]])+(v>10.7&&v<12?2.5:0)),
  fond:(x,D,t)=>lointain(x,t,lune5(v),2.05,D,{dy:60,rgb:'240,232,180',br:['#1f3a36','#4a6a58','#a8b48c'],col:'#07110f',sol:480}),
  seul:()=>lune5(v)>.02,corps:fn=>contreJour(fn,.86*lune5(v),'#f6eec0','4,10,10'),sous:charge5,hero:hero5,
  apres:x=>{const y=fen(v,S4.yeux,S4.yeux+.3)*(v<S4.charge?1:0);if(y>0)noir(x,.62*y,[[600,330,230,.95],[250,430,120,.5]],'#04100c');
    if(v>=S4.charge&&v<13.6){const n=.4*(1-lis(fen(v,13,13.6)));noir(x,n,[[HXF-46+50,HYF-150,260,1],[tete5(v),GY-20,170,.8]],'#04100c')}
    for(const z of ARC5){const d=v-z.t;if(d>0&&d<1.3)poud5(x,z.x,z.y+4,d,.5,z.x|0)}const d=v-S4.plonge[1];if(d>0&&d<1.4)poud5(x,350,GY+10,d,1.1,77)},
  fin:c=>{for(const d of[v-S4.yeux,v-S4.charge])if(d>=0&&d<.14)voile(c,'rgba(2,6,6,'+(1-d/.14)*.8+')');bandes(c,lis(fen(v,2.2,2.8))*(1-lis(fen(v,13.3,13.9))))}};
return{S4,charge:charge5,fente:fente5,marques0,marques5,fusion:u=>{v=u;return FU},chute:u=>{v=u;return CHU}}})();
/* les marques au sol de l'état n (LIEU.E.marq) : 1 les fentes du perdu, 2 et la charge du Chef, 3 et les restes de la souche */
const MARQ={sol(c,n){if(!n)return;CHEF3.marques0(c);if(n>1)CHEF3.marques5(c);if(n>2)NAIS3.restes(c)}};
