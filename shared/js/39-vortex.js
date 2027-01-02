/* ---------- LB.vortex : le vortex du « tenir puis relâcher », commun (né au Chapitre III, planche docs/planches/c3-vortex-da.html ; sorti du chapitre au code du C4) ----------
   LB.vortex.make() : les pièces du chapitre ; la boule elle-même est la matière commune (LB.matiere.boule).
   Rend {NOY, noyau, noyauDessus, rndS, charge}. NOY.t[matière] = 4 tons, du sombre au clair : un chapitre ajoute les siennes à SA copie.
   charge(c, t, o) : la charge entière. Les éléments partent un à un de leur source, tournent et se rangent dans la boule, qui grossit avec ce qu'elle a pris (jamais d'un coup) ; pleine, elle tremble.
     o = {t0 début, tp boule pleine, tr relâchée (1e9 tant que l'on tient), C centre, src(i, h, w) départ de l'élément, seed, mat, R rayon plein, puce(c, x, y, angle, taille), sillage couleur, eclate(c, d) après le relâcher} */
LB.vortex={make(){const TAU=Math.PI*2;
function rndS(s){return()=>(s=(s*16807)%2147483647)/2147483647}
/* noyau du vortex : la petite masse que forment les éléments happés, au ton de la matière du sort, et son ombre au sol. NOY.t = tons, NOY.r = rayons (px). */
const NOY={r:{p1:11,p3:13},spin:.9,feu:{flame:1,feu:1},   /* feu : les matières qui brûlent dans la boule */
  t:{seve:['#1d2c10','#3f611d','#76a32c','#d9ee7e'],brume:['#26342f','#4d625a','#86998c','#d9e2cf'],leaf:['#241a0e','#4f3618','#7a5a28','#c9a050'],fibre:['#16200c','#2e4418','#4f6b26','#9cb45a'],flame:['#7a2a0c','#c9701c','#ffae2a','#ffe08a'],
     petal:['#5a4a20','#a89048','#dcc880','#f4ecc0'],thorn:['#1a1a0c','#3a3320','#8f8662','#c9bd94'],bark:['#1e160c','#3a2b19','#5a4a2c','#8a7a4c'],
     gust:['#2a1f10','#4a3418','#7a5424','#b8a070'],dust:['#2e261a','#4a3e2a','#6e6248','#a89a74'],fly:['#1a2410','#34441c','#5a6e2c','#ebfaaa'],spore:['#2a2418','#4a4230','#7a6e50','#c8bc94']}};
let tps=0;const rampe=m=>m==='flame'||m==='feu'?'feu':LB.matiere.rampe(NOY.t[m]||NOY.t.dust);
function noyau(c,m,x,y,r,o){if(!(r>1))return;o=o||{};const g=c.globalAlpha;tps=o.time||0;c.globalAlpha=g*(o.al==null?1:o.al);
  if(o.gy!=null){/* son ombre au sol */const h=Math.max(0,o.gy-y);c.fillStyle='rgba(8,12,8,.26)';c.beginPath();c.ellipse(x+h*.08,o.gy,r*(1.1-Math.min(.5,h/400)),r*.22,0,0,TAU);c.fill()}
  LB.matiere.boule(c,rampe(m),x,y,r,tps,Math.abs(o.seed|0)%60,NOY.feu[m]);c.globalAlpha=g}
/* par-dessus les éléments rangés dans la boule : ce qui tourne devant elle ; cr (0 à 1) : pleine, la lumière force entre les nappes */
function noyauDessus(c,m,x,y,r,cr,seed){if(r>1)LB.matiere.bouleDessus(c,rampe(m),x,y,r,tps,Math.abs(seed|0)%60,Math.min(1,Math.max(0,cr*1.4)),NOY.feu[m])}
const CHARGE_T={n:16,bas:10,etale:.62,trajet:.36,tour:5.2,fin:.45};   /* éléments (moins en mémoire basse), part de la charge où ils partent, durée d'un trajet (part), tours (rad/s), durée après le relâcher (s) */
function charge(c,t,o){const Z=CHARGE_T,{t0,tp,tr,C,src,seed}=o,mat=o.mat||'dust',R=o.R||15;if(t<t0||t>tr+Z.fin)return;if(t>=tr){if(o.eclate)o.eclate(c,t-tr);return}
  const cl=x=>x<0?0:x>1?1:x,ez=u=>{u=cl(u);return u<.5?(2*u*u):1-Math.pow(-2*u+2,2)/2},lp=(a,b,u)=>a+(b-a)*u,N=LB.lowMem?Z.bas:Z.n,pl=t>=tp,X=C[0]+(pl?Math.sin(t*70)*2:0),Y=C[1]+(pl?Math.cos(t*83)*1.6:0),r=R*(.25+.75*ez((t-t0)/(tp-t0)));
  const el=devant=>{const z=rndS(seed+5);for(let i=0;i<N;i++){const a0=z()*TAU,h=z(),w=z(),b=t0+(tp-t0)*(.02+Z.etale*i/N),u=cl((t-b)/((tp-t0)*Z.trajet));if(u<=0)continue;
    const e=u*u*(3-2*u),s=src(i,h,w),Rd=(70+40*h)*(1-e)+r*.82,an=a0+t*Z.tour+(1-e)*2.4,m=cl(u*2.2);if((Math.sin(an)>0)!==devant)continue;
    if(o.sillage&&m>=1&&e<.97)LB.fx.virgule(c,X,Y,Rd,Rd*.8,an-.9,an,2.6*(1-e)+.8,o.sillage);o.puce(c,lp(s[0],X+Math.cos(an)*Rd,ez(m)),lp(s[1],Y+Math.sin(an)*Rd*.8,ez(m)),an+1.6,.3+.2*w)}};
  el(false);noyau(c,mat,X,Y,r,{seed,time:t});el(true);noyauDessus(c,mat,X,Y,r,pl?cl((t-tp)/.3):0,seed)}
return{NOY,noyau,noyauDessus,rndS,charge}}};
