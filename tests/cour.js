// Cour d'entrainement du hub (site/src/js/09-cour*.js), ouverte par « S'entrainer » dans l'ecran Tutoriel.
// 1. gestes : chaque geste, aux trois difficultes, joue par un robot bien, trop tot, trop tard et sans rien faire, en temps simule (pas de 1/60 s, sans attendre) :
//    bien = reussi ; sinon rate, et le coup le touche (Percer, Marteler et Feinte ont leurs exceptions, table ATTENDU). Rien n'est note dans la cour.
// 2. ecran : bouton du tutoriel, gestes fermes (« Chapitre N »), Bloquer, Esquiver et Le geste parfait ouverts des le debut, fleches, touche Action jouee pour de vrai -> « Souvenir de jeunesse »,
//    Echap revient au tutoriel (canvas vide, boucle du hub reprise), « Chapitres » revient au hub, manette (A joue, B revient).
// 3. sons : chaque son nomme par 09-cour-son.js est dans site/sounds/cour.js, charge a l'ouverture seulement.
// 4. tient dans l'ecran a 1280x720, 915x412 et 740x360, FR et EN.
//    Telephone : gestes ranges derriere le bouton du bas a gauche, bouton d'action rond ; toucher la cour range les gestes sans jouer ; PC : ni l'un ni l'autre ; tablette : bouton d'action seul.
// 5. Vharos : il ne juge pas qui n'essaie pas ; reussi = oui, rate = non, trois de suite = main a la barbe ou au front, serie parfaite = barbe .
//    La petite fille du rempart : reussi = elle applaudit, rate = elle rit, sans appui = rien.
// 6. « Entraîne-toi » : trois gestes reussis (n'importe lesquels) menent au final, puis a un nouveau tirage ; un rate en fait tirer d'autres ; chaque geste du combo se conclut ; ferme tant que Bloquer, Esquiver et Le geste parfait ne sont pas appris.
// Usage : node cour.js (python3 build/build_site.py avant). Sortie attendue : errs []
const http=require('http'),fs=require('fs'),path=require('path'),launch=require('./launch');
const SITE=path.resolve(__dirname,'../site'),errs=[],check=(c,m)=>{if(!c)errs.push(m)};
const TYPE={'.html':'text/html; charset=utf-8','.css':'text/css','.webp':'image/webp','.js':'text/javascript'};
/* le hub est dans une fonction : la copie servie ouvre au test la cour et ses sons */
let HUB=fs.readFileSync(path.join(SITE,'index.html'),'utf8');for(const n of['COUR','COUR_SON','VEILLE','COMBO','RIEUSE']){check(HUB.split('const '+n+'=(()=>').length===2,n+' introuvable dans le hub');HUB=HUB.replace('const '+n+'=(()=>','const '+n+'=window.__'+n+'=(()=>')}
check(HUB.split('LB.audio=(()=>').length===2,'LB.audio introuvable');HUB=HUB.replace('LB.audio=(()=>','LB.audio=window.__AUDIO=(()=>');
check(HUB.split('LB.access=(()=>').length===2,'LB.access introuvable');HUB=HUB.replace('LB.access=(()=>','LB.access=window.__ACCESS=(()=>');
const server=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(SITE,u);if(u==='/index.html'){r.writeHead(200,{'content-type':TYPE['.html']});return r.end(HUB)}
 if(!f.startsWith(SITE)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
const FINI=n=>Object.fromEntries(Array.from({length:n},(_,i)=>['lb-ch'+(i+1)+'-end','1']));
/* resultat attendu, le meme aux trois difficultes ; le reste : « rate touche » */
const ATTENDU={'block bien':'ok','dodge bien':'ok','feinte bien':'ok','dessus bien':'ok','autour bien':'ok','release bien':'ok','pierce bien':'ok','hammer bien':'ok','jump bien':'ok+ok','jump tot':'rate+rate touche','jump tard':'rate+rate touche','jump rien':'rate+rate touche',
 'parfait bien':'parfait/parfait/parfait','parfait tot':'parfait/ok/parfait','parfait tard':'parfait/rate/parfait touche','parfait rien':'rate/rate/rate touche',
 'pierce tot':'rate','pierce tard':'rate','pierce rien':'rate','hammer rien':'rate casse touche',   /* Percer manque : le mannequin fait non, pas de coup */
 ...Object.fromEntries(['dessus','autour','release','hammer'].flatMap(g=>[[g+' tot','rate casse touche'],[g+' tard','rate casse touche']]))};
/* dans la page : le robot. Rend « geste maniere » -> [resultat aux trois difficultes] */
const ROBOT=()=>{const C=window.__COUR,R={},tenu=g=>['dessus','autour','release'].includes(g),ACT={block:0,dodge:0};
 const plan=(g,m,dk)=>{const T=C.TG[g],h=T.hit,d=T.dur&&T.dur[dk],tap=t=>[t,t+.09],A=ACT[g==='dodge'||g==='jump'?'dodge':'block'];if(m==='rien')return[];
  if(g==='parfait')return T.hits.map((x,i)=>tap(m==='bien'||i!==1?x-.075:m==='tot'?x-.27:x+.1));
  if(g==='feinte'){const S=C.J.S,v=S.findIndex(s=>s.k==='v'),f=S.findIndex(s=>s.k==='f');return m==='bien'?S.filter(s=>s.k==='v').map(s=>tap(s.h-.13)):m==='tot'?[tap(S[f].h-.16)]:v<0?[]:[tap(S[v].h+.13)]}
  if(g==='pierce')return[tap(m==='bien'?h+.32:m==='tot'?h-.62:h+d+.12)];
  if(g==='hammer'){const n=T.n[dk],e=m==='tard'?.62:.21;return Array.from({length:m==='tot'?2:m==='tard'?Math.min(4,n-1):n},(x,i)=>[h+.22+i*e,h+.3+i*e])}
  if(g==='jump'){const G=T.gros.hit;return[tap(m==='bien'?h-.2:m==='tot'?h-A-.2:h+.13),m==='bien'?[G-1.25,G-.22]:m==='tot'?[G-1.7,G-A-.3]:[G-.6,G+.1]]}
  if(g==='release')return[m==='bien'?[h+.08,h+d+.22]:m==='tot'?[h+.08,h+d*.55]:[h+.52,h+.95]];
  if(tenu(g))return[m==='bien'?[h-.16,h+d+.08]:m==='tot'?[h-.16,h+d*.5]:g==='dessus'?[h+.24,h+.8]:[h+.5,h+.95]];
  return[tap(m==='bien'?h-.13:m==='tot'?h-A-.2:h+.13)]};
 for(const g of['block','dodge','feinte','parfait','dessus','autour','release','jump','pierce','hammer'])for(const m of['bien','tot','tard','rien'])for(const dk of['easy','normal','hard']){
  C.neuf(g,dk);ACT.block=C.duree('block');ACT.dodge=C.duree('dodge');const P=plan(g,m,dk);let n=0,u0=0;
  while(C.J.u<C.J.fin&&n++<3000){u0=C.J.u;C.pas();for(const q of P){if(u0<q[0]&&C.J.u>=q[0])C.appui();if(u0<q[1]&&C.J.u>=q[1])C.lache()}}
  const J=C.J;(R[g+' '+m]=R[g+' '+m]||[]).push([].concat(J.res).join('/')+(g==='jump'?'+'+J.res2:'')+(J.ev.casse!=null?' casse':'')+(J.touche>0?' touche':''))}
 return R};
/* dans la page : Vharos regarde quatre gestes de suite, bien, rates ou sans appui */
const DOYEN=()=>{const C=window.__COUR,V=window.__VEILLE,c=document.createElement('canvas').getContext('2d'),R={};
 const joue=(g,ts)=>{C.neuf(g,'normal');let n=0;while(C.J.u<C.J.fin&&n++<3000){const u=C.J.u;C.pas();for(const x of ts){if(u<x&&C.J.u>=x)C.appui();if(u<x+.09&&C.J.u>=x+.09)C.lache()}if(n%6===0)V.peint(c,C.J,C.J.b+C.J.u,false)}V.peint(c,C.J,C.J.b+C.J.u,false);return V.dit||'rien'};
 const h=C.TG.block.hit,P=C.TG.parfait.hits;for(const [n,g,ts,k] of [['bien','block',[h-.13],4],['rate','block',[h+.13],4],['rien','block',[],4],['parfait','parfait',P.map(x=>x-.075),1]]){V.libere();R[n]=Array.from({length:k},()=>joue(g,ts)).join(' ')}
 return R};
/* dans la page : la petite fille du rempart. rate = elle rit, reussi = elle applaudit, sans appui = rien ; son calque est vide a la sortie */
const FILLETTE=()=>{const C=window.__COUR,F=window.__RIEUSE,c=document.createElement('canvas').getContext('2d'),R={},h=C.TG.block.hit;
 for(const [n,x] of [['bien',h-.13],['rate',h+.13],['rien',null]]){F.libere();C.neuf('block','normal');let k=0;while(C.J.u<C.J.fin&&k++<3000){const u=C.J.u;C.pas();if(x!=null){if(u<x&&C.J.u>=x)C.appui();if(u<x+.09&&C.J.u>=x+.09)C.lache()}if(k%3===0){F.suit(C.J,C.J.b+C.J.u,false);F.peint(c,C.J.b+C.J.u)}}R[n]=F.etat||'rien'}
 F.libere();R.vide=String(F.etat);return R};
/* dans la page : « Entraine-toi ». Rend les suites jouees, et ce qui cloche */
const ENTRAINE_TOI=()=>{const C=window.__COUR,K=window.__COMBO,c=document.createElement('canvas').getContext('2d'),pb=[],vus=new Set(),pool=['block','dodge','parfait','still','hold','release','jump','pierce','hammer'];let finals=0,rates=0;c.setTransform(.05,0,0,.05,0,0);
 const plan=J=>{const T=J.T,h=T.hit,d=J.g!=='pierce'&&T.dur&&T.dur[J.dk],tap=t=>[t,t+.09];return J.g==='final'?[]:J.g==='parfait'?T.hits.map(x=>tap(x-.075)):J.g==='feinte'?J.S.filter(s=>s.k==='v').map(s=>tap(s.h-.13)):J.g==='release'?[[h+.08,h+d+.22]]:d?[[h-.16,h+d+.08]]:J.g==='hammer'?Array.from({length:T.n[J.dk]},(x,i)=>[h+.22+i*.21,h+.3+i*.21]):J.g==='pierce'?[tap(h+.32)]:[tap(h-(J.g==='jump'?.2:.13))]};
 for(const dk of['easy','normal','hard'])for(const rate of[0,1,2,3])for(let k=0;k<5;k++){K.neuf(C,dk,4,pool);const noms=[];
  for(let i=1;i<=4;i++){const J=C.J,P=i===rate?[]:plan(J);if(J.g!=='final'){noms.push(J.g);vus.add(J.g)}let n=0;while(J.u<J.fin&&n++<2000){const u=J.u;C.pas();K.pas(J);for(const q of P){if(u<q[0]&&J.u>=q[0])C.appui();if(u<q[1]&&J.u>=q[1])C.lache()}if(k<1&&n%20===0){K.dos(c,J);K.face(c,J)}}
   if(J.g==='final'){finals++;if(i!==4)pb.push('final au tour '+i);K.suite(C,dk,J.b+J.u,pool);if(C.J.combo!==1)pb.push('pas de nouveau tirage');break}
   if(i===rate?J.perd==null:J.gagne==null)pb.push(dk+' '+J.g+' '+(i===rate?'pas rate':'pas reussi'));K.suite(C,dk,J.b+J.u,pool);if(i===rate){rates++;if(C.J.combo!==1)pb.push('le rate ne relance pas');break}}
  if(new Set(noms).size!==noms.length)pb.push('geste en double '+noms)}
 return{pb:[...new Set(pb)],vus:vus.size,finals,rates}};
const RIT={bien:'bravo',rate:'rit',rien:'rien',vide:'null'},DIT={bien:'oui oui barbe oui',rate:'non non front non',rien:'rien rien rien rien',parfait:'barbe'};
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const b=await launch(),url='http://127.0.0.1:'+server.address().port+'/index.html?back=1';
 const ouvre=async(tag,[w,h],lang,keys,pad)=>{const tel=h<500,ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:tel,isMobile:tel}),pg=await ctx.newPage(),vus=[];
  pg.on('pageerror',e=>errs.push(tag+' : '+e.message));pg.on('response',r=>{vus.push(r.url());if(r.status()>=400)errs.push(tag+' : '+r.status()+' '+r.url())});
  await pg.addInitScript(k=>{for(const n in k)if(localStorage.getItem(n)==null)localStorage.setItem(n,k[n])},{'lb-lang':lang,'lb-cour-lecon':'1',...keys});   /* leçon du bloquer déjà faite : le robot joue à vitesse normale (la leçon a sa section plus bas) */
  if(pad)await pg.addInitScript(()=>{const B=Array.from({length:17},()=>({pressed:false}));window.__pad=(i,on)=>{B[i].pressed=on};navigator.getGamepads=()=>[{buttons:B,axes:[0,0]}]});
  await pg.goto(url);await pg.click('#tutoBtn',{timeout:90000});await pg.waitForSelector('.tu-li button');return{ctx,pg,vus}};   /* six chapitres finis : la scène de la tour VII dure 27 s et couvre le bouton ; 30 s de délai était trop juste sur la CI */
 const R=await (async()=>{const {ctx,pg}=await ouvre('robot',[1280,720],'fr',FINI(4));const r=await pg.evaluate(ROBOT);
  check(await pg.evaluate(()=>!localStorage.getItem('lb-feats')||!Object.keys(JSON.parse(localStorage.getItem('lb-feats')).got||{}).length),'la cour a note un haut fait');
  const d=await pg.evaluate(DOYEN);for(const n in DIT)check(d[n]===DIT[n],'Vharos, '+n+' : '+d[n]);
  const f=await pg.evaluate(FILLETTE);for(const n in RIT)check(f[n]===RIT[n],'petite fille, '+n+' : '+f[n]);
  /* « Tenir en deux appuis » : l'appui qui commence une tenue la garde, le suivant la relâche */
  const deux=await pg.evaluate(()=>{const C=window.__COUR,c=(g,v)=>{window.__ACCESS.set('deux',v==='1');C.neuf(g,'normal');for(let i=0;i<600&&C.J.u<C.J.T.hit-.16;i++)C.pas();C.appui();C.lache();const garde=C.J.held;for(let i=0;i<600&&C.J.u<C.J.T.hit+C.J.T.dur.normal+.08;i++)C.pas();C.appui();C.lache();for(let i=0;i<30;i++)C.pas();return[garde,C.J.held,C.J.res]};return['dessus','autour','release'].map(g=>c(g,'1').join()+' '+c(g,'0')[0])});
  check(deux.every(x=>x==='true,false,ok false'),'Tenir en deux appuis dans la cour : '+JSON.stringify(deux));
  const e=await pg.evaluate(ENTRAINE_TOI);check(!e.pb.length&&e.vus===10&&e.finals===15&&e.rates===45,'Entraine-toi : '+JSON.stringify(e));await ctx.close();return r})();
 for(const n in R)check(R[n].every(x=>x===(ATTENDU[n]||'rate touche')),n+' : '+R[n].join(' | '));
 const ecran=pg=>pg.evaluate(()=>({cour:!!document.querySelector('#hcour:not([hidden]) canvas'),tuto:!document.querySelector('#htuto').hidden,geste:(document.querySelector('#hcour [data-g][aria-pressed=true]')||{dataset:{}}).dataset.g,
  off:[...document.querySelectorAll('#hcour .co-g .off')].map(e=>e.textContent),larg:(document.querySelector('#hcour canvas')||{}).width,focus:!!document.activeElement.matches('#hcour canvas'),feats:Object.keys((JSON.parse(localStorage.getItem('lb-feats')||'{}').got)||{}),tu:localStorage.getItem('lb-tuto')}));
 /* 2. joueur neuf : Bloquer, Esquiver, Le geste parfait (et Entraine-toi) ouverts, joue pour de vrai a la touche Espace jusqu'au haut fait */
 {const tag='joueur neuf',{ctx,pg,vus}=await ouvre(tag,[1280,720],'fr',{});check(!vus.some(u=>u.endsWith('sounds/cour.js')),tag+' : sons charges trop tot');
  await pg.click('.tu-li [data-id=hold]');check(await pg.evaluate(()=>document.querySelector('.tu-go').hidden),tag+' : bouton montre sur un geste ferme');
  await pg.click('.tu-li [data-id=block]');await pg.click('.tu-go');await pg.waitForTimeout(200);let e=await ecran(pg);
  check(e.cour&&e.geste==='block'&&e.focus&&e.off.length===6&&e.off[0]==='Chapitre II'&&e.off[5]==='Chapitre VI',tag+' : ouverture '+JSON.stringify(e));
  await pg.waitForFunction(()=>window.__COUR.J.u>1.37&&window.__COUR.J.u<1.44,null,{polling:'raf',timeout:15000});await pg.keyboard.down('Space');await pg.keyboard.up('Space');
  await pg.waitForFunction(()=>/V-cour/.test(localStorage.getItem('lb-feats')||''),null,{timeout:8000}).catch(()=>errs.push(tag+' : pas de Souvenir de jeunesse'));
  e=await ecran(pg);check(e.feats.join()==='V-cour'&&!e.tu,tag+' : note autre chose que le souvenir '+e.feats+' '+e.tu);
  await pg.waitForFunction(()=>window.__COUR_SON.fichiers.every(n=>window.__AUDIO.names().includes(n)),null,{timeout:8000}).catch(()=>errs.push(tag+' : sons absents de site/sounds/cour.js'));
  await pg.keyboard.press('Escape');e=await ecran(pg);check(!e.cour&&e.tuto&&!await pg.evaluate(()=>[...document.querySelectorAll('#hcour canvas')].some(c=>c.width>1)),tag+' : Echap');await ctx.close()}
 /* tout ouvert : fleches, manette, retour au hub */
 {const tag='manette',{ctx,pg}=await ouvre(tag,[1280,720],'fr',FINI(6),true);await pg.evaluate(()=>dispatchEvent(new Event('gamepadconnected')));await pg.click('.tu-go');let e=await ecran(pg);check(!e.off.length,tag+' : gestes fermes '+e.off);
  await pg.keyboard.press('ArrowRight');e=await ecran(pg);check(e.geste==='dodge',tag+' : fleche '+e.geste);await pg.keyboard.press('ArrowLeft');
  const bouton=async(i,ms)=>{await pg.evaluate(i=>window.__pad(i,true),i);await pg.waitForTimeout(ms);await pg.evaluate(i=>window.__pad(i,false),i);await pg.waitForTimeout(80)};
  await bouton(0,80);check(await pg.evaluate(()=>window.__COUR.J.app.length===1&&window.__COUR.J.app[0][1]!=null),tag+' : A ne joue pas');
  await bouton(13,60);check(await pg.evaluate(()=>!!document.activeElement.closest('#hcour .co-g')),tag+' : la croix ne descend pas aux gestes');
  await bouton(0,60);e=await ecran(pg);check(e.focus,tag+' : A sur un geste ne rend pas la main a la cour');
  await bouton(1,80);e=await ecran(pg);check(!e.cour&&e.tuto,tag+' : B');
  await pg.click('.tu-go');await pg.click('#hcour .co-x');e=await ecran(pg);check(!e.cour&&!e.tuto,tag+' : bouton Chapitres');await ctx.close()}
 /* 4. tient dans l'ecran */
 for(const [v,lang] of [[[1280,720],'fr'],[[915,412],'en'],[[740,360],'fr'],[[740,360],'en']])for(const n of[0,6]){const tag=v.join('x')+' '+lang+' '+n,{ctx,pg}=await ouvre(tag,v,lang,FINI(n)),tient=async nom=>{await pg.evaluate(()=>document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}}));
   const o=await pg.evaluate(()=>{const E=[...document.querySelectorAll('#hcour button,#hcour .co-t')],q=E.map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>r.width),t=document.querySelector('#hcour .co-t').getBoundingClientRect();return{
    hors:q.filter(([e,r])=>r.left<0||r.top<0||r.right>innerWidth+.5||r.bottom>innerHeight+.5).length,larges:E.filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent),
    croise:q.filter(([e,r])=>!e.matches('.co-t')&&r.left<t.right-1&&r.right>t.left+1&&r.top<t.bottom-1&&r.bottom>t.top+1).map(([e])=>e.textContent)}});
   check(!o.hors&&!o.larges.length&&!o.croise.length,nom+' : '+JSON.stringify(o))};await pg.click('.tu-go');
  for(const id of await pg.evaluate(()=>[...document.querySelectorAll('#hcour [data-g]:not(:disabled)')].map(x=>x.dataset.g))){if(v[1]<500)await pg.click('#hcour .co-m button');await tient(tag+' '+id+' gestes');await pg.click('#hcour [data-g='+id+']');await tient(tag+' '+id)}
  if(process.env.VUES)await pg.screenshot({path:process.env.VUES+'/cour-'+tag.replace(/ /g,'-')+'.png'});await ctx.close()}
 /* bouton d'action et gestes ranges */
 for(const [v,act,range] of [[[740,360],true,true],[[1280,720],false,false],[[1180,820],true,false]]){const tag='boutons '+v.join('x'),ctx=await b.newContext({viewport:{width:v[0],height:v[1]},hasTouch:act,isMobile:act}),pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(tag+' : '+e.message));
  await pg.addInitScript(k=>{for(const n in k)localStorage.setItem(n,k[n])},{'lb-lang':'fr',...FINI(4)});await pg.goto(url);await pg.click('#tutoBtn');await pg.click('.tu-go');
  const vis=()=>pg.evaluate(()=>['.co-a','.co-m','.co-g'].map(x=>document.querySelector('#hcour '+x).getClientRects().length>0).join()),app=()=>pg.evaluate(()=>window.__COUR.J.app.length);
  check(await vis()===[act,range,!range].join(),tag+' : '+await vis());
  if(act){const r=await pg.locator('#hcour .co-a').boundingBox();await pg.mouse.move(r.x+r.width/2,r.y+r.height/2);await pg.mouse.down();check(await app()===1&&await pg.evaluate(()=>window.__COUR.J.app[0][1]==null),tag+' : le bouton n appuie pas');
   await pg.mouse.up();check(await pg.evaluate(()=>window.__COUR.J.app[0][1]!=null),tag+' : le bouton ne relache pas')}
  if(range){await pg.click('#hcour .co-m button');check(await vis()==='false,false,true',tag+' : gestes montres '+await vis());const n=await app();await pg.mouse.click(v[0]/2,v[1]*.6);check(await vis()==='true,true,false'&&await app()<=n,tag+' : toucher la cour ne range pas les gestes')
   await pg.click('#hcour .co-m button');await pg.click('#hcour [data-g=dodge]');check(await vis()==='true,true,false'&&/Esquiver/.test(await pg.textContent('#hcour .co-m')),tag+' : geste choisi');
   await pg.click('#hcour .co-m button');await pg.keyboard.press('Escape');check((await ecran(pg)).cour&&await vis()==='true,true,false',tag+' : Echap range les gestes d abord')}
  if(process.env.VUES)await pg.screenshot({path:process.env.VUES+'/'+tag.replace(/ /g,'-')+'.png'});await ctx.close()}
 /* leçon du premier bloquer (29 déc.) : comme au C1, le coup attend l'appui en Facile et Normal ; en Difficile il n'attend pas ; une fois réussie, vitesse normale ; le reset la remet ; jamais la mémoire du C1 */
 for(const [v,tel] of [[[1280,720],false],[[740,360],true]]){const tag='leçon '+v.join('x'),ctx=await b.newContext({viewport:{width:v[0],height:v[1]},hasTouch:tel,isMobile:tel}),pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(tag+' : '+e.message));
  await pg.addInitScript(k=>{for(const n in k)if(localStorage.getItem(n)==null)localStorage.setItem(n,k[n])},{'lb-lang':'fr',...FINI(4)});await pg.goto(url);await pg.click('#tutoBtn');await pg.waitForSelector('.tu-li button');await pg.click('.tu-go');await pg.waitForSelector('#hcour:not([hidden])');
  const L=await pg.evaluate(()=>{const C=window.__COUR,R={},st=()=>localStorage.getItem('lb-cour-lecon'),h=C.TG.block.hit;
   C.neuf('block','normal');for(let i=0;i<600;i++)C.pas();R.attend=C.J.u<h&&C.J.u>h-.05&&C.J.att&&!C.J.res;const u=C.J.u;for(let i=0;i<60;i++)C.pas();R.fige=C.J.u===u;
   C.appui();C.lache();for(let i=0;i<30;i++)C.pas();R.ok=C.J.res==='ok'&&!C.J.att;R.memo=st();R.c1=localStorage.getItem('lb-ch1-lecon');
   C.neuf('block','normal');for(let i=0;i<400;i++)C.pas();R.apres=C.J.u>h+.5&&C.J.res==='rate';   /* rien pressé : plus d'attente, il est touché */
   localStorage.removeItem('lb-cour-lecon');C.neuf('block','hard');for(let i=0;i<400;i++)C.pas();R.dur=C.J.u>h+.5&&C.J.res==='rate'&&!C.J.att;
   localStorage.removeItem('lb-cour-lecon');C.neuf('block','easy');for(let i=0;i<600;i++)C.pas();R.facile=C.J.att;
   C.neuf('parfait','normal');for(let i=0;i<400;i++)C.pas();R.autre=!C.J.att;R.fin=st();return R});
  check(L.attend&&L.fige,tag+' : le coup n attend pas l appui '+JSON.stringify(L));check(L.ok&&L.memo==='1'&&L.c1==null,tag+' : leçon non réussie ou mémoire du C1 touchée '+JSON.stringify(L));check(L.apres&&L.dur&&L.facile&&L.autre,tag+' : '+JSON.stringify(L));
  /* à l'écran : la phrase, le bouton, aucune phrase quand elle est faite */
  await pg.evaluate(()=>{localStorage.removeItem('lb-cour-lecon');window.__COUR.neuf('block','normal')});await pg.waitForFunction(()=>window.__COUR.J.att,null,{timeout:8000}).catch(()=>errs.push(tag+' : pas d attente à l écran'));await pg.waitForTimeout(300);
  check(await pg.evaluate(()=>!document.querySelector('.lbcons')),tag+' : phrase en double avec la fenêtre d explication');await pg.click('#hcour .co-t');await pg.waitForTimeout(300);
  const E=await pg.evaluate(()=>({t:(document.querySelector('#hcour ~ .lbcons, .lbcons')||{}).textContent||'',h:document.querySelector('#hcour .co-a').classList.contains('hint'),an:getComputedStyle(document.querySelector('#hcour .co-a')).animationName}));
  check(/moment du coup/.test(E.t)||/Touche|Clique/.test(E.t),tag+' : pas de phrase : '+JSON.stringify(E));check(E.h,tag+' : le bouton ne scintille pas');if(tel)check(E.an==='wardHint',tag+' : animation du bouton '+E.an);
  if(process.env.VUES)await pg.screenshot({path:process.env.VUES+'/'+tag.replace(/ /g,'-')+'.png'});await ctx.close()}
 console.log('errs',errs);await b.close();server.close();process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception: '+e.message));process.exit(1)});
