// Le premier lancement d'une tour, sauvegarde vide, comme un joueur : Hub, carte, menu, Nouveau, intro entière, texte, entrée, combat. Rien de lourd ne doit se cuire pendant que ça bouge.
// Puis le film de fin, préparé derrière son écran calme : il ne doit presque plus rien cuire en jouant. Mesures : tests/froid.js, tools/amorces.js ; règle : docs/decisions/2026-12-30-premier-lancement.md.
//   node tests/premier-lancement.js ch1       échoue si, pendant le film, l'entrée ou le combat, une image qui cuit au moins T.mpx dépasse ses voisines de T.ms, ou si le film de fin cuit plus que T.fin
process.env.RETOUR='0';process.env.COMBAT='3';
const launch=require('./launch'),{parcours}=require('./froid'),path=require('path'),{spawnSync}=require('child_process');
/* ms : sur ce serveur sans carte graphique, un décor entier demande 400 à 750 ms (c'était le défaut), une petite pièce moins de 100 ; fin (Mpx) : les petites toiles de travail des films, redessinées à chaque image, restent */
const T={ms:200,mpx:.5,fin:6},FILMS={ch1:'OUTRO',ch2:'EPI',ch3:'OUTRO3',ch4:'FILM.outro',ch5:'FILM.outro',ch6:'FILM.outro'};   /* ch7 : ses trois fins se dessinent sur des toiles refaites à chaque image, tests/ch7-fins.js les joue */
(async()=>{const id=process.argv[2]||'ch1',b=await launch(),faute=[];
  /* une machine chargée peut arrêter une image par hasard : le même arrêt doit revenir une seconde fois */
  const passe=async()=>{const r=await parcours(b,id),L=[];for(const g of r.G){console.log(g.m.padEnd(9),g.dur.toFixed(1)+' s','· pire image',g.pire,'ms ·',g.mpx.toFixed(1),'Mpx cuits');
      if(/^(film|entrée|combat)$/.test(g.m))for(const x of g.arrets)if(x[0]>T.ms&&x[5]>=T.mpx)L.push(g.m+' : '+x[0]+' ms à '+x[1]+' s, '+x[2]+' calques, '+x[5]+' Mpx')}
    for(const m of ['film','texte','entrée','combat'])if(!r.G.some(g=>g.m===m))L.push(m+' jamais vu');return{L,errs:r.errs}};
  let r=await passe();if(r.L.length&&!r.errs.length){console.log('arrêts, seconde passe :',r.L);r=await passe()}await b.close();faute.push(...r.L,...r.errs);
  if(FILMS[id]){const f=spawnSync('node',[path.resolve(__dirname,'../tools/amorces.js'),id,FILMS[id]],{encoding:'utf8',env:{...process.env,PRET:'1',MAX:String(T.fin),AV:id==='ch2'?'S.cineDone={};S.epT0=gt;S.parts=[]':''}});console.log('film de fin :',f.stdout.split('\n').filter(l=>/^(préparation|cartons|ÉCHEC)/.test(l)).join('\n').slice(0,900));if(f.status)faute.push('film de fin : '+(f.stderr||'').slice(0,300))}
  if(faute.length){console.log('ÉCHEC',id,faute);process.exitCode=1}else console.log('ok',id)})();
