/* ===== Planche « Fonds et cinés du C3 » : bandeau de boutons (dans l'IIFE du chapitre). Rien de ce fichier ne va dans le jeu. =====
   Phases I à III : la vraie phase, boss et Veilleur devant (Contempler : le boss n'attaque pas ; Combat : il attaque, le Veilleur ne perd pas de vie).
   Intro 1 à 5, Outro 1 à 6 : le plan tourne en boucle dans le vrai cadre des cinématiques, avec sa légende. « Tout l'intro », « Tout l'outro » : les plans à la suite.
   Avant : jeu actuel. Après : refonte. Comparer : les deux dans la même image, ligne à glisser. */
(()=>{
  let M='c',calme=true,seul=false,vit=1,wf=.5,cur=null,film=0,vnow=0,rlast=0;
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=LB.feats.tale=()=>{}}catch(e){}
  LB.quality.watch=()=>{};setPause=()=>{};
  const bar=document.createElement('div');bar.id='pcBar';const nums=(k,n)=>Array.from({length:n},(_,i)=>`<button data-c="${k}${i}">${i+1}</button>`).join('');
  bar.innerHTML=`<div class="l"><button data-m="x">Masquer</button><i>Fonds</i><button data-p="1">Phase I</button><button data-p="2">Phase II</button><button data-p="3">Phase III</button><i>Intro</i>${nums('i',5)}<button data-c="i*">Tout</button><i>Outro</i>${nums('o',6)}<button data-c="o*">Tout</button></div><div class="l"><button data-v="a">Avant</button><button data-v="b">Après</button><button data-v="c">Comparer</button><span class="sp"></span><button data-m="calme" class="ph">Combat</button><button data-m="seul" class="ph">Décor seul</button><button data-m="lent">Ralenti</button><button data-m="stop">Arrêt sur image</button></div>`;
  const st=document.createElement('style');st.textContent=`#pcBar{position:fixed;left:6px;top:6px;z-index:99999;display:flex;flex-direction:column;gap:4px;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#pcBar .l{display:flex;flex-wrap:wrap;gap:4px;align-items:center}#pcBar i{font-style:normal;color:#cfd8dc;padding:0 2px 0 6px;text-shadow:0 1px 2px #000}#pcBar .sp{width:8px}
#pcBar button{font:inherit;min-width:30px;min-height:30px;padding:6px 9px;border:1px solid #5a6870;border-radius:4px;background:#0b1216d9;color:#d5dfe2;cursor:pointer;touch-action:manipulation}#pcBar button.on{background:#e9e2c8;color:#14100a;border-color:#fff}#pcBar button:focus-visible{outline:2px solid #ffd98e}#pcBar.enCine .ph{display:none}#pcBar.min .l:nth-child(2),#pcBar.min .l>:not([data-m=x]){display:none}
#pcW{position:fixed;z-index:99998;width:44px;margin-left:-22px;cursor:ew-resize;touch-action:none}#pcW:before{content:"";position:absolute;left:21px;top:0;bottom:0;width:2px;background:#fff6d8;box-shadow:0 0 3px #000}#pcW b{position:absolute;bottom:22%;font:600 12px/1 system-ui,sans-serif;color:#14100a;background:#e9e2c8;padding:5px 8px;border-radius:3px;pointer-events:none}#pcW b:first-child{right:28px}#pcW b:last-child{left:28px}
#skip,#cineSkip{display:none!important}`;
  document.head.appendChild(st);document.body.appendChild(bar);
  const wd=document.createElement('div');wd.id='pcW';wd.innerHTML='<b>Avant</b><b>Après</b>';document.body.appendChild(wd);
  const EV=['pointerdown','pointerup','pointermove','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'];for(const e of EV)bar.addEventListener(e,x=>x.stopPropagation());
  const gr=Element.prototype.getBoundingClientRect,rect=()=>gr.call(LB.cine.active()?document.getElementById('cineC'):$('c'));
  const mv=e=>{const r=rect();wf=clp((e.clientX-r.left)/r.width,.02,.98)};
  wd.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();wd.setPointerCapture(e.pointerId);mv(e)});wd.addEventListener('pointermove',e=>{e.stopPropagation();if(wd.hasPointerCapture(e.pointerId))mv(e)});for(const e of['pointerup','mousedown','mouseup','touchstart','touchend','click'])wd.addEventListener(e,x=>x.stopPropagation());
  const place=()=>{const on=M==='c'&&$('menu').hidden;wd.style.display=on?'':'none';if(!on)return;const r=rect();wd.style.left=r.left+r.width*wf+'px';wd.style.top=r.top+'px';wd.style.height=r.height+'px'};
  const maj=()=>{for(const b of bar.querySelectorAll('button')){const d=b.dataset;b.classList.toggle('on',d.p?cur==='p'+d.p:d.c?cur===d.c:d.v?M===d.v:d.m==='seul'?seul:d.m==='lent'?vit===.3:d.m==='stop'?vit===0:d.m==='calme'?!calme:false)}bar.classList.toggle('enCine',!!cur&&cur[0]!=='p')};
  /* les deux rendus dans la même image : l'ancien partout, le nouveau à droite de la ligne */
  const duo=(c,a,b,brut)=>{if(M!=='c'){NV.on=M==='b';(NV.on?b:a)();NV.on=true;return}const m=c.getTransform();NV.on=false;c.save();a();c.restore();NV.on=true;c.save();if(brut)LB.ailes.raw(c);else c.setTransform(1,0,0,1,0,0);c.beginPath();c.rect(Math.round(LB.ailes.rw(c.canvas)*wf),0,1e5,1e5);c.clip();if(!brut)c.setTransform(m);b();c.restore()};   /* l'échelle de l'écran est remise après la découpe : sinon, à 125 ou 150 %, « Après » se dessine plus petit, dans un rectangle */
  const ds0=drawScene,scene1=(c,now)=>{ds0(c,now);if(seul&&S.mode==='play'){const k=c.canvas.width/W;c.setTransform(k,0,0,k,0,0);if(S.ph===3){BRANCH.set({k:'sol'});decor(c,W,H,now,{noCortege:true,branch:BRANCH.back});BRANCH.ground(c)}else decor(c,W,H,now,S.ph===2&&BRANCH.broken()?{branch:BRANCH.back}:{})}};
  drawScene=(c,now)=>duo(c,()=>scene1(c,now),()=>scene1(c,now),true);
  /* ---- cinématiques : le cadre commun, avancé par la planche ---- */
  LB.cine.manual=true;const SRC={i:CINE3._m.intro(),o:CINE3._m.outro()},NEW={i:CINE_N.intro,o:CINE_N.outro};
  const plan=(k,i)=>{const s=SRC[k][i];return{d:s.d,en:s.en,fr:s.fr,song:s.song,col:s.col,draw:(p,t,lt,x,c)=>{LB.mem.enter(k==='i'?'intro':'outro');duo(c,()=>s.draw(p,t,lt,x,c),()=>{c.save();NEW[k][i](p,t,lt,x,c);c.restore()})}}};
  const fin=()=>{film++;if(LB.cine.active())LB.cine.skip()};
  function cine(id){fin();const k=id[0],n=film,T=id[1]==='*'?SRC[k].map((_,i)=>plan(k,i)):[plan(k,+id[1])];let sc=[];while(sc.length<120)sc=sc.concat(T);
    try{hideCard();LB.menu.hide();LB.pause.hide()}catch(e){}
    S.ph=k==='i'?1:3;cur=id;maj();rlast=0;const f=LB.cine.create({scenes:()=>sc});f.play(()=>{if(n===film)aller(1)})}
  function aller(n){fin();cur='p'+n;maj();try{hideCard();LB.menu.hide();LB.pause.hide()}catch(e){}
    if(n===1)startRun('normal',true);else{if(!S||!S.key)startRun('normal',true);enterPhase(n,{first:true})}endIntro();beginPlay();S.nextAt=gt+(calme?99:1.2)}
  setInterval(()=>{try{if(LB.cine.active())return;if(S.mode==='card'&&!S.cleared&&cur&&cur[0]==='p'){beginPlay();S.introCard=false}if(S.mode==='play'){S.hp=S.hpMax;if(calme&&!S.ser&&!S.cnt&&!S.roar)S.nextAt=gt+99}}catch(e){}},50);
  const loop0=loop;loop=now=>{const dt=rlast?Math.min(100,now-rlast):0;rlast=now;if(!vnow)vnow=now;vnow+=dt*vit;
    if(LB.cine.active()){LB.cine.step(dt*vit/1000);lastT=vnow}else loop0(vnow);place()};
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const d=b.dataset;
    if(d.p)aller(+d.p);else if(d.c)cine(d.c);else if(d.v)M=d.v;
    else if(d.m==='x'){b.textContent=bar.classList.toggle('min')?'Boutons':'Masquer'}
    else if(d.m==='calme'){calme=!calme;try{S.nextAt=gt+(calme?99:.6)}catch(x){}}
    else if(d.m==='seul')seul=!seul;else if(d.m==='lent')vit=vit===.3?1:.3;else if(d.m==='stop')vit=vit===0?1:0;maj()});
  window.__pl={aller,cine,mode:v=>{M=v;maj()},wf:v=>wf=v,vit:v=>vit=v,seul:v=>seul=v,t:()=>LB.cine.active()};
  setTimeout(()=>{aller(1)},300)})();
