/* ---------- la gardienne : la femme que la Voix était, telle que l'eau la montre (entrée et défaite) ----------
   La petite fille du rempart (site/src/js/09-cour-fillette.js), adulte : même violet, même capuche en pointe, mêmes plis et mantelet, mêmes tresses à ruban, même glace dans l'œil. Rien ne le dit.
   Pieds à l'origine, y vers le haut négatif, tournée vers la gauche. o : tend 0 à 1 (de la main sur le cœur à la main tendue vers le Veilleur), tete, ouvre (paupières), t. */
const GARD=(()=>{const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,cl=v=>v<0?0:v>1?1:v,lp=(a,b,k)=>a+(b-a)*k,f=n=>n.toFixed(2);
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
  if(!seul)piece(c,membre(S,E,7.8,6.6),'vio',v-.03,2.6,null,true);
  c.fillStyle=T('vio',.05);c.fill(P('M'+p(b1)+'Q'+p(q(.98,-2))+' '+p(b2)+'L'+p(q(.4,0))+'Z'));
  piece(c,membre(q(.6,0),q(.98,0),3.1,2.4),'peau',.6,1.2);main(c,H[0],H[1],a,s,pli);
  piece(c,'M'+p(q(0,6.4))+'L'+p(b1)+'Q'+p(q(.62,-1))+' '+p(b2)+'L'+p(q(0,-6.4))+'A6.400 6.400 0 0 '+(u[0]<0?1:0)+' '+p(q(0,6.4))+'Z','vio',v,2.6,()=>{tr(c,'M'+p(q(.08,3))+'Q'+p(q(.36,-2))+' '+f(lp(b1[0],b2[0],.7))+' '+f(lp(b1[1],b2[1],.7)-1.500),T('vio',v-.22,.6),1.300)},true);
  tr(c,'M'+p(b1)+'Q'+p(q(.62,-1))+' '+p(b2),T('lin',.78),1.700)}
/* longue tresse : trois brins, ruban violet au bout */
function tresse(c,x,y,n,a,v){let X=x,Y=y;const Q=[];for(let i=0;i<=n;i++){Q.push([X,Y]);const b=a*(.3+i/n);X+=sin(b)*4;Y+=cos(b)*4}const[ex,ey]=Q[n];
  piece(c,'M'+f(ex-1.6)+' '+f(ey)+'Q'+f(ex-3)+' '+f(ey+6)+' '+f(ex)+' '+f(ey+11)+'Q'+f(ex+3)+' '+f(ey+6)+' '+f(ex+1.6)+' '+f(ey)+'Z','poil',v,1);
  for(let i=n-1;i>=0;i--){const p=Q[i],q=Q[i+1],w=3.5-.07*i;c.save();c.translate((p[0]+q[0])/2,(p[1]+q[1])/2);c.rotate(Math.PI/2+(i%2?.55:-.55)-a*.6);for(const[A,B,V,d]of[[3.7,w,-.26,0],[3,w*.74,0,-.2],[1.9,w*.2,.28,-w*.4]]){c.fillStyle=T('poil',v+V);c.beginPath();c.ellipse(0,d,A,B,0,0,TAU);c.fill()}c.restore()}
  tr(c,'M'+f(ex-2.6)+' '+f(ey)+'L'+f(ex+2.6)+' '+f(ey+.2),T('vio',.84),2.4);tr(c,'M'+f(ex-1)+' '+f(ey+.6)+'l-2.6 5.4M'+f(ex+1)+' '+f(ey+.6)+'l2.4 5.8',T('vio',.72),1.2)}
/* la tête, base du cou à l'origine : ovale allongé, pommettes, regard baissé ; la capuche est enfin à sa taille, la pointe se tient droite */
function tete(c,o){
  piece(c,'M-15 3C-20 -10 -19 -28 -11 -39Q-5 -51 5 -57.500Q14 -62 21 -51.500Q15 -53.500 14 -47Q14.500 -39 16.500 -32Q21 -14 16 2Q6 10 -4 8Q-11 7 -15 3Z','vio',.5,3,()=>{c.fillStyle=T('vio',.28,.7);c.fill(P('M9 -56Q12 -30 8 4Q17 -10 15 -32Q12 -42 13 -50Z'));tr(c,'M-9 -38Q-3 -49 7 -55',T('vio',.76,.7),1.2)});
  const O='M-14 -1C-16.500 -13 -15 -27 -8 -33C-1 -37 7 -32 8.500 -22C9.500 -11 7 0 1 4C-5 6.500 -12 5 -14 -1Z';c.fillStyle=T('vio',.05);c.fill(P(O));c.save();c.clip(P(O));
  c.fillStyle=T('poil',.22);c.beginPath();c.ellipse(-3,-17,11,16,0,0,TAU);c.fill();
  piece(c,'M-6.500 -6L1.500 -6Q1.500 3 5 8H-9Q-6 3 -6.500 -6Z','peau',.46,1);
  piece(c,'M-11.600 -19Q-12.300 -12.500 -10.300 -8.200Q-8 -3.400 -5.300 -2.900Q-2 -3 1.300 -7.600Q4.300 -12 4 -19.500Q2.500 -28 -4 -28Q-10.600 -27 -11.600 -19Z','peau',.74,1.7,()=>{c.fillStyle=T('peau',.3,.35);c.fill(P('M-13 -30H6V-22Q-4 -24.500 -13 -20.500Z'));c.fillStyle='rgba(214,104,100,.28)';for(const x of[-9.500,.8]){c.beginPath();c.ellipse(x,-11,2,1.3,0,0,TAU);c.fill()}});
  const ou=cl(o.ouvre);for(const[x,w]of[[-8.100,.85],[-.7,1]]){if(ou>.7){c.save();c.beginPath();c.ellipse(x,-15.600,2.050*w,1.550*ou,0,0,TAU);c.fillStyle='#fff6ee';c.fill();c.clip();for(const[r,s,col]of[[1.35,.1,'#24446a'],[.95,.5,'#79c9e6'],[.6,0,'#120a1c']]){c.beginPath();c.arc(x-.45,-15.500+s,r,0,TAU);c.fillStyle=col;c.fill()}c.beginPath();c.arc(x,-16.100,.4,0,TAU);c.fillStyle='#fff';c.fill();c.restore()}
    const h=-15.600-1.55*ou+(1-ou)*1.6;tr(c,'M'+f(x-2.300*w)+' '+f(h+1.100)+'Q'+f(x)+' '+f(h-.7+(1-ou)*1.8)+' '+f(x+2.300*w)+' '+f(h+.7)+'l.7 -.5',T('poil',.05),1);tr(c,'M'+f(x-2.300)+' -19.300Q'+f(x)+' -20.600 '+f(x+2.300)+' '+f(x<-4?-20:-18.900),T('poil',.28),.9)}
  tr(c,'M-5.300 -15.500Q-6.500 -12.500 -6.700 -11.300Q-5.900 -10.500 -4.800 -10.900',T('peau',.32),.85);
  tr(c,'M-7.700 -7.500Q-5.600 -6.900 -3 -7.500',T('peau',.12),.95);c.fillStyle='rgba(176,74,84,.75)';c.fill(P('M-7.300 -7.600Q-6.300 -8.600 -5.400 -8Q-4.600 -8.600 -3.300 -7.600Q-5.400 -5.500 -7.300 -7.600Z'));
  /* les cheveux partagés sur le front, comme petite, mais longs */c.fillStyle=T('poil',.2);c.fill(P('M-14 -12Q-14 -30 -4.500 -31Q7 -31 7.500 -8L5 -7Q5.500 -17 2.500 -22Q-.5 -25.500 -4.500 -26.500Q-9.500 -24 -11 -19.500Q-11.500 -15 -12 -11Z'));
  for(const[d,v,w]of[['M-4.500 -29.500Q-10.500 -26.500 -12.200 -18',.46,2],['M-3.500 -29.500Q3 -26.500 4.800 -18',.5,2.100],['M-3 -30Q5 -28 6.200 -14',.38,1.700],['M-5 -30Q-9 -28 -11 -23',.78,.7],['M-2.500 -29.300Q3 -27 4.700 -21',.82,.8]])tr(c,d,T('poil',v),w);
  c.restore();tr(c,O,T('vio',.2),2.400);tr(c,O,T('vio',.74),1.400)}
/* sa lanterne de Veilleuse : cuivre, flamme turquoise. Accroche à l'origine */
function lanterne(c,t){const a=.05*sin(t*1.3);c.save();c.rotate(a);VO.gl(c,0,24,40,'90,232,212',.4);tr(c,'M-5 12Q-6 1 0 0Q6 1 5 12',T('cuivre',.5),1.7);
  c.fillStyle='rgba(30,110,112,.9)';c.fill(P('M-7 15H7L8.500 34H-8.500Z'));const y=.8*sin(t*7);c.fillStyle='#7ff0dc';c.fill(P('M0 '+f(17-y)+'Q5.500 25 3.500 30Q0 34 -3.500 30Q-5.500 25 0 '+f(17-y)+'Z'));c.fillStyle='#efffFa';c.fill(P('M0 '+f(22-y)+'Q2.800 27 1.700 30Q0 32 -1.700 30Q-2.800 27 0 '+f(22-y)+'Z'));
  for(const d of['M-7 15L-8.500 34','M7 15L8.500 34','M0 34V32'])tr(c,d,T('cuivre',.42),1.5);piece(c,'M-9 15L-4 9.500H4L9 15Z','cuivre',.55,1.4);piece(c,'M-10 34H10L8.500 38.500H-8.500Z','cuivre',.5,1.4);c.restore()}
function dessine(c,x,y,sx,s,o){const t=o.t,w=sin(t*1.1),e=o.tend;c.save();c.translate(x,y);c.scale(sx*s,s);
  /* la main du fond tient la lanterne le long du corps */const S2=[15,-134],E2=[24,-110],H2=[31+.6*w,-88];
  /* robe : dix plis partis de la taille, ourlet entier */
  const N=9,L=[];for(let i=0;i<=N;i++){const u=i/N,z=w*2.2*sin(u*5+1);L.push([lp(-10,12,u),-101+1.5*sin(Math.PI*u),lp(-19,21,u),-52,lp(-35,40,u)+z,-1.5+5*sin(Math.PI*u)+(i%2?-2.500:1)])}
  const g=q=>'C'+f(lp(q[0],q[2],.45))+' '+f(q[1]+18)+' '+f(q[2])+' '+f(q[3]-6)+' '+f(q[4])+' '+f(q[5]),b=q=>'C'+f(q[2])+' '+f(q[3]-6)+' '+f(lp(q[0],q[2],.45))+' '+f(q[1]+18)+' '+f(q[0])+' '+f(q[1]);
  for(let i=0;i<N;i++){const p=L[i],q=L[i+1],m=k=>p.map((v,j)=>lp(v,q[j],k)),z=(A,B,v)=>{c.fillStyle=T('vio',v);c.fill(P('M'+f(A[0])+' '+f(A[1])+g(A)+'L'+f(B[4])+' '+f(B[5])+b(B)+'Z'))},v=.27+.2*i/N;z(m(-.02),m(1.02),v-.12);z(m(.2),m(1),v+.06);z(m(.55),m(.96),v+.19)}
  tr(c,'M'+L.map(q=>f(q[4])+' '+f(q[5]-1.500)).join('L'),T('lin',.7,.9),1.7);tr(c,'M'+f(L[N][0])+' '+f(L[N][1])+g(L[N]),LUM,1.100);
  c.save();c.translate(H2[0]+.8,H2[1]+4);lanterne(c,t);c.restore();bras(c,S2,E2,H2,1.42,-1,2,.4,t);
  piece(c,'M-14 -138Q0 -145 15 -137Q16 -118 12 -100Q1 -95 -10 -100Q-15 -118 -14 -138Z','vio',.44,2.600,()=>{for(const d of['M-6 -136Q-8 -118 -5 -98','M2 -137Q1 -118 2 -97','M9 -136Q11 -118 8 -99'])tr(c,d,T('vio',.16,.5),1.300)});
  tr(c,'M-10.500 -102Q1 -97 10.800 -101.500',T('vio',.08),4.400);tr(c,'M-10.500 -102.500Q1 -97.500 11 -102',T('lin',.66),2.700);tr(c,'M1 -99Q-1 -84 -2 -72M3 -99Q5 -86 4 -76',T('lin',.6),1.700);
  const S1=[-12,-135],H=[lp(1,-72,e),lp(-119,-131,e)-15*sin(Math.PI*e)],E=[lp(-27,-43,e),lp(-104,-120,e)+3*sin(Math.PI*e)],a=lp(-.5,-3.05,e),pr=z=>bras(c,S1,E,H,a,1,lp(.3,.1,e),.5,t,z);pr();
  /* mantelet : les pointes de la Voix, entières */const m='M-6 -147Q-18 -143 -21 -125L-15 -129L-10 -119L-3.500 -127L2.500 -117L9 -126L15 -118L22 -127Q21 -142 9 -147Q1 -150 -6 -147Z';c.save();c.translate(-.8,2.600);c.fillStyle=T('vio',.02,.5);c.fill(P(m));c.restore();
  piece(c,m,'vio',.6,2.800,()=>{for(const d of['M-8 -146Q-14 -138 -15 -129','M-3 -146Q-5 -136 -3.500 -127','M6 -146Q10 -136 9 -126'])tr(c,d,T('vio',.28,.85),1.300);tr(c,'M-21 -125L-15 -129L-10 -119L-3.500 -127L2.500 -117L9 -126L15 -118L22 -127',T('vio',.9),1.700)});
  c.save();c.translate(0,-144);c.rotate(o.tete||0);tete(c,o);c.restore();
  tresse(c,-9,-143,12,-.05+.05*w,.4);tresse(c,8,-143,12,.10+.05*w,.52);
  /* l'agrafe d'argent : un petit miroir rond */c.fillStyle='#5b6a86';c.beginPath();c.arc(-1,-139,4,0,TAU);c.fill();c.fillStyle='#d9ecf8';c.beginPath();c.arc(-1,-139,2.800,0,TAU);c.fill();c.fillStyle='#8fc4dc';c.fill(P('M-3.500 -138Q-1 -136 1.600 -138.500Q0 -140 -3.500 -138Z'));
  /* la main sur le cœur passe par-dessus le mantelet et les tresses, l'épaule reste dessous */if(e<.6){c.save();const q=new Path2D();q.rect(-17,-260,200,400);c.clip(q);pr(true);c.restore()}c.restore()}
return{dessine}})();
