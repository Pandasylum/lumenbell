/* Bandeau de la planche (dans l'IIFE du chapitre ; rien de cela ne va dans le jeu). Avant = le jeu d'aujourd'hui, Après = la proposition.
   Chaque bouton joue un moment dans le vrai jeu ; le Veilleur y répond tout seul, dans les temps, pour que le contre parte. */
const PL=(()=>{
  let k=1,kOld=1,frozen=false,cur=null,run=0,apres=true,rate=false,wait=[];
  try{LB.LOOP_T.capHz=1e9}catch(e){}
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}
  const raf=window.requestAnimationFrame.bind(window);let r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}try{tick()}catch(e){}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n};
  const M=[
    ['Le boss',[['entree','Entrée'],['repos','Repos'],['coup','Coup reçu'],['fin','Fin']]],
    ['Sorts et contres',[['marcheur','Marcheur'],['fouet','Fouet'],['racine','Racine'],['boule','Boule'],['rate','Sort raté']]],
    ['Rages',[['r1','Rage 1'],['r2','Rage 2'],['assaut','Dernier assaut']]]];
  const bar=document.createElement('div');bar.id='plBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="p">Rejouer</button><button data-m="r">Ralenti</button><button data-m="f">Figer</button><button data-m="n" class="on">Nouveau fond</button><button data-m="x">Masquer</button><i>v2</i></div>'+
    M.map(([n,L])=>'<div><span>'+n+'</span>'+L.map(([id,t])=>'<button data-g="'+id+'">'+t+'</button>').join('')+'</div>').join('');
  const st=document.createElement('style');st.textContent='#plBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.94;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#plBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#plBar span{color:#cdd;background:#0b0d16cc;padding:7px 6px;border-radius:4px;min-width:104px}#plBar i{color:#9ab;font-style:normal;padding:0 4px}#plBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#plBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#plBar button.run{background:#d9a23c;color:#111}#plBar.min div:not(:first-child),#plBar.min button:not([data-m=x]):not([data-m=a]):not([data-m=b]):not([data-m=p]),#plBar.min i{display:none}@media(max-height:480px){#plBar{font-size:10px}#plBar button{padding:5px 6px}#plBar span{padding:5px 4px;min-width:84px}}#skip{display:none!important}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const qa=s=>bar.querySelectorAll(s);
  const at=(d,f)=>wait.push([gt+d,f,run]);
  const enJeu=()=>{enterPhase(2,{first:true});endIntro();beginPlay();S.nextAt=gt+999};
  const sort=(L,o,d)=>{enJeu();at(d==null?1.2:d,()=>{plan(L,gt,o||{})})};
  const G={
    entree(){enterPhase(2,{first:true})},repos(){enJeu()},
    coup(){enJeu();at(1.2,()=>{S.cnt={t0:gt,cn:'boule',ser:{th:[]},dmg:1,hit:false,hitAt:.42,dur:2,stop:.09}});},
    marcheur(){sort(['marcheur'])},fouet(){sort(['fouet'])},racine(){sort(['racine'])},boule(){sort(['boule'])},
    rate(){rate=true;sort(['fouet'])},
    r1(){enJeu();S.rgE=0;at(.8,()=>{S.roar={t0:gt,t1:gt+1.6,n:1};S.shake=10});at(2.5,()=>plan(['etreinte'],gt,{rage:1}))},
    r2(){enJeu();at(.8,()=>{S.roar={t0:gt,t1:gt+1.6,n:2};S.shake=10});at(2.5,()=>plan(['glands'],gt,{rage:2}))},
    assaut(){enJeu();S.finalDone=true;at(.8,()=>{S.roar={t0:gt,t1:gt+1.6,n:9};S.shake=10;plan(P2.final[S.dk],S.roar.t1,{fin:true,rage:9,starts:P2.finalAt[S.dk]})})},
    fin(){enJeu();S.finalDone=true;at(1,()=>{const ser={rage:9,fin:true,th:[],ns:0,np:0,cn:'fin',b0:gt-9};S.th=[];S.ser=null;S.last=ser;S.cfx={t0:gt,kind:'ult',ser,len:3.4};S.bossHp=0;hud();S.mode='ko';S.koT=gt})}};
  /* le Veilleur répond seul */
  function auto(){if(S.mode!=='play'||rate)return;let T=null;for(const th of S.th){if(th.res||th.g==='rose')continue;if(!T||th.ti<T.ti)T=th}if(!T){if(S.held)up();return}
    if(T.g==='tap'){if(S.held&&gt-S.pressT>.1)up();if(!S.held&&T.ti-gt<.09)down()}
    else if(T.g==='rel'){if(!S.held&&T.ti-gt<1.35&&T.ti-gt>.7)down();if(S.held&&T.ti-gt<.07)up()}
    else if(T.g==='pass'){if(!S.held&&gt>T.ti-T.w-.45)down()}
    if(S.held&&T.g==='rel'&&S.th.some(x=>x.k==='pass'&&x.res==='ok'&&x.ser===T.ser)&&T.ti-gt>1.5)up()}
  function tick(){for(let i=0;i<wait.length;i++){const w=wait[i];if(w[2]!==run){wait.splice(i--,1);continue}if(gt>=w[0]){wait.splice(i--,1);w[1]()}}
    if(!cur)return;auto();
    if(S.mode==='card'){if(S.introCard&&!S.cleared){beginPlay();S.introCard=false;S.nextAt=gt+999}else if(S.cleared)LB.card.hide()}
    if(S.mode==='play'){S.hp=S.hpMax;S.bossHp=Math.max(S.bossHp,3);if(!S.ser&&!S.cnt&&!S.roar)S.nextAt=gt+999}}
  const plier=v=>{bar.classList.toggle('min',v);bar.querySelector('[data-m=x]').textContent=v?'Boutons':'Masquer'};
  function jouer(id){if(innerHeight<480)plier(true);run++;rate=false;wait=[];cur=id;NV.on=apres;if(S.held)up();for(const x of qa('[data-g]'))x.classList.toggle('run',x.dataset.g===id);try{hideCard();LB.menu.hide();LB.pause.hide()}catch(e){}S.brk={};try{G[id]()}catch(e){console.log('PL',id,e.stack)}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.g){jouer(b.dataset.g);return}
    const m=b.dataset.m;
    if(m==='r'){b.classList.toggle('on');kOld=b.classList.contains('on')?.3:1;if(!frozen)setK(kOld)}
    else if(m==='f'){frozen=!frozen;b.classList.toggle('on',frozen);setK(frozen?0:kOld)}
    else if(m==='x'){plier(!bar.classList.contains('min'))}
    else if(m==='n'){NF.neuf=!NF.neuf;b.classList.toggle('on',NF.neuf)}
    else if(m==='p'){if(cur)jouer(cur)}
    else{apres=m==='b';NV.on=apres;for(const x of qa('[data-m=a],[data-m=b]'))x.classList.toggle('on',x.dataset.m===m)}});
  window.__pl={jouer,set:v=>{apres=v;NV.on=v}};
  if(!/noauto/.test(location.hash))setTimeout(()=>jouer('repos'),400);
  return{}})();
