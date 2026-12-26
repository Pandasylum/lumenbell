// Chapitre VI, intro, choix et fin (80-cine.js), au pas du test : node tests/ch6-films.js   Sortie attendue : errs []
// 1. l'intro va au bout, chaque plan se dessine, chaque phrase passe à son heure ; 2. le choix : rien = sceller ; un appui trop tôt, une touche gardée ou Échap ne comptent pas ; un appui pendant que Vharos parle attend la fin de sa phrase ;
//    au doigt aussi ; « Passer » absent pendant le choix, présent après ; 3. chaque fin va au bout, le choix est gardé pour le Chapitre VII, et revoir la fin depuis le menu n'y touche pas ; 4. les calques du film sont rendus en sortant.
const path=require('path'),launch=require('./launch'),{horloge}=require('./horloge');const errs=[],dit=(ok,m)=>{if(!ok)errs.push(m)};
(async()=>{const b=await launch(),ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
  pg.on('pageerror',e=>{if(!errs.includes(e.message))errs.push(e.message)});await pg.goto('file://'+path.resolve(__dirname,'../site/ch6/index.html'));await pg.evaluate(()=>window.__avance(300));
  /* joue un film : gestes = [[instant, 'touche' | 'garde' | 'echap' | 'doigt']] ; une image dessinée toutes les 1,5 s */
  const film=(m,gestes,fin,revu)=>pg.evaluate(([m,G,fin,revu])=>{const Z=window.__lbTest.chap,C=Z.LB.cine,q=s=>document.querySelector(s),J={dits:[],fini:0,boutons:[]};C.manual=true;localStorage.removeItem('lb-ch6-choix');if(revu)localStorage.setItem('lb-ch6-choix',revu);Z.FILM[m][revu?'replay':'play'](()=>{J.fini=1});let t=0,der='';
    const T={touche:()=>dispatchEvent(new KeyboardEvent('keydown',{key:' '})),garde:()=>dispatchEvent(new KeyboardEvent('keydown',{key:' ',repeat:true})),echap:()=>dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})),doigt:()=>q('#cine').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))};
    for(let i=0;i<900&&!J.fini&&t<fin;i++){C.step(.1,i%15===0);t+=.1;for(const g of G)if(!g[2]&&t>=g[0]){g[2]=1;T[g[1]]()}const x=q('#cineCap').textContent;if(x!==der){der=x;if(x)J.dits.push([+t.toFixed(1),x])}J.boutons.push(!q('#cineSkip').hidden)}
    J.t=+t.toFixed(1);J.choix=Z.LB.choixVharos();if(!J.fini)Z.LB.cine.skip();return J},[m,gestes,fin||99,revu]);
  await pg.evaluate(()=>window.__lbTest.chap.LB.feats.reset());let r=await film('intro',[]);dit(r.fini&&r.t>=47.5&&r.t<49,'intro : durée '+r.t);dit(r.dits.length===8,'intro : '+r.dits.length+' phrases au lieu de 8');
  const DIT=5.6,VII=/VII/;
  for(const [nom,G,choix,d] of [['rien',[],'sceller',59],['trop tôt',[[.4,'touche']],'sceller',59],['touche gardée',[[3,'garde']],'sceller',59],['Échap',[[3,'echap']],'sceller',59],['pendant la phrase',[[3,'touche']],'sacrifier',DIT+54],['au dernier moment, au doigt',[[7.5,'doigt']],'sacrifier',7.5+54]]){
    const court=!/^(rien|pendant)/.test(nom);r=await film('outro',G,court?12:99);dit(r.choix===choix,nom+' : '+r.choix);if(!court){dit(r.fini&&Math.abs(r.t-d)<.6,nom+' : durée '+r.t);dit(VII.test(r.dits[r.dits.length-1][1]),nom+' : pas de carton « à suivre »');dit(r.dits.length===(choix==='sceller'?10:10),nom+' : '+r.dits.length+' phrases')}
    dit(!r.boutons.slice(5,50).includes(true),nom+' : « Passer » pendant le choix');dit(r.boutons[85],nom+' : pas de « Passer » après le choix')}
  /* revoir la fin depuis le menu : l'autre fin se joue, le choix gardé ne change pas */
  r=await film('outro',[[3,'touche']],12,'sceller');dit(r.choix==='sceller'&&/frappe|strikes/.test(r.dits[1][1]),'revoir la fin : '+r.choix+' '+JSON.stringify(r.dits));
  dit(await pg.evaluate(()=>!!window.__lbTest.chap.LB.feats.state().got['6-choix']),'les deux fins vues : haut fait pas gagné');
  await pg.evaluate(()=>{window.__lbTest.chap.LB.cine.manual=false;return window.__avance(2500)});dit(!await pg.evaluate(()=>window.__lbTest.chap.LB.mem.stat().films6.built),'calques du film gardés après la fin');
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
