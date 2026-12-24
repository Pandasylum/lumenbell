/* Chapitre II. Phases internes : 2 la Voix (I), 1 l'Ancien (II), 3 le Phare puis la Sans-Fond (III). window.__F : le sort imposé, à la place du tirage (ancres dans construit.js). */
window.__A=(()=>{
  const FL=['easy','normal','hard'],H=['hard'],NH=['normal','hard'];let dk0='normal',vu=null,n=0;
  LB.scene.joue=()=>false;playCine=(a,b,f)=>f();showCard=()=>{};hideMenu();LB.menu.hide();
  const sort=(i,o)=>()=>{o=o||{};S.rageN=o.apres||0;S.rageNext=o.rage||0;if(o.rage)S.rageN=o.rage;S.finalDone=false;if(o.fin){S.rageN=9;S.bossHp=1;S.rageNext=0}if(S.phase===1){S.rust=o.rouille?null:{won:true,t0:-99,st:-99,tc:-99,end:-9};S.glasN=0}window.__F=i;spawn()};
  const sorts=[
    ['volee',1,'tap',"Volée d'orbes",FL,sort(0)],['plainte',1,'tenir','La plainte (vagues de larmes)',FL,sort(1)],['eclats',1,'tap',"Pluie d'éclats",FL,sort(2)],
    ['cri',1,'rage','Le Cri, rage 1',FL,sort(0,{rage:1})],['echos',1,'rage','Les Échos, rage 2',H,sort(0,{rage:2})],['danse',1,'ultime','Danse des miroirs, dernier assaut',FL,sort(0,{fin:1}),1],
    ['harpon',2,'tap','Harpon et planche',FL,sort(0)],['ancre',2,'tap',"Combo de l'ancre",FL,sort(1)],['vague',2,'tenir','Vague et planche',FL,sort(2)],['harponancre',2,'suite',"Harpon, puis l'ancre",NH,sort(3)],['rouille',2,'tap','La Rouille (après la rage 1)',FL,sort(0,{rouille:1,apres:1})],
    ['lame',2,'rage','Lame de fond, rage 1',FL,sort(0,{rage:1})],['double',2,'rage','Double vague, rage 2',H,sort(0,{rage:2})],['glas',2,'ultime','Le glas, dernier assaut',FL,sort(0,{fin:1}),1],
    ['foudre',3,'tap','Foudre des lampes',FL,sort(0)],['pics',3,'tap','Pics du récif',FL,sort(2)],['fouet',3,'tap','Coup de tentacule',FL,sort(3)],['pierres',3,'tap','Pierres de la tour',FL,sort(4)],['faisceau',3,'tenir','Le faisceau',FL,sort(1)],['vagueroi',3,'tenir','La vague du Roi',FL,sort(6)],['maree',3,'tenir','Marée montante',FL,sort(5)],
    ['nuit',3,'rage','La nuit du Phare, rage 1',FL,sort(0,{rage:1})],['morse',3,'rage','Le morse, rage 2',H,sort(0,{rage:2})],['eblouir',3,'ultime',"L'éblouissement, dernier assaut",FL,sort(0,{fin:1}),1],
    ['anneaux',3.2,'tap','Anneaux de cloche',FL,sort(0)],['ancre2',3.2,'tenir',"La lune et l'ancre",FL,sort(1)],['cloche',3.2,'tenir','La cloche-piège',FL,sort(2)],['allerretour',3.2,'tenir','Le faisceau, aller et retour',FL,sort(3)],['eclat',3.2,'tenir',"L'éclat de la tour",FL,sort(4)],['reforme',3.2,'tenir','La reformation',FL,sort(5)],['tempete',3.2,'tenir','Tempête de cloches',FL,sort(6)],['signature',3.2,'tenir','Aller et retour, foudre au milieu',H,sort(7)],
    ['gouffre',3.2,'rage','Le gouffre, rage 1',FL,sort(0,{rage:1})],['ronde',3.2,'rage','La ronde de cloches, rage 2',H,sort(0,{rage:2})],['glas2',3.2,'ultime','Le glas, dernier assaut',FL,sort(0,{fin:1}),1]];
  const PI={1:2,2:1,3:3,3.2:3};
  return{sorts,phases:{1:'La Voix Creuse',2:"L'Ancien de Rouille",3:'Le Phare Noyé','3.2':'La Sans-Fond'},
    tables:{RECUP:[LB.RECUP,'shared/js/18-boss-diff.js'],SP:[SP,'38-spells.js'],VX:[VX,'38-spells.js'],CRI:[CRI,'38-spells.js'],LAME:[LAME,'38-spells.js'],RAIN:[RAIN,'38-spells.js'],HARPOON_FX:[HARPOON_FX,'34-p2-boss.js'],VOICE_FX:[VOICE_FX,'voir le fichier'],BEACON_FX:[BEACON_FX,'40-p3-logic.js'],PHARE_DIFF:[PHARE_DIFF,'40-p3-logic.js'],R_CNT:[R_CNT,'12-update.js'],TENIR:[TENIR,'39-tenirs.js'],DG:[DG,'voir le fichier']},
    neuf(ph,dk){dk0=dk;S=fresh(dk);const n=PI[ph];S.phase=n;S.form=1;S.full=false;S.cineDone={};enterPhase(n,{first:true});if(ph>3){S.form=2;S.bossHp=S.bossMax;resetPhaseState();hud()}beginPlay();S.learn=null;S.nextAt=1e9;window.__F=0;for(let k=0;k<30;k++)this.pas()},
    lance(s){S.pat=null;S.cnt=null;S.threats=[];S.nextAt=gt;s[5]();vu=S.pat;n++},
    pas(){gt+=1/60;rt+=1/60;S.hitstop=0;update(1/60);gameUpdate(1/60);if(S.pat&&S.pat!==vu){vu=S.pat;n++}},
    tour:()=>n,signe:()=>vu?Math.min(...vu.ths.map(h=>h.t0)):null,t:()=>gt,
    coups:()=>vu?S.threats.filter(h=>h.pat===vu&&h.real!==false&&(h.hold||h.ti!=null)&&h.k!=='slam').map(h=>({q:h,k:h.k,g:h.hold?'tenir':'tap',s:h.hold?h.ta:h.ti,e:h.hold?h.tb:h.ti,fini:!!(h.res||h.done)})):[],
    bas:()=>down(),haut:()=>up(),touches:()=>S.__t||0,
    vie(){if(S.hp<9){S.__t=(S.__t||0)+9-S.hp}S.hp=S.hpMax=9;if(!S.finalDone)S.bossHp=S.bossMax},
    dessine(){ctx=ctxMain;SC=SCm;draw()},cv:()=>cvm}})();
