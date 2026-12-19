/* Planche « boss du C3 » : bandeau en bas à gauche et comparateur (dans l'IIFE du chapitre). Rien de cela ne va dans le jeu.
   Avant / Après : bascule libre. Comparer : la même image coupée en deux, Avant à gauche du trait, Après à droite ; la réglette déplace le trait.
   Chaque boss a ses poses : Repos (il n'attaque pas), Attaque (un sort, garde automatique, puis le coup qu'il reçoit), Rage. Ralenti et Figer pour regarder. */
const PL=(()=>{
  let mode='b',split=.62,off=null,k=1,kOld=1,frozen=false;
  try{LB.LOOP_T.capHz=1e9}catch(e){}
  try{VD.on=true;VD.run=false}catch(e){}
  try{LB.feats.unlock=LB.feats.award=()=>{}}catch(e){}   /* la planche n'ouvre aucun haut fait */
  /* horloge réglable (ralenti, figé) */
  const raf=window.requestAnimationFrame.bind(window);let r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n};
  function frame(ctx,t){
    if(mode!=='s'){drawScene(ctx,t);return}
    const cv=ctx.canvas;FIN.set(false);drawScene(ctx,t);
    if(!off||off.width!==cv.width||off.height!==cv.height){off=document.createElement('canvas');off.width=cv.width;off.height=cv.height}
    off.getContext('2d').drawImage(cv,0,0);FIN.set(true);drawScene(ctx,t);
    const sx=Math.round(cv.width*split),u=cv.width/960;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(off,0,0,sx,cv.height,0,0,sx,cv.height);
    ctx.fillStyle='#fff2d0';ctx.fillRect(sx-1.5*u,0,3*u,cv.height);
    ctx.font='700 '+13*u+'px system-ui,sans-serif';ctx.textBaseline='top';
    for(const [tx,al,x] of [['AVANT','right',sx-10*u],['APRÈS','left',sx+10*u]]){ctx.textAlign=al;const w=ctx.measureText(tx).width+12*u;ctx.fillStyle='rgba(11,13,22,.8)';ctx.fillRect(al==='right'?x-w+6*u:x-6*u,8*u,w,22*u);ctx.fillStyle='#fff2d0';ctx.fillText(tx,x,13*u)}
    ctx.restore()}
  /* ---- bandeau ---- */
  const BOSS=[
    {id:'p1',nom:'Phase I · les égarés',ph:1,att:'ecorce',rage:['sentier',1],plus:['n9','Les neuf']},
    {id:'p2',nom:'Phase II · le chef',ph:2,att:'fouet',rage:['etreinte',1]},
    {id:'p3a',nom:'Phase III · la souche',ph:3,part:1,att:'semis',rage:['rage1s',1],plus:['trans','Transition vers le cerf']},
    {id:'p3b',nom:'Phase III · le cerf',ph:3,part:2,att:'chg',rage:['rage1c',1]}];
  const bar=document.createElement('div');bar.id='plBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="s">Comparer</button><input type="range" min="5" max="95" value="62" aria-label="Trait du comparateur"><button data-m="r">Ralenti ×¼</button><button data-m="f">Figer</button><button data-m="x">Masquer</button></div>'+
    BOSS.map(B=>'<div><span>'+B.nom+'</span><button data-b="'+B.id+'" data-p="repos">Repos</button><button data-b="'+B.id+'" data-p="att">Attaque, coup reçu</button><button data-b="'+B.id+'" data-p="rage">Rage</button>'+(B.plus?'<button data-b="'+B.id+'" data-p="'+B.plus[0]+'">'+B.plus[1]+'</button>':'')+'</div>').join('');
  const st=document.createElement('style');st.textContent='#vlBar,#vlLab{display:none!important}#plBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.94;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#plBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#plBar span{color:#cdd;background:#0b0d16cc;padding:7px 6px;border-radius:4px;min-width:132px}#plBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#plBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#plBar button.run{background:#d9a23c;color:#111}#plBar input{width:150px;accent-color:#d9a23c}#plBar.min div:not(:first-child),#plBar.min button:not([data-m=x]),#plBar.min input{display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const q=s=>bar.querySelector(s),qa=s=>bar.querySelectorAll(s);
  const setMode=m=>{mode=m;FIN.set(m!=='a');for(const x of qa('[data-m=a],[data-m=b],[data-m=s]'))x.classList.toggle('on',x.dataset.m===m)};
  q('input').addEventListener('input',e=>{split=+e.target.value/100;if(mode!=='s')setMode('s')});
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  /* ---- le boss tenu en pose ---- */
  let cur=null,pose='repos',run=0,all9=false;
  const pret=B=>S.mode==='play'&&S.ph===B.ph&&!S.paused&&(B.ph!==3||(S.part||1)===(B.part||1));
  async function aller(B,my){
    for(let i=0;i<60&&my===run&&!pret(B);i++){try{
      if(S.mode==='menu'||!$('menu').hidden)startRun('normal',true);
      else if(S.ph!==B.ph)enterPhase(B.ph,{first:true});
      else if(S.mode==='intro')endIntro();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;
      else if(S.mode==='play'&&B.ph===3&&(S.part||1)!==B.part){if(B.part===2){S.wd={crown:1,armR:1};startPart2()}else enterPhase(3,{first:true})}
      else if(S.mode!=='play')enterPhase(B.ph,{first:true})}catch(e){}
      await wait(.3)}
    try{$('skip').hidden=true}catch(e){}}
  const calme=()=>!S.ser&&!S.cnt&&!S.roar;
  async function jouer(B,p,btn){const my=++run;cur=B;pose=p;for(const x of qa('[data-b]'))x.classList.toggle('run',x===btn);
    if(p==='n9'){all9=!all9;p=pose='repos'}
    await aller(B,my);if(my!==run||!pret(B))return;
    if(B.ph===1&&all9)S.arr=S.arr.map(()=>-99);
    S.nextAt=gt+99;
    if(p==='repos')return;
    if(p==='trans'){/* le dernier assaut de la souche, passé en accéléré jusqu'au contre ; la transition se joue à vitesse normale */
      for(let i=0;i<80&&my===run&&!calme();i++)await wait(.1);if(my!==run)return;S.wd={crown:1,armR:1};S.finalDone=true;S.bossHp=1;
      try{plan(['ults'],gt+.2,{fin:true,rage:9})}catch(e){console.log(e)}
      setK(3);for(let i=0;i<300&&my===run&&!S.cnt&&S.mode==='play';i++)await wait(.1);setK(frozen?0:kOld);
      for(let i=0;i<300&&my===run&&(S.part||1)!==2;i++)await wait(.1);
      if(my===run){cur=BOSS[3];pose='repos';S.nextAt=gt+99;btn.classList.remove('run')}return}
    for(let i=0;i<80&&my===run&&!calme();i++)await wait(.1);if(my!==run)return;
    const a=p==='rage'?B.rage:[B.att];try{plan([a[0]],gt+.3,a[1]?{rage:a[1]}:undefined)}catch(e){console.log(e)}
    await wait(1.5);for(let i=0;i<400&&my===run&&!calme();i++)await wait(.1);
    if(my===run){S.nextAt=gt+99;btn.classList.remove('run')}}
  /* garde automatique (le joueur des tests) et vie tenue pleine */
  let bst='idle',since=0,last=null,until=0;
  setInterval(()=>{try{if(!cur||S.mode!=='play')return;S.hp=S.hpMax;if(pose!=='trans'&&S.bossHp<S.bossMax*.6)S.bossHp=S.bossMax;if(pose==='repos'&&calme())S.nextAt=gt+99;
    const act=.33,open=S.th.filter(t=>!t.res),start=t=>t.g==='tap'?t.ti-act*.5:t.g==='pass'?t.ti-t.w-.05:t.ti-.6,nx=open.slice().sort((a,c)=>start(a)-start(c))[0];
    if(bst==='tap'&&gt-since>.08){up();bst='idle';return}
    if(bst==='hold'&&gt>=until){up();bst='idle';return}
    if(bst!=='idle'||!nx||nx===last||gt<start(nx))return;
    if(nx.g==='tap'){down();bst='tap';since=gt;last=nx}
    else{down();bst='hold';since=gt;last=nx;until=nx.g==='pass'?(()=>{const r=open.find(t=>t.g==='rel'&&t.ser===nx.ser&&t.ti>nx.ti&&t.ti-nx.ti<1);return r?r.ti-.005:nx.ti+.03})():nx.ti-.005}}catch(e){}},8);
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.b){jouer(BOSS.find(x=>x.id===b.dataset.b),b.dataset.p,b);return}
    const m=b.dataset.m;
    if(m==='r'){b.classList.toggle('on');kOld=b.classList.contains('on')?.25:1;if(!frozen)setK(kOld)}
    else if(m==='f'){frozen=!frozen;b.classList.toggle('on',frozen);setK(frozen?0:kOld)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else setMode(m)});
  window.__pl={jouer:(id,p)=>jouer(BOSS.find(x=>x.id===id),p,q('[data-b='+id+'][data-p='+p+']')),setMode,setSplit:v=>{split=v},setK};
  return{frame}})();
