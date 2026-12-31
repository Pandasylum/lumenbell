// La signature courte au lancement (site/depart.html = le hub + son bloc, sources site/src/depart/) : un film (image et son ensemble), parti une fois chargé en entier, le code du hub se lit derrière,
// le hub n'apparaît qu'à la vraie fin du film, un appui ou une touche le passe sans toucher le hub, le son suit le volume du joueur, bloqué ou coupé il ne gêne pas l'image,
// un film illisible lance le hub seul. Seuls le PC et l'APK l'ouvrent : ni le hub ni les démos ne la citent.
// Usage : node tests/depart.js. Sortie attendue : errs []
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const R=path.join(__dirname,'..'),SITE=path.join(R,'site'),lis=f=>fs.readFileSync(path.join(R,f),'utf8'),errs=[],ok=(v,m)=>{console.log((v?'ok ':'KO ')+m);if(!v)errs.push(m)};
const page=lis('site/depart.html');
ok(/existsSync\(path\.join\(WWW, 'depart\.html'\)\)/.test(lis('pc/main.js')),'la version PC ouvre la signature, ou le hub si elle manque');
ok(JSON.parse(lis('apk/capacitor.config.json')).server.appStartPath==='/depart.html',"l'APK ouvre la signature");
ok(!/depart/.test(lis('site/index.html')),'le hub ne la connaît pas : une fois par lancement');
ok(/if not DEMO:[^\n]*\n\s+files\["depart\.html"\]/.test(lis('build/build_site.py')),'absente des démos');
ok(page.includes('<video id="dpc"')&&page.includes('src="data:video/webm;base64,')&&page.includes('type="text/plain" id="hubjs"')&&(page.match(/<script>/g)||[]).length===0,'le film est dans la page, le hub est mis de côté (#hubjs) et lancé par le bloc de signature');
const TYPES={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',mp3:'audio/mpeg',json:'application/json',woff2:'font/woff2',png:'image/png'};
(async()=>{const b=await chromium.launch({args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
  const joue=async(nom,o={})=>{const ctx=await b.newContext({viewport:{width:960,height:540}}),p=await ctx.newPage();p.on('pageerror',e=>errs.push(nom+' : '+e));
    await ctx.route('http://jeu.test/**',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';
      const q=path.join(SITE,f);if(!q.startsWith(SITE)||!fs.existsSync(q)||fs.statSync(q).isDirectory())return r.fulfill({status:404,body:''});r.fulfill({contentType:TYPES[f.split('.').pop()]||'application/octet-stream',body:fs.readFileSync(q)})});
    await p.addInitScript(o=>{localStorage.setItem('lb-lang','fr');for(const k in o.cles||{})localStorage.setItem(k,o.cles[k]);const J=window.J={go:0,fin:0,vol:null,muet:null,perdues:null,images:null};
      for(const [t,f] of [['playing',v=>{J.go=J.go||performance.now();J.vol=v.volume;J.muet=v.muted}],['ended',v=>{J.fin=performance.now();const q=v.getVideoPlaybackQuality();J.perdues=q.droppedVideoFrames;J.images=q.totalVideoFrames}]])addEventListener(t,e=>{if(e.target.id==='dpc')f(e.target)},true);
      if(o.bloque){const play=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){return this.id==='dpc'&&!this.muted?Promise.reject(new DOMException('bloqué','NotAllowedError')):play.call(this)}}
      if(o.illisible)addEventListener('DOMContentLoaded',()=>{const v=document.getElementById('dpc');if(v)v.src='data:video/webm;base64,AAAA'});
    },o);
    if(o.ralenti){const s=await ctx.newCDPSession(p);await s.send('Emulation.setCPUThrottlingRate',{rate:o.ralenti})}
    const t0=Date.now();await p.goto('http://jeu.test/depart.html');
    if(o.fait){await p.waitForFunction(()=>window.J&&J.go);await p.waitForTimeout(150);await o.fait(p)}
    await p.waitForFunction(()=>!document.getElementById('dpc'),null,{timeout:20000}).catch(()=>errs.push(nom+' : la signature ne se retire pas'));
    const r=await p.evaluate(()=>({J:window.J,gate:document.getElementById('gate').hidden,btn:document.getElementById('gateBtn').offsetParent!==null,prêt:document.documentElement.classList.contains('lb-ready'),hub:!document.getElementById('hubjs')}));
    r.vu=(Date.now()-t0)/1000;await ctx.close();return r};
  let J=await joue('entière');const d=(J.J.fin-J.J.go)/1000;ok(J.btn&&J.prêt&&J.hub,'entière : « Commencer » est là, le hub s\'est lancé une fois la signature partie');ok(d>2.2&&d<2.6&&J.vu<4.5,'le film joue en entier : '+d.toFixed(2)+' s, '+J.J.perdues+' image(s) perdue(s) sur '+J.J.images);ok(J.J.vol===1&&!J.J.muet,'avec le son, plein volume : '+J.J.vol);
  J=await joue('ralentie',{ralenti:4});ok(J.btn&&J.prêt&&J.J.fin>0,'processeur 4x : le film va au bout ('+J.J.perdues+' image(s) perdue(s)) et « Commencer » est là');
  J=await joue('réglée',{cles:{'lb-genv':'50','lb-sndv':'40'},fait:p=>p.mouse.click(300,300)});ok(Math.abs(J.J.vol-.2)<.01,'volume du joueur : '+J.J.vol);ok(!J.J.fin&&J.btn&&!J.gate,'un appui la passe, le hub reste devant « Commencer » : '+J.vu.toFixed(2)+' s');
  J=await joue('touche',{cles:{'lb-snd':'0','lb-sndv':'0'},fait:p=>p.keyboard.press('Enter')});ok(J.J.muet===true&&!J.J.fin&&J.btn&&!J.gate,'bruitages coupés : aucun son, une touche la passe sans lancer le hub');
  J=await joue('son bloqué',{bloque:true});ok(J.J.muet===true&&J.J.fin>0&&J.btn,'son bloqué par le système : l\'image joue seule');
  J=await joue('illisible',{illisible:true});ok(J.btn&&J.prêt&&!J.J.go,'film illisible : le hub se lance seul, sans signature');
  await b.close();console.log('errs',errs);process.exit(errs.length?1:0)})();
