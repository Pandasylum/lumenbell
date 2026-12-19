/* Planche « décors vivants du C2 » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de ce fichier ne va dans le jeu.
   Avant / Après : bascule libre, à tout moment. Phase I, II, III : lance la phase (cinématique d'entrée passée). Contempler : le boss n'attaque pas, le Veilleur ne perd pas de vie
   (décor seul) ; Combat : il attaque normalement. */
(function(){
  let calme=true,run=0;
  const bar=document.createElement('div');bar.id='dcBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="c" class="on">Contempler</button><button data-m="x">Masquer</button></div><div><button data-p="1">Phase I · la salle des miroirs</button><button data-p="2">Phase II · la cale</button><button data-p="3">Phase III · les récifs</button></div>';
  const st=document.createElement('style');st.textContent='#dcBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#dcBar div{display:flex;flex-wrap:wrap;gap:3px}#dcBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#dcBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#dcBar.min div:not(:first-child),#dcBar.min button:not([data-m=x]){display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  const setAB=b=>{DEC.set(b);for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  setInterval(()=>{try{if(S.mode!=='play'||S.paused)return;if(calme){S.hp=S.hpMax;if(!S.pat&&!S.cnt&&!S.threats.length)S.nextAt=gt+3}}catch(e){}},200);
  async function aller(p){const my=++run;for(const x of bar.querySelectorAll('[data-p]'))x.classList.toggle('on',+x.dataset.p===p);const id=ORDER[p-1];
    for(let i=0;i<60&&my===run;i++){try{if(S.mode==='menu'||!$('menu').hidden)startRun('normal',true);else if(S.phase!==id||S.mode==='dead')jumpPhase(p);else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;else if(S.mode==='play')break}catch(e){}await wait(.3)}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.p){aller(+b.dataset.p);return}
    const m=b.dataset.m;
    if(m==='c'){calme=!calme;b.classList.toggle('on',calme);b.textContent=calme?'Contempler':'Combat';if(!calme)try{S.nextAt=gt+.8}catch(e){}}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else setAB(m==='b')});
})();
