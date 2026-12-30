// Musique du Chapitre III : tout est en fichiers, avec les vrais mp3 du site. Durée de chaque boucle = période + 3 s de queue ; en phase III, un palier = un fichier, jamais de blanc quand le palier
// suivant n'est pas décodé ; seuls le palier en cours et le suivant sont décodés, 20 Mo de musique au plus ; bande-son décodée en retard : elle part à l'endroit de l'image.
// Hors ligne, après build/build_site.py. Sortie attendue : errs []
const path=require('path'),launch=require('./launch'),leger=require('./leger');
const errs=[],ok=(c,m)=>{console.log(c?'ok':'KO',m);if(!c)errs.push(m)};
(async()=>{const b=await launch(),ctx=await b.newContext({viewport:{width:960,height:540}});await leger(ctx);
 await ctx.addInitScript(()=>{window.__lbTest={skip:6};try{localStorage.setItem('lb-ch3-unl','3');localStorage.setItem('lb-ch3-intro','1')}catch(e){}
  window.__go=[];const st=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(t,from){window.__go.push({d:this.buffer?this.buffer.duration:0,from:from||0});return st.apply(this,arguments)}});
 const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+path.resolve(__dirname,'../site/ch3/index.html'));await p.mouse.click(5,5);
 const ev=(f,a)=>p.evaluate(f,a),att=(f,a)=>p.waitForFunction(f,a,{timeout:20000}).then(()=>true,()=>false);
 const LG={menu:46.2,p1:46.2,p2:46.2,'p3-1':46.2,'p3-2':46.2,'p3-3':46.2,'p3-4':46.2,intro:34,outro:42};
 const la=()=>ev(N=>N.filter(n=>window.__lbTest.c3.LB.audio.has('musique-'+n)),Object.keys(LG)),part=n=>att(d=>window.__go.some(x=>Math.abs(x.d-d)<.15),LG[n]);
 const decode=async(noms,m)=>{const v=noms.slice().sort().join();const r=await att(([N,v])=>N.filter(n=>window.__lbTest.c3.LB.audio.has('musique-'+n)).sort().join()===v,[Object.keys(LG),v]);
  const s=await la(),mo=s.reduce((a,n)=>a+LG[n]*48000*4/1e6,0);ok(r&&mo<20,m+' : décodées '+s.join(', ')+' ('+mo.toFixed(1)+' Mo)')};
 ok(await part('menu'),'menu : un tour de 43,2 s + 3 s de queue');await decode(['menu','p1'],'menu');
 const joue=(ph,extra)=>ev(([ph,x])=>{const T=window.__lbTest.c3;window.__go=[];T.startRun('hard',true);T.enterPhase(ph);const S=T.S();Object.assign(S,{mode:'play',nextAt:1e9},x||{})},[ph,extra]);
 await joue(1);ok(await part('p1'),'phase I : un tour');await decode(['p1','p2'],'phase I');
 await joue(2);ok(await part('p2'),'phase II : un tour');await decode(['p2','p3-1'],'phase II');
 await joue(3);ok(await part('p3-1'),'phase III : un tour');await decode(['p3-1','p3-2'],'phase III, palier 1');
 const tours=()=>ev(()=>window.__go.filter(x=>x.d>46).length);
 await ev(()=>{window.__go=[];const S=window.__lbTest.c3.S();S.part=2});await att(()=>window.__go.some(x=>x.d>46));ok(await tours()===1,'le cerf : palier 2');await decode(['p3-2','p3-3'],'palier 2');
 // palier 3 pas encore décodé : la musique en cours continue, puis il prend le relais
 await ev(()=>{window.__go=[];const T=window.__lbTest.c3,A=T.LB.audio;window.__has=A.has;A.has=n=>n!=='musique-p3-3'&&window.__has(n);T.S().wd={open:1}});await p.waitForTimeout(700);
 ok(await tours()===0,'palier 3 pas prêt : la musique en cours continue');
 await ev(()=>{window.__lbTest.c3.LB.audio.has=window.__has});await att(()=>window.__go.some(x=>x.d>46));ok(await tours()===1,'palier 3 prêt : il prend le relais');await decode(['p3-3','p3-4'],'palier 3');
 await ev(()=>{window.__go=[];window.__lbTest.c3.S().wd={open:1,ant:1}});await att(()=>window.__go.some(x=>x.d>46));ok(await tours()===1,'dernier palier');await decode(['p3-4','outro'],'palier 4');
 await ev(()=>{const T=window.__lbTest.c3;T.die();T.S().deadShown=true});await decode(['p3-1'],'défaite : le palier 1 se prépare');
 // bande-son de l'intro pas encore décodée au départ : elle rattrape l'image
 const bt=await ev(()=>{const T=window.__lbTest.c3,A=T.LB.audio,pl=A.play;A.play=(n,o)=>n==='musique-intro'?null:pl(n,o);T.S().mode='menu';T.LB.menu.show(false);const x=[...document.querySelectorAll('#menu button')].find(x=>/Intro/.test(x.textContent));if(x)x.click();const va=setInterval(()=>{if(T.LB.cine.active()){clearInterval(va);setTimeout(()=>{A.play=pl},1200)}},20);/* le film part quand il est prêt */return !!x});
 ok(bt,'bouton Intro du menu');await part('intro');const g=(await ev(()=>window.__go)).filter(x=>Math.abs(x.d-34)<.15);
 ok(g.length===1&&g[0].from>.5&&g[0].from<3,"intro décodée en retard : elle part à l'endroit de l'image ("+(g[0]&&g[0].from.toFixed(2))+' s)');
 console.log('errs',JSON.stringify(errs));await b.close();process.exit(errs.length?1:0)})();
