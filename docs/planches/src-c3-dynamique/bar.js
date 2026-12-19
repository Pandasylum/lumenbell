/* Planche « C3 plus dynamique » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de cela ne va dans le jeu.
   Le combat se joue vraiment (Normal) ; le Veilleur ne meurt pas tant que « Sans mort » est allumé. Avant / Après : bascule libre, à tout moment.
   1, 2 : chaque piste s'allume ou s'éteint seule. Tenir la pause : le boss reste 5 s sans attaquer, pour voir sa pause en entier. Voir : joue le temps fort seul. */
(function(){
  const VER='v2',on={0:true,1:true,2:true};let immortel=true,run=0;
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}
  const regle=()=>{DY3_T.k=on[0]&&on[1]?1:0;LB.fx.TEMPS.k=on[0]&&on[2]?1:0};
  const bar=document.createElement('div');bar.id='dcBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-n="1" class="on">1 Pauses habitées</button><button data-n="2" class="on">2 Temps forts</button><button data-m="t">Tenir la pause</button><button data-m="c">Voir : coup porté</button><button data-m="r">Voir : cri de rage</button></div><div><button data-p="1" class="on">I Les égarés</button><button data-p="2">II Le chef</button><button data-p="3">III La souche</button><button data-p="4">III Le cerf</button><button data-m="i" class="on">Sans mort</button><button data-m="x">Masquer</button><span>'+VER+'</span></div>';
  const st=document.createElement('style');st.textContent='#dcBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#dcBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#dcBar span{color:#99a;padding:0 6px}#dcBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#dcBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#dcBar.min button:not([data-m=x]),#dcBar.min span{display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const setAB=b=>{on[0]=b;regle();for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  setInterval(()=>{try{if(immortel&&S.mode==='play'&&S.hp<S.hpMax){S.hp=S.hpMax;hud()}}catch(e){}},200);
  function aller(n){run++;for(const x of bar.querySelectorAll('[data-p]'))x.classList.toggle('on',+x.dataset.p===n);
    try{hideCard();LB.menu.hide();LB.pause.hide()}catch(e){}
    if(n===1)startRun('normal',true);else enterPhase(Math.min(n,3),{first:true});endIntro();beginPlay();
    if(n===4){S.wd={crown:1,armR:1};startPart2()}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const m=b.dataset.m;
    if(b.dataset.n){const v=!b.classList.contains('on');on[+b.dataset.n]=v;regle();b.classList.toggle('on',v)}
    else if(b.dataset.p)aller(+b.dataset.p);
    else if(m==='t'){if(S.mode==='play'&&!S.ser&&!S.cnt&&!S.roar)S.nextAt=gt+5;else{const my=run,h=setInterval(()=>{if(my!==run){clearInterval(h);return}if(S.mode==='play'&&!S.ser&&!S.cnt&&!S.roar){S.nextAt=gt+5;clearInterval(h)}},50)}}
    else if(m==='c')DY3.voir('coup');else if(m==='r')DY3.voir('rage');
    else if(m==='i'){immortel=!immortel;b.classList.toggle('on',immortel)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else setAB(m==='b')});
  window.__pl={aller,setAB};
  if(!window.__tick)setTimeout(()=>aller(1),600);
})();
