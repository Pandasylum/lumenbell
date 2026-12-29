// Carte des Flèches (site/src/js/08-carte.js), sur site/ : elle s'ouvre seule au Hub à la toute première arrivée (tour I) puis quand une tour vient de s'ouvrir, une fois par tour ; la fête de la tour (lb-hub-lit)
// attend qu'elle se retire ; un appui passe ; quittée en route, elle se rejoue ; ancienne sauvegarde : rien en retard ; jamais avant une intro. Bouton « Carte » : ouverte et refermée par la flèche, Échap et le retour.
// Secrets : site/carte.js ne porte que l'image validée (empreinte) et les six zones, avec la liste exacte des noms (la tour du centre est prêtée par le Hub, une fois montrée). Usage : node tests/carte.js. Sortie attendue : errs []
const path=require('path'),fs=require('fs'),crypto=require('crypto');const {chromium}=require('playwright');
const SITE=path.resolve(__dirname,'..','site'),url=r=>'file://'+path.join(SITE,r);
const errs=[],veut=(ok,quoi)=>{if(!ok)errs.push(quoi)};
/* ---------- secrets ---------- */
const FOND='10d5c83ef5bab58da7f47e32001e652b4e985eafc9ec04309779b068a4447209';   // soie peinte (Kevin, 28 déc. : « Ça rend bien » ; puis « Décaler Suantry un peu sur la gauche en dessous tout simplement », « Remonter légèrement la citadelle pour aérer un peu ? », « Bouger Fonn vers le haut », « la ville est sous Skarth vu qu’on la voit dans la cinématique », « Suantry pourrait être légèrement remonté », « Vaka, le nom dessous, la ville juste sous le nom Sarthe », « Il en faudrait une ou deux légère oui », « Une comme toi et un petit lac », « A la place de Golau un lac je dirais », « Y a un soucis de sens alors où y a 2 lacs », « Oui parfait et plus lac même si gelé », « Bouge in peu la tour si besoin ») : la changer demande son accord
const NOMS='Marvorin,Aelwid,Deffro,Kroazen,Lac Golau,Gevail,Distaw,Lanv,Cuan,Argoll,Karow,Suantry,Uminn,Hrim,Fonn,Folsk,Trygd,Auden,Naust,Skarth,Vaka,Reyk';
{const w={};new Function('window',fs.readFileSync(path.join(SITE,'carte.js'),'utf8'))(w);const C=w.LB_CARTE;
 veut(Object.keys(C).join()==='fond,brume,data','carte.js : clés');
 veut(crypto.createHash('sha256').update(Buffer.from(C.fond.split(',')[1],'base64')).digest('hex')===FOND,'carte.js : image différente de la validée');
 veut(Object.keys(C.brume).join()==='1,2,3,4,5,6'&&Object.keys(C.data.legs).join()==='1,2,3,4,5,6','carte.js : pas six zones');
 /* la traversée Cuan → Flèche Lanv : hors du trajet II, elle vient après le chapitre */
 {const fin=L=>L[L.length-1].slice(-1)[0],a=fin(C.data.legs[2]),b=C.data.suite[2][0];veut(Math.hypot(a[0]-690,a[1]-946)<1&&Math.hypot(b.slice(-1)[0][0]-C.data.legs[3][0][0][0],b.slice(-1)[0][1]-C.data.legs[3][0][0][1])<40,'trajet II : à Cuan, puis la traversée jusqu\'au phare')}
 veut(C.data.noms.map(n=>[].concat(n[1])[0].replace('Flèche ','')).join()===NOMS,'carte.js : liste des noms');}
(async()=>{
 const br=await chromium.launch({args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
 const page=async save=>{const ctx=await br.newContext({viewport:{width:873,height:393},hasTouch:true,isMobile:true}),p=await ctx.newPage();p.on('pageerror',e=>errs.push('pageerror '+String(e).slice(0,160)));
  await p.addInitScript(s=>{if(sessionStorage.x)return;sessionStorage.x=1;localStorage.setItem('lb-lang','fr');for(const k in s)localStorage.setItem(k,s[k])},save||{});return p};
 const etat=p=>p.evaluate(()=>({carte:!!document.getElementById('lbCarte'),lit:localStorage.getItem('lb-hub-lit'),vue:localStorage.getItem('lb-ch1-carte'),du:[1,2].map(n=>localStorage.getItem('lb-ch'+n+'-carte-du')||'').join()}));
 const prete=p=>p.waitForFunction(()=>{const c=document.querySelector('#lbCarte canvas');return c&&c.width>300},null,{timeout:20000});
 const arrive=async p=>{await p.waitForSelector('html.lb-ready #gateBtn',{state:'visible'});await p.click('#gateBtn')};
 const hub=async save=>{const p=await page(save);await p.goto(url('index.html'));await arrive(p);return p};
 {const p=await hub();await prete(p);   // toute première arrivée
  await p.reload();await arrive(p);await prete(p);veut((await etat(p)).carte,'tour I : quittée en route, elle se rejoue');
  await p.locator('#lbCarte').tap();await p.waitForTimeout(900);let e=await etat(p);veut(!e.carte&&e.vue==='1','tour I : un appui passe '+JSON.stringify(e));
  await p.reload();await arrive(p);await p.waitForTimeout(2500);veut(!(await etat(p)).carte,'tour I : une seule fois');await p.context().close()}
 for(const save of [{'eb-intro':'1'},{'lb-ch1-intro':'1'},{'lb-ch1-end':'1','lb-hub-lit':'[1]'}]){const p=await hub(save);await p.waitForTimeout(2500);veut(!(await etat(p)).carte,'ancienne sauvegarde sans carte '+JSON.stringify(save));await p.context().close()}
 {const p=await hub({'lb-ch1-intro':'1','lb-ch1-end':'1'});await prete(p);let e=await etat(p);veut(e.du.endsWith(',1')&&!(e.lit||'').includes('1'),'tour II : la carte avant la fête '+JSON.stringify(e));
  await p.keyboard.press('Escape');await p.waitForTimeout(900);e=await etat(p);veut(!e.carte&&e.lit==='[1]'&&e.du.endsWith(',0'),'tour II : puis la fête '+JSON.stringify(e));await p.context().close()}
 {const p=await page();await p.goto(url('ch1/index.html'));await p.waitForTimeout(800);await p.locator('button:has-text("À la loyale")').first().tap();await p.waitForTimeout(700);await p.locator('button:has-text("Phase I"):visible').first().tap();await p.waitForTimeout(900);
  veut(await p.evaluate(()=>!document.getElementById('lbCarte')&&!document.getElementById('cine').hidden),'ch1 : intro directe, pas de carte');await p.context().close()}
 {const p=await hub({'lb-ch1-intro':'1'});await p.waitForTimeout(1500);
  const ouverte=()=>p.evaluate(()=>!!document.getElementById('lbCarte'));
  await p.locator('#mapBtn').tap();await prete(p);await p.keyboard.press('Escape');await p.waitForTimeout(400);veut(!(await ouverte()),'bouton : Échap referme');
  await p.locator('#mapBtn').tap();await prete(p);await p.goBack();await p.waitForTimeout(400);veut(!(await ouverte())&&p.url().endsWith('index.html'),'bouton : retour referme et reste au Hub');
  await p.locator('#mapBtn').tap();await prete(p);await p.locator('#lbCarte button').tap();await p.waitForTimeout(400);veut(!(await ouverte()),'bouton : la flèche referme');
  await p.context().close()}
 /* la couture à l'ouverture de la tour II (la traversée Cuan → phare absente), puis de la tour III (déjà cousue), et au bouton ensuite */
 {const cousu=p=>p.waitForFunction(()=>{const b=document.getElementById('lbCarte');return b&&b.dataset.cousu!==undefined&&{v:b.dataset.cousu}},null,{timeout:20000}).then(h=>h.jsonValue()).then(o=>o.v);
  for(const [save,deja] of [[{'lb-ch1-intro':'1','lb-ch1-end':'1'},'1'],[{'lb-ch1-intro':'1','lb-ch1-end':'1','lb-ch2-end':'1','lb-ch1-carte':'1'},'1,2,2s']]){const p=await hub(save);let c=await cousu(p);veut(c===deja,'ouverture : déjà cousu '+c+' au lieu de '+deja);
   await p.keyboard.press('Escape');await p.waitForTimeout(900);await p.locator('#mapBtn').tap();c=await cousu(p);veut(c===deja,'bouton : déjà cousu '+c+' au lieu de '+deja);await p.context().close()}}
 await br.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
