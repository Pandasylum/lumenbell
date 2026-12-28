/* ---------- la cour d'entraînement : le sac de l'esquive ----------
   Une toile de jute pleine de paille, cousue sur le côté, reprise d'une pièce, le col froncé sous trois tours de corde. Origine : le milieu du fond ; le col est à -57, la corde de la poulie y entre à -62.
   Cuit une fois, posé d'un seul geste : 09-cour-jeu.js le balance, le tourne et l'écrase. La lune vient de la droite. */
const SAC=(()=>{const {TAU,cl,lp,rn,poly,css,ramp}=LB.vol,{trait}=COUR_D;
const J_=['#160f1c','#34242a','#5e4543','#8f6d59','#c29a78','#f0cfa8'],P_=['#170f1c','#33212b','#573239','#7e4a47','#a96f5e','#dba583'],CO=['#24171a','#7c5a48','#b58a68','#e6c096'];
const T=(v,a)=>css(ramp(J_,cl(v)),a),nuit=a=>'rgba(16,7,24,'+a+')',lune=a=>'rgba(255,218,184,'+a+')';
/* demi-largeur à la hauteur v (0 le col, 1 le fond) ; il penche du côté où la paille s'est tassée */
const PR=[[0,5.6],[.07,7.6],[.15,12.6],[.27,18.3],[.45,22.6],[.64,24.6],[.8,24.4],[.91,21.8],[.97,17.5],[1,11]];
const larg=v=>{let i=1;while(i<PR.length-1&&PR[i][0]<v)i++;const [a,p]=PR[i-1],[b,q]=PR[i],f=cl((v-a)/(b-a));return lp(p,q,f*f*(3-2*f))};
/* un point de la toile : u de -1 (bord gauche) à 1, v du col au fond */
const M=(u,v)=>[Math.sin(u*Math.PI/2)*larg(v)*(1+.035*Math.sin(v*9+(u>0?1:3)))+1.1*Math.sin(v*3),lp(-56,2.4,v)+2.2*Math.cos(u*Math.PI/2)*v*v];
const ligne=(f,n)=>Array.from({length:n+1},(_,i)=>f(i/n));
function lisse(L,ferme){const p=new Path2D(),n=L.length;if(ferme){p.moveTo((L[n-1][0]+L[0][0])/2,(L[n-1][1]+L[0][1])/2);for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n];p.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}p.closePath()}else{p.moveTo(...L[0]);for(let i=1;i<n-1;i++)p.quadraticCurveTo(L[i][0],L[i][1],(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2);p.lineTo(...L[n-1])}return p}
/* un pli : il naît fin, s'ouvre, meurt ; son creux à l'ombre, sa lèvre gauche au jour */
function pli(c,f,w,k){const n=10,A=ligne(f,n),dec=(d,q)=>A.map((p,i)=>[p[0]+d*Math.sin(Math.PI*Math.pow(i/n,.8))*w,p[1]+(q||0)]);c.fillStyle=nuit(.5*k);c.fill(lisse([...dec(-.35),...dec(.75).reverse()],true));c.fillStyle=nuit(.55*k);c.fill(lisse([...dec(-.3),...dec(.12).reverse()],true));c.fillStyle=T(.86,.5*k);c.fill(lisse([...dec(-.35),...dec(-1.05).reverse()],true))}
/* un point de couture en travers du fil */
const point=(c,p,a,l,col)=>{const x=Math.cos(a)*l,y=Math.sin(a)*l;trait(c,[[p[0]-x+.3,p[1]-y+.5],[p[0]+x+.3,p[1]+y+.5]],nuit(.6),1);trait(c,[[p[0]-x,p[1]-y],[p[0]+x,p[1]+y]],col,.75)};
const brin=(c,x,y,a,l,v)=>{const e=[x+Math.cos(a)*l,y+Math.sin(a)*l];trait(c,[[x,y],[(x+e[0])/2+.5,(y+e[1])/2-.6],e],css(ramp(['#3a2620','#8a6440','#d6ab6c','#f6dba4'],v)),.7)};
function peint(c){const r=rn(37);
  /* les deux coins du fond, noués par la couture */
  for(const s of[-1,1]){const x=s*17;c.fillStyle=T(s>0?.44:.2);c.fill(lisse([[x-s*4,-3],[x+s*4,-4],[x+s*6.6,.2],[x+s*6,3.6],[x+s*1.6,3.6],[x-s*4,3]],true));trait(c,[[x+s*2.2,-1.5],[x+s*4.4,2.4]],nuit(.45),.8);if(s>0)trait(c,[[x+4.6,-2.4],[x+6.3,.6]],lune(.6),.7)}
  /* le corps */
  const D=ligne(t=>M(1,t),18),G=ligne(t=>M(-1,t),18),fond=ligne(t=>M(lp(1,-1,t),1),8),corps=lisse([...D,...fond,...G.reverse()],true);
  const g=c.createLinearGradient(-26,0,27,-6);for(const [u,v] of[[0,.14],[.2,.25],[.45,.4],[.7,.56],[.88,.68],[1,.6]])g.addColorStop(u,T(v));c.fillStyle=g;c.fill(corps);c.save();c.clip(corps);
  /* la paille qui pousse la toile : des bosses, chacune son jour en haut à droite, son ombre dessous */
  for(const [x,y,a,b,k] of[[-9,-33,11,9,.8],[9,-27,12,11,1],[-12,-13,12,10,.8],[8,-9,13,10,.9],[18,-20,8,11,.9],[-1,-20,8,7,.55]]){for(const [dx,dy,col,al] of[[-a*.35,b*.5,'14,6,22',.3],[a*.3,-b*.35,'255,206,160',.2]]){c.save();c.translate(x+dx,y+dy);c.scale(a,b);const q=c.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba('+col+','+al*k+')');q.addColorStop(.55,'rgba('+col+','+al*k*.55+')');q.addColorStop(1,'rgba('+col+',0)');c.fillStyle=q;c.fillRect(-1,-1,2,2);c.restore()}}
  /* la trame de la jute, qui suit le rond */
  for(let i=1;i<50;i++)trait(c,ligne(t=>M(lp(-1,1,t),i/50+.004*Math.sin(t*9+i)),8),i%2?nuit(.1):lune(.05),.36);for(let i=-23;i<=23;i++)trait(c,ligne(t=>M(i/24,lp(.06,1,t)),7),i%2?nuit(.08):lune(.04),.36);
  for(let i=0;i<110;i++){const u=lp(-.95,.95,r()),v=.1+.88*r(),p=M(u,v),q=M(u+.05+.06*r(),v);trait(c,[p,q],r()<.55?nuit(.3):T(.9,.4),.5)}
  /* les fronces qui tombent du col, longues et courtes */
  for(const [u,v,w,k] of[[-.86,.42,2.1,.95],[-.64,.3,2,1],[-.36,.6,2.9,1],[-.16,.3,2,1],[.04,.42,2.7,1],[.26,.27,2,1],[.52,.56,3,1],[.72,.34,2.2,1],[.88,.5,1.8,.9]])pli(c,t=>M(u*(1-.12*t)+.03*Math.sin(t*4+u*9),lp(.0,v,t)),w,k);
  /* le poids : la toile se casse en travers, au-dessus du fond */
  for(const [a,b,v,h,w,k] of[[-.95,-.3,.7,.05,1.3,.7],[.3,.98,.66,.06,1.5,.75],[-.6,.1,.88,.04,1.2,.6],[.1,.8,.9,.035,1.2,.6]]){const A=ligne(t=>M(lp(a,b,t),v+h*Math.sin(Math.PI*t)),10),d=k_=>A.map((p,i)=>[p[0],p[1]+k_*w*Math.sin(Math.PI*i/10)]);c.fillStyle=nuit(.42*k);c.fill(lisse([...d(0),...d(1).reverse()],true));c.fillStyle=T(.88,.42*k);c.fill(lisse([...d(1),...d(1.7).reverse()],true))}
  /* la couture du côté : deux lisières rabattues, le gros fil */
  {const f=t=>M(-.47+.05*Math.sin(t*3),lp(.1,.99,t)),L=ligne(f,20);trait(c,L.map(p=>[p[0]+.9,p[1]]),nuit(.5),1.9);trait(c,L.map(p=>[p[0]-.5,p[1]]),T(.55),1.5);trait(c,L.map(p=>[p[0]-1.1,p[1]]),T(.85,.5),.45);for(let i=1;i<20;i++)point(c,f(i/20),.5,1.15,T(.84))}
  /* la pièce : une autre toile, cousue à gros points, qui suit le ventre du sac */
  {const Q=(a,b)=>M(lp(-.02,.5,a)+.03*Math.sin(b*5),lp(.43,.68,b)+.012*Math.sin(a*8)),n=7,bord=[...ligne(t=>Q(t,0),n),...ligne(t=>Q(1,t),n),...ligne(t=>Q(1-t,1),n),...ligne(t=>Q(0,1-t),n)].map(p=>[p[0]+(r()-.5)*.7,p[1]+(r()-.5)*.7]);
    poly(c,bord.map(p=>[p[0]-.7,p[1]+1.2]),nuit(.5));const A=Q(0,.5),B=Q(1,.5),h=c.createLinearGradient(A[0],A[1],B[0],B[1]-4);h.addColorStop(0,css(ramp(P_,.4)));h.addColorStop(1,css(ramp(P_,.68)));poly(c,bord,h);
    for(let i=1;i<9;i++){trait(c,ligne(t=>Q(t,i/9),5),nuit(.2),.4);trait(c,ligne(t=>Q(i/9,t),5),nuit(.16),.4)}pli(c,t=>Q(.15+.5*t,.2+.35*t),1.1,.6);trait(c,[...ligne(t=>Q(t,0),n),...ligne(t=>Q(1,t),n)],lune(.38),.5);
    for(const [f,a] of[[t=>Q(t,.02),1.35],[t=>Q(t,.98),1.75],[t=>Q(.02,t),.15],[t=>Q(.98,t),-.15]])for(let i=0;i<5;i++)point(c,f((i+.5)/5),a+(r()-.5)*.35,1.15,'#cfae88')}
  /* le tour s'éteint : bas du sac, bord gauche, dessous du col */
  {let q=c.createLinearGradient(0,-16,0,5);q.addColorStop(0,nuit(0));q.addColorStop(1,nuit(.5));c.fillStyle=q;c.fillRect(-30,-16,60,24);q=c.createLinearGradient(-26,0,-12,0);q.addColorStop(0,nuit(.42));q.addColorStop(1,nuit(0));c.fillStyle=q;c.fillRect(-30,-60,20,70);q=c.createLinearGradient(0,-56,0,-46);q.addColorStop(0,nuit(.6));q.addColorStop(1,nuit(0));c.fillStyle=q;c.fillRect(-30,-58,60,14)}
  /* la lune sur le flanc droit, brisée par les plis */
  for(let i=2;i<17;i++){const k=.35+.65*r();trait(c,[M(.985,i/18),M(.985,(i+1)/18)],lune(.85*k*Math.sin(Math.PI*i/18)),1.1+.7*k)}c.restore();
  /* la couture du fond */
  {const f=t=>M(lp(-.8,.8,t),.945),L=ligne(f,12);trait(c,L.map(p=>[p[0],p[1]+.7]),nuit(.5),1.1);trait(c,L.map(p=>[p[0],p[1]-.2]),T(.6,.7),.5);for(let i=0;i<11;i++)point(c,f((i+.5)/11),1.25+(i%2?.4:-.4),1.05,T(.72))}
  /* le col : la toile froncée s'ouvre au-dessus du lien ; le fond de la corolle, la corde qui y entre, les plis de devant */
  const cor=(y,w,h,s)=>ligne(t=>{const a=t*7*Math.PI+s;return[lp(-w,w,t)+Math.sin(a)*.7,y-h*Math.sin(Math.PI*(.18+.64*t))-1.5*Math.cos(a)]},28);
  c.fillStyle=T(.12);c.fill(lisse([[-5.6,-57],...cor(-62.5,10.4,5.4,1),[5.6,-57]],true));trait(c,cor(-62.5,10.2,5.4,1).slice(3,-3),T(.62,.7),.6);
  for(const [x,a,l,v] of[[-3,-2,7,.6],[2.6,-1.1,8,.85],[4.6,-.8,6,.7],[-5,-2.4,5,.8]])brin(c,x,-62,a,l,v);
  trait(c,[[0,-70],[0,-60]],CO[0],3);trait(c,[[0,-70],[0,-60]],CO[1],2);for(let y=-69;y<-61;y+=2.2)trait(c,[[-.8,y+.7],[.8,y-.7]],CO[2],.7);
  {const F=cor(-60.4,11,3.6,0),L=[[-5.8,-55.5],...F,[5.8,-55.5]],h=c.createLinearGradient(-11,0,11,0);h.addColorStop(0,T(.26));h.addColorStop(.55,T(.5));h.addColorStop(1,T(.74));const p=lisse(L,true);c.fillStyle=h;c.fill(p);c.save();c.clip(p);
    for(let i=0;i<7;i++){const x=lp(-8.6,8.6,i/6);poly(c,[[x*.5-.3,-55],[x-1,-65],[x+.7,-65],[x*.5+.4,-55]],nuit(.42));poly(c,[[x*.5-.4,-55],[x-2,-65],[x-1,-65],[x*.5-.2,-55]],T(.9,.4))}c.restore();trait(c,F.slice(2,-2),lune(.5),.6)}
  /* trois tours de corde, le nœud, ses deux bouts effrangés */
  c.fillStyle=nuit(.45);c.beginPath();c.ellipse(0,-52,8.4,2.2,0,0,TAU);c.fill();
  for(let j=0;j<3;j++){const y=-57.4+j*2.1,w=6.5+j*.45,L=ligne(t=>[lp(-w,w,t),y+1.2*Math.sin(Math.PI*t)-.5*t],8);trait(c,L,CO[0],2.7);trait(c,L,CO[1],1.9);for(let i=0;i<9;i++){const t=(i+.5)/9,x=lp(-w,w,t),Y=y+1.2*Math.sin(Math.PI*t)-.5*t;trait(c,[[x-.5,Y+.7],[x+.5,Y-.7]],t>.5?CO[3]:CO[2],.6)}}
  for(const [x,y,l] of[[6.6,-43.5,0],[2.4,-45.5,1]]){const L=ligne(t=>[lp(4.2,x,t)+Math.sin(t*3)*(l?-.6:.9),lp(-54.6,y,t)],6);trait(c,L.map(p=>[p[0]-.8,p[1]+1]),nuit(.4),2.2);trait(c,L,CO[0],2.5);trait(c,L,CO[1],1.6);for(let i=1;i<6;i++)trait(c,[[L[i][0]-.5,L[i][1]+.5],[L[i][0]+.5,L[i][1]-.5]],CO[3],.55);for(const a of[1.1,1.6,2.1])trait(c,[[x,y],[x+Math.cos(a)*2.2,y+Math.sin(a)*2.2]],CO[2],.5)}
  c.fillStyle=CO[0];c.beginPath();c.ellipse(4.2,-54.9,3.1,2.7,.3,0,TAU);c.fill();c.fillStyle=CO[1];c.beginPath();c.ellipse(4.1,-55.1,2.4,2,.3,0,TAU);c.fill();trait(c,[[2.6,-54.6],[4.1,-56.2],[5.6,-55.4]],CO[3],.7);trait(c,[[3,-53.8],[4.8,-54.8]],CO[2],.6)}
let S=null;const K_=()=>Math.max(1,Math.min(4,LB.dpr*1.6));
function dessine(c){const k=K_();if(!S||S.k!==k)S={k,e:LB.cacheLayer(68,86,q=>{q.translate(34,75);peint(q)},{k,jet:true})};c.drawImage(S.e,-34,-75,68,86)}
return{dessine}})();
