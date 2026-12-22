/* Planche : bandeau et outils d'essai (rien de ce fichier ne va dans le jeu) */
NV.sort=null;NV.pare=true;
NV.pareAuto=()=>{if(S.phase!==3&&S.phase!==1)return;let tenir=false,taper=false;for(const th of S.threats){if(th.done||th.real===false)continue;if(th.hold){if(gt>=th.ta-.3&&gt<=th.tb+.03)tenir=true}else if(gt>=th.ti-.10&&gt<th.ti+.02)taper=true}
  if(tenir){if(!S.held)down();return}if(taper){if(!S.held&&S.pl.s==='ready')down();return}if(S.held)up()};

/* Ralenti : l'horloge du jeu entier passe au quart (l'image reste fluide). */
NV.vit=1;{let ln=null,vn=0;NV.horloge=n=>{if(ln==null){ln=vn=n;return n}vn+=Math.min(200,Math.max(0,n-ln))*NV.vit;ln=n;return vn}}
/* Veilleur à côté : le même dessin que dans le jeu, à la taille du boss, pour comparer la qualité. */
NV.cote=false;NV.temoin=(c,t)=>{if(!NV.cote||S.mode!=='play')return;c.save();c.translate(375,NV.G);c.scale(2.1,2.1);LB.watcherShadow(c,0,0,.4);LB.drawWatcher(c,0,0,'idle',t,{id:'temoin',glow:.4});c.restore()};
(function(){
  LB.lang.cur='fr';  let immortel=true,run=0,forme_=1,repos=false;
  const F1=[['','Au hasard'],['repos','Repos'],['coup','Coup reçu'],['bless','Blessure'],['bolt','Éclair'],['sweep','Faisceau'],['spike','Récifs'],['whip','Fouet'],['chunk','Anneau jeté'],['kwave','Vague'],['tide','Marée'],['night','Rage 1 · Nuit'],['morse','Rage 2 · Morse'],['dazzle','Assaut final']],
    F2=[['','Au hasard'],['repos','Repos'],['coup','Coup reçu'],['bless','Blessure'],['cross','Faisceaux'],['ring','Anneaux'],['moon','Ancre'],['trap','Cloches'],['shard','Éclat'],['reform','Recomposition'],['storm','Tempête'],['gulf','Rage 1 · Gouffre'],['rain','Rage 2 · Ronde'],['glas','Assaut final · Glas']],
    CI=[['in','Entrée'],['p2','Passage'],['out','Mort']];
  const bar=document.createElement('div');bar.id='nvBar';
  bar.innerHTML='<div class="p" hidden></div><div class="r"><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><i></i><button data-m="0">Ancien</button><button data-m="1" class="on">Phare</button><button data-m="2">Sans-Fond</button><i></i><button data-m="s">Moments</button><button data-m="r">Ralenti</button><button data-m="v">Veilleur géant</button><button data-m="c" class="on">Contres</button><button data-m="i" class="on">Sans mort</button><button data-m="x">Masquer</button><span></span></div>';
  const st=document.createElement('style');st.textContent='#nvBar{position:fixed;left:6px;bottom:6px;z-index:99999;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 130px)}#nvBar .r,#nvBar .p{display:flex;gap:4px;flex-wrap:wrap;align-items:center}#nvBar .p{margin-bottom:6px;max-width:640px}#nvBar .p[hidden]{display:none}#nvBar i{width:4px}#nvBar span{color:#dfe6f2;padding:0 4px;text-shadow:0 1px 2px #000}#nvBar button{font:inherit;white-space:nowrap;padding:9px 8px;border:1px solid #556;border-radius:4px;background:#0b0d16d9;color:#cdd;cursor:pointer;touch-action:manipulation}#nvBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#nvBar.min .p,#nvBar.min i,#nvBar.min button:not([data-m=x]){display:none}#nvBar.min{opacity:.6}';
  document.head.appendChild(st);document.body.appendChild(bar);const P=bar.querySelector('.p'),Q=m=>bar.querySelector('[data-m="'+m+'"]');
  for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,e=>e.stopPropagation());
  let cle='';const liste=()=>{if(forme_===0)P.hidden=true;P.innerHTML=(forme_===2?F2:F1).map(([k,l])=>'<button data-s="'+k+'"'+(k===cle?' class="on"':'')+'>'+l+'</button>').join('')+'<i></i>'+CI.map(([k,l])=>'<button data-c="'+k+'">'+l+'</button>').join('');Q('0').classList.toggle('on',forme_===0);Q('1').classList.toggle('on',forme_===1);Q('2').classList.toggle('on',forme_===2);Q('s').textContent=cle?''+(forme_===2?F2:F1).find(x=>x[0]===cle)[1]:'Moments'};
  {let n=0,d=0;const f=t=>{if(!d)d=t;n++;if(t-d>=1500){bar.querySelector('span').textContent=Math.round(n*1000/(t-d))+' i/s';n=0;d=t}requestAnimationFrame(f)};if(!window.__tick)requestAnimationFrame(f)}
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  setInterval(()=>{try{if(S.mode!=='play'||S.paused)return;if(S.phase===3&&S.form!==forme_&&(S.form===1||S.form===2)){forme_=S.form;cle='';NV.sort=null;repos=false;liste()}
    if(repos){S.pat=null;S.threats=[];S.nextAt=gt+9}
    if(NV.sort!=='glas'&&S.p4glas&&NV.force){S.finalDone=false;S.p4glas=null;NV.force=false}
    if(immortel){if(S.hp<S.hpMax){S.hp=S.hpMax;hud()}if(S.bossHp<S.bossMax*.55&&NV.sort!==null||S.bossHp<S.bossMax*.12){S.bossHp=S.bossMax;hud()}}}catch(e){}},100);
  async function aller(gp,my){let saut=false;const id=ORDER[gp-1];
    for(let i=0;i<80&&my===run;i++){try{if(S.mode==='menu'||!$('menu').hidden)startRun('normal',true);else if(!saut||S.phase!==id||S.mode==='dead'){jumpPhase(gp);saut=true}else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false;else if(S.mode==='play')return true}catch(e){}await wait(.12)}return false}
  function net(){S.pat=null;S.cnt=null;S.threats=[];S.finalDone=false;S.p4glas=null;S.rageNext=0;S.wounds=0;S.woundTs=[];S.lampOut=null;S.hp=S.hpMax;S.bossHp=S.bossMax;if(S.held)up();S.nextAt=gt+.3;hud()}
  /* l'Ancien : Avant = sa lampe validée le 21 déc., Après = la même que sur le Phare */
  const vue=()=>{ANP.vieux=forme_===0&&!NV.on;ANP.fix=forme_===0||NV.on};
  async function ancien(){const my=++run;forme_=0;vue();liste();if(!await aller(2,my)||my!==run)return;net()}
  async function forme(n){if(forme_===0){forme_=n;vue()}const my=++run;if(!(S.mode==='play'&&S.phase===ORDER[2])){if(!await aller(2,my))return false;if(!await aller(3,my))return false}
    if(my!==run)return false;if(S.form!==n){S.form=n;S.bossHp=S.bossMax;resetPhaseState();hud();beginPlay()}forme_=n;net();liste();return true}
  async function moment(k){if(k==='coup'){S.bossFlash=gt;S.shake=Math.max(S.shake||0,8);return}
    if(k==='bless'){if((S.wounds||0)>=2){S.wounds=0;S.woundTs=[]}else{S.wounds=(S.wounds||0)+1;S.woundTs=[...(S.woundTs||[]),gt];S.bossFlash=gt;S.shake=10}return}
    cle=k;P.hidden=true;Q('s').classList.remove('on');repos=k==='repos';NV.sort=k&&!repos?k:null;NV.force=k==='glas';if(!(S.mode==='play'&&S.phase===3&&S.form===forme_)&&!await forme(forme_))return;net();liste()}
  async function cine(k){cle='';P.hidden=true;Q('s').classList.remove('on');NV.sort=null;repos=false;const f=k==='out'?2:1;if(!await forme(f))return;const my=run;
    if(k==='in')playCine(3,'in',()=>{if(my===run)forme(1)});
    else if(k==='p2')playCine(3,'p2',()=>{S.form=2;forme_=2;S.bossHp=S.bossMax;resetPhaseState();hud();beginPlay();net();liste()});
    else playCine(3,'out',()=>{if(my===run)forme(2)})}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();if(b.dataset.s!=null)return moment(b.dataset.s);if(b.dataset.c)return cine(b.dataset.c);const m=b.dataset.m,tg=v=>b.classList.toggle('on',v);
    if(m==='a'||m==='b'){NV.on=ANP.fix=m==='b';Q('a').classList.toggle('on',!NV.on);Q('b').classList.toggle('on',NV.on);vue()}
    else if(m==='0'){cle='';NV.sort=null;repos=false;ancien()}
    else if(m==='1'||m==='2'){cle='';NV.sort=null;repos=false;forme(+m)}
    else if(m==='s'){P.hidden=forme_===0||!P.hidden;tg(!P.hidden)}
    else if(m==='r'){NV.vit=NV.vit===1?.25:1;tg(NV.vit!==1)}
    else if(m==='v'){NV.cote=!NV.cote;tg(NV.cote)}
    else if(m==='c'){NV.pare=!NV.pare;tg(NV.pare);if(!NV.pare&&S.held)up()}
    else if(m==='i'){immortel=!immortel;tg(immortel)}
    else if(m==='x'){b.textContent=bar.classList.toggle('min')?'Boutons':'Masquer'}});
  window.__nv={ancien,forme,moment,cine,net};liste();if(!window.__tick)setTimeout(()=>forme(1),400);
})();
