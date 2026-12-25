/* ---------- les sons de la cour (Kevin, 24 déc. 2026 : « du son adéquat, léger ») : vrais enregistrements CC0, sous la musique, chacun calé sur son image ----------
   Fichiers : site/src/sounds/cour/ et SONS_COUR (build/build_site.py), servis dans site/sounds/cour.js, chargé à l'entrée de la cour et libéré à la sortie.
   Un nom = [fichier, volume, vitesse]. COUR_SON.pas(J) est appelé à chaque pas joué ; un repère passé sonne une seule fois. */
const COUR_SON=(()=>{
const S={jette:['veilleur-esquive',.2,1.35],arme:['cour-bois',.5,1],fend:['cour-corde',.55,1.1],balle:['cour-balle',.62,1],garde:['veilleur-blocage',.2,1.12],parfait:['clochette',.16,1.35],mal:['veilleur-touche',.3,1.1],pas:['veilleur-esquive',.24,1.1],
  tremble:['cour-treuil',.3,1.25],tombe:['cour-corde',.35,.8],sac:['cour-sac',.4,1],treuil:['cour-treuil',.42,1],vent:['cour-vent',.6,1],pivot:['cour-pivot',.4,1],paille:['cour-paille',.6,1],
  casse:['bouclier-brise',.3,1.18],rel:['relache',.3,1.1],tir:['veilleur-esquive',.18,1.5],corbeau:['cour-corbeau',.3,1],
  roule:['cour-ronde',.45,.75],pose:['cour-paille',.22,.8],drape:['cour-corde',.3,.62],ouvre:['cour-corde',.5,.8],toc:['cour-bois',.62,1.45],pot:['cour-pot',.4,1],miaou:['cour-miaou',.3,1],mat:['cour-balle',.22,.75],coup:['veilleur-blocage',.13,1.4],
  lueur1:['clochette',.09,1],lueur2:['clochette',.1,1.122],lueur3:['clochette',.11,1.26],monte:['cour-vent',.4,.8],presque:['relache',.16,.8],defait:['relache',.2,1.45],saute:['clochette',.07,1.68],bulle:['clochette',.13,1.89]};
const B={dome:['bourdon-c2',.07],ronde:['cour-ronde',.42],brins:['cour-brins',.5],air:['cour-air',.6]};   /* sons tenus : [fichier, volume] */
const MUS={vol:.85,loopStart:5.52,loopEnd:50.16},GROUPE='cour';   /* musique : l'entrée une fois, puis la boucle (s) */
const T_={fondu:.12,sortie:.25,essai:.2};   /* extinction d'un son tenu, de la musique (s) ; attente entre deux essais tant que le fichier se charge */
let J0=null,faits={},tenus={},crie=-9e9,loin={},ouvert=false,mus=null,essai=0;
const joue=(n,v)=>{const s=S[n];if(LB.audio.has(s[0]))LB.audio.play(s[0],{vol:s[1]*(v||1),rate:s[2]*(.97+.06*Math.random())})};
const tient=(n,on)=>{const b=tenus[n];if(on&&!b){if(LB.audio.has(B[n][0]))tenus[n]=LB.audio.play(B[n][0],{vol:B[n][1],loop:true})||null}else if(!on&&b){b.stop(0,T_.fondu);tenus[n]=null}};
const muet=()=>['dome','ronde','brins'].forEach(n=>tient(n,false));
function reperes(J){const T=J.T,E=J.ev,L=[],a=(t,n,v)=>{if(n&&t!=null&&t>=0)L.push([t,n,v])},g=J.g;
  const coup=(h,res,v)=>{a(h-.3,'fend');if(res&&res!=='rate'){a(h,'balle',v);a(h,'garde');if(res==='parfait')a(h+.02,'parfait')}};
  /* « Entraîne-toi » : une note par lueur, toujours plus haut ; le final garde les mêmes, tout bas */if(J.gagne!=null)a(J.gagne+.08,'lueur'+J.combo);
  if(g==='final'){const F=COMBO.TF;a(F.monte+.1,'monte');a(F.forme-.25,'presque');a(F.tient+.05,'defait');a(F.part,'saute');a(F.part+(F.touche-F.part)*.56,'saute',.8);a(F.touche,'bulle')}
  else if(g==='block'){a(T.tell,'arme');coup(T.hit,J.res)}
  else if(g==='parfait'){a(T.tell,'arme');T.hits.forEach((h,i)=>coup(h,J.res[i],.9))}
  else if(g==='feinte')for(const s of J.S){a(s.h-(s.k==='r'?.66:T.arme),'arme');if(s.k==='f'){a(s.h-.3,'fend',.7);a(s.h,'arme',.5)}else coup(s.h,s.jug?s.res:null)}
  else if(g==='dodge'){a(T.tell+.15,'tremble');a(T.hit-T.vol,'tombe');a(T.hit,'sac',J.res==='rate'?.6:1);a(T.hit+(J.res==='rate'?1.1:.95),'treuil');if(J.pressT>0)a(J.pressT,'pas')}
  else if(g==='jump'){a(T.tell,'arme');a(T.hit-T.vol,'fend');a(T.hit-T.vol+.05,'roule');if(J.pressT>0){a(J.pressT,'pas');if(J.res!=='rate')a(J.pressT+T.saut[0],'pose')}if(J.res==='rate')a(T.hit+.75,null);else{a(T.hit+T.ret[0],'roule',.5);a(T.hit+T.ret[0]+T.ret[1],'treuil')}const G=T.gros,t1=G.hit-G.vol;a(t1-G.vient+.1,'roule',.6);a(t1-.3,'pivot',.8);a(t1,'sac',.55);a(t1+.05,'roule',1.200);if(J.bond){a(J.bond.t,'pas',1.300);if(J.res2!=='rate')a(J.bond.t+J.bond.D,'pose',1.300)}a(E.eclat,'paille',1.100)}
  else if(g==='pierce'){a(T.tell,'pivot',.7);a(T.tell+.05,'drape');a(T.hit-.04,'ouvre');if(E.perce==null)a(T.hit+T.dur[J.dk],'drape');for(const k of J.cail){a(k.t+T.jet-.05,'jette');a(k.t+T.jet+T.vol,k.ok?'toc':'mat');if(k.ok)a(k.t+T.jet+T.vol+.02,'paille',.8)}if(E.perce!=null)a(E.perce+.05,'pivot')}
  else if(g==='hammer'){a(T.tell+.1,'pivot');a(T.hit-.4,'vent',.8);for(const b of J.coups)a(b,'coup');a(E.renvoi,'rel',.6)}
  else if(g==='dessus'){a(T.tell+.1,'pivot');a(T.hit-.55,'vent')}
  else if(g==='autour'){a(T.tell,'arme');a(T.hit-.3,'fend');a(E.fin,'fend',.7)}
  else{a(T.tell,'pivot',.7);a(T.hit-.6,'vent',.5);a(E.rel,'rel');a(E.tete,'paille',1.1);a(E.tete!=null?E.tete+.05:null,'pivot')}
  a(E.casse,'casse');a(E.tir,'tir');a(E.contre,'paille',g==='hammer'||g==='final'?.4:.8);a(E.contre!=null?E.contre+.05:null,'pivot');if(J.touche>0){a(J.touche,'mal');if(g!=='dodge'&&g!=='dessus'&&g!=='release'&&g!=='hammer')a(J.touche,'balle',.8);if(g==='release')a(J.touche,'paille',.8)}
  return L}
function pas(J){if(J!==J0){J0=J;faits={}}const u=J.u;
  for(const [t,n,v] of reperes(J)){const k=n+t.toFixed(2);if(faits[k]||t>u)continue;faits[k]=1;if(u-t<.09)joue(n,v)}
  /* un cri par envol, à l'instant où il quitte le rempart */const v=COUR_D.envol(),e=J.b+u-v;if(v!==crie&&e>=.1&&e<.3){crie=v;joue('corbeau')}
  /* le chaton, au loin */for(const [n,k] of [['pot',CHATON.TC.pot[3]+.1+CHATON.TC.chute],['miaou',CHATON.TC.oeil+.55]]){const q=(J.b+u)%CHATON.TC.tour,N=LB.heure();if(q>=k&&q<k+.1&&N-(loin[n]||-9)>2){loin[n]=N;joue(n)}}
  const T=J.T,d=T.dur&&T.dur[J.dk],tenu=!!J.dome&&u>J.pressT+.05;tient('dome',tenu);
  tient('ronde',J.g==='autour'&&u>T.hit&&u<T.hit+d&&!(J.touche>0));tient('brins',J.g==='jump'?!!J.chg:J.g==='hammer'?u>T.hit-.25&&J.res!=='ok'&&!(J.touche>0&&u>J.touche+.3):J.g==='release'&&u>T.hit-.2&&J.ev.rel==null&&!(J.touche>0)&&J.ev.casse==null&&u<J.fin-.8)}
/* à l'entrée : le groupe se charge, puis l'air de la cour et sa musique partent dès qu'ils sont prêts */
function demarre(){clearTimeout(essai);if(!ouvert)return;const A=LB.audio;if(!A.bg){tient('air',true);if(!mus&&A.has('musique-cour'))mus=A.play('musique-cour',Object.assign({bus:'mus',loop:true},MUS))}
  if(!(tenus.air||!A.sound)||!(mus||!A.music))essai=setTimeout(demarre,T_.essai*1000)}
return{pas,fichiers:[...new Set([...Object.values(S),...Object.values(B)].map(s=>s[0]).concat('musique-cour'))],
  entre(){ouvert=true;LB.audio.scene(GROUPE);demarre()},
  sort(){ouvert=false;clearTimeout(essai);muet();tient('air',false);if(mus)mus.stop(0,T_.sortie);mus=null;setTimeout(()=>{if(!ouvert)LB.audio.scene([])},T_.sortie*8000)}}})();
