const {GY}=D6;const veil=(c,x,t,y,o)=>{c.fillStyle='rgba(6,4,14,.42)';c.beginPath();c.ellipse(x,(y||GY)+1,42,5,0,0,7);c.fill();LB.drawWatcher(c,x,y||GY,'idle',t,{id:'p',lanternCol:'#ffe066',...o})};
const VUES=[
 {lab:'I · La porte',f(c,t,o){D6.porte(c,t,o);if(o.p){VH.doyen(c,640,GY,t,{});veil(c,300,t)}D6.poussiere(c,t,26)}},
 {lab:'II · Le rempart',f(c,t,o){D6.rempart(c,t,{...o,lev:0});if(o.p){VH.roi(c,660,GY,t,{ouv:0});veil(c,270,t)}D6.poussiere(c,t,30,{vx:1.500})}},
 {lab:'II · Les pierres se soulèvent',f(c,t,o){D6.rempart(c,t,{...o,lev:1});if(o.p){VH.roi(c,660,GY,t,{ouv:1});veil(c,250,t)}D6.poussiere(c,t,40,{vy:1.600})}},
 {lab:'III · La brèche',f(c,t,o){D6.breche(c,t,o);if(o.p){NO.draw(c,570,GY,t,{s:.92,vers:o.ind===0?0:K6.tic(t,11,4,3.500),...MO.enSelle(t)});veil(c,110,t)}D6.poussiere(c,t,40,{vy:1.200})}},
 {lab:'III · Le dragon à terre',f(c,t,o){D6.breche(c,t,o);if(o.p){NO.draw(c,882,GY-4,t,{s:.85,bl:1,pose:'sol',...MO.aTerre(t)});veil(c,120,t)}D6.poussiere(c,t,40,{vy:1.200})}},
 {lab:'III · Le décor s’éteint',f(c,t,o){D6.breche(c,t,{...o,k:.55});if(o.p){MO.monstre(c,620,GY,t,{});veil(c,220,t)}const p=D6.pulse(t);D6.nuit(c,1,262,330,o.p?[[590,150,100,.8],[622,238,150,.65+.25*p],[620,300,340,.45]]:[[610,196,200,.5]]);if(o.p)LB.da.glow(c,262,315,120,'255,210,120',.2);D6.poussiere(c,t,30,{a:.6})}}];
return{plans:VUES,init(){VH.init();NO.init();MO.init();D6.init()},draw(c,i,t,o){o={p:1,...o};c.save();VUES[i].f(c,t,o);D6.vign(c,.5);c.restore()}};
