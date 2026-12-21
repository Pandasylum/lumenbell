/* Feuille de style de la charte, version 2 (planche). Tout est sous html.uk, par-dessus LB.FRAME_CSS et LB.HUD_CSS : mêmes découpes, mêmes couleurs. */
UK.CSS=(()=>{const U='html.uk ',W=LB.LAND_T.ward,
 B=['.mbtn:not(.gear)','.btn','.mlink','.mph button','.hsopts button','.skip','.langs button:not(.gear)'],          /* plaques à toucher */
 PH=['.phases li'],PAN=['.card','.mcard .tnote','.hsbox'],
 CL=['.btn:not(.ghost)','.mph button[aria-pressed=true]','.hsopts button[aria-pressed=true]','.langs button[aria-pressed=true]','.phases li.on'],   /* allumées */
 on=(l,s)=>l.map(x=>U+x+(s||'')).join(','),OK=':active:not(:disabled):not([aria-disabled=true])',
 bas='linear-gradient(180deg,rgba(255,255,255,.07),transparent 45%,rgba(0,0,0,.2))',lum='0 1px 0 var(--uk-n),0 0 5px var(--uk-n),0 0 10px var(--uk-n)';
 return `
/* plaques : la matière au pinceau dans la découpe d'aujourd'hui, le liseré plus franc, une ombre de papier dessous */
${on([...B,...PH],'::after')}{background-image:var(--uk-tx),${bas}!important;background-size:260px 84px,100% 100%!important}
${on(CL,'::after')}{background-image:var(--uk-tl),linear-gradient(180deg,rgba(255,255,255,.22),transparent 55%,rgba(60,15,0,.1))!important}
${on([...B.filter(x=>x!=='.btn'),'.btn.ghost',...PH],'::before')}{background:linear-gradient(100deg,color-mix(in srgb,var(--lis) 62%,var(--matter)),var(--lis))}
${on([...B,...PH])}{filter:drop-shadow(0 3px 0 color-mix(in srgb,var(--night) 72%,transparent))}
${on(B)}{transition:transform .07s ease-out;-webkit-tap-highlight-color:transparent}
/* appui : la plaque s'enfonce sur son ombre et s'allume */
${on(B,OK)}{transform:translateY(2.5px);filter:drop-shadow(0 .5px 0 color-mix(in srgb,var(--night) 72%,transparent))}
${on(B,OK+'::after')}{background-color:color-mix(in srgb,var(--lis) 88%,#fff)!important;background-image:var(--uk-tl)!important}
${on(B,OK)},${on(['.mph button'+OK+' b','.mph button'+OK+' span'])}{color:var(--ink)}
/* cartes et panneaux */
${on(PAN,'::before')}{background:linear-gradient(100deg,color-mix(in srgb,var(--lis) 62%,var(--matter)),var(--lis))}
${on(PAN,'::after')}{background-image:var(--uk-tp),linear-gradient(var(--matter),var(--night))!important;background-size:420px 260px,100% 100%!important}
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
${U}.mcard .tag,${U}.mcard .how{color:var(--fg);font-size:16px;text-shadow:${lum}}
${U}.mbtn:not(.gear),${U}.tpill{color:var(--fg)}
${U}.card p{font-size:16px;line-height:1.36;color:color-mix(in srgb,var(--fg) 88%,var(--matter));text-wrap:pretty}
${U}.card p.eyebrow{color:var(--lis);font-size:16px}
${U}.card h2,${U}.hsbox h2{text-shadow:0 2px 0 var(--night)}
${U}.ver{color:var(--fg);opacity:.55;text-shadow:0 1px 3px var(--uk-n)}
${U}.gear{color:var(--fg)!important}${U}.gear svg{width:26px!important;height:26px!important;stroke-width:1.8!important;filter:drop-shadow(0 1px 1px var(--uk-n));transition:transform .35s cubic-bezier(.2,.8,.3,1)}
${U}.gear:active svg,${U}.gear[aria-expanded=true] svg{transform:rotate(60deg)}
/* cartes de fin et de pause : la carte tient au milieu, textes à gauche comme aujourd'hui, boutons sur une ligne */
${U}.ov:not(.menu) .card{padding:22px 32px 20px;gap:9px;max-width:560px}
${U}#pause .card{grid-template-columns:auto auto;column-gap:12px;justify-content:center}${U}#pause .card>:is(p,h2){grid-column:1/-1}${U}#pause .btn{margin-top:4px;min-width:130px}
${U}#ov .cbtns{gap:12px;margin-top:4px;justify-content:center}${U}#ov #go2{margin:2px auto 0;justify-self:center}
${U}.rtab{display:flex;gap:26px;flex-wrap:nowrap}${U}.rtab small{white-space:nowrap}${U}.rtab b{font-size:23px}
${U}.wrap:has(.ov:not(.menu):not([hidden])) .ward{opacity:0;pointer-events:none}
/* réglages */
${U}.hsbox{padding:20px 28px 24px}${U}.hsrow>span{font-size:17px}${U}.hsval{font-size:17px;min-width:4.6ch;line-height:1}${U}.hsslide{flex-wrap:nowrap;align-items:center}${U}.hsrow:has(.hsslide){flex-wrap:nowrap}
${U}.hsx{color:var(--fg);font-size:28px;top:8px;right:8px}
${U}.hsrange{-webkit-appearance:none;appearance:none;background:transparent;border:0;outline:0;width:180px;height:48px}
${U}.hsrange::-webkit-slider-runnable-track{height:12px;border:0;border-radius:0;box-shadow:none;background:linear-gradient(180deg,rgba(255,255,255,.3) 0 2px,transparent 2px 9px,rgba(0,0,0,.2) 9px),linear-gradient(90deg,var(--lis) var(--p),color-mix(in srgb,var(--lis) 20%,var(--night)) var(--p));clip-path:polygon(0 12%,3% 0,40% 9%,70% 0,97% 10%,100% 0,100% 88%,97% 100%,55% 90%,24% 100%,3% 92%,0 100%)}
${U}.hsrange::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:36px;margin-top:-12px;border:0;border-radius:0;box-shadow:none;background:linear-gradient(90deg,transparent 50%,rgba(0,0,0,.13) 50%) 4px 6px/18px 27px no-repeat,linear-gradient(color-mix(in srgb,var(--lis) 72%,#fff) 0 0) 4px 6px/18px 27px no-repeat,var(--night);clip-path:polygon(50% 0,100% 28%,90% 100%,10% 100%,0 28%)}
${U}.hsrange{clip-path:none}
/* titre : lettres en aplat (canvas .ukt), la cloche balance, la lumière part d'elle */
${U}.tt{position:relative;color:transparent!important}${U}.tt>span{color:transparent!important}${U}.tt>svg{visibility:hidden}
.ukt{display:none}${U}.ukt{display:block;position:absolute;pointer-events:none}
${U}.ukt.lum{opacity:0;clip-path:inset(0 50% 0 50%);animation:ukLum 9s linear infinite}
@keyframes ukLum{0%,3%{opacity:0;clip-path:inset(0 50% 0 50%)}5%{opacity:.8}13%{opacity:.8;clip-path:inset(0 0 0 0)}24%,100%{opacity:0;clip-path:inset(0 0 0 0)}}
${U}.ukt.clo{background:var(--uk-cl) 50% 0/100% 100% no-repeat;transform-origin:50% 0;animation:ukClo 9s ease-in-out infinite}
@keyframes ukClo{0%,1%{transform:rotate(0)}3%{transform:rotate(14deg)}7%{transform:rotate(-12deg)}11%{transform:rotate(9deg)}15%{transform:rotate(-7deg)}19%{transform:rotate(4deg)}23%{transform:rotate(-2.5deg)}28%{transform:rotate(1.2deg)}33%,100%{transform:rotate(0)}}
${U}.ukt.fil{background:var(--uk-fi) 50% 0/100% 100% no-repeat}
${U}.brand{position:relative;color:transparent;text-shadow:none}${U}.brand :is(span,i){color:transparent!important}
/* barres de vie : les cases d'aujourd'hui, posées sur une bande de papier sombre pour se détacher de la lune */
${U}.bars .bar>span{color:var(--fg);font-size:17px;line-height:1.15;text-shadow:${lum};white-space:nowrap}
${U}.bars .bar{gap:9px}${U}.bars .pips{position:relative;isolation:isolate}
${U}.bars .pips::before{content:"";position:absolute;inset:-4px -7px;z-index:-1;pointer-events:none;background:color-mix(in srgb,var(--night) 78%,transparent);clip-path:polygon(0 3px,18% 0,52% 2px,83% 0,100% 2px,calc(100% - 4px) 100%,70% calc(100% - 2px),38% 100%,12% calc(100% - 2px),4px 100%)}
${U}.bars .pips span>i{top:-10px;width:11px;height:8px;margin-left:-5.5px;opacity:1}${U}.bars .pips span>i.spent{opacity:.35}
/* frise des phases */
${U}.phases{gap:5px;font-size:18px}${U}.phases li:not(.on){color:var(--fg)}${U}.phases button{min-width:44px!important;min-height:44px}
/* bouton d'action : bleu au repos, or à l'appui, comme aujourd'hui ; verre brossé, un éclat, la lanterne se détache */
.ukla{display:none}${U}.ukla{display:block;position:absolute;inset:4px 1px 0 0;z-index:0;pointer-events:none;clip-path:${LB.FRAME_T.cut};background:linear-gradient(118deg,rgba(255,255,255,.13) 0 24%,transparent 24% 32%,rgba(255,255,255,.07) 32% 37%,transparent 37%),linear-gradient(180deg,transparent 60%,rgba(0,0,0,.28)),var(--uk-tx) 0 0/260px 84px}
${U}.ward .wsym{margin:auto;max-height:120px;position:relative;z-index:1;filter:drop-shadow(0 2px 0 color-mix(in srgb,var(--night) 80%,transparent))}
/* légendes des cinématiques : les mots s'allument l'un après l'autre */
${U}.ccap:not(.song){text-shadow:0 1px 0 #000,0 0 5px rgba(0,0,0,.85),0 0 12px rgba(0,0,0,.7)}
html.uk.cine-land .ccap:not(.song){font-size:clamp(16px,2.4vw,22px);line-height:1.32}
${U}.ccap i{font-style:inherit;display:inline-block;animation:ukMot .5s ease-out calc(var(--i)*.07s + .1s) both}
@keyframes ukMot{0%{opacity:0}45%{opacity:1;color:var(--uk-lis)}100%{opacity:1}}
/* hub */
${U}.hcard .btn{min-height:48px;font-size:18px;padding:2px 26px 4px}
${U}.hcard h2{text-shadow:0 2px 0 var(--night)}
${U}.hshold{min-height:56px;align-content:center;gap:2px;padding:3px 16px 5px;font-size:17px}${U}.hshold small{font-size:14px;color:var(--fg);opacity:.8}
${U}.btn.big{font-size:27px;min-height:66px;padding:4px 54px 6px}
${U}.hfoot{gap:10px}${U}.hfoot .ver{margin-left:2px}
${U}#htuto .hsbox{overflow:visible;display:flex;flex-direction:column;max-height:calc(100dvh - 24px)}${U}#htList{overflow-y:auto;min-height:0;overscroll-behavior:contain;touch-action:pan-y;margin-right:-8px;padding-right:8px}
@media (orientation:portrait) and (max-width:700px){${U}.ov:not(.menu) .card{padding-inline:22px}${U}.rtab{gap:14px;justify-content:space-between}${U}.rtab b{font-size:21px}}
@media (max-height:520px) and (orientation:landscape){
 ${U}.ukla{inset:3px;clip-path:${W.cut}}
 ${U}.ov.menu .mcard{width:min(92vw,600px);gap:7px}
 ${U}.ov.menu .mph button{min-height:58px}${U}#mphM{grid-template-columns:1fr 1fr 1fr 1.32fr;gap:9px}
 ${U}.ov.menu .mcard h2{font-size:clamp(34px,11.5vh,54px)}
 ${U}.ov:not(.menu) .card{padding:16px 30px 16px;gap:6px}${U}.ov:not(.menu) .card h2{font-size:25px}${U}.ov:not(.menu) .card .btn{min-height:48px;font-size:18px}
 ${U}.mcard .tnote{padding:9px 20px 11px;font-size:15px;color:var(--fg)}${U}.mcard .tnote b{font-size:17px}
 html.uk .bars .bar:not(.boss){width:190px;left:min(calc(50vw - var(--aw)/2 + var(--aw)*.175 - 95px),calc(50vw - 280px))}
 html.uk .bars .bar.boss{width:min(232px,calc(50vw - 216px));left:max(calc(50vw - var(--aw)/2 + var(--aw)*.785 - 115px),calc(50vw + 84px))}
 html.uk .bars .pips span{height:11px}html.uk .bars .bar{gap:8px}html.uk .bars .bar>span{font-size:16px;line-height:1}
 html.uk .top #menuBtn{min-height:44px;height:44px;padding:0 16px 2px;font-size:16px;top:5px}
 html.uk .top #phases{top:5px}html.uk .phases{gap:4px}html.uk .top #gearMenu{top:5px}
}
/* planche : image fixe d'un nouveau fond, sous l'interface */
#ukFond{position:absolute;inset:0;z-index:0;background:#07090f 50% 50%/auto 100% no-repeat;pointer-events:none}#ukFond::before{content:"";position:absolute;inset:0;z-index:-1}
html.uk.lb-rm .ukt,html.uk.lb-rm .ccap i{animation:none!important}
`})();
