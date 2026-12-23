/* ---------- LB.tuto : les gestes réussis et les textes de l'écran « Tutoriel » (décision du 22 déc. 2026, docs/decisions/2026-12-22-tutoriel.md) ----------
   Neuf entrées. Une entrée s'ouvre à la première réussite du geste, puis reste (clé commune lb-tuto, liste des identifiants) ; fermée, elle dit
   « À débloquer » et son chapitre (LB.TUTO_T.ch). Les gestes sont notés dans le code commun : LB.hero.stopped ('block', 'dodge', 'hold', 'release'),
   LB.hero.press refusé ('tot'), LB.hero.saute ('jump'), LB.parfait.arret ('parfait') et LB.parfait.contre ('riposte') ; le seul signal propre à un
   chapitre est 'still' (cible à ne pas esquiver laissée passer). note() écrit puis émet l'événement EV (window, detail {id}).
   Le dessin (panneau, scènes jouées par le moteur) est au hub, seul endroit où l'écran existe : site/src/js/09-tuto.js. */
LB.TUTO_T={ids:['block','dodge','riposte','parfait','tot','still','hold','release','jump'],ev:'lb-gesture',
  ch:{block:1,dodge:1,riposte:1,parfait:1,tot:1,still:2,hold:2,release:3,jump:4}};   /* chapitre qui ouvre l'entrée */
/* Leçons en combat (décision du 23 déc. 2026, docs/decisions/2026-12-23-lecons.md) : chacune se joue jusqu'à sa première réussite, gardée par chapitre
   (lb-chN-lecon, effacée par « Réinitialiser la progression »), puis plus jamais. leconBouton(on) : le bouton d'action bat tant que la leçon attend. */
LB.lecon={faite:()=>LB.store.get(LB.key('lecon'),'0')==='1',reussie:()=>LB.store.set(LB.key('lecon'),'1')};
LB.leconBouton=on=>{const w=LB.$('ward');if(w&&w.classList.contains('hint')!==!!on)w.classList.toggle('hint',!!on)};
LB.tuto={
  /* [titre, phrase] d'une entrée dans la langue courante */
  text(id){return{
    block:[LB._("Block","Bloquer"),LB._("The blow stops dead against your light.","Le coup s'arrête net contre ta lumière.")],
    dodge:[LB._("Dodge","Esquiver"),LB._("You slip aside, and the blow lands beside you.","Tu fais un pas de côté, et le coup tombe à côté de toi.")],
    riposte:[LB._("Strike back","Riposter"),LB._("Stop every blow of a series: your lantern answers.","Arrête tous les coups d'une série : ta lanterne répond.")],
    parfait:[LB._("The perfect block","Le geste parfait"),LB._("A shard of light stays in the air. A whole series of them, and you strike twice.","Un éclat de lumière reste en l'air. Une série entière, et tu frappes deux fois.")],
    tot:[LB._("Too early","Trop tôt"),LB._("Press at nothing and you are left open. If your lantern smokes, wait.","Un appui dans le vide te laisse à découvert. Si ta lanterne fume, attends.")],
    still:[LB._("Stand still","Rester en place"),LB._("Some blows are only decoys: they fade before they reach you.","Certains coups ne sont que des leurres : ils se dissipent devant toi.")],
    hold:[LB._("Hold","Tenir"),LB._("A dome wraps around you. Held too long, it gives way.","Un dôme t'enveloppe. Tenu trop longtemps, il cède.")],
    release:[LB._("Release","Relâcher"),LB._("Your light swallows the spell, then throws it back.","Ta lumière avale le sort, puis le renvoie.")],
    jump:[LB._("Jump","Sauter"),LB._("You leap, and the obstacle passes beneath your feet. For a long jump, hold, then let go.","Tu bondis, et l'obstacle passe sous tes pieds. Pour un saut long, maintiens, puis relâche.")]
  }[id]},
  ferme(id){const n=LB.ROMAN[LB.TUTO_T.ch[id]];return[LB._('To unlock','À débloquer'),LB._('Chapter ','Chapitre ')+n]},
  /* commande : m = 'pc' (souris et clavier), 'tel' (doigt) ou 'pad' (manette) ; *mot* en couleur, {t} = touche choisie. Bloquer, Tenir et Relâcher : les phrases des leçons (LB.CONSIGNE) */
  cmd(id,m){const L=LB.CONSIGNE.find(c=>c.id===(id==='dodge'?'block':id));if(L)return LB.consigneMot(L,m);
    return{
      parfait:{pc:LB._("*Click* or press *{t}* at the very last instant.","*Clique* ou appuie sur *{t}* au tout dernier instant."),
        tel:LB._("*Tap* the screen at the very last instant.","*Touche* l'écran au tout dernier instant."),
        pad:LB._("Press *A* at the very last instant.","Appuie sur *A* au tout dernier instant.")}[m],
      jump:{pc:LB._("*Click* or press *{t}* at the edge.","*Clique* ou appuie sur *{t}* arrivé au bord."),
        tel:LB._("*Tap* the screen at the edge.","*Touche* l'écran arrivé au bord."),
        pad:LB._("Press *A* at the edge.","Appuie sur *A* arrivé au bord.")}[m],
      tot:LB._("One blow, *one press*.","Un coup, *un appui*."),
      riposte:LB._("*Nothing to press*: it strikes on its own.","*Aucun appui* : elle part toute seule."),
      still:LB._("*Do not press.*","*N'appuie pas.*")
    }[id]},
  seen(){try{const a=JSON.parse(LB.store.get(LB.key('tuto'),'[]'));return Array.isArray(a)?a.filter(x=>LB.TUTO_T.ids.includes(x)):[]}catch(e){return[]}},
  /* première réussite d'un geste : mémorise puis signale (une seule fois par entrée) */
  note(id){if(!LB.TUTO_T.ids.includes(id))return;const a=LB.tuto.seen();if(a.includes(id))return;a.push(id);
    LB.store.set(LB.key('tuto'),JSON.stringify(a));
    try{window.dispatchEvent(new CustomEvent(LB.TUTO_T.ev,{detail:{id}}))}catch(e){}}
};
