/* C2, les sorts qui balaient. __AP : la règle de Kevin (c2-dessus-dessin.js), dôme levé le sort passe par-dessus ; il faut tenir pour de vrai, le temps qu'il passe. */
const FI_D=(()=>{const cs=['tient','rien','bref'],AV="Aujourd'hui. Le sort passe à travers le dôme comme s'il n'était pas là, et un simple appui bref suffit à l'éviter.",AP="Proposé. Dôme levé, il monte sur la courbe, passe par-dessus et continue sa route. Sans dôme, ou relâché trop tôt, il traverse le Veilleur, qui est touché. Vitesse et annonce ne changent pas.",
    b=(n,o)=>Object.assign({n,modes:cs,len:2.6,av:1.3,avant:AV,apres:AP},o);
  return{titre:'Chapitre II · Rayons et vagues',NOM:{tient:'Il tient',rien:'Il ne fait rien',bref:'Appui bref'},
    issue:(ok,m,ap)=>ok?ap?'il passe par-dessus le dôme':m==='bref'?'un appui bref suffit':'il passe à travers le dôme':m==='rien'?'pas de dôme, il traverse : touché':'relâché, il traverse : touché',scenes:[
    b('Rayon',{sort:'beam',k:'beam',max:1}),b('Vague',{sort:'kwave',k:'kwave',max:1,len:2.8}),b("Au ras de l'eau, puis mur",{sort:'bolt',rage:1,garde:q=>q.hold,len:4.4}),b('Rayons croisés',{sort:'cross',k:'lbeam',f2:1,garde:q=>q.k==='lbeam',len:4.2}),b('Ancre',{sort:'anchor',f2:1,garde:q=>q.k==='moon'||q.k==='anch',k:'moon',len:3.2}),b('Roue',{sort:'bell',f2:1,rage:2,dk:'hard',len:3,av:1.2})]}})();
window.PLA=JOUE_C2(FI_D);
