const {GY}=D5,F={};
const veil=(c,x,y,t)=>{c.fillStyle='rgba(5,5,9,.4)';c.beginPath();c.ellipse(x,y+1,42,5,0,0,7);c.fill();LB.drawWatcher(c,x,y,'idle',t,{id:'p',lanternCol:'#ffe066'})};
const VUES=[
 {lab:'Phase I · Sous la tour',f(c,t,p){S1.arriere(c,t,p);if(p){AG.draw(c,505,GY+4,t,{s:1.12});veil(c,185,GY,t)}S1.avant(c,t)}},
 {lab:'Phase II · L’escalier',f(c,t,p){S2.arriere(c,t,p);if(p){AG.assis(c,896,404,t,{s:1.1});DZ.draw(c,610,GY+6,t,{});veil(c,210,GY,t)}S2.avant(c,t)}},
 {lab:'Phase III · La chambre',f(c,t,p){S3.arriere(c,t,p,0);if(p){DZ.draw(c,748,GY+8,t,{});AG.draw(c,452,GY+16,t+1.3,{s:1.12});veil(c,128,GY+6,t)}S3.avant(c,t,0)}},
 {lab:'Phase III · Cendre-Argent',f(c,t,p){S3.arriere(c,t,p,1);if(p){CA.draw(c,690,GY+14,t);veil(c,165,GY+6,t)}S3.avant(c,t,1)}}];
return{plans:VUES.map(v=>({lab:v.lab})),init(){DZ.init();AG.init();AV.init();CA.init();S1.init();S2.init();S3.init()},draw(c,i,t,p){c.save();VUES[i].f(c,t,p==null?1:p);c.restore()}};
