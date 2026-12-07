/* ---------- entrées, boucle et menu de la série ---------- */
function applyLang(){
  document.documentElement.lang=LB.lang.cur;
  $('retryBtn').textContent=_('Retry','Réessayer');
  $('ward').textContent=_('Block','Bloquer');
}
const cvm=$('c');
LB.quality.attach(cvm.getContext('2d'));
const DPR_MAX=LB.coarse?LB.DPR_COARSE_MAX:2;
function fitMain(){const r=cvm.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,DPR_MAX);cvm.width=Math.max(1,Math.round(r.width*d));cvm.height=Math.max(1,Math.round(r.height*d))}
new ResizeObserver(fitMain).observe($('stage'));fitMain();
LB.help.mount();
$('menuBtn').addEventListener('click',e=>{showMenu();e.currentTarget.blur()});
let lastT=performance.now();
function loop(now){
  LB.quality.watch(now-lastT,S.paused||!$('menu').hidden);
  const dt=Math.min(.05,(now-lastT)/1000);lastT=now;
  if(!$('menu').hidden)return;
  if(!S.paused)gt+=dt;
  draw();
}
LB.menu.mount(CHAPTER,{onDiff:dk=>{LB.audio.ensure();LB.help.use(DIFFS[dk]);startRun(dk)},onResume:hideMenu,onLang:applyLang});
LB.menu.show(false);
applyLang();LB.loop.add(loop);

})();
