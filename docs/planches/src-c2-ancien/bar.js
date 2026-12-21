/* Planche « L'Ancien de Rouille » : bandeau en bas à gauche (dans l'IIFE du chapitre). Rien de ce fichier ne va dans le jeu.
   Avant = le jeu actuel ; Après = l'Ancien, ses sorts et ses contres refaits (apres.js, drapeau ANP.fix). Bascule libre, même en plein sort.
   Les boutons de sort rejouent un seul sort en boucle, aux temps du jeu. « Il pare seul » : le Veilleur pare tout, on voit chaque contre. */
(function(){
  const VER='v5',CNT=['harpoon','sweep','wave','dwave','lame','rust'];let lam=null,vie=true,auto=true,mode='',run=0,ci=0,lent=false;
  const SCN=[['','Au hasard'],['repos','Repos'],['duo','Côte à côte'],['harpoon','Harpon'],['sweep','Ancre'],['wave','Vague'],['lame','Lame de fond'],['dwave','Double vague'],['rust','Rouille'],['glas','Glas'],['cri','Cri de rage'],['coup','Coup reçu'],['entree','Entrée'],['fin','Fin']];
  /* ralenti : l'horloge des images passe au quart, les durées du jeu ne changent pas */
  const raf=window.requestAnimationFrame.bind(window);let k=1,r0=null,v0=0,der=0;
  window.requestAnimationFrame=cb=>raf(ts=>{der=ts;if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const vit=n=>{if(r0!==null){v0+=(der-r0)*k;r0=der}k=n;LB.LOOP_T.capHz=n<1?1e9:100};
  const bar=document.createElement('div');bar.id='anBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="r">Ralenti ×¼</button><button data-m="p" class="on">Il pare seul</button><button data-m="i" class="on">Sans mort</button><button data-m="x">Masquer</button><span>'+VER+'</span></div><div class="s">'+SCN.map(([q,l])=>'<button data-s="'+q+'"'+(q?'':' class="on"')+'>'+l+'</button>').join('')+'</div>';
  const st=document.createElement('style');st.textContent='#anBar{position:fixed;left:6px;bottom:6px;right:6px;z-index:99999;opacity:.9;font:12px/1 system-ui,sans-serif;display:flex;flex-direction:column;gap:3px;pointer-events:none}#anBar div{display:flex;gap:3px;align-items:center;flex-wrap:wrap}#anBar span{color:#99a;padding:0 6px}#anBar button{pointer-events:auto;font:inherit;padding:7px 8px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#anBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#anBar.min .s,#anBar.min button:not([data-m=x]),#anBar.min span{display:none}@media(max-height:430px){#anBar{font-size:11px}#anBar button{padding:6px 6px}}@media(max-width:880px){#anBar{font-size:10px}#anBar button{padding:5px 4px}}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  /* état du mur derrière l'Ancien : 0 entier, 2 éventré (planches déjà au sol) */
  const mur=n=>{S.murC=n;S.murT=n?{1:-99,2:-99}:null};
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  /* une fois par image, avant la mise à jour du jeu */
  ANP.pas=()=>{if(S.mode!=='play'||S.paused||S.phase!==1)return;
    if(vie){if(S.hp<S.hpMax){S.hp=S.hpMax;hud()}if(mode&&mode!=='fin'&&S.bossHp<S.bossMax){S.bossHp=S.bossMax;hud()}}
    if(mode==='glas')S.glasN=0;
    /* Lame de fond en boucle : le mur est remis entier avant chaque reprise, pour revoir la casse */
    if(mode==='lame'){const L=S.lames&&S.lames[S.lames.length-1];if(L&&L!==lam){lam=L;mur(0)}}
    if(S.pat&&mode==='lame')S.pat.rage=1;if(S.pat&&mode==='dwave')S.pat.rage=2;
    if(mode==='rust'&&S.rust&&S.rust.won&&!S.cnt&&!S.pat&&gt>S.nextAt-.1){S.rust=null;S.nextAt=gt+.6}
    if(mode==='repos'||mode==='duo')S.nextAt=gt+9;
    if(mode==='cri'){S.nextAt=gt+9;if(gt>S.roarT+S.roarD+1.4||S.roarT<0){S.rageN=(S.rageN||0)%3+1;S.roarT=gt;S.roarD=LB.rageState.dur(S.rageN);S.shake=10;rageCry(9)}}
    if(mode==='coup'){S.nextAt=gt+9;if(!S.cnt&&gt>(S.anpT||0)){const sp=CNT[ci++%CNT.length],D=sp==='harpoon'?R_CNT.harpoon:sp==='lame'||sp==='dwave'?R_CNT.rage:R_CNT[1];S.kingHitT=null;S.cnt={t:gt,dmg:0,dur:D.dur,hitAt:D.hitAt,k:1,spell:sp};S.anpT=gt+D.dur+.9;play('counter')}}
    if(auto){let t=null;for(const q of S.threats)if(!q.done&&q.real!==false&&q.ti!=null&&(!t||q.ti<t.ti))t=q;
      if(t&&gt>=t.ti-.11&&S.pl.s!=='act'&&LB.hero.press(S.pl,gest(),gt)){S.guardT=gt;LB.hero.release(S.pl)}
      if(t&&gt>=t.ti-.034&&!stops(t))success(t,true)}};
  /* le Veilleur à la taille du boss, pour comparer les deux dessins */
  ANP.duo=()=>{if(mode==='duo'&&S.phase===1&&!S.cine&&S.mode==='play')LB.drawWatcher(ctx,412,GY,'idle',rt,{id:77,scale:2.25,glow:.4})};
  async function aller(my,cine){let saut=!cine&&S.phase===1&&S.mode==='play';for(let i=0;i<120&&my===run;i++){try{if(S.mode==='menu'||!$('menu').hidden)startRun('normal',true);else if(!saut||S.phase!==1||S.mode==='dead'){jumpPhase(2);mur(0);saut=true;if(cine)await wait(.3)}
      else if(S.mode==='cine'){if(!cine)endCine()}else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;else if(S.mode==='play')return my===run}catch(e){}await wait(.2)}return false}
  async function scene(q){const my=++run;mode=q;for(const x of bar.querySelectorAll('[data-s]'))x.classList.toggle('on',x.dataset.s===q);ANP.sort={harpoon:1,sweep:1,wave:1,lame:1,dwave:1,rust:1,glas:1}[q]?q:null;
    if(!await aller(my,q==='entree'))return;if(q==='entree')return scene('repos');
    S.pat=null;S.cnt=null;S.threats=[];S.lames=null;S.rust=null;S.echoes=[];S.rageN=0;S.finalDone=false;S.glasN=0;S.roarT=-9;S.kingHitT=null;S.anpT=0;S.bossHp=S.bossMax;S.nextAt=gt+(q?.5:1);mur({rust:2,dwave:2,glas:2,fin:2,cri:2}[q]||0);lam=null;hud();
    if(q==='fin'){S.finalDone=true;S.bossHp=1;hud();finishStart();while(my===run&&S.phase===1&&S.mode!=='card')await wait(.2);if(my===run)scene('repos')}
    if(!q)while(my===run){await wait(.3);if(S.phase!==1||S.mode==='dead'){if(!await aller(my))return}}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();if(b.dataset.s!=null)return scene(b.dataset.s);const m=b.dataset.m;
    if(m==='i'){vie=!vie;b.classList.toggle('on',vie)}else if(m==='p'){auto=!auto;b.classList.toggle('on',auto)}
    else if(m==='r'){lent=!lent;b.classList.toggle('on',lent);vit(lent?.25:1)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else{ANP.fix=m==='b';for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===ANP.fix)}});
  window.__an={scene,vit,etat:()=>({mode:S.mode,phase:S.phase,gt,sc:mode,cnt:S.cnt&&S.cnt.spell,pat:S.pat&&S.pat.spell})};if(!window.__cap)setTimeout(()=>scene(''),400);
})();
