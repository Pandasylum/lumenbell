/* ---------- LB.vortex : le vortex du « tenir puis relâcher », commun (né au Chapitre III, planche docs/planches/c3-vortex-da.html ; sorti du chapitre au code du C4) ----------
   LB.vortex.make({rim, flamme}) : les pièces à la teinte du chapitre. rim(a) = liseré de lune ; flamme(c, x, y, w, h, l, ph, a) = sa langue de feu (matière flame seulement).
   Rend {NOY, noyau, noyauDessus, rndS, charge}. NOY.t[matière] = 4 tons, NOY.sh[matière] = forme : un chapitre ajoute les siennes à SA copie.
   charge(c, t, o) : la charge entière. Les éléments partent un à un de leur source, tournent et se rangent dans la boule, qui grossit avec ce qu'elle a pris (jamais d'un coup) ; pleine, elle tremble.
     o = {t0 début, tp boule pleine, tr relâchée (1e9 tant que l'on tient), C centre, src(i, h, w) départ de l'élément, seed, mat, R rayon plein, puce(c, x, y, angle, taille), sillage couleur, eclate(c, d) après le relâcher} */
LB.vortex={make(op){const rim=(op&&op.rim)||(a=>'rgba(230,236,240,'+a+')'),flamme=(op&&op.flamme)||(()=>{}),TAU=Math.PI*2;
function rndS(s){return()=>(s=(s*16807)%2147483647)/2147483647}
/* noyau du vortex (planche docs/planches/c3-vortex-da.html, 21 déc. 2026) : la petite masse que forment les éléments happés, rendue comme le C1 :
   4 tons à plat (ombre, masse, côté lanterne, touches), coups de pinceau clippés, liseré de lune côté lanterne, ombre posée au sol ; ni halo ni dégradé.
   Une forme par matière du sort : feuilles serrées, pelote de brins, nœud de flammes, bouton de pétales, motte (le reste). NOY.t = tons, NOY.r = rayons (px). */
const NOY={r:{p1:11,p3:13},spin:.9,
  t:{leaf:['#241a0e','#4f3618','#7a5a28','#c9a050'],fibre:['#16200c','#2e4418','#4f6b26','#9cb45a'],flame:['#7a2a0c','#c9701c','#ffae2a','#ffe08a'],
     petal:['#5a4a20','#a89048','#dcc880','#f4ecc0'],thorn:['#1a1a0c','#3a3320','#8f8662','#c9bd94'],bark:['#1e160c','#3a2b19','#5a4a2c','#8a7a4c'],
     gust:['#2a1f10','#4a3418','#7a5424','#b8a070'],dust:['#2e261a','#4a3e2a','#6e6248','#a89a74'],fly:['#1a2410','#34441c','#5a6e2c','#ebfaaa'],spore:['#2a2418','#4a4230','#7a6e50','#c8bc94']},
  sh:{leaf:'leaf',gust:'leaf',fibre:'fibre',flame:'flame',petal:'petal'}};
function noyau(c,m,x,y,r,o){if(!(r>1))return;o=o||{};const t=NOY.t[m]||NOY.t.dust,sh=NOY.sh[m]||'motte',q=rndS(((o.seed|0)%997)+11),sp=(o.time||0)*NOY.spin,al=o.al==null?1:o.al;
  c.save();c.globalAlpha*=al;
  if(o.gy!=null){const h=Math.max(0,o.gy-y);c.fillStyle='rgba(8,12,8,.26)';c.beginPath();c.ellipse(x+h*.08,o.gy,r*(1.1-Math.min(.5,h/400)),r*.22,0,0,TAU);c.fill()}   /* assise : l'ombre posée au sol */
  if(sh==='flame'){/* nœud de flammes : trois langues qui tournent autour d'un cœur de braise mat */
    c.fillStyle=t[0];c.beginPath();c.ellipse(x,y+r*.35,r*.62,r*.42,0,0,TAU);c.fill();
    for(let k=0;k<3;k++){const a=sp*2+k*2.1,dx=Math.cos(a)*r*.38,bk=Math.sin(a)<0;if(bk)flamme(c,x+dx,y+r*.55,r*.55,r*(1.7+.25*Math.sin(sp*7+k)),dx*.25,sp*9+k,.85)}
    for(let k=0;k<3;k++){const a=sp*2+k*2.1,dx=Math.cos(a)*r*.38,bk=Math.sin(a)<0;if(!bk)flamme(c,x+dx,y+r*.55,r*.72,r*(2+.3*Math.sin(sp*7+k)),dx*.25,sp*9+k,1)}
    c.restore();return}
  /* silhouette : lobes (feuilles en pointe, pétales ronds, motte bosselée) */
  const L=sh==='petal'?5:sh==='leaf'?7:8,pth=new Path2D();
  for(let i=0;i<=L;i++){const a=sp+i*TAU/L,a1=a-TAU/L,rr=r*(sh==='motte'?.9+.2*((i*.618)%1):1),pk=sh==='leaf'?1.22:sh==='petal'?1.12:1.06,
      ax=x+Math.cos(a)*rr,ay=y+Math.sin(a)*rr*.94;
    if(!i){pth.moveTo(ax,ay);continue}const am=(a+a1)/2,px=x+Math.cos(am)*rr*pk,py=y+Math.sin(am)*rr*pk*.94;
    if(sh==='leaf'){pth.lineTo(px,py);pth.lineTo(ax,ay)}else pth.quadraticCurveTo(px,py,ax,ay)}
  pth.closePath();
  c.fillStyle=t[1];c.fill(pth);c.save();c.clip(pth);
  c.fillStyle=t[0];c.beginPath();c.arc(x+r*.42,y+r*.48,r*.95,0,TAU);c.fill();          /* ombre, à l'opposé de la lanterne */
  c.fillStyle=t[2];c.beginPath();c.arc(x-r*.48,y-r*.42,r*.6,0,TAU);c.fill();           /* côté lanterne */
  c.lineCap='round';for(let k=0;k<6;k++){const a=sp*1.3+k*1.05+q()*.4,d=r*(.25+q()*.55);c.strokeStyle=k%3?t[0]:t[2];c.globalAlpha=.45;c.lineWidth=Math.max(1,r*.14);
    c.beginPath();c.arc(x,y,d,a,a+.7+q()*.5);c.stroke()}                                /* coups de pinceau qui tournent avec la masse */
  c.globalAlpha=1;
  if(sh==='petal'){c.strokeStyle=t[0];c.lineWidth=1;for(let i=0;i<5;i++){const a=sp+i*TAU/5+.63;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1);c.stroke()}
    c.fillStyle=t[3];c.beginPath();c.arc(x-r*.12,y-r*.1,r*.22,0,TAU);c.fill()}
  if(sh==='leaf'){c.strokeStyle=t[0];c.lineWidth=1;for(let i=0;i<L;i++){const a=sp+i*TAU/L+TAU/L/2;c.beginPath();c.moveTo(x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3);c.lineTo(x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1);c.stroke()}}
  c.fillStyle=t[3];for(let k=0;k<3;k++){const a=-2.3+k*.45+q()*.2,d=r*(.45+q()*.3);c.beginPath();c.ellipse(x+Math.cos(a)*d,y+Math.sin(a)*d,r*.16,r*.07,a+1.6,0,TAU);c.fill()}   /* touches */
  c.restore();
  if(sh==='fibre'){c.lineCap='round';for(let k=0;k<3;k++){const a=sp*1.6+k*1.05;c.save();c.translate(x,y);c.rotate(a);c.strokeStyle=t[0];c.lineWidth=2.4;c.beginPath();c.ellipse(0,0,r*1.08,r*.42,0,Math.PI*1.05,Math.PI*1.95);c.stroke();
    c.strokeStyle=t[3];c.lineWidth=1;c.stroke();c.restore()}}                              /* brins enroulés par-dessus : la pelote */
  c.strokeStyle=rim(.75);c.lineWidth=1.3;c.beginPath();c.arc(x,y,r*(sh==='leaf'?1.02:1),Math.PI*.78,Math.PI*1.55);c.stroke();   /* liseré de lune */
  c.restore()}
/* par-dessus les éléments rangés dans la boule (Kevin, 21 déc. : la boule se lit faite des éléments eux-mêmes) : liseré de lune et, pleine, les fentes */
function noyauDessus(c,m,x,y,r,cr,seed){if(!(r>1))return;const t=NOY.t[m]||NOY.t.dust;c.save();
  if((NOY.sh[m]||'')!=='flame'){c.strokeStyle=rim(.75);c.lineWidth=1.3;c.beginPath();c.arc(x,y,r*1.04,Math.PI*.78,Math.PI*1.55);c.stroke()}
  if(cr>0){c.strokeStyle=t[3];c.lineWidth=1.2;c.lineCap='round';const z=rndS(((seed|0)%991)+5);   /* pleine : la masse se fend, prête à éclater */
    for(let k=0;k<5;k++){let a=k*1.26+z()*.5,px=x+Math.cos(a)*r*.12,py=y+Math.sin(a)*r*.12;c.beginPath();c.moveTo(px,py);for(let s=0;s<3;s++){a+=(z()-.5)*.9;const Ln=r*.36*cr;px+=Math.cos(a)*Ln;py+=Math.sin(a)*Ln;c.lineTo(px,py)}c.stroke()}}
  c.restore()}
const CHARGE_T={n:16,bas:10,etale:.62,trajet:.36,tour:5.2,fin:.45};   /* éléments (moins en mémoire basse), part de la charge où ils partent, durée d'un trajet (part), tours (rad/s), durée après le relâcher (s) */
function charge(c,t,o){const Z=CHARGE_T,{t0,tp,tr,C,src,seed}=o,mat=o.mat||'dust',R=o.R||15;if(t<t0||t>tr+Z.fin)return;if(t>=tr){if(o.eclate)o.eclate(c,t-tr);return}
  const cl=x=>x<0?0:x>1?1:x,ez=u=>{u=cl(u);return u<.5?(2*u*u):1-Math.pow(-2*u+2,2)/2},lp=(a,b,u)=>a+(b-a)*u,N=LB.lowMem?Z.bas:Z.n,pl=t>=tp,X=C[0]+(pl?Math.sin(t*70)*2:0),Y=C[1]+(pl?Math.cos(t*83)*1.6:0),r=R*(.25+.75*ez((t-t0)/(tp-t0)));
  const el=devant=>{const z=rndS(seed+5);for(let i=0;i<N;i++){const a0=z()*TAU,h=z(),w=z(),b=t0+(tp-t0)*(.02+Z.etale*i/N),u=cl((t-b)/((tp-t0)*Z.trajet));if(u<=0)continue;
    const e=u*u*(3-2*u),s=src(i,h,w),Rd=(70+40*h)*(1-e)+r*.82,an=a0+t*Z.tour+(1-e)*2.4,m=cl(u*2.2);if((Math.sin(an)>0)!==devant)continue;
    if(o.sillage&&m>=1&&e<.97)LB.fx.virgule(c,X,Y,Rd,Rd*.8,an-.9,an,2.6*(1-e)+.8,o.sillage);o.puce(c,lp(s[0],X+Math.cos(an)*Rd,ez(m)),lp(s[1],Y+Math.sin(an)*Rd*.8,ez(m)),an+1.6,.3+.2*w)}};
  el(false);noyau(c,mat,X,Y,r,{seed,time:t});el(true);noyauDessus(c,mat,X,Y,r,pl?cl((t-tp)/.3):0,seed)}
return{NOY,noyau,noyauDessus,rndS,charge}}};
