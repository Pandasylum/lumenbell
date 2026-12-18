/* Planche lot 5 (sorts et contres C1) : bandeau Avant / Après / Ralenti, en bas à gauche. */
(function(){
  LB.LOOP_T.capHz=1e9;
  /* ralenti : l'horloge des images passe à 1/4 (le jeu entier ralentit, ses durées ne changent pas) */
  const raf=window.requestAnimationFrame.bind(window);let k=1,r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n};
  const bar=document.createElement('div');bar.id='vlBar';
  bar.innerHTML='<button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="r">Ralenti ×¼</button><button data-s="chaine">Souffles enchaînés</button><button data-s="crochet">Double crochet</button><button data-s="marteau">Marteau</button><button data-s="fureur">Fureur</button><button data-s="orbe">Orbe</button>';
  const st=document.createElement('style');st.textContent='#vlBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;gap:3px;opacity:.88;font:12px/1 system-ui,sans-serif}#vlBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#vlBar button.on{background:#e8ecf8;color:#111;border-color:#fff}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown'])bar.addEventListener(ev,stop);
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){window.__vfxSort[b.dataset.s]();b.blur();return}const m=b.dataset.m;
    if(m==='r'){b.classList.toggle('on');setK(b.classList.contains('on')?.25:1)}
    else{window.__vfxSet(m!=='a');for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',x===b)}
    b.blur()});
})();
