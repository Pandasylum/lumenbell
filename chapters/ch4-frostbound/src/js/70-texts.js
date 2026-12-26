/* ---------- textes validés (docs/textes/ch4.md, mot pour mot) : récit seulement, aucune aide de jeu ---------- */
const TXT={
  1:{eye:()=>_('Phase I','Phase I'),boss:()=>_('The Frost Brethren','Les Frères de givre'),
    entree:()=>_("On the terrace, the brothers quietly recite the day's page. The snow no longer melts on their shoulders. They no longer know what the words mean.",'Sur la terrasse, des frères récitent à mi-voix la page du jour. La neige ne fond plus sur leurs épaules. Ils ne savent plus ce que disent les mots.'),
    fin:()=>_('At the end of the terrace, a frozen chain runs down under the stone floor and pulls tight. Behind the door, the watch has never stopped.',"Au bout de la terrasse, une chaîne gelée plonge sous les dalles et se tend. Derrière la porte, la garde n'a jamais cessé."),
    mort:()=>_("Snow buries the Watcher's footprints, just as it buried the road.",'La neige comble les traces du Veilleur, comme elle a comblé la route.')},
  2:{eye:()=>_('Phase II','Phase II'),boss:()=>_('The Sentinel','La Sentinelle'),
    entree:()=>_("In front of the archive door, a suit of Watcher's armor is frozen to the ground. A scrap of blue cloak still hangs from its shoulders.",'Devant la porte des archives, une armure de Veilleur est soudée au sol par le gel. Un lambeau de cape bleue pend encore à ses épaules.'),
    fin:()=>_('The helmet is empty. Behind the armor, the door has been open all along.',"Le heaume est vide. Derrière l'armure, la porte est ouverte depuis toujours."),
    mort:()=>_("For a moment, the ice holds the Watcher's reflection. Then it fades, like all the others before it.","La glace garde un instant le reflet du Veilleur, puis l'efface, comme ceux d'avant lui.")},
  3:{eye:()=>_('Phase III','Phase III'),boss:()=>_('The Frost Scribe','Le Scribe de givre'),
    entree:()=>_('Deep in the archives, a man copies the same page with a black quill. The brothers only do what he does. He does not look up.',"Au fond des archives, un homme recopie la même page d'une plume noire. Les frères ne font que l'imiter. Il ne lève pas les yeux."),
    fin:()=>_('The room closes in around the Scribe again. The last memory breaks free. At the bottom of the page, a name has finally been written.','La salle se referme autour du Scribe. Le dernier souvenir se détache. Au bas de la page, un nom, enfin écrit.'),
    mort:()=>_('The page closes over the Watcher. It stays blank, as if no one had ever come.',"La page se referme sur le Veilleur. Elle reste blanche, comme si personne n'était venu."),
    /* une fois la plume partie : le nom, la défaite, et la naissance pour les lecteurs d'écran */
    boss2:()=>_('The Great White','Le Grand Blanc'),
    mort2:()=>_('The Great White swallows the Watcher without a sound. His lantern glows a moment longer in its jaws, then freezes.','Le Grand Blanc engloutit le Veilleur sans un bruit. Sa lanterne brille encore un instant dans la gueule, puis se fige.'),
    naissance:()=>_('The quill leaves his hand and swims toward the pages. A fin cuts through the snow in the archives.','La plume quitte sa main et nage vers les feuillets. Un aileron fend la neige des archives.')}};
function applyLang(){document.documentElement.lang=LB.lang.cur;$('retryBtn').textContent=_('Retry','Réessayer');$('skip').textContent=_('Skip ›','Passer ›');LB.wardSym();if(S.mode!=='menu')vies()}
