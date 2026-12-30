// Chapitre V d'une traite, comme un joueur neuf, en temps simulé : node tests/ch5-parcours.js [easy|normal|hard ...] [--images dossier]   Sortie attendue : errs []
// Menu, intro, trois phases avec leurs entrées et leurs fins, passage de la phase III, fin, retour au menu : un robot ne touche qu'aux boutons affichés et au bouton de combat.
// Un échec : une étape manquante ou dans le désordre, un PV perdu, une image noire hors d'un fondu (plus de 2 s), une erreur de script.
// --images : une vue avant, au milieu et après chaque raccord, à regarder à l'œil.
const fs=require('fs'),path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const A=process.argv.slice(2),iI=A.indexOf('--images'),DOS=iI<0?null:A.splice(iI,2)[1],D=A.length?A:['easy','normal','hard'],errs=[];
/* le texte des phases II et III suit la carte de fin, dans la même étape */const ETAPES=['intro','p1 carte','p1 entrée','p1 combat','p1 fin','p1 terminée','p2 entrée','p2 combat','p2 fin','p2 terminée','p3 entrée','p3 combat','p3 passage','p3 combat 2','p3 fin','p3 terminée','fin','menu'];
/* une seconde de jeu, image par image ; rend l'étape où l'on est */
const SECONDE=async()=>{const Z=window.__lbTest.chap,R=window.__rob=window.__rob||{tenu:null,vus:new Set()},vu=s=>{const e=document.querySelector(s);return!!e&&e.offsetParent!==null&&!e.disabled};
  for(let i=0;i<30;i++){const S=Z.S(),gt=Z.gt(),P=S.ph&&S.mode==='play'&&Z.phase(S.ph),T=P&&P.T;
    if(T){if(R.tenu){const q=R.tenu,v=q.vortex?gt>=q.b-.06:q.k==='tenir'?gt>=q.b+.03:gt-S.pressT>.08;if(v||q.res==='rate'){Z.relache();R.tenu=null}}
      else if(P.ouverte()){if(gt-T.t0>T.C.ouv.op+.15){Z.appuie();Z.relache()}}
      else{const q=T.L.find(q=>!q.res&&q.k!=='rien');if(q&&S.pl.s==='ready'&&q.a-gt<=(q.k==='tenir'?.3:.08)&&!R.vus.has(q)){R.vus.add(q);Z.appuie();R.tenu=q}}}
    await window.__avance(1000/30)}
  const S=Z.S(),cine=document.getElementById('cine'),film=cine&&!cine.hidden,c=document.getElementById(film?'cineC':'c');
  const k=window.__vue=window.__vue||Object.assign(document.createElement('canvas'),{width:32,height:18}),x=k.getContext('2d',{willReadFrequently:true});x.clearRect(0,0,32,18);x.drawImage(c,0,0,32,18);const d=x.getImageData(0,0,32,18).data;let l=0;for(let i=0;i<d.length;i+=4)l=Math.max(l,d[i]+d[i+1]+d[i+2]);
  return{texte:vu('.fondt')||!!(document.querySelector('.fondt')||{hidden:true}).hidden===false/* son fond couvre l'arène */,film,menu:vu('#menu'),carte:vu('#go'),mode:S.mode,ph:S.ph,part:S.part,hp:S.hp,perdus:S.hits||0,boss:S.bossHp,clair:l,titre:(document.getElementById('cineCap')||{}).textContent}};
(async()=>{const b=await launch();if(DOS)fs.mkdirSync(DOS,{recursive:true});
  for(const d of D){const ctx=await b.newContext({viewport:{width:915,height:412},hasTouch:true});await horloge(ctx,30);await leger(ctx,{calques:!!DOS});await ctx.addInitScript(()=>{window.__lbTest={};localStorage.setItem('lb-lang','fr')});
    const pg=await ctx.newPage();pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message)});await pg.goto('file://'+path.resolve(__dirname,'../site/ch5/index.html'));await pg.evaluate(()=>window.__avance(1500));
    const clic=s=>pg.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.disabled&&e.offsetParent!==null){e.click();return true}return false},s),vue=async n=>{if(DOS)await pg.screenshot({path:path.join(DOS,d+'-'+n.replace(/[^a-z0-9é-]/gi,'_')+'.jpg'),type:'jpeg',quality:70})};
    await vue('00-menu');if(!await clic('#menu [data-diff='+d+']'))errs.push(d+' : bouton de difficulté absent');await clic('#mphP [data-ph="1"]');
    const faites=[],temps={};let avant='',noir=0,perdus=0,t=0,vuFin=false;
    for(;t<1500;t++){const r=await pg.evaluate(SECONDE),p='p'+r.ph+' ';
      let e=r.film?(vuFin||faites.includes('p3 terminée')?'fin':'intro'):r.menu?'menu':r.mode==='intro'?p+'entrée':r.mode==='card'||r.carte?p+(faites.includes(p+'fin')?'terminée':'carte'):r.mode==='play'?p+'combat'+(r.part===2?' 2':''):r.mode==='ko'?p+(r.ph===3&&r.part!==2?'passage':'fin'):r.mode;
      if(e==='menu'&&!faites.length)continue;if(r.mode==='dead'){errs.push(d+' : battu, '+e);break}
      if(e!==avant){faites.push(e);temps[e]=0;avant=e;noir=0}temps[e]++;perdus=Math.max(perdus,r.perdus);noir=r.clair<24&&!r.texte?noir+1:0;if(noir===3)errs.push(d+' : image noire, '+e);
      if(temps[e]===1||temps[e]===3||/entrée|fin|intro|passage/.test(e)&&temps[e]%3===0)await vue(String(t).padStart(4,'0')+'-'+e);
      if(e==='menu')break;if(r.carte&&temps[e]>=3)await clic('#go')}
    console.log(d,t+' s',Object.entries(temps).map(([k,v])=>k+' '+v).join(' | '),'· coups subis',perdus);
    if(faites.join()!==ETAPES.join())errs.push(d+' : étapes '+faites.join(', '));if(perdus)errs.push(d+' : '+perdus+' coups subis');await ctx.close()}
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
