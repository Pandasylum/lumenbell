/* ---------- LB.forge : la tôle peinte, commune à toutes les armures (née avec la Désenchaînée du C5, validée le 28 déc. 2026) ----------
   LB.forge(T) : dans la palette du chapitre, T(rôle, v, a) -> couleur.
   .piece(c,d,bb,v,o) une pièce : ton d'ombre, couches de plus en plus claires vers la source (en haut à gauche), arêtes, touches. bb son cadre, v son ton.
      o.r rôle, o.n couches, o.w leur pas, o.far au fond, o.sx 1 si la pièce est dessinée en miroir, o.croute 1 des pans martelés (o.q leur taille, o.vide la part laissée nue, o.seed), o.ar l'arête, o.an le sens des touches, o.lots.
   .croute, .touches : les deux recettes seules. */
LB.forge=T=>{const TAU=Math.PI*2,rn=LB.da.rn,P=d=>typeof d==='string'?new Path2D(d):d;
/* touches d'une pièce : celles de LB.da.brush, tracées par lots de même force et même largeur (un bras vivant en compte deux mille par image) */
function touches(c,b,n,col,seed,an,len,w,lots){const r=rn(seed),G=lots||(n<10?2:4),L=[];for(let i=0;i<n;i++){const x=b[0]+r()*b[2],y=b[1]+r()*b[3],l=len*(.4+r()),a=an+(r()-.5)*.5,al=.25+r()*.75,la=w*(.4+r()),g=L[i%G]=L[i%G]||{p:new Path2D(),al,la},dx=Math.cos(a)*l,dy=Math.sin(a)*l;g.p.moveTo(x,y);g.p.quadraticCurveTo(x+dx*.5+(r()-.5)*5,y+dy*.5,x+dx,y+dy)}
  const ga=c.globalAlpha;c.lineCap='round';c.strokeStyle=col;for(const g of L){c.globalAlpha=ga*g.al;c.lineWidth=g.la;c.stroke(g.p)}c.globalAlpha=ga}
/* pièce peinte : ton d'ombre, couches de plus en plus claires vers la source (en haut à gauche), arêtes, touches */
function piece(c,d,bb,v,o){o=o||{};const p=P(d),r=o.r||'cendre',n=o.n||4,s=o.w||Math.min(bb[2],bb[3])*.085,f=o.far?.55:1,sx=o.sx==null?-1:o.sx,sd=(Math.abs(bb[0]*7+bb[1]*3)+301)|0;
  c.fillStyle=T(r,v-.3*f);c.fill(p);c.save();c.clip(p);for(let k=1;k<=n;k++){c.save();c.translate(sx*k*s,-k*s*.55);c.fillStyle=T(r,v-.3*f+k/n*.42*f);c.fill(p);c.restore()}
  if(o.croute)croute(c,bb,v,o);
  touches(c,bb,Math.round(bb[2]*bb[3]/190)+3,T(r,1,.09),sd,o.an==null?-1.2:o.an,15,2.2,o.lots);touches(c,bb,Math.round(bb[2]*bb[3]/220)+3,T(r,0,.2),sd+9,o.an==null?-1.05:o.an,13,2.6,o.lots);
  const big=[bb[0]-60,bb[1]-60,bb[2]+120,bb[3]+120],band=(dx,dy,col)=>{const q=new Path2D();q.rect(...big);q.addPath(p,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(q,'evenodd')};
  band(sx*1.7,-1.1,T(r,v-.34*f,.8));band(-sx*1.7,1.1,T(r,Math.min(1,v+.34*f),o.ar==null?.9:o.ar));c.restore();return p}
/* cendre durcie : plaques de boue sèche, chacune son ton ; joint sombre, ou de lumière (o.jl) quand le Lumen passe dessous */
function croute(c,b,v,o){const r=rn(o.seed||5),q=o.q||17,X=Math.ceil(b[2]/q)+2,Y=Math.ceil(b[3]/q)+2,G=[];for(let j=0;j<=Y;j++){G.push([]);for(let i=0;i<=X;i++)G[j].push([b[0]+(i-1+(j%2)*.5)*q+(r()-.5)*q*.52,b[1]+(j-1)*q+(r()-.5)*q*.52])}
  for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const vi=r()<(o.vide==null?.3:o.vide);const a=G[j][i],e=G[j][i+1],f=G[j+1][i+1],g=G[j+1][i],m=[(a[0]+e[0]+f[0]+g[0])/4,(a[1]+e[1]+f[1]+g[1])/4],k=.86,S=[a,e,f,g].map(z=>[m[0]+(z[0]-m[0])*k,m[1]+(z[1]-m[1])*k]);
    const jl=o.jl&&o.jl(m[0],m[1]);if(vi&&!(jl>0))continue;if(jl>0){c.strokeStyle=T('argent',.35+.65*jl,Math.min(1,.25+jl));c.lineWidth=1.1+2.3*jl}else{c.strokeStyle=T(o.r||'cendre',Math.max(0,v-.34),.5);c.lineWidth=1.2}
    c.beginPath();S.forEach((z,n)=>n?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1]));c.closePath();c.stroke();
    const d=(r()-.5);c.fillStyle=T(o.r||'cendre',d>0?Math.min(1,v+.3):Math.max(0,v-.3),.16+.5*Math.abs(d));c.fill();c.strokeStyle=T(o.r||'cendre',Math.min(1,v+.34),.3+.3*r());c.lineWidth=.9;c.beginPath();c.moveTo(...S[3]);c.lineTo(...S[0]);c.lineTo(...S[1]);c.stroke()}}
return{piece,croute,touches}};
