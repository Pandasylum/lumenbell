// Chapitre VI d'une traite, comme un joueur neuf, en temps simulé : node tests/ch6-parcours.js [easy|normal|hard ...]   Sortie attendue : errs []
// Menu, intro, trois phases avec entrées, passages et fins, choix, fin, retour au menu : un robot joue au bouton de combat et suit les cartes.
// En Facile et en Normal il ne fait rien au choix (sceller) ; en Difficile il prend la lanterne (sacrifier).
// Un échec : une étape manquante ou dans le désordre, un PV perdu, un mauvais choix gardé, une erreur de script.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
/* le texte des phases II et III suit la carte de fin, dans la même étape */const ETAPES=['intro','card 1.0','intro 1.0 entree','play 1.0','ko 1.0 fin','card 1.0 fin','intro 2.0 entree','play 2.0','ko 2.0 passage1','play 2.1','ko 2.1 fin','card 2.1 fin',
  'intro 3.0 entree','play 3.0','ko 3.0 passage1','play 3.1','ko 3.1 passage2','play 3.2','ko 3.2 fin','card 3.2 fin','depart 3.2 fin','outro','menu'];
/* quatre secondes de jeu, image par image */
const PAS=async prend=>{const Z=window.__lbTest.chap,F6=Z.FILM,J=window.__rob=window.__rob||{t:0,et:[],ten:null,at:0,mp:-9,carte:0,film:0,perdus:0};
  for(let i=0;i<120&&J.et[J.et.length-1]!=='menu';i++){const S=Z.S(),F=S.f,gt=Z.gt(),outro=F6.outro.playing(),
      e=F6.intro.playing()?'intro':outro?'outro':S.mode==='menu'?(J.et.length?'menu':''):S.mode+' '+S.ph+'.'+(S.part||0)+(S.sc&&S.mode!=='play'?' '+S.sc.q:'');
    if(e&&e!==J.et[J.et.length-1])J.et.push(e);J.perdus=Math.max(J.perdus,S.hits||0);
    if(outro){J.film+=1/30;if(prend&&J.film>3&&!J.pris){J.pris=1;dispatchEvent(new KeyboardEvent('keydown',{key:' '}))}}
    else if(S.mode==='card'){if(++J.carte===45){J.carte=0;document.querySelector('#go').click()}}
    else if(S.mode==='play'&&F&&F.p){const t=gt-F.t0,g=J.ten;
      if(g){if(g.res||g.k!=='tenir'&&gt-J.at>.09||g.k==='tenir'&&g.rel&&t>=g.t-.12){Z.relache();J.ten=null}}
      else if(F.p.id!=='repos'&&!F.k){const q=F.G.find(g=>!g.res&&!(g.k==='ouv'&&!g.ouvert));
        if(q&&q.k==='mart'){if(t>=q.from&&gt-J.mp>.2){J.mp=gt;Z.appuie();Z.relache()}}
        else if(q&&S.pl.s==='ready'&&((q.k==='tap'||q.k==='saut')&&q.t-t<.1||q.k==='tenir'&&q.a-t<.1||q.k==='ouv'&&t>q.from+.25)){Z.appuie();J.ten=q;J.at=gt}}}
    await window.__avance(1000/30);J.t+=1/30}
  return{t:J.t,et:J.et,perdus:J.perdus,mode:Z.S().mode,choix:Z.LB.choixVharos()}};
(async()=>{const b=await launch();
  for(const d of D){const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message)});await pg.goto('file://'+path.resolve(__dirname,'../site/ch6/index.html'));await pg.evaluate(()=>window.__avance(500));
    /* le dessin coûte presque tout : une image sur quarante, assez pour voir une erreur */
    await pg.evaluate(d=>{const Z=window.__lbTest.chap,C=Z.C6;for(const [o,k] of [[C,'rendre'],[C.scene,'draw'],[C.films,'draw']]){const f=o[k];let i=0;o[k]=(...a)=>{if(i++%40===0)return f(...a)}}Z.commence(d,false)},d);
    let r;do r=await pg.evaluate(PAS,d==='hard');while(r.t<1500&&r.mode!=='dead'&&r.et[r.et.length-1]!=='menu');
    console.log(d,Math.round(r.t)+' s · coups subis',r.perdus,'· choix',r.choix);
    if(r.et.join()!==ETAPES.join())errs.push(d+' : étapes '+r.et.join(', '));if(r.perdus)errs.push(d+' : '+r.perdus+' coups subis');
    const v=d==='hard'?'sacrifier':'sceller';if(r.choix!==v)errs.push(d+' : choix '+r.choix+' au lieu de '+v);await ctx.close()}
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
