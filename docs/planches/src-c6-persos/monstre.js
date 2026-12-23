/* Vharos, derniers stades, peints sur les silhouettes choisies par Kevin (src-c6-poses/poses.js) : mêmes points, mêmes épaisseurs.
   4 en selle, de profil ; 5 à terre, debout devant le dragon ; 6 le Colosse : le corps du Roi, deux fois plus large, sur deux jambes. */
const MO=(()=>{const {fis,accroc,T,piece,cale,pose,bz,etoffe,galon,fen,lueur,tent,oeil,cligne,tic,eclat,chaine,main,poing,coude,TAU,cl,ez,lp,rn,poly,ligne,brise}=K6,{corne,aile}=NO;const Q={};
/* peau du Colosse : la chair de l'Umbryn, moins violette que les ailes pour s'en détacher */
K6.R.chair=['#05040b','#120e20','#241d3a','#40365c','#6c5f8c','#aa9fc4','#f2ecfa'];
const lis=(A,i,u)=>{const g=k=>A[Math.max(0,Math.min(A.length-1,k))],a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);return .5*(2*b+(d-a)*u+(2*a-5*b+4*d-e)*u*u+(3*b-a-3*d+e)*u*u*u)};
/* contour lisse d'un membre passant par P, demi-largeurs W */
const cont=(P,W,n)=>{const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),S=[],A=[],B=[];for(let i=0;i<P.length-1;i++)for(let k=i?1:0;k<=(n||8);k++){const u=k/(n||8);S.push([lis(X,i,u),lis(Y,i,u),Math.max(.4,lis(W,i,u))])}S.forEach((s,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/l*s[2],y=(b[0]-a[0])/l*s[2];A.push([s[0]+x,s[1]+y]);B.push([s[0]-x,s[1]-y])});/* bouts ronds */const cap=(p,q,r)=>{if(r<4)return[];const a=Math.atan2(p[1]-q[1],p[0]-q[0]),L=[];for(let i=1;i<6;i++)L.push([p[0]+Math.cos(a-1.571+i*.524)*r,p[1]+Math.sin(a-1.571+i*.524)*r]);return L};const n0=S.length-1,E=cap(S[n0],S[n0-1],S[n0][2]).reverse(),D=cap(S[0],S[1],S[0][2]).reverse();return A.concat(E,B.reverse(),D)};
const tr=L=>'M'+L.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
/* faisceau de muscle : fuseau clair d'un côté, creux de l'autre */
const fus=(c,A,Z,w,v)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1;let n=[(Z[1]-A[1])/l,-(Z[0]-A[0])/l];if(n[0]*-.6+n[1]*-.8<0)n=[-n[0],-n[1]];const at=(u,k)=>[lp(A[0],Z[0],u)+n[0]*w*k,lp(A[1],Z[1],u)+n[1]*w*k],f=(a,b,col)=>{const p=at(.42,a),q=at(.42,b);c.fillStyle=col;c.beginPath();c.moveTo(...A);c.quadraticCurveTo(...p,...Z);c.quadraticCurveTo(...q,...A);c.fill()};
  f(1.900,-2.300,T('chair',v-.17,.55));f(1.900,-1.100,T('chair',v,.95));f(1.800,-.1,T('chair',v+.12,.8));f(1.750,1,T('chair',v+.34,.75))};
const os=(c,L,A,Z,l)=>pose(c,L,A[0],A[1],Math.atan2(Z[1]-A[1],Z[0]-A[0]),Math.hypot(Z[0]-A[0],Z[1]-A[1])/l,1);
/* ================= armure de cavalier ================= */
const cuV=far=>cale(110,60,22,30,c=>{const v=far?.34:.5;piece(c,'M-12 -17Q22 -22 64 -13L64 12Q24 19 -12 17Z',v,{w:4,n:5,far,t:.6});for(const x of [16,36,52])fen(c,[[x,-19],[x+5,0],[x,18]],1.800);ligne(c,[[0,-10],[30,-12],[58,-8]],T('acier',.95,.7),1.400)},2.2);
const jaV=far=>cale(120,70,28,36,c=>{const v=far?.36:.54;piece(c,'M-6 -13Q18 -18 64 -8L64 8Q30 18 -6 13Z',v,{w:3.5,n:5,far,t:.6});fen(c,[[16,-13],[34,-2],[60,0]],1.700);galon(c,[[58,-9],[61,0],[58,9]],1.900,.46);piece(c,'M-16 0Q-15 -16 0 -17Q16 -15 17 0Q15 15 1 16Q-15 15 -16 0Z',v+.08,{w:3.2,far});c.fillStyle=T('laiton',.55);c.beginPath();c.arc(0,0,3,0,TAU);c.fill()},2.2);
const piV=far=>cale(90,44,62,20,c=>{const v=far?.34:.52;piece(c,'M-10 -10L12 -11Q18 2 15 12L-16 12Q-36 12 -50 9Q-32 0 -10 -10Z',v,{w:3,n:5,far,t:.5});for(const x of [-32,-21,-10])fen(c,[[x,x*.25+4],[x+5,5],[x+2,12]],1.500);galon(c,[[-11,-9],[2,-6],[13,-10]],1.700,.46)},2.2);
function jambe(c,H,K,A,pa,far){const q=far?2:'';VH.os(c,Q['cu'+q],H,K);pose(c,Q['pi'+q],A[0],A[1],pa);VH.os(c,Q['ja'+q],K,A)}
/* cape : une seule étoffe sombre, doublée d'un bord clair */
const cape=(L,b,s)=>cale(...b,c=>etoffe(c,L,7,{r:'etole',seed:s,v:u=>.36-.16*u,pt:16,f:.55,ar:1.4}),2.2);
/* cuirasse de profil : le dos et le flanc en lames, la poitrine fendue devant */
const profil=()=>cale(110,130,56,112,c=>{piece(c,tr(cont([[4,4],[8,-40],[0,-86]],[20,22,27])),.46,{w:6,n:6,t:.7});for(let i=0;i<4;i++){const y=-66+i*17;fen(c,[[31-i*1.500,y-6],[10,y+5],[-13,y]],2.400);ligne(c,[[29-i*1.500,y-1],[10,y+10],[-11,y+5]],T('acier',.8,.6),1.200)}
  for(let i=0;i<3;i++){c.fillStyle=T('laiton',.6);c.beginPath();c.arc(-4+i*.5,-60+i*17,2,0,TAU);c.fill()}
  const G=[[-21,-88],[-13,-78],[-19,-68],[-11,-58],[-17,-48],[-9,-38],[-13,-26],[-20,-34],[-30,-60],[-29,-80]];poly(c,G,T('ombre',.02));poly(c,G.map(q=>[lp(q[0],-19,.3),lp(q[1],-60,.12)]),T('lum',.34));brise(c,G.slice(0,7),T('acier',.96,.9),1.600);
  galon(c,[[-18,0],[4,8],[25,0]],4,.42)},2.4);
const selle=()=>cale(130,70,60,40,c=>{piece(c,'M32 10Q34 -14 50 -30Q58 -10 52 20Z',.34,{w:3});piece(c,'M-46 -20Q-34 -14 -28 4L-40 18Q-52 0 -46 -20Z',.46,{w:3});piece(c,'M-44 4Q0 18 54 4L50 22Q4 34 -40 20Z',.4,{w:3});galon(c,[[-42,20],[4,32],[50,21]],2,.5)},2.2);
/* ---------- 4 : en selle ---------- hanche à (x,y). B : prise de la chaîne au collier (repère de l'appelant) */
function lie(c,x,y,t,s,B){const q=VH.Q,b=Math.sin(t*1.250)*1.600,tire=tic(t,7,2.200,1.200),d=.02*Math.sin(t*1.250)-.05*tire;c.save();c.translate(x,y);c.scale(s,s);
  pose(c,Q.capeS,14,-86+b,.05*Math.sin(t*1.400)+.03*Math.sin(t*2.300));
  const rot=(p)=>[p[0]*Math.cos(d)-p[1]*Math.sin(d),p[0]*Math.sin(d)+p[1]*Math.cos(d)+b],h=[-48+14*tire,-38-7*tire+b],h2=[-66+14*tire,-46-7*tire+b];
  {const S=rot([-10,-78]),E=coude(S,h2,40,42,-1);VH.os(c,q.osA2,S,E);VH.os(c,q.osB2,E,h2);poing(c,h2[0],h2[1],Math.atan2(h2[1]-E[1],h2[0]-E[0]),1,{v:.44,m:'acier',k:1.100,G:8})}
  pose(c,Q.selle);c.save();c.translate(0,b*.5);c.rotate(d);lueur(c,-24,-58,40,.55);pose(c,Q.profil,0,b*.5);c.restore();
  jambe(c,[8,0],[-54,24],[-40+Math.sin(t*1.250-.6)*1.500,92],-.05);
  {const n=rot([-14,-98]);c.save();c.translate(...n);c.rotate(d+.03*Math.sin(t*.8));VH.visage(c,t,{st:2,mu:1,lum:1,cour:1,lb:.62,clos:0});c.restore()}
  const S=rot([10,-80]),E=coude(S,h,50,56,-1),a=Math.atan2(h[1]-E[1],h[0]-E[0]),D=[(B[0]-x)/s,(B[1]-y)/s],G=[h[0]-6,h[1]+2],my=14*(1-tire);
  chaine(c,[G,[lp(G[0],D[0],.35),lp(G[1],D[1],.35)+my],[lp(G[0],D[0],.7),lp(G[1],D[1],.7)+my],D],7,Math.max(5,Math.round(Math.hypot(D[0]-G[0],D[1]-G[1])/11)),.5);
  VH.os(c,q.osA,S,E);poing(c,h[0],h[1],a,1,{v:.54,m:'acier',k:1.200,G:9});VH.os(c,q.osB,E,h);{const p=rot([9,-88]);pose(c,q.ep,p[0],p[1],.12,.8)}c.restore()}
/* ================= à terre ================= */
function buste(c,t,b,o){const q=VH.Q;c.save();c.translate(0,150);pose(c,q.colH,0,b);pose(c,q.ep2,-52,-236+b,-.22);c.fillStyle=T('ombre',.03);c.beginPath();c.ellipse(0,-198+b,38,56,0,0,TAU);c.fill();c.fillStyle=T('lum',.14);c.beginPath();c.ellipse(0,-198+b,26,48,0,0,TAU);c.fill();lueur(c,0,-200+b,60,.7);
  for(let i=0;i<3;i++)tent(c,-10+i*10,-148+b,-1.570+.1*(i-1),94,8,{t,amp:.24,ph:i*1.700,curl:.25*(i%2?1:-1),v:.4,suc:i%2?1:-1,min:3,eff:.35});oeil(c,-1,-206+b,1.350,cligne(t,6.1,.5),-.8,.2*Math.sin(t),.1);
  pose(c,q.cg,-13,b+2,-.07);pose(c,q.cd,13,b+2,.07);piece(c,`M-38 ${-162+b}Q0 ${-152+b} 40 ${-162+b}L38 -146Q0 -136 -36 -146Z`,.42,{w:2.4});galon(c,[[-36,-147],[0,-138],[38,-147]],1.700,.5);pose(c,q.gorg,0,b);if(!o.sansL)VH.eteinte(c,-31,-146,t,.86);
  if(o.bl){fis(c,[[-58,-226],[-46,-214],[-50,-200],[-38,-188]],2.200);fis(c,[[50,-206],[40,-196],[44,-182],[32,-172]],2)}
  c.save();c.translate(-14,-243+b*1.200);c.rotate((o.ra||0)+.03*Math.sin(t*.8));c.scale(1.180,1.180);VH.visage(c,t,{st:2,mu:1,lum:1,cour:1,lb:.8,clos:0,bl:o.bl});c.restore();c.restore()}
const tunique=()=>cale(120,100,60,14,c=>{etoffe(c,[[[-36,-6],[-42,16],[-40,34],[-46,56]],[[-10,-8],[-12,16],[-10,34],[-14,62]],[[14,-8],[16,16],[14,34],[18,60]],[[36,-6],[44,16],[42,34],[48,54]]],9,{r:'bure',seed:19,v:u=>.48-.22*u,pt:12,f:.8,ar:1.6});
  for(const g of [1,-1])for(let i=1;i>=0;i--){const y=-4+i*13,x=g*20;piece(c,`M${x-19} ${y}Q${x} ${y-6} ${x+19} ${y}L${x+17+g*4} ${y+17}L${x+g*3} ${y+27}L${x-17+g*4} ${y+17}Z`,(g<0?.5:.38)-.04*i,{w:2.4,n:4,t:.5})}},2.2);
/* debout, deux pieds au sol à (x,y) ; un bras barre la route, l'autre tient la chaîne de la bête. G : collier (repère de l'appelant)
   o : h2, a2, f2 main lointaine ; h main proche ; pli ; ra tête ; pe buste ; sansC */
function debout(c,x,y,t,s,G,o){o=o||{};const q=VH.Q,b=Math.sin(t*1.700)*2,pe=(o.pe||0)-.03+.012*Math.sin(t*.9),hy=-122+b*.4;c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='rgba(5,3,10,.55)';c.beginPath();c.ellipse(-6,3,84,8,0,0,TAU);c.fill();pose(c,Q.capeD,26,-216+b,.03*Math.sin(t*1.200));
  const R=p=>{const X=p[0],Y=p[1]+122;return[X*Math.cos(pe)-Y*Math.sin(pe),X*Math.sin(pe)+Y*Math.cos(pe)+hy]};
  jambe(c,[-18,-112+b*.4],[-34,-62],[-28,-13],0,1);jambe(c,[18,-112+b*.4],[26,-62],[34,-12],0);pose(c,Q.tuni,0,-118+b*.4,.015*Math.sin(t*1.300));
  {const S=R([-52,-206+b]),H=o.h2||[-150+Math.sin(t*.9)*4,-204+Math.sin(t*1.300)*5],E=coude(S,H,52,54,-1);VH.os(c,q.osA2,S,E);main(c,H[0],H[1],Math.atan2(H[1]-E[1],H[0]-E[0])+(o.a2==null?.05:o.a2),1,{v:.5,m:'acier',k:1.400,L:1.450,G:13,f:o.f2!=null?o.f2:.32+.12*Math.sin(t*1.700),e:.85,t});VH.os(c,q.osB2,E,H)}
  c.save();c.translate(0,hy);c.rotate(pe);buste(c,t,b,{ra:(o.ra||0)-.02-.1*tic(t,6,2,.9),bl:o.bl==null?1:o.bl});c.restore();
  const S=R([54,-206+b]),H=o.h||[76+Math.sin(t*.8)*2,-106+Math.sin(t*1.100)*2],E=coude(S,H,56,58,o.pli||-1),a=Math.atan2(H[1]-E[1],H[0]-E[0]);
  if(G&&!o.sansC){const g=[(G[0]-x)/s,(G[1]-y)/s],A=[H[0]+Math.cos(a)*13,H[1]+Math.sin(a)*13];chaine(c,[A,[lp(A[0],g[0],.25),lp(A[1],-6,.85)],[lp(A[0],g[0],.7),-8+2*Math.sin(t*1.100)],g],7.500,Math.max(5,Math.round((Math.hypot(g[0]-A[0],g[1]-A[1])+30)/12)),.5)}
  VH.os(c,q.osA,S,E);if(o.h)main(c,H[0],H[1],a,1,{v:.54,m:'acier',k:1.400,L:1.450,G:13,f:.4,e:.9,t});else poing(c,H[0],H[1],a,1,{v:.54,m:'acier',k:1.350,G:11});VH.os(c,q.osB,E,H);{const p=R([58,-214+b]);pose(c,q.ep,p[0],p[1],.16)}c.restore()}
/* ================= 6 : le Colosse ================= repère : sol à 0, bassin y -150, épaules y -288 */
const TOR=[[[8,-140],[2,-196],[-2,-258]],[42,50,80]];
const torse=()=>cale(260,240,130,350,c=>{/* trapèzes : la tête sort de la masse, pas d'un cou */piece(c,'M-92 -262Q-70 -304 -34 -318Q4 -330 44 -318Q82 -300 96 -262Q0 -236 -92 -262Z',.36,{r:'chair',t:0,w:7,n:6,sur(){fus(c,[-26,-314],[-78,-270],9,.5);fus(c,[40,-312],[84,-268],9,.34)}});
  piece(c,tr(cont(...TOR,12)),.36,{r:'chair',t:0,w:9,n:6,sur(){/* dorsaux, côtes, ventre */fus(c,[-74,-262],[-44,-190],13,.46);fus(c,[70,-262],[48,-190],13,.28);for(let i=0;i<3;i++){fus(c,[-50+i*3,-214+i*13],[-30+i*2,-200+i*13],4,.44);fus(c,[50-i*2,-212+i*13],[32-i,-199+i*13],4,.26)}
    for(let i=0;i<3;i++){const y=-184+i*15;fus(c,[-20,y+9],[-16,y-4],8,.48-.04*i);fus(c,[22,y+9],[18,y-4],8,.32-.03*i)}ligne(c,[[1,-196],[3,-168],[5,-136]],T('chair',.04,.9),2.600)}})},2.2);
/* membres cuits, longueurs réelles */
const bras=far=>cale(150,80,30,40,c=>{const v=far?.26:.36;piece(c,tr(cont([[-6,0],[40,0],[94,0]],[27,31,22])),v,{r:'chair',t:0,w:7,n:6,far,sur(){fus(c,[2,-10],[78,-9],12,v+.12);fus(c,[14,12],[84,10],9,v-.04);fus(c,[-4,-20],[36,-16],8,v+.16)}})},2.2);
const avb=far=>cale(170,130,34,74,c=>{const v=far?.26:.36;/* lames d'obsidienne le long de l'os */for(const [x,l,a] of [[8,46,-1.050],[30,40,-.95],[52,30,-.85]])corne(c,x,-16,a,l,9,-.2,v-.02);
  piece(c,tr(cont([[-4,0],[30,2],[92,0]],[23,26,12])),v,{r:'chair',t:0,w:6,n:6,far,sur(){fus(c,[-2,-9],[74,-5],10,v+.12);fus(c,[4,12],[70,7],8,v-.02)}});for(const x of [70,80])galon(c,[[x,-15+(x-70)*.1],[x+3,0],[x,14-(x-70)*.1]],4,.34,'fer')},2.2);
const cuisse=far=>cale(140,96,40,48,c=>{const v=far?.24:.34;piece(c,tr(cont([[-6,0],[24,2],[62,0]],[33,36,24])),v,{r:'chair',t:0,w:8,n:6,far,sur(){fus(c,[-4,-14],[54,-9],13,v+.12);fus(c,[2,8],[56,8],11,v+.02);fus(c,[0,26],[44,18],6,v-.06)}})},2.2);
const tibia=far=>cale(110,70,28,35,c=>{const v=far?.24:.34;piece(c,tr(cont([[-4,0],[20,0],[60,0]],[23,24,12])),v,{r:'chair',t:0,w:6,n:6,far,sur(){fus(c,[-4,-8],[50,-4],9,v+.12);fus(c,[0,10],[44,6],8,v-.02)}});/* genouillère de fer, reste du Roi */piece(c,'M-20 -4Q-16 -24 4 -24Q22 -18 20 2Q16 20 -2 22Q-20 16 -20 -4Z',v+.12,{w:4,n:5,far});corne(c,2,-20,-1.350,26,8,.2,v+.06)},2.2);
const meta=far=>cale(80,50,22,25,c=>{const v=far?.24:.34;piece(c,tr(cont([[-4,0],[18,0],[38,0]],[13,12,14])),v,{r:'chair',t:0,w:4,n:5,far,sur(){fus(c,[-2,-4],[32,-4],5,v+.12)}});galon(c,[[6,-12],[9,0],[6,12]],5,.34,'fer')},2.2);
const pied=far=>cale(140,60,92,40,c=>{const v=far?.26:.36;for(const [x,l,k] of [[18,34,.02],[6,46,.04],[-8,54,.07]]){piece(c,tr(cont([[x+6,-12],[x-l*.4,-13],[x-l*.86,-5]],[11,8,5])),v+k,{r:'chair',t:0,w:3,n:5,far});corne(c,x-l*.78,-7,2.960,26,6,-.3,v+.2)}piece(c,'M-16 -22Q8 -32 26 -20Q32 -6 26 0L-10 0Q-22 -8 -16 -22Z',v+.04,{r:'chair',t:0,w:4,n:5,far})},2.2);
/* cornes courbes, annelées */
const corneC=(P,W,v)=>c=>{piece(c,tr(cont(P,W,12)),v,{r:'obs',w:5,n:5,t:.3,ar:1,e:1.8});for(let i=1;i<9;i++){const u=i/10,k=u*(P.length-1),j=Math.min(P.length-2,k|0),X=lis(P.map(p=>p[0]),j,k-j),Y=lis(P.map(p=>p[1]),j,k-j),w=lis(W,j,k-j),a=[lis(P.map(p=>p[0]),j,Math.min(1,k-j+.05))-X,lis(P.map(p=>p[1]),j,Math.min(1,k-j+.05))-Y],l=Math.hypot(...a)||1,n=[-a[1]/l*w,a[0]/l*w];ligne(c,[[X+n[0],Y+n[1]],[X-a[0]/l*w*.35,Y-a[1]/l*w*.35],[X-n[0],Y-n[1]]],T('obs',.03,.8),1.700)}};
const cornes=()=>cale(130,130,40,130,c=>{corneC([[20,-44],[56,-66],[51,-114]],[10,7.5,.6],.34)(c);corneC([[2,-58],[-17,-88],[3,-122]],[10,7.5,.6],.42)(c)},3);
const epo=far=>cale(170,170,80,120,c=>{const v=far?.28:.38;for(const q of far?[[-10,-24,-2.050,76,15,.16],[-34,-10,-2.700,54,13,.2]]:[[6,-28,-1.100,86,16,.18],[34,-14,-.5,62,14,-.2]])corne(c,...q,v);c.save();c.scale(1.360,1.360);pose(c,far?VH.Q.ep2:VH.Q.ep);fis(c,[[-30,-14],[-16,-8],[-20,4],[-6,12],[-10,26]],1.800,far?.5:1);if(!far)fis(c,[[-16,-8],[-4,-16],[2,-28]],1.400);c.restore();if(!far)corne(c,-26,-40,-1.900,40,11,.1,v)},2.2);
/* ai ouverture des ailes 0..1, cri 0..1 forcé */
function monstre(c,x,y,t,o){o=o||{};const ai=o.ai==null?1:Math.max(.14,o.ai),s=(o.s||1)*.9,q=VH.Q,b=Math.sin(t*1.150)*3.600,bt=Math.sin(t*1.250),R=.5+.5*Math.sin(t*1.150),cri=o.cri==null?tic(t,8,3.500,2.200):o.cri,hy=b*.45;c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='rgba(5,3,10,.6)';c.beginPath();c.ellipse(6,3,132,11,0,0,TAU);c.fill();if(!o.nu)lueur(c,0,-230,300,.2);
  aile(c,[-20,-286+b],{t,a:-.3-.12*cri+.08*bt,mir:-1,k:.78*ai,far:1,dech:o.bl?1.700:.7,vn:1,B:[-40,-190]});aile(c,[40,-286+b],{t:t+.3,a:-.28-.12*cri+.08*Math.sin(t*1.250-.25),k:.82*ai,dech:o.bl?1.800:.8,vn:1,B:[60,-180]});
  /* jambe : hanche, genou, jarret, pied */const jb=(H,K,J,P,f)=>{pose(c,Q['pd'+f],P[0],0);os(c,Q['mt'+f],J,[P[0],P[1]],38);os(c,Q['tb'+f],K,J,60);os(c,Q['cs'+f],H,K,62)};
  jb([-22,-148+hy],[-62,-98+hy*.5],[-38,-40],[-50,-10],1);jb([38,-148+hy],[42,-92+hy*.5],[77,-42],[64,-10],0);
  /* bras lointain, tendu vers le Veilleur, main ouverte */{const S=[-84,-268+b],H=[-190-10*cri+Math.sin(t*.8)*5,-138-34*cri+Math.sin(t*1.150-.5)*6],E=coude(S,H,92,90,-1),a=Math.atan2(H[1]-E[1],H[0]-E[0]);os(c,Q.br1,S,E,92);main(c,H[0],H[1],a,1,{v:.34,m:'chair',g:'obs',k:2.100,L:1.350,G:15,ep:1.050,f:.42+.14*Math.sin(t*1.100)-.25*cri,e:.85,t});os(c,Q.av1,E,H,90)}
  pose(c,Q.torse,0,b);
  /* reste de l'étole, ceinture de fer */pose(c,Q.lamb,6,-146+hy,.04*Math.sin(t*.9),.8);piece(c,`M-40 ${-162+hy}Q6 ${-146+hy} 54 ${-162+hy}L50 ${-140+hy}Q8 ${-124+hy} -36 ${-140+hy}Z`,.34,{w:3});galon(c,[[-36,-141+hy],[8,-126+hy],[50,-141+hy]],2,.5);VH.eteinte(c,-29,-143+hy,t,.98);
  /* poitrine : l'armure ouverte du Roi, éclatée, et l'œil dedans */{const Y=b,P=[[-40,-306],[40,-306],[32,-250],[20,-206],[6,-176],[-10,-206],[-32,-250]].map(z=>[z[0],z[1]+Y]);poly(c,P,T('ombre',.01));c.save();c.beginPath();P.forEach((z,i)=>i?c.lineTo(...z):c.moveTo(...z));c.clip();const g=c.createRadialGradient(0,-246+Y,4,0,-246+Y,74);g.addColorStop(0,T('lum',.34+.1*R));g.addColorStop(.45,T('lum',.06));g.addColorStop(1,T('ombre',.02));c.fillStyle=g;c.fillRect(-60,-310+Y,120,150);for(let i=0;i<4;i++)tent(c,-12+i*9,-172+Y,-1.570+(i-1.500)*.12,140,9,{t,amp:.26,ph:i*1.600,curl:.2*(i%2?1:-1),v:.4,suc:i%2?1:-1,min:3,eff:.35});c.restore();
    oeil(c,2,-238+Y,2.100,cligne(t,5.3,1),-.8,.3*Math.sin(t*.9),.06);lueur(c,2,-238+Y,46,.3+.25*R);const e=.03*R+.05*cri;pose(c,q.cg,-22,20+Y,-.05-e,1.270);pose(c,q.cd,26,20+Y,.05+e,1.270)}
  if(o.bl){c.save();c.translate(0,b);fis(c,[[-96,-262],[-80,-246],[-86,-226],[-68,-210]],3);fis(c,[[-80,-246],[-62,-240]],2.200);fis(c,[[84,-244],[68,-230],[74,-208],[56,-196]],2.800);fis(c,[[-30,-190],[-18,-178],[-26,-164]],2.400);c.restore();fis(c,[[36,-130],[50,-116],[40,-100]],2.600)}
  pose(c,Q.eo1,-86,-288+b*1.100,-.12-.05*cri);
  /* bras proche, bas et lourd */{const S=[92,-266+b],H=[128+Math.sin(t*.7)*5+14*cri,-106-30*cri+Math.sin(t*1.150-.4)*6],E=coude(S,H,94,92,-1),a=Math.atan2(H[1]-E[1],H[0]-E[0]);os(c,Q.br0,S,E,92);main(c,H[0],H[1],a,1,{v:.44,m:'chair',g:'obs',k:2.300,L:1.350,G:15,ep:1.050,f:.5+.14*Math.sin(t*1.100+1)-.25*cri,e:.8,t});c.save();c.translate(...E);c.rotate(a);c.scale(Math.hypot(H[0]-E[0],H[1]-E[1])/90,1);pose(c,Q.av0);c.restore();if(o.bl)fis(c,[[lp(E[0],H[0],.2)-8,lp(E[1],H[1],.2)],[lp(E[0],H[0],.35)+4,lp(E[1],H[1],.35)],[lp(E[0],H[0],.5)-6,lp(E[1],H[1],.5)]],2.400)}
  pose(c,Q.eo0,90,-290+b*1.100,.1+.05*cri);
  /* tête : le même visage, les cornes de la bête sous la couronne */c.save();c.translate(-20+Math.sin(t*.6)*2,-288+b*1.250);c.rotate(-.02+.035*Math.sin(t*.8)-.09*cri);c.scale(1.450,1.450);piece(c,'M-10 -14L22 -20L34 10L-14 12Z',.22,{r:'chair',t:0,w:3});pose(c,Q.cornes);VH.visage(c,t,{st:2,mu:1,lum:0,cour:1,bl:o.bl,lb:1.250,oe:1,clos:0});/* l'œil encore humain */c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(-8.600,-32.900,.8,0,TAU);c.fill();c.restore();
  if(o.nu){c.restore();return}const r=rn(37);for(let i=0;i<22;i++){const X=(r()-.5)*420,u=(t*(.1+r()*.14)+r())%1,z=1.500+r()*3.500;c.save();c.globalAlpha=Math.sin(Math.PI*u);c.translate(X+Math.sin(t+i)*10,-u*330);c.rotate(t*.6+i);if(i%3)poly(c,[[-z,0],[0,-z*1.500],[z,0],[0,z]],T('obs',.7));else{c.fillStyle=T('lum',.6);c.fillRect(0,0,z*.6,z)}c.restore()}
  c.restore()}
const lamb=()=>cale(120,120,60,10,c=>{etoffe(c,[[[-26,0],[-34,30],[-28,60],[-40,92]],[[0,0],[-4,30],[2,60],[-8,104]],[[26,0],[34,30],[30,60],[38,88]]],7,{r:'etole',seed:29,v:u=>.42-.18*u,pt:14,f:.8,ar:1.5});c.save();c.globalCompositeOperation='destination-out';for(const [x,h] of [[-26,40],[0,56],[22,36]])poly(c,[[x-5,120],[x,104-h],[x+8,120]],'#000');c.restore();c.save();c.translate(-6,34);c.lineJoin='round';for(const [w,z] of [[3.400,.08],[1.900,.6]]){c.strokeStyle=T('laiton',z);c.lineWidth=w;c.beginPath();c.moveTo(-7,11);c.lineTo(-9,-7);c.lineTo(0,-17);c.lineTo(9,-7);c.lineTo(7,11);c.closePath();c.stroke()}c.restore()},2.2);
function init(){for(const f of [0,1]){const k=f?2:'';Q['cu'+k]=cuV(f);Q['ja'+k]=jaV(f);Q['pi'+k]=piV(f);Q['br'+f]=bras(f);Q['av'+f]=avb(f);Q['cs'+f]=cuisse(f);Q['tb'+f]=tibia(f);Q['mt'+f]=meta(f);Q['pd'+f]=pied(f);Q['eo'+f]=epo(f)}
  Q.capeS=cape([[[0,-6],[8,30],[4,60],[20,88]],[[14,-4],[40,24],[44,62],[62,98]],[[24,0],[60,20],[80,60],[98,96]],[[30,4],[70,14],[100,46],[124,84]]],[190,150,20,20],61);Q.capeD=cape([[[-20,-4],[-10,60],[-4,120],[6,160]],[[0,-6],[20,60],[24,130],[28,184]],[[16,0],[44,50],[50,130],[52,196]],[[30,10],[58,60],[68,120],[76,176]]],[150,240,40,20],63);
  Q.profil=profil();Q.selle=selle();Q.tuni=tunique();Q.torse=torse();Q.lamb=lamb();Q.cornes=cornes()}
/* crochets à donner à NO.draw ; à terre, X et s placent Vharos dans le repère du dragon */
const enSelle=t=>({dev:(c,b,B)=>lie(c,36,-262+b,t,.95,B)});
const aTerre=(t,X,s,o)=>({dev:(c,b,W,col)=>debout(c,X==null?-498:X,9,t,s||1.120,col,o)});
/* caché derrière l'aile rabattue : seuls la couronne et les yeux dépassent */
const derriere=t=>({cav:c=>{c.save();c.beginPath();c.rect(-120,-520,420,360);c.clip();debout(c,66,44+3*Math.sin(t*1.100),t,1.120,null,{sansC:1,h2:[-60,-110],pe:-.05});c.restore()}});
return{Q,init,enSelle,aTerre,derriere,lie,debout,monstre}})();
