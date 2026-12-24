/* ---- contres des phases I et II : ce que le coup fait au corps. Dessin seul : instants du jeu (KI = P1.riposte.hit, CTR2), aucun temps déplacé.
   Le coup : on le voit venir, il frappe d'un coup sec, le corps tient la pose, recule d'un pas, puis revient en marchant ; les plus proches voisins reculent (les autres restent au calque : rien de plus à peindre). ---- */
const CTN=(()=>{const A={on:true,g:0,NUIT:{rgb:'4,9,16',k:.5,max:.5}};
const w=(u,a,b)=>clp((u-a)/((b-a)||1),0,1),sm=x=>x*x*(3-2*x),mix=(a,b,k)=>a+(b-a)*k;
const env=(v,a,h,d)=>v<=0?0:v<a?1-Math.pow(1-v/a,3):v<h?1:1-sm(w(v,h,d)),bos=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b);
/* projeté en arrière, les pieds raclent, puis deux pas pour revenir */
const recule=(o,v,d)=>{if(v<=0)return;const q=1-Math.pow(1-w(v,0,.2),3),r=sm(w(v,.62,1.42));o.dx=d*q*(1-r);o.pas=(o.pas||0)+16*env(v,.08,.3,.62)-20*bos(v-.6,.2,.24);o.pasF=(o.pasF||0)-12*env(v,.08,.3,.62)-20*bos(v-.98,.2,.24);o.lev=(o.lev||0)+9*bos(v-.6,.16,.2);o.levF=(o.levF||0)+9*bos(v-.98,.16,.2)};
const touche={
 /* la cloche tombe sur lui : il lève la tête et les bras, elle l'écrase, il se relève sonné */
 bell(o,u,v){const p=sm(w(u,.12,.34)),e=env(v,.05,.34,.78),s=env(v,.3,.55,1.5)*Math.sin(v*9);o.raise=.85*p*(1-sm(w(v,.3,.9)));o.nod=-.4*p*(1-w(v,0,.05))+.35*e-.12*s;o.crouch=-3*p*(1-w(v,0,.05))+30*e;o.bow=-.1*p*(1-w(v,0,.05))+.3*e+.05*s;o.tw=.55*s;o.hx=9*s+(v>0?Math.sin(v*70)*3*Math.exp(-v*6):0);o.pas=-12*e;o.pasF=12*e;o.ouv=.8*p},
 /* les épines lui reviennent en pleine poitrine : il est arraché en arrière, bras ouverts, puis se plie sur la blessure */
 shards(o,u,v){const a=env(v,.06,.2,.5),b=env(v-.22,.2,.5,1.2);o.tw=-1.45*a+.5*b;o.bow=-.36*a+.32*b;o.nod=-.4*a+.3*b;o.hx=20*a-6*b;o.crouch=5*a+14*b;o.raise=.62*a+.1*b;o.reach=.25*b;o.ouv=.9*a;o.rac=.14*a;recule(o,v,34)},
 /* le feu monte en vrille : il se débat, tourne sur lui-même, bras en l'air */
 ray(o,u,v){const p=sm(w(u,.15,.4))*(1-w(v,0,.06)),e=env(v,.08,.75,1.35),q=v*10.5;o.tw=-.35*p+e*1.15*Math.sin(q+1.2);o.hx=8*p+e*13*Math.sin(q);o.raise=.2*p+e*(.72+.24*Math.sin(q*1.3));o.crouch=6*p+e*(9+8*Math.cos(q*2));o.bow=-.08*p-e*(.16+.12*Math.sin(q*.9));o.nod=-.15*p-e*.3*Math.sin(q*1.1);o.ouv=.9*e;o.pas=e*13*Math.sin(q*1.0);o.lev=e*7*Math.max(0,Math.sin(q+1.5));o.levF=e*7*Math.max(0,-Math.sin(q+1.5));recule(o,v,16);o.rac=.1*e},
 /* les trois tresses de feu : le meneur prend tout dans la poitrine */
 petals(o,u,v){const p=sm(w(u,.2,.4))*(1-w(v,0,.05)),a=env(v,.06,.32,.7),b=env(v-.42,.22,.45,1.05);o.tw=-.3*p-1.2*a+.4*b;o.bow=.08*p-.42*a+.34*b;o.nod=-.45*a+.35*b;o.hx=-5*p+26*a-6*b;o.crouch=5*p+8*a+20*b;o.raise=.35*p+.85*a;o.reach=.15*b;o.ouv=a;o.rac=.16*a;recule(o,v,42)}};
/* la houle de feu les prend l'un après l'autre : soulevés, bras levés, puis pliés */
const houle=(o,v)=>{const p=bos(v+.16,.16,.08),a=env(v,.09,.24,.55),b=env(v-.28,.2,.4,1.05);o.crouch=8*p-9*a+20*b;o.bow=.06*p-.34*a+.36*b;o.nod=-.35*a+.4*b;o.hx=18*a-5*b;o.raise=.8*a;o.ouv=a;o.tw=-.7*a+.3*b;o.rac=.16*a;o.lev=9*a;recule(o,v,20)};
const voisin=(o,v,s,k)=>{const a=env(v,.12,.26,.8);o.hx=17*s*a*k;o.tw=.55*s*a*k;o.crouch=11*a*k;o.nod=-.18*a*k;o.bow=-.1*s*a*k;o.raise=.34*a*k;o.ouv=.5*a;o[s>0?'pasF':'pas']=14*s*a*k;o[s>0?'levF':'lev']=7*bos(v,.1,.14)*k};
const yeux=(o,v)=>{if(v>0)o.eyes=mix(.12,1,sm(w(v,.35,1.2)));for(const k in o)if(!o[k]&&k!=='eyes')delete o[k];return o};
A.p1=(ov,c,u,srcs)=>{const v=u-KI,K=c.kind;
  if(K==='wave'){const x1=SL[LD].x;for(const i of IDS){const o={};houle(o,v-Math.abs(SL[i].x-x1)/900);addO(ov,i,yeux(o,v-Math.abs(SL[i].x-x1)/900))}return}
  const f=touche[K];if(!f)return;for(const i of srcs){const o={};f(o,u,v);addO(ov,i,yeux(o,v))}
  const s0=srcs[0];for(const i of IDS){if(srcs.includes(i))continue;const d=SL[i].x-SL[s0].x,D=Math.hypot(d,(SL[i].y-SL[s0].y)*2),k=clp(1.1-D/560,.25,1),loin=k<.62,z=v-.04-D/1100,o={};if(loin)continue;voisin(o,z,d<0?-1:1,k);for(const n in o)if(!o[n])delete o[n];addO(ov,i,o)}};
/* le Promeneur et le Cortège : un égaré le pousse dans le dos d'un grand geste, puis toute la bande l'accompagne, penchée au rythme de ses pas */
const rang=i=>Math.abs(SL[i].x-735)-(SL[i].y-450)*.9;   /* celui qu'on voit le mieux, près du chemin */
A.pousse=(ov,t)=>{let m=0;for(const th of S.th){if(th.k!=='vill'&&th.k!=='hid'||th.learn||th.ser&&th.ser.rage)continue;const s0=th.ti-P1.walk,u=t-s0;if(u<-.9||t>th.ti+.3)continue;
    const V=IDS.filter(i=>!arrivalOf(i,t)).sort((a,b)=>rang(a)-rang(b)),n=S.th.filter(x=>x.k===th.k).indexOf(th),i=V[n%Math.min(2,V.length)];if(i==null)continue;
    const a=bos(u+.85,.5,.3),j=env(u+.1,.16,.42,1.3);addO(ov,i,{tw:-.9*a+1.25*j,hx:11*a-19*j,crouch:9*a+7*j,bow:-.16*a+.3*j,nod:-.12*a+.16*j,pas:-20*j,lev:10*bos(u+.14,.12,.14),raise:Math.max(.5*a,.46*j),reach:.8*j,ouv:.8*j,rac:.1*j});
    if(LD!==i){const b=bos(u+.3,.4,.8);addO(ov,LD,{raise:.42*b,reach:.3*b*(.6+.4*Math.sin(u*9)),bow:.08*b,tw:.4*b,nod:.12*b*Math.sin(u*9)})}
    m=Math.max(m,sm(w(u,.7,1.4))*(1-sm(w(t,th.ti-.3,th.ti+.2))))}
  if(m>0)for(const i of IDS){const q=t*3.5-SL[i].x*.012,s=Math.sin(q);addO(ov,i,{bow:m*(.05+.05*s),hx:-m*5*s,tw:m*.16*Math.cos(q),nod:m*.08*Math.sin(q+.8),crouch:m*2.5*(1+Math.cos(2*q))})}};
/* la terre que les pieds raclent */
A.terre=(c,u)=>{const K=c.kind,v=u-KI;if(v<=0||v>.9||!touche[K]||K==='bell')return;for(const i of c.srcs||[]){const Q=SL[i];eclats(X,Q.x+24*Q.s,Q.y+2,v,9,['#1a120b','#2a1f13','#46513c'],150,i*7+5,Q.y+8)}};
/* ---- le chef sur sa masse : la claque, la pluie, les liens, la boule ---- */
A.chef=(P,k,v,D)=>{const lp=D.lp,PO=D.PO,Z=(o,q)=>lp(P,Object.assign({},P,o),q),e=(a,h,d)=>env(v,a,h,d);
  const PLI={hip:[6,-112],lean:.52,kN:[-52,-52],fN:[-40,0],eN:[-96,-58],hN:[-104,-2],eF:[34,-46],hF:[10,20],hd:.3,jaw:.5,eyes:.25,cape:.4,sa:-1.72,pl:1},BRAS={hip:[4,-128],lean:.3,eN:[-88,-128],hN:[-40,-176],eF:[46,-128],hF:[4,-186],hd:.12,jaw:.6,eyes:.3,pl:0,sa:-1.2};
  if(k==='fouet'){P=lp(P,Object.assign({},D.IDLE,{hip:[8,-146],lean:-.06,eF:[-6,-140],hF:[-74,-168],hd:-.2,jaw:.6}),bos(v+.34,.28,.08));P=lp(P,Object.assign({},PO.stagger,{hd:-.95,lean:-.34,hip:[26,-150]}),e(.05,.24,.55));P=lp(P,PLI,env(v-.3,.24,.5,1.25)*.62);P.hd+=.22*Math.sin(v*24)*Math.exp(-v*4)*(v>0?1:0)}
  else if(k==='pluie'){P=lp(P,BRAS,bos(v+.3,.3,.1)+0);P=lp(P,BRAS,e(.05,.62,1.0)*.95);P=lp(P,PLI,env(v-.55,.2,.35,.78)*.7);const h=e(.05,.6,.8);P.hip=[P.hip[0]+Math.sin(v*31)*3*h,P.hip[1]+Math.abs(Math.sin(v*17))*7*h];P.hd+=.1*Math.sin(v*27)*h}
  else if(k==='boule'){P=lp(P,Object.assign({},BRAS,{hd:-.35,lean:-.05}),bos(v+.26,.24,.06)*.9);P=lp(P,Object.assign({},PLI,{hip:[10,-84],lean:.62,hd:.5}),e(.05,.3,.62));P=lp(P,PO.stagger,env(v-.42,.22,.4,1.0)*.6);P.hd+=.16*Math.sin(v*21)*Math.exp(-v*3)*(v>0?1:0)}
  else{const m=bos(v+.55,.45,.12);P=lp(P,Object.assign({},BRAS,{eN:[-70,-44],hN:[-100,-14],hd:.5,lean:.36}),m*.6);P.hip=[P.hip[0]+Math.sin(v*38)*3*m,P.hip[1]];P=lp(P,Object.assign({},PO.stagger,{lean:-.3,hd:-.75}),e(.05,.3,.6));P=lp(P,PLI,env(v-.34,.24,.5,1.25)*.85)}
  if(v>0)P.eyes=Math.min(P.eyes==null?1:P.eyes,mix(.15,1,sm(w(v,.4,1.2))));return P};
/* le Marcheur : il le lance d'un grand geste du bras, puis le tient au bout de sa main tendue */
A.marcheur=(P,u,H,D)=>{const T={hip:[-10,-146],lean:.28,kN:[-54,-72],fN:[-60,0],eN:[-104,-104],hN:[-164,-92],eF:[64,-58],hF:[58,8],hd:.06,jaw:.75,cape:.8,sa:-2.2,pl:0};
  A.g=0;H.forEach(h=>{const d=u-(h-1.5);const a=bos(d+.42,.3,.18),j=env(d+.06,.14,.3,.8),t=sm(w(d,.2,.7))*(1-sm(w(d,1.35,1.75)));A.g=Math.max(A.g,a,j,.85*t);if(a>0)P=D.lp(P,Object.assign({},D.PO.raise,{lean:-.12,hd:-.22,hN:[-66,-196]}),a*.95);if(t>0)P=D.lp(P,Object.assign({},T,{hN:[-150+5*Math.sin(d*7),-84+9*Math.sin(d*5)],hd:.1*Math.sin(d*5)}),t*.6);if(j>0)P=D.lp(P,Object.assign({},T,{lean:.46,sa:-2.62,hN:[-176,-84],hip:[-16,-138],jaw:1}),j)});return P};
/* le Marcheur sort de derrière le flanc gauche de la masse et vient vers le Veilleur ; mêmes départ, durée et contact qu'aujourd'hui.
   x0, y0, s0 : caché derrière le flanc ; pas : longueur de marche (jambes) ; bas : apaisé, il s'étend au pied de la masse, devant elle */
A.PAS={x0:452,y0:426,s0:.76,pas:130,bas:36};
A.flanc=(th,t)=>{const Z=A.PAS,st=th.ti-P2.walk,u=w(t,st,th.ti),e=1-Math.pow(1-u,1.7);return{x:mix(Z.x0,CONTACT,e),y:mix(Z.y0,HYF,u),s:mix(Z.s0,1.25,u),ph:(CONTACT+Z.pas*(1-u))*.065,fade:1,hide:t<st}};
A.pied=(th,d)=>S.ph===2&&(th.res==='ok'||th.res==='bad')?A.PAS.bas*sm(w(d,0,.42)):0;
A.ms=t=>{const c=S.cfx;if(!c||S.mode!=='play'||c.kind!=='boule')return 0;const v=t-c.t0-P2.riposte.hit;return v>0?7*Math.exp(-v*6):0};
A.voile=()=>{if(A.on&&S.flashHit>0)LB.fx.nuit(X,S.flashHit,A.NUIT)};
return A})();
