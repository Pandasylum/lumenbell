/* ---------- la pierre du Hub : les six tours, leurs baies, les blocs du rempart ----------
   Rien n'y est à soi : les murs et les ardoises sont LB.vol.nappe, les blocs vus de près LB.pierre, le rocher LB.vol.rocher, la cloche LB.cloches. Tout est cuit par 09-hub-scene.js.
   Repère d'une tour : pied en 0, y vers le haut négatif ; pt(a, y, q) = le point à l'angle a, rayon q, vu d'un œil à la hauteur eye. */
const HUB_P=(()=>{const {TAU,cl,lp,rn,lg,poly,mx,css,ramp,nappe}=LB.vol,Q2=Math.PI/2;
const hx=a=>'#'+a.map(v=>v.toString(16).padStart(2,'0')).join(''),pals=new Map();
/* les trois tons de LB.pierre, tirés d'une rampe */
const pal=(R,lis,nuit,grain)=>{let p=pals.get(R);if(!p){p={pal:[hx(ramp(R,.06)),hx(ramp(R,.5)),hx(ramp(R,.96))],lis:lis||'226,234,255',nuit:nuit||'6,9,24',grain:grain==null?.6:grain,libre:1};pals.set(R,p)}return p};
/* un bloc sur le quadrilatère [haut gauche, haut droit, bas droit, bas gauche] ; z : taille du grain (px), g : côté du jour, vif : arêtes de 0 (usées) à 1 */
function bloc(c,p,k,q,g,R,z,vif){z=z||1;const l=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]),h=(Math.abs(p[3][1]-p[0][1])+Math.abs(p[2][1]-p[1][1]))/2;if(l<1.2||h<1.2)return;c.save();c.scale(z,z);
  LB.pierre(c,(u,v)=>[lp(lp(p[3][0],p[2][0],u),lp(p[0][0],p[1][0],u),v)/z,lp(lp(p[3][1],p[2][1],u),lp(p[0][1],p[1][1],u),v)/z],l/z,h/z,cl(k),q,p[1][0]<p[0][0]?-g:g,vif==null?pal(R):{...pal(R),vif});c.restore()}
/* un pavé courbe : F(u, v) sa face, v vers le haut de l'image ; l, h sa taille */
const pave=(c,F,l,h,k,q,g,R,z)=>{c.save();c.scale(z,z);LB.pierre(c,(u,v)=>{const a=F(u,v);return[a[0]/z,a[1]/z]},l/z,h/z,cl(k),q,g,pal(R));c.restore()};
const trait=(c,L,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
/* le bord que prend la lune : un fil par morceaux, plus ou moins vif, jamais un trait d'un seul tenant */
const fil=(c,L,col,a,w,sd)=>{const r=rn(sd);for(let i=0;i<L.length-1;i++){const k=.35+.65*r();if(k<.45)continue;trait(c,[L[i],L[i+1]],css(col,a*k),w*(.6+.5*k))}};
/* un mur rond : o {eye, D, side, R, prof(y), y0, y1, hh, sw, seed, lum(a, y), ecaille} */
function rond(c,o){const {eye,D,prof,y0,y1}=o,s=o.side,W=Math.PI*Math.max(prof(y0),prof(y1)),H=y0-y1,pt=(a,y,q)=>{q=q==null?prof(y):q;return[Math.sin(a)*q,y+Math.cos(a)*q*(y-eye)/D]},
    lum=o.lum||(a=>{const n=Math.sin(a)*s;return .2+.1*Math.cos(a)+.56*Math.pow(Math.max(0,(n-.1)/.9),1.5)-.07*Math.max(0,-n)});
  nappe(c,(u,v)=>pt(-Q2+u/W*Math.PI,y0-v),W,H,{R:o.R,hh:o.hh,sw:o.sw,j:o.j||.5,bruit:o.bruit==null?.11:o.bruit,seed:o.seed,n:10,ecaille:o.ecaille,fond:o.fond==null?.1:o.fond,ton:(u,v)=>lum(-Q2+u/W*Math.PI,y0-v)});
  /* il tourne : une seule ombre court d'un bord à l'autre, par-dessus les pierres */
  {const L=[];for(let i=0;i<=8;i++)L.push(pt(-Q2,lp(y0,y1,i/8)));for(let i=1;i<=10;i++)L.push(pt(-Q2+Math.PI*i/10,y1));for(let i=1;i<=8;i++)L.push(pt(Q2,lp(y1,y0,i/8)));for(let i=1;i<=10;i++)L.push(pt(Q2-Math.PI*i/10,y0));
   const w=W/Math.PI,g=c.createLinearGradient(-w*s,0,w*s,0);for(const [u,z] of [[0,.36],[.12,.2],[.3,.16],[.55,.1],[.8,0],[1,0]])g.addColorStop(u,'rgba(5,7,20,'+z+')');poly(c,L,g)}return pt}
/* une moulure : un anneau plein, sa face, son dessus au jour */
function moulure(c,o,y0,y1,q){const R=o.R,s=o.side,n=16;for(let i=0;i<n;i++){const a=-Q2+Math.PI*i/n,b=a+Math.PI/n+.012,m=Math.max(0,Math.sin((a+b)/2)*s),P=(t,y,z)=>[Math.sin(t)*z,y+Math.cos(t)*z*(y-o.eye)/o.D];
    poly(c,[P(a,y0,q),P(a,y1,q),P(b,y1,q),P(b,y0,q)],css(ramp(R,.24+.5*m+((i*7)%5-2)*.014)));poly(c,[P(a,y1+.55,q),P(a,y1,q),P(b,y1,q),P(b,y1+.55,q)],css(ramp(R,.42+.5*m),.85));poly(c,[P(a,y0,q),P(a,y0-.5,q),P(b,y0-.5,q),P(b,y0,q)],css(ramp(R,.05),.6));if(i%3===1)trait(c,[P(a,y0-.3,q),P(a,y1+.4,q)],css(ramp(R,.06),.55),.35)}}
/* le contour d'une baie en plein cintre : pied y0, naissance y1, demi-largeur w, hauteur du cintre h */
const cintre=(x,y0,y1,w,h,n)=>{const L=[[x-w,y0,-1,0],[x-w,y1,-1,0]];for(let i=1;i<n;i++){const t=Math.PI*i/n;L.push([x-Math.cos(t)*w,y1-Math.sin(t)*h,-Math.cos(t),-Math.sin(t)])}L.push([x+w,y1,1,0],[x+w,y0,1,0]);return L};
const chemin=L=>{const p=new Path2D();L.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
/* le cadre de pierre d'une baie : montants en assises, claveaux, clef ; e sa largeur */
function cadre(c,L,e,R,s,sd,v){const r=rn(sd),n=L.length,P=(i,f,k)=>{const a=L[i],b=L[i+1];return[lp(a[0],b[0],f)+lp(a[2],b[2],f)*k,lp(a[1],b[1],f)+lp(a[3],b[3],f)*k]};poly(c,[...L.map(q=>[q[0]+q[2]*(e+.55),q[1]+q[3]*(e+.55)])],css(ramp(R,.04),.75));
  const cale=(i,f,g,kk)=>{const m=P(i,(f+g)/2,1),o=P(i,(f+g)/2,0),nx=m[0]-o[0],ny=m[1]-o[1],t=v+.2*Math.max(0,nx*s)-.05*Math.max(0,-nx*s)+.1*Math.max(0,-ny)+(r()-.5)*.13,A=P(i,f,.1),B=P(i,g,.1),C=P(i,g,e*kk),D=P(i,f,e*kk);poly(c,[A,B,C,D],css(ramp(R,t)));trait(c,[D,C],css(ramp(R,t+.22),.75),.4);trait(c,[A,B],css(ramp(R,t-.2),.8),.45)};
  for(let i=0;i<n-1;i++){const m=i===0||i===n-2?4:1;for(let j=0;j<m;j++)cale(i,(j+.05)/m,(j+.95)/m,i===(n-2)/2?1.35:m>1&&j%2?1.25:1)}}
/* la grande baie de la chambre des cloches. C : [fond, milieu, cœur] de la lumière ; on : elle brille. La pièce est creuse : l'épaisseur du mur, l'autre baie au fond, le sommier qui porte la cloche */
function baie(c,porte,R,s,C,on,eye){const L=cintre(0,-95,-111.5,7.4,9,9);cadre(c,L,2.5,R,s,7,.36);c.save();c.clip(porte);
  const g=c.createRadialGradient(0,-98,.5,0,-103,19);g.addColorStop(0,css(C[2]));g.addColorStop(.3,css(mx(C[2],C[1],.55)));g.addColorStop(.62,css(C[1]));g.addColorStop(1,css(C[0]));c.fillStyle=g;c.fillRect(-9,-122,18,28);
  /* le mur du fond, sa baie ouverte sur la nuit */
  {const F=chemin(cintre(-s*.6,-95,-108,3.1,4.6,6));c.fillStyle=css(on?mx(C[0],'#0b1026',.35):'#141a30',on?.62:.8);c.fill(F);c.fillStyle=on?css(C[2],.16):'rgba(150,168,214,.16)';c.fillRect(-9,-97.4,18,.5)}
  /* le plafond se perd dans le noir ; le sommier */
  c.fillStyle=lg(c,0,-121,0,-110,[[0,'rgba(5,7,18,.85)'],[1,'rgba(5,7,18,0)']]);c.fillRect(-9,-122,18,13);poly(c,[[-8,-116.6],[8,-116.6],[8,-118.9],[-8,-118.9]],on?css(mx(C[0],'#1a0f12',.4)):'#1b2033');poly(c,[[-8,-116.5],[8,-116.5],[8,-117],[-8,-117]],on?css(C[1],.75):'rgba(160,176,214,.35)');
  /* l'épaisseur du mur : les deux joues, le dessous du cintre, l'appui */
  for(const d of[-1,1]){const l=on?.52:.2+(d===-s?.28:0);poly(c,[[d*7.6,-95],[d*7.6,-111.5],[d*5.9,-111],[d*5.9,-96.2]],on?css(mx(ramp(R,l),C[1],.62)):css(ramp(R,l)));for(let i=1;i<4;i++)trait(c,[[d*7.4,-95-i*4.2],[d*5.9,-96-i*3.8]],css(ramp(R,.06),.5),.35)}
  {const A=cintre(0,-111.5,-111.5,7.6,9.2,9),B=cintre(0,-111,-111,5.9,7.6,9);poly(c,[...A.map(q=>[q[0],q[1]]),...B.map(q=>[q[0],q[1]]).reverse()],on?css(mx(ramp(R,.3),C[1],.45)):css(ramp(R,.1)))}
  poly(c,[[-7.6,-94.8],[7.6,-94.8],[5.9,-96.5],[-5.9,-96.5]],on?css(mx(ramp(R,.7),C[2],.6)):css(ramp(R,.42)));c.restore();
  /* l'appui, saillant */poly(c,[[-10.2,-92.2],[10.2,-92.2],[10.2,-94],[-10.2,-94]],css(ramp(R,.3)));poly(c,[[-10.2,-94],[10.2,-94],[9.2,-95.1],[-9.2,-95.1]],on?css(mx(ramp(R,.72),C[2],.42)):css(ramp(R,.7)));trait(c,[[-10,-94],[10,-94]],css(ramp(R,.86),.6),.4)}
/* une baie étroite, de biais ou de face : cadre, creux, sa lumière au fond */
function fente(c,x,y0,y1,w,R,s,C,sd,v,biais){const L=cintre(x,y0,y1,w,w*1.7,5);cadre(c,L,1.15,R,s,sd,v);c.save();c.clip(chemin(L));const d=biais||-s;c.fillStyle=css(ramp(R,.12));c.fillRect(x-w-1,y1-w*2,w*2+2,y0-y1+w*3);
  if(C){c.fillStyle=lg(c,0,y1-w,0,y0,[[0,css(C[1],.75)],[.6,css(mx(C[1],C[2],.4))],[1,css(mx(C[1],C[2],.85))]]);c.fillRect(x-w-1,y1-w*2,w*2+2,y0-y1+w*3)}else{c.fillStyle='#070a18';c.fillRect(x-w-1,y1-w*2,w*2+2,y0-y1+w*3)}
  poly(c,[[x+d*w,y0+1],[x+d*w,y1-w*2],[x+d*w*.35,y1-w*2],[x+d*w*.35,y0+1]],C?css(mx(ramp(R,.5),C[1],.5)):css(ramp(R,d===-s?.44:.16)));c.restore();poly(c,[[x-w-1.3,y0+1.1],[x+w+1.3,y0+1.1],[x+w+1.3,y0],[x-w-1.3,y0]],css(ramp(R,v+.16)))}
/* la cloche d'une baie : la cloche commune, en fer quand la tour dort ; cuite une fois, posée d'un seul tenant tant qu'elle ne sonne pas */
const CL={};
function cloche(c,on,a,rel,vive){const n=on?1:0;let q=CL[n];if(!q||!q.fixe.width){const sp=LB.cloches.sprite({grp:'k'},{on:!!on,nue:1,k:.7});q=CL[n]={sp,fixe:LB.cacheLayer(150,130,x=>LB.cloches.pose(x,sp,75,10,1,0,0),{k:.7})}}const z=.112;
  c.save();c.translate(0,-117.2);if(vive)LB.cloches.pose(c,q.sp,0,0,z,a,rel);else{c.rotate(a);c.scale(z,z);c.drawImage(q.fixe,-75,-10,150,130)}c.restore()}
return{bloc,pave,trait,fil,rond,moulure,baie,fente,cloche,chemin,pal}})();
