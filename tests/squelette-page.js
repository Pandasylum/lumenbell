// Partie « navigateur » de tests/squelette.js : ouvre un chapitre tel qu'il est livré, en téléphone paysage, et mesure ce qui se mesure.
// Rien n'est ajouté au jeu : la page livrée est recopiée dans build/out/squelette/, où LB est seulement rendu lisible du dehors.
const fs=require('fs'),path=require('path');const {horloge,avance,attends}=require('./horloge');
const ROOT=path.resolve(__dirname,'..');
const TEL={viewport:{width:915,height:412},isMobile:true,hasTouch:true,deviceScaleFactor:2,locale:'fr-FR'};   // téléphone de référence de la refonte (2026-12-21-refonte-da.md)
const HZ=30,T={combat:9000,cine:2000,images:12,pas:120,charge:1500};   // ms simulées de combat, pas de lecture d'une cinématique, images chronométrées ; ms réelles pour charger les sons

/* posé avant la page */
function espion(){
  const vrai=performance.now.bind(performance),P=CanvasRenderingContext2D.prototype,O={};
  /* même partie à chaque lancement : une suite de tirages par fonction qui tire (son nom : ni la machine ni un ajout de lignes ne la change). Un tirage qui dépend d'un son déjà chargé ou non (hauteur d'un bruitage) ne décale pas ceux du combat */
  const suites=new Map();Math.random=()=>{const n=Error.stackTraceLimit;Error.stackTraceLimit=2;const ou=(/at (?:async )?([\w$.]+) \(/.exec(new Error().stack.split('\n')[2])||[])[1]||'';Error.stackTraceLimit=n;
    let s=suites.get(ou);if(s==null){s=7;for(let i=0;i<ou.length;i++)s=s*31+ou.charCodeAt(i)|0}s=s+0x6D2B79F5|0;suites.set(ou,s);
    let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const M=window.__sq={peindre:true,compte:false,px:0,copies:0,traces:0,img:0,synth:{},pieds:[],LB:null};
  /* à l'écran, on compte tout mais on ne peint que les images regardées ; les calques hors écran sont toujours peints */
  const surface=(img,a)=>{let w,h;if(a.length>=8||a.length===4){w=a[a.length-2];h=a[a.length-1]}else{w=img.width;h=img.height}return Math.abs(w*h)};   // en unités du dessin (960 × 540), comme tests/draw-cost.js : ne dépend pas de l'écran
  for(const f of ['fill','stroke','fillRect','strokeRect','drawImage']){O[f]=P[f];P[f]=function(...a){
    if(M.compte){if(f==='drawImage'){M.px+=surface(a[0],a.slice(1));M.copies++}else M.traces++}
    if(M.peindre||!this.canvas.isConnected||(f==='drawImage'&&a[0].tagName==='CANVAS'&&!(a[0].width&&a[0].height)))return O[f].apply(this,a)}}
  /* calques vivants */
  const vus=new Set(),ce=document.createElement.bind(document);
  document.createElement=(t,...a)=>{const e=ce(t,...a);if(String(t).toLowerCase()==='canvas')vus.add(new WeakRef(e));return e};
  M.calques=()=>{let mo=0;for(const r of vus){const c=r.deref();if(!c)vus.delete(r);else if(!c.isConnected&&!c.cuis)mo+=c.width*c.height*4/1048576}return mo};   /* cuis : calque pas encore cuit, sans pixels ; le lire le cuirait */
  /* sons fabriqués : oscillateur, ou bruit (tampon rempli par le code et non décodé d'un fichier) */
  const deco=new WeakSet(),B=BaseAudioContext.prototype,d=B.decodeAudioData;
  B.decodeAudioData=function(buf,ok,ko){return d.call(this,buf,b=>{deco.add(b);ok&&ok(b)},ko)};
  const qui=()=>(new Error().stack||'').split('\n').slice(3).map(s=>(s.match(/at (?:Object\.)?([\w$.]+) \(/)||[])[1]).filter(Boolean).slice(0,3).join(' < ');
  const note=k=>{const n=k+' · '+qui();M.synth[n]=(M.synth[n]||0)+1};
  const os=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(...a){note('oscillateur');return os.apply(this,a)};
  const st=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){if(this.buffer&&this.buffer.length>1&&!deco.has(this.buffer))note('bruit');return st.apply(this,a)};
  /* pieds du Veilleur et échelle de son dessin (jambes = 50 unités), en pixels de l'écran, à chaque dessin direct sur un canvas visible */
  window.__mkLB=()=>{const LB={};M.LB=LB;let f=null;
    Object.defineProperty(LB,'drawWatcher',{enumerable:true,configurable:true,get:()=>f,set(v){f=function(c,x,y,...r){
      if(c.canvas.isConnected&&M.note&&c.globalAlpha>.3){const m=c.getTransform(),b=c.canvas.getBoundingClientRect(),k=b.width/c.canvas.width;M.pieds.push([b.left+(m.a*x+m.c*y+m.e)*k,b.top+(m.b*x+m.d*y+m.f)*k,Math.hypot(m.a,m.b)*k])}
      return v.call(this,c,x,y,...r)}}});return LB};
  /* image moyenne : clarté, part de couleurs criardes, part de tons chauds */
  M.palette=()=>{let best=null,A=0;for(const c of document.querySelectorAll('canvas')){const r=c.getBoundingClientRect(),s=r.width*r.height;if(c.width>1&&c.offsetParent!==null&&(s>A||c.id==='cineC')){best=c;A=c.id==='cineC'?1e9:s}}
    if(!best)return null;const t=ce('canvas');t.width=96;t.height=54;const x=t.getContext('2d',{willReadFrequently:true});O.drawImage.call(x,best,0,0,96,54);const q=x.getImageData(0,0,96,54).data;
    let L=0,cri=0,ch=0,n=0;for(let i=0;i<q.length;i+=4){const [r,g,b]=[q[i],q[i+1],q[i+2]],mx=Math.max(r,g,b),mn=Math.min(r,g,b),s=mx?(mx-mn)/mx:0;n++;L+=.2126*r+.7152*g+.0722*b;if(s>.65&&mx>150)cri++;if(r>b*1.35&&r>70&&s>.3)ch++}
    return{clarte:L/n/2.55,criard:cri/n*100,chaud:ch/n*100}};
  /* temps d'une image, peinture comprise (lire un pixel oblige à finir de peindre) */
  M.chrono=async n=>{const t=[];M.peindre=true;const cs=[...document.querySelectorAll('canvas')].filter(c=>c.width>1&&c.offsetParent!==null);
    for(let i=0;i<n;i++){const a=vrai();await window.__avance(1000/30);for(const c of cs){const x=c.getContext('2d');x&&x.getImageData(0,0,1,1)}t.push(vrai()-a)}
    M.peindre=false;t.sort((a,b)=>a-b);return t[n>>1]};
}

function copie(html,id){const d=path.join(ROOT,'build/out/squelette',id),src=path.dirname(html);fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});
  const s=fs.readFileSync(html,'utf8'),n=s.split('const LB={};').length-1;if(n!==1)throw new Error(html+' : « const LB={}; » attendu une fois, vu '+n);
  fs.writeFileSync(path.join(d,'index.html'),require('./ch2-lib').absolu(s).replace('const LB={};','const LB=window.__mkLB();window.__dedans=c=>eval(c);'));
  if(fs.existsSync(path.join(src,'sounds')))fs.symlinkSync(path.join(src,'sounds'),path.join(d,'sounds'));if(fs.existsSync(path.join(src,'images')))fs.symlinkSync(path.join(src,'images'),path.join(d,'images'));return path.join(d,'index.html')}

/* ---------- fins et changements de phase : comment y mener chaque chapitre ----------
   Une ligne par scène : [drapeau lb-chN-cine-<k>, phase, ce qui abat le boss (ou change de partie), dernière, ms avant que la scène parte]. Le code est lancé dans le chapitre (__dedans : la copie
   de mesure le rend accessible). « dernière » : en Épreuve, le tableau de fin suit. Un chapitre neuf ajoute les siennes : sans elles, « scenes » échoue. */
const FINS={
  ch1:{vie:'(R||Q||G).php=99',va:n=>`entrePhase(${n})`,fins:[['p1out',1,'startFinal()'],['p2out',2,'qFinal()',false,4600],['p3out',3,'startFinale()',true]]},
  ch2:{vie:'S.hp=99',attente:3300,va:n=>`enterPhase(ORDER[${n}-1],{first:true})`,fins:[['2out',1,'S.bossHp=1;damageBoss(1)'],['1out',2,'S.bossHp=1;damageBoss(1)'],['3p2',3,'S.bossHp=1;damageBoss(1)'],['3out',0,'S.bossHp=1;damageBoss(1)',true]]},
  ch3:{vie:'S.hp=99',va:n=>`enterPhase(${n},{first:true})`,fins:[['p1out',1,'S.bossHp=1;damage(1)'],['p2out',2,'S.bossHp=1;damage(1)'],['p3trans',3,'S.cnt={t0:gt};S.bossHp=1;damage(1)'],['p3out',0,'S.cnt={t0:gt};S.bossHp=1;damage(1)',true]]},
  ch4:{vie:'S.hp=99',va:n=>`entre(${n})`,fins:[['p1out',1,'tombe()'],['p2out',2,'tombe()'],['p3naissance',3,"passage3('naissance')"],['p3lune',0,"passage3('lune')"],['p3out',0,'G3().sg.contre={t:0,th:0};S.bossHp=1;frappe3()'.replace('G3()','S.g3'),true]]},
  ch5:{vie:'S.hp=99',va:n=>`entre(${n})`,fins:[['p1out',1,'S.bossHp=0;gagne()'],['p2out',2,'S.bossHp=0;gagne()'],['p3mid',3,'S.jeu.T=S.jeu.T||{p:pU1()};passe3()'],['p3out',0,'S.bossHp=0;gagne()',true]]},
  ch6:{vie:'S.hp=99',va:n=>`entre(${n})`,fins:[['p1out',1,'tombe()'],['p2mid1',2,'tombe()'],['p2out',2,"partie(1);plan('repos',0);tombe()"],['p3mid1',3,'tombe()'],['p3mid2',3,"partie(1);plan('repos',0);tombe()"],['p3out',3,"partie(2);plan('repos',0);tombe()",true]]},
  ch7:{vie:'S.hp=99',charge:1200,pret:'S.ph<2||lieuP().pret()',va:n=>`entre(${Math.floor(n)},null,false,${n%1?2:1});if(${n}===1)salle(5)`/* la sixième salle : son géant est le dernier ; 3.5 : la deuxième partie de la phase III ; la troisième finit sur le choix, sans scène (tests/ch7-p3-final.js) */,fins:[['p1out',1,"S.bossHp=1;{const p=S.m.p,g=p.m.per[p.m.per.length-1];p.m.g.forEach(h=>h.res='ok');g.op=p.m.op=heureM()-p.t;perce7(g,g.op)}",false,3400],['p2out',2,'S.bossHp=1;frappeP({n:1})'],['p3mid1',3,'S.bossHp=1;frappeP({n:1})'],['p3mid2',3.5,'S.bossHp=1;frappeP({n:1})']]},
  ch9:{vie:'S.hp=99',va:n=>`entre(${n})`,fins:[['p1out',1,'tombe()'],['p2out',2,'tombe()'],['p3out',3,'tombe()',true]]}};
/* ce qui se passe avant le dernier coup, dit au jeu quand on saute droit à la fin */
const AVANT={/* ce qui casse à la chute se prépare pendant la charge du dernier contre */ch3:()=>'LIEU.avance()',/* sa première rage passée, l'ultime en cours : la salle et le boss sont déjà ceux de la scène */ch5:k=>({p1out:'S.etat5={rage1:true}',p2out:'S.casse2=1;S.blesse=1;S.etat5={rage1:true}',p3mid:'S.etat5={rage1a:true}',p3out:'Object.assign(S.etat5,{rage1b:true})'})[k]+';S.bossHp=LB.BOSS_RULES.finalHp',ch4:()=>'S.bossHp=2',ch6:k=>'PLANS.avance(S.ph,SC[S.ph].'+(/out/.test(k)?'fin':'passages['+(k.slice(-1)-1)+']')+')'};
/* le combat retenu à la fin de l'entrée, puis lâché au quart de seconde suivant : une carte séparait les deux quand Kevin a validé les images de tests/references et quand les mesures ont été prises (elle se lit maintenant avant l'entrée). Même instant, mêmes images, mêmes mesures */
const ENTREE={ch1:{tient:'window.__fin=0;{const a=finEntree1,b=finEntree2,c=finEntree3,t=f=>()=>{f();paused=true;window.__fin=1};finEntree1=t(a);finEntree2=t(b);finEntree3=t(c)}',fini:'window.__fin',part:'paused=false'},
  ch2:{tient:"window.__fin=0;{const b=beginPlay;beginPlay=()=>{S.mode='card';window.__fin=b}}",fini:'window.__fin',part:'window.__fin()'},
  ch3:{avant:40/* la phase partait une image après le clic */,tient:"window.__fin=0;{const b=beginPlay;beginPlay=()=>{S.mode='card';window.__fin=b}}",fini:'window.__fin',part:'window.__fin()'},
  ch4:{tient:"window.__fin=0;{const b=combat;combat=()=>{S.mode='card';window.__fin=b}}",fini:'window.__fin',part:'window.__fin()'}};
/* le tirage des combos imposé à une scène de mesure : les sorts que jouait cette fenêtre avant le tirage commun (docs/decisions/2026-12-28-regles-communes.md). On compare ainsi les mêmes sorts,
   limites et marges inchangées ; un combo plus lourd tiré en jeu n'est mesuré par aucun test. */
const TIRAGE={ch4:{phase2:[['e'],['t'],['v']]},ch5:{phase1:[['chaine'],['baton'],['rassemblee','baton']]}};
const moy=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
/* mesure un chapitre : {menu,phase1,phase2,phase3,intro,outro} -> {mpx,copies,traces,calques,ms,clarte,criard,chaud,synth,legendes} ; errs = erreurs de script */
async function mesure(b,html,id,seules){
  const page=copie(html,id),R={},errs=[];
  const ouvre=async()=>{const ctx=await b.newContext(TEL);await ctx.addInitScript(id=>{localStorage.setItem('lb-lang','fr');for(const [k,v] of [['unl','3'],['intro','1'],['end','1'],['cine-p1in','1'],['cine-p2in','1'],['cine-p3in','1']])localStorage.setItem('lb-'+id+'-'+k,v);localStorage.setItem('db-unl','3')},id);
    await ctx.addInitScript(espion);await horloge(ctx,HZ);const pg=await ctx.newPage(),cdp=await ctx.newCDPSession(pg);pg.on('pageerror',e=>errs.push(e.message+(process.env.PILE?'\n'+e.stack:'')));
    await pg.goto('file://'+page);await avance(pg,400);await pg.keyboard.press('Shift');return{ctx,pg,cdp}};
  const clic=(pg,s)=>pg.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.disabled&&!e.hidden&&e.offsetParent!==null){e.click();return true}return false},s);
  const debut=pg=>pg.evaluate(()=>{const M=__sq;M.px=M.copies=M.traces=0;M.synth={};M.pieds=[];M.compte=true;M.peindre=false});
  const fin=async({pg,cdp},n,pal,ms)=>{const r=await pg.evaluate(()=>{const M=__sq;M.compte=false;return{px:M.px,copies:M.copies,traces:M.traces,synth:M.synth}});
    await cdp.send('HeapProfiler.collectGarbage');const p=pal.filter(Boolean);
    return{mpx:r.px/n/1e6,copies:r.copies/n,traces:r.traces/n,calques:await pg.evaluate(()=>__sq.calques()),ms,clarte:moy(p.map(x=>x.clarte)),criard:moy(p.map(x=>x.criard)),chaud:moy(p.map(x=>x.chaud)),synth:r.synth}};
  const vue=async pg=>{await pg.evaluate(()=>{__sq.peindre=true;__sq.compte=false});await avance(pg,34);const v=await pg.evaluate(()=>{__sq.peindre=false;__sq.compte=true;return __sq.palette()});return v};
  const scenes={
    async menu(o){await o.pg.waitForTimeout(T.charge);await avance(o.pg,1500);const ms=await o.pg.evaluate(n=>__sq.chrono(n),T.images);await debut(o.pg);const pal=[];for(let i=0;i<4;i++){await avance(o.pg,500);pal.push(await vue(o.pg))}return fin(o,2*HZ,pal,ms)},
    ...Object.fromEntries([1,2,3].map(ph=>['phase'+ph,async o=>{const {pg}=o;
      const tient=async()=>{if(ENTREE[id])await pg.evaluate(t=>{__dedans(t)},ENTREE[id].tient)};if(ph===1)await tient();
      await clic(pg,'#menu [data-diff=normal]');await pg.evaluate(()=>{__sq.LB.fondTexte.manual=true});await clic(pg,'#mphP [data-ph="1"]');await clic(pg,'#go');await avance(pg,300);
      if(ph>1)await tient();
      if(ph>1){await clic(pg,'#phases button[data-ph="'+ph+'"]');await clic(pg,'#go');await avance(pg,200)}
      const tirage=(TIRAGE[id]||{})['phase'+ph];
      if(tirage)await pg.evaluate(T=>{const C=__sq.LB.combo,v=C.suite;C.suite=(...a)=>T.length?T.shift():v.apply(C,a)},tirage);
      /* la scène passée, ou attendue si elle ne se passe pas : le combat a la main quand plus rien ne la couvre */const E=ENTREE[id];let go=false;for(let i=0;i<400&&!go;i++){
        if(E&&await pg.evaluate(E=>{const v=__dedans(E.fini);if(v)__dedans(E.part);return!!v},E))go=true;else{await clic(pg,'#cineSkip');await clic(pg,'#skip');await avance(pg,250);if(!E)go=!await pg.evaluate(MASQUE)&&!await clic(pg,'#go')}}
      if(!go)throw new Error('le combat ne démarre pas');
      /* l'image du combat a les proportions de l'arène dès l'ouverture, sans attendre un resize (vraie largeur du canvas, celle que LB.ailes cache au chapitre) */
      const et=await pg.evaluate(()=>{const c=document.getElementById('c'),l=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'width').get.call(c);return c.offsetWidth/c.offsetHeight/(l/c.height)});
      if(Math.abs(et-1)>.02)errs.push('phase'+ph+' : image étirée à '+Math.round(et*100)+' % en largeur');
      await pg.waitForTimeout(T.charge);await avance(pg,1500);const ms=await pg.evaluate(n=>__sq.chrono(n),T.images);await debut(pg);const pal=[],t0=T.combat/6;
      for(let i=0;i<6;i++){for(let t=0;t<t0;t+=500){await pg.keyboard.down('Space');await avance(pg,T.pas);await pg.keyboard.up('Space');await avance(pg,500-T.pas)}pal.push(await vue(pg))}
      return fin(o,T.combat*HZ/1000,pal,ms)}])),
    ...Object.fromEntries(['intro','outro'].map(k=>[k,async o=>{const {pg}=o;await pg.waitForTimeout(400);
      if(!await clic(pg,'#'+k+'Btn'))throw new Error('bouton ▶ '+k+' absent du menu');
      const joue=()=>pg.evaluate(()=>{const c=document.getElementById('cine');return!!c&&!c.hidden});
      await pg.waitForTimeout(T.charge);/* préparé derrière la lanterne (LB.fondTexte.film), le film s'ouvre quand ses images sont là */for(let i=0;i<150&&!await joue();i++){await avance(pg,100);await pg.waitForTimeout(50)}if(!await joue())throw new Error('le film '+k+' ne s\'ouvre pas');
      await avance(pg,100);const ms=await pg.evaluate(n=>__sq.chrono(n),T.images);await debut(pg);const pal=[],leg={};let n=0,plan=-1,dit=null;
      while(await joue()&&n<240){await avance(pg,T.cine-100);await pg.evaluate(()=>{__sq.pieds=[];__sq.note=true});await avance(pg,100);
        const l=await pg.evaluate(()=>{__sq.note=false;const p=document.getElementById('cineCap'),m=[...p.querySelectorAll('i')];if(!m.length||+p.style.opacity<.3)return{txt:p.textContent,sur:null};
          const r=m.map(e=>e.getBoundingClientRect()),g={l:Math.min(...r.map(x=>x.left)),r:Math.max(...r.map(x=>x.right)),t:Math.min(...r.map(x=>x.top)),b:Math.max(...r.map(x=>x.bottom))};
          return{txt:p.textContent,sur:Math.max(0,...__sq.pieds.filter(([x])=>x>g.l-8&&x<g.r+8).map(([x,y,k])=>Math.min(y,g.b)-Math.max(y-50*k,g.t)))}});
        if(l.txt!==dit){dit=l.txt;if(dit)plan++}
        if(l.sur>4)leg['légende '+(plan+1)]=Math.max(leg['légende '+(plan+1)]||0,Math.round(l.sur));
        if(n%2===1)pal.push(await vue(pg));n++}
      const r=await fin(o,Math.max(1,n*T.cine*HZ/1000),pal,ms);r.legendes=leg;return r}]))};
  if(!seules||!seules.length||seules.includes('scenes'))errs.push(...await regles(b,page),...await regles_fin(b,page,id));
  for(const [k,f] of Object.entries(scenes)){if(seules&&seules.length&&!seules.includes(k))continue;const o=await ouvre();const t=Date.now();try{R[k]=await f(o);R[k].s=(Date.now()-t)/1000}catch(e){errs.push(k+' : '+e.message.split('\n')[0])}await o.ctx.close()}
  return{R,errs:[...new Set(errs)]}}

const MASQUE=()=>document.documentElement.classList.contains('lb-scene');
/* le temps réel laisse arriver les images du fond */
const texte=pg=>require('./lis')(pg,async ms=>{await avance(pg,ms);await pg.waitForTimeout(20)});
/* la règle des scènes de phase (LB.scene), jouée dans le chapitre livré : le texte, puis la scène, la 1re fois sans « Passer » ; ensuite « Passer » mène droit au combat ; en Épreuve ni texte ni scène */
async function regles(b,page){const errs=[],CAS={'1re fois':[0,['normal']],'déjà vue':[1,['normal']],'Épreuve':[1,['trial','tn']]};
  for(const [nom,[vue,boutons]] of Object.entries(CAS)){const ctx=await b.newContext(TEL);
    await ctx.addInitScript(vue=>{for(const n of [1,2,3,4,5,6,7,8,9])for(const k of ['intro','unl'].concat(vue?['cine-p1in','cine-2in']:[]))localStorage.setItem('lb-ch'+n+'-'+k,k==='unl'?'3':'1')},vue);
    await ctx.addInitScript(espion);await horloge(ctx,HZ);const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push('scènes, '+nom+' : '+e.message));
    await pg.goto('file://'+page);await avance(pg,400);await pg.evaluate(()=>{__sq.peindre=false});
    const vu=s=>pg.evaluate(s=>{const e=document.querySelector(s);return!!e&&!e.hidden&&e.getClientRects().length>0},s),dit=(ok,m)=>{if(!ok)errs.push('scènes, '+nom+' : '+m)};
    for(const d of boutons){await pg.evaluate(d=>{document.querySelector('#menu [data-diff='+d+']').click();if(d==='normal')document.querySelector('#mphP [data-ph="1"]').click()},d);await avance(pg,300)}
    const lu=await texte(pg);dit(lu===(nom!=='Épreuve'),lu?'un texte en Épreuve':'le texte de la phase ne vient pas avant sa scène');if(/ch7.index/.test(page))await pg.waitForTimeout(FINS.ch7.charge);await avance(pg,600);const passer=await vu('#skip'),carte=await vu('#ov'),masque=()=>pg.evaluate(MASQUE);
    if(nom==='1re fois'){dit(await masque(),'interface affichée pendant la scène d\'entrée');dit(!carte,'une carte sur la scène d\'entrée');dit(!passer,'« Passer » montré avant que la scène ait été vue')}
    else if(nom==='Épreuve'){dit(!await masque(),'interface masquée en Épreuve');dit(!carte,'une carte en Épreuve');dit(!passer,'« Passer » en Épreuve : une scène s\'y joue');dit(await pg.evaluate(()=>__dedans("(typeof S==='undefined'?R||Q||G:S).mode"))==='play','l\'entrée se joue en Épreuve')}
    else{dit(passer,'pas de « Passer » sur une scène déjà vue');if(passer){const clic=s=>pg.evaluate(s=>document.querySelector(s).click(),s);
      /* pause pendant la scène, puis « Passer » : une seule fenêtre à la fois */
      await pg.keyboard.press('p');await avance(pg,100);await clic('#skip');await avance(pg,300);dit(!await vu('#skip')&&!await vu('#ov'),'« Passer » ne mène pas droit au combat');dit(!await vu('#pause'),'la pause reste ouverte sur le combat');dit(!await masque(),'interface encore masquée après la scène');
      /* menu ouvert en combat, fenêtre quittée : pas de pause sous le menu */
      await avance(pg,900);await clic('#menuBtn');await avance(pg,200);await pg.evaluate(()=>window.dispatchEvent(new Event('blur')));await avance(pg,100);dit(!await vu('#pause'),'la pause s\'ouvre sous le menu');
      /* « Réessayer » de la pause ouverte pendant une scène : le combat qui suit garde ses barres */
      await clic('#menu [data-diff=normal]');await clic('#mphP [data-ph="1"]');await texte(pg);await avance(pg,600);await pg.keyboard.press('p');await avance(pg,100);if(await vu('#pause')){await clic('#pRetry');await avance(pg,1500);dit(!await masque(),'interface masquée pendant le combat après « Réessayer »')}}}
    await ctx.close()}
  return errs}

/* chaque fin et chaque changement : la 1re fois sans « Passer » ; déjà vu, « Passer » ; en Épreuve, rien ne se joue */
async function regles_fin(b,page,id){const F=FINS[id];if(!F)return['scènes : aucune fin de phase décrite pour '+id+' (FINS, tests/squelette-page.js)'];
  const errs=[];
  for(const [nom,vue,boutons] of [['1re fois',0,['normal']],['déjà vue',1,['normal']],['Épreuve',1,['trial','tn']]]){const ctx=await b.newContext(TEL);
    await ctx.addInitScript(([id,cles])=>{localStorage.setItem('lb-'+id+'-intro','1');localStorage.setItem('lb-'+id+'-outro','1');localStorage.setItem('lb-'+id+'-unl','3');for(const k of cles)localStorage.setItem('lb-'+id+'-cine-'+k,'1')},
      [id,['p1in','p2in','p3in','1in','2in','3in'].concat(vue?F.fins.map(x=>x[0]):[])]);
    await ctx.addInitScript(espion);await horloge(ctx,HZ);const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push('fins, '+nom+' : '+(process.env.PILE?e.stack:e.message)));
    await pg.goto('file://'+page);await avance(pg,400);await pg.evaluate(()=>{__sq.peindre=false});
    const vu=s=>pg.evaluate(s=>{const e=document.querySelector(s);return!!e&&!e.hidden&&e.getClientRects().length>0},s),clic=s=>pg.evaluate(s=>document.querySelector(s).click(),s),dedans=c=>pg.evaluate(c=>__dedans(c),c);
    for(const d of boutons){await clic('#menu [data-diff='+d+']');if(d==='normal')await clic('#mphP [data-ph="1"]');await avance(pg,300)}
    try{for(const [k,ph,abat,derniere,att] of F.fins){const dit=(ok,m)=>{if(!ok)errs.push('scène '+k+', '+nom+' : '+m)};
      if(ph){await dedans(F.va(ph));if(F.charge)await pg.waitForTimeout(F.charge);/* images d'une salle : temps réel */for(let i=0;F.pret&&i<40&&!await dedans(F.pret);i++)await pg.waitForTimeout(250);await avance(pg,300)}
      /* jusqu'au combat : entrée passée, carte validée */
      for(let i=0;i<80;i++){if(await vu('#skip'))await clic('#skip');else if(await vu('#ov'))await clic('#go');else if(i>2)break;await avance(pg,250)}
      await avance(pg,1500);await dedans(F.vie);await dedans(abat);await avance(pg,att||F.attente||700);
      const passer=await vu('#skip');
      if(nom==='1re fois'){dit(!passer,'« Passer » montré avant que la scène ait été vue');dit(!await vu('#ov'),'la scène ne se joue pas');dit(await pg.evaluate(MASQUE),'interface affichée pendant la scène');for(let i=0;i<64&&!await vu('#ov');i++){await dedans(F.vie).catch(()=>{});await avance(pg,250)}dit(!(await vu('#ov')&&await pg.evaluate(MASQUE)),'interface encore masquée après la scène')}
      else if(nom==='déjà vue'){dit(passer,'pas de « Passer » sur une scène déjà vue');if(passer){await clic('#skip');await avance(pg,600);dit(!await vu('#skip'),'« Passer » ne mène pas à la fin de la scène')}}
      else{dit(!passer,'« Passer » en Épreuve : une scène s\'y joue');await avance(pg,4000);dit(derniere||!await vu('#ov'),'une carte en Épreuve')}
      for(let i=0;i<3;i++){if(await vu('#ov')&&!derniere){await clic('#go');await avance(pg,400)}}
      /* le texte de la phase qui vient, passé jusqu'au bout : sinon il la lancerait au milieu de la fin suivante */for(let i=0;i<60&&await vu('.fondt');i++){await pg.waitForTimeout(100);await avance(pg,250)}}}
    catch(e){errs.push('fins, '+nom+' : '+e.message.split('\n')[0])}
    await ctx.close()}
  return errs}

/* sons : durée et force de chaque fichier, décodés par le navigateur (rien à installer) ; force mesurée comme un haut-parleur de téléphone (rien sous 250 Hz) */
async function sons(b,fichiers){const pg=await b.newPage(),R={};
  for(const f of fichiers){const d=fs.readFileSync(path.join(ROOT,'shared/sounds',f+'.mp3')).toString('base64');
    R[f]=await pg.evaluate(async d=>{const u=Uint8Array.from(atob(d),c=>c.charCodeAt(0)),o0=new OfflineAudioContext(1,1,44100),a=await o0.decodeAudioData(u.buffer);
      const o=new OfflineAudioContext(1,a.length,44100),s=o.createBufferSource(),h=o.createBiquadFilter();s.buffer=a;h.type='highpass';h.frequency.value=250;s.connect(h);h.connect(o.destination);s.start();
      const x=(await o.startRendering()).getChannelData(0),w=Math.round(.1*44100);let mx=0,pic=0;for(let i=0;i<x.length;i+=w/2|0){let e=0,n=0;for(let j=i;j<Math.min(x.length,i+w);j++){e+=x[j]*x[j];n++}mx=Math.max(mx,e/Math.max(n,w/2))}
      const y=a.getChannelData(0);for(const v of y)pic=Math.max(pic,Math.abs(v));let fin=y.length-1;while(fin>0&&Math.abs(y[fin])<.003)fin--;let deb=0;while(deb<y.length&&Math.abs(y[deb])<.01)deb++;
      return{s:a.duration,utile:fin/44100,deb:deb/44100,db:10*Math.log10(mx+1e-12),pic,canaux:a.numberOfChannels}},d)}
  await pg.close();return R}
module.exports={mesure,sons,copie,espion,FINS,AVANT,ENTREE};
