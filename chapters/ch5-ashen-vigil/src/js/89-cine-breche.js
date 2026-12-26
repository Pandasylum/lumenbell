/* ---------- BR6 : la tour VI et sa porte, vues des deux derniers plans de la fin ----------
   Repris des planches validées du Chapitre VI (docs/planches/src-c6-decors, src-c6-cines), réduit à ces deux images. Quand le Chapitre VI est dans le jeu, ses dessins font foi.
   BR6.tour(c,t,k) : la tour au bout du rempart ; BR6.porte(c,t,{pu}) : la porte close. pieces : ce que CINE5.garde cuit pour chacune. */
const BR6=(()=>{const {Q,piece:piece5}=CINE5,W=960,H=540;
const K6=(()=>{
const {TAU,cl,lp,rn,lg,poly,brush:B}=LB.da,{ramp,css}=LB.vol,{ligne,brise}=K4;
const R={
  bure:['#0d0a13','#1e1826','#372e40','#594d61','#83768a','#b1a5b2','#e2d9e0'],
  etole:['#130b20','#2b1a45','#4b3170','#7253a0','#9f83c8','#cdbbe6','#f1eafa'],
  ombre:['#07050d','#150e24','#2b1c47','#4c3278','#7552ae','#b096e2','#f3eaff'],
  lum:['#2a0f5c','#5a25b0','#8f4ff0','#bb8bff','#e2cbff','#ffffff'],
  acier:['#07060b','#16141e','#2b2937','#4a495d','#75768d','#b0b3c6','#f0f1f8'],
  obs:['#040309','#0c0a17','#191829','#2d2f4c','#535a88','#9aa4d8','#f4f6ff'],
  rouille:['#1a0f12','#36201f','#573730','#7c5245','#a07a66','#c7a690'],
  fer:['#09080d','#191820','#302f3a','#53525f','#878794','#c4c5ce','#f1f1f5'],
  laiton:['#1a1318','#3c2e33','#66514c','#937a68','#bfa78c','#e8d9bb'],
  peau:['#2a1f2b','#554351','#8a7078','#b79a99','#d9c2ba','#f4e6dc'],
  poil:['#4d485a','#7f7a8c','#aeaab8','#d7d4de','#f5f3f7','#ffffff'],
  lin:['#2b2530','#544b57','#857a82','#b4a9ab','#dbd2cf','#f3ede8'],
  corne:['#120e18','#2a2230','#4b3f4d','#776874','#a99ba0','#dccfcb'],
  pierre:['#0b0c18','#191b2c','#2c3047','#474c66','#6d7189','#a2a3b4','#e9e6ea']};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a),P=d=>typeof d==='string'?new Path2D(d):d;
const boite=d=>{const n=(d.match(/-?\d*\.?\d+/g)||[]).map(Number);let a=1e9,b=1e9,e=-1e9,f=-1e9;for(let i=0;i+1<n.length;i+=2){a=Math.min(a,n[i]);e=Math.max(e,n[i]);b=Math.min(b,n[i+1]);f=Math.max(f,n[i+1])}return[a,b,e-a,f-b]};
/* pièce peinte ; d : tracé absolu M L Q C Z */
function piece(c,d,v,o){o=o||{};const p=P(d),bb=o.bb||boite(d),r=o.r||'acier',n=o.n||4,s=o.w||Math.min(bb[2],bb[3])*.085,f=o.far?.55:1,sx=o.sx||-1,sd=(Math.abs(bb[0]*7+bb[1]*3)+301)|0;
  c.fillStyle=T(r,v-.3*f);c.fill(p);c.save();c.clip(p);for(let k=1;k<=n;k++){c.save();c.translate(sx*k*s,-k*s*.55);c.fillStyle=T(r,v-.3*f+k/n*.42*f);c.fill(p);c.restore()}
  const q=o.t==null?1:o.t;if(q){B(c,null,bb,Math.round(q*bb[2]*bb[3]/190)+3,T(r,1,.09),sd,o.an==null?-1.2:o.an,15,2.2);B(c,null,bb,Math.round(q*bb[2]*bb[3]/220)+3,T(r,0,.2),sd+9,o.an==null?-1.05:o.an,13,2.6)}
  const g=[bb[0]-60,bb[1]-60,bb[2]+120,bb[3]+120],band=(dx,dy,col)=>{const z=new Path2D();z.rect(...g);z.addPath(p,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(z,'evenodd')},e=o.e||1.6;
  band(sx*e,-e*.65,T(r,v-.34*f,.8));band(-sx*e,e*.65,T(r,Math.min(1,v+.34*f),o.ar==null?.9:o.ar));if(o.sur)o.sur();c.restore();return p}
const bz=(r,k)=>{const q=1-k,a=q*q*q,b=3*q*q*k,d=3*q*k*k,e=k*k*k;return[a*r[0][0]+b*r[1][0]+d*r[2][0]+e*r[3][0],a*r[0][1]+b*r[1][1]+d*r[2][1]+e*r[3][1]]};
const galon=(c,L,w,v,r)=>{r=r||'laiton';v=v||.5;ligne(c,L,T(r,.05),w+1.6);ligne(c,L,T(r,v),w);ligne(c,L.map(q=>[q[0]-.4,q[1]-w*.26]),T(r,v+.34),w*.34)};
const lueur=(c,x,y,r,a,rgb)=>{rgb=rgb||'154,92,255';LB.da.glow(c,x,y,r,rgb,a)};
/* éclat d'obsidienne : facettes franches ; L contour, m sommet intérieur */
function eclat(c,L,m,v,o){o=o||{};const n=L.length,lx=-.62,ly=-.78,r=o.r||'obs';for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n],ex=b[0]-a[0],ey=b[1]-a[1],l=Math.hypot(ex,ey)||1;let nx=ey/l,ny=-ex/l;const q=[(a[0]+b[0])/2-m[0],(a[1]+b[1])/2-m[1]];if(nx*q[0]+ny*q[1]<0){nx=-nx;ny=-ny}const d=nx*lx+ny*ly,k=(d>0?.16+.4*d*d:.1*d)*(o.ct==null?1:o.ct);const col=T(r,cl(v+k+((i*7)%5-2)*.018));c.fillStyle=col;c.strokeStyle=col;c.lineWidth=.6;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(m[0],m[1]);c.closePath();c.fill();c.stroke();
    if(d>.25){c.strokeStyle=T(r,Math.min(1,v+.5*(o.ct||1)),.55+.45*d);c.lineWidth=o.ar||1.2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}
  /* reflet de verre */if(o.ref!==0){const a=L[0],b=L[1];c.fillStyle=T(r,.9,.32);c.beginPath();c.moveTo(lp(a[0],m[0],.25),lp(a[1],m[1],.25));c.lineTo(lp(b[0],m[0],.35),lp(b[1],m[1],.35));c.lineTo(lp(b[0],m[0],.6),lp(b[1],m[1],.6));c.closePath();c.fill()}}
/* chaîne le long d'une courbe de Bézier, s taille d'un maillon */
function chaine(c,L,s,n,v){v=v||.45;for(let i=0;i<n;i++){const u=(i+.5)/n,p=bz(L,u),q=bz(L,Math.min(1,u+.02)),b=bz(L,Math.max(0,u-.02)),a=Math.atan2(q[1]-b[1],q[0]-b[0]);c.save();c.translate(p[0],p[1]);c.rotate(a);const f=i%2;for(const [w,z,d] of [[s*.62,.03,0],[s*.38,v,0],[s*.12,v+.42,-s*.1]]){c.strokeStyle=T('fer',z);c.lineWidth=w;c.beginPath();c.ellipse(0,d,s*1.05,f?s*.2:s*.62,0,0,TAU);c.stroke()}c.restore()}}
/* lanterne de l'ordre, lumière violette qui bat ; k 0 (vide) à 1. (x,y) : anneau, elle pend dessous */
function lanterne(c,x,y,s,k,o){o=o||{};const t=o.t||0;c.save();c.translate(x,y);c.rotate(o.a||0);c.scale(s,s);c.translate(0,31);
  if(k>0&&o.halo!==0){lueur(c,0,1,62,.62*k)}
  const v=P('M-10.6 -9L10.6 -9L8.8 12L-8.8 12Z');if(k>0){const g=c.createRadialGradient(0,2,1,0,1,15);g.addColorStop(0,T('lum',.35+.6*k));g.addColorStop(.5,T('lum',.2+.42*k));g.addColorStop(1,T('lum',.05+.3*k));c.fillStyle=g}else c.fillStyle=T('ombre',.04);c.fill(v);
  if(k>0){const h=.8+.35*k+.06*Math.sin(t*9);for(const [w,z,q] of [[1.2,1,.72],[.6,.6,1]]){c.fillStyle=T('lum',q,Math.min(1,k*1.4));c.beginPath();c.moveTo(Math.sin(t*5)*z,10-18*h*z);c.quadraticCurveTo(6*w,10-6*z,0,11);c.quadraticCurveTo(-6*w,10-6*z,Math.sin(t*5)*z,10-18*h*z);c.fill()}}else poly(c,[[-9.6,-8],[-4,-8],[-7,10],[-8.2,10]],T('fer',.6,.3));
  /* cas 1 : le verre étoilé ; 2 : une vitre manque */if(o.cas){c.save();c.clip(v);if(o.cas>1){poly(c,[[-10,-9],[-3.500,-9],[-5.200,-2],[-3.600,2],[-6.500,6],[-9.500,1]],T('ombre',.03));ligne(c,[[-3.500,-9],[-5.200,-2],[-3.600,2],[-6.500,6],[-9.500,1]],'#fff',.9)}const I=[3,-1];for(const L of [[[9,-8]],[[1,-9]],[[9,3]],[[5,6],[4,12]],[[-3,3],[-5,11]],[[-3,-4]]])ligne(c,[I,...L],T('lum',.95,.8),.6);ligne(c,[[6.500,-5],[2,-6],[-.5,-2],[.5,2],[4,3],[6.700,.8]],T('lum',.95,.45),.5);c.restore()}
  const m=(d,w,z)=>{c.strokeStyle=T('fer',z);c.lineWidth=w;c.lineCap='round';c.stroke(P(d))};m('M-10.6 -9L-8.8 12M10.6 -9L8.8 12',1.9,.2);m('M-4.9 -9L-4.2 12.4M4.9 -9L4.2 12.4',1.2,.3);m('M-10.9 -8L-9 11.6',.8,.85);
  for(const d of ['M-14 -8.6Q-8.6 -11.6 -6.2 -17.4L6.2 -17.4Q8.6 -11.6 14 -8.6Q0 -5.6 -14 -8.6Z','M-6.8 -17Q-3 -20.6 -1.6 -26L1.6 -26Q3 -20.6 6.8 -17Q0 -15.4 -6.8 -17Z','M-10.6 11.4Q0 14.4 10.6 11.4L8 16.4Q0 18.8 -8 16.4Z']){const p=P(d);c.fillStyle=T('laiton',.42);c.fill(p);c.save();c.clip(p);c.fillStyle=T('laiton',.76);c.fillRect(-14,-27,11,46);c.fillStyle=T('laiton',.16);c.fillRect(5,-27,12,46);c.restore()}
  m('M-14 -8.6Q0 -5.4 14 -8.6',1.2,.8);c.strokeStyle=T('laiton',.6);c.lineWidth=1.9;c.beginPath();c.arc(0,-30,3.6,0,TAU);c.stroke();c.restore()}
/* ---------- mains ---------- poignet à l'origine, x vers les doigts ; on voit le dos. s=1 : pouce côté +y, s=-1 : côté -y.
   Doigts en trois phalanges, dessinés de la griffe vers la jointure ; m : matière, g : matière des griffes, L : longueur des doigts, G : griffes, ep : épaisseur */
const seg=(c,x,y,a,l,w0,w1,m,v)=>{c.save();c.translate(x,y);c.rotate(a);const up=Math.cos(a+.6)>=0?-1:1,g=(k,dy)=>{c.beginPath();c.moveTo(-w0*.55,-w0*k+dy);c.quadraticCurveTo(l*.3,-w0*k*.86+dy,l*.86,-w1*k*1.06+dy);c.quadraticCurveTo(l+w1*.8,0+dy,l*.86,w1*k*1.06+dy);c.quadraticCurveTo(l*.3,w0*k*.86+dy,-w0*.55,w0*k+dy);c.quadraticCurveTo(-w0*1.1,dy,-w0*.55,-w0*k+dy);c.fill()};
  c.fillStyle=T(m,v-.34);g(1,0);c.fillStyle=T(m,v-.04);g(.72,up*w0*.22);c.fillStyle=T(m,v+.2);c.beginPath();c.ellipse(l*.42,up*w0*.5,l*.42,w0*.22,0,0,TAU);c.fill();c.restore()};
const griffe=(c,x,y,a,l,w,k,m,v)=>{c.save();c.translate(x,y);c.rotate(a);const d=(q,z)=>{c.beginPath();c.moveTo(-w*.6,-w*q);c.quadraticCurveTo(l*.5,-w*q*.9,l,k*l*.34);c.quadraticCurveTo(l*.4,w*q*.7+k*l*.06,-w*.6,w*q);c.fill()};c.fillStyle=T(m,v-.3);d(1);const up=Math.cos(a+.6)>=0?-1:1;c.translate(0,up*w*.18);c.fillStyle=T(m,v+.22);d(.5);c.restore()};
function main(c,x,y,a,s,o){const m=o.m||'peau',v=o.v==null?.6:o.v,L=o.L||1,ep=o.ep||1,G=o.G||0,f=o.f==null?.5:o.f,e=o.e==null?.5:o.e,t=o.t||0,k=o.k||1;c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
  const doigt=(px,py,b,l,w,pl,dv)=>{const S=[[px,py,b]];for(let i=0;i<3;i++){const q=S[i],A=q[2]+pl[i];S[i]=[q[0],q[1],A];S.push([q[0]+Math.cos(A)*l[i],q[1]+Math.sin(A)*l[i],A])}const z=S[3];if(G)griffe(c,z[0],z[1],z[2]+Math.sign(pl[2]||1)*.1,G,w*.72,Math.sign(pl[2]||1),o.g||'corne',.62);for(let i=2;i>=0;i--)seg(c,S[i][0],S[i][1],S[i][2],l[i],w*(1-i*.13),w*(.86-i*.12),m,v+dv-.03*i)};
  /* pouce sous la paume */doigt(4,s*6*ep,s*(.75+.35*e),[8*L,7*L,5*L],3*ep,[0,-s*.25*f,-s*.35*f],-.08);
  const D=[[16,-6.4*s,.86,2.5],[18.4,-2.3*s,1,2.8],[18.6,2.2*s,1.04,2.9],[16.6,6.4*s,.94,2.8]];
  for(let i=0;i<4;i++){const [X,Y,l,w]=D[i],q=f+.07*Math.sin(t*1.2-i*.7)*(o.vie==null?1:o.vie),r=(i-1.5)*s*(.06+.17*e);doigt(X,Y,r,[9.4*l*L,7.4*l*L,5.6*l*L],w*ep,[s*.2*q,s*.8*q,s*.75*q],-.05+.03*i)}
  /* dos : un os par doigt */const p='M-7 -5.6Q4 -9.4 16 -9Q21 -6 21.4 0Q21 7 16.6 9Q4 9.4 -7 5.6Q-9 0 -7 -5.6Z';c.save();c.scale(1,ep);piece(c,p,v,{r:m,w:1.5,n:4,t:.3,e:1});for(let i=0;i<4;i++){const y=D[i][1]*.96;c.strokeStyle=T(m,v-.34,.6);c.lineWidth=1.1;c.beginPath();c.moveTo(1,(y+1.9)*.55);c.lineTo(13.5,y+1.9);c.stroke();c.fillStyle=T(m,v+.26,.8);c.beginPath();c.ellipse(16.6,y-.5,2.1,1.7,0,0,TAU);c.fill()}c.restore();c.restore()}
return{R,T,P,piece,galon,lueur,eclat,chaine,lanterne,main,TAU,cl,lp,rn,lg,poly,B,ligne,brise}})();
const VH=(()=>{const {T,TAU}=K6;
/* anneau du Lié : fer lourd, nom martelé */
function anneau(c,x,y,q,a){c.save();c.translate(x,y);c.rotate(a||0);c.scale(1,.62);for(const [w,v,d] of [[q*.62,.03,0],[q*.44,.4,0],[q*.14,.9,-q*.12]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.arc(0,d,q,0,TAU);c.stroke()}for(let i=0;i<5;i++){const z=.5+i*.36;c.strokeStyle=T('fer',i===2||i===3?.12:.02);c.lineWidth=1.500;c.beginPath();c.moveTo(Math.cos(z)*q*.86,Math.sin(z)*q*.86);c.lineTo(Math.cos(z+.06)*q*1.14,Math.sin(z+.06)*q*1.14);c.stroke()}c.restore()}
return{anneau}})();
/* ================= C6 · bâti =================
   Ce que les trois lieux et les cinématiques partagent : la tour de la porte, le rempart en fuite, statues de l'ordre, réverbères, balustrade, galerie.
   Un seul lieu dans tout le chapitre : la porte est au pied de la tour, le rempart part de ses deux côtés. */
const B6=(()=>{const {T,TAU,cl,lp,rn,lg,poly,ligne,brise,piece,galon,lanterne}=K6;
const chem=L=>{const p=new Path2D();L.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();return p};
const mur=(c,p,b,hh,sw,vf,s,o)=>{K4.R.pc6=K6.R.pierre;K4.R.tu6=['#130b20','#2b1a45','#4b3170','#7253a0','#9f83c8','#cdbbe6','#f1eafa'];K4.rangs(c,p,b,hh,sw,vf,s,{r:'pc6',j:Math.min(1.400,.35+hh*.075),bruit:.09,touche:.1,joint:.03,...o})};
const bb=L=>{const x=L.map(q=>q[0]),y=L.map(q=>q[1]),a=Math.min(...x),b=Math.min(...y);return[a,b,Math.max(...x)-a,Math.max(...y)-b]};
/* pan de maçonnerie : quadrilatère, rangs de pierre, arêtes ; L contour */
const pan=(c,L,hh,sw,vf,s,o)=>mur(c,chem(L),bb(L),hh,sw,typeof vf==='number'?()=>vf:vf,s,o);
const ogive=(x,y,w,h)=>new Path2D(`M${x-w} ${y}L${x-w} ${y-h*.52}Q${x-w*.9} ${y-h*.84} ${x} ${y-h}Q${x+w*.9} ${y-h*.84} ${x+w} ${y-h*.52}L${x+w} ${y}Z`);
/* tourelle ronde coiffée */
function tourelle(c,x,y,q,h,v,s,o){o=o||{};c.save();c.translate(x,y);const base={eye:-60,D:420,side:-1,R:K6.R.pierre},lum=(k,b)=>a=>b+.1*Math.cos(a)+k*Math.pow(Math.max(0,(-Math.sin(a)-.1)/.9),1.300);let z;
  LB.vol.revol(c,{...base,prof:()=>q,y0:0,y1:-h,hh:q*.42,sw:q*.62,seed:s,lum:lum(.6,v)});z=LB.vol.revol(c,{...base,prof:()=>q*1.220,y0:-h,y1:-h-q*.5,hh:q*.25,sw:q*.4,seed:s+3,lum:lum(.6,v+.06)});LB.vol.arete(c,z,-h-q*.5,K6.R.pierre,-1,1,1);
  LB.vol.revol(c,{...base,R:K4.R.tu6,prof:Y=>{const u=(-h-q*.5-Y)/(q*2.900);return Math.max(.6,q*1.260*(1-u)*(1-.2*Math.sin(Math.PI*u)))},y0:-h-q*.5,y1:-h-q*3.400,hh:q*.3,sw:q*.34,j:.35,bruit:.14,ecaille:1,seed:s+7,lum:lum(.62,.14)});
  if(o.fen){c.fillStyle=T('lum',.6);c.fillRect(-q*.34,-h*.7,q*.22,q*.6)}c.restore()}
/* ---------- la tour de la porte ---------- pied au sol, ~340 de haut à s=1 ; k lumière de la chambre ; pt 0 : sans porte */
const TOIT=['#130b20','#2b1a45','#4b3170','#7253a0','#9f83c8','#cdbbe6','#f1eafa'];
const REP={};/* repères de la dernière tour cuite, par lieu : la lumière qui bat s'y pose */
function tour(c,x,by,s,o){o=o||{};const T_=LB.vol.tour6(c,{x,y:by,s,hy:by-84*s,porte:o.pt,R:{...K6.R,toit:TOIT},...o});REP[o.lieu||'']=T_;return T_}
/* rempart en fuite : haut H et bas B donnés aux mêmes abscisses ; créneaux qui suivent l'échelle, tourelles aux points marqués */
function rempart(c,H,Bs,v,s,o){o=o||{};for(let i=0;i<H.length-1;i++){const a=H[i],b=H[i+1],p=Bs[i],q=Bs[i+1],ha=p[1]-a[1],hb=q[1]-b[1],m=(ha+hb)/2,vi=typeof v==='function'?v(i):v;pan(c,[a,b,q,p],Math.max(2.400,m/(o.r||9)),Math.max(5,m/(o.r||9)*2.100),(x,y)=>vi+.12*(1-(y-Math.min(a[1],b[1]))/(m+30)),s+i*3);
    /* créneaux */let x=a[0];const d=b[0]-a[0],g=Math.sign(d);while((b[0]-x)*g>0){const u=(x-a[0])/d,h=lp(ha,hb,u)*(o.cr||.13),w=h*1.250,y=lp(a[1],b[1],u),y2=lp(a[1],b[1],u+w/Math.abs(d));poly(c,[[x,y+1],[x,y-h],[x+g*w,y2-h],[x+g*w,y2+1]],T('pierre',vi+.14));poly(c,[[x,y-h],[x+g*w,y2-h],[x+g*w,y2-h*.74],[x,y-h*.74]],T('pierre',.95,.8));x+=g*w*1.900}brise(c,[a,b],T('pierre',.9,.8),Math.max(.8,m*.02));brise(c,[[a[0],a[1]+ha*.12],[b[0],b[1]+hb*.12]],T('ombre',.04,.6),Math.max(.8,m*.03))}}
/* statue de l'ordre : un Veilleur encapuchonné, mains sur le bâton, sur son socle ; h ~118 à s=1 */
function statue(c,x,y,s,v,o){o=o||{};c.save();c.translate(x,y);c.scale(s*(o.mir?-1:1),s);const R={r:'pierre',t:.7},g=o.mir?1:-1;c.fillStyle='rgba(6,5,16,.5)';c.beginPath();c.ellipse(4,1,34,5,0,0,TAU);c.fill();
  piece(c,'M-24 0L-22 -8L22 -8L24 0Z',v,{...R,w:2,sx:g});piece(c,'M-19 -8L-18 -34L18 -34L19 -8Z',v-.06,{...R,w:3,sx:g});piece(c,'M-23 -34L-21 -40L21 -40L23 -34Z',v+.08,{...R,w:2,sx:g});c.fillStyle=T('laiton',.34);c.fillRect(-9,-27,18,11);c.fillStyle=T('laiton',.7);c.fillRect(-9,-27,18,1.400);
  piece(c,'M-16 -40Q-19 -70 -13 -90Q-9 -100 0 -101Q11 -100 14 -88Q20 -66 17 -40Z',v,{...R,w:3.400,sx:g});for(const [a,b] of [[-9,-11],[-2,-3],[6,8]]){ligne(c,[[a*.7,-84],[(a+b)/2,-62],[b,-41]],T('pierre',v-.3),1.800);ligne(c,[[a*.7-1.200,-84],[(a+b)/2-1.200,-62],[b-1.200,-41]],T('pierre',v+.26,.7),.9)}
  piece(c,'M-11 -92Q-14 -112 -2 -120Q11 -118 12 -102Q12 -92 7 -88Q-4 -84 -11 -92Z',v+.05,{...R,w:2.600,sx:g});c.fillStyle=T('pierre',.03);c.beginPath();c.ellipse(-3,-101,6,9,-.1,0,TAU);c.fill();
  piece(c,'M-15 -80Q-4 -72 9 -79L8 -71Q-4 -65 -14 -71Z',v+.1,{...R,w:1.600,sx:g});ligne(c,[[-6,-40],[-6,-128]],T('pierre',.05),4);ligne(c,[[-6.500,-40],[-6.500,-128]],T('pierre',v+.3),2);c.strokeStyle=T('pierre',.05);c.lineWidth=3.600;c.beginPath();c.arc(-13,-129,7,-1.900,.1);c.stroke();c.strokeStyle=T('pierre',v+.3);c.lineWidth=1.800;c.stroke();c.restore()}
/* réverbère de fer, lanterne de l'ordre au bout ; g sens de la crosse ; k lumière */
const {poteau6}=LB.vol.matieres6(K6);function reverbere(c,x,y,s,k,g){c.save();c.translate(x,y);c.scale(s*(g||1)*.82,s*.82);poteau6(c,k);c.restore()}
/* balustrade d'arcs, entre x0 et x1, main courante à y-h */
function balustre(c,x0,x1,y,h,v){const n=Math.round((x1-x0)/(h*.42)),w=(x1-x0)/n,vf=x=>typeof v==='function'?v(x):v;poly(c,[[x0,y],[x1,y],[x1,y-h],[x0,y-h]],T('ombre',.05,.35));for(let i=0;i<n;i++){const X=x0+(i+.5)*w,q=vf(X);poly(c,[[X-w*.2,y-h*.14],[X-w*.09,y-h*.36],[X-w*.26,y-h*.58],[X-w*.12,y-h*.84],[X+w*.12,y-h*.84],[X+w*.26,y-h*.58],[X+w*.09,y-h*.36],[X+w*.2,y-h*.14]],T('pierre',q-.06));poly(c,[[X-w*.2,y-h*.14],[X-w*.09,y-h*.36],[X-w*.26,y-h*.58],[X-w*.12,y-h*.84],[X-w*.02,y-h*.84],[X-w*.12,y-h*.58],[X,y-h*.36],[X-w*.06,y-h*.14]],T('pierre',q+.26))}
  for(let i=0;i<Math.ceil((x1-x0)/64);i++){const a=x0+i*64,b=Math.min(x1,a+63),q=vf(a);poly(c,[[a,y],[b,y],[b,y-h*.15],[a,y-h*.15]],T('pierre',q-.02));poly(c,[[a,y-h*.84],[b,y-h*.84],[b,y-h],[a,y-h]],T('pierre',q+.1));poly(c,[[a,y-h],[b,y-h],[b,y-h*.95],[a,y-h*.95]],T('pierre',.95,.9));poly(c,[[a,y-h*.15],[b,y-h*.15],[b,y-h*.12],[a,y-h*.12]],T('pierre',q+.3,.7))}}
const pilier=(c,x,y,w,h,v)=>{piece(c,`M${x-w} ${y}L${x-w} ${y-h}L${x+w} ${y-h}L${x+w} ${y}Z`,v,{r:'pierre',w:w*.3});piece(c,`M${x-w*1.250} ${y-h}L${x-w*1.150} ${y-h-w*.6}L${x+w*1.150} ${y-h-w*.6}L${x+w*1.250} ${y-h}Z`,v+.14,{r:'pierre',w:w*.2});piece(c,`M${x-w*1.250} ${y}L${x-w*1.150} ${y-w*.5}L${x+w*1.150} ${y-w*.5}L${x+w*1.250} ${y}Z`,v+.04,{r:'pierre',w:w*.2})};
/* arbre d'hiver, cyprès : ponctuent les pentes */
const cypres=(c,x,y,h,v)=>{poly(c,[[x,y-h],[x+h*.13,y-h*.4],[x+h*.1,y],[x-h*.1,y],[x-h*.13,y-h*.42]],T('pierre',v));poly(c,[[x,y-h],[x-h*.01,y-h*.4],[x-h*.03,y],[x-h*.1,y],[x-h*.13,y-h*.42]],T('etole',v+.26,.7))};
/* maison de village à deux pans, façade à colombages ; renvoie ses fenêtres */
function maison(c,x,y,w,h,s,v,o){o=o||{};const m=h*.66,e=w/130,F=[];mur(c,chem([[x,y],[x,y-h],[x+w,y-h],[x+w,y]]),[x,y-h,w,h],11*e,23*e,X=>v+.16*(1-(X-x)/w)*(o.g||1),s);for(const X of [0,.33,.66,1])poly(c,[[x+w*X-3.500*e,y],[x+w*X+3.500*e,y],[x+w*X+3.500*e,y-h],[x+w*X-3.500*e,y-h]],T('corne',v-.06));poly(c,[[x-3*e,y-h*.52],[x+w+3*e,y-h*.52],[x+w+3*e,y-h*.52+6*e],[x-3*e,y-h*.52+6*e]],T('corne',v));for(const X of [.02,.68])brise(c,[[x+w*X,y-h*.5],[x+w*(X+.3),y-h*.96]],T('corne',v-.04),4*e);
  const P=[[x-16*e,y-h+7*e],[x+w*.2,y-h-m],[x+w*.84,y-h-m-5*e],[x+w+16*e,y-h+7*e]];K4.R.tu6=K6.R.etole;K4.rangs(c,chem(P),[x-18*e,y-h-m-8*e,w+36*e,m+17*e],8*e,14*e,(X,Y)=>v*.7+.12+.24*(1-(Y-(y-h-m))/m),s+9,{r:'pc6',bruit:.13});brise(c,P,T('etole',.9,.75),1.700*e);poly(c,[P[0],P[3],[x+w,y-h+18*e],[x,y-h+18*e]],'rgba(6,4,16,.6)');
  /* arr : ardoises arrachées, toujours du même côté, les restes rabattus vers la gauche : le souffle vient du rempart */if(o.arr){const r=rn(s*7+3),R=(u,k)=>[lp(lp(P[0][0],P[3][0],u),lp(P[1][0],P[2][0],u),k),lp(lp(P[0][1],P[3][1],u),lp(P[1][1],P[2][1],u),k)],a=.5+r()*.12,H=[R(a+.1,1.010),R(.98,1.010),R(1,.62),R(.96,.3),R(.88,.4),R(.83,.18),R(.75,.36),R(.67,.27),R(a+.1,.52),R(a,.64),R(a+.05,.82)];poly(c,H,T('ombre',.03));c.save();c.clip(chem(H));for(let i=0;i<5;i++){const u=.56+i*.1;brise(c,[R(u,0),R(u+.01,1.050)],T('corne',.2),4.500*e);brise(c,[R(u-.006,0),R(u+.004,1.050)],T('corne',.55),1.300*e)}for(const k of [.42,.74])brise(c,[R(.4,k),R(1.050,k)],T('corne',.3),2.600*e);c.restore();brise(c,H.slice(2),T('etole',.8,.8),1.300*e);
    for(let i=0;i<6;i++){const k=.4+i*.11,q=R(a+(i%2?.04:.0)+(i<1?.1:0),k),z=(8+r()*6)*e;poly(c,[q,[q[0]-z,q[1]-z*.75],[q[0]-z*1.250,q[1]-z*.2],[q[0]-z*.2,q[1]+z*.45]],T('etole',.3+.25*r()));brise(c,[q,[q[0]-z,q[1]-z*.75]],T('etole',.85,.7),1*e)}}
  /* cheminée, lucarne */mur(c,chem([[x+w*.62,y-h-m-20*e],[x+w*.62+15*e,y-h-m-20*e],[x+w*.62+15*e,y-h-m+14*e],[x+w*.62,y-h-m+14*e]]),[x+w*.62,y-h-m-20*e,15*e,34*e],7*e,9*e,()=>v+.1,s+5);poly(c,[[x+w*.62-2*e,y-h-m-20*e],[x+w*.62+17*e,y-h-m-20*e],[x+w*.62+17*e,y-h-m-24*e],[x+w*.62-2*e,y-h-m-24*e]],T('pierre',.8));
  for(const [a,b] of o.f||[[.2,.24],[.66,.24],[.2,.78]])F.push([x+w*a,y-h*b,e*1.150]);if(o.p!=null){const X=x+w*o.p;c.fillStyle=T('corne',.08);c.fill(ogive(X,y,17*e,62*e));c.fillStyle=T('corne',.26);c.fill(ogive(X,y,14*e,57*e))}F.ch=[x+w*.62+7*e,y-h-m-24*e];return F}
const fenetre=(c,x,y,s,a)=>{poly(c,[[x-11*s,y-17*s],[x+11*s,y-17*s],[x+11*s,y+15*s],[x-11*s,y+15*s]],T('corne',.1));c.fillStyle=a>0?`rgba(255,206,134,${.18+.82*a})`:'#17132a';c.fillRect(x-8*s,y-14*s,16*s,26*s);if(a>0)LB.da.glow(c,x,y,50*s,'255,180,100',.42*a);c.fillStyle=T('corne',.3);c.fillRect(x-1*s,y-14*s,2*s,26*s);c.fillRect(x-8*s,y-2*s,16*s,2*s)};
/* chaîne lourde, de A à Z, flèche f ; l : demi-longueur d'un maillon */
const lourde=(c,A,Z,f,l,v)=>{const n=Math.max(3,Math.round((Math.hypot(Z[0]-A[0],Z[1]-A[1])+f*.6)/(l*1.500)));K6.chaine(c,[A,[lp(A[0],Z[0],.3),lp(A[1],Z[1],.3)+f],[lp(A[0],Z[0],.7),lp(A[1],Z[1],.7)+f],Z],l,n,v)};
return{REP,TOIT,chem,mur,ogive,tourelle,tour,rempart,statue,reverbere,balustre,pilier,cypres,maison,fenetre,lourde}})();
/* ================= C6 · décors vivants =================
   Une grande source par lieu, derrière le boss : la lumière sous la porte (I), la lune basse (II), la brèche (III). La lanterne du Veilleur reste la seule lumière chaude.
   Fixe cuit une fois ; en direct : nuages, bannières, pierres, lueurs, poussière. ind : indices de décor, montrés sauf si 0 (docs/decisions/2026-12-22-lore-c6.md § 5) */
const D6=(()=>{const {T,TAU,lp,rn,lg,poly,B,ligne,brise,piece,lueur,eclat,chaine,galon,main}=K6,W=960,H=540,AI=170;
const {banniere,vantaux6,poids6,rais6}=LB.vol.matieres6(K6);
const plein=(f,k)=>LB.cacheLayer(W+2*AI,H,c=>{c.translate(AI,0);f(c)},{jet:true,k:Math.min(LB.dpr,k||1.500)}),met=(c,L,dx,dy)=>c.drawImage(L,-AI+(dx||0),dy||0,W+2*AI,H);
/* ciel peint : dégradé, larges coups de pinceau, étoiles */
const ciel=(c,S,o)=>{o=o||{};c.fillStyle=lg(c,0,0,0,o.h||420,S);c.fillRect(-AI,0,1300,H);B(c,null,[-AI,0,1300,o.h||420],46,'rgba(255,220,255,.05)',o.s||3,-.12,240,22);B(c,null,[-AI,0,1300,o.h||420],46,'rgba(8,4,30,.13)',(o.s||3)+4,-.1,260,26);if(o.et)LB.da.stars(c,0,o.et,o.h*.7,o.s||5,.8)};
/* sol dallé en perspective ; vf(x,y) clarté */
function sol(c,y0,vf,seed,o){o=o||{};const r=rn(seed),fx=o.fx||500;c.fillStyle=T('pierre',.04);c.fillRect(-AI,y0,1300,H-y0);let y=y0+1;for(let j=0;y<H;j++){const h=(o.h||9)+j*(o.dh||6.500);let x=-AI-r()*90;while(x<W+AI){const w=(56+r()*46)*(1+j*.2),k=(a,b)=>a+(a-fx)*b*.0016*h,v=vf(x+w/2,y+h/2)+(r()-.5)*.08,q=[[x+1.300,y+1],[x+w-1.300,y+1],[k(x+w-1.300,1),y+h-1.500],[k(x+1.300,1),y+h-1.500]];poly(c,q,T('pierre',v));poly(c,[q[0],q[1],[q[1][0],q[1][1]+1.500],[q[0][0],q[0][1]+1.500]],T('pierre',v+.24,.8));if(r()<.3)poly(c,[[x+w*.2,y+h*.4],[x+w*.5,y+h*.3],[x+w*.42,y+h*.7]],T('pierre',v+(r()<.5?.08:-.08),.7));if(r()<.12)brise(c,[[x+w*.3,y+2],[x+w*.44,y+h*.5],[x+w*.36,y+h-2]],T('pierre',.03,.8),1.200);x+=w}y+=h}
  B(c,null,[-AI,y0,1300,H-y0],130,T('pierre',.95,.09),seed+7,-.03,74,5);B(c,null,[-AI,y0,1300,H-y0],110,T('ombre',.05,.2),seed+9,-.03,84,7)};
const {mur,chem}=B6;
const herbe=(c,x,y,n,s)=>{const r=rn(s);for(let i=0;i<n;i++){const a=-1.570+(r()-.5)*1.100,l=6+r()*12,X=x+(r()-.5)*n*3;ligne(c,[[X,y],[X+Math.cos(a)*l*.5,y-l*.6],[X+Math.cos(a)*l,y-l]],T('etole',.25+.3*r()),1.300)}};
/* roche posée au premier plan */
const rocher=(c,x,y,w,h,s,v)=>{const r=rn(s),L=[[x-w,y]];for(let i=1;i<7;i++){const u=i/7;L.push([x-w+2*w*u,y-h*Math.pow(Math.sin(Math.PI*u),.7)*(.75+r()*.35)])}L.push([x+w,y]);eclat(c,L,[x+w*.1,y-h*.42],v*.6,{r:'pierre',ref:0,ar:1.300,ct:.55});B(c,null,[x-w,y-h,w*2,h],Math.round(w/4),T('pierre',.9,.08),s,-.7,h*.3,3)};
/* bannière vivante du Doyen */
const brume=(c,y,h,a,off,rgb,s)=>LB.da.mist(c,y,h,rgb||'150,120,190',a,off,s||3);
/* lumière teintée, cuite : un lavis en incrustation sur la pierre */
const lavis=(c,x,y,r,k,rgb,a)=>{c.save();c.globalCompositeOperation='overlay';c.translate(x,y);c.scale(1,k);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.55,`rgba(${rgb},${a*.45})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
/* sceau de l'ordre gravé dans le dallage, vu couché */
const sceau=(c,x,y,r,a)=>{c.save();c.translate(x,y);c.scale(1,.2);for(const [q,w] of [[1,9],[.84,3],[.4,4]]){for(const [z,d,al] of [[.02,0,.85],[.8,5,.5]]){c.strokeStyle=T('pierre',z,al*a);c.lineWidth=z>.5?w*.3:w;c.beginPath();c.arc(0,d,r*q,0,TAU);c.stroke()}}for(let i=0;i<14;i++){const b=i/14*TAU;c.strokeStyle=T('pierre',.03,.7*a);c.lineWidth=5;c.beginPath();c.moveTo(Math.cos(b)*r*.84,Math.sin(b)*r*.84);c.lineTo(Math.cos(b)*r*(i%2?.56:.42),Math.sin(b)*r*(i%2?.56:.42));c.stroke()}c.restore()};
/* premier plan sombre : bornes et chaîne, au bas du cadre */
const bornes=(c,L,v)=>{for(let i=0;i<L.length-1;i++)B6.lourde(c,[L[i][0],L[i][1]-34],[L[i+1][0],L[i+1][1]-34],30,11,.2);for(const [x,y] of L)B6.pilier(c,x,y,15,52,v)};
/* ---------- I · la porte ---------- */
const PX=655,PW=150,PH=26;/* axe, demi-largeur, sommet */
const OG=(m,h)=>{const L=[];L.push([PX-PW-m,404]);L.push([PX-PW-m,190-h*.2]);for(let i=1;i<10;i++){const u=i/10;L.push([PX-(PW+m)*Math.pow(1-u,.62),190-h*.2-(164+h)*Math.pow(u,.8)])}L.push([PX,PH-h]);for(let i=9;i>0;i--){const u=i/10;L.push([PX+(PW+m)*Math.pow(1-u,.62),190-h*.2-(164+h)*Math.pow(u,.8)])}L.push([PX+PW+m,190-h*.2]);L.push([PX+PW+m,404]);return L};
/* petite maison, vue de loin */
const LP=[36,122];
function porteFond(c,arr){FE.length=CH.length=0;ciel(c,[[0,'#0f0f30'],[.35,'#2b2760'],[.7,'#7a5196'],[1,'#e0a3ae']],{h:400,et:130,s:5});LB.vol.lune(c,LP[0],LP[1],82,['#fbeaee','#e6c9dc','#b796c8','#71579a'],9);
  for(const q of [[-70,196,320,50,11],[250,120,300,44,13],[960,110,320,48,23],[1040,210,260,40,29]])LB.da.banc(c,...q,'#4b3a78','#f0b8c8','#352a5e',LP);
  LB.vol.crete(c,-AI,1130,316,60,17,['#46386f','#61508c','#8a72ab','#ba99c0','#f2c4cc'],LP[0],H);c.fillStyle=lg(c,0,280,0,404,[[0,'rgba(226,160,190,0)'],[1,'rgba(226,160,190,.5)']]);c.fillRect(-AI,280,1300,124);
  /* ce qui bat derrière le rempart, à droite */{const g=c.createRadialGradient(1010,300,10,1010,300,260);g.addColorStop(0,'rgba(170,110,255,.42)');g.addColorStop(1,'rgba(170,110,255,0)');c.fillStyle=g;c.fillRect(750,40,520,420)}
  /* le rempart part au loin, des deux côtés */B6.rempart(c,[[418,70],[318,176],[214,240],[104,280],[-20,304],[-170,318]],[[418,420],[318,410],[214,398],[104,386],[-20,376],[-170,368]],i=>.4+.035*i,81,{r:10});B6.rempart(c,[[880,70],[986,168],[1080,226],[1140,250]],[[880,420],[986,412],[1080,404],[1140,398]],i=>.3-.02*i,91,{r:10});
  for(const [x,y,q,h,v] of [[318,408,25,262,.2],[104,386,12,122,.24],[-20,378,8,84,.27]])B6.tourelle(c,x,y,q,h,v,x+400,{fen:1});B6.tourelle(c,1066,410,22,214,.1,55,{fen:1});
  for(const x of [370,268,166])/* contreforts */{const u=(418-x)/200,yb=lp(420,398,u),h=lp(210,110,u),w=lp(15,8,u);poly(c,[[x-w,yb],[x-w*.7,yb-h],[x+w*.5,yb-h-w],[x+w,yb]],T('pierre',.32));poly(c,[[x-w,yb],[x-w*.7,yb-h],[x-w*.2,yb-h-w*.4],[x-w*.3,yb]],T('pierre',.72))}
  c.fillStyle=lg(c,0,300,0,404,[[0,'rgba(200,150,200,0)'],[1,'rgba(200,150,200,.34)']]);c.fillRect(-AI,300,560,104);lavis(c,LP[0],250,420,.6,'255,190,200',.35);
  /* village au pied, en contrebas : deux rangs de toits */const r=rn(12);for(let i=0;i<11;i++){const w=36+r()*12,x=-172+i*44+r()*8,y=372+r()*8,h=w*.8;const f=B6.maison(c,x,y,w,h,i+3,.42,{f:[[.24,.5],[.7,.5]],g:.6,arr});if(r()<.7)FE.push(f[r()<.5?0:1]);if(i%4===1)CH.push(f.ch)}
  c.fillStyle=lg(c,0,340,0,404,[[0,'rgba(190,140,195,0)'],[1,'rgba(190,140,195,.4)']]);c.fillRect(-AI,340,560,64);for(let i=0;i<8;i++){const w=58+r()*22,x=-176+i*68+r()*10,y=400+r()*8,h=w*.8;const f=B6.maison(c,x,y,w,h,i+23,.34,{f:[[.24,.66],[.7,.66]],g:.7,arr});if(r()<.75)FE.push(f[r()<.5?0:1]);if(i%3===0)CH.push(f.ch)}
  for(const [x,h] of [[-120,60],[20,74],[34,56],[196,70],[300,52]])B6.cypres(c,x,420,h,.13);for(const f of FE)B6.fenetre(c,f[0],f[1],f[2],1)}
const FE=[],CH=[];
function porteMur(c){/* contrefort en retrait, puis le rempart, dont on ne voit pas le haut */
  const p1=chem([[398,410],[410,-10],[906,-10],[918,410]]),lum=(x,y)=>.2+.3*Math.pow(Math.max(0,1-Math.abs(x-420)/150),1.300)+.16*Math.pow(Math.max(0,1-Math.hypot((x-PX)/330,(y-330)/260)),1.500)+.05*(1-y/400);
  mur(c,p1,[396,-10,750,420],27,60,lum,21);poly(c,[[398,410],[410,-10],[414,-10],[403,410]],T('pierre',.6,.5));for(const y of [150,300]){c.fillStyle=T('ombre',.02);c.fill(B6.ogive(424,y,3.500,40));c.fill(B6.ogive(900,y,3.500,40))}
  /* deux tours carrées qui serrent la porte */for(const [a,b,k] of [[432,492,1],[820,884,0]]){mur(c,chem([[a-8,410],[a,-10],[b,-10],[b+8,410]]),[a-8,-10,b-a+16,420],27,40,(x,y)=>(k?.5:.3)-.24*(x-a)/(b-a)+.05*(1-y/400),31+k);poly(c,[[a-8,410],[a,-10],[a+2.2,-10],[a-5.6,410]],T('pierre',k?.66:.5,.55));poly(c,[[b+8,410],[b,-10],[b+16,-10],[b+26,410]],T('ombre',.04,.5));for(const y of [96,250]){piece(c,`M${a-6} ${y}L${b+6} ${y}L${b+10} ${y+13}L${a-10} ${y+13}Z`,k?.62:.42,{r:'pierre',w:2});poly(c,[[a-9,y+13],[b+10,y+13],[b+8,y+22],[a-8,y+22]],T('ombre',.03,.55))}}
  /* arc : trois voussures en retrait */for(const [m,h,v] of [[46,26,.44],[32,17,.3],[17,8,.5]]){const p=chem(OG(m,h));c.fillStyle=T('pierre',v-.24);c.fill(p);c.save();c.clip(p);const L=OG(m-8,h-6);for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/20));for(let j=0;j<n;j++){const q=[lp(a[0],b[0],(j+.5)/n),lp(a[1],b[1],(j+.5)/n)],d=q[0]<PX?.12:-.06;c.save();c.translate(...q);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));c.fillStyle=T('pierre',v+d+((i*3+j)%3-1)*.05);c.fillRect(-9.300,-10,18.600,20);c.fillStyle=T('pierre',v+d+.26,.8);c.fillRect(-9.300,-10,18.600,1.600);c.restore()}}c.restore();c.strokeStyle=T('pierre',v+.36,.75);c.lineWidth=1.400;c.stroke(p)}
  vantaux6(c,chem(OG(0,0)),PX,PW)
}
/* Veilleur gravé, en buste : capuche, visage baissé, l'index dressé sur les lèvres ; m : bouche martelée */
const muet=(c,x,y,s,a,v,m)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const g=(d,z)=>{c.fillStyle=T('pierre',z);c.fill(K6.P(d))},l=(d,w,z,al)=>{c.strokeStyle=T('pierre',z,al);c.lineWidth=w;c.lineCap='round';c.stroke(K6.P(d))};
  g('M-19 22Q-19 5 -9 1L9 1Q19 5 19 22Z',v-.06);g('M-13 4Q-15 -14 -2 -25Q13 -16 13 4Q7 11 0 12Q-8 11 -13 4Z',v+.05);l('M-19 22Q-19 5 -11 2Q-15 -13 -2 -25',1.500,v+.36,.9);l('M19 22Q19 5 11 2Q14 -14 -2 -25',1.500,v-.3,.9);
  g('M-8 2Q-9 -13 0 -15Q9 -13 8 2Q5 9 0 10Q-5 9 -8 2Z',v-.3);g('M-7 0Q-8 -11 0 -12.500Q8 -11 7 0Q5 7 0 8.500Q-5 7 -7 0Z',v+.22);g('M-7 -4Q-7 -11 0 -12.500Q7 -11 7 -4Q0 -8 -7 -4Z',v-.12);l('M-5.200 -3.600Q-3.400 -1.900 -1.600 -3.400M1.600 -3.400Q3.400 -1.900 5.200 -3.600',1.300,v-.38,1);l('M0 -3L-.8 .6L.6 .8',.9,v-.12,.9);
  if(m){/* bouche martelée : la pierre éclatée, le doigt cassé */g('M-7 -1L-3 -3L1 -1L6 -3L8 3L4 8L0 6L-4 9L-8 5Z',v-.34);for(const d of ['M-7 -1L-3 -3L1 -1L6 -3','M-3 2L0 5L3 1','M-6 4L-3 6'])l(d,1,v+.5,.85)}else l('M-3.400 3.600L3.400 3.600',1.200,v-.36,1);
  /* la main, l'index */if(!m)g('M-.8 13L-1 2.500Q.3 .8 1.700 2.500L2.300 13Z',v-.3);g('M-1.200 13L-1.100 '+(m?8:2)+'Q0 '+(m?7:.7)+' 1.100 '+(m?8.500:2)+'L1.400 13Z',v+.46);g('M-5 11Q-5 9 -1 9L3 9.500Q7 11 6 15L4 22L-5 22Z',v+.24);l('M-1.500 13L4 13.400M-1.500 16L4 16.400',.8,v-.3,.8);c.restore()};
/* dans les voussures de la porte */const friseV=c=>{for(const k of [.2,.43,.66])for(const g of [-1,1])muet(c,PX+g*(PW+27)*Math.pow(1-k,.62),186-180*Math.pow(k,.8),.84,g*(.1+.5*k),g<0?.5:.36)};
function porteSol(c){sol(c,404,(x,y)=>.27+.36*Math.pow(Math.max(0,1-Math.abs(x-PX)/(150+(y-404)*2.200)),1.200)*(1-(y-404)/210)+.2*Math.pow(Math.max(0,1-Math.abs(x-60)/440),1.500),15);sceau(c,PX-20,468,236,1);
  /* balustrade du parvis, au-dessus du village */B6.balustre(c,-AI,384,412,46,x=>.34+.16*Math.max(0,1-Math.abs(x-60)/300));for(const x of [-128,22,172,388])B6.pilier(c,x,416,13,56,.42);
  /* trois degrés */for(let i=0;i<3;i++){const w=172+i*22,y=398+i*10;piece(c,`M${PX-w} ${y}L${PX+w} ${y}L${PX+w+8} ${y+10}L${PX-w-8} ${y+10}Z`,.56-.05*i,{r:'pierre',w:3});poly(c,[[PX-w,y],[PX+w,y],[PX+w,y+1.600],[PX-w,y+1.600]],T('etole',.98,.8))}
  /* stalles des trois Doyens, sous leurs gâbles */for(const [x,v] of [[944,.4],[1010,.36],[1076,.32]]){piece(c,`M${x-29} 412L${x-29} 300L${x} 262L${x+29} 300L${x+29} 412Z`,v,{r:'pierre',w:4});piece(c,`M${x-34} 302L${x} 252L${x+34} 302L${x+27} 302L${x} 266L${x-27} 302Z`,v+.16,{r:'pierre',w:2});c.fillStyle=T('ombre',.03);c.fill(B6.ogive(x,384,20,98));c.strokeStyle=T('pierre',v+.3);c.lineWidth=1.600;c.stroke(B6.ogive(x,384,20,98));for(const [w,z] of [[4,.03],[2,.5]]){c.strokeStyle=T('laiton',z);c.lineWidth=w;c.beginPath();c.moveTo(x-5,316);c.lineTo(x-7,303);c.lineTo(x,294);c.lineTo(x+7,303);c.lineTo(x+5,316);c.closePath();c.stroke()}
    piece(c,`M${x-17} 384L${x-15} 340L${x+15} 340L${x+17} 384Z`,v-.12,{r:'corne',w:3});piece(c,`M${x-31} 380L${x+31} 380L${x+33} 418L${x-33} 418Z`,v+.08,{r:'pierre',w:3});for(const X of [x-31,x+31]){piece(c,`M${X-5} 380L${X-4} 292L${X} 276L${X+4} 292L${X+5} 380Z`,v+.1,{r:'pierre',w:1.500})}}
  /* gardiens de pierre de part et d'autre, réverbères */B6.statue(c,462,424,1.220,.5);B6.statue(c,850,424,1.220,.36,{mir:0});B6.reverbere(c,96,420,1.320,.8,1);B6.reverbere(c,906,428,1.360,.7,1);
  /* contrepoids de la porte */B6.lourde(c,[414,-10],[414,196],0,7,.5);poids6(c);
  herbe(c,398,420,9,3);herbe(c,884,424,10,5);herbe(c,250,418,7,9);herbe(c,-60,418,12,19);const r=rn(6);for(let i=0;i<16;i++){const x=-150+r()*1260,y=432+r()*70,z=2+r()*5;if(x>420&&x<880&&y<450)continue;eclat(c,[[x-z,y],[x-z*.4,y-z],[x+z*.6,y-z*.8],[x+z,y]],[x,y-z*.5],.34,{r:'pierre',ref:0,ar:.8})}
  lavis(c,PX,430,330,.34,'190,130,255',.75);lavis(c,20,440,360,.3,'255,190,205',.4);
  /* premier plan */c.fillStyle=lg(c,0,470,0,540,[[0,'rgba(6,4,18,0)'],[1,'rgba(6,4,18,.6)']]);c.fillRect(-AI,470,1300,70);bornes(c,[[-190,552],[-40,546],[120,556]],.24);bornes(c,[[930,556],[1080,546],[1200,552]],.22)}
/* la forme couchée au pied du mur (indice) : sur le côté, dos à nous, la cape d'un Veilleur tirée sur elle, la main ouverte vers le siège resté propre ; rien de renversé */
const forme=c=>{c.save();c.translate(866,446);c.fillStyle='rgba(6,4,14,.55)';c.beginPath();c.ellipse(46,2,58,5.500,0,0,TAU);c.fill();
  /* jambes, bottes */piece(c,'M30 -1Q18 -11 4 -9Q-7 -9 -9 -3Q-8 1 2 1Z',.16,{r:'corne',w:2});piece(c,'M-9 -11L-3 -11L1 1L-12 1Q-13 -5 -9 -11Z',.2,{r:'corne',w:1.500});
  /* bras tendu, main ouverte */piece(c,'M72 -8Q84 -4 92 -4L93 0L74 0Z',.24,{r:'bure',w:1.500});main(c,92,-2,.02,-1,{v:.42,k:.36,f:.55,e:.5,t:0,vie:0});
  /* cape bleue passée, plis depuis l'épaule */const M=K6.P('M10 1Q12 -12 26 -17Q36 -19 46 -14Q56 -24 68 -21Q78 -16 80 -4L78 1Z');c.fillStyle='#1c2340';c.fill(M);c.save();c.clip(M);c.fillStyle='#2f3a63';c.fill(K6.P('M10 -6Q24 -20 46 -13Q58 -25 74 -20L72 -13Q56 -17 47 -7Q28 -13 12 1Z'));for(const L of [[[64,-20],[50,-8],[30,1]],[[68,-19],[60,-6],[50,1]],[[72,-17],[70,-6],[68,1]],[[44,-14],[32,-8],[18,1]]]){ligne(c,L,'rgba(9,11,26,.9)',2.200);ligne(c,L.map(q=>[q[0]-1.500,q[1]-1]),'rgba(120,136,186,.5)',.9)}c.restore();brise(c,[[10,0],[13,-10],[26,-17],[36,-18.500],[46,-14],[56,-22.500],[68,-21]],'rgba(170,184,226,.75)',1.200);
  /* capuche, tournée vers les sièges */{const h=K6.P('M64 -20Q70 -25 79 -23Q89 -20 91 -9Q91 -2 84 0L68 1Q62 -8 64 -20Z');c.fillStyle='#1a2140';c.fill(h);c.save();c.clip(h);c.fillStyle='#34406c';c.fill(K6.P('M64 -21Q74 -27 88 -17L86 -12Q76 -20 66 -12Z'));ligne(c,[[70,-19],[73,-9],[70,1]],'rgba(9,11,26,.9)',2);ligne(c,[[68.500,-19],[71.500,-9],[68.500,1]],'rgba(120,136,186,.5)',.9);c.restore();brise(c,[[64,-20],[71,-23.500],[79,-23],[87,-17]],'rgba(170,184,226,.8)',1.200);c.fillStyle='#07060f';c.beginPath();c.ellipse(87,-7.500,3.400,6,-.2,0,TAU);c.fill();c.fillStyle=T('peau',.4);c.beginPath();c.ellipse(88.200,-6.500,1.700,3.800,-.2,0,TAU);c.fill()}
  /* la chaîne : du mur au poignet ; l'anneau au nom effacé */c.restore();c.strokeStyle=T('fer',.05);c.lineWidth=4.500;c.beginPath();c.arc(884,404,5,0,TAU);c.stroke();c.strokeStyle=T('fer',.6);c.lineWidth=2;c.stroke();chaine(c,[[884,409],[886,440],[900,452],[922,452]],4.200,10,.44);chaine(c,[[930,453],[942,456],[950,451],[956,446]],4.200,5,.44);VH.anneau(c,926,453,8,.04)};
/* le crochet vide où pendait sa lanterne ; le mur en garde la trace */const crochet=c=>{const x=0,y=0;c.save();c.translate(884,306);c.scale(.86,.86);c.save();c.globalAlpha=.5;const g=c.createRadialGradient(x+15,y+34,3,x+15,y+34,24);g.addColorStop(0,T('ombre',.02,.9));g.addColorStop(1,T('ombre',.02,0));c.fillStyle=g;c.fillRect(x-14,y+4,60,60);c.restore();c.fillStyle=T('pierre',.52,.5);c.fill(K6.P(`M${x+8} ${y+46}L${x+9} ${y+22}L${x+15} ${y+12}L${x+21} ${y+22}L${x+22} ${y+46}Z`));piece(c,`M${x-4} ${y-12}L${x+3} ${y-12}L${x+3} ${y+12}L${x-4} ${y+12}Z`,.4,{r:'fer',w:1.500});for(const [w,z,d] of [[4.600,.03,0],[2.400,.5,0],[.9,.95,-.8]]){c.strokeStyle=T('fer',z);c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y-6+d);c.lineTo(x+11,y-7+d);c.quadraticCurveTo(x+19,y-6+d,18.500+x,y+2+d);c.quadraticCurveTo(x+17,y+9+d,x+11,y+5+d);c.stroke()}c.restore()};
/* poussière et toiles sur deux des trois sièges : seul le plus proche de la porte sert encore */const poudre=c=>{for(const x of [1010,1076]){const r=rn(x);poly(c,[[x-31,379],[x-22,376],[x-6,377.500],[x+9,375],[x+24,377],[x+31,379.500],[x+31,382],[x-31,382]],T('lin',.72,.85));for(let i=0;i<26;i++){c.fillStyle=T('lin',.6+.3*r(),.55);c.fillRect(x-31+r()*62,383+r()*r()*30,1+r()*2.200,1)}c.fillStyle=lg(c,0,340,0,384,[[0,T('lin',.6,0)],[1,T('lin',.6,.34)]]);c.fillRect(x-17,340,34,40);
  /* toile, dans l'angle de l'ogive */c.strokeStyle=T('lin',.9,.5);c.lineWidth=.8;const o=[x-19,322],Z=[[x-19,350],[x-8,346],[x+2,334],[x+4,318],[x-6,300]];for(const z of Z){c.beginPath();c.moveTo(...o);c.lineTo(...z);c.stroke()}for(const k of [.35,.6,.85])for(let i=0;i<Z.length-1;i++){const a=[lp(o[0],Z[i][0],k),lp(o[1],Z[i][1],k)],b=[lp(o[0],Z[i+1][0],k),lp(o[1],Z[i+1][1],k)];c.beginPath();c.moveTo(...a);c.quadraticCurveTo(lp((a[0]+b[0])/2,o[0],.22),lp((a[1]+b[1])/2,o[1],.22),...b);c.stroke()}}
  /* le siège qui sert : pierre polie, coussin */piece(c,'M922 380Q924 373 944 373Q964 373 966 380Q944 384 922 380Z',.46,{r:'etole',w:1.800})};
const vols=(c,t,x,y,n,s)=>{for(let i=0;i<n;i++){const a=t*(.16+.02*i)+i*1.700,X=x+Math.cos(a)*(90+i*16)*s,Y=y+Math.sin(a)*24*s+i*7,b=Math.sin(t*7+i*2)*4*s,z=6*s*(1+.2*Math.sin(a));c.strokeStyle='rgba(18,12,40,.9)';c.lineWidth=2*s;c.lineCap='round';c.beginPath();c.moveTo(X-z,Y-b);c.quadraticCurveTo(X-z*.3,Y-b*.6-1,X,Y);c.quadraticCurveTo(X+z*.3,Y-b*.6-1,X+z,Y-b);c.stroke()}};
const pulse=t=>.55+.45*Math.pow(.5+.5*Math.sin(t*1.300),1.500);
function porte(c,t,o){o=o||{};const p=o.pu==null?pulse(t):o.pu;met(c,Q.fond6);brume(c,372,46,.16,t*9,'210,160,200',3);met(c,Q.mur6);
  /* la lumière derrière : fente du milieu, joints des planches, bas de porte */c.save();c.globalCompositeOperation='screen';lueur(c,PX,250,250,.34*p);lueur(c,PX,404,190,.55*p);c.restore();
  const fe=(x,y0,y1,w,a)=>{c.fillStyle=T('lum',.45,.5*a);c.fillRect(x-w,y0,w*2,y1-y0);c.fillStyle=T('lum',.82,a);c.fillRect(x-w*.36,y0,w*.72,y1-y0)};fe(PX,34,243,3.400,p);fe(PX,306,398,3.400,p);for(const [x,a,b] of [[603,130,196],[628,232,250],[706,130,250],[731,228,256],[603,300,320],[706,345,396],[628,346,398]])fe(x,a,b,1.300,p*.75);
  c.fillStyle=T('lum',.7,p);c.fillRect(PX-PW,395,PW*2,3);met(c,Q.frise6);
  /* rais couchés sur le sol */met(c,Q.sol6);c.save();c.globalCompositeOperation='screen';c.globalAlpha*=Math.min(1,p*1.15);c.drawImage(Q.rais6,355,404,600,136);c.restore();
  met(c,Q.siege6);banniere(c,462,118,38,104,t,.54,0);banniere(c,852,118,38,104,t,.4,1.400);
  /* fumées du village */CH.forEach(([x,y],s)=>{for(let i=0;i<9;i++){const u=((t*.07+i/9+s*.3)%1);LB.da.glow(c,x+Math.sin(u*5+s+t*.3)*8*u+u*26,y-u*90,5+u*20,'225,185,220',.34*Math.sin(Math.PI*u))}});
  /* oiseaux de nuit, au loin */vols(c,t,170,170,5,1);
  brume(c,430,30,.13,-t*12,'170,130,220',9)}
piece5('rais6',()=>rais6(PX));piece5('fond6',()=>plein(c=>porteFond(c,1)));piece5('mur6',()=>plein(porteMur));piece5('sol6',()=>plein(porteSol));piece5('frise6',()=>plein(friseV));piece5('siege6',()=>plein(c=>{crochet(c);poudre(c);forme(c)}));
return{lavis,porte,ciel,rocher,herbe,plein,AI}})();
const {T,cl,lp,rn,lg,poly,brise,lueur,B}=K6,{AI,plein}=D6;
/* au bout des terres : le rempart court d'un bord du monde à l'autre, la tour est plantée dedans, le village à son pied */
const TX=640,TY=372,ML=[236,128],MA=[],CHM=[];
function loin(c){D6.ciel(c,[[0,'#0f0f31'],[.4,'#322866'],[.75,'#8a5a9c'],[1,'#ecb0b4']],{h:420,et:140,s:7});LB.vol.lune(c,ML[0],ML[1],86,['#fbeaee','#e8cbdc','#b998c9','#73599c'],9);
  for(const q of [[60,206,380,52,11],[400,110,300,40,13],[900,170,360,54,17],[330,258,460,44,19],[1040,250,300,40,29]])LB.da.banc(c,...q,'#4f3d7c','#f2bcc8','#372c62',ML);
  /* l'inconnu, derrière : une lueur violette monte */{const g=c.createRadialGradient(TX+20,290,20,TX+20,290,430);g.addColorStop(0,'rgba(160,100,250,.42)');g.addColorStop(1,'rgba(160,100,250,0)');c.fillStyle=g;c.fillRect(-AI,0,1300,440)}
  c.fillStyle=lg(c,0,250,0,390,[[0,'rgba(234,168,192,0)'],[1,'rgba(234,168,192,.55)']]);c.fillRect(-AI,250,1300,140);
  /* la pente, le rempart, la tour : un seul lieu, un seul horizon (shared/js/33-bati.js) */B6.REP.loin=LB.vol.terres6(c,TX,TY+4,.98,{k:.35,R:{...K6.R,toit:B6.TOIT}})}
/* le chemin du village : du bas du cadre à la porte, d'un seul trait ; il s'étroitit et se perd dans l'air en s'éloignant */
const RTE=y=>{const u=cl((y-378)/167);return[616-70*Math.sin(u*Math.PI*.95)*Math.pow(u,.6)-14*u,4.5+27*Math.pow(u,1.25)]};
function route6(c){const r=rn(23);let y=378,j=0;while(y<548){const h=2.6+(y-378)*.052,[x0,w0]=RTE(y),[x1,w1]=RTE(y+h),n=3+(j%2),v=.4+.1*cl((470-y)/90);for(let i=0;i<n;i++){const a=2*i/n-1,b=2*(i+1)/n-1,e0=i===0?-(r()*.2):0,e1=i===n-1?r()*.2:0,z=v+(r()-.5)*.07;poly(c,[[x0+w0*(a+e0)+.5,y+.4],[x0+w0*(b+e1)-.5,y+.4],[x1+w1*(b+e1)-.5,y+h-.5],[x1+w1*(a+e0)+.5,y+h-.5]],T('pierre',z));if(y>430)poly(c,[[x0+w0*(a+e0)+.5,y+.4],[x0+w0*(b+e1)-.5,y+.4],[x0+w0*(b+e1)-.5,y+1.3],[x0+w0*(a+e0)+.5,y+1.3]],T('pierre',z+.12,.6))}y+=h;j++}}
function loinAv(c,arr){route6(c);
  /* maisons en terrasses, plus grandes vers nous ; aucune sur le chemin, aucune dans sa voisine */const r=rn(5),hors=(x,w,y)=>{let g=1,d=1;for(let k=0;k<5;k++){/* son toit non plus ne cache pas le chemin */const [X,q]=RTE(Math.max(384,y-w*.2*k));if(x+w*1.12>X-q-3)g=0;if(x-w*.12<X+q+3)d=0}return g||d};MA.length=0;CHM.length=0;
  for(const [y,w,n,x0,p] of [[397,34,24,-120,52],[420,42,21,-140,60],[450,53,17,-160,75],[490,68,14,-160,92]])for(let i=0,fin=-1e3;i<n;i++){const x=Math.max(fin,x0+i*p+(r()-.5)*p*.4),W_=w*(.85+r()*.35),Y=y+(r()-.5)*6;if(!hors(x,W_,Y)||x>1090)continue;fin=x+W_*1.2+2;if(r()<.16){B6.cypres(c,x+W_*.5,Y,W_*1.500,.14);continue}{const cache=q=>q[0]>x-3&&q[0]<x+W_*1.1&&q[1]>Y-W_*.86&&q[1]<Y+2;for(const L of [MA,CHM])for(let j=L.length-1;j>=0;j--)if(cache(L[j]))L.splice(j,1)/* une maison devant cache les fenêtres et la fumée de celles de derrière */}const f=LB.vol.maison6(c,x,Y,W_,W_*.52,i*7+y,.34-.0009*(y-394),{R:K6.R,arr,d:x+W_/2<TX-60?1:-1});if(r()<.78)MA.push([...f[r()<.5?0:1],r()]);if(r()<.3)CHM.push(f.ch)}
  D6.lavis(c,ML[0],440,520,.3,'255,190,205',.4);c.fillStyle=lg(c,0,490,0,545,[[0,'rgba(8,5,22,0)'],[1,'rgba(8,5,22,.8)']]);c.fillRect(-AI,490,1300,60);for(const q of [[-90,560,190,110,7,.16],[1050,562,200,110,9,.16]])D6.rocher(c,...q);D6.herbe(c,90,520,14,3);D6.herbe(c,880,526,12,8)}
/* lumière de la tour : la chambre luit et baigne le rempart ; k 0 à 1 ; r repère : x, y du pied, s */
const phare=(c,t,k,o)=>LB.vol.phare6(c,B6.REP[o&&o.lieu||'loin'],k,K6.R.lum,lueur);
/* le Doyen à sa fenêtre : tête chauve penchée, longue barbe, dos voûté, l'avant-bras sur l'appui. La lampe est derrière lui : elle mord le crâne et le dos, la barbe en garde un reste */
const DOYEN={corps:new Path2D('M36 101Q40 70 33 54Q27 41 12 36Q9 32 9 25Q11 8 -4 3Q-18 1 -20 14L-22 20L-27 27L-22 29Q-25 34 -23 43L-23 60Q-27 78 -25 101Z'),
  barbe:new Path2D('M-21 29Q-25 38 -22 50Q-20 64 -13 72Q-7 60 -6 46Q-4 36 -7 30Q-14 33 -21 29Z'),dos:new Path2D('M35 92Q39 68 32 54Q26 42 12 36Q9 32 9 25Q11 8 -4 3Q-14 1 -19 10')},
 doyen=(c,k)=>{const U=(v,a)=>LB.vol.css(LB.vol.ramp(K6.R.lum,v),a),g=c.createLinearGradient(0,0,0,100);g.addColorStop(0,'#2b1558');g.addColorStop(1,'#170a30');c.fillStyle=g;c.fill(DOYEN.corps);{const b=c.createLinearGradient(-22,30,-4,66);b.addColorStop(0,U(.16));b.addColorStop(1,U(.36));c.fillStyle=b;c.fill(DOYEN.barbe);c.strokeStyle='#1c0d3c';c.lineWidth=1.3;for(const d of ['M-18 34Q-20 50 -14 66','M-13 34Q-14 50 -11 62'])c.stroke(new Path2D(d))}c.save();c.clip(DOYEN.corps);c.lineCap='round';c.strokeStyle='#120726';c.lineWidth=2.4;for(const d of ['M14 44Q4 62 8 101','M26 52Q20 76 22 101'])c.stroke(new Path2D(d));
  for(const [l,v,a] of [[20,.32,.3],[8,.5,.4],[2.6,.82,.75]]){c.strokeStyle=U(v,a*k);c.lineWidth=l;c.stroke(DOYEN.dos)}c.restore()};
piece5('loin6',()=>plein(loin));piece5('pres6',()=>plein(c=>loinAv(c,0)));
/* la tour au loin, k sa lumière ; le Doyen dans la baie du milieu de la chambre */
function tour(c,t,k){c.drawImage(Q.loin6,-AI,0,W+2*AI,H);phare(c,t,k);
  LB.vol.auJour(c,B6.REP.loin,3,24,3.4,c=>doyen(c,cl(.4+.6*k)));c.drawImage(Q.pres6,-AI,0,W+2*AI,H)}
return{tour,porte:D6.porte,pieces:{tour:['loin6','pres6'],porte:['fond6','mur6','frise6','sol6','siege6','rais6']}}})();
