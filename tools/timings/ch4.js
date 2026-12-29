/* Chapitre IV. */
window.__A=(()=>{
  const FL=['easy','normal','hard'],H=['hard'],NH=['normal','hard'];let vu=null,n=0,force=null;
  LB.scene.joue=()=>false;
  const prete=()=>{for(let k=0;k<1500&&!(S.f||(S.g?S.g.pret:S.g3.pret));k++){gt+=1/60;avance(1/60)}},laisse=s=>{const K=Math.round(s*60);for(let k=0;k<K;k++){gt+=1/60;avance(1/60)}};
  /* les tables qu'un sort imposé réécrit sont rendues avant le sort suivant */
  const R0={...RANGS},S0={};for(const k in PARTIES)S0[k]=PARTIES[k].sorts;const rends=()=>{Object.assign(RANGS,R0);for(const k in S0)PARTIES[k].sorts=S0[k];window.__seul=0};
  const frere_=m=>()=>{window.__seul=1;for(const k of Object.keys(RANGS))RANGS[k]=[[m]];S.f.rang=0;S.f.tire=neufTir();S.f.tire.L=Array(50).fill([m]);S.suite=gt};
  const fig=(L,p)=>()=>{const G=S.g;G.part=p||1;G.rang=0;G.tire=neufTir();G.tire.L=Array(50).fill([...L]);suite()};
  const s3=k=>()=>{const G=S.g3;PARTIES[G.part].sorts=[[k]];G.tire=neufTir();G.tire.L=Array(50).fill([k]);lance3(SORTS3[k],0,mots3(SORTS3[k]),POIDS3[k])};
  const rg3=i=>()=>{const G=S.g3,P=PARTIES[G.part];P.sorts=[[P.sorts.flat()[0]]];G.tire=neufTir();G.tire.L=Array(50).fill([P.sorts[0][0]]);if(i===3){S.finalDone=true;lance3(P.ult,3)}else lance3(P.rages[i-1],i)};
  const sorts=[
    ['gel',1,'tap','Gel',FL,frere_('g')],['lance',1,'tap','Lance',FL,frere_('l')],['pages',1,'tap','Pages',FL,frere_('p')],['boule',1,'tap','Boule de neige',FL,frere_('b')],['gelecho',1,'tap','Gel et seconde crête',NH,frere_('ge')],['lancelongue',1,'tap','Lance longue',NH,frere_('L')],
    ['pagesflot',1,'tenir','Long flot de pages',NH,frere_('P')],['grosse',1,'lacher','Grosse boule de neige',NH,frere_('B')],['mur',1,'lacher','Mur de glace',FL,frere_('m')],['suite1',1,'suite','Lance, puis gel',FL,frere_('lg')],
    ['souffle',1,'rage','La barrière et le souffle, rage 1',FL,()=>{S.rageNext=1;S.suite=gt}],['choeur',1,'rage','Le chœur, rage 2',H,()=>{S.rageNext=2;S.suite=gt}],['vagues',1,'ultime','Les trois déferlantes, dernier assaut',FL,()=>{S.bossHp=1;S.suite=gt},1],
    ['estoc',2,'tap','Estoc, puis balayage',FL,fig('e')],['leurre',2,'rien','Leurre, puis estoc',FL,fig('l')],['taille',2,'tenir','Grande taille, puis onde',FL,fig('t')],['ombre',2,'lacher',"L'ombre, puis estoc",FL,fig('o')],['ombre3',2,'lacher',"L'ombre, l'estoc et le renvoi",H,fig('O')],['renvoi',2,'tap','Estoc et renvoi',H,fig('r',2)],['suite2',2,'suite','Estoc et balayage, puis estoc et leurre',NH,fig('ev')],
    ['ronde',2,'rage','La ronde, rage 1',FL,()=>rage1P2()],['nuit',2,'rage','La nuit, rage 2',H,()=>rage2P2()],['ultime2',2,'ultime','Dernier assaut',FL,()=>ultimeP2(),1],
    ['fouet',3,'tap',"Fouet d'encre et plume",FL,s3('fouet')],['feuillet',3,'tenir','Grand feuillet, puis fouet',FL,s3('feuillet')],['plumes',3,'tap','Plumes et fauche',FL,s3('plumes')],['copie',3,'ultime','La copie, dernier assaut',FL,rg3(3),1],
    ['plongee',3.2,'tap',"L'aileron, puis il surgit",FL,s3('plongee')],['rase',3.2,'tap','Livres',FL,s3('rase')],['flanc',3.2,'tenir','Le flanc, puis la mâchoire',FL,s3('flanc')],['larme',3.2,'lacher',"La larme d'encre",FL,s3('larme')],
    ['biblio',3.2,'rage','La bibliothèque, rage 1',FL,rg3(1)],['maree',3.2,'rage','La marée, rage 2',H,rg3(2)],['lune',3.2,'ultime','La lune, dernier assaut',FL,rg3(3),1],
    ['miroir',3.3,'tap','Le miroir',FL,s3('miroir')],['machoire',3.3,'tap','Double mâchoire',FL,s3('double')],['tempete',3.3,'tenir','La tempête de feuillets',FL,s3('tempete')],['etoile',3.3,'lacher',"L'étoile",FL,s3('etoile')],
    ['ventre',3.3,'rage','Le ventre, rage 1',FL,rg3(1)],['nuit3',3.3,'rage','La nuit, rage 2',H,rg3(2)],['ultime3',3.3,'ultime','Dernier assaut',FL,rg3(3),1]];
  const F={get larme(){return VTX4.TV.encre.ferme},get etoile(){return VTX4.TV.etoile.ferme},get ombre(){return VTX4.TV.ombre.ferme}},g4={cote:'tap',bloc:'tap',saut:'tap',relache:'lacher',libre:'rien'},g=x=>g4[x]||x,fin=r=>!!r&&r!=='tient';let L1=[];
  for(const k in SOUV3)SOUV3[k]={};
  const jeton=()=>S.f?S.f.cur:S.g?(S.g.etat==='serie'?scene():vu):S.g3.sg&&S.g3.sg.beats.length?S.g3.sg:vu;
  /* la garde de la lance longue est recopiée au chargement : on la tient à jour */
  const suit=()=>{MOTS.L.hold=P1T.garde};
  return{sorts,phases:{1:'Les Frères de givre',2:'La Sentinelle',3:'Le Scribe','3.2':'Le Grand Blanc','3.3':'Le Grand Blanc avancé'},
    tables:{RECUP:[LB.RECUP,'shared/js/18-boss-diff.js'],'VTX4.TV':[VTX4.TV,'39-vortex.js'],TPS:[TPS,'06-tables.js'],P1T:[P1T,'21-p1-tables.js'],P2S:[P2S,'30-p2-tables.js'],P2F:[P2F,'30-p2-tables.js'],P2T:[P2T,'30-p2-tables.js'],P3T:[P3T,'40-p3-tables.js'],LEAD:[window.__P3.LEAD,'49-p3-scene.js'],TAIL:[window.__P3.TAIL,'49-p3-scene.js'],K:[window.__P3.K,'49-p3-scene.js']},apres:suit,
    neuf(ph,dk){rends();commence(dk,true);const k=Math.floor(ph);if(k>1)entre(k);if(k===3&&ph>3){reprend3();if(ph>3.25)partie3(3)}prete();combat();S.lecon=0;if(S.g3){S.g3.lecon=true;S.suite=1e9;S.g3.sg.len=1e9}else S.suite=1e9;L1=[];laisse(.5);if(S.g3)S.g3.sg.len=1e9},
    lance(s){this.vie();vu=null;s[5]();if(S.f){for(let k=0;k<600&&!(S.f.cur&&S.f.cur.L);k++){gt+=1/60;avance(1/60)}}else if(!S.g&&!S.g3)laisse(.02);vu=jeton();L1=[];n++},
    pas(){gt+=1/60;avance(1/60);const j=jeton();if(j&&j!==vu){vu=j;L1=[];n++}},
    tour:()=>n,t:()=>gt,
    signe(){if(!vu)return null;if(S.f){const q=vu.L.filter(q=>q.t0!=null&&!q.dup);return q.length?Math.min(...q.map(q=>q.t0)):null}
      if(S.g)return vu.b.length?vu.t0+Math.min(...vu.b.map(b=>b.t-(b.long||0)-Math.max(P2S[b.k].a||0,P2S[b.k].arme||0))):null;
      const L=window.__P3.LEAD,b=vu.beats[0];return S.g3.t0+b.t-(b.k0||(L[b.k][S.dk]||L[b.k]))},
    coups(){if(S.f){const c=S.f.cur;for(const q of (vu&&vu.L)||[])if(!L1.includes(q)&&q.g!=='breche')L1.push(q);const L=L1.map(q=>({q,k:q.k,g:q.g==='lacher'?'bond':g(q.g),s:q.th,e:q.th+(q.long||0),fini:fin(q.res)}));for(const q of S.f.gaps)if(!q.saute&&q.th-gt<.4)L.push({q,k:'breche',g:'tap',s:q.th,e:q.th,hors:1,fini:false});return L}
      if(S.g)return vu?vu.b.map(b=>({q:b,k:b.k,g:g(b.g),s:vu.t0+b.t-(b.long||F[b.k]||0),e:vu.t0+b.t,fini:fin(b.res)||!!b.tot})):[];
      const G=S.g3;return vu&&vu===G.sg?vu.beats.map(b=>({q:b,k:b.k,g:g(window.__P3.GEST[b.k]),s:G.t0+(b.from!=null?b.from:b.t-(F[b.k]||0)),e:G.t0+b.t,fini:fin(b.res)||!!b.tot})):[]},
    bas:()=>appuie(),haut:()=>relache(),touches:()=>S.__t||0,
    vie(){if(S.hp<9){S.__t=(S.__t||0)+9-S.hp}S.hp=S.hpMax=9;if(!S.finalDone)S.bossHp=S.bossMax},
    dessine(){peint(cx,gt)},cv:()=>toile}})();
