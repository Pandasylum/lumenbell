/* ================= La vraie lumière (LB.matiere, suite) =================
   Validée par Kevin le 28 déc. 2026 (« j'adore », docs/planches/lumiere-commune.html). Un choc, un son, un rayon, une riposte : un seul dessin du C1 au C7, jamais une aiguille, un arc ni un éventail au trait.
   Le cœur est blanc, les bords se perdent. eclaire pose la vraie lumière : ce qui est dessous s'éclaire dans ses propres couleurs, le noir reste noir.
   choc : une parade ; cercle : un son, une onde (LB.fx.onde) ; pousse : l'air poussé vers un point ; gerbes : des rayons qui sortent d'une ouverture ; couchee : la lumière couchée au sol devant elle ;
   darde : une riposte qui file ; tenu : le rayon tenu de la lanterne. Les images sont cuites une fois par ton, pixel par pixel. */
Object.assign(LB.matiere,(()=>{const M=LB.matiere,{T,H,cl,lp}=M,PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,cle=n=>typeof n==='string'?n:n.join();
const sm=u=>{u=cl(u);return u*u*(3-2*u)},eo=u=>1-Math.pow(1-cl(u),3);
/* bruit doux, qui se referme sur p pas */
const br=(x,p,s)=>{const i=Math.floor(x),f=x-i,k=f*f*(3-2*f),m=a=>((a%p)+p)%p;return lp(H(m(i),s),H(m(i+1),s),k)};
const an=(a,s)=>{const u=(a/TAU+1)%1;return .5*br(u*9,9,s)+.32*br(u*23,23,s+1)+.18*br(u*61,61,s+2)};
/* f(x, y) de -1 à 1 rend [force, clarté] ; une image par ton */
const TONS=3,CH={},IM={},champ=(k,w,h,f)=>CH[k]||(CH[k]=(()=>{const D=new Uint8Array(w*h*2);for(let j=0,o=0;j<h;j++)for(let i=0;i<w;i++,o+=2){const [a,v]=f((i+.5)/w*2-1,(j+.5)/h*2-1);D[o]=255*cl(a);D[o+1]=255*cl(v)}return D})());
/* f(x, y) de -1 à 1 rend [force, clarté] */
const cuit=(k,n,w,h,f)=>{const L=IM[k]||(IM[k]=new Map()),K=cle(n);let e=L.get(K);if(e){if(e!==L._d){L.delete(K);L.set(K,e);L._d=e}return e}
  const peint=c=>{const F=champ(k,w,h,f),D=c.createImageData(w,h),q=D.data,P=(typeof n==='string'?M.R[n]:n).map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))),m=P.length-1;for(let o=0,p=0;o<F.length;o+=2,p+=4){if(!F[o])continue;const e=F[o+1]/255*m,z=Math.min(m-1,e|0),g=e-z;for(let b=0;b<3;b++)q[p+b]=lp(P[z][b],P[z+1][b],g);q[p+3]=F[o]}c.putImageData(D,0,0)};
  if(L.size>=TONS){const v=L.keys().next().value;LB.mem.zero(L.get(v));L.delete(v)}e=LB.cacheLayer(w,h,peint,{k:1});L.set(K,e);L._d=e;return e};
const GER=(x,y)=>{const r=Math.hypot(x,y),a=Math.atan2(y,x),l=.2+.8*Math.pow(an(a,701),1.7)*1.25,q=Math.max(0,1-r/Math.min(1,l)),c=Math.exp(-r*r*26),h=Math.pow(Math.max(0,1-r),3)*.34;return[(1-(1-c)*(1-.85*Math.pow(q,1.5))*(1-h))*Math.min(1,(1-r)*8),.34+.75*Math.max(c,q*q)]};
const FRO=(x,y)=>{/* centre à gauche : x de 0 à 1 vers l'avant */const X=(x+1)/2,r=Math.hypot(X,y*.95),a=Math.atan2(y*.95,X),u=(a+PI/2)/PI,b=.8+.13*br(u*7,99,711)+.05*br(u*19,99,712),d=(r-b)/(r>b?.035:.26*(.5+br(u*11,99,713))),g=Math.exp(-d*d),e=Math.pow(cl(cos(a*1.06)),1.5)*(.35+.9*br(u*15,99,714));return[g*e*.95,.4+.62*g*e]};
const TRA=(x,y)=>{/* la tête à droite, la queue se défait */const u=(x+1)/2,w=.05+.8*Math.pow(1-u,.9)*u+.36*Math.pow(u,3)*(u>.93?Math.sqrt(Math.max(0,1-Math.pow((u-.93)/.07,2))):1),f=.62+.38*br((y/w+1)*3.2,99,721),g=Math.exp(-Math.pow(y/w*1.5,2)),p=Math.pow(u,1.7)*(u>.96?(1-u)/.04:1);return[g*p*lp(f*f,1,u*u),.3+.75*g*u]};
const CE1=(x,y)=>{const r=Math.hypot(x,y),a=Math.atan2(y,x),n=an(a,731),b=.9+.05*(an(a,741)-.5),k=Math.pow(cl((n-.3)*2.1),1.6),d=(r-b)/(r>b?.012:.022+.075*n),g=Math.exp(-d*d),m=an(a+2,751),b2=b-.035-.05*an(a,752),e=Math.exp(-Math.pow((r-b2)/.007,2))*Math.pow(cl((m-.38)*2.6),1.4)*.6,o=.1*Math.pow(cl(r/b),9)*(r<b?1:0)*(.4+n)*cl((r-.77)*14),gr=.84+.3*H(Math.floor(x*104),Math.floor(y*104));return[cl(g*(.1+1.1*k)*gr+e*gr+o)*Math.min(1,(1-r)*14),.46+.5*g*(.35+.65*k)]};
/* deux couches qui se croisent, fondues en une seule image */
const CER=(x,y)=>{const u=cos(1),v=sin(1),A=CE1(x,y),B=CE1(x*u-y*v,x*v+y*u),a=B[0]*.8,b=A[0]*.85,s=1-(1-a)*(1-b);return[s,(A[1]*b+B[1]*a)/Math.max(.001,a+b)+.12*b]};
const CR=160,gerbe=n=>cuit('g',n,96,96,GER),front=n=>cuit('f',n,56,96,FRO),trait=n=>cuit('t',n,96,30,TRA),rond=n=>cuit('c',n,CR,CR,CER);
const pose=(c,I,x,y,a,w,h,ox)=>{c.save();c.translate(x,y);if(a)c.rotate(a);c.drawImage(I,-w*(ox==null?.5:ox),-h/2,w,h);c.restore()};
/* la vraie lumière : r rayon, a force (0 à 1), aplati ky (au sol) ; bornée à son cercle, douce si les éclairs sont réduits */
const LU=[1,.7,.4],PARADE=[1,.7,.4],FROID=[.86,.92,.94],eclaire=(c,x,y,r,a,ky,q)=>{a=cl(a)*(r>220?LB.access.voile():1);if(a<=.02||r<4)return;q=q||LU;/* un grand éclat pâlit au lieu de colorer : l'or reste près de sa source */if(r>200&&q!==PARADE&&q[2]<q[0]){const m=cl((r-200)/200)*.8;q=q.map(v=>v+(.88-v)*m);a*=1-.45*m/.8}const g0=c.globalCompositeOperation;c.save();c.globalCompositeOperation='color-dodge';c.translate(x,y);if(ky)c.scale(1,ky);const g=c.createRadialGradient(0,0,0,0,0,r),s=(k,o)=>g.addColorStop(k,`rgba(${q.map(v=>Math.round(255*cl(v*.8))).join()},${a*o})`);s(0,1);s(.22,.8);s(.5,.36);s(.78,.09);s(1,0);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
/* ce qui vole : de petits traits de lumière qui ralentissent, retombent et s'éteignent au sol */
const vole=(c,x,y,u,nb,a0,ouv,v,sd,sol,vie,n)=>{const I=trait(n);for(let i=0;i<nb;i++){const L=vie*(.5+.8*H(i,sd)),k=u/L;if(k<=0||k>=1)continue;const a=a0+(H(i,sd+1)-.5)*ouv,q=v*(.25+1*Math.pow(H(i,sd+2),1.4)),e=Math.exp(-3.4*u),fr=(1-e)/3.4,vx=cos(a)*q*e;let vy=sin(a)*q*e+460*u,X=x+cos(a)*q*fr,Y=y+sin(a)*q*fr+230*u*u;if(sol!=null&&Y>sol){Y=sol-Math.min(10,(Y-sol)*.25);vy*=-.3}const w=Math.hypot(vx,vy),l=Math.min(56,12+w*.1)*(1-k*.6),h=(5+6*H(i,sd+3))*(1-k*k);c.globalAlpha=c._ga*(1-k*k);pose(c,I,X,Y,Math.atan2(vy,vx),l,h,1)}};
/* ---- la parade : (x, y) le point du coup, u secondes ; o = {pf parfaite, sol, seed, ec matière qui casse, n ton}. Mêmes durées que LB.contre.arret */
const choc=(c,x,y,u,o)=>{o=o||{};if(u<0||u>1)return;const pf=!!o.pf,n=o.n||'or',sd=o.seed||3,sol=o.sol,q=u/(pf?.34:.26),f=1-q,A=c.globalAlpha,mv=LB.motion.reduced();c.save();c._ga=A;
  /* ce qu'il éclaire, d'abord : les corps, le décor, puis le sol dessous */
  {const a=Math.pow(cl(1-u/(pf?.5:.34)),1.5);eclaire(c,x+(pf?46:10),y-8,pf?300:170,a*(pf?.95:.6),0,PARADE);if(sol!=null)eclaire(c,x+(pf?60:14),sol+6,pf?250:140,a*.8,.16)}
  /* la poussière que l'air chasse au ras du sol */
  if(sol!=null&&!mv&&u>.04)M.poussiere(c,x+(pf?70+230*eo(u*1.6):16),sol+3,u-.04,pf?84:46,pf?30:18,sd,{dur:pf?.8:.6,vx:pf?120:-20,g:12});
  /* la matière du coup casse : ses morceaux sortent de la lumière, taillés, avec leurs faces, qui retombent */
  if(!mv)M.eclats(c,x+4,y,u,pf?8:4,pf?470:250,sd+3,{n:o.ec||'pierre',an:pf?-.45:-.7,ouv:pf?1.9:2.2,vie:pf?.95:.7,sol,s:pf?.95:.7});
  c.globalCompositeOperation='screen';
  if(q<1){const g=eo(q*1.7),al=Math.pow(f,.8);
    /* l'air poussé : une coque claire qui part vers l'adversaire et se perd */
    for(let i=0;i<(pf?2:1);i++){const v=(u-i*.055)/(pf?.33:.24);if(v<=0||v>=1)continue;const e=eo(v),h=pf?(150+150*e)*(1-.2*i):70+110*e,w=h*(pf?.5:.34);c.globalAlpha=A*(1-v)*(i?.5:.9);coque(c,front(n),x+(pf?-46+(132+20*i)*e:-24+18*e),y,0,w,h,0)}
    /* le corps de la lumière : des voiles d'or jetés vers l'avant, qui s'ouvrent et se défont (la matière des explosions) */
    {c.globalCompositeOperation='source-over';c.globalAlpha=A;const B=[],B2=[],k=pf?1:.55;for(let i=0;i<(pf?11:7);i++){const b=(pf?-.05:-.2)+(H(i,sd+51)-.5)*(pf?2.1:2.9),d=(18+(pf?150:52)*H(i,sd+52)*cos(b*.7))*g;B.push([x+cos(b)*d,y+sin(b)*d*(pf?.85:1.3),(26+24*H(i,sd+53))*k*(.6+.6*g)]);if(i<(pf?5:3))B2.push([x+cos(b)*d*.45,y+sin(b)*d*.5,30*k*(.7+.4*g)])}M.nuage(c,n,B,.52,.75*al);M.nuage(c,n,B2,.86,.95*al);c.globalCompositeOperation='screen'}
    /* le cœur : deux gerbes qui tournent à contre-sens, écrasées sur la garde quand le coup est encaissé */
    const R=(pf?168:92)*(.62+.5*g);c.globalAlpha=A*al;disque(c,gerbe(n),x+(pf?20*g:4),y,.35+sd,2*R*(pf?1.12:.72),2*R);c.save();c.translate(x+(pf?10*g:2),y);c.scale(pf?1:.7,1);disque(c,gerbe(n),0,0,-1.1-sd-q*.5,1.25*R,1.25*R);c.restore();
    /* des langues de lumière qui partent et se défont derrière elles */
    const m=pf?9:4;for(let i=0;i<m;i++){const a=pf?(i-4)*.3+(H(i,sd+31)-.5)*.3:(i%2?1:-1)*(PI/2-.25+.5*H(i,sd+32)),v=cl(q*1.15-.1*H(i,sd+33));if(v<=0||v>=1)continue;const e=eo(v),d=(pf?60+150*H(i,sd+34)*cos(a*.5):34+48*H(i,sd+34))*e+(pf?30:18),l=(pf?90+110*H(i,sd+35):74)*sin(PI*Math.pow(v,.55))+8;c.globalAlpha=A*(1-v*v);pose(c,trait(n),x+cos(a)*d,y+sin(a)*d,a+(pf?.12*(H(i,sd+36)-.5):0),l,(pf?30+22*H(i,sd+37):28)*(1-.5*v),1)}}
  vole(c,x,y,u,pf?22:13,pf?-.18:-.4,pf?1.9:2.5,pf?640:400,sd+40,sol,pf?.85:.6,n);c.restore();};
/* ---- le son qui s'étend : même appel que LB.fx.onde. Il éclaire ce qu'il traverse ; il emporte la neige et la poussière. n ton */
const bande=(c,I,w)=>{const p=I._mo||(I._mo=c.createPattern(I,'no-repeat')),k=w/CR;c.save();c.scale(k,k);c.beginPath();c.arc(0,0,.4313*CR,0,TAU);c.translate(-CR/2,-CR/2);c.strokeStyle=p;c.lineWidth=.097*CR;c.stroke();c.restore()};
const cercle=(c,x,y,rx,ry,e,ep,n,ph)=>{if(e<=0||e>=1||rx<4)return;const f=1-e,A=c.globalAlpha,a=A*Math.min(1,f*1.7)*Math.min(1,e*8)*Math.min(1,ep/13),k=1/.9,I=rond(n),w=2*rx*k,h=2*ry*k,p=(ph||0)*1.7+e*.35;c.save();
  /* il se déchire en tournant sur lui-même : l'image tourne, le cercle reste à plat */
  c.translate(x,y);c.scale(1,h/w);c.rotate(p);c.globalAlpha=cl(a*(1+.3*f));bande(c,I,w);c.restore();
  if(!LB.lowMem&&rx>30){c.save();c.fillStyle=T(n,.95,.9);c.globalAlpha=a*.8;c.beginPath();for(let i=0;i<18;i++){const b=H(i,761+(ph||0)*3|0)*TAU,d=1.0-.12*H(i,762)*(.4+e),t=e*16+i*2,X=x+cos(b)*rx*d+2.5*sin(t),Y=y+sin(b)*ry*d+2.5*cos(t*1.3),r=(.5+1.3*H(i,763))*(.4+.6*f);c.moveTo(X+r,Y);c.arc(X,Y,r,0,TAU)}c.fill();c.restore()}};
/* seule la bande du cercle est peinte, jamais son vide : même image, bien moins de surface */
/* de même pour une gerbe (son disque) et un rayon (son coin) : les angles vides de l'image ne sont jamais repeints */
const motif=(c,I)=>I._mo||(I._mo=c.createPattern(I,'no-repeat')),
 disque=(c,I,x,y,a,w,h)=>{c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(w/I.width,h/I.height);c.translate(-I.width/2,-I.height/2);c.fillStyle=motif(c,I);c.beginPath();c.arc(I.width/2,I.height/2,I.width/2,0,TAU);c.fill();c.restore()},
 /* l'air poussé : la moitié d'ovale qu'il remplit, sans les coins vides ; ox comme dans pose */
 coque=(c,I,x,y,a,w,h,ox)=>{const W=I.width,H_=I.height;c.save();c.translate(x,y);if(a)c.rotate(a);c.translate(-w*ox,-h/2);c.scale(w/W,h/H_);c.fillStyle=motif(c,I);c.beginPath();c.ellipse(0,H_/2,1.06*W,.56*H_,0,-PI/2,PI/2);c.fill();c.restore()},
 coin=(c,I,x,y,a,w,h)=>{const W=I.width,H_=I.height;c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(w/W,h/H_);c.translate(0,-H_/2);c.fillStyle=motif(c,I);c.beginPath();c.moveTo(0,H_*.44);c.lineTo(W,0);c.lineTo(W,H_);c.lineTo(0,H_*.56);c.fill();c.restore()};
/* une poussée de son vers un point : la coque d'air, tournée dans la direction a */
const BRONZE=['#3a1a06','#7a3f0e','#b8721c','#dda03c','#f4cc78','#ffe9b4'],pousse=(c,x,y,a,h,al)=>{if(al<=.02||h<6)return;const g=c.globalAlpha;c.save();c.globalCompositeOperation='screen';c.globalAlpha=g*cl(al*.4);coque(c,front(BRONZE),x,y,a,h*.42,h,.86);c.restore()};
/* ---- des rayons qui sortent d'une ouverture : même appel que LUX.rayons. Chacun a sa largeur, sa portée et sa force ; ils éclairent ce qu'ils touchent et la poussière qu'ils traversent */
const RAY=(x,y)=>{const u=(x+1)/2,w=.1+.86*u,v=y/w,e=Math.max(0,1-v*v),l=.55+.6*br((v+1)*3.5,99,771)*(1-.4*u)+.25*br((v+1)*9,99,772);return[Math.pow(e,1.6)*l*Math.pow(1-u,1.25)*Math.min(1,u*14)*.9,.55+.4*(1-u)]};
/* L angles, r portée, a force, l demi-ouverture ; n : un ton, ou 'r,g,b' (froid : claire, chaud : or). Trop de rayons font un éventail : on n'en garde que cinq, sept tout autour d'un corps qui éclate */
const RAYO=(x,y)=>{const q=RAY(x,y);return[q[0],q[1]*.6-.04]};/* l'or garde sa couleur jusqu'à la source */
/* un jour vert reste vert */const JOURV=['#10200c','#2f5220','#5f9038','#9ccf66','#d2f2a6','#fbffe8'];
const tonDe=n=>{if(typeof n!=='string'||n.indexOf(',')<0)return n||'claire';const q=n.split(',');return+q[1]>+q[0]+8&&+q[1]>+q[2]+20?JOURV:+q[2]>+q[0]?'claire':'or'};
const gerbes=(c,x,y,L,t,r,a,n,l)=>{if(a<=.01)return;n=tonDe(n);const I=cuit('r',n,128,48,n==='or'?RAYO:RAY),A=c.globalAlpha,m=L.length>7?7:Math.min(5,L.length),chaud=n==='or',peu=m<4&&!LB.lowMem;/* l'or se pose en plein : sur un ciel bleu, l'écran seul le rend gris */eclaire(c,x,y,Math.min(240,r*.42),(m>5?.28:m<3?.14:.5)*Math.min(a,.55)*A,0,n==='or'?LU:FROID);c.save();
  for(let i=0;i<m;i++){const b=L[Math.floor((i+.5)*L.length/m)],s=.5+.5*sin(t*(.5+.3*H(i,781))+i*2.4),R=r*(m>5?.85+.4*H(i,782):.5+.55*H(i,782)),q=(l||.07)*(m>5?.8+1.2*H(i,783):1.3+2.4*H(i,783)),d=b+.05*sin(t*.4+i*1.7);for(let k=peu&&!chaud?0:1;k<2;k++){c.globalCompositeOperation=chaud?'source-over':k?'screen':'color-dodge';c.globalAlpha=A*cl(a*(m>5?1.1+.7*s:.45+.55*s)*(chaud?.8:k?(peu?.3:.62):.6));coin(c,I,x,y,d,R,2*R*Math.tan(Math.min(.5,q)))}}
  if(!LB.lowMem){c.globalCompositeOperation='source-over';c.fillStyle=T(n,1,.95);c.globalAlpha=A*cl(a);c.beginPath();for(let i=0;i<m;i++){const b=L[Math.floor((i+.5)*L.length/m)];for(let j=0;j<5;j++){const u=(H(i*5+j,784)+t*(.05+.06*H(j,785)))%1,q=(l||.07)*(H(i*5+j,786)*2-1)*1.6,d=r*.6*u,X=x+cos(b+q)*d,Y=y+sin(b+q)*d+3*sin(t*2+j),z=(.6+1.5*H(i*5+j,787))*sin(PI*u);c.moveTo(X+z,Y);c.arc(X,Y,z,0,TAU)}}c.fill()}c.restore()};
/* ---- la lumière couchée au sol devant une ouverture : (x, y) milieu du seuil, w sa demi-largeur, l portée vers nous, d penchant (l'ombre des bords s'adoucit en s'éloignant) */
const NAP=(x,y)=>{const u=(y+1)/2,w=.2+.6*u,p=.03+.2*u,v=Math.abs(x),e=sm((w+p-v)/(2*p)),b=.72+.4*br((x/w+1)*5,99,791);return[e*b*Math.pow(1-u,.75)*Math.min(1,u*30),.6+.4*(1-u)*e]};
const couchee=(c,x,y,w,l,d,a,n)=>{if(a<=.01)return;const I=cuit('n',n,128,56,NAP),A=c.globalAlpha,W=w/.2;c.save();c.transform(1,0,d/l,1,x,y);c.globalCompositeOperation='color-dodge';c.globalAlpha=A*cl(a);c.drawImage(I,-W,0,2*W,l);c.globalCompositeOperation='screen';c.globalAlpha=A*cl(a*.55);c.drawImage(I,-W,0,2*W,l);c.restore()};
/* ---- la riposte : même appel que FEU4.faisceau. Une lumière qui file de A vers B par son propre chemin, se resserre devant et se perd derrière ; k part parcourue, a ce qu'il en reste, i son numéro */
const darde=(c,A,B,w0,w1,k,a,t,n,i)=>{if(k<=0||a<=0)return;i=i||0;const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,co=l*(.05+.1*H(i,796.5))*(H(i,796)>.5?1:-1),X=u=>[A[0]+dx*u-dy/l*co*sin(PI*u),A[1]+dy*u+dx/l*co*sin(PI*u)],g=c.globalAlpha,q=Math.min(1,a*1.4),v0=k<1?Math.max(0,k-.95):(1-a)*.75,W=Math.max(w0,w1);if(w1>2*w0){/* elle s'ouvre : un vrai faisceau, qui éclaire ce qu'il touche */c.save();c.globalCompositeOperation='screen';M.rayon(c,A,X(k),w0,lp(w0,w1,k),a,t,n,{nl:7,ng:16});c.restore();eclaire(c,B[0],B[1],w1*5,.7*k*a);return}
  c.globalAlpha=g*Math.min(1,a*1.5);/* là d'où elle part : la lumière quitte la surface */if(k<1)eclaire(c,A[0],A[1],W*5,.75*(1-k)*Math.min(1,k*5));
  if(k-v0>.03){const p=X(k),b=X(lp(v0,k,.5)),d=Math.atan2(p[1]-b[1],p[0]-b[0]),m=Math.hypot(p[0]-b[0],p[1]-b[1])*2;c.save();c.globalCompositeOperation='color-dodge';c.globalAlpha=g*.5*a;pose(c,trait(n),p[0],p[1],d,m,W*9,1);c.globalCompositeOperation='screen';c.globalAlpha=g*.8*a;pose(c,trait(n),p[0],p[1],d,m,W*3.4,1);c.restore();M.file(c,X,v0,k,t+i*.3,n,W*.8)}
  if(k<1){const p=X(k),p2=X(Math.max(0,k-.05));c.save();c.globalCompositeOperation='screen';c.globalAlpha=g*a;disque(c,gerbe(n),p[0],p[1],i+t*3,W*4,W*4);c.restore()}c.globalAlpha=g};
/* ---- le rayon tenu de la lanterne (LB.contre.rayon) : de A à B, w épaisseur du jeu, al 0 à 1. Il éclaire ce qu'il touche ; au contact, la lumière s'écrase et revient */
const COU=(x,y)=>{const u=(x+1)/2,p=(u*12),b=br(p,12,801),v=y+.16*(br(u*5,5,802)-.5),s=br((v+1)*7+2*b,99,803),w=.5+.22*b,e=Math.exp(-Math.pow(v/w,2)*2.2),k=Math.exp(-Math.pow(v/(w*.42),2));return[cl(e*(.55+.75*s)+k*.7)*Math.min(1,(1-Math.abs(y))*5),.3+.42*e*s+.5*k]};
const tenu=(c,A,B,w,al,t,n)=>{if(al<=.01)return;n=n||'or';const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy);if(l<6)return;const W=w*2.5*(.35+.65*al),g=c.globalAlpha,an=Math.atan2(dy,dx),nx=-dy/l,ny=dx/l,f=1+.05*sin(t*38);
  const CH=[1,.62,.2];eclaire(c,A[0],A[1],W*5.5,.45*al,0,CH);eclaire(c,B[0],B[1],W*10,.55*al*f,0,CH);const I=cuit('b',n,144,42,COU),off=(t*(620/l))%1;c.save();
  /* le corps : une coulée qui file vers la cible ; l'image se referme sur elle-même, elle avance sans raccord */
  c.save();c.translate(A[0],A[1]);c.rotate(an);const cou=(h,a,o)=>{c.globalAlpha=g*cl(a);const x=l*o,s=I.width*(1-o);c.drawImage(I,0,0,s,I.height,x,-h/2,l-x,h);if(x>1)c.drawImage(I,s,0,I.width-s,I.height,0,-h/2,x,h)};cou(W*3.4*f,al*1.5,off);c.globalCompositeOperation='screen';cou(W*5.6,al*.5,(off*1.6+.4)%1);c.restore();c.globalAlpha=g*Math.min(1,al*1.7);
  /* deux brins qui tournent autour et se resserrent en arrivant */
  for(let i=1;i<3;i++){const a=i*2.1,q=v=>{const o=W*.85*sin(v*l*.022-t*15+a)*Math.min(1,v*6)*Math.min(1,(1-v)*3+.25);return[A[0]+dx*v+nx*o,A[1]+dy*v+ny*o]};M.file(c,q,0,1,t+i*.4,n,W*.55)}
  c.globalCompositeOperation='screen';disque(c,gerbe(n),B[0]-dx/l*W*.6,B[1]-dy/l*W*.6,an+t*2.2,W*7.5*f,W*7.5*f);disque(c,gerbe(n),A[0],A[1],t*2.6,W*4,W*4);
  for(let i=0;i<9;i++){const v=(t*2.6+i*.23)%1,a=an+PI+(H(i,791)-.5)*2.7,d=W*(1.4+6.5*v);c.globalAlpha=g*Math.min(1,al*1.7)*(1-v*v);pose(c,trait(n),B[0]+cos(a)*d,B[1]+sin(a)*d,a,W*(5+4*H(i,792))*sin(PI*Math.pow(v,.6))+4,W*1.5,1)}c.restore()};
/* ---- l'éclat d'un coup, d'une cloche, d'un métal : mêmes appels qu'avant, plus une seule aiguille. Une gerbe de lumière, et une seconde plus courte qui tourne à l'envers */
/* un ton chaud est celui de la lanterne : une seule image pour tout l'or du jeu */
const FA=new Map(),fam=q=>{const k=typeof q==='string'?q:q.join();let v=FA.get(k);if(!v){const R=M.rampe(q),h=typeof R==='string'?M.R[R]:R,a=h&&typeof h[2]==='string'?[1,5].map(i=>parseInt(h[2].slice(i,i+2),16)):[0,0];v=a[0]-a[1]>60?'or':R;FA.set(k,v)}return v};
const etoile=(c,x,y,r,nb,rot,col)=>{if(!(r>1))return;const m=/rgba\([^,]+,[^,]+,[^,]+,([\d.e-]+)\)/.exec(col),al=m?+m[1]:1,I=gerbe(fam(col)),A=c.globalAlpha;if(al<=.01)return;c.save();c.globalCompositeOperation='screen';c.globalAlpha=A*cl(al);disque(c,I,x,y,rot||0,2.3*r,2.3*r);disque(c,I,x,y,2.1-(rot||0),1.35*r,1.35*r);c.restore()};
/* r0 : ce que l'éclat a déjà quitté ; il s'ouvre et s'efface en même temps */
const rais=(c,x,y,r0,r1,n,rot,h,cols)=>{if(r1-r0<2||h<.3)return;const I=gerbe(fam(cols)),A=c.globalAlpha,f=cl(h/9)*Math.sqrt(cl(1-r0/r1));c.save();eclaire(c,x,y,r1*1.5,.6*f*A);c.globalCompositeOperation='screen';c.globalAlpha=A*cl(f*1.15);disque(c,I,x,y,rot||0,2.3*r1,2.3*r1);c.globalAlpha=A*f;disque(c,I,x,y,2.1-(rot||0),1.25*r1,1.25*r1);c.restore()};
/* le premier instant d'une explosion : une gerbe de rayon r, tournée par la graine, aux rayons inégaux qui se fondent, de force f. Peinte dans les petites toiles gardées de boom : posée en grand sur l'écran, elle coûterait un tiers de l'explosion. n : une rampe */
const eclosion=(c,x,y,r,f,sd,n)=>{if(f<=.02||r<1)return;const A=c.globalAlpha;c.save();c.globalCompositeOperation='screen';c.globalAlpha=A*Math.min(1,f);disque(c,gerbe(n),x,y,sd*1.7,2*r,2*r);c.restore()};
/* les tons d'un appel de LB.fx (dièse ou rgba), lus comme une rampe */
const TX=new Map(),tonsDe=T=>{const k=T.join('|');let v=TX.get(k);if(!v){v=T.map(q=>q[0]==='#'?q:'#'+q.match(/[\d.]+/g).slice(0,3).map(n=>(+n|0).toString(16).padStart(2,'0')).join(''));TX.set(k,v)}return v};
/* LB.fx.lames, LB.fx.foyer : même appel qu'avant, une seule gerbe posée à chaque fois (les rais d'un coup en posent deux). Le foyer est un cœur chaud dont les rayons inégaux se fondent, et qui éclaire ce qui l'entoure */
const lames=(c,x,y,r0,r1,n,rot,h,T)=>{if(r1-r0<2||h<.3)return;const A=c.globalAlpha;c.save();c.globalCompositeOperation='screen';c.globalAlpha=A*cl(h/4)*Math.sqrt(cl(1-r0/r1));disque(c,gerbe(fam(tonsDe(T))),x,y,rot||0,2.2*r1,2.2*r1);c.restore()};
const coeur=(c,x,y,r,t,T)=>{if(!(r>=1))return;const n=fam(tonsDe(T));c.save();eclaire(c,x,y,r*2.4,.5*c.globalAlpha,0,n==='or'?LU:FROID);c.globalCompositeOperation='screen';disque(c,gerbe(n),x,y,t*.3,4.6*r,4.6*r);c.restore()};
/* ---- ce qu'une lame laisse dans l'air : f(u) son trajet, de la queue (0) au fer (1), e la largeur au plus fort, al, t, n. Des filets inégaux qui partent en retard les uns des autres, le tranchant plus vif dehors ; ce qui est dessous s'éclaire près du fer */
const lame=(c,f,e,al,t,n)=>{if(al<=.02||e<2)return;n=tonDe(n);const N=20,P=[];for(let i=0;i<=N;i++)P.push(f(i/N));let L=0,cr=0;for(let i=1;i<=N;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(L<12)return;
  const a=P[0],b=P[N>>1],z=P[N];cr=(b[0]-a[0])*(z[1]-b[1])-(b[1]-a[1])*(z[0]-b[0])>0?-1:1;e=Math.min(e,L*.3);
  const Q=P.map((p,i)=>{const o=P[Math.max(0,i-1)],q=P[Math.min(N,i+1)],h=Math.hypot(q[0]-o[0],q[1]-o[1])||1;return[-(q[1]-o[1])/h*cr,(q[0]-o[0])/h*cr]}),A=c.globalAlpha;
  eclaire(c,z[0],z[1],e*2.6,.5*al*A,0,n==='or'||Array.isArray(n)&&parseInt(n[3].slice(1,3),16)>parseInt(n[3].slice(5,7),16)?LU:FROID);c.save();
  /* place dans la largeur (dehors : +), demi-épaisseur, départ, ton, force */
  for(const [d,w,u0,v,k,m] of [[-.08,.42,.22,.34,.2,0],[.06,.33,.04,.52,.22,0],[-.3,.08,.42,.6,.45,1],[-.14,.06,.16,.7,.5,1],[.02,.09,.5,.78,.5,1],[.16,.05,0,.82,.6,1],[.27,.1,.3,.86,.6,1],[.36,.05,.1,.98,.95,1]]){c.globalCompositeOperation=m?'source-over':'screen';c.globalAlpha=A*cl(al*k);c.fillStyle=T(n,v,1);const G=[],D=[],M_=14;
    for(let j=0;j<=M_;j++){const q=j/M_,u=lp(u0,1,q)*N,i=Math.min(N-1,u|0),r=u-i,g=Math.pow(q,.7)*Math.pow(1-q,.28)*1.5,o=e*(d*Math.pow(u/N,.6)+.03*sin(q*7+d*30+(t||0)*9)),x=lp(P[i][0],P[i+1][0],r),y=lp(P[i][1],P[i+1][1],r),nx=lp(Q[i][0],Q[i+1][0],r),ny=lp(Q[i][1],Q[i+1][1],r),h=e*w*g;G.push([x+nx*(o+h),y+ny*(o+h)]);D.push([x+nx*(o-h),y+ny*(o-h)])}
    c.beginPath();for(const p of G)c.lineTo(p[0],p[1]);for(const p of D.reverse())c.lineTo(p[0],p[1]);c.fill()}
  c.restore()};
return{lame,etoile,rais,eclosion,lames,coeur,eclaire,choc,cercle,pousse,gerbes,couchee,darde,tenu}})());
