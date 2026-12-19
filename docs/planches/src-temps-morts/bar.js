/* Planche « Temps morts dans les sorts » : bandeau en bas à gauche (dans l'IIFE du chapitre, C2 ou C3). Rien de ce fichier ne va dans le jeu.
   Un bouton par sort concerné : le sort tourne en boucle (Normal ; « Difficile » = les versions longues). Avant / Après : bascule libre, à tout moment.
   Garde auto : la planche pare à ta place, pour regarder le boss. Sans mort : le Veilleur ne perd pas de vie ; le boss non plus (pas de rage). */
(function(){
  const VER='v1',C3=typeof DY3_T!=='undefined',TB=C3?DY3_T:DYN_T;let apres=true,immortel=true,auto=true,dur=false,cur=null,run=0;
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=LB.feats.spoil=()=>{}}catch(e){}
  const SORTS=C3?[[1,'promeneur','I Promeneur'],[1,'cortege','I Cortège'],[2,'marcheur','II Marcheur'],[3,'ports','III Porteurs'],[3,'ves','III Vesses'],[3,'ronde','III Ronde'],[3,'semis','III Semis']]
    :[[2,'surge','II Vague et poutre'],[2,'harpoon','II Harpon'],[3,'spike','III Pics du récif'],[3,'kwave','III Vague']];
  const bar=document.createElement('div');bar.id='dcBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="g" class="on">Garde auto</button><button data-m="d">Difficile</button><button data-m="i" class="on">Sans mort</button><button data-m="x">Masquer</button><span>'+VER+'</span></div><div>'+SORTS.map((s,i)=>'<button data-s="'+i+'">'+s[2]+'</button>').join('')+'</div>';
  const st=document.createElement('style');st.textContent='#dcBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#dcBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#dcBar span{color:#99a;padding:0 6px}#dcBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#dcBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#dcBar.min button:not([data-m=x]),#dcBar.min span{display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  const setAB=b=>{apres=b;TB.creux.k=b?1:0;for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  const dk=()=>dur?'hard':'normal';
  /* ---- entrer dans la phase du sort choisi ---- */
  async function aller(i){const my=++run,s=SORTS[i];cur=null;for(const x of bar.querySelectorAll('[data-s]'))x.classList.toggle('on',+x.dataset.s===i);
    if(C3){try{hideCard();LB.menu.hide();LB.pause.hide()}catch(e){}
      if(s[0]===1)startRun(dk(),true);else{S.dk=dk();enterPhase(s[0],{first:true})}endIntro();beginPlay();S.dk=dk();S.d=DIFFS[dk()]||S.d;S.learnDone=true;S.nextAt=gt+1e6;cur=s;return}
    window.__tm={sort:s[1]};let saut=false;const id=ORDER[s[0]-1];
    for(let n=0;n<60&&my===run;n++){try{if(S.mode==='menu'||!$('menu').hidden)startRun(dk(),true);else if(!saut||S.phase!==id||S.mode==='dead'){jumpPhase(s[0]);saut=true}else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;else if(S.mode==='play'){if(S.learn)S.learn.first=true;cur=s;break}}catch(e){}await wait(.3)}}
  /* ---- boucle : vies tenues, sort relancé (C3 : la planche le planifie ; C2 : le jeu tire, le sort est forcé dans P1/P3) ---- */
  let libre=0;
  setInterval(()=>{try{if(!cur||S.mode!=='play'||S.paused)return;
    if(immortel){if(S.hp<S.hpMax){S.hp=S.hpMax;hud()}if(S.bossHp<S.bossMax){S.bossHp=S.bossMax;hud()}}
    if(C3){S.nextAt=gt+1e6;const idle=!S.ser&&!S.cnt&&!S.roar;if(!idle)libre=0;else if(!libre)libre=gt;else if(gt-libre>1.3){libre=0;S.th=S.th.filter(t=>!t.res);plan([cur[1]],gt,{})}}
  }catch(e){}},100);
  /* ---- garde auto : appuie et relâche comme un joueur (jamais dans le jeu) ---- */
  let et='idle',depuis=0,dern=null,jusqua=0,tenu=false,lacher=false;
  function bot(){try{if(!auto||!cur||S.mode!=='play'||S.paused){return}
    if(C3){const act=S.dk==='hard'?.2:.33,open=S.th.filter(t=>!t.res&&t.g!=='rose'),start=t=>t.g==='tap'?t.ti-act*.5:t.g==='pass'?t.ti-t.w-.05:t.ti-(S.dk==='hard'?.32:.6);
      const nx=open.slice().sort((a,c)=>start(a)-start(c))[0];
      if(et==='tap'&&gt-depuis>.08){up();et='idle';return}if(et==='hold'&&gt>=jusqua){up();et='idle';return}
      if(et!=='idle'||!nx||nx===dern||gt<start(nx))return;
      down();depuis=gt;dern=nx;if(nx.g==='tap')et='tap';else{et='hold';jusqua=nx.g==='pass'?nx.ti+.03:nx.ti-.005}}
    else{const aim=(.333*S.d.m-.05)/2;let veut=false,tap=false;
      for(const th of S.threats){if(th.done)continue;if(th.hold){if(gt>=th.ta-.15&&gt<=th.tb+.04)veut=true;continue}if(th.ti==null||th.real===false)continue;if(!th._pr&&gt>=th.ti-aim){th._pr=1;tap=true}}
      if(lacher){up();tenu=false;lacher=false}
      if(tap){if(tenu)up();down();tenu=true;lacher=!veut}else if(veut&&!tenu){down();tenu=true}else if(!veut&&tenu){up();tenu=false}}}catch(e){}}
  setInterval(bot,16);
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const m=b.dataset.m;
    if(b.dataset.s)aller(+b.dataset.s);
    else if(m==='g'){auto=!auto;b.classList.toggle('on',auto)}
    else if(m==='d'){dur=!dur;b.classList.toggle('on',dur);const i=SORTS.indexOf(cur);if(i>=0)aller(i)}
    else if(m==='i'){immortel=!immortel;b.classList.toggle('on',immortel)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else setAB(m==='b')});
  window.__pl={aller,setAB,bot,get cur(){return cur}};
  if(!window.__tick)setTimeout(()=>aller(0),700);
})();
