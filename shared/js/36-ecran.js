/* ---------- LB.ECRAN_CSS : une mise en page par type d'écran, commune à tous les chapitres (menu et combat) ----------
   Planche docs/planches/menus-combat.html, validée par Kevin le 22 déc. 2026 ; décision docs/decisions/2026-12-22-menus-combat-pc.md.
   pc : fenêtre large ; tel : téléphone en paysage (LB.ECRAN_T, 00-lb.js) ; ailleurs (portrait, fenêtre étroite), la mise en page de 28-ui.js.
   Ajoutée à la fin de LB.UI_CSS (chapitres seulement, jamais au hub). Le préfixe :root la fait passer devant la charte (35-charte.js).
   --u : échelle de l'habillage au PC (1 à 1366 x 768) ; --aw, --ah : arène 16:9 entière, centrée ; --mb, --lc, --li, --lg : marge du bas, largeurs et écart de la navigation du menu.
   PC : en combat, aucun bouton hors les phases (Kevin, 22 déc.) : l'arène entière bloque au clic, Échap ouvre la fenêtre de pause (LB.pause : Reprendre, Réessayer, Options, Menu). Le bouton d'action, lui, revient, rond, sur une tablette tactile, avec Menu et la roue. */
LB.ECRAN_CSS=()=>{const T=LB.ECRAN_T,U=':root ',PC=T.pcMq,TEL=T.telMq,A=T.pc,M=U+'.ov.menu ',
 cut=LB.LAND_T.ward.cut,
 /* menu : tout est centré sur un seul axe, titre en haut, difficultés puis navigation en bas ; le milieu reste à la scène.
    Épreuve : Normal et Difficile à la place des difficultés, Retour à la place de Chapitres */
 C='left:50%;transform:translateX(-50%)!important;',EP=U+'.ov.menu:has(:is(#mphT,#mphP):not([hidden])) ',SO=U+'.ov.menu:has(#outroBtn[hidden]) ',
 menu=`
${U}.ov.menu{padding:0;place-items:stretch;overflow:hidden}
${M}.mcard{position:absolute;inset:0;width:auto;max-width:none;margin:0;padding:0;display:block;text-align:center}
${M}.mcard>*{position:absolute;margin:0;transform:none!important}
${M}.mcard .tt,${M}#mEye,${M}#mNiv,${M}.mph,${M}.tnote{${C}white-space:nowrap}
${M}.tnote{white-space:normal}
${M}.mfoot{${C}width:var(--lc);bottom:var(--mb);display:block}${M}.mlink{width:100%}
${M}#introBtn,${M}#outroBtn{top:auto;bottom:var(--mb);width:var(--li)}
${M}#introBtn{left:auto;right:calc(50% + var(--lc)/2 + var(--lg))}${M}#outroBtn{right:auto;left:calc(50% + var(--lc)/2 + var(--lg))}
${SO}#introBtn{right:calc(50% + var(--lc)/2 + var(--lg)/2 - var(--li)/2)}${SO}.mfoot{left:calc(50% + var(--li)/2 + var(--lg)/2)}
${M}#mphT{grid-template-columns:1fr 1fr;max-width:none}
${M}#mphP{grid-template-columns:repeat(3,minmax(0,1fr));bottom:var(--mb);max-width:none}
${M}#mphT #mBackT,${M}#mBackP{grid-column:1/-1;justify-self:center;width:var(--lc)}
${EP}:is(#introBtn,#outroBtn,.mfoot){display:none}
${M}.ver{left:auto}
${M}#mResume,${M}#mRetry{width:auto}`;
 return `
@media ${PC}{
 html{--u:clamp(.72,min(100vw / 1366px,100dvh / 768px),2.4);--aw:min(calc(100vw - ${2*A.side}px),calc((100dvh - ${2*A.padV}px) * 16 / 9));--ah:calc(var(--aw) * 9 / 16);--ax:calc(50vw - var(--aw) / 2);--ay:calc(50dvh - var(--ah) / 2)}
 ${U}.wrap .ov.menu,${U}.wrap .hset{zoom:1}
 ${menu}
 ${M}.mcard .tt{top:calc(24px*var(--u));font-size:calc(84px*var(--u));letter-spacing:.035em}
 ${M}.tt .orn{width:4.7em}
 ${M}#mEye{top:calc(168px*var(--u));font-size:calc(27px*var(--u))}
 ${M}.mph{width:calc(840px*var(--u));max-width:none;gap:calc(14px*var(--u))}
 ${M}#mphM{bottom:calc(var(--mb) + 66px*var(--u));grid-template-columns:1fr 1fr 1fr 1.7fr}${M}#mphM [data-diff=trial]{padding-inline:clamp(12px,1.5vw,22px)}${M}#mphT{bottom:var(--mb);width:calc(520px*var(--u))}${M}#mphP{width:calc(786px*var(--u))}${M}#mNiv{bottom:calc(var(--mb) + 162px*var(--u));font-size:calc(25px*var(--u))}
 ${M}.mph button{min-height:calc(82px*var(--u));padding:calc(4px*var(--u)) calc(8px*var(--u)) calc(6px*var(--u))}
 ${M}.mph button b{font-size:calc(26px*var(--u))}${M}.mph button span,${M}#mphT button span{font-size:calc(17px*var(--u))}
 ${M}#mphT #mBackT,${M}#mphP #mBackP{min-height:calc(52px*var(--u));padding:0 0 2px}${M}:is(#mBackT,#mBackP) b{font-size:calc(20px*var(--u))}${M}#mphT #mBackT span{display:none}
 ${M}.mlink{min-height:calc(52px*var(--u));padding:0 calc(12px*var(--u)) 2px;font-size:calc(20px*var(--u))}
 ${M}.mlink svg{width:calc(20px*var(--u));height:calc(20px*var(--u))}
 ${M}#introBtn,${M}#outroBtn{min-height:calc(52px*var(--u));font-size:calc(19px*var(--u));padding:0 0 2px}
 ${M}.ver{right:calc(18px*var(--u));bottom:calc(12px*var(--u));font-size:calc(13px*var(--u))}
 ${M}.langs{top:calc(18px*var(--u));right:calc(16px*var(--u));gap:calc(8px*var(--u))}
 ${M}.langs button:not(.gear){min-width:calc(52px*var(--u));min-height:calc(46px*var(--u));font-size:calc(17px*var(--u));padding:0 calc(12px*var(--u)) 1px}
 ${M}.langs button.gear{width:calc(46px*var(--u));height:calc(46px*var(--u))}${M}.langs button.gear svg{width:calc(26px*var(--u))!important;height:calc(26px*var(--u))!important}
 ${M}#mResume,${M}#mRetry{bottom:calc(var(--mb) + 164px*var(--u));min-height:calc(58px*var(--u));font-size:calc(22px*var(--u));padding:0 calc(28px*var(--u)) 3px}
 ${M}#mResume{right:calc(50% + 6px*var(--u))}${M}#mRetry{left:calc(50% + 6px*var(--u))}
 ${M}.tnote{text-align:left;bottom:calc(var(--mb) + 166px*var(--u));width:calc(640px*var(--u));max-width:none;padding:calc(14px*var(--u)) calc(24px*var(--u)) calc(16px*var(--u));font-size:calc(16px*var(--u));color:var(--fg)}
 ${M}.tnote ul{grid-template-columns:1fr 1fr;gap:calc(3px*var(--u)) calc(26px*var(--u))}${M}.tnote b{font-size:calc(20px*var(--u))}
 html{--mb:calc(30px*var(--u));--lc:calc(230px*var(--u));--li:calc(136px*var(--u));--lg:calc(14px*var(--u))}
 /* combat : l'arène prend l'écran, l'habillage se pose sur le ciel */
 html body:has(.wrap>.stage){padding:0;overflow:hidden}
 html .wrap{position:fixed;inset:0;width:auto;max-width:none;min-height:0;margin:0;padding:0;zoom:1;display:block}
 html .wrap>.stage{position:absolute;left:${A.side}px;right:${A.side}px;top:var(--ay);height:var(--ah);width:auto;aspect-ratio:auto;margin:0}
 html .wrap>.bars{position:fixed;left:0;right:0;top:calc(var(--ay) + 13px*var(--u));z-index:2;display:block;margin:0;pointer-events:none}
 html .bars .bar{position:absolute;top:0;margin:0;gap:calc(12px*var(--u))!important}
 html .bars .bar:not(.boss){width:calc(250px*var(--u));left:calc(var(--ax) + var(--aw)*.175 - 125px*var(--u))}
 html .bars .bar.boss{width:calc(350px*var(--u));left:calc(var(--ax) + var(--aw)*.765 - 175px*var(--u));text-align:left}
 ${U}.bars .bar>span{font-size:calc(19px*var(--u));line-height:1}
 ${U}.bars .pips span{height:calc(14px*var(--u))}
 ${U}.bars .pips span>i{width:calc(11px*var(--u));height:calc(8px*var(--u));margin-left:calc(-5.5px*var(--u));top:calc(-10px*var(--u))}
 html .wrap>.top{position:fixed;inset:0 0 auto 0;z-index:2;width:auto;margin:0;padding:0;display:block;pointer-events:none}
 html .top>div:first-child{display:none}html .top .hright{display:block}html .top .hright>:is(#menuBtn,#gearMenu){display:none}html .top .hright>*{pointer-events:auto}
 html .top #phases{position:fixed;left:50%;top:calc(var(--ay) + 13px*var(--u));transform:translateX(-50%);gap:calc(5px*var(--u));font-size:calc(19px*var(--u))}
 ${U}.phases button{min-width:calc(44px*var(--u))!important;min-height:calc(44px*var(--u));padding:0}
 html .controls{display:block}html .controls>:is(.hint,.mrow){display:none}
 html .controls>.ward{display:none}
 ${U}.ov:not(.menu) .card{zoom:var(--u)}${U}.hset .hsbox{zoom:var(--u)}
 .lbfeatw #lbFeat{--fx:0;left:auto;right:calc(18px*var(--u));top:auto;bottom:3%}
}
@media ${PC} and (max-aspect-ratio:17/10){${M}canvas.mscene{object-position:25% 45%}}
@media ${PC} and (pointer:coarse){
 html .top .hright>#menuBtn{display:block;position:fixed;top:calc(var(--ay) + 13px*var(--u));right:calc(${A.side}px + 56px*var(--u));min-height:calc(44px*var(--u));font-size:calc(17px*var(--u));padding:0 calc(16px*var(--u)) 2px}
 html .top .hright>#gearMenu{display:grid;position:fixed;top:calc(var(--ay) + 13px*var(--u));right:calc(${A.side}px + 8px*var(--u));width:calc(44px*var(--u));height:calc(44px*var(--u))}
 ${U}#gearMenu svg{width:calc(26px*var(--u))!important;height:calc(26px*var(--u))!important}
 html .controls>.ward{position:fixed;z-index:2;display:grid;place-items:center;right:calc(${A.side}px + 18px*var(--u));bottom:calc(var(--ay) + 18px*var(--u));width:calc(136px*var(--u));height:calc(136px*var(--u));min-width:0;min-height:0;margin:0;padding:0;transition:transform .08s,--wc var(--offT,.3s) ease-out}
 html .controls>.ward::before{clip-path:${cut};inset:0}
 html .controls>.ward::after{clip-path:${cut};inset:3px;background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--ward) 38%,var(--night)),color-mix(in srgb,var(--ward) 12%,var(--night)) 70%)}
 ${U}.wv{inset:3px;clip-path:${cut}}
 html .controls>.ward:active,html .controls>.ward.down{transform:scale(.93)}
 .lbfeatw #lbFeat{right:calc(166px*var(--u))}
}
@media ${TEL}{
 ${menu}
 html{--mb:max(10px,env(safe-area-inset-bottom,0px));--lc:190px;--li:112px;--lg:10px}
 ${M}.mcard .tt,${EP}.mcard h2{top:6px;font-size:41px;letter-spacing:.035em}
 ${M}.tt .orn{width:4.9em}
 ${M}#mEye{top:80px;font-size:19px}
 ${M}.mph{width:min(600px,calc(100vw - 32px));gap:9px;max-width:none}
 ${M}#mphM{bottom:calc(var(--mb) + 53px);grid-template-columns:1fr 1fr 1fr 1.7fr}${M}#mphM [data-diff=trial]{padding-inline:clamp(12px,1.5vw,22px)}${M}#mphT{bottom:var(--mb);width:400px}${M}#mphP{width:min(600px,calc(100vw - 32px))}${M}#mphP button span{font-size:14px}${M}#mNiv{bottom:calc(var(--mb) + 118px);font-size:19px}
 ${M}.mph button,${EP}.mcard .mph button{min-height:58px;padding-inline:5px}
 ${M}#mphT #mBackT,${EP}.mcard #mphT #mBackT,${EP}.mcard #mphP #mBackP{min-height:44px;padding:0 0 2px}${M}#mphT #mBackT span{display:none}
 ${M}.mlink,${EP}.mcard .mlink{min-height:44px;padding:0 10px 2px;font-size:18px}
 ${M}#introBtn,${M}#outroBtn{min-height:44px;padding:0 0 2px;font-size:17px}
 ${M}.ver{right:max(14px,env(safe-area-inset-right,0px));bottom:6px}
 ${M}.langs{top:8px}
 ${M}#mResume,${M}#mRetry{bottom:calc(var(--mb) + 120px)}
 ${M}#mResume{right:calc(50% + 5px)}${M}#mRetry{left:calc(50% + 5px)}
 ${M}.tnote,${EP}.mcard .tnote{text-align:left;bottom:calc(var(--mb) + 120px);width:min(600px,calc(100vw - 32px));max-width:none;padding:8px 20px 9px}${M}.tnote ul{column-gap:30px}
 :root .bars .bar{gap:11px!important}html .wrap>.bars{top:2px}
 .lbfeatw #lbFeat{--fx:0;left:auto;right:calc(max(16px,env(safe-area-inset-right,0px)) + ${LB.LAND_T.ward.d-2}px);top:auto;bottom:3%}
}
`};
/* ---------- LB.consigne : la phrase des leçons Bloquer, Tenir, Relâcher, Percer, Marteler (seule exception à « aucun texte d'aide à l'écran », Kevin, 22 déc. 2026) ----------
   LB.consigne(id) : à appeler à chaque image tant que la leçon attend ; sans appel pendant CONSIGNE_T.tient s, la phrase part d'elle-même.
   LB.consigne.neuf(id) : geste jamais réussi (liste de LB.tuto) ; sert au Difficile, où rien n'attend. Jamais en Épreuve : à la charge du chapitre.
   Mots de la souris et du clavier, du doigt (LB.coarse) ou de la manette (LB.manette.enMain) ; {t} : touche d'action choisie (LB.touches). Posée sous le Veilleur, derrière les cartes. */
LB.CONSIGNE_T={tient:.25,avant:2.4,juste:.4,entre:.25};   /* s ; juste : en Facile et Normal, avance de la phrase sur l'ouverture ou le jet qui attend ; avant : en Difficile, avance de la phrase sur le coup à tenir ou à relâcher */
LB.CONSIGNE=[
 {id:'block',pc:()=>LB._('*Click* or press *{t}* just as the hit lands.','*Clique* ou appuie sur *{t}* au moment du coup.'),
  tel:()=>LB._('*Tap* the screen just as the hit lands.',"*Touche* l'écran au moment du coup."),
  pad:()=>LB._("Press *A* just as the hit lands.","Appuie sur *A* au moment du coup.")},
 {id:'hold',pc:()=>LB._('*Hold* the mouse button or {t} until the attack is over.',"*Maintiens* le clic ou {t} jusqu'à la fin du coup."),
  tel:()=>LB._('*Hold* your finger on the screen until the attack is over.',"*Maintiens* le doigt sur l'écran jusqu'à la fin du coup."),
  pad:()=>LB._("*Hold* A until the attack is over.","*Maintiens* A jusqu'à la fin du coup."),
  pc2:()=>LB._('*Click* or press {t} to hold, then *press again* after the attack.','*Clique* ou appuie sur {t} pour tenir, puis *recommence* après le coup.'),
  tel2:()=>LB._('*Tap* the screen to hold, then *tap again* after the attack.',"*Touche* l'écran pour tenir, puis *recommence* après le coup."),
  pad2:()=>LB._('*Press* A to hold, then *press again* after the attack.','*Appuie* sur A pour tenir, puis *recommence* après le coup.')},
 {id:'release',pc:()=>LB._('*Hold* the mouse button or {t}, then *let go* when the ball shakes.','*Maintiens* le clic ou {t}, puis *relâche* quand la boule tremble.'),
  tel:()=>LB._('*Hold* your finger on the screen, then *let go* when the ball shakes.',"*Maintiens* le doigt sur l'écran, puis *relâche* quand la boule tremble."),
  pad:()=>LB._("*Hold* A, then *let go* when the ball shakes.","*Maintiens* A, puis *relâche* quand la boule tremble."),
  pc2:()=>LB._('*Click* or press {t}, then *press again* when the ball shakes.','*Clique* ou appuie sur {t}, puis *recommence* quand la boule tremble.'),
  tel2:()=>LB._('*Tap* the screen, then *tap again* when the ball shakes.',"*Touche* l'écran, puis *recommence* quand la boule tremble."),
  pad2:()=>LB._('*Press* A, then *press again* when the ball shakes.','*Appuie* sur A, puis *recommence* quand la boule tremble.')},
 {id:'pierce',pc:()=>LB._("*Click* or press *{t}* when the weak spot opens.","*Clique* ou appuie sur *{t}* quand le point faible s'ouvre."),
  tel:()=>LB._("*Tap* the screen when the weak spot opens.","*Touche* l'écran quand le point faible s'ouvre."),
  pad:()=>LB._("Press *A* when the weak spot opens.","Appuie sur *A* quand le point faible s'ouvre.")},
 {id:'hammer',pc:()=>LB._("*Click* or press *{t}* quickly, over and over.","*Clique* ou appuie sur *{t}*, vite et plusieurs fois."),
  tel:()=>LB._("*Tap* the screen quickly, over and over.","*Touche* l'écran, vite et plusieurs fois."),
  pad:()=>LB._("Press *A* quickly, over and over.","Appuie sur *A*, vite et plusieurs fois.")},
 /* un seul appui vient d'échouer, puis un appui maintenu (Kevin, 26 déc. 2026) */
 ...[['hammer2',()=>LB._("*Again!* One press is not enough.","*Encore !* Un seul appui ne suffit pas.")],['hammer3',()=>LB._("*Let go*, then press again and again.","*Relâche*, puis appuie encore et encore.")]].map(([id,f])=>({id,pc:f,tel:f,pad:f}))];
/* la phrase d'une entrée pour la commande m ('pc', 'tel', 'pad') ; variante « 2 » avec le réglage « Tenir en deux appuis » */
LB.consigneMot=(C,m)=>(LB.access.get('deux')&&C[m+'2']||C[m])();
LB.CONSIGNE_CSS=()=>{const L='left:calc(50% - var(--aw,100%)/2 + var(--aw,100%)*.06)';return `
.lbcons{position:absolute;left:50%;top:87%;transform:translateX(-50%);box-sizing:border-box;margin:0;width:max-content;max-width:94%;padding:4px 14px 5px;font:700 15px/1.2 var(--font-display);letter-spacing:.02em;color:var(--fg);pointer-events:none;isolation:isolate;animation:consIn ${LB.CONSIGNE_T.entre}s ease-out}
.lbcons b{color:var(--lis)}
.lbcons::before,.lbcons::after{content:"";position:absolute;inset:0;z-index:-1;clip-path:${LB.FRAME_T.cut}}
.lbcons::before{background:var(--lis)}.lbcons::after{top:2px;right:1px;background:var(--ch-tp),linear-gradient(var(--matter),var(--night))}
@keyframes consIn{from{opacity:0}}
.lb-rm .lbcons{animation:none}
@media ${LB.ECRAN_T.telMq}{.lbcons{${L};transform:none;font-size:18px;padding:7px 18px 9px}}
@media ${LB.ECRAN_T.pcMq}{.lbcons{${L};transform:none;font-size:calc(23px*var(--u));padding:calc(9px*var(--u)) calc(24px*var(--u)) calc(11px*var(--u))}}
`};
LB.consigne=(()=>{let e=null,cur=null,langue='',vu=0,tm=0,su=null;
  const ote=()=>{clearInterval(tm);tm=0;if(e)e.remove();e=cur=null};
  const f=id=>{vu=performance.now();const t0=LB.touches.nom('act'),M=LB.manette&&LB.manette.enMain()?'pad':LB.coarse?'tel':'pc',L=LB.lang.cur+t0+M+LB.access.get('deux');if(id===cur&&langue===L)return;ote();const C=LB.CONSIGNE.find(c=>c.id===id),cv=LB.$('c');if(!C||!cv)return;cur=id;langue=L;
    if(!LB.$('lbConsCss')){const s=document.createElement('style');s.id='lbConsCss';s.textContent=LB.CONSIGNE_CSS();document.head.appendChild(s)}
    e=document.createElement('p');e.className='lbcons';LB.consigneMot(C,M).split('*').forEach((t,i)=>{t=t.replace('{t}',t0);if(i%2){const b=document.createElement('b');b.textContent=t;e.append(b)}else e.append(t)});
    cv.after(e);tm=setInterval(()=>{if(performance.now()-vu>LB.CONSIGNE_T.tient*1000)ote()},100)};
  f.neuf=id=>!(su||(su=new Set(LB.tuto.seen()))).has(id);
  addEventListener(LB.TUTO_T.ev,()=>{su=null});
  return f})();
