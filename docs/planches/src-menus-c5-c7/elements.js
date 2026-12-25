/* ===== Planche : éléments des tours IV à VII, dans le vrai Hub. Même grammaire que le feu, l'eau et la ronce (site/src/js/09-hub-scene.js, 10-hub.js) :
   un plan derrière la silhouette, un dans la baie, un devant ; il enfle si rien n'est touché, répond au doigt, retombe à la victoire. Repère : pied en 0, galerie vers -90, baie de -122 à -95.
   IV givre : le dessin validé le 18 déc. (docs/planches/src-hub-elements/el.js), posé dans la baie et sur la cloche du Hub d'aujourd'hui (B_). V cendre, VI ombre : éléments choisis par Kevin le 18 déc. VII lumière : proposition. ===== */
VFX_T.el[4]='givre';VFX_T.el[5]='cendre';VFX_T.el[6]='ombre';VFX_T.el[7]='lumiere';
Object.assign(EL_T,{givre:{c:['#2f5f8c','#7fbde6','#c9ecff','#ffffff'],rgb:'159,210,240',
    back:[[-14,-122,-2.0,42,8,0],[15,-122,-1.15,46,8.5,0],[-19,-108,-2.65,26,6,.3],[20,-106,-.5,28,6,.2],[-5,-142,-1.78,30,5.5,.65],[8,-144,-1.38,32,5.5,.8]],
    front:[[-19,-92,-1.95,11,3.4,.15],[19,-92,-1.2,13,3.6,.05],[19,-128,-1.1,10,3,.5],[-19,-128,-2.05,9,3,.6]],
    ice:[[-20,-86,17,3.4,0],[-12,-86,9,2.4,.25],[-4,-86,12,2.6,.4],[5,-86,8,2.2,.3],[13,-86,14,3,.1],[20,-86,20,3.6,0],[-18,-125,12,2.8,.2],[-9,-125,7,2,.55],[10,-125,9,2.2,.45],[18,-125,14,3,.1]],
    snow:12,glint:5,breath:{n:4,life:6,fall:96,r:[3,7]}},
  cendre:{c:['#2b2e35','#6b7079','#9aa0a8','#cfd4d8'],rgb:'201,206,211',filets:9,grains:90,flocons:26,panache:4},
  ombre:{c:['#05030d','#150b2b','#2f1a5c','#b88cff'],rgb:'150,96,240',monte:8,coule:8,bribes:14},
  lumiere:{rgb:'236,242,255',grains:34}});
/* ---------- IV · le givre : la tour gèle. Cristaux derrière le toit, stalactites sous la galerie et l'égout, cloche prise dans la glace, souffle froid qui descend ---------- */
function elGivre(c,t,f,B_){const E=EL_T.givre,C=E.c,{x,y,s,n}=t,p=spire(n),h=(n%3)*5,b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4),side=x<W/2?1:-1;
  const shard=([sx,sy,a,len,w,th],i)=>{const g=vcl((f-th)/.25)*(1-.25*b);if(g<=0)return;const L=len*g*(1+.02*Math.sin(T*1.3+i)),ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux,tx=sx+ux*L,ty=sy+uy*L,mx=sx+ux*L*.3,my=sy+uy*L*.3;
    c.fillStyle=C[0];c.beginPath();c.moveTo(sx-nx*w*.5,sy-ny*w*.5);c.lineTo(mx-nx*w*.62,my-ny*w*.62);c.lineTo(tx,ty);c.lineTo(mx+nx*w*.62,my+ny*w*.62);c.lineTo(sx+nx*w*.5,sy+ny*w*.5);c.closePath();c.fill();
    c.fillStyle=C[1];c.beginPath();c.moveTo(sx,sy);c.lineTo(mx+side*nx*w*.62*Math.sign(nx*side||1),my+side*ny*w*.62*Math.sign(nx*side||1));c.lineTo(tx,ty);c.closePath();c.fill();
    c.fillStyle=C[2];c.beginPath();c.moveTo(sx+ux*L*.12,sy+uy*L*.12);c.lineTo(mx+nx*w*.16,my+ny*w*.16);c.lineTo(tx,ty);c.lineTo(mx-nx*w*.1,my-ny*w*.1);c.closePath();c.fill()};
  c.save();c.translate(x,y);c.scale(s,s);
  c.save();c.clip(elOut(p),'evenodd');E.back.forEach(shard);c.restore();
  /* la pierre givre du haut vers le bas, bord en dents ; liseré de glace */
  const yF=-96+(84*vcl(k*.75+big*.4));c.save();c.clip(p);c.fillStyle='rgba(201,236,255,'+(.2*k)+')';c.beginPath();c.moveTo(-30,-190);c.lineTo(30,-190);c.lineTo(30,yF);for(let i=0;i<=12;i++){const xx=30-i*5;c.lineTo(xx,yF+(i%2?7:0)+Math.sin(i*2.3)*3)}c.closePath();c.fill();
  c.fillStyle='rgba(127,189,230,'+(.16*k)+')';c.fillRect(-30,-190,60,62);c.restore();
  c.save();c.beginPath();c.rect(-40,-190,80,yF+196);c.clip();c.strokeStyle='rgba(225,244,255,'+(.6*k)+')';c.lineWidth=1.1;c.stroke(p);c.restore();
  /* baie : cloche prise dans la glace, elle ne sonne plus (elle tremble au doigt) */
  c.save();c.clip(B_.porte);c.fillStyle='#16324c';c.fill(B_.porte);c.globalAlpha=.5*k;c.fillStyle=C[1];c.fill(B_.porte);c.globalAlpha=1;c.restore();
  B_.cloche();
  /* stalactites */
  E.ice.forEach(([ix,iy,len,w,th],i)=>{const g=vcl((f-th)/.25);if(g<=0)return;const L=len*g*(1+.5*big)-b*2;c.fillStyle=C[0];c.beginPath();c.moveTo(ix-w,iy);c.lineTo(ix+w,iy);c.lineTo(ix+.3,iy+L);c.closePath();c.fill();
    c.fillStyle=C[2];c.beginPath();c.moveTo(ix-side*w,iy);c.lineTo(ix-side*w*.1,iy);c.lineTo(ix+.3,iy+L);c.closePath();c.fill();
    const d=((T*.35+i*.37)%1);if(d<.25&&g>=1){c.fillStyle=C[3];c.globalAlpha=1-d*4;c.fillRect(ix-.2,iy+L+d*60,1.4,2.4);c.globalAlpha=1}});
  E.front.forEach(shard);
  /* souffle froid qui descend de la baie et s'étale au pied */
  {const B=E.breath;for(let i=0;i<B.n;i++){const v=((T/B.life+i/B.n)%1),r=B.r[0]+v*(B.r[1]-B.r[0]),sx=-side*(4+Math.pow(v,1.6)*30)+Math.sin(T*.6+i*2)*3*v,sy=-98+v*B.fall,a=Math.min(1,v*5)*(1-v)*k;c.globalAlpha=.2*a;c.fillStyle="#cfe8f8";c.beginPath();c.ellipse(sx,sy,r*1.3,r*.8,0,0,TAU);c.fill()}c.globalAlpha=1}
  /* neige fine, éclats de lumière sur les pointes */
  {const r=rnd(83);for(let i=0;i<E.snow;i++){const v=((T/6+r())%1),xx=(r()-.5)*90+Math.sin(T*.9+i)*5,yy=-190+v*200;c.globalAlpha=Math.sin(v*Math.PI)*.8*k;c.fillStyle=C[3];c.fillRect(xx,yy,1.8/Math.max(.6,s),1.8/Math.max(.6,s))}c.globalAlpha=1}
  for(let i=0;i<E.glint;i++){const q=E.back[i],g=vcl((f-q[5])/.25);if(g<1)continue;const tw=Math.max(0,Math.sin(T*1.7+i*2.4)),z=5*tw*tw,gx=q[0]+Math.cos(q[2])*q[3],gy=q[1]+Math.sin(q[2])*q[3];if(z<.6)continue;
    c.fillStyle=C[3];c.beginPath();c.moveTo(gx,gy-z);c.lineTo(gx+z*.22,gy-z*.22);c.lineTo(gx+z,gy);c.lineTo(gx+z*.22,gy+z*.22);c.lineTo(gx,gy+z);c.lineTo(gx-z*.22,gy+z*.22);c.lineTo(gx-z,gy);c.lineTo(gx-z*.22,gy-z*.22);c.closePath();c.fill()}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.75)}

/* ---------- V · la cendre : la baie dégorge. Un panache gris derrière le toit, la cendre passe la galerie et coule le long du fût, elle s'amasse sur chaque rebord ---------- */
function elCendre(c,t,f,B_){const E=EL_T.cendre,C=E.c,{x,y,s,n}=t,p=spire(n),b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4),m=x<W/2?1:-1;
  c.save();c.translate(x,y);c.scale(s,s);
  /* derrière : le panache monte de la baie et part au vent */
  c.save();c.clip(elOut(p),'evenodd');{const R=[];for(let i=0;i<E.panache;i++){const o=i-(E.panache-1)/2;R.push([i,u=>[-m*(3+58*Math.pow(u,1.5))+o*(5+9*u)+Math.sin(u*6.5-T*.9+i*2)*7*u,-104-(96+24*big)*(1-.1*Math.abs(o))*u],u=>(5+13*Math.pow(u,.8))*(1+.25*big+.2*b)*k,1])}elVoiles(c,R,['#4a4f58','#6d737d','#949aa3','#d3d8dc'],.8,m,-128,-204-22*big,.42)}
  c.globalAlpha=1;c.restore();
  /* la pierre pâlit */
  c.save();c.clip(p);c.fillStyle='rgba(196,202,208,'+(.2*k)+')';c.fillRect(-30,-190,60,200);c.restore();
  /* baie : pleine à mi-hauteur, la cloche au-dessus */
  c.save();c.clip(B_.porte);c.fillStyle='#1b1e24';c.fill(B_.porte);c.globalAlpha=.4*k*(.8+.2*Math.sin(T*1.3));c.fillStyle='#c9ced3';c.fill(B_.porte);c.globalAlpha=1;const lv=-97-9*k-4*big;c.fillStyle=C[1];c.beginPath();c.moveTo(-10,-94);c.lineTo(-10,lv+2);c.quadraticCurveTo(-2,lv-3,10,lv+3);c.lineTo(10,-94);c.fill();c.strokeStyle=C[3];c.lineWidth=1.3;c.beginPath();c.moveTo(-10,lv+2);c.quadraticCurveTo(-2,lv-3,10,lv+3);c.stroke();c.restore();
  B_.cloche();
  /* devant : filets de cendre, serrés en haut, ils s'effilochent en bas */
  const xf=(i,v)=>{const a=(i/(E.filets-1)-.5)*2.5;return Math.sin(a)*(v<.1?lp_(14,24,v*10):24+3*v*v)+Math.sin(T*.9+i*2+v*5)*1.3*v},yf=v=>v<.1?lp_(-95,-90,v*10):-90+94*Math.pow((v-.1)/.9,1.25);
  for(let i=0;i<E.filets;i++){const w0=[4,6.4,4.6,7.4,8.4,6,7,4.8,3.8][i]*(.75+.35*big)*k,len=(.5+.5*((i*5)%7)/6)*(.9+.1*Math.sin(T*.7+i)),N=12,yb=yf(len);for(const [q,z,al,ox] of [[C[1],1,.85,0],[C[2],.62,.9,.8*m],[C[3],.24,.95,1.5*m]]){const g=c.createLinearGradient(0,-94,0,yb);g.addColorStop(0,q);g.addColorStop(.35,q);g.addColorStop(1,'rgba(150,156,164,0)');c.globalAlpha=al*k;c.fillStyle=g;c.beginPath();const bord=(v,sg)=>c.lineTo(xf(i,v)+ox+sg*w0*z*.5*(.8+.5*v/len)*(1+.22*Math.sin(v*17-T*4+i*2+sg)),yf(v));for(let j=0;j<=N;j++)bord(j/N*len,-1);for(let j=N;j>=0;j--)bord(j/N*len,1);c.fill()}}
  /* les grains quittent les filets */
  {const r=rnd(37);for(let i=0;i<E.grains;i++){const q=Math.floor(r()*E.filets),v=(T*(.16+.1*r())+r())%1,z=(.6+r()*.8)/Math.max(.6,s);c.globalAlpha=(1-v*.6)*k;c.fillStyle=i%3?C[3]:C[2];c.fillRect(xf(q,v)+(r()-.5)*7*v,yf(v),z,z*1.3)}}
  /* amas : galerie, égout, pied ; dessus clair, flanc à l'ombre */
  for(const [X,Y,w,h] of [[-14,-92,9,3.4],[13,-92,10,4],[-11,-127.6,9.5,2.6],[10,-127.6,10.5,3.2],[-17,8,14,5],[13,8,17,6.5]]){const H=h*k*(1+.45*big+.15*b),tas=(u,v,dx)=>{const P_=X+dx*w;c.beginPath();c.moveTo(P_-w*u,Y+.6);c.bezierCurveTo(P_-w*u*.6,Y-H*v*.2,P_-w*u*.45,Y-H*v,P_,Y-H*v);c.bezierCurveTo(P_+w*u*.45,Y-H*v,P_+w*u*.6,Y-H*v*.2,P_+w*u,Y+.6);c.fill()};c.globalAlpha=1;c.fillStyle=C[1];tas(1,1,0);c.save();c.beginPath();c.rect(X-w*1.1,Y-20,w*2.2,20.6);c.clip();c.fillStyle=C[2];tas(.8,.98,.12*m);c.fillStyle=C[3];tas(.42,.95,.2*m);c.restore()}
  /* flocons au vent */
  {const r=rnd(71);for(let i=0;i<E.flocons;i++){const v=(T/6.5+r())%1,xx=-m*((r()-.35)*92+v*26)+Math.sin(T*.8+i*1.7)*6,yy=-188+v*196,z=(1.3+r()*1.2)/Math.max(.6,s);c.globalAlpha=Math.sin(v*Math.PI)*.9*k;c.fillStyle=i%3?C[3]:C[2];c.save();c.translate(xx,yy);c.rotate(T+i);c.fillRect(-z*.7,-z*.4,z*1.4,z*.8);c.restore()}}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.7)}
const lp_=(a,b,u)=>a+(b-a)*u;
/* fumée peinte : des voiles qui s'étirent dans le sens du courant, s'élargissent, se croisent et s'effacent ; leurs bords roulent en volutes que le courant emporte. Jamais de boule, jamais de bout pointu.
   R : [n, chemin(u) -> [x, y], largeur(u), force] ; C : du cœur sombre au liseré ; m côté de la lune ; [y0, y1] : la fumée s'efface de y0 à y1 ; vit : vitesse du courant */
function elVoiles(c,R,C,a,m,y0,y1,vit,pli=1){const N=30,trace=G=>{const n=G.length;c.beginPath();c.moveTo((G[n-1][0]+G[0][0])/2,(G[n-1][1]+G[0][1])/2);for(let j=0;j<n;j++){const g=G[j],h=G[(j+1)%n];c.quadraticCurveTo(g[0],g[1],(g[0]+h[0])/2,(g[1]+h[1])/2)}c.fill()},voile=q=>{const g=c.createLinearGradient(0,y0,0,y1),n=parseInt(q.slice(1),16),z=(n>>16)+','+(n>>8&255)+','+(n&255);g.addColorStop(0,'rgba('+z+',1)');g.addColorStop(.45,'rgba('+z+',.62)');g.addColorStop(1,'rgba('+z+',0)');return g},V=C.map(voile);
  for(const [i,ch,la,fo] of R){const P=[];for(let j=0;j<=N;j++){const u=j/N,[X,Y]=ch(u),[X2,Y2]=ch(u+.01),d=Math.hypot(X2-X,Y2-Y)||1;P.push([X,Y,-(Y2-Y)/d,(X2-X)/d,la(u),u])}
    /* un bord : des rouleaux qui montent avec le courant, bossus d'un côté, creusés de l'autre */
    const roul=(u,sg)=>{const q=u*(3.1+.5*(i%3))-T*vit+i*.37+(sg>0?.45:0),v=q-Math.floor(q);return Math.pow(Math.sin(Math.PI*Math.pow(v,1.7)),1)*.5+.18*Math.sin(u*23-T*vit*5+i)},
      bande=(q,al,o,e,k)=>{c.globalAlpha=al*a*fo;c.fillStyle=q;const pt=(p,sg)=>{const w=p[4]*(o+sg*e*(.72+k*roul(p[5],sg)));return[p[0]+p[2]*w,p[1]+p[3]*w]};trace([...P.map(p=>pt(p,-1)),...P.map(p=>pt(p,1)).reverse()])};
    bande(V[2],.34,.05*m,1.18,1.1);bande(V[1],.72,0,.95,1);bande(V[0],.7,-.14*m,.62,.8);
    /* plis : filets clairs couchés dans le courant */
    for(const [o,e,al,q] of [[.62*m,.055,.5,3],[.2*m,.06,.6,2],[-.5*m,.07,.6,2]]){c.globalAlpha=al*a*fo*pli;c.fillStyle=V[q];const pt=(p,sg)=>{const w=p[4]*(o*(1+.55*roul(p[5],1))+.22*Math.sin(p[5]*9-T*vit*4+i*2+o*3)+sg*e*Math.sin(Math.PI*Math.min(1,p[5]*1.05)));return[p[0]+p[2]*w,p[1]+p[3]*w]};trace([...P.map(p=>pt(p,-1)),...P.map(p=>pt(p,1)).reverse()])}}
  c.globalAlpha=1}
/* ---------- VI · l'ombre : une fumée noire ourlée de violet sort de la baie ; elle monte derrière le toit, roule par-dessus la galerie et se défait le long du fût ---------- */
function elOmbre(c,t,f,B_){const E=EL_T.ombre,C=E.c,{x,y,s,n}=t,p=spire(n),b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4),m=x<W/2?1:-1;
  c.save();c.translate(x,y);c.scale(s,s);
  c.save();c.clip(elOut(p),'evenodd');glow(c,0,-128,64,E.rgb,.45*k);
  {const R=[];for(let i=0;i<E.monte;i++){const sd=i%2?1:-1,r=(i>>1)/((E.monte>>1)-1);R.push([i,u=>[sd*(8+(18+7*r)*Math.sin(Math.PI*Math.min(1,.05+u*.95))-13*u*u*(1-r))*(1+.15*b)-m*24*u*u+Math.sin(u*6-T*.85+i*1.7)*6*u,-92-(112+28*big)*(1-.16*r)*u],u=>(2+13*Math.pow(u,.6))*(1+.25*big+.12*b)*k,1])}elVoiles(c,R,C,.92,m,-146,-212-24*big,.4)}
  c.globalAlpha=1;c.restore();
  /* la pierre s'éteint du haut vers le bas */
  c.save();c.clip(p);const g=c.createLinearGradient(0,-180,0,6);g.addColorStop(0,'rgba(8,4,20,'+(.55*k)+')');g.addColorStop(.6,'rgba(10,5,26,'+(.36*k)+')');g.addColorStop(1,'rgba(10,5,26,0)');c.fillStyle=g;c.fillRect(-30,-190,60,200);c.restore();
  c.save();c.clip(B_.porte);c.fillStyle='#0a0418';c.fill(B_.porte);c.globalAlpha=(.5+.25*Math.sin(T*1.5)*Math.sin(T*.7))*k;c.fillStyle='#8a4dff';c.fill(B_.porte);c.globalAlpha=1;c.restore();B_.cloche();
  /* devant : elle roule hors de la baie, passe la galerie, descend et s'efface */
  {const R=[];for(let i=0;i<E.coule;i++){const q=i/(E.coule-1)*2-1,z=(i*.618+.3)%1;R.push([i,u=>[q*(u<.16?lp_(5,21,u/.16):21+13*Math.pow(u,1.3))+Math.sin(u*6-T*.8+i*1.9)*6*u,u<.16?lp_(-99,-91,Math.pow(u/.16,1.6)):-91+(u-.16)/.84*(70+8*z+26*big)],u=>(3+9*Math.pow(u,.7))*(1+.2*big+.15*b)*k,1])}elVoiles(c,R,C,.8,m,-88,-24+20*big,.36,.42)}
  {const r=rnd(53);for(let i=0;i<E.bribes;i++){const v=(T/3.6+r())%1,xx=(r()-.5)*74+Math.sin(T*1.1+i*2)*6,yy=-60-v*(110+20*big),z=(1.4+r()*1.6)*(1-v*.5)/Math.max(.6,s);c.globalAlpha=Math.sin(v*Math.PI)*k;c.fillStyle=i%3?C[3]:C[2];c.save();c.translate(xx,yy);c.rotate(T*1.2+i);c.beginPath();c.moveTo(-z,0);c.lineTo(0,-z*.6);c.lineTo(z,0);c.lineTo(0,z*.6);c.fill();c.restore()}}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.8)}
/* ---------- VII · la lumière : elle n'est pas un mal, elle appelle. La salle du sommet déborde de blanc, des lames sortent des arches, des grains montent. Seulement après la révélation ---------- */
function elLumiere(c,t,f,av){const E=EL_T.lumiere,{x,y,s,n}=t,k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4),b=elBump(n),pu=.82+.18*Math.sin(T*TAU/HUB_T.beat);c.save();c.translate(x,y);c.scale(s,s);
  if(!av){c.globalCompositeOperation='screen';for(let i=0;i<6;i++){const a=(i-2.5)*.5+Math.sin(T*.21+i)*.05,L=(92+26*big+14*b)*(i%2?.8:1),w=.075+.02*Math.sin(T*.6+i*2),ox=Math.sin(a)*24,oy=-272-Math.cos(a)*6,g=c.createRadialGradient(ox,oy,8,ox,oy,L);g.addColorStop(0,'rgba('+E.rgb+','+(.5*k*pu)+')');g.addColorStop(1,'rgba('+E.rgb+',0)');c.fillStyle=g;c.beginPath();c.moveTo(ox,oy);c.lineTo(ox+Math.sin(a-w)*L,oy-Math.cos(a-w)*L*.62);c.lineTo(ox+Math.sin(a+w)*L,oy-Math.cos(a+w)*L*.62);c.fill()}
    c.restore();return}
  /* trois lames larges descendent des arches vers la mer de nuages : on les voit sur la nuit, jamais sur la lune */
  c.globalCompositeOperation='screen';for(const [a,L,w] of [[-1.05,150,20],[1.05,150,20],[-1.5,120,15],[1.5,120,15]]){const h=a+Math.sin(T*.23+a*3)*.05,ux=Math.sin(h),uy=Math.cos(h),X=Math.sign(a)*38,Y=-262,l=L*(1+.15*big),g=c.createLinearGradient(X,Y,X+ux*l,Y+uy*l);g.addColorStop(0,'rgba('+E.rgb+','+(.5*k*pu)+')');g.addColorStop(1,'rgba('+E.rgb+',0)');c.fillStyle=g;c.beginPath();c.moveTo(X,Y-8);c.lineTo(X+ux*l+uy*w,Y+uy*l-ux*w);c.lineTo(X+ux*l-uy*w,Y+uy*l+ux*w);c.lineTo(X,Y+10);c.fill()}
  {const g=c.createLinearGradient(0,-248,0,-176);g.addColorStop(0,'rgba('+E.rgb+','+(.5*k*pu)+')');g.addColorStop(1,'rgba('+E.rgb+',0)');c.fillStyle=g;c.fillRect(-27,-246,54,72)}
  c.globalCompositeOperation='source-over';const r=rnd(89);for(let i=0;i<E.grains;i++){const v=(T/(5+r()*3)+r())%1,xx=(r()-.5)*96*(1-.25*v)+Math.sin(T*.7+i)*5,yy=-236-v*(120+30*big),z=(.8+r()*1.1)/Math.max(.6,s);c.globalAlpha=Math.sin(v*Math.PI)*k;c.fillStyle=i%4?'#ffffff':'#ffe9b8';c.beginPath();c.arc(xx,yy,z,0,TAU);c.fill()}
  c.restore();c.globalAlpha=1;glow(c,x,y-268*s,110*s,E.rgb,.3*k*pu)}
const EL_FN={givre:elGivre,cendre:elCendre,ombre:elOmbre};
