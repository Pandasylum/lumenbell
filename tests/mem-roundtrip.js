// Allers-retours rapides (sûreté de LB.mem) : node tests/mem-roundtrip.js [ch1|ch2|ch3|ch4|all]
// Enchaîne vite menu, difficulté, choix de phase, cinématique passée, « Commencer », appuis, Réessayer, pause, retour au menu, en boucle,
// sur site/chN/index.html. Après chaque phase lancée, vérifie que le canevas du jeu n'est pas vide (un calque libéré mais non reconstruit
// donnerait un aplat) et relève toute erreur de page. Code de retour 1 au moindre aplat ou à la moindre erreur.
const path=require('path');const launch=require('./launch');
const which=process.argv[2]||'all',list=which==='all'?['ch1','ch2','ch3','ch4']:[which];
const KEYS={ch1:{},ch2:{'db-unl':'3'},ch3:{'lb-ch3-unl':'3'},ch4:{'lb-ch4-unl':'3'}};
const ROUNDS=+process.env.ROUNDS||2;   // 2 rondes en CI ; ROUNDS=10 pour chercher un défaut rare
const seed=s=>()=>(s=(s*16807)%2147483647)/2147483647;
(async()=>{const b=await launch();let bad=0;
for(const id of list){
  const ctx=await b.newContext({viewport:{width:1100,height:760}}),pg=await ctx.newPage(),errs=[];
  pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
  await pg.addInitScript(k=>{try{for(const a in k)localStorage.setItem(a,k[a])}catch(e){}},KEYS[id]);
  await pg.goto('file://'+path.resolve(__dirname,'../site/'+id+'/index.html'));await pg.waitForTimeout(1200);
  const R=seed(7);let flat=0,seen=0;
  const click=sel=>pg.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.disabled&&e.offsetParent!==null){e.click();return true}return false},sel);
  /* un film en cours couvre l'arène, qui peut alors ne pas être dessinée (C3) : le passer d'abord, comme un joueur */
  const skip=async()=>{await click('#cineSkip');for(let i=0;i<40;i++){const s=await pg.evaluate(()=>{const g=document.getElementById('go'),k=document.getElementById('skip');return{card:!!g&&g.offsetParent!==null,skip:!!k&&!k.hidden&&k.offsetParent!==null}});
    if(s.card)return;if(s.skip){await pg.keyboard.press('Enter');await click('#skip')}await pg.waitForTimeout(120)}};
  /* scène en vidéo (LB.film) : elle passe sous un canevas transparent, rien à y chercher */
  const flatCanvas=()=>pg.evaluate(()=>{const c=document.getElementById('c');if(!c||!c.width||[...document.querySelectorAll('video')].some(v=>getComputedStyle(v).visibility==='visible'))return null;const t=document.createElement('canvas');t.width=48;t.height=27;const x=t.getContext('2d');x.drawImage(c,0,0,48,27);const d=x.getImageData(0,0,48,27).data;
    let mn=255,mx=0;for(let i=0;i<d.length;i+=4){const v=d[i]+d[i+1]+d[i+2];if(v<mn)mn=v;if(v>mx)mx=v}return mx-mn});
  for(let r=0;r<ROUNDS;r++){
    const ph=1+Math.floor(R()*3);
    await click('#menuBtn');await pg.waitForTimeout(80+R()*200);
    await click('#menu [data-diff=normal]');await pg.waitForTimeout(80+R()*150);
    await click('#phases button[data-ph="'+ph+'"]');await pg.waitForTimeout(100);
    await skip();await click('#go');await pg.waitForTimeout(500);
    const f=await flatCanvas();seen++;if(process.env.V)console.log(id,'phase',ph,'écart',f);if(f!==null&&f<12){flat++;console.log(id,'ronde',r,'phase',ph,'canevas vide (écart',f+')')}
    for(let i=0;i<3;i++){await pg.keyboard.down('Space');await pg.waitForTimeout(60);await pg.keyboard.up('Space');await pg.waitForTimeout(90)}
    if(R()<.5){await pg.keyboard.press('KeyR');await pg.waitForTimeout(150);await skip();await click('#go');await pg.waitForTimeout(300)}
    if(R()<.4){await pg.keyboard.press('KeyP');await pg.waitForTimeout(250);await pg.keyboard.press('KeyP')}
    // changement de phase immédiat, sans repasser par le menu
    const ph2=1+Math.floor(R()*3);await click('#phases button[data-ph="'+ph2+'"]');await pg.waitForTimeout(60+R()*100);await skip();await click('#go');await pg.waitForTimeout(400);
    const g=await flatCanvas();seen++;if(g!==null&&g<12){flat++;console.log(id,'ronde',r,'phase',ph2,'(saut direct) canevas vide (écart',g+')')}
  }
  const ko=flat||errs.length;if(ko)bad++;
  console.log(id.padEnd(4),ROUNDS,'rondes,',seen,'contrôles :',flat,'canevas vides,',errs.length,'erreurs',errs.slice(0,3).join(' | '),ko?'KO':'OK');
  await ctx.close()}
await b.close();process.exit(bad?1:0)})();
