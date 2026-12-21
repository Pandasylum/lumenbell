/* ===== PLANCHE : une seule partie, dessinée deux fois à chaque image (à gauche le jeu actuel, à droite la proposition) ===== */
(function(){
  const PL={parts:{d:1,c:1,v:1,s:1},mode:'deux',k:1,pause:false,t:0,boucle:true};
  stopsPf=p=>{p.pfq=false;return true};
  const page=document.createElement('main');page.id='pl';page.innerHTML=PAGE;document.body.appendChild(page);
  const Z=page.querySelectorAll('canvas'),X=[...Z].map(c=>{c.width=W*dpr;c.height=H*dpr;const x=c.getContext('2d');LB.quality.attach(x);return x});
  applyDiff('normal');RUN.on=false;goPhase(1);start();
  for(let i=0;i<330;i++){if(i===318){G.mode='play';G.ix=0;G.boss.s='idle';G.boss.t=0}step(1/60);G.boss.wait=1e9;ctx=X[0];if(i%3===0||i>300)rendu(0)}
  /* une image : le même instant pour les deux. Ce que le dessin fait avancer (pas, traînées, réactions) est remis en place entre les deux */
  function rendu(b){const p=PL.parts;ctx=X[b];if(b)Object.assign(AP,p);else AP.d=AP.c=AP.v=AP.s=0;render()}
  const etat=()=>({RP:Object.assign({},RP,{ev:RP.ev.slice()}),CW:Object.assign({},CW,{dust:CW.dust.slice()}),CMT:Object.assign({},CMT),FEN:Object.assign({},FEN),a:G.trail.slice(),b:G.swTrail.slice()});
  const remet=s=>{Object.assign(RP,s.RP);Object.assign(CW,s.CW);Object.assign(CMT,s.CMT);Object.assign(FEN,s.FEN);G.trail=s.a;G.swTrail=s.b};
  const vrai=Math.random;let n=1;const alea=()=>{let z=(n*7919)%2147483646+1;Math.random=()=>(z=(z*16807)%2147483647)/2147483647};
  function image(){n++;try{if(PL.mode==='deux'){const s=etat();alea();rendu(0);remet(s);alea();rendu(1)}else{alea();rendu(PL.mode==='apres'?1:0)}}finally{Math.random=vrai}}
  function souffle(){const b=G.boss,p=G.pl;b.t=0;clearMods(b);b.s='fl_in';p.s='ready';p.t=0;PL.t=3.2}
  function avance(dt){PL.t+=dt;G.php=99;G.bhp=99;G.boss.wait=1e9;step(dt);if(PL.t>=8){PL.t=0}if(PL.boucle&&PL.t>=3.2&&PL.t-dt<3.2&&G.boss.s==='idle')souffle()}
  let last=0;function boucle(now){requestAnimationFrame(boucle);const dt=Math.min(.05,(now-last)/1000);last=now;if(document.hidden||PL.pause)return;avance(dt*PL.k);image()}
  const actif=(sel,el)=>page.querySelectorAll(sel).forEach(x=>x.setAttribute('aria-pressed',x===el));
  page.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const {vue,cadre,part,act}=b.dataset;
    if(vue){PL.mode=vue;page.dataset.vue=vue;actif('[data-vue]',b)}
    else if(cadre){page.dataset.cadre=cadre;actif('[data-cadre]',b)}
    else if(part){PL.parts[part]^=1;b.setAttribute('aria-pressed',!!PL.parts[part])}
    else if(act==='souffle')souffle();
    else if(act==='lent'){PL.k=PL.k===1?.25:1;b.setAttribute('aria-pressed',PL.k!==1)}
    else if(act==='pause'){PL.pause=!PL.pause;b.setAttribute('aria-pressed',PL.pause)}
    if(PL.pause)image()});
  page.dataset.vue='deux';page.dataset.cadre='tout';
  window.__pl={PL,avance,image,rendu,souffle,etat,remet};
  if(!window.__cap)requestAnimationFrame(boucle);
})();
