/* ---------- phases II et III : BLOCS GRIS, le temps que leurs planches soient codées ----------
   Une série de coups à bloquer, puis un contre : de quoi traverser le chapitre, rien de plus. La phase II s'écrit dans 32 à 39 (combat5 de 20-combat.js, plans de docs/planches/src-c5-p2), la phase III dans 40 à 49 ;
   chacune s'inscrit dans PHASES[n] comme 26-p1-combat.js et retire sa ligne d'ici ; le fichier disparaît avec la dernière. */
const GRIS=(()=>{const TG={pas:.9,annonce:1.5,vol:.8,contre:[.55,1.1],entree:2.6,ko:2.4},NB={easy:2,normal:3,hard:4},BX=712;
  const bloc=(c,l,h,t)=>{c.save();c.translate(BX,HY);LB.da.poly(c,[[-l/2,0],[-l*.42,-h],[l*.36,-h],[l/2,0]],t?'#8b95a8':'#4a5468');LB.da.poly(c,[[-l*.24,-h*.8],[-l*.04,-h*.8],[-l*.04,-h*.78],[-l*.24,-h*.78]],'#dfe5f0');c.restore()};
  const fini=(x)=>x.res;
  return(ph,l,h)=>({uses:[],
    entree:()=>({len:TG.entree,nom:.4,sons:[],cam:()=>null,noir:()=>0,bandes:()=>0,dessine(c){PHASES[ph].dessine(c)}}),
    sortie:()=>({len:TG.ko,sons:[],cam:()=>null,noir:()=>0,bandes:()=>0,dessine(c){PHASES[ph].dessine(c)}}),
    debut(){S.jeu={L:null,k:null}},pret(){},
    avance(){const J=S.jeu;if(J.k){if(!J.k.fait&&gt>=J.k.t+TG.contre[0]){J.k.fait=true;S.bossHp=Math.max(0,S.bossHp-LB.bossDmg(S.bossHp,seuils(),J.k.n));son('impact');LB.impact.stop();tremble(CHOC.contre);vies();if(S.bossHp<=0)gagne()}if(gt>=J.k.t+TG.contre[1]){J.k=null;S.suite=gt+LB.recup('ok')}return}
      if(!J.L){if(gt<S.suite)return;LB.rageState.check(S,seuils(),true);S.rageNext=0;const d=gt+TG.annonce;J.L=Array.from({length:NB[S.dk]},(_,i)=>({t:d+i*TG.pas,res:null}));son('fend');return}
      for(const x of J.L)if(!x.res&&gt>=x.t){if(LB.hero.stops(S.pl)){x.parf=LB.hero.perfect(S.pl,gt);LB.hero.stopped(S.pl);x.res='ok';son('arret');LB.parfait.arret(HX+84,HY-76,HY+4,x.parf,J.L.every(y=>!y.res||y.parf))}
        else{x.res='rate';LB.parfait.fin();LB.hero.hurt(S.pl,TG.pas);S.hp--;S.hits++;S.hurtT=gt;son('touche');tremble(CHOC.touche);LB.feats.hit('tap');vies();if(S.hp<=0){perd();return}}}
      if(J.L.every(fini)){if(J.L.every(x=>x.res==='ok')){J.k={t:gt,n:LB.hitDmg(1,LB.perfSeries(J.L.length,J.L.filter(x=>x.parf).length)),fait:false};son('riposte')}else S.suite=gt+LB.recup('rate');J.L=null}},
    appuie(){if(LB.hero.press(S.pl,'block',gt)){S.held=true;S.pressT=gt}},relache(){},tenue:()=>false,
    reperes:()=>(S.jeu.L||[]).filter(x=>!x.res).map(x=>({a:x.t-gt,b:x.t-gt,g:'tap'})),
    dessine(c){LB.da.rect(c,-300,-60,1560,HY+60,'#2a3142');LB.da.rect(c,-300,HY,1560,160,'#1b202c');bloc(c,l,h,S.jeu&&S.jeu.k&&S.jeu.k.fait);const J=S.jeu||{};
      for(const x of J.L||[]){const u=1-(x.t-gt)/TG.vol;if(!x.res&&u>0)LB.da.poly(c,[[-13,0],[0,-9],[13,0],[0,9]].map(q=>[q[0]+lp(BX-60,HX+80,u),q[1]+HY-150+70*u]),'#c9ced3')}
      if(J.k){const u=cl((gt-J.k.t)/TG.contre[0]);LB.da.poly(c,[[-13,0],[0,-9],[13,0],[0,9]].map(q=>[q[0]+lp(HX+50,BX,u),q[1]+HY-120]),'#ffd58a')}
      dessHeros(c,0,{beats:[],ouv:null},{})}})})();
PHASES[2]=GRIS(2,170,190);PHASES[3]=GRIS(3,200,270);
