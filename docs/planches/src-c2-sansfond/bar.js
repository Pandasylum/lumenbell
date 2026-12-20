/* Planche « la Sans-Fond » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de ce fichier ne va dans le jeu.
   Avant = le jeu actuel ; Après = la Sans-Fond redessinée (apres.js, drapeau SFN.fix). Bascule libre en plein combat.
   Repos : plus aucun sort ne part (pour la regarder) ; un bouton par sort lance ce sort en forme II, puis elle se repose ; Combat : le tirage du jeu reprend. */
(function(){
  const VER='v1';let immortel=true,run=0,repos=true;
  const SORTS=[['ring','Anneaux'],['moon','Ancre'],['trap','Cloche piège'],['cross','Faisceaux'],['sig','Signature'],['shard','Éclatement'],['reform','Recomposition'],['storm','Tempête'],['gulf','Gouffre'],['wheel','Ronde'],['glas','Glas']];
  const bar=document.createElement('div');bar.id='sfBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="r" class="on">Repos</button><button data-m="c">Combat</button>'+
    SORTS.map(([k,l])=>'<button data-s="'+k+'">'+l+'</button>').join('')+'<button data-m="i" class="on">Sans mort</button><button data-m="x">Masquer</button><span>'+VER+'</span></div>';
  const st=document.createElement('style');st.textContent='#sfBar{position:fixed;left:6px;bottom:6px;right:6px;z-index:99999;opacity:.92;font:12px/1 system-ui,sans-serif}#sfBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#sfBar span{color:#99a;padding:0 6px}#sfBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#sfBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#sfBar.min button:not([data-m=x]),#sfBar.min span{display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  setInterval(()=>{try{if(S.mode!=='play'||S.paused)return;if(immortel&&S.hp<S.hpMax){S.hp=S.hpMax;hud()}if(immortel&&S.bossHp<S.bossMax*.2){S.bossHp=S.bossMax;hud()}
    if(repos&&!S.pat&&!S.cnt&&S.nextAt<gt+5)S.nextAt=gt+1e6}catch(e){}},100);
  /* du menu au combat de la Sans-Fond (gp = 2 l'Ancien, puis 3 le Phare), cinématiques et cartes passées, forme II posée directement */
  async function aller(gp,my){let saut=false;const id=ORDER[gp-1];
    for(let i=0;i<80&&my===run;i++){try{if(S.mode==='menu'||!$('menu').hidden)startRun('normal',true);else if(!saut||S.phase!==id||S.mode==='dead'){jumpPhase(gp);saut=true}else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;else if(S.mode==='play')return true}catch(e){}await wait(.3)}return false}
  async function forme2(){const my=++run;
    if(!(S.mode==='play'&&S.phase===ORDER[2])){if(!await aller(2,my))return false;if(!await aller(3,my))return false}
    if(my!==run)return false;if(S.form!==2){S.form=2;S.bossHp=S.bossMax;resetPhaseState();hud();beginPlay()}return true}
  /* un sort : la file du jeu est vidée, le sort est construit par P3b (47-p3-form2-logic.js) avec le rythme du Normal, puis planifié comme spawn() le fait */
  function lance(k){S.threats.length=0;S.pat=null;S.cnt=null;S.p4glas=null;S.finalDone=false;S.rageN=Math.max(S.rageN||0,1);
    const f=1/(RHY.sp*(RHY.rage&&RHY.rage[3]||1)),rg=k==='gulf'?1:k==='wheel'?2:0,fin=k==='glas';
    if(fin)S.finalDone=true;SFN.force=rg||fin?null:k;let l;try{l=P3b(1,f,gt+.25,fin,rg||undefined)}finally{SFN.force=null}
    const q=sched(l);q.spell=l.spell;q.rage=l.rage||rg||undefined;if(fin)q.fin=1;S.nextAt=gt+1e6}
  async function sort(k){if(!await forme2())return;lance(k)}
  const marque=()=>{for(const x of bar.querySelectorAll('[data-m=r],[data-m=c]'))x.classList.toggle('on',(x.dataset.m==='r')===repos)};
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const m=b.dataset.m;
    if(b.dataset.s){repos=true;marque();sort(b.dataset.s);return}
    if(m==='i'){immortel=!immortel;b.classList.toggle('on',immortel)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='r'){repos=true;marque();forme2().then(ok=>{if(ok){S.threats.length=0;S.pat=null;S.cnt=null;S.finalDone=false;S.p4glas=null;S.nextAt=gt+1e6}})}
    else if(m==='c'){repos=false;marque();forme2().then(ok=>{if(ok)S.nextAt=gt+.5})}
    else{SFN.fix=m==='b';for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===SFN.fix)}});
  window.__sf={forme2,lance,sort};setTimeout(()=>forme2(),400);
})();
