// Le texte d'une phase (LB.fondTexte, shared/js/28-fond-texte.js) dans les tests : il se lit avant la scène d'entrée, puis la scène mène droit au combat.
// lis(pg, pause) : « Commencer », puis attend que le fond soit parti ; rend faux si le texte n'est pas venu. lis.combat(pg, pause, n) : textes et scènes passés (ou attendus) jusqu'à ce que rien ne couvre le combat.
// pause(ms) : comment passer le temps (le vrai par défaut, ou l'horloge simulée du test).
const vrai=pg=>ms=>pg.waitForTimeout(ms),la=pg=>pg.evaluate(()=>{const f=document.querySelector('.fondt');return!!f&&!f.hidden});
module.exports=async(pg,pause=vrai(pg))=>{for(let i=0;i<15&&!await la(pg);i++)await pause(100);if(!await la(pg))return false;
  await pg.evaluate(()=>document.getElementById('go').click());for(let i=0;i<120&&await la(pg);i++)await pause(100);return true};
module.exports.combat=async(pg,pause=vrai(pg),n=400)=>{for(let i=0;i<n;i++){const k=await pg.evaluate(()=>{const e=s=>document.querySelector(s),vu=s=>{const x=e(s);return!!x&&!x.hidden&&!x.disabled&&x.getClientRects().length>0};
    if(vu('#cineSkip'))e('#cineSkip').click();if(vu('#skip'))e('#skip').click();if(vu('#ov'))e('#go').click();
    return vu('#ov')||vu('#menu')||vu('#cine')||vu('.fondt')||document.documentElement.classList.contains('lb-scene')});if(!k)return true;await pause(120)}return false};
