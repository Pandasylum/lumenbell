// Musique du Chapitre I : tout est en fichiers. Le final part en trois fichiers aux instants de la table FIN ; la pause les suspend sur place, et après un son coupé seuls ceux qui restent à venir repartent ;
// le plan final et les montées des rages sont des fichiers ; aucun oscillateur (plus de synthèse). Hors ligne. Sortie attendue : errs []
const fs=require('fs'),path=require('path'),launch=require('./launch'),leger=require('./leger');
const ROOT=path.resolve(__dirname,'..'),S=n=>fs.readFileSync(path.join(ROOT,'shared/sounds/musique-c1-'+n+'.mp3')).toString('base64');
const errs=[],ok=(c,m)=>{console.log(c?'ok':'KO',m);if(!c)errs.push(m)};
(async()=>{const b=await launch(),ctx=await b.newContext({viewport:{width:960,height:540}});await leger(ctx);
 await ctx.addInitScript(()=>{window.__osc=0;const o=BaseAudioContext.prototype.createOscillator;BaseAudioContext.prototype.createOscillator=function(){window.__osc++;return o.call(this)};
  window.__go=[];const st=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(t){window.__go.push({t:t||0,now:this.context.currentTime,d:this.buffer?this.buffer.duration:0});return st.apply(this,arguments)}});
 const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+path.join(ROOT,'build/out/test.html'));await p.mouse.click(5,5);
 const noms=['finale-1','finale-2','finale-3','large','montee','p3-1','p3-2','p3-3','p3-4'],F={};for(const n of noms)F['musique-'+n]=S(n);
 await p.evaluate(F=>{__t.LB.audio.ungroup();for(const n in F)__t.LB.audio.add(n,F[n])},F);
 await p.waitForFunction(N=>N.every(n=>__t.LB.audio.has(n)),Object.keys(F),{timeout:20000});
 const joue=()=>p.evaluate(()=>window.__go.filter(x=>x.d>1.5).map(x=>({dt:x.t-x.now,d:x.d})));
 // entrée en scène sans musique ; regain de vie : silence, puis le palier suivant revient quand le Colosse se redresse
 const cur=()=>p.evaluate(()=>__t.MUS.cur);
 await p.evaluate(()=>{__t.hideMenu();__t.start();__t.goPhase(3,true);__t.setPause(false);document.getElementById('ov').hidden=true});await p.waitForTimeout(400);
 ok(await p.evaluate(()=>__t.getR().mode)==='intro'&&await cur()===null,'entrée en scène : pas de musique');
 await p.evaluate(()=>{const R=__t.getR();R.mode='play';R.boss.wait=99});await p.waitForFunction(()=>__t.MUS.cur==='game',null,{timeout:3000});
 await p.evaluate(()=>{const R=__t.getR();R.healed=true;R.boss.s='heal';R.boss.t=0});await p.waitForTimeout(400);
 ok(await cur()===null,'regain de vie : la musique se tait');
 await p.waitForFunction(()=>__t.MUS.cur==='game',null,{timeout:15000});
 ok(await p.evaluate(()=>__t.getR().boss.t>=2.4&&__t.MUS.key==='musique-p3-2'),'le Colosse se redresse : palier suivant');
 await p.evaluate(()=>{__t.getR().healed=false;__t.showMenu()});await p.waitForTimeout(200);
 // montées des rages
 await p.evaluate(()=>{__t.hideMenu();__t.start();__t.goPhase(3);__t.setPause(false);document.getElementById('ov').hidden=true});await p.waitForTimeout(400);
 await p.evaluate(()=>{const R=__t.getR();R.mode='play';window.__go=[];R.healed=true});await p.waitForTimeout(400);
 const montees=async()=>(await joue()).filter(x=>Math.abs(x.d-3.2)<.06).length;
 ok(await montees()===1,'le regain de vie joue une montée');
 await p.evaluate(()=>{__t.getR().u5=true});await p.waitForTimeout(300);await p.evaluate(()=>{__t.getR().u55=true});await p.waitForTimeout(300);
 ok(await montees()===3,'une montée par rage, une seule fois ('+await montees()+')');
 ok(await p.evaluate(()=>__t.MUS.key)==='musique-p3-4','dernier palier : musique-p3-4');
 // palier suivant pas encore décodé : la musique en cours continue, puis la suivante prend le relais
 await p.evaluate(()=>{const R=__t.getR();R.u55=false;R.u5=false});await p.waitForFunction(()=>__t.MUS.key==='musique-p3-2'&&__t.MUS.n>0,null,{timeout:5000});
 await p.evaluate(()=>{const A=__t.LB.audio;window.__has=A.has;A.has=n=>n!=='musique-p3-3'&&window.__has(n);__t.getR().u5=true});await p.waitForTimeout(400);
 ok(await p.evaluate(()=>__t.MUS.key==='musique-p3-2'&&__t.MUS.tr.hs.some(h=>!h.ended)),'palier pas prêt : pas de blanc, la musique en cours continue');
 await p.evaluate(()=>{__t.LB.audio.has=window.__has});await p.waitForFunction(()=>__t.MUS.key==='musique-p3-3'&&__t.MUS.n>0,null,{timeout:3000});ok(true,'palier prêt : il prend le relais');
 await p.evaluate(()=>{__t.getR().u55=true});await p.waitForTimeout(300);
 // final
 await p.evaluate(()=>{window.__go=[];__t.startFinale()});await p.waitForFunction(()=>__t.MUS.cur==='finale'&&__t.MUS.n===3,null,{timeout:5000});
 const f=(await p.evaluate(()=>({FIN:{d:__t.FIN.debut,c:__t.FIN.coup,h:__t.FIN.chute},t0:__t.MUS.t,go:window.__go.filter(x=>x.d>2.9).slice(-3)}))),e=f.go.map(x=>x.t-f.t0),v=[f.FIN.d,f.FIN.c,f.FIN.h];
 ok(e.length===3&&e.every((x,i)=>Math.abs(x-v[i])<.12),'final : trois fichiers à '+v.join(', ')+' s ('+e.map(x=>x.toFixed(2)).join(', ')+')');
 // la valeur lue suit l'horloge audio (un bloc de retard) : on attend le plein volume et on mesure quand il arrive (un fondu d'entrée de 0,35 s le mettrait après 1,4 s)
 const av=await p.evaluate(()=>new Promise(o=>{const A=__t.LB.audio,t0=A.now();(function w(){const d=A.now()-t0;if(Math.abs(__t.MUS.bus.finale.gain.value-.65)<.01)o(d);else if(d>3)o(9);else setTimeout(w,10)})()}));
 ok(av<.6,'final : volume plein dès la foudre ('+av.toFixed(2)+' s)');
 // pause (règle commune, docs/decisions/2026-12-28-sons-controle.md) : le contexte est suspendu, la piste reste en place et reprend où elle était, sans rien relancer
 await p.evaluate(()=>{__t.setPause(true)});await p.waitForTimeout(300);ok(await p.evaluate(()=>__t.LB.audio.state==='suspended'&&__t.MUS.cur==='finale'),'pause : contexte suspendu, piste gardée');
 await p.evaluate(()=>{window.__go=[];__t.setPause(false)});await p.waitForFunction(()=>__t.LB.audio.state==='running',null,{timeout:3000});await p.waitForTimeout(400);
 ok(await p.evaluate(()=>__t.LB.audio.state==='running')&&(await joue()).length===0,'reprise après la pause : la même piste continue, rien ne repart');
 // son coupé puis rétabli, lui, arrête la musique : seuls les fichiers qui restent à venir repartent
 await p.evaluate(()=>{__t.LB.audio.sound=false;__t.LB.audio.music=false});ok(await p.waitForFunction(()=>__t.MUS.cur===null,null,{timeout:3000}).then(()=>true,()=>false),'son coupé : silence');
 await p.evaluate(()=>{window.__go=[];__t.getR().fin.t=__t.FIN.coup+.5;__t.LB.audio.sound=true;__t.LB.audio.music=true});await p.waitForTimeout(400);
 ok((await joue()).length===1,'son rétabli après le coup au cœur : seul le fichier de la chute repart');
 await p.evaluate(()=>{window.__go=[];const R=__t.getR();R.apercu=true;R.fin.t=__t.FIN.fin+.01});await p.waitForFunction(()=>__t.MUS.key==='musique-large'&&__t.MUS.n===1,null,{timeout:5000});ok(true,'plan final : un tour de musique-large');
 ok(await p.evaluate(()=>window.__osc)===0,'aucun oscillateur');
 console.log('errs',JSON.stringify(errs));await b.close();process.exit(errs.length?1:0)})();
