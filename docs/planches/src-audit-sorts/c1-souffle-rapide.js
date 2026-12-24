/* C1, le souffle de feu, sort rapide à parade réduite : le vrai combat (phases I et III), rejoué pas à pas, avant / après.
   __AP : annonce 0,8 s (0,9 au Clocher en Facile), et pendant le souffle le bouclier dure un dixième de moins que le temps commun (LB.HERO_T). L'image suit : bouclier baissé, plus de protection. */
window.PLA=(()=>{const N=1/60,DE=.35,PART=.9,F1=.55,F3={easy:.9,normal:.8,hard:.8},VU={},TOT={easy:.65,normal:.325,hard:.245};let g=1,tc=0,D='normal',I=0,A=0,parti=false;
  const FLI=T.fli,B3=Object.assign({},R_T.breath),dur=LB.hero.dur;
  RUN.on=false;LB.scene.joue=()=>true;hideMenu();paused=false;el.ov.hidden=true;LEARN_BLOCK=()=>false;LB.feats.unlock=()=>{};
  const souffle=()=>R?!!(R.atk&&R.atk.kind==='breath'&&!R.atk.hits[0].done):!!G&&(G.boss.s==='fl_in'||G.boss.s==='fl_out');
  LB.hero.dur=k=>{const d=dur(k);if(window.__AP&&k==='block'&&souffle())d.act*=PART;return d};
  /* appui trop tôt : la flamme arrive sur un bouclier qui se baisse, il se brise (la casse du dôme, en bleu), puis elle touche */
  let BR=null;const stops=LB.hero.stops;LB.hero.stops=(p,o)=>{const ok=stops(p,o);if(window.__AP&&!ok&&(R?R.atk&&R.atk.kind==='breath':souffle())&&p.s==='recover'&&p.rk==='act'&&p.t<.13){BR=tc;LB.contre.reset()}return ok};
  /* les éclats partent de l'arc du bouclier (mêmes mesures que LB.drawBlock), poussés vers lui par la flamme ; bleus, comme le dôme brisé */
  const HZ=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},BLEU=['#e6faff','#8fd6f2','#3f86b4','#c9efff'];
  window.__BRISE=()=>{const u=BR==null?-1:tc-BR,DU=.62;if(u<0||u>DU)return;const c=ctx,x0=PX+60,y0=DECK-76,g0=c.globalAlpha,al=1-Math.pow(u/DU,2.2);c.save();
    if(u<.12){LB.fx.etoile(c,x0+52,y0+4,62*(1-u*4),10,.3,'#7fd0f5',.42);LB.fx.etoile(c,x0+52,y0+4,36*(1-u*5),10,.7,'#fffbe2',.45)}
    for(let i=0;i<26;i++){const m=i%2,a=-1.18+(Math.floor(i/2)+.5)*2.36/13+(HZ(i,1)-.5)*.1,k=m?.98:.72,ca=Math.cos(a),sa=Math.sin(a),pr=Math.exp(-Math.pow(a/.75,2)),ta=9+9*HZ(i,6);
      const vx=-(70+230*pr)*(.6+.7*HZ(i,2)),vy=sa*110-60*HZ(i,3)-30,e=(1-Math.exp(-3*u))/3;let px=x0+58*ca*k+vx*e*1.6,py=y0+96*sa+vy*u+520*u*u;if(py>DECK-3)py=DECK-3-Math.abs(Math.sin((py-DECK)*.05))*9*(1-u);
      const r=(HZ(i,4)-.5)*13*u+a,C=Math.max(.2,Math.abs(Math.cos(u*(7+9*HZ(i,5)))));c.globalAlpha=g0*al*(.6+.35*HZ(i,7));c.save();c.translate(px,py);c.rotate(r);c.scale(C,1);
      c.fillStyle=BLEU[1+i%2];c.beginPath();c.moveTo(-ta*.55,-ta);c.lineTo(ta*.6,-ta*.35);c.lineTo(ta*.15,ta);c.fill();c.fillStyle=BLEU[0];c.beginPath();c.moveTo(-ta*.55,-ta);c.lineTo(ta*.6,-ta*.35);c.lineTo(-ta*.1,-ta*.35);c.fill();c.restore()}
    c.restore()};
  const p3=i=>i>1,neuf=(i,m,ap)=>{g=77;Math.random=()=>(g=g*16807%2147483647)/2147483647;D=m;I=i;window.__AP=ap;applyDiff(m);T.fli=ap?F1:FLI;for(const k in B3)R_T.breath[k]=ap?F3[k]:B3[k];R=null;Q=null;newGame();if(p3(i))beginP3(true);else{G.mode='play';G.embers=makeEmbers()}(R||G).boss.wait=99;el.ov.hidden=true;paused=false;tc=0;parti=false;BR=null;LB.parfait.reset();CMT.t=9;CMT.A=null;
      for(let k=0;k<20;k++)avance();A=(VU[(i>1)+m+ap]||contact())-(i%2?TOT[m]:.1)},
    avance=()=>{if(R)rStep(N);else{step(N);rpStep()}},contact=()=>DE+(p3(I)?R_T.breath[D]:T.fli+T.flo);
  const pas=()=>{if(!parti&&tc+N>=DE){parti=true;if(R){R.healed=true;R.rage=0;R.bombe=0;rLaunch('breath')}else{G.boss.s='fl_in';G.boss.t=0}}
    if(tc<A&&tc+N>=A)press();if(tc<A+.1&&tc+N>=A+.1)LB.hero.release((R||G).pl);if(!R&&G.boss.s==='idle')G.boss.wait=99;tc+=N;__tic();avance()};
  const mesure=(i,m,ap)=>{const cl=(i>1)+m+ap;if(VU[cl]==null){VU[cl]=0;mesure(i,m,ap);VU[cl]=__MES.ct}neuf(i,m,ap);const K=contact(),a=A,S0=R||G,php=S0.php,L=PLA.scenes[i].len;let z=null,ct=null;while(tc<L){pas();if(z==null&&tc>a+.03&&S0.pl.s!=='act')z=tc;if(ct==null&&(R?R.atk&&R.atk.hits[0].done:['fl_stab','fl_rec'].includes(G.boss.s)))ct=tc}
    const ok=S0.php===php;window.__MES={K,ct,a,z,ok};
    return{contact:K,bon:ok,issue:ok?'arrêté':'touché, bouclier brisé',pistes:[{n:'Colosse',s:[[DE,K-.25,'Il inspire'],[K-.25,K,'Flamme','feu'],[K,K+.45,'Contact','feu']]},{n:'Bouclier',s:[[a,z,'Il protège','or']]}]}};
  const av=x=>"Aujourd'hui. Annonce de "+x+" s, et la même fenêtre que tous les autres coups.",tot=" Le joueur appuie un peu tôt : le bouclier l'arrête encore.",
    ap="Proposé. Annonce de 0,8 s (0,9 au Clocher en Facile), un peu plus vive. Contre le souffle, le bouclier dure un dixième de moins.",
    s=(n,x,t)=>({n,modes:['easy','normal','hard'],len:2.7,avant:av(x)+(t?tot:''),apres:ap+(t?" Le même appui, un peu tôt : le bouclier se baisse déjà, la flamme le brise et le touche. Tant qu'il est levé, il arrête toujours.":'')});
  return{titre:'Chapitre I · Le souffle de feu, sort rapide',cv,neuf,pas,peint:()=>R?renderR():render(),mesure,scenes:[s('Pont, à temps','0,85',0),s('Pont, trop tôt','0,85',1),s('Clocher, à temps','0,9 (1 en Facile)',0),s('Clocher, trop tôt','0,9 (1 en Facile)',1)]}})();
