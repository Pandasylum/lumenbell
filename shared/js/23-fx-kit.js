/* Kit commun des effets de feu (LB.fx) : flamme découpée, fumée, braises, étincelle. Sortis du C1 (COLFX.flamme) et du hub (VFX_T) au lot 2 de la refonte VFX.
   Aplats nets, aucun flou, aucun canvas ni tableau créé pendant une image. Le temps t vient de l'appelant (0 = figé, mouvement réduit).
   Les réglages (nombre, durée, portée) restent dans la table de l'appelant (hub : VFX_T.fire, VFX_T.spark ; C1 : tables du boss). */
LB.fx=(()=>{
const cl=v=>v<0?0:v>1?1:v,TAU=Math.PI*2;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
/* flamme découpée, trois tons et un cœur clair : (x, y) pied, w largeur, h hauteur, l inclinaison, ph phase du vacillement, a opacité (1 par défaut) */
function flamme(c,x,y,w,h,l,ph,a){const g=c.globalAlpha;c.globalAlpha=a==null?1:a;LB.matiere.foyer(c,x,y,w*1.2,h*1.1,ph/7,3,l);c.globalAlpha=g}
/* fumée mate : K = {n, life, rise, drift, r:[min,max], ton (matière de LB.matiere, la suie d'ordinaire)}, (x0, y0) pied de la colonne, f intensité (0 à 1), t horloge, s0 décalage horizontal de départ */
function fumee(c,K,t,x0,y0,f){for(let i=0;i<K.n;i++){const v=(t/K.life+i/K.n)%1,r=K.r[0]+v*(K.r[1]-K.r[0]);LB.matiere.nuage(c,K.ton||'suie',[[x0+Math.pow(v,1.4)*K.drift+Math.sin(t*.7+i*2)*3*v,y0-v*K.rise,r*1.35]],.34,.8*Math.min(1,v*6)*(1-v)*f)}}
/* braises : carrés qui montent et s'éteignent. K = {n, life, rise, spread}, y0 : hauteur de départ, px : côté d'un carré (en pixels de l'écran / échelle), seed fixe */
function braises(c,K,t,x0,y0,f,px,seed){const r=rnd(seed||31);for(let i=0;i<K.n;i++){const v=((t/K.life+r())%1),ex=x0+(r()-.5)*K.spread+Math.sin(t*1.3+i)*4*v+v*10,ey=y0-v*K.rise-r()*24;
  c.globalAlpha=(1-v)*f;c.fillStyle=i%2?'#ffe08a':'#ff9a35';c.fillRect(ex,ey,px,px)}}
/* ---- le feu qui roule (refonte de la DA, 21 déc. 2026, planche docs/planches/c1-p1-da-plus.html) : jet et langue (matière commune, 29-matiere.js), ruban en quatre tons mats, bords écrits dans EH / EB. */
const TONS=['#8e2418','#d4501f','#ff9a35','#ffe08a'],EH=new Float32Array(32),EB=new Float32Array(32);
/* jet : nappe qui roule de o vers f (points), wd demi-largeur au front, t horloge (0 : figé), a opacité ; peint par LB.matiere.souffle */
function jet(c,o,f,wd,t,a){const g=c.globalAlpha,dx=f[0]-o[0],dy=f[1]-o[1];if(Math.hypot(dx,dy)<8)return;c.globalAlpha=g*(a==null?1:a);LB.matiere.souffle(c,u=>[o[0]+dx*u,o[1]+dy*u+Math.sin(t*17-u*8)*6*u*u],u=>5+Math.pow(u,.8)*wd,0,1,t||0);c.globalAlpha=g}
/* langue de feu le long d'une courbe P (4 points) : part visible k0..k1, demi-largeur wd, z épaisseur (0 à 1). Un souffle paré se fend ainsi sur la garde */
function langue(c,P,wd,k0,k1,z,t){if(k1-k0<.05||z<.05)return;const q=u=>{const v=1-u;return[0,1].map(k=>v*v*v*P[0][k]+3*v*v*u*P[1][k]+3*v*u*u*P[2][k]+u*u*u*P[3][k])};
    LB.matiere.souffle(c,q,u=>wd*z*Math.pow(Math.sin(Math.min(1,.18+(u-k0)/(k1-k0)*.82)*Math.PI),.7)+1,k0,k1,t,'feu',{nl:7,nf:5,fum:0,front:4})}
/* ruban derrière un projectile : px(v), py(v) trajet (v de 0 à 1), de v0 (queue, fine) à v1 (tête), z épaisseur (0 à 1), tons [[demi-largeur, couleur, part de la longueur]] */
const RUBAN={or:[[11,'#a83c1c',1],[8,'#f2a43a',.8],[4,'#fff0b8',.55]],feu:[[13,'#8e2418',1],[9,'#d4501f',.82],[5,'#ff9a35',.6],[2.4,'#ffe08a',.4]]};
const FONDU={},fondu=col=>FONDU[col]||(FONDU[col]=col[0]==='#'&&col.length===7?[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)).join():0);
/* la queue se défait : chaque ton naît transparent et monte vers la tête. Au-delà d'une demi-largeur de 7, ce n'est plus un ruban mais une coulée : la lumière commune (LB.matiere.clarte) dans les tons donnés */
const RT={},gamme=tons=>{const k=tons.map(q=>q[1]).join();if(!(k in RT)){const C=tons.map(q=>q[1]),n=C.length;RT[k]=C.every(fondu)?['#'+[1,3,5].map(i=>Math.round(parseInt(C[0].slice(i,i+2),16)*.45).toString(16).padStart(2,'0')).join(''),C[0],C[Math.min(1,n-1)],C[n>3?2:Math.min(1,n-1)],C[n-1],C[n-1]]:0}return RT[k]};
function ruban(c,px,py,v0,v1,z,t,tons){if(z<.05)return;tons=tons||RUBAN.or;const H=[px(v1),py(v1)],gros=tons[0][0]*z,N=gros>4?15:9,part=j=>gros>4&&j>N-4?[1,.98,.93,.86][N-j]:j/N;
  if(gros>7&&gamme(tons)){const P=[],n=18;for(let j=0;j<=n;j++){const v=v0+(v1-v0)*j/n;P.push([px(v),py(v)])}
    /* un trajet qui se casse (un rebond, une arme qui repart) s'arrondit : la lumière coule, elle ne se plie pas */for(let k=0;k<2;k++)for(let j=1,a=P[0];j<n;j++){const p=P[j],b=P[j+1],q=[(a[0]+2*p[0]+b[0])/4,(a[1]+2*p[1]+b[1])/4];a=p;P[j]=q}
    for(let j=0;j<=n;j++){const u=j/n,a=P[Math.max(0,j-1)],b=P[Math.min(n,j+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;P[j].push(-dy/l,dx/l,gros*(.08+.92*Math.pow(u,1.2))*(u>.9?Math.sqrt(1-Math.pow((u-.9)/.105,2)):1))}
    if(LB.matiere.lame){LB.matiere.lame(c,v=>{const m=v*n,i=Math.min(n-1,m|0),r=m-i;return[P[i][0]+(P[i+1][0]-P[i][0])*r,P[i][1]+(P[i+1][1]-P[i][1])*r]},gros*2.2,1,t,gamme(tons));return}if(LB.matiere.clarte(c,P,t,gamme(tons),{f:640,libre:1}))return}
  for(const [w,col,l] of tons){const s=v1-(v1-v0)*l;if(v1-s<.02)continue;
    for(let j=0;j<=N;j++){const k=part(j),v=s+(v1-s)*k,a=Math.min(1,v+.01),b=Math.max(0,v-.01),an=Math.atan2(py(a)-py(b),px(a)-px(b)),h=w*z*Math.pow(k,1.3)*(1+.14*Math.sin(k*11-t*20))*(gros>4&&j>N-3?[.1,.6,.9][N-j]:1),x=px(v),y=py(v),si=Math.sin(an)*h,co=Math.cos(an)*h;
      EH[j*2]=x-si;EH[j*2+1]=y+co;EB[j*2]=x+si;EB[j*2+1]=y-co}
    const q=fondu(col);if(q&&w*z>1.2){const x=px(s),y=py(s);if(Math.hypot(H[0]-x,H[1]-y)>6){const g=c.createLinearGradient(x,y,H[0],H[1]);g.addColorStop(0,'rgba('+q+',0)');g.addColorStop(.3,'rgba('+q+',.4)');g.addColorStop(.72,'rgba('+q+',.92)');g.addColorStop(1,'rgba('+q+',.92)');c.fillStyle=g}else c.fillStyle=col}else c.fillStyle=col;
    c.beginPath();c.moveTo(EH[0],EH[1]);for(let j=1;j<=N;j++)c.lineTo(EH[j*2],EH[j*2+1]);for(let j=N;j>=0;j--)c.lineTo(EB[j*2],EB[j*2+1]);c.closePath();c.fill()}}
/* traînée d'une arme : S = liste de segments [x1, y1, x2, y2], du plus ancien au plus récent ; trois tons de feu qui s'effilent vers la queue (aplats, pas de voile) */
function trainee(c,S){const n=S.length;if(n<2)return;for(let j=0;j<3;j++){const k=[1,.62,.3][j],m=(a,i,z)=>a[i+2]+(a[i]-a[i+2])*k*z;c.fillStyle=TONS[j+(j?1:0)];c.globalAlpha=[.55,.6,.7][j];c.beginPath();c.moveTo(S[0][2],S[0][3]);
    for(let i=1;i<n;i++)c.lineTo(S[i][2],S[i][3]);for(let i=n-1;i>=0;i--){const z=i/(n-1);c.lineTo(m(S[i],0,z),m(S[i],1,z))}c.closePath();c.fill()}c.globalAlpha=1}
/* le même pour un objet lancé ou balancé : P = points [x, y, …] du plus ancien au plus récent, w demi-largeur à la tête */
function filet(c,P,w){const n=Math.min(P.length,16),z=P.length-n;if(n<3)return;for(let j=0;j<3;j++){const k=[1,.62,.3][j];c.fillStyle=TONS[j+(j?1:0)];c.globalAlpha=[.55,.6,.7][j];
    for(let i=0;i<n;i++){const p=P[z+i],a=P[z+Math.max(0,i-1)],b=P[z+Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=w*k*i/(n-1);EH[i*2]=p[0]-dy/l*h;EH[i*2+1]=p[1]+dx/l*h;EB[i*2]=p[0]+dy/l*h;EB[i*2+1]=p[1]-dx/l*h}
    c.beginPath();c.moveTo(EH[0],EH[1]);for(let i=1;i<n;i++)c.lineTo(EH[i*2],EH[i*2+1]);for(let i=n-1;i>=0;i--)c.lineTo(EB[i*2],EB[i*2+1]);c.closePath();c.fill()}c.globalAlpha=1}
/* ---- lumière et lave peintes (contrôle de cohérence, 22 déc. 2026, planche docs/planches/coherence-effets.html) : onde, virgule, lames, coulée, manteau, éclaboussure.
   Formes pleines à bords lisses, effilées, en deux à cinq tons ; jamais d'anneau au trait ni de disque flou. Réutilise un seul tampon : rien n'est créé pendant une image. */
const PB=new Float32Array(420);let pn=0;
const pt=(x,y)=>{if(pn<418){PB[pn++]=x;PB[pn++]=y}};
/* contour fermé lissé par les milieux ; le tampon est vidé */
function lisse(c,col){const n=pn>>1;pn=0;if(n<3)return;c.fillStyle=col;c.beginPath();c.moveTo((PB[2*n-2]+PB[0])/2,(PB[2*n-1]+PB[1])/2);for(let i=0;i<n;i++){const k=(i+1)%n;c.quadraticCurveTo(PB[2*i],PB[2*i+1],(PB[2*i]+PB[2*k])/2,(PB[2*i+1]+PB[2*k+1])/2)}c.closePath();c.fill()}
/* brisure : ligne brisée pleine, effilée (fissure, éclair). P points [x, y] ; u part tracée ; w demi-largeur ; f 0 : fine aux deux bouts, 1 : large au départ, entre les deux : s'affine moins */
function brisure(c,P,u,w,col,f){const n=P.length-1,m=n*Math.min(1,u);if(m<=0||w<.15)return;const N=Math.ceil(m);c.fillStyle=col;c.beginPath();
  for(let q=0;q<2;q++)for(let j=0;j<=N;j++){const i=q?N-j:j,k=Math.min(i,m),a=Math.min(n-1,Math.floor(k)),v=k-a,A=P[a],B=P[a+1],D=P[Math.max(0,a-1)],
      dx=i&&i<N&&v===0?B[0]-D[0]:B[0]-A[0],dy=i&&i<N&&v===0?B[1]-D[1]:B[1]-A[1],L=Math.hypot(dx,dy)||1,h=w*(i===N?0:f?1-.85*f*k/m:i?1-.7*Math.abs(2*k/m-1):0)*(q?-1:1),x=A[0]+(B[0]-A[0])*v-dy/L*h,y=A[1]+(B[1]-A[1])*v+dx/L*h;
    q||j?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();c.fill()}
/* orage : éclair bleu-blanc d'un point a à un point b (n segments, écart amp, w épaisseur) ; rend ses points, pour y greffer les branches */
function orage(c,a,b,seed,n,amp,w){LB.matiere.arc(c,a,b,w,seed,1,2,'orage');const r=rnd(seed),p=[a];for(let i=1;i<n;i++)p.push([a[0]+(b[0]-a[0])*i/n+(r()-.5)*amp,a[1]+(b[1]-a[1])*i/n+(r()-.5)*amp*.3]);p.push(b);return p}
/* éclair : la foudre commune pousse de a vers b (o.k 0 à 1), fourche (o.br), s'amincit ; o.seed fixe le tracé, o.T ses trois tons, o.al opacité ; rend la pointe */
const HZ=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
function eclair(c,a,b,o){const k=o.k==null?1:cl(o.k),al=o.al==null?1:cl(o.al);if(k<=0||al<=0)return b;const M=LB.matiere;return M.foudre(c,a,b,{w:(o.w||4)*.92,k,al,br:o.br==null?3:o.br,sd:(o.seed||1)%97,n:o.T?M.rampe(o.T):'or',am:Math.min(30,Math.hypot(b[0]-a[0],b[1]-a[1])*.1)*(o.amp||1)})}
/* gerbe : étincelles qui jaillissent chacune à son heure et à sa vitesse, une tête ronde et une queue qui suit leur chute, puis retombent en s'éteignant ; jamais des aiguilles en soleil. k 0 à 1, d portée */
function gerbe(c,x,y,k,n,d,col,seed){if(k<=0||k>=1)return;seed=seed==null?1:seed;const A=c.globalAlpha,B=[];for(let i=0;i<n;i++){const v=k/(.5+.5*HZ(i,seed));if(v>=1)continue;const a=(i+.8*HZ(i,seed+1))*2.399+seed,ca=Math.cos(a),sa=Math.sin(a)*.85,R=d*(.2+.95*HZ(i,seed+2)*HZ(i,seed+5)+.25*HZ(i,seed+3)),G=d*(.3+.4*HZ(i,seed+3)),e=1-(1-v)*(1-v),o=5+d*.05*HZ(i,seed+6),vx=ca*R*2*(1-v),vy=sa*R*2*(1-v)+2*G*v-d*.2*(1-2*v),l=Math.hypot(vx,vy)||1;
    B.push([x+ca*(o+R*e),y+sa*(o+R*e)+G*v*v-d*.2*v*(1-v),(.8+1.7*HZ(i,seed+4)*HZ(i,seed+4))*(1-v*v)*Math.min(1,.35+v*6),vx/l,vy/l,Math.min(.075*l,.17*d)*Math.min(1,v*7)*(.25+.9*HZ(i,seed+7))])}
  /* deux passes : la lueur, puis le cœur */c.fillStyle=col;for(const[z,q,al]of[[2,1,.34],[1,.62,1]]){c.globalAlpha=A*al;c.beginPath();for(const[X,Y,r,C,S,t]of B){const w=r*z,b=t*q+w*1.2;c.moveTo(X+C*w,Y+S*w);c.quadraticCurveTo(X+C*w*.6-S*w*1.3,Y+S*w*.6+C*w*1.3,X-C*b,Y-S*b);c.quadraticCurveTo(X+C*w*.6+S*w*1.3,Y+S*w*.6-C*w*1.3,X+C*w,Y+S*w)}c.fill()}c.globalAlpha=A}
/* éclat d'impact : un seul dans tout le jeu, à toutes les tailles (29-matiere.js) */
function etoile(c,x,y,r,nb,rot,col){LB.matiere.etoile(c,x,y,r,nb,rot,col)}
/* virgule : arc de pinceau effilé aux deux bouts, de a0 à a1 sur l'ellipse (rx, ry), ep épaisseur au plus fort ; z rayon d'arrivée (part du départ : une spirale si z n'est pas 1) */
function virgule(c,x,y,rx,ry,a0,a1,ep,col,z){if(ep<.3||rx<1)return;const N=Math.max(6,Math.min(16,Math.ceil(Math.abs(a1-a0)*7)));for(let q=0;q<2;q++)for(let i=0;i<=N;i++){const u=(q?N-i:i)/N,a=a0+(a1-a0)*u,e=ep*Math.pow(Math.sin(Math.PI*(.02+.96*u)),.8)*(q?-.42:.58);const s=z==null?1:1+(z-1)*u;pt(x+Math.cos(a)*(rx*s+e),y+Math.sin(a)*(ry*s+e*(.35+.65*Math.min(1,ry/rx))))}lisse(c,col)}
/* onde : un cercle de son ou d'air (LB.matiere.cercle). e avancement (0 à 1) : il se déchire en s'ouvrant ; T = [ton, clair] ; ep force */
const CHAUD={},orDe=T=>{const k=String(T);if(CHAUD[k]==null){const m=/#(..)..(..)/.exec([].concat(T).find(v=>v[0]==='#')||'#000000');CHAUD[k]=parseInt(m[1],16)-parseInt(m[2],16)>50?1:0}return CHAUD[k]?'or':LB.matiere.rampe(T)};/* un son doré est toujours du même or */
const onde=(c,x,y,rx,ry,e,ep,T,ph)=>LB.matiere.cercle(c,x,y,rx,ry,e,ep,orDe(T),ph);
/* lames : gerbe de lumière ; r0 pied, r1 pointe, h largeur, T tons du dehors au cœur. foyer : cœur de lumière. Une seule vraie lumière pour les deux (LB.matiere, 29-matiere-vraie-lumiere.js) */
function lames(c,x,y,r0,r1,n,rot,h,T){LB.matiere.lames(c,x,y,r0,r1,n,rot,h,T)}
function foyer(c,x,y,r,t,T){LB.matiere.coeur(c,x,y,r,t,T)}
/* coulée de lave : du bec a au point b. k0, k1 part visible (la tête tombe, puis la queue se tarit), w demi-largeur au bec. Corde de métal épais : flanc d'ombre, trois tons, veine claire, renflements qui descendent */
const LAVE=['#6e1a16','#b8371b','#ee6e24','#ffa844','#ffe39a'],LL=[1,.86,.66,.42,.17],LD=[.12,0,-.08,-.16,-.24];
function coulee(c,a,b,k0,k1,w,t){if(k1-k0<.03||w<.5)return;const N=13,dx=b[0]-a[0],dy=b[1]-a[1],sec=k0>0?1-k0*.55:1,tete=k1<1;
  for(let j=0;j<5;j++){const e1=k1-(tete?j*.012:0),e0=k0+(k0>0?j*.018:0);if(e1-e0<.02)continue;
    for(let q=0;q<2;q++)for(let i=0;i<=N;i++){const u=(q?N-i:i)/N,v=e0+(e1-e0)*u,x=a[0]+dx*Math.sqrt(v)+Math.sin(v*5.2-t*3.1)*w*.13*v,y=a[1]+dy*v,
        col=(.3+.7*Math.pow(Math.min(1,v*1.7),.8))*(1.02-.4*Math.sin(Math.PI*Math.min(1,v*1.12))+.18*Math.pow(v,5)),bos=1+.17*Math.sin(v*11-t*12)+.09*Math.sin(v*23-t*19+j),
        bt=(tete?Math.pow(Math.min(1,(1-u)*5+.05),.5)*(1+.35*Math.exp(-Math.pow((1-u)*7-1.1,2))):1)*(k0>0?Math.pow(Math.min(1,u*2.6+.06),.7):1),h=w*LL[j]*col*bos*bt*sec;
      pt(x+w*LD[j]+(q?1:-1)*h,y)}
    if(tete){const y=a[1]+dy*e1+w*.5*LL[j];pt(a[0]+dx*Math.sqrt(e1)+w*LD[j],y)}lisse(c,LAVE[j])}
  /* scories sombres emportées par la coulée, gouttes qui s'en détachent */
  c.fillStyle='rgba(142,36,24,.55)';for(let i=0;i<4;i++){const v=k0+((i*.27+t*1.5)%1)*(k1-k0),x=a[0]+dx*Math.sqrt(v)+w*[.3,-.42,.42,-.2][i],y=a[1]+dy*v;c.beginPath();c.ellipse(x,y,w*.06,w*.34,.08,0,TAU);c.fill()}
  if(!LB.lowMem)for(let i=0;i<5;i++){const v=(t*1.25+i*.2)%1;if(v<k0||v>k1)continue;goutte(c,a[0]+dx*Math.sqrt(v)+(i%2?1:-1)*w*(1.15+.8*v),a[1]+dy*v,w*.17*(1-v*.4),0,1)}}
/* goutte de lave, penchée de l : la flammèche de la matière commune */
function goutte(c,x,y,r,l,a,P){if(r<.5||a<=0)return;const g=c.globalAlpha,k=Math.hypot(1,l);c.globalAlpha=g*Math.min(1,a);LB.matiere.flammeche(c,x,y,Math.atan2(-2.8,-l*2.6),r*4*Math.min(1.5,k),r*5,(x+y)*.013,P);c.globalAlpha=g}
/* manteau : une seule nappe de lave sur un corps. P : colonnes de gauche à droite [x,y du dessus, x,y du bas], G : coulées [colonne, demi-largeur, longueur] ; o colonne où tombe la lave, e étalement depuis o, d descente des coulées, g refroidissement (0 brûlante, 1 croûte encore fendue de braise), k échelle, bout(x,y,demi-largeur) appelé à la pointe de chaque coulée */
const TIEDE=['#2c0f1e','#5a1a1c','#94301c','#cf5a22','#f09a40'],CROUTE=['#160c1c','#2a1a2e','#3c2638','#513244','#7c4c58'],mxc=(a,b,u)=>{let s='rgb(';for(let i=1;i<6;i+=2){const p=parseInt(a.slice(i,i+2),16),q=parseInt(b.slice(i,i+2),16);s+=Math.round(p+(q-p)*u)+(i<5?',':')')}return s};
/* fentes de la croûte : lignes brisées, effilées aux bouts (x, y, épaisseur) */
const FENTES=[[[-9,-14,0],[-3,-6,1],[-7,2,1],[2,9,.8],[-1,22,0]],[[8,-10,0],[1,-2,1],[5,7,1],[-3,14,0]],[[-14,2,0],[-5,-3,.9],[3,3,1],[12,-4,0]],[[0,-12,0],[4,-1,1],[-3,6,1],[3,18,.7],[0,30,0]],[[10,-6,0],[2,0,1],[-8,-3,.8],[-13,6,0]]];
function manteau(c,P,G,o,e,d,g,t,k,bout){if(e<=.02)return;const n=P.length-1,f0=o*(1-e),f1=o+(n-o)*e,
    col=f=>{const i=Math.min(n-1,f|0),u=f-i,a=P[i],b=P[i+1],m=Math.min(1,(f-f0)/.9,(f1-f)/.9);return[0,1,2,3].map(q=>a[q]+(b[q]-a[q])*u).concat(Math.sqrt(Math.max(0,m)))};
  for(let j=0;j<5;j++){const L=[1.1,1,.8,.5,.26][j],h=[-2.4,0,2.2,3.6,4.6][j]*k,x=[.8,0,-.8,-1.8,-2.6][j]*k,bas=f=>{const q=col(f);return[q[0]+(q[2]-q[0])*L+x,q[1]+h*(j?1:.4)+Math.max(1,((q[3]-q[1])*L-h)*q[4])]};
    for(let i=0;i<=n*2;i++){const q=col(f0+(f1-f0)*i/(n*2));pt(q[0]+x,q[1]+h+(1-q[4])*4*k)}
    let der=f1;const B=(f,dx,dy)=>{const p=bas(f);pt(p[0]+dx,p[1]+dy)};
    for(let i=G.length-1;i>=0;i--){const [f,w,l]=G[i];if(f<f0+.25||f>f1-.25)continue;const ll=l*k*d*[1.04,1,.86,.6,.3][j],b=w*k*[1.16,1,.72,.42,.2][j],tr=Math.sin(t*2.1+i*1.7)*.5*(1-g);
      if(j===1&&bout){const p=bas(f);bout(p[0]+tr,p[1]+ll+b*.8,b)}if(der-f>.7)B((der+f)/2,0,-1.5*k);if(j<4){B(f,b*1.5,0);B(f,b*.8,ll*.4);B(f,b*.86+tr,ll*.76);B(f,b*.7+tr,ll);B(f,tr,ll+b*.8);B(f,-b*.7+tr,ll);B(f,-b*.86+tr,ll*.76);B(f,-b*.8,ll*.4);B(f,-b*1.5,0)}else B(f,0,b);der=f}
    if(der-f0>.7)B((der+f0)/2,0,0);
    lisse(c,g<=.01?LAVE[j]:g>=.99?CROUTE[j]:g<.5?mxc(LAVE[j],TIEDE[j],g*2):mxc(TIEDE[j],CROUTE[j],g*2-1))}
  if(g>.35){const a=(g-.35)/.65*(.65+.35*Math.sin(t*5)),A=c.globalAlpha;c.globalAlpha=A*a;for(let q=0;q<2;q++){c.fillStyle=q?'#ffc070':'#d4501f';c.beginPath();for(let i=0;i<G.length;i+=1){const f=G[i][0]+.12;if(f>f1-.4||f<f0+.4)continue;const F=FENTES[i%5],m=col(f),X=m[0]+(m[2]-m[0])*.6,Y=m[1]+(m[3]-m[1])*.62,z=.62*k,E=(q?.45:1.15)*k;F.forEach(([X1,Y1,l],r)=>r?c.lineTo(X+X1*z-E*l,Y+Y1*z):c.moveTo(X+X1*z,Y+Y1*z));for(let r=F.length-2;r>0;r--)c.lineTo(X+F[r][0]*z+E*F[r][2],Y+F[r][1]*z+.4*k);c.closePath()}c.fill()}c.globalAlpha=A}}
/* éclaboussure : langues épaisses à bout rond qui montent, se penchent et retombent, gouttes qui s'en arrachent. u de 0 à 1, w demi-largeur au pied, h hauteur, P cinq tons du dehors au cœur (la lave par défaut) */
function eclabousse(c,x,y,u,w,h,sd,P){if(u<=0||u>=1)return;const G=c.globalAlpha;c.globalAlpha=G*Math.min(1,(1-u)*3.2);const m=Math.sin(Math.PI*Math.pow(u,.72)),M=7,o=.75+.45*u;
  for(let j=0;j<4;j++){const k=[1,.84,.6,.32][j];pt(x-w*o*k*1.12,y+7);pt(x-w*o*k*1.08,y-h*m*.05);
    for(let i=0;i<M;i++){const v=i/(M-1)*2-1,r=((i*4+sd*3)%7)/7,hh=h*m*(.3+.8*r)*(1-.4*v*v)*(j?k*.92:1),b=w*.135*(1.15-.4*u)*(.45+.55*k),X=x+v*w*o*.92,l=v*w*.42*u*(.6+r);
      pt(X-b*1.1,y-hh*.12);pt(X-b*.62+l*.3,y-hh*.5);pt(X-b*.42+l*.8,y-hh*.88);pt(X+l*1.25,y-hh*1.14);pt(X+b*.5+l*.95,y-hh*.84);pt(X+b*.6+l*.35,y-hh*.46)}
    pt(x+w*o*k*1.08,y-h*m*.05);pt(x+w*o*k*1.12,y+7);lisse(c,(P||LAVE)[j+(j>2?1:0)])}
  for(let i=0;i<9;i++){const v=((i*5)%9)/4-1,q=((i*4+sd)%9)/9,vv=u-.12;if(vv<=0)break;const X=x+v*w*(.7+1.5*vv),Y=y-h*(1+.7*q)*4*vv*(1-vv)*.95;if(Y<y)goutte(c,X,Y,(2.4+3.2*q)*(1-.4*u),-v*(.5-vv),1,P)}c.globalAlpha=G}
/* point + halo (le signe du hub) : glow(c,x,y,r,rgb,a) est la lueur de l'appelant */
function point(c,glow,x,y,r,halo,rgb,a){glow(c,x,y,halo,rgb,.55*a);c.globalAlpha=a;c.fillStyle='rgb('+rgb+')';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.globalAlpha=1}
/* étincelle : comète de A à B par un arc de contrôle (Cx, Cy), e avancement lissé (0 à 1), K = {tail, r, halo}, U échelle, fade opacité */
function etincelle(c,glow,A,B,Cx,Cy,e,K,U,rgb,fade){for(let i=K.tail;i>=0;i--){const v=e-i*.012;if(v<0)continue;const q=1-v,px=q*q*A.x+2*q*v*Cx+v*v*B.x,py=q*q*A.y+2*q*v*Cy+v*v*B.y;
  if(i)point(c,glow,px,py,K.r*U*(1-i/K.tail)*.8,0,rgb,.5*(1-i/K.tail)*fade);else point(c,glow,px,py,K.r*U,K.halo*U,rgb,fade)}}
/* ---- changements d'écran glissés (lot 3 VFX) : un panneau monte de rise px en fondu (in s) et se retire plus vite (out s) ; le noir entre deux pages glisse.
   Réglages ici, jamais en dur chez l'appelant. Mouvement réduit : coupe sèche comme avant. Planche validée : docs/planches/ecrans-vfx.html */
const SCR={in:.26,out:.18,rise:10,scene:.4,tenue:1.5,black:{in:.3,out:.55},ease:{out:'cubic-bezier(.2,.8,.3,1)',in:'cubic-bezier(.5,0,1,1)'}};
const still=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const HID=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden');
/* glide(el, {noIn}) : el.hidden = bool glisse (le getter dit « masqué » dès que la sortie commence). Sans API d'animation : coupe sèche. */
function glide(el,o){if(!el||!el.animate||el.__glide)return el;el.__glide=1;o=o||{};let an=null,pend=false;
  Object.defineProperty(el,'hidden',{configurable:true,get(){return pend||HID.get.call(el)},set(v){v=!!v;
    if(still()){if(an){an.cancel();an=null}pend=false;HID.set.call(el,v);return}
    if(an){an.cancel();an=null}
    if(!v){pend=false;const was=HID.get.call(el);HID.set.call(el,false);if(!o.noIn&&was)an=el.animate([{opacity:0,translate:'0 '+SCR.rise+'px'},{opacity:1,translate:'0 0'}],{duration:SCR.in*1000,easing:SCR.ease.out});return}
    if(HID.get.call(el))return;pend=true;
    const a=an=el.animate([{opacity:1,translate:'0 0'},{opacity:0,translate:'0 '+SCR.rise/2+'px'}],{duration:SCR.out*1000,easing:SCR.ease.in,fill:'forwards'});
    a.onfinish=()=>{if(an!==a)return;a.cancel();an=null;pend=false;HID.set.call(el,true)}}});return el}
/* voile de page : noir qui glisse. arrive() : la page se lève du noir (appelé à la levée du voile premier rendu) ; leave(fn) : noir puis fn (changement de page). */
let vl=null;const veil=()=>{if(!vl){vl=document.createElement('div');vl.style.cssText='position:fixed;inset:0;background:#05060b;opacity:0;pointer-events:none;z-index:9999';document.body.appendChild(vl)}return vl};
function arrive(){if(still()||!document.body||!document.body.animate)return;const v=veil();v.style.opacity=1;const a=v.animate([{opacity:1},{opacity:0}],{duration:SCR.black.out*1000,easing:SCR.ease.out,fill:'forwards'});a.onfinish=()=>{v.style.opacity=0;a.cancel()}}
function leave(fn){if(still()||!document.body||!document.body.animate){fn();return}const v=veil(),a=v.animate([{opacity:0},{opacity:1}],{duration:SCR.black.in*1000,easing:SCR.ease.in,fill:'forwards'});a.onfinish=()=>{v.style.opacity=1;fn()}}
/* ---- une seule règle pour passer d'une image à l'autre (docs/decisions/2026-12-29-raccords-scenes.md) : la dernière image reste posée par-dessus et s'efface sur la suivante, en scene s ; jamais de coupe sèche ni de noir ajouté.
   efface(toile, {plein, d}) : à appeler avant que la suite ne se dessine. Sans toile : l'arène (#c). plein : un film, qui couvre tout l'écran. tient(par) : un menu ou une carte qui part reste entier dessous jusqu'à la fin de par, l'animation de ce qui vient le couvrir (jamais une durée : la première image d'un film peut arrêter la page). */
let voile=null;function efface(src,o){o=o||{};src=src||document.getElementById('c');if(still()||!src||src.width<2||!src.animate)return;const r=src.getBoundingClientRect();if(!r.width)return;if(voile)voile();
  const c=document.createElement('canvas');c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);c.setAttribute('aria-hidden','true');let e=c;
  if(o.plein){e=document.createElement('div');e.style.cssText='position:fixed;inset:0;z-index:121;background:#000;pointer-events:none';c.style.cssText='position:absolute;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';e.appendChild(c);document.body.appendChild(e)}
  else{c.style.cssText='position:absolute;left:'+src.offsetLeft+'px;top:'+src.offsetTop+'px;width:'+src.offsetWidth+'px;height:'+src.offsetHeight+'px;pointer-events:none';src.after(c)}
  const fin=voile=()=>{if(voile===fin)voile=null;e.remove();c.width=c.height=0};
  const an=e.animate([{opacity:1},{opacity:0}],{duration:(o.d||SCR.scene)*1000,easing:'ease-in-out',fill:'forwards'});an.onfinish=fin;
  if(o.pret){an.pause();const t0=performance.now(),g=()=>{if(performance.now()-t0>SCR.tenue*1000||o.pret())an.play();else requestAnimationFrame(g)};requestAnimationFrame(g)}}   /* pret() : ce qui vient a sa première image (le menu recharge son décor après un film) */
function tient(par){if(still()||!par)return;const L=[];for(const m of document.querySelectorAll('#menu,#ov'))if(m.getAnimations&&m.hidden)for(const a of m.getAnimations()){a.pause();a.currentTime=0;L.push(a)}
  if(L.length)par.finished.catch(()=>{}).then(()=>{for(const a of L)try{if(a.playState==='paused')a.finish()}catch(e){}})}
/* coup reçu : la braise mord les bords de l'image, le centre reste clair ; une seule force dans tout le jeu, celle du C1 (jamais un voile rouge sur tout l'écran).
   blesse(c, h) : h ce qu'il en reste (le C1 tient son propre compte) ; touche(c, d) : d secondes depuis le coup. À appeler dans le repère de l'écran, après la vignette. */
const BLESSE={rgb:'120,10,22',k:2.2,h:.35,baisse:1.6};let bordB=null;LB.mem.onLost(()=>{bordB=null});   // pré-rendu une fois, petit calque étiré
function blesse(c,h){if(!(h>0))return;
  if(!bordB){bordB=document.createElement('canvas');bordB.width=120;bordB.height=68;const x=bordB.getContext('2d'),g=x.createRadialGradient(60,33.75,20,60,33.75,75),n=BLESSE.rgb;
    g.addColorStop(0,'rgba('+n+',0)');g.addColorStop(.55,'rgba('+n+',.35)');g.addColorStop(1,'rgba('+n+',.95)');x.fillStyle=g;x.fillRect(0,0,120,68)}
  /* jusqu'aux bords de l'écran, ailes comprises (32-ailes) : arrêtée à l'arène, elle y laissait une couture */const E=c.canvas.id==='c'&&LB.ailes&&LB.ailes.E||0;
  c.save();c.globalAlpha=Math.min(1,h*BLESSE.k)*LB.access.voile();c.drawImage(bordB,-E,0,960+2*E,540);c.restore()}
const touche=(c,d)=>{if(d>=0)blesse(c,BLESSE.h-BLESSE.baisse*d)};
/* voile de nuit : à l'impact la nuit se referme derrière les personnages, à la place d'un éclair blanc plein écran (C1, lot 5 ; C2, lot 8). À appeler après le décor, avant les personnages.
   a force de l'éclair (0 à 1), N = {k, max, rgb} dans la table de l'appelant. En repère écran : couvre le cadre quels que soient la caméra et le tremblement. */
function nuit(c,a,N){if(!(a>0))return;c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba('+N.rgb+','+Math.min(N.max,a*N.k)*LB.access.voile()+')';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}
/* temps forts (commun, décision du 19 déc. 2026, planche docs/planches/c1-dynamique.html) : la caméra se resserre d'un coup sec quand le boss est touché (coup),
   lentement pendant un cri de rage (rage), et une gerbe de braises mates jaillit du boss au contre. Dessin seul, heure réelle (ils vivent pendant l'arrêt sur image).
   TEMPS : z = resserrement (part de l'échelle), att / tenue / dec en secondes, k = force d'ensemble (0 coupe tout) ; gerbe : nombre, vie (s), vitesse (px/s), poids, rayon (px), vent.
   Un chapitre crée son objet une fois (LB.fx.temps()), appelle cam(c, fx, fy, fixe) après la secousse de son rendu (fx, fy : point visé, entre les deux combattants)
   et braises(c) avant de refermer la scène ; fixe = mouvement réduit (ni caméra ni gerbe). */
const TEMPS={k:1,coup:{z:.055,att:.05,dec:.5},rage:{z:.045,att:.45,tenue:.9,dec:.8},gerbe:{n:36,vie:[.55,1.2],v:[150,420],g:310,r:[1.8,4.2],vent:-90,teinte:[255,[140,212],60]}};   /* teinte [R,V,B] : un nombre, ou [min,max] qui varie d'une braise à l'autre ; défaut C1 (braise), C2 et C3 passent la leur à temps(teinte) */
/* une goutte lancée, braise ou sève : ronde devant, étirée derrière elle selon sa vitesse, un reflet sur la tête. Sa couleur : fillStyle */
function perle(c,x,y,vx,vy,r){if(r<.3)return;const l=Math.hypot(vx,vy)||1,C=vx/l,S=vy/l,L=r*(1.6+Math.min(3.6,l*.013)),k=r*.86,A=c.globalAlpha;c.beginPath();c.moveTo(x+C*r,y+S*r);c.quadraticCurveTo(x+C*r-S*k,y+S*r+C*k,x-S*k,y+C*k);c.quadraticCurveTo(x-C*L*.45-S*k*.7,y-S*L*.45+C*k*.7,x-C*L,y-S*L);c.quadraticCurveTo(x-C*L*.45+S*k*.7,y-S*L*.45-C*k*.7,x+S*k,y-C*k);c.quadraticCurveTo(x+C*r+S*k,y+S*r-C*k,x+C*r,y+S*r);c.fill();if(r>1.1){const f=c.fillStyle;c.globalAlpha=A*.6;c.fillStyle='#fffbe0';c.beginPath();c.ellipse(x+C*r*.2-r*.2,y+S*r*.2-r*.26,r*.36,r*.24,Math.atan2(S,C),0,TAU);c.fill();c.fillStyle=f;c.globalAlpha=A}}
function temps(teinte){const TN=teinte||TEMPS.gerbe.teinte,tv=(v,u)=>typeof v==='number'?v:Math.round(v[0]+(v[1]-v[0])*u);const P=[],now=()=>performance.now()/1000,sm=x=>{x=cl(x);return x*x*(3-2*x)};let tc=-9,tr=-9,kz=1;
  return LB.fx_tf={   /* LB.fx_tf : les temps forts du chapitre ouvert (un seul par page), pour LB.parfait */
    reset(){tc=tr=-9;kz=1;P.length=0},
    tape(k){if(!(TEMPS.k>0))return;tc=now();kz=k},   /* le même resserrement sans gerbe, k = part de la force du coup (parfait, second coup d'un critique : LB.parfait) */
    coup(x,y,fixe){if(!(TEMPS.k>0))return;tc=now();kz=1;if(fixe)return;const g=TEMPS.gerbe;
      for(let i=0;i<g.n;i++){const an=-Math.PI*(.12+.76*Math.random()),v=g.v[0]+(g.v[1]-g.v[0])*Math.random();
        P.push({x:x+(Math.random()-.5)*50,y:y+(Math.random()-.5)*60,vx:Math.cos(an)*v+g.vent,vy:Math.sin(an)*v,t0:tc,vie:g.vie[0]+(g.vie[1]-g.vie[0])*Math.random(),s:g.r[0]+(g.r[1]-g.r[0])*Math.random(),u:(i%5)/4})}},
    rage(){tr=now()},
    cam(c,fx,fy,fixe){if(fixe||!(TEMPS.k>0))return;const C=TEMPS.coup,R=TEMPS.rage,n=now(),e=n-tc,q=n-tr;
      const z=1+TEMPS.k*(C.z*kz*(e<0?0:e<C.att?e/C.att:Math.exp(-(e-C.att)/C.dec*3.2))+R.z*(q<0?0:sm(q/R.att)*(1-sm((q-R.att-R.tenue)/R.dec))));
      if(z<1.0005)return;c.translate(fx,fy);c.scale(z,z);c.translate(-fx,-fy)},
    braises(c){if(!P.length)return;const n=now(),g=TEMPS.gerbe;
      for(let i=P.length-1;i>=0;i--){const p=P[i],e=n-p.t0;if(e>p.vie){P.splice(i,1);continue}
        const u=e/p.vie;c.fillStyle='rgba('+tv(TN[0],p.u)+','+tv(TN[1],p.u)+','+tv(TN[2],p.u)+','+(1-u*u)+')';perle(c,p.x+p.vx*e*(1-.35*u),p.y+p.vy*e+.5*g.g*e*e,p.vx*(1-.7*u),p.vy+g.g*e,p.s*(1-.5*u))}}}}
/* poudre de neige soulevée : une vague lobée, pleine, deux tons, qui s'ouvre puis se couche (d secondes depuis le départ, l demi-largeur, h hauteur) */
function poudre(c,x,y,d,l,h,seed,dur){const s=LB.matiere.sol;LB.matiere.poussiere(c,x,y,d,l*1.05,h*1.15,seed||1,{dur:(dur||.9)*1.1,v:s.v,a:s.a})}
/* élan d'un saut chargé dans la neige (Kevin, 22 déc. 2026 : pas de vortex pour un saut, rien n'est renvoyé). Autour des pieds (x, y) : la neige se soulève en tournant pendant la charge
   (de t0 à tp), reste suspendue, immobile, une fois le saut prêt, puis une bouffée part sous le bond et les flocons retombent (dès tr ; 1e9 tant que l'on tient).
   devant : faux = ce qui passe derrière le personnage, vrai = devant. o.bond faux : relâché sans saut, la neige retombe seulement. */
const NEIGE_T={n:46,etale:.5,monte:.5,tour:2.6,rx:[30,66],h:[14,66],r:[1.1,3.1],tombe:.6,vague:[[60,46,'#7fb4cf',.9],[55,37,'#bfe0ea',.95],[48,24,'#f8fcf1',1]],bouffee:[96,46]};   /* vague : [demi-largeur, hauteur, ton, opacité] */
function neigeSaut(c,x,y,t,o,devant){const N=NEIGE_T,{t0,tp,tr,seed}=o,D=tp-t0,q=t-tr;if(t<=t0||q>=1)return;const g=c.globalAlpha,p=cl((Math.min(t,tr)-t0)/D),tourne=N.tour*(1-(1-p)*(1-p)),f=q>0?1-cl(q/N.tombe):1,ez=v=>1-(1-v)*(1-v),sg=devant?1:-1;
  /* la neige qui se dresse autour des pieds : langues couchées dans le sens du tourbillon, plus hautes derrière, trois tons, rien sur les côtés */
  if(f>0)for(const [L0,H,col,al] of N.vague){const L=L0*(.45+.55*ez(p))*(1+.4*(1-f)),M=devant?6:7,b=L/M*1.25,Y=v=>y+sg*Math.sqrt(1-v*v)*L*.17;pt(x-L,y+1);
    for(let i=0;i<M;i++){const v=((i+.5)/M*2-1)*.92,hh=H*ez(p)*f*(devant?.62:1)*(1-.55*v*v)*(.55+.45*Math.abs(Math.sin(i*2.1+seed+tourne*1.2))),X=x+v*L,B=Y(v),l=sg*-(6+hh*.45)+v*5;
      pt(X-b*.6,B-hh*.12);pt(X-b*.34+l*.3,B-hh*.55);pt(X+l*.85,B-hh*.96);pt(X+l*1.15,B-hh);pt(X+b*.2+l*.5,B-hh*.6);pt(X+b*.45,B-hh*.16)}
    pt(x+L,y+1);for(let i=4;i>=0;i--){const v=(i/4*2-1)*.86;pt(x+v*L,Y(v)+4)}c.globalAlpha=g*f*al*Math.min(1,p*4);lisse(c,col)}
  for(let i=0;i<N.n;i++){const b=N.etale*i/N.n,u=cl((p-b)/N.monte);if(u<=0)continue;const a=i*2.399+seed+tourne,s=Math.sin(a);if((s>0)!==!!devant)continue;
    const R=lp2(N.rx,HZ(i,seed+1)),e=ez(u),h=lp2(N.h,HZ(i,seed+2))*e,k=q>0?q:0,X=x+Math.cos(a)*R*(.6+.4*e)*(1+1.1*k),Y=Math.min(y+s*R*.24+4,y+s*R*.24-h-90*k*(o.bond===false?0:1)+420*k*k),r=lp2(N.r,HZ(i,seed+3))*(.5+.5*e)*(.4+.6*f);
    c.globalAlpha=g*Math.min(1,u*3)*f;c.fillStyle='#9ccadb';c.beginPath();c.ellipse(X+r*.2,Y+r*.25,r*1.05,r*.9,i,0,TAU);c.fill();c.fillStyle='#f8fcf1';c.beginPath();c.ellipse(X-r*.12,Y-r*.18,r*.82,r*.7,i,0,TAU);c.fill()}
  c.globalAlpha=g;if(devant&&q>0&&o.bond!==false)poudre(c,x,y+4,q,N.bouffee[0],N.bouffee[1],seed,.75)}
const lp2=(a,u)=>a[0]+(a[1]-a[0])*u;
/* une fente dans une matière, pour tous les chapitres (docs/planches/c4-visibles.html) : le vide, la paroi du fond qu'on aperçoit, l'arête proche qui prend la lumière. Jamais un trait posé. */
const lpF=(a,b,k)=>a+(b-a)*k;
/* P : ses points à l'écran ; l(i, u) : demi-largeur au point i ; T : [vide, paroi, arête] ; e : écrasement du sol vu de biais */
function fente(c,P,l,T,sd,e){const n=P.length-1;if(n<1)return;const U=[],B=[],m=[];for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,h=l(i,i/n)*(.55+.9*HZ(P[i][2]==null?i:P[i][2],sd)),nx=-dy/d*h,ny=dx/d*h*e,s=ny>0?1:-1;U.push([P[i][0]-nx*s,P[i][1]-Math.abs(ny)-h*.18]);B.push([P[i][0]+nx*s,P[i][1]+Math.abs(ny)+h*.18]);m.push(h)}
  const f=(A,col)=>{c.fillStyle=col;c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
  f(U.concat(B.slice().reverse()),T[0]);f(U.concat(U.map((p,i)=>[lpF(p[0],B[i][0],.42),lpF(p[1],B[i][1],.42)]).reverse()),T[1]);
  c.fillStyle=T[2];c.beginPath();B.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=n;i>=0;i--)c.lineTo(B[i][0]-.3,B[i][1]+Math.min(1.5,.35+m[i]*.32));c.closePath();c.fill()}
/* coupe une ligne brisée en pas courts et inégaux : les bords d'une cassure ne sont jamais droits */
function casse(P,pas,j,sd){const L=[];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(d/pas));for(let k=0;k<n;k++){const u=k/n,q=k?(HZ(i*31+k,sd)-.5)*j:0;L.push([lpF(a[0],b[0],u)-(b[1]-a[1])/(d||1)*q,lpF(a[1],b[1],u)+(b[0]-a[0])/(d||1)*q,i*31+k])}}L.push(P[P.length-1].concat(999));return L}
return {fente,casse,onde,poudre,neigeSaut,brisure,orage,eclair,gerbe,etoile,virgule,lames,foyer,coulee,goutte,perle,manteau,eclabousse,LAVE,jet,langue,ruban,gamme,RUBAN,trainee,filet,flamme,fumee,braises,point,etincelle,nuit,blesse,touche,rnd,cl,glide,arrive,leave,efface,tient,SCR,temps,TEMPS};
})();
