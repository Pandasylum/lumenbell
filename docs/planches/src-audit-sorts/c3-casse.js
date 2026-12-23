/* C3, phase III : un tenir raté (règle de Kevin, 23 déc. 2026, tous chapitres). __AP : le dôme se brise dès qu'on lâche, dans sa couleur ; la boule ou le cerf l'atteint ensuite, et c'est là qu'il est touché. */
window.PLA=(()=>{const N=1/60;let g=1,cas='',Q=null,fin=[],t0=0,TH=[];
  LB.scene.joue=()=>false;LB.lecon.faite=()=>true;LB.consigne.neuf=()=>false;for(const k of['unlock','hit','phase','won','lost','perfect'])LB.feats[k]=()=>{};LB.still.skip=()=>false;
  const un=()=>{gt+=N;__tic();update(N)};
  const met=()=>{if(!S.held){down();if(S.held)fin.push([gt,null])}},ote=()=>{if(S.held){up();fin[fin.length-1][1]=gt}};
  const but=()=>TH.find(h=>h.g==='pass'||h.vtx),deb=h=>h.g==='pass'?h.ti-h.w:h.hs;
  const joue=()=>{const v=but(),a=deb(v),D=dgv(),f=v.g==='pass'?v.ti+.04:v.ti-D.act*.5,z=cas==='lache'?a+.62*(v.ti-(v.g==='pass'?0:D.act)-a):f;
    if(gt>=a-.1&&gt<z&&!v.fin){met();return}if(S.held){ote();v.fin=1;return}
    const n=TH.find(h=>h!==v&&!h.res&&h.g==='tap'&&h.ti-gt<.12&&h.ti>gt);if(n&&!n.ap){n.ap=gt;met();return}if(TH.some(h=>h.ap&&gt-h.ap<.08))return;};
  const pas=()=>{joue();un()};
  const neuf=(i,m,ap)=>{Q=PLA.scenes[i];cas=m;window.__AP=ap;g=77;Math.random=()=>(g=g*16807%2147483647)/2147483647;gt=100;fin=[];startRun('normal',true);enterPhase(3,{first:true});if(Q.part>1){S.part=2;S.wd={crown:1,armR:1};S.bossMax=S.bossHp=S.d.bd.hp3}beginPlay();S.nextAt=1e9;S.choc=null;
    for(let k=0;k<20;k++)un();plan([Q.sort],gt);TH=S.th.filter(h=>h.g==='pass'||h.vtx).slice(0,1).concat();S.th=S.th.filter(h=>TH.includes(h));const v=but();cas='x';while(gt<deb(v)-Q.av)un();cas=m;S.hp=S.hpMax;t0=gt};
  const mesure=(i,m,ap)=>{neuf(i,m,ap);const L=Q.len,pv=S.hp,r=x=>x-t0;let hit=0;while(gt-t0<L){pas();if(!hit&&S.hp<pv)hit=gt}const v=but(),a=deb(v),D=dgv();
    return{contact:r(hit||v.ti),bon:!hit,issue:hit?ap?'le dôme se brise, puis le sort le touche':Q.dit:'réussi',pistes:[{n:'Boss',s:[[Math.max(0,r(a)-.9),r(a),'Annonce'],[r(a),r(v.ti),v.g==='pass'?'Tenir jusqu\'au choc':'Tenir','feu']]},{n:'Bouton',s:fin.map(([x,z])=>[r(x),z==null?L:r(z),'Il tient','or'])}]}};
  return{titre:'Chapitre III · Tenir raté',NOM:{lache:'Il lâche trop tôt',bien:'Il réussit'},cv:cvm,neuf,pas,peint:()=>drawScene(ctxMain,gt),mesure,scenes:[
    {n:'Vortex',sort:'ronde',av:1,len:3.4,modes:['lache','bien'],dit:'touché dès qu\'il lâche, le dôme disparaît',avant:"Aujourd'hui. Il lâche trop tôt : le dôme disparaît sans se briser, il perd son PV tout de suite, et la boule ne l'atteint qu'après.",apres:"Proposé. Il lâche trop tôt : le dôme se brise, la boule retombe sur lui et c'est là qu'il est touché. Le reste ne change pas."},
    {n:'Charge du cerf',part:2,sort:'chg',av:1,len:3.2,modes:['lache','bien'],dit:'dôme brisé et coup au même instant',avant:"Aujourd'hui. Le dôme se brise déjà, en éclats d'or, et il est touché au même instant.",apres:"Proposé. Le dôme bleu se brise en éclats bleus, puis le coup l'atteint juste après, comme aux Chapitres II et IV."}]}})();
