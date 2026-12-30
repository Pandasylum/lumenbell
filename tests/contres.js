// Chaque contre et chaque fin de phase se jouent sans erreur de script : node tests/contres.js ch1 [easy|normal|hard ...]   Sortie attendue : errs []
//   node tests/contres.js ch7 hard 1 2 fins    -> au C7, trop long d'un bloc : les seules phases citées (leur rang), et « fins »
// Aucune image n'est jugée ni même peinte (leger, rien:true) ; le dessin tourne une image sur quatre, pour que son code passe.
// Chapitres I à IV : chaque sort de tools/timings (toutes les rages et tous les derniers assauts) est lancé seul et joué sans faute ; chapitres V à VII : le joueur sans faute des tests de chaque phase la traverse en entier.
// Puis, pour les sept : chaque fin et chaque changement de phase (FINS de squelette-page.js), dans chaque difficulté.
const fs=require('fs'),path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge,avance}=require('./horloge');
const [CH,...DD]=process.argv.slice(2),DITS=DD.filter(a=>/^(easy|normal|hard)$/.test(a)),D=DITS.length?DITS:['easy','normal','hard'],PART=DD.filter(a=>/^(\d+|fins)$/.test(a)),veut=x=>!PART.length||PART.includes(x),errs=new Set(),N=4;
/* les calques hors écran ne sont peints qu'aux chapitres qui mesurent les leurs (sans quoi leur dessin lève une fausse erreur) : les peindre triple la durée */
const OPT={rien:true,calques:CH==='ch7'};
const ecoute=(pg,ou)=>pg.on('pageerror',e=>errs.add(ou+' : '+e.message+(process.env.PILE?'\n'+e.stack:'')));

/* ---------- I à IV : sort par sort ---------- */
/* le cri du Colosse n'existe qu'en tête d'une rage (rage2a et rage2b le jouent) : lancé seul par l'outil, il n'a pas de riposte */
const SEULS_IMPOSSIBLES=['ch1 cri'];
async function sorts(b,d){const {chapitre}=require('../tools/timings/page_chapitre'),dir=path.join(__dirname,'../build/out/contres');fs.mkdirSync(dir,{recursive:true});
  const f=path.join(dir,CH+'-'+d+'.html');fs.writeFileSync(f,chapitre(CH));
  const ctx=await b.newContext({viewport:{width:960,height:540}});await leger(ctx,OPT);
  const ouvre=async()=>{const pg=await ctx.newPage();ecoute(pg,d);await pg.goto('file://'+f);await pg.waitForFunction(()=>window.__M);
    await pg.evaluate(()=>{if(window.__PONT)window.__PONT=(f,b)=>f(b)});/* l'outil des temps étire les gestes du C1 pour essayer des temps changés ; ici les temps sont ceux du jeu */return pg};
  let pg=await ouvre();const liste=(await pg.evaluate(d=>__M.sorts.filter(s=>s.dks.includes(d)),d)).filter(s=>!SEULS_IMPOSSIBLES.includes(CH+' '+s.id));
  for(const s of liste){const ou=`${d} phase ${s.ph}, ${s.id} (${s.nom})`;
    try{const r=await pg.evaluate(([id,d,N])=>{const M=__M,A=__A,s=A.sorts.find(x=>x[0]===id);M.part(id,s[1],d);const avant=A.touches(),tour=A.tour(),t0=A.t();let i=0,fin=null;
        /* sans faute jusqu'au sort suivant ; un dernier assaut ne relance rien : on laisse alors le contre et la fin se jouer, sans rendre ses PV au boss */
        while(A.t()-t0<60){const C=A.coups(),reste=C.some(h=>!h.fini&&h.e>A.t()-.5);
          if(s[6]&&C.length&&!reste){fin=fin==null?A.t():fin;if(A.t()-fin>16)break;__tic();A.pas()}else M.un('ok');
          if(++i%N===0)A.dessine();if(!s[6]&&A.tour()!==tour)break}
        return{touche:A.touches()-avant,long:+(A.t()-t0).toFixed(1)}},[s.id,d,N]);
      if(r.touche)errs.add(ou+' : le joueur sans faute est touché, son contre n\'est pas joué')}
    catch(e){errs.add(ou+' : '+e.message.replace(/^page\.evaluate: /,'').split('\n')[0]+(process.env.PILE?'\n'+e.stack:''));await pg.close();pg=await ouvre()}}
  console.log(CH,d,liste.length,'sorts joués');await ctx.close()}

/* ---------- V à VII : phase par phase ---------- */
/* le joueur écrit dans un test de phase : de son début jusqu'au programme du test */
const joueur=(f,debut,fin='(async()=>{const b=await launch()')=>{const s=fs.readFileSync(path.join(__dirname,f),'utf8'),a=s.indexOf(debut),z=s.indexOf(fin,a);if(a<0||z<a)throw Error(f+' : joueur introuvable');
  return s.slice(a,z).trim().replace(/^const \w+=/,'').replace(/;$/,'')};
const pret=`const ici=ok=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>ok()?r():c.port2.postMessage(0);c.port2.postMessage(0)});`;
const PHASES={
  ch5:()=>{const R=joueur('ch5-p1.js','const ROBOT='),R3=joueur('ch5-p3.js','const ROBOT=');return[
    ...[1,2].map(ph=>({nom:'phase '+ph,robot:R,o:{ph,pas:ph===1?42:60,joue:1,max:300},entre:`Z.entre(${ph});Z.reessaie()`})),
    ...[1,2].map(n=>({nom:'phase 3, partie '+n,robot:R3,o:{joue:1,max:320},entre:`Z.entre(3,null,${n});Z.reessaie()`}))]},
  ch6:()=>{const R=require('./ch6-robot').toString();return[1,2,3].map(ph=>({nom:'phase '+ph,robot:R,o:{joue:1,max:400},entre:ph>1?`Z.entre(${ph});Z.reessaie()`:'Z.reessaie()'}))},
  ch7:()=>{const R=(f,plus='')=>'async o=>{('+joueur(f,'function robot(){')+')();'+plus+'return window.robot(o)}',
      ici='await window.pret7(()=>',va=(entre,lu)=>`${entre};await avance(100);${ici}${lu});await avance(200);Z.combat()`;return[
    {nom:'phase 1',robot:require('./ch7-robot').toString(),o:{joue:1,salles:6,max:400},entre:`Z.entre(1);await avance(100);${ici}Z.IMAGES.pret(1)&&Z.FILMS7.pret("entree"));await avance(17000);Z.combat()`},
    {nom:'phase 2',robot:R('ch7-p2.js'),o:{joue:1,max:500},entre:va('Z.entre(2)','Z.SOMMET.pret()')},
    {nom:'phase 3, partie 1',robot:R('ch7-p3.js'),o:{joue:1,max:500},entre:'Z.PARTIES.length=2;'+va('Z.entre(3)','Z.SOMMET3.pret()')},
    {nom:'phase 3, partie 2',robot:R('ch7-p3b.js'),o:{joue:1,max:500},entre:"Z.PARTIES.length=3;Z.LB.choixVharos('sacrifier');"+va('Z.entre(3,null,false,2)','Z.PARTIES[2].lieu().pret()')},
    /* les trois fins au choix : le combat entier une fois, puis le dernier tour seul (p.depart) */
    ...['partager','briser','porter'].map((nom,choix)=>({nom:'phase 3, partie 3, '+nom,robot:R('ch7-p3-final.js'),o:{joue:1,choix,max:500},entre:'Z.entre(3,null,true,3);for(let i=0;i<400;i++){const p=Z.S().p;if(p.fx&&p.fx.sc&&Z.S().mode==="play")break;p.depart='+(choix?7:0)+';await avance(33)}'}))]}};
async function phases(b,d){
  for(const p of PHASES[CH]().filter((p,i)=>veut(String(i+1)))){const ou=d+' '+p.nom,t1=Date.now();
    const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx,OPT);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();ecoute(pg,ou);
    try{await pg.goto('file://'+path.resolve(__dirname,'../site/'+CH+'/index.html'));await avance(pg,500);
      const r=await pg.evaluate(async([d,N,o,entre,robot,pret])=>{const Z=window.__lbTest.chap,avance=window.__avance,S=Z.LB.still,saute=S.skip;let i=0;S.skip=(...a)=>i++%N!==0||saute.apply(S,a);
        window.pret7=eval('(ok=>{'+pret+'return ici(ok)})');Z.commence(d,true);await eval('(async()=>{'+entre+'})')();
        const r=await eval('('+robot+')')(o);await avance(36000);return{mode:Z.S().mode,perdus:r&&r.perdus}},[d,N,p.o,p.entre,p.robot,pret]);
      if(r.perdus)errs.add(ou+' : le joueur sans faute est touché, des contres ne sont pas joués')}
    catch(e){errs.add(ou+' : '+e.message.replace(/^page\.evaluate: /,'').split('\n')[0]+(process.env.PILE?'\n'+e.stack:''))}
    console.log(CH,ou,'jouée',Math.round((Date.now()-t1)/1000),'s');await ctx.close()}}

/* ---------- les fins ---------- */
async function fins(b,d){const {FINS}=require('./squelette-page'),F=FINS[CH],ctx=await b.newContext({viewport:{width:915,height:412},isMobile:true,hasTouch:true});
  await horloge(ctx,30);await leger(ctx,OPT);await ctx.addInitScript(([id,cles])=>{for(const k of ['intro','outro'])localStorage.setItem('lb-'+id+'-'+k,'1');localStorage.setItem('lb-'+id+'-unl','3');for(const k of cles)localStorage.setItem('lb-'+id+'-cine-'+k,'1')},[CH,['p1in','p2in','p3in','1in','2in','3in']]);
  await ctx.addInitScript(()=>{window.__lbTest={}});
  /* la page de squelette-page.js : la même que livrée, où __dedans rend le code du chapitre accessible */
  await ctx.addInitScript(require('./squelette-page').espion);const pg=await ctx.newPage();ecoute(pg,d+' fins');await pg.goto('file://'+require('./squelette-page').copie(path.join(__dirname,'../site',CH,'index.html'),'contres-'+CH+'-'+d));await avance(pg,400);
  const vu=s=>pg.evaluate(s=>{const e=document.querySelector(s);return!!e&&!e.hidden&&e.getClientRects().length>0},s),clic=s=>pg.evaluate(s=>document.querySelector(s).click(),s),dedans=c=>pg.evaluate(c=>__dedans(c),c);
  await clic('#menu [data-diff='+d+']');await clic('#mphP [data-ph="1"]');await avance(pg,300);
  for(const [k,ph,abat,derniere,att] of F.fins){const ou=d+' fin '+k;
    try{if(ph){await dedans(F.va(ph));if(F.charge)await pg.waitForTimeout(F.charge);for(let i=0;F.pret&&i<40&&!await dedans(F.pret);i++)await pg.waitForTimeout(250);await avance(pg,300)}
      for(let i=0;i<80;i++){if(await vu('#skip'))await clic('#skip');else if(await vu('#ov'))await clic('#go');else if(i>2)break;await avance(pg,250)}
      await avance(pg,1500);await dedans(F.vie);await dedans(abat);
      /* la scène entière, image après image, jusqu'à la carte */
      for(let i=0;i<120&&!await vu('#ov');i++)await avance(pg,250);
      for(let i=0;i<3;i++)if(await vu('#ov')&&!derniere){await clic('#go');await avance(pg,400)}}
    catch(e){errs.add(ou+' : '+e.message.split('\n')[0]+(process.env.PILE?'\n'+e.stack:''))}}
  console.log(CH,d,F.fins.length,'fins jouées');await ctx.close()}

(async()=>{if(!/^ch\d$/.test(CH||'')){console.log('voir l\'en-tête de tests/contres.js');process.exit(2)}
  const b=await launch(),t0=Date.now();
  for(const d of D){await (PHASES[CH]?phases:sorts)(b,d);if(veut('fins'))await fins(b,d)}
  await b.close();console.log(CH,Math.round((Date.now()-t0)/1000),'s');console.log('errs',JSON.stringify([...errs],null,1));process.exit(errs.size?1:0)})();
