/* ---------- FEU4 : la matière des sorts et des contres du chapitre IV ----------
   Un seul feu et un seul froid, peints comme le reste du chapitre : des masses à bords roulés, en quatre tons mats, qui se déplacent, se défont et laissent une trace.
   Rien n'est tiré au hasard pendant l'image (tout sort d'une graine), aucun flou, aucun contour autour d'un sort. */
const FEU4=(()=>{const TAU=Math.PI*2,{rn,cl,lp}=K4,FX=LB.fx,sin=Math.sin,cos=Math.cos;
const FEU=['#8e2418','#d4501f','#ff9a35','#ffe08a'],OR=['#a8481c','#f0942f','#ffd06a','#fff6d2'],FROID=['#2b6f9f','#6fb9d3','#bfe6ea','#fbfff6'],NUIT=['#071631','#04102c','#020a1f','#0a2148'],ENCRE=['#0d2347','#071630','#040d20','#1c3a62'];
const HZ=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
/* ---- flux : une matière qui roule le long d'un trajet. X(u) donne le point ; W(u) la demi-largeur ; k0 et k1 la part visible ; o : tons, al, v vitesse des vagues, dents (pointes du front), n pas, vol morceaux détachés, seul (ne peindre qu'un ton, pour fondre plusieurs langues) */
function flux(c,X,W,k0,k1,t,o){o=o||{};if(o.seul)return;if(o.tons===FROID)return LB.matiere.bise(c,X,W,k0,k1,t,o.al==null?1:o.al);const doux=o.dents===0,g=c.globalAlpha;c.globalAlpha=g*(o.al==null?1:o.al);LB.matiere.souffle(c,X,W,k0,k1,t,LB.matiere.ton(o.tons),{nl:doux?6:11,nf:6,fum:0,front:6,eff:doux||o.seul!=null});c.globalAlpha=g}
/* mèche : une petite langue détachée, courbe, effilée derrière elle */
function meche(c,x,y,z,a,col){const A=cos(a)*z,B=sin(a)*z;c.fillStyle=col;c.beginPath();c.moveTo(x+A,y+B);c.quadraticCurveTo(x-B*.75,y+A*.75,x-A*1.9-B*.5,y-B*1.9+A*.5);c.quadraticCurveTo(x+B*.25-A*.3,y-A*.25-B*.3,x+B*.6,y-A*.6);c.quadraticCurveTo(x+A*.8+B*.5,y+B*.8-A*.5,x+A,y+B);c.fill()}
/* ---- masse : boule de matière vive, bord en langues qui remontent ; k0 à 3 : nombre de tons encore vivants ; dir : d'où elle vient */
function masse(c,x,y,r,t,o){if(r<1)return;o=o||{};const m=LB.matiere,n=m.ton(o.tons),g=c.globalAlpha,mx=o.fx||0,my=o.fy==null?-1:o.fy,L=[],J=[];c.globalAlpha=g*(o.al==null?1:o.al);
    for(let i=0;i<11;i++){const a=i*2.4+t*.5,q=.62*Math.sqrt((i+.5)/11),C=Math.cos(a)*r*q,S=Math.sin(a)*r*q;L.push([x+C*1.15,y+S*1.15,r*.42]);if(i<6)J.push([x-mx*r*.12+C*.8,y-my*r*.12+S*.8,r*.34])}
    m.masse(c,n,L,.26);if(!(o.j0>=2))for(let i=0;i<9;i++){const a=i/9*TAU+t*.4,b=Math.atan2(Math.sin(a)*.9+my*.8,Math.cos(a)*.9+mx*.8);m.langue(c,x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,b,r*(.75+.5*m.H(i,5)),i,t,n)}
    m.masse(c,n,J,.66);m.nuage(c,n,[[x-mx*r*.2,y-my*r*.2,r*.34]],.98,.95);c.globalAlpha=g}
/* ---- volute : bouffée peinte (fumée, vapeur, neige), bord en bosses, ventre d'ombre et dos clair ; elle se troue en vieillissant */
const FUM=['#2a1a2c','#4a2a38'],VAP=['#7fb0c8','#d9eef0'],NEI=['#a9cfde','#f6fcf4'];
function volute(c,x,y,r,s,al,T){if(r<1||al<=0)return;LB.matiere.nuage(c,LB.matiere.rampe(T),[[x,y,r*1.2,(s|0)&3]],.45,al)}
/* bouffées qui montent d'un point : d secondes, n, portée, montée, durée */
function bouffee(c,x,y,d,o){const vie=o.vie||1.1;if(d<0||d>vie+.35)return;const q=rn(o.seed||5),T=o.tons||VAP;for(let i=0;i<(o.n||7);i++){const r0=q(),r1=q(),r2=q(),e=(d-r2*.3)/vie;if(e<=0||e>=1)continue;const s=1-(1-e)*(1-e),a=(o.a==null?-Math.PI/2:o.a)+(r0-.5)*(o.ouv==null?2.6:o.ouv),D=(o.d||50)*(.3+.9*r1)*s;volute(c,x+cos(a)*D+(o.vent||0)*e*e,y+sin(a)*D*.8-(o.monte==null?46:o.monte)*e*e*(.5+r0),(o.r||13)*(.45+.8*r1)*(.45+.9*s)*(1-.35*e),i+(o.seed||0)*7,(o.al||.8)*Math.min(1,e*7)*Math.pow(1-e,1.2),T)}}
/* ---- déflagration : une boule de feu qui roule. Des paquets de flammes sortent du choc, se fondent en une seule masse, se creusent, se détachent en langues qui montent.
   o : dir, ouv (secteur), R portée, n, tons, seed, vie, monte */
/* gerbe : plusieurs langues peintes ton par ton, donc fondues en une seule masse. L : [X, W, k0, k1, phase, force des tons 0 à 3] */
function fondu(c,L,t,o){for(let j=0;j<4;j++)for(const [X,W,k0,k1,ph,F] of L){const f=F?F[j]:1;if(f>.04)flux(c,X,u=>W(u)*f,k0,k1,t+ph,Object.assign({seul:j},o))}}
function deflag(c,x,y,d,o){const vie=o.vie||.66;if(d<0||d>vie*1.5)return;LB.matiere.boom(c,x,y,d,(o.R||110)*1.02,{ton:LB.matiere.ton(o.tons),nuit:'suie',an:o.ouv==null||o.ouv>5?null:o.dir||0,dur:vie,seed:o.seed||1,sansF:o.fumee===0})}
/* ---- glace : éclats taillés dans la masse, quatre facettes et une cassure, cuits une fois. 0 à 3 : morceaux trapus ; 4 à 7 : échardes */
let GL=null;const FORMES=[[[-15,4],[-9,-9],[4,-12],[15,-4],[11,8],[-3,12],[1,-1]],[[-13,-5],[-1,-12],[13,-7],[12,6],[2,11],[-12,7],[-2,0]],[[-16,1],[-5,-10],[9,-8],[16,3],[5,9],[-8,10],[2,-1]],[[-11,-8],[6,-11],[14,1],[8,11],[-6,9],[-14,3],[-1,-2]],
  [[-31,2],[-12,-7],[8,-6],[30,-1],[10,5],[-10,7],[-4,-1]],[[-28,-3],[-6,-6],[16,-7],[28,2],[6,7],[-16,4],[2,0]],[[-33,0],[-18,-6],[4,-8],[33,1],[2,4],[-14,5],[-6,-2]],[[-26,4],[-14,-5],[10,-6],[27,-3],[14,5],[-4,8],[1,-1]]];
const glace=()=>GL||(GL=FORMES.map((F,k)=>LB.cacheLayer(76,34,c=>{c.translate(38,17);const m=F[6],P=F.slice(0,6),T=v=>K4.T('glace',v);for(let i=0;i<6;i++){const a=P[i],b=P[(i+1)%6],up=-((a[1]+b[1])/2-m[1])/12,dr=((a[0]+b[0])/2-m[0])/(k>3?40:18);K4.poly(c,[a,b,m],T(cl(.5+.34*up+.16*dr+.05*(i%2))))}
  /* veine de cassure et cœur plus sombre : on voit l'épaisseur */
  K4.poly(c,[[m[0]-5,m[1]+1],[m[0]+3,m[1]-1],[m[0]+7,m[1]+3],[m[0]-1,m[1]+5]],T(.34));K4.brise(c,[[lp(P[0][0],m[0],.3),lp(P[0][1],m[1],.3)],m,[lp(P[3][0],m[0],.35),lp(P[3][1],m[1],.35)]],K4.T('glace',.98,.85),.9);K4.brise(c,[P[0],P[1],P[2]],K4.T('glace',1,.95),1.3)},{k:Math.min(LB.dpr,2)})));
LB.mem.onLost(()=>{GL=null});
function bloc(c,i,x,y,a,s){if(s<=.05)return;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.drawImage(glace()[i&7],-38,-17,76,34);c.restore()}
/* débris : ils volent, rebondissent une fois et restent couchés au sol, puis fondent. o : n, v, dir, ouv, s, sol, vie, seed, ech (part d'échardes) */
function debris(c,x,y,d,o){const vie=o.vie||1.2;if(d<0||d>vie)return;const q=rn(o.seed||3),sol=o.sol==null?1e4:o.sol,G=900;for(let i=0;i<(o.n||12);i++){const h=q(),h2=q(),h3=q(),a=(o.dir==null?-Math.PI/2:o.dir)+(h-.5)*(o.ouv==null?TAU:o.ouv),v=(o.v||300)*(.35+.85*h2),s=(o.s||.55)*(.35+h3*h3*1.1),vx=cos(a)*v,vy=sin(a)*v-40,Y0=sol+(i%4)*3-y;const e0=(o.r0||0)*Math.min(1,.6+h2);let X=vx*d+cos(a)*e0,Y=vy*d+G/2*d*d+sin(a)*e0*(sol<1e4?0:1),r=h*6+(h2-.5)*18*d;
    if(sol<1e4){const tc=(-vy+Math.sqrt(Math.max(0,vy*vy+2*G*Y0)))/G;if(d>tc){const e=d-tc,v2=-(vy+G*tc)*.3,Yb=v2*e+G/2*e*e;X=vx*tc+cos(a)*e0+vx*.35*Math.min(e,.35);if(Yb<0)Y=Y0+Yb;else Y=Y0;r=h*6+(h2-.5)*18*tc+(Yb<0?(h-.5)*5*e:0);if(Yb>=0)r=Math.round(r/Math.PI)*Math.PI+.08*(i%3-1)}}
    const f=1-cl((d-vie*.62)/(vie*.38));bloc(c,h3>(o.ech==null?.55:1-o.ech)?4+i%4:i%4,x+X,y+Y,r,s*Math.sqrt(f))}}
/* braises : elles filent, freinent, puis montent en se tordant */
function braises(c,x,y,d,o){const vie=o.vie||1;if(d<0||d>vie)return;const q=rn(o.seed||9);for(let i=0;i<(o.n||16);i++){const h=q(),h2=q(),a=(o.dir==null?0:o.dir)+(h-.5)*(o.ouv==null?TAU:o.ouv),L=vie*(.45+.55*h2);if(d>L)continue;const e=d/L,s=1-Math.pow(1-e,2.4),D=(o.R||120)*(.35+h2)*s,X=x+cos(a)*D+sin(d*9+i)*5*e,Y=y+sin(a)*D*.85-70*e*e*(.4+h)+(o.g||0)*d*d,l=(1.2+3.4*(1-e))*(.6+.7*h);c.fillStyle=i%3?(e<.5?'#ffc768':'#ff9a35'):(e<.6?'#fff3cf':'#d4501f');const b=a+(e>.5?-.9*(e-.5):0),A=cos(b)*l*2.1*(1-e*.6),B=sin(b)*l*2.1*(1-e*.6)-l*e;c.beginPath();c.moveTo(X+A,Y+B);c.lineTo(X-B*.3,Y+A*.3);c.lineTo(X-A*.8,Y-B*.8);c.lineTo(X+B*.3,Y-A*.3);c.fill()}}
/* flammes qui restent accrochées : pts [x, y, taille], k force */
function accroche(c,L,t,k,s){if(k<=.03)return;L.forEach(([x,y,z],i)=>{const h=z*k*(.8+.3*sin(t*9+i*2.4));FX.flamme(c,x,y,h*.34,h,sin(t*6+i)*h*.16,t*8+i*1.9+(s||0),Math.min(1,k*3)*c.globalAlpha)})}
/* cassures chaudes laissées sur la cuirasse, la robe ou la peau : du blanc au rouge sombre */
function balafre(c,x,y,d,o){const vie=o.vie||1;if(d<0||d>vie)return;const e=d/vie,q=rn(o.seed||4),R=o.R||40,T=e<.18?['#ff9a35','#fffbea']:e<.45?['#d4501f','#ffe08a']:e<.72?['#8e2418','#ff9a35']:['#5a1c18','#d4501f'],k=1-Math.pow(1-Math.min(1,d/.09),2),f=1-cl((e-.6)/.4);for(let i=0;i<(o.n||5);i++){let a=(o.dir||0)+(i+.5)/(o.n||5)*TAU+(q()-.5)*.7;const P=[[x,y]];for(let j=0;j<4;j++){const p=P[j],l=R*(.2+.2*q());a+=(q()-.5)*1.1;P.push([p[0]+cos(a)*l,p[1]+sin(a)*l*.9])}FX.brisure(c,P,k,3.4*f,T[0],.8);FX.brisure(c,P,k*.86,1.5*f,T[1],.8)}}
/* faisceau : lame de lumière à travers la poussière ; s'ouvre de w0 à w1 ; k part parcourue, a opacité */
function faisceau(c,A,B,w0,w1,k,a,t,o){if(k<=0||a<=0)return;const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,g=c.globalAlpha,E=[A[0]+dx*k,A[1]+dy*k],T=(o&&o.tons)||['#d9702c','#ffb14e','#ffdf94','#fffbea'];
  [[1,.2],[.68,.32],[.36,.55],[.12,.95]].forEach(([m,al],j)=>{const p=.92+.08*sin(t*19+j*2),a0=w0*m*p,a1=lp(w0,w1,k)*m*p;c.globalAlpha=g*a*al;c.fillStyle=T[j];c.beginPath();c.moveTo(A[0]+nx*a0,A[1]+ny*a0);c.lineTo(E[0]+nx*a1,E[1]+ny*a1);c.quadraticCurveTo(E[0]+dx/l*a1*.9,E[1]+dy/l*a1*.9,E[0]-nx*a1,E[1]-ny*a1);c.lineTo(A[0]-nx*a0,A[1]-ny*a0);c.fill()});
  /* poussière prise dans la lumière */
  c.fillStyle='#fff6d2';for(let i=0;i<9;i++){const u=(HZ(i,3)+t*.35)%1;if(u>k)continue;const w=lp(w0,w1,u)*(HZ(i,7)-.5)*1.5,z=1+1.3*HZ(i,5);c.globalAlpha=g*a*.8*sin(Math.PI*u);c.fillRect(A[0]+dx*u+nx*w,A[1]+dy*u+ny*w,z,z)}c.globalAlpha=g}
/* flaque de chaleur au sol, et eau de fonte qui reste un moment */
function fonte(c,x,y,d,rx,vie){vie=vie||1.6;if(d<0||d>vie)return;const e=1-Math.pow(1-Math.min(1,d/.5),2),f=1-cl((d-vie*.55)/(vie*.45)),g=c.globalAlpha;for(let j=0;j<3;j++){c.globalAlpha=g*f*[.5,.55,.8][j];c.fillStyle=['#0c2a55','#2f6f9c','#ffb45c'][j];const r=rx*e*[1,.72,.34*(1-cl(d/.6))][j];if(r<1)continue;c.beginPath();for(let i=0;i<=12;i++){const a=i/12*TAU,q=r*(1+.13*sin((i%12)*2.6+j)),X=x+cos(a)*q,Y=y+sin(a)*q*.17;i?c.quadraticCurveTo(x+cos(a-TAU/24)*r*1.09,y+sin(a-TAU/24)*r*.185,X,Y):c.moveTo(X,Y)}c.fill()}c.globalAlpha=g}
return{FEU,OR,FROID,NUIT,ENCRE,FUM,VAP,NEI,HZ,flux,meche,masse,volute,bouffee,deflag,fondu,bloc,debris,braises,accroche,balafre,faisceau,fonte}})();
