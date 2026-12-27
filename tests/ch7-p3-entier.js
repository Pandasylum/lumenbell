// Chapitre VII, phase III d'un trait (les trois parties, puis le choix), en temps simulé : node tests/ch7-p3-entier.js [easy|normal|hard ...]   Sortie attendue : errs []
// Un joueur qui réussit tout : les parties se suivent sans carte, les PV gardés de la première à la deuxième et rendus à la troisième, la jauge neuve à chaque partie, et la fin qu'il garde est retenue.
const fs=require('fs'),path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
/* le joueur de chaque partie est celui de son test */
const joueur=(f,nom)=>{const s=fs.readFileSync(path.join(__dirname,f),'utf8'),a=s.indexOf('function robot(){'),b=s.indexOf('(async()=>{const b=await launch()');if(a<0||b<a)throw Error(f+' : joueur introuvable');return'('+s.slice(a,b).trim().replace(/;$/,'')+')();window.'+nom+'=window.robot'};
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message+(process.env.PILE?e.stack:''))});await pg.goto('file://'+path.resolve(__dirname,'../site/ch7/index.html'));await pg.evaluate(()=>window.__avance(300));
    for(const [f,n] of [['ch7-p3.js','robot1'],['ch7-p3b.js','robot2'],['ch7-p3-final.js','robot3']])await pg.evaluate(joueur(f,n));
    const r=await pg.evaluate(async d=>{const Z=window.__lbTest.chap,S=()=>Z.S(),ici=ok=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>ok()?r():c.port2.postMessage(0);c.port2.postMessage(0)});
      /* une image dessinée sur vingt, assez pour voir une erreur */const saute=Z.LB.still.skip;let i=0;Z.LB.still.skip=(...a)=>i++%20!==0||saute.apply(Z.LB.still,a);
      Z.LB.choixVharos('sacrifier');Z.commence(d,true);Z.entre(3);await window.__avance(100);await ici(()=>Z.PARTIES[1].lieu().pret());for(let k=0;k<900&&S().mode==='intro';k++)await window.__avance(33);if(S().mode==='card')Z.combat();
      let cartes=0;const m=Z.LB.card.show;Z.LB.card.show=o=>{cartes++;return m.call(Z.LB.card,o)};
      const L=[];S().hp=S().hpMax-1;const garde=S().hp;
      for(const n of [1,2,3]){const s=S();L.push([s.part,s.mode,s.hp===(n<3?garde:s.hpMax),s.bossHp===s.bossMax].join(' '));if(s.part!==n||s.mode!=='play')break;const r=await window['robot'+n](n<3?{joue:1,max:500}:{joue:1,choix:1});if(n===3){L.push([r.vues.join(''),r.hits,r.choix].join(' '));break}
        const t0=Z.gt();for(let k=0;k<900&&!(S().part===n+1&&S().mode==='play');k++){await window.__avance(33);if(S().part===n+1)await ici(()=>Z.PARTIES[n+1].lieu().pret())}L.push('attente '+(Z.gt()-t0).toFixed(1))}
      const avant=cartes;await window.__avance(300);const k=Z.LB.key('fin');return{L,cartes:avant,fin:Z.LB.store.get(k,'')}},d);
    const A=r.L.filter(x=>/^attente/.test(x)).map(x=>+x.slice(8)),P=r.L.filter(x=>!/^attente/.test(x)),ok=P.join()==='1 play true true,2 play true true,3 play true true,12345678 0 1'&&A.length===2&&A.every(x=>x<10)&&r.cartes===0&&r.fin==='briser';
    if(!ok||process.env.TOUT)console.log(d,JSON.stringify(r));if(!ok)errs.push(d+' trois parties');await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
