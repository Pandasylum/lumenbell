/* Planche « La Sans-Fond » : les dessins « Après » (dans l'IIFE du chapitre ; rien de ce fichier ne va dans le jeu tel quel).
   La Sans-Fond refaite au rendu du C1 : masses mates en 4 tons de marée, assises sombres, touches au pinceau clippées, liseré clair
   (froid, côté lune ; chaud et léger, côté lanterne du Veilleur), aucun grand halo. Lore : la lueur turquoise est volée, FIXE (aucune pulsation).
   - le manteau : un crâne bosselé de céphalopode, sillons, nodules, quatre puits, bord en lambeaux ; au bas du manteau, une bande plus mince
     où l'on devine le dedans : un noir d'abysse piqué de points turquoise fixes (le Lumen mangé, « ambiance cosmique ») ;
   - le gouffre : bourrelet de chair plissé, deux rangées de crocs d'os courbés vers l'intérieur, gorge annelée, la lueur volée tout au fond ;
   - la barbe : tentacules de face sous le gouffre (le côté Cthulhu), bras épais derrière, filaments ;
   - les tentacules : une seule recette (corps mat, ventre d'ombre, bande claire, liseré, ventouses), pour les liaisons, les bras d'attaque,
     ceux qui ceinturent la tour (forme I) et ceux de la naissance ;
   - les liaisons : chaque pièce en orbite est tenue par un vrai bras qui part sous le manteau et s'enroule (un tour derrière, un tour devant,
     la pointe qui pend) : au col des cloches, au fût de l'ancre, au bord des anneaux. Plus de sangle fine.
   Coût : manteau cuit une fois (un calque), le reste en tracés courts par image ; aucun calque plein écran. */
var SFP=window.SFP={fix:true,sort:null};
(function(){
  const TAU=Math.PI*2,lp=(a,b,k)=>a+(b-a)*k,cl=v=>v<0?0:v>1?1:v;
  const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
  const bz=(p,u)=>{const v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,d=u*u*u;return[a*p[0][0]+b*p[1][0]+c*p[2][0]+d*p[3][0],a*p[0][1]+b*p[1][1]+c*p[2][1]+d*p[3][1]]};
  /* palette de marée, désaturée : nuit (assise), fond, base, mi, clair, touche ; os des crocs ; ventouses */
  const C={nuit:'#061a1f',fond:'#0e2f35',base:'#174549',mi:'#245a5b',clair:'#367369',touche:'#4f8a80',
    lis:'rgba(196,242,228,.45)',chaud:'rgba(255,196,150,.32)',os:'#b3b8a2',osO:'#69705f',osB:'#2b302a',vent:'#55877f',ventC:'#1d4846',lum:'111,240,230'};
  const LUM='#8ff5ea';
  SFP.C=C;

  /* ---------- la recette de tentacule ----------
     p : 4 points de Bézier ; w : largeur à la racine ; al : opacité ; crocs : épines d'os sur le dos ; fin : part de largeur à la pointe ;
     tour : les deux bouts s'enfoncent dans une ombre (tentacule qui ceinture la tour) */
  function tent(c,p,w,al=1,crocs=0,fin=.12,tour=false,curl=0){if(al<=0||w<=.5)return;
    /* une tentacule qui part du corps (bras d'attaque, liaison) sort de SOUS le manteau, sur le côté, jamais du visage :
       sa racine est ramenée sous le bord, et un pli de chair (collerette) la recouvre */
    let col=null;const M=SFP.M;if(M&&!SFP.dansCorps){const dx=p[0][0]-M.x,dy=p[0][1]-M.y;if(Math.abs(dx)<1.4*M.r&&dy>-1.3*M.r&&dy<.5*M.r){
      const sg=(Math.abs(p[1][0]-M.x)>4?Math.sign(p[1][0]-M.x):Math.sign(dx))||1,nx=M.x+sg*Math.min(1.05*M.r,Math.abs(dx)*.4+.55*M.r),ny=M.y+.3*M.r,ox=nx-p[0][0],oy=ny-p[0][1];
      p=[[nx,ny],[p[1][0]+ox*.6,p[1][1]+oy*.6+.2*M.r],[p[2][0]+ox*.2,p[2][1]+oy*.2],p[3]];col={x:nx,y:ny,sg,r:M.r}}}
    const L=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])+Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1])+Math.hypot(p[3][0]-p[2][0],p[3][1]-p[2][1]);
    const n=Math.max(6,Math.min(18,Math.round(L/13))),Q=[];
    for(let i=0;i<=n;i++){const u=i/n,q=bz(p,u),a=bz(p,Math.min(1,u+.02)),b=bz(p,Math.max(0,u-.02));let nx=-(a[1]-b[1]),ny=a[0]-b[0];const l=Math.hypot(nx,ny)||1;
      const sw=1+.3*Math.pow(Math.max(0,1-u/.14),2);Q.push({q,nx:nx/l,ny:ny/l,e:w/2*lp(1,fin,Math.pow(u,1.3))*sw})}
    /* la pointe s'enroule (curl : angle total en radians, son signe donne le sens) */
    if(curl){const i0=Math.floor(n*.62),O=Q.map(o=>o.q.slice());for(let i=i0+1;i<=n;i++){const th=curl*Math.pow((i-i0)/(n-i0),1.4),ca=Math.cos(th),sa=Math.sin(th),d=[O[i][0]-O[i-1][0],O[i][1]-O[i-1][1]],P=Q[i-1].q,o=Q[i];
      o.q=[P[0]+d[0]*ca-d[1]*sa,P[1]+d[0]*sa+d[1]*ca];const nx=o.nx*ca-o.ny*sa,ny=o.nx*sa+o.ny*ca;o.nx=nx;o.ny=ny}}
    /* côté éclairé choisi une fois (haut-gauche : la lune et la lanterne), pour que la lumière ne saute pas d'un bord à l'autre */
    const m=Q[n>>1],s=(m.nx*-.55+m.ny*-.83)>=0?1:-1;
    const off=k=>Q.map(o=>[o.q[0]+o.nx*o.e*k*s,o.q[1]+o.ny*o.e*k*s]);
    const poly=(A,B)=>{c.moveTo(A[0][0],A[0][1]);for(let i=1;i<A.length;i++)c.lineTo(A[i][0],A[i][1]);for(let i=B.length-1;i>=0;i--)c.lineTo(B[i][0],B[i][1]);c.closePath()};
    const lit=off(1),dark=off(-1);
    c.save();c.globalAlpha*=al;c.lineJoin='round';c.lineCap='round';
    const T_=tour?{b:C.base,m:C.clair,k:C.touche}:{b:C.base,m:C.mi,k:C.clair};   // les tentacules qui ceinturent la tour (forme I) : un ton plus clair, pour peser sur la tour
    c.beginPath();poly(lit,dark);c.fillStyle=T_.b;c.fill();c.strokeStyle=C.nuit;c.lineWidth=Math.max(1.2,w*(tour?.15:.09));c.stroke();
    c.beginPath();poly(off(-.15),dark);c.fillStyle=C.fond;c.fill();                       // le ventre, dans l'ombre
    c.beginPath();poly(off(.88),off(.3));c.fillStyle=T_.m;c.fill();                         // la bande claire
    if(w>14){const k=Math.ceil(n*.7);c.beginPath();poly(off(.72).slice(0,k),off(.5).slice(0,k));c.fillStyle=T_.k;c.fill()}
    c.beginPath();for(let i=1;i<n;i++){const o=lit[i];i===1?c.moveTo(o[0],o[1]):c.lineTo(o[0],o[1])}c.strokeStyle=tour?'rgba(206,248,234,.8)':C.lis;c.lineWidth=Math.max(.8,w*(tour?.08:.06));c.stroke();   // liseré
    /* ventouses : sur le ventre, petites et mates ; une rangée, de plus en plus petites vers la pointe */
    /* ventouses : de petites coupes posées sur le bord du ventre (à moitié hors de la silhouette), comme vues de côté */
    if(w>=6){const cs=[];for(let i=2;i<n-1;i++){const o=Q[i],r=o.e*.38;if(r<1)continue;const x=o.q[0]-o.nx*o.e*.86*s,y=o.q[1]-o.ny*o.e*.86*s,a=Math.atan2(o.ny*s,o.nx*s);cs.push([x,y,r,a])}
      c.beginPath();for(const[x,y,r,a]of cs){c.moveTo(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5);c.ellipse(x,y,r*.62,r,a,0,TAU)}c.fillStyle=C.mi;c.fill();c.strokeStyle=C.nuit;c.lineWidth=.9;c.stroke();
      c.beginPath();for(const[x,y,r,a]of cs){const cx=x-Math.cos(a)*r*.22,cy=y-Math.sin(a)*r*.22;c.moveTo(cx+r*.3,cy);c.ellipse(cx,cy,r*.3,r*.55,a,0,TAU)}c.fillStyle=C.fond;c.fill()}
    if(crocs){c.beginPath();for(let i=3;i<n-1;i+=3){const o=Q[i],b=lit[i],h=o.e*1.1+3,tx=o.nx*s,ty=o.ny*s,ax=-ty,ay=tx;
        c.moveTo(b[0]+ax*o.e*.35,b[1]+ay*o.e*.35);c.quadraticCurveTo(b[0]+tx*h*.7+ax*o.e*.2,b[1]+ty*h*.7+ay*o.e*.2,b[0]+tx*h-ax*h*.45,b[1]+ty*h-ay*h*.45);c.lineTo(b[0]-ax*o.e*.35,b[1]-ay*o.e*.35);c.closePath()}
      c.fillStyle=C.os;c.fill();c.strokeStyle=C.osB;c.lineWidth=1;c.stroke()}
    if(tour){c.beginPath();const k=Math.max(1,Math.round(n*.07));poly(lit.slice(0,k),dark.slice(0,k));poly(lit.slice(n-k),dark.slice(n-k));c.fillStyle='rgba(2,10,14,.45)';c.fill()}
    if(col){const fw=Math.max(w*.95,.16*col.r),x=col.x,y=col.y-.06*col.r;   // le pli de chair du bord du manteau, par-dessus la racine
      c.beginPath();c.moveTo(x-fw,y-.05*col.r);c.quadraticCurveTo(x-fw*.9,y+fw*.55,x,y+fw*.62);c.quadraticCurveTo(x+fw*.9,y+fw*.55,x+fw,y-.05*col.r);c.quadraticCurveTo(x,y-.12*col.r,x-fw,y-.05*col.r);c.closePath();
      c.fillStyle=C.fond;c.fill();c.strokeStyle=C.nuit;c.lineWidth=1.4;c.stroke();
      c.beginPath();c.moveTo(x-fw*.8,y);c.quadraticCurveTo(x-fw*.5,y+fw*.4,x,y+fw*.45);c.strokeStyle=C.base;c.lineWidth=fw*.18;c.stroke()}
    c.restore()}
  SFP.tent=tent;

  /* ---------- le manteau, cuit une fois ---------- (repère : r = 80, centre du corps en 0,0 ; le gouffre en 0,-27) */
  const R0=80,SC=3,OX=1.55*R0,OY=1.42*R0;
  function manteauPath(){const r=R0,p=new Path2D(),N=46,cy=.16*r;
    /* le dessus : une ellipse haute, bosselée (lobes de crâne et renflements) */
    for(let i=0;i<=N;i++){const th=Math.PI+i/N*Math.PI,k=1+.05*Math.sin(th*6+.4)+.022*Math.sin(th*11+1.3)+.03*Math.exp(-Math.pow((th-4.35)/.22,2)),
      x=Math.cos(th)*1.3*r*k,y=cy+Math.sin(th)*1.38*r*k;i?p.lineTo(x,y):p.moveTo(x,y)}
    /* le bord : lambeaux de chair inégaux qui pendent (de droite à gauche) */
    const nl=9,R=rnd(19);for(let i=0;i<nl;i++){const x0=lp(1.3,-1.3,i/nl)*r,x1=lp(1.3,-1.3,(i+1)/nl)*r,d=(.17+R()*.16)*r,xm=(x0+x1)/2+(R()-.5)*.08*r;
      p.quadraticCurveTo(x0-(x0-x1)*.1,cy+d*.9,xm,cy+d);p.quadraticCurveTo(x1+(x0-x1)*.1,cy+d*.9,x1,cy+(i===nl-1?0:.04*r))}
    p.closePath();return p}
  let CAL=null;
  function cuire(){const e=document.createElement('canvas');e.width=Math.ceil(OX*2*SC);e.height=Math.ceil((OY+.62*R0)*SC);const c=e.getContext('2d');c.setTransform(SC,0,0,SC,OX*SC,OY*SC);
    const r=R0,M=manteauPath(),R=rnd(7);
    c.fillStyle=C.base;c.fill(M);
    c.save();c.clip(M);
    /* assise : l'ombre tourne le crâne (côté droit et dessous), en tons posés */
    c.fillStyle=C.fond;c.beginPath();c.moveTo(.2*r,-1.3*r);c.bezierCurveTo(1.25*r,-1.05*r,1.55*r,-.2*r,1.35*r,.6*r);c.lineTo(-1.4*r,.6*r);c.lineTo(-1.4*r,.02*r);c.bezierCurveTo(-.6*r,.12*r,.4*r,.08*r,.95*r,-.1*r);c.bezierCurveTo(1.05*r,-.6*r,.8*r,-1.05*r,.2*r,-1.3*r);c.fill();
    c.fillStyle=C.nuit;c.beginPath();c.moveTo(1.4*r,-.35*r);c.bezierCurveTo(1.2*r,0,1*r,.1*r,.3*r,.14*r);c.lineTo(-1.4*r,.14*r);c.lineTo(-1.4*r,.6*r);c.lineTo(1.4*r,.6*r);c.fill();
    /* les plans clairs : lobes du crâne tournés vers la lune */
    const lobe=(x,y,rx,ry,a,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x*r,y*r,rx*r,ry*r,a,0,TAU);c.fill()};
    lobe(-.52,-.78,.5,.36,-.5,C.mi);lobe(.08,-.98,.42,.24,-.1,C.mi);lobe(-.95,-.3,.28,.36,-.2,C.mi);
    lobe(-.6,-.88,.3,.18,-.55,C.clair);lobe(-.02,-1.08,.24,.1,-.1,C.clair);lobe(-1.05,-.42,.12,.2,-.2,C.clair);
    /* sillons : du sommet vers le bord, un trait d'ombre et son arête claire du côté de la lune */
    [-1.0,-.45,.4,.9].forEach((u,i)=>{const a=[u*r*.55,-(.95-.1*Math.abs(u))*r],m=[u*r*.95+.08*r,-.45*r],b=[u*r*1.12,.1*r];
      c.lineCap='round';c.strokeStyle=C.fond;c.globalAlpha=.75;c.lineWidth=.09*r;c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...m,...b);c.stroke();
      if(u<.5){c.strokeStyle=C.touche;c.lineWidth=.02*r;c.beginPath();c.moveTo(a[0]-.05*r,a[1]+.04*r);c.quadraticCurveTo(m[0]-.06*r,m[1],b[0]-.06*r,b[1]-.02*r);c.stroke()}c.globalAlpha=1});
    /* nodules (peau de céphalopode) : petite masse, assise d'ombre, point clair */
    for(let i=0;i<26;i++){const th=Math.PI*(1.08+R()*.84),d=.35+R()*.55,x=Math.cos(th)*1.25*r*d,y=.16*r+Math.sin(th)*1.32*r*d,rr=(.025+R()*.045)*r,lit=x<.3*r;
      c.globalAlpha=.55;c.fillStyle=lit?C.clair:C.fond;c.beginPath();c.ellipse(x,y,rr*1.3,rr,0,0,TAU);c.fill();
      if(lit){c.fillStyle=C.touche;c.beginPath();c.ellipse(x-rr*.35,y-rr*.3,rr*.5,rr*.32,0,0,TAU);c.fill()}c.globalAlpha=1}
    /* pinceau, clippé dans le manteau : touches claires en haut à gauche, sombres en bas à droite, dans le sens des sillons */
    c.lineCap='round';for(let i=0;i<220;i++){const x=(R()*2.6-1.3)*r,y=(R()*1.5-1.3)*r,up=(x+y*.8)< -.2*r,a=Math.atan2(y+1.2*r,x)+(R()-.5)*.4,l=(.06+R()*.12)*r;
      c.strokeStyle=up?C.touche:C.nuit;c.globalAlpha=.18+R()*.4;c.lineWidth=(.008+R()*.016)*r;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
    c.globalAlpha=1;
    /* la bande mince du bas : on devine le dedans, un noir d'abysse piqué de lueurs fixes (le Lumen mangé) */
    const bande=new Path2D();bande.moveTo(-1.32*r,-.06*r);bande.bezierCurveTo(-.7*r,.06*r,.7*r,.06*r,1.32*r,-.06*r);bande.lineTo(1.4*r,.7*r);bande.lineTo(-1.4*r,.7*r);bande.closePath();
    c.fillStyle='rgba(2,9,12,.55)';c.fill(bande);
    c.save();c.clip(bande);for(let i=0;i<34;i++){const x=(R()*2.5-1.25)*r,y=(-.02+R()*.42)*r,rr=.4+R()*1.3;c.fillStyle=`rgba(${C.lum},${.35+R()*.55})`;c.beginPath();c.arc(x,y,rr,0,TAU);c.fill()}
      for(let i=0;i<5;i++){const x=(R()*2-1)*r,y=(.04+R()*.2)*r,g=c.createRadialGradient(x,y,0,x,y,7);g.addColorStop(0,`rgba(${C.lum},.5)`);g.addColorStop(1,`rgba(${C.lum},0)`);c.fillStyle=g;c.fillRect(x-7,y-7,14,14)}
      c.strokeStyle='rgba(30,80,80,.5)';c.lineWidth=.012*r;for(let i=-6;i<=6;i++){c.beginPath();c.moveTo(i*.2*r,.02*r);c.quadraticCurveTo(i*.22*r,.25*r,i*.24*r,.5*r);c.stroke()}c.restore();
    /* quatre puits (à la place des quatre boucles d'origine) : pli de chair, fond noir, un point fixe de lueur volée */
    [[-.86,-.52,-.7],[-.46,-.88,-.35],[.46,-.88,.35],[.86,-.52,.7]].forEach(([u,v,an])=>{const x=u*r*.98,y=v*r*.95;
      c.save();c.translate(x,y);c.rotate(an);c.fillStyle=C.fond;c.beginPath();c.ellipse(0,.01*r,.16*r,.09*r,0,0,TAU);c.fill();c.fillStyle='#03100f';c.beginPath();c.ellipse(0,0,.085*r,.04*r,0,0,TAU);c.fill();
      c.strokeStyle=u<0?C.touche:C.mi;c.lineWidth=.016*r;c.beginPath();c.ellipse(0,-.01*r,.13*r,.07*r,0,Math.PI*1.1,Math.PI*1.9);c.stroke();c.restore();
      c.fillStyle=LUM;c.beginPath();c.arc(x,y,.022*r,0,TAU);c.fill()});
    c.restore();
    /* contour en ton de nuit, liseré froid côté lune (haut-gauche), liseré chaud léger côté lanterne (bas-gauche) */
    c.strokeStyle=C.nuit;c.lineWidth=.035*r;c.stroke(M);
    c.save();c.clip(new Path2D(`M${-2*r} ${-2*r}L${.45*r} ${-2*r}L${-.2*r} ${-.2*r}L${-2*r} ${-.05*r}Z`));c.strokeStyle=C.lis;c.lineWidth=.024*r;c.stroke(M);c.restore();
    c.save();c.clip(new Path2D(`M${-2*r} ${-.5*r}L${-.7*r} ${-.5*r}L${-.6*r} ${r}L${-2*r} ${r}Z`));c.strokeStyle=C.chaud;c.lineWidth=.03*r;c.stroke(M);c.restore();
    return e}

  /* ---------- la gueule (vivante : s'ouvre, se ferme) ----------
     une gueule verticale : deux lèvres de chair épaisses qui s'écartent sur le gouffre, des crocs d'os inégaux qui se croisent,
     la gorge annelée, et tout au fond la lueur volée (fixe). clos : les lèvres se referment ; o : ouverture */
  function gueule(c,r,o,clos,lum){const gy=-.34*r,k=(.3+.7*o)*(1-.95*clos),ry=.4*r,rx=.3*r*k,N=16;
    const hw=t=>Math.pow(Math.sin(Math.PI*t),.85),Y=t=>gy+(t*2-1)*ry;
    const cote=(sg,f)=>{const P=[];for(let i=0;i<=N;i++){const t=i/N;P.push([sg*f(t),Y(t)])}return P};
    const fill=(A,B,col)=>{c.beginPath();A.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let i=B.length-1;i>=0;i--)c.lineTo(B[i][0],B[i][1]);c.closePath();c.fillStyle=col;c.fill()};
    const lev=t=>rx*hw(t)+.2*r*Math.pow(Math.sin(Math.PI*(.04+.92*t)),.55)+.02*r,bord=t=>rx*hw(t);
    /* la masse des deux lèvres et leur pourtour */
    const ext=sg=>{const P=[];for(let i=0;i<=N;i++){const t=i/N;P.push([sg*lev(t),gy+(t*2-1)*ry*1.12])}return P};
    const EL=ext(-1),ER=ext(1);c.beginPath();EL.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let i=N;i>=0;i--)c.lineTo(ER[i][0],ER[i][1]);c.closePath();
    c.fillStyle=C.base;c.fill();c.strokeStyle=C.nuit;c.lineWidth=r*.022;c.stroke();
    fill(EL,cote(-1,t=>bord(t)+.05*r*hw(t)),C.mi);                                     // lèvre gauche, tournée vers la lune
    fill(cote(-1,t=>lev(t)*.82),cote(-1,t=>lev(t)*.55),C.clair);
    fill(ER,cote(1,t=>lev(t)*.7),C.fond);                                              // lèvre droite, dans l'ombre
    c.lineCap='round';for(let j=0;j<4;j++){const t=.2+j*.19;for(const sg of[-1,1]){const x0=sg*(bord(t)+.04*r),x1=sg*lev(t)*.92,y=Y(t);
      c.strokeStyle=sg<0?C.base:C.nuit;c.lineWidth=r*.016;c.beginPath();c.moveTo(x0,y);c.quadraticCurveTo((x0+x1)/2,y+.04*r,x1,y-.02*r);c.stroke()}}   // plis
    c.strokeStyle=C.lis;c.lineWidth=r*.014;c.beginPath();EL.slice(2,Math.round(N*.6)).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
    if(k<.04){c.strokeStyle=C.nuit;c.lineWidth=r*.03;c.beginPath();c.moveTo(0,Y(0));c.lineTo(0,Y(1));c.stroke();return}
    /* le gouffre */
    const HL=cote(-1,bord),HR=cote(1,bord);const trou=()=>{c.beginPath();HL.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let i=N;i>=0;i--)c.lineTo(HR[i][0],HR[i][1]);c.closePath()};
    trou();c.fillStyle='#010507';c.fill();
    c.save();trou();c.clip();
      for(let i=1;i<=4;i++){const f=1-i*.2;c.strokeStyle=`rgba(30,78,78,${.6-i*.11})`;c.lineWidth=r*.026*f;c.beginPath();c.ellipse(0,gy+i*.03*r,rx*f*.95,ry*f*.9,0,0,TAU);c.stroke()}
      if(lum>0){const ly=gy+.12*r,g=c.createRadialGradient(0,ly,0,0,ly,.15*r);g.addColorStop(0,`rgba(${C.lum},${.8*lum})`);g.addColorStop(1,`rgba(${C.lum},0)`);c.fillStyle=g;c.fillRect(-.2*r,ly-.2*r,.4*r,.4*r);
        c.fillStyle=`rgba(226,255,250,${lum})`;c.beginPath();c.ellipse(0,ly,.022*r*(.5+.5*o),.03*r*(.5+.5*o),0,0,TAU);c.fill()}
    c.restore();
    /* crocs d'os inégaux, plantés au bord des lèvres, pointés vers l'axe ; ceux de gauche et de droite alternent et se croisent */
    const croc=(sg,t,len,wd)=>{const bx=sg*bord(t)*1.02,by=Y(t),l=Math.min(len*r,rx*hw(t)*1.25+.02*r),b=wd*r,dy=(t-.5)*.5;const ux=-sg,uy=dy,ul=Math.hypot(ux,uy);const vx=ux/ul,vy=uy/ul,px=-vy,py=vx;
      if(l<1.5)return;c.beginPath();c.moveTo(bx+px*b,by+py*b);c.quadraticCurveTo(bx+vx*l*.6+px*b*.4,by+vy*l*.6+py*b*.4,bx+vx*l,by+vy*l+(t<.5?1:-1)*l*.12);c.quadraticCurveTo(bx+vx*l*.5-px*b*.5,by+vy*l*.5-py*b*.5,bx-px*b,by-py*b);c.closePath();
      c.fillStyle=sg>0?C.osO:C.os;c.fill();c.strokeStyle=C.osB;c.lineWidth=Math.max(.7,r*.009);c.stroke()};
    [[.13,.1,.028],[.27,.2,.04],[.42,.26,.048],[.58,.22,.044],[.73,.24,.046],[.88,.12,.03]].forEach(([t,l,w],j)=>{croc(-1,t,l,w);croc(1,t+.07,l*(.8+.3*Math.sin(j*2.7)),w*.9)});
    trou();c.strokeStyle=C.nuit;c.lineWidth=r*.022;c.stroke()}

  /* le Gouffre : la gueule verticale distendue (r : rayon de la maquette, 34 fermée à 138 grande ouverte) ; le centre du gouffre reste au point de la maquette */
  SFP.gouffre=(c,t,r,a,M)=>{const R=r*1.45;c.save();c.globalAlpha*=cl(a);c.translate(M[0],M[1]+.34*R);gueule(c,R,cl(a),0,1);c.restore()};
  /* ---------- le corps entier : filaments, bras, manteau, gueule, barbe ---------- */
  SFP.corps=(c,x,y,r,t,a=1,o=1,Q={})=>{if(a<=0||r<2)return;if(!CAL)CAL=cuire();SFP.M=r>=60?{x,y,r}:null;SFP.dansCorps=true;try{corps0(c,x,y,r,t,a,o,Q)}finally{SFP.dansCorps=false}};
  const corps0=(c,x,y,r,t,a,o,Q)=>{const pli=Q.pli||0,clos=Q.clos||0,lum=Q.lum??1;
    c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(Q.rot||0);c.scale(lp(1,.52,pli),lp(1,1.34,pli));
    const w=(k,m=1)=>Math.sin(t*1.5*m+k)*r*.16,s=r/R0;
    /* filaments, derrière : fins, longs, qui dérivent */
    for(let k=0;k<5;k++){const u=(k-2)/2;tent(c,[[u*r*.95,r*.22],[u*r*1.35+w(k),r*.95],[u*r*1.05-w(k+2),r*1.75],[u*r*1.5+w(k+4),r*(2.2+(k%3)*.35)*(.55+.45*o)]],r*.06,.7,0,.3)}
    /* quatre bras épais, derrière, sous le manteau (les crochets sortent quand la gueule s'ouvre) */
    [-1,-.45,.45,1].forEach((u,k)=>tent(c,[[u*r*.6,r*.18],[u*r*1.85+w(k,.7),r*.3],[u*r*2.05-w(k+1,.8),r*(1.25+(k%2)*.4)],[u*r*1.3+w(k+3),r*(1.75+(k%2)*.3)*(.45+.55*o)]],r*.3,1,1,.1,false,(u<0?-1:1)*(2.2+.6*Math.sin(t*.9+k))));
    c.drawImage(CAL,-OX*s,-OY*s,CAL.width/SC*s,CAL.height/SC*s);
    gueule(c,r,o,clos,lum);
    /* la barbe : trois tentacules de face, sous le gouffre ; ils s'écartent quand la gueule s'ouvre */
    const gy=-.34*r,yb=gy+.4*r;
    [-1,0,1].forEach((u,k)=>{const sp=u*(.18+.22*o);tent(c,[[u*r*.16,yb],[u*r*.3+sp*r,yb+r*.5],[u*r*.15+sp*r*1.4-w(k+5,.9)*.6,yb+r*1.0],[u*r*.25+sp*r*1.6+w(k+7,1.1),yb+r*(1.45+(k===1?.25:0))]],r*(k===1?.2:.17),1,0,.1,false,(u<0?1:u>0?-1:1.6)*(1.4+.5*Math.sin(t*1.1+k*2))*(1-.6*o))});
    c.restore()};

  /* ---------- les liaisons des pièces en orbite (forme II) ----------
     ph 0 : le bras (derrière la pièce) et le tour arrière ; ph 1 : le tour avant et la pointe qui pend (après la pièce) */
  const GROS={epL:26,epR:26,tete:24,ancre:14,rR1:20,rR2:20,veilleuse:16,cage:20,cape:12,brasLH:14,brasLB:14,brasRH:14,yL:13,yR:13};
  const COL={epL:-34,epR:-34,tete:-30,veilleuse:-22};   // les cloches et la lanterne se tiennent au col (repère de la pièce)
  const hash=s=>{let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))%997;return h};
  const PETIT=new Set(['brasLH','brasLB','brasRH','yL','yR','cape']);
  SFP.lien=(c,n,q,med,tentA,ph,t)=>{if(!q||tentA<=0||(n==='tete'&&q.z===-2)||(ph===1&&PETIT.has(n)))return;
    const r=med.r||80,s=r/R0,sx=q.sx||1,sy=q.sy||1,pr=(GROS[n]||14)*Math.max(sx,sy),h=hash(n),al=cl(tentA*1.25);
    const dc=COL[n]||0,ca=Math.cos(q.r||0),sa=Math.sin(q.r||0),A=[q.x-sa*dc*sy,q.y+ca*dc*sy];   // le point tenu
    const side=A[0]<med.x?-1:1,dx=A[0]-med.x,dy=A[1]-med.y,big=pr>=19;
    const R=[med.x+side*Math.min(1.12,.35+Math.abs(dx)/r*.5)*r,med.y+r*.16];   // la racine, sous le bord du manteau
    const W=(big?.2:.13)*r,wob=Math.sin(t*1.3+h)*10*s;
    /* le tour : une ellipse autour du point tenu, couchée dans l'axe de la pièce (cloches, lanterne) ou en travers de la traction (anneaux, ancre) */
    const axe=COL[n]?(q.r||0):Math.atan2(A[1]-R[1],A[0]-R[0])+Math.PI/2,crx=pr*.74,cry=pr*.3,ex=Math.cos(axe),ey=Math.sin(axe);
    const E=a=>[A[0]+Math.cos(a)*crx*ex-Math.sin(a)*cry*ey,A[1]+Math.cos(a)*crx*ey+Math.sin(a)*cry*ex];
    const a0=side<0?Math.PI:0,ew=W*.55;   // le bras arrive par le côté du corps
    const band=(from,to,w,dark)=>{const pts=[];for(let i=0;i<=12;i++)pts.push(E(lp(from,to,i/12)));c.lineCap='round';c.lineJoin='round';
      const st=(col,lw,dyy=0)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]+dyy):c.moveTo(p[0],p[1]+dyy));c.stroke()};
      st(C.nuit,w+2.2);st(dark?C.fond:C.base,w);if(!dark){st(C.mi,w*.45,-w*.18);st(C.lis,Math.max(.8,w*.12),-w*.42)}};
    c.save();c.globalAlpha*=al;
    if(ph===0){const S0=E(a0),mid=[(R[0]+S0[0])/2+side*30*s,Math.max(R[1],S0[1])+(dy>0?20:-10)*s+wob];
      tent(c,[R,[R[0]+side*40*s,R[1]+50*s+wob*.5],mid,S0],W,1,0,.42);
      if(!PETIT.has(n))band(a0,a0+(side<0?Math.PI:-Math.PI),ew,true)}   // le tour arrière, derrière la pièce
    else{const f1=a0+(side<0?-Math.PI:Math.PI),gx=-Math.sin(axe)*cry*1.5,gy_=Math.cos(axe)*cry*1.5;band(a0,f1,ew,false);   // le tour avant, sur la pièce
      c.save();c.translate(gx,gy_);band(f1+(side<0?Math.PI:-Math.PI)*.15,f1-(side<0?-Math.PI:Math.PI)*.85,ew*.85,false);c.restore();   // un second tour, plus bas
      const P0=E(f1+(side<0?Math.PI:-Math.PI)*.15),P=[P0[0]+gx,P0[1]+gy_],tip=[P[0]+side*8*s,P[1]+16*s+Math.sin(t*2+h)*4*s];
      tent(c,[P,[P[0]+side*10*s,P[1]+2*s],[tip[0]+side*6*s,tip[1]-6*s],tip],ew,1,0,.15)}
    c.restore()};
})();
