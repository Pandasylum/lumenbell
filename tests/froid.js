// Le tout premier lancement d'une tour, sauvegarde vide, en temps réel : Hub, carte, menu, Nouveau, intro, texte, entrée, premières secondes du combat (docs/decisions/2026-12-30-premier-lancement.md).
// Puis le retour dans la même tour : intro déjà vue, Réessayer, phases II et III lancées du menu, entrée passée dès que possible (RETOUR=0 : sans ce retour).
//   node tests/froid.js ch1 [ch2 …]     DETAIL=1 : ce qui se cuit pendant qu'une scène joue, avec son origine ; SITE=autre/site pour comparer ; TEL=1 : 915 x 412 tactile ; RAL=2 : processeur ralenti deux fois ; VOLET=entree ou fin : une moitié ; GPU=1 : le dessin passe par le chemin de la carte graphique (émulée) : le temps de la page n'est plus que celui du jeu, sans la peinture.
const R=require('path').resolve(__dirname,'..'),fs=require('fs'),path=require('path'),launch=require('./launch'),{copie,FINS,AVANT}=require('./squelette-page');
const SITE=path.resolve(process.env.SITE||R+'/site'),DETAIL=!!process.env.DETAIL,TEL=!!process.env.TEL,COMBAT=+process.env.COMBAT||6,RAL=+process.env.RAL||1,RETOUR=process.env.RETOUR!=='0',VOLET=process.env.VOLET||'';
const chs=process.argv.slice(2).filter(a=>/^ch\d$/.test(a));
/* dans la page : à chaque image, le moment du parcours, le temps pris par la page (hors peinture, qui dépend de la machine), ce qui a été cuit, et la mémoire des calques vivants */
function sonde(){
  const F=window.__froid={L:[],C:[],moment:'page',et:''};let js=0,px=0,n=0,l=0,R=[],mo=0,k=0;const vus=new WeakSet(),G={};
  const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>raf(t=>{const a=performance.now();try{f(t)}finally{js+=performance.now()-a}});
  /* cuisson : un calque hors de la page qui reçoit sa taille */
  for(const k of ['width','height']){const d=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,k);G[k]=d.get;/* la vraie taille : au C7 un calque pas encore cuit se cuit quand on lit la sienne, la sonde ne doit pas le faire */
    Object.defineProperty(HTMLCanvasElement.prototype,k,{configurable:true,enumerable:true,get:d.get,set(v){const m=this.width*this.height;d.set.call(this,v);if(!vus.has(this)){vus.add(this);R.push(new WeakRef(this))}
      if(k==='height'&&v>1&&!this.isConnected){const s=this.width*v;if(s>4000&&s!==m){n++;px+=s;if(F.detail)F.C.push([F.et+' '+F.moment,Math.round(performance.now()),s,(new Error().stack||'').split('\n').slice(2,9).map(x=>x.trim().replace(/^at /,'').replace(/\(?file:.*?:(\d+):\d+\)?/,'$1')).join(' < ')])}}}})}
  const vu=s=>{const e=document.querySelector(s);return!!e&&!e.hidden};
  const f=()=>{const t=performance.now();F.moment=vu('#seuil')||document.querySelector('#lbCarte')?'carte':vu('#cine')?'film':vu('.fondt')?'texte':vu('#menu')?'menu':document.documentElement.classList.contains('lb-scene')?'entrée':'combat';
    if(k++%15===0){mo=0;R=R.filter(r=>{const c=r.deref();if(c)mo+=G.width.call(c)*G.height.call(c)*4;return!!c});mo=Math.round(mo/1048576)}
    if(l)F.L.push([Math.round(t),Math.round(t-l),Math.round(js),F.et+' '+F.moment,n,px,mo]);const c=document.querySelector('#lbCarte');if(c&&c.classList.contains('pret')&&!F.carte)F.carte=Math.round(t);l=t;js=n=px=0;raf(f)};raf(f)}
const releve=async p=>{const G=[];const r=await p.evaluate(()=>({L:__froid.L,C:__froid.C,carte:__froid.carte}));let d=null;const S=[];for(const x of r.L){if(!d||d.m!==x[3])S.push(d={m:x[3],t:x[0],L:[]});d.L.push(x)}
    for(const s of S)if(s.L.length>3){const t=i=>s.L.map(x=>x[i]).sort((a,b)=>a-b),J=t(2),D=t(1),som=i=>s.L.reduce((a,x)=>a+x[i],0);G.push({m:s.m.trim(),dur:(s.L[s.L.length-1][0]-s.t)/1000,n:s.L.length,med:J[J.length>>1],medImage:D[D.length>>1],pire:J[J.length-1],pireImage:D[D.length-1],
      longues:s.L.filter(x=>x[2]>40).map(x=>[x[2],((x[0]-s.t)/1000).toFixed(1),x[4],x[0],x[1]]),cuits:som(4),mpx:som(5)/1e6,mo:t(6).pop(),
      /* arrêt : une image plus longue que ses voisines (médiane des huit d'avant et des huit d'après), et ce qui s'y est cuit. Le dessin courant, que ce serveur sans carte graphique fait lui-même, n'y compte donc pas */
      arrets:s.L.map((x,i)=>{const v=s.L.slice(Math.max(0,i-8),i+9).map(y=>y[2]).sort((a,b)=>a-b);return[x[2]-v[v.length>>1],((x[0]-s.t)/1000).toFixed(1),x[4],x[0],x[1],+(x[5]/1e6).toFixed(1)]}).filter(x=>x[0]>25).sort((a,b)=>b[0]-a[0]).slice(0,12)})}return{G,C:r.C,carte:r.carte}};
async function parcours(b,id){
  const c=await b.newContext({viewport:TEL?{width:915,height:412}:{width:1280,height:720},hasTouch:TEL,isMobile:TEL,locale:'fr-FR'}),errs=[],G=[],C=[];let carte=0;
  await c.addInitScript(()=>{if(!localStorage.getItem('lb-lang'))localStorage.setItem('lb-lang','fr')});await c.addInitScript(sonde);if(DETAIL)await c.addInitScript(()=>{__froid.detail=1});
  const p=await c.newPage();p.on('pageerror',e=>errs.push(id+' : '+e.message));
  const mo=()=>p.evaluate(()=>__froid.moment),et=s=>p.evaluate(s=>{__froid.et=s},s),dort=s=>p.waitForTimeout(s*1000),jusqu=async(f,s,quoi)=>{const t=Date.now();while(Date.now()-t<s*1000){if(await f())return;await p.waitForTimeout(60)}errs.push(id+' : '+quoi)};
  const clic=s=>p.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.hidden&&e.getClientRects().length){e.click();return true}return false},s);
  /* le texte est passé une demi-seconde après son bouton ; passe : l'entrée aussi, dès qu'elle le permet */
  const auCombat=async(quoi,passe)=>{let e=0;await jusqu(async()=>{const m=await p.evaluate(passe=>{const F=__froid,o=document.getElementById('ov'),s=document.getElementById('skip');if(!o.hidden&&!o.classList.contains('attend')&&F.moment==='texte'){if(!F.b)F.b=performance.now();else if(performance.now()-F.b>500){F.b=0;document.getElementById('go').click()}}
    if(passe&&F.moment==='entrée'&&s&&!s.hidden){if(!F.s)F.s=performance.now();else if(performance.now()-F.s>1200){F.s=0;s.click()}}return o.hidden?F.moment:'texte'},!!passe);return m==='combat'?++e>4:(e=0,false)},240,quoi+' : le combat ne vient pas');await dort(COMBAT)};
  const lance=async n=>{await clic('#menu [data-diff=normal]');await dort(.7);if(!await clic('#mphP [data-ph="'+n+'"]'))errs.push(id+' : phase '+n+' fermée')};
  const page=async(due,e)=>{await p.goto('file://'+SITE+'/index.html');await p.evaluate(([d,id,n])=>{sessionStorage.setItem('lb-carte-due',JSON.stringify(d));if(n)localStorage.setItem('lb-'+id+'-phases','{"normal":3}')},[due,id,e]);   /* ce que le Hub laisse à l'entrée */
    await p.goto('file://'+SITE+'/'+id+'/index.html?from=hub');if(RAL>1)await (await c.newCDPSession(p)).send('Emulation.setCPUThrottlingRate',{rate:RAL});await jusqu(async()=>await mo()==='menu',90,'le menu ne vient pas');await dort(1.2)};
  const lit=async()=>{const r=await releve(p);carte=carte||r.carte;C.push(...r.C);G.push(...r.G)};
  await page({n:+id.slice(2)});await lance(1);await auCombat('premier passage');await lit();
  if(RETOUR){await page({n:+id.slice(2),revu:true},1);await et('retour');await lance(1);await auCombat('retour',1);await et('réessayer');await p.evaluate(()=>document.getElementById('retryBtn').click());await dort(3);
    for(const n of [2,3]){/* C6 : départ direct, page neuve ; après « Réessayer » puis « Menu » le relevé n'y voyait pas venir le combat */if(id==='ch6'){await lit();await page({n:6,revu:true},1);await et('phase '+n)}else{await et('phase '+n);await p.evaluate(()=>document.getElementById('menuBtn').click());await dort(1)}await lance(n);await auCombat('phase '+n,1)}await lit()}
  await c.close();return{id,errs,carte,C,G}}
/* la fin, après le dernier combat : dernier coup, mort, carte de victoire, film de fin, retour au menu (FINS, tests/squelette-page.js) ; au Chapitre VII, ses trois fins, du dernier choix au menu */
async function fins(b,id){const F=FINS[id],errs=[],G=[],C=[],html=copie(SITE+'/'+id+'/index.html',id+'-froid'+process.pid);let carte=0;
  for(const fin of id==='ch7'?['','partager','briser','porter']:['']){const c=await b.newContext({viewport:TEL?{width:915,height:412}:{width:1280,height:720},hasTouch:TEL,isMobile:TEL,locale:'fr-FR'});
    await c.addInitScript(([id,fin])=>{window.__mkLB=()=>({});localStorage.setItem('lb-lang','fr');for(const k of ['intro','cine-p1in','cine-p2in','cine-p3in','cine-1in','cine-2in','cine-3in'])localStorage.setItem('lb-'+id+'-'+k,'1');localStorage.setItem('lb-'+id+'-phases','{"normal":3}');if(fin)localStorage.setItem('lb-'+id+'-fin',fin)},[id,fin]);await c.addInitScript(sonde);if(DETAIL)await c.addInitScript(()=>{__froid.detail=1});
    const p=await c.newPage();p.on('pageerror',e=>{errs.push(id+' : '+e.message);if(process.env.DBG)console.log(e.stack)});await p.goto('file://'+html);if(RAL>1)await (await c.newCDPSession(p)).send('Emulation.setCPUThrottlingRate',{rate:RAL});
    const dort=s=>p.waitForTimeout(s*1000),ded=s=>p.evaluate(s=>__dedans(s),s),clic=s=>p.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.hidden&&e.offsetParent!==null){e.click();return true}return false},s),mo=()=>p.evaluate(()=>document.getElementById('ov').hidden?__froid.moment:__froid.moment==='texte'?'texte':'carte');
    const combat=async()=>{for(let k=0,n=0;k<260&&n<5;k++){await clic('#skip');if(await p.evaluate(()=>!document.getElementById('ov').classList.contains('attend')))await clic('#ov:not([hidden]) #go');n=await mo()==='combat'?n+1:0;await dort(.15)}};
    const L=F.fins,der=L.length-1,et=s=>p.evaluate(s=>{__froid.et=s},s);
    /* le dernier coup vient quelques secondes après l'ultime : la fin s'est préparée pendant ce temps, comme en partie */
    const avant=async k=>{const a=(AVANT[id]||(()=>''))(L[k][0]);await ded(F.vie);if(a){await ded(a);for(let i=0;id==='ch5'&&i<120&&!await ded("!!(S.jeu.T&&S.jeu.T.g==='ultime')");i++){await dort(.25);await ded(F.vie)}}for(let i=0;i<12;i++){await ded(F.vie);await dort(.5)}await ded(F.vie)},film=async()=>{let ok=0;for(let k=0,f=0,v=0;k<900&&!ok;k++){await dort(.15);const m=await mo();if(m==='film')f=1;if(m==='carte'&&!f&&++v===12)await clic('#ov:not([hidden]) #go');if(f&&m!=='film'){await dort(2.5);ok=1}}if(!ok)errs.push(id+' '+fin+' : le film de fin ne passe pas')};
    await dort(2);await clic('#menu [data-diff=normal]');await dort(.7);await clic('#mphP [data-ph="'+(fin?3:1)+'"]');await dort(.6);await combat();
    if(fin){await ded('entre(3,null,true,3)');await dort(6);await ded("LB.store.set(LB.key('fin'),'"+fin+"')");await dort(4);await et('fin '+fin);await ded('fin()');await film()}
    else for(let k=0;k<=der;k++){const f=L[k];if(id==='ch7'){await et('');await ded(F.va(f[1]));await dort(F.charge/1000);await combat()}await dort(1.2);await et(f[0]+' avant');await avant(k);await et(f[0]);try{await ded(f[2])}catch(e){errs.push(id+', '+f[0]+' : '+e.message)}
      if(k===der&&id!=='ch7'){await film();break}
      /* jusqu'à la carte, ou jusqu'au combat de la partie suivante */let n=0;for(let i=0;i<400;i++){await dort(.15);const m=await mo();if(m==='carte'){await dort(1.5);break}n=m==='combat'&&i>40?n+1:0;if(n>8)break}
      if(await mo()==='carte'&&k<der){await et('après '+f[0]);await clic('#ov:not([hidden]) #go');await dort(.5);await combat();await dort(2)}await et('')}
    const r=await releve(p);G.push(...r.G.filter(g=>/ /.test(g.m)));C.push(...r.C.filter(x=>/^\S/.test(x[0])));await c.close()}
  fs.rmSync(path.dirname(html),{recursive:true,force:true});return{id,errs,carte,C,G}}
module.exports={parcours,fins};
if(require.main===module)(async()=>{const errs=[],J=[];
  for(const id of chs.length?chs:['ch1','ch2','ch3','ch4','ch5','ch6','ch7']){const b=await launch(process.env.GPU?['--use-angle=swiftshader','--enable-gpu-rasterization','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']:[]),r={id,errs:[],C:[],G:[]};for(const [f,oui] of [[parcours,VOLET!=='fin'],[fins,VOLET!=='entree']])if(oui){const x=await f(b,id);r.carte=r.carte||x.carte;for(const k of ['errs','C','G'])r[k].push(...x[k])}await b.close();errs.push(...r.errs);J.push(r);console.log('== '+id+(r.carte?' · carte visible à '+r.carte+' ms':''));
    for(const g of r.G)console.log(g.m.padEnd(17),(g.dur.toFixed(1)+' s').padStart(7),'· page',g.med,'pire',g.pire,'· image',g.medImage,'pire',g.pireImage,'· cuits',g.cuits,g.mpx.toFixed(1)+' Mpx','·',g.mo+' Mo','· arrêts',g.arrets.slice(0,8).map(x=>x[0]+'@'+x[1]+(x[2]?'c'+x[2]:'')).join(' ')||'aucun');
    if(DETAIL){const o={};for(const [m,,s,w] of r.C)if(/film|entrée|combat/.test(m)){const k=m+' '+w;(o[k]=o[k]||[0,0])[0]++;o[k][1]+=s}for(const [k,v] of Object.entries(o).sort((a,b)=>b[1][1]-a[1][1]).slice(0,40))console.log('  ',v[0]+'x',(v[1]/1e6).toFixed(2),k.slice(0,300))}}
  if(process.env.JSONF)fs.writeFileSync(process.env.JSONF,JSON.stringify(J));console.log('errs',errs);process.exitCode=errs.length?1:0})();
