/* Chapitre III. window.__F : le sort imposé, à la place du tirage (ancre dans construit.js). */
window.__A=(()=>{
  const FL=['easy','normal','hard'],H=['hard'],NH=['normal','hard'];let vu=null,n=0;
  LB.scene.joue=()=>false;
  const sort=(L,o)=>()=>{window.__F=Array.isArray(L)?L:[L];plan(window.__F,gt,o)};
  const sorts=[
    ['ecorce',1,'tap','Écorce',FL,sort('ecorce')],['roses',1,'tap','Épines et rose',FL,sort('roses')],['liane',1,'tap','Liane',FL,sort('liane')],['cortege',1,'lacher','Cortège',FL,sort('cortege')],['promeneur',1,'lacher','Promeneur',FL,sort('promeneur')],['suite1',1,'suite',"Écorce, puis la liane",NH,sort(['ecorce','liane'])],
    ['sentier',1,'rage','La forêt se referme, rage 1',FL,sort('sentier',{rage:1})],['procession',1,'rage','La procession, rage 2',H,sort('procession',{rage:2})],['foret',1,'ultime','La forêt entière, dernier assaut',FL,sort('foret',{fin:true,rage:9}),1],
    ['fouet',2,'tap','Fouet de la ramure',FL,sort('fouet')],['racine',2,'tap','Racines',FL,sort('racine')],['marcheur',2,'lacher','Marcheurs',FL,sort('marcheur')],['boule',2,'tenir','La boule du chef',FL,sort('boule')],['suite2',2,'suite','Fouet, puis racines',NH,sort(['fouet','racine'])],
    ['etreinte',2,'rage','La masse se dresse, rage 1',FL,sort('etreinte',{rage:1})],['glands',2,'rage','La pluie de glands, rage 2',H,sort('glands',{rage:2})],['ramure',2,'ultime','Double Ramure, dernier assaut',FL,()=>{window.__F=['fouet'];plan(P2.final[S.dk],gt,{fin:true,rage:9,starts:P2.finalAt[S.dk]})},1],
    ['semis',3,'tenir','Semis de ronces',FL,sort('semis')],['rondef',3,'tenir','Ronde de feuilles',FL,sort('ronde')],['vesses',3,'tap','Vesses-de-loup',FL,sort('ves')],['porteurs',3,'lacher','Porteurs',FL,sort('ports')],
    ['reveil',3,'rage','La souche se réveille, rage 1',FL,sort('rage1s',{rage:1})],['poings',3,'rage','Les poings, rage 2',H,sort('rage2s',{rage:2})],['arrache',3,'ultime',"Il s'arrache, dernier assaut",FL,sort('ults',{fin:true,rage:9}),1],
    ['lucioles',3.2,'tap','Lucioles',FL,sort('luc')],['bois',3.2,'tap','Coups de bois',FL,sort('bois')],['charge',3.2,'tenir','La charge',FL,sort('chg')],['brame',3.2,'tenir','Le brame',FL,sort('brame')],['semisc',3.2,'tenir','Semis de ronces du cerf',FL,sort('semisC')],['vessesc',3.2,'tap','Vesses du cerf',FL,sort('vesC')],['suite3',3.2,'suite','Coups de bois, puis la charge',NH,sort(['bois','chg'])],
    ['rage1c',3.2,'rage','Rage 1 du cerf',FL,sort('rage1c',{rage:1})],['rage2c',3.2,'rage','Rage 2 du cerf',H,sort('rage2c',{rage:2})],['chant',3.2,'ultime',"Le chant s'arrête, dernier assaut",FL,sort('ultc',{fin:true,rage:9}),1]];
  return{grille:.45,sorts,phases:{1:'Les Égarés',2:'Le chef et sa ramure',3:'La souche','3.2':'Le cerf'},
    tables:{RECUP:[LB.RECUP,'shared/js/18-boss-diff.js'],SP:[SP,'06-tables.js'],DG:[DG,'06-tables.js'],TENIR:[TENIR,'06-tables.js']},
    neuf(ph,dk){startRun(dk,true);enterPhase(Math.floor(ph),{first:true});if(ph>3){S.part=2;S.wd={crown:1,armR:1};S.bossMax=S.bossHp=S.d.bd.hp3}beginPlay();S.nextAt=1e9;S.sn=9;window.__F=null;for(let k=0;k<30;k++)this.pas()},
    lance(s){S.ser=null;S.cnt=null;S.roar=null;S.th=[];S.sps=[];S.nextAt=1e9;s[5]();vu=S.ser;n++},
    pas(){gt+=1/60;update(1/60);if(S.ser&&S.ser!==vu){vu=S.ser;n++}},
    tour:()=>n,signe:()=>vu?Math.min(...vu.th.map(h=>h.t0)):null,t:()=>gt,
    coups:()=>vu?vu.th.filter(h=>h.g!=='rose'&&h.res!=='skip').map(h=>({q:h,k:h.k,g:h.g==='tap'?'tap':h.g==='pass'?'tenir':h.vtx===1?'lacher':'bond',s:h.g==='pass'?h.ti-h.w:h.vtx===1?h.hs:h.ti,e:h.ti,fini:!!h.res})):[],
    bas:()=>down(),haut:()=>up(),touches:()=>S.__t||0,
    vie(){if(S.hp<9){S.__t=(S.__t||0)+9-S.hp}S.hp=S.hpMax=9;S.bossHp=S.bossMax},
    dessine(){drawScene(ctxMain,gt)},cv:()=>cvm}})();
