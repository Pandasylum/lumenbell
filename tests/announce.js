// Aucun mot d'annonce a l'ecran, les deux chapitres (absorbe l'ancien ch2-announce.js). Liste BAN commune : ch2-lib.js.
//  1. DOM, dist publies, FR et EN : textes visibles de l'ecran de demarrage, du menu (difficultes, sous-menu et note de l'Epreuve),
//     de la pause, de l'en-tete, des barres, des boutons, et des cartes de phase rencontrees : aucun mot interdit (hors libelle du
//     bouton d'action « Bloquer » / « Esquiver » et mode d'emploi du menu, qui nomment le geste) ;
//  2. canvas du Chapitre I (copie de test build/out/test.html, python3 build/build_test.py) : tout texte passe a fillText /
//     strokeText pendant les trois phases, Normal et Difficile, FR et EN, avec des appuis reguliers (blocages, coups recus) ;
//  3. Chapitre II, statique : premiers arguments de pop(), fillText(), strokeText(), caption(), title(), bossBar() dans le dist ;
//  4. canvas du Chapitre II (copie de test a crochets, ch2-lib / ch2-bot) : tout texte dessine pendant un parcours complet
//     (prologue, phases I a III, forme II, fin, outro) avec un joueur parfait, puis chaque phase avec un bot maladroit, Normal
//     et Difficile, FR et EN : aucun mot interdit, et chaque texte est valide d'apres chapters/ch2-silent-bells/CH2-SPEC.md (intro, outro, titres,
//     noms de boss, mot grave sur la cloche), le nom de la serie, une ligne coupee en deux ou le titre
//     « a suivre » de l'outro (LB.nextCard).
// Drapeaux (CI : une seule etape par verification) : --shared = 1 et 2 (DOM, canvas du Chapitre I) ; --ch2 = 3 et 4 (statique et canvas du Chapitre II) ; sans drapeau : tout.
// Sortie attendue : errs []
const path=require('path'),fs=require('fs');const launch=require('./launch');const {banned,DIST,script,specTexts}=require('./ch2-lib');const {open,run}=require('./ch2-bot');
const ROOT=path.resolve(__dirname,'..');
const F={ch1:path.join(ROOT,'site/ch1/index.html'),ch2:path.join(ROOT,'site/ch2/index.html')};
const errs=[],A=process.argv,SH=A.includes('--shared')||!A.includes('--ch2'),C2=A.includes('--ch2')||!A.includes('--shared');
const opt=(k,all)=>{const i=A.indexOf(k);if(i<0)return all;const v=A[i+1];if(!all.includes(v))throw new Error('valeur invalide pour '+k+' : '+v);return [v]};
const LANGS=opt('--lang',['fr','en']),DIFFS=opt('--diff',['normal','hard']);
const TXT=()=>{const out=[],seen=new Set();
 for(const e of document.querySelectorAll('#gate,#menu,#pause,#ov,header,.bars,.controls')){if(e.hidden)continue;
  const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const p=n.parentElement;if(!p||p.closest('[hidden]')||p.closest('svg')||p.closest('#ward,.how'))continue;   // libelle du bouton d'action et mode d'emploi : des verbes, pas des annonces
   const t=n.textContent.trim();if(t&&!seen.has(t)){seen.add(t);out.push(t)}}}
 return out};
(async()=>{const b=await launch();
 // 1. DOM
 if(SH)for(const ch of ['ch1','ch2'])for(const lang of LANGS){
  const tag=ch+' '+lang,ctx=await b.newContext({viewport:{width:1100,height:760},locale:lang==='fr'?'fr-FR':'en-US'});
  await ctx.addInitScript(k=>{if(!sessionStorage.getItem('__i')){sessionStorage.setItem('__i','1');localStorage.setItem(k,'1')}},'lb-'+ch+'-intro');
  const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(tag+': pageerror: '+e.message));
  await pg.goto('file://'+F[ch]);await pg.waitForTimeout(300);const all=new Set();const add=async()=>{for(const t of await pg.evaluate(TXT))all.add(t)};
  await add();await add();
  await pg.evaluate(()=>document.querySelector('#mphM [data-diff=trial]').click());await add();await pg.click('#mBackT');
  await pg.click('#mphM [data-diff=normal]');await pg.click('#mphP [data-ph="1"]');await pg.waitForTimeout(400);
  for(let i=0;i<60;i++){   // Chapitre II : cinematique d'entree. Lecture et touche dans la page, d'un seul geste : sur une machine lente, la carte s'ouvrait entre les deux, Entree la validait et le combat, sans joueur, finissait sur la carte de defaite
   if(!await pg.evaluate(()=>{const h=document.getElementById('ov').hidden;if(h)(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));return h}))break;await pg.waitForTimeout(250)}
  await add();await pg.click('#go');await pg.waitForTimeout(300);await pg.keyboard.press('p');await pg.waitForTimeout(100);await add();await pg.keyboard.press('p');
  for(const t of all){const x=banned(t);if(x)errs.push(tag+' : texte affiche '+JSON.stringify(t)+' ('+x+')')}
  console.log(tag,all.size,'textes lus');await ctx.close()}
 // 2. canvas du Chapitre I
 if(SH){const ctx=await b.newContext({viewport:{width:1100,height:760},locale:'fr-FR'});
  await ctx.addInitScript(()=>{window.__drawn={};const P=CanvasRenderingContext2D.prototype;for(const f of ['fillText','strokeText']){const o=P[f];P[f]=function(t){window.__drawn[t]=(window.__drawn[t]||0)+1;return o.apply(this,arguments)}}});
  const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push('ch1 canvas: pageerror: '+e.message));
  await pg.goto('file://'+path.join(ROOT,'build/out/test.html'));await pg.waitForTimeout(300);
  for(const lang of LANGS)for(const dk of DIFFS)for(const ph of [1,2,3]){
   await pg.evaluate(([l,dk,ph])=>{document.querySelector('#lbSet [data-id=langue] [data-v='+l+']').click();const T=window.__t;T.applyDiff(dk);T.goPhase(ph);T.start()},[lang,dk,ph]);
   for(let i=0;i<14;i++){await pg.waitForTimeout(450);await pg.evaluate(()=>{const T=window.__t,S=T.getR()||T.getQ()||T.getG();if(S&&S.php<2)S.php=3;T.press()})}}
  const d=await pg.evaluate(()=>window.__drawn);
  for(const k in d){const x=banned(k);if(x)errs.push('ch1 canvas : '+JSON.stringify(k)+' ('+d[k]+' fois) : '+x)}
  console.log('ch1 canvas, textes dessines :',Object.keys(d).sort().map(k=>JSON.stringify(k)).join(', '));await ctx.close()}
 // 3. Chapitre II, statique
 if(C2){const code=script(fs.readFileSync(DIST,'utf8'));let n=0;
  for(const m of code.matchAll(/(?<![\w$.])(pop|fillText|strokeText|caption|title|bossBar)\(([^;]*?)(?:\)|,)/g)){n++;const x=banned(m[2]);if(x)errs.push('ch2 statique '+m[1]+'('+m[2].slice(0,60)+') : '+x)}
  console.log('ch2 statique',n,'appels lus')}
 // 4. canvas du Chapitre II
 if(C2){const {pg,errs:perr}=await open(b,{leger:{calques:false}}),seen={};
  for(const lang of LANGS)for(const dk of DIFFS){
   await pg.evaluate(l=>{document.querySelector('#lbSet [data-id=langue] [data-v='+l+']').click()},lang);
   const R=[];
   R.push(['parcours',await run(pg,{dk,sigma:0,aim:.06,seed:7,prologue:true,drawEvery:6})]);
   for(const ph of [1,2,3])R.push(['maladroit phase '+['','I','II','III'][ph],await run(pg,{dk,phase:ph,sigma:.12,sloppy:true,seed:11+ph,drawEvery:4})]);
   console.log('ch2',lang,dk,R.map(([k,r])=>k+': '+r.res+' (phase '+r.phase+'.'+r.form+', '+r.t+' s, '+r.hits+' coups)').join(' ; '));
   if(R[0][1].res!=='win')errs.push('ch2 '+lang+' '+dk+': parcours complet non gagne ('+R[0][1].res+')');
   const d=await pg.evaluate(()=>{const d=window.__drawn;window.__drawn={};return d});
   for(const k in d)seen[k]=(seen[k]||0)+d[k]}
  for(const k in seen){const b2=banned(k);if(b2)errs.push('ch2 affiche : '+JSON.stringify(k)+' ('+seen[k]+' images) : '+b2)}
  {const sp=specTexts(),grave=[sp.engraving].flat(),/* le mot de la cloche est gravé lettre à lettre sur la courbe */ok=[...sp.pairs,...sp.titles,...sp.bosses,...grave,...grave.flatMap(w=>[...w])].flat().concat('LumenBell','Lumen','Bell','LUMENBELL · CHAPITRE III','LUMENBELL · CHAPTER III','BELL · CHAPITRE III','BELL · CHAPTER III','HOLLOW ROOTS').map(x=>x.toUpperCase());
   for(const k in seen){const t=k.replace(/\u200a/g,'').toUpperCase().trim();if(!t)continue;
    if(!ok.some(x=>x===t||(t.length>12&&(x.startsWith(t+' ')||x.endsWith(' '+t)))))errs.push('ch2 texte hors cahier des charges : '+JSON.stringify(k))}}
  console.log('ch2 textes dessines :',Object.keys(seen).sort().map(k=>JSON.stringify(k.replace(/ /g,''))).join(', '));
  errs.push(...perr)}
 await b.close();
 console.log('errs',errs);process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception: '+e.message));process.exit(1)});
