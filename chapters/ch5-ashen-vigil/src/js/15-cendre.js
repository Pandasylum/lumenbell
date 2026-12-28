/* ================= Matière des sorts de la phase I : la cendre et le fer =================
   La cendre est mate : gris à ombres chaudes, trois tons, volume peint (jour en haut à gauche). Aucune traînée de couleur, aucun contour : un sort se lit à ce qu'il soulève.
   Tout est fonction du temps : on peut s'arrêter et revenir. */
const CD=(()=>{const {T,TAU,cl,lp,rn,poly,brise,lisse,ligne}=K5,PI=Math.PI,H2=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},ez=u=>{u=cl(u);return u*u*(3-2*u)};
/* ton de la cendre selon l'endroit : plein jour sous la brèche, pénombre ailleurs, un peu de chaud près du Veilleur */
const jour=x=>.5+.16*ez((x-470)/140)*(1-ez((x-960)/90));
/* la cendre en l'air, ses grains et sa bouffée : ceux de tout le jeu (LB.matiere, shared/js/29-matiere.js), au ton du chapitre ; B = amas [x, y, r] */
const M=LB.matiere,CE=LB.vol.R5.cendre;M.sol.n=CE;
function nuage(c,B,v,a){M.nuage(c,CE,B,v,a)}
/* grains : éclats de cendre en l'air, P = [x, y, taille, angle] */
function grains(c,P,v,a){M.grains(c,CE,P,v,a)}
/* bouffée : la cendre saute, gonfle, puis retombe en grains. d âge (s), l largeur, h hauteur, o.vx dérive, o.dur */
function bouffee(c,x,y,d,l,h,seed,o){o=o||{};M.bouffee(c,CE,x,y,d,l*1.12,h*1.25,seed,{dense:1,dur:(o.dur||1.1)*1.2,vx:o.vx,v:(o.v==null?jour(x):o.v)+.07,g:o.g||24})}
/* ce que le bout du bâton emporte : la cendre décrochée le long du geste, qui retombe. f(t) -> bout */
function emporte(c,t,t0,t1,f,k,seed){if(t<t0||t>t1+.8)return;const G=[],F=[],N=22;for(let i=0;i<=N;i++){const s=lp(t0,t1,i/N),d=t-s;if(d<0)break;const p=f(s),q=f(s-.02),vx=(p[0]-q[0])/.02,vy=(p[1]-q[1])/.02,m=cl((Math.hypot(vx,vy)-220)/900);if(m<.05)continue;
    for(let j=0;j<Math.round(3+3*k);j++){const a=H2(i*7+j,seed)-.5,b=H2(i*7+j,seed+1),e=1-Math.exp(-d*6),vie=.35+.45*b;if(d>vie)continue;const u=d/vie,x=p[0]+a*(10+30*u)*k+vx*.05*b*e,y=p[1]+(b-.5)*(8+20*u)+vy*.04*b*e+230*d*d;(j%4?G:F).push([x,y,(j%4?1.2+2.4*b:.2+.26*b)*(1-u*.55)*Math.sqrt(k),i+j+d*9])}}
  grains(c,G,.74,.9);for(const q of F)flocon(c,q[0],q[1],q[3],q[2])}
/* sillon : la dalle se fend et la cendre jaillit sous la course ; P points, u part parcourue, d âge depuis l'arrivée */
function sillon(c,P,u,t,seed,o){o=o||{};if(u<=0)return;const R=CAIL5.r;const n=P.length-1,at=k=>{const m=cl(k)*n,i=Math.min(n-1,m|0),f=m-i;return[lp(P[i][0],P[i+1][0],f),lp(P[i][1],P[i+1][1],f)]},al=o.al==null?1:o.al;if(al<=0)return;c.save();c.globalAlpha*=al;
  /* une vraie fente : elle zigzague d'un joint à l'autre, s'ouvre et se pince ; paroi du fond au jour, noir au creux, lèvre usée devant */const N=30,H=[],D=[],M=[];for(let i=0;i<=N;i++){const k=u*i/N,p=at(k),z=H2(Math.round(k*N*1.6),seed+11),y=p[1]+1.5+(H2(Math.round(k*23),seed+12)-.5)*7,e=(1.2+5.4*z*z)*Math.min(1,k*9,(u-k)*(u<1?7:14)+.12);H.push([p[0],y-e*.7]);M.push([p[0]+1.5,y+e*.1]);D.push([p[0]-1,y+e*.75])}
  poly(c,[...H,...D.slice().reverse()],T(R,.02));poly(c,[...H,...M.slice().reverse()],T(R,.24));brise(c,D.map(q=>[q[0],q[1]+.6]),T(R,.7,.7),1.2);
  /* des éclats de dalle, par paquets : beaucoup de petits, quelques gros, à plat ou dressés, tournés dans tous les sens, avec leur ombre et leur tranche */const om=new Path2D(),bas=new Path2D(),pol=(q,L)=>{L.forEach((z,j)=>j?q.lineTo(z[0],z[1]):q.moveTo(z[0],z[1]));q.closePath()},HA=[];for(let i=0;i<n*2;i++){const g=H2(i,seed),k=(i+.9*H2(i,seed+3))/(n*2);if(k>u)break;if(H2(i>>1,seed+9)<.3)continue;const p=at(k),z=ez((u-k)*7),s=H2(i,seed+4)>.42?1:-1,G=g*g*g,w=3+15*G+3*g,h=(1.5+11*G*H2(i,seed+1)+2*g)*z,x=p[0]+(H2(i,seed+13)-.5)*26,y=p[1]+s*(4+7*H2(i,seed+6))+1,r=H2(i,seed+5)-.5,l=H2(i,seed+7),A=[[x-w,y],[x-w*(.72-.3*l),y-h*(.35+.5*l)],[x+w*r,y-h],[x+w*(.55+.3*l),y-h*(.7-.5*l)],[x+w,y+1]],b=[[x+w*.35,y+2.6+w*.1],[x-w*.5,y+2+w*.08]];
    om.moveTo(x+w*1.35,y+2);om.ellipse(x+w*.25,y+2,w*1.1,1.4+w*.1,0,0,TAU);pol(bas,[...A,...b]);HA.push([[...A,[x+w*r*.6,y-h*.18]],i%2,w>8?A:0])}
  c.fillStyle='rgba(6,6,10,.26)';c.fill(om);c.fillStyle=T(R,.16);c.fill(bas);for(const k of [0,1]){const q=new Path2D();for(const z of HA)if(z[1]===k)pol(q,z[0]);c.fillStyle=T(R,.36+.16*k+.08*jour(at(u)[0]));c.fill(q)}for(const z of HA)if(z[2])brise(c,[z[2][1],z[2][2],z[2][3]],T(R,.78,.7),.9);c.restore()}
/* la crête qui court dans le sillon : boules qui montent à la tête et s'affaissent derrière */
function crete(c,P,u,t,h,seed){if(u<=0||u>=1.35)return;const n=P.length-1,at=k=>{const m=cl(k)*n,i=Math.min(n-1,m|0),f=m-i;return[lp(P[i][0],P[i+1][0],f),lp(P[i][1],P[i+1][1],f)]},B=[],G=[],f=u>1?1-(u-1)/.35:1;/* chaque mèche garde sa place sur la dalle : la crête passe, elle se lève puis retombe */for(let j=0;j<59;j++){const k=(j+.5)/59,i=(u-k)*59;if(i<=0||i>26)continue;const p=at(k),e=Math.exp(-i*.12)*f,z=H2(j,seed),n=ez(i/2.6)*(1-ez((i-20)/6)),r=(5+h*.28*z)*(.35+.65*e)*n;B.push([p[0]+(z-.5)*14-7*(1-n),p[1]-h*e*n*(.2+.75*H2(j,seed+2))-r*.3,r,j,-1]);if(i<9)G.push([p[0]-12+(z-.5)*50,p[1]-h*e*n*(.7+1.1*z),(1.4+2*z)*(1-ez((i-6)/3)),j+t*9])}nuage(c,B,jour(at(cl(u))[0]));grains(c,G,.85)}
/* vague de cendre : un mur de cendre fine qui roule, la poussière commune (LB.matiere.deferle). X front, Xs source, H hauteur, V = [x, y, r] creux tenu par la garde ; pente(x) : hauteur du sol sous elle, quand elle descend des marches */
function vague(c,t,X,Xs,H,G0,V,dev,a,pente){M.deferle(c,CE,{t,X,Xs,H,sol:G0,creux:V,a,pente,v:jour(X+Math.min(Xs-X,300)*.6)+.02,chaud:'brune'})}
/* flocon de cendre : petite plaque mate, deux tons (élément du vortex) */
function flocon(c,x,y,a,s){c.save();c.translate(x,y);c.rotate(a);c.scale(s*2.100,s*2.1);poly(c,[[-7,-1],[-3,-4],[3,-3],[7,0],[3,3.6],[-4,3]],T('cendre',.26));poly(c,[[-7,-1],[-3,-4],[3,-3],[6,-.6],[1,.8],[-4,1]],T('cendre',.6));c.restore()}
/* tourbillon : filets et flocons de cendre qui tournent autour de (x, y), rayon r ; dev : la moitié de devant */
function tourbillon(c,t,x,y,r,dev,v,a){if(r<3)return;c.save();c.globalAlpha*=a==null?1:a;for(let i=0;i<22;i++){const z=H2(i,51),w=H2(i,52),R=r*(.34+.78*z),b=i*2.399+t*(5.4-2.6*z),l=.7+.8*w,m=Math.sin(b+l*.5);if((m>0)!==!!dev)continue;LB.fx.virgule(c,x,y+(w-.5)*r*.7,R,R*(.34+.12*w),b,b+l,(3+r*.13*w),T('cendre',cl(v+(dev?.1:-.2)+(i%3-1)*.1)))}
  const F=[];for(let i=0;i<26;i++){const z=H2(i,55),b=i*2.399+t*(6-3*z),R=r*(.5+.75*z);if((Math.sin(b)>0)!==!!dev)continue;F.push([x+Math.cos(b)*R,y+Math.sin(b)*R*.4+(H2(i,56)-.5)*r*.9,b,.22+.3*H2(i,57)])}for(const q of F)flocon(c,...q);c.restore()}
const VX=LB.vortex.make();VX.NOY.t.cendre=['#3b363b','#746e6d','#b1aba7','#f3f0ea'];
/* chaîne-fouet : K = [[t, [p0, p1, p2, p3]], …] formes clés ; chaque point suit avec un retard qui grandit vers le bout */
const cle=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){const [a,A,e]=K[i],[b,Z]=K[i+1];if(t<b){const u=(t-a)/(b-a),k=e==='in'?u*u:e==='out'?1-(1-u)*(1-u):e==='lin'?u:ez(u);return A.map((p,j)=>[lp(p[0],Z[j][0],k),lp(p[1],Z[j][1],k)])}}return K[K.length-1][1]};
const bz=(r,k)=>{const q=1-k,a=q*q*q,b=3*q*q*k,d=3*q*k*k,e=k*k*k;return[a*r[0][0]+b*r[1][0]+d*r[2][0]+e*r[3][0],a*r[0][1]+b*r[1][1]+d*r[2][1]+e*r[3][1]]};
function fouet(KY,t,lag,anc,sol){const P=[],N=40;for(let i=0;i<=N;i++){const u=i/N,p=bz(cle(KY,t-lag*u),u);if(sol)p[1]=Math.min(p[1],sol);P.push(p)}if(anc){const dx=anc[0]-P[0][0],dy=anc[1]-P[0][1];P.forEach((p,i)=>{const w=Math.pow(1-i/N,3);p[0]+=dx*w;p[1]+=dy*w})}return P}
/* maillons le long d'une ligne de points : pas constant, un de face, un de champ ; ombre au sol si sol est donné */
function maillons(c,P,s,v,o){return LB.chaine(K5.T).fil(c,P,s*1.45,v,o)}
/* bout enfilé sur le bracelet ouvert : un maillon de face au bout de la ligne ; devant : seul son brin du bas, à repasser après le bracelet */
function enfile(c,P,s,v,sol,devant){const e=P[P.length-1],q=P[P.length-2],d=Math.hypot(e[0]-q[0],e[1]-q[1])||1,u=[e[0]+(e[0]-q[0])/d*9,e[1]+(e[1]-q[1])/d*9],L=devant?[q,e,u]:P.concat([u]),o={sol,ph:.01,ancre:L.length-1};if(!devant){maillons(c,L,s,v,o);return}c.save();c.beginPath();c.rect(e[0]-22,e[1]+1,44,22);c.clip();maillons(c,L,s,v,o);c.restore()}
/* choc sur la garde : ce qui frappe repart vers lui ; lumière chaude de la lanterne au contact, cendre renvoyée */
function choc(c,x,y,d,k,seed){if(d<0||d>.9)return;LB.contre.coup(c,d,[x,y],.55*k,seed*7,.12);LB.fx.gerbe(c,x+6,y,cl(d/.7),14,110*k,'#ffd58a',seed+3)}
return{tourbillon,nuage,grains,bouffee,emporte,sillon,crete,vague,flocon,VX,fouet,maillons,enfile,choc,jour,H2,ez,bz,cle}})();
