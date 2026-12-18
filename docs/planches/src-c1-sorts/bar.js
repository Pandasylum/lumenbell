/* Planche lot 5 : bandeau en bas à gauche (dans l'IIFE du chapitre).
   Avant / Après / Ralenti : bascule libre en jouant. Chaque bouton de sort lance sa phase si besoin, puis rejoue le sort en AVANT puis en APRÈS (garde automatique).
   « Tout comparer » enchaîne tous les sorts. Le combat reprend normalement à la fin. */
(function(){
  LB.LOOP_T.capHz=1e9;
  const raf=window.requestAnimationFrame.bind(window);let k=1,r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n};
  const SP0=stopsPf;let garde=true;const setGarde=g=>{stopsPf=g?()=>true:SP0};
  const PV={};
  const S=()=>R||Q||G,phase=()=>R?3:Q?2:1;
  /* [id, nom, phase, durée (s), lancement, garde] */
  const b1=()=>{const b=G.boss;b.t=0;clearMods(b);return b};
  const SORTS=[
    ['souffle','Souffle · comètes',1,3.3,()=>{b1().s='fl_in';snd('feu-preparation')}],
    ['chaine','Souffles enchaînés',1,4.3,()=>startComboFlame('head')],
    ['crochet','Double crochet · boule renvoyée',1,3.9,()=>{const b=b1();b.s='windup';b.dbl=true;snd('chaine');dblTell()}],
    ['marteau','Marteau · orbe',1,5.2,()=>{b1().s='sw1w';G.sw.p1=G.sw.p2=G.sw.p3=false;snd('epee')}],
    ['rage','Rage (jets, rocher) · contre',1,7.6,()=>{startFury(5);G.fy.seq=['j','j','j','r'];G.fy.ok=[false,false,false,false]}],
    ['recu','Coups reçus',1,6.4,()=>{b1().s='sw1w';G.sw.p1=G.sw.p2=G.sw.p3=false;snd('epee');setTimeout(()=>{if(!Q&&!R&&G.mode==='play'){b1().s='fl_in';snd('feu-preparation')}},3300/k)},false],
    ['griffes2','Griffes · estoc',2,4.6,()=>qLaunch('claws')],
    ['creuset2','Rage · creuset · sortie de lave',2,11.5,()=>{Q.enraged=true;Q.rend=0;QR.cr=0;qLaunch('claws')}],
    ['ailes2','Ailes · riposte',2,5.6,()=>qLaunch('wings')],
    ['debris2','Débris · rayon',2,5.4,()=>qLaunch('rocks')],
    ['marteau3','Marteau · bâton planté',3,5.2,()=>rLaunch('greatsword')],
    ['souffle3','Souffle · renvoi',3,3.6,()=>rLaunch('breath')],
    ['griffes3','Griffes · cloche',3,4.2,()=>rLaunch('claws')]];
  const NP=['','Phase I · le pont','Phase II · la Fonderie','Phase III · le Clocher'];
  const bar=document.createElement('div');bar.id='vlBar';
  let h='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="r">Ralenti ×¼</button><button data-m="g" class="on">Garde auto</button><button data-s="tout">Tout comparer</button><button data-m="x">Masquer</button></div>';
  for(let p=1;p<=3;p++)h+='<div><span>'+NP[p]+'</span>'+SORTS.filter(x=>x[2]===p).map(x=>'<button data-s="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>';
  bar.innerHTML=h;
  const lab=document.createElement('div');lab.id='vlLab';lab.hidden=true;
  const st=document.createElement('style');st.textContent='#vlBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#vlBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#vlBar span{color:#cdd;background:#0b0d16cc;padding:7px 6px;border-radius:4px;min-width:128px}#vlBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#vlBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#vlBar button.run{background:#d9a23c;color:#111}#vlBar.min div:not(:first-child),#vlBar.min button:not([data-m=x]){display:none}#vlLab{position:fixed;left:50%;top:12%;transform:translateX(-50%);z-index:99999;font:700 26px/1.2 system-ui,sans-serif;letter-spacing:.1em;color:#fff2d0;background:#0b0d16cc;padding:10px 18px;border-radius:6px;pointer-events:none;text-align:center}#vlLab small{display:block;font-size:13px;letter-spacing:.04em;font-weight:500;opacity:.85;margin-top:4px}';
  document.head.appendChild(st);document.body.appendChild(bar);document.body.appendChild(lab);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const setAB=b=>{vfxSet(b);for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  const wait=s=>new Promise(r=>{const t0=performance.now(),f=()=>{if((performance.now()-t0)/1000*k>=s)r();else setTimeout(f,30)};f()});
  const dire=(a,b)=>{lab.innerHTML=a+(b?'<small>'+b+'</small>':'');lab.hidden=false};
  let run=0;
  async function aller(p,my){
    if(phase()!==p||!['play','intro'].includes(S().mode)){dire('…',NP[p]);try{applyDiff('normal')}catch(e){}RUN.on=false;goPhase(p);await wait(.3);try{start()}catch(e){}}
    else if(paused||!el.ov.hidden){try{start()}catch(e){}}
    for(let i=0;i<150&&my===run&&S().mode!=='play';i++){S().php=99;await wait(.1)}
    if(PV[p]==null)PV[p]=S().bhp}
  async function calme(my){for(let i=0;i<60&&my===run;i++){const b=S().boss;if(b.s==='idle')break;await wait(.1)}}
  function reset(p){const s=S(),b=s.boss;s.php=99;if(PV[p]!=null)s.bhp=PV[p];
    if(p===1){G.fy=null;G.ringFx=null;G.jf=null;G.sparks.length=0;G.rings.length=0;G.recoil=0;G.wound=0;G.flash=0;G.hurt=0;b.t=0;clearMods(b);b.s='idle';b.fury=0;b.dbl=false;b.dbf=false;b.fyb=false;const pl=G.pl;pl.s='ready';pl.t=0}
    b.wait=99;b.t=0}
  async function passe(x,b,my){if(my!==run)return;const [id,nom,p,dur,go,g]=x;
    await aller(p,my);if(my!==run)return;await calme(my);if(my!==run||S().mode!=='play')return;
    setGarde(g!==false);setAB(b);dire(b?'APRÈS':'AVANT',nom);reset(p);await wait(.45);if(my!==run)return;go();await wait(dur)}
  async function comparer(list,btn){const my=++run;for(const x of bar.querySelectorAll('[data-s]'))x.classList.remove('run');btn.classList.add('run');
    for(const x of list){await passe(x,false,my);await passe(x,true,my)}
    if(my===run){setGarde(garde);lab.hidden=true;btn.classList.remove('run');setAB(true);const s=S();if(s.mode==='play'){s.php=99;s.boss.wait=1.2;s.boss.t=0}}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.s){const s=b.dataset.s;comparer(s==='tout'?SORTS:SORTS.filter(x=>x[0]===s),b);return}
    const m=b.dataset.m;
    if(m==='r'){b.classList.toggle('on');setK(b.classList.contains('on')?.25:1)}
    else if(m==='g'){b.classList.toggle('on');garde=b.classList.contains('on');setGarde(garde)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else{run++;lab.hidden=true;for(const x of bar.querySelectorAll('[data-s]'))x.classList.remove('run');setAB(m!=='a')}});
  setGarde(true);
  window.__pl={SORTS,reset,setAB,setGarde,S};
})();
