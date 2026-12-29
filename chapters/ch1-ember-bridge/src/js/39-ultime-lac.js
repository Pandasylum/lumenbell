/* ================= l'ultime de la Fonderie : le lac se lève (planche docs/planches/c1-ultimes.html, validée le 27 décembre 2026) =================
   Le bouton esquive. Il vole au-dessus de la lave, mains libres ; tout son feu vient du lac.
   Il crie · griffes · silence · tornades levées à coups d'ailes · silence · masse de lave (Normal, Difficile) · il plonge, long silence · il jaillit du lac et s'abat. Esquivé jusqu'au bout, il finit sur la première image de la fin de phase (FONDE).
   LAC.coups() : la suite pour la difficulté en cours, lue par qUlt (30-p2-logic.js) ; dessine(c, s, m, H) : l'image à s secondes du départ, H les coups du combat (ok : false = touché). Gestes et feu : ULK (27-ultimes-kit.js).
   LAC_T, par difficulté [Facile, Normal, Difficile] ou commun, en s : pas = écart multiplié (le Facile laisse plus de temps) ; n = nombre de coups ; t = premier coup ; d = d'un coup au suivant ; apres = depuis le dernier coup d'avant ; fin = du dernier coup à la fin de phase ; rate = du dernier coup à la reprise quand il a été touché. */
const LAC_T={pas:[1.28,1,1],cri:.42,griffes:{n:[1,2,3],t:[2.9,2.6,2.6],d:.75},ailes:{n:[2,2,3],apres:2.05,d:.8},masse:{n:[0,1,1],apres:2},pique:{apres:3},fin:1.05,rate:1.3};
const ULTN=()=>DIFF.easy?0:DIFF.hard?2:1;   /* rang de la difficulté dans les tables des ultimes et des rages */
/* terrassé pendant un ultime : le coup finit d'éclater, le Colosse revient de lui-même à sa pose de départ (ULT_PERDU, en s), puis le combat au repos reprend le dessin ; aucun autre coup ne part.
   poseU : la pose d'une scène, ramenée vers celle du départ de m.perdu (0 à 1) */
const ULT_PERDU=.75,poseU=(m,f)=>t=>{const P=f(t),k=m.perdu;if(k>0){const Z=f(0);for(const n in P)if(typeof P[n]==='number'&&typeof Z[n]==='number')P[n]+=(Z[n]-P[n])*k}return P},
 /* ce qui était déjà en l'air pour un coup d'après la défaite s'éteint avec elle */resteU=(m,t)=>t>m.mort?1-m.perdu:1,departU=m=>{m.perdu=0;m.mort=1e9;return m};
function ultPerdu(S,dt){const a=S.atk;if(S.mode!=='lost'||!a||!a.m)return;if(a.perdu==null){a.perdu=0;a.m.mort=a.t}a.t+=dt;a.perdu+=dt;a.m.perdu=es(clamp01((a.perdu-.12)/(ULT_PERDU-.12)));if(a.perdu>=ULT_PERDU){a.m.rend(a.m);S.rac=S.time;S.atk=null;S.boss.s='idle';S.boss.t=0}}
/* secousses d'un ultime : [instant, force] ; rien en mouvement réduit ou si le réglage les coupe */const secU=(s,L)=>reduce||!LB.access.get('shake')?0:L.reduce((n,[C,f])=>s>=C&&s<C+.6?n+f*Math.exp(-(s-C)*8)*Math.sin((s-C)*60)*6:n,0);
/* une masse de feu lancée : f(t) son chemin, r sa taille, k sa naissance */
const masseU=(U,c,s,f,r,k)=>{const {C1}=U,{F6,OM:{cl,lp,HZ}}=ULK,p=f(s),b=f(s-.03),vb=Math.hypot(b[0]-p[0],b[1]-p[1]);if(vb>3)C1.queue(c,s,f,r*1.1,lp(.17,.085,cl((vb-6)/26)));F6.halo(c,p[0],p[1],r*3.2,'255,140,60',.5*k);const B=[];for(let i=0;i<11;i++){const a=i*2.4+s*2.4,d=r*.62*Math.sqrt(HZ(i,8));B.push([p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d,r*(.42+.22*HZ(i,9))])}F6.masse(c,B,'feu',.52);F6.masse(c,B.slice(0,6).map(q=>[lp(p[0],q[0],.6)-3,lp(p[1],q[1],.6)-4,q[2]*.62]),'feu',.88);return p};
const LIE=.4,RAGE=.6;   /* s */
const LAC=(()=>{const {OM,GS,F6}=ULK,{sm,lp,w}=OM,X0=QB[0]+17,Y0=QB[1]+185*FD_S,BELX=590,U=ULK.mkU({HX:QH[0],ZV:QH[1]+46,KV:.8,EGT:FD_S,haut:[640,40],bel:[590,452]}),{HX,ZV,C1,W:OU}=U,BORD=[HX+36,ZV-6];/* le bord du bloc, où tombent les coups esquivés */
const B0={...GS.R0,lh:1,hx:0,hy:3,b:0,v:-.01,a:-.01,te:0,ja:4,Hx:-133,Hy:-114,ho:.6,mx:118,my:-99,no:.6,X:0,Y:0,sw:0,wL:.1,wR:.1,pL:0,pR:0,bat:1,yeux:.5,foy:.9,feu:1,fus:0};
const MEM={};
function coups(){const n=ULTN();if(MEM[n])return MEM[n];const T=LAC_T,e=T.pas[n],suite=(t,k,d)=>Array.from({length:k},(_,i)=>t+i*d*e),C=suite(T.griffes.t[n],T.griffes.n[n],T.griffes.d),V=suite(C[C.length-1]+T.ailes.apres*e,T.ailes.n[n],T.ailes.d),v9=V[V.length-1],b=T.masse.n[n]?v9+T.masse.apres:0,z=(b||v9)+T.pique.apres;
 const m={C,V,b,z,fin:z+T.fin,rate:z+T.rate,dessine,prend,rend,hits:[...C.map((t,i)=>[i%2?'clawB':'clawA',t]),...V.map(t=>['wave',t]),...(b?[['lave',b]]:[]),['pique',z]],
  chocs:[[.35,.6],...C.map(t=>[t,.8]),...V.map(t=>[t-.5,.5]),...(b?[[b,.9]]:[]),[z-1.85,.8],[z-.56,.7],[z,1.8]]};
 /* ce qu'on entend : le cri, les bras dans la lave, chaque battement, la masse arrachée, le plongeon, le battement sourd sous le lac, le jaillissement ; l'élan et le choc de chaque coup : SPELL_A, SPELL_I */
 m.sons=[[T.cri,()=>{roar(true);snd('ailes',.9,{rate:.75});snd('embrasement',.6)}],[1.5,()=>snd('plongeon',.6,{rate:1.4})],[1.86,()=>snd('feu-jet',.7,{rate:.85})],...V.flatMap(t=>[[t-.48,()=>snd('ailes',1,{rate:.7})],[t-.4,()=>snd('feu-jet',.7,{rate:.8,layer:true})]]),
  ...(b?[[b-.94,()=>snd('plongeon',.7,{rate:1.2})],[b-.28,()=>whoosh(.5,.09,true)]]:[]),[z-2.3,()=>snd('ailes',1,{rate:.65})],[z-1.84,()=>snd('plongeon',1,{rate:.95})],...[1.35,.95].map(d=>[z-d,()=>snd('coup-sourd',.9,{rate:.6})]),[z-.56,()=>{snd('plongeon',1,{rate:1.25,layer:true});snd('feu-jet',1,{rate:.75,layer:true});cry('cri-rage',.7)}],[z,()=>boom(1.6,.28)]];
 if(b){const f=OM.piste([[b-.94,{x:612,y:456}],[b-.8,{x:618,y:436}],[b-.58,{x:624,y:262}],[b-.38,{x:706,y:112}],[b-.27,{x:716,y:104}],[b,{x:BORD[0],y:BORD[1]},'in']],{x:0,y:0});m.bp=t=>{const q=f(t);return[q.x,q.y]}}
 m.pose=poseU(m,GS.detour(poses(m),0,m.fin));return MEM[n]=m}
/* ses gestes, du cri à l'ouverture */
function poses(m){const K=[[0,{}],/* il se ramasse, puis hurle, ailes grandes ouvertes */[.26,{hx:14,hy:26,b:-.1,v:-.08,a:-.2,te:-.22,ja:3,Hx:-92,Hy:-92,mx:74,my:-86,wL:.5,wR:.5,bat:0,sw:-.5,Y:14}],[.42,{hx:6,hy:-4,b:.06,v:.07,a:.2,te:.34,ja:24,Hx:-196,Hy:-190,mx:176,my:-210,ho:1,no:1,wL:-.55,wR:-.55,yeux:1,foy:1,ca:.7,emb:.35,sw:.4,Y:-20},'out'],[1.05,{te:.3,ja:20,Y:-26}],
  /* 1. il plonge les deux bras dans la lave */[1.52,{hx:-10,hy:34,b:-.16,v:-.12,a:-.34,te:-.1,ja:8,Hx:-126,Hy:-6,mx:26,my:-2,wL:-.7,wR:-.7,emb:.1,Y:44,sw:-.6,fus:0}],[1.75,{Hx:-122,Hy:0,Y:47,fus:.6}],
  [m.C[0]-.42,{hx:16,hy:4,b:.08,v:.08,a:.2,te:-.2,ja:9,Hx:-46,Hy:-318,mx:60,my:-300,X:-30,Y:-62,fus:1,wL:-.6,wR:-.6,sw:.3,ho:1,no:1}],[m.C[0]-.26,{X:-60,Y:-64,a:.24}]];
 /* il fond sur le bloc et tranche, d'en haut, puis de l'autre main */m.C.forEach((t,i)=>{if(i)K.push([t-.3,i%2?{hx:16,hy:6,b:.06,v:.06,a:.22,te:-.14,ja:8,Hx:-170,Hy:-170,mx:170,my:-240,X:-226,Y:-66,wL:-.5,wR:-.5,fus:1}:{hx:16,hy:4,b:.08,v:.08,a:.2,te:-.2,ja:9,Hx:-46,Hy:-318,mx:60,my:-300,X:-226,Y:-70,wL:-.5,wR:-.5,fus:1}]);
  K.push([t-.02,i%2?{hx:-28,hy:18,b:-.14,v:-.12,a:-.24,te:-.16,ja:20,Hx:-96,Hy:-230,mx:-176,my:-104,X:-286,Y:-44,wL:.55,wR:.55,sw:-.6}:{hx:-26,hy:20,b:-.14,v:-.1,a:-.2,te:-.2,ja:20,Hx:-196,Hy:-126,mx:-150,my:-104,X:-292,Y:-42,wL:.55,wR:.55,sw:1},'vif'],[t+.12,{X:-274,a:-.12,ja:12},'out'])});
 {const c=m.C[m.C.length-1];K.push([c+.28,{fus:.5,X:-230,Y:-56,b:.02,a:.02}])}
 /* 2. il remonte, arme ses ailes ; chaque battement lève une tornade */m.V.forEach((t,i)=>{K.push([t-(i?.68:.95),{hx:10,hy:2,b:.08,v:.06,a:.16,te:-.24,ja:6,Hx:-150,Hy:-206,mx:150,my:-214,X:i?6:26,Y:-38,fus:0,wL:-1.05,wR:-1.05,sw:.5,ca:.5,emb:.3,ho:1,no:1}]);if(!i)K.push([t-.66,{Y:-44}]);
  K.push([t-.46,{hx:-20,hy:18,b:-.14,v:-.1,a:-.24,te:-.12,ja:22,Hx:-196,Hy:-120,mx:92,my:-120,X:-26,Y:10,wL:.85,wR:.85,sw:-.7},'vif'],[t-.16,{wL:.45,wR:.45,Y:2}])});
 /* 3. à deux mains, il arrache une masse de lave au lac */if(m.b)K.push([m.b-.98,{hx:-14,hy:36,b:-.18,v:-.12,a:-.36,te:-.08,ja:8,Hx:-150,Hy:0,mx:-60,my:0,X:0,Y:44,wL:-.7,wR:-.7,fus:.7,emb:.1,sw:-.6}],[m.b-.34,{hx:20,hy:0,b:.1,v:.08,a:.24,te:-.3,ja:10,Hx:-70,Hy:-318,mx:20,my:-320,X:6,Y:-40,wL:-.8,wR:-.8,sw:.4,ho:1,no:1}],[m.b-.12,{hx:-24,hy:20,b:-.14,v:-.1,a:-.22,te:-.2,ja:20,Hx:-206,Hy:-190,mx:-150,my:-190,X:-60,Y:0,wL:.6,wR:.6,sw:-.8},'vif'],[m.b+.4,{hx:0,hy:10,b:-.02,a:-.06,ja:6,Hx:-160,Hy:-120,mx:110,my:-110,X:-10,Y:-6,wL:0,wR:0,fus:0,sw:0}]);
 /* 4. il monte, replie ses ailes et plonge dans le lac ; plus rien, sa lueur vient vers nous ; il jaillit, bras levés, et s'abat */
 {const z=m.z;K.push([z-2.34,{hx:14,hy:0,b:.1,v:.08,a:.24,te:-.1,ja:12,Hx:-120,Hy:-290,mx:120,my:-290,X:10,Y:-76,wL:-1.05,wR:-1.05,sw:.4,emb:.5,ca:.8,yeux:1,fus:0,ho:1,no:1}],[z-2.12,{Y:-82}],[z-1.72,{hx:-10,hy:20,b:-.2,v:-.12,a:-.3,te:-.3,Hx:-120,Hy:-60,mx:40,my:-40,Y:560,wL:.5,wR:.5,sw:-.4,emb:0},'in'],[z-1.6,{X:0}],[z-.72,{X:-286,Y:560,Hx:-60,Hy:-316,mx:60,my:-300,a:.1,b:.04,hx:10,te:-.2,wL:.9,wR:.9,fus:1}],
  [z-.3,{hx:20,hy:0,b:.1,v:.08,a:.26,te:-.24,ja:22,Hx:-40,Hy:-322,mx:64,my:-306,X:-262,Y:-86,wL:-.8,wR:-.8,sw:.6,emb:.5,ca:1},'out'],[z-.18,{Y:-90}],[z-.01,{hx:-30,hy:26,b:-.18,v:-.12,a:-.24,te:-.24,ja:24,Hx:-190,Hy:-96,mx:-140,my:-84,X:-296,Y:-18,wL:.8,wR:.8,sw:1},'vif'],[z+.16,{Y:-10,a:-.2}],[z+.4,{fus:.4,emb:0,X:-230,Y:-40,b:0,a:.02,ja:10,ca:.4}],[z+.98,{...B0}],[z+9,{...B0}])}
 return OM.piste([[-2,{}],...K],B0)}
/* la pose à l'instant s : la vie du vol en plus ; la boule entraîne ses mains */
const poseA=(m,s)=>{const P=m.pose(s),z=Math.sin(s*6.3);P.wL+=.34*z*P.bat;P.wR+=.34*z*P.bat;P.Y+=4*Math.sin(s*6.3-1.2);P.tr=0;if(m.b&&s>m.b-.9&&s<m.b-.27){const q=m.bp(s),k=sm(w(s,m.b-.9,m.b-.8))*(1-sm(w(s,m.b-.33,m.b-.27))),x=(q[0]-X0)/FD_S-P.X,y=(q[1]-Y0)/FD_S-P.Y;P.Hx=lp(P.Hx,x-22,k);P.Hy=lp(P.Hy,y+8,k);P.mx=lp(P.mx,x+26,k);P.my=lp(P.my,y+14,k)}P.wing=P.wL;return P};
/* passage à la fin validée : de la pose d'ici à celle de FONDE */
const melP=(p,g,k)=>{if(k<=0)return;for(const f in g){const b=g[f],a=p[f];if(typeof b==='number')p[f]=lp(typeof a==='number'?a:0,b,k);else if(Array.isArray(b)&&Array.isArray(a))p[f]=b.map((x,i)=>lp(a[i]==null?0:a[i],x,k))}};
/* le corps : la pose des gestes (GS), portée par ses ailes, le marteau au dos ; kf : combien il est déjà dans la première image de la fin */
function corps(c,m,s,P,kf){const F=kf>0?FONDE.CORPS(0):null,Z=m.pris,u=Z?sm(s/LIE):1,dx=lp(Z?(Z.X-X0)/FD_S:0,F?lp(P.X,F.rx,kf):P.X,u),dy=lp(Z?(Z.Y-Y0)/FD_S:0,F?lp(P.Y,F.ry,kf):P.Y,u),tt=reduce?0:Q.time,rg=Z?Z.rage*(1-sm(s/RAGE)):0;GS.P=P;let pc=null,wg=null;c.save();c.translate(X0+dx*FD_S,Y0+dy*FD_S);c.scale(FD_S,FD_S);
 const R=GS.dessine(c,s,p=>{p.F=[-69-46*P.sw,-52-22*Math.abs(P.sw),-.42-.34*P.sw];p.P=[77-56*P.sw,-42-12*Math.abs(P.sw),-.55-.34*P.sw];p.kf=[0,0,0];p.kn=[0,0,0];p.dosM=1;p.brise=0;p.ham=null;p.hamDer=p.hamAv=0;p.ng=0;p.no=P.no;p.hg=0;delete p.main;p.q=[104,-70+20*P.sw,170,-20-60*P.sw,228,-60-70*P.sw];p.bl=Q.bl;p.sol=(QLAKE+4-Y0)/FD_S-dy;p.t=tt;/* sa respiration et ses flammes continuent, elles ne repartent pas de zéro */
  if(F)melP(p,F,kf);GST.depuis(p,Z,u);const AI=t=>{const a=poseA(m,t);if(F)for(const k of['wL','wR','pL','pR','b','v','a'])a[k]=lp(a[k]||0,F[k]||0,kf);const v=Z?sm(t/LIE):1;if(v<1){for(const k of['wL','wR'])a[k]=lp(Z[k],a[k],v);for(const k of['b','v','a'])a[k]=lp(Z.p[k],a[k],v)}return a};wg=AI(s);pc=p;/* ses ailes du combat, leurs ressorts continuent d'un bout à l'autre */p.dos=(k,M)=>{const A=M.A,f=lp(.92/FD_S,1,kf);for(const sd of [1,-1]){k.save();k.transform(A[0],A[1],A[2],A[3],A[4],A[5]);k.translate(sd*46*f,-262*f);COLOSSE.aileVol(k,sd,wg[sd<0?'wL':'wR'],1.1,1);k.restore()}LAVES.feuDos(k,M,tt,rg)}});
 if(rg>.01){COLFX.rageSol(c,tt,rg);const x=pc.q[4],y=pc.q[5];colGlow(c,x,y,52*rg,'255,200,100',.55);COLFX.flamme(c,x,y+10,14,54*rg,-6,tt*14)}c.restore();m.der={p:pc,X:X0+dx*FD_S,Y:Y0+dy*FD_S,wL:wg.wL,wR:wg.wR};return{R,P:{...P,X:dx,Y:dy}}}
/* l'ultime commence et finit dans le combat, sans fondu d'images : il part de la pose du moment et la rejoint en LIE s (les flammes de sa rage s'éteignent en RAGE s) ; coupé par un raté ou une défaite, il rend le corps là où il en est */
function prend(m){m.der=null;m.pris=reduce?null:GST.prise(2);if(m.pris)m.pris.rage=QR.rage||0}
function rend(m){const d=m.der;if(!d)return;const b=wingAngle()*.9+.12+.27*Math.sin(Q.time*2.4);d.p.wL=d.wL-b;d.p.wR=d.wR-b;GST.vient(Q,2,d.p,d.X,d.Y,LIE)}
/* des griffes en fusion : la lave coule de ses mains ; éteinte, elle fume */
function mains(c,m,s,q,R){const P=GS.P,k=P.fus;const H=OU(q,[P.Hx,P.Hy]),N=OU(q,[P.mx,P.my]);if(k>.02)for(const [h,f] of [[N,t=>{const p=poseA(m,t);return[X0+(p.X+p.mx)*FD_S,Y0+(p.Y+p.my)*FD_S]}],[H,t=>{const p=poseA(m,t);return[X0+(p.X+p.Hx)*FD_S,Y0+(p.Y+p.Hy)*FD_S]}]]){const a=f(s-.03),v=Math.hypot(h[0]-a[0],h[1]-a[1]);c.save();c.globalAlpha*=Math.min(1,k*1.3);if(v>4)C1.queue(c,s,f,20*k,lp(.15,.05,OM.cl((v-4)/22)));F6.halo(c,h[0],h[1],52,'255,140,60',.5*k);C1.langues(c,s,{pts:[[h[0]-10,h[1]+6,.42],[h[0]+10,h[1]+4,.36]],k,dx:8,sd:h===N?4:9});F6.masse(c,[[h[0]-6,h[1]+4,11*k],[h[0]+8,h[1]+6,9*k],[h[0],h[1]-6,8*k]],'feu',.72);c.restore();
   /* elle goutte jusqu'au lac */FONDE.gouttes(c,h[0],h[1]+6,(s*1.4+(h===N?.4:0))%.9,3,60,Math.floor(s*1.4)+7)}
}
/* la masse de lave arrachée au lac */
function boule(c,m,s){if(!m.b||s<m.b-.92||s>=m.b)return;const k=sm(w(s,m.b-.92,m.b-.6))*resteU(m,m.b);if(k<=0)return;const p=masseU(U,c,s,t=>m.bp(t),32*k+8,k);if(s<m.b-.4)FONDE.gouttes(c,p[0],p[1]+20*k,(s*1.8)%.8,5,70,Math.floor(s*1.8)+31)}
const lac=(c,s,t,x,l,h,sd)=>{const u=s-t;if(u<0||u>1.3)return;FONDE.gerbeL(c,x,QLAKE+8,u/.8,l,h,sd,s);FONDE.gouttes(c,x,QLAKE-4,u,14,300,sd+40);FONDE.rides(c,x,u,.7)};
const ou=P=>({gx:X0+P.X*FD_S,gy:Y0+P.Y*FD_S});
function dessine(c,s,m,H){const rate=t=>{const h=H.find(h=>h.at===t);return!!h&&h.ok===false},kf=H.some(h=>h.ok===false)?0:sm(w(s,m.fin-.4,m.fin));
 const P=poseA(m,s),q=ou(P),{z:zf}=m,sous=s>zf-2&&s<zf-.2;
 c.save();const z=secU(s,m.chocs);c.translate(z*.7,z);FDN.back();
 /* le cri et les battements embrasent la salle ; il plonge, elle s'assombrit */{const k=sm(w(s,.3,.5))*(1-sm(w(s,1,1.7)))+m.V.reduce((n,t)=>Math.max(n,sm(w(s,t-.56,t-.42))*(1-sm(w(s,t-.2,t+.4)))),0);if(k>.02)F6.halo(c,X0-60,QLAKE-30,520,'255,120,46',.4*k);const o=sm(w(s,zf-1.9,zf-1.4))*(1-sm(w(s,zf-.62,zf-.4)));if(o>.01){c.fillStyle='rgba(14,5,24,'+.34*o+')';c.fillRect(-40,-40,W+80,H+80)}}
 if(P.emb>.02&&!sous)C1.langues(c,s,{pts:GS.corps(P,s).map(p=>[...OU(q,p),1.1*p[2]]),k:P.emb,dx:10});
 c.save();if(sous){c.beginPath();c.rect(-60,-60,W+120,QLAKE+74);c.clip()}const {R,P:P2}=corps(c,m,s,P,kf),q2=ou(P2);if(P.Y<200)mains(c,m,s,q2,R);c.restore();
 if(P.emb>.02&&!sous)C1.langues(c,s,{pts:GS.bord(P).map(p=>[...OU(q2,p),.8*p[2]]),k:P.emb,dx:8,sd:3},.8);
 boule(c,m,s);
 {const u=s-.42;if(u>0&&u<1.3){c.save();c.translate(X0+P.X*FD_S,Y0+P.Y*FD_S);c.scale(FD_S,FD_S);COLFX.ondes(c,u);c.restore()}}
 lac(c,s,.42,560,60,70,3);lac(c,s,.5,860,60,60,4);lac(c,s,1.46,X0-90,70,70,5);lac(c,s,1.85,X0-60,90,120,6);if(m.b){lac(c,s,m.b-.96,X0-90,80,80,9);lac(c,s,m.b-.78,BELX,90,130,10)}
 m.V.forEach((t,i)=>{lac(c,s,t-.5,630,120,130,11+i);lac(c,s,t-.42,560,80,90,21+i)});
 /* il entre dans le lac, sa trace court, il en jaillit */lac(c,s,zf-1.84,X0,190,190,30);lac(c,s,zf-1.76,X0+50,110,130,31);for(let i=0;i<4;i++)lac(c,s,zf-1.5+i*.22,X0-44*(i+1),46,34+8*i,33+i);lac(c,s,zf-.6,X0-286*FD_S+30,200,230,41);lac(c,s,zf-.52,X0-286*FD_S+90,130,150,42);
 MARQUES.chocFond();FDN.dessus();
 /* sa lueur sous la lave, qui vient vers nous */{const o=sm(w(s,zf-1.75,zf-1.4))*(1-sm(w(s,zf-.62,zf-.4)));if(o>.01){const x=X0+P.X*FD_S,y=QLAKE+34;c.save();c.translate(x,y);c.scale(1,.34);F6.halo(c,0,0,210,'255,206,96',o);F6.halo(c,0,0,120,'255,244,190',o);F6.halo(c,0,0,60,'255,255,240',o);c.restore();F6.halo(c,x,QLAKE-10,150,'255,150,60',.55*o)}}
 /* les coups : esquivés, ils éclatent sur le bord du bloc, devant lui ; ratés, sur lui, et le feu passe derrière lui pour qu'on le voie tomber. Les éclats naissent sous l'éclair, qui cache leur départ */
 const coup=(t,f,sd,n)=>{if(t>m.mort||s<t||s>t+2.6)return;const p=rate(t)?[HX+14,ZV-58]:BORD;LB.matiere.eclats(c,p[0],p[1],s-t,n,330,sd,{an:-.6,ouv:2.4,sol:ZV+4});U.creve(c,p,(s-t)*1.2,f,sd)},
  touche=k=>{const un=(t,...a)=>{if(rate(t)===!!k)coup(t,...a)};m.C.forEach((t,i)=>un(t,.55,17+i,10));if(m.b)un(m.b,.8,23,12);un(m.z,1.15,29,20);if(k)m.V.forEach((t,i)=>un(t,.6,51+i,6))};
 /* les tornades : devant tant qu'elles viennent, derrière lui quand il s'est écarté */const T=av=>m.V.forEach(t=>{const d=s-t;if(d<-.55||d>.55||(d>-.06&&!rate(t))===av)return;const r=resteU(m,t);if(r<=.02)return;const u=w(d,-.55,0),v=Math.max(0,d/.55),x=d<0?lp(640,HX+30,u*u*.35+u*.65):HX+30-130*v;LAVES.tornade(c,x,ZV+2,r*(d<0?230*sm(u*1.9):230*(1-v*.6)),r*(d<0?52*sm(u*1.9):52*(1-v*.5)),s+t,d)});
 T(false);touche(1);drawHero2();T(true);touche(0);
 c.restore()}
return{coups}})();
