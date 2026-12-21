/* ---------- bandeau de la planche (rien de cela ne va dans le jeu) ----------
   Avant = le jeu d'aujourd'hui ; Après = la proposition. Chaque bouton joue un moment dans le vrai jeu, un joueur automatique bloque ; le moment se rejoue en boucle. */
const PL=(()=>{
  let k=1,frozen=false,lent=false,cur=null,run=0,neuf=false,rate=false,fini=null;
  try{LB.LOOP_T.capHz=1e9}catch(e){}
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}
  const raf=window.requestAnimationFrame.bind(window);let r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n},vit=()=>setK(frozen?0:lent?.35:1);
  /* loupe : 0 plan entier, 1 le Veilleur et le meneur, 2 la bande */
  const Z=[null,[1.65,300,372],[1.65,660,340]],cam0=camOf;camOf=t=>cam0(t)||(S.ph===1&&LP?Z[LP]:null);
  /* joueur automatique */
  const bot=()=>{const n=S.th.filter(x=>!x.res&&x.g!=='rose'&&!(x.k==='lianeR'&&x.par&&x.par.res&&x.par.res!=='ok')).sort((a,b)=>a.ti-b.ti)[0];
    if(rate||!n){if(S.held)up();return}
    if(n.g==='rel'){if(!S.held&&gt>n.ti-1.35)down();else if(S.held&&gt>=n.ti-.08&&!n.learn)up();return}
    if(S.held&&gt-S.pressT>.05)up();if(!S.held&&gt>=n.ti-.1&&gt-S.pressT>.2)down()};
  const u0=update;update=dt=>{if(cur&&S.mode==='play'){S.hp=S.hpMax;S.bossHp=S.bossHp0||S.bossHp;if(!S.ser&&!S.cnt)S.nextAt=gt+99;bot()}u0(dt)};
  const M=[['Égarés',[['repos','Repos'],['entree','Entrée'],['renf','Renforts'],['marche','Marche'],['coup','Coup reçu'],['cri','Cri de rage'],['fin','Fin']]],
    ['Sorts et contres',[['ecorce','Écorce · cloche'],['roses','Épines et rose · éclats'],['liane','Liane · mèche'],['vortex','Vortex · flammes rendues'],['cortege','Cortège · houle'],['r1','Rage 1'],['r2','Rage 2'],['foret','Dernier assaut']]]];
  const bar=document.createElement('div');bar.id='plBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="r">Ralenti</button><button data-m="f">Figer</button><button data-m="p">Rejouer</button><button data-m="z">Loupe</button><button data-m="n">Les neuf</button><button data-m="d" class="on">Nouveau fond</button><button data-m="t">Sans bloquer</button><button data-m="x">Masquer</button></div>'+M.map(([n,L])=>'<div>'+L.map(([id,t])=>'<button data-g="'+id+'">'+t+'</button>').join('')+'</div>').join('');
  const st=document.createElement('style');st.textContent='#plBar{position:fixed;left:0;right:0;bottom:0;z-index:99999;display:flex;flex-direction:column;gap:3px;padding:4px 6px max(4px,env(safe-area-inset-bottom));font:12px/1 system-ui,sans-serif;pointer-events:none}#plBar div{display:flex;gap:3px;overflow-x:auto;scrollbar-width:none;pointer-events:auto;width:max-content;max-width:100%}#plBar div::-webkit-scrollbar{display:none}#plBar button{flex:none;font:inherit;padding:8px 9px;border:1px solid #4a5566;border-radius:4px;background:#0b0d16d9;color:#d5dee6;cursor:pointer;white-space:nowrap}#plBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#plBar button.run{background:#d9a23c;color:#111;border-color:#ffd98a}#plBar.min div:not(:first-child),#plBar.min button:not([data-m=x]){display:none}#skip{display:none!important}@media(max-height:480px){#plBar button{padding:6px 8px;font-size:11px}}';
  document.head.appendChild(st);document.body.appendChild(bar);
  for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,e=>e.stopPropagation());
  const qa=s=>bar.querySelectorAll(s),G3=()=>P1.groups[0];
  const enJeu=()=>{startRun('normal',true);endIntro();beginPlay();S.introCard=false;S.bossHp0=S.bossHp;S.learnDone=true;S.nextAt=gt+99;S.arr=S.arr.map((v,i)=>neuf||G3().includes(i)?-99:1e9);S.ga=neuf?3:1};
  const crier=(n,nx)=>{if(!neuf&&S.ga<3)arrive(S.ga);S.rgE=0;S.roar={t0:gt,t1:gt+LB.rageState.dur(n===9?1:n),n};S.shake=10;if(nx)plan([nx],S.roar.t1,n===9?{fin:true,rage:9}:{rage:n})};
  /* chaque moment : départ, puis quand il est fini (la boucle repart) */
  const libre=(a=1.3)=>()=>!S.ser&&!S.cnt&&!S.roar&&(!S.cfx||gt>S.cfx.t0+Math.min(S.cfx.len,2.4)+a);
  const tps=s=>{const e=gt+s;return()=>gt>e};
  const G={repos(){return tps(14)},entree(){startRun('normal',true);return tps(13)},renf(){neuf=false;S.arr=S.arr.map((v,i)=>G3().includes(i)?-99:1e9);S.ga=1;setTimeout(()=>{if(cur==='renf'&&S.mode==='play'){S.shake=6;arrive(1)}},600);return tps(5)},
    marche(){S.cortN=9;const s=plan(['promeneur'],gt);S.arrT=0;return tps(P1.walk+4)},
    coup(){const s=plan(['ecorce'],gt);return libre(1)},cri(){crier(1);return tps(4)},
    fin(){if(!neuf){S.arr=S.arr.map(()=>-99);S.ga=3}const E=SP.p1.end;S.th=[];S.ser=null;S.cnt=null;S.bossHp=0;S.mode='ko';S.koT=gt;for(let i=0;i<9;i++)S.fall[i]=gt+E.boom+(TRZ.on?TRZ.fallD(SL[i].x-HXF,E):(SL[i].x-HXF)/E.speed);return tps(9)},
    ecorce(){plan(['ecorce'],gt);return libre()},roses(){S.rc=1;plan(['roses'],gt);return libre()},liane(){plan(['liane'],gt);return libre()},vortex(){S.cortN=9;plan(['promeneur'],gt);return libre()},cortege(){S.cortN=9;plan(['cortege'],gt);return libre()},
    r1(){crier(1,'sentier');return libre()},r2(){if(!neuf&&S.ga<2){for(const i of P1.groups[1])S.arr[i]=-99;S.ga=2}crier(2,'procession');return libre()},foret(){S.arr=S.arr.map(()=>-99);S.ga=3;crier(9,'foret');return()=>S.mode==='ko'?gt>S.koT+8.5:libre(2)()}};
  function jouer(id){const my=++run;cur=id;fini=null;for(const x of qa('[data-g]'))x.classList.toggle('run',x.dataset.g===id);EG.vider();VI.vider&&VI.vider();
    try{hideCard();LB.menu.hide();LB.pause.hide()}catch(e){}try{if(id!=='entree')enJeu();fini=G[id]()}catch(e){console.log('PL',id,e.message)}}
  setInterval(()=>{try{if(!cur)return;if(S.mode==='card'){if(!S.cleared){beginPlay();S.introCard=false;S.nextAt=gt+99}else LB.card.hide()}if(cur!=='entree'&&S.mode==='dead'){jouer(cur);return}if(fini&&fini())jouer(cur)}catch(e){}},80);
  const tog=(m,v)=>{for(const x of qa('[data-m='+m+']'))x.classList.toggle('on',v)};
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();if(b.dataset.g){jouer(b.dataset.g);return}
    const m=b.dataset.m;
    if(m==='r'){lent=!lent;tog('r',lent);vit()}else if(m==='f'){frozen=!frozen;tog('f',frozen);vit()}else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else if(m==='p'){if(cur)jouer(cur)}else if(m==='z'){LP=(LP+1)%3;tog('z',LP>0)}else if(m==='d'){NV.on=!NV.on;tog('d',NV.on)}else if(m==='n'){neuf=!neuf;tog('n',neuf);if(cur)jouer(cur)}else if(m==='t'){rate=!rate;tog('t',rate);if(cur)jouer(cur)}
    else{AP=m==='b';NV.on=AP;tog('d',AP);tog('a',!AP);tog('b',AP);FIN.egare=egareG=AP?EG.egare:J0.egare;EG.vider();if(cur)jouer(cur)}});
  window.__pl={jouer,ap:v=>{AP=v},neuf:v=>{neuf=v},etat:()=>[cur,S.mode,gt]};
  setTimeout(()=>jouer('repos'),400);return{}})();
