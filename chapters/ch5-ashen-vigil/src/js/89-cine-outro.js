/* ---------- FO5 : les six plans de la fin (planche validée docs/planches/c5-intro-outro.html), repris trait pour trait ----------
   Un plan = f(c, t) : t secondes dans le plan. Textes et durées : FILM (80). Lieux : X5 (81), la chambre de la phase III, la crypte de la fin de phase I (84), BR6 (89). Fondu au noir et légende : LB.cine.
   pieces : ce que chaque plan garde en mémoire (CINE5.garde). */
const FO5=(()=>{const {cl,lp,lg}=K5,D=D5,{cad,cadrer,pas:S,heurt,voile,Q,piece}=CINE5,poly=K5.poly;
/* cadrages : [instant, agrandissement, x visé, y visé] */
const CAM={o1:cad([0,2.35,532,172],[6.6,2.6,560,168]),
  o2:cad([0,2.5,330,400],[3.4,2.4,390,400],[9.2,1.75,360,370]),
  o3:cad([0,2.1,265,372],[8.6,2.25,262,376],[12.6,1.7,300,360]),
  o4:cad([0,1.9,600,240],[1.2,1.8,600,250],[2.0,1.45,600,340],[4,1.38,600,330]),
  o4b:cad([3,1.35,640,250],[4.2,1.4,640,262],[7.6,2.5,540,392]),
  o5:cad([0,1.15,560,270],[7.4,2.8,636,176]),
  o6:t=>({z:lp(1.75,1.6,S(t,0,7)),x:655,y:235})};
/* o1 : la dernière lanterne meurt par à-coups */
const MEURT=piste([[0,{k:.6}],[1.3,{k:.58}],[1.6,{k:.2}],[1.95,{k:.5}],[3,{k:.44}],[3.25,{k:.1}],[3.7,{k:.34}],[4.25,{k:.22}],[4.5,{k:1}],[4.72,{k:.86}],[5.0,{k:0}],[9,{}]],{});
/* la couronne de la tour lâche sa cendre */
const couronne=(c,t,t0,k)=>{const d=t-t0;if(d<0||d>3)return;for(let i=0;i<7;i++){const [x,y]=X5.pt(-42+i*14,-240),w=S(d,.05*i,.2+.05*i)*(1-S(d,1.4,2.8));if(w>0)D.coulee(c,x,y,Math.min(150,300*d*d+10),t,i,(.5+.5*H2(i,9))*k*w)}};
/* ---- la crypte, après : ce que l'éveil du géant a laissé. Le mur ouvert, les pierres, la chaîne où elle est tombée ---- */
const apresChute=(c,t)=>{fissures(c,1);D.poser(c,C5||Q.ciel5);const G=c.createLinearGradient(0,0,0,480);G.addColorStop(0,'rgba(240,243,240,.1)');G.addColorStop(.3,'rgba(232,236,236,.42)');G.addColorStop(.6,'rgba(214,221,224,.42)');G.addColorStop(1,'rgba(190,199,206,.14)');poly(c,[[540,4],[975,4],[1125,470],[486,470]],G);D.rai(c,[[530,10],[965,10],[1170,470],[484,470]],.4,t,9,11);/* rien dans l'ouverture du bracelet : elle doit se lire */const loin=L=>L.filter(p=>p[1]<470||p[1]>590);tombe(c,99,loin(PL1),0,0);tombe(c,99,loin(PL2),0,0)};
const crypte5=(c,t)=>{const a=D.cendres,b=D.coulee;D.cendres=D.coulee=()=>{};S1.arriere(c,t,1,{geant:c=>apresChute(c,t),chaine:0,tab:99,barre:0,dune:.34,pilier:0,feu:1,nu:1});/* le pilier abattu et les dalles brûlées pendant le combat sont restés là */creux5(c,{id:'fin'},t,S1,1);D.cendres=a;D.coulee=b};
/* le ciel dans la brèche ; en le cuisant, on peint une fois la crypte hors de l'écran : ses marques sont prêtes quand elle paraît */
let C5=null;piece('ciel5',()=>{const o=ciel(VOU2),k=document.createElement('canvas');k.width=1300;k.height=H;const c=k.getContext('2d');c.translate(170,0);C5=o;crypte5(c,3.1);C5=null;LB.mem.zero(k);return o});
const chaineSol=c=>ferSol(c,1,440,0);
/* ---- la chambre, après : le géant couché au pied du lit, le vieil homme dans les draps ; peinte une fois, sans Veilleur ni lanterne ---- */
const PL_=.9,GL=1.2,LX1=267,LX2=237,LY=[444-15*GL,444-15*.9];
piece('chambre5',()=>LB.cacheLayer(1300,560,c=>{c.translate(170,0);const q=combat(plan3('rage1a',pR1),plan3('rage2a',pR2),plan3('ultime1',pU1),plan3('naissance',pNais),plan3('rage1b',pBR1),plan3('rage2b',pBR2),pBU(),pFin3b()),l=K5.lanterne;q.sansV=1;q.cam=null;q.beats=[];q.ouv=null;q.nuit=null;K5.lanterne=(c,x,y,...r)=>{if(y!==430)l(c,x,y,...r)};const vu=[DZ.casse,CHOCS.on,ESPRIT.on];DZ.casse=CHOCS.on=ESPRIT.on=1;AV.porte(2);const a=D.cendres,b=S3.avant;D.cendres=()=>{};S3.avant=()=>{};const e=c.ellipse;/* ni l'ombre de la petite lanterne */c.ellipse=function(x,y,...r){if(x!==326||y!==445)e.call(c,x,y,...r)};rendre3(c,q,14.7,17.7);/* les pierres que son genou a fait sauter */for(const w of [-1,1])eclats(c,700,HY-6,99,7,137+w,{m:'pierre',k:.6,dx:w*.8});/* la verrière est crevée : le jour est plus clair, la fin de la phase le tient à .42 */noirceur(c,.42,[[700,330,360,.35]]);[DZ.casse,CHOCS.on,ESPRIT.on]=vu;delete c.ellipse;K5.lanterne=l;D.cendres=a;S3.avant=b},{jet:true,k:2.4}));
const chambre5=(c,t)=>{c.drawImage(Q.chambre5,-170,0,1300,560);D.bancs(c,t,430,.07,31,5)},ombreL=(c,x,y,w)=>{c.fillStyle='rgba(8,9,14,.42)';c.beginPath();c.ellipse(x+3,y,w,4.4,0,0,TAU);c.fill()};
/* il pose la grande, puis la petite, recule la main ; sa lampe pâlit ; il s'en va */
const AD={pose1:6.2,pose2:8.4,pale:9,tour:10.2,part:10.8,x:196};
function adieu(c,t){const A=AD,x=A.x,g1=S(t,A.pose1-1.3,A.pose1),g2=S(t,A.pose2-1.2,A.pose2),re=S(t,A.pose1+.15,A.pose1+.85)*(1-g2),fin=S(t,A.pose2+.2,A.pose2+1.1),haut=[44,-88],b1=[LX1-x,LY[0]-33*GL-HY],b2=[LX2-x,LY[1]-33*PL_-HY];
  let M=[lp(haut[0],b1[0],g1),lp(haut[1],b1[1],g1)-10*Math.sin(Math.PI*g1)*0];if(t>A.pose1)M=[lp(b1[0],38,S(t,A.pose1+.1,A.pose1+.8)),lp(b1[1],-84,S(t,A.pose1+.1,A.pose1+.8))];if(t>A.pose2-1.2)M=[lp(38,b2[0],g2),lp(-84,b2[1],g2)];if(fin>0)M=[lp(b2[0],25,fin),lp(b2[1],-43.500,fin)];
  const bas=.42*Math.max(g1*(1-S(t,A.pose1+.1,A.pose1+.8)),g2*(1-fin)),av=1-S(t,A.pose2+.4,A.tour-.1),lamp=1-.72*S(t,A.pale,A.pale+.5)*(1-S(t,A.pale+.8,A.pale+1.9)),bal=(a,q)=>a*Math.sin(t*1.7+q)*(1-g1*.7),hx=x+M[0],hy=HY+M[1];
  const pend=(X,Y,s,a,f)=>K5.lanterne(c,X+Math.sin(-a)*33*s*-1,Y+Math.cos(a)*33*s,s,0,{a:-a,fele:f});
  LB.da.glow(c,x-30,HY-120,170,'255,205,120',.2*lamp);
  if(t>=A.pose1){ombreL(c,LX1,445,20);K5.lanterne(c,LX1,LY[0],GL,0,{a:0})}else pend(hx+3,hy,GL,bal(.04,0));
  if(t>=A.pose2){ombreL(c,LX2,445,16);K5.lanterne(c,LX2,LY[1],PL_,0,{a:0,fele:1})}else pend(hx-4,hy,PL_,bal(.06,1),1);
  const pas=t>A.part?(t-A.part)*74:0,o={id:'c5o',lanternCol:LB.BRAND.lantern,lamp};
  c.fillStyle='rgba(6,4,14,.42)';c.beginPath();c.ellipse(x-pas,HY+1,42,5,0,0,7);c.fill();
  if(t<A.tour){const q=.05+.3*bas,iy=1-.13*bas,hX=2+q*26,hY=-45.5+(1-iy)*105,ta=q*.95,dx=M[0]-hX,dy=M[1]-hY,X=dx*Math.cos(ta)+dy*Math.sin(ta),Y=-dx*Math.sin(ta)+dy*Math.cos(ta);
    LB.drawWatcher(c,x,HY,'idle',t,{...o,hand:[lp(-40,-62,av),lp(-58,-62,av)],staff:[[lp(-29,-31,av),0],[lp(-54,-26,av),-140]],anim:{q,iy,deux:0,mx:X-25,my:Y-2,mf:.5,til:0,gl:0,by0:0,tete:.12*S(t,1.2,2.4)*(1-fin)+.16*bas}})}
  else{const N=LB.watcherTour(1),at=N.at;N.va(-1,A.tour);/* le bâton est déjà de ce côté : lui seul ne tourne pas */N.at=t=>{const r=at(t);if(r){N.v.baton=1;N.p=-1;N.lS=0}return r};LB.drawWatcherTour(c,x-pas,HY,1,N,t>A.part+.1?'walk':'idle',t,{...o,vit:74})}}
/* la chambre, longue à cuire, l'est avant le premier plan : pendant la carte de fin (74-flow.js) si l'on vient du combat */return{pieces:[[...X5.pieces,'chambre5'],['chambre5'],['chambre5'],[...X5.pieces,'ciel5'],BR6.pieces.tour,BR6.pieces.porte],plans:[
/* la tour s'éteint : un dernier éclat, puis la nuit tombe sur le village */
(c,t)=>{const k=MEURT(t).k;const mort=S(t,4.85,5.5),ecl=cl((k-.6)/.4);c.save();heurt(c,t,[[4.95,4]]);cadrer(c,CAM.o1,t);X5.lieu(c,t+40,{nuit:.42+.2*(1-cl(k/.6))-.3*ecl,k:Math.min(1,k*(1+.05*Math.sin(t*11)*Math.sin(t*7)))});const [x,y]=X5.pt(0,-284);/* un dernier éclat, puis la nuit descend sur le village */if(ecl>0){CA.lueur(c,x,y,300,.8*ecl);rayons(c,x,y,[-3,-2.6,-2.1,-1.5,-.9,-.3,.2,2.9],t,430,.55*ecl)}couronne(c,t,4.95,1);noirceur(c,.55*mort,[[x,y,120,.25*(1-mort)]]);c.restore()},
/* deux lanternes mortes, dans la chambre où finit la phase III */
(c,t)=>{cadrer(c,CAM.o2,t);chambre5(c,t);ombreL(c,322,445,18);K5.lanterne(c,320,430,PL_,0,{a:0,fele:1});ombreL(c,438,449,30);K5.lanterne(c,440,437,GL,0,{a:1.36});/* tout est noir, sauf ce que le jour touche encore */noirceur(c,.66*(1-S(t,3.4,8)),[[385,420,170,1]]);D.cendres(c,t,{n:26,z:1.7,vy:7,vx:2,v:.95,a:.6,seed:14})},
/* côte à côte : il les pose sur les deux dernières notes, la sienne pâlit, il s'en va */
(c,t)=>{cadrer(c,CAM.o3,t);chambre5(c,t);adieu(c,t);/* sa lumière s'en va avec lui */noirceur(c,.72*S(t,AD.part,12.4),[[252,426,120,.8],[AD.x-Math.max(0,t-AD.part)*74,HY-70,150,.95]]);D.cendres(c,t,{n:26,z:1.7,vy:7,vx:2,v:.95,a:.6,seed:14})},
/* la chaîne ouverte : la dernière cendre reste suspendue, puis tombe ; dessous, plus de géant */
(c,t)=>{const f=S(t,3.1,4);if(f<1){c.save();cadrer(c,CAM.o4,t);X5.lieu(c,t,{nuit:.34,k:0,cendre:0});/* la dernière cendre reste suspendue, puis tombe d'un seul coup */{const e=Math.max(0,t-1.15),G=[],B=[];for(let i=0;i<230;i++){const y0=20+470*H2(i,42),z=H2(i,43),y=y0+2*Math.sin(t+i)+(420+260*z)*e*e;if(y<470+60*z)(i%4?G:B).push([-60+1080*H2(i,41),y,1.3+2.3*z,i+t*.3+e*5])}CD.grains(c,G,1,.95);CD.grains(c,B,.75,.9);for(let i=0;i<14;i++)CD.bouffee(c,300+52*i,486+(i%3)*12,t-1.95-.05*H2(i,44),74,16,601+i,{dur:1.1,n:8})}c.restore()}if(f>0){c.save();c.globalAlpha=f;cadrer(c,CAM.o4b,t);crypte5(c,t);chaineSol(c);c.restore()}},
/* la dernière porte : la tour VI, le Doyen à contre-jour */
(c,t)=>{cadrer(c,CAM.o5,t);BR6.tour(c,t,.95-.62*S(t,2.6,6.4)-.14*S(t,2.2,2.5)*(1-S(t,2.6,3.1)));voile(c,'#07051a',.42*S(t,2.6,6.6))},
/* à suivre : la porte du Chapitre VI, close */
(c,t)=>{const M=c.getTransform();LB.nextCard(c,t,{n:6,name:'The Breach',col:LB.CH_COL[6],decor(c){c.save();cadrer(c,CAM.o6,t);BR6.porte(c,t,{pu:.22+.12*Math.sin(t*1.3)});c.restore();voile(c,'#05030b',.5);c.setTransform(M)}})}]}})();
