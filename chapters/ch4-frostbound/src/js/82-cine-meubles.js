/* ---------- M4 : les meubles de l'intro en vraie perspective, un seul point de fuite par plan (docs/planches/c4-films.html) ---------- */
const M4=(()=>{
const {R,T,V,TAU,cl,lp,rn,lg,poly,lisse,brise,forme,neige,cristal}=K4,{E,Q,kM,PT,EN,B4,bosse4,fanal}=CI;
/* salle : œil à 172 unités du sol, face au milieu de la pièce (x 480), recul F ; le point (X, Y, Z) d'un meuble posé en x0 ; Z s'éloigne de nous */
const OEIL=172,FOC=560,salle5=x0=>(X,Y,Z)=>{const k=FOC/(FOC+Z);return[480-x0+(x0+X-480)*k,-OEIL+(OEIL-Y)*k]};
const chemin=(c,L)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()},pan=(c,L,col)=>{chemin(c,L);c.fillStyle=col;c.fill()};
/* plan incliné : u en travers, v dans la pente (0 en bas), n au-dessus */
const incline=(P,O,U,V,N)=>(u,v,n)=>P(O[0]+U[0]*u+V[0]*v+N[0]*(n||0),O[1]+U[1]*u+V[1]*v+N[1]*(n||0),O[2]+U[2]*u+V[2]*v+N[2]*(n||0));
/* table d'un novice : il se tient derrière, face à elle ; elle est entre lui et nous, plateau à hauteur de ses mains, façade fermée. X et Z partent de ses pieds, Z négatif vers nous */
const BUR5={g:-82,d:24,fond:-6,nez:-66,h:61},PUP5=[[258,430,0,.94],[388,433,1,.98],[522,437,2,1.02]];
const bureau5=x0=>LB.cacheLayer(230,130,c=>{c.translate(150,92);const P=salle5(x0),w=v=>T('bois',v),{g,d,fond,nez,h}=BUR5,r=rn(x0),F=(X,Y,Z)=>P(X,Y,Z==null?nez+5:Z),q4=(a,b,y0,y1,z,col)=>pan(c,[F(a,y0,z),F(b,y0,z),F(b,y1,z),F(a,y1,z)],col);
  /* ombre au sol, vers nous */
  pan(c,[P(g+2,0,fond),P(d-2,0,fond),P(d-14,0,nez-26),P(g-22,0,nez-26)],'rgba(3,10,30,.46)');
  /* côté qu'on voit : celui qui regarde le milieu de la salle */
  {const X=x0<480?d-5:g+5;pan(c,[P(X,0,nez+5),P(X,0,fond-4),P(X,h-5,fond-4),P(X,h-5,nez+5)],w(.44));brise(c,[P(X,4,nez+12),P(X,4,fond-9)],w(.2),2)}
  /* façade : montants, traverses, trois panneaux en creux */
  q4(g+5,d-5,0,h-5,null,w(.3));for(let i=0;i<3;i++){const a=g+13+i*30.4,b=a+25;q4(a,b,9,h-19,null,w(.12));q4(a+2.4,b,9,h-21.6,null,w(.2));brise(c,[F(b,9),F(b,h-19)],w(.62),1);brise(c,[F(a,9),F(b,9)],w(.66),1);for(let k=0;k<2;k++){const X=a+7+k*8;brise(c,[F(X,12+r()*6),F(X+1,24+r()*14)],w(.09),.8)}}
  for(const X of [g+5,g+40,g+71,d-10])brise(c,[F(X+4.6,2),F(X+4.6,h-7)],w(.52),1);
  /* ceinture : deux tiroirs, boutons de fer */
  q4(g+5,d-5,h-16,h-5,null,w(.36));for(const [a,b] of [[g+12,g+49],[g+54,d-12]]){q4(a,b,h-15,h-7,null,w(.24));brise(c,[F(a,h-7),F(b,h-7)],w(.08),1);brise(c,[F(a,h-15),F(b,h-15)],w(.6),.9);const m=F((a+b)/2,h-11);c.fillStyle=T('fer',.84);c.beginPath();c.arc(m[0],m[1],1.5,0,TAU);c.fill()}
  q4(g+3,d-3,0,5,nez+3,w(.4));brise(c,[F(g+3,5,nez+3),F(d-3,5,nez+3)],w(.72),1);
  /* plateau : chant de face, dessus, planches dans la longueur */
  pan(c,[P(g,h-5,nez),P(d,h-5,nez),P(d,h,nez),P(g,h,nez)],w(.62));pan(c,[P(g,h,nez),P(d,h,nez),P(d,h,fond),P(g,h,fond)],w(.42));for(const z of [-24,-45])brise(c,[P(g,h,z),P(d,h,z)],w(.24),.9);brise(c,[P(g,h,nez),P(d,h,nez)],w(.98),1.4);
  {const X=x0<480?d:g;pan(c,[P(X,h-5,nez),P(X,h-5,fond),P(X,h,fond),P(X,h,nez)],w(.5))}
  /* la page qu'il écrit, celles qui attendent, l'encrier */
  const page=(a,b,z0,z1,y,v,n)=>{pan(c,[P(a+1,h,z0-2.5),P(b+2,h,z0-2.5),P(b+2,h,z1),P(a+1,h,z1)],'rgba(3,10,30,.35)');pan(c,[P(a,h+y,z0),P(b,h+y,z0),P(b,h+y,z1),P(a,h+y,z1)],PT(v));brise(c,[P(a,h+y,z0),P(b,h+y,z0)],PT(1),.9);if(n){c.strokeStyle=EN(.2);c.lineWidth=.9;c.beginPath();for(let i=0;i<n;i++){const z=lp(z1,z0,.14+i*.15);c.moveTo(...P(a+4,h+y,z));c.lineTo(...P(b-4-((i*7)%4)*2.4,h+y,z))}c.stroke()}};
  page(-76,-38,-60,-13,.6,.95,4);for(let k=0;k<4;k++)page(-20+(k%2),13-(k*3)%4,-57,-19,1+k*1.5,.66+.09*k,k===3?5:0);
  {const q=P(-28,h,-22);pan(c,[[q[0]-4.4,q[1]+1],[q[0]+4.4,q[1]+1],[q[0]+3.4,q[1]-8],[q[0]-3.4,q[1]-8]],T('verre',.16));pan(c,[[q[0]+1,q[1]+1],[q[0]+4.4,q[1]+1],[q[0]+3.4,q[1]-8],[q[0]+1,q[1]-8]],T('verre',.74));c.fillStyle=T('fer',.3);c.beginPath();c.ellipse(q[0],q[1]-8.4,3.6,1.3,0,0,TAU);c.fill();cristal(c,q[0]+5,q[1]+1,.5,7,2,0)}
  /* neige aux coins, glaçons sous le chant */
  {const N=[];for(let i=0;i<=6;i++)N.push(P(g-1+i*3.4,h-1.5*(i<6),nez-1));for(let i=6;i>=0;i--)N.push(P(g-1+i*3.4,h+1+3.2*Math.sin(Math.PI*(i+.4)/6.8),nez+9-i));lisse(c,N,1);c.fillStyle=T('neige',.98);c.fill()}
  for(let i=0;i<15;i++){const q=P(g+4+i*6.9+r()*3,h-5,nez),l=2+r()*r()*13;poly(c,[[q[0]-1.4,q[1]-.6],[q[0]+1.4,q[1]-.6],[q[0]+.2,q[1]+l]],T('glace',.5));poly(c,[[q[0],q[1]-.6],[q[0]+1.4,q[1]-.6],[q[0]+.2,q[1]+l]],T('glace',.94))}
  cristal(c,...F(g+4,0,nez),-.4,17,4,.04);cristal(c,...F(g+9,0,nez),.1,11,3,.04)},{jet:true,k:kM(1.9,1.8)});
/* il est derrière : la table le cache sous le plateau, sauf l'avant-bras qui se pose dessus et le pan de robe qui dépasse à droite */
const derriere5=(c,x0,s)=>{const P=salle5(x0),{g,d,fond,nez,h}=BUR5,a=P(-130,h,fond),b=P(d,h,fond),e=P(d,h,nez),m=P(-23,h,fond),n=P(-24,h,nez),f=P(d,0,nez),X=x0<480?Math.max(b[0],e[0]):b[0];c.beginPath();c.moveTo(-160,-260);c.lineTo(160,-260);c.lineTo(160,70);c.lineTo(X,70);c.lineTo(X,Math.max(e[1],b[1]));c.lineTo(b[0],b[1]);c.lineTo(m[0],m[1]);c.lineTo(n[0],n[1]-1);c.lineTo(-160,n[1]-1);c.closePath();c.clip()};
/* le registre d'origine : lutrin de pierre face à nous, livre ouvert ; tout fuit vers le milieu de la salle */
const RX5=88,reg5=incline(salle5(RX5),[0,84,-24],[1,0,0],[0,.52,.854],[0,.854,-.52]);
const bombe=u=>{const a=Math.abs(u)/64;return 3+11*Math.pow(Math.sin(Math.min(1,a*1.06+.02)*Math.PI*.72),.8)*(1-.62*a*a)};
const registre5=()=>LB.cacheLayer(230,210,c=>{c.translate(106,192);const D=reg5,P=salle5(RX5),st=v=>T('pierre',v);c.fillStyle='rgba(3,10,30,.5)';c.beginPath();c.ellipse(0,1,64,13,0,0,TAU);c.fill();
  const base={eye:-OEIL,D:FOC,side:1,R:R.pierre},lum=a=>.16+.1*Math.cos(a)+.62*Math.pow(Math.max(0,(Math.sin(a)-.05)/.95),1.25);let v;V.revol(c,{...base,prof:()=>38,y0:2,y1:-9,hh:11,sw:16,seed:3,lum});V.arete(c,V.revol(c,{...base,prof:()=>38,y0:-8,y1:-9,hh:1,sw:16,seed:3,lum}),-9,R.pierre,1,1,1.2);v=V.revol(c,{...base,prof:()=>29,y0:-9,y1:-18,hh:9,sw:14,seed:5,lum});V.arete(c,v,-18,R.pierre,1,1,1.2);
  V.revol(c,{...base,prof:y=>13+Math.pow((y+50)/34,2)*5,y0:-18,y1:-78,hh:12,sw:13,seed:7,lum});V.revol(c,{...base,prof:y=>15+(-y-73)*.9,y0:-73,y1:-89,hh:8,sw:12,seed:9,lum});
  const w=v=>T('bois',v),B=74,L=62;
  /* plateau de bois, son épaisseur de face et du côté qu'on voit */
  pan(c,[D(-B,0,-7),D(B,0,-7),D(B,L,-7),D(-B,L,-7)],w(.05));pan(c,[D(B,0,-7),D(B,L,-7),D(B,L),D(B,0)],w(.5));pan(c,[D(-B,0,-7),D(B,0,-7),D(B,0),D(-B,0)],w(.24));pan(c,[D(-B,0),D(B,0),D(B,L),D(-B,L)],w(.34));brise(c,[D(-B,0),D(B,0)],w(.82),1.4);
  pan(c,[D(-B,-3,-2),D(B,-3,-2),D(B,-3,4),D(-B,-3,4)],w(.4));pan(c,[D(-B,-3,4),D(B,-3,4),D(B,0,4),D(-B,0,4)],w(.8));
  /* couverture de cuir, tranche, pages bombées */
  pan(c,[D(-68,3,.5),D(68,3,.5),D(68,57,.5),D(-68,57,.5)],T('cuir3',.3));brise(c,[D(-68,57,.5),D(-68,3,.5),D(68,3,.5),D(68,57,.5)],T('cuir3',.72),1.4);
  const U=(s,n)=>Array.from({length:n+1},(_,i)=>s*64*i/n);
  for(const s of [-1,1]){const us=U(s,14);
    pan(c,[...us.map(u=>D(u,6,bombe(u))),...us.slice().reverse().map(u=>D(u,6,1))],PT(s<0?.36:.5));for(let k=1;k<4;k++)brise(c,us.map(u=>D(u,6,1+(bombe(u)-1)*k/4)),PT(.2),.6);
    if(s>0)pan(c,[D(64,6,1),D(64,54,1),D(64,54,bombe(64)),D(64,6,bombe(64))],PT(.66));
    pan(c,[...us.map(u=>D(u,6,bombe(u))),...us.slice().reverse().map(u=>D(u,54,bombe(u)))],PT(s<0?.8:.97));
    /* creux près de la reliure, et le tour de la page plus sombre au loin de la lune */
    pan(c,[...us.slice(0,4).map(u=>D(u,6,bombe(u))),...us.slice(0,4).reverse().map(u=>D(u,54,bombe(u)))],PT(s<0?.5:.66));pan(c,[...us.slice(0,2).map(u=>D(u,6,bombe(u))),...us.slice(0,2).reverse().map(u=>D(u,54,bombe(u)))],PT(.24));
    c.strokeStyle=EN(.1);c.lineWidth=1.1;c.lineJoin='round';for(let i=0;i<6;i++){const vv=48-i*6.6,a=15,b=i===5?40:56-((i*5)%3)*3;c.beginPath();for(let k=0;k<=10;k++){const u=s>0?lp(a,b,k/10):lp(-57,-57+(b-a),k/10),q=D(u,vv,bombe(u)+.3);k?c.lineTo(...q):c.moveTo(...q)}c.stroke()}
    brise(c,us.map(u=>D(u,54,bombe(u))),PT(1),1.1)}
  /* signet, chaînes jusqu'au socle, neige et glace qui suivent les bords */
  pan(c,[D(-2,6,3),D(4,6,3),D(4,-4,4.6),D(-2,-4,4.6)],T('cuir3',.7));{const a=D(-2,-4,4.6),b=D(4,-4,4.6);pan(c,[a,b,[b[0]+.5,b[1]+15],[(a[0]+b[0])/2,a[1]+10.5],[a[0]+.5,a[1]+15]],T('cuir3',.56))}
  const r=rn(18);for(let i=0;i<20;i++){const q=D(-B+3+i*7.4+r()*3,0,-7),l=3+r()*r()*17;poly(c,[[q[0]-1.8,q[1]-.6],[q[0]+1.8,q[1]-.6],[q[0]+.2,q[1]+l]],T('glace',.5));poly(c,[[q[0],q[1]-.6],[q[0]+1.8,q[1]-.6],[q[0]+.2,q[1]+l]],T('glace',.92))}
  P1D.chaine(c,D(B-5,0,-4),P(40,9,-10),18,.7);P1D.chaine(c,D(5-B,0,-4),P(-40,9,-10),18,.8);
  const N=[];for(let i=0;i<=10;i++)N.push(D(-B+i*4.4,L+1,0));for(let i=10;i>=0;i--)N.push(D(-B+i*4.4,L-6-5*Math.sin(i*1.4)**2,1+5*Math.sin(Math.PI*i/10)));lisse(c,N,1);c.fillStyle=T('neige',.98);c.fill();
  neige(c,-34,30,-10,6,13,1);cristal(c,-38,1,-.6,24,5,-.05);cristal(c,42,2,.5,30,6,.05);cristal(c,33,4,.1,18,4,.05)},{jet:true,k:kM(1.9,2.4)});
/* une page se soulève au courant d'air : elle tourne autour de la reliure, se courbe, et retombe */
const page5=(c,t,lt)=>{const u=Math.max(0,bosse4(lt,...CT4.i2.page));if(u<.02)return;const th=1.28*u*u*(3-2*u)+.05*Math.sin(t*7)*u,co=.55*u+.12*Math.sin(t*5)*u,L=[],n=12;let X=0,N=3;L.push([X,N]);for(let i=1;i<=n;i++){const a=th+.5*(1-i/n)*.6-co*Math.pow(i/n,1.4);X+=Math.cos(a)*61/n;N=Math.max(bombe(X)+.6,N+Math.sin(a)*61/n);L.push([X,N])}
  c.save();c.translate(RX5,432);const D=reg5,A=L.map(q=>D(q[0],7,q[1])),B=L.map(q=>D(q[0],53,q[1])),nu=A[n][0]>A[n-3][0]-60;
  /* son ombre sur la page de droite */{const s=[...L.map(q=>D(Math.min(62,q[0]+q[1]*.35),8,bombe(q[0])+.4)),...L.slice().reverse().map(q=>D(Math.min(62,q[0]+q[1]*.35),52,bombe(q[0])+.4))];pan(c,s,'rgba(8,26,66,.3)')}
  for(let i=0;i<n;i++){const a=Math.atan2(L[i+1][1]-L[i][1],L[i+1][0]-L[i][0]);chemin(c,[A[i],A[i+1],B[i+1],B[i]]);c.fillStyle=c.strokeStyle=PT(cl(.97-.42*Math.max(0,a)/1.5));c.lineWidth=.6;c.fill();c.stroke()}
  c.strokeStyle=EN(.16);c.lineWidth=1;for(let k=0;k<6;k++){const v=47-k*6.6;c.beginPath();for(let i=3;i<n-(k===5?4:1);i++){const q=D(L[i][0],v,L[i][1]+.4);i>3?c.lineTo(...q):c.moveTo(...q)}c.stroke()}
  brise(c,A,PT(1),1.3);brise(c,[A[n],B[n]],PT(1),1.1);c.restore()};
/* ---------- la table, vue d'en haut : X en travers, V vers le fond ; bord du fond, planches et feuilles fuient au même point ---------- */
const TX=480,TH=-420,T0=470,TF=1150,tab5=(X,V)=>{const s=TF/(TF+V);return[TX+X*s,TH+(T0-TH)*s]},ks5=V=>TF/(TF+V),TFOND=371;
/* repère d'une feuille posée en X, V, tournée de a : x vers la droite, y vers nous */
const pose5=(X,V,a,h)=>{const C=Math.cos(a),S=Math.sin(a);return(x,y)=>{const q=tab5(X+x*C-y*S,V-(x*S+y*C));q[1]-=h||0;return q}};
const FW=250,FH=330;
const papier5=(c,M,v,q)=>{const w=FW/2,h=FH/2,L=[],b=(a,z,f,n)=>{for(let i=0;i<n;i++){const u=i/n,e=f*Math.sin(Math.PI*u);L.push(M(lp(a[0],z[0],u)+(a[0]===z[0]?e:0),lp(a[1],z[1],u)+(a[1]===z[1]?e:0)))}};
  b([-w,-h],[w,-h],-1.5,6);b([w,-h],[w,h-17],2,6);L.push(M(w,h-17));b([w-16,h],[-w,h],2,6);b([-w,h],[-w,-h],1.5,6);
  if(!q){const O=M(-6,9),o=M(0,0),dx=O[0]-o[0],dy=O[1]-o[1];chemin(c,L.map(p=>[p[0]+dx,p[1]+dy]));c.fillStyle='rgba(4,10,26,.42)';c.fill()}
  const A=M(w,-h),Z=M(-w,h);chemin(c,L);c.fillStyle=lg(c,A[0],A[1],Z[0],Z[1],[[0,PT(v)],[.55,PT(v-.1)],[1,PT(v-.26)]]);c.fill();c.strokeStyle=PT(Math.min(1,v+.1));c.lineWidth=1.3;c.stroke();
  if(!q){pan(c,[M(-w+1,-h+1),M(-w+13,-h+1),M(-w+13,h-1),M(-w+1,h-1)],'rgba(48,86,124,.16)');const r=rn(40);for(let i=0;i<16;i++){const x=-w+24+r()*170,y=-h+20+r()*285,l=16+r()*40;pan(c,[M(x,y),M(x+l*.5,y-2.6),M(x+l,y),M(x+l*.5,y+2.6)],i%2?'rgba(48,86,124,.08)':'rgba(255,255,250,.3)')}
    c.strokeStyle='rgba(255,255,248,.6)';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(...M(-w+4,h-48));c.quadraticCurveTo(...M(-w+40,h-42),...M(-w+44,h-4));c.stroke();
    pan(c,[M(w,h-17),M(w-16,h),M(w-15,h-15)],PT(v-.36))}};
/* une ligne d'écriture à la fois : chacune est à distance constante de l'œil, donc exacte */
const lignes5=(c,M,jour,l)=>{if(l<=0)return;const I=Q.enc3[jour],k=I.height/330,n=Math.ceil(l);for(let i=0;i<Math.min(16,n);i++){const f=Math.min(1,l-i),y=-165+28+i*18,wd=f<1?20+212*f:250,o=M(-125,y),p=M(125,y),q=M(-125,y+7),q2=M(-125,y-11);c.save();c.transform((p[0]-o[0])/250,(p[1]-o[1])/250,(q[0]-q2[0])/18,(q[1]-q2[1])/18,o[0],o[1]);c.drawImage(I,0,(y+165-11)*k,wd*k,18*k,0,-11,wd,18);c.restore()}};
const PL5={X:-168,V:158},PF5={X:122,V:150};/* la pile, la feuille du jour */
const table5=()=>LB.cacheLayer(1300,380,c=>{c.translate(E,-196);const w=v=>T('bois',v),y0=tab5(0,TFOND)[1],r=rn(12);c.fillStyle=w(.17);c.fillRect(-180,y0,1320,400);
  /* planches en travers : elles se resserrent en s'éloignant ; joints de bout qui filent vers le fond */
  const VS=[371,306,240,172,102,30,-44,-120,-200];for(let i=0;i<8;i++){const a=tab5(0,VS[i])[1],b=tab5(0,VS[i+1])[1],P=[[-180,a],[1140,a],[1140,b-1.6],[-180,b-1.6]];poly(c,P,w(.17+.05*((i*5)%3)));c.save();c.clip(forme(P));B4(c,null,[300,a-10,860,b-a+20],34,w(.62).replace(',1)',',.2)'),i*3+1,0,150,2+i*.4);B4(c,null,[-180,a-6,1320,b-a+12],36,w(0).replace(',1)',',.4)'),i*3+2,0,170,1.8+i*.4);c.restore();brise(c,[[-180,a+.8],[1140,a+.8]],w(.5),1.2);brise(c,[[-180,b-1],[1140,b-1]],w(.02),2);
    for(let k=0;k<2;k++){const X=-620+((i*367+k*640)%1300),p=tab5(X,VS[i]),q=tab5(X,VS[i+1]);brise(c,[p,q],w(.03),1.8);brise(c,[[p[0]+1.6,p[1]],[q[0]+1.6,q[1]]],w(.46),.9);for(const d of [-9,10])for(const z of [.28,.72]){const n=tab5(X+d,lp(VS[i],VS[i+1],z));c.fillStyle=T('fer',.1);c.beginPath();c.ellipse(n[0],n[1],2,1.4,0,0,TAU);c.fill()}}}
  c.fillStyle=w(.96);c.fillRect(-180,y0-1,1320,2.2);neige(c,-150,58,y0+3,11,3,1);neige(c,950,1130,y0+3,10,5,1);
  /* la pile des jours d'avant : bien rangée, à peine de travers ; son épaisseur se voit de face */
  for(let k=0;k<8;k++){const e=(k*37)%7-3;papier5(c,pose5(PL5.X+e*1.7,PL5.V+((k*5)%4-1.5)*1.6,.012*e+.02,k*1.7),.62+.03*k,k>0)}
  /* encrier pris dans la glace, posé au fond à droite de la feuille */
  {const q=tab5(292,262);c.save();c.translate(q[0],q[1]);c.scale(1.3,1.3);c.fillStyle='rgba(4,10,26,.45)';c.beginPath();c.moveTo(-15,0);c.lineTo(13,5);c.lineTo(-22,24);c.lineTo(-46,17);c.fill();poly(c,[[-17,0],[-14,-22],[14,-22],[17,0],[0,8]],T('verre',.12));poly(c,[[0,8],[0,-19],[14,-22],[17,0]],T('verre',.5));poly(c,[[8,2],[8.6,-17],[12,-18],[14,0]],T('verre',.95));c.fillStyle=T('verre',.7);c.beginPath();c.ellipse(0,-21.5,14,4.6,0,0,TAU);c.fill();poly(c,[[-9,-22],[9,-22],[9,-28],[-9,-28]],T('fer',.3));poly(c,[[1,-19],[9,-22],[9,-28],[1,-28]],T('fer',.66));c.fillStyle=T('fer',.8);c.beginPath();c.ellipse(0,-28,9,3.5,0,0,TAU);c.fill();c.fillStyle=EN(0);c.beginPath();c.ellipse(0,-28,6.8,2.4,0,0,TAU);c.fill();cristal(c,-15,3,-.5,18,4,0);cristal(c,16,4,.6,15,3.6,.1);cristal(c,-8,8,-.1,11,3.4,.06);c.restore()}
  /* ombre de la lanterne : elle part de son pied */
  {const L=[[-44,-4],[0,-46],[46,-4],[-40,-96],[-150,-150]].map(q=>tab5(LAN5.X+q[0],LAN5.V+q[1]));pan(c,[L[0],L[2],L[1],tab5(LAN5.X-96,LAN5.V-190),tab5(LAN5.X-178,LAN5.V-138)],'rgba(4,10,26,.42)')}},{jet:true,k:kM(1.4,1.35)});
/* la lanterne pose par une arête vers nous : pied en pointe, givre au contact, aucun glaçon qui pend sous la table */
const LAN5={X:478,V:296};
const lampe5=f=>LB.cacheLayer(110,160,c=>{const F=v=>T('fer',v);c.translate(55,34);const I=fanal(f);c.drawImage(I,0,0,I.width,I.height*(34+88)/150,-48,-34,96,122);LB.mem.zero(I);
  poly(c,[[-27,86],[0,86],[0,97],[-25,87]],F(.14));poly(c,[[0,86],[27,86],[25,87],[0,97]],F(.4));poly(c,[[-32,87],[0,99],[0,108],[-30,95]],F(.2));poly(c,[[0,99],[32,87],[30,95],[0,108]],F(.55));brise(c,[[-32,87],[0,99],[32,87]],F(.94),1.5);
  for(const [x,y,a,l] of [[-27,97,-.6,13],[-14,103,-.2,10],[8,106,.2,12],[26,98,.6,15]])cristal(c,x,y,a,l,3,.05);for(const [x,y,w,h] of [[-24,99,9,3],[-4,109,8,2.6],[19,103,10,3.2]]){c.fillStyle=T('neige',.95);c.beginPath();c.moveTo(x-w,y+2);c.quadraticCurveTo(x-w*.3,y-h*1.6,x+w*.3,y-h*.8);c.quadraticCurveTo(x+w*.8,y-h*.5,x+w,y+1.4);c.quadraticCurveTo(x,y+h,x-w,y+2);c.fill()}},{jet:true,k:kM(1.6,2)});
return{PUP5,RX5,bureau5,derriere5,registre5,page5,tab5,TFOND,pose5,papier5,lignes5,PL5,PF5,LAN5,table5,lampe5,pan}})();
