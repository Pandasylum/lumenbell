/* ---------- effects ---------- */
const FX={sparksMax:1500}; /* plafond d'étincelles vivantes (burst, dust, qBurst) : large, jamais atteint en jeu normal ; les tirages sont faits avant le test */
/* ---------- VFX des sorts et contres (lot 5 de la refonte VFX, planche docs/planches/c1-sorts-vfx.html validée le 18 déc. 2026) ----------
   Réglages de dessin seulement, aucune durée de combat. La phase III fait foi pour les impacts (k3contact, 46-p3-boss.js).
   nuit : à l'impact la nuit se referme derrière les personnages (remplace le voile blanc plein écran) : opacité = éclair × k, plafonnée à max.
   blesse : coup reçu, la braise mord les bords de l'image (remplace le voile rouge plein écran). sol : étincelles posées (vie en s, glissade).
   coup : taille du contact d'un contre de la phase I (× le rayon de COL_H). cometes : contre du souffle (départ, écart, vol en s, arcs en px).
   fendu : souffle paré qui se fend sur la garde (vie en s, pointes haute et basse en px). ferme : fissures qui se referment (s).
   boule : double crochet, les deux embrasements de la boule (instants en part de l'élan, largeur). rebond : accélération de la boule vers le visage. gueule : montée de la fissure du souffle enchaîné (s), gueuleK : sa taille ; boule.k : taille de l'embrasement (signaux accentués à la demande de Kevin). */
const VFX={nuit:{k:1.15,max:.62,rgb:'9,7,24'},blesse:{k:2.2,rgb:'120,10,22'},sol:{vie:[.5,.95],glisse:.15},
  coup:{k:1.3},cometes:{n:3,depart:.04,ecart:.06,vol:.26,arc:[-64,-26,-96]},fendu:{vie:.3,haut:[14,-128],bas:[34,70]},ferme:{jet:.22,faille:.3},
  boule:{temps:[.28,.7],larg:.22,k:1.6},rebond:1.8,gueule:.28,gueuleK:1.7,
  or:['#fffbea','#ffe9a0','#ffd66a','#f2b640','#d9a23c'],feu:['#ffe08a','#ff9a35','#d4501f','#8e2418']};
function fxNuit(f){if(!(f>0))return;ctx.fillStyle='rgba('+VFX.nuit.rgb+','+Math.min(VFX.nuit.max,f*VFX.nuit.k)+')';ctx.fillRect(-30,-30,W+60,H+60)}
let fxBL=null; /* bords de braise, pré-rendus une fois (petit calque étiré) */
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
function hurtCry(){snd('cri-touche')}
/* Cri de la foudre : le fichier foudre (vrai enregistrement), sans réverb. */
function megaCry(){snd('foudre')}
/* Cri du Colosse en phase I. */
function cry1(heavy){hurtCry(heavy,G.bhp)}
