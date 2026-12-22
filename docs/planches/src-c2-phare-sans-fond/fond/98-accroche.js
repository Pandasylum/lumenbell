/* ---------- accroche : Avant = le jeu, Après = la planche ---------- */
(()=>{const w=(o,k,f)=>{const a=o[k];o[k]=function(...x){return PL.on()?f(...x):a.apply(o,x)}};
if(PL.RECIFS){w(DEC.RECIFS,'decor',(c,t)=>PL.RECIFS.decor(c,t))}
if(PL.CALE){for(const k of['fond','vie','haut','sol','avant','vieAvant'])w(DEC.CALE,k,(c,t)=>PL.CALE[k](c,t))}
if(DEC.SALLE2){for(const k of['fond','vie','sol','avant','vieAvant'])w(DEC.SALLE,k,(c,t)=>DEC.SALLE2[k](c,t))}
if(PL.cine){for(const k of['intro','outro'])w(CDA,k,(i,t)=>PL.cine(k,i,t));const f=CDA.free;CDA.free=()=>{f();PL.cineFree()}}
})();
