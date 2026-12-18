/* Planche « sorts de décor » · C2, phase II (l'Ancien de Rouille, la cale). Glissé dans l'IIFE du vrai Chapitre II : Avant = jeu actuel, Après = ces fonctions.
   Kevin, 18 déc. : les sorts faits d'éléments du décor (planche, clous, chaîne) se dessinent comme le décor de la cale.
   - la planche : un bordé de la cale (tons du sol : CALE.sol), fil du bois au pinceau, bouts arrachés en échardes de bois frais, patine d'eau, liseré froid du côté de la lune ; plus de contour noir ni de gris à plat ;
   - les clous : fer forgé rouillé des cloches (FER), tête martelée ; l'annonce reste la même (le clou s'allume lead s avant son coup) mais c'est le fer qui chauffe, en aplats, avec un éclat taillé à la pointe : plus de halo additif ;
   - les éclats : des échardes de bois (plus de traits de lumière) ; là où le harpon arrache la planche, le trou reste dans le pont le temps du sort ;
   - la chaîne du plafond : son dernier maillon est une manille du décor ; pendant l'annonce c'est elle qui chauffe (plus de halo).
   Aucune durée, aucune position, aucune fenêtre ne change. Réglages dans VDT. */
const VDT={bois:['#262423','#3d3935','#514941','#695c4d'],frais:['#7a6552','#9c8468'],rim:'rgba(190,245,224,.6)',patine:'rgba(79,170,150,.26)',rouille:'rgba(150,80,40,.4)',
  fer:['#1e1216','#33201a','#6a3a24','#a06a50'],ferRim:'rgba(176,244,220,.55)',chaud:['#ff9a35','#ffcf86','#fff3d0'],
  clou:{eclat:9},trou:{in:.12,out:.3,prof:5},copeau:{g:30,len:[4,9]},entree:.15,k:2};
const VD={on:true,garde:true};
const vdR=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const VDS={};
/* silhouette d'un bordé arraché : bouts en échardes (seed), léger voile du dessus */
function vdBord(L,seed){const r=vdR(seed),h=9,P=[];P.push([-L/2+2,-h]);for(let i=1;i<6;i++)P.push([-L/2+L*i/6,-h+(r()-.5)*1.2]);P.push([L/2-3,-h]);
  P.push([L/2+4+r()*4,-h*.55],[L/2-1,-h*.25],[L/2+7+r()*4,h*.1],[L/2+1,h*.45],[L/2+4+r()*3,h*.8],[L/2-2,h]);
  for(let i=5;i>0;i--)P.push([-L/2+L*i/6,h+(r()-.5)*1]);
  P.push([-L/2+1,h],[-L/2-5-r()*3,h*.7],[-L/2,h*.35],[-L/2-8-r()*4,0],[-L/2-1,-h*.4],[-L/2-4-r()*3,-h*.75]);return P}
function vdPlancheSprite(L){const key=L|0;if(VDS[key])return VDS[key];const k=VDT.k,w=L+36,h=40,c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.scale(k,k);g.translate(w/2,h/2);
  const T=VDT,P=vdBord(L,key*7+3),r=vdR(key*13+5),path=new Path2D();P.forEach((p,i)=>i?path.lineTo(p[0],p[1]):path.moveTo(p[0],p[1]));path.closePath();
  g.fillStyle=T.bois[0];g.save();g.translate(0,1.6);g.fill(path);g.restore();   /* chant du dessous, dans l'ombre */
  g.fillStyle=T.bois[2];g.fill(path);g.save();g.clip(path);
  g.fillStyle=T.bois[3];g.fillRect(-L,-10,2*L,6.5);g.fillStyle=T.bois[1];g.fillRect(-L,3.5,2*L,3.5);g.fillStyle=T.bois[0];g.fillRect(-L,6.6,2*L,4);
  g.lineCap='round';   /* fil du bois, au pinceau */
  for(let i=0;i<Math.round(L/9);i++){const x=-L/2+r()*L,y=-8+r()*15,l=14+r()*34;g.strokeStyle=r()<.55?'rgba(8,10,14,.34)':'rgba(132,104,84,.3)';g.lineWidth=.6+r()*1.1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y+(r()-.5)*2.4,x+l,y+(r()-.5)*1.4);g.stroke()}
  {const x=-L*.18+r()*L*.1;g.strokeStyle='rgba(8,10,14,.45)';g.lineWidth=1;for(const q of[4.6,2.6]){g.beginPath();g.ellipse(x,.5,q*1.5,q*.75,0,0,7);g.stroke()}g.fillStyle='rgba(8,10,14,.5)';g.beginPath();g.ellipse(x,.5,1.6,.9,0,0,7);g.fill()}   /* un nœud */
  for(let i=0;i<4;i++){const x=-L/2+L*(.12+.25*i)+r()*12,l=L*(.07+r()*.09);g.strokeStyle=T.patine;g.lineWidth=2+r()*1.6;g.beginPath();g.moveTo(x,-5+r()*9);g.lineTo(x+l,-5+r()*9);g.stroke()}   /* patine d'eau de cale */
  for(const u of[-L*.35,L*.3]){g.fillStyle=T.rouille;g.beginPath();g.moveTo(u-2.4,1);g.lineTo(u+2.4,1);g.lineTo(u+1,9.5);g.lineTo(u-1.4,9.5);g.fill()}   /* coulure de rouille sous chaque ferrure */
  for(const sx of[-1,1]){g.fillStyle=T.frais[0];g.beginPath();g.moveTo(sx*(L/2-6),-9);g.lineTo(sx*(L/2+12),-2);g.lineTo(sx*(L/2-2),9);g.fill();g.fillStyle=T.frais[1];g.beginPath();g.moveTo(sx*(L/2-1),-6);g.lineTo(sx*(L/2+12),-1);g.lineTo(sx*(L/2),2);g.fill()}   /* bois frais aux cassures */
  g.restore();
  for(const u of[-L*.35,L*.3]){g.fillStyle=T.fer[0];g.fillRect(u-3.2,-2.2,6.4,6.4);g.fillStyle=T.fer[2];g.fillRect(u-3.2,-2.2,6.4,2.4);g.fillStyle=T.ferRim;g.fillRect(u-3.2,-2.2,6.4,.9)}   /* têtes de ferrure */
  g.strokeStyle=T.rim;g.lineWidth=1.3;g.lineJoin='round';g.beginPath();for(let i=0;i<=6;i++){const p=P[i];i?g.lineTo(p[0],p[1]+.6):g.moveTo(p[0],p[1]+.6)}g.stroke();   /* liseré froid, côté lune */
  return VDS[key]={c,w,h}}
VD.planche=function(x,y,a,L,al){const s=vdPlancheSprite(L);ctx.save();ctx.translate(x,y);ctx.rotate(a);if(al!=null)ctx.globalAlpha*=al;ctx.drawImage(s.c,-s.w/2,-s.h/2,s.w,s.h);ctx.restore()};
/* clou forgé : origine = pied (dans le bois), direction +x ; lit = le fer chauffe avant le coup (même instant que la lueur d'avant) */
function vdPoly(P,col){ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<P.length;i+=2)i?ctx.lineTo(P[i],P[i+1]):ctx.moveTo(P[i],P[i+1]);ctx.closePath();ctx.fill()}
VD.clou=function(x,y,a,lit){const T=VDT,F=T.fer,C=T.chaud;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1.2,1.2);
  vdPoly([-1,-4.6,9,-3.6,21,-2,28,.4,20,2.4,9,4.2,-1,5],F[0]);   /* fût, face dans l'ombre */
  vdPoly([-1,-4.6,9,-3.6,21,-2,28,.4,19,.2,8,-.4,-1,-.2],F[2]);  /* face éclairée */
  vdPoly([1,-4.2,9,-3.4,20,-1.8,24,-.8,9,-2.2,1,-2.8],F[3]);
  ctx.fillStyle='#c08a60';ctx.fillRect(6,-1.6,1.6,1.3);ctx.fillRect(13,.9,1.4,1.1);ctx.fillStyle=F[0];ctx.fillRect(10,-2.6,1.5,1.1);   /* piqûres de rouille */
  vdPoly([-6,-8.4,.6,-7.4,1.4,7.6,-5.4,8.4,-7,2],F[1]);vdPoly([-6,-8.4,.6,-7.4,.9,-2.4,-6.6,-3],F[2]);   /* tête martelée */
  ctx.strokeStyle=T.ferRim;ctx.lineWidth=1.1;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-5.6,-8);ctx.lineTo(.4,-7.2);ctx.moveTo(3,-3.9);ctx.lineTo(23,-1.2);ctx.stroke();
  if(lit>0){const o=ctx.globalAlpha;ctx.globalAlpha=o*lit;   /* le fer chauffe de la pointe vers la tête : aplats, sans halo */
    vdPoly([4,-4,9,-3.6,21,-2,28,.4,20,2.4,9,4.2,4,4.6],C[0]);vdPoly([11,-3,21,-1.8,28,.4,20,2,11,3],C[1]);vdPoly([18,-1.4,28,.4,19,1.5],C[2]);
    const e=T.clou.eclat*lit,q=e*.24;vdPoly([28,.4-e,28+q,.4-q,28+e,.4,28+q,.4+q,28,.4+e,28-q,.4+q,28-e,.4,28-q,.4-q],C[2]);ctx.globalAlpha=o}
  ctx.restore()};
/* éclats : échardes de bois qui partent, tournent et retombent (les éclats dorés d'un clou paré restent en ambre) */
VD.copeaux=function(x,y,k,n,d,col,seed){if(k<=0||k>=1)return;const T=VDT,or=col==='#ffd6a0',e=1-(1-k)*(1-k),a0=1-k*k;ctx.save();ctx.globalAlpha*=a0;
  for(let i=0;i<n;i++){const a=(i*2.399+seed)%(Math.PI*2),r=d*e*(.45+((i*7+seed)%10)/18),px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*.8+k*k*T.copeau.g,l=T.copeau.len[0]+((i*5+seed)%7)/7*(T.copeau.len[1]-T.copeau.len[0]),w=1.2+(i%3)*.5,rot=a+k*(i%2?5:-4);
    ctx.save();ctx.translate(px,py);ctx.rotate(rot);vdPoly([-l,0,-l*.2,-w,l,0,-l*.1,w],or&&i%3===0?T.chaud[1]:i%3===1?T.frais[1]:i%3===2?T.frais[0]:T.bois[3]);ctx.restore()}
  ctx.restore()};
/* le trou laissé dans le pont par la planche arrachée : il s'ouvre quand le harpon la rappelle (hp.rc) et se referme avec le sort */
VD.trou=function(hp){const T=VDT,Z=T.trou,P=PLANK,u=gt-hp.rc;if(u<0)return;const k=clamp(u/Z.in,0,1)*(1-clamp((gt-hp.p2-.7+Z.out)/Z.out,0,1));if(k<=0)return;const L=P.len,x=P.q.x,y=P.q.y+3,r=vdR(91);
  ctx.save();ctx.globalAlpha*=k;ctx.translate(x,y);const pts=[];for(let i=0;i<=10;i++)pts.push(-L/2+L*i/10,-2.2-r()*1.4);for(let i=10;i>=0;i--)pts.push(-L/2+L*i/10+(r()-.5)*5,Z.prof*(.6+.4*Math.sin(i/10*Math.PI))+r()*1.5);
  vdPoly(pts,'#04080b');ctx.strokeStyle='rgba(180,245,222,.2)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-L*.34,3.4);ctx.lineTo(-L*.08,3.9);ctx.moveTo(L*.1,3.2);ctx.lineTo(L*.3,3.6);ctx.stroke();   /* l'eau de cale au fond */
  for(const sx of[-1,1]){vdPoly([sx*L/2,-3,sx*(L/2-11),-.5,sx*(L/2-3),1.5,sx*(L/2-14),3.5,sx*L/2,5],T.frais[0]);vdPoly([sx*L/2,-2,sx*(L/2-8),0,sx*L/2,1.5],T.frais[1])}
  ctx.restore()};
/* manille au bout de la chaîne du plafond ; hot = elle chauffe pendant l'annonce (remplace le halo) */
VD.manille=function(x,y,hot){const T=VDT,F=T.fer,C=T.chaud;ctx.save();ctx.translate(x,y);ctx.lineCap='round';
  const ring=(col,w,dx,dy)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(dx,5+dy,6.2,8.6,0,0,Math.PI*2);ctx.stroke()};
  ring(F[0],5.4,0,1);ring(F[2],3.6,0,0);ctx.strokeStyle=F[3];ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(0,5,6.2,8.6,0,3.5,5.4);ctx.stroke();ctx.strokeStyle=T.ferRim;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(.8,4.6,7.6,10,0,5.2,6.4);ctx.stroke();
  if(hot>0){const o=ctx.globalAlpha;ctx.globalAlpha=o*hot;ring(C[0],3.6,0,0);ctx.strokeStyle=C[1];ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,5,6.2,8.6,0,.3,2.9);ctx.stroke();
    const e=T.clou.eclat*hot,q=e*.24,cy=13.6;vdPoly([0,cy-e,q,cy-q,e,cy,q,cy+q,0,cy+e,-q,cy+q,-e,cy,-q,cy-q],C[2]);ctx.globalAlpha=o}
  ctx.restore()};
window.__vd=VD;
/* comparateur (planche seule) : entrée en phase II affichée (id interne 1), sorts forcés par VD.force */
{const f=n=>()=>{S.threats.length=0;VD.force=n;S.nextAt=gt};
VD.cfg={titre:"C2 · Phase II · l'Ancien de Rouille",
  pret:()=>S.mode==='play'&&S.phase===1&&!S.paused,
  pas:()=>{if(S.mode==='menu')startRun('normal',true);else if(S.phase!==1)jumpPhase(2);else if(S.mode==='cine')endCine();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false},
  calme:()=>!S.pat&&!S.cnt&&!S.threats.length,
  soin:()=>{S.hp=S.hpMax;S.bossHp=S.bossMax},
  tenir:()=>{S.nextAt=gt+99},reprise:()=>{S.nextAt=gt+1.2},
  sorts:[['harpon','Harpon · planche arrachée',f('harpoon')],['vague','Vague · planche du plafond',f('surge')],['lame','Rage · lame de fond',f('lame')],['chaine','Chaîne du plafond',f('dchain')]]}}
