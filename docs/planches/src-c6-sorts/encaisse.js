/* ================= Il encaisse =================
   (Kevin, 24 déc., 18 h 18 : « vérifie que les boss ont bien des sensations de dégâts avec les contres » ; modèle : la tour et la Sans-Fond du C2)
   À chaque contre, rien ne bouge dans les temps ; le corps, lui, accuse le coup :
   1. il blanchit un instant, puis la lumière court en fêlures sur lui et s'éteint ;
   2. il part en arrière, vibre, puis se balance de moins en moins ; la tête suit avec un retard ;
   3. ce qu'il porte casse et vole derrière lui, le sol fume sous ses pieds.
   Force : 1 sort simple, 1,55 rage ou finish à marteler, 2,1 ultime. */
const EN={blanc:.17,fel:1.25,amorti:2.7,puls:10.5,simple:1,fort:1.55,ult:2.1};
/* une scène de contre peut frapper plusieurs fois */const coupsDe=p=>p.contre&&p.contre.scene&&p.contre.scene.coups||[0];
const force=p=>{const K=p.contre;return!K?0:K.scene&&K.scene.force?K.scene.force:K.ult?EN.ult:K.gros||K.fort||(p.beats||[]).some(b=>b.k==='mart')?EN.fort:EN.simple};
/* quel corps : le champ de pose le dit. rot, tete : champs qui plient ; m : ce qui casse ; pied : où le sol fume ; cote : clip, quand un autre corps est couché à côté ; r : taille de la tache ; fl : éclat du blanc, plus doux sur un corps qui remplit l'image */
const CORPS=b=>!b?null:'ca'in b?{rot:['rot',.05],tete:['tete',.16],x:'x',dx:9,m:'bure',r:.62,pied:P=>P.x}
 :'rb'in b?{rot:['rot',.075],tete:['ra',.1],x:'x',dx:11,m:'acier',pied:null}
 :'h2x'in b?{rot:['pe',.07],tete:['ra',.13],x:'vx',dx:7,m:'acier',pied:P=>P.vx,cote:[-200,860]}
 :'ha'in b?{rot:['ro',.032],tete:['ha',.2],x:'x',dx:12,m:'obs',fl:.62,pied:P=>P.x+60}
 :{rot:['ro',.06],tete:['ra',.12],x:'x',dx:12,m:'obs',pied:P=>P.x};
/* la pose secouée : s'ajoute aux clés, nulle à l'instant du coup et éteinte 2 s après */
const secouP=(p,P,D)=>{for(const a of coupsDe(p))P=secou1(p,P,D-a);return P};
const secou1=(p,P,d)=>{const B=p.corps;if(!B||d<=0||d>2.4)return P;const k=force(p),o=u=>u<=0?0:Math.exp(-u*EN.amorti)*Math.sin(u*EN.puls),v=d<.3?Math.sin(d*118)*3.2*k*(1-d/.3):0,R=Object.assign({},P),fin=1-S01(d,1.9,.5);
 const plus=(n,q)=>{if(typeof R[n]==='number')R[n]+=q*fin};plus(B.rot[0],B.rot[1]*k*o(d));plus(B.tete[0],B.tete[1]*k*o(d-.07));plus(B.x,B.dx*k*o(d)+v);return R};
/* toile de travail : le corps seul, puis ce qu'on peint dedans */
let enA=null,enB=null;const toile=(q,c)=>{const n=c.canvas;if(!q)q=document.createElement('canvas');if(q.width!==n.width||q.height!==n.height){q.width=n.width;q.height=n.height}const g=q.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,q.width,q.height);g.setTransform(c.getTransform());return g};
/* la lumière entre dans le corps : elle sort par ses vrais creux (joints d'armure, plis, dessous d'écailles), pris dans son image. Le négatif du corps, creusé deux fois, teinté d'or */
let enC=null;const creux6=(c,I,R,z)=>{if(z<=.02)return;const M=c.getTransform(),s=M.a,x=Math.max(0,Math.floor(M.e+(I[0]-R)*s)),y=Math.max(0,Math.floor(M.f+(I[1]-R)*s)),w=Math.min(enA.width-x,Math.ceil(2*R*s)),h=Math.min(enA.height-y,Math.ceil(2*R*s));if(w<4||h<4)return;if(!enC)enC=document.createElement('canvas');if(enC.width!==w||enC.height!==h){enC.width=w;enC.height=h}const e=enC.getContext('2d');e.globalCompositeOperation='copy';e.fillStyle='#000';e.fillRect(0,0,w,h);e.globalCompositeOperation='source-over';e.drawImage(enA,-x,-y);e.globalCompositeOperation='difference';e.fillStyle='#fff';e.fillRect(0,0,w,h);/* en gris : sinon l'acier bleu donnerait du vert */e.globalCompositeOperation='saturation';e.fillStyle='#808080';e.fillRect(0,0,w,h);e.globalCompositeOperation='multiply';for(let i=0;i<4;i++)e.drawImage(enC,0,0);
 const X=M.e+I[0]*s-x,Y=M.f+I[1]*s-y,g=e.createRadialGradient(X,Y,2,X,Y,R*s);g.addColorStop(0,'#fff0c4');g.addColorStop(.32,'#ffb04a');g.addColorStop(.7,'#c05a20');g.addColorStop(1,'#000');e.fillStyle=g;e.fillRect(0,0,w,h);e.globalCompositeOperation='destination-in';e.drawImage(enA,-x,-y);c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='screen';c.globalAlpha=cl(z*1.1);c.drawImage(enC,x,y);c.restore()};
/* le corps éclairé : dessiné par-dessus lui, jamais autour */
const encaisse=(c,p,t,X)=>{const K=p.contre,B=p.corps;if(!K||!B||!p.boss)return;const D=t-K.hit,Sc=K.scene,d=coupsDe(p).reduce((m,a)=>D>=a?D-a:m,-1);if((d<0||d>EN.fel)&&!(Sc&&Sc.peau&&D>-.2&&D<(Sc.peauFin||3)))return;const k=force(p),I=K.P&&!K.auCorps&&!Sc?K.P(X):X.coeur,a=toile(enA,c);enA=a.canvas;if(B.cote){a.save();a.beginPath();a.rect(B.cote[0]-300,-100,B.cote[1]-B.cote[0],800);a.clip()}p.boss(a,t,X);if(B.cote)a.restore();
 let CR=null;const b=toile(enB,c);enB=b.canvas;const fl=1-S01(d,.05,EN.blanc-.05),ch=1-S01(d,.08,.34);
 if(Sc&&Sc.peau){b.save();Sc.peau(b,D,X);b.restore()}
 if(d>=0&&d<=EN.fel){/* 1. tout le corps, blanc puis ambre *//* quand le corps casse pour de vrai, la lumière ne doit pas cacher la cassure */if(ch>0){b.globalAlpha=(Sc||B.m==='bure'?.16:.34)*ch*ch;b.fillStyle=OR3[0];b.fillRect(-300,-100,1600,800)}if(fl>0){b.globalAlpha=(B.fl||.8)*fl*(D-d>.05?.5:1)*(Sc||B.m==='bure'?.7:1);/* les chocs suivants d'une scène blanchissent moins */b.fillStyle=OR3[2];b.fillRect(-300,-100,1600,800)}
 /* 2. la tache de choc et ses fêlures, prises dans la matière */if(I&&!(Sc&&Sc.fel===0)){const r=(74+34*k)*(B.r||1)*(K.boule?.66:1)*(Sc?Sc.fel==null?.62:Sc.fel:1),u=ez(S01(d,0,.1)),z=1-S(d,.35,EN.fel);b.globalAlpha=cl(z*5);const N=22,et=(R,s)=>{const L=[];for(let i=0;i<N;i++){const q=i/N*TAU,m=R*(i%2?.62:1)*(.75+.5*H2(i,s));L.push([I[0]+Math.cos(q)*m,I[1]+Math.sin(q)*m])}return L};/* la lumière est dans le corps : elle rayonne sous la matière, les fêlures s'ouvrent autour, fines et creuses */const R2=r*(1.5+.5*u),gr=b.createRadialGradient(I[0],I[1],2,I[0],I[1],R2);const zb=z*(Sc?B.m==='bure'?.3:.42:1);const zc=zb*(B.m!=='bure'&&!Sc?.42:1);gr.addColorStop(0,`rgba(255,214,130,${.95*zc})`);gr.addColorStop(.3,`rgba(238,140,50,${.62*zc})`);gr.addColorStop(1,'rgba(150,60,30,0)');b.globalAlpha=1;b.fillStyle=gr;b.fillRect(I[0]-R2,I[1]-R2,2*R2,2*R2);/* l'étoffe ne se fêle pas comme la pierre : elle ne fait que laisser passer la lumière */if(B.m!=='bure'&&!Sc){CR=[I,r*1.9*(.5+.5*u),z]}}}
 b.setTransform(1,0,0,1,0,0);b.globalAlpha=1;b.globalCompositeOperation='destination-in';b.drawImage(enA,0,0);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(enB,0,0);c.restore();if(CR)creux6(c,...CR)};
/* ce qui casse et vole derrière lui */
const casse=(c,p,t,X,av)=>{const K=p.contre,B=p.corps;if(!K||!B)return;const d=t-K.hit;if(d<0||d>4)return;const k=force(p);if(!K.en)K.en=pointDe(p,K,X.amb);const[I,P]=K.en;if(!I)return;const g0=c.globalAlpha;c.globalAlpha=g0*(1-S01(d,2.6,1));
 if(av)lambeaux(c,I[0],I[1],d-.02,Math.round(5*k),K.hit*10|0,B.m,{fer:B.m!=='bure',vx:50,z:5+1.6*k}),k>1.2&&B.m!=='bure'&&versNous(c,I,d,(K.hit*10|0)+21,B.m==='bure'?'ombre':B.m,k);else{lambeaux(c,I[0]+20,I[1]-10,d-.02,Math.round(6*k),(K.hit*10|0)+5,B.m,{fer:B.m!=='bure',vx:90,z:4+1.6*k});if(k>1.2)lambeaux(c,I[0],I[1]-20,d-.05,Math.round(3*k),(K.hit*10|0)+9,B.m,{fer:B.m!=='bure',vx:60,d:-1,z:4+k})}c.globalAlpha=g0;
 if(B.pied&&av){const x=B.pied(P);CD.bouffee(c,x+34,GY+7,d-.05,90*k,34*k,(K.hit*7|0)+3,{vx:40,dur:1.1})}};
/* le point touché et la pose, pris à l'instant du coup : les morceaux ne suivent pas le corps */
const pointDe=(p,K,amb)=>{const X={t:K.hit,amb,P:p.f(K.hit),L:[HX+48,HY-142],p,Pt:s=>p.f(s)};if(p.geo)p.geo(K.hit,X);let I=null;try{I=K.P?K.P(X):X.coeur}catch(e){I=X.coeur}return[I,X.P]};
