return{SONS:IMP_.SONS,plans:PLANS,init(){PR.init();ARM.init();K6.R.nuit=NB;SL.init({ferme:0});US_.init();if(typeof GO!=='undefined'&&GO.init)GO.init()},vue(pc){VUE.pc=pc},cuire(k){SL.cx=480;SL.cuire(Math.min(2.4,k*1.15))},
 scene(i,m){const p=PLANS[i];p.C=p.C||{};const d=p.dif&&(p.dif===1||p.dif.includes(m.d))?m.d:p.dif&&p.dif!==1?p.dif[0]:'N',r=!p.rate?0:p.cas?Math.min(p.cas,m.rate):m.rate===4&&!p.rel?2:+m.rate,k=d+r;return p.C[k]||(p.C[k]=p.fait({d,rate:r}))},
 sons(s){return s.F?IMP_.sons(s.F):[]},
 draw(c,s,t,a){K6.R.nuit=NB;SL.cx=480;SL.zoom=1;SL.voyage(0);c.save();s.f(c,t,a);c.restore()},SL,PR,EB,LB,MA,EA,ARM,K6,FIN,UM};
