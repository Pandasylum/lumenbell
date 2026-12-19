/* Planche « sorts de décor » : bandeau en bas à gauche (dans l'IIFE du chapitre).
   Avant / Après / Ralenti : bascule libre en jouant. Chaque bouton de sort lance la phase si besoin, puis rejoue le sort en AVANT puis en APRÈS (garde automatique).
   « Tout comparer » enchaîne tous les sorts. Le combat reprend normalement à la fin. VD.cfg (fin de cN.js) dit comment entrer en phase et lancer chaque sort. */
(function(){
  const C=VD.cfg;try{LB.LOOP_T.capHz=1e9}catch(e){}
  const raf=window.requestAnimationFrame.bind(window);let k=1,r0=null,v0=0;
  window.requestAnimationFrame=cb=>raf(ts=>{if(r0===null){r0=ts;v0=ts}cb(v0+(ts-r0)*k)});
  const setK=n=>{const ts=performance.now();if(r0!==null){v0=v0+(ts-r0)*k;r0=ts}k=n};
  let garde=true;
  const bar=document.createElement('div');bar.id='vlBar';
  bar.innerHTML='<div><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="r">Ralenti ×¼</button><button data-m="g" class="on">Garde auto</button>'+(C.opts||[]).map(o=>'<button data-o="'+o[0]+'" class="on">'+o[1]+'</button>').join('')+'<button data-s="tout">Tout comparer</button><button data-m="x">Masquer</button></div>'+Object.keys(C.phases||{1:C.titre}).map(p=>'<div><span>'+(C.phases?C.titre+' · '+C.phases[p]:C.titre)+'</span>'+C.sorts.filter(x=>(x[4]||1)==p).map(x=>'<button data-s="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>').join('');
  const lab=document.createElement('div');lab.id='vlLab';lab.hidden=true;
  const st=document.createElement('style');st.textContent='#vlBar{position:fixed;left:6px;bottom:6px;z-index:99999;display:flex;flex-direction:column;gap:3px;opacity:.92;font:12px/1 system-ui,sans-serif;max-width:calc(100vw - 12px)}#vlBar div{display:flex;flex-wrap:wrap;gap:3px;align-items:center}#vlBar span{color:#cdd;background:#0b0d16cc;padding:7px 6px;border-radius:4px;min-width:128px}#vlBar button{font:inherit;padding:7px 9px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#vlBar button.on{background:#e8ecf8;color:#111;border-color:#fff}#vlBar button.run{background:#d9a23c;color:#111}#vlBar.min div:not(:first-child),#vlBar.min button:not([data-m=x]){display:none}#vlLab{position:fixed;left:50%;top:12%;transform:translateX(-50%);z-index:99999;font:700 26px/1.2 system-ui,sans-serif;letter-spacing:.1em;color:#fff2d0;background:#0b0d16cc;padding:10px 18px;border-radius:6px;pointer-events:none;text-align:center}#vlLab small{display:block;font-size:13px;letter-spacing:.04em;font-weight:500;opacity:.85;margin-top:4px}';
  document.head.appendChild(st);document.body.appendChild(bar);document.body.appendChild(lab);
  const stop=e=>e.stopPropagation();for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])bar.addEventListener(ev,stop);
  const setAB=b=>{VD.on=b;for(const x of bar.querySelectorAll('[data-m=a],[data-m=b]'))x.classList.toggle('on',(x.dataset.m==='b')===b)};
  const wait=s=>new Promise(r=>{const t0=performance.now(),f=()=>{if((performance.now()-t0)/1000*k>=s)r();else setTimeout(f,30)};f()});
  const dire=(a,b)=>{lab.innerHTML=a+(b?'<small>'+b+'</small>':'');lab.hidden=false};
  let run=0,ph=1;
  async function aller(my){if(!C.pret(ph))dire('…',C.phases?C.phases[ph]:C.titre);
    for(let i=0;i<80&&my===run&&!C.pret(ph);i++){try{C.pas(ph)}catch(e){}await wait(.35)}}
  async function calme(my,n){for(let i=0;i<n&&my===run&&C.pret(ph);i++){C.soin();if(C.calme())break;await wait(.1)}}
  async function passe(x,b,my){if(my!==run)return;ph=x[4]||1;
    await aller(my);if(my!==run)return;await calme(my,80);if(my!==run||!C.pret(ph))return;
    VD.run=true;VD.garde=x[3]!==false&&garde;setAB(b);dire(b?'APRÈS':'AVANT',x[1]);C.soin();C.tenir();await wait(.5);if(my!==run)return;
    C.soin();x[2]();await wait(1.2);await calme(my,160);C.tenir();await wait(.5)}
  async function comparer(list,btn){const my=++run;for(const x of bar.querySelectorAll('[data-s]'))x.classList.remove('run');btn.classList.add('run');
    for(const x of list){await passe(x,false,my);await passe(x,true,my)}
    if(my===run){VD.run=false;lab.hidden=true;btn.classList.remove('run');setAB(true);if(C.pret(ph)){C.soin();C.reprise()}}}
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.blur();
    if(b.dataset.s){const s=b.dataset.s;comparer(s==='tout'?C.sorts:C.sorts.filter(x=>x[0]===s),b);return}
    if(b.dataset.o){b.classList.toggle('on');VD[b.dataset.o]=b.classList.contains('on');return}
    const m=b.dataset.m;
    if(m==='r'){b.classList.toggle('on');setK(b.classList.contains('on')?.25:1)}
    else if(m==='g'){b.classList.toggle('on');garde=b.classList.contains('on');VD.garde=garde}
    else if(m==='x'){bar.classList.toggle('min');b.textContent=bar.classList.contains('min')?'Boutons':'Masquer'}
    else{if(VD.run){run++;VD.run=false;if(C.pret(ph))C.reprise()}lab.hidden=true;for(const x of bar.querySelectorAll('[data-s]'))x.classList.remove('run');setAB(m!=='a')}});
  window.__pl={C,setAB};
})();
