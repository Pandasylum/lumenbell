/* ---------- LUX : la lumière et la matière du spectacle, communes aux scènes, au Grand Blanc et aux films (planche docs/planches/c4-spectacle.html, décision docs/decisions/2026-12-24-c4-spectacle.md) ----------
   eclaire : un dessin mis à contre-jour (ombre, liseré du côté de la source, chaleur de la lanterne) ; nuit : le noir, percé de lumières ; gerbe : la mer de feuillets qui éclate ; vol : ce qui passe tout près de l'objectif. */
const LUX=(()=>{const TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},lp=(a,b,u)=>a+(b-a)*u,S01=(t,a,d)=>cl((t-a)/d),H=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)};
/* courbe par points [instant, valeur, allure] : a accélère, d freine, l droite, rien : doux */
const pis=L=>t=>{if(t<=L[0][0])return L[0][1];const n=L.length;if(t>=L[n-1][0])return L[n-1][1];let i=1;while(L[i][0]<t)i++;const a=L[i-1],b=L[i],m=b[2];let u=(t-a[0])/(b[0]-a[0]);u=m==='a'?u*u:m==='d'?1-(1-u)*(1-u):m==='l'?u:u*u*(3-2*u);return a[1]+(b[1]-a[1])*u};
/* quatre toiles de travail à la taille de l'écran, ailes comprises (LB.ailes), rendues dès que plus personne ne s'en sert (LB.mem, usage de passage) ; la nuit, toute en dégradés, se peint au quart */
let LC=[];LB.mem.set('lumiere4',{uses:[],free(){LC.forEach(LB.mem.zero);LC=[]}});
const ail=c=>c.canvas.id==='c'?(LB.ailes.E||0)*c.canvas.width/960:0,mat=c=>{const M=c.getTransform();M.e+=ail(c);return M};
const toile=(i,c,q)=>{LB.mem.use('lumiere4');const o=LC[i]||(LC[i]=LB.mem.watch(document.createElement('canvas'))),w=Math.ceil(LB.ailes.rw(c.canvas)/(q||1)),h=Math.ceil(c.canvas.height/(q||1));if(o.width!==w||o.height!==h){o.width=w;o.height=h}const x=o.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;return x};
/* pose d'une toile, pixel pour pixel ; R : la zone utile */
const pose=(c,A,al,R)=>{c.save();const g=c.globalAlpha;LB.ailes.raw(c);c.globalAlpha=g*al;c.drawImage(A,R[0],R[1],R[2],R[3],R[0],R[1],R[2],R[3]);c.restore()};
/* la zone z [x0, y0, x1, y1] du dessin, en pixels de la toile ; sans zone, tout l'écran */
const zone=(M,z,w,h)=>{if(!z)return[0,0,w,h];let a=w,b=h,e=0,f=0;for(const [x,y] of [[z[0],z[1]],[z[2],z[1]],[z[0],z[3]],[z[2],z[3]]]){const X=M.a*x+M.c*y+M.e,Y=M.b*x+M.d*y+M.f;a=Math.min(a,X);b=Math.min(b,Y);e=Math.max(e,X);f=Math.max(f,Y)}a=Math.max(0,Math.floor(a));b=Math.max(0,Math.floor(b));return[a,b,Math.min(w,Math.ceil(e))-a,Math.min(h,Math.ceil(f))-b]};
/* o : om ombre 0-1, col sa couleur, src [x,y] la source, re liseré 0-1, w sa largeur, rc sa couleur, ch [x,y,rayon,force] lanterne, tr [x,y,rayon] trou dans l'ombre, al opacité, z zone du dessin [x0,y0,x1,y1] */
function eclaire(c,f,o){if((o.om||0)<.01&&(o.re||0)<.01&&!(o.ch&&o.ch[3]>.01))return f(c);const M=mat(c),a=toile(0,c),A=a.canvas,W0=A.width,H0=A.height,z=Math.hypot(M.a,M.b),R=zone(M,o.z,W0,H0);if(R[2]<2||R[3]<2)return f(c);
  const borne=(x,q=R)=>{x.save();x.beginPath();x.rect(...q);x.clip();x.clearRect(...q)},copie=(x,I,dx,dy,q=R)=>x.drawImage(I,q[0],q[1],q[2],q[3],q[0]+(dx||0),q[1]+(dy||0),q[2],q[3]);
  borne(a);a.save();a.setTransform(M);const rendu=f(a);a.restore();a.setTransform(1,0,0,1,0,0);let b=null;
  if(o.re>.01){b=toile(1,c);borne(b);copie(b,A);b.globalCompositeOperation='source-in';b.fillStyle=o.rc||'#eaf6f2';b.fillRect(...R);const s=new DOMPoint(...o.src).matrixTransform(M),q=new DOMPoint(...(o.au||[480,270])).matrixTransform(M),l=Math.hypot(s.x-q.x,s.y-q.y)||1,w=(o.w||2.6)*z;b.globalCompositeOperation='destination-out';copie(b,A,-(s.x-q.x)/l*w,-(s.y-q.y)/l*w)}
  a.globalCompositeOperation='source-atop';if(o.om>.01){a.globalAlpha=o.om;a.fillStyle=o.col||'#040b22';if(o.tr){const p=new DOMPoint(o.tr[0],o.tr[1]).matrixTransform(M),r=o.tr[2]*z,g=a.createRadialGradient(p.x,p.y,r*.35,p.x,p.y,r);g.addColorStop(0,'rgba(4,11,34,0)');g.addColorStop(1,'rgba(4,11,34,1)');a.fillStyle=g}a.fillRect(...R);a.globalAlpha=1}
  /* la flamme le découvre : sa couleur revient, et un liseré chaud du côté de la lanterne */
  if(o.ch&&o.ch[3]>.01){const p=new DOMPoint(o.ch[0],o.ch[1]).matrixTransform(M),r=o.ch[2]*z,k=o.ch[3],x0=Math.max(R[0],Math.floor(p.x-r)),y0=Math.max(R[1],Math.floor(p.y-r)),Q=[x0,y0,Math.min(R[0]+R[2],Math.ceil(p.x+r))-x0,Math.min(R[1]+R[3],Math.ceil(p.y+r))-y0];   /* rien ne change au-delà de son rayon */
    if(Q[2]>1&&Q[3]>1){const d=toile(3,c),deg=(al,q)=>{const g=d.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,'rgba('+q+','+al+')');g.addColorStop(.45,'rgba('+q+','+al*.5+')');g.addColorStop(1,'rgba('+q+',0)');return g};
    borne(d,Q);copie(d,A,0,0,Q);d.globalCompositeOperation='source-in';d.fillStyle=deg(.9*k,'255,150,62');d.fillRect(...Q);a.globalCompositeOperation='overlay';copie(a,d.canvas,0,0,Q);a.globalCompositeOperation='source-atop';
    d.globalCompositeOperation='source-over';d.clearRect(...Q);copie(d,A,0,0,Q);d.globalCompositeOperation='source-in';d.fillStyle=deg(1,'255,206,130');d.fillRect(...Q);d.globalCompositeOperation='destination-out';copie(d,A,3.4*z,-.8*z,Q);a.globalAlpha=Math.min(1,k);copie(a,d.canvas,0,0,Q);a.globalAlpha=1;d.restore()}}
  if(b){a.globalAlpha=Math.min(1,o.re);copie(a,b.canvas);a.globalAlpha=1;b.restore()}
  a.restore();pose(c,A,o.al==null?1:o.al,R);return rendu}
/* la nuit, percée de lumières [x, y, rayon, force] ; vig : la vignette du plan, posée deux fois dans la même toile (une seule copie d'écran) */
function nuit(c,n,L,col,vig){if(n<.01&&!vig)return;const M=mat(c),q=4,z=Math.hypot(M.a,M.b)/q,o=toile(2,c,q),A=o.canvas,nn=Math.min(1,n);if(vig){o.clearRect(0,0,A.width,A.height);o.globalAlpha=nn}o.fillStyle=col||'#030817';o.fillRect(0,0,A.width,A.height);o.globalAlpha=1;o.globalCompositeOperation='destination-out';for(const [x,y,r,k] of L||[]){if(!(r>1)||!(k>0))continue;const p=new DOMPoint(x,y).matrixTransform(M),X=p.x/q,Y=p.y/q,R=r*z,g=o.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,'rgba(0,0,0,'+cl(k)+')');g.addColorStop(.35,'rgba(0,0,0,'+cl(k)*.8+')');g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.fillRect(X-R,Y-R,2*R,2*R)}
  if(vig){o.globalCompositeOperation='source-over';for(let i=0;i<2;i++)o.drawImage(vig,0,0,A.width,A.height)}c.save();LB.ailes.raw(c);c.globalAlpha=vig?1:nn;c.drawImage(A,0,0,A.width*q,A.height*q);c.restore()}
/* lumière douce ; rayons qui partent d'un point */
const lueur=(c,x,y,r,a,rgb)=>{if(a<=.005||r<1)return;const q=rgb||'255,206,132',g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+q+','+cl(a)+')');g.addColorStop(.3,'rgba('+q+','+cl(a)*.42+')');g.addColorStop(1,'rgba('+q+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
const rayons=(...p)=>LB.matiere.gerbes(...p);
const flash=(c,a,col)=>{if(a<=.005)return;c.save();LB.ailes.raw(c);c.globalAlpha=cl(a*LB.access.voile());c.fillStyle=col||'#eef6f4';c.fillRect(0,0,LB.ailes.rw(c.canvas),c.canvas.height);c.restore()};
/* secousses : [instant, force, durée] ; caméra : pistes z, x, y, bornée au décor */
const secoue=(T,L)=>{let s=0;if(LB.motion.reduced()||!LB.access.get('shake'))return[0,0];for(const [a,k,d] of L){const e=T-a;if(e>=0&&e<(d||.6))s=Math.max(s,k*Math.pow(1-e/(d||.6),2))}return[Math.sin(T*91)*s,Math.cos(T*73)*s*.62]};
const cadre=(c,z,x,y,roul)=>{if(LB.motion.reduced()){z=1;roul=0}const si=Math.abs(Math.sin(roul||0));if(si>0)z=Math.max(z,1+si*1.8);const w=(480+270*si)/z,h=(270+480*si)/z;c.translate(480,270);if(roul)c.rotate(roul);c.scale(z,z);c.translate(-Math.max(w,Math.min(960-w,x)),-Math.max(h,Math.min(540-h,y)))};
/* le premier plan suit la caméra, plus vite que le décor : le décor note son cadre, le premier plan le reprend en l'amplifiant */
const PROCHE=1.5;let PM=null;
const note=c=>{const k=c.canvas.width/960;PM=new DOMMatrix([1/k,0,0,1/k,0,0]).multiply(c.getTransform())};
const premier=(c,f)=>{const M=PM;if(!M)return f();const z=Math.hypot(M.a,M.b),r=Math.atan2(M.b,M.a),p=new DOMPoint(480,270).matrixTransform(M.inverse()),Z=1+(z-1)*PROCHE,k=c.canvas.width/960,dx=(p.x-480)*(z>1.02?1:PROCHE),y=p.y>270?Math.min(p.y,540-270/Z):p.y;
  c.save();c.setTransform(k,0,0,k,0,0);c.translate(480,270);if(Math.abs(r)>1e-4)c.rotate(r);c.scale(Z,Z);c.translate(-480-dx,-y);f();c.restore()};
/* flocons tout près de l'objectif : grands, flous, en travées */
const objectif=(c,t,a,vx,vy,n)=>{if(a<=.01)return;c.save();c.setTransform(c.canvas.width/960,0,0,c.canvas.width/960,0,0);for(let i=0;i<(n||26);i++){const z=1+3*H(i,1),x=((H(i,2)*1300+vx*z*t)%1300+1300)%1300-170,y=((H(i,3)*700+vy*z*t)%700+700)%700-80,l=Math.hypot(vx,vy)*z*.035,an=Math.atan2(vy,vx);c.globalAlpha=a*(.2+.32*H(i,4));c.fillStyle='#f4fbf8';c.save();c.translate(x,y);c.rotate(an);c.beginPath();c.ellipse(0,0,3.4*z+l,2.5*z,0,0,TAU);c.fill();c.restore()}c.restore()};
return{note,premier,objectif,TAU,cl,ez,lp,S01,H,pis,eclaire,nuit,lueur,rayons,flash,secoue,cadre}})();
