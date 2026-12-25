/* page du jeu dans la planche : mémoire factice (chapitres finis, progression choisie), et conduite jusqu'à l'écran demandé */
window.__pl=1;
{const M={};for(const n of[1,2,3,4])for(const k of['intro','end','outro','lecon'])M['lb-ch'+n+'-'+k]='1';M['lb-lang']='fr';
 for(const n of[1,2,3,4])for(const p of[1,2,3])for(const s of['in','out'])M['lb-ch'+n+'-cine-p'+p+s]=M['lb-ch'+n+'-cine-'+p+s]='1';
 const S={getItem:k=>k in M?M[k]:null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>{delete M[k]},key:i=>Object.keys(M)[i]||null,clear(){},get length(){return Object.keys(M).length}};
 try{Object.defineProperty(window,'localStorage',{configurable:true,value:S})}catch(e){}}
window.__va=(v,fin)=>{const q=s=>document.querySelector(s),vu=e=>e&&!e.hidden;let n=0,calme=0,parti=0;const t=setInterval(()=>{const stop=()=>{clearInterval(t);fin&&fin()};if(++n>160)return stop();
 const m=q('#menu');if(!m||!q('#mphM'))return;
 if(v==='menu')return stop();
 if(v==='phases'){q('#mphM [data-diff=normal]').click();return stop()}
 if(v==='reglages'){q('#mGear').click();return stop()}
 if(v==='epreuve'){q('#mphM [data-diff=trial]').click();return stop()}
 if(!parti){parti=1;if(window.__lance)__lance(1);else q('#mphM [data-diff=normal]').click();return}
 const c=q('#cine'),s=q('#skip');if(vu(c)){calme=0;q('#cineSkip').click();return}
 if(vu(s)){calme=0;s.click();return}
 if(vu(q('#ov'))){calme=0;q('#go').click();return}
 if(document.documentElement.classList.contains('lb-scene')){calme=0;return}
 if(++calme>5){if(v==='pause')q('#menuBtn').click();stop()}},120)};
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#mHub')){e.stopImmediatePropagation();e.preventDefault()}},true);
