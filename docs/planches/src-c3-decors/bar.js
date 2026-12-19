/* Planche « décors vivants du C3 » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de cela ne va dans le jeu.
   Avant / Après : bascule libre, à tout moment. Phase I, II, III : lance la phase, le boss reste au repos (Contempler) ou attaque (Combat, garde automatique absente).
   Décor seul : le décor est repeint par-dessus les personnages, pour le juger sans eux. Sonner la cloche : la cloche de la tour sonne, le hibou s'envole. */
const PLD=(()=>{
  let calme=true,seul=false,run=0,cur=1,ringAt=-99;
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}
  const bar=document.createElement('div');bar.id='dcBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="c" class="on">Contempler</button><button data-m="d">Décor seul</button><button data-m="x">Masquer</button><button disabled style="opacity:.6">v1</button></div><div><button data-p="1">Phase I · les égarés</button><button data-p="2">Phase II · la Ramure</button><button data-p="3">Phase III · le Bois-Sourd</button><button data-m="s">Sonner la cloche</button><button data-m="m">Menu du chapitre</button></div>';
  const st=document.createElement('style');st.textContent='#dcBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#dcBar div{display:flex;flex-wrap:wrap;gap:3px}#dcBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#dcBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#dcBar.min div:not(:first-child),#dcBar.min button:not([data-m=x]){display:none}#skip{display:none!important}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const qa=s=>bar.querySelectorAll(s);
  function aller(n){run++;cur=n;for(const x of qa('[data-p]'))x.classList.toggle('on',+x.dataset.p===n);
    try{hideCard();LB.menu.hide();LB.pause.hide()}catch(e){}
    try{if(n===1)startRun('normal',true);else enterPhase(n,{first:true});endIntro();beginPlay();S.nextAt=gt+(calme?99:1.2)}catch(e){console.log('PLD',e)}}
  /* Contempler : le boss n'attaque pas, le Veilleur ne perd pas de vie ; la carte d'entrée est passée */
  setInterval(()=>{try{if(S.mode==='card'&&S.introCard&&!S.cleared){beginPlay();S.introCard=false}
    if(S.mode==='play'){S.hp=S.hpMax;if(calme&&!S.ser&&!S.cnt&&!S.roar)S.nextAt=gt+99}
    if(performance.now()-ringAt<4000)DEC.ringBell([(performance.now()-ringAt)/1000])}catch(e){}},50);
  const ds0=drawScene;drawScene=function(c2,now){ds0(c2,now);if(seul&&S.mode==='play'){const k=c2.canvas.width/960;c2.setTransform(k,0,0,k,0,0);
    if(S.ph===3){BRANCH.set({k:'sol'});decor(c2,960,540,now,{noCortege:true,branch:BRANCH.back});BRANCH.ground(c2)}else decor(c2,960,540,now,BRANCH.broken()?{branch:BRANCH.back}:{})}};
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.p){aller(+b.dataset.p);return}
    const m=b.dataset.m;
    if(m==='c'){calme=!calme;b.classList.toggle('on',calme);b.textContent=calme?'Contempler':'Combat';try{S.nextAt=gt+(calme?99:.8)}catch(e){}}
    else if(m==='d'){seul=!seul;b.classList.toggle('on',seul)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='s'){ringAt=performance.now()}
    else if(m==='m'){run++;try{showMenu()}catch(e){try{LB.menu.show()}catch(e2){}}}
    else{DV.set(m==='b');for(const x of qa('[data-m=a],[data-m=b]'))x.classList.toggle('on',x.dataset.m===m)}});
  window.__pld={aller,set:v=>DV.set(v),seul:v=>{seul=v}};
  setTimeout(()=>aller(1),400);
  return{}})();
