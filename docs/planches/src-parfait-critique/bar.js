/* Planche « Parfait et critique lisibles » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de cela ne va dans le jeu.
   Le vrai Chapitre I (Normal), où le parfait et le critique sont codés (LB.parfait, shared/js/29-parfait.js) ; Avant = LB.parfait.T.k à 0. Le Veilleur arrête tout seul tant que « Je joue » est éteint, et ne meurt pas.
   Tout parfait : chaque série finit en critique. Un sur deux : le second arrêt d'une série est hors fenêtre (série rompue). Aucun parfait : contres simples. */
(function(){
  const VER='v2';let mode='tous',run=0;
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=LB.feats.perfect=()=>{}}catch(e){}
  try{LB.store.set=()=>{}}catch(e){}
  const sp0=stopsPf;
  stopsPf=function(p,o){if(mode==='jeu')return sp0(p,o);p.pfq=mode==='tous'||(mode==='demi'&&PF.n%2===0);return true};
  const bar=document.createElement('div');bar.id='pcBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-g="tous" class="on">Tout parfait</button><button data-g="demi">Un sur deux</button><button data-g="zero">Aucun parfait</button><button data-g="jeu">Je joue</button></div><div><button data-p="1" class="on">Pont</button><button data-p="2">Fonderie</button><button data-p="3">Clocher</button><button data-m="x">Masquer</button><span>'+VER+'</span></div>';
  const st=document.createElement('style');st.textContent='#pcBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#pcBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#pcBar span{color:#99a;padding:0 6px}#pcBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#pcBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#pcBar.min button:not([data-m=x]),#pcBar.min span{display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  setInterval(()=>{try{const s=R||Q||G;if(!s||s.mode!=='play')return;if(s.php<DIFF.hp)s.php=DIFF.hp}catch(e){}},200);
  async function aller(n){const my=++run;for(const x of bar.querySelectorAll('[data-p]'))x.classList.toggle('on',+x.dataset.p===n);
    try{applyDiff('normal')}catch(e){}RUN.on=false;goPhase(n);await wait(.3);if(my!==run)return;try{start()}catch(e){}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const m=b.dataset.m;
    if(b.dataset.g){mode=b.dataset.g;for(const x of bar.querySelectorAll('[data-g]'))x.classList.toggle('on',x===b)}
    else if(b.dataset.p)aller(+b.dataset.p);
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else{LB.parfait.T.k=m==='b'?1:0;if(m!=='b')LB.parfait.reset();for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',x.dataset.m===m)}});
  window.__pc={aller,mode:v=>{mode=v}};
  if(!window.__tick)setTimeout(()=>aller(1),600);
})();
