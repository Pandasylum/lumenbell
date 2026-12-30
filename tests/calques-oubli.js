// Calque libéré mais gardé : quand on change d'écran, LB.mem (shared/js/09-mem.js) rend les calques de l'écran quitté (taille 0). Un cache qui garde l'ancien calque
// le redessine vide, et drawImage lève une erreur : la partie se fige. Le test mène chaque chapitre au menu, dans ses phases et dans leurs seconds états
// (seconde forme, blessures, fin de vie), libère sans arrêt tous les ensembles comme le fait un changement d'écran, et échoue si un calque de taille 0 est dessiné.
// Temps simulé. node calques-oubli.js [ch1|ch2|ch3|ch4|ch5 ...]   (sans argument : tout)   Sortie attendue : 0 défaut
const path=require('path'),fs=require('fs');const launch=require('./launch'),{horloge,avance}=require('./horloge');
const ROOT=path.resolve(__dirname,'..'),want=process.argv.slice(2),IDS=want.length?want:['ch1','ch2','ch3','ch4','ch5','ch6','ch7'];
/* va(n) : entrer dans la phase n ; vie : le Veilleur ne tombe pas ; bas : boss presque abattu ; etats : [nom, phase, code qui y mène, code tenu à chaque pas] ; vu : preuve que l'état est atteint */
const CH={
  ch1:{va:n=>`entrePhase(${n})`,vie:'(R||Q||G).php=99',bas:'0',etats:[['seconde vie',3,'R.healed=true','0','R.healed']]},
  ch2:{va:n=>`enterPhase(ORDER[${n}-1],{first:true})`,vie:'S.hp=99',bas:'S.bossHp=5',etats:[['Sans-Fond blessée',3,'S.bossHp=1;damageBoss(1)','S.woundTs=[0,0]','S.phase===3&&S.form===2']]},
  ch3:{va:n=>`enterPhase(${n},{first:true})`,vie:'S.hp=99',bas:'S.bossHp=5',etats:[]},
  ch4:{va:n=>`entre(${n})`,vie:'S.hp=99',bas:'S.bossHp=5',etats:[['Grand Blanc blessé',3,"passage3('naissance')","S.g3.bl=['mus','nag','dos']",'S.g3.part===2'],['Grand Blanc sous la lune',3,"passage3('lune')","S.g3.bl=['mus','nag','dos','fin','queue']",'S.g3.part===3']]},
  ch5:{va:n=>`entre(${n})`,vie:'S.hp=99',bas:'S.bossHp=5',etats:[['salle marquée par les deux rages',1,"S.blesse=2;S.etat5={rage1:true,rage2:true}",'S.rageN=2','S.etat5.rage2'],['escalier et verrière cassés',2,"S.blesse=2;S.casse2=2;S.etat5={rage1:true,rage2:true}",'S.rageN=2','S.etat5.rage2'],['Cendre-Argent, chambre abîmée',3,"S.jeu.T=S.jeu.T||{p:pU1()};partie2();S.etat5.rage1b=S.etat5.rage2b=true",'S.rageN=2','S.part===2']]},
  ch6:{va:n=>`entre(${n})`,vie:'S.hp=99',bas:'S.bossHp=5',etats:[]},
  /* pret : le sommet se relit après chaque libération, en temps réel ; lourd : la phase qu'on ne libère qu'une fois sur neuf */ch7:{pret:'!S.p||lieuP().pret()',lourd:2,va:n=>`entre(${n})`,vie:'S.hp=99',bas:'0',etats:[2,3,4,5,6].map(n=>['salle '+n,1,`salle(${n-1})`,'0',`S.m.k===${n-1}`]).concat([['le Premier, la balustrade arrachée',2,"S.p.force=['chaine'];S.p.F&&(S.p.F.deja=1)",'0','S.p.L.length>0']])}};
const espion=()=>{window.__vides={};const P=CanvasRenderingContext2D.prototype,d=P.drawImage;
  P.drawImage=function(i,...a){if(i&&i.getContext&&!(i.width&&i.height)){const k=new Error().stack.split('\n').slice(2,6).map(s=>(s.match(/at (\S+)/)||[])[1]).join(' < ');window.__vides[k]=(window.__vides[k]||0)+1}return d.call(this,i,...a)}};
/* tous les ensembles rendus, puis retour à l'écran courant : ce que fait un aller-retour par un autre écran */
const LIBERE="(()=>{const s=LB.mem.screen();LB.mem.enter('ailleurs');LB.mem.enter(s)})()";

async function scene(b,id,page,[nom,ph,mene,tient,vu]){
  const C=CH[id],errs=[],ctx=await b.newContext({viewport:{width:640,height:360}});await horloge(ctx,20);await ctx.addInitScript(espion);
  await ctx.addInitScript(id=>{localStorage.setItem('lb-lang','fr');for(const k of ['intro','end','cine-p1in','cine-p2in','cine-p3in'])localStorage.setItem('lb-'+id+'-'+k,'1');localStorage.setItem('lb-'+id+'-unl','3');localStorage.setItem('db-unl','3')},id);
  const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto('file://'+page);
  const ded=(...l)=>pg.evaluate(l=>{let r;for(const c of l)r=window.__dedans(c);return typeof r==='object'?null:r},l);
  await avance(pg,500);
  if(ph){await pg.evaluate(()=>{document.querySelector('#menu [data-diff=hard]').click();document.querySelector('#mphP [data-ph="1"]').click()});await avance(pg,200);await ded(C.va(ph));await avance(pg,1000)}
  const N=mene?90:45;
  for(let i=0;i<N;i++){
    if(ph){await ded(C.vie,mene&&i>30&&tient||'0');await pg.evaluate(()=>{const g=document.getElementById('go');if(g&&g.offsetParent)g.click()});if(i%6===5&&i<N-30)await ded('LB.scene.passe()');if(mene&&i===30)await ded(mene);if(i===N-25)await ded(C.bas)}   // l'état se prend en plein combat, la carte et l'entrée passées
    await avance(pg,200);if(!C.lourd||ph!==C.lourd||i%9===0)await ded(LIBERE);await avance(pg,100);if(ph&&C.pret)for(let j=0;j<80&&!await ded(C.pret);j++)await pg.waitForTimeout(20)}
  if(vu&&!await ded(vu))errs.push('état jamais atteint');
  const v=await pg.evaluate(()=>window.__vides);await ctx.close();
  for(const k in v)errs.push('calque de taille 0 dessiné '+v[k]+' fois : '+k);
  return[...new Set(errs)].map(e=>id+' '+nom+' : '+e)}

(async()=>{const b=await launch(),bad=[];let n=0;
  for(const id of IDS){
    const d=path.join(ROOT,'build/out/calques-oubli',id);fs.mkdirSync(d,{recursive:true});
    const h=require('./ch2-lib').absolu(fs.readFileSync(path.join(ROOT,'site',id,'index.html'),'utf8'));if(h.split('const LB={};').length!==2)throw new Error(id+' : « const LB={}; » attendu une fois');
    const im=path.join(ROOT,'site',id,'images');if(fs.existsSync(im)){fs.rmSync(path.join(d,'images'),{recursive:true,force:true});fs.symlinkSync(im,path.join(d,'images'))}
    fs.writeFileSync(path.join(d,'index.html'),h.replace('const LB={};','const LB={};window.__dedans=c=>eval(c);'));
    const L=[['menu',0],['phase I',1],['phase II',2],['phase III',3],...CH[id].etats];n+=L.length;
    bad.push(...(await Promise.all(L.map(s=>scene(b,id,path.join(d,'index.html'),s)))).flat())}
  await b.close();bad.forEach(x=>console.log(x));console.log(n+' scènes, '+bad.length+' défaut'+(bad.length>1?'s':''));process.exit(bad.length?1:0)})();
