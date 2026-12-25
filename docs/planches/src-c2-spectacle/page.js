/* Planche : choix de la scène, avant / après, barre des temps (même bandeau que c5-p1-sorts.html). Rien de ce fichier ne va dans le jeu. */
(()=>{
const css=document.createElement('style');css.textContent=`
body{margin:0!important;background:#121318!important;overflow:hidden!important}
body>*:not(#plb):not(.wrap):not(script){display:none!important}
.wrap{padding:0!important;margin:0!important;max-width:none!important;display:block!important}.wrap>*:not(.stage){display:none!important}
#stage{position:fixed!important;left:50%!important;top:0!important;transform:translateX(-50%);width:min(100vw,calc((100dvh - var(--pb,150px))*1.7778))!important;height:min(calc(100dvh - var(--pb,150px)),56.25vw)!important;max-width:none!important;max-height:none!important;margin:0!important;border:0!important;border-radius:0!important;overflow:hidden;display:flex!important;align-items:center;justify-content:center;visibility:visible!important}
#stage>*:not(#c){display:none!important}
#plb{position:fixed;left:0;right:0;bottom:0;z-index:99;background:#121318;color:#eeebe6;font:16px/1.3 "Alegreya Sans",system-ui,sans-serif;padding:0 14px 8px;max-height:60vh;overflow:auto}
#plb .r{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;align-items:center}
#plb button,#plb select{background:#23262e;color:#eeebe6;border:1px solid #3b3f49;border-radius:4px;padding:6px 14px;font:inherit;min-height:40px;cursor:pointer}#plb select{max-width:100%;border-color:#7d828c}#plb button.on{background:#4a4f59;border-color:#c9ced3}#plb :is(button,select):focus-visible{outline:2px solid #c9ced3;outline-offset:2px}
#ptl{height:24px;display:flex;align-items:center;cursor:pointer;touch-action:none}#ptl div{position:relative;height:6px;background:#23262e;width:100%}#ptl i{display:block;height:100%;background:#c9ced3;width:0}#ptl s{position:absolute;top:-3px;height:12px;min-width:3px;background:#7d828c}#ptl s.o{background:#ffd58a}
#pge{min-height:30px}#pge span{border:1px solid #3b3f49;border-radius:14px;padding:3px 11px;color:#a9abb0;cursor:pointer}#pge span.on{background:#c9ced3;border-color:#c9ced3;color:#121318}#pge span.o{border-color:#7a6232;color:#ffd58a}#pge span.o.on{background:#ffd58a;color:#2a1c08}
#ptps{color:#a9abb0;margin-left:auto;font-variant-numeric:tabular-nums}
@media(max-height:520px){#plb{font-size:13px;padding:0 10px 4px}#pge{min-height:0;flex-wrap:nowrap!important;overflow-x:auto}#pge span{padding:1px 8px;white-space:nowrap}#plb button,#plb select{min-height:36px;padding:3px 10px}#ptl{height:20px}#plb .r{margin-top:4px}}`;
document.head.appendChild(css);
/* la planche est muette */
MUSIC.fx=()=>{};
const L=X2S.L,el=document.createElement('div');el.id='plb';el.innerHTML='<div id="ptl"><div><i></i></div></div><div class="r" id="pge"></div><div class="r"><select aria-label="Scène">'+L.map((l,i)=>`<option value="${i}">${l.nom}</option>`).join('')+'</select><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="p">Pause</button><button data-m="l">Ralenti</button><span id="ptps"></span></div>';document.body.appendChild(el);
const q=s=>el.querySelector(s);let C=L[0],t=0,vit=1,stop=false,last=0,G=[];
const nb=v=>v.toFixed(1).replace('.',',')+' s';
const dessine=()=>{X2S.va(C.id,t);q('#ptl i').style.width=t/C.len*100+'%';q('#ptps').textContent=nb(t)+' / '+nb(C.len);G.forEach(g=>g[4].classList.toggle('on',t>=g[0]&&t<g[1]))};
const bandeau=()=>{G=(X2.on?C.g:C.a).map(g=>g.slice());q('#pge').innerHTML='';const d=q('#ptl div');d.querySelectorAll('s').forEach(e=>e.remove());G.forEach(g=>{const s=document.createElement('span');s.textContent=g[2];if(g[3])s.className='o';s.onclick=()=>{t=g[0];dessine()};q('#pge').appendChild(s);g[3]=g[3]||0;g[4]=s;const m=document.createElement('s');if(g[3])m.className='o';m.style.left=g[0]/C.len*100+'%';m.style.width=(g[1]-g[0])/C.len*100-.2+'%';d.appendChild(m)});taille()};
let hb=0;const taille=()=>{hb=el.offsetHeight;document.documentElement.style.setProperty('--pb',hb+'px');requestAnimationFrame(()=>{dispatchEvent(new Event('resize'));try{fitMain()}catch(e){}dessine()})};
const repart=()=>{t=0;X2S.raz();bandeau()};
q('select').onchange=e=>{C=L[+e.target.value];repart()};
el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const m=b.dataset.m;if(m==='a'||m==='b'){X2.on=m==='b';q('[data-m=a]').classList.toggle('on',!X2.on);q('[data-m=b]').classList.toggle('on',X2.on);repart()}
  else if(m==='p'){stop=!stop;b.classList.toggle('on',stop)}else if(m==='l'){vit=vit===1?.3:1;b.classList.toggle('on',vit!==1)}});
/* glisser sur la barre : une image par rafraîchissement au plus */
{let tir=false,du=null;const va=e=>{const r=q('#ptl').getBoundingClientRect(),v=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*C.len;if(du==null)requestAnimationFrame(()=>{t=du;du=null;dessine()});du=v};q('#ptl').onpointerdown=e=>{tir=true;q('#ptl').setPointerCapture(e.pointerId);va(e)};q('#ptl').onpointermove=e=>{if(tir)va(e)};q('#ptl').onpointerup=q('#ptl').onpointercancel=()=>{tir=false}}
document.addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('#plb'))return;e.stopImmediatePropagation();if(e.key===' '){e.preventDefault();q('[data-m=p]').click()}},true);
hideMenu();bandeau();addEventListener('load',taille);if(document.fonts)document.fonts.ready.then(taille);
addEventListener('resize',()=>{if(el.offsetHeight!==hb)taille()});
window.__pl={va:(id,x,on)=>{stop=true;if(on!=null&&on!==X2.on){X2.on=on;X2S.raz()}X2S.va(id,x)},etat:()=>X2S.etat(),t:()=>t,ev:s=>eval(s)};
LB.loop.add(now=>{const dt=Math.min(.05,(now-last)/1000||0);last=now;if(stop)return;t+=dt*vit;if(t>C.len){t=0;if(!C.film)X2S.raz()}dessine()});
})();
