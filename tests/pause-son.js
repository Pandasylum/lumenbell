// Son et pause (docs/decisions/2026-12-28-sons-controle.md) : dans les sept chapitres livrés, la carte de pause suspend le contexte audio (musique, ambiance, bruitages),
// rien de neuf ne part, puis tout reprend à l'endroit où c'était ; la pause fermée par n'importe quel chemin rend le son. C2 : le bourdon du dôme est chargé dans toutes les phases.
// Sortie attendue : errs []
const fs=require('fs'),path=require('path'),launch=require('./launch'),{copie}=require('./squelette-page'),{LIEN,CHAPITRES}=require('./tenirs');
const ROOT=path.resolve(__dirname,'..'),sleep=ms=>new Promise(r=>setTimeout(r,ms)),errs=[];
const ok=(c,m)=>{if(!c){errs.push(m);console.log('KO',m)}else console.log('ok',m)};
(async()=>{
  const C2=JSON.parse(fs.readFileSync(path.join(ROOT,'chapters/ch2-silent-bells/chapter.json'),'utf8')).sounds;
  ok(C2['bourdon-c2']==='commun','ch2 : le bourdon du dôme est dans le groupe commun');
  const b=await launch(['--autoplay-policy=no-user-gesture-required']);
  for(const ch of Object.keys(LIEN).filter(c=>/^ch\d$/.test(c))){
    const ctx=await b.newContext({viewport:{width:915,height:412}}),p=await ctx.newPage();p.on('pageerror',e=>{if(!e.message.includes('drawImage'))errs.push(ch+' '+e.message)});   /* saut direct au combat : les images du C7 ne sont pas encore là */
    await p.addInitScript(()=>{window.__mkLB=()=>window.__LB={}});
    await p.goto('file://'+copie(path.join(ROOT,'site',ch,'index.html'),ch+'-pause'));await sleep(400);await p.mouse.click(5,200);
    await p.evaluate(([l,ph])=>{window.__LB.audio.ensure();window.__dedans(l).neuf(ph,'normal')},[LIEN[ch],ch==='ch2'?2:CHAPITRES[ch].phases[0]]);await sleep(1500);
    const lis=()=>p.evaluate(()=>{const A=window.__LB.audio;return{etat:A.state,held:A.held,t:A.now(),carte:!document.getElementById('pause').hidden}});
    /* attend que l'etat voulu soit atteint (6 s au plus) : sur un lot charge, 300 ms ne suffisent pas toujours */
    const attend=async f=>{let l=await lis();for(let k=0;k<30&&!f(l);k++){await sleep(200);l=await lis()}return l};
    await p.keyboard.press('Escape');await sleep(500);const a=await lis();await sleep(1200);const z=await lis();
    ok(a.carte&&a.held&&a.etat==='suspended',ch+' : pause, contexte suspendu ('+a.etat+')');
    ok(z.t===a.t,ch+' : pause, l\'horloge du son n\'avance pas');
    ok(await p.evaluate(()=>{const A=window.__LB.audio;return A.loaded().every(n=>A.play(n)===null)}),ch+' : pause, aucun son neuf ne part');
    await p.keyboard.press('Escape');const r=await attend(l=>!l.carte&&!l.held&&l.etat==='running');
    ok(!r.carte&&!r.held&&r.etat==='running'&&r.t-z.t<1,ch+' : reprise au même endroit ('+(r.t-z.t).toFixed(2)+' s)');
    /* fermée sans passer par LB.pause.hide (le C1 le fait pour « Quitter ») */
    await p.keyboard.press('Escape');await sleep(300);await p.evaluate(()=>{document.getElementById('pause').hidden=true});const q=await attend(l=>!l.held&&l.etat==='running');
    ok(!q.held&&q.etat==='running',ch+' : carte fermée par un autre chemin, le son revient');
    await ctx.close();
  }
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0);
})();
