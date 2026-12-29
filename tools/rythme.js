// Rythme des scènes : la plus longue image de chaque cinématique, entrée, fin et défaite d'un chapitre livré (après python3 build/build_site.py).
//   node tools/rythme.js ch2 [intro outro in fins defaite]    -> toutes ses scènes, ou celles nommées ; SITE=chemin pour mesurer une autre version de site/
// Le temps du jeu est simulé (tests/horloge.js), chaque image est chronométrée en temps réel, peinture comprise : une image longue est un arrêt à l'écran. Les images sous le menu ou une carte ne comptent pas.
//   PROFIL=1 : ce qui occupe chaque image trop longue.
// Une image dépasse quand elle prend plus de SEUIL ms et trois fois l'image médiane de sa scène. Une machine à la fois : deux mesures en parallèle se faussent.
const path=require('path'),R=path.resolve(__dirname,'..');const launch=require(R+'/tests/launch'),{horloge,avance}=require(R+'/tests/horloge'),{copie,espion,FINS}=require(R+'/tests/squelette-page');
const SEUIL=250,PAS=100;
const [id,...seules]=process.argv.slice(2),veut=k=>!seules.length||seules.includes(k),F=FINS[id];
(async()=>{const b=await launch(),page=copie(path.join(process.env.SITE||R+'/site',id,'index.html'),id+(process.env.SITE?'-avant':''));
  const ouvre=async vu=>{const ctx=await b.newContext({viewport:{width:1280,height:720},locale:'fr-FR'});
    await ctx.addInitScript(([id,vu])=>{localStorage.setItem('lb-lang','fr');localStorage.setItem('lb-'+id+'-unl','3');localStorage.setItem('db-unl','3');for(const k of vu)localStorage.setItem('lb-'+id+'-'+k,'1')},[id,vu]);
    await ctx.addInitScript(()=>{window.__reel=performance.now.bind(performance)});await ctx.addInitScript(espion);await horloge(ctx,1000/PAS);
    const pg=await ctx.newPage();pg.on('pageerror',e=>console.log('  ERREUR',e.message));await pg.goto('file://'+page);await avance(pg,400);await pg.waitForTimeout(900);await avance(pg,100);
    await pg.evaluate(()=>{window.__vis=s=>{const e=document.querySelector(s);return!!e&&!e.hidden&&e.offsetParent!==null};
      /* joue ms de temps simulé, image par image ; s'arrête quand fin() */
      window.__joue=async(ms,pas,fin)=>{const o=[],f=eval(fin);for(let t=0;t<ms;t+=pas){const a=__reel();await __avance(pas);for(const q of ['c','cineC']){const e=document.getElementById(q);if(e&&e.offsetParent!==null&&e.width>1)e.getContext('2d').getImageData(0,0,1,1)}o.push([t+pas,__reel()-a,a]);if(f())break;if(t%1000<pas)await new Promise(r=>{const m=new MessageChannel();m.port1.onmessage=r;m.port2.postMessage(0)})}return o}});
    return{ctx,pg}};
  const dit=(nom,L)=>{if(!L.length){console.log(id,nom,'| rien joué');return}const d=L.map(x=>x[1]).sort((x,y)=>x-y),m=d[d.length>>1],G=L.filter(x=>x[1]>SEUIL&&x[1]>3*m);
    console.log(id,nom,'| durée',(L[L.length-1][0]/1000).toFixed(1),'s | médiane',m.toFixed(0),'| max',d[d.length-1].toFixed(0),'ms | dépassent :',G.map(x=>(x[0]/1000).toFixed(1)+' s '+x[1].toFixed(0)).join(', ')||'aucune')};
  /* PROFIL=1 : pour chaque image qui dépasse, les fonctions qui l'occupent (temps total, ms) */
  const joue=async(pg,ms,fin,pas)=>{const va=()=>pg.evaluate(([ms,p,f])=>__joue(ms,p,f),[ms,pas||PAS,fin]);if(!process.env.PROFIL)return va();
    const c=await pg.context().newCDPSession(pg);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:1000});await c.send('Profiler.start');const t0=await pg.evaluate(()=>__reel()),L=await va(),{profile:p}=await c.send('Profiler.stop');
    const N=new Map(p.nodes.map(n=>[n.id,n])),pere=new Map();p.nodes.forEach(n=>(n.children||[]).forEach(k=>pere.set(k,n.id)));const m=L.map(x=>x[1]).sort((x,y)=>x-y)[L.length>>1];
    for(const [t,d,a] of L.filter(x=>x[1]>SEUIL&&x[1]>3*m).slice(0,8)){const S={};let u=0;p.samples.forEach((n,i)=>{u+=p.timeDeltas[i]/1000;const q=u+t0;if(q<a||q>a+d)return;const vu=new Set();for(let k=n;k;k=pere.get(k)){const f=N.get(k).callFrame,z=f.functionName+':'+f.lineNumber;if(f.functionName&&!vu.has(z)){vu.add(z);S[z]=(S[z]||0)+p.timeDeltas[i]/1000}}});
      console.log('   ',(t/1000).toFixed(1)+' s',d.toFixed(0)+' ms :',Object.entries(S).sort((x,y)=>y[1]-x[1]).slice(0,38).map(x=>x[0]+' '+x[1].toFixed(0)).join(' | '))}
    return L},clic=(pg,s)=>pg.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.hidden)e.click()},s),ded=(pg,c)=>pg.evaluate(c=>__dedans(c),c);
  const vus=['intro','end','cine-p1in','cine-p2in','cine-p3in','cine-1in','cine-2in','cine-3in'];
  const lance=async(pg,ph)=>{await clic(pg,'#menu [data-diff=normal]');await clic(pg,'#mphP [data-ph="'+ph+'"]')},attend=pg=>joue(pg,9000,"()=>document.getElementById('menu').hidden||__vis('#cine')");
  for(const k of ['intro','outro'])if(veut(k)){const {ctx,pg}=await ouvre(vus);await clic(pg,'#'+k+'Btn');await pg.waitForTimeout(600);for(let i=0;i<50&&!await pg.evaluate(()=>__vis('#cine'));i++){await avance(pg,200);await pg.waitForTimeout(30)}dit(k,await joue(pg,150000,"()=>!__vis('#cine')"));await ctx.close()}
  /* entrées de phase, première fois, par le menu des phases, qui les prépare (LB.prep) comme la carte de victoire */
  if(veut('in'))for(const n of [1,2,3]){const {ctx,pg}=await ouvre(['intro']);await lance(pg,n);if(F.charge)await pg.waitForTimeout(F.charge);await attend(pg);
    dit('entrée '+n,await joue(pg,40000,"()=>__vis('#ov')||!document.documentElement.classList.contains('lb-scene')"));await ctx.close()}
  if(veut('fins')||veut('defaite')){const {ctx,pg}=await ouvre(vus);const pret=async(ph)=>{if(ph){await ded(pg,F.va(ph));if(F.charge)await pg.waitForTimeout(F.charge);for(let i=0;F.pret&&i<40&&!await ded(pg,F.pret);i++)await pg.waitForTimeout(250);await avance(pg,300)}
      for(let i=0;i<80;i++){if(await pg.evaluate(()=>__vis('#skip')))await clic(pg,'#skip');else if(await pg.evaluate(()=>__vis('#ov')))await clic(pg,'#go');else if(i>2)break;await avance(pg,250)}await avance(pg,1500);await ded(pg,F.vie)};
    await lance(pg,1);await avance(pg,300);
    if(veut('fins'))for(const [k,ph,abat] of F.fins)try{await pret(ph);await ded(pg,abat);const L=await joue(pg,60000,"()=>__vis('#ov')&&!document.documentElement.classList.contains('lb-scene')");dit('fin '+k,L);if(k!==F.fins[F.fins.length-1][0]&&await pg.evaluate(()=>__vis('#ov'))){await clic(pg,'#go');await avance(pg,400)}}catch(e){console.log(id,'fin '+k,'| erreur',e.message.split('\n')[0])}
    await ctx.close()}
  if(veut('defaite')){const {ctx,pg}=await ouvre(vus);await lance(pg,1);await avance(pg,300);for(let i=0;i<80;i++){if(await pg.evaluate(()=>__vis('#skip')))await clic(pg,'#skip');else if(await pg.evaluate(()=>__vis('#ov')))await clic(pg,'#go');else if(i>2)break;await avance(pg,250)}
    await avance(pg,1500);await ded(pg,F.vie.replace('99','1'));dit('défaite',await joue(pg,90000,"()=>__vis('#ov')"));await ctx.close()}
  await b.close()})();
