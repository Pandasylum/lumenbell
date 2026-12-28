/* Vharos, du Doyen au Roi Spectral. Il regarde à gauche, origine au sol entre les pieds. Même visage à tous les stades.
   Règle de Kevin (22 déc.) : rien n'entre en lui. Il cède à l'Umbryn, la transformation est voulue : elle part du cœur et monte, et c'est lui qui ouvre son armure.
   doyen : P1. roi(ouv) : P2, ouv 0 armure close, 1 armure ouverte (tout ce qui est entre les deux se joue aussi, pour la scène). */
const VH=(()=>{const {fis,T,P,piece,cale,pose,bz,etoffe,galon,fen,lueur,tent,oeil,cligne,tic,chaine,lanterne,main,poing,coude,osP,TAU,cl,ez,lp,rn,lg,poly,B,ligne,brise,ruban,chaineT}=K6;
const Q={};
/* ---------- tête ---------- base du cou à l'origine, haut du crâne à -64 */
const VIS='M-20 -39Q-22 -52 -11 -60Q4 -68 17 -58Q26 -48 22 -32Q19 -18 9 -8Q-1 -1 -11 -4Q-18 -7 -17.500 -13Q-20 -15.5 -17 -19Q-19 -18.5 -24 -18Q-27.5 -21 -24.5 -28Q-21 -33 -20 -39Z';
const meche=(c,L,w,v,r)=>{const N=12,A=[],Z=[],G=[];for(let i=0;i<=N;i++){const k=i/N,q=bz(L,k),e=bz(L,Math.min(1,k+.03)),b=bz(L,Math.max(0,k-.03)),l=Math.hypot(e[0]-b[0],e[1]-b[1])||1,W=w*Math.pow(Math.sin(Math.PI*(.2+.8*k)),.8);A.push([q[0]-(e[1]-b[1])/l*W,q[1]+(e[0]-b[0])/l*W]);Z.push([q[0]+(e[1]-b[1])/l*W,q[1]-(e[0]-b[0])/l*W]);if(i&&i<N)G.push([q[0]-w*.35,q[1]])}poly(c,[...A,...Z.reverse()],T(r||'poil',v));ligne(c,G,T(r||'poil',Math.min(1,v+.28)),Math.max(.7,w*.24))};
const veines=(c,L,w)=>{for(const q of L){ligne(c,q,T('ombre',.02,.9),w*1.7);ligne(c,q,T('ombre',.42),w*.7)}};
/* st 0 Doyen, 1 Roi, 2 moitié mangée */
const tete=st=>cale(110,110,56,86,c=>{
  piece(c,'M-10 -14L14 -18L20 8L-14 8Z',.34,{r:'peau',w:2});if(st)veines(c,[[[14,-16],[8,-6],[10,6]],[[6,-14],[0,-4],[-4,6]]],1.7);
  /* cheveux longs derrière */for(const [L,w,v] of [[[[14,-50],[30,-40],[28,-14],[34,8]],5,.12],[[[18,-46],[26,-28],[20,-8],[25,12]],5,.26],[[[12,-40],[20,-24],[13,-6],[15,9]],4.4,.4]])meche(c,L,w,v);
  piece(c,VIS,[.58,.5,.38][st],{r:'peau',w:3.6,n:5,sur(){
    c.fillStyle=T('peau',.2,.6);c.fill(P('M6 -48Q17 -46 19 -30Q14 -14 2 -5L-6 -10Q4 -18 3 -30Q2 -40 6 -48Z'));          /* tempe, joue creuse */
    c.fillStyle=T('peau',.06,.7);c.fill(P('M-5 -25Q3 -25 5 -17Q1 -10 -5 -9Q-3 -17 -5 -25Z'));
    c.fillStyle=T('peau',.08,.85);c.fill(P('M-20 -40Q-10 -43 -1 -38Q0 -31 -7 -29.5Q-15 -29 -19 -33Z'));                 /* orbite */
    c.fillStyle=T('peau',.98,.75);c.fill(P('M-17 -52Q-7 -60 6 -59Q-6 -54 -14 -45Z'));c.fillStyle=T('peau',.92,.7);c.fill(P('M-15 -27Q-8 -28 -3 -24Q-9 -20 -14 -22Z'));
    for(const [d,a] of [['M-17 -49Q-8 -52 2 -48',.5],['M-17 -46Q-8 -48.5 3 -44.500',.45],['M-14 -53Q-6 -55.5 2 -53',.35],['M3 -36Q8 -36 11 -39M3 -34Q8 -33 12 -34',.6],['M-14 -23Q-8 -20 -7 -12',.7],['M-11 -27.500Q-6 -26.5 -3 -29',.6]]){c.strokeStyle=T('peau',.04,a);c.lineWidth=1.1;c.lineCap='round';c.stroke(P(d))}
    const r=rn(31);for(let i=0;i<7;i++){c.fillStyle=T('peau',.22,.4);c.beginPath();c.ellipse(-4+r()*20,-60+r()*12,1+r()*1.6,.8+r(),r(),0,TAU);c.fill()}}});
  /* nez busqué */poly(c,[[-19.5,-39],[-14,-34],[-14.5,-22],[-18.500,-18.500],[-24,-17.500],[-26.500,-22]],T('peau',st>1?.4:.6));poly(c,[[-19.5,-39],[-17,-35],[-20.500,-24],[-26.500,-22],[-24.500,-28.500]],T('peau',st>1?.8:.96));brise(c,[[-24.500,-17.800],[-19.500,-18.200],[-15,-21]],T('peau',.02,.85),1.3);
  /* bouche serrée */ligne(c,[[-18.5,-13.8],[-12,-13],[-6,-10]],T('peau',.02),1.3);
  /* oreille */c.fillStyle=T('peau',.5);c.beginPath();c.ellipse(9,-33,4.4,7.2,-.2,0,TAU);c.fill();c.strokeStyle=T('peau',.86);c.lineWidth=1.3;c.beginPath();c.ellipse(9,-33,4,6.8,-.2,2.4,5.4);c.stroke();c.fillStyle=T('peau',.14);c.beginPath();c.ellipse(9.3,-32.600,1.800,3.900,-.2,0,TAU);c.fill();
  if(st===1)veines(c,[[[12,8],[10,-2],[4,-9],[3,-17]],[[4,-9],[-3,-13],[-5,-19]],[[16,4],[17,-10],[14,-20],[17,-28]],[[14,-19],[8,-23],[6,-29]]],1.7);
  /* sourcil lourd */poly(c,[[-22,-41],[-13,-45],[0,-41],[-2,-37.500],[-12,-40.500],[-20,-37]],T('poil',.42));brise(c,[[-22,-41],[-13,-45],[0,-41]],T('poil',1),1.2);
  /* couronne de cheveux, crâne nu */if(st<2)for(const [L,w,v] of [[[[7,-46],[16,-44],[22,-34],[21,-18]],3.4,.5],[[[4,-42],[12,-47],[20,-44],[25,-30]],2.6,.72],[[[14,-52],[23,-50],[29,-38],[31,-24]],3,.62]])meche(c,L,w,v);
  if(st===2){/* la moitié mangée : la chair de l'Umbryn est montée du cœur, par la gorge */
    piece(c,'M-10 0Q-3 -7 0 -15Q-5 -21 0 -29Q-4 -37 3 -44Q3 -54 11 -61Q22 -60 28 -49Q34 -38 29 -24Q27 -6 20 8Q4 10 -10 0Z',.36,{r:'ombre',w:3.4,n:5});
    for(const [x,y,l,a] of [[2,-46,13,-2.500],[0,-31,10,-2.700],[0,-18,14,-2.800],[10,-59,13,-2.300],[-6,-3,10,-2.900]])tent(c,x+3,y,a,l,2.4,{curl:.8,amp:0,v:.36,mou:0});
    for(const L of [[[22,-58],[17,-52],[20,-46]],[[29,-40],[23,-34],[24,-26]],[[10,-14],[14,-10],[12,-3]]]){ligne(c,L,T('ombre',.02),2);ligne(c,L.map(q=>[q[0]-1,q[1]+1]),T('ombre',.75,.8),.9)}}},3);
/* couronne : la cage d'une lanterne, retournée en pointes de fer */
const couronne=bl=>cale(80,70,38,60,c=>{const pt=(x,y,h,a,v)=>{c.save();c.translate(x,y);c.rotate(a);piece(c,`M-3.4 4Q-2.6 ${-h*.5} -.6 ${-h}L.9 ${-h}Q3.2 ${-h*.5} 3.6 4Z`,v,{w:1.1,n:3,t:.2,e:.9});c.restore()};
  pt(12,-8,17,.34,.3);pt(-10,-10,16,-.18,.3);
  piece(c,'M-24 -4Q0 6 26 -8L26 0Q1 15 -24 4Z',.5,{w:1.6,n:3,e:1});galon(c,[[-24,4],[0,10.500],[26,0]],1.4,.5);
  pt(-23,-3,20,-.3,.6);pt(-8,1,bl?9:31,-.1,.62);pt(9,0,bl>1?8:26,.12,.5);pt(24,-6,20,.4,.4);for(const [x,y] of [[-15.500,2.800],[1,4.600],[17,1]]){c.fillStyle=T('lum',.12);c.beginPath();c.arc(x,y,2.3,0,TAU);c.fill();c.fillStyle=T('lum',.6);c.beginPath();c.arc(x-.4,y-.5,1.3,0,TAU);c.fill()}},3);
/* barbe vivante : mu part de mèches devenues tentacules (0 à 1) */
const BB=[[2,-9,1.35,46,4.4,.3,.3],[-3,-7,1.500,58,4.8,.42,1.2],[-8,-5,1.62,66,5,.56,2.3],[-13,-6,1.75,56,4.4,.7,3.1],[-16,-9,1.95,40,3.4,.86,4]];
const TB=[[2,-9,1.05,60,4.8,-.9,.4],[-3,-6,1.3,80,5.4,.8,1.5],[-8,-4,1.55,92,5.8,-.7,2.6],[-13,-6,1.85,76,5,.9,3.4],[-17,-9,2.2,52,3.8,-1.200,4.6]];
/* br : longueur de chaque mèche, quand le feu en a mangé */const BR=[null,[1,.92,.7,.95,1],[.7,.5,.74,.42,.66]];
function barbe(c,t,mu,lg_,br){lg_=lg_||1;BB.forEach(([x,y,a,l,w,v,ph],i)=>{const m=cl(mu*5-(4-i)*.8);if(m<1){c.globalAlpha=1-m*.999;ruban(c,chaineT(x,y,a,l*lg_*(br?br[i]:1),{t,amp:.16+.25*mu,ph,n:10,vit:1.2,k:3,curl:.12}),w,{r:'poil',v:v*.8+.1,mou:0,eff:.7});c.globalAlpha=1}});
  if(mu>0)TB.forEach(([x,y,a,l,w,cu,ph],i)=>{const m=ez(cl(mu*2.2-((i*3)%6)*.2));if(m>.03)tent(c,x,y,a,l*lg_*m,w*(.5+.5*m),{t,curl:cu,amp:.5,ph,suc:i%2?1:-1,v:.42+.035*i,vit:1.7})});
  /* moustache par-dessus la bouche */if(mu<.8){c.globalAlpha=1-mu;meche(c,[[-19,-18],[-13,-18],[-8,-14],[-6,-5]],2.4,.66);meche(c,[[-19,-18],[-22,-15],[-23,-10],[-22,-4]],2,.9);c.globalAlpha=1}}
/* visage complet ; o : st, mu, lum (yeux violets), clos */
function visage(c,t,o){const st=o.st||0,L=Q['t'+st];pose(c,L);const k=o.clos!=null?1-o.clos:cligne(t,4.9,1);
  /* œil de face */if(k>.15){if(o.lum){lueur(c,-10,-34.500,20,.6*o.lum);poly(c,[[-16.500,-35.500],[-9,-37.600*1],[-4,-34],[-9,-32.600],[-15,-33.200]],T('lum',.62));poly(c,[[-14.500,-35.200],[-9,-36.400],[-6.500,-34.300],[-10,-33.600]],'#fff')}
    else{c.fillStyle=T('poil',.88);c.beginPath();c.ellipse(-10,-34.300,3.700,2*k,-.05,0,TAU);c.fill();c.fillStyle=T('fer',.1);c.beginPath();c.arc(-11.4,-34.4,1.700*k,0,TAU);c.fill();c.fillStyle='#fff';c.fillRect(-12.2,-35.4,.9,.9)}}
  if(!o.lum||k<=.15)ligne(c,[[-15,-34.600],[-10,-36.800*k+(1-k)*-33],[-4.500,-34]],T('peau',.02),1.5);
  if(st===2){const ou=o.oe==null?1:o.oe;oeil(c,14,-38,.86,ou*cligne(t,3.7,2),-.7+.5*Math.sin(t*.9),.3*Math.sin(t*1.3),-.1)}
  barbe(c,t,o.mu||0,o.lb,o.br);
  if(o.coiffe)pose(c,o.coiffe);else if(o.cour)pose(c,o.bl?Q['cour'+Math.min(2,+o.bl)]:Q.cour,1,-48,-.06);if(o.bl){fis(c,[[-13,-56],[-9,-50],[-12,-45]],1.200,.9);fis(c,[[-6,-20],[-2,-24],[2,-20]],1,.7)}}

/* ---------- P1 : le Doyen ---------- */
/* les pièces de ses vêtements sont dans etoffes.js ; 0 entier, 1 et 2 après les rages */
const manche=(c,S,E,H,v,t,far,dech,seed)=>ET.manche(c,S,E,H,v,t,{far,dech,seed:seed||(far?12:21)});
/* le visage encaisse aussi : arcade ouverte, joue marquée, mèches défaites */
const coupure=(c,L,w,f)=>{const n=L.length-1,g=(k,d,col)=>{const A=[],Z=[];L.forEach((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,z=w*k*Math.sin(Math.PI*(.12+.8*i/n));A.push([p[0]-(b[1]-a[1])/l*z+d,p[1]+(b[0]-a[0])/l*z]);Z.push([p[0]+(b[1]-a[1])/l*z+d,p[1]-(b[0]-a[0])/l*z])});poly(c,[...A,...Z.reverse()],col)};if(f){ligne(c,f,'rgba(74,22,41,.75)',1.300)}g(1.500,.5,T('peau',.95,.7));g(1.200,0,'#3a1322');g(.6,.1,'#8a3346')};
const marques=(c,bl,t)=>{const s=Math.sin(t*1.300)*.8;meche(c,[[8,-47],[15,-41],[12,-28],[18+s,-8]],2.200,.55);meche(c,[[13,-54],[24,-55],[31,-42],[34+s,-26]],1.900,.75);coupure(c,[[-3,-57],[-5,-53],[-6,-49],[-9,-45]],1.250,bl>1?[[-8,-45],[-5,-43],[-3,-40]]:0);
  if(bl>1){c.fillStyle='rgba(58,20,48,.38)';c.beginPath();c.ellipse(-8,-30,8,3.400,-.1,0,TAU);c.fill();coupure(c,[[-14,-26],[-10.500,-23],[-8,-18.500]],.9);meche(c,[[5,-52],[-3,-55],[-13,-47],[-18,-33+s]],1.500,.7);meche(c,[[14,-50],[25,-45],[31,-30],[37+s,-14]],2.200,.4)}};
/* le Doyen. o : bl 0, 1, 2 ; ecoute, lant, lum, clos ; h main proche, h2 main à la lanterne ; sansL */
const TEN=[{rot:0,dy:0,tete:0,h2:[-58,-98],h:[6,-97],souf:1.300},{rot:-.09,dy:4,tete:-.05,h2:[-59,-82],h:[-9,-86],souf:2.300},{rot:-.2,dy:10,tete:-.1,h2:[-64,-70],h:[-14,-76],souf:2.900}];
function doyen(c,x,y,t,o){o=o||{};const bl=o.bl||0,R=TEN[bl],s=o.s||1.12,b=Math.sin(t*R.souf)*(1.300+.5*bl),ba=bl?.45+.55*Math.pow(.5+.5*Math.sin(t*2.400),2)*(Math.sin(t*13)*Math.sin(t*7.300)>.72?.35:1):.6+.4*Math.pow(.5+.5*Math.sin(t*2.400),2),lt=o.lant==null?ba:o.lant*ba,ec=o.ecoute||0,rot=R.rot+(o.rot||0)-.008*bl*Math.sin(t*R.souf);c.save();c.translate(x,y);c.scale(s,s);
  /* le buste tourne autour des hanches ; une main donnée de l'extérieur garde sa place à l'écran */const co=Math.cos(rot),si=Math.sin(rot),px=4,py=-70,inv=([X,Y])=>{const a=X-px,q=Y-py-R.dy;return[a*co+q*si+px,-a*si+q*co+py]},tr=bl?Math.sin(t*23)*.35*bl:0;
  const H=inv(o.h2||[R.h2[0]+Math.sin(t*.8)*1.500+tr,R.h2[1]+b]),E=coude([-14,-108],H,30,34,-1),st=o.serre==null?1:o.serre;
  pose(c,Q.robe[bl],0,0,0,1,1+.004*b);c.translate(px,py+R.dy);c.rotate(rot);c.translate(-px,-py);
  /* bras lointain : la lanterne, tenue devant lui */manche(c,[-14,-109+b],E,H,.42,t,1,bl>1?.32:0);
  if(!o.sansL){c.save();c.translate(H[0]-11,H[1]+5);c.rotate(-rot);lanterne(c,0,0,1.050,lt,{t,a:Math.sin(t*1.200)*(.07+.03*bl),cas:bl});c.restore()}poing(c,H[0],H[1],Math.PI-.15,-1,{v:.6,k:.68});
  if(bl>1)ET.lambeau(c,-26,-94+b,30,11,.12,t,{s:4,v:.5});pose(c,Q.mant[bl],0,b);
  /* tête penchée vers la porte ou vers ce qu'il entend */const tx=-17,ty=-121+b,ra=-.05+R.tete-rot*.55+.1*ec+.025*Math.sin(t*.7);c.save();c.translate(tx,ty);c.rotate(ra);c.scale(.8,.8);visage(c,t,{st:0,mu:0,lum:o.lum||0,clos:o.clos!=null?o.clos:ec>.02?ec*.75:bl?Math.max(.22*bl,1-cligne(t,4.900,1)):null,br:BR[bl]});if(bl)marques(c,bl,t);c.restore();
  if(lt>.1&&!o.sansL){c.save();c.globalCompositeOperation='screen';lueur(c,-44,-128,34,.22*lt);c.restore()}
  /* bras proche : la main vient en coupe derrière l'oreille ; blessé, il se tient la poitrine */
  const ox=tx+8*.8,oy=ty-31*.8,rp=R.h,h=o.h?inv(o.h):[lp(rp[0]+Math.sin(t*.8)*1.200,ox+15,ec),lp(rp[1]+b,oy+8,ec)],S=[24,-110+b],e=coude(S,h,32,34,-1);
  manche(c,S,e,h,.52,t+2,0,bl?(bl>1?.62:.42):0);if(bl===1)ET.lambeau(c,44,-109+b,33,11,-.1,t,{s:7,v:.42});if(bl>1)ET.lambeau(c,31,-124+b,44,13,-.2,t,{s:9,v:.4});pose(c,Q.vol[bl],0,b)
  if(bl&&!o.h&&ec<.3)main(c,h[0],h[1],-2.750,1,{v:.62,k:.64,f:.95,e:.35,t,vie:.3});else main(c,h[0],h[1],lp(-2.850,-1.950,ec),1,{v:.62,k:.62,f:lp(.5,.3,ec),e:.15,t});
  c.restore()}

/* ---------- fin : tout est tombé, un vieil homme à genoux ---------- */
const genou=()=>cale(210,130,100,120,c=>{c.fillStyle='rgba(6,4,12,.5)';c.beginPath();c.ellipse(10,2,82,6,0,0,TAU);c.fill();
  etoffe(c,[[[-14,-74],[-34,-60],[-44,-30],[-52,-2]],[[0,-78],[-8,-50],[-14,-24],[-18,1]],[[22,-78],[38,-56],[44,-28],[54,0]],[[30,-74],[60,-56],[76,-26],[92,-1]]],11,{seed:15,v:u=>.6-.36*u,pt:4,f:.8,ar:1.500});
  piece(c,'M-24 -70L-10 -72L-20 -34L-34 -10L-48 -14L-36 -38Z',.5,{r:'etole',w:2.600});});
function agenoux(c,x,y,t,o){o=o||{};const s=o.s||1.120,b=Math.sin(t*1.050)*1.300;c.save();c.translate(x,y);c.scale(s,s);
  /* obsidienne et chair séchée, à terre */const r=rn(83);for(let i=0;i<(o.net?0:20);i++){const X=(r()-.5)*330,z=4+r()*r()*17,Y=2+r()*22;if(Math.abs(X)<74&&Y<8)continue;K6.eclat(c,[[X-z,Y],[X-z*.5,Y-z*.7],[X+z*.3,Y-z*.9],[X+z,Y-z*.1],[X+z*.2,Y+z*.2]],[X,Y-z*.3],.3,{ar:1.100})}
  if(!o.net)for(const [X,Y,a,l,cu] of [[96,8,-.1,70,.9],[-92,14,3.300,60,-1.100],[60,16,.3,54,-1.400],[-60,20,2.900,44,1.200]])ruban(c,chaineT(X,Y,a,l,{amp:0,curl:cu,n:12}),4.500,{v:.24,mou:0,r:'corne'});
  /* k : 0 debout, 1 à genoux ; ch : il s'affaisse vers l'avant, le front au sol */const k=o.k==null?1:o.k,ch=o.ch||0,rb=cl((k-.62)/.3);if(rb<1){c.globalAlpha=1-rb;pose(c,Q.dRobe,2*k,0,0,1+.16*k,1-.46*k);c.globalAlpha=1}if(rb>0){c.globalAlpha=rb;pose(c,Q.genou,0,0,0,1,1-.1*ch);c.globalAlpha=1}
  const th=-1.060*ch,hx=16,hy=-34;c.save();c.translate(hx,hy+7*ch);c.rotate(th);c.translate(-hx,-hy);c.translate(2*k,54*k+b*(1-.6*k)*(1-ch));
  /* point du sol, ramené dans le repère du buste */const sol=(X,Y)=>{const x=X-hx,y=Y-hy-7*ch,a=Math.cos(-th),z=Math.sin(-th);return[x*a-y*z+hx-2*k,x*z+y*a+hy-54*k]},m2=(A,Z,u)=>[lp(A[0],Z[0],u),lp(A[1],Z[1],u)];
  const G=sol(-88,-3),H=m2(m2(o.h2||[-52,-84],[-46,-60],k),G,ch),E=m2(m2([-40,-92],[-36,-88],k),[lp(-14,G[0],.5)-6,lp(-109,G[1],.5)-4],ch);manche(c,[-14,-109],E,H,.4,t,1);main(c,H[0],H[1],lp(1.800,-th+2.900,ch),-1,{v:.58,k:.62,f:lp(.35,.15,ch),e:.2,t,vie:.5*(1-ch)});pose(c,Q.dMant);
  c.save();c.translate(-20,-117);c.rotate(lp(-.05,-.3,k)+.03*Math.sin(t*.7)*(1-ch)+.34*ch);c.scale(.8,.8);visage(c,t*(1-ch),{st:0,mu:0,lum:o.lum||0,clos:ch>.3?1:o.clos!=null?o.clos:.35+.65*tic(t,5,1,1.400),lb:1-.5*ch});c.restore();
  const g=sol(-48,0),h=m2(m2(o.h||[2,-92],[10,-60],k),g,ch),e=m2(m2([36,-84],[34,-82],k),[lp(24,g[0],.5)+8,lp(-108,g[1],.5)],ch);manche(c,[24,-108],e,h,.5,t+2,0);pose(c,Q.vol[0]);main(c,h[0],h[1],lp(lp(-2.600,2.200-6.283,k),-th+2.900-6.283,ch),1,{v:.62,k:.62,f:lp(.5,.15,ch),e:.2,t,vie:.5*(1-ch)});/* la chaîne qu'il a tenue si longtemps a marqué sa main, maillon après maillon */{c.save();c.translate(h[0],h[1]);c.rotate(lp(lp(-2.600,2.200-6.283,k),-th+2.900-6.283,ch));c.scale(.62,.62);for(let i=0;i<4;i++){c.save();c.translate(2.500+i*4.200,-6+i*4);c.rotate(.75);for(const [w,v,a] of [[2.600,.3,.55],[1.100,.16,.5]]){c.strokeStyle=T('peau',v,a);c.lineWidth=w;c.beginPath();c.ellipse(0,0,3.200,i%2?1:2,0,0,TAU);c.stroke()}c.restore()}c.restore()}c.restore();
  if(!o.sansL)lanterne(c,-92,-46,1.050,0,{t,a:-.04});c.restore()}

/* ---------- P2 : le Roi Spectral ---------- buste : bassin en (0,-150), épaules en y -238 */
const DENTS=[[0,-246],[-7,-236],[6,-226],[-7,-216],[7,-206],[-6,-196],[6,-186],[-5,-176],[4,-166],[0,-154]];
const CG='M0 -246L-14 -250Q-50 -250 -58 -232Q-58 -200 -42 -178Q-34 -162 -32 -150Q-16 -144 0 -146Z',CD='M0 -246L16 -250Q52 -252 60 -232Q60 -198 44 -178Q36 -162 34 -150Q16 -144 0 -146Z';
/* une moitié de cuirasse ; sa tranche est une rangée de dents : close, l'armure est une bouche cousue */
const moitie=g=>cale(150,140,75,265,c=>{const z=DENTS.map(q=>q.slice()),K=new Path2D();c.save();K.moveTo(g<0?-80:80,-262);K.lineTo(0,-262);for(const q of z)K.lineTo(...q);K.lineTo(0,-130);K.lineTo(g<0?-80:80,-130);K.closePath();c.clip(K);
  /* corps élargi jusqu'à la tranche */piece(c,g<0?CG.replace('M0 -246L','M9 -246L').replace('0 -146Z','9 -146Z'):CD.replace('M0 -246L','M-9 -246L').replace('0 -146Z','-9 -146Z'),g<0?.52:.36,{w:7,n:6});
  /* côtes de fer martelées */for(let i=0;i<5;i++){const y=-232+i*16,w=(g<0?-1:1)*(54-i*5);fen(c,[[w,y-3],[w*.55,y+6],[w*.12,y+3]],2.6);ligne(c,[[w*.94,y+2.500],[w*.55,y+10.500],[w*.16,y+7.500]],T('acier',g<0?.92:.6,.6),1.300)}
  c.restore();for(let i=0;i<z.length-1;i++)brise(c,[z[i],z[i+1]].map(q=>[q[0]+(g<0?-1:1)*.9,q[1]]),T('acier',g<0?.3:.94,.95),1.5);
  /* rivets d'étole */for(let i=0;i<4;i++){const x=(g<0?-1:1)*(16+i%2*3),y=-226+i*18;c.fillStyle=T('laiton',.05);c.beginPath();c.arc(x+.6,y+.8,2.9,0,TAU);c.fill();c.fillStyle=T('laiton',.62);c.beginPath();c.arc(x,y,2.100,0,TAU);c.fill()}},2.2);
const bassin=bl=>cale(150,200,70,170,c=>{
  /* robe du Doyen en lambeaux, le bas se dissout */
  etoffe(c,[[[-34,-156],[-40,-118],[-34,-80],[-44,-30]],[[-10,-154],[-14,-110],[-6,-70],[-12,-14]],[[14,-154],[18,-110],[10,-70],[16,-6]],[[36,-156],[46,-118],[42,-80],[58,-38]]],10,{seed:19,v:u=>.5-.24*u,pt:26,f:.8,ar:1.7});
  c.save();c.globalCompositeOperation='destination-out';const r=rn(8);for(let i=0;i<9;i++){const x=-46+i*12,y=-20-r()*42;poly(c,[[x-7,34],[x-3,-2],[x+3+r()*3,y],[x+7,-2],[x+10,34]],'#000')}c.restore();c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-90,0,-8,[[0,T('ombre',.1,0)],[1,T('ombre',.16,.85)]]);c.fillRect(-70,-90,150,92);c.restore();
  /* étole : reste du Doyen */piece(c,'M-20 -156L-4 -154L-5 -104L-9 -58L-14 -72L-18 -52L-24 -66L-22 -106Z',.5,{r:'etole',w:2.600});c.save();c.translate(-14,-88);c.lineJoin='round';for(const [w,q] of [[2.8,.08],[1.5,.7]]){c.strokeStyle=T('laiton',q);c.lineWidth=w;c.beginPath();c.moveTo(-4.500,7);c.lineTo(-6,-5);c.lineTo(0,-12);c.lineTo(6,-5);c.lineTo(4.500,7);c.closePath();c.stroke()}c.restore();
  for(const g of [1,-1])for(let i=2;i>=0;i--){if(bl&&g>0&&i)continue;const y=-156+i*13,x=g*20;piece(c,`M${x-19} ${y}Q${x} ${y-6} ${x+19} ${y}L${x+17+g*4} ${y+17}L${x+g*3} ${y+27}L${x-17+g*4} ${y+17}Z`,(g<0?.52:.38)-.04*i,{w:2.4,n:4,t:.5})}
  piece(c,'M-36 -164Q0 -152 38 -164L37 -150Q0 -137 -35 -150Z',.42,{w:2.2});poly(c,[[-9,-158],[9,-158],[7,-140],[-7,-140]],T('laiton',.12));poly(c,[[-7,-156],[6,-156],[5,-142],[-5,-142]],T('laiton',.6));c.fillStyle=T('lum',.4);c.beginPath();c.arc(-.5,-149,3.400,0,TAU);c.fill();c.fillStyle=T('lum',.85);c.beginPath();c.arc(-1.300,-150,1.500,0,TAU);c.fill()});
/* jambe entière, de la hanche à la pointe : il flotte, le genou un peu plié, le pied pend. Origine à la hanche */const jambe=far=>cale(70,185,38,12,c=>{const v=far?.3:.44,o={far,t:.5};
  piece(c,'M-12 -8L13 -8Q15 24 7 56L-13 56Q-15 24 -12 -8Z',v-.02,{...o,r:'acier',w:3});for(let i=0;i<4;i++)fen(c,[[-13,8+i*12],[0,13+i*12],[12,7+i*12]],1.300);
  piece(c,'M-14 4Q-2 -2 10 4L9 40Q-2 48 -14 40Z',v+.02,{...o,w:2.600});fen(c,[[-13,28],[-2,34],[9,28]],1.500);
  piece(c,'M-13 62Q-4 56 9 62Q12 88 5 118L-5 120Q-14 92 -13 62Z',v+.02,{...o,w:2.600,n:5});ligne(c,[[-6,72],[-6,94],[-2,114]],T('acier',Math.min(1,v+.42),.7),1.200);
  piece(c,'M-6 114L6 114Q9 124 4 142Q1 152 -3 146Q-9 128 -6 114Z',v+.04,{...o,w:2});fen(c,[[-7,124],[0,128],[6,124]],1.300);fen(c,[[-6,132],[0,136],[5,132]],1.300);galon(c,[[-6,115],[0,118],[6,115]],1.500,far?.3:.46);
  piece(c,'M-18 58Q-17 46 -4 45Q10 47 12 58Q9 71 -4 72Q-17 70 -18 58Z',v+.1,{...o,w:3});if(!far)piece(c,'M-16 57L-29 51L-15 64Z',v+.12,{...o,w:1.400,n:2});c.fillStyle=T('laiton',far?.36:.55);c.beginPath();c.arc(-4,58,2.500,0,TAU);c.fill()},2.2);
/* l'autre pan de la robe, vu de l'intérieur : derrière les jambes, dans l'ombre */const dosR=()=>cale(130,150,60,162,c=>etoffe(c,[[[-32,-152],[-36,-118],[-32,-86],[-38,-52]],[[-8,-152],[-10,-114],[-4,-80],[-6,-40]],[[14,-152],[17,-114],[14,-80],[20,-46]],[[34,-152],[42,-118],[40,-86],[50,-58]]],8,{seed:23,v:u=>.14-.05*u,pt:16,f:.25,ar:.8}),2.2);
/* épaulière : trois lames relevées en griffes */
/* l'épaulière éclatée : tout le coin a sauté avec la grande pointe. On voit l'épaisseur du fer, puis l'épaule, chair et braise */
const MOR=[[15,-37],[10,-24],[3,-15],[14,-9],[11,1],[22,5],[25,17],[50,22],[56,-50],[17,-54]];
const mordue=(c,v)=>{const n=7,I=MOR.slice(0,n).map(([x,y],i)=>[x+5.500-(i>4?1:0),y-3.500-(i>4?2:0)]);c.save();c.globalCompositeOperation='destination-out';poly(c,MOR,'#000');c.restore();
  c.save();c.globalCompositeOperation='destination-over';/* du plus proche au plus loin : les fibres, la braise, puis l'épaule */const S='M-6 -24Q14 -33 30 -20Q38 -6 33 14L6 20Z',sh=new Path2D(S);const g=c.createRadialGradient(12,-6,2,16,-6,28);g.addColorStop(0,T('lum',.5));g.addColorStop(.35,T('lum',.26));g.addColorStop(.75,T('ombre',.2));g.addColorStop(1,T('ombre',.1));
  c.save();c.clip(sh);for(const [A,M,Z,w] of [[[4,-26],[22,-20],[34,4],1.500],[[4,-14],[20,-10],[30,12],1.400],[[10,-2],[20,2],[26,14],1.200]]){c.strokeStyle=T('ombre',.62,.9);c.lineWidth=w*.8;c.beginPath();c.moveTo(A[0]-.8,A[1]-1.600);c.quadraticCurveTo(M[0]-.8,M[1]-1.600,Z[0]-.8,Z[1]-1.600);c.stroke();c.strokeStyle=T('ombre',.1);c.lineWidth=w*3;c.beginPath();c.moveTo(...A);c.quadraticCurveTo(...M,...Z);c.stroke()}c.fillStyle=g;c.fill(sh);c.restore();c.fillStyle=T('ombre',.04);c.save();c.translate(1.200,-.8);c.fill(sh);c.restore();c.restore();
  for(let i=0;i<n-1;i++){const A=MOR[i],B=MOR[i+1],d=I[i+1],e=I[i],up=Math.abs(B[0]-A[0])>Math.abs(B[1]-A[1]);poly(c,[A,B,d,e],T('acier',up?v+.3:v-.12));poly(c,[[lp(A[0],e[0],.6),lp(A[1],e[1],.6)],[lp(B[0],d[0],.6),lp(B[1],d[1],.6)],d,e],T('lum',.3,.6));brise(c,[A,B],T('acier',up?1:.7,.95),1.200)}
  BL.arbre(c,4,-15,2.900,34,2.600);BL.arbre(c,12,1,2.700,24,2.200,{g:1})};
const epaule=(far,bl)=>cale(120,130,60,90,c=>{const v=far?.36:.54,o={far,t:.6};for(let i=2;i>=1;i--){const y=i*15,w=33-i*4;piece(c,`M${-w} ${y-14}Q0 ${y-4} ${w} ${y-16}L${w+2} ${y+3}L${w*.4} ${y+11}L0 ${y+18}L${-w*.6} ${y+9}Z`,v-.08*i,{...o,w:2.600});galon(c,[[-w+1,y-4],[0,y+5],[w+1,y-6]],1.500,far?.26:.42)}
  if(!(bl>=1))piece(c,'M8 -8Q30 -24 34 -78Q44 -40 36 -4Z',v-.02,{...o,w:3});if(!bl)piece(c,'M-14 -10Q4 -34 6 -62Q18 -32 18 -4Z',v+.02,{...o,w:3});else{piece(c,'M-14 -10Q-3 -26 1 -43L6 -40L12 -44Q18 -28 18 -4Z',v+.02,{...o,w:3});BL.coupe(c,6.500,-43,-1.450,5.600,.4,{r:'acier',ec:2,k:.42})}
  piece(c,'M-37 2Q-40 -24 -16 -32Q14 -38 32 -20Q42 -8 38 6Q12 16 -12 12Q-30 10 -37 2Z',v+.02,{...o,w:5,n:6});fen(c,[[-26,4],[-20,-14],[-6,-28]],1.900);fen(c,[[8,8],[12,-10],[10,-32]],1.900);galon(c,[[-36,2],[-12,11],[12,12],[37,4]],2.400,far?.3:.52);if(bl>=1)mordue(c,v);else if(bl){/* phase II : la petite pointe cassée, le dôme fêlé */BL.arbre(c,5,-31,1.500,44,1.700);BL.arbre(c,-4,-29,2.600,28,1.500,{g:1})}},2.2);
/* haut col de fer, derrière la tête */const colH=()=>cale(140,120,70,335,c=>{for(const [d,v] of [['M20 -240Q56 -254 62 -312Q40 -290 22 -286Z',.26],['M-26 -240Q-52 -252 -56 -288Q-38 -276 -24 -272Z',.34],['M-26 -242Q-30 -280 -14 -300Q0 -290 6 -296Q26 -300 40 -326Q42 -270 34 -240Z',.3]])piece(c,d,v,{w:4});for(const L of [[[24,-246],[36,-280],[39,-318]],[[4,-250],[8,-276],[8,-294]],[[-16,-250],[-18,-276],[-14,-296]]])fen(c,L,2);galon(c,[[40,-324],[26,-300],[6,-295]],1.600,.4)},2.2);
const gorg=()=>cale(110,50,55,270,c=>{piece(c,'M-42 -250Q-10 -240 40 -254L34 -238Q0 -222 -36 -236Z',.46,{w:2.4});galon(c,[[-37,-237],[0,-225],[34,-239]],1.800,.5)},2.2);
/* bras d'armure : cuit une fois à longueur 60, étiré à la pose */
const osA=far=>cale(110,50,20,25,c=>{const v=far?.38:.52;piece(c,'M-8 -13Q24 -19 62 -11L62 11Q24 18 -8 13Z',v,{w:3,n:5,far,t:.6});for(const x of [18,34,50])fen(c,[[x,-12],[x+4,0],[x,12]],1.700);ligne(c,[[2,-7],[30,-9],[58,-6]],T('acier',.95,.7),1.300)},2.2);
const osB=far=>cale(120,60,24,30,c=>{const v=far?.4:.55;piece(c,'M-8 -14Q26 -21 64 -9L64 9Q26 19 -8 14Z',v,{w:3,n:5,far,t:.6});galon(c,[[60,-9.500],[63,0],[60,9.500]],1.900,.46);piece(c,'M10 -14Q22 -30 46 -40Q38 -22 40 -12Z',v+.06,{w:2,far});
  piece(c,'M-15 0Q-14 -17 2 -17Q17 -15 17 0Q15 16 1 17Q-14 15 -15 0Z',v+.08,{w:3,far});c.fillStyle=T('laiton',.55);c.beginPath();c.arc(0,0,2.800,0,TAU);c.fill()},2.2);
const os=(c,L,A,Z,w)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1]);pose(c,L,A[0],A[1],Math.atan2(Z[1]-A[1],Z[0]-A[0]),l/62,w||1)};
/* l'épaulière suit le bras : ses lames restent dans l'axe, le bras en sort toujours. r : angle du bras au repos */const suit=(S,E,r)=>{const a=Math.atan2(E[1]-S[1],E[0]-S[0])-r,d=Math.atan2(Math.sin(a),Math.cos(a));return Math.max(-.85,Math.min(.85,d*.62))};
/* cape : longues langues d'étoffe noires, bord violet */
const LANG=[[-10,-244,120,-6,30,.2,0],[24,-246,168,-46,32,.26,1.2],[40,-244,186,-104,28,.34,2.1],[44,-240,190,-168,22,.3,3.3],[10,-244,96,8,34,.16,5]];
function cape(c,t,am){for(const [x,y,X,Y,w,v,p] of LANG){const s=Math.sin(t*1.2+p)*am,q=Math.sin(t*1.8+p*1.7)*am,L=[[x,y],[lp(x,X,.4),lp(y,Y,.1)+s*5],[lp(x,X,.72)+q*6,lp(y,Y,.6)+s*12],[X+q*13,Y+s*15]],N=16,A=[],Z=[],M=[];
    for(let i=0;i<=N;i++){const u=i/N,a=bz(L,u),b=bz(L,Math.min(1,u+.02)),d=bz(L,Math.max(0,u-.02)),l=Math.hypot(b[0]-d[0],b[1]-d[1])||1,nx=-(b[1]-d[1])/l,ny=(b[0]-d[0])/l,W=w*(.7+.5*Math.sin(Math.PI*u))*Math.pow(1-u,.6),e=i%3===1&&u>.3?-7*u:0;A.push([a[0]+nx*(W+e),a[1]+ny*(W+e)]);Z.push([a[0]-nx*(W-e),a[1]-ny*(W-e)]);M.push([a[0]-nx*W*.3,a[1]-ny*W*.3])}
    const g=c.createLinearGradient(x,y,X,Y);g.addColorStop(0,T('etole',v*.5));g.addColorStop(.6,T('etole',v));g.addColorStop(1,T('ombre',v+.1));c.fillStyle=g;c.beginPath();A.concat(Z.slice().reverse()).forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.fill();c.fillStyle=T('etole',v+.24,.6);c.beginPath();Z.concat(M.slice().reverse()).forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.fill();
    for(const f of [.25,.6]){const Pp=M.map((m,i)=>[lp(m[0],A[i][0],f),lp(m[1],A[i][1],f)]).slice(1,13);ligne(c,Pp,T('ombre',.03,.6),3);ligne(c,Pp.map(z=>[z[0]-2,z[1]-1]),T('etole',v+.36,.45),1.100)}brise(c,Z,T('etole',.86,.7),1.300)}}
/* pierres soulevées : av devant ou derrière */
function pierres(c,t,k,av){const r=rn(57);for(let i=0;i<15;i++){const x=(r()-.5)*420,h=30+r()*270,s=5+r()*r()*20,ph=r()*6,dv=Math.abs(x)>130;if(dv!==av)continue;const m=ez(cl(k*1.8-r()*.8));if(m<.02)continue;const X=x+Math.sin(t*.6+ph)*6,Y=lp(2,-h+Math.sin(t*.9+ph)*9,m);c.save();c.translate(X,Y);c.rotate(ph+Math.sin(t*.4+ph)*.3*m);
    const L=[[-s,s*.2],[-s*.6,-s*.7],[s*.2,-s*.9],[s,-s*.2],[s*.7,s*.6],[-s*.3,s*.8]];K6.eclat(c,L,[-s*.1,-s*.05],.42,{r:'pierre',ref:0,ar:1});c.restore();if(m>.5){c.fillStyle=T('pierre',.7,.5);for(let j=0;j<3;j++){const u=(t*.5+j/3+ph)%1;c.fillRect(X+Math.sin(j*5+ph)*s*.6,Y+s+u*26,1.600*(1-u)+.4,1.600*(1-u)+.4)}}}}
/* tentacules sortis de la poitrine : [x,y,angle,longueur,largeur,enroulement,phase] */
const TP=[[-6,-226,3.500,104,8,1.100,0],[-4,-206,3.050,132,9.5,-1.200,1.300],[-6,-188,2.700,112,8.5,1.600,2.200],[2,-170,2.250,94,7.5,-1.500,3.100],[8,-216,-.35,100,8,-1.100,4],[8,-184,.35,92,7.500,1.400,5.200]];
/* la lanterne qu'il a bue, éteinte, à sa ceinture (LORE § 10, fragment du chapitre VI) */const eteinte=(c,x,y,t,s)=>{c.strokeStyle=T('corne',.12);c.lineWidth=2.600;c.beginPath();c.moveTo(x-1,y-5);c.lineTo(x,y+3);c.stroke();lanterne(c,x,y,s||.8,0,{t,a:.07*Math.sin(t*1.250-.8)})};
/* où ses mains reviennent d'elles-mêmes : k 0 armure close, 1 ouverte ; bl : combien il est voûté */
const repos=(k,bl,t)=>({h2:[lp(-128+14*bl,-172+22*bl,k)+Math.sin(t*.7)*4,lp(-226+58*bl,-190+44*bl,k)+Math.sin(t*.95-.6)*6],h:[lp(66,92,k)+Math.sin(t*.6)*2,lp(-146,-106,k)+Math.sin(t*.95)*3]}),voute=o=>+o.bl>1?1.450:+o.bl||0;
/* coude ; p de -1 à 1 : le côté du pli. On n'en change que bras presque tendu, sinon il se retourne */
const pliM=(S,H,a,b,p)=>{const dx=H[0]-S[0],dy=H[1]-S[1],d=Math.max(.01,Math.hypot(dx,dy)),m=Math.min(d,a+b-.5),u=(a*a+m*m-b*b)/(2*m),h=Math.sqrt(Math.max(0,a*a-u*u))*p;return[S[0]+dx/d*u-dy/d*h,S[1]+dy/d*u+dx/d*h]};
function roi(c,x,y,t,o){o=o||{};/* blessé : il flotte plus bas, penché, la tête rentrée, le bras qui commande retombe */const bn=+o.bl||0,bl=voute(o),k=o.ouv||0,rp=repos(k,bl,t),s=o.s||1,fl=(o.vol==null?1:o.vol),b=Math.sin(t*(bl?2.100:1.250))*(2.2+1.300*bl),py=(-26+12*bl)*fl+Math.sin(t*.95)*(6-2*bl)*fl,al=1+.36*(o.al==null?k:o.al);
  c.save();c.translate(x,y);c.scale(s,s);
  /* ombre au sol, qui s'éloigne de lui */if(!o.sansO){c.fillStyle='rgba(6,4,12,.5)';c.beginPath();c.ellipse(4,2,62+py*.3,6,0,0,TAU);c.fill()}
  if(k)pierres(c,t,k,false);if(o.lum!==0)lueur(c,0,-210+py,250,.18+.34*k);
  c.translate(0,py);if(bl){c.translate(0,-120);c.rotate(-.075+.008*Math.sin(t*2.100));c.translate(0,120)}cape(c,t,1);
  /* tentacules du dos */if(k>.05)for(const [a,l,w,cu,ph,bx,by] of [[-.75,170,11,1.500,0,30,-222],[-.25,190,12,-1.400,1.400,34,-206],[.25,160,10.500,1.500,2.800,32,-190],[-1.150,140,9.5,-1.300,4,22,-236]])tent(c,bx,by,a,l*ez(k),w*(.4+.6*k),{t,curl:cu,amp:.45,ph,v:.36,suc:cu>0?1:-1,n:22,lueS:.4*k});
  pose(c,Q.colH,0,b*.8-3*k);
  pose(c,Q.dosR,0,0,.012*Math.sin(t*.9));pose(c,Q.jbL,-14,-138,-.02+.03*Math.sin(t*1.100+1),1.180,1);pose(c,Q.jb,17,-142,.05+.03*Math.sin(t*1.100),1.250,1);pose(c,[Q.bassin,Q.bassinB,Q.bassinC][bn],0,0,.012*Math.sin(t*.9));if(!o.sansL)eteinte(c,-31,-151,t);
  /* bras lointain, tendu : il commande */const S2=[-50-8*k,-232+b],H2=o.h2||rp.h2,E2=pliM(S2,H2,46*al,48*al,o.pli2==null?-1:o.pli2),brasL=()=>{const a=Math.atan2(H2[1]-E2[1],H2[0]-E2[0]),q=o.tour==null?1:o.tour,K={v:.5,m:k>.5?'acier':'peau',k:1.150+.3*k,L:1.150+.45*k,G:5+8*k,f:o.f2==null?.34:o.f2,e:o.e2==null?.75:o.e2,t};
    /* tour : la main se retourne autour de l'avant-bras, de 1 (pouce en haut, bras tendu) à -1 (bras replié). prise : le poing est refermé sur la plaque */c.save();c.translate(H2[0],H2[1]);c.rotate(a+(o.a2==null?.12:o.a2)*q);c.scale(1,Math.sign(q||1)*Math.max(.3,Math.abs(q)));if(o.prise)poing(c,0,0,0,1,{...K,v:.52});else main(c,0,0,0,1,K);c.restore();
    const vt=k*(o.prise?0:1-(o.serre||0));if(vt>.15)for(let i=0;i<3;i++)tent(c,H2[0]-4,H2[1]+4,1.300+i*.4,(26+i*12)*vt,3.400,{t,curl:i%2?1.400:-1.300,ph:i*2,amp:.6,v:.34,n:12});os(c,Q.osB2,E2,H2)};
  /* poitrine */
  if(k>0){const g=c.createRadialGradient(0,-200+b,4,0,-200+b,60);g.addColorStop(0,T('lum',.35+.25*Math.sin(t*2.4)*k));g.addColorStop(.45,T('lum',.12));g.addColorStop(1,T('ombre',.03));c.fillStyle=g;c.beginPath();c.moveTo(-34*k-6,-246+b);c.lineTo(34*k+6,-246+b);c.lineTo(28*k+6,-150+b);c.lineTo(-26*k-6,-150+b);c.fill();
    /* cœur de chair, colonne de tentacules noués */for(let i=0;i<4;i++)tent(c,-12*k+i*8*k,-152+b,-1.570+.1*(i-1.500),92,7*k,{t,amp:.28,ph:i*1.700,curl:.3*(i%2?1:-1),v:.32,suc:i%2?1:-1,min:3*k,eff:.35});
    lueur(c,0,-200+b,54,.5*k);oeil(c,-2,-204+b,1.350*ez(k*1.300-.3),ez(k*2-1)*cligne(t,6.1,.5),-.8+.4*Math.sin(t*.8),.3*Math.sin(t*1.1),.15,{})}
  const ec=k*(1+.06*Math.sin(t*1.250));pose(c,[Q.cg,Q.cgB,Q.cg2][bn],-20*ec,b+3*ec,-.13*ec);pose(c,[Q.cd,Q.cdB,Q.cd2][bn],20*ec+bl,b+3*ec+2*bl,.13*ec+.02*bl);
  /* le bras lointain sort de son épaulière, devant la cuirasse : on voit toujours à quoi il tient */os(c,Q.osA2,S2,E2,1.300);pose(c,bn>1?Q.ep2B:Q.ep2,-58-10*k,-236+b,-.22-.2*k*(1-(o.geste||0))+suit(S2,E2,2.300));if(!o.dev)brasL();
  if(k<.4){/* la couture luit à chaque souffle */const g=(.35+.65*tic(t,2.500,0,2.500))*(1-k*2.500);c.save();c.globalAlpha=Math.max(0,g);c.translate(0,b);brise(c,DENTS,T('lum',.3,.5),4.500);brise(c,DENTS,T('lum',.66),1.600);c.restore()}
  if(k>.1)TP.forEach(([X,Y,a,l,w,cu,ph],i)=>{const m=ez(cl(k*1.700-.1*i));if(m<=.02)return;if(bn>1&&(i===1||i===4)){/* tranché : le moignon bat encore */const P=tent(c,X,Y+b,a,l*m*.46,w,{t,curl:cu*.5,amp:.3,ph,suc:cu>0?1:-1,v:.46,n:12,lueS:.5*k,min:w*.42,eff:.45}),e=P[P.length-1];BL.coupe(c,e[0],e[1],e[2],w*.78,.4,{r:'ombre',ec:.9,k:.5,s:3+i});return}tent(c,X,Y+b,a,l*m,w*(.45+.55*m),{t,curl:cu,amp:.42,ph,suc:cu>0?1:-1,v:.46,n:20,lueS:.5*k})});
  pose(c,Q.gorg,0,b);
  c.save();c.translate(-10-4*k+Math.sin(t*.5)*1.500,-243+b*1.200);c.rotate(-.04+.03*Math.sin(t*.8)-.1*tic(t,7.3,3,.7)*(1-k)-.13*bl+(o.ra||0));c.scale(1.120,1.120);visage(c,t,{st:k>.55?2:1,mu:lp(.3,1,k),lum:o.yeux==null?1:o.yeux,cour:1,oe:cl(k*3-2),lb:1+.25*k,clos:0,bl:o.bl});c.restore();
  if(o.dev)brasL();/* bras proche : la chaîne au poing, l'anneau au nom effacé au bout */
  const S=[50+8*k,-230+b],H=o.h||rp.h,E=pliM(S,H,46*al,48*al,o.pli==null?-1:o.pli),a=Math.atan2(H[1]-E[1],H[0]-E[0]);os(c,Q.osA,S,E,1.300);
  const ch=o.chaine==null?1:o.chaine;if(!o.sansC&&ch>0){c.save();c.globalAlpha=ch;const w=Math.sin(t*1.100)*7,cx=H[0]+Math.cos(a)*12,cy=H[1]+Math.sin(a)*12,fy=-py-4,n=Math.max(4,Math.round((fy-cy+42)/11.5)),L=[[cx,cy],[cx+2,lp(cy,fy,.5)],[cx+w*.6-4,fy+4],[cx-52+w,fy]];chaine(c,L,7.400,n,.46);anneau(c,cx-64+w,fy-4,13,.12*Math.sin(t*1.100));c.restore()}
  poing(c,H[0],H[1],a,1,{v:.54,m:k>.5?'acier':'peau',k:1.150+.3*k,G:5+8*k});os(c,Q.osB,E,H);
  /* chaîne enroulée à l'avant-bras */if(!o.sansC)for(let i=0;i<3;i++){const u=.5+i*.16,X=lp(E[0],H[0],u),Y=lp(E[1],H[1],u),n=[-Math.sin(a),Math.cos(a)];chaine(c,[[X-n[0]*15,Y-n[1]*15],[X-n[0]*6+Math.cos(a)*5,Y-n[1]*6+Math.sin(a)*5],[X+n[0]*6+Math.cos(a)*5,Y+n[1]*6+Math.sin(a)*5],[X+n[0]*15,Y+n[1]*15]],5,5,.5)}
  pose(c,o.bl?Q.epA:Q.ep,54+11*k,-236+b,.16+.2*k*(1-(o.geste||0))+suit(S,E,1.050),1);
  c.translate(0,-py);if(k)pierres(c,t,k,true);
  /* cendre violette qui monte */const r=rn(29);for(let i=0;i<18;i++){const X=(r()-.5)*190,u=(t*(.12+r()*.16)+r())%1,z=.8+r()*1.700;c.fillStyle=T('lum',.4+.4*r(),Math.sin(Math.PI*u)*(.35+.5*k));c.fillRect(X+Math.sin(t+i)*8,-u*260,z,z*1.600)}
  c.restore()}
/* il ouvre lui-même son armure ; u de 0 à 1. Le bras tendu se déplie, balaie vers l'intérieur, les deux poings se ferment sur les bords de la couture ; coudes écartés, il arrache ; puis les bras s'ouvrent, tête renversée */
function ouvre(c,x,y,t,u,o){if(u<=0||u>=1)return roi(c,x,y,t,{...o,ouv:u<=0?0:1});
  const bl=voute(o),A=repos(0,bl,t),Z=repos(1,bl,t),S=(a,b)=>ez((u-a)/(b-a)),k=S(.3,.76),l=S(.75,.96),e=k*(1+.06*Math.sin(t*1.250)),tr=u>.27&&u<.76?Math.sin(t*46)*1.300*Math.min(1,(u-.27)*20):0,m2=(P,R,v)=>[lp(P[0],R[0],v),lp(P[1],R[1],v)],
  /* le poignet reste à une largeur de poing du bord de la plaque, et le suit */b2=[-27-44*e,-184+8*e],b1=[31+44*e,-180+8*e],
  /* bras lointain : tendre, puis replier par le bas */va=S(0,.09),vb=S(.07,.25),arc=[[-132,-192],[-116,-146],[-66,-150],b2],H2=l>0?bz([b2,[-104,-150],[-150,-140],Z.h2],l):vb>0?bz(arc,vb):m2(A.h2,arc[0],va),
  H=l>0?bz([b1,[96,-160],[104,-130],Z.h],l):bz([A.h,[70,-150],[58,-164],b1],S(.03,.25)),pris=u>.245&&u<.775,f=pris?1:l>0?lp(1.250,.34,S(.77,.9)):lp(.34,1.250,S(.12,.245));
  roi(c,x+tr,y,t,{...o,ouv:k,al:l,geste:S(0,.25)*(1-l),dev:u>.13&&u<.86,h2:H2,h:H,pli2:l>0?lp(1,-1,S(.84,.95)):lp(-1,1,S(.05,.11)),tour:l>0?lp(-1,1,S(.79,.9)):lp(1,-1,S(.11,.2)),a2:lp(.12,0,l>0?1-l:vb),prise:pris,serre:l>0?1-S(.8,.95):1,f2:f,e2:lp(.75,.2,l>0?1-l:vb),chaine:u<.5?1-S(.01,.07):S(.9,.99),ra:.22*k*(1-S(.8,.98))+.02*S(0,.1)*(1-S(.8,.98))})}
/* anneau du Lié : fer lourd, nom martelé */
function anneau(c,x,y,q,a){c.save();c.translate(x,y);c.rotate(a||0);c.scale(1,.62);for(const [w,v,d] of [[q*.62,.03,0],[q*.44,.4,0],[q*.14,.9,-q*.12]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.arc(0,d,q,0,TAU);c.stroke()}for(let i=0;i<5;i++){const z=.5+i*.36;c.strokeStyle=T('fer',i===2||i===3?.12:.02);c.lineWidth=1.500;c.beginPath();c.moveTo(Math.cos(z)*q*.86,Math.sin(z)*q*.86);c.lineTo(Math.cos(z+.06)*q*1.14,Math.sin(z+.06)*q*1.14);c.stroke()}c.restore()}
function init(){for(const i of [0,1,2])Q['t'+i]=tete(i);Q.cour=couronne(0);Q.cour1=couronne(1);Q.cour2=couronne(2);Q.genou=genou();Q.robe=[0,1,2].map(i=>ET.robe(i));Q.mant=[0,1,2].map(i=>ET.mantelet(i));Q.vol=[0,1,2].map(i=>ET.volant(i));Q.dRobe=Q.robe[0];Q.dMant=Q.mant[0];Q.cg=moitie(-1);Q.cd=moitie(1);Q.bassin=bassin();Q.bassinB=ET.dechirer(Q.bassin,[[[-52,14],[-50,-30],[-44,-52],[-38,-76],[-33,-92],[-29,-70],[-25,-44],[-20,14]],[[2,14],[5,-24],[3,-48],[10,-84],[15,-104],[20,-82],[24,-58],[23,-30],[30,14]],[[40,14],[43,-46],[47,-66],[53,-50],[70,-46],[76,14]]].map((q,i)=>ET.arrache(q,11+i*6,3)),null);Q.bassinC=ET.dechirer(bassin(1),[[[-54,20],[-52,-36],[-45,-64],[-39,-92],[-32,-108],[-27,-84],[-22,-52],[-16,20]],[[0,20],[3,-26],[1,-52],[7,-92],[13,-122],[22,-112],[29,-116],[33,-88],[31,-58],[36,-32],[38,20]],[[43,20],[46,-52],[49,-78],[55,-58],[74,-50],[80,20]]].map((q,i)=>ET.arrache(q,13+i*6,3)),null);Q.jb=jambe(0);Q.jbL=jambe(1);Q.dosR=dosR();Q.ep=epaule(0);Q.epA=epaule(0,.5);Q.epB=epaule(0,1);/* la cuirasse éclatée : un coin de fer a sauté de chaque côté, on voit son épaisseur puis le corps qu'il cachait */const crev=(L,P,sous,F)=>cale(150,140,75,265,c=>{const m=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]),n=P.length-1,I=P.map(p=>[lp(p[0],m[0],.17),lp(p[1],m[1],.17)]),K=new Path2D();P.forEach((p,i)=>i?K.lineTo(...p):K.moveTo(...p));K.closePath();
    const fer=cale(150,140,75,265,x=>{pose(x,L);x.globalCompositeOperation='source-atop';for(const f of F)BL.arbre(x,...f);x.globalCompositeOperation='destination-out';x.fill(K)},2.2),corps=cale(150,140,75,265,x=>{x.fillStyle='#000';pose(x,L);x.globalCompositeOperation='source-in';x.fillStyle=T('ombre',.05);x.fillRect(-75,-265,150,140);x.globalCompositeOperation='source-atop';sous(x)},2.2);
    c.save();c.clip(K);pose(c,corps);c.globalCompositeOperation='source-atop';for(const [w,a] of [[16,.3],[9,.3]]){c.strokeStyle=T('ombre',0,a);c.lineWidth=w;c.stroke(K)}c.restore();pose(c,fer);
    /* la tranche du métal ne dépasse jamais de la plaque */pose(c,cale(150,140,75,265,c=>{for(let i=0;i<n;i++){const A=P[i],Z=P[i+1],up=(I[i][1]+I[i+1][1])/2>(A[1]+Z[1])/2,k=up?.16:.66;poly(c,[A,Z,I[i+1],I[i]],T('acier',k));brise(c,[A,Z],T('acier',up?.5:.96,.9),1)}c.globalCompositeOperation='destination-in';pose(c,L)},2.2))}),
  cotes=(g,y0)=>c=>{/* flanc : fibres tendues, puis les côtes par-dessus */for(let i=0;i<7;i++)ligne(c,[[g*(64-i*7),y0-34],[g*(54-i*6.500),y0],[g*(46-i*6),y0+34]],T('ombre',.2+.09*(i%3)),4.200);for(let i=0;i<4;i++){const y=y0-22+i*14;for(const [w,v,d] of [[6.500,.1,.8],[4.600,.42,0],[1.500,.78,-1.200]])ligne(c,[[g*62,y-3+d],[g*42,y+5+d],[g*16,y+1+d]],T('corne',v),w)}};
  Q.cgB=crev(Q.cg,[[-66,-226],[-47,-221],[-39,-224],[-33,-211],[-38,-202],[-27,-194],[-31,-184],[-41,-181],[-38,-171],[-58,-164]],cotes(-1,-198),[[-33,-211,-.3,26,1.700],[-27,-194,.5,22,1.500,{g:1}]]);Q.cdB=crev(Q.cd,[[66,-196],[46,-192],[38,-196],[29,-185],[33,-176],[22,-168],[26,-159],[17,-143],[20,-130],[60,-130]],cotes(1,-166),[[29,-185,-2.400,30,1.700],[22,-168,3,18,1.400,{g:1}]]);/* après la rage de la partie 2 : les plaques ne tiennent plus que par le haut */Q.cg2=crev(Q.cg,[[-68,-232],[-50,-228],[-40,-231],[-30,-218],[-34,-207],[-21,-199],[-24,-188],[-13,-180],[-19,-170],[-31,-166],[-29,-156],[-40,-150],[-68,-146]],cotes(-1,-194),[[-30,-218,-.4,30,2],[-13,-180,.3,20,1.600,{g:1}]]);Q.cd2=crev(Q.cd,[[70,-212],[52,-207],[45,-212],[34,-200],[38,-191],[24,-184],[28,-174],[15,-167],[19,-156],[10,-148],[12,-130],[70,-130]],cotes(1,-176),[[34,-200,-2.300,34,2],[15,-167,-2.900,18,1.500,{g:1}]]);Q.ep2B=epaule(1,.5);Q.ep2=epaule(1);Q.colH=colH();Q.gorg=gorg();Q.osA=osA(0);Q.osA2=osA(1);Q.osB=osB(0);Q.osB2=osB(1)}
return{eteinte,Q,init,ouvre,doyen,agenoux,roi,visage,barbe,cape,os,anneau,pierres,meche,manche,LANG}})();
