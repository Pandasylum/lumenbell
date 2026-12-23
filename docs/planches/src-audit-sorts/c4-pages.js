/* C4, le long flot de pages des Frères : le vrai combat (phase I), rejoué pas à pas par un joueur qui réussit.
   __AP : le dessin proposé (c4-pages-dessin.js), le Veilleur arrêté sous son dôme pendant le tenir. Mêmes instants, même durée. */
window.PLA=(()=>{const N=1/60,al={};let Q=null,g=1,tenu=null,LQ=[],G0=0;
  LB.scene.joue=(a,f)=>{};LB.lecon.faite=()=>true;LB.lecon.neuf=()=>false;LB.consigne.neuf=()=>false;LB.feats.unlock=()=>{};LB.feats.hit=()=>{};LB.still.skip=()=>false;
  /* scène 0 : le combo du Normal qui porte le long flot ; scène 1 : la rage 2 du Difficile. On rejoue en silence jusqu'à 1,9 s avant le tenir. */
  const AVT=1.9,VRAI={normal:RANGS.normal.slice(),hard:RANGS.hard.slice()};
  const avance0=()=>{gt+=N;__tic();avance(N)},neuf=(i,m,ap)=>{Q=PLA.scenes[i];S.brise=S.serre=null;g=77;Math.random=()=>(g=g*16807%2147483647)/2147483647;window.__AP=ap;gt=100;tenu=null;LQ=[];RANGS.normal=VRAI.normal.slice();RANGS.hard=VRAI.hard.slice();
    if(Q.r2)RANGS.hard[0]=RANGS.hard[1]=RANGS.hard[2]='l';else RANGS.normal[0]='mPl';
    commence(m,true);S.f.ent=null;combat();S.suite=gt+.1;let n=0;
    for(let k=0;k<6000;k++){const F=S.f,q=F.q.find(q=>q.long&&q.k==='pages');if(Q.r2&&!n&&F.br.filter(b=>b.passe).length>1){n=1;S.bossHp=6}if(q&&q.th-gt<=AVT)break;S.hp=S.hpMax;pas()}LQ=LQ.filter(q=>q.th>gt)};
  const joueur=()=>{const F=S.f;let c=null;for(const q of F.q){if(!LQ.includes(q))LQ.push(q);if(!q.res&&(!c||q.th<c.th))c=q}for(const q of F.gaps)if(!q.saute&&q.th-gt<.4&&(!c||q.th<c.th))c=Object.assign(q,{g:'breche'});
    if(tenu){const q=tenu;if(q.g==='lacher'?gt>=q.th-.12:q.g==='tenir'?q.res&&q.res!=='tient'||Q.lache&&q.long&&gt>=q.th+Q.lache*q.long:gt-S.pressT>.09){q.fin=gt;relache();tenu=null}}
    else if(c&&S.pl.s==='ready'&&c.th-gt<=(c.g==='lacher'?.8:.15)){c.deb=gt;appuie();tenu=c}};
  const pas=()=>{joueur();avance0()};
  const mesure=(i,m,ap)=>{neuf(i,m,ap);const L=PLA.scenes[i].len,t0=gt,pv=S.hp;let hit=0;while(gt-t0<L){pas();if(!hit&&S.hp<pv)hit=gt}const r=x=>x-t0,A=[],V=[],ok=S.hp===pv;let K=0;
    const NM={gel:'Gel',lance:'Lance'};
    for(const q of LQ){if(q.k==='pages'){K=r(q.th);A.push([r(q.t0),K,'Les pages sortent'],[K,r(q.th+q.long),ap?'Elles tournent autour de lui':'Elles passent en ligne','feu'])}else if(NM[q.k])A.push([Math.max(0,r(q.t0)),r(q.th),NM[q.k]]);
      if(q.deb!=null&&r(q.deb)>=0)V.push([r(q.deb),r(q.fin==null?q.deb+.1:q.fin),q.g==='tenir'?ap?'Il tient, sous son dôme':'Il tient, sans dôme':q.g==='lacher'?'Tenir, relâcher':'',q.g==='tenir'?'or':q.g==='lacher'?'or':'ch'])}
    return{contact:hit?r(hit):K,bon:ok,issue:ok?ap?'le sort tourne, le dôme tient':'pas de côté gardé, rien autour de lui':ap?'le dôme se brise : touché':'touché',pistes:[{n:'Frère',s:A.filter(s=>s[0]<L)},{n:'Bouton',s:V.filter(s=>s[0]<L)}]}};
  const AV="Aujourd'hui. Seize pages filent en ligne et il faut garder le bouton enfoncé, mais rien ne le dit : elles ne tournent pas autour de lui, et aucun dôme ne se lève. À l'image, c'est un pas de côté qui dure.",
    AP="Proposé. Les pages sortent du registre une à une et tournent autour du Veilleur, derrière lui puis devant. Il s'arrête sous son dôme ; elles accélèrent, se resserrent, puis retombent dans la neige. Mêmes instants, même durée : 1,5 s.";
  const AV2="Aujourd'hui, en rage 2 du Difficile, les trois Frères de derrière lancent le même flot : même défaut, il faut tenir et rien ne tourne autour de lui.",AP2="Proposé. Les trois Frères se partagent les pages : elles viennent de derrière et ferment le même anneau. Même durée qu'aujourd'hui : 1,3 s.";
  return{titre:'Chapitre IV · Le long flot de pages',cv:toile,neuf,pas,peint:()=>peint(cx,gt),mesure,scenes:[{n:'Combat',modes:['normal'],len:6,avant:AV,apres:AP},{n:'Il lâche trop tôt',lache:.45,modes:['normal'],len:5,avant:"Aujourd'hui. Il lâche au milieu du flot : il est touché, sans dôme et sans que rien ne se casse.",apres:"Proposé. Il lâche trop tôt : le dôme se brise, les pages s'abattent sur lui, le touchent, puis s'éparpillent dans la neige."},{n:'Rage 2',r2:1,modes:['hard'],len:5.4,avant:AV2,apres:AP2}]}})();
