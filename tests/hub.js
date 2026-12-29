// Hub de la serie (site/index.html, session menu/crown A) : etats, interaction, clavier, langues, mouvement reduit, tailles.
// 1. profils : vierge / I termine / I et II termines / II termine sans I (II reste ferme) / ancienne cle eb-end / cles absentes,
//    partielles, corrompues / localStorage et sessionStorage bloques (le hub s'ouvre, profil vierge). Pour chacun : etat de chaque
//    tour (closed, play, done, soon), tours fermees desactivees et sans libelle.
// 2. interaction : ecran de demarrage (un seul bouton), toucher une tour ouvre la carte (« Chapitre N », nom, « Entrer »), III :
//    « A venir » sans « Entrer », tour fermee et centre : rien ; Echap ferme la carte ; fleches (sens horaire, boucle), Entree ;
//    Entrer mene au chapitre sans ecran de demarrage, Retour ramene au hub sans ecran ; double toucher / double Entree : une seule
//    navigation ; tours terminees pas encore fetees (lb-hub-lit) : elles s'allument a l'arrivee avec leur cloche, une seule fois
//    (rechargement : pas de rejeu ; tour deja fetee : allumee sans cloche) ; lien « Chapitres » dans le chapitre.
// 3. FR et EN ; mouvement reduit = preference du systeme seule (aucun reglage, aucune cle lb-pref-motion) : en mode normal comme en
//    mouvement reduit, les trois etats de la tour II (fermee, a jouer, terminee) donnent trois rendus differents sur le canvas ; en
//    mouvement reduit, deux images a 0,7 s d'ecart sont identiques (rien ne bouge), en mode normal elles different ; aucun mot
//    « Couronne » / « Crown » dans le texte visible, les libelles d'accessibilite, les titres ni le titre de la page.
// 3b. reglages (roue) : Musique, Bruitages (lb-mus, lb-snd), pas de reglage de mouvement, Echap ;
//    reinitialisation : un clic ou un appui relache avant 2 s n'efface rien (jauge revenue a zero), 2 s maintenues effacent toute la
//    progression (RESET_T, anciennes cles comprises) et gardent langue et reglages ; le hub revient a l'etat vierge, meme apres rechargement.
//    Un seul bouton « Reinitialiser le jeu » : meme effacement, hauts faits, lecons et fins vues compris (rien ne reste a part langue et reglages).
// 3c. son (fichiers, HUB_T.snd) : table (niveaux, boucles), musique et vent en boucle aux bornes voulues, aucun oscillateur (plus de
//    fond ni de cloche synthetises), cloche de chaque tour a sa vitesse (1 / 0,841 / 0,749) et a son passe-bas ; plein ecran absent (hub et chapitres).
// 4. tailles 375x667, 390x844, 844x390 (tactile), 1280x720, 1920x1080 : zones tactiles >= 48 px, rien hors de l'ecran, pas de
//    defilement, les tours ne chevauchent ni le titre ni le bas ; titre sur le meme axe vertical que la figure (ecart <= 2 px) ; version
//    dans le coin bas droit a la hauteur du Tutoriel ; carte d'entree (petite, a cote de la tour : dessous, dessus ou sur un cote) : dans
//    l'ecran, pour chacune des six tours son rectangle ne recouvre la zone d'aucune tour ni du centre, la pointe est sur la carte, tour
//    choisie marquee, toucher une autre tour deplace la carte, fond ou Echap la ferme ; rotation en cours de route.
//    Les six tours : une copie temporaire du hub (IV a VI « a venir », sans la VII, tours toutes ouvertes) sert
//    aux six tours.
// Usage : node hub.js (python3 build/build_site.py avant). Sortie attendue : errs []
const path=require('path'),fs=require('fs'),os=require('os');const launch=require('./launch');
// Le hub est servi en http (serveur local, racine du depot) : le stockage des pages file:// n'est pas fiable d'une navigation a l'autre
// (cause des echecs intermittents « rechargement » : le nouveau document voyait un stockage vide, l'application ecrit pourtant de facon synchrone).
const ROOT=path.resolve(__dirname,'..'),errs=[];let HUB='',BASE='',SIX='';
const server=require('http').createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);
 if(u==='/__six.html'){r.writeHead(200,{'content-type':'text/html; charset=utf-8'});return r.end(SIX)}
 const f=path.join(ROOT,u);if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':/\.html$/.test(f)?'text/html; charset=utf-8':'text/plain; charset=utf-8'});r.end(fs.readFileSync(f))});
const check=(c,msg)=>{if(!c)errs.push(msg)};
const SECRET=/couronne|crown/i,HUB_PAD=16;
// table du hub lue dans le source construit (le hub est dans une fonction : HUB_T n'est pas global)
const SRC=fs.readFileSync(path.resolve(__dirname,'../site/index.html'),'utf8'),HT=new Function('return '+SRC.match(/const HUB_T=(\{[\s\S]*?\n\});/)[1])(),
 HC=new Function('return '+SRC.match(/const HUB_CH=(\[[\s\S]*?\n\]);/)[1])();
// instrumentation : oscillateurs crees (aucun attendu), filtres, fichiers son lances (vitesse, boucle, bornes, duree) ; cloche = fichier
// non boucle de plus de 5 s (cloche.mp3 : 10 s ; souffle et bouton durent moins d'une seconde)
const PROBE=()=>{const A=window.AudioContext;if(!A)return;window.__osc=0;window.__flt=[];window.__src=[];const o=A.prototype.createOscillator,f=A.prototype.createBiquadFilter,bs=A.prototype.createBufferSource,st=AudioBufferSourceNode.prototype.start;
 A.prototype.createOscillator=function(){window.__osc++;return o.call(this)};A.prototype.createBiquadFilter=function(){const x=f.call(this);window.__flt.push(x);return x};
 A.prototype.createBufferSource=function(){const s=bs.call(this),r=s.playbackRate,sv=r.setValueAtTime.bind(r);s.__rate=1;r.setValueAtTime=(v,t)=>{s.__rate=v;return sv(v,t)};return s};
 AudioBufferSourceNode.prototype.start=function(){window.__src.push({at:performance.now()/1000,rate:this.__rate||1,loop:this.loop,ls:this.loopStart,le:this.loopEnd,dur:this.buffer?this.buffer.duration:0});return st.apply(this,arguments)};
 window.__bells=()=>window.__src.filter(s=>!s.loop&&s.dur>5)};
const bells=pg=>pg.evaluate(()=>window.__bells().length);
// sans geste, l'etincelle de la lanterne fait sonner une tour des 4,1 s de page (VFX_T.spark) : voulu ; sur une machine lente, le controle du retour passe apres elle
const ETIN=(m=>+m[1]+ +m[2])(SRC.match(/spark:\{dur:([\d.]+),first:([\d.]+)/)),bellsRetour=pg=>pg.evaluate(e=>window.__bells().filter(s=>s.at<e).length,ETIN);
// graines posees une seule fois par contexte : le repere est dans localStorage (le meme stockage que les cles testees, valide par settle), pas dans sessionStorage
const SEED=keys=>{if(/\.html$/.test(location.pathname)&&!localStorage.getItem('__i')){localStorage.setItem('__i','1');for(const k in keys)localStorage.setItem(k,keys[k])}};
const BLOCK=()=>{for(const k of ['localStorage','sessionStorage'])Object.defineProperty(window,k,{get(){throw new DOMException('blocked','SecurityError')}})};
// attend que l'ecriture localStorage de la page soit vue par une AUTRE page du meme contexte (donc validee cote navigateur) avant un
// rechargement ou une navigation : etat attendu, jamais une duree fixe. fn(arg) s'evalue dans la page temoin (un fichier texte local).
async function settle(ctx,fn,arg,tag){const w=await ctx.newPage();try{await w.goto(BASE+'/tests/hub.js');await w.waitForFunction(fn,arg,{timeout:8000})}
 catch(e){errs.push((tag||'')+': ecriture localStorage non validee : '+e.message.split('\n')[0])}finally{await w.close()}}
async function open(b,o){o=o||{};const ctx=await b.newContext({viewport:o.vp||{width:1280,height:720},locale:o.lang==='en'?'en-US':'fr-FR',reducedMotion:o.reduced?'reduce':'no-preference',hasTouch:!!o.touch,isMobile:!!o.touch});
 await ctx.addInitScript(PROBE);await ctx.addInitScript(()=>{window.LB_SANS_CARTE=true});   // la carte d'arrivée a son test (carte.js)
 if(o.block)await ctx.addInitScript(BLOCK);else await ctx.addInitScript(SEED,{...(o.neuf?{}:{'lb-hub-lit':'[]'}),...(o.keys||{})});   // tours fêtées écrites : un joueur déjà venu (sinon : écran de langue, section 1b)
 if(o.lit)await ctx.addInitScript(v=>{if(/\.html$/.test(location.pathname)&&!localStorage.getItem('__l')){localStorage.setItem('__l','1');localStorage.setItem('lb-hub-lit',v)}},o.lit);
 const pg=await ctx.newPage(),tag=o.tag||'';
 pg.on('pageerror',e=>errs.push(tag+': pageerror: '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(tag+': console: '+m.text())});
 await pg.goto((o.url||HUB)+(o.q||''));await pg.addStyleTag({content:'.hcard.vfx-in,.hcard.vfx-out{animation:none!important;transition:none!important}'});   // glissement de la carte (0,22 s) : les mesures de zone sont prises sans lui
 await pg.waitForTimeout(150);return{ctx,pg}}
const towers=pg=>pg.evaluate(()=>[...document.querySelectorAll('.tw')].map(b=>({n:+b.dataset.n,st:['closed','play','done','soon'].find(k=>b.classList.contains(k)),dis:b.disabled,label:b.getAttribute('aria-label'),hid:b.getAttribute('aria-hidden')})));
const secret=pg=>pg.evaluate(()=>{const t=[document.title,document.body.innerText];document.querySelectorAll('[aria-label],[title],[alt]').forEach(e=>t.push(e.getAttribute('aria-label')||'',e.getAttribute('title')||'',e.getAttribute('alt')||''));return t.join(' | ')});
const cardInfo=pg=>pg.evaluate(()=>{const c=document.getElementById('hcard'),g=document.getElementById('hcGo');return{open:!c.hidden,name:document.getElementById('hcName').textContent,
 soon:document.getElementById('hcSoon').hidden?'':document.getElementById('hcSoon').textContent,go:g.hidden?'':g.textContent,focus:document.activeElement&&document.activeElement.id}});
// carte d'entree : dans l'ecran, rectangle sans toucher la zone d'aucune tour (bouton pose sur son dessin) ni du centre, ancree (a cote
// de la tour choisie : dessous, dessus ou sur un cote, la tour en face de la carte, pointe sur la carte)
const cardGeo=pg=>pg.evaluate(()=>{const c=document.getElementById('hcard'),q=c.getBoundingClientRect(),W=innerWidth,H=innerHeight,sel=[...document.querySelectorAll('.tw.sel')].map(e=>+e.dataset.n),
 ds=[...document.querySelectorAll('.tw:not([hidden]),#core')].map(e=>{const r=e.getBoundingClientRect();return{id:e.id||e.dataset.n,l:r.left,t:r.top,r:r.right,b:r.bottom}}),
 hit=ds.filter(d=>q.left<d.r-.5&&q.right>d.l+.5&&q.top<d.b-.5&&q.bottom>d.t+.5).map(d=>d.id),
 t=ds.find(d=>String(d.id)===String(sel[0])),up=c.classList.contains('up'),L=c.classList.contains('left'),R=c.classList.contains('right'),tip=c.querySelector('.tip').getBoundingClientRect();
 const side=up?'^':L?'>':R?'<':'v',tx=t&&(t.l+t.r)/2,ty=t&&(t.t+t.b)/2;
 return{open:!c.hidden,discs:ds.length,hit,inside:q.left>=0&&q.top>=0&&q.right<=W&&q.bottom<=H,sel,up,side,
  anchored:!!t&&(L||R?(L?q.left>=t.r-.5:q.right<=t.l+.5)&&ty>=q.top&&ty<=q.bottom&&tip.top>=q.top-1&&tip.bottom<=q.bottom+1
   :(up?q.bottom<=t.t+.5:q.top>=t.b-.5)&&tx>=q.left&&tx<=q.right&&tip.left>=q.left-1&&tip.right<=q.right+1)}});
const cardOk=(tag,G,n)=>check(G.open&&G.discs===7&&!G.hit.length&&G.inside&&G.anchored&&G.sel.join()===String(n),tag+' : carte '+JSON.stringify(G));
const focusN=pg=>pg.evaluate(()=>{const a=document.activeElement;return a&&a.classList.contains('tw')?+a.dataset.n:a&&a.id});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));BASE='http://127.0.0.1:'+server.address().port;HUB=BASE+'/site/index.html';const b=await launch();
 // 1. profils
 const P=[['vierge',{},['play','closed','closed','closed','closed','closed','closed']],
  ['I termine',{'lb-ch1-end':'1'},['done','play','closed','closed','closed','closed','closed']],
  ['I et II termines',{'lb-ch1-end':'1','lb-ch2-end':'1'},['done','done','play','closed','closed','closed','closed']],
  ['II sans I',{'lb-ch2-end':'1'},['play','closed','closed','closed','closed','closed','closed']],
  ['ancienne cle eb-end',{'eb-end':'1'},['done','play','closed','closed','closed','closed','closed']],
  ['cle partielle (I a 0, II a 1)',{'lb-ch1-end':'0','lb-ch2-end':'1'},['play','closed','closed','closed','closed','closed','closed']],
  ['cles corrompues',{'lb-ch1-end':'true','lb-ch2-end':'{"x":','lb-lang':'zz'},['play','closed','closed','closed','closed','closed','closed']],
  ['cles vides',{'lb-ch1-end':'','lb-ch2-end':' 1'},['play','closed','closed','closed','closed','closed','closed']],
  ['stockage bloque',null,['play','closed','closed','closed','closed','closed','closed']]];
 for(const [nm,keys,want] of P){const {ctx,pg}=await open(b,{keys:keys||{},block:keys===null,tag:nm,lit:nm==='cles corrompues'?'pas du json':null});
  await pg.click('#gateBtn');await pg.waitForTimeout(1100);   // apres l'allumage des tours pas encore fetees
  const T=await towers(pg);
  check(JSON.stringify(T.map(t=>t.st))===JSON.stringify(want),nm+' : etats '+JSON.stringify(T.map(t=>t.st))+' attendu '+JSON.stringify(want));
  T.forEach((t,i)=>{const closed=want[i]==='closed';check(t.dis===closed&&(closed?t.hid==='true'&&!t.label:!!t.label&&!t.hid),nm+' : tour '+t.n+' desactivee / libelle '+JSON.stringify(t))});
  check(!SECRET.test(await secret(pg)),nm+' : mot interdit');
  console.log(nm.padEnd(30),T.map(t=>t.st).join(' '));await ctx.close()}
 // 1b. tout premier lancement : la langue d'abord, une seule fois ; celle de l'appareil est déjà choisie (bouton plein, focus) ; doigt, clavier, manette ; EN/FR ensuite dans les réglages
 // la manette est lue une fois par image : un appui dure exactement une lecture, quelle que soit la vitesse de la machine (tenu 80 ms, il se perdait entre deux images ; tenu plus, il se répétait)
 const appui=(pg,i)=>pg.evaluate(i=>new Promise(ok=>{window.__file={i,n:0,ok}}),i),PAD=()=>{const pad={buttons:Array.from({length:17},()=>({pressed:false})),axes:[0,0]};navigator.getGamepads=()=>{const f=window.__file;if(f){pad.buttons[f.i].pressed=!f.n;if(f.n++>1){window.__file=null;f.ok()}}return[pad]}};
 {const vu=pg=>pg.evaluate(()=>{const v=e=>e.getClientRects().length>0,B=[...document.querySelectorAll('#gateLang button')];return[v(document.getElementById('gateBtn')),B.map(x=>v(x)?x.textContent+(x.classList.contains('ghost')?'':'*'):'').join(),document.activeElement.dataset.l||'',localStorage.getItem('lb-lang')||'',document.getElementById('gate').hidden,document.documentElement.lang].join(' ')});
  const joue={doigt:async(pg,l)=>pg.tap('#gateLang [data-l='+l+']'),clavier:async(pg,l,d)=>{if(l!==d)await pg.keyboard.press('ArrowLeft');await pg.keyboard.press('Enter')},
   manette:async(pg,l,d)=>{if(l!==d)await appui(pg,l==='en'?14:15);await appui(pg,0)}};
  const veil={doigt:(pg,f)=>pg.tap('#gateVeil button:nth-of-type('+(f?2:1)+')'),clavier:async(pg,f)=>{if(f)await pg.keyboard.press('ArrowRight');await pg.keyboard.press('Enter')},manette:async(pg,f)=>{if(f)await appui(pg,15);await appui(pg,0)}};
  for(const [how,d,l] of [['doigt','fr','en'],['doigt','en','fr'],['manette','en','fr'],['clavier','en','fr'],['clavier','fr','fr'],['manette','fr','en'],['manette','en','en']]){const tag='premier lancement '+how+' '+d+' > '+l,{ctx,pg}=await open(b,{neuf:1,lang:d,tag,touch:how==='doigt',vp:how==='doigt'?{width:390,height:844}:null});
   if(how==='manette'){await ctx.addInitScript(PAD);await pg.reload();await pg.waitForTimeout(300);await pg.evaluate(()=>window.dispatchEvent(new Event('gamepadconnected')))}
   const a=await vu(pg);check(a==='false '+(d==='fr'?'English,Français*':'English*,Français')+' '+d+'  false '+d,tag+' : ecran de langue '+a);
   await joue[how](pg,l,d);await pg.waitForTimeout(450);
   /* puis le Veilleur ou la Veilleuse : deux silhouettes nommées, l'homme visé d'abord ; le choix ouvre le Hub */
   const elle=l==='fr',q=await pg.evaluate(()=>{const g=document.getElementById('gateVeil'),B=[...g.querySelectorAll('button')];return[g.hidden,document.getElementById('gateLang').hidden,document.getElementById('gate').hidden,B.indexOf(document.activeElement),B.map(x=>x.getAttribute('aria-label')).join('/')].join()});check(q==='false,true,false,0,'+(l==='fr'?'Le Veilleur/La Veilleuse':'The Watcher, a man/The Watcher, a woman'),tag+' : choix du Veilleur '+q);
   await veil[how](pg,elle);await pg.waitForTimeout(300);check(await pg.evaluate(()=>localStorage.getItem('lb-veilleur'))===(elle?'f':'h'),tag+' : Veilleur non garde');
   /* le petit bouton du Hub échange les deux, et le choix reste gardé */
   const avant=await pg.getAttribute('#veilBtn','aria-label');await pg.click('#veilBtn');await pg.waitForTimeout(700);const ap=await pg.evaluate(()=>[localStorage.getItem('lb-veilleur'),document.getElementById('veilBtn').getAttribute('aria-label')]);check(ap[0]===(elle?'h':'f')&&ap[1]!==avant,tag+' : bouton du Hub '+ap);await pg.evaluate(()=>document.querySelector('.tw[data-n="1"]').focus());const z=await pg.evaluate(()=>[localStorage.getItem('lb-lang'),document.getElementById('gate').hidden,document.documentElement.lang,document.getElementById('tutoLbl').textContent,document.activeElement.dataset.n].join());check(z===[l,true,l,l==='fr'?'Tutoriel':'Tutorial',1].join(),tag+' : apres le choix '+z);
   await settle(ctx,l=>localStorage.getItem('lb-lang')===l,l,tag);await pg.reload();await pg.waitForTimeout(200);const c=await vu(pg);check(/^true , /.test(c),tag+' : redemandee '+c);console.log(tag.padEnd(36),'ok');await ctx.close()}
  for(const [nm,k] of [['une langue',{'lb-lang':'en'}],['une partie',{'lb-ch1-end':'1'}],['ancienne partie',{'eb-end':'1'}],['un reglage',{'lb-mus':'0'}]]){const {ctx,pg}=await open(b,{neuf:1,keys:k,tag:nm});const c=await vu(pg);check(/^true , /.test(c),nm+' : ecran de langue montre '+c);await ctx.close()}}
 // 2. interaction, FR et EN, I et II termines
 for(const lang of ['fr','en']){const tag='interaction '+lang,{ctx,pg}=await open(b,{keys:{'lb-ch1-end':'1','lb-ch2-end':'1'},lang,tag});
  const F=lang==='fr';
  check(await pg.evaluate(()=>!document.getElementById('gate').hidden&&[...document.querySelectorAll('#gate button')].filter(x=>x.getClientRects().length).length===1),tag+' : ecran de demarrage a un seul bouton');
  check((await pg.textContent('#gateBtn'))===(F?'Commencer':'Start'),tag+' : bouton de demarrage');
  await pg.click('#gateBtn');await pg.waitForTimeout(150);
  check(await focusN(pg)===1,tag+' : focus apres Commencer sur la tour I ('+await focusN(pg)+')');
  await pg.waitForTimeout(2200);
  const bl=await bells(pg);check(bl>=2,tag+' : les tours terminees pas encore fetees s\'allument a l\'arrivee avec leur cloche ('+bl+' cloches)');
  check(await pg.evaluate(()=>localStorage.getItem('lb-hub-lit'))==='[1,2]',tag+' : tours fetees memorisees');
  check(await pg.evaluate(()=>!document.querySelector('#fsBtn,.fsb,.fsm')&&!/fullscreen|plein .cran/i.test(document.body.innerText+[...document.querySelectorAll('[aria-label],[title]')].map(e=>e.getAttribute('aria-label')+e.title).join(' '))),tag+' : plein ecran absent du hub');
  check(await pg.evaluate(()=>document.querySelectorAll('.tw[aria-label]').length===3),tag+' : trois tours ouvertes avec libelle');
  const lab=await pg.getAttribute('.tw[data-n="2"]','aria-label');check(lab===(F?'Chapitre II · Silent Bells':'Chapter II · Silent Bells'),tag+' : libelle « '+lab+' »');
  await pg.click('.tw[data-n="1"]');await pg.waitForTimeout(100);let C=await cardInfo(pg);
  check(C.open&&C.name==='Ember Bridge'&&C.go===(F?'Entrer':'Enter')&&!C.soon&&C.focus==='hcGo',tag+' : carte I '+JSON.stringify(C));
  const col=await pg.evaluate(()=>getComputedStyle(document.getElementById('hcName')).color);check(col==='rgb(255, 122, 43)',tag+' : nom dans la couleur du chapitre '+col);
  await pg.keyboard.press('Escape');await pg.waitForTimeout(50);C=await cardInfo(pg);check(!C.open&&await focusN(pg)===1,tag+' : Echap ferme la carte, focus sur la tour');
  await pg.click('.tw[data-n="3"]');await pg.waitForTimeout(100);C=await cardInfo(pg);
  check(C.open&&C.name==='Hollow Roots'&&!C.soon&&C.go===(F?'Entrer':'Enter'),tag+' : carte III '+JSON.stringify(C));
  await pg.mouse.click(5,300);await pg.waitForTimeout(50);check(!(await cardInfo(pg)).open,tag+' : toucher a cote ferme la carte');
  await pg.click('.tw[data-n="5"]',{force:true});await pg.waitForTimeout(50);check(!(await cardInfo(pg)).open,tag+' : tour fermee : rien');
  const cc=await pg.evaluate(()=>{const r=document.getElementById('core').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]});
  await pg.mouse.click(cc[0],cc[1]);await pg.waitForTimeout(50);check(!(await cardInfo(pg)).open,tag+' : centre non cliquable');
  check(await pg.evaluate(()=>{const e=document.getElementById('core');return e.tagName!=='BUTTON'&&getComputedStyle(e).pointerEvents==='none'&&e.getAttribute('aria-hidden')==='true'}),tag+' : centre ni bouton ni cible');
  // clavier : fleches dans le sens horaire, en boucle sur les tours ouvertes
  await pg.focus('.tw[data-n="1"]');const seq=[];for(const k of ['ArrowRight','ArrowRight','ArrowRight','ArrowLeft','ArrowUp','ArrowDown']){await pg.keyboard.press(k);seq.push(await focusN(pg))}
  check(JSON.stringify(seq)==='[2,3,1,3,2,3]',tag+' : fleches '+JSON.stringify(seq));
  check(!SECRET.test(await secret(pg)),tag+' : mot interdit');
  // Entree sur une tour : la carte ; double Entree sur « Entrer » : une seule navigation, chapitre sans ecran de demarrage
  await pg.focus('.tw[data-n="2"]');await pg.keyboard.press('Enter');await pg.waitForTimeout(80);C=await cardInfo(pg);check(C.open&&C.name==='Silent Bells'&&C.focus==='hcGo',tag+' : Entree ouvre la carte II');
  let nav=0;pg.on('framenavigated',f=>{if(f===pg.mainFrame())nav++});
  await pg.keyboard.press('Enter');await pg.keyboard.press('Enter').catch(()=>{});await pg.waitForURL(/\/ch2\//);await pg.waitForLoadState('load');await pg.waitForTimeout(500);
  check(nav===1,tag+' : double Entree : '+nav+' navigations');
  check(/\/site\/ch2\/index\.html\?from=hub$/.test(pg.url()),tag+' : chapitre II ouvert '+pg.url());
  check(await pg.evaluate(()=>!document.getElementById('gate')&&!!document.getElementById('mHub')),tag+' : chapitre sans ecran de demarrage, avec Chapitres');
  check((await pg.textContent('#mHub .nm'))===(F?'Chapitres':'Chapters'),tag+' : texte du lien Chapitres');
  check(await pg.evaluate(()=>!document.querySelector('.fsb,.fsm')&&!/fullscreen|plein .cran/i.test(document.body.innerText.split((document.getElementById('fsBtn')||{}).innerText||'\u0000').join('')+[...document.querySelectorAll('[aria-label],[title]')].map(e=>e.getAttribute('aria-label')+e.title).join(' '))),tag+' : pas d\'autre plein ecran dans le chapitre que #fsBtn (ecran large)');
  nav=0;await pg.dblclick('#mHub');await pg.waitForURL(/\?back=2$/,{timeout:15000}).catch(()=>{});await pg.waitForLoadState('load');await pg.waitForTimeout(400);
  check(nav===1,tag+' : double toucher Chapitres : '+nav+' navigations');
  check(/\/site\/index\.html\?back=2$/.test(pg.url())&&await pg.evaluate(()=>document.getElementById('gate').hidden),tag+' : Chapitres ramene au hub sans ecran '+pg.url());
  await pg.waitForTimeout(1200);{const n=await bellsRetour(pg);check(n===0,tag+' : tours deja fetees : pas de cloche au retour ('+n+')')};
  check(await focusN(pg)===2,tag+' : focus de retour sur la tour II');
  // double toucher sur « Entrer » : une seule navigation
  await pg.click('.tw[data-n="1"]');await pg.waitForTimeout(80);nav=0;await pg.dblclick('#hcGo');await pg.waitForURL(/\/ch1\//);await pg.waitForLoadState('load');await pg.waitForTimeout(400);
  check(nav===1&&/\/site\/ch1\/index\.html\?from=hub$/.test(pg.url()),tag+' : double toucher Entrer : '+nav+' navigations '+pg.url());
  await ctx.close()}
 // 2b. retour d'un chapitre qu'on vient de terminer : sa tour s'allume avec sa cloche, la suivante s'ouvre
 {const tag='retour termine',{ctx,pg}=await open(b,{keys:{'lb-ch1-end':'1'},lit:'[]',q:'?back=1',tag});
  const t0=(await towers(pg)).map(t=>t.st);check(t0[0]==='play'&&t0[1]==='closed',tag+' : avant '+t0);
  await pg.waitForTimeout(1400);const t1=(await towers(pg)).map(t=>t.st),bl=await bells(pg);
  check(t1[0]==='done'&&t1[1]==='play',tag+' : apres '+t1);check(bl>=1,tag+' : cloche de la tour allumee ('+bl+')');
  check(await pg.evaluate(()=>document.getElementById('gate').hidden),tag+' : pas d\'ecran de demarrage');
  check(await pg.evaluate(()=>localStorage.getItem('lb-hub-lit'))==='[1]',tag+' : tour fetee memorisee');
  check(await pg.evaluate(()=>document.querySelector('.tw[data-n="1"]').classList.contains('ring')),tag+' : tour I sonne');
  // rechargement : pas de rejeu (tour allumee d'emblee, aucune cloche)
  await settle(ctx,()=>localStorage.getItem('lb-hub-lit')==='[1]',null,tag);await pg.reload();await pg.waitForTimeout(1400);const t2=(await towers(pg)).map(t=>t.st),o2=await bells(pg);
  check(t2[0]==='done'&&o2===0&&await pg.evaluate(()=>!document.querySelector('.tw.ring')),tag+' : rechargement : pas de rejeu '+t2+' ('+o2+' cloches)');await ctx.close()}
 // 2c. tour deja fetee, arrivee par l'ecran de demarrage : allumee sans animation ni cloche
 {const tag='deja fetee',{ctx,pg}=await open(b,{keys:{'lb-ch1-end':'1'},lit:'[1]',tag});
  check((await towers(pg))[0].st==='done',tag+' : allumee avant Commencer');await pg.click('#gateBtn');await pg.waitForTimeout(1400);
  const o=await bells(pg);check(o===0&&await pg.evaluate(()=>!document.querySelector('.tw.ring')),tag+' : ni cloche ni eclat ('+o+')');await ctx.close()}
 // 3. mouvement reduit (preference du systeme seule) : les trois etats, en mode normal et en mouvement reduit (tour II : fermee, a jouer, terminee)
 const PROF={closed:{},play:{'lb-ch1-end':'1'},done:{'lb-ch1-end':'1','lb-ch2-end':'1'}},LITP={closed:'[]',play:'[1]',done:'[1,2]'};
 for(const [nm,red] of [['mode normal',false],['mouvement reduit (systeme)',true]]){
  const shots={};let rmc=null,still=null;
  for(const k of ['closed','play','done']){const tag='mouvement '+nm+' '+k;
   // une ancienne cle lb-pref-motion n'a plus aucun effet
   const {ctx,pg}=await open(b,{keys:Object.assign({'lb-pref-motion':red?'normal':'reduce'},PROF[k]),reduced:red,lit:LITP[k],tag});await pg.click('#gateBtn');await pg.waitForTimeout(150);await pg.mouse.move(1,1);
   shots[k]=(await pg.locator('.tw[data-n="2"]').screenshot()).toString('base64');
   if(k==='play'){rmc=await pg.evaluate(()=>document.documentElement.classList.contains('lb-rm'));await pg.evaluate(()=>document.activeElement&&document.activeElement.blur());
    const a=(await pg.screenshot()).toString('base64');await pg.waitForTimeout(700);still=a===(await pg.screenshot()).toString('base64')}
   await ctx.close()}
  const tag='mouvement '+nm;
  check(rmc===red,tag+' : classe de mouvement reduit '+rmc+' (le hub suit seul le systeme)');
  check(shots.closed!==shots.play&&shots.play!==shots.done&&shots.closed!==shots.done,tag+' : trois rendus differents');
  check(still===red,tag+(red?' : quelque chose bouge encore':' : rien ne bouge (pulsation, particules, respiration attendues)'));
  check(!/class="motes?"|\.mote\{/.test(SRC),tag+' : anciennes particules DOM');
  console.log(tag.padEnd(36),JSON.stringify({rm:rmc,fixe:still}))}
 // 3a. cadres « A · Estampe » (LB.FRAME_CSS, sans copie) et polices Alegreya, sans capitales forcees ; carte : --lis du chapitre
 {const tag='cadres',{ctx,pg}=await open(b,{tag,keys:{'lb-ch1-end':'1'},lit:'[1]'});await pg.click('#gateBtn');await pg.waitForTimeout(100);await pg.click('.tw[data-n="2"]');await pg.waitForTimeout(100);
  const F=await pg.evaluate(()=>{const cs=(s,p)=>{const e=document.querySelector(s);return e?getComputedStyle(e,p):null},clip=s=>{const c=cs(s,'::before');return!!c&&c.clipPath!=='none'};
   return{frame:!!document.getElementById('lbFrame'),clips:['.hsrow[data-id=langue] button','#tutoBtn','#hcard','#hcGo','#gateBtn'].map(clip),lis:getComputedStyle(document.getElementById('hcard')).getPropertyValue('--lis').trim(),
    root:['--lis','--matter','--ink','--night','--acc'].map(k=>getComputedStyle(document.documentElement).getPropertyValue(k).trim()),
    font:[getComputedStyle(document.getElementById('brand')).fontFamily,getComputedStyle(document.body).fontFamily],
    upper:[...document.querySelectorAll('body *')].filter(e=>getComputedStyle(e).textTransform==='uppercase').map(e=>e.id||e.className)}});
  check(F.frame&&F.clips.every(Boolean),tag+' : cadres absents '+JSON.stringify(F.clips));
  check(F.lis==='#a6e3cc',tag+' : carte II sans le --lis du chapitre '+F.lis);
  check(JSON.stringify(F.root)==='["#c9d4f0","#2a3150","#0e1120","#090c16","#ffe066"]',tag+' : couleurs neutres '+F.root);
  check(/Alegreya SC/.test(F.font[0])&&/Alegreya Sans/.test(F.font[1]),tag+' : polices '+F.font);
  check(!F.upper.length,tag+' : capitales forcees '+F.upper);
  await pg.click('#setBtn');await pg.waitForTimeout(80);
  check(await pg.evaluate(()=>['.hsbox','#hs-reset'].every(s=>getComputedStyle(document.querySelector(s),'::before').clipPath!=='none')),tag+' : cadres du panneau de reglages');
  check(!/Big Shoulders|DM Sans/.test(SRC),tag+' : anciennes polices du hub');
  console.log(tag.padEnd(36),'ok');await ctx.close()}
 // 3b. reglages
 for(const lang of ['fr','en']){const tag='reglages '+lang,F=lang==='fr',{ctx,pg}=await open(b,{lang,tag,keys:{'lb-ch1-end':'1'},lit:'[1]'});await pg.click('#gateBtn');await pg.waitForTimeout(100);
  await pg.click('#setBtn');await pg.waitForTimeout(80);
  const P=await pg.evaluate(()=>({open:!document.getElementById('hset').hidden,title:document.getElementById('hsTitle').textContent,rows:[...document.querySelectorAll('.hsrow')].filter(r=>r.getClientRects().length).map(r=>r.innerText.replace(/\s+/g,' ').trim()),
   label:document.getElementById('setBtn').getAttribute('aria-label')}));
  const W=F?['Langue EN FR','Accessibilité Ouvrir','Volume général 100 %','Musique 100 %','Bruitages 100 %','Son hors de la fenêtre Oui Non','Affichage Fenêtré ▾','Touches Action Espace Pause P Réessayer R','Réinitialiser le jeu','Crédits Ouvrir']:['Language EN FR','Accessibility Open','Master volume 100 %','Music 100 %','Sound effects 100 %','Play sound in background On Off','Display Windowed ▾','Keys Action Space Pause P Retry R','Reset the game','Credits Open'];   // aucune capitale forcée
  check(P.open&&P.title===(F?'Réglages':'Settings')&&P.label===(F?'Réglages':'Settings')&&JSON.stringify(P.rows)===JSON.stringify(W),tag+' : panneau '+JSON.stringify(P));
  check(!SECRET.test(await secret(pg)),tag+' : mot interdit');
  await pg.evaluate(()=>{for(const id of ['mus','snd']){const i=document.querySelector('.hsrow[data-id='+id+'] input');i.value=0;i.dispatchEvent(new Event('input',{bubbles:true}))}});await pg.waitForTimeout(50);
  const K=await pg.evaluate(()=>({mus:localStorage.getItem('lb-mus'),snd:localStorage.getItem('lb-snd'),mo:localStorage.getItem('lb-pref-motion'),pr:[...document.querySelectorAll('.hsrow [aria-pressed=true]')].filter(b=>b.getClientRects().length).map(b=>b.dataset.v).join(' ')}));
  check(K.mus==='0'&&K.snd==='0'&&K.mo===null&&K.pr===lang+' false',tag+' : reglages ecrits et appliques, aucune cle de mouvement '+JSON.stringify(K));
  await pg.keyboard.press('Escape');await pg.waitForTimeout(50);check(await pg.evaluate(()=>document.getElementById('hset').hidden&&document.activeElement.id==='setBtn'),tag+' : Echap ferme les reglages');
  // dans les chapitres : son et musique relus
  await settle(ctx,()=>localStorage.getItem('lb-mus')==='0'&&localStorage.getItem('lb-snd')==='0',null,tag);
  for(const ch of [1,2]){await pg.goto(HUB.replace('index.html','ch'+ch+'/index.html?from=hub'));await pg.waitForTimeout(400);
   const C=await pg.evaluate(()=>({snd:((id)=>{const g=document.getElementById('mGear');g.click();const v=+document.querySelector('#lbSet [data-id='+id+'] input').value;g.click();return v>0})('snd'),mus:((id)=>{const g=document.getElementById('mGear');g.click();const v=+document.querySelector('#lbSet [data-id='+id+'] input').value;g.click();return v>0})('mus')}));
   check(!C.snd&&!C.mus,tag+' : chapitre '+ch+' : reglages appliques '+JSON.stringify(C))}
  await ctx.close()}
 // reinitialisation maintenue
 {const tag='reinitialisation',KEEP={'lb-lang':'fr','lb-snd':'0','lb-mus':'0','lb-help':'1'},
  FE='{"got":{"k-guard":1},"n":{"tally":3}}',
  GONE={'lb-ch1-end':'1','lb-ch2-end':'1','lb-ch1-intro':'1','lb-ch2-unl':'3','lb-ch1-best-tn':'99.5','lb-ch2-best-th':'120','lb-hub-lit':'[1,2]','lb-cour-lecon':'1','lb-tuto':'x','eb-end':'1','eb-intro':'1','eb-best-tn':'88','db-unl':'2','db-best-tn':'77'};
  const {ctx,pg}=await open(b,{tag,keys:Object.assign({'lb-feats':FE,'lb-feats-tours':'6'},KEEP,GONE)});await pg.click('#gateBtn');await pg.waitForTimeout(100);
  const ks=()=>pg.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}return o});
  const n0=Object.keys(await ks()).length;
  await pg.click('#setBtn');await pg.waitForTimeout(50);await pg.locator('#hs-reset').scrollIntoViewIfNeeded();
  check((await pg.textContent('#hs-reset b'))==='Réinitialiser le jeu',tag+' : libelle FR du bouton');
  await pg.click('#hs-reset');await pg.waitForTimeout(150);
  const D=await pg.evaluate(()=>({open:!document.getElementById('hreset').hidden,set:document.getElementById('hset').hidden,foc:document.activeElement.id,steam:document.getElementById('hrSteam').hidden,
    t:[...document.querySelectorAll('#hreset h2,#hreset button')].map(e=>e.innerText.replace(/\s+/g,' ').trim())}));
  check(D.open&&D.set&&D.foc==='hrNo'&&D.steam,tag+' : le choix s\'ouvre, Annuler a le focus, pas de phrase Steam '+JSON.stringify(D));
  check(JSON.stringify(D.t)===JSON.stringify(['Réinitialiser le jeu ?','Garder mes hauts faits Maintenir pour effacer le reste','Tout effacer Maintenir pour effacer','Annuler']),tag+' : textes FR '+JSON.stringify(D.t));
  check(Object.keys(await ks()).length===n0,tag+' : ouvrir le choix n\'efface rien');
  await pg.keyboard.press('Enter');await pg.waitForTimeout(150);check(await pg.evaluate(()=>document.getElementById('hreset').hidden)&&Object.keys(await ks()).length===n0,tag+' : Entree sur Annuler : ferme, rien d\'efface');
  await pg.click('#setBtn');await pg.waitForTimeout(50);await pg.click('#hs-reset');await pg.waitForTimeout(100);await pg.keyboard.press('Escape');await pg.waitForTimeout(100);
  check(await pg.evaluate(()=>document.getElementById('hreset').hidden)&&Object.keys(await ks()).length===n0,tag+' : Echap ferme, rien d\'efface');
  await pg.click('#setBtn');await pg.waitForTimeout(50);await pg.click('#hs-reset');await pg.waitForTimeout(100);
  const hold=async(id,ms)=>{const bb=await pg.locator('#'+id).boundingBox(),x=bb.x+bb.width/2,y=bb.y+bb.height/2;await pg.mouse.move(x,y);await pg.mouse.down();await pg.waitForTimeout(ms);return pg.mouse.up()};
  await pg.click('#hrAll');await pg.waitForTimeout(100);check(Object.keys(await ks()).length===n0,tag+' : un clic sur Tout effacer n\'efface rien');
  await hold('hrAll',1000);await pg.waitForTimeout(300);check(Object.keys(await ks()).length===n0,tag+' : relache avant 2 s : rien d\'efface');
  await pg.focus('#hrAll');await pg.keyboard.down('Enter').catch(()=>{});await pg.keyboard.up('Enter');await pg.waitForTimeout(100);check(Object.keys(await ks()).length===n0,tag+' : Entree breve : rien');
  await pg.click('#hrKeep');await pg.waitForTimeout(100);check(Object.keys(await ks()).length===n0,tag+' : un clic sur Garder mes hauts faits n\'efface rien');
  // « Garder mes hauts faits » : tout part sauf les hauts faits
  await hold('hrKeep',2300);await pg.waitForTimeout(150);
  {const K2=await ks();check(JSON.parse(K2['lb-feats']||'{}').got&&Object.keys(JSON.parse(K2['lb-feats']).got).length===1&&'lb-feats-tours' in K2,tag+' : Garder mes hauts faits : ils restent '+K2['lb-feats']);
   check(!('lb-ch1-end' in K2)&&!('lb-cour-lecon' in K2)&&!('lb-tuto' in K2)&&K2['lb-lang']==='fr',tag+' : le reste est efface, langue gardee '+JSON.stringify(K2));
   check(await pg.evaluate(()=>document.getElementById('hreset').hidden),tag+' : choix referme')}
  // « Tout effacer » : hauts faits compris (les cles sont remises comme au depart)
  await pg.evaluate(([G,F])=>{for(const k in G)localStorage.setItem(k,G[k]);localStorage.setItem('lb-feats',F)},[GONE,FE]);
  await pg.click('#setBtn');await pg.waitForTimeout(50);await pg.click('#hs-reset');await pg.waitForTimeout(100);
  await hold('hrAll',2300);await pg.waitForTimeout(150);
  let K=await ks();const left=Object.keys(GONE).filter(k=>k in K),lost=Object.keys(KEEP).filter(k=>K[k]!==KEEP[k]);
  check([1,2].every(n=>K['lb-ch'+n+'-phases']==='{}'),tag+' : phases refermées '+K['lb-ch2-phases']);
  check(Object.keys(JSON.parse(K['lb-feats']||'{}').got||{}).length===0,tag+' : hauts faits effaces aussi '+K['lb-feats']);
  check(!left.length&&!lost.length,tag+' : cles restantes '+left+' / reglages perdus '+lost);
  let T=(await towers(pg)).map(t=>t.st).join(' ');check(T==='play closed closed closed closed closed closed'&&await pg.evaluate(()=>document.getElementById('hset').hidden),tag+' : hub vierge apres effacement '+T);
  await settle(ctx,k=>k.every(x=>localStorage.getItem(x)===null),Object.keys(GONE).filter(k=>k!=='lb-hub-lit'),tag);
  await pg.goto(HUB);await pg.waitForTimeout(150);await pg.click('#gateBtn');await pg.waitForTimeout(1200);T=(await towers(pg)).map(t=>t.st).join(' ');K=await ks();
  check(T==='play closed closed closed closed closed closed'&&!('lb-ch1-end' in K)&&(await pg.evaluate(()=>document.documentElement.lang))==='fr',tag+' : rechargement : toujours vierge '+T+' '+JSON.stringify(K));
  console.log(tag.padEnd(36),'| restent',Object.keys(K).join(' '));await ctx.close()}
 // 3c. son : fichiers (HUB_T.snd), table lue dans le source construit (le hub est dans une fonction : HUB_T n'est pas global)
 {const near=(x,y)=>Math.abs(x-y)<=.002,N=HT.snd,tag='table son';
  check(N.mus.vol===.42&&N.wind.vol===.3&&N.breath.vol===1&&N.bell>=1&&N.btn>=.6&&/tail:14,bell:\.[5-9]/.test(SRC)&&N.mus.loopStart==null&&N.mus.loopEnd==null&&near(N.wind.loopStart,.05)&&near(N.wind.loopEnd,-.05),tag+' : niveaux et boucles '+JSON.stringify(N));
  check(JSON.stringify(HC.map(c=>c.bell.rate))==='[1,0.841,0.749,0.667,0.595,0.53,0.42]'&&HC.slice(0,6).every((c,i)=>!i||c.bell.lp<HC[i-1].bell.lp&&c.bell.vol<HC[i-1].bell.vol),tag+' : cloches (vitesse, plus sourdes au loin) '+JSON.stringify(HC.map(c=>c.bell)));
  check(!('bed' in HT)&&!/HUB_T\.bed|partials/.test(SRC),tag+' : fond et cloche synthetises retires');
  for(const k of ['cloche','vent','souffle','bouton','musique'])check(new RegExp('"'+k+'":"[A-Za-z0-9+/=]{1000,}"').test(SRC),tag+' : son '+k+' absent de window.LB_SND');
  check((SRC.match(/<script>/g)||[]).length===1,tag+' : une seule balise script du jeu');
  const {ctx,pg}=await open(b,{keys:{'lb-ch1-end':'1'},lit:'[]',tag:'son'});await pg.click('#gateBtn');await pg.waitForTimeout(1600);
  let A=await pg.evaluate(()=>({osc:window.__osc,src:window.__src,flt:window.__flt.map(f=>[f.type,f.frequency.value])}));
  const mus=A.src.find(s=>s.loop&&s.dur>20),wind=A.src.find(s=>s.loop&&s.dur>5&&s.dur<20),bl=A.src.filter(s=>!s.loop&&s.dur>5);
  check(A.osc===0,'son : '+A.osc+' oscillateurs (aucun attendu)');
  check(!!mus&&mus.ls===0&&(mus.le===0||near(mus.le,mus.dur)),'son : musique en boucle '+JSON.stringify(mus));
  check(!!wind&&near(wind.ls,.05)&&near(wind.le,wind.dur-.05),'son : vent en boucle '+JSON.stringify(wind));
  check(bl.length===1&&near(bl[0].rate,1)&&A.flt.some(f=>f[0]==='lowpass'&&f[1]===12000),'son : cloche de la tour I '+JSON.stringify([bl,A.flt]));
  await pg.click('.tw[data-n="2"]');await pg.waitForTimeout(300);A=await pg.evaluate(()=>({src:window.__src,flt:window.__flt.map(f=>[f.type,f.frequency.value])}));
  const b2=A.src.filter(s=>!s.loop&&s.dur>5);check(b2.length===2&&near(b2[1].rate,.841)&&A.flt.some(f=>f[0]==='lowpass'&&f[1]===3200),'son : cloche de la tour II '+JSON.stringify([b2,A.flt]));
  await pg.click('#setBtn');await pg.waitForTimeout(200);const n0=await pg.evaluate(()=>window.__src.length);await pg.click('.hsrow[data-id=langue] [data-v=en]');await pg.waitForTimeout(200);A=await pg.evaluate(()=>window.__src);
  check(A.length===n0+1&&A[n0].dur<.5,'son : bouton '+JSON.stringify(A.slice(n0)));
  console.log('son'.padEnd(36),'musique',mus&&mus.dur.toFixed(2)+'s','| vent',wind&&wind.dur.toFixed(2)+'s','| cloches',bl.concat(b2.slice(1)).map(s=>s.rate).join(' '));await ctx.close()}
 // 4. tailles, rotation
 const SZ=[[375,667,true],[390,844,true],[844,390,true],[1280,720,false],[1920,1080,false]];
 const geo=pg=>pg.evaluate(()=>{const r=e=>{const q=e.getBoundingClientRect();return[q.left,q.top,q.width,q.height]},vis=e=>!e.hidden&&getComputedStyle(e).display!=='none'&&e.getClientRects().length>0;
  const W=innerWidth,H=innerHeight,out=[],small=[],ov=[];
  const ctl=[...document.querySelectorAll('.tw:not(:disabled),#setBtn,#hcGo,#gateBtn')].filter(vis);
  for(const e of ctl){const q=r(e);if(q[2]<48||q[3]<48)small.push((e.id||'tw'+e.dataset.n)+' '+q.map(Math.round))}
  for(const e of [...ctl,...document.querySelectorAll('.tw:not([hidden]),#brand,.hfoot,#ver,#hcard,#core,#setBtn')].filter(vis)){const q=r(e);if(q[0]<-.5||q[1]<-.5||q[0]+q[2]>W+.5||q[1]+q[3]>H+.5)out.push((e.id||e.className)+' '+q.map(Math.round))}
  const hb=document.getElementById('brand').getBoundingClientRect(),fb=document.querySelector('.hfoot').getBoundingClientRect();
  const aff=document.documentElement.classList.contains('affiche');   // grand écran : titre seul en haut à gauche, à côté des tours et non au-dessus
  for(const d of document.querySelectorAll('.tw:not([hidden])')){const q=d.getBoundingClientRect();if(q.top<hb.bottom&&(!aff||q.left<hb.right&&q.right>hb.left)||q.bottom>fb.top)ov.push('tour '+d.dataset.n+' '+[q.top,q.bottom].map(Math.round))}
  // version au coin bas droit, a la hauteur du Tutoriel
  const vr=document.getElementById('ver').getBoundingClientRect(),lg=document.getElementById('tutoBtn').getBoundingClientRect();
  const ver=[W-vr.right,Math.abs((vr.top+vr.bottom)/2-(lg.top+lg.bottom)/2)];
  // meme axe vertical : le titre (texte seul, sans l'espace de lettre apres la derniere lettre) et la figure (son centre, celui du point central)
  const rg=document.createRange();rg.selectNodeContents(document.getElementById('brand'));const tr=rg.getBoundingClientRect(),ls=parseFloat(getComputedStyle(document.getElementById('brand')).letterSpacing)||0,
   fb2=document.getElementById('fig').getBoundingClientRect(),cb=document.getElementById('core').getBoundingClientRect(),
   axis=Math.max(Math.abs((tr.left+tr.right-ls)/2-(fb2.left+fb2.right)/2),Math.abs((tr.left+tr.right-ls)/2-(cb.left+cb.right)/2));
  const s=document.documentElement;const fq=document.getElementById('featBtn').getBoundingClientRect();
  return{small,out,ov,axis,ver,aff,W,H,titre:[tr.left,tr.right,cb.left],feat:[fq.top,fb.top,fq.right,document.getElementById('tutoBtn').getBoundingClientRect().left],scroll:[s.scrollWidth>W,s.scrollHeight>H],fig:Math.round(document.getElementById('fig').getBoundingClientRect().width)}});
 const judge=(tag,G)=>{check(G.aff===(G.W/G.H>=1.3&&G.H>520),tag+' : composition d\'affiche '+G.aff);
  if(G.aff){check(G.titre[0]>0&&G.titre[1]<G.titre[2],tag+' : titre a gauche de la figure '+G.titre.map(Math.round));check(G.feat[0]>=G.feat[1]-1&&G.feat[2]<=G.feat[3],tag+' : hauts faits dans la rangee du bas '+G.feat.map(Math.round))}
  else check(G.axis<=2,tag+' : titre et figure pas sur le meme axe ('+G.axis.toFixed(1)+' px)');check(G.ver[0]<=HUB_PAD+2&&G.ver[1]<=2,tag+' : version '+G.ver.map(v=>v.toFixed(1)));
  check(!G.small.length,tag+' : zones < 48 px '+G.small);check(!G.out.length,tag+' : hors ecran '+G.out);check(!G.ov.length,tag+' : figure sur le titre ou le bas '+G.ov);check(!G.scroll[0]&&!G.scroll[1],tag+' : defilement '+G.scroll)};
 for(const [w,h,touch] of SZ)for(const lang of ['fr','en']){const tag=w+'x'+h+' '+lang,{ctx,pg}=await open(b,{vp:{width:w,height:h},touch,lang,keys:{'lb-ch1-end':'1','lb-ch2-end':'1'},lit:'[1,2]',tag});
  judge(tag+' demarrage',await geo(pg));
  if(touch)await pg.tap('#gateBtn');else await pg.click('#gateBtn');await pg.waitForTimeout(100);const G=await geo(pg);judge(tag,G);
  if(touch)await pg.tap('.tw[data-n="2"]');else await pg.click('.tw[data-n="2"]');await pg.waitForTimeout(80);
  check((await cardInfo(pg)).open,tag+' : toucher ouvre la carte');const GC=await geo(pg);judge(tag+' carte',GC);cardOk(tag+' tour II',await cardGeo(pg),2);
  const c2=await pg.evaluate(()=>{const r=document.getElementById('hcard').getBoundingClientRect();return[r.left,r.top]});
  if(touch)await pg.tap('.tw[data-n="1"]');else await pg.click('.tw[data-n="1"]');await pg.waitForTimeout(80);const G1=await geo(pg);
  const c1=await pg.evaluate(()=>{const r=document.getElementById('hcard').getBoundingClientRect();return[r.left,r.top]});
  check((await cardInfo(pg)).name==='Ember Bridge',tag+' : autre tour : la carte change');cardOk(tag+' tour I',await cardGeo(pg),1);judge(tag+' carte I',G1);
  check(c1[0]!==c2[0]||c1[1]!==c2[1],tag+' : toucher une autre tour deplace la carte '+c2+' -> '+c1);
  // le fond ferme la carte, Echap aussi
  await pg.mouse.click(3,Math.round(h/2));await pg.waitForTimeout(60);check(!(await cardInfo(pg)).open&&await pg.evaluate(()=>!document.querySelector('.tw.sel')),tag+' : toucher le fond ferme la carte');
  if(touch)await pg.tap('.tw[data-n="2"]');else await pg.click('.tw[data-n="2"]');await pg.waitForTimeout(60);await pg.keyboard.press('Escape');await pg.waitForTimeout(60);
  check(!(await cardInfo(pg)).open,tag+' : Echap ferme la carte');
  if(touch)await pg.tap('.tw[data-n="1"]');else await pg.click('.tw[data-n="1"]');await pg.waitForTimeout(80);
  if(w===390&&lang==='fr'){for(const [rw,rh] of [[844,390],[390,844]]){await pg.setViewportSize({width:rw,height:rh});await pg.waitForTimeout(150);judge(tag+' rotation '+rw+'x'+rh,await geo(pg))}
   check((await cardInfo(pg)).open,tag+' : carte gardee a la rotation')}
  console.log(tag.padEnd(30),'figure',G.fig,'px');await ctx.close()}
 // 4b. les six tours : copie temporaire du hub (six chapitres, toutes les tours ouvertes) ; la carte de chacune, a chaque taille
 {const src=fs.readFileSync(path.resolve(__dirname,'../site/index.html'),'utf8'),A=src.indexOf("  {n:4,title:'Frostbound'"),Z=src.indexOf('const HUB_T={'),B=",soon:true,bell:{rate:.749,vol:.7,lp:1600}}",
   six=(src.slice(0,A)+"  {n:4,title:'Test Four'"+B+",\n  {n:5,title:'Test Five'"+B+",\n  {n:6,title:'Test Six'"+B+"\n];\n"+src.slice(Z)).replace("prev=st[n]==='done'","prev=true"),
   f=null;
  check(six!==src&&six.includes('prev=true')&&six.includes("{n:6,title:'Test Six'"),'six tours : copie de test non construite');SIX=six.replace('href="fonts.css"','href="/site/fonts.css"');   // servie hors de site/
  try{for(const [w,h,touch] of SZ)for(const lang of ['fr','en']){const tag='six tours '+w+'x'+h+' '+lang,{ctx,pg}=await open(b,{vp:{width:w,height:h},touch,lang,url:BASE+'/__six.html',tag});
    if(touch)await pg.tap('#gateBtn');else await pg.click('#gateBtn');await pg.waitForTimeout(100);const sides=[];
    for(let n=1;n<=6;n++){if(touch)await pg.tap('.tw[data-n="'+n+'"]');else await pg.click('.tw[data-n="'+n+'"]');await pg.waitForTimeout(40);const G=await cardGeo(pg);cardOk(tag+' tour '+n,G,n);sides.push(G.side)}
    console.log(tag.padEnd(30),'carte (v dessous, ^ dessus, > a droite, < a gauche) :',sides.join(' '));await ctx.close()}}
  finally{SIX=''}}
 // 5. page verrouillee : glisser au doigt (844x390 et 390x844) sur le hub, carte ouverte et panneau de reglages ouvert ; panneau de reglages defile encore
 for(const [w,h] of [[844,390],[390,844]]){const tag='verrou '+w+'x'+h,{ctx,pg}=await open(b,{vp:{width:w,height:h},touch:true,tag});
  await pg.tap('#gateBtn');await pg.waitForTimeout(100);await require('./lockscroll')(ctx,pg,tag+' hub',errs);
  await pg.tap('.tw[data-n="1"]');await pg.waitForTimeout(100);await require('./lockscroll')(ctx,pg,tag+' carte',errs);await pg.keyboard.press('Escape');
  const g=await pg.$('#setBtn');if(g){await g.tap();await pg.waitForTimeout(150);await require('./lockscroll')(ctx,pg,tag+' reglages',errs);
   const o=await pg.evaluate(()=>{const e=document.querySelector('.hsbox');if(!e)return null;const c=getComputedStyle(e);return{oc:c.overscrollBehaviorY,ta:c.touchAction}});
   check(!o||(o.oc==='contain'&&o.ta==='pan-y'),tag+' : panneau de reglages sans overscroll contain / pan-y '+JSON.stringify(o))}
  await ctx.close()}
 // 6. version PC (pont window.LB_PC) : « Quitter le jeu », confirmation par le bouton et par Echap ; absent ailleurs
 {const tag='quitter',{ctx,pg}=await open(b,{tag});check(!(await pg.$('#quitBtn')),tag+' : bouton present hors version PC');
  await ctx.addInitScript(()=>{window.LB_PC={quit:()=>{window.quitte=true},screen:()=>'fenetre',setScreen:()=>{},onScreen:()=>{}}});await pg.reload();await pg.click('#gateBtn');await pg.waitForTimeout(150);
  const vu=()=>pg.evaluate(()=>[!document.getElementById('hquit').hidden,document.activeElement.id,!!window.quitte]).then(String);
  await pg.keyboard.press('Escape');check(await vu()==='true,hqNo,false',tag+' : Echap n ouvre pas la confirmation');
  await pg.keyboard.press('Enter');check(await vu()==='false,quitBtn,false',tag+' : Non ne referme pas');
  await pg.click('#quitBtn');await pg.click('#hqYes');check(await pg.evaluate(()=>window.quitte===true),tag+' : Oui ne quitte pas');await ctx.close()}
 console.log('errs',errs);await b.close();server.close();process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception: '+e.message));process.exit(1)});
