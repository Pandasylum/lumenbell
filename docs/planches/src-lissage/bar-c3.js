/* C3 : les égarés, le chef, la souche et le cerf. Après = LIS3.on. Le combat se joue (Normal), le Veilleur ne meurt pas, l'intro est passée. */
(function(){
  let keep=0;
  setInterval(()=>{try{if(S.mode==='intro'&&!keep)endIntro();else if(S.mode==='card'&&S.introCard&&!S.cleared)beginPlay();if(S.mode==='play')S.hp=S.hpMax}catch(e){}},120);
  const enJeu=n=>{keep=0;try{LB.menu.hide();LB.pause.hide();hideCard()}catch(e){}if(n===1)startRun('normal',true);else enterPhase(n,{first:true});try{endIntro()}catch(e){}beginPlay()};
  PL_LIS.mk([['Les égarés',()=>enJeu(1),[66,52]],['Le chef',()=>enJeu(2),[70,42]],['La souche',()=>enJeu(3),[64,48]],['Sortie de terre',()=>{keep=1;try{LB.menu.hide();LB.pause.hide();hideCard()}catch(e){}enterPhase(3,{first:true});S.sps[0].st=gt-8.1;S.cineT0=gt-8.1},[64,56]],['Le cerf',()=>{enJeu(3);S.wd={crown:1,armR:1};startPart2();beginPlay()},[64,42]]],
    on=>{window.LIS3.on=on;window.LIS3.rs()},'C3 · v5',{el:()=>document.getElementById('c')});
})();
