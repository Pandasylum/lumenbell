// Placement des boutons du menu commun (LB.menu, session menu/common, corrections) : les deux chapitres, memes positions, memes
// tailles, meme ordre, bureau (1100 x 760, souris), telephone (390 x 844, tactile) et paysage bas (860 x 400, tactile), FR et EN. Quatre etats : menu neuf (vraie fin vue :
// « ▶ Outro » visible), menu avec « Reprendre » (partie en cours), sous-menu de l'Epreuve, ecran de demarrage. Pour chaque element
// present dans les deux chapitres on compare gauche, haut, largeur, hauteur a TOL pixels ; en plus, aucun element (bouton, texte, note de
// regles de l'Epreuve) ne doit depasser de l'ecran (dans la fenetre, dans les deux chapitres).
// Hub (session menu/crown) : l'ecran de demarrage est mesure ouvert seul (sans lien Chapitres) ; les trois etats du menu, ouvert depuis
// le hub (?from=hub : sans ecran de demarrage, avec le lien « Chapitres », meme place et meme taille dans les deux chapitres).
// Tolerance TOL (pixels). Les elements dont le texte est centre et de longueur propre au chapitre (ligne du chapitre, bouton du chapitre
// Chapitres exclu : meme taille, meme position) sont compares par leur centre, leur haut et leur hauteur, pas par leur largeur.
// Sortie attendue : errs []
const path=require('path');const launch=require('./launch');
const F={ch1:path.resolve(__dirname,'../site/ch1/index.html'),ch2:path.resolve(__dirname,'../site/ch2/index.html')};
const TOL=1,errs=[];
// bureau (souris), telephones en portrait (tactile), paysage bas (tactile)
const SIZES=[['desk',1100,760,false],['p320',320,568,true],['p360',360,640,true],['p375',375,667,true],['phone',390,844,true],['l568',568,320,true],['l640',640,360,true],['land',860,400,true]];
const SEL={intro:'#introBtn',outro:'#outroBtn',langEn:'#langs [data-lang=en]',langFr:'#langs [data-lang=fr]',easy:'#mphM [data-diff=easy]',normal:'#mphM [data-diff=normal]',hard:'#mphM [data-diff=hard]',
 trial:'#mphM [data-diff=trial]',resume:'#mResume',hub:'#mHub',ver:'.mcard .ver',h2:'.mcard h2',chap:'#mEye',tn:'#mphT [data-diff=tn]',th:'#mphT [data-diff=th]',back:'#mBackT',note:'#trialNote'};
// Attend la fin du glissement du menu : les rectangles de tous les elements mesures restent identiques sur 3 images de suite (10 s max).
async function settle(pg){await pg.evaluate(S=>new Promise(res=>{const q=()=>Object.values(S).map(s=>{const e=document.querySelector(s);if(!e)return '';const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].join()}).join('|');
 let last=q(),n=0;const t0=performance.now();const f=()=>{const c=q();n=c===last?n+1:0;last=c;if(n>=3||performance.now()-t0>10000)res();else requestAnimationFrame(f)};requestAnimationFrame(f)}),SEL)}
async function grab(pg,names){await settle(pg);return pg.evaluate(([S,names])=>{const o={};for(const n of names){const e=document.querySelector(S[n]);if(!e||e.hidden||getComputedStyle(e).display==='none'){o[n]=null;continue}
  const r=e.getBoundingClientRect();o[n]=[r.left,r.top,r.width,r.height].map(v=>Math.round(v*10)/10)}return o},[SEL,names])}
async function settle(pg,ms){await pg.waitForTimeout(ms);await pg.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.effect&&a.effect.target&&a.effect.target.closest&&a.effect.target.closest('.ov')&&a.effect.getComputedTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>0))));await pg.waitForTimeout(50)}   // attend la fin du fondu du menu (ch2 le demarre plus tard : mesure sinon decalee de 1 a 2 px)
(async()=>{const b=await launch();const all={};
for(const [nm,w,h,touch] of SIZES)for(const lang of ['fr','en'])for(const ch of ['ch1','ch2']){
 const tag=nm+' '+lang,ctx=await b.newContext({viewport:{width:w,height:h},isMobile:touch,hasTouch:touch,locale:lang==='fr'?'fr-FR':'en-US'});
 await ctx.addInitScript(k=>{if(!sessionStorage.getItem('__i')){sessionStorage.setItem('__i','1');localStorage.setItem(k[0],'1');localStorage.setItem(k[1],'1')}},['lb-'+ch+'-end','lb-'+ch+'-intro']);
 const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(ch+' '+tag+': pageerror: '+e.message));
 await pg.goto('file://'+F[ch]);await pg.waitForTimeout(400);
 const R={};
 if(await pg.evaluate(()=>!!document.getElementById('mHub')))errs.push(ch+' '+tag+' : lien Chapitres present, chapitre ouvert seul');
 await pg.goto('file://'+F[ch]+'?from=hub');await pg.waitForTimeout(400);
 if(await pg.evaluate(()=>!!document.getElementById('gate')))errs.push(ch+' '+tag+' : ecran de demarrage present');
 R.menu=await grab(pg,['intro','outro','langEn','langFr','easy','normal','hard','trial','hub','ver','h2','chap']);
 if(!R.menu.hub)errs.push(ch+' '+tag+' : lien Chapitres absent depuis le hub');
 if(await pg.evaluate(()=>!!document.querySelector('.fsb,.fsm')))errs.push(ch+' '+tag+' : bouton plein ecran encore present');
 if(ch==='ch2')await pg.evaluate(()=>localStorage.setItem('lb-ch2-cine-2in','1'));   // cinematique d'entree de la phase I deja vue (sinon obligatoire, sans Passer, et sa duree depend de la machine)
 await pg.click('#mphM [data-diff=normal]');await pg.waitForTimeout(500);
 if(ch==='ch2'&&await pg.evaluate(()=>!document.getElementById('skip').hidden)){await pg.keyboard.press('Enter');await pg.waitForTimeout(400)}   // cinematique d'entree de phase : passee, la carte s'affiche
 if(touch&&(nm==='phone'||nm==='l640')&&lang==='fr')await require('./lockscroll')(ctx,pg,ch+' '+tag+' (scene de jeu)',errs);
 await pg.evaluate(()=>document.getElementById('menuBtn').click());await settle(pg,300);
 R.resume=await grab(pg,['intro','outro','langEn','langFr','easy','normal','hard','trial','resume','hub','ver','h2','chap']);
 await pg.evaluate(()=>document.querySelector('#mphM [data-diff=trial]').click());await settle(pg,200);
 R.trial=await grab(pg,['intro','outro','langEn','langFr','tn','th','back','note','hub','ver','h2','chap']);
 if(touch&&(nm==='phone'||nm==='l640')&&lang==='fr')await require('./lockscroll')(ctx,pg,ch+' '+tag+' (menu)',errs);
 (all[tag]=all[tag]||{})[ch]=R;all[tag].size=[w,h];await ctx.close()}
// En jeu : I, II, III et MENU ont la meme hauteur (portrait et paysage bas, avec ou sans roue), dans les deux chapitres.
for(const [nm,w,h] of [['p320',320,568],['phone',390,844],['l568',568,320],['land',860,400]])for(const ch of ['ch1','ch2']){
 const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true});
 await ctx.addInitScript(k=>{localStorage.setItem(k[0],'1');localStorage.setItem(k[1],'1')},['lb-'+ch+'-end','lb-'+ch+'-intro']);
 const pg=await ctx.newPage();await pg.goto('file://'+F[ch]+'?from=hub');await pg.waitForTimeout(400);await pg.click('#mphM [data-diff=normal]');await pg.waitForTimeout(400);
 const m=()=>pg.evaluate(()=>[...document.querySelectorAll('#phases li'),document.getElementById('menuBtn')].map(e=>Math.round(e.getBoundingClientRect().height*10)/10));
 const a=await m();await pg.addStyleTag({content:'.gear{display:none!important}'});const c=await m();
 if(Math.max(...a)-Math.min(...a)>TOL)errs.push('frise '+ch+' '+nm+' : hauteurs I/II/III/MENU differentes '+JSON.stringify(a));
 if(JSON.stringify(a)!==JSON.stringify(c))errs.push('frise '+ch+' '+nm+' : la roue change les hauteurs '+JSON.stringify([a,c]));
 await ctx.close()}
const OUT={};
for(const tag in all)for(const ch of ['ch1','ch2'])for(const st of ['menu','resume','trial']){const [w,h]=all[tag].size;for(const n in all[tag][ch][st]){const r=all[tag][ch][st][n];if(!r)continue;
 if(r[0]<-.5||r[1]<-.5||r[0]+r[2]>w+.5||r[1]+r[3]>h+.5)errs.push(tag+' '+ch+' '+st+' '+n+' depasse de l\'ecran '+w+'x'+h+' : '+JSON.stringify(r))}}
const CENTRE=new Set(['chap','note','h2']);   // texte centre, de longueur propre au chapitre : on compare le centre, le haut et la hauteur
for(const tag in all)for(const st of ['menu','resume','trial']){if(tag==='size')continue;const A=all[tag].ch1[st],B=all[tag].ch2[st];
 for(const n in A){const a=A[n],c=B[n];
  if(!a&&!c)continue;
  if(!a||!c){errs.push(tag+' '+st+' '+n+' : present dans un seul chapitre ('+(a?'ch1':'ch2')+')');continue}
  const f=CENTRE.has(n)?r=>[r[0]+r[2]/2,r[1],r[3]]:r=>r;
  const x=f(a),y=f(c);let bad=false;for(let i=0;i<x.length;i++)if(Math.abs(x[i]-y[i])>TOL)bad=true;
  if(bad)errs.push(tag+' '+st+' '+n+' : ch1 '+JSON.stringify(a)+' ch2 '+JSON.stringify(c))}}
console.log('elements compares :',Object.keys(all).length*4,'etats ;',errs.length,'ecarts');
console.log('errs',errs);await b.close();process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception: '+e.message));process.exit(1)});
