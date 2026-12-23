/* ================= L'Argenté qui bouge =================
   Le personnage validé (AG, src-c5-persos/argente.js), pièce par pièce, sur un squelette : bassin, buste, deux bras et deux jambes à coude et genou pliés, bâton, lanterne, cape.
   Aucun redessin : mêmes pièces, mêmes tons. Les membres sont cuits sous huit orientations, pour que la lumière vienne toujours d'en haut à gauche.
   Pose P : x, y pieds ; rot buste penché (vers la gauche si positif) ; dy accroupi ; ec écart des pieds ; la, lr bras de la lanterne (angle, allonge) ; ba, br bras du bâton ; st angle du bâton ; g distance du talon à la main ;
   tx tête ; deux 0 à 1 (la main de la lanterne vient sur le bâton) ; kb raccourci du bras du bâton ; vent cape ; lant lumière 0 à 1 ; pose2 lanterne posée [x, y] ; bl blessures 0, 1, 2. */
const AV=(()=>{const {T,TAU,cl,lp,rn,lg,poly,B,lisse,ligne,brise,piece,etoffe,galon,lanterne}=K5,{cale,pose,seg}=DZ,PI=Math.PI,S1=[-20,-134],S2=[28,-134],HY=-88,K=1.12,L1=[36,48],L2=[34,37],LJ=[34,34.700];
let ET=null;const M={},Q={};
/* membres cuits : origine à l'articulation, axe x vers le bout */
const FAB={
  haut:(c,z,v)=>{piece(c,'M-10 0A10 10 0 1 0 10 0A10 10 0 1 0 -10 0Z',[-10,-10,20,20],v,{r:'drap',w:2.4});const s=seg([0,0],z,9,10.5,8);piece(c,s.d,s.bb,v,{r:'drap',w:2.6});piece(c,`M${z[0]-8.5} ${z[1]}A8.5 8.5 0 1 0 ${z[0]+8.5} ${z[1]}A8.5 8.5 0 1 0 ${z[0]-8.5} ${z[1]}Z`,[z[0]-9,z[1]-9,18,18],v,{r:'drap',w:2.2})},
  
  avant:(c,z,v)=>{let s=seg([0,0],z,7.8,8.5,5);piece(c,s.d,s.bb,v+.02,{r:'drap',w:2.2});const g=seg([z[0]*.36,z[1]*.36],[z[0]*.94,z[1]*.94],8,7,5.3);piece(c,g.d,g.bb,v+.02,{r:'cuir',w:2});for(const k of [.12,.88])galon(c,[g.at(k,7),g.at(k+.04,0),g.at(k,-7)],1.3,.44)},
  cuisse:(c,z,v)=>{const s=seg([0,0],z,11,11,9.5);piece(c,s.d,s.bb,v-.04,{r:'drap',w:2.6,far:v<.4?1:0})},
  tibia:(c,z,v)=>{const s=seg([z[0]*-.04,z[1]*-.04],z,10,9.6,8.6),o={r:'cuir',w:2.4,far:v<.4?1:0};piece(c,s.d,s.bb,v,o);const g=seg([z[0]*-.12,z[1]*-.12],[z[0]*.14,z[1]*.14],11,11.5,10.5);piece(c,g.d,g.bb,v+.12,{...o,w:1.6});galon(c,[s.at(.62,8),s.at(.68,0),s.at(.62,-8)],1.3,.42)}};
const LG={haut:36,avant:48,cuisse:37,tibia:38},N=8;
const cuit=(n,v,k)=>{const id=n+v+k;return M[id]||(M[id]=cale(130,130,65,65,c=>{const a=k*TAU/N;FAB[n](c,[Math.cos(a)*LG[n],Math.sin(a)*LG[n]],v)},2.2))};
function membre(c,n,v,A,Z){const a=Math.atan2(Z[1]-A[1],Z[0]-A[0]),l=Math.hypot(Z[0]-A[0],Z[1]-A[1])/LG[n],q=((a/TAU*N)%N+N)%N,k=Math.floor(q),f=q-k;c.save();c.translate(A[0],A[1]);c.rotate(a);c.scale(l,1);
  const put=(k,al)=>{c.save();c.globalAlpha*=al;c.rotate(-k*TAU/N);pose(c,cuit(n,v,k%N));c.restore()};put(k,1);if(f>.02)put(k+1,f);c.restore()}
/* le pan du mantelet qui couvre l'épaule et suit le bras : un cône de drap froncé à l'épaule, peint à chaque image pour que la lumière reste en haut à gauche. A épaule, Z coude */
function pan(c,A,Z,v){const L=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1,l=Math.max(22,Math.min(31,L*.84)),d=[(Z[0]-A[0])/L,(Z[1]-A[1])/L],n=[-d[1],d[0]],p=(a,b)=>[A[0]+d[0]*a+n[0]*b,A[1]+d[1]*a+n[1]*b],s=n[0]*-.5+n[1]*-.86;
  /* peint à part, puis fondu dans le mantelet du côté de l'épaule : aucune coquille, aucun bord de raccord */const k=2;if(!ET){ET=document.createElement('canvas');ET.width=ET.height=130*k}const x=ET.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,130*k,130*k);x.setTransform(k,0,0,k,(65-A[0])*k,(65-A[1])*k);
  etoffe(x,[[p(-10,9),p(-3,15),p(11,17.5),p(l-3,18)],[p(-16,3),p(-4,6),p(13,7),p(l+2,7)],[p(-16,-3),p(-4,-6),p(13,-7),p(l+2,-7)],[p(-10,-9),p(-3,-15),p(11,-17.5),p(l-3,-18)]],4,{r:'drap',seed:34,v:u=>v+(.5-u)*.34*s,pt:3.4*Math.abs(d[1]),f:.4,ar:1.2});x.globalCompositeOperation='destination-out';const g=x.createLinearGradient(...p(-13,0),...p(13,0));g.addColorStop(0,'#000');g.addColorStop(.35,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();for(const q of [p(-40,-60),p(14,-60),p(14,60),p(-40,60)])x.lineTo(...q);x.fill();c.drawImage(ET,A[0]-65,A[1]-65,130,130)}
/* bottes */
const botte=v=>M['b'+v]||(M['b'+v]=cale(50,24,30,14,c=>piece(c,'M-9 -9L8 -9L9 2L-23 2Q-21 -4 -9 -9Z',[-23,-9,32,11],v,{r:'cuir',w:1.6,far:v<.4?1:0}),2.2));
/* coude ou genou : a, z bouts, l longueurs, s côté du pli */
const pli=(a,z,l,s,et)=>{let dx=z[0]-a[0],dy=z[1]-a[1],d=Math.hypot(dx,dy)||1;if(et&&d>(l[0]+l[1])*.99)l=l.map(q=>q*d/(l[0]+l[1])/.99);const m=(l[0]+l[1])*.995;let Z=z;if(d>m){Z=[a[0]+dx/d*m,a[1]+dy/d*m];dx=Z[0]-a[0];dy=Z[1]-a[1];d=m}const k=Math.max(-l[0],Math.min(l[0],(l[0]*l[0]-l[1]*l[1]+d*d)/(2*d))),h=Math.sqrt(Math.max(0,l[0]*l[0]-k*k))*s;return{E:[a[0]+dx/d*k-dy/d*h,a[1]+dy/d*k+dx/d*h],Z}};
/* mantelet et cape blessés : l'épaule du côté du Veilleur arrachée, les fils qui pendent ; la cape perd un pan */
const dechire=(c,G)=>{c.save();c.globalCompositeOperation='destination-out';c.beginPath();G.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.fill();c.restore()};
function blesse(){const D=[[-9,-149],[-14,-141],[-8,-136],[-17,-129],[-11,-123],[-21,-117],[-15,-111],[-20,-104]],r=rn(5);
  Q.mant1=cale(130,90,60,170,c=>{c.drawImage(AG.Q.mant,...AG.Q.mant._b);dechire(c,[...D,[-50,-98],[-60,-150],[-20,-158]]);
    brise(c,D,T('drap',.04),1.500);brise(c,D.map(q=>[q[0]+1.1,q[1]-.5]),T('drap',.74),.9);for(let i=0;i<9;i++){const q=D[i%8],l=4+r()*8;brise(c,[[q[0],q[1]+2],[q[0]-2-r()*3,q[1]+2+l*.5],[q[0]-1-r()*4,q[1]+2+l]],T('drap',.4+.4*r()),1)}
    /* lambeau encore tenu, retourné sur la poitrine */poly(c,[[-10,-138],[6,-131],[3,-118],[-3,-124],[-6,-112],[-12,-122]],T('drap',.2));poly(c,[[-10,-138],[5,-131.5],[1,-121],[-4,-127],[-7,-116],[-11.500,-125]],T('lin',.52));brise(c,[[-10,-138],[5,-131.5]],T('lin',.9),1.2)},2.6);
  /* dessous : chemise de lin, l'épaule et le flanc fendus */
  Q.tronc1=cale(160,190,80,180,c=>{c.drawImage(Q.tronc,...Q.tronc._b);const P='M-24 -140Q-31 -128 -30 -112L-26 -100L-16 -104L-12 -120L-13 -138Z';piece(c,P,[-32,-142,20,42],.5,{r:'lin',w:2.4});for(const L of [[[-27,-134],[-22,-124],[-24,-112]],[[-18,-137],[-17,-126],[-19,-114]]])ligne(c,L,T('lin',.14,.6),1.3);
    for(const [L,w] of [[[[-28,-119],[-22,-115],[-15,-114]],1.7],[[[-27,-111],[-21,-107],[-15,-107]],1.4]]){brise(c,L,T('lin',.0),w);brise(c,L.map(q=>[q[0]-.3,q[1]+1.7]),T('lin',.95,.8),.9)}},2.2);
  Q.cape1=cale(240,190,100,180,c=>{c.drawImage(AG.Q.cape,...AG.Q.cape._b);dechire(c,[[-20,0],[-20,-44],[-6,-50],[0,-38],[5,-52],[10,-35],[16,-43],[21,-27],[28,-36],[33,0]]);dechire(c,[[56,0],[60,-30],[64,-26],[68,-48],[72,-39],[76,-62],[80,-44],[84,-50],[87,-31],[92,-36],[96,0]]);for(const [x,y] of [[62,-31],[69,-46],[76,-62],[83,-49],[90,-35]])for(let i=0;i<3;i++)brise(c,[[x+i*1.500,y],[x+i*2-1,y+5+i*2],[x+i*2.4,y+9+i*2]],T('drap',.5),.8)},2.2);
  /* deuxième blessure : tabard roussi et fendu */Q.baton1=cale(60,200,30,190,c=>{c.drawImage(AG.Q.baton,...AG.Q.baton._b);dechire(c,[[-30,-190],[30,-190],[30,-112],[2.4,-112],[1.4,-124],[.3,-115],[-.8,-131],[-1.7,-118],[-2.6,-126],[-30,-126]]);for(const [x,y,z] of [[-2.2,-124,-108],[-.8,-130,-104],[1.4,-123,-106]]){brise(c,[[x,y],[x+.5,z]],T('cuir',.95),.9);brise(c,[[x+.9,y+2],[x+1.2,z]],T('cuir',.05),.7)}},2.6);Q.tronc2=cale(160,190,80,180,c=>{c.drawImage(Q.tronc1,...Q.tronc1._b);dechire(c,[[2,-30],[-2,-52],[2,-60],[0,-74],[7,-62],[6,-48],[13,-30]]);const L=[[-20,-118],[-10,-108],[-12,-98],[2,-92]];brise(c,L,T('lin',0),2.8);brise(c,L.map(q=>[q[0]-.4,q[1]+1.900]),T('lin',.95,.8),1)},2.2)}
function init(){Q.tronc=AG.corps(1);blesse()}
/* points du corps dans le monde ; tout dérive de la pose */
const REPOS={x:505,y:456,rot:0,dy:0,ec:0,la:3.946,lr:72,ba:1.107,br:56,st:.05,g:84,tx:0,deux:0,kb:.86,vent:0,lant:1,bl:0,lev:0};
function geo(P){const co=Math.cos(-P.rot),si=Math.sin(-P.rot),U=p=>[(p[0])*co-(p[1]-HY)*si,(p[0])*si+(p[1]-HY)*co+HY+P.dy],W=p=>[P.x+p[0]*K,P.y+p[1]*K];
  /* bâton planté (sol 1) : le talon reste sur la dalle, la main glisse */const a1=U(S1),a2=U(S2),h2=[a2[0]+Math.cos(P.ba)*P.br,a2[1]+Math.sin(P.ba)*P.br],b2=pli(a2,h2,L2.map(q=>q*P.kb),P.sb==null?-1:P.sb),u=[Math.sin(P.st),-Math.cos(P.st)],g=P.sol>0?lp(P.g,Math.max(40,Math.min(150,(-b2.Z[1]-1)/Math.max(.5,Math.cos(P.st)))),P.sol):P.g,at=k=>[b2.Z[0]+u[0]*k,b2.Z[1]+u[1]*k];
  let h1=[a1[0]+Math.cos(P.la)*P.lr,a1[1]+Math.sin(P.la)*P.lr];if(P.deux>0){const q=at(P.d2==null?30:P.d2);h1=[lp(h1[0],q[0],P.deux),lp(h1[1],q[1],P.deux)]}const b1=pli(a1,h1,L1,P.sa==null?-1:P.sa);
  return{U,W,a1,a2,b1,b2,u,at,h1:b1.Z,h2:b2.Z,g,crosse:W(at((P.casse?128:186)-g-6)),talon:W(at(-g)),main2:W(b2.Z),flanc:W(U([-24,-112])),poitrine:W(U([-4,-120])),lant:W([b1.Z[0]-2,b1.Z[1]+36]),tete:W(U([-6,-162]))}}
/* écart des pieds voulu par une pose, en local ; le pied lointain est un peu plus haut que le proche */const ECART=P=>[-15-P.ec+(P.p1||0),16+P.ec*.8+(P.p2||0)],SOL=[-2.500,1.500];
/* la cape cuite, recopiée par bandes penchées : le bas d'une bande est le haut de la suivante, aucun escalier */
function cape(c,P,t,G){const L=P.bl?Q.cape1:AG.Q.cape,[x,y,w,h]=L._b,n=26,k=L.width/w,top=G.U([6,-146]),dx0=top[0]-6,dy0=top[1]+146,W=P.vent||0,lv=P.lev||0,
  D=u=>{const v=cl((u-.18)/.82);return[Math.sin(t*1.25-u*2.3)*5*u*u+Math.sin(t*2.1-u*3.4)*1.5*u*u+W*v*v*(1+.1*Math.sin(t*9-u*6)*Math.min(1,Math.abs(W)/30))+dx0*(1-v)*(1-v*.3),lp(dy0,0,v)-Math.abs(W)*.34*v*v*v-lv*v*v]};
  let a=D(0);for(let i=0;i<n;i++){const b=D((i+1)/n),H=h/n,Y=y+i*H,sy=(H+b[1]-a[1])/H;c.save();c.transform(1,0,(b[0]-a[0])/H/Math.max(.05,sy),1,0,0);const Y0=Y+a[1];c.translate(a[0]-(b[0]-a[0])/H/Math.max(.05,sy)*Y0,0);if(sy>.02)c.drawImage(L,0,i*L.height/n,L.width,Math.min(L.height/n+1.5,L.height-i*L.height/n),x,Y0,w,(H+1.5/k)*sy);c.restore();a=b}}
/* le buste en deux parts : le haut suit le bassin ; la jupe s'écrase quand il se baisse */
function tronc(c,P,L){const [x,y,w,h]=L._b,k=L.width/w,cut=(HY-y),q=lp(Math.max(.35,1-P.dy/62),.92,P.ju||0);/* ju 1 : couché, la jupe n'est plus tassée */c.drawImage(L,0,0,L.width,cut*k,x,y,w,cut+.4);c.drawImage(L,0,cut*k,L.width,(h-cut)*k,x,HY,w,(h-cut)*q)}
/* v vitesse du corps, vl vitesse de la main à la lanterne (balancement) */
function draw(c,P,t,o){o=o||{};const G=geo(P),v=o.v||0,b=Math.sin(t*1.7)*.9*(1-Math.min(1,Math.abs(v)/50)),bl=P.bl|0;c.save();c.translate(P.x,P.y);
  /* appui : une ombre large et légère, puis une ombre franche sous chaque semelle */
  const E0=ECART(P),pd=[0,1].map(i=>{const f=P.pieds&&P.pieds[i];return f?{x:(f.x-P.x)/K,h:f.h,r:f.r}:{x:E0[i],h:0,r:0}}),air=P.saut||0,al=o.sansOmbre?0:1-.6*cl(air/60);
  c.fillStyle='rgba(6,5,8,'+.3*al+')';c.beginPath();c.ellipse((pd[0].x+pd[1].x)/2*K+6,1,(56+Math.abs(pd[1].x-pd[0].x)*.4)*(1-.25*cl(air/80)),6,0,0,TAU);c.fill();
  pd.forEach((q,i)=>{const k=o.sansOmbre?0:cl(1-(q.h+air)/34);c.fillStyle='rgba(4,4,7,'+.62*k+')';c.beginPath();c.ellipse((q.x-7)*K,(SOL[i]+2.4)*K,(20-5*(1-k))*K,3.1,0,0,TAU);c.fill()});c.translate(0,-air);c.scale(K,K);
  cape(c,P,t,G);
  /* jambes : hanches au bassin, genoux vers le Veilleur, semelles posées */
  [[G.U([-13,-72]),.34,P.l1,P.g1],[G.U([15,-72]),.5,P.l2,P.g2]].forEach(([h,vv,l,ge],i)=>{const q=pli(h,[pd[i].x,SOL[i]-pd[i].h-(l||0)],LJ,1,1);membre(c,'cuisse',vv,h,q.E);c.save();c.translate(q.Z[0],q.Z[1]);c.rotate((ge||0)+pd[i].r);pose(c,botte(vv));c.restore();membre(c,'tibia',vv,q.E,[q.Z[0],q.Z[1]-3])});
  const haut=f=>{c.save();c.translate(0,HY+P.dy);c.rotate(-P.rot);c.translate(0,-HY+b*.6);f();c.restore()};
  haut(()=>tronc(c,P,bl>1?Q.tronc2:bl?Q.tronc1:Q.tronc));
  const lan=P.pose2?null:G.h1,bat=()=>{c.save();c.translate(G.h2[0],G.h2[1]);c.rotate(P.st);c.translate(0,G.g);pose(c,P.casse?Q.baton1:AG.Q.baton);c.restore()};
  /* une épaule : le bras passe devant le buste et un pan du mantelet le suit : l'épaule reste couverte et attachée dans toutes les poses */
  const epaule=(S,E,v,nu)=>{membre(c,'haut',v,S,E);if(!nu)pan(c,S,E,.5)};
  const dx=P.deux,/* à deux mains, bras levés : le bras lointain passe derrière la tête */haut1=dx>.02&&G.h1[1]<G.U([0,-146])[1]&&G.h1[0]>G.a1[0]-6;
  const loin=()=>{membre(c,'avant',.44,G.b1.E,G.h1)},ml=()=>AG.main(c,G.h1[0],G.h1[1]+1,dx>.5?P.st+PI/2:-.2,.66);
  membre(c,'haut',.44,G.a1,G.b1.E);if(haut1)loin();
  haut(()=>pose(c,bl?Q.mant1:AG.Q.mant));
  if(!haut1&&dx>.15)epaule(G.a1,G.b1.E,.44,bl>0);
  haut(()=>{c.save();c.translate(-3,-143);c.rotate(-.03+.03*Math.sin(t*.7)+P.rot*.55+P.tx);pose(c,AG.Q.tete);AG.paupiere(c,t);if(P.clos){c.fillStyle=T('peau',.42);c.beginPath();c.ellipse(-7.5,-23.9,3,2,-.06,0,TAU);c.fill()}c.restore()});
  if(!P.sans)bat();
  if(!haut1)loin();
  if(lan&&dx<.5){/* elle pend de la main et tourne autour d'elle */const a=cl(Math.abs(o.bal||0)/.9)*Math.sign(o.bal||0)*.8+Math.sin(t*1.3)*.06;lanterne(c,lan[0]-2*Math.cos(a)-36*Math.sin(a),lan[1]-2*Math.sin(a)+36*Math.cos(a),1.05,P.lant,{t,a,halo:1,fele:bl>1})}
  ml();epaule(G.a2,G.b2.E,.46,0);membre(c,'avant',.46,G.b2.E,G.h2);AG.main(c,G.h2[0],G.h2[1],P.st+PI/2,.52);
  c.restore();return G}
return{init,draw,geo,ECART,REPOS,K,Q}})();
