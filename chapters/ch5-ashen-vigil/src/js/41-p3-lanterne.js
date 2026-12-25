/* ================= C5 · phase III : la lanterne du cœur, en fer forgé =================
   Kevin, 24 déc. 2026 : « le point faible P3 : la lanterne est pas super jolie, tu peux refaire ça beau ? »
   Même silhouette que la lanterne de l'ordre (K5.lanterne) : six pans, toit évasé, faîte, anneau. Ici en vraie pièce : fer martelé, laiton usé,
   ogives, volutes, verre fendu, cendre sur le toit. Une seule lanterne : argent quand il la porte, or quand elle avale la lumière du Veilleur.
   Repère : centre du verre en 0,0, unités de K5.lanterne. Calques peints une fois, posés tels quels ; seuls la flamme, le verre et la lueur vivent. */
const LF=(()=>{const {T,cl,ez,lp,TAU}=K5,B=LB.da.brush,P2=d=>new Path2D(d);
const cal=f=>{const L=LB.cacheLayer(48,68,c=>{c.translate(24,38);f(c)},{k:6});return L},pose=(c,L,a)=>{if(a<=.01)return;c.save();c.globalAlpha*=a;c.drawImage(L,-24,-38,48,68);c.restore()};
const tr=(c,d,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke(typeof d==='string'?P2(d):d)},rem=(c,d,col)=>{c.fillStyle=col;c.fill(P2(d))};
const VERRE='M-10.6 -9.4Q0 -6.4 10.6 -9.4L8.8 12Q0 14.4 -8.8 12Z',PANS=['M-10.6 -9.4L-4.9 -7.800L-4.2 13.200L-8.8 12Z','M-4.9 -7.8Q0 -7 4.9 -7.8L4.2 13.2Q0 13.8 -4.2 13.200Z','M4.9 -7.800L10.6 -9.4L8.8 12L4.2 13.2Z'],
  BAS='M-15 -8.2Q-9 -11 -6.6 -16.6Q0 -15.2 6.6 -16.600Q9 -11 15 -8.200Q0 -4 -15 -8.200Z',HAUT='M-8 -18.6Q-3.2 -20.6 -1.7 -25.600H1.7Q3.2 -20.6 8 -18.600Q0 -16.2 -8 -18.600Z',PIED='M-9.6 12.400Q0 15.4 9.6 12.400L7.2 17.2Q0 19.2 -7.2 17.200Z',
  OGIVE='M-10.2 -4.2Q-9.4 -7.6 -7.7 -8.2Q-5.8 -7 -4.8 -3M-4.6 -2.4Q-2.8 -6 0 -7Q2.8 -6 4.6 -2.4M4.8 -3Q5.8 -7 7.7 -8.2Q9.4 -7.6 10.2 -4.2',
  VOLUTE='M-4.3 11.6C-4 8.6 -1.4 9.2 -1.9 10.9C-2.2 11.800 -3.2 11.4 -2.9 10.7M4.3 11.6C4 8.6 1.4 9.2 1.9 10.9C2.2 11.8 3.2 11.4 2.9 10.7M-8.6 10.8C-8.2 7.8 -5.8 8.6 -6.2 10.2C-6.5 11 -7.4 10.7 -7.1 10M8.6 10.8C8.2 7.8 5.8 8.6 6.2 10.2C6.5 11 7.4 10.7 7.1 10',MONT='M-10.6 -9.4L-8.8 12M10.6 -9.4L8.8 12M-4.9 -7.8L-4.2 13.2M4.9 -7.8L4.2 13.2';
/* un fer rond : creux, corps, arête au jour */
const fer=(c,d,w,v)=>{c.lineCap='round';c.lineJoin='round';tr(c,d,T('fer',.05),w+.4);tr(c,d,T('fer',v),w);c.save();c.translate(-w*.22,-w*.12);tr(c,d,T('fer',Math.min(1,v+.45),.9),w*.3);c.restore()};
/* une bande de laiton : terni, usé par endroits */
const bande=(c,d,w)=>{c.lineCap='round';tr(c,d,T('laiton',.05),w+.4);tr(c,d,T('laiton',.42),w);c.save();c.translate(0,-w*.24);c.setLineDash([5.5,1.1,2.4,.7]);tr(c,d,T('laiton',.92),w*.34);c.restore()};
const rivet=(c,L)=>{for(const [x,y] of L){c.fillStyle=T('fer',.02);c.beginPath();c.arc(x+.2,y+.25,.85,0,TAU);c.fill();c.fillStyle=T('laiton',.55);c.beginPath();c.arc(x,y,.62,0,TAU);c.fill();c.fillStyle=T('laiton',1);c.beginPath();c.arc(x-.2,y-.2,.24,0,TAU);c.fill()}};
/* un pan de fer à trois faces, martelé : d contour, F faces [contour, ton], bb boîte */
const pans=(c,d,F,bb,sd)=>{const p=P2(d);c.save();c.lineJoin='round';tr(c,p,T('fer',.05),.5);c.clip(p);F.forEach(([q,v],i)=>{rem(c,q,T('fer',v));c.save();c.clip(P2(q));B(c,null,bb,16,T('fer',Math.min(1,v+.2),.5),sd+i,-1.15+i*.28,3.4,.55);B(c,null,bb,14,T('fer',Math.max(0,v-.22),.5),sd+9+i,-1+i*.28,3,.6);c.restore()});c.restore()};
let Q=null;CHAMBRE5.oubli(()=>{for(const k in Q||{})LB.mem.zero(Q[k]);Q=null});const calques=()=>CHAMBRE5.use()||Q||(Q={
  /* derrière la flamme : les montants du fond, sombres sur la lumière */
  fond:cal(c=>{c.lineCap='round';tr(c,'M-2.6 -8L-2.2 12.4M7.2 -8.4L6.2 12','rgba(40,22,18,.5)',.9);tr(c,'M-10 -6Q0 -8.6 10 -6','rgba(40,22,18,.4)',.8)}),
  /* le verre : bord épais, reflets, fêlure */
  verre:cal(c=>{c.save();c.clip(P2(VERRE));rem(c,'M-10.6 -10L-8.4 -10L-6.6 13L-8.8 13Z','rgba(30,18,20,.26)');rem(c,'M10.6 -10L7.6 -10L6 13L8.8 13Z','rgba(30,18,20,.34)');rem(c,'M-3.6 -8L-1.5 -8L-3 6L-3.900 9Z','rgba(255,255,255,.4)');rem(c,'M-.9 -8L-.3 -8L-1.6 4L-2 4Z','rgba(255,255,255,.34)');rem(c,'M-8.9 -8.6L-7.9 -8.4L-7.7 1L-8.2 3Z','rgba(255,255,255,.38)');rem(c,'M8.9 -8.4L9.5 -8.6L8.4 5L7.8 6Z','rgba(255,255,255,.4)');
    c.lineJoin='miter';for(const [d,w] of [['M4.7 -1.5L2.6 .8L3.2 3.4L.6 5.2L1 8',.42],['M2.6 .8L.4 -.6L-.6 .6',.3],['M3.2 3.4L4.4 4.6',.3]]){tr(c,d,'rgba(36,20,20,.62)',w);c.save();c.translate(-.3,.25);tr(c,d,'rgba(255,255,255,.8)',w*.55);c.restore()}c.restore()}),
  cage:cal(c=>{fer(c,OGIVE,.85,.24);fer(c,VOLUTE,.45,.26);fer(c,MONT,1.5,.27);
    /* ceinture, nouée à chaque montant */fer(c,'M-9.4 7Q0 10 9.4 7',.5,.24);rivet(c,[[-9.2,7.1],[-4.4,8.4],[4.4,8.4],[9.2,7.1]]);
    pans(c,PIED,[['M-11 11L-4.6 11L-3.4 20L-9 20Z',.7],['M-4.6 11H4.6L3.4 20H-3.4Z',.5],['M4.6 11L11 11L9 20L3.4 20Z',.24]],[-10,12,20,8],31);tr(c,'M-4.5 14.4L-3.4 18.4M4.5 14.4L3.4 18.4',T('fer',.06),.5);tr(c,'M-4.9 14.4L-3.8 18.4',T('fer',.95,.7),.3);
    bande(c,'M-9.8 12.2Q0 15.2 9.8 12.2',1.2);bande(c,'M-7 17.4Q0 19.4 7 17.4',.7);
    /* goutte du pied */rem(c,'M-2.3 18.4Q0 19.2 2.3 18.4Q2 21 0 24.400Q-2 21 -2.3 18.4Z',T('fer',.05));rem(c,'M-1.7 18.8Q0 19.4 1.7 18.8Q1.4 21 0 23.4Q-1.4 21 -1.700 18.8Z',T('laiton',.45));rem(c,'M-1.3 19Q-.6 19.3 -.2 19.300L-.4 21.6Q-1.2 20.4 -1.3 19Z',T('laiton',.95))}),
  toit:cal(c=>{/* lambrequin : petites dents de fer sous l'avant-toit, découpées sur la lumière */for(let i=0;i<11;i++){const u=(i+.5)/11,x=lp(-13,13,u),y=-8-(1-Math.pow(2*u-1,2))*-1.75;c.fillStyle=T('fer',i<4?.34:i<8?.2:.12);c.beginPath();c.moveTo(x-1.15,y-.6);c.lineTo(x+1.15,y-.6);c.lineTo(x+.75,y+1);c.lineTo(x,y+2.1);c.lineTo(x-.75,y+1);c.closePath();c.fill()}
    /* col ajouré, entre les deux toits */rem(c,'M-5.6 -19H5.6L6.4 -15.8Q0 -14.6 -6.4 -15.8Z',T('fer',.08));
    pans(c,BAS,[['M-16 -4L-5.2 -4Q-3.7 -11 -2.6 -17H-9Z',.68],['M-5.2 -4H5.2Q3.7 -11 2.6 -17H-2.6Q-3.7 -11 -5.2 -4Z',.46],['M5.2 -4H16L9 -17H2.6Q3.7 -11 5.2 -4Z',.22]],[-15,-17,30,13],5);
    /* rangs de tôle */for(const [d,a] of [['M-8.6 -12.2Q0 -10 8.6 -12.200',1],['M-11.2 -9.900Q0 -6.900 11.2 -9.9',1]]){tr(c,d,T('fer',.06,.8),.45);c.save();c.translate(0,.45);tr(c,d,T('fer',.9,.42),.28);c.restore()}
    /* arêtiers */fer(c,'M-5.1 -6.2Q-3.7 -11.4 -2.7 -15.8',.75,.5);fer(c,'M5.1 -6.2Q3.7 -11.4 2.7 -15.8',.75,.32);bande(c,'M-15 -8.2Q0 -4 15 -8.2',1.25);
    /* crochets de coin */fer(c,'M-14.6 -8.4C-17.4 -8.6 -17.8 -11.6 -15.8 -11.6C-14.8 -11.6 -14.8 -10.4 -15.6 -10.300',.75,.5);fer(c,'M14.6 -8.4C17.4 -8.6 17.8 -11.6 15.8 -11.6C14.8 -11.6 14.8 -10.4 15.6 -10.3',.75,.3);rivet(c,[[-10.6,-7.3],[-5.3,-6.4],[0,-6.1],[5.3,-6.4],[10.6,-7.3]]);
    pans(c,HAUT,[['M-9 -15L-2.8 -15Q-1.5 -20 -.7 -26H-3Z',.7],['M-2.8 -15H2.8Q1.5 -20 .7 -26H-.7Q-1.5 -20 -2.8 -15Z',.48],['M2.8 -15H9L3 -26H.7Q1.5 -20 2.8 -15Z',.24]],[-8,-26,16,10],17);bande(c,'M-7.9 -18.5Q0 -16.1 7.9 -18.5',.85);
    /* faîte et anneau */c.fillStyle=T('fer',.03);c.beginPath();c.arc(0,-26.7,2.3,0,TAU);c.fill();c.fillStyle=T('laiton',.4);c.beginPath();c.arc(0,-26.7,1.85,0,TAU);c.fill();c.fillStyle=T('laiton',.95);c.beginPath();c.arc(-.6,-27.3,.65,0,TAU);c.fill();fer(c,(()=>{const p=new Path2D();p.arc(0,-31.2,2.9,0,TAU);return p})(),1.15,.5);
    /* la cendre s'est posée sur le versant au vent */for(const [d,v] of [['M-13.9 -8.8Q-10.4 -10.8 -8.8 -13.4Q-7.9 -13 -8 -11.8Q-6.5 -11.4 -6.6 -9.8Q-7.6 -9.6 -8 -8.4Q-9.4 -8.600 -10 -7.7Q-12 -7.9 -13.9 -8.8Z',.5],['M-13.5 -8.900Q-10.4 -10.8 -8.8 -13.2Q-8.2 -12.6 -8.6 -11.6Q-7.6 -11 -7.8 -10.2Q-9 -9.800 -9.4 -9Q-11.6 -8.4 -13.5 -8.9Z',.78],['M-6.6 -18.9Q-4.2 -20 -3.3 -21.6Q-2.6 -21 -3 -19.8Q-3.900 -19 -4.6 -18.2Z',.74]])rem(c,d,T('cendre',v))}),
  /* sa propre lumière sur son fer : sous l'avant-toit, au ras des montants, sur le pied et la goutte */
  or:chaudL('#ffb04e','#ffe9b4'),arg:chaudL(T('argent',.62),T('argent',1))});
function chaudL(a,b){return{t:cal(c=>{c.lineCap='round';tr(c,'M-13.6 -7.2Q0 -3.1 13.6 -7.2',a,.7);tr(c,'M-10 -6.2Q0 -3 10 -6.2',b,.38);rem(c,'M-4.3 -18.1H-2.5L-2.700 -16.2L-4.700 -16.4ZM-1 -17.900H1L1.1 -15.8H-1.1ZM2.5 -18.1H4.3L4.7 -16.4L2.7 -16.200Z',b)}),
  c:cal(c=>{c.lineCap='round';tr(c,'M-9.7 -8.6L-8 11.8M9.7 -8.6L8 11.8M-4 -7L-3.4 12.6M4 -7L3.4 12.6',a,.55);tr(c,'M-9 11.5Q0 14.3 9 11.5',b,.55);tr(c,'M-4.2 18.6L-3.800 16.4',a,.4);tr(c,'M-9 6.6Q0 9.600 9 6.6',a,.3)})}}
/* flamme à trois langues ; au cœur, une goutte d'argent : ce qui reste de l'ami */
const flamme=(c,t,k,g)=>{const q=Math.sin(t*7)*1.1+Math.sin(t*13.7)*.5,h=(1+.09*Math.sin(t*17)+.05*Math.sin(t*29))*(.9+.16*g),l=(w,z,col,a)=>{c.save();c.globalAlpha*=a*k;c.fillStyle=col;c.beginPath();c.moveTo(q*z,11.6-19.4*h*z);c.bezierCurveTo(q*.4+2*w,11.6-13*z,5.6*w,11.6-8*z,4.5*w,11.6-2.8*z);c.quadraticCurveTo(0,13.6,-4.5*w,11.6-2.8*z);c.bezierCurveTo(-5.8*w,11.6-7*z,-1.7*w+q*.3,11.6-10.6*z,q*z,11.6-19.4*h*z);c.fill();c.restore()},
  duo=(w,z,ar,or,a)=>{if(g<.99)l(w,z,ar,a*(1-g));if(g>.01)l(w,z,or,a*g)};duo(1.5,1,T('argent',.6),'#ffab3d',.75);duo(1.16,.86,T('argent',.8),'#ffd36e',.95);duo(.84,.68,T('argent',.93),'#fff0bd',1);l(.5,.46,'#ffffff',1);
  /* deux étincelles qui montent */for(let i=0;i<2;i++){const u=(t*.8+i*.5)%1;c.save();c.globalAlpha*=k*(1-u);c.fillStyle=g>.5?'#fff0b8':'#fff';c.fillRect((i?-2.6:2.2)+Math.sin(t*4+i)*1.3,3-u*10,.9,.9);c.restore()}};
/* halo serré, qui éclaire au lieu de voiler : les sombres se réchauffent, les clairs restent */
const halo=(c,r,a,g,t)=>{const b=1+.05*Math.sin(t*8),q=c.createRadialGradient(0,0,2,0,0,r*b),m=(or,ar)=>or.map((v,i)=>Math.round(lp(ar[i],v,g))).join(',');c.save();c.globalCompositeOperation='screen';q.addColorStop(0,'rgba('+m([255,196,104],[214,222,230])+','+a+')');q.addColorStop(.3,'rgba('+m([226,122,42],[150,162,174])+','+a*.62+')');q.addColorStop(.65,'rgba('+m([140,60,22],[80,88,98])+','+a*.3+')');q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(-r*1.1,-r*1.1,r*2.2,r*2.2);c.restore()};
/* les rais que la cage découpe : un par pan, ils tournent avec elle */
const rais=(c,t,k,a0)=>{c.save();c.globalCompositeOperation='screen';for(let i=0;i<6;i++){const q=a0+[-.62,-.2,.2,.62,PI-.3,PI+.3][i]+.03*Math.sin(t*1.7+i*2),L=(62+16*(i%2)+6*Math.sin(t*3+i))*(i>3?.7:1),nx=Math.cos(q),ny=Math.sin(q);for(const [w0,w1,a] of [[4.2,15,.2],[2.6,8,.26]]){const g=c.createLinearGradient(nx*7,ny*7,nx*L,ny*L);g.addColorStop(0,'rgba(255,190,96,'+a*k+')');g.addColorStop(.45,'rgba(232,130,48,'+a*.45*k+')');g.addColorStop(1,'rgba(120,50,20,0)');c.fillStyle=g;c.beginPath();c.moveTo(nx*7-ny*w0,ny*7+nx*w0);c.lineTo(nx*L-ny*w1,ny*L+nx*w1);c.lineTo(nx*L+ny*w1,ny*L-nx*w1);c.lineTo(nx*7+ny*w0,ny*7-nx*w0);c.fill()}}c.restore()};
/* k Lumen d'argent, g part d'or 0 à 1, sou toit soulevé par la pression */
function draw(c,x,y,s,o){const Q=calques(),t=o.t||0,k=o.k==null?1:o.k,g=o.g||0,sou=o.sou||0;c.save();c.translate(x,y);c.rotate(o.a||0);c.scale(s,s);
  if(k>0&&o.halo!==0)halo(c,44,.62*k*(1-g*.6),g,t);
  /* le verre, pan par pan : le pan de face le plus clair */const teinte=(or)=>PANS.forEach((d,i)=>{const X=[-5,0,5][i],q=c.createRadialGradient(X*.5,4,.6,X*.5,3,15);if(or){const v=i===1;q.addColorStop(0,'#ffeeb8');q.addColorStop(.3,v?'#fdb950':'#f7a63e');q.addColorStop(.66,v?'#dd7a26':'#c4651f');q.addColorStop(1,i===2?'#66290f':'#8a3d14')}else{q.addColorStop(0,T('argent',.3+.7*k));q.addColorStop(.45,T('argent',.2+(i===1?.6:.5)*k));q.addColorStop(1,T('argent',.06+(i===2?.24:.36)*k))}rem(c,d,q)});
  if(g<.99)teinte(0);if(g>.01){c.save();c.globalAlpha*=g;teinte(1);c.restore()}
  if(sou>.02){/* le jour entre le verre et le toit levé */c.save();c.globalAlpha*=cl(sou);rem(c,'M-10.6 -9.4Q0 -6.4 10.6 -9.4L11.4 '+(-9.6-2.6*sou)+'H-11.4Z','#ffe9b4');c.restore()}
  pose(c,Q.fond,1);if(k>0)flamme(c,t,Math.max(k,g),g);pose(c,Q.verre,.62+.3*(1-g));const L=(n,a)=>{pose(c,Q.arg[n],a*k*(1-g)*.8);pose(c,Q.or[n],a*g)},f=.86+.14*Math.sin(t*8);
  pose(c,Q.cage,1);L('c',f);c.translate(0,-2.4*sou+.25*sou*Math.sin(t*31));c.rotate(-.035*sou);pose(c,Q.toit,1);L('t',f);c.restore()}
/* le piton du col : une rosace de fer, un clou de laiton */
const piton=(c,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);for(const [r,v,d] of [[4.2,.05,.3],[3.8,.34,0],[2.9,.5,-.25]]){c.fillStyle=T('fer',v);c.beginPath();for(let i=0;i<16;i++){const q=i/16*TAU,z=r*(i%2?.86:1);c.lineTo(Math.cos(q)*z+d,Math.sin(q)*z+d)}c.fill()}rivet(c,[[0,0]]);c.restore()};
return{draw,halo,rais,piton}})();
/* où elle pend : au bout de sa chaîne, sous le col de l'armure (mêmes points que geant.js). fam angle, 0 au repos */
const pendC=(P,G,t)=>({a:Math.sin(t*1.05)*.07,W:p=>G.M(G.R([p[0],p[1]+(G.br||0)])),s:P.s});
/* le point faible. La plaie de la poitrine s'ouvre, la lanterne en sort au bout de sa chaîne, un peu plus près de nous ; l'argent y tourne à l'or, la pression lui lève le toit.
   k ouverture 0 à 1, vu présence, t temps, X le géant à l'image */
function coeur3(c,X,k,vu,t,to){const o=cl(k);if(o<=.01||vu<=.01)return;const N=pendC(X.P,X.G,t),e=ez(o),d=t-to,choc=d>0?.2*Math.exp(-d*2.6)*Math.sin(d*8.5):0,a=N.a+choc,A=N.W([-10,-290]),s=N.s*lp(1.75,2.3,e),l=N.s*lp(72,82,e),p=[A[0]-Math.sin(a)*l,A[1]+Math.cos(a)*l];c.save();c.globalAlpha*=vu;
  /* le creux s'assombrit juste derrière elle, sa lumière accroche l'acier autour */c.save();c.translate(p[0],p[1]);const z=N.s;{const g=c.createRadialGradient(0,0,14*z,0,0,64*z);g.addColorStop(0,'rgba(18,12,14,'+.72*o+')');g.addColorStop(.6,'rgba(18,12,14,'+.4*o+')');g.addColorStop(1,'rgba(18,12,14,0)');c.fillStyle=g;c.fillRect(-66*z,-66*z,132*z,132*z)}
  LF.halo(c,150*z,.72*e,1,t);c.rotate(a);c.scale(s,s);LF.rais(c,t,e,PI*.95);c.restore();
  c.globalAlpha*=cl(o*3);/* la chaîne sort de sous le col, par un piton rivé à l'acier */if(e>.15){const m=[p[0]+Math.sin(a)*34*s,p[1]-Math.cos(a)*34*s],h=N.W([-10,-306]),q=v=>[lp(h[0],m[0],v),lp(h[1],m[1],v)];LF.piton(c,h[0],h[1],s);K5.chaine(c,[h,q(.33),q(.67),m],2.5*s,2,.55)}
  LF.draw(c,p[0],p[1],s,{a,t,k:1,g:cl(o*1.5),sou:e});c.restore()}
