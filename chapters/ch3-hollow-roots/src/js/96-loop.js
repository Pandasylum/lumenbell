/* ---------- entrées, boucle et menu de la série ---------- */
const cvm=$('c'),ctxMain=cvm.getContext('2d');
LB.quality.attach(ctxMain);
const DPR_MAX=LB.DPR_MAX;
function fitMain(){const r=cvm.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,DPR_MAX);cvm.width=Math.max(1,Math.round(r.width*d));cvm.height=Math.max(1,Math.round(r.height*d));LB.still.reset()}
new ResizeObserver(fitMain).observe($('stage'));fitMain();
LB.help.mount();
/* un seul bouton (Espace, ↑, W, Z, toucher l'arène ou le bouton) : LB.input, shared/js/28-ui.js ; P pause, R réessayer */
LB.input.bind({press:down,release:up,tenu:()=>S.held,tenue:()=>{let n=null;for(const th of S.th)if(!th.res&&th.g!=='rose'&&(!n||th.ti<n.ti))n=th;return!!n&&(n.g==='rel'||n.g==='pass')},pause:()=>{if(S.mode==='play')setPause(!S.paused)},retry:retryKey,
  skip:e=>{if(!$('menu').hidden||!['intro','ko','trans'].includes(S.mode))return false;return LB.scene.touche(e)}});   /* scènes de phase déjà vues (LB.scene) */
window.addEventListener('blur',()=>{if(S.mode==='play')setPause(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.mode==='play')setPause(true)});
LB.card.mount($('stage'),$('menu'));LB.pause.mount($('stage'),$('menu'));   /* montés avant bind : sinon LB.menu.mount les monte plus tard et efface les rappels (« Reprendre » muet) */
LB.pause.bind({onResume:()=>setPause(false),onMenu:()=>{S.mode='menu';lastCard=null;showMenu()}});
$('pauseBtn').addEventListener('click',()=>{if(S.mode==='play')setPause(!S.paused)});
$('retryBtn').addEventListener('click',retryKey);
document.querySelectorAll('#phases button').forEach(b=>b.addEventListener('click',()=>{jumpPhase(+b.dataset.ph);b.blur()}));
$('menuBtn').addEventListener('click',e=>{showMenu();e.currentTarget.blur()});
let lastT=performance.now(),drawN=0;
function loop(now){
  LB.quality.watch(now-lastT,S.paused||!$('menu').hidden);
  const dt=Math.min(.05,(now-lastT)/1000);lastT=now;
  const film=INTRO3.playing()?'intro':OUTRO3.playing()||S.mode==='depart'?'outro':'';   /* cinématique lancée depuis le combat ou revue depuis le menu : elle couvre tout l'écran */
  if(!$('menu').hidden){const neuf=!film&&LB.mem.screen()!=='menu';LB.mem.enter(film||'menu');LB.still.reset();
    if(neuf&&S.mode==='menu'&&INTRO3.seen())phaseQuiVient(1);   /* au menu, sans combat à reprendre : le décor de la phase I se prépare (LB.prep) */
    return}
  LB.mem.enter(film||'p'+(S.ph||1));   /* écran courant pour LB.mem : les calques qui ne servent pas à cette phase sont libérés (reconstruits à la demande) */
  if(!S.paused&&!LB.impact.hold(dt))gt+=dt;   /* arrêt sur image du coup porté (LB.impact, shared/js/27-impact.js) */
  if(!S.paused){update(dt);sfxStep()}
  if(film){LB.still.reset();return}   /* l'arène, cachée, n'est pas dessinée : deux dessins du même décor à deux échelles referaient ses calques à chaque image */
  /* tests : window.__lbTest.skip = n ne dessine qu'une image sur n (le bot simule des centaines de secondes ; le dessin y coûte presque tout le temps) */
  if(LB.still.skip(S.paused&&S.mode==='play',now))return;   /* pause affichée : scène figée (LB.still, shared/js/10-loop.js) */
  if(!window.__lbTest||!window.__lbTest.skip||(drawN=(drawN+1)%window.__lbTest.skip)===0)drawScene(ctxMain,gt)}
const revoir=f=>{LB.audio.ensure();LB.fondTexte.vers($('stage'),f,()=>{LB.menu.hide();f.replay(showMenu)})};   /* menu fermé sous le film : sa scène ne tourne pas pour rien et rend sa mémoire */
LB.menu.mount(CHAPTER,{onChoix:n=>{if(n>1||INTRO3.seen())phaseQuiVient(n,LB.PREP_T.choix);else LB.prep.arrete()},onDiff:(dk,n)=>{LB.audio.ensure();LB.help.use(DIFFS[dk],dk);if(n>1){S=fresh(dk);annonce(n,()=>enterPhase(n,{first:true}))}else startRun(dk)},
  onIntro:()=>revoir(INTRO3),onOutro:()=>revoir(OUTRO3),
  onResume:()=>{hideMenu();if(S.mode==='play')setPause(false);else if(S.mode==='card'&&lastCard)showCard(lastCard)},onLang:applyLang});
/* crochet de test (tests/ch3-p1.js) : seulement si la page de test le pose avant le chargement */
if(window.__lbTest)window.__lbTest.c3={S:()=>S,gt:()=>gt,down,up,enterPhase,startRun,die,victory,retryKey,LB,tenirs:()=>['easy','normal','hard'].flatMap(tenirs3),marge:TENIR.marge};
LB.menu.show(false);
applyLang();LB.loop.add(loop);

})();
