/* ---------- FORET : la forêt se referme de phase en phase (planche docs/planches/src-c3-spectacle, validée le 25 déc. 2026) ----------
   g vient de LIEU (12-lieu.js) : 0 = la clairière, 1 = phase II, 2 = phase III. Tout pousse des bords vers le milieu ; la place des combattants reste libre ; la lune est la dernière ouverture.
   Ce qui ne pousse pas est cuit en deux calques : le fond, derrière la tour (en petit, il est dans la brume), et l'avant. Ce qui pousse est peint en direct, le temps de sa pousse. ---------- */
const FORET_T={vent:[1.5,2.5,5],fond:.6,penche:0};   /* vent : balancement du bout des branches (px) par plan ; fond : finesse du calque du fond ; penche : balancement du calque de l'avant */
const FORET=(()=>{
const {HZ:hz,sm,w,lp:mel}=LB.grands,TAU_=Math.PI*2;
/* une branche qui pousse : le début de sa course, le bout toujours effilé */
const crois=(K,g)=>{if(g>=1)return K;const n=(K.length-1)*g,i=Math.floor(n),f=n-i,R=K.slice(0,i+1).map(p=>p.slice());if(i<K.length-1){const a=K[i],b=K[i+1];R.push([mel(a[0],b[0],f),mel(a[1],b[1],f),0])}const m=R.length;return m<2?null:R.map((p,j)=>[p[0],p[1],Math.max(.8,p[2]*(.35+.65*g)*(j===m-1?.12:Math.min(1,.35+(m-1-j)*.4)))])};
/* le vent et le poids : le bout bouge, le pied non */
const vent=(K,t,a,sd)=>K.map((p,i)=>{const q=i/(K.length-1);return[p[0]+a*q*q*Math.sin(t*.8+sd+q),p[1]+a*.6*q*q*Math.sin(t*1.1+sd*2),p[2]]});
/* [phase où ça pousse, retard, plan (0 brume, 1 bois, 2 proche), points x y largeur] */
const B6=[
 /* phase II : les bords s'inclinent */
 [1,0,2,[[-40,560,96],[-6,420,74],[4,270,62],[34,130,52],[104,30,40],[210,-30,26]]],
 [1,.18,2,[[18,210,34],[70,150,28],[150,118,20],[226,122,12],[286,146,3]]],
 [1,.3,2,[[60,96,26],[150,60,20],[250,58,13],[330,84,3]]],
 [1,.05,2,[[1010,570,104],[966,430,80],[958,280,66],[936,150,54],[880,52,42],[790,-20,28]]],
 [1,.22,2,[[950,240,36],[906,176,28],[850,150,18],[800,158,10],[764,182,2.5]]],
 [1,.34,2,[[900,86,28],[830,64,20],[740,70,13],[668,98,3]]],
 [1,.1,1,[[-30,470,30],[40,432,26],[96,392,22],[130,408,17],[150,446,13],[158,476,7]]],
 [1,.25,1,[[990,476,32],[946,424,27],[900,404,20],[868,428,14],[856,466,7]]],
 [1,.12,0,[[296,440,24],[300,330,20],[288,210,17],[310,90,14],[300,-20,11]]],
 [1,.2,0,[[600,440,20],[606,320,17],[596,200,14],[612,80,12],[604,-20,9]]],
 /* phase III : elles se rejoignent au-dessus, un anneau autour de la lune */
 [2,0,2,[[70,40,44],[190,4,38],[330,14,32],[460,50,26],[560,120,20],[588,200,14],[580,270,3]]],
 [2,.12,2,[[930,130,46],[916,40,38],[850,16,30],[740,22,24],[640,56,18],[580,110,10],[548,170,2.5]]],
 [2,.24,2,[[940,250,34],[884,300,28],[836,322,18],[790,318,10],[752,300,2.5]]],
 [2,.2,2,[[16,300,38],[82,252,30],[150,236,22],[216,250,14],[262,282,3]]],
 [2,.3,2,[[250,22,26],[300,80,20],[330,150,14],[322,214,8],[300,262,2.5]]],
 [2,.05,1,[[306,464,28],[336,384,24],[392,318,20],[448,284,17],[508,250,14],[540,196,10],[520,138,3]]],
 [2,.18,1,[[566,452,26],[556,392,22],[512,350,18],[452,336,15],[398,300,12],[374,240,8],[392,186,3]]],
 [2,.1,0,[[356,440,26],[362,320,22],[352,200,18],[372,80,15],[366,-20,12]]],
 [2,.15,0,[[542,440,20],[536,320,17],[548,200,14],[534,80,11],[540,-20,9]]],
 [2,.22,0,[[860,440,26],[868,320,22],[854,200,18],[872,80,15],[866,-20,12]]],
 [2,.28,0,[[232,440,22],[226,320,18],[240,200,15],[228,80,12],[234,-20,9]]],
 [2,.1,1,[[-20,500,34],[60,452,30],[150,446,24],[214,462,16],[262,474,4]]],
 [2,.2,1,[[1000,520,40],[930,470,32],[850,458,22],[780,466,13],[720,476,3]]]];
/* feuillages qui descendent : [phase, x, y, rx, ry, retard] */
const T6=[[1,-10,20,150,70,.4],[1,980,10,150,74,.45],[2,150,-6,170,66,.35],[2,330,-26,150,64,.45],[2,500,-20,140,70,.5],[2,930,40,130,96,.4],[2,20,90,110,90,.45],[2,846,-34,120,60,.55]];
/* troncs lointains de la trouée, au milieu : ceux-là tombent sous les coups, ils ne poussent pas */
/* les membres qui partent d'un tronc : peints avant lui, leur départ est sous son écorce */
const ATT=new Set([1,2,4,5,10,11,12,13,14]),PIED=new Set([6,7]),DOS=[...B6.keys()].reverse();
const ROMPU=new Set([9,18,19]);
const qB=(i,g)=>{const [n,r]=B6[i];return ROMPU.has(i)?0:sm(w(g-n+1,r,Math.min(1,r+.62)))},qT=(i,g)=>sm(w(g-T6[i][0]+1,T6[i][5],1));
let IM={};LB.mem.set('c3-foret',{uses:['p1','p2','p3','outro'],free(){for(const k in IM)LB.mem.zero(IM[k]);IM={}}});LB.mem.onLost(()=>{IM={}});
function branche(c,C,F,i,q,t){const [,,p,K]=B6[i],T=[C.wB,C.mid,C.fg][p],L=crois(vent(K,t,K[0][1]>=430?0:FORET_T.vent[p],i),q);if(!L)return;c.save();if(!p)c.globalAlpha=Math.min(1,q*2)*.9;if(ATT.has(i))L[0][2]*=1.3;
  /* un bras n'est pas un tuyau : il se noue, dévie à chaque nœud, et finit en fourche de rameaux */if(p&&L.length>3)for(let k=1;k<L.length-1;k++){const w_=L[k][2];L[k][2]*=.9+.28*hz(i,k+4);L[k][1]+=(hz(k,i+7)-.5)*w_*.34}
  if(p&&q>.6&&K[K.length-1][2]<5&&!PIED.has(i)){const n=L.length-1,a=L[n-1],b=L[n],an=Math.atan2(b[1]-a[1],b[0]-a[0]),d=Math.hypot(b[0]-a[0],b[1]-a[1]),l=w(q,.6,1);for(const [u,v,g] of [[.12,-.75,.62],[.45,.7,.5],[.7,-.5,.42],[.9,.42,.3]]){const x=mel(a[0],b[0],u),y=mel(a[1],b[1],u),e=mel(a[2],b[2],u)*.5,D=d*g*l*(.8+.5*hz(i,u*10));F.bois(c,[[x,y,e],[x+Math.cos(an+v)*D*.5,y+Math.sin(an+v)*D*.5,e*.5],[x+Math.cos(an+v*.55)*D,y+Math.sin(an+v*.55)*D,.7]],8,T,{seed:i+u*10,rim:.35,fon:.3,vei:0,w:.9})}}
  /* ce qui part de la branche se peint avant elle : sa base est sous l'écorce. Moignons rompus, au bois arraché, et longs rameaux morts */
  if(p&&q>.5&&K[0][2]>24)for(let k=1;k<L.length-1;k++){const s=(k+i)%2?1:-1,a=L[k],b=L[k+1],an=Math.atan2(b[1]-a[1],b[0]-a[0])+s*(.8+.5*hz(i,k)),l=(16+24*hz(k,i))*w(q,.5,1)*(p===2?1.2:.8),R=a[2]*.42,at=(d,v)=>[a[0]+Math.cos(an+(v||0))*(R+d),a[1]+Math.sin(an+(v||0))*(R+d)],e=Math.min(12,a[2]*.3);
    if((k*5+i*3)%4<2){const d=l*.42,B=at(d);F.bois(c,[[a[0],a[1],e*1.9],[...at(1),e*1.35],[...B,e]],10,T,{seed:i*9+k,rim:0,vei:3});c.save();c.translate(B[0],B[1]);c.rotate(an+Math.PI/2);F.pi.cassure(c,0,0,e*.92,i*9+k,1,T,1);c.restore()}
    else{F.bois(c,[[a[0],a[1],e*1.2],[...at(1),e*.8],[...at(l*.6,s*.06),e*.45],[...at(l*1.25,s*.2),e*.22],[...at(l*1.7,s*.16),.8]],10,T,{seed:i*9+k,rim:.4,fon:.3,vei:0,w:1});const m=at(l*.6,s*.06);F.bois(c,[[...m,e*.36],[m[0]+Math.cos(an-s*.7)*l*.35,m[1]+Math.sin(an-s*.7)*l*.35,e*.2],[m[0]+Math.cos(an-s*.95)*l*.7,m[1]+Math.sin(an-s*.95)*l*.7,.7]],8,T,{rim:0,vei:0})}}
  /* le pied est dans la terre : le fût s'évase lui-même vers le sol (une seule silhouette), ombre dessous, racines épaisses qui s'enfoncent, terre par-dessus */const SOL=K[0][1]>=430&&K[0][1]<=530&&!PIED.has(i)&&q>.5,x0=K[0][0],y0=K[0][1],R0=K[0][2]*.95;
  if(SOL){c.fillStyle=C.omb;c.beginPath();c.ellipse(x0,y0+5,R0*2.3,R0*.3,0,0,TAU_);c.fill();L[0]=[L[0][0],L[0][1]+9,L[0][2]*1.8];L[1]=[L[1][0],L[1][1],L[1][2]*1.22]}
  F.bois(c,L,p===2?18:14,T,{seed:300+i*7,rim:[.3,.45,.6][p],vei:[4,8,16][p],w:[1,1.2,1.6][p],fon:p&&ATT.has(i)?.1:0});
  if(SOL){const D=Math.max(.5,R0/16),rt=(sg,a,b,l)=>[[x0+sg*R0*.55,y0-R0*2.4*a,2],[x0+sg*R0*.8,y0-R0*1.1*a,R0*.5*b],[x0+sg*R0*(1+.5*l),y0-R0*.1,R0*.62*b],[x0+sg*R0*(1.35+.8*l),y0+R0*.3,R0*.42*b],[x0+sg*R0*(1.75+1.0*l),y0+R0*.5,R0*.28*b]];
    F.pi.racines(c,[rt(-1,1,1,.45),rt(1,.9,.9,.8),rt(-.35,.7,.75,.35),rt(.55,.6,.6,.3)],T,i*13+5,{rim:[.3,.45,.6][p],w:1.3,nu:1});
    /* la terre recouvre la coupe et le bout des racines : profil bas et irrégulier qui remonte entre les racines et les laisse voir ailleurs, bords qui se perdent dans le sol, lumière du côté de la lune, ombre contre le bois */
    const ter=F.mix(C.terre,C.fg[0],.3),cl=F.mix(C.terre,C.fg[2]||C.fg[1],.25),N=26,xa=x0-2.2*R0,xb=x0+3.3*R0,top=[],yy=u=>{const x=xa+(xb-xa)*u,m=1-Math.abs(u-.5)*2,g=hz(i,Math.floor(u*N)+3)-.5;return[x,y0+R0*(.5-.62*m*m)+R0*.2*g+R0*.18*Math.sin(u*17+i)]};
    for(let k=0;k<=N;k++)top.push(yy(k/N));
    const bot=[];for(let k=0;k<=N;k++){const u=k/N,m=1-Math.abs(u-.5)*2,t=top[k];top[k]=t;bot.push([t[0],t[1]+R0*(.06+.5*Math.sqrt(m))])}
    c.save();c.beginPath();top.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));bot.slice().reverse().forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.clip();
    c.globalAlpha=.94;c.fillStyle=ter;c.fillRect(xa,y0-R0,xb-xa,R0*2.4);c.fillStyle=cl;c.globalAlpha=.5;for(let k=0;k<7;k++){const u=.12+.76*hz(i,k+40),q=yy(u);c.beginPath();c.ellipse(q[0]+R0*.3,q[1]+R0*.2,R0*(.35+.5*hz(i,k+50)),R0*.14,0,0,TAU_);c.fill()}
    c.globalAlpha=.55;c.fillStyle=C.omb;c.beginPath();c.ellipse(x0,y0+R0*.1,R0*1.5,R0*.28,0,0,TAU_);c.fill();c.restore();
    c.save();c.strokeStyle=cl;c.globalAlpha=.4;c.lineWidth=Math.max(1,R0*.07);c.lineCap='round';c.beginPath();top.forEach(([x,y],k)=>{if(k>N*.4&&k<N*.9)c.lineTo(x,y);else c.moveTo(x,y)});c.stroke();c.restore();
    if(p){for(const [dx,k] of[[-2.3,.5],[1.9,.6]])F.pi.mousse(c,x0+dx*R0,y0+R0*.35,R0*1.3,R0*.28,i*9+k*7,0);for(const [dx,z,n] of[[-1.6,.55,4],[-.2,.45,3],[1.3,.6,5],[2.4,.4,3]])F.touffeHerbe(c,x0+dx*R0,y0+R0*.55,z,i*7+dx*5,n)}}
  /* un nœud de bois ou deux, dans le fil du tronc */if(p===2&&q>.9&&K[0][2]>40)for(const k of[1,3]){const a=L[k],b=L[k+1];if(!b)continue;const z=a[2]*.1,u=.3+.3*hz(i,k+9);c.save();c.translate(mel(a[0],b[0],u)+a[2]*(hz(k,i)-.5)*.3,mel(a[1],b[1],u));c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2);F.noeud(c,0,0,z,z*1.5,T);c.restore()}
  /* le bras qui retombe est pris dans la terre : motte, ombre, herbe */if(PIED.has(i)&&q>.98){const e=L[L.length-1],m=F.mix(C.terre,C.fg[0],.55);c.fillStyle=C.omb;c.beginPath();c.ellipse(e[0]-4,e[1]+3,20,4,0,0,TAU_);c.fill();c.fillStyle=m;c.beginPath();c.moveTo(e[0]-15,e[1]+3);c.quadraticCurveTo(e[0]-9,e[1]-4,e[0]-2,e[1]-5);c.quadraticCurveTo(e[0]+8,e[1]-5,e[0]+16,e[1]+3);c.quadraticCurveTo(e[0],e[1]+6,e[0]-15,e[1]+3);c.fill();F.touffeHerbe(c,e[0]-9,e[1]+4,.55,i*11,5);F.touffeHerbe(c,e[0]+10,e[1]+4,.45,i*13,4)}
  c.restore()}
function feuillage(c,C,F,i,q,t,ph){const [,x,y,rx,ry]=T6[i],z=1.6,k=ph+'.'+i;LB.mem.use('c3-foret');const m=IM[k]||(IM[k]=(()=>{const e=LB.mem.watch(document.createElement('canvas'));e.width=(rx*2+80)*z;e.height=(ry*2+80)*z;const h=e.getContext('2d');h.scale(z,z);h.translate(rx+40-x,ry+40-y);F.touffe(h,x,y,rx,ry,500+i,C.lf,9,8,{c:.7});return e})()),W_=m.width/z,H_=m.height/z;
  c.save();c.translate(x+3*Math.sin(t*.7+i),y-(1-q)*(ry*2+60));c.rotate(.012*Math.sin(t*.9+i));c.drawImage(m,-W_/2,-H_/2,W_,H_);c.restore()}
/* la brume entre les plans : ce qui ferme la clairière est loin, puis près */
const brume=(c,C,a)=>{const G=c.createLinearGradient(0,250,0,450);G.addColorStop(0,'rgba('+C.brume+',0)');G.addColorStop(1,'rgba('+C.brume+','+a+')');c.fillStyle=G;c.fillRect(-300,250,1560,400)};
/* l'ombre du bois resserre l'image ; la lune reste l'ouverture */
let MQ=false;   /* en masque (silhouette du décor, 13-decor.js snapG) : ni brume ni ombre, seulement le bois */
const ombre=(c,g)=>{if(MQ)return;const n=.42*sm(g-1)+.14*Math.min(1,g),G=c.createRadialGradient(640,270,190,560,270,640);G.addColorStop(0,'rgba(3,12,20,0)');G.addColorStop(1,'rgba(3,12,20,'+n*1.5+')');c.fillStyle=G;c.fillRect(-300,-300,1560,1140)};
/* les éléments d'un plan, à l'ouverture g. n0 : seulement ceux qui poussent après la phase n0 */
function peint(c,C,F,pl,g,t,ph,n0){DOS.forEach(i=>{const b=B6[i];if(b[2]!==pl||b[0]<=n0)return;const q=qB(i,g);if(q>.01)branche(c,C,F,i,q,t)});
  if(pl===2)T6.forEach((b,i)=>{if(b[0]<=n0)return;const q=qT(i,g);if(q>.01)feuillage(c,C,F,i,q,t,ph)})}
/* les bandes en x où la forêt b peint quelque chose, plans pl : on ne cuit et ne pose que celles-là, le milieu de la clairière est vide */
const BA={},bandes=(b,pl)=>BA[b+'|'+pl]||(BA[b+'|'+pl]=(()=>{const I=[],R=[];B6.forEach(([,,p,K],i)=>{if(!pl.includes(p)||qB(i,b)<=.01)return;const m=p&&K[0][2]>24?62:16;I.push([Math.min(...K.map(k=>k[0]-k[2]/2))-m,Math.max(...K.map(k=>k[0]+k[2]/2))+m])});
  if(pl.includes(2))T6.forEach(([,x,,rx],i)=>{if(qT(i,b)>.01)I.push([x-rx-60,x+rx+60])});
  I.sort((p,q)=>p[0]-q[0]).forEach(q=>{const d=R[R.length-1];if(d&&q[0]<d[1]+24)d[1]=Math.max(d[1],q[1]);else R.push(q.slice())});return R.map(([x0,x1])=>[Math.max(-LB.ailes.X,Math.floor(x0)),Math.min(960+LB.ailes.X,Math.ceil(x1))])})());
/* la brume sur le bois cuit seulement : celle du lieu se peint derrière, en direct */
const embrume=(c,C,a)=>{c.save();c.globalCompositeOperation='source-atop';brume(c,C,a);c.restore()};
/* ce qui est cuit : tout quand rien ne pousse ; pendant une pousse, la forêt de la phase II si elle est déjà là ; sinon rien (null) */
const base=e=>e.ga===e.gb?e.g:e.g>=1?1:null,rien=e=>e.ga===e.gb&&!(e.g>0);
/* o : tuile (un calque étroit), pose, garde, F (repère du décor), t, ph, e (état du lieu) */
function fond(c,o){const e=o.e;if(rien(e))return;const u=FORET_T.fond,G={u:o.F.u*u,off:o.F.off*u,net:false},b=base(e);DV.pieces(o.ph,(C,F)=>{
  if(b!=null){bandes(b,[0]).forEach(([x0,x1],i)=>o.pose(o.tuile('f0.'+b+'_'+i,x0,-30,x1,452,q=>peint(q,C,F,0,b,0,o.ph,0),G),G));if(e.ga===e.gb)o.garde('f0.',b)}
  if(e.ga!==e.gb)peint(c,C,F,0,e.g,o.t,o.ph,b||0);brume(c,C,.3*Math.min(1,e.g))})}
function devant(c,o){const e=o.e;if(rien(e))return;const b=base(e),s=FORET_T.penche*Math.sin(o.t*.8),a=.22*Math.min(1,e.g);DV.pieces(o.ph,(C,F)=>{
  if(b!=null){if(!MQ)brume(c,C,a);c.save();c.transform(1,0,-s,1,480*s,0);const G=Object.assign({},o.F,{net:false});bandes(b,[1,2]).forEach(([x0,x1],i)=>o.pose(o.tuile('f1.'+b+'_'+i,x0,-30,x1,H,q=>{peint(q,C,F,1,b,0,o.ph,0);embrume(q,C,a);peint(q,C,F,2,b,0,o.ph,0)},o.F),G));c.restore();if(e.ga===e.gb)o.garde('f1.',b)}
  if(e.ga!==e.gb){peint(c,C,F,1,e.g,o.t,o.ph,b||0);if(b==null&&!MQ)brume(c,C,a);peint(c,C,F,2,e.g,o.t,o.ph,b||0)}ombre(c,e.g)})}
/* les seuls bords, sans la lune ni l'ombre : on recule dans le bois à la fin du film (80-cine-spectacle.js) */
const cadre=(c,ph,t)=>DV.pieces(ph,(C,F)=>{DOS.forEach(i=>{const b=B6[i];if(b[2]===2&&!(i>9&&i!==13))branche(c,C,F,i,1,t)});T6.forEach((_t,i)=>feuillage(c,C,F,i,1,t,ph))});
return{fond,devant,cadre,hz,crois,masque:v=>{MQ=v}}})();
/* ---------- ARBRES : en Difficile, de vrais arbres en plus, un au départ puis un à chaque rage (planche src-c3-spectacle, scène 7, validée le 25 déc. 2026) ----------
   Sur les côtés et derrière la tour, jamais entre le Veilleur et le boss. et : étape où il pousse (LIEU.E.ar : 1 au départ, 2 rage 1 des Égarés, 3 phase II, 4 et 5 ses rages, 6 phase III, 7 rage de la souche, 8 rage du Cerf).
   plan : 0 dans le bois, derrière la tour ; 1 au bord du chemin, sur le plan de l'arbre du hibou. Un arbre poussé est cuit, un calque chacun ; celui qui pousse est peint en direct. ---------- */
/* pied, largeur, penche, graine, cime */
const DIFF_ARBRES=[
 {x:334,y:447,w:25,pen:.05,plan:1,sd:711,et:1,cime:-24,lan:1},
 {x:128,y:445,w:24,pen:-.08,plan:1,sd:723,et:2,cime:-30},
 {x:52,y:450,w:33,pen:.1,plan:1,sd:737,et:3,cime:-40},
 {x:196,y:439,w:19,pen:.05,plan:0,sd:741,et:4,cime:-24},
 {x:376,y:438,w:19,pen:-.06,plan:0,sd:759,et:5,cime:-24},
 {x:842,y:438,w:21,pen:-.05,plan:0,sd:763,et:6,cime:-24},
 {x:546,y:438,w:19,pen:.05,plan:0,sd:777,et:7,cime:-24},
 {x:92,y:441,w:20,pen:.12,plan:0,sd:781,et:8,cime:-24}];
const ARBRES=(()=>{
const {HZ:hz,sm:lis,eo:vif,w:fen}=LB.grands;
/* ses membres, du pied vers les bouts : [retard, points] ; même construction que l'arbre du hibou : fût qui s'évase, nœuds, trois racines, branches qui montent */
const membres=A=>A.L||(A.L=(()=>{const {x,y,w,pen,sd,cime}=A,h=y-cime,L=[],F=[],cx=u=>x+pen*h*u*.35+Math.sin(u*5+sd)*w*.3;
  for(let i=0;i<=8;i++){const u=i/8;F.push([cx(u),y-h*u,w*(1.02-.3*u+(u<.14?Math.pow(1-u/.14,2)*.8:0))])}L.push([0,F,16,9,1.5]);
  for(let i=0;i<5;i++){const u=.4+.12*i+.05*hz(i,sd),s=(i+sd)%2?1:-1,l=w*(2.6+2.2*hz(i,sd+1))*(1-.25*(u-.4)),X=cx(u),Y=y-h*u;L.push([.25+u*.5,[[X,Y+w*.3,w*.42],[X+s*l*.42,Y-l*.1,w*.29],[X+s*l*.78,Y-l*.4,w*.17],[X+s*l,Y-l*.78,w*.05]],9,2,1]);L.push([.4+u*.5,[[X+s*l*.42,Y-l*.1,w*.18],[X+s*l*.66,Y-l*.06,w*.11],[X+s*l*.88,Y-l*.2,w*.03]],6,0,.8])}
  [[-1,1],[1,.95],[.35,.6]].forEach(([s,k],i)=>{const l=w*1.7*k;L.push([.02,[[x+s*w*.2,y-w*1.5*k,w*.36],[x+s*w*.55,y-w*.45*k,w*.36],[x+s*(w*.5+l*.55),y+2,w*.25],[x+s*(w*.45+l),y+5,w*.06]],8,2,1])});return L})());
const arbre=(c,C,F,A,q)=>{const T=A.plan?C.mid:C.wB,k=A.plan?1:.7;c.save();
  membres(A).forEach(([r,K,n,v,w],i)=>{const e=lis(fen(q,r*.7,Math.min(1,r*.7+(i?.3:.8))));if(e<=.01)return;const L=FORET.crois(K,e);if(L)F.bois(c,L,n,T,{seed:A.sd+i,rim:(i?.45:.7)*k,vei:v*k,w})});
  /* la lanterne éclaire celui qui est au bord du chemin */if(A.lan){const P=membres(A)[0][1];c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0]-p[2]/2,p[1]):c.moveTo(p[0]-p[2]/2,p[1]));P.slice().reverse().forEach(p=>c.lineTo(p[0]+p[2]/2,p[1]));c.closePath();c.clip();const G=c.createRadialGradient(300,338,8,300,338,125);G.addColorStop(0,'rgba(255,186,96,.5)');G.addColorStop(.5,'rgba(255,176,92,.24)');G.addColorStop(1,'rgba(255,170,90,0)');c.globalAlpha=lis(q);c.fillStyle=G;c.fillRect(170,200,270,260)}
  c.restore()};
/* les arbres d'un plan ; o : comme FORET */
function plan(c,o,pl){const e=o.e;if(!e.ar)return;DV.pieces(o.ph,(C,F)=>{for(const A of DIFF_ARBRES){if(A.plan!==pl||A.et>e.ar)continue;if(A.et===1&&e.arbre){CF3.arbre(c);continue}const v=A.et===e.ar?e.arA:99;
  if(v<LIEU.T.arbre){if(v>0)arbre(c,C,F,A,vif(v/LIEU.T.arbre));continue}
  const u=pl?1:FORET_T.fond,G=pl?o.F:{u:o.F.u*u,off:o.F.off*u,net:false},l=A.w*5.6;o.pose(o.tuile('ar'+A.et,A.x-l,-30,A.x+l,A.y+10,q=>arbre(q,C,F,A,1),G),G)}})}
return{plan}})();
