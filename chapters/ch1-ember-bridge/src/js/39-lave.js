/* ===== la lave de la Fonderie (planche docs/planches/c1-defauts.html, validée le 25 décembre) : ce qui gicle part d'un choc, monte et retombe ; la couche épaisse qui recouvre le Colosse à sa sortie, les tornades nées du lac, le feu de rage tenu à son dos.
   Rien n'est posé sur l'écran : tout est dans le lieu, et s'arrête au quai de pierre. ===== */
const LAVES=(()=>{const {ez,cl,lerp,sin,cos,TAU}=DEF,HZ=LB.grands.HZ,LV={},Lt={bras:-.04,brasFin:.25,corps:[0,.22],relief:[0,.25,.14]};   /* Lt : bascules du bras au corps entier, depuis FF.monte (s) */
/* petits calques et tables de travail, rendus hors de la Fonderie */
const CV={};LB.mem.set('c1-laves',{uses:['p2'],free:()=>{for(const n in CV){LB.mem.zero(CV[n]);delete CV[n]}}});const toile=n=>{LB.mem.use('c1-laves');return CV[n]||(CV[n]=document.createElement('canvas'))};
LV.bruit=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b),h=(p,q)=>HZ(p*57+q*131+4000,s);return lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v)};   /* bruit doux, 0..1 */
/* le même bruit, cuit une fois pour toutes en table (640 x 256, il boucle dans les deux sens) : les plis et les déchirures ne font qu'y lire */
let PLI=null;LV.plis=()=>{if(PLI)return PLI;PLI=new Float32Array(640*256);const L=(i,j)=>HZ(i%40+(j%8)*57+4000,61);for(let y=0,q=0;y<256;y++){const j=y>>5,b=(y&31)/32,v=b*b*(3-2*b);for(let i=0;i<40;i++){const a0=L(i,j),a1=L(i+1,j),b0=L(i,j+1),b1=L(i+1,j+1),l=a0+(b0-a0)*v,m=a1+(b1-a1)*v;for(let k=0;k<16;k++){const a=k/16;PLI[q++]=l+(m-l)*a*a*(3-2*a)}}}return PLI};
LV.lac=c=>{c.beginPath();c.rect(QEDGE-4,-400,2000,1600);c.clip()};
/* ce qui nage sous la lave la soulève : un dos rond, couché sur le lac, plus clair au sommet ; il se resserre contre le quai au lieu de passer dessus */
LV.bosse=(c,x,t,bat,a,pres)=>{if(a<=.02)return;const L=QLAKE+7,g=Math.max(26,Math.min(96,x-QEDGE+6)),d=lerp(100,62,pres),h=(9+10*bat)*(1+.9*pres)*a;c.save();c.globalAlpha=Math.min(1,a*2);
 [['#e27435',1,1],['#f2923f',.84,.97],['#f9b457',.62,.9],['#ffdc98',.36,.8]].forEach(([col,z,k])=>{const X=q=>x+(q<0?q*g:q*d)*z,b=9*z;c.fillStyle=col;c.beginPath();for(let i=0;i<=24;i++){const q=i/24*2-1;c[i?'lineTo':'moveTo'](X(q),L-h*k*Math.pow(1-q*q,.95)*(.74+.6*LV.bruit(q*3.4+x*.02+9,t*3,83+z*4)))}for(let i=1;i<14;i++){const A=i/14*Math.PI;c.lineTo(X(cos(A)),L+sin(A)*b*(.55+.95*LV.bruit(A*2.6+5,t*2.4+z*2,84)))}c.closePath();c.fill()});
 /* la croûte refroidie, soulevée : elle craque, ses plaques s'écartent et basculent sur les flancs */
 for(let i=0;i<7;i++){const e=(i+.5)/7*2-1+.1*(HZ(i,85)-.5),ou=1+.32*pres+.1*bat,q=e*ou*.92;if(Math.abs(q)>.97)continue;const X=x+(q<0?q*g:q*d),y=L-h*Math.pow(1-q*q,.95)*(i%2?.72:.2),l=(11+7*HZ(i,87))*(1-.35*pres),A=[];for(let j=0;j<6;j++){const an=j/6*TAU+HZ(i,88),z=l*(.5+.75*HZ(i*7+j,89));A.push([X+cos(an)*z,y+sin(an)*z*.42+q*cos(an)*z*.3])}
  for(const [col,dy] of [['#6a1d14',1.6],['#a5371c',0]]){c.fillStyle=col;c.beginPath();A.forEach((p,j)=>c[j?'lineTo':'moveTo'](p[0],p[1]+dy));c.closePath();c.fill()}}
 c.restore();colGlow(c,x,L-h*.5,60+70*bat,'255,236,170',(.25+.4*bat)*a*(1-.85*pres))};
/* une gerbe : ce que le corps soulève est lancé pour de vrai. Des paquets de lave partent de son contour, chacun à son heure, et suivent leur chute ; ceux qui sont proches se soudent
   en une seule nappe (champ de densité, contour au seuil), ceux qui s'éloignent s'étirent, se détachent en gouttes et retombent dans le lac. Trois seuils : bord, chair, cœur.
   u : 0..1 sur la durée ; w : demi-largeur au départ ; h : hauteur du plus haut paquet ; el : élan de côté */
const TON=[['#a8331a',1],['#ee7a2a',.7],['#ffc266',.36]],SEUIL=[['#a8331a',.3,0],['#ee7a2a',.6,.3],['#ffc266',1.55,.8]];let CH=null,CH2=null,CE=null;
/* contour d'un champ F (nx x ny, pas p) au seuil k : une seule forme à remplir, les cases pleines réunies par ligne */
const contour=(c,F,nx,ny,X0,Y0,p,k)=>{c.beginPath();for(let j=0;j<ny-1;j++){let run=-1;const y=Y0+j*p;for(let i=0;i<nx;i++){let m=0,a=0,b=0,d=0,e=0;if(i<nx-1){const o=j*nx+i;a=F[o];b=F[o+1];d=F[o+nx+1];e=F[o+nx];m=(a>k?1:0)|(b>k?2:0)|(d>k?4:0)|(e>k?8:0)}
  if(m===15){if(run<0)run=i;continue}if(run>=0){const x=X0+run*p;c.rect(x,y,(i-run)*p,p);run=-1}if(!m)continue;
  const x=X0+i*p,X=x+p,Y=y+p;let n=0;
  if(a>k){c.moveTo(x,y);n=1}if(a>k!==b>k){const g=x+p*(k-a)/(b-a);n++?c.lineTo(g,y):c.moveTo(g,y)}if(b>k)n++?c.lineTo(X,y):c.moveTo(X,y);if(b>k!==d>k){const g=y+p*(k-b)/(d-b);n++?c.lineTo(X,g):c.moveTo(X,g)}
  if(d>k)n++?c.lineTo(X,Y):c.moveTo(X,Y);if(d>k!==e>k){const g=X-p*(k-d)/(e-d);n++?c.lineTo(g,Y):c.moveTo(g,Y)}if(e>k)n++?c.lineTo(x,Y):c.moveTo(x,Y);if(e>k!==a>k){const g=Y-p*(k-e)/(a-e);n++?c.lineTo(x,g):c.moveTo(x,g)}c.closePath()}}c.fill()};
const gerbe=(c,x,y,u,w,h,sd,t,creux,el=0)=>{if(u<=0||u>=1)return;const R=(i,k)=>HZ(i,sd*13+k),N=Math.round(60+w*1.15),VOL=.74,G=8*h/(VOL*VOL),k0=Math.min(1.3,.86+w/210),P=[];let x0=1e9,x1=-1e9,y0=1e9;
 for(let i=0;i<N;i++){const v0=R(i,1)*2-1,v=creux?Math.sign(v0)*(1-creux*(1-Math.abs(v0))):v0,q=Math.pow(R(i,2),1.7),hh=h*(.1+.9*q)*(1-.55*v*v),V=Math.sqrt(2*G*hh),vx=(v*(.45+.75*R(i,3))+el*(.4+.8*q)+(R(i,4)-.5)*.3)*w*1.35,s=u-.15*R(i,5)*(1-.5*q);if(s<=0)continue;
  const X=x+v*w*.7+vx*s,Y=y+3-V*s+G*s*s/2,vy=-V+G*s,r=(2.1+5.2*R(i,6)*R(i,7)*(1-.6*q)+1.6*(1-q))*k0*(1-.4*u)*Math.min(1,.5+s*6)*cl((X-QEDGE-3)/14);if(Y>y+5||r<.4)continue;
  const sp=Math.hypot(vx,vy)/(h*4),e=1+Math.min(1.5,sp*1.5);P.push([X,Y,r*2.15,e,Math.atan2(vy,vx)]);x0=Math.min(x0,X-r*5);x1=Math.max(x1,X+r*5);y0=Math.min(y0,Y-r*5)}
 if(!P.length)return;const p=2.5,nx=Math.min(420,Math.ceil((x1-x0)/p)+2),y1=y+6,ny=Math.min(260,Math.ceil((y1-y0)/p)+1);if(!CH||CH.length<nx*ny)CH=new Float32Array(Math.max(nx*ny,60000));const F=CH;F.fill(0,0,nx*ny);
 for(const [X,Y,r,e,an] of P){const C=cos(an),S=sin(an),rl=r*e,rt=r/Math.sqrt(e),mx=Math.hypot(rl*C,rt*S),my=Math.hypot(rl*S,rt*C),i0=Math.max(0,Math.ceil((X-mx-x0)/p)),i1=Math.min(nx-1,Math.floor((X+mx-x0)/p)),j0=Math.max(0,Math.ceil((Y-my-y0)/p)),j1=Math.min(ny-1,Math.floor((Y+my-y0)/p));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const dx=x0+i*p-X,dy=y0+j*p-Y,a=(dx*C+dy*S)/rl,b=(dy*C-dx*S)/rt,d=a*a+b*b;if(d<1)F[j*nx+i]+=(1-d)*(1-d)}}
 /* au ras du lac la nappe s'évase et s'y fond */SEUIL.forEach(([col,k,o])=>{if(creux)k*=k>1?2.7:k>.5?2:1;c.fillStyle=col;contour(c,F,nx,ny,x0-o,y0-o*1.4,p,k)})};
/* il s'arrache : une couronne basse là où son buste crève la lave, puis une gerbe plus haute là où ses jambes la quittent, lancée dans son élan */
LV.arrache=(c,u,t,d,X0)=>{gerbe(c,500,QLAKE+6,u/.55,88,120,2,t,0,.3);const s=u-d*.36;gerbe(c,lerp(560,X0,.3),QLAKE+8,s/.62,64,215,4,t,0,.45)};
/* ce qui coule de lui : un filet qui s'allonge sous une bosse, sa goutte grossit, se détache et tombe jusqu'au lac */
LV.coulure=(c,a,w,t,i,k)=>{if(k<=.03)return;const T=.85+.3*HZ(i,71),v=((t/T+HZ(i,72))%1+1)%1,D=.62,r=w*.3*k,ln=v<D?(8+34*Math.pow(v/D,1.7))*k:lerp(42,8,ez((v-D)/.24))*k,G=(x,y,R,et)=>TON.forEach(([col,z])=>{c.fillStyle=col;const q=R*(z*.92+.08);c.beginPath();c.moveTo(x,y-q*(1.1+et));c.quadraticCurveTo(x+q*.35,y-q*.8,x+q,y);c.arc(x,y,q,0,Math.PI);c.quadraticCurveTo(x-q*.35,y-q*.8,x,y-q*(1.1+et));c.fill()});
 TON.forEach(([col,z])=>{c.fillStyle=col;const h=r*z;c.beginPath();c.moveTo(a[0]-h*1.5,a[1]-3*z);c.quadraticCurveTo(a[0]-h*.45,a[1]+3,a[0]-h*.3,a[1]+ln);c.lineTo(a[0]+h*.3,a[1]+ln);c.quadraticCurveTo(a[0]+h*.45,a[1]+3,a[0]+h*1.5,a[1]-3*z);c.quadraticCurveTo(a[0],a[1]-5*z,a[0]-h*1.5,a[1]-3*z);c.fill()});
 G(a[0],a[1]+ln,r*(v<D?.45+.5*v/D:.4),.6);if(v>=D){const u=(v-D)*T,y=a[1]+42*k+520*u*u*1.0+20*u;if(y<QLAKE+4)G(a[0],y,r*.95,1.2+u*3)}};
/* ---- 6. le feu de la rage sort de son dos : il part de derrière la nuque et les épaules, et penche avec lui. Les points sont sur le buste, les flammes montent droit ---- */
const DOS=[[-92,-206,17,70,-16,0],[-20,-246,26,118,-6,1.3],[20,-258,32,168,6,2.9],[56,-250,25,126,14,4.1],[92,-232,20,88,16,5.6]];
LV.feuDos=(c,M,t,f)=>{if(f<=.01)return;const A=M.A,vx=reduce?0:sin(t*2.1)*5;DOS.forEach(([x0,y0,w,h,l,p])=>{const x=A[0]*x0+A[2]*y0+A[4],y=A[1]*x0+A[3]*y0+A[5],k=.84+.16*sin(t*8+p*2)+.08*sin(t*17+p),v=(t*1.1+p*.31)%1;FXN.flamme(c,x,y,w*(.8+.2*f),h*f*1.35*k,l+vx+6*sin(t*3+p),t*11+p*2);FXN.lambeau(c,x+l*(1+v)+sin(t*6+p)*6,y-h*f*(1+v*.7),w*.3*(1-v),h*.22*(1-v)*f,l*.2,t*13+p)})};
/* ---- 7. la tornade : elle s'arrache à la lave, son pied y reste jusqu'au bloc, puis elle monte dessus ---- */
const LY=QLAKE+9;
LV.tornade=(c,x,y,h,w,t,d)=>{const u=Math.min(1,(d+.55)/.55),v=Math.max(0,d/.55),m=ez((QEDGE-4-x)/22),py=lerp(LY,y,m),k=d<0?ez(u*2.2):1-v,sur=(1-m)*(1-m);h+=(py-y)*k;
 if(sur>.02&&k>.02){/* la lave s'ouvre et tourne sous elle : creux clair, bourrelet, reflet qui s'étire vers nous */
  c.save();const r=w*(1.15+.1*sin(t*13));c.globalAlpha=sur*k;const G=c.createRadialGradient(x,py,4,x,py,r*3.2);G.addColorStop(0,'rgba(255,226,140,.62)');G.addColorStop(.4,'rgba(255,150,60,.3)');G.addColorStop(1,'rgba(255,110,40,0)');c.save();c.translate(0,py);c.scale(1,.24);c.translate(0,-py);c.fillStyle=G;c.fillRect(x-r*3.2,py-r*3.2,r*6.4,r*6.4);c.restore();
  [['#b8391a',1.5,.27,4],['#f07a2a',1.26,.22,2.6],['#ffc45e',.98,.17,1.6],['#fff0b4',.6,.1,1]].forEach(([col,a,b,dy],i)=>{c.fillStyle=col;c.beginPath();for(let q=0;q<=28;q++){const an=q/28*TAU,z=r*(1+.09*sin(an*3+t*10+i)+.05*sin(an*5-t*14));c[q?'lineTo':'moveTo'](x+cos(an)*z*a,py+dy+sin(an)*z*b)}c.fill()});
  /* l'anneau qui s'éloigne */for(let i=0;i<2;i++){const q=(t*1.5+i*.5)%1;c.globalAlpha=sur*k*(1-q)*.8;c.strokeStyle='#ffd98a';c.lineWidth=2.4*(1-q)+.4;c.beginPath();c.ellipse(x,py+3,r*(1.5+1.7*q),r*(.27+.32*q),0,0,TAU);c.stroke()}c.restore()}
 FXN.tornade(c,x,py,h,w,t,d<0?1:1-v*v);
 /* les gouttes arrachées par la rotation */if(sur>.02&&!reduce){c.save();c.globalAlpha=sur*k;for(let i=0;i<9;i++){const q=(t*1.7+HZ(i,3))%1,s=i%2?1:-1,X=x+s*(w*.8+q*(46+30*HZ(i,5))),Y=py-(70+50*HZ(i,7))*q+120*q*q,z=(2.2+2*HZ(i,8))*(1-q*.6);if(Y>py+3)continue;c.fillStyle='#d8501c';c.beginPath();c.ellipse(X,Y,z*1.2,z*1.5,s*.5,0,TAU);c.fill();c.fillStyle='#ffc862';c.beginPath();c.ellipse(X-.4,Y-.5,z*.62,z*.85,s*.5,0,TAU);c.fill()}c.restore()}
 /* sa naissance : la surface éclate */const n=(d+.55);if(n<.4){gerbe(c,x+(n*20),LY+4,n/.4,40,62,5,t,.85);FONDE.gouttes(c,x,LY-6,n,12,240,33)}};
/* au pied du bras, la lave se soulève et l'entoure : il sort d'elle ; elle s'efface quand le corps arrive */
LV.pied=(c,X,Y,u,t,G=1,fin=0)=>{const k=ez(u/.12)*(1-ez(fin));if(k<=.01)return;const w=66*G,g=Math.max(20,Math.min(w,X-QEDGE-4)),R=(i,s)=>LB.grands.HZ(i,s),W=q=>X+(q<0?q*g:q*w),n=(q,s)=>.5+.27*sin(q*5.3+s+t*3.1)+.17*sin(q*11.7+s*2-t*4.3)+.1*sin(q*23+s*3+t*5);
 c.save();c.globalAlpha*=k;
 /* la chaleur s'étale dans le lac sans bord */{c.save();c.translate(X+(w-g)*.3,Y+10);c.scale(1,.16);const r=w*1.25,d=c.createRadialGradient(0,0,r*.15,0,0,r);d.addColorStop(0,'rgba(255,190,96,.95)');d.addColorStop(.5,'rgba(246,146,56,.7)');d.addColorStop(1,'rgba(236,120,44,0)');c.fillStyle=d;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.restore()}
 /* le bourrelet : la lave remonte contre lui en vaguelettes inégales, plus hautes au centre, qui meurent dans le lac */
 [['#c04a20',1,17,0],['#ee7f30',.93,14,2.5],['#fbb052',.74,9,5]].forEach(([col,z,h,dy],i)=>{c.fillStyle=col;c.beginPath();const N=36;for(let j=0;j<=N;j++){const q=j/N*2-1,e=Math.pow(1-q*q,1.5);c[j?'lineTo':'moveTo'](W(q*z),Y+8+dy*.6-h*e*(.35+.9*n(q,i*.35)))}for(let j=N;j>=0;j--){const q=j/N*2-1,e=Math.pow(1-q*q,1.2);c.lineTo(W(q*z),Y+8+dy*.6+(6-1.4*i)*e*(.2+1.5*n(q+3,i*.5+2)))}c.fill()});
 /* remous qui s'en éloignent : courts, effilés, jamais fermés */for(let i=0;i<7;i++){const v=(t*.7+R(i,81))%1,sg=i%2?1:-1,x=sg<0?X-g*(.35+.6*v):X+w*(.35+.85*v),y=Y+9+9*R(i,82),l=(9+15*R(i,83))*(.6+.6*G)*(1-.4*v),a=Math.sin(Math.PI*v);if(x-l<QEDGE)continue;c.globalAlpha=k*a*.85;c.fillStyle=i%3?'#ffd388':'#c04a20';c.beginPath();c.moveTo(x-l,y+1);c.quadraticCurveTo(x,y-2.4,x+l,y+.4);c.quadraticCurveTo(x,y+.6,x-l,y+1);c.fill()}
 c.restore()};
/* ---- 8. la lave qui le recouvre : une couche épaisse et opaque qui suit le bras, brille d'un côté, coule en langues, et se retire par plaques ; la pierre reparaît dessous ---- */
LV.enduit=(x,O,f,t,axe)=>{if(f>LV.part)return;const cv=x.canvas,A=toile('A').getContext('2d'),u=t-FF.monte;A.globalCompositeOperation='source-over';A.globalAlpha=1;A.canvas.width!==cv.width&&(A.canvas.width=cv.width);A.canvas.height!==cv.height&&(A.canvas.height=cv.height);
 /* le corps entier remplit l'écran : sa couche se peint aux deux tiers de la taille ; posée sur lui, elle garde son contour net */const QF=u<Lt.bras?1:.66,T0=x.getTransform(),T=new DOMMatrix([T0.a*QF,0,0,T0.d*QF,T0.e*QF,T0.f*QF]),cw=Math.ceil(cv.width*QF),ch=Math.ceil(cv.height*QF);A.setTransform(T);
 const X0=O[0]-230,X1=O[0]+240,Y0=O[1]-420,Y1=O[1]+70,
 /* ce qui se voit : l'écran, au-dessus du lac ; rien n'est calculé ni peint ailleurs */
 AX=u<Lt.bras&&axe?[Math.min(axe[0][0],axe[1][0])-52,Math.max(axe[0][0],axe[1][0])+56,Math.min(axe[0][1],axe[1][1])-60]:[-1e4,1e4,axe&&u<Lt.brasFin?axe[0][1]-64:-1e4],VX=Math.max(X0-20,AX[0],-T.e/T.a),VX1=Math.min(X1+20,AX[1],(cw-T.e)/T.a),VY=Math.max(Y0-20,AX[2],-T.f/T.d),VY1=Math.min(QLAKE+20,(ch-T.f)/T.d),DX=Math.floor(VX*T.a+T.e),DY=Math.floor(VY*T.d+T.f),DW=Math.ceil((VX1-VX)*T.a)+1,DH=Math.ceil((VY1-VY)*T.d)+1;if(DW<2||DH<2)return;A.setTransform(1,0,0,1,0,0);A.clearRect(DX-2,DY-2,DW+4,DH+4);A.setTransform(T);
 /* ce qui a déjà cédé se calcule d'abord : quand tout est parti, on ne peint rien */
 const PG=4,i0=Math.max(0,Math.floor((VX-X0)/PG)),i1=Math.min(Math.ceil((X1-X0)/PG),Math.ceil((VX1-X0)/PG)),j0=Math.max(0,Math.floor((VY-Y0)/PG)),j1=Math.min(Math.ceil((Y1-Y0)/PG),Math.ceil((VY1-Y0)/PG)),NX=i1-i0+1,NY=j1-j0+1,GX=X0+i0*PG,GY=Y0+j0*PG,E=LV.plis(),TW=640,HO=CH2&&CH2.length>=NX*NY?CH2:(CH2=new Float32Array(Math.max(24000,NX*NY))),F=CE&&CE.length>=NX*NY?CE:(CE=new Float32Array(Math.max(24000,NX*NY)));let reste=0;if(f>0){/* les derniers lambeaux s'affaissent : ils se tassent vers le lac et glissent dedans, au lieu de maigrir debout */const af=ez((f-.42)/.2),g=(40*f+95*af*af)*32/78,YL=QLAKE-O[1];for(let j=0,q=0;j<NY;j++){const Y=GY+j*PG-O[1],Z=YL-(YL-Y)*(1+1.5*af),h=f*1.22+.02-.78*(Y+420)/490,w=7*sin(Y*.03)+300;for(let i=0;i<NX;i++,q++){const X=GX+i*PG-O[0]+w;{const n=h-.34*E[((Z+500)*32/78-g+65536&255)*TW+((X*16/14+200)|0)%TW]-.16*(1-af)*E[((Z+500)*32/25-g*3+65536&255)*TW+((X*2)|0)%TW];HO[q]=n;if(n<=0)reste++}}}if(!reste)return}
 A.save();A.beginPath();A.rect(VX,VY,VX1-VX,VY1-VY);A.clip();
 /* 1. la couche */
 A.fillStyle='#d9531c';A.fillRect(X0-200,Y0-200,X1-X0+400,Y1-Y0+400);
 /* 2. des masses qui descendent, sombres et claires, arrondies : la lave qui coule, pas des rayures */
 A.globalCompositeOperation='source-atop';
 /* 2 a. le relief de ce qu'il y a dessous se devine : la couche épouse le poignet, le brassard, l'épaule */
 if(u<Lt.relief[2]){A.save();A.setTransform(1,0,0,1,0,0);A.globalCompositeOperation='luminosity';A.globalAlpha=lerp(.28,.05,ez((u-Lt.relief[0])/Lt.relief[1]));A.drawImage(cv,DX/QF,DY/QF,DW/QF,DH/QF,DX,DY,DW,DH);A.restore()}A.globalCompositeOperation='source-atop';
 /* 2 b. une langue de lave : effilée derrière, gonflée devant, posée le long d'un chemin P(u) ; ombre dessous, éclat dessus */
 const langue=(P,u,l,r,cols)=>{const n=7,L=[],R=[];for(let i=0;i<=n;i++){const q=i/n,a=P(u-l*(1-q)),b=P(u-l*(1-q)+.012),dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,w=r*(q<.8?Math.pow(q/.8,.8)*.9+.06:Math.sqrt(Math.max(0,1-Math.pow((q-.8)/.2,2)))*.96+.02);L.push([a[0]-dy/d*w,a[1]+dx/d*w]);R.push([a[0]+dy/d*w,a[1]-dx/d*w])}
  const f=(k,ox,oy,col)=>{A.fillStyle=col;A.beginPath();const Z=L.map((p,i)=>[lerp((p[0]+R[i][0])/2,p[0],k)+ox,lerp((p[1]+R[i][1])/2,p[1],k)+oy]).concat(R.map((p,i)=>[lerp((p[0]+L[i][0])/2,p[0],k)+ox,lerp((p[1]+L[i][1])/2,p[1],k)+oy]).reverse());A.moveTo((Z[0][0]+Z[Z.length-1][0])/2,(Z[0][1]+Z[Z.length-1][1])/2);Z.forEach((p,i)=>{const e=Z[(i+1)%Z.length];A.quadraticCurveTo(p[0],p[1],(p[0]+e[0])/2,(p[1]+e[1])/2)});A.fill()};
  f(1.25,r*.22,r*.3,cols[0]);f(1,0,0,cols[1]);f(.5,-r*.14,-r*.12,cols[2])},CL=[['#a5311a','#ee7a2a','#ffb552'],['#a5311a','#f68f34','#ffd27a'],['#8c2717','#c8461a','#e2662a']];
 /* 2 c. sur le corps, l'épaisseur : des plis qui descendent, creux sombres et arêtes claires, bombés autour de la tête et tombant de l'épaule */
 const corps=ez((u-Lt.corps[0])/Lt.corps[1]);
 if(corps>.02&&NX>1&&NY>1){A.globalAlpha=corps;A.fillStyle='#cf4a1a';A.fillRect(VX,VY,VX1-VX,VY1-VY);
  const s1=t*62*32/88,s2=t*92*32/46;for(let j=0,q=0;j<NY;j++){const Y=GY+j*PG-O[1],dy=Y+205;for(let i=0;i<NX;i++,q++){const X=GX+i*PG-O[0],dx=X+44,d=Math.sqrt(dx*dx+dy*dy*.8),u=X+(d<150?dx*(1-d/150)*.55:0)+300;/* les plis s'écartent sur le crâne */
   F[q]=.7*E[((Y+500-d*.25)*32/88-s1+65536&255)*TW+((u*16/12.5+6*sin(Y*.021))|0)%TW]+.3*E[((Y+500)*32/46-s2+65536&255)*TW+((u*16/6)|0)%TW]}}
  for(const [k,sg,col,o] of [[.42,-1,'#a5311a',0],[.3,-1,'#7c2214',1],[.58,1,'#ee7a2a',0],[.68,1,'#ffb04e',-.7],[.79,1,'#ffd98e',-1.2]]){A.fillStyle=col;if(k===.42||k===.58)for(let q=NX*NY;q--;)F[q]=-F[q];contour(A,F,NX,NY,GX+o,GY+o,PG,sg*k)}A.globalAlpha=1}
 /* sur le corps, elles tombent ; sur le bras, elles courent de la main vers l'épaule en tournant autour */
 for(let i=0;i<96;i+=corps>.9?7:corps>.4?3:1){const X=X0+((i*37%96)+.7*HZ(i,21))/96*(X1-X0),v=(t*(.3+.2*HZ(i,23))+HZ(i,22))%1.25,r=4+9*HZ(i,24)*HZ(i,26)+3,m=i;if(X+20<VX||X-20>VX1)continue;langue(u=>[X+13*sin(u*7+m*1.7)+3*sin(t*1.6+m),Y0+u*(Y1-Y0)],v,.12+.16*HZ(i,25),r,CL[i%3])}
 if(axe&&f<=.25){const [m,e]=axe,dx=e[0]-m[0],dy=e[1]-m[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;for(let i=0;i<9;i++){const v=(t*(.55+.35*HZ(i,31))+HZ(i,32))%1.4,s0=(((i*5)%9)/8-.5)*1.7,r=3+3.4*HZ(i,33);langue(u=>{const w=(s0+.45*sin(u*5+i))*(13+9*u);return[m[0]+dx*(u*1.25-.2)+nx*w,m[1]+dy*(u*1.25-.2)+ny*w]},v,.22+.22*HZ(i,34),r,CL[[2,1,2,0,2,2,1,2,0][i]])}}
 A.globalAlpha=1;
 /* 3. elle se déchire d'en haut vers le bas : fentes étirées, inégales, qui se rejoignent ; restent des lambeaux qui glissent et s'amincissent */
 if(f>0){A.globalCompositeOperation='destination-out';A.fillStyle='#000';contour(A,HO,NX,NY,GX,GY,PG,0)}
 /* 4. seulement sur lui ; puis le volume : côté lave éclairé, l'autre dans l'ombre, tirés de sa propre silhouette */
 A.globalCompositeOperation='destination-in';A.setTransform(1,0,0,1,0,0);A.drawImage(cv,DX/QF,DY/QF,DW/QF,DH/QF,DX,DY,DW,DH);
 /* les arêtes : cinq passes à demi-taille, réunies, puis posées d'un coup ; la silhouette reste nette, elle vient de la couche */
 const hw=Math.ceil(DW/2),hh=Math.ceil(DH/2),z=T.a/2,petit=n=>{const o=toile(n);if(o.width<hw||o.height<hh){o.width=Math.max(o.width,hw);o.height=Math.max(o.height,hh)}const k=o.getContext('2d');k.globalCompositeOperation='source-over';k.globalAlpha=1;k.clearRect(0,0,hw,hh);return k},M=petit('cM'),B=petit('cB'),C=petit('cC');M.drawImage(A.canvas,DX,DY,DW,DH,0,0,hw,hh);
 const ombre=(dx,dy,col,al)=>{B.globalCompositeOperation='source-over';B.fillStyle=col;B.fillRect(0,0,hw,hh);B.globalCompositeOperation='destination-out';B.drawImage(M.canvas,0,0,hw,hh,dx*z,dy*z,hw,hh);C.globalAlpha=al;C.drawImage(B.canvas,0,0,hw,hh,0,0,hw,hh)};
 if(corps>.02)ombre(-20,-9,'#8c2717',.5*corps);ombre(-9,-3,'#7c2214',.55);ombre(-4.5,-1.5,'#541410',.5);{const m=f>0?.42:1;ombre(6*m,3*m,'#ffb04e',.8);ombre(2.4*m,1.4*m,'#ffe6a4',.95)}
 A.globalCompositeOperation='source-atop';A.globalAlpha=1;A.drawImage(C.canvas,0,0,hw,hh,DX,DY,hw*2,hh*2);
 /* sa matière : des courants clairs et des croûtes sombres descendent sous la surface, en voiles */if(corps>.02&&!LB.lowMem){const N=(sd,n,r,v,al)=>{const Q=[];for(let i=0;i<n;i++){const b=t*(.22+.2*HZ(i,sd))+HZ(i,sd+1),v_=b-Math.floor(b),X=X0+HZ(i,sd+2)*(X1-X0),Y=Y0+v_*(Y1-Y0),z=r*(.6+.8*HZ(i,sd+3));if(X+z>VX&&X-z<VX1&&Y+z>VY&&Y-z<VY1)Q.push([X,Y,z],[X+z*.2,Y+z*.9,z*.7])}LB.matiere.nuage(A,'feu',Q,v,al)};A.setTransform(T);N(341,24,34,.08,.8*corps);N(351,18,20,.82,.8*corps);N(361,12,9,1,.7*corps)}
 A.restore();x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.drawImage(A.canvas,DX,DY,DW,DH,DX/QF,DY/QF,DW/QF,DH/QF);x.restore();};
LV.part=1.06;   /* f : au-delà, toute la couche est tombée */
LV.gerbe=gerbe;return LV})();
