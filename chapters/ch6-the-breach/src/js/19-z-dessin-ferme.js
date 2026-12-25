/* ---------- ce que le jeu voit du dessin ---------- */
const PLANS6={1:P1};
/* un coup reçu : l'éclat sur lui, et, si c'est le silence rompu, le trait de lumière de l'œil derrière la porte. d : secondes depuis le coup */
const touche=(c,F,d)=>{if(d<0||d>.7)return;const P=[HX+14,HY-78];if(F.dos===1&&d<.34){const k=1-d/.34,E=[D6.PX,330];c.save();c.globalCompositeOperation='screen';c.globalAlpha=k;rai(c,E,Math.atan2(P[1]-E[1],P[0]-E[0]),Math.hypot(P[0]-E[0],P[1]-E[1])+30,5,17*k+3,.9,'196,140,255');c.restore()}impact6(c,P[0],P[1],d,1.1,71,PI);CD.choc(c,P[0],P[1],d,.9,7)};
return{D6,touche,scene:SCENES_F,films:FILMS_F,/* la tête de Nocthrys, vue de face (menu) */tete(c){FACE6.init(1);FACE6.tete(c,.04,0,0)},PLANS:PLANS6,rendre,prepare,restes:{porte:()=>restes6([[PORTE_L(),{xc:740,xf:740}]]),gardiens:()=>restes6([[GARDIENS_F(),{}]])},
  /* n : la phase ; chacune ne cuit que son lieu et ce qu'elle montre. scenes() : ce qui ne sert qu'aux scènes d'entrée et de fin */
  init(n){VH.init();D6.init(n);if(n>1){blocs();brasInit()}PLANS6[n].init()},/* tout oublier en quittant la phase ; rien n'est vidé sur place : le plan en cours peut encore tenir un calque cassé */libere(){for(const o of [D6.F,VH.Q,VD.Q,PART6])for(const k in o)delete o[k];CUIT6.clear()},scenes:SCENES_F.init,rend(n){SCENES_F.libere(n===1)}};
})();
