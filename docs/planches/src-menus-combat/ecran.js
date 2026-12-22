/* ---------- LB.ecran : une mise en page par type d'écran, commune à tous les chapitres (menu et combat) ----------
   pc : fenêtre large ; tel : téléphone en paysage. Mêmes places, deux jeux de mesures ; ailleurs (portrait), rien ne change.
   --u : échelle de l'habillage au PC (1 à 1366 x 768) ; --aw, --ah : arène 16:9, entière, centrée. */
LB.ECRAN_CSS=()=>{const T=LB.ECRAN_T,U=':root ',PC=T.pcMq,TEL=T.telMq,A=T.pc,F=T.tel,M=U+'.ov.menu ',
 cut=LB.LAND_T.ward.cut,
 /* menu : tout est centré sur un seul axe, titre en haut, difficultés puis navigation en bas ; le milieu reste à la scène.
    Épreuve : Normal et Difficile à la place des difficultés, Retour à la place de Chapitres */
 C='left:50%;transform:translateX(-50%)!important;',EP=U+'.ov.menu:has(#mphT:not([hidden])) ',SO=U+'.ov.menu:has(#outroBtn[hidden]) ',
 menu=`
${U}.ov.menu{padding:0;place-items:stretch;overflow:hidden}
${M}.mcard{position:absolute;inset:0;width:auto;max-width:none;margin:0;padding:0;display:block;text-align:center}
${M}.mcard>*{position:absolute;margin:0;transform:none!important}
${M}.mcard .tag,${M}.mcard .how{display:none}
${M}.mcard .tt,${M}#mEye,${M}.mph,${M}.tnote{${C}white-space:nowrap}
${M}.tnote{white-space:normal}
${M}.mfoot{${C}width:var(--lc);bottom:var(--mb);display:block}${M}.mlink{width:100%}
${M}#introBtn,${M}#outroBtn{top:auto;bottom:var(--mb);width:var(--li)}
${M}#introBtn{left:auto;right:calc(50% + var(--lc)/2 + var(--lg))}${M}#outroBtn{right:auto;left:calc(50% + var(--lc)/2 + var(--lg))}
${SO}#introBtn{right:calc(50% + var(--lc)/2 + var(--lg)/2 - var(--li)/2)}${SO}.mfoot{left:calc(50% + var(--li)/2 + var(--lg)/2)}
${M}#mphT{grid-template-columns:1fr 1fr;max-width:none}
${M}#mphT #mBackT{grid-column:1/-1;justify-self:center;width:var(--lc)}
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
 ${M}#mphM{bottom:calc(var(--mb) + 66px*var(--u));grid-template-columns:1fr 1fr 1fr 1.3fr}${M}#mphT{bottom:var(--mb);width:calc(520px*var(--u))}
 ${M}.mph button{min-height:calc(82px*var(--u));padding:calc(4px*var(--u)) calc(8px*var(--u)) calc(6px*var(--u))}
 ${M}.mph button b{font-size:calc(26px*var(--u))}${M}.mph button span,${M}#mphT button span{font-size:calc(17px*var(--u))}
 ${M}#mphT #mBackT{min-height:calc(52px*var(--u));padding:0 0 2px}${M}#mBackT b{font-size:calc(20px*var(--u))}${M}#mphT #mBackT span{display:none}
 ${M}.mlink{min-height:calc(52px*var(--u));padding:0 calc(12px*var(--u)) 2px;font-size:calc(20px*var(--u))}
 ${M}.mlink svg{width:calc(20px*var(--u));height:calc(20px*var(--u))}
 ${M}#introBtn,${M}#outroBtn{min-height:calc(52px*var(--u));font-size:calc(19px*var(--u));padding:0 0 2px}
 ${M}.ver{right:calc(18px*var(--u));bottom:calc(12px*var(--u));font-size:calc(13px*var(--u))}
 ${M}.langs{top:calc(18px*var(--u));right:calc(16px*var(--u));gap:calc(8px*var(--u))}
 ${M}.langs button:not(.gear),${M}#fsBtn{min-width:calc(52px*var(--u));min-height:calc(46px*var(--u));font-size:calc(17px*var(--u));padding:0 calc(12px*var(--u)) 1px}
 ${M}#fsBtn{position:fixed;left:calc(16px*var(--u));top:calc(18px*var(--u));white-space:nowrap}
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
 html .top>div:first-child{display:none}html .top .hright{display:block}html .top .hright>*{pointer-events:auto}
 html .top #phases{position:fixed;left:50%;top:calc(var(--ay) + 13px*var(--u));transform:translateX(-50%);gap:calc(5px*var(--u));font-size:calc(19px*var(--u))}
 ${U}.phases button{min-width:calc(44px*var(--u))!important;min-height:calc(44px*var(--u));padding:0}
 html .top #menuBtn{position:fixed;top:calc(var(--ay) + 13px*var(--u));right:calc(${A.side}px + 56px*var(--u));min-height:calc(44px*var(--u));font-size:calc(17px*var(--u));padding:0 calc(16px*var(--u)) 2px}
 html .top .hright>#gearMenu{display:grid;position:fixed;top:calc(var(--ay) + 13px*var(--u));right:calc(${A.side}px + 8px*var(--u));width:calc(44px*var(--u));height:calc(44px*var(--u))}
 ${U}#gearMenu svg{width:calc(26px*var(--u))!important;height:calc(26px*var(--u))!important}
 html .controls{display:block}html .controls>.hint{display:none}
 html .controls>.mrow{position:fixed;z-index:2;left:calc(${A.side}px + 18px*var(--u));bottom:calc(var(--ay) + 18px*var(--u));display:flex;gap:calc(10px*var(--u))}
 ${U}.controls>.mrow .mbtn{min-height:calc(52px*var(--u));font-size:calc(19px*var(--u));padding:0 calc(20px*var(--u)) 2px}
 /* pas de bouton de blocage au PC : un clic n'importe où dans l'arène ou Espace ; la consigne s'affiche à la leçon du premier bloquer */
 html .controls>.ward{display:none}
 .lbcons{position:absolute;z-index:3;left:calc(50% - var(--aw)/2 + var(--aw)*.26);top:80.5%;transform:translateX(-50%);padding:calc(9px*var(--u)) calc(24px*var(--u)) calc(11px*var(--u));font:700 calc(23px*var(--u))/1.2 var(--font-display);letter-spacing:.02em;white-space:nowrap;color:var(--fg);pointer-events:none;isolation:isolate;animation:consIn .25s ease-out}
 .lbcons b{color:var(--lis)}
 .lbcons::before,.lbcons::after{content:"";position:absolute;inset:0;z-index:-1;clip-path:${LB.FRAME_T.cut}}
 .lbcons::before{background:var(--lis)}.lbcons::after{top:2px;right:1px;background:var(--ch-tp),linear-gradient(var(--matter),var(--night))}
 @keyframes consIn{from{opacity:0}}
 ${U}.ov:not(.menu) .card{zoom:var(--u)}${U}.hset .hsbox{zoom:var(--u)}
 .lbfeatw #lbFeat{left:auto;right:calc(18px*var(--u));transform-origin:0 100%;top:auto;bottom:${A.feat.b}%}
}
@media ${PC} and (max-aspect-ratio:17/10){${M}canvas.mscene{object-position:25% 45%}}
@media not all and ${PC}{#fsBtn,.lbcons{display:none}}
@media ${TEL}{
 ${menu}
 html{--mb:max(10px,env(safe-area-inset-bottom,0px));--lc:190px;--li:112px;--lg:10px}
 ${M}.mcard .tt,${EP}.mcard h2{top:6px;font-size:41px;letter-spacing:.035em}
 ${M}.tt .orn{width:4.9em}
 ${M}#mEye{top:80px;font-size:19px}
 ${M}.mph{width:min(600px,calc(100vw - 32px));gap:9px;max-width:none}
 ${M}#mphM{bottom:calc(var(--mb) + 53px);grid-template-columns:1fr 1fr 1fr 1.36fr}${M}#mphT{bottom:var(--mb);width:400px}
 ${M}.mph button,${EP}.mcard .mph button{min-height:58px;padding-inline:5px}
 ${M}#mphT #mBackT,${EP}.mcard #mphT #mBackT{min-height:44px;padding:0 0 2px}${M}#mphT #mBackT span{display:none}
 ${M}.mlink,${EP}.mcard .mlink{min-height:44px;padding:0 10px 2px;font-size:18px}
 ${M}#introBtn,${M}#outroBtn{min-height:44px;padding:0 0 2px;font-size:17px}
 ${M}.ver{right:max(14px,env(safe-area-inset-right,0px));bottom:6px}
 ${M}.langs{top:8px}
 ${M}#mResume,${M}#mRetry{bottom:calc(var(--mb) + 120px)}
 ${M}#mResume{right:calc(50% + 5px)}${M}#mRetry{left:calc(50% + 5px)}
 ${M}.tnote,${EP}.mcard .tnote{text-align:left;bottom:calc(var(--mb) + 120px);width:600px;max-width:none;padding:8px 20px 9px}${M}.tnote ul{column-gap:30px}
 :root .bars .bar{gap:11px!important}html .wrap>.bars{top:2px}
 .lbfeatw #lbFeat{left:auto;right:calc(max(16px,env(safe-area-inset-right,0px)) + ${LB.LAND_T.ward.d-12+10}px);top:auto;bottom:${F.feat.b}%}
}
`};
/* consigne du premier bloquer, au PC seulement : montrée pendant que le coup attend (classe hint du bouton d'action), retirée à l'appui */
if(LB.pc)(()=>{const w=LB.$('ward'),st=LB.$('stage');if(!w||!st)return;let e=null;
 new MutationObserver(()=>{const on=w.classList.contains('hint');if(on&&!e){e=document.createElement('p');e.className='lbcons';e.style.margin=0;
   e.innerHTML=LB._('<b>Click</b> or press <b>Space</b> as the blow lands.','<b>Clique</b> ou appuie sur <b>Espace</b> au moment du coup.');st.appendChild(e)}
  else if(!on&&e){e.remove();e=null}}).observe(w,{attributes:true,attributeFilter:['class']})})();
