const NOTES3={};
const PLANS3=[pEntree3,pA1,pA2,pA3,pAM,pR1,pR2,pNais,p2Test];
return{init(){DZ.init();AG.init();CA.init();AV.init();DV.init();GT.init();S3.init()},plans:PLANS3.map(f=>{const p=f();p.gestes=gestes(p);p.note=NOTES3[p.id]||'';return p}),draw(c,i,t,amb){rendre3(c,this.plans[i],t,amb==null?t+3:amb)},GT,barreDe,ev:s=>eval(s)};
