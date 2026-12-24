/* Planche de poses du C6 : silhouettes seules, avant toute peinture. Vharos en noir, la bête en ton moyen, violet = ce qui luit.
   Chaque figure est un squelette (points, épaisseurs) que la version peinte reprendra tel quel. */
const {T,lueur,chaine,poly,ligne,TAU,lp,bz}=K6;const N='#0d0918',D='#5a4a86',AL='#3a2c62',TR='#8f7cc4',LU='#b98aff';
/* membre : passe par les points P, demi-largeurs W ; courbe lisse, bouts ronds */
const lis=(A,i,u)=>{const g=k=>A[Math.max(0,Math.min(A.length-1,k))],a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);return .5*(2*b+(d-a)*u+(2*a-5*b+4*d-e)*u*u+(3*b-a-3*d+e)*u*u*u)};
function mb(c,P,W,o){o=o||{};const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),A=[],B=[],S=[];for(let i=0;i<P.length-1;i++)for(let k=0;k<=10;k++){if(i&&!k)continue;const u=k/10;S.push([lis(X,i,u),lis(Y,i,u),Math.max(.4,lis(W,i,u))])}
  S.forEach((s,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=[-(b[1]-a[1])/l*s[2],(b[0]-a[0])/l*s[2]];A.push([s[0]+n[0],s[1]+n[1]]);B.push([s[0]-n[0],s[1]-n[1]])});
  const p=new Path2D();A.concat(B.reverse()).forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();const R=[p];for(const e of [S[0],S[S.length-1]]){const z=new Path2D();z.arc(e[0],e[1],e[2],0,TAU);R.push(z)}
  if(o.tr!==0){c.strokeStyle=o.tr||TR;c.lineWidth=3;for(const z of R)c.stroke(z)}c.fillStyle=o.col||N;for(const z of R)c.fill(z)}
const forme=(c,L,o)=>{o=o||{};const p=new Path2D();L.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();if(o.tr!==0){c.strokeStyle=o.tr||TR;c.lineWidth=3;c.lineJoin='round';c.stroke(p)}c.fillStyle=o.col||N;c.fill(p)};
/* main ouverte : doigts en éventail depuis H, direction a, longueur l */
const griffes=(c,H,a,l,w,e,k)=>{for(let i=0;i<4;i++){const b=a+(i-1.5)*(e||.32),m=[H[0]+Math.cos(b)*l*.55,H[1]+Math.sin(b)*l*.55],z=b+(k||.5);mb(c,[H,m,[m[0]+Math.cos(z)*l*.6,m[1]+Math.sin(z)*l*.6]],[w,w*.75,.6],{tr:0})}};
const poingN=(c,H,r)=>{c.strokeStyle=TR;c.lineWidth=3;c.beginPath();c.arc(...H,r,0,TAU);c.stroke();c.fillStyle=N;c.fill()};
/* tête : le visage validé, réduit à son ombre ; (x,y) base du cou, s échelle ; co cornes, lb longueur de barbe */
function tete(c,x,y,s,o){o=o||{};c.save();c.translate(x,y);c.scale(s,s);if(o.r)c.rotate(o.r);for(const q of o.co||[])mb(c,q,[8,5.500,.6]);const e=aplat(q=>{q.translate(130,130);VH.visage(q,1.2,{st:2,mu:1,lum:0,cour:1,lb:o.lb||.9,clos:0,oe:1})},260,340,'#120c20',.8);c.drawImage(e,-130,-130,260,340);
  c.fillStyle='#fff';c.beginPath();c.ellipse(-10.500,-34.300,4,1.900,-.05,0,TAU);c.fill();oeilN(c,14,-38,.62);c.restore()}
const epau=(c,x,y,r,k)=>{for(const [a,l] of [[-1.150,1.700],[-.6,1.900]])mb(c,[[x+k*Math.cos(a)*r*.5,y+Math.sin(a)*r*.5],[x+k*Math.cos(a)*r*1.200,y+Math.sin(a)*r*1.200],[x+k*Math.cos(a)*r*l,y+Math.sin(a)*r*l*1.050]],[r*.28,r*.17,.6]);c.save();c.translate(x,y);c.strokeStyle=TR;c.lineWidth=3;c.beginPath();c.ellipse(0,0,r*1.100,r*.8,k*.25,0,TAU);c.stroke();c.fillStyle=N;c.fill();c.restore()};
const oeilN=(c,x,y,s)=>{c.fillStyle='#e9ddf2';c.beginPath();c.moveTo(x-13*s,y);c.quadraticCurveTo(x,y-13*s,x+13*s,y);c.quadraticCurveTo(x,y+13*s,x-13*s,y);c.fill();c.fillStyle='#5a25b0';c.beginPath();c.arc(x-2*s,y,5.500*s,0,TAU);c.fill();c.fillStyle='#000';c.beginPath();c.ellipse(x-2*s,y,1.500*s,5*s,0,0,TAU);c.fill()};
/* dessin vivant réduit à un aplat */
const aplat=(f,w,h,col,a)=>{const k=2,e=document.createElement('canvas');e.width=w*k;e.height=h*k;const x=e.getContext('2d');x.scale(k,k);f(x);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,e.width,e.height);return e};
const met=(c,e)=>c.drawImage(e,0,0,e.width/2,e.height/2);
const fond=(c,w,h,g)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#9d8bc6');q.addColorStop(1,'#e3d3e4');c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle='#6d5f8d';c.fillRect(0,g,w,h-g)};
const veil=(c,x,g,s)=>{c.save();c.translate(x,g);c.scale(s||1,s||1);LB.drawWatcher(c,0,0,'idle',1,{id:'p',lanternCol:'#ffe066'});c.restore()};

/* ---------- 4 : en selle ---------- cavalier de profil. Hanche à l'origine */
function selle(c,G){/* cape, derrière */forme(c,[[14,-92],[44,-84],[92,-50],[132,-2],[112,-6],[118,22],[92,8],[84,34],[62,8],[34,-6],[20,-40]],{col:AL});
  mb(c,[[-10,-80],[-30,-52],[-64,-46]],[10,9,6]);poingN(c,[-68,-46],9);
  /* selle : un troussequin, un pommeau */forme(c,[[-42,-16],[-30,6],[34,8],[46,-26],[54,-24],[50,22],[-44,20]],{col:'#241a3c'});
  mb(c,[[4,2],[8,-40],[0,-84]],[20,22,27]);
  /* poitrine ouverte */mb(c,[[-24,-80],[-25,-56],[-17,-30]],[4,7,2],{col:LU,tr:0});
  mb(c,[[8,0],[-24,6],[-54,24]],[21,18,14]);mb(c,[[-54,24],[-50,56],[-38,92]],[14,13,8]);forme(c,[[-30,84],[-28,102],[-52,104],[-76,100],[-50,88]]);
  tete(c,-14,-98,1,{lb:.6});epau(c,8,-86,24,1);mb(c,[[10,-80],[26,-44],[22,-36]],[13,11,10]);mb(c,[[22,-36],[-8,-30],[-44,-38]],[11,10,7]);poingN(c,[-48,-39],10);
  for(const H of [[-56,-42]])chaine(c,[H,[lp(H[0],G[0],.35),lp(H[1],G[1],.35)+14],[lp(H[0],G[0],.7),lp(H[1],G[1],.7)+14],G],7,Math.round(Math.hypot(G[0]-H[0],G[1]-H[1])/11),.6)}
/* ---------- 5 : à terre ---------- debout, deux pieds au sol ; un bras barre la route, l'autre tient la chaîne du dragon */
function terre(c,G){forme(c,[[20,-222],[56,-206],[86,-130],[92,-40],[72,-60],[66,-20],[46,-50],[28,-90]],{col:AL});
  mb(c,[[-50,-206],[-100,-196],[-146,-206]],[15,13,8]);griffes(c,[-150,-207],3.250,48,5,.34,.35);
  mb(c,[[-18,-112],[-32,-62],[-26,-12]],[20,16,9]);forme(c,[[-16,-16],[-14,0],[-66,0],[-40,-12]]);
  mb(c,[[18,-112],[28,-62],[34,-12]],[21,17,10]);forme(c,[[46,-16],[48,0],[-4,0],[20,-12]]);
  forme(c,[[-38,-128],[36,-128],[44,-70],[26,-84],[14,-62],[2,-82],[-12,-60],[-22,-82],[-42,-68]],{col:'#1b132e'});
  mb(c,[[0,-122],[0,-160],[-2,-208]],[34,36,50]);forme(c,[[-14,-232],[10,-232],[6,-190],[2,-146],[-8,-188]],{col:LU,tr:0});oeilN(c,-1,-196,1);
  tete(c,-14,-232,1.200,{lb:.8});epau(c,-54,-222,27,-1);epau(c,54,-222,30,1);mb(c,[[56,-210],[82,-168],[84,-160]],[15,13,12]);mb(c,[[84,-160],[80,-134],[72,-108]],[13,12,8]);poingN(c,[70,-102],12);
  const H=[74,-94];chaine(c,[H,[lp(H[0],G[0],.3),-40],[lp(H[0],G[0],.7),-30],G],7.500,Math.round(Math.hypot(G[0]-H[0],G[1]-H[1])/9),.6)}
/* ---------- 6 : trois idées ---------- */
const ailes=(c,A,B,k,a,o)=>{NO.aile(c,A,{t:0,a,mir:-1,k,vn:0,dech:.5,...o});NO.aile(c,B,{t:0,a,k,vn:0,dech:.5,...o})};
function pied(c,x,y,l){for(const [d,q] of [[0,1],[10,.8],[20,.6]])mb(c,[[x+d,y-10],[x-l*q*.5+d,y-9],[x-l*q+d,y-1]],[9,6,.6],{tr:0})}
/* A : le Colosse. Le corps du Roi, deux fois plus large, sur deux jambes */
function A(c){pied(c,-52,0,56);mb(c,[[-24,-150],[-64,-100],[-40,-40],[-52,-10]],[34,25,13,12]);pied(c,60,0,56);mb(c,[[40,-150],[44,-92],[78,-44],[64,-10]],[36,27,14,13]);
  mb(c,[[-84,-270],[-140,-222],[-150,-206]],[29,24,22]);mb(c,[[-150,-206],[-178,-170],[-192,-136]],[23,22,12]);griffes(c,[-194,-132],2.300,64,8,.34,-.35);
  mb(c,[[8,-146],[2,-196],[-2,-258]],[44,50,82]);forme(c,[[-34,-298],[34,-298],[20,-226],[6,-160],[-12,-222]],{col:LU,tr:0});oeilN(c,2,-246,1.900);
  tete(c,-18,-288,1.500,{lb:1.250,co:[[[20,-46],[52,-70],[50,-112]],[[2,-60],[-14,-92],[4,-122]]]});epau(c,-86,-288,40,-1);epau(c,88,-288,44,1);
  mb(c,[[94,-268],[146,-206],[150,-192]],[30,25,23]);mb(c,[[150,-192],[146,-146],[126,-104]],[24,23,13]);griffes(c,[124,-100],1.900,66,8,.34,.35)}
/* B : la Bête. Il est tombé à quatre pattes, l'armure éclatée sur le dos */
function B(c){const q=.86;pied(c,42,0,48);mb(c,[[74,-120],[44,-72],[78,-36],[56,-10]],[30,22,12,11],{col:'#1b132e'});mb(c,[[-74,-190],[-112,-112],[-122,-20]],[26,20,13],{col:'#1b132e'});griffes(c,[-124,-14],2.900,50,7,.22,-.25);
  mb(c,[[104,-124],[70,-186],[4,-216],[-62,-196]],[40,54,64,54]);for(const [x,y,h] of [[-34,-258,46],[4,-272,54],[44,-256,48],[80,-226,38]])mb(c,[[x,y+16],[x+10,y-h*.4],[x+30,y-h]],[12,7,.6]);
  mb(c,[[-58,-150],[-20,-164],[30,-150]],[4,9,3],{col:LU,tr:0});pied(c,86,0,52);mb(c,[[112,-122],[80,-70],[120,-38],[98,-10]],[36,26,13,12]);
  tete(c,-108,-166,1.500,{r:-.1,lb:1.150,co:[[[20,-46],[56,-66],[64,-108]],[[4,-60],[4,-96],[30,-120]]]});epau(c,-40,-214,42,1);mb(c,[[-34,-190],[4,-116],[4,-104]],[32,24,22]);mb(c,[[4,-104],[-16,-60],[-34,-18]],[23,21,14]);griffes(c,[-38,-14],2.950,58,8,.22,-.25)}
/* C : le Roi ailé. Il flotte encore ; ses ailes ont remplacé la cape, sa robe finit en tentacules */
function C(c){for(const [x,X,Y,z] of [[-26,-70,-36,-104],[-8,-22,-22,-52],[12,24,-18,60],[30,70,-34,108]])mb(c,[[x,-150],[lp(x,X,.5),-90],[X,Y],[z,Y-14]],[19,15,8,.6]);
  mb(c,[[-66,-282],[-120,-262],[-170,-276]],[21,18,11]);griffes(c,[-174,-277],3.300,62,7,.34,.35);mb(c,[[2,-150],[0,-200],[-2,-270]],[38,42,64]);forme(c,[[-26,-304],[26,-304],[14,-236],[4,-172],[-10,-232]],{col:LU,tr:0});oeilN(c,1,-254,1.500);
  tete(c,-14,-300,1.350,{lb:1.100,co:[[[20,-46],[50,-68],[50,-110]],[[2,-60],[-14,-90],[0,-120]]]});epau(c,-68,-296,33,-1);epau(c,70,-296,36,1);mb(c,[[74,-280],[122,-258],[128,-254]],[22,19,18]);mb(c,[[128,-254],[156,-268],[176,-290]],[18,16,10]);griffes(c,[178,-294],-.5,58,7,.34,-.35)}
const lab=(c,s,x,y,z)=>{c.font=`600 ${z||26}px "Alegreya SC",serif`;c.fillStyle='#1a1230';c.fillText(s,x,y)};
return{init(){VH.init();NO.init();MO.init()},draw(c){c.fillStyle='#120d1e';c.fillRect(0,0,1600,1130);
  const cadre=(x,y,w,h,g,f)=>{c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();fond(c,w,h,g);f();c.restore()};
  cadre(16,16,776,530,470,()=>{let G;met(c,aplat(x=>NO.draw(x,410,470,1,{s:.86,sansA:0,dev:(q,b,B)=>{G=B}}),776,530,D,.9));veil(c,84,470,.92);c.save();c.translate(410+.86*36,470-.86*262);c.scale(.82,.82);selle(c,[(G[0]-36)*.86/.82-34,(G[1]+262)*.86/.82]);c.restore();lab(c,'En selle',18,38)});
  cadre(808,16,776,530,470,()=>{met(c,aplat(x=>NO.draw(x,706,468,1,{s:.8,bl:1,pose:'sol'}),776,530,D,.9));veil(c,76,470,.92);c.save();c.translate(262,474);c.scale(.96,.96);terre(c,[318,-58]);c.restore();lab(c,'À terre',18,38)});
  [['A · Le Colosse',A,[[-10,-290],[40,-290],.62,-.35],322,.93],['B · La Bête',B,[[-10,-226],[40,-232],.6,-.55],304,1],['C · Le Roi ailé',C,[[-14,-290],[30,-290],.7,-.3],268,.9]].forEach(([n,f,w,X,z],i)=>cadre(16+i*528,562,512,552,500,()=>{met(c,aplat(x=>{x.translate(X,500);x.scale(z,z);ailes(x,...w)},512,552,AL,.88));veil(c,46,500,.86);c.save();c.translate(X,500);c.scale(z,z);f(c);c.restore();lab(c,n,18,38)}))}};
