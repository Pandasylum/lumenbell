/* Le Désenchaîné : la tenue de l'ordre (capuche, heaume à fente en T, mantelet, épaulière, tabard à la lanterne, bottes), en géant, prise dans la cendre durcie.
   Il tient sa barre comme le Veilleur tient son bâton. Repère : origine entre les pieds, il regarde à gauche. */
const DZ=(()=>{const {T,piece,croute,volume,etoffe,galon,fente,depot,nappe,lanterne,chaine,bz,lp,cl,rn,lg,poly,B,ligne,brise,TAU}=K5,kM=m=>Math.min(LB.dpr,m||2);
const seg=(A,Z,wa,wm,wz)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),u=[(Z[0]-A[0])/l,(Z[1]-A[1])/l],n=[-u[1],u[0]],at=(k,w)=>[A[0]+u[0]*l*k+n[0]*w,A[1]+u[1]*l*k+n[1]*w],f=q=>q[0].toFixed(1)+' '+q[1].toFixed(1);
  return{d:`M${f(at(0,wa))}Q${f(at(.4,wm*1.12))} ${f(at(1,wz))}L${f(at(1,-wz))}Q${f(at(.4,-wm*1.12))} ${f(at(0,-wa))}Z`,at,bb:[Math.min(A[0],Z[0])-wm,Math.min(A[1],Z[1])-wm,Math.abs(A[0]-Z[0])+2*wm,Math.abs(A[1]-Z[1])+2*wm]}};
const J={S:[96,-244],E:[142,-176],H:[134,-116],S2:[-84,-236],E2:[-124,-166],H2:[-164,-200],PR:[-164,0]};
const cale=(w,h,ox,oy,f,k)=>{const L=LB.cacheLayer(w,h,c=>{c.translate(ox,oy);f(c)},{k:kM(k)});L._b=[-ox,-oy,w,h];return L},pose=(c,L)=>c.drawImage(L,...L._b);
const NB={ox:200,oy:360,w:560,h:380};
/* lumière qui passe sous la cendre : fissures seulement, plus vives près du cœur (Cendre-Argent) */
const coeur=k=>k?((x,y)=>{const d=Math.hypot((x+6)/120,(y+206)/150);return cl(1.25-d)*k*(.7+.3*Math.sin(x*.05+y*.09))}):null;
function bras(c,A,E,H,v,o){let s=seg(A,E,27,32,24);piece(c,s.d,s.bb,v,{...o,seed:11,croute:1,q:14});
  s=seg(E,H,23,28,18);piece(c,s.d,s.bb,v+.03,{...o,seed:23,croute:1,q:13});
  /* canon : deux liens de l'ordre, ternis */for(const k of [.36,.82]){const a=s.at(k,k<.5?26:21),b=s.at(k,k<.5?-26:-21),m=s.at(k+.05,0);galon(c,[a,m,b],3,o.far?.3:.46)}
  /* coudière */piece(c,`M${E[0]-26} ${E[1]-10}Q${E[0]-2} ${E[1]-32} ${E[0]+26} ${E[1]-11}Q${E[0]+30} ${E[1]+12} ${E[0]+6} ${E[1]+25}Q${E[0]-23} ${E[1]+19} ${E[0]-26} ${E[1]-10}Z`,[E[0]-27,E[1]-31,56,58],v+.02,{...o,w:5,croute:1,q:18,seed:31})}
function fer(c,x,y,a,rx,far){c.save();c.translate(x,y);c.rotate(a);piece(c,`M${-rx} -8Q0 -2 ${rx} -8L${rx} 8Q0 15 ${-rx} 8Z`,[-rx,-9,2*rx,22],far?.34:.5,{r:'fer',w:2,sx:-1});ligne(c,[[-rx+1,-7],[0,-1.5],[rx-1,-7]],T('fer',.92,.8),1.2);for(const q of [-rx*.55,rx*.5]){c.fillStyle=T('fer',.06);c.beginPath();c.arc(q,3.6,2.6,0,TAU);c.fill();c.fillStyle=T('fer',.8);c.beginPath();c.arc(q-.5,3,1.5,0,TAU);c.fill()}c.restore()}
/* gant : quatre doigts épais qui se ferment sur une hampe */
function poing(c,x,y,a,v,o){c.save();c.translate(x,y);c.rotate(a);piece(c,'M-19 -15L12 -18Q21 -14 21 -2L19 14Q4 21 -14 17Q-23 6 -19 -15Z',[-23,-18,44,38],v,{...o,w:3.4});for(let i=0;i<4;i++){const q=-15+i*8.6;piece(c,`M${q} -3Q${q+4} -9 ${q+8} -3L${q+7.6} 13Q${q+4} 18 ${q+.6} 13Z`,[q,-9,9,27],v+.1,{...o,w:1.6,n:3})}c.restore()}
/* traîne : la cape n'est plus que de la cendre, elle s'effrite au sol */
const traine=()=>cale(NB.w,NB.h,140,360,c=>{etoffe(c,[[[-30,-262],[-20,-190],[-46,-90],[-64,-2]],[[10,-276],[34,-190],[24,-80],[40,0]],[[52,-274],[96,-196],[112,-84],[176,-3]],[[86,-262],[132,-200],[168,-92],[296,-2]]],9,{r:'cendre',seed:8,v:u=>.3-.1*u,pt:10,px:8,f:.45,ar:2.2,bas:.16});
  const r=rn(3);c.save();c.globalCompositeOperation='source-atop';croute(c,[-70,-150,400,170],.36,{seed:6,q:20,vide:.55});c.restore();
  /* bord mangé : mottes qui se détachent */for(let i=0;i<46;i++){const u=r(),x=lp(120,330,Math.pow(u,.8)),y=-Math.pow(1-u,1.5)*110*r()-2,s=2+r()*7*(1-u*.5);poly(c,[[x-s,y+s*.3],[x-s*.3,y-s*.7],[x+s*.8,y-s*.4],[x+s,y+s*.4],[x,y+s*.7]],T('cendre',.2+.35*r()));poly(c,[[x-s,y+s*.3],[x-s*.3,y-s*.7],[x+s*.8,y-s*.4],[x,y-s*.05]],T('cendre',.5+.3*r()))}
  depot(c,60,330,4,17,31);depot(c,-70,60,4,10,33)});
/* jambes, bassin */
const bas=k=>cale(NB.w,NB.h,NB.ox,NB.oy,c=>{const jl=coeur(k),F={far:1,croute:1,jl},N={croute:1,jl};
  c.fillStyle='rgba(6,5,8,.5)';c.beginPath();c.ellipse(20,3,150,9,0,0,TAU);c.fill();
  const jambe=(x,f,v,o,s)=>{piece(c,`M${x-27} -160L${x+29} -160Q${x+34} -118 ${x+21} -80L${x-23} -80Q${x-32} -118 ${x-27} -160Z`,[x-32,-160,66,82],v,{...o,seed:s,q:16});
    piece(c,`M${x-23} -84Q${x-30} -44 ${x-20} -8L${x+20} -8Q${x+30} -46 ${x+22} -84Z`,[x-30,-84,60,78],v-.02,{...o,seed:s+4,q:15,r:'cendre'});
    /* revers de botte, sangles */piece(c,`M${x-27} -76Q${x} -64 ${x+26} -76L${x+27} -58Q${x} -46 ${x-28} -58Z`,[x-28,-76,56,30],v-.02,{...o,croute:0,r:'cuir',w:3});for(const y of [-38,-22])galon(c,[[x-25,y-3],[x,y+3],[x+24,y-3]],2.6,o.far?.28:.42);
    piece(c,`M${x-28} -92Q${x-2} -116 ${x+25} -93Q${x+27} -76 ${x} -66Q${x-26} -74 ${x-28} -92Z`,[x-28,-114,55,48],v+.09,{...o,croute:0,w:5});brise(c,[[x-6,-104],[x-10,-90],[x-3,-80],[x-8,-71]],T('cendre',.02),1.8);
    piece(c,`M${x-24} -14L${x+22} -14L${x+24} 2L${x-52} 2Q${x-48} -10 ${x-24} -14Z`,[x-52,-14,76,17],v,{...o,croute:1,q:11,seed:s+9,w:3});galon(c,[[x-42,-5],[x-26,-10],[x-6,-10]],2,.4)};
  jambe(-58,0,.36,F,41);jambe(54,0,.5,N,51);
  /* pans de la tunique */
  etoffe(c,[[[-74,-172],[-86,-140],[-90,-118],[-92,-88]],[[-20,-168],[-22,-140],[-24,-112],[-20,-84]],[[30,-168],[40,-140],[46,-112],[56,-84]],[[76,-172],[92,-146],[98,-120],[104,-92]]],5,{r:'cendre',seed:63,v:u=>.42-.18*u,pt:19,f:.5,ar:2.6});
  /* tabard à la lanterne, passé, le bas mangé */
  const t='M-52 -176L10 -176L14 -112L8 -66L-3 -76L-12 -58L-24 -70L-36 -55L-46 -74L-54 -66L-56 -112Z';piece(c,t,[-56,-176,70,122],.42,{r:'lin',w:7,ar:.6});
  c.save();c.clip(new Path2D(t));c.fillStyle=lg(c,0,-130,0,-56,[[0,T('cendre',.4,0)],[1,T('cendre',.3,.92)]]);c.fillRect(-60,-140,80,90);croute(c,[-58,-108,76,56],.36,{seed:71,q:12,vide:.35});for(const x of [-40,-6])ligne(c,[[x,-172],[x-3,-130],[x+1,-90]],T('lin',.1,.55),3);c.restore();
  c.lineJoin='round';for(const [w,q] of [[4.6,.06],[2.6,.5]]){c.strokeStyle=T('laiton',q);c.lineWidth=w;c.beginPath();c.moveTo(-30,-108);c.lineTo(-33,-134);c.lineTo(-21,-149);c.lineTo(-9,-134);c.lineTo(-12,-108);c.closePath();c.moveTo(-21,-132);c.lineTo(-21,-115);c.stroke()}
  volume(c,-90,-170,120,0,.75);depot(c,-118,-30,4,12,81);depot(c,-2,100,4,14,83)});
/* buste, ceinture */
const buste=k=>cale(NB.w,NB.h,NB.ox,NB.oy,c=>{const jl=coeur(k);
  piece(c,'M-84 -252Q-106 -222 -90 -188Q-78 -168 -74 -154L74 -154Q88 -178 96 -212Q104 -246 86 -266Q0 -300 -84 -252Z',[-106,-298,210,146],.46,{croute:1,seed:5,q:20,w:11,n:5,jl,vide:.18});
  /* arête du plastron pris dessous */ligne(c,[[-40,-262],[-50,-226],[-44,-190],[-46,-160]],T('cendre',.02,.8),4);ligne(c,[[-42.5,-262],[-52.5,-226],[-46.5,-190],[-48.5,-160]],T('cendre',.92,.7),1.7);
  piece(c,'M-78 -176Q0 -158 80 -178L82 -155Q0 -136 -76 -154Z',[-78,-178,160,42],.36,{r:'cuir',w:4});galon(c,[[-77,-175],[0,-158],[80,-177]],2,.36);
  poly(c,[[-38,-174],[-6,-171],[-6,-145],[-38,-149]],T('laiton',.1));poly(c,[[-35,-171],[-9,-168.5],[-9,-148],[-35,-151.5]],T('laiton',.5));poly(c,[[-29,-165],[-15,-163.5],[-15,-153.5],[-29,-155.5]],T('laiton',.08))});
/* mantelet : il a durci en une seule masse, bosse dans le dos ; il s'effrite par le bas */
const MA='M-58 -286Q-112 -278 -128 -238Q-136 -210 -126 -184L-110 -202L-100 -172L-82 -196L-66 -164L-44 -190L-22 -158L4 -186L30 -160L54 -188L78 -168L98 -192L126 -176Q150 -232 124 -278Q98 -326 42 -330Q-18 -332 -58 -286Z';
const mantelet=k=>cale(NB.w,NB.h,NB.ox,NB.oy,c=>{const jl=coeur(k);
  c.save();c.translate(4,11);c.fillStyle='rgba(10,8,13,.5)';c.fill(new Path2D(MA));c.restore();
  piece(c,MA,[-136,-332,286,178],.56,{croute:1,seed:93,q:30,w:15,n:6,jl,vide:.5});c.save();c.clip(new Path2D(MA));
  /* grands plis de l'ancien drap, pris dans la croûte */for(const [L,w] of [[[[-70,-280],[-100,-246],[-104,-208],[-100,-172]],7],[[[-34,-286],[-56,-244],[-52,-206],[-44,-188]],8],[[[14,-300],[2,-250],[8,-216],[4,-184]],9],[[[58,-308],[52,-262],[60,-222],[54,-186]],8]]){const P=[];for(let i=0;i<=14;i++)P.push(bz(L,i/14));ligne(c,P,T('cendre',.06,.62),w);ligne(c,P.map(q=>[q[0]+w*.72,q[1]]),T('cendre',.92,.5),2.2)}
  c.restore();
  /* la cendre s'est tassée sur le dos et l'épouse */nappe(c,[[-104,-266],[-70,-289],[-36,-308],[6,-323],[42,-328],[78,-318],[106,-298],[126,-268],[136,-236]],17,7);
  /* épaulière de l'ordre, à deux lames, sur l'épaule de devant */
  piece(c,'M84 -262Q96 -296 128 -288Q160 -270 160 -226Q134 -208 96 -218Q80 -238 84 -262Z',[82,-296,80,88],.5,{croute:1,seed:97,q:19,w:7,n:5,jl,vide:.4});galon(c,[[96,-218],[129,-210],[160,-226]],3.6,.46);piece(c,'M94 -216Q130 -204 161 -223L158 -204Q130 -188 100 -200Z',[94,-222,68,34],.42,{w:3});galon(c,[[100,-200],[130,-191],[158,-204]],2.8,.4);
  brise(c,[[108,-288],[116,-264],[106,-248],[120,-226]],T('cendre',.02),3);brise(c,[[116,-264],[132,-256],[138,-242]],T('cendre',.02),2);
  volume(c,-110,-330,130,-150,.95);nappe(c,[[90,-272],[104,-286],[128,-289],[146,-276],[156,-254]],9,103);});
/* tête : les tracés de la capuche et du heaume du Veilleur (LB.drawWatcher), en cendre ; deux yeux pâles dans la fente */
const TT=[-60,-236],SC=2.05;
const tete=k=>cale(170,170,110,140,c=>{c.scale(-SC,SC);const L=s=>new Path2D(s),r='cendre',h=L('M-13 6C-19 -10 -18 -29 -6 -38C2 -43.5 13 -43 20.5 -35.500C19 -34 18.6 -32 19 -29C21 -20 20 -8 15 2C7 8 -6 9 -13 6Z');
  /* le miroir retourne la lumière : la source est à gauche, donc du côté du visage */
  piece(c,h,[-19,-43,40,52],.46,{sx:1,w:3,n:4,croute:1,q:8,seed:111,jl:k?((x,y)=>.35*k):null});c.save();c.clip(h);c.fillStyle=T(r,.14,.6);c.fill(L('M-20 8C-22 -10 -20 -32 -10 -40C-9 -24 -8 -6 -2 9Z'));for(const [d,w,q,a] of [['M-3 -39C-10 -28 -11 -14 -6 6',2.2,.03,.8],['M4 -40C-4 -30 -5 -18 -3 -7',1.8,.03,.7],['M-1.6 -39C-8.6 -28 -9.6 -14 -4.6 6',.9,.86,.7],['M5.4 -40C-2.6 -30 -3.6 -18 -1.6 -7',.9,.92,.7]]){c.strokeStyle=T(r,q,a);c.lineWidth=w;c.stroke(L(d))}c.restore();
  c.fillStyle=T('suie',.02);c.fill(L('M3 -33C9 -37 16 -36.6 19.4 -33.400C22 -24 20.4 -9 14.6 .4C7 3 .6 -1 -.6 -9C-2.4 -19 -1 -28 3 -33Z'));
  const hm=L('M5.4 -30.600C10.6 -33.6 16 -33 18.6 -30C20.8 -21.6 19.4 -10 13.8 -1.600C8.4 -.6 3.8 -3.4 2.6 -9.600C1 -18 2 -26 5.4 -30.600Z');piece(c,hm,[1,-34,20,34],.42,{sx:1,w:2,n:4,r:'fer'});
  c.save();c.clip(hm);for(const [d,q,a] of [['M13.4 -34L21 -31C22 -28 22 -26 21.6 -24.200L14 -25.400Z',.8,1],['M15.6 -16L21.4 -16C20 -8 17 -3 13.6 -.8L14.6 -5Z',.7,1],['M0 -17L6 -17C6 -9 8 -4 11 0L0 2Z',.06,.7],['M4 -30L13.4 -34L14 -25.400L2 -24.600Z',.46,1]]){c.fillStyle=T('fer',q,a);c.fill(L(d))}
    /* cendre collée au bas du heaume */croute(c,[0,-14,22,16],.5,{seed:121,q:5,vide:.25});c.fillStyle=T('fer',.02);for(const [x,y] of [[7,-10],[7.8,-6.6],[16.8,-10.4],[16,-7]]){c.beginPath();c.ellipse(x,y,.9,1.3,0,0,TAU);c.fill()}c.restore();
  c.fillStyle='#050407';c.fill(L('M3 -22.800L20.6 -21.400L20 -16.600L15.6 -16.900L14.6 -4.800L12 -4.800L11.2 -17.200L4 -17.600Z'));c.strokeStyle=T('fer',.86,.8);c.lineWidth=.6;c.stroke(L('M4 -17.600L11.2 -17.200L12 -4.800M15.6 -16.900L20 -16.6'));
  for(const [d,w,q] of [['M2.6 -33C-1.4 -28 -3 -19 -1.2 -9C.4 -1.4 6.6 3.2 14.6 .9',2.4,.12],['M2.4 -33.400C-1.8 -28 -3.4 -19 -1.6 -9.200C0 -2 5.6 2.8 12 2',1.2,.5],['M2.6 -33.600C8.6 -38 15.6 -37.8 19.8 -34.4',1.7,.46],['M6 -36.400C11 -38.4 16 -37.6 19.6 -34.8',.7,.86]]){c.strokeStyle=T('laiton',q);c.lineWidth=w;c.lineCap='round';c.stroke(L(d))}
  /* pointe de la capuche cassée, cendre dessus */c.scale(-1,1);nappe(c,[[-19,-34],[-12,-39.5],[-3,-41],[6,-38],[13,-28],[16,-16]],2.8,123)},2.4);
/* barre arrachée au mur : fer carré, plaque de scellement et pierre encore prise en haut */
const barre=()=>cale(80,350,40,336,c=>{poly(c,[[-7,4],[-6,-296],[6,-296],[7,4]],T('fer',.22));poly(c,[[-7,4],[-6,-296],[-1.5,-296],[-1.5,4]],T('fer',.66));poly(c,[[4,4],[3.5,-296],[6,-296],[7,4]],T('fer',.06));B(c,null,[-7,-296,14,300],40,T('laiton',.34,.35),7,1.5,14,2);
  poly(c,[[-7,4],[7,4],[2,14],[-2,12]],T('fer',.4));for(const y of [-60,-128,-250]){poly(c,[[-9,y],[9,y+1],[9,y+9],[-9,y+8]],T('fer',.3));poly(c,[[-9,y],[9,y+1],[9,y+3],[-9,y+2]],T('fer',.85))}
  /* platine de scellement tordue, mortier encore pris, anneau de la grande chaîne */
  piece(c,'M-15 -298L-19 -310L-8 -321L3 -316L14 -322L18 -309L14 -299Z',[-19,-322,38,24],.7,{r:'pierre',w:3});poly(c,[[-20,-299],[18,-303],[20,-291],[-19,-287]],T('fer',.26));poly(c,[[-20,-299],[18,-303],[18,-299],[-20,-295]],T('fer',.86));for(const x of [-14,12]){c.fillStyle=T('fer',.04);c.beginPath();c.arc(x,-292.5,2.6,0,TAU);c.fill()}
  for(const [w,v] of [[7,.04],[4.6,.42],[1.5,.86]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.arc(-15,-272,10,-1.9,3.6);c.stroke()}},2);
const Q={};const prep=k=>Q[k]||(Q[k]={bas:bas(k),buste:buste(k),mant:mantelet(k),tete:tete(k)});
function init(){Q.tr=traine();Q.barre=barre();prep(0)}
/* o : k Lumen sous la cendre (0 ou 1), lant (0 vide, 1 pleine), avant(c) dessin glissé derrière le corps */
function draw(c,x,y,t,o){o=o||{};const q=prep(o.k||0),br=Math.sin(t*1.1),b=br*1.8,jl=coeur(o.k||0),N={jl},s2=[J.S2[0],J.S2[1]+b],s1=[J.S[0],J.S[1]+b],h=[J.H[0]+Math.sin(t*.7)*1.5,J.H[1]+b*.6];c.save();c.translate(x,y);
  pose(c,Q.tr);if(o.avant)o.avant(c);
  pose(c,q.bas);
  /* bras de la barre, puis la barre, puis les doigts */
  bras(c,s2,[J.E2[0],J.E2[1]+b*.6],J.H2,.36,{far:1,jl});c.save();c.translate(J.PR[0],0);c.rotate(.0);pose(c,Q.barre);c.restore();fer(c,lp(J.E2[0],J.H2[0],.66),lp(J.E2[1],J.H2[1],.66),-.86+1.5,23,1);poing(c,J.H2[0]+1,J.H2[1],Math.PI/2+.12,.42,{far:1});
  c.save();c.translate(0,b);pose(c,q.buste);c.restore();
  bras(c,s1,[J.E[0],J.E[1]+b*.8],h,.5,N);
  /* lanterne tenue par l'anneau ; chaîne rompue au poignet */
  const a=Math.sin(t*.9)*.05;lanterne(c,h[0]-3-Math.sin(a)*60,h[1]+68,1.65,o.lant||0,{a,t});
  fer(c,lp(J.E[0],h[0],.68),lp(J.E[1],h[1],.68),.14,25);const w=Math.sin(t*.9+1)*4;chaine(c,[[h[0]+18,h[1]-14],[h[0]+26,h[1]+8],[h[0]+26+w*.5,h[1]+26],[h[0]+22+w,h[1]+50]],7,6,.44);
  poing(c,h[0]-2,h[1]+8,.1,.56,N);
  c.save();c.translate(0,b*1.2);pose(c,q.mant);c.restore();
  c.save();c.translate(TT[0],TT[1]+b*1.3);c.rotate(-.05+.02*Math.sin(t*.8));pose(c,q.tete);
  /* yeux : deux lueurs gris pâle, un clignement lent */
  const cg=1-Math.max(0,1-Math.abs((t%5)-4.6)/.09);for(const [ex,ew] of [[-33,4.2],[-17,3.6]]){c.fillStyle=T('argent',.5,.35);c.beginPath();c.ellipse(ex,-40,ew+3,3.6*cg+.2,0,0,TAU);c.fill();c.fillStyle=T('argent',.86);c.beginPath();c.ellipse(ex,-40,ew,1.7*cg+.1,.06,0,TAU);c.fill()}c.restore();
  /* filets de cendre fine qui coulent sans fin des pointes du mantelet, comme d'un sablier */
  for(const [x0,y0,h,w,p] of [[-126,-186,150,3.4,0],[-66,-166,74,2.6,2],[30,-162,90,3,4],[126,-178,120,3.6,1]]){const Y=y0+b*1.2,q=Math.sin(t*1.3+p)*2.5,k=.62+.3*Math.sin(t*.7+p*2),g=c.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,T('cendre',.82,k));g.addColorStop(.6,T('cendre',.7,k*.7));g.addColorStop(1,T('cendre',.6,0));c.fillStyle=g;c.beginPath();c.moveTo(x0-1,Y);c.quadraticCurveTo(x0-1+q*.3,Y+h*.5,x0-w*1.8+q,Y+h);c.lineTo(x0+w*1.8+q,Y+h);c.quadraticCurveTo(x0+w*.6+q*.3,Y+h*.5,x0+1.2,Y);c.fill()}
  /* poudre qui coule des bords */const r=rn(17);for(let i=0;i<26;i++){const sx=[-124,-82,-22,30,96,150,220][i%7]+(r()-.5)*26,v=30+r()*34,ph=r(),h0=60+r()*130,u=(t*v/h0+ph)%1;c.globalAlpha=.75*Math.sin(Math.PI*Math.min(1,u*1.1));c.fillStyle=T('cendre',.45+.4*r());const z=1+r()*1.8;c.fillRect(sx+Math.sin(t+i)*4+u*10,-h0*(1-u)-4,z,z)}
  c.restore()}
return{init,draw,J,seg,poing,cale,pose}})();
