/* ---------- intro, choix et fin (LB.cine) : cinématiques validées (docs/planches/c6-cines.html), dessinées par C6.films (19-x-films.js) ----------
   n : le plan de la planche ; d : sa durée (s), calée sur la musique ; dit : la fenêtre de chaque phrase, jamais pendant un coup ; sons : [clé de SFX, instant, volume].
   Le choix : huit secondes, un seul bouton, aucune consigne. Un appui = le Veilleur frappe et prend la lanterne (sacrifier) ; rien = il retient son bras (sceller). Le choix fait en finissant le chapitre compte (LB.choixVharos, lu par le Chapitre VII) ; revoir la fin depuis le menu n'y touche pas. */
const FILM=(()=>{const F=C6.films,CHOIX_T={sourd:.8,dit:5.6,lueur:.35};   /* sourd : les premiers instants n'écoutent pas (l'appui qui a fermé la carte d'avant) ; dit : un appui pendant qu'il parle attend la fin de sa phrase */
  let pas=null,fin='choix',revue=false;
  /* un plan : son dessin, et le plan d'après préparé une étape par image pendant qu'il joue */
  const plan=(n,d,dit,texte,o)=>{o=o||{};let suite=o.suite;const sons=o.sons||[];return{d,txt:()=>texte,dit,voix:o.voix,appui:o.appui,
    enter(st){pas=null;if(o.enter)o.enter(st)},cue:sons.map(([k,t,v])=>[t/d,()=>son(k,v)]).concat(o.cue||[]),
    draw(p,t,lt,st,c){F.draw(c,n,lt,d);if(o.dessus)o.dessus(c,lt,st);if(suite!=null&&!LB.prep.actif()){if(!pas)pas=F.prepare(suite);else if(pas.next().done)suite=null}}}};
  const intro=()=>[
    plan(0,9,[[.5,5.5],[5.6,8.7]],_('At the far end of the land, a tower with a violet light guarded one last rampart. Its door had been shut for ages.',"Au bout des terres, une tour à la lumière violette gardait un dernier rempart. Sa porte était restée close depuis des âges."),{suite:1}),
    plan(1,9,[[.7,3.6],[3.9,8.5]],_('At its foot, people slept without fear. As long as it held, they said, nothing bad could happen.',"À son pied, on dormait sans crainte. Tant qu'elle tiendrait, disait-on, rien de grave ne pourrait arriver."),{suite:3}),
    plan(2,6,[[1.6,5.4]],_('But one evening, the light flickered.',"Un soir, pourtant, la lumière a tremblé."),{sons:[['tremble',1.4],['grondeI',4.2]],suite:3}),
    plan(3,8,[[1,6.6]],_('The order sent its oldest Prior there.',"L'ordre a envoyé là-bas le plus ancien de ses Doyens."),{suite:4}),
    plan(4,9,[[.9,3.2],[4.3,8.4]],_('He never came back down. That night, something behind the door answered.',"Il n'est jamais redescendu. Cette nuit-là, derrière la porte, quelque chose a répondu."),{sons:[['poing',.37,.75],['poing',1.87,.87],['poing',3.37],['oeil',5.6]],suite:5}),
    plan(5,7,null,'',{sons:[['tourL',4.25]]})];
  /* la fin commune, après l'une ou l'autre */
  const commun=()=>[
    plan(20,8,[[1,6]],_('She trusted the one who came up to see her.',"Elle avait confiance en celui qui montait la voir."),{suite:21}),
    plan(21,10,[[.9,5.7],[6,9.5]],_('Beyond the door, at the center of all the lands, stands one last tower. The Watcher sets out again.',"Derrière la porte, au centre de toutes les terres, se dresse une dernière tour. Le Veilleur se remet en route."),{suite:22}),
    plan(22,8,[[1.2,6]],_('Out there, a white light pulses faintly.',"Là-bas, une lumière blanche bat faiblement."),{suite:23}),
    {d:8,col:LB.CH_COL[7],txt:()=>_('Chapter VII · The First Bell. To be continued.','Chapitre VII · The First Bell. À suivre.'),draw(p,t,lt,st,c){LB.nextCard(c,lt,{n:7,name:'The First Bell',col:LB.CH_COL[7],decor:c=>F.suivre(c,lt)})}}];
  const choisit=v=>()=>{fin=v;LB.feats.vu('6-choix',v,['sceller','sacrifier']);if(!revue||!LB.choixVharos())LB.choixVharos(v)};
  const sacrifier=()=>[
    plan(16,12,[[4,7.4],[8.4,11.4]],_('The Watcher strikes and takes the lantern. Inside it, a small violet light comes back to life.',"Le Veilleur frappe et prend la lanterne. Une petite lueur violette s'y ranime."),{enter:choisit('sacrifier'),sons:[['impact',1.27,.9],['vibre',8]],suite:17}),
    plan(17,8,[[3.8,5.4],[5.5,7.6]],_('The tower goes dark. The people below will never see it again.',"La tour s'éteint. En bas, on ne la reverra plus."),{sons:[['eteint',3.2]],suite:20}),...commun()];
  const sceller=()=>[
    plan(18,9,[[.7,2.8],[3.2,7]],_('The Watcher holds back. The lantern seals Vharos in the stone.',"Le Veilleur retient son bras. La lanterne scelle Vharos dans la pierre."),{enter:choisit('sceller'),suite:19}),
    plan(19,8,[[.8,3.3],[3.6,7.6]],_('The tower still shines. No one walks on the rampart anymore.',"La tour brille encore. Aucun pas ne résonne plus sur le rempart."),{suite:20}),...commun()];
  const frappe=st=>{if(st.choix&&st.lt>=CHOIX_T.dit&&!st.pris){st.pris=1;st.suite(sacrifier())}};
  const choix=()=>plan(15,8,[[1,5.6]],_('“Take the lantern, if you can bear what comes with it.”',"« Prends la lanterne, si tu en supportes les conséquences. »"),{voix:1,suite:18,
    enter(st){fin='choix';st.choix=0},appui(st){if(!st.choix&&st.lt>=CHOIX_T.sourd)st.choix=st.lt;frappe(st)},
    cue:[[1/8,()=>son('doyen5')]],
    dessus(c,lt,st){if(st.choix)LB.da.glow(c,366,202,80,'255,214,130',CHOIX_T.lueur*Math.min(1,(lt-st.choix)/.25));frappe(st)}});
  /* tous les plans d'un film, cuits avant lui sous un écran calme ; les deux issues du choix comprises (docs/decisions/2026-12-30-premier-lancement.md) */
  const FIN_=[15,16,17,18,19,20,21,22,23],toutes=L=>function*(){F.ordre(L);for(const n of L)yield*F.prepare(n)};
  const outro=LB.cine.create({tale:'outro',amorce:[toutes(FIN_),[0,0],[0,4],...[1,2,3,4,5].flatMap(i=>[[i,0],[i,4]])],onStart(){fin='choix'},onEnd(){F.ordre(null)},scenes:()=>[choix(),...sceller()]});
  return{fin:()=>fin,
    intro:LB.cine.create({key:'intro',amorce:[toutes([0,1,2,3,4,5]),...[0,1,2,3,4,5].flatMap(i=>[[i,0],[i,1.6],[i,3.4],[i,5.6]])],onEnd(){F.ordre(null)},scenes:intro}),
    outro:{...outro,play(f){revue=false;outro.play(f)},replay(f){revue=true;outro.replay(f)}}}})();
