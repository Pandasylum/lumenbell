/* ---------- LB.touches : choisir ses touches (demande de Kevin, 22 déc. 2026 ; docs/decisions/2026-12-22-menus-combat-pc.md) ----------
   Une ligne de LB.SETTINGS_T (type 'touches'), au menu des chapitres et au hub, à la souris seulement (jamais au doigt).
   Un clic sur une touche, puis la nouvelle touche ; Échap, un clic ailleurs ou la perte du focus annulent. Échap ouvre toujours la pause, non modifiable.
   Gardé dans lb-touches ({act:{c:code physique, l:lettre affichée}}) ; sans choix, les touches d'origine (DEF.k), toutes valables ensemble.
   Une touche déjà prise par un autre geste : les deux s'échangent. Le clic dans l'arène agit toujours.
   est(id, e) : cet événement clavier est-il ce geste ; nom(id) : nom affiché ; monte(ligne), sync(ligne) : le bloc de réglage. */
LB.touches=(()=>{
  const DEF={act:{k:[' ','Spacebar','ArrowUp','w','W','z','Z'],c:'Space',l:' '},pause:{k:['p','P'],c:'KeyP',l:'P'},retry:{k:['r','R'],c:'KeyR',l:'R'}},IDS=Object.keys(DEF);
  const NOM={act:()=>LB._('Action','Action'),pause:()=>LB._('Pause','Pause'),retry:()=>LB._('Retry','Réessayer')};
  const cle=()=>LB.key('touches');let M=null,attente=null;
  function lit(){if(M)return M;M={};try{const o=JSON.parse(LB.store.get(cle(),'{}'))||{};for(const id of IDS){const v=o[id];if(v&&typeof v.c==='string'&&typeof v.l==='string')M[id]={c:v.c,l:v.l}}}catch(e){}marque();return M}
  const marque=()=>document.documentElement.classList.toggle('lb-touches',!!Object.keys(M).length);
  const ecrit=()=>{LB.store.set(cle(),JSON.stringify(M));marque()};
  const de=id=>lit()[id]||DEF[id];
  function est(id,e){const m=lit();if(m[id])return e.code===m[id].c;
    return DEF[id].k.includes(e.key)&&!IDS.some(o=>o!==id&&m[o]&&m[o].c===e.code)}
  const lettre=l=>l===' '?LB._('Space','Espace'):l==='Shift'?LB._('Shift','Maj'):({ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→'})[l]||l.toUpperCase();
  const nom=id=>lettre(de(id).l);
  const valable=e=>!e.ctrlKey&&!e.altKey&&!e.metaKey&&!!e.code&&(e.key.length===1||e.key==='Shift'||/^Arrow/.test(e.key));
  function choisit(id,c,l){const m=lit(),avant=de(id),o=IDS.find(o=>o!==id&&de(o).c===c);if(o)m[o]={c:avant.c,l:avant.l};m[id]={c,l};ecrit()}
  function fin(){if(!attente)return;const r=attente.row;attente=null;sync(r)}
  let avale=null;   /* relâchement de la touche choisie : ne clique pas le bouton focalisé */
  window.addEventListener('keydown',e=>{if(!attente)return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
    if(e.key==='Escape'){fin();return}if(!valable(e))return;avale=e.code;choisit(attente.id,e.code,e.key);fin()},true);
  window.addEventListener('keyup',e=>{if(avale&&e.code===avale){avale=null;e.preventDefault();e.stopImmediatePropagation()}},true);
  window.addEventListener('blur',fin);
  document.addEventListener('pointerdown',e=>{if(attente&&!(e.target.closest&&e.target.closest('.hstouche')===attente.b))fin()},true);
  function monte(row){row.classList.add('hstouches');row.innerHTML='<span></span><button type="button" class="hsdef mlink"></button><div class="hsgrille"></div>';const g=row.lastChild;
    for(const id of IDS){const l=document.createElement('label');l.className='hsopts';const s=document.createElement('span'),b=document.createElement('button');b.type='button';b.className='hstouche';b.dataset.t=id;
      b.addEventListener('click',()=>{if(attente&&attente.b===b){fin();return}fin();attente={id,b,row};sync(row)});l.append(s,b);g.append(l)}
    row.querySelector('.hsdef').addEventListener('click',()=>{M={};ecrit();sync(row)})}
  function sync(row){row.firstChild.textContent=LB._('Keys','Touches');const d=row.querySelector('.hsdef');d.textContent=LB._('Default','Par défaut');d.disabled=!Object.keys(lit()).length;
    row.querySelectorAll('.hstouche').forEach(b=>{const id=b.dataset.t,on=!!attente&&attente.b===b;b.previousSibling.textContent=NOM[id]();
      b.textContent=on?'…':nom(id);b.setAttribute('aria-pressed',String(on))})}
  const touche=id=>({key:de(id).l,code:de(id).c});   /* événement clavier de ce geste (LB.manette) */
  return{est,nom,touche,monte,sync,utile:()=>!LB.coarse,choix:()=>!!attente};
})();
LB.TOUCHES_CSS=()=>`
.hstouches{border-top:1px solid color-mix(in srgb,var(--lis,#ffe2be) 25%,transparent);padding-top:10px}
.hsdef{min-height:36px;padding:2px 12px 4px;font:700 14px/1 var(--font-display);cursor:pointer}.hsdef:disabled{visibility:hidden}
.hsgrille{flex:1 0 100%;display:grid;grid-template-columns:1fr 1fr;gap:8px 22px}
.hsgrille label{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:15px}
:root .hsgrille .hstouche{min-width:84px;min-height:44px}
.lb-touches .controls>.hint{display:none}
`;
