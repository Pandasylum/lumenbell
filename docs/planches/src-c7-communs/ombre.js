/* ================= OM : la matière des esprits du C7 =================
   Tout ce qui est esprit, fantôme ou ombre passe par ici : le vrai dessin (boss, portrait, Premier) est peint à part, puis changé de matière. Jamais redessiné.
   calque(n, B, d, f) : une toile de travail, nommée n ; B = [x0, y0, x1, y1] dans le repère du dessin, d pixels par unité, f(g) dessine dedans.
   Tout dépend du temps donné : on peut s'arrêter et revenir. */
const OM=(()=>{const cl=v=>v<0?0:v>1?1:v,sm=v=>{v=cl(v);return v*v*(3-2*v)},lp=(a,b,k)=>a+(b-a)*k,w=(u,a,b)=>cl((u-a)/(b-a)),TAU=Math.PI*2,HZ=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},TO={};
function calque(n,B,d,f){const W=Math.ceil((B[2]-B[0])*d),H=Math.ceil((B[3]-B[1])*d);let q=TO[n];if(!q){q=TO[n]={e:document.createElement('canvas')};q.g=q.e.getContext('2d')}if(q.e.width<W||q.e.height<H){q.e.width=Math.max(q.e.width,W);q.e.height=Math.max(q.e.height,H)}
  const g=q.g;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.clearRect(0,0,q.e.width,q.e.height);g.setTransform(d,0,0,d,-B[0]*d,-B[1]*d);q.B=B;q.d=d;q.W=W;q.H=H;if(f){g.save();f(g);g.restore()}return q}
/* poser un calque dans un repère, décalé de dx, dy */
const pose=(c,q,dx,dy)=>c.drawImage(q.e,0,0,q.W,q.H,q.B[0]+(dx||0),q.B[1]+(dy||0),q.W/q.d,q.H/q.d);
const plein=(q,op,col)=>{const g=q.g;g.globalCompositeOperation=op;g.fillStyle=col;g.fillRect(q.B[0]-1,q.B[1]-1,q.W/q.d+2,q.H/q.d+2);g.globalCompositeOperation='source-over'};
const garde=(q,m,op)=>{q.g.globalCompositeOperation=op||'destination-in';pose(q.g,m);q.g.globalCompositeOperation='source-over'};
/* finesse : celle de l'écran, sans dépasser px pixels */
const fin=(c,s,B,px)=>{const m=c.getTransform();return Math.min(2,Math.hypot(m.a,m.b)*s,Math.sqrt((px||9e5)/((B[2]-B[0])*(B[3]-B[1]))))};
/* liseré : le bord du corps du côté dx, dy, d'une couleur, k d'épais */
function lisere(n,M,dx,dy,col){const q=calque(n,M.B,M.d,g=>{pose(g,M);g.globalCompositeOperation='destination-out';pose(g,M,dx,dy);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(M.B[0],M.B[1],M.W/M.d,M.H/M.d)});return q}
/* ce qui garde ses vraies couleurs : D = [[x, y, rayon, force], ...] ; F le dessin d'origine */
function vrai(n,F,D){return calque(n,F.B,F.d,g=>{for(const [x,y,r,a] of D){if(!(a>0))continue;const G=g.createRadialGradient(x,y,r*.25,x,y,r);G.addColorStop(0,`rgba(0,0,0,${Math.min(1,a)})`);G.addColorStop(.6,`rgba(0,0,0,${.8*Math.min(1,a)})`);G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}g.globalCompositeOperation='source-in';pose(g,F)})}
/* le bas se défait : de y0 (plein) à y1 (a) */
const fond=(q,y0,y1,a)=>{const G=q.g.createLinearGradient(0,y0,0,y1);G.addColorStop(0,'#000');G.addColorStop(1,`rgba(0,0,0,${a||0})`);q.g.globalCompositeOperation='destination-in';q.g.fillStyle=G;q.g.fillRect(q.B[0]-1,q.B[1]-1,q.W/q.d+2,q.H/q.d+2);q.g.globalCompositeOperation='source-over'};
/* une mèche : trait fin qui s'effile aux deux bouts et ondule ; L = points, e = épaisseur au milieu */
function meche(c,L,e,col,a){const n=L.length;if(a<=.01)return;const A=c.globalAlpha;c.globalAlpha=A*Math.min(1,a);c.fillStyle=col;c.beginPath();const G=[],D=[];for(let i=0;i<n;i++){const p=L[Math.max(0,i-1)],q=L[Math.min(n-1,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,h=e*.5*Math.pow(Math.sin(Math.PI*i/(n-1)),.8);G.push([L[i][0]-(q[1]-p[1])/l*h,L[i][1]+(q[0]-p[0])/l*h]);D.push([L[i][0]+(q[1]-p[1])/l*h,L[i][1]-(q[0]-p[0])/l*h])}G.concat(D.reverse()).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill();c.globalAlpha=A}
/* des mèches de brume qui montent du sol autour de x : l, largeur ; h, hauteur ; n, nombre */
function brume(c,x,y,t,l,h,n,col,a,sd){for(let i=0;i<n;i++){const v=.16+.14*HZ(i,sd+1),q=(t*v+HZ(i,sd))%1,X=x+(HZ(i,sd+2)-.5)*l,L=[],s=HZ(i,sd+3)<.5?-1:1,z=h*(.5+.5*HZ(i,sd+4));for(let j=0;j<=9;j++){const u=j/9;L.push([X+s*(9*Math.sin(u*3.4+i+t*.6)*u+10*q)+(X-x)*.2*u,y-z*q*.7-z*.8*u*(1-.3*q)])}meche(c,L,(1.2+2.4*HZ(i,sd+5))*(1-.5*q),col,a*Math.sin(Math.PI*q))}}
/* piste : clés [t, {champs}, allure] ; un champ absent garde sa valeur. allure 'in' : part doucement et frappe ; 'out' : part vite et se pose ; 'lin' : constant ; sinon doux */
function piste(K,base){const F=[];let P={...base};for(const [t,o,e] of K){P={...P,...o};F.push([t,P,e])}return t=>{if(t<=F[0][0])return F[0][1];for(let i=0;i<F.length-1;i++){const [a,A]=F[i],[b,Z,e]=F[i+1];if(t<b){const u=(t-a)/(b-a),k=e==='in'?u*u*u:e==='out'?1-(1-u)*(1-u)*(1-u):e==='vif'?u*u:e==='lin'?u:u*u*(3-2*u),R={};for(const n in Z)R[n]=typeof Z[n]==='number'?lp(A[n],Z[n],k):Z[n];return R}}return F[F.length-1][1]}}
/* ---------- la casse ---------- N : morceaux d'un corps, contigus, bords brisés ; partagés entre voisins, donc aucun jour tant que rien n'est parti */
const GR={};function morceaux(B,nx,ny,sd){const id=B.join()+nx+ny+sd;if(GR[id])return GR[id];const W=(B[2]-B[0])/nx,H=(B[3]-B[1])/ny,V=(i,j)=>[B[0]+W*(i+(i>0&&i<nx?(HZ(i*31+j,sd)-.5)*.75:0)),B[1]+H*(j+(j>0&&j<ny?(HZ(i*17+j*7,sd+1)-.5)*.75:0))],
   bord=(a,b,h)=>{const L=[];for(const [u,k] of [[.3,1],[.62,-1]]){const z=(HZ(h,sd+u*10)-.5)*.3*k;L.push([lp(a[0],b[0],u)-(b[1]-a[1])*z,lp(a[1],b[1],u)+(b[0]-a[0])*z])}return L},hh=(i,j)=>bord(V(i,j),V(i+1,j),i*91+j*13),vv=(i,j)=>bord(V(i,j),V(i,j+1),i*57+j*29+500),L=[];
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const P=[V(i,j),...hh(i,j),V(i+1,j),...vv(i+1,j),V(i+1,j+1),...hh(i,j+1).reverse(),V(i,j+1),...vv(i,j).reverse()];
    /* un sur deux est refendu en travers */const z=i*nx+j;if(HZ(z,sd+3)<.65){const A=HZ(z,sd+4)<.5?[0,6]:[3,9];const m=bord(P[A[0]],P[A[1]],z+900);L.push([...P.slice(A[0],A[1]+1),...m.slice().reverse()],[...P.slice(A[1]),...P.slice(0,A[0]+1),...m])}else L.push(P)}
  return GR[id]=L.map((P,k)=>({P,k,c:[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length]}))}
const chemin=(g,P)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
/* O : le corps peint (calque) ; u secondes depuis le coup ; h point touché ; o {vite: étendue par seconde, sens: angle du souffle, chaud: couleur du coup, sol: y du sol} */
function casse(c,O,u,h,o){o=o||{};const S=morceaux(O.B,o.nx||8,o.ny||8,o.sd||3),V=o.vite||620,an=o.sens==null?-.25:o.sens,part=p=>.02+Math.hypot(p.c[0]-h[0],p.c[1]-h[1])/V+.1*HZ(p.k,8),D=o.dur||1.15;
  const R=calque('casse',O.B,O.d,g=>{pose(g,O);g.globalCompositeOperation='destination-out';for(const p of S)if(u>=part(p)){chemin(g,p.P);g.fill();g.lineWidth=.8;g.stroke()}
    /* le jour du coup entre par la cassure : le bord de ce qui reste prend la lumière, puis s'éteint */g.globalCompositeOperation='source-atop';g.lineJoin='round';for(const p of S){const v=u-part(p);if(v>=0&&v<.5)for(const [l,a] of [[9,.16],[4.5,.34],[1.8,.9]]){g.globalAlpha=a*(1-v/.5);g.strokeStyle=o.chaud||'#ffcf7a';g.lineWidth=l;chemin(g,p.P);g.stroke()}}});
  pose(c,R);
  for(const p of S){const v=u-part(p);if(v<0||v>D)continue;const q=v/D,z=HZ(p.k,9),a=an+(HZ(p.k,10)-.5)*1.7+Math.atan2(p.c[1]-h[1],p.c[0]-h[0])*.25,s=(90+230*z)*(1-Math.exp(-v*2.6))/1.6,X=Math.cos(a)*s,sol=(o.sol==null?1e9:o.sol)-p.c[1]-6,gc=430*(.55+.45*HZ(p.k,11)),Y=Math.min(sol,Math.sin(a)*s+gc*v*v),vl=Math.min(v,Math.sqrt(Math.max(0,sol-Math.sin(a)*s)/gc));/* il tombe de tout son poids, se pose, puis s'efface */
    c.save();c.globalAlpha*=1-sm(w(q,.62,1));c.translate(p.c[0]+X,p.c[1]+Y);c.rotate((HZ(p.k,12)-.5)*4.4*vl);const k=1-.3*sm(w(q,.5,1));c.scale(k,k);c.translate(-p.c[0],-p.c[1]);chemin(c,p.P);c.clip();pose(c,O);if(v<.35){c.globalAlpha*=1-v/.35;c.globalCompositeOperation='lighter';c.globalAlpha*=.35;pose(c,O)}c.restore();
    /* il se défait en mèches */if(p.k%2===0&&q>.4){const L=[],x=p.c[0]+X,y=p.c[1]+Y;for(let j=0;j<=8;j++){const m=j/8;L.push([x-X*.22*m+9*Math.sin(m*3+p.k+v*2)*m,y-(26+50*z)*q*m-Y*.12*m])}meche(c,L,(7+9*z)*(1-q),o.col||'#1a2750',.75*sm(w(q,.4,.55))*(1-q))}}
  return u>part({c:[O.B[2],O.B[3]],k:1})+D}
return{cl,sm,lp,w,TAU,HZ,calque,pose,plein,garde,fin,lisere,vrai,fond,meche,brume,piste,morceaux,casse}})();
