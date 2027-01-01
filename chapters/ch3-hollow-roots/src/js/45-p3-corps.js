/* ---------- Bois-Sourd redessiné (planche c3-p3-refonte, 21 déc. 2026) : la souche et le cerf, au niveau du nouveau Veilleur ----------
   Même contrat que B3 (poses, repères, épaules, bouche, ramure aux mêmes endroits) : seuls le dessin et la façon de bouger changent.
   Un seul trait de famille : le brin de racine (rub), un ruban à largeur variable dont l'ombre, le plan clair et l'arête de lune tournent avec sa courbe.
   Pièces rigides cuites une fois (tronc, crâne, ramures, fleurs, sabots) ; corps, encolure, jambes, bras : tracés vivants, d'une seule venue. */
const BN=((SP3,FINT)=>{
const {rnd,cl,sm,ez,ei,beat}=B3,PI=Math.PI,mix=(a,b,u)=>a+(b-a)*u,m2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
/* ---- matières : ombre, aplat, plan clair, arête de lune ; sillon ---- */
const EC={s:'#141412',b:'#42372b',l:'#826f50',h:'#ccc6a0',k:'#0c0e0e',g:'#917d59'},      /* écorce proche */
      EO={s:'#101010',b:'#2c2621',l:'#5a4d38',h:'#9b9777',k:'#0a0c0d',g:'#716046'},      /* écorce dans l'ombre du corps */
      EF={s:'#141615',b:'#29241f',l:'#4b4133',h:'#7f7a63',k:'#0b0e0e',g:'#584d3a'},      /* la même écorce du côté lointain, assombrie : jamais bleue, on la croyait en verre */
      OS={s:'#685a41',b:'#9f9272',l:'#cbc39b',h:'#f6efca',k:'#443928'},      /* os et bois de ramure */
      OF={s:'#40382a',b:'#686049',l:'#8b8468',h:'#aea88a',k:'#2a2419'},      /* le même os, du côté lointain */
     
      CO={s:'#5e432b',b:'#a77f50',l:'#bb9f77',h:'#dccba4',k:'#392917'},      /* cœur du bois, mis à nu */
      MO={s:'#203923',b:'#3f6d35',l:'#71a749',h:'#a2c66e',k:'#142619'};      /* mousse */
const SEV=a=>'rgba(172,208,72,'+a+')',SEH=a=>'rgba(240,255,184,'+a+')',CHA=a=>'rgba(255,178,92,'+a+')';
const LUN=[.42,-.91];
let VITE=false;   /* au galop, les touches légères sont passées : l'œil ne les suit pas */

/* ---- tracés ---- */
/* courbe lisse passant par les points (Catmull-Rom), n pas par segment */
function sp(Q,n){const R=[],N=Q.length;for(let i=0;i<N-1;i++){const a=Q[Math.max(0,i-1)],b=Q[i],d=Q[i+1],e=Q[Math.min(N-1,i+2)];
  for(let j=0;j<n;j++){const u=j/n,v=u*u,w=v*u;R.push([.5*(2*b[0]+(d[0]-a[0])*u+(2*a[0]-5*b[0]+4*d[0]-e[0])*v+(3*b[0]-a[0]-3*d[0]+e[0])*w),.5*(2*b[1]+(d[1]-a[1])*u+(2*a[1]-5*b[1]+4*d[1]-e[1])*v+(3*b[1]-a[1]-3*d[1]+e[1])*w)])}}
  R.push(Q[N-1].slice());return R}
const spc=(Q,n)=>{const N=Q.length,E=[Q[N-1]].concat(Q,[Q[0],Q[1]]);return sp(E,n).slice(n,n*(N+1))};
const pl=(c,P)=>{for(let i=0;i<P.length;i++)i?c.lineTo(P[i][0],P[i][1]):c.moveTo(P[i][0],P[i][1])};
const fil=(c,P,f)=>{c.fillStyle=f;c.beginPath();pl(c,P);c.closePath();c.fill()};
/* fuseau : un pli ou une arête, plein au milieu, effilé aux deux bouts */
const fus=(c,Q,w,f)=>{const n=Q.length;if(n<3)return;const A=[],B=[];for(let i=0;i<n;i++){const a=Q[i?i-1:0],b=Q[i<n-1?i+1:n-1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=w*.5*Math.pow(Math.sin(PI*(.02+.96*i/(n-1))),.75);A.push([Q[i][0]-dy/l*h,Q[i][1]+dx/l*h]);B.push([Q[i][0]+dy/l*h,Q[i][1]-dx/l*h])}fil(c,A.concat(B.reverse()),f)};
const tr=(c,P,s,w)=>{c.strokeStyle=s;c.lineWidth=w;c.beginPath();pl(c,P);c.stroke()};
/* largeur au point u : valeurs réparties le long du brin */
const wat=(W,u)=>{const x=u*(W.length-1),i=Math.min(W.length-2,Math.floor(x)),f=x-i,g=f*f*(3-2*f);return W[i]+(W[i+1]-W[i])*g};
/* le brin : P points, W demi-largeurs réparties, o = {n: sillons, seed, rim, warm, L, li, sh, plat} */
function rub(c,P,W,p,o){o=o||{};const n=P.length;if(n<2)return null;const L=o.L||LUN,A=[],B=[],N=[],H=[],S=[];
  for(let i=0;i<n;i++){const a=P[i?i-1:0],b=P[i<n-1?i+1:n-1];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1,w=wat(W,i/(n-1));dx/=l;dy/=l;N.push([-dy,dx]);H.push(w);A.push([P[i][0]-dy*w,P[i][1]+dx*w]);B.push([P[i][0]+dy*w,P[i][1]-dx*w]);S.push(-dy*L[0]+dx*L[1])}
  const at=(i,v)=>[P[i][0]+N[i][0]*H[i]*v,P[i][1]+N[i][1]*H[i]*v];
  c.fillStyle=p.b;c.beginPath();pl(c,A);for(let i=n-1;i>=0;i--)c.lineTo(B[i][0],B[i][1]);c.closePath();
  if(W[0]>3&&!o.sec){c.moveTo(P[0][0]+H[0],P[0][1]);c.arc(P[0][0],P[0][1],H[0]*.98,0,7)}c.fill();
  /* une bande : du bord v=±1 vers l'intérieur, large de k fois l'orientation de la face (s) */
  const bande=(sg,k,m,f)=>{c.beginPath();let on=false;for(const e of[1,-1]){const D=[];let mxx=0;for(let i=0;i<n;i++){const q=Math.max(0,sg*e*S[i]-m)*k;mxx=Math.max(mxx,q);D.push(at(i,e*(1-q)))}if(mxx<.03)continue;on=true;const E=e>0?A:B;pl(c,E);for(let i=n-1;i>=0;i--)c.lineTo(D[i][0],D[i][1]);c.closePath()}if(on){c.fillStyle=f;c.fill()}};
  if(o.sh!==0)bande(-1,o.sh||.95,.02,p.s);
  if(o.li!==0)bande(1,o.li||.62,.12,p.l);
  /* matière peinte : des touches larges, un ton à côté, couchées dans le fil du bois ; elles débordent un peu l'une sur l'autre comme à la gouache */
  const gros=o.n&&n>6&&H[n>>1]>5,cote=S[n>>1]>=0?1:-1;
  if(gros&&!VITE){const r=rnd((o.seed||1)*57+3),al=c.globalAlpha,m=Math.min(4,1+o.n);for(let k=0;k<m;k++){const v=-.7+1.4*r(),i0=Math.floor(r()*n*.6),i1=Math.min(n-1,i0+4+Math.floor(r()*n*.32)),e=v*S[i0]>0,Q=[];for(let i=i0;i<=i1;i++)Q.push(at(i,v+(i-i0)*.012));c.globalAlpha=al*(.3+.3*r());fus(c,Q,H[i0]*(.3+.3*r()),e?p.l:p.s)}c.globalAlpha=al}
  /* plis : peu nombreux, en fuseau, chacun doublé côté lune d'une arête claire plus large que lui */
  /* plis : peu nombreux, en fuseau. Côté lune, un grand pan clair et une seule arête franche ; côté ombre, un pli large et sourd, sans clair */
  if(o.n){const r=rnd((o.seed||1)*31+7);
    if(!gros){for(let k=0;k<o.n;k++){const v=-.4+.8*(k+.5)/o.n,Q=[];for(let i=Math.floor(r()*n*.25),e=Math.floor(n*(.7+r()*.3));i<e;i++)Q.push(at(i,v));fus(c,Q,Math.max(1.2,H[n>>1]*.2),p.k)}}
    else{const pli=(v0,a,b,w,f)=>{const ph=r()*6,Q=[];for(let i=Math.floor(a*(n-1)),e=Math.ceil(b*(n-1));i<=e;i++)Q.push(at(i,v0+Math.sin(i*.45+ph)*.05));fus(c,Q,H[n>>1]*w,f)};
      const d=r()*.12;pli(cote*(.34+d),.04,.9+r()*.1,.5,p.l);if(p.g)pli(cote*(.5+d),.1+r()*.1,.72+r()*.2,.24,p.g);
      pli(cote*(.08+d),.02,.96,.15,p.k);pli(-cote*(.42+d),.12+r()*.2,.98,.34,p.s);if(o.n>2)pli(-cote*.16,.3+r()*.15,.98,.1,p.k)}}
  if(o.warm){const M=[-.95,-.3];c.beginPath();let on=false;for(const e of[1,-1]){const d=[];let mm=0;for(let i=0;i<n;i++){const q=Math.max(0,e*(N[i][0]*M[0]+N[i][1]*M[1])-.35)*.34;mm=Math.max(mm,q);d.push(at(i,e*(1-q)))}if(mm<.02)continue;on=true;pl(c,e>0?A:B);for(let i=n-1;i>=0;i--)c.lineTo(d[i][0],d[i][1]);c.closePath()}if(on){c.fillStyle=CHA(o.warm);c.fill()}}
  if(o.rim!==0)bande(1,(o.rim||1)*Math.min(.36,2.3/Math.max(2,Math.max(...W))),.2,p.h);
  return{at,A,B,n}}
/* une forme pleine : aplat, plans découpés dedans, arête de lune ; F = points du contour, D = [[points, couleur], …] */
function forme(c,F,col,D,h,hw){const p=new Path2D();F.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();c.fillStyle=col;c.fill(p);
  if(D||h){c.save();c.clip(p);for(const [Q,k] of D||[])fil(c,Q,k);if(h){c.translate(-LUN[0]*(hw||1.6),-LUN[1]*(hw||1.6));const q=new Path2D();q.rect(-2e3,-2e3,4e3,4e3);q.addPath(p);c.fillStyle=h;c.fill(q,'evenodd')}c.restore()}return p}
/* mousse : celle de la plante commune (LB.matiere, 29-matiere-plante.js) : des touffes serrées, sombres dessous, claires vers la lune, qui suivent le bois et laissent pendre quelques brins. x, y milieu du bas, w largeur, h hauteur ;
   cuite une fois par taille et par graine, puis posée ; p : les tons (rien : la mousse vive) */
const MOV=['#0d150f','#1c2b1a','#33482a','#566f38','#86994f','#bcc684'],TOUF=new Map();
const cuitTouffe=(w,seed,p)=>{const W=Math.max(8,Math.ceil(w/6)*6),k=p&&p!==MO?p.b:'',id=W+'/'+seed+k;let e=TOUF.get(id);if(!e){TOUF.set(id,e=touffe(W,seed,k?[p.k,p.s,p.b,p.l,p.h,p.h]:MOV));e.W=W}return e};
function mousse(c,x,y,w,h,seed,p){const e=cuitTouffe(w,seed,p),u=w/e.W;c.save();c.translate(x,y);c.scale(u,h/e.H);put_(c,e);c.restore()}
function touffe(W,seed,n){const H=10,r=rnd(seed*53+5),z=LB.matiere,dos=u=>-H*(.95-.95*u*u)*(.75+.25*Math.sin(u*5+seed)),L=[];
  const e=spr(-W*.54,-H*1.5,W*.54,H*1.8,c=>{const lit=(m,v,a,d,q)=>{const B=[];for(let i=0;i<m;i++){const u=-1+2*(i+.2+.6*r())/m,t=r();B.push([u*W*.5,dos(u)*(1-t*(q||.9))+2.5+d,(1.5+1.7*r())*(1-.45*u*u)])}z.nuage(c,n,B,v,a);return B};
    const m=Math.round(W*.95),n0=Math.round(W*.55),A=[],Z=[];
    /* le corps : un bord net fait de brins, jamais un nuage */for(let i=0;i<=n0;i++){const u=-1+2*i/n0,X=u*W*.5;A.push([X-.9,dos(u)+1.6],[X+(r()-.3)*1.6,dos(u)-.4-1.9*r()*(1-u*u)]);Z.push([X+.9,2.2],[X+(r()-.5)*1.5,2.6+3.4*r()*(1-u*u)])}
    fil(c,A.concat(Z.reverse()),z.T(n,.14));c.globalCompositeOperation='source-atop';lit(m,.24,1,.3);lit(m,.36,.9,-.5,.75);lit(Math.round(m*.7),.52,.8,-1.6,.5);c.globalCompositeOperation='source-over';
    /* les brins pendent, chacun à sa longueur, du bas de la touffe */c.lineCap='round';for(let i=0,q=Math.round(W*.34);i<q;i++){const u=-.86+1.72*(i+r())/q,X=u*W*.5,l=(3+9*r()*r())*(1-.5*u*u),b=(r()-.5)*2.4;c.strokeStyle=z.T(n,.24+.3*r());c.lineWidth=.8+.7*r();c.beginPath();c.moveTo(X,1.4);c.quadraticCurveTo(X+b,1.4+l*.6,X+b*.4,2+l);c.stroke()}
    /* la lune sur le dessus : pointes courtes, pas un trait */for(let i=0,q=Math.round(W*.7);i<q;i++){const u=-.9+1.8*r(),X=u*W*.5+1.4,Y=dos(u)+1.2+3.4*r()*r();c.strokeStyle=z.T(n,.62+.3*r(),.85);c.lineWidth=.7+.4*r();c.beginPath();c.moveTo(X,Y+1.2);c.lineTo(X+.5+(r()-.5)*1.6,Y-1-1.6*r());c.stroke()}},2.6);e.H=H;return e}
/* éclat de bois dressé (couronne brisée) : face d'écorce, face de cœur du bois */
function eclat(c,x,y,w,h,ln,k){const t=[x+ln,y-h];fil(c,[[x-w/2,y+4],[t[0]-w*.12,t[1]+h*.18],t,[x+w*.1,y+4]],k?EC.b:EO.b);fil(c,[[x+w*.02,y+4],[t[0]-w*.02,t[1]+h*.1],t,[t[0]+w*.16,t[1]+h*.3],[x+w/2,y+4]],k?CO.b:'#805e38');
  if(k){fil(c,[[x+w*.2,y+4],t,[t[0]+w*.16,t[1]+h*.3],[x+w/2,y+4]],CO.l);tr(c,[[t[0],t[1]],[t[0]+w*.16,t[1]+h*.3],[x+w/2,y+2]],CO.h,1.2)}}
/* sprite */
const TR=LB.mem.tracker();
function spr(x0,y0,x1,y1,fn,k){k=k||2.2;const e=TR.add(document.createElement('canvas'));e.width=Math.ceil((x1-x0)*k);e.height=Math.ceil((y1-y0)*k);const c=e.getContext('2d');c.setTransform(k,0,0,k,-x0*k,-y0*k);c.lineJoin='round';c.lineCap='round';fn(c);return{e,x0,y0,w:x1-x0,h:y1-y0}}
/* pinceau sec sur une pièce cuite (jamais hors de sa forme) : lumière de lune en haut, ombre bleue au pied, ambre côté lanterne ; mêmes touches que les fonds (LB.da.brush) */
function peindre(c,x,y,w,h,sd,ang,k){const B=LB.da.brush,L=Math.max(26,w*.11);c.save();c.globalCompositeOperation='source-atop';
  B(c,null,[x+w*.3,y,w*.7,h*.6],Math.round(26*k),'rgba(226,230,200,.13)',sd,ang,L,7);B(c,null,[x,y+h*.35,w,h*.65],Math.round(34*k),'rgba(12,34,46,.2)',sd+1,ang,L*1.1,9);
  B(c,null,[x,y,w,h],Math.round(24*k),'rgba(120,150,146,.12)',sd+2,ang,L*.8,5);B(c,null,[x,y+h*.1,w*.42,h*.8],Math.round(16*k),'rgba(226,160,92,.13)',sd+3,ang,L*.7,5);B(c,null,[x,y,w,h],Math.round(30*k),'rgba(236,224,186,.16)',sd+4,ang,L*.5,1.5);c.restore()}
const put_=(c,s)=>c.drawImage(s.e,s.x0,s.y0,s.w,s.h),put=(c,s)=>put_(c,CF3.sou(s,SP));   /* la hache en ôte (29-contres-ultimes.js) */

/* ================= la ramure ================= */
/* perche en lyre, andouillers qui partent du bord d'attaque et remontent, trois pointes en couronne ; pal 4 (grow) : plus longue, épines */
function ram(base,s,ax,back,len,wk,grow){const g=grow?1.16:1,end=[base[0]+s*ax*78+back,base[1]-190*len*g],ct=[base[0]+s*ax*118+back*.3,base[1]-64*len*g],bm=[],tips=[],seg=[];
  for(let i=0;i<=26;i++){const u=i/26,v=1-u;bm.push([v*v*base[0]+2*v*u*ct[0]+u*u*end[0]-s*ax*7*Math.sin(u*PI*2),v*v*base[1]+2*v*u*ct[1]+u*u*end[1]])}
  seg.push({P:bm,W:[8.5*wk,7.2*wk,6*wk,5*wk,3.6*wk,.8*wk]});tips.push(bm[26]);
  /* [place, départ (vers l'extérieur +), arrivée, longueur, courbure] */
  [[.10,1.0,.25,50,.5],[.30,-.75,-.1,52,.7],[.50,-.85,-.2,50,.75],[.68,-.9,-.3,40,.6],[.70,.7,.1,30,.4],[.85,-.8,-.25,26,.4]].forEach(([f,a0,a1,l,k])=>{const i=Math.round(f*26),q=bm[i],L=l*len*g,P=[];let x=q[0],y=q[1];for(let j=0;j<=10;j++){const u=j/10,a=-PI/2+s*mix(a0,a1,Math.pow(u,k));P.push([x,y]);x+=Math.cos(a)*L/10*(.35+.65*ax);y+=Math.sin(a)*L/10}
    seg.push({P,W:[5.4*wk,4*wk,2.7*wk,.5*wk],i});tips.push(P[10])});
  if(grow){const r=rnd(Math.round(base[0]*7+s*3+900));for(let k=0;k<11;k++){const sg=seg[k%4],n=sg.P.length,i=2+Math.floor(r()*(n-5)),q=sg.P[i],z=sg.P[i+1],dx=z[0]-q[0],dy=z[1]-q[1],l=Math.hypot(dx,dy)||1,sd=k%2?1:-1,h=10+r()*9;seg.push({P:[q,[q[0]-dy/l*sd*h*.5+dx/l*4,q[1]+dx/l*sd*h*.5+dy/l*4],[q[0]-dy/l*sd*h+dx/l*9,q[1]+dx/l*sd*h+dy/l*9]],W:[2.6*wk,1.6*wk,.3],ep:1})}}
  /* fleurs : posées sur les pointes et le long des andouillers ; seuil = ordre dans lequel le vortex les prend (les pointes d'abord) */
  const fl=[],r=rnd(Math.round(base[0]*13+s*7+77));seg.forEach((sg,j)=>{if(sg.ep)return;const m=j?2:4;for(let k=0;k<m;k++){const u=j?1-k*.42:1-k*.2,q=sg.P[Math.round(u*(sg.P.length-1))];fl.push({p:[q[0]+(r()-.5)*7,q[1]+(r()-.5)*6],s:(j?7.4:8)*(1-k*.13)*(.85+r()*.35),a:r()*6.28,v:Math.floor(r()*3),k:0,ph:r()*6})}});
  const o=fl.map((f,i)=>[f.p[1],i]).sort((a,b)=>a[0]-b[0]);o.forEach(([,i],z)=>{fl[i].k=z/o.length});
  /* mousse pendante : points d'attache */
  const mo=[[1,.45],[2,.3],[3,.35]].map(([j,u],i)=>{const sg=seg[j];return{p:sg.P[Math.round(u*(sg.P.length-1))],L:26+i*9,ph:i*1.9}});mo.push({p:bm[9],L:40,ph:4.1});
  return{seg,bm,fl,mo,base,s,wk}}
function ramPeint(c,G,p){const b=G.base,w=G.wk;
    G.seg.slice(1).forEach((s,i)=>rub(c,s.P,s.W,p,{sec:1,n:s.ep?0:1,seed:i+3,li:.8,rim:1.3}));
    rub(c,G.bm,G.seg[0].W,p,{sec:1,n:3,seed:9,nl:1,li:.8,rim:1.3});
    /* fourches fondues : le plan clair passe d'un seul trait de l'andouiller à la perche */
    G.seg.slice(1).forEach(s=>{if(s.ep)return;const q=s.P[0],z=s.P[2];c.fillStyle=p.b;c.beginPath();c.ellipse(q[0],q[1],s.W[0]*.92,s.W[0]*.8,Math.atan2(z[1]-q[1],z[0]-q[0]),0,7);c.fill()});
    /* perlures près de la meule */
    const r=rnd(77);for(let i=0;i<9;i++){const q=G.bm[1+Math.floor(r()*6)],d=(r()-.5)*7*w;c.fillStyle=i%2?p.l:p.s;c.beginPath();c.ellipse(q[0]+d,q[1]+d*.4,1.7,1.1,.4,0,7);c.fill()}
    /* meule : une couronne de perles d'os */
    const a=Math.atan2(G.bm[1][1]-b[1],G.bm[1][0]-b[0])+PI/2;c.save();c.translate(b[0],b[1]);c.rotate(a);c.fillStyle=p.s;c.beginPath();c.ellipse(0,1,11.5*w*.92,5.6*w,0,0,7);c.fill();for(let i=0;i<7;i++){const x=(-9+i*3)*w;c.fillStyle=i>2?p.l:p.b;c.beginPath();c.ellipse(x,-1.2+Math.abs(i-3)*.7,2.4*w,3.3*w,0,0,7);c.fill()}c.restore()}
function ramSpr(G,p){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;G.seg.forEach(s=>s.P.forEach(q=>{x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}));
  return spr(x0-20,y0-10,x1+20,y1+16,c=>ramPeint(c,G,p),1.9)}

/* ================= fleurs, feuilles, pétales (cuits) ================= */
const PETC=[['#b3918c','#e5d1c7','#fff1e2'],['#aaac88','#d9e0bb','#fbfddf'],['#a894a0','#dcc8d2','#fbeef2']],WILC=[['#322920','#6c5440','#987d5d'],['#2b251f','#594837','#836d52'],['#3a3023','#7a6349','#8f7759']];
function fleurSpr(v,w){return spr(-12,-12,12,12,c=>{const C=(w?WILC:PETC)[v],r=rnd(v*17+(w?5:1)+3);
  if(!w)for(const a of[2.3,-.7]){c.save();c.rotate(a);c.fillStyle='#446d37';c.beginPath();c.moveTo(3,0);c.quadraticCurveTo(8,-4,11.4,0);c.quadraticCurveTo(8,3.4,3,0);c.fill();c.fillStyle='#7fb25c';c.beginPath();c.moveTo(3,0);c.quadraticCurveTo(8,-4,11.4,0);c.closePath();c.fill();c.restore()}
  for(let m=0;m<5;m++){c.save();c.rotate(m*1.2566+(r()-.5)*.2);c.scale(w?1.02:1,w?.62+r()*.3:1);c.fillStyle=C[0];c.beginPath();c.moveTo(0,0);c.bezierCurveTo(3,-6,9.5,-5,9,0);c.bezierCurveTo(9.5,5,3,6,0,0);c.fill();
    c.fillStyle=C[1];c.beginPath();c.moveTo(1,0);c.bezierCurveTo(3,-5.4,9,-4.8,8.6,-.4);c.quadraticCurveTo(6,2.6,1,0);c.fill();c.fillStyle=C[2];c.beginPath();c.moveTo(3.6,-1.6);c.quadraticCurveTo(6.5,-4,8,-1.8);c.quadraticCurveTo(6,-1.4,3.6,-1.6);c.fill();c.restore()}
  c.fillStyle=w?'#1f1b18':'#a36f2b';c.beginPath();c.arc(0,0,2.5,0,7);c.fill();c.fillStyle=w?'#433525':'#f0c04c';for(let i=0;i<5;i++){c.beginPath();c.arc(Math.cos(i*1.26)*1.5,Math.sin(i*1.26)*1.5,.85,0,7);c.fill()}},2.6)}
let SP=null;
const nd=()=>{LB.mem.use('c3-boss');if(!SP)bake()};
LB.mem.set('c3-boss',{uses:SP3.ecrans||['p3'],free:()=>{SP=IT=null;VIE++;LY={};TOUF.clear();TR.free()}});

/* ================= FORME I : la souche ================= */
const BX=8,ORB=[[-17,27],[17,27]],CR=[BX,-224];   /* crâne : repère posé entre les deux meules */
const RAC=[   /* racines du tronc : du haut de la couronne au bout qui court sur les dalles ; du fond vers l'avant */
  [[[-100,-196],[-110,-140],[-124,-84],[-152,-38],[-206,-10],[-268,12]],[15,21,23,22,15,3],1],
  [[[114,-192],[122,-140],[134,-84],[162,-38],[216,-10],[276,12]],[15,21,23,22,15,3],2],
  [[[-88,-204],[-94,-140],[-100,-84],[-118,-34],[-154,2],[-206,25]],[16,21,23,22,15,3],3],
  [[[102,-202],[108,-140],[114,-84],[132,-34],[168,2],[214,25]],[16,21,23,22,15,3],4],
  [[[-64,-208],[-70,-150],[-70,-90],[-78,-38],[-96,4],[-128,30]],[16,20,22,23,17,4],5],
  [[[80,-208],[86,-150],[88,-90],[96,-38],[112,4],[142,30]],[16,20,22,23,17,4],6],
  [[[10,-96],[4,-58],[10,-20],[0,30]],[12,20,21,6],7]];
const LEV=[   /* les deux lèvres de la fente : elles s'écartent autour du crâne et se rejoignent dessous */
  [[[-30,-226],[-46,-196],[-50,-150],[-36,-104],[-24,-62],[-34,-18],[-50,30]],[11,15,17,18,19,20,5],8],
  [[[46,-228],[62,-196],[66,-150],[52,-104],[40,-62],[46,-18],[66,30]],[11,15,17,18,19,20,5],9]];
function tronc(c,lev){
  if(!lev){/* masse du fond, creux de la couronne */
    fil(c,spc([[-196,8],[-150,-24],[-126,-84],[-114,-150],[-108,-204],[-60,-222],[8,-226],[80,-222],[122,-204],[128,-150],[140,-84],[164,-24],[210,8]],5),EO.s);
    /* bord arrière de la couronne brisée, plus loin, dans l'ombre */
    for(const [x,w,h,l] of[[-78,30,34,-3],[-46,24,22,2],[52,26,26,2],[86,28,36,5]])eclat(c,x,-206,w,h,l,0);
    fil(c,spc([[-112,-196],[-60,-214],[8,-218],[76,-214],[126,-196],[70,-184],[8,-180],[-56,-184]],5),'#0b0d0d')}
  /* les racines se nouent, du fond vers l'avant */
  for(const [Q,W,s] of lev?LEV:RAC)rub(c,sp(Q,7),W,s<3?EO:EC,{n:3,seed:s,nl:1,li:.8,sh:.8,warm:(s%2)&&s<8?.3:0});
  if(!lev){/* bord avant de la couronne : sept éclats de tailles inégales, cœur du bois à nu */
    for(const [x,w,h,l] of[[-104,26,30,-5],[-82,28,52,-6],[-58,24,28,2],[70,24,30,-2],[92,30,56,6],[116,24,26,7]])eclat(c,x,-198,w,h,l,1);
    /* une racine passe en travers, du flanc à la dalle */
    rub(c,sp([[-126,-132],[-92,-84],[-44,-56],[14,-44],[64,-22],[104,14]],7),[3,10,12,12,11,3],EC,{n:2,seed:21,nl:1,li:.8});
    /* nœuds du bois : anneaux et creux */
    for(const [x,y,a,k] of[[-86,-62,.3,1],[104,-112,-.2,.85]]){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);c.fillStyle=EC.l;c.beginPath();c.ellipse(1,-1,13,19,0,0,7);c.fill();c.fillStyle=EC.b;c.beginPath();c.ellipse(-.5,1,12,17.5,0,0,7);c.fill();c.fillStyle='#080a0b';c.beginPath();c.ellipse(0,1,7.5,12.5,0,0,7);c.fill();c.strokeStyle=EC.k;c.lineWidth=1.3;c.beginPath();c.ellipse(0,1,15.5,22,0,1.9,4.2);c.stroke();c.restore()}
    /* polypores : trois consoles, bord crème */
    for(const [x,y,w] of[[136,-104,30],[144,-82,24],[134,-66,17]]){c.fillStyle='#463120';c.beginPath();c.ellipse(x,y+3,w/2,w*.26,-.06,0,PI);c.fill();c.fillStyle='#aa7642';c.beginPath();c.ellipse(x,y,w/2,w*.3,-.06,PI,2*PI);c.ellipse(x,y,w/2,w*.13,-.06,0,PI);c.fill();c.fillStyle='#ba915f';c.beginPath();c.ellipse(x+1,y-w*.03,w*.36,w*.2,-.06,PI,2*PI);c.fill();c.strokeStyle='#ecd9a6';c.lineWidth=1.5;c.beginPath();c.ellipse(x,y,w/2,w*.13,-.06,.1,PI-.1);c.stroke()}
    /* mousse : de grands coussins, pas des miettes */
    mousse(c,-96,-190,56,15,1);mousse(c,98,-190,64,16,2);mousse(c,-176,-26,60,12,3);mousse(c,186,-28,58,12,4);mousse(c,-66,2,34,8,5);
    /* le pied entre dans la terre */
    c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(0,-70,0,30);g.addColorStop(0,'rgba(10,24,32,0)');g.addColorStop(1,'rgba(10,24,32,.6)');c.fillStyle=g;c.fillRect(-300,-70,600,110);c.globalCompositeOperation='source-over'}
  else{mousse(c,-40,-214,34,11,6);mousse(c,56,-216,32,11,7);
    /* deux griffes de racine tiennent le crâne par les tempes */
    rub(c,sp([[-52,-158],[-40,-170],[-28,-166],[-22,-154]],6),[7,6.5,4.6,.8],EC,{li:.9});rub(c,sp([[68,-158],[56,-170],[44,-166],[38,-154]],6),[7,6.5,4.6,.8],EC,{li:.9})}}
/* le crâne de cerf, de face : large front, orbites en amande, chanfrein à arête franche ; moitié gauche au clair (lanterne), moitié droite à l'ombre */
function crane(c){const D=[[0,-13],[-19,-12],[-32,2],[-35,20],[-37,36],[-27,48],[-20,64],[-17,88],[-15,104],[-8,113],[0,115]],F=sp(D,5),G=F.slice().reverse().map(q=>[-q[0],q[1]]),K=F.concat(G);
  forme(c,K,OS.b,[
    [G.concat([[0,-13],[5,20],[3,60],[0,115]]).map(q=>q),OS.s],                                                /* moitié à l'ombre */
    [[[4,-14],[22,-12],[31,4],[27,14],[12,12],[5,24],[6,62],[8,92],[1,100],[2,50],[0,10]],'#8e7d59'],            /* arête du nez, côté droit */
    [[[-26,-10],[-6,-14],[-4,10],[-8,34],[-6,72],[-9,96],[-14,88],[-13,62],[-17,46],[-30,40],[-33,20]],OS.l],     /* plan clair */
    [[[-30,36],[-38,34],[-28,50],[-20,66],[-17,92],[-13,92],[-15,66],[-20,50]],OS.s]],OS.h,1.6);
  /* arcades : lourdes, en V */
  for(const g of[-1,1]){c.save();c.scale(g,1);c.fillStyle='#0b0c0c';c.beginPath();c.moveTo(6,30);c.quadraticCurveTo(14,15,29,17);c.quadraticCurveTo(34,26,27,36);c.quadraticCurveTo(14,42,6,30);c.fill();
    c.fillStyle=g<0?OS.l:'#8e7d59';c.beginPath();c.moveTo(3,30);c.quadraticCurveTo(8,14,33,10);c.lineTo(35,18);c.quadraticCurveTo(17,17,8,31);c.closePath();c.fill();if(g<0){c.strokeStyle=OS.h;c.lineWidth=1.3;c.beginPath();c.moveTo(4,27);c.quadraticCurveTo(10,14,33,10);c.stroke()}c.restore()}
  /* fosses nasales */
  c.fillStyle='#0b0c0c';for(const g of[-1,1]){c.save();c.scale(g,1);c.beginPath();c.moveTo(1.6,66);c.quadraticCurveTo(10,72,10.5,92);c.quadraticCurveTo(6,101,1.6,98);c.closePath();c.fill();c.restore()}
  /* suture du front, une fêlure */
  tr(c,[[0,-12],[-1.5,2],[1.4,12],[-.6,24],[.6,40],[0,62]],OS.k,1.3);tr(c,[[-20,-9],[-15,0],[-18,6],[-13,13]],OS.k,1.2);tr(c,[[-19,-9],[-14,0],[-17,6]],OS.h,.7)}
function machoire(c){forme(c,spc([[-15,84],[-13,108],[-7,124],[0,127],[7,124],[13,108],[15,84],[8,96],[0,99],[-8,96]],5),OS.s,[[[[-15,84],[-13,108],[-7,124],[0,127],[-2,110],[-9,98]],'#94835e']],OS.b,1);
  c.fillStyle='#d2caa3';for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*4.4-1.6,101-Math.abs(i));c.lineTo(i*4.4,95-Math.abs(i));c.lineTo(i*4.4+1.6,101-Math.abs(i));c.fill()}}
/* le sol ouvert : dalles soulevées à tranche visible, lèvre de terre, mousse (u : ouverture, hw : demi-largeur du tronc au ras du sol) */
/* un ton par salle : la nuit du combat, le jour de la fin */const PIS=new Map(),pierS=()=>{const C=DV.pal();let o=PIS.get(C);if(!o)PIS.set(C,o=({pal:[DV.mix(C.st[0],'#0b1c24',.42),DV.mix(C.st[1],C.st[0],.2),DV.mix(C.st[2],C.sol[0],.42)],lis:C.rim,nuit:'8,24,32'}));return o};
function pied(c,u,hw){const r=rnd(77);c.lineCap='round';
  for(let i=0;i<8;i++){const sd=i%2?1:-1,x0=sd*(hw-4),L=40+r()*44,y0=7+r()*9;tr(c,[[x0,y0],[x0+sd*L*.5,y0+(r()-.4)*8],[x0+sd*L,y0+(r()-.4)*12]],'rgba(8,22,30,.8)',2.4-i*.15)}
  for(const [x,y,w,h,a] of[[-232,5,46,11,-.3],[-184,12,38,10,.2],[-128,17,32,8,-.12],[104,18,30,8,-.16],[150,14,34,9,.16],[200,11,38,10,-.2],[246,5,46,11,.32]]){const X=Math.sign(x)*Math.max(Math.abs(x)*(.72+.28*u),hw+w*.35),Y=12+(y-12)*u-7*Math.sin(PI*u),A=a*u+(x<0?-.5:.5)*Math.sin(PI*u)*.5;
    /* la dalle cassée commune (LB.pierre.vole), au ton du sol, et son morceau : tailles et assises inégales, jamais une barre */const n=Math.abs(x),pi=pierS();c.fillStyle='rgba(6,14,18,.4)';c.beginPath();c.ellipse(X,Y+h*.7,w*.56,h*.42,0,0,TAU);c.fill();LB.pierre.vole(c,n+3,X,Y,A+(n%3-1)*.14,w*(.36+.03*(n%5)),pi);if(n%4)LB.pierre.vole(c,n+6,X+Math.sign(x)*w*(.5+.05*(n%4)),Y+h*.5,-A*1.6+n,w*.17,pi)}
  const n=13;for(let i=0;i<n;i++){const v=i/(n-1),x=(-1+2*v)*(hw+30)+(r()-.5)*14,q=Math.min(1,Math.abs(x)/(hw+40)),y=14-7*(1-q),w=(30+r()*18)*(.55+.45*u),h=9+r()*5,F=spc([[x-w*.75,y+7],[x-w*.42,y-h*.7],[x+w*.1,y-h],[x+w*.5,y-h*.45],[x+w*.8,y+7],[x,y+10]],4);forme(c,F,i%3?'#20201b':'#2b2820',[[F.map(p=>[p[0]+w*.12,p[1]-h*.75]),'#453d2d']],'#817757',1)}
  if(u>.3)for(const [x,w,s] of[[-190,40,11],[-60,30,12],[66,34,13],[186,42,14]])mousse(c,x*hw/200,17,w*u,8*u,s)}
const HW=rise=>{if(rise>218)return 30+84*Math.max(0,(430-rise)/212);const T=[[-218,112],[-170,120],[-120,128],[-70,146],[-30,176],[-6,206],[6,214]],y=-rise;for(let i=1;i<T.length;i++)if(y<=T[i][0]){const a=T[i-1],b=T[i],q=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,q))}return 214};

/* mémoire des mouvements secondaires : ressorts, pas, tissus ; une par forme. Horloge du jeu ; un saut d'horloge remet à la pose. */
const M0=()=>({t:null,s:{},f:{}});let MS=M0(),MC=M0();
function hor(m,t){const d=m.t==null?-1:t-m.t;m.t=t;m.dt=d<0||d>.12?0:d;m.neuf=d<0||d>.12;return m.dt}
/* ressort : rejoint la cible v ; w pulsation (rad/s), z amortissement */
function res(m,k,v,w,z){let s=m.s[k];if(!s||m.neuf){m.s[k]={x:v,v:0};return v}let d=m.dt;while(d>1e-5){const h=Math.min(d,.008);s.v+=(w*w*(v-s.x)-2*z*w*s.v)*h;s.x+=s.v*h;d-=h}return s.x}
/* brin pendant : trois points, retard croissant ; ax, ay = attache, vx = vitesse de l'attache */
function pend(m,k,x,t,ph,L){let b=res(m,k,x,9,.45);b=x+Math.max(-L*.9,Math.min(L*.9,b-x));return[(b-x)*.35+Math.sin(t*1.3+ph)*L*.05,(b-x)*.8+Math.sin(t*1.3+ph-.5)*L*.11]}

/* l'œil : une amande de sève dans l'orbite, pupille fendue qui suit le Veilleur, lueur cuite */
function oeil(c,x,y,s,a,fl,rg){if(a<=.02)return;c.save();c.translate(x,y);c.scale(fl?-s:s,s);c.globalAlpha=Math.min(1,.55+.45*rg)*a*.75;c.drawImage(SP.lueur.e,-26,-26,52,52);c.globalAlpha=1;
  if(rg>0){for(let i=0;i<2;i++){c.fillStyle=SEV(.5*a*rg*(1-i*.4));c.beginPath();c.moveTo(6,-3+i*3);c.quadraticCurveTo(22,-9-i*3,28+rg*22,-15-i*6);c.quadraticCurveTo(22,-3-i*2,5,2+i*2);c.fill()}}
  const h=Math.max(.06,a);c.rotate(.16);c.scale(1,h);c.fillStyle='#96c644';c.beginPath();c.moveTo(-10,2);c.quadraticCurveTo(-1,-9,11,-4);c.quadraticCurveTo(4,7,-10,2);c.fill();c.fillStyle='#cfe86a';c.beginPath();c.moveTo(-7.4,1.4);c.quadraticCurveTo(0,-6.6,8.6,-3.2);c.quadraticCurveTo(2,4,-7.4,1.4);c.fill();
  c.fillStyle='#fbffdc';c.beginPath();c.moveTo(-4,.4);c.quadraticCurveTo(0,-4.4,4.6,-2.4);c.quadraticCurveTo(1,2,-4,.4);c.fill();c.fillStyle='#293c14';c.beginPath();c.ellipse(-.6,-1,1.1,3,.25,0,7);c.fill();c.restore()}

const WEDGE=(()=>{const p=new Path2D();[[-300,-330],[-16,-330],[-20,-226],[-46,-198],[-70,-166],[-104,-146],[-136,-128],[-300,-116]].forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();return p})();
const EDGE=[[-20,-226],[-34,-206],[-46,-198],[-56,-176],[-70,-168],[-84,-152],[-104,-148],[-118,-134],[-132,-130]];
function plaie(c){/* la couronne arrachée : bois de cœur à nu, échardes nettes, brûlure du coup */
  const lo=EDGE.map((q,i)=>{const f=1-.9*i/(EDGE.length-1);return[q[0]+(13+(i%2)*4)*f,q[1]+(20+(i%3)*5)*f]});c.fillStyle='rgba(10,16,20,.75)';c.beginPath();pl(c,EDGE.concat(lo.map((q,i)=>{const f=1-.9*i/(EDGE.length-1);return[q[0]+11*f,q[1]+17*f]}).reverse()));c.closePath();c.fill();
  fil(c,EDGE.concat(lo.slice().reverse()),CO.b);fil(c,EDGE.concat(EDGE.map((q,i)=>{const f=1-.9*i/(EDGE.length-1);return[q[0]+(6+(i%2)*3)*f,q[1]+(9+(i%2)*3)*f]}).reverse()),CO.l);
  for(let i=1;i<EDGE.length-1;i++){const q=EDGE[i],h=[16,9,22,8,18,10,14][i-1];fil(c,[[q[0]-4,q[1]+5],[q[0]-h*.45,q[1]-h],[q[0]+5,q[1]+3]],i%2?CO.b:CO.l)}
  tr(c,EDGE,CO.h,1.3);for(let i=1;i<lo.length;i+=2)tr(c,[EDGE[i],m2(EDGE[i],lo[i],.8)],CO.s,1.3)}
let IT=null,VIE=0;   /* cuisson en cours (LB.prep) : bake() la finit ; VIE : une cuisson commencée avant une libération ne rend pas ses calques vidés */
const bake=()=>{for(const _ of IT||cuisson());},prepare=()=>SP?[][Symbol.iterator]():IT=cuisson();
function* cuisson(){LB.mem.use('c3-boss');const s={},vie=VIE;
  yield;if(!SP3.cerfSeul)for(const [w,z] of[[34,21],[34,23],[46,25],[46,26],[42,52]])cuitTouffe(w,z);yield;for(const [w,z] of[[58,63],[70,64],[46,65]]){cuitTouffe(w,z);cuitTouffe(w,z,WMO)}
  yield;s.lueur=spr(-26,-26,26,26,c=>{const g=c.createRadialGradient(0,0,0,0,0,26);g.addColorStop(0,'rgba(172,208,72,.6)');g.addColorStop(.4,'rgba(172,208,72,.22)');g.addColorStop(1,'rgba(172,208,72,0)');c.fillStyle=g;c.fillRect(-26,-26,52,52)},1.5);
  yield;s.fl=[0,1,2].map(v=>fleurSpr(v,0));yield;s.fw=[0,1,2].map(v=>fleurSpr(v,1));
  yield;s.pet=PETC.concat(WILC).map(C=>spr(-8,-6,8,6,c=>{c.fillStyle=C[0];c.beginPath();c.moveTo(-7,0);c.bezierCurveTo(-4,-6,6,-5.4,7,0);c.bezierCurveTo(5,5.4,-3,4.6,-7,0);c.fill();c.fillStyle=C[1];c.beginPath();c.moveTo(-6,-.3);c.bezierCurveTo(-3,-5.4,5.6,-5,6.5,-.4);c.quadraticCurveTo(0,2,-6,-.3);c.fill();c.fillStyle=C[2];c.beginPath();c.moveTo(-1,-2.4);c.quadraticCurveTo(3,-4.4,5.6,-1.6);c.quadraticCurveTo(2,-1.4,-1,-2.4);c.fill()},3));
  if(!SP3.cerfSeul){   /* la souche : inutile là où l'on ne montre que le cerf */
  yield;s.dos=spr(-310,-292,320,44,c=>{tronc(c,0);peindre(c,-200,-230,400,250,41,-1.45,1.5)},1.9);yield;s.lev=spr(-120,-250,140,44,c=>{tronc(c,1);peindre(c,-70,-230,150,250,51,-1.5,.6)},1.9);
  yield;s.crane=spr(-44,-20,44,120,c=>{crane(c);peindre(c,-36,-16,72,130,61,1.4,.35)},3);yield;s.mach=spr(-22,78,22,132,machoire,3);
  yield;s.pied=spr(-330,-24,340,44,c=>pied(c,1,206),2);
  yield;s.gL=ram([-17,-4],-1,1,0,1,1.05);yield;s.gR=ram([17,-4],1,1,0,1,1.05);yield;s.aL=ramSpr(s.gL,OS);yield;s.aR=ramSpr(s.gR,OS);
  /* la couronne arrachée : le tronc entaillé, et le morceau (il reste au sol avec son bois) */
  yield;s.dosX=spr(-310,-292,320,44,c=>{c.save();const q=new Path2D();q.rect(-400,-600,900,800);q.addPath(WEDGE);c.clip(q,'evenodd');put(c,s.dos);c.restore();plaie(c)},1.9);
  yield;s.levX=spr(-120,-250,140,44,c=>{c.save();const q=new Path2D();q.rect(-400,-600,900,800);q.addPath(WEDGE);c.clip(q,'evenodd');put(c,s.lev);c.restore()},1.9);
  /* les moitiés passées au loin : la même souche, dans la brume du sous-bois */
  const br=x=>spr(-310,-292,320,44,c=>{put(c,x?s.dosX:s.dos);put(c,x?s.levX:s.lev);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(62,100,108,.72)';c.fillRect(-310,-292,630,336)},1.1);yield;s.br=br(0);yield;s.brX=br(1);
  /* son bois s'est rompu dans la chute : il n'en reste que le départ */
  yield;s.bout=spr(-240,-452,20,-100,c=>{c.save();c.translate(CR[0],CR[1]);const q=new Path2D();pl(q,[[-200,40],[60,40],[60,-60],[-20,-34],[-30,-58],[-37,-42],[-47,-66],[-55,-40],[-200,-46]]);c.clip(q);put(c,s.aL);c.restore();c.save();c.clip(WEDGE);put(c,s.dos);put(c,s.lev);c.restore();c.save();c.translate(2,3);tr(c,EDGE,CO.s,6);tr(c,EDGE,CO.b,3.4);c.restore();tr(c,EDGE,CO.h,1.2)},1.9);
  }
  yield* bakeCerf(s);if(vie===VIE){SP=s;IT=null}}
/* pose du crâne dans la fente : il pend, se tourne, se redresse quand il crie ; il suit le corps avec un temps de retard */
function tete(S,m,t){const roar=Math.max(0,(S.lift||0)/12*(S.trail>0?1:0)),la=res(m,'la',S.lean||0,7,.5),ln=(S.lean||0);
  return{x:(la-ln)*-150+Math.sin(t*.62)*2.2,y:Math.sin(t*1.85-.6)*1.6-Math.min(6,roar*3),a:(ln-la)*1.3+Math.sin(t*.62-.7)*.028,j:res(m,'jw',cl(Math.max(S.jaw||0,(S.trail||0)*.55,Math.abs(ln)*2.2),0,1),16,.6)}}
function drawStump(c,S){nd();const t=S.t,m=MS;hor(m,t);const sx=Math.sin(t*61)*S.shake,sy=Math.cos(t*47)*S.shake*.6;
  if(S.split<=0&&S.rise>0){const hw=HW(S.rise);c.save();c.translate(S.x,S.y);c.fillStyle='#06090b';c.beginPath();c.ellipse(BX,8,hw+10,10,0,0,TAU);c.fill();c.restore()}
  else if(S.split<=0){c.save();c.translate(S.x,S.y);c.fillStyle='rgba(8,24,34,.5)';c.beginPath();c.ellipse(BX,14,286,20,0,0,TAU);c.fill();c.restore()}
  c.save();c.translate(S.x+sx,S.y+sy-S.lift+S.rise);
  if(S.rise>0){c.beginPath();c.rect(-400,-900,800,900-S.rise+10);c.clip()}
  c.transform(1,0,-S.lean,1,0,0);if(S.bs)c.scale(S.bs[0],S.bs[1]);
  const H=tete(S,m,t),X=S.crown>0;
  if(S.lift>0||S.tear>0){const r=rnd(19);for(let i=0;i<10;i++){const x=-180+i*40+r()*10,L=(S.lift+12)*(1-S.tear*r()*.8)+r()*12,w=3+r()*3;rub(c,sp([[x,-6],[x+Math.sin(t*3+i)*4,L*.5],[x+(r()-.5)*18,L+6]],4),[w,w*.8,.5],EO,{li:.8})}}
  const ramure=()=>{if(S.noAnt)return;c.save();c.translate(CR[0]+H.x,CR[1]+H.y+S.antRise);c.rotate(H.a*.8+Math.sin(t*.7)*.008);c.globalAlpha=S.antA==null?1:S.antA;put(c,SP.aR);if(!X){put(c,SP.aL);pendants(c,SP.gL,t,m,'sl',0)}else{moignon(c,-17,-4);CF3.aL=g=>put_(g,SP.aL)}pendants(c,SP.gR,t,m,'sr',0);c.restore()};
  const tetes=(ea)=>{c.save();c.translate(CR[0]+H.x,CR[1]+H.y);c.rotate(H.a);c.save();c.translate(0,H.j*13);c.rotate(H.j*.06);put(c,SP.mach);c.restore();put(c,SP.crane);oeil(c,ORB[0][0],ORB[0][1],.92,ea,false,S.trail);oeil(c,ORB[1][0],ORB[1][1],.92,ea,true,S.trail);c.restore()};
  const ea=S.eyes*B3.blink(t);
  if(S.fend>.01)fendue(c,S,t,m,X,ramure,()=>tetes(ea));else if(S.split<=0){if(S.antRise>40)ramure();put(c,X?SP.dosX:SP.dos);creux(c,S,t);if(S.antRise<=40)ramure();tetes(ea);put(c,X?SP.levX:SP.lev);seve(c,S,t);
    if(X&&S.crownFall<1){const k=S.crownFall||0;c.save();c.translate(mix(WP[0],PSOL[0],ez(k)),mix(WP[1],PSOL[1],ei(k)));c.rotate(mix(0,PROT,ez(k)));c.translate(-WP[0],-WP[1]);put(c,SP.bout);c.restore()}}
  else{const k=S.split;if(!S.noAnt)ramure();
    for(const sd of[-1,1]){c.save();c.translate(sd*190,0);c.rotate(sd*k*.5);c.translate(-sd*190,0);const Z=[[-6,-500],[10,-214],[-10,-168],[14,-122],[-6,-82],[12,-40],[-4,60]];
      /* la tranche : le cœur du bois, clair, dans l'épaisseur de la fente */
      c.save();c.beginPath();pl(c,[[-6,-216],[10,-214],[-10,-168],[14,-122],[-6,-82],[12,-40],[-4,20]].concat([[-4+sd*-9,20],[12+sd*-12,-40],[-6+sd*-13,-82],[14+sd*-13,-122],[-10+sd*-12,-168],[10+sd*-9,-214]]));c.closePath();c.fillStyle=CO.b;c.fill();if(S.fog){c.globalAlpha=S.fog*.72;c.fillStyle='#203835';c.fill()}c.restore();
      c.beginPath();pl(c,[[sd*400,60],[sd*400,-500]].concat(Z));c.closePath();c.clip();
      put(c,X?SP.dosX:SP.dos);if(k<.3)creux(c,S,t);else fil(c,spc([[8,-206],[-34,-190],[-40,-140],[-24,-96],[8,-80],[40,-96],[56,-140],[50,-190]],4),'#080a0b');if(k<.12&&!S.noTete)tetes(ea);put(c,X?SP.levX:SP.lev);tr(c,Z.slice(1,-1),CO.l,2.2);if(S.fog){c.globalAlpha=S.fog;put(c,X?SP.brX:SP.br)}c.restore()}
    }
  c.restore();
  if(S.split<=0){c.save();c.translate(S.x,S.y);if(S.rise>0){const hw=HW(S.rise);if(S.ouv!=null){c.translate(0,14);c.scale(.5+.5*S.ouv,S.ouv);c.translate(0,-14)}pied(c,Math.max(cl((hw-30)/170,0,1),S.ouv!=null?.4*S.ouv:0),hw)}else put(c,SP.pied);c.restore()}}
/* le creux derrière le crâne : noir, une lueur de sève au fond qui respire */
/* elle se fend : deux moitiés qui s'écartent sur leur pied, le cœur de bois clair dans l'épaisseur, le creux noir au fond et la sève qui monte entre les deux */
const FZ=[[6,-300],[8,-214],[2,-176],[9,-138],[3,-98],[9,-64],[3,-34],[7,-10],[5,12]];
function fendue(c,S,t,m,X,ramure,tete){const k=S.fend,A=.078*k,Q=(sd,[x,y])=>{const q=-sd*190,a=sd*A,px=x+q,ca=Math.cos(a),sa=Math.sin(a);return[px*ca-y*sa-q,px*sa+y*ca]};ramure();
  const L=FZ.slice(1).map(p=>Q(-1,p)),R=FZ.slice(1).map(p=>Q(1,p)),n=CREUX.length,
    /* le fond : le creux et la fente ne font plus qu'un trou, la sève y monte et l'éclaire de l'intérieur */
    trou=spc([[8,-214],[-46-10*k,-196],[-54-8*k,-140],[-34-6*k,-92],[-9-9*k,-50],[-4-7*k,10],[14+7*k,10],[19+9*k,-50],[46+6*k,-92],[66+8*k,-140],[58+10*k,-196]],5);
  const fond=()=>{c.save();c.beginPath();pl(c,trou);c.closePath();c.clip();const g=c.createLinearGradient(0,-214,0,10);g.addColorStop(0,'#07090b');g.addColorStop(.35,'#0d160b');g.addColorStop(.75,'#25400f');g.addColorStop(1,'#172a0c');c.fillStyle=g;c.fillRect(-90,-230,200,250);
    c.globalAlpha=Math.min(1,.95*k);c.drawImage(SP.lueur.e,BX-74,-176,148,176);c.globalAlpha=1;
    for(let j=0;j<7;j++){const z=(j+.5)/7*2-1,P=[];for(let i=0;i<=14;i++){const v=i/14,y=8-196*v;P.push([BX+z*(8+9*k+34*Math.sin(Math.min(1,v*1.25)*Math.PI*.62))+2.5*Math.sin(v*7+j*2+t*1.6),y])}flux(c,P,(.55+.45*((j*3)%4)/3)*k,t*1.25,j*.23,2+((j*5)%3)*1.1)}c.restore()};
  for(const lev of[0,1]){for(const sd of[-1,1]){c.save();c.translate(sd*190,0);c.rotate(sd*A);c.translate(-sd*190,0);
      c.beginPath();pl(c,[[sd*400,60],[sd*400,-500],[6,-500]].concat(FZ,[[5,60]]));c.closePath();c.clip();put(c,lev?X?SP.levX:SP.lev:X?SP.dosX:SP.dos);c.restore()}
    if(!lev){fond();
      /* la lèvre de chaque moitié, sous le crâne : le bois déchiré, en éclats couchés dans le fil */
      for(const sd of[-1,1])for(let i=0;i<5;i++){const y=-84+i*19,x=BX+sd*(7+10*k+Math.max(0,-62-y)*.5),l=17+((i*7)%4)*5,w=(3.2+(i*3)%3)*k;fil(c,[[x+sd*6,y-l*.7],[x+sd*(1-5*k),y+l*.15],[x-sd*w,y+l],[x+sd*5,y+l*.55]],i%2?CO.b:CO.s);tr(c,[[x+sd*4,y-l*.5],[x+sd*(1-5*k),y+l*.15],[x-sd*w,y+l]],CO.l,.9)}
      tete()}}
  seve(c,S,t)}
function creux(c,S,t){fil(c,CREUX,'#07090b');const b=.10+.10*beat(t)+.5*(S.vein||0);c.save();c.globalAlpha=Math.min(1,b);c.drawImage(SP.lueur.e,BX-46,-172,92,110);c.restore()}
const CREUX=spc([[8,-226],[-34,-206],[-44,-150],[-30,-100],[8,-74],[44,-100],[60,-150],[52,-206]],5);
function moignon(c,x,y){c.save();c.translate(x,y);fil(c,[[-9,4],[-12,-10],[-6,-6],[-3,-17],[2,-7],[7,-12],[9,4]],OS.b);fil(c,[[0,4],[2,-7],[7,-12],[9,4]],OS.s);tr(c,[[-12,-10],[-6,-6],[-3,-17],[2,-7],[7,-12]],CO.h,1.2);c.restore()}
/* mousses pendantes d'une ramure : fils à trois points, balancés avec retard */
/* lianes : la ronce commune (LB.matiere.ronce), cuite en trois brins, verte ou sèche, proche ou lointaine. Posée en tranches qui se courbent : elle pend toujours vers le sol, rot = de combien son support a tourné */
const LIA=[['#1c2a14','#36501f','#5f8232','#8fb04a','#c2d67c'],['#221b12','#44372a','#6f5b41','#998160','#c0ab86']],LH=56,LN=5;
const pendSpr=(i,w,far)=>spr(-16,-10,16,LH+4,c=>{/* elle passe par-dessus le bois avant de retomber : jamais un bout scié */const P=sp([[-11,9],[-12,-3],[-6,-11],[2,-9]],3).slice(0,-1);for(let k=1;k<=18;k++){const u=k/18;P.push([Math.sin(u*(5+i)+i*2)*9*u*(1.3-u),u*LH*2])}c.scale(.5,.5);LB.matiere.ronce(c,P,4.4,{w1:1.2,ton:LIA[w],seed:7+i*5,t:i*1.7});if(far){c.globalCompositeOperation='source-atop';c.fillStyle='rgba(12,16,14,.42)';c.fillRect(-60,-20,120,200)}},3);
function pendre(c,a,L,d,i,w,far,rot){const k=(w?2:0)+(far?1:0),A=SP.lia[k]||(SP.lia[k]=[]),s=A[i%3]||(A[i%3]=pendSpr(i%3,w?1:0,far)),q=L/LH,g=q<.7?.7:q,n=LN,H=s.e.height/n,h=s.h/n,X=u=>u*(3.31*d[0]-.82*d[1])+u*u*(1.82*d[1]-3.31*d[0]);
  c.save();c.translate(a[0],a[1]);if(rot)c.rotate(-rot);for(let j=0;j<n;j++){const y=(s.y0+h*j)*q,e=h*q,x0=X(j/n),x1=X((j+1)/n);c.save();c.transform(g,0,(x1-x0)/e,1,x0-(x1-x0)/e*y,0);c.drawImage(s.e,0,H*j,s.e.width,H,s.x0,y,s.w,e+.4);c.restore()}c.restore()}
function pendants(c,G,t,m,k,w,far,rot){G.mo.forEach((q,i)=>pendre(c,q.p,q.L*1.45,pend(m,k+i,(m.hx||0),t,q.ph,q.L),i,w,far,rot))}
/* sève : fissures nettes qui suivent les racines ; le flux court dedans au pas de la berceuse */
const VS=RAC.slice(2,6).concat(LEV).map(([Q],i)=>sp(Q.map(q=>[q[0]+(i%2?3:-3),q[1]]),8));
function flux(c,P,a,t,ph,w){if(a<.03)return;const n=P.length;c.lineCap='round';tr(c,P,SEV(a*.55),w);const u=((t/.9+ph)%1.3),i0=Math.max(0,Math.floor((u-.22)*n)),i1=Math.min(n-1,Math.floor(u*n));if(i1-i0>1){const Q=P.slice(i0,i1+1);tr(c,Q,SEV(a),w*1.9);tr(c,Q,SEH(a),w*.8)}}
function seve(c,S,t){const v=Math.max(S.crack||0,S.vein||0);VS.forEach((P,i)=>{const a=Math.max(v*.95,i<2?.16:0);if(a<.03)return;const n=Math.max(3,Math.round(P.length*Math.min(1,.35+v)));flux(c,P.slice(-n),a,t,i*.21,1.5+v)})}

/* ---- le morceau de couronne au sol ---- */
/* il est couché sur sa cassure, au bord du chemin, derrière les villageois qui passent : bas, avec son ombre. PSOL : où il se pose (repère de la souche) */
const PROT=.7,WP=[-124,-128],PSOL=[-392,-18];
function stumpPiece(c,x,y){nd();c.save();c.translate(x,y);c.fillStyle='rgba(8,24,34,.45)';c.beginPath();c.ellipse(84,9,104,8,0,0,TAU);c.fill();c.fillStyle='rgba(8,24,34,.5)';c.beginPath();c.ellipse(80,6,82,5,0,0,TAU);c.fill();c.rotate(PROT);c.translate(-WP[0],-WP[1]);put(c,SP.bout);c.restore()}

/* ---- les bras : un tronc de racines tressées, d'une seule venue de l'épaule aux doigts ---- */
const L1=108,Lb=132;
/* le coude change de côté en COUDE_T s, en passant par le raccourci (le bras tourne sur lui-même) : il sautait d'un côté à l'autre en une image, et la main avec */
const COUDE_T=.2,COT={};
function cote(k,s,t){const m=COT[k]||(COT[k]={s,t}),d=t-m.t;if(d<0||d>.12)m.s=s;else m.s+=Math.max(-2*d/COUDE_T,Math.min(2*d/COUDE_T,s-m.s));m.t=t;return Math.abs(m.s)>=1?s:Math.sin(m.s*PI/2)}
function coude(sh,fi,hint,k,t){let dx=fi[0]-sh[0],dy=fi[1]-sh[1],d=Math.hypot(dx,dy)||1;const mx=L1+Lb-2;if(d>mx){fi=[sh[0]+dx/d*mx,sh[1]+dy/d*mx];dx=fi[0]-sh[0];dy=fi[1]-sh[1];d=mx}
  const a=(L1*L1-Lb*Lb+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-a*a)),ux=dx/d,uy=dy/d,P=[sh[0]+ux*a,sh[1]+uy*a],e1=[P[0]-uy*h,P[1]+ux*h],e2=[P[0]+uy*h,P[1]-ux*h],g=cote(k,Math.hypot(e1[0]-hint[0],e1[1]-hint[1])<Math.hypot(e2[0]-hint[0],e2[1]-hint[1])?1:-1,t);return{el:g===1?e1:g===-1?e2:[P[0]-uy*h*g,P[1]+ux*h*g],fi}}
/* la main : le squelette de LB.mains (paume, quatre doigts à trois phalanges, pouce opposé), en racines. Chaque doigt est une seule racine, du poignet au bout : elle se noue aux jointures et finit en griffe.
   f le poignet, av la direction de l'avant-bras, d0 celle voulue par le geste, op 0 fermée à 1 ouverte, q 0 en l'air (la paume vers nous, le pouce côté corps) à 1 posée (le dos de la main, les doigts arc-boutés sur la dalle à gy) */
const KM=2.05,HMAX=.7,DOS_=[1,.96,1.02,1.04,.98];
function mainPts(f,av,d0,op,q,sd,gy){const tour_=a=>Math.atan2(Math.sin(a),Math.cos(a)),d=av+Math.max(-HMAX,Math.min(HMAX,tour_(d0-av))),F=[];
  if(q<1){const g=.1+1.05*(1-op),s=LB.mains.os3([.05+.5*g,g*1.05,g,g*.97,g*1.02],.2+.16*op),R=LB.mains.tourne(PI-.35),C=Math.cos(d),Z=Math.sin(d);
    [s.pouce,...s.L].forEach((P,j)=>{const V=[[j?9:3,j?(2.5-j)*3.6:5.2,.8]].concat(P.slice(j?0:1)).map(p=>{const v=R(p),l=j&&v[0]>16?16+(v[0]-16)*1.42:v[0],x=l*KM,y=-v[1]*sd*KM;return[f[0]+x*C-y*Z,f[1]+x*Z+y*C]});F.push({P:V,z:j?P[3][2]:9})})}
  if(q>0){/* posée : le poignet tombe d'en haut, les jointures montent, chaque bout griffe la dalle, les doigts du milieu plus près de nous */const x=f[0],y=Math.min(f[1],gy-13);
    [[-1.05,-3,.7],[-.62,4,1],[-.02,8,1.08],[.6,6,1],[1.12,0,.82]].forEach(([u,v,l],j)=>{const o=sd*u,e=(.82+.36*op)*l,k=[x+o*20,y-1-5*(1-u*u)+v*.35],b=[x+o*46*e+sd*2,gy+v],G=[[x+o*11,y-5],k,[mix(k[0],b[0],.52),Math.min(k[1]+3,mix(k[1],b[1],.38))],[mix(k[0],b[0],.86),mix(k[1],b[1],.74)],b];
      if(!j)G.splice(2,1);if(q>=1||!F[j])F[j]={P:G,z:j===2?3:2-Math.abs(u)};else F[j].P=F[j].P.map((p,i)=>m2(p,G[Math.min(i,G.length-1)],q))})}
  /* chaque racine naît dans l'avant-bras : la main n'est pas une pièce rapportée */const A=[Math.cos(av),Math.sin(av)];F.forEach((o,j)=>{const v=(j-2)*-3.4*sd;o.P.unshift([f[0]-A[0]*(50+7*(j%3))-A[1]*v,f[1]-A[1]*(50+7*(j%3))+A[0]*v],[f[0]-A[0]*17-A[1]*v,f[1]-A[1]*17+A[0]*v])});
  return F}
function mainBois(c,F){const O=F.map((_,i)=>i).sort((a,b)=>F[a].z-F[b].z),K=F.map(f=>f.P);
  /* le creux de la paume, entre les racines */const h=LB.mains.coque([K[0][1],K[0][2],K[1][1],K[1][3],K[2][3],K[3][3],K[4][3],K[4][2],K[4][1]]);fil(c,spc(h,3),EC.s);
  for(const j of O){const P=sp(K[j],5),w=DOS_[j]*(j?1:1.06);rub(c,P,[.4,4.4,6.8,7.6,7.8,6.4,5.4,3.6,.4].map(x=>x*w),j===4?EO:EC,{li:.6,sh:.8,rim:1.1,sec:1})}
  /* le fil du bois : deux gerçures par racine, d'un seul trait */c.strokeStyle=EC.k;c.lineWidth=1.1;c.lineCap='round';c.beginPath();for(const j of O){const P=sp(K[j].slice(2),5);for(const [o,a,b] of[[1.9,.04,.62],[-1.4,.3,.86]])for(let i=Math.round(a*P.length),z=i,e=Math.round(b*P.length);i<e&&i<P.length-1;i++){const p=P[i],q=P[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,X=p[0]-(q[1]-p[1])/l*o,Y=p[1]+(q[0]-p[0])/l*o;i===z?c.moveTo(X,Y):c.lineTo(X,Y)}}c.stroke();
  /* les nœuds : une bosse claire à chaque jointure, côté lune */c.fillStyle=EC.l;c.beginPath();for(const j of O)for(const i of j?[3,4]:[3]){const p=K[j][i],q=K[j][i+1],a=Math.atan2(q[1]-p[1],q[0]-p[0]),r=i===3?3.5:2.5;c.moveTo(p[0]+LUN[0]*1.6+Math.cos(a)*r*1.25,p[1]+LUN[1]*1.6+Math.sin(a)*r*1.25);c.ellipse(p[0]+LUN[0]*1.6,p[1]+LUN[1]*1.6,r*1.25,r*.7,a,0,TAU)}c.fill()}
function bras(c,k,a,S,t,vein,m){const sd=k==='L'?-1:1,sh=a.sh,K=coude(sh,a.fi,a.el,k,t),el=K.el,fi=K.fi,dig=a.dig||0,gl=a.gl||0,pl_=cl((fi[1]-gl+34)/28,0,1),gy=9+gl;
  c.save();if(dig>0||fi[1]-gl>-6){c.beginPath();c.rect(-700,-900,1400,900+gy+3+11*(1-cl(dig*4,0,1)));c.clip()}
  const e0=[sh[0]-sd*34,sh[1]+6],b1=m2(sh,el,.5),b2=m2(el,fi,.5),nx=(el[1]-sh[1])/L1,ny=-(el[0]-sh[0])/L1;b1[0]+=nx*sd*5;b1[1]+=ny*sd*5+4;
  const n2x=(fi[1]-el[1])/Lb,n2y=-(fi[0]-el[0])/Lb;b2[0]+=n2x*sd*6;b2[1]+=n2y*sd*6;
  const P=sp([e0,sh,b1,el,b2,fi],7);
  const M=mainPts(fi,Math.atan2(fi[1]-b2[1],fi[0]-b2[0]),Math.atan2(a.dir[1],a.dir[0]),a.open==null?.5:a.open,sm(pl_),sd,gy);
  const W=[34,33,28,23,24,21,17,14,12.5];
  const G=rub(c,P,W,EC,{n:3,seed:k==='L'?31:32,li:.72,sh:.85,rim:1.2,warm:k==='L'?.34:0});
  /* deux racines s'enroulent autour du bras : on ne voit que leur passage devant */
  if(G)for(let q=0;q<2;q++){let Q=[];const f=()=>{if(Q.length>3)rub(c,Q,[2.5,6.4-q,6.4-q,2.5],q?EO:EC,{li:.95,rim:1.4,sec:1});Q=[]};for(let i=3;i<G.n;i++){const u=i/G.n,ph=u*11+q*PI+(k==='L'?0:1.2);if(Math.cos(ph)>-.12)Q.push(G.at(i,Math.sin(ph)*.92));else f()}f()}
  /* coude : un nœud de bois d'où part un moignon de branche, une touffe de mousse */
  {const an=Math.atan2(el[1]-(sh[1]+fi[1])/2,el[0]-(sh[0]+fi[0])/2);c.save();c.translate(el[0],el[1]);c.rotate(an);rub(c,[[10,0],[26,-3],[37,-9]],[8,6,3.4],EC,{li:.9});c.fillStyle=CO.l;c.beginPath();c.ellipse(37,-9,2.2,3.8,-.5,0,7);c.fill();c.restore();mousse(c,el[0]-sd*4,el[1]-20,34,9,sd+22)}
  /* radicelles du coude, en retard sur le geste */
  for(let j=0;j<3;j++){const x=el[0]+(j-1)*11-sd*6,y=el[1]+15,L=30+j*9,d=pend(m,k+'r'+j,x,t,j*1.7,L);rub(c,sp([[x,y],[x+d[0],y+L*.5],[x+d[1],y+L]],4),[2.6,1.9,.4],EO,{li:.7})}
  if(vein>.02&&G){const Q=[];for(let i=2;i<G.n;i++)Q.push(G.at(i,Math.sin(i*.5)*.28));flux(c,Q,vein,t,k==='L'?.1:.5,1.8)}
  mainBois(c,M);
  c.restore();
  /* main enfoncée : la terre se bombe autour du poignet */
  if(dig>0&&fi[1]-gl>8){const x=fi[0],w=Math.min(1,(fi[1]-gl-4)/24);for(const [o,s] of[[-20,1],[18,.9],[0,1.2]]){const F2=spc([[x+o-26*s*w,gy+4],[x+o-12*s,gy-9*w*s],[x+o+8*s,gy-11*w*s],[x+o+27*s*w,gy+4]],4);forme(c,F2,'#26241c',[[F2.map(q=>[q[0]+3,q[1]-6]),'#453d2d']],'#938761',1)}}}
/* l'épaule : trois racines du tronc coulent sur le haut du bras ; arrachée, le cœur du bois reste à vif */
function epaule(c,k,a,st,t){const sd=k==='L'?-1:1,p=k==='L'?[-118,-150]:[122,-140];
  if(st==='torn'){const F=spc([[p[0]-sd*14,p[1]-36],[p[0]+sd*10,p[1]-34],[p[0]+sd*20,p[1]-8],[p[0]+sd*17,p[1]+22],[p[0]-sd*4,p[1]+34],[p[0]-sd*20,p[1]+12]],4);forme(c,F,EO.b,null,EC.l,1.6);
    c.fillStyle=CO.s;c.beginPath();c.ellipse(p[0]+sd*7,p[1],15,25,sd*.16,0,7);c.fill();c.fillStyle=CO.b;c.beginPath();c.ellipse(p[0]+sd*8,p[1]-1,12,21,sd*.16,0,7);c.fill();c.fillStyle=CO.l;c.beginPath();c.ellipse(p[0]+sd*9,p[1]-3,7.5,14,sd*.16,0,7);c.fill();c.fillStyle=CO.s;c.beginPath();c.ellipse(p[0]+sd*9,p[1]-2,2.4,5,sd*.16,0,7);c.fill();
    for(let i=0;i<6;i++){const y=p[1]-17+i*7,L=[9,22,13,17,30,20][i],dr=[-5,2,3,8,17,20][i]+Math.sin(t*1.7+i)*1.2;rub(c,sp([[p[0]+sd*9,y],[p[0]+sd*(9+L*.55),y+dr*.25],[p[0]+sd*(9+L),y+dr]],4),[3.4,2.4,.4],i%2?CO:EC,{li:.8,sec:1})}return}
  if(!a)return;const K=coude(a.sh,a.fi,a.el,k,t),el=K.el,dx=(el[0]-a.sh[0])/L1,dy=(el[1]-a.sh[1])/L1,nx=-dy*sd,ny=dx*sd;
  /* chaque racine se lève du fil du tronc, passe l'épaule, puis court sur le bras et s'y fond avant le coude : jamais une bûche posée dessus */
  const ax=[a.sh[0]-sd*8,a.sh[1]],B=(q,v)=>[a.sh[0]+dx*q+nx*v,a.sh[1]+dy*q+ny*v];
  [[[[-50,96],[-44,52],[-30,18]],24,17,1.05,90],[[[-64,-62],[-52,-36],[-30,-22]],-17,-15,1,96],[[[-60,62],[-52,24],[-34,-2]],3,2,1.12,104]].forEach(([T0,v0,v1,w,l],i)=>{const Q=sp([...T0.map(q=>[ax[0]+sd*q[0],ax[1]+q[1]]),B(18,v0),B(l*.62,(v0+v1)/2),B(l,v1)],5);rub(c,Q,[1.2,8*w,12.5*w,12*w,7.5*w,.8],i?EC:EO,{n:1,seed:40+i,li:.8,rim:1,sec:1})});
  mousse(c,a.sh[0]-sd*16,a.sh[1]-31,46,12,k==='L'?25:26)}
function bras2(c,S,A,vein){nd();const m=MS;c.save();c.translate(S.x+Math.sin(S.t*61)*S.shake,S.y-S.lift+S.rise);
  if(S.rise>0){c.beginPath();c.rect(-500,-900,1000,900-S.rise+10);c.clip()}
  c.transform(1,0,-S.lean,1,0,0);if(S.bs)c.scale(S.bs[0],S.bs[1]);for(const k of['R','L']){const a=A[k],st=(S.sh||{})[k];if(a)bras(c,k,a,S,S.t,vein||0,m);if(st!==0)epaule(c,k,a,st,S.t)}c.restore()}
/* le bras arraché, au sol */
function armDown(c,k,x,y){nd();c.save();c.translate(x+150,y+2);c.fillStyle='rgba(8,24,34,.45)';c.beginPath();c.ellipse(84,16,110,8,0,0,7);c.fill();c.rotate(-1.2*(1-ez(k)));
  const G=rub(c,sp([[0,0],[50,-7],[104,-3],[150,4]],8),[25,22,16,13],EC,{n:3,seed:51,li:.75,sec:1});if(G)for(let q=0;q<2;q++){let Q=[];const f=()=>{if(Q.length>3)rub(c,Q,[2,5,5,2],EC,{li:.95,sec:1});Q=[]};for(let i=2;i<G.n;i++){const ph=i/G.n*8+q*PI;if(Math.cos(ph)>-.1)Q.push(G.at(i,Math.sin(ph)*.9));else f()}f()}
  mainBois(c,mainPts([148,4],0,.12,.62,0,-1,0));
  c.fillStyle=CO.s;c.beginPath();c.ellipse(0,0,11,25,0,0,7);c.fill();c.fillStyle=CO.b;c.beginPath();c.ellipse(-1,-1,9,21,0,0,7);c.fill();c.fillStyle=CO.l;c.beginPath();c.ellipse(-1.6,-2,6,14,0,0,7);c.fill();c.fillStyle=CO.s;c.beginPath();c.ellipse(-1.6,-1,2,5,0,0,7);c.fill();
  for(let i=0;i<4;i++)fil(c,[[-4,-16+i*10],[-16-(i%2)*10,-14+i*9],[-4,-9+i*10]],i%2?CO.l:CO.b);mousse(c,70,-16,42,9,52);c.restore()}

/* ================= FORME II : le cerf ================= */
/* repères du corps (les mêmes qu'avant : bassin, garrot, tête, pieds) ; l'anatomie est celle d'un cerf : épaule, coude, genou, boulet, sabot ; hanche, grasset, jarret, boulet, sabot */
const HIP=[120,-200],N0=[-118,-262],JT=[-84,-98],HSC=1.22;
const JB={fn:{av:1,A:[-112,-204],L:[92,74],foot:[-122,0],far:0},ff:{av:1,A:[-88,-206],L:[92,74],foot:[-80,-9],far:1},hn:{av:0,A:[92,-206],L:[92,96],foot:[118,0],far:0},hf:{av:0,A:[112,-208],L:[92,96],foot:[154,-9],far:1}};
function* bakeCerf(s){
  /* tête de trois quarts : le masque d'os sur le bois sombre, l'œil creux, la joue taillée d'un plan */
  yield;s.tete=spr(-108,-34,34,84,c=>{
    forme(c,spc([[18,-4],[6,-18],[-14,-24],[-34,-19],[-52,-4],[-70,18],[-86,38],[-97,52],[-95,62],[-84,64],[-66,58],[-46,52],[-26,50],[-6,42],[12,26],[21,10]],5),EC.b,[[[[-97,64],[-70,50],[-46,42],[-24,38],[2,26],[24,4],[30,60],[-100,80]],EC.s],[[[18,-6],[4,-22],[-12,-26],[-4,-8],[8,4],[20,6]],EC.l]],EC.h,1.5);
    const M=spc([[2,-15],[-14,-23],[-34,-18.5],[-52,-3.5],[-70,18.5],[-86,38.5],[-97,52],[-93,58],[-80,55],[-64,46],[-50,39],[-36,38],[-22,36],[-11,24],[-4,8]],5);
    forme(c,M,OS.b,[
      [[[2,-15],[-14,-26],[-36,-22],[-56,-6],[-74,16],[-90,36],[-100,52],[-92,52],[-76,34],[-58,13],[-40,-6],[-22,-13],[-6,-8]],'#91835e'],                 /* côté lointain du chanfrein, tourné vers la nuit */
      [[[-6,-9],[-22,-13],[-40,-6],[-58,13],[-76,34],[-92,52],[-84,52],[-66,37],[-50,24],[-42,8],[-26,1],[-8,4]],OS.l],                                      /* arête claire du nez */
      [[[-60,50],[-46,34],[-36,30],[-24,30],[-10,20],[0,20],[-20,46],[-50,52]],OS.s]],OS.h,1.3);                                                              /* dessous de la pommette */
    tr(c,[[-6,-9],[-22,-13],[-40,-6],[-58,13],[-76,34],[-92,52]],OS.h,1.2);
    /* orbite proche : large, sous une arcade lourde ; l'autre se devine derrière l'arête */
    c.fillStyle='#0a0b0b';c.beginPath();c.moveTo(-54,20);c.quadraticCurveTo(-44,4,-24,7);c.quadraticCurveTo(-20,16,-28,23);c.quadraticCurveTo(-42,28,-54,20);c.fill();
    fil(c,[[-58,17],[-44,2],[-22,2],[-18,9],[-26,8],[-42,9],[-55,20]],OS.l);tr(c,[[-58,17],[-44,2],[-22,2]],OS.h,1.4);
    c.fillStyle='#0c0e0d';c.beginPath();c.moveTo(-58,2);c.quadraticCurveTo(-52,-8,-42,-8);c.quadraticCurveTo(-46,-1,-56,6);c.fill();
    /* pommette : un trait franc, puis la joue */
    tr(c,[[-14,26],[-28,33],[-46,34],[-62,45]],OS.k,1.5);tr(c,[[-14,24.4],[-28,31.4],[-46,32.4]],OS.h,.8);
    /* nez, bouche, fêlure */
    c.fillStyle='#0a0b0b';c.beginPath();c.moveTo(-96,50);c.quadraticCurveTo(-88,43,-82,47);c.quadraticCurveTo(-85,54,-93,55);c.fill();
    tr(c,[[-94,61],[-80,59],[-64,53],[-46,47],[-30,46]],EC.k,1.8);tr(c,[[-26,-12],[-33,-2],[-31,4],[-37,8]],OS.k,1.2);tr(c,[[-66,22],[-72,34],[-70,39]],OS.k,1.1);
    /* écorce qui remonte sur le front et la joue */
    fil(c,spc([[4,-16],[-10,-22],[-16,-15],[-8,-9],[-13,-2],[-5,3],[-8,12],[0,16],[10,8],[12,-6]],4),EC.b);fil(c,spc([[4,-16],[-10,-22],[-14,-16],[-4,-12],[6,-6],[10,-8]],4),EC.l);mousse(c,3,-14,24,7,61)},1.9);
  yield;s.mach=spr(-100,30,10,84,c=>{const Q=spc([[-91,58],[-88,67],[-74,70],[-52,63],[-28,58],[-8,46],[-10,38],[-30,46],[-56,54],[-76,60]],5);forme(c,Q,EC.b,[[Q.map(q=>[q[0]+3,q[1]+6]),EC.s]],null);tr(c,[[-89,59],[-76,61],[-56,55],[-30,47]],OS.b,2);for(let i=0;i<4;i++)fil(c,[[-85+i*6,60],[-83+i*6,55.5],[-81+i*6,60.5]],OS.l)},1.9);
  const or_=(p,pi)=>spr(-10,-34,58,22,c=>{const Q=spc([[-4,4],[4,-10],[22,-20],[42,-22],[54,-20],[44,-8],[28,4],[8,10]],5);forme(c,Q,p.b,[[spc([[2,2],[12,-7],[28,-14],[46,-18],[34,-6],[18,3]],4),pi],[[[-4,4],[4,-10],[22,-20],[54,-20],[30,-17],[10,-6]],p.l]],p.h,1.3)},1.9);
  yield;s.or=or_(EC,'#0b0d0d');s.orF=or_(EF,'#0b1313');
  yield;s.lia=[];s.gen=[noeud(1,0),noeud(0,0),noeud(1,1),noeud(0,1)];s.sab=[sabot(0),sabot(1)];
  yield;s.cN=ram([-12,-14],-1,1.05,26,.88,1.12);s.cF=ram([8,-18],1,.72,34,.84,1.0);s.cN2=ram([-12,-14],-1,1.05,26,.88,1.12,1);s.cF2=ram([8,-18],1,.72,34,.84,1.0,1);
  yield;s.rN=ramSpr(s.cN,OS);s.rF=ramSpr(s.cF,OF);s.rN2=ramSpr(s.cN2,OS);s.rF2=ramSpr(s.cF2,OF)}

/* la queue, courte, en racines, qui dépasse de la croupe (Kevin, 28 déc. 2026 : « Tout ok et avec ») */
const queueSpr=()=>spr(-10,-12,40,62,c=>{const B=(Q,W,p,s)=>rub(c,sp(Q,6),W,p,{n:1,seed:s,li:.75,sec:1});B([[-2,0],[12,2],[22,18],[21,46]],[8,8,6,.5],EO,5);B([[-2,-4],[14,-4],[27,12],[30,40]],[7,8,6.5,.5],EC,6);B([[0,-2],[10,3],[17,18],[14,38]],[5,5.5,4.5,.4],EC,7);
  for(const [x,y,l,a]of[[21,24,26,.18],[27,26,28,-.05],[16,24,20,.3],[24,30,28,.05]])fus(c,sp([[x,y],[x-Math.sin(a)*l*.4,y+l*.5],[x-Math.sin(a)*l,y+l]],5),4,x>22?EC.l:EO.b);mousse(c,13,-3,22,7,58)},2.4);
function queue(c,q,a){const s=SP.que||(SP.que=queueSpr());c.save();c.translate(q[0]+3,q[1]-4);c.rotate(a-.22);c.scale(1.15,1.15);put_(c,s);c.restore()}
/* le noeud d'une articulation : une loupe du bois, plus large que la patte, dont les deux bouts s'effilochent dans l'écorce ; av : genou (il bombe devant), sinon jarret (il pointe derrière) */
const GAM=[['#0c0e0e','#1a1713','#42372b','#826f50','#a8956d','#ccc6a0'],['#0a0c0c','#141311','#29241f','#4b4133','#665b46','#7f7a63']];
const noeud=(av,far)=>spr(-24,-32,26,32,c=>{const D=av?[[-9.5,9.5],[-13,11],[-15.5,11.5],[-13.5,11],[-9,9]]:[[-9,9.5],[-11,14],[-11,17.5],[-10.5,13],[-8.5,8.5]],e=(u,i)=>wat(D.map(q=>q[i]),u),P=(u,v)=>[mix(e(u,0),e(u,1),v),-27+54*u];
  LB.bois.de({bois:GAM[far?1:0],fer:GAM[0]}).planche(c,P,64,30,.46,av?3:8,{j:1,noeud:0,bom:1.3});
  /* le coeur du noeud : l'aubier qui bombe, couché dans le fil, fendu en long ; pas de cerne fermé, il ferait un oeil */const x=av?-3:4,b=far?EF:EC,L=(q,w,f)=>fus(c,sp(q.map(z=>[x+z[0],z[1]]),5),w,f);
  L([[1,-17],[-1.5,-8],[-1,2],[2,15]],13,b.b);L([[-1.5,-15],[-4,-7],[-3.4,2],[-.5,11]],6.5,b.l);L([[-3.5,-12],[-5.8,-5],[-5,3]],2.4,b.h);L([[3.4,-15],[6,-6],[5,4],[3,13]],3.4,b.s);L([[1.5,-10],[-.4,-4],[.8,2],[2.4,8]],1.9,b.k);L([[2.6,-7],[1.6,-3],[2.4,2]],1.2,b.g);
  c.globalCompositeOperation='destination-out';for(const s of[-1,1])for(let i=0;i<8;i++){const x=-20+i*5.4,h=6+9*(((i*37+(s>0?11:0))%7)/7);fil(c,[[x-.6,s*33],[x+2.6,s*(27-h)],[x+6,s*33]],'#000')}},3);
/* le sabot : deux onglons séparés par une fente, la couronne d'écorce au-dessus, les deux ergots derrière ; mêmes tons que la patte */
const sabot=far=>spr(-26,-26,22,4,c=>{const p=far?EF:EC,u=far?['#0c0e0e','#1d1a16','#40372b','#6d634b']:['#0a0b0b','#26211a','#5b4e3a','#a2946f'];
  for(const [x,y,z]of[[11,-15,1],[14.5,-12.5,.8]])forme(c,spc([[x-3*z,y-3*z],[x+2*z,y-2*z],[x+4*z,y+5*z],[x,y+4*z]],4),u[1],[[[[x-3*z,y-3*z],[x+1*z,y-3*z],[x+1*z,y+3*z],[x-2*z,y+2*z]],u[2]]],u[3],.7);
  const o=(d,f,l)=>{const F=sp([[d-9,-13.5],[d-13,-8],[d-19,-1.8],[d-19.4,0]],4).concat([[d+2,0]],sp([[d+7,-1],[d+7.5,-7],[d+6,-13]],4));forme(c,F,f,[[[[d-1,-15],[d+9,-15],[d+9,1],[d+2,1]],u[0]],[sp([[d-9,-14],[d-12.4,-8],[d-18,-1],[d-13,-1.4],[d-8,-7],[d-5,-14]],3),l]],u[3],1);
    /* stries de la corne */for(let i=0;i<3;i++)fus(c,sp([[d-6+i*3.4,-11],[d-8.5+i*3.2,-6],[d-11+i*3,-1.5]],4),1,u[0])};
  o(-3.5,u[1],u[2]);/* la fente */fil(c,[[-9,-13],[-5,-13],[-9.5,-4],[-13.4,.3],[-18.5,.3],[-12.6,-6]],'#060808');o(4,u[1],u[2]);
  /* couronne : l'écorce déborde en franges sur la corne */const T=[[-13.5,-13],[-10,-19],[-1,-21],[9,-19],[12.5,-13]],B=[[10,-10.5],[7.5,-13],[4,-9],[1,-12.4],[-3,-8.6],[-6,-12.2],[-10,-9.4]];forme(c,sp(T,4).concat(B),p.b,[[sp(T,4).concat([[4,-14],[-4,-13],[-9,-11.5]]),p.l],[[[3,-22],[14,-20],[13,-8],[6,-12]],p.s]],p.h,1)},3);
const ik2=(A,B,l1,l2,bd)=>{let dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)||1;const dd=Math.max(Math.abs(l1-l2)+2,Math.min(d,l1+l2-.6)),a=(l1*l1-l2*l2+dd*dd)/(2*dd),h=Math.sqrt(Math.max(0,l1*l1-a*a)),ux=dx/d,uy=dy/d;return{K:[A[0]+ux*a-uy*h*bd,A[1]+uy*a+ux*h*bd],F:[A[0]+ux*dd,A[1]+uy*dd]}};
/* une jambe : du haut du membre au sabot, d'un seul tenant ; le sabot fendu mord le sol, son ombre reste dessous quand il se lève */
function jambe(c,D,A,F,S,t,sol,pli){const pp=D.pp||(D.far?EF:EC),lv=cl(-(F[1]-sol)/40,0,1),pa=mix(.34,-1.0,Math.min(1,lv*1.5+(pli||0))),q=23,f=[F[0]+Math.sin(pa)*q,F[1]-Math.cos(pa)*q-3],R=ik2(A,f,D.L[0],D.L[1],D.av?1:-1),K=R.K;f[0]=R.F[0];f[1]=R.F[1];
  const H=[f[0]-Math.sin(pa)*q,f[1]+Math.cos(pa)*q+3];
  const a1=[(A[0]+K[0])/2+(D.av?3:-6),(A[1]+K[1])/2],a2=[(K[0]+f[0])/2+(D.av?1.5:2),(K[1]+f[1])/2],k=D.far?.84:1;
  /* fanon : touffe de radicelles derrière le boulet */
  rub(c,sp([[f[0]+3,f[1]-3],[f[0]+10,f[1]+5],[f[0]+13,f[1]+15]],4),[4*k,3*k,.4],D.far?EF:EO,{li:.7});
  const P=sp([A,a1,K,a2,f,[(f[0]+H[0])/2,(f[1]+H[1])/2]],7),W=(D.av?[25,19,12.5,11.4,8.2,7,8.8,7.2]:[27,20,13,12.2,8.4,7.6,9,7.4]).map(x=>x*k);
  const G=rub(c,P,W,pp,{n:D.far?1:2,seed:D.av?71:72,nl:D.far?0:1,li:.66,sh:.85,rim:D.far?.8:1.15,warm:!D.far&&D.av?.26:0,sec:1});
  /* genou et jarret : un noeud du bois (LB.bois), ses fibres se perdent dans celles de la patte */
  {const an=Math.atan2(f[1]-A[1],f[0]-A[0])-PI/2;c.save();c.translate(K[0],K[1]);c.rotate(an);c.scale(k,k);put_(c,SP.gen[(D.av?0:1)+(D.far?2:0)]);c.restore()}
  if(!D.far&&S.vein>.04&&G){const Q=[];for(let i=2;i<G.n-2;i++)Q.push(G.at(i,.1+Math.sin(i*.6)*.3));flux(c,Q,S.vein*.8,t,D.av?.2:.6,1.4)}
  /* sabot fendu */
  c.save();c.translate(H[0],H[1]);c.rotate((pa-.34)*.75);c.scale(k,k);put_(c,SP.sab[D.far?1:0]);c.restore();
  return R}

/* appuis : un sabot posé ne glisse pas. Quand la pose le veut ailleurs, il fait un pas (il se lève, passe, se pose), un à la fois par paire. m.f en coordonnées du monde. */
function appuis(S,m,want,sol){const sc=S.sc,F={};const pas=S.drop<70&&!S.lie&&!m.neuf&&m.dt>0;
  for(const k of['fn','ff','hn','hf']){const w=[S.x+want[k][0]*sc,want[k][1]],lev=want[k][1]<JB[k].foot[1]-3;let f=m.f[k];
    if(!f||!pas||lev||S.gal>0){m.f[k]={x:w[0],y:w[1],u:-1,ex:w[0],lev};F[k]=[(w[0]-S.x)/sc,w[1]];continue}
    if(f.lev){f.lev=false;f.x=w[0]}
    const pr=m.f[{fn:'ff',ff:'fn',hn:'hf',hf:'hn'}[k]];
    if(f.u<0&&Math.abs(w[0]-f.x)>9&&(!pr||pr.u<0||pr.u>.55)){f.u=0;f.a=f.x}
    if(f.u>=0){f.u=Math.min(1,f.u+m.dt/.24);const e=sm(f.u);f.x=mix(f.a,w[0],e);f.y=JB[k].foot[1]-Math.sin(f.u*PI)*Math.min(26,9+Math.abs(w[0]-f.a)*.35);if(f.u>=1)f.u=-1}else f.y=JB[k].foot[1];
    F[k]=[(f.x-S.x)/sc,f.y]}
  return F}

/* pièces tenues : une pièce presque immobile est peinte une fois à la taille exacte de l'écran, puis reposée au même pixel tant qu'aucun de ses points n'a bougé de TEN (en unités du corps).
   Dès qu'elle bouge vite, ou que la caméra bouge, elle est tracée en direct : le rendu est le même. Q = points qui la définissent, mg = marge autour. */
let LY={};const TEN=.22,VIF=.14;
function tenu(c,vif,nm,Q,bx,ex,draw){const L=LY[nm]||(LY[nm]={q:null,p:null,on:false}),M=vif?null:c.getTransform();if(!M||M.b||M.c){L.on=false;L.p=null;return draw(c)}
  const V=[M.a,M.e,M.f,ex],K=[];for(const q of Q)K.push(q[0],q[1]);
  const ec=(A,lim)=>{if(!A||A.K.length!==K.length)return false;for(let i=0;i<4;i++)if(Math.abs(A.V[i]-V[i])>1e-4)return false;for(let i=0;i<K.length;i++)if(Math.abs(A.K[i]-K[i])>lim)return false;return true};
  const calme=ec(L.p,VIF);L.p={V,K};
  if(!(L.on&&ec(L.q,TEN))){if(!calme){L.on=false;return draw(c)}
    const ox=Math.floor(M.e+bx[0]*M.a),oy=Math.floor(M.f+bx[1]*M.d),w=Math.ceil((bx[2]-bx[0])*M.a)+2,h=Math.ceil((bx[3]-bx[1])*M.d)+2;
    if(!L.e){L.e=TR.add(document.createElement('canvas'));L.e.width=w;L.e.height=h;L.g=L.e.getContext('2d')}else if(L.e.width!==w||L.e.height!==h){L.e.width=w;L.e.height=h}else{L.g.setTransform(1,0,0,1,0,0);L.g.clearRect(0,0,w,h)}
    L.g.setTransform(M.a,0,0,M.d,M.e-ox,M.f-oy);L.g.lineJoin=c.lineJoin;L.g.lineCap=c.lineCap;L.r=draw(L.g);L.ox=ox;L.oy=oy;L.q={V,K};L.on=true}
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(L.e,L.ox,L.oy);c.restore();return L.r}
/* boîte autour d'une liste de points, au pas de 16 pour garder la même toile */
const boite=(Q,l,h,r_,b)=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of Q){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}const f=v=>Math.floor(v/16)*16;x0=f(x0-l);y0=f(y0-h);return[x0,y0,f(x1+r_)+16,f(y1+b)+16]};
function drawStag(c,S){nd();CTN.b0=c.getTransform();const fig=S.t===0,m=fig?M0():MC,t=S.t;hor(m,t);if(fig)m.neuf=true;
  /* corps souple : la pose du jeu donne la cible, l'encolure puis la tête suivent, l'échine ondule au galop */
  const g=S.gal||0,ph=(S.gp||0)*TAU,W=(k,v,w,z)=>S.sec===0?v:res(m,k,v,w,z);
  const pitch=W('p',S.pitch,20,.75)+g*.05*Math.sin(ph+.6),nk=W('n',S.neck,17,.62)-g*.07*Math.sin(ph+1.1),hd=W('h',S.head,14,.5)+g*.06*Math.sin(ph+1.9),drop=S.drop-g*9*Math.max(0,Math.sin(ph))+(g?0:0),bx=S.drop>70?S.bx:W('b',S.bx,16,.8);
  const br=S.br==null?Math.sin(t*1.5):S.br,fx=g*Math.cos(ph+.4)*13+(S.dos||0),pd=g?0:Math.sin(t*.55)*4;   /* fx : dos qui se creuse et s'arrondit ; pd : le poids qui passe d'une hanche à l'autre */
  c.save();c.translate(S.x,S.y);c.scale(S.sc,S.sc);
  const cp=Math.cos(pitch),sn=Math.sin(pitch),fl=x=>{const u=(x+140)/300;return-fx*4*u*(1-u)},tb=p=>{const x=p[0]-HIP[0]+pd*(p[0]<0?.4:1),y=p[1]+fl(p[0])-HIP[1];return[HIP[0]+x*cp-y*sn+bx,HIP[1]+x*sn+y*cp+drop]};
  const want={};for(const k in JB){const f=S.feet[k]||JB[k].foot;want[k]=[f[0]+(S.feet[k]?0:S.bx),f[1]]}
  const F=appuis(S,m,want);
  m.hx=S.x+bx*S.sc;
  const vif=S.sec===0||S.ghost||fig||S.gal>0||S.run||S.lie||c.globalAlpha<1||m.dt>.05,pf=[F.hf,F.ff,F.hn,F.fn],mwz=S.pal>=4;
  /* queue */
  {const q=tb([166,-264]),d=pend(m,'q',q[0],t,2,30),w=Math.max(0,Math.sin(t*.9))**8*Math.sin(t*22)*7;queue(c,q,-(d[1]*.4+w)/42)}
  /* le fond du cerf : ombres, jambes lointaines, torse */
  VITE=S.gal>0;const oT=tb([0,-300]),xT=tb([100,-300]),yT=[0,br*2.2*1.2];
  const fond=c=>{
  /* ombres : une grande sous le corps, une nette sous chaque sabot */
  if(S.drop<200&&!S.vole){c.fillStyle='rgba(10,28,38,'+.3*(S.ob==null?1:S.ob)+')';c.beginPath();c.ellipse(16+bx,3,186,15,0,0,TAU);c.fill();for(const k in F){const h=cl(-(F[k][1]-JB[k].foot[1])/70,0,1);c.fillStyle='rgba(8,24,34,'+(.55*(1-h))+')';c.beginPath();c.ellipse(F[k][0]-2,JB[k].foot[1]+1.5,(17+10*h)*(JB[k].far?.85:1),4*(1-.4*h),0,0,TAU);c.fill()}}
  for(const k of['hf','ff'])jambe(c,JB[k],tb(JB[k].A),F[k],S,t,JB[k].foot[1],S.lie?0:0);
  if(!(S.gal>0))torse(c,oT,xT,br*2.2,mwz)};
  const QF=pf.concat([tb(JB.hf.A),tb(JB.ff.A),oT,xT]);tenu(c,vif||S.drop>70,'fond',QF.concat([yT]),boite([[-186+bx,-338+drop],[210+bx,6]],24,24,24,16),(mwz?1:0)+2*CF3.nc(),fond);
  tronc2(c,S,t,m,tb,br,fl);
  const QP=[F.hn,F.fn,tb(JB.hn.A),tb(JB.fn.A),tb([84,-226]),tb([172,-262]),tb([122,-306])],kf=tenu(c,vif||S.vein>.04,'pres',QP,boite(QP,44,24,28,16),0,c=>{const kh=jambe(c,JB.hn,tb(JB.hn.A),F.hn,S,t,0).K;cuisse(c,tb,kh);return jambe(c,JB.fn,tb(JB.fn.A),F.fn,S,t,0).K});
  const QE=[tb([-66,-298]),tb([-92,-306]),tb([-120,-232]),kf];encolure(c,S,t,m,tb,pitch+nk,hd,br,()=>tenu(c,vif,'epaule',QE,boite(QE,34,20,34,16),0,c=>epaulePlan(c,tb,kf)),vif);
  CF3.plaies(c,tb);
  c.restore();
  VITE=false;
  if(S.antN){const a=S.antN,G=S.grow>.5;c.save();c.translate(a.x,a.y);c.fillStyle='rgba(8,24,34,.4)';if(a.y>480){c.beginPath();c.ellipse(-60,14,120,7,0,0,TAU);c.fill()}c.rotate(a.rot);c.scale(S.sc*HSC,S.sc*HSC);c.translate(12,14);put(c,G?SP.rN2:SP.rN);fleurs(c,G?SP.cN2:SP.cN,t,S,0);c.restore()}}
/* le torse : une corbeille de racines. Dos en deux grosses racines, poitrail profond, ventre relevé, côtes qui ceignent un creux noir */
function corps(c,tb,b,mw){const T=Q=>Q.map(tb);
  const C=T(spc([[-150,-256],[-132,-296],[-96,-318],[-52,-314],[0,-300],[56,-300],[108,-306],[148,-290],[170,-258],[168,-222],[146,-200],[104,-204],[62,-204-b*.2],[14,-190+b*.4],[-36,-176+b],[-84,-166+b],[-124,-178+b*.5],[-150,-212]],4));
  forme(c,C,EO.b,[[C.map((q,i)=>[q[0]+4,q[1]+74]),EO.s]],null);
  /* le creux du flanc, où passe la sève */
  fil(c,T(spc([[-40,-262],[10,-262],[62,-258],[72,-226],[40,-206],[-10,-194+b*.5],[-46,-190+b]],4)),'#090b0c');
  /* côtes */
  for(let i=0;i<5;i++){const x=-44+i*27,u=i/4;rub(c,T(sp([[x+16,-284],[x-2,-250],[x+1,-216+b*.3],[x+18,mix(-184,-204,u)+b*(1-u)]],5)),[5,8.4,7.6,3],i%2?EO:EC,{n:1,seed:80+i,li:.7,sec:1})}
  /* ventre, puis poitrail */
  rub(c,T(sp([[-148,-214],[-118,-184+b*.4],[-70,-176+b],[-14,-185+b*.7],[40,-201+b*.2],[92,-212]],6)),[9,16,17,14,10,5],EO,{n:2,seed:86,li:.6});
  rub(c,T(sp([[-128,-290],[-150,-256],[-152,-222],[-130,-190],[-92,-176+b*.5]],6)),[10,18,19,15,6],EC,{n:2,seed:87,nl:1,li:.7,warm:.4});
  /* l'échine : deux racines maîtresses, de l'encolure à la croupe */
  rub(c,T(sp([[-116,-284],[-66,-292],[-6,-281],[60,-282],[128,-280],[160,-250]],6)),[8,15,14,13,15,6],EC,{n:2,seed:88,nl:1,li:.7});
  rub(c,T(sp([[-128,-292],[-98,-309],[-50,-306],[4,-294],[60,-294],[112,-298],[152,-280],[170,-246]],6)),[6,12,13,12,12,14,14,6],EC,{n:2,seed:89,nl:1,li:.85,rim:1.4});
  /* mousse sur l'échine et ce qui en pend */
  c.save();for(const [x,y,w,h,s] of[[-74,-311,58,11,63],[14,-299,70,11,64],[92,-304,46,9,65]]){const q=tb([x,y]);mousse(c,q[0],q[1],w,h,s,mw?WMO:MO)}c.restore();
}
function torse(c,o,x,b,mw){const k=mw?'to2':'to';if(!SP[k])SP[k]=spr(-186,-338,194,-142,g=>{corps(g,p=>p,0,mw);});c.save();c.transform((x[0]-o[0])/100,(x[1]-o[1])/100,-(x[1]-o[1])/100,(x[0]-o[0])/100,o[0],o[1]);c.scale(1,1+b/128);c.translate(0,300);put_(c,CF3.tor(SP[k]));c.restore()}
/* au repos et au pas, le torse est une pièce préparée (elle respire en s'étirant) ; au galop la même pièce est posée en douze tranches qui suivent la courbe de l'échine */
function torseGal(c,tb,fl,b,mw){const k=mw?'to2':'to';if(!SP[k])SP[k]=spr(-186,-338,194,-142,g=>{const v=VITE;VITE=false;corps(g,p=>p,0,mw);VITE=v});const s=SP[k],d=s.e.width/s.w,N=12,L=s.w/N,o=tb([0,-300]),x=tb([100,-300]),f0=fl(0),f1=fl(100);
  /* rotation seule : on retire la courbe de l'échine des deux repères */
  const an=Math.atan2(x[1]-o[1],x[0]-o[0])-Math.atan2(f1-f0,100),ca=Math.cos(an),sa=Math.sin(an);c.save();c.transform(ca,sa,-sa,ca,o[0]+sa*f0,o[1]-ca*f0);
  for(let i=0;i<N;i++){const a=s.x0+i*L,e=a+L,fa=fl(a),sl=(fl(e)-fa)/L,w=Math.min(L+1,s.x0+s.w-a);c.save();c.transform(1,sl,0,1,0,fa-sl*a);c.scale(1,1+b/128);c.drawImage(s.e,(a-s.x0)*d,0,w*d,s.e.height,a,s.y0+300,w,s.h);c.restore()}
  c.restore()}
function tronc2(c,S,t,m,tb,br,fl){const T=Q=>Q.map(tb),b=br*2.2,mw=S.pal>=4;
  if(S.gal>0)torseGal(c,tb,fl,b,mw);
  if(S.vein>.05||S.pal>=3){c.save();const q=tb([14,-226]);c.globalAlpha=Math.min(.8,.12+S.vein*.7)*(.7+.3*beat(t));c.drawImage(SP.lueur.e,q[0]-74,q[1]-46,148,92);c.restore()}
  if(S.open>0){/* l'écorce du poitrail a éclaté : un trou net, la lanterne éteinte tenue par des racines */
    const q=tb([-66,-220]),k=ez(S.open);c.save();c.translate(q[0],q[1]);c.scale(k,k);const H=spc([[-34,-30],[-14,-46],[10,-40],[30,-44],[42,-18],[36,14],[42,30],[14,40],[-8,36],[-30,38],[-42,10]],4);fil(c,H.map(p=>[p[0]*1.13,p[1]*1.13]),CO.s);fil(c,H.map(p=>[p[0]*1.07+1,p[1]*1.07-1]),CO.b);fil(c,H,'#080a0b');
    c.globalAlpha=Math.min(1,.2+S.vein*.5);c.drawImage(SP.lueur.e,-46,-44,92,88);c.globalAlpha=1;tr(c,H.slice(8,22).map(p=>[p[0]*1.1,p[1]*1.1]),CO.h,1.4);
    if(!S.lanternGone){LB.drawLantern(c,-4,3,0,null,Math.sin(t*1.1)*.05,0);}
    if(S.liens)FC.liens(c,S.liens);else{rub(c,sp([[-38,-26],[-14,-20],[-20,6],[-34,24]],5),[5,4.6,4,1],EC,{li:.9});rub(c,sp([[38,-30],[18,-22],[24,4],[14,34]],5),[5.4,4.6,4,1],EC,{li:.9});rub(c,sp([[-36,26],[-6,20],[22,28]],5),[1,4,5],EC,{li:.9});}
    for(const [x,y,a] of[[-40,-22,3.5],[-12,-46,4.5],[32,-42,5.3],[42,28,.5],[-30,38,2.3]]){c.save();c.translate(x,y);c.rotate(a);fil(c,[[-2,-6],[15,0],[-2,6]],CO.b);fil(c,[[-2,-6],[15,0],[0,-1]],CO.l);c.restore()}
    c.restore()}
  if(S.bloom>0){const r=rnd(909);for(let i=0;i<7;i++){const x=-92+i*30+r()*12,q=tb([x,-315+(x>-40?14:4)]);poser(c,q[0],q[1],.62*cl(S.bloom*1.6-r()*.5,0,1),r()*6+Math.sin(t+i)*.06,i%3,S.pal>=4)}}
  for(let i=0;i<7;i++){const x=-96+i*27,a=tb([x,x<-30?-164+b:mix(-176,-204,(x+30)/110)]),L=18+((i*37)%19),d=pend(m,'v'+i,m.hx,t,i*1.7,L);if(i%3===0){pendre(c,[a[0],a[1]-5],L*1.5,d,i,S.pal>=4,0,0);continue}rub(c,sp([[a[0],a[1]-4],[a[0]+d[0],a[1]+L*.5],[a[0]+d[1],a[1]+L]],3),[3,2.2,.3],EO,{li:.7})}
  /* sève le long des racines maîtresses */
  const v=Math.max(S.vein,S.pal>=4?.34:S.pal>=3?.24:.08);if(CF3.nc()<3)flux(c,T(sp([[-120,-296],[-50,-300],[10,-290],[60,-288],[120,-292],[160,-262]],7)),v,t,0,1.5);flux(c,T(sp([[-150,-240],[-140,-200],[-90,-178],[-10,-186],[70,-206]],7)),v,t,.45,1.5)}
const WMO={s:'#28231b',b:'#594834',l:'#856f4e',h:'#9f9070',k:'#191713'};
/* cuisse et épaule : le muscle est fait de grosses racines qui descendent en éventail et se rejoignent au-dessus du genou ; rien n'est posé dessus */
function cuisse(c,tb,K){const q=(x,y)=>tb([x,y]),z=(u,dx)=>[K[0]+dx,K[1]-u];
  fil(c,spc([q(92,-286),q(140,-300),q(172,-270),q(172,-226),z(34,12),z(30,-10),q(84,-206),q(74,-240)],6),EC.b);
  rub(c,sp([q(152,-292),q(172,-262),q(166,-226),m2(q(150,-196),z(20,10),.45),z(16,7)],7),[8,17,18,12,5],EC,{n:2,seed:91,nl:1,li:.55,sec:1});
  rub(c,sp([q(90,-292),q(80,-256),q(88,-216),m2(q(100,-190),z(26,-8),.5),z(20,-5)],7),[6,14,17,13,5],EC,{n:1,seed:92,nl:1,li:.8,sec:1});
  rub(c,sp([q(122,-306),q(118,-268),q(126,-226),m2(q(126,-188),z(20,2),.5),z(6,2)],7),[9,25,24,15,6],EC,{n:3,seed:93,nl:1,li:.62,rim:1.2,sec:1})}
function epaulePlan(c,tb,K){const q=(x,y)=>tb([x,y]),z=(u,dx)=>[K[0]+dx,K[1]-u];
  rub(c,sp([q(-66,-298),q(-78,-262),q(-94,-226),m2(q(-102,-192),z(30,8),.5),z(20,6)],7),[5,14,16,12,4],EC,{n:1,seed:94,nl:1,li:.5,sec:1});
  rub(c,sp([q(-92,-306),q(-110,-272),q(-120,-232),m2(q(-114,-194),z(26,-2),.5),z(14,0)],7),[6,19,21,14,6],EC,{n:3,seed:95,nl:1,li:.7,rim:1.2,sec:1})}
/* encolure, tête, ramure : même point de tête qu'avant (la bouche et la ramure restent où les sorts les attendent) */
function encolure(c,S,t,m,tb,an,hd,br,ep,vif){const n0=tb(N0),ca=Math.cos(an),sa=Math.sin(an),J=[n0[0]+JT[0]*ca-JT[1]*sa,n0[1]+JT[0]*sa+JT[1]*ca+br*1.2],ha=an+hd+Math.sin(t*.9)*.015,ch=Math.cos(ha)*HSC,sh=Math.sin(ha)*HSC,hp=p=>[J[0]+p[0]*ch-p[1]*sh,J[1]+p[0]*sh+p[1]*ch];
  const g1=tb([-72,-306]),g0=tb([-150,-222]),nu=hp([14,-6]),go=hp([-14,38]);
  /* bords haut et bas : ils se plient avec la tête */
  const up=sp([tb([-52,-288]),g1,m2(m2(g1,nu,.52),[n0[0]+10,n0[1]-60],.22),nu,hp([4,-10])],7),lo=sp([tb([-122,-190]),g0,m2(m2(g0,go,.5),[n0[0]-30,n0[1]-22],.18),go,hp([-10,22])],7),n=up.length,at=(i,v)=>m2(lo[i],up[i],v);
  /* crinière de racines : de longues mèches, qui traînent derrière le geste */
  const mx=J[0]*S.sc+S.x;for(let q=0;q<2;q++)for(let i=0;i<(q?5:8);i++){const e=at(Math.round(5+i*(q?4.1:2.6)),q?.16:.03),L=(q?40:58)*(.75+.25*Math.sin(i*2.3+q))*(1-.05*i),d=pend(m,'c'+q+i,mx,t,i*.9+q*2,L);rub(c,sp([[e[0]+3,e[1]-5],[e[0]+d[0]*.8+3,e[1]+L*.5],[e[0]+d[1]*1.1+1,e[1]+L]],4),q?[6.5,5,.5]:[8,6.4,.5],q?EC:EO,{li:.7,rim:.9,sec:1})}
  const QN=[tb([-52,-288]),g1,nu,hp([4,-10]),tb([-122,-190]),g0,go,hp([-10,22])];tenu(c,vif,'encolure',QN,boite(up.concat(lo),6,6,6,6),0,c=>{
  forme(c,up.concat(lo.slice().reverse()),EC.b,[[lo.concat(up.map((_,i)=>at(i,.34+.06*Math.sin(i*.7))).reverse()),EC.s],[up.concat(up.map((_,i)=>at(i,1-(.31-.06*Math.sin(i*.6+1))*Math.min(1,i/7))).reverse()),EC.l]],EC.h,2.3);
  /* fil du bois : trois torons qui montent en s'enroulant */
  for(const [v0,v1,w] of[[.24,.44,2.2],[.5,.66,2.2],[.72,.86,1.8]]){const Q=[],R=[];for(let i=3;i<n-3;i++){const v=mix(v0,v1,i/n)+.05*Math.sin(i*.5+v0*9),q=at(i,v);Q.push(q);R.push([q[0]+1.8,q[1]-1])}if(v0>.3)fus(c,R.map(q=>[q[0]+1.6,q[1]-1.6]),6.5,EC.g);fus(c,Q,w*1.9,EC.k)}
  tr(c,lo.slice(6,-5).map(q=>[q[0]+1.5,q[1]-1]),CHA(.3),2.2);
  });
  if(S.vein>.04||S.pal>=3){const Q=[];for(let i=2;i<n-2;i++)Q.push(at(i,.58+.08*Math.sin(i*.45)));flux(c,Q,Math.max(S.vein,.2),t,.75,1.6)}
  ep();
  const gr=S.grow>.5,rN=gr?SP.rN2:SP.rN,rF=gr?SP.rF2:SP.rF,cN=gr?SP.cN2:SP.cN,cF=gr?SP.cF2:SP.cF,w=S.pal>=4;
  c.save();c.translate(J[0],J[1]);c.rotate(ha);c.scale(HSC,HSC);
  if(S.tour!=null&&(S.tour<1||S.pousse<1)){enTour(c,S,t);c.restore();return}
  m.hx=mx;put(c,rF);if(S.moss)pendants(c,cF,t,m,'f',w,1,ha);fleurs(c,cF,t,S,1);
  /* oreilles : elles battent, se couchent quand il charge ou souffre */
  const fk=Math.max(0,Math.sin(t*.83+1))**14*Math.sin(t*30)*.3,ear=res(m,'e',S.ear||(S.neck<-.5?.8:0),12,.5);
  c.save();c.translate(10,-14);c.rotate(-.42+ear*.75);c.scale(.8,.8);put(c,SP.orF);c.restore();
  const j=S.sec===0?S.jaw:res(m,'j',S.jaw,22,.7);if(j>.02){c.save();fil(c,[[-90,58],[-60,52],[-24,46],[-26,54+j*6],[-60,60+j*13],[-86,64+j*20]],'#0a0a0b');c.restore()}
  c.save();c.translate(-10,40);c.rotate(-j*.34);c.translate(10,-40);put(c,SP.mach);c.restore();
  put(c,SP.tete);if(CTN.b0){const z=CTN.b0.inverse().multiply(c.getTransform()).transformPoint({x:-84,y:58});CTN.gueule=[z.x,z.y]}
  const ea=S.eyes*B3.blink(t+.7);if(S.regard)S.regard(c.getTransform(),ea);   /* dessiné à contre-jour (outro du Chapitre II) : l'appelant pose les yeux lui-même */
  else{oeil(c,-37,15,1,ea,false,S.trail);c.globalAlpha=1;oeil(c,-50,-1,.55,ea*.85,false,S.trail*.6)}
  c.save();c.translate(12,-6);c.rotate(-.08+ear*.7+fk);c.scale(.95,.95);put(c,SP.or);c.restore();
  if(!S.antN){put(c,rN);if(S.moss)pendants(c,cN,t,m,'n',w,0,ha);fleurs(c,cN,t,S,0)}else moignon(c,-12,-14);
  /* repère du monde des fleurs : le vortex les prend là où elles sont */
  if(!S.ghost&&t!==0){const M=[S.sc*ch,S.sc*sh,S.x+J[0]*S.sc,S.y+J[1]*S.sc];BM.on=t;BM.list=cN.fl.concat(cF.fl).map(f=>({k:f.k,x:M[2]+f.p[0]*M[0]-f.p[1]*M[1],y:M[3]+f.p[0]*M[1]+f.p[1]*M[0],s:f.s}))}
  c.restore()}
/* la tête pendant la naissance : ramure lointaine qui repousse, crâne qui pivote, oreilles qui se déplient, ramure proche qui tourne */
function enTour(c,S,t){const q=S.tour,g=S.pousse,ov=sm((q-.55)/.4);
  ramT(c,RA.g,RA.f,q,g,{s:OF.s,b:hx(OS.b,OF.b,q),l:hx(OS.l,OF.l,q),h:hx(OS.h,OF.h,q),k:OF.k});if(g<.1)moignon(c,mix(-17,8,q),mix(-4,-18,q));
  if(ov>0){c.save();c.translate(10,-14);c.rotate(-.42+(S.ear||0)*.75+(1-ov)*1.1);c.scale(.8*ov,.8*ov);put(c,SP.orF);c.restore()}
  const j=S.jaw;if(q>=.995){if(j>.02)fil(c,[[-90,58],[-60,52],[-24,46],[-26,54+j*6],[-60,60+j*13],[-86,64+j*20]],'#0a0a0b');c.save();c.translate(-10,40);c.rotate(-j*.34);c.translate(10,-40);put(c,SP.mach);c.restore();put(c,SP.tete);const ea=S.eyes*B3.blink(t+.7);oeil(c,-37,15,1,ea,false,0);c.globalAlpha=1;oeil(c,-50,-1,.55,ea*.85,false,0)}
  else craneT(c,q,j,S.eyes);
  if(ov>0){c.save();c.translate(12,-6);c.rotate(-.08+(S.ear||0)*.7+(1-ov)*1.2);c.scale(.95*ov,.95*ov);put(c,SP.or);c.restore()}
  ramT(c,RA.d,RA.n,q,1,OS)}
const BM={on:-9,list:[]};
/* une fleur posée ; sa taille suit la floraison : chacune a son tour (k), elle s'ouvre avec un léger rebond et se vide pétale à pétale */
function poser(c,x,y,s,a,v,w){if(s<=.03)return;const e=(w?SP.fw:SP.fl)[v];c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.drawImage(e.e,-12,-12,24,24);c.restore()}
function fleurs(c,G,t,S,far){if(S.bloom<=0)return;const w=S.pal>=4;if(far)c.globalAlpha=.78;for(const f of G.fl){const u=cl((S.bloom*1.25-f.k*.95)/.3,0,1),e=u<1?u*(1+.35*Math.sin(u*PI)):1;poser(c,f.p[0],f.p[1],e*f.s/9*(far?.85:1),f.a+Math.sin(t*1.3+f.ph)*.09+(1-u)*1.4,f.v,w)}c.globalAlpha=1}

/* galop : les sabots tiennent le sol pendant l'appui (ils reculent sous lui à la vitesse du corps), puis passent en l'air, repliés. ph en cycles, A = demi-foulée, dir 1 vers le Veilleur, -1 à reculons */
const GAL={fn:.0,ff:.14,hn:.52,hf:.64};
function foulee(ph,A,dir,rec){const f={},D=rec?.62:.42;for(const k in GAL){const u=(((ph+(rec?{fn:0,ff:.5,hn:.25,hf:.75}[k]:GAL[k]))%1)+1)%1,b=JB[k].foot;let x,y=0;if(u<D)x=mix(-A,A,u/D);else{const v=(u-D)/(1-D),e=sm(v);x=mix(A,-A,e);y=-Math.sin(v*PI)*(rec?20:JB[k].av?58:44)}f[k]=[b[0]+x*dir,b[1]+y]}return f}
/* éclats d'écorce : une face sombre, une face de cœur du bois */
function chunks(c,L,t){for(const k of L){const u=t-k.t0;if(u<0)continue;const T=Math.min(u,k.land),x=k.x+k.vx*T,y=Math.min(k.gy,k.y+k.vy*T+380*T*T),p=k.pts;c.save();c.translate(x,y);c.rotate(u>=k.land?k.rest:k.r0+k.vr*T);fil(c,p,EC.b);fil(c,[p[0],p[1],[p[1][0]*.7,p[1][1]*.2],[p[0][0]*.8,p[0][1]*.1]],CO.b);tr(c,[p[0],p[1]],CO.h,1);c.restore()}}
/* ---------- De la souche au cerf (planche c3-p3-refonte v2) : une seule créature, à vue ----------
   elle s'affaisse, son bras claque au sol, trois battements de plus en plus forts ; elle éclate en deux coups ; la tête force, retombe, force encore ;
   un sabot, l'autre, il se ramasse et bondit en rejetant les deux moitiés ; il s'ébroue, se cabre et retombe de tout son poids. u : secondes depuis le coup du dernier contre.    Les instants sont dans NB (SP.p3a.naiss) ; la caméra, les secousses, la poussière et le Veilleur dans NAI (48-p3-fx.js). */
const NB=SP3.naiss;
/* ---- le crâne qui tourne : contours de face et de trois quarts lus dans le même repère (a le long du crâne, b en travers) ---- */
const CRT=(()=>{const TH=55*PI/180,P0=[2,-15],ct=Math.cos(TH),st=Math.sin(TH),
  loc=(p,L)=>{const x=p[0]-P0[0],y=p[1]-P0[1];return[(x*-st+y*ct)/L,-(x*ct+y*st)]},
  W3=[[2,-15],[-14,-23],[-34,-18.5],[-52,-3.5],[-70,18.5],[-86,38.5],[-97,52]],J3=[[2,-15],[-4,8],[-11,24],[-22,36],[-36,38],[-50,39],[-64,46],[-80,55],[-93,58],[-97,52]],R3=[[-2,-12],[-6,-9],[-22,-13],[-40,-6],[-58,13],[-76,34],[-92,52]],
  D=[[0,-13],[-19,-12],[-32,2],[-35,20],[-37,36],[-27,48],[-20,64],[-17,88],[-15,104],[-8,113],[0,115]],
  tab=(Q,L)=>{const T=sp(Q,8).map(p=>loc(p,L)),n=24,R=[];const lo=T[0][0];for(let i=0;i<=n;i++){const a=i/n;let b=null;for(let j=1;j<T.length;j++){const u=T[j-1],v=T[j];if((u[0]<=a&&v[0]>=a)||(u[0]>=a&&v[0]<=a)){const f=Math.abs(v[0]-u[0])<1e-6?0:(a-u[0])/(v[0]-u[0]);b=u[1]+(v[1]-u[1])*f;break}}R.push(b==null?(a<=lo?T[0][1]:T[T.length-1][1]):b)}return R},
  L3=119,g=tab(W3,L3),d=tab(J3,L3),r=tab(R3,L3),FA=sp(D,8),f=[];for(let i=0;i<=24;i++){const y=-13+128*i/24;let b=0;for(let j=1;j<FA.length;j++)if(FA[j-1][1]<=y&&FA[j][1]>=y){const k=(y-FA[j-1][1])/((FA[j][1]-FA[j-1][1])||1);b=Math.max(b,-(FA[j-1][0]+(FA[j][0]-FA[j-1][0])*k))}f.push(b)}
  return{TH,g,d,r,f}})();
const hx=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'};
/* q : 0 de face, 1 de trois quarts ; j : mâchoire ; ea : œil ; dessiné dans le repère de la tête du cerf */
function craneT(c,q,j,ea){const C=CRT,th=C.TH*q,ca=Math.cos(th),sa=Math.sin(th),Ln=mix(128,119,q),o=[2*q,mix(-13,-15,q)],
    bom=Math.sin(q*PI),at=(a,b)=>[o[0]-sa*a*Ln+ca*-b,o[1]+ca*a*Ln-sa*b],n=24,G=[],D=[],R=[];
  for(let i=0;i<=n;i++){const a=i/n;G.push(at(a,mix(C.f[i],C.g[i],q)+bom*2));D.push(at(a,mix(-C.f[i],C.d[i],q)-bom*5*(1-a)));R.push(at(a,mix(0,C.r[i],q)))}
  const e=sm(q/.85);
  /* l'arrière du crâne, sous l'écorce, passe à la vue */
  if(q>.05){const B=[[18,-4],[6,-18],[-14,-22],[-34,-17],[-52,-2],[-70,20],[-84,40],[-92,53],[-88,62],[-66,58],[-46,52],[-26,50],[-6,42],[12,26],[21,10]].map((p,i)=>{const z=i<8?G[Math.min(n,i*3)]:D[Math.max(0,n-(i-8)*4)];return m2(z,p,e)}),F=spc(B,4);forme(c,F,EC.b,[[F.map(p=>[p[0]+2,p[1]+22]),EC.s]],EC.h,1.4)}
  /* mâchoire : elle pend de face, puis suit la joue */
  {const a=at(.74,-4),b=at(1.02,mix(0,-6,q));const Q=spc([a,at(.78,-14-6*q),at(1,-13-4*q),[b[0],b[1]+8+j*12],at(1.02,mix(9,-2,q)),at(.8,mix(12,-2,q))],4);if(q<.9)forme(c,Q,OS.s,null,OS.b,1);else{}}
  const K=G.concat(D.slice().reverse());
  forme(c,K,OS.b,[[R.concat(G.slice().reverse()),hx(OS.l,'#91835e',e)],[R.concat(D.slice().reverse()),hx(OS.s,OS.b,e)],
    [R.concat(R.map((p,i)=>m2(p,D[i],mix(.26,.42,q)*(1-.3*i/n))).reverse()),hx('#8e7d59',OS.l,e)],
    [D.map((p,i)=>m2(p,R[i],.24)).concat(D.slice().reverse()),OS.s]],OS.h,1.5);
  tr(c,R,q<.4?OS.k:OS.h,1.2);
  /* orbites : la proche vient vers nous, la lointaine passe derrière l'arête */
  const oN=m2([18,28],[-37,15],q),oF=m2([-18,28],[-50,-1],q),orb=(p,rx,ry,a)=>{c.save();c.translate(p[0],p[1]);c.rotate(a);c.fillStyle='#0b0c0c';c.beginPath();c.moveTo(-rx,ry*.15);c.quadraticCurveTo(-rx*.3,-ry*1.25,rx*.85,-ry*.8);c.quadraticCurveTo(rx*1.15,ry*.3,rx*.6,ry*.8);c.quadraticCurveTo(-rx*.4,ry*1.15,-rx,ry*.15);c.fill();c.restore()};
  orb(oF,mix(14,8,q),mix(12,7,q),mix(-.1,-.25,q));
  c.save();c.translate(oN[0],oN[1]);c.scale(mix(-1,1,sm((q-.3)/.3))<0?-1:1,1);c.restore();orb(oN,mix(14,17,q),mix(12,11,q),mix(.1,-.05,q));
  /* arcades */
  for(const [p,s,w,cl_] of[[oF,mix(14,8,q),1-.5*q,OS.l],[oN,mix(14,18,q),1,hx('#8e7d59',OS.l,e)]])tr(c,sp([[p[0]-s*1.15,p[1]-1],[p[0]-s*.2,p[1]-s*.92],[p[0]+s*.98,p[1]-s*.8]],5),cl_,5*w);
  /* fosses nasales, suture */
  for(const s of[-1,1]){const p=at(.8,mix(-5.5*s,s>0?-9:4,q)),k=s>0?1:1-e;if(k>.05){c.save();c.translate(p[0],p[1]);c.rotate(th);c.scale(k,1);c.fillStyle='#0b0c0c';c.beginPath();c.ellipse(0,0,mix(4.6,4,q),mix(15,7,q),0,0,7);c.fill();c.restore()}}
  tr(c,[at(.02,mix(9,4,q)),at(.1,mix(13,6,q)),at(.15,mix(10,3,q)),at(.22,mix(14,7,q))],OS.k,1.2);
  if(ea>.02){oeil(c,oF[0],oF[1],mix(.92,.55,q),ea,false,0);c.globalAlpha=1;oeil(c,oN[0],oN[1],mix(.92,1,q),ea,q<.45,0);c.globalAlpha=1}}
/* la ramure en train de tourner : le même tracé que les pièces cuites, aux réglages intermédiaires ; g : pousse (la perche d'abord, puis les andouillers) */
const RA={d:[17,-4,1,1,0,1,1.05],g:[-17,-4,-1,1,0,1,1.05],n:[-12,-14,-1,1.05,26,.88,1.12],f:[8,-18,1,.72,34,.84,1]};
function ramT(c,A,B,q,g,p){if(g<=.02)return;const v=A.map((x,i)=>mix(x,B[i],q)),G=ram([v[0],v[1]],v[2],v[3],v[4],v[5],v[6]),n=Math.max(3,Math.round(27*sm(g/.7)));
  c.save();G.seg.slice(1).forEach((s,i)=>{const f=[.10,.30,.50,.68,.70,.85][i],k=sm((g-f*.7-.12)/.22);if(k<=.03)return;const m=Math.max(3,Math.round(s.P.length*k));rub(c,s.P.slice(0,m),s.W.map(w=>w*(.5+.5*k)),p,{sec:1,n:1,seed:i+3,li:.8,rim:1.3})});
  rub(c,G.bm.slice(0,n),G.seg[0].W.map(w=>w*(.55+.45*sm(g))),p,{sec:1,n:2,seed:9,nl:1,li:.8,rim:1.3});
  c.fillStyle=p.b;c.beginPath();c.ellipse(v[0],v[1]+1,11*v[6],5.5*v[6],0,0,7);c.fill();tr(c,[[v[0]-9,v[1]-1],[v[0],v[1]-3],[v[0]+9,v[1]-1]],p.l,2.2);c.restore()}
/* ---- la scène ---- */
const LVR=[[10,-214],[-10,-168],[14,-122],[-6,-82],[12,-40],[-4,60]];
const eio_=v=>{v=v<0?0:v>1?1:v;return v*v*v*(v*(v*6-15)+10)};
const suitN=(T,u)=>{let n=1;while(n<T.length-1&&T[n][0]<u)n++;const a=T[n-1],b=T[n],q=cl((u-a[0])/((b[0]-a[0])||1),0,1);return mix(a[1],b[1],b[2]===1?q*q*q:b[2]===2?1-Math.pow(1-q,3):sm(q))};
const onN=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b);
const FE=[[2.52,.02],[2.6,.27,2],[2.8,.19],[3.02,.2],[3.1,.42,2],[3.34,.33],[4.42,.35],[4.54,.42,2],[4.8,.39],[4.94,.45,2],[5.18,.42],[5.46,1.22,2],[5.85,.95],[6.12,1],[1e9,1]],
 LEV_=[[3.18,0],[3.6,.6,2],[3.92,.42],[4.04,.4],[4.42,1.06,2],[4.7,1],[1e9,1]];
function naitre(c,u,T,K){nd();const N=NB,p01=(a,b)=>cl((u-a)/(b-a),0,1),X=K.STX,Y=K.STY,bt=N.bat.reduce((z,b,i)=>z+onN(u-b+.07,.07,.3)*(.6+.3*i),0);
  /* 1. le coup passé, elle s'affaisse d'un coup ; le bras se crispe, monte et claque au sol ; puis elle gonfle à chaque battement */
  if(u<N.fente[0]){const mo=sm(p01(.3,1.05)),ch=onN(u-.62,.3,.5),sp_=p01(1.5,N.fente[0]),S=K.stumpPose({t:T,crown:1,sh:{R:'torn'},eyes:Math.max(0,1-mo*1.1)*(u<.8?.55+.45*Math.sin(u*47):1),jaw:.25+.75*mo-.3*bt,vein:.75*(1-mo)+bt*.9,crack:.4*bt+.25*sp_,trail:0,
      lean:.035*onN(u,.1,.5)-.045*mo-.03*ch+.022*Math.sin(u*31)*bt,bs:[1+.02*ch+.055*bt,1-.02*mo-.03*ch+.035*bt],shake:3*Math.max(0,1-u/.5)+bt*3+1.6*ei(p01(2.36,2.52))});
    drawStump(c,S);const A=K.armsRest(T);delete A.R;const F=A.L.fi,h=suitN([[0,0],[.12,0],[.5,150,2],[.66,156],[N.bras,-8,1],[1.1,2,2],[1.3,-6],[1e9,-6]],u),g=sm(p01(.5,N.bras));A.L.fi=[F[0]-44*g+(h>20?30*h/156:0),F[1]+10*g-Math.max(0,h)];A.L.dir=[mix(-.3,-.6,h/156),mix(1,.2,cl(h/156,0,1))];A.L.open=h>10?.95:.5+.4*g+.5*bt;bras2(c,S,A,S.vein*.6);
    if(sp_>0){const Z=sp([[0,-104],[-7,-82],[9,-44],[2,-14],[-4,14]].map(q=>[X+q[0],Y+q[1]]),6),e=suitN([[1.5,0],[1.58,.35,2],[1.95,.38],[2.03,.7,2],[2.3,.72],[2.38,1,2],[9,1]],u),n=Math.max(2,Math.round(Z.length*e));tr(c,Z.slice(0,n),'#06090b',2+4*e+bt*3);tr(c,Z.slice(0,n),SEV(.35+.6*bt),1.2+bt)}
    return}
  /* 2. les deux moitiés, le creux, la bête ; elle passe devant au plus haut du bond */
  const sp_=suitN(FE,u),fog=sm(p01(N.saut[1]+.05,N.ebr[1])),ch=N.fente.reduce((z,f)=>z+onN(u-f,.03,.3),0),
    hs=K.stumpPose({t:T,crown:1,noAnt:true,noTete:1,split:sp_,fog,shake:4.5*ch+2.5*onN(u-N.fn[1],.03,.25)+2.5*onN(u-N.ff[1],.03,.25)+3.5*onN(u-N.saut[0],.05,.4)+1.2*sm(p01(3.2,3.5))*(1-sm(p01(4.3,4.5)))});
  {const A=K.armsRest(T);delete A.R;const k=ei(p01(N.saut[0]+.1,N.ebr[1]))*190,z=-60*sp_,sa=22*ch;if(k<189){for(const n of['sh','el','fi'])A.L[n]=[A.L[n][0]+z,A.L[n][1]+k+40*sp_];A.L.el=[A.L.el[0],A.L.el[1]-sa];A.L.fi=[A.L.fi[0]-44-z*.6,A.L.fi[1]+10-40*sp_];A.L.open=1;bras2(c,Object.assign({},hs,{sh:{R:0,L:0},shake:0}),{L:A.L},0)}}
  drawStump(c,hs);
  const lv=sd=>LVR.map(q=>{const a=sd*sp_*.5,x=q[0]-sd*190,y=q[1];return[X+sd*190+x*Math.cos(a)-y*Math.sin(a),Y+x*Math.sin(a)+y*Math.cos(a)]}),RL=lv(1),LL=lv(-1);
  {const a=1-sm(p01(4,N.dehors));if(a>.01){c.save();c.globalAlpha=a;fil(c,LL.concat(RL.slice().reverse()),'#060a0b');c.restore()}}
  const q=eio_(p01(N.tour[0],N.tour[1])),mt=suitN(LEV_,u),w=p01(N.saut[0],N.saut[1]),sa=1-Math.pow(1-p01(N.saut[0],N.saut[0]+.42),2.2),arc=w>0&&w<1?Math.pow(Math.sin(Math.pow(w,.85)*PI),.8):0,
    ram=onN(u-4.93,.2,.14),pose=onN(u-N.saut[1]+.02,.09,.4),eb=p01(N.ebr[0],N.ebr[1]),sec=Math.sin(eb*PI*6)*Math.sin(eb*PI)*1.25,C=N.cabre,
    plie=onN(u-C[0],.16,.16),rear=suitN([[C[1]-.02,0],[C[2],1,2],[C[3],.96],[C[4],0,1],[9,0]],u),choc=onN(u-C[4],.06,.38),force=Math.sin(u*37)*(onN(u-3.25,.2,.25)+onN(u-4.08,.2,.2));
  const hd0=[(X+8-K.CX)/.84,(Y-224-K.CY)/.84],P={pitch:mix(.10,.30,mt)*(1-sa),neck:mix(-.18,.10,mt)*(1-sa),head:0};
  P.head=mix(-(P.pitch+P.neck),.02*(1-sa),q);
  const cp=Math.cos(P.pitch),sn=Math.sin(P.pitch),a=P.pitch+P.neck,n0=[HIP[0]+(N0[0]-HIP[0])*cp-(N0[1]-HIP[1])*sn,HIP[1]+(N0[0]-HIP[0])*sn+(N0[1]-HIP[1])*cp],J=[n0[0]+JT[0]*Math.cos(a)-JT[1]*Math.sin(a),n0[1]+JT[0]*Math.sin(a)+JT[1]*Math.cos(a)];
  const bx0=hd0[0]-J[0],dr0=hd0[1]-J[1],bxM=118,drM=34;
  const bx=mix(mix(bx0,bxM,mt)+ram*24+force*2,0,sa)-6*sec+8*plie,drop=mix(mix(dr0,drM,mt)+ram*30+6*onN(u-N.fn[1],.05,.3),0,sa)-arc*32+pose*36+plie*20+rear*44+choc*30-4*Math.abs(sec);
  P.pitch+=-.10*ram+.10*onN(u-N.saut[0],.16,.3)-.13*onN(u-N.saut[0]-.34,.2,.22)-.05*pose+rear*.36-.07*plie-.05*choc;
  P.neck+=-.16*ram-.16*arc-.17*pose+sec*.07-.14*plie+rear*.02-.2*choc+.02*force;P.head+=-.10*pose+sec*.2+.55*arc+force*.05-.12*plie+rear*(.62+.03*Math.sin(u*33))-.12*choc-.06*ram;
  const pas=(k,z,from,h)=>{const e=sm(p01(z[0],z[1])),b=JB[k].foot;return[mix(from[0],b[0],e),mix(from[1],b[1],e*e)-Math.sin(Math.pow(e,.8)*PI)*h]};
  let feet;
  if(rear>.001){const pa=Math.sin((u-C[2])*13)*rear;feet={fn:[mix(-122,-196,rear)+16*pa,mix(0,-172,rear)-18*pa],ff:[mix(-80,-168,rear)-14*pa,mix(-9,-122,rear)+20*pa]}}
  else if(w>0){const v=(a,b)=>p01(N.saut[0]+a,N.saut[0]+b),g=(k,x0,a,b,h,dx)=>{const e=v(a,b),f=JB[k].foot,z=Math.sin(Math.pow(e,.9)*PI);return[mix(x0,f[0],sm(e))+dx*z,f[1]-h*z]};
    feet={fn:g('fn',-122,0,.5,104,-26),ff:g('ff',-80,.02,.56,92,-34),hn:g('hn',118+bxM*.62,.1,.6,112,34),hf:g('hf',150+bxM*.62,.14,.64,98,40)}}
  else feet={fn:pas('fn',N.fn,[bx-128,-96+drop*.5],92),ff:pas('ff',N.ff,[bx-96,-104+drop*.5],70),hn:[118+bxM*.62,-2],hf:[150+bxM*.62,-9]};
  c.save();
  if(u<N.dehors){const hc=[K.CX+(J[0]+bx)*.84,K.CY+(J[1]+drop)*.84],hr=1-sm(mt*1.6);c.beginPath();pl(c,[[-60,-300],[1100,-300],[1100,RL[0][1]+8],[RL[0][0]+8,RL[0][1]+8]].concat(RL,[[RL[5][0],K.CY+16],[-60,K.CY+16]]));c.closePath();if(hr>.02){c.moveTo(hc[0]+60*hr,hc[1]+42);c.ellipse(hc[0],hc[1]+42,60*hr,84*hr,0,0,TAU)}c.clip()}
  drawStag(c,B3.stagPose({t:T,x:K.CX,y:K.CY,pal:2,bx,drop,pitch:P.pitch,neck:P.neck,head:P.head,jaw:Math.max(sm(p01(C[1]+.05,C[2]-.05))*(1-sm(p01(C[3],C[4]))),.35*pose,.5*onN(u-4.05,.2,.3),.6*(1-q)*(1-cl(mt,0,1))),vein:.7*rear+.55*(1-sa)*(mt>0?1:0),eyes:sm(p01(N.oeil,N.oeil+.12))*(1-.8*onN(u-N.oeil-.16,.05,.1)),ear:Math.max(.9*Math.abs(sec),.8*rear,.7*ram),feet,sec:0,tour:q,pousse:p01(N.ram[0],N.ram[1]),lie:1}));
  {const a=(1-sm(p01(3.5,N.fn[1])))*.72;if(a>.01){c.globalAlpha=a;fil(c,[[LL[2][0]-20,Y-104],[RL[2][0]+260,Y-150],[RL[2][0]+260,Y+30],[LL[4][0]-20,Y+30]],'#060a0b');c.globalAlpha=1}}
  c.restore()}

/* le masque de face, sans rien cuire : bois et crâne aux mêmes places que dans la phase III (repère : entre les deux meules) ; bornes utiles x ±140, y -230 à 130 */
function masque(c){for(const s of[-1,1])ramPeint(c,ram([s*17,-4],s,1,0,1,1.05),OS);machoire(c);crane(c)}
/* ================= La fin du Cerf : poses et corps =================
   v = secondes depuis le départ du dernier contre (le premier coup porte à .9). Tout est fonction de v : aucun ressort à mémoire, chaque image se redessine seule.
   Repère : celui du cerf (sol en y 0, unités du corps, échelle .84). Les pieds sont donnés dans le sol, pas dans le corps : un sabot posé ne bouge plus. */
const FC=FINT&&(()=>{   /* sans ces instants (outro du Chapitre II), pas de fin à jouer */
const T=FINT;   /* instants : SP.p3b.ultc.f */
/* piste : [temps, valeur, 'c' = choc (il arrive à pleine vitesse et s'arrête net)] ; entre les clés, une courbe sans à-coup ni dépassement */
function piste(K){const n=K.length,m=[];for(let i=0;i<n;i++){if(!i||i===n-1||K[i][2]==='c'){m.push(0);continue}const a=(K[i][1]-K[i-1][1])/(K[i][0]-K[i-1][0]),b=(K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]);m.push(a*b<=0?0:2*a*b/(a+b))}
  return v=>{if(v<=K[0][0])return K[0][1];if(v>=K[n-1][0])return K[n-1][1];let i=0;while(K[i+1][0]<v)i++;const h=K[i+1][0]-K[i][0],u=(v-K[i][0])/h,s=(K[i+1][1]-K[i][1]),m1=K[i+1][2]==='c'?2*s/h:m[i+1],u2=u*u,u3=u2*u;
    return K[i][1]+s*(3*u2-2*u3)+h*(m[i]*(u3-2*u2+u)+m1*(u3-u2))}}
/* réponse à un choc : oscillation amortie, partie de T0 */
const osc=(v,T0,A,w,z)=>v<=T0?0:A*Math.exp(-z*w*(v-T0))*Math.sin(w*(v-T0));
const Z={
  /* buste autour des hanches : + il se cabre, - il pique */
  pit:piste([[.9,0],[1.14,.4],[1.26,.37],[1.44,.5],[1.62,.44],[1.8,.53],[2.12,.47],[2.55,-.05,'c'],[2.85,-.13],[3.3,.0],[3.75,-.07],[4.35,.12],[4.95,.08],[5.4,-.04],[T.genou,-.44,'c'],[6.24,-.42],[T.flanc,-.05,'c'],[7.05,0]]),
  drop:piste([[.9,0],[1.2,20],[1.8,34],[2.55,8],[2.77,34],[3.25,10],[3.65,24],[4.35,2],[5.15,14],[T.genou,38],[6.24,42],[T.flanc,154,'c'],[7.05,150]]),
  bx:piste([[.9,0],[1.2,26],[1.8,58],[2.55,64],[3.25,88],[3.85,104],[4.45,100],[5.35,96],[T.genou,86],[T.flanc,104],[7.1,110]]),
  /* il roule sur le flanc, le dos s'éloigne, les pattes viennent vers nous */
  r:piste([[6.25,0],[T.flanc,.72],[7.07,1]]),
  /* encolure (0 = debout) et tête (0 = de trois quarts, .55 = le mufle à l'horizontale) */
  na:piste([[.9,0],[1.06,-.12],[1.4,.72],[1.6,.6],[1.85,.74],[2.15,.66],[2.67,-.3],[2.91,-.5],[3.35,-.16],[3.77,-.4],[4.35,.4],[4.85,.33],[5.4,-.12],[5.85,-.02],[6.15,-.34],[6.55,-.12],[T.tete,-1.27,'c'],[7.27,-1.21],[7.41,-1.27,'c'],[9.35,-1.27]]),
  ha:piste([[.9,0],[1.06,-.3],[1.45,.8],[1.66,.62],[2.25,.86],[2.73,-.42],[3.05,-.2],[3.4,-.36],[3.75,-.06],[3.95,-.2],[4.43,.62],[4.9,.5],[5.45,-.16],[5.95,-.3],[6.2,-.52],[6.65,.12],[T.tete,.3,'c'],[7.3,.36],[7.5,.42],[9.35,.42]]),
  jaw:piste([[.9,0],[1.02,.2],[1.3,1],[2.35,.8],[2.6,.1],[2.95,.35],[3.75,.15],[4.25,.95],[4.75,.8],[5.25,.25],[5.97,.3],[6.05,.6],[6.65,.35],[7.15,.55],[7.65,.22],[9.35,.16]]),
  ear:piste([[.9,0],[1.05,1],[2.25,.9],[2.95,.5],[3.65,.2],[4.25,.7],[5.15,.3],[5.55,-.1],[6.05,.8],[6.75,.9],[7.75,.55],[8.75,.7]]),
  yeux:piste([[.9,1],[1.1,.25],[1.3,1],[1.62,.35],[2.35,.95],[4.45,1],[5.15,.8],[5.63,.62],[5.77,.18],[5.95,.42],[6.75,.3],[7.15,.12],[7.4,.24],[T.nuit,0]]),
  seve:piste([[.9,.4],[1.0,1],[2.55,.75],[3.85,.5],[4.45,.9],[5.15,.45],[5.65,.16],[7.65,0]]),
  trem:piste([[2.45,0],[2.85,1],[3.75,.6],[4.35,.25],[5.05,.5],[5.65,1],[5.97,.3],[6.35,0]]),
  /* pattes : x et y du sabot, dans le sol */
  fnx:piste([[.9,-122],[1.2,-168],[1.45,-142],[1.7,-176],[2.3,-150],[2.55,-92,'c'],[3.35,-92],[3.67,-62],[5.25,-62],[5.55,-54],[T.genou,14,'c'],[6.38,14],[6.8,-112],[7.15,-132]]),
  fny:piste([[.9,0],[1.2,-150],[1.45,-214],[1.7,-168],[2.3,-120],[2.55,0,'c'],[3.35,0],[3.51,-16],[3.67,0,'c'],[5.3,0],[5.55,-20],[T.genou,-3,'c'],[6.38,-3],[6.65,-20],[6.97,18,'c'],[9.35,18]]),
  ffx:piste([[.9,-80],[1.24,-150],[1.5,-112],[1.78,-146],[2.4,-90],[2.67,-34,'c'],[3.85,-34],[4.13,-10],[5.45,-10],[5.75,14],[6.1,40,'c'],[6.35,40],[6.85,-70],[7.21,-84]]),
  ffy:piste([[.9,-9],[1.24,-196],[1.5,-150],[1.78,-206],[2.4,-110],[2.67,-9,'c'],[3.85,-9],[3.99,-24],[4.13,-9,'c'],[5.5,-9],[5.8,-22],[6.1,-8,'c'],[6.4,-8],[6.7,-6],[7.05,30,'c'],[9.35,30]]),
  hnx:piste([[.9,118],[1.66,118],[2.35,126],[2.95,126],[3.25,192],[6.15,192],[6.45,196],[6.95,78],[7.2,64]]),
  hny:piste([[.9,0],[2.95,0],[3.1,-22],[3.25,0,'c'],[6.15,0],[6.45,-8],[7.05,24,'c'],[9.35,24]]),
  hfx:piste([[.9,154],[1.24,154],[1.5,170],[3.41,170],[3.71,238],[6.15,238],[6.5,236],[6.95,140],[7.25,122]]),
  hfy:piste([[.9,-9],[3.41,-9],[3.55,-27],[3.71,-9,'c'],[6.15,-9],[6.5,-14],[7.09,34,'c'],[9.35,34]]),
};
const mxp=(p,q,u)=>{if(u<=0)return p;if(u>=1)return q;const o={};for(const k in p){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(p[k]),B=h(q[k]||p[k]);o[k]='rgb('+A.map((x,i)=>Math.round(x+(B[i]-x)*u)).join(',')+')'}return o};
/* la pose complète à l'instant v */
function pose(v,t){const P={v,t};for(const k in Z)P[k]=Z[k](v);
  const q=P.trem*(Math.sin(v*37)*.6+Math.sin(v*53+1)*.4);P.pit+=q*.008+osc(v,T.pose,-.05,15,.22);P.drop+=q*1.6;P.na+=q*.018+osc(v,T.genou,-.1,11,.25);P.ha+=q*.02;
  /* debout il respire ; couché, trois souffles de plus en plus faibles, puis rien */
  const so=v<6.65?Math.sin(t*2.4)*1.6*(1-cl((v-6.25)/.4,0,1)):v<9.55?Math.sin((v-6.85)*3.5)*3.4*Math.pow(1-cl((v-6.85)/2.7,0,1),1.3):0;P.br=so;
  /* le poids s'écrase à l'impact puis se rétablit */
  P.sq=1-Math.max(0,osc(v,T.flanc-.02,.2,13,.3))-osc(v,T.pose,.05,16,.3)-osc(v,T.genou,.035,16,.3);
  P.ky=mix(1,.7,P.r)*P.sq;P.kx=1+(1-P.sq)*.35;P.strip=34*P.r*P.sq;
  /* ramure : lourde, elle suit avec un retard et fouette à chaque choc */
  P.ram=osc(v,T.hit+.04,-.2,12,.22)+osc(v,T.pose,.22,13,.17)+osc(v,3.85,.05,8,.3)+osc(v,T.genou,.13,13,.18)+osc(v,T.flanc,.08,14,.2)+osc(v,T.tete,.34,14,.13)-.16*sm((v-6.75)/.5);
  P.queue=osc(v,T.hit,1,14,.12)*12+osc(v,T.flanc,1,12,.2)*16;
  const cp=Math.cos(P.pit),sn=Math.sin(P.pit),BY=-182;
  P.M=[cp*P.kx,sn*P.kx,-sn*P.ky,cp*P.ky,0,0];
  /* ancrage : la hanche, puis (couché) la ligne du ventre */
  const lo=p=>{const y=BY+(p[1]-BY)*P.ky-HIP[1],x=(p[0]-HIP[0])*P.kx;return[HIP[0]+x*cp-y*sn+P.bx,HIP[1]+x*sn+y*cp+P.drop]};
  const o=lo([0,0]);P.M[4]=o[0];P.M[5]=o[1];P.tb=lo;
  const n0=lo(N0),an=P.na,ca=Math.cos(an),sa=Math.sin(an);P.n0=n0;P.J=[n0[0]+JT[0]*ca-JT[1]*sa,n0[1]+JT[0]*sa+JT[1]*ca+P.br*.4*(1-P.r)];
  const ch=Math.cos(P.ha)*HSC,sh=Math.sin(P.ha)*HSC;P.hp=p=>[P.J[0]+p[0]*ch-p[1]*sh,P.J[1]+p[0]*sh+p[1]*ch];
  /* point de la ramure (repère de la tête) → repère du cerf */
  const cr=Math.cos(P.ram),sr=Math.sin(P.ram),B=[8,-18];P.rp=p=>{const x=p[0]-B[0],y=p[1]-B[1];return P.hp([B[0]+x*cr-y*sr,B[1]+x*sr+y*cr])};
  return P}
/* les pétales qui restaient à la ramure : chacun a son heure ; il tombe d'où il était */
const HF=(f,i)=>[1.0,1.3,1.66,2.58,2.64,3.05,3.65,4.25,4.75,5.35,6.01,6.05,6.77,7.15,7.17,7.21,7.25,7.65][(i*7)%18]+.04*(i%3);
let TOM=null;
function tombes(){if(TOM)return TOM;TOM=[];SP.cF2.fl.forEach((f,i)=>{const td=HF(f,i),P=pose(td,40+9.2+td),p=P.rp(f.p),r=rnd(700+i*13);TOM.push({td,p,s:f.s/9,v:f.v,sol:-12+r()*40,dx:-20+r()*70+(td<2?60:0),ph:r()*6,d:1.3+r()*.9,a:r()*6})});return TOM}
function petalesFin(c,v,av){for(const q of tombes()){const e=v-q.td;if(e<0)continue;const h=q.sol-q.p[1],D=q.d*Math.max(.35,Math.sqrt(Math.max(0,h)/260)),u=cl(e/D,0,1),y=q.p[1]+h*(u*.55+u*u*.45),x=q.p[0]+q.dx*u+Math.sin(e*3.4+q.ph)*18*(1-u)*Math.min(1,e*3);if((q.sol>4)!==av)continue;
    c.save();c.translate(x,y);c.scale(1,u<1?.55+.45*Math.abs(Math.cos(e*4+q.ph)):.5);poser(c,0,0,q.s*.95,q.a+(u<1?e*2.4:D*2.4),q.v,1);c.restore()}}
/* racines de la cage : tenues, tendues, puis rompues (chaque moitié se rétracte en crosse) ; L = [0..1 ×3] */
const CAGE=[[[-38,-26],[-14,-20],[-20,6],[-34,24]],[[38,-30],[18,-22],[24,4],[14,34]],[[-36,26],[-6,20],[22,28]]];
function liens(c,L){CAGE.forEach((Q,i)=>{const k=L[i],W=i===2?[1.6,4,5]:[5.2,4.6,4,1.4];if(k<=0){rub(c,sp(Q,5),W,EC,{li:.9});return}
  const P=sp(Q,8),n=P.length,h=n>>1,e=ez(k);for(const sd of[0,1]){const R=(sd?P.slice(h).reverse():P.slice(0,h+1)),a=R[0],G=R.map((q,j)=>{const u=j/(R.length-1);return[a[0]+(q[0]-a[0])*(1-.35*e*u)+(sd?1:-1)*9*e*u*u,a[1]+(q[1]-a[1])*(1-.45*e*u)-12*e*Math.sin(u*2.6)*u]});rub(c,G,[4.8,3.6,.5],EC,{li:.9});const z=G[G.length-1];fil(c,[[z[0]-2,z[1]-2],[z[0]+3,z[1]-5],[z[0]+2,z[1]+2]],CO.h)}})}
/* le ventre, qui vient à la vue quand il roule : racines en travers, ombre dessous */
function ventre(c,P){if(P.strip<1.5)return;const tb=P.tb,s=P.strip,X=[-150,-112,-60,0,56,110,150],Y=[-212,-184,-176,-186,-198,-206,-214],H=X.map((x,i)=>tb([x,Y[i]-6])),B=H.map((q,i)=>[q[0]+4,q[1]+s*[.7,1.05,1.15,1.05,.95,.9,.6][i]+4]);
  const F=spc(H.concat(B.slice().reverse()),4);forme(c,F,EO.b,[[F.map(q=>[q[0],q[1]+s*.62]),EO.s]],null);
  c.save();c.beginPath();pl(c,F);c.clip();for(let i=0;i<9;i++){const u=i/8,a=m2(H[0],H[6],u),x=a[0]+4,y=mix(H[Math.min(6,Math.round(u*6))][1],B[Math.min(6,Math.round(u*6))][1],.5);rub(c,sp([[x+9,y-s*.75],[x-3,y],[x+7,y+s*.75]],5),[3,6.4,3],i%2?EO:EC,{n:1,seed:120+i,li:.5,sec:1})}c.restore();
  rub(c,sp(H.map((q,i)=>[q[0],q[1]+s*.18]),4),[.4,7,10,9,8,7,.4],EC,{n:2,seed:131,li:.55,sec:1})}
const mxp2=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
/* encolure et tête. L'axe de l'encolure se courbe : la nuque est en retard sur le garrot, puis elle se couche dans la courbe */
function cou(c,P,S,ep){const tb=P.tb,hp=P.hp,J=P.J,t=P.t,g1=tb([-72,-306]),g0=tb([-150,-222]),nu=hp([14,-6]),go=hp([-14,38]);
  const cb=m2(g1,g0,.5),ce=m2(nu,go,.5),dx=ce[0]-cb[0],dy=ce[1]-cb[1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l,lag=cl(-(Z.na(P.v)-Z.na(P.v-.09))*1.1,-.35,.35)*l*.5+osc(P.v,T.tete,5,16,.2),
    /* n : normale vers la nuque (côté g1) */sg=((g1[0]-cb[0])*nx+(g1[1]-cb[1])*ny)>=0?1:-1,ct=m2(cb,ce,.52-.08*P.r);ct[0]+=nx*sg*(lag+4);ct[1]+=ny*sg*(lag+4)+7*P.r;
  const w1=mix(44,20,P.r),w2=mix(40,34,P.r);
  /* couchée, la nuque recouvre le bout des deux racines de l'échine */const cu_=[ct[0]+nx*sg*w1,ct[1]+ny*sg*w1],eq=mxp2(m2(g1,cu_,.45),tb([-139,-303]),sm((P.r-.45)/.4));
  const up=sp([tb([-52,-288]),mxp2(g1,tb([-86,-318]),sm((P.r-.45)/.4)),...(P.r>.45?[eq]:[]),cu_,nu,hp([4,-10])],7),cl_=[ct[0]-nx*sg*w2,ct[1]-ny*sg*w2],lo=sp([tb([-122,-190]),g0,...(P.r>.45?[m2(g0,cl_,.45)]:[]),cl_,go,hp([-10,22])],7),n=up.length,at=(i,v)=>m2(lo[i],up[i],v);
  /* crinière : elle pend, vole à contretemps, puis s'étale au sol */
  const vx=(pose0(P.v)[0]-pose0(P.v-.07)[0])/.07,vy=(pose0(P.v)[1]-pose0(P.v-.07)[1])/.07;
  for(let q=0;q<2;q++)for(let i=0;i<(q?5:8);i++){const e=at(Math.round(5+i*(q?4.1:2.6)),q?.16:.03),L=(q?40:58)*(.75+.25*Math.sin(i*2.3+q))*(1-.05*i),w=Math.sin(t*1.3+i*.9+q*2)*L*.08,bx_=cl(-vx*.05,-26,26)+w,by=cl(-vy*.03,-14,10);
    /* le sol arrête la mèche : ce qui dépasse se couche dessus */const fl=y=>Math.min(y,9),pose_=(x,y,k)=>{const o=Math.max(0,y-9);return[x-o*.55*k,fl(y)+Math.min(5,o*.08)]};
    rub(c,sp([[e[0]+3,e[1]-5],pose_(e[0]+bx_*.6+3,e[1]+L*.5+by*.5,1),pose_(e[0]+bx_*1.2+1,e[1]+L+by,1.1)],4),q?[6.5,5,.5]:[8,6.4,.5],q?EC:EO,{li:.7,rim:.9,sec:1})}
  forme(c,up.concat(lo.slice().reverse()),EC.b,[[lo.concat(up.map((_,i)=>at(i,.34+.06*Math.sin(i*.7))).reverse()),EC.s],[up.concat(up.map((_,i)=>at(i,1-(.31-.06*Math.sin(i*.6+1))*Math.min(1,i/7))).reverse()),EC.l]],EC.h,2.3);
  for(const [v0,v1,w] of[[.24,.44,2.2],[.5,.66,2.2],[.72,.86,1.8]]){const Q=[],R=[];for(let i=3;i<n-3;i++){const v=mix(v0,v1,i/n)+.05*Math.sin(i*.5+v0*9),q=at(i,v);Q.push(q);R.push([q[0]+1.8,q[1]-1])}if(v0>.3)fus(c,R.map(q=>[q[0]+1.6,q[1]-1.6]),6.5,EC.g);fus(c,Q,w*1.9,EC.k)}
  if(S.vein>.04){const Q=[];for(let i=2;i<n-2;i++)Q.push(at(i,.58+.08*Math.sin(i*.45)));flux(c,Q,S.vein,t,.75,1.6)}
  ep();
  c.save();c.translate(J[0],J[1]);c.rotate(P.ha);c.scale(HSC,HSC);
  c.save();c.translate(8,-18);c.rotate(P.ram);c.translate(-8,18);put(c,SP.rF2);fleursFin(c,SP.cF2,P);c.restore();
  const fk=Math.max(0,Math.sin(t*.83+1))**14*Math.sin(t*30)*.3*(P.v<6.35?1:0),ear=P.ear;
  c.save();c.translate(10,-14);c.rotate(-.42+ear*.75);c.scale(.8,.8);put(c,SP.orF);c.restore();
  const j=P.jaw;if(j>.02)fil(c,[[-90,58],[-60,52],[-24,46],[-26,54+j*6],[-60,60+j*13],[-86,64+j*20]],'#0a0a0b');
  c.save();c.translate(-10,40);c.rotate(-j*.34);c.translate(10,-40);put(c,SP.mach);c.restore();put(c,SP.tete);
  const ea=S.eyes;oeil(c,-37,15,1,ea,false,.6*P.seve);c.globalAlpha=1;oeil(c,-50,-1,.55,ea*.85,false,.3*P.seve);c.globalAlpha=1;
  c.save();c.translate(12,-6);c.rotate(-.08+ear*.7+fk);c.scale(.95,.95);put(c,SP.or);c.restore();moignon(c,-12,-14);c.restore()}
/* position de la tête seule, pour la vitesse de la crinière */
const PC=new Map();function pose0(v){const k=Math.round(v*500);if(PC.has(k))return PC.get(k);if(PC.size>4000)PC.clear();const J=pose(v,0).J;PC.set(k,J);return J}
/* fleurs fanées encore tenues, puis les bourgeons neufs */
function fleursFin(c,G,P){const gp=P.v-T.pousse;G.fl.forEach((f,i)=>{if(P.v<HF(f,i))poser(c,f.p[0],f.p[1],f.s/9*.85,f.a+Math.sin(P.t*1.3+f.ph)*.09,f.v,1);
  /* la ramure reverdit de la base vers les pointes : feuille d'abord, fleur pâle ensuite */
  const h=1-cl((-18-f.p[1])/190,0,1),q=gp-1.5-(1-h)*2.4-(i%3)*.12;if(q>0){const k=1-Math.pow(1-cl(q/.8,0,1),3);feuille(c,f.p[0]-2,f.p[1]+2,7.5*k,f.a*.3-2.4+Math.sin(P.t*1.6+i)*.08,i);feuille(c,f.p[0]+3,f.p[1]+1,6.5*k,f.a*.3-.6+Math.sin(P.t*1.4+i)*.08,i+1);if(i%3===0){const b=cl((q-.5)/.6,0,1);poser(c,f.p[0],f.p[1]-2,.72*b*(1+.3*Math.sin(b*PI)),f.a,f.v,0)}}})}
function feuille(c,x,y,s,a,i){if(s<.4)return;c.save();c.translate(x,y);c.rotate(a);c.fillStyle=i%2?'#3f6d35':'#4d7a38';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*.6,-s*.55,s*1.6,0);c.quadraticCurveTo(s*.6,s*.5,0,0);c.fill();c.fillStyle='#8cb95a';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*.6,-s*.55,s*1.6,0);c.closePath();c.fill();c.restore()}
/* la forêt le reprend : mousse, racines et pousses gagnent son corps couché (n : 0 à 1) */
const MOU=[[60,-300,74,15,.0,71],[-52,-306,64,14,.12,72],[124,-292,56,12,.2,73],[4,-286,60,11,.3,74],[-96,-262,44,11,.42,75],[96,-232,50,11,.5,76]];
function reprise(c,P){const g=P.v-T.pousse;if(g<=0)return;MOU.forEach(([x,y,w,h,d,s])=>{const k=ez(cl((g-d*3)/1.9,0,1));if(k<=.02)return;const q=P.tb([x,y]);c.save();c.translate(q[0],q[1]+2);c.scale(.35+.65*k,1);mousse(c,0,0,w,h*k,s);c.restore()});
  const fl=[[40,-306,0,1.5],[78,-303,1,2.1],[-40,-312,2,2.5],[112,-296,1,2.9],[-70,-306,0,3.1]];for(const [x,y,v,d] of fl){const k=cl((g-d)/.7,0,1);if(k<=0)continue;const q=P.tb([x,y]);feuille(c,q[0],q[1]-3,7*ez(k),-2.6,1);feuille(c,q[0],q[1]-3,7*ez(k),-.5,2);poser(c,q[0],q[1]-6,.8*k*(1+.35*Math.sin(k*PI)),x,v,0)}}
/* racines qui partent du ventre et rentrent en terre, devant lui */
const RT=[[-90,-22,-168,28,0,8],[-52,-18,-108,38,.25,9],[16,-18,-26,40,.1,8.5],[84,-18,64,42,.4,8],[140,-22,236,24,.2,8]];
function racines(c,P){const g=P.v-T.pousse+.3;if(g<=0)return;RT.forEach(([x0,y0,x1,y1,d,w],i)=>{const k=ez(cl((g-d*2)/1.7,0,1));if(k<=.03)return;const bx=P.bx,Q=sp([[x0+bx,y0],[mix(x0,x1,.3)+bx,mix(y0,y1,.12)],[mix(x0,x1,.68)+bx,mix(y0,y1,.5)+(i%2?4:-3)],[x1+bx,y1]],8),n=Math.max(3,Math.ceil(Q.length*k)),R=Q.slice(0,n);
  c.save();c.translate(2,6);c.globalAlpha*=.35;rub(c,R,[w,w*.8,w*.6,.5],{s:'#081822',b:'#081822',l:'#081822',h:'#081822',k:'#081822'},{li:0,sh:0,rim:0,sec:1});c.restore();
  rub(c,R,[w,w*.95,w*.7,.5],EC,{n:1,seed:140+i,li:.75,sec:1});if(k>.9){const m=ez(cl((g-d*2-1.5)/1,0,1));if(m>0){const z=Q[Math.round(Q.length*.45)];mousse(c,z[0],z[1]-2,22,6*m,150+i)}}})}
function ombre(c,P){const h=cl(P.drop/150,0,1),F={fn:[P.fnx,P.fny,0],ff:[P.ffx,P.ffy,-9],hn:[P.hnx,P.hny,0],hf:[P.hfx,P.hfy,-9]};
  c.fillStyle='rgba(10,28,38,'+(.3+.26*h)+')';c.beginPath();c.ellipse(16+P.bx+20*P.pit,mix(3,9,h),mix(186,204,h)*(1-.18*Math.max(0,P.pit)),mix(15,24,h),0,0,TAU);c.fill();
  /* sous l'encolure et la tête, dès qu'elles s'approchent du sol */const q=P.hp([-40,40]),hh=cl(1+q[1]/150,0,1);if(hh>0){c.fillStyle='rgba(8,24,34,'+.5*hh+')';c.beginPath();c.ellipse(q[0]+20,8,mix(40,96,hh),mix(5,11,hh),0,0,TAU);c.fill()}
  for(const k in F){const f=F[k],l=cl(-(f[1]-f[2])/110,0,1);c.fillStyle='rgba(8,24,34,'+(.55*(1-l))+')';c.beginPath();c.ellipse(f[0]-2,Math.max(f[2],f[1])+1.5,17+12*l,4*(1-.4*l),0,0,TAU);c.fill()}}
function pattes(c,P,S,far){const tb=P.tb,r=P.r,pp=far?mxp(EF,EO,sm(r*1.4)):EC,sh=s=>P.strip*s;
  const D=(k,up,dw)=>Object.assign({},JB[k],{pp,L:JB[k].L.map(x=>x*mix(1,k==='hf'?.68:.8,r))});
  const A=k=>{const a=tb(JB[k].A),f=k[0]==='f';return[a[0]-(f?(far?34:30):0)*r,a[1]+sh(f?(far?-.2:-.5):far?.8:.2)]};
  const pli=k=>k[0]==='f'?sm((P.v-5.65)/.3)*(1-sm((P.v-6.45)/.3)):0;
  return{h:()=>jambe(c,D(far?'hf':'hn'),A(far?'hf':'hn'),far?[P.hfx,P.hfy]:[P.hnx,P.hny],S,P.t,far?Math.max(-9,P.hfy):Math.max(0,P.hny),0),
    f:()=>jambe(c,D(far?'ff':'fn'),A(far?'ff':'fn'),far?[P.ffx,P.ffy]:[P.fnx,P.fny],S,P.t,far?-9+Math.max(0,P.ffy+9):Math.max(0,P.fny),pli(far?'ff':'fn'))}}
/* épaule du jeu (epaulePlan) ; couché (k), ses deux brins se fondent en pointe dans l'encolure au lieu de finir en coupe */
function epauleC(c,tb,K0,k){const q=(x,y)=>tb([x,y]),K=[K0[0]+34*k,K0[1]+16*k],z=(u,dx)=>[K[0]+dx,K[1]-u*(1-.7*k)];
  rub(c,sp([q(-66,-298),q(-78,-262),q(-94,-226),m2(q(-102,-192),z(30,8),.5),z(20,6+10*k)],7),[5,14,16,mix(12,9,k),mix(4,.4,k)],EC,{n:1,seed:94,nl:1,li:.5,sec:1});
  rub(c,sp([q(-92,-306),q(-110,-272),q(-120,-232),m2(q(-114,-194),z(26,-2),.5),z(14,0)],7),[6,19,21,mix(14,11,k),mix(6,.4,k)],EC,{n:3,seed:95,nl:1,li:.7,rim:1.2,sec:1})}
function cerf(c,v,t,o){o=o||{};nd();v=Math.max(.9,v);const P=pose(v,t),r=P.r,ve=P.seve,L=[T.l1,T.l2,T.l3].map(a=>cl((v-a)/.22,0,1));
  const S={t,sec:0,pal:4,vein:ve,eyes:P.yeux,open:1,bloom:0,grow:1,trail:0,lanternGone:v>=T.l1,liens:v>=T.l1?L:null,gal:0,sc:.84,x:700,lie:0,moss:0};
  c.save();c.translate(700,498);c.scale(.84,.84);ombre(c,P);petalesFin(c,v,false);
  {const q=P.tb([166,-264]),w=P.queue+Math.sin(t*1.1)*3*(1-r);queue(c,q,-w/42-.35*r)}
  const N=pattes(c,P,S,0),F=pattes(c,P,S,1),dv=r>.4;
  if(!dv){F.h();F.f()}
  racines(c,P);ventre(c,P);
  c.save();c.transform(P.M[0],P.M[1],P.M[2],P.M[3],P.M[4],P.M[5]);torse(c,[0,-300],[100,-300],P.br,true);
  if(v>=T.l1&&v<T.l3)lanterneTenue(c,v,t);
  c.restore();
  c.save();c.transform(P.M[0],P.M[1],P.M[2],P.M[3],P.M[4],P.M[5]);tronc2(c,S,t,MF,p=>p,P.br/2.2,()=>0);c.restore();
  if(v>=T.l1&&v<T.l3){c.save();c.transform(P.M[0],P.M[1],P.M[2],P.M[3],P.M[4],P.M[5]);lanterneTenue(c,v,t);c.restore()}
  reprise(c,P);
  if(dv){F.h();F.f()}
  const kh=N.h().K,tbK=P.tb;cuisse(c,tbK,kh);const kf=N.f().K;
  cou(c,P,S,()=>epauleC(c,tbK,kf,sm((r-.35)/.5)));
  CF3.plaies(c,tbK);
  petalesFin(c,v,true);c.restore();return P}
const MF={t:null,s:{},f:{},neuf:true,dt:0};   /* tissus sans mémoire : tronc2 les remet à la pose à chaque image */
/* la lanterne dans la poitrine : elle ne tient plus que par les racines qui restent, elle balance */
function lanterneTenue(c,v,t){const a=cl((v-T.l1)/.3,0,1),b=cl((v-T.l2)/.3,0,1);c.save();c.translate(-70+3*a+7*b,-217+5*a+13*b);LB.drawLantern(c,0,0,0,null,.16*a-.42*b+Math.sin((v-T.l2)*13)*.16*b,0);c.restore()}
function lanterneTient(v){const P=pose(v,0),q=P.tb([-60,-199]);return[700+q[0]*.84,498+q[1]*.84]}
return{T,piste,osc,pose,cerf,liens,choc:{v:0},lanterneTient,feuille,Z}})();
return{FC,oeil,NB,naitre,masque,ORB,drawStump,drawStag,bras2,armDown,stumpPiece,PSOL,chunks,foulee,rub,sp,spc,forme,fil,tr,mousse,poser,flux,mix,m2,EC,EO,OS,CO,SEV,SEH,PETC,WILC,BM,build:()=>nd(),prepare,SP:()=>(nd(),SP),spr,reset(){MS=M0();MC=M0()}}})(SP.p3a,SP.p3b.ultc.f);
