// La signature courte au lancement (site/depart.html, sources site/src/depart/) : jouée jusqu'au bout elle ouvre le hub, un appui, une touche ou la manette la passe,
// le son part au choc de la goutte au volume du joueur, bloqué ou coupé il ne gêne pas l'image, une image cassée ouvre quand même le hub. Seuls le PC et l'APK l'ouvrent : ni le hub ni les démos ne la citent.
// Usage : node tests/depart.js. Sortie attendue : errs []
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const R=path.join(__dirname,'..'),lis=f=>fs.readFileSync(path.join(R,f),'utf8'),errs=[],ok=(v,m)=>{console.log((v?'ok ':'KO ')+m);if(!v)errs.push(m)};
const page=lis('site/depart.html');
ok(/existsSync\(path\.join\(WWW, 'depart\.html'\)\)/.test(lis('pc/main.js')),'la version PC ouvre la signature, ou le hub si elle manque');
ok(JSON.parse(lis('apk/capacitor.config.json')).server.appStartPath==='/depart.html',"l'APK ouvre la signature");
ok(!/depart\.html/.test(lis('site/index.html')),'le hub ne la connaît pas : une fois par lancement');
ok(/if not DEMO:[^\n]*\n\s+files\["depart\.html"\]/.test(lis('build/build_site.py')),'absente des démos');
ok((page.match(/<script>/g)||[]).length===1&&page.includes('<meta charset="utf-8">'),"un seul script : l'emballage de l'APK peut le réduire et y poser sa règle de sécurité");
(async()=>{const b=await chromium.launch({args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
  const joue=async(nom,o={})=>{const ctx=await b.newContext({viewport:{width:960,height:540}}),p=await ctx.newPage();p.on('pageerror',e=>errs.push(nom+' : '+e));
    await p.route('**/index.html',r=>r.fulfill({contentType:'text/html',body:'<title>hub</title>'}));
    if(o.casse)await p.route('**/depart.html',r=>r.fulfill({contentType:'text/html',body:page.replace(/(image\/webp;base64,)[^']+/,'$1AAAA')}));
    await p.addInitScript(o=>{if(!/depart/.test(location))return;for(const k in o.cles||{})localStorage.setItem(k,o.cles[k]);const J=window.J={t0:0,son:null,gain:null},dit=()=>sessionStorage.setItem('J',JSON.stringify({...J,fin:performance.now()}));
      const s=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(q){J.son=q-this.context.currentTime;return s.apply(this,arguments)};
      const g=AudioContext.prototype.createGain;AudioContext.prototype.createGain=function(){const n=g.call(this);setTimeout(()=>{J.gain=n.gain.value});return n};
      if(o.bloque)Object.defineProperty(BaseAudioContext.prototype,'state',{get:()=>'suspended'});
      window.tenu=!!o.tenu;if(o.pad)navigator.getGamepads=()=>[{index:0,buttons:[{pressed:window.tenu}]}];
      const f=CanvasRenderingContext2D.prototype.putImageData;CanvasRenderingContext2D.prototype.putImageData=function(...a){if(!J.t0)J.t0=performance.now();return f.apply(this,a)};addEventListener('pagehide',dit)},o);
    await p.goto('http://jeu.test/depart.html').catch(()=>{});
    if(o.fait){await p.waitForFunction(()=>window.J&&J.t0);await p.waitForTimeout(150);await o.fait(p)}
    await p.waitForURL('**/index.html',{timeout:9000}).catch(()=>errs.push(nom+' : le hub ne s’ouvre pas'));
    const J=await p.evaluate(()=>JSON.parse(sessionStorage.getItem('J')||'{}'));await ctx.close();return{...J,vu:(J.fin-J.t0)/1000}};
  /* le même site, servi sans disque */
  const nv=b.newContext.bind(b);b.newContext=async o=>{const c=await nv(o);await c.route('http://jeu.test/**',r=>r.fulfill({contentType:'text/html',body:page}));return c};
  /* l'encre paraît au choc, à 0,24 s ; la fin est à 2,3 s */
  let J=await joue('entière');ok(J.vu>1.9&&J.vu<2.4,'entière : le hub après '+J.vu.toFixed(2)+' s d’encre');ok(J.son!=null&&J.son>.1&&J.son<.23,'le son part au choc : '+J.son);ok(Math.abs(J.gain-.8)<.01,'plein volume : '+J.gain);
  J=await joue('réglée',{cles:{'lb-genv':'50','lb-sndv':'40'},fait:p=>p.mouse.click(300,300)});ok(Math.abs(J.gain-.16)<.01,'volume du joueur : '+J.gain);ok(J.vu<1,'un appui la passe : '+J.vu.toFixed(2)+' s');
  J=await joue('coupée',{cles:{'lb-snd':'0','lb-sndv':'0'},fait:p=>p.keyboard.press('Enter')});ok(J.son==null&&J.vu<1,'bruitages coupés : aucun son, une touche la passe');
  J=await joue('manette',{pad:true,fait:p=>p.evaluate(()=>{window.tenu=true})});ok(J.vu<1,'la manette la passe : '+J.vu.toFixed(2)+' s');
  J=await joue('bouton déjà tenu',{pad:true,tenu:true});ok(J.vu>1.9,'un bouton déjà tenu ne la passe pas');
  J=await joue('son bloqué',{bloque:true});ok(J.son==null&&J.vu>1.9,'son bloqué par le système : l’image joue seule');
  J=await joue('image cassée',{casse:true});ok(J.t0===0&&J.fin<4000,'image cassée : le hub s’ouvre quand même');
  await b.close();console.log('errs',errs);process.exit(errs.length?1:0)})();
