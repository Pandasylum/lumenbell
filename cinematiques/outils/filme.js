// Filme une cinématique : le dessin d'origine joué image par image (temps simulé, 60 images par seconde), canvas seul (ni barres, ni vies, ni boutons, ni textes), dans un maître presque sans perte.
// Usage : python3 cinematiques/outils/page.py ch1 ; node cinematiques/outils/filme.js ch1 <scène> <dossier des maîtres>   (3 à 8 min par scène ; deux à la fois au plus) ; puis encode.sh
const fs=require('fs'),path=require('path'),{spawn}=require('child_process'),R=path.resolve(__dirname,'../..');
const launch=require(R+'/tests/launch'),{horloge,avance}=require(R+'/tests/horloge');
const [ch,scene,OUT]=process.argv.slice(2);
/* taille du maître : 1300 x 540 unités (l'arène avec ses ailes, écran de téléphone très large) à 2 pixels par unité */
const VUE={width:1400,height:560};
/* C1 : comment aller à chaque scène. avant : l'état du boss au dernier coup (rages ; blessures anciennes, leurs éclats déjà tombés) ; va : ce qui lance la scène */
const PLANS={ch1:{
  intro:{va:'CINE.replay()'},outro:{va:'OUTRO.replay()'},
  p1in:{ph:1,va:'pendingLore=false;paused=false;el.ov.hidden=true;newGame();entre1()'},p2in:{ph:2,va:'beginP2()'},p3in:{ph:3,va:'beginP3()'},
  p1out:{ph:1,combat:"G.php=99;G.bl.g=G.bl.s=G.time-9",va:'startFinal()'},
  p2out:{ph:2,combat:"Q.php=99;Q.bl.b=Q.bl.t=Q.time-9;Q.rend=2",va:'qFinal()'},
  p3out:{ph:3,combat:'R.php=99;R.healed=true;R.wdAt=0;R.hornAt=0;R.u5=R.u55=R.u1=true',va:'startFinale()'}}};
(async()=>{const S=PLANS[ch][scene],b=await launch(),film=!S.ph;fs.mkdirSync(OUT,{recursive:true});
  const ctx=await b.newContext({viewport:VUE,deviceScaleFactor:2});
  await ctx.addInitScript(ch=>{let s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647};   /* même tirage à chaque tournage */
    localStorage.setItem('lb-lang','fr');for(const k of ['intro','outro','end'])localStorage.setItem('lb-'+ch+'-'+k,'1');localStorage.setItem('lb-'+ch+'-unl','3')},ch);
  await horloge(ctx,60);const pg=await ctx.newPage();pg.on('pageerror',e=>{console.error('page : '+e.message);process.exitCode=1});
  await pg.goto('file://'+R+'/build/out/tournage-'+ch+'.html');await avance(pg,400);await pg.keyboard.press('Shift');
  const dd=c=>pg.evaluate(c=>__dedans(c+';0'),c),lit=c=>pg.evaluate(c=>__dedans(c),c),passe=async()=>{for(let i=0;i<400&&await lit('LB.scene.enCours');i++)await avance(pg,100)};
  if(!film){await pg.evaluate(()=>document.querySelector('#menu [data-diff=normal]').click());await avance(pg,300);await passe();
    if(S.ph>1||S.combat)await dd(`goPhase(${S.ph})`);
    if(S.combat){await passe();for(let i=0;i<40&&!await lit('el.ov.hidden&&!paused');i++){if(await lit('!el.ov.hidden'))await pg.evaluate(()=>document.querySelector('#go').click());await avance(pg,100)}
      await avance(pg,1500);await dd('RACCORD.prend=()=>{};'+S.combat)}}
  await dd(S.va);
  const fini=film?'!LB.cine.active()':`LB.scene.enCours!=='${scene}'`,sel=film?'#cineC':'#c';
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','60','-i','-','-c:v','libx264','-preset','ultrafast','-crf','5','-pix_fmt','yuv444p',path.join(OUT,scene+'.mkv')]);ff.stderr.pipe(process.stderr);
  const pose=async b64=>{if(!ff.stdin.write(Buffer.from(b64.slice(23),'base64')))await new Promise(k=>ff.stdin.once('drain',k))};
  let i=0;const entree=scene.endsWith('in');
  for(;;i++){const r=await pg.evaluate(async([sel,fini])=>{await __avance(1000/60);return __dedans(fini)?null:document.querySelector(sel).toDataURL('image/jpeg',.96)},[sel,fini]);
    if(r===null)break;if(i>4000)throw new Error('scène sans fin');
    if(entree&&i===0)continue;   /* la première image d'une entrée montre encore l'ancien décor : la suivante la remplace */
    if(entree&&i===1)await pose(r);await pose(r)}
  ff.stdin.end();await new Promise(k=>ff.on('close',k));console.log(scene,i,'images',(i/60).toFixed(2)+' s');await b.close()})();
