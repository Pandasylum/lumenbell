/* ---------- ORB : ce qui entoure le Veilleur tourne vraiment autour de lui (décision docs/decisions/2026-12-23-c4-orbites.md) ----------
   L'orbite est vue un peu d'en haut. z = -1 au plus loin : plus petit, plus sombre, peint AVANT le Veilleur ; z = 1 au plus près : plus grand, plus clair, peint APRÈS.
   L'anneau se ferme quand il faut tenir ; pendant le tenir, tout accélère et se resserre. Rien ne traverse le Veilleur. */
const ORB=(()=>{const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,cl=(v,a,b)=>Math.max(a==null?0:a,Math.min(b==null?1:b,v)),w=(t,a,b)=>cl((t-a)/((b-a)||1)),sm=v=>v*v*(3-2*v),lp=(a,b,u)=>a+(b-a)*u,HZ=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},AP=.3,O={cl,w,sm,lp,HZ};
/* un point de l'orbite : centre, sol, angle, rayon, hauteur ; rend x, y, z */
O.pt=(cx,sol,a,R,h)=>{const z=sin(a);return[cx+cos(a)*R*(1+.07*z),sol-h+z*R*AP,z]};
O.prof=z=>1+.42*z;
/* longs traits de vent couchés sur l'orbite, effilés aux deux bouts ; dos : la moitié lointaine */
O.vents=(c,cx,sol,t,o,dos)=>{if(o.al<=0)return;for(let i=0;i<o.n;i++){const e=HZ(i,1),q=HZ(i,2),a0=i/o.n*TAU+e*.5+o.a*(1+.1*q),R=o.R+e*30,h=8+((i*4)%o.n)/o.n*o.H,L=.75+q*.5,n=9,up=[],dn=[];
  for(let k=0;k<=n;k++){const g=a0-L*k/n,P=O.pt(cx,sol,g,R,h+k*1.5);if((P[2]<0)!==!!dos){if(up.length)break;continue}const y=sin(Math.PI*Math.min(1,k/n*1.15+.02))*(2.2+2.8*O.prof(P[2]));up.push([P[0],P[1]-y*.5]);dn.push([P[0],P[1]+y*.5])}
  if(up.length<2)continue;c.fillStyle='rgba('+(dos?'74,122,164,':'214,238,248,')+(dos?.5:.62)*o.al+')';c.beginPath();up.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));dn.reverse().forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fill()}};
/* l'ombre que l'anneau pose sur la dalle */
O.ombre=(c,cx,sol,R,al)=>{if(al<=0)return;c.fillStyle='rgba(3,9,24,'+al+')';c.beginPath();c.ellipse(cx,sol+2,R*1.12,R*1.12*AP,0,0,TAU);c.ellipse(cx,sol+2,R*.72,R*.72*AP,0,0,TAU,true);c.fill('evenodd')};

return O})();
/* ---------- FEU4 : un feu peint comme le reste du chapitre, en quatre tons mats ----------
   Des masses à bords roulés qui se déplacent et se défont. Tout sort d'une graine ; aucun flou, aucun contour. */
const FEU4=(()=>{const TAU=Math.PI*2,{rn,cl}=K4,sin=Math.sin,cos=Math.cos,HZ=ORB.HZ,FEU=['#8e2418','#d4501f','#ff9a35','#ffe08a'],LA=[1,.74,.48,.22];
/* ---- flux : une matière qui roule le long d'un trajet. X(u) donne le point ; W(u) la demi-largeur ; k0 et k1 la part visible ; o : tons, al, v vitesse des vagues, dents (pointes du front), n pas, vol morceaux détachés, seul (ne peindre qu'un ton, pour fondre plusieurs langues) */
const HX=new Float32Array(80),BX=new Float32Array(80),DX=new Float32Array(80);
const DENT=[.8,.2,.42,.05,.5,.75,.1,.3,-.05,1,-.34,.28,-.5,.6,-.8,.12];
function flux(c,X,W,k0,k1,t,o){o=o||{};const al=o.al==null?1:o.al;if(k1-k0<.015||al<=0)return;const T=o.tons||FEU,N=o.n||12,v=o.v||2.6,g=c.globalAlpha,gr=o.roule==null?.3:o.roule,dn=o.dents==null?1:o.dents,J=o.couches||4;c.globalAlpha=g*al;
  for(let j=o.seul==null?0:o.seul;j<(o.seul==null?J:o.seul+1);j++){const L=LA[j],e1=k1-(k1-k0)*j*.05,e0=k0+(k1-k0)*j*.03,m=(t*v+j*.31)%1;let ux=1,uy=0,px=0,py=0,wf=0;
    for(let i=0;i<=N;i++){const s=i===0?0:i===N?1:(i-1+m)/(N-1),u=e0+(e1-e0)*s,p=X(u),a=X(Math.max(0,u-.012)),b=X(Math.min(1,u+.012)),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,q=i-Math.floor(t*v+j*.31),w=W(u)*L*(o.plein?1:Math.min(1,s*3.2+.1)),h=w*(1+.24*sin(q*2.3+j)),d=w*(1+.24*sin(q*1.9+j+2));
      ux=dx/l;uy=dy/l;px=p[0];py=p[1];wf=w;HX[i*2]=px-uy*h;HX[i*2+1]=py+ux*h;BX[i*2]=px+uy*d;BX[i*2+1]=py-ux*d;DX[i*2]=ux;DX[i*2+1]=uy}
    c.fillStyle=T[j];c.beginPath();c.moveTo(HX[0],HX[1]);
    for(let i=1;i<=N;i++){const x=HX[i*2],y=HX[i*2+1],vx=DX[i*2],vy=DX[i*2+1],k=W(e0+(e1-e0)*i/N)*L*gr;c.quadraticCurveTo((HX[i*2-2]+x)/2-vy*k+vx*k,(HX[i*2-1]+y)/2+vx*k+vy*k,x-vx*k*.4,y-vy*k*.4)}
    if(dn>0)for(let i=0;i<16;i+=2){const z=DENT[i+1]*dn*wf*(1.5+.35*sin(t*23+i*1.7+j)),n=DENT[i]*wf*1.05;c.lineTo(px-uy*n+ux*z,py+ux*n+uy*z)}
    else c.quadraticCurveTo(px+ux*wf*1.3,py+uy*wf*1.3,BX[N*2],BX[N*2+1]);
    for(let i=N-1;i>=0;i--){const x=BX[i*2],y=BX[i*2+1],vx=DX[i*2],vy=DX[i*2+1],k=W(e0+(e1-e0)*i/N)*L*gr;c.quadraticCurveTo((BX[i*2+2]+x)/2+vy*k+vx*k,(BX[i*2+3]+y)/2-vx*k+vy*k,x,y)}
    c.closePath();c.fill()}
  /* morceaux arrachés aux bords, emportés vers l'arrière */
  const M=o.seul!=null?0:o.vol==null?7:o.vol;for(let i=0;i<M;i++){const q=(t*1.9+i*.387)%1,u=k0+(k1-k0)*(.95-.75*((i*.618)%1)-.18*q),p=X(cl(u)),a=X(Math.max(0,u-.02)),dx=p[0]-a[0],dy=p[1]-a[1],l=Math.hypot(dx,dy)||1,sd=i%2?1:-1,w=W(cl(u)),d=w*(.8+q*1.1),z=(w*.34+2)*(1-q);if(u<=k0||z<.8)continue;meche(c,p[0]-dy/l*d*sd,p[1]+dx/l*d*sd-(o.monte==null?10:o.monte)*q,z,Math.atan2(dy,dx)+sd*(.5+q),T[i%3?1:2])}
  c.globalAlpha=g}
/* mèche : une petite langue détachée, courbe, effilée derrière elle */
function meche(c,x,y,z,a,col){const A=cos(a)*z,B=sin(a)*z;c.fillStyle=col;c.beginPath();c.moveTo(x+A,y+B);c.quadraticCurveTo(x-B*.75,y+A*.75,x-A*1.9-B*.5,y-B*1.9+A*.5);c.quadraticCurveTo(x+B*.25-A*.3,y-A*.25-B*.3,x+B*.6,y-A*.6);c.quadraticCurveTo(x+A*.8+B*.5,y+B*.8-A*.5,x+A,y+B);c.fill()}
/* ---- masse : boule de matière vive, bord en langues qui remontent ; k0 à 3 : nombre de tons encore vivants ; dir : d'où elle vient */
function masse(c,x,y,r,t,o){if(r<1)return;o=o||{};const T=o.tons||FEU,n=o.n||13,g=c.globalAlpha,mx=(o.fx||0),my=o.fy==null?-1:o.fy;c.globalAlpha=g*(o.al==null?1:o.al);for(let j=o.j0||0;j<(o.jn||4);j++){const R=r*[1,.77,.53,.28][j],ox=-mx*r*.1*j,oy=-my*r*.1*j;c.fillStyle=T[j];c.beginPath();
    for(let i=0;i<=n;i++){const q=i%n,a=q/n*TAU+(o.rot||0)+t*(j%2?-.5:.4),A=(i-.5)/n*TAU+(o.rot||0)+t*(j%2?-.5:.4),v=Math.max(0,cos(a)*mx+sin(a)*my),l=R*(1+.12*sin(q*2.7+t*13+j)+.62*v*v*(.7+.3*sin(t*17+q*2.1))),px=x+ox+cos(a)*l+mx*R*.35*v,py=y+oy+sin(a)*l+my*R*.35*v,k=R*.88,X=x+ox+cos(A)*k,Y=y+oy+sin(A)*k;i?c.quadraticCurveTo(X,Y,px,py):c.moveTo(px,py)}c.fill()}c.globalAlpha=g}
/* plusieurs langues peintes ton par ton, donc fondues en une seule masse. L : [X, W, k0, k1, phase, force des tons 0 à 3] */
function fondu(c,L,t,o){for(let j=0;j<4;j++)for(const [X,W,k0,k1,ph,F] of L){const f=F?F[j]:1;if(f>.04)flux(c,X,u=>W(u)*f,k0,k1,t+ph,Object.assign({seul:j},o))}}
/* braises : elles filent, freinent, puis montent en se tordant */
function braises(c,x,y,d,o){const vie=o.vie||1;if(d<0||d>vie)return;const q=rn(o.seed||9);for(let i=0;i<(o.n||16);i++){const h=q(),h2=q(),a=(o.dir==null?0:o.dir)+(h-.5)*(o.ouv==null?TAU:o.ouv),L=vie*(.45+.55*h2);if(d>L)continue;const e=d/L,s=1-Math.pow(1-e,2.4),D=(o.R||120)*(.35+h2)*s,X=x+cos(a)*D+sin(d*9+i)*5*e,Y=y+sin(a)*D*.85-70*e*e*(.4+h)+(o.g||0)*d*d,l=(1.2+3.4*(1-e))*(.6+.7*h);c.fillStyle=i%3?(e<.5?'#ffc768':'#ff9a35'):(e<.6?'#fff3cf':'#d4501f');const b=a+(e>.5?-.9*(e-.5):0),A=cos(b)*l*2.1*(1-e*.6),B=sin(b)*l*2.1*(1-e*.6)-l*e;c.beginPath();c.moveTo(X+A,Y+B);c.lineTo(X-B*.3,Y+A*.3);c.lineTo(X-A*.8,Y-B*.8);c.lineTo(X+B*.3,Y-A*.3);c.fill()}}
return{flux,masse,fondu,braises}})();
