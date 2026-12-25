/* la phase affichée : la page entre une fois dans chacune, puis passe de l'une à l'autre */
let PH_=0;const phase_=n=>{if(PH_===n)return;PH_=n;gt=60;enterPhase(n,{first:true});LB.menu.hide();LB.card.hide();LB.mem.enter('p'+n)};
