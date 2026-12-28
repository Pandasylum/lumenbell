/* ---------- phase III, troisième partie : le final, ses temps ----------
   Les huit attaques, leurs gestes et leurs contres viennent de la planche validée (14-umbryn-final.js, FINAL.A) ; ici, seulement ce que le direct y ajoute. Règles : docs/decisions/2026-12-27-c7-umbryn-p3-code.md.
   « Du cinéma plus que de la difficulté » : fenêtres larges, un tenir ne fatigue pas, le percer de la huitième attend. */
const P3F={
  reprise:{easy:3,normal:1,hard:1},   /* battu ici, on reprend à cette partie de la phase */
  fen:{easy:.95,normal:.62,hard:.45}, /* bloquer, sauter : un appui aussi tôt compte */
  grace:.07,                          /* et aussi tard */
  vue:1.5,                            /* au-delà, un appui est une garde ordinaire */
  avant:.02,                          /* l'image s'arrête ce temps avant l'instant qui attend notre geste */
  brise:{easy:1.9,normal:1.25,hard:1.25},   /* marteler : sans appui pendant ce temps, le bouclier se brise */
  vite:1.67,                          /* marteler : l'image ne court jamais plus vite que cela d'un cran à l'autre */
  tot:.25,                            /* un appui donné si peu avant le premier choc compte */
  percer:[.3,.05],                    /* le percer s'ouvre, puis attend, avant l'instant de la planche */
  remis:2.2,                          /* touché là où la planche n'a pas de raté : le temps de se relever */
  fondu:.6,                           /* d'une attaque à la suivante */
  fini:.02,
  jauge:{t:.55,ec:.09,g:640,vie:1.3}, /* la jauge se fend au centre, puis ses morceaux tombent */
  bande:1.94,                         /* une mesure : ce que la musique répète quand le joueur prend son temps */
  voix:{k:6,t:1.15,d:2.4,a:.3,b:.4},   /* « Tu dois tenir » : à la septième, la nuit rompue et la cloche retombée, sa main encore sur notre bâton. t : après notre contre ; d, a, b : le sous-titre et ses fondus ; creux : la musique baisse à ce niveau, pendant ce temps */
  noirS:.9};                          /* du choix fait à la fin */
/* le choix : pas un chrono. texte : la légende (s) et ses fondus ; tient : garder pour confirmer ; vide : lâché, la lumière s'en va ; lit : la phrase est lisible ; zones : où toucher (x, y, rayons), loin des bords et des pouces */
const P3C={texte:[5.4,.6,.5],tient:1.5,vide:.45,lit:1.05,T0:1.3,D:3.9,zones:[[813,88,125,110],[434,452,82,64],[297,346,84,84]],noms:['partager','briser','porter'],hesite:60/* s devant le choix : « L’embarras du choix » */};
/* musique (musique-p3-3) : où commence chaque attaque, puis le choix ; note : la note tenue pendant que le Premier pousse */
const P3M={debuts:[0,11.25,21.6,33.12,47.05,61.53,75.78,89.98],choix:111.91,fin:127.5};
/* toiles qui ne servent qu'à la cuisson (rang dans TOILES_F : taille à un point par unité, seules les proportions sont vérifiées), un quart du poids : rendues dès qu'elle est finie. tests/ch7-p3-final.js vérifie qu'aucune scène ne les relit ; la planche a changé : il donne la liste neuve. P3V1 : celles des deux premières attaques */
const P3V={3:'450x630',8:'660x900',9:'450x630',13:'660x900',14:'450x630',18:'660x900',19:'450x630',23:'660x900',24:'450x630',25:'460x580',26:'460x580',27:'460x580',28:'660x900',29:'450x630',33:'660x900',47:'480x560',48:'480x560',49:'260x260',50:'260x260',51:'420x360',52:'420x360',73:'1300x680',74:'1300x680',78:'480x560',79:'480x560',80:'260x260',81:'260x260',82:'420x360',83:'420x360',115:'1300x142',120:'324x336',121:'396x642',122:'396x642',123:'400x600',124:'1300x680',125:'1300x680',126:'1300x680',127:'336x448',128:'336x448',129:'336x448',131:'1300x680',132:'300x380',133:'1300x680',134:'1300x820',166:'560x170',167:'560x170',283:'1300x680',419:'290x300',420:'290x300'},P3V1={130:'1300x680'};
