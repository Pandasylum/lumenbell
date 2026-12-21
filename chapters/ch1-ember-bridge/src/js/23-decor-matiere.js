/* Matières des décors refaits du Chapitre I (KT) : pierre de taille, pics, neige posée, lune peinte. Refonte du 21 décembre (planche docs/planches/c1-fonds.html,
   décision docs/decisions/2026-12-21-c1-fonds.md). Tout se dessine une seule fois, dans des bandes de calque réduites à la zone peinte ; k = finesse du calque. */
const KT=(()=>{
const {TAU,rnd,P,B,lg,rect,poly}=DK;
const tr=p=>{const q=new Path2D();p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));q.closePath();return q};
const ligne=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.beginPath();p.forEach((a,i)=>i?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1]));c.stroke()};
/* bande de calque : seulement la zone utile (la mémoire suit la surface peinte) */
const bande=(x0,y0,x1,y1,fn,k)=>{x0=2*Math.floor(x0/2);y0=2*Math.floor(y0/2);const w=2*Math.ceil((x1-x0)/2),h=2*Math.ceil((y1-y0)/2);return{x:x0,y:y0,w,h,e:LB.cacheLayer(w,h,c=>{c.translate(-x0,-y0);fn(c)},{k:k||LB.dpr}),k:k||LB.dpr}};
/* poser une bande. Cuite à l'échelle exacte de l'écran, elle est recopiée au pixel entier, sans lissage (une pose à une fraction de pixel coûte plusieurs fois plus) ; sous un zoom, pose ordinaire.
   Le repère est lu sur le prototype : celui de ctx cache le décalage des ailes (LB.ailes) */
const GT=CanvasRenderingContext2D.prototype.getTransform,ST=CanvasRenderingContext2D.prototype.setTransform;
function pose(c,l){const t=GT.call(c),k=l.k;if(t.b||t.c||Math.abs(t.a-k)>1e-4||Math.abs(t.d-k)>1e-4){c.drawImage(l.e,l.x,l.y,l.w,l.h);return}
  const s=c.imageSmoothingEnabled;ST.call(c,1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.drawImage(l.e,Math.round(l.x*k+t.e),Math.round(l.y*k+t.f));c.imageSmoothingEnabled=s;ST.call(c,t)}
/* pierre de taille : fond en dégradé doux, pierres une à une (ton propre, arête haute claire, joint creux), touches ; o = {cols:[haut,bas], cl, fo, h, w:[min,max], a, seed, lum:'d'|'g'|0} */
function mur(c,x,y,w,h,o){const r=rnd(o.seed||7),hc=o.h||16,[w0,w1]=o.w||[22,46],a=o.a==null?1:o.a,cl=o.cl||'214,204,244',fo=o.fo||'8,6,28';
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=lg(c,0,y,0,y+h,[[0,o.cols[0]],[1,o.cols[1]]]);c.fillRect(x,y,w,h);
  for(let j=0,yy=y;yy<y+h;j++,yy+=hc){let xx=x-r()*w1;while(xx<x+w){const ww=w0+r()*(w1-w0),q=r();
      if(q<.34){c.fillStyle='rgba('+cl+','+(.05+r()*.13)*a+')'}else if(q<.72){c.fillStyle='rgba('+fo+','+(.08+r()*.2)*a+')'}else c.fillStyle='rgba(0,0,0,0)';
      c.beginPath();c.roundRect(xx+1,yy+1,ww-2,hc-2,2);c.fill();
      c.fillStyle='rgba('+cl+','+(.10+r()*.16)*a+')';c.fillRect(xx+2,yy+1.2,ww-4,1.1);c.fillStyle='rgba('+fo+','+.5*a+')';c.fillRect(xx,yy,1.3,hc);
      if(r()<.12){c.fillStyle='rgba('+fo+','+.35*a+')';c.beginPath();c.moveTo(xx+ww-1,yy+1);c.lineTo(xx+ww-7-r()*5,yy+1);c.lineTo(xx+ww-1,yy+5+r()*4);c.fill()}
      xx+=ww}
    c.fillStyle='rgba('+fo+','+.5*a+')';c.fillRect(x,yy+hc-1.2,w,1.3)}
  const n=Math.max(4,w*h/520|0);B(c,null,[x,y,w,h],n,'rgba('+cl+',.075)',(o.seed||7)+3,.1,26,5);B(c,null,[x,y,w,h],n,'rgba('+fo+',.13)',(o.seed||7)+4,.06,32,6);
  if(o.lum){const g=o.lum==='d';c.fillStyle=lg(c,x,0,x+w,0,g?[[0,'rgba('+fo+',.42)'],[.55,'rgba('+fo+',0)'],[1,'rgba('+cl+',.16)']]:[[0,'rgba('+cl+',.16)'],[.45,'rgba('+fo+',0)'],[1,'rgba('+fo+',.42)']]);c.fillRect(x,y,w,h);
    rect(c,g?x+w-2.2:x,y,2.2,h,'rgba('+cl+','+(o.ar==null?.6:o.ar)+')')}
  c.restore()}
/* pic : silhouette cassée, arête centrale en zigzag, versant tourné vers la lune L clair, contreforts, neige en dents. P = {sh, mid, lit, ns, nl, rim} */
function pic(c,x,y,w,h,seed,L,C,ne){const r=rnd(seed),n=8,G=[],D=[],A=[[x,y]];let z=1;
  for(let i=1;i<=n;i++){const u=i/n,e=Math.pow(u,.92);G.push([x-w*.5*e*(1+(r()-.5)*.26*(1-u*.6)),y+h*u+(r()-.5)*h*.05]);D.push([x+w*.5*e*(1+(r()-.5)*.26*(1-u*.6)),y+h*u+(r()-.5)*h*.05]);
    z=-z;A.push([x+z*w*(.018+.05*r())*Math.sqrt(u)+(L[0]>x?-1:1)*w*.07*u,y+h*u])}
  const S=tr([[x,y],...D,...G.slice().reverse()]),dr=L[0]>x,cote=dr?D:G,autre=dr?G:D;
  c.save();c.fillStyle=C.sh;c.fill(S);c.clip(S);poly(c,[...A,...cote.slice().reverse()],C.lit);
  /* contreforts : l'ombre mord le versant clair, la clarté accroche le versant sombre */
  for(let i=1;i<n;i++){const a=A[i],b=A[Math.min(n,i+2)],k=cote[Math.min(n-1,i+1)],m=.32+r()*.4;poly(c,[a,[a[0]+(k[0]-a[0])*m,a[1]+h*(.1+r()*.07)],[a[0]+(k[0]-a[0])*(m*.7),a[1]+h*(.2+r()*.1)],b],C.mid);
    const q=autre[Math.min(n-1,i)],v=.3+r()*.45;if(i%2)poly(c,[[a[0]+(q[0]-a[0])*v,a[1]-h*.02],[a[0]+(q[0]-a[0])*(v+.22),a[1]+h*.13],[a[0]+(q[0]-a[0])*(v+.02),a[1]+h*.19]],C.mid)}
  B(c,null,[x-w/2,y,w,h],Math.min(120,w*h/420|0),C.tl||'rgba(255,226,236,.10)',seed+5,dr?.95:2.2,h*.13,2.6);B(c,null,[x-w/2,y,w,h],Math.min(120,w*h/420|0),C.to||'rgba(14,8,36,.14)',seed+6,dr?2.15:1,h*.15,3.4);
  if(ne){const den=(P0,k,m)=>{const o=[];for(let i=0;i<=m;i++){const u=i/m;o.push([P0[0]+(k[0]-P0[0])*u,P0[1]+(k[1]-P0[1])*u+(i%2?h*(.05+r()*.09):-h*.01*r())])}return o};
    const i0=Math.max(1,Math.round(n*ne)),a=A[i0];const zc=den([a[0],a[1]],cote[i0-1],5),zo=den([a[0],a[1]],autre[i0-1],4);
    poly(c,[...A.slice(0,i0),...zo,...autre.slice(0,i0).reverse(),[x,y]],C.ns);poly(c,[...A.slice(0,i0),...zc,...cote.slice(0,i0).reverse(),[x,y]],C.nl);
    for(let i=1;i<i0;i++){const p=A[i],k=cote[i-1];poly(c,[p,[p[0]+(k[0]-p[0])*.5,p[1]+h*.05],[p[0]+(k[0]-p[0])*.24,p[1]+h*.11]],C.nm||C.ns)}
    for(let i=0;i<4;i++){const p=A[Math.min(n,i0+i)],k=cote[Math.min(n-1,i0+i)],m=.2+r()*.5;poly(c,[[p[0]+(k[0]-p[0])*m,p[1]],[p[0]+(k[0]-p[0])*(m+.13),p[1]+h*.1],[p[0]+(k[0]-p[0])*(m+.03),p[1]+h*.06]],C.nl)}}
  for(let i=1;i<n-1;i++){const p=A[i],q=(i%2?cote:autre)[i],m=.15+r()*.3;ligne(c,[[p[0]+(q[0]-p[0])*m,p[1]+h*.03],[p[0]+(q[0]-p[0])*(m+.16),p[1]+h*.12],[p[0]+(q[0]-p[0])*(m+.2),p[1]+h*.2]],C.fi||'rgba(30,20,62,.28)',1.4)}
  ligne(c,[[x,y],...cote],C.rim,2.2);c.restore();return S}
/* neige posée : coussin à bosses, dessus clair, ventre d'ombre qui déborde en festons */
function coussin(c,x0,x1,y,ep,seed,o){o=o||{};const r=rnd(seed),n=Math.max(2,Math.round((x1-x0)/(o.pas||13))),h=[],b=[];for(let i=0;i<=n;i++){const u=i/n,e=Math.pow(Math.sin(Math.PI*Math.min(.97,Math.max(.03,u))),.35),x=x0+(x1-x0)*u;h.push([x,y-ep*e*(.75+r()*.4)]);b.push([x,y+(o.fe||2)*(.3+r()*1.2)*(i%2?1:.4)])}
  const q=new Path2D();q.moveTo(x0,y);h.forEach((p,i)=>{if(!i)q.lineTo(p[0],p[1]);else{const a=h[i-1];q.quadraticCurveTo((a[0]+p[0])/2,Math.min(a[1],p[1])-ep*.12,p[0],p[1])}});for(let i=n;i>0;i--){const p=b[i],a=b[i-1];q.quadraticCurveTo((a[0]+p[0])/2,Math.max(a[1],p[1])+(o.fe||2),a[0],a[1])}q.closePath();
  c.save();c.fillStyle=o.om||'#7d85bd';c.fill(q);c.clip(q);c.translate(0,-Math.max(1.6,ep*.42));c.fillStyle=o.cl||'#dfe4fb';c.fill(q);c.restore();
  c.strokeStyle=o.li||'rgba(255,248,255,.85)';c.lineWidth=o.lw||1.3;c.beginPath();h.forEach((p,i)=>{if(!i)c.moveTo(p[0],p[1]);else{const a=h[i-1];c.quadraticCurveTo((a[0]+p[0])/2,Math.min(a[1],p[1])-ep*.12,p[0],p[1])}});c.stroke()}
/* plaque de neige ou flaque vue en fuite : contour irrégulier */
function plaque(c,x,y,w,h,seed,cl,om,li){const r=rnd(seed),n=14,p=[];for(let i=0;i<n;i++){const a=i/n*TAU,k=.72+r()*.42;p.push([x+Math.cos(a)*w*.5*k,y+Math.sin(a)*h*k])}
  const q=new Path2D();for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?q.quadraticCurveTo(a[0],a[1],m[0],m[1]):q.moveTo(m[0],m[1])}{const a=p[0],b=p[1];q.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}q.closePath();
  c.save();c.translate(0,h*.34);c.fillStyle=om;c.fill(q);c.restore();c.fillStyle=cl;c.fill(q);if(li){c.save();c.clip(q);c.translate(0,h*.3);c.strokeStyle=li;c.lineWidth=h*.5;c.stroke(q);c.restore()}}
/* lune peinte (celle de la P1), autres tons */
function lune(c,L,C){const [x0,y0,R]=L,m=new Path2D();m.arc(x0,y0,R,0,TAU);c.fillStyle=lg(c,0,y0-R,0,y0+R,[[0,C.t[0]],[.55,C.t[1]],[1,C.t[2]]]);c.fill(m);c.save();c.clip(m);
  [[-.4,-.3,.34,.24,.3],[-.1,-.52,.2,.12,0],[.3,-.2,.26,.2,.5],[-.52,.22,.2,.26,.1],[.05,.28,.3,.17,-.2],[.5,.34,.18,.22,.4],[-.18,.62,.24,.1,0],[.62,-.12,.1,.16,0]].forEach(([x,y,a,b,q],i)=>{c.fillStyle=i%2?C.m[0]:C.m[1];c.beginPath();c.ellipse(x0+x*R,y0+y*R,a*R,b*R,q,0,TAU);c.fill()});
  const n=Math.round(R*.75);B(c,null,[x0-R,y0-R,R*2,R*2],n,C.b[0],9,-.35,R*.34,R*.055);B(c,null,[x0-R,y0,R*2,R],Math.round(n*.6),C.b[1],19,-.35,R*.38,R*.06);
  c.strokeStyle=C.r;c.lineWidth=Math.max(1.4,R*.02);c.beginPath();c.arc(x0,y0,R-1.5,3.4,5.9);c.stroke();c.restore()}
/* sapin : étages de branches, côté éclairé */
function sapin(c,x,y,h,col,lit,sd,ne){const r=rnd(sd),n=5;rect(c,x-h*.02,y-h*.1,h*.04,h*.12,col);for(let i=0;i<n;i++){const u=i/n,w=h*(.24-.17*u)*(.9+r()*.2),yy=y-h*.06-h*.86*u,t=yy-h*(.32-.06*u);poly(c,[[x-w,yy+h*.02],[x-w*.45,yy-h*.03],[x,t],[x+w*.45,yy-h*.03],[x+w,yy+h*.02],[x+w*.3,yy-h*.005],[x-w*.35,yy+h*.012]],col);
    poly(c,lit>0?[[x,t],[x+w*.45,yy-h*.03],[x+w,yy+h*.02],[x+w*.35,yy-h*.03]]:[[x,t],[x-w*.45,yy-h*.03],[x-w,yy+h*.02],[x-w*.35,yy-h*.03]],ne)}}
return{tr,ligne,bande,pose,mur,pic,coussin,plaque,lune,sapin}})();
