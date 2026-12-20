/* C2 : la Voix, l'Ancien de rouille, le Phare. Après = LIS2.on. Le combat se joue (Normal), le Veilleur ne meurt pas, les cinématiques sont passées. */
(function(){
  let run=0;
  setInterval(()=>{try{if(S.mode==='cine')endCine();else if(S.mode==='card'&&!S.still)beginPlay();if(S.mode==='play')S.hp=S.hpMax}catch(e){}},120);
  function aller(n){run++;try{S.paused=false;hideMenu()}catch(e){}startRun('normal',true);S.mode='x';jumpPhase(n)}
  PL_LIS.mk([['La Voix',()=>aller(1),[72,46]],["L'Ancien de rouille",()=>aller(2),[72,48]],['Le Phare',()=>aller(3),[70,46]]],
    on=>{LIS2.on=on;try{LIS2.set(on)}catch(e){}},'C2 · v1',{el:()=>document.getElementById('c')});
})();
