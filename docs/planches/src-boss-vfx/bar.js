/* Planches « VFX des boss, lot 8 » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de cela ne va dans le jeu.
   Avant = le jeu d'aujourd'hui ; Après = la proposition. Chaque bouton joue un moment dans le vrai jeu ; Avant / Après le rejoue. */
const PL=(()=>{
  const VER='v2';let k=1,kOld=1,frozen=false,cur=null,run=0,apres=true;
  try{LB.LOOP_T.capHz=1e9}catch(e){}
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}   /* la planche n'ouvre aucun haut fait */
  try{LB.store.set=()=>{}}catch(e){}                                                               /* ni aucune progression */
  const raf=window.requestAnimationFrame.bind(window);let r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n};
  const apr=fn=>{const my=run;setTimeout(()=>{if(my===run)try{fn()}catch(e){console.log('PL',e)}},60)};
  /* --- Chapitre II --- */
  const C2=()=>{
    const ph=id=>{S=fresh('normal');S.full=false;S.cineDone={};hideMenu();enterPhase(id,{first:true})};
    const ko=()=>{endCine();beginPlay();S.nextAt=gt+1e9;apr(()=>{S.bossHp=0;S.mode='ko';S.koT=gt;S.threats=[];S.pat=null;S.cnt=null;S.holding=false;hud()})};
    return{M:[['Phase I · la Voix Creuse',[['vin','Entrée'],['vko','Chute']]],['Phase II · l\'Ancien de Rouille',[['ain','Entrée'],['ako','Chute']]],['Phase III · le Phare Noyé',[['fin','Entrée'],['fp2','La Sans-Fond'],['fko','Chute']]]],
      G:{vin(){ph(2)},vko(){ph(2);ko()},ain(){ph(1)},ako(){ph(1);ko()},fin(){ph(3)},fp2(){ph(3);ko()},fko(){ph(3);S.form=2;ko()}},
      debut:'vin',
      cache(){try{hideCard();LB.menu.hide();LB.pause.hide()}catch(e){}},
      tenue(){if(S.mode==='card'){if(S.still)hideCard();else{beginPlay();S.nextAt=gt+1e9}}
        if(S.mode==='play'){S.hp=S.hpMax;if(!S.pat&&!S.cnt)S.nextAt=gt+1e9}}}};
  /* --- Chapitre I --- */
  const C1=()=>{
    const jeu=(S,fin)=>{S.boss.wait=1e9;apr(fin)};
    return{M:[['Phase I · le pont',[['p1in','Entrée']]],['Phase II · la Fonderie',[['p2in','Entrée'],['p2ko','Coup final']]]],
      G:{p1in(){goPhase(1);LB.card.hide();start()},
        p2in(){hideMenu();beginP2(true)},
        p2ko(){hideMenu();beginP2(true);Q.mode='play';Q.t=9;Q.wo=1;jeu(Q,()=>qFinal())},
        p3ko(){hideMenu();beginP3(true);R.mode='play';R.t=9;R.bx=BX;jeu(R,()=>startFinale())}},
      debut:'p1in',
      cache(){try{LB.card.hide();hideMenu()}catch(e){}},
      tenue(){const s=R||Q||G;if(s&&s.mode==='play'&&s.boss){s.boss.wait=1e9;if(s.boss.s==='idle')s.boss.t=Math.min(s.boss.t,3.2)}
        try{if(!el.ov.hidden&&s&&s.mode!=='play')LB.card.hide()}catch(e){}}}};
  const C=BV.ch==='c2'?C2():C1();
  const bar=document.createElement('div');bar.id='plBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="p">Rejouer</button><button data-m="r">Ralenti ×½</button><button data-m="f">Figer</button><button data-m="x">Masquer</button><span style="min-width:0">'+VER+'</span></div>'+
    C.M.map(([n,L])=>'<div><span>'+n+'</span>'+L.map(([id,t])=>'<button data-g="'+id+'">'+t+'</button>').join('')+'</div>').join('');
  const st=document.createElement('style');st.textContent='#plBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.94;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#plBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#plBar span{color:#cdd;background:#0b0d16cc;padding:7px 6px;border-radius:4px;min-width:170px}#plBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#plBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#plBar button.run{background:#d9a23c;color:#111}#plBar.min div:not(:first-child),#plBar.min button:not([data-m=x]){display:none}#skip{display:none!important}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const qa=s=>bar.querySelectorAll(s);
  function jouer(id){run++;cur=id;BV.set(apres);for(const x of qa('[data-g]'))x.classList.toggle('run',x.dataset.g===id);C.cache();try{C.G[id]()}catch(e){console.log('PL',id,e)}}
  /* tenue : après une entrée le boss reste au repos, après une chute la carte est retirée pour voir la pose finale */
  setInterval(()=>{try{if(cur)C.tenue()}catch(e){}},60);
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.g){jouer(b.dataset.g);return}
    const m=b.dataset.m;
    if(m==='r'){b.classList.toggle('on');kOld=b.classList.contains('on')?.5:1;if(!frozen)setK(kOld)}
    else if(m==='f'){frozen=!frozen;b.classList.toggle('on',frozen);setK(frozen?0:kOld)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='p'){if(cur)jouer(cur)}
    else{apres=m==='b';for(const x of qa('[data-m=a],[data-m=b]'))x.classList.toggle('on',x.dataset.m===m);BV.set(apres);if(cur)jouer(cur)}});
  BV.set(true);
  window.__pl={jouer,set:v=>{apres=v;BV.set(v)}};
  setTimeout(()=>jouer(C.debut),400);
  return{}})();
