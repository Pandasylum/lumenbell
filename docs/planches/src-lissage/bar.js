/* Planche « personnages d'une seule pièce » : bandeau commun (dans l'IIFE du chapitre). Rien de cela ne va dans le jeu.
   PL_LIS.mk(phases, set, ver) : Avant = le jeu d'aujourd'hui, Après = la proposition (bascule libre à tout moment) ; Loupe = grossit le boss ;
   Ralenti, Figer ; le Veilleur ne meurt pas. */
const PL_LIS={mk(PH,set,ver,loupe){
  let k=1,kOld=1,frozen=false,ap=true,zoom=false,cur=0;
  const raf=window.requestAnimationFrame.bind(window);let r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n};
  try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}
  const bar=document.createElement('div');bar.id='plBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="z">Loupe</button><button data-m="r">Ralenti ×½</button><button data-m="f">Figer</button><button data-m="x">Masquer</button><span>'+ver+'</span></div><div>'+PH.map((p,i)=>'<button data-p="'+i+'">'+p[0]+'</button>').join('')+'</div>';
  const st=document.createElement('style');st.textContent='#plBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.94;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#plBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#plBar span{color:#99a;padding:0 6px}#plBar button{font:inherit;padding:8px 10px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#plBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#plBar.min div:not(:first-child),#plBar.min button:not([data-m=x]),#plBar.min span{display:none}#skip{display:none!important}';
  document.head.appendChild(st);document.body.appendChild(bar);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const zoomOn=()=>{const c=loupe&&loupe.el?loupe.el():null;if(!c)return;const o=(PH[cur]&&PH[cur][2])||[72,52];c.style.transformOrigin=o[0]+'% '+o[1]+'%';c.style.transform=zoom?'scale(1.9)':'';const p=c.parentElement;if(p)p.style.overflow=zoom?'hidden':''};
  const setAB=b=>{ap=b;set(b);for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();const m=b.dataset.m;
    if(b.dataset.p!=null){cur=+b.dataset.p;for(const x of bar.querySelectorAll('[data-p]'))x.classList.toggle('on',x===b);try{PH[cur][1]()}catch(er){console.log('PL',er)}zoomOn()}
    else if(m==='z'){zoom=!zoom;b.classList.toggle('on',zoom);zoomOn()}
    else if(m==='r'){b.classList.toggle('on');kOld=b.classList.contains('on')?.5:1;if(!frozen)setK(kOld)}
    else if(m==='f'){frozen=!frozen;b.classList.toggle('on',frozen);setK(frozen?0:kOld)}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else setAB(m==='b')});
  setAB(true);
  window.__pl={go:i=>bar.querySelectorAll('[data-p]')[i].click(),set:setAB,zoom:v=>{zoom=v;zoomOn()}};
  setTimeout(()=>bar.querySelector('[data-p]').click(),600);
}};
