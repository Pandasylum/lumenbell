/* ---------- le Veilleur novice (cour d'entraînement ; docs/planches/entrainement.html) ----------
   Même squelette, mêmes poses, mêmes temps que le Veilleur (shared/js/20-watcher.js, option jeune:1) : seules les pièces dessinées changent.
   Plus petit, la tête plus grosse pour son corps, une capuche trop grande, une cape courte ; ni acier, ni laiton, ni emblème. Bandes de lin, ceinture de corde, bâton de noisetier.
   NOVICE.plisse : ses yeux se plissent sous un coup (0 à 1) ; NOVICE.main(c, main, sens) : ce qu'il tient dans sa main libre, ou null. */
const NOVICE={plisse:0,main:null};
LB.JEUNE=({KP,Pd,pc,tr,lin,grad,ez,nr,mixA,rgbOf,still,W,PI,clk})=>{const LIN='#d3ba95',LINS='#94735c',LINC='#ead7b4';   /* le lin des bords est peint dans le drap : sous les ombres et les plis, en pointe aux deux bouts */
  function teteJ(c,rim,cl,fl){c.scale(1.13,1.13);
    /* capuche trop grande : elle plisse derrière et sa pointe retombe */
    const ho=Pd('M-15 7C-21 -4 -22.4 -20 -17.4 -30C-21 -29.6 -25.4 -26.6 -29 -20.6C-30.6 -29 -26 -38 -16.4 -40.6C-10 -45.6 2 -47.4 10 -45C17 -43.6 21.6 -39.4 22 -33.4C23.6 -21 21.4 -7 15 3C7 9.6 -7 11 -15 7Z');
    c.fillStyle='#2b3986';c.fill(ho);c.save();c.clip(ho);
    c.fillStyle='#41549f';c.fill(Pd('M-14 9C-20 -6 -20 -26 -9 -38C0 -47 14 -47 23 -38C12 -41 4 -38 0 -31C-5 -20 -4 -4 2 8Z'));
    c.fillStyle='rgba(150,170,250,.42)';c.fill(Pd('M-16 -4C-20 -22 -14 -36 -3 -42.6C6 -47 16 -46 21 -40C11 -42.6 2 -39.6 -4 -31C-9 -22 -10 -12 -8.6 0Z'));
    c.fillStyle='rgba(8,10,42,.34)';c.fill(Pd('M-31 -20C-26 -28 -21 -31 -16.6 -31C-19 -24 -19.6 -14 -17.4 -4L-24 -4Z'));
    /* bord de lin, sous le creux qui le recouvre */
    c.fillStyle=grad(c,'linT',()=>lin(c,21,-38,0,4,[[0,LINC],[.4,LIN],[1,LINS]]));c.fill(Pd('M.8 -36.6C8 -41.8 17.4 -41.4 21.4 -35.8L20.4 -34C23 -24 21.4 -8 15 1.4C7 6.4 -2.4 2.4 -4 -8C-6 -19.4 -4.8 -30.4 .8 -36.6Z'));
    c.lineCap='round';c.strokeStyle='rgba(8,10,42,.5)';c.lineWidth=2.4;c.stroke(Pd('M-16 -38C-14 -28 -13.6 -12 -9 5M-1 -42C-8 -32 -9 -18 -5 -4'));c.strokeStyle='rgba(168,186,255,.5)';c.lineWidth=1;c.stroke(Pd('M-17.6 -38C-15.6 -28 -15.2 -12 -10.6 5M-2.4 -42C-9.6 -32 -10.6 -18 -6.6 -4'));
    /* une pièce cousue */
    c.fillStyle='#5b6fc0';c.fill(Pd('M-13.6 -17L-6.4 -19L-5 -11.4L-12 -9.6Z'));c.setLineDash([1.7,1.7]);c.strokeStyle=LIN;c.lineWidth=.9;c.stroke(Pd('M-13.6 -17L-6.4 -19L-5 -11.4L-12 -9.6Z'));c.setLineDash([]);c.restore();
    /* dedans : la nuit, un heaume uni sans gravure, un peu grand, et la même fente allumée */
    c.fillStyle=KP.nuit;c.fill(Pd('M2 -34.6C8.6 -39.4 17 -39 20.4 -34.6C23 -24 21.4 -8 15 1.4C7 4.4 -.4 0 -1.8 -8.6C-3.8 -19 -2.4 -29.6 2 -34.6Z'));
    const hm=Pd('M4.8 -30.4C10 -34 16.6 -33.6 19.4 -30.2C21.6 -21 20 -9 14.2 -.8C8.4 .4 3.2 -2.8 2 -9.4C.4 -18 1.2 -26.4 4.8 -30.4Z');c.fillStyle=grad(c,'heaumeJ',()=>lin(c,1,-30,19,-6,[[0,'#1b2150'],[.55,'#37427c'],[1,'#56659e']]));c.fill(hm);
    c.save();c.clip(hm);c.fillStyle='rgba(6,7,28,.5)';c.fill(Pd('M-1 -16L6 -16C6 -8 8 -3 11 1L-1 3Z'));c.fillStyle='rgba(150,168,232,.55)';c.fill(Pd('M12 -35L23 -32C23 -28 22.6 -26 22 -24.6L14.6 -26Z'));
    c.globalAlpha*=.75+.25*fl;c.fillStyle=grad(c,'lueurJ',()=>{const g=c.createRadialGradient(12,-16,1,12,-15,16);g.addColorStop(0,'rgba(255,212,120,.7)');g.addColorStop(.5,'rgba(255,186,96,.24)');g.addColorStop(1,'rgba(255,170,80,0)');return g});c.fillRect(-4,-36,30,40);c.restore();
    const ou=NOVICE.plisse||0;c.save();if(ou>.01){c.translate(12,-17.6+1.500*ou);c.rotate(.1*ou);c.scale(1-.12*ou,1-.8*ou);c.translate(-12,17.6)}
    const f0=Pd('M2.6 -21.6Q12 -23 21.4 -20.2L20.6 -13.6L15.8 -13.8L14.8 -4.6L11.4 -4.6L10.6 -14.2L3.4 -14.8Z');c.fillStyle='#f6b64e';c.fill(f0);c.fillStyle='#fff4c6';c.fill(Pd('M4.2 -20Q12 -21.2 20.2 -18.8L19.6 -15.2L14.4 -15.4L13.5 -6.2L12.6 -6.2L11.8 -15.8L4.8 -16.4Z'));if(cl>.01){c.save();c.globalAlpha*=cl;c.fillStyle='#fffef0';c.fill(f0);c.restore()}c.restore();
    c.fillStyle='rgba(255,222,150,'+(.5+.5*rim)+')';c.fill(Pd('M3 -45.8Q15.8 -46 22 -35.8Q14.4 -43.8 3 -45.8Z'));tr(c,'M-17.4 -8C-19.4 -18 -19.4 -26 -16.4 -31.4M-28.6 -22.4C-29.6 -31 -24 -38.6 -15 -40.6C-10 -44.6 -4 -46.4 2 -46.4','rgba(184,200,255,.85)',1.3)}
  /* bâton de noisetier : écorce, nœuds, une fourche où pend une petite lanterne ; deux vraies feuilles */
  /* petite lanterne de novice : bois et corde, la même que celles pendues sous la grange. Elle ne porte qu'une part du Lumen :
     petite flamme au fond, verre sombre, halo court ; elle grandit un peu quand il s'en sert */
  function lantJ(c,x,y,g,col,an,lamp){
    const q=Math.max(0,Math.min(1,g)),lp=lamp==null?1:Math.max(0,Math.min(1,lamp)),A=rgbOf(col||W.lantern.idle),t=still()?0:clk(),rg=(r,s)=>c.createRadialGradient(0,4,r,0,3,s),al=(a,v)=>'rgba('+a.map(Math.round).join(',')+','+v+')';
    c.save();c.translate(x,y);c.rotate(an);
    if(lp>0){const R=24+30*q,h=rg(1,R);h.addColorStop(0,al(mixA(A,[255,214,150],.5),(.3+.24*q)*lp));h.addColorStop(.4,al(mixA(A,[255,190,110],.5),(.09+.14*q)*lp));h.addColorStop(1,'rgba(255,190,100,0)');c.fillStyle=h;c.beginPath();c.arc(0,3,R,0,6.283);c.fill()}
    /* attache : une boucle de lin fait le tour de la branche (centrée en 0,-30) et retient l'anse commune ; un brin passe derrière l'anse, l'autre devant et dessous */
    const brin=(d,k,l)=>{c.strokeStyle=k;c.lineWidth=l;c.stroke(Pd(d))};c.lineCap='butt';brin('M1.5 -29.6C1.9 -26.4 1.1 -23.6 .2 -22.5','#8f6f54',1.5);
    LB.anse(c,FER||(FER=LB.chaine.de('#5a3d33','#a9826a')),5.4,-13.2,-23.8,1.3,.55);c.lineCap='butt';
    for(const [k,l] of[['#8f6f54',1.9],[LIN,1.2]]){brin('M1.6 -31.5C.7 -30.2 .3 -28.8 .4 -27',k,l);brin('M-.2 -31.9C-1.7 -29.8 -1.7 -25.6 .1 -22.7',k,l)}
    c.fillStyle='#8f6f54';c.fill(Pd('M-2.2 -27.4Q-.2 -28.6 1.7 -27.2Q1.7 -25.7 -.1 -25.5Q-2.1 -25.8 -2.2 -27.4Z'));c.fillStyle=LINC;c.fill(Pd('M-1.9 -27.4Q-.2 -28.3 1.3 -27.2Q-.2 -26.2 -1.9 -27.4Z'));c.lineCap='round';
    c.scale(.83,.83);
    /* verre dépoli, sombre, éclairé d'en bas par la flamme */
    const v=rg(1,17),D=[58,34,40];v.addColorStop(0,al(mixA(D,mixA(A,[255,196,110],.6),(.72+.2*q)*lp),1));v.addColorStop(.5,al(mixA(D,mixA(A,[226,130,64],.7),(.42+.26*q)*lp),1));v.addColorStop(1,al(mixA(D,mixA(A,[150,70,50],.8),(.2+.2*q)*lp),1));c.fillStyle=v;c.fill(Pd('M-9 -10H9L7 11H-7Z'));
    if(lp>.05){const z=(.74+.28*q)*lp,w=Math.sin(t*9)*.9+Math.sin(t*15.7)*.4,h=1+.1*Math.sin(t*23),fl=(a,b,cc)=>{c.fillStyle=cc;c.beginPath();c.moveTo(w*b*z,10-19*h*b*z);c.bezierCurveTo(1.8*a*z,10-12*b*z,5*a*z,10-7*b*z,4*a*z,10-2*b*z);c.quadraticCurveTo(0,11.4,-4*a*z,10-2*b*z);c.bezierCurveTo(-5*a*z,10-6.4*b*z,-1.6*a*z,10-10*b*z,w*b*z,10-19*h*b*z);c.fill()};fl(1.1,1,al(mixA(A,[255,160,70],.5),.8));fl(.75,.72,al(mixA(A,[255,236,180],.7),1));fl(.38,.4,'#fffaf0')}
    /* bois : montants, toit de planches, socle */
    for(const [d,f] of[['M-9.6 -11H-6.6L-5 12H-7.6Z','#a87850'],['M6.6 -11H9.6L7.6 12H5Z','#5c3a30'],['M-3 -20H3L12.6 -10.4H-12.6Z','#94683f'],['M.8 -20H3L12.6 -10.4H4Z','#63422f'],['M-9.4 10.4H9.4L10.4 15H-10.4Z','#8a5f40'],['M3 10.4H9.4L10.4 15H4Z','#583a2c']]){c.fillStyle=f;c.fill(Pd(d))}
    tr(c,'M-12 -10.6H12','#e8c08a',1.1);tr(c,'M-9.2 10.6H8.8','rgba(232,192,138,.75)',.8);tr(c,'M-2.6 -19.6L-11 -11.4','rgba(232,192,138,.6)',.9);tr(c,'M-6.4 -14.6L-4.8 -18','rgba(50,24,22,.5)',.8);
    c.restore()}
  const COURBE=[[0,58,0,46,-4,37,-9.5,27],[-9.5,27,-15.5,17,-19,5,-16.6,-6],[-16.6,-6,-14,-18,-6,-25,3.4,-25.6]];let FER;
  function hampeJ(c,sb,st,gl,col,sw,lamp){
    const a=Math.atan2(st[1]-sb[1],st[0]-sb[0]),L=Math.hypot(st[0]-sb[0],st[1]-sb[1]),lp=lamp==null?1:Math.min(1,lamp);c.save();c.translate(st[0],st[1]);c.rotate(a+PI/2);c.lineCap='round';c.lineJoin='round';
    /* bâton de novice : un seul bois, du pied au bout où pend la lanterne. Il se courbe et s'amincit ; fi, de -1 à 1, passe la courbe de l'autre côté quand le bâton se couche.
       ax : son axe, [x, y, demi-largeur] ; ruban : ce qui court le long du bois, entre deux parts de sa largeur (-1 à gauche, 1 à droite, côté lumière) */
    const fi=-1+2*ez((Math.abs(nr(a+PI/2))-.55)/.6),bz=(p,t)=>{const u=1-t;return[u*u*u*p[0]+3*u*u*t*p[2]+3*u*t*t*p[4]+t*t*t*p[6],u*u*u*p[1]+3*u*u*t*p[3]+3*u*t*t*p[5]+t*t*t*p[7]]};
    const ax=[[0,L,3],[-.3,L*.8,2.5],[.4,L*.62,2.9],[-.1,L*.45,2.5],[0,66,2.7]];
    COURBE.forEach((b,n)=>{for(let q=n?1:0;q<=7;q++){const P=bz(b,q/7);ax.push([P[0]*fi,P[1],2.6-1.3*(n*7+q)/21])}});
    const ruban=(A,u,v,col)=>{const N=A.map((p,q)=>{const o=A[Math.max(0,q-1)],r=A[Math.min(A.length-1,q+1)],x=r[0]-o[0],y=r[1]-o[1],l=Math.hypot(x,y)||1;return[-y/l*p[2],x/l*p[2]]}),P=(q,w)=>[A[q][0]+N[q][0]*w,A[q][1]+N[q][1]*w],n=A.length;
      const cote=(w,d)=>{for(let q=0;q<n-1;q++){const e=d?q:n-1-q,g=d?q+1:e-1,E=P(e,w),G=P(g,w);c.quadraticCurveTo(E[0],E[1],(E[0]+G[0])/2,(E[1]+G[1])/2)}const Z=P(d?n-1:0,w);c.lineTo(Z[0],Z[1])};
      c.fillStyle=col;c.beginPath();const D=P(0,u);c.moveTo(D[0],D[1]);cote(u,1);const F=P(n-1,v);c.lineTo(F[0],F[1]);cote(v,0);c.closePath();c.fill()},
      bois=A=>{ruban(A,-1,1,'#8a5f40');ruban(A,-1,-.3,'#5b3a2b');ruban(A,.3,.82,'#b98957')};
    /* la fourche : le chicot d'une branche coupée, qui sort du bois */
    bois([[-17.2*fi,6,.8],[-18.8*fi,1,1.9],[-20.8*fi,-6,1.6],[-21.6*fi,-10.4,1.5]]);c.fillStyle='#d9ac74';c.beginPath();c.ellipse(-21.7*fi,-10.6,1.6,.8,.16*fi,0,6.283);c.fill();
    /* brindille et ses deux feuilles */
    const X=x=>x*fi,v=still()?0:Math.sin(clk()*3.1)*.6;c.fillStyle='#5b3a2b';c.beginPath();c.moveTo(X(-10.4),26);c.quadraticCurveTo(X(-20),24,X(-24.4),14.4);c.quadraticCurveTo(X(-19.4),20,X(-13),20.4);c.fill();
    c.save();c.translate(X(-4),.8);
    for(const [d,f,n] of[[[-28,12+v,-29,3+v,-21,4+v],'#7f8f4a',[-25,9+v,-26.6,5.4+v]],[[-23,23+v,-30,23-v,-28,15-v],'#5f7440',[-24,18.6,-27.6,20.6]]]){c.fillStyle=f;c.beginPath();c.moveTo(X(-20),14);c.quadraticCurveTo(X(d[0]),d[1],X(d[2]),d[3]);c.quadraticCurveTo(X(d[4]),d[5],X(-20),14);c.fill();
      c.strokeStyle='rgba(40,46,30,.45)';c.lineWidth=.7;c.beginPath();c.moveTo(X(-20),14);c.quadraticCurveTo(X(n[0]),n[1],X(n[2]),n[3]);c.stroke()}c.restore();
    bois(ax);
    /* écorce : nœuds et rides, sur tout le bois */
    c.strokeStyle='rgba(50,24,22,.5)';c.lineWidth=.9;c.beginPath();for(const [x,y] of[[-2.4,L-11],[-.6,L-26]]){c.moveTo(x,y-1.4);c.quadraticCurveTo(x+1.4,y+.6,x+2.8,y-.6)}for(const [q,e] of[[11,.9],[16,.7]]){const P=ax[q];c.moveTo(P[0]-1.9*e,P[1]-1.2*e);c.quadraticCurveTo(P[0]-.6*e,P[1]+.6*e,P[0]+.5*e,P[1]+.2*e)}c.stroke();
    c.fillStyle='rgba(50,24,22,.65)';c.beginPath();c.ellipse(-.4,L-34,1.1,1.9,0,0,6.283);c.fill();
    /* un lien de lin serré à la fourche. [courbe, de, à, demi-largeur, tours] */
    for(const [n,t0,t1,w,k] of[[1,.66,.92,2.3,4]]){const A=[0,.33,.67,1].map(q=>{const P=bz(COURBE[n],t0+(t1-t0)*q);return[P[0]*fi,P[1],w]});ruban(A,-1,1,LIN);ruban(A,-1,-.35,'#a8896b');ruban(A,.3,.8,'#ead7b4');
      const x=A[3][0]-A[0][0],y=A[3][1]-A[0][1],l=Math.hypot(x,y)||1;c.strokeStyle=LINS;c.lineWidth=.8;c.lineCap='butt';c.beginPath();for(let q=1;q<k;q++){const e=q/k,X0=A[0][0]+x*e,Y0=A[0][1]+y*e;c.moveTo(X0+y/l*w-x/l*.7,Y0-x/l*w-y/l*.7);c.lineTo(X0-y/l*w+x/l*.7,Y0+x/l*w+y/l*.7)}c.stroke();c.lineCap='round'}
    /* prise : la bande de lin fait le tour du bois ; chaque tour est bombé et passe sur le précédent */
    const g0=L-46,g1=Math.max(54,L-100);
    if(g0>g1){c.fillStyle=LIN;c.beginPath();c.moveTo(-3.3,g0);c.lineTo(-3.3,g1);c.quadraticCurveTo(0,g1+1.4,3.3,g1-1.4);c.lineTo(3.3,g0-1.4);c.quadraticCurveTo(0,g0+1.4,-3.3,g0);c.fill();c.save();c.clip();c.fillStyle='rgba(96,62,52,.45)';c.fillRect(-3.4,g1-2,2.4,g0-g1+4);c.fillStyle='rgba(255,240,212,.5)';c.fillRect(1.2,g1-2,1.4,g0-g1+4);
      c.strokeStyle=LINS;c.lineWidth=.9;c.beginPath();for(let y=g0-4;y>g1+1;y-=6){c.moveTo(-3.4,y);c.quadraticCurveTo(.4,y+.4,3.4,y-3.4)}c.stroke();c.restore()}
    c.restore();
    /* la lanterne pend d'aplomb, où que soit le bâton ; elle se balance avec lui */
    const ti=nr(a+PI/2),an=ti*.1+sw*1.3,H=[st[0]+Math.sin(ti)*25,st[1]-Math.cos(ti)*25],C=[H[0]-Math.sin(an)*30,H[1]+Math.cos(an)*30];
    lantJ(c,C[0],C[1],gl,col,an,lamp);return C}
  /* grand col de lin bleu, trop large : il tombe en plis sur les épaules */
  function mantJ(c,rim){pc(c,'M-22 -26C-24 -40 -11 -49 3 -49C15 -49.4 24.6 -42 25 -31C22.6 -25.4 18.6 -24.6 14.4 -26.6C9.6 -18.6 -1 -15.4 -9.6 -17.4C-17 -18.4 -21.4 -21 -22 -26Z','#3d50a8',['M-22 -27.2C-19 -22.2 -15 -20.2 -9 -19.2C-1 -17.4 8 -20.6 13.8 -28.6C18.6 -26.4 22.4 -27.4 25 -32.6C22.6 -29.4 18.6 -28.4 13.4 -30.6C8 -22.8 -1 -19.4 -8.6 -21C-15 -22 -19.4 -24 -22 -27.2Z',LIN,'M-23 -26C-23 -41 -10 -50 3 -50L5 -45C-7 -45 -15 -38 -16 -24Z','rgba(160,178,255,.4)','M12 -50L27 -49V-26L14 -27C16 -34 16 -43 12 -50Z','rgba(8,10,42,.36)','M-10 -16C-5 -25 -4 -33 -5 -41L1 -41C3 -31 1 -23 -3 -16Z','rgba(8,10,42,.32)']);
    tr(c,'M-15 -40Q-4 -31 12 -33M-19 -32Q-6 -23 9 -26','rgba(8,10,42,.42)',2.2);tr(c,'M-15 -41.6Q-4 -32.8 12 -34.8M-19 -33.6Q-6 -24.8 9 -27.8','rgba(176,192,255,.45)',1);
    c.fillStyle='rgba(255,222,150,'+(.35+.5*rim)+')';c.fill(Pd('M14 -47.6C22 -44.4 25.6 -38.6 25 -30.8C23.8 -38 20.6 -43.4 14 -47.6Z'))}
  /* ceinture de corde, nouée, ses deux bouts pendent */
  function cordeJ(c){tr(c,'M-13.4 -5.6Q2 -.6 16.2 -5.6',LINS,5);tr(c,'M-13.4 -6.2Q2 -1.2 16.2 -6.2',LIN,3.2);c.save();c.setLineDash([1.2,3]);tr(c,'M-13.4 -6.2Q2 -1.2 16.2 -6.2',LINS,3.2);c.restore();const v=still()?0:Math.sin(clk()*2.3)*1.2;for(const [x,y] of[[5,13],[10.6,9.6]]){const p=new Path2D('M8 -3Q'+(x+1)+' 4 '+(x+v)+' '+y);c.lineCap='round';c.strokeStyle=LINS;c.lineWidth=3;c.stroke(p);c.strokeStyle=LIN;c.lineWidth=1.8;c.stroke(p)}c.fillStyle=LINS;c.beginPath();c.ellipse(8,-3.4,4.2,3.4,.2,0,6.283);c.fill();c.fillStyle=LIN;c.beginPath();c.ellipse(7.8,-3.9,3.3,2.5,.2,0,6.283);c.fill()}
  /* haut de manche : de la toile, pas d'acier */
  function epJ(c,rim){pc(c,'M-9.6 4C-11 -6 -5 -10.6 1 -10.4C8 -10 10.6 -4 9.4 4C5 9 -5 9.6 -9.6 4Z','#4257b2',['M-10 2C-11 -7 -5 -11 1 -10.8C4 -10.6 6 -9.4 7.4 -7.6C0 -8.6 -5.4 -5.4 -6.4 4Z','rgba(176,192,255,.42)','M-9 5C-3 6 5 4 10 -2L11 10H-9Z','rgba(8,10,42,.34)','M-9.8 3.2C-5 7.4 5 7.2 9.6 2.4C5.4 9.6 -5.6 9.8 -9.8 3.2Z',grad(c,'linE',()=>lin(c,-9,0,9,0,[[0,LINC],[.5,LIN],[1,LINS]]))])}
  return{KP:{cape0:'#5c74d6',cape1:'#1d2766',capeL:'#8296ea',rob:'#3a4fa8',braie:'#2a2c50',laiton:'#d8bf94',laitonL:'#fff0cf',laitonS:'#8a6a50',cuir:'#6e4a36',cuirS:'#3a251f'},CL:[12.4,11.6,10],
    tete:teteJ,hampe:hampeJ,mant:mantJ,corde:cordeJ,ep:epJ,doublure:'#33449c',ourlet:[[0,LINC],[.5,LIN],[1,LINS]],jupe:'#cdb083',lin:LIN,linS:LINS,linL:'#8d7464',tours:[.4,.58,.76,.93],
    botte:'M-5.4 -.6L-6.2 3Q-7 6 -6 7.6L13.6 7.6Q15 3.4 8.6 1.6Q4.8 .6 4.6 -2.4Q0 .6 -5.4 -.6Z',get main(){return NOVICE.main}}};
