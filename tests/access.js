// Réglages d'accessibilité (shared/js/05-access.js) : sous-panneau (chapitre et hub), choix gardés, tenir en deux appuis (LB.input). Sortie attendue : errs []
const fs=require('fs'),path=require('path');const launch=require('./launch');
const errs=[],R=path.resolve(__dirname,'../site');const ok=(c,m)=>{if(!c)errs.push(m)};
(async()=>{const b=await launch();
  for(const [nom,dir,gear] of [['ch1','ch1','#mGear'],['hub','','#setBtn']]){
    const pg=await b.newPage({viewport:{width:915,height:412}});pg.on('pageerror',e=>errs.push(nom+': '+e.message));
    await pg.goto('file://'+path.join(R,dir,'index.html'));await pg.waitForTimeout(500);if(!dir){await pg.click('#gateBtn');await pg.waitForTimeout(200)}
    await pg.click(gear);const vus=()=>pg.evaluate(()=>[...document.querySelectorAll('.hsrow')].filter(r=>r.getClientRects().length).map(r=>r.dataset.id).join(' '));
    const a=await vus();ok(a.includes('bg')&&a.includes('acc')&&!a.includes('shake'),nom+': panneau '+a);
    await pg.click('.hsrow[data-id=acc] button');const c=await vus();ok(c===(dir?'help ':'')+'shake flash deux dalton',nom+': accessibilité '+c);
    for(const id of ['shake','flash','dalton'])await pg.click('.hsrow[data-id='+id+'] [data-v='+(id==='shake'?'false':'true')+']');
    const k=await pg.evaluate(()=>['shake','flash','dalton'].map(k=>localStorage.getItem('lb-'+k)).join(''));ok(k==='011',nom+': choix gardés '+k);
    await pg.keyboard.press('Escape');ok((await vus()).includes('acc'),nom+': Échap ne revient pas aux réglages');
    await pg.keyboard.press('Escape');await pg.waitForTimeout(600);const z=await vus();ok(z==='',nom+': Échap ne ferme pas : '+z);await pg.close()}
  /* deux appuis : LB.input branché sur des gestes témoins, dans la page du hub (qui ne le branche pas) */
  const s=fs.readFileSync(path.join(R,'index.html'),'utf8'),i=s.lastIndexOf('})();'),f=path.join(R,'__access.html');fs.writeFileSync(f,s.slice(0,i)+'window.__ev=c=>eval(c);'+s.slice(i));
  try{const pg=await b.newPage();pg.on('pageerror',e=>errs.push('deux: '+e.message));await pg.goto('file://'+f);await pg.waitForTimeout(400);
    await pg.evaluate(()=>__ev("window.__j=[];let held=false,hold=true;LB.input.bind({press:()=>{held=true;__j.push('p')},release:()=>{held=false;__j.push('r')},tenu:()=>held,tenue:()=>hold});window.__hold=v=>hold=v;window.__deux=v=>LB.access.set('deux',v)"));
    const essai=async(deux,hold,n)=>{await pg.evaluate(([d,h])=>{__deux(d);__hold(h);__j.length=0},[deux,hold]);for(let i=0;i<n;i++)await pg.keyboard.press('Space');return pg.evaluate(()=>__j.join(''))};
    let j=await essai(false,true,2);ok(j==='prpr','réglage coupé: '+j);
    j=await essai(true,true,2);ok(j==='prr','tenue en deux appuis (p, puis r au 2e appui et à son relâchement) : '+j);
    j=await essai(true,false,2);ok(j==='prpr','appui simple inchangé: '+j);
  }finally{fs.unlinkSync(f)}
  await b.close();console.log('errs',errs);process.exit(errs.length?1:0)})();
