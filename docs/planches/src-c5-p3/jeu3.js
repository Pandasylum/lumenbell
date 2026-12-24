/* ================= Le jeu de la phase III : deux gardiens, puis un seul =================
   Partie 1 : K clés du géant, A clés du vieil homme, chacun sur sa piste ; l'ouverture découvre celui qui couvre l'autre (ouv.par : 'geant' ou 'vieux').
   Partie 2 (p.ca) : Cendre-Argent, même géant articulé, lame de Lumen ; S clés de la silhouette qui quitte son dos pour frapper. */
const ETEINT={},GX3=722,AX3=505;
/* ---- la silhouette du vieil homme : le même corps articulé, passé en un seul métal de lumière, les jambes fondues dans la cendre ---- */
const SIL=(()=>{const W=560,H=430,K=1.6,ox=290,oy=392;let A=null,B=null,M=null,TX=null;const cv=()=>{const e=document.createElement('canvas');e.width=W*K;e.height=H*K;return e};
  /* P pose AV ; s échelle ; a présence 0 à 1 ; bas part des jambes gardée ; ancre d'où vient la lumière */
  /* l'effacement : ef 0 entière, 1 plus rien ; elle s'en va par le bas et par les bords, en grains, et le lumen part le dernier. gm 1 : il ne reste d'elle que la main et la crosse */
  const PAS=13,CE=[];for(let i=0;i<31;i++)for(let j=0;j<31;j++)CE.push([-200+i*PAS+(H2(i*31+j,1)-.5)*9,-380+j*PAS+(H2(i*31+j,2)-.5)*9,H2(i*31+j,3),H2(i*31+j,4),H2(i*31+j,5)]);
  const dseg=(x,y,a,b)=>{const X=b[0]-a[0],Y=b[1]-a[1],u=cl(((x-a[0])*X+(y-a[1])*Y)/(X*X+Y*Y||1));return Math.hypot(x-a[0]-u*X,y-a[1]-u*Y)};
  function use(y,P0,t,ef,gm){const G=AV.geo(P0),q=.25,W1=W*q,H1=H*q;if(!M){M=document.createElement('canvas');M.width=W1;M.height=H1;TX=document.createElement('canvas');TX.width=TX.height=32;const x=TX.getContext('2d'),g=x.createRadialGradient(16,16,3,16,16,16);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.5,'rgba(0,0,0,.72)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,32,32)}
    const m=M.getContext('2d'),V=[],F=.13;m.clearRect(0,0,W1,H1);
    for(const [x,h,a,b,d] of CE){/* seuil de chaque grain d'étoffe : le bas d'abord, puis les bords ; la lanterne et le bâton tiennent plus longtemps */const w=x+Math.sin(t*1.1+a*6)*2,s0=.34*a+.5*cl(-h/215)-.1*cl((Math.abs(x)-20)/70),dl=Math.hypot(x-G.lant[0],h-G.lant[1]),db=dseg(x,h,G.crosse,G.talon),dh=Math.min(Math.hypot(x-G.crosse[0],h-G.crosse[1]),Math.hypot(x-G.main2[0],h-G.main2[1]));if((h<-235||x<-125||x>120)&&db>30&&dl>60&&dh>62)continue;
      const s=Math.max(s0+.1,.95-dl/60,db<16?.72+.12*a:0),k0=1-S01(ef,s-F,2*F),k1=Math.max(cl(1.5-dh/30),dseg(x,h,G.crosse,G.main2)<18?1:0),k=k0*(1-gm)+k1*gm;if(k>.01){m.globalAlpha=k;const r=17;m.drawImage(TX,(ox+w-r)*q,(oy+h-r)*q,2*r*q,2*r*q)}
      if(b<.62&&gm<.5&&ef>s-F&&ef<s+.3)V.push([x,h,a,b,d,1-cl((ef-s)/.3)]);else if(gm>=.5&&b<.4&&dh>30&&dh<90)V.push([x,h,a,b,d,.8])}
    y.setTransform(1,0,0,1,0,0);y.globalAlpha=1;if(V.length){/* ce qui la quitte : des lambeaux d'elle-même, que le courant emporte vers le haut */const z=TX2||(TX2=cv()),e=z.getContext('2d');e.setTransform(1,0,0,1,0,0);e.clearRect(0,0,z.width,z.height);e.setTransform(K,0,0,K,ox*K,oy*K);for(const [x,h,a,b,d,k] of V){const v=(t*(.34+.3*d)+a*7+b*3)%1,r=(3.4+4.6*d)*(1-.65*v);e.save();e.globalAlpha=k*Math.sin(PI*Math.min(1,v*1.15+.05));e.translate(x+v*(16+46*b)+Math.sin(v*6+a*9)*7,h-v*v*(40+70*d));e.rotate(a*6+v*(2+3*d));e.beginPath();e.moveTo(-r,-r*.2);e.lineTo(-r*.2,-r*.8);e.lineTo(r,-r*.3);e.lineTo(r*.5,r*.7);e.closePath();e.clip();e.drawImage(B,(ox+x-r*1.4)*K,(oy+h-r*1.4)*K,r*2.8*K,r*2.8*K,-r*1.4,-r*1.4,r*2.8,r*2.8);e.restore()}}
    y.globalCompositeOperation='destination-in';y.imageSmoothingQuality='high';y.drawImage(M,0,0,B.width,B.height);y.globalCompositeOperation='source-over';if(V.length)y.drawImage(TX2,0,0)}
  let TX2=null;
  function draw(c,P,t,o){o=o||{};const a=o.a==null?1:o.a;if(a<=.01)return;if(!A){A=cv();B=cv()}const s=o.s||1.5,x=A.getContext('2d'),y=B.getContext('2d'),P0=Object.assign({},P,{x:0,y:0,bl:0,lant:P.lant==null?1:P.lant});if(P.pieds)P0.pieds=P.pieds.map(q=>({...q,x:q.x-P.x}));
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,A.width,A.height);x.setTransform(K,0,0,K,ox*K,oy*K);AV.draw(x,P0,t,{sansOmbre:1,v:o.v||0,bal:o.bal||0});
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';{const g=x.createLinearGradient(0,(oy-(o.bas==null?92:o.bas))*K,0,(oy-6)*K);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,A.width,A.height)}
    y.setTransform(1,0,0,1,0,0);y.globalAlpha=1;y.globalCompositeOperation='source-over';y.clearRect(0,0,B.width,B.height);y.drawImage(A,0,0);y.globalCompositeOperation='saturation';y.fillStyle='#808080';y.fillRect(0,0,B.width,B.height);y.globalCompositeOperation='color-dodge';y.fillStyle='#7d838a';y.fillRect(0,0,B.width,B.height);y.globalCompositeOperation='screen';y.fillStyle='#464e58';y.fillRect(0,0,B.width,B.height);y.globalCompositeOperation='destination-in';y.drawImage(A,0,0);const ef=cl(o.ef||0),gm=cl(o.gm||0);if(ef>.01||gm>.01)use(y,P0,t,ef,gm);
    c.save();c.translate(P.x,P.y-(o.haut||0));c.scale((o.mir||1)*s,s);c.globalAlpha*=a;const put=(dx,al)=>{c.globalAlpha=a*al;c.drawImage(B,-ox+dx,-oy,W,H)};if(o.trainee)for(let i=3;i;i--)put(o.trainee*i*.5,.1);put(0,.95);c.restore();return AV.geo(P)}
  /* un point du corps de la silhouette dans le monde */
  const pt=(P,q,s,h)=>[P.x+(q[0]-P.x)*s,P.y-(h||0)+(q[1]-P.y)*s];
  return{draw,pt}})();
/* la traîne qui la tient au géant : cendre soulevée et filets d'argent, de son cœur à ses reins */
function lien(c,t,a,b,k,seed){if(k<=.01)return;const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(8,Math.round(d/16)),h=26+d*.12,at=(u,w)=>{const q=Math.sin(PI*u);return[lp(a[0],b[0],u)+Math.sin(u*7+t*2.4+w)*5*q,lp(a[1],b[1],u)+q*h*(.5+.5*Math.sin(w))+Math.sin(u*9-t*3.1+w*2)*6*q]};
  const G=[],N=[];for(let i=0;i<70;i++){const u=(H2(i,seed)+t*(.35+.3*H2(i,seed+1)))%1,p=at(u,H2(i,seed+2)*6);G.push([p[0],p[1]+(H2(i,seed+3)-.5)*(18+20*Math.sin(PI*u)),(1.2+2.6*H2(i,seed+4))*Math.sin(PI*u),i+t*5])}
  c.save();c.globalAlpha*=k;for(let j=0;j<5;j++){const L=[];for(let i=0;i<=n;i++)L.push(at(i/n,j*1.3+.4));K5.ligne(c,L,T('argent',j%2?.62:.8,.16),16-j*2.2);K5.ligne(c,L,T('argent',.97,.55),2.6-.35*j)}CD.grains(c,G,.86,.9);c.restore()}
/* le lumen de l'ami : ce qui reste quand la forme s'en va */
const lumen=(c,q,Z,t)=>{const k=Z.a*(Z.lant==null?1:Z.lant)*cl(Z.ef*2)*(1-(Z.gm||0));if(k<=.01)return;const b=1+.08*Math.sin(t*2.3);CA.lueur(c,q[0],q[1],86*b,.55*k);CA.lueur(c,q[0],q[1],20*b,.95*k)};
/* la silhouette passée devant : la cendre du sol monte avec elle, un filet la tient au cœur du géant (libre 1 : elle s'en est détachée) */
function devantSil(c,p,t,amb,X){const Z=X.S,gm=Z.gm||0,b=gm>.5?X.sil(t,'main2'):SIL.pt(Z,X.sil?[Z.x+10,Z.y-62]:[0,0],Z.s,Z.haut),lb=Z.libre||0,sol=HY+7;
  c.save();c.globalAlpha*=Z.a;c.save();c.globalAlpha*=1-gm;c.translate(Z.x+6,sol);c.scale(1,.15);{const g=c.createRadialGradient(0,0,8,0,0,170);g.addColorStop(0,'rgba(236,240,244,.6)');g.addColorStop(1,'rgba(214,221,228,0)');c.fillStyle=g;c.fillRect(-170,-170,340,340)}c.restore();
  if(lb<1)lien(c,amb,X.G.coeur,b,(1-lb)*Z.a,3);c.restore();
  const v=(Z.x-p.fs(t-.05).x)/.05;SIL.draw(c,Z,amb,Object.assign({},Z,{v:v*.6,trainee:Math.max(-46,Math.min(46,-v*.05))}));
  /* sa moitié basse est de la cendre qui tourne : grains clairs et mats, jamais un bord net */const G=[],L=[];for(let i=0;i<(gm>.5?0:64);i++){const a=i*2.399+amb*(1.1+.6*H2(i,3)),u=(H2(i,5)+amb*(.16+.2*H2(i,6)))%1,R=(26+58*H2(i,7))*(1-.45*u)*Z.s*.72,q=[Z.x+8+Math.cos(a)*R,sol-u*(96+70*(Z.ef||0))*Z.s*(1-.9*(Z.gm||0))+Math.sin(a)*R*.16,(1.4+3*H2(i,8))*Math.sin(PI*Math.min(1,u*1.3+.1)),i+amb*4];(i%3?L:G).push(q)}c.save();c.globalAlpha*=Z.a;CD.grains(c,G,.56,.85);CD.grains(c,L,1,.9);c.restore();if(Z.ef>.05)lumen(c,X.sil(t,'lant'),Z,amb)}
/* ---- ouvertures de la partie 1 ---- */
/* le vieil homme se jette devant le géant : mêmes gestes qu'en phase I, décalés de dx */
const clesVieux=(o,dx,fin,x1)=>clesOuv(o,fin).map(([t,k,e])=>[t,k.x!=null?{...k,x:k.x===GX&&x1!=null?x1:k.x+(k.x===GX?0:dx||0)}:k,e]);
/* le géant passe devant le vieil homme, lui tourne le dos au Veilleur et referme les bras : celui qui était couvert couvre */
const clesPro=(O,x0,xc,fin)=>{const D=xc-COU.x,C=o=>E5(COU,{x:xc},o),pl=plP(x0),h=O.gros?1.5:1.05,K=[[O.to-.02,{}],[O.to+.17,E5(pl,{gy:pl.gy-26,rot:-.02,tr:.12})],[O.to+.29,E5(pl,{tr:.2}),'vif'],[O.to+.42,{prise:0,nx:40,ny:-196,u:.08,x:x0-24,rot:-.12,tr:.1}],[O.to+.66,{u:.5,x:lp(x0,xc,.72),rot:-.04,dy:20,nx:-20,ny:-160,ns:0,n1:110,n2:112,fx:20,fy:-150,na:0,nf:.4,oeil:0,tr:.1}],[O.tc-.02,C({rot:.26,dy:18})],[O.tc+.1,C({rot:.4,dy:32})],[(O.manque?O.ts+.4:O.hit)-.02,C()]];
  const ret=t=>[[t,{u:.96}],[t+.36,{u:.5,x:lp(xc,x0,.4),rot:.06,dy:14,nx:30,ny:-160,ns:0,fx:-10,fy:-150,tr:.02,tx:0,ty:0}],[t+.7,{u:.06,x:x0-14,rot:.02,dy:10,nx:90,ny:-190,ns:-1,fx:-130,fy:-160,tr:-.06}],[t+.92,E5(pl,{oeil:1})],[t+1.15,E5(pl,{rot:-.16,dy:14})],[t+1.7,RG({x:x0})]];
  if(O.manque)K.push(...ret(O.ts+.75));else K.push([O.hit+.09,C({x:xc+18,rot:.1,dy:10,tr:-.1,ty:-6,tx:-10,ax:-4,nf:.05,ff:.05}),'out'],[O.hit+.42,C({x:xc+26,rot:.54,dy:46,tr:.42,ty:20})],[O.hit+h,C({x:xc+22,rot:.48,dy:40,tr:.36,ty:16})],...(fin||ret(O.hit+h)));
  K.plante=[O.to+.29,O.manque?O.ts+.75+.97:O.hit+h+.97];return K};
/* ---- rendu ---- */
const BL3=p=>p.bl==null?2:0;
function rendre3(c,p,t,amb){const ca=typeof p.ca==='function'?p.ca(t):p.ca?1:0;
  if(!p.f&&p.K){p.f=GT.marche(pisteG(p.K,p.base||GT.REPOS),p.len,{pas:p.pas});/* côté du coude proche imposé un temps, changé quand le bras est tendu */if(p.coude){const g=p.f;p.f=t=>{const n=p.coude(t);return n?Object.assign({},g(t),{ns:n}):g(t)};p.f.pas=g.pas}const z=[];for(const q of p.f.pas)if((q.k||1)>=1&&!p.sansG)z.push([q.t,1.3*q.k*q.k]);p.secP=z}
  if(!p.fa&&p.A){const f=marcheur(piste(p.A,base0()),p.len);p.pasA=f.pas;p.fa=s=>AV.voute(f(s),p.bla==null?2:p.bla)}if(!p.fs&&p.S){const f=piste(p.S,Object.assign(base0(),{a:0,s:1.5,haut:0,bas:92,r:0,av:1,tr:0,ef:0,gm:0}));/* r 1 : elle suit le géant, dans son dos ; av 0 : derrière lui */p.fs=s=>{const Z=f(s);return Z.r?Object.assign({},Z,{x:Z.x+Z.r*p.f(s).x}):Z}}
  const P=p.f(t),B=barreDe(p,t),geoG=s=>GT.geo(p.f(s),amb,barreDe(p,s)),V=p.fa&&p.fa(t),Vv=p.fa&&p.fa(t-.04),X={t,P,p,G:GT.geo(P,amb,B),L:[HX+48,HY-142],Gt:geoG,bout:s=>geoG(s).bout,base:s=>geoG(s).base},o=p.ouv,[sx,sy]=secoue(t,(p.sec||[]).concat(p.secP));
  if(V){X.V=V;X.A=AV.geo(V);X.At=s=>AV.geo(p.fa(s));X.crosse=s=>X.At(s).crosse}
  if(p.fs){X.S=p.fs(t);const q=(s,n)=>{const Z=p.fs(s);return SIL.pt(Z,AV.geo(Z)[n],Z.s,Z.haut)};X.sil=q;X.crosseS=s=>q(s,'crosse')}
  c.save();c.translate(sx,sy);if(p.cam){/* la caméra, sans jamais sortir du décor */const [k,cx,cy]=p.cam(t);c.translate(480,270);c.scale(k,k);c.translate(-cx,-Math.min(540-270/k,Math.max(270/k,cy)))}const mode=p.mode?p.mode(t):ca;S3.arriere(c,amb,p.couche&&p.couche(t)?2:1,mode);
  if(p.nuit){const n=p.nuit(t);if(n>0){c.fillStyle='rgba(6,7,14,'+n+')';c.fillRect(-190,-20,1340,600)}}
  /* les pas de chacun restent dans la cendre */if(!p.sansG&&p.f&&p.f.pas)traces(c,t,pasG(p));if(V&&p.pasA)traces(c,t,p.pasA);traces(c,t,pasV(p));
  if(p.sol)p.sol(c,t,X);if(p.dos)p.dos(c,t,X);
  const vieil=(c)=>{const v=(V.x-Vv.x)/.04,vent=(V.vent||0)+cl(-v/420)*70-cl(v/420)*26,g=X.A,h=AV.geo(Vv);AV.draw(c,Object.assign({},V,{vent,bl:p.bla==null?2:p.bla,ch:o&&o.par==='vieux'?chaudDe(t,o):0}),amb,{v,bal:cl(Math.abs(g.lant[0]-h.lant[0])/.04/700)*Math.sign(g.lant[0]-h.lant[0])*.7})};
  const der=V&&(P.u>.45||p.derriere&&p.derriere(t)),bl=p.blg?p.blg(t):2,pls=.5+.5*Math.sin(amb*2.1),o3={pieds:P.pieds,barre:B,bl,barreFond:typeof p.barreFond==='function'?p.barreFond(t):p.barreFond};
  if(ca)Object.assign(o3,habit(p,t,amb,X,pls));if(p.sansLame&&t>p.sansLame)o3.sansBarre=1;
  const cache=p.sansA===1||typeof p.sansA==='function'&&p.sansA(t);if(p.milieu)o3.milieu=z=>p.milieu(z,t,X);else if(V&&!cache&&der)o3.milieu=z=>vieil(z);
  if(X.S&&X.S.av<.5&&X.S.a>.01){CA.lueur(c,X.S.x,X.S.y-X.S.haut-110,190,.34*X.S.a*(X.S.lant==null?1:X.S.lant));SIL.draw(c,X.S,amb,X.S);if(X.S.ef>.05&&X.S.lant!==0)lumen(c,X.sil(t,'lant'),X.S,amb)}
  if(!p.sansG){const e=p.eteint?p.eteint(t):0;if(e<=0)GT.draw(c,P,amb,o3);else{/* la lumière le quitte : le même corps, plaques et brèches ramenées au gris de la cendre froide */const m=c.getTransform(),k=ETEINT.canvas||(ETEINT.canvas=document.createElement('canvas'));k.width=c.canvas.width;k.height=c.canvas.height;const y=k.getContext('2d');y.setTransform(m);GT.draw(y,P,amb,o3);y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='source-atop';{/* elle se retire vers son cœur, qui s'éteint le dernier */const h=new DOMPoint(...X.G.coeur).matrixTransform(m),R=Math.hypot(m.a,m.b)*330,g=y.createRadialGradient(h.x,h.y,R*.05,h.x,h.y,R);for(let i=0;i<=6;i++)g.addColorStop(i/6,'rgba(44,42,47,'+.72*ez(cl(e*2.2-1.2*(1-i/6)))+')');y.fillStyle=g}y.fillRect(0,0,k.width,k.height);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(k,0,0);const q=p.cendreSur?p.cendreSur(t):0;if(q>.2){/* la cendre se pose sur ce qui regarde le ciel : le même contour, moins lui-même un peu plus bas */const w=ETEINT.pose||(ETEINT.pose=document.createElement('canvas')),e=Math.hypot(m.a,m.b);w.width=k.width;w.height=k.height;const z=w.getContext('2d');z.drawImage(k,0,0);z.globalCompositeOperation='source-in';z.fillStyle=T('cendre',.66);z.fillRect(0,0,w.width,w.height);z.globalCompositeOperation='destination-out';for(const [a,b] of [[-.5,1],[.55,.9],[.1,1.05]])z.drawImage(k,a*q*e,b*q*e);z.globalCompositeOperation='source-atop';z.fillStyle=T('cendre',.94);z.globalAlpha=.8;z.translate(0,0);c.globalAlpha=.95;c.drawImage(w,0,0)}c.restore()}}if(ca&&!p.sansG)parure(c,p,t,amb,X,pls);
  if(!p.sansG)for(const q of p.f.pas){const d=t-q.t;if(d>0&&d<1)CD.bouffee(c,q.x-10,HY+9,d,(q.k>1?120:62),(q.k>1?44:20),(q.t*10|0)%90,{dur:q.k>1?1:.7,n:q.k>1?20:8})}
  if(V&&!cache&&!der)vieil(c);
  if(V&&!cache)piedsA(c,V);
  if(X.S&&X.S.av>=.5&&X.S.a>.01)devantSil(c,p,t,amb,X);
  if(p.mil)p.mil(c,t,X);if(p.sansV!==1)dessVeilleur(c,t,p,X);
  for(const b of p.beats||[])if(b.k==='tap'&&!b.muet){const z=b.p||GARDE;CD.choc(c,z[0],z[1],t-b.t,b.f||1.2,b.t|0)}
  if(p.dev)p.dev(c,t,X);if(o){if(o.par==='vieux')dessOuv(c,t,o,Object.assign({},X,{G:X.A,Gt:X.At}));else if(p.ca&&p.ca!==0&&ca)dessCoeur(c,t,o,X);else dessOuvG(c,t,o,X)}
  S3.avant(c,amb,mode);if(p.fin)p.fin(c,t,X);c.restore()}
