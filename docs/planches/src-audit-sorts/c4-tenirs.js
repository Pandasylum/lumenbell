/* C4, tenir et relâcher : le vrai combat (phases I, II et III), rejoué pas à pas. Un seul geste est joué autrement, celui de la scène (VISE) ; les autres coups sont réussis.
   __AP : trop tard le dôme éclate (aucune marge si le sort frappe, 0,3 s s'il l'entoure), relâcher jugé comme au C3, dôme qui prévient de la fatigue, tenir neutre pour le parfait, 1 s de calme au début de la phase II. */
window.PLA=(()=>{const N=1/60;let g=1,tenu=null,V=null,fin=[],cas='',Q=null,t0=0,rep=0,LQ=[];
  LB.scene.joue=()=>{};LB.lecon.faite=()=>true;LB.lecon.neuf=()=>false;LB.consigne.neuf=()=>false;LB.feats.unlock=()=>{};LB.feats.hit=()=>{};LB.feats.phase=()=>{};LB.still.skip=()=>false;
  const un=()=>{gt+=N;__tic();avance(N)};
  /* les coups en cours, en heure du combat : s début, e fin (tenir), g geste */
  const coups=()=>{if(S.f){const L=S.f.q.map(q=>({q,k:q.k,g:q.g,a:q.t0,s:q.th,e:q.th+(q.long||0)}));for(const q of S.f.gaps)if(!q.saute&&q.th-gt<.4)L.push({q,k:'breche',g:'breche',s:q.th,e:q.th});return L}
    if(S.g){const s=S.g.sc[S.g.sc.length-1];return s&&S.g.etat==='serie'?s.b.map(b=>({q:b,k:b.k,g:b.g,a:s.t0+b.t-(b.long||0)-1.2,s:s.t0+b.t-(b.long||0),e:s.t0+b.t})):[]}
    const G=S.g3,s=G.sg;return s&&!G.passage?s.beats.map(b=>({q:b,k:b.k,g:GEST[b.k]==='relache'?'lacher':GEST[b.k],a:G.t0+(b.from!=null?b.from-1.1:b.t-1.72),s:G.t0+(b.from!=null?b.from:b.t),e:G.t0+b.t})):[]};
  const clos=q=>q.res&&q.res!=='tient';
  const met=()=>{if(S.held)return;appuie();fin.push([gt,null])},ote=()=>{if(!S.held){if(fin.length&&fin[fin.length-1][1]==null)fin[fin.length-1][1]=gt;return}relache();fin[fin.length-1][1]=gt};
  const joue=()=>{const L=coups(),v=Q.k&&L.find(x=>x.k===Q.k);if(v){V=V&&V.q===v.q?Object.assign(V,V.fige?{}:v):v;if(clos(v.q)||v.q.tot)V.fige=1}
    for(const x of L)if(!LQ.some(y=>y.q===x.q))LQ.push(x);
    if(!S.held&&fin.length&&fin[fin.length-1][1]==null){fin[fin.length-1][1]=gt;if(tenu)tenu=null}
    if(V&&!clos(V.q)&&!V.q.tot&&cas){const s=V.s,e=V.e,F={tard:[[s+.15,e+.05]],tard2:[[s+.45,e+.05]],rien:[],lache:[[s-.3,s+.35*(e-s)]],juste:[[s-.65,e+.05]],long:[[s-1.05,e+.05]],avance:[[s-1.8,e+.05]],bien:[[e-1.1,e-.12]],tot6:[[e-1.5,e-.6]],avorte:[[e-1.05,e-.62]],retard:[[e-.65,e-.12]],tot11:[[e-1.75,e-1.1],[e-.8,e-.12]]}[cas];
      if(gt>=(F[0]?F[0][0]:s-.4)-.02||cas==='rien'&&gt>s-.4){const on=F.some(([a,b])=>gt>=a&&gt<b)&&!(cas==='long'&&V.cede);if(on)met();else if(!tenu)ote();if(cas==='long'&&S.held&&gt-S.pressT>LB.HERO_T.release.fatigue[S.dk]-.05)V.cede=1;return}}
    if((cas==='tard'||cas==='tard2'||cas==='retard')&&V&&V.q.res==='rate'&&gt<V.e+.05){if(!V.sh&&gt>=V.s+(cas==='tard'?.15:cas==='retard'?-.65:.45)){V.sh=1;appuie();fin.push([gt,V.e+.05])}return}   /* touché au contact : il appuie quand même, trop tard */
    if(V&&V.sh===1){V.sh=2;relache()}
    if(tenu){const x=tenu,y=L.find(z=>z.q===x.q)||x;if(x.g==='lacher'?gt>=y.e-.12||clos(x.q):x.g==='tenir'?clos(x.q):gt-S.pressT>.09){ote();tenu=null}return}
    if(V&&clos(V.q)&&S.held){ote();return}
    if(S.pl.s!=='ready')return;const c=L.filter(x=>!x.q.res&&!x.q.tot&&x.g!=='rien'&&x.g!=='libre'&&!(cas&&V&&x.q===V.q)).sort((a,b)=>a.s-b.s)[0];
    if(c&&c.s-gt<=(c.g==='lacher'?.8:c.g==='saut'&&S.g3?.2:.13)){met();tenu=c}};
  const pas=()=>{joue();un()};
  const neuf=(i,m,ap)=>{Q=PLA.scenes[i];g=77;Math.random=()=>(g=g*16807%2147483647)/2147483647;window.__AP=ap;gt=100;tenu=null;V=null;fin=[];LQ=[];cas='';LB.parfait.reset();
    commence(Q.dk||'normal',true);if(Q.ph>1)entre(Q.ph);if(Q.part>1)reprend3();const pr=()=>S.f||(S.g?S.g.pret:S.g3.pret);for(let k=0;k<900&&!pr();k++){un()}for(let k=0;k<4;k++)un();
    if(Q.rage)S.bossHp=seuils()[0];combat();S.hp=S.hpMax;
    if(Q.sort){partie3(Q.part||1);pose3(P3.seg(PARTIES[S.g3.part].w,[],null,{bl:[]}));lance3(SORTS3[Q.sort],0)}
    if(Q.k){for(let k=0;k<6000;k++){const v=coups().find(x=>x.k===Q.k);if(v&&v.s-gt<=Q.av)break;S.hp=S.hpMax;pas()}}
    cas=m==='seul'?'':m;fin=fin.filter(f=>f[1]==null);LQ=[];V=null;S.hp=S.hpMax;S.brise=S.serre=null;t0=gt};
  const NM={saut:'Saut',tap:'Coup',bloc:'Coup',cote:'Coup',lacher:'Boule',tenir:'Tenir'};
  const mesure=(i,m,ap)=>{neuf(i,m,ap);const L=Q.len,pv=S.hp;let b=null;const r=x=>x-t0;let hit=0;while(gt-t0<L){pas();if(!hit&&S.hp<pv)hit=gt}const A=[],v=V;
    if(v){const ok=v.q.res==='ok';b=ok;if(v.q.tot)A.push([Math.max(0,r(v.a)),r(v.q.tot)-.2,'Annonce'],[r(v.q.tot)-.2,r(v.q.tot),'Il éclate','feu']);else if(v.g==='lacher'&&Q.vx){const e=r(v.e),X=Q.vx(ap),f=LB.hero.dur('dodge').act;A.push([Math.max(0,e-X[0]),e-X[1],X[3]],[e-X[1],e-X[2],X[4]],[e-X[2],e,'Relâcher','feu'])}else if(v.g==='lacher')A.push([Math.max(0,r(v.a)),r(v.e)-(ap?.33:.75),'Il tourne'],[r(v.e)-(ap?.33:.75),r(v.e),'Relâcher ici','feu']);else A.push([Math.max(0,r(v.a)),r(v.s),'Annonce'],[r(v.s),r(v.e),'Sur lui','feu'])}
    for(const x of LQ)if((!v||x.q!==v.q)&&x.g!=='rien'&&x.g!=='libre'&&r(x.s)>.2&&r(x.s)<L&&!(v&&r(x.s)<r(v.e)+.2))A.push(v?[r(x.s)-.2,r(x.s),'']:[Math.max(0,r(x.s)-(x.k==='boule'?1.5:.9)),r(x.s),NM[x.g]||'Coup']);
    if(!v)A.push([0,Q.calme(ap),'Calme','vide']);
    return{contact:v?r(v.q.tot||(v.q.res==='rate'&&hit?hit:m==='juste'||m==='long'?v.e:v.s)):Q.calme(ap),bon:v?b:ap,issue:Q.issue(b,m,ap),pistes:[{n:'Boss',s:A.filter(s=>s[0]<L&&s[1]>0)},{n:'Bouton',s:fin.map(([a,z])=>[Math.max(0,r(a)),z==null?L:r(z),(z==null?t0+L:z)-a>.2?ap&&cas.includes('tard')&&!b?'Trop tard':'Il tient':'',(z==null?t0+L:z)-a>.2?'or':'ch']).filter(s=>s[0]<L&&s[1]>0)}]}};
  const issue=(ok,m,ap)=>ok?'le dôme tient':m==='rien'?'pas de dôme : touché':m==='lache'?ap?'le dôme se brise : touché':'touché, le dôme disparaît':ap?'trop tard : touché, le dôme éclate':'trop tard : touché',
    frappe={modes:['tard','lache','rien'],issue,avant:"Aujourd'hui. Le joueur appuie 0,15 s après l'arrivée du souffle : il est touché, et son appui ne montre rien.",apres:"Proposé. Un sort qui frappe ne laisse aucune marge : trop tard, il prend le coup et le dôme éclate dès qu'il appuie. Relâché trop tôt, le dôme se brise et le sort se referme sur lui. La durée du sort ne change pas."},
    entoure={modes:['tard','tard2','lache','rien'],issue,avant:"Aujourd'hui. La ronde commence, le joueur lève son dôme 0,15 s après : touché quand même.",apres:"Proposé. Un sort qui l'entoure ne le touche pas encore : 0,3 s pour lever le dôme, comme au C3. Passé ce temps, elle se referme sur lui, et le dôme éclate dès qu'il appuie."};
  return{titre:'Chapitre IV · Tenir et relâcher',issue,NOM:{tard:'0,15 s en retard',tard2:'0,45 s en retard',lache:'Il lâche trop tôt',rien:'Il ne fait rien',bien:'Au bon moment',tot6:'0,6 s trop tôt',avorte:'Il relâche trop tôt',retard:'0,45 s en retard',tot11:'1,1 s trop tôt, puis il recommence',avance:'Tenu 1,8 s en avance',juste:'Il lâche à temps',long:'Il tient trop longtemps',seul:'Combat'},cv:toile,neuf,pas,peint:()=>peint(cx,gt),mesure,scenes:[
    Object.assign({n:'Souffle',ph:1,rage:1,k:'souffle',av:1.4,len:3.6},frappe),Object.assign({n:'Ronde',ph:2,rage:1,k:'ronde',av:1.4,len:3.4},entoure),
    {n:'Relâcher',ph:3,part:2,sort:'larme',k:'larme',av:2.3,len:4,modes:['bien','tot6','tot11'],issue:(ok,m,ap)=>ok?m==='bien'?'la larme repart':m==='tot6'?'trop tôt, et ça marche quand même':'trop tôt, sans aucune conséquence':'relâché trop tôt : le dôme se brise, touché',
      avant:"Aujourd'hui, à la phase III seulement : on peut relâcher 0,75 s avant, dans toutes les difficultés. Encore plus tôt, il ne se passe rien, on recommence.",apres:"Proposé. La règle du C3 et de la phase II : on relâche dans la dernière 0,67 s en Facile, 0,33 en Normal, 0,25 en Difficile. Trop tôt, le dôme se brise et l'encre lui tombe dessus. Nouveau dessin du vortex : planche audit-c4-vortex."},
    {n:'Fatigue',dk:'hard',ph:3,part:2,sort:'flanc',k:'flanc',av:1.4,len:3.6,modes:['juste','long'],issue:(ok,m,ap)=>ok?'le dôme tient':ap?'le dôme se brise : touché':'le dôme disparaît, touché',
      avant:"Aujourd'hui, ici en Difficile : le dôme cède au bout de 2 s (2,5 en Normal, 4 en Facile), sans prévenir. Seul le C2 prévient.",apres:"Proposé. Le dôme se fend d'ambre aux trois quarts de la fatigue, comme au C2 : partout où l'on tient, C3 et C4. S'il cède, il se brise et le sort retombe sur lui."},
    {n:'En avance',dk:'easy',ph:3,part:2,sort:'flanc',k:'flanc',av:2.1,len:4,modes:['avance'],issue:(ok,m,ap)=>ap?'le dôme se voit':'protégé, mais aucun dôme',
      avant:"Aujourd'hui, au C4 : bouton tenu plus de 1,3 s avant le sort, il est protégé mais aucun dôme ne se dessine. Vu en Facile, où l'on peut tenir 4 s.",apres:"Proposé. Bouton tenu avant un tenir : le dôme se voit, dans les trois phases. Mêmes instants."},
    {n:'Parfait',ph:3,part:1,sort:'feuillet',k:'feuillet',av:1.2,len:3.4,modes:['seul'],issue:(ok,m,ap)=>ap?'arrêt simple':'compté comme un parfait',
      avant:"Aujourd'hui, au C4 seulement, un tenir réussi donne l'éclat d'or du parfait, sans rien viser.",apres:"Proposé. Comme au C2 et au C3 : un tenir réussi est un arrêt simple. Il n'aide pas le coup critique et ne le casse pas."},
    {n:'Calme',ph:2,len:3.2,modes:['seul'],calme:ap=>ap?1:P2T.debut,issue:(ok,m,ap)=>ap?'1 s pour se mettre en place':"il attaque tout de suite",
      avant:"Aujourd'hui, la phase II lance sa première attaque 0,4 s après l'entrée. Au C1 : 0,6 s à la phase II, 0,7 s à la phase III.",apres:"Proposé. 1 s de calme au début de chaque phase, partout, comme à la phase I."}]}})();
