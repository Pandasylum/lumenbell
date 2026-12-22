/* page du jeu dans la planche : mémoire factice (chapitres finis), et conduite jusqu'à l'écran demandé */
window.__pl=1;window.__hub=1;
{const M={};for(const n of[1,2,3])for(const k of['intro','end','outro'])M['lb-ch'+n+'-'+k]='1';M['lb-lang']='fr';
 const S={getItem:k=>k in M?M[k]:null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>{delete M[k]},key:i=>Object.keys(M)[i]||null,clear(){},get length(){return Object.keys(M).length}};
 try{Object.defineProperty(window,'localStorage',{configurable:true,value:S})}catch(e){}}
window.__va=(v,fin)=>{const q=s=>document.querySelector(s),vu=e=>e&&!e.hidden;let n=0,calme=0,ph=0;const t=setInterval(()=>{if(++n>160){clearInterval(t);fin&&fin();return}
 const m=q('#menu');if(!m||!q('#mphM'))return;
 if(v==='menu'){clearInterval(t);fin&&fin();return}
 if(v==='epreuve'){q('#mphM [data-diff=trial]').click();clearInterval(t);fin&&fin();return}
 if(vu(m)){q('#mphM [data-diff=normal]').click();return}
 const c=q('#cine');if(vu(c)){calme=0;q('#cineSkip').click();return}
 if(ph!==+v){ph=+v;calme=0;if(ph>1){q('#phases button[data-ph="'+ph+'"]').click();return}}
 if(vu(q('#ov'))){calme=0;q('#go').click();return}
 if(++calme>8){clearInterval(t);fin&&fin()}},120)};
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#mHub')){e.stopImmediatePropagation();e.preventDefault()}},true);
