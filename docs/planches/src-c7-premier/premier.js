/* Le Premier. Il regarde à gauche, origine au sol entre les pieds. Un seul corps articulé : assis, debout, lanterne levée, main qui tremble.
   Ce qui le distingue de Vharos (voûté, chauve, longue barbe, robe de laine, violet) : droit, cheveux ras rejetés en arrière, barbe courte, armure de Veilleur, cape blanchie doublée du bleu de l'ordre.
   Il tient une chaîne par-dessus l'épaule : depuis le premier jour, ses bras retiennent quelque chose. */
const PR=(()=>{const {T,P,piece,cale,pose,bz,etoffe,galon,cligne,tic,chaine,main,poing,coude,osP,TAU,cl,ez,lp,rn,lg,poly,B,ligne,brise}=K6,{lanterne,pouls,embleme,TISSU}=K7;
const Q={},m2=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
/* ---------- tête ---------- base du cou à l'origine ; j : version jeune, pour le portrait */
const VIS='M-19 -41Q-21 -53 -11 -60Q4 -67 17 -58Q25 -48 22 -32Q19 -17 11 -8Q0 0 -12 -3Q-19 -5 -19 -12Q-20.5 -15 -19.500 -18Q-20 -19.5 -23.500 -19.500Q-26 -21.5 -23.800 -27Q-20.5 -34 -19 -41Z';
const CHEV='M-18 -46Q-21 -58 -9 -66Q8 -73 22 -64Q33 -54 30 -38Q29 -25 22 -14Q18 -20 15 -26Q13 -30 14 -38Q8 -39 7 -46Q-2 -53 -18 -46Z';
const BARB='M12 -30Q15 -13 5 -2Q-5 8 -16 7Q-23 4 -22 -5Q-21.5 -11 -18 -14.500Q-12 -16 -7 -12Q-1 -13 2 -20Q4 -27 7 -31Z';
const tete=j=>cale(100,110,52,88,c=>{const po=j?'brun':'poil',a=j?-.12:0;
  piece(c,'M-11 -12L14 -20L20 10L-15 10Z',.34,{r:'peau7',w:2});
  for(const [x0,y0,x1,y1] of [[4,-14,-5,6],[10,-16,5,8]])ligne(c,[[x0,y0],[lp(x0,x1,.5)-1,lp(y0,y1,.5)],[x1,y1]],T('peau7',.12,.7),1.400);
  piece(c,VIS,.62,{r:'peau7',w:3.600,n:5,sur(){
    c.fillStyle=T('peau7',.24,.55);c.fill(P('M7 -48Q18 -46 20 -30Q15 -14 3 -5L-4 -10Q5 -18 4 -30Q3 -40 7 -48Z'));
    if(!j){c.fillStyle=T('peau7',.14,.6);c.fill(P('M-6 -25Q2 -25 4 -18Q0 -12 -6 -12Q-4 -18 -6 -25Z'))}
    c.fillStyle=T('peau7',.12,.8);c.fill(P('M-19 -40Q-10 -42.500 -1 -38.500Q0 -32 -7 -30Q-15 -29.500 -18.500 -33.500Z'));
    c.fillStyle=T('peau7',1,.75);c.fill(P('M-17 -53Q-8 -61 5 -60Q-6 -55 -14 -46Z'));c.fillStyle=T('peau7',.94,.75);c.fill(P('M-15 -27.500Q-8 -28.500 -3 -25Q-9 -20.500 -14 -22.500Z'));
    if(!j)for(const [d,q] of [['M-16 -49.500Q-8 -52 1 -48.500',.45],['M-15 -46.500Q-8 -48.500 2 -45',.4],['M4 -36Q8 -36.500 11 -39M4 -33.500Q8 -33 12 -34',.55],['M-13.500 -22Q-9 -20 -8 -14',.6],['M-12 -28Q-7 -27 -3 -29.500',.55]]){c.strokeStyle=T('peau7',.06,q);c.lineWidth=1.100;c.lineCap='round';c.stroke(P(d))}}});
  /* nez droit */poly(c,[[-19,-40],[-14,-35],[-14.500,-23],[-18,-19.500],[-23.500,-19],[-25.500,-22.500]],T('peau7',.6));poly(c,[[-19,-40],[-16.800,-36],[-19.500,-25],[-25.500,-22.500],[-23.600,-28]],T('peau7',.97));brise(c,[[-23.800,-19.200],[-19,-19.600],[-15,-22]],T('peau7',.04,.85),1.300);
  /* oreille */c.fillStyle=T('peau7',.5);c.beginPath();c.ellipse(11,-33,4.200,7,-.2,0,TAU);c.fill();c.strokeStyle=T('peau7',.88);c.lineWidth=1.300;c.beginPath();c.ellipse(11,-33,3.800,6.600,-.2,2.400,5.400);c.stroke();c.fillStyle=T('peau7',.14);c.beginPath();c.ellipse(11.300,-32.600,1.700,3.700,-.2,0,TAU);c.fill();
  /* barbe courte, taillée */piece(c,BARB,.6+a,{r:po,w:2.600,n:4,t:0});{const r=rn(17);for(let i=0;i<22;i++){const u=r(),x=lp(8,-18,u),y=lp(-20,-3,Math.pow(u,.7))+(r()-.5)*9,l=5+r()*4;ligne(c,[[x,y],[x-1.500,y+l*.5],[x-3-u*1.500,y+l]],T(po,(i%3?.92:.24)+a,.75),1)}}
  ligne(c,[[-19,-13.200],[-13,-12.600],[-8,-10]],T('peau7',.05),1.300);{const L=[[-18.500,-18],[-13,-18],[-8,-15],[-5,-8]];ligne(c,L,T(po,.3+a),4.400);ligne(c,L.map(q=>[q[0]-.5,q[1]-.8]),T(po,.84+a),2.600);ligne(c,[[-19,-17.500],[-21,-15],[-21.500,-10]],T(po,.8+a),2.200)}
  /* cheveux ras, rejetés en arrière */piece(c,CHEV,.62+a,{r:po,w:3.400,n:5,t:0});for(const [L,v] of [[[[-14,-50],[-2,-61],[14,-60],[26,-46]],.95],[[[-16,-53],[-4,-66],[12,-66],[26,-54]],1],[[[-4,-53],[8,-56],[18,-48],[24,-34]],.3],[[[4,-50],[14,-50],[20,-40],[22,-22]],.88],[[[10,-46],[16,-42],[18,-32],[20,-20]],.26],[[[16,-60],[25,-54],[28,-42],[26,-28]],.4]]){const N=[];for(let i=0;i<=8;i++)N.push(bz(L,i/8));ligne(c,N,T(po,v+a,.85),1.500)}
  /* sourcil */poly(c,[[-21,-41],[-13,-44.500],[-1,-41.500],[-2.500,-38.500],[-12,-41],[-19.500,-38]],T(po,.5+a));brise(c,[[-21,-41],[-13,-44.500],[-1,-41.500]],T(po,1+a),1.200)},3);
function visage(c,t,o){pose(c,o.j?Q.tj:Q.t);const k=(o.clos==null?1:1-o.clos)*cligne(t,5.300,1.400),ry=o.ry||0;
  if(k>.15){c.fillStyle=T('poil',.95);c.beginPath();c.ellipse(-10,-34.600,3.900,2.200*k,-.05,0,TAU);c.fill();c.fillStyle=T('nuit',.5);c.beginPath();c.arc(-11.200+(o.rx||0),-34.600+ry,1.900*k,0,TAU);c.fill();c.fillStyle='#fff';c.fillRect(-12.200+(o.rx||0),-35.800+ry,1,1)}
  if(o.oe>0&&k>.15){/* possédé : l'œil devient une éclipse */c.globalAlpha=o.oe;LB.da.glow(c,-10.6,-34.6,13,'235,235,255',.8);c.fillStyle='#fff';c.beginPath();c.ellipse(-10.4,-34.6,4.6,3.4*k,-.05,0,TAU);c.fill();c.fillStyle='#030207';c.beginPath();c.ellipse(-10.6,-34.6,2.7,2.7*k,0,0,TAU);c.fill();c.globalAlpha=1}
  ligne(c,[[-15,-35],[-10,-37.100*k+(1-k)*-33.400],[-4.800,-34.400]],T('peau7',.03),1.500)}
/* ---------- armure ---------- */
/* buste : bassin à l'origine */
const buste=()=>cale(100,110,50,92,c=>{
  piece(c,'M-23 4Q-27 -24 -28 -44Q-26 -64 -10 -68L18 -70Q31 -62 31 -42Q29 -20 25 4Z',.46,{r:'acier7',w:4,n:6});
  for(const Y of [-14,-24])for(const [w,v,d] of [[2.200,.05,0],[1,.85,1.500]])ligne(c,[[-26,Y-1+d],[0,Y+5+d],[28,Y-3+d]],T('acier7',v,.8),w);
  /* tabard : le blanc de l'ordre, l'emblème */piece(c,'M-19 -58L-1 -56L13 -60L14 -30L13 4L-17 4L-19 -28Z',.74,{r:'ivoire',w:3.200,n:5});galon(c,[[-19,-57],[-19.500,-28],[-17.500,4]],1.700,.52,'or7');galon(c,[[13,-59],[14,-28],[13,4]],1.700,.42,'or7');for(const L of [[[-9,-22],[-10,-10],[-8,3]],[[5,-20],[6,-9],[4,3]]])ligne(c,L,T('ivoire',.36,.7),1.500);/* l'emblème, tissé dans ses plis */c.save();c.clip(P('M-19 -58L-1 -56L13 -60L14 -30L13 4L-17 4L-19 -28Z'));c.globalAlpha=.5;const SB=etoffe(c,[[[-18,-59],[-18.4,-40],[-18,-18],[-16,5]],[[12,-60],[13,-40],[13,-18],[12,5]]],5,{r:'ivoire',seed:23,v:u=>.78-.16*u,f:.5,ar:1});c.globalAlpha=1;LB.tisse.etoffe(c,TISSU,SB,{...TISSU,ton:l=>T('or7',cl(.27+l*.7)),s:1.05,u:.5,y:-34,relief:.35});c.restore();
  /* gorgerin */piece(c,'M-19 -62Q-4 -53 17 -61L15 -73Q-2 -67 -16 -72Z',.6,{r:'acier7',w:2.200});galon(c,[[-19,-62],[-3,-55.500],[17,-61]],1.700,.5,'or7')},2.800);
const ceinture=()=>cale(80,34,40,14,c=>{piece(c,'M-24 -5Q0 2 26 -6L26 3Q0 11 -24 4Z',.3,{r:'corne',w:2});piece(c,'M-11 -4L4 -4L4 7L-11 7Z',.56,{r:'or7',w:1.600});c.fillStyle=T('corne',.1);c.fillRect(-7,-.5,7,4);
  /* anneau du serment : encore lisible, lui n'a rien oublié */for(const [w,v] of [[4,.05],[2.200,.6],[.8,.95]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.arc(18,8,5.500,0,TAU);c.stroke()}},2.800);
/* épaulière : trois lames, bord de laiton */
const epaule=f=>cale(70,60,35,34,c=>{const v=f?.32:.56;for(const [y,w,h] of [[14,19,10],[6,21.500,11]])piece(c,`M${-w} ${y-h}Q0 ${y-h-7} ${w} ${y-h}Q${w+2} ${y} ${w-3} ${y+3}Q0 ${y-3} ${-w+3} ${y+3}Q${-w-2} ${y} ${-w} ${y-h}Z`,v-.08,{r:'acier7',w:2.200});
  piece(c,'M-22 -2Q-22 -22 -2 -24Q20 -23 23 -3Q12 2 0 0Q-12 -1 -22 -2Z',v,{r:'acier7',w:3.200,n:5});galon(c,[[-22,-2],[0,-.5],[23,-3]],1.800,f?.36:.56,'or7');embleme(c,0,-11,.62,f?.4:.7)},2.800);
/* bottes : pointe vers la gauche */
const botte=f=>cale(60,70,34,60,c=>{const v=f?.24:.42;piece(c,'M-9 -44Q0 -48 10 -44L9 -10L11 0L-24 0Q-26 -7 -14 -11L-9 -16Z',v,{r:'acier7',w:2.800,n:5});poly(c,[[-24,0],[11,0],[11,2],[-24,2]],T('acier7',.02));for(const Y of [-14,-9])ligne(c,[[-13,Y+1],[-3,Y-1],[9,Y]],T('acier7',.06,.8),1.200);piece(c,'M-11 -50Q0 -57 12 -50Q12 -40 1 -36Q-10 -40 -11 -50Z',v+.12,{r:'acier7',w:2});galon(c,[[-9,-33],[0,-31],[9.500,-33]],1.500,f?.3:.5,'or7')},2.800);
function os(c,A,Z,wa,wm,wz,r,v,far){const q=osP(A,Z,wa,wm,wz);piece(c,q.d,v,{r,w:2.200,t:.4,far});return q}
/* avant-bras : canon de plates, trois lames */
function canon(c,E,H,v,far){const q=os(c,E,H,8.500,9.500,7,'acier7',v,far);for(const u of [.2,.5,.8]){ligne(c,[q.at(u,8.400),q.at(u+.04,0),q.at(u,-8.400)],T('acier7',.05,.75),1.300)}ligne(c,[q.at(.94,7.300),q.at(.98,0),q.at(.94,-7.300)],T('or7',far?.4:.6),2);
  c.fillStyle=T('acier7',v-.2);c.beginPath();c.arc(E[0],E[1],8.600,0,TAU);c.fill();c.fillStyle=T('acier7',v+.1);c.beginPath();c.arc(E[0]-1.300,E[1]-1.500,6.400,0,TAU);c.fill();c.fillStyle=T('acier7',v+.4);c.beginPath();c.arc(E[0]-3,E[1]-3.300,2.200,0,TAU);c.fill()}
/* cuisse : tôle articulée sur la maille */
function cuisse(c,A,Z,v,far){const q=osP(A,Z,14,14,10.500);piece(c,q.d,v-.08,{r:'acier7',w:2.600,t:.5,far});for(const [u,w] of [[.2,13.500],[.42,13],[.64,12]]){ligne(c,[q.at(u-.03,w),q.at(u+.05,0),q.at(u-.03,-w)],T('acier7',.03,.8),1.600);ligne(c,[q.at(u,w),q.at(u+.08,0),q.at(u,-w)],T('acier7',v+.34,.55),1)}}
/* étoffe d'une pièce : L courbes, comme etoffe, plis larges */
const plis=(c,L,n,o)=>etoffe(c,L,n,{f:.8,ar:1.700,...o});
/* ---------- le corps ----------
   tir 0 à 1 : l'Umbryn tire sur la chaîne, il se cale en arrière ; assis 0 à 1 ; lev : lanterne levée ; tr : main qui tremble ; av : élan pour se lever ; pas : appui du pied avant ; vent : la cape prend l'air ; flux : lumière qui court dans la chaîne */
const DB={b:[0,-112],pl:[-34,0],pp:[27,0]},AS={b:[30,-62],pl:[-40,0],pp:[-8,0]};
function premier(c,x,y,t,o){o=o||{};const S=o.assis||0,av=o.av||0,lv=o.lev||0,tir=o.tir||0,E1=o.s||1.180,g=Math.sin(t*1.250),b=g*1.300,tr=o.tr||0,jx=tr*Math.sin(t*43)*1.500,jy=tr*Math.cos(t*37)*1.200,W=o.vent==null?.45:o.vent;c.save();c.translate(x,y);c.scale(E1,E1);
  const Bs=m2(DB.b,AS.b,S),bx=Bs[0]+(o.bx||0)+Math.sin(t*.6)*1.200*(1-S)-16*av,by=Bs[1]+.5*b*(1-S)+(o.by||0)+5*tir,A=lp(-.1,-.03,S)-.62*av+.05*lv+(o.a||0)-.075*tir+.010*g,ca=Math.cos(A),sa=Math.sin(A);
  const V=(X,Y)=>[bx+X*ca-Y*sa,by+X*sa+Y*ca],repB=f=>{c.save();c.translate(bx,by);c.rotate(A);f();c.restore()};
  const fl=m2(DB.pl,AS.pl,S),fp=m2(DB.pp,AS.pp,S),an=o.anneau||[150,-10],hs=b*.6;const PL_=o.pl||[...fl,0],PP_=o.pp||[...fp,0];fl[0]=PL_[0];fl[1]=PL_[1];fp[0]=PP_[0];fp[1]=PP_[1];
  c.fillStyle='rgba(8,9,24,.45)';c.beginPath();c.ellipse(lp(14,14,S),1.500+(o.sol||0)/E1,lp(76,72,S)*(1-.004*(o.sol||0)),6,0,0,TAU);c.fill();
  /* jambes : genoux au-dessus des bottes */const hl=[bx-8,by+6],hp=[bx+11,by+6],/* le genou suit la botte quand elle pivote */gen=(f,dx,a)=>[f[0]+dx*Math.cos(a||0)+55*Math.sin(a||0),f[1]+dx*Math.sin(a||0)-55*Math.cos(a||0)],kl=gen(fl,3-2*S,PL_[2]),kp=gen(fp,2-2*S,PP_[2]);
  /* cape */const v0=V(-22,-66),v1=V(28,-68),q=(u,k)=>Math.sin(t*(1.100+W*.7)-u*2.600)*(2+7*W)*(k||1),so=lp(-1,-4,S),dr=lp(0,-44,S),w2=W*(1-.6*S);
  /* suspendu (pend 0 à 1) : l'étoffe tombe droit sous les épaules ; lag(u) : retard sur le corps, de l'épaule (0) à l'ourlet (1) ; gon : l'air qui l'ouvre (+) ou la plaque (-) */
  const pk=o.pend||0,gn=o.gon||0,lag=o.lag||(()=>0),on=(u,i)=>Math.sin(t*1.500-u*3.400+i*.9)*(.6+2.600*u)*u,tb=(L,i,a,b,h)=>pk<=0&&!gn?L:L.map((p,j)=>{const u=j/3,X=lp(L[0][0],bx+lp(a,b,Math.pow(u,.8)),Math.min(1,u*1.600))+gn*(b+14)*.75*u*u,Y=lp(L[0][1],h,u)-Math.max(0,gn)*u*u*(10+Math.max(0,b)*.45);return j?[lp(p[0],X+lag(u)*(.6+.4*u)+on(u,i),pk),lp(p[1],Y+on(u,i+2)*.5,pk)]:p});
  const bord=tb([v1,[v1[0]+26,v1[1]+20],[bx+58+dr+44*w2+q(.6),by+10-10*w2+q(1.200,.5)],[bx+104+dr*1.600+64*w2+q(1.400,1.500),so-26*w2+q(1.900,.7)-Math.max(0,q(1.400))*.5]],5,60,82,3);
  /* l'intérieur, bleu de l'ordre, derrière les jambes */plis(c,[tb([v0,[v0[0]-4,v0[1]+36],[bx-26,by+10],[bx-lp(22,2,S)+q(.2,.4),so-4]],0,-25,-21,-16),tb([V(0,-60),[bx+4,by-20],[bx+6,by+30],[bx+16,so-2]],1,4,10,-9),tb([V(20,-60),[bx+30,by-26],[bx+44+dr*.5,by+30],[bx+58+dr+q(.8,.6),so-3]],2,24,28,-6)],6,{r:'nuit',seed:29,v:u=>.3-.08*u,pt:4,f:.5});
  plis(c,[tb([V(8,-68),[bx+20,by-40],[bx+18+q(.1,.4),by+24],[bx+30+dr*.4+q(.5,.6),so]],3,8,14,2),tb([V(18,-70),[bx+36,by-42],[bx+38+dr*.6+16*w2+q(.3,.7),by+20],[bx+62+dr+24*w2+q(.9),so-8*w2+q(1.300,.3)]],4,36,50,6),bord],6,{r:o.cr||'ivoire',seed:o.cr?31:23,v:u=>.64-.24*u,pt:9,ar:2.200});
  /* le bord proche se retourne : doublure bleue */{const G=[],H_=[];for(let i=0;i<=16;i++){const u=i/16,p=bz(bord,u),w=1+13*Math.pow(Math.sin(Math.PI*Math.min(1,u*.97+.03)),.7)*(.5+.7*u);G.push([p[0]-w,p[1]+2+3*u]);H_.push(p)}poly(c,[...H_,...G.slice().reverse()],T('nuit',.26));poly(c,[...H_,...G.map((p,i)=>[lp(p[0],H_[i][0],.45),lp(p[1],H_[i][1],.45)]).reverse()],T('nuit',.46));ligne(c,H_,T('nuit',.88,.9),1.500);ligne(c,G,T('or7',.6,.8),1.200)}
  /* bras lointain : derrière le buste */const Sl=V(-20,-56),Hl=o.h2||m2(m2([-66+Math.sin(t*.8)*1.500,-128+b],[-70,-184+b],lv),[-58,-84+b*.5],S*(1-lv)),El=o.mn?[Hl[0]+19,Hl[1]+30]:coude([Sl[0],Sl[1]+hs],Hl,33,33,-1),al2=Math.atan2(Hl[1]-El[1],Hl[0]-El[0]),lt=(o.lant==null?1:o.lant)*pouls(t,1);
  cuisse(c,hl,[kl[0],kl[1]-1],.26,1);pose(c,Q.bl,fl[0],fl[1],PL_[2],1.180);
  os(c,Sl,El,9.500,10,8.500,'nuit',.3,1);pose(c,Q.el,Sl[0]-1,Sl[1]-2+hs,A-.22,.86);
  /* pan arrière du tabard, sous la tassette */plis(c,[[V(4,2),[bx+10,by+20],[lp(hp[0],kp[0],.7)+4,lp(by,kp[1],.6)],[kp[0]+7+q(.5,.3),lp(-44,-30,S)]],[V(27,0),[bx+31,by+18],[kp[0]+20,lp(by,kp[1],.8)],[kp[0]+26+8*w2+q(1,.5),lp(-40,-26,S)]]],4,{r:'nuit',seed:47,v:u=>.44-.12*u,pt:5});
  pose(c,Q.bp,fp[0],fp[1],PP_[2],1.180);cuisse(c,hp,[kp[0],kp[1]-1],.44);
  /* pan avant : long, brodé, il pend entre les jambes */{const m=(kl[0]+kp[0])/2,bas=lp(-24,-20,S),L=[[V(-17,2),[bx-19-10*S,by+16-6*S],[lp(bx-16,kl[0]+14,.35+.4*S),lp(by,bas,.55)-4*S],[lp(m-14,kl[0]+12,S)+q(.4,.35),bas]],[V(12,3),[bx+13-8*S,by+18-6*S],[lp(bx+12,m+16,.35+.4*S),lp(by,bas,.55)-2*S],[lp(m+16,kp[0]-2,S)+q(.9,.35),bas+3]]];const SP=plis(c,L,4,{r:'ivoire',seed:41,v:u=>.8-.18*u,pt:0,f:.6});
    for(const e of L){const N=[];for(let i=0;i<=8;i++)N.push(bz(e,i/8));galon(c,N,1.600,.5,'or7')}const Z=[bz(L[0],.93),bz(L[1],.93)];galon(c,[Z[0],[(Z[0][0]+Z[1][0])/2,(Z[0][1]+Z[1][1])/2+2],Z[1]],2.200,.55,'or7');const z0=bz(L[0],1),z1=bz(L[1],1);for(let i=0;i<=7;i++)ligne(c,[[lp(z0[0],z1[0],i/7),lp(z0[1],z1[1],i/7)-1],[lp(z0[0],z1[0],i/7)+q(1.200,.2),lp(z0[1],z1[1],i/7)+7]],T('or7',.62),1.200);
    /* l'emblème, pris entre les deux lisières, à sa hauteur dans l'étoffe */LB.tisse(c,TISSU,(a,b)=>{const v=.7+b*.95/74,u=cl(.5+a*.95/31),A=bz(L[0],v),Z=bz(L[1],v);let i=0;while(i<SP.V.length-1&&u>SP.U[i+1])i++;const [d,r]=LB.tisse.pli((u-SP.U[i])/(SP.U[i+1]-SP.U[i]));return[lp(A[0],Z[0],u),lp(A[1],Z[1],u)+r*.3,SP.V[i]-.71+d]},TISSU)}
  repB(()=>{c.scale(1+.005*g,1+.008*g);pose(c,Q.buste);
    /* tassettes */piece(c,'M8 0L29 -4Q34 10 31 22L17 25Z',.5,{r:'acier7',w:2.400});galon(c,[[17,25],[24,24],[31,22]],1.500,.5,'or7');piece(c,'M-24 0L-13 2L-15 22L-29 18Z',.56,{r:'acier7',w:2.400});galon(c,[[-29,18],[-22,21],[-15,22]],1.500,.6,'or7');pose(c,Q.cein);
    /* col de la cape, haut derrière la nuque */piece(c,'M10 -66L33 -60Q43 -76 41 -95Q29 -92 17 -86Z',.36,{r:'nuit',w:2.600});piece(c,'M24 -62L37 -57Q46 -76 42 -96Q36 -84 30 -78Z',.62,{r:o.cr||'ivoire',w:2.200})});
  /* tête */const N=V(1,-71+hs*.6),ra=(o.ra||0)+.02*Math.sin(t*.7)-A*.75-.06*lv-.03*tr;c.save();c.translate(...N);c.rotate(ra);c.scale(.8,.8);visage(c,t,{clos:o.clos,rx:o.rx,ry:o.ry||0,j:o.j,oe:o.oe});c.restore();
  /* mantelet */repB(()=>{piece(c,'M-25 -65Q-14 -56 0 -56Q16 -58 27 -68L33 -56Q16 -43 -2 -43Q-20 -45 -29 -54Z',.84,{r:o.cr||'ivoire',w:2.600,n:5});galon(c,[[-29,-54],[-16,-46],[-2,-43.500],[16,-46],[32,-56]],1.600,.55,'or7');for(const [X,Y,v] of [[-17,-54,.74],[17,-55,.62]]){c.fillStyle=T('or7',.06);c.beginPath();c.arc(X+.6,Y+.8,6,0,TAU);c.fill();c.fillStyle=T('or7',v);c.beginPath();c.arc(X,Y,4.800,0,TAU);c.fill();c.fillStyle=T('nuit',.4);c.beginPath();c.arc(X-.3,Y-.3,2.300,0,TAU);c.fill();c.fillStyle='#fff';c.fillRect(X-1.400,Y-1.600,1.100,1.100)}});
  /* lanterne : le blanc d'origine */
  if(o.mn){MN.leve(c,Hl[0],Hl[1],-.5,.8,1,{v:.64,part:1});canon(c,El,MN.poignet('leve',Hl[0],Hl[1],-.5,.8,1),.36,1)}if(!o.sansL)lanterne(c,Hl[0]-(o.mn?0:9),Hl[1]+(o.mn?3:5),1.180,.25+.75*lt,'VII',{t,a:Math.sin(t*1.200)*.06+(o.bal||0),r:92});
  /* mn : mains des portraits (mains.js) */if(o.mn){MN.leve(c,Hl[0],Hl[1],-.5,.8,1,{v:.64,part:2})}else{poing(c,Hl[0]-Math.cos(al2)*3,Hl[1]-Math.sin(al2)*3,al2,-1,{v:.64,k:.68,m:'peau7'});canon(c,El,m2(El,Hl,.93),.36,1)}
  if(!o.sansL&&lt>.1){c.save();c.globalCompositeOperation='screen';LB.da.glow(c,lp(Hl[0],N[0],.5),lp(Hl[1]+30,N[1]-16,.5),56,'225,236,255',.3*lt);c.restore()}
  /* bras proche, chaîne sur l'épaule */const Sp=V(24,-56+hs),ch=V(3,-34),Hp=o.h||[lp(ch[0],2,S)+jx,lp(ch[1],-74+b*.4,S)+jy],Ep=o.mn?[Sp[0]+9,Sp[1]+31]:coude(Sp,Hp,32,31,-1),pt=V(29,-74+hs),ap=Math.atan2(Hp[1]-Ep[1],Hp[0]-Ep[0]);
  const dos=[pt,[pt[0]+20,pt[1]+2],[lp(pt[0],an[0],.62),Math.min(-8,lp(pt[1],an[1],.52)+lp(8,64,S)+2.500*g-26*tir+1.6*tir*Math.sin(t*47))],an],dev=[[Hp[0]+1,Hp[1]-2],[lp(Hp[0],pt[0],.2),lp(Hp[1],pt[1],.62)],[pt[0]-15,pt[1]],pt];
  if(!o.sansC)chaine(c,dos,8.400,Math.round(Math.hypot(pt[0]-an[0],pt[1]-an[1])/12+2*S),.46);
  /* tir : la bête tire, son ombre remonte sur les maillons ; le blanc la repousse */if(!o.sansC&&tir>.03){const L=[];for(let i=0;i<=16;i++){const k=1-.42*tir*i/16,p=bz(dos,k);L.push([p[0]+Math.sin(i*1.5-t*5)*3.4*(1-i/16),p[1]+Math.cos(i*1.5-t*5)*4*(1-i/16)])}for(let i=0;i<16;i++)ligne(c,[L[i],L[i+1]],'rgba(9,6,22,.9)',6.500*(1-i/16)+.6)}
  os(c,Sp,Ep,10.500,11,9,'nuit',.46);pose(c,Q.ep,...V(27,-61+hs),A+.14,1.060);
  if(!o.sansC){chaine(c,dev,8.400,5,.54);const L=lp(38,26,S),sw=Math.sin(t*1.300)*3;chaine(c,[[Hp[0],Hp[1]+6],[Hp[0]-1,Hp[1]+6+L*.4],[Hp[0]+sw*.7,Hp[1]+6+L*.7],[Hp[0]+sw,Hp[1]+6+L]],8,4,.54);
    /* à chaque battement, un peu de blanc quitte la lanterne et descend dans la chaîne : c'est ce qui tient le sceau */
    if(o.flux!==0){const u=((t*2.700+1.571)/TAU%1+1)%1,F=o.flux==null?1:o.flux;c.save();c.globalCompositeOperation='screen';for(const [L,a,z] of [[dev,0,.24],[dos,.24,1]])for(let i=0;i<9;i++){const k=(u*1.150-i*.016-a)/(z-a);if(k<0||k>1)continue;const p=bz(L,k);LB.da.glow(c,p[0],p[1],15-i,'236,242,255',(.85-i*.09)*F)}c.restore()}}
  if(o.mn){/* la main sur le coeur : le Serment */const w=V(12,-26);MN.repos(c,w[0],w[1]+b*.3,Math.PI+.3,.8,1,{v:.66,pl:-.25});canon(c,Ep,[w[0]+2,w[1]+1+b*.3],.52)}else{poing(c,Hp[0]-Math.cos(ap)*8,Hp[1]-Math.sin(ap)*8,ap,1,{v:.68,k:.78,m:'peau7'});canon(c,Ep,m2(Ep,[Hp[0]-Math.cos(ap)*8,Hp[1]-Math.sin(ap)*8],.96),.52)}
  c.restore();const M=p=>[x+p[0]*E1,y+p[1]*E1];return{lan:[x+(Hl[0]-9)*E1,y+(Hl[1]+40)*E1],lt,att:[M(Hl),M([Sl[0]-2,Sl[1]-12]),M([N[0]+8*Math.cos(ra)+44*Math.sin(ra),N[1]-52*Math.cos(ra)]),M([Sp[0]+3,Sp[1]-22]),M(Hp)]}}
function init(){Q.t=tete(0);Q.tj=tete(1);Q.buste=buste();Q.cein=ceinture();Q.ep=epaule(0);Q.el=epaule(1);Q.bp=botte(0);Q.bl=botte(1)}
return{Q,init,premier,visage,os,canon,m2,tete}})();
