/* C1 : le Colosse. Après = COLOSSE.LIS.on (pièces sans liseré propre, un seul liseré sur la silhouette). */
(function(){
  try{stopsPf=()=>true}catch(e){}
  let run=0;const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  setInterval(()=>{try{const s=R||Q||G;if(!s||s.mode!=='play')return;if(s.php<DIFF.hp)s.php=DIFF.hp}catch(e){}},200);
  async function aller(n){const my=++run;try{applyDiff('normal')}catch(e){}RUN.on=false;try{hideMenu();paused=false}catch(e){}if(n===1){goPhase(1);await wait(.3);if(my!==run)return;try{start()}catch(e){}}else if(n===2)beginP2(true);else beginP3(true)}
  PL_LIS.mk([['Pont',()=>aller(1),[74,50]],['Fonderie',()=>aller(2),[72,48]],['Clocher',()=>aller(3),[70,52]]],
    on=>{COLOSSE.LIS.on=on;COLOSSE.rebuild()},'C1 · v1',{el:()=>document.getElementById('c')});
})();
