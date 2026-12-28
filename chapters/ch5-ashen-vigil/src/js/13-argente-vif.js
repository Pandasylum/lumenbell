/* ================= L'Argenté qui bouge =================
   Le personnage validé (AG, src-c5-persos/argente.js), pièce par pièce, sur un squelette : bassin, buste, deux bras et deux jambes à coude et genou pliés, bâton, lanterne, cape.
   Aucun redessin : mêmes pièces, mêmes tons. Les membres sont cuits sous huit orientations, pour que la lumière vienne toujours d'en haut à gauche.
   Pose P : x, y pieds ; rot buste penché (vers la gauche si positif) ; dy accroupi ; ec écart des pieds ; la, lr bras de la lanterne (angle, allonge) ; ba, br bras du bâton ; st angle du bâton ; g distance du talon à la main ;
   tx tête ; deux 0 à 1 (la main de la lanterne vient sur le bâton) ; kb raccourci du bras du bâton ; vent cape ; lant lumière 0 à 1 ; pose2 lanterne posée [x, y] ; bl blessures 0, 1, 2. */
const AV=(()=>{const {T,TAU,cl,lp,rn,lg,poly,B,ligne,brise,piece,etoffe,lanterne}=K5,{cale,pose,seg}=DZ,OR5=LB.laiton(T),galon=OR5.filet,PI=Math.PI,S1=[-20,-134],S2=[28,-134],HY=-88,K=1.12,L1=[36,48],L2=[34,37],LJ=[34,34.700];
let ET=null,M={};const Q={};ARGENTE5.oubli(()=>{M={}});
/* membres cuits : origine à l'articulation, axe x vers le bout */
const FAB={
  haut:(c,z,v)=>{piece(c,'M-10 0A10 10 0 1 0 10 0A10 10 0 1 0 -10 0Z',[-10,-10,20,20],v,{r:'drap',w:2.4});const s=seg([0,0],z,9,10.5,8);piece(c,s.d,s.bb,v,{r:'drap',w:2.6});piece(c,`M${z[0]-8.5} ${z[1]}A8.5 8.5 0 1 0 ${z[0]+8.5} ${z[1]}A8.5 8.5 0 1 0 ${z[0]-8.5} ${z[1]}Z`,[z[0]-9,z[1]-9,18,18],v,{r:'drap',w:2.2})},
  /* manche de lin, à nu : bouffante, froncée au coude, un accroc */lin:(c,z,v)=>{const o={r:'lin',w:2.6};piece(c,'M-11.5 0A11.5 11.5 0 1 0 11.5 0A11.5 11.5 0 1 0 -11.5 0Z',[-12,-12,24,24],v,o);const s=seg([0,0],z,11,12.5,8);piece(c,s.d,s.bb,v,o);for(const [a,b,w] of [[.1,.95,-5],[.2,.98,0],[.05,.92,5]])ligne(c,[s.at(a,w*1.3),s.at((a+b)/2,w*1.5+1),s.at(b,w*.7)],T('lin',.08,.6),1.2);galon(c,[s.at(.9,8.5),s.at(.94,0),s.at(.9,-8.5)],1.4,.3)},
  avant:(c,z,v)=>{let s=seg([0,0],z,7.8,8.5,5);piece(c,s.d,s.bb,v+.02,{r:'drap',w:2.2});const g=seg([z[0]*.36,z[1]*.36],[z[0]*.94,z[1]*.94],8,7,5.3);piece(c,g.d,g.bb,v+.02,{r:'cuir',w:2});for(const k of [.12,.88])galon(c,[g.at(k,7),g.at(k+.04,0),g.at(k,-7)],1.3,.44)},
  cuisse:(c,z,v)=>{const s=seg([0,0],z,11,11,9.5);piece(c,s.d,s.bb,v-.04,{r:'drap',w:2.6,far:v<.4?1:0})},
  tibia:(c,z,v)=>{const s=seg([z[0]*-.04,z[1]*-.04],z,10,9.6,8.6),o={r:'cuir',w:2.4,far:v<.4?1:0};piece(c,s.d,s.bb,v,o);const g=seg([z[0]*-.12,z[1]*-.12],[z[0]*.14,z[1]*.14],11,11.5,10.5);piece(c,g.d,g.bb,v+.12,{...o,w:1.6});galon(c,[s.at(.62,8),s.at(.68,0),s.at(.62,-8)],1.3,.42)}};
const LG={haut:36,lin:36,avant:48,cuisse:37,tibia:38},N=8;
const cuit=(n,v,k)=>{const id=n+v+k;ARGENTE5.use();return M[id]||(M[id]=cale(130,130,65,65,c=>{const a=k*TAU/N;FAB[n](c,[Math.cos(a)*LG[n],Math.sin(a)*LG[n]],v)},2.2))};
function membre(c,n,v,A,Z){const a=Math.atan2(Z[1]-A[1],Z[0]-A[0]),l=Math.hypot(Z[0]-A[0],Z[1]-A[1])/LG[n],q=((a/TAU*N)%N+N)%N,k=Math.floor(q),f=q-k;c.save();c.translate(A[0],A[1]);c.rotate(a);c.scale(l,1);
  const put=(k,al)=>{c.save();c.globalAlpha*=al;c.rotate(-k*TAU/N);pose(c,cuit(n,v,k%N));c.restore()};put(k,1);if(f>.02)put(k+1,f);c.restore()}
/* le pan du mantelet qui couvre l'épaule et suit le bras : un cône de drap froncé à l'épaule, peint à chaque image pour que la lumière reste en haut à gauche. A épaule, Z coude */
function pan(c,A,Z,v){const L=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1,l=Math.max(22,Math.min(31,L*.84)),d=[(Z[0]-A[0])/L,(Z[1]-A[1])/L],n=[-d[1],d[0]],p=(a,b)=>[A[0]+d[0]*a+n[0]*b,A[1]+d[1]*a+n[1]*b],s=n[0]*-.5+n[1]*-.86;
  /* peint à part, puis fondu dans le mantelet du côté de l'épaule : aucune coquille, aucun bord de raccord */const k=2;if(!ET){ET=document.createElement('canvas');ET.width=ET.height=130*k}const x=ET.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,130*k,130*k);x.setTransform(k,0,0,k,(65-A[0])*k,(65-A[1])*k);
  etoffe(x,[[p(-10,9),p(-3,15),p(11,17.5),p(l-3,18)],[p(-16,3),p(-4,6),p(13,7),p(l+2,7)],[p(-16,-3),p(-4,-6),p(13,-7),p(l+2,-7)],[p(-10,-9),p(-3,-15),p(11,-17.5),p(l-3,-18)]],4,{r:'drap',seed:34,v:u=>v+(.5-u)*.34*s,pt:3.4*Math.abs(d[1]),f:.4,ar:1.2});x.globalCompositeOperation='destination-out';const g=x.createLinearGradient(...p(-13,0),...p(13,0));g.addColorStop(0,'#000');g.addColorStop(.35,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();for(const q of [p(-40,-60),p(14,-60),p(14,60),p(-40,60)])x.lineTo(...q);x.fill();c.drawImage(ET,A[0]-65,A[1]-65,130,130)}
/* bottes */
const botte=v=>M['b'+v]||(M['b'+v]=cale(50,24,30,14,c=>piece(c,'M-9 -9L8 -9L9 2L-23 2Q-21 -4 -9 -9Z',[-23,-9,32,11],v,{r:'cuir',w:1.6,far:v<.4?1:0}),2.2)),
/* la même, quand le pied quitte la dalle et bascule (il est couché) : on voit le bout rond, la semelle et le talon */bottePied=v=>M['p'+v]||(M['p'+v]=cale(54,34,32,18,c=>{const o={r:'cuir',far:v<.4?1:0};piece(c,'M-9 -11L9 -11L10.500 1L-22 1Q-27 0 -26 -5Q-23.500 -9 -17 -9.500Q-12 -10 -9 -11Z',[-27,-11,38,12],v,{...o,w:1.8});poly(c,[[-24.500,.4],[10.500,.4],[10.500,5.4],[3,5.4],[2,2.8],[-6,2.800],[-9,3.600],[-22,3.600]],T('cuir',.03));ligne(c,[[-23,1.4],[10,1.4]],T('cuir',v+.22,.8),.9);ligne(c,[[-16,-9],[-15,-4],[-16.500,0]],T('cuir',Math.max(0,v-.26),.7),1.1)},2.2));
/* coude ou genou : a, z bouts, l longueurs, s côté du pli */
const pli=(a,z,l,s,et)=>{let dx=z[0]-a[0],dy=z[1]-a[1],d=Math.hypot(dx,dy)||1;if(et&&d>(l[0]+l[1])*.99)l=l.map(q=>q*d/(l[0]+l[1])/.99);const m=(l[0]+l[1])*.995;let Z=z;if(d>m){Z=[a[0]+dx/d*m,a[1]+dy/d*m];dx=Z[0]-a[0];dy=Z[1]-a[1];d=m}const k=Math.max(-l[0],Math.min(l[0],(l[0]*l[0]-l[1]*l[1]+d*d)/(2*d))),h=Math.sqrt(Math.max(0,l[0]*l[0]-k*k))*s;return{E:[a[0]+dx/d*k-dy/d*h,a[1]+dy/d*k+dx/d*h],Z}};
/* ---- blessures ---- 1 : tout le pan du mantelet côté Veilleur est arraché, l'épaule et la manche de lin sont à nu, le cordon pend avec son fermail ; 2 : la cape perd toute sa traîne, le mantelet n'est plus qu'un reste de capuche, le tabard est fendu.
   Ce qui manque au corps existe : Q.pan1 et Q.pan2 sont les morceaux découpés, ils s'envolent, retombent et restent au sol */
const D1=[[1,-156],[3,-148],[1,-141],[5,-137],[4,-131],[9,-129],[8,-119],[11,-116],[10,-110],[17,-113],[16,-104],[21,-103],[20,-92]],D3=[[8,-158],[12,-148],[11,-140],[17,-139],[19,-131],[24,-135],[27,-124],[31,-129],[36,-118],[40,-124],[43,-114],[52,-119]],
  D2=[[56,-126],[41,-113],[42,-104],[34,-99],[38,-80],[30,-84],[29,-68],[33,-52],[24,-61],[21,-44],[24,-30],[15,-41],[11,-26],[6,-38],[1,-19],[-3,-33],[-14,-27]];
const chemin2=(c,G)=>{c.beginPath();G.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath()},ote=(c,G)=>{c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';chemin2(c,G);c.fill();c.restore()},garde=(c,G)=>{c.save();c.globalCompositeOperation='destination-in';c.fillStyle='#000';chemin2(c,G);c.fill();c.restore()};
/* bord arraché : tranche sombre, trame claire, fils qui pendent. dir côté où la matière reste */
const effiloche=(c,D,r,n,v,l)=>{c.save();c.globalCompositeOperation='source-atop';brise(c,D,T('drap',.04,.75),4);brise(c,D,T('drap',.7,.85),1.7);c.restore();for(let i=0;i<n;i++){const k=r()*(D.length-3)+1,a=D[k|0],b=D[(k|0)+1],u=k%1,x=lp(a[0],b[0],u),y=lp(a[1],b[1],u),h=l*(.3+.8*r());brise(c,[[x,y-1],[x-1-r()*2,y+h*.5],[x+(r()-.6)*4,y+h]],T('drap',v+.3*r()),.8)}};
/* chaque pièce a sa suite de hasard : cuite tôt ou tard, elle est la même */
Object.defineProperties(Q,{mant0:{get:()=>AG.N.mant},cape0:{get:()=>AG.N.cape},corps0:{get:()=>AG.N.corps}});
{const B0=q=>c=>c.drawImage(q,...q._b);
  const G1=[...D1,[-60,-90],[-60,-158]],G2=[...D2,[-20,12],[130,12],[130,-124]],G3=[...D3,[60,-90],[-60,-90],[-60,-158]];
  const mant1=()=>{const r=rn(5);return cale(130,90,60,170,c=>{B0(Q.mant0)(c);ote(c,G1);/* le bord roule et montre l'envers */poly(c,[[8,-133],[4,-126],[13,-121],[9,-114],[18,-109],[22,-112],[17,-119],[18,-125],[12,-128],[13,-134]],T('drap',.12));effiloche(c,D1,r,16,.36,9);
    /* le cordon, encore cousu à l'épaule, pend avec son fermail */galon(c,[[25,-150],[13,-146],[5,-140],[2,-130],[3,-120]],1.8,.5);OR5.rivet(c,3,-116,4,.52)},2.6)};
  const mant2=()=>{const r=rn(6);return cale(130,90,60,170,c=>{B0(Q.mant0)(c);ote(c,G3);effiloche(c,D3,r,15,.3,8);galon(c,[[25,-150],[17,-147],[12,-141]],1.8,.44)},2.6)};
  const pan1=()=>{const r=rn(7);return cale(130,90,60,170,c=>{B0(Q.mant0)(c);garde(c,G1);effiloche(c,D1.map(q=>[q[0]-1.5,q[1]]),r,12,.4,7)},2.6)};
  const cape2=()=>{const r=rn(8);return cale(240,190,100,180,c=>{B0(Q.cape0)(c);ote(c,G2);effiloche(c,D2,r,30,.26,13)},2.2)};
  const pan2=()=>{const r=rn(9);return cale(240,190,100,180,c=>{B0(Q.cape0)(c);garde(c,G2);effiloche(c,D2.map(q=>[q[0]+1.5,q[1]]),r,22,.34,10)},2.2)};
  /* dessous : la chemise de lin entière, col, épaule ronde et plis ; la tunique est déchirée autour */
  const chemise=c=>{const r=rn(10),P='M-14 -147Q-27 -144 -30 -130Q-31 -116 -28 -101L-24 -92L-8 -95L2 -92L12 -100L14 -126L10 -146Z';piece(c,P,[-32,-148,48,56],.56,{r:'lin',w:3.4});for(const [L,w] of [[[[-24,-139],[-20,-124],[-23,-106]],1.6],[[[-15,-143],[-12,-126],[-15,-104]],1.5],[[[-4,-141],[-2,-124],[-5,-102]],1.4],[[[5,-139],[5,-122],[2,-101]],1.3]]){ligne(c,L,T('lin',.08,.7),w);ligne(c,L.map(q=>[q[0]+1.4,q[1]]),T('lin',.98,.5),w*.6)}
      const E=[[-29,-105],[-26,-104],[-22,-98],[-17,-101],[-9,-96],[-3,-99],[4,-103],[7,-113],[11,-117],[12,-132],[14,-143],[23,-141],[26,-126],[26,-88],[-26,-88]];c.save();chemin2(c,E);c.clip();piece(c,'M-34 -150L26 -150L26 -88L-34 -88Z',[-34,-150,60,62],.36,{r:'drap',w:2});c.restore();c.save();chemin2(c,[...E.slice(0,11),[23,-141],[26,-88],[-26,-88]]);c.clip();effiloche(c,E.slice(0,11),r,0,.4,5);c.restore();
      /* la ceinture et la boucle repassent dessus */},
    fendu=c=>{ote(c,[[-4,-28],[-8,-46],[-4,-56],[-7,-70],[1,-60],[2,-46],[8,-28]]);ote(c,[[20,-28],[22,-44],[27,-52],[30,-40],[40,-28]]);for(const [a,b,m,h] of [[[-28,-123],[-12,-114],[-19,-121],5],[[-9,-134],[-1,-120],[-3,-129],3.4]]){const q=[(a[0]+b[0])/2,(a[1]+b[1])/2];c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...m,...b);c.quadraticCurveTo(q[0]-1,q[1]+h,...a);c.fillStyle=T('drap',.03);c.fill();ligne(c,[a,[q[0]-1,q[1]+h*.75],b],T('lin',1),1.3)}},
    ceint=(c,q)=>{c.save();c.beginPath();c.rect(-40,-95,90,95);c.clip();B0(q)(c);c.restore()};
  const une=q=>()=>cale(160,190,80,180,c=>{const a=q();B0(a)(c);chemise(c);ceint(c,a)},2.2),deux=n=>()=>cale(160,190,80,180,c=>{B0(Q[n])(c);fendu(c)},2.2);
  ARGENTE5.cuve({tronc:()=>AG.corps(1),mant1,mant2,pan1,cape2,pan2,tronc1:une(()=>Q.tronc),tronc2:deux('tronc1'),corps1:une(()=>Q.corps0),corps2:deux('corps1'),baton1(){return cale(60,200,30,190,c=>{B0(AG.Q.baton)(c);ote(c,[[-30,-190],[30,-190],[30,-112],[2.4,-112],[1.4,-124],[.3,-115],[-.8,-131],[-1.7,-118],[-2.6,-126],[-30,-126]]);for(const [x,y,z] of [[-2.2,-124,-108],[-.8,-130,-104],[1.4,-123,-106]]){brise(c,[[x,y],[x+.5,z]],T('cuir',.95),.9);brise(c,[[x+.9,y+2],[x+1.2,z]],T('cuir',.05),.7)}},2.6)}},Q)}
/* le vieil homme assis ou couché (AG) garde ses blessures */
const porte=bl=>AG.porte(bl);
/* posture : après la rage 1 il se voûte ; après la rage 2 il pèse sur son bâton, la lanterne descend. n de 0 à 2, continu. Ne joue que quand il se tient, bâton au sol : ses coups gardent leur portée */
function voute(P,n){if(n<=0)return P;const e=Math.abs(Math.atan2(Math.sin(P.ba+3.5),Math.cos(P.ba+3.5))),w=cl(1.25-e/.9)*cl(1.3-Math.abs(Math.atan2(Math.sin(P.st+.22),Math.cos(P.st+.22)))/.4)*(1-cl(P.deux))*(1-cl((P.saut||0)/20));if(w<=0)return P;const a=Math.min(1,n)*w,b=Math.max(0,n-1)*w,q=(k,x,y)=>lp(lp(P[k],x,a),y,b);
  return Object.assign({},P,{rot:P.rot+.12*a+.13*b,dy:P.dy+6*a+9*b,ec:P.ec+3*a+5*b,tx:P.tx+.06*a+.14*b,la:P.la-.24*a-.62*b,lr:P.lr-7*a-9*b,st:P.st-.05*a-.1*b,g:q('g',90,98),ba:P.ba+.04*a+.2*b})}
/* un morceau d'étoffe arraché : il claque, tourne sur lui-même, plane, se pose à plat et reste. L calque, o son centre, A départ, Z arrivée au sol, dx écart en chemin, d âge, D durée du vol */
function envol(c,L,o,A,Z,d,D,s,q0,h0,dx){if(d<0)return;const [x,y,w,h]=L._b,k=L.width/w,u=Math.min(1,d/D),p=ez2(cl((d-D*.8)/(D*.35))),X=lp(A[0],Z[0],1-Math.pow(1-u,1.7))+Math.sin(d*4.2)*16*(1-u)*u*2+(dx||0)*4*u*(1-u),H=(h0||110)*s,Y=lp(A[1],Z[1],u*u)-H*4*u*(1-u)*.62,f=(1-p),rot=lp((q0||0)+Math.sin(d*3.1)*.5-d*1.5,Math.round(((q0||0)-D*1.5)/PI)*PI+.12,p),sy=lp(.45+.55*Math.abs(Math.cos(d*3.6)),.3,p);
  if(p>0){c.save();c.globalAlpha*=.5*p;c.fillStyle='#050508';c.beginPath();c.ellipse(Z[0]+3,Z[1]+5,w*.2*s,5*s,0,0,TAU);c.fill();c.restore()}
  c.save();c.translate(X,Y);c.scale(s,s*sy);c.rotate(rot);const n=18,F=v=>Math.sin(v*5-d*11)*9*f*cl(d*5)+Math.sin(v*7+1)*4*p;for(let i=0;i<n;i++){const v=i/n,a=F(v),b=F((i+1)/n),hh=h/n;c.save();c.transform(1,0,(b-a)/hh,1,0,0);const Y0=y+i*hh-o[1];c.drawImage(L,0,i*L.height/n,L.width,Math.min(L.height/n+1.5,L.height-i*L.height/n),x-o[0]+a-(b-a)/hh*Y0,Y0,w,hh+1.5/k);c.restore()}c.restore()}
const ez2=u=>u*u*(3-2*u);
/* points du corps dans le monde ; tout dérive de la pose */
/* repos : le bâton est planté devant ses pieds, la crosse devant le visage, jamais contre l'épaule : la main proche le tient loin devant, le coude en arrière. Le coude proche ne change JAMAIS de côté */
const REPOS={x:505,y:456,rot:0,dy:0,ec:0,la:3.7,lr:82,ba:-3.5,br:68,st:-.22,g:84,tx:0,deux:0,kb:1,vent:0,lant:1,bl:0,lev:0};
/* bâton de marche : cw son poids, cx où le talon est planté (monde), cl sa levée ; le bâton penche autour de son talon */
/* son port : un vieil homme se tient le buste devant les hanches ; seul un coup reçu le renverse */
const PORT=r=>r>=0?.13*(1-cl(r/.45)):lp(.13-r*.35,0,cl((-r-.22)/.2)),port=P=>P.pt?P:Object.assign({},P,{rot:P.rot+PORT(P.rot),pt:1});
function canne(P){P=port(P);if(!(P.cw>0)||P.cx==null)return P;const g=q=>{const G=geo0(q);return Math.atan2(G.b2.Z[0]-(P.cx-P.x)/K,Math.max(40,-G.b2.Z[1]))},b=Math.atan2(Math.sin(P.st),Math.cos(P.st)),/* un bâton encore couché par un coup n'est pas planté */ap=P.cw*cl(1.5-Math.abs(b+.22)/.5),d=(g(P)-b)*ap,Q1=Object.assign({},P,{ba:P.ba+Math.max(-.16,Math.min(.16,d*.35))}),z=Math.max(-.5,Math.min(.5,(g(Q1)-b)*ap));return Object.assign(Q1,{st:b+z,lb:(P.cl||0)*ap,cw:0})}
/* mi 1 : il regarde vers la droite. Le même corps, vu de l'autre côté ; ses points et ses pieds restent donnés dans le monde */
const autre=P=>Object.assign({},P,{mi:0,pieds:P.pieds&&P.pieds.map(q=>({...q,x:2*P.x-q.x}))});
function geo(P){if(!P.mi)return geo0(canne(P));const G=geo0(canne(autre(P))),m=q=>[2*P.x-q[0],q[1]],W=G.W;for(const n of ['crosse','talon','main2','flanc','poitrine','lant','tete'])G[n]=m(G[n]);G.W=p=>m(W(p));return G}
/* le bâton se pose devant les pieds, plus près de nous : plus bas à l'image */const TAL=5,SOLB=2;
function geo0(P){const co=Math.cos(-P.rot),si=Math.sin(-P.rot),U=p=>[(p[0])*co-(p[1]-HY)*si,(p[0])*si+(p[1]-HY)*co+HY+P.dy],W=p=>[P.x+p[0]*K,P.y+p[1]*K];
  /* bâton planté (sol 1) : le talon reste sur la dalle, la main glisse */const a1=U(S1),a2=U(S2),h2=[a2[0]+Math.cos(P.ba)*P.br,a2[1]+Math.sin(P.ba)*P.br],b2=pli(a2,h2,L2.map(q=>q*P.kb),-1),/* la crosse traînée glisse SUR la dalle : elle ne passe jamais dessous. D'un côté à l'autre, elle décrit un arc de notre côté, et le bâton se voit en raccourci (kz) */lc=(P.casse?122:180)-P.g,hs=SOLB+(P.saut||0)/K-b2.Z[1],aS=Math.atan2(Math.sin(P.st),Math.cos(P.st)),aM=hs>0&&hs<lc?Math.acos(-hs/lc):9,ras=(()=>{if(Math.abs(aS)<=aM)return null;const R=Math.sqrt(lc*lc-hs*hs),q=Math.sin(PI/2*(PI-Math.abs(aS))/(PI-aM)),x=R*q*Math.sign(aS),y=hs+R*.24*Math.sqrt(1-q*q);return[Math.atan2(x,-y),Math.hypot(x,y)/lc]})(),st=ras?ras[0]:P.st,kz=ras?ras[1]:1,u=[Math.sin(st)*kz,-Math.cos(st)*kz],g0=P.sol>0?lp(P.g,Math.max(40,Math.min(150,(-b2.Z[1]+TAL-(P.lb||0))/Math.max(.5,Math.cos(P.st)))),P.sol):P.g,/* jamais sous la dalle : la main glisse vers le bas du bâton */cg=Math.cos(P.st),g=cg>.3&&!P.deux?Math.min(g0,Math.max(24,(TAL+3-b2.Z[1]+(P.saut||0)/K)/cg)):g0,at=k=>[b2.Z[0]+u[0]*k,b2.Z[1]+u[1]*k];
  let h1=[a1[0]+Math.cos(P.la)*P.lr,a1[1]+Math.sin(P.la)*P.lr];if(P.deux>0){const q=at(P.d2==null?30:P.d2);h1=[lp(h1[0],q[0],P.deux),lp(h1[1],q[1],P.deux)]}/* à deux mains, la main lointaine mène, devant son épaule : ce coude non plus ne change jamais de côté */const b1=pli(a1,h1,L1,-1);
  return{U,W,a1,a2,b1,b2,u,at,st,kz,h1:b1.Z,h2:b2.Z,g,crosse:W(at((P.casse?128:186)-g-6)),talon:W(at(-g)),main2:W(b2.Z),flanc:W(U([-24,-112])),poitrine:W(U([-4,-120])),lant:W([b1.Z[0]-2,b1.Z[1]+36]),tete:W(U([-6,-162]))}}
/* écart des pieds voulu par une pose, en local ; le pied lointain est un peu plus haut que le proche */const ECART=P=>[-15-P.ec+(P.p1||0),16+P.ec*.8+(P.p2||0)],SOL=[-2.500,1.500];
/* la cape cuite, recopiée par bandes penchées : le bas d'une bande est le haut de la suivante, aucun escalier */
function cape(c,P,t,G){const L=P.bl>1?Q.cape2:Q.cape0,[x,y,w,h]=L._b,n=26,k=L.width/w,top=G.U([6,-146]),dx0=top[0]-6,dy0=top[1]+146,W=P.vent||0,lv=P.lev||0,
  D=u=>{const v=cl((u-.18)/.82);return[Math.sin(t*1.25-u*2.3)*5*u*u+Math.sin(t*2.1-u*3.4)*1.5*u*u+W*v*v*(1+.1*Math.sin(t*9-u*6)*Math.min(1,Math.abs(W)/30))+dx0*(1-v)*(1-v*.3),lp(dy0,0,v)-Math.abs(W)*.34*v*v*v-lv*v*v]};
  let a=D(0);for(let i=0;i<n;i++){const b=D((i+1)/n),H=h/n,Y=y+i*H,sy=(H+b[1]-a[1])/H;c.save();c.transform(1,0,(b[0]-a[0])/H/Math.max(.05,sy),1,0,0);const Y0=Y+a[1];c.translate(a[0]-(b[0]-a[0])/H/Math.max(.05,sy)*Y0,0);if(sy>.02)c.drawImage(L,0,i*L.height/n,L.width,Math.min(L.height/n+1.5,L.height-i*L.height/n),x,Y0,w,(H+1.5/k)*sy);c.restore();a=b}}
/* le buste en deux parts : le haut suit le bassin ; la jupe s'écrase quand il se baisse */
function tronc(c,P,L){const [x,y,w,h]=L._b,k=L.width/w,cut=(HY-y),q=lp(Math.max(.35,1-P.dy/62),.92,P.ju||0);/* ju 1 : couché, la jupe n'est plus tassée */c.drawImage(L,0,0,L.width,cut*k,x,y,w,cut+.4);c.drawImage(L,0,cut*k,L.width,(h-cut)*k,x,HY,w,(h-cut)*q)}
/* v vitesse du corps, vl vitesse de la main à la lanterne (balancement) */
function draw(c,P,t,o){o=o||{};if(P.mi){c.save();c.translate(2*P.x,0);c.scale(-1,1);draw(c,autre(P),t,o);c.restore();return geo(P)}P=canne(P);const G=geo(P),v=o.v||0,b=Math.sin(t*1.7)*.9*(1-Math.min(1,Math.abs(v)/50)),bl=P.bl|0;c.save();c.translate(P.x,P.y);
  /* appui : une ombre large et légère, puis une ombre franche sous chaque semelle */
  const E0=ECART(P),pd=[0,1].map(i=>{const f=P.pieds&&P.pieds[i];return f?{x:(f.x-P.x)/K,h:f.h,r:f.r}:{x:E0[i],h:0,r:0}}),air=P.saut||0,al=o.sansOmbre?0:1-.6*cl(air/60);
  c.fillStyle='rgba(6,5,8,'+.3*al+')';c.beginPath();c.ellipse((pd[0].x+pd[1].x)/2*K+6,1,(56+Math.abs(pd[1].x-pd[0].x)*.4)*(1-.25*cl(air/80)),6,0,0,TAU);c.fill();
  pd.forEach((q,i)=>{const k=o.sansOmbre?0:cl(1-(q.h+air)/34);c.fillStyle='rgba(4,4,7,'+.62*k+')';c.beginPath();c.ellipse((q.x-7)*K,(SOL[i]+2.4)*K,(20-5*(1-k))*K,3.1,0,0,TAU);c.fill()});{/* le talon du bâton pose aussi son ombre */const [tx,ty]=[(G.talon[0]-P.x),(G.talon[1]-P.y)],k=o.sansOmbre||P.sans?0:cl(1-Math.abs(ty-TAL*K-0)/26)*cl(1.4-Math.abs(Math.sin(P.st))*1.2);if(k>0){c.fillStyle='rgba(4,4,7,'+.6*k+')';c.beginPath();c.ellipse(tx-4,TAL*K+1,11-3*(1-k),2.4,0,0,TAU);c.fill()}}c.translate(0,-air);c.scale(K,K);
  cape(c,P,t,G);
  /* jambes : hanches au bassin, genoux vers le Veilleur, semelles posées */
  [[G.U([-13,-72]),.34,P.l1,P.g1],[G.U([15,-72]),.5,P.l2,P.g2]].forEach(([h,vv,l,ge],i)=>{const q=pli(h,[pd[i].x,SOL[i]-pd[i].h-(l||0)],LJ,1,1);membre(c,'cuisse',vv,h,q.E);c.save();c.translate(q.Z[0],q.Z[1]);c.rotate((ge||0)+pd[i].r);pose(c,P.co>.3?bottePied(vv):botte(vv));c.restore();membre(c,'tibia',vv,q.E,[q.Z[0],q.Z[1]-3])});
  const haut=f=>{c.save();c.translate(0,HY+P.dy);c.rotate(-P.rot);c.translate(0,-HY+b*.6);f();c.restore()};
  haut(()=>tronc(c,P,bl>1?Q.tronc2:bl?Q.tronc1:Q.tronc));
  const lan=P.pose2?null:G.h1,bat=()=>{c.save();c.translate(G.h2[0],G.h2[1]);c.rotate(G.st);if(G.kz<1)c.scale(1,G.kz);c.translate(0,G.g);pose(c,P.casse?Q.baton1:AG.Q.baton);c.restore()};
  /* une épaule : le bras passe devant le buste et un pan du mantelet le suit : l'épaule reste couverte et attachée dans toutes les poses */
  const epaule=(S,E,v,nu)=>{membre(c,nu?'lin':'haut',nu?.56:v,S,E);if(!nu)pan(c,S,E,.5)};
  const dx=P.deux,/* à deux mains, bras levés : le bras lointain passe derrière la tête */haut1=dx>.02&&G.h1[1]<G.U([0,-146])[1]&&G.h1[0]>G.a1[0]-6;
  const loin=()=>{membre(c,'avant',.44,G.b1.E,G.h1)},/* à deux mains : la paume derrière le bâton, les doigts devant */ml=part=>dx<.5?AG.tient(c,G.b1.E,G.h1,Math.atan2(G.h1[1]-G.b1.E[1],G.h1[0]-G.b1.E[0])+PI/2,{loin:1,part}):AG.tient(c,G.b1.E,G.h1,G.st-PI/2,{loin:1,part});
  membre(c,bl?'lin':'haut',bl?.5:.44,G.a1,G.b1.E);if(haut1)loin();
  haut(()=>pose(c,bl>1?Q.mant2:bl?Q.mant1:Q.mant0));
  if(!haut1&&dx>.15)epaule(G.a1,G.b1.E,.44,bl>0);
  haut(()=>{c.save();c.translate(-3,-143);c.rotate(-.03+.03*Math.sin(t*.7)+P.rot*.55+P.tx);pose(c,AG.Q.tete);AG.paupiere(c,t);if(P.clos){c.fillStyle=T('peau',.42);c.beginPath();c.ellipse(-7.5,-23.9,3,2,-.06,0,TAU);c.fill()}c.restore()});
  if(!haut1)loin();
  if(lan&&dx<.5){/* elle pend de la main et tourne autour d'elle : l'anneau passe entre la paume et les doigts repliés */ml(1);const a=cl(Math.abs(o.bal||0)/.9)*Math.sign(o.bal||0)*.8+Math.sin(t*1.3)*.06;lanterne(c,lan[0]-2*Math.cos(a)-36*Math.sin(a),lan[1]-2*Math.sin(a)+36*Math.cos(a),1.05*(1+.14*(P.ch||0)),P.lant,{t,a,halo:1,fele:bl>1,ch:P.ch||0})}
  /* le bâton est dans la main proche, donc plus près de nous que l'épaule : il passe devant elle et devant la lanterne, sous l'avant-bras, les doigts par-dessus */if(dx<.5)ml(lan?2:0);epaule(G.a2,G.b2.E,.46,bl>1);if(dx>=.5)ml(1);if(!P.sans)bat();if(dx>=.5)ml(2);membre(c,'avant',.46,G.b2.E,G.h2);P.sans?AG.pend(c,G.b2.E,G.h2,.35):AG.tient(c,G.b2.E,G.h2,G.st-PI/2);
  c.restore();return G}
return{lin:FAB.lin,voute,envol,porte,draw,geo,ECART,REPOS,K,Q}})();
