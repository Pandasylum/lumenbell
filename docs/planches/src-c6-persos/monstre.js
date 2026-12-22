/* Vharos, derniers stades. 4 : en selle sur Nocthrys. 5 : descendu, debout devant le dragon à terre, l'aile en rempart. 6 : le monstre, le crâne du dragon refermé sur lui.
   Reprend le visage et l'armure de vharos.js, la tête, la patte et les ailes de nocthrys.js. */
const MO=(()=>{const {fis,accroc,T,piece,cale,pose,bz,etoffe,galon,fen,lueur,tent,ruban,oeil,cligne,tic,eclat,chaine,main,poing,coude,TAU,cl,ez,lp,rn,poly,ligne,brise}=K6,{corne,plaques,aile,echine}=NO;const Q={};
/* tentacule posé : suit une courbe L (sol, flanc), puis sa pointe s'enroule. cu enroulement de la pointe, am onde */
function tb(c,L,w,o){const n=o.n||26,m=Math.round(n*(o.fx||.7)),t=o.t||0,P=[];let l=0,A=0;for(let i=0;i<=m;i++){const u=i/m,q=bz(L,u),e=bz(L,Math.min(1,u+.03)),b=bz(L,Math.max(0,u-.03));A=Math.atan2(e[1]-b[1],e[0]-b[0]);const s=(o.am==null?4:o.am)*Math.sin(Math.PI*Math.min(1,u*1.1))*Math.sin(t*1.5-u*5+(o.ph||0));P.push([q[0]-Math.sin(A)*s,q[1]+Math.cos(A)*s,A]);if(i)l+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])}
  l=l/m*(o.pas||.8);let [x,y]=P[m];for(let i=m+1;i<=n;i++){const u=(i-m)/(n-m);A+=((o.cu||0)*(.6+u*.9)+.35*Math.sin(t*1.7+(o.ph||0)-u*3))/(n-m);x+=Math.cos(A)*l;y+=Math.sin(A)*l;P.push([x,y,A])}return ruban(c,P,w,o)}
/* ---------- jambes d'armure ---------- cuites à longueur 62, étirées par VH.os ; pied : origine à la cheville, pointe vers la gauche */
const cuV=far=>cale(110,60,22,30,c=>{const v=far?.34:.5;piece(c,'M-12 -17Q22 -23 64 -13L64 12Q24 20 -12 17Z',v,{w:4,n:5,far,t:.6});for(const x of [14,32,48])fen(c,[[x,-20],[x+5,0],[x,19]],1.800);ligne(c,[[0,-10],[30,-12],[58,-8]],T('acier',.95,.7),1.400)},2.2);
const jaV=far=>cale(120,70,28,36,c=>{const v=far?.36:.54;piece(c,'M-6 -13Q18 -19 64 -8L64 8Q30 19 -6 13Z',v,{w:3.5,n:5,far,t:.6});fen(c,[[14,-14],[34,-3],[60,-1]],1.700);galon(c,[[58,-9],[61,0],[58,9]],1.900,.46);
  piece(c,'M-4 13Q4 28 -8 34Q12 30 18 13Z',v+.04,{w:2,far});piece(c,'M-18 0Q-17 -18 0 -19Q18 -17 19 0Q17 17 1 18Q-17 17 -18 0Z',v+.08,{w:3.4,far});c.fillStyle=T('laiton',.55);c.beginPath();c.arc(0,0,3,0,TAU);c.fill()},2.2);
const piV=far=>cale(90,44,62,20,c=>{const v=far?.34:.52;piece(c,'M-10 -10L12 -11Q18 2 15 12L-16 12Q-40 12 -56 9Q-34 0 -10 -10Z',v,{w:3,n:5,far,t:.5});for(const x of [-34,-22,-10])fen(c,[[x,x*.25+4],[x+5,5],[x+2,12]],1.500);galon(c,[[-11,-9],[2,-6],[13,-10]],1.700,.46)},2.2);
function jambe(c,H,K,A,pa,far){const q=far?2:'';VH.os(c,Q['cu'+q],H,K);pose(c,Q['pi'+q],A[0],A[1],pa);VH.os(c,Q['ja'+q],K,A)}
/* ---------- buste ouvert ---------- taille à (0,0), épaules vers -88 ; commun aux stades 4 et 5 */
function buste(c,t,b,o){const q=VH.Q;c.save();c.translate(0,150);pose(c,q.colH,0,b);pose(c,q.ep2,-60,-236+b,-.4);
  c.fillStyle=T('lum',.1);c.beginPath();c.ellipse(0,-196+b,38,56,0,0,TAU);c.fill();lueur(c,0,-200+b,60,.7);
  for(let i=0;i<4;i++)tent(c,-14+i*9,-146+b,-1.570+.1*(i-1.500),96,7,{t,amp:.28,ph:i*1.700,curl:.3*(i%2?1:-1),v:.4,suc:i%2?1:-1,min:3,eff:.35});oeil(c,-2,-206+b,1.400,cligne(t,6.1,.5),-.8,.2*Math.sin(t),.15);
  pose(c,q.cg,-26,b+3,-.22);pose(c,q.cd,25,b+3,.2);
  /* ceinture et tassettes */piece(c,`M-38 ${-164+b}Q0 ${-152+b} 40 ${-164+b}L38 -146Q0 -134 -36 -146Z`,.44,{w:2.4});galon(c,[[-36,-147],[0,-137],[38,-147]],1.700,.5);
  pose(c,q.gorg,0,b);c.save();c.translate(-14,-243+b*1.200);c.rotate((o.ra||0)+.03*Math.sin(t*.8));c.scale(1.200,1.200);VH.visage(c,t,{st:2,mu:1,lum:1,cour:1,lb:o.lb||1.100,clos:0,bl:o.bl});c.restore();
  if(o.bl){fis(c,[[-58,-226],[-46,-214],[-50,-200],[-38,-188]],2.200);fis(c,[[50,-206],[40,-196],[44,-182],[32,-172]],2)}c.restore()}
/* ---------- 4 : en selle ---------- (x,y) l'assise sur le dos. derriere : cape et bras lointain ; lie : tout le reste, dessiné après l'encolure. B : prise de la chaîne au collier */
const PEN=-.13;
function derriere(c,x,y,t,s){const q=VH.Q,b=Math.sin(t*1.250)*2;c.save();c.translate(x,y);c.scale(s,s);c.rotate(PEN);
  c.save();c.translate(6,150);VH.cape(c,t,1.300);c.restore();
  for(const [a,l,w,cu,ph,X,Y] of [[-.7,150,11,1.500,0,28,-70],[-1.200,130,10,-1.400,1.400,22,-84],[-.25,140,10,1.300,2.800,28,-56]])tent(c,X,Y,a,l,w,{t,curl:cu,amp:.45,ph,v:.36,suc:cu>0?1:-1,n:20});
  const S=[-54,-82+b],H=[-140+Math.sin(t*.7)*5,-128+Math.sin(t*.9)*8],E=coude(S,H,58,60,-1);VH.os(c,q.osA2,S,E);main(c,H[0],H[1],Math.atan2(H[1]-E[1],H[0]-E[0])+.2,1,{v:.5,m:'acier',k:1.400,L:1.500,G:12,f:.35,e:.8,t});VH.os(c,q.osB2,E,H);c.restore()}
function lie(c,x,y,t,s,B){const q=VH.Q,b=Math.sin(t*1.250)*2;c.save();c.translate(x,y);c.scale(s,s);
  /* il s'est lié à la bête : la chair coule de sa taille et serre l'encolure, le dos, les flancs */
  for(const [L,w,cu,ph,v] of [[[[10,0],[70,-26],[110,18],[168,30]],11,-2.200,0,.34],[[[14,4],[60,0],[96,60],[128,92]],10,2.400,1.300,.38],[[[-20,2],[-56,-14],[-84,10],[-112,46]],10,-2.300,2.100,.4],[[[4,6],[40,30],[52,90],[76,128]],9,-2.200,3.300,.36]])tb(c,L,w,{t,cu,ph,v,am:2.500,suc:cu>0?1:-1,lueS:.35});
  /* tapis de selle : l'étole du Doyen, puis la selle de fer */pose(c,Q.tapis,0,0,.012*Math.sin(t*1.250));pose(c,Q.selle);
  c.save();c.rotate(PEN+.012*Math.sin(t*1.250));c.scale(.94,1.04);buste(c,t,b,{ra:.1});c.restore();
  /* jambe proche : cuisse à plat sur la selle, tibia le long du flanc, pied chaussé dans l'étrier de chaîne */
  const w=Math.sin(t*1.250-.6)*2,K=[-56,34],A=[-40+w,112];chaine(c,[[24,16],[26,60],[4,100],[A[0]+10,A[1]+16]],6.500,10,.46);jambe(c,[16,6],K,A,-.1);
  /* étrier */c.strokeStyle=T('fer',.05);c.lineWidth=6;c.beginPath();c.arc(A[0]-6,A[1]+4,15,.3,Math.PI-.3);c.stroke();c.strokeStyle=T('fer',.62);c.lineWidth=3;c.stroke();
  /* tassette par-dessus la hanche */c.save();c.translate(16,0);c.rotate(.5);c.scale(.9,.8);for(let i=2;i>=0;i--)piece(c,`M${-20+i} ${-16+i*11}Q0 ${-22+i*11} ${21-i} ${-15+i*11}L${22-i} ${i*11}L${3-i} ${10+i*11}L${-19+i} ${1+i*11}Z`,.5-.05*i,{w:2.600,n:4,t:.5});c.restore();
  /* bras proche : la chaîne du collier tient lieu de rênes */
  const S=[62,-86+b],tr=tic(t,7,2.200,1.200),H=[-34+16*tr+Math.sin(t*.6)*2,-14-14*tr+Math.sin(t*.95)*2],E=coude(S,H,60,66,-1),a=Math.atan2(H[1]-E[1],H[0]-E[0]),D=[(B[0]-x)/s,(B[1]-y)/s],G=[H[0]+Math.cos(a)*12,H[1]+Math.sin(a)*12],my=26*(1-tr);
  VH.os(c,q.osA,S,E);chaine(c,[G,[lp(G[0],D[0],.35),lp(G[1],D[1],.35)+my],[lp(G[0],D[0],.7),lp(G[1],D[1],.7)+my],D],7.500,Math.round(Math.hypot(D[0]-G[0],D[1]-G[1])/11),.5);chaine(c,[G,[G[0]+4,G[1]+20],[G[0]+22,G[1]+34],[G[0]+20+Math.sin(t*1.100)*5,G[1]+58]],7,6,.46);
  poing(c,H[0],H[1],a,1,{v:.54,m:'acier',k:1.400,G:12});VH.os(c,q.osB,E,H);pose(c,q.ep,64,-94+b,.26,.92);c.restore()}
const tapis=()=>cale(170,150,80,24,c=>{etoffe(c,[[[-40,-6],[-52,20],[-50,50],[-58,86]],[[-8,-10],[-14,20],[-10,60],[-16,98]],[[26,-8],[34,20],[34,60],[32,94]],[[54,0],[66,24],[66,50],[70,76]]],8,{r:'etole',seed:23,v:u=>.5-.22*u,pt:10,f:.8,ar:1.6});galon(c,[[-56,74],[-16,86],[32,82],[68,66]],2.200,.5);
  c.save();c.translate(20,48);c.lineJoin='round';for(const [w,q] of [[4,.08],[2.200,.66]]){c.strokeStyle=T('laiton',q);c.lineWidth=w;c.beginPath();c.moveTo(-9,14);c.lineTo(-12,-9);c.lineTo(0,-22);c.lineTo(12,-9);c.lineTo(9,14);c.closePath();c.stroke()}c.restore();
  c.save();c.globalCompositeOperation='destination-out';for(const [x,h] of [[-44,20],[4,30],[48,24]])poly(c,[[x-5,120],[x,96-h],[x+7,120]],'#000');c.restore()},2.2);
const selle=()=>cale(170,110,80,70,c=>{piece(c,'M34 8Q42 -30 62 -50Q72 -30 66 14Z',.36,{w:3.4});piece(c,'M-52 -30Q-40 -26 -30 -4L-44 10Q-58 -8 -52 -30Z',.5,{w:3});piece(c,'M-50 -4Q0 14 68 -4L64 16Q4 32 -44 14Z',.42,{w:3});galon(c,[[-46,13],[4,28],[64,15]],2,.5);for(const x of [-30,0,30,52]){c.fillStyle=T('laiton',.6);c.beginPath();c.arc(x,14-Math.abs(x-6)*.09,2.200,0,TAU);c.fill()}},2.2);
/* ---------- 5 : à terre ---------- debout, courbé, pieds au sol à (x,y). cv 0 dressé, 1 ramassé derrière l'aile. W0 : bord de l'aile qu'il empoigne (repère de l'appelant) */
function debout(c,x,y,t,s,cv,o){o=o||{};const q=VH.Q,b=Math.sin(t*2.100)*2.200,hy=-112+16*cv,pe=-.2-.1*cv;c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='rgba(5,3,10,.55)';c.beginPath();c.ellipse(4,4,96,9,0,0,TAU);c.fill();lueur(c,0,-150,170,.4);
  /* la chair traîne derrière lui et le soutient */for(const [L,w,cu,ph,v] of [[[[8,hy],[60,hy+20],[60,-6],[128,-7]],12,-2.600,0,.3],[[[-6,hy+4],[-50,hy+40],[-46,-5],[-104,-6]],10,2.700,1.200,.34],[[[14,hy+6],[40,hy+50],[30,0],[82,1]],11,-2.500,2.500,.38]])tb(c,L,w,{t,cu,ph,v,am:3,suc:cu>0?1:-1,lueS:.3});
  for(const [a,l,w,cu,ph] of [[-.55,150,11,1.500,0],[-1,150,11,-1.400,1.400],[-.1,140,10,-1.200,3]])tent(c,20,hy-74,a,l,w,{t,curl:cu,amp:.5,ph,v:.38,suc:cu>0?1:-1,n:20,lueS:.3});
  jambe(c,[-10,hy+2],[-44-6*cv,-62],[-26,-13],0,1);
  /* robe en lambeaux entre les jambes */c.save();c.translate(2,hy+92);c.scale(1,.62);pose(c,q.bassin,0,0,.02*Math.sin(t*1.300));c.restore();
  jambe(c,[16,hy+2],[2-10*cv,-58],[36,-12],0);
  /* bras lointain : griffes tendues vers le Veilleur */{const S=[-66,hy-74+b],H=o.h2||[-150+34*cv+Math.sin(t*.9)*5,hy-58+Math.sin(t*1.300)*6],E=coude(S,H,58,60,-1);VH.os(c,q.osA2,S,E);main(c,H[0],H[1],Math.atan2(H[1]-E[1],H[0]-E[0])+(o.a2||.1),1,{v:.5,m:'acier',k:1.450,L:1.500,G:14,f:o.f2!=null?o.f2:.45+.15*Math.sin(t*1.700),e:.9,t});VH.os(c,q.osB2,E,H)}
  c.save();c.translate(0,hy);c.rotate(pe);buste(c,t,b,{ra:(o.ra||0)+.14+.06*Math.sin(t*1.100)-.14*tic(t,5,2,.8),bl:1});c.restore();
  /* sans l'aile, le bras proche est libre */if(o.h){const S=[34,hy-94+b],H=o.h,E=coude(S,H,60,62,o.pli||-1),a=Math.atan2(H[1]-E[1],H[0]-E[0]);VH.os(c,q.osA,S,E);main(c,H[0],H[1],a,1,{v:.54,m:'acier',k:1.450,L:1.500,G:14,f:.4,e:.9,t});VH.os(c,q.osB,E,H);pose(c,q.ep,S[0]+2,S[1]-8,.05)}c.restore()}
/* bras proche, par-dessus l'aile dont il tient l'os */
function tient(c,x,y,t,s,cv,W){const q=VH.Q,b=Math.sin(t*2.100)*2.200,hy=-112+16*cv;c.save();c.translate(x,y);c.scale(s,s);const S=[34-8*cv,hy-94+b],H=[(W[0]-x)/s,(W[1]-y)/s],E=coude(S,H,60,62,1),a=Math.atan2(H[1]-E[1],H[0]-E[0]);VH.os(c,q.osA,S,E);poing(c,H[0]-Math.cos(a)*10,H[1]-Math.sin(a)*10,a,1,{v:.54,m:'acier',k:1.450,G:13});VH.os(c,q.osB,E,[H[0]-Math.cos(a)*10,H[1]-Math.sin(a)*10]);pose(c,q.ep,S[0]+2,S[1]-8,.05);c.restore()}
/* ---------- 6 : le monstre ---------- bossu, hauteur 390 : le crâne de Nocthrys s'est refermé sur lui, son visage regarde depuis la gueule */
const TO=[[-86,-250],[-46,-306],[26,-344],[98,-326],[134,-266],[118,-190],[84,-112],[-22,-104],[-58,-150],[-88,-206]];
const torse=()=>cale(300,330,120,415,c=>{plaques(c,TO,[-110,-356,260,264],31,1.200,(x,y)=>.42-.0017*x-.0018*(y+250),81,{luit:1});
  /* échine de la bête sur la bosse */for(let i=0;i<7;i++){const u=i/6;corne(c,lp(-34,128,u),lp(-300,-286,u)-44*Math.sin(u*2.6),-1.750+u*1.500,62-26*Math.abs(u-.4),12,.2,.4-.12*u)}
  for(const [L,m,v] of [[[[-40,-300],[20,-338],[48,-300],[10,-268],[-34,-272]],[4,-300],.46],[[[52,-298],[96,-322],[126,-270],[92,-246],[56,-262]],[84,-284],.34],[[[96,-240],[122,-250],[114,-196],[88,-190]],[104,-220],.24]])eclat(c,L,m,v,{ar:1.700,ct:.7});
  c.save();c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(-30,-300,100,-120);g.addColorStop(0,'rgba(6,4,14,0)');g.addColorStop(1,'rgba(6,4,14,.7)');c.fillStyle=g;c.fillRect(-120,-370,290,300);c.restore()},2.2);
/* épaule : lames de la bête en trois rangs, comme des écailles longues, et ses cornes */
const epaM=()=>cale(230,210,110,130,c=>{for(const z of [[20,-34,-.95,88,15,.24,.3],[-12,-44,-1.350,74,14,.16,.38],[44,-14,-.5,66,13,.26,.24]])corne(c,...z);
  for(const [y,n,w,h,v] of [[30,3,21,40,.24],[6,4,19,40,.32],[-20,3,20,40,.42]])for(let i=n-1;i>=0;i--){const u=i-(n-1)/2,x=u*w*1.450,Y=y+Math.abs(u)*-7,X=(a,d)=>[x+a*w+d*h*u*.16,Y+d*h];eclat(c,[X(-.95,-.5),X(0,-.72),X(.95,-.5),X(.85,.2),X(.05,.92),X(-.85,.2)],X(-.08,-.05),v-.05*u,{ar:1.700,ct:.75,ref:0});}
  eclat(c,[[-40,-30],[-18,-52],[16,-54],[42,-34],[22,-20],[-20,-18]],[-4,-38],.46,{ar:1.700,ct:.8,ref:0})},2.2);
/* côtes d'obsidienne refermées sur le cœur ; elles s'écartent quand il respire */
const cote=i=>cale(110,60,16,30,c=>corne(c,0,0,0,78-i*7,12-i,.34,.46-.04*i),2.4);
const crane=()=>cale(120,70,60,40,c=>{for(const L of [[[-30,2],[-12,-8],[-6,6],[8,-2]],[[-12,-8],[-8,-20]]]){brise(c,L,T('lum',.2,.6),4);brise(c,L,T('lum',.66),1.500)}},2.4);
function monstre(c,x,y,t,o){o=o||{};const ai=o.ai==null?1:Math.max(.12,o.ai),s=o.s||1,q=VH.Q,n=NO.Q,b=Math.sin(t*1.150)*3.400,bt=Math.sin(t*1.250),R=.5+.5*Math.sin(t*1.150),cri=tic(t,8,3.500,2.200);c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='rgba(5,3,10,.6)';c.beginPath();c.ellipse(10,4,210,12,0,0,TAU);c.fill();lueur(c,0,-230,330,.4);
  aile(c,[6,-290+b],{t,a:-.16+.08*bt,mir:-1,k:.84*ai,far:1,dech:o.bl?1.700:.8,vn:1,B:[-20,-190]});aile(c,[104,-286+b],{t:t+.3,a:-.14+.08*Math.sin(t*1.250-.25),k:.92*ai,dech:o.bl?1.800:.9,vn:1,B:[126,-170]});
  /* le bas du corps n'est plus qu'une marée de chair */
  for(const [L,w,cu,ph,v] of [[[[60,-120],[150,-96],[150,-10],[250,-10]],20,-2.800,0,.24],[[[-20,-120],[-110,-100],[-90,-9],[-176,-10]],17,2.700,1.100,.26],[[[30,-120],[110,-70],[90,-6],[196,-5]],18,2.200,2.300,.3],[[[-10,-116],[-70,-70],[-60,-5],[-140,-5]],16,-2.400,3.400,.32]])tb(c,L,w,{t,cu,ph,v,am:5,n:30,suc:cu>0?1:-1,lueS:.35});
  /* tentacules nés de la bosse */for(const [a,l,w,cu,ph,X,Y] of [[-.9,170,13,1.600,0,70,-306],[-.35,180,13,-1.500,1.400,104,-280],[.1,150,12,1.400,2.800,112,-240]])tent(c,X,Y+b,a,l,w,{t,curl:cu,amp:.45,ph,v:.36,suc:cu>0?1:-1,n:22,lueS:.4});
  /* bras lointain : cinq lanières tressées en un bras, qui s'ouvrent en main */
  for(let i=0;i<6;i++){const d=(i-2.500),z=Math.sin(t*.9)*8;tb(c,[[-46+d*2,-262+b+d*6],[-130+d*5,-306+b-d*7],[-158-d*4,-206+d*8],[-214+z+d*2,-204+z*.6+d*7]],13-Math.abs(d)*1.500,{t,cu:(i%2?1:-1)*(.8+.35*i),ph:i*.9,v:.32+.035*i,am:3,n:30,fx:.62,pas:1.150,suc:i%2?1:-1,lueS:.35,eff:.55})}
  pose(c,Q.torse,0,b);
  /* le cœur : sa poitrine ouverte, l'œil de l'Umbryn derrière les côtes */
  c.save();c.translate(16,-206+b);c.rotate(-.12);c.fillStyle=T('ombre',.01);c.beginPath();c.ellipse(0,0,46,70,0,0,TAU);c.fill();c.clip();{const g=c.createRadialGradient(0,-4,4,0,0,72);g.addColorStop(0,T('lum',.6));g.addColorStop(.35,T('lum',.26+.1*R));g.addColorStop(1,T('lum',0));c.fillStyle=g;c.fillRect(-60,-80,120,160)}for(let i=0;i<6;i++)tent(c,-26+i*10,74,-1.700+i*.07,150,8,{t:t*1.200,amp:.35,ph:i*1.400,v:.36+.02*i,suc:i%2?1:-1,min:2,eff:.35});c.restore();
  oeil(c,12,-214+b,2.300,cligne(t,5.3,1),-.8,.3*Math.sin(t*.9),-.1);lueur(c,14,-206+b,90,.4+.25*R);
  c.save();c.translate(16,-206+b);c.rotate(-.12);for(let i=0;i<5;i++){const Y=-54+i*25,e=Math.sin(Math.PI*(i+.9)/6),X=50*e+6;pose(c,Q['co'+i],X+2,Y,Math.PI-.2+.24*R+.05*i,.62,-.62);pose(c,Q['co'+i],-X-2,Y,.2-.24*R-.05*i,.62)}c.restore();
  /* restes du Doyen et du Roi : ceinture, étole, chaîne et anneau */
  for(const [L,w,cu,ph,v] of [[[[70,-118],[120,-50],[60,2],[150,4]],19,-2.500,.7,.38],[[[-30,-116],[-90,-40],[-30,3],[-112,5]],17,2.600,2,.4],[[[10,-112],[-10,-50],[30,4],[-44,7]],18,-2.300,4,.44],[[[40,-112],[60,-50],[14,6],[84,9]],17,-2.600,5,.42]])tb(c,L,w,{t,cu,ph,v,am:4,n:30,suc:cu>0?1:-1,lueS:.45});
  pose(c,Q.lamb,10,-116+b*.5,.03*Math.sin(t*.9));{const w=Math.sin(t*1.050)*6;chaine(c,[[62,-118+b*.5],[52,-70],[20,-66],[-6+w,-58]],8.500,10,.5);chaine(c,[[-6+w,-58],[-8+w,-50],[-8+w,-46],[-8+w,-40]],8.500,2,.5);VH.anneau(c,-8+w,-24,16,.1*Math.sin(t*1.050))}
  piece(c,'M-44 -132Q20 -108 104 -134L100 -108Q24 -84 -38 -106Z',.27,{w:3});galon(c,[[-38,-108],[24,-88],[100,-110]],2.200,.5);
  /* bras proche : la patte du dragon est la sienne */c.save();c.translate(98,-250+b*.6);c.rotate(-.05+.02*bt);c.scale(1.280,1.280);pose(c,n.patte);c.restore();pose(c,Q.ep,100,-286+b,.04+.02*bt);
  if(o.bl){c.save();c.translate(0,b);for(const L of [[[60,-330],[84,-306],[74,-284],[96,-262]],[[84,-306],[108,-300]],[[-66,-214],[-48,-200],[-56,-176],[-40,-160]]])fis(c,L,2.800);c.restore();c.save();c.translate(100,-286+b);fis(c,[[-28,-34],[-12,-18],[-22,-2],[-4,14]],2.800);fis(c,[[-12,-18],[10,-12],[22,6]],2.200);c.restore();fis(c,[[92,-170],[106,-150],[94,-134],[108,-112]],2.600)}
  /* tête : mâchoire, visage, crâne. Le cri écarte la gueule */
  c.save();c.translate(-34+Math.sin(t*.6)*3,-300+b*1.300);c.rotate(.02+.035*Math.sin(t*.8)+.1*cri);c.scale(1.200,1.200);const g=.98+.05*R+.16*cri;
  /* gorge de chair derrière le visage */piece(c,'M-10 8Q-60 0 -96 22Q-108 70 -78 104Q-40 112 0 84Q26 50 -10 8Z',.2,{r:'ombre',w:7,n:5});lueur(c,-54,54,64,.5);pose(c,n.mach,-4,24,-g);
  c.save();c.translate(-58,80);c.rotate(-.04-.06*cri);c.scale(1.220,1.220);VH.visage(c,t,{st:2,mu:1,lum:0,lb:1.300,oe:1,clos:0});c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(-8.600,-32.900,.8,0,TAU);c.fill();c.restore();
  pose(c,n.tete);pose(c,q.cour1,-24,-34,.2,1.150);pose(c,Q.crane,-60,-18);
  /* l'œil du dragon : il ne lui appartient plus */lueur(c,-55,-15,26,.6);poly(c,[[-66,-19],[-50,-19],[-43,-13],[-54,-10.500],[-64,-14]],T('lum',.55));poly(c,[[-62,-17.500],[-52,-18],[-48,-14],[-55,-13]],T('lum',.86));c.fillStyle='#07030e';c.beginPath();c.ellipse(-55,-15.500,1.300,3.400,.1,0,TAU);c.fill();
  if(o.bl)fis(c,[[-96,-20],[-84,-12],[-90,-2],[-76,8]],2);c.restore();
  const r=rn(37);for(let i=0;i<26;i++){const X=(r()-.5)*440,u=(t*(.1+r()*.14)+r())%1,z=1.500+r()*3.500;c.save();c.globalAlpha=Math.sin(Math.PI*u);c.translate(X+Math.sin(t+i)*10,-u*330);c.rotate(t*.6+i);if(i%3)poly(c,[[-z,0],[0,-z*1.500],[z,0],[0,z]],T('obs',.7));else{c.fillStyle=T('lum',.6);c.fillRect(0,0,z*.6,z)}c.restore()}
  c.restore()}
const lamb=()=>cale(120,120,60,10,c=>{etoffe(c,[[[-26,0],[-34,30],[-28,60],[-40,92]],[[0,0],[-4,30],[2,60],[-8,104]],[[26,0],[34,30],[30,60],[38,88]]],7,{r:'etole',seed:29,v:u=>.42-.18*u,pt:14,f:.8,ar:1.5});c.save();c.globalCompositeOperation='destination-out';for(const [x,h] of [[-26,40],[0,56],[22,36]])poly(c,[[x-5,120],[x,104-h],[x+8,120]],'#000');c.restore();c.save();c.translate(-6,34);c.lineJoin='round';for(const [w,z] of [[3.400,.08],[1.900,.6]]){c.strokeStyle=T('laiton',z);c.lineWidth=w;c.beginPath();c.moveTo(-7,11);c.lineTo(-9,-7);c.lineTo(0,-17);c.lineTo(9,-7);c.lineTo(7,11);c.closePath();c.stroke()}c.restore()},2.2);
function init(){for(const f of [0,1]){const k=f?2:'';Q['cu'+k]=cuV(f);Q['ja'+k]=jaV(f);Q['pi'+k]=piV(f)}Q.tapis=tapis();Q.selle=selle();Q.torse=torse();Q.ep=epaM();Q.lamb=lamb();Q.crane=crane();for(let i=0;i<5;i++)Q['co'+i]=cote(i)}
/* aile rabattue : cv 0 ouverte à côté de lui, 1 ramenée devant */
const couvre=t=>ez(tic(t,9,3,4.5)*1.250);
/* crochets à donner à NO.draw */
const enSelle=t=>({cav:(c,b)=>derriere(c,42,-262+b,t,.74),dev:(c,b,B)=>lie(c,42,-262+b,t,.74,B)});
const aTerre=(t,k)=>{const cv=k==null?couvre(t):k;return{cv,cav:c=>debout(c,-100,14,t,.98,cv),dev:(c,b,W)=>tient(c,-100,14,t,.98,cv,W)}};
return{Q,init,enSelle,aTerre,derriere,lie,debout,tient,couvre,monstre}})();
