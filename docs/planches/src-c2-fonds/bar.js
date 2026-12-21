/* Planche « fonds et cinés du C2, refonte » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de ce fichier ne va dans le jeu.
   Avant / Après : bascule libre, à tout moment, combat et cinématiques. Contempler : le boss n'attaque pas ; Combat : il attaque normalement, le Veilleur joue vraiment.
   Un plan de ciné tourne en boucle dans le vrai cadre des cinématiques (légende et titre compris) ; « entière » joue tout, avec les sons de synthèse (les sons enregistrés ne sont pas embarqués). */
(function(){
  let calme=true,run=0,bcl=null,rg=-1;
  const bar=document.createElement('div');bar.id='dcBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="c" class="on">Contempler</button><button data-m="x">Masquer</button></div>'+
    '<div><button data-p="1">I · la salle des miroirs</button><button data-p="2">II · la cale</button><button data-p="3">III · les récifs</button><button data-r>II · la rage, le mur tombe</button></div>'+
    '<div><b>Intro</b><button data-c="intro,0">1 la côte</button><button data-c="intro,1">2 le Phare</button><button data-c="intro,2">3 la plage</button><button data-c="intro,3">4 la lueur</button><button data-c="intro,4">5 le titre</button><button data-c="intro,-1">entière</button></div>'+
    '<div><b>Outro</b><button data-c="outro,0">1 le matin</button><button data-c="outro,1">2 la cloche</button><button data-c="outro,2">3 la vallée</button><button data-c="outro,3">4 la forêt</button><button data-c="outro,4">5 à suivre</button><button data-c="outro,-1">entière</button></div>';
  const st=document.createElement('style');st.textContent='#dcBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#dcBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#dcBar b{color:#cdd;min-width:34px;text-shadow:0 1px 2px #000}#dcBar button{font:inherit;padding:8px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#dcBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#dcBar.haut{bottom:auto;top:6px}#dcBar.min div:not(:first-child),#dcBar.min button:not([data-m=x]):not([data-m=a]):not([data-m=b]){display:none}@media (max-height:480px){#dcBar{font-size:11px}#dcBar button{padding:6px 7px}}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const plier=o=>{bar.classList.toggle('min',o);bar.querySelector('[data-m=x]').textContent=o?'Boutons':'Masquer'},petit=()=>innerHeight<480;
  /* pendant une ciné, le bandeau passe en haut : la légende reste lisible ; sur téléphone il se replie après chaque choix */
  setInterval(()=>bar.classList.toggle('haut',LB.cine.active()),120);
  const wait=s=>new Promise(r=>setTimeout(r,s*1000)),coche=(sel,f)=>{for(const x of bar.querySelectorAll(sel))x.classList.toggle('on',f(x))};
  const setAB=b=>{PL.set(b);coche('[data-m=a],[data-m=b]',x=>(x.dataset.m==='b')===b)};
  setInterval(()=>{try{if(S.mode!=='play'||S.paused)return;if(calme){S.hp=S.hpMax;/* après la rage, le mur détruit reste visible : pas de Rouille par-dessus */if(rg===run&&S.pat&&S.pat.spell!=='lame'&&!S.rageNext){S.pat=null;S.threats=[];S.rust=null;S.nextAt=gt+3}if(!S.rageNext&&!S.pat&&!S.cnt&&!S.threats.length)S.nextAt=gt+3}}catch(e){}},200);
  const finCine=()=>{bcl=null;if(LB.cine.active())LB.cine.skip()};
  async function aller(p){const my=++run;finCine();coche('[data-p]',x=>+x.dataset.p===p);coche('[data-r]',()=>false);coche('[data-c]',()=>false);const id=ORDER[p-1];
    for(let i=0;i<60&&my===run;i++){try{if(S.mode==='menu'||!$('menu').hidden)startRun('normal',true);else if(S.phase!==id||S.mode==='dead')jumpPhase(p);else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;else if(S.mode==='play')break}catch(e){}await wait(.3)}}
  /* la rage de l'Ancien : mur entier, puis sa Lame de fond (deux coups derrière lui) */
  async function rage(){aller(2);const my=run;coche('[data-r]',()=>true);for(let i=0;i<60&&my===run&&!(S.phase===1&&S.mode==='play'&&!S.paused);i++)await wait(.2);if(my!==run)return;PL.CALE.raz();S.lames=null;S.rust=null;S.threats=[];S.pat=null;S.cnt=null;S.rageN=0;await wait(1);if(my!==run)return;S.rageN=1;S.rageNext=1;S.nextAt=gt+.1;rg=my}
  /* un plan : la ciné démarre, saute à l'instant du plan (les sons d'avant sont marqués joués), puis revient en arrière à la fin du plan */
  function plan(nom,i){++run;finCine();coche('[data-p],[data-r]',()=>false);coche('[data-c]',x=>x.dataset.c===nom+','+i);if(S.mode==='play'||$('menu').hidden)showMenu();(nom==='intro'?replayPrologue:replayEpilogue)();if(i<0)return;
    const D=CINE_D[nom];let s=0;for(let j=0;j<i;j++)s+=D[j];MUSIC.stop();(nom==='intro'?PSFX:EFXL).forEach((x,k)=>{if(x[0]<s)S.cineDone[(nom==='intro'?'pfx':'efx')+k]=1});S.cineDone.epmus=1;
    if(s)LB.cine.step(s+.001,false);bcl={d:D[i]-.12,t0:performance.now()}}
  setInterval(()=>{if(!LB.cine.active()){if(bcl){bcl=null;coche('[data-c]',()=>false)}return}if(!bcl)return;const n=performance.now();if(n-bcl.t0>=bcl.d*1000){LB.cine.step(-(n-bcl.t0)/1000+.02,false);bcl.t0=n}},40);
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if((b.dataset.p||b.dataset.c||b.dataset.r!=null)&&petit())plier(true);if(b.dataset.r!=null){rage();return}if(b.dataset.p){aller(+b.dataset.p);return}if(b.dataset.c){const[n,i]=b.dataset.c.split(',');plan(n,+i);return}
    const m=b.dataset.m;
    if(m==='c'){calme=!calme;b.classList.toggle('on',calme);b.textContent=calme?'Contempler':'Combat';if(!calme)try{S.nextAt=gt+.8}catch(e){}}
    else if(m==='x')plier(!bar.classList.contains('min'))
    else setAB(m==='b')});
  if(petit())plier(true);
  if(!window.__tick)setTimeout(()=>aller(1),500);
})();
