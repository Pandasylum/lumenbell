/* Planche « HUD de combat, lot 9 » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de cela ne va dans le jeu.
   Avant = le HUD d'aujourd'hui ; Après = la proposition. Les boutons changent les barres à la main, le boss attend ; « Combat réel » rend les barres au jeu. */
const PL=(()=>{
  const VER='v1';let reel=false;
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}   /* la planche n'ouvre aucun haut fait */
  try{LB.store.set=()=>{}}catch(e){}                                                               /* ni aucune progression */
  /* les barres : le jeu les pilote en « Combat réel », sinon la planche */
  const gp=LB.hud.player,gb=LB.hud.boss,D={hp:4,max:4,b:10,bmax:10,marks:[]},J={};
  LB.hud.player=(n,max)=>{J.hp=n;J.max=max;if(reel)gp(n,max)};
  LB.hud.boss=(n,max,m)=>{J.b=n;J.bmax=max;J.marks=m||[];if(reel)gb(n,max,m)};
  const show=()=>{gp(D.hp,D.max);gb(D.b,D.bmax,D.marks)};
  const prise=()=>{if(J.max){D.max=J.max;D.hp=Math.min(D.hp,D.max)}if(J.bmax){D.bmax=J.bmax;D.marks=J.marks;D.b=Math.min(D.b,D.bmax)}};
  const START={
    c1(){hideMenu();goPhase(1);LB.card.hide();start()},
    c2(){S=fresh('normal');S.full=false;S.cineDone={};hideMenu();enterPhase(2,{first:true});endCine();beginPlay()},
    c3(){startRun('normal',true);endIntro();beginPlay()}}[PL_CH];
  const tenue=()=>{try{
    if(PL_CH==='c1'){const s=R||Q||G;if(s&&s.boss&&s.mode==='play'&&!reel){s.boss.wait=1e9;if(s.boss.s==='idle')s.boss.t=Math.min(s.boss.t,3.2)}if(!reel&&!el.ov.hidden)LB.card.hide()}
    else{if(S.mode==='card'&&!reel){try{beginPlay()}catch(e){}}if(S.mode==='play'&&!reel&&!S.pat&&!S.cnt)S.nextAt=gt+1e9}}catch(e){}};
  const rage=()=>{const m=D.marks.filter(i=>i<D.b-1).sort((a,b)=>b-a)[0];return m==null?null:m+1};
  const A={
    pHit(){if(D.hp>0)D.hp--},pHeal(){if(D.hp<D.max)D.hp++},pLast(){D.hp=1},
    bHit(){if(D.b>0)D.b--},bRage(){const r=rage();if(r!=null)D.b=r;else if(D.b>1)D.b=1},bLast(){D.b=1},
    fill(){D.hp=0;D.b=0;show();setTimeout(()=>{D.hp=D.max;D.b=D.bmax;show()},350)},
    full(){D.hp=D.max;D.b=D.bmax}};
  const bar=document.createElement('div');bar.id='plBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="r">Ralenti</button><button data-m="x">Masquer</button><span style="min-width:0">'+VER+'</span></div>'+
    '<div><span>Veilleur</span><button data-a="pHit">Coup reçu</button><button data-a="pHeal">Vie rendue</button><button data-a="pLast">Dernière vie</button></div>'+
    '<div><span>Boss</span><button data-a="bHit">Coup porté</button><button data-a="bRage">Seuil de rage</button><button data-a="bLast">Dernier assaut</button></div>'+
    '<div><span>Combat</span><button data-a="fill">Début (remplissage)</button><button data-a="full">Tout plein</button><button data-m="j">Combat réel</button></div>';
  const st=document.createElement('style');st.textContent='#plBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.94;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#plBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#plBar span{color:#cdd;background:#0b0d16cc;padding:7px 6px;border-radius:4px;min-width:60px}#plBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#plBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#plBar.min div:not(:first-child),#plBar.min button:not([data-m=x]){display:none}#skip{display:none!important}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  setInterval(tenue,60);
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.a){if(reel)return;prise();A[b.dataset.a]();if(b.dataset.a!=='fill')show();return}
    const m=b.dataset.m;
    if(m==='r'){b.classList.toggle('on');document.documentElement.style.setProperty('--hvk',b.classList.contains('on')?4:1)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='j'){reel=!reel;b.classList.toggle('on',reel);
      if(reel){try{START()}catch(e){console.log('PL',e)}if(J.max)gp(J.hp,J.max);if(J.bmax)gb(J.b,J.bmax,J.marks);
        try{if(PL_CH==='c1'){const s=R||Q||G;s.boss.wait=1}else S.nextAt=gt+1}catch(e){}}
      else{prise();D.hp=D.max;D.b=D.bmax;try{START()}catch(e){}show()}}
    else{HV.set(m==='b');for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',x.dataset.m===m)}});
  window.__pl={A,show,D,set:v=>HV.set(v)};
  setTimeout(()=>{try{START()}catch(e){console.log('PL',e)}setTimeout(()=>{prise();D.hp=D.max;D.b=D.bmax;show()},300)},500);
  return{}})();
