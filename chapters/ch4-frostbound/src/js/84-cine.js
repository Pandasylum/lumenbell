/* ---------- FILM : intro et outro du chapitre (LB.cine) ----------
   Textes : docs/textes/ch4.md, mot pour mot. Dessins : FI (82), FO (83). d : durée (s), un accord de la musique par plan ; le dernier tient jusqu'à la dernière note. Au début d'un plan, l'image est encore noire : CI.plan rend les pièces du plan d'avant et cuit les siennes. */
const FILM=(()=>{
  const plans=(film,F,L)=>L.map((q,i)=>Object.assign(q,{draw:F[i],enter:()=>CI.plan(film[0]+(i+1))}));
  const polices=()=>{for(const f of ['800 96px "Alegreya SC"','700 26px "Alegreya SC"','italic 700 33px "Alegreya Sans"'])document.fonts.load(f)};   /* avant le titre et la ligne de la page, sinon la première image prend la police de repli */
  const film=(nom,F,L,o)=>LB.cine.create(Object.assign({scenes:plans(nom,F,L),onStart:polices},o));
  return{
    intro:film('intro',FI,[
      {d:8,en:"The order once kept its records in this tower. Snow buried the road. Then the letters from the order stopped coming.",fr:"Dans cette tour, l'ordre gardait autrefois ses archives. La neige a recouvert la route. Puis les lettres de l'ordre ont cessé d'arriver."},
      {d:7,en:"A few brothers, still novices, stayed behind. They watch over an old book, but they have forgotten where it came from.",fr:"Quelques frères, encore novices, y sont restés. Ils veillent sur un registre dont ils ont oublié l'origine."},
      {d:8,en:"Every day, they copy the same page from it. Their lanterns have turned to ice, and their ink keeps getting paler.",fr:"Chaque jour, ils en recopient la même page. Leurs lanternes se sont changées en glace, et leur encre pâlit un peu plus."},
      {d:7,en:"The Watcher followed the last light of the tower to the far end of the ice. His footprints are the first in the snow.",fr:"Le Veilleur a suivi la dernière lueur de la tour jusqu'au bout des glaces. Ses pas sont les premiers dans la neige."},
      {d:7.5,en:"",fr:""}],{key:'intro'}),
    outro:film('outro',FO,[
      {d:7,en:"The Scribe's lantern stays dark. No one will stay here to look after it.",fr:"La lanterne du Scribe reste éteinte. Ici, personne ne restera pour la garder."},
      {d:8,en:"On the page, a single line has survived the frost.",fr:"Sur la page, une seule ligne a survécu au gel."},
      {d:8,en:"Frost covers the page, then the tower. When spring comes, the snow will not melt.",fr:"Le givre recouvre la page, puis la tour. Au printemps, la neige ne fondra pas."},
      {d:7,en:"Where ash mixes with the snow, the light of another tower is fading. Its Watchers have left it.",fr:"Là où la cendre se mêle à la neige, une autre tour faiblit. Ses Veilleurs l'ont quittée."},
      {d:10,en:"Chapter V · Ashen Vigil. To be continued.",fr:"Chapitre V · Ashen Vigil. À suivre.",col:LB.CH_COL[5]}],{tale:'outro'})}})();
