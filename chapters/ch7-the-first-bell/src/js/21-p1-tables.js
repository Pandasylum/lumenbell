/* ---------- phase I, la montée : ses temps, et ce qu'on entend ----------
   Les temps des combos, les fenêtres et les fins viennent des planches validées (10-montee.js) ; ici, seulement ce qui relie les salles et ce que le joueur ajoute. Règles : docs/decisions/2026-12-26-c7-combos-montee.md, 2026-12-27-c7-montee-code.md. */
const IMG_T={encore:1500};   /* ms avant de redemander une image de salle qui n'est pas arrivée */
LB.DA_T.max=80;   /* lueurs gardées en mémoire (256 px) : les salles en portent beaucoup, comme sur les planches */
const M7T={salles:6,
  carte:1.7,        /* la première salle : ce temps à l'écran (il entre à pied), puis la carte ; il attend là qu'on commence */
  attend:1,         /* et le fantôme sort du tableau ce temps plus tard qu'ailleurs */
  revu:2.9,         /* une apparition déjà vue commence ici : le fantôme est dehors, son géant se lève */
  revuFin:.35,      /* une salle déjà vue se quitte ce temps après son salut */
  fondu:.5,         /* du noir à la salle, et de la salle au noir */
  sort:4.3,         /* du départ à la porte (mouvement réduit : du noir au lieu du passage) */
  passe:{neuf:1,vu:1.35},   /* le passage d'une salle à l'autre : son allure, la première fois puis les suivantes */
  bati:.11,         /* une cage se bâtit pendant les moments calmes, une pièce tous les tant de secondes */
  pose:.2,          /* rentré dans son tableau, le fantôme nous laisse partir ce temps après */
  arrive:{t:1.6,d:.8,sort:[1.7,2.9],leve:[2.9,5.4]},   /* il arrive par le passage : la salle commence là, le fantôme sort ce temps plus tard ; déjà vue, il se presse */
  percer:.42,       /* du trait dans l'ouverture au départ de notre esprit */
  vue:1.4,          /* au-delà, un appui est une garde ordinaire */
  lie:.2,kv:.12,    /* fondu d'une pose à l'autre quand le joueur change la suite ; un dôme levé repousse ce qui était déjà là */
  mord:1.6,         /* tapé sur la feinte : il ne se remet pas avant le vrai coup, à ce facteur près (la grâce comprise) */
  bas:.9};          /* après la défaite, le géant finit son geste puis se remet en garde */
/* marteler : les règles du Chapitre VI (COMBAT.mart), sans la leçon ; le nombre d'appuis vient du combo */
const M7M={dr:.34,cad:4.6,souple:.4,retour:1.1};
/* Ce qu'on entend. Un combo = une liste [clé de SFX, action, écart en secondes, volume]. L'action est son rang dans le combo ; au Colosse, le nom de l'instant dans sa table de temps (m.c1, m.f…).
   Un écart part du contact ; pour un vortex, du moment où la matière paraît ('n' après le rang). Les bruits du Veilleur, du percer et du contre sont communs (22-montee.js). */
const P1S=[
 [[['chaine','c1',-.9,.8],['fouet','c1',-.24,.8],['montee','f',-1.1,.7],['souffle','f',-.42,1],['chaine','b',-.82,.8],['fouet','b',-.24,.8],['fouet','b2',-.24,.8],['explose','bl',0,.9],['braises','bl',.35,1]],
  [['etoffe','h',-.4,.8],['lourd','h',0,.9],['eteint','fe',-.1,.9],['etoffe','st',-.3,.8],['poing','st',0,1],['dalles','w1',-.35,.7],['etoffe','st2',-.3,.8],['poing','st2',0,1],['dalles','w2',-.35,.7],['montee','f',-1,.7],['souffle','f',-.42,1]]],
 [[['maree','0',-1,.9],['planches','1',-.5,.7],['tourne','2n',0,.8],['etoffe','3',-.35,.8],['ancre','3',0,1],['chaine','4',-.8,.8],['fouet','4',-.2,.8]],
  [['glas','0',-.85,.8],['rouille','1',-.5,.9],['glasS','2',-.1,.6],['glas','3',-.85,1],['chaine','4',-.8,.8],['fouet','4',-.2,.8]]],
 [[['fleurs','0n',0,.8],['cerfs','1',-.7,.8],['essaim','2',-.6,.7],['cerfs','4',-.7,.8],['pietine','5',-1,.9],['cerfs','5',-.3,.9]],
  [['etoffe','0',-.35,.8],['bois','0',0,.9],['brame','1',-.8,.9],['ronces','2',-.6,.8],['essaim','3',-.6,.7],['feuilles','5n',0,.9]]],
 [[['chaine','0',-.8,.8],['fouet','0',-.2,.8],['encre','1',-.6,.8],['pages','2',-.9,.5],['cerfs','3',-.6,.7],['pages','4n',0,.9],['pages','5',-.9,.5]],
  [['glaceD','0',-1,.8],['encre','1n',0,.8],['pages','2',-.9,.5],['glaceL','3',-.4,.8],['pages','4',-.5,.9],['pages','5',-.9,.5]],
  [['pages','0',-.8,.9],['lourd','0',-.55,.7],['pages','1',-.9,.5],['pages','2',-.4,.7],['pages','3n',0,.9],['etoffe','4',-.35,.8],['encre','4',0,.8],['pages','5',-.9,.5]]],
 [[['dalles','0',-.62,.9],['bloc','0',0,.8],['dalles','1n',0,.8],['serre','2',-.5,.8],['etoffe','3',-.35,.8],['fer','3',0,.8],['poing','4',-.62,1],['dalles','4',-.3,.9]],
  [['serre','0',-.5,.8],['etoffe','1',-.35,.8],['fer','1',0,.8],['poing','2',-.7,.9],['vent','2',-.3,.9],['etoffe','3',-.35,.8],['fer','3',0,.8],['vent','4n',0,.9]],
  [['gronde','0',-.8,1],['bloc','0',-.2,.9],['poing','1',-.72,.7],['fer','1',-.3,.8],['vent','2n',0,.9],['serre','3',-.5,.8],['poing','4',0,1]]],
 [[['ailes','0',-.8,1],['vent','0',-.1,.8],['etoffe','1',-.3,.8],['obsi','1',0,.8],['ailes','2',-.4,.45],['lourd','3',-.62,1],['dalles','3',-.3,.8],['souffleD','4',-.3,1],['chaine','5',-.8,.9]],
  [['etoffe','0',-.3,.8],['obsi','0',0,.8],['obsi','1n',0,.9],['etoffe','2',-.35,.8],['obsi','2',0,.8],['ailes','3',-.4,.45],['souffleD','4',-.3,1],['chaine','5',-.8,.9]]]];
/* par salle : la voix du géant qui se lève, et le choc de notre esprit */
const P1V=[['gronde','coupF'],['corne','coupF'],['brame','coupL'],['encre','coupL'],['serre','coupF'],['dragon','coupF']];
/* la suite du contre, par salle : [clé de SFX, secondes après ce choc, volume], sur les instants de la planche (I, docs/planches/src-c7-contres/contreN.js) */
const P1C=[
 /* la pile cède */[['cassure',2.1,.9]],
 /* sa vague monte, puis le recouvre */[['maree',.85,.8],['lourd',1.75,.8]],
 /* la terre se gonfle, l'arbre jaillit, tout fleurit */[['ronces',1.02,.8],['bois',1.71,.9],['feuilles',2.05,.8]],
 /* ses pages s'envolent, la glace le prend, elle éclate */[['pages',0,.7],['glaceD',.4,.6],['obsi',1.97,1]],
 /* sa masse arrachée, puis abattue : ses chaînes cassent */[['fer',.55,.8],['poing',1.97,.9],['fer',2.02,.9]],
 /* il est abattu, puis éclate */[['lourd',1.45,.8],['obsi',2.69,.9]]];
