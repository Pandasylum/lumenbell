/* ================= Le spectacle, commun à toutes les scènes =================
   Un temps de film (tf) étire, retient ou presse le plan ; la nuit se perce autour des lanternes ; le géant se découpe sur le jour ; le dernier contre fait mal avant chaque fin.
   Une scène de film = { p plan, r son rendu, len, tf, SEC secousses, gr(T) tremblement, cj(T) contre-jour [ombre, liseré], nuit(T), trous(T,t) lumières [x, y, rayon, force], apres(c,T,t), pres(c,T) tout près de l'objectif, cam }. */
const temps=K=>T=>{for(let i=1;i<K.length;i++)if(T<=K[i][0]){const a=K[i-1],b=K[i];return lp(a[1],b[1],(T-a[0])/(b[0]-a[0]))}const a=K[K.length-2],b=K[K.length-1];return b[1]+(T-b[0])*(b[1]-a[1])/(b[0]-a[0])};
let CJ=null,DERG=null,DERA=null,FILM5=0;
/* le géant passe par ici dès qu'une scène le met à contre-jour */
{const d0=GT.draw;GT.draw=(c,P,t,o)=>{if(FILM5)DERG=[P,t,o];return CJ&&CJ[0]+CJ[1]>.01?contreJour(c,CJ[0],CJ[1],z=>d0(z,P,t,o)):d0(c,P,t,o)};GT.nu=d0;
/* où est la lanterne du vieil homme, d'où qu'il soit dessiné */const a0=AV.draw;AV.draw=(c,P,...r)=>{if(FILM5)DERA=[c.getTransform(),AV.geo(P).lant];return a0(c,P,...r)}}
const lantA=c=>{if(!DERA)return[-999,-999];const q=new DOMPoint(...DERA[1]).matrixTransform(DERA[0]).matrixTransform(c.getTransform().inverse());return[q.x,q.y]};

/* la nuit, percée de lumières */
const noirceur=(c,n,H,col)=>{if(n<.01)return;const M=c.getTransform(),z=Math.hypot(M.a,M.b),o=toile(2,c),A=o.canvas;o.fillStyle=col||'#05060d';o.fillRect(0,0,A.width,A.height);o.globalCompositeOperation='destination-out';for(const [x,y,r,k] of H||[]){if(!(r>1)||!(k>0))continue;const q=new DOMPoint(x,y).matrixTransform(M),g=o.createRadialGradient(q.x,q.y,0,q.x,q.y,r*z);g.addColorStop(0,'rgba(0,0,0,'+Math.min(1,k)+')');g.addColorStop(.35,'rgba(0,0,0,'+Math.min(1,k)*.8+')');g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.fillRect(q.x-r*z,q.y-r*z,2*r*z,2*r*z)}
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=n;c.drawImage(A,0,0);c.restore()};
/* un poids tombe : la cendre du sol part en deux rouleaux */
/* deux plans : la masse roule derrière les corps (dv 0), un filet bas passe devant leurs pieds (dv 1), plus près donc plus bas à l'image */
const ondeCendre=(c,x,y,d,k,seed,dv)=>{if(d<0||d>1.8)return;const bas=[0,7,2,9,4,8];for(let i=0;i<6;i++)for(const s of [-1,1]){const j=(i+(s>0?3:0))%6;if(dv)CD.bouffee(c,x+s*(70+i*104),y+13+bas[j],d-i*.075,86,17*k*(1-i*.09),seed+40+i*2+(s>0?1:0),{dur:.95,n:9,vx:s*120});else CD.bouffee(c,x+s*(46+i*92),y-20+bas[j],d-i*.065,100,64*k*(1-i*.1),seed+i*2+(s>0?1:0),{dur:1.1,n:17,vx:s*110})}
  if(!dv)for(let i=0;i<2;i++)LB.fx.onde(c,x,y,60+760*(1-Math.pow(1-cl((d-i*.09)/.7),2)),10+50*cl((d-i*.09)/.7),cl((d-i*.09)/.7),12-4*i,['#77808c','#eef1f2'],i*2)};
const pluie=(c,T,L,t0,a,b)=>{for(const [d0,x,z,s] of L){const d=T-t0-d0;if(d>0&&d<.8)roc(c,x,-90+1500*d*d,z,d*2.4+s,s,.0)}};
/* le dernier contre : e, secondes depuis le coup ; q, où il porte ; corps(c), celui qui le prend */
const dernierCoup=(c,e,q,corps,L)=>{if(e>1.9||e<-1.5)return;large(c,()=>{FD.charge(c,e+1.5,L||[HX+48,HY-142],1.5);FD.foudre(c,e+1.5,1.5,q,1,HY+4)});
  /* son corps, noir dans le blanc, puis suivi dans l'orage */if(e>=0&&e<1.75){c.save();c.globalAlpha=1-S01(e,1.3,.45);contreJour(c,lp(.97,.1,S01(e,.12,.3)),1-S01(e,.7,.6),corps);c.restore()}
  if(e>=0&&e<.24){LB.fx.lames(c,q[0],q[1],20+60*e,170,15,.4,17*(1-e/.24),OR3);LB.fx.etoile(c,q[0],q[1],72*(1-e/.24),6,.3,'#fffaf0',.34)}};
/* ce qui fume encore après le coup */
const fume=(c,q,d,D)=>{if(d<0||d>D)return;const a=1-ez(d/D);for(let i=0;i<14;i++){const u=(d*.7+i/14)%1;c.fillStyle='rgba(176,170,164,'+.3*a*Math.sin(PI*u)+')';c.beginPath();c.ellipse(q[0]+(H2(i,3)-.5)*90+20*u,q[1]-10-110*u,9+20*u,8+15*u,0,0,TAU);c.fill()}for(let i=0;i<26;i++){const u=(d*1.1+H2(i,6))%1;c.fillStyle='rgba(255,'+(200-70*u|0)+',110,'+a*(1-u)+')';c.beginPath();c.arc(q[0]+(H2(i,7)-.5)*130+22*u,q[1]+(H2(i,8)-.4)*90-60*u,2.6*(1-u*.5),0,TAU);c.fill()}};
/* le Veilleur est poussé : il glisse, les pieds dans la cendre */
const pousse=(E,L)=>{const p=E.p,m0=p.mil,dx=T=>{let x=0;for(const [t0,k,d] of L)x-=k*ez(S01(T,t0,d||.4));return x};E.dx=dx;p.sansV=1;p.mil=(c,t,X)=>{if(m0)m0.call(p,c,t,X);const x=dx(E.T);for(const [t0,k] of L)CD.bouffee(c,HX+x+34,HY+5,E.T-t0-.04,30+k*1.6,12+k*.4,61,{dur:.9,n:9,vx:-40});c.save();c.translate(x,0);dessVeilleur(c,t,p,X);c.restore()}};
const geste=t=>({k:'tenir',rel:1,from:1e9,t:t-RV.H});
/* le géant prend un coup : k force, d âge */
/* les scènes ont leurs propres chocs, validés : ceux des sorts ne s'y ajoutent pas */CHOCS.on=0;
const encaisse=(P,d,k)=>{if(d<0||d>2.4)return P;const a=d<.1?1-Math.pow(1-d/.1,3):Math.exp(-(d-.1)*2.6),b=Math.sin(Math.min(d,1.2)*9)*Math.exp(-d*3.2);return Object.assign({},P,{rot:P.rot+k*(.13*a+.05*b),dy:P.dy+k*30*a,bas:Math.min(.6,P.bas+k*.16*a),tr:P.tr-k*(.3*a-.14*b),ty:P.ty+k*8*a,ax:P.ax-k*9*a,by:P.by-k*10*a,br:P.br-k*.14*a,eff:Math.min(1,(P.eff||0)+k*a)})};
/* la cendre qu'un corps secoue : des flocons qui se détachent et tombent, jamais un ruban posé sur lui */
let EFFR=0;{const c0=D5.coulee;D5.coulee=(c,x,y,h,t,p,s)=>{if(!EFFR)return c0(c,x,y,h,t,p,s);s=s||1;const G=[],n=Math.round(9*Math.min(3,s)+1);for(let i=0;i<n;i++){const u=(t*(.75+.3*H2(i,71))+H2(i,72)+p*.37)%1,d=u*.95,Y=y-44+14*H2(i,73)+560*d*d;if(Y>y+h)continue;G.push([x+(H2(i,74)-.5)*46+(H2(i,75)-.5)*70*d,Y,(1.3+2.2*H2(i,76))*Math.min(1,s)*(1-u*.45),i+t*5])}CD.grains(c,G,.92,.95)}}
/* un choc en l'air, sur un corps : la poussière part de tous côtés, puis retombe. Aucune base plate */
const nuee=(c,x,y,d,r,seed,dur)=>{const D=dur||1.1,u=d/D;if(u<=0||u>=1)return;const e=1-Math.pow(1-u,3),B=[],G=[];for(let i=0;i<24;i++){const a=TAU*H2(i,seed),R=r*(.15+.95*H2(i,seed+1))*(.25+.75*e),k=(r*.15+5)*(.45+.9*H2(i,seed+2))*Math.sin(PI*Math.min(1,.28+u*.78));if(k>1)B.push([x+Math.cos(a)*R*1.1,y+Math.sin(a)*R*.85-r*.12*e+r*.75*u*u,k])}B.sort((p,q)=>p[1]-q[1]);CD.nuage(c,B,CD.jour(x)+.06,Math.min(.9,(1-u)*1.7));for(let i=0;i<20;i++){const a=TAU*H2(i,seed+5),R=r*(.6+1.2*H2(i,seed+6))*e;G.push([x+Math.cos(a)*R,y+Math.sin(a)*R+r*1.7*u*u,(1.2+2.2*H2(i,seed+7))*(1-u*.6),i+d*8])}CD.grains(c,G,.85,Math.min(1,(1-u)*2))};
/* ce qui est posé au sol passe sous les corps ; ce qui vole passe devant. E.ondes [départ, x, force, graine], E.pous [départ, nombre, graine, trou], E.tas [départ, dessin(c, âge)] */
const plans=E=>{if(E.pl)return;E.pl=1;const p=E.p,s0=p.sol,v0=p.dev,W={};const X0=(o,X)=>W[o[0]]||(E.T<o[0]?0:W[o[0]]=typeof o[1]==='function'?o[1](X):o[1]);
  p.sol=(c,t,X)=>{if(s0)s0.call(p,c,t,X);const T=E.T;POUS.ici=1;for(const [a,n,g,z] of E.pous||[])poussiere(c,T,a,n,g,z);POUS.ici=0;for(const o of E.ondes||[])ondeCendre(c,X0(o,X),HY+5,T-o[0],o[2],o[3],0);for(const [a,f] of E.tas||[])if(T-a>=1.15)f(c,T-a)};
  p.dev=(c,t,X)=>{const T=E.T;EFFR=1;v0.call(p,c,t,X);EFFR=0;for(const [a,f] of E.tas||[])if(T>=a&&T-a<1.15)f(c,T-a);for(const o of E.ondes||[])ondeCendre(c,X0(o,X),HY+5,T-o[0],o[2],o[3],1)}};
function rendreFilm(c,E,T,amb){FILM5=1;plans(E);const vo=E.r===rendre3?58:-34;POUS.y=vo;POUS.l=408-vo;POUS.ici=0;E.T=T;const t=E.tf(T),p=E.p,gr=E.gr?E.gr(T):0,[sx,sy]=secoue(T,E.SEC||[]);c.save();c.translate(sx+Math.sin(T*61)*gr,sy+Math.cos(T*73)*gr*.7);if(E.cj){const q=E.cj(T);CJ=q}
  E.r(c,p,t,amb);CJ=null;
  if(gr>.1)for(let i=0;i<30;i++){const x=60+i*33+9*H2(i,5),y=HY-14+50*H2(i,6),h=Math.abs(Math.sin(T*(17+6*H2(i,7))+i))*gr*(3+4*H2(i,8));c.fillStyle='rgba(5,6,11,.5)';c.fillRect(x-2,y+1,5,1.6);poly(c,[[x-2.6,y-h],[x,y-h-3],[x+2.8,y-h-.6],[x+.6,y-h+1.4]],T5('pierre',.8))}
  if(E.nuit)noirceur(c,E.nuit(T),E.trous(T,t,c));if(E.apres)E.apres(c,T,t,amb);c.restore();
  if(E.pres){const q=E.cam(T);c.save();c.translate(q[1],q[2]);const k=Math.pow(q[0],.35)/q[0];c.scale(k,k);c.translate(-480,-270);E.pres(c,T);c.restore()}FILM5=0;POUS.y=70;POUS.l=310;POUS.ici=1}
const T5=T;

/* ---------- Phase I, entrée ---------- la crypte est noire. Il se lève, et quand son bâton touche la dalle, sa lanterne découvre ce qu'il garde */
const E1F=7.9,CAM_E1=[[0,2.5,690,395],[3.2,2.2,690,365],[5.0,1.75,680,330],[6.6,1.6,505,330],[7.7,1.75,490,335],[7.92,1.78,490,335],[8.05,1,480,270],[12,1.04,520,268]];
const sEntree1=()=>{const p=pEntree(),E={p,r:rendre,len:12,sec:[],tf:temps([[0,0],[3.2,2.4],[5.0,4.2],[6.6,5.8],[7.1,6.2],[7.72,6.3],[E1F,6.55],[8.02,6.56],[12,10.5]]),SEC:[[E1F,19],[E1F+.14,11],[E1F+.5,5]],cam:t=>cadre(CAM_E1,t)};
  E.ondes=[[E1F,X=>X.G.talon[0],1.15,300]];E.pous=[[E1F+.05,12,5]];p.len=12;p.sec=[];p.beats=[{k:'tap',t:6.72,muet:1}];pousse(E,[[E1F+.22,26]]);
  const dv=p.dev;p.dev=(c,t,X)=>{dv.call(p,c,t,X);const d=E.T-E1F,q=X.G.talon;if(d>0&&d<1.6){const l=X.G.lant,a=Math.pow(1-cl(d/1.6),1.6);CA.lueur(c,l[0],l[1],420,.85*a);rayons(c,l[0],l[1],[-2.8,-2.2,-1.6,-1,-.4,.3,2.5],E.T,560,.5*a)}
    /* ce qu'il garde respire : la cendre glisse de ses épaules */for(const [x,y,w] of [[846,150,2.6],[770,190,1.8],[905,250,2.4],[960,262,1.6]]){const k=S01(d,.5,.4)*(1-S01(d,2.6,1.2));if(k>0)D5.coulee(c,x,y,(HY-60-y)*Math.min(1,d-.5),E.T,x,w*k)}};
  p.sol=(c,t,X)=>fissure(c,X.Gt(6.55).talon[0],HY+7,120,ez(S01(E.T,E1F,.14)),31,.8);
  E.nuit=T=>.86*(1-.96*ez(S01(T,E1F+.04,.5)));
  E.trous=(T,t)=>{const l=AV.geo(p.f(t)).lant,w=t<2.6?lp(-250,0,cl(t/2.6)):0,f=1+.05*Math.sin(T*9)*Math.sin(T*4.1);return[[l[0],l[1],(lp(185,215,S01(T,4,2.4))+1300*ez(S01(T,E1F,.45)))*f,.96],[HX+48+w+E.dx(T),HY-120,260*f,.92]]};
  E.apres=(c,T,t)=>{const l=AV.geo(p.f(t)).lant,k=S01(T,7.05,.75)*(1-S01(T,E1F,.1));/* la lumière se ramasse avant de tomber */if(k>0){CA.lueur(c,l[0],l[1],70+60*k,.7*k);const G=[];for(let i=0;i<30;i++){const u=(T*1.4+H2(i,1))%1,a=TAU*H2(i,2),r=(1-u)*130+6;G.push([l[0]+Math.cos(a+u*2)*r,l[1]+Math.sin(a+u*2)*r*.8,2.6*u*k,i+T*5])}CD.grains(c,G,1,.9)}const f=S01(T,E1F,.05)*(1-ez(S01(T,E1F+.06,.45)));if(f>0){c.fillStyle='rgba(236,240,243,'+.62*f+')';c.fillRect(-190,-40,1340,640)}};
  E.pres=(c,T)=>{devantObjectif(c,T,.4*(1-S01(T,E1F,.2)),-14,40,12,.5);devantObjectif(c,T,.85*S01(T,E1F+.08,.15)*(1-S01(T,E1F+.5,.7)),-1500,-60,40,.8)};
  return E};
const SON_E1=[['vent-froid',0,.3],['baton-plante',E1F-.03,1],['grondement-c1',E1F,.9],['tour-lumiere',E1F,.8],['chaine-c1',E1F+.4,.4]];

/* ---------- Phase II, entrée ---------- de tout près, une main immense dépose un vieil homme. Puis il se relève, et le jour derrière lui disparaît */
const E2F=8.7,CAM_E2=[[0,2.3,880,345],[3.0,2.15,885,345],[4.5,1.6,800,290],[6.4,1.36,650,235],[8.3,1.26,570,250],[8.7,1.3,560,260],[8.82,1,480,270],[13,1.04,500,268]];
const sEntree2=()=>{const p=pEntree2(),E={p,r:rendre2,len:12.8,sec:[],tf:temps([[0,0],[3,2.4],[4.4,3.5],[5.5,4.3],[6.5,5.15],[7.3,6.0],[8.0,6.4],[8.45,6.5],[E2F,7.05],[8.84,7.06],[12.8,11]]),SEC:[[3.1,4],[E2F,24],[E2F+.14,14],[E2F+.5,6]],cam:t=>cadre(CAM_E2,t),gr:T=>1.6*S01(T,7.4,.4)*(1-S01(T,E2F,.1))};
  p.len=13;p.sec=[];p.beats=[{k:'tap',t:7.2,muet:1}];pousse(E,[[E2F+.12,40]]);
  /* il se penche sans jamais passer l'épaule devant le visage de son ami : le corps recule, la main ne bouge pas */const f0=p.f||GT.marche(pisteG(p.K,GT.REPOS),p.len,{pas:p.pas}),Z=[[0,.35],[.9,.5],[2.0,1],[2.8,1],[3.6,0],[99,0]],rec=t=>{for(let i=1;i<Z.length;i++)if(t<=Z[i][0])return lp(Z[i-1][1],Z[i][1],ez((t-Z[i-1][0])/(Z[i][0]-Z[i-1][0])));return 0};
  p.f=Object.assign(t=>{const P=f0(t),k=rec(t),b=S01(t,2.75,.45)*(1-S01(t,4.0,.5));if(k<=0&&b<=0)return P;const g0=GT.geo(P,t+3),z=g0.mainL.slice(),Q0=/* puis elle quitte son ami par en bas, sous sa barbe */z[1]+=46*b,Q=Object.assign({},P,{x:P.x-52*k,rot:P.rot-.2*k});for(let j=0;j<6;j++){const G=GT.geo(Q,t+3),m=G.mainL,x=(z[0]-m[0])/P.s,y=(z[1]-m[1])/P.s,co=Math.cos(Q.rot),si=Math.sin(Q.rot);Q.fx+=x*co+y*si;Q.fy+=-x*si+y*co;const d=Math.hypot(G.H2[0]-G.S2[0],G.H2[1]-G.S2[1])/P.s,l=Math.max(P.f1+P.f2,d*1.04);Q.f1=P.f1*l/(P.f1+P.f2);Q.f2=P.f2*l/(P.f1+P.f2)}return Q},{pas:f0.pas});p.secP=[];const haut=T=>ez(S01(T,3.6,2.2)),ap=T=>ez(S01(T,E2F,3.4));
  E.cj=T=>[lp(.42,.74,haut(T))*(1-ap(T)),1-ap(T)];
  p.sol=(c,t,X)=>{const T=E.T;/* la marche où il le dépose rend un peu de cendre, derrière eux */CD.bouffee(c,884,410,t-ENT.pose,128,24,55,{dur:1.1,n:14});/* le jour de la grande verrière, seul, derrière lui */noirceur(c,.6*(1-ap(T)),[[392,170,330,.95],[470,300,300,.7],[886,360,190,.8],[HX+48+E.dx(T),HY-120,230,.95]]);D5.rai(c,[[330,60],[470,60],[820,470],[420,470]],.34,T,6,12);fissure(c,X.Gt(7.05).X-70,HY+9,190,ez(S01(T,E2F,.14)),37,.9)};
  let xp=0;E.ondes=[[E2F,X=>X.G.X-70,1.5,330]];E.pous=[[E2F+.05,14,6]];E.tas=[[E2F,(c,d)=>{const x=606-24-70;eclats(c,x,HY-4,d,9,91,{m:'pierre',k:.62,dx:-.5});eclats(c,x+40,HY-4,d,7,93,{m:'pierre',k:.55,dx:.7})}]];p.dev=(c,t,X)=>{const T=E.T;
    /* ce qui dormait sur ses épaules descend quand il se dresse */for(const [f,dx,w] of [['ep',20,3],['ep2',-20,2.6],['ep',-30,1.8]]){const k=S01(T,4.6,.5)*(1-S01(T,8.0,1));if(k>0){const q=X.G[f],y=q[1]+46;D5.coulee(c,q[0]+dx,y,Math.max(20,(HY-y)*Math.min(1,T-4.6)),T,dx,w*k*.6)}}};
  E.nuit=T=>.5*haut(T)*(1-ap(T));E.trous=(T,t)=>[[HX+48+E.dx(T),HY-120,240,1],[880,380,130,.8],[620,200,360,.85]];
  E.apres=(c,T,t)=>{const P=p.f(t);if(P.u<.35)regard(c,GT.geo(P,T+3,barreDe(p,t)),P,T+3,(1-P.u*2.8)*P.oeil,80)};
  E.pres=(c,T)=>{devantObjectif(c,T,.8*S01(T,E2F+.08,.15)*(1-S01(T,E2F+.6,.8)),-1100,40,40,.72);devantObjectif(c,T,.4,-18,46,12,.5)};
  return E};
const SON_E2=[['pas-colosse',3.05,.5],['grondement',7.4,.6],['impact-lourd-c1',E2F-.03,1],['fracas-c1',E2F+.05,.8],['chaine-c1',6.3,.6]];

/* ---------- Phase III, entrée ---------- la chambre retient son souffle ; ils se lèvent ensemble, et toute la cendre se lève avec eux */
const E3F=8.85,CAM_E3=[[0,2.4,545,385],[2.6,2.2,560,360],[3.6,1.9,640,270],[4.8,1.7,650,280],[6.8,1.3,620,280],[8.5,1.24,610,270],[8.85,1.28,610,280],[8.97,1,480,270],[13,1.04,510,268]];
const sEntree3=()=>{const p=pEntree3(),E={p,r:rendre3,len:12.9,sec:[],tf:temps([[0,0],[3.0,2.1],[4.4,3.2],[5.3,3.6],[6.3,4.15],[6.8,4.62],[7.8,5.7],[8.3,6.0],[8.6,6.05],[E3F,6.35],[8.98,6.36],[12.9,10.3]]),SEC:[[6.8,6],[E3F,22],[E3F+.14,13],[E3F+.5,6]],cam:t=>cadre(CAM_E3,t),gr:T=>1.5*S01(T,5.2,.5)*(1-S01(T,6.8,.2))};
  p.len=13;p.sec=[];p.beats=[{k:'tap',t:6.5,muet:1}];pousse(E,[[E3F+.12,34]]);const ap=T=>ez(S01(T,E3F,3.2));
  E.cj=T=>[.62*(1-ap(T)),1-ap(T)];
  const so=p.sol;p.sol=(c,t,X)=>{if(so)so.call(p,c,t,X);const T=E.T;noirceur(c,.58*(1-ap(T)),[[690,150,300,.9],[830,150,240,.8],[480,40,300,.8],[540,400,200,.7],[HX+48+E.dx(T),HY-120,230,.95]]);fissure(c,624,HY+9,170,ez(S01(T,E3F,.14)),41,.9)};
  /* la cendre de la chambre monte d'un bloc, reste suspendue, et le pas la chasse */
  E.ondes=[[E3F,624,1.4,360]];E.pous=[[6.3,6,4,[600,800]],[E3F+.05,14,8]];E.tas=[[E3F,(c,d)=>eclats(c,624,HY-4,d,9,95,{m:'pierre',k:.5,dx:-.4})]];const leve=(c,T)=>{const u=ez(S01(T,4.6,3.2)),d=Math.max(0,T-E3F);if(u<=0||d>1.4)return;const G=[],H=[];for(let i=0;i<190;i++){const a=H2(i,1),b=H2(i,2),x0=-60+1100*a,y0=HY+20-40*b,h=(60+330*H2(i,3))*u,s=x0<624?-1:1,x=x0+Math.sin(T*.9+i)*9+s*d*(900+500*b)*(1-d*.3),y=y0-h+Math.sin(T*1.3+i*2)*5-60*d+260*d*d;(i%3?G:H).push([x,y,(1.8+3.6*H2(i,4))*Math.min(1,u*1.6)*(1-d/1.4),i+T*1.6])}CD.grains(c,G,.95,.95);CD.grains(c,H,.7,.9)};
  const dv=p.dev;p.dev=(c,t,X)=>{dv.call(p,c,t,X);const T=E.T,d=T-E3F;leve(c,T);if(d>0&&d<1.5){const l=X.A.lant,a=Math.pow(1-cl(d/1.5),1.6);CA.lueur(c,l[0],l[1],330,.75*a);rayons(c,l[0],l[1],[-2.8,-2.2,-1.6,-1,.3,2.5],T,430,.4*a)}};
  E.nuit=T=>.46*(1-ap(T));E.trous=(T,t)=>{const l=AV.geo(p.fa(t)).lant;return[[l[0],l[1],210,.95],[HX+48+E.dx(T),HY-120,240,1],[720,200,280,.75]]};
  E.apres=(c,T,t)=>{const P=p.f(t);regard(c,GT.geo(P,T+3,barreDe(p,t)),P,T+3,P.oeil*S01(P.oeil,.2,.3),80)};
  E.pres=(c,T)=>{devantObjectif(c,T,.7*S01(T,E3F+.06,.15)*(1-S01(T,E3F+.5,.8)),-1200,-40,40,.86);devantObjectif(c,T,.45*S01(T,4.6,1.5)*(1-S01(T,E3F,.2)),-10,-70,16,.95)};
  return E};
const SON_E3=[['souffle-c1',3.2,.4],['grondement',5.3,.7],['pas-colosse',6.75,.7],['impact-lourd-c1',E3F-.03,1],['tour-lumiere',E3F,.7],['grondement-c1',E3F+.05,.7]];

/* ---------- Phase II, fin ---------- la foudre le prend dans le dos, au-dessus de son ami. Il veut se relever ; son genou fend la salle. Puis il n'y a plus qu'une petite lanterne qui monte */
const F2C=1.7,F2G=7.4,CAM_F2=[[0,1,480,270],[1.6,1.16,660,290],[1.7,1.5,760,280],[1.88,1.48,760,280],[1.96,1.04,540,280],[3.4,1.5,790,300],[5.4,1.36,720,240],[6.6,1.3,680,230],[7.36,1.44,720,300],[7.52,1,480,270],[8.6,1.06,560,290],[10.4,1.62,860,340],[13.45,1.6,850,310],/* le Veilleur les regarde, et ne lève plus rien */[13.46,2.1,215,365],[14.65,2.2,215,360],[14.66,1.22,760,250],[17.2,1.16,760,250],[19.2,1.0,480,270]];
const sFin2=()=>{const p=pFin2b(),CPT=-1.2,E={p,r:rendre2,len:19.4,sec:[],tf:temps([[0,-2.9],[F2C,CPT],[1.88,CPT+.01],[3.1,0],[5.6,2.45],[6.6,2.92],[7.15,3.2],[F2G,3.3],[7.55,3.31],[9.6,5.2],[14.66,10.13],[19.0,13.1]]),SEC:[[F2C,24],[F2C+.16,14],[F2C+.6,6],[F2G,26],[F2G+.15,15],[F2G+.55,7]],cam:t=>cadre(CAM_F2,t),gr:T=>1.7*S01(T,5.4,.8)*(1-S01(T,F2G,.1))};
  const f0=p.f;p.f=Object.assign(t=>encaisse(f0(t),t-CPT,1.05),{pas:f0.pas});p.beats=[geste(CPT)];p.sec=[];p.len=16;pousse(E,[[F2G+.14,34]]);
  const dosQ=()=>E.q||(E.q=GT.geo(f0(CPT),0,barreDe(p,CPT)).dos.slice()),monte=T=>ez(S01(T,14.4,3.0));
  E.cj=T=>[.3*S01(T,F2C+1,1)+.28*monte(T),S01(T,F2C+1,1)*(1-.3*monte(T))];
  const so=p.sol;p.sol=(c,t,X)=>{const T=E.T;so.call(p,c,t,X);noirceur(c,.44*S01(T,F2C+1,1.2),[[392,170,330,.95],[470,300,300,.7],[900,360,240,.8],[HX+48,HY-120,230,.95]]);tombe(c,T,[[.55,560,440,20,24],[.3,470,442,18,22],[.12,330,447,24,21],[.2,258,452,15,23]],F2G,0);fissure(c,700,HY+10,250,ez(S01(T,F2G+.04,.2)),73,.9)};
  const dv=p.dev;p.dev=(c,t,X)=>{dv.call(p,c,t,X);const T=E.T,q=dosQ(),d=T-F2C,g=T-F2G;/* ses plaques sautent sous le coup */nuee(c,q[0],q[1],d-.02,112,111,1.5);fume(c,q,d-.2,3.4)};
  E.ondes=[[F2G,760,1.7,390]];E.pous=[[F2C+.05,10,4],[F2G+.03,16,5]];E.tas=[[F2C,(c,d)=>{const q=dosQ();for(const w of [-1,1])eclats(c,q[0]+w*20,q[1],d,7,101+w,{k:.85,dx:w*.9})}],[F2G,(c,d)=>{for(const w of [-1,1])eclats(c,760,HY-6,d,8,107+w,{m:'pierre',k:.66,dx:w*.8})}]];
  E.nuit=T=>.93*monte(T);E.trous=(T,t,c)=>{const l=lantA(c),f=1+.06*Math.sin(T*9)*Math.sin(T*4.1);return[[l[0],l[1],210*f,1],[HX+48+E.dx(T),HY-120,lp(260,190,monte(T)),1]]};
  E.apres=(c,T,t,amb)=>dernierCoup(c,T-F2C,dosQ(),z=>{const G=DERG;if(G)GT.nu(z,G[0],G[1],Object.assign({},G[2],{milieu:0}))});
  E.pres=(c,T)=>{devantObjectif(c,T,.8*S01(T,F2G+.08,.15)*(1-S01(T,F2G+.6,.9)),-1100,30,40,.72);devantObjectif(c,T,.4,-14,44,12,.5)};
  return E};
const SON_F2=[['surcharge',.2,.5],['foudre-c1',F2C-.05,.9],['tonnerre',F2C+.1,.6],['garde-claque',F2C+.08,.6],['grondement',5.4,.7],['poing-sol',F2G-.03,1],['fracas-c1',F2G+.04,1],['impact-lourd-c1',F2G+.1,.9],['chute-bloc',F2G+.62,.6],['souffle-c1',9.8,.3]];

/* ---------- Passage vers Cendre-Argent ---------- le vieil homme prend le dernier coup, bras ouverts, devant son ami. La chambre s'éteint ; toute la lumière qui reste passe de l'un à l'autre, puis il ne répond plus */
const PSC=1.6,PSP=13.5,PSL=19.8,CAM_PS=[[0,1,480,270],[1.5,1.2,600,290],[1.6,1.55,620,320],[1.77,1.52,620,320],[1.86,1.06,540,290],[3.0,1.4,640,330],[5.2,1.5,640,340],[7.2,1.3,560,310],[9.4,1.65,440,340],[11,1.6,500,320],[13.4,1.42,540,300],[15.4,1.7,520,320],[18.2,1.8,520,320],[19.4,1.45,640,280],[19.8,1.5,640,280],[19.95,1,480,270],[23,1.04,510,268]];
const sPassage=()=>{const p=pPassage(),N=PS,CPT=-.55,E={p,r:rendre3,len:22.9,sec:[],tf:temps([[0,-2.2],[PSC,CPT],[1.77,CPT+.01],[2.6,0],[5.1,2.5],[10.7,8.0],[PSP,N.plein],[13.7,N.plein+.02],[15.0,11.2],[18.9,15.1],[PSL-.1,15.6],[PSL,15.9],[PSL+.12,15.91],[22.6,18.5]]),SEC:[[PSC,20],[PSC+.16,11],[PSP,6],[PSL,18],[PSL+.14,10]],cam:t=>cadre(CAM_PS,t),gr:T=>1.2*S01(T,18.9,.5)*(1-S01(T,PSL,.1))};
  const A=[[0,{...PO.capte,x:588,casse:1,saut:0}],[1.65,{...PO.capte,x:590,rot:-.02,casse:1,saut:0}],[1.75,{...PO.touche,x:606,rot:-.8,dy:2,saut:26,casse:1,vent:-40,tx:-.4,la:3.2},'out'],[2.2,{...PO.touche,x:634,rot:-.34,saut:0,casse:1,vent:0},'in'],...p.A.slice(1).map(([t,...k])=>[t+2.2,...k])],fA=marcheur(piste(A,Object.assign(base0(),{casse:1})),p.len+3);
  p.fa=t=>AV.voute(fA(t+2.2),2);p.beats=[geste(CPT)];p.sec=[];p.len=19.5;pousse(E,[[PSL+.1,30]]);
  const qA=()=>E.q||(E.q=AV.geo(p.fa(CPT)).poitrine.slice());
  E.ondes=[[PSL,X=>X.G.X,1.15,420]];E.tas=[[PSC,(c,d)=>{const q=qA();eclats(c,q[0],q[1],d,8,123,{m:'cuir',k:.34})}]];const solo=T=>ez(S01(T,14.6,1.4))*(1-ez(S01(T,PSL,.5)));
  E.cj=T=>{const k=ez(S01(T,2.6,1.6))*(1-S01(T,12.6,.8));return[.42*k,.9*k]};
  const so=p.sol;p.sol=(c,t,X)=>{if(so)so.call(p,c,t,X);const T=E.T;noirceur(c,.45*ez(S01(T,2.6,1.6))*(1-S01(T,12.8,.7)),[[690,150,300,.8],[830,150,240,.7],[380,360,260,.8],[HX+48,HY-120,230,.95]]);fissure(c,592,HY+8,130,ez(S01(T,PSC,.16)),79,.9)};
  const dv=p.dev;p.dev=(c,t,X)=>{const q=qA(),T=E.T,d=T-PSC;dv.call(p,c,t,X);CD.bouffee(c,600,HY+16,d,190,26,121,{dur:1.1,n:14});nuee(c,q[0],q[1],d-.02,54,122,1.1);if(d>=0)lambeaux(c,q[0]+8,q[1]-6,d-.02,8,85);if(T<5.2)fume(c,X.A.poitrine,d-.2,2.6);
    /* la cendre s'arrête en l'air quand la lumière est passée, et retombe avec le silence */{const u=S01(T,11.2,2)*(1-S01(T,17.5,1.5));if(u>0){const w=ez(S01(T,14.8,2.6)),G=[];for(let i=0;i<150;i++){const x=-40+1060*H2(i,21)+Math.sin(T*.35+i)*6,y=40+390*H2(i,22)+(HY-40-390*H2(i,22))*w*(.6+.4*H2(i,23));G.push([x,y,(1.8+3.2*H2(i,24))*u,i+T*.5*w])}CD.grains(c,G,1,.9)}}
    /* la barre s'allume : un seul éclat, bas, qui balaie la chambre */const e=T-PSL;if(e>0&&e<1.5){const h=X.G.coeur,a=Math.pow(1-cl(e/1.5),1.6);CA.lueur(c,h[0],h[1],460,.8*a);rayons(c,h[0],h[1],[-2.8,-2.2,-1.6,-1,-.4,2.8],T,600,.55*a)}};
  E.nuit=T=>Math.max(.72*ez(S01(T,5.2,4))*(1-ez(S01(T,PSP-.7,.6))),.74*solo(T));
  E.trous=(T,t)=>{const h=GT.geo(p.f(t),T).coeur,v=ez(S01(T,10.7,2.6));return[[380,345,230,T<14.4?.95:.5],[h[0],h[1],T<14?60+320*v:300,T<10.6?.0:1],[HX+48+E.dx(T),HY-120,230,1]]};
  E.apres=(c,T,t,amb)=>{const b=S01(T,12.9,.5)*(1-S01(T,13.75,.75));if(b>0&&DERG){c.save();c.globalAlpha=b;contreJour(c,.93*b,1,z=>GT.nu(z,DERG[0],DERG[1],DERG[2]));const h=GT.geo(p.f(t),T).coeur;CA.lueur(c,h[0],h[1],200,b);CA.lueur(c,h[0],h[1],70,b);c.restore()}dernierCoup(c,T-PSC,qA(),z=>{if(T<4)AV.draw(z,Object.assign({},p.fa(t),{bl:2}),amb,{v:0,bal:0})})};
  E.pres=(c,T)=>{devantObjectif(c,T,.42*(1-S01(T,12,1.4)),-12,40,12,.6);devantObjectif(c,T,.8*S01(T,PSL+.05,.15)*(1-S01(T,PSL+.5,.8)),-1100,-30,34,.95)};
  return E};
const SON_PS=[['surcharge',.1,.5],['foudre-c1',PSC-.05,.9],['tonnerre',PSC+.1,.6],['veilleur-chute',PSC+.7,.7],['tour-lumiere',PSL,.8],['impact-lourd-c1',PSL-.02,.7]];

/* ---------- Phase III, fin ---------- le dernier coup le traverse. Puis la chambre se vide de sa lumière, jusqu'à ne laisser que le lumen de son ami ; et quand il s'éteint, plus rien */
const F3C=1.6,F3G=5.8,F3N=13.0,CAM_F3=[[0,1,480,270],[1.5,1.22,640,280],[1.6,1.6,690,250],[1.78,1.56,690,250],[1.88,1.02,500,275],[3.4,1.22,640,270],[5.0,1.3,660,250],[5.78,1.4,660,330],[5.92,1,480,270],[7.6,1.3,560,310],[9.6,1.85,440,325],[11.6,2.15,390,350],[13.6,2.1,384,350],[15.6,1.1,500,300],[17.4,1,480,270],[20,1,480,270],[23.6,1.32,560,370]];
const sFin3=()=>{const p=pFin3b(),N=FN,E={p,r:rendre3,len:23.6,sec:[],tf:temps([[0,-1.7],[F3C,-.02],[1.78,0],[2.7,.6],[4.9,2.45],[F3G,N.genou],[5.94,N.genou+.01],[6.35,N.paume],[8.2,LU.sort],[12.8,10.1],[14.6,10.9],[15.2,N.cede],[16.0,N.flanc],[16.12,N.flanc+.01],[23.6,19]]),SEC:[[F3C,24],[F3C+.16,14],[F3C+.6,7],[F3G,22],[F3G+.14,12],[6.35,9],[16.0,18],[16.14,10]],cam:t=>cadre(CAM_F3,t),gr:T=>1.5*S01(T,3.6,.8)*(1-S01(T,F3G,.1))};
  p.cam=null;p.sec=[];p.beats=[geste(0)];p.len=20;pousse(E,[[F3C+.3,22],[F3G+.14,26]]);
  const qC=()=>E.q||(E.q=GT.geo(p.f(0),0).coeur.slice()),vide=T=>ez(S01(T,6.2,2.6));
  const dv=p.dev;p.dev=(c,t,X)=>{dv.call(p,c,t,X);const T=E.T,q=qC(),d=T-F3C,g=T-F3G;nuee(c,q[0],q[1],d-.02,120,133,1.5);fume(c,q,d-.3,2.6);if(d>0&&d<1.6){const a=Math.pow(1-cl(d/1.6),1.5);rayons(c,q[0],q[1],[-2.9,-2.4,-1.9,-1.3,-.7,-.1,2.6],T*2,720,.8*a)}};
  E.ondes=[[F3G,690,1.6,450],[16.0,620,1.2,480]];E.pous=[[F3G+.03,14,5]];E.tas=[[F3C,(c,d)=>{const q=qC();for(const w of [-1,1])eclats(c,q[0]+w*24,q[1]-20,d,8,131+w,{k:.9,dx:w*.9})}],[F3G,(c,d)=>{for(const w of [-1,1])eclats(c,700,HY-6,d,7,137+w,{m:'pierre',k:.6,dx:w*.8})}]];
  E.nuit=T=>T<F3N?.84*vide(T):lp(.95,.42,ez(S01(T,14.6,3.2)))+.5*ez(S01(T,20.6,2.6));
  E.trous=(T,t,c)=>{const H=[[HX+48+E.dx(T),HY-120,lp(260,170,vide(T)),1]],k=T<8.2?GT.geo(p.f(t),T).coeur:null;if(k)H.push([k[0],k[1],300,1-.3*vide(T)]);else if(t<LU.entre+.1&&p.at){const z=p.at(t);H.push([z[0],z[1],210,1])}if(t>LU.entre-.1&&t<LU.noir+.2)H.push([320,430,210,(1-ez(S01(t,LU.meurt-.1,.6)))]);if(T>14.6)H.push([700,330,360,.75*(1-S01(T,20.4,2.4))]);return H};
  E.apres=(c,T,t)=>dernierCoup(c,T-F3C,qC(),z=>{const G=DERG;if(G)GT.nu(z,G[0],G[1],G[2])});
  E.pres=(c,T)=>{devantObjectif(c,T,.8*S01(T,F3G+.08,.15)*(1-S01(T,F3G+.6,.9)),-1100,30,40,.8);devantObjectif(c,T,.5*S01(T,15.5,2),-8,38,16,.7)};
  return E};
const SON_F3=[['surcharge',.1,.5],['foudre-c1',F3C-.05,.9],['tonnerre',F3C+.1,.6],['verre-brise-c23',F3C+.08,.7],['chaine-lance',5.4,.5],['poing-sol',F3G-.03,1],['fracas-c1',F3G+.04,.9],['bougie-eteinte',F3N-.2,.8],['pas-colosse',15.97,1]];
