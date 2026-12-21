/* Planche « la souche et le cerf » (refonte du boss de la phase III du C3) : bandeau en bas à gauche, dans l'IIFE du chapitre. Rien de cela ne va dans le jeu.
   Avant = le jeu d'aujourd'hui ; Après = la proposition. Chaque bouton joue un moment dans le vrai jeu, garde automatique ; Avant / Après rejoue le moment en cours. */
const PL=(()=>{
  let fond=true,k=1,kOld=1,frozen=false,cur=null,t0=0,step=0,apres=true;
  try{LB.LOOP_T.capHz=1e9}catch(e){}
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}
  if(!window.__step){const raf=window.requestAnimationFrame.bind(window);let r0=null,v0=0;
    window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}try{tick()}catch(e){}cb(v0+(ts-r0)*k)});
    var setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n}}else var setK=()=>{};
  const M=[
    ['La souche',[['in','Sortie de terre'],['s0','Repos'],['semis','Ronces'],['ronde','Ronde de feuilles'],['ves','Vesses'],['ports','Porteurs'],['rage1s','Rage 1'],['rage2s','Rage 2'],['ults','Dernier assaut'],['tr','Souche → cerf']]],
    ['Le cerf',[['c0','Repos'],['luc','Lucioles'],['bois','Sous-bois'],['chg','Charge fleurie'],['brame','Brame'],['rage1c','Rage 1'],['rage2c','Rage 2'],['ultc','Dernier assaut'],['ko','Chute']]]];
  const CERF=M[1][1].map(x=>x[0]);
  const bar=document.createElement('div');bar.id='plBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="p">Rejouer</button><button data-m="r">Ralenti ×¼</button><button data-m="f">Figer</button><button data-m="n" class="on">Nouveau fond</button><button data-m="o">Moments</button><button data-m="x">Masquer</button><i>v2</i></div>'+
    M.map(([n,L])=>'<div><span>'+n+'</span>'+L.map(([id,t])=>'<button data-g="'+id+'">'+t+'</button>').join('')+'</div>').join('');
  const st=document.createElement('style');st.textContent='#plBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.94;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#plBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#plBar span,#plBar i{font-style:normal;color:#cdd;background:#0b0d16cc;padding:7px 6px;border-radius:4px}#plBar span{min-width:60px}#plBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#plBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#plBar button.run{background:#d9a23c;color:#111}#plBar.min div:not(:first-child),#plBar.min button:not([data-m=x]),#plBar.min i{display:none}#plBar [data-m=o]{display:none}#skip{display:none!important}@media (max-height:480px){#plBar{max-width:min(780px,calc(100vw - 135px));bottom:3px}#plBar button,#plBar span,#plBar i{padding:8px 9px}#plBar div:first-child{order:9}#plBar [data-m=o]{display:block}#plBar:not(.open) div:not(:first-child){display:none}#plBar.min button:not([data-m=x]){display:none}}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const qa=s=>bar.querySelectorAll(s);
  const enJeu=()=>{enterPhase(3,{first:true});endIntro();beginPlay();S.nextAt=gt+99};
  const cerf=()=>{enJeu();S.wd={crown:1,armR:1};startPart2();S.nextAt=gt+99};
  const faux=(nm,back)=>{const ser={rage:9,fin:true,th:[],ns:0,np:0,cn:'fin'};S.th=[];S.ser=null;S.roar=null;S.sps=[{nm,st:gt-back,ser}];S.cfx={t0:gt,kind:'tir',ser,len:3.2};S.cnt={t0:gt,cn:'ult',ser,dmg:0,hit:true,hitAt:.9,dur:3.2,stop:0};S.last=ser;S.bossHp=0;hud()};
  const WD={rage2s:{crown:1},ults:{crown:1},rage2c:{crown:1,armR:1,open:1},ultc:{crown:1,armR:1,open:1,ant:1}},RG={rage1s:1,rage1c:1,rage2s:2,rage2c:2,ults:9,ultc:9};
  function jouer(id){cur=id;step=0;bst='idle';last=null;try{up()}catch(e){}BN.regler(apres);NV.on=apres&&fond;SP.p3a.ko.end=apres?.9+BN.NA.fin:6.9;SP.p3a.ults.split=apres?BN.NA.fente[0]:1.15;for(const x of qa('[data-g]'))x.classList.toggle('run',x.dataset.g===id);
    try{hideCard();hideMenu();LB.menu.hide();LB.pause.hide()}catch(e){}
    if(id==='in'){enterPhase(3,{first:true});S.cineT0-=6.9;S.sps[0].st-=6.9;t0=gt;return}   /* le chef est debout, il va frapper le sol */
    if(CERF.includes(id))cerf();else enJeu();
    if(WD[id])S.wd=Object.assign({},WD[id]);t0=gt}
  /* la suite d'un moment, sur l'horloge du jeu */
  let rt=0,bst='idle',since=0,last=null,until=0;
  function tick(){if(!cur)return;const u=gt-t0;
    if(S.mode==='card'){if(S.introCard&&!S.cleared){beginPlay();S.introCard=false;S.nextAt=gt+99}else if(S.cleared)LB.card.hide()}
    if(step===0&&u>.7&&S.mode==='play'){step=1;
      if(cur==='tr'){faux('ults',9);S.mode='trans';S.transT=gt;S.wd=S.wd||{};S.wd.armR=1}
      else if(cur==='ko'){S.wd={crown:1,armR:1,open:1,ant:1};faux('ultc',9.2);S.mode='ko';S.koT=gt}
      else if(!['in','s0','c0'].includes(cur)){const r=RG[cur];if(r){S.roar={t0:gt,t1:gt+LB.rageState.dur(r),n:r};S.nextAt=gt+99;step=2;rt=S.roar.t1}else plan([cur],gt+.1)}}
    if(step===2&&gt>=rt-.02){step=3;S.roar=null;const r=RG[cur];plan([cur],gt,r===9?{fin:true,rage:9}:{rage:r})}
    if(S.mode!=='play')return;
    S.hp=S.hpMax;S.bossHp=Math.max(S.bossHp,S.bossMax*.7);if(!S.ser&&!S.cnt&&!S.roar)S.nextAt=gt+99;
    /* garde automatique : le joueur des tests */
    const act=.33,open=S.th.filter(t=>!t.res),
      /* tenir : l'appui part avec le sort (th.hs), jamais au dernier moment : le vortex a tout son temps ; il attend seulement la fin d'un coup bref qui tombe avant */
      start=t=>t.g==='tap'?t.ti-act*.5:t.g==='pass'?t.ti-t.w-.05:Math.max(t.hs-REL.min-.02,...S.th.filter(o=>o!==t&&o.g!=='pass'&&o.ti<t.ti).map(o=>o.ti+.1)),nx=open.slice().sort((a,c)=>start(a)-start(c))[0];
    if(bst==='tap'&&gt-since>.08){up();bst='idle';return}
    if(bst==='hold'&&gt>=until){up();bst='idle';return}
    if(bst!=='idle'||!nx||nx===last||gt<start(nx))return;
    if(nx.g==='tap'){down();bst='tap';since=gt;last=nx}
    else{down();bst='hold';since=gt;last=nx;until=nx.g==='pass'?(()=>{const r=open.find(t=>t.g==='rel'&&t.ser===nx.ser&&t.ti>nx.ti&&t.ti-nx.ti<1);return r?r.ti-.005:nx.ti+.03})():nx.ti-.005}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.g){bar.classList.remove('open');jouer(b.dataset.g);return}
    const m=b.dataset.m;
    if(m==='n'){fond=!fond;b.classList.toggle('on',fond);NV.on=apres&&fond}
    else if(m==='o')bar.classList.toggle('open');
    else if(m==='r'){b.classList.toggle('on');kOld=b.classList.contains('on')?.25:1;if(!frozen)setK(kOld)}
    else if(m==='f'){frozen=!frozen;b.classList.toggle('on',frozen);setK(frozen?0:kOld)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='p'){if(cur)jouer(cur)}
    else{apres=m==='b';for(const x of qa('[data-m=a],[data-m=b]'))x.classList.toggle('on',x.dataset.m===m);BN.regler(apres);if(cur)jouer(cur)}});
  window.__pl={jouer,set:v=>{apres=v;NV.on=v&&fond;BN.regler(v)},tick,etat:()=>({cur,step,mode:S.mode,res:S.last&&S.last.ns,hp:S.hp})};
  if(!window.__step)setTimeout(()=>jouer('in'),500);
  return{}})();
