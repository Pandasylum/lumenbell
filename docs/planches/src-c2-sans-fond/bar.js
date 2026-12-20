/* Planche « La Sans-Fond » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de ce fichier ne va dans le jeu.
   Avant = le jeu actuel ; Après = la Sans-Fond refaite (apres.js, drapeau SFP.fix). Bascule libre en plein combat.
   Les boutons de sort font rejouer en boucle un seul sort de la forme II (temps du jeu inchangés) ; « Au hasard » rend la main au jeu. */
(function(){
  const VER='v4';let immortel=true,run=0;
  const SORTS=[['','Au hasard'],['cross','Faisceaux'],['ring','Anneaux'],['moon','Ancre'],['trap','Cloches'],['shard','Éclat'],['reform','Recomposition'],['storm','Tempête'],['gulf','Gouffre'],['rain','Ronde'],['glas','Glas']];
  const bar=document.createElement('div');bar.id='sfBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="1">Forme I</button><button data-m="2">Forme II</button><button data-m="n">Naissance</button><button data-m="i" class="on">Sans mort</button><button data-m="x">Masquer</button><span>'+VER+'</span></div><div class="s">'+SORTS.map(([k,l])=>'<button data-s="'+k+'"'+(k?'':' class="on"')+'>'+l+'</button>').join('')+'</div>';
  const st=document.createElement('style');st.textContent='#sfBar{position:fixed;left:6px;bottom:6px;z-index:99999;opacity:.92;font:12px/1 system-ui,sans-serif;display:flex;flex-direction:column;gap:3px}#sfBar div{display:flex;gap:3px;align-items:center;flex-wrap:wrap}#sfBar span{color:#99a;padding:0 6px}#sfBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#sfBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#sfBar.min button:not([data-m=x]),#sfBar.min span{display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  setInterval(()=>{try{if(S.mode!=='play'||S.paused)return;if(immortel&&S.hp<S.hpMax){S.hp=S.hpMax;hud()}if(immortel&&S.bossHp<S.bossMax*.2){S.bossHp=S.bossMax;hud()}}catch(e){}},100);
  async function aller(gp,my){let saut=false;const id=ORDER[gp-1];
    for(let i=0;i<80&&my===run;i++){try{if(S.mode==='menu'||!$('menu').hidden)startRun('normal',true);else if(!saut||S.phase!==id||S.mode==='dead'){jumpPhase(gp);saut=true}else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;else if(S.mode==='play')return true}catch(e){}await wait(.3)}return false}
  async function forme(n){const my=++run;
    if(!(S.mode==='play'&&S.phase===ORDER[2])){if(!await aller(2,my))return;if(!await aller(3,my))return}
    if(my!==run)return;const f=n===2?2:1;if(S.form!==f){S.form=f;S.bossHp=S.bossMax;resetPhaseState();hud();beginPlay()}}
  function relance(){try{if(S.mode!=='play')return;S.pat=null;S.cnt=null;S.threats=[];S.nextAt=gt+.3}catch(e){}}
  async function sort(k){SFP.sort=k||null;for(const x of bar.querySelectorAll('[data-s]'))x.classList.toggle('on',x.dataset.s===k);if(k&&S.form!==2)await forme(2);relance()}
  async function naissance(){await forme(1);if(S.mode!=='play')return;S.threats=[];playCine(3,'p2',()=>{S.form=2;S.bossHp=S.bossMax;resetPhaseState();hud();beginPlay()})}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();if(b.dataset.s!=null)return sort(b.dataset.s);const m=b.dataset.m;
    if(m==='i'){immortel=!immortel;b.classList.toggle('on',immortel)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='1'||m==='2')forme(+m);
    else if(m==='n')naissance();
    else{SFP.fix=m==='b';for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===SFP.fix)}});
  window.__sf={forme,sort,naissance};setTimeout(()=>forme(2),400);
})();
