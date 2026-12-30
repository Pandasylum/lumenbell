// Le texte d'une phase (LB.fondTexte, shared/js/28-fond-texte.js) dans les tests : il se lit avant la scène d'entrée, puis la scène mène droit au combat.
// lis(pg, pause) : « Commencer », puis attend que le fond soit parti ; rend faux si le texte n'est pas venu. lis.combat(pg, pause, n) : textes et scènes passés (ou attendus) jusqu'à ce que rien ne couvre le combat. lis.bouton(pg, pause) : attend le bouton d'un écran de texte (ou de toute carte).
// pause(ms) : comment passer le temps (le vrai par défaut, ou l'horloge simulée du test).
const vrai=pg=>ms=>pg.waitForTimeout(ms),la=pg=>pg.evaluate(()=>{const f=document.querySelector('.fondt');return!!f&&!f.hidden});
/* le bouton ne paraît que quand la suite est prête (« attend » sur la carte) */const bouton=async(pg,pause=vrai(pg))=>{const f=()=>pg.evaluate(()=>{const o=document.getElementById('ov');return!!o&&!o.hidden&&!o.classList.contains('attend')});for(let i=0;i<200&&!await f();i++)await pause(100);return f()};
module.exports=async(pg,pause=vrai(pg))=>{for(let i=0;i<15&&!await la(pg);i++)await pause(100);if(!await la(pg))return false;
  if(!await bouton(pg,pause))return false;await pg.evaluate(()=>document.getElementById('go').click());for(let i=0;i<120&&await la(pg);i++)await pause(100);return true};
module.exports.combat=async(pg,pause=vrai(pg),n=400)=>{for(let i=0;i<n;i++){const k=await pg.evaluate(()=>{const e=s=>document.querySelector(s),vu=s=>{const x=e(s);return!!x&&!x.hidden&&!x.disabled&&x.getClientRects().length>0};
    if(vu('#cineSkip'))e('#cineSkip').click();if(vu('#skip'))e('#skip').click();if(vu('#ov'))e('#go').click();
    return vu('#ov')||vu('#menu')||vu('#cine')||vu('.fondt')||document.documentElement.classList.contains('lb-scene')});if(!k)return true;await pause(120)}return false};
module.exports.bouton=bouton;
/* parti(pg) : le film demandé joue, ou un texte est là ; pas encore prêt, il attend derrière la lanterne (LB.fondTexte.vers) */
module.exports.parti=async(pg,pause=vrai(pg))=>{await pause(300);for(let i=0;i<450;i++){if(await pg.evaluate(()=>{const vu=s=>{const e=document.querySelector(s);return!!e&&!e.hidden};return vu('#cine')||vu('#ov')||!vu('.fondt')}))break;await pause(100)}await pause(300)};
