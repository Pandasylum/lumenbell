/* ---------- LB.tenir : ce qui arrive à un sort tenu, le même partout (docs/GRAMMAIRE-SORTS.md, « Le dôme ») ----------
   Un chapitre neuf ne recode rien : il décrit ses tenirs, ce module dit quand le dôme se brise et quand le coup compte. Les Chapitres II à IV ont leur propre code (39-tenirs.js, 20-p1-logic.js et 13-dome.js),
   né avant lui ; tests/tenirs.js joue chaque tenir de chaque chapitre et exige les mêmes suites de tous.
   Un tenir h = {a : le sort est sur lui, b : fin du tenir, ou instant où la boule repart, autour : il tourne autour de lui, sinon il passe par-dessus le dôme, vortex : tenir puis relâcher}. Le module y ajoute pris (heure où le dôme l'a pris), tombe (heure du coup après la casse), tard et res ('ok' ou 'rate').
   Le dôme d = LB.tenir.neuf({fatigue:()=>s, bris:()=>son}), un par phase ; L : les tenirs de la série ; t : horloge du jeu.
   - tard(d,L,t) : à l'appui, avant tout. Vrai si le sort l'a déjà touché : le dôme éclate, rien ne se tient, le chapitre ne lève pas la garde.
   - leve(d,t,debut) : jamais avant debut, le début visible du sort à tenir. Sinon, le bouton est enfoncé et le prochain coup est un tenir : le dôme se lève aussitôt, sans délai, aussi quand il était gardé en avance. La fatigue (d.f0) repart de zéro à chaque tenir réussi.
     relache(d,t) : bouton lâché.
   - pas(d,L,t) : à chaque pas de jeu ; rend les tenirs qui viennent de finir. Réussi, le chapitre compte un arrêt simple (ni parfait, ni série rompue) ; raté, un coup.
   - dessine(c,x,y,d,t,ca) : le dôme, son alerte de fatigue, ou ses éclats dans sa couleur ; ca : d'où le sort pesait. force(d,t) : 0 sans dôme, 1 levé (LB.flot, ce qui se resserre). */
LB.TENIR_T={passe:.1,grace:.3,chute:.14,boule:.2,fin:.12,ambre:.75};   /* passe : sans dôme, un sort qui passe dessus touche ce temps après le contact ; grace : pour lever le dôme sous ce qui l'entoure sans le toucher encore ;
   chute, boule : du dôme brisé au coup, un sort ou une boule qui retombe ; fin : relâché dans ce dernier instant, c'est tenu ; ambre : part de la fatigue où le dôme prévient */
LB.tenir=(()=>{const T=LB.TENIR_T,alerte=(d,t)=>d.t0!=null&&t-d.f0>T.ambre*d.fatigue(),
  brise=(d,t,bleu)=>{d.bleu=bleu||!(d.amb||alerte(d,t));d.brise=t;d.t0=null;if(d.bris)d.bris()};
  return{alerte,
    neuf:o=>Object.assign({t0:null,brise:null,bleu:true,amb:false},o),
    leve(d,t,debut){if(d.t0==null&&!(t<debut)){d.t0=d.f0=t;d.amb=false}},
    relache(d,t){d.amb=alerte(d,t);d.t0=null},
    tard(d,L,t){const h=L.find(h=>t<h.b&&(h.tombe!=null||h.res==='rate'));if(!h)return false;if(h.res&&!h.tard){h.tard=true;brise(d,t,true)}return true},
    pas(d,L,t){const F=[],finit=(h,r)=>{h.res=r;F.push(h);if(r==='ok')d.f0=t};let casse=d.t0!=null&&t-d.f0>d.fatigue();
      const leve=d.t0!=null&&!casse;
      for(const h of L){if(h.res||t<h.a)continue;
        if(h.tombe!=null){if(t>=h.tombe)finit(h,'rate');continue}
        if(h.pris==null){if(leve)h.pris=t;else{if(t>=h.a+(h.autour?T.grace:T.passe))finit(h,'rate');continue}}
        if(leve&&t<h.b)continue;
        if(h.vortex?!leve&&!casse&&t>=h.b-LB.hero.dur('dodge').act:t>=h.b-(casse?0:T.fin)){finit(h,'ok');continue}
        h.tombe=t+(h.vortex?T.boule:T.chute);casse=true}   /* lâché trop tôt, à bout de fatigue, ou boule gardée trop longtemps */
      if(casse)brise(d,t);
      return F},
    force:(d,t)=>d.t0!=null?LB.domeAlpha(t-d.t0):d.brise!=null?Math.max(0,1-Math.pow((t-d.brise)/T.chute,2)):0,
    dessine(c,x,y,d,t,ca){const u=d.brise!=null?t-d.brise:-1;
      if(u>=0&&u<LB.DOME_CRUSH&&d.t0==null)LB.domeCrush(c,x,y,LB.DOME_FX.r,u/LB.DOME_CRUSH,{bleu:d.bleu,ca});
      else if(d.t0!=null)LB.drawDome(c,x,y,{a:LB.domeAlpha(t-d.t0),t,warn:alerte(d,t)})}}})();
