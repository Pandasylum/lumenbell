// Polices integrees, hors ligne : Chapitre I (site/ch1) et hub (site/index.html) ; Alegreya SC et Alegreya Sans chargees sans reseau.
const path=require('path');const launch=require('./launch');
(async()=>{const b=await launch();
const pg=await (await b.newContext({viewport:{width:900,height:1300},offline:true})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+path.resolve(__dirname,'../site/ch1/index.html'));await pg.waitForTimeout(800);
console.log(await pg.evaluate(async()=>{await document.fonts.ready;return [document.fonts.check('800 40px "Alegreya SC"'),document.fonts.check('400 15px "Alegreya Sans"'),[...document.fonts].map(f=>f.family+' '+f.status).join(';')]}));
await pg.screenshot({path:__dirname+'/shots/fonts_off.png'});
// hub (site/index.html) : memes polices, hors ligne
await pg.goto('file://'+path.resolve(__dirname,'../site/index.html'));await pg.waitForTimeout(500);
const H=await pg.evaluate(async()=>{await document.fonts.ready;return [document.fonts.check('800 40px "Alegreya SC"'),document.fonts.check('400 15px "Alegreya Sans"')]});
console.log('hub',H);if(!H.every(Boolean))errs.push('hub : polices absentes hors ligne '+H);console.log(errs);await b.close();process.exitCode=errs.length?1:0})()
