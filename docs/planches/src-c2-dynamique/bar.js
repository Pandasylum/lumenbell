/* Planche « C2 plus dynamique » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de ce fichier ne va dans le jeu. Le combat se joue vraiment (Normal).
   Avant / Après : bascule libre, à tout moment. 1, 2 : chaque piste s'allume ou s'éteint seule. Sans mort : le Veilleur ne perd pas de vie.
   Pauses longues : le boss attend 4 s entre deux séries, pour regarder sa pause (éteint = le vrai rythme du jeu). */
(function(){
  const VER='v3',on={0:true,1:true,2:true};let immortel=true,longue=false,run=0,vu=null;
  const regle=()=>{DYN_T.k=on[0]&&on[1]?1:0;LB.fx.TEMPS.k=on[0]&&on[2]?1:0};
  const bar=document.createElement('div');bar.id='dcBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-n="1" class="on">1 Pauses habitées</button><button data-n="2" class="on">2 Temps forts</button><button data-m="l">Pauses longues</button></div><div><button data-p="1">I · la Voix</button><button data-p="2">II · l’Ancien</button><button data-p="3">III · le Phare</button><button data-p="4">III · la Sans-Fond</button><button data-m="i" class="on">Sans mort</button><button data-m="x">Masquer</button><span>'+VER+'</span></div>';
  const st=document.createElement('style');st.textContent='#dcBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#dcBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#dcBar span{color:#99a;padding:0 6px}#dcBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#dcBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#dcBar.min button:not([data-m=x]),#dcBar.min span{display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  const setAB=b=>{on[0]=b;regle();for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  setInterval(()=>{try{if(S.mode!=='play'||S.paused)return;if(immortel&&S.hp<S.hpMax){S.hp=S.hpMax;hud()}
    const idle=!S.pat&&!S.cnt;if(longue&&idle&&vu!==S.nextAt&&S.nextAt-gt<4){S.nextAt=gt+4;vu=S.nextAt}}catch(e){}},100);
  async function aller(p){const my=++run;for(const x of bar.querySelectorAll('[data-p]'))x.classList.toggle('on',+x.dataset.p===p);const gp=Math.min(p,3),id=ORDER[gp-1];let saut=false;
    for(let i=0;i<60&&my===run;i++){try{if(S.mode==='menu'||!$('menu').hidden)startRun('normal',true);else if(!saut||S.phase!==id||S.mode==='dead'){jumpPhase(gp);saut=true}else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;else if(S.mode==='play'){if(p===4&&S.form!==2){S.form=2;S.bossHp=S.bossMax;resetPhaseState();hud();beginPlay()}break}}catch(e){}await wait(.3)}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const m=b.dataset.m;
    if(b.dataset.n){const v=!b.classList.contains('on');on[+b.dataset.n]=v;regle();b.classList.toggle('on',v)}
    else if(b.dataset.p)aller(+b.dataset.p);
    else if(m==='l'){longue=!longue;b.classList.toggle('on',longue)}
    else if(m==='i'){immortel=!immortel;b.classList.toggle('on',immortel)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else setAB(m==='b')});
})();
