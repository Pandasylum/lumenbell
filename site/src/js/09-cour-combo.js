/* ---------- « Entraîne-toi » : trois gestes au hasard, puis un petit contre (planche docs/planches/entrainement-combo.html ; docs/decisions/2026-12-25-entraine-toi.md) ----------
   Les gestes sont ceux de la cour, mêmes annonces, mêmes temps ; seule l'attente qui les sépare raccourcit (APRES).
   Un geste réussi laisse une lueur derrière le novice. Trois lueurs : elles se rejoignent, montent, prennent presque une forme, puis se défont en une petite boule qui va toucher le mannequin.
   Un raté : les lueurs tombent, trois autres gestes. Ce n'est jamais un esprit : ni visage, ni bras, ni lanterne.
   TF : temps du final (s). */
const COMBO=(()=>{const {TAU,cl,ez,lp}=LB.vol,FX=LB.fx,SOL=436,HX=300,MX=664;
const TF={monte:.55,forme:1.95,tient:2.45,fond:3.05,part:3.3,touche:4.2,len:6.4};
/* fin d'un geste, comptée depuis ce qui le termine (réussi ou coup reçu) */
const APRES={block:1.15,dodge:2,parfait:1.2,feinte:1.15,dessus:1.35,autour:1.3,release:1.75,jump:2.8,pierce:1.75,hammer:2.1,rate:1.55};
const GESTES={block:['block'],dodge:['dodge'],parfait:['parfait'],still:['feinte'],hold:['dessus','autour'],release:['release'],jump:['jump'],pierce:['pierce'],hammer:['hammer']};
const TON=['#d99a4a','#ffc861','#ffe8a6','#fffdf0'],eo=v=>1-Math.pow(1-cl(v),3),fen=(u,a,b,c,d)=>ez((u-a)/(b-a))*(1-ez((u-c)/(d-c)));
let liste=[],n=0,lu=[],avant='';
function tire(pool){const L=pool.filter(g=>GESTES[g]);let R;for(let k=0;k<9;k++){const P=L.slice();R=[];while(R.length<3&&P.length){const g=P.splice(Math.floor(Math.random()*P.length),1)[0],V=GESTES[g];R.push(V[Math.floor(Math.random()*V.length)])}if(R.join()!==avant)break}avant=R.join();return R}
function pose(C,dk,b){const g=n<3?liste[n]:'final';C.neuf(g,dk,b);const J=C.J;J.combo=n+1;J.dern=n===2;if(g==='final')return;
  if(g==='jump')J.T=Object.assign({},J.T,{gros:Object.assign({},J.T.gros,{hit:99})});if(g==='parfait')J.T=Object.assign({},J.T,{tir:99});
  if(g==='feinte')J.S=(Math.random()<.5?['f','v']:['v','f']).map((k,i)=>({k,h:J.T.hits[i]}));J.fin=J.T.len+1}
function neuf(C,dk,b,pool){liste=tire(pool);n=0;lu=[];pose(C,dk,b)}
function suite(C,dk,b,pool){const J=C.J;if(n<3&&J.gagne!=null){n++;pose(C,dk,b)}else{liste=tire(pool);n=0;lu=lu.filter(l=>l.m==='chute');pose(C,dk,b)}}
const place=i=>[HX-62-24*i,SOL-150+[0,-13,2][i]];
/* où ne_ la lueur : là où le geste a réussi */
const ne_=J=>J.g==='block'||J.g==='feinte'||J.g==='parfait'||J.g==='hammer'?[HX+114,SOL-74]:J.dome||J.g==='dessus'||J.g==='autour'?[HX,SOL-118]:J.g==='release'?[HX+92,SOL-86]:[HX+18,SOL-60];
function pas(J){if(!J.combo||J.g==='final')return;const u=J.u,t=J.b+u;
  if(J.gagne==null&&J.perd==null){const r=[].concat(J.res),S=J.S;let ok,ko;
    if(S){ko=S.some(s=>s.res==='rate');ok=!ko&&S.every(s=>s.jug)&&S.every(s=>s.res&&(s.res!=='pris'||S.some(q=>q.k==='r'&&q.res==='ok')))}
    else{ko=r.some(x=>x==='rate');ok=!ko&&r.every(x=>x&&x!=='tient');if(J.g==='jump'&&J.res)J.res2=J.res}
    /* série parfaite : on attend le dernier coup avant de conclure */if(J.g==='parfait'&&ko&&r.some(x=>!x))ko=false;
    /* Percer manqué : aucun coup ne le touche */if(ko&&(J.touche>0||J.g==='parfait'||J.g==='pierce')){J.perd=u;lu.forEach((l,i)=>{if(l.m==='garde'){const p=ou(l,t);l.m='chute';l.p=p;l.t=t+.05*i}});J.fin=u+APRES.rate;if(S)J.S=S.filter(s=>s.h<=u)}
    else if(ok){J.gagne=u;J.fin=u+APRES[J.g];const x3=J.g==='parfait'&&r.every(x=>x==='parfait');lu.push({m:'garde',i:lu.filter(l=>l.m==='garde').length,t:t+(x3?.75:.08),o:ne_(J),x3})}}
  /* série parfaite : ses trois éclats deviennent la lueur */
  if(J.gagne!=null&&J.g==='parfait'&&!J.pris3&&u>=J.gagne+.5){J.pris3=LB.parfait.ronde();LB.parfait.reset()}}
/* place d'une lueur : elle part du coup, passe par-dessus lui, puis flotte ; jamais au même rythme que sa voisine */
function ou(l,t){const q=place(l.i),v=ez((t-l.t)/.55),o=l.x3?[HX+140,SOL-158]:l.o;return[lp(o[0],q[0],v)+3*Math.sin(t*1.3+l.i*2)*v,lp(o[1],q[1],v)-46*Math.sin(Math.PI*v)+4*Math.sin(t*2.1+l.i*1.7)*v]}
/* halo cuit une fois, posé agrandi : la lumière sur l'air et la pierre */
let HA=null;LB.mem.onLost(()=>{HA=null});const halo=(c,x,y,rx,ry,a)=>{if(a<=.004)return;if(!HA){HA=LB.mem.watch(document.createElement('canvas'));HA.width=HA.height=128;const g=HA.getContext('2d'),G=g.createRadialGradient(64,64,2,64,64,64);G.addColorStop(0,'rgba(255,214,130,1)');G.addColorStop(.35,'rgba(255,176,84,.45)');G.addColorStop(1,'rgba(255,140,60,0)');g.fillStyle=G;g.fillRect(0,0,128,128)}c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';c.drawImage(HA,x-rx,y-ry,2*rx,2*ry);c.restore()};
function lueur(c,x,y,r,t,a){if(r<.6)return;c.save();c.globalAlpha*=a==null?1:a;halo(c,x,y,r*4.6,r*4.6,.5);FX.foyer(c,x,y,r*(1+.07*Math.sin(t*7+x)),t*2,['#ffb347','#ffe08a','#fffbe6']);c.restore()}
/* ---------- la forme : des rubans qui tournent autour d'un axe et montent ----------
   h de 0 (au sol) à 1 (en haut) ; f : 0 une flamme, 1 presque une silhouette ; elle garde son volume : les rubans de derrière sont peints avant, plus sombres */
const FL=[[0,0],[.2,.34],[.45,.5],[.7,.36],[.88,.16],[1,0]],SI=[[0,0],[.14,.13],[.32,.34],[.5,.68],[.6,.78],[.665,.62],[.71,.4],[.79,.6],[.88,.52],[.955,.22],[1,0]];
const prof=(T,h)=>{let i=0;while(i<T.length-2&&h>T[i+1][0])i++;const a=T[i],b=T[i+1];return lp(a[1],b[1],ez((h-a[0])/(b[0]-a[0])))};
const B0=[HX-34,SOL-156],B1=[MX-19,SOL-201],C0=[HX-88,SOL-22],HA_=196,LA=54;
function etat(u){const mo=ez((u-TF.monte)/(TF.forme-TF.monte)),f=ez((u-1.25)/(TF.forme-1.15)),fo=ez((u-TF.tient)/(TF.fond-TF.tient));return{mo,f:f*(1-fo),fo,k:mo*(1-.93*fo)}}
/* point de la surface à la hauteur h, angle a. En se défaisant, tout est repris par la petite boule : le haut d'abord, la queue en dernier */
function pt(E,u,h,a,g){const H=HA_*E.mo,w=LA*lp(prof(FL,h),prof(SI,h),E.f)*(.35+.65*E.mo)*(g||1),
  on=lp(13,3,E.f)*Math.sin(h*4.2-u*5.2)*h+17*Math.pow(1-h,2.2)*Math.sin(u*3.4+h*5)+1.2*Math.sin(u*31)*E.f*h+E.f*(9*ez((h-.66)/.14)-30*Math.pow(cl((h-.86)/.14),1.7)-24*Math.pow(1-h,2.4)),
  x=C0[0]+Math.cos(a)*w+on,y=C0[1]-H*h+Math.sin(a)*w*.16;if(!E.fo)return[x,y];const v=ez(cl(E.fo*1.9-(1-h)*.9)),q=1-v;return[lp(x,B0[0],v)-26*Math.sin(Math.PI*v)*(1-h),lp(y,B0[1],v)-22*Math.sin(Math.PI*v)*q]}
function contour(E,u,g,h0,h1){const A=[],B=[],N=26;for(let i=0;i<=N;i++){const h=lp(h0,h1,i/N);A.push(pt(E,u,h,Math.PI,g));B.push(pt(E,u,h,0,g))}return A.concat(B.reverse())}
const lisse=(c,P)=>{const n=P.length;c.beginPath();c.moveTo((P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2);for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}c.closePath()};
/* un ruban : une lame qui suit la surface en montant, fine aux deux bouts */
function lame(c,E,u,a0,h0,L,ep,tour,col){const P=[],Q=[],N=14;for(let i=0;i<=N;i++){const v=i/N,h=cl(h0+L*v),a=a0+tour*v,p=pt(E,u,h,a,1.02),q=pt(E,u,cl(h+.01),a+tour*.02,1.02),dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,e=ep*Math.sin(Math.PI*(.03+.94*v));P.push([p[0]-dy/l*e,p[1]+dx/l*e]);Q.push([p[0]+dy/l*e,p[1]-dx/l*e])}lisse(c,P.concat(Q.reverse()));c.fillStyle=col;c.fill()}
/* le bord qui se dessine : une ligne de lumière, fine aux deux bouts, qui court le long de la forme quand elle est presque là */
function bord(c,E,u,a,h0,h1,ep,col){const P=[],Q=[],N=26;for(let i=0;i<=N;i++){const v=i/N,h=lp(h0,h1,v),p=pt(E,u,h,a),q=pt(E,u,h+.004,a),dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,e=ep*Math.pow(Math.sin(Math.PI*(.02+.96*v)),.7)*(1+.35*Math.sin(h*13-u*9));P.push([p[0]-dy/l*e,p[1]+dx/l*e]);Q.push([p[0]+dy/l*e,p[1]-dx/l*e])}lisse(c,P.concat(Q.reverse()));c.fillStyle=col;c.fill()}
function forme(c,u){const E=etat(u);if(E.mo<=.01||E.fo>=1)return;const al=Math.min(1,E.mo*3);c.save();c.globalAlpha*=al;
  halo(c,C0[0],SOL-8,130*E.k+30,24*E.k+6,.5*E.k);halo(c,C0[0],C0[1]-HA_*.55*E.mo,150*E.k+30,170*E.k+30,.5*E.k);
  const ruban=dos=>{for(let i=0;i<26;i++){const v=i/26,s=.42+.16*((i*.377)%1),h0=((u*s+(i*.618)%1)%1.2)-.2,a=v*TAU-u*2.9,z=Math.sin(a+.8);if((z<0)!==dos)continue;const h=Math.max(.02,h0),L=Math.min(.3,.97-h,h0+.32);if(L<.05)continue;
    c.save();c.globalAlpha*=(dos?.55:.9)*Math.min(1,L/.2)*(1-.6*E.fo);lame(c,E,u,a,h,L,(dos?2.2:2.7)*(.6+.8*((i*.29)%1))*(.5+.5*E.mo),-1.6,dos?TON[0]:i%3?TON[2]:TON[3]);c.restore()}};
  /* le voile de lumière, du bord au coeur : on devine la cour au travers, le coeur éclaire */
  const voile=L=>{c.save();for(const [g,h0,h1,col,a,m]of L){c.globalCompositeOperation=m||'source-over';c.globalAlpha=al*a;lisse(c,contour(E,u,g,h0,h1));c.fillStyle=col;c.fill()}c.restore()};
  voile([[1,0,1,'#d08f52',.42],[.9,.03,.98,'#f2b862',.36]]);ruban(true);
  voile([[.74,.08,.95,'#8a5a22',.55,'lighter'],[.5,.14,.9,'#86683a',.6,'lighter'],[.26,.2,.84,'#6e6244',.7,'lighter']]);ruban(false);
  const b=ez((u-1.45)/.4)*(1-ez(E.fo*2.2));if(b>.01){c.save();c.globalAlpha*=b;for(const a of[Math.PI,0]){bord(c,E,u,a,.1,1,2.5,TON[1]);bord(c,E,u,a,.12,.99,1.4,TON[3])}c.restore()}
  /* étincelles qui montent le long */
  for(let i=0;i<26;i++){const p=(u*(.5+.4*((i*.29)%1))+i*.618)%1,a=i*2.399-u*2,q=pt(E,u,p,a,1.25+.3*((i*.377)%1)),r=(1.1+1.7*((i*.7548)%1))*(1-p)*E.k;if(r<.3)continue;c.fillStyle=i%3?TON[2]:TON[1];c.beginPath();c.arc(q[0],q[1]-14*p,r,0,TAU);c.fill()}
  c.restore()}
/* ---------- la petite boule qui reste ---------- */

function bulle(u){if(u<TF.part){const v=(u-TF.fond)/(TF.part-TF.fond);return[B0[0],B0[1]+3*Math.sin(u*9)-5*ez(v)]}const v=cl((u-TF.part)/(TF.touche-TF.part)),x=lp(B0[0],B1[0],v*(.75+.25*v)),deux=v<.56?Math.sin(Math.PI*v/.56)*40:Math.sin(Math.PI*(v-.56)/.44)*21;return[x,lp(B0[1]-5,B1[1],v)+14*Math.sin(Math.PI*v)-deux]}
function petite(c,u){const n0=ez((u-TF.fond+.44)/.36);if(n0<=0||u>TF.touche)return;for(let i=8;i>0;i--){const q=u-.035*i;if(q<TF.part)continue;const p=bulle(q);c.save();c.globalAlpha*=.55*(1-i/9);c.fillStyle=i%2?TON[1]:TON[2];c.beginPath();c.arc(p[0]+2*Math.sin(i*5),p[1]+2*Math.cos(i*3),5.5*(1-i/10),0,TAU);c.fill();c.restore()}
  const p=bulle(u),e=1+.12*Math.sin(u*16)*(u<TF.part?1:.5);c.save();c.translate(p[0],p[1]);c.scale(e,2-e);lueur(c,0,0,11.500*n0,u);c.restore()}
/* elle éclate sur le masque comme une bulle : quelques lucioles, qui s'en vont en montant */
function eclat(c,u){const d=u-TF.touche;if(d<0||d>1.9)return;if(d<.16){halo(c,B1[0],B1[1],70,70,.7*(1-d/.16));FX.etoile(c,B1[0],B1[1],24*(1-d/.16),7,.3,TON[3],.42)}
  for(let i=0;i<20;i++){const a=i*2.399,v=.4+.6*((i*.7548)%1),e=eo(d/.7),x=B1[0]+Math.cos(a)*46*v*e+8*Math.sin(d*3+i),y=B1[1]+Math.sin(a)*34*v*e+16*e*d-34*d*d*((i*.377)%1),r=(1.5+2*((i*.29)%1))*(1-ez((d-.7-.6*((i*.618)%1))/.6))*(.75+.25*Math.sin(d*13+i*2));if(r<.3)continue;c.fillStyle=i%3?TON[2]:TON[3];c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}}
/* ce qui se défait de la forme retombe en poussière de lumière */
function chute(c,u){const d0=u-TF.tient;if(d0<0||d0>2.4)return;for(let i=0;i<34;i++){const d=d0-.35*((i*.29)%1);if(d<0)continue;const h=.25+.75*((i*.618)%1),E={mo:1,f:1,fo:0},p=pt(E,TF.tient,h,i*2.399,1),v=(i*.7548)%1,x=p[0]+(Math.cos(i*2.399)*30*eo(d))+9*Math.sin(d*2.4+i),y=Math.min(SOL+6*Math.sin(i*2.399),p[1]+(16+30*v)*d+26*d*d*v),r=(1.2+2*v)*(1-ez((d-.7)/1.1))*(.8+.2*Math.sin(d*15+i));if(r<.3)continue;c.fillStyle=i%3?TON[2]:TON[1];c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}}
/* derrière le novice */
function dos(c,J){if(!J.combo)return;const u=J.u,t=J.b+u;
  if(J.g==='final'){/* les trois lueurs descendent dans son dos en tournant et se rejoignent au pied de la forme */
    if(u<1.15)for(const l of lu){if(l.m!=='garde')continue;const q=ou(l,t),v=ez((u-.1*l.i)/.85),a=l.i*TAU/3+v*5.2+2.5,R=44*Math.sin(Math.PI*v)*(1-.3*v),x=lp(q[0],C0[0]+8,v)+Math.cos(a)*R,y=lp(q[1],SOL-36,v)+Math.sin(a)*R*.3;for(let i=1;i<6;i++){const w=ez((u-.03*i-.1*l.i)/.85),b=l.i*TAU/3+w*5.2+2.5,S=44*Math.sin(Math.PI*w)*(1-.3*w);c.save();c.globalAlpha*=.4*(1-i/6)*(v>0?1:0);c.fillStyle=TON[1];c.beginPath();c.arc(lp(q[0],C0[0]+8,w)+Math.cos(b)*S,lp(q[1],SOL-36,w)+Math.sin(b)*S*.3,5-.7*i,0,TAU);c.fill();c.restore()}lueur(c,x,y,7*(1-ez((u-.85)/.3)),t)}
    forme(c,u);return}
  for(const l of lu){if(l.m==='garde'){if(t<l.t)continue;const p=ou(l,t),v=cl((t-l.t)/.55);if(v<1)for(let i=1;i<7;i++){const q=ou(l,Math.max(l.t,t-.028*i));c.save();c.globalAlpha*=.5*(1-i/7);c.fillStyle=TON[1];c.beginPath();c.arc(q[0],q[1],5.5-.7*i,0,TAU);c.fill();c.restore()}lueur(c,p[0],p[1],7*ez((t-l.t)/.12),t)}
    else{const d=t-l.t;if(d<0){lueur(c,l.p[0],l.p[1],7,t);continue}if(d>1.1)continue;const y=Math.min(SOL-3,l.p[1]+330*d*d),r=6*(1-ez((d-.5)/.6));c.save();c.globalAlpha*=.9;c.fillStyle='#a5643c';c.beginPath();c.arc(l.p[0]-6*d,y,r,0,TAU);c.fill();c.fillStyle='#e0a860';c.beginPath();c.arc(l.p[0]-6*d-r*.2,y-r*.25,r*.55*(1-d*.7),0,TAU);c.fill();c.restore()}}}
/* devant tout le monde */
function face(c,J){if(!J.combo)return;const u=J.u;if(J.g==='final'){chute(c,u);petite(c,u);eclat(c,u);return}
  /* série parfaite : les trois lueurs quittent la lanterne et se rejoignent, une plus grande en sort */
  const d=J.pris3?u-J.gagne-.5:-1;if(d>=0&&d<.27)for(const p of J.pris3){const v=ez(d/.27);LB.parfait.lueur(c,lp(p[0],HX+140,v),lp(p[1],SOL-158,v),LB.parfait.T.lueur.r*(1+.5*v),false,1)}}
/* ---------- le mannequin, le novice, Vharos ---------- */
const clair=J=>{if(J.g!=='final')return 0;const E=etat(J.u);return .34*E.k*(1-ez((J.u-TF.fond)/.4))};
/* il recule d'un quart de tour quand la chose grandit, puis tourne sur lui-même, poussé par la bulle */
const lacet=(u,Y0)=>lp(Y0,Y0+.42,fen(u,1.3,1.9,2.6,3.2))+.02*Math.sin(u*43)*fen(u,1.5,1.9,2.4,2.8)-TAU*eo((u-TF.touche-.02)/1.9);
function heros(V,c,J){const u=J.u,leve=fen(u,.75,1.3,2.5,2.95),lou=fen(u,2.55,2.9,3.5,4),suit=fen(u,3.35,3.7,4.7,5.2),ras=fen(u,4.75,5,5.35,5.7);
  return V(c,'idle',{apres:A=>{const m=(n,v)=>{A[n]=(A[n]||0)+v};A.deux=lp(A.deux||0,0,leve);
    /* il sent la chaleur dans son dos, serre son bâton, se tasse un peu ; puis lève le nez vers ce qui reste */
    m('iy',-.05*leve+.03*lou+.02*suit-.03*ras+.004*Math.sin(u*39)*leve);m('q',.05*leve-.09*lou+.03*suit+.05*ras);m('tete',.1*leve-.3*lou-.12*suit+.16*ras);m('pr',-6*leve+3*lou);m('pv',4*leve);m('til',.05*leve-.02*lou);
    m('mx',6*leve+10*lou);m('my',-8*leve-16*lou);A.cape=lp(A.cape||0,.42,leve);A.capeUp=lp(A.capeUp||0,.35,leve);A.vent=1+.25*leve}})}
/* le Doyen est surpris sans sursauter : ses manies s'arrêtent, les sourcils montent, les yeux s'ouvrent, il se penche. Il cligne des yeux quand il n'y a plus rien, suit la bulle, et finit la main à la barbe */
function doyen(o,u){const k=fen(u,.25,.75,TF.len-.45,TF.len-.05),E=etat(u),m=(n,v)=>{o[n]=lp(o[n]||0,v,k)},vu=fen(u,.9,1.7,2.55,3.1),b=bulle(Math.min(u,TF.touche)),av=fen(u,3.2,3.5,4.6,5),ba=fen(u,4.55,5.1,5.75,6.25),cligne=v=>{const d=u-v;return d>0&&d<.2?Math.sin(Math.PI*d/.2):0};
  m('doigts',0);m('pied',0);m('epaules',.5*vu);m('soupir',0);m('hoche',.16*fen(u,4.95,5.2,5.3,5.6));m('sour',Math.max(2*vu,.75*av,.5*ba));m('ouvre',Math.max(vu,.35*av));m('clos',Math.max(cligne(2.62),cligne(2.92)));
  m('penche',1.7*vu+.5*av);m('rx',-1.500);m('ry',u<TF.fond?-1.2*E.mo:-.8*av);m('tete',.17*vu*E.mo+.05*av+.03*ba);m('barbe',Math.max(.42*fen(u,1.25,1.75,2.7,3.3),ba));o.bouche=k*vu}
return{TF,neuf,suite,pas,dos,face,clair,lacet,heros,doyen,libere(){LB.mem.zero(HA);HA=null;lu=[]}}})();
