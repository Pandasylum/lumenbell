/* ---------- la marche des Frères (corrections de Kevin, 23 déc. : docs/decisions/2026-12-23-c4-combat-p1-p3.md) ----------
   Un Frère ne recule jamais : s'il doit aller loin devant, il se retourne, marche, puis refait face, une seule fois. Le premier de la file ne bouge pas. La boule et le mur se sautent avant le contact. */
const RET=(()=>{const RT=P1T.marche;
const e3=v=>{v=cl(v);return v*v*(3-2*v)};
const o={
 tourne(b,vers,dt){b.va=cl((b.va||0)+(vers?1:-1)*dt/RT.demi)},
 /* le pas permis à cette image, vers sa place ; en attente, il s'écarte d'un seul trait, plus loin que nécessaire (marge) : si la suite change, il n'a jamais à repartir ; il s'avance, de face, quand son tour vient */
 pas(b,d,dt){const F=S.f,r=F.file.indexOf(b),att=b.role==='seul'&&(r>0||r===0&&F.cur&&gt<F.cur.fin-RT.avance),M=att?RT.marge:0,droite=d>RT.court||b.vd&&d>2-M;b.vd=droite;o.tourne(b,droite,dt);
  if(droite)return b.va>.6?Math.max(0,Math.min(d+M,Math.min(RT.vite,(d+M)*6+24)*dt*e3((b.va-.5)*2))):0;if(d>0)return Math.min(d,9*dt);return (b.va||0)>.35||att&&d>-M-60?0:Math.min(P1T.frere.court,Math.abs(d)*1.6+4)*dt},
 barre(b,B,dt){const t=B.p0==null?-1:gt-B.p0-B.k*.2;o.tourne(b,t>-.2&&t<1.55&&B.z>b.u+4,dt)},
 /* début du combat : le premier ne bouge pas, il est déjà à bonne distance ; c'est le Veilleur qui se remet en marche un peu plus tard. Les autres s'écartent une seule fois, comptés depuis ce départ */
 depart(le,neuve){const F=S.f,b=F.file[0];if(le||neuve||!b){allure(1,.8);return}const m0=F.m.slice(),R=combo(rangDe(F.rang),derriere()).fin+.05+P1T.vide+1.5,t=gt+RT.calme;let d=0;for(;d<5;d+=.05){F.m=m0.slice();F.m.push({t0:gt+d,d:.8,b:1});if(camA(t+R)+VX+P1T.passe<=b.u)break}F.base-=P1T.v*d;b.pose=1},
 yaw:b=>Math.max(b.yaw,e3(b.va||0)),
 /* le premier de la file est à son poste, tourné vers lui : le combo peut partir */
pret(){const F=S.f,b=F.file[0];if(!b||b.role!=='seul')return true;if(b.vd||b.va>.05)return false;const R=combo(rangDe(F.rang),derriere()).fin+.05+P1T.vide+1.5,vaut=t=>camA(t+R)+VX+P1T.passe,m=vaut(gt)-b.u;if(m<=RT.court*2)return true;
   b.uT=vaut(gt+m/(RT.vite-P1T.v)+RT.demi*2+.15);return false},
 /* boule : tassée sur place, sous ses mains, puis poussée ; elle prend de la vitesse et passe d'un trait sous le bond */
 rayon(q,T){const G=q.big?RT.grosse:RT.gros,tr=q.th-P1T.roule;return T<tr?lerp(G[0],G[1],e3((T-(tr-RT.forme))/(RT.forme-.2)))*cl((T-(tr-RT.forme))/.2):lerp(G[1],G[2],cl((T-tr)/P1T.roule))},
 bouge(T,q,L){const D=P1T.roule,s=(T-q.th+D)/D,p=Math.max(1.4,RT.passe[q.big?1:0]*D/Math.max(40,L));if(s<=0)return 0;const m=Math.min(T-q.th,1.5);return s<1?Math.pow(s,p):1+p/D*(m-m*m/3)}};
return o})();
