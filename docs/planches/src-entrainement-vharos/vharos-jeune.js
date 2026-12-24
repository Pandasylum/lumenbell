/* Vharos plus jeune, dans la cour d'entraînement : le même homme que le Doyen du C6 (nez, sourcils, étole, trousseau), droit, cheveux noirs, tempe qui grisonne, robe sans pièce recousue.
   Il regarde vers la droite, origine au sol entre les pieds. Dessiné vers la gauche comme au C6, puis retourné : sa lumière vient alors de la lune.
   Étoffes, manches et mains : K6 et ET du C6 (src-c6-persos). Il ne parle pas : les Doyens se taisent. */
K6.R.peauJ=['#2c1a26','#5c3b44','#986762','#c8937f','#e9c1a4','#fde9d2'];
K6.R.poilJ=['#0f0a12','#21171f','#3b2c37','#5d4854','#8d7680','#cbb7bb'];
K6.R.bureJ=['#110a19','#241730','#3f2b49','#614762','#8f6d7f','#c9a5a0','#ffdfc6'];
K6.R.gris=['#3a323e','#6d6370','#a096a0','#cdc4c8','#ede7e6','#ffffff'];
const VJ=window.VJ=(()=>{const {T,P,piece,pose,bz,etoffe,galon,main,coude,cligne,TAU,cl,ez,lp,rn,lg,poly,ligne,brise}=K6,Q={};
/* calques cuits plus fins que l'écran : la cour les agrandit */const cale=(w,h,ox,oy,f)=>{const L=LB.cacheLayer(w,h,c=>{c.translate(ox,oy);f(c)},{k:FIN});L._b=[-ox,-oy,w,h];return L},FIN=2.6;
/* mèche : une lame courbe, un reflet franc au milieu */
const meche=(c,L,w,v,r)=>{const N=12,A=[],Z=[],G=[];for(let i=0;i<=N;i++){const k=i/N,q=bz(L,k),e=bz(L,Math.min(1,k+.03)),b=bz(L,Math.max(0,k-.03)),l=Math.hypot(e[0]-b[0],e[1]-b[1])||1,W=w*Math.pow(Math.sin(Math.PI*(.2+.8*k)),.8);A.push([q[0]-(e[1]-b[1])/l*W,q[1]+(e[0]-b[0])/l*W]);Z.push([q[0]+(e[1]-b[1])/l*W,q[1]-(e[0]-b[0])/l*W]);if(i&&i<N)G.push([q[0]-w*.35,q[1]])}poly(c,[...A,...Z.reverse()],T(r||'poilJ',v));ligne(c,G,T(r||'poilJ',Math.min(1,v+.3)),Math.max(.6,w*.22))};
/* ---------- tête ---------- base du cou à l'origine */
const VIS='M-20 -39Q-22 -52 -11 -60Q4 -68 17 -58Q26 -48 22 -32Q19 -18 9 -8Q-1 -1 -11 -4Q-18 -7 -17.500 -13Q-20 -15.5 -17 -19Q-19 -18.5 -24 -18Q-27.5 -21 -24.5 -28Q-21 -33 -20 -39Z';
const tete=()=>cale(110,110,56,86,c=>{
  piece(c,'M-9 -16L14 -20L17 6L-10 4Z',.36,{r:'peauJ',w:2});
  piece(c,VIS,.62,{r:'peauJ',w:3.4,n:5,sur(){
    c.fillStyle=T('peauJ',.3,.45);c.fill(P('M7 -46Q17 -44 18 -30Q14 -14 3 -5L-4 -9Q4 -18 4 -30Z'));
    c.fillStyle=T('peauJ',.16,.55);c.fill(P('M-19.500 -38.500Q-10 -41 -2 -37Q-1 -32 -7 -31Q-15 -30.500 -18.500 -33Z'));
    c.fillStyle=T('peauJ',.98,.6);c.fill(P('M-17 -52Q-9 -59 2 -58Q-7 -53 -14 -45Z'));c.fillStyle=T('peauJ',.94,.6);c.fill(P('M-15 -27.500Q-7 -29 -1 -25Q-8 -20.500 -13.500 -22.500Z'));
    for(const [d,a] of [['M-16 -48.500Q-9 -50.500 -2 -48',.35],['M-13 -23Q-7.500 -20 -6.500 -13',.5]]){c.strokeStyle=T('peauJ',.12,a);c.lineWidth=1;c.lineCap='round';c.stroke(P(d))}}});
  /* nez busqué, le même */poly(c,[[-19.5,-39],[-14,-34],[-14.5,-22],[-18.500,-18.500],[-24,-17.500],[-26.500,-22]],T('peauJ',.62));poly(c,[[-19.5,-39],[-17,-35],[-20.500,-24],[-26.500,-22],[-24.500,-28.500]],T('peauJ',.97));brise(c,[[-24.500,-17.800],[-19.500,-18.200],[-15,-21]],T('peauJ',.06,.8),1.2);
  /* barbe courte, taillée : elle suit la mâchoire */
  const BA='M-17.500 -14.500Q-13 -16 -8.500 -13.500Q-4 -12 0 -16Q6 -21 9 -30L14.500 -30Q15.500 -17 8 -7Q0 3 -10 5.500Q-17 4 -19.500 -4Q-20.500 -10 -17.500 -14.500Z';
  piece(c,BA,.42,{r:'poilJ',w:2.2,n:4,e:1.1});c.save();c.clip(P(BA));const r=rn(12);for(let i=0;i<26;i++){const u=r(),x=lp(-17,11,u),y=lp(-9,-22,u*u)+r()*12,l=4+r()*4;c.strokeStyle=T('poilJ',r()<.4?.78:.16,.6);c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-1,y+l*.6,x-2.500-u*2,y+l);c.stroke()}
  /* deux mèches grises au menton */for(const [x,l] of [[-12,9],[-8.500,10]])meche(c,[[x,-6],[x-.8,-2],[x-1.500,2],[x-2.500,l-3]],.9,.2,'gris');c.restore();
  /* bouche, dans la barbe */poly(c,[[-19,-13.600],[-13.500,-14.200],[-8.500,-12],[-13,-11]],T('peauJ',.34));ligne(c,[[-18.800,-13.200],[-13,-12.900],[-8,-11.600]],T('peauJ',.02),1.2);
  /* moustache */meche(c,[[-19,-18],[-15,-18.600],[-9,-16.500],[-6,-9]],1.900,.5);
  /* cheveux noirs, plaqués en arrière depuis le front, mèche par mèche ; ils se rejoignent sur la nuque */
  const CH='M-13.500 -53Q-15 -60 -8 -65Q2 -71 14 -68Q27 -64 30 -48Q31.500 -34 26 -20Q23 -12 17 -14Q14.500 -20 14.500 -27L12 -40Q8 -43 7 -49Q0 -49.500 -4 -54Q-9 -51 -13.500 -53Z';
  piece(c,CH,.36,{r:'poilJ',w:3,n:4,t:.3,e:1.2});
  for(const [L,w,v] of [[[[-12,-55],[-6,-68],[14,-70],[27,-52]],3,.5],[[[-9,-55],[2,-65],[18,-62],[27,-40]],2.800,.3],[[[-4,-55],[7,-60],[19,-52],[25,-28]],2.800,.56],[[[2,-51],[11,-53],[19,-42],[22,-20]],2.600,.26],[[[8,-47],[14,-45],[17.500,-34],[18,-17]],2.200,.46],[[[16,-67],[27,-62],[31,-46],[26,-24]],2.200,.4]])meche(c,L,w,v);
  /* la tempe grisonne : trois fils clairs dans le noir */for(const [L,w,v] of [[[[6,-50],[12,-48],[15.500,-39],[17,-26]],1,.42],[[[8,-45],[12.500,-43],[15,-35],[16,-24]],1.300,.62],[[[4,-52],[13,-53],[19,-43],[21,-28]],.7,.3]])meche(c,L,w,v,'gris');
  /* oreille */c.fillStyle=T('peauJ',.56);c.beginPath();c.ellipse(9,-33,4.2,6.6,-.2,0,TAU);c.fill();c.strokeStyle=T('peauJ',.9);c.lineWidth=1.200;c.beginPath();c.ellipse(9,-33,3.800,6.200,-.2,2.400,5.400);c.stroke();c.fillStyle=T('peauJ',.18);c.beginPath();c.ellipse(9.300,-32.600,1.700,3.500,-.2,0,TAU);c.fill()},3);
/* le catogan, à part : il balance */
const cato=()=>cale(40,50,8,28,c=>{meche(c,[[21,-22],[27,-17],[26,-6],[31,4]],3.200,.3);meche(c,[[20,-20],[24,-14],[24,-4],[27,2]],2,.52);ligne(c,[[17.500,-17],[22.500,-15.500],[27,-18.500]],T('laiton',.55),2);});
/* ---------- robe ---------- droite, sans pièce ni accroc */
const LI=[[[-18,-122],[-23,-84],[-25,-40],[-31,-3]],[[0,-128],[-5,-84],[-3,-40],[-6,0]],[[20,-128],[27,-84],[30,-40],[34,-1]],[[28,-118],[38,-84],[43,-40],[55,-2]]];
const robe=()=>cale(170,170,75,160,c=>{
  etoffe(c,LI,10,{r:'bureJ',seed:14,v:u=>.68-.36*u,pt:4,f:.8,ar:1.4});
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-34,0,2,[[0,T('ombre',.1,0)],[1,T('ombre',.06,.55)]]);c.fillRect(-90,-36,190,40);c.restore();
  ET.panE(c,[[-20,-116],[-22,-86],[-24,-52],[-28,-20]],[[-7,-118],[-10,-86],[-11,-52],[-12,-19]],.6,3);ET.panE(c,[[-1,-120],[-2,-86],[-2,-52],[-4,-16]],[[12,-120],[11,-86],[12,-52],[14,-15]],.48,8);
  ET.corde(c,[[-25,-79],[-12,-75],[4,-73],[19,-76],[34,-82]])},3);
/* la pointe du pied et le trousseau, à part : l'un tape, l'autre pend */
const pied=()=>cale(50,20,45,14,c=>{piece(c,'M-24 -8L-10 -10L-8 1L-39 1Q-37 -6 -24 -8Z',.34,{r:'bureJ',w:2});}),clef=()=>cale(40,44,20,8,c=>ET.cles(c,0,6));
/* mantelet court, posé droit sur les épaules ; col violet, agrafe */
const mant=()=>cale(130,80,62,155,c=>{c.save();c.translate(1,5);c.fillStyle='rgba(8,5,14,.4)';c.fill(new Path2D('M-25 -124Q-28 -108 -29 -99L0 -93L36 -95L42 -108Q38 -136 16 -140Z'));c.restore();
  etoffe(c,[[[-15,-135],[-25,-130],[-30,-117],[-30,-102]],[[-6,-136],[-10,-124],[-12,-110],[-13,-97]],[[9,-139],[14,-126],[15,-112],[15,-95]],[[18,-141],[34,-135],[41,-120],[42,-102]]],8,{r:'bureJ',seed:34,v:u=>.82-.34*u,pt:4,f:.85,ar:1.5})},3);
const col=()=>cale(80,50,40,165,c=>{piece(c,'M-21 -128Q-6 -122 11 -128Q22 -133 23 -147Q15 -140 8 -138.500Q-6 -133.500 -18 -135.500Q-23 -133 -21 -128Z',.5,{r:'etole',w:2});galon(c,[[-21,-128.500],[-6,-123.500],[11,-129],[21.500,-140]],1.600,.55);
  c.fillStyle=T('laiton',.08);c.beginPath();c.arc(-11,-125,4.400,0,TAU);c.fill();c.fillStyle=T('laiton',.72);c.beginPath();c.arc(-11.500,-125.500,3.200,0,TAU);c.fill();c.fillStyle=T('laiton',.98);c.beginPath();c.arc(-12.300,-126.400,1.200,0,TAU);c.fill()},3);
/* le pan du mantelet qui recouvre l'épaule et la naissance de la manche */
const vol=()=>cale(80,70,-2,158,c=>{etoffe(c,[[[7,-137],[4,-128],[3,-117],[2,-108]],[[14,-141],[18,-130],[21,-117],[22,-103]],[[20,-143],[34,-137],[42,-121],[45,-101]]],5,{r:'bureJ',seed:29,v:u=>.72-.3*u,f:.75,ar:1.300,pt:4});c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-120,0,-100,[[0,T('ombre',.05,0)],[1,T('ombre',.05,.36)]]);c.fillRect(0,-122,70,30);c.restore()});
/* une étoffe cuite qui ondule : bandes cisaillées, le bord d'une bande est toujours celui de la suivante. dx(y) : décalage à la hauteur y */
function onde(c,L,x,y,n,dx,sy){const [bx,by,w,h]=L._b,k=L.width/w,H=L.height/n;c.save();c.translate(x,y);if(sy)c.scale(1,sy);for(let i=0;i<n;i++){const y0=by+h*i/n,y1=by+h*(i+1)/n,a=dx(y0),b=(dx(y1)-a)/(y1-y0),p=i<n-1?1.500:0;c.save();c.transform(1,0,b,1,a-b*y0,0);c.drawImage(L,0,i*H,L.width,Math.min(H+p*k,L.height-i*H),bx,y0,w,Math.min(h/n+p,by+h-y0));c.restore()}c.restore()}
function init(){Q.cato=cato();Q.pied=pied();Q.clef=clef();Q.vol=vol();Q.tete=tete();Q.robe=robe();Q.mant=mant();Q.col=col()}
/* o : clos 0 à 1, rx ry regard, hoche (penche la tête), sour (sourcil levé), front 0 à 1 (main au front), barbe 0 à 1 (main à la barbe), soupir,
   appui -1 à 1 (d'un pied sur l'autre), penche (le buste s'avance), doigts et pied 0 à 1 (il tapote), epaules (elles montent), vent 0 à 1 */
/* clignements : jamais réguliers, parfois deux de suite */
const paupiere=t=>{const n=Math.floor(t/3.700),q=rn(n*13+5),d=.4+q()*2.600,db=q()<.3,u=t-n*3.700-d,f=u=>u>0&&u<.17?Math.sin(Math.PI*u/.17):0;return 1-Math.max(f(u),db?f(u-.26):0)};
function visage(c,t,o){pose(c,Q.tete);{c.save();c.translate(21,-19);c.rotate(o.cat||0);pose(c,Q.cato,-21,19);c.restore()}const k=(1-(o.clos||0))*paupiere(t);
  if(k>.15){c.fillStyle=T('gris',.94);c.beginPath();c.ellipse(-10.500,-34,3.700,2.200*k,-.05,0,TAU);c.fill();const x=-11.300+Math.max(-1.700,Math.min(1.700,o.rx||0)),y=-34.100+(o.ry||0);c.fillStyle='#1c1018';c.beginPath();c.arc(x,y,1.800*k,0,TAU);c.fill();c.fillStyle='#ffe6b0';c.fillRect(x-1,y-1,.9,.9)}
  ligne(c,[[-15.500,-34.200],[-10.500,-36.600*k-32.600*(1-k)],[-5,-33.600]],T('peauJ',.03),1.4);
  /* sourcil lourd, il se lève */const s=-2.600*(o.sour||0)+1.300*(o.clos||0)*(1-(o.sour||0));poly(c,[[-21.500,-39.500+s*.6],[-13,-43.500+s],[-1,-40.500+s],[-3,-37.800+s],[-12,-40+s],[-20,-36.800+s*.6]],T('poilJ',.3));brise(c,[[-21.500,-39.500+s*.6],[-13,-43.500+s],[-1,-40.500+s]],T('poilJ',.9),.9)}
function dessine(c,x,y,t,o){o=o||{};const s=o.s||.9,fr=o.front||0,ba=o.barbe||0,g=Math.max(fr,ba),ap=o.appui||0,pe=o.penche||0,ve=o.vent==null?.4:o.vent;
  /* souffle : on inspire plus vite qu'on n'expire ; le buste part, les épaules, la tête et les bras suivent en retard */
  const sf=u=>{const p=((u/4.300)%1+1)%1;return p<.4?ez(p/.4):1-ez((p-.4)/.6)},b=-2.400*sf(t)-1.800*(o.epaules||0)+2*(o.soupir||0),be=-2.400*sf(t-.18)-4.500*(o.epaules||0)+2.600*(o.soupir||0),bb=-1.900*sf(t-.32)+1.800*(o.soupir||0);
  c.save();c.translate(x,y);
  /* son ombre file devant lui, à l'opposé de la lune, comme les autres */{const g=c.createLinearGradient(0,0,0,70);g.addColorStop(0,'rgba(16,7,28,.5)');g.addColorStop(1,'rgba(16,7,28,0)');c.fillStyle=g;c.beginPath();c.moveTo(-44*s,0);c.lineTo(34*s,0);c.quadraticCurveTo(-60,34,-130,70);c.lineTo(-215,70);c.quadraticCurveTo(-120,34,-44*s,0);c.fill()}
  c.fillStyle='rgba(16,7,28,.5)';c.beginPath();c.ellipse(-4,1,48*s,6*s,0,0,TAU);c.fill();c.scale(-s,s);
  /* le bassin passe d'un pied sur l'autre ; le bas de la robe ondule, retenu au sol */
  const hx=5*ap,bas=y=>cl((y+74)/74),haut=y=>cl(-y/84),dR=y=>hx*ez(haut(y))-2.500*pe*haut(y)+bas(y)*bas(y)*((1.100+2.600*ve)*Math.sin(t*1.900-bas(y)*2.600)+2.200*ve);
  c.save();c.translate(-10,0);c.rotate(.2*(o.pied||0));pose(c,Q.pied,10,0);c.restore();onde(c,Q.robe,0,0,10,dR);
  /* clés : elles pendent, elles partent après la hanche */{const a=.05*Math.sin(t*2.300)+.05*ve*Math.sin(t*3.700+1)+.07*(o.elan||0);c.save();c.translate(21+dR(-72),-72);c.rotate(a);pose(c,Q.clef,0,0);c.restore()}
  /* tout le buste tourne autour de la ceinture */c.translate(hx,0);c.translate(2,-78);c.rotate(-.03*ap-.13*pe);c.translate(-2,78);
  const H1=[9,-93+bb*.7],E1=[-27,-91+bb*.5];ET.manche(c,[-13,-118+b],E1,H1,.44,t,{far:1,seed:12,r:'bureJ'});
  const tx=-6+1.500*fr-1.500*pe,ty=-136+be*.9+2.500*fr+1.500*(o.hoche||0),ra=-.02+.02*ap+.08*pe-.3*(o.hoche||0)-.16*fr+.05*ba+.012*Math.sin(t*.6)+(o.tete||0);
  const vM=y=>{const q=cl((y+134)/34);return q*q*((.5+1.500*ve)*Math.sin(t*2.100-q*1.600)+1.200*ve)};onde(c,Q.mant,0,b,5,vM);
  c.save();c.translate(tx,ty);c.rotate(ra);c.scale(.78,.78);visage(c,t,Object.assign({},o,{cat:-ra*.8-.1*ve+.05*Math.sin(t*1.700)+.05*ve*Math.sin(t*3.100)}));c.restore();pose(c,Q.col,0,(b+be)/2);
  /* bras proche : au repos sur l'autre avant-bras ; il monte au front ou à la barbe */
  const A=(X,Y)=>[tx+(X*Math.cos(ra)-Y*Math.sin(ra))*.78,ty+(X*Math.sin(ra)+Y*Math.cos(ra))*.78],R0=[-11,-92+bb*.7],HF=A(-13,-34),HB=A(-13,3+3*Math.sin(t*2.600)*ba),hf=fr>=ba?[HF[0]-1,HF[1]+15]:[HB[0]+2,HB[1]+9],h=[lp(R0[0],hf[0],g)-7*Math.sin(Math.PI*g),lp(R0[1],hf[1],g)],S=[20,-120+be],e=coude(S,h,29,31,-1),dg=(o.doigts||0)*(1-g);
  ET.manche(c,S,e,h,.56,t+2,{seed:21,w:.9,r:'bureJ'});onde(c,Q.vol,0,be,5,y=>1.100*vM(y+3));
  main(c,h[0],h[1],lp(-3.420,fr>=ba?-1.750:-1.900,g),1,{v:.62,k:.56,m:'peauJ',f:lp(.42,fr>=ba?.35:.55,g)-.12*dg,e:.12,t:dg>.02?t*9:t,vie:dg>.02?5*dg:.8});
  c.restore()}
return{Q,init,dessine}})();
