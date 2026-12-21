/* Planche « La Voix » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de ce fichier ne va dans le jeu.
   Avant = le jeu actuel ; Après = la Voix refaite (VO_ON.v). Bascule libre en plein coup, même figé : même instant, même pose.
   Chaque bouton rejoue en boucle une scène du vrai jeu (P2 et ses temps inchangés) ; le Veilleur esquive seul, donc chaque sort est suivi de son vrai contre. */
(function(){
  const SCN=[['repos','Repos'],['volley','Orbes'],['wail','Lamentation'],['rain','Pluie d’éclats'],['cri','Rage · Cri'],['echo','Rage · Échos'],['dance','Dernier assaut'],['touche','Coup reçu'],['entree','Entrée'],['fin','Fin']];
  const CNT=['volley','wail','rain','cri','echo','dance'];
  let sc='repos',cn=null,esq=true,rate=1,fige=false,next=0;
  /* rien ne s'enregistre : ni hauts faits, ni progression */
  try{LB.store.set=()=>{};for(const k of Object.keys(LB.feats))if(typeof LB.feats[k]==='function'&&/unlock|award|won|gesture|spoil|denied|phase/.test(k))LB.feats[k]=()=>{}}catch(e){}
  /* ralenti et arrêt : l'horloge donnée à la boucle du jeu */
  LB.LOOP_T.capHz=1e9;const raf0=window.requestAnimationFrame.bind(window);let V=null,P=null;
  window.requestAnimationFrame=f=>raf0(n=>{if(P===null){P=n;V=n}if(n>P){V+=Math.min(100,n-P)*(fige?0:rate);P=n}f(V)});
  const bar=document.createElement('div');bar.id='voBar';
  const B=(k,v,l,on)=>`<button data-${k}="${v}"${on?' class="on"':''}>${l}</button>`;
  bar.innerHTML='<div>'+B('m','a','Avant')+B('m','b','Après',1)+B('m','r','Ralenti')+B('m','f','Figer')+B('m','j','Rejouer')+B('m','e','Esquive auto',1)+B('m','c','Contre seul')+B('m','x','Masquer')+'</div><div class="s">'+SCN.map(q=>B('s',q[0],q[1],q[0]==='repos')).join('')+'</div>';
  const st=document.createElement('style');st.textContent='#voBar{position:fixed;left:max(6px,env(safe-area-inset-left));bottom:6px;z-index:99999;font:12px/1 system-ui,sans-serif;display:flex;flex-direction:column;gap:3px;max-width:calc(100vw - 135px)}#voBar div{display:flex;gap:3px;align-items:center;flex-wrap:wrap}#voBar span{color:#aab;padding:0 4px}#voBar button{font:inherit;padding:8px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer;touch-action:manipulation}#voBar button.on{background:#e8ecf8;color:#111;border-color:#fff}@media(max-height:480px){#voBar{font-size:11px}#voBar button{padding:7px 7px}}#voBar.min .s,#voBar.min button:not([data-m=x]):not([data-m=a]):not([data-m=b]){display:none}';
  document.head.appendChild(st);document.body.appendChild(bar);
  for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,e=>e.stopPropagation());
  const genre={volley:t=>t.k==='orb'&&t.vsi==null,wail:t=>t.k==='wail',rain:t=>t.k==='shard'&&t.fly};
  /* un sort donné, tiré par le vrai générateur du jeu */
  const tire=k=>{const f=1/(RHY.sp*VOICE_SPEED);let T;if(k==='cri'||k==='echo')T=P2(1,f,gt+.25,false,k==='cri'?1:2);else if(k==='dance')T=P2(1,f,gt+.6,true);else for(let i=0;i<200;i++){T=P2(0,f,gt+.25,false);if(T.every(genre[k]))break}return T};
  const spawn0=spawn;
  spawn=function(){S.frz=null;S.frzOff=null;S.shardGone=null;S.room=null;
    if(cn){const rg=cn==='cri'||cn==='echo'||cn==='dance',c=rg?R_CNT.rage:R_CNT[2];
      if(cn==='volley'||cn==='rain')S.frz=[0,1,2,3,4].slice(0,cn==='rain'?4:5).map(i=>({t:gt-2+i*.35,i,kd:cn==='rain'?'s':'p'}));
      S.cnt={t:gt,dmg:1,dur:c.dur,hitAt:c.hitAt,k:2,spell:cn,side:0,ri:0,rage:rg?1:0,big:rg?1:0};S.nextAt=gt+c.dur+1.1;play('counter');return}
    if(sc==='touche'){damageBoss(1);S.nextAt=gt+2.2;return}
    if(sc==='repos'||sc==='entree'||sc==='fin'){S.nextAt=gt+1e9;return}
    S.finalDone=sc==='dance';const l=tire(sc),q=sched(l);q.spell=l.spell;q.side=l.side;q.ri=l.ri;q.rage=sc==='cri'||sc==='echo'?1:0};
  const phase=()=>{S=fresh('normal');S.full=false;S.cineDone={};hideMenu();hideCard();enterPhase(2,{first:true})};
  function repart(){try{cn=cn||null;if(sc==='entree'&&!cn){phase();return}phase();endCine();S.nextAt=gt+.5;
    if(!cn&&(sc==='cri'||sc==='echo'||sc==='dance')){const n=sc==='echo'?2:1;S.rageN=1;S.roarT=gt;S.roarD=LB.rageState.dur(n);S.nextAt=gt+S.roarD;S.shake=10;rageCry(sc==='dance'?9:n)}
    if(!cn&&sc==='fin')S.finT=gt+.8}catch(e){console.log(e)}}
  introCard=()=>beginPlay2();clearedCard=()=>{S.mode='card';next=performance.now()+900};
  function beginPlay2(){beginPlay();S.nextAt=gt+.5}
  /* esquive au bon moment, seulement sur les vraies attaques */
  const up0=update;update=function(dt){if(S.mode==='play'&&!S.paused){S.hp=S.hpMax;if(S.finT&&gt>=S.finT){S.finT=0;S.bossHp=1;damageBoss(1)}else if(S.bossHp<S.bossMax&&!(sc==='fin'&&!cn))S.bossHp=S.bossMax;
      if(esq&&S.pl.s==='ready')for(const t of S.threats)if(!t.done&&t.real!==false&&t.ti!=null&&t.ti-gt<.11&&t.ti>gt){down();up();break}}
    return up0(dt)};
  setInterval(()=>{if(next&&performance.now()>next){next=0;repart()}},150);
  const marque=()=>{for(const x of bar.querySelectorAll('[data-s]'))x.classList.toggle('on',x.dataset.s===sc);bar.querySelector('[data-m=c]').classList.toggle('on',!!cn)};
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const d=b.dataset;
    const relance=()=>{marque();fige=false;bar.querySelector('[data-m=f]').classList.remove('on');next=0;repart()};
    /* « Contre seul » : rejoue en boucle le contre du sort choisi, sans attendre le sort */
    if(d.s){sc=d.s;cn=cn&&CNT.includes(sc)?sc:null;relance();return}
    if(d.m==='c'){if(cn)cn=null;else{if(!CNT.includes(sc))sc='volley';cn=sc}relance();return}
    if(d.m==='a'||d.m==='b'){VO_ON.v=d.m==='b';for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',x===b)}
    else if(d.m==='r'){rate=rate===1?.25:1;b.classList.toggle('on',rate!==1)}
    else if(d.m==='f'){fige=!fige;b.classList.toggle('on',fige)}
    else if(d.m==='j'){next=0;repart()}
    else if(d.m==='e'){esq=!esq;b.classList.toggle('on',esq)}
    else if(d.m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}});
  window.__vo={scene:(s,c)=>{sc=s;cn=c||null;marque();repart()}};
  setTimeout(repart,300);
})();
