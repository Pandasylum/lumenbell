/* ---------- effects ---------- */
const FX={sparksMax:1500}; /* plafond d'étincelles vivantes (burst, dust, qBurst) : large, jamais atteint en jeu normal ; les tirages sont faits avant le test */
/* ---------- VFX des sorts et contres (lot 5 de la refonte VFX, planche docs/archive/planches/c1-sorts-vfx.html validée le 18 déc. 2026) ----------
   Réglages de dessin seulement, aucune durée de combat. La phase III fait foi pour les impacts (k3contact, 46-p3-boss.js).
   nuit : à l'impact la nuit se referme derrière les personnages (remplace le voile blanc plein écran) : opacité = éclair × k, plafonnée à max.
   blesse : coup reçu, la braise mord les bords de l'image (remplace le voile rouge plein écran). sol : étincelles posées (vie en s, glissade).
   coup : taille du contact d'un contre de la phase I (× le rayon de COL_H). cometes : contre du souffle (départ, écart, vol en s, arcs en px, longueur du ruban en part du trajet).
   fendu : souffle paré qui se fend en gerbes sur la garde (vie en s ; reste : durée des flammes laissées sur les dalles ; sol : x, y, demi-largeur, hauteur, vie de chacune).
   trainee : durée de la traînée d'une arme (s). sol2 : lumière de la lanterne sur les dalles, au repos et pendant le bloc. ferme : fissures qui se referment (s).
   boule : double crochet, les deux embrasements de la boule (instants en part de l'élan, largeur). rebond : accélération de la boule vers le visage. gueule : montée de la fissure du souffle enchaîné (s), gueuleK : sa taille ; boule.k : taille de l'embrasement (signaux accentués à la demande de Kevin). */
const VFX={nuit:{k:1.15,max:.62,rgb:'9,7,24'},blesse:{k:2.2,rgb:'120,10,22'},sol:{vie:[.5,.95],glisse:.15},
  coup:{k:1.3},cometes:{n:3,depart:.04,ecart:.06,vol:.26,arc:[-64,-26,-96],ruban:.62},fendu:{vie:.34,reste:1.3,sol:[[0,2,10,40,.75],[44,7,7,33,.84],[71,-3,9,26,.93],[118,5,8,19,1.02],[160,0,6,40,.75]]},sol2:{repos:.62,act:.85},ferme:{jet:.22,faille:.3},trainee:.12,
  boule:{temps:[.3,.78],larg:.2,prend:.18,r:37,queue:.15,langues:[[-1.25,44,15],[1.25,44,15],[-.62,66,19],[.62,66,19],[0,88,23]],tour:{cx:-78,dy:36,rx:44,ry:38,a0:1.2,a1:10.2,monte:.2,fin:.78,haut:[BX-172,126],arc:14}},rebond:1.8,gueule:.28,gueuleK:1.7,
  or:['#fffbea','#ffe9a0','#ffd66a','#f2b640','#d9a23c'],feu:['#ffe08a','#ff9a35','#d4501f','#8e2418']};
/* ---------- Pauses habitées et temps forts (décision du 19 déc. 2026, planche docs/planches/c1-dynamique.html) : dessin seul, aucune durée de combat ----------
   Entre deux attaques le Colosse fait quelque chose de son arme ou de son corps, et tout s'éteint en glissant (lisse, s) dès qu'il annonce un coup.
   chaine (pont) : la boule tourne autour du poing, balancement a0 puis a1 (rad) atteint en « monte » s, pulsation f.
   vol (Fonderie) : il plane en louvoyant (dx, dy px, pulsation f), vient vers le Veilleur (approche px en « monte » s), penche dans le virage (lean).
   garde (Clocher) : il se ramasse en « monte » s (drop px, plie, lean, ailes ws / wa, yeux), sans que ses pieds glissent.
   geyser (Clocher) : après le piétinement il garde le pied enfoncé et pousse la braise (tremble px), puis se redresse bras levés quand la colonne jaillit (avant, apres : s autour du geyser).
   cam : point visé par la caméra des temps forts (LB.fx.temps) : part du trajet Veilleur vers Colosse, hauteur au-dessus du sol. k : force d'ensemble (0 = comme avant). */
const DYN_T={k:1,chaine:{a0:.1,a1:.5,monte:1.1,f:3.4,lisse:.16},vol:{dx:42,dy:14,f:1.3,approche:-30,monte:.9,lean:.05,flap:.5,lisse:.16},
  garde:{drop:9,plie:.2,lean:-.06,ws:.08,wa:-.1,yeux:.4,monte:1.0,lisse:.18},geyser:{k:1,avant:.12,apres:.14,tenue:.42,tremble:1.6},cam:{vers:.7,haut:130}};
const DYN=(()=>{
  const T=DYN_T,sm=x=>{x=clamp01(x);return x*x*(3-2*x)},suit=(o,k,cible,dt,l)=>{o[k]+=(cible-o[k])*(1-Math.exp(-dt/l))};
  /* horloge d'un suiveur : nouvelle partie (autre état, ou horloge revenue en arrière) = remis à zéro */
  const pas=(o,S)=>{if(o.S!==S||S.time<o.lt){o.S=S;o.lt=S.time;o.k=0;o.av=0;return 0}const dt=Math.min(.05,S.time-o.lt);o.lt=S.time;return dt};
  const CH={S:null,lt:0,k:0,av:0,ph:0},VO={S:null,lt:0,k:0,av:0},GA={S:null,lt:0,k:0,av:0},CA={S:null,hp:0,rg:false},TF=LB.fx.temps();
  function chaine(pz,b){
    const C=T.chaine,dt=pas(CH,G),idle=b.s==='idle'&&G.mode==='play'&&!reduce;
    suit(CH,'k',idle?T.k*(C.a0+(C.a1-C.a0)*sm(b.t/C.monte)):0,dt,C.lisse);CH.ph+=dt*C.f;
    if(CH.k<.002||b.s==='dead')return pz;
    const an=CH.k*Math.sin(CH.ph),co=Math.cos(an),si=Math.sin(an),x=pz.tip[0]-pz.hand[0],y=pz.tip[1]-pz.hand[1];
    pz.tip=[pz.hand[0]+x*co-y*si,pz.hand[1]+x*si+y*co];return pz}
  function vol(P,b){
    const V=T.vol,dt=pas(VO,Q),idle=b.s==='idle'&&Q.mode==='play'&&!reduce;
    suit(VO,'k',idle?T.k:0,dt,V.lisse);suit(VO,'av',idle?T.k*sm(b.t/V.monte):0,dt,V.lisse);
    if(VO.k<.002)return P;
    const t=Q.time*V.f,k=VO.k;
    P.dx+=k*V.dx*Math.sin(t)+V.approche*VO.av;P.dy+=k*V.dy*Math.sin(2*t+.6);P.lean-=k*V.lean*Math.cos(t);P.flap+=V.flap*k;return P}
  function garde(o){
    const K=T.garde,b=R.boss,dt=pas(GA,R),idle=!R.atk&&b.s==='idle'&&R.mode==='play'&&!reduce;
    suit(GA,'k',idle?T.k*sm(b.t/K.monte):0,dt,K.lisse);
    const k=GA.k;if(k<.002||o.ported)return o;
    o.drop+=K.drop*k;o.plie+=K.plie*k;o.lean+=K.lean*k;o.ws*=1+K.ws*k;o.wa+=K.wa*k;o.yeux=Math.min(1,o.yeux+K.yeux*k);return o}
  /* temps forts : S = état de la phase (G, Q, R) ; le Colosse perd un PV = coup ; début d'un cri de rage = rage */
  function cam(S,ph){
    const bx=ph===1?BX+(S.ix||0):S.bx,hx=ph===2?S.hx:PX,by=ph===2?S.by+40:DECK-T.cam.haut-20;
    if(CA.S!==S){CA.S=S;CA.hp=S.bhp;CA.rg=false;TF.reset()}
    if(S.bhp<CA.hp)TF.coup(bx-30,by,reduce);CA.hp=S.bhp;
    const rg=ph===1?S.boss.s==='fy_roar':ph===2?S.boss.s==='rage':!!(S.atk&&S.atk.hits.some(h=>h.pre)&&S.atk.t<.6);
    if(rg&&!CA.rg)TF.rage();CA.rg=rg;
    TF.cam(ctx,hx+(bx-hx)*T.cam.vers,ph===2?(S.by+S.hy)/2:DECK-T.cam.haut,reduce)}
  return {chaine,vol,garde,cam,braises:()=>TF.braises(ctx)};
})();
function fxNuit(f){LB.fx.nuit(ctx,f,VFX.nuit)}   /* dessin commun (shared/js/23-fx-kit.js) */
let fxBL=null;LB.mem.onLost(()=>{fxBL=null}); /* bords de braise, pré-rendus une fois (petit calque étiré) */
function fxBlesse(h){if(!(h>0))return;
  if(!fxBL){fxBL=document.createElement('canvas');fxBL.width=240;fxBL.height=135;const x=fxBL.getContext('2d'),g=x.createRadialGradient(120,67,40,120,67,150),c=VFX.blesse.rgb;
    g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(.55,'rgba('+c+',.35)');g.addColorStop(1,'rgba('+c+',.95)');x.fillStyle=g;x.fillRect(0,0,240,135)}
  ctx.save();ctx.globalAlpha=Math.min(1,h*VFX.blesse.k);ctx.drawImage(fxBL,0,0,W,H);ctx.restore()}
/* étincelles : éclats taillés aux tons de la lanterne et de la braise (ni carrés, ni bleu, ni blanc pur) ; celles qui retombent se posent (fxPoser) et refroidissent. pas : une sur « pas » (0 : toutes) */
const fxTon={};
function fxTeinte(c){let v=fxTon[c];if(v)return v;v=c;if(c[0]==='#'&&c.length===7){const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);
    if(b>r+8)v=g>220?VFX.or[1]:VFX.or[3];else if(r>245&&g>245&&b>235)v=VFX.or[0]}return fxTon[c]=v}
function fxPoser(S,sol){for(const s of S){if(s.ld||!(s.g>100)||s.col==='#9a8a9e'||s.vy<=0||s.y<sol)continue;
  s.ld=1;s.y=sol-1;s.vy=0;s.g=0;s.vx*=VFX.sol.glisse;s.life=s.max=rand(VFX.sol.vie[0],VFX.sol.vie[1])}}
function fxEtincelles(S,pas){let n=0;for(const s of S){if(pas&&(n++%pas))continue;const a=clamp01(s.life/s.max);ctx.globalAlpha=a;
  if(s.ld){const w=s.sz*1.6,h=Math.max(1.5,s.sz*.55);ctx.fillStyle=a>.7?VFX.feu[0]:a>.38?VFX.feu[1]:'#a83418';ctx.beginPath();ctx.moveTo(s.x-w,s.y);ctx.lineTo(s.x,s.y-h);ctx.lineTo(s.x+w,s.y);ctx.lineTo(s.x,s.y+h*.5);ctx.fill()}
  else if(s.col==='#9a8a9e'){ctx.fillStyle=s.col;ctx.fillRect(s.x-s.sz/2,s.y-s.sz/2,s.sz,s.sz)}
  else{const d=s.sz*1.15,q=s.x*.07+s.life*11;ctx.fillStyle=fxTeinte(s.col);ctx.beginPath();ctx.moveTo(s.x+Math.cos(q)*d,s.y+Math.sin(q)*d);ctx.lineTo(s.x+Math.cos(q+2.3)*d*.8,s.y+Math.sin(q+2.3)*d*.8);ctx.lineTo(s.x+Math.cos(q+4.1)*d*.6,s.y+Math.sin(q+4.1)*d*.6);ctx.fill()}}
  ctx.globalAlpha=1}
function addSpark(a,o){if(a.length<FX.sparksMax)a.push(o)}
function burst(x,y,n,cols){for(let i=0;i<n;i++){const a=rand(0,6.283),v=rand(80,360),L=rand(.3,.7);addSpark(G.sparks,{x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:520,life:L,max:L,col:cols[i%cols.length],sz:rand(2,5)})}}
function dust(x,y){for(let i=0;i<18;i++){const d=Math.random()<.5?-1:1,L=rand(.4,.8);addSpark(G.sparks,{x:x+rand(-20,20),y:y-2,vx:d*rand(40,220),vy:-rand(20,120),g:260,life:L,max:L,col:'#9a8a9e',sz:rand(3,6)})}}
function ring(x,y){G.rings.push({x,y,life:.35,max:.35})}
/* Texte flottant : seuls les titres de phase s'affichent ; plus aucune onomatopée (décision du 27 novembre : le son et la réaction de dégâts suffisent). */
const ONO={'PHASE II':'PHASE II','PHASE III':'PHASE III'};
function ono(t){return ONO[t]||null}
/* Son d'impact : un coup sourd grave et un claquement de bruit ; p = puissance (0,3 léger, 1 lourd, 1,5 coup fatal). */
function thud(p){snd('impact',clampM(p,.4,1.4))}
/* Cri du Colosse touché : le fichier cri-touche (vrai enregistrement, une seule voix), sans texte. */
function hurtCry(){const h=snd('cri-touche');if(h)h.stop(LB.audio.now()+CRY.touche,CRY.fade)}   /* cri court : il ne dure pas plus que le recul (CRY.touche, 04-sfx.js) */
/* Cri de la foudre : le fichier foudre (vrai enregistrement), sans réverb. */
function megaCry(){snd('foudre')}
/* Cri du Colosse en phase I. */
function cry1(heavy){hurtCry(heavy,G.bhp)}
