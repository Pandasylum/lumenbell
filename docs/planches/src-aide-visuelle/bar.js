/* Planche « Aide visuelle sort par sort » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de cela ne va dans le jeu.
   Avant = l'aide d'aujourd'hui ; Après = la frise proposée. On joue vraiment ; « Sans dégâts » garde le Veilleur en vie pour regarder. */
const PL=(()=>{
  const VER='v1';let safe=true,dk='normal',ph=1;
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}
  try{LB.store.set=()=>{}}catch(e){}
  const GO={
    c1(){hideMenu();applyDiff(dk);goPhase(ph);LB.card.hide();start()},
    c2(){S=fresh(dk);S.full=false;S.cineDone={};hideMenu();enterPhase(ORDER[ph-1],{first:true});endCine();beginPlay()},
    c3(){startRun(dk,true);if(ph>1)enterPhase(ph,{first:true});endIntro();try{beginPlay()}catch(e){}}}[PL_CH];
  const go=()=>{try{GO()}catch(e){console.log('PL',e)}};
  const tenue=()=>{try{
    if(PL_CH==='c1'){const s=R||Q||G;if(s&&safe&&s.mode==='play'){if(s.php!=null)s.php=Math.max(s.php,2);if(R)R.php=Math.max(R.php,2);if(Q)Q.php=Math.max(Q.php,2)}}
    else{if(S.mode==='card')try{beginPlay()}catch(e){}if(S.mode==='cine')try{endCine()}catch(e){}if(S.mode==='intro')try{endIntro()}catch(e){}if(safe&&S.mode==='play')S.hp=Math.max(S.hp,2)}}catch(e){}};
  const bar=document.createElement('div');bar.id='plBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="s" class="on">Sans dégâts</button><button data-m="x">Masquer</button><span style="min-width:0">'+VER+'</span></div>'+
    '<div><span>Phase</span><button data-p="1" class="on">I</button><button data-p="2">II</button><button data-p="3">III</button></div>'+
    '<div><span>Mode</span><button data-d="easy">Facile</button><button data-d="normal" class="on">Normal</button></div>';
  const st=document.createElement('style');st.textContent='#plBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.94;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#plBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#plBar span{color:#cdd;background:#0b0d16cc;padding:7px 6px;border-radius:4px;min-width:44px}#plBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#plBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#plBar.min div:not(:first-child),#plBar.min button:not([data-m=x]){display:none}#skip{display:none!important}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  setInterval(tenue,60);
  const one=(sel,b)=>{for(const x of bar.querySelectorAll(sel))x.classList.toggle('on',x===b)};
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.p){ph=+b.dataset.p;one('[data-p]',b);go();return}
    if(b.dataset.d){dk=b.dataset.d;one('[data-d]',b);go();return}
    const m=b.dataset.m;
    if(m==='s'){safe=!safe;b.classList.toggle('on',safe)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else{AV.set(m==='b');one('[data-m=a],[data-m=b]',b)}});
  window.__pl={go,set:v=>AV.set(v)};
  setTimeout(go,500);
  return{}})();
