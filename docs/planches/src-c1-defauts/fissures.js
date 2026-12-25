/* ===== 2 à 5. les chocs au sol : l'entrée sur le pont, la première rage, l'entrée au Clocher, l'atterrissage de l'intro. La trace reste ensuite ===== */
{const {S,ez,cl}=SP,HZ=LB.grands.HZ,P=BRD.outils,D=DECK,Rp=CASSE.rangs(P.dalles);let Rt=null;
const L8=(l,k)=>[[3.05,150,1],[.1,130,.95],[2.35,95,.8],[.85,90,.8],[3.75,85,.7],[-.6,80,.7],[1.6,60,.6]].map(([a,n,h])=>[a,n*k,h*l]);
const pont=c=>{c.drawImage(AV.nu,0,0,W,H)};
/* les marques du pont : x, y du choc, portée, fentes */
const M={
 e1:{lieu:'pont',R:Rp,src:pont,x:428,y:414,r:92,ry:23,L:L8(9,1.15),sd:3,eclats:7},
 intro:{lieu:'pont',R:Rp,src:pont,x:640,y:416,r:158,ry:27,L:L8(12,1.7),sd:33,eclats:14}};
/* pBridge rend le pont neuf, ou le pont cuit avec les marques déjà ouvertes */
const CUIT={};let act=[];AV.marques=a=>{act=a};
AV.pont=b=>{AV.nu=b;const f=act.filter(([,q])=>q>=1).map(([k])=>k);if(!AV.on||!f.length)return b;const n=f.join('+');if(!CUIT[n]||CUIT[n].b!==b)CUIT[n]={b,o:LB.ailes.layer(W,H,c=>{c.drawImage(b,0,0,W,H);f.forEach(k=>CASSE.sol(c,M[k]))},P.LAYER)};return CUIT[n].o};
/* en train de s'ouvrir : dessiné sur le sol, sous les ombres et le corps */
AV.vif=c=>{if(!AV.on)return;act.forEach(([k,q])=>{if(q>0&&q<1)CASSE.sol(c,{...M[k],q,eclats:0})})};
/* la lumière du décor passe par-dessus le sol : le creux, lui, reste dans l'ombre */
const CR={};AV.creuxSol=c=>{if(!AV.on)return;act.forEach(([k,q])=>{if(q<1||!AV.nu)return;const o=CR[k]||(CR[k]=LB.ailes.layer(W,H,c=>CASSE.sol(c,M[k]),P.LAYER));c.save();c.globalAlpha=.62;c.drawImage(o,0,0,W,H);c.restore()})};
const ouv=u=>u<=0?0:u>=.16?1:ez(u/.16)*.999;
/* au choc, des éclats de dalle sautent du trou et retombent ; le poids se voit */
const sautent=(c,x,y,u,n,k,sd,m)=>{if(u<=0||u>1)return;for(let i=0;i<n;i++){const a=HZ(i,sd)-.5,v=130+200*HZ(i,sd+1),X=x+a*110*k+a*300*k*u,Y=y-v*k*u+560*u*u,y1=y+(HZ(i,sd+2)-.5)*22;if(Y<y1)FXN.pierre(c,X,Y,3+6*HZ(i,sd+3)*k,u*(i%2?8:-7)+i,m,0,i)}};
/* ---- 2. l'entrée de la phase I ---- */
AV.solE1=(c,t)=>AV.vif(c);AV.apresE1=(c,t)=>sautent(c,M.e1.x,M.e1.y,t-E1.abat,16,1,31,'feu');
const init1=su=>()=>{SP.p1();G.suite=su};
const D1=5.0;S.entree1={len:3.5+3,va(v){const t=D1+v;if(t<E1.fin){if(!G||v<.02)init1(false)();G.time=20+v;AV.marques([['e1',ouv(t-E1.abat)]]);ENT1.render(ctx,t)}
 else{AV.marques([['e1',1]]);SP.rejoue('e1c',t-E1.fin,()=>SP.p1(),{garde:()=>{SP.pare();G.php=4;AV.marques([['e1',1]])}})}}};
/* ---- 3. la première rage ---- */
const calme=()=>{for(let i=0;i<80;i++){SP.avance(1/60);if(R||Q)(R||Q).boss.wait=99;if(i%8===0)SP.image()}};
/* quelques fentes prolongent la zone cassée ; elles restent, froides */
const F1={lieu:'pont',R:Rp,src:pont,x:BX-24,y:412,r:150,ry:30,sd:14,sansDalles:1,L:L8(4,1.1)},F2={...F1,r:250,ry:44,sd:19,L:L8(4.6,1.3)};
[F1,F2].forEach((f,j)=>{f.C=[];const r=j?285:175;[3.0,2.5,.1,.62,3.7,-.5].forEach((a,i)=>f.C.push([CASSE.chemin(Rp,f.x+Math.cos(a)*r*.72,412+Math.sin(a)*r*.14,a,(j?130:95)*(.7+.5*HZ(i,j)),j*40+i*3+2),[4,3.2,3.8,3,2.6,2.4][i],0]))});
AV.froid=(c,n)=>{CASSE.sol(c,{...(n>1?F2:F1),q:1})};
/* le calque de braise : le fond des joints, moins les dalles ; puis le même, flou, pour la lueur sur les bords */
const BR={};const braise=n=>{if(BR[n])return BR[n];const o=LB.ailes.layer(W,H,c=>{AV.braise=(k,i)=>k>.55?(i%3?'#ff962f':'#f47a22'):k>.25?'#ee6a1f':'#b83c16';MARQUES.sol(c,n);AV.braise=null;CASSE.sol(c,{...(n>1?F2:F1),q:1,chaud:.8})},P.LAYER),f=document.createElement('canvas');f.width=o.width>>3;f.height=o.height>>3;const x=f.getContext('2d');x.imageSmoothingQuality='high';x.filter='blur(1.4px)';x.drawImage(o,0,0,f.width,f.height);return BR[n]={o,f}};
AV.rageSol=c=>{const m=G.marque;if(!m||!m.n)return;const u=G.time-m.t0;if(u<0||u>3.4)return;const k=(1-ez((u-.5)/2.7))*ez(u/.06)*(.9+.1*Math.sin(u*11)),B=braise(m.n);if(k<=.01)return;c.save();c.globalAlpha=k;c.drawImage(B.o,0,0,W,H);c.globalCompositeOperation='lighter';c.globalAlpha=.26*k;c.drawImage(B.f,LB.ailes.XL,0,LB.ailes.XR-LB.ailes.XL,H);c.restore()};
S.rage1={len:6,va(v){AV.marques([['e1',1]]);SP.rejoue('rage1',v,()=>{MARQUES.vide();SP.p1();G.bhp=5;calme();startFury(5)},{garde:()=>{SP.pare();G.php=4;AV.marques([['e1',1]])}})}};
/* ---- 4. l'entrée au Clocher ---- */
const X3=BX+C3X-60*C3;let q3=0;const E3M=()=>{Rt=Rt||CASSE.rangs(BEL3.pieces.dalles);return AV.e3m||(AV.e3m={lieu:'tour',R:Rt,x:X3-28,y:D+6,r:112,ry:26,L:L8(6.2,1.05),sd:23,eclats:8})};
AV.tour=q=>{q3=q};
AV.solTour=(c,pose)=>{if(!AV.on||q3<=0)return;const m=E3M();m.src=pose;CASSE.sol(c,{...m,q:q3})};
AV.apresE3=(c,t)=>sautent(c,X3-28,D+6,t-E3.choc,18,1.1,47,'nuit');
const D3=1.4;S.entree3={len:E3.fin-D3+3,va(v){const t=D3+v;if(t<E3.fin){if(!R||v<.02)SP.p3();AV.tour(ouv(t-E3.choc));R.time=t;ENT3.render(ctx,t)}else{AV.tour(1);SP.rejoue('e3c',t-E3.fin,()=>SP.p3(),{garde:()=>{SP.pare();R.php=4;AV.tour(1)}})}}};
/* ---- 5. l'intro : il se reçoit, puis le face-à-face, puis l'entrée en suivant ---- */
AV.apresIntro=(c,lt)=>sautent(c,M.intro.x,M.intro.y,lt-6.65,20,1.15,61,'feu');
S.atterrit={len:2.1+2.3+3,va(v){if(!G||v<.02){SP.p1();CK.vide()}G.time=20+v;
 if(v<2.1){const lt=6.2+v;AV.marques([['intro',ouv(lt-6.65)]]);plan(3,lt,10)}else if(v<4.4){AV.marques([['intro',1]]);plan(4,1.6+v-2.1,7.5)}
 else{G.suite=true;const t=SUITE_T.depart+v-4.4;AV.marques([['intro',1],['e1',ouv(t-E1.abat)]]);ENT1.render(ctx,t)}SP.voile(ctx,'#05030c',1-cl(Math.abs(v-2.1)/.12))}};
const plan=(i,lt,d)=>{const c=ctx;c.save();DA.plans[i](c,lt/d,20+lt,lt);c.restore()};
const n0=AV.net;AV.net=()=>{n0();act=[];q3=0;G=null;MARQUES.vide()};
}
