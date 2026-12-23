/* ---------- les gestes des Frères ----------
   Le corps entier joue : il prend son élan (l'inverse du coup), il frappe, il revient. L'impact (q.th), le premier signe (q.t0) et la place des sorts ne bougent pas.
   Un geste rend la pose des deux mains et : pen (bascule du buste, - vers le Veilleur), nod (tête), av (le buste avance, l'ourlet reste pris au sol), acc (il fléchit), tr (l'ourlet traîne). */
const GE1=(()=>{const {pis,S1,e3,am,bo}=OUT,R=POSE.rest,D=['hx','hy','fx','fy','pen','nod','av','acc'],REPOS=[R.hn[0],R.hn[1],R.hf[0],R.hf[1],0,0,0,0];
/* une suite de poses [instant, valeurs partielles, allure] ; ce qui n'est pas dit ne change pas */
const suite=L=>{let v=REPOS;const K=L.map(([t,o,m])=>{v=D.map((n,i)=>o==='repos'?REPOS[i]:o[n]==null?v[i]:o[n]);return[t,v,m]});return t=>{if(t<=K[0][0])return K[0][1];const n=K.length;if(t>=K[n-1][0])return K[n-1][1];let i=1;while(K[i][0]<t)i++;const a=K[i-1],b=K[i],m=b[2];let u=(t-a[0])/Math.max(1e-6,b[0]-a[0]);u=m==='a'?u*u:m==='d'?1-(1-u)*(1-u):e3(u);return a[1].map((x,j)=>x+(b[1][j]-x)*u)}};
/* gel : la main monte, le corps se dresse ; elle s'abat, la paume pousse le givre au ras du sol ; à l'impact elle remonte d'un coup et la glace perce */
const gel=(a0,h,ne)=>{const a=Math.max(a0,ne+.2);return suite([[Math.max(a-.46,ne),'repos'],[a-.07,{hx:-34,hy:-117,fx:-9,fy:-68,pen:.1,nod:.09,av:4,acc:-3},'d'],[a-.02,{hx:-37,hy:-119}],[a+.13,{hx:-55,hy:-43,fx:-3,fy:-74,pen:-.27,nod:-.13,av:-9,acc:13},'a'],[a+.26,{hx:-52,hy:-47,pen:-.23,acc:10}],
  [h-.12,{hx:-60,hy:-50,pen:-.3,nod:-.02,av:-12,acc:12}],[h-.05,{hx:-55,hy:-41,acc:15}],[h+.1,{hx:-47,hy:-112,fx:-12,fy:-66,pen:.05,nod:.1,av:-3,acc:-2},'d'],[h+.26,{hx:-46,hy:-104,pen:0,nod:.04}],[h+.72,'repos']])};
/* lance : elle pousse sur la paume, il la regarde ; tout le corps s'arme en arrière, puis se jette derrière elle */
const vol=(b,q)=>.34+Math.max(70,Math.abs(b.u-q.ch-VX)+10)/1100;
const lance=(a0,h,f,ne)=>{const l=h-f,a=Math.max(a0,ne+.24);return suite([[Math.max(a-.35,ne),'repos'],[a+.06,{hx:-42,hy:-86,fx:-11,fy:-66,pen:-.03,nod:.05},'d'],[Math.max(a+.3,l-.42),{hx:-41,hy:-91,pen:0,nod:.07}],[l-.05,{hx:-23,hy:-72,fx:-17,fy:-66,pen:.17,nod:-.02,av:10,acc:9},'d'],[l,{}],[l+.25,{hx:-64,hy:-88,fx:-1,fy:-72,pen:-.27,nod:-.1,av:-15,acc:9},'a'],[l+.4,{hx:-55,hy:-66,pen:-.3,av:-13,acc:12},'d'],[l+.62,{hx:-46,hy:-60,pen:-.2}],[l+1.05,'repos']])};
/* pages : il ouvre le registre contre lui, inspire, puis le tend à bout de bras ; un long flot le repousse, il tient */
const pages=(a,h,lg,ne)=>suite([[Math.max(a-.42,ne),'repos'],[Math.max(a-.08,ne+.24),{hx:-27,hy:-77,fx:-16,fy:-68,pen:-.09,nod:-.16,acc:4},'d'],[h-.8,{hx:-29,hy:-81,pen:-.05,nod:-.1}],[h-.5,{hx:-20,hy:-90,pen:.13,nod:.07,av:6,acc:2},'d'],[h-.36,{hx:-58,hy:-90,fx:-5,fy:-70,pen:-.21,nod:-.05,av:-11,acc:8},'a'],[h-.2,{hx:-54,hy:-86,pen:-.16}],[h+lg,{hx:-51,hy:-88,pen:-.12,av:-7}],[h+lg+.16,{hx:-40,hy:-72,pen:-.06,nod:-.14},'d'],[h+lg+.75,'repos']]);
/* boule : il s'accroupit, tasse la neige à deux mains, prend son élan des reins, pousse de tout son poids */
const boule=(r,ne)=>suite([[Math.max(r-1.05,ne),'repos'],[Math.max(r-.68,ne+.22),{hx:-46,hy:-42,fx:-30,fy:-60,pen:-.3,nod:.02,av:-6,acc:25},'d'],[r-.3,{hx:-49,hy:-45,pen:-.27}],[r-.1,{hx:-31,hy:-56,fx:-20,fy:-64,pen:-.07,nod:.05,av:7,acc:27},'d'],[r-.02,{}],[r+.17,{hx:-63,hy:-64,fx:-45,fy:-72,pen:-.37,nod:.08,av:-19,acc:14},'a'],[r+.45,{hx:-61,hy:-70,pen:-.33,av:-17,acc:9},'d'],[r+.85,{hx:-42,hy:-62,fx:-18,fy:-64,pen:-.12,av:-5,acc:2}],[r+1.3,'repos']]);
/* boule (RET) : il plie, ramasse la neige et la tasse à deux mains tant qu'elle grossit, se ramasse derrière elle, puis la pousse de tout son poids */
const boule2=(r,ne)=>{const a=Math.max(r-RET.RT.forme,ne+.25);return suite([[a-.25,'repos'],[a+.15,{hx:-52,hy:-20,fx:-34,fy:-34,pen:-.36,nod:-.05,av:-8,acc:24},'d'],[r-1.3,{hx:-52,hy:-38,fx:-34,fy:-50,pen:-.31,nod:0,acc:22}],[r-.55,{hx:-52,hy:-50,fx:-36,fy:-60,pen:-.27,acc:20}],[r-.12,{hx:-30,hy:-56,fx:-20,fy:-62,pen:-.04,nod:.05,av:9,acc:27},'d'],[r-.04,{}],[r+.15,{hx:-64,hy:-56,fx:-47,fy:-66,pen:-.38,nod:.08,av:-20,acc:14},'a'],[r+.42,{hx:-62,hy:-66,pen:-.33,av:-17,acc:9},'d'],[r+.8,{hx:-42,hy:-62,fx:-18,fy:-64,pen:-.12,av:-5,acc:2}],[r+1.2,'repos']])};
/* mur : il plonge les mains vers la dalle et l'arrache du sol, à bout de forces, jusqu'à ce que la glace tienne seule */
const mur=(a0,h,ne)=>{const a=Math.max(a0,ne+.24);return suite([[Math.max(a-.5,ne),'repos'],[a-.1,{hx:-47,hy:-41,fx:-27,fy:-60,pen:-.29,nod:-.06,av:-8,acc:24},'d'],[a+.02,{hy:-39,acc:26}],[a+.42,{hx:-56,hy:-80,fx:-38,fy:-82,pen:-.12,nod:.03,acc:13}],[a+1.0,{hx:-45,hy:-120,fx:-35,fy:-112,pen:.13,nod:.12,av:5,acc:-4},'d'],[a+1.12,{hx:-47,hy:-113,pen:.09}],[h-.1,{hx:-46,hy:-117,pen:.1}],[h+.12,{hx:-48,hy:-88,fx:-28,fy:-84,pen:-.07,nod:-.08,acc:7},'a'],[h+.7,'repos']])};
/* le contre : la tête part en arrière, le buste suit, la lanterne saute au bout du bras ; il chancelle, puis tombe à genoux (la chute à genoux est celle du jeu) */
const contre=suite([[0,{}],[.07,{hx:-6,hy:-90,fx:-34,fy:-98,pen:.31,nod:.3,av:15,acc:-2},'d'],[.2,{hx:-14,hy:-74,fx:-26,fy:-84,pen:.2,nod:.38,av:13,acc:3}],[.42,{hx:-37,hy:-60,fx:-18,fy:-66,pen:-.08,nod:-.16,av:4,acc:4},'a'],[.62,{pen:-.04,nod:-.05,av:2,acc:0}],[.92,{nod:-.24,pen:-.05,acc:3},'a'],[1.12,{nod:-.15,pen:0,acc:0,av:0}]]);
const mele=(p,g,w)=>p.map((x,i)=>x+(g[i]-x)*w);
const W=(t,a,b,m,d)=>e3(S1(t,a,m||.16))*(1-e3(S1(t,b,d||.3)));
/* un coup à l'instant T : [pose, poids, tremblement] */
function coup(b,q,T){const a=q.t0,h=q.th,n=q.ne==null?-9:q.ne;   /* ne : l'instant où le jeu décide du coup ; rien ne bouge avant */
  if(T<n)return null;
  if(q.k==='gel')return[gel(a,h,n)(T),W(T,Math.max(a-.46,n),h+.5,.06),q.hold&&T<h-.7&&T>a+.2?1:.6*S1(T,a+.2,.2)*(1-S1(T,h-.1,.1))];
  if(q.k==='lance'){const f=vol(b,q);return[lance(a,h,f,n)(T),W(T,Math.max(a-.35,n),h-f+.85,.06),0]}
  if(q.k==='pages')return[pages(a,h,q.long||0,n)(T),W(T,Math.max(a-.42,n),h+(q.long||0)+.5),S1(T,h-.35,.1)*(1-S1(T,h+(q.long||0),.15))*(q.long?1.5:.5)];
  if(q.k==='boule'&&RET.on){const r=h-P1T.roule,a=Math.max(r-RET.RT.forme,n+.25),p=boule2(r,n)(T),z=W(T,a+.15,r-.4,.2,.15);p[0]+=6*Math.cos(T*8)*z;p[1]+=7*Math.sin(T*8)*z;p[2]-=6*Math.cos(T*8)*z;p[3]-=6*Math.sin(T*8)*z;p[4]+=.03*Math.sin(T*8)*z;return[p,W(T,a-.25,r+.95,.06),.8*bo(T,r-.12,.2)]}
  if(q.k==='boule'){const r=h-P1T.roule,p=boule(r,n)(T),z=W(T,r-.72,r-.36,.1,.08);p[0]+=5*Math.cos(T*17)*z;p[1]+=4*Math.sin(T*17)*z;p[2]-=5*Math.cos(T*17)*z;p[3]-=4*Math.sin(T*17)*z;return[p,W(T,Math.max(r-1.05,n),r+1.05,.06),.8*bo(T,r-.12,.2)]}
  if(q.k==='mur')return[mur(a,h>1e8?a+2.2:h,n)(T),W(T,Math.max(a-.5,n),h+.5,.06),S1(T,a+.05,.1)*(1-S1(T,a+1,.15))*1.4+.5*S1(T,a+1.1,.1)*(1-S1(T,h-.1,.1))];
  return null}
/* rage 1 : les trois lanternes se lèvent ensemble ; ils inspirent, soufflent de tout le corps, puis chacun lance son éclat d'un coup de lanterne */
function barre(b,T,p){const F=S.f,X=F.r1,k=b.bar.k,l=X.lift+k*.12;let w=e3(S1(T,l-.3,.25))*(1-e3(S1(T,X.tc+k*.12,.12)));if(w<=0)return[p,0];
  const g=suite([[l-.3,'repos'],[l-.02,{hx:-25,hy:-52,fx:-17,fy:-55,pen:-.1,nod:-.1,acc:10},'d'],[l+.32,{hx:-50,hy:-104,fx:-43,fy:-106,pen:.07,nod:.09,acc:-3},'d'],[l+.6,{hy:-93,fy:-96,pen:.02,nod:.02,acc:0}],[X.h0-1.0,{}],[X.h0-.56,{hx:-40,hy:-100,fx:-34,fy:-103,pen:.17,nod:.19,av:8,acc:-3},'d'],[X.h0-.36,{hx:-54,hy:-86,fx:-45,fy:-90,pen:-.2,nod:-.05,av:-13,acc:8},'a'],[X.h1,{pen:-.16,av:-10}],[X.h1+.35,{hx:-46,hy:-88,fx:-38,fy:-91,pen:-.02,nod:0,av:0,acc:0}]])(T);
  const o=mele(p,g,w),tb=X.blocs[k],e=T-tb+.4;   /* l'éclat part de sa lanterne .4 s avant le choc */
  const j=pis([[-.42,0],[-.1,1,'d'],[0,1],[.09,-1.25,'a'],[.3,-.8],[.75,0]])(e);if(w>.5){o[4]+=.15*j;o[5]+=.1*j;o[6]+=9*j;o[2]+=17*j;o[3]-=Math.abs(j)*5;o[7]+=6*Math.max(0,-j)}
  return[o,w*S1(T,X.h0-.4,.1)*(1-S1(T,X.h1,.2))*1.4]}
/* l'ultime : il amène chaque vague d'en haut, bras au ciel, puis l'abat */
function ultime(b,T,p){const U=S.f.ult,w=e3(S1(T,U.tA+.35,.3))*(1-e3(S1(T,b.tc==null?1e9:b.tc,.1)));if(w<=0)return p;const u0=U.tA+.6;   /* tA : début de l’ultime ; le jeu lit U.t0, qui n’existe pas : ses bras y disparaissent */
  let o=suite([[u0-.25,'repos'],[u0+.12,{hx:-34,hy:-48,fx:-22,fy:-55,pen:-.2,nod:-.16,acc:16},'d'],[u0+.6,{hx:-45,hy:-128,fx:-37,fy:-130,pen:.11,nod:.14,av:4,acc:-5},'d'],[u0+.95,{hy:-123,fy:-125,pen:.05,nod:.06}]])(T);
  for(const q of U.q){const e=T-(q.th-P1T.ult.vol),c=suite([[-.5,{hx:-45,hy:-123,fx:-37,fy:-125,pen:.05,nod:.06,av:4,acc:-5}],[-.1,{hx:-30,hy:-133,fx:-24,fy:-131,pen:.2,nod:.17,av:10,acc:-6},'d'],[-.02,{}],[.13,{hx:-60,hy:-62,fx:-47,fy:-66,pen:-.37,nod:-.1,av:-17,acc:18},'a'],[.32,{hx:-57,hy:-67,pen:-.32,acc:14}],[.85,{hx:-45,hy:-123,fx:-37,fy:-125,pen:.05,nod:.06,av:4,acc:-5}]])(e),k=e3(S1(e,-.5,.1))*(1-e3(S1(e,.8,.05)));o=mele(o,c,k)}
  /* la dernière vague lancée, il est à bout : les bras retombent, le dos se casse, il cherche son souffle */
  const der=Math.max(...U.q.map(q=>q.th))-P1T.ult.vol,x=e3(S1(T,der+.45,.6)),s=Math.sin((T-der)*4.2);
  o=mele(o,[-41+s,-58+2*s,-19,-60+2*s,-.17+.035*s,-.17+.05*s,-6,8-2.5*s],x);o[1]+=1.3*(1-x)*Math.sin(T*27);return mele(p,o,w)}
const G1={on:false,
 /* remplace la pose de etat(), une fois tout calculé ; pz : pose du jeu, gardée pour l'entrée et la fin */
 frere(b,T,o,pz){const F=S.f;if(!G1.on||F.ent||F.mort&&b===F.ult.b)return pz;let p=REPOS.slice(),tr=0,pr=null;
  const ph=T*1.1+b.i*1.9,vv=1-Math.min(1,b.vit||0);p[4]+=.018*Math.sin(ph)*vv;p[5]+=.03*Math.sin(ph*.7+1)*vv;p[7]+=1.2*(1+Math.sin(ph))*vv;   /* il attend : son poids passe d'un pied à l'autre */
  p[4]-=.05*(b.vit||0)*(RET.on?1:(1-2*b.yaw)*(b.u>b.uT-1?1:-1));
  if(b.bar)[p,tr]=barre(b,T,p);else if(b.role==='ult'&&F.ult)p=ultime(b,T,p);
  else for(const q of b.c){const r=coup(b,q,T);if(!r||r[1]<=0)continue;p=mele(p,r[0],r[1]);tr=Math.max(tr,r[2]*r[1]);pr=q}
  const palm=pr?pr.k==='gel'?T<pr.t0||T>pr.th-.03?'up':'down':pr.k==='boule'?'down':'up':'hold';
  let pose={hn:[p[0]+(tr?tr*Math.sin(T*47+b.i):0),p[1]+(tr?tr*Math.sin(T*39):0)],hf:[p[2],p[3]],palm};
  if(b.tc!=null&&T>=b.tc){const e=T-b.tc,k=S1(e,0,.05);if(e<1.3){const g=contre(e);p=mele(p,g,k*(1-e3(S1(e,1.05,.25))));pose={hn:[p[0],p[1]],hf:[p[2],p[3]],palm:e<.35?'up':'hold'};if(b.gen>0)pose=mixPose(pose,POSE.genou,o.genou)}else if(b.gen>0)pose=mixPose(pose,POSE.genou,o.genou);o.dx=0}
  else if(b.gen>0)pose=mixPose(pose,POSE.genou,o.genou);
  o.pen=p[4];o.nod=p[5];o.av=p[6];o.acc=p[7]+(b.tc!=null?Math.max(0,am(T,b.tc+.88,4,24,7)):0);return pose},
 /* la lance quitte la main à son départ : elle ne suit plus le bras */
 main(b,q,st,P,T){if(!G1.on||q.k!=='lance')return P;const l=q.th-vol(b,q);if(T<=l)return P;const g=lance(q.t0,q.th,vol(b,q),q.ne==null?-9:q.ne)(l),o={yaw:b.yaw,pen:g[4],av:g[6],acc:g[7],pose:{hn:[g[0],g[1]],hf:[g[2],g[3]],palm:'up'}};return broPts(b,{...st,o})},
 /* ce que le geste arrache : la neige des épaules, le givre qui saute sous la paume, l'ourlet gelé qui se décolle */
 effets(c,T,ST,out,cam){if(!G1.on)return;S.f.br.forEach((b,i)=>{const s=ST[i],k=s.k*s.sc;if(!out[i])return;const ep=(t,w,n)=>OUT.paquets(c,s.x-4*k,s.y+b.dy-124*k,T-t,w*k,n+b.i),sol=(t,x,n)=>G4.poudre(c,s.x+x*k,s.y+b.dy+2,T-t,34,18,n+b.i,.8);
  for(const q of b.c){if(q.k==='gel'){const f=Math.max(q.t0,(q.ne||-9)+.2)+.13;sol(f,-62,11);G4.bris(c,s.x-60*k,s.y+b.dy-2,T-f,9,90,211+b.i,.5);ep(f+.02,50,31);ep(q.th+.06,46,32)}
   if(q.k==='lance'){const l=q.th-vol(b,q);ep(l+.2,56,41);sol(l+.24,-14,42)}if(q.k==='pages')ep(q.th-.38,50,51);
   if(q.k==='boule'){const r=q.th-P1T.roule;sol(r+.1,-20,61);ep(r+.12,58,62)}if(q.k==='mur'){ep(q.t0+.3,54,71);ep(q.t0+.8,58,72);sol(q.t0-.08,-46,73)}}
  if(b.tc!=null){ep(b.tc+.02,60,81);ep(b.tc+.4,46,82);if(!b.bar)sol(b.tc+.86,0,83)}
  if(b.role==='ult'&&S.f.ult)for(const q of S.f.ult.q){ep(q.th-P1T.ult.vol+.12,60,91+q.n);sol(q.th-P1T.ult.vol+.13,-48,95)}})}};
return G1})();
