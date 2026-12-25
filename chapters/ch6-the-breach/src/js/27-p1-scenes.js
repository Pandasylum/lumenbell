const SCENES6={1(c,t){C6.rendre(c,S.f.p||plan('repos',0),hor(),gt+3)}};
function avanceS(){const e=gt-S.t0;
  if(S.mode==='intro'){if(S.d.trial||e>=TPS.entree)carteEntree();return}
  if(S.mode==='dead'){if(e>=TPS.mort)carteDefaite();return}
  if(S.mode==='ko'&&e>=TPS.ko)cartePhase()}
