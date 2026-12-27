/* ---------- LIEU : l'état du lieu, d'une phase à l'autre (planche docs/planches/src-c3-spectacle, validée le 25 déc. 2026) ----------
   Ce qui est cassé, fendu ou tombé le reste jusqu'à la fin du chapitre, outro comprise ; la forêt se referme de phase en phase. Tout se déduit de S : entrer directement
   en phase II ou III, réessayer ou reprendre au cerf donne le même lieu. Rien ne change au jeu.
   E.deg : 0 intact, 1 après l'ultime du Chef (trois arbres rompus, tour ébréchée), 2 après celui de la Souche (sol brûlé), 3 après celui du Cerf (tour éventrée) ; E.da : secondes depuis que l'état a commencé.
   E.marq : marques au sol, 0 rien, 1 les fentes du perdu, 2 et la charge du Chef, 3 et les restes de la souche. E.g : la forêt (0 clairière, 1 phase II, 2 phase III) ; E.ga, E.gb : d'où et vers où elle pousse.
   E.ar : arbres de plus en Difficile (ARBRES, 13-foret.js), leur étape, 0 sinon : un au départ, puis un à chaque rage ; E.arA : secondes depuis la dernière étape.
   E.arbre : l'arbre du bord du chemin (Difficile) est tombé, sa souche reste. E.mur : le muret du chemin, 0 en place, 1 l'esprit le tient, 2 ses pierres sont au sol (contres des rages 2 : 29-contres-rages.js).
   LIEU.fixe : état imposé (intro, outro, préparation). LIEU.atelier : ce que le décor (13-decor.js) peint selon l'état ; FORET (13-foret.js) : les arbres qui poussent ; MARQ (51-scene-chef.js) : les fentes. ---------- */
const LIEU_T={bande:.52,pousse:1.4,   /* la forêt après la première rage des Égarés, temps de la pousse */
  cerf:[1.6,2,2],                      /* fin de la naissance, combat du cerf, temps pour y arriver */
  rouvre:[7.9,12.2],                   /* mort du cerf : elle recule */
  choc:[0,2.14,1.72,1.72],             /* départ de chaque état, en s depuis le dernier contre : le coup qui l'achève (29-contres-ultimes.js) */
  arbre:1.7,                           /* en Difficile, temps de la pousse d'un arbre */
  pose:4};                             /* un état ne bouge plus après (s) : ce qui est tombé se cuit */
const LIEU=(()=>{
const E={deg:0,da:99,marq:0,g:0,ga:0,gb:0,ar:0,arA:99,arbre:false,mur:0},c1=v=>v<0?0:v>1?1:v,sm=v=>{v=c1(v);return v*v*(3-2*v)},eo=v=>1-Math.pow(1-c1(v),3),w=(u,a,b)=>c1((u-a)/(b-a)),T=LIEU_T;
const met=(deg,da,marq,g,ga,gb)=>{E.deg=deg;E.da=da;E.marq=marq;E.g=g;E.ga=ga==null?g:ga;E.gb=gb==null?g:gb};
const pousse=(deg,da,marq,a,b,k)=>k>=1?met(deg,da,marq,b):k<=0?met(deg,da,marq,a):met(deg,da,marq,a+(b-a)*k,a,b);
let fixe=null;
/* l'état à l'instant t du jeu */
function arbres(t){E.ar=0;E.arA=99;if(S.dk!=='hard')return;const n=S.ragesN||0,p=S.ph||1,max=[0,1,2,1][p],k=Math.min(n,max);E.ar=1+[0,0,2,S.part===2?6:5][p]+k;if(k&&n<=max)E.arA=t-S.rageT}
function objets(t){const n=CF3_T,c=S.cfx;E.arbre=S.dk==='hard'&&((S.ph||1)>1||S.abat!=null&&t>=S.abat+n.arbre);E.mur=S.ph!==3||S.part!==2?0:S.wd&&S.wd.mur&&!(CF3.k==='cerf2')?2:CF3.k==='cerf2'&&t>=c.t0+n.mur?1:0}
function regle(t){arbres(t);objets(t);if(fixe){E.arbre=!!fixe.arbre;E.mur=fixe.mur||0;E.ar=fixe.ar||0;E.arA=99;met(fixe.deg||0,fixe.da==null?99:fixe.da,fixe.marq||0,fixe.g||0);return E}
  const ph=S.ph||1,m=S.mode,ko=m==='ko'||m==='card'&&!!S.cleared,u=t-S.koT,choc=n=>u>=T.choc[n]?[n,u-T.choc[n]]:[n-1,99];
  if(ph===1)pousse(0,99,1,0,T.bande,S.foretT==null?0:sm((t-S.foretT)/T.pousse));
  else if(ph===2){const d=ko?choc(1):[0,99];pousse(d[0],d[1],1,T.bande,1,m==='intro'?sm(w(t-S.cineT0,1,9)):1)}
  else if(S.part!==2){const v=m==='trans'?t-S.transT:-1,d=v>=T.choc[2]?[2,v-T.choc[2]]:[1,99],N=SP.p3a.naiss.film;pousse(d[0],d[1],2,1,T.cerf[0],v<N.retard+N.choc?0:eo(w(v-N.retard,N.choc+.1,N.fin)))}
  else if(ko){const d=choc(3);pousse(d[0],d[1],3,T.cerf[1],0,sm(w(u,...T.rouvre)))}
  else pousse(2,99,3,T.cerf[0],T.cerf[1],S.p2T==null?1:eo((t-S.p2T)/T.cerf[2]));
  return E}
/* ce que les scènes de fin cassent se prépare pendant la charge du dernier contre, pour que rien ne s'arrête à l'impact : [état tout juste posé, puis reposé, la forêt suivante] */
const SUITE={2:()=>[{deg:1,da:0,marq:1,g:1},{deg:1,marq:1,g:1}],3:()=>S.part===2?[{deg:3,da:0,marq:3,g:T.cerf[1]},{deg:3,marq:3,g:0}]:[{deg:2,da:0,marq:2,g:1},{deg:2,marq:2,g:1},{deg:2,marq:3,g:T.cerf[0]},{deg:2,marq:3,g:T.cerf[1]}]};
const avance=()=>{const L=SUITE[S.ph||1];if(!L)return;const c=ctxMain,ph=S.ph,t=gt,taches=L().map(e=>()=>LB.prep.sans(c,()=>{c.setTransform(c.canvas.width/W,0,0,c.canvas.width/W,0,0);dans(e,()=>decor(c,W,H,t,{ph,ici:1,noCortege:true,noSonneur:true,branch(){}}))}));
  if(ph===3&&S.part!==2&&!S.d.trial)taches.push(()=>LB.prep.sans(c,()=>{c.setTransform(c.canvas.width/W,0,0,c.canvas.width/W,0,0);NAIS3.cuire(c)}));LB.prep.lance(LB.mem.screen(),taches)};
/* calques que l'état change : un jeu par état (13-decor.js) */
const SUJET=new Set(['bois','v0','v1','v2','mil','milBr','chmil','chmilBr','sol','deb','debC','debm','debCm']),cle=k=>{if(E.mur&&/^(deb|bor)/.test(k))k+='m';return E.deg&&SUJET.has(k)?k+'#'+E.deg:k};
/* outils du décor, donnés une fois par DV */
function atelier(A){const {bois,touffe,poly,line,mix,B,rn,cl,lp,W,H,GY,TB,TX,YT,YC,HT,HC,WALL,dalles,pf,omb}=A;
/* n : état qui casse ; x, y : cassure ; w : largeur là ; L : longueur tombée ; a0, a1 : angle au départ et couché (0 = debout) ; wa : ton lointain */
const TRONC=[{n:1,k:588,x:586,y:206,w:13,L:228,a:.36,b:.95,t0:.12},{n:1,k:574,x:573,y:268,w:6.5,L:190,a:.46,b:.7,t0:.22,wa:1},{n:1,k:866,x:864,y:236,w:6.5,L:204,a:-.4,b:.8,t0:.3,wa:1},
 {n:3,k:338,x:336,y:182,w:12,L:244,a:-.3,b:1.0,t0:.16},{n:3,k:352,x:352,y:252,w:6,L:180,a:.3,b:.8,t0:.3,wa:1}];
/* pierres tombées de la tour et du muret : état, départ, arrivée, taille, retard */
const PIER=[];{const r=rn(57);[[1,8],[3,13]].forEach(([n,m])=>{for(let i=0;i<m;i++){const u=i/(m-1),mur=n===1&&i>3;PIER.push({n,x0:mur?610+u*60:TX+26+r()*38,y0:mur?424:YC-4+r()*36,x:mur?600+(i-4)*27+r()*9:n===1?530+i*15+r()*5:512+u*112+r()*8,y:n===1?449+r()*9:452+((i*7)%5)*5.5,s:(n===3&&i%4===1?12:7)+r()*4.5,a:r()*6,t:.05+r()*.3,g:r()})}})}
const age=n=>E.deg>n?99:E.deg===n?E.da:-1;
/* bord rompu en travers d'un tronc : dents de bois */
const dents=(x,y,w,s)=>{const r=rn(s),P=[];for(let i=0;i<=6;i++)P.push([x-w/2+w*i/6,y-(i%2?w*(.35+r()*1.3):-w*.12*r())]);return P};
const casse=(x,Q)=>E.deg&&TRONC.find(t=>t.k===x&&E.deg>=t.n);
/* le tronc debout : peint entier par le jeu, puis coupé à la cassure ; le bois à nu est clair, le bord brûlé à partir de l'état 2 */
const coupe=(c,x,w,b,l,T,o,arbre)=>{const q=casse(x);if(!q)return arbre(c,x,w,b,l,T,o);const D=dents(q.x,q.y,q.w,x);c.save();c.beginPath();c.moveTo(q.x-160,H);c.lineTo(q.x-160,q.y+26);c.lineTo(q.x-q.w/2-1,q.y+7);D.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(q.x+q.w/2+1,q.y+7);c.lineTo(q.x+160,q.y+26);c.lineTo(q.x+160,H);c.closePath();c.clip();arbre(c,x,w,b,l,T,o);c.restore();
 A.pi.cassure(c,q.x,q.y,q.w,x,1,T,q.wa?1:0,E.deg>1);return null};
/* la cime : tient par quelques fibres, bascule, rebondit, reste couchée contre le tronc */
const cime=(c,q,d)=>{const C=A.C(),T=q.wa?C.wA:C.wB,u=cl((d-q.t0)/q.b,0,1),e=u*u*u,reb=u>=1?Math.sin((d-q.t0-q.b)*9)*.05*Math.exp(-(d-q.t0-q.b)*4):0,s=Math.sign(q.a),fin=s*Math.PI-q.a,ang=lp(0,fin,e)-s*reb;
 c.save();c.translate(q.x+s*q.w*.3,q.y+1);c.rotate(ang);c.translate(-s*q.w*.3,0);const L=q.L,w=q.w;
 [[.34,-1,3.6],[.5,1,4.2],[.68,-1,3],[.8,1,2.4]].forEach(([k,z,m],i)=>bois(c,[[0,-L*k,w*.4],[z*w*m*.5,-L*k-w*1.1,w*.26],[z*w*m,-L*k-w*3,w*.07]],6,T,{seed:q.k+i,rim:.35,vei:0,w:1}));
 touffe(c,w*.4,-L*.97,w*1.9,w*1.2,q.k,[T[1],T[0],T[2],C.r1[0]],5,q.wa?3:3.6,{c:.6});touffe(c,-w*1.4,-L*.84,w*1.3,w*.9,q.k+2,[T[1],T[0],T[2],C.r1[0]],4,3,{c:.6});
 const K=[];for(let i=0;i<=6;i++)K.push([Math.sin(i*.9+q.k)*w*.16,-L*i/6,w*(1-.62*i/6)]);bois(c,K,12,T,{seed:q.k+9,rim:.5,vei:q.wa?2:5,w:1.1});
 A.pi.cassure(c,0,0,w,q.k+1,-1,T,q.wa?1:0,E.deg>1);c.restore()};
/* n : seulement ce qui est tombé avant l'état n (cuit), ou seulement ce que l'état n fait tomber (en direct) */
const cimes=(c,avant,n)=>{for(const q of TRONC){if(avant?q.n>=n:q.n!==n)continue;const d=age(q.n);if(d>=0){c.save();c.beginPath();c.rect(-300,-60,W+600,GY+72);c.clip();cime(c,q,d);c.restore()}}};
/* une pierre : trois faces, dessus à la lune */
const BL={};const bloc6=g=>{const C=A.C(),n=Math.min(4,g*5|0),k=C.st.join()+n;if(BL[k])return BL[k];for(const o in BL)if(o.slice(0,-1)!==k.slice(0,-1)){LB.mem.zero(BL[o]);delete BL[o]}const pi=A.pi,r=rn(620+n),h=.66+n*.07,w=1.02+n*.08,S=14;
 return BL[k]=LB.cacheLayer(48,40,c=>{c.translate(23,22);const P=(x,y)=>[x*S,y*S],j=()=>(r()-.5)*.08,a=P(-w+j(),h*.42),b=P(w*.56+j(),h*.46),d=P(w*.52+j(),-h*.62+j()),e=P(-w*.94+j(),-h*.54+j()),f=P(w,h*.18+j()),g_=P(w*.98,-h*.52+j()),i=P(-w*.44+j(),-h*.98);
  pi.taille(c,[a,b,d,e],.4+n*.03,r,2);pi.taille(c,[b,f,g_,d],.74,r,2);poly(c,[e,d,g_,i],mix(C.st[2],C.sol[0],.45));poly(c,[e,[e[0]*.5+d[0]*.5,e[1]*.5+d[1]*.5],[i[0]+4,i[1]+3],i],mix(C.st[2],C.sol[0],.25));line(c,[i,g_],A.RIM(.6),1);
  /* un angle parti, la cassure claire */poly(c,[a,[a[0]+4+3*r(),a[1]],[a[0]-.4,a[1]-4-3*r()]],mix(C.st[0],C.terre,.5))},{k:2.5})};
const pierre=(c,x,y,s,a,g,pose)=>{const C=A.C();if(pose)poly(c,[[x-s,y+s*.3],[x+s*.9,y+s*.3],[x+s*.3,y+s*.8],[x-s*2,y+s*.8]],C.omb);c.save();c.translate(x,y);c.rotate(pose?(g-.5)*.36:a);const k=s/14;c.scale(k,k);c.drawImage(bloc6(g),-23,-22,48,40);c.restore()};
const pierres=(c,avant,n)=>{for(const p of PIER){if(avant?p.n>=n:p.n!==n)continue;const d=age(p.n);if(d<0)continue;const T=.34+.3*p.g+(p.y-p.y0)*.0007,u=(d-p.t)/T;if(u<0)continue;if(u>=1)pierre(c,p.x,p.y-(d<9?Math.abs(Math.sin((u-1)*7))*9*Math.exp(-(u-1)*4):0),p.s,0,p.g,true);else pierre(c,lp(p.x0,p.x,u),lp(p.y0,p.y,u*u)-34*u*(1-u),p.s,p.a+u*5,p.g,false)}};
/* couronne entamée : gradins de pierres absentes, épaisseur sombre dans la brèche, arêtes à la lune */
const tour=c=>{if(!E.deg)return;const C=A.C(),big=E.deg>2,X=TX+HC+24,Y=YC-20;
 const G=big?[[TX+14,Y],[TX+15,YC+3],[TX+27,YC+4],[TX+28,YC+13],[TX+37,YC+13],[TX+36,YT+3],[TX+45,YT+4],[TX+44,YT+21],[TX+50,YT+22],[TX+51,YT+42],[X,YT+41]]:[[TX+26,Y],[TX+27,YC+3],[TX+38,YC+4],[TX+39,YC+13],[TX+48,YC+13],[TX+49,YT+2],[TX+55,YT+3],[TX+54,YT+12],[X,YT+12]];
 const zone=(dx,dy)=>{c.beginPath();G.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]+dx,p[1]+dy));c.lineTo(X,Y);c.closePath()};
 c.save();zone(0,0);c.clip();c.globalCompositeOperation='source-atop';c.fillStyle=mix(C.st[2],C.st[0],.38);c.fillRect(TX,Y,90,120);c.restore();
 c.save();c.globalCompositeOperation='destination-out';zone(5,-6);c.fill();c.restore();
 for(let i=2;i<G.length;i+=1){const a=G[i-1],b=G[i];if(Math.abs(a[1]-b[1])<3)line(c,[[a[0]+4,a[1]-5.6],[Math.min(b[0]+5,TX+HC-3),b[1]-5.6]],A.RIM(.75),1.4)}
 if(big){/* les joints se sont ouverts : une fente qui s'élargit puis se referme, sa lèvre à la lune */
  const pi=A.pi;
  [[[TX-14,YT-2],[TX-16,YT+5],[TX-23,YT+9],[TX-24,YT+17],[TX-29,YT+25],[TX-28,YT+33]],[[TX+27,YT+40],[TX+29,YT+51],[TX+35,YT+60],[TX+38,YT+72],[TX+44,YT+84],[TX+48,YT+96],[TX+47,YT+112],[TX+51,YT+124]]].forEach((p0,j)=>{const r=rn(66+j),p=[];p0.forEach((a,i)=>{const b=p0[i+1];p.push(a);if(b)for(const u of [.36,.7])p.push([lp(a[0],b[0],u)+(r()-.5)*5,lp(a[1],b[1],u)+(r()-.5)*1.6])});const n=p.length-1,L=[],G=[];p.forEach(([x,y],i)=>{const w=(j?1.9:1.5)*Math.sin(Math.PI*Math.min(1,(i+.25)/(n+.25)))*(.7+.6*r());L.push([x-w/2,y+r()]);G.push([x+w/2,y-r()])});poly(c,[...L,...G.slice().reverse()],'#08161d');line(c,G,A.RIM(.45),.7);line(c,L,pi.NUIT(.5),.8)});
  c.save();c.globalCompositeOperation='destination-out';poly(c,[[TX-67,YC-14],[TX-47,YC-14],[TX-47,YC-1],[TX-67,YC-.5]],'#000');c.restore()}};
/* la lumière qui monte ne se pose que sur la pierre qui reste */
const reste=c=>{if(!E.deg)return;const big=E.deg>2,G=big?[[14,YC-20],[15,YC+3],[27,YC+4],[28,YC+13],[37,YC+13],[36,YT+3],[45,YT+4],[44,YT+21],[50,YT+22],[51,YT+42],[HC+24,YT+41]]:[[26,YC-20],[27,YC+3],[38,YC+4],[39,YC+13],[48,YC+13],[49,YT+2],[55,YT+3],[54,YT+12],[HC+24,YT+12]];const p=new Path2D();p.rect(-300,-300,1560,1140);G.concat([[HC+24,YC-20]]).forEach((q,i)=>p[i?'lineTo':'moveTo'](TX+q[0]+5,q[1]-6));p.closePath();c.clip(p,'evenodd')};
/* feuillage arraché au-dessus de lui */
const feuil=n=>{const t=E.deg;return v=>{const x=v[0];if(!t)return true;if(x>410&&x<850)return false;return!(t>2&&x>340&&x<410)}};
const murs=()=>!E.deg?WALL:[...WALL.slice(0,3),[507,592,33,24,0,1],...WALL.slice(4),[688,730,20,28,1,1]];
/* sol : dalles enfoncées, relevées ou fendues autour de lui ; après la Souche, brûlées, la braise dans les joints */
const M=[660,478],pres=(x,y)=>Math.hypot((x-M[0])/250,(y-M[1])/62);
const sol=c=>{if(!E.deg)return;const C=A.C(),t=E.deg;c.save();c.beginPath();c.rect(-300,GY+4,W+600,H-GY);c.clip();
 dalles((q,x,y,i,k)=>{const d=pres(x,y),p=pf(y),z=(k*91.7)%1;if(d>1.25)return;
  if(t>1){const a=cl(1.3-d,0,.8)*(.8+.5*z);if(a>.04){c.globalAlpha=Math.min(.86,a);poly(c,q,'#120d0b');c.globalAlpha=1}}
  if(z<.42&&d<1){const h=(6+z*20)*(.6+p),g=z<.2?1:-1,D=q.map((a,j)=>[a[0]+(j===1||j===2?-1:1)*(3+p*4),a[1]+(j<2?1:-.6)*(1+p)]),U=D.map((a,j)=>[a[0],a[1]-((g>0)===(j===1||j===2)?h:-1)]);
   poly(c,q,mix(C.terre,'#071318',.72));const f=w=>cl((t>1?.12:.4)+w,.02,1),tir=rn(Math.round(k*13+i*7)),b=[D[3],D[2]].map(a=>[a[0],a[1]+2+p*2]);/* la tranche, le flanc, le dessus : trois faces taillées */A.pi.taille(c,g>0?[D[1],D[2],U[2],U[1]]:[D[0],D[3],U[3],U[0]],f(-.24),tir,3);A.pi.taille(c,[b[0],b[1],U[2],U[3]],f(-.14),tir,3);A.pi.taille(c,[U[3],U[2],U[1],U[0]],f(.1+.16*z),tir,2.4);
   /* la terre au pied, tassée ; pas au ras du cadre, où l'on n'en verrait que la tête */if(b[0][1]<H-10)for(let j=0;j<6;j++){const u=(j+tir())/6,X=b[0][0]+(b[1][0]-b[0][0])*u,Y=b[0][1]+(b[1][1]-b[0][1])*u,s=(1.6+2.4*tir())*(.6+p),m=mix(t>1?'#1a1310':C.terre,'#071318',.35+.3*tir());poly(c,[[X-s*1.4,Y+s*.5],[X-s*.7,Y-s*.6],[X+s*.4,Y-s*.8],[X+s*1.4,Y+s*.5]],m)}}
  else if(z>.7&&d<.95){const m=.35+z*.3,P=[lpt(q[0],q[1],m),[x+(z-.8)*30,y-(q[2][1]-q[0][1])*.1],lpt(q[3],q[2],m+.08)];line(c,P,mix(C.terre,'#071318',.8),1.6+p*2.2);line(c,P.map(a=>[a[0]+1.4,a[1]+.6]),A.RIM(.3),.8)}
 });c.restore()};
const lpt=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
/* une braise : un filet effilé aux deux bouts, plus fort près d'un tiers, qui épouse le joint */
const fil=(c,a,b,k,w)=>{const m=lpt(a,b,.36),n=lpt(a,b,.7);poly(c,[a,[m[0],m[1]-w*.5],[n[0],n[1]-w*.22],b,[n[0],n[1]+w*.3],[m[0],m[1]+w*.42]],k)};
/* braises dans les joints, en direct : elles respirent et pâlissent, jamais de trait à travers une dalle */
const braise=(c,t)=>{const d=age(2);if(d<0)return;const f=d>90?.3:.5+.5*Math.exp(-d*.3);c.save();c.lineCap='round';c.globalCompositeOperation='lighter';dalles((q,x,y,i,k)=>{const z=(k*57.3)%1,e=pres(x,y);if(z>.34||e>.92)return;const p=pf(y),a=f*(1-e*.8)*(.65+.35*Math.sin(t*2.3+k*40));fil(c,[q[3][0]+4,q[3][1]+1.4],lpt(q[3],q[2],.35+z),'rgba(255,112,34,'+Math.min(1,a*1.7)+')',1.6+p*2);if(z<.2)fil(c,lpt(q[1],q[2],.1),q[2],'rgba(255,132,48,'+Math.min(1,a*1.6)+')',1.4+p*1.4)});c.restore()};
const noir=T=>E.deg<2?T:T.map((v,i)=>mix(v,'#0b0a0c',i===2?.3:.5));
return{reste,dalles,coupe,cimes,pierres,tour,feuil,murs,sol,braise,noir,brule:x=>x>560&&x<900}}
const dans=(e,fn)=>{const f=fixe;fixe=e;try{return fn()}finally{fixe=f}};
/* le contre de la rage 2 du cerf ôte le muret, celui des Égarés l'arbre : leurs calques se cuisent pendant la série qui le précède */
const rage2=()=>{if(LB.prep.reste())return;const c=ctxMain,t=gt,ph=S.ph;if(ph===1&&S.dk==='hard')LB.prep.lance(LB.mem.screen(),[CF3.cuitArbre]);
  else if(ph===3&&S.part===2)LB.prep.lance(LB.mem.screen(),[1,2].map(mur=>()=>LB.prep.sans(c,()=>{c.setTransform(c.canvas.width/W,0,0,c.canvas.width/W,0,0);dans({deg:2,marq:3,g:T.cerf[1],ar:E.ar,arbre:E.arbre,mur},()=>decor(c,W,H,t,{ph,ici:1,noCortege:true,noSonneur:true,branch(){}}))})))};
return{E,regle,cle,atelier,avance,rage2,T,
  /* fn se joue dans un état imposé */
  dans,get fixe(){return fixe}}})();
