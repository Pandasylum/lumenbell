/* Phase III : la Sans-Fond. Le corps, la gueule, les bras et les liaisons, redessinés au trait. Tout est vivant : chaque forme passe par la même déformation D,
   donc le manteau se gonfle, se resserre et traîne d'un seul geste (nage), les bras suivent avec du retard. La lueur volée reste fixe. */
(function(){
const{TAU,PI,cl,lp,es,rnd,H1,lueur,tentacule,pousse,courbe,tampon}=NV;
const P={};const PN={encre:'#0a1e30',nuit:'#13213a',ombre:'#1a3b52',base:'#256a70',clair:'#3f9d8f',vif:'#86dcc2',lis:'#dcfff2',tache:'#1a565c',tacheC:'#5fbfa9',doubl:'#5d3a54',doublC:'#94606e',doublV:'#d3a99e',levre:'#6a3e58',levreC:'#9c6673',levreV:'#dfb9a8',levreO:'#4a2140',gorge:'#260f26',gorgeN:'#0a050f',os:'#f1e6c6',osO:'#b59f7e',osB:'#2a1a1e',CY:'111,240,230'},PF={...PN,nuit:'#3d6f86',ombre:'#5fa9a8',base:'#8fdccd',clair:'#c9f6e6',vif:'#fffdec',tache:'#6fc0b4',levre:'#c98a92',levreC:'#eab8a8',levreO:'#8d5468'};Object.assign(P,PN);let pale=false;const teinte=()=>{const f=NV.flash2>.25;if(f!==pale){pale=f;Object.assign(P,f?PF:PN)}};
/* déformation commune : (x, y) en rayons -> px ; q = {r, t, pli, w (écart de nage)} */
const nage=t=>Math.sin(t*TAU/2.4);
function D(q,x,y){const b=y+.95,s=nage(q.t-.16*b),w=1+.05*s*(.35+.65*b)+.012*Math.sin(q.t*1.7+y*5),h=1-.028*nage(q.t-.05);const X=x*w*lp(1,.52,q.pli)+.045*Math.sin(q.t*1.25-b*1.5)*b,Y=y*h*lp(1,1.34,q.pli);const g=q.r>=44?NV.G2:null;if(g)return[(X*(1-.55*g.et)*(1+Math.max(0,y+.35)*g.ev*1.15)-g.pen*(y-.14)*(1-.12*y))*q.r,(.14+(Y-.14)*(1+g.et)-Math.max(0,y)*g.ev*.35)*q.r];if(q.def){const p=q.def(X,Y);return[p[0]*q.r,p[1]*q.r]}return[X*q.r,Y*q.r]}
NV.projD=D;
const M2=(c,q,x,y)=>{const p=D(q,x,y);c.moveTo(p[0],p[1])},L2=(c,q,x,y)=>{const p=D(q,x,y);c.lineTo(p[0],p[1])},C2=(c,q,a,b,d,e,f,g)=>{const A=D(q,a,b),B=D(q,d,e),E=D(q,f,g);c.bezierCurveTo(A[0],A[1],B[0],B[1],E[0],E[1])};
/* le dôme : crâne bosselé, plus haut à l'arrière */
const ND=30,DO=[];for(let i=0;i<=ND;i++){const th=PI+i/ND*PI,k=1+.045*Math.sin(th*6+.4)+.02*Math.sin(th*11+1.3);DO.push([Math.cos(th)*1.28*k,.14+Math.sin(th)*1.36*k])}
const PTS=new Float32Array((ND+1)*2);
function dome(c,q,k=1,ox=0,oy=0){for(let i=0;i<=ND;i++){const p=D(q,DO[i][0]*k+ox,DO[i][1]*k+oy);PTS[i*2]=p[0];PTS[i*2+1]=p[1]}c.moveTo(PTS[0],PTS[1]);NV.lisse(c,PTS,ND+1)}
/* la jupe : bord ondulé du manteau ; face : devant (1) ou derrière (-1) ; l'onde court le long du bord */
const NL=10;
function jupe(c,q,face){const J=[],n=NL*2;for(let i=0;i<=n;i++){const a=lp(-PI/2,PI/2,i/n),x=1.29*Math.sin(a),z=Math.cos(a)*face,lob=i%2?.13+.05*H1(i,face+3):.0,on=.045*Math.sin(q.t*2.6-i*.85+(face<0?2:0));J.push([x*(1+(i%2?.02:0)),.14+z*.17+(face>0?lob:lob*.55)+on*(i%2?1:.4)])}return J}
function trace(c,q,J,rev){const n=J.length,g=i=>D(q,J[rev?n-1-i:i][0],J[rev?n-1-i:i][1]);let a=g(0);c.lineTo(a[0],a[1]);for(let i=1;i<n-1;i++){const b=g(i),d=g(i+1);c.quadraticCurveTo(b[0],b[1],(b[0]+d[0])/2,(b[1]+d[1])/2)}a=g(n-1);c.lineTo(a[0],a[1])}
function jupeFace(c,q){const J=jupe(c,q,1),E=Math.max(.7,Math.min(1.4,q.r*.014));const f=()=>{c.beginPath();M2(c,q,-1.27,.02);trace(c,q,J);L2(c,q,1.27,.02);C2(c,q,.8,.16,-.8,.16,-1.27,.02);c.closePath()};
  c.lineJoin='round';c.lineCap='round';c.beginPath();M2(c,q,-1.28,.1);trace(c,q,J);L2(c,q,1.28,.1);c.strokeStyle=P.encre;c.lineWidth=E*2;c.stroke();f();c.fillStyle=P.base;c.fill();c.save();f();c.clip();
  c.fillStyle=P.ombre;c.beginPath();M2(c,q,.25,-.1);C2(c,q,.35,.2,.3,.5,.2,.7);L2(c,q,1.6,.7);L2(c,q,1.6,-.1);c.closePath();c.fill();
  c.fillStyle=P.clair;c.beginPath();M2(c,q,-1.4,0);C2(c,q,-1,.2,-.6,.24,-.2,.25);L2(c,q,-.25,.34);C2(c,q,-.7,.33,-1.1,.26,-1.4,.1);c.closePath();c.fill();
  c.strokeStyle=P.tache;c.lineWidth=q.r*.05;c.beginPath();M2(c,q,-1.24,.06);C2(c,q,-.8,.19,.8,.19,1.24,.06);c.stroke();
  /* plis : du manteau vers chaque creux */
  c.lineCap='round';c.lineWidth=Math.max(.8,q.r*.022);for(let i=2;i<J.length-1;i+=2){const a=J[i];c.strokeStyle=a[0]<.2?P.ombre:P.nuit;c.beginPath();M2(c,q,a[0]*.94,.1);const m=D(q,a[0]*.98,.2),e=D(q,a[0],a[1]);c.quadraticCurveTo(m[0],m[1],e[0],e[1]);c.stroke()}
  c.restore();
  /* ourlet mauve, liseré, points de lumière volée (fixes) */
  c.strokeStyle=P.doublC;c.lineWidth=Math.max(1,q.r*.036);c.beginPath();{const K=J.map(p=>[p[0]*.985,p[1]-.028]);const a=D(q,...K[0]);c.moveTo(a[0],a[1]);trace(c,q,K)}c.stroke();
  c.strokeStyle=P.doublV;c.lineWidth=Math.max(.7,q.r*.014);c.beginPath();{const K=J.slice(1,Math.ceil(J.length*.55)).map(p=>[p[0]*.98,p[1]-.036]);const a=D(q,...K[0]);c.moveTo(a[0],a[1]);trace(c,q,K)}c.stroke();
  if(q.r>40)for(let i=1;i<J.length;i+=2){const p=D(q,J[i][0]*.95,J[i][1]-.10);lueur(c,p[0],p[1],q.r*.07,P.CY,.55*q.lum);c.fillStyle='#d8fff8';c.globalAlpha*=q.lum;c.beginPath();c.arc(p[0],p[1],q.r*.016,0,TAU);c.fill();c.globalAlpha/=q.lum||1}}
/* dessous du manteau : doublure mauve, abysse piqué de lueurs */
const ET=[];{const R=rnd(31);for(let i=0;i<26;i++)ET.push([(R()*2-1)*1.05,(R()*2-1)*.8,.5+R()])}
function dessous(c,q){const J=jupe(c,q,-1),E=Math.max(.7,Math.min(1.4,q.r*.014));c.beginPath();M2(c,q,-1.27,.0);trace(c,q,J);L2(c,q,1.27,.0);c.closePath();
  const f=()=>{c.beginPath();const a=D(q,-1.27,.12);c.moveTo(a[0],a[1]);C2(c,q,-1.1,.44,1.1,.44,1.27,.12);C2(c,q,1.1,-.1,-1.1,-.1,-1.27,.12);c.closePath()};
  f();c.strokeStyle=P.encre;c.lineWidth=E*2;c.stroke();c.fillStyle=P.doubl;c.fill();c.save();f();c.clip();c.fillStyle='#38183a';c.beginPath();{const p=D(q,.05,.17);c.ellipse(p[0],p[1],q.r*1.08*lp(1,.52,q.pli),q.r*.2,0,0,TAU)}c.fill();c.fillStyle='#07060f';c.beginPath();{const p=D(q,.05,.15);c.ellipse(p[0],p[1],q.r*.9*lp(1,.52,q.pli),q.r*.15,0,0,TAU)}c.fill();
  c.fillStyle='#8ff5ea';c.beginPath();for(const[x,y,s]of ET){const p=D(q,x*.85,.17+y*.13);c.moveTo(p[0]+q.r*.012*s,p[1]);c.arc(p[0],p[1],q.r*.012*s,0,TAU)}c.fill();c.restore()}
/* un œil : paupières de chair, iris volé, pupille fendue qui suit le Veilleur ; o : ouverture */
function oeil(c,x,y,s,a,o,vx,vy,k){c.save();c.translate(x,y);c.rotate(a);const h=.62*o,al=(m)=>{c.beginPath();c.moveTo(-s*m,0);c.quadraticCurveTo(-s*.2,-s*h*1.7*m,s*m,-s*.06);c.quadraticCurveTo(s*.1,s*h*1.35*m,-s*m,0);c.closePath()};
  c.fillStyle=P.encre;c.beginPath();c.ellipse(0,-s*.06,s*1.35,s*(.49+.5*o),0,0,TAU);c.fill();c.fillStyle=k<0?P.clair:P.ombre;c.beginPath();c.ellipse(0,-s*.07,s*1.3,s*(.45+.5*o),0,0,TAU);c.fill();
  c.fillStyle=k<0?P.vif:P.base;c.beginPath();c.moveTo(-s*1.25,-s*.1);c.quadraticCurveTo(-s*.3,-s*(1.0*o+.75),s*1.1,-s*.35);c.quadraticCurveTo(-s*.2,-s*(.75*o+.42),-s*1.25,-s*.1);c.fill();
  if(o>.06){al(1.12);c.fillStyle=P.encre;c.fill();al(1);c.fillStyle='#0d3942';c.fill();c.save();al(1);c.clip();const ix=vx*s*.34,iy=vy*s*.2;c.fillStyle='#1ea39f';c.beginPath();c.arc(ix,iy,s*.56,0,TAU);c.fill();c.fillStyle='#7ff3e2';c.beginPath();c.arc(ix-s*.04,iy-s*.02,s*.42,0,TAU);c.fill();c.fillStyle='#e9fffb';c.beginPath();c.arc(ix-s*.08,iy-s*.06,s*.25,0,TAU);c.fill();c.fillStyle='#04121a';c.beginPath();c.ellipse(ix,iy,s*.09,s*.4,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ix-s*.24,iy-s*.2,s*.09,0,TAU);c.fill();c.restore()}
  else{c.strokeStyle=P.encre;c.lineWidth=s*.16;c.lineCap='round';c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,s*.3,s,-s*.04);c.stroke()}c.restore()}
/* la gueule verticale : lèvres charnues, gencive, deux rangs de crocs, gorge qui déglutit, lueur au fond */
/* jour (0 à 1) : la gorge s'éclaire derrière les crocs, avant le crachat */
function gueule(c,r,o,clos,lum,t=0,jour=0){const gy=-.34*r,k=(.3+.7*o)*(1-.96*clos),ry=.4*r,rx=.3*r*k,N=14,E=Math.max(1,r*.024);
  const hw=u=>Math.pow(Math.sin(PI*u),.8),Y=u=>gy+(u*2-1)*ry,tr=(u,sg)=>.014*r*Math.sin(t*3.1+u*6+sg);
  const bord=(sg,u,a,b=1)=>sg*(rx*hw(u)+a*r*Math.pow(Math.sin(PI*u),.62))+tr(u,sg)*b;
  const A=new Float32Array((N+1)*2),B=new Float32Array((N+1)*2);
  const forme=(a,sy=1,s2=null)=>{for(let i=0;i<=N;i++){const u=i/N;A[i*2]=s2===1?bord(1,u,0):bord(-1,u,a);A[i*2+1]=gy+(u*2-1)*ry*(s2===1?1:sy);B[i*2]=s2===-1?bord(-1,u,0):bord(1,u,a);B[i*2+1]=gy+(u*2-1)*ry*(s2===-1?1:sy)}c.beginPath();c.moveTo(A[0],A[1]);NV.lisse(c,A,N+1);NV.lisse(c,B,N+1,true);c.closePath()};
  c.lineJoin='round';forme(.225,1.16);c.strokeStyle=P.encre;c.lineWidth=E*2;c.stroke();c.fillStyle=P.levre;c.fill();
  c.save();forme(.225,1.16);c.clip();c.fillStyle=P.levreO;c.beginPath();c.moveTo(.06*r,gy-ry*1.4);c.quadraticCurveTo(rx+.16*r,gy,.02*r,gy+ry*1.4);c.lineTo(r,gy+ry*1.4);c.lineTo(r,gy-ry*1.4);c.fill();
  c.fillStyle=P.levreC;c.beginPath();c.moveTo(-.03*r,gy-ry*1.2);c.quadraticCurveTo(-rx-.42*r,gy-ry*.1,-.1*r,gy+ry*1.05);c.quadraticCurveTo(-rx-.2*r,gy,-.03*r,gy-ry*1.2);c.fill();
  c.lineCap='round';for(let j=0;j<7;j++){const u=.14+j*.12;for(const sg of[-1,1]){const x0=bord(sg,u,.03),x1=bord(sg,u,.215),y=Y(u);c.strokeStyle=sg<0?P.levre:P.encre;c.lineWidth=r*.02;c.beginPath();c.moveTo(x0,y);c.quadraticCurveTo((x0+x1)/2,y+(u-.5)*.1*r,x1,y+(u-.5)*.2*r);c.stroke();if(sg<0){c.strokeStyle=P.levreV;c.lineWidth=r*.011;c.beginPath();c.moveTo(x0-.01*r,y-.018*r);c.quadraticCurveTo((x0+x1)/2,y+(u-.5)*.1*r-.018*r,x1*.96,y+(u-.5)*.18*r-.018*r);c.stroke()}}}
  c.restore();
  if(k<.05){c.strokeStyle=P.encre;c.lineWidth=r*.034;c.beginPath();c.moveTo(tr(0,0),Y(.02));c.quadraticCurveTo(tr(.5,0)*3,gy,tr(1,0),Y(.98));c.stroke();return}
  forme(.05);c.fillStyle=P.encre;c.fill();forme(.034);c.fillStyle=P.levreC;c.fill();forme(0);c.fillStyle=P.gorge;c.fill();
  c.save();forme(0);c.clip();for(let i=0;i<5;i++){const f=1-((i+(t*.32)%1)/5);c.fillStyle=i%2?P.gorgeN:'#34163a';c.globalAlpha=.9;c.beginPath();c.ellipse(0,gy+(1-f)*.05*r,Math.max(.1,rx*f*.98),ry*f*.94,0,0,TAU);c.fill()}c.globalAlpha=1;
  c.fillStyle=P.gorgeN;c.beginPath();c.ellipse(0,gy+.05*r,rx*.5,ry*.5,0,0,TAU);c.fill();if(lum>0){lueur(c,0,gy+.1*r,.24*r,P.CY,.95*lum);c.globalAlpha=lum;c.fillStyle='#f2fffc';c.beginPath();c.ellipse(0,gy+.1*r,.022*r*(.5+.5*o),.04*r*(.5+.5*o),0,0,TAU);c.fill();c.globalAlpha=1}if(jour>0){c.save();c.translate(0,gy);c.scale(Math.max(.05,rx/ry),1);for(let i=0;i<2;i++)lueur(c,0,0,ry*1.5*jour,'56,190,180',.95);LB.fx.foyer(c,0,0,ry*1.12*jour,t,['#17626e','#4fc4bb','#dafff0']);c.restore()}if(RPR.dedans)RPR.dedans(c,gy,r);c.restore();
  /* crocs : rang du fond (sombre) puis rang de devant ; ils se croisent, plantés dans la gencive */
  const croc=(sg,u,len,wd,fd)=>{const bx=bord(sg,u,.018),by=Y(u),l=Math.min(len*r,rx*hw(u)*1.3+.03*r),b=wd*r,dy=(u-.5)*.55,ul=Math.hypot(1,dy),vx=-sg/ul,vy=dy/ul,px=-vy,py=vx;if(l<1.5)return;
    const g=()=>{c.beginPath();c.moveTo(bx+px*b,by+py*b);c.quadraticCurveTo(bx+vx*l*.6+px*b*.5,by+vy*l*.6+py*b*.5,bx+vx*l,by+vy*l+(u<.5?1:-1)*l*.16);c.quadraticCurveTo(bx+vx*l*.5-px*b*.5,by+vy*l*.5-py*b*.5,bx-px*b,by-py*b);c.closePath()};
    g();c.strokeStyle=P.osB;c.lineWidth=Math.max(1,r*.022);c.stroke();c.fillStyle=fd?P.osO:P.os;c.fill();if(!fd&&r>40){c.fillStyle=P.osO;c.beginPath();c.moveTo(bx,by);c.lineTo(bx+vx*l,by+vy*l+(u<.5?1:-1)*l*.16);c.quadraticCurveTo(bx+vx*l*.5+px*b*.5*(u<.5?-sg:sg)*-1,by+vy*l*.5+Math.abs(py*b*.5),bx,by+Math.abs(b)*.9);c.closePath();c.fill()}};
  for(const[u,l,w]of[[.2,.12,.03],[.36,.17,.034],[.52,.18,.036],[.68,.16,.034],[.82,.1,.028]]){croc(-1,u+.03,l,w,1);croc(1,u-.03,l,w,1)}
  for(const[u,l,w]of[[.12,.1,.03],[.27,.21,.042],[.44,.27,.05],[.61,.23,.046],[.76,.22,.046],[.9,.1,.03]]){croc(-1,u,r>=44?FB.croc(-1,u,l):l,w);croc(1,u+.075,r>=44?FB.croc(1,u,l*.92):l*.92,w*.95)}
  /* reflet mouillé */c.strokeStyle=P.levreV;c.lineWidth=r*.022;c.lineCap='round';c.beginPath();for(let i=2;i<=6;i++){const u=i/N,x=bord(-1,u,.13),y=gy+(u*2-1)*ry*1.08;i===2?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}
/* états du visage : clignement lent, yeux plissés au coup reçu, grands ouverts pendant un sort */
const regard=(t,i)=>{const u=(t+i*.07)%4.4;let o=.86;if(u<.2)o*=Math.abs(u/.1-1);const h=gt-S.bossFlash;if(S.phase===3&&h>=0&&h<.8)o*=lp(.12,1,es((h-.25)/.5));if(S.threats&&S.threats.length&&S.form===2)o*=1.12;return Math.min(1.05,o)};
/* bras : racine sous la jupe, élan vers le dehors, pointe enroulée ; le mouvement voyage de la racine à la pointe */
function bras(c,q,u,L,w,ph,o,crocs,rec=1){const zc=q.r>=44&&FB.coupe(u);if(zc)return FB.moignon(c,q,u,L,w,ph,zc);const sg=Math.sign(u)||1,p0=D(q,u,.2),n=26,a=PI/2-sg*(.15+.75*Math.abs(u)+(NV.G2&&q.r>=44?NV.G2.ou*.9:0))+(NV.G2&&q.r>=44?NV.G2.tr:0),en=nage(q.t-.35)*.35;
  const p=pousse(p0[0],p0[1],a,L*q.r,n,x=>sg*(1.1*Math.sin(x*2.6)+en)*rec-(x>.5?sg*(x-.5)*(33+5*Math.sin(q.t*.8+ph)):0)+(.35+1.5*x)*Math.sin(q.t*1.45-x*4.4+ph));
  const nu=q.r>=44&&FB.nu(u);tentacule(c,p,n,w*q.r,Math.max(.8,w*q.r*.035),{v:sg>0?1:-1,crocs,pw:.9,racine:.25,vd:nu?w*q.r:0});if(nu)FB.col(c,p,w*q.r)}
function filament(c,q,u,L,ph){const p0=D(q,u,.18),n=20,p=pousse(p0[0],p0[1],PI/2-u*.4,L*q.r,n,x=>1.6*Math.sin(q.t*1.2-x*5+ph)*(.3+x));tentacule(c,p,n,q.r*.1,.5,{sansVent:1,enc:.8,pw:.8,racine:.4})}
/* ================= blessures de la Sans-Fond, v2 (dans NV) =================
   Niveau n = 0, 1, 2. 1 : le manteau est arraché depuis l'ourlet, on voit la doublure et l'abysse ; deux bras tranchés, des crocs cassés, un œil gonflé.
   2 : le dôme a cédé, tout un quart manque ; quatre bras tranchés, un œil fermé, l'ourlet en lanières. Rien de sanglant : chair d'eau, lumière volée qui s'échappe. */
const FB=NV.FB=(()=>{const H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const n=()=>{if(S.phase!==3||S.form!==2)return 0;return Math.min(2,(S.woundTs||[]).filter(a=>gt>=a).length)};
const dep=()=>{const W=S.woundTs||[],k=n();return k?gt-W[k-1]:9};
/* bords arrachés, en rayons ; F : le dehors */
const T1=[[[-1.42,-.27],[-1.2,-.2],[-1.1,-.26],[-1.0,-.12],[-.88,-.2],[-.76,-.04],[-.66,-.13],[-.6,.03],[-.5,-.02],[-.52,.14],[-.4,.2],[-.44,.4]],[[-.5,.6],[-1.7,.6],[-1.7,-.27]]],
 T2=[[[-.12,-1.46],[-.02,-1.15],[.08,-1.17],[.13,-.95],[.27,-.97],[.33,-.77],[.45,-.82],[.55,-.68],[.68,-.76],[.84,-.67],[.98,-.74],[1.12,-.6],[1.42,-.64]],[[1.6,-1.7],[-.12,-1.7]]],
 T3=[[[.62,.46],[.68,.2],[.77,.1],[.84,.17],[.93,.02],[1.02,.08],[1.13,-.04],[1.4,-.02]],[[1.6,.7],[.6,.7]]];
const TR=k=>k?k>1?[T1,T2,T3]:[T1]:[];
const lisse=(c,q,L,suite)=>{L.forEach((p,i)=>{const a=D(q,p[0],p[1]);if(!i)return suite?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1]);if(i===L.length-1)return c.lineTo(a[0],a[1]);const b=L[i+1],m=D(q,(p[0]+b[0])/2,(p[1]+b[1])/2);c.quadraticCurveTo(a[0],a[1],m[0],m[1])})};
const trou=(c,q,[B,F])=>{c.beginPath();lisse(c,q,B);for(const p of F){const a=D(q,p[0],p[1]);c.lineTo(a[0],a[1])}c.closePath()};
/* ce qu'il y a sous le manteau : une poche de chair mauve à lamelles, puis l'abysse piqué de lumières volées */
const dedans=(c,q,z=.86)=>{const r=q.r;c.save();c.beginPath();dome(c,q,z,.03,.02);C2(c,q,.8,.36,-.8,.36,-1.06,.14);c.closePath();c.strokeStyle=P.encre;c.lineWidth=r*.03;c.stroke();c.fillStyle=P.doubl;c.fill();c.clip();
  c.fillStyle='#38183a';c.beginPath();M2(c,q,-1.3,.2);C2(c,q,-.9,-.9,.6,-1.3,1.2,-.3);L2(c,q,1.3,.5);L2(c,q,-1.3,.5);c.fill();
  /* lamelles : du sommet vers l'ourlet, une arête claire du côté de la lune */
  c.lineCap='round';for(let i=0;i<13;i++){const u=-1.12+i*.19,o=.02*Math.sin(q.t*2-i*.7);for(const[w,col,d]of[[.075,P.encre,.012],[.05,P.levreC,0],[.016,P.doublV,-.014]]){c.strokeStyle=col;c.lineWidth=r*w;c.beginPath();M2(c,q,u*.34+.04+d,-1.05);C2(c,q,u*.8+d,-.85,u*1.0+o+d,-.4,u*.94+o*2+d,.3);c.stroke()}}
  /* l'abysse */const g=D(q,.2,-.42);c.fillStyle='#07060f';c.beginPath();c.ellipse(g[0],g[1],r*.66,r*.42,-.2,0,TAU);c.fill();c.fillStyle='#8ff5ea';c.beginPath();for(const[x,y,s]of ET){const p=D(q,x*.9,-.45+y*.75);c.moveTo(p[0]+r*.015*s,p[1]);c.arc(p[0],p[1],r*.015*s,0,TAU)}c.fill();c.restore()};
/* le dedans est cuit une fois par état (rayon 80) : seul le bord arraché vit */
const PO_=NV.reserve(new Map()),poche=z=>{const k=z+P.base;let e=PO_.get(k);if(!e){PO_.set(k,e=NV.toile(512,416));const x=e.getContext('2d');x.setTransform(2,0,0,2,256,304);dedans(x,{r:80,t:0,pli:0,lum:1},z)}return e};
/* mord : la matière part, le dedans paraît, la tranche de chair est épaisse et mouillée */
const mord=(c,q,T,z)=>{const r=q.r;c.save();c.globalCompositeOperation='destination-out';trou(c,q,T);c.fillStyle='#000';c.fill();c.restore();
  if(z!==0){c.save();c.globalCompositeOperation='destination-over';trou(c,q,T);c.clip();
    const z0=T===T2?.95:.86;if(q.def)dedans(c,q,z0);else{const e=poche(z0),k=r/80;c.drawImage(e,-128*k,-152*k,256*k,208*k)}
    /* l'ombre du manteau sur ce qu'il découvre */c.globalCompositeOperation='source-atop';c.beginPath();lisse(c,q,T[0]);c.strokeStyle='rgba(6,4,16,.55)';c.lineWidth=r*.17;c.lineJoin='round';c.stroke();c.restore()}
  c.save();c.lineJoin=c.lineCap='round';for(const[w,col,o]of[[.12,P.encre,0],[.085,P.levre,0],[.055,P.levreC,-.006],[.02,P.doublV,-.02]]){c.globalCompositeOperation='source-atop';c.strokeStyle=col;c.lineWidth=r*w;c.beginPath();lisse(c,q,T[0].map((p,i)=>[p[0]+o*.6,p[1]+o]));c.stroke()}c.restore()};
const manteau=(c,q)=>{const k=n();if(!k||q.pli)return;const m=c.getTransform(),z=Math.min(3,Math.hypot(m.a,m.b));for(const T of TR(k))mord(c,q,T,z)};
const jupeT=(c,q)=>{const k=n();if(!k||q.pli)return;for(const T of TR(k))if(T!==T2)mord(c,q,T,0)};
/* lanières qui pendent des bords, et bras tranchés : un moignon rond, la chair claire au bout */
const laniere=(c,q,x,y,L,w,ph)=>{const p0=D(q,x,y),N=14,p=pousse(p0[0],p0[1],PI/2+.2*Math.sin(q.t*1.1+ph),L*q.r,N,u=>1.5*Math.sin(q.t*1.6-u*4+ph)*(.4+u));tentacule(c,p,N,w*q.r,1.2,{sansVent:1,enc:.8,t2:{...NV.CH,base:P.levre,ombre:P.levreO,clair:P.levreC,vif:P.doublV,nuit:P.levreO}})};
const pendent=(c,q)=>{const k=n();if(!k||q.pli)return;const h=q.def?Math.max(.12,Math.min(1,(D(q,0,.14)[1]-D(q,0,-1.2)[1])/(1.2*q.r))):1;/* affaissée au sol, elles se tassent */for(const[x,y,L,w,ph]of k>1?[[-1.08,-.2,.62,.09,0],[-.74,-.06,.8,.1,1.7],[-.48,.06,.55,.08,3],[.8,.13,.5,.08,2.2],[1.05,.03,.66,.09,4.4]]:[[-1.08,-.2,.5,.08,0],[-.74,-.06,.62,.09,1.7]])laniere(c,q,x,y,L*h,w,ph)};
/* les bras ±.95 restent entiers : à sa mort, l'un tient le toit du Phare, l'autre rampe */
const CO={'-0.68':[1,.5],'-0.55':[1,.42],'0.3':[2,.46],'0.55':[2,.4]};
/* bras tranché : longueur gardée, bout rond, tranche ouverte, un filet de lumière */
const coupe=u=>{const z=CO[String(u)];return z&&n()>=z[0]?z[1]:0};
/* ---- d'où partent les bras quand la jupe est arrachée (Kevin, 29 décembre 2026) : sous la doublure, une couronne de chair, un muscle bombé par bras ; chaque bras découvert en sort par LB.racine ---- */
const nu=u=>{const k=n();return k>0&&u<-.4||k>1&&u>.58},
 rampe=L=>{const R=L.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));return(v,al=1)=>{const z=cl(v)*(R.length-1),i=Math.min(R.length-2,z|0),f=z-i;return`rgba(${[0,1,2].map(j=>Math.round(lp(R[i][j],R[i+1][j],f))).join()},${al})`}},
 RCH=rampe(['#1d0c20','#4a2140','#6a3e58','#9c6673','#dfb9a8']),RBR=rampe(['#08222e','#124254','#1f666f','#349088','#74d2bd']);
/* p : le bras déjà dessiné, W : sa largeur à la racine */
const col=(c,p,W)=>{const a=Math.atan2(p[5]-p[1],p[4]-p[0]);/* sur un gros bras, le bourrelet ne grossit pas autant que lui */const k=Math.min(1,17/W);c.save();c.translate(p[0],p[1]);c.rotate(a);c.scale(k,1);LB.racine(c,0,0,0,W*.64,(d,al)=>RCH(.5+d*1.5,al),(d,al)=>RBR(.42+d*1.3,al),k<1);c.restore()};
const ourle=(x,m)=>{const z=Math.sqrt(Math.max(0,1-x*x/1.66));let b=0;for(const u of m)b=Math.max(b,1-Math.pow((x-u)/.15,2));return .13+.17*z+.085*Math.sqrt(Math.max(0,b))};
const couronne=(c,q)=>{const k=n();if(!k||q.pli)return;const r=q.r,E=Math.max(.7,Math.min(1.4,r*.014));for(const[x0,x1,m,T]of[[-1.09,-.3,[-.95,-.66,-.4],T1],[1.09,.5,[.95,.7,.45],T3]].slice(0,k)){
  const N=22,bas=(e=0)=>{for(let i=0;i<=N;i++){const x=lp(x0,x1,i/N),b=D(q,x,ourle(x,m)-e);c.lineTo(b[0],b[1])}},f=()=>{c.beginPath();M2(c,q,x1,-.16);L2(c,q,x0*.93,-.16);C2(c,q,x0*1.03,-.1,x0*1.04,.02,x0,ourle(x0,m));bas();c.closePath()},a=D(q,lp(x0,x1,.5),-.14),b=D(q,lp(x0,x1,.5),.36),g=(...L)=>{const G=c.createLinearGradient(a[0],a[1],b[0],b[1]);for(const[u,o]of L)G.addColorStop(u,o);return G};
  c.save();/* rien au-dessus de la déchirure */trou(c,q,T.map(L=>L.map(p=>[p[0],p[1]+.05])));c.clip();c.lineJoin=c.lineCap='round';
  /* le bord : encre, seulement en bas */c.strokeStyle=P.encre;c.lineWidth=E*2;c.beginPath();{const z=D(q,x0,ourle(x0,m));c.moveTo(z[0],z[1])}bas();c.stroke();
  /* elle naît de l'ombre du manteau */f();c.fillStyle=g([0,RCH(.1,0)],[.3,RCH(.2,.9)],[.55,RCH(.4)],[1,RCH(.5)]);c.fill();c.clip();
  /* un muscle par bras : son corps bombé, ses faisceaux tendus vers la racine, le jour en haut à gauche */
  for(const u of m){const o=ourle(u,m),F=(dx,dy,w,v,al)=>{const A=D(q,u*.86+dx,-.1+dy),B=D(q,u+dx-w,.1+dy),C=D(q,u+dx-w*.9,o-.02+dy),G=D(q,u+dx+w*.9,o-.02+dy),H_=D(q,u+dx+w,.1+dy);c.fillStyle=RCH(v,al);c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(B[0],B[1],C[0],C[1]);c.lineTo(G[0],G[1]);c.quadraticCurveTo(H_[0],H_[1],A[0],A[1]);c.fill()};
   F(.02,.02,.17,.14,.8);F(0,0,.14,.46,1);F(-.03,.01,.085,.62,1);F(-.055,.03,.035,.84,.85);
   for(const[d,v]of[[-.1,.3],[.02,.34],[.07,.22],[.11,.16]]){const A=D(q,u*.88+d*.3,0),B=D(q,u+d*1.1,.14),C=D(q,u+d,o);c.strokeStyle=RCH(v,.8);c.lineWidth=r*.014;c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(B[0],B[1],C[0],C[1]);c.stroke()}}
  f();c.fillStyle=g([0,'rgba(6,4,16,.75)'],[.42,'rgba(6,4,16,.25)'],[.7,'rgba(6,4,16,0)']);c.fill();c.restore()}};
/* le bout arraché d'un bras : la peau part en lambeaux qui se retroussent, la chair pend en faisceaux inégaux, le nerf de lumière au milieu ; jamais une tranche nette */
const arrache=(c,x,y,a,R,t,ph)=>{const s=Math.round(ph*10)+3,h=(i,k)=>H(i+s,k);c.save();c.translate(x,y);c.rotate(a);c.lineJoin=c.lineCap='round';
  const eff=(y0,w,L,b,f,e)=>{const x0=-R*.75,m=b*.5+R*.05*Math.sin(t*2.3+y0+ph);c.beginPath();c.moveTo(x0,y0-w);c.bezierCurveTo(x0+R*.6,y0-w,L*.6,y0+m-w*.75,L,y0+b);c.bezierCurveTo(L*.55,y0+m+w*.8,x0+R*.6,y0+w,x0,y0+w);if(e){c.strokeStyle=P.encre;c.lineWidth=Math.max(1.2,R*.13);c.stroke()}c.fillStyle=f;c.fill()};
  /* la chair : du fond vers le devant */const FA=[-.5,.42,-.12,.18].map((y0,i)=>[y0*R,R*(.36-.03*i),R*(.7+.75*h(i,2)),(h(i,3)-.5)*R*.7]);for(const[y0,w,L,b]of FA)eff(y0,w,L,b,P.levreO,1);FA.forEach(([y0,w,L,b],i)=>{eff(y0,w*.86,L*.95,b,i%2?P.levre:P.levreC);eff(y0-w*.35,w*.2,L*.7,b*.8,P.doublV)});
  c.strokeStyle='#8ff5ea';c.lineWidth=R*.13;c.beginPath();c.moveTo(-R*.1,0);c.quadraticCurveTo(R*.5,R*.1,R*.95,R*.22*Math.sin(t*3+ph));c.stroke();
  /* la peau, retroussée vers le dehors */for(const[y0,w,L,b,v]of[[-.72,.3,.55+.5*h(1,5),-.5,P.clair],[.74,.28,.35+.5*h(2,5),.42,P.ombre],[-.2,.24,.12+.25*h(3,5),-.12,P.base],[.34,.22,.05+.2*h(4,5),.1,P.base]])eff(y0*R,w*R,L*R,b*R,v,1);
  /* la peau du bras recouvre leur naissance */c.fillStyle=P.base;c.fillRect(-R*1.05,-R*.6,R*.5,R*1.2);c.restore();
  goutte(c,x+Math.cos(a)*R*1.1,y+Math.sin(a)*R*1.1,t,ph,60,R*.3)};
/* le bras arraché : il s'étrangle un peu avant la déchirure */
const tronc=(c,p,N,w,w1,v,t,ph,decouvert)=>{tentacule(c,p,N,w,w1,{v,pw:.9,racine:.25,vd:decouvert?w:0,ep:u=>1-.16*Math.pow(Math.max(0,(u-.7)/.3),2)+.05*Math.sin(u*17+ph)*u});const a=Math.atan2(p[N*2-1]-p[N*2-5],p[N*2-2]-p[N*2-6]);arrache(c,p[N*2-2],p[N*2-1],a,w1*.45,t,ph);if(decouvert)col(c,p,w)};
const moignon=(c,q,u,L,w,ph,v)=>{const sg=Math.sign(u)||1,p0=D(q,u,.2),N=18,tr=dep()<2?Math.exp(-dep()*2.4)*Math.sin(dep()*30):0,p=pousse(p0[0],p0[1],PI/2-sg*(.15+.75*Math.abs(u)),L*v*q.r,N,x=>sg*.8*Math.sin(x*2.4)+(.4+1.1*x)*Math.sin(q.t*2.1-x*3+ph)+tr*3);tronc(c,p,N,w*q.r,w*q.r*.66,sg,q.t,ph,nu(u))};
const goutte=(c,x,y,t,f,h,s)=>{const u=(t*.5+f*.31)%1,g=u<.4?u/.4:1,yy=y+(u<.4?0:Math.pow((u-.4)/.6,2)*h),A=c.globalAlpha;c.globalAlpha=A*(u>.8?(1-u)/.2:1);c.fillStyle='#4fc4bb';c.beginPath();c.moveTo(x,yy-s*1.8*g);c.quadraticCurveTo(x+s*g,yy+s*.3,x,yy+s*g);c.quadraticCurveTo(x-s*g,yy+s*.3,x,yy-s*1.8*g);c.fill();c.fillStyle='#e6fffa';c.fillRect(x-s*.3,yy-s*.2,s*.35,s*.5);c.globalAlpha=A};
/* la lumière volée s'échappe des plaies et monte : des points fixes de ton, qui s'éloignent */
const fuite=(c,q)=>{const k=n();if(!k||q.pli)return;const A=c.globalAlpha;for(const[x,y,m]of k>1?[[-.85,0,7],[.6,-.95,12]]:[[-.85,0,8]])for(let i=0;i<m;i++){const v=(q.t*.16+H(i,m))%1,b=D(q,x+(H(i,3)-.5)*.6,y+(H(i,7)-.5)*.25),X_=b[0]+Math.sin(v*6+i)*q.r*.13*v,Y_=b[1]-v*q.r*1.25,s=q.r*(.011+.016*H(i,5));c.globalAlpha=A*Math.min(1,v*8)*(1-v)*.95;lueur(c,X_,Y_,s*4.5,P.CY,.5);c.fillStyle='#d8fff8';c.beginPath();c.arc(X_,Y_,s,0,TAU);c.fill()}c.globalAlpha=A};
/* visage : œil gonflé puis fermé ; l'œil emporté avec le dôme n'est plus dessiné */
const oeilN=(i,o)=>{const k=n();if(i===0)return k>1?0:k?o*.42:o;if(i===2&&k>1)return o*.55;return o},sansOeil=i=>i===3&&n()>1;
/* crocs cassés : part gardée */
const CR=[null,{'0.27-1':.36,'0.44-1':.5,'0.611':.4},{'0.27-1':.36,'0.44-1':.3,'0.611':.4,'0.44-0':0,'0.441':.42,'0.76-1':.3,'0.271':.34}];
const croc=(sg,u,l)=>{const k=n();return k?l*(CR[k][u+''+(sg<0?-1:1)]??1):l};
/* ---- posture : elle penche du côté ouvert, s'affaisse sur la tour, respire par à-coups ; ce qu'elle tient descend avec elle ---- */
const PO=[[0,0,0,1],[-.1,-7,9,.985],[.13,5,20,.965]];
/* part : 1 en l'air, 0 posée sur sa cloche (le Glas) */
const med=(m,part)=>{const k=n();if(!k)return;const u=dep(),e=es((u-.25)/1.2),A=PO[k-1],B=PO[k],g=i=>lp(A[i],B[i],e)*part,t=gt,tr=u<2?Math.exp(-u*2.6)*Math.sin(u*24):0,sp=Math.pow(Math.max(0,Math.sin(t*1.05)),12)*Math.sin(t*22)*(k>1?1:.5)*part;
  m.rot=(m.rot||0)+g(0)+.03*Math.sin(t*.9)*part+.06*tr;m.x+=g(1)+sp*1.6;m.y+=g(2)+5*Math.sin(t*1.3)*(k-.4)*.5*part;m.r*=lp(1,lp(A[3],B[3],e),part)*(1+.012*sp)};
/* les pièces qu'elle porte descendent avec elle ; fixe(nom) : celles qui tiennent à la tour */
const pieces=(p,mx,part,fixe)=>{const k=n();if(!k||part<=0)return;const u=dep(),e=es((u-.25)/1.2),t=gt,tr=u<2?Math.exp(-u*2.6)*Math.sin(u*24):0;let i=0;
  for(const m in p){if(fixe(m))continue;i++;const z=p[m],s=z.x<mx?-1:1,bas=(k===1?(s<0?13:4):(s<0?15:24))*(k===1?e:lp(.6,1,e))*part;z.y+=bas+3*Math.sin(t*1.7+i)*part;z.x-=s*bas*.3;z.r=(z.r||0)+(s*.1*(k===1?e:1)+.05*tr*(i%2?1:-1))*part}};
/* hors(c, q) : ne peint plus que ce qui reste du manteau (corps déformé de la mort, fissures) */
const hors=(c,q)=>{for(const T of TR(n())){c.beginPath();c.rect(-q.r*9,-q.r*9,q.r*18,q.r*18);lisse(c,q,T[0]);for(const p of T[1]){const a=D(q,p[0],p[1]);c.lineTo(a[0],a[1])}c.closePath();c.clip('evenodd')}};
/* ---- le choc : lambeaux du manteau, bouts de bras qui se tordent, crocs ---- */
const lamb=(c,s,g,t)=>{const L=[[-1,-.2],[-.72,-.62],[-.2,-.7],[.3,-.86],[.86,-.5],[1,.1],[.66,.34],[.5,.76],[.12,.46],[-.2,.8],[-.5,.4],[-.86,.44]].map(([x,y],i)=>[x*s*(1+.1*H(i,g)),y*s*(.8+.25*H(i,g+2))+2.4*Math.sin(t*9+i*1.3)]),tr=(k,o)=>{c.beginPath();const m=(a,b)=>[(a[0]+b[0])/2*k+o,(a[1]+b[1])/2*k+o],z=m(L[L.length-1],L[0]);c.moveTo(z[0],z[1]);L.forEach((p,i)=>{const w=m(p,L[(i+1)%L.length]);c.quadraticCurveTo(p[0]*k+o,p[1]*k+o,w[0],w[1])});c.closePath()};
  tr(1.08,0);c.fillStyle=P.encre;c.fill();tr(1,0);c.fillStyle=P.levreC;c.fill();c.save();tr(1,0);c.clip();tr(.93,-s*.1);c.fillStyle=P.ombre;c.fill();tr(.88,-s*.14);c.fillStyle=P.base;c.fill();tr(.5,-s*.34);c.fillStyle=P.clair;c.fill();c.fillStyle=P.tacheC;for(const[x,y,q]of[[-.3,-.1,.13],[.25,-.3,.1],[.1,.1,.08]]){c.beginPath();c.ellipse(x*s,y*s,q*s,q*s*.7,.4,0,TAU);c.fill()}c.restore()};
const bout=(c,s,g,t,v)=>{const N=18,p=pousse(-s*.5,0,-.2,s*1.5,N,u=>(2.2+3.4*u)*(g%2?1:-1)+2.6*v*Math.sin(t*9-u*5+g));tentacule(c,p,N,s*.34,1.2,{v:g%2?1:-1,crocs:1});arrache(c,p[0],p[1],PI-.2,s*.155,t,g)};
const dent=(c,s)=>{c.beginPath();c.moveTo(-s,-s*.42);c.quadraticCurveTo(s*.4,-s*.4,s*1.3,s*.25);c.quadraticCurveTo(s*.1,s*.3,-s,s*.4);c.closePath();c.strokeStyle=P.osB;c.lineWidth=2.4;c.stroke();c.fillStyle=P.os;c.fill();c.beginPath();c.moveTo(-s,0);c.lineTo(s*1.3,s*.25);c.lineTo(-s,s*.4);c.fillStyle=P.osO;c.fill()};
const JET=[[['l',-.95,.15,-190,-260,-5,26],['l',-.6,.2,-90,-330,6,17],['b',-.9,.7,-230,-180,4,44],['b',-.6,.8,-120,-240,-5,38],['d',-.1,-.3,-160,-300,11,9],['d',.05,-.2,-60,-360,-12,7]],
 [['l',.5,-1.1,210,-330,5,34],['l',.2,-1.2,-120,-400,-6,20],['l',.9,-.8,260,-220,7,22],['b',.4,.8,90,-230,5,42],['b',1,.7,230,-200,-4,44],['d',-.1,-.3,-190,-280,11,9],['d',.1,-.4,-90,-380,-12,8],['d',.1,-.2,120,-320,10,7]]];
let D0={};
const choc=(c,sol)=>{if(S.phase!==3||S.form!==2)return;const g=950;teinte();(S.woundTs||[]).forEach((a,k)=>{const u=gt-a;if(k>1||u<0||u>4.6)return;const id=k+'|'+a;if(!D0[id]){if(!SF.M)return;D0={[id]:{...SF.M}}}const M=D0[id],A=c.globalAlpha;
  if(u<1)for(let i=0;i<30;i++){const an=H(i,k+3)*TAU,v=120+330*H(i,5),x=M.x+(k?.5:-.8)*M.r+Math.cos(an)*v*u,y=M.y+(k?-.9:0)*M.r+(Math.sin(an)*v-130)*u+.5*g*u*u;if(y>sol)continue;const s=(2+4*H(i,8))*(1-u*.8);c.globalAlpha=A*(1-u);c.fillStyle=['#8ff5ea','#4fc4bb',P.levreC,'#d8fff8'][i%4];c.beginPath();c.ellipse(x,y,s,s*.7,an,0,TAU);c.fill()}
  JET[k].forEach(([ty,ox,oy,vx,vy,w,s],i)=>{const x0=M.x+ox*M.r,y0=M.y+oy*M.r,pl=ty==='l'?s*.35:ty==='b'?s*.2:s*.4,s0=sol+4+(i*7)%16,h=s0-pl-y0,t1=(-vy+Math.sqrt(vy*vy+2*g*Math.max(1,h)))/g,al=1-cl((u-3.6)/.9),mou=ty==='d'?.3:.14,vb=(vy+g*t1)*mou,t2=2*vb/g;let x,y,an,ec=1;
    if(u<t1){x=x0+vx*u;y=y0+vy*u+.5*g*u*u;an=w*u}else{const z=Math.min(u-t1,t2),f=Math.round(w*t1/PI)*PI;x=x0+vx*t1+vx*.25*z;y=s0-pl-(vb*z-.5*g*z*z);an=lp(w*t1,f,es(z/t2));ec=ty==='l'?1-.42*es((u-t1)/.25):1}
    c.save();c.globalAlpha=A*al;if(u>=t1){c.fillStyle='rgba(1,6,12,.5)';c.beginPath();c.ellipse(x,s0+1,s*1.1,4,0,0,TAU);c.fill()}c.translate(x,y+(1-ec)*pl*2);c.scale(1/Math.sqrt(ec),ec);c.rotate(an);if(ty==='l')lamb(c,s,i+k*3,u<t1?gt:t1);else if(ty==='b')bout(c,s,i,gt,Math.max(.12,1-u/2.6));else dent(c,s);c.restore()});c.globalAlpha=A})};
return{n,nu,col,couronne,tronc,hors,med,pieces,manteau,jupeT,pendent,coupe,moignon,fuite,oeilN,sansOeil,croc,choc}})();
function corps(c,x,y,r,t,a,o,Q){teinte();const q={def:Q.def,r,t,pli:Q.pli||0,lum:Q.lum??1},clos=Q.clos||0,grand=r>=44,E=Math.max(.7,Math.min(1.4,r*.014));
  c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(Q.rot||0);
  if(Q.bras)Q.bras(c,0);else if(grand){for(let k=0;k<5;k++)filament(c,q,(k-2)*.42,2.1+(k%3)*.3,k*1.7);for(const[u,L,w,ph]of[[-.95,2.7,.29,0],[.95,2.6,.29,1.4],[-.55,2.5,.27,2.6],[.55,2.55,.27,4]])bras(c,q,u,L*(.5+.5*o),w,ph,o,1)}
  if(q.pli)dessous(c,q);   /* déployée, la jupe et les bras le cachent entièrement */
  /* les bras de devant sortent du dessous, la jupe couvre leur racine */
  const avant=()=>{if(Q.bras)Q.bras(c,1);else if(grand)for(const[u,L,w,ph]of[[-.68,1.75,.2,.7],[.7,1.7,.2,3.1],[-.26,2.05,.21,2.0],[.3,1.95,.21,5.0]])bras(c,q,u,L*(.55+.45*o),w,ph,o,0,.55);else for(const[u,ph]of[[-.6,.7],[-.2,2],[.25,3.1],[.65,5]])bras(c,q,u,1.0,.2,ph,o,0,.5);};
  /* blessée, ils passent après le manteau et la couronne de chair d'où ils sortent ; la jupe, plus bas, couvre les autres racines */const plaie=grand&&!q.pli&&FB.n()>0;if(!plaie)avant();
  /* le manteau */
  
  NV.cale('manteau',c,...(q.def?[-2.5*r,-2.3*r,5*r,3.1*r]:NV.G2&&grand?[-1.85*r,-1.95*r,3.7*r,2.6*r]:q.pli?[-1.62*r,-1.95*r,3.24*r,2.6*r]:[-1.5*r,-1.5*r,3*r,1.96*r]),c=>{const f=()=>{c.beginPath();dome(c,q);C2(c,q,.8,.3,-.8,.3,-1.28,.14);c.closePath()};
  c.lineJoin='round';f();c.fillStyle=P.ombre;c.fill();c.globalCompositeOperation='source-atop';
  c.fillStyle=P.nuit;c.beginPath();M2(c,q,1.0,-1.3);C2(c,q,1.25,-.8,1.18,-.2,.7,.35);L2(c,q,1.7,.4);L2(c,q,1.7,-1.3);c.closePath();c.fill();
  /* la chair fond de la lune vers la nuit, sans marche */if(grand){const g=c.createLinearGradient(-1.1*r,-1.1*r,1.05*r,.25*r);g.addColorStop(0,P.clair);g.addColorStop(.42,P.base);g.addColorStop(.72,P.base);g.addColorStop(1,P.ombre);c.fillStyle=g}else c.fillStyle=P.base;c.beginPath();dome(c,q,.93,-.17,-.02);L2(c,q,.75,.3);L2(c,q,-1.6,.3);c.closePath();c.fill();
  c.fillStyle=P.clair;c.beginPath();M2(c,q,-1.22,.02);C2(c,q,-1.3,-.7,-.85,-1.3,.1,-1.25);C2(c,q,-.05,-1.1,-.4,-1.12,-.62,-.86);C2(c,q,-.95,-.72,-1.05,-.35,-.98,.05);c.closePath();c.fill();
  c.fillStyle=P.vif;c.beginPath();M2(c,q,-1.12,-.35);C2(c,q,-1.05,-.8,-.7,-1.12,-.2,-1.17);C2(c,q,-.6,-1.02,-.88,-.75,-1.12,-.35);c.closePath();c.fill();
  /* longs plis du manteau : en pointe au sommet, ouverts vers la jupe, une arête claire du côté de la lune (comme la robe de la Voix) */
  for(const[u0,v0,u1,l,col,al,ar]of[[-.62,-.98,-1.12,.15,P.vif,.42,0],[-.40,-1.16,-.80,.16,P.ombre,.75,1],[-.16,-1.2,-.52,.13,P.vif,.30,0],[.10,-1.22,.10,.15,P.ombre,.60,1],[.32,-1.18,.52,.13,P.clair,.55,0],[.50,-1.1,.80,.17,P.nuit,.70,1],[.80,-.86,1.12,.11,P.base,.85,1]]){const A=D(q,u0,v0),B=D(q,lp(u0,u1,.75),-.55),E1=D(q,u1,.24),E2=D(q,u1+l,.24),B2=D(q,lp(u0,u1,.75)+l*.5,-.55);c.globalAlpha=al;c.fillStyle=col;c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(B[0],B[1],E1[0],E1[1]);c.lineTo(E2[0],E2[1]);c.quadraticCurveTo(B2[0],B2[1],A[0],A[1]);c.fill();
    if(ar&&grand){c.globalAlpha=.8;c.strokeStyle=u0<.3?P.vif:P.clair;c.lineWidth=Math.max(.7,r*.011);c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(B[0],B[1],E1[0],E1[1]);c.stroke()}}c.globalAlpha=1;
  /* taches de peau */
  if(grand)for(const g of[true,false])for(const h of[0,1]){c.fillStyle=h?(g?P.tacheC:P.ombre):g?P.tache:P.nuit;c.beginPath();for(const[u,v,s]of[[-.12,-1.04,.07],[.14,-1.0,.05],[.93,-.5,.055],[-.96,-.62,.055],[.9,-.1,.06],[-.78,-.08,.06],[-.55,-.02,.04]]){if(u<.35!==g)continue;const p=D(q,u,v),x=p[0]-(h?s*r*.15:0),y=p[1]-(h?s*r*.1:0),a=s*r*(h?.6:1.15),b=s*r*(h?.4:.85);c.moveTo(x+a*Math.cos(u*.6),y+a*Math.sin(u*.6));c.ellipse(x,y,a,b,u*.6,0,TAU)}c.fill()}
  /* ombre de la gueule et bourrelet du bord */
  c.fillStyle='rgba(12,20,44,.42)';c.beginPath();{const p=D(q,.09,-.28);c.ellipse(p[0],p[1],r*.62*lp(1,.6,q.pli),r*.52,0,0,TAU)}c.fill();c.globalCompositeOperation='destination-over';f();c.strokeStyle=P.encre;c.lineWidth=E*2;c.stroke();if(grand){c.globalCompositeOperation='source-over';FB.manteau(c,q)}});if(plaie){FB.couronne(c,q);avant()}if(grand)FB.pendent(c,q);c.lineCap='round';
  c.strokeStyle=P.lis;c.lineWidth=Math.max(1,r*.02);c.beginPath();const fn=grand?FB.n():0;for(let i=fn?4:2;i<=(fn>1?13:15);i++){const p=D(q,DO[i][0]*.982,DO[i][1]*.982);i===(fn?4:2)?c.moveTo(p[0],p[1]):c.lineTo(p[0],p[1])}c.stroke();
  if(grand&&!q.def&&COR&&COR.r===r){const J=jupeCalque(c,COR),z=J.z;c.drawImage(J,-J.ox/z,-J.oy/z,J.width/z,J.height/z)}else if(grand&&q.def&&FB.n()){c.save();FB.hors(c,q);jupeFace(c,q);c.restore()}else jupeFace(c,q);
  /* le visage */
  const vx=Q.vise?Q.vise[0]+.06*Math.sin(t*2.1):-.72+.18*Math.sin(t*.7),vy=Q.vise?Q.vise[1]:.5;for(const[i,u,v,s,an]of[[0,-.9,-.46,.155,-.5],[1,.8,-.48,.165,.5],[2,-.5,-.94,.105,-.32],[3,.42,-.95,.11,.3]]){if(grand&&FB.sansOeil(i))continue;const p=D(q,u,v);if(grand)lueur(c,p[0],p[1],s*r*2.2,P.CY,.28*q.lum);if(Q.yeux){c.save();c.translate(p[0],p[1]);c.scale(1,Q.ys);c.translate(-p[0],-p[1]);oeil(c,p[0],p[1],s*r,an,FB.oeilN(i,Q.yeux[i]),u>0?vx*.8:vx,vy,u);c.restore()}else oeil(c,p[0],p[1],s*r,an,grand?FB.oeilN(i,regard(t,i)):regard(t,i),u>0?vx*.8:vx,vy,u)}if(grand)FB.fuite(c,q);
  if(Q.sur){c.save();if(FB.n())FB.hors(c,q);Q.sur(c,q);c.restore()}c.save();if(Q.face)c.transform(...Q.face);else c.scale(lp(1,.62,q.pli),lp(1,1.2,q.pli));c.translate(.045*r*Math.sin(t*1.25-.9)*.7,0);if(NV.G2&&grand){const g=NV.G2;c.transform(1-.4*g.et,0,-g.pen,1+g.et,g.pen*.10*r,0)}if(!(grand&&RPR.bouche(c,r,o,clos,q.lum,t,gueule)))gueule(c,r,o,clos,q.lum,t);c.restore();c.restore()}
let COR=null;NV.jupe=c=>{if(COR&&!COR.Q.clos)recouvre(c,COR.x,COR.r)};
NV.corps=(c,x,y,r,t,a=1,o=1,Q={})=>{RPR.m0=c.getTransform();if(a<=0||r<2)return;SF.M=r>=60?{x,y,r}:null;COR=r>=60?{t,Q,x,y,r}:COR;corps(c,x,y,r,t,a,o,Q)};
NV.gouffre=(c,t,r,a,M,jour)=>{const R=r*1.45;c.save();c.globalAlpha*=cl(a);c.translate(M[0],M[1]+.34*R);gueule(c,R,cl(a),0,1,t,jour);c.restore()};
/* racine d'un bras qui part de la jupe arrachée : sur la couronne de chair, là où le corps l'a emmenée */
const decouvert=x=>!!COR&&!COR.Q.pli&&!!SF.M&&FB.nu((x-SF.M.x)/SF.M.r),ancre=(x,y)=>{if(!decouvert(x)||COR.Q.def)return null;const Q=COR,u=Math.max(-.92,Math.min(.92,(x-Q.x)/Q.r)),p=D({r:Q.r,t:Q.t,pli:0},u,.2),a=Q.Q.rot||0;return[Q.x+p[0]*Math.cos(a)-p[1]*Math.sin(a),Q.y+p[0]*Math.sin(a)+p[1]*Math.cos(a)]};
/* bras d'attaque ou de liaison donné par quatre points : la racine sort de dessous la jupe, qui la recouvre */
NV.tent=(c,p,w,al=1,crocs=0,fin=.12,tour=false,curl=0)=>{if(al<=0||w<=.5)return;const M=SF.M;let col=null;
  if(M&&COR){const dx=p[0][0]-M.x,dy=p[0][1]-M.y;if(Math.abs(dx)<1.4*M.r&&dy>-1.3*M.r&&dy<.5*M.r){const sg=p.cote??((Math.abs(p[1][0]-M.x)>4?Math.sign(p[1][0]-M.x):Math.sign(dx))||1),nx=M.x+sg*Math.min(1.02*M.r,Math.abs(dx)*.4+.55*M.r),ny=M.y+.2*M.r,ox=nx-p[0][0],oy=ny-p[0][1];p=[[nx,ny],[p[1][0]+ox*.6,p[1][1]+oy*.6+.25*M.r],[p[2][0]+ox*.2,p[2][1]+oy*.2],p[3]];col=nx;p[0]=ancre(nx,ny)||p[0]}}
  const L=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])+Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1])+Math.hypot(p[3][0]-p[2][0],p[3][1]-p[2][1]),mince=w<9,/* les bras minces de l'entrée, jusqu'à seize à la fois : moins de points, sans ventouses */n=Math.max(8,mince?Math.min(18,Math.round(L/18)):Math.min(36,Math.round(L/9))),q=courbe(p,n,Math.min(9,L*.035),8,rt*5);
  tentacule(c,q,n,w*1.05,Math.max(1,w*fin*(fin<.2?.45:1)),{al,crocs,sansVent:mince,v:p[3][0]<p[0][0]?-1:1,pw:1.15,racine:col!=null?.25:0,vd:col!=null&&decouvert(col)?w*1.05:0});if(col!=null&&decouvert(col)&&al>.5)FB.col(c,q,w*1.05);
  if(col!=null)recouvre(c,col,w)};
/* la jupe de devant est dessinée une seule fois par image dans son calque ; le corps et chaque bras qui en sort la reposent */
const jupeToile=NV.memo(()=>NV.toile(8,8));
function jupeCalque(c,Q){const k=FB.n()+'|'+Q.t+'|'+Q.r+'|'+(Q.Q.pli||0)+'|'+(Q.Q.lum??1)+'|'+P.base,z=Math.min(3,Math.max(1,Math.hypot(c.getTransform().a,c.getTransform().b))),w=2.9*Q.r,h=.95*Q.r,W=Math.ceil(w*z),H=Math.ceil(h*z);
  const JC_=jupeToile();if(JC_.k!==k+z){JC_.k=k+z;const x=JC_.getContext('2d');if(JC_.width<W||JC_.height<H||JC_.width>W*1.6){JC_.width=Math.ceil(W*1.08);JC_.height=Math.ceil(H*1.08)}else{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,JC_.width,JC_.height)}JC_.z=z;x.setTransform(z,0,0,z,W/2,.3*Q.r*z);JC_.ox=W/2;JC_.oy=.3*Q.r*z;{const q={r:Q.r,t:Q.t,pli:Q.Q.pli||0,lum:Q.Q.lum??1};jupeFace(x,q);x.globalAlpha=1;FB.jupeT(x,q)}}return JC_}
const recouvre=(c,x,w)=>{const Q=COR,J=jupeCalque(c,Q),z=J.z;c.save();c.translate(Q.x,Q.y);c.rotate(Q.Q.rot||0);const x0=Math.max(0,(x-Q.x-w*1.5)*z+J.ox),y0=Math.max(0,-.1*Q.r*z+J.oy),W=Math.min(J.width-x0,w*3*z),H=Math.min(J.height-y0,.7*Q.r*z);if(W>0&&H>0)c.drawImage(J,x0,y0,W,H,(x0-J.ox)/z,(y0-J.oy)/z,W/z,H/z);c.restore()};
/* liaison : le bras vient de sous le manteau, passe derrière la pièce, fait deux tours devant et laisse pendre sa pointe */
const GROS={brasLH:21,brasLB:15,brasRH:22,yL:10,yR:10,ancre:26,epL:34,epR:34,cage:40,tete:38,veilleuse:12,rR1:24,rR2:22},COLL={epL:-30,epR:-30,tete:-34,veilleuse:-12},PETIT=new Set(['cape']),LEGER=new Set(['brasLH','brasLB','brasRH','yL','yR']),hash=n=>{let h=0;for(let i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%997;return h/97};
NV.lien=(c,n,q,med,tentA,ph,t)=>{if(!q||tentA<=0||(n==='tete'&&q.z===-2)||(ph===1&&PETIT.has(n)))return;const r=med.r||80,s=r/80,g=Math.max(q.sx||1,q.sy||1),pr=(GROS[n]||16)*g,h=hash(n),al=cl(tentA*1.25),dc=COLL[n]||0,ca=Math.cos(q.r||0),sa=Math.sin(q.r||0),DX=n==='brasLB'?-21:0,DY=n==='brasLB'?-22:dc,A=[q.x+(DX*ca-DY*sa)*(q.sy||1),q.y+(DX*sa+DY*ca)*(q.sy||1)];
  const side=A[0]<med.x?-1:1,dx=A[0]-med.x,dy=A[1]-med.y,big=pr>=19,R=[med.x+side*Math.min(1.0,.35+Math.abs(dx)/r*.42)*r,med.y+r*.2],W=(big?.19:.12)*r,nu=decouvert(R[0]),axe=COLL[n]?(q.r||0):Math.atan2(A[1]-R[1],A[0]-R[0])+PI/2,crx=pr*(COLL[n]?.62:.8),cry=pr*.26,ex=Math.cos(axe),ey=Math.sin(axe),E=(a,o)=>[A[0]+Math.cos(a)*crx*ex-(Math.sin(a)*cry+o)*ey,A[1]+Math.cos(a)*crx*ey+(Math.sin(a)*cry+o)*ex];
  const a0=side<0?0:PI,ew=W*.62,serre=1+.07*Math.sin(t*1.9+h),d=side<0?1:-1;
  const bande=(from,to,o0,o1,w0,w1,n_=12)=>{const p=tampon();for(let i=0;i<n_;i++){const u=i/(n_-1),e=E(lp(from,to,u),lp(o0,o1,u));p[i*2]=e[0];p[i*2+1]=e[1]}tentacule(c,p,n_,w0*serre,w1*serre,{al,sansVent:1})};
  if(ph===0){const Rn=ancre(R[0],R[1]);if(Rn){R[0]=Rn[0];R[1]=Rn[1]}const S0=E(a0,0),wob=Math.sin(t*1.3+h)*12*s,m=[(R[0]+S0[0])/2+side*34*s,Math.max(R[1],S0[1])+(dy>0?20:4)*s+wob];
    const p=courbe([R,[R[0]+side*46*s,R[1]+66*s+wob*.5],m,S0],30,7*s,7,t*2.2+h);if(NV.lienP)NV.lienP[n]=[Float32Array.from(p.subarray(0,60)),W,ew,side];tentacule(c,p,30,W,ew,{al,v:side,racine:.3,vd:nu?W:0});if(nu&&al>.5)FB.col(c,p,W);if(COR&&!NV.sansJupe)recouvre(c,R[0],W);
    if(!PETIT.has(n)&&!LEGER.has(n))bande(a0,a0-d*PI,0,ew*.5,ew,ew)}
  else{if(!LEGER.has(n))bande(a0+d*.12,a0+d*(PI+.12),0,ew*.6,ew,ew*.92);bande(a0+d*.12,a0+d*(PI*.86),ew*1.0,ew*1.5,ew*.88,ew*.74);const P0=E(a0+d*PI*.86,ew*1.5),P1=E(a0+d*PI*.8,ew*1.45),an=Math.atan2(P0[1]-P1[1],P0[0]-P1[0]);
    const tip=pousse(P0[0],P0[1],an,46*s*(big?1:.6),14,u=>d*(1.4+5.5*u*u)+.9*Math.sin(t*2-u*4+h));tentacule(c,tip,14,ew*.74,1.4,{al,v:-d})}};
NV.gueule=gueule;
/* coup reçu, forme II : le manteau se contracte et la gueule se serre ; chaque pièce tenue tire sur son bras, à son tour. Le socle ne bouge pas */
})();
