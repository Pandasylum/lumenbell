/* ---------- LB.affichage : plein écran ou fenêtré (demande de Kevin, 22 déc. 2026 ; docs/decisions/2026-12-22-menus-combat-pc.md) ----------
   Ligne « Affichage » de LB.SETTINGS_T (type 'liste', menu déroulant), à la souris seulement, chapitres et hub.
   Le choix est gardé (lb-ecran) : changer de page fait sortir le navigateur du plein écran, il est redemandé au premier geste sur la page suivante.
   En plein écran, Échap reste au jeu (keyboard.lock) ; là où le navigateur sort quand même, la sortie vaut un Échap en combat.
   Version PC (window.LB_PC, pc/preload.js) : la fenêtre est à nous, avec en plus « Fenêtré plein écran » (sans bordure), impossible dans un navigateur. */
LB.affichage=(()=>{
  const PC=window.LB_PC;
  if(PC)return{utile:()=>true,MODES:[['plein','Fullscreen','Plein écran'],['bord','Borderless window','Fenêtré plein écran'],['fenetre','Windowed','Fenêtré']],
    get:PC.screen,set:PC.setScreen,change:PC.onScreen};
  const D=document,cle=()=>LB.key('ecran'),plein=()=>!!D.fullscreenElement;
  const MODES=[['plein','Fullscreen','Plein écran'],['fenetre','Windowed','Fenêtré']];
  let voulu=false,part=false,vuE=-1e9;const suite=[];
  const utile=()=>!LB.coarse&&!!D.fullscreenEnabled&&matchMedia('(pointer:fine)').matches;
  const entre=()=>D.documentElement.requestFullscreen().then(()=>navigator.keyboard&&navigator.keyboard.lock&&navigator.keyboard.lock(['Escape']));
  function set(v){LB.store.set(cle(),v);if((v==='plein')===plein())return;if(v==='plein')entre().catch(()=>{LB.store.set(cle(),'fenetre');suite.forEach(f=>f())});else{voulu=true;D.exitFullscreen().catch(()=>{voulu=false})}}
  if(utile()){
    addEventListener('pagehide',()=>{part=true});addEventListener('beforeunload',()=>{part=true});addEventListener('pageshow',()=>{part=false});
    addEventListener('keydown',e=>{if(e.key==='Escape')vuE=performance.now()},true);
    const geste=e=>{if(e.key==='Escape')return;for(const n of ['pointerup','keydown'])removeEventListener(n,geste,true);
      if(!plein()&&LB.store.get(cle(),'fenetre')==='plein')entre().catch(()=>{})};
    for(const n of ['pointerup','keydown'])addEventListener(n,geste,true);
    D.addEventListener('fullscreenchange',()=>{if(part)return;const v=voulu;voulu=false;LB.store.set(cle(),plein()?'plein':'fenetre');suite.forEach(f=>f());
      if(plein()||v||!D.getElementById('c')||performance.now()-vuE<500||LB.menu.visible())return;
      window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',cancelable:true}))})}
  return{utile,MODES,get:()=>plein()?'plein':'fenetre',set,change:f=>suite.push(f)};
})();

/* ---------- LB.liste : menu déroulant d'une ligne de réglage (S = {opts:[[valeur,en,fr]], get, set, change?}) ----------
   Échap ou un clic ailleurs referme la liste seule ; flèches pour parcourir. */
LB.liste=(()=>{
  let ouverte=null;
  const ferme=()=>{if(!ouverte)return;const{b,l}=ouverte;ouverte=null;l.hidden=true;b.setAttribute('aria-expanded','false');try{b.focus({preventScroll:true})}catch(e){}};
  function monte(row,S){const id='hsl-'+S.id;row.innerHTML='<span id="'+id+'"></span><div class="hsopts hsliste"><button type="button" class="hschoix" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="'+id+'"></button><div class="hsmenu" role="listbox" hidden></div></div>';
    const b=row.querySelector('.hschoix'),l=row.querySelector('.hsmenu');
    for(const o of S.opts){const x=document.createElement('button');x.type='button';x.dataset.v=o[0];x.setAttribute('role','option');x.addEventListener('click',()=>{ferme();S.set(o[0]);sync(row,S)});l.append(x)}
    b.addEventListener('click',()=>{if(ouverte){ferme();return}sync(row,S);ouverte={b,l};l.hidden=false;b.setAttribute('aria-expanded','true');l.querySelector('[aria-pressed=true]').focus({preventScroll:true})});
    if(S.change)S.change(()=>sync(row,S))}
  function sync(row,S){const v=S.get();row.firstChild.textContent=LB._(S.label[0],S.label[1]);
    row.querySelectorAll('.hsmenu button').forEach((x,i)=>{const o=S.opts[i],on=o[0]===v;x.textContent=LB._(o[1],o[2]);x.setAttribute('aria-pressed',String(on));x.setAttribute('aria-selected',String(on));if(on)row.querySelector('.hschoix').textContent=x.textContent+' ▾'})}
  window.addEventListener('keydown',e=>{if(!ouverte)return;const L=[...ouverte.l.children],i=L.indexOf(document.activeElement),d={ArrowDown:1,ArrowUp:-1}[e.key];
    if(e.key==='Escape'||e.key==='Tab')ferme();else if(d)L[(i+d+L.length)%L.length].focus();else return;e.preventDefault();e.stopImmediatePropagation()},true);
  document.addEventListener('pointerdown',e=>{if(ouverte&&!ouverte.l.parentNode.contains(e.target))ferme()},true);
  return{monte,sync};
})();
LB.LISTE_CSS=()=>`
.hsliste{position:relative}
:root .hsliste .hschoix{min-width:150px}
.hsmenu{position:absolute;right:-10px;top:calc(100% + 2px);z-index:3;display:grid;gap:4px;padding:10px;min-width:100%;background:linear-gradient(var(--matter),var(--night));box-shadow:0 0 0 1px color-mix(in srgb,var(--lis,#ffe2be) 45%,transparent),0 10px 22px rgba(0,0,0,.5)}.hsmenu[hidden]{display:none}
:root .hsliste .hsmenu button{white-space:nowrap}
`;
