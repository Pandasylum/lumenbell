// Cinématiques en vidéo (LB.film, shared/js/42-film.js ; docs/decisions/2026-12-24-cinematiques-video.md), sur le chapitre livré, en temps réel :
// 1. rangement : chaque vidéo citée est dans site/videos/, identique à shared/videos/, aucune en trop ; rien de cinematiques/ (dessins, musiques) dans site/ ;
// 2. intro : la vidéo joue sous le canvas, l'heure de la scène est la sienne ; niveau de la musique suivi ; « Passer » la retire ;
// 3. entrée et fin de phase : première image prête pendant le dernier assaut (aucune attente au départ) ; pause du jeu = vidéo en pause ; à la fin, la carte vient et la vidéo a disparu ; final calé sur FIN.debut ;
// 4. Épreuve : la chute seule, muette, puis la phase suivante ; 5. vidéo absente : la scène est passée, le jeu continue.
// Usage : node films.js (python3 build/build_site.py avant). Sortie attendue : errs []
const fs=require('fs'),path=require('path'),launch=require('./launch'),ROOT=path.resolve(__dirname,'..'),SITE=path.join(ROOT,'site');
const errs=[],ok=(c,m)=>{console.log(c?'ok':'KO',m);if(!c)errs.push(m)},att=ms=>new Promise(r=>setTimeout(r,ms));
const CH=fs.readdirSync(path.join(ROOT,'chapters')).filter(c=>/^ch\d-/.test(c)).map(c=>[c.slice(0,3),JSON.parse(fs.readFileSync(path.join(ROOT,'chapters',c,'chapter.json'),'utf8')).videos||{}]);
const lis=d=>fs.existsSync(d)?fs.readdirSync(d,{recursive:true}).map(String).filter(f=>fs.statSync(path.join(d,f)).isFile()):[];
{const cites=CH.flatMap(([,v])=>Object.values(v)).map(n=>n+'.mp4').sort(),V=lis(SITE+'/videos').sort(),src=lis(ROOT+'/shared/videos').sort();
 ok(V.join()===cites.join()&&src.join()===cites.join(),'vidéos : citées, rangées et livrées sont les mêmes ('+cites.length+')');
 ok(V.every(f=>fs.readFileSync(path.join(SITE,'videos',f)).equals(fs.readFileSync(path.join(ROOT,'shared/videos',f)))),'vidéos livrées identiques aux sources');
 for(const c of lis(ROOT+'/cinematiques').filter(f=>f.endsWith('.mp3')).map(f=>path.basename(f)))ok(!fs.existsSync(path.join(ROOT,'shared/sounds',c)),c+' : seulement avec les dessins d\'origine');
 ok(!lis(SITE).some(f=>/\.html$/.test(f)&&!f.startsWith('src')&&/LB\.film\.dessins\.\w+=|Object\.assign\(LB\.film\.dessins/.test(fs.readFileSync(path.join(SITE,f),'utf8'))),'aucun dessin d\'origine dans site/')}

/* copie de la page livrée, avec un accès à l'intérieur du chapitre ; vid : dossier des vidéos vu depuis elle */
const D=path.join(ROOT,'build/out/films');
function copie(nom,vid){const d=path.join(D,nom);fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});
  let h=fs.readFileSync(SITE+'/ch1/index.html','utf8');const a='const LB={};';if(h.split(a).length!==2)throw new Error('repère absent : '+a);
  h=h.replace(a,a+'window.__dedans=c=>eval(c);').replace('"dossier":"../videos/"','"dossier":'+JSON.stringify('file://'+vid)).replace('../fonts.css','file://'+SITE+'/fonts.css').replace('../sons.js','file://'+SITE+'/sons.js');
  fs.writeFileSync(d+'/index.html',h);fs.symlinkSync(SITE+'/ch1/sounds',d+'/sounds');return'file://'+d+'/index.html'}
(async()=>{const b=await launch(),url=copie('ch1',SITE+'/videos/');
  async function page(u,cles){const ctx=await b.newContext({viewport:{width:915,height:412},hasTouch:true,isMobile:true,locale:'fr-FR'});
    await ctx.addInitScript(c=>{for(const k of c)localStorage.setItem('lb-ch1-'+k,k==='unl'?'3':'1')},['unl',...cles]);const p=await ctx.newPage();p.on('pageerror',e=>errs.push('page : '+e.message));await p.goto(u);await att(300);
    const dd=c=>p.evaluate(c=>__dedans(c),c),va=c=>dd(c+';0'),film=()=>dd("(P=>P&&{k:P.k,vu:P.vu,t:P.v.currentTime,pause:P.v.paused,vol:P.v.volume,muet:P.v.muted,vis:getComputedStyle(P.v).visibility,w:P.v.videoWidth})(LB.film.cur)");
    const quand=async(c,ms=8000)=>{for(const t0=Date.now();Date.now()-t0<ms;await att(40))if(await dd(c))return true;return false};
    return{ctx,p,dd,va,film,quand,reste:()=>p.evaluate(()=>[...document.querySelectorAll('video')].filter(v=>getComputedStyle(v).visibility==='visible').length)}}
  /* 2. intro */
  {const o=await page(url,[]);await o.p.click('#mphM [data-diff=normal]');ok(await o.quand("LB.film.cur&&LB.film.cur.vu"),'intro : la vidéo joue');
    await att(900);const f=await o.film();ok(f.k==='intro'&&f.w===1440&&!f.pause&&f.vis==='visible'&&f.t>.5&&!f.muet&&Math.abs(f.vol-1)<.01,'intro : '+JSON.stringify(f));
    ok(await o.p.evaluate(()=>{const c=document.getElementById('cineC'),x=c.getContext('2d');return x.getImageData(c.width>>1,c.height>>1,1,1).data[3]})===0,'intro : le canvas est transparent');
    await o.va('LB.audio.setMusicLevel(30)');await att(200);ok(Math.abs((await o.film()).vol-.3)<.02,'niveau de la musique suivi');await o.va('LB.audio.setMusic(false)');await att(200);ok((await o.film()).vol===0,'musique coupée : vidéo muette');
    await o.p.click('#cineSkip');await att(500);ok((await o.film()||{}).k!=='intro'&&await o.dd("LB.scene.enCours")==='p1in','« Passer » : l\'entrée de la phase I suit');await o.ctx.close()}
  /* 3. entrée, fins */
  {const o=await page(url,['intro','cine-p1in','cine-p1out','outro']);await o.p.click('#mphM [data-diff=normal]');ok(await o.quand("LB.film.cur&&LB.film.cur.k==='p1in'&&LB.film.cur.vu"),'entrée I : la vidéo joue');await att(500);
    let e=await o.dd('Math.abs(G.it-LB.film.cur.v.currentTime)');ok(e<.05,'entrée I : le jeu suit la vidéo ('+e.toFixed(3)+' s)');
    await o.p.click('#skip');ok(await o.quand('!el.ov.hidden'),'« Passer » : la carte');await att(500);ok(await o.reste()===0,'entrée passée : la vidéo a disparu');await o.p.click('#go');await att(600);
    ok(await o.quand("LB.film.prets().join()==='p1out,p2in'"),'pendant le combat, les deux scènes suivantes se chargent ('+await o.dd('LB.film.prets().join()')+')');
    await o.va('G.php=99;G.bhp=1;startFury(1)');ok(await o.p.evaluate(async()=>{for(let i=0;i<60;i++){const v=[...document.querySelectorAll('video')].find(v=>getComputedStyle(v).visibility==='visible');if(v&&v.paused&&v.readyState>1&&v.currentTime>0)return true;await new Promise(r=>setTimeout(r,50))}return false}),'dernier assaut : la première image de la fin attend, en pause, sous le combat');
    await o.va("G.boss.s='rk_j';G.fy.miss=0;G.fy.i=G.fy.seq.length-1;endFury()");ok(await o.dd("G.boss.s==='fy_sol'&&!LB.film.cur"),'dernier rocher paré : le Colosse se redresse avant la vidéo');
    ok(await o.quand("G.boss.s==='fin'"),'fin I : elle suit');ok(await o.dd('LB.film.cur.vu'),'fin I : la vidéo est là dès le premier instant');await att(700);await o.va('setPause(true)');await att(400);
    const a=await o.film(),t1=await o.dd('G.boss.t');await att(500);const c=await o.film();ok(a.pause&&c.t===a.t&&await o.dd('G.boss.t')===t1,'pause du jeu : la vidéo attend');
    await o.va('setPause(false)');await att(500);const d=await o.film();ok(!d.pause&&d.t>c.t,'reprise : elle repart');
    ok(await o.quand('!el.ov.hidden',9000),'fin I : la carte vient à la fin');await att(500);ok(await o.reste()===0,'fin I : la vidéo a disparu');
    await o.va("goPhase(3);LB.scene.passe()||LB.scene.saute();el.ov.hidden=true;paused=false;pendingLore=false");await att(600);await o.va('R.php=99;R.healed=true;startFinale()');ok(await o.quand('LB.film.cur&&LB.film.cur.vu'),'final : la vidéo joue');await att(500);
    e=await o.dd('Math.abs(R.fin.t-FIN.debut-LB.film.cur.v.currentTime)');ok(e<.05,'final : calé sur FIN.debut ('+e.toFixed(3)+' s)');await o.va('showMenu(false)');await att(300);ok(await o.reste()===0,'menu : la scène est coupée');await o.ctx.close()}
  /* 4. Épreuve */
  {const o=await page(url,['intro','end']);await o.p.click('#menu [data-diff=trial]');await att(200);await o.p.click('#menu [data-diff=tn]');await att(900);ok(!await o.dd('LB.film.cur'),'Épreuve : pas d\'entrée');
    await o.va('G.php=99;startFinal()');await o.quand('LB.film.cur&&LB.film.cur.vu');const f=await o.film(),t0=Date.now();ok(f&&f.vol===0,'Épreuve : la chute seule, muette');ok(await o.quand("Q&&Q.mode==='play'",6000)&&Date.now()-t0<4500,'Épreuve : la phase II suit la chute');await o.ctx.close()}
  /* 5. vidéo absente */
  {const o=await page(copie('absente',path.join(D,'rien/')),['intro']);await o.p.click('#mphM [data-diff=normal]');ok(await o.quand('!el.ov.hidden',3000),'vidéo absente : l\'entrée est passée, la carte vient');
    await o.p.click('#go');await att(400);await o.va('G.php=99;startFinal()');ok(await o.quand('!el.ov.hidden',3000),'vidéo absente : la fin est passée');ok(!await o.dd("LB.store.get(LB.key('cine-p1out'),'0')==='1'"),'scène non jouée : pas notée comme vue');await o.ctx.close()}
  await b.close();fs.rmSync(D,{recursive:true,force:true});console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
