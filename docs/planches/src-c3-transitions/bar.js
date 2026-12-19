/* Planche « entrées, sorties et transitions des boss du C3 » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de cela ne va dans le jeu.
   Avant = le jeu d'aujourd'hui ; Après = la proposition. Chaque bouton joue un moment dans le vrai jeu ; Avant / Après le rejoue. */
const PL=(()=>{
  let k=1,kOld=1,frozen=false,cur=null,run=0,apres=true;
  try{LB.LOOP_T.capHz=1e9}catch(e){}
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}   /* la planche n'ouvre aucun haut fait */
  const raf=window.requestAnimationFrame.bind(window);let r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n};
  const M=[
    ['Phase I · les égarés',[['p1in','Entrée'],['p1re','Renforts'],['p1ko','Chute']]],
    ['Phase II · le chef',[['p2in','Entrée'],['p2ko','Chute']]],
    ['Phase III · souche et cerf',[['p3in','Entrée'],['p3tr','Souche → cerf'],['p3ko','Chute']]]];
  const bar=document.createElement('div');bar.id='plBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="p">Rejouer</button><button data-m="r">Ralenti ×½</button><button data-m="f">Figer</button><button data-m="x">Masquer</button><span style="min-width:0">v4</span></div>'+
    M.map(([n,L])=>'<div><span>'+n+'</span>'+L.map(([id,t])=>'<button data-g="'+id+'">'+t+'</button>').join('')+'</div>').join('');
  const st=document.createElement('style');st.textContent='#plBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.94;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#plBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#plBar span{color:#cdd;background:#0b0d16cc;padding:7px 6px;border-radius:4px;min-width:150px}#plBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#plBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#plBar button.run{background:#d9a23c;color:#111}#plBar.min div:not(:first-child),#plBar.min button:not([data-m=x]){display:none}#skip{display:none!important}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const qa=s=>bar.querySelectorAll(s);
  const enJeu=n=>{if(n===1)startRun('normal',true);else enterPhase(n,{first:true});endIntro();beginPlay();S.nextAt=gt+99};
  const faux=(nm,back)=>{const ser={rage:9,fin:true,th:[],ns:0,np:0,cn:'fin'};S.th=[];S.ser=null;S.roar=null;S.sps=[{nm,st:gt-back,ser}];S.cfx={t0:gt,kind:'tir',ser,len:3.2};S.cnt={t0:gt,cn:'ult',ser,dmg:0,hit:true,hitAt:.9,dur:3.2,stop:0};S.last=ser;S.bossHp=0;hud()};
  const G={
    p1in(){startRun('normal',true)},
    p1re(){enJeu(1);const my=run;setTimeout(()=>{if(my===run&&S.mode==='play'){S.ga=1;arrive(1)}},900)},
    p1ko(){enJeu(1);S.arr=S.arr.map(()=>-99);const my=run;setTimeout(()=>{if(my!==run||S.mode!=='play')return;const E=SP.p1.end;S.th=[];S.ser=null;S.cnt=null;S.bossHp=0;hud();S.mode='ko';S.koT=gt;for(let i=0;i<9;i++)S.fall[i]=gt+E.boom+(TRZ.on?TRZ.fallD(SL[i].x-HXF,E):(SL[i].x-HXF)/E.speed)},900)},
    p2in(){enterPhase(2,{first:true})},
    p2ko(){enJeu(2);const my=run;setTimeout(()=>{if(my!==run||S.mode!=='play')return;S.th=[];S.ser=null;S.cnt=null;S.bossHp=0;hud();S.mode='ko';S.koT=gt},900)},
    p3in(){enterPhase(3,{first:true})},
    p3tr(){enJeu(3);const my=run;setTimeout(()=>{if(my!==run||S.mode!=='play')return;faux('ults',9);S.mode='trans';S.transT=gt;S.wd=S.wd||{};S.wd.armR=1},600)},
    p3ko(){enJeu(3);S.wd={crown:1,armR:1};startPart2();S.nextAt=gt+99;const my=run;setTimeout(()=>{if(my!==run||S.mode!=='play')return;faux('ultc',9.2);S.mode='ko';S.koT=gt},600)}};
  function jouer(id){run++;cur=id;TRZ.set(apres);for(const x of qa('[data-g]'))x.classList.toggle('run',x.dataset.g===id);try{hideCard();LB.menu.hide();LB.pause.hide()}catch(e){}try{G[id]()}catch(e){console.log('PL',id,e)}}
  /* tenue : après une entrée le boss reste au repos, après une chute la carte de fin est retirée pour voir la pose finale */
  setInterval(()=>{try{if(!cur)return;
    if(S.mode==='card'){if(S.introCard&&!S.cleared){beginPlay();S.introCard=false;S.nextAt=gt+99}else if(S.cleared)LB.card.hide()}
    if(S.mode==='play'){S.hp=S.hpMax;if(!S.ser&&!S.cnt&&!S.roar)S.nextAt=gt+99}}catch(e){}},60);
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.g){jouer(b.dataset.g);return}
    const m=b.dataset.m;
    if(m==='r'){b.classList.toggle('on');kOld=b.classList.contains('on')?.5:1;if(!frozen)setK(kOld)}
    else if(m==='f'){frozen=!frozen;b.classList.toggle('on',frozen);setK(frozen?0:kOld)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='p'){if(cur)jouer(cur)}
    else{apres=m==='b';for(const x of qa('[data-m=a],[data-m=b]'))x.classList.toggle('on',x.dataset.m===m);TRZ.set(apres);if(cur)jouer(cur)}});
  TRZ.set(true);
  window.__pl={jouer,set:v=>{apres=v;TRZ.set(v)}};
  setTimeout(()=>jouer('p1in'),400);
  return{}})();
