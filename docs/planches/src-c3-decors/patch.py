# Points d'accroche dans le chapitre construit (exécuté par build.py : rep)
# le décor passe par DV quand « Après » est choisi ; DEC prête ses pièces validées (cloche, lucioles, voûte, offrandes)
rep("return{draw,front:c=>{if(!L)build();c.drawImage(L.vig,0,0,W,H)},ringBell:a=>{BRG.ages=a;BRG.ts=performance.now()},",
    "return{__x:{bell2,fire2,paintCanopy,paintOffer,build:()=>{if(!L)build()}},draw,front:c=>{if(!L)build();c.drawImage(L.vig,0,0,W,H)},ringBell:a=>{BRG.ages=a;BRG.ts=performance.now();if(window.__dv)window.__dv.ring(a)},")
rep("function decor(x,W,H,t,o){return DEC.draw(x,t,o)}","function decor(x,W,H,t,o){return window.__dv&&window.__dv.on()?window.__dv.draw(x,t,o):DEC.draw(x,t,o)}")
rep("const scene=(c,t,o)=>DEC.draw(c,t,Object.assign(","const scene=(c,t,o)=>decor(c,960,540,t,Object.assign(")
