/* ---------- GF : la glace cède au-dessus du Grand Blanc (intro, quatrième plan ; dans NF) ----------
   Son dos la bombe en passant : trois cassures s'ouvrent l'une après l'autre, fixes dans la plaque ; les morceaux se décalent, et la trace reste sous les pas du Veilleur. */
const GF=(()=>{const {HZ}=LB.grands,TAU_=Math.PI*2,EC=.4,PLAQUE=[[-170,408],[130,409],[196,414],[226,424],[212,440],[250,456],[232,476],[276,498],[254,520],[290,548],[-170,548]];
const tr=X=>.05+2.15*(X+250)/770,C=[[28,474,92,7,1],[112,508,104,8,2],[186,468,84,7,3]].map(([x,y,l,n,s])=>{const A=[];for(let i=0;i<n;i++){const a=(i+.55*(HZ(i,s)-.5))/n*TAU_+s,L=l*(.62+.6*HZ(i,s+4)),P=[[x,y]];let b=a;for(let k=1;k<=4;k++){b+=(HZ(i*5+k,s+6)-.5)*.75;const d=L/4*(.8+.4*HZ(i*5+k,s+7)),q=P[k-1];P.push([q[0]+Math.cos(b)*d,q[1]+Math.sin(b)*d*EC])}A.push(P)}
  /* d'un bras à l'autre : la plaque se découpe */
  const R=[];A.forEach((P,i)=>{const Q_=A[(i+1)%n],k=HZ(i,s+9)<.5?2:1;R.push([P[k],[(P[k][0]+Q_[k][0])/2+(HZ(i,s+10)-.5)*9,(P[k][1]+Q_[k][1])/2+(HZ(i,s+11)-.5)*4],Q_[k]])});
  return{x,y,s,t:tr(x),l,A:A.map((P,i)=>FT.casse(P,9,2.2,s*20+i)),R:R.map((P,i)=>FT.casse(P,8,1.8,s*30+i)),B:A,k:R}});
const clip=c=>{c.beginPath();PLAQUE.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip()};
function peint(c,lt){if(lt<C[0].t-.1)return;c.save();clip(c);const V=['#031027',T('glace',.44),T('glace',.99)];
  for(const z of C){const u=lt-z.t;if(u<=0)continue;const q=1-Math.pow(1-Math.min(1,u/.34),3),h=1+.55*Math.exp(-u*3);
    /* les morceaux du milieu se décalent : une face prend la lune, l'autre s'assombrit ; la cassure descend dans l'épaisseur, blanche et trouble */
    z.B.forEach((P,i)=>{const N=z.B[(i+1)%z.B.length],R=z.k[i],k=es((u-.1)/.25),dy=-2.6*h*k*HZ(i,z.s+12);poly(c,[[z.x,z.y+dy],[P[1][0],P[1][1]+dy],R[0],R[1],R[2],[N[1][0],N[1][1]+dy]],T('glace',[.7,.3,.56,.2,.64,.36][i%6],.42*k));
      const w=11*k;poly(c,[P[0],P[1],P[2],[P[2][0]+2,P[2][1]+w*.5],[P[1][0]+3,P[1][1]+w],[P[0][0]+3,P[0][1]+w]],'rgba(206,238,248,'+.2*k+')')});
    z.A.forEach((P,i)=>{const n=Math.max(2,Math.ceil(P.length*q));FT.fente(c,P.slice(0,n),(j,v)=>3.1*h*q*Math.pow(1-v,.7),V,z.s*7+i,.5)});
    if(u>.12){const g=Math.min(1,(u-.12)/.2);z.R.forEach((P,i)=>FT.fente(c,P.slice(0,Math.max(2,Math.ceil(P.length*g))),(j,v)=>1.7*g*(.35+.65*Math.sin(Math.PI*(.15+.7*v))),V,z.s*9+i,.5))}
    /* copeaux et poudre soufflés par la fente : ils retombent autour, et y restent */
    for(let i=0;i<16;i++){const a=HZ(i,z.s+20)*TAU_,v=26+54*HZ(i,z.s+21),vz=70+90*HZ(i,z.s+22),tf=vz/210,d=Math.min(u,tf),s=(1+2.2*HZ(i,z.s+23)),X=z.x+Math.cos(a)*v*d,Y=z.y+Math.sin(a)*v*d*EC,H=vz*d-210*d*d;if(H>.5){c.fillStyle='rgba(2,12,34,.3)';c.beginPath();c.ellipse(X,Y,s*1.2,s*.5,0,0,TAU_);c.fill()}poly(c,[[X-s,Y-H],[X-s*.2,Y-H-s*1.1],[X+s,Y-H-s*.2],[X+s*.3,Y-H+s*.5]],T('glace',.98));poly(c,[[X-s,Y-H],[X+s*.3,Y-H+s*.5],[X+s,Y-H-s*.2]],T('glace',.5))}}
  c.restore()}
return{peint}})();
