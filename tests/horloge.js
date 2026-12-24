// Temps simulé des tests C3 : même usage que page.clock de Playwright, sans son attente réelle (4 ms) entre deux minuteries, qui faisait durer une seconde simulée une seconde réelle.
// await horloge(ctx) avant d'ouvrir la page ; puis await avance(pg, ms). setTimeout, setInterval, requestAnimationFrame (60 images par seconde, ou hz), performance.now et Date
// partent de 0 et n'avancent que par avance(). Les minuteries passent dans l'ordre de leur échéance ; les promesses se résolvent entre deux. Animations CSS et sons : temps réel.
// Une vidéo ne suit pas le temps simulé : les cinématiques filmées (LB.film) avancent alors avec l'horloge simulée, sur une image noire. La vraie lecture : tests/films.js.
const horloge=(ctx,hz=60)=>ctx.addInitScript(hz=>{
  Object.defineProperty(window,'LB_FILMS',{get(){},set(){}});
  let now=0,id=0,ordre=0;const q=new Map(),IMG=1000/hz,D=Date;
  const met=(fn,ms,rep,a)=>{const n=++id;q.set(n,{t:now+Math.max(1,+ms||0),fn,rep:rep?Math.max(1,+ms||0):0,a,o:++ordre});return n},ote=n=>{q.delete(n)};
  window.setTimeout=(f,ms,...a)=>met(f,ms,false,a);window.setInterval=(f,ms,...a)=>met(f,ms,true,a);window.clearTimeout=window.clearInterval=ote;
  window.requestAnimationFrame=f=>{const n=++id;q.set(n,{t:(Math.floor(now/IMG+1e-6)+1)*IMG,fn:f,img:true,o:++ordre});return n};window.cancelAnimationFrame=ote;
  performance.now=()=>now;window.Date=class extends D{constructor(...a){a.length?super(...a):super(now)}static now(){return now}};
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
