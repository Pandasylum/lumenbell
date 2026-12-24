// Squelette : chaque chapitre tient-il la charpente commune (pièces de shared/, DA, son, téléphone paysage, poids) ? Remplace les comparaisons à la main avec le Chapitre I.
//   node squelette.js statique            -> tous les chapitres, sans navigateur (job « site » de la CI)
//   node squelette.js ch1 [menu phase1 …] -> mesures d'un chapitre livré (après python3 build/build_site.py), toutes ses scènes ou celles nommées ;
//                                           la règle des scènes de phase (première fois, déjà vue, Épreuve) se joue d'office, ou seule avec « scenes »
//   node squelette.js sons                -> tous les fichiers de shared/sounds/
//   node squelette.js modele              -> fabrique un chapitre neuf avec tools/nouveau_chapitre.py, hors du dépôt, et exige zéro écart
//   … --update                            -> réécrit les écarts connus de ce qui vient d'être mesuré (tests/squelette-ecarts.json) ; en relever un = une décision
// Un écart déjà présent est noté dans squelette-ecarts.json et ne bloque pas. Échec : un écart nouveau, ou un écart connu qui grossit ; dans les deux cas, de plus de MARGE pour une mesure.
// Le contrôle ne juge ni la beauté ni la ressemblance à la planche : l'œil et docs/DA-REGLES.md restent la preuve. Les halos ont leur cliquet : da-static.js.
// Les avis (contour d'un sort, demi-tour à plat) ne font jamais échouer : ils disent où regarder.
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),BASE=path.join(__dirname,'squelette-ecarts.json'),MARGE=1.15;

/* ---------- la charpente : tout ce qui est exigé d'un chapitre tient dans ces tables ---------- */
/* pièces communes que tout chapitre utilise : ce qu'elle fait, nom dans shared/js/ */
const PIECES={menu:'menu',menuScene:'scène de menu',card:'cartes',pause:'pause',hud:'barres de vie',input:'commandes',cue:'aide visuelle',help:'aide après défaite',feats:'hauts faits',
  hero:'machine du Veilleur',diff:'difficulté',bossDiff:'PV et seuils du boss',BOSS_RULES:'règles de rage et de dernier coup',bossDmg:'dégâts plafonnés aux seuils',rageState:'relance de la rage',healFor:'soin entre phases',parfait:'parfait et critique',
  drawWatcher:'dessin du Veilleur',drawBlock:'bouclier','drawDome|tenir':'dôme du tenir',da:'lumière et matière',vol:'peinture en volume',fx:'feu et traînées',foudre:'grande foudre des contres de rage',impact:'coup porté',ailes:'décor élargi au paysage',
  cine:'cinématiques',scene:'scènes de phase (passables une fois vues, rien en Épreuve)',title:"titre d'intro",nomPhase:"nom de phase à l'entrée",nextCard:'carton « à suivre »',cacheLayer:'calques cuits',mem:'mémoire des calques',loop:'boucle unique',still:'pause figée',quality:'qualité adaptative',motion:'mouvements réduits'};
const SCENES_SON=['menu','intro','phase1','phase2','phase3','outro'];
const FICHIERS=['CLAUDE.md','NOTES.md','SONS.md','chapter.json','src/parts.txt'];
const BANDES={p1:[20,29],p2:[30,39],p3:[40,49],cine:[80,89]};
/* limites des mesures : budget de docs/PRINCIPES.md (« Performance ») ; image : étendue des références validées (P1 du C1, Voix du C2) */
const LIMITES={
  mpx:{max:3,dit:'Mpx recopiés par image'},calques:{max:20,dit:'Mo de calques'},traces:{max:1000,dit:'tracés par image'},
  clarte:{min:15,max:38,dit:'clarté moyenne (%)'},criard:{max:3,dit:"% de l'image en couleurs criardes"},chaud:{max:25,dit:"% de l'image en tons chauds (une seule lumière chaude)"}};
/* sons (fichiers) : secondes et dB. Ambiances et musiques : seulement la forme, jamais la durée ni le volume (musiques en refonte) */
const SON={duree:5,tete:.06,queue:.45,fort:-6,faible:-33};

/* DA lisible dans le code (docs/DA-REGLES.md). Gestes « tenir puis relâcher » : le vortex commun est alors exigé (bloquant).
   AVIS (jamais bloquants, le code ne sait pas si le trait entoure vraiment le sort ni si le volume est faux : à regarder à l'œil). Fichiers de sorts seulement pour le contour : décors et corps ont leurs ombres. */
const RELACHER=/\bg:\s*['"](?:rel|lacher)['"]/;
const SORTS=/(sorts|contres|spells|fx)\b/,TRAIT=2;   // largeur d'un trait noir ou blanc à partir de laquelle il se voit comme un contour
const teinte=t=>{let c,m;if(m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t)){const h=m[1].length===3?m[1].replace(/./g,'$&$&'):m[1];c=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))}
  else if(m=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(t))c=[+m[1],+m[2],+m[3]];else if(t==='white'||t==='black')c=t==='white'?[255,255,255]:[0,0,0];
  return !c?null:Math.max(...c)<=30?'noir':Math.min(...c)>=235?'blanc':null};
function avisDA(src){const A={};
  for(const {f,s} of src){const contour=[],plat=[];
    s.split('\n').forEach((l,i)=>{if(SORTS.test(f))for(const m of l.matchAll(/strokeStyle\s*=\s*(['"`])([^'"`]*)\1/g)){const k=teinte(m[2]),autour=l.slice(Math.max(0,m.index-30),m.index+90),w=/lineWidth\s*=\s*([\d.]+)/.exec(autour);
        if(k&&w&&+w[1]>=TRAIT&&!/strokeText/.test(autour))contour.push(i+1)}
      if(/\.scale\(\s*(?:-?[\w.]+\s*\*\s*)?Math\.(?:cos|sin)\(/.test(l))plat.push(i+1)});
    const dit=(k,L,m)=>{if(L.length)A[k+' '+f]={v:L.length,m:m+` (ligne ${L.join(', ')})`,f,l:L[0]}};
    dit('contour',contour,'trait noir ou blanc dans un fichier de sorts : DA-REGLES 9, un sort se lit par sa matière, pas par un contour');
    dit('demi-tour',plat,'largeur multipliée par un cosinus : le personnage s\'aplatit en se retournant, DA-REGLES 11 (poses intermédiaires en volume)')}
  return A}

/* ---------- sans navigateur ---------- */
const lis=f=>fs.readFileSync(f,'utf8');
const nu=s=>s.replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' ')).replace(/(^|[\s;{}])\/\/[^\n]*/g,'$1');   // sans commentaires
const js=d=>fs.existsSync(d)?fs.readdirSync(d).filter(f=>f.endsWith('.js')).map(f=>({f,s:nu(lis(path.join(d,f)))})):[];
const COMMUN=js(path.join(ROOT,'shared/js'));
const lignes=L=>{const M=new Map();for(const {f,s} of L)for(const l of s.split('\n')){const t=l.trim();if(t.length>=90&&/[=(]/.test(t))M.has(t)||M.set(t,f)}return M};
const MODELE=lignes(js(path.join(ROOT,'tools/modele-chapitre/src/js')));   // ligne du modèle : commune à tous les chapitres qui en naissent, pas une copie
function statique(dir,autres=[],o={}){const E={},nom=path.basename(dir),src=js(path.join(dir,'src/js')),tout=src.map(x=>x.s).join('\n'),dit=(k,v,m)=>{E[k]={v,m}};
  for(const f of FICHIERS)if(!fs.existsSync(path.join(dir,f)))dit('fichier '+f,1,'absent');
  if(!/^@shared$/m.test(lis(path.join(dir,'src/parts.txt'))))dit('@shared',1,'le commun de la série n\'est pas assemblé');
  for(const {f} of src){const m=/^(\d\d)-(p[123]|cine)\b/.exec(f);if(m&&(+m[1]<BANDES[m[2]][0]||+m[1]>BANDES[m[2]][1]))dit('bande '+f,1,'numéro hors de sa bande (docs/RECETTES.md)')}
  const tient=src.find(x=>RELACHER.test(x.s));
  if(tient&&!/LB\.vortex\b/.test(tout))dit('relâcher sans vortex '+tient.f,1,'geste « tenir puis relâcher » sans LB.vortex (shared/js/39-vortex.js) : DA-REGLES 12');
  for(const [k,d] of Object.entries(PIECES))if(!new RegExp('LB\\.(?:'+k+')\\b').test(tout))dit('pièce LB.'+k,1,'jamais utilisée : '+d);
  /* recopié : même ligne longue que dans shared/, ou trois lignes d'un chapitre précédent */
  const refs=[['shared',lignes(COMMUN)],...autres.filter(a=>path.basename(a)<nom).map(a=>[path.basename(a).slice(0,3),lignes(js(path.join(a,'src/js')))])];
  for(const {f,s} of src)for(const [d,M] of refs){const vu={};for(const l of new Set(s.split('\n').map(l=>l.trim())))if(M.has(l)&&(d==='shared'||!MODELE.has(l)))vu[M.get(l)]=(vu[M.get(l)]||0)+1;
    for(const [g,n] of Object.entries(vu))if(n>=(d==='shared'?1:3))dit(`copie ${f} = ${d}/${g}`,n,n+' ligne(s) recopiée(s) : à prendre dans shared/')}
  for(const {f,s} of src){const n=(r)=>(s.match(r)||[]).length;
    const v=n(/\b(?:function\s+|const\s+|let\s+)\w*(?:[vV]ortex|noyau)\w*\s*[=(]/g);if(v)dit('vortex '+f,v,'vortex dessiné dans le chapitre : une seule mécanique, à prendre dans shared/');
    const y=n(/\bcreateOscillator\s*\(|\bcreateBufferSource\s*\(|\bnoiseBuf\s*\(|(?:^|[^.\w])(?:tone|noise)\s*\(|LB\.audio\.(?:tone|noise)\s*\(/gm);if(y)dit('synthèse '+f,y,'son fabriqué par le code : enregistrements seulement');
    const q=s.split('\n').filter(l=>/LB\.consigne\(/.test(l)&&!(/trial|RUN\.on/.test(l)&&/LB\.consigne\.neuf\(/.test(l))).length;
    if(q)dit('leçon hors règle '+f,q,'phrase de leçon : jamais en Épreuve, et en Difficile seulement tant que LB.consigne.neuf (comme le C1)');
    if(n(/createConvolver/g))dit('réverbération '+f,1,'aucune réverbération');
    if(n(/LB\.key\(\s*['"`]cine-/g))dit('scène hors règle '+f,n(/LB\.key\(\s*['"`]cine-/g),'drapeau de scène tenu par le chapitre : LB.scene (shared/js/25-scene.js)');
    if(n(/requestAnimationFrame/g))dit('boucle '+f,n(/requestAnimationFrame/g),'une seule boucle : LB.loop')}
  if(!o.essai){const n=(tout.match(/À ÉCRIRE/g)||[]).length;if(n)dit('texte à écrire',n,'repère(s) « À ÉCRIRE » du modèle encore dans le chapitre')}
  /* sons listés, joués, rangés par scène ; une musique par scène, sans regarder laquelle */
  const J=JSON.parse(lis(path.join(dir,'chapter.json'))),S=J.sounds||{},V=J.videos||{},cites=tout+COMMUN.map(x=>x.s).join('\n'),grp=n=>typeof S[n]==='string'?S[n]:S[n].groupe;
  for(const n of Object.keys(S)){if(!/^musique-/.test(n)&&!new RegExp('[\'"`]'+n+'[\'"`]').test(cites))dit('son muet '+n,1,'listé, jamais joué')}
  for(const g of SCENES_SON)if(!V[g]&&!Object.keys(S).some(n=>/^musique-/.test(n)&&(grp(n)===g||g==='phase3'&&grp(n)==='palier1')))dit('musique '+g,1,'aucune musique pour cette scène');   // phase III : musiques par palier (LB.audio.paliers) ; scène en vidéo : sa musique est dans la vidéo (tests/films.js)
  return{nom:nom.slice(0,3),dir:nom,E,A:avisDA(src)}}
function rangement(){const E={},dit=(k,v,m)=>{E[k]={v,m}},D=path.join(ROOT,'shared/sounds'),pris=new Set(),par={};
  for(const c of chapitres())for(const [n,v] of Object.entries(JSON.parse(lis(path.join(c,'chapter.json'))).sounds||{}))pris.add(typeof v==='string'?n:v.fichier||n);
  for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.mp3')).sort()){const n=f.slice(0,-4),h=require('crypto').createHash('sha1').update(fs.readFileSync(path.join(D,f))).digest('hex');
    if(!pris.has(n))dit('son orphelin '+n,1,'listé par aucun chapitre');if(par[h])dit(`doublon ${par[h]} = ${n}`,1,'deux fois le même fichier');else par[h]=n}
  return E}
const chapitres=()=>fs.readdirSync(path.join(ROOT,'chapters')).filter(c=>/^ch\d-/.test(c)&&fs.existsSync(path.join(ROOT,'chapters',c,'src/parts.txt'))).sort().map(c=>path.join(ROOT,'chapters',c));

/* ---------- mesures -> écarts ---------- */
function juge(R){const E={},dit=(k,v,m,pres)=>{E[k]={v:+v.toFixed(v<10?1:0),m,pres}};   // pres : à moins de MARGE de la limite
  for(const [sc,r] of Object.entries(R)){
    for(const [k,l] of Object.entries(LIMITES)){if(r.film&&k==='clarte')continue;if(r[k]>l.max)dit(`${sc} ${k}`,r[k],`${l.dit}, limite ${l.max}`,r[k]<=l.max*MARGE);if(l.min!=null&&r[k]<l.min)dit(`${sc} ${k} bas`,-r[k],`${l.dit}, au moins ${l.min}`,r[k]>=l.min/MARGE)}
    for(const [n,c] of Object.entries(r.synth))dit(`${sc} son fabriqué ${n}`,c,'départs entendus');
    for(const [n,p] of Object.entries(r.legendes||{}))dit(`${sc} ${n}`,p,'px de légende sur les jambes du Veilleur')}
  return E}
function jugeSons(R){const E={},dit=(k,v,m)=>{E[k]={v:+v.toFixed(2),m}};
  for(const [n,r] of Object.entries(R)){if(/^(musique|ambiance)-/.test(n))continue;
    if(r.s>SON.duree)dit(n+' long',r.s,`s, limite ${SON.duree}`);if(r.deb>SON.tete)dit(n+' en retard',r.deb,`s de silence au départ, limite ${SON.tete}`);if(r.s-r.utile>SON.queue)dit(n+' queue muette',r.s-r.utile,`s de silence à la fin, limite ${SON.queue}`);
    if(r.db>SON.fort)dit(n+' trop fort',r.db+100,`(dB + 100), limite ${SON.fort+100}`);if(r.db<SON.faible)dit(n+' trop faible',-r.db,`dB sous le plein niveau, limite ${-SON.faible}`)}
  return E}

/* ---------- comparaison aux écarts connus ---------- */
/* avis : affichés (annotation sur la PR en CI), jamais d'échec ; --update les range comme les écarts, pour que seuls les nouveaux ressortent */
function regarde(zone,dir,A,o={}){const B=connus(),b=(B[zone]||{}).avis||{},neufs=Object.entries(A).filter(([k,a])=>o.zero||!(a.v<=b[k]));
  for(const [k,a] of neufs){console.log(`${zone} : à regarder (ne bloque pas) · ${k} : ${a.m}`);if(process.env.CI&&dir)console.log(`::warning file=chapters/${dir}/src/js/${a.f},line=${a.l}::${a.m}`)}
  if(process.argv.includes('--update')&&!o.zero){const n=Object.fromEntries(Object.entries(A).map(([k,a])=>[k,a.v]).sort());if(Object.keys(n).length)(B[zone]=B[zone]||{}).avis=n;else if(B[zone])delete B[zone].avis;fs.writeFileSync(BASE,JSON.stringify(Object.fromEntries(Object.entries(B).sort()),null,1)+'\n')}
  if(o.detail)for(const [k,a] of Object.entries(A))console.log('    avis',k,':',a.m);
  console.log(`${zone} · avis DA : ${Object.keys(A).length}, dont ${neufs.length} nouveau(x)`)}
const connus=()=>fs.existsSync(BASE)?JSON.parse(lis(BASE)):{};
/* zone = ch1…, sons ; partie = code | jeu ; seules = scènes mesurées (les autres ne sont pas jugées) */
function compare(zone,partie,E,o={}){const B=connus(),b=((B[zone]||{})[partie])||{},errs=[],baisse=[],dans=k=>!o.seules||!o.seules.length||o.seules.includes(k.split(' ')[0]);
  for(const [k,e] of Object.entries(E)){const c=o.zero?null:b[k],v0=c&&(typeof c==='object'?c.v:c);
    if(c==null&&e.pres&&!o.zero)console.log(`${zone} : près de la limite, sans échec · ${k} : ${e.v} ${e.m}`);
    else if(c==null)errs.push(`${zone} : écart nouveau · ${k} : ${e.v} ${e.m}`);
    else if(e.v>v0+Math.max(Math.abs(v0)*(MARGE-1),e.v%1||Math.abs(v0)>=20?.2:0))errs.push(`${zone} : écart qui grossit · ${k} : ${v0} -> ${e.v} ${e.m}`);
    else if(e.v<v0-Math.abs(v0)*(MARGE-1))baisse.push(k)}
  for(const k of Object.keys(b))if(!E[k]&&dans(k)&&!o.zero)baisse.push(k+' (réglé)');
  if(process.argv.includes('--update')&&!o.zero){const n={};for(const k of Object.keys(b))if(!dans(k))n[k]=b[k];
    for(const [k,e] of Object.entries(E))n[k]=b[k]&&typeof b[k]==='object'?{...b[k],v:e.v}:e.v;   // une note (« voulu ») est gardée
    (B[zone]=B[zone]||{})[partie]=Object.fromEntries(Object.entries(n).sort((x,y)=>x[0]<y[0]?-1:1));fs.writeFileSync(BASE,JSON.stringify(Object.fromEntries(Object.entries(B).sort()),null,1)+'\n');console.log(zone+' : écarts connus réécrits ('+Object.keys(n).length+')');return[]}
  console.log(`${zone} · ${partie} : ${Object.keys(E).length} écart(s), dont ${errs.length} à régler${baisse.length?` ; en baisse, à abaisser par --update : ${baisse.join(', ')}`:''}`);
  if(o.detail)for(const [k,e] of Object.entries(E))console.log('   ',k,':',e.v,e.m);
  return errs}
const tableau=R=>{for(const [k,r] of Object.entries(R))console.log('  ',k.padEnd(7),`${r.mpx.toFixed(1)} Mpx`,`${r.traces.toFixed(0)} tracés`,`${r.calques.toFixed(0)} Mo`,`clarté ${r.clarte.toFixed(0)}`,`criard ${r.criard.toFixed(1)}`,`chaud ${r.chaud.toFixed(0)}`,`· ${r.ms.toFixed(0)} ms par image (indicatif : dépend de la machine)`)};

module.exports={statique,chapitres,PIECES};
if(require.main===module)(async()=>{const [quoi,...reste]=process.argv.slice(2).filter(a=>!a.startsWith('--')),detail=process.argv.includes('--detail');let errs=[];
  if(quoi==='statique'){const C=chapitres();for(const d of C){const {nom,dir,E,A}=statique(d,C);errs.push(...compare(nom,'code',E,{detail}));regarde(nom,dir,A,{detail})}errs.push(...compare('sons','rangement',rangement(),{detail}))}
  else if(quoi==='sons'||/^ch\d$/.test(quoi)||quoi==='modele'){const b=await require('./launch')(),P=require('./squelette-page');
    if(quoi==='sons')errs.push(...compare('sons','fichiers',jugeSons(await P.sons(b,fs.readdirSync(path.join(ROOT,'shared/sounds')).filter(f=>f.endsWith('.mp3')).map(f=>f.slice(0,-4)).sort())),{detail}));
    else{let html=path.join(ROOT,'site',quoi,'index.html'),id=quoi;
      if(quoi==='modele'){const d=path.join(ROOT,'build/out/modele');require('child_process').execFileSync('python3',[path.join(ROOT,'tools/nouveau_chapitre.py'),'ch9-modele','Modele','--essai'],{stdio:'inherit'});
        const s=statique(path.join(d,'ch9-modele'),chapitres(),{essai:true});errs.push(...compare('modele','code',s.E,{zero:true,detail:true}));regarde('modele',null,s.A,{zero:true});html=path.join(d,'page/index.html');id='ch9'}
      const {R,errs:e}=await P.mesure(b,html,id,reste);tableau(R);errs.push(...e.map(x=>quoi+' : '+x),...compare(quoi,'jeu',juge(R),{seules:reste,detail,zero:quoi==='modele'}))}
    await b.close()}
  else{console.log("voir l'en-tête de tests/squelette.js");process.exitCode=2;return}
  console.log('errs',JSON.stringify(errs,null,1));process.exitCode=errs.length?1:0})();
