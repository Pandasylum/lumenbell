// La signature courte au lancement (site/depart.html = le hub + son bloc, sources site/src/depart/) : le dessin est tenu par un worker, le code du hub se lit dessous et ne la fait pas saccader,
// le logo tient jusqu'à ce que « Commencer » soit prêt, un appui ou une touche la passe sans toucher le hub, le son part au choc de la goutte au volume du joueur, bloqué ou coupé il ne gêne pas l'image,
// un worker qui manque lance le hub seul. Seuls le PC et l'APK l'ouvrent : ni le hub ni les démos ne la citent.
// Usage : node tests/depart.js. Sortie attendue : errs []
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const R=path.join(__dirname,'..'),SITE=path.join(R,'site'),lis=f=>fs.readFileSync(path.join(R,f),'utf8'),errs=[],ok=(v,m)=>{console.log((v?'ok ':'KO ')+m);if(!v)errs.push(m)};
const page=lis('site/depart.html');
ok(/existsSync\(path\.join\(WWW, 'depart\.html'\)\)/.test(lis('pc/main.js')),'la version PC ouvre la signature, ou le hub si elle manque');
ok(JSON.parse(lis('apk/capacitor.config.json')).server.appStartPath==='/depart.html',"l'APK ouvre la signature");
ok(!/depart/.test(lis('site/index.html')),'le hub ne la connaît pas : une fois par lancement');
ok(/if not DEMO:[^\n]*\n\s+files\["depart\.html"\]/.test(lis('build/build_site.py')),'absente des démos');
ok(page.includes('<canvas id="dpc"')&&page.includes('type="text/plain" id="hubjs"')&&(page.match(/<script>/g)||[]).length===1,'le hub est mis de côté (#hubjs) et lancé par le bloc de signature');
ok(fs.existsSync(path.join(SITE,'depart-signature.js'))&&/SIGNATURE=/.test(lis('site/depart-signature.js')),'le worker porte le dessin des fins du VII');
const TYPES={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',mp3:'audio/mpeg',json:'application/json',woff2:'font/woff2',png:'image/png'};
(async()=>{const b=await chromium.launch({args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
  const joue=async(nom,o={})=>{const ctx=await b.newContext({viewport:{width:960,height:540}}),p=await ctx.newPage();p.on('pageerror',e=>errs.push(nom+' : '+e));
    await ctx.route('http://jeu.test/**',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';if(o.sansWorker&&/depart-signature/.test(f))return r.abort();
      const q=path.join(SITE,f);if(!q.startsWith(SITE)||!fs.existsSync(q)||fs.statSync(q).isDirectory())return r.fulfill({status:404,body:''});r.fulfill({contentType:TYPES[f.split('.').pop()]||'application/octet-stream',body:fs.readFileSync(q)})});
    await p.addInitScript(o=>{localStorage.setItem('lb-lang','fr');for(const k in o.cles||{})localStorage.setItem(k,o.cles[k]);const J=window.J={son:null,gain:null,fin:null,go:0};
      const W=window.Worker;window.Worker=function(u){const w=new W(u);w.addEventListener('message',e=>{if(e.data.fin)J.fin=e.data});const pm=w.postMessage.bind(w);w.postMessage=function(m,t){if(m.go)J.go=performance.now();return pm(m,t)};return w};
      const s=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(q){if(!J.son)J.son=q-this.context.currentTime;return s.apply(this,arguments)};
      const g=AudioContext.prototype.createGain;AudioContext.prototype.createGain=function(){const n=g.call(this);setTimeout(()=>{if(J.gain==null)J.gain=n.gain.value});return n};
      if(o.bloque)Object.defineProperty(BaseAudioContext.prototype,'state',{get:()=>'suspended'});
},o);
    if(o.ralenti){const s=await ctx.newCDPSession(p);await s.send('Emulation.setCPUThrottlingRate',{rate:o.ralenti})}
    const t0=Date.now();await p.goto('http://jeu.test/depart.html');
    if(o.fait){await p.waitForFunction(()=>window.J&&J.go);await p.waitForTimeout(150);await o.fait(p)}
    await p.waitForFunction(()=>!document.getElementById('dpc'),null,{timeout:20000}).catch(()=>errs.push(nom+' : la signature ne se retire pas'));
    const r=await p.evaluate(()=>({J:window.J,fin:J.fin,gate:document.getElementById('gate').hidden,btn:document.getElementById('gateBtn').offsetParent!==null,prêt:document.documentElement.classList.contains('lb-ready'),hub:!document.getElementById('hubjs')}));
    r.vu=(Date.now()-t0)/1000;await ctx.close();return r};
  let J=await joue('entière');ok(J.btn&&J.prêt&&J.hub,'entière : « Commencer » est là, le hub s\'est lancé une fois la signature partie');ok(J.vu>2.2&&J.vu<4,'entière : '+J.vu.toFixed(2)+' s');ok(J.J.son!=null&&J.J.son>.15&&J.J.son<.26,'le son part au choc : '+J.J.son);ok(Math.abs(J.J.gain-.8)<.01,'plein volume : '+J.J.gain);
  ok(J.fin&&J.fin.gros<=40,'le dessin ne saccade pas : plus long intervalle '+(J.fin&&J.fin.gros)+' ms sur '+(J.fin&&J.fin.images)+' images');
  J=await joue('ralentie',{ralenti:4});ok(J.btn&&J.prêt,'processeur 4x : « Commencer » est là');ok(J.fin&&J.fin.gros<=40,'processeur 4x, le dessin ne saccade pas : '+(J.fin&&J.fin.gros)+' ms');
  J=await joue('réglée',{cles:{'lb-genv':'50','lb-sndv':'40'},fait:p=>p.mouse.click(300,300)});ok(Math.abs(J.J.gain-.16)<.01,'volume du joueur : '+J.J.gain);ok(J.vu<2.2&&J.btn&&!J.gate,'un appui la passe, le hub reste devant « Commencer » : '+J.vu.toFixed(2)+' s');
  J=await joue('touche',{cles:{'lb-snd':'0','lb-sndv':'0'},fait:p=>p.keyboard.press('Enter')});ok(J.J.son==null&&J.vu<2.2&&J.btn&&!J.gate,'bruitages coupés : aucun son, une touche la passe sans lancer le hub');
  J=await joue('son bloqué',{bloque:true});ok(J.J.son==null&&J.vu>2.2&&J.btn,'son bloqué par le système : l\'image joue seule');
  J=await joue('sans worker',{sansWorker:true});ok(J.btn&&J.prêt&&J.vu<4,'worker absent : le hub se lance seul, sans signature');
  await b.close();console.log('errs',errs);process.exit(errs.length?1:0)})();
