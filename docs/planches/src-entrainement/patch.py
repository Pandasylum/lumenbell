# le bouton, sur la scène du tutoriel
rep("""'<li><div class="tu-sc"><canvas aria-hidden="true"></canvas></div>""","""'<li><div class="tu-sc"><canvas aria-hidden="true"></canvas><button type="button" class="tu-go"></button></div>""")
rep("const L=el.querySelector('.tu-li');for(const id of LB.TUTO_T.ids)","{const g=el.querySelector('.tu-go');g.textContent=LB._(\"Train\",\"S'entraîner\");g.addEventListener('click',()=>ENTRAINE.ouvre(cur))}const L=el.querySelector('.tu-li');for(const id of LB.TUTO_T.ids)")
rep("m.hidden=!ok;if(ok)commande();","m.hidden=!ok;if(ok)commande();el.querySelector('.tu-go').hidden=!ENTRAINE.vers(id);")
# « Rester en place » devient « Feinte » (Kevin, 23 déc. 2026) ; phrase nouvelle, à valider
rep("""still:[LB._("Stand still","Rester en place"),LB._("Some blows are only decoys: they fade before they reach you.","Certains coups ne sont que des leurres : ils se dissipent devant toi.")]""","""still:[LB._("Feint","Feinte"),LB._("Some blows are feints: they never reach you. Answer one, and you leave yourself open.","Certains coups sont des feintes : ils n'arrivent jamais jusqu'à toi. Si tu réponds, tu te découvres.")]""")
# poussière du héros accordée à la lumière de la cour (au codage : une couleur en option dans shared/js/27-contre.js)
rep("c.fillStyle=q?'#8d86ad':'#5d5882'","c.fillStyle=(LB.POUDRE||['#5d5882','#8d86ad'])[q]")
# le succès de la cour (Kevin, 24 déc. 2026 : « Souvenir de jeunesse », « pour ceux qui passe dans le tuto ») ; phrase, condition et titre anglais proposés
rep(' {id:"V-chimes",grp:"V"',''' {id:"V-cour",grp:"V",g:"cour",t:{en:"The Good Old Days",fr:"Souvenir de jeunesse"},h:{en:"A yard, a branch, one very small flame.",fr:"Une cour, une branche, une toute petite flamme."},c:{en:"Land one move in the training yard.",fr:"Réussis un geste dans la cour d’entraînement."}},
 {id:"V-chimes",grp:"V"''')
# gravure : la branche fourchue du novice et sa petite lanterne, pendue à sa corde
rep("   case'dodge':c.moveTo(-9,40)","   case'cour':c.moveTo(-8,46);c.quadraticCurveTo(-5.5,38,-5.5,31);c.quadraticCurveTo(-6,26,-9,22.5);c.moveTo(-5.5,31);c.quadraticCurveTo(-3,24,5,22.5);c.moveTo(-6.4,38);c.quadraticCurveTo(-11.5,37,-11.5,32.5);c.quadraticCurveTo(-7,33,-6.4,38);c.moveTo(5,22.5);c.lineTo(5,27);c.moveTo(1,30.5);c.lineTo(5,27);c.lineTo(9,30.5);c.closePath();c.moveTo(2,30.5);c.lineTo(2.4,41);c.lineTo(7.6,41);c.lineTo(8,30.5);c.moveTo(5,33);c.quadraticCurveTo(7.2,36.6,5,38.4);c.quadraticCurveTo(2.8,36.6,5,33);break;\n   case'dodge':c.moveTo(-9,40)")
# le geste parfait : la phrase dit quand (Kevin, 24 déc. 2026 : « si ton timing de parade est parfait ») ; « blocage », car « parade » est banni par le glossaire ; à valider
rep('LB._("A shard of light stays in the air. A whole series of them, and you strike twice.","Un éclat de lumière reste en l\'air. Une série entière, et tu frappes deux fois.")','LB._("If your block is perfectly timed, a shard of light stays in the air. A whole series of them, and you strike twice.","Si ton blocage tombe au moment parfait, un éclat de lumière reste en l\'air. Une série entière, et tu frappes deux fois.")')
# relâcher : une petite boule, à renvoyer quand elle tremble (Kevin, 24 déc. 2026 ; déjà la règle de docs/GRAMMAIRE-SORTS.md) ; à valider
rep('LB._("Your light swallows the spell, then throws it back.","Ta lumière avale le sort, puis le renvoie.")','LB._("Your light winds the spell into a small ball, ready to be sent back.","Ta lumière enroule le sort en une petite boule, prête à être renvoyée.")')
assert s.count('at the moment of contact.')==6==s.count('au moment du contact.'),(s.count('at the moment of contact.'),s.count('au moment du contact.'))
s=s.replace('at the moment of contact.','when it trembles.').replace('au moment du contact.','quand elle tremble.')
# la musique du hub se tait dans la cour, et revient à la sortie (Kevin, 24 déc. 2026)
rep("function bell(n,delay,vol){const c=CH(n)","window.HUB_AMB=amb;\nfunction bell(n,delay,vol){const c=CH(n)")
# Bloquer ouvert dès le début, les autres disent où ils s'apprennent (Kevin, 24 déc. 2026 : « accessible dans le chapitre X »)
rep("return Array.isArray(a)?a.filter(x=>LB.TUTO_T.ids.includes(x)):[]}catch(e){return[]}}","const v=Array.isArray(a)?a.filter(x=>LB.TUTO_T.ids.includes(x)):[];return v.includes('block')?v:['block',...v]}catch(e){return['block']}}")
rep("return[LB._('To unlock','À débloquer'),LB._('Chapter ','Chapitre ')+n]}","const c=LB._('Chapter ','Chapitre ')+n;return[LB._('To unlock','À débloquer'),LB._('Available in ','Accessible dans le ')+c,LB._('','<i>le </i>')+c,LB._('Available in','Accessible dans')]}")
rep("b.innerHTML=svg(IC.lock)+'<span>'+f[0]+'</span><b>'+f[1]+'</b>'}","b.innerHTML=svg(IC.lock)+'<span>'+f[3]+'</span><b>'+f[2]+'</b>'}")
s=s.replace("window.HUB_AMB=amb;","window.HUB_AMB=amb;window.HUB_TUTO=on=>tuto(on);",1)

# trois gestes de plus dans la cour (Kevin, 24 déc. 2026) : Sauter, Percer (C5, C6), Marteler (C6) ; phrases à valider. Percer et Marteler n'entrent dans le tutoriel qu'avec leurs chapitres
rep("still:2,hold:2,release:3,jump:4}}","still:2,hold:2,release:3,jump:4,pierce:5,hammer:6}}")
rep("    jump:[LB._(\"Jump\",\"Sauter\"),","""    pierce:[LB._("Pierce","Percer"),LB._("A weak spot opens for a moment. Strike before it closes.","Un point faible s'ouvre un instant. Frappe avant qu'il ne se referme.")],
    hammer:[LB._("Hammer","Marteler"),LB._("This blow does not stop, it pushes. Drive it back, step by step.","Ce coup ne s'arrête pas, il pousse. Repousse-le, pas à pas.")],
    jump2:[LB._("Jump","Sauter"),LB._("You leap, and the obstacle passes beneath your feet. For a long jump, hold, then let go.","Tu bondis, et l'obstacle passe sous tes pieds. Pour un saut long, maintiens, puis relâche.")],
    jump:[LB._("Jump","Sauter"),""")
rep("""      jump:{pc:LB._(""","""      pierce:{pc:LB._("*Click* or press *{t}* when it opens.","*Clique* ou appuie sur *{t}* quand il s'ouvre."),tel:LB._("*Tap* the screen when it opens.","*Touche* l'écran quand il s'ouvre."),pad:LB._("Press *A* when it opens.","Appuie sur *A* quand il s'ouvre.")}[m],
      hammer:{pc:LB._("*Click* or press *{t}*, fast, again and again.","*Clique* ou appuie sur *{t}*, vite et plusieurs fois."),tel:LB._("*Tap* the screen, fast, again and again.","*Touche* l'écran, vite et plusieurs fois."),pad:LB._("Press *A*, fast, again and again.","Appuie sur *A*, vite et plusieurs fois.")}[m],
      jump2:{pc:LB._("*Click* or press *{t}* just before it reaches you.","*Clique* ou appuie sur *{t}* juste avant qu'il t'atteigne."),tel:LB._("*Tap* the screen just before it reaches you.","*Touche* l'écran juste avant qu'il t'atteigne."),pad:LB._("Press *A* just before it reaches you.","Appuie sur *A* juste avant qu'il t'atteigne.")}[m],
      jump:{pc:LB._(""")
