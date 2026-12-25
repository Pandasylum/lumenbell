/* ===== le sol qui casse. Une seule façon de faire, partout : la fissure court le long des joints réels du dallage, coupe une dalle de temps en temps, s'ouvre au choc et meurt à son bout ;
   près du choc, de vraies dalles s'enfoncent (le morceau du sol lui-même, descendu dans son trou) ou basculent. Rien n'est posé par-dessus. =====
   CASSE.sol(c, d) : d = {src(c) redessine le sol neuf ; R rangées de dalles ; x, y choc ; r, ry portée des dalles ; L fentes [direction au sol, longueur en px, demi-largeur] ; q ouverture 0..1 ; T teintes ; chaud 0..1 ; sd} */
const CASSE=(()=>{const {cl,lerp,ez}=SP,HZ=LB.grands.HZ,lp=lerp;
/* EL.fente, la fente commune (docs/planches/src-contres-rages/elements.js, à reprendre dans shared/) : le vide, la paroi du fond, l'arête proche qui prend la lumière */
const fente=(c,P,q,l,T,sd,e)=>{if(q<=0)return;e=e==null?.5:e;const n=(P.length-1)*3,U=[],B=[],m=[];for(let i=0;i<=n;i++){const v=i/n*q*(P.length-1),k=Math.min(P.length-2,Math.floor(v)),z=v-k,x=lp(P[k][0],P[k+1][0],z),y=lp(P[k][1],P[k+1][1],z),dx=P[k+1][0]-P[k][0],dy=P[k+1][1]-P[k][1],d=Math.hypot(dx,dy)||1,h=l*q*Math.pow(1-i/n,.75)*(.55+.9*HZ(i,sd)),nx=-dy/d*h,ny=dx/d*h*e,s=ny>0?1:-1;U.push([x-nx*s,y-Math.abs(ny)-h*.18]);B.push([x+nx*s,y+Math.abs(ny)+h*.18]);m.push(h)}
 const f=(A,col)=>{c.fillStyle=col;c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};f(U.concat(B.slice().reverse()),T[0]);f(U.concat(U.map((p,i)=>[lp(p[0],B[i][0],.42),lp(p[1],B[i][1],.42)]).reverse()),T[1]);
 c.fillStyle=T[2];c.beginPath();B.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=n;i>=0;i--)c.lineTo(B[i][0]-.3,B[i][1]+Math.min(1.5,.1+m[i]*.32));c.closePath();c.fill()};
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
const mel=(a,b,k)=>{const h=(x,i)=>parseInt(x.slice(1+2*i,3+2*i),16);return'#'+[0,1,2].map(i=>Math.round(lp(h(a,i),h(b,i),k)).toString(16).padStart(2,'0')).join('')};
/* froid, puis chaud : la braise est au fond de la fente, pas sur la pierre */
const FROID={pont:['#150a1c','#4a2d45','rgba(255,214,186,.42)'],tour:['#0b0923','#34336a','rgba(226,224,255,.45)']},CHAUD=['#e0631f','#8a2a14','rgba(255,190,120,.85)'],VIF=['#ffc562','#cf4c18','rgba(255,222,160,.95)'];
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
function sol(c,d){const o=d.q==null?1:d.q;if(o<=0)return;d={chaud:0,sd:1,...d};const R=d.R,T=teinte(d.lieu,d.chaud),y0=R[0]&&R[0][0]?R[0][0][0][1]:0;c.save();c.beginPath();c.rect(LB.ailes.XL,y0-1,LB.ailes.XR-LB.ailes.XL,NY_(R)-y0+1);c.clip();
 /* les fentes d'abord : les dalles qui cèdent sont par-dessus */
 if(!d.C){d.C=[];d.L.forEach(([a,l,h],i)=>{const s=d.sd*7+i*3,P=chemin(R,d.x+Math.cos(a)*d.r*.2,d.y+Math.sin(a)*d.ry*.2,a,l,s);d.C.push([P,h,0]);/* une branche, plus fine */if(P.length>6){const m=P[Math.floor(P.length*.45)],b=chemin(R,m[0],m[1],a+(HZ(s,9)<.5?-1:1)*(.7+.5*HZ(s,10)),l*.38,s+50);if(b.length>2)d.C.push([b,h*.5,.45])}})}
 d.C.forEach(([P,h,z],i)=>fente(c,P,cl((o-z)/(1-z)),h,T,d.sd+i,.55));
 let i=0;const A=[];R.forEach(L=>L.forEach(q=>{i++;const m=(q[0][0]+q[2][0])/2,y=(q[0][1]+q[2][1])/2,v=Math.hypot((m-d.x)/d.r,(y-d.y)/d.ry)+.36*(HZ(i,d.sd)-.5);if(v<1)A.push([q,i,1-v])}));if(!d.sansDalles)A.forEach(([q,i,k])=>dalle(c,d,q,i,k,cl(o*1.5)));
 c.restore();if(d.eclats&&o>=1)for(let i=0;i<d.eclats;i++){const a=HZ(i,d.sd+11)*6.283,v=.7+.6*HZ(i,d.sd+12);eclat(c,d.x+Math.cos(a)*d.r*v,d.y+2+Math.sin(a)*d.ry*v*.9,.35+.5*HZ(i,d.sd+13),i+d.sd,ECL[d.lieu])}}
const NY_=R=>{const L=R[R.length-1];return L[0][3][1]+1};
return{sol,rangs,chemin,fente,teinte,eclat,poly}})();
