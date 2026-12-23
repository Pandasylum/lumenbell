/* C4, raté (règle de Kevin, 23 déc. 2026, tous chapitres) : sous un dôme levé (relâché trop tôt, ou fatigue), il se brise tout de suite, le sort se referme sur le Veilleur pendant CASSE.chute, puis le touche ; sans dôme, le sort se referme sur lui de la même façon.
   tard4 : trop tard, le sort l'a touché et passe encore ; l'appui lève un dôme qui éclate aussitôt, un seul coup compté.
   br4(q) : lance la casse au premier appel, vrai quand le sort l'atteint. dome4(a) : plus de dôme entier pendant qu'il éclate. brise4 : les éclats (LB.domeCrush), dans la couleur du dôme.
   pince4 : ce qui tourne autour de lui se resserre depuis S.serre, puis reprend sa place. colle4 : le souffle s'écarte autour du dôme et colle au Veilleur quand il n'y en a pas. */
const CASSE={chute:.14,serre:.62,rend:.5,angle:-1.2,ambre:.75,colle:.5},
  br4=q=>{if(q.br==null){q.br=S.serre=gt;S.brise={t:gt,bleu:gt-S.pressT<CASSE.ambre*LB.HERO_T.release.fatigue[S.dk]};son('eclat')}return gt>=q.br+CASSE.chute-1e-6},
  tard4=()=>{const r=S.rt4;if(!r||gt>r.e)return false;if(!r.v){r.v=1;S.brise={t:gt,bleu:true};son('eclat')}return true},
  casse4=()=>window.__AP&&S.brise&&gt>=S.brise.t&&gt-S.brise.t<LB.DOME_CRUSH?gt-S.brise.t:-1,dome4=a=>casse4()<0?a:0,
  brise4=(c,x,y)=>{const u=casse4();if(u>=0)LB.domeCrush(c,x,y,LB.DOME_FX.r,u/LB.DOME_CRUSH,{ca:CASSE.angle,bleu:S.brise.bleu})},
  pince4=()=>{const u=window.__AP&&S.serre!=null?gt-S.serre:-1;if(u<0)return 1;return 1-CASSE.serre*(u<CASSE.chute?Math.pow(u/CASSE.chute,2):1-es((u-CASSE.chute)/CASSE.rend))},
  colle4=(R,T)=>{if(!window.__AP)return 1;if(T<R.h1-.12||R.k4==null){const u=S.brise?gt-S.brise.t:-1,a=S.held?LB.domeAlpha(gt-S.pressT):0;R.k4=u>=0?1-CASSE.colle*Math.pow(cl(u/CASSE.chute),2):1-CASSE.colle*Math.pow(1-a,3)}return R.k4};
