/* ---------- la gardienne : la femme que la Voix était, telle que l'eau la montre (entrée et défaite) ----------
   La petite fille du rempart (site/src/js/09-cour-fillette.js), adulte : même violet, même capuche en pointe, mêmes plis et mantelet, mêmes tresses à ruban, même glace dans l'œil. Rien ne le dit.
   Pieds à l'origine, y vers le haut négatif, tournée vers la gauche. o : tend 0 à 1 (de la main sur le cœur à la main tendue sans force), tete, ouvre (paupières), t.
   Elle est triste, toujours : buste et tête penchés, épaules tombantes, paupières lourdes, flamme faible. pleure 0 à 1 : les deux mains sur le visage ; larme 0 à 1 : ses larmes, de la couleur de celles de la Voix ; sol : sa lanterne est posée près d'elle. */
const GARD=(()=>{const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,cl=v=>v<0?0:v>1?1:v,lp=(a,b,k)=>a+(b-a)*k,f=n=>n.toFixed(2),ezz=v=>cl((v-.85)/.15);
const R={vio:['#120a26','#25174a','#432d78','#6446a4','#8f70cb','#c6acf2','#f3eaff'],lin:['#3a2f45','#6b5b6c','#a1909a','#d0c0c0','#f0e4da','#fff8ee'],
  peau:['#4a2632','#8a5251','#c98a76','#eab595','#fbd9b8','#fff0da'],poil:['#170b10','#2f1719','#532a24','#854a34','#bd7a50','#f0bd86'],cuivre:['#2a130c','#5e3018','#9c5a2a','#d08a48','#f6c98a']};
const T=(r,v,a)=>LB.vol.css(LB.vol.ramp(R[r],cl(v)),a),P=d=>typeof d==='string'?new Path2D(d):d,LUM='rgba(186,255,238,.8)';
const tr=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(P(p))};
/* pièce peinte : ton, ombre à gauche et dessous, clarté et liseré du côté de sa lanterne (à droite) */
function piece(c,d,r,v,e,sur,mat){const p=P(d),z=(x,y,col)=>{const q=new Path2D();q.rect(-200,-260,400,400);q.addPath(p,new DOMMatrix().translate(x,y));c.fillStyle=col;c.fill(q,'evenodd')};
  c.fillStyle=T(r,v);c.fill(p);c.save();c.clip(p);z(e*1.1,-e*.7,T(r,v-.16));z(-e,e*.5,T(r,v+.13));if(sur)sur();if(!mat)z(-.9,.4,LUM);c.restore()}
const membre=(A,B,a,b)=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,n=[-(B[1]-A[1])/l,(B[0]-A[0])/l],q=(p,k)=>f(p[0]+n[0]*k)+' '+f(p[1]+n[1]*k);return'M'+q(A,a)+'L'+q(B,b)+'A'+f(b)+' '+f(b)+' 0 0 0 '+q(B,-b)+'L'+q(A,-a)+'A'+f(a)+' '+f(a)+' 0 0 0 '+q(A,a)+'Z'};
/* main fine, poignet à l'origine, x vers les doigts ; pli 0 ouverte, 1 fermée ; s : côté du pouce */
function main(c,x,y,a,s,pli){c.save();c.translate(x,y);c.rotate(a);c.lineCap='round';c.lineJoin='round';
  if(pli>1){/* poing refermé sur l'anse : quatre doigts en travers, le pouce par-dessus */c.fillStyle=T('peau',.34);c.beginPath();c.ellipse(4.600,0,5.800,4.500,0,0,TAU);c.fill();c.fillStyle=T('peau',.6);c.beginPath();c.ellipse(4.400,-.3,5.200,3.900,0,0,TAU);c.fill();for(let i=0;i<4;i++)for(const[W,V]of[[2.300,.36],[1.700,.76-.04*i]])tr(c,'M'+f(2.200+i*2)+' -3.200Q'+f(3+i*2)+' 0 '+f(2+i*2)+' 2.800',T('peau',V),W);tr(c,'M.6 '+f(-3*s)+'Q3 '+f(-4.200*s)+' 5.600 '+f(-3*s),T('peau',.82),1.900);c.restore();return}
  const doigt=(px,py,b,l,w,v)=>{const x1=px+cos(b)*l*.55,y1=py+sin(b)*l*.55,b2=b+s*1.7*pli,x2=x1+cos(b2)*l*.5,y2=y1+sin(b2)*l*.5;for(const[W,V]of[[w+.7,v-.42],[w,v]]){c.strokeStyle=T('peau',V);c.lineWidth=W;c.beginPath();c.moveTo(px,py);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke()}};
  c.fillStyle=T('peau',.34);c.fill(P('M-2 -2.4L5.6 -3.4Q7.4 0 5.6 3.4L-2 2.4Z'));for(let i=0;i<4;i++)doigt(5.4,(i-1.5)*1.75,(i-1.5)*.13,[7,8.4,8.6,7][s>0?3-i:i],1.75,.72-.03*i);
  c.fillStyle=T('peau',.72);c.fill(P('M-2 -2L5.4 -2.9Q6.8 0 5.4 2.9L-2 2Z'));doigt(1.4,s*2,s*.75,6.4,1.8,.8);c.restore()}
/* bras (seul : l'avant-bras et la main) : manche large qui s'évase, revers de lin, avant-bras et main */
function bras(c,S,E,H,a,s,pli,v,t,seul){const l=Math.hypot(H[0]-E[0],H[1]-E[1])||1,u=[(H[0]-E[0])/l,(H[1]-E[1])/l],n=u[0]<0?[-u[1],u[0]]:[u[1],-u[0]],q=(k,w)=>[E[0]+u[0]*l*k+n[0]*w,E[1]+u[1]*l*k+n[1]*w],p=X=>f(X[0])+' '+f(X[1]);
    /* n : le dessus du bras ; la manche s'évase et pend de l'autre côté, vers le bas */
  const y=1.2*sin(t*1.4),k=Math.abs(u[0]),b1=q(.78,6-1.2*k),b2=q(.70,-6-k);b2[1]+=(9*k+y)*Math.min(1,k*3);
  c.fillStyle=T('vio',.05);c.fill(P('M'+p(b1)+'Q'+p(q(.98,-2))+' '+p(b2)+'L'+p(q(.4,0))+'Z'));
  piece(c,membre(q(.6,0),q(.98,0),3.1,2.4),'peau',.6,1.2);main(c,H[0],H[1],a,s,pli);
  /* le haut et l'avant-bras se peignent ensemble, ton par ton : aucun disque au coude */
  const vers=(X,o)=>{const x=q(.45,0),d=Math.hypot(X[0]-x[0],X[1]-x[1])||1;return[X[0]+(x[0]-X[0])/d*o+o*.35,X[1]+(x[1]-X[1])/d*o-o*.4]};
  for(const[o,V]of[[0,v-.16],[1.700,v],[4.300,v+.1]]){c.fillStyle=T('vio',V);const g=[o*.35,-o*.4],A=X=>[X[0]+g[0],X[1]+g[1]];if(!seul)c.fill(P(membre(A(S),A(E),7.800-o,6.600-o)));
    c.fill(P('M'+p(A(q(0,6.400-o)))+'L'+p(o?vers(b1,o):b1)+'Q'+p(q(.62,-1))+' '+p(o?vers(b2,o):b2)+'L'+p(A(q(0,o-6.400)))+'A'+f(6.400-o)+' '+f(6.400-o)+' 0 0 '+(u[0]<0?1:0)+' '+p(A(q(0,6.400-o)))+'Z'))}
  tr(c,'M'+p(q(.10,-3.500))+'Q'+p(q(.26,-1))+' '+p(q(.30,2.500)),T('vio',v-.2,.55),1.100);tr(c,'M'+p(q(.30,-4))+'Q'+p(q(.5,-3))+' '+f(lp(b1[0],b2[0],.7))+' '+f(lp(b1[1],b2[1],.7)-1.500),T('vio',v-.2,.5),1.200);
  tr(c,'M'+p(b1)+'Q'+p(q(.62,-1))+' '+p(b2),T('lin',.78),1.700)}
/* longue tresse : trois brins, ruban violet au bout */
function tresse(c,x,y,n,a,v){let X=x,Y=y;const Q=[];for(let i=0;i<=n;i++){Q.push([X,Y]);const b=a*(.3+i/n);X+=sin(b)*4;Y+=cos(b)*4}const[ex,ey]=Q[n];
  piece(c,'M'+f(ex-1.6)+' '+f(ey)+'Q'+f(ex-3)+' '+f(ey+6)+' '+f(ex)+' '+f(ey+11)+'Q'+f(ex+3)+' '+f(ey+6)+' '+f(ex+1.6)+' '+f(ey)+'Z','poil',v,1);
  for(let i=n-1;i>=0;i--){const p=Q[i],q=Q[i+1],w=(3.5-.07*i)*Math.min(1,.62+.13*i);c.save();c.translate((p[0]+q[0])/2,(p[1]+q[1])/2);c.rotate(Math.PI/2+(i%2?.55:-.55)-a*.6);for(const[A,B,V,d]of[[3.7,w,-.26,0],[3,w*.74,0,-.2],[1.9,w*.2,.28,-w*.4]]){c.fillStyle=T('poil',v+V);c.beginPath();c.ellipse(0,d,A,B,0,0,TAU);c.fill()}c.restore()}
  tr(c,'M'+f(ex-2.6)+' '+f(ey)+'L'+f(ex+2.6)+' '+f(ey+.2),T('vio',.84),2.4);tr(c,'M'+f(ex-1)+' '+f(ey+.6)+'l-2.6 5.4M'+f(ex+1)+' '+f(ey+.6)+'l2.4 5.8',T('vio',.72),1.2)}
/* la tête, base du cou à l'origine : ovale allongé, pommettes, regard baissé ; la capuche est enfin à sa taille, la pointe se tient droite */
function tete(c,o){
  piece(c,'M-15 3C-20 -10 -19 -28 -11 -39Q-5 -51 5 -57.500Q14 -62 21 -51.500Q15 -53.500 14 -47Q14.500 -39 16.500 -32Q21 -14 16 2Q6 10 -4 8Q-11 7 -15 3Z','vio',.5,3,()=>{c.fillStyle=T('vio',.28,.7);c.fill(P('M9 -56Q12 -30 8 4Q17 -10 15 -32Q12 -42 13 -50Z'));tr(c,'M-9 -38Q-3 -49 7 -55',T('vio',.76,.7),1.2)});
  const O='M-14 -1C-16.500 -13 -15 -27 -8 -33C-1 -37 7 -32 8.500 -22C9.500 -11 7 0 1 4C-5 6.500 -12 5 -14 -1Z';c.fillStyle=T('vio',.05);c.fill(P(O));c.save();c.clip(P(O));
  c.fillStyle=T('poil',.22);c.beginPath();c.ellipse(-3,-17,11,16,0,0,TAU);c.fill();
  piece(c,'M-6.500 -6L1.500 -6Q1.500 3 5 8H-9Q-6 3 -6.500 -6Z','peau',.46,1);
  piece(c,'M-11.600 -19Q-12.300 -12.500 -10.300 -8.200Q-8 -3.400 -5.300 -2.900Q-2 -3 1.300 -7.600Q4.300 -12 4 -19.500Q2.500 -28 -4 -28Q-10.600 -27 -11.600 -19Z','peau',.74,1.7,()=>{c.fillStyle=T('peau',.3,.35);c.fill(P('M-13 -30H6V-22Q-4 -24.500 -13 -20.500Z'))});
  /* le visage penche : paupières lourdes, sourcils levés au milieu, coins de la bouche qui tombent */
  const ou=cl(o.ouvre),la=cl(o.larme||0);c.save();c.translate(-.4,1.300);for(const[x,w]of[[-8.100,.9],[-.7,1]]){const d=x<-4?-1:1,h=-15.800-1.700+3.200*(1-.62*ou);
    c.save();c.beginPath();c.ellipse(x,-15.600,2.200*w,1.750,0,0,TAU);c.fillStyle='#fff6ee';c.fill();c.clip();for(const[r,z,col]of[[1.350,.8,'#24446a'],[.95,1.100,'#79c9e6'],[.6,.8,'#120a1c']]){c.beginPath();c.arc(x-.4,-15.500+z,r,0,TAU);c.fillStyle=col;c.fill()}
    c.fillStyle=T('peau',.6);c.fill(P('M'+f(x-4)+' -20H'+f(x+4)+'L'+f(x+4)+' '+f(h+d*.7)+'L'+f(x-4)+' '+f(h-d*.7)+'Z'));c.restore();
    tr(c,'M'+f(x-d*2.200*w)+' '+f(h-.1)+'Q'+f(x)+' '+f(h+.1)+' '+f(x+d*2.500*w)+' '+f(h+1.200),T('poil',.03),1.150);
    tr(c,'M'+f(x-d*2.300)+' -21.300Q'+f(x-d*.3)+' -20.900 '+f(x+d*2.700)+' -18.300',T('poil',.2),1.150);
    if(la>0){c.save();c.globalAlpha*=la;tr(c,'M'+f(x+d*.6)+' -13.700Q'+f(x+d*1.300)+' -10.500 '+f(x+d*.3)+' -6.500','#7fe6d8',1.700);tr(c,'M'+f(x+d*.6)+' -13.400Q'+f(x+d*1.300)+' -10.500 '+f(x+d*.3)+' -7','#f4fffc',.7);c.restore()}}
  tr(c,'M-5.300 -15.500Q-6.500 -12.500 -6.700 -11.300Q-5.900 -10.500 -4.800 -10.900',T('peau',.32),.85);
  tr(c,'M-7.500 -6.100Q-5.300 -8.300 -2.800 -6.300',T('peau',.08),1.050);tr(c,'M-6.100 -5.700Q-5.200 -6.100 -4.200 -5.700','rgba(176,74,84,.7)',1.100);c.restore();
  /* les cheveux partagés sur le front, comme petite, mais longs */c.fillStyle=T('poil',.2);c.fill(P('M-14 -12Q-14 -30 -4.500 -31Q7 -31 7.500 -8L5 -7Q5.500 -17 2.500 -22Q-.5 -25.500 -4.500 -26.500Q-9.500 -24 -11 -19.500Q-11.500 -15 -12 -11Z'));
  for(const[d,v,w]of[['M-4.500 -29.500Q-10.500 -26.500 -12.200 -18',.46,2],['M-3.500 -29.500Q3 -26.500 4.800 -18',.5,2.100],['M-3 -30Q5 -28 6.200 -14',.38,1.700],['M-5 -30Q-9 -28 -11 -23',.78,.7],['M-2.500 -29.300Q3 -27 4.700 -21',.82,.8]])tr(c,d,T('poil',v),w);
  c.restore();tr(c,O,T('vio',.2),2.400);tr(c,O,T('vio',.74),1.400)}
/* sa lanterne de Veilleuse : cuivre, flamme turquoise. Accroche à l'origine */
function lanterne(c,t,sol){const a=sol?0:.05*sin(t*1.3);c.save();c.rotate(a);VO.gl(c,0,24,30,'90,232,212',.2);tr(c,'M-5 12Q-6 1 0 0Q6 1 5 12',T('cuivre',.5),1.7);
  c.fillStyle='rgba(30,110,112,.9)';c.fill(P('M-7 15H7L8.500 34H-8.500Z'));const y=.6*sin(t*7)+.4*sin(t*17);c.fillStyle='#4fc9b8';c.fill(P('M0 '+f(23.500-y)+'Q3.400 28 2.300 31Q0 33.300 -2.300 31Q-3.400 28 0 '+f(23.500-y)+'Z'));c.fillStyle='#c9fff2';c.fill(P('M0 '+f(27-y)+'Q1.500 29.500 1 31Q0 32 -1 31Q-1.500 29.500 0 '+f(27-y)+'Z'));
  for(const d of['M-7 15L-8.500 34','M7 15L8.500 34','M0 34V32'])tr(c,d,T('cuivre',.42),1.5);piece(c,'M-9 15L-4 9.500H4L9 15Z','cuivre',.55,1.4);piece(c,'M-10 34H10L8.500 38.500H-8.500Z','cuivre',.5,1.4);c.restore()}
/* une larme qui tombe, de la forme et de la couleur de celles de la Voix */
function goutte(c,x,y,l,k){c.save();c.globalAlpha*=k;VO.gl(c,x,y,6,'120,240,226',.28);c.fillStyle='#9ff3e6';c.fill(P('M'+f(x)+' '+f(y-l)+'Q'+f(x+2.900)+' '+f(y-1)+' '+f(x)+' '+f(y+2.700)+'Q'+f(x-2.900)+' '+f(y-1)+' '+f(x)+' '+f(y-l)+'Z'));c.fillStyle='#f4fffc';c.beginPath();c.ellipse(x-.3,y,.9,1.600,0,0,TAU);c.fill();c.restore()}
function dessine(c,x,y,sx,s,o){const t=o.t,w=sin(t*1.1),e=o.tend,p=cl(o.pleure||0),la=cl(o.larme||0),tb=p*(.7*sin(t*31)+.5*sin(t*47)),BU=-.085-.035*p,TX=-3.500,TY=-140;c.save();c.translate(x,y);c.scale(sx*s,s);
  const r=(o.tete||0)-.05*p,K=(x,y)=>[TX+x*cos(r)-y*sin(r),TY+x*sin(r)+y*cos(r)];
  if(o.sol){c.save();c.translate(45,-39);lanterne(c,t,1);c.restore()}   /* posée dans l'eau près d'elle : ses deux mains sont libres */
  /* robe : dix plis partis de la taille, ourlet entier */
  const N=9,L=[];for(let i=0;i<=N;i++){const u=i/N,z=w*2.2*sin(u*5+1);L.push([lp(-10,12,u),-101+1.5*sin(Math.PI*u),lp(-19,21,u),-52,lp(-35,40,u)+z,-1.5+5*sin(Math.PI*u)+(i%2?-2.500:1)])}
  const g=q=>'C'+f(lp(q[0],q[2],.45))+' '+f(q[1]+18)+' '+f(q[2])+' '+f(q[3]-6)+' '+f(q[4])+' '+f(q[5]),b=q=>'C'+f(q[2])+' '+f(q[3]-6)+' '+f(lp(q[0],q[2],.45))+' '+f(q[1]+18)+' '+f(q[0])+' '+f(q[1]);
  for(let i=0;i<N;i++){const p=L[i],q=L[i+1],m=k=>p.map((v,j)=>lp(v,q[j],k)),z=(A,B,v)=>{c.fillStyle=T('vio',v);c.fill(P('M'+f(A[0])+' '+f(A[1])+g(A)+'L'+f(B[4])+' '+f(B[5])+b(B)+'Z'))},v=.27+.2*i/N;z(m(-.02),m(1.02),v-.12);z(m(.2),m(1),v+.06);z(m(.55),m(.96),v+.19)}
  tr(c,'M'+L.map(q=>f(q[4])+' '+f(q[5]-1.500)).join('L'),T('lin',.7,.9),1.7);tr(c,'M'+f(L[N][0])+' '+f(L[N][1])+g(L[N]),LUM,1.100);
  /* tout le buste se penche depuis la taille, les épaules tremblent quand elle pleure */c.save();c.translate(0,-100);c.rotate(BU);c.translate(tb*.5,100+tb*.3);
  const S2=[12,-129],m2=(a,b)=>[lp(a[0],b[0],p),lp(a[1],b[1],p)],kd=K(.8,-4.500),kg=K(-9.300,-4),E2=m2(o.sol?[20,-105]:[21,-104],[27,-112]),H2=m2(o.sol?[19+.4*w,-78]:[27+.6*w,-79],kd),loin=z=>bras(c,S2,E2,H2,lp(o.sol?1.700:1.420,-1.700,p),-1,p>.02?lp(.5,.08,p):o.sol?.5:2,.4,t,z);
  if(!o.sol){c.save();c.translate(H2[0]+.8,H2[1]+4);c.rotate(-BU);lanterne(c,t);c.restore()}loin();
  piece(c,'M-12 -134Q0 -143 13 -133Q15 -117 12 -100Q1 -95 -10 -100Q-14 -117 -12 -134Z','vio',.44,2.600,()=>{for(const d of['M-6 -136Q-8 -118 -5 -98','M2 -137Q1 -118 2 -97','M9 -136Q11 -118 8 -99'])tr(c,d,T('vio',.16,.5),1.300)});
  tr(c,'M-10.500 -102Q1 -97 10.800 -101.500',T('vio',.08),4.400);tr(c,'M-10.500 -102.500Q1 -97.500 11 -102',T('lin',.66),2.700);tr(c,'M1 -99Q-1 -84 -2 -72M3 -99Q5 -86 4 -76',T('lin',.6),1.700);
  const S1=[-11,-129],E=m2([lp(-27,-40,e),lp(-103,-108,e)-5*sin(Math.PI*e)],[-31,-111]),H=m2([lp(0,-66,e)-14*sin(Math.PI*e),lp(-116,-113,e)+26*sin(Math.PI*e)],kg),a=lp(lp(-.5,2.863,e),-1.780,p),pr=z=>bras(c,S1,E,H,a,1,lp(lp(.3,.38,e),.08,p),.5,t,z);pr();
  /* mantelet : les pointes de la Voix, entières */const m='M-6 -146Q-14 -140 -20 -120L-14.500 -125L-10 -115L-3.500 -124L2.500 -114L9 -123L14.500 -115L20 -121Q16 -140 8 -146Q1 -149 -6 -146Z';c.save();c.translate(-.8,2.600);c.fillStyle=T('vio',.02,.5);c.fill(P(m));c.restore();
  piece(c,m,'vio',.6,2.800,()=>{for(const d of['M-8 -146Q-14 -138 -15 -129','M-3 -146Q-5 -136 -3.500 -127','M6 -146Q10 -136 9 -126'])tr(c,d,T('vio',.28,.85),1.300);tr(c,'M-20 -120L-14.500 -125L-10 -115L-3.500 -124L2.500 -114L9 -123L14.500 -115L20 -121',T('vio',.9),1.700)});
  c.save();c.translate(TX,TY);c.rotate(r);tete(c,o);c.restore();
  /* les tresses partent des cheveux, aux tempes, dans l'ouverture de la capuche ; elles passent par-dessus son bord et le col, et suivent la tête */
  for(const[x,y,n,a,v,h]of[[-13.100,-6,14,.02,.4,-12.200],[5.700,-5,14,.16,.5,5.700]]){const A=K(h,-20),B=K(x,y),g=x<0?-1:1;
    c.fillStyle=T('poil',v-.2);c.fill(P('M'+f(A[0]-1.500)+' '+f(A[1])+'Q'+f(A[0]-2)+' '+f((A[1]+B[1])/2)+' '+f(B[0]-2.700)+' '+f(B[1]+1)+'L'+f(B[0]+2.700)+' '+f(B[1]+1)+'Q'+f(A[0]+1.700)+' '+f((A[1]+B[1])/2)+' '+f(A[0]+1.500)+' '+f(A[1])+'Z'));
    for(const[z,V,W]of[[-.9,v,1.500],[.8,v+.08,1.300],[0,v+.3,.6]])tr(c,'M'+f(A[0]+z)+' '+f(A[1]+1)+'Q'+f(A[0]+z*1.6+g*.3)+' '+f((A[1]+B[1])/2)+' '+f(B[0]+z*1.500)+' '+f(B[1]),T('poil',V),W);
    tresse(c,B[0],B[1],n,a+.05*w-r*.25,v)}
  /* l'agrafe d'argent : un petit miroir rond */c.fillStyle='#5b6a86';c.beginPath();c.arc(-1,-134,4,0,TAU);c.fill();c.fillStyle='#d9ecf8';c.beginPath();c.arc(-1,-134,2.800,0,TAU);c.fill();c.fillStyle='#8fc4dc';c.fill(P('M-3.500 -133Q-1 -131 1.600 -133.500Q0 -135 -3.500 -133Z'));
  /* la main sur le cœur passe par-dessus le mantelet et les tresses, l'épaule reste dessous ; quand elle pleure, les deux mains cachent le visage */
  /* ses larmes tombent derrière ses mains quand elles couvrent le visage */if(la>0)for(let i=0;i<5;i++){const u=(t*1.050+i*.37)%1.850,z=u-.25;if(z>1)continue;const g=z>0?z*z:0,x=(i%2?-1:-9)+K(0,0)[0]-9;goutte(c,x,lp(-141,-6,g),4+8*g,la*Math.min(1,u*5)*(1-ezz(z)))}
  if(p>.02){loin(true);pr(true)}else if(e<.6){c.save();const q=new Path2D();q.rect(-17,-260,200,400);c.clip(q);pr(true);c.restore()}
  c.restore();
  c.restore()}
return{dessine}})();
