/* ---------- phase III : ses trois parties ----------
   S.part (1, 2, 3) dit où on en est ; toujours 1 aux phases I et II. PARTIES[n] est tout ce qu'une partie a de propre ; le moteur (33 à 35) et le déroulé (74-flow) ne connaissent qu'elle, par jeu3().
   Une partie s'inscrit dans son fichier de combat : PARTIES[2]={...PARTIES[1],...ce qui change}. Dès qu'elle est inscrite, celle d'avant y mène sans carte (passe3) ; la dernière inscrite finit la phase. Docs : docs/decisions/2026-12-27-c7-umbryn-parties.md.
   kit() le dessin fabriqué ; lieu() ses images (sommetDe) ; mem son ensemble LB.mem ; scene(c,t) une image ; entre() un pas de son entrée, jusqu'à carteEntree()
   ouvre(F) la suite F s'ouvre ; choisit() le prochain enchaînement ; noue(L) il commence ; geste(q,g,b) un geste de la planche devient direct ; portes() il est prêt ; passe() un pas pendant qu'il court
   perce(g), manque(g), appuie(g), martele(g) : percer, marteler ; part(q) la fin d'un raté ; repond(F,CT) notre contre part ; cible() où il frappe ; pose(T) nous tombons ; tombe(T), facultatif : ce que fait le Premier à la place de son coup de grâce ; chute, avec lui : quand nous tombons ; fin() du dernier coup à la suite (s) ; ko(T), facultatif : un pas après ce coup, il lance alors lui-même le rideau (sceneKo)
   rage(k) 'r1', 'r2' ou 'ult' commence ; calme() retour aux attaques normales ; conclut() tous les gestes sont jugés : vrai si l'enchaînement se prolonge (un percer s'ajoute) ; contre(q) la fiche du contre du dernier sort
   avance(dt), peint(c,t), bouton() : facultatifs, pour une partie qui se joue sans le moteur du Premier (la troisième) ; elle appelle alors elle-même carteEntree(), meurt(), carteDefaite(), passe3() ou cartePhase(), et tient S.p.G pour le clavier (suivantP) */
const PARTIES=[];
/* PV du Veilleur rendus en entrant (la partie 2 garde ceux de la 1) ; où l'on reprend, tombé en 1, 2 ou 3 */
const PART={soin:{2:false,3:true},reprise:{easy:[1,1,3],normal:[1,1,1],hard:[1,1,1]}};
const jeu3=()=>S.ph===3?PARTIES[S.part]:null,suite3=()=>S.ph===3&&PARTIES[S.part+1]||null,reprise3=()=>S.ph===3?PART.reprise[S.dk][S.part-1]:1;
/* les images des autres parties sont rendues */
function seul3(){const L=S.ph===3&&jeu3().lieu();for(const P of PARTIES)if(L&&P&&P.lieu()!==L&&P.lieu().ouvert())P.lieu().rend()}
/* la partie suivante : jauge neuve, compteurs gardés, aucun panneau */
function passe3(){const a=S,n=a.part+1;LB.scene.fin();S=Object.assign(neuf(a.key,3,n),{mode:'intro',runT:a.runT,hits:a.hits,perfects:a.perfects});if(!PART.soin[n])S.hp=a.hp;seul3();
  LB.parfait.reset();TF.reset();vies();LB.scene.joue('p3in'+n,carteEntree,S.d.trial)}
