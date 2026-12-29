/* ---------- P3 : le Grand Blanc ---------- */
Object.assign(K4.R,{encre:['#030817','#081634','#122c58','#2a5684','#6b9dbb','#dcf0ee'],peau:['#0b2044','#1b446f','#3d759c','#74a9c0','#b4d6da','#f2faee'],os:['#234a72','#5486a4','#94bcc8','#cfe4e2','#fbfdf2']});
const GB4=(()=>{const {T,cristal,ligne,brise,poly,B,lisse,forme}=K4,kM=m=>Math.min(LB.dpr*1.15,m||2);
/* ---------- la plume d'encre : rachis pâle, barbes une à une, bord de fuite déchiré ---------- */
const rach=u=>{const v=1-u;return[v*v*.02+2*v*u*.15+u*u*.55,-(2*v*u*.74+u*u*.99)]},fuite=u=>{const P=VANE.slice(4);let i=1;while(i<P.length-1&&P[i][0]<lp(.52,1,u))i++;const a=P[i-1],b=P[i],x=lp(.52,1,u),k=(x-a[0])/(b[0]-a[0]);return[x,lp(a[1],b[1],k)]};
const plume=(L,Hh,dp,n)=>LB.cacheLayer(L*1.3,Hh+dp+16,c=>{c.translate(L*.12,Hh+8);const P=(q,dx,dy)=>[q[0]*L+(dx||0),q[1]*Hh+(dy||0)],r=rn(n+7);
  if(dp)poly(c,[[-.08*L,dp],[-.02*L,0],[L*.5,-Hh*.2],[L,0],[1.06*L,dp]],T('encre',.12));
  const pts=VANE.map(q=>P(q));c.fillStyle=T('encre',.12);c.fill(forme(pts));
  for(let i=0;i<n;i++){const u=i/n,a=rach(1-u),b=rach(Math.max(0,1-u-1.5/n)),e=fuite(Math.min(1,u*.98)),f=fuite(Math.min(1,(u+1/n)*.98)),h=r(),long=h>.82?-.07:h>.6?.05:.02,A=P(a),Bp=P(b),E1=P([e[0]+long,e[1]+long*.5]),F=P([f[0]-.02,f[1]]);const m=[(A[0]+E1[0])/2+L*.06,(A[1]+E1[1])/2-Hh*.03],m2=[(Bp[0]+F[0])/2+L*.05,(Bp[1]+F[1])/2];
    c.fillStyle=T('encre',.1+.16*h+.16*(1-u));c.beginPath();c.moveTo(...A);c.quadraticCurveTo(...m,...E1);c.lineTo(...F);c.quadraticCurveTo(...m2,...Bp);c.fill();c.strokeStyle=T('encre',.42+.34*h*(1-u)+.1,.8);c.lineWidth=Math.max(.6,L*.007);c.beginPath();c.moveTo(...A);c.quadraticCurveTo(...m,...E1);c.stroke();
    if(h<.16){c.strokeStyle=T('encre',0);c.lineWidth=L*.014;c.beginPath();c.moveTo(...F);c.quadraticCurveTo((m2[0]+F[0])/2,(m2[1]+F[1])/2,...m2);c.stroke()}}
  /* bord d'attaque : barbes courtes, serrées, prises par la lune */
  const lead=[],lin=[];for(let i=0;i<=20;i++){const u=i/20,p=P(rach(u)),q=P([rach(u)[0]-.05*(1-u*.8),rach(u)[1]-.01]);lin.push(p);lead.push(q)}
  c.fillStyle=T('encre',.3);c.fill(forme([...lead,...lin.slice().reverse()]));for(let i=0;i<20;i++)brise(c,[lin[i],lead[i+1>20?20:i+1]],T('encre',.62),L*.008);
  ligne(c,lin,T('encre',.02),L*.05);ligne(c,lin,T('os',.5),L*.03);ligne(c,lin.map(p=>[p[0]-L*.005,p[1]-L*.004]),T('os',1),L*.011);ligne(c,lead,T('os',.95),L*.013);
  B(c,null,[0,-Hh,L,Hh],16,T('encre',.95,.12),n*3,-.9,L*.16,L*.014)},{k:kM(2)});
/* ---------- la glace de sa tête se déchire ----------
   Une fente commune (LB.fx.casse, LB.fx.fente) ouverte dans l'épaisseur : lèvres écaillées, paroi de glace à l'ombre, feuillets de la chair au fond, puis l'encre ; la lèvre de droite prend la lune.
   P : le trajet, l : demi-largeur la plus grande, o.pied : ouverte dès le départ (elle part d'une plaie), o.br : ses ramures, o.F(x, y) : où tombe le point (la joue qui tourne) */
const pinceau=(c,G,plat)=>{const F=plat?G:(a,b)=>G(b,-a);return{set fillStyle(v){c.fillStyle=v},beginPath(){c.beginPath()},moveTo(a,b){c.moveTo(...F(a,b))},lineTo(a,b){c.lineTo(...F(a,b))},closePath(){c.closePath()},fill(){c.fill()}}};   /* celle qui descend est peinte couchée : la fente commune éclaire sa lèvre du bas, qui devient celle de droite */
const dechire=(c,P,l,sd,v,o)=>{o=o||{};const p0=P[0],p1=P[P.length-1],plat=Math.abs(p1[0]-p0[0])>Math.abs(p1[1]-p0[1]),z=pinceau(c,o.F||((x,y)=>[x,y]),plat),H=LB.matiere.H,Q=LB.fx.casse(plat?P:P.map(q=>[-q[1],q[0]]),8,2.4,sd),n=Q.length-1,L=u=>l*(o.pied?Math.pow(1-u,.7):Math.pow(Math.sin(Math.PI*Math.min(1,.05+.95*u)),.75))+.12,pl=(A,col)=>{z.fillStyle=col;z.beginPath();A.forEach((q,i)=>i?z.lineTo(q[0],q[1]):z.moveTo(q[0],q[1]));z.closePath();z.fill()};
  for(const b of o.br||[])dechire(c,b,l*.45,sd+7,v,{F:o.F,pied:1});
  /* la tranche de la glace, éclatée en larges pans le long des lèvres : à l'ombre à gauche, au jour à droite */
  for(const s of [-1,1])for(let i=0;i<n;i++){const a=Q[i],b=Q[i+1],h=H(i+(s>0?40:0),sd),w0=L(i/n),w1=L((i+1)/n);if(Math.max(w0,w1)<l*.35||h<.3)continue;const e=.8+l*(.3+.55*h);pl([a,[lp(a[0],b[0],.12),a[1]+s*(w0+e*.6)],[lp(a[0],b[0],.62),lp(a[1],b[1],.62)+s*(lp(w0,w1,.62)+e)],b],T('peau',v+(s>0?.34:-.2)+.12*(h-.6)))}
  LB.fx.fente(z,Q,(i,u)=>L(u),[T('encre',0),T('peau',.14),T('os',1)],sd,1);
  /* dans la paroi des plus larges, la tranche de ses feuillets : deux lits, rompus par endroits */
  if(l>2.5)for(const [e,h,t] of [[-.62,.2,.42],[-.16,.16,.3]])for(let i=1;i<n;i++){const w=L(i/n),x=L((i+1)/n);if(Math.min(w,x)<l*.32||H(i,sd+e*50)<.22)continue;const A=Q[i],B=Q[i+1],k=.7+.3*H(i,sd+9);pl([[A[0]+.5,A[1]+w*e],[lp(A[0],B[0],k),lp(A[1],B[1],k)+x*e],[lp(A[0],B[0],k)-.7,lp(A[1],B[1],k)+x*(e+h)],[A[0]+.2,A[1]+w*(e+h*1.3)]],T('peau',t))}};
/* ses déchirures, [trajet, demi-largeur, tirage, ramures, ouverte dès la plaie] : le museau, sous l'orbite, la grande de la joue, la courte devant les ouïes. Le museau emporté (rage 1), les trois premières ont couru et partent de la plaie */
const COURTE=[[[111,-55],[118,-42],[113,-29]],2.6,14,[[[117,-42],[125,-36]]]],BRJ=[[[91,-34],[100,-30],[103,-23]],[[87,-19],[79,-12],[78,-5]]],JOUE=[[83,-49],[92,-33],[86,-18],[98,-8],[93,9]];
const FELES=[[[[13,-5],[18,0],[17,4],[23,8]],1.5,11],[[[54,-6],[65,4],[63,11],[72,18]],2.1,12],[JOUE,4,13,BRJ],COURTE],FELES_M=[[[[19,-17],[17,-3],[22,5]],2.4,24,,1],[[[34,-12],[38,4],[33,12],[37,20]],2.8,21,,1],[[[62,-24],[70,-6],[66,5],[76,20]],3.8,22,,1],[[[76,-46],...JOUE.slice(1)],5,13,BRJ,1],COURTE];
const feles=(c,v,F,mus)=>(mus?FELES_M:FELES).forEach(([P,l,sd,br,pied])=>dechire(c,P,l,sd,v,{br,F,pied}));
/* ---------- le corps ---------- */
const TOP=[[-12,-1],[4,-14],[24,-28],[52,-42],[90,-55],[132,-65.5]],LIP=[[-8,4],[13,7],[30,14],[52,19],[72,23],[88,28]];
const contour=()=>{const t=TOP.slice(),b=[];for(let i=15;i<=47;i++){const u=i/50;t.push([u*SL,-hw(u)])}t.push([.958*SL,.5]);for(let i=47;i>=12;i--){const u=i/50;b.push([u*SL,hw(u)*.82])}b.push([98,45],[91,34]);return[t,[...t,...b,...LIP.slice().reverse()]]};
const lipAt=u=>{const x=lp(-4,86,u);let i=1;while(i<LIP.length-1&&LIP[i][0]<x)i++;const a=LIP[i-1],b=LIP[i];return[x,lp(a[1],b[1],(x-a[0])/(b[0]-a[0]))]};
/* une dent : grande, unique rang, flanc de lune et flanc d'ombre, pointe claire ; cb : vue de près, la même se courbe d'autant vers la gorge, prend une arête et des stries (la gencive vient après elles, comme de profil) */
const dent=(c,x,y,dx,dy,w,v,cb,ef)=>{if(cb!=null)return croc(c,x,y,dx,dy,w,v,cb,ef);const l=Math.hypot(dx,dy),nx=-dy/l*w,ny=dx/l*w,bx=x+dx*.55+nx*.25,by=y+dy*.55+ny*.25;poly(c,[[x-nx,y-ny],[x+nx,y+ny],[bx+nx*.5,by+ny*.5],[x+dx,y+dy],[x+dx*.5-nx*.72,y+dy*.5-ny*.72]],T('os',.34+v));poly(c,[[x-nx*.1,y-ny*.1],[x+nx,y+ny],[bx+nx*.5,by+ny*.5],[x+dx,y+dy]],T('os',.8+v))};
const croc=(c,x,y,dx,dy,w,v,cb,ef)=>{const l=Math.hypot(dx,dy);if(l<2)return;c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));/* a le long de la dent, b en travers : le bord s'arrondit au pied et file en pointe, tout l'axe se courbe */const P=(a,b)=>[l*a,cb*l*a*a+b*w*Math.pow(1-a,ef||.72)*(1+.35*a)],Z=[0,.12,.25,.38,.5,.62,.74,.84,.93,1],F=(b0,b1,a0,col)=>{const V=Z.filter(a=>a>=a0);poly(c,[...V.map(a=>P(a,b0)),...V.slice().reverse().map(a=>P(a,b1))],col)};
  F(-1,1,0,T('os',.3+v));F(-.98,-.42,.12,T('os',.14+v));F(-.12,1,0,T('os',.72+v));F(.42,.98,.12,T('os',.93+v));
  /* stries de l'ivoire, l'arête qui accroche la lune */brise(c,[P(.16,-.6),P(.34,-.5),P(.5,-.55)],T('os',0,.5),w*.07);brise(c,[P(.14,.2),P(.3,.27),P(.44,.2)],T('os',.42+v,.75),w*.07);brise(c,[.2,.45,.7,1].map(a=>P(a,-.1)),T('os',1,.8),w*.1);c.restore()};
/* ses rangées, de profil et au demi-tour : les dents de la gueule de face (croc), tailles inégales, pieds qui se touchent, couchées vers la gorge ; un second rang sombre derrière.
   HAUTES, BASSES : [longueur, demi-largeur] de l'avant vers la charnière ; les basses tombent entre deux hautes. B(u,h) : un point de la mâchoire, u le long d'elle, h le long de la dent */
const HAUTES=[[13,3.9],[20,4.7],[25,5.1],[17,4.2],[26,5.2],[21,4.5],[27,5.2],[18,4.3],[23,4.8],[15,4.1],[18,4.3],[10,3.6]],BASSES=[[13,4],[18,4.6],[12,3.9],[19,4.7],[14,4.1],[17,4.5],[11,3.9],[15,4.2],[11,3.8],[8,3.4]],CASSEES=[2,3,7];
const rangee=(c,R,B,o)=>{const n=R.length,k=o.k||1,D=(u,l,w,v,cb)=>{const a=B(u,-2.4),b=B(u,l);dent(c,a[0],a[1],b[0]-a[0],b[1]-a[1],w*k*1.08,v,cb,1.05)};   /* 1.05 : flancs droits, en triangle ; de face, .72 les arrondit */
  if(o.fond)for(let i=1;i<n;i++){if(o.cas&&(CASSEES.includes(i)||CASSEES.includes(i-1)))continue;const l=.68*Math.min(R[i-1][0],R[i][0]);D(i/n,l,3.6,o.v-.46,o.cb)}
  R.forEach(([l,w],i)=>{const u=(i+.5)/n,m=o.l?o.l(i):1;if(m<.08)return;if(!(o.cas&&CASSEES.includes(i)))return D(u,l*m,w,o.v+.03*(i%3),o.cb*(.8+.4*LB.matiere.H(i,5)));
    /* brisée : un moignon à la cassure franche */const q=.42/n,h=l*.3;poly(c,[B(u-q,-2),B(u+q,-2),B(u+q*.8,h*.7),B(u+q*.1,h*.45),B(u-q*.5,h*1.15)],T('os',.72+o.v));poly(c,[B(u+q*.1,-2),B(u+q,-2),B(u+q*.8,h*.7),B(u+q*.1,h*.45)],T('os',.36+o.v))})};
/* la gencive : elle descend entre les dents et découvre le milieu de chaque pied */
const gencive=(c,n,B,v)=>{const b=[],h=[];for(let i=0;i<=n;i++){b.push(B(i/n,4));if(i<n)for(const [q,y] of [[.22,1.9],[.5,1.3],[.78,1.9]])b.push(B((i+q)/n,y))}for(let i=0;i<=6;i++)h.push(B(1-i/6,-3));poly(c,[...b,...h],T('encre',.05));brise(c,b,T('peau',.42+(v||0),.75),.8)};
/* l'encre descend de l'aileron page par page : au ras de l'échine la feuille est noyée, plus bas elle n'a bu que par le haut, le bord mouillé reste plus sombre que la tache et la fibre l'étire ; p : distance sous l'échine, posée dans le repère de la page */
const BOIT={x0:132,x1:292,f:26,sec:.12};
const boit=(c,x,p,l,hh,sd)=>{const H=LB.matiere.H,u=(x-BOIT.x0)/(BOIT.x1-BOIT.x0);if(u<=0||u>=1)return;const fond=(8+50*Math.pow(H(Math.floor(x/16),41),1.4)+9*H(sd,42))*Math.pow(Math.sin(Math.PI*u),.55),m=(fond-p)/BOIT.f+.5;if(m<BOIT.sec)return;
  const bas=lp(-hh,hh*1.2,cl(m)),n=7,E=[];for(let i=0;i<=n;i++)E.push([lp(-l*.42,l*.7,i/n),m>=1?hh*1.2:Math.min(hh*1.2,bas+(H(sd*9+i,43)-.5)*hh*.7)]);
  c.save();c.beginPath();[[-l*.4,-hh],[l*.62,-hh*.8],[l*.7,hh*.9],[l*.3,hh*1.15],[-l*.42,hh]].forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.clip();
  poly(c,[[-l*.45,-hh*1.1],[l*.75,-hh*1.1],...E.slice().reverse()],T('encre',.1+.12*H(sd,44),lp(.72,.94,cl(m))));if(m<1)brise(c,E,T('encre',.03,.85),1.3);
  /* la feuille garde son relief sous l'encre : tranche haute et coin corné, à peine plus clairs */
  poly(c,[[-l*.4,-hh],[l*.62,-hh*.8],[l*.62,-hh*.8+1.1],[-l*.4,-hh+1.3]],T('peau',.3,.7));poly(c,[[l*.3,hh*1.15],[l*.7,hh*.9],[l*.66,hh*.1]],T('peau',.24,.5));c.restore()};
function corps(A,bl){bl=bl||{};return LB.cacheLayer(SL+44,250,c=>{c.translate(24,140);const [top,all]=contour(),p=forme(all),r=rn(507+A),dk=A?-.13:0,tv=(x,y)=>{const u=Math.max(.02,x/SL),n=y/hw(u),s=ez(cl((n+.62)/1.25));return lp(.2,.74,s)+dk+.05*Math.sin(x*.05)};
  /* échine : registres plantés dans le dos, crête de glace de la lune avalée */
  for(let u=.5;u<.9;u+=.04){if(bl.dos&&u<.7){r();continue}const x=u*SL,y=-hw(u),h=12*(1.16-u),q=['cuir0','cuir1','cuir2','cuir3'][(u*100|0)%4];c.save();c.translate(x,y+3);c.rotate(.18+(r()-.5)*.24);poly(c,[[-6,2],[-5,-h],[6,-h+2],[8,2]],T(q,.4+dk));poly(c,[[-5,-h],[6,-h+2],[6.4,-h+5],[-5,-h+3]],T('papier',.72));poly(c,[[3,2],[2,-h+1],[6,-h+2],[8,2]],T(q,.66+dk));c.restore()}
  if(A)for(let i=0;i<15;i++){const u=.11+i*.026+(i>6?.14:0);if(bl.dos&&u>.48&&u<.71||bl.mus&&u<.17)continue;const x=u*SL,y=u<.3?TOP.reduce((s,q,k,L)=>k&&L[k-1][0]<=x&&x<=q[0]?lp(L[k-1][1],q[1],(x-L[k-1][0])/(q[0]-L[k-1][0])):s,-66):-hw(u);cristal(c,x,y+6,.34+.03*i+(i%2?.12:-.08),(20+((i*7)%5)*8)*(1-.35*Math.max(0,u-.4)),5.4+((i*3)%3),i%3?.02:.14)}
  c.fillStyle=T('peau',.2+dk);c.fill(p);c.save();c.clip(p);
  /* peau de feuillets, de la queue vers la tête : chaque page couvre la suivante */
  for(let k=0,x=SL*.94;x>SL*.2;x-=10.5,k++){const h=hw(x/SL);for(let j=0;j<8;j++){const n=-.96+(j+(k%2)*.5)*.25,y=h*n*(n>0?.9:1),l=(13+h*.17)*(.9+.3*r()),hh=h*.16+1.4,v=tv(x,y)+(r()-.5)*.15,a=.1+(n)*(x/SL>.3?-.16:.05)+(r()-.5)*.16;c.save();c.translate(x,y);c.rotate(a);
      poly(c,[[-l*.4,-hh],[l*.62,-hh*.8],[l*.7,hh*.9],[l*.3,hh*1.15],[-l*.42,hh]],T('peau',v));poly(c,[[l*.3,hh*1.15],[l*.7,hh*.9],[l*.66,hh*.1]],T('peau',v+.2));poly(c,[[-l*.4,-hh],[l*.62,-hh*.8],[l*.62,-hh*.8+1.1],[-l*.4,-hh+1.3]],T('peau',v+.24));c.fillStyle=T('peau',Math.max(0,v-.3),.75);c.fillRect(-l*.42,hh-.6,l*.74,1.3);
      if(r()<.3&&h>22){c.fillStyle=T('encre',.1,.55);for(let q=0;q<3;q++)c.fillRect(-l*.3,-hh*.5+q*hh*.5,l*(.3+((q*5+k)%4)*.1),.9)}boit(c,x,y+h,l,hh,k*8+j);c.restore()}}
  /* les côtes saillent : creux sombre, os clair */
  for(let u=.28;u<.88;u+=.047){const x=u*SL,h=hw(u);ligne(c,[[x+7,-h*.8],[x-7,-h*.25],[x-5,h*.2],[x+4,h*.66]],T('peau',0,.42),6.4*(1.1-u*.6));ligne(c,[[x+11,-h*.78],[x-2.6,-h*.24],[x-.6,h*.2],[x+8,h*.62]],T('peau',.98,.26),2.4)}
  /* l'encre de la plume boit les pages du dos (voir `boit`) ; dessous l'aileron elle a tout pris */
  poly(c,[[128,-70],[262,-70],[238,-47],[212,-54],[196,-43],[172,-55],[152,-47]],T('encre',.06));
  B(c,null,[90,-66,SL-90,60],70,T('peau',0,.16),508,.06,34,3);B(c,null,[90,0,SL*.6,52],44,T('peau',1,.14),509,.02,30,2.6);
  /* museau de glace : plaques taillées */
  const PL=[[[[-12,-1],[4,-14],[24,-28],[34,-11],[10,3]],.66],[[[24,-28],[52,-42],[64,-20],[34,-11]],.84],[[[52,-42],[90,-55],[98,-30],[64,-20]],.64],[[[90,-55],[140,-68],[140,-38],[98,-30]],.74],[[[-12,-1],[10,3],[34,-11],[64,-20],[60,5],[42,18],[13,8]],.52],[[[64,-20],[98,-30],[106,-2],[60,5]],.44],[[[98,-30],[140,-38],[126,12],[106,-2]],.5],[[[60,5],[106,-2],[126,12],[112,52],[88,30],[42,18]],.36]];
  for(const [q,v0] of PL){const v=v0+dk*1.2,m=q.reduce((s,z)=>[s[0]+z[0]/q.length,s[1]+z[1]/q.length],[0,0]);poly(c,q,T('peau',v));poly(c,[q[0],q[1],m],T('peau',v+.16));poly(c,[q[1],q[2],m],T('peau',v+.07));poly(c,[q[q.length-1],q[q.length-2],m],T('peau',v-.12));brise(c,[...q,q[0]],T('peau',.04,.9),1.8);brise(c,[q[0],q[1],q[2]].map(z=>[z[0]+.6,z[1]+1.6]),T('os',1,.85),1.3)}
  poly(c,[[140,-70],[134,-34],[122,12],[112,56],[128,58],[136,14],[148,-32],[154,-70]],T('peau',.06,.6));feles(c,.55+dk,null,bl.mus);
  poly(c,[[8,-6],[15,-9],[17,-6],[11,-3]],T('encre',.02));
  /* ouïes : cinq fentes sur le vide */
  for(let i=0;i<5;i++){const x=(.262+i*.026)*SL,h=hw(x/SL),g=[[x+2,-h*.4],[x-4,-h*.05],[x-2,h*.34],[x+3,h*.4],[x+4,-h*.02]];lisse(c,g,1);c.fillStyle=T('encre',0);c.fill();ligne(c,[[x+5,-h*.4],[x+7,-h*.02],[x+6,h*.38]],T('os',.74,.85),2)}
  /* volume : ventre dans l'ombre de la mer, reflet froid dessous, arête de lune au dos */
  const band=(dx,dy,col)=>{const q=new Path2D();q.rect(-60,-200,SL+140,400);q.addPath(p,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(q,'evenodd')};band(0,-9,T('peau',.1,.42));band(0,-3,T('peau',.92,.55));band(-1,6,T('peau',.5,.4));band(-.6,2.6,T('os',1));c.restore();
  brise(c,top,T('os',1,.9),1.2);if(bl.mus||bl.dos)BLW.plaies(c,A,bl,p);
  /* la rangée du haut, puis la gencive d'encre */
  ligne(c,LIP.map(q=>[q[0],q[1]+.5]),T('encre',.02),6.4);{const B=(u,h)=>{const q=lipAt(u);return[q[0]+.2*h,q[1]+h]};rangee(c,HAUTES,B,{v:.07,cb:-.13,cas:bl.mus,fond:1});gencive(c,HAUTES.length,B)}ligne(c,LIP.map(q=>[q[0],q[1]-2.6]),T('os',.9,.8),1.2)},{k:kM(2)})}
/* mâchoire du bas : pivot à la charnière */
const basAt=(u,h)=>{const x=lp(-80.7,-5.7,u),L=[[-82,-5],[-64,-7.5],[-28,-1.5],[4,-5]];let i=1;while(i<3&&L[i][0]<x)i++;const a=L[i-1],b=L[i];return[x+.16*h,lp(a[1],b[1],(x-a[0])/(b[0]-a[0]))-h]};
const machoire=far=>LB.cacheLayer(130,80,c=>{c.translate(96,34);const d=far?-.3:0,P=[[8,-8],[-28,-3],[-64,-9],[-82,-6],[-77,6],[-54,18],[-18,27],[20,25],[24,2]],p=forme(P);
  const B=basAt;rangee(c,BASSES,B,{v:d+.04,cb:.13,fond:!far});
  c.fillStyle=T('peau',.5+d);c.fill(p);c.save();c.clip(p);const F=[[[-82,-6],[-64,-9],[-50,2],[-60,16],[-77,6]],[[-64,-9],[-28,-3],[-24,12],[-50,2]],[[-28,-3],[12,-8],[8,10],[-24,12]],[[-50,2],[-24,12],[-18,27],[-60,16]],[[-24,12],[8,10],[24,2],[24,28],[-18,27]]];F.forEach((q,i)=>{const v=[.72,.6,.42,.44,.26][i]+d;poly(c,q,T('peau',v));poly(c,[q[0],q[1],[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2]],T('peau',v+.14));brise(c,[...q,q[0]],T('peau',.04,.8),1.5)});c.restore();
  brise(c,P.slice(4,8),T('os',.8+d,.8),1.4);ligne(c,[[4,-5],[-28,-1],[-64,-7],[-81,-5]],T('encre',.02),5);gencive(c,BASSES.length,B,d);ligne(c,[[4,-2.6],[-28,1.4],[-64,-4.6],[-80,-3]],T('os',.8+d,.8),1.2)},{k:kM(1.8)});
/* nageoire : cinq plumes d'encre en griffes, des pages tendues entre elles */
const nageoire=(far,cas)=>LB.cacheLayer(130,120,c=>{c.translate(14,34);const d=far?-.26:0,n=5,mo=i=>cas?[.36,.5,.28,1,1][i]:1,E=i=>{const a=-.22+i*.24,l=(100-i*9)*mo(i);return[Math.cos(a)*l,Math.sin(a)*l]},M=(i,k)=>{const q=E(i);return[q[0]*k,q[1]*k]};
  for(let i=cas?3:0;i<n-1;i++){const a=M(i,.86),b=M(i+1,.86),m=[(a[0]+b[0])/2*.84,(a[1]+b[1])/2*.84];poly(c,[[0,0],a,m,b],T('papier',.5-.06*i+d));poly(c,[[0,0],a,m],T('papier',.68-.06*i+d));for(let k=0;k<4;k++){const u=.34+k*.13;brise(c,[[lp(a[0],b[0],.2)*u,lp(a[1],b[1],.2)*u],[lp(a[0],b[0],.62)*u,lp(a[1],b[1],.62)*u]],T('encre',.2,.55),.9)}}
  for(let i=0;i<n;i++){const e=E(i),m=[e[0]*.5+4,e[1]*.5-6],a=Math.atan2(e[1]-m[1],e[0]-m[0]);ligne(c,[[0,0],m,e],T('encre',.02),6-i*.4);ligne(c,[[0,-.6],[m[0],m[1]-.8],e],T('os',.62+d),2.2);if(mo(i)<1){const x=e[0],y=e[1];poly(c,[[x-4,y-4],[x+5,y-5],[x+2,y-1],[x+8,y+1],[x+1,y+2],[x+4,y+6],[x-4,y+4]],T('encre',.04));poly(c,[[x-3,y-2.6],[x+3.4,y-3.4],[x+1,y-.6],[x+5,y+.6],[x-2,y+1.6]],T('os',1));continue}poly(c,[[e[0]-Math.sin(a)*-3.6,e[1]-Math.cos(a)*3.6],[e[0]+Math.cos(a)*17,e[1]+Math.sin(a)*17],[e[0]-Math.sin(a)*3.6,e[1]+Math.cos(a)*3.6]],T('encre',.06));brise(c,[[e[0]+Math.sin(a)*2,e[1]-Math.cos(a)*2],[e[0]+Math.cos(a)*15,e[1]+Math.sin(a)*15]],T('os',.9+d),1);
    for(let k=1;k<6;k++){const u=k/6,x=e[0]*u,y=e[1]*u-Math.sin(u*Math.PI)*3;brise(c,[[x,y],[x+9,y+5]],T('encre',.2),1.6)}}
  /* l'attache : la même glace taillée que la tête, enfoncée dans la chair ; les cinq plumes sortent de dessous */
  const Z=[[-14,-3],[-7,-11],[5,-11],[13,-4],[11,5],[2,10],[-8,8]],R=[[-14,-3],[-5,-4],[4,-1],[11,5]];poly(c,Z.map(q=>[q[0]*1.1+1.4,q[1]*1.08+2.4]),T('encre',.03,.8));poly(c,Z,T('peau',.36+d));
  [[[Z[0],Z[1],R[1]],.82],[[Z[1],Z[2],R[2],R[1]],.7],[[Z[2],Z[3],R[2]],.9],[[Z[3],Z[4],R[2]],.52],[[R[1],R[2],Z[5]],.28],[[Z[0],R[1],Z[5],Z[6]],.4]].forEach(([q,v])=>poly(c,q,T('peau',v+d)));brise(c,R,T('peau',.08,.8),1.1);brise(c,R.map(q=>[q[0]+.5,q[1]-1]),T('os',.95+d,.7),.8);brise(c,[...Z,Z[0]],T('peau',.04,.9),1.3);brise(c,Z.slice(0,4).map(q=>[q[0]*.92,q[1]*.9]),T('os',1+d,.9),1.1)},{k:kM(1.7)});
const Q=cuve('requin',{fin:()=>plume(104,122,40,30),pl:()=>plume(110,40,8,22),c0:()=>corps(0),j:()=>machoire(0),jf:()=>machoire(1),n:()=>nageoire(0),nf:()=>nageoire(1)});
/* ondulation : bandes du calque, chacune posée sur l'échine avec sa pente */
function onde(c,im,t,al){const n=26,x0=-24,w=SL+44,g=c.globalAlpha;c.globalAlpha=g*al;const kx=im.width/w,sw=im.width,sh=im.height;for(let i=0;i<n;i++){const a=x0+w*i/n,b=x0+w*(i+1)/n+.7,ya=spine(Math.max(0,a/SL),t),yb=spine(Math.max(0,(a+w/n)/SL),t),m=(yb-ya)/(w/n);c.save();c.transform(1,m,0,1,0,ya-m*a);const X=(a-x0)*kx,W1=Math.min(sw-X,(b-a)*kx);c.drawImage(im,X,0,W1,sh,a,-140,W1/kx,250);c.restore()}c.globalAlpha=g}
return{onde,dent,rangee,gencive,HAUTES,BASSES,lipAt,basAt,dechire,feles,LIP,corps,nageoire,Q}})();
/* ---------- ses yeux : la recette commune (LB.oeil : globe mouillé, iris à fibres, pupille en fente), dans ses tons de glace ----------
   Demande de Kevin, 29 déc. 2026 : « oeil du requin à la umbrynn ? ». L'orbite est creusée d'encre, les paupières sont taillées comme la peau qui les porte.
   oeilB(c,x,y,s,an,k,o) : s demi-largeur ; k ouverture ; o.p paupières ('glace' la tête, 'page' le dos et le ventre, 'encre' l'aileron) ; o.nu : le globe seul, qui reste allumé dans l'ombre ; o.gx, o.gy regard.
   Un petit œil est une seule image cuite (ouverture et regard par crans) ; un grand se peint en direct. */
const OEILB=(()=>{const FIN=[34,20,12,7,4.5],CR={k:12,g:4},L=new Map(),R=[[0,[3,12,34]],[.35,[24,86,132]],[.62,[72,160,196]],[.85,[164,222,234]],[1,[240,252,248]]];
  const Tg=(r,v,a)=>{v=cl(v);let i=1;while(i<R.length-1&&R[i][0]<v)i++;const [u0,A]=R[i-1],[u1,B]=R[i],m=(v-u0)/(u1-u0);return`rgba(${A.map((q,j)=>Math.round(lp(q,B[j],m))).join()},${a==null?1:a})`};
  const P={},cuit=(n,f)=>{const l=P[n];return l&&l.width?l:P[n]=LB.cacheLayer(100,100,c=>{c.translate(50,50);f(c)},{k:n==='irisN'?2:1.6})};
  const piece={globe:c=>LB.oeil.globe(c,0,0,34,{tons:['#38598a','#152a54','#070f29','#02040f'],r:24,veine:'rgba(120,176,220,.28)',veines:14,fourche:1}),
    globeN:c=>LB.oeil.globe(c,0,0,34,{tons:['#2c4470','#101d40','#050b20','#01030c'],r:22,veine:'rgba(96,140,190,.3)',veines:16,fourche:1}),
    /* un anneau de glace allumé autour d'une fente : rien d'humain */iris:c=>{const h=c.createRadialGradient(0,0,14,0,0,34);h.addColorStop(0,'rgba(120,206,236,.55)');h.addColorStop(1,'rgba(60,140,196,0)');c.fillStyle=h;c.fillRect(-36,-36,72,72);LB.oeil.iris(c,0,0,24,(r,v,a)=>Tg(r,.34+v*.66,a),{trou:.42,n:58});const g=c.createRadialGradient(0,0,5,0,0,17);g.addColorStop(0,'rgba(2,6,20,.96)');g.addColorStop(.6,'rgba(4,14,38,.82)');g.addColorStop(1,'rgba(10,40,80,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,17,0,TAU);c.fill();LB.oeil.fente(c,0,0,25,7,Tg)},
    /* celui du parasite : le globe reste noir, un anneau mince et une fente, serrés sur la proie */irisN:c=>{const h=c.createRadialGradient(0,0,9,0,0,26);h.addColorStop(0,'rgba(120,206,240,.75)');h.addColorStop(1,'rgba(40,100,160,0)');c.fillStyle=h;c.fillRect(-28,-28,56,56);LB.oeil.iris(c,0,0,16.5,(r,v,a)=>Tg(r,.5+v*.6,a),{trou:.56,n:46});const g=c.createRadialGradient(0,0,7,0,0,13);g.addColorStop(0,'rgba(1,4,14,1)');g.addColorStop(1,'rgba(4,18,44,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,13,0,TAU);c.fill();LB.oeil.fente(c,0,0,18.5,4.6,Tg)}};
  const pose=(c,n,x,y,z,qx,qy)=>{const h=50*z;c.drawImage(cuit(n,piece[n]),x-h*(qx||1),y-h*(qy||1),2*h*(qx||1),2*h*(qy||1))};
  /* la fente des paupières, élargie de d */
  const am=(c,s,k,d,l)=>{const X=l*s+d,h=.94*s*k+d,b=.7*s*k+d;c.beginPath();/* l'arcade tombe vers le museau : le regard est mauvais */c.moveTo(-X,.2*s);c.bezierCurveTo(-.72*X,-h*.62,.3*X,-h*1.42,X,-.16*s);c.bezierCurveTo(.86*X,b*1.24,-.5*X,b*1.36,-X,.2*s)};
  const PAU={glace:['peau',.4,.68,.95],page:['peau',.36,.58,.9],encre:['encre',.3,.46,.74]};
  function vif(c,s,k,o){const T=K4.T,N=o.noir,l=N?1.06:o.p==='page'||o.p==='encre'?1.36:.98,[ra,v0,v1,v2]=PAU[o.p||'glace'],kk=cl(k),gx=o.gx==null?-.4:o.gx,gy=o.gy||0,mi=o.p==='page'?.5:.8;c.lineJoin='round';
    if(!o.nu){/* le creux, puis deux paupières épaisses : celle du haut avance et prend la lune, celle du bas est dans l'ombre */
      c.fillStyle=T('encre',.02);am(c,s,Math.max(mi,kk),s*(o.loin?.52:.36),l);c.fill();
      c.save();am(c,s,Math.max(mi*.94,kk*.96),s*.25,l);c.clip();c.fillStyle=T(ra,v0);c.fillRect(-3*s,-2*s,6*s,2*s);c.fillStyle=T(ra,v0-.2);c.fillRect(-3*s,.02*s,6*s,2*s);
      K4.poly(c,[[-l*s*1.3,-.05*s],[-.6*l*s,-1.05*s],[.05*s,-1.5*s],[.2*l*s,-.62*s],[-.5*l*s,-.5*s]],T(ra,v1));K4.poly(c,[[.2*l*s,-.62*s],[.1*l*s,-1.5*s],[l*s*1.3,-.6*s],[l*s*1.2,0]],T(ra,(v0+v1)/2));K4.poly(c,[[-.2*l*s,.5*s],[.5*l*s,.5*s],[.7*l*s,1.4*s],[-.3*l*s,1.4*s]],T(ra,v0-.08));
      c.restore();c.strokeStyle=T(ra==='encre'?'encre':'os',v2,.9);c.lineWidth=s*.09;c.beginPath();c.moveTo(-(l*s+s*.2),-.1*s);c.bezierCurveTo(-.6*l*s,-1.05*s*Math.max(mi,kk)-s*.27,.36*l*s,-1.12*s*Math.max(mi,kk)-s*.27,l*s*.92,-.42*s);c.stroke()}
    if(kk<.06){if(!o.nu){c.strokeStyle=T('encre',.02);c.lineWidth=s*.14;c.beginPath();c.moveTo(-l*s,.1*s);c.quadraticCurveTo(0,.34*s,l*s,0);c.stroke()}return}
    if(!o.nu){c.fillStyle=T('encre',.02);am(c,s,kk,s*.1,l);c.fill()}
    c.save();am(c,s,kk,0,l);c.clip();const z=s/34*Math.max(1,l*.92),X=gx*s*.3*l,Y=gy*s*.2;pose(c,N?'globeN':'globe',0,0,z*1.06);
    const vu=o.vu==null?1:o.vu;if(vu>.02){const g=c.globalAlpha;c.globalAlpha=g*vu;pose(c,N?'irisN':'iris',X,Y,s/34*1.1,1-.14*Math.abs(gx),1);c.globalAlpha=g;if(o.nu&&!N){/* il reste allumé dans l'ombre : l'anneau brûle froid */const h=c.createRadialGradient(X,Y,s*.2,X,Y,s*.82);h.addColorStop(0,'rgba(150,226,248,0)');h.addColorStop(.38,'rgba(206,246,255,.95)');h.addColorStop(.62,'rgba(150,226,248,.7)');h.addColorStop(1,'rgba(70,160,214,0)');c.fillStyle=h;c.fillRect(-2*s,-2*s,4*s,4*s)}if((o.loin||o.nu)&&!N){/* de loin, une pupille franche */c.fillStyle='#030817';c.beginPath();c.ellipse(X,Y,s*.15,s*.6,0,0,TAU);c.fill()}}
    /* l'ombre de la paupière sur le globe, puis la cornée, qui ne suit pas le regard */
    const y0=-.9*s*kk,O=c.createLinearGradient(0,y0,0,y0+.75*s);O.addColorStop(0,'rgba(3,10,30,.85)');O.addColorStop(.5,'rgba(3,10,30,.28)');O.addColorStop(1,'rgba(3,10,30,0)');if(!o.nu||s>12){c.fillStyle=O;c.fillRect(-1.6*s,y0-s*.4,3.2*s,1.2*s)}
    LB.oeil.mouille(c,X*.5,Y*.4,s*.92,Math.min(1,kk*1.5)*(N?.85:1));c.restore()}
  LB.mem.set('p3-yeux',{uses:['p3'],free(){L.forEach(LB.mem.zero);L.clear();for(const n in P){LB.mem.zero(P[n]);delete P[n]}}});
  const q=(v,n)=>Math.round(v*n)/n;
  return(c,x,y,s,an,k,o)=>{o=o||{};LB.mem.use('p3-yeux');c.save();c.translate(x,y);c.rotate(an);const M=c.getTransform(),px=s*Math.max(Math.hypot(M.a,M.b),Math.hypot(M.c,M.d));
    if(px>FIN[0])vif(c,s,k,o);
    else{let n=0;while(n<4&&px<=FIN[n+1])n++;const F=FIN[n],u=Object.assign({},o,{gx:q(o.gx==null?-.4:o.gx,CR.g),gy:q(o.gy||0,CR.g),vu:q(o.vu==null?1:o.vu,6),loin:n>1}),kq=q(cl(k),CR.k),cle=[F,kq,u.gx,u.gy,u.p||'',u.nu?1:0,u.noir?1:0,u.vu].join();let im=L.get(cle);
      /* peint en grand puis réduit d'un coup : à la taille du jeu, la fente et la paupière restent nettes */if(!im||!im.width)L.set(cle,im=LB.cacheLayer(F*4,F*3.6,g=>{const B=LB.cacheLayer(136,122.4,h=>{h.translate(68,61.2);vif(h,34,kq,u)},{k:1,jet:true});g.imageSmoothingQuality='high';g.drawImage(B,0,0,F*4,F*3.6);LB.mem.zero(B)},{k:1}));const z=s/F;c.drawImage(im,-F*2*z,-F*1.8*z,F*4*z,F*3.6*z)}
    c.restore()}})();
/* le regard, commun à toute la grappe : il cherche le Veilleur, glisse, s'arrête, repart */
const regardB=t=>{const u=t*.42,i=Math.floor(u),f=ez(S01(u-i,0,.16)),h=n=>LB.matiere.H(n,61);return{gx:-.15-.75*lp(h(i-1),h(i),f),gy:.1+.6*lp(h(i+90)-.4,h(i+91)-.4,f)}};
/* ---------- la plume, partout la même : aileron, queue, plume du Scribe ---------- */
const vane=function(c,L,Hh,o){o=o||{};const Q=GB4.Q,big=Hh>L*.6,im=big?Q.fin:Q.pl,l=big?104:110,h=big?122:40,d=big?40:8;c.save();c.scale(L/l,Hh/h);if(!o.deep){c.beginPath();c.rect(-l,-h-20,l*3,h+20);c.clip()}c.drawImage(im,-l*.12,-h-8,l*1.3,h+d+16);c.restore();
  const e=o.eye==null?0:o.eye,x=BOSS_T.quill.eye[0]*L+L*.06,y=BOSS_T.quill.eye[1]*Hh,s=L*.066;c.save();c.translate(x,y);c.rotate(-.6);
  if(e>.02)OEILB(c,0,0,s*1.32,0,Math.min(1,e),{p:'encre',gx:-.3});
  else{c.strokeStyle='#5f92b2';c.lineWidth=Math.max(.6,L*.014);c.beginPath();c.moveTo(-s*1.4,0);c.quadraticCurveTo(0,s*.7,s*1.4,0);c.stroke()}c.restore()};
const quill=function(c,x,y,a,al,o){o=o||{};const K=BOSS_T.quill,T=K4.T;c.save();c.translate(x,y);c.rotate(a);c.globalAlpha*=al;K4.poly(c,[[6,-1.9],[K.len,-1.1],[K.len,1.1],[6,1.9]],T('encre',.04));K4.poly(c,[[8,-1.5],[K.len,-.8],[K.len,0],[8,-.1]],T('os',.92));K4.poly(c,[[-1,0],[10,-3],[15,-1.4],[15,1.4],[10,3]],T('encre',.05));K4.poly(c,[[1,0],[10,-2],[14,-1],[4,.2]],T('os',.5));c.translate(K.vane[0],0);vane(c,K.vane[1],K.vane[2],{eye:o.eye});c.restore()};
/* la lune avalée, derrière les côtes */
const bellyMoon=(c,x,y,A,t)=>{const Rr=31,b=A*(W_.bel==null?1:W_.bel),g=c.globalAlpha;c.save();c.translate(x,y);c.globalAlpha=g*A;c.fillStyle='#051030';c.fillRect(-150,-60,300,120);c.globalAlpha=g*b;if(b>0){for(let i=0;i<11;i++){const a=i/11*TAU+t*.1,w=.07+.05*((i*3)%4)/3;c.fillStyle=i%2?'rgba(96,160,200,.42)':'rgba(170,214,226,.36)';c.beginPath();c.moveTo(Math.cos(a)*20,Math.sin(a)*20);c.lineTo(Math.cos(a-w)*160,Math.sin(a-w)*160);c.lineTo(Math.cos(a+w)*160,Math.sin(a+w)*160);c.fill()}
    c.fillStyle='rgba(150,206,226,.5)';c.beginPath();c.arc(0,0,Rr+7,0,TAU);c.fill();c.rotate(Math.sin(t*.4)*.2);c.drawImage(V4.Q.lune,-Rr*1.1,-Rr*1.1,Rr*2.2,Rr*2.2)}c.restore()};
/* œil de la grappe, pris dans la glace */
const oeil4=(c,x,y,s,an,k,o)=>OEILB(c,x,y,s+1,-.1+.12*Math.sin(an*5),k,o);
/* l'œil du parasite, dans l'orbite du requin : la glace s'est creusée autour, le globe noir y est enfoncé ; vu : ce qui lui reste de regard */
const PLAQB=[[-14.4,5],[-12.6,-5.6],[-4,-10.8],[5,-10.8],[12.4,-8.4],[13,-7]];   /* la plaque de glace du dessus : bord droit, il plonge vers le museau et coupe le haut de l'anneau */
/* braqué sur le Veilleur, sans jamais chercher : la direction vraie, de l'œil à sa lanterne ; sg : sens du dessin (-1 en miroir) */
const cibleB=(S,sg)=>{if(!S)return{gx:-.93,gy:.5};const s=S.sc||SC(),x=S.X-(S.tour?0:.35*SL*s*S.fl),dx=(VX+20-x)*sg,dy=HY-96-(S.Y-30*s),a=S.tour?0:S.a||0,X=dx*Math.cos(a)+dy*Math.sin(a),Y=dy*Math.cos(a)-dx*Math.sin(a),d=Math.hypot(X,Y)||1;return{gx:X/d,gy:Y/d}};
/* nu : le globe seul, sous la plaque, repeint après la lumière du lieu */
const orbiteN=(c,x,y,k,rg,vu,nu)=>{const T=K4.T,le=3*cl(-rg.gx),PL=PLAQB.map((p,i)=>i===0||i===5?[p[0],p[1]-le]:i===4?[p[0],Math.min(p[1],PLAQB[5][1]-le-.9)]:p),   /* l'anneau tourné vers le museau passe sous le bas de la plaque : elle se relève d'autant, même pente */
  Z=[[-15,1],[-13,-8],[-5,-12.6],[6,-12.4],[14,-6],[14.6,3],[8,10.6],[-4,11.4],[-12,8]];c.save();c.translate(x,y);c.scale(k,k);if(!nu){Z.forEach((p,i)=>{const n=Z[(i+1)%9],v=[.52,.8,.96,.86,.6,.3,.16,.2,.34][i];K4.poly(c,[p,n,[n[0]*.8,n[1]*.78],[p[0]*.8,p[1]*.78]],T('peau',v))});K4.poly(c,Z.map(p=>[p[0]*.84,p[1]*.82]),T('encre',.02))}
  c.save();c.beginPath();c.moveTo(PL[0][0],PL[0][1]);c.lineTo(PL[5][0],PL[5][1]);c.lineTo(15,14);c.lineTo(-15,14);c.closePath();c.clip();OEILB(c,0,.4,11.4,0,.98,{noir:1,nu:1,gx:rg.gx*1.25,gy:rg.gy*1.5,vu});{const [x0,y0]=PL[0],g=c.createLinearGradient(x0,y0,x0+.9,y0+2.1);g.addColorStop(0,T('encre',.02,.9));g.addColorStop(.4,T('encre',.02,.6));g.addColorStop(1,T('encre',.02,0));c.fillStyle=g;c.beginPath();c.arc(0,.4,11.2,0,TAU);c.fill()}c.restore();   /* l'ombre de la plaque sur le globe */
  if(!nu){const [A,B,C,D,E,F]=PL,m=[-1,-4.6];K4.poly(c,[[A[0]+1,A[1]+2.4],[F[0],F[1]+2],F,A],T('encre',.02,.8));K4.poly(c,PL,T('peau',.3));K4.poly(c,[A,B,m],T('peau',.38));K4.poly(c,[B,C,m],T('peau',.72));K4.poly(c,[C,D,m],T('peau',.86));K4.poly(c,[D,E,F,m],T('peau',.62));K4.brise(c,[A,F],T('peau',.04),1.3);K4.brise(c,[[-13,-7],[-5,-11.6],[6,-11.4],[E[0],E[1]-.6]],T('os',1,.95),1.3)}c.restore()};
const shark=function(c,X,Y,o){const bl=W_.bl||{},nb=(bl.mus|0)+(bl.nag|0)+(bl.dos|0)+(bl.fin|0)+(bl.queue|0),A=o.adv||0,ek=o.eyesK==null?1:o.eyesK,t=o.t,jaw=o.jaw||0,K=BOSS_T.shark,Q=GB4.Q,T=K4.T,yAt=u=>spine(u,t),g0=c.globalAlpha,pt=o.part,tout=!pt,inv=W_.S&&W_.S.fl<0;   /* part : une pièce seule, pour le demi-tour */
  c.save();if(o.clip!=null){c.beginPath();c.rect(-300,-400,W+600,o.clip+400);c.clip()}c.translate(X,Y);c.rotate((o.a||0)+(tout&&!W_.sansNag?nb:0)*.007*Math.sin(o.t*5.1)*Math.max(0,Math.sin(o.t*1.15)));c.translate(-SL*.45,0);
  const nag=(im,s)=>{c.save();c.translate(SL*.33,yAt(.33)+hw(.33)*.46);c.scale(s,s);c.rotate(.5+Math.sin(t*1.3+(s<1?1:0))*.12);c.drawImage(im,-14,-34,130,120);c.restore()};if(tout&&!W_.sansNag)nag(bl.nag&&inv?BLW.nag(1):Q.nf,.82);
  /* queue : deux plumes, l'une montante, l'autre basse ; des feuillets s'en détachent */
  if(tout||pt==='queue'){const tx=SL*.95,ty=yAt(.95),fl=Math.sin(t*1.9)*.14+(tout?W_.fouet||0:0),k=1+.3*A;c.save();c.translate(tx-6,ty+2);c.save();c.rotate(.92-fl*.8);c.scale(1,-1);vane(c,84*k,30*k,{});c.restore();c.save();c.rotate(-1.02+fl);if(bl.queue)BLW.queue(c,126*k,42*k);else vane(c,126*k,42*k,{});c.restore();c.restore();for(let i=0;i<4;i++)leaf(c,tx+34+i*8,ty-60+i*30+Math.sin(t*2+i)*4,.6+i*.2+t*.2,.8,PAPER[i%4],true)}
  if(tout||pt==='petites')for(const [u,s,dn] of [[.74,1,0],[.8,.8,1]]){c.save();c.translate(SL*u,yAt(u)+(dn?hw(u)*.7:-hw(u)+3));if(dn)c.scale(1,-1);vane(c,38*s,28*s,{deep:8});c.restore()}
  if(tout){const L=104*(1+.24*A),h=122*(1+.24*A);c.save();c.translate(SL*.33,yAt(.36)-hw(.36)+6);if(o.fin!==0){if(bl.fin)BLW.fin(c,L,h,{deep:40,eye:o.finEye==null?1:o.finEye});else vane(c,L,h,{deep:40,eye:o.finEye==null?1:o.finEye})}if(o.finFx)o.finFx(c,L,h);c.restore()}
  /* gueule : le vide, ses anneaux, la lueur volée au fond ; puis la mâchoire, sous le museau */
  if(pt&&pt!=='flanc'){c.restore();return}
  const y0=yAt(.1),HG=[SL*.2,yAt(.2)+28],jo=jaw*.62,rot=(p,a)=>[HG[0]+p[0]*Math.cos(a)-p[1]*Math.sin(a),HG[1]+p[0]*Math.sin(a)+p[1]*Math.cos(a)];
  if(tout){if(jaw>.03){const f=a=>[[-80,-4],[-50,16],[-14,25]].map(p=>rot(p,-jo*a)),P=[[2,y0+2],[60,y0-6],[128,y0+10],[122,HG[1]+20],...f(1).reverse()];c.save();c.fillStyle=T('encre',.02);c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));{const q=P[P.length-1];c.quadraticCurveTo(lp(q[0],2,.5)+46,lp(q[1],y0+2,.5),2,y0+2)}c.closePath();c.fill();c.clip();const gx=SL*.175,gy=HG[1]+8*jaw+2,Rr=30*jaw+8;for(let k=0;k<4;k++){const q=Rr*(1.25-k*.28);c.strokeStyle=T('encre',.32+.13*k,.9);c.lineWidth=3-k*.4;c.beginPath();c.ellipse(gx+k*3,gy,q*.6,q,.2,Math.PI*.55,Math.PI*1.5);c.stroke()}c.fillStyle='#7cb8d0';c.beginPath();c.ellipse(gx+10,gy,Rr*.15+1,Rr*.22+1,.2,0,TAU);c.fill();c.fillStyle='#eaf8f2';c.beginPath();c.ellipse(gx+10,gy,Rr*.08+.6,Rr*.13+.6,.2,0,TAU);c.fill();c.restore()}
  const J=(im,a,dx,dy)=>{c.save();c.translate(HG[0]+dx,HG[1]+dy);c.rotate(a);c.drawImage(im,-96,-34,130,80);c.restore()};if(jaw>.03)J(Q.jf,-jo*1.2,7,-1);
  if(jaw>.1){const a=rot([-26,2],-jo),b=rot([4,20],-jo);c.fillStyle=T('encre',.3);c.beginPath();c.moveTo(HG[0]-16,HG[1]-6);c.quadraticCurveTo(HG[0]-14,HG[1]+10,a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(HG[0]+20,HG[1]);c.fill();K4.ligne(c,[[HG[0]-16,HG[1]-6],[HG[0]-13,HG[1]+8],a],T('os',.5),1.4)}
  J(Q.j,-jo,0,0);if((o.lan||0)>.02){c.globalAlpha=g0*o.lan;K4.brise(c,[[-77,6],[-54,18],[-18,27]].map(p=>rot(p,-jo)),'#ffc27a',2.4);c.globalAlpha=g0}}
  /* corps */
  {const bc=bl.mus||bl.dos,I=a=>bc?BLW.corps(a,bl):Q.c0;if(A<1)GB4.onde(c,I(0),t,1);if(A>0)GB4.onde(c,I(1),t,A)}
  if((o.lan||0)>.02){c.globalAlpha=g0*o.lan*.8;const P=[];for(let i=0;i<=8;i++){const u=.24+i*.035;P.push([u*SL,yAt(u)+hw(u)*.8])}K4.ligne(c,P,'#ffb870',2.2);c.globalAlpha=g0}
  /* encre qui coule des ouïes */
  NV.ouies(c,t);c.lineCap='round';for(let i=0;i<5;i+=2){const u=.262+i*.026,x=u*SL,y=yAt(u),h=hw(u);const B=[[x+1,y+h*.36],[x+10,y+h*.56],[x+22+Math.sin(t*2+i)*4,y+h*.5],[x+30+i*4,y+h*.7+Math.sin(t*1.7+i)*3]],L=[],R=[];for(let k=0;k<=10;k++){const u=k/10,v=1-u,p=j=>v*v*v*B[0][j]+3*v*v*u*B[1][j]+3*v*u*u*B[2][j]+u*u*u*B[3][j],w=2.5*Math.pow(v,.8)*(1+.35*Math.sin(u*9+i))+.25;L.push([p(0),p(1)-w]);R.push([p(0),p(1)+w*.8])}K4.poly(c,[...L,...R.reverse()],T('encre',.06))}
  /* le flanc fendu : ses côtes ferment une cage ; au fond, la lueur volée, puis la lune */
  {const cou=tout&&W_.S&&W_.S.cou,op=o.gash!=null?o.gash:A>0?lp(.4,.86+.08*Math.sin(t*.9),A):.22+.78*ez(Math.sin(t*.55)*.5+.5),U0=lp(K.gash[0]+.02,.36,A),U1=lp(K.gash[1],.79,A),M=16,up=[],dn=[];for(let i=0;i<=M;i++){const u=lp(U0,U1,i/M),q=Math.pow(Math.sin(Math.PI*i/M),.8),y=yAt(u)+hw(u)*.1,o1=op*(cou?NS3.serre(cou,i/M):1);up.push([u*SL,y-q*hw(u)*(.5+.34*A)*o1]);dn.push([u*SL,y+q*hw(u)*(.46+.3*A)*o1])}
    const P=[...up,...dn.slice().reverse()];c.save();c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.strokeStyle=T('encre',.02);c.lineWidth=5;c.lineJoin='round';c.stroke();c.fillStyle='#040d28';c.fill();c.clip();
    if(A>0)bellyMoon(c,.5*SL,yAt(.5)+2+(W_.belY||0),A,t);if(A<.5){const lx=.55*SL,ly=yAt(.55)+4,q=1-A*2;c.globalAlpha=g0*op*q;for(let i=0;i<7;i++){const a=i/7*TAU+t*.2;c.fillStyle='rgba(80,146,190,.35)';c.beginPath();c.moveTo(lx,ly);c.lineTo(lx+Math.cos(a-.12)*70,ly+Math.sin(a-.12)*34);c.lineTo(lx+Math.cos(a+.12)*70,ly+Math.sin(a+.12)*34);c.fill()}c.fillStyle='#8cc6da';c.beginPath();c.ellipse(lx,ly,8,5.6,0,0,TAU);c.fill();c.fillStyle='#f4fcf2';c.beginPath();c.ellipse(lx,ly,4.6,3.2,0,0,TAU);c.fill();c.globalAlpha=g0}
    /* côtes : os courbes, une de haut, une de bas */
    for(let i=1;i<M;i++){const a=up[i],b=dn[i],gap=b[1]-a[1];if(gap<3)continue;const f=i%2,l=gap*(.84-.42*A),x=a[0],y=f?a[1]-2:b[1]+2,d=f?1:-1,w=3.6;for(const [k,v] of [[1,.36],[.45,.86]]){c.fillStyle=T('os',v-(f?0:.14));c.beginPath();c.moveTo(x-w*k,y);c.quadraticCurveTo(x-6-w*k,y+d*l*.5,x+4,y+d*l);c.quadraticCurveTo(x-1.6+w*k*.4,y+d*l*.5,x+w*k,y);c.fill()}}
    c.restore();K4.ligne(c,up.map(q=>[q[0],q[1]-2.6]),T('os',.95,.8),1.5);K4.ligne(c,dn.map(q=>[q[0],q[1]+2.4]),T('peau',.9,.55),1.1);if(cou)NS3.points(c,up,dn,cou)}
  const rg=regardB(t);
  /* yeux à l'encre sur les feuillets : ils s'ouvrent l'un après l'autre */
  [[.388,-.64],[.5,.68],[.63,-.68],[.8,-.1]].forEach(([u,v],i)=>{if(A>.5&&i&&i<3)return;const x=u*SL,y=yAt(u)+hw(u)*v,op=cl(Math.sin(t*.7+i*1.9)*1.4+.5)*(W_.oeil?W_.oeil(12+i):1),s=6.6-i*.6;OEILB(c,x,y,s*[1.12,.94,1.02,.84][i],.1,cl(op),Object.assign({p:'page'},rg))});
  /* orbite qui pleure l'encre, grappe d'yeux */
  {const ex=SL*.1,ey=y0-15;for(let k=0;k<3;k++){c.strokeStyle=T('encre',.03);c.lineWidth=3.2-k*.8;c.beginPath();c.moveTo(ex-3+k*5,ey+5);c.bezierCurveTo(ex-2+k*7,ey+14,ex+5+k*8,ey+18,ex+4+k*10,ey+26+k*4);c.stroke();const u=(t*.5+k*.31)%1;c.globalAlpha=g0*(1-u*u);c.fillStyle=T('encre',.05);c.beginPath();c.ellipse(ex+5+k*10,ey+30+k*4+u*u*60,1.5,3.6,0,0,TAU);c.fill();c.globalAlpha=g0}
    orbiteN(c,ex,ey,1,cibleB(W_.S,W_.S?W_.S.fl:1),W_.oeil?W_.oeil(11):1)}
  (A>0?K.eyes.concat(EYES3.slice(0,Math.round(EYES3.length*A))):K.eyes).forEach(([u,dy,s0],i)=>bl.mus&&BLW.creve(u*SL,dy)?0:oeil4(c,u*SL,yAt(u)+dy,s0*.86*(1+.3*A),-.5+i*.23,(.8+.2*A)*ek*(W_.oeil?W_.oeil(i):1),rg));
  if(o.tear>0)pearl(c,SL*.1,y0-12+o.tear*10,15*o.tear,t);
  if(tout&&!W_.sansNag)nag(bl.nag&&!inv?BLW.nag():Q.n,1);if(nb&&tout&&!W_.sec)BLW.suinte(c,t,bl,A,yAt,g0);c.restore()};
const finCut=function(c,x,y,t,s,eye){c.save();c.translate(x-52*s,y+4);c.scale(s,s);if(W_.bl&&W_.bl.fin)BLW.fin(c,104,122,{eye:eye==null?1:eye});else vane(c,104,122,{eye:eye==null?1:eye});c.restore();
  /* étrave de feuillets, ouverte en deux gerbes */
  const r=rn((s*100|0)+3);for(let i=0;i<26;i++){const u=r(),d=r()<.5?-1:1,ph=(t*1.5+r())%1,dx=d*(8+58*ph)*s*1.5,yy=y+4-Math.sin(ph*Math.PI)*(10+20*u)*s;leaf(c,x-10*s+dx,yy,ph*4*d+i,(.7+.5*u)*Math.sin(ph*Math.PI*.9+.2),PAPER[(r()*4)|0],r()<.5)}};
const pupitre=(c)=>c.drawImage(SC4.Q.pup,534,282,150,170);
const breath=(c,t,on)=>{if(!on)return;for(let k=0;k<3;k++){const u=(t*.35+k/3)%1;if(u>.8)continue;const a=.5*Math.sin(u/.8*Math.PI);c.fillStyle='rgba(206,236,240,'+a+')';const x=630-u*26,y=244-u*40,s=3+u*12;c.beginPath();c.arc(x,y,s*.62,0,TAU);c.arc(x-s*.7,y+s*.2,s*.42,0,TAU);c.arc(x+s*.7,y+s*.24,s*.4,0,TAU);c.fill()}};
