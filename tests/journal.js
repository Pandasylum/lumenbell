// LB.journal (shared/js/04-journal.js) et sa lecture dans la version d'essai (shared/essai/essai.js), sur le hub et le Chapitre I.
// Une erreur répétée à chaque image fait une seule ligne avec un compteur ; une promesse rejetée est attrapée ; la taille reste fixe ; un journal abîmé ne gêne rien ;
// un dessin avalé par le hub s'inscrit ; la version normale garde le journal sans le montrer.
const fs=require('fs'),path=require('path'),launch=require('./launch'),leger=require('./leger');
const R=path.resolve(__dirname,'..'),ESSAI=fs.readFileSync(path.join(R,'shared/essai/essai.js'),'utf8'),errs=[];
(async()=>{const b=await launch();
  for(const ch of ['','ch1'])for(const essai of [false,true]){const qui=(ch||'hub')+(essai?' essai':''),veut=(quoi,a,x)=>{if(a!==x)errs.push(qui+' : '+quoi+' = '+a+' au lieu de '+x)};
    const ctx=await b.newContext({viewport:{width:873,height:393},locale:'fr-FR'});await leger(ctx);const pg=await ctx.newPage(),f=path.join(R,'site',ch,'index.html');
    await pg.addInitScript(()=>localStorage.setItem('lb-journal','{abîmé'));
    await pg.route('**/index.html*',r=>{let h=fs.readFileSync(f,'utf8').replace('const LB={};','const LB=window.LB={};');
      if(essai){const i=h.indexOf(ch?'LB.setup({id:':'const HUB_ESSAI=');h=h.slice(0,i)+ESSAI+h.slice(i)}r.fulfill({body:h,contentType:'text/html'})});
    await pg.goto('file://'+f);await pg.waitForTimeout(300);
    const liste=()=>pg.evaluate(()=>LB.journal.liste());
    veut('journal abîmé',(await liste()).length,0);
    await pg.evaluate(()=>{let n=0;const id=LB.loop.add(()=>{if(++n>30)return LB.loop.remove(id);throw new TypeError('dessin raté')})});
    await pg.waitForFunction(()=>LB.journal.liste().some(x=>x.n===30),null,{timeout:8000}).catch(()=>{});await pg.waitForTimeout(100);
    let l=await liste();veut('erreur à chaque image, lignes',l.length,1);veut('compteur',l[0]&&l[0].n,30);veut('lieu',l[0]&&l[0].l.split(' ')[0],ch||'hub');
    veut('message',l[0]&&l[0].m,'TypeError: dessin raté');veut('endroit',/:\d+:\d+/.test(l[0]&&l[0].c),true);
    await pg.evaluate(()=>{Promise.reject(new Error('promesse'))});await pg.waitForTimeout(100);veut('promesse rejetée',(await liste())[0].m,'promesse');
    await pg.evaluate(()=>{for(let i=0;i<60;i++)LB.journal.note(new Error('erreur '+i))});veut('taille fixe',(await liste()).length,20);
    veut('octets',await pg.evaluate(()=>localStorage.getItem('lb-journal').length<8000),true);
    if(!ch){await pg.evaluate(()=>{LB.journal.vide();const c=document.querySelector('#gateLang .btn');if(c)c.click();document.querySelector('#gateBtn').click();
        const d=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=()=>{throw new Error('hub cassé')};setTimeout(()=>{CanvasRenderingContext2D.prototype.drawImage=d},500)});
      await pg.waitForTimeout(900);veut('dessin avalé du hub',(await liste()).some(x=>x.m==='hub cassé'),true)}
    await pg.evaluate(ch=>{if(!ch){const c=document.querySelector('#gateLang .btn');if(c&&c.offsetParent)c.click();const g=document.querySelector('#gateBtn');if(g.offsetParent)g.click()}
      document.querySelector(ch?'#mGear':'#setBtn').click()},ch);
    const bt='.hsrow[data-id=journal] button';veut('ligne des réglages',await pg.$(bt)!==null,essai);
    if(essai){await pg.evaluate(s=>document.querySelector(s).click(),bt);veut('panneau',(await pg.inputValue('#lbJournal textarea')).includes(' · ×'),true);
      await pg.evaluate(()=>document.querySelectorAll('#lbJournal .hsopts button')[1].click());veut('vidé',(await liste()).length,0);
      await pg.evaluate(()=>document.querySelectorAll('#lbJournal .hsopts button')[2].click());veut('fermé',await pg.$('#lbJournal'),null)}
    await ctx.close();console.log(qui,'vu')}
  await b.close();console.log('errs',errs);process.exit(errs.length?1:0)})().catch(e=>{console.log('errs',errs.concat('exception : '+e.message));process.exit(1)});
