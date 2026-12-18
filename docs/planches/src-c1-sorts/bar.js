/* Planche lot 5 (sorts et contres C1) : bandeau en bas à gauche.
   Avant / Après / Ralenti : bascule libre en jouant. Comparer : chaque bouton de sort rejoue le sort en Avant puis en Après (garde automatique, phase I). */
(function(){
  LB.LOOP_T.capHz=1e9;
  const raf=window.requestAnimationFrame.bind(window);let k=1,r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n};
  const SORTS=[['souffle','Souffle',3.2],['chaine','Souffles enchaînés',4.2],['crochet','Double crochet',3.8],['marteau','Marteau + orbe',5.6],['rage','Rage + contre',9.5],['rocher','Fureur + rocher',8.6],['recu','Coups reçus',4.6,false]];
  const bar=document.createElement('div');bar.id='vlBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="r">Ralenti ×¼</button><button data-m="g" class="on">Garde auto</button></div>'+
    '<div>'+SORTS.map(([id,n])=>'<button data-s="'+id+'">'+n+'</button>').join('')+'<button data-s="tout">Tout comparer</button></div>';
  const lab=document.createElement('div');lab.id='vlLab';lab.hidden=true;
  const st=document.createElement('style');st.textContent='#vlBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.9;font:12px/1 system-ui,sans-serif}#vlBar div{display:flex;flex-wrap:wrap;gap:3px}#vlBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#vlBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#vlBar button.run{background:#d9a23c;color:#111}#vlLab{position:fixed;left:50%;top:14%;transform:translateX(-50%);z-index:99999;font:700 28px/1 system-ui,sans-serif;letter-spacing:.12em;color:#fff2d0;background:#0b0d16cc;padding:10px 18px;border-radius:6px;pointer-events:none}';
  document.head.appendChild(st);document.body.appendChild(bar);document.body.appendChild(lab);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown'])bar.addEventListener(ev,stop);
  const D=window.__vfxDemo,setAB=b=>{window.__vfxSet(b);for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  /* attente au temps du jeu (le ralenti l'allonge) */
  const wait=s=>new Promise(r=>{const t0=performance.now(),f=()=>{if((performance.now()-t0)/1000*k>=s)r();else setTimeout(f,30)};f()});
  let run=0;
  async function passe(id,dur,b,my,g){if(my!==run)return;D.garde(g!==false&&bar.querySelector('[data-m=g]').classList.contains('on'));setAB(b);lab.textContent=b?'APRÈS':'AVANT';lab.hidden=false;D.reset();await wait(.5);if(my!==run)return;D.play(id);await wait(dur)}
  async function comparer(list,btn){const my=++run;for(const x of bar.querySelectorAll('[data-s]'))x.classList.remove('run');btn.classList.add('run');
    if(!D.ok()){lab.textContent='Lance la phase I';lab.hidden=false;await wait(1.5);lab.hidden=true;btn.classList.remove('run');return}
    for(const [id,,dur,g] of list){await passe(id,dur,false,my,g);await passe(id,dur,true,my,g)}
    D.garde(bar.querySelector('[data-m=g]').classList.contains('on'));if(my===run){lab.hidden=true;btn.classList.remove('run');D.reset();window.__ev('G.boss.wait=1.2')}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.s){const s=b.dataset.s;comparer(s==='tout'?SORTS:SORTS.filter(x=>x[0]===s),b);return}
    const m=b.dataset.m;
    if(m==='r'){b.classList.toggle('on');setK(b.classList.contains('on')?.25:1)}
    else if(m==='g'){b.classList.toggle('on');D.garde(b.classList.contains('on'))}
    else{run++;lab.hidden=true;setAB(m!=='a')}});
  D.garde(true);
})();
