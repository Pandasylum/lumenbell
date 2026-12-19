/* Planche « HUD de combat, lot 9 » : l'Après. Le HUD est commun (LB.hud, LB.FRAME_CSS, shared/js/28-ui.js) : tout est ici écrit comme il le serait dans shared/.
   Rien ne change dans le jeu : mêmes cases, mêmes nombres, mêmes repères de rage, aucun mot ajouté. Seuls le dessin des cases et leur mouvement changent.
   HV.T : réglages (durées en secondes). html.hv = Après ; sans la classe, le HUD d'aujourd'hui. */
const HV=(()=>{
  const T={h:14,skew:-12,
    lose:.46,flash:.18,lag:.04,     /* case perdue : éclair pâle (part de la durée), puis les deux moitiés tombent, la seconde lag s après */
    gain:.28,step:.035,             /* case rendue : glisse d'en haut ; step = écart entre deux cases (remplissage du début de combat, soin) */
    jolt:.28,joltPx:3,tick:.3,      /* la barre sursaute, le nombre saute */
    low:1.7,lowK:1.4,               /* dernière vie du Veilleur : respiration lente */
    lit:.5};                        /* repère de rage atteint : la dent s'allume */
  const css=()=>{const p='html.hv ',s=p+'.pips span',d=v=>'calc('+v+'s*var(--hvk,1))';
    return p+'.pips{gap:5px;padding:0 3px}\n'+
    /* la monture : pierre sombre, ombre en haut, filet clair en bas, et l\'éclat resté au fond quand la case est tombée */
    s+'{position:relative;height:'+T.h+'px;clip-path:none;transform:skewX('+T.skew+'deg);--c:var(--ward);--tx:22%;'+
      'background:linear-gradient(180deg,rgba(0,0,0,.42) 0 2px,transparent 2px calc(100% - 1px),rgba(255,255,255,.12) calc(100% - 1px)),linear-gradient(100deg,color-mix(in srgb,var(--c) 30%,var(--night)) 0 13%,transparent 13%) 0 100%/100% 45% no-repeat,color-mix(in srgb,var(--matter) 80%,var(--night))}\n'+
    p+'.bar.boss .pips span{--c:var(--acc)}\n'+
    s+'.on{background:color-mix(in srgb,var(--matter) 80%,var(--night))}\n'+
    s+':nth-child(3n+2){--tx:48%}\n'+s+':nth-child(3n){--tx:9%}\n'+s+':nth-child(4n+1){--tx:64%}\n'+
    /* la case : une masse taillée en deux moitiés jointives, trois tons (assise sombre, masse, touche claire) et un liseré clair */
    s+'::before,'+s+'::after{content:"";position:absolute;inset:0;opacity:0;pointer-events:none;'+
      'background:linear-gradient(180deg,color-mix(in srgb,var(--c) 22%,#fff) 0 2px,transparent 2px),linear-gradient(105deg,transparent 0 var(--tx),color-mix(in srgb,var(--c) 58%,#fff) var(--tx) calc(var(--tx) + 13%),transparent calc(var(--tx) + 13%)) 0 0/100% 58% no-repeat,linear-gradient(180deg,var(--c) 0 64%,color-mix(in srgb,var(--c) 60%,var(--night)) 64%)}\n'+
    s+'::before{clip-path:polygon(0 0,61% 0,48% 46%,59% 100%,0 100%);transform-origin:20% 100%}\n'+
    s+'::after{clip-path:polygon(58% 0,100% 0,100% 100%,56% 100%,45% 46%);transform-origin:80% 100%}\n'+
    s+'.on::before,'+s+'.on::after{opacity:1}\n'+
    /* perdue : impact (éclair pâle), trajet (les moitiés basculent et tombent), retombée (l\'éclat reste au fond de la monture) */
    s+'.lose::before{animation:hvL '+d(T.lose)+' cubic-bezier(.45,0,.9,.55) both}\n'+
    s+'.lose::after{animation:hvR '+d(T.lose)+' cubic-bezier(.45,0,.9,.55) '+d(T.lag)+' both}\n'+
    '@keyframes hvL{0%{opacity:1;filter:brightness(2.4) saturate(.25)}'+(T.flash*100)+'%{opacity:1;filter:none;transform:none}100%{opacity:0;transform:translate(-4px,17px) rotate(-20deg)}}\n'+
    '@keyframes hvR{0%{opacity:1;filter:brightness(2.4) saturate(.25)}'+(T.flash*100)+'%{opacity:1;filter:none;transform:none}100%{opacity:0;transform:translate(5px,21px) rotate(24deg)}}\n'+
    /* rendue : glisse d\'en haut dans sa monture, une touche claire à l\'arrivée */
    s+'.gain::before,'+s+'.gain::after{animation:hvIn '+d(T.gain)+' cubic-bezier(.2,.8,.3,1) calc(var(--k,0)*'+d(T.step)+') both}\n'+
    '@keyframes hvIn{0%{opacity:0;transform:translateY(-10px)}70%{opacity:1;transform:none;filter:brightness(1.7)}100%{opacity:1;filter:none}}\n'+
    /* la barre sursaute au coup, le nombre saute */
    p+'.bar.jolt .pips{animation:hvJ '+d(T.jolt)+' ease-out}\n'+
    '@keyframes hvJ{0%{transform:none}20%{transform:translateX(-'+T.joltPx+'px)}50%{transform:translateX('+(T.joltPx*.6)+'px)}75%{transform:translateX(-1px)}100%{transform:none}}\n'+
    p+'.bar span b{display:inline-block}\n'+p+'.bar span b.tick{animation:hvT '+d(T.tick)+' cubic-bezier(.2,.8,.3,1)}\n'+
    '@keyframes hvT{0%{transform:translateY(6px);opacity:.15;color:#fff}60%{color:#fff}100%{transform:none;opacity:1}}\n'+
    /* dernière vie : la dernière case respire, lentement */
    p+'.pips.low span.on::before,'+p+'.pips.low span.on::after{animation:hvLow '+T.low+'s ease-in-out infinite}\n'+
    '@keyframes hvLow{0%,100%{filter:none}50%{filter:brightness('+T.lowK+')}}\n'+
    /* repère de rage : une dent taillée au-dessus de la case (au lieu d\'un trait dedans) ; atteinte, elle s\'allume ; dépassée, elle s\'éteint */
    s+'.mark{box-shadow:none}\n'+
    s+'>i{position:absolute;left:50%;top:-8px;width:9px;height:7px;margin-left:-4.5px;transform:skewX('+(-T.skew)+'deg);clip-path:polygon(0 0,100% 0,62% 100%,38% 100%);background:var(--lis);opacity:.8}\n'+
    s+'>i.lit{opacity:1;background:color-mix(in srgb,var(--c) 30%,#fff);animation:hvM '+d(T.lit)+' cubic-bezier(.2,.8,.3,1)}\n'+
    s+'>i.spent{opacity:.3}\n'+
    '@keyframes hvM{0%{transform:skewX('+(-T.skew)+'deg) translateY(-5px) scale(1.9)}100%{transform:skewX('+(-T.skew)+'deg)}}\n'+
    'html:not(.hv) .pips span>i{display:none}\n'+
    /* mouvement réduit : aucun mouvement, les états seuls */
    '.lb-rm .pips span::before,.lb-rm .pips span::after,.lb-rm .bar .pips,.lb-rm .bar span b,.lb-rm .pips span>i{animation:none!important}\n'};
  const st=document.createElement('style');st.textContent=css();document.head.appendChild(st);
  const again=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
  /* LB.hud.pips d'aujourd'hui + le mouvement : ne compare qu'au changement (aucun coût quand rien ne bouge) */
  const base=LB.hud.pips;
  LB.hud.pips=function(box,n,max,marks){
    const fresh=box.children.length!==max,prev=fresh||box.__n==null?0:box.__n,pm=box.__m;
    base(box,n,max,marks);
    const mk=marks&&marks.length?marks.join():'';
    if(fresh||mk!==pm||n!==prev){box.__m=mk;
      for(let i=0;i<max;i++){const sp=box.children[i],on=!!marks&&marks.includes(i);let t=sp.firstChild;
        if(on&&!t)t=sp.appendChild(document.createElement('i'));else if(!on&&t){sp.removeChild(t);t=null}
        if(t){const lit=i===n-1,was=t.classList.contains('lit');t.classList.toggle('spent',i>n-1);t.classList.toggle('lit',lit);if(lit&&was&&n===prev)void 0}}}
    if(n===prev&&!fresh)return;box.__n=n;
    if(n<prev){for(let i=n;i<prev;i++){const sp=box.children[i];sp.classList.remove('gain');again(sp,'lose')}
      again(box.parentNode,'jolt')}
    else for(let i=prev;i<n;i++){const sp=box.children[i];sp.classList.remove('lose');sp.style.setProperty('--k',i-prev);again(sp,'gain')}
    box.classList.toggle('low',box.id==='hpP'&&n===1&&max>1);
    const b=box.parentNode.querySelector('span b');if(b&&!fresh)again(b,'tick')};
  const o={T,on:true,set(v){o.on=!!v;document.documentElement.classList.toggle('hv',o.on)}};o.set(true);return o})();
