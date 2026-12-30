/* ---------- entrées et boucle : une seule boucle (LB.loop), rien n'est redessiné quand rien ne bouge ---------- */
const toile=$('c'),cx=toile.getContext('2d');LB.quality.attach(cx);
function taille(){const r=toile.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,LB.DPR_MAX);toile.width=Math.max(1,Math.round(r.width*d));toile.height=Math.max(1,Math.round(r.height*d));LB.still.reset()}
new ResizeObserver(taille).observe($('stage'));taille();
LB.help.mount();
LB.input.bind({press:appuie,release:relache,tenu:()=>S.held,tenue:tenueQuiVient,pause:()=>pause(!S.paused),retry:()=>{if(S.mode==='play'){LB.pause.hide();reessaie()}},
  skip:e=>{if(!$('menu').hidden||!['intro','ko'].includes(S.mode))return false;return LB.scene.touche(e)}});   /* scènes de phase déjà vues (LB.scene) */
addEventListener('blur',()=>pause(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});
LB.card.mount($('stage'),$('menu'));LB.pause.mount($('stage'),$('menu'));   /* avant bind : sinon LB.menu.mount les remonte et perd les rappels */
LB.pause.bind({onResume:()=>pause(false),onMenu:()=>{S.mode='menu';menu()}});
const clic=(id,f)=>$(id).addEventListener('click',e=>{f();e.currentTarget.blur()});
clic('pauseBtn',()=>pause(!S.paused));clic('retryBtn',()=>{if(S.mode==='play')reessaie()});clic('menuBtn',menu);
document.querySelectorAll('#phases button').forEach(b=>b.addEventListener('click',()=>{b.blur();if(!S.d.trial&&S.mode!=='menu')annonce(+b.dataset.ph)}));
const revoir=f=>{LB.audio.ensure();if(f==='outro'){LB.menu.hide();const m=S.mode;/* un combat en pause se retrouve après le film */S.mode='depart';LB.mem.enter('outro');LB.fondTexte.film($('stage'),FILM.outro,()=>{S.mode=m;FILM.outro.replay(menu)})}else LB.fondTexte.vers($('stage'),FILM[f],()=>{LB.menu.hide();FILM[f].replay(menu)})};   /* menu fermé sous le film : sa scène ne tourne pas pour rien et rend sa mémoire */
LB.menu.mount(CHAPTER,{onDiff:(k,n)=>{LB.audio.ensure();LB.help.use(DIFFS[k],k);if(n>1){S=neuf(k,n);annonce(n)}else commence(k)},
  onIntro:()=>revoir('intro'),onOutro:()=>revoir('outro'),
  onResume:()=>{LB.menu.hide();if(S.mode==='play')pause(false);else if(carte)LB.card.show(carte)},onLang:applyLang});
let avantT=performance.now();
LB.loop.add(now=>{const dt=Math.min(.05,(now-avantT)/1000),film=FILM.intro.playing()?'intro':FILM.outro.playing()||S.mode==='depart'?'outro':'';LB.quality.watch(now-avantT,S.paused||!$('menu').hidden);avantT=now;
  if(film||!$('menu').hidden){LB.mem.enter(film||'menu');LB.still.reset();return}   /* l'arène est cachée : rien à calculer ni à dessiner */
  LB.mem.enter('p'+S.ph);
  if(!S.paused&&!LB.impact.hold(dt)){gt+=dt;S.shake=Math.max(0,S.shake-dt*CHOC.baisse);avanceC(dt);avanceS()}
  if(!LB.still.skip(S.paused&&S.mode==='play',now))peintC(cx,gt)});
if(window.__lbTest)window.__lbTest.chap={S:()=>S,gt:()=>gt,appuie,relache,entre,commence,reessaie,menu,plan,lance,partie,PLANS,C6,FILM,LB};   /* crochet des tests, posé par la page de test */
LB.menu.show(false);applyLang();

})();
