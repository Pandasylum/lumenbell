/* Planche « bras lointain de l'Ancien » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de ce fichier ne va dans le jeu.
   Avant = le jeu actuel (les segments du bras ne sont jamais dessinés) ; Après = segments dessinés avec le dessin du bras proche. Bascule libre en plein combat. */
(function(){
  const VER='v1';let immortel=true,run=0;
  const bar=document.createElement('div');bar.id='blBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="i" class="on">Sans mort</button><button data-m="x">Masquer</button><span>'+VER+'</span></div>';
  const st=document.createElement('style');st.textContent='#blBar{position:fixed;left:6px;bottom:6px;z-index:99999;opacity:.92;font:12px/1 system-ui,sans-serif}#blBar div{display:flex;gap:3px;align-items:center}#blBar span{color:#99a;padding:0 6px}#blBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#blBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#blBar.min button:not([data-m=x]),#blBar.min span{display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  setInterval(()=>{try{if(S.mode!=='play'||S.paused)return;if(immortel&&S.hp<S.hpMax){S.hp=S.hpMax;hud()}}catch(e){}},100);
  async function ancien(){const my=++run;const id=ORDER[1];let saut=false;
    for(let i=0;i<60&&my===run;i++){try{if(S.mode==='menu'||!$('menu').hidden)startRun('normal',true);else if(!saut||S.phase!==id||S.mode==='dead'){jumpPhase(2);saut=true}else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;else if(S.mode==='play')break}catch(e){}await wait(.3)}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const m=b.dataset.m;
    if(m==='i'){immortel=!immortel;b.classList.toggle('on',immortel)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else{BL.fix=m==='b';for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===BL.fix)}});
  window.__bl={ancien};setTimeout(ancien,400);
})();
