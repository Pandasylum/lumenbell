/* ================= Les plans de la phase I ================= */
const NOTES={
entree:"Le Veilleur arrive. Le vieil homme veille, assis contre le géant endormi. Il se lève, prend sa lanterne et barre le passage.",
baton:"Bloquer, bloquer. La crosse frappe en descendant, puis revient en raclant le sol. La riposte part vers le géant : il se jette devant, un appui le touche.",
chaine:"Sauter, bloquer. Il décroche une chaîne avec sa crosse et la lance au ras du sol, puis la ramène sur la garde.",
vague:"Tenir, bloquer. La cendre de la salle se lève en mur et passe. La garde y tient un creux, réchauffé par la lanterne du Veilleur. Puis la crosse tombe.",
rassemblee:"Tenir puis relâcher, sauter. Il réunit la cendre autour de sa lanterne et la lance. Elle entre dans la boule, qui grossit. Relâcher quand elle tremble. Ensuite, il fend le sol.",
manquee:"Pas d'appui à temps : aucun PV perdu. Il se relève et se remet en garde, l'occasion est passée.",
rage1:"Rage 1, cinq gestes : bloquer, sauter, bloquer, tenir, bloquer. Le bras du géant perce la dune depuis son épaule et frappe avec lui, sans que le géant se réveille. Puis il s'y enfonce. Facile : deux gestes.",
ultime:"Ultime, cinq gestes. Il pose sa lanterne et se bat à deux mains, plus large et plus lourd. Aucune accélération. En Facile et Normal, le verre de la lanterne se fêle ici.",
relais:"Difficile seulement. L'un arme pendant que l'autre frappe : bloquer, sauter, bloquer, bloquer. Jamais deux coups ensemble.",
rage2:"Rage 2, Difficile seulement. Il arrache la grande chaîne du mur et la fait tourner : sauter, sauter, bloquer, tenir, bloquer.",
blessures:"Intact ; après la rage 1, mantelet déchiré et tunique ouverte ; après la rage 2, ou l'ultime sans rage 2, cape en lambeaux et verre fêlé.",
fin:"Le vieil homme tombe près de sa lanterne. Le géant ouvre les yeux, sa main perce la dune et s'abat au sol, l'autre reprend la barre. Il pousse, la dune s'écroule, il pose un pied et se déplie : début de la phase II."};
const E4=(o,...k)=>Object.assign({},o,...k);
/* ligne au sol, de a à b, un peu brisée */
const chemin=(a,b,seed)=>{const r=rn(seed),P=[];for(let i=0;i<=12;i++){const u=i/12;P.push([lp(a[0],b[0],u),lp(a[1],b[1],u)+(i%12?(r()-.5)*7:0)])}return P};
const sillonne=(c,t,a,Tt,P,seed,ph,h)=>{const u=Math.pow(S01(t,a,Tt-a),1.25);if(u<=0)return;if(ph==='sol')CD.sillon(c,P,u,t,seed,{al:1-S01(t,Tt+1.6,1.2)});else{CD.crete(c,P,t<Tt?u:1+(t-Tt)*1.1,t,h||54,seed);const e=P[P.length-1];CD.bouffee(c,e[0],e[1]+3,t-Tt+.05,50,(h||54)*1.15,seed,{dur:1.05,vx:-24})}};

/* bracelet de fer ouvert, au bout de la chaîne du sol */
const fer=(c,s)=>{c.scale(s,s);for(const [w,v,r] of [[9,.02,0],[6,.42,0],[1.6,.95,-1.6]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.lineCap='round';c.beginPath();c.arc(0,14,12.5+(w<3?1.6:0),-PI/2+.0,PI*.95);c.stroke();c.beginPath();c.arc(-3,13,12.5+(w<3?1.6:0),PI*1.12,PI*1.5);c.stroke()}};
/* ---- 1. bâton, aller et retour ---- */
const pBaton=()=>{const T1=2.2,T2=3.65,O=ouv(4.25),x1=xT(PO.frappe),x2=xT(PO.releve);return{id:'baton',g:'Sorts',lab:'Bâton, aller et retour',len:9.2,beats:[{k:'tap',t:T1,baton:1},{k:'tap',t:T2,baton:1}],ouv:O,sec:[[T1,5],[T2,6],[O.hit,8]],
 K:[[0,{...PO.garde}],[.75,{x:GX}],[1.35,{...PO.arme,x:x1+46}],[T1-.2,{...PO.arme,x:x1+34,rot:-.2,ba:-.55,st:1.1}],[T1,{...PO.frappe,x:x1},'vif'],[T1+.16,{...PO.rebond,x:x1+10},'out'],[T1+.6,{...PO.traine,x:x1+34}],[T2-.3,{...PO.traine,x:x1+38,st:-4.2,rot:-.04}],[T2,{...PO.releve,x:x2},'vif'],[T2+.18,{...PO.rebond,x:x2+12,st:-.6},'out'],...clesOuv(O)],
 dev(c,t,X){CD.emporte(c,t,T1-.24,T1+.02,X.bout,1,3);CD.emporte(c,t,T2-.34,T2+.1,X.bout,1.9,5);
  /* au retour, la crosse racle le sol : la cendre se lève avec elle, bute sur la garde et retombe côté Argenté */
  {const p=X.bout(T2-.2);CD.bouffee(c,p[0]-10,HY+2,t-T2+.2,54,60,8,{vx:-70,dur:1});CD.bouffee(c,GARDE[0]+22,GARDE[1]+46,t-T2,30,70,9,{vx:58,dur:1})}CD.bouffee(c,GARDE[0]+18,GARDE[1]+10,t-T1,24,34,6,{vx:52,dur:.8,n:8})},
 sol(c,t,X){const a=T1+.35,b=T2-.05,k=S01(t,a,b-a);if(k>0){const P=[];for(let i=0;i<=8;i++){const q=X.bout(lp(a,Math.min(t,b-.15),i/8));if(q[1]>HY-22)P.push([q[0],HY+5])}if(P.length>1){c.globalAlpha=.8*(1-S01(t,T2+2,1));LB.fx.brisure(c,P,1,4,T('cendre',.2),0);LB.fx.brisure(c,P.map(q=>[q[0],q[1]+2.6]),1,1.8,T('cendre',.86),0);c.globalAlpha=1}}}}};

/* ---- 2. chaîne au ras du sol ---- */
const pChaine=()=>{const T1=3.05,T2=4.75,O=ouv(5.45),lag=.13,
 cr={...PO.frappe,rot:.36,dy:17,ba:-3.75,br:66,st:-2.12,g:88},ti={...PO.arme,rot:-.2,dy:9,ba:-5.35,br:62,st:-4.6,g:112},la={...PO.frappe,rot:.32,dy:15,ba:-3.6,st:-1.98},le={...PO.arme,rot:-.22,ba:-1.25,br:70,st:.35,g:66},ab={...PO.frappe,rot:.34,dy:14,ba:-3.4,st:-1.7};
 const KY=[[0,[[448,453],[402,446],[352,461],[300,452]]],[1.65,[[448,453],[402,446],[352,461],[300,452]]],[2.35,[[600,400],[560,470],[480,448],[430,455]],'out'],[2.68,[[610,400],[660,452],[600,458],[545,455]]],[T1-lag,[[390,438],[330,456],[255,444],[185,453]],'vif'],[T1+.08,[[380,436],[270,458],[150,440],[30,448]],'lin'],[T1+.62,[[470,240],[350,150],[210,150],[90,300]]],[T2-.42,[[590,200],[600,80],[500,30],[390,70]]],[T2-lag,[[400,400],[372,210],[318,200],[GARDE[0]+6,GARDE[1]-14]],'vif'],[T2+.2,[[410,430],[392,380],[372,300],[352,372]],'out'],[T2+.6,[[448,450],[410,440],[372,458],[326,453]],'vif'],[12,[[448,450],[410,440],[372,458],[326,453]]]];
 return{id:'chaine',g:'Sorts',lab:'Chaîne au ras du sol',len:10.4,beats:[{k:'saut',t:T1},{k:'tap',t:T2}],ouv:O,sec:[[T1-.05,4],[T2,6],[O.hit,8]],
 K:[[0,{...PO.garde}],[.7,{}],[1.35,{...cr,x:530}],[1.65,{...cr,x:530,rot:.4}],[2.35,{...ti,x:566}],[2.68,{...ti,x:572,rot:-.26}],[T1-.1,{...la,x:520},'vif'],[T1+.14,{...la,x:516,st:-1.8}],[T1+.66,{...le,x:528}],[T2-.36,{...le,x:534,rot:-.28,st:.7}],[T2-.04,{...ab,x:500},'vif'],[T2+.3,{...ab,x:505,rot:.2}],...clesOuv(O)],
 sol(c,t,X){/* la cendre qui la couvrait */const a=S01(t,1.65,.5);if(a<1){c.globalAlpha=1-a;for(const [x,l] of [[330,34],[388,30],[436,24]]){CD.nuage(c,[0,1,2,3].map(i=>[x+(i-1.5)*l*.42,457+Math.abs(i-1.5)*2,l*.17]),.52,1)}c.globalAlpha=1}},
 fouetP(t,X){const w=t<1.62||t>T2+.45?null:X.G.crosse;return CD.fouet(KY,t,lag,w,HY+2)},
 dos(c,t,X){},
 mil(c,t,X){CD.bouffee(c,420,HY+2,t-1.68,90,40,21,{vx:60});},
 dev(c,t,X){const P=this.fouetP(t,X);CD.maillons(c,P,9.4,.52,{sol:HY+3});const e=P[P.length-1],q=P[P.length-3];c.save();c.translate(e[0],e[1]);c.rotate(Math.atan2(e[1]-q[1],e[0]-q[0])-PI/2);fer(c,1);c.restore();
  /* rase le sol : une gerbe continue court avec elle */if(t>T1-.36&&t<T1+.9){const f=s=>{const p=CD.fouet(KY,s,lag,X.Gt(s).crosse,HY+2);return p[p.length-1]};CD.emporte(c,t,T1-.34,T1+.12,f,1.8,31)}CD.bouffee(c,150,HY+3,t-T1-.02,70,38,23,{vx:-60,dur:.9});
  CD.bouffee(c,340,HY+3,t-T2-.42,60,30,24,{dur:.9})}}};

/* ---- 3. vague de cendre ---- */
const vagueDe=(c,t,t0,T0,T1,dev,V)=>{const a=S01(t,t0,.2)*(1-S01(t,T1+.35,.55));if(a<=0)return;const f=t<T0?lp(455,HX+88,Math.pow(S01(t,t0,T0-t0),1.35)):lp(HX+88,-430,S01(t,T0,.75)),xs=lp(690,60,ez(S01(t,T1-.35,1))),H=lp(30,232,ez(S01(t,t0,T0-t0)))*(1-.5*S01(t,T1-.2,.7));CD.vague(c,t,f,Math.max(xs,f+40),H,HY+4,V,dev,a)};
const GV=[HX+30,HY-74,88];
const pVague=()=>{const t0=2.05,TA=2.75,TB=4.3,T2=5.45,O=ouv(6.05),pu={...PO.traine,x:548,rot:-.14,dy:14,ba:-5.6,st:-4.35,g:96},x2=xT(PO.estoc);return{id:'vague',g:'Sorts',lab:'Vague de cendre',len:11,beats:[{k:'tenir',from:TA-.35,t:TB},{k:'tap',t:T2,baton:1}],ouv:O,sec:[[TA,5],[T2,6],[O.hit,8]],
 K:[[0,{...PO.garde}],[.7,{}],[1.45,{...pu}],[1.85,{...pu,rot:-.2,dy:18}],[2.25,{...PO.releve,x:512,rot:.3,st:TAU-1.15,brut:'st',ba:-3.1},'vif'],[2.6,{...PO.releve,x:508,rot:.24,st:-.9,ba:-2.8}],[TB-.1,{...PO.releve,x:508,rot:.2,st:-1,ba:-2.8}],[T2-.42,{...PO.estocArme,x:x2+52}],[T2-.17,{...PO.estocArme,x:x2+48,rot:-.18}],[T2,{...PO.estoc,x:x2},'vif'],[T2+.2,{...PO.rebond,x:x2+20},'out'],...clesOuv(O)],
 sol(c,t){CD.bouffee(c,600,HY+4,t-1.5,60,40,44,{})},
 dos(c,t,X){vagueDe(c,t,t0,TA,TB,0,GV)},
 dev(c,t,X){vagueDe(c,t,t0,TA,TB,1,GV);CD.emporte(c,t,1.95,2.35,X.bout,2.2,41);CD.emporte(c,t,T2-.2,T2,X.bout,1.2,43);CD.bouffee(c,GARDE[0]+26,GARDE[1]+6,t-T2,30,40,45,{vx:60,dur:.9})}}};

/* ---- 4. cendre rassemblée ---- */
const BC=[HX+66,HY-96];
const pRass=()=>{const t0=1.25,tj=2.65,tc=2.8,tp=4.15,tr=4.6,T2=6.6,O=ouv(7.3),hx=530,Ch=chemin([468,HY+4],[HX,HY+5],7);
 const nuee=t=>{const a=S01(t,t0,1.2),k=1-ez(S01(t,tc+.1,tp-tc-.1)),j=ez(S01(t,tj-.05,.42));return{r:62*ez(a)*(.25+.75*k)*(t<tp?1:0),j,k}};
 const centre=(t,X)=>{const n=nuee(t),l=X.Gt(Math.min(t,tj)).lant;return[lp(l[0],404,n.j),lp(l[1]-6,330,n.j)]};
 return{id:'rassemblee',g:'Sorts',lab:'Cendre rassemblée',len:12.2,beats:[{k:'tenir',from:tc-.1,t:tr,rel:1},{k:'saut',t:T2}],ouv:O,sec:[[tr,4],[tr+.42,6],[5.98,7],[O.hit,8]],
 K:[[0,{...PO.garde}],[.6,{}],[1.3,{...PO.garde,x:hx,rot:-.12,la:4.45,lr:82,ec:8}],[tj-.25,{...PO.garde,x:hx,rot:-.2,la:4.75,lr:80,ec:10,dy:4}],[tj+.05,{...PO.garde,x:hx-14,rot:.24,la:3.5,lr:82,ec:18,dy:8},'vif'],[tp,{...PO.garde,x:hx-14,rot:.18,la:3.5,lr:80,ec:16,dy:7}],[tr+.4,{...PO.garde,x:hx-10,rot:.12,la:3.8,lr:70,ec:14,dy:6}],[tr+.52,{...PO.touche,x:hx+16,rot:-.22,dy:12,la:4.4,lr:50,ba:-5.1,st:.12},'out'],[5.45,{...PO.planteHaut,x:hx+8}],[5.82,{...PO.planteHaut,x:hx+6,rot:-.14,ba:-2.2,g:64}],[5.98,{...PO.plante,x:hx-6,st:0},'vif'],[T2+.2,{...PO.plante,x:hx-6,st:0,rot:.14}],...clesOuv(O)],
 sol(c,t){sillonne(c,t,6.0,T2,Ch,61,'sol')},
 dos(c,t,X){/* elle monte du sol et des dunes, une spirale autour de la lanterne */const n=nuee(t);if(t<t0||n.r<1)return;const C=centre(t,X);X.C=C;X.r=n.r;
  if(t<tj+.1)for(let i=0;i<46;i++){const b=t0+1.1*H2(i,3),u=S01(t,b,.75);if(u<=0||u>=1)continue;const x0=lp(350,790,H2(i,1)),a=i*2.4+u*5,R=(1-u)*80+14,e=u*u*(3-2*u);CD.flocon(c,lp(x0,C[0],e)+Math.cos(a)*R*Math.sin(PI*u),lp(HY-4,C[1],e)+Math.sin(a)*R*.5*Math.sin(PI*u),a,.28+.36*H2(i,5))}
  CD.tourbillon(c,t,C[0],C[1],n.r*(1+.35*n.j*n.k),0,jour(C[0]))},
 mil(c,t,X){if(X.C)CD.tourbillon(c,t,X.C[0],X.C[1],X.r*(1+.35*nuee(t).j*nuee(t).k),1,jour(X.C[0]));sillonne(c,t,6.0,T2,Ch,61,'crete',58)},
 dev(c,t,X){const C=centre(t,X);CD.VX.charge(c,t,{t0:tc,tp,tr,C:BC,seed:9,mat:'cendre',R:25,sillage:'rgba(203,199,194,.5)',src:(i,h,w)=>[C[0]+Math.cos(i*2.4)*34,C[1]+Math.sin(i*2.4)*22],puce:(c,x,y,a,s)=>CD.flocon(c,x,y,a,s*1.9)});
  /* relâchée : la boule repart vers lui et crève sur son manteau */const e=tr+.42,G=X.Gt(tr+.4).poitrine;if(t>=tr&&t<e){const u=S01(t,tr,.42),k=u*u*.6+u*.4,p=[lp(BC[0],G[0]-14,k),lp(BC[1],G[1],k)-26*Math.sin(PI*k)],B=[];for(let i=0;i<13;i++){const s=k-i*.022;if(s<0)continue;B.push([lp(BC[0],G[0]-14,s)+(H2(i,2)-.5)*8,lp(BC[1],G[1],s)-26*Math.sin(PI*s)+(H2(i,3)-.5)*9,(19-i*1.25)])}CD.nuage(c,B,.62);LB.fx.gerbe(c,BC[0],BC[1],cl((t-tr)/.4),14,70,'#ffd58a',3)}
  CD.bouffee(c,G[0]-6,G[1]+16,t-e,62,64,71,{vx:52,dur:1.2,v:.66,n:16});
  /* talon du bâton : la dalle saute */{const g=X.Gt(5.98).talon;CD.bouffee(c,g[0]-8,HY+4,t-5.98,64,44,72,{dur:1,vx:-20})}}}};

/* ---- 5. ouverture manquée ---- */
const pManque=()=>{const T1=1.7,O=ouv(2.5,{manque:1}),x1=xT(PO.frappe);return{id:'manquee',g:'Ouvertures',lab:'Ouverture manquée',len:7,beats:[{k:'tap',t:T1,baton:1}],ouv:O,sec:[[T1,5]],
 K:[[0,{...PO.garde}],[.35,{x:GX}],[.9,{...PO.arme,x:x1+40}],[T1-.2,{...PO.arme,x:x1+34,rot:-.2}],[T1,{...PO.frappe,x:x1},'vif'],[T1+.2,{...PO.rebond,x:x1+14},'out'],...clesOuv(O)],dev(c,t,X){CD.emporte(c,t,T1-.24,T1+.02,X.bout,1,3);CD.bouffee(c,GARDE[0]+18,GARDE[1]+10,t-T1,24,34,6,{vx:52,dur:.8,n:8})}}};

/* ================= Le bras du géant (rage 1, relais) =================
   Son bras lointain, attaché à son épaule : il perce la crête de la dune par-derrière, passe devant pour frapper, puis s'enfonce au même endroit. Sa main proche, elle, dort toujours dans la cendre. */
const BR={bas:BAS,sort:{hx:662,hy:212,am:4.51,s:-1,sx:-6,sy:-8,f:.15,e:1,av:0},leve:{hx:630,hy:212,am:3.96,s:-1,sx:4,sy:-10,f:.85,e:.3,av:1},poing:{hx:562,hy:418,am:PI*.8,s:1,sx:-22,sy:6,f:1,e:0,av:1},pose:{hx:574,hy:430,am:PI-.06,s:1,sx:-16,sy:4,f:.45,e:.6,av:1},
  griffe:{hx:604,hy:330,am:PI*.86,s:1,sx:-4,sy:-4,f:.3,e:1,av:1},balaie:{hx:526,hy:420,am:PI*.96,s:1,sx:-26,sy:6,f:.5,e:.8,av:1},pointe:{hx:508,hy:334,am:PI*.98,s:1,sx:-28,sy:2,f:.95,e:.1,av:1}};
/* il sort en a, il rentre en b */
const sortir=a=>[[a,BR.bas],[a+.42,BR.sort,'out']],rentrer=b=>[[b-.5,{...BR.sort,av:1}],[b-.48,BR.sort],[b,BR.bas,'in']];
const brasGeant=(c,B,t)=>{if(!(B.av>0))return;const {E,H}=bras3(B,t);
  if(H[1]>370){c.fillStyle='rgba(5,5,9,.4)';c.beginPath();c.ellipse(H[0]-16,HY+4,64,7,0,0,TAU);c.fill()}avantBrasGeant(c,B,t);
  for(let i=0;i<5;i++){const u=(t*.9+i*.2)%1;c.fillStyle=T('cendre',.75,.8*(1-u));c.fillRect(lp(E[0],H[0],H2(i,3))+Math.sin(i*5)*12,lp(E[1],H[1],H2(i,3))+16+u*u*90,2.6,2)}};
/* la dune garde la trace : la crête s'ouvre là où le bras l'a percée, la cendre glisse sur la pente */
const breche=(c,t,a)=>{const k=ez(S01(t,a,.3));if(k<=0)return;c.save();c.globalAlpha*=k;/* des éboulis clairs sur la pente, aucun trou noir */
  K5.depot(c,612,676,413,13,61);K5.depot(c,664,738,391,11,62);K5.depot(c,586,640,428,9,63);c.restore();for(let i=0;i<14;i++){const u=(t*(.5+.3*H2(i,71))+H2(i,72))%1,x=lp(640,716,H2(i,73));c.fillStyle=T('cendre',.85,.8*k*Math.sin(PI*u)*(1-S01(t,a+2.5,3)*.7));c.fillRect(x-u*34,402-(x-640)*.42+u*u*34,2.6,1.8)}};
const poussiere=(c,t,t0,n,seed,sauf)=>{/* la voûte lâche sa cendre */for(let i=0;i<n;i++){const d=t-t0-H2(i,seed)*.5,x=lp(40,930,(i+.5)/n);if(sauf&&x>sauf[0]&&x<sauf[1])continue;if(d>0&&d<2.6)D5.coulee(c,lp(40,930,(i+.5)/n)+30*(H2(i,seed+1)-.5),70,310*Math.min(1,d*1.5),t,i*2,1.6*(1-S01(d,1.5,1.1)))}};
const nuitDe=(a,b,k)=>t=>k*ez(S01(t,a,.6))*(1-ez(S01(t,b,.9)));

/* ---- 6. rage 1 : le bras du géant ---- */
const pRage1=()=>{const A1=3.5,A2=5.05,A3=6.2,H0=7.55,H1=8.75,A5=10.0,O=ouv(10.75,{gros:1}),x1=xT(PO.frappe),x2=xT(PO.releve),fr=x=>({...PO.frappe,x}),Ch=chemin([556,HY+6],[HX,HY+6],17),tp=4.4;
 const B=piste([[0,BR.bas],...sortir(1.75),[3.4,{...BR.sort,hy:206,am:4.4}],[4.0,BR.leve],[tp-.2,{...BR.leve,hy:216}],[tp,BR.poing,'vif'],[tp+.9,BR.pose],[6.5,BR.pose],[7.0,BR.griffe],[H0-.2,BR.balaie,'vif'],[H1-.1,{...BR.balaie,hx:538}],[H1+.45,BR.leve],[A5-.2,{...BR.leve,hy:214}],[A5,BR.pointe,'vif'],[A5+.6,{...BR.leve,f:.3,e:.8}],[O.hit,{...BR.leve,f:.2,e:1}],[O.hit+.6,BR.pose],...rentrer(O.hit+1.9)]);
 return{BG:B,id:'rage1',g:'Rages',lab:'Rage 1 · Le bras du géant',len:16.4,beats:[{k:'tap',t:A1,baton:1},{k:'saut',t:A2},{k:'tap',t:A3,baton:1},{k:'tenir',from:H0-.35,t:H1},{k:'tap',t:A5,baton:1,f:1.3}],ouv:O,sec:[[1.0,5],[1.8,7],[A1,5],[tp,10],[A2,5],[A3,5],[H0,6],[A5,9],[O.hit,14]],nuit:nuitDe(.8,O.hit+.6,.3),bl:t=>t>O.hit+.05?1:0,
 K:[[0,{...PO.garde}],[.45,{}],[.8,{...PO.planteHaut,x:GX+10,rot:-.16}],[1.0,{...PO.plante,x:GX,st:0,dy:10},'vif'],[1.6,{...PO.plante,x:GX,st:0,dy:6,la:4.4,lr:82,tx:-.12}],[2.6,{...PO.plante,x:GX-4,st:0,dy:4,la:4.5,lr:84,tx:-.12}],[A1-.55,{...PO.arme,x:x1+44}],[A1-.2,{...PO.arme,x:x1+36,rot:-.2,ba:-.55}],[A1,fr(x1),'vif'],[A1+.2,{...PO.rebond,x:x1+16},'out'],[A2-.2,{...PO.traine,x:x1+44}],[A3-.32,{...PO.traine,x:x1+40,st:-4.2,rot:-.04}],[A3,{...PO.releve,x:x2},'vif'],[A3+.25,{...PO.rebond,x:x2+18},'out'],[H0-.5,{...PO.garde,x:520,la:4.3,lr:80}],[H1,{...PO.garde,x:520,rot:.1,la:4.3,lr:80}],[A5-.5,{...PO.arme,x:x1+50}],[A5-.2,{...PO.arme,x:x1+42,rot:-.24,ba:-.5}],[A5,fr(x1),'vif'],[A5+.25,{...PO.rebond,x:x1+24},'out'],...clesOuv(O)],
 sol(c,t){breche(c,t,1.8);sillonne(c,t,tp,A2,Ch,63,'sol')},
 /* le bras est devant lui, sauf quand il se jette pour le couvrir */bras(c,t){brasGeant(c,B(t),t);CD.bouffee(c,676,388,t-1.8,84,84,81,{dur:1.6,n:26});CD.bouffee(c,556,HY+6,t-tp,110,84,82,{dur:1.3,n:22});CD.bouffee(c,680,386,t-O.hit-1.7,80,46,83,{dur:1.5})},
 dos(c,t,X){if(t>A5+.6)this.bras(c,t);vagueDe(c,t,H0-.75,H0,H1,0,GV)},
 mil(c,t){if(t<=A5+.6)this.bras(c,t);sillonne(c,t,tp,A2,Ch,63,'crete',72)},
 dev(c,t,X){poussiere(c,t,1.0,7,3);poussiere(c,t,tp,5,5);vagueDe(c,t,H0-.75,H0,H1,1,GV);CD.emporte(c,t,A1-.24,A1+.02,X.bout,1,3);CD.emporte(c,t,A3-.3,A3+.08,X.bout,1.9,5);CD.emporte(c,t,A5-.24,A5+.02,X.bout,1.4,7);const G=X.Gt(O.hit).flanc;lambeaux(c,G[0]+4,G[1]-8,t-O.hit-.04,7,13)}}};

/* ---- 7. relais (Difficile, après la rage) ---- */
const pRelais=()=>{const A1=1.9,A2=3.2,A3=4.6,A4=5.55,O=ouv(6.3),x1=xT(PO.frappe),x2=xT(PO.releve),tp=2.55,Ch=chemin([556,HY+6],[HX,HY+6],17),B=piste([[0,BR.bas],...sortir(.35),[1.75,BR.leve],[tp-.2,{...BR.leve,hy:214}],[tp,BR.poing,'vif'],[3.4,BR.pose],[4.5,BR.griffe],[A4-.24,{...BR.griffe,hy:330,hx:640}],[A4,BR.pointe,'vif'],[A4+.5,BR.pose],[O.hit+.4,BR.pose],...rentrer(O.hit+1.7)]);
 return{BG:B,id:'relais',g:'Difficile',lab:'Le relais',len:10.8,beats:[{k:'tap',t:A1,baton:1},{k:'saut',t:A2},{k:'tap',t:A3,baton:1},{k:'tap',t:A4}],ouv:O,sec:[[A1,5],[tp,9],[A2,4],[A3,5],[A4,8],[O.hit,8]],bl:()=>1,
 K:[[0,{...PO.garde}],[.5,{}],[A1-.5,{...PO.arme,x:x1+42}],[A1-.2,{...PO.arme,x:x1+34,rot:-.2,ba:-.55}],[A1,{...PO.frappe,x:x1},'vif'],[A1+.2,{...PO.rebond,x:x1+16},'out'],[A2,{...PO.traine,x:x1+44}],[A3-.32,{...PO.traine,x:x1+40,st:-4.2,rot:-.04}],[A3,{...PO.releve,x:x2},'vif'],[A3+.2,{...PO.rebond,x:x2+20},'out'],[A4,{...PO.garde,x:x2+110}],...clesOuv(O)],
 sol(c,t){breche(c,t,.4);sillonne(c,t,tp,A2,Ch,63,'sol')},bras(c,t){brasGeant(c,B(t),t);CD.bouffee(c,676,388,t-.4,84,84,81,{dur:1.6,n:26});CD.bouffee(c,556,HY+6,t-tp,110,84,82,{dur:1.3,n:22});CD.bouffee(c,680,386,t-O.hit-1.5,80,46,83,{dur:1.5})},dos(c,t){if(t>A4+.6)this.bras(c,t)},mil(c,t){if(t<=A4+.6)this.bras(c,t);sillonne(c,t,tp,A2,Ch,63,'crete',72);
  /* le poing chasse un bloc de cendre dure, qui file sur la garde */pave(c,t,A4-.3,A4,[474,336],GARDE)},
 dev(c,t,X){CD.emporte(c,t,A1-.24,A1+.02,X.bout,1,3);CD.emporte(c,t,A3-.3,A3+.08,X.bout,1.9,5)}}};
/* pavé arraché à la dalle : il file sans s'arrêter, éclate sur la garde, ses morceaux repartent */
const pave=(c,t,a,b,A,Z)=>{if(t<a||t>b+1)return;const pi=(x,y,s,q,k)=>{c.save();c.translate(x,y);c.rotate(q);c.scale(s,s);poly(c,[[-20,-12],[10,-16],[21,-2],[14,14],[-14,15],[-22,3]],T('pierre',.26));poly(c,[[-20,-12],[10,-16],[16,-5],[-10,-1]],T('pierre',.66+k));poly(c,[[-20,-12],[-10,-1],[-14,15],[-22,3]],T('pierre',.44));brise(c,[[-20,-12],[10,-16],[21,-2]],T('pierre',.9),1.3);c.restore()};
  if(t<b){const u=(t-a)/(b-a),x=lp(A[0],Z[0]+14,u),y=lp(A[1],Z[1],u)-26*Math.sin(PI*u);pi(x,y,1,-u*3,0);const G=[];for(let i=0;i<14;i++){const s=u-i*.03;if(s>0)G.push([lp(A[0],Z[0]+14,s)+(H2(i,2)-.5)*18,lp(A[1],Z[1],s)-26*Math.sin(PI*s)+(H2(i,4)-.5)*20,1.4+2.4*H2(i,6),i])}CD.grains(c,G,.74)}
  else{const d=t-b;for(let i=0;i<6;i++){const z=H2(i,8),vx=70+170*z,vy=-(140+180*H2(i,9)),y=Math.min(HY+6,Z[1]+vy*d+700*d*d/2);pi(Z[0]+14+vx*d,y,(.24+.28*z)*(1-S01(d,.7,.3)),i+d*8*(y<HY?1:0),0)}CD.bouffee(c,Z[0]+22,Z[1]+12,d,34,40,87,{vx:70,dur:.8})}};

/* ---- 8. rage 2 (Difficile) : la grande chaîne du mur ---- */
const pRage2=()=>{const A1=3.2,A2=4.5,A3=5.95,H0=7.2,H1=8.5,A5=9.75,O=ouv(10.5,{gros:1}),lag=.12,AN=[603,126];
 const f=(a,b,c)=>[AN,a,b,c],KY=[[0,f([603,170],[602,212],[600,252])],[1.3,f([603,170],[602,212],[600,252])],[1.9,f([606,190],[590,270],[560,330])],[2.55,f([700,230],[800,250],[880,330])],[A1-lag,f([520,400],[330,500],[HX,450])],[A1+.12,f([470,420],[200,480],[20,400])],[A1+.45,f([400,330],[150,330],[-60,210])],[A2-lag,f([430,440],[300,500],[HX,450])],[A2+.12,f([560,460],[420,500],[350,440])],[A2+.6,f([720,140],[880,140],[930,60])],[A3-.45,f([700,60],[840,20],[800,-40])],[A3-lag,f([520,30],[380,130],[GARDE[0]+38,GARDE[1]-52]),'vif'],[A3+.25,f([540,300],[430,430],[400,440]),'out'],[H0-.6,f([680,250],[720,440],[660,452])],[H0-.2,f([560,420],[420,480],[380,446])],[H0+.1,f([640,420],[600,470],[640,452])],[H0+.4,f([560,420],[430,480],[390,446])],[H0+.7,f([640,420],[600,470],[650,452])],[H0+1.0,f([560,420],[430,480],[390,446])],[H1,f([700,300],[760,420],[790,300])],[A5-.4,f([690,120],[820,60],[860,20])],[A5-lag,f([520,40],[380,130],[GARDE[0]+38,GARDE[1]-52]),'vif'],[A5+.25,f([560,300],[450,420],[430,440]),'out'],[O.ts,f([590,260],[560,420],[500,452])],[O.hit,f([590,260],[560,420],[500,452])],[O.hit+.5,f([600,300],[560,470],[480,456]),'vif'],[30,f([600,300],[560,470],[480,456])]];
 const hk=t=>S01(t,1.35,.25)*(1-S01(t,O.to,.3)),x3=505;
 return{id:'rage2',g:'Difficile',lab:'Rage 2 · La grande chaîne',len:16.2,beats:[{k:'saut',t:A1},{k:'saut',t:A2},{k:'tap',t:A3,f:1.3},{k:'tenir',from:H0-.35,t:H1},{k:'tap',t:A5,f:1.4}],ouv:O,sec:[[1.4,5],[A1,7],[A2,7],[A3,9],[H0,6],[A5,10],[O.hit,14]],nuit:nuitDe(.8,O.hit+.6,.3),bl:t=>t>O.hit+.05?2:1,decor:()=>({chaine:0}),
 K:[[0,{...PO.garde}],[.5,{}],[1.35,{...PO.arme,x:545,ba:-1.2,br:70,st:.05,g:62,rot:-.1}],[1.9,{...PO.rebond,x:520,rot:.14,dy:10,st:-.55}],[2.55,{...PO.arme,x:x3+20,rot:-.24,ba:-.5,st:1.05}],[A1-.05,{...PO.frappe,x:x3-20,dy:14},'vif'],[A1+.4,{...PO.frappe,x:x3-20,rot:.2}],[A2,{...PO.traine,x:x3+6,rot:-.05}],[A2+.6,{...PO.arme,x:x3+14,ba:-1.1,st:.5,g:64}],[A3-.35,{...PO.arme,x:x3+18,ba:-1.1,rot:-.26,st:.6,g:64}],[A3-.05,{...PO.frappe,x:x3-14,rot:.34,dy:14},'vif'],[H0-.55,{...PO.arme,x:x3+10,st:.7}],[H0-.2,{...PO.frappe,x:x3-6,dy:12},'vif'],[H0+.1,{...PO.rebond,x:x3,st:-.7}],[H0+.4,{...PO.frappe,x:x3-6,dy:12}],[H0+.7,{...PO.rebond,x:x3,st:-.7}],[H0+1,{...PO.frappe,x:x3-6,dy:12}],[H1+.1,{...PO.rebond,x:x3+6}],[A5-.35,{...PO.arme,x:x3+16,ba:-1.1,rot:-.28,st:.65,g:64}],[A5-.05,{...PO.frappe,x:x3-18,rot:.36,dy:15},'vif'],[A5+.35,{...PO.frappe,x:x3-14,rot:.2}],...clesOuv(O)],
 ligne(t,X){const P=CD.fouet(KY,t,lag,AN,HY+4),k=hk(t);if(k>0){const q=X.G.crosse;let j=0,m=1e9;P.forEach((p,i)=>{if(i<4||i>26)return;const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<m){m=d;j=i}});if(!j)j=12;const p=P[j],kk=k*(1-S01(m,70,110)),dx=(q[0]-p[0])*kk,dy=(q[1]-p[1])*kk;P.forEach((z,i)=>{const w=Math.exp(-Math.pow((i-j)/11,2))*Math.min(1,i/4)*Math.min(1,(40-i)/8);z[0]+=dx*w;z[1]+=dy*w})}return P},
 dos(c,t,X){if(t<1.4)this.chaine(c,t,X);vagueDe(c,t,H0-.75,H0,H1,0,GV)},
 chaine(c,t,X){const P=this.ligne(t,X);CD.maillons(c,P,14.5,.5,{sol:HY+5});const e=P[P.length-1],q=P[P.length-4];c.save();c.translate(e[0],e[1]);c.rotate(Math.atan2(e[1]-q[1],e[0]-q[0])-PI/2);DZ.pose(c,S1.fer);c.restore()},
 mil(c,t,X){},
 dev(c,t,X){if(t>=1.4)this.chaine(c,t,X);poussiere(c,t,1.4,7,3);poussiere(c,t,A3,6,6);poussiere(c,t,A5,6,8);const fin=s=>{const p=CD.fouet(KY,s,lag,AN,HY+4);return p[p.length-1]};CD.emporte(c,t,A1-.4,A1+.15,fin,2.4,31);CD.emporte(c,t,A2-.3,A2+.15,fin,2.4,33);CD.bouffee(c,HX-20,HY+5,t-A1,90,48,23,{vx:-90});CD.bouffee(c,HX+40,HY+5,t-A2,90,48,24,{vx:90});CD.bouffee(c,GARDE[0]+30,GARDE[1]+20,t-A3,44,50,25,{vx:80,dur:.9});for(let i=0;i<3;i++)CD.bouffee(c,390,HY+6,t-H0+.2-i*.6,90,60,90+i,{vx:-60});vagueDe(c,t,H0-.75,H0,H1,1,GV);CD.bouffee(c,GARDE[0]+30,GARDE[1]+20,t-A5,50,56,26,{vx:90,dur:1});CD.bouffee(c,520,HY+6,t-O.hit-.4,110,50,27,{});
  verre(c,X.Gt(O.hit).lant,t-O.hit-.05)}}};
/* éclats du verre de la lanterne : petites lames d'argent qui tombent */
const verre=(c,p,d)=>{if(d<0||d>1.6)return;for(let i=0;i<9;i++){const a=H2(i,61),b=H2(i,62),x=p[0]+(a-.5)*120*d,y=Math.min(HY+3,p[1]-60*b*d+480*d*d/2),z=(3+4*b)*(1-S01(d,1.1,.5)),q=i+d*9;poly(c,[[x+Math.cos(q)*z,y+Math.sin(q)*z],[x-Math.sin(q)*z*.4,y+Math.cos(q)*z*.4],[x-Math.cos(q)*z*.7,y-Math.sin(q)*z*.7]],T('argent',.55+.45*Math.abs(Math.sin(q))))}};

/* ---- 9. ultime : à deux mains ---- */
const DM={arme:{sol:0,rot:-.2,dy:6,ec:16,ba:-1.35,br:62,kb:1,st:.75,g:50,deux:1,d2:30},frappe:{sol:0,rot:.36,dy:15,ec:26,ba:-3.5,br:64,kb:1,st:-1.86,g:48,deux:1,d2:26},bas:{sol:0,rot:.05,dy:14,ec:20,ba:.95,br:60,kb:1,st:1.95,g:66,deux:1,d2:-28},garde:{sol:0,rot:.12,dy:7,ec:18,ba:2.0,br:50,kb:1,st:-.62,g:62,deux:1,d2:34},plante:{sol:1,rot:.12,dy:9,ec:16,ba:2.75,br:68,kb:1,st:-.16,g:100,deux:1,d2:22}};
const LP=[640,464];
const pUltime=()=>{const A1=4.1,A2=5.4,A3=6.75,H0=8.2,H1=9.5,A6=10.75,O=ouv(11.5,{gros:1,ult:1}),x1=xT(DM.frappe),es={...DM.frappe,rot:.4,g:30,st:-1.7},x3=xT(es),Ch=chemin([430,HY+6],[HX,HY+6],27);
 return{id:'ultime',g:'Ultime',lab:'Il pose sa lanterne',len:17.6,beats:[{k:'tap',t:A1,baton:1,f:1.3},{k:'saut',t:A2},{k:'tap',t:A3,baton:1,f:1.2},{k:'tenir',from:H0-.35,t:H1},{k:'tap',t:A6,baton:1,f:1.6}],ouv:O,sec:[[A1,9],[A2,6],[A3,7],[H0-.7,8],[A6,12],[O.hit,18]],nuit:nuitDe(1.6,O.hit+.8,.34),bl:t=>t>O.hit+.05?2:1,
 K:[[0,{...PO.garde}],[.5,{}],[1.2,{...PO.garde,x:676,la:3.7,lr:64,dy:4}],[1.75,{...PO.genou,x:690,rot:.3,dy:30,la:2.45,lr:66}],[2.05,{...PO.genou,x:690,rot:.3,dy:30,la:2.45,lr:66}],[2.06,{pose2:1}],[2.6,{...DM.garde,deux:0,la:2.6,lr:50,x:650}],[3.1,{...DM.garde,x:540}],[A1-.55,{...DM.arme,x:x1+52}],[A1-.2,{...DM.arme,x:x1+42,rot:-.28,st:.95}],[A1,{...DM.frappe,x:x1},'vif'],[A1+.25,{...DM.garde,x:x1+22},'out'],[A2-.5,{...DM.bas,x:x1+66}],[A2-.3,{...DM.bas,x:x1+64,rot:-.06}],[A2-.06,{...DM.frappe,x:x1+36,ba:-3.75,st:-2.02,dy:20},'vif'],[A2+.3,{...DM.garde,x:x1+44}],[A3-.45,{...DM.garde,x:x3+70,rot:-.14,st:-1.4,g:96,d2:-26}],[A3-.18,{...DM.garde,x:x3+64,rot:-.2,st:-1.5,g:100,d2:-26}],[A3,{...es,x:x3},'vif'],[A3+.3,{...DM.garde,x:x3+36},'out'],[H0-1.0,{...DM.arme,x:500,ba:-1.7,st:.0,g:44}],[H0-.7,{...DM.plante,x:496,dy:16},'vif'],[H1,{...DM.plante,x:496,dy:13}],[A6-.6,{...DM.arme,x:x1+60}],[A6-.2,{...DM.arme,x:x1+46,rot:-.34,st:1.1}],[A6,{...DM.frappe,x:x1,dy:19},'vif'],[A6+.3,{...DM.garde,x:x1+20},'out'],
  [O.to+.15,{...DM.garde,x:x1+30}],[O.to+.42,{...DM.garde,x:500,tx:-.16,deux:.2,la:4,lr:70}],[O.to+.68,{...PO.ouvert,x:556,rot:-.06,saut:34,vent:-18,la:3.7}],[O.tc,{...PO.ouvert,x:592,saut:0,vent:-6,la:3.7}],[O.hit,{...PO.ouvert,x:594,rot:-.17,la:3.7,vent:0}],[O.hit+.1,{...PO.touche,x:630,vent:-34,la:3.6},'out'],[O.hit+.7,{...PO.touche,x:662,rot:-.36,vent:-6,la:3.4}],[O.hit+1.4,{...PO.plie,x:686,la:2.7,lr:56}],[O.hit+2.3,{...PO.genou,x:692,la:2.5,lr:50}],[30,{...PO.genou,x:692,la:2.5,lr:50}]],
 sol(c,t,X){sillonne(c,t,A2-.12,A2+.0001,Ch,64,'sol')},
 dos(c,t,X){CD.bouffee(c,496,HY+6,t-H0+.7,110,70,95,{});vagueDe(c,t,H0-.7,H0,H1,0,GV)},mil(c,t){if(t>=2.05)lampe(c,t,t>O.hit?1:0,t>O.hit?lp(1,.62,S01(t,O.hit,1)):1)},
 dev(c,t,X){poussiere(c,t,2.1,7,3);poussiere(c,t,A6,7,6);for(const [a,k] of [[A1,1.4],[A2-.06,2.2],[A3,1],[A6,1.8]])CD.emporte(c,t,a-.26,a+.03,X.bout,k,a|0);/* le balayage pousse un rouleau de cendre au ras du sol */{const u=S01(t,A2-.22,.5);if(u>0&&u<1){const x=lp(430,60,u);CD.crete(c,[[x+140,HY+6],[x,HY+6]],1,t,40*Math.sin(PI*(.15+.8*u)),52)}}CD.bouffee(c,GARDE[0]+26,GARDE[1]+14,t-A1,36,44,96,{vx:70,dur:.9});CD.bouffee(c,GARDE[0]+26,GARDE[1]+14,t-A6,60,70,97,{vx:90,dur:1.1});vagueDe(c,t,H0-.7,H0,H1,1,GV);verre(c,[LP[0],LP[1]-22],t-O.hit-.05)}}};
const lampe=(c,t,fele,k)=>{c.fillStyle='rgba(5,5,9,.45)';c.beginPath();c.ellipse(LP[0]+4,LP[1]+3,22,4,0,0,TAU);c.fill();const g=c.createRadialGradient(LP[0],LP[1]-20,4,LP[0],LP[1]-20,120);g.addColorStop(0,'rgba(226,232,238,'+.34*k+')');g.addColorStop(1,'rgba(214,220,226,0)');c.fillStyle=g;c.fillRect(LP[0]-120,LP[1]-140,240,170);K5.lanterne(c,LP[0],LP[1]-19,1.16,k,{t,a:0,halo:1,fele})};

/* ---- 10. entrée ---- */
const pEntree=()=>{const as={sol:1,dy:47,rot:.16,ec:0,p1:-36,p2:-38,la:2.35,lr:52,ba:1.35,br:52,kb:1,st:.02,g:100,x:688,tx:.22,vent:0};return{id:'entree',g:'Entrée',lab:'Il barre le passage',len:8.6,marche:2.6,beats:[],sec:[[6.55,4]],
 K:[[0,as],[2.4,as],[3.0,{...as,tx:-.12,rot:.06}],[3.5,{...as,tx:-.12,rot:.3,dy:40,p1:-22,p2:-14,ba:1.7}],[4.2,{...PO.garde,x:672,rot:.12,dy:6,la:3.0,lr:60}],[4.5,{...PO.garde,x:660,la:3.0,lr:60}],[5.8,{...PO.garde,x:512,la:3.1,lr:62}],[6.2,{...PO.planteHaut,x:506,la:3.3,lr:70,rot:-.06}],[6.55,{...PO.garde,x:GX},'vif'],[12,{}]],
 dev(c,t){CD.bouffee(c,X0T,HY+4,t-6.55,44,24,55,{dur:.9})}}};const X0T=560;

/* ---- 11. fin ---- */
/* le lever, en huit temps : les yeux, la tête, la main qui perce la dune et s'abat, l'autre main qui prend la barre, il se tasse, il pousse et la dune s'écroule, un pied devant, il se déplie et charge la barre */
const LEV={yeux:3.0,tete:3.4,perce:4.3,abat:5.15,main:5.3,prend:6.0,tasse:6.4,pousse:7.15,pied:7.6,pose:8.0,tire:8.15,pas2:8.85,droit:9.15,fin:9.8};
/* fondu d'un dessin entier : posé d'un bloc, jamais pièce par pièce (sinon on voit au travers) */
let grp=null;const fondu=(c,k,f)=>{if(k<=0)return;if(k>=1)return f(c);const v=c.canvas;if(!grp)grp=document.createElement('canvas');if(grp.width!==v.width||grp.height!==v.height){grp.width=v.width;grp.height=v.height}const g=grp.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,v.width,v.height);g.setTransform(c.getTransform());f(g);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=k;c.drawImage(grp,0,0);c.restore()};
let tas=null;const TAS=()=>tas||(tas=DZ.cale(130,60,65,46,c=>D5.dune(c,[[-52,-1],[-34,-9],[-14,-21],[4,-25],[20,-17],[38,-7],[54,-1]],2,.5,77),1.9));
const pFin=()=>{const ch=2.2,V=LEV,s0=.86,dort={hx:826.6,hy:402,s:s0,rot:0,bas:0,tx:0,ty:0,tr:-.2,ax:0,ay:0,ar:0,bx:0,by:0,br:0,fx:690,fy:480,fam:4.51,ff:.6,fe:.3,f1:121,f2:137,fs:-1,nx:806,ny:414,nam:3.34,nf:.5,prise:0,mi:1,n1:100,n2:100,ns:-1,ba:.2,qx:972,qy:392,p1x:756,p1y:436,p2x:909,p2y:436,oeil:0,eff:0};
  /* chaque partie a sa piste : elles ne partent ni n'arrivent ensemble */
  const pi=(o,K)=>piste([[V.yeux,o],...K]),pick=(...n)=>Object.fromEntries(n.map(k=>[k,dort[k]])),L=[
    pi(pick('oeil'),[[3.15,{oeil:.55}],[3.32,{oeil:.12}],[3.55,{oeil:1}],[20,{}]]),
    /* bassin */pi(pick('hx','hy','s','bas'),[[V.abat,{}],[V.abat+.3,{hx:820,hy:398}],[V.prend,{hx:822,hy:399}],[V.tasse,{hx:826,hy:413,bas:.2}],[V.pousse,{hx:800,hy:346,s:.89,bas:.1}],[V.pousse+.35,{hy:354,bas:.25}],[V.pose,{hx:762,hy:340,s:.91,bas:.35}],[V.pose+.22,{hy:349,bas:.45}],[V.droit,{hx:712,hy:289,s:.95,bas:0}],[V.fin,{hx:709.5,hy:296.6}],[20,{}]]),
    /* buste */pi(pick('rot'),[[V.tete+.5,{rot:.03}],[V.perce+.3,{rot:.05}],[V.abat+.06,{rot:-.1}],[V.prend,{rot:-.05}],[V.tasse,{rot:-.13}],[V.pousse,{rot:-.27}],[V.pousse+.35,{rot:-.22}],[V.pose+.1,{rot:-.31}],[V.droit+.05,{rot:.09}],[V.fin,{rot:0}],[20,{}]]),
    /* tête, en retard sur le buste */pi(pick('tx','ty','tr'),[[V.tete,{}],[V.tete+.3,{tr:-.3,ty:5}],[V.tete+.85,{tr:.08,ty:-15,tx:-7}],[V.perce+.35,{tr:-.06,ty:-9}],[V.abat+.14,{tr:-.3,ty:5,tx:-6}],[V.prend,{tr:-.08,ty:-6}],[V.tasse+.05,{tr:-.36,ty:9}],[V.pousse,{tr:-.42,ty:4}],[V.pousse+.4,{tr:-.1,ty:-7}],[V.pose+.12,{tr:-.34,ty:6}],[V.droit+.12,{tr:.2,ty:-16,tx:8}],[V.droit+.5,{tr:.12,ty:-9}],[V.fin+.3,{tr:-.04,ty:0,tx:0}],[20,{}]]),
    /* épaules : l'une après l'autre */pi(pick('ax','ay','ar','bx','by','br'),[[V.perce,{}],[V.perce+.42,{ax:-6,ay:-16,ar:.12}],[V.abat,{ax:-28,ay:8,ar:-.16},'vif'],[V.main+.35,{ax:-18,ay:-4,by:-12,br:.1}],[V.prend,{bx:14,by:-2,br:.14}],[V.tasse,{ax:-16,ay:10,bx:10,by:12}],[V.pousse,{ax:-10,ay:-20,ar:.14,bx:8,by:-20,br:-.08}],[V.pousse+.35,{ay:-10,by:-12}],[V.pose+.1,{ax:-14,ay:-8,by:-16}],[V.droit,{ax:-7,ay:7,ar:-.1,bx:9,by:-9,br:.12}],[V.fin,{ax:0,ay:0,ar:0,bx:0,by:0,br:0}],[20,{}]]),
    /* main lointaine : elle perce, se dresse, s'abat, porte le poids, puis lâche le sol */pi(pick('fx','fy','fam','ff','fe','f1','f2','fs'),[[V.perce,{}],[V.perce+.42,{fx:664,fy:206,ff:.1,fe:1},'out'],[V.abat-.2,{fx:650,fy:194,fam:4.2}],[V.abat,{fx:588,fy:431,fam:PI-.04,ff:.06,fe:1,fs:1},'vif'],[V.tasse,{}],[V.pousse,{fx:586,fy:432,ff:.3}],[V.tire+.05,{fx:586,fy:432}],[V.tire+.5,{fx:548,fy:398,fam:2.5,ff:.75,fe:.2,f1:100,f2:96}],[V.droit+.1,{fx:512,fy:326,fam:2.05,ff:.45,fe:.6,f1:86.4,f2:76}],[V.fin+.15,{fx:525.2,fy:321.3,fam:2.02,ff:.72,fe:.25,f1:86.4,f2:73.2}],[20,{}]]),
    /* main proche : elle sort de la cendre et prend la barre */pi(pick('nx','ny','nam','nf','prise','mi','n1','n2','ns'),[[V.main,{}],[V.main+.35,{nx:884,ny:352,nam:4.7,nf:.1,ns:-.2}],[V.prend-.1,{nx:944,ny:336,nam:6.3,nf:.05,ns:1}],[V.prend,{prise:1}],[V.tire+.1,{}],[V.tire+.6,{mi:0}],[V.droit,{n1:88,n2:64,ns:-.6}],[V.fin,{n1:81.2,n2:52,ns:-1}],[20,{}]]),
    /* barre : béquille, puis arrachée et chargée sur l'épaule */pi(pick('ba','qx','qy'),[[V.prend,{}],[V.tasse,{ba:.25,qy:397}],[V.pousse,{ba:.13,qy:411}],[V.pose,{qy:424}],[V.tire-.05,{ba:.19}],[V.tire+.18,{ba:.3,qx:962,qy:350}],[V.tire+.6,{ba:.98,qx:846,qy:316}],[V.droit+.12,{ba:.52,qx:742,qy:294}],[V.fin,{ba:.6,qx:733.2,qy:310.9}],[20,{}]]),
    /* pieds */pi(pick('p1x','p1y','p2x','p2y'),[[V.pied,{}],[V.pied+.22,{p1x:690,p1y:404}],[V.pose,{p1x:631.6,p1y:460},'vif'],[V.pas2-.42,{}],[V.pas2-.2,{p2x:850,p2y:424}],[V.pas2,{p2x:800.7,p2y:460},'vif'],[20,{}]]),
    pi(pick('eff'),[[V.prend,{}],[V.tasse,{eff:.4}],[V.pousse-.15,{eff:1}],[V.pousse+.3,{eff:.15}],[V.pose+.2,{eff:.7}],[V.droit,{eff:0}],[20,{}]])];
  const P=t=>{const o=Object.assign({},dort,...L.map(f=>f(t))),e=o.eff*1.3;o.hx+=Math.sin(t*41)*e;o.hy+=Math.sin(t*53)*e*.7;o.tr+=Math.sin(t*47)*.012*o.eff;return o},dev=t=>t>=V.pied+.16,DUNE=piste([[0,{k:1}],[V.tasse+.1,{k:1}],[V.pousse,{k:.7}],[V.pied,{k:.6}],[V.pose+.1,{k:.26}],[V.droit,{k:.2}],[20,{}]]);
  /* la cendre qui le quitte : filets sous les épaulières et la capuche, plus forts quand il bouge */
  const ruisselle=(c,t,G)=>{for(const [f,dx,a,b,w] of [['ep2',-44,3.6,9.6,2.2],['ep2',18,4.4,10.4,1.6],['ep',34,5.6,8.9,1.5],['ep',-26,6.4,9.4,1.3],['tete',26,3.45,8.6,1.6],['coude',4,5.3,9.2,1.4]]){const k=ez(S01(t,a,.25))*(1-ez(S01(t,b-1.2,1.2)));if(k<=0)continue;const p=G[f],y=p[1]+(f==='tete'?60:f==='coude'?14:52);D5.coulee(c,p[0]+dx,y,Math.max(20,(HY-10-y)*Math.min(1,(t-a)*2)),t,dx,w*k)}};
  return{LV:P,id:'fin',g:'Fin',lab:'Le géant se lève',len:13.2,beats:[],sec:[[ch+.42,5],[V.perce+.05,4],[V.abat,11],[V.prend,3],[V.tasse+.2,5],[V.pousse-.2,8],[V.pose,12],[V.tire+.1,5],[V.pas2,10]],nuit:t=>.26*ez(S01(t,V.yeux,1.4)),bl:()=>2,sansA2:1,
 K:[[0,{...PO.genou,x:692,la:2.5,lr:50,pose2:1}],[1.3,{...PO.genou,x:692,la:2.5,lr:50,pose2:1}],[1.9,{...PO.genou,x:692,rot:.34,dy:40,la:2.0,lr:60,tx:.4,clos:1}],[ch,{rot:.4,dy:42}],[ch+.42,{rot:1.18,dy:54,x:724,tx:.3,la:2.15,lr:40,ba:-4.6,br:44,sans:1},'vif'],[16,{}]],
 decor(t){if(t<V.yeux)return{};const p=P(t),G=DV.geo(p,t);return{barre:0,dune:t<V.main+.04?null:DUNE(t).k,geant:c=>{if(t<V.prend+.4)DV.barre(c,p,t,G);if(dev(t))return;c.save();c.beginPath();c.rect(300,-60,860,498);c.clip();DV.corps(c,p,t,G,0);c.restore();if(t<V.abat-.1)DV.bras(c,p,t,G,1,0)}}},
 mil(c,t){lampe(c,t,1,lp(.62,.12,S01(t,1.5,4)))},
 dos(c,t,X){if(t<V.yeux)return;const p=P(t),G=DV.geo(p,t);
  if(t>V.abat-.05&&t<V.tire+.3){c.fillStyle='rgba(5,5,9,.42)';c.beginPath();c.ellipse(p.fx-20,HY+2,62,7,0,0,TAU);c.fill()}
  /* il sort du faisceau et passe devant la dune en fondu */fondu(c,ez(S01(t,V.pied-.24,.4)),g=>DV.corps(g,p,t,G,1));/* dès qu'il la tient, la barre passe devant la dune : la cendre glisse le long du fer, un petit tas garde son pied */
  if(t>=V.prend-.05){const k=ez(S01(t,V.prend-.05,.4));c.save();if(k<1){c.beginPath();c.rect(400,-80,760,80+lp(330,404,k));c.clip()}DV.barre(c,p,t,G);c.restore();const f=k*(1-ez(S01(t,V.tire,.35)));if(f>0){c.save();c.translate(Math.min(p.qx,975),lp(412,440,S01(t,V.tasse,V.pose-V.tasse)));c.scale(1,f);DZ.pose(c,TAS());c.restore()}}
  DV.bras(c,p,t,G,t>=V.abat-.1,0,0);/* le bras proche sort de la cendre */fondu(c,ez(S01(t,V.main-.2,.24)),g=>DV.bras(g,p,t,G,0,1,!dev(t)));ruisselle(c,t,G);
  const B=(x,y,a,l,h,s,o)=>CD.bouffee(c,x,y,t-a,l,h,s,o||{});
  B(676,388,V.perce+.06,84,84,111,{dur:1.6,n:26});B(572,HY+6,V.abat,120,64,112,{dur:1.4,n:26,vx:-30});B(850,424,V.main-.3,120,70,113,{dur:1.4,n:28});B(974,404,V.prend-.05,46,30,115,{dur:.9,n:14});B(972,398,V.tire+.02,70,60,114,{dur:1.3});
  /* la dune cède : la masse roule vers l'avant */for(let i=0;i<6;i++)B(650+i*62,HY-4-(i%2)*10,V.tasse+.25+i*.13+(i%2)*.4,112,lp(38,62,H2(i,3)),120+i,{dur:1.5,n:18,vx:-26+i*8});
  B(632,HY+10,V.pose,120,40,131,{dur:1.2,n:20});B(800,HY+10,V.pas2,120,40,132,{dur:1.2,n:20})},
 dev(c,t){for(const [a,n,s] of [[V.abat,6,3],[V.pousse-.2,8,4],[V.pose,7,6]])poussiere(c,t,a,n,s,[540,900]);/* la cendre se lève */const a=V.tasse;if(t>a){const G=[];for(let i=0;i<120;i++){const d=(t-a)*(.5+.5*H2(i,1))-H2(i,2)*1.6;if(d<0)continue;const u=(d*.34)%1;G.push([lp(300,1060,H2(i,3))+Math.sin(d*2+i)*16,HY+6-u*430,(1.4+3*H2(i,5))*Math.sin(PI*Math.min(1,u*1.1)),i+d*4])}CD.grains(c,G,.8,.85)}}}};

/* ---- 12. blessures ---- */
const pBless=()=>({id:'blessures',g:'Blessures',lab:'Trois états',len:12,beats:[],K:[[0,{...PO.garde,x:240}]],sansV:1,sansA:1,mil(c,t,X){[0,1,2].forEach(i=>AV.draw(c,Object.assign(base0(),{x:200+i*235,bl:i,lant:i>1?.8+.15*Math.sin(t*11)*Math.sin(t*3.1):1}),t+3+i*.7,{}))}});

const PLANS=[pEntree,pBaton,pChaine,pVague,pRass,pManque,pRage1,pUltime,pRelais,pRage2,pBless,pFin];
return{init(){DZ.init();AG.init();AV.init();DV.init();S1.init()},plans:PLANS.map(f=>{const p=f();p.gestes=gestes(p);p.note=NOTES[p.id]||'';return p}),draw(c,i,t,amb){rendre(c,this.plans[i],t,amb==null?t+3:amb)}};
