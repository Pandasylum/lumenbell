/* ---------- LB.tuto : les gestes réussis et les textes de l'écran « Tutoriel » (décision du 22 déc. 2026, docs/decisions/2026-12-22-tutoriel.md) ----------
   Onze entrées. Une entrée s'ouvre à la première réussite du geste, puis reste (clé commune lb-tuto, liste des identifiants) ; fermée, elle dit
   « À débloquer » et son chapitre (LB.TUTO_T.ch). Les gestes sont notés dans le code commun : LB.hero.stopped ('block', 'dodge', 'hold', 'release'),
   LB.hero.press refusé ('tot'), LB.hero.saute ('jump'), LB.parfait.arret ('parfait') et LB.parfait.contre ('riposte') ; signaux propres
   à un chapitre : 'still' (C2, cible à ne pas esquiver laissée passer), 'pierce' (C5 et C6, frapper une ouverture), 'hammer' (C6, un jet repoussé). note() écrit puis émet l'événement EV (window, detail {id}).
   Le dessin (panneau, scènes jouées par le moteur) est au hub, seul endroit où l'écran existe : site/src/js/09-tuto.js. */
LB.TUTO_T={ids:['block','dodge','riposte','parfait','tot','still','hold','release','jump','pierce','hammer'],ev:'lb-gesture',
  ch:{block:1,dodge:1,riposte:1,parfait:1,tot:1,still:2,hold:2,release:3,jump:4,pierce:5,hammer:6},   /* chapitre qui ouvre l'entrée */
  libre:['block','dodge','parfait']};   /* ouverts dès le début, sans avoir rien joué (Kevin : bloquer, 24 déc. 2026 ; esquiver et le critique, 29 déc.) */
/* Leçons en combat (décision du 23 déc. 2026, docs/decisions/2026-12-23-lecons.md) : chacune se joue jusqu'à sa première réussite, gardée par chapitre
   (lb-chN-lecon, effacée par « Réinitialiser la progression »), puis plus jamais. leconBouton(on) : le bouton d'action scintille tant que la leçon attend ; bat (s) : il s'enfonce à cette cadence, celle du sort à marteler. */
LB.lecon={faite:()=>LB.store.get(LB.key('lecon'),'0')==='1',reussie:()=>LB.store.set(LB.key('lecon'),'1')};
LB.leconBouton=(on,bat)=>{const w=LB.$('ward');if(!w)return;if(w.classList.contains('hint')!==!!on)w.classList.toggle('hint',!!on);if(w.classList.contains('bat')!==!!(on&&bat)){w.classList.toggle('bat',!!(on&&bat));w.style.setProperty('--bat',(bat||0)+'s')}};
LB.tuto={
  /* [titre, phrase] d'une entrée dans la langue courante */
  text(id){return{
    block:[LB._("Block","Bloquer"),LB._("Your light stops the attack cold.","Le coup s'arrête net contre ta lumière.")],
    dodge:[LB._("Dodge","Esquiver"),LB._("You step aside, and the attack lands next to you.","Tu fais un pas de côté, et le coup tombe à côté de toi.")],
    riposte:[LB._("Strike back","Riposter"),LB._("Stop every hit in a combo: your lantern strikes back.","Arrête tous les coups d'une série : ta lanterne répond.")],
    parfait:[LB._("Perfect timing","Le geste parfait"),LB._("If your timing is perfect, a spark of light stays in the air. Do it for a whole combo, and you strike twice.","Si ton geste tombe au moment parfait, un éclat de lumière reste en l'air. Une série entière, et tu frappes deux fois.")],
    tot:[LB._("Too early","Trop tôt"),LB._("If you press when nothing is coming, you are left open. If your lantern is smoking, wait.","Un appui dans le vide te laisse à découvert. Si ta lanterne fume, attends.")],
    still:[LB._("Feint","Feinte"),LB._("Some attacks are feints: they never reach you. If you react, you leave yourself open.","Certains coups sont des feintes : ils n'arrivent jamais jusqu'à toi. Si tu réponds, tu te découvres.")],
    hold:[LB._("Hold","Tenir"),LB._("A dome forms around you. If you hold it too long, it breaks.","Un dôme t'enveloppe. Tenu trop longtemps, il cède.")],
    release:[LB._("Release","Relâcher"),LB._("Your light rolls the spell into a small ball, ready to be sent back.","Ta lumière enroule le sort en une petite boule, prête à être renvoyée.")],
    /* gestes de la cour d'entraînement (site/src/js/09-cour.js) */
    pierce:[LB._("Pierce","Percer"),LB._("A weak spot opens for a moment. Strike before it closes.","Un point faible s'ouvre un instant. Frappe avant qu'il ne se referme.")],
    jump2:[LB._("Jump","Sauter"),LB._("You jump, and the obstacle passes under your feet. For a long jump, hold, then let go.","Tu bondis, et l'obstacle passe sous tes pieds. Pour un saut long, maintiens, puis relâche.")],
    hammer:[LB._("Mash","Marteler"),LB._("This attack just keeps pushing. Push it back, step by step.","Ce coup ne s'arrête pas, il pousse. Repousse-le, pas à pas.")],
    jump:[LB._("Jump","Sauter"),LB._("You jump, and the obstacle passes under your feet. For a long jump, hold, then let go.","Tu bondis, et l'obstacle passe sous tes pieds. Pour un saut long, maintiens, puis relâche.")]
  }[id]},
  /* entrée fermée : [état, phrase entière, puis la même en trois morceaux pour un médaillon] */
  ferme(id){const n=LB.ROMAN[LB.TUTO_T.ch[id]];const c=LB._('Chapter ','Chapitre ')+n;return[LB._('Locked','À débloquer'),LB._('Available in ','Accessible dans le ')+c,LB._('Available in','Accessible dans'),LB._('Chapter ','<i>le </i>Chapitre ')+n]},
  /* commande : m = 'pc' (souris et clavier), 'tel' (doigt) ou 'pad' (manette) ; *mot* en couleur, {t} = touche choisie. Bloquer, Tenir, Relâcher, Percer et Marteler : les phrases des leçons (LB.CONSIGNE) */
  cmd(id,m){const L=LB.CONSIGNE.find(c=>c.id===(id==='dodge'?'block':id));if(L)return LB.consigneMot(L,m);
    return{
      parfait:{pc:LB._("*Click* or press *{t}* at the very last moment.","*Clique* ou appuie sur *{t}* au tout dernier instant."),
        tel:LB._("*Tap* the screen at the very last moment.","*Touche* l'écran au tout dernier instant."),
        pad:LB._("Press *A* at the very last moment.","Appuie sur *A* au tout dernier instant.")}[m],
      jump:{pc:LB._("*Click* or press *{t}* when you reach the edge.","*Clique* ou appuie sur *{t}* arrivé au bord."),
        tel:LB._("*Tap* the screen when you reach the edge.","*Touche* l'écran arrivé au bord."),
        pad:LB._("Press *A* when you reach the edge.","Appuie sur *A* arrivé au bord.")}[m],
      jump2:{pc:LB._("*Click* or press *{t}* just before it reaches you.","*Clique* ou appuie sur *{t}* juste avant qu'il t'atteigne."),
        tel:LB._("*Tap* the screen just before it reaches you.","*Touche* l'écran juste avant qu'il t'atteigne."),
        pad:LB._("Press *A* just before it reaches you.","Appuie sur *A* juste avant qu'il t'atteigne.")}[m],
      tot:LB._("One hit, *one press*.","Un coup, *un appui*."),
      riposte:LB._("*Nothing to press*: it strikes on its own.","*Aucun appui* : elle part toute seule."),
      still:LB._("*Do not press.*","*N'appuie pas.*")
    }[id]},
  seen(){let a=[];try{a=JSON.parse(LB.store.get(LB.key('tuto'),'[]'))}catch(e){}return Array.isArray(a)?a.filter(x=>LB.TUTO_T.ids.includes(x)):[]},
  /* entrée ouverte dans l'écran Tutoriel et dans la cour : réussie, ou libre d'office. Les leçons, elles, ne regardent que seen() */
  ouvert(id){return LB.TUTO_T.libre.includes(id)||LB.tuto.seen().includes(id)},
  /* première réussite d'un geste : mémorise puis signale (une seule fois par entrée) */
  note(id){if(!LB.TUTO_T.ids.includes(id))return;const a=LB.tuto.seen();if(a.includes(id))return;a.push(id);
    LB.store.set(LB.key('tuto'),JSON.stringify(a));
    try{window.dispatchEvent(new CustomEvent(LB.TUTO_T.ev,{detail:{id}}))}catch(e){}}
};
