/* ---------- Charte des boutons et des textes (planche docs/planches/ui-charte.html, validée par Kevin le 21 déc. 2026 ; décision docs/decisions/2026-12-21-charte-boutons-textes.md) ----------
   L'estampe d'avant, affinée : mêmes découpes, aplats, liseré, polices et couleurs (LB.FRAME_CSS, LB.HUD_CSS), et par-dessus une matière au pinceau, une ombre de papier,
   un appui qui s'enfonce et s'allume, 44 px à toucher au moins, des textes lisibles sur la lune. Une seule feuille pour le hub et les chapitres : les couleurs restent celles du :root de la page.
   Refusé : métal, coins ferrés, lettres en relief (version 1). Rien ne se redessine pendant le jeu : trois petites images neutres faites une fois (LB.charte.pose), étirées par le CSS.
   - LB.CHARTE_CSS() : la feuille, ajoutée à la fin de LB.FRAME_CSS. Le préfixe :root la fait passer devant les règles de base.
   - LB.charte.titre(h, parts) : pinceau et lumière sur le mot « LumenBell » d'un titre HTML (menu, hub) ; suit la taille du titre.
   - LB.charte.lettres / mots / filet / ligne : titres dessinés des cinématiques (LB.title, LB.nextCard, LB.nomPhase dans 24-cine.js).
   - LB.charte.legende(p, texte) : légende de cinématique, les mots s'allument l'un après l'autre. */
LB.CHARTE_T={appui:.07,roue:.35,titre:9,mot:.5,motPas:.07,   /* secondes : enfoncement, roue de réglages, cycle de la cloche du menu, légende (un mot, écart entre deux) */
  tx:'260px 84px',tp:'420px 260px',                             /* maille des images : plaques, cartes */
  lettre:{pas:.06,monte:.45,eclat:[.2,.3,1.1],nuit:'#090a12',ombre:.045,halo:.16},   /* titres dessinés : écart entre deux lettres, arrivée, éclat (montée, début et durée du retrait) en s ; ombre et halo en fraction du corps */
  filet:{ouvre:.8,balance:3.2,vit:7,amp:.26}};                  /* filet qui s'ouvre depuis la cloche, cloche qui balance puis se pose */
LB.CHARTE_CSS=()=>{const T=LB.CHARTE_T,U=':root ',W=LB.LAND_T.ward,
 B=['.mbtn:not(.gear)','.btn','.mlink','.mph button','.hsopts button','.skip','.langs button:not(.gear)'],          /* plaques à toucher */
 PH=['.phases li'],PAN=['.card','.mcard .tnote','.hsbox'],
 CL=['.btn:not(.ghost)','.mph button[aria-pressed=true]','.hsopts button[aria-pressed=true]','.langs button[aria-pressed=true]','.phases li.on'],   /* allumées */
 on=(l,s)=>l.map(x=>U+x+(s||'')).join(','),OK=':active:not(:disabled):not([aria-disabled=true])',EP=U+'.ov.menu .mcard:has(:is(#mphT,#mphP):not([hidden]))',
 bas='linear-gradient(180deg,rgba(255,255,255,.07),transparent 45%,rgba(0,0,0,.2))',lum='0 1px 0 var(--night),0 0 5px var(--night),0 0 10px var(--night)';
 return `
/* plaques : la matière au pinceau dans la découpe d'aujourd'hui, le liseré plus franc, une ombre de papier dessous */
${on([...B,...PH],'::after')}{background-image:var(--ch-tx),${bas}!important;background-size:${T.tx},100% 100%!important}
${on(CL,'::after')}{background-image:var(--ch-tl),linear-gradient(180deg,rgba(255,255,255,.22),transparent 55%,rgba(60,15,0,.1))!important}
${on([...B.filter(x=>x!=='.btn'),'.btn.ghost',...PH],'::before')}{background:linear-gradient(100deg,color-mix(in srgb,var(--lis) 62%,var(--matter)),var(--lis))}
${on([...B,...PH])}{filter:drop-shadow(0 3px 0 color-mix(in srgb,var(--night) 72%,transparent))}
${on(B)}{transition:transform ${T.appui}s ease-out;-webkit-tap-highlight-color:transparent}
/* appui : la plaque s'enfonce sur son ombre et s'allume */
${on(B,OK)}{transform:translateY(2.5px);filter:drop-shadow(0 .5px 0 color-mix(in srgb,var(--night) 72%,transparent))}
${on(B,OK+'::after')}{background-color:color-mix(in srgb,var(--lis) 88%,#fff)!important;background-image:var(--ch-tl)!important}
${on(B,OK)},${on(['.mph button'+OK+' b','.mph button'+OK+' span'])}{color:var(--ink)}
/* cartes et panneaux */
${on(PAN,'::before')}{background:linear-gradient(100deg,color-mix(in srgb,var(--lis) 62%,var(--matter)),var(--lis))}
${on(PAN,'::after')}{background-image:var(--ch-tp),linear-gradient(var(--matter),var(--night))!important;background-size:${T.tp},100% 100%!important}
/* mesures : 48 px à toucher, et de l'air autour des mots (la découpe ne mord plus le texte) */
${U}.btn{min-height:50px;padding:4px 26px 5px;font-size:19px;line-height:1}
${U}.mbtn:not(.gear),${U}.tpill{min-height:48px;padding:2px 19px 3px;font-size:17px}
${U}.langs{gap:8px}${U}.langs button:not(.gear){min-width:52px;min-height:48px;padding:0 12px 1px;font-size:17px}
${U}.mlink{min-height:50px;font-size:18px}
${U}.mph{gap:10px}${U}.mph button{min-height:62px;align-content:center;gap:2px;padding:3px 9px 5px}
${U}.mph button b{font-size:19px;line-height:1.08}
${U}.mph button span{font-size:15px;line-height:1.12;color:color-mix(in srgb,var(--fg) 84%,var(--matter))}
${U}.mph button[aria-pressed=true] span{color:var(--ink)}${U}#mphT button span{font-size:14px;white-space:nowrap;letter-spacing:-.01em}
${U}.hsopts{gap:8px}${U}.hsopts button{min-width:62px;min-height:48px;font-size:17px}
${U}#cineSkip{min-height:48px;font-size:17px;padding:2px 20px 3px}
/* textes : mêmes polices, mêmes couleurs, un fond de nuit derrière pour se lire sur la lune comme sur la brume */
${U}.mcard .eyebrow.chap{font-size:19px;margin-top:0;text-shadow:${lum}}
${U}.mbtn:not(.gear),${U}.tpill{color:var(--fg)}
${U}.card p{font-size:16px;line-height:1.36;color:color-mix(in srgb,var(--fg) 88%,var(--matter));text-wrap:pretty}
${U}.card p.eyebrow{color:var(--lis);font-size:16px}
${U}.card h2,${U}.hsbox h2{text-shadow:0 2px 0 var(--night)}
${U}.ver{color:var(--fg);opacity:.55;text-shadow:0 1px 3px var(--night)}
${U}.gear{color:var(--fg)!important}${U}.gear svg{width:26px!important;height:26px!important;stroke-width:1.8!important;filter:drop-shadow(0 1px 1px var(--night));transition:transform ${T.roue}s cubic-bezier(.2,.8,.3,1)}
${U}.gear:active svg,${U}.gear[aria-expanded=true] svg{transform:rotate(60deg)}
/* cartes de fin et de pause : la carte tient au milieu, textes à gauche comme aujourd'hui, boutons sur une ligne */
${U}.ov:not(.menu) .card{padding:22px 32px 20px;gap:9px;max-width:560px}
${U}#pause .card{grid-template-columns:1fr 1fr;column-gap:12px}${U}#pause .card>:is(p,h2){grid-column:1/-1}${U}#pause .btn{margin-top:4px;min-width:150px;width:100%}
${U}#ov .cbtns{gap:12px;margin-top:4px;justify-content:center}${U}#ov #go2{margin:2px auto 0}
${U}.rtab{display:flex;gap:26px;flex-wrap:nowrap}${U}.rtab small{white-space:nowrap}${U}.rtab b{font-size:23px}
${U}.wrap:has(.ov:not(.menu):not([hidden])) .ward{opacity:0;pointer-events:none}
/* réglages */
${U}.hsbox{padding:20px 28px 24px}${U}.hsrow>span{font-size:17px}${U}.hsval{font-size:17px;min-width:4.6ch;line-height:1}${U}.hsslide{flex-wrap:nowrap;align-items:center}${U}.hsrow:has(.hsslide){flex-wrap:nowrap}
${U}.hsx{color:var(--fg);font-size:28px;top:8px;right:8px}
${U}.hsrange{-webkit-appearance:none;appearance:none;background:transparent;border:0;outline:0;width:152px;height:48px}
${U}.hsrow>span:has(+.hsslide){white-space:nowrap}
${U}.hsrange::-webkit-slider-runnable-track{height:12px;border:0;border-radius:0;box-shadow:none;background:linear-gradient(180deg,rgba(255,255,255,.3) 0 2px,transparent 2px 9px,rgba(0,0,0,.2) 9px),linear-gradient(90deg,var(--lis) var(--p),color-mix(in srgb,var(--lis) 20%,var(--night)) var(--p));clip-path:polygon(0 12%,3% 0,40% 9%,70% 0,97% 10%,100% 0,100% 88%,97% 100%,55% 90%,24% 100%,3% 92%,0 100%)}
${U}.hsrange::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:36px;margin-top:-12px;border:0;border-radius:0;box-shadow:none;background:linear-gradient(90deg,transparent 50%,rgba(0,0,0,.13) 50%) 4px 6px/18px 27px no-repeat,linear-gradient(color-mix(in srgb,var(--lis) 72%,#fff) 0 0) 4px 6px/18px 27px no-repeat,var(--night);clip-path:polygon(50% 0,100% 28%,90% 100%,10% 100%,0 28%)}
${U}.hsrange{clip-path:none}
/* titre (LB.charte.titre) : le mot reste du texte ; deux petits calques posés dessus, le pinceau et la lumière qui part de la cloche */
${U}.tt,${U}.brand{position:relative;text-shadow:0 .045em 0 var(--night),0 0 .16em var(--night)}
.lt{position:absolute;pointer-events:none}
.lt.lum{opacity:0;clip-path:inset(0 50% 0 50%);animation:ltLum ${T.titre}s linear infinite}
@keyframes ltLum{0%,3%{opacity:0;clip-path:inset(0 50% 0 50%)}5%{opacity:.8}13%{opacity:.8;clip-path:inset(0 0 0 0)}24%,100%{opacity:0;clip-path:inset(0 0 0 0)}}
.tt .orn svg{filter:drop-shadow(0 1px 0 var(--night))}
.tt .orn .clo{transform-origin:50% 0;animation:ltClo ${T.titre}s ease-in-out infinite}
@keyframes ltClo{0%,1%{transform:rotate(0)}3%{transform:rotate(14deg)}7%{transform:rotate(-12deg)}11%{transform:rotate(9deg)}15%{transform:rotate(-7deg)}19%{transform:rotate(4deg)}23%{transform:rotate(-2.5deg)}28%{transform:rotate(1.2deg)}33%,100%{transform:rotate(0)}}
/* barres de vie : les cases d'aujourd'hui, posées sur une bande de papier sombre pour se détacher de la lune */
${U}.bars .bar>span{color:var(--fg);font-size:17px;line-height:1.15;text-shadow:${lum};white-space:nowrap}
${U}.bars .bar{gap:9px}${U}.bars .pips{position:relative;isolation:isolate}
${U}.bars .pips::before{content:"";position:absolute;inset:-4px -7px;z-index:-1;pointer-events:none;background:color-mix(in srgb,var(--night) 78%,transparent);clip-path:polygon(0 3px,18% 0,52% 2px,83% 0,100% 2px,calc(100% - 4px) 100%,70% calc(100% - 2px),38% 100%,12% calc(100% - 2px),4px 100%)}
${U}.bars .pips span>i{top:-10px;width:11px;height:8px;margin-left:-5.5px;opacity:1}${U}.bars .pips span>i.spent{opacity:.35}
/* frise des phases */
${U}.phases{gap:5px;font-size:18px}${U}.phases li:not(.on){color:var(--fg)}${U}.phases button{min-width:44px!important;min-height:44px}
/* phase fermée : la plaque reste pleine, les mots et le liseré s'éteignent ; en combat, le cadenas prend la place du chiffre */
${U}.mph button[aria-disabled=true]{opacity:1}${U}.mph button[aria-disabled=true]::before,${U}.phases li.ferme::before{opacity:.42}${U}.mph button[aria-disabled=true] :is(b,span){color:color-mix(in srgb,var(--fg) 56%,var(--matter))}
${U}.phases .cad{display:none}${U}.phases li.ferme button{opacity:1;font-size:0;color:color-mix(in srgb,var(--fg) 46%,var(--matter))}${U}.phases li.ferme .cad{display:block;width:14px;height:16px;margin:auto}
/* difficulté choisie, au-dessus de ses phases : une ligne de titre, sans cadre */
${U}#mNiv{padding:.12em 1.6em .2em;white-space:nowrap;text-shadow:0 1px 0 var(--night),0 0 4px var(--night),0 0 9px var(--night);background:radial-gradient(closest-side,color-mix(in srgb,var(--night) 78%,transparent) 35%,transparent)}
${U}#mNiv[hidden]{display:none}${U}.ov.menu .mcard:has(#mphP:not([hidden])) :is(#mResume,#mRetry){display:none}
/* bouton d'action : bleu au repos, or à l'appui, comme aujourd'hui ; verre brossé, un éclat, la lanterne se détache */
${U}.wv{position:absolute;inset:4px 1px 0 0;z-index:0;pointer-events:none;clip-path:${LB.FRAME_T.cut};background:linear-gradient(118deg,rgba(255,255,255,.13) 0 24%,transparent 24% 32%,rgba(255,255,255,.07) 32% 37%,transparent 37%),linear-gradient(180deg,transparent 60%,rgba(0,0,0,.28)),var(--ch-tx) 0 0/${T.tx}}
${U}.ward .wsym{margin:auto;max-height:120px;position:relative;z-index:1;filter:drop-shadow(0 2px 0 color-mix(in srgb,var(--night) 80%,transparent))}
/* légendes des cinématiques : les mots s'allument l'un après l'autre */
${U}.ccap:not(.song){text-shadow:0 1px 0 #000,0 0 5px rgba(0,0,0,.85),0 0 12px rgba(0,0,0,.7)}
html.cine-land .ccap:not(.song){font-size:clamp(16px,2.4vw,22px);line-height:1.32}
${U}.ccap i{font-style:inherit;display:inline-block;animation:ltMot ${T.mot}s ease-out calc(var(--i)*${T.motPas}s + .1s) both}
@keyframes ltMot{0%{opacity:0}45%{opacity:1;color:var(--lis)}100%{opacity:1}}
/* hub */
${U}.hcard .btn{min-height:48px;font-size:17px;padding:0 20px 2px}${U}.hcard.row .btn{padding:0 14px 2px}
${U}.hcard h2{text-shadow:0 2px 0 var(--night)}
${U}.hshold{min-height:56px;align-content:center;gap:2px;padding:3px 16px 5px;font-size:17px}${U}.hshold small{font-size:14px;color:var(--fg);opacity:.8}
${U}.btn.big{font-size:27px;min-height:66px;padding:4px 54px 6px}
${U}.hfoot{gap:10px}${U}.hfoot .ver{margin-left:2px}
@media (orientation:portrait) and (max-width:700px){${U}.ov:not(.menu) .card{padding-inline:22px}${U}.rtab{gap:14px;justify-content:space-between}${U}.rtab b{font-size:21px}}
@media (max-height:520px) and (orientation:landscape){
 ${U}.wv{inset:3px;clip-path:${W.cut}}
 ${U}.ov.menu .mcard{width:min(92vw,600px);gap:7px}
 ${U}.ov.menu .mph button{min-height:58px}${U}#mphM{grid-template-columns:1fr 1fr 1fr 1.7fr;gap:9px}
 ${U}.ov.menu .mcard h2{font-size:clamp(34px,11.5vh,54px)}
 ${U}.ov:not(.menu) .card{padding:16px 30px 16px;gap:6px}${U}.ov:not(.menu) .card h2{font-size:25px}${U}.ov:not(.menu) .card .btn{min-height:48px;font-size:18px}
 ${U}.mcard .tnote{padding:9px 20px 11px;font-size:15px;color:var(--fg)}${U}.mcard .tnote b{font-size:17px}
 :root .bars .bar:not(.boss){width:190px;left:min(calc(50vw - var(--aw)/2 + var(--aw)*.175 - 95px),calc(50vw - 280px))}
 :root .bars .bar.boss{width:min(232px,calc(50vw - 216px));left:max(calc(50vw - var(--aw)/2 + var(--aw)*.785 - 115px),calc(50vw + 84px))}
 :root .bars .pips span{height:11px}:root .bars .bar{gap:8px}:root .bars .bar>span{font-size:16px;line-height:1}
 :root .top #menuBtn{min-height:44px;height:44px;padding:0 16px 2px;font-size:16px;top:5px}
 :root .top #phases{top:5px}:root .phases{gap:4px}
}
/* menus sur écran bas : tout tient sans défiler, l'Épreuve (la plus haute, avec ses règles) se resserre la première */
@media (max-height:800px) and (min-height:521px) and (min-width:561px){${U}.ov.menu .mcard{gap:9px}}
@media (max-height:600px) and (max-width:480px){${U}.ov.menu .mph{gap:6px}${U}.ov.menu .mph button{min-height:52px}${U}.ov.menu .mlink{min-height:46px}}
@media (max-height:520px) and (orientation:landscape){
 ${EP}{gap:4px}${EP} h2{font-size:34px}${EP} .mph button{min-height:48px}${EP} .mlink{min-height:44px}${EP} .tnote{padding:9px 18px 9px;line-height:1.22}${EP} .ver{display:none}
}
@media (max-height:370px) and (orientation:landscape){
 ${U}.ov.menu .mcard{gap:4px}${U}.ov.menu .mcard h2{font-size:30px}${U}.mcard .eyebrow.chap{font-size:16px}${U}.ov.menu .mph button{min-height:48px}${U}.ov.menu .mlink{min-height:44px}${U}.ov.menu .mcard .btn{min-height:44px}
 ${EP}{gap:2px}${EP} h2{font-size:26px}${EP} .mph button{min-height:44px;gap:0}${EP} .mph button b{font-size:17px}${EP} .tnote{padding:7px 14px 7px;font-size:14px;line-height:1.16}${EP} .tnote b{font-size:15px}
}
/* téléphone étroit en paysage : frise et Menu resserrés, noms plus petits, la barre du boss ne passe plus sous Menu */
@media (max-height:520px) and (max-width:780px) and (orientation:landscape){
 :root .phases{gap:2px;font-size:16px}:root .phases button{min-width:34px!important}
 :root .top #menuBtn{padding-inline:10px;font-size:15px}
 :root .bars .bar>span{font-size:14px}
 :root .bars .bar:not(.boss){width:150px;left:min(calc(50vw - var(--aw)/2 + var(--aw)*.175 - 75px),calc(50vw - 222px))}
 :root .bars .bar.boss{width:calc(50vw - 192px);left:calc(50vw + 64px)}
}
/* nom du boss long (deux boss) : la barre garde sa largeur, le nom y tient */
@media (max-height:520px) and (orientation:landscape){html:root .bars .bar.boss.long{grid-template-columns:minmax(0,1fr)}html:root .bars .bar.boss.long>span{font-size:13px;letter-spacing:0;white-space:nowrap}}
@media (max-height:520px) and (max-width:840px) and (orientation:landscape){html:root .bars .bar.boss.long>span{font-size:11.5px}}
html.lb-rm .lt,html.lb-rm .tt .clo,html.lb-rm .ccap i{animation:none!important}
`};
LB.charte=(()=>{const T=LB.CHARTE_T,L=T.lettre,F=T.filet,cl=(v,a,b)=>v<a?a:v>b?b:v,ez=v=>{v=cl(v,0,1);return v*v*(3-2*v)},
  rn=s=>()=>(s=(s*16807)%2147483647)/2147483647,
  mk=(w,h)=>{const e=document.createElement('canvas');e.width=Math.ceil(w);e.height=Math.ceil(h);return e};
  /* coups de pinceau, raccord sur les quatre bords. traits : [nombre, couleur, épaisseur, longueur] */
  function pinceau(w,h,k,traits,seed){const e=mk(w*k,h*k),c=e.getContext('2d'),r=rn(seed);c.scale(k,k);c.lineCap='round';
    for(const [n,col,lw,len] of traits){c.strokeStyle=col;for(let i=0;i<n;i++){const x=r()*w,y=r()*h,l=len*(.45+r()),b=(r()-.5)*2.6,d=(r()-.5)*2;c.globalAlpha=.3+r()*.7;c.lineWidth=lw*(.35+r());
      for(const X of[x-w,x,x+w])for(const Y of[y-h,y,y+h]){if(X+l<0||X>w||Y<-lw||Y>h+lw)continue;c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+l/2,Y+b,X+l,Y+d);c.stroke()}}}
    const u='url('+e.toDataURL('image/png')+')';e.width=e.height=0;return u}
  /* les trois matières, neutres (blanc et noir transparents) : plaques sombres, plaques claires, cartes */
  let posee=false;
  function pose(){if(posee)return;posee=true;const s=document.documentElement.style;
    s.setProperty('--ch-tx',pinceau(260,84,2,[[26,'rgba(255,255,255,.042)',9,120],[24,'rgba(0,0,0,.075)',10,130],[12,'rgba(255,255,255,.05)',1.1,60]],11));
    s.setProperty('--ch-tl',pinceau(260,84,2,[[24,'rgba(255,255,255,.17)',9,120],[18,'rgba(90,30,0,.05)',9,130],[10,'rgba(255,255,255,.2)',1.1,70]],23));
    s.setProperty('--ch-tp',pinceau(420,260,1,[[46,'rgba(255,255,255,.022)',20,230],[46,'rgba(0,0,0,.05)',22,250],[16,'rgba(255,255,255,.028)',1.2,110]],31))}
  /* lettres d'un titre : calques faits une fois (ombre de papier, pinceau, lumière) ; la couleur elle-même reste un texte vivant.
     parts = [[texte, couleur], …] ; o : ls (interlettre), maxW, k (finesse). Rend les calques et les repères en unités logiques. */
  const police=s=>'800 '+s+'px '+LB.FONT.display,espace=(c,v)=>{if(c.letterSpacing!==undefined)c.letterSpacing=v+'px'};
  function lettres(parts,size,o){o=o||{};const m=mk(4,4).getContext('2d'),ls=o.ls==null?size*.04:o.ls,lire=()=>{m.font=police(size);espace(m,ls);return parts.map(q=>m.measureText(q[0]).width)};
    let ws=lire(),W=ws.reduce((a,b)=>a+b,0);if(o.maxW&&W>o.maxW){size=Math.floor(size*o.maxW/W);ws=lire();W=ws.reduce((a,b)=>a+b,0)}
    const desc=m.measureText(parts.map(q=>q[0]).join('')).actualBoundingBoxDescent||0,pad=Math.ceil(size*.22+4),asc=size*.86,w=W+2*pad,h=asc+size*.3+2*pad,k=o.k||2,base=pad+asc,xh=size*.64,n=Math.round(W/size*9),ep=Math.max(1.4,size*L.ombre);
    const calque=f=>{const e=mk(w*k,h*k),c=e.getContext('2d');c.scale(k,k);c.font=police(size);espace(c,ls);f(c);return e},
      texte=(c,col,dy)=>{let x=pad;parts.forEach((q,i)=>{c.fillStyle=col;c.fillText(q[0],x,base+(dy||0));x+=ws[i]})},
      brosse=(c,y,hh,col,seed,lw)=>{const r=rn(seed);c.lineCap='round';c.strokeStyle=col;for(let i=0;i<n;i++){const x=pad+r()*W,Y=y+r()*hh,l=size*.75*(.4+r());c.globalAlpha=.3+r()*.7;c.lineWidth=size*lw*(.4+r());c.beginPath();c.moveTo(x-l/2,Y);c.quadraticCurveTo(x,Y+(r()-.5)*3,x+l/2,Y-l*.06);c.stroke()}};
    /* chaque calque se fait à la première lecture : un titre peut se préparer un calque par image (prepare) */
    const fab={ombre:()=>o.html?null:calque(c=>{c.shadowColor=L.nuit;c.shadowBlur=size*L.halo*k;texte(c,L.nuit,ep);c.shadowBlur=0;texte(c,L.nuit,ep)}),
      grain:()=>calque(c=>{brosse(c,base-xh,xh*.5,'rgba(255,255,255,.12)',5,.05);brosse(c,base-xh*.42,xh*.48,'rgba(30,24,48,.15)',17,.055);c.globalAlpha=1;c.globalCompositeOperation='destination-in';
        const t=calque(q=>texte(q,'#000'));c.setTransform(1,0,0,1,0,0);c.drawImage(t,0,0);t.width=0}),
      lum:()=>calque(c=>texte(c,'rgba(255,255,255,.5)'))},faits={},adv=[];
    let X=pad;parts.forEach((q,i)=>{let s='',a=0;for(const ch of q[0]){s+=ch;const b=m.measureText(s).width;adv.push([X+a,b-a]);a=b}X+=ws[i]});
    const A={parts,ws,size,ls,w,h,k,pad,base,W,desc,adv,faits};for(const n in fab)Object.defineProperty(A,n,{get:()=>n in faits?faits[n]:faits[n]=fab[n]()});return A}
  /* calques gardés par titre, refaits si le navigateur les vide ; un titre montré est rendu dès qu'il n'est plus dessiné (LB.MEM_T.idle), un titre préparé d'avance attend son passage */
  let C={};const garde=(cle,f)=>C[cle]||(C[cle]=f());LB.mem.onLost(()=>{C={}});
  LB.mem.set('titres',{uses:[],free:()=>{for(const k in C)if(C[k].vu){Object.values(C[k].faits).forEach(LB.mem.zero);delete C[k]}}});
  /* prepare(clé, parts, corps, o) : appelé à chaque image un peu avant le titre, fait un calque à la fois ; rendu comme un titre montré si la scène est quittée avant */
  function prepare(cle,parts,size,o){const A=garde(cle,()=>lettres(parts,size,o));if(!LB.prep.actif()){A.vu=1;LB.mem.use('titres')}for(const n of['ombre','grain','lum'])if(!(n in A.faits)){A[n];return}}
  /* mots(c, clé, parts, corps, cx, ligne de base, u) : le titre à u secondes ; les lettres montent et s'allument l'une après l'autre, puis le mot est posé. Rend les repères. */
  function mots(c,cle,parts,size,cx,y,u,o){const A=garde(cle,()=>lettres(parts,size,o)),n=A.adv.length,x0=cx-A.W/2-A.pad,y0=y-A.base;A.ombre;A.grain;A.lum;if(u<=0)return A;if(!LB.prep.actif()){A.vu=1;LB.mem.use('titres')}
    const plein=()=>{c.drawImage(A.ombre,x0,y0,A.w,A.h);c.font=police(A.size);espace(c,A.ls);const un=A.parts.length===1;c.textAlign=un?'center':'left';let x=un?cx:x0+A.pad;A.parts.forEach((q,i)=>{c.fillStyle=q[1];c.fillText(q[0],x,y);x+=A.ws[i]});c.drawImage(A.grain,x0,y0,A.w,A.h)};
    c.save();const g=c.globalAlpha,pose=u>=(n-1)*L.pas+L.monte;if(pose)plein();
    for(let i=0;i<n;i++){const v=u-i*L.pas;if(v<=0)break;const e=ez(v/L.monte),f=ez(v/L.eclat[0])*(1-ez((v-L.eclat[1])/L.eclat[2]));if(pose&&f<.01)continue;
      const l=i?A.adv[i][0]:0,r=i===n-1?A.w:A.adv[i+1][0];c.save();c.translate(0,(1-e)*A.size*.12);c.beginPath();c.rect(x0+l,y0,r-l,A.h);c.clip();
      if(!pose){c.globalAlpha=g*e;plein()}if(f>=.01){c.globalAlpha=g*f;c.drawImage(A.lum,x0,y0,A.w,A.h)}c.restore()}
    c.restore();return A}
  /* filet et cloche (LB.TITLE_ART) : k = échelle, y = haut du dessin */
  let P=null;
  function filet(c,cx,y,k,col,u){if(u<=0)return;const A=LB.TITLE_ART;if(!P){P=A.paths.map(d=>new Path2D(d));P[1].arc(A.dot[0],A.dot[1],A.dot[2],0,6.283)}
    const o=ez(u/F.ouvre),sw=u<F.balance?Math.sin(u*F.vit)*F.amp*Math.pow(1-u/F.balance,2):0,deux=p=>{c.save();c.translate(0,1);c.fillStyle=L.nuit;c.globalAlpha*=.7;c.fill(p);c.restore();c.fillStyle=col;c.fill(p)};
    c.save();c.globalAlpha*=cl(u/.3,0,1);c.translate(cx,y);c.scale(k,k);
    c.save();c.beginPath();c.rect(-A.w/2*o,-2,A.w*o,A.h);c.clip();c.translate(-A.w/2,0);deux(P[0]);c.restore();
    c.rotate(sw);c.translate(-A.w/2,0);deux(P[1]);c.restore()}
  /* ligne d'un titre (chapitre, phase) : parts bout à bout, centrée, sur un halo de nuit */
  function ligne(c,parts,cx,y,size,ls,a){if(a<=0)return;c.save();c.globalAlpha*=cl(a,0,1);c.font='700 '+size+'px '+LB.FONT.display;espace(c,ls);c.textAlign='left';
    const w=parts.map(q=>c.measureText(q[0]).width);let x=cx-w.reduce((p,q)=>p+q,0)/2;c.shadowColor=L.nuit;c.shadowBlur=8;c.shadowOffsetY=1;parts.forEach((q,i)=>{c.fillStyle=q[1];c.fillText(q[0],x,y);x+=w[i]});c.restore()}
  /* titre HTML : les deux calques sont refaits quand la taille du titre change (rotation, police chargée, menu montré) */
  function titre(h,mot){let vu='';const f=()=>{const cs=getComputedStyle(h),fs=parseFloat(cs.fontSize),s=h.firstElementChild;if(!(fs>0)||!h.offsetWidth||!s)return;
      const q=h.getBoundingClientRect(),z=q.width/h.offsetWidth||1,a=s.getBoundingClientRect(),cle=[fs,(a.left-q.left)/z,(a.top-q.top)/z,a.width/z].map(v=>Math.round(v*2)).join();if(cle===vu)return;vu=cle;
      h.querySelectorAll('.lt').forEach(e=>{e.width=0;e.remove()});const A=lettres(mot.map(t=>[t,'#fff']),fs,{ls:parseFloat(cs.letterSpacing)||0,k:Math.min(3,Math.max(1,devicePixelRatio||1)),html:true});
      const m=A.grain.getContext('2d'),b=m.measureText(mot[0]),up=b.fontBoundingBoxAscent||fs*.9,dn=b.fontBoundingBoxDescent||fs*.35,y=(a.top-q.top)/z+(a.height/z-up-dn)/2+up;
      for(const [e,k] of[[A.grain,''],[A.lum,' lum']]){e.className='lt'+k;e.setAttribute('aria-hidden','true');e.style.cssText='left:'+((a.left-q.left)/z-A.pad)+'px;top:'+(y-A.base)+'px;width:'+A.w+'px;height:'+A.h+'px';h.appendChild(e)}};
    if(typeof ResizeObserver==='function')new ResizeObserver(f).observe(h);else addEventListener('resize',f);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{vu='';f()});LB.mem.onLost(()=>{vu='';f()});f()}
  /* légende : un mot = une pièce (<i>), le texte lu reste le même */
  function legende(p,t){p.textContent='';if(!t)return;let i=0;for(const w of t.split(/(\s+)/)){if(!w.trim()){p.append(w);continue}const e=document.createElement('i');e.textContent=w;e.style.setProperty('--i',i++);p.append(e)}}
  return{pose,mots,prepare,filet,ligne,titre,legende}})();
