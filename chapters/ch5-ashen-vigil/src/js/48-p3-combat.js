/* ---------- phase III, dans la chambre : deux parties, sur le combat commun (20-combat.js) ----------
   S.part 1 : L'Argenté et le Désenchaîné, côte à côte (pistes f et fa). S.part 2 : Cendre-Argent (pistes f et fs, la silhouette). Chaque partie a ses PV (hp3), ses rages et son ultime.
   Le dernier coup de la partie 1 ouvre le passage (88-passage-p3.js) sans coupure ; « Réessayer » en partie 2 reprend en partie 2.
   Dessins : 42 à 47. Scènes : 87 à 89. */
const deux3=()=>S.part===2,fait3=id=>!!S.etat5[id],
  /* où en est Cendre-Argent : 0 entier, 1 plastron ouvert, 2 heaume fendu et plus d'ami */usure3=()=>!deux3()?0:fait3('rage2b')?2:fait3('rage1b')?1:0,
  garde3=()=>[null,CA4,E5(CA5,{x:700})][usure3()],avec3=f=>()=>{CAG=garde3();return f()},
  SORTS3={1:{barrebaton:{f:pA1},chainebarre:{f:pA2,tenir:1},cendre:{f:pA3,tenir:1}},
    2:{coupecho:{f:avec3(pB1)},doublefauche:{f:avec3(pB2)},chute:{f:avec3(pB3),tenir:1},aspire:{f:avec3(pB4),tenir:1},chaine2:{f:avec3(pB5),tenir:1},cendre2:{f:avec3(pB6),tenir:1}}},
  NOMS3={1:['rage1a','rage2a'],2:['rage1b','rage2b']},RAGES3={1:[()=>pR1(),()=>pR2()],2:[()=>pBR1(),()=>pBR2()]},
  /* un ultime manqué reprend à cet instant de son plan, l'arme déjà levée */REPRISE3={1:1.9,2:3.2};
/* les contres d'avant, dont les morceaux sont encore par terre : ceux qui ont été joués, sinon le plan refait (reprise en partie 2, scènes) */
const PLAN3={rage1a:pR1,rage2a:pR2,ultime1:pU1,naissance:pNais},plan3=(id,f)=>S.lot3&&S.lot3[id]||f();
const pose3=p=>{const u=usure3();if(!p.blg){const n=deux3()?3+u:fait3('rage1a')?3:2;p.blg=()=>n}if(deux3()&&(p.sorts||p.seul3))p.efS=u;p.lot=S.lot3;pret3(p)};
/* chacun revient en garde : même chemin que « Ouverture manquée » sur la planche, dans le temps que dure la pause du boss */
function retour3(p,{P,t,ferme,ult,reste}){const nu=o=>{const q=Object.assign({},o);delete q.pieds;return q},r={seul3:1,ca:p.ca,base:p.base},tr=REPRISE3[S.part],long=(a,b)=>Math.max(TPS.retour*.6,Math.abs(a.x-b)/150);let dure=reste;
  p.plantes=[];if(p.K)p.K.plante=null;
  if(ult){const f=nu(p.f0(tr)),a=p.fa0&&nu(p.fa0(tr));dure=Math.max(reste,long(P.f,f.x));r.K=[[0,nu(P.f)],[.12,{}],[dure,f]];if(a)r.A=[[0,nu(P.fa)],[.12,{}],[dure,a]];if(P.fs)r.S=[[0,P.fs],[.3,{a:0}]]}
  else if(!deux3()){const dos=ferme&&p.ouv.par!=='vieux',D=dos?1.8:ferme?1.45:Math.max(long(P.f,GX3),long(P.fa,AX3));dure=Math.max(reste,D/CAD.vite);const z=Math.min(1,dure/D);
    if(dos){r.K=[[0,nu(P.f)],...retPro(.1,GX3,XC).map(([a,...k])=>[a*z,...k])];p.plantes=p.plante0?[[p.plante0[0],t+1.07*z]]:[]}else r.K=[[0,nu(P.f)],[.12,{}],[D*z,RG({x:GX3})]];
    r.A=ferme&&!dos?[[0,nu(P.fa)],[.1,{}],[.6*z,g3(570,{la:3.6,lr:62})],[1.45*z,g3(AX3)]]:[[0,nu(P.fa)],[.12,{}],[D*z,g3(AX3)]]}
  else{const g=caG(),R=rcG(),D=ferme?1.65:long(P.f,g.x);dure=Math.max(reste,D/CAD.vite);const z=Math.min(1,dure/D);
    r.K=ferme?[[0,nu(P.f)],[.5*z,E5(R,{x:g.x,rot:-.16,dy:18,fx:-40,fy:-206,ff:.6,fe:.3,fd:1,f1:104,f2:100})],[1.0*z,E5(R,{x:g.x,rot:-.1,dy:12,fx:-46,fy:-204,fd:1,ff:.7,f1:104,f2:100})],[D*z,E5(R,{x:g.x})]]:[[0,nu(P.f)],[.12,{}],[D*z,E5(R,{x:g.x})]];
    const Z=P.fs;r.S=!Z?null:Z.av>=.5&&Z.a>.05?[[0,Z],...rentre(.1)]:[[0,Z],[.02,{...SR,a:Z.av<.5?Z.a:0}],[dure*.8,SR]]}
  r.dure=dure;r.len=dure+.6;return r}
const combat3=combat5({ph:'p3',get corps(){return deux3()?['f','fs']:['f','fa']},
  get SORTS(){return SORTS3[S.part||1]},get rages(){return RAGES3[S.part]},get noms(){return NOMS3[S.part||1]},ultime:()=>deux3()?pBU():pU1(),get reprise(){return[REPRISE3[S.part]]},
  /* Difficile, partie 2 : l'écho passe devant et cache la lanterne, tant qu'elle est là */get relais(){return deux3()&&!fait3('rage2b')?()=>pBRel():null},
  attente:()=>deux3()?{K:[[0,garde3()||CA3],[2,{}]],S:[[0,SR]],ca:1,base:caG(),seul3:1}:{K:[[0,RG({x:GX3})],[2,{}]],A:[[0,g3(AX3)],[2,{}]]},
  depart:()=>deux3()?Object.assign({rage1a:true,ultime1:true,naissance:true},NIV==='difficile'?{rage2a:true}:{}):{},
  pose(p){if(p.K&&p.K.plante&&!p.plante0)p.plante0=p.K.plante;if(p.plantes&&p.sorts)p.plante0=p.plantes[0];pose3(p)},
  revient:retour3,fente:(p,P,t,n)=>fente3(p,P,t,n==='f'?'g':n==='fa'?'v':'s'),
  cible:(p,h)=>{if(p.ouv.par==='vieux')return AV.geo(p.fa(h)).poitrine;const G=GT.geo(p.f(h),0,barreDe(p,h));return p.ca?G.coeur:ouG(G,p.ouv)},
  note(p){if(p.ouv.gros)S.lot3[p.id]=p},vaincu(){if(!deux3())return passe3();if(LB.feats.hits()===S.recu2)LB.feats.award('5-vie');gagne()},
  rendre:(c,p,t,amb)=>rendre3(c,p,t,amb)});
/* d'une partie à l'autre : le film part du coup qui vient de toucher. En Épreuve, seulement le temps de la chute */
function passe3(){const T=S.jeu.T;if(!LB.feats.hits())LB.feats.award('5-deux');S.mode='ko';S.t0=gt;S.film=S.d.trial?null:S.sortie||film3(T.p);if(S.film)$('live').textContent=TXT[3].union();S.apres=partie2;LB.scene.joue('p3mid',partie2,S.d.trial)}
function partie2(){LB.scene.fin();const f=S.film,q=f&&f.cam(f.len),av=S.jeu;Object.assign(S,{apres:null,film:null,sortie:null,sortieDe:null,part:2,mode:'play',finalDone:false,suite:gt+TPS.debut},LB.rageState.fresh());S.bossMax=S.bossHp=S.d.bd.hp3;S.lot3=Object.assign({naissance:f?f.E.p:pNais()},S.lot3);PHASES[3].debut();/* le géant de fer ne reviendra plus, le mur ouvert est cuit dans le décor */GT.rends(0);S3.Q.jette('FLA');if(q)S.cam0=[gt,q];vies()}
const film3=U=>{const E=sPassage(U&&U.id==='ultime1'?U:null);return{E,len:E.len,dec:PSC,nom:20.3+PSD,sons:SON_PS,mus:19.3+PSD,cam:t=>cadre(CAM_PS,t),noir:()=>0,bandes:t=>S01(t,PSC,.35)*(1-S01(t,E.len-.4,.35)),dessine(c,t){rendreFilm(c,E,t,gt)}}},
  fin3=U=>{const E=sFin3(U&&U.id==='ultime2'?U:null);return{E,len:E.len,dec:F3C,sons:SON_F3,cam:t=>cadre(CAM_F3,t),noir:t=>ez(S01(t,E.len-1.5,1.4)),bandes:t=>S01(t,F3C,.35),dessine(c,t){rendreFilm(c,E,t,gt)}}};
const debut3=combat3.debut;
PHASES[3]=Object.assign(combat3,{uses:['jeu','p3'],
  debut(){S.part=S.part||1;S.recu2=LB.feats.hits();/* coups déjà reçus quand la partie commence */S.lot3=S.lot3||{};if(deux3())for(const id in PLAN3)if(!S.lot3[id]&&(id!=='rage2a'||S.dk==='hard'))S.lot3[id]=PLAN3[id]();CAG=garde3();debut3.call(this)},
  entree(){const E=sEntree3();return{E,len:E.len,nom:10,sons:SON_E3,cam:t=>cadre(CAM_E3,t),noir:t=>ez(1-S01(t,.1,.8)),bandes:t=>1-S01(t,E.len-.4,.35),dessine(c,t){rendreFilm(c,E,t,t+3)}}},
  /* la salle abîmée et le plein jour servent au dernier contre de Cendre-Argent : cuits pendant l'ultime, une pièce par image */
  devance(){const T=S.jeu&&S.jeu.T;if(S.mode==='play'&&deux3()&&T&&T.g==='ultime')devance5([[S3.Q,'CAS LIV CL']])},
  sortie:U=>S.part===1?film3(U):fin3(U)});
