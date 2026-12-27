// Temps simulé des tests C3 : même usage que page.clock de Playwright, sans son attente réelle (4 ms) entre deux minuteries, qui faisait durer une seconde simulée une seconde réelle.
// await horloge(ctx) avant d'ouvrir la page ; puis await avance(pg, ms). setTimeout, setInterval, requestAnimationFrame (60 images par seconde, ou hz), performance.now et Date
// partent de 0 et n'avancent que par avance(). Les minuteries passent dans l'ordre de leur échéance ; les promesses se résolvent entre deux. Animations CSS et sons : temps réel ;
// mais la fin d'une el.animate() (onfinish) suit elle aussi le temps simulé : sinon un panneau qui se retire (LB.fx.glide) ne se ferme jamais pendant un long evaluate, et la scène du menu
// continue de se peindre sous le combat (l'essentiel de la durée des tests des Chapitres IV à VI, décembre 2026).
const horloge=(ctx,hz=60)=>ctx.addInitScript(hz=>{
  let now=0,id=0,ordre=0;const q=new Map(),IMG=1000/hz,D=Date;
  const met=(fn,ms,rep,a)=>{const n=++id;q.set(n,{t:now+Math.max(1,+ms||0),fn,rep:rep?Math.max(1,+ms||0):0,a,o:++ordre});return n},ote=n=>{q.delete(n)};
  window.setTimeout=(f,ms,...a)=>met(f,ms,false,a);window.setInterval=(f,ms,...a)=>met(f,ms,true,a);window.clearTimeout=window.clearInterval=ote;
  window.requestAnimationFrame=f=>{const n=++id;q.set(n,{t:(Math.floor(now/IMG+1e-6)+1)*IMG,fn:f,img:true,o:++ordre});return n};window.cancelAnimationFrame=ote;
  performance.now=()=>now;window.Date=class extends D{constructor(...a){a.length?super(...a):super(now)}static now(){return now}};
  const anime=Element.prototype.animate;
  if(anime)Element.prototype.animate=function(k,o){const a=anime.call(this,k,o),d=typeof o==='number'?{duration:o}:o||{};
    if(d.iterations!==Infinity)met(()=>{const f=a.onfinish;if(!f||a.playState==='idle')return;a.onfinish=null;f.call(a)},(+d.duration||0)*(d.iterations||1)+(+d.delay||0),false,[]);return a};
  window.__avance=async ms=>{const fin=now+ms;
    for(;;){let k=0,p=null;for(const [n,e] of q)if(e.t<=fin&&(!p||e.t<p.t||(e.t===p.t&&e.o<p.o))){p=e;k=n}
      if(!p)break;now=Math.max(now,p.t);if(p.rep){p.t+=p.rep;p.o=++ordre}else q.delete(k);
      try{typeof p.fn==='function'?p.fn(...(p.img?[now]:p.a)):0}catch(e){reportError(e)}   // vue par pageerror, comme une vraie minuterie
      await null}
    now=fin}},hz);
const avance=(pg,ms)=>pg.evaluate(ms=>window.__avance(ms),ms);
// avance par pas de 0,25 s jusqu'à ce que l'élément soit visible (carte après une cinématique) ; au-delà de max ms, une erreur
const attends=async(pg,sel,max=60000)=>{for(let t=0;t<=max;t+=250){if(await pg.isVisible(sel))return;await avance(pg,250)}throw new Error(sel+' jamais visible en '+max/1000+' s simulées')};
module.exports={horloge,avance,attends};
