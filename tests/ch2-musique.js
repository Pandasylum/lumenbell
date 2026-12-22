// Musique du Chapitre II : tout est en fichiers, avec les vrais mp3. Durée de chaque boucle = période + 3 s de queue ; en phase III, un palier = un fichier, une montée par palier gagné,
// jamais de blanc quand le palier suivant n'est pas décodé, reprise après pause au bon palier ; groupes décodés : palier en cours et suivant seulement ; aucun oscillateur au menu ni en phases I et II.
// Hors ligne. Sortie attendue : errs []
const fs=require('fs'),path=require('path'),launch=require('./launch'),leger=require('./leger'),lib=require('./ch2-lib');
const ROOT=path.resolve(__dirname,'..'),S=n=>fs.readFileSync(path.join(ROOT,'shared/sounds/musique-c2-'+n+'.mp3')).toString('base64');
const errs=[],ok=(c,m)=>{console.log(c?'ok':'KO',m);if(!c)errs.push(m)};
(async()=>{const file=lib.testPage(),b=await launch(),ctx=await b.newContext({viewport:{width:960,height:540}});await leger(ctx);
 await ctx.addInitScript(()=>{window.__osc=0;const o=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(){window.__osc++;return o.apply(this,arguments)};
  window.__go=[];const st=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(t,from){window.__go.push({d:this.buffer?this.buffer.duration:0,from:from||0});return st.apply(this,arguments)}});
 const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+file);await p.mouse.click(5,5);
 const noms=['menu','p1','p2','p3-1','p3-2','p3-3','p3-4','montee','intro'],F={};for(const n of noms)F['musique-'+n]=S(n);
 const ev=(f,a)=>p.evaluate(f,a),att=f=>p.waitForFunction(f,null,{timeout:5000});
 await ev(()=>{window.__g=[];const A=__t.LB.audio;A.sceneIf=(a,b)=>{window.__g=[[].concat(a),[].concat(b)]}});   // les groupes demandés, sans rien libérer
 await ev(F=>{__t.LB.audio.ungroup();for(const n in F)__t.LB.audio.add(n,F[n])},F);
 await p.waitForFunction(N=>N.every(n=>__t.LB.audio.has(n)),Object.keys(F),{timeout:30000});
 await ev(()=>{window.__osc=0});
 for(const [id,n,P] of [[4,'menu',64],[2,'p1',38.4],[1,'p2',34.285714]]){
  await ev(i=>{window.__go=[];__t.MUSIC.play(i)},id);const g=await ev(()=>window.__go);
  ok(g.length===1&&Math.abs(g[0].d-P-3)<.1&&await ev(()=>__t.MUSIC.file)==='musique-'+n,'MUSIC.play('+id+') : un tour de musique-'+n+' ('+(g[0]&&g[0].d.toFixed(2))+' s = période + queue)')}
 await p.waitForTimeout(400);ok(await ev(()=>window.__osc)===0,'menu, phases I et II : aucun oscillateur');
 const montees=()=>ev(()=>window.__go.filter(x=>Math.abs(x.d-3.24)<.1).length),G=()=>ev(()=>JSON.stringify(window.__g));
 await ev(()=>{__t.MUSIC.stop();__t.LB.audio.setMusic(true);__t.startRun('hard',true);const S=__t.S;S.mode='play';S.phase=3;S.form=1;S.rageN=0;S.rageHp0=null;document.getElementById('menu').hidden=true;window.__go=[];__t.MUSIC.play(3)});
 await p.waitForTimeout(400);ok(await ev(()=>__t.MUSIC.file)==='musique-p3-1'&&await montees()===0,'phase III, forme I : palier 1, sans montée');
 ok(await G()==='[["phase3","palier1"],["palier2"]]','groupes : palier 1 et suivant ('+await G()+')');
 await ev(()=>{__t.S.form=2});await att(()=>__t.MUSIC.file==='musique-p3-2');ok(await montees()===1,'forme II : palier 2, une montée');
 await ev(()=>{const A=__t.LB.audio;window.__has=A.has;A.has=n=>n!=='musique-p3-3'&&window.__has(n);__t.S.rageN=1});await p.waitForTimeout(400);
 ok(await ev(()=>__t.MUSIC.file)==='musique-p3-2'&&await montees()===2,'palier 3 pas prêt : la musique en cours continue');
 await ev(()=>{__t.LB.audio.has=window.__has});await att(()=>__t.MUSIC.file==='musique-p3-3');ok(await montees()===2,'palier prêt : il prend le relais, sans seconde montée');
 await p.waitForTimeout(300);ok(await G()==='[["phase3","palier3"],["palier4"]]','groupes : palier 3 et suivant ('+await G()+')');
 await ev(()=>{__t.MUSIC.stop();window.__go=[];__t.MUSIC.play(3)});await p.waitForTimeout(300);ok(await ev(()=>__t.MUSIC.file)==='musique-p3-3'&&await montees()===0,'reprise après pause : palier 3 tout de suite, sans montée');
 await ev(()=>{__t.S.rageN=2});await att(()=>__t.MUSIC.file==='musique-p3-4');await p.waitForTimeout(300);ok(await G()==='[["phase3","palier4"],["outro"]]','dernier palier : outro en avance ('+await G()+')');
 await ev(()=>{__t.S.mode='won'});await p.waitForTimeout(400);ok(await G()==='[["phase3"],["menu"]]','victoire : le thème du menu est décodé ('+await G()+')');
 // bande-son décodée en retard : elle rattrape l'image
 await ev(()=>{__t.MUSIC.stop();window.__go=[];const A=__t.LB.audio,pl=A.play;A.play=(n,o)=>null;__t.MUSIC.score('musique-intro');setTimeout(()=>{A.play=pl},700)});await p.waitForTimeout(1100);
 const g=(await ev(()=>window.__go)).filter(x=>x.d>30);ok(g.length===1&&g[0].from>.6&&g[0].from<1.2,'intro décodée 0,7 s en retard : elle part à l\'endroit de l\'image ('+(g[0]&&g[0].from.toFixed(2))+' s)');
 console.log('errs',JSON.stringify(errs));await b.close();process.exit(errs.length?1:0)})();
