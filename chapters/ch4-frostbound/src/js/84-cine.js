/* ---------- FILM : intro et outro du chapitre (LB.cine) ----------
   Textes : docs/textes/ch4.md, mot pour mot. Dessins : FI (82), FO (83). d : durée (s), un accord de la musique par plan ; le dernier tient jusqu'à la dernière note. Au début d'un plan, l'image est encore noire : CI.plan rend les pièces du plan d'avant ; les siennes ont été cuites avant le film (amorce, CI.tout). */
const FILM=(()=>{
  const plans=(film,F,L)=>L.map((q,i)=>Object.assign(q,{draw:F[i],enter:()=>CI.plan(film[0]+(i+1))}));
  const polices=()=>{for(const f of ['800 96px "Alegreya SC"','700 26px "Alegreya SC"','italic 700 33px "Alegreya Sans"'])document.fonts.load(f)};   /* avant le titre et la ligne de la page, sinon la première image prend la police de repli */
  const film=(nom,F,L,o)=>LB.cine.create(Object.assign({scenes:plans(nom,F,L),onStart:polices,son},o));
  /* bruitages des films : discrets sous la musique (qui porte déjà le vent), calés sur les instants de CT4 */
  return{
    intro:film('intro',FI,[
      {sons:[['pages',1.25,.4],['boule',1.9,.3]],d:8,en:"The order once kept its records in this tower. Snow buried the road. Then the letters from the order stopped coming.",fr:"Dans cette tour, l'ordre gardait autrefois ses archives. La neige a recouvert la route. Puis les lettres de l'ordre ont cessé d'arriver."},
      {sons:[['pages',.35,.35],['bloc',4.34,.4]],d:7,en:"A few brothers, still novices, stayed behind. They watch over an old book, but they have forgotten where it came from.",fr:"Quelques frères, encore novices, y sont restés. Ils veillent sur un registre dont ils ont oublié l'origine."},
      {sons:[['pages',1.6,.35],['gel',2.4,.35],['pages',4.22,.35]],d:8,en:"Every day, they copy the same page from it. Their lanterns have turned to ice, and their ink keeps getting paler.",fr:"Chaque jour, ils en recopient la même page. Leurs lanternes se sont changées en glace, et leur encre pâlit un peu plus."},
      {sons:[['pasNeige',.3,.5],['pasNeige',.9,.5],['pasNeige',1.5,.5],['pasNeige',2.1,.5],['pasNeige',2.7,.5],['pasNeige',3.3,.45],['pasNeige',3.9,.45],['pasNeige',4.5,.45],['prend',5.45,.6]],d:7,en:"The Watcher followed the last light of the tower to the far end of the ice. His footprints are the first in the snow.",fr:"Le Veilleur a suivi la dernière lueur de la tour jusqu'au bout des glaces. Ses pas sont les premiers dans la neige."},
      {sons:[['pasNeige',.4,.4],['pasNeige',1.1,.4],['pasNeige',1.8,.4],['pasNeige',2.5,.4],['pasNeige',3.2,.4]],d:7.5,en:"",fr:""}],{key:'intro',puis:'p3',/* la salle des archives est celle de la phase III */amorce:[()=>CI.tout(['i1','i2','i3','i4','i5']),...[0,1,2,3,4].flatMap(i=>[[i,0],[i,1.5],[i,3.2],[i,5.6]]),[1,2],[3,3.5],[3,3.95]]}),
    outro:film('outro',FO,[
      {sons:[['prend',2.1,.45],['gel',2.75,.35],['pasNeige',4.9,.4],['pasNeige',5.5,.3],['pasNeige',6.1,.2]],d:7,en:"The Scribe's lantern stays dark. No one will stay here to look after it.",fr:"La lanterne du Scribe reste éteinte. Ici, personne ne restera pour la garder."},
      {sons:[['gel',1.7,.3],['gel',3.9,.3],['gel',4.6,.25]],d:8,en:"On the page, a single line has survived the frost.",fr:"Sur la page, une seule ligne a survécu au gel."},
      {sons:[['mur',.3,.3],['mur',2.3,.3],['cloche',4,.25]],d:8,en:"Frost covers the page, then the tower. When spring comes, the snow will not melt.",fr:"Le givre recouvre la page, puis la tour. Au printemps, la neige ne fondra pas."},
      {sons:[['boule',.3,.3]],d:7,en:"Where ash mixes with the snow, the light of another tower is fading. Its Watchers have left it.",fr:"Là où la cendre se mêle à la neige, une autre tour faiblit. Ses Veilleurs l'ont quittée."},
      {sons:[['boule',2.6,.3],['boule',5.4,.25]],d:10,en:"Chapter V · Ashen Vigil. To be continued.",fr:"Chapitre V · Ashen Vigil. À suivre.",col:LB.CH_COL[5]}],{tale:'outro',puis:'p3',amorce:[()=>CI.tout(['o1','o2','o3','o4','o5']),...[0,1,2,3,4].flatMap(i=>[[i,0],[i,1.5],[i,3.2],[i,5.6]]),[1,3]]})}})();
