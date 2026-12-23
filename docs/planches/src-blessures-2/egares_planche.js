const STEP="gt+=D;S.th=[];S.ser=null;drawScene(ctxMain,gt)";
const M="hideMenu();S=fresh('normal',1);S.cineDone={};enterPhase(1,{first:true});S.mode='play'",PRES='[455,150,440]';
/* le choc est la vraie foudre du contre de rage : elle court, puis touche à P1.riposte.hitRage */
const F=n=>`S.ble[${n-1}]=gt+P1.riposte.hitRage;S.cfx={t0:gt,kind:'r${n}',ser:{rage:${n},th:[]},len:P1.fx.len.r${n}};S.cnt={t0:gt,cn:'r${n}',ser:{rage:${n}},dmg:0,hit:true,hitAt:9,dur:3}`,Z=";S.cfx=null;S.cnt=null";
const L=[["Intacts",M,"S.ble=[]"+Z,"","Les trois Égarés du premier rang, entiers sous leur écorce."],
["Rage 1",M,"S.ble=[]"+Z,F(1),"La foudre passe de l'un à l'autre. Chacun perd une grande racine et l'écorce de son dos : dessous reparaît la chemise du villageois. Une corne de la couronne saute, la crosse de la vieille pend à ses fibres, tous se voûtent."],
["Rage 2 ou dernier assaut",M,"S.ble=[gt-99]"+Z,F(2),"Toutes les racines ont cédé et le bois du visage s'ouvre : une oreille, des cheveux. Le villageois est toujours là. La massue du plus tordu éclate et rend sa main, la vieille s'appuie sur un bout de sa crosse. Seul le bois casse."]];
