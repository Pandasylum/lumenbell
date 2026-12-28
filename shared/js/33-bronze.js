/* ---------- LB.bronze : le vieux bronze d'une cloche (Clocher du Chapitre I, Phare du Chapitre II) ----------
   Un corps de révolution vu de près : le galbe en pans fins, martelé, piqué, avec ses coulures et ses moulures. Jamais de bandes de reflet qui courent d'un bout à l'autre.
   B : { A(a,y,e) le point de la surface à l'angle a (0 de face), à la hauteur y, e en dehors ; W(y) la demi-largeur ; jour(a) la lumière reçue, 0 à 1 ; ton(k) la couleur, du sombre au clair ; r le hasard }
   .pans(c,B,y0,y1) le corps ; .martele(c,B,y0,h,n,m) n coups de marteau et m piqûres ; .coule(c,B,a,y,l,rvb,n,q) n coulures sous une moulure, q leur force ;
   .moulure(c,B,y,g) un boudin entre deux gorges ; .anse(c,ton,x0,x1,y,h,w,k) un brin de l'anse. */
LB.bronze=(()=>{const TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,nu=a=>'rgba(16,6,14,'+a+')',
  trace=(c,L)=>{c.beginPath();for(let i=0;i<L.length;i++)c[i?'lineTo':'moveTo'](L[i][0],L[i][1])},plein=(c,L,col)=>{trace(c,L);c.closePath();c.fillStyle=col;c.fill()},trait=(c,L,col,w)=>{c.strokeStyle=col;c.lineWidth=w;trace(c,L);c.stroke()};
const pans=(c,B,y0,y1)=>{const n=54;for(let i=0;i<n;i++){const a=-1.6+3.2*i/n,b=-1.6+3.2*(i+1.25)/n,p=[];for(let y=y0;y<=y1;y+=5)p.push(B.A(a,y,1));for(let y=y1;y>=y0;y-=5)p.push(B.A(b,y,1));plein(c,p,B.ton(B.jour((a+b)/2)))}};
const martele=(c,B,y0,h,n,m)=>{const r=B.r;for(let i=0;i<n;i++){const a=-1.45+2.9*r(),y=y0+h*r(),p=B.A(a,y),k=B.jour(a),q=.7+1.9*r();c.save();c.translate(...p);c.scale(Math.max(.25,Math.cos(a)),1);c.fillStyle=r()<.5?B.ton(cl(k+.1+.08*r())):B.ton(cl(k-.13));c.globalAlpha=.42;c.beginPath();c.ellipse(0,0,q*1.3,q,r()*3,0,TAU);c.fill();c.restore()}
  for(let i=0;i<m;i++){const p=B.A(-1.5+3*r(),y0+(h+2)*r());c.fillStyle=nu(.2+.4*r());c.fillRect(p[0],p[1],.4+.5*r(),.35+.4*r())}};
const coule=(c,B,a,y,l,col,n,q)=>{const r=B.r;q=q||1;for(let i=0;i<n;i++){const b=a+(r()-.5)*.34,L=l*(.3+.8*r()),w=.5+1.5*r(),g=[],d=[];for(let j=0;j<=6;j++){const u=j/6,p=B.A(b+.02*Math.sin(u*5+i),y+L*u),z=w*(1-u*.8)*(1+.3*Math.sin(j*2+i))*Math.max(.3,Math.cos(b));g.push([p[0]-z,p[1]]);d.push([p[0]+z,p[1]])}plein(c,[...g,...d.reverse()],'rgba('+col+','+(.1+.18*r())*q+')')}};
const moulure=(c,B,y,g)=>{const rg=d=>Array.from({length:33},(_,i)=>B.A(-1.56+3.12*i/32,y+d,.6)),q=(d,w,f)=>{const G=c.createLinearGradient(-B.W(y),0,B.W(y),0);for(let i=0;i<15;i++)G.addColorStop(i/14,B.ton(cl(f(B.jour(Math.asin(Math.max(-1,Math.min(1,-1+i/7))))))));trait(c,rg(d),G,w)};
  c.lineCap='butt';c.lineJoin='round';trait(c,rg(g*1.5),nu(.42),g*2);q(0,g*2.1,j=>j*.62);q(-g*.3,g*1.3,j=>j*.95+.06);q(-g*.62,g*.5,j=>j*1.25+.12);trait(c,rg(-g*1.3),nu(.4),.5)};
const anse=(c,ton,x0,x1,y,h,w,k)=>{for(let j=0;j<5;j++){const u=j/4;c.strokeStyle=ton(cl(k*(.35+1.5*u)));c.lineWidth=w*2*(1-.8*u)+.4;c.lineCap='butt';c.beginPath();c.moveTo(x0-u*1.1,y);c.bezierCurveTo(x0-1-u*1.1,y-4-h-u,x1+1-u*1.1,y-4-h-u,x1-u*1.1,y);c.stroke()}};
return{pans,martele,coule,moulure,anse}})();
