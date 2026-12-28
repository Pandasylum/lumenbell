/* ---------- LB.natte : la tresse de la Veilleuse, peinte sur une ligne vivante (essai de planche, 28 déc. 2026) ----------
   Mêmes brins qui se croisent que la natte des portraits (33-visage.js), mais réunis par ton : huit tracés en tout, quelle que soit la longueur.
   LB.natte(c, L, w0, w1, o) : L = points de la racine à la pointe ; w0, w1 = demi-largeurs ; o.lien = [ombre, ton, clair] du lien ; o.rim = lumière de la lanterne (0 à 1). */
{const HC=['#24130f','#43231a','#6a3a26','#965736','#bf7a4c','#dfa572'],lp=(a,b,u)=>a+(b-a)*u;
LB.natte=(c,L,w0,w1,o)=>{const q=L.length-1,at=u=>{const x=Math.max(0,Math.min(1,u))*q,k=Math.min(q-1,x|0),f=x-k,a=L[Math.max(0,k-1)],b=L[k],d=L[k+1],e=L[Math.min(q,k+2)];return[0,1].map(j=>.5*(2*b[j]+(d[j]-a[j])*f+(2*a[j]-5*b[j]+4*d[j]-e[j])*f*f+(3*b[j]-a[j]-3*d[j]+e[j])*f*f*f))},
   ax=u=>{const a=at(u-.04),b=at(u+.04),g=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/g,(b[1]-a[1])/g]},n=o.n||6,W=u=>lp(w0,w1,u*u),fin=.86;
  /* un brin : sa forme, posée à u, penchée d'un côté (s) */const brin=(u,s,F)=>{const p=at(u),t=ax(u),w=W(u),h=o.pas/w,X=(x,y)=>[p[0]+t[0]*x*w*h-t[1]*y*w*s,p[1]+t[1]*x*w*h+t[0]*y*w*s],z=F.map(v=>X(v[0],v[1]));c.moveTo(...z[0]);c.bezierCurveTo(...z[1],...z[2],...z[3]);c.bezierCurveTo(...z[4],...z[5],...z[6])};
  const A=[[-.45,1.06],[.15,1.2],[.95,.7],[1.2,-.3],[.6,-.42],[-.15,.1],[-.45,1.06]],B=[[-.3,.92],[.2,1],[.8,.55],[1.02,-.14],[.5,-.2],[0,.24],[-.3,.92]],R=[[-.05,.76],[.25,.76],[.6,.45],[.76,.1],[.45,.16],[.15,.32],[-.05,.76]];
  const tous=(S,F,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<n;i++)for(const s of S)brin((i+(s>0?.5:0)+.1)/(n+.3)*fin,s,F);c.fill()};
  /* la masse, dans l'ombre */{const g=[],d=[];for(let i=0;i<=9;i++){const u=i/9*fin,p=at(u),t=ax(u),w=W(u)*.92;g.push([p[0]-t[1]*w,p[1]+t[0]*w]);d.unshift([p[0]+t[1]*w,p[1]-t[0]*w])}c.fillStyle=HC[0];c.beginPath();[...g,...d].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.fill()}
  tous([-1,1],A,HC[1]);tous([-1],B,HC[2]);tous([1],B,HC[3]);tous([1],R,o.rim>.6?HC[5]:HC[4]);
  /* la pointe : une touffe qui s'effile, deux mèches libres ; puis le lien */
  const p=at(fin),t=ax(fin),e=at(1),w=W(1),X=(x,y)=>[p[0]+t[0]*x-t[1]*y,p[1]+t[1]*x+t[0]*y],l=Math.hypot(e[0]-p[0],e[1]-p[1])+1.5;
  c.fillStyle=HC[2];c.beginPath();c.moveTo(...X(0,-w*.6));c.quadraticCurveTo(...X(l*.5,-w*1.35),...X(l*.92,-w*.5));c.lineTo(...X(l*.74,-w*.2));c.lineTo(...X(l*1.12,w*.12));c.lineTo(...X(l*.76,w*.36));c.lineTo(...X(l*.88,w*.8));c.quadraticCurveTo(...X(l*.45,w*1.3),...X(0,w*.6));c.closePath();c.fill();
  const K=o.lien;c.fillStyle=K[0];c.beginPath();c.moveTo(...X(-1.9,-w*.92));c.lineTo(...X(1.5,-w*.86));c.lineTo(...X(1.5,w*.86));c.lineTo(...X(-1.9,w*.92));c.closePath();c.fill();c.fillStyle=K[1];c.beginPath();c.moveTo(...X(-1.9,-w*.1));c.lineTo(...X(.7,-w*.1));c.lineTo(...X(.7,w*.86));c.lineTo(...X(-1.9,w*.92));c.closePath();c.fill()}}
