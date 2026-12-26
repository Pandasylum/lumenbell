/* ===== le sol qui casse (planche docs/planches/c1-defauts.html, validée le 25 décembre). Une seule façon de faire, partout : la fissure court le long des joints réels du dallage, coupe une dalle de temps en temps, s'ouvre au choc et meurt à son bout ;
   près du choc, de vraies dalles s'enfoncent (le morceau du sol lui-même, descendu dans son trou) ou basculent. Rien n'est posé par-dessus. =====
   CASSE.sol(c, d, o, chaud) : d = {src(c) redessine le sol neuf ; R rangées de dalles ; x, y choc ; r, ry portée des dalles ; L fentes [direction au sol, longueur en px, demi-largeur] ; lieu (teintes) ; sd} ; o ouverture 0..1 ; chaud : braise au fond, 0..1 */
const CASSE=(()=>{const {cl,lerp:lp}=DEF,HZ=LB.grands.HZ;
/* la fente commune (LB.fx.fente) le long d'un chemin P, ouverte de 0 à q : large au choc, fine au bout */
const fente=(c,P,q,l,T,sd,e)=>{if(q<=0)return;const n=(P.length-1)*3,L=[];for(let i=0;i<=n;i++){const v=i/n*q*(P.length-1),k=Math.min(P.length-2,Math.floor(v)),z=v-k;L.push([lp(P[k][0],P[k+1][0],z),lp(P[k][1],P[k+1][1],z)])}LB.fx.fente(c,L,(i,u)=>l*q*Math.pow(1-u,.75),T,sd,e)};
const poly=(c,P,col)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(col){c.fillStyle=col;c.fill()}};
/* rangées : les dalles du décor, telles qu'il les peint */
const rangs=it=>{const R=[];it((q,m,y,j)=>{(R[j]||(R[j]=[])).push(q.map(p=>p.slice()))});return R.map(L=>L.sort((a,b)=>a[0][0]-b[0][0]))};
/* le chemin d'une fissure : elle part du choc dans la direction an (au sol), avance par éclats courts ; à chaque bord de rangée elle glisse un peu le long du joint, et si un joint de la rangée passe à côté, elle le suit */
function chemin(R,x,y,an,L,sd){const E=.3,P=[[x,y]];let X=x,Y=y,a=an,l=0,i=0;const rang=Y=>{for(let j=0;j<R.length;j++)if(R[j][0]&&Y<=R[j][0][3][1]+1)return j;return R.length-1};
 while(l<L&&i<26){i++;const s=9+13*HZ(i,sd),b=an+(HZ(i,sd+1)-.5)*1.5;a=lp(a,b,.75);let nx=X+Math.cos(a)*s,ny=Y+Math.sin(a)*s*E;const j=rang(Y),k=rang(ny);l+=s;
  if(j!==k){/* il passe un joint de rangée : il s'y décale */const q=R[Math.min(j,k)][0][3][1]+1,z=(q-Y)/((ny-Y)||1),jx=lp(X,nx,z);P.push([jx,q]);const d=(Math.cos(an)<0?-1:1)*(5+13*HZ(i,sd+2));P.push([jx+d,q+(HZ(i,sd+3)-.5)*.8]);nx=jx+d+Math.cos(a)*3;ny=q+(ny>Y?2.4:-2.4)}
  /* un joint de dalle tout près : la pierre cède là */
  const g=R[rang(ny)];for(const q of g){const w=(ny-q[0][1])/((q[3][1]-q[0][1])||1),vx=lp(q[0][0],q[3][0],w)-1;if(Math.abs(vx-nx)<7){nx=vx;break}}
  if(ny<R[0][0][0][1]+1||ny>R[R.length-1][0][3][1]-1)break;P.push([nx,ny]);X=nx;Y=ny}
 return P}
const mel=LB.esprit.mel;
/* froid, puis chaud : la braise est au fond de la fente, pas sur la pierre */
const FROID={pont:['#150a1c','#4a2d45','rgba(255,214,186,.42)'],tour:['#0b0923','#34336a','rgba(226,224,255,.45)'],foudre:['#dfe9ff','#6f86ee','rgba(255,255,255,.95)']},CHAUD=['#e0631f','#8a2a14','rgba(255,190,120,.85)'],VIF=['#ffc562','#cf4c18','rgba(255,222,160,.95)'];
const teinte=(n,k)=>{const F=FROID[n];if(k<=.01)return F;const a=k>.6?[mel(CHAUD[0],VIF[0],(k-.6)/.4),mel(CHAUD[1],VIF[1],(k-.6)/.4)]:[mel(F[0],CHAUD[0],k/.6),mel(F[1],CHAUD[1],k/.6)];return[a[0],a[1],k>.4?CHAUD[2]:F[2]]};
/* une dalle : enfoncée dans son trou, ou basculée ; c'est le vrai sol qu'on déplace */
function dalle(c,d,q,i,k,o){const m=(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,y=(q[0][1]+q[2][1])/2,h=HZ(i,d.sd+3),e=(q[2][1]-q[0][1]),O=[[q[0][0]-1.4,q[0][1]-1.4],[q[1][0]+1.4,q[1][1]-1.4],[q[2][0]+1.8,q[2][1]+1.4],[q[3][0]-1.8,q[3][1]+1.4]],T=FROID[d.lieu];
 poly(c,O,d.chaud>.01?mel(T[0],CHAUD[0],.75*d.chaud):T[0]);
 /* le trou a une paroi au fond et des gravats : on y voit une profondeur */
 if(!(d.chaud>.01)){const E=ECL[d.lieu],a=e*.42*o;poly(c,[O[0],O[1],[O[1][0]+(O[2][0]-O[1][0])*.42,O[1][1]+a],[O[0][0]+(O[3][0]-O[0][0])*.42,O[0][1]+a]],mel(T[1],T[0],d.lieu==='pont'?.5:.2));for(let g=0;g<5;g++){const x=lp(q[3][0]+7,q[2][0]-9,(g+HZ(i,60+g))/7),Y=q[2][1]-1-e*.3*HZ(i,70+g),s=(2.4+3.4*HZ(i,80+g))*o;poly(c,[[x-s,Y],[x-s*.4,Y-s*.8],[x+s*.6,Y-s*.7],[x+s,Y]],mel(E[0],T[0],.35));poly(c,[[x-s*.4,Y-s*.8],[x+s*.6,Y-s*.7],[x+s*.3,Y-s*.3],[x-s*.5,Y-s*.35]],mel(E[1],T[0],.45))}}
 if(k>.34&&h>.5&&h<.8){/* en miettes */const E=ECL[d.lieu];for(let g=0;g<9;g++){const x=lp(q[3][0]+6,q[2][0]-6,HZ(i,20+g)),Y=lp(q[0][1]+3,q[2][1]-1,HZ(i,30+g))+2*k,s=(4+7*HZ(i,40+g))*o;poly(c,[[x-s,Y+s*.2],[x-s*.5,Y-s*.45],[x+s*.6,Y-s*.5],[x+s,Y],[x+s*.3,Y+s*.35]],E[g%3]);poly(c,[[x-s,Y+s*.2],[x+s*.3,Y+s*.35],[x+s,Y],[x+s,Y+s*.3],[x+s*.2,Y+s*.7],[x-s*.8,Y+s*.5]],E[0])}return}
 if(h<.5){/* enfoncée : on voit la tranche de la dalle d'au-dessus, puis elle, plus bas, dans l'ombre */
  const dy=(3+e*.5*k)*o,ro=(HZ(i,d.sd+4)-.5)*.05*k*o;c.save();poly(c,O);c.clip();poly(c,[O[0],O[1],[O[1][0],O[1][1]+dy+1],[O[0][0],O[0][1]+dy+1]],T[1]);
  c.save();poly(c,O.map(p=>[p[0]+(p[1]-y)*ro*-2,p[1]+dy+(p[0]-m)*ro]));c.clip();c.translate(m,y+dy);c.transform(1,ro,-ro*2,1,0,0);c.translate(-m,-y);d.src(c);c.restore();
  poly(c,O.map(p=>[p[0],p[1]+dy]),'rgba(12,5,24,'+(.2+.2*k)*o+')');/* l'ombre portée du bord */poly(c,[[O[0][0],O[0][1]+dy],[O[1][0],O[1][1]+dy],[O[1][0]-3,O[1][1]+dy+e*.3],[O[0][0]+3,O[0][1]+dy+e*.3]],'rgba(8,3,18,.34)');c.restore();
  /* l'arête du bord proche prend la lumière */c.strokeStyle=T[2];c.lineWidth=1;c.beginPath();c.moveTo(O[3][0]+3,O[3][1]);c.lineTo(O[2][0]-3,O[2][1]);c.stroke()}
 else{/* basculée : un côté se lève, on voit sa tranche */
  const s=HZ(i,d.sd+5)<.5?-1:1,up=(3+e*.75*k)*o,z=.97,at=p=>{const X=(p[0]-m)*z,Y=(p[1]-y)*z;return[m+X,y+Y-up*(.5+.5*s*X/((q[1][0]-q[0][0])/2))]},Q=q.map(at),ro=-s*up/(q[1][0]-q[0][0]);
  poly(c,[Q[3],Q[2],[q[2][0]*z+m*(1-z),q[2][1]+1],[q[3][0]*z+m*(1-z),q[3][1]+1]],T[1]);c.save();poly(c,Q);c.clip();c.translate(m,y-up*.5);c.transform(z,ro,0,z,0,0);c.translate(-m,-y);d.src(c);c.restore();
  poly(c,Q,d.lieu==='tour'?'rgba(226,222,255,.1)':'rgba(255,220,190,.09)');c.strokeStyle=T[2];c.lineWidth=1.1;c.beginPath();c.moveTo(Q[0][0]+1,Q[0][1]+.3);c.lineTo(Q[1][0]-1,Q[1][1]+.3);c.stroke()}}
const ECL={pont:['#3a2645','#6d4a62','#a87a7e'],tour:['#2a2856','#5d6092','#b9bce0']};
function eclat(c,x,y,s,sd,E){c.fillStyle='rgba(8,3,18,.45)';c.beginPath();c.ellipse(x+2*s,y+.6,9*s,2*s,0,0,6.283);c.fill();const w=7*s,h=(5+3*HZ(sd,1))*s,k=2*s*(HZ(sd,2)<.5?-1:1);poly(c,[[x-w,y],[x-w*.6+k,y-h],[x+w*.45+k,y-h*1.05],[x+w*.6,y]],E[0]);poly(c,[[x+w*.6,y],[x+w*.45+k,y-h*1.05],[x+w,y-h*.6],[x+w*1.15,y-1]],E[1]);poly(c,[[x-w*.6+k,y-h],[x-w*.2+k,y-h-2*s],[x+w*.7,y-h-1.6*s],[x+w,y-h*.6],[x+w*.45+k,y-h*1.05]],E[2])}
/* les chemins des fentes, avec leur branche plus fine ; calculés une fois */
const chemins=d=>{if(d.C)return d.C;d.C=[];d.L.forEach(([a,l,h],i)=>{const s=d.sd*7+i*3,P=chemin(d.R,d.x+Math.cos(a)*d.r*.2,d.y+Math.sin(a)*d.ry*.2,a,l,s);d.C.push([P,h,0]);if(P.length>6){const m=P[Math.floor(P.length*.45)],b=chemin(d.R,m[0],m[1],a+(HZ(s,9)<.5?-1:1)*(.7+.5*HZ(s,10)),l*.38,s+50);if(b.length>2)d.C.push([b,h*.5,.45])}});return d.C};
const haut=d=>d.R[0][0][0][1],bas=d=>d.R[d.R.length-1][0][3][1]+1;
function sol(c,d,o=1,chaud=0){if(o<=0)return;const C=chemins(d),T=teinte(d.lieu,chaud),y0=haut(d);d.chaud=chaud;c.save();c.beginPath();c.rect(LB.ailes.XL,y0-1,LB.ailes.XR-LB.ailes.XL,bas(d)-y0+1);c.clip();
 /* les fentes d'abord : les dalles qui cèdent sont par-dessus */
 C.forEach(([P,h,z],i)=>fente(c,P,cl((o-z)/(1-z)),h,T,d.sd+i,.55));
 if(!d.sansDalles){let i=0;d.R.forEach(L=>L.forEach(q=>{i++;const m=(q[0][0]+q[2][0])/2,y=(q[0][1]+q[2][1])/2,v=Math.hypot((m-d.x)/d.r,(y-d.y)/d.ry)+.36*(HZ(i,d.sd)-.5);if(v<1)dalle(c,d,q,i,1-v,cl(o*1.5))}))}
 c.restore();if(d.eclats&&o>=1)for(let i=0;i<d.eclats;i++){const a=HZ(i,d.sd+11)*6.283,v=.7+.6*HZ(i,d.sd+12);eclat(c,d.x+Math.cos(a)*d.r*v,d.y+2+Math.sin(a)*d.ry*v*.9,.35+.5*HZ(i,d.sd+13),i+d.sd,ECL[d.lieu])}}
/* un morceau de sol cuit à part, à la finesse k (px par unité) et sur la même grille que le décor (marge X) : de x0 à x1, y0 à y1 */
function calque(x0,x1,y0,y1,k,draw){const X=LB.ailes.X,a=Math.floor((Math.max(LB.ailes.XL,x0)+X)*k)/k-X,b=Math.min(LB.ailes.XR,x1),t=Math.floor(y0*k)/k,o=LB.mem.watch(document.createElement('canvas'));o.width=Math.ceil((b-a)*k);o.height=Math.ceil((y1-t)*k);const c=o.getContext('2d');c.setTransform(k,0,0,k,-a*k,-t*k);draw(c);return{o,x:a,y:t,w:o.width/k,h:o.height/k}}
const etendue=d=>{let a=d.x-d.r*1.45,b=d.x+d.r*1.45;chemins(d).forEach(([P])=>P.forEach(p=>{a=Math.min(a,p[0]-14);b=Math.max(b,p[0]+14)}));return[a,b,haut(d)-12,bas(d)+3]};
const pose=(c,q)=>c.drawImage(q.o,q.x,q.y,q.w,q.h);
return{sol,rangs,chemin,calque,etendue,pose}})();
/* ===== les traces des chocs du Colosse : il se reçoit (intro), abat sa boule (pont), tombe au Clocher ; et les fentes qui prolongent les dalles brisées de ses rages. La trace reste jusqu'à la fin de la phase.
   TRACES.pose(c, nom, q) : q 0..1, l'ouverture ; ouverte, la marque est cuite une fois (petit calque) ; sautent : les éclats de dalle au moment du choc. ===== */
const TRACES_T={ouvre:.16};   /* durée d'ouverture (s) */
const TRACES=(()=>{const {ez}=DEF,HZ=LB.grands.HZ;
const L8=(l,k)=>[[3.05,150,1],[.1,130,.95],[2.35,95,.8],[.85,90,.8],[3.75,85,.7],[-.6,80,.7],[1.6,60,.6]].map(([a,n,h])=>[a,n*k,h*l]);
const pont=c=>c.drawImage(pBridge(),0,0,W,H),tour=c=>BEL3.plan.pose(c,BEL3.plan.du('sol'));let Rp=null,Rt=null;const rp=()=>Rp||(Rp=CASSE.rangs(BRD.outils.dalles)),rt=()=>Rt||(Rt=CASSE.rangs(BEL3.pieces.dalles));
/* fentes des rages : elles prolongent la zone cassée (29-marques.js) */
const rage=(j,o)=>{const d={lieu:'pont',R:rp(),src:pont,x:BX-24,y:412,sansDalles:1,...o,C:[]},r=j?285:175;[3.0,2.5,.1,.62,3.7,-.5].forEach((a,i)=>d.C.push([CASSE.chemin(d.R,d.x+Math.cos(a)*r*.72,412+Math.sin(a)*r*.14,a,(j?130:95)*(.7+.5*HZ(i,j)),j*40+i*3+2),[4,3.2,3.8,3,2.6,2.4][i],0]));return d};
const DEF_={intro:()=>({lieu:'pont',R:rp(),src:pont,x:640,y:416,r:158,ry:27,L:L8(12,1.7),sd:33,eclats:14}),
 e1:()=>({lieu:'pont',R:rp(),src:pont,x:428,y:414,r:92,ry:23,L:L8(9,1.15),sd:3,eclats:7}),
 e3:()=>({lieu:'tour',R:rt(),src:tour,x:BX+C3X-60*C3-28,y:DECK+6,r:112,ry:26,L:L8(6.2,1.05),sd:23,eclats:8}),
 /* la foudre du contre de la cloche ouvre le sol sous lui : une vraie fente dans les joints, qui reste ; braisée de bleu, elle s'éteint */f3:()=>({lieu:'tour',R:rt(),src:tour,x:BX+C3X,y:DECK+9,r:64,ry:15,L:L8(4.6,1.25),sd:41,eclats:6}),
 r1:()=>rage(0,{r:150,ry:30,sd:14}),r2:()=>rage(1,{r:250,ry:44,sd:19})};
const M={},m=n=>M[n]||(M[n]=DEF_[n]()),CUIT={p1:{},p3:{}};for(const e in CUIT)LB.mem.set('c1-traces-'+e,{uses:[e],free:()=>{for(const n in CUIT[e]){LB.mem.zero(CUIT[e][n].o);delete CUIT[e][n]}}});
/* la finesse du sol du Clocher, lue sur son état du moment : les autres états sont rendus (BEL3.du, 44) */const fin3=()=>{const q=BEL3.plan.du('sol');return q.e.width/q.w};
const cuit=n=>{const e=m(n).lieu==='tour'?'p3':'p1',C=CUIT[e];LB.mem.use('c1-traces-'+e);return C[n]||(C[n]=CASSE.calque(...CASSE.etendue(m(n)),e==='p1'?LB.ailes.k(pBridge()):fin3(),c=>CASSE.sol(c,m(n))))};
const pose=(c,n,q=1)=>{if(q>=1)CASSE.pose(c,cuit(n));else if(q>0)CASSE.sol(c,{...m(n),eclats:0},q)};
/* des éclats sautent du trou et retombent ; n combien, k force */
const sautent=(c,x,y,u,n,k,sd,mat)=>{if(u<=0||u>1)return;for(let i=0;i<n;i++){const a=HZ(i,sd)-.5,v=130+200*HZ(i,sd+1),X=x+a*110*k+a*300*k*u,Y=y-v*k*u+560*u*u,y1=y+(HZ(i,sd+2)-.5)*22;if(Y<y1)FXN.pierre(c,X,Y,3+6*HZ(i,sd+3)*k,u*(i%2?8:-7)+i,mat,0,i)}};
/* la même fente, encore pleine de foudre (al : ce qu'il en reste) */const brule=(c,n,q,al)=>{if(al<=.01||q<=0)return;const d=m(n);c.save();c.globalAlpha*=al;CASSE.sol(c,{...d,lieu:'foudre',sansDalles:1,eclats:0},q);c.restore()};
return{m,cuit,pose,brule,ouvre:u=>u<=0?0:u>=TRACES_T.ouvre?1:ez(u/TRACES_T.ouvre)*.999,saute:(c,n,u,q,k,sd)=>sautent(c,m(n).x,m(n).y,u,q,k,sd,m(n).lieu==='tour'?'nuit':'feu')}})();
