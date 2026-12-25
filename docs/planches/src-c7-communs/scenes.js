/* ================= La planche : chaque dessin en place, sur la durée d'un geste =================
   Un plan : { g groupe, id, lab, len, gestes [[début, fin, libellé], ...], f(c, t, a) }. Tout est fonction de t : on peut s'arrêter, revenir, ralentir. a : temps d'ambiance, sans fin. */
const {cl,sm,lp,w,HZ,meche}=OM,ESP=LB.esprit,GY=PA.GY,HX=196;
let GU=null;ESP.guide(()=>GU);
const veil=(c,x,a,o,col)=>{c.fillStyle='rgba(6,8,24,.45)';c.beginPath();c.ellipse(x,GY+1,42,5,0,0,7);c.fill();return LB.drawWatcher(c,x,GY,o&&o.pose||'idle',a,{id:'v',lanternCol:col||'#ffe066',...o})};
/* le coup du géant touche les dalles : le choc est froid, court, collé au sol */
const FROID=['#0a1030','#1c2b5e','#3a5596','#86a8e0','#dfeaff'],CHAUD=['#4a1d0c','#9a4a18','#e08a34','#ffce70','#fff6dc'];
const choc=(c,p,u,s)=>{if(u<0||u>1.3)return;ESP.boum(c,[p[0],GY-4],u,.62*s,41,FROID,{d:.8,an:-Math.PI/2,ou:2.8});ESP.traits(c,[p[0],GY-6],u,26,560*s,19,-Math.PI/2,2.6,['#86a8e0','#eef4ff'])};
/* ---- les fantômes ---- */
const T={sort:[.9,2.5],leve:[2.7,4.3],coup:6,contre:7.7,choc:8.72,libre:[10.2,11.2],valide:[11.3,13.3],rentre:[13.5,15.1],len:16.6};
/* la nuit se ferme sur tout le lieu, bords compris ; sa lumière éclaire autour de lui */const nuit=(c,u,E,k)=>{const v=ESP.vie(E,u);if(v<=0)return;c.fillStyle=`rgba(6,5,16,${k*v})`;c.fillRect(-170,-10,1300,560);const g=ESP.geste(E,u);c.save();c.globalCompositeOperation='screen';LB.da.glow(c,g.x+40,E.sol-210,520,'255,190,96',.3*v);c.restore()};
const GX=[712,676,712,706,712,738],FX_=560;
/* notre esprit : il passe par-dessus le fantôme et n'atteint que l'ombre */
const EC=k=>{const D=T.choc-T.contre;return{K:2.05,sol:GY-6,L:78,cour:.25,ne:[0,.5],part:[1.65,2.35],cles:[[0,22,-104,-1.4,0,.3,1,250],[.42,14,-126,-1.9,-.12,.8,2,246],[.76,-8,-140,-2.55,-.22,1,2.6,268],[D,58,-114,-.3,.3,2.2,-6,404,1],[1.3,56,-111,-.26,.28,.9,2,410],[1.75,34,-112,-.7,.12,.5,1.4,404],[9,28,-102,-1.1,0,.3,1,400]]}};
const E1=EC();
function combat(k){return(c,t,a)=>{const g=t-T.coup,u=t-T.contre,cs=t-T.choc,so=t<8?w(t,...T.sort):1-w(t,...T.rentre),li=sm(w(t,...T.libre)),dedans=so<=0,enG=g>-1.3&&g<1.35;
  const G=GO.L[k],sec=g>=0&&g<.6?Math.exp(-g*8)*Math.sin(g*60)*5:cs>=0&&cs<.6?Math.exp(-cs*8)*Math.sin(cs*60)*4:0;c.save();c.translate(0,sec);
  PA.decor(c,a);FA.toile(c,k,PA.CA,a,{la:t<8?1-sm(w(t,T.sort[0],T.sort[0]+.16)):sm(w(t,T.rentre[1]-.16,T.rentre[1])),lum:t<8?0:sm(w(t,T.rentre[1]-.5,T.rentre[1]))});PA.air(c,a);
  let R=null;if(t>T.leve[0]&&cs<2.2)R=GO.geant(c,k,GX[k],GY-10,a,{lev:w(t,...T.leve),g:enG?g:null,casse:cs>=0?cs:null,de:cs<0?FX_:null,dey:GY+4,hit:cs>=0?PT(k):null});
  if(g>=0&&R)choc(c,[Math.max(HX+110,R.touche[0]),GY],g,1);
  if(u>=0&&u<=E1.part[1]+.1){nuit(c,u,E1,.42);ESP.corps(c,u,E1);const b=touche(E1,T.choc-T.contre);{const a0=T.choc-T.contre-.12,a1=T.choc-T.contre;ESP.sillage(c,u,E1,a0,a1,trace(E1,a0,a1),.16)};if(cs>=0){ESP.eclat(c,b,cs,2.3,.1,5);ESP.traits(c,b,cs,34,640,23,.1,2.2,['#ffd27a','#fffdf0']);ESP.lumiere(c,b[0],b[1],Math.exp(-cs*2.6),560,'255,206,120')}}
  if(so>0)FA.sort(c,k,PA.CA,a,so,{a:{x:FX_,y:GY+4},g:enG&&so>=1?g:null,libre:li,ok:w(t,...T.valide),plie:cs>=0?sm(w(cs,0,.16))*(1-sm(w(cs,1,1.7))):0});
  /* il encaisse le souffle, puis guide son esprit */const re=g<-.5||g>1.2?0:g<0?.5*sm(w(g,-.5,-.1)):Math.exp(-g*2.4);GU=u>=0&&u<=E1.part[1]+.12?{E:E1,C:[T.choc-T.contre],u}:null;veil(c,HX-14*(g>=0&&g<1.6?Math.sin(Math.PI*w(g,0,1.6)):0),a,{anim:{lean:-.1*re,cape:.5*re,vent:.3+2.4*re}});if(GU)ESP.lien(c,[HX+30,GY-128],u,E1);GU=null;c.restore()}}
/* le point du coup : la lanterne de l'esprit, à l'instant du choc */const TL=new Map(),touche=(E,u)=>{if(!TL.has(E))TL.set(E,ESP.poingA(E,u)[1]);return TL.get(E)};
/* là où elle touche, dans le repère du géant : la cassure part de là */const PT=k=>{const b=touche(E1,T.choc-T.contre),s=GO.L[k].s;return[(b[0]-GX[k])/s,(b[1]-GY+10)/s]};
/* le sillage suit la lanterne elle-même, en deçà et au-delà */const SI=new Map(),trace=(E,t0,t1)=>{if(!SI.has(E)){const L=[];for(let i=0;i<=16;i++)L.push(ESP.poingA(E,lp(t0,t1,i/16)));SI.set(E,L)}const L=SI.get(E);return t=>{const q=w(t,t0,t1)*16,i=Math.min(15,Math.floor(q)),m=n=>[lp(L[i][n][0],L[i+1][n][0],q-i),lp(L[i][n][1],L[i+1][n][1],q-i)],M=m(0),Z=m(1);return[[lp(M[0],Z[0],1.06),lp(M[1],Z[1],1.06)],[lp(M[0],Z[0],.45),lp(M[1],Z[1],.45)]]}};
const geste=[[...T.sort,'Il sort du tableau'],[...T.leve,'Son géant se lève'],[T.coup-1.1,T.coup,'Il arme'],[T.coup,T.coup+.35,'Le coup'],[T.contre,T.choc,'Notre esprit'],[T.choc,T.choc+1.3,'L’ombre se brise'],[...T.libre,'Sa lanterne se rallume'],[...T.valide,'Il nous valide'],[...T.rentre,'Il rentre']];
/* ---- l'esprit blanc ---- au sommet, derrière le Premier */
const PX=372,BX=548,camS=c=>SL.cam(c,1,515,270);
function sommet(c,a,o,f){camS(c);SL.decor(c,a,{sc:.5,tir:o.tir||0});c.fillStyle='rgba(6,6,22,.3)';c.fillRect(-170,-140,1300,680);f();SL.avant(c,a)}
const homme=(c,a,o)=>EB.homme(c,PX,GY+6,a,{s:1.02,anneau:SL.traine(c,a,PX),...o});
const blanc=f=>(c,t,a)=>{const o=f(t);sommet(c,a,o,()=>{EB.esprit(c,BX,GY-12,a,{...o.b,chaine:0});if(o.sur)o.sur(c,a);homme(c,a,{g:o.b.g,...o.h});if(o.dev)o.dev(c,a);GU=o.gu||null;veil(c,96,a);if(GU)ESP.lien(c,[126,GY-128],o.gu.u,o.gu.E);GU=null})};
/* le nôtre saisit l'ombre à l'épaule du sien et la tire à lui */
const E2={K:1.9,sol:GY-6,L:78,cour:.5,ne:[0,.5],part:[2.9,3.6],cles:[[0,22,-104,-1.4,0,.3,1,196],[.5,20,-112,-1.6,-.06,.6,1.6,200],[1,46,-134,-.3,.22,1.6,-3,222,1],[1.35,46,-132,-.27,.26,.7,1,225],[2.1,-4,-112,-2.1,-.26,1.4,4,206],[2.6,4,-110,-1.9,-.14,.6,1.6,202],[9,22,-104,-1.4,0,.3,1,200]]};
/* ---- notre esprit et les sept couleurs ---- */
const PAS=2.9,DEB=1.2,SX=372,KS=1.62,LEN7=DEB+7*PAS+3.4;
const tp=i=>DEB+i*PAS;/* dans un pas : il arrive, tend la main, la couleur passe, il s'efface */
const S7_={vient:[0,.75],tend:[.45,1.05],passe:[1.05,2.05],part:[2.05,2.75]};
function sept(c,t,a){sommet(c,a,{},()=>{const i=Math.min(6,Math.max(0,Math.floor((t-DEB)/PAS))),v=t-tp(i),fin=t>=tp(7),n=t<DEB?0:fin?7:v>=S7_.passe[1]?i+1:i,q=t>=DEB&&!fin&&v<S7_.passe[1]?w(v,S7_.passe[0]+.12,S7_.passe[1]):0,vv=Math.min(7,n+sm(q)),K=EN.taille(KS,vv);
  const pul=q>0&&q<1?Math.sin(Math.PI*q):0,pt=[SX-27*K,GY-8-93*K],E=EN.fiche({K:KS,n,q,pt,sol:GY-8,ne:[-3,-2],part:[90,91],geste:()=>({hx:26+3*pul,hy:-98-8*pul-(fin?6:0),sa:-1.42,le:-.04*pul,ca:.25+.7*pul,ve:1+3*pul,x:SX})});
  {const g=EN.rgb(EN.mel('#ffc46a','#eef3ff',E.bl)).join();c.save();c.globalCompositeOperation='screen';LB.da.glow(c,SX+20,GY-190,420,g,.24+.2*E.bl);c.restore()}
  EN.corps(c,a,E);
  if(t>=DEB&&!fin){const al=sm(w(v,...S7_.vient))*(1-sm(w(v,...S7_.part))),x=lp(pt[0]-240,pt[0]-(i<6?[143,140,132,130,150,140][i]:104),sm(w(v,0,.8)))-20*sm(w(v,...S7_.part)),tend=sm(w(v,...S7_.tend))*(1-sm(w(v,S7_.part[0]-.05,S7_.part[0]+.5)));let R;
    if(i<6)R=FA.fantome(c,i,x,GY-4,a,{mir:-1,s:1.42,libre:1,al,vers:pt,tend});else R=EB.esprit(c,x-10,GY-6,a,{mir:-1,s:.82,lev:1,vers:pt,tend,chaine:0,al});
    /* la couleur part de sa lanterne, suit son bras et entre par sa main */if(R&&R.lan)EN.passe(c,R.lan,[pt[0]+9,pt[1]-3],i,w(v,.55,1.75),a)}
  const r=veil(c,SX+150,a,{},EN.mel('#ffe066','#f4f7ff',cl(E.v/7))),bl=sm(w(E.v,5.6,7));/* au septième, sa lanterne à lui devient blanche */if(bl>0&&r&&r.lx){c.save();c.globalCompositeOperation='color';c.globalAlpha=bl;c.fillStyle='#dfe6ff';c.beginPath();c.ellipse(r.lx,r.ly,8,12,0,0,7);c.fill();c.restore();c.save();c.globalCompositeOperation='screen';LB.da.glow(c,r.lx,r.ly,17,'255,255,255',bl);LB.da.glow(c,r.lx,r.ly,110,'228,236,255',.75*bl);c.restore()}})}
/* ---- côte à côte ---- */
function trois(c,t,a){PA.decor(c,a);PA.air(c,a);const E=EN.fiche({K:1.75,sol:GY-6,ne:[-3,-2],part:[90,91],geste:()=>({hx:26,hy:-98,sa:-1.42,le:0,ca:.25,ve:1,x:128})});EN.corps(c,a,E);EB.esprit(c,400,GY-6,a,{chaine:0});const k=Math.floor(t/4)%6,q=t%4,al=sm(w(q,0,.5))*(1-sm(w(q,3.5,4)));GO.geant(c,k,[812,812,790,812,812,800][k],GY-12,a,{al,de:640,s:k===5?.88:1});FA.fantome(c,k,640,GY+2,a,{al})}
const NOM=['I · Le Colosse','II · L’Ancien de Rouille','III · Le Cerf','IV · Le Scribe de givre','V · Le Désenchaîné','VI · Le Dragon'];
const PLANS=[...NOM.map((lab,k)=>({g:'Fantômes',id:'f'+k,lab,len:T.len,gestes:geste,f:combat(k)})),
 {g:'Esprit blanc',id:'b0',lab:'Il se lève',len:7,gestes:[[.8,2.6,'Il se lève'],[2.6,7,'Au repos']],f:blanc(t=>({b:{lev:w(t,.8,2.6)}}))},
 {g:'Esprit blanc',id:'b1',lab:'Il frappe',len:5,gestes:[[1.2,2.5,'Il arme'],[2.5,2.9,'Le coup']],f:blanc(t=>{const g=t-2.5;return{b:{g:g>-1.35&&g<1.4?g:null},sur:(c,a)=>{if(g>=0&&g<1.2){const p=[BX-224*EB.E1,GY-2];ESP.boum(c,[p[0],p[1]+6],g,.34,61,['#4a5a98','#93a6de','#d3defa','#f4f7ff','#ffffff'],{d:.7,ou:2.8});ESP.traits(c,p,g,30,620,29,-Math.PI/2,2.6,['#d3defa','#ffffff'])}}}})},
 {g:'Esprit blanc',id:'b2',lab:'L’ombre le gagne',len:8.5,gestes:[[1,6.6,'Mains, manche, épaules'],[6.6,8.5,'Le visage reste blanc']],f:blanc(t=>({tir:.8*sm(w(t,.4,1.4)),b:{noir:w(t,1,6.6)},h:{tir:.6*sm(w(t,.4,1.4)),tr:.5*sm(w(t,.8,2))}}))},
 {g:'Esprit blanc',id:'b3',lab:'Libéré',len:7,gestes:[[.8,1.8,'Notre esprit saisit l’ombre'],[2.15,3.6,'Il l’arrache'],[3.6,7,'Libre']],f:blanc(t=>{const u=t-.8,ar=w(t,2.05,3.7),vu=u>=0&&u<=E2.part[1]+.1,ex=u>=1;let P=null;if(vu)P=ESP.poingA(E2,Math.max(1,u))[1];return{tir:.8*(1-sm(w(t,2.1,2.9))),b:{noir:1,arr:ar,prise:P&&[P[0],P[1]]},h:{tir:.6*(1-sm(w(t,2.1,2.9)))},sur:(c,a)=>{if(vu){ESP.corps(c,u,E2);if(ex&&u<1.6)ESP.eclat(c,touche(E2,1),u-1,1.5,.2,7)}},gu:vu?{E:E2,C:[1],u}:null}})},
 {g:'Esprit blanc',id:'b4',lab:'Il s’éteint',len:7,gestes:[[1.2,5.2,'La lumière se retire']],f:blanc(t=>({b:{eteint:w(t,1.2,5.2)},h:{ra:-.3*sm(w(t,2.5,4.5)),lant:1-.7*sm(w(t,1.5,5))}}))},
 {g:'Notre esprit',id:'s7',lab:'Les sept couleurs',len:LEN7,gestes:['Orange','Turquoise','Vert mousse','Bleu pâle','Argent','Violet','Blanc'].map((l,i)=>[tp(i)+S7_.passe[0],tp(i)+S7_.passe[1],l]),f:sept},
 {g:'Côte à côte',id:'tri',lab:'Nôtre, blanc, ombre',len:24,gestes:NOM.map((n,i)=>[i*4+.3,i*4+3.7,n.split(' · ')[0]]),f:trois}];
return{plans:PLANS,init(){PR.init();SL.init({ferme:1});PO.init();PA.init();GO.init();FA.init()},draw(c,i,t,a){SL.cx=480;c.save();PLANS[i].f(c,t,a);c.restore()},GO,FA,EB,EN,OM};
