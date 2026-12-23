/* ---------- la défaite du chef (phase II). Vit dans D2 (38-p2-render) : CH, RAM, EG, TRZ. u : temps depuis le contre, la foudre tombe à BIG.hit.
   Les trois ronces cèdent l'une après l'autre, du haut vers le bas ; chaque égaré tombe de sa place, ses jambes touchent, il se couche ou s'assoit ; la souche s'enfonce, le chef descend avec elle.
   Il finit au même endroit et dans la même pose qu'aujourd'hui (la phase III repart de là). ---------- */
const FIN2=(()=>{
const {mix,sm,cl}=EG,ein=x=>{x=cl(x);return x*x},w=(u,a,b)=>cl((u-a)/(b-a)),K=RAM.kit,Me={on:false,dur:12.8};
const CUT=[3.72,2.4,1.95],G=480,GR=860;
/* a : lâché, d : sa place au sol [x, y, taille, pose], ordre de dessin par y */
const EGF=[{a:3.78,d:[448,484,.88,'couche']},{a:3.86,d:[966,492,.88,'couche']},{a:2.62,d:[536,464,.84,'assis']},{a:2.78,d:[912,472,.84,'couche']},{a:3.92,d:[868,460,.8,'assis']},{a:2.36,d:[488,466,.74,'couche']},{a:2.5,d:[962,460,.74,'assis']},{a:2.02,d:[934,497,.68,'couche']},{a:2.16,d:[548,497,.68,'couche']}];
const posture=(E,z,q)=>{const p=E.p,lev=1-z,o={couche:0,assis:0,pend:mix(p.pend||0,1,q)*lev,pit:mix(p.pit||1.12,1.12,q),bow:(p.bow||0)*(1-q),reach:(p.reach||0)*(1-q)};o[E.F.d[3]]=z;return o};
RAM.EGT.forEach((E,i)=>{E.F=EGF[i]});
const base=(E,o)=>EG.ceinture(Object.assign({k:E.k,mir:E.m,t:0,calme:0},o));
/* où est sa ceinture, et dans quelle pose : chute libre tant que ses pieds n'ont pas touché, puis il plie */
function chute(i,u){const E=RAM.EGT[i],F=E.F,[x1,y1,s1]=E.a,[x0,y0,s0]=F.d,v=u-F.a,q=sm(v/.16),P1_=posture(E,0,0),b1=base(E,P1_),A=[x1+b1[0]*s1,y1+b1[1]*s1],pb=base(E,posture(E,0,1))[1];
  if(v<=0){const tr=u>BIG.hit?Math.sin(u*47+i*2)*1.6*sm((u-BIG.hit)/.1):0;return{x:A[0]+tr,y:A[1],s:s1,o:P1_,v:0,z:0,sol:y0}}
  /* contact : les pieds (pose pendue) arrivent au sol */const hc=y0+pb*s0*.86-A[1],tc=F.tc!=null?F.tc:(F.tc=Math.sqrt(2*Math.max(6,hc)/GR)),z=cl((v-tc*.92)/(F.d[3]==='assis'?.36:.44)),zz=z*z*(1.9-.9*z),o=posture(E,zz,q),b=base(E,o),s=mix(s1,s0,sm(v/(tc+.3))),r=v-tc*.92-(F.d[3]==='assis'?.36:.44),reb=r>0&&r<.3?Math.sin(r/.3*Math.PI)*4*s0:0;
  const X1=x0+b[0]*s,yl=A[1]+GR*v*v/2,ys=y0+b[1]*s-reb,ex=w(v,0,tc+.42),x=mix(A[0],X1,ex*(1.6-.6*ex));
  return{x,y:Math.min(yl,ys),s,o,v,z:zz,r,sol:y0,tc}}
function eg(i,u,t){const E=RAM.EGT[i],p=chute(i,u),dort=sm((p.r==null?-1:p.r)-.5),so=dort*(.5+.5*Math.sin(u*(1.5+i*.07)+i*1.9)),air=p.v>0?1-p.z:0;
  const h=E.h==null?.0:E.h;HZ=h;const g=cl(1-(p.sol-p.y-60*p.s)/140);HZ=0;if(p.v>0)el(p.x+(E.m?12:-12)*p.z,p.sol+3,(34+40*p.z)*p.s,(6+3*p.z)*p.s,'rgba(3,5,2,'+.46*g+')');HZ=h;
  const o=Object.assign({id:'c'+i,k:E.k,mir:E.m,anc:1,t,mouth:p.v>0?mix(.95,.15,sm(p.v/1.4)):.5,rage:0,spk:.62,eyes:p.v>0?1-sm((p.v-.1)/1.1):1,swing:.3*Math.sin(p.v*9+i)*air,swB:p.v>0?(-1.5*sm(p.v/.2)*air+.2*Math.sin(p.v*11)*air)*(E.m?1:1):.1+.07*Math.sin(t*1.5+i),swJ:p.v>0?.5*Math.sin(p.v*8+i*2)*air:.05,calme:0,gon:5*so,dort:sm((p.v-.55)/.5)},p.o);
  X.save();X.translate(p.x,p.y);X.scale(p.s,p.s);EG.egare(o);X.restore();HZ=0}
/* ronce rompue : elle claque en arrière, puis tombe point par point et reste au sol */
const bw=i=>q=>(16.5-i*1.6)*(.45+.6*Math.sin(cl(q)*Math.PI*.94+.1))*Math.min(1,.14+q*9,.14+(1-q)*9);
function ronce(i,u){const P=RAM.bindPts(i),v=u-CUT[i];if(v<0)return false;const sol=[484,478,474][i];for(const sd of[0,1]){const H=sd?P.slice(8).reverse():P.slice(0,9),n=H.length-1,dir=sd?1:-1,L=H.map((p,j)=>{const q=j/n,dl=.2*(1-q),a=Math.max(0,v-dl),y1=sol-3-Math.abs(Math.sin(j*2.1+i))*7,fy=p[1]+GR*.8*a*a/2-90*Math.sin(cl(v/.3)*Math.PI)*q*q,x=p[0]+dir*(1-Math.exp(-v*4))*(26+34*q+18*i)+Math.sin(v*17-j*.7)*7*Math.exp(-v*4)*q;return[x,Math.min(y1,fy)]});
    const g=1-Math.pow(cl((v-1.1)/1.5),1.5);if(g<=.04)continue;RAM.rz(X,RAM.k2.sub(K.spl(L,3),g),0,0,{w:q=>bw(i)(sd?1-q*g/2:q*g/2)*(q>.9?(1-q)*7+.3:1)*(.45+.55*g),epi:1,pas:5,le:13*g,sd:i})}return true}
/* ---- le chef. Temps forts ---- */
const Q={rug:2.3,plante:3.02,lache:3.8,sol:4.52,leve:5.0,pas1:[5.62,6.06],pas2:[6.2,6.68],arme:7.2,perd:7.6,genou:8.12,bat:[8.95,9.8],tete:[10.2,10.62],sous:10.7};
/* la souche : elle se cabre quand il y plante son bâton, puis s'effondre d'un coup, en le jetant de l'autre côté */
const souche=u=>u<Q.lache?1:1-Math.pow(w(u,Q.lache,Q.lache+.62),1.5),pris=u=>1-w(u,Q.lache,Q.lache+.14),fall=u=>1-pris(u),drop=()=>0;
const place=u=>{const v=w(u,Q.lache,Q.sol),T=Q.sol-Q.lache,d=v*T,y=372-(102+(-1)*0)*0,vy=-105,g=2*(102-vy*T)/(T*T);
  const x=u<Q.lache?CXc:mix(mix(CXc,800,v*(1.25-.25*v)),700,.5*sm(w(u,Q.pas1[0],Q.pas1[1]+.06))+.5*sm(w(u,Q.pas2[0],Q.pas2[1]+.06)));
  return{x,y:u<Q.lache?372-3*bmp(u-Q.plante,.05,.3)*-2:u<Q.sol?372+vy*d+g*d*d/2:GY,s:mix(.82,1,sm(v))}};
/* poses : repère au sol, y vers le haut négatif. bât : angle, dn : longueur sous la main */
/* même coude des deux côtés du geste : le bras du fond ne se retourne pas */
const STAG=Object.assign({},PO.stagger,{eF:[60,-170]});
const mP=P=>{const o=Object.assign({},IDLE,{dn:150,pl:0,gd:0},P);return mk(o)};
const G_=(P,o)=>mP(Object.assign({},P,o));
const RUGIT=mP({hip:[6,-158],lean:-.2,eNG:[-92,-262],hNG:[-140,-306],eFG:[104,-246],hFG:[150,-306],sa:-2.25,hd:-.5,jaw:1,cape:1,dn:140}),
 ARMEH=mP({hip:[4,-162],lean:-.06,eNG:[-96,-286],hNG:[-82,-350],eFG:[84,-290],hFG:[30,-352],sa:-1.62,hd:-.25,jaw:.8,cape:.6,dn:150}),
 PLANTE=mP({hip:[-10,-112],lean:.52,eNG:[-128,-190],hNG:[-104,-140],eFG:[24,-150],hFG:[-52,-176],sa:-1.72,hd:.12,jaw:1,cape:1,dn:128}),
 JETE=mP({hip:[8,-150],lean:-.5,kN:[-66,-120],fN:[-74,-44],kF:[34,-116],fF:[74,-60],eNG:[0,-268],hNG:[-34,-326],eFG:[118,-232],hFG:[176,-262],sa:-2.0,hd:-.6,jaw:1,cape:1,dn:120}),
 AIR=mP({hip:[4,-140],lean:-.1,kN:[-52,-90],fN:[-56,-14],kF:[56,-92],fF:[84,-18],eNG:[-86,-216],hNG:[-104,-262],eFG:[116,-240],hFG:[142,-300],sa:-1.8,hd:-.1,jaw:.9,cape:1,dn:150}),
 CHOC_=mP({hip:[18,-66],lean:.74,kN:[-56,-62],fN:[-58,0],kF:[72,-26],fF:[104,0],eNG:[-104,-128],hNG:[-104,-86],eFG:[52,-66],hFG:[40,-8],sa:-1.62,hd:.42,jaw:.5,cape:.4,dn:88}),
 BAS=mP({hip:[16,-78],lean:.6,kN:[-54,-66],fN:[-58,0],kF:[70,-32],fF:[104,0],eNG:[-98,-134],hNG:[-104,-96],eFG:[54,-74],hFG:[44,-10],sa:-1.62,hd:-.12,jaw:.35,cape:.2,dn:97}),
 DEB=mP({hip:[2,-142],lean:.3,kN:[-44,-72],fN:[-52,0],kF:[40,-74],fF:[62,0],eNG:[-96,-196],hNG:[-108,-146],eFG:[70,-170],hFG:[52,-104],sa:-1.62,hd:-.1,jaw:.45,cape:.3,dn:147}),
 LEVE=mP({hip:[12,-156],lean:-.2,eNG:[-74,-292],hNG:[-34,-338],eFG:[116,-290],hFG:[70,-352],sa:-.2,hd:-.42,jaw:1,cape:.35,dn:120}),
 LACHE=mP({hip:[10,-146],lean:-.02,kN:[-44,-72],kF:[42,-72],eNG:[-78,-276],hNG:[-70,-322],eFG:[98,-250],hFG:[70,-300],sa:-.75,hd:-.05,jaw:.5,cape:.15,dn:150}),
 GENOU=Object.assign({},PO.kneel,mk({hip:[14,-84],lean:.12,kN:[-42,-10],fN:[24,-2],kF:[42,-12],fF:[100,-2],kneel:1,eNG:[-86,-160],hNG:[-104,-150],eFG:[62,-120],hFG:[56,-52],hd:.1,jaw:.6,sa:-1.75}),{dn:149,cape:.15}),
 PENCHE=Object.assign({},PO.kneel,mk({hip:[12,-78],lean:.56,kN:[-42,-10],fN:[24,-2],kF:[42,-12],fF:[100,-2],kneel:1,eNG:[-104,-108],hNG:[-92,-68],eFG:[50,-84],hFG:[44,-26],hd:.42,jaw:.35,sa:-1.75}),{dn:66,cape:0}),
 TEND=Object.assign({},PO.kneel,mk({hip:[8,-80],lean:.6,kN:[-42,-10],fN:[24,-2],kF:[42,-12],fF:[100,-2],kneel:1,eNG:[-108,-100],hNG:[-164,-66],eFG:[44,-78],hFG:[26,-10],hd:-.12,jaw:.45,sa:-1.75}),{dn:66,cape:.1}),
 FIN_K=Object.assign({},PO.kneel,{dn:66,cape:0});
/* élans : 0 doux, 1 chute, 2 coup sec */
const EA=[sm,x=>Math.pow(cl(x),2.1),x=>1-Math.pow(1-cl(x),2.6)];
const CLE=[[1.25,Object.assign({},IDLE,{dn:150}),0],[1.5,Object.assign({},STAG,{dn:150}),2],[1.95,Object.assign({},STAG,{dn:150}),0],[Q.rug,RUGIT,2],[2.62,RUGIT,0],[2.86,ARMEH,0],[Q.plante,PLANTE,1],[3.68,PLANTE,0],[Q.lache,PLANTE,0],[3.98,JETE,2],[4.4,AIR,0],[Q.sol+.05,CHOC_,1],[4.86,CHOC_,0],[5.2,BAS,0],[5.7,DEB,0],[6.76,DEB,0],[Q.arme,LEVE,0],[Q.perd,LEVE,0],[7.8,LACHE,0],[Q.genou,GENOU,1],[8.4,PENCHE,1],[8.52,PENCHE,0],[Q.bat[0],PENCHE,0],[9.45,TEND,0],[Q.tete[0],TEND,0],[Q.tete[1],FIN_K,1],[20,FIN_K,0]];
function chef(u,Bt){const H=BIG.hit;if(u<H){const P=Object.assign({},IDLE,{dn:150});P.jaw=.2+.5*Bt;P.rg=.25;return P}
  let n=1;while(CLE[n][0]<u)n++;const A=CLE[n-1],B=CLE[n],P=lp(A[1],B[1],EA[B[2]](w(u,A[0],B[0])));
  /* tremblements : l'effort sur la souche, puis bras levés quand la sève le quitte */
  const tr=sm(w(u,Q.plante,3.3))*(1-w(u,Q.lache,Q.lache+.05))+1.3*sm(w(u,Q.arme,Q.arme+.1))*(1-w(u,Q.perd,Q.perd+.1));if(tr>0){P.hip=[P.hip[0]+Math.sin(u*71)*1.8*tr,P.hip[1]-6*tr*w(u,3.2,3.7)+Math.sin(u*53)*1.2*tr];P.lean+=Math.sin(u*63)*.012*tr;P.hd+=Math.sin(u*47)*.03*tr}
  /* les pas : le pied posé ne glisse pas, l'autre se soulève ; la jambe du fond traîne */
  if(u>Q.sol&&u<7.7){const x=place(u).x,p1=w(u,...Q.pas1),p2=w(u,...Q.pas2),fr=sm(w(u,5.2,5.7)),nx=mix(742,652,sm(p1)),fx=mix(mix(904,862,fr),758,sm(p2));P.fN=[nx-x,-20*Math.sin(p1*Math.PI)];P.fF=[fx-x,-7*Math.sin(p2*Math.PI)];
    if(u>5.2){P.kN=[mix(P.kN[0],(P.fN[0]+P.hip[0])/2-22,fr),mix(P.kN[1],-74-8*Math.sin(p1*Math.PI),fr)];P.kF=[mix(P.kF[0],(P.fF[0]+P.hip[0])/2-10,fr),mix(P.kF[1],-74,fr)]}
    const pas=Math.sin(p1*Math.PI)+Math.sin(p2*Math.PI);P.hip=[P.hip[0]-6*pas,P.hip[1]+7*(bmp(u-Q.pas1[1],.04,.3)+bmp(u-Q.pas2[1],.04,.3))];P.lean+=.07*pas}
  /* le bâton suit le sol tant qu'il s'y appuie : debout, en marche, à genoux ; la main ne le quitte pas */
  const ap=Math.max(sm(w(u,Q.sol,Q.sol+.08))*(1-sm(w(u,6.72,6.95))),Math.pow(w(u,7.8,Q.genou),2));
  if(ap>0&&u<Q.bat[0]){const x=place(u).x,b1=mix(692,602,sm(w(u,Q.pas1[0]+.12,Q.pas1[1]+.1)))-x,k=u>7.7,F=[k?-80:b1,-3],h=CH.toG(P,P.hN),dx=h[0]-F[0],dy=h[1]-F[1],a=Math.atan2(dy,dx),d=Math.hypot(dx,dy);P.sa=mix(P.sa,a,ap);P.dn=mix(P.dn,d,ap)}
  /* les yeux et la sève : dernier éclat, puis plus rien */
  const E_=[[1.25,1],[1.6,.6],[2.3,1],[3.7,1],[4.1,.7],[4.6,.35],[5.2,.95],[7.2,1.15],[7.55,1.1],[7.66,.2],[7.74,.75],[7.86,.25],[8.1,.45],[9.3,.55],[9.9,.4],[10.6,.15],[20,.15]],R_=[[1.25,.5],[1.8,.15],[2.4,.5],[3.02,1],[3.6,1],[3.8,.1],[5,.1],[6.7,.35],[7.2,1],[7.55,1],[7.66,.1],[7.74,.7],[7.9,0],[20,0]],
    li=T=>{let m=1;while(T[m][0]<u)m++;return mix(T[m-1][1],T[m][1],w(u,T[m-1][0],T[m][0]))};P.eyes=li(E_);P.rg=li(R_);
  const so=sm(w(u,10.8,11.4))*Math.sin(u*1.9);P.lean+=.012*so;return P}
const seve=u=>sm(w(u,Q.plante-.04,Q.plante+.12))*(1-w(u,3.62,Q.lache));
/* son ombre reste au sol pendant la chute ; elle se resserre et fonce quand il approche */
function ombre(u){if(u<Q.lache||u>=Q.sol)return;const P=place(u),h=cl((GY-P.y)/200),k=sm(w(u,Q.lache,Q.lache+.2));el(P.x+6,GY+4,(120-34*h)*P.s,12-4*h,'rgba(0,0,0,'+(.5-.28*h)*k+')')}
const secousse=u=>bmp(u-BIG.hit,.03,.8)*10+CUT.reduce((a,c)=>a+bmp(u-c,.02,.25)*2.2,0)+2*sm(w(u,Q.rug,2.4))*(1-sm(w(u,2.55,2.75)))+bmp(u-Q.plante,.02,.35)*6+1.3*seve(u)+bmp(u-Q.lache,.02,.4)*6+bmp(u-Q.sol,.02,.6)*11+bmp(u-Q.pas1[1],.02,.25)*3+bmp(u-Q.pas2[1],.02,.25)*3+bmp(u-Q.genou,.02,.5)*9+bmp(u-Q.bat[1],.02,.25)*2.5+(u>Q.sous?1.5*sm(w(u,Q.sous,Q.sous+.4))*(1-w(u,Q.sous+1.4,Q.sous+1.9)):0);
/* le bâton lâché : il bascule sur son talon, puis dérape et tombe à plat, là où la phase III le reprend */
function baton(u,t){if(u<Q.bat[0])return;const q=w(u,...Q.bat),a0=-1.75,h=CH.toG(PENCHE,PENCHE.hN),v=u-Q.bat[1],a=mix(a0,-Math.PI+.02,Math.pow(q,2.4))+(v>0&&v<.3?.035*Math.sin(v/.3*Math.PI):0),k=PO.kneel,hk=CH.toG(k,k.hN),x1=hk[0]+128,sl=sm((q-.45)/.55);RAM.staff(X,[mix(-80,x1,sl),mix(-3,-7,sl)],a,t,0,q<1?.5*Math.sin(q*9)*q:.3*Math.sin(v*14)*Math.exp(-v*4),0)}
/* les gros brins de la souche : ils s'ouvrent et basculent dehors, tapent le sol, puis rentrent sous terre */
const PAN=[[628,150,-1,0],[664,176,-1,.08],[700,150,-1,.2],[742,172,1,.05],[778,184,1,.13],[806,150,1,0]];
function pans(u,t){const v0=u-Q.lache;if(v0<0)return;PAN.forEach(([bx,L,d,r],i)=>{const v=v0-r*.5,T=.62+L*.0012,q=cl(v/T),re=v>T?.07*Math.abs(Math.sin((v-T)*11))*Math.exp(-(v-T)*6):0,th=mix(.24,1.5,Math.pow(q,2.3))-re,g=1-Math.pow(cl((v-1.25-i*.07)/1.3),1.5);if(g<=.04)return;
  const P=[];for(let j=0;j<=5;j++){const k=j/5,a=th+(1-q)*-.28*k+.16*Math.sin(k*5+i)*(1-.5*q);P.push(j?[P[j-1][0]+d*Math.sin(a)*L/5,P[j-1][1]-Math.cos(a)*L/5]:[bx,GY+4])}
  const lim=P.map(p=>[p[0],Math.min(p[1],GY+10)]);RAM.rz(X,RAM.k2.sub(K.spl(lim,3),g),0,0,{w:k=>(15-9*k)*(.45+.55*g),epi:1,pas:5,le:12*g,sd:40+i})})}
/* poussière : elle part du point de choc, roule au sol, monte et s'éclaircit */
let PSP=null;function poudre(x,y,v,s,seed){if(v<=0||v>=1.5)return;if(!PSP){PSP=document.createElement('canvas');PSP.width=PSP.height=64;const c=PSP.getContext('2d'),g=c.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(140,150,116,.62)');g.addColorStop(.5,'rgba(112,126,98,.34)');g.addColorStop(1,'rgba(90,106,84,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}
  X.save();for(let i=0;i<14;i++){const a=RN(seed+i*3),b=RN(seed+i*3+1),e=1-Math.pow(1-v/1.5,3),d=(i%2?1:-1)*(20+150*a)*s*e,h=(8+46*b)*s*e*(1-.5*a),R=(14+44*e*(.6+.6*b))*s;X.globalAlpha=.8*(1-v/1.5)*Math.min(1,v/.06);X.drawImage(PSP,x+d-R*1.3,y-h-R*.75,R*2.6,R*1.5)}X.restore()}
/* éclats de la souche : ils sautent, tournent, retombent */
const EC=Array.from({length:11},(_,i)=>({x:715+(RN(i*7)-.5)*190,y:300+RN(i*7+1)*130,vx:(RN(i*7)-.5)*420-40,vy:-160-RN(i*7+2)*260,a:RN(i*7+3)*6,va:(RN(i*7+4)-.5)*15,s:.34+RN(i*7+5)*.34,sol:462+RN(i*7+6)*26}));
function debris(u,dev){const v=u-Q.lache;if(v<0)return;EC.forEach((e,i)=>{if((e.sol>478)!==dev)return;const g=980,T=(-e.vy+Math.sqrt(e.vy*e.vy+2*g*(e.sol-e.y)))/g,b=Math.min(v,T),q=cl((v-T)/.4),x=e.x+e.vx*b+e.vx*.12*(1-Math.pow(1-q,2)),y=v<T?e.y+e.vy*v+g*v*v/2:e.sol-Math.abs(Math.sin(q*Math.PI))*8,fa=Math.PI/2*(i%2?1:-1)+.08*(i%3),A=v<T?mix(e.a+e.va*(v-T),fa,sm((v/T-.6)/.4)):fa;if(v>=T*.7)el(x,e.sol+3,30*e.s,4*e.s,'rgba(3,5,2,.4)');EG.ctx(X,Math.min(2.6,K1E()*e.s*1.25));EG.morceau(X,i,x,y,A,e.s)})}
/* la masse, peinte en deux temps autour du chef */
const ordre=[5,6,2,4,3,0,1],devant=[7,8];
function masse(u,t,rgm,quoi){const k=souche(u),vk=mix(1,.12,sm(w(u,2,4.4))),sv=seve(u);EG_ENT(true);TRZ.volIn(X);
  if(quoi===0){X.save();if(u>Q.plante&&k>.24){const c=u<Q.lache?-.03*seve(u):.42*(1-k);X.transform(1,0,-c*-1,1,c*-480,0)}if(k>.24)mound(k,t,Math.max(rgm*(1-w(u,1.25,1.8)),sv));X.restore();debris(u,false);pans(u,t);ordre.forEach(i=>eg(i,u,t));if(k>.3)front(Math.min(1,k),t,sv);ombre(u)}
  else{const l=pris(u);if(l>.2)RAM.collar(cl((l-.2)/.6),t,sv);devant.forEach(i=>eg(i,u,t));if(u<CUT[0])TRZ.bindSh(X,bindPts,1,vk*.8);for(let i=0;i<3;i++)if(!ronce(i,u))binds1(i,t)}
  RAM.volShade(X,GY,vk);TRZ.volEnd(X);EG_ENT(false)}
const EG_ENT=v=>{FIN1.entier=v};
const binds1=(i,t)=>binds(1,t,0,j=>j===i?{}:{grow:0});
/* éclats, terre, feuilles, poussières */
const ECO=['#c9a869','#8f6d3c','#5c4a30','#3a291b'],TER=['#2a1f13','#3a2c1a','#46513c'];
function eclat(u,t){CUT.forEach((c,i)=>{const m=bindPts(i)[8];eclats(X,m[0],m[1],u-c,20,ECO,300,40+i,GY+8,650)});
  RAM.EGT.forEach((E,i)=>{const p=chute(i,u);if(p.tc==null)return;const v=p.v-p.tc-.12;if(v>0&&v<.9)puff(E.F.d[0]+(E.m?16:-16),E.F.d[1]+2,v/.9,.85*E.F.d[2])});
  for(const [c,n,x,W_]of[[Q.plante,14,680,120],[Q.lache,30,715,230],[Q.sol,30,800,230],[Q.pas1[1],8,652,50],[Q.pas2[1],8,758,50],[Q.genou,24,712,170],[Q.bat[1],10,520,200]]){const v=u-c,yy=c<Q.sol?(c===Q.plante?385:GY-30):GY+2;if(v>0&&v<.8)for(let j=0;j<3;j++)eclats(X,x+(j-1)*W_/2,yy,v,n/3,c<Q.sol?ECO:TER,150+n*5,(c*10|0)+j,GY+8,620);if(v>0&&c!==Q.plante)poudre(x,GY+4,v*(n>15?.9:1.3),.35+n/28,c*10|0)}
  {const v=u-Q.lache-.45;poudre(560,GY+2,v,.6,71);poudre(880,GY+2,v,.6,83)}
  debris(u,true);
  leafRain(X,700,120,u-BIG.hit-.4,26,5);leafRain(X,560,90,u-Q.sol,16,9);leafRain(X,640,110,u-Q.genou,14,4)}
/* fin : sous les dalles, quelque chose passe du chef vers le Veilleur ; des racines bombent le sol et replongent */
function dessous(u){const T0=Q.sous;if(u<T0)return;for(let i=0;i<12;i++){const x=590-i*37,v=u-T0-i*.085;if(v<=0||v>1.15)continue;const h=Math.sin(cl(v/1.15)*Math.PI),y=GY+9+(i%3)*5,W_=30+(i*7%11),Q=[];for(let j=0;j<=10;j++){const q=j/10;Q.push([x+(q-.5)*W_*2,y+4-Math.sin(q*Math.PI)*(20+i%4*4)*h])}X.save();X.beginPath();X.rect(x-90,y-60,180,62);X.clip();
    RAM.rz(X,Q,0,0,{w:q=>(13+i%3*2)*Math.sin(Math.PI*(.08+.84*q))*(.4+.6*h),sd:i});X.restore();
    X.fillStyle='#1c160d';X.beginPath();for(const d of[-1,1]){X.moveTo(x+d*W_-13,y+5);X.lineTo(x+d*W_-4,y+4-7*h);X.lineTo(x+d*W_+3,y+4-4*h);X.lineTo(x+d*W_+12,y+5)}X.fill();if(v<.7){eclats(X,x-W_*.8,y,v,5,TER,120,300+i,y+4,600);eclats(X,x+W_*.8,y,v,4,TER,110,330+i,y+4,600)}}}
function hero(u){const H=BIG.hit;if(u<H+1.2)return null;if(u<H+2.4)return{pose:'counter',o:{k:1-sm((u-H-1.2)/1.1)}};/* bras levés du chef : le Veilleur se met en garde, puis comprend */if(u>6.75&&u<8.6)return{pose:'raise',o:{k:.8*sm(w(u,6.75,7.1))*(1-sm(w(u,7.9,8.6)))}};const q=sm(w(u,11.3,11.7))*(1-sm(w(u,12.2,12.7)));if(u>11.05&&u<11.37){return{pose:'walk',o:{vit:-40},dx:-12*sm(w(u,11.05,11.37))}}
  return q>0?{pose:'raise',o:{k:.55*q},dx:-12}:{pose:'idle',o:{lamp:1},dx:u>11.3?-12:0}}
const CAM=[[0,1,480,270],[2.6,1,480,270],[3.7,1.03,590,264],[4.3,1,480,262],[4.62,1.05,560,300],[5.6,1.06,580,290],[7.1,1.02,520,268],[7.6,1.03,520,268],[8.5,1.24,560,360],[10.6,1.3,556,362],[11.8,1.1,430,325],[12.8,1.08,430,322]];
function cam(u){let n=1;while(n<CAM.length-1&&CAM[n][0]<u)n++;const A=CAM[n-1],B=CAM[n],q=sm(w(u,A[0],B[0]));return[mix(A[1],B[1],q),mix(A[2],B[2],q),mix(A[3],B[3],q)]}
const bandes=u=>{const k=E3(w(u,2.2,3));X.fillStyle='#000';X.fillRect(0,0,W,24*k);X.fillRect(0,H-24*k,W,24*k)};
return Object.assign(Me,{chef,place,baton,masse,fall,drop,secousse,eclat,dessous,hero,cam,bandes})})();
