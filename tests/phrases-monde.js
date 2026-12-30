// La phrase sur le monde, sur l'écran de texte d'une phase (LB.phrase, shared/js/28-phrases.js ; Kevin, 30 déc. 2026) : node tests/phrases-monde.js   Sortie attendue : errs []
// 1. chaque tour a ses phrases, jamais deux fois de suite la même, y compris après un rechargement de la page ; 2. la langue changée pendant le texte change la même phrase ;
// 3. sur téléphone (dont le Redmi) et sur ordinateur, en français et en anglais, aucune phrase ne touche la carte, la lanterne ni l'ourlet ; 4. un film préparé derrière la lanterne n'en montre pas.
const R=require('path').resolve(__dirname,'..'),launch=require('./launch'),{copie,espion}=require('./squelette-page');
(async()=>{const b=await launch(),page=copie(R+'/site/ch4/index.html','ch4-phrases'),errs=[],veut=(ok,q)=>{if(!ok)errs.push(q)};
  for(const [w,h] of [[904,407],[667,375],[1280,720]]){const c=await b.newContext({viewport:{width:w,height:h},locale:'fr-FR'});await c.addInitScript(espion);
    const p=await c.newPage(),D=f=>p.evaluate(f=>__dedans(f),f);p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+page);await p.waitForTimeout(1000);
    /* la plus longue des cartes du jeu : quatre lignes de texte sur téléphone */
    const montre="LB.card.show({plein:true,eye:'Phase I',title:'Essai',desc:'Une ligne de texte, le temps de mesurer la carte. '.repeat(4),go:'Commencer',onGo(){}})";
    await D('LB.menu.hide();'+montre+';0');await p.waitForTimeout(700);
    const r=await D(`(()=>{const m=document.querySelector('.monde'),B=e=>e.getBoundingClientRect(),q=s=>B(document.querySelector(s)),K=[],vus=[],id=LB.id,cur=LB.lang.cur;
      const texte=()=>{const r=document.createRange();r.selectNodeContents(m);return B(r)},touche=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
      for(const l of ['fr','en']){LB.lang.cur=l;for(const k in LB.PHRASES)for(const t of LB.PHRASES[k]()){m.textContent=t;const a=texte();for(const s of ['#ov .card','.fondt .veille','.fondt .ourlet'])if(touche(a,q(s)))K.push(s+' : '+t)}}
      LB.lang.cur=cur;for(const k in LB.PHRASES){LB.id=k;const L=LB.PHRASES[k]();if(L.length<5)K.push(k+' : moins de cinq phrases');let d='';const V=new Set();for(let i=0;i<80;i++){const t=LB.phrase();if(!L.includes(t)||t===d)K.push(k+' : deux fois de suite, ou hors de la tour');d=t;V.add(t)}if(V.size!==L.length)K.push(k+' : une phrase ne sort jamais')}
      LB.id=id;m.textContent=LB.phrase();return K})()`);
    r.forEach(e=>errs.push(w+'x'+h+' '+e));
    if(w===904){const L=await D('({f:document.querySelector(".monde").textContent,i:LB.PHRASES.ch4().indexOf(document.querySelector(".monde").textContent)})');
      await D("LB.lang.set('en');0");veut(await D('LB.PHRASES.ch4().indexOf(document.querySelector(".monde").textContent)')===L.i,'langue changée : une autre phrase');await D("LB.lang.set('fr');0");
      await p.reload();await p.waitForTimeout(1000);veut(await D('LB.phrase()')!==L.f,'la même après un rechargement');
      await D("LB.fondTexte.ouvre(document.querySelector('.stage'),null);0");veut(await D('document.querySelector(".monde").textContent')==='','une phrase pendant la préparation d’un film')}
    await c.close()}
  await b.close();console.log('errs',errs);process.exitCode=errs.length?1:0})();
