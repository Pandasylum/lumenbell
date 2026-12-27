// Chapitre VII, phase III, troisième partie (le final de l'Umbryn, puis le choix), en temps simulé : node tests/ch7-p3-final.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout passe les huit attaques sans perdre un PV, la jauge ne bouge pas, le Premier parle une fois, à la septième, après notre contre, et la fin qu'il garde est retenue (les trois fins, une par difficulté) ; 2. un joueur qui ne touche à rien perd un PV par essai jusqu'à la défaite, puis reprend en partie 3 en Facile, en partie 1 sinon.
// En Normal : 3. chaque geste raté, dans chaque attaque (un tenir de trois façons) : 1 PV, la même attaque revient, puis la réussir rend tous les PV ; le percer, lui, attend et ne se rate pas ; 4. l'arrivée depuis la partie 2 : pas de carte, PV rendus ; 5. menu puis retour ; 6. au format téléphone, aucune scène, ratés compris, ne redemande une toile déjà rendue (P3V, SOMMETF.passe), et leur poids reste sous MPX millions de pixels ; 7. le choix par de vrais gestes : à la souris (survoler, garder), au doigt (toucher une fin, puis garder), à la manette (garder A quand la fin s'allume), un appui trop court ne choisit rien ; 8. en Épreuve, le final se joue et mène au bilan, sans choix.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
const MPX=40;
const FIN={easy:'partager',normal:'briser',hard:'porter'};
/* dans la page. o : joue (sinon rien), rate [attaque, geste] raté une fois, choix (rang de la fin gardée), max (s), stop(x) vu à chaque pas */
function robot(){window.robot=async o=>{const Z=window.__lbTest.chap,S=()=>Z.S(),r={vues:[],rates:0,bas:9,perdus:0},t0=Z.gt(),A=Z.LB.audio,joueSon=A.play;r.voix=[];A.play=(n,q)=>{const x=S().p&&S().p.fx;if(n==='voix-c7-tenir')r.voix.push([x.k+1,x.rend,x.u>x.h+1].join());return joueSon.call(A,n,q)};let sc=null,deja=0,ra=false;
  while(Z.gt()-t0<(o.max||150)){await window.__avance(33);const s=S(),x=s.p&&s.p.fx;if(s.mode!=='play')break;if(!x||!x.sc)continue;r.bas=Math.min(r.bas,s.hp);
    if(x.rate&&!ra){r.rates++;deja=1}ra=!!x.rate;if(x.sc!==sc){sc=x.sc;if(!ra)r.vues.push(x.k+1)}
    if(x.choix){r.choix=1;const C=x.choix;if(o.choix==null)break;if(C.parti)break;const u=C.t-Z.P3C.T0,i=u<0?-1:Math.floor(u/Z.P3C.D)%3;if(C.fait==null&&i===o.choix&&!s.held&&u%Z.P3C.D>.5&&u%Z.P3C.D<2)Z.appuie();continue}
    if(o.stop!=null&&x.k>=o.stop)break;if(x.rate){if(s.held)Z.relache();continue}
    const g=Z.suivantP();if(!g||!o.joue){if(s.held)Z.relache();continue}const u=x.u,b=g.b;if(!deja&&o.rate&&o.rate[0]===x.k&&o.rate[1]===g.i){/* un tenir se rate de trois façons : rien, lâché en route, levé trop tard */
      if(o.cas==='tot'){if(!s.held&&!g.vu_&&u>g.ta-.25){g.vu_=1;Z.appuie()}else if(s.held&&u>(g.ta+g.tb)/2-.2)Z.relache()}else if(o.cas==='tard'&&!g.vu_&&u>g.ta+.4){g.vu_=1;Z.appuie()}continue}
    if(g.k==='mart'){if(u>=b.t&&Z.gt()-(g.vu_||0)>.2){g.vu_=Z.gt();Z.appuie();Z.relache()}}
    else if(g.k==='percer'){if(u>=b.t-.06){r.attend=(r.attend||0)+33;if(r.attend>(o.attend||300)){Z.appuie();Z.relache()}}}
    else if(g.k==='tenir'){const fin=g.vortex?b.t-.05:99;if(!s.held&&u>g.ta-.25&&u<fin)Z.appuie();else if(s.held&&u>=fin)Z.relache()}
    else if(g.app==null&&b.t-u<.1){Z.appuie();Z.relache()}}
  A.play=joueSon;const s=S();return Object.assign(r,{hp:s.hp,plein:s.hp===s.hpMax,mode:s.mode,hits:s.hits,jauge:s.bossHp===s.bossMax,part:s.part})}}
(async()=>{const b=await launch();
  const dit=(d,nom,r,ok)=>{if(!ok||process.env.TOUT)console.log(d,nom,typeof r==='string'?r:JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
  /* une page neuve : joue(o,k) reprend à l'attaque k, le robot suit o */
  const ouvre=async(d,tel)=>{const ctx=await b.newContext({viewport:{width:915,height:412},...tel?{deviceScaleFactor:2.75,isMobile:true,hasTouch:true}:{}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message+(process.env.PILE?e.stack:''))});await pg.goto('file://'+path.resolve(__dirname,'../site/ch7/index.html'));await pg.evaluate(()=>window.__avance(300));
    await pg.evaluate(robot);
    /* une image dessinée sur vingt, assez pour voir une erreur */
    await pg.evaluate(()=>{const Z=window.__lbTest.chap,saute=Z.LB.still.skip;let i=0;Z.LB.still.skip=(...a)=>i++%20!==0||saute.apply(Z.LB.still,a);
      window.va=async(d,k)=>{Z.commence(d,true);Z.entre(3,null,true,3);for(let i=0;i<400;i++){const p=Z.S().p;if(p.fx&&p.fx.sc&&Z.S().mode==='play')break;p.depart=k||0;await window.__avance(33)}}});
    const joue=async(o,k)=>{await pg.evaluate(([d,k])=>window.va(d,k),[d,k||0]);return pg.evaluate(o=>window.robot(o),o)};return{pg,joue,ferme:()=>ctx.close()}};
  const parfaite=async d=>{const {pg,joue,ferme}=await ouvre(d),r=await joue({joue:1,choix:['partager','briser','porter'].indexOf(FIN[d])});await pg.evaluate(()=>window.__avance(300));r.fin=await pg.evaluate(()=>{const L=window.__lbTest.chap.LB;return[L.store.get(L.key('fin'),''),L.store.get(L.key('end'),'')].join()});
    dit(d,'parfaite',r,r.vues.join('')==='12345678'&&r.bas===r.hp&&r.plein&&r.hits===0&&r.jauge&&r.choix===1&&r.voix.join(' ')==='7,true,true'&&r.fin===FIN[d]+',1');await ferme()};
  const defaite=async d=>{const {pg,joue,ferme}=await ouvre(d),r=await joue({max:200});await pg.evaluate(()=>window.__avance(8000));Object.assign(r,await pg.evaluate(async()=>{const Z=window.__lbTest.chap,apres=Z.S().mode;Z.reessaie();const s=Z.S();return{apres,reprise:[s.mode,s.ph,s.part,s.hp===s.hpMax].join(' ')}}));
    dit(d,'défaite',r,r.mode==='dead'&&r.vues.every(k=>k===1)&&r.apres==='card'&&r.reprise==='play 3 '+(d==='easy'?3:1)+' true');await ferme()};
  /* les ratés, une attaque sur deux par page */
  const GESTES=[['saut','mart'],['tap','saut','saut'],['tap','tap','tenir'],['tenir','mart'],['tap','saut','mart'],['saut','tap','mart'],['tap','tap','tenir'],['saut','tenir','mart','percer']];
  const rates=async reste=>{const d='normal',{joue,ferme}=await ouvre(d);
    for(const [k,L] of GESTES.entries())if(k%2===reste)for(const [i,n] of L.entries())for(const cas of n==='tenir'?['sans','tot','tard']:['']){const r=await joue(n==='percer'?{joue:1,attend:6000}:{joue:1,rate:[k,i],cas,stop:k+1,max:70},k);
      dit(d,`attaque ${k+1}, ${n} ${i+1} ${cas}`,r,n==='percer'?r.rates===0&&r.hits===0&&r.choix===1:r.rates===1&&r.hits===1&&r.vues.slice(0,2).join()===[k+1,k+1].join()&&(k<7?r.plein:r.choix===1))}
    await ferme()};
  const reste=async()=>{const d='normal',{pg,ferme}=await ouvre(d,1);let r;
    r=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;let n=0;const m=Z.LB.card.show;Z.LB.card.show=o=>{n++;return m.call(Z.LB.card,o)};await window.va('normal',0);Z.S().part=2;Z.S().hp=1;n=0;Z.passe3();for(let i=0;i<90&&Z.S().mode!=='play';i++)await window.__avance(33);Z.LB.card.show=m;const s=Z.S();return[s.mode,s.part,s.hp,n].join(' ')});dit(d,"l'arrivée",r,r==='play 3 4 0');
    r=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;await window.va('normal',2);await window.__avance(900);const k=Z.S().p.fx.k;Z.menu();await window.__avance(300);const rendu=!Z.C7F;Z.LB.menu.hide();Z.S().paused=false;await window.__avance(1500);const x=Z.S().p.fx;return[Z.S().mode,rendu,!!Z.C7F,k===2&&x.k===2&&x.n===Z.SOMMETF.n()].join(' ')});dit(d,'menu',r,r==='play true true true');
    r=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;await window.va('normal',0);Z.S().paused=true;const f=Z.C7F.FINAL,P=CanvasRenderingContext2D.prototype,T=Z.TOILES_F,garde=Object.fromEntries(['fill','stroke','fillRect','clip','fillText','strokeText','drawImage'].map(n=>[n,P[n]]));
        const vides=T.filter(e=>!e.width).length;let max=0;for(const n in garde)P[n]=()=>{};
        const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),R=[1,3,2,3,3,3,2,4];
        for(let k=0;k<9;k++){if(k<8)Z.SOMMETF.passe(k);for(const perdu of [0,1])for(let q=0;q<=(R[k]||0);q++){Object.assign(f.DIRECT,{tot:null,mal:null,n:null,perdu});const sc=k===8?f.A9:f.scene(f.A[k]('N',q,perdu),{d:'N',rate:q});for(let i=0;i<12;i++){const t=.05+(sc.len-.1)*i/11;g.setTransform(1,0,0,1,0,0);sc.f(g,t,t)}max=Math.max(max,T.reduce((s,e)=>s+e.width*e.height,0)/1e6)}}
        Object.assign(P,garde);return{vides:vides>=Object.keys(Z.P3V).length,perdues:T.perdues||0,max}});dit(d,'toiles rendues',r,r.vides&&!r.perdues&&r.max<MPX);await ferme()};
  /* le choix, par de vrais gestes. zone(i) : le milieu de la fin i, en pixels de l'écran */
  const gestes=async()=>{const d='normal',zone=(pg,i)=>pg.evaluate(i=>{const Z=window.__lbTest.chap,r=document.getElementById('c').getBoundingClientRect(),[x,y]=Z.P3C.zones[i];return[r.left+x*r.width/960,r.top+y*r.height/540]},i),
      va=(pg,ms)=>pg.evaluate(ms=>window.__avance(ms),ms),etat=pg=>pg.evaluate(()=>{const L=window.__lbTest.chap.LB,x=window.__lbTest.chap.S().p,C=x&&x.fx&&x.fx.choix;return[C&&C.fait!=null?'fait':'attend',L.store.get(L.key('fin'),'')].join(' ')}),
      vise=pg=>pg.evaluate(()=>{const Z=window.__lbTest.chap,C=Z.S().p.fx.choix;return C.t<Z.P3C.T0?-1:Math.floor((C.t-Z.P3C.T0)/Z.P3C.D)%3}),
      essai=async(nom,tel,i,f)=>{const {pg,joue,ferme}=await ouvre(d,tel),r=await joue({joue:1,max:70},7);await va(pg,900);const p=await zone(pg,i),L=await f(pg,p);await va(pg,1500);const fin=await etat(pg),veut=['partager','briser','porter'][i];dit(d,'choix '+nom,JSON.stringify([r.choix,...L,fin]),r.choix===1&&L.every(Boolean)&&fin==='fait '+veut);await ferme()};
    await Promise.all([
      essai('à la souris',0,2,async(pg,p)=>{await pg.mouse.move(p[0]-3,p[1]);await pg.mouse.move(...p);await va(pg,200);const sur=await vise(pg)===2;await pg.mouse.down();await va(pg,500);await pg.mouse.up();await va(pg,900);const court=await etat(pg)==='attend ';await pg.mouse.down();await va(pg,1800);await pg.mouse.up();return[sur,court]}),
      essai('au doigt',1,0,async(pg,p)=>{const T=await pg.context().newCDPSession(pg),doigt=(type)=>T.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:p[0],y:p[1]}]});let n=0;while(await vise(pg)!==1&&n++<150)await va(pg,100);const avant=n<150;await doigt('touchStart');await va(pg,120);await doigt('touchEnd');await va(pg,300);const appel=await vise(pg)===0&&await etat(pg)==='attend ';await doigt('touchStart');await va(pg,1800);await doigt('touchEnd');return[avant,appel]}),
      essai('à la manette',0,1,async pg=>{await pg.evaluate(()=>{const B=Array.from({length:17},()=>({pressed:false}));window.__pad=on=>{B[0].pressed=on};navigator.getGamepads=()=>[{buttons:B,axes:[0,0]}];window.dispatchEvent(new Event('gamepadconnected'))});let n=0;while(await vise(pg)!==1&&n++<150)await va(pg,100);await va(pg,600);await pg.evaluate(()=>window.__pad(true));await va(pg,1800);await pg.evaluate(()=>window.__pad(false));return[n<150]})])};
  const epreuve=async()=>{const d='tn',{pg,joue,ferme}=await ouvre(d),r=await joue({joue:1,max:90},6);await pg.evaluate(()=>window.__avance(3000));Object.assign(r,await pg.evaluate(()=>{const s=window.__lbTest.chap.S(),o=document.getElementById('ov');return{apres:s.mode,carte:(o?o.innerText:'').replace(/\s+/g,' ').slice(0,120)}}));
    dit(d,'épreuve',r,r.vues.join('')==='78'&&!r.choix&&r.hits===0&&r.apres==='card'&&/Trial|Épreuve/i.test(r.carte));await ferme()};
  await Promise.all(D.flatMap(d=>[parfaite(d),defaite(d),...d==='normal'?[rates(0),rates(1),reste(),gestes(),epreuve()]:[]]));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
