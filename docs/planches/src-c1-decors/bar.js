/* Planche « décors vivants du C1 » : bandeau en bas à gauche (dans l'IIFE du chapitre).
   Avant / Après : bascule libre, à tout moment. Phase I, II, III : lance la phase. Contempler : le Colosse n'attaque pas (décor seul) ; Combat : il attaque, garde automatique.
   Sonner la cloche (phase III) : la grande cloche, le carillon et les corbeaux répondent. */
(function(){
  const SP0=stopsPf;stopsPf=()=>true;
  const S=()=>R||Q||G,phase=()=>R?3:Q?2:1;
  let calme=true,run=0;
  const bar=document.createElement('div');bar.id='dcBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="c" class="on">Contempler</button><button data-m="x">Masquer</button></div><div><button data-p="1">Phase I · le pont</button><button data-p="2">Phase II · la Fonderie</button><button data-p="3">Phase III · le Clocher</button><button data-m="s">Sonner la cloche</button><button data-m="m">Menu du chapitre</button></div>';
  const st=document.createElement('style');st.textContent='#dcBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#dcBar div{display:flex;flex-wrap:wrap;gap:3px}#dcBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#dcBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#dcBar.min div:not(:first-child),#dcBar.min button:not([data-m=x]){display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  const setAB=b=>{DEC.set(b);for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  /* Contempler : le Colosse reste au repos, le Veilleur ne perd pas de vie */
  setInterval(()=>{try{const s=S();if(!s||s.mode!=='play')return;s.php=99;if(calme&&s.boss.s==='idle')s.boss.wait=3}catch(e){}},200);
  async function aller(p){const my=++run;try{applyDiff('normal')}catch(e){}RUN.on=false;goPhase(p);await wait(.3);if(my!==run)return;try{start()}catch(e){}
    for(const x of bar.querySelectorAll('[data-p]'))x.classList.toggle('on',+x.dataset.p===p)}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.p){aller(+b.dataset.p);return}
    const m=b.dataset.m;
    if(m==='c'){calme=!calme;b.classList.toggle('on',calme);b.textContent=calme?'Contempler':'Combat';if(!calme){const s=S();if(s&&s.boss)s.boss.wait=.6}}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='m'){run++;try{showMenu(true)}catch(e){}}
    else if(m==='s'){if(R&&R.mode==='play')ringBell(.5);else aller(3)}
    else setAB(m==='b')});
})();
