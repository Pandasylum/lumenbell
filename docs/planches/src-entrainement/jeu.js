/* ---------- la cour d'entraînement : les gestes (planche) ----------
   Le jeu décide (LB.hero : garde, récupération, parfait, relâcher, fatigue) ; la cour ne fait que lancer. Jamais de PV : un raté fait mal, puis tout recommence.
   TG : secondes depuis le début du tour ; hit = contact ; dur = durée à tenir (Facile plus courte, Normal et Difficile égales). La difficulté ne change ni l'annonce ni la vitesse. */
const COUR=(()=>{const {TAU,cl,ez,lp,rn,poly,css,ramp,mx}=LB.vol,{trait,SOL,POU}=COUR_D,FX=LB.fx,{corde,boule,PA}=MANN;
const HX=300,MX=664,Y0=.5,N=1/60,R=120,GX=HX+114,GY=SOL-74,REPOS=[592,SOL-12],CO=[HX,SOL-64];
const TG={block:{len:3.200,hit:1.500,tell:.35},dodge:{len:3.900,hit:1.550,tell:.35,vol:.36},parfait:{len:5.400,hits:[1.450,2.100,2.750],tell:.35,tir:.75},
 feinte:{len:5,hits:[1.550,3.250],tell:.4,arme:1.150,retour:.35},
 dessus:{len:4.300,hit:1.650,tell:.4,dur:{easy:.7,normal:1,hard:1}},autour:{len:4.700,hit:1.550,tell:.4,dur:{easy:.8,normal:1.200,hard:1.200}},
 release:{len:5,hit:1.450,tell:.4,dur:{easy:.9,normal:1.300,hard:1.300},vol:.42,apres:2.100},
 jump:{len:8.300,gros:{hit:5.900,vol:.87,vient:1.450,r:37,saut:[.72,128],charge:.55},hit:1.750,tell:.4,vol:.62,saut:[.5,66],ret:[.85,1.050,.85]},                                    /* vol : la balle court au sol ; saut : durée, hauteur ; ret : attente, il roule jusqu'à lui, la corde le ramène */
 pierce:{len:5,hit:1.500,tell:.4,dur:{easy:1.300,normal:1,hard:1},jet:.16,vol:.18,repos:1.500},             /* hit : le manteau s'ouvre ; dur : il reste ouvert ; jet, vol : le caillou part, puis touche */
 hammer:{len:6,hit:1.550,tell:.4,n:{easy:4,normal:6,hard:8},base:.55,pousse:.42,cran:.16,retour:.5,apres:2.200}};   /* n : appuis ; base : où le souffle s'arrête d'abord (1 : contre lui) ; il regagne pousse par seconde, un appui rend cran */
const REGLE={touche:.1,grace:.3,casse:.14,fin:.12,alerte:.75};   /* sans dôme : touché après le contact ; marge si le sort l'entoure ; coup compté après la casse ; relâcher admis juste avant la fin ; alerte (part de la fatigue) */
const FL=FLOT(HX,SOL,R,[.34,.42,.36]),VX=LB.vortex.make({rim:a=>'rgba(244,236,206,'+a+')'});VX.NOY.t.paille=['#3a2a22','#8a6e44','#c9a868','#f4dfa4'];VX.NOY.sh.paille='fibre';
let J=null,H=1e6;
/* Feinte : deux temps par tour. f = feinte (corde courte, la boule s'arrête avant lui), v = vrai coup, r = le coup qui revient quand on a répondu à une feinte (même règle qu'au C4) */
const SUITES=[['f','v'],['v','f'],['f','v'],['f','f'],['v','f']],suite=(mode,b)=>(mode==='toi'?SUITES[Math.floor((b||0)*1.370)%5]:SUITES[0]).map((k,i)=>({k,h:TG.feinte.hits[i]}));
/* dernier grand choc, en temps de cour : la cloche, le corbeau et le chat l'entendent */
const chocJ=(J,u)=>{const E=J.ev,L=[J.touche>0?J.touche:null,E.casse,E.contre,E.tete,E.perce,J.g==='dodge'?J.T.hit:null].filter(t=>t!=null&&t<=u);return L.length?J.b+Math.max(...L):J.c0};
/* temps où la balle reste écrasée sur le bouclier */
const TOUCHE=.075;
const horloge=f=>{window.__cv=H;try{return f()}finally{window.__cv=null}};
const esq=g=>g==='dodge'||g==='jump',libre=g=>g==='pierce'||g==='hammer',tenu=g=>g==='dessus'||g==='autour'||g==='release',but=()=>[MX,SOL-150];
/* b : temps déjà passé dans la cour (la cape et le balancement ne sautent pas d'un tour à l'autre) */
function neuf(g,mode,dk,b){H+=5000;const c0=J&&b!=null?(z=>z<=b?z:J.c0)(chocJ(J,J.u)):-99;LB.diff.use(LB.diff.apply(dk));horloge(()=>{LB.parfait.init({scene:true,cible:but,fixe:()=>LB.motion.reduced(),stop:d=>{J.gel=Math.max(J.gel,d)}});LB.parfait.reset()});
  J={c0,S:g==='feinte'?suite(mode,b):null,jets:[],b:b==null?4:b,g,mode,dk,T:TG[g],u:0,gel:0,pl:LB.hero.create(),held:false,pressT:-9,relT:-9,ev:{},res:g==='parfait'?[null,null,null]:null,app:[],k:0,cail:[],coups:[],f:TG[g].base||0,fq:0,fin:TG[g].len,plan:plan(g,mode,dk),y:Y0,sp:0,touche:-9,casse:-9};J.M=corps(0)}
/* le joueur de démonstration : [appui, relâche] */
function plan(g,mode,dk){const T=TG[g],h=T.hit,d=T.dur&&T.dur[dk],tap=t=>[t,t+.09];if(mode==='toi'||mode==='rien')return[];
  if(g==='parfait')return T.hits.map((x,i)=>tap(mode==='bien'?x-.075:mode==='tot'?(i===1?x-.27:x-.075):i===1?x+.1:x-.075));
  if(g==='feinte')return[tap(mode==='bien'?T.hits[1]-.13:mode==='tot'?T.hits[0]-.16:T.hits[1]+.13)];
  if(g==='pierce')return[tap(mode==='bien'?h+.32:mode==='tot'?h-.62:h+d+.12)];
  if(g==='hammer'){const n=T.n[dk],e=mode==='tard'?.62:.21;return Array.from({length:mode==='tot'?2:mode==='tard'?Math.min(4,n-1):n},(x,i)=>[h+.22+i*e,h+.3+i*e])}
  if(g==='jump'){const G=T.gros.hit,A=LB.hero.dur('dodge').act;return[tap(mode==='bien'?h-.2:mode==='tot'?h-A-.2:h+.13),mode==='bien'?[G-1.250,G-.22]:mode==='tot'?[G-1.700,G-A-.3]:[G-.6,G+.1]]}
  if(!tenu(g))return[tap(mode==='bien'?h-(g==='jump'?.2:.13):mode==='tot'?h-LB.hero.dur(esq(g)?'dodge':'block').act-.2:h+.13)];
  if(g==='release')return[mode==='bien'?[h+.08,h+d+.22]:mode==='tot'?[h+.08,h+d*.55]:[h+.52,h+.95]];
  return[mode==='bien'?[h-.16,h+d+.08]:mode==='tot'?[h-.16,h+d*.5]:g==='dessus'?[h+.24,h+.8]:[h+.5,h+.95]]}
const dit=(n,t)=>{if(J.ev[n]==null)J.ev[n]=t==null?J.u:t};
function appui(){if(J.held)return;J.held=true;const u=J.u,p=J.pl;J.app.push([u,null]);
  /* une grosse botte arrive : tenir charge le saut, relâcher bondit (comme au Chapitre IV) */
  if(J.g==='jump'&&u>J.T.hit+.4&&u<J.T.gros.hit&&!J.bond){if(p.s==='ready')J.chg={t:u};else p.deny=LB.HERO_T.deny;return}
  if(J.g==='hammer'){if(!J.res&&u>=J.T.hit&&J.coups.length<J.T.n[J.dk]){J.coups.push(u);J.fq+=J.T.cran}return}
  if(tenu(J.g)){if(J.ev.casse!=null&&u-J.ev.casse<.6)return;const h=J.T.hit,rate=J.res==='rate'&&u<h+J.T.dur[J.dk]+.2;/* trop tard : le dôme éclate dès l'appui */if(rate){if(J.ev.casse==null){dit('casse');J.bleu=1}return}if(p.s==='hurt')return;
    if(p.s!=='ready'){p.deny=LB.HERO_T.deny;return}J.pressT=u;J.dome=1;return}
  LB.hero.press(p,esq(J.g)?'dodge':'block',u);const neuve=p.s==='act'&&p.t===0;J.pressT=neuve?u:J.pressT;if(neuve&&J.g==='pierce'&&J.res!=='ok')J.cail.push({t:u,ok:!J.res&&/* touché s'il arrive manteau ouvert */u+J.T.jet+J.T.vol>J.T.hit+.03&&u<=J.T.hit+J.T.dur[J.dk]});if(neuve&&J.g==='feinte')repond(u)}
/* il a répondu à une feinte : le coup revient pour de bon, une fois la garde retombée ; on peut encore l'arrêter */
function repond(u){const i=J.S.findIndex(s=>!s.res),s=J.S[i];if(!s||s.k!=='f'||u<s.h-J.T.arme+.1)return;const D=LB.hero.dur('block'),h=Math.max(u+D.act+D.rec+J.T.retour,s.h+.8);s.res='pris';J.S=J.S.slice(0,i+1);J.S.push({k:'r',h});J.fin=h+1.700}
function lache(){if(!J.held)return;J.held=false;const u=J.u;J.app[J.app.length-1][1]=u;if(J.chg){const t=J.chg.t;J.chg=null;if(LB.hero.judgeRelease(u-t,J.dk)==='ok'&&LB.hero.press(J.pl,'dodge',u))J.bond={t:u,c:t,D:Math.max(J.T.gros.saut[0],J.T.gros.hit>u?J.T.gros.hit+.64-u:0)};else J.lache={t:u,c:t};return}if(!J.dome)return;J.dome=0;J.relT=u;const h=J.T.hit,d=J.T.dur[J.dk];if(J.res!=='tient')return;
  if(J.g==='release'){if(u>=h+d-.02){J.res='ok';dit('rel');J.fin=Math.max(J.T.len,u+J.T.apres);horloge(()=>LB.contre.relache())}else casse()}
  else if(u<h+d-REGLE.fin)casse();else fini()}
function casse(ambre){dit('casse');J.bleu=!ambre;J.res='rate';J.dome=0;J.mal=J.u+REGLE.casse;J.relT=J.u}
function fini(){J.res='ok';dit('fin')}
function blesse(){const x0=aieX(J.u);J.aie=[x0,x0<-6?x0-9:AIE.x];J.mal=null;J.touche=J.u;dit('touche');LB.hero.hurt(J.pl,99);J.dome=0;J.gel=Math.max(J.gel,.05)}
function juge(i,h){const p=J.pl,u=J.u,ok=LB.hero.stops(p);if(esq(J.g)){J.res=ok?'ok':'rate';if(ok)LB.hero.stopped(p);else blesse();return}
  const pf=ok&&LB.hero.perfect(p,u);if(J.g==='parfait'){J.res[i]=ok?pf?'parfait':'ok':'rate'}else J.res=ok?'ok':'rate';
  if(!ok){blesse();if(J.g==='parfait')horloge(()=>LB.parfait.fin());return}
  if(J.g==='parfait')horloge(()=>LB.parfait.arret(GX,GY,SOL,pf,J.res.slice(0,i+1).every(x=>x==='parfait')));else{J.gel=.05;horloge(()=>LB.contre.note(GX,GY,SOL,false))}LB.hero.stopped(p)}
/* un pas de 1/60 s */
function pas(){H+=1000/60;if(J.gel>0){J.gel-=N;return}const u0=J.u,u=J.u+=N,T=J.T,p=J.pl;
  for(const q of J.plan){if(u0<q[0]&&u>=q[0])appui();if(u0<q[1]&&u>=q[1])lache()}
  if(!tenu(J.g))LB.hero.step(p,N,{gesture:p.g});else{p.t+=N;p.deny=Math.max(0,p.deny-N);if(p.s==='hurt'&&p.t>=p.rd){p.s='ready';p.t=0}}
  if(J.mal!=null&&u>=J.mal)blesse();
  if(J.g==='parfait'){T.hits.forEach((h,i)=>{if(u0<h&&u>=h)juge(i,h)});const h=T.hits[2]+T.tir;if(u0<h&&u>=h&&J.res.every(x=>x&&x!=='rate'))dit('tir');if(J.ev.tir!=null&&u0<J.ev.tir+.42&&u>=J.ev.tir+.42){dit('contre');J.gel=.07;horloge(()=>LB.parfait.contre(J.res.every(x=>x==='parfait')))}}
  else if(J.g==='feinte'){for(const s of J.S)if(!s.jug&&u>=s.h){s.jug=1;if(s.k!=='f'){juge(0,s.h);s.res=J.res}else if(!s.res)s.res='ok'}}
  else if(J.g==='pierce'){const k=J.cail.find(k=>k.ok);if(k&&!J.res&&u>=k.t+T.jet+T.vol){J.res='ok';dit('perce');J.gel=.05;LB.hero.stopped(p)}if(!k&&!J.res&&u>T.hit+T.dur[J.dk])J.res='rate'}
  else if(J.g==='hammer'){if(!J.res&&u>=T.hit){const d=Math.min(J.fq,T.cran*N/.09);J.fq-=d;J.f=Math.max(0,J.f+T.pousse*N-d);
      if(J.coups.length>=T.n[J.dk]&&J.fq<=1e-6){J.res='ok';dit('renvoi');J.fin=u+T.retour+T.apres;LB.hero.stopped(p)}else if(J.f>=1)casse()}
    if(J.res==='rate'&&J.touche>0)J.fin=J.touche+T.apres;if(J.ev.renvoi!=null&&J.ev.contre==null&&u>=J.ev.renvoi+T.retour){dit('contre');J.gel=.02}}
  else if(!tenu(J.g)){if(u0<T.hit&&u>=T.hit)juge(0,T.hit);
    if(J.g==='jump'){if(J.chg&&u-J.chg.t>LB.HERO_T.release.fatigue[J.dk]){J.lache={t:u,c:J.chg.t};J.chg=null}
      if(u0<T.gros.hit&&u>=T.gros.hit){J.res2=J.bond&&LB.hero.stops(p)?'ok':'rate';if(J.res2==='ok')LB.hero.stopped(p);else{J.chg=null;dit('eclat');blesse()}}}}
  else{const h=T.hit,d=T.dur[J.dk],m=J.g==='dessus'?REGLE.touche:REGLE.grace;if(!J.res&&u>=h){if(J.dome)J.res='tient';else if(u>=h+m){J.res='rate';J.mal=u+(J.g==='dessus'?0:.1)}}
    if(J.dome){const f=LB.HERO_T.release.fatigue[J.dk];J.warn=u-J.pressT>f*REGLE.alerte;if(u-J.pressT>f){if(J.res==='tient')casse(1);else{J.dome=0;dit('casse');J.bleu=0}}else if(J.res==='tient'&&J.g!=='release'&&u>=h+d&&J.ev.fin==null)fini()}
    if(J.ev.rel!=null&&u0<J.ev.rel+T.vol&&u>=J.ev.rel+T.vol){dit('tete');J.gel=.06}}
  bottes();J.M=corps(u);if(J.g==='block'||J.g==='feinte'||J.g==='autour'||J.g==='parfait'||J.g==='jump')boulePos(u);if(J.g==='release'&&J.res==='tient'){const h0=Math.max(T.hit,J.pressT);J.pris=cl((u-h0)/(T.hit+T.dur[J.dk]-h0))}}
/* ---------- le mannequin, à chaque instant ---------- */
const eo=v=>1-Math.pow(1-cl(v),3),ei=v=>{v=cl(v);return v*v*v},ress=(d,w,z)=>d<0?0:Math.exp(-z*d)*Math.sin(w*d);
function lacet(u){const y=lacet0(u),q=ez((u-J.fin+.85)/.75);if(!q)return y;const n=Y0+TAU*Math.round((y-Y0)/TAU);return lp(y,n,q)}
function lacet0(u){const T=J.T,E=J.ev,h=T.hit;
  if(J.g==='block'){const a=ez((u-T.tell)/.62),b=ei((u-h+.44)/.34);let y=lp(Y0,2.750+.035*Math.sin(u*46)*a*(1-b),a);y=lp(y,.14,b);return lp(y,Y0,ez((u-h-.12)/.8))}
  if(J.g==='feinte'){let y=Y0;for(const s of J.S){const r=s.k==='r',a=r?ez((u-s.h+.66)/.24):ez((u-s.h+T.arme)/.56);if(a<=0)break;y=lp(y,2.750+.035*Math.sin(u*46)*a,a);y=lp(y,s.k==='f'?.3:.14,ei((u-s.h+.44)/.34));y=lp(y,Y0,ez((u-s.h-.12)/.5))}return y}
  if(J.g==='jump'){const t0=h-T.vol,a=ez((u-T.tell)/.62),b=ei((u-t0+.3)/.34);let y=lp(Y0,2.750+.035*Math.sin(u*46)*a*(1-b),a);y=lp(y,.05,b);return lp(y,Y0,ez((u-h-T.ret[0])/.9))-TAU*ei((u-T.gros.hit+T.gros.vol+.5)/.5)*.55-TAU*.45*eo((u-T.gros.hit+T.gros.vol)/1.100)}
  if(J.g==='pierce'){const z=E.perce!=null?1e9:h+T.dur[J.dk];let y=lp(Y0,1.080+.02*Math.sin(u*2.6),ez((u-T.tell)/.8));y=lp(y,Y0,ez((u-z-.5)/.8));if(E.perce!=null)y-=(TAU+1.080-Y0)*eo((u-E.perce-.03)/1.500);return y}
  if(J.g==='hammer'){const t0=T.tell,t1=h-.1,t2=E.contre!=null?E.contre:J.touche>0?J.touche+.3:1e9,w=13.5;const K=v=>v<=t0?0:v<t1?w*Math.pow(v-t0,2)/(2*(t1-t0)):w*(t1-t0)/2+w*(v-t1);let y=Y0-K(Math.min(u,t2));if(u>t2){const f=y,q=Y0+TAU*Math.floor((f-6.500-Y0)/TAU);y=lp(f,q,1-Math.pow(1-cl((u-t2)/1.250),2.600))}return y}
  if(J.g==='dodge'){const a=ez((u-T.tell)/.6);return lp(lp(Y0,1.500+.04*Math.sin(u*50),a),Y0-.12,eo((u-h+T.vol)/.22))+(u>h?.12*ez((u-h)/.5):0)}
  if(J.g==='parfait'){const H3=T.hits;let y=lp(Y0,2.750,ez((u-T.tell)/.62));y=lp(y,.14,ei((u-H3[0]+.44)/.4));for(let i=1;i<3;i++){const v=cl((u-H3[i-1]-.02)/(H3[i]-H3[i-1]-.02));y-=TAU*(v*v*(1.600-.6*v))}y+=(Y0-.14)*ez((u-H3[2]-.1)/.5);
    if(E.contre!=null)y-=TAU*2*eo((u-E.contre)/1.700);if(E.contre!=null&&J.res.every(x=>x==='parfait'))y-=TAU*eo((u-E.contre-.2)/1.900);return y}
  if(J.g==='dessus'){const d=T.dur[J.dk],t0=T.tell,t1=h-.1,t2=h+d-.1,w=13.5;const K=v=>v<=t0?0:v<t1?w*Math.pow(v-t0,2)/(2*(t1-t0)):v<t2?w*(t1-t0)/2+w*(v-t1):w*(t1-t0)/2+w*(t2-t1);let y=Y0-K(u);if(u>t2){const f=Y0-K(t2),n=Math.ceil((f-7)/TAU-Y0/TAU),q=Y0+TAU*Math.floor((f-6.500-Y0)/TAU);y=lp(f,q,1-Math.pow(1-cl((u-t2)/1.250),2.600))}return y}
  if(J.g==='autour'){const a=ez((u-T.tell)/.62),b=ei((u-h+.5)/.36);let y=lp(lp(Y0,2.750,a),.2,b);const e=fil(u);return y+(u>h?.22*Math.sin(e.th)*(1-ez((u-e.fin-.45)/.6)):0)+(Y0-.2)*ez((u-e.fin-.45)/.6)}
  {const t0=T.tell,t1=h+.1,w=8;const f=Y0-w*(t1-t0)*.62,q=Y0+TAU*Math.floor((f-Y0-1.500)/TAU);let y=Y0-(u<=t0?0:u<t1?w*.62*Math.pow(cl((u-t0)/(t1-t0)),1.700)*(t1-t0):w*.62*(t1-t0));if(u>t1)y=lp(f,q,1-Math.pow(1-cl((u-t1)/1.100),2.400));if(E.tete!=null)y+=.5*ress(u-E.tete,9,3);return y}}
/* où porte le masque : FIXE = droit sur toi ; AILLEURS = il te tourne le dos de la capuche */
const FIXE=.45,AILLEURS=3.9;
function corps(u){const E=J.ev,y=lacet(u),sp=(y-lacet(Math.max(0,u-.03)))/.03;let lean=0,hy=0,hl=.03*Math.sin((u+J.b)*1.100),lu=.55,oeil=0,bal=0,maigre=0;const T=J.T,h=T.hit;
  lean+=-.0045*sp*(Math.abs(sp)>1?1:Math.abs(sp));lean=Math.max(-.1,Math.min(.1,lean));
  if(J.g==='block'&&u>h+.02)lean+=-.03*ress(u-h,14,5);
  if(E.contre!=null&&J.g==='hammer'){const d=u-E.contre;/* un renvoi de débutant : il se balance, c'est tout */lean+=.07*ress(d,9,2.400);hl+=.12*ress(d,8,2.400);bal=.3*ress(d,8,2)}else if(E.contre!=null){const d=u-E.contre;lean+=.24*ress(d,13,3.200);hl+=.3*ress(d,10,3);oeil=ez(d/.12)*(1-ez((d-.5)/1));lu=lp(lu,1,ez(d/.1)*(1-ez((d-.9)/1)));bal=.6*ress(d,9,2)}
  if(E.tete!=null){const d=u-E.tete;lean+=.17*ress(d,13,3.200);hy=-TAU*2*eo(d/1.250);hl+=.34*ress(d,9,2.600);bal=.5*ress(d,9,2)}
  /* le vrai coup : le masque ne le quitte pas des yeux ; la feinte : il regarde ailleurs */
  const vise=(v,k)=>{hy+=(v-y-hy)*k};if(J.g==='feinte')for(const s of J.S){const k=ez((u-s.h+T.arme)/.34)*(1-ez((u-s.h-.12)/.4));if(s.k!=='f')vise(FIXE,k);else{vise(AILLEURS+.12*Math.sin(u*5),k);hl-=.1*k}}
  if(J.g==='block'||J.g==='autour'||J.g==='parfait'){const h0=J.g==='parfait'?T.hits[0]:h;vise(FIXE,ez((u-T.tell)/.34)*(1-ez((u-h0+(J.g==='parfait'?.05:-.12))/.3)))}
  if(J.g==='jump')vise(FIXE,ez((u-T.tell)/.34)*(1-ez((u-h+.1)/.3)));
  if(E.perce!=null){const d=u-E.perce;lean+=.15*ress(d,13,3.200);hl+=.26*ress(d,10,3);bal=.5*ress(d,9,2)}
  let clos=0,cible=0,ou=0;if(J.g==='pierce'){const z=E.perce!=null?E.perce+1.150:h+T.dur[J.dk];/* il se drape, puis le manteau s'ouvre sur la pièce cousue, puis se referme */ou=ez((u-h+.05)/.16)*(1-ez((u-z)/.13));clos=ez((u-T.tell+.1)/.5)*(1-ou)*(1-ez((u-z-.55)/.5));cible=u>T.tell+.45&&u<z+.13?1:0;if(u>h-.3&&u<h)lean+=.012*Math.sin(u*52);lu=lp(lu,1,ou);
    /* manqué : il fait non de la tête */if(J.res==='rate'&&u>z)hy+=.62*Math.sin((u-z-.35)*11)*ez((u-z-.3)/.15)*(1-ez((u-z-1.150)/.3))}
  if(J.g==='release'){const p=ez((u-T.tell-.1)/(h-T.tell+.2));maigre=.85*p;if(E.tete!=null)maigre*=1-eo((u-E.tete)/.3);else if(J.res==='rate'&&J.touche>0)maigre*=1-ez((u-J.touche-.5)/.7)}
  if(u-J.pressT<.5&&u>J.pressT)lu=Math.max(lu,.85);
  return{y,sp:Math.max(-15,Math.min(15,sp)),lean,hy,hl,lu,oeil,bal,maigre,clos,cible,ou,tr:-boulePos?0:0}}
/* bout du bras à la corde, dans la cour, à l'instant présent */
const bras=()=>{const M=J.M,b=MANN.bout(M,0),C=Math.cos(M.lean),S=Math.sin(M.lean),x=b[0],y=b[1]+25;return[MX+x*C-y*S,SOL-14+x*S+y*C,b[2],b[3]]};
/* la boule pend au bout du bras ; elle s'écarte quand il tourne */
const pend=(A,l)=>{const al=1.250*cl(Math.abs(J.M.sp)/8),s=-Math.cos(A[3]),L=l||40;return[A[0]+s*Math.sin(al)*L-J.M.sp*.6*Math.sin(A[3]),A[1]+Math.cos(al)*L+4+Math.sin(A[3])*8]};
/* corde enroulée : angle parcouru, rayon, fin */
function fil(u){const T=J.T,h=T.hit,d=T.dur[J.dk],E=J.ev,f=E.fin!=null?Math.max(E.fin,h+d):J.touche>0?J.touche+.35:1e9,w=2*TAU/d;let th=w*Math.max(0,Math.min(u,f)-h);const stop=J.touche>0?J.touche:1e9;if(u>stop)th=w*(stop-h)+.9*eo((u-stop)/.2);th=Math.min(th,2.050*TAU);let ser=0;if(E.casse!=null&&J.mal!=null||J.res==='rate')ser=ez((u-(E.casse!=null&&J.touche>0&&E.casse<J.touche?E.casse:J.touche>0?J.touche-.1:u))/.13);
  if(u>f)th*=1-ei((u-f)/.42)*1;return{th,f,fin:f<1e8?f:h+d+.3,ser}}
const orb=(th,rx,ry,y)=>[CO[0]+Math.cos(th)*rx,(y||CO[1])-Math.sin(th)*ry,-Math.sin(th)];
/* où est la boule : {p, r, z, s (étirement), dv (à dessiner derrière tout)} */
function boulePos(u){const B=boulePos0(u),q=ez((u-J.fin+.8)/.7);if(q>0&&!B.orb)B.p=[lp(B.p[0],REPOS[0],q),lp(B.p[1],REPOS[1],q)];return B}
function boulePos0(u){const T=J.T,A=bras(),P=pend(A),pr=ez((u-T.tell)/.34),rl=J.ev,sol0=q=>[lp(q[0],REPOS[0],1),REPOS[1]];
  const rebond=(t,i0,x1,vy,dur)=>{const v=cl(t/dur),x=lp(i0[0],x1,1-Math.pow(1-v,1.500)),g=1500;let y=i0[1]+vy*t+.5*g*t*t;if(y>REPOS[1]){const t1=(-vy+Math.sqrt(vy*vy+2*g*(REPOS[1]-i0[1])))/g,q=t-t1,vb=(vy+g*t1)*.42,tb=2*vb/g;y=q<tb?REPOS[1]-vb*q+.5*g*q*q:q-tb<tb*.42?REPOS[1]-vb*.42*(q-tb)+.5*g*(q-tb)*(q-tb):REPOS[1]}return[x,Math.min(y,REPOS[1])]};
  const levee=()=>[lp(REPOS[0],P[0],pr),lp(REPOS[1],P[1],pr)-Math.sin(pr*Math.PI)*10];
  if(J.g==='feinte'){const S=J.S,i=S.findIndex(s=>u<s.h),s=S[i],q=S[i<0?S.length-1:i-1],bout=s=>s.k==='f'?[HX+172,GY-10]:[GX+12,GY],court=s=>s&&s.k==='f'?lp(40,13,ez((u-s.h+T.arme)/.4)):40,P=pend(A,court(s));
    const apres=(q,D,d)=>{const t=u-q.h,b=ez((t-.03)/d);if(q.k!=='f'&&q.res==='rate'){const X=HX+34,g=bout(q);if(t<.05)return[lp(g[0],X,t/.05),GY];const r=rebond(t-.05,[X,GY],X+46,-120,.6),e=ez((t-.4)/(d-.1));return[lp(r[0],D[0],e),lp(r[1],D[1],e)]}const g=bout(q);return[lp(g[0],D[0],b),lp(g[1],D[1],b)-(q.k==='f'?10:34)*Math.sin(Math.PI*b)]};
    if(!s){const t=u-q.h;if(q.k==='f')return{p:t<.05?bout(q):rebond(t-.05,bout(q),REPOS[0]-8,-70,.8),z:1};if(q.res==='rate'){const X=HX+34;if(t<.05)return{p:[lp(GX+12,X,t/.05),GY],z:1,v:1};const r=rebond(t-.05,[X,GY],X+46,-120,.6),b=ez((t-.75)/.75);return{p:[lp(r[0],REPOS[0],b),r[1]],z:1}}return t<TOUCHE?{p:bout(q),z:1,sq:1-.35*t/TOUCHE}:{p:rebond(t-TOUCHE,bout(q),REPOS[0]-46,-300,.95),z:1}}
    if(u<s.h-.3){if(!q){const l=ez((u-s.h+T.arme)/.34);return{p:[lp(REPOS[0],P[0],l),lp(REPOS[1],P[1],l)-Math.sin(l*Math.PI)*10],z:l<1?1:A[2]}}const f=u-q.h<.5;return{p:apres(q,P,.44),z:f?1:A[2],v:u-q.h<.3?.6:0}}
    if(!J.jets[i])J.jets[i]=q?apres(q,P,.44):P;const g=J.jets[i],c=bout(s),v=(u-s.h+.3)/.3,e=v*(.55+.45*v);return{p:[lp(g[0],c[0],e),lp(g[1],c[1],e)-26*Math.sin(Math.PI*e)],z:1,v:1}}
  if(J.g==='block'||J.g==='autour'){const h=T.hit,t0=h-.3,cible=J.g==='block'?[GX+12,GY]:orb(0,R+18,30);if(u<t0)return{p:levee(),z:A[2]};
    if(!J.jet)J.jet=levee();const S=J.jet;if(u<h){const v=(u-t0)/.3,e=v*(.55+.45*v);return{p:[lp(S[0],cible[0],e),lp(S[1],cible[1],e)-26*Math.sin(Math.PI*e)],z:1,v:1}}
    if(J.g==='block'){if(J.res==='ok'){const t=u-h;return t<TOUCHE?{p:cible,z:1,sq:1-.35*t/TOUCHE}:{p:rebond(t-TOUCHE,cible,REPOS[0]-46,-300,.95),z:1,ret:cl((t-.95)/.5)}}
      const X=HX+34;if(u<h+.05)return{p:[lp(cible[0],X,(u-h)/.05),GY],z:1,v:1};const q=rebond(u-h-.05,[X,GY],X+46,-120,.6),b=ez((u-h-.75)/.75);return{p:[lp(q[0],REPOS[0],b),q[1]],z:1}}
    const e=fil(u);if(u<=e.f){const rx=lp(R+18,30,e.ser),ry=lp(30,8,e.ser),o=orb(e.th,rx,ry,CO[1]-9*e.th/TAU*(1-e.ser));return{p:o,z:o[2],orb:1,th:e.th,ser:e.ser,v:.7}}
    const b=(u-e.f)/.42;if(b<1){const o=orb(e.th,lp(R+18,R+34,b),30,CO[1]-9*e.th/TAU);return{p:o,z:o[2],orb:1,th:e.th,ser:0,v:1}}const c=u-e.f-.42;return{p:rebond(c,orb(0,R+34,30),REPOS[0]-30,-260,.7),z:1}}
  if(J.g==='jump'){const h=T.hit,t0=h-T.vol,S=[REPOS[0]+34,REPOS[1]],saute=x=>REPOS[1]-9*Math.abs(Math.sin((S[0]-x)*.034));if(u<t0){const l=levee(),q=cl((u-t0+.3)/.3),k=q*q;return{p:[lp(l[0],S[0],k),lp(l[1],S[1],k)],z:pr<1?1:A[2],v:q>0?.7:0}}
    if(u<h){const v=(u-t0)/T.vol,x=lp(S[0],J.res==='rate'?HX+22:HX,v*(.7+.3*v));return{p:[x,saute(x)],z:1,v:1}}const t=u-h,W=ez((u-T.gros.hit+T.gros.vol+.62)/.4);if(W>0)return leve({p:REPOS,z:1},A,P,W);
    if(J.res==='rate'){const q=rebond(t,[HX+18,SOL-18],HX+70,-150,.6),b=ez((t-.75)/.75);return{p:[lp(q[0],REPOS[0],b),q[1]],z:1}}
    const x1=HX-150,x=lp(HX,x1,1-Math.pow(1-cl(t/.42),2)),b=t-T.ret[0];if(b<=0)return{p:[x,saute(x)],z:1,v:t<.3?1:0};
    const L=185,D=T.ret[1],D2=T.ret[2],p0=x1+L;if(b<D)return{p:[x1+L*Math.pow(b/D,1.200),REPOS[1]],z:1};const w=cl((b-D)/D2),a=w*w,q=a*w;return{p:[(2*q-3*a+1)*p0+(q-2*a+w)*L*1.200/D*D2+(-2*q+3*a)*REPOS[0],REPOS[1]],z:1}}
  if(J.g==='parfait'){const H3=T.hits,t0=H3[0]-.3;if(u<t0)return{p:levee(),z:A[2]};if(!J.jet)J.jet=levee();const g=[GX+12,GY];let i=H3.findIndex(h=>u<h);
    if(i===0){const v=(u-t0)/.3,e=v*(.55+.45*v);return{p:[lp(J.jet[0],g[0],e),lp(J.jet[1],g[1],e)-26*Math.sin(Math.PI*e)],z:1,v:1}}
    if(i>0){const d=H3[i]-H3[i-1],t=u-H3[i-1],b=d-.24,rt=J.res[i-1]==='rate',o=rt?[HX+34,GY]:g,t1=rt?.1:TOUCHE,a=.3;if(t<t1)return rt?{p:[lp(g[0],o[0],cl(t/.05)),GY],z:1,v:t<.05?1:0,sq:t<.05?0:.6}:{p:g,z:1,sq:1-.35*t/t1};if(t<a){const v=eo((t-t1)/(a-t1));return{p:[lp(o[0],P[0],v),lp(o[1],P[1],v)-34*Math.sin(Math.PI*v)],z:lp(1,A[2],v),v:.6}}if(t<b)return{p:P,z:A[2],v:.6};if(J.jn!==i){J.jn=i;J.jl=P}const v=(t-b)/.24,e=v*(.55+.45*v);return{p:[lp(J.jl[0],g[0],e),lp(J.jl[1],g[1],e)-18*Math.sin(Math.PI*e)],z:1,v:1}}
    const t=u-H3[2];if(rl.contre!=null&&u>rl.contre){const w=ez((u-rl.contre)/.2);if(!J.pc)J.pc=J.pB||REPOS;return leve({p:J.pc,z:1},A,P,w)}if(J.res[2]==='rate'){const X=HX+34;if(t<.05)return{p:[lp(g[0],X,t/.05),GY],z:1,v:1};const r=rebond(t-.05,[X,GY],X+46,-120,.6),b=ez((t-.75)/.75);return{p:[lp(r[0],REPOS[0],b),r[1]],z:1}}return t<TOUCHE?{p:g,z:1,sq:1-.35*t/TOUCHE}:{p:rebond(t-TOUCHE,g,REPOS[0]-46,-330,.95),z:1}}
  return leve({p:REPOS,z:1},A,P,ez((u-.05)/.45))}
/* avant de tourner, il remonte la boule sous son bras : elle tourne avec lui, corde courte, au lieu de traîner par terre ; w : 0 au sol, 1 pendue */
const leve=(B,A,P,w)=>w<=0?B:{p:[lp(B.p[0],P[0],w),lp(B.p[1],P[1],w)],z:w<.6?1:A[2],v:Math.abs(J.M.sp)>7?.6:0};
/* ---------- dessin ---------- */
/* ---- sauter : la balle laboure la cour, une traînée de poussière et de paille derrière elle ---- */
function rase(c){const T=J.T,u=J.u,t0=T.hit-T.vol,S=REPOS[0]+34;if(u<t0)return;const ok=J.res!=='rate',X=t=>t<T.hit?lp(S,HX,(v=>v*(.7+.3*v))((t-t0)/T.vol)):lp(HX,HX-150,1-Math.pow(1-cl((t-T.hit)/.42),2));
  for(let i=0;i<13;i++){const t=t0+.04+i*.075;if(t>u||t>T.hit+(ok?.3:0))break;LB.contre.poudre(c,X(t)+8,SOL+5,u-t,1,.62,i+2)}
  for(let i=0;i<34;i++){const t=t0+.03+(T.vol+(ok?.3:0))*i/34,a=u-t;if(a<0||a>.6)continue;const v=(i*.7548)%1,x=X(t)+(30+60*v)*a,y=Math.min(SOL+6,SOL-4-(120+110*((i*.377)%1))*a+420*a*a);(i%4===1?feuille:brin)(c,x,y,a*9+i,.42+.25*v,1-ez((a-.35)/.25),i)}}
function atterrit(c){if(!(J.pressT>0)||J.res==='rate'&&J.touche<J.pressT+J.T.saut[0])return;const d=J.u-J.pressT;LB.contre.poudre(c,HX,SOL+4,d-.02,0,.45,4);LB.contre.poudre(c,HX,SOL+4,d-J.T.saut[0],0,.7,6);if(J.bond&&J.res2!=='rate')LB.contre.poudre(c,HX,SOL+4,J.u-J.bond.t-J.bond.D,0,1,5)}
/* ---- saut chargé (Kevin, 24 déc. 2026) : une grosse botte ronde vient de la grange, le mannequin la relance d'un tour de barre, elle roule droit sur lui ---- */
const ROND=[];function peintBotte(c,r){if(!ROND.length){const q=n=>{const v=Math.sin(n*91.7)*4375.5;return v-Math.floor(v)};for(let i=0;i<118;i++)ROND.push([.1+.86*Math.sqrt(q(i)),q(i+300)*TAU,.16+.3*q(i+600),q(i+900)])}const S=['#1e1420','#3e2b2f','#664c3e','#9a7650','#cfa66e','#ffe2ac'];
  c.fillStyle=css(ramp(S,.34));c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.lineCap='round';
  for(const [d,a,l,v] of ROND){c.strokeStyle=css(ramp(S,.2+.62*v*(.75+.25*d)));c.lineWidth=1.300+1.500*v;c.beginPath();c.arc(0,0,r*d,a,a+l/Math.max(.25,d));c.stroke()}
  c.strokeStyle='rgba(38,22,30,.6)';c.lineWidth=1.600;c.beginPath();for(let i=0;i<=64;i++){const a=i/64*TAU*2.600,d=r*(.1+.82*i/64);c[i?'lineTo':'moveTo'](Math.cos(a)*d,Math.sin(a)*d)}c.stroke();
  for(let i=0;i<15;i++){const [d,a,l,v]=ROND[i],A=i*TAU/15+a*.1,b=A+.35*(v-.5);trait(c,[[Math.cos(A)*r*.94,Math.sin(A)*r*.94],[Math.cos(b)*r*(1.060+.09*v),Math.sin(b)*r*(1.060+.09*v)]],css(ramp(S,.45+.35*v)),1.700)}}
function rondeX(u){u-=.1;const G=J.T.gros,t1=G.hit-G.vol,x1=MX+30;return u<t1?x1+225*(t1-u):lp(x1,HX,(u-t1)/G.vol)}
function rond(c){if(J.g!=='jump')return;const G=J.T.gros,u=J.u,t1=G.hit-G.vol,E=J.ev.eclat,r=G.r;if(u<t1-G.vient-.6)return;const x=rondeX(Math.min(u,E!=null?E:1e9)),av=cl((MX+30-x)/(MX+30-HX)),y=SOL+lp(22,8,av)-r;
  if(x>-260&&E==null){const a=(x-HX)/r,saut=u>t1?3*Math.abs(Math.sin(u*13)):0;c.fillStyle='rgba(16,7,28,.45)';c.beginPath();c.ellipse(x+3,y+r-1,r*1.100,6.500,0,0,TAU);c.fill();
    for(let i=0;i<8;i++){const t=u-.07*(i+1);if(t<t1-G.vient)break;if(t>t1)LB.contre.poudre(c,rondeX(t)+14,y+r+1,u-t,1,.6,i+3)}
    c.save();c.translate(x,y-saut);c.save();c.rotate(a);peintBotte(c,r);c.restore();
    /* lumière du soir, du côté de la lune ; ombre dessous */
    c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();c.fillStyle='rgba(30,14,40,.42)';c.beginPath();c.arc(0,0,r+1,0,TAU);c.arc(r*.26,-r*.32,r*1.030,0,TAU,true);c.fill('evenodd');c.restore();c.strokeStyle='rgba(255,226,182,.85)';c.lineWidth=2;c.lineCap='round';c.beginPath();c.arc(0,0,r-1,-1.450,.25);c.stroke();c.restore();
    for(let i=0;i<14;i++){const p=(u*1.900+i*.618)%1,v=(i*.7548)%1;brin(c,x+r*.4+70*p+20*v,y+r-(26+40*v)*Math.sin(Math.PI*p)-2,p*8+i,.4+.3*v,(1-p)*(u>t1?1:.5),i)}}
  if(u>t1&&u<t1+.6){const d=u-t1,P=[MX+8,SOL-52];if(d<.14)FX.etoile(c,P[0]+12,P[1]+16,24*(1-d/.14),8,.3,'#d8a860',.4);for(let i=0;i<12;i++){const a=-1.570+(i-5.500)*.3,v=60+110*((i*.7548)%1);brin(c,P[0]+Math.cos(a)*v*d,P[1]+Math.sin(a)*v*d+330*d*d,a+d*8,.55,1-ez((d-.35)/.25),i)}}
  /* elle éclate sur lui : que de la paille */
  if(E!=null){const d=u-E;for(let i=0;i<64;i++){const a=-Math.PI*((i*.618)%1),v=70+230*((i*.7548)%1),k=(1-Math.exp(-2.400*d))/2.400,R0=r*Math.sqrt((i*.453)%1),b0=i*2.400,x0=x+Math.cos(b0)*R0+Math.cos(a)*v*k*1.150-30*k,sol=SOL-2+16*((i*.377)%1),yy=y+Math.sin(b0)*R0+Math.sin(a)*v*k+(230+110*((i*.29)%1))*d*d,p=yy>=sol;brin(c,x0,Math.min(sol,yy),p?.4*Math.sin(i*5):a+d*(4+i%5),.6+.35*((i*.29)%1),1-ez((d-1.100)/.6),i)}if(d<.8)LB.contre.poudre(c,x,SOL+4,d,0,1.500,5)}}
/* la charge : paille et feuilles se lèvent autour de ses pieds, restent suspendues quand le saut est prêt, puis partent sous le bond (même lecture que la neige du Chapitre IV) */
function elan(c,dos){const o=J.bond||J.chg||J.lache;if(!o||J.g!=='jump')return;const u=J.u,t0=J.chg===o?o.t:o.c,tr=J.chg===o?1e9:o.t,q=u-tr,D=J.T.gros.charge,p=cl((Math.min(u,tr)-t0)/D);if(q>.7)return;const w=2.600*(1-(1-p)*(1-p)),fl=q>0?1-ez((q-.25)/.45):1,bo=J.bond===o;
  for(let i=0;i<44;i++){const z=cl((p-.5*i/44)/.5);if(z<=0)continue;const a=i*2.399+w,sn=Math.sin(a);if((sn<0)!==!!dos)continue;const e=1-(1-z)*(1-z),R=26+38*((i*.7548)%1),h=(8+58*((i*.5698)%1))*e,k=Math.max(0,q),X=HX+Math.cos(a)*R*(.6+.4*e)*(1+1.200*k),Y=Math.min(SOL+4+sn*R*.22,SOL+4+sn*R*.22-h-(bo?110*k:0)+430*k*k);(i%3?brin:feuille)(c,X,Y,a*1.500+u*(1-p)*4+k*9+Math.sin(u*3+i)*.15,.42+.3*((i*.377)%1),Math.min(1,z*3)*fl,i)}
  if(!dos&&q>0&&bo&&q<.8){LB.contre.poudre(c,HX,SOL+5,q,0,1.350,3);LB.contre.poudre(c,HX,SOL+3,q-.03,0,.8,6)}}
/* un vrai saut : il fléchit, pousse, replie les jambes, les redescend, amortit. t depuis l'appui, D en l'air, H hauteur, g = 1 pour le grand */
const amorti=t=>ez(t/.055)*(1-ez((t-.07)/.3)),haut=(t,D)=>Math.sin(Math.PI*Math.pow(cl((t-.03)/(D-.03)),.85));
function bondit(c,t,D,H,g,deny){const a=t/D,pli=g?1-ez(t/.07):Math.sin(Math.PI*cl(t/.09)),jet=ez(t/.08)*(1-ez((a-.16)/.2)),rep=ez((a-.14)/.2)*(1-ez((a-.66)/.24)),des=ez((a-.62)/.2)*(1-ez((a-1)/.08)),am=t>D?amorti(t-D):0,A0=g?1:.8;
  return V(c,'idle',{dy:-H*(t<D?haut(t,D):0),dx:(g?16:5)*Math.sin(Math.PI*cl(a))*(g?1:1),lanternCol:deny,apres:A=>{const m=(n,v)=>{A[n]=(A[n]||0)+v};A.deux=0;
    m('iy',-.14*pli+.05*jet-.03*rep+.02*des-(g?.2:.15)*am);m('ix',.03*am);m('q',.07*jet+.09*rep*A0-.03*des+(g?.17:.11)*am);m('tete',-.08*jet+.07*rep+.1*des+.1*am);
    m('lr',19*rep*A0);m('lv',27*rep*A0);m('pr',-9*jet-11*rep+2*des-6*am);m('pv',-7*jet+5*rep+4*des+6*am);m('an',.75*jet+.85*rep-.15*des);m('av',.7*jet+.1*rep-.3*des);
    m('mx',-4*jet+19*rep+17*des+8*am);m('my',8*jet-26*rep-30*des-4*am);A.mf=lp(A.mf,.1,cl(rep+des));A.talon=[-5*rep-3*des,-9*rep-5*des];m('til',.05*rep-.04*des+.05*am);
    A.cape=lp(A.cape,.3,cl(jet+rep));A.capeUp=lp(A.capeUp||0,.5,cl(des+.35*rep));A.vent=1.100;m('lampe',-.2*jet+.28*des-.2*am)}})}
/* il charge : tout le corps se ramasse, les deux mains au bâton, il tremble un peu quand c'est prêt */
const ramasse=t=>A=>{const k=ez(t/.26),P=ez(t/J.T.gros.charge),m=(n,v)=>{A[n]=lp(A[n]||0,v,k)};m('iy',.85-.025*P+.004*Math.sin(t*44)*P);m('ix',1.030);m('q',.11+.03*P);m('tete',-.07);m('deux',1);m('pr',-9);m('pv',7);m('an',.22*P);m('cape',.12);m('vent',1.100);A.til=(A.til||0)+.05*k};
/* ---- percer : le caillou. Il part de sa main, monte un peu, et frappe la pièce cousue ; manteau fermé, il rebondit ---- */
const PIECE=()=>{const M=J.M,a=M.y;return[MX-Math.cos(a)*24-6,SOL-150]};
function caillou(c,x,y,r,a){c.save();c.translate(x,y);c.rotate(a);const p=[[-1,-.2],[-.55,-.85],[.3,-.95],[1,-.3],[.85,.5],[.1,.95],[-.8,.6]].map(q=>[q[0]*r,q[1]*r]);poly(c,p,'#54445a');poly(c,[p[0],p[1],p[2],[.1*r,-.1*r],[-.5*r,.15*r]],'#f0dccb');poly(c,[p[2],p[3],p[4],[.1*r,-.1*r]],'#a98f94');c.restore()}
/* la main libre porte le caillou, le fait sauter en attendant, puis le lance par-dessus l'épaule ; le bâton reste planté dans l'autre main.
   Main en polaire autour de l'épaule du fond : angle, longueur ; caillou = 0 à 1 (dans la main), sauts = hauteur au-dessus de la paume */
const RC=5.6,JETE=[HX+58,SOL-88],MAINP={porte:[.36,40],arme:[-1.35,37],jete:[-.2,40],suit:[.5,39],repos:[1.26,39],bourse:[2.15,30]};
function mainC(u){const k=J.cail[J.cail.length-1],r=k?u-k.t:99,L=(a,b,v)=>[lp(a[0],b[0],v),lp(a[1],b[1],v)],M=MAINP,j=J.T.jet;let m,q=0,f=.62,en=1,s=0,t=0;const enc=!k||J.res!=='ok'&&k.t+.72<J.T.hit+J.T.dur[J.dk]+.2;/* encore un caillou à prendre */
  const attend=v=>{const w=((u+J.b)%1.7)/.46;s=v*(w<1?Math.sin(Math.PI*w)*15:0);const c=w<1?-.16*Math.sin(Math.PI*Math.min(1,w*3)):w<1.35?.1*Math.sin(Math.PI*(w-1)/.35):0;f=w<1?.25:.62;return[M.porte[0]+c*v+.02*Math.sin(u*2.1),M.porte[1]]};
  if(r<.075){const v=eo(r/.075);m=L(M.porte,M.arme,v);q=-.15*v;f=.95;t=-.08*v}
  else if(r<j){const v=(r-.075)/(j-.075);m=L(M.arme,M.jete,v*v*(1.6-.6*v));q=lp(-.15,.2,v);f=.95-.5*v*v;t=lp(-.08,.05,v)}
  else if(r<j+.26){const v=ez((r-j-.04)/.22);en=0;m=L(M.jete,M.suit,v);q=lp(.2,.23,v);f=.08;t=.05}
  else if(r<1.35){en=0;const v=ez((r-j-.26)/.3);m=L(M.suit,M.repos,v);q=.23*(1-v);t=.05*(1-v);f=lp(.08,.45,v);
    if(enc){m=L(m,M.bourse,ez((r-.72)/.18));m=L(m,M.porte,ez((r-.98)/.3));if(r>.95){en=1;f=.7}}}
  else if(!enc){en=0;m=M.repos;f=.45}
  else m=attend(k?ez((r-1.35)/.3):ez((u-.5)/.3));
  /* il prend le caillou à sa ceinture au début, l'y range à la fin */
  if(!k&&u<.5){f=.6;en=u>.2?1:0;m=u<.2?L(M.repos,M.bourse,ez(u/.17)):L(M.bourse,m,ez((u-.2)/.28))}
  if(en&&r>1.35){const z=u-J.fin+.6;if(z>0){m=L(m,M.bourse,ez(z/.25));if(z>.27)en=0;m=L(m,M.repos,ez((z-.3)/.2));s*=1-ez(z/.15)}}
  return{x:15+Math.cos(m[0])*m[1],y:-36+Math.sin(m[0])*m[1],f,q,t,en,s,r}}
function cailloux(c){const T=J.T,u=J.u;for(const k of J.cail){const t0=k.t+T.jet,d=u-t0;if(d<0)continue;const A=JETE,B=J.pc||PIECE(),q=d/T.vol,X=v=>lp(A[0],B[0],v),Y=v=>lp(A[1],B[1],v)-16*Math.sin(Math.PI*v);
    if(q<1){J.pc=null;for(let i=3;i>=0;i--){const v=q-i*.075;if(v<0)continue;c.save();c.globalAlpha*=i?.16*(4-i):1;caillou(c,X(v),Y(v),RC-(i?1.3:0),u*15);c.restore()}continue}
    if(!J.pc)J.pc=B;const t=d-T.vol,P=J.pc,vx=k.ok?-95:-120,vy=k.ok?-150:-60,g=900;let y=P[1]+vy*t+.5*g*t*t,x=P[0]+vx*t;const t1=(-vy+Math.sqrt(vy*vy+2*g*(SOL+2-P[1])))/g;if(t>t1){const s=t-t1;x=P[0]+vx*t1+vx*.5*(1-Math.exp(-4*s))/4*2;y=SOL+2-Math.abs(Math.sin(Math.min(Math.PI,s*11)))*9*Math.exp(-3*s)}
    const al=1-ez((t-1.300)/.4);if(al<=0)continue;c.save();c.globalAlpha*=al;caillou(c,x,y,RC,t<t1?u*9:t1*9+k.t);c.restore();
    if(k.ok){if(t<.2){const e=1-t/.2;FX.etoile(c,P[0],P[1],38*e,8,.3,'#d8a860',.4);FX.etoile(c,P[0],P[1],22*e,8,.65,'#fff0c4',.45)}for(let i=0;i<22;i++){if(t>.8)break;const a=Math.PI+(i-10.500)*.17,v=80+170*((i*.7548)%1);brin(c,P[0]+Math.cos(a)*v*t,Math.min(SOL+5,P[1]+Math.sin(a)*v*t*.9+330*t*t),a+t*8,.6,1-ez((t-.5)/.3),i)}}
    else if(t<.3)for(let i=0;i<6;i++){const a=Math.PI+(i-2.5)*.4;c.fillStyle='rgba(188,170,190,'+.6*(1-t/.3)+')';c.beginPath();c.arc(P[0]+Math.cos(a)*70*t,P[1]+Math.sin(a)*60*t,2.400*(1-t/.3)+.5,0,TAU);c.fill()}}
  /* le manteau s'ouvre : quelques brins s'échappent */
  const o=u-T.hit;if(o>0&&o<.7){const P=PIECE();for(let i=0;i<12;i++){const a=Math.PI+(i-5.500)*.24,v=40+80*((i*.618)%1);brin(c,P[0]+Math.cos(a)*(16+v*o),P[1]+Math.sin(a)*(16+v*o)+150*o*o,a+o*6,.48,1-ez((o-.3)/.4),i)}}}
/* ---- marteler : un souffle étroit qui pousse droit sur lui ; chaque appui envoie un croissant de lumière qui le fait reculer d'un cran ---- */
const YP=SOL-86,front=f=>lp(MX-104,GX+14,f);
function poussee(c,dos){const T=J.T,u=J.u,h=T.hit,E=J.ev;if(u<h-.3||dos&&E.casse==null)return;/* bouclier brisé : le souffle le traverse, le gros passe derrière lui, la paille devant */const casse=E.casse!=null?u-E.casse:-1,ren=E.renvoi!=null?u-E.renvoi:-1,part=casse>=0?1-ez((casse-.45)/.35):ren>=0?1-ez((ren-T.retour+.05)/.05):1;if(part<=0&&ren<0)return;
  const A=[MX-34,SOL-118],e=cl((u-h+.3)/.3),f0=front(J.f),x=casse>=0?lp(f0,HX-260,ez(casse/.32)):ren>=0?lp(f0,MX-40,1-Math.pow(1-cl(ren/T.retour),1.500)):lp(A[0],f0,e*(.6+.4*e)),q=bat(u),L=A[0]-x;
  if(part>0&&L>6){c.save();c.globalAlpha*=part;const W=v=>lp(13,30-3*q,Math.pow(v,.7)),bas=casse>=0?ez(casse/.12)*30:0,Yc=v=>lp(A[1],YP,v)+bas*Math.sin(Math.PI*Math.min(1,v*1.25)*.62)+3*Math.sin(v*7+u*9)*v,bord=(s,k)=>{const P=[];for(let i=0;i<=14;i++){const v=i/14;P.push([lp(A[0],x,v),Yc(v)+s*W(v)*k*(1+.13*Math.sin(v*17+u*31+s))])}return P};
    const corps=(k,col)=>{const a=bord(-1,k),b=bord(1,k).reverse();c.fillStyle=col;c.beginPath();c.moveTo(a[0][0],a[0][1]);for(const p of a.slice(1))c.lineTo(p[0],p[1]);c.quadraticCurveTo(x-13*k,Yc(1),b[0][0],b[0][1]);for(const p of b.slice(1))c.lineTo(p[0],p[1]);c.closePath();c.fill()};
    if(casse<0||dos){corps(1,'rgba(92,56,92,.62)');corps(.72,'rgba(150,98,112,.6)');corps(.36,'rgba(216,176,140,.5)');
    for(let i=0;i<15;i++){const l=((i*.618)%1)*2-1,p=(u*2.6+i*.377)%1.300,P=[];for(let j=0;j<=8;j++){const v=p-.32*j/8;if(v<0||v>1)continue;P.push([lp(A[0],x,v),Yc(v)+l*W(v)*.95,(1.600+2.4*((i*.29)%1))*Math.sin(Math.PI*(j+.5)/9)])}if(P.length>2)FL.lame(c,P,1,i%3?'rgba(255,220,188,.72)':'rgba(120,74,104,.7)')}}
    if(!dos)for(let i=0;i<46;i++){const l=((i*.7548)%1)*2-1,v=(u*(1.900+.7*((i*.37)%1))+i*.618)%1;(i%4===1?feuille:brin)(c,lp(A[0],x,v),Yc(v)+l*W(v)*1.120,(i%4===1?u*9:.15*Math.sin(u*20+i))+i*(i%4===1?1:0),.42+.4*((i*.29)%1),Math.min(1,v*8),i)}
    /* il s'écrase sur la lumière et s'ouvre en deux */
    if(casse<0&&ren<0&&e>=1)for(let i=0;i<30;i++){const s=i%2?1:-1,a=((u*2.4+i*.618)%1),v=(i*.7548)%1,b=s*(1.150+.5*v),r=26+(50+50*v)*a;brin(c,x+4+Math.cos(b)*r*.55+52*a*a,YP+Math.sin(b)*r*.92+(s>0?0:26*a*a),b+a*5,.38+.35*v,1-a*a,i)}
    c.restore()}
  if(casse<0&&u>h-.02&&(ren<0||ren<T.retour)){/* la lumière tient le front : un croissant pâle, plus vif à chaque appui */const X=ren>=0?x-10:x-12,k=ez((u-h)/.08),m=ren>=0?cl(ren/T.retour):0,g=.8*lp(1,.5,m),Y=YP+(ren>=0?lp(0,-26,m)+5*Math.sin(m*13)*m:0);c.save();c.globalAlpha*=k*(.62+.38*q)*(1-.4*m)*(1-.35*Math.max(0,J.f-.6)*(1+Math.sin(u*37)));FX.virgule(c,X-34*g,Y,(38+5*q)*g,(46+9*q)*g,-1.150,1.150,(9+5*q)*g,'#6fc6f2');FX.virgule(c,X-34*g,Y,(38+5*q)*g,(42+8*q)*g,-1,1,(4.500+3*q)*g,'#f4fcff');c.restore();
    if(u-h<.18){const z=1-(u-h)/.18;FX.etoile(c,x-4,YP,44*z,8,.35,'#d8c0a0',.4)}
    /* le croissant de chaque appui court de la garde au front */
    for(const b of J.coups){const d=(u-b)/.13;if(d<0||d>1.700)continue;const xx=lp(GX+4,X,cl(d));if(d<1){c.save();c.globalAlpha*=.9;FX.virgule(c,xx-22,YP,22,22,-1.100,1.100,6,'#bfe8fd');FX.virgule(c,xx-22,YP,22,19.500,-.9,.9,2.600,'#ffffff');c.restore()}else{const z=1-(d-1)/.7;FX.etoile(c,X+6,YP,21*z,7,b*3,'#dff5ff',.42)}}}}
/* le renvoi arrive à bout de souffle (Kevin, 24 déc. 2026 : « plus faible ») : un petit pouf de poussière, quelques brins, rien d'autre */
function pouf(c,d){const x=MX-26,y=YP-26;if(d<0||d>1)return;if(d<.12)FX.etoile(c,x,y,17*(1-d/.12),7,.3,'#dff5ff',.42);if(d<.6)for(let i=0;i<8;i++){const a=i*2.399,e=eo(d/.6),v=(i*.618)%1;c.fillStyle='rgba('+(i%2?'214,190,160':'168,136,140')+','+.5*(1-ez(d/.6))+')';c.beginPath();c.arc(x+Math.cos(a)*(8+20*v)*e,y+Math.sin(a)*(6+15*v)*e-10*e,(4+5*v)*(.5+.7*e),0,TAU);c.fill()}
  for(let i=0;i<9;i++){const a=Math.PI+(i-4)*.42,v=34+46*((i*.7548)%1);brin(c,x+Math.cos(a)*v*d,Math.min(SOL+5,y+Math.sin(a)*v*d+190*d*d),a+d*5,.45,1-ez((d-.65)/.3),i)}}
/* le petit sort du geste parfait (Kevin, 24 déc. 2026 : « un petit sort ? ») : une boule de lumière lancée de travers, qui hésite, puis file au but. Quitte la lanterne à .24 s, touche à .42 s, comme l'éclair du jeu */
function petitSort(c,d){const u=J.u,A=[HX+112,SOL-122],B=[MX-16,SOL-148],X=v=>lp(A[0],B[0],v),Y=v=>lp(A[1],B[1],v)-30*Math.sin(Math.PI*v)+11*Math.sin(v*13)*Math.sin(Math.PI*v);
  const q=(d-.24)/.18;if(q<=0||q>=1)return;
  const e=q*(.7+.3*q);FX.ruban(c,X,Y,Math.max(0,e-.34),e,1.200,u,[[5,'#c9782c',.75],[3,'#ffc85e',.7],[1.500,'#fffbe6',.6]]);
  for(let i=0;i<7;i++){const b=Math.max(0,e-.05*i-.04),a=i*2.4+u*3,r=2.600*(1-i/8);c.save();c.globalAlpha*=.8*(1-i/7);c.fillStyle=i%2?'#ffe58a':'#ffbf4d';c.beginPath();c.arc(X(b)+Math.sin(a)*7,Y(b)+Math.cos(a)*7+i*1.500,r,0,TAU);c.fill();c.restore()}
  FX.foyer(c,X(e),Y(e),9+Math.sin(u*47),u*6,['#ffbf4d','#ffe58a','#fffbea'])}
const V=(c,p,o)=>LB.drawWatcher(c,HX,SOL,p,J.u+J.b,Object.assign({id:91,jeune:1,scale:.9},o,{dx:(o&&o.dx||0)+aieX(J.u)}));
/* la lune est derrière eux : leur ombre vient vers nous */
function ombreLongue(c,x,w,l){const d=(x-668)/178,g=c.createLinearGradient(0,SOL,0,SOL+l);g.addColorStop(0,'rgba(16,7,28,.42)');g.addColorStop(1,'rgba(16,7,28,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-w,SOL);c.lineTo(x+w,SOL);c.quadraticCurveTo(x+w*1.300+d*l*.5,SOL+l*.5,x+w*.9+d*l,SOL+l);c.lineTo(x-w*.9+d*l,SOL+l);c.quadraticCurveTo(x-w*1.300+d*l*.5,SOL+l*.5,x-w,SOL);c.fill()}
function cordeA(c,A,B0,lac,dev){/* du bras à la boule : tendue quand elle vole, molle quand elle traîne */const n=14,P=[];for(let i=0;i<=n;i++){const v=i/n;P.push([lp(A[0],B0[0],v)-(dev||0)*4*v*(1-v),Math.min(SOL-1,lp(A[1],B0[1],v)+lac*4*v*(1-v))])}corde(c,P,2.400)}
function brin(c,x,y,r,z,a,n){if(a<=0)return;c.globalAlpha*=a;const l=z*15,C=Math.cos(r)*l,S=Math.sin(r)*l;trait(c,[[x-C,y-S],[x+C*.2-S*.12,y+S*.2+C*.12],[x+C,y+S]],PA[2+n%3],1.500+z*1.300);c.globalAlpha/=a}
function feuille(c,x,y,r,z,a,n){if(a<=0)return;const T=[['#3a2422','#7a4a34','#b5764a'],['#2f2a2e','#5f5146','#9c8562'],['#3c2126','#7c3c34','#bb6a4c']][n%3],q=.35+.65*Math.abs(Math.cos(r*1.300)),l=z*9;c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(r);c.scale(l,l*q);c.fillStyle=T[1];c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-.2,-.8,1,0);c.quadraticCurveTo(-.2,.8,-1,0);c.fill();c.fillStyle=T[2];c.beginPath();c.moveTo(-.8,-.05);c.quadraticCurveTo(-.1,-.6,.9,-.02);c.closePath();c.fill();c.restore()}
/* la bourrasque : le vent qu'il soulève en tournant emporte paille et feuilles, monte sur le dôme et continue sa route */
function bourrasque(c,dos){const T=J.T,u=J.u,h=T.hit,d=T.dur[J.dk],D0=FL.D[0],t0=h-D0,t1=h+d-.34,S=[MX-26,SOL-78];if(u<t0-.5||u>t1+FL.fin+.1)return;
  const k=J.dome?ez((u-J.pressT)/.1):J.relT>0&&J.pressT>0?1-ez((u-J.relT)/(J.res==='ok'?.5:.12)):0;c.save();
  if(dos){/* ce qui passe derrière lui */c.globalAlpha=.55}
  const L=dos?5:9;for(let i=0;i<L;i++){const l=((i*.618+(dos?.3:0))%1),per=.46,m=Math.ceil((t1-t0)/per)+1;for(let j=0;j<m;j++){const b=t0+j*per+i*.071*(dos?1.300:1)-.1;if(b>t1||b<t0-.1)continue;const a=u-b;if(a<0||a>FL.fin+.3)continue;const P=[],ep=dos?74:92,w=(3.500+5*((i*.37+j*.29)%1))*(dos?.7:1);for(let q=0;q<=11;q++){const x=a-.3*(q/11);if(x<0||x>FL.fin)continue;const p=FL.chemin(S,l,ep,x,k);P.push([p[0],p[1]+Math.sin(x*15+i*2)*3.500,w*Math.sin(Math.PI*(q+.4)/11.800)])}
    c.save();c.globalAlpha*=.8;FL.lame(c,P,1,i%3?'rgba(176,116,126,.5)':'rgba(112,70,104,.55)');FL.lame(c,P.map(p=>[p[0],p[1]-p[2]*.45,p[2]]),.42,i%3===1?'rgba(232,214,164,.75)':'rgba(255,214,182,.62)');c.restore()}}
  const n=dos?26:64;for(let i=0;i<n;i++){const v=(i*.618+.13)%1,b=t0+(t1-t0)*((i*.7548)%1),a=u-b;if(a<0||a>FL.fin)continue;const p=FL.chemin(S,v,dos?78:104,a,k),r=u*(9+i%5)+i;(i%3===2?feuille:brin)(c,p[0],p[1]+Math.sin(a*11+i)*6,r,(dos?.42:.62)+.4*((i*.37)%1),Math.min(1,a*9,(FL.fin-a)*5),i)}
  c.restore()}
/* la paille et les feuilles au sol se soulèvent autour de lui avant de partir */
function remous(c,dos,t0,t1){const u=J.u;if(u<t0||u>t1+.5)return;const f=ez((u-t0)/.7)*(1-ez((u-t1)/.5));for(let i=0;i<34;i++){const v=(i*.7548)%1,a=-u*(5+3*v)+i*2.399,z=Math.sin(a);if((z>0)===dos)continue;const r=(48+62*v)*(.5+.5*f),h=f*(8+86*((i*.377)%1)*f),x=MX+Math.cos(a)*r,y=SOL+4+z*r*.2-h;(i%3===1?feuille:brin)(c,x,y,a*2+i,(.42+.35*v)*(1+.25*z),cl(f*2)*(z>0?1:.7),i)}
  for(let i=0;i<4;i++){const a=-u*7+i*1.570,z=Math.sin(a+.7);if((z>0)===dos)continue;c.save();c.globalAlpha*=.4*f;FX.virgule(c,MX,SOL-10-i*22*f,64+i*13,13+i*2,a,a+1.500,6,z>0?'#f0c4a4':'#7c5068');c.restore()}}
/* la ronde de paille : elle entoure le joueur, derrière puis devant, et s'amincit à mesure que la boule se remplit */
function ronde(c,dos){const T=J.T,u=J.u,h=T.hit,d=T.dur[J.dk],tr=J.ev.rel,n=52;if(u<T.tell+.2)return;const plein=J.res==='tient'||J.res==='ok'?cl((u-Math.max(h,J.pressT))/(h+d-Math.max(h,J.pressT))):J.pris||0;if(J.res==='tient')J.pris=plein;
  const ser=J.res==='rate'?ez((u-(J.touche>0?J.touche:J.mal||u)+.12)/.14):0,ap=J.touche>0?u-J.touche:-1;if(ap>.9)return;
  for(let i=0;i<n;i++){const v=(i*.7548)%1,w=(i*.377)%1,b=T.tell+.25+.62*(i/n),e=ez((u-b)/.55);if(e<=0||(i*.5698+.3)%1<plein*.97)continue;const a=-(u*5.400)-i*2.399,z=Math.sin(a),rx=lp(146+22*w,26+16*w,ser),yy=lp(SOL-18-112*v,SOL-40-60*v,ser),o=[HX+Math.cos(a)*rx,yy+z*rx*.2],s=[MX-10+20*w,SOL-120-46*v],av=e<1?true:z>0;if(av===dos)continue;
    let x=lp(s[0],o[0],e),y=lp(s[1],o[1],e)-46*Math.sin(Math.PI*e)*(1-v*.6),al=1;if(ap>0){x+=(x-HX)*ap*2.200;y+=-40*ap+420*ap*ap;y=Math.min(y,SOL+4+z*9);al=1-ez((ap-.45)/.45)}if(tr!=null)al*=1-ez((u-tr)/.35);
    c.save();if(z<0&&e>=1)c.globalAlpha*=.62;brin(c,x,y,a+1.570+Math.sin(u*8+i)*.4,(.55+.4*w)*(1+.32*z*e),al*Math.min(1,e*5),i);c.restore()}
  for(let i=0;i<5;i++){const a=-u*5.400+i*1.257,z=Math.sin(a+.6),f=ez((u-h+.35)/.35)*(1-plein)*(1-ser)*(ap>0?0:1);if((z>0)===dos||f<=0)continue;c.save();c.globalAlpha*=.5*f;FX.virgule(c,HX,SOL-30-i*22,158-i*5,32,a,a+1.250,5.500,z>0?'#e4d2a0':'#7d7058');c.restore()}}
function vortex(c){const T=J.T,u=J.u,h=T.hit,d=T.dur[J.dk];if(J.res!=='tient'&&J.res!=='ok'&&!(J.ev.casse!=null&&J.pris))return;const VR=11,t0=Math.max(h,J.pressT),tp=h+d,rel=J.ev.rel,flo=rel==null?1-ez((u-tp+.2)/.2):0,tre=rel==null&&u>=tp?3.2*ez((u-tp)/.12):0,/* elle flotte de travers tant qu'elle se remplit ; pleine, elle tremble sur place : relâche */C=[HX+92+flo*2.6*Math.sin(u*6.1)+tre*Math.sin(u*57),SOL-86+flo*3.4*Math.sin(u*8.3+1)+tre*.8*Math.sin(u*71+1)];
  if(J.ev.casse!=null){const q=u-J.ev.casse;if(q<.5){const r=VR*(.25+.75*J.pris)*(1-q/.16);if(r>2)VX.noyau(c,'paille',C[0],C[1],r,{seed:7,time:u});for(let i=0;i<22;i++){const a=i*2.399,v=60+130*((i*.7548)%1);brin(c,C[0]+Math.cos(a)*v*q*1.500-90*q,C[1]+Math.sin(a)*v*q+300*q*q,a+q*9,.6,1-q/.5,i)}}return}
  if(rel==null){VX.charge(c,u,{t0,tp,tr:1e9,C,seed:7,mat:'paille',R:VR,sillage:'rgba(226,200,140,.5)',src:(i,q,w)=>{const a=-u*5.400-i*2.399;return[HX+Math.cos(a)*(R+22),SOL-18-112*q+Math.sin(a)*30]},puce:(c,x,y,r,z)=>brin(c,x,y,r,z*1.700,1,Math.round(x*7+z*90)&7)});return}
  const q=(u-rel)/T.vol,hd=[MX-8,SOL-203];if(q<1){const X=v=>lp(C[0],hd[0],v),Y=v=>lp(C[1],hd[1],v)-34*Math.sin(Math.PI*v)+7*Math.sin(v*15)*Math.sin(Math.PI*v),e=q*(.6+.4*q);FX.ruban(c,X,Y,Math.max(0,e-.4),e,1.300,u,[[6,'#8a6e44',.85],[3.6,'#e0c07c',.65],[1.6,'#fff3cc',.4]]);VX.noyau(c,'paille',X(e),Y(e),VR,{seed:7,time:u*4});for(let i=0;i<6;i++){const b=Math.max(0,e-.04*i-.03);brin(c,X(b)+Math.sin(i*9)*5,Y(b)+Math.cos(i*7)*6,u*12+i,.45,1-i/9,i)}VX.noyauDessus(c,'paille',X(e),Y(e),VR,1,7)}
  if(u-rel<.5)FX.onde(c,C[0]+60*(u-rel),C[1],9+62*(u-rel),9+48*(u-rel),cl((u-rel)/.45)||.01,5,['#e0b45c','#fff0b8'],1);
  const t=u-(J.ev.tete==null?9e9:J.ev.tete);if(t>=0&&t<1.200){if(t<.22)FX.etoile(c,hd[0]-6,hd[1],38*(1-t/.22),9,.3,'#ffd98a',.42);for(let i=0;i<24;i++){const a=i*2.399,v=50+210*((i*.7548)%1),e=(1-Math.exp(-2.600*t))/2.600,x=hd[0]+Math.cos(a)*v*e+20*t,ys=SOL-6+22*((i*.377)%1),y0=hd[1]+Math.sin(a)*v*e*.8+(210+120*((i*.29)%1))*t*t,sol=y0>=ys,y=Math.min(ys,y0);brin(c,x,y,sol?.5*Math.sin(i*5):a+t*(4+i%5),.7,1-ez((t-.7)/.5),i)}}}
/* le sac : il pend à la potence, tremble, tombe, remonte */
function sacPos(u){const T=J.T,h=T.hit,y0=182;if(J.g!=='dodge')return{y:y0-(J.g==='jump'?34*ez((u-.1)/.9)*(1-ez((u-J.T.len+1)/.9)):0),q:.03*Math.sin((u+J.b)*1.100),e:0};const tb=h-T.vol;if(u<tb){const f=ez((u-T.tell-.2)/.5);return{y:y0+f*3+f*1.500*Math.sin(u*47),q:.03*Math.sin((u+J.b)*1.100)*(1-f)+.035*f*Math.sin(u*39),e:0,f}}
  const bas=J.res==='rate'?SOL-128:SOL+5;if(u<h){const v=(u-tb)/T.vol;return{y:lp(y0+3,bas,v*v),q:0,e:-.1*v,v:1}}const d=u-h;
  if(J.res==='rate'){const v=cl(d/.42),x=54*eo(v),y=lp(bas,SOL+5,ei(v)*.6+v*v*.4)-22*Math.sin(Math.PI*v)*(1-v),r=ez((d-1)/.75);return{x:lp(x,0,r),y:lp(y,y0,r),q:lp(.5*Math.sin(Math.PI*cl(d/.6))+.25*v,0,r),e:.16*ress(d-.42,18,8),r}}
  const r=ez((d-.85)/.85);return{y:lp(bas,y0,r),q:.05*Math.sin(d*9)*r*(1-r)*4,e:.3*Math.exp(-7*d)*Math.cos(d*20),r}}
/* il pend au bout de sa corde : elle balance un peu au vent, davantage quand le treuil le remonte ; le sac suit en retard. Rien ne bouge à l'instant du coup */
function sacBal(u){const s=sacPos(u),t=u+J.b,d=u-J.T.hit,L=Math.max(0,s.y-62-POU[1]-4),libre=J.g==='dodge'?s.f!=null?1-s.f:s.v?0:s.r!=null?s.r:0:1,m=J.g==='dodge'&&s.r>0?Math.sin(Math.PI*cl(s.r)):0,a=k=>libre*.045*Math.sin((t-k)*2.100)+m*.085*Math.sin((d-k)*6.200);
  s.x=(s.x||0)+Math.sin(a(0))*L;s.q-=a(.12)*1.300;/* le mannequin tire dessus quand il bascule : le sac monte ou descend d'autant */if(J.g!=='dodge')s.y-=.55*tirage();return s}
/* de combien le cou s'est écarté de la poulie (px), par rapport au repos */
const REPOS_COU=MANN.noeud(MX,SOL,{y:Y0}),tirage=()=>MANN.noeud(MX,SOL,J.M)[0]-REPOS_COU[0];
function sac(c){const u=J.u,s=sacBal(u),x=HX+(s.x||0),S=['#171018','#3b2c2a','#6b5444','#9a7d5c','#c8aa7c','#ecd6a6'];
  /* la corde passe la poulie et file jusqu'au treuil du mannequin */
  const t=u+J.b,dg=J.g==='dodge',d=u-J.T.hit,chute=dg?ez((u-J.T.hit+J.T.vol)/.22)*(1-ez((s.r||0)/.5)):0,fouet=dg&&d>0?Math.exp(-1.700*d):0,y1=s.y-62,M0=MANN.noeud(MX,SOL,J.M),P=[],d0=u+J.b-chocJ(J,u),secoue=dg?0:7*Math.exp(-2.600*d0)*Math.min(1,d0/.05),tend=tirage();
  for(let i=0;i<=24;i++){const v=i/24,w=Math.sin(Math.PI*v);P.push([lp(POU[0]+7,M0[0],v),lp(POU[1]+3,M0[1],v)+(lp(24,64,chute)-Math.max(-26,Math.min(14,tend*.7)))*2*v*(1-v)+w*(secoue*Math.sin(v*9+d0*19)+(2.200+5*chute+13*fouet)*Math.sin(v*8-t*(2.600+6*chute))+1.400*Math.sin(v*15+t*3.700)+(s.f?Math.sin(u*50+v*9)*1.500*s.f:0))])}corde(c,P,1.500);
  /* le brin qui tient le sac : une onde y descend ; il fouette au choc, reste mou au sol, se retend quand le treuil tire */
  {const Q=[],L=Math.max(1,y1-POU[1]-6),n=Math.max(2,Math.round(L/16)),mou=cl(L/300)*(dg?chute*(6+15*fouet)+3.500*Math.sin(Math.PI*cl(s.r||0)):1);for(let i=0;i<=n;i++){const v=i/n,w=Math.sin(Math.PI*v);Q.push([lp(POU[0]-4*chute-1,x+Math.sin(s.q)*62,v)+w*mou*(Math.sin(v*7-u*9)+.45*Math.sin(v*13-u*14+1)-.5*chute),lp(POU[1]+lp(10,4,chute),s.y-Math.cos(s.q)*62,v)])}corde(c,Q,2)}
  c.save();c.translate(x,s.y);c.rotate(s.q);c.scale(1+s.e*.9,1-s.e);
  const p=new Path2D('M-6 -60C-9 -54 -8 -50 -13 -45C-25 -34 -26 -12 -21 -3C-12 3 13 3 21 -3C27 -13 25 -34 13 -45C8 -50 9 -54 6 -60Z');c.fillStyle=css(ramp(S,.42));c.fill(p);c.save();c.clip(p);poly(c,[[8,-60],[30,-60],[30,6],[4,6],[13,-20]],css(ramp(S,.22)));poly(c,[[-30,-50],[-13,-46],[-19,-22],[-14,6],[-30,6]],css(ramp(S,.62)));poly(c,[[20,-46],[30,-46],[30,0],[21,0],[23.500,-20]],'rgba(255,214,182,.7)');
  LB.da.brush(c,null,[-24,-46,48,46],18,css(ramp(S,.7),.35),5,1.300,16,1.500);LB.da.brush(c,null,[-24,-46,48,46],16,css(ramp(S,.1),.35),9,1.400,18,1.800);poly(c,[[-12,-30],[1,-32],[3,-18],[-10,-16]],css(ramp(S,.56)));c.setLineDash([2.500,2.500]);trait(c,[[-12,-30],[1,-32],[3,-18],[-10,-16],[-12,-30]],css(ramp(S,.12)),1);c.setLineDash([]);c.restore();
  poly(c,[[-6,-60],[-11,-67],[-3,-64],[1,-69],[4,-64],[11,-66],[6,-60]],css(ramp(S,.5)));trait(c,[[-7.500,-55],[7.500,-55]],'#2a1c18',4);trait(c,[[-7.500,-55.500],[7.500,-55.500]],'#a98858',2);c.restore();
  /* poussière qui tombe avant lui : on lève les yeux */
  if(s.f>0)for(let i=0;i<7;i++){const q=(u*1.700+i*.31)%1;c.fillStyle='rgba(214,190,146,'+.7*s.f*(1-q)+')';c.beginPath();c.arc(HX-16+((i*13)%34),s.y+3+q*q*90,1.500,0,TAU);c.fill()}}
function ombreSac(c){if(J.g!=='dodge')return;const u=J.u,h=J.T.hit,s=sacBal(u),k=cl((s.y-150)/(SOL-150)),f=u<h-J.T.vol?.35*ez((u-J.T.tell-.2)/.5):lp(.35,1,k)*(s.r?1-s.r:1);if(f<=0)return;c.fillStyle='rgba(16,7,28,'+.6*f+')';c.beginPath();c.ellipse(HX+(s.x||0),SOL+3,lp(38,27,k)*(.6+.4*f),7,0,0,TAU);c.fill()}
function choc(c){/* éclats propres à la cour : poussière et paille, jamais de feu */const u=J.u,h=J.T.hit;if(J.g==='dodge'&&u>h){const d=u-h;if(J.res==='ok'){LB.contre.poudre(c,HX,SOL+5,d,0,1.500,3);for(let i=0;i<16;i++){if(d>.7)break;const a=-Math.PI*(i+.5)/16,v=70+120*((i*.618)%1);brin(c,HX+Math.cos(a)*v*d*1.600,Math.min(SOL+7,SOL-4+Math.sin(a)*v*d*1.500+320*d*d),a+d*8,.5,1-d/.7,i)}}}
  /* la corde trop courte claque : un peu de paille au bout */
  if(J.S)for(const s of J.S){const d=u-s.h;if(s.k!=='f'||d<0||d>.45)continue;for(let i=0;i<9;i++){const a=Math.PI+(i-4)*.32,v=70+90*((i*.618)%1);brin(c,HX+160+Math.cos(a)*v*d,GY-10+Math.sin(a)*v*d+260*d*d,a+d*9,.42,1-d/.45,i)}}
  const m=u-J.touche;if(m>=0&&m<.42){const p=J.g==='dodge'?[HX+4,SOL-124]:J.g==='jump'?[HX+16,SOL-24]:[HX+26,SOL-78];if(m<.2){const e=eo(m/.07)*(1-ez((m-.08)/.12));FX.etoile(c,p[0],p[1],50*e,8,.3,'#d8a860',.4);FX.etoile(c,p[0],p[1],29*e,8,.65,'#fff0c4',.45)}for(let i=0;i<14;i++){const a=i*2.399,v=120+210*((i*.7548)%1);brin(c,p[0]+Math.cos(a)*v*m,p[1]+Math.sin(a)*v*m*.85+330*m*m,a+m*9,.45+.25*((i*.37)%1),1-ez((m-.2)/.22),i)}LB.contre.poudre(c,HX+8,SOL+4,m,0,.9,5)}}
/* esquive : un bond en arrière, court et bas, il se reçoit en glissant ; le sac remonté, il revient en marchant. Trop tôt : un petit bond le ramène.
   x : place, y : hauteur (l'ombre suit x et pâlit avec y) ; t depuis le départ du bond, s : sens */
const PASC={d:.21,x:-92,h:13,glisse:9,reste:.42,revient:.24};
function pasCote(u){const a=u-J.pressT,P=PASC;if(!(J.pressT>0)||a<0)return{x:0,y:0,r:0};const saute=(t,d)=>P.h*Math.sin(Math.PI*cl(t/d)),av=v=>1-Math.pow(1-cl(v),2.200),gl=-P.glisse*ez((a-P.d*.8)/.2);
  if(J.res==='ok'||J.res==null||u<J.pressT+P.reste){const r=J.res==='ok'?cl((u-J.T.hit-1.250)/.68):0;return{x:(P.x*av(a/P.d)+gl)*(1-r),y:saute(a,P.d),r,t:a,s:-1,d:P.d}}
  const b=a-P.reste;return{x:(P.x+gl)*(1-av(b/P.revient)),y:saute(b,P.revient)*.8,r:0,t:b,s:1,d:P.revient}}
function esquiveCorps(q){const v=q.t/q.d,s=q.s,air=Math.sin(Math.PI*cl(v)),part=1-ez(v/.3),am=v>1?amorti(q.t-q.d):0;return A=>{const m=(n,x)=>{A[n]=(A[n]||0)+x};A.deux=0;
  /* recul : le buste reste vers l'avant, la botte arrière va chercher le sol, l'autre traîne ; retour : l'inverse */
  m('iy',-.06*part+.02*air-.13*am);m('q',(s<0?.1:.13)*air+(s<0?.12:.05)*am);m('tete',.05*air+.07*am);m('pr',(s<0?-13:-9)*air-9*am);m('pv',(s<0?9:11)*air+6*am);m('lr',s<0?3*air:9*air);m('lv',s<0?9*air:3*air);m('an',s<0?-.1*air:.5*air);m('av',s<0?.35*air:-.25*air);
  m('mx',12*air+10*am);m('my',-16*air-10*am);A.mf=lp(A.mf,.1,Math.max(air,am));A.cape=lp(A.cape,s<0?.05:.35,air);A.vent=1;m('til',(s<0?.06:-.03)*air+.04*am)}}
/* « ouille » (Kevin, 24 déc. 2026) : le coup le pousse en arrière, il se plie, plisse les yeux, secoue la tête, puis revient de deux pas */
const AIE={x:-32,recul:.17,reste:.72,revient:.42};
function aieX(u){const m=u-J.touche;if(!(J.touche>0)||m<0||m>2)return 0;const A=J.aie||[0,AIE.x],x=lp(A[0],A[1],1-Math.pow(1-cl(m/AIE.recul),2.400)),tot=J.pressT>J.touche+.05||J.chg&&J.chg.t>J.touche||J.dome;return x*(1-(tot?ez((u-(J.chg?J.chg.t:J.pressT))/.2):cl((m-AIE.reste)/AIE.revient)))}
const enMal=u=>{const m=u-J.touche;return J.touche>0&&m>=0&&m<AIE.reste+AIE.revient&&!(J.pressT>J.touche+.05)&&!(J.chg&&J.chg.t>J.touche)&&!J.dome};
function ouille(c,m){if(m>=AIE.reste)return V(c,'walk',{vit:-(J.aie?J.aie[1]:AIE.x)/AIE.revient});const choc=ez(m/.05)*(1-ez((m-.08)/.16)),plie=ez((m-.1)/.12)*(1-ez((m-.5)/.22)),non=ez((m-.24)/.08)*(1-ez((m-.6)/.12)),bo=Math.sin(Math.PI*cl(m/.2));LB.OUILLE=ez(m/.04)*(1-ez((m-.56)/.14));
  const o=V(c,'idle',{dy:-6*bo,apres:A=>{const g=(n,x)=>{A[n]=(A[n]||0)+x};A.deux=0;g('iy',-.02*choc-.12*plie);g('q',-.2*choc+.13*plie);g('tete',-.22*choc+.14*plie+.13*non*Math.sin((m-.24)*30));g('pr',-10*choc-9*plie);g('pv',5*choc+3*plie);g('lv',12*choc);g('av',-.4*choc);g('lr',2*bo);
    g('mx',14*choc-8*plie);g('my',-24*choc-6*plie);A.mf=lp(A.mf,choc>.3?0:.8,Math.max(choc,plie));g('til',-.05*choc+.07*plie);g('lampe',.35*Math.sin(m*16)*Math.exp(-3*m));A.capeUp=lp(A.capeUp||0,.08,choc);A.vent=1.050}});LB.OUILLE=0;return o}
function heros(c){const u=J.u,p=J.pl,E=J.ev,md=u-J.touche;
  if(enMal(u))return ouille(c,md);
  if(J.g==='release'&&E.rel!=null&&u-E.rel<.8){const r=u-E.rel;return V(c,'counter',{k:ez(r/.1)*(1-ez((r-.4)/.4))})}
  if(J.dome){return V(c,'hold',{apres:encaisse(u)})}
  if(E.tir!=null&&u-E.tir<1.250){const r=u-E.tir;return V(c,'cast',{k:1,anim:LB.contre.corpsTir(r,.24,.5)})}
  const deny=p.deny>0?LB.watcherLanternCol({deny:1}):p.s==='recover'?LB.WATCHER_T.lantern.recover:undefined;
  if(J.g==='jump'){const G=J.T.gros;if(J.bond&&u-J.bond.t<J.bond.D+.42)return bondit(c,u-J.bond.t,J.bond.D,G.saut[1],1,deny);if(J.chg)return V(c,'idle',{lanternCol:deny,apres:ramasse(u-J.chg.t)});
    const a=u-J.pressT;if(J.pressT>0&&a>=0&&a<J.T.saut[0]+.42)return bondit(c,a,J.T.saut[0],J.T.saut[1],0,deny);
    if(J.lache&&u-J.lache.t<.3){const v=ez((u-J.lache.t)/.3);return V(c,'idle',{lanternCol:deny,apres:A=>{const B=Object.assign({},A);ramasse(J.lache.t-J.lache.c)(B);for(const n of['iy','ix','q','tete','deux','pr','pv','an'])A[n]=lp(B[n]||0,A[n]||0,v)}})}
    /* le ballon rentre en roulant : appuyé sur son bâton, il lève juste le pied et le regarde passer */const t=u-J.T.hit-J.T.ret[0];if(J.res==='ok'&&t>0){const x=(J.pB||REPOS)[0]-HX,k=ez((x+84)/36)*(1-ez((x-14)/34)),v=ez(t/.25)*(1-ez((x-60)/90));return V(c,'idle',{lanternCol:deny,anim:{lr:25*k+1.500*k*Math.sin(u*17),pr:-17*k,an:.75*k,q:.03*v+.05*k,iy:1+.03*k,tete:.15*v+.06*k,deux:0,mx:22*k,my:-24*k+2*k*Math.sin(u*17+1),mf:lp(.45,.05,k)}})}return V(c,'idle',{lanternCol:deny})}
  if(J.g==='pierce'){const m=mainC(u),w=m.r<.8;LB.DANSMAIN=m.en?(c,H,d)=>caillou(c,H[0]+d[0]*5+1,H[1]+d[1]*5-2-m.s,RC/.9,m.s*.09+(m.r<.16?m.r*9:.4)):null;
    const o=V(c,'idle',{lanternCol:deny,anim:Object.assign({deux:0,mx:m.x-25,my:m.y-2,mf:m.f},w?{q:m.q,tete:m.t,cape:.35*ez(m.r/.1)*(1-ez((m.r-.3)/.4))}:{})});LB.DANSMAIN=null;return o}
  if(J.g==='hammer'){const a=ez((u-J.T.hit+.35)/.2)*(1-ez((u-fini4())/.25));if(a>0){const q=bat(u);return V(c,'block',{k:a*(.72+.28*q),dx:recul(u),apres:pousse(u,a)})}/* il souffle, plié sur son bâton */const z=E.renvoi!=null?u-E.renvoi-.55:-1,w=ez(z/.3)*(1-ez((z-1)/.45));return w>0?V(c,'idle',{anim:{q:.13*w,iy:1-.035*w+.012*w*Math.sin(z*11),tete:.13*w+.03*w*Math.sin(z*11),deux:w}}):V(c,'idle')}
  if(J.g==='dodge'){const a=u-J.pressT;if(J.pressT>0&&a>=0){const q=pasCote(u);if(q.r>0&&q.r<1)return V(c,'walk',{dx:q.x,vit:149});if(!q.r&&q.t<q.d+.42)return V(c,'idle',{dx:q.x,dy:-q.y,lanternCol:deny,apres:esquiveCorps(q)});if(q.x<-.5)return V(c,'idle',{dx:q.x,lanternCol:deny})}return V(c,'idle',{lanternCol:deny})}
  if(J.pressT>0){const t=u-J.pressT,D=LB.hero.dur('block').act;const stop=garde();if(t>=0&&t<stop)return V(c,'block',{k:cl(t/.07)})}
  return V(c,'idle',{lanternCol:deny})}
/* marteler : battement de chaque appui, recul de ses pieds, fin de l'effort */
const bat=u=>{let q=0;for(const b of J.coups)if(u>=b)q=Math.max(q,ez((u-b)/.035)*(1-ez((u-b-.05)/.14)));return q},fini4=()=>J.ev.casse!=null?J.ev.casse:J.ev.renvoi!=null?J.ev.renvoi+.35:1e9,
 recul=u=>{const a=ez((u-J.T.hit)/.12)*(1-ez((u-fini4())/.5));return a*(-36*Math.max(0,J.f-.2)+8*bat(u)+(J.res?0:.8*Math.sin(u*43)))};
/* ses jambes (Kevin, 24 déc. 2026 : « ses jambes restent fixes ») : bottes plantées, qui traînent quand le souffle le repousse ; à chaque appui, l'une après l'autre, elles regagnent du terrain.
   J.bot : place de chaque botte au sol (n = arrière, f = avant), pas en cours, poussière */
const BOT={n:-12,f:9,pas:.17,jeu:[-4,8],leve:8,perd:13};
function bottes(){const u=J.u;if(J.g!=='hammer'||u<J.T.hit-.35||u>fini4()+.3)return;const X=recul(u),B=J.bot||(J.bot={n:X+BOT.n,f:X+BOT.f,st:null,k:0,tr:0,po:[],c:0});
  const part=(w,av)=>{B.st={w,t0:u,de:B[w],av};B.c++};
  if(J.coups.length>B.k){B.k=J.coups.length;part(B.k%2?'n':'f',6)}
  for(const w of['n','f']){const but=X+BOT[w];if(B.st&&B.st.w===w){const v=(u-B.st.t0)/BOT.pas;B[w]=lp(B.st.de,but+B.st.av,ez(v));if(v>=1){B.po.push([u,w==='n'?-20:14,B[w],.42]);B.st=null}}
    else{const d=B[w]-but,q=Math.max(BOT.jeu[0],Math.min(BOT.jeu[1],d));if(q<d){B.tr+=d-q;if(B.tr%4<d-q)B.po.push([u,w==='n'?-20:14,B[w],.24])}B[w]=but+q}}
  /* trop repoussé : un pas de rattrapage en arrière */
  if(!B.st&&B.tr>BOT.perd){B.tr=0;part(B.c%2?'n':'f',-3)}}
/* le corps qui pousse : bassin bas, dos droit dans l'effort, talon arrière qui décolle ; q = poids de la pose */
const pousse=(u,k)=>A=>{const B=J.bot,q=bat(u),P=cl((J.f-.25)/.65),X=recul(u),t=Math.sin(u*41)*P,L=w=>B&&B.st&&B.st.w===w?BOT.leve*Math.sin(Math.PI*cl((u-B.st.t0)/BOT.pas)):0,m=(n,v)=>{A[n]=lp(A[n]||0,v,k)};
  m('iy',.885-.035*P+.05*q+.006*t);m('ix',1.02);m('q',.075+.05*P+.1*q+.006*Math.sin(u*37)*P);m('tete',.06+.07*P-.1*q+.012*t);m('deux',1);if(B){m('pr',(B.n-X)/.9);m('pv',(B.f-X)/.9);m('lr',L('n'));m('lv',L('f'));m('an',L('n')>.5?.3:.16+.3*q);m('av',L('f')>.5?-.3:-.1*P*(1-q))}
  m('cape',.38+.18*P);m('capeUp',.04);m('vent',1.15)};
/* sous le dôme : il encaisse, genoux souples, une botte puis l'autre se recale */
const encaisse=u=>A=>{const g=J.g,t=u-J.pressT,h=J.T.hit,d=J.T.dur?J.T.dur[J.dk]:0,k=ez(t/.16),P=ez((u-h+.1)/.2)*(1-ez((u-h-d+.05)/.25)),c=Math.max(0,u-h)/.46,i=Math.floor(c),v=(c-i)/.42,l=P>.05&&v<1?Math.sin(Math.PI*v):0,n=i%2===0,vague=Math.sin(u*(g==='autour'?9:6.5)),m=(x,y)=>{A[x]=lp(A[x]||0,y,k)};
  m('iy',.915-.04*P+.022*vague*P+.004*Math.sin(u*39)*P);m('q',.02+(g==='autour'?.045:.06)*P*(g==='autour'?vague:.6+.4*vague));A.tete=(A.tete||0)+(.05*P+.02*vague*P)*k;
  m('pr',-10*P+(n?5*l:0));m('pv',8*P+(n?0:-4*l));m('lr',n?9*l:0);m('lv',n?0:9*l);m('an',n?.25*l:.1*P);m('av',n?0:-.2*l)};
/* poussière de l'esquive : au départ, puis à la réception, là où il glisse */
function poussePas(c){if(J.g!=='dodge'||!(J.pressT>0))return;const a=J.u-J.pressT;LB.contre.poudre(c,HX,SOL+4,a-.02,1,.5,4);LB.contre.poudre(c,HX+PASC.x-6,SOL+4,a-PASC.d*.9,0,.7,6);if(J.res!=='ok')LB.contre.poudre(c,HX,SOL+4,a-PASC.reste-PASC.revient,0,.5,3)}
/* la garde se replie peu après un arrêt */
const garde=()=>{const D=LB.hero.dur('block').act,hs=J.g==='parfait'?J.T.hits:J.S?J.S.filter(s=>s.k!=='f').map(s=>s.h):[J.T.hit],h=hs.find(h=>h>=J.pressT-.01&&h<=J.pressT+D+.06);return h!=null&&J.u>=h?Math.min(D,h-J.pressT+.2):D};
function peint(c){horloge(()=>{LB.NOV=1;LB.POUDRE=['#8a5a6a','#c79287'];const u=J.u,M=J.M,g=J.g,Bd=boulePos(u),A=bras(),md=u-J.touche;COUR_D.dessine(c,.42+.05*Math.sin((u+J.b)*2.300)+(J.dome||E_tir()?.28:0),u+J.b,u+J.b-chocJ(J,u));ombreLongue(c,MX,34,92);const px=(g==='dodge'?pasCote(u).x:0)+aieX(u);ombreLongue(c,HX+px,17,80);
  ombreSac(c);const dx=px;LB.watcherShadow(c,HX+dx+(g==='hammer'?recul(u):0),SOL,.42*(g==='dodge'?1-.03*pasCote(u).y:g==='jump'?1-.55*Math.max(J.pressT>0?Math.sin(Math.PI*cl((u-J.pressT)/J.T.saut[0])):0,J.bond?1.250*Math.sin(Math.PI*cl((u-J.bond.t)/J.bond.D)):0):1));
  /* passes de derrière */
  if(g==='hammer')remous(c,true,J.T.tell,Math.min(u,fini4()));if(g==='dessus'){remous(c,true,J.T.tell,J.T.hit+J.T.dur[J.dk]);bourrasque(c,true)}if(g==='release')ronde(c,true);
  const r=13*(Bd.orb?1+.3*Bd.z:1+.1*(Bd.z||0)),rot=Bd.p[0]*.075,clair=Bd.orb?.5+.16*Bd.z:.5;
  const enr=dos=>{const n=Math.ceil(Bd.th/.16);if(n<1)return;let S=[];for(let i=0;i<=n;i++){const a=Bd.th*i/n,q=cl((a-Bd.th+1.300)/1.300),R0=lp(lp(R-13,20,Bd.ser),lp(R+18,30,Bd.ser),ez(q)),o=orb(a,R0,R0*.2,CO[1]-9*a/TAU*(1-Bd.ser));if((o[2]<0)===dos)S.push([o[0],o[1]]);else{if(S.length>1)corde(c,S,dos?1.700:2.500);S=[]}}if(S.length>1)corde(c,S,dos?1.700:2.500)};
  if(Bd.orb){enr(true);if(Bd.z<0){c.save();boule(c,Bd.p[0],Bd.p[1],r,rot,clair);c.restore()}}
  if(!Bd.orb){const w=Math.max(0,1-(SOL-Bd.p[1])/240);c.fillStyle='rgba(16,7,28,'+.42*w+')';c.beginPath();c.ellipse(Bd.p[0],SOL+2+(Bd.z<0?-6:0),15*w+4,4*w+1,0,0,TAU);c.fill()}
  const tir=()=>{const Q=Bd.p;if(Bd.orb)cordeA(c,A,orb(0,lp(R-13,22,Bd.ser),24),14);else{const L=Math.hypot(Q[0]-A[0],Q[1]-A[1]);if(g==='jump'&&u>J.T.hit-J.T.vol&&(Q[1]>REPOS[1]-12)){cordeA(c,A,Q,lp(24,150,cl((A[0]-Q[0])/260)));return}const mou=L<75?L*.05:Bd.v?6:Q[1]>=REPOS[1]-1?46:12;cordeA(c,A,Q,Math.min(mou,Math.max(4,260-L)),L<75?J.M.sp*.7*A[2]:0)}};
  const balle=()=>{const q=Bd.sq||0;if(!q)return boule(c,Bd.p[0],Bd.p[1],r,rot,clair);c.save();c.translate(Bd.p[0]-r*.9,Bd.p[1]);c.scale(1-.3*q,1+.2*q);boule(c,r*.9,0,r,rot,clair);c.restore()};
  const nue=()=>{if(Bd.v&&!Bd.orb&&J.pB){const d=[Bd.p[0]-J.pB[0],Bd.p[1]-J.pB[1]],l=Math.hypot(...d);if(l>5)for(let i=3;i>0;i--){c.save();c.globalAlpha*=.1*(4-i);boule(c,Bd.p[0]-d[0]*i*.42,Bd.p[1]-d[1]*i*.42,r*(1-.05*i),rot,clair);c.restore()}}if(!Bd.orb||Bd.z>=0)balle()};
  const der=!Bd.orb&&A[2]<0&&(Bd.z||0)<0;if(der){tir();nue()}
  sacCorde(c);MANN.dessine(c,MX,SOL,Object.assign({},M,{tr:Bd.p[0]*.05}),u);if(g==='dessus')remous(c,false,J.T.tell,J.T.hit+J.T.dur[J.dk]);if(g==='hammer')remous(c,false,J.T.tell,Math.min(u,fini4()));
  if(!der&&!Bd.orb){tir();if(Bd.p[0]>HX+60||g==='jump'&&Bd.z<0)nue()}if(Bd.orb)tir();if(g==='jump')rase(c);
  sac(c);if(g==='hammer')poussee(c,1);if(J.bot)for(const [t,x,w,f] of J.bot.po)if(u-t<.8)LB.contre.poudre(c,HX+w+x*.9,SOL+4,u-t,f<.3?1:0,f,Math.round(t*60)%9);if(g==='jump')elan(c,true);poussePas(c);const L=heros(c);
  const da=J.dome?LB.domeAlpha(u-J.pressT):J.relT>0&&J.ev.casse==null&&u-J.relT<.2?1-ez((u-J.relT)/.18):0;if(da>0)LB.drawDome(c,HX,SOL,{r:R,a:da,t:u,warn:J.dome&&J.warn});
  if(J.ev.casse!=null){const q=(u-J.ev.casse)/LB.DOME_CRUSH;if(q<1)LB.domeCrush(c,HX+(g==='hammer'?46:0),SOL,g==='hammer'?84:R,q,{ca:-.7,bleu:J.bleu})}
  if(!tenu(g)&&!esq(g)&&!libre(g)&&J.pressT>0){const t=u-J.pressT;if(t>=0&&t<garde())LB.drawBlock(c,HX,SOL,t,LB.hero.dur('block').act)}
  if(g==='hammer'&&J.ev.casse==null&&u>J.T.hit-.25){const f=J.ev.renvoi!=null?J.ev.renvoi+.12:1e9;if(u<f+.25){const dx=recul(u);LB.drawBlock(c,HX+dx-6,SOL,u<f?u-J.T.hit+.25:9+u-f,u<f?1e3:9)}}
  if(Bd.orb){enr(false);if(Bd.z>=0)nue()}else if(!der&&Bd.p[0]<=HX+60&&!(g==='jump'&&Bd.z<0))nue();if(g==='jump'){atterrit(c);elan(c,false);rond(c)}if(g==='pierce')cailloux(c);if(g==='hammer')poussee(c);
  if(g==='dessus')bourrasque(c,false);if(g==='release'){ronde(c,false);vortex(c)}
  if(J.ev.tir!=null){petitSort(c,u-J.ev.tir)}
  if(J.ev.contre!=null){if(g==='hammer')pouf(c,u-J.ev.contre);else LB.impact.draw(c,u-J.ev.contre,[MX-14,SOL-148],.5,3)}choc(c);LB.parfait.draw(c);if(Bd.sq)balle();COUR_D.devant(c,u+J.b);J.pB=Bd.p.slice();LB.NOV=0})}
const E_tir=()=>J.ev.tir!=null&&J.u-J.ev.tir<.7,sacCorde=()=>{};
/* fenêtres du geste, pour la barre des temps */
function fenetres(g,dk){LB.diff.use(LB.diff.apply(dk));const T=TG[g],D=LB.hero.dur(esq(g)?'dodge':'block'),h=T.hit,d=T.dur&&T.dur[dk],f=LB.HERO_T.release.fatigue[dk];if(g==='pierce')return[[h,h+d]];if(g==='hammer')return[[h,h+T.base+1.100]];if(g==='parfait')return T.hits.map(x=>[x-D.perf,x]);if(g==='feinte')return[[T.hits[1]-D.act,T.hits[1]]];if(!tenu(g))return[[h-D.act,h]];
  return{tenir:[Math.max(T.tell,h+d-f),h+(g==='dessus'?REGLE.touche:REGLE.grace)],lacher:g==='release'?h+d:h+d-REGLE.fin,fatigue:f,d}}
const muet=f=>(...a)=>{const F=LB.feats,T=LB.tuto;LB.feats=LB.tuto=null;try{return f(...a)}finally{LB.feats=F;LB.tuto=T}};
return{choc:chocJ,TG,REGLE,fenetres,neuf,pas:muet(pas),peint,appui:muet(appui),lache,get J(){return J},tenu,horloge}})();
