/* Planche « Fonderie : mur du fond et four » : bandeau en bas à gauche (dans l'IIFE du chapitre).
   Avant / Après : bascule libre, à tout moment. Contempler : le Colosse n'attaque pas ; Combat : il attaque (le Veilleur ne perd pas de vie).
   Décor seul : combattants masqués, pour juger le fond. Bloc : appui du Veilleur proposé (tronçon du pont) ou bloc actuel, en mode Après. */
(function(){
  stopsPf=()=>true;
  let calme=true,run=0;
  const bar=document.createElement('div');bar.id='dcBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="k" class="on">Bloc : tronçon du pont</button><button data-m="n">Décor seul</button><button data-m="c" class="on">Contempler</button><button data-m="p">Relancer la Fonderie</button><button data-m="x">Masquer</button></div>';
  const st=document.createElement('style');st.textContent='#dcBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#dcBar div{display:flex;flex-wrap:wrap;gap:3px}#dcBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#dcBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#dcBar.min button:not([data-m=x]){display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  const setAB=b=>{FDN.set(b);for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  setInterval(()=>{try{const s=Q;if(!s||s.mode!=='play')return;s.php=99;if(calme&&s.boss.s==='idle')s.boss.wait=3}catch(e){}},200);
  async function aller(){const my=++run;try{applyDiff('normal')}catch(e){}RUN.on=false;goPhase(2);await wait(.3);if(my!==run)return;try{start()}catch(e){}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const m=b.dataset.m;
    if(m==='c'){calme=!calme;b.classList.toggle('on',calme);b.textContent=calme?'Contempler':'Combat';if(!calme&&Q&&Q.boss)Q.boss.wait=.6}
    else if(m==='k'){const v=!b.classList.contains('on');FDN.setBloc(v);b.classList.toggle('on',v);b.textContent=v?'Bloc : tronçon du pont':'Bloc : actuel'}
    else if(m==='n'){window.__nu=!window.__nu;b.classList.toggle('on',!!window.__nu)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='p')aller();
    else setAB(m==='b')});
  if(!window.__tick)setTimeout(aller,600);
})();
