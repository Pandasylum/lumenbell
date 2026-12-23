/* Essai de pose : un seul portrait, dans la pose du Veilleur, puis à côté de lui */
const {cl,ez,lp}=K6;
const DU=14,sou=x=>x<=0?0:x>=1?1:x<.12?x*x/.2112:x>.88?1-(1-x)*(1-x)/.2112:(x-.06)/.88,eveil=t=>{const u=(t%DU+DU)%DU;return sou((u-3)/3.8)*(1-sou((u-10)/3))};
const toile=(c,t,e,x,z)=>{const y=270+8*z;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x,y+20,300,K7.HA.I,.1+.3*K7.pouls(t,1));c.restore();c.save();c.translate(x,y);c.scale(z,z);PO.portrait(c,0,t,{e});c.restore()};
return{plans:[{lab:'Le Colosse',f(c,t,o){ES.paire(c);toile(c,t,o.ev?eveil(t):0,280,1.5);c.save();LB.da.glow(c,680,300,260,'255,224,140',.2);LB.drawWatcher(c,664,500,'idle',t,{id:'pose',lanternCol:'#ffe066',scale:2.5});c.restore()}},{lab:'De près',f(c,t,o){c.translate(480,270);c.scale(1.45,1.45);c.translate(-280,-280);ES.paire(c);toile(c,t,o.ev?eveil(t):0,280,1.3)}}],init(){PR.init();S7.init();PO.init();ES.init()},draw(c,i,t,o){o={ev:1,p:1,...o};c.save();this.plans[i].f(c,t,o);c.restore()}};
