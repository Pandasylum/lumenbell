/* ================= La lumière et l'air fendu (LB.matiere, suite) =================
   rayon : un faisceau sans bord, de sa source à ce qu'il éclaire ; clarte : la lumière qui coule sur une courbe (le dôme) ; tache : la lumière posée au sol ;
   taille : ce que laisse une arme qui fend l'air ; cri : une onde de voix qui avance ; dard : une pointe de lumière dressée. Bords fondus, filets qui courent, jamais un aplat découpé. */
Object.assign(LB.matiere.R,{claire:['#07303c','#146a7c','#3fa9bd','#8fe0ea','#d3f8fb','#ffffff'],voix:['#150630','#37197a','#6f45c8','#a68af2','#dcceff','#fbf7ff']});
Object.assign(LB.matiere,(()=>{const {T,H,cl,lp,nuage,grains,courant,plein,fus}=LB.matiere,PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos;
/* cuit une fois par teinte, par ouverture (r, source sur bout, en sixièmes) et par fin (perdu : il s'éteint en route) */
const FA={},cuit=(n,r,perdu)=>{const K=(typeof n==='string'?n:n.join())+r+(perdu?'p':'');return FA[K]||(FA[K]=LB.cacheLayer(128,64,c=>{for(let i=0;i<64;i++){const u=(i+.5)/64,h=31*lp(r/6,1,u),m=(perdu?Math.pow(1-u,1.2):1-.5*u)*Math.min(1,u*12+.3),g=c.createLinearGradient(0,32-h,0,32+h);
  for(let k=0;k<=12;k++){const v=Math.abs(k/6-1),p=Math.pow(1-v*v,1.7);g.addColorStop(k/12,T(n,.42+.56*p,m*p*.94))}c.fillStyle=g;c.fillRect(i*2,32-h,2,2*h)}},{k:1}))};
/* A source, B bout, w0 et w1 demi-largeurs, al force, t horloge, n teinte ; o = {perdu, nl lames, ng poussières} */
const rayon=(c,A,B,w0,w1,al,t,n,o)=>{o=o||{};n=n||'claire';const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy);if(al<=.01||l<4)return;const W=Math.max(w1,1)*1.14,nl=o.nl==null?6:o.nl,ng=o.ng==null?14:o.ng;c.save();c.globalAlpha*=al*(1+.04*sin(t*31));c.translate(A[0],A[1]);c.rotate(Math.atan2(dy,dx));
  c.drawImage(cuit(n,Math.max(1,Math.min(6,Math.round(w0/w1*6))),o.perdu),0,-W*32/31,l,W*64/31);
  /* les lames qui glissent dedans, chacune à son allure, éteintes aux deux bouts */
  for(let i=0;i<nl;i++){const s=.74*sin(t*(.5+.5*H(i,601))+i*2.4),e=.05+.09*H(i,602),u0=.04+.2*H(i,603),u1=.7+.28*H(i,604),y=(u,q)=>lp(w0,w1,u)*(s+e*q);c.fillStyle=T(n,i%3?1:.6,(i%3?.3:.24)*(1-.6*Math.abs(s)));c.beginPath();c.moveTo(l*u0,y(u0,0));c.lineTo(l*(u0+u1)/2,y((u0+u1)/2,1));c.lineTo(l*u1,y(u1,.2));c.lineTo(l*(u0+u1)/2,y((u0+u1)/2,-1));c.closePath();c.fill()}
  c.fillStyle=T(n,1,.9);c.beginPath();for(let i=0;i<ng;i++){const u=(H(i,605)+t*(.1+.12*H(i,606)))%1,v=(H(i,607)*2-1)*.82,x=l*u,y=lp(w0,w1,u)*v+sin(t*2+i)*3,r=(.5+1.2*H(i,608))*sin(PI*u);c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)}c.fill();c.restore()};
/* la lumière posée : plus vive au milieu, sans contour */
const tache=(c,x,y,w,h,al,n)=>{if(al<=0||w<2)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.scale(1,h/w);const g=c.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,T(n||'claire',.98,.92));g.addColorStop(.35,T(n||'claire',.84,.6));g.addColorStop(.7,T(n||'claire',.6,.22));g.addColorStop(1,T(n||'claire',.5,0));c.fillStyle=g;c.fillRect(-w,-w,2*w,2*w);c.restore()};
/* la lumière qui coule : P comme courant */
const clarte=(c,P,t,n,o)=>{o=o||{};n=n||'claire';const F=courant(c,P,t,o.f||430);if(!F)return false;const {tot,e0}=F,m=Math.max(4,Math.min(16,Math.round(tot/(e0*1.6)+4))),L=[Math.min(e0*2,tot*.3),Math.min(e0*3,tot*.4)],pel=(k,sd,v,al,r,h0,e)=>F.pelure(Math.round(m*k),sd,T(n,v,al),r,{h0,e,l:L,sens:1,moitie:o.libre?1:0,fuit:1});
  if(!LB.lowMem){const B=[],q=Math.min(14,Math.ceil(tot/(e0*1.5))+2);for(let i=0;i<q;i++){const p=F.pt(((i+.5)/q+t*.12)%1*tot);B.push([p[0]+p[2]*p[4]*.3,p[1]+p[3]*p[4]*.3,p[4]*1.3+2])}nuage(c,n,B,o.libre?.4:.5,o.libre?.3:.5)}
  pel(1,611,.42,.55,.3,.5,[.3,.6]);F.bande(F.bord(.62,1),F.bord(-.9,5),T(n,.6,.55));pel(1,621,.66,.7,.24,.2,[.3,.6]);F.bande(F.bord(.2,2),F.bord(-.86,6),T(n,.78,.6));if(o.libre){F.brin(.3,.3,0,.14,T(n,.62,.85),1);F.brin(-.28,.3,2.2,.18,T(n,.8,.85),1);F.brin(0,.18,4,.16,T(n,1,.95),1)}else{F.brin(.1,.3,0,.12,T(n,.88,.8),1);F.brin(-.3,.24,2.2,.2,T(n,.96,.9),1);F.brin(-.55,.16,4,.12,T(n,1,.95),1)}
  for(let i=0;i<m;i++){const l=L[0]+L[1]*H(i,631);F.fil(F.file(i,632,l,1.2+.4*H(i,633)),l,-.7+1.7*H(i,634),.14,i*2,Math.max(.6,e0*(.015+.03*H(i,635))),T(n,i%3?1:.25,i%3?.8:.45))}
  const G=[];for(let i=0;i<m*2;i++){const l=F.file(i,641,0,1.3+.5*H(i,642)),p=F.pt(l),v=((t*1.7+H(i,643))%1);G.push([p[0]+p[2]*p[4]*(.8+1.5*v),p[1]+p[3]*p[4]*(.8+1.5*v),(1+2.2*H(i,644))*(1-v),i+t*8])}grains(c,n,G,.95,.9);return true};
/* une lame prise entre z-h et z+h le long de pt(u, z), de a à b */
const lame=(c,pt,a,b,z,h,col,N)=>{const A=[],B=[];for(let j=0;j<=N;j++){const u=lp(a,b,j/N),q=typeof z==='function'?z(u):z,e=h*fus(j/N);A.push(pt(u,q-e));B.unshift(pt(u,q+e))}c.fillStyle=col;c.beginPath();A.concat(B).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
/* l'arme fend l'air : pt(u, z) rend un point, u de la queue (0) à l'arme (1), z du tranchant (0) vers la poignée (1) ; f force. Le tranchant est net et clair, le reste se défait en filets */
const taille=(c,pt,t,f,n,o)=>{o=o||{};if(f<=.02)return;const pr=o.prof||.34,ga=c.globalAlpha,p0=pt(1,0),p1=pt(1,pr),e=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);c.save();
  if(!LB.lowMem){const B=[];for(let i=0;i<11;i++){const u=.12+.86*(i+.5)/11,p=pt(u,pr*.42*u);B.push([p[0],p[1],e*(.2+.42*u)])}c.globalAlpha=ga*f;nuage(c,n,B,.42,.34)}
  const m=o.m||17;for(let i=0;i<m;i++){const v=(i+H(i,651)*.8)/m,z=pr*Math.pow(v,1.5),b=1-.28*v*H(i,652)-.02,a=Math.max(0,b-(.3+.6*H(i,653))*(1-.35*v)),h=pr*(.012+.045*H(i,654)*(1-.4*v));c.globalAlpha=ga*f*(.75-.5*v);lame(c,pt,a,b,u=>z+pr*.05*sin(u*7+i*2+t*9),h,T(n,i%4===3?.18:.55+.4*(1-v)*H(i,655)+.05),12)}
  c.globalAlpha=ga*f;lame(c,pt,.1,1,pr*.03,pr*.085,T(n,.7,.55),18);lame(c,pt,.3,1,pr*.01,pr*.045,T(n,.92,.9),18);lame(c,pt,.55,1,0,pr*.02,T(n,1),14);
  const G=[];for(let i=0;i<14;i++){const u=(H(i,656)+t*2.2)%1,p=pt(u,pr*(H(i,657)*.9-.1));G.push([p[0],p[1],(1+2*H(i,658))*u,i+t*7])}grains(c,n,G,.9,.85*f);c.restore()};
/* une onde de voix : un arc qui avance selon a, rayon r, creux av, épaisseur ep ; elle tremble, son front est vif et ses bouts se perdent en filets */
const cri=(c,x,y,a,r,av,ep,t,n,k)=>{if(ep<.5||r<3)return;k=k||0;const C=cos(a),S=sin(a),pt=(u,z)=>{const q=(u-.5)*2.5,j=1+.018*sin(t*44+q*9+k)+.012*sin(t*61-q*15),X=(cos(q)*av*2.4-av*1.4-z*ep)*j,Y=sin(q)*r*1.04*j;return[x+C*X-S*Y,y+S*X+C*Y]},ga=c.globalAlpha;c.save();
  {const B=[];for(let i=0;i<7;i++){const u=.14+.12*i,p=pt(u,.7);B.push([p[0],p[1],ep*(.7+.9*sin(PI*u))])}nuage(c,n,B,.36,.5)}
  for(let i=0;i<8;i++){const v=i/8,L=.95-.6*v*H(i,661+k),s=(1-L)*(.15+.7*H(i,662+k)),z=.1+1.75*v;c.globalAlpha=ga*(.85-.65*v);lame(c,pt,s,s+L,u=>z*(.5+.5*sin(PI*u))+.1*sin(u*13+i*3+t*17),.05+.13*H(i,663+k)*(1-.5*v),T(n,i%3===1?.28:.55+.3*(1-v)),16)}
  c.globalAlpha=ga;lame(c,pt,.06,.94,.03,.2,T(n,.7,.8),18);lame(c,pt,.16,.84,-.02,.09,T(n,1,.95),16);c.restore()};
/* un dard de lumière qui monte du sol : il part large et vif, se perd en pointe ; dx son penchant */
const dard=(c,x,y,h,w,dx,t,n,s)=>{if(h<4)return;n=n||'or';const P=[],Q=[];for(let i=0;i<=8;i++){const u=i/8,b=sin(u*5-t*14+s*2)*w*.18*u;P.push([x+dx*u*u+b,y-h*u]);Q.push([x+dx*u*u*.8+b*.5,y-h*.72*u])}const f=u=>Math.pow(1-u,.8)*Math.min(1,.7+u*3);nuage(c,n,[[x,y-h*.12,w*1.7],[x+dx*.1,y-h*.34,w*1.1]],.5,.5);plein(c,P,w,T(n,.45,.55),f);plein(c,P,w*.62,T(n,.66,.8),f);plein(c,Q,w*.34,T(n,.9,.95),f)};
/* la lueur d'un choc ou d'un cri : elle part d'où il a lieu et s'éteint avant les bords, jamais un voile égal sur tout l'écran */
const lueur=(c,x,y,r,rgb,a)=>{a=cl(a);if(a<=.005)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${cl(a*1.7)})`);g.addColorStop(.3,`rgba(${rgb},${a*.85})`);g.addColorStop(.65,`rgba(${rgb},${a*.3})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
return{lueur,rayon,tache,clarte,taille,cri,dard}})());
