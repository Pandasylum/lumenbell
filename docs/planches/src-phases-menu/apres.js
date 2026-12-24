/* la proposition, posée sur le vrai jeu (planche seulement) : choisir une difficulté ouvre le menu des phases, sur le modèle de celui de l'Épreuve, et le même verrou en combat */
{const D=document,$=s=>D.querySelector(s),DK=['easy','normal','hard'],M=':root .ov.menu ',PC='(min-width:901px) and (min-height:521px)',TEL='(max-height:520px) and (orientation:landscape)';
const NOMS={1:[['The Bridge','Le pont'],['The Foundry','La Fonderie'],['The Bell Tower','Le Clocher']],2:[['The Mirror Hall','La salle des reflets'],['The Hold','La cale'],['The Reefs','Les récifs']],
 3:[['The Lost','Les Égarés'],['The Boughs','La Ramure'],['The Deafwood','Le Bois-Sourd']],4:[['The Frost Brethren','Les Frères de givre'],['The Sentinel','La Sentinelle'],['The Frost Scribe','Le Scribe de givre']]};
const CAD='<svg class="cad" viewBox="0 0 12 14" aria-hidden="true"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M1 6h10v7.4H1z" fill="currentColor"/></svg>';
let dk='normal',run='normal';const W=Object.assign({easy:0,normal:0,hard:0},window.__prog);   /* plus haute phase battue, par difficulté */
let libre=!!window.__essai;const ouvre=(d,n)=>libre||n===1||DK.slice(DK.indexOf(d)).some(x=>W[x]>=n-1);   /* une difficulté ouvre aussi les plus faciles */
const st=D.createElement('style'),SM=':root .ov.menu:has(#mphP:not([hidden])) ';st.textContent=`
/* le menu de l'Épreuve, avec trois boutons au lieu de deux : mêmes tailles, même cadre, même Retour, même place */
${M}#mphP{left:50%;transform:translateX(-50%)!important;grid-template-columns:repeat(3,minmax(0,1fr));bottom:var(--mb)}${M}#mphP[hidden]{display:none}
${M}#mBackP{grid-column:1/-1;justify-self:center;width:var(--lc)}
${SM}:is(#introBtn,#outroBtn,.mfoot,#mResume,#mRetry){display:none}
/* la difficulté choisie : une ligne de titre, comme celle du chapitre ; pas de cadre, il passait pour un bouton */
${M}#mNiv{left:50%;transform:translateX(-50%)!important;white-space:nowrap;padding:.12em 1.6em .2em;text-shadow:0 1px 0 var(--night),0 0 4px var(--night),0 0 9px var(--night);background:radial-gradient(closest-side,color-mix(in srgb,var(--night) 78%,transparent) 35%,transparent)}${M}#mNiv[hidden]{display:none}
${M}#mphP button.ferme{opacity:1;cursor:not-allowed}${M}#mphP button.ferme::before{opacity:.4}${M}#mphP button.ferme :is(b,span){color:color-mix(in srgb,var(--fg) 56%,var(--matter))}
.cad{width:.72em;height:.84em;vertical-align:-.04em;margin-right:.42em}
html .top .phases li.ferme button{opacity:1!important;cursor:not-allowed;font-size:0;color:color-mix(in srgb,var(--fg) 46%,var(--matter))}html .top .phases li.ferme::before{opacity:.45}
html .top .phases .cad{display:none}html .top .phases li.ferme .cad{display:block;width:13px;height:15px;margin:auto}
@media ${PC}{${M}#mphP{width:calc(786px*var(--u))}${M}#mBackP{min-height:calc(52px*var(--u));padding:0 0 2px}${M}#mBackP b{font-size:calc(20px*var(--u))}
 ${M}#mNiv{bottom:calc(var(--mb) + 162px*var(--u));font-size:calc(25px*var(--u))}html .top .phases li.ferme .cad{width:calc(14px*var(--u));height:calc(16px*var(--u))}}
@media ${TEL}{${M}#mphP{width:min(600px,calc(100vw - 32px))}${M}#mBackP{min-height:44px;padding:0 0 2px}${M}#mphP button:not(#mBackP) span{font-size:14px}${M}#mNiv{bottom:calc(var(--mb) + 118px);font-size:19px}}`;D.head.appendChild(st);
const mM=$('#mphM'),P=D.createElement('div'),N=D.createElement('div');P.className='mph';P.id='mphP';P.hidden=true;P.setAttribute('role','group');P.setAttribute('aria-label','Phases');N.className='eyebrow chap';N.id='mNiv';N.hidden=true;
P.innerHTML=[1,2,3].map(n=>'<button type="button" data-n="'+n+'"><b></b><span></span></button>').join('')+'<button type="button" id="mBackP"><b></b></button>';mM.after(P);P.after(N);
const maj=()=>{P.querySelectorAll('[data-n]').forEach(b=>{const n=+b.dataset.n,o=ouvre(dk,n);b.setAttribute('aria-disabled',String(!o));b.classList.toggle('ferme',!o);
  b.querySelector('b').innerHTML=(o?'':CAD)+'Phase '+['I','II','III'][n-1];b.querySelector('span').textContent=o?LB._(...NOMS[window.__ch][n-1]):LB._('To unlock','À débloquer')});
 $('#mBackP b').textContent=LB._('‹ Back','‹ Retour');const d=mM.querySelector('[data-diff='+dk+']');N.textContent=d.querySelector('b').textContent+' · '+d.querySelector('span').textContent;
 mM.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.diff===dk)))};
const vue=on=>{maj();P.hidden=N.hidden=!on;mM.hidden=on;try{(on?[...P.querySelectorAll('[data-n]:not(.ferme)')].pop():mM.querySelector('[data-diff='+dk+']')).focus({preventScroll:true})}catch(e){}};
window.__vue=vue;
const frise=()=>D.querySelectorAll('#phases li').forEach(li=>{const b=li.querySelector('button'),f=!ouvre(run,+b.dataset.ph);if(!b.querySelector('.cad'))b.insertAdjacentHTML('beforeend',CAD);li.classList.toggle('ferme',f);if(f)b.disabled=true});
let passe=false;
window.__lance=n=>{if(!ouvre(dk,n))return;vue(false);run=dk;passe=true;mM.querySelector('[data-diff='+dk+']').click();passe=false;if(n>1)$('#phases button[data-ph="'+n+'"]').click();frise()};
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#mphM button');if(!b||passe)return;if(b.dataset.diff==='trial')return;e.stopImmediatePropagation();e.preventDefault();dk=b.dataset.diff;vue(true)},true);
P.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='mBackP')vue(false);else __lance(+b.dataset.n)});
D.addEventListener('click',e=>{if(e.target.closest('[data-lang]'))maj()});
const tr=LB.hud.track;LB.hud.track=(n,o)=>{tr(n,o);frise()};
const ph=LB.feats.phase;LB.feats.phase=(c,n,o)=>{run=o&&o.dk||'normal';ph.call(LB.feats,c,n,o);setTimeout(frise,0)};
const won=LB.feats.won;LB.feats.won=(c,n,o)=>{W[run]=Math.max(W[run],n);won.call(LB.feats,c,n,o);D.querySelectorAll('#phases button').forEach(b=>{if(ouvre(run,+b.dataset.ph))b.disabled=false});frise();maj()};
/* version d'essai seulement : un réglage de plus */
if(window.__essai){const L={id:'essai',type:'toggle',label:['Everything open','Tout ouvert'],get:()=>libre,set:v=>{libre=v;D.querySelectorAll('#phases button').forEach(b=>{if(ouvre(run,+b.dataset.ph))b.disabled=false});frise();maj()}},r=D.createElement('div');
 LB.SETTINGS_T.push(L);r.className='hsrow';r.dataset.id='essai';r.innerHTML='<span></span><div class="hsopts" role="group"><button type="button" data-v="true"></button><button type="button" data-v="false"></button></div>';
 r.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{L.set(b.dataset.v==='true');LB.settings.sync()}));$('#lbSet .hsrows').prepend(r);LB.settings.sync()}
maj();frise()}
