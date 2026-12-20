/* planche lot 3 : changements d'écran glissés. Un panneau qui s'ouvre monte de 10 px en fondu (0,26 s, aisance de sortie) et se retire plus vite (0,18 s) ;
   le noir entre deux écrans glisse (0,3 s vers le noir, 0,55 s pour se lever). Avant = coupe sèche comme aujourd'hui. */
const SCR_T={in:.26,out:.18,rise:10,black:{in:.3,hold:.35,out:.55},ease:{out:'cubic-bezier(.2,.8,.3,1)',in:'cubic-bezier(.5,0,1,1)'}};
let scrOn=true;
const scrRM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const scrHid=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden');
function scrGlide(el,o){o=o||{};let an=null,pend=false;
  Object.defineProperty(el,'hidden',{configurable:true,get(){return pend||scrHid.get.call(el)},set(v){v=!!v;
    if(!scrOn||scrRM()){if(an){an.cancel();an=null}pend=false;scrHid.set.call(el,v);return}
    if(an){an.cancel();an=null}
    if(!v){pend=false;const was=scrHid.get.call(el);scrHid.set.call(el,false);if(!o.noIn&&was)an=el.animate([{opacity:0,translate:'0 '+SCR_T.rise+'px'},{opacity:1,translate:'0 0'}],{duration:SCR_T.in*1000,easing:SCR_T.ease.out});return}
    if(scrHid.get.call(el))return;pend=true;
    an=el.animate([{opacity:1,translate:'0 0'},{opacity:0,translate:'0 '+SCR_T.rise/2+'px'}],{duration:SCR_T.out*1000,easing:SCR_T.ease.in,fill:'forwards'});
    const a=an;a.onfinish=()=>{if(an!==a)return;a.cancel();an=null;pend=false;scrHid.set.call(el,true)}}})}
['hset','htuto','hfeat'].forEach(id=>scrGlide(document.getElementById(id)));
scrGlide(document.getElementById('hcard'),{noIn:true});   /* l'entrée de la carte est déjà celle du lot 1 */
const scrVeil=document.createElement('div');scrVeil.style.cssText='position:fixed;inset:0;background:#05060b;opacity:0;pointer-events:none;z-index:98';document.body.appendChild(scrVeil);
function scrBlack(to,sec,ease){return new Promise(r=>{if(!sec){scrVeil.style.opacity=to;r();return}const a=scrVeil.animate([{opacity:scrVeil.style.opacity||0},{opacity:to}],{duration:sec*1000,easing:ease||'ease',fill:'forwards'});a.onfinish=()=>{scrVeil.style.opacity=to;a.cancel();r()}})}
/* à la place du chapitre (planche seule) : noir, puis retour sur le hub */
async function scrEnter(c){const B=SCR_T.black;
  if(scrOn&&!scrRM())await scrBlack(1,B.in,'cubic-bezier(.5,0,1,1)');else await scrBlack(1,0);
  await new Promise(r=>setTimeout(r,(scrOn?B.hold:.7)*1000));
  vfx.enter=null;vfx.spark=null;leaving=false;const hc=$('hcard');hc.classList.remove('vfx-out');close();$('hcGo').disabled=false;
  try{amb.start()}catch(e){}vfxPoke();
  if(scrOn&&!scrRM()){$('hub').classList.remove('vfx-leave');await scrBlack(0,B.out,SCR_T.ease.out)}else{$('hub').classList.add('vfx-cut');$('hub').classList.remove('vfx-leave');scrBlack(0,0);setTimeout(()=>$('hub').classList.remove('vfx-cut'),60)}}
{const bar=document.createElement('div');bar.id='vfxBar';bar.innerHTML='<button data-v="0">Avant</button><button data-v="1" class="on">Après</button>';
  bar.addEventListener('click',e=>{const v=e.target.dataset.v;if(v==null)return;e.stopPropagation();scrOn=v==='1';bar.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===v))});
  bar.addEventListener('pointerdown',e=>e.stopPropagation());document.body.appendChild(bar)}
