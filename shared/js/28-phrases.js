/* ---------- LB.phrase : une phrase sur le monde, au hasard, sur l'écran de texte d'une phase (Kevin, 30 déc. 2026 ; docs/decisions/2026-12-30-phrases-du-monde.md) ----------
   Un détail inutile, donné comme une vraie information : huit par tour, avec les lieux de la carte proches d'elle. Rien sur l'histoire, les boss ni les tours suivantes ; le centre et ses nuages seulement à la tour VII, en rumeurs ; textes validés par Kevin, ne rien ajouter sans lui.
   LB.phrase() tire une phrase de la tour (LB.id), jamais deux fois de suite la même, et la rend dans la langue du jeu ; LB.phrase.meme() : la même, si la langue a changé.
   Le dernier tirage reste le temps de la session (sessionStorage), hors de la sauvegarde. Le tirage ne touche pas à Math.random : les sorts et les tests gardent le leur. Posée par LB.fondTexte. */
LB.PHRASES={
  ch1:()=>[
    LB._('In Kroazen, there is a market every eight days. People come from Gevail and Cuan.','À Kroazen, il y a un marché tous les huit jours. On y vient de Gevail et de Cuan.'),
    LB._('Gevail has eleven forges. Six of them make nothing but nails.',"Gevail compte onze forges. Six ne font que des clous."),
    LB._('The volcano at Marvorin smokes all year. Shepherds watch the smoke to read the wind.',"Le volcan de Marvorin fume toute l'année. Les bergers s'en servent pour connaître le vent."),
    LB._('The tallest tower in Aelwid has four hundred and twelve steps. The novices sweep them every morning.',"La plus haute tour d'Aelwid a quatre cent douze marches. Les novices les balaient chaque matin."),
    LB._('An old story says the moon once bathed in Lake Golau and left its light there.',"Un vieux récit dit que la lune s'est baignée dans le lac Golau et qu'elle y a laissé sa lumière."),
    LB._('In winter, carts cross the bridge one at a time. The horses are blindfolded.',"En hiver, les chariots passent le pont un par un. On bande les yeux des chevaux."),
    LB._('Four roads meet in Kroazen. The one heading north has no name.',"Quatre routes se croisent à Kroazen. Celle du nord n'a pas de nom."),
    LB._('The children of Gevail say the mountain snores. The old blacksmiths tell them not to wake it.',"Les enfants de Gevail disent que la montagne ronfle. Les vieux forgerons leur répondent de ne pas la réveiller.")],
  ch2:()=>[
    LB._('The port of Cuan has forty boats. Each one is named after an ancestor.',"Le port de Cuan compte quarante barques. Chacune porte le nom d'un ancêtre."),
    LB._('In Cuan, herring is salted in oak barrels. It keeps for two winters.',"À Cuan, on sale le hareng dans des tonneaux de chêne. Il se garde deux hivers."),
    LB._('On full-moon nights, the Distaw Sea rises as high as three men.',"Les nuits de pleine lune, la mer de Distaw monte de trois hauteurs d'homme."),
    LB._('In Cuan, people keep their voices down while they mend the nets. The fishermen think the fish can hear them.',"À Cuan, on répare les filets à voix basse. Les pêcheurs pensent que le poisson entend."),
    LB._('In the stories of Cuan, the tide is a woman who lost her comb. She comes back to look for it twice a day.',"Dans les récits de Cuan, la marée est une femme qui a perdu son peigne. Elle revient le chercher deux fois par jour."),
    LB._('Distaw sailors never whistle on board. Anyone who does has to buy the crew a meal.',"Les marins de Distaw ne sifflent jamais à bord. Celui qui siffle paie le repas de l'équipage."),
    LB._('From Cuan, it takes a full night by boat to reach Lanv Spire. Boats always leave when the tide is going out.',"De Cuan, il faut une nuit de barque pour atteindre la Flèche Lanv. On part toujours à marée descendante."),
    LB._('In Cuan, the first catch of the year is thrown back. People say the sea counts its fish.',"À Cuan, on rejette à l'eau la première prise de l'année. On dit que la mer compte ses poissons.")],
  ch3:()=>[
    LB._('The roofs of Suantry are covered in moss. In summer, people water them to keep them from catching fire.',"Les toits de Suantry sont couverts de mousse. On les arrose en été, contre le feu."),
    LB._('In Suantry, an oak is planted for every birth. The oldest is four hundred years old.',"À Suantry, on plante un chêne à chaque naissance. Le plus vieux a quatre cents ans."),
    LB._('Argoll honey is almost black. In Kroazen, one jar trades for two sacks of salt.',"Le miel d'Argoll est presque noir. À Kroazen, un pot s'échange contre deux sacs de sel."),
    LB._('The fir trees of Argoll grow so close together that rain takes an hour to reach the ground.',"Les sapins d'Argoll sont si serrés que la pluie met une heure à toucher le sol."),
    LB._('In a Suantry folktale, the fox stole its color from the sunset. It has only come out at night since.',"Selon un conte de Suantry, le renard a volé sa couleur au soleil couchant. Depuis, il ne sort que la nuit."),
    LB._('In Suantry, every child falls asleep to the same lullaby. The oldest villagers learned it from their grandparents.',"À Suantry, tous les enfants s'endorment avec la même berceuse. Les plus vieux l'ont apprise de leurs grands-parents."),
    LB._('There are no marked paths in Argoll. People find their way by the bits of wool tied to branches.',"Aucun chemin n'est tracé dans Argoll. On s'y repère à des brins de laine noués aux branches."),
    LB._('The elders of Suantry say the trees move around in winter. They count them again in the spring.',"Les anciens de Suantry disent que les arbres changent de place en hiver. Ils les recomptent au printemps.")],
  ch4:()=>[
    LB._('Houses in Fonn have two doors, one at ground level and one under the roof. The upper one was the winter door.',"Les maisons de Fonn ont deux portes, une en bas et une sous le toit. La seconde servait en hiver."),
    LB._('The Uminn River starts in the mountains. Its water takes twelve days to reach the sea, near Cuan.',"La rivière d'Uminn naît dans les montagnes. Elle met douze jours à rejoindre la mer, près de Cuan."),
    LB._('In Uminn, horses are shod with long nails to grip the ice. The nails come from Gevail.',"En Uminn, on ferre les chevaux avec des clous longs, pour la glace. Ces clous viennent de Gevail."),
    LB._('The hares of Uminn stay white all year. Hunters spot them by their shadows.',"Les lièvres d'Uminn restent blancs toute l'année. Les chasseurs les repèrent à leur ombre."),
    LB._('In the old stories of Uminn, winter is a bear lying on top of the sun. It gets up when the thaw comes.',"Dans les vieux récits d'Uminn, l'hiver est un ours couché sur le soleil. Il se lève au dégel."),
    LB._('In Fonn, a rope ran from house to house. On stormy days, people held on to it to visit their neighbors.',"À Fonn, une corde reliait toutes les maisons. On la suivait les jours de tempête pour aller chez le voisin."),
    LB._('In Uminn, the night lasts a whole month in the middle of winter. Every day, people cut a notch in the door to keep count.',"En Uminn, la nuit dure un mois au cœur de l'hiver. Chaque jour, on fait une entaille dans la porte pour ne pas perdre le compte."),
    LB._('A story from Uminn says that snow is made of forgotten words. It falls harder near old houses.',"Un récit d'Uminn dit que la neige est faite des mots oubliés. Elle tombe plus fort près des vieilles maisons.")],
  ch5:()=>[
    LB._('Bread in Folsk is gray. The rye grows in soil mixed with ash.',"Le pain de Folsk est gris. Le seigle y pousse dans une terre mêlée de cendre."),
    LB._('Auden had only one well, a hundred and eighty feet deep. It took two men to pull up the bucket.',"Auden n'avait qu'un puits, profond de trente brasses. Il fallait deux hommes pour remonter le seau."),
    LB._('In Naust, people bring their boats inside their houses for the winter. The families sleep upstairs.',"À Naust, on rentre les bateaux dans les maisons pour l'hiver. Les familles dorment à l'étage."),
    LB._('Wool from Folsk has to be washed three times before it can be spun.',"Il faut laver trois fois la laine de Folsk avant de la filer."),
    LB._('In Naust, they say the islands sit on the backs of whales. Maps of the coast are redrawn every ten years.',"À Naust, on raconte que les îles sont posées sur des baleines. Les cartes de la côte sont refaites tous les dix ans."),
    LB._('In Naust, every family paints its door a different blue. The children keep their parents\' color.',"À Naust, chaque famille peint sa porte d'un bleu différent. Les enfants gardent la couleur de leurs parents."),
    LB._('When they left, the families of Auden each took a stone from their fireplace. They built it into their new homes in Naust.',"En partant, les familles d'Auden ont pris une pierre de leur cheminée. Elles l'ont remise dans leur nouvelle maison, à Naust."),
    LB._('In Folsk, people share a loaf of bread before every journey. They say those who share it will always meet again.',"En Folsk, on partage un pain avant chaque départ. On dit que ceux qui en ont mangé se retrouvent toujours.")],
  ch6:()=>[
    LB._('In Vaka, people sleep in two stretches. In the middle of the night, they get up to eat soup.',"À Vaka, on dort en deux fois. Au milieu de la nuit, on se lève pour manger la soupe."),
    LB._('In Reyk, fish is smoked over juniper wood. On clear days, the smoke can be seen as far as Vaka.',"À Reyk, on fume le poisson au bois de genévrier. Par temps clair, la fumée se voit depuis Vaka."),
    LB._('The stones of the rampart come from Marvorin. Some still bear the mark of the man who cut them.',"Les pierres du rempart viennent de Marvorin. Certaines portent encore la marque du carrier."),
    LB._('In Skarth, the wind has a different name each season. The autumn wind is called the Tanner.',"À Skarth, le vent change de nom à chaque saison. Celui d'automne s'appelle le Tanneur."),
    LB._('In a story from Reyk, the stars are holes in an old coat. Every winter, a tailor sews one up.',"Dans un récit de Reyk, les étoiles sont les trous d'un vieux manteau. Un tailleur en recoud un chaque hiver."),
    LB._('It takes forty days to walk all the way around the rampart. The guards there watch the inside, and no one has told them why.',"Il faut quarante jours pour faire le tour du rempart à pied. Les gardes y surveillent l'intérieur, et personne ne leur a dit pourquoi."),
    LB._('In Vaka, no one puts a bed against the wall that faces the rampart.',"À Vaka, aucun lit n'est placé contre le mur qui fait face au rempart."),
    LB._('In Reyk, children hop around the well on one foot. They call it going around the rampart. The loser has to be the guard.',"À Reyk, les enfants sautent à cloche-pied autour du puits. Ils appellent ça le tour du rempart. Le perdant devient le garde du jeu.")],
  ch7:()=>[
    LB._('The Aelwid calendar has thirteen moons. The last one is only nine days long.',"Le calendrier d'Aelwid compte treize lunes. La dernière n'a que neuf jours."),
    LB._('It takes twenty-six days to walk from Cuan to Naust. Peddlers make the trip once a year.',"De Cuan à Naust, il faut vingt-six jours de marche. Les colporteurs font la route une fois par an."),
    LB._('In the oldest tale of Marvorin, the mountains used to walk. They sat down to wait for the snow.',"Selon le plus vieux conte de Marvorin, les montagnes marchaient. Elles se sont assises pour attendre la neige."),
    LB._('Maps show nothing but clouds at the center. No mapmaker has ever seen them lift.',"Les cartes ne montrent que des nuages au centre. Aucun dessinateur ne les a vus se lever."),
    LB._('The rampart\'s arrow slits face inward.',"Les meurtrières du rempart donnent vers l'intérieur."),
    LB._('In Vaka, people say a bell rings under the clouds. When the elders hear it, they stop talking.',"À Vaka, on raconte qu'une cloche sonne sous les nuages. Les anciens arrêtent de parler quand ils l'entendent."),
    LB._('Migrating birds go around the rampart. The hunters of Reyk know their route by heart.',"Les oiseaux migrateurs contournent le rempart. Les chasseurs de Reyk connaissent leur route par cœur."),
    LB._('In an old story from Uminn, the center was once a lake. One morning, the clouds settled on it and never left.',"Dans un vieux récit d'Uminn, le centre était un lac. Un matin, les nuages s'y sont couchés et ne sont plus repartis.")]
};
LB.phrase=(()=>{const cle=()=>'lb-phrase-'+LB.id;let i=-1;
  const garde=v=>{try{if(v==null)return +(sessionStorage.getItem(cle())||-1);sessionStorage.setItem(cle(),v)}catch(e){}return i};
  const hasard=n=>{try{return crypto.getRandomValues(new Uint32Array(1))[0]%n}catch(e){return Date.now()%n}};
  const dit=()=>{const f=LB.PHRASES[LB.id];return f&&i>=0?f()[i]:''};
  const tire=()=>{const f=LB.PHRASES[LB.id];if(!f)return'';const n=f().length,d=garde();i=d>=0&&d<n?(d+1+hasard(n-1))%n:hasard(n);garde(i);return dit()};
  tire.meme=dit;return tire})();
