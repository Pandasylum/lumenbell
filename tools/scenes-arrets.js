// Arrêts pendant les fins de phase, les passages et leurs cartes, en temps réel (docs/decisions/2026-12-29-raccords-scenes.md).
//   node tools/scenes-arrets.js ch6 [1 2 …]     numéros de fins (FINS, tests/squelette-page.js) ; SEUIL=120 ms ; SITE=autre/site pour l'avant. Rien n'échoue : c'est un relevé.
const R=require('path').resolve(__dirname,'..'),launch=require(R+'/tests/launch'),{copie,espion,FINS}=require(R+'/tests/squelette-page');
const [id,...v]=process.argv.slice(2),F=FINS[id],SEUIL=+process.env.SEUIL||120;
const AVANT={/* sa première rage passée, l'ultime en cours : la salle et le boss sont déjà ceux de la scène */ch5:k=>k==='p2out'?'S.casse2=1;S.blesse=1;S.etat5={rage1:true};S.bossHp=LB.BOSS_RULES.finalHp':'',ch4:()=>'S.bossHp=2',ch6:k=>'PLANS.avance(S.ph,SC[S.ph].'+(/out/.test(k)?'fin':'passages['+(k.slice(-1)-1)+']')+')'};
(async()=>{const b=await launch(),page=copie((process.env.SITE||R+'/site')+'/'+id+'/index.html',id+'-arrets'+process.pid);
  for(let i=0;i<F.fins.length;i++){if(v.length&&!v.includes(String(i+1)))continue;const f=F.fins[i],c=await b.newContext({viewport:{width:960,height:540},locale:'fr-FR'}),errs=[];
    await c.addInitScript(id=>{localStorage.setItem('lb-lang','fr');localStorage.setItem('lb-tuto','["block","dodge","parfait","tot","riposte","still","hold","release","jump","pierce","hammer"]');for(const k of ['intro','end','cine-p1in','cine-p2in','cine-p3in','cine-1in','cine-2in','cine-3in'])localStorage.setItem('lb-'+id+'-'+k,'1');localStorage.setItem('lb-'+id+'-unl','3');localStorage.setItem('db-unl','3')},id);
    await c.addInitScript(espion);const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message+(process.env.PILE?' '+e.stack.split('\n').slice(1,7).join(' < '):'')));await p.goto('file://'+page);await p.waitForTimeout(2000);
    const ded=s=>p.evaluate(s=>__dedans(s),s),clic=s=>p.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.hidden&&e.offsetParent!==null){e.click();return true}return false},s),
      libre=()=>p.evaluate(()=>document.getElementById('ov').hidden&&document.getElementById('menu').hidden&&(document.querySelector('.fondt')||{hidden:true}).hidden&&!document.documentElement.classList.contains('lb-scene')),
      combat=async()=>{for(let k=0,n=0;k<160&&n<4;k++){await clic('#skip');await clic('#ov:not([hidden]) #go');n=await libre()?n+1:0;await p.waitForTimeout(150)}};
    const P=f[1]?i:F.fins.slice(0,i).map((x,k)=>x[1]?k:-1).filter(k=>k>=0).pop(),n=F.fins[P][1];
    await clic('#menu [data-diff=normal]');await p.waitForTimeout(300);await clic('#mphP [data-ph="'+Math.floor(n)+'"]');await p.waitForTimeout(600);await combat();
    if(id==='ch7'&&n!==2){await ded(F.va(n));await p.waitForTimeout(F.charge);await combat()}
    await p.waitForTimeout(1200);
    for(let k=P;k<i;k++){await ded(F.vie);await ded(F.fins[k][2]);await p.waitForTimeout(F.fins[k][4]||F.attente||700);await combat();await p.waitForTimeout(1200)}
    /* comme en partie : le dernier coup vient après l'ultime, et la fin s'est préparée pendant ce temps */
    await ded(F.vie);const av=(AVANT[id]||(()=>''))(f[0]);if(av){await ded(av);for(let k=0;id==='ch5'&&k<120&&!await ded("!!(S.jeu.T&&S.jeu.T.g==='ultime')");k++){await p.waitForTimeout(250);await ded(F.vie)}for(let k=0;k<20;k++){await p.waitForTimeout(250);if(k>9&&await p.evaluate(()=>!__dedans('LB.prep.reste()')))break;await ded(F.vie)}}
    await ded(F.vie);await p.evaluate(()=>{const A=window.__ar={t0:performance.now(),d:performance.now(),L:[],n:0};const vis=s=>{const e=document.querySelector(s);return e&&!e.hidden&&e.getClientRects().length>0},g=()=>{const t=performance.now();A.n++;A.L.push([Math.round(A.d-A.t0),Math.round(t-A.d),vis('#cine')?'film':vis('.fondt')?'texte':vis('#ov')?'carte':document.documentElement.classList.contains('lb-scene')?'scène':vis('#menu')?'menu':'jeu']);A.d=t;requestAnimationFrame(g)};requestAnimationFrame(g)});
    try{await ded(f[2])}catch(e){errs.push('fin : '+e.message)}
    let fini=0,suite=0;for(let k=0;k<560&&!fini;k++){await p.waitForTimeout(150);const e=await p.evaluate(()=>{const L=__ar.L;return L.length?L[L.length-1][2]:''});if(e==='carte'&&!suite){await p.waitForTimeout(1500);await clic('#ov:not([hidden]) #go');suite=1;await p.waitForTimeout(1200)}else if(suite&&e==='texte'&&f[0]!=='p3out'||e==='menu')fini=1;else if(suite&&e==='film'){suite++;if(suite>200)fini=1}else if(!suite&&e==='jeu'&&k>30)fini=1}
    const r=await p.evaluate(()=>({L:__ar.L,n:__ar.n})),l=r.L.filter(x=>x[1]>=SEUIL).sort((a,b)=>b[1]-a[1]),et=[];for(const x of r.L)if(!et.length||et[et.length-1][1]!==x[2])et.push([(x[0]/1000).toFixed(1),x[2]]);
    console.log(id,f[0],'·',et.map(x=>x.join(' ')).join(' → '),'·',l.length,'arrêts ·',l.slice(0,8).map(x=>x[1]+' ms à '+(x[0]/1000).toFixed(1)+' ('+x[2]+')').join(', '),errs.length?'· ERREUR '+errs[0]:'');await c.close()}
  await b.close()})();
