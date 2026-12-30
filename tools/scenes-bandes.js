// Bandes d'images des jointures, filmées en temps réel telles que le joueur les voit (menu, cartes et fondus compris), après python3 build/build_site.py.
//   node tools/scenes-bandes.js ch3 sortie.jpg [entree1 entree2 entree3 outro defaite combat]     SITE=autre/site pour l'avant ; NB=10 images par bande, PAS=90 ms entre deux
// entreeN : le choix de la phase, son texte, la scène, puis « Passer » ; outro : la fin du film et le menu ; defaite : la carte, puis « Réessayer » ; combat : la scène d'entrée jusqu'au bout.
const R=require('path').resolve(__dirname,'..'),fs=require('fs'),{execFileSync}=require('child_process'),launch=require(R+'/tests/launch'),{copie,espion,FINS}=require(R+'/tests/squelette-page');
const [id,sortie,...v]=process.argv.slice(2),NB=+process.env.NB||10,PAS=+process.env.PAS||90,F=FINS[id],quoi=v.length?v:['entree1','entree2','entree3','outro','defaite'];
(async()=>{const b=await launch(),page=copie((process.env.SITE||R+'/site')+'/'+id+'/index.html',id+(process.env.SITE?'-avant':'')),D=fs.mkdtempSync('/tmp/bandes-'),B=[];
  for(const q of quoi){const c=await b.newContext({viewport:{width:960,height:540},locale:'fr-FR'});
    await c.addInitScript(id=>{const p=n=>localStorage.setItem(n,'1');localStorage.setItem('lb-lang','fr');localStorage.setItem('lb-'+id+'-unl','3');localStorage.setItem('db-unl','3');for(const k of ['intro','end','cine-p1in','cine-p2in','cine-p3in','cine-1in','cine-2in','cine-3in'])p('lb-'+id+'-'+k)},id);await c.addInitScript(espion);
    const p=await c.newPage();p.on('pageerror',e=>console.log('ERREUR',id,q,e.message));await p.goto('file://'+page);await p.waitForTimeout(2200);
    const cdp=await c.newCDPSession(p),L=[];cdp.on('Page.screencastFrame',f=>{L.push([f.metadata.timestamp*1000,f.data]);cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{})});await cdp.send('Page.startScreencast',{format:'jpeg',quality:70,maxWidth:480,maxHeight:270});
    const clic=s=>p.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.hidden)e.click();return Date.now()},s),jusqu=async(f,ms,a)=>{const t=Date.now();while(Date.now()-t<ms){if(await p.evaluate(f,a))return true;await p.waitForTimeout(20)}console.log(id,q,'pas venu :',String(f).slice(0,80));return false};
    const carte=()=>{const o=document.getElementById('ov');return!o.hidden},libre=()=>{const o=document.getElementById('ov'),f=document.querySelector('.fondt');return o.hidden&&(!f||f.hidden)},scene=()=>document.documentElement.classList.contains('lb-scene');
    const bande=(nom,t,av=1)=>B.push([id+' '+nom,L,t-av*PAS]),phase=async n=>{await clic('#menu [data-diff=normal]');await p.waitForTimeout(300);const t=await clic('#mphP [data-ph="'+n+'"]');return t};
    if(/^entree/.test(q)){const n=+q.slice(-1),t=await phase(n);if(await p.evaluate(()=>!!document.querySelector('.fondt'))){await jusqu(carte,6000);await p.waitForTimeout(1500);bande('menu → texte '+n,t);const t2=await clic('#go');await jusqu(libre,12000);const q=await p.evaluate(()=>Date.now());await p.waitForTimeout(1300);bande('texte → entrée '+n,q-600)}else{await jusqu(scene,9000);const t2=Date.now();await p.waitForTimeout(1300);bande('menu → entrée '+n,t2-200)}
      const t3=await clic('#skip');await p.waitForTimeout(1300);bande('entrée passée → '+(await p.evaluate(carte)?'carte ':'combat ')+n,t3)}
    if(q==='outro'){await clic('#outroBtn');await jusqu(()=>{const e=document.getElementById('cine');return e&&!e.hidden},9000);const t0=Date.now();await p.waitForTimeout(3500);bande('menu → film',t0-100);console.log(id,'film ouvert, première image après',await p.evaluate(()=>0)||(()=>{const i=L.findIndex(f=>f[0]>t0+30);return i<0?'?':Math.round(L[i][0]-t0)})(),'ms');for(let i=0;i<3;i++){await p.evaluate(()=>document.getElementById('cine').dispatchEvent(new Event('pointerdown')));await p.waitForTimeout(700)}const t=await clic('#cineSkip');await p.waitForTimeout(1300);/* un plan qui attend un geste ne se passe pas : geste donné d'abord */bande('film → menu',t)}
    if(q==='combat'){for(const n of [2,3]){if(n>2){await p.reload();await p.waitForTimeout(2200)}await phase(n);if(await jusqu(carte,6000)){await p.waitForTimeout(400);await clic('#go')}await jusqu(scene,12000);if(await jusqu(()=>!document.documentElement.classList.contains('lb-scene'),40000)){const t=await p.evaluate(()=>Date.now());await p.waitForTimeout(900);bande('entrée jouée → combat '+n,t-300)}}}
    if(q==='defaite'){await phase(2);/* pas la I : sa première leçon attend le joueur */for(let i=0;i<60&&!(await p.evaluate(()=>document.getElementById('ov').hidden&&(document.querySelector('.fondt')||{hidden:true}).hidden&&!document.documentElement.classList.contains('lb-scene')&&document.getElementById('menu').hidden)&&i>12);i++){await clic('#skip');await clic('#go');await p.waitForTimeout(150)}await p.waitForTimeout(700);
      await p.evaluate(c=>__dedans(c),F.vie.replace('99','1'));if(await jusqu(carte,60000)){const h=await p.evaluate(()=>Date.now());await p.waitForTimeout(900);bande('défaite → carte',h-300);const t=await clic('#go');await p.waitForTimeout(1300);bande('« Réessayer » → combat',t)}}
    await p.waitForTimeout(100);await c.close()}
  await b.close();const T=[];B.forEach(([nom,L,t0],j)=>{T.push([nom,Array.from({length:NB},(_,i)=>{const t=t0+i*PAS;let k=0;L.forEach((f,n)=>{if(f[0]<=t)k=n});const f=D+'/'+j+'-'+i+'.jpg';if(L.length)fs.writeFileSync(f,Buffer.from(L[k][1],'base64'));return f})])});
  fs.writeFileSync(D+'/t.json',JSON.stringify(T));execFileSync('python3',['-c',`
import json,sys
from PIL import Image,ImageDraw,ImageFont
T=json.load(open(sys.argv[1]));w,h=320,180;o=Image.new('RGB',(w*len(T[0][1]),(h+22)*len(T)),'#111');d=ImageDraw.Draw(o)
try:F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15)
except Exception:F=None
for j,(n,L) in enumerate(T):
  d.text((6,j*(h+22)+2),n,fill='#fff',font=F)
  for i,f in enumerate(L):
    try:o.paste(Image.open(f).convert('RGB').resize((w,h)),(i*w,j*(h+22)+22))
    except Exception:pass
o.save(sys.argv[2],quality=84)`,D+'/t.json',sortie]);console.log(id,'→',sortie,T.length,'bandes')})();
