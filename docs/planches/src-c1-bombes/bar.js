/* Planche v5 : Avant (le jeu : boule de feu après pierres et grêle, rien après ondes et souffle) / Après (bombe) ; un bouton par sort à distance, en Difficile seconde vie, garde automatique. */
(function(){
  LB.LOOP_T.capHz=1e9;
  const raf=window.requestAnimationFrame.bind(window);let k=1,r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n};
  const SP0=stopsPf;let garde=true;const setGarde=g=>{stopsPf=g?()=>true:SP0};
  const wait=s=>new Promise(r=>{const t0=performance.now(),f=()=>{if((performance.now()-t0)/1000*k>=s)r();else setTimeout(f,30)};f()});
  const SORTS=[['pierres','Pierres + bombe','rocks',4.7],['grele','Grêle + bombe','avalanche',5.1],['ondes',"Ondes d'ailes + bombe",'waves',4.9],['souffle','Souffle + bombe','breath',4.2]];
  const bar=document.createElement('div');bar.id='bmBar';
  bar.innerHTML='<div><button data-m="a">Avant · le jeu</button><button data-m="b" class="on">Après · bombe</button><button data-m="r">Ralenti ×¼</button><button data-m="g" class="on">Garde auto</button></div><div>'+SORTS.map(s=>'<button data-s="'+s[0]+'">'+s[1]+'</button>').join('')+'<button data-s="tout">Tout comparer</button></div>';
  const lab=document.createElement('div');lab.id='bmLab';lab.hidden=true;
  const st=document.createElement('style');st.textContent='#bmBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;font:12px system-ui,sans-serif}#bmBar div{display:flex;gap:3px;flex-wrap:wrap}#bmBar button{background:#1d1626;color:#eee;border:1px solid #6a3a50;border-radius:5px;padding:5px 8px}#bmBar button.on,#bmBar button.run{background:#a8461a;border-color:#ffb870}#bmLab{position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:99999;background:rgba(20,10,20,.8);color:#ffe9b0;border-radius:6px;padding:6px 14px;font:700 15px system-ui,sans-serif}#bmLab small{display:block;font-weight:400;font-size:11px;color:#ccc}';
  document.head.appendChild(st);document.body.appendChild(bar);document.body.appendChild(lab);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const setAB=b=>{window.__bm.on=b;for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  const dire=(a,b)=>{lab.innerHTML=a+(b?'<small>'+b+'</small>':'');lab.hidden=false};
  let run=0;
  async function aller(my){
    if(!R||R.mode!=='play'||!DIFF.hard){dire('…','Phase III · Difficile');try{applyDiff('hard')}catch(e){}RUN.on=false;goPhase(3);await wait(.3);try{start()}catch(e){}}
    for(let i=0;i<150&&my===run&&(!R||R.mode!=='play');i++){if(R)R.php=99;await wait(.1)}
    if(R){R.healed=true;R.php=99;R.boss.wait=99}}
  async function calme(my){for(let i=0;i<60&&my===run;i++){if(R&&R.boss.s==='idle')break;await wait(.1)}}
  async function passe(s,b,my){if(my!==run)return;await aller(my);if(my!==run)return;await calme(my);if(my!==run||!R||R.mode!=='play')return;
    setGarde(true);setAB(b);dire(b?'APRÈS · bombe de braise':'AVANT · le jeu',s[1]);R.php=99;R.feu=false;FEU.p=1;R.boss.t=0;R.pl.s='ready';R.pl.t=0;await wait(.45);if(my!==run)return;rLaunch(s[2]);await wait(s[3])}
  async function comparer(list,btn){const my=++run;for(const x of bar.querySelectorAll('[data-s]'))x.classList.remove('run');btn.classList.add('run');
    for(const s of list){await passe(s,false,my);await passe(s,true,my)}
    if(my===run){setGarde(garde);lab.hidden=true;btn.classList.remove('run');setAB(true);FEU.p=.5}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.s){const s=b.dataset.s;comparer(s==='tout'?SORTS:SORTS.filter(x=>x[0]===s),b);return}
    const m=b.dataset.m;
    if(m==='r'){b.classList.toggle('on');setK(b.classList.contains('on')?.25:1)}
    else if(m==='g'){b.classList.toggle('on');garde=b.classList.contains('on');setGarde(garde)}
    else{run++;lab.hidden=true;setAB(m!=='a')}});
  setGarde(true);
  window.__pl={SORTS,setAB,wait,comparer};
})();
