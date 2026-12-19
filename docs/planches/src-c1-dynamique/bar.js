/* Planche « C1 plus dynamique » : bandeau en bas à gauche (dans l'IIFE du chapitre). Le combat se joue vraiment (Normal) ; le Veilleur ne meurt pas tant que « Sans mort » est allumé.
   Avant / Après : bascule libre, à tout moment (Avant remet les tables du jeu à leurs valeurs d'avant). 1, 2, 3 : chaque piste s'allume ou s'éteint seule.
   Charge et geyser : lance tout de suite cette attaque du Clocher. Repère de version à droite. */
(function(){
  stopsPf=()=>true;
  const VER='v2',on={0:true,1:true,2:true,3:true};let immortel=true,run=0;
  const regle=()=>{const a=n=>on[0]&&on[n];DYN_T.k=a(1)?1:0;DYN_T.geyser.k=a(1)?1:0;T.wait=a(2)?[.8,1.4]:[1.2,2.2];LB.fx.TEMPS.k=a(3)?1:0};
  const bar=document.createElement('div');bar.id='dcBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-n="1" class="on">1 Pauses habitées</button><button data-n="2" class="on">2 Reprises courtes</button><button data-n="3" class="on">3 Temps forts</button></div><div><button data-p="1" class="on">Pont</button><button data-p="2">Fonderie</button><button data-p="3">Clocher</button><button data-m="g">Charge et geyser</button><button data-m="i" class="on">Sans mort</button><button data-m="x">Masquer</button><span>'+VER+'</span></div>';
  const st=document.createElement('style');st.textContent='#dcBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#dcBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#dcBar span{color:#99a;padding:0 6px}#dcBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#dcBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#dcBar.min button:not([data-m=x]),#dcBar.min span{display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  const setAB=b=>{on[0]=b;regle();for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  setInterval(()=>{try{const s=R||Q||G;if(!immortel||!s||s.mode!=='play')return;if(s.php<DIFF.hp)s.php=DIFF.hp}catch(e){}},200);
  async function aller(n){const my=++run;for(const x of bar.querySelectorAll('[data-p]'))x.classList.toggle('on',+x.dataset.p===n);
    try{applyDiff('normal')}catch(e){}RUN.on=false;goPhase(n);await wait(.3);if(my!==run)return;try{start()}catch(e){}}
  async function geyser(){if(!R){await aller(3);for(let i=0;i<80&&!(R&&R.mode==='play');i++)await wait(.1)}
    for(let i=0;i<60&&R&&(R.atk||R.boss.s!=='idle');i++)await wait(.1);if(R&&R.mode==='play'&&!R.atk)rLaunch('charge')}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const m=b.dataset.m;
    if(b.dataset.n){const v=!b.classList.contains('on');on[+b.dataset.n]=v;regle();b.classList.toggle('on',v)}
    else if(b.dataset.p)aller(+b.dataset.p);
    else if(m==='g')geyser();
    else if(m==='i'){immortel=!immortel;b.classList.toggle('on',immortel)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else setAB(m==='b')});
  if(!window.__tick)setTimeout(()=>aller(1),600);
})();
