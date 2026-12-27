/* ---------- l'oeil vivant : celui de la porte du Chapitre VI (« magnifique l'oeil », 27 décembre 2026), en pièces que tout oeil reprend ----------
   T(rampe, valeur, alpha) : les tons du chapitre (K6.T). Pièces fixes : à cuire, puis à poser selon le regard.
   globe(c,x,y,R,o) : le blanc mouillé et ses veines ; o.tons les quatre tons, du clair au bord ; o.r rayon de l'iris, d'où partent les veines.
   iris(c,x,y,r,T,o) : bord noir, cercles, fibres ; o.trou part prise par la pupille ; o.n fibres.
   fente(c,x,y,r,w,T) : la pupille en fente. eclipse(c,x,y,z,T) : la pupille ronde, disque noir et anneau blanc.
   mouille(c,x,y,R,k) : les reflets de la cornée ; ils ne suivent pas le regard. */
LB.oeil={
 globe(c,x,y,R,o){const PI=Math.PI,A=o.tons||['#d9c8e6','#a78dc0','#543a78','#1d1035'],q=R/34,r=o.r||20*q,g=c.createRadialGradient(x-8*q,y-9*q,3*q,x,y,R+8*q);
  [0,.45,.8,1].forEach((u,i)=>g.addColorStop(u,A[i]));c.fillStyle=g;c.beginPath();c.arc(x,y,R+6*q,0,2*PI);c.fill();c.lineCap='round';c.lineJoin='round';
  for(let i=0;i<(o.veines||12);i++){const a=i/(o.veines||12)*2*PI+.3*Math.sin(i*5);c.strokeStyle=o.veine||'rgba(92,24,96,.55)';c.lineWidth=(1-.05*(i%5))*q;c.beginPath();for(let k=0;k<=6;k++){const d=R+4*q+(r+3*q-R-4*q)*k/6,b=a+.13*Math.sin(k*1.6+i),P=[x+Math.cos(b)*d,y+Math.sin(b)*d];k?c.lineTo(...P):c.moveTo(...P);if(o.fourche&&k===3){const e=b+(i%2?.24:-.24);c.lineTo(x+Math.cos(e)*(d+5*q),y+Math.sin(e)*(d+5*q));c.moveTo(...P)}}c.stroke()}},
 iris(c,x,y,r,T,o){o=o||{};const PI=Math.PI,q=r/20,z=o.trou||0,n=o.n||46,g=c.createRadialGradient(x,y+5*q*(1-z),2*q+z*r*.9,x,y,r);[[0,.92],[.4,.62],[.78,.34],[1,.05]].forEach(([u,v])=>g.addColorStop(u,T('lum',v)));
  c.fillStyle='rgba(24,6,48,.7)';c.beginPath();c.arc(x,y,r+1.8*q,0,2*PI);c.fill();c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill();c.lineCap='round';
  for(let i=0;i<n;i++){const a=i/n*2*PI+.05*Math.sin(i*7),d=r*(z+(1-z)*(.42+.12*Math.sin(i*3.1))*(z?.2:1)),e=r*(z+(1-z)*(.8+.14*Math.sin(i*2.3)));c.strokeStyle=i%3?T('lum',.95,z?.5:.3):T('lum',.02,.45);c.lineWidth=(i%3?.8:1.1)*q;c.beginPath();c.moveTo(x+Math.cos(a)*d,y+Math.sin(a)*d);c.lineTo(x+Math.cos(a+.05)*e,y+Math.sin(a+.05)*e);c.stroke()}},
 fente(c,x,y,r,w,T){const h=r*.84,p=new Path2D(`M${x} ${y-h}Q${x+w*1.9} ${y} ${x} ${y+h}Q${x-w*1.9} ${y} ${x} ${y-h}Z`);c.fillStyle='#05020b';c.fill(p);c.strokeStyle=T('lum',.95,.5);c.lineWidth=.9;c.stroke(p)},
 eclipse(c,x,y,z,T){const PI=Math.PI,d=(r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()};d(z*1.42,T('lum',.62,.35));d(z*1.27,T('lum',.8,.7));/* l'anneau : plus large d'un côté, jamais tracé au compas */c.fillStyle='#fff';c.beginPath();for(let i=0;i<=60;i++){const a=i/60*2*PI,q=z*(1.15+.035*Math.sin(a*5+1)+.02*Math.sin(a*11)+.03*Math.cos(a+.8));c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill();
  /* un trou, pas une bille : le noir est plus clair au bord bas, où l'anneau éclaire sa paroi */d(z,'#030106');const g=c.createRadialGradient(x-z*.12,y-z*.16,z*.62,x,y,z);g.addColorStop(0,'rgba(90,60,170,0)');g.addColorStop(1,'rgba(134,104,214,.5)');d(z*.985,g)},
 mouille(c,x,y,R,k){const q=R/34,PI=Math.PI;c.fillStyle=`rgba(255,250,255,${.92*k})`;c.beginPath();c.ellipse(x-7.5*q,y-9*q,3.6*q,2.5*q,-.5,0,2*PI);c.fill();c.fillStyle=`rgba(240,225,255,${.4*k})`;c.beginPath();c.ellipse(x+7*q,y+10*q,5*q,1.7*q,-.5,0,2*PI);c.fill()}};
