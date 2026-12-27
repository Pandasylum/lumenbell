// Le joueur des tests du Chapitre VII, phase I (la montée ; ch7-p1.js), exécuté dans la page, en temps simulé.
// o : joue, rate (un geste sur n manqué), fou (martèle), soigne (PV remis), cas : ce qu'il fait des sorts à tenir (sans : aucun dôme ; tot : lâché trop tôt ; tard : appuie une fois touché), leurre (1 : tape sur les feintes ; 'fin' : seulement sur celle qui précède l'ouverture), perce (false : ne perce pas), passes (s'arrête au bout de n combos), salles (s'arrête une fois n salles gagnées), max (secondes).
const ROBOT=async o=>{const Z=window.__lbTest.chap,img=1000/(o.hz||30),J={n:0,durs:0,types:new Set()},pret=k=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>Z.IMAGES.pret(k)?r():c.port2.postMessage(0);c.port2.postMessage(0)}),vus=new Set(),rates=new Set(),passages=new Set();let ten=null,at=0,mp=-9,fini=false;
  for(let i=0;i<o.max*1000/img;i++){const S=Z.S(),M=S.m,gt=Z.gt();if(!M||!['play','ko'].includes(S.mode)||S.mode==='ko'&&o.salles!==6||o.salles&&6-S.bossHp>=o.salles&&o.salles<6)break;if(o.soigne&&S.hp<S.hpMax)S.hp=S.hpMax;if(M.k>=0&&!Z.IMAGES.pret(M.k+1)){/* l'image de la salle se lit en temps réel */await window.__avance(img);await pret(M.k+1)}
    if(M.gagne){/* le passage part quand ce qui vient est lu, lui aussi en temps réel */const la=()=>M.k<5?Z.IMAGES.pret(M.k+2):Z.SOMMET.pret();if(!la())await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>la()?r():c.port2.postMessage(0);c.port2.postMessage(0)});if(M.pas)passages.add(M.pas)}
    if(M.p){const s=gt-M.t0-M.p.t,g=Z.suivant7();if(o.passes&&M.Q.passes.length>o.passes)break;
      if(o.cas==='tard'){const y=M.p.m.g.find(g=>g.k==='tenir'||g.k==='relâcher'?!rates.has(g)&&s>=g.a0+.36:false);if(y){rates.add(y);Z.appuie();Z.relache();J.durs++}}
      if(o.fou){if(i%5===0){Z.appuie();Z.relache()}}
      else if(ten){const cas=o.cas,tot=cas==='tot'&&(ten.k==='tenir'||ten.k==='relâcher')&&s>(ten.a0+(ten.k==='tenir'?ten.t1:ten.plein||M.p.m.plein))/2;
        if(ten.res||tot||!['tenir','relâcher'].includes(ten.k)&&gt-at>.09||ten.k==='relâcher'&&s>=(ten.plein||M.p.m.plein)+.12){Z.relache();ten=null}}
      else if(o.joue&&g){J.types.add(g.k);const tenu=g.k==='tenir'||g.k==='relâcher';if(!vus.has(g)){vus.add(g);J.n++;if(o.rate&&['bloquer','sauter','tenir','relâcher'].includes(g.k)&&++J.durs%o.rate===0)rates.add(g);if(o.cas==='sans'&&tenu)rates.add(g)}
        if(!rates.has(g)){if(g.k==='marteler'){if(s>=g.a.f&&gt-mp>.2){mp=gt;Z.appuie();Z.relache()}}
          else if(g.k==='ne rien faire'){if((o.leurre===1||o.leurre==='fin'&&M.p.m.g[M.p.m.g.indexOf(g)+1].k==='percer')&&s>g.t+.15&&!M.leurre){Z.appuie();ten=g;at=gt}}
          else if(S.pl.s==='ready'&&(g.k==='bloquer'&&g.pl-s<.1||g.k==='sauter'&&g.imp-s<.1||tenu&&o.cas!=='tard'&&g.a0-s<.1||g.k==='percer'&&o.perce!==false&&s>g.op+.25)){Z.appuie();ten=g;at=gt}}}}
    if(o.voir)await o.voir();await window.__avance(img)}
  Z.relache();const S=Z.S();return{mode:S.mode,pv:S.hp,perdus:S.hits,boss:S.bossHp,salle:S.m&&S.m.k+1,temps:+S.runT.toFixed(1),gestes:J.n,types:[...J.types].join(' '),parfaits:S.perfects,passages:passages.size}};
module.exports=ROBOT;
