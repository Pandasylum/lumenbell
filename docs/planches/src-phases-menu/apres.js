/* la proposition, posée sur le vrai jeu (planche seulement) : une ligne de phases sous les difficultés, et le même verrou en combat */
{const D=document,$=s=>D.querySelector(s),DK=['easy','normal','hard'],M=':root .ov.menu ',PC='(min-width:901px) and (min-height:521px)',TEL='(max-height:520px) and (orientation:landscape)';
const NOMS={1:[['The Bridge','Le pont'],['The Foundry','La Fonderie'],['The Bell Tower','Le Clocher']],2:[['The Mirror Hall','La salle des reflets'],['The Hold','La cale'],['The Reefs','Les récifs']],
 3:[['The Lost','Les Égarés'],['The Boughs','La Ramure'],['The Deafwood','Le Bois-Sourd']],4:[['The Frost Brethren','Les Frères de givre'],['The Sentinel','La Sentinelle'],['The Frost Scribe','Le Scribe de givre']]};
const CAD='<svg class="cad" viewBox="0 0 12 14" aria-hidden="true"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M1 6h10v7.4H1z" fill="currentColor"/></svg>';
let dk='normal',run='normal';const W=Object.assign({easy:0,normal:0,hard:0},window.__prog);   /* plus haute phase battue, par difficulté */
let libre=!!window.__essai;const ouvre=(d,n)=>libre||n===1||DK.slice(DK.indexOf(d)).some(x=>W[x]>=n-1);   /* une difficulté ouvre aussi les plus faciles */
const st=D.createElement('style');st.textContent=`
${M}#mphP{grid-template-columns:repeat(3,minmax(0,1fr))}
${M}#mphP[hidden]{display:none}
/* fermée : la plaque reste pleine, seuls les mots et le liseré s'éteignent (lisible sur la neige comme sur la nuit) */
${M}#mphP button[aria-disabled=true]{opacity:1}${M}#mphP button[aria-disabled=true]::before{opacity:.4}${M}#mphP button[aria-disabled=true] :is(b,span){color:color-mix(in srgb,var(--fg) 56%,var(--matter))}
html .top .phases li.ferme{opacity:1}html .top .phases li.ferme button{opacity:1!important;position:relative;color:color-mix(in srgb,var(--fg) 45%,var(--matter));cursor:not-allowed}
html .top .phases li.ferme::before{opacity:.45}
.cad{display:none}html .top .phases li.ferme .cad{display:block;position:absolute;right:5px;bottom:5px;width:9px;height:11px;color:var(--lis);opacity:.85}
@media ${PC}{${M}#mphP{bottom:calc(var(--mb) + 66px*var(--u));width:calc(700px*var(--u))}${M}#mphM{bottom:calc(var(--mb) + 148px*var(--u))!important;width:calc(764px*var(--u))}
 ${M}#mphP button{min-height:calc(68px*var(--u))}${M}#mphP button b{font-size:calc(22px*var(--u))}${M}#mphP button span{font-size:calc(16px*var(--u))}
 ${M}#mResume,${M}#mRetry{bottom:calc(var(--mb) + 246px*var(--u))!important}}
@media ${TEL}{${M}#mphP{bottom:calc(var(--mb) + 52px);width:min(520px,calc(100vw - 32px))}${M}#mphM{bottom:calc(var(--mb) + 108px)!important;width:min(556px,calc(100vw - 32px))}
 ${M}#mphP button{min-height:50px;gap:1px;padding:5px 5px 4px}${M}#mphP button b{font-size:16.5px;line-height:1}${M}#mphP button span{font-size:14px;line-height:1}
 ${M}#mResume,${M}#mRetry{bottom:calc(var(--mb) + 173px)!important}}`;D.head.appendChild(st);
const mM=$('#mphM'),P=D.createElement('div');P.className='mph';P.id='mphP';P.setAttribute('role','group');P.setAttribute('aria-label','Phases');
P.innerHTML=[1,2,3].map(n=>'<button type="button" data-n="'+n+'"><b></b><span></span></button>').join('');mM.after(P);
const maj=()=>{P.hidden=mM.hidden;P.querySelectorAll('button').forEach(b=>{const n=+b.dataset.n,o=ouvre(dk,n);b.setAttribute('aria-disabled',String(!o));
  const t='Phase '+['I','II','III'][n-1];b.querySelector('b').textContent=o?t:'🔒 '+t;b.querySelector('span').textContent=o?LB._(...NOMS[window.__ch][n-1]):LB._('To unlock','À débloquer')});
 mM.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.diff===dk)))};
const frise=()=>D.querySelectorAll('#phases li').forEach(li=>{const b=li.querySelector('button'),f=!ouvre(run,+b.dataset.ph);if(!b.querySelector('.cad'))b.insertAdjacentHTML('beforeend',CAD);li.classList.toggle('ferme',f);if(f)b.disabled=true});
let passe=false;
window.__lance=n=>{if(!ouvre(dk,n))return;run=dk;passe=true;mM.querySelector('[data-diff='+dk+']').click();passe=false;if(n>1)$('#phases button[data-ph="'+n+'"]').click();frise()};
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#mphM button');if(!b||passe)return;if(b.dataset.diff==='trial')return;e.stopImmediatePropagation();e.preventDefault();dk=b.dataset.diff;maj()},true);
P.addEventListener('click',e=>{const b=e.target.closest('button');if(b)__lance(+b.dataset.n)});
new MutationObserver(maj).observe(mM,{attributes:true,attributeFilter:['hidden']});D.addEventListener('click',e=>{if(e.target.closest('[data-lang]'))maj()});
const tr=LB.hud.track;LB.hud.track=(n,o)=>{tr(n,o);frise()};
const ph=LB.feats.phase;LB.feats.phase=(c,n,o)=>{run=o&&o.dk||'normal';ph.call(LB.feats,c,n,o);setTimeout(frise,0)};
const won=LB.feats.won;LB.feats.won=(c,n,o)=>{W[run]=Math.max(W[run],n);won.call(LB.feats,c,n,o);D.querySelectorAll('#phases button').forEach(b=>{if(ouvre(run,+b.dataset.ph))b.disabled=false});frise();maj()};
/* version d'essai seulement : un réglage de plus */
if(window.__essai){const L={id:'essai',type:'toggle',label:['Everything open','Tout ouvert'],get:()=>libre,set:v=>{libre=v;D.querySelectorAll('#phases button').forEach(b=>{if(ouvre(run,+b.dataset.ph))b.disabled=false});frise();maj()}},r=D.createElement('div');
 LB.SETTINGS_T.push(L);r.className='hsrow';r.dataset.id='essai';r.innerHTML='<span></span><div class="hsopts" role="group"><button type="button" data-v="true"></button><button type="button" data-v="false"></button></div>';
 r.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{L.set(b.dataset.v==='true');LB.settings.sync()}));$('#lbSet .hsrows').prepend(r);LB.settings.sync()}
maj();frise()}
