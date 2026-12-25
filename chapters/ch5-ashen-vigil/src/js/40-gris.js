/* ---------- phases II et III : la mécanique et les BLOCS GRIS du modèle, en attendant leurs planches ----------
   Tout vit dans cette enveloppe, avec ses propres places (HX, HY, BX), pour ne rien prendre à la phase I. Le lot de la phase II écrit COMBAT[2] dans ses fichiers (30 à 39), celui de la phase III COMBAT[3] (50 à 59) ;
   chacun retire alors son numéro de la dernière ligne, le dernier efface ce fichier. */
const DECOR=(()=>{const HY=432;
  const {lg,rect,brush}=LB.da,{crete}=LB.vol,X=LB.ailes.X+20;
  const TON={2:['#1a2030','#363f54'],3:['#171c2a','#323a4e']},ROC=['#141926','#1e2534','#2b3446','#3a4559','#57647c','#8b98b0'],LUNE=720;
  let C={};
  LB.mem.set('decor',{uses:['p1','p2','p3','intro','outro'],free(){for(const k in C)LB.mem.zero(C[k]);C={}}});
  const calque=(k,y1,o,f)=>C[k]||(C[k]=LB.ailes.layer(W,y1,f,Object.assign({jet:true},o)));
  const loin=ph=>calque('loin'+ph,HY,{k:1},c=>{rect(c,-X,0,W+2*X,HY,lg(c,0,0,0,HY,[[0,TON[ph][0]],[1,TON[ph][1]]]));crete(c,-X,W+X,330,34,11+ph,ROC,LUNE,HY)});
  const sol=()=>calque('sol',H,{k:1.5,y0:HY-8},c=>{rect(c,-X,HY-6,W+2*X,H,lg(c,0,HY-6,0,H,[[0,'#3a4356'],[1,'#141822']]));brush(c,null,[-X,HY,W+2*X,H-HY],70,'rgba(150,165,190,.16)',5,0,90,3)});
  return{fond(c,ph){LB.mem.use('decor');c.drawImage(loin(ph),0,0,W,HY);const s=sol();c.drawImage(s,0,HY-8,W,H-HY+8)}}})();
{const HX=230,HY=432,BX=712;
/* serie : coups d'une série selon la difficulté ; pas : écart entre deux coups ; annonce : le premier coup se voit venir ; tenus : au rang dit, un sort à tenir {d durée, autour, vortex} ; rages, fin : une série par rage */
const COUPS={
  2:{serie:{easy:2,normal:3,hard:4},pas:.9,annonce:1.5,tenus:{1:{d:{easy:.7,normal:1,hard:1}}},rages:[{n:4,pas:.8},{n:5,pas:.8}],fin:{n:5,pas:.8}},
  3:{serie:{easy:3,normal:4,hard:4},pas:.9,annonce:1.5,tenus:{0:{d:{easy:.8,normal:1.2,hard:1.2},autour:true},2:{d:{easy:1.1,normal:1.4,hard:1.4},autour:true,vortex:true}},rages:[{n:5,pas:.8},{n:6,pas:.8}],fin:{n:6,pas:.8}}};
const G={vol:.8,ecart:1.5,contre:{simple:[.55,1.1],rage:[1.5,2.7]},charge:1.05},FORT={contre:12,rage:10,fin:18};
const BOSS={};
const bloc=(larg,haut,ton)=>{let C=null;const {lg,rect,matiere}=LB.da;
  LB.mem.onLost(()=>{C=null});
  const d='M'+-larg/2+' 0L'+-larg*.42+' '+-haut+'L'+larg*.36+' '+-haut+'L'+larg/2+' 0Z';
  const cuit=()=>C||(C=LB.cacheLayer(larg+20,haut+20,c=>{c.translate(larg/2+10,haut+10);const p=new Path2D(d);c.fillStyle=lg(c,-larg/2,0,larg/2,0,[[0,'#6d788e'],[1,'#2b3242']]);c.fill(p);
    matiere(c,p,d,{lum:'rgba(170,182,205,.3)',omb:'rgba(16,20,30,.3)',froid:'rgba(110,135,180,.25)',acc:'rgba(220,228,240,.3)'})},{jet:true}));
  return{haut:haut*.6,dessine(c,t,e){const h=haut+20,w=larg+20,r=LB.motion.reduced()?0:Math.sin(t*1.6)*.012+e.rage*.03*Math.sin(t*21);
    c.save();c.globalAlpha=1-e.chute;c.rotate(e.touche*.07+e.chute*.4);c.scale(1-r*.5,1+r);c.drawImage(cuit(),-w/2,-h+10,w,h);rect(c,-larg*.24,-haut*.8,larg*.2,6,'rgba(236,241,250,'+(.35+.6*e.rage)+')');c.restore()}}};
BOSS[2]=bloc(170,190);BOSS[3]=bloc(200,270);
let LAMPE=[HX+46,HY-120];   /* lanterne, dans le monde : d'où partent les contres */
function veilleur(c,t){const p=S.pl,k=S.contre,tient=S.dome.t0!=null&&gt-S.dome.t0>=LB.HERO_T.release.min;
  const pose=S.hp<=0?'fall':gt-S.hurtT<.35?'hurt':k?'counter':tient?'hold':p.s==='act'?'block':'idle';
  const o={k:pose==='fall'?gt-S.t0:pose==='counter'?Math.min(1,(gt-k.t0)/k.hit):pose==='block'?Math.min(1,p.t/LB.WATCHER_T.raise):1};
  if(p.deny>0)o.lanternCol=LB.DENY_COL;
  LB.watcherShadow(c,HX,HY);const r=LB.drawWatcher(c,HX,HY,pose,t,o);if(r&&r.lx!=null)LAMPE=[r.lx,r.ly];
  if(pose==='block')LB.drawBlock(c,HX,HY,p.t,LB.hero.dur('block').act);
  LB.tenir.dessine(c,HX,HY,S.dome,gt,-.4);
  if(S.mode==='play'&&LB.help.on())LB.drawRecoveryBar(c,HX,HY,p)}
function tour(){const n=LB.rageState.check(S,seuils(),true),C=COUPS[S.ph];
  if(LB.rageState.isFinal(S,true)){S.finalDone=true;S.rageNext=0;crie(C.fin,LB.rageState.dur(2));return}
  if(n||S.rageNext){const r=n||S.rageNext;S.rageNext=0;crie(C.rages[r-1],LB.rageState.dur(r));return}
  lance({n:C.serie[S.dk],pas:C.pas},false)}
function crie(o,d){S.cri={t0:gt,fin:gt+d,o};son('rage');TF.rage();secousse(FORT.rage)}
function lance(o,rage){const C=COUPS[S.ph];let t=gt+C.annonce;son('annonce');
  S.serie={t0:gt,rage,rate:false,ok:0,parf:0,coups:Array.from({length:o.n},(_,i)=>{const h=C.tenus[i],a=h&&i?t+Math.max(0,G.ecart-o.pas):t,b=h?a+h.d[S.dk]:a;t=b+o.pas;return h?{g:h.vortex?'rel':'hold',ti:a,a,b,autour:h.autour,vortex:h.vortex,res:null}:{g:'tap',ti:a,res:null}})}}
const tenus=()=>S.serie?S.serie.coups.filter(x=>x.g!=='tap'):[];
function tient(){const x=S.serie.coups.find(x=>!x.res);for(const y of dome(x,tenus()))if(y.res==='ok'){LB.hero.stopped(S.pl,y.vortex?'release':true);son('arret')}else{rate(y);if(!S.serie)return}}
function juge(x){const s=S.serie,p=S.pl;
  if(LB.hero.stops(p)){const parf=LB.hero.perfect(p,gt);LB.hero.stopped(p);x.res='ok';s.ok++;if(parf){s.parf++;S.perfects++}
    son('arret');LB.parfait.arret(HX+94,HY-80,HY+4,parf,s.parf===s.ok)}
  else rate(x)}
function rate(x){const s=S.serie,y=s.coups[s.coups.indexOf(x)+1];x.res='rate';s.rate=true;blesse(y?y.ti-gt:99,x.g==='tap'?'tap':'hold')}
function riposte(s){const [hit,fin]=G.contre[s.rage?'rage':'simple'];S.contre={t0:gt,hit,fin,rage:s.rage,n:LB.hitDmg(1,LB.perfSeries(s.coups.filter(x=>x.g==='tap').length,s.parf)),fait:false};son('riposte');LB.feats.unlock('k-riposte')}
function porte(k){k.fait=true;S.coup={t:gt,rage:k.rage};son(k.rage?'foudre':'impact');secousse(FORT.contre);TF.coup(BX,HY-120,LB.motion.reduced());if(frappe(k.n)){son('chute');secousse(FORT.fin)}else S.coup.rage=k.rage}
function pas(){
  const k=S.contre,s=S.serie;
  if(k){if(!k.fait&&gt-k.t0>=k.hit)porte(k);if(gt-k.t0>=k.fin){S.contre=null;S.suite=Math.max(gt,k.t0+k.hit+LB.recup('ok'))}return}
  if(S.cri){if(gt>=S.cri.fin){const o=S.cri.o;S.cri=null;lance(o,true)}return}
  if(!s){if(gt>=S.suite)tour();return}
  tient();for(const x of s.coups)if(x.g==='tap'&&!x.res&&gt>=x.ti&&S.serie)juge(x);
  if(S.serie&&s.coups.every(x=>x.res==='ok'||x.res&&gt>=(x.b||0))){S.serie=null;if(s.rate)S.suite=gt+LB.recup('rate');else riposte(s)}}
const FD=LB.foudre.make('214,230,255');
const eclat=(c,x,y,r,a,loin)=>{c.save();c.translate(x,y);c.rotate(a);LB.da.poly(c,[[-r,0],[0,-r*.7],[r,0],[0,r*.7]],loin?'#55607a':'#8f9cb4');LB.da.poly(c,[[-r,0],[0,-r*.7],[r*.2,0]],loin?'#8f9cb4':'#dfe6f2');c.restore()};
/* coup du boss : un éclat qui vole vers le Veilleur */
function coups(c){if(!S.serie)return;for(const x of S.serie.coups){const u=1-(x.ti-gt)/G.vol;if(x.res||u<0||x.g!=='tap')continue;eclat(c,BX-60+(HX+80-BX+60)*u,HY-150+70*u-60*Math.sin(u*Math.PI),15,-u*7)}}
/* sort tenu, en deux passes (devant : faux derrière le Veilleur, vrai par-dessus lui et son dôme). Deux lectures, une seule par sort (docs/GRAMMAIRE-SORTS.md) :
   il passe par-dessus le dôme (LB.flot ; sans dôme, à travers le Veilleur), ou il tourne autour de lui et se referme quand rien ne l'arrête ; pris dans un vortex, il devient la boule (LB.vortex). */
const VOR=LB.vortex.make(),NT=16,vol=[G.vol,.55,.5];let FLOT=null;
const serre=x=>x.res==='ok'||x.tombe==null&&S.dome.t0!=null?0:borne((gt-(x.tombe!=null?x.tombe-LB.TENIR_T.chute:x.a+LB.TENIR_T.grace-LB.TENIR_T.chute))/LB.TENIR_T.chute);
function tenusDessin(c,devant){const D0=[BX-60,HY-150];for(const x of tenus()){if(gt<x.a-G.vol)continue;
    if(!x.autour){const F=FLOT||(FLOT=LB.flot(HX,HY,LB.DOME_FX.r,vol)),k=x.res==='ok'?1:x.res==='rate'&&x.pris==null?0:LB.tenir.force(S.dome,gt);
      for(let i=0;i<NT;i++){const a=gt-(x.a-G.vol+(x.b-x.a-vol[1]*.5)*i/NT),l=(i*.618)%1;if(a<0||a>F.fin||(k>=.5?!devant:(i%2===0)===devant))continue;const p=F.chemin(D0,l,90,a,k);eclat(c,p[0],p[1],9+(i%3)*4,-a*7+i)}continue}
    const e=x.res==='ok'?1-borne((gt-x.b)/.3):x.tombe!=null||x.res?1-borne((gt-(x.tombe!=null?x.tombe:x.a+LB.TENIR_T.grace))/.3):1,q=1-.62*serre(x);if(e<=0)continue;
    const orbe=(i,h)=>[HX+Math.cos(gt*3+i*2.4)*(150+30*h)*q,HY-78+Math.sin(gt*3+i*2.4)*(62+18*h)*q];
    if(x.vortex&&x.pris!=null&&!(x.res==='ok'&&gt>x.b)){if(devant){const u=x.tombe!=null?borne(1-(x.tombe-gt)/LB.TENIR_T.boule):0;if(x.res!=='rate')VOR.charge(c,gt,{t0:x.pris,tp:Math.max(x.pris+.2,x.b-LB.hero.dur('dodge').act),tr:1e9,C:[HX+78-60*u*u,HY-128+50*u*u],src:orbe,seed:7,mat:'dust',R:22,puce:(c,x,y,a,z)=>eclat(c,x,y,9*z*2,a)})}continue}
    if(x.vortex&&x.res==='ok')continue;
    c.save();c.globalAlpha*=e;for(let i=0;i<NT;i++){const u=borne((gt-(x.a-G.vol)-i*.012)/(G.vol-.2)),o=orbe(i,(i*.618)%1),dv=Math.sin(gt*3+i*2.4)>0;if(u<=0||dv!==devant)continue;const v=u*u*(3-2*u);eclat(c,D0[0]+(o[0]-D0[0])*v,D0[1]+(o[1]-D0[1])*v,(dv?13:8)+(i%3)*3,gt*4+i,!dv)}c.restore()}}
function contre(c,p){const k=S.contre;if(k){const t=gt-k.t0,u=t/k.hit,A=LAMPE;
    if(k.rage){FD.charge(c,t,A,G.charge);FD.foudre(c,t,k.hit,p,false,HY);FD.apotheose(c,t,k.hit,p,HY)}
    else if(u<1.3)LB.fx.ruban(c,v=>A[0]+(p[0]-A[0])*v,v=>A[1]+(p[1]-A[1])*v-70*Math.sin(v*Math.PI),Math.max(0,u-.34),Math.min(1,u),1-borne((u-1)/.3),gt,LB.fx.RUBAN.or)}
  if(S.coup&&!S.coup.rage){const d=gt-S.coup.t,f=LB.impact.flash(d,1);LB.impact.draw(c,d,p,1,S.bossHp);if(f>0)LB.da.rect(c,-200,-60,W+400,H+120,'rgba(226,236,255,'+Math.min(LB.impact.T.flashMax,f)+')')}}
function image(c,t){const B=BOSS[S.ph],p=[BX,HY-B.haut],e=gt-S.t0,d=S.coup?gt-S.coup.t:9,sh=LB.motion.reduced()?0:LB.impact.shake(d,1);
  c.save();c.translate(Math.sin(t*71)*sh*.5,Math.cos(t*57)*sh*.35);TF.cam(c,(HX+BX)/2,HY-90,LB.motion.reduced());DECOR.fond(c,S.ph);
  c.save();c.translate(BX,HY);B.dessine(c,t,{rage:S.cri||(S.serie&&S.serie.rage)?1:0,touche:borne(1-d/.4),chute:S.bossHp<=0?borne(e/2.4):0});c.restore();
  coups(c);tenusDessin(c,false);veilleur(c,t);tenusDessin(c,true);contre(c,p);TF.braises(c);LB.parfait.draw(c);c.restore();frise(c,HX,HY);
  if(S.mode==='intro'){const T=TXT[S.ph];LB.nomPhase(c,e,T.eye(),T.boss(),CHAPTER.color)}}
const GRIS={film:{entree:2.6,fin:2.4},prepare(){},debut(){S.serie=null},avance:pas,tenus,appuie:()=>'block',cible:()=>[BX,HY-120],peint:image,
  marques:()=>S.serie&&S.serie.coups.filter(x=>!x.res).map(x=>({a:x.ti-gt,b:(x.b||x.ti)-gt,g:x.g}))};
COMBAT[2]=COMBAT[3]=GRIS}
