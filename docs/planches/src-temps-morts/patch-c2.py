# C2 : accroches dans la page construite (exécuté par build.py : rep). Tout tient dans DYN (10-effects.js), sa table DYN_T, et une ligne du dessin de l'Ancien (34-p2-boss.js).
# Idée : le repos habité validé (PR 394) se prolonge dans les creux des sorts, quand le boss n'a aucun geste à faire ; il s'éteint en glissant dès qu'un geste de sort reprend.
#  Ancien : pendant que la vague court et que la poutre tombe, et pendant qu'il hale le harpon planté : il se remonte cran par cran (tête, buste, cœur qui claque). Pieds fixes.
#  Phare  : pendant que les pics du récif et la vague courent : la tour ne bouge pas, ses trois tentacules ondulent comme au repos.
#  Voix, Sans-Fond : aucun temps mort trouvé, rien de changé. Rages et dernier assaut : non touchés. Aucune valeur de jeu.
rep("const DYN_T={k:1,lisse:.16,","const DYN_T={k:1,lisse:.16,\n  creux:{k:1,ancien:1.6,hale:.2,phare:1.5,sorts:['harpoon','wave','sweep','spike','kwave','bolt','chunk','whip','beam']},")
rep("let Sx=null,lt=0,k=0,t0=0,was=false,tour=0,hp=0,roar=null;","let Sx=null,lt=0,k=0,t0=0,was=false,tour=0,hp=0,roar=null;\n"
 "  /* creux d'un sort : le boss n'a aucun geste à faire pendant que son sort court. Ancien : son dessin le dit (S.dynCreux, 34-p2-boss.js) ; Phare : un pic ou une vague est en route */\n"
 "  const creux=()=>{const Z=T.creux,p=S.pat;if(!(Z.k>0)||!p||!p.ok||p.ths.rage||Z.sorts.indexOf(p.ths.spell)<0)return 0;\n"
 "    if(S.phase===1)return gt-(S.dynCreux==null?-9:S.dynCreux)<.1?Z.ancien:0;\n"
 "    if(S.phase===3&&S.form!==2)return S.threats.some(th=>!th.done&&(th.k==='spike'||th.k==='kwave')&&!th.tide&&gt>=th.t0)?Z.phare:0;\n"
 "    return 0};")
rep("const idle=S.mode==='play'&&!S.paused&&!S.pat&&!S.cnt&&!fixe()&&T.k>0;","const cz=S.mode==='play'&&S.pat?creux():0,idle=S.mode==='play'&&!S.paused&&(!S.pat||cz>0)&&!S.cnt&&!fixe()&&T.k>0;")
rep("k+=((idle?T.k:0)-k)*(1-Math.exp(-dt/T.lisse));","k+=((idle?T.k*(S.pat?T.creux.k*cz:1):0)-k)*(1-Math.exp(-dt/T.lisse));")
# l'Ancien : creux = aucun geste (idle du dessin) pendant un sort, ou harpon planté qu'il hale
rep("  AN15.draw({rt,idle,lit,","  const hale=!!S.pat&&S.threats.some(t=>t.k==='hpOut'&&gt>=t.ti+DYN_T.creux.hale&&gt<=t.ret),dz=idle||hale;if(dz&&S.pat&&S.mode==='play')S.dynCreux=gt;\n  AN15.draw({rt,idle,lit,")
rep("idle?DYN.ancien()","dz?DYN.ancien()",3)
# comparateur : sort forcé (rien de cela ne va dans le jeu)
rep("pick(stage?p1:p0)();return fin();","(window.__tm&&{harpoon,sweep,surge}[window.__tm.sort]||pick(stage?p1:p0))();return fin();")
rep("else comboOf(stage?p1:p0,comboSize(1,stage)).forEach(fn=>fn());","else{const F=window.__tm&&{spike,kwave:()=>kwave(),bolt:()=>bolt(),chunk}[window.__tm.sort];if(F)F();else comboOf(stage?p1:p0,comboSize(1,stage)).forEach(fn=>fn())}")
