// Le joueur des tests du Chapitre VI (ch6-p1.js, ch6-p2.js), exécuté dans la page, en temps simulé. o : joue, rate (un geste sur n manqué), fou (martèle), soigne (PV remis), seul (un seul sort), max (secondes).
const ROBOT=async o=>{const Z=window.__lbTest.chap,J={n:0,durs:0,ids:new Set(),court:9};let ten=null,at=0,mp=-9,vus=new Set(),rates=new Set(),der=-9;
  for(let i=0;i<o.max*30;i++){const S=Z.S(),F=S.f,gt=Z.gt();if(!F||S.mode!=='play')break;const t=gt-F.t0;J.ids.add(F.id);if(o.soigne&&S.hp<S.hpMax)S.hp=S.hpMax;
    if(o.seul&&F.id!==o.seul)break;if(o.seul&&F.p.id==='repos')break;
    if(o.fou){if(i%5===0){Z.appuie();Z.relache()}}
    else if(ten){if(ten.res||ten.k!=='tenir'&&gt-at>.09||ten.k==='tenir'&&ten.rel&&t>=ten.t-.12){Z.relache();ten=null}}
    else if(o.joue&&F.p&&F.p.id!=='repos'&&!F.k){const g=F.G.find(g=>!g.res&&!(g.k==='ouv'&&!g.ouvert));
      if(g){if(!vus.has(g)){vus.add(g);J.n++;if(o.rate&&/tap|saut|tenir/.test(g.k)&&++J.durs%o.rate===0)rates.add(g)}/* seulement un geste qui coûte un PV */
        if(!rates.has(g)){if(g.k==='mart'){if(t>=g.from&&gt-mp>.2){mp=gt;Z.appuie();Z.relache()}}
          else if(S.pl.s==='ready'&&((g.k==='tap'||g.k==='saut')&&g.t-t<.1||g.k==='tenir'&&g.a-t<.1||g.k==='ouv'&&t>g.from+.25)){if(g.k!=='ouv'){J.court=Math.min(J.court,gt-der);der=gt}Z.appuie();ten=g;at=gt}}}}
    await window.__avance(1000/30)}
  const S=Z.S();return{mode:S.mode,pv:S.hp,perdus:S.hits,boss:S.bossHp,temps:+S.runT.toFixed(1),gestes:J.n,court:+J.court.toFixed(2),ids:[...J.ids].filter(Boolean).join(' '),bl:S.f.bl,rages:S.rageN,der:S.f.id}};
module.exports=ROBOT;
