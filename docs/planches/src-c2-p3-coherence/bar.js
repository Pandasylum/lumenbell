/* Planche « P3 cohérence » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de ce fichier ne va dans le jeu.
   Avant = le jeu actuel ; Après = les cinq retouches (apres.js, drapeau P3C.fix). Bascule libre en plein combat ; Forme I / Forme II sautent au combat du Phare. */
(function(){
  const VER='v1';let immortel=true,run=0;
  const bar=document.createElement('div');bar.id='p3Bar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="1">Forme I</button><button data-m="2">Forme II</button><button data-m="i" class="on">Sans mort</button><button data-m="x">Masquer</button><span>'+VER+'</span></div>';
  const st=document.createElement('style');st.textContent='#p3Bar{position:fixed;left:6px;bottom:6px;z-index:99999;opacity:.92;font:12px/1 system-ui,sans-serif}#p3Bar div{display:flex;gap:3px;align-items:center}#p3Bar span{color:#99a;padding:0 6px}#p3Bar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#p3Bar button.on{background:#e8ecf8;color:#111;border-color:#fff}#p3Bar.min button:not([data-m=x]),#p3Bar.min span{display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  setInterval(()=>{try{if(S.mode!=='play'||S.paused)return;if(immortel&&S.hp<S.hpMax){S.hp=S.hpMax;hud()}if(immortel&&S.bossHp<S.bossMax*.2){S.bossHp=S.bossMax;hud()}}catch(e){}},100);
  /* un pas : du menu au combat (gp = 2 l'Ancien, puis 3 le Phare), cinématiques et cartes passées */
  async function aller(gp,my){let saut=false;const id=ORDER[gp-1];
    for(let i=0;i<80&&my===run;i++){try{if(S.mode==='menu'||!$('menu').hidden)startRun('normal',true);else if(!saut||S.phase!==id||S.mode==='dead'){jumpPhase(gp);saut=true}else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;else if(S.mode==='play')return true}catch(e){}await wait(.3)}return false}
  async function forme(n){const my=++run;
    if(!(S.mode==='play'&&S.phase===ORDER[2])){if(!await aller(2,my))return;if(!await aller(3,my))return}
    if(my!==run)return;const f=n===2?2:1;if(S.form!==f){S.form=f;S.bossHp=S.bossMax;resetPhaseState();hud();beginPlay()}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const m=b.dataset.m;
    if(m==='i'){immortel=!immortel;b.classList.toggle('on',immortel)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='1'||m==='2')forme(+m);
    else{P3C.fix=m==='b';for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===P3C.fix)}});
  window.__p3={forme};setTimeout(()=>forme(1),400);
})();
