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
  retour:retour3,fente:(p,P,t,n)=>fente3(p,P,t,n==='f'?'g':n==='fa'?'v':'s'),
  cible:(p,h)=>{if(p.ouv.par==='vieux')return AV.geo(p.fa(h)).poitrine;const G=GT.geo(p.f(h),0,barreDe(p,h));return p.ca?G.coeur:ouG(G,p.ouv)},
  note(p){if(p.ouv.gros)S.lot3[p.id]=p},vaincu:()=>deux3()?gagne():passe3(),
  rendre:(c,p,t,amb)=>rendre3(c,p,t,amb)});
/* d'une partie à l'autre : le film part du coup qui vient de toucher. En Épreuve, seulement le temps de la chute */
function passe3(){const T=S.jeu.T;S.mode='ko';S.t0=gt;S.film=S.d.trial?null:S.sortie||film3(T.p);if(S.film)S.film.i=0;S.apres=partie2;LB.scene.joue('p3mid',partie2,S.d.trial)}
function partie2(){LB.scene.fin();const f=S.film,q=f&&f.cam(f.len),av=S.jeu;Object.assign(S,{apres:null,film:null,sortie:null,sortieDe:null,part:2,mode:'play',finalDone:false,suite:gt+TPS.debut},LB.rageState.fresh());S.bossMax=S.bossHp=S.d.bd.hp3;S.lot3=Object.assign({naissance:f?f.E.p:pNais()},S.lot3);PHASES[3].debut();if(q)S.cam0=[gt,q];vies()}
const film3=U=>{const E=sPassage(U&&U.id==='ultime1'?U:null);return{E,len:E.len,dec:PSC,nom:20.3+PSD,sons:SON_PS,mus:19.3+PSD,cam:t=>cadre(CAM_PS,t),noir:()=>0,bandes:t=>S01(t,PSC,.35)*(1-S01(t,E.len-.4,.35)),dessine(c,t){rendreFilm(c,E,t,gt)}}},
  fin3=U=>{const E=sFin3(U&&U.id==='ultime2'?U:null);return{E,len:E.len,dec:F3C,sons:SON_F3,cam:t=>cadre(CAM_F3,t),noir:t=>ez(S01(t,E.len-1.5,1.4)),bandes:t=>S01(t,F3C,.35),dessine(c,t){rendreFilm(c,E,t,gt)}}};
const debut3=combat3.debut;
PHASES[3]=Object.assign(combat3,{uses:['jeu','p3'],
  debut(){S.part=S.part||1;S.lot3=S.lot3||{};if(deux3())for(const id in PLAN3)if(!S.lot3[id]&&(id!=='rage2a'||S.dk==='hard'))S.lot3[id]=PLAN3[id]();CAG=garde3();debut3.call(this)},
  entree(){const E=sEntree3();return{E,len:E.len,nom:10,sons:SON_E3,cam:t=>cadre(CAM_E3,t),noir:t=>ez(1-S01(t,.1,.8)),bandes:t=>1-S01(t,E.len-.4,.35),dessine(c,t){rendreFilm(c,E,t,t+3)}}},
  sortie:U=>S.part===1?film3(U):fin3(U)});
/* ---- les sons des plans ---- mêmes règles qu'en phase I (26-p1-combat.js) : [instant de dessin, son de SFX, volume, hauteur] */
{const barre=(t,v)=>[t-.24,'fend',v||1.1,.72],baton=(t,r)=>[t-.2,'fend',1,r||1.06],dalle=h=>[[h-AVD-.02,'poing'],[h-AVD+.02,'roche',.7],[h-.08,'vague',.9]],ras=t=>[[t-.24,'fend',1,.7],[t,'roche',.6]],plante=t=>[[t-.02,'plante',.8],[t+.06,'fissure',.8]],
  jets=p=>[[p.beats[0].c-.12,'vague',.8,1.15],[p.beats[0].t+.8,'renvoi'],[p.beats[0].t+RV.H,'impact',.8]],fers=p=>[[1.55,'chaine',.7],[p.beats[0].t-.4,'lancechaine'],[p.beats[0].t+.5,'chaine',.6]],B=p=>p.beats.map(b=>b.c||b.t);
Object.assign(SONS5,{
  barrebaton:p=>[barre(B(p)[0]),baton(B(p)[1])],chainebarre:p=>[...fers(p),...dalle(B(p)[1])],cendre:p=>[[1.05,'poing',.8],[1.75,'poing',.9],[2.0,'souffle',.8],...jets(p),barre(B(p)[1]),...plante(B(p)[2]-.55)],
  rage1a:p=>{const b=B(p);return[[1.35,'gronde'],barre(b[0]),...plante(b[1]-.52),barre(b[2],1),...dalle(b[3]),baton(b[4],.95)]},
  rage2a:p=>{const b=B(p);return[[.9,'gronde',.8],baton(b[0],.9),...ras(b[1]-.47),[b[2]-.7,'vague'],[b[2]-.4,'fend',.9,.6],baton(b[3],.9),barre(b[4])]},
  ultime1:p=>{const b=B(p);return[[1.5,'gronde'],baton(b[0]),barre(b[1]),...ras(b[2]-.47),...dalle(b[3]),[b[3]-AVD,'plante'],barre(b[4],1.2),baton(b[4],.9)]},
  coupecho:p=>[barre(B(p)[0]),baton(B(p)[1],1.2)],doublefauche:p=>[...ras(B(p)[0]-.48),baton(B(p)[1]-.5,1.2)],
  chute:p=>[[1.75,'roche'],[1.8,'gronde',.8],[B(p)[0]-.3,'vague'],...plante(B(p)[1]-.53)],aspire:p=>[[1.0,'avale'],[1.1,'souffle',1,.8],...jets(p),barre(B(p)[1]),baton(B(p)[2],1.2)],
  chaine2:p=>[...fers(p),...dalle(B(p)[1])],cendre2:p=>[[1.05,'poing',.8],[1.75,'poing',.9],[2.0,'souffle',.8],...jets(p),barre(B(p)[1]),...plante(B(p)[2]-.55)],
  relais2:p=>{const b=B(p);return[baton(b[0],1.2),...ras(b[1]-.48),barre(b[2]),...plante(b[3]-.52)]},
  rage1b:p=>{const b=B(p);return[[1.4,'gronde'],barre(b[0]),baton(b[1],1.2),...ras(b[2]-.48),baton(b[3]-.5,1.2),...dalle(b[4])]},
  rage2b:p=>{const b=B(p);return[[1.0,'avale'],[1.6,'embrase',.6],baton(b[0],1.2),...ras(b[1]-.48),[b[2]-.7,'vague'],barre(b[3]),baton(b[4],1.1)]},
  ultime2:p=>{const b=B(p);return[[2.0,'roche'],[2.05,'gronde'],barre(b[0]),barre(b[1]),...ras(b[2]-.48),...dalle(b[3]),[b[4]-.35,'ting',.5,.8],barre(b[5],1.3)]}});
Object.assign(CONTRE5,{armure:o=>[[o.ts+.36,'plante'],[o.ts+.4,'embrase'],[o.hit-.31,'verre'],[o.hit+.04,'roche']],dalles:o=>[[o.ts+.25,'plante'],[o.ts+.3,'roche'],[o.hit+.04,'poing'],[o.hit+.06,'fissure']],
  croix:o=>[[o.ts+.4,'arrache',.7],[o.hit+.24,'poing'],[o.hit+.28,'roche']],lame:o=>[[o.ts+.36,'fend',1.1,1.3],[o.hit+.05,'verre']],
  colonne:o=>[[o.ts+.4,'arrache',.8],[o.ts+.7,'roche',.7],[o.hit+.52,'plante']],silence:o=>[[o.ts+.25,'avale',1,.7],[o.hit+.17,'verre'],[o.hit+.5,'gronde']]})}
