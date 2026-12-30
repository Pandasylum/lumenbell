/* ---------- entrées et boucle : une seule boucle (LB.loop), rien n'est redessiné quand rien ne bouge ---------- */
const ecran=$('c'),cx=ecran.getContext('2d');LB.quality.attach(cx);
function taille(){const r=ecran.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,LB.DPR_MAX);ecran.width=Math.max(1,Math.round(r.width*d));ecran.height=Math.max(1,Math.round(r.height*d));LB.still.reset()}
new ResizeObserver(taille).observe($('stage'));taille();
LB.help.mount();
LB.input.bind({press:appuie,release:relache,tenu:()=>S.held,tenue:tenueQuiVient,pause:()=>suspend(!S.paused),retry:()=>{if(S.mode==='play'){LB.pause.hide();reessaie()}},
  skip:e=>{if(!$('menu').hidden||!['intro','ko'].includes(S.mode))return false;return LB.scene.touche(e)}});   /* scènes de phase déjà vues (LB.scene) */
addEventListener('blur',()=>suspend(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend(true)});
LB.card.mount($('stage'),$('menu'));LB.pause.mount($('stage'),$('menu'));   /* avant bind : sinon LB.menu.mount les remonte et perd les rappels */
LB.pause.bind({onResume:()=>suspend(false),onMenu:()=>{S.mode='menu';menu()}});
const clic=(id,f)=>$(id).addEventListener('click',e=>{f();e.currentTarget.blur()});
clic('pauseBtn',()=>suspend(!S.paused));clic('retryBtn',()=>{if(S.mode==='play')reessaie()});clic('menuBtn',menu);
document.querySelectorAll('#phases button').forEach(b=>b.addEventListener('click',()=>{b.blur();if(!S.d.trial&&S.mode!=='menu')annonce(+b.dataset.ph)}));
const revoir=f=>{LB.audio.ensure();LB.fondTexte.vers($('stage'),FILM[f],()=>{LB.menu.hide();FILM[f].replay(menu)})};   /* menu fermé sous le film : sa scène ne tourne pas pour rien */
LB.menu.mount(CHAPTER,{onDiff:(k,n)=>{LB.audio.ensure();LB.help.use(DIFFS[k],k);if(n>1){S=neuf(k,n);annonce(n)}else commence(k)},
  onIntro:()=>revoir('intro'),onOutro:()=>revoir('outro'),
  onResume:()=>{LB.menu.hide();if(S.mode==='play')suspend(false);else if(carte)LB.card.show(carte)},onLang:applyLang});
/* les dessins des planches se préparent une fois (matières, corps, décor) ; l'esprit et les chocs des contres sont ceux validés */
DZ.casse=1;
let avantT=performance.now();
LB.loop.add(now=>{const dt=Math.min(.05,(now-avantT)/1000),film=FILM.intro.playing()?'intro':FILM.outro.playing()?'outro':'';LB.quality.watch(now-avantT,S.paused||!$('menu').hidden);avantT=now;
  if(film||!$('menu').hidden){LB.mem.enter(film||'menu');LB.still.reset();return}   /* l'arène est cachée : rien à calculer ni à dessiner */
  LB.mem.enter('p'+S.ph);
  if(!S.paused&&!LB.impact.hold(dt)){gt+=dt;avance(dt)}
  if(!LB.still.skip(S.paused&&S.mode==='play',now))peint(cx)});
if(window.__lbTest)window.__lbTest.chap={S:()=>S,gt:()=>gt,appuie,relache,entre,commence,reessaie,relance,menu,commenceCombat,avance,peint,phase:()=>PHASES[S.ph],LB,NIV:()=>NIV};   /* crochet des tests, posé par la page de test */
LB.menu.show(false);applyLang();

})();
