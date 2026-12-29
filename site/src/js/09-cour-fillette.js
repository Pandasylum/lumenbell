/* ---------- la petite fille du rempart : assise au bord du mur, elle balance ses jambes, rit quand le novice rate, applaudit quand il réussit ----------
   docs/planches/entrainement-fillette.html ; docs/decisions/2026-12-26-entrainement-fillette.md.
   Clin d'œil muet à la Voix Creuse du Chapitre II : même violet, même capuche en pointe, mêmes plis, l'œil de la même glace. Rien ne le dit.
   FI : le dessin (repère : le bord du mur sous elle, y vers le haut négatif). RIEUSE : sa place, ce qui la fait réagir, les temps dans FT. */
const FI=(()=>{const {TAU,cl,ez,lp,lg,ramp,css}=LB.vol,sin=Math.sin,cos=Math.cos;
const R={vio:['#120a26','#25174a','#432d78','#6446a4','#8f70cb','#c6acf2','#f3eaff'],   /* celui de la Voix */
  lin:['#3a2f45','#6b5b6c','#a1909a','#d0c0c0','#f0e4da','#fff8ee'],peau:['#4a2632','#8a5251','#c98a76','#eab595','#fbd9b8','#fff0da'],
  poil:['#170b10','#2f1719','#532a24','#854a34','#bd7a50','#f0bd86'],cuir:['#1a0f16','#38211f','#61402f','#936646','#c99a6b','#f3d2a0']};
let AIR=0,CIEL=[74,34,66];   /* 0 à 1 : part de l'ombre du soir dans ses couleurs */
const T=(r,v,a)=>{const q=ramp(R[r],cl(v)),k=AIR*(r==='peau'?.55:1);return css([lp(q[0],CIEL[0],k),lp(q[1],CIEL[1],k),lp(q[2],CIEL[2],k)],a==null?1:a)},LUNE=a=>'rgba(255,216,184,'+a+')',P=d=>typeof d==='string'?new Path2D(d):d;
const tr=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(P(p))};
const f=n=>n.toFixed(2);
/* pièce peinte : le ton, l'ombre à gauche et dessous, la clarté puis le liseré du côté de la lune (à droite, derrière elle) */
function piece(c,d,r,v,o){o=o||{};const p=P(d),e=o.e||2.4,z=(x,y,col)=>{const q=new Path2D();q.rect(-140,-140,280,280);q.addPath(p,new DOMMatrix().translate(x,y));c.fillStyle=col;c.fill(q,'evenodd')};
  c.fillStyle=T(r,v);c.fill(p);c.save();c.clip(p);z(e*1.1,-e*.8,T(r,v-.16));z(-e,e*.55,T(r,v+.13));if(o.sur)o.sur();if(o.l!==0)z(-(o.w||.8),(o.w||.8)*.5,LUNE(o.l||.85));c.restore();return p}
const membre=(A,B,a,b)=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,n=[-(B[1]-A[1])/l,(B[0]-A[0])/l],m=[(A[0]+B[0])/2,(A[1]+B[1])/2],w=(a+b)*.54,q=(p,k)=>f(p[0]+n[0]*k)+' '+f(p[1]+n[1]*k);
  return'M'+q(A,a)+'Q'+q(m,w)+' '+q(B,b)+'A'+f(b)+' '+f(b)+' 0 0 0 '+q(B,-b)+'Q'+q(m,-w)+' '+q(A,-a)+'A'+f(a)+' '+f(a)+' 0 0 0 '+q(A,a)+'Z'};
const un=(A,B)=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;return[-(B[1]-A[1])/l,(B[0]-A[0])/l]};
const coude=(S,H,a,b,pli)=>{const dx=H[0]-S[0],dy=H[1]-S[1],d=Math.max(Math.abs(a-b)+.5,Math.min(a+b-.05,Math.hypot(dx,dy))),q=Math.acos((a*a+d*d-b*b)/(2*a*d)),g=Math.atan2(dy,dx)+pli*q;return[S[0]+cos(g)*a,S[1]+sin(g)*a]};
/* main d'enfant : poignet à l'origine, x vers les doigts ; pli 0 (à plat) à 1 (fermée), s : côté du pouce */
function main(c,x,y,a,s,pli,ec){c.save();c.translate(x,y);c.rotate(a);c.lineCap='round';c.lineJoin='round';
  const doigt=(px,py,b,l,w,v)=>{const x1=px+cos(b)*l*.55,y1=py+sin(b)*l*.55,b2=b+s*1.5*pli,x2=x1+cos(b2)*l*.5,y2=y1+sin(b2)*l*.5;for(const [W,V] of[[w+.55,v-.42],[w,v]]){c.strokeStyle=T('peau',V);c.lineWidth=W;c.beginPath();c.moveTo(px,py);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke()}};
  c.fillStyle=T('peau',.3);c.beginPath();c.ellipse(2.4,0,3.7,3.15,0,0,TAU);c.fill();
  for(let i=0;i<4;i++)doigt(4.3,(i-1.5)*1.5,(i-1.5)*(.06+.13*ec),[4.1,4.8,4.7,3.7][s>0?3-i:i],1.45,.7-.03*i);
  c.fillStyle=T('peau',.7);c.beginPath();c.ellipse(2.4,0,3.3,2.75,0,0,TAU);c.fill();doigt(1.5,s*2.2,s*(.55+.35*ec),4,1.55,.78);
  c.fillStyle=T('peau',.9,.6);c.beginPath();c.ellipse(2.2,-.9,1.9,1,0,0,TAU);c.fill();c.restore()}
/* bras entier, d'une pièce autour du coude : manche violette, revers de lin, main. cache : sous le mantelet, l'épaule n'est pas repeinte */
function bras(c,S,E,H,a,s,pli,ec,v,cache){const l=Math.hypot(H[0]-E[0],H[1]-E[1])||1,u=[(H[0]-E[0])/l,(H[1]-E[1])/l],W=[H[0]-u[0]*1.200,H[1]-u[1]*1.200],V=[H[0]-u[0]*3.600,H[1]-u[1]*3.600];main(c,H[0],H[1],a,s,pli,ec);
  c.save();if(cache){const q=new Path2D();q.rect(-140,-140,280,280);q.arc(S[0],S[1],cache,0,TAU);c.clip(q,'evenodd')}
  piece(c,membre(V,W,3,3.100),'lin',.62,{e:1,w:.5});
  const n1=un(S,E),n2=un(E,V),m=[n1[0]+n2[0],n1[1]+n2[1]],ml=Math.max(.75,Math.hypot(...m)),q=(p,n,k)=>f(p[0]+n[0]*k)+' '+f(p[1]+n[1]*k),mm=[m[0]/ml,m[1]/ml],ct=(p,A,B,n,k)=>{const x=p[0]+n[0]*k,y=p[1]+n[1]*k;return f(2*x-(A[0]+B[0])/2)+' '+f(2*y-(A[1]+B[1])/2)},pt=(p,n,k)=>[p[0]+n[0]*k,p[1]+n[1]*k];
  piece(c,'M'+q(S,n1,4.400)+'Q'+ct(E,pt(S,n1,4.400),pt(V,n2,4),mm,3.900)+' '+q(V,n2,4)+'L'+q(V,n2,-4)+'Q'+ct(E,pt(S,n1,-4.400),pt(V,n2,-4),mm,-3.900)+' '+q(S,n1,-4.400)+'Z','vio',v,{e:1.900,w:.7,sur(){const k=(n1[0]*n2[1]-n1[1]*n2[0])>0?1:-1;for(const d of[-.5,.3])tr(c,'M'+q(E,mm,k*3.600)+'L'+f(E[0]-mm[0]*k*.8+u[0]*4*d)+' '+f(E[1]-mm[1]*k*.8+u[1]*4*d),T('vio',v-.24,.7),1)}});c.restore()}
/* jambe : bas de lin, bottine. K genou, a angle du tibia (0 : il pend, + : vers la gauche), r raccourci (la jambe vient vers nous) */
function jambe(c,K,a,r,v){const L=24*r,A=[K[0]-sin(a)*L,K[1]+cos(a)*L];piece(c,membre(K,A,4.200,2.800),'lin',v,{e:1.600,w:.7});
  for(const k of[.52,.7]){const x=lp(K[0],A[0],k),y=lp(K[1],A[1],k);tr(c,'M'+f(x-3)+' '+f(y-.3)+'Q'+f(x)+' '+f(y+1.1)+' '+f(x+3)+' '+f(y-.6),T('vio',.5,.75),1.1)}
  
  c.save();c.translate(A[0],A[1]);c.rotate(a*1.15);const q=1+.75*(1-r);   /* pied qui monte vers nous : on voit la semelle */
  piece(c,'M-3.600 -4.500L3.700 -4.500Q4.300 0 3.900 3.800Q3.500 '+f(5.6*q)+' -1 '+f(6.3*q)+'Q-7.600 '+f(7*q)+' -8.900 '+f(4.6*q)+'Q-8.900 2.200 -4.400 .8Z','cuir',v-.16,{e:1.5,w:.7});
  tr(c,'M-8.500 '+f(5*q)+'Q-4 '+f(6.6*q)+' 3.500 '+f(4.8*q),T('cuir',.04),1.2);tr(c,'M-3.700 -4.300Q0 -3.300 3.700 -4.500',T('lin',.8),1.4);tr(c,'M-3.600 -.6L.6 -1.300M-4.200 1.200L.4 .4',T('lin',.7,.85),.7);c.restore()}
/* tresse : trois brins qui se croisent, un ruban au bout ; a balancement, il grandit vers le bout */
function tresse(c,x,y,a,n,v){let X=x,Y=y;const pts=[];for(let i=0;i<=n;i++){pts.push([X,Y]);const b=a*(.35+.9*i/n);X+=sin(b)*3.1;Y+=cos(b)*3.1}
  const [ex,ey]=pts[n],b=a*1.25;c.save();c.translate(ex,ey);c.rotate(-b);piece(c,'M-1.200 0Q-2.600 4 -.6 7.500Q2.200 4.500 1.300 0Z','poil',v,{e:.8,w:.5});c.restore();
  for(let i=n-1;i>=0;i--){const [p,q]=[pts[i],pts[i+1]],g=Math.atan2(q[1]-p[1],q[0]-p[0]);c.save();c.translate((p[0]+q[0])/2,(p[1]+q[1])/2);c.rotate(g+(i%2?.5:-.5));const w=2.7-.09*i;c.fillStyle=T('poil',v-.26);c.beginPath();c.ellipse(0,0,2.900,w,0,0,TAU);c.fill();c.fillStyle=T('poil',v);c.beginPath();c.ellipse(.1,-.2,2.300,w*.72,0,0,TAU);c.fill();c.fillStyle=T('poil',v+.28,.8);c.beginPath();c.ellipse(0,-w*.42,1.500,w*.2,0,0,TAU);c.fill();c.restore()}
  c.save();c.translate(ex,ey);c.rotate(-b);tr(c,'M-.4 .3Q-4.500 2 -5.600 6.200M.4 .3Q3 3 2.600 7',T('vio',.86),1.300);piece(c,'M0 0Q-4.200 -3.400 -4.600 -.3Q-4 2.200 0 0Q4.200 -3.400 4.600 -.3Q4 2.200 0 0Z','vio',.78,{e:.6,w:.4});c.restore()}
/* ---------- tête ---------- base du cou à l'origine, tournée vers le novice ; tx -1 à 1 : elle se tourne, ty : elle lève (-) ou baisse le nez */
function tete(c,o){const X=o.tx*2.6,Y=o.ty*1.8,pt=o.pointe;
  /* la capuche, en pointe comme celle de la Voix, mais trop grande pour elle : le bout retombe */
  const bx=23+pt*7,by=-46+Math.abs(pt)*3;
  piece(c,'M-17 -1C-22 -12 -21 -27 -12 -34.500C-4 -41 7 -45 '+f(bx-9)+' '+f(by-2.500)+'Q'+f(bx+1)+' '+f(by-3.500)+' '+f(bx+6.500)+' '+f(by+8.500)+'Q'+f(bx-1)+' '+f(by+3)+' '+f(bx-4.500)+' '+f(by+6)+'Q'+f(bx-7)+' '+f(by+10)+' 16.500 -33C22 -24 21.500 -10 16 -1.500Q8 5 -3 4.500Q-12 4 -17 -1Z','vio',.5,{e:3.400,w:1.100,sur(){
    c.fillStyle=T('vio',.3,.75);c.fill(P('M9 -42Q14 -26 9 -8Q15 -20 14.500 -36Z'));c.fillStyle=T('vio',.3,.6);c.fill(P('M15.500 -34Q21 -20 13 -2Q18 -20 13 -33Z'));tr(c,'M-6 -37Q6 -40 '+f(bx-6)+' '+f(by+.5),T('vio',.74,.7),1.200)}});
  const O='M-16.500 -6C-19 -15 -17.500 -27 -9 -31.500C-1 -35 8 -31 10 -22C11.500 -13 9 -4 3 -.5C-4 2.500 -13.500 1 -16.500 -6Z';
  c.fillStyle=T('vio',.06);c.fill(P(O));c.save();c.clip(P(O));
  c.fillStyle=T('poil',.24);c.beginPath();c.ellipse(-3.500+X*.5,-17,13.500,14.500,0,0,TAU);c.fill();
  /* visage rond, joues basses */c.translate(X,Y);const V='M-14.500 -17Q-15.600 -10.500 -13.500 -6Q-10.500 -1.200 -5.500 -.8Q.8 -1 4.200 -5.600Q7 -11 6.200 -18Q4 -27.500 -5 -27.500Q-13 -26.500 -14.500 -17Z';
  piece(c,V,'peau',.72,{e:2,l:.5,w:.7,sur(){c.fillStyle=T('peau',.3,.35);c.fill(P('M-16 -29H8V-19.500Q-4 -22.500 -16 -18Z'));
    const j=.3+.35*o.joie;c.fillStyle='rgba(226,110,104,'+f(j)+')';for(const x of[-11,2.200]){c.beginPath();c.ellipse(x,-7.900-.8*o.joie,2.700,1.800,0,0,TAU);c.fill()}}});
  /* yeux : de la glace claire de la Voix ; ils se plissent en arc quand elle rit */
  const ou=cl(o.ouvre)*(1-cl(o.joie*1.500-.35)),dx=o.rx*.75,dy=o.ry*.7,g=1+.28*o.oh;
  for(const [x,w] of[[-10.100,.9],[.2,1]]){if(ou>.12){c.fillStyle='#fff6ee';c.beginPath();c.ellipse(x,-13.300,2.300*w*g,2.900*g*ou,0,0,TAU);c.fill();c.save();c.clip();c.fillStyle='#24446a';c.beginPath();c.ellipse(x+dx,-13.200+dy,1.750*w,2.250,0,0,TAU);c.fill();c.fillStyle='#79c9e6';c.beginPath();c.ellipse(x+dx,-12.300+dy,1.250*w,1.150,0,0,TAU);c.fill();c.fillStyle='#120a1c';c.beginPath();c.ellipse(x+dx,-13.300+dy,.85*w,1.250,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+dx+.7,-14.300+dy,.62,0,TAU);c.fill();c.restore();
      const h=-13.300-2.900*g*ou;tr(c,'M'+f(x-2.500*w)+' '+f(h+1.500)+'Q'+f(x)+' '+f(h-1)+' '+f(x+2.500*w)+' '+f(h+1.300)+'l.8 -.5',T('poil',.06),1.050)}
    else{const k=lp(-1.200,2.300,cl(o.joie*2));tr(c,'M'+f(x-2.500*w)+' '+f(-12.600+(k>0?.5:-.4))+'Q'+f(x)+' '+f(-12.600-k*1.250)+' '+f(x+2.500*w)+' '+f(-12.600+(k>0?.5:-.4)),T('poil',.04),1.250)}
    const s=-18.500-1.700*o.oh-.9*o.joie;tr(c,'M'+f(x-2.300)+' '+f(s+.8)+'Q'+f(x)+' '+f(s-.9)+' '+f(x+2.300)+' '+f(s+.6),T('poil',.3),1.050)}
  tr(c,'M-6.700 -9.300Q-5.600 -8.300 -4.500 -9.200',T('peau',.3),.95);
  /* bouche : un sourire, un « oh », un rire qui s'ouvre */const m=cl(o.rire),h=cl(o.oh);
  if(m>.08&&m>h){const w=2.600+1.700*m,b=5*m,M='M'+f(-5.300-w)+' -6.600Q-5.300 -5.700 '+f(-5.300+w)+' -6.800Q'+f(-5.100+w*.8)+' '+f(-6.600+b)+' -5.300 '+f(-6.500+b)+'Q'+f(-5.500-w*.8)+' '+f(-6.500+b)+' '+f(-5.300-w)+' -6.600Z';c.fillStyle='#5b1c2c';c.fill(P(M));c.save();c.clip(P(M));c.fillStyle='#e0707a';c.beginPath();c.ellipse(-5.200,-6.200+b,2.600,b*.42,0,0,TAU);c.fill();c.fillStyle='#fff6ea';c.fillRect(-10,-7.200,10,1.900);c.restore();tr(c,'M'+f(-5.300-w-.5)+' -7.100Q-5.300 -5.600 '+f(-5.300+w+.5)+' -7.300',T('peau',.08),.8)}
  else if(h>.1){c.fillStyle='#5b1c2c';c.beginPath();c.ellipse(-5.400,-5,1.500+.3*h,.7+1.700*h,0,0,TAU);c.fill()}
  else{const w=2.500+.8*o.joie;tr(c,'M'+f(-5.300-w)+' -6.300Q-5.300 '+f(-4.300-.5*o.joie+.6*o.tendu)+' '+f(-5.300+w)+' -6.500',T('peau',.06),1.050)}
  /* frange, mèche par mèche */c.fillStyle=T('poil',.2);c.fill(P('M-16 -15Q-17 -29 -5 -30Q8 -30 8.500 -14Q6.500 -19 5.400 -21Q1 -19 -1 -22.500Q-4 -18.500 -7 -22Q-10 -18 -12.400 -20.500Q-14 -18 -16 -15Z'));
  for(const [d,v,w] of[['M-2 -29Q-10 -28 -12.800 -21.500',.46,2],['M0 -29.500Q-5 -27 -6.800 -22.800',.36,2],['M2 -29.500Q-1 -26 -1.200 -23.200',.5,1.900],['M3 -29Q6 -25 5.700 -21.600',.42,2],['M-4 -28.500Q-9 -26.500 -10.500 -23',.72,.7],['M3.600 -28Q6.600 -23.500 7 -18',.8,.8]])tr(c,d,T('poil',v),w);
  c.restore();
  /* ourlet clair de la capuche */tr(c,O,T('vio',.2),2.700);tr(c,O,T('vio',.72),1.600);tr(c,'M8.200 -26C11.500 -19 11 -8 4.500 -1.600',LUNE(.85),.8)}
/* o : buste (penche, rad), saut, jambes [a,r]x2, main1 main2 [x,y,angle,pli,écart], tête... */
const DX=7;
function dessine(c,x,y,s,o){c.save();c.translate(x,y);c.scale(s,s);
  /* son poids sur le dessus du mur, puis son ombre sur la face : serrée sous la jupe, perdue vers le bas */
  c.fillStyle='rgba(16,7,28,.55)';c.fill(P('M-20 -4.500H24Q28 -1 23 .3H-24Z'));
  c.fillStyle=lg(c,0,0,0,36,[[0,'rgba(16,7,28,.62)'],[.4,'rgba(16,7,28,.34)'],[1,'rgba(16,7,28,0)']]);c.fill(P('M-29 .3H26Q24 9 14 14Q5 19 2 34H-27Q-31 14 -29 .3Z'));
  const co=cos(o.buste),si=sin(o.buste),B=(p,q)=>[DX+3+(p-3)*co-(q+4)*si,-4+(p-3)*si+(q+4)*co+o.saut],corps=()=>{c.translate(DX+3,-4+o.saut);c.rotate(o.buste);c.translate(-3,4)};
  const S1=B(-8,-31-o.ep),S2=B(10.500,-30.500-o.ep),H1=o.m1,H2=o.m2,E1=coude(S1,H1,...o.l1,1),e2=coude(S2,H2,...o.l2,-1),e3=coude(S2,H2,...o.l2,1),E2=[lp(e2[0],e3[0],o.leve),lp(e2[1],e3[1],o.leve)];
  /* jambes, puis la jupe passe dessus */
  AIR=.36;CIEL=[46,24,62];jambe(c,[-20.500,3+o.g1],o.j1[0],o.j1[1],.5);jambe(c,[-7.500,6+o.g2],o.j2[0],o.j2[1],.62);AIR=.28;CIEL=[84,38,68];
  /* bras du fond (haut) */bras(c,S1,E1,H1,o.a1,o.s1,o.p1,o.e1,.38);
  /* jupe à plis, comme la robe de la Voix : ils partent de la taille, couvrent les cuisses qui viennent vers nous, tournent sur les genoux et retombent */
  const N=9,t1=B(-8,-12.500),t2=B(12.500,-11.500),HX=[-26.500,-22,-15.500,-9,-3,3.500,10,16,20.500,23.500],HY=[2.500,6.500,6.800,9.500,11.300,10.800,9.300,7,3.500,-.4],Q=i=>{const u=i/N,k=sin(Math.PI*u),g=o.g1*cl(1-u*2.200)+o.g2*Math.exp(-Math.pow((u-.4)/.2,2)),h=cl((u-.1)*2)*cl((1-u)*3);
    return{a:[lp(t1[0],t2[0],u),lp(t1[1],t2[1],u)+1.400*k],m:[lp(-25,24,u)+2*k,lp(-11.500,-9,u)+6.500*k+g*.9],b:[HX[i]-(u<.3?sin(o.j1[0])*1.800:u<.65?sin(o.j2[0])*1.800:0)+o.ourlet*1.300*h,HY[i]+g*.9]}};
  const L=[];for(let i=0;i<=N;i++)L.push(Q(i));const bord=q=>'C'+f(lp(q.a[0],q.m[0],.6))+' '+f(lp(q.a[1],q.m[1],.5))+' '+f(q.m[0])+' '+f(q.m[1])+' '+f(q.b[0])+' '+f(q.b[1]),ret=q=>'C'+f(q.m[0])+' '+f(q.m[1])+' '+f(lp(q.a[0],q.m[0],.6))+' '+f(lp(q.a[1],q.m[1],.5))+' '+f(q.a[0])+' '+f(q.a[1]);
  const tout='M'+f(L[0].a[0])+' '+f(L[0].a[1])+bord(L[0])+L.slice(1).map((q,i)=>'L'+f((L[i].b[0]+q.b[0])/2)+' '+f((L[i].b[1]+q.b[1])/2+2)+'L'+f(q.b[0])+' '+f(q.b[1])).join('')+ret(L[N])+'Z';
  c.fillStyle='rgba(16,7,28,.35)';c.save();c.translate(-.6,2.600);c.fill(P(tout));c.restore();c.fillStyle=T('vio',.2);c.fill(P(tout));
  for(let i=0;i<N;i++){const p=L[i],q=L[i+1],mi=(k,z)=>[lp(p[z][0],q[z][0],k),lp(p[z][1],q[z][1],k)],lob=(u,w,v)=>{const A={a:mi(u,'a'),m:mi(u,'m'),b:mi(u,'b')},Z={a:mi(w,'a'),m:mi(w,'m'),b:mi(w,'b')};c.fillStyle=T('vio',v);c.fill(P('M'+f(A.a[0])+' '+f(A.a[1])+bord(A)+'L'+f((A.b[0]+Z.b[0])/2)+' '+f((A.b[1]+Z.b[1])/2+2)+'L'+f(Z.b[0])+' '+f(Z.b[1])+ret(Z)+'Z'))},v=.36+.13*i/N;
    lob(.1,1,v);lob(.42,.96,v+.12)}
  /* le dessus des cuisses prend la clarté du ciel, le retombé passe dans l'ombre : on lit qu'elle est assise */
  c.save();c.clip(P(tout));/* le tissu casse sur l'arête du mur : à plat dessus, il tombe devant, dans l'ombre */
  c.fillStyle=lg(c,0,0,0,13,[[0,T('vio',.04,.1)],[.12,T('vio',.04,.42)],[1,T('vio',.02,.7)]]);c.fill(P('M-6 6Q0 1.500 8 .4L30 -.6V20H-6Z'));tr(c,'M7 .5Q15 -.4 23 -.9',T('vio',.8,.5),.9);
  /* deux cuisses côte à côte, posées à plat : le dessus prend la clarté, le creux entre elles et le retombé restent dans l'ombre */
  c.fillStyle=T('vio',.06,.4);c.fill(P('M-40 '+f(4+o.g1)+'Q-22 '+f(1.500+o.g1)+' -17 '+f(3+o.g1)+'Q-12 '+f(6+o.g2)+' -7 '+f(5+o.g2)+'Q4 5 14 1.500L30 -4V20H-40Z'));
  c.fillStyle=T('vio',.05,.5);c.fill(P('M3 -8.500Q-10 -6 -15.500 '+f(-1+o.g2)+'Q-17.500 2 -17 9L-14.300 9Q-14.500 3 -12.500 '+f(o.g2)+'Q-7 -5.500 5 -6.500Z'));
  c.fillStyle=T('vio',.95,.36);c.fill(P('M1 -9.500Q-12 -10.500 -20.500 '+f(-5.500+o.g1)+'Q-23.500 '+f(-2.500+o.g1)+' -23 '+f(.5+o.g1)+'Q-19 '+f(-3.500+o.g1)+' -13 -5.500Q-6 -8 1 -9.500Z'));
  c.fillStyle=T('vio',.95,.4);c.fill(P('M13 -7Q0 -7 -8.500 '+f(-2+o.g2)+'Q-12 '+f(.5+o.g2)+' -11 '+f(4+o.g2)+'Q-5 '+f(-.5+o.g2)+' 3 -2Q11 -4 13 -7Z'));
  c.fillStyle=lg(c,0,-13,0,-7,[[0,T('vio',.03,.55)],[1,T('vio',.03,0)]]);c.fillRect(-3+DX-7,-20,40,16);c.restore();
  tr(c,'M'+L.map((q,i)=>(i?'L'+f((L[i-1].b[0]+q.b[0])/2)+' '+f((L[i-1].b[1]+q.b[1])/2+1.500)+'L':'')+f(q.b[0])+' '+f(q.b[1]-.5)).join(''),T('vio',.84,.9),1);tr(c,'M'+f(L[N].a[0])+' '+f(L[N].a[1])+bord(L[N]),LUNE(.8),.9);
  c.save();corps();
  /* corsage, ceinture claire */piece(c,'M-9 -32Q2 -36 11 -31.500Q12.500 -22 12.500 -11.500Q3 -8.500 -7.500 -12.500Q-9.500 -22 -9 -32Z','vio',.44,{e:2.400,sur(){for(const [d,a] of[['M-4 -30Q-5 -21 -4 -10',.5],['M1.500 -30Q1 -20 2 -9',.45],['M7 -30Q8 -20 7.500 -9',.4]])tr(c,d,T('vio',.14,a),1.300)}});tr(c,'M-7.800 -13.800Q3 -10 12.500 -12.900',T('vio',.08),3.400);tr(c,'M-7.800 -14Q3 -10.300 12.500 -13.200',T('lin',.6),2);c.restore();
  /* bras proche (haut) */bras(c,S2,E2,H2,o.a2,o.s2,o.p2,o.e2,.5);
  c.save();corps();
  /* mantelet : le bord en pointes, celui de la Voix avant qu'il ne parte en lambeaux */
  const w=o.vent,z=(X,Y,k)=>f(X-w*k)+' '+f(Y),bas='L'+z(-15.500,-17.500,1.200)+'L'+z(-11,-20.500,.8)+'L'+z(-7,-14.800,1.300)+'L'+z(-1.800,-19,.8)+'L'+z(3.300,-14,1.300)+'L'+z(8.300,-18.500,.8)+'L'+z(13.500,-15,1.200)+'L'+z(17.500,-19.500,.6),mt='M-6 -37.500Q-15 -35 -17.500 -21'+bas+'Q16.500 -33 8 -37.500Q1 -39 -6 -37.500Z';
  c.save();c.translate(-.8,2.400);c.fillStyle=T('vio',.02,.55);c.fill(P(mt));c.restore();
  piece(c,mt,'vio',.6,{e:2.600,w:1,sur(){for(const d of['M-7 -36Q-11 -29 -11 -20.500','M-3 -36Q-3.500 -28 -1.800 -19','M4 -36Q8 -28 8.300 -18.500'])tr(c,d,T('vio',.26,.85),1.400);for(const d of['M-5 -36Q-7.500 -28 -7 -16','M1 -36Q2.500 -28 3.300 -15','M7 -36Q12 -29 13.300 -16'])tr(c,d,T('vio',.84,.6),1);tr(c,'M-17.500 -21'+bas,T('vio',.9),1.700)}});
  c.restore();
  const n=B(1,-35);c.save();c.translate(n[0],n[1]);c.rotate(o.buste*.6+o.tete);
  tete(c,o);tresse(c,-10.500,0,o.tr-o.tete-.1,5,.36);tresse(c,8.500,.5,o.tr-o.tete+.12,5,.5);
  /* agrafe : un petit rond d'argent, le miroir */c.restore();
  bras(c,S1,E1,H1,o.a1,o.s1,o.p1,o.e1,.38,lp(14.5,7,o.k1));bras(c,S2,E2,H2,o.a2,o.s2,o.p2,o.e2,.5,lp(14.5,7,o.k2));c.restore()}
return{dessine,paupiere:t=>{const n=Math.floor(t/3.300),q=LB.vol.rn(n*17+9),d=.3+q()*2.400,u=t-n*3.300-d,b=v=>v>0&&v<.16?sin(Math.PI*v/.16):0;return 1-Math.max(b(u),q()<.3?b(u-.25):0)}}})();
/* sa place et ses réactions. Un geste sans appui ne la fait pas réagir. FT : secondes */
const RIEUSE=(()=>{const {cl,ez,mk}=LB.vol,sin=Math.sin,FT={x:492,z:800,h:78,s:.47,px:486.4,apres:.25,rit:3.100,oh:.5,bravo:2.700,serie:3,clap:3.300,front:[1.600,.95],calin:[2.500,3.700]};
let vu=null,juge=false,G=null,av=null,ph=0,pv=1.900,suite=0,O=null;const M={ca:0,bu:0,oh:0,ri:0,br:0,k0:0,kv:0,ch:0,cx:0,bs:0};
const w=(u,d,m,n)=>ez(u/m)*(1-ez((u-d+n)/n)),mi=(a,b,k)=>a+(b-a)*k;
function lit(J){const r=[].concat(J.res),fait=r.every(x=>x);if(J.g==='jump'?J.res2:fait)return r.every(x=>x&&x!=='rate')&&(J.g!=='jump'||J.res2==='ok')?'bravo':'rit';return J.touche>0?'rit':null}
const coups=J=>J.S?J.S.map(s=>s.h):J.T.hits||[J.T.hit].concat(J.T.gros?[J.T.gros.hit]:[]);
/* en attendant : une chose à la fois, le corbeau, la lune, ses pieds, puis le novice de nouveau */
const ENVIE=['corbeau','rien','ciel','pieds','rien','penche'],PE=4.700,envie=t=>{const n=Math.floor(t/PE);return[ENVIE[(n*5+Math.floor(n/6))%6],t-n*PE-.8]};
/* m1 : main du côté du novice, m2 : l'autre. Poses de main : [x, y, angle, pli, écart] */
const MUR1=[-7.500,-9.500,2.750,.35,.15],MUR2=[29.500,-4.500,1.250,.85,.12];
const G_fort=()=>G&&G.fort||0;
const vers=(A,Z,k,arc)=>A.map((v,i)=>mi(v,Z[i],k)+(i<2?arc[i]*sin(Math.PI*k):0));
function suit(J,t,fixe){const u0=J.u;if(fixe){G=null}else{if(vu!==J){vu=J;juge=false}if(!juge&&J.app.length){const q=lit(J);if(q){juge=true;if(q==='bravo'&&LB.feats&&LB.feats.cour)LB.feats.cour('bravo');suite=q==='bravo'?suite+1:0;G={k:q,t:t+FT.apres,fort:suite>=FT.serie?1:0}}}}
  let at=0;for(const h of coups(J))at=Math.max(at,ez((u0-h+1.100)/.8)*(1-ez((u0-h-.1)/.5)));if(fixe)at=0;
  const dt=av==null?0:cl(t-av);av=t;const u=G?t-G.t:-1,rit=G&&G.k==='rit'&&u>0?u:-1,bra=G&&G.k==='bravo'&&u>0?u:-1;
  const L=(k,v)=>fixe?(M[k]=v):(M[k]+=(v-M[k])*(1-Math.exp(-dt*16)));
  const oh=L('oh',rit>0?w(rit,FT.oh+.25,.12,.25):0),ri=L('ri',rit>0?w(rit-FT.oh+.1,FT.rit-FT.oh,.28,.7):0),br=L('br',bra>0?w(bra,FT.bravo,.3,.55):0);
  /* le balancement ralentit quand le coup arrive, s'emballe quand elle rit ou applaudit ; la phase s'accumule, rien ne saute */
  const V=2.700*(1-.72*at)*(1-.9*oh)+4.600*ri+5.200*br;pv+=(V-pv)*(1-Math.exp(-dt*6));if(!fixe)ph+=dt*pv;
  const E=fixe?null:envie(t),q=(1-at)*(1-cl(oh+ri+br)),en=(k,d)=>E&&E[0]===k&&E[1]>0?w(E[1],d,.5,.6)*q:0,co=en('corbeau',2.800),ci=en('ciel',3),pi=en('pieds',2.600),pe=en('penche',2.800);
  const amp=.27+.16*br+.2*ri-.1*at,s1=sin(ph),s2=sin(ph+2.650),fr=1-Math.exp(-2.200*Math.max(0,rit-FT.oh)),hoq=ri*Math.pow(.5+.5*sin(rit*31),1.500)*(.65+.35*sin(rit*4.200)),cla=br>0?Math.pow(Math.abs(sin(Math.PI*FT.clap*bra)),.75):0,vt=COUR_D.vent(t),sf=sin(t*1.700);
  const K=CHATON.etat(t),pr=K.y<320?Math.abs(K.x-FT.px)<95:K.x>430&&K.x<560,ch=L('ch',pr&&!fixe?Math.max(q,CHATON.cal(t).r>0?.75*(1-cl(oh+ri+br)):0)*.9:0),cx=L('cx',cl((K.x-FT.px)/70+.5)*2-1),bas=L('bs',K.y>330?1:0),r=fixe?-1:CHATON.cal(t).r,li=1-cl(1.500*(oh+ri+br)),bu=L('bu',r>0?w(r-FT.front[0],FT.front[1],.28,.4)*li:0),ca=L('ca',r>0?w(r-FT.calin[0],FT.calin[1],.55,.55)*li:0);
  const o={saut:1.500-.5*sf*.8-1.500*hoq-1.300*br*Math.abs(sin(Math.PI*FT.clap*bra)),buste:-.05*at-.1*pe+.12*oh+ri*(.17*Math.exp(-1.700*Math.max(0,rit-FT.oh))-.1*fr)+.02*sin(t*.8)+.09*ca-.05*bu-.05*br+.03*br*sin(ph*.5),ep:.5*sf*.5+1.300*hoq+1.600*oh+.8*br,
    /* jambes : le tibia part de côté et vient vers nous (raccourci) en haut du balancement */
    j1:[.2+amp*1.150*s1+.1*ri,1-.2*cl(.5+.5*s1)-.12*ri*cl(s1)],j2:[.14+amp*1.150*s2,1-.2*cl(.5+.5*s2)-.12*ri*cl(s2)],g1:-1.600*(amp/.3)*cl(s1),g2:-1.600*(amp/.3)*cl(s2),ourlet:-.5*vt+.5*sin(t*2.300),vent:.5*vt+.5*sin(t*2.700)*vt,
    tx:.9*ch*(cx+.45)-.45-.25*pe-.5*co+.75*ci-.2*pi,ty:-.1-.9*ci+.8*pi+.2*at+.5*ch*bas,rx:(-.55-.5*co+.9*ci+.1*pi)*(1-ch)+1.100*ch*cx,ry:(.45-1*ci+.5*pi-.5*co)*(1-ch)+ch*(bas?1:.2),
    tete:-.05-.08*pe+.05*sin(t*.9)-.1*co+.16*ci-.1*pi+.1*oh+ri*(.2*Math.exp(-1.500*Math.max(0,rit-FT.oh))-.12*fr)+.05*hoq+br*.09*sin(ph)+.1*ca-.13*bu,
    oh:Math.max(oh,.35*at*(1-ri)*(1-br)),tendu:at,joie:cl(ri*1.100+.72*br+.12+.1*ch+.62*bu+.3*ca),rire:cl(ri*(.62+.38*hoq)+.55*br+.4*bu),ouvre:fixe?1:FI.paupiere(t),pointe:.12*sin(t*1.300)-.25*vt*.4+.5*hoq*.4+.3*br*sin(ph*2+.6),tr:.1*sin(t*1.900)-.1*vt+.16*ri*sin(rit*15)+.13*br*sin(ph*2),s1:-1,s2:1};
  /* mains : au mur ; « oh », une main devant la bouche, puis elle se tient le ventre ; ou elles applaudissent devant elle */
  const dx=30*o.buste,VENTRE=[4.500,-17-1*hoq,3.050,.35,.2],BOUCHE=[3.500-dx*-1*.9,-32,-2.350,.2,.1],k0=L('k0',rit>0?ez(rit/.24)*(1-ez((rit-FT.rit+.6)/.55)):0),kv=L('kv',rit>0?ez((rit-FT.oh-.05)/.4):M.k0>.02?M.kv:0);
  /* sous le menton du chaton, du bout des doigts */const gr=sin(t*11),MENTON=[29+.5*gr,-47.500+.8*gr,-.86+.07*gr,.4+.22*gr,.2];
  let m2=vers(vers(MUR2,MENTON,ca,[6,0]),vers(BOUCHE,VENTRE,kv,[5,0]),k0,[7,2]),m1=MUR1.slice();
  /* les avant-bras viennent vers nous : vus de face, ils raccourcissent */
  const e=.2+10.500*cla,y=-20-3.500*G_fort()-1*cla,xx=5;if(br>.002){m1=vers(m1,[xx-e-1,y+1,-1.250-.3*cla,.05,.25],br,[-6,2]);m2=vers(m2,[xx+e+1,y+1,-1.890+.3*cla,.05,.25],br,[6,2])}
  o.k1=br;o.leve=ca;o.k2=Math.max(br,k0,ca);const la=k=>[mi(16.400,9.500,k),mi(16,9.500,k)];o.l1=[mi(12.500,9.500,br),mi(12,9.500,br)];o.l2=la(Math.max(br,.55*k0*kv));
  /* au repos les doigts tapotent la pierre, l'épaule suit */
  o.m1=m1;o.m2=m2;o.a1=m1[2];o.p1=m1[3];o.e1=m1[4];o.a2=m2[2];o.p2=m2[3];o.e2=m2[4];O=o}
/* la lune est derrière elle : dans la bande de lumière de son créneau, son ombre file vers nous sur les dalles */
function ombre(c){const x=y=>668+(FT.px-668)*(y-258)/94.200,g=c.createLinearGradient(0,404,0,520),q=(y,w)=>w*(y-258)/94.200;g.addColorStop(0,'rgba(24,10,38,0)');g.addColorStop(.2,'rgba(24,10,38,.3)');g.addColorStop(1,'rgba(24,10,38,0)');c.fillStyle=g;c.beginPath();c.moveTo(x(404)-q(404,9),404);c.lineTo(x(404)+q(404,9),404);c.lineTo(x(470)+q(470,8),470);c.quadraticCurveTo(x(500)+q(500,6),500,x(520)+q(520,1),520);c.quadraticCurveTo(x(500)-q(500,7),500,x(470)-q(470,8),470);c.closePath();c.fill()}
/* elle est dessinée dans un petit calque, trente fois par seconde au plus : entre deux, une simple recopie. BOITE : gauche, haut, largeur, hauteur autour de son appui (px de la cour) */
const PAS=1/30,BOITE=[-28,-50,56,74];let C=null,ck=0,ct=-9,cx0=0,cy0=0;
function peint(c,t){if(!O)return;ombre(c);const p=COUR_D.P(FT.x,FT.z,FT.h),k=c.getTransform().a;
  if(!C||!C.width||ck!==k||Math.abs(t-ct)>=PAS-.002){const w=Math.ceil(BOITE[2]*k),h=Math.ceil(BOITE[3]*k);if(!C)C=LB.mem.watch(mk(w,h));if(C.width!==w||C.height!==h){C.width=w;C.height=h}
    ck=k;ct=t;cx0=Math.floor((p[0]+BOITE[0])*k)/k;cy0=Math.floor((p[1]+BOITE[1])*k)/k;const g=C.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(k,0,0,k,-cx0*k,-cy0*k);FI.dessine(g,p[0],p[1]+.4,FT.s,O)}
  c.drawImage(C,cx0,cy0,C.width/k,C.height/k)}
/* la cour se ferme : calque vidé, elle oublie */
function libere(){if(C)C.width=0;C=null;vu=G=av=O=null;juge=false;suite=0}
LB.mem.onLost(()=>{if(C)C.width=0;C=null});
/* le chaton est sur le mur : il passe derrière elle */
const devant=t=>{const q=CHATON.cal(t).q;return q>7.500&&q<18.100};
return{suit,peint,devant,libere,FT,get calin(){return M.ca},get etat(){return G&&G.k}}})();
