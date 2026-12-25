/* ===== la lave de la sortie : le bas de l'image est un lieu, pas un calque d'écran ; ce qui gicle part d'un choc, monte, retombe ===== */
{const {ez,cl,lerp,sin,cos,choc,TAU}=SP,HZ=LB.grands.HZ;
/* il n'y a plus de calque de lave posé sur l'écran : la lave visible en bas est celle du lac, dans le décor, et la caméra la porte.
   Tout ce qui se passe à la surface s'arrête au quai de pierre : rien ne coule sur les dalles */
AV.bruit=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b),h=(p,q)=>HZ(p*57+q*131+4000,s);return lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v)};   /* bruit doux, 0..1 */
/* le même bruit, cuit une fois pour toutes en table (640 x 256, il boucle dans les deux sens) : les plis et les déchirures ne font qu'y lire */
let PLI=null;AV.plis=()=>{if(PLI)return PLI;PLI=new Float32Array(640*256);const L=(i,j)=>HZ(i%40+(j%8)*57+4000,61);for(let y=0,q=0;y<256;y++){const j=y>>5,b=(y&31)/32,v=b*b*(3-2*b);for(let i=0;i<40;i++){const a0=L(i,j),a1=L(i+1,j),b0=L(i,j+1),b1=L(i+1,j+1),l=a0+(b0-a0)*v,m=a1+(b1-a1)*v;for(let k=0;k<16;k++){const a=k/16;PLI[q++]=l+(m-l)*a*a*(3-2*a)}}}return PLI};
AV.lac=c=>{c.beginPath();c.rect(QEDGE-4,-400,2000,1600);c.clip()};
/* ce qui nage sous la lave la soulève : un dos rond, couché sur le lac, plus clair au sommet ; il se resserre contre le quai au lieu de passer dessus */
AV.bosse=(c,x,t,bat,a,pres)=>{if(a<=.02)return;const L=QLAKE+7,g=Math.max(26,Math.min(96,x-QEDGE+6)),d=lerp(100,62,pres),h=(9+10*bat)*(1+.9*pres)*a;c.save();c.globalAlpha=Math.min(1,a*2);
 [['#e27435',1,1],['#f2923f',.84,.97],['#f9b457',.62,.9],['#ffdc98',.36,.8]].forEach(([col,z,k])=>{const X=q=>x+(q<0?q*g:q*d)*z,b=9*z;c.fillStyle=col;c.beginPath();for(let i=0;i<=24;i++){const q=i/24*2-1;c[i?'lineTo':'moveTo'](X(q),L-h*k*Math.pow(1-q*q,.95)*(.74+.6*AV.bruit(q*3.4+x*.02+9,t*3,83+z*4)))}for(let i=1;i<14;i++){const A=i/14*Math.PI;c.lineTo(X(cos(A)),L+sin(A)*b*(.55+.95*AV.bruit(A*2.6+5,t*2.4+z*2,84)))}c.closePath();c.fill()});
 /* la croûte refroidie, soulevée : elle craque, ses plaques s'écartent et basculent sur les flancs */
 for(let i=0;i<7;i++){const e=(i+.5)/7*2-1+.1*(HZ(i,85)-.5),ou=1+.32*pres+.1*bat,q=e*ou*.92;if(Math.abs(q)>.97)continue;const X=x+(q<0?q*g:q*d),y=L-h*Math.pow(1-q*q,.95)*(i%2?.72:.2),l=(11+7*HZ(i,87))*(1-.35*pres),A=[];for(let j=0;j<6;j++){const an=j/6*TAU+HZ(i,88),z=l*(.5+.75*HZ(i*7+j,89));A.push([X+cos(an)*z,y+sin(an)*z*.42+q*cos(an)*z*.3])}
  for(const [col,dy] of [['#6a1d14',1.6],['#a5371c',0]]){c.fillStyle=col;c.beginPath();A.forEach((p,j)=>c[j?'lineTo':'moveTo'](p[0],p[1]+dy));c.closePath();c.fill()}}
 c.restore();colGlow(c,x,L-h*.5,60+70*bat,'255,236,170',(.25+.4*bat)*a*(1-.85*pres))};
/* une gerbe : ce que le corps soulève est lancé pour de vrai. Des paquets de lave partent de son contour, chacun à son heure, et suivent leur chute ; ceux qui sont proches se soudent
   en une seule nappe (champ de densité, contour au seuil), ceux qui s'éloignent s'étirent, se détachent en gouttes et retombent dans le lac. Trois seuils : bord, chair, cœur.
   u : 0..1 sur la durée ; w : demi-largeur au départ ; h : hauteur du plus haut paquet ; el : élan de côté */
const TON=[['#a8331a',1],['#ee7a2a',.7],['#ffc266',.36]],SEUIL=[['#a8331a',.3,0],['#ee7a2a',.6,.3],['#ffc266',1.55,.8]];let CH=null;
/* contour d'un champ F (nx x ny, pas p) au seuil k : une seule forme à remplir, les cases pleines réunies par ligne */
const contour=AV.contour=(c,F,nx,ny,X0,Y0,p,k)=>{c.beginPath();for(let j=0;j<ny-1;j++){let run=-1;const y=Y0+j*p;for(let i=0;i<nx;i++){let m=0,a=0,b=0,d=0,e=0;if(i<nx-1){const o=j*nx+i;a=F[o];b=F[o+1];d=F[o+nx+1];e=F[o+nx];m=(a>k?1:0)|(b>k?2:0)|(d>k?4:0)|(e>k?8:0)}
  if(m===15){if(run<0)run=i;continue}if(run>=0){const x=X0+run*p;c.rect(x,y,(i-run)*p,p);run=-1}if(!m)continue;
  const x=X0+i*p,X=x+p,Y=y+p;let n=0;
  if(a>k){c.moveTo(x,y);n=1}if(a>k!==b>k){const g=x+p*(k-a)/(b-a);n++?c.lineTo(g,y):c.moveTo(g,y)}if(b>k)n++?c.lineTo(X,y):c.moveTo(X,y);if(b>k!==d>k){const g=y+p*(k-b)/(d-b);n++?c.lineTo(X,g):c.moveTo(X,g)}
  if(d>k)n++?c.lineTo(X,Y):c.moveTo(X,Y);if(d>k!==e>k){const g=X-p*(k-d)/(e-d);n++?c.lineTo(g,Y):c.moveTo(g,Y)}if(e>k)n++?c.lineTo(x,Y):c.moveTo(x,Y);if(e>k!==a>k){const g=Y-p*(k-e)/(a-e);n++?c.lineTo(x,g):c.moveTo(x,g)}c.closePath()}}c.fill()};
AV.gerbe=(c,x,y,u,w,h,sd,t,creux,el=0)=>{if(u<=0||u>=1)return;const R=(i,k)=>HZ(i,sd*13+k),N=Math.round(60+w*1.15),VOL=.74,G=8*h/(VOL*VOL),k0=Math.min(1.3,.86+w/210),P=[];let x0=1e9,x1=-1e9,y0=1e9;
 for(let i=0;i<N;i++){const v0=R(i,1)*2-1,v=creux?Math.sign(v0)*(1-creux*(1-Math.abs(v0))):v0,q=Math.pow(R(i,2),1.7),hh=h*(.1+.9*q)*(1-.55*v*v),V=Math.sqrt(2*G*hh),vx=(v*(.45+.75*R(i,3))+el*(.4+.8*q)+(R(i,4)-.5)*.3)*w*1.35,s=u-.15*R(i,5)*(1-.5*q);if(s<=0)continue;
  const X=x+v*w*.7+vx*s,Y=y+3-V*s+G*s*s/2,vy=-V+G*s,r=(2.1+5.2*R(i,6)*R(i,7)*(1-.6*q)+1.6*(1-q))*k0*(1-.4*u)*Math.min(1,.5+s*6)*cl((X-QEDGE-3)/14);if(Y>y+5||r<.4)continue;
  const sp=Math.hypot(vx,vy)/(h*4),e=1+Math.min(1.5,sp*1.5);P.push([X,Y,r*2.15,e,Math.atan2(vy,vx)]);x0=Math.min(x0,X-r*5);x1=Math.max(x1,X+r*5);y0=Math.min(y0,Y-r*5)}
 if(!P.length)return;const p=2.5,nx=Math.min(420,Math.ceil((x1-x0)/p)+2),y1=y+6,ny=Math.min(260,Math.ceil((y1-y0)/p)+1);if(!CH||CH.length<nx*ny)CH=new Float32Array(Math.max(nx*ny,60000));const F=CH;F.fill(0,0,nx*ny);
 for(const [X,Y,r,e,an] of P){const C=cos(an),S=sin(an),rl=r*e,rt=r/Math.sqrt(e),mx=Math.hypot(rl*C,rt*S),my=Math.hypot(rl*S,rt*C),i0=Math.max(0,Math.ceil((X-mx-x0)/p)),i1=Math.min(nx-1,Math.floor((X+mx-x0)/p)),j0=Math.max(0,Math.ceil((Y-my-y0)/p)),j1=Math.min(ny-1,Math.floor((Y+my-y0)/p));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const dx=x0+i*p-X,dy=y0+j*p-Y,a=(dx*C+dy*S)/rl,b=(dy*C-dx*S)/rt,d=a*a+b*b;if(d<1)F[j*nx+i]+=(1-d)*(1-d)}}
 /* au ras du lac la nappe s'évase et s'y fond */SEUIL.forEach(([col,k,o])=>{if(creux)k*=k>1?2.7:k>.5?2:1;c.fillStyle=col;contour(c,F,nx,ny,x0-o,y0-o*1.4,p,k)})};
/* il s'arrache : une couronne basse là où son buste crève la lave, puis une gerbe plus haute là où ses jambes la quittent, lancée dans son élan */
AV.arrache=(c,u,t,d,X0)=>{AV.gerbe(c,500,QLAKE+6,u/.55,88,120,2,t,0,.3);const s=u-d*.36;AV.gerbe(c,lerp(560,X0,.3),QLAKE+8,s/.62,64,215,4,t,0,.45)};
/* ce qui coule de lui : un filet qui s'allonge sous une bosse, sa goutte grossit, se détache et tombe jusqu'au lac */
AV.coulure=(c,a,w,t,i,k)=>{if(k<=.03)return;const T=.85+.3*HZ(i,71),v=((t/T+HZ(i,72))%1+1)%1,D=.62,r=w*.3*k,ln=v<D?(8+34*Math.pow(v/D,1.7))*k:lerp(42,8,ez((v-D)/.24))*k,G=(x,y,R,et)=>TON.forEach(([col,z])=>{c.fillStyle=col;const q=R*(z*.92+.08);c.beginPath();c.moveTo(x,y-q*(1.1+et));c.quadraticCurveTo(x+q*.35,y-q*.8,x+q,y);c.arc(x,y,q,0,Math.PI);c.quadraticCurveTo(x-q*.35,y-q*.8,x,y-q*(1.1+et));c.fill()});
 TON.forEach(([col,z])=>{c.fillStyle=col;const h=r*z;c.beginPath();c.moveTo(a[0]-h*1.5,a[1]-3*z);c.quadraticCurveTo(a[0]-h*.45,a[1]+3,a[0]-h*.3,a[1]+ln);c.lineTo(a[0]+h*.3,a[1]+ln);c.quadraticCurveTo(a[0]+h*.45,a[1]+3,a[0]+h*1.5,a[1]-3*z);c.quadraticCurveTo(a[0],a[1]-5*z,a[0]-h*1.5,a[1]-3*z);c.fill()});
 G(a[0],a[1]+ln,r*(v<D?.45+.5*v/D:.4),.6);if(v>=D){const u=(v-D)*T,y=a[1]+42*k+520*u*u*1.0+20*u;if(y<QLAKE+4)G(a[0],y,r*.95,1.2+u*3)}};
/* la neige au premier plan : même cadrage que le lieu, un peu amplifié (elle est plus près de nous), secousse comprise */
AV.flocons=(c,tm,k,SEC,t)=>{const z=k.z,x=Math.max(480/z,Math.min(960-480/z,k.x)),y=Math.max(270/z,Math.min(540-270/z,k.y)),Z=1+(z-1)*1.2,s=reduce||!LB.access.get('shake')?0:Math.max(0,...SEC.map(([a,f,d])=>f*choc(t,a,d,0)));c.save();c.translate(480+sin(t*83)*s*.6,270+cos(t*71)*s*1.1);c.scale(Z,Z);c.translate(-x,-y);BEL3.neige(c,tm);c.restore()};
}
