/* ---------- audio : tout passe par LB.audio (shared/js/12-audio.js), un seul contexte pour la série ----------
   tone et noise gardent leur signature et leur enveloppe d'origine (E_TONE, noise ci-dessous) ; le contexte, la suspension en arrière-plan et le déverrouillage sont communs. */
const ensureAudio=LB.audio.ensure;
/* SFX_MASTER : réglage général des bruitages (fichiers, tone et noise du jeu : −30 %) ; ni la musique ni l'ambiance des cinématiques (toneA) n'en dépendent. */
const SFX_MASTER=.7;
const say=t=>{el.live.textContent=t};
/* ---------- bruitages : fichiers sounds/*.mp3 du chapitre (LB.audio.play) ----------
   SFX : v = volume de base, g = écart minimal (s) entre deux départs du même son ; les bruitages fréquents sont discrets, les cris et le glas pleins.
   SFX_T : durées d'écourtage (s). snd() refuse aussi plus de 6 départs en 0,1 s : jamais d'empilement saturé. */
const SFX={
  'bloquer':{v:.5,g:.1},'veilleur-blocage':{v:.4,g:.1},'esquiver':{v:.5,g:.1},'veilleur-esquive':{v:.28,g:.1},
  'toucher':{v:.55,g:.1},'cri-touche':{v:.7,g:.4},'encaisser':{v:.55,g:.12},'veilleur-touche':{v:.4,g:.12},
  'chaine':{v:.45,g:.2},'epee':{v:.68,g:.12},'frappe':{v:.57,g:.12},
  'cri-entree':{v:.95,g:1.2},'cri-rage':{v:.95,g:1.2},'cri-chute':{v:.95,g:.1},
  'impact':{v:.63,g:.09},'coup-sourd':{v:.4,g:.12},'grand-elan':{v:.3,g:.15},'pas-colosse':{v:.45,g:.15},
  /* gestes du Colosse (21 déc., accordés à l'image) : la chaîne qu'il arme (cliquetis, ~0,7 s = T.windup), la chaîne lancée (sifflement, ~0,5 s = T.strike),
     le marteau levé (montée sourde, alias du fichier 'charge'), les ailes, les débris arrachés, le rocher qui tombe, l'embrasement de la rage */
  'chaine-arme':{v:.55,g:.2},'chaine-lance':{v:.73,g:.15},'masse-leve':{v:.4,g:.2},'ailes':{v:.6,g:.2},'roche-arrache':{v:.62,g:.3},'chute-bloc':{v:.5,g:.1},'embrasement':{v:.85,g:1},
  'feu-preparation':{v:.65,g:.3},'feu-jet':{v:.65,g:.2},'feu-annonce':{v:.65,g:.2},'orbe':{v:.8,g:.3},'riposte':{v:.5,g:.3},
  'bombe':{v:.55,g:.15},'foudre':{v:.8,g:1},'cloche-c1':{v:.9,g:.3},'tintement-c1':{v:.8,g:.08},'corne-c1':{v:.6,g:1},'impact-lourd-c1':{v:.7,g:.15},'fracas-c1':{v:.8,g:.1},'grondement-c1':{v:1.2,g:.3},'souffle-c1':{v:.8,g:.3},'pont-brise':{v:.8,g:1},'plongeon':{v:.7,g:1},'cloche-sourde':{v:.22,g:1},'glas':{v:.8,g:1}
};
const SFX_T={bellIntro:2.4,layerDelay:.015};
/* rage de la Forge (P1) : le cri et l'embrasement partent quand il se redresse en rugissant et que les flammes montent (COL_R.cri0, 28-p1-render.js), pas au début du roulement */
const FURY_SND={cri:'cri-rage',feu:'embrasement',feuVol:1,feuRate:.9};
/* Cri du Colosse : le fichier plus grave (rate), doublé d'une couche encore plus grave et d'un choc ; vol = poids relatif de chaque couche. */
const CRY={main:{rate:.92,vol:1.1},low:{rate:.74,vol:.75},thump:{rate:.7,vol:.6},
  /* durée du cri (s) : il s'éteint en fondu (constante fade) quand l'image a fini */
  dur:{'cri-entree':2.2,'cri-rage':1.5},touche:.9,fade:.12,
  /* cri de douleur (gros coups) : une seule voix, à sa vitesse, joué en entier. vol, m (poids borné) ; garde : un coup dans ces secondes ne le relance pas ;
     relais : fondu quand un nouveau cri le remplace ;
     sort : un sort qui part apres tant de secondes l'efface avec ce fondu ; avant, le cri continue sous lui (fondus : constantes de temps, s) */
  pain:{vol:1.3,m:[.85,1.2],garde:2.5,relais:.15,sort:{apres:2.4,fondu:.25}}};
/* Sorts : son au lancement (selon l'attaque) et à l'impact (selon le coup) ; ce qui n'est pas listé garde son son d'origine. */
/* Chaque attaque a son geste (21 déc.) : plus d'enclume par défaut au lancement. [fichier, volume, vitesse] ; null = aucun son (le geste porte déjà le sien, ex. le cri). */
const SPELL_L={avalanche:['feu-annonce'],breath:['feu-preparation'],waves:null,fire:['feu-preparation'],bomb:['feu-preparation'],
  claws:['masse-leve'],wings:null,rocks:['roche-arrache'],greatsword:['masse-leve'],sword2:['masse-leve'],charge:['pas-colosse',1.2,.8],whip:['chaine-arme',1,.85],roar:null};
const SPELL_I={fire:['feu-jet'],bomb:['feu-jet'],breath:['feu-jet'],geyser:['feu-jet'],blast:['feu-jet'],wave:['grand-elan',.8],ice:['bombe',.75,1.15],
  rock:['chute-bloc'],fall:['chute-bloc'],ram:['impact-lourd-c1',.8,.9],stomp:['impact-lourd-c1',.9,.8],tail:['feu-annonce'],
  /* coups des ultimes : masse de lave, plongeon du lac, masse de feu, boule, chute depuis la lune */
  lave:['bombe',1,.85],pique:['impact-lourd-c1',1,.75],feu:['feu-jet',.8,1.1],boule:['impact',1,.9],vol:['impact-lourd-c1',1,.7]};
/* Sons du geste, calés sur les gestes refaits (23 déc.). SPELL_G : [instant du geste (s), fichier, volume, vitesse], un par battement, lancer ou foulée ; clé suivie de 3 = version du Clocher.
   SPELL_A : l'élan du coup, [avance sur le coup (s), fichier, volume, vitesse] ; il part avec le mouvement, jamais sur le choc. */
const SPELL_G={wings:[[.45,'ailes',1,.75],[1.15,'ailes',1,.75],[1.85,'ailes',1,.75]],waves3:[[.45,'ailes',1,.8],[.95,'ailes',1,.8],[1.45,'ailes',1,.8]],
  rocks:[[.55,'grand-elan',1.1,.85],[.8,'roche-arrache',.9,1.1],[1.15,'grand-elan',1.1,.85]],avalanche3:[[.25,'feu-jet',1,.9]],
  charge3:[[.4,'pas-colosse',.9,1],[.58,'pas-colosse',1,1.05],[.74,'pas-colosse',1.1,1.1],[.88,'pas-colosse',1.2,1.1]]};
const SPELL_A={clawA:[.12,'grand-elan',1,.85],clawB:[.12,'grand-elan',1,.85],claw:[.12,'grand-elan',1,.85],gs:[.24,'grand-elan',1.2,.8],stab:[.2,'grand-elan',1.1,1],whip:[.45,'chaine-lance'],boule:[.3,'chaine-lance'],feu:[.34,'grand-elan',1,1],tail2:[.24,'souffle-c1',.8,1.3]};
/* l'appui d'un pied du Colosse (27-gestes.js, table PAS) : volume, vitesse, poids minimal par phase */
const PIED={v:.7,r:1.05,min:[0,.7,.7,.8]};
/* Phase II, fins de rage (riposte du creuset ; c.t en s depuis le début de la riposte = temps de la maquette − 1,05 s) : un son à chaque temps fort ; [fichier, volume, vitesse]. Aucun saut dans ces séquences. */
const RIP_SND={
  1:[ /* 1re rage : l'esprit pousse le creuset plein, qui cogne ; le tir du Veilleur tranche un câble, la lave se verse sur le Colosse, le creuset repart vide */
    [.05,[['orbe',.7,.7]]],                          /* l'esprit se dresse */
    [.46,[['frappe',.6,1.2],['chaine',.8,1]]],       /* son bâton pousse le creuset */
    [.74,[['frappe',1,.85],['coup-sourd',.8,1]]],    /* il cogne le Colosse */
    [.90,[['impact-lourd-c1',.9,.85]]],              /* qui s'encastre dans le four */
    [1.02,[['orbe',.9,1]]],                           /* le Veilleur charge le rayon */
    [1.50,[['epee',1,1.3],['orbe',.9,1.4],['grand-elan',.7,.8]]], /* câble tranché, le creuset bascule */
    [1.62,[['feu-jet',.8,.8]]],                      /* la fonte se verse */
    [1.75,[['coup-sourd',1,.9],['feu-jet',.8,1]]],   /* elle s'abat sur le Colosse */
    [3.15,[['chaine',.6,.9]]],                       /* le creuset vide repart, pendu à un câble */
    [3.95,[['coup-sourd',.8,.9],['impact',.8,.8]]]   /* la croûte éclate quand il se redresse */
  ],
  2:[ /* 2e rage (Difficile) : le creuset vide cogne, le dernier câble est coupé, il tombe sur la tête et sombre dans la lave */
    [.05,[['orbe',.7,.7]]],
    [.25,[['chaine',.8,1]]],
    [.74,[['frappe',1,.85],['coup-sourd',.8,1]]],
    [.90,[['impact-lourd-c1',1,.8]]],
    [1.02,[['orbe',.9,1]]],
    [1.50,[['epee',1,1.3],['orbe',.9,1.4]]],
    [1.75,[['coup-sourd',1.1,.9],['feu-jet',.8,1]]],
    [3.90,[['grand-elan',.8,.8]]],                   /* il s'en débarrasse */
    [4.36,[['plongeon',1,1],['feu-jet',.7,.9]]]      /* elle sombre dans le lac */
  ]
};
const sfxFire=LB.audio.limiter();   /* écart minimal et limite de départs : outil commun (shared/js/12-audio.js) */
function snd(n,m,o){
  const c=SFX[n]||{v:.5,g:.1},v=c.v*SFX_MASTER*(m==null?1:m);
  if(o&&o.layer)return LB.audio.play(n,Object.assign({vol:v},o)); /* couche d'un même son : ni écart minimal ni limite */
  if(!sfxFire(n,c.g))return null;
  return LB.audio.play(n,Object.assign({vol:v},o));
}
/* cri du Colosse : trois couches (voix grave, voix plus grave décalée de 15 ms, choc), m = poids */
function cry(n,m,d,dl){
  m=m==null?1:m;const t0=LB.audio.now()+(dl||0);   /* dl : départ retardé (s), pour partir avec le geste */
  const a=snd(n,CRY.main.vol*m,{rate:CRY.main.rate,when:t0});if(!a)return;
  const b=snd(n,CRY.low.vol*m,{rate:CRY.low.rate,layer:true,when:t0+SFX_T.layerDelay});
  snd('impact',CRY.thump.vol*m,{rate:CRY.thump.rate,layer:true,when:t0});
  d=d||CRY.dur[n];if(d){const t=t0+d;a.stop(t,CRY.fade);if(b)b.stop(t,CRY.fade)}
}
const clampM=(x,a,b)=>Math.max(a,Math.min(b,x));
/* Veilleur / Veilleure : mêmes sons. */
function sBlockUp(){snd('veilleur-blocage')}
function sBlock(){for(const[n,v]of LB.SON_HERO.arret)snd(n,v/SFX[n].v)}
function sDodgeUp(){snd('veilleur-esquive')}
function sDodge(){snd('esquiver');snd('veilleur-esquive',.6)}
function sHurt(){for(const[n,v]of LB.SON_HERO.touche)snd(n,v/SFX[n].v)}
function tombe(){const o=R||Q||G;LB.feats.lost(1,R?3:Q?2:1,{bossHp:o&&o.bhp})}   /* le son de la chute est commun : LB.chute */
function sHit(){snd('toucher')}
/* coup sur le Colosse = pierre : le toucher et la recette du contre du marteau en P3 (grondement montant et craquement de bruit, tels quels) */
function stoneHit(){snd('fracas-c1',1,{rate:.9})}
function sRock(){sHit();stoneHit()}
function sLaunch(kind){painSort();const c=SPELL_L[kind];if(c)snd(c[0],c[1],{rate:c[2]||1})}
/* avance d'un sort en cours : le départ (une rage le retarde : a.pt part alors sous zéro), puis les temps du geste */
function sortSon(a){
  const t3=a.pt!=null,t=t3?a.pt:a.t;if(t<0)return;
  if(!a.sl){a.sl=true;sLaunch(a.kind)}
  const L=SPELL_G[a.kind+(t3?3:'')];if(!L)return;
  a.sg=a.sg||0;while(a.sg<L.length&&t>=L[a.sg][0]){const c=L[a.sg++];if(t-c[0]<.2)snd(c[1],c[2],{rate:c[3]||1})}
}
function elanSon(a,h){if(h.el)return;const c=SPELL_A[h.k]||(a.pt==null&&SPELL_A[h.k+2]);if(c&&a.t>=h.at-c[0]){h.el=true;snd(c[1],c[2],{rate:c[3]||1})}}
function sSpell(k){const c=SPELL_I[k];if(c)snd(c[0],.9*(c[1]||1),{rate:c[2]||1})}
function sOrbHit(){snd('orbe',.9,{rate:1.5,layer:true})}
function ripSound(c){(RIP_SND[c.rg]||[]).forEach(([at,list],i)=>{if(!c['rs'+i]&&c.t>=at){c['rs'+i]=1;list.forEach(([n,v,r])=>snd(n,v,{rate:r,layer:true}))}})}
function introBell(){const s=snd('cloche-sourde');if(s)s.stop(LB.audio.now()+SFX_T.bellIntro)}
function footfall(big){snd('pas-colosse',big?1:.6,{rate:big?.9:1})}
function anvil(){snd('frappe')}
function boom(d,v){snd('coup-sourd',clampM((v||.1)/.14,.4,1.3))}
function whoosh(d,v,up){snd('grand-elan',clampM((v||.06)/.08,.5,1.2))}
/* le cri de douleur en cours : {son, t : son départ (horloge audio)} */
let PAIN=null;
function painStop(f){if(PAIN&&!PAIN.son.ended)PAIN.son.stop(0,f);PAIN=null}
function painSort(){const S=CRY.pain.sort;if(PAIN&&LB.audio.now()-PAIN.t>=S.apres)painStop(S.fondu)}
/* d (durée de l'image) n'est plus lue : le cri vit ses 4 s ; v : force du coup */
function painCry(d,v){
  const P=CRY.pain,t=LB.audio.now();
  if(PAIN&&!PAIN.son.ended&&t>=PAIN.t&&t-PAIN.t<P.garde)return;
  painStop(P.relais);
  const son=snd('cri-chute',P.vol*clampM((v||.15)/.15,P.m[0],P.m[1]));if(son)PAIN={son,t};
}
function roar(rage){cry(rage?'cri-rage':'cri-entree')}
/* rage de la Forge : cri et embrasement au moment où il se redresse en rugissant (FURY_SND, COL_R.cri0) */
function furyRoar(){const dl=COL_R.cri0;cry(FURY_SND.cri,1,null,dl);snd(FURY_SND.feu,FURY_SND.feuVol,{rate:FURY_SND.feuRate,when:LB.audio.now()+dl})}
function forgeSparks(S,x,y,n){for(let i=0;i<(n||24);i++){const a=rand(-3.0,-.15),v=rand(160,520),L=rand(.25,.7);S.sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:900,life:L,max:L,col:i%3?'#ffd27a':(i%2?'#ffffff':'#ff9a3c'),sz:rand(2,4.5)})}}
