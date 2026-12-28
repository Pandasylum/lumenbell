/* L'Argenté : dernier gardien, vieux et vivant. La même tenue que le Veilleur, usée et déteinte ; capuche tombée, visage nu. Origine aux pieds, il regarde à gauche.
   Il lève sa lanterne d'une main et barre le passage de l'autre avec son bâton. Hauteur : environ 180. */
const AG=(()=>{const {T,piece,etoffe,galon,depot,lanterne,bz,lp,cl,rn,lg,poly,ligne,brise,lisse,TAU}=K5,{cale,pose,seg}=DZ;
const Q={},LA=[-72,-184];
const cape=()=>cale(240,190,100,180,c=>{etoffe(c,[[[-6,-142],[-2,-104],[-4,-60],[-3,-27]],[[14,-146],[26,-104],[31,-60],[37,-20]],[[28,-142],[50,-106],[60,-60],[78,-17]],[[34,-136],[64,-106],[80,-64],[108,-20]]],8,{r:'drap',seed:14,v:u=>.42-.2*u,pt:5,px:3,f:.55,ar:1.4});
  /* ourlet pâli par la cendre, une pièce recousue */c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-46,0,-14,[[0,T('cendre',.6,0)],[1,T('cendre',.7,.5)]]);c.fillRect(-60,-50,220,50);poly(c,[[50,-66],[70,-62],[72,-42],[53,-44]],T('drap',.36));c.strokeStyle=T('lin',.4);c.lineWidth=.9;c.setLineDash([3,2.6]);c.beginPath();c.moveTo(50,-66);c.lineTo(70,-62);c.lineTo(72,-42);c.lineTo(53,-44);c.closePath();c.stroke();c.restore()});
/* tronc 1 : sans jambes ni ombre, pour l'Argenté qui bouge (src-c5-p1) */const corps=tronc=>cale(160,190,80,180,c=>{if(!tronc){K5.ombre(c,4,2,(52)*1.25,(4.5)*1.5,0.7);
  /* bottes et jambes : genoux un peu pliés */
  const jb=(x,v,o)=>{piece(c,`M${x-9} -66L${x+10} -66Q${x+9} -44 ${x+7} -34L${x-9} -34Q${x-13} -50 ${x-9} -66Z`,[x-13,-66,24,32],v-.04,{...o,r:'drap',w:2.4});piece(c,`M${x-10} -38L${x+8} -38Q${x+9} -18 ${x+8} -2L${x-9} -2Q${x-12} -20 ${x-10} -38Z`,[x-12,-38,21,37],v,{...o,r:'cuir',w:2.4});piece(c,`M${x-9} -7L${x+8} -7L${x+9} 1L${x-23} 1Q${x-21} -5 ${x-9} -7Z`,[x-23,-7,32,9],v,{...o,r:'cuir',w:1.6});piece(c,`M${x-12} -40Q${x-1} -35 ${x+10} -40L${x+10} -32Q${x-1} -27 ${x-12} -32Z`,[x-12,-40,22,13],v+.12,{...o,r:'cuir',w:1.6});galon(c,[[x-11,-17],[x-1,-14],[x+8,-17]],1.3,.42)};jb(-15,.34,{far:1});jb(16,.5,{})}
  /* tunique */
  etoffe(c,[[[-22,-92],[-26,-76],[-29,-62],[-33,-44]],[[-4,-90],[-6,-74],[-6,-56],[-7,-38]],[[14,-90],[18,-74],[20,-56],[24,-38]],[[24,-92],[30,-78],[34,-62],[38,-46]]],7,{r:'drap',seed:24,v:u=>.6-.24*u,pt:5,f:.7,ar:1.2});
  piece(c,'M-24 -138Q-32 -116 -25 -86L25 -86Q32 -112 26 -140Q2 -152 -24 -138Z',[-32,-150,64,64],.5,{r:'drap',w:5});
  /* tabard crème passé, lanterne de l'ordre, bord effiloché */
  const EMB5={l:[[[[-4.5,9.5],[-6,-2.5],[0,-9.5],[6,-2.5],[4.5,9.5]],1],[[[0,-1.5],[0,5.5]],0]]},t='M-22 -132L6 -134L8 -84L10 -36L4 -40L0 -33L-6 -39L-12 -32L-17 -38L-23 -34L-24 -84Z';piece(c,t,[-24,-134,34,102],.62,{r:'lin',w:3.6});c.save();c.clip(new Path2D(t));const S=etoffe(c,[[[-23,-136],[-24,-108],[-25,-76],[-24,-30]],[[-8,-137],[-8,-108],[-9,-76],[-7,-30]],[[7,-137],[8,-108],[9,-76],[11,-30]]],6,{r:'lin',seed:15,v:u=>.7-.2*u,f:.35,ar:1});/* la lanterne de l'ordre, tissée dans ses plis */LB.tisse.etoffe(c,EMB5,S,{w:1.9,u:.47,y:-58.5,relief:.4,pas:.9,ton:l=>T('laiton',cl(.3+l*.2)),creux:'rgba(44,34,18,.5)'});c.fillStyle=lg(c,0,-62,0,-32,[[0,T('cendre',.5,0)],[1,T('cendre',.42,.7)]]);c.fillRect(-26,-64,40,34);c.restore();
  /* ceinture, bourse, trousseau de clés */
  piece(c,'M-27 -93Q0 -86 28 -94L28 -84Q0 -76 -27 -83Z',[-27,-94,55,18],.46,{r:'cuir',w:2});poly(c,[[-13,-91],[-2,-89.5],[-2,-78.5],[-13,-80]],T('laiton',.14));poly(c,[[-11.5,-89.5],[-3.5,-88.5],[-3.5,-80],[-11.5,-81.3]],T('laiton',.62));poly(c,[[-9.5,-87.3],[-5.5,-86.8],[-5.5,-82],[-9.5,-82.6]],T('laiton',.1));
  piece(c,'M13 -86L27 -87Q31 -74 26 -68Q18 -65 12 -69Q9 -77 13 -86Z',[9,-87,22,22],.52,{r:'cuir',w:2})});
/* mantelet et capuche tombée dans le dos */
const mant=()=>cale(130,90,60,170,c=>{c.save();c.translate(1,5);c.fillStyle='rgba(8,7,10,.4)';c.fill(new Path2D('M-18 -146Q-38 -136 -40 -112L-8 -106L36 -106L48 -116Q46 -140 26 -150Z'));c.restore();
  piece(c,'M4 -152Q22 -168 42 -156Q56 -142 46 -124Q34 -118 24 -132Q12 -142 4 -152Z',[4,-166,50,46],.4,{r:'drap',w:4});etoffe(c,[[[8,-152],[24,-158],[36,-150],[42,-128]],[[14,-154],[34,-162],[48,-148],[46,-126]]],3,{r:'drap',seed:36,v:()=>.3,f:.5,ar:1.2});
  etoffe(c,[[[-14,-147],[-30,-142],[-38,-128],[-40,-110]],[[-6,-148],[-12,-134],[-18,-118],[-18,-104]],[[10,-150],[14,-134],[16,-118],[16,-101]],[[24,-148],[40,-140],[47,-124],[49,-110]]],8,{r:'drap',seed:34,v:u=>.68-.28*u,pt:6,f:.8,ar:1.5});
  galon(c,[[-16,-147],[-4,-143],[12,-146],[25,-150]],1.8,.46);
  /* fermail */c.fillStyle=T('laiton',.1);c.beginPath();c.arc(-6,-142,4.6,0,TAU);c.fill();c.fillStyle=T('laiton',.66);c.beginPath();c.arc(-6.4,-142.4,3.3,0,TAU);c.fill();c.fillStyle=T('argent',.9);c.beginPath();c.arc(-7,-143,1.3,0,TAU);c.fill()},2.6);
/* tête : profil de trois quarts, front haut, nez long, joues creuses, barbe courte ; les cheveux partent au vent. Origine à la base du cou */
const tete=()=>cale(80,80,44,56,c=>{const L=s=>new Path2D(s);
  piece(c,'M-7 -8L8 -10L12 6L-8 6Z',[-8,-10,20,16],.3,{r:'peau',w:2});
  /* cheveux de derrière */poly(c,[[2,-38],[14,-34],[19,-22],[16,-6],[8,-4],[4,-18]],T('poil',.2));
  const f=L('M-9 -37Q2 -43 11 -35Q16 -26 12 -14Q8 -5 -1 -2Q-9 -2 -12 -9L-12.5 -14L-13 -17.500Q-17.5 -17.5 -17 -20L-12.5 -27Q-13 -33 -9 -37Z');piece(c,f,[-18,-43,34,42],.56,{r:'peau',w:3,n:4});c.save();c.clip(f);
  c.fillStyle=T('peau',.22,.55);c.fill(L('M4 -26Q12 -28 14 -14L2 -2L-3 -8Q4 -14 4 -26Z'));   /* tempe et joue creuse */
  c.fillStyle=T('peau',.12,.8);c.fill(L('M-12 -27Q-6 -29.5 -1 -26.500Q-1.5 -22 -6 -21.500Q-10 -21.5 -12 -24Z'));   /* orbite */
  c.fillStyle=T('peau',.96,.8);c.fill(L('M-10 -36Q-3 -40 3 -37Q-4 -35 -8 -30Z'));c.fillStyle=T('peau',.9,.75);c.fill(L('M-10.5 -20Q-5 -20 -1.5 -16Q-6 -13.5 -10 -15Z'));
  for(const [d,a] of [['M-9 -33.500Q-3 -35.5 3 -33.5',.5],['M-8.5 -31Q-3 -32.5 3 -30.5',.42],['M1 -25Q4 -25 6 -27M1 -23.500Q4 -23 6 -23.5',.6],['M-9 -18.500Q-5 -16.5 -4 -12',.6]]){c.strokeStyle=T('peau',.06,a);c.lineWidth=.9;c.lineCap='round';c.stroke(L(d))}c.restore();
  /* nez */poly(c,[[-12.5,-27],[-9,-24],[-10,-17],[-13,-17.2],[-17.4,-18.6]],T('peau',.7));poly(c,[[-12.5,-27],[-11,-25],[-14,-19],[-17.4,-18.6]],T('peau',1));brise(c,[[-17,-18.2],[-13,-16.8],[-10.5,-17.4]],T('peau',.04,.8),1);
  /* œil gris, paupière lourde */c.fillStyle=T('poil',.9);c.beginPath();c.ellipse(-7.5,-23.7,2.4,1.3,-.06,0,TAU);c.fill();c.fillStyle=T('fer',.14);c.beginPath();c.arc(-8.3,-23.7,1.150,0,TAU);c.fill();ligne(c,[[-10.5,-24.2],[-7.5,-25.4],[-4.5,-23.9]],T('peau',.02),1.2);
  /* oreille */c.fillStyle=T('peau',.42);c.beginPath();c.ellipse(7.5,-22,2.8,4.6,-.2,0,TAU);c.fill();c.fillStyle=T('peau',.12);c.beginPath();c.ellipse(7.8,-21.8,1.3,2.7,-.2,0,TAU);c.fill();
  /* sourcil */poly(c,[[-13.5,-27.5],[-8,-30.5],[-1.5,-28.5],[-3,-26.8],[-8,-28],[-12.5,-25.8]],T('poil',.72));brise(c,[[-13.5,-27.5],[-8,-30.5],[-1.5,-28.5]],T('poil',1),.9);
  /* barbe et moustache : mèches */
  const m=(P,w,v)=>{const N=10,A=[],Z=[];for(let i=0;i<=N;i++){const k=i/N,q=bz(P,k),e=bz(P,Math.min(1,k+.03)),b=bz(P,Math.max(0,k-.03)),l=Math.hypot(e[0]-b[0],e[1]-b[1])||1,W=w*Math.pow(Math.sin(Math.PI*(.16+.84*k)),.8);A.push([q[0]-(e[1]-b[1])/l*W,q[1]+(e[0]-b[0])/l*W]);Z.push([q[0]+(e[1]-b[1])/l*W,q[1]-(e[0]-b[0])/l*W])}poly(c,[...A,...Z.reverse()],T('poil',v));const G=[];for(let i=1;i<N;i++){const q=bz(P,i/N);G.push([q[0]-w*.35,q[1]])}ligne(c,G,T('poil',Math.min(1,v+.3)),.9)};
  m([[7,-17],[8,-8],[4,2],[0,10]],3.6,.22);m([[3,-12],[3,-4],[-2,6],[-4,15]],4,.36);m([[-2,-10],[-1,-2],[-6,8],[-9,18]],4.4,.52);m([[-7,-10],[-7,-2],[-11,6],[-13,14]],3.8,.66);m([[-10,-11],[-12,-5],[-14,1],[-16,6]],2.8,.78);
  m([[-11,-15.5],[-7,-15],[-2,-12],[1,-7]],2.2,.7);m([[-12,-15.5],[-14,-13.5],[-15,-10],[-14.5,-7]],1.7,.92);
  /* cheveux : tirés en arrière, dégarni sur le front */
  m([[-3,-39],[6,-44],[16,-38],[22,-28]],4.2,.62);m([[2,-38],[11,-39],[18,-30],[21,-17]],4.4,.44);m([[5,-33],[13,-32],[17,-22],[17,-9]],3.8,.3);m([[-6,-38.5],[3,-44],[14,-43],[25,-36]],2.2,.86);m([[12,-34],[21,-30],[27,-24],[33,-23]],2,.6)},3);
/* bâton de l'ordre : même crosse que celui du Veilleur, sans lanterne */
const baton=()=>cale(60,200,30,190,c=>{poly(c,[[-2.7,0],[-2.1,-134],[2.1,-134],[2.7,0]],T('cuir',.2));poly(c,[[-2.7,0],[-2.1,-134],[-.2,-134],[-.2,0]],T('cuir',.62));for(let y=-8;y>-130;y-=9)brise(c,[[-2.4,y],[2.4,y-3]],T('cuir',.06,.7),.9);
  const cr=new Path2D('M0 -132C0 -146 20 -148 21 -168C21 -184 8 -190 -3 -184C-9 -180 -8 -172 -2 -172');for(const [w,v] of [[5,.08],[3.3,.44],[1.1,.9]]){c.strokeStyle=T('laiton',v);c.lineWidth=w;c.lineCap='round';c.stroke(cr)}for(const [y,h] of [[-4,4],[-46,3],[-100,3],[-134,5]]){c.fillStyle=T('laiton',.2);c.fillRect(-3.6,y,7.2,h);c.fillStyle=T('laiton',.7);c.fillRect(-3.6,y,2.6,h)}},2.6);
/* bras vivant : manche large, canon de cuir, main */
function bras(c,S,E,H,v,o){let s=seg(S,E,9,10.5,8);if(o&&o.lin){c.save();c.translate(...S);o.lin(c,[E[0]-S[0],E[1]-S[1]],.6);c.restore()}else piece(c,s.d,s.bb,v,{...o,r:'drap',w:2.6});{const e=`M${E[0]-8.5} ${E[1]}A8.5 8.5 0 1 0 ${E[0]+8.5} ${E[1]}A8.5 8.5 0 1 0 ${E[0]-8.5} ${E[1]}Z`;piece(c,e,[E[0]-9,E[1]-9,18,18],v,{...o,r:'drap',w:2.2})}s=seg(E,H,7.8,8.5,5);piece(c,s.d,s.bb,v+.02,{...o,r:'drap',w:2.2});const g=seg([lp(E[0],H[0],.38),lp(E[1],H[1],.38)],[lp(E[0],H[0],.94),lp(E[1],H[1],.94)],8,7,5.3);piece(c,g.d,g.bb,v+.02,{...o,r:'cuir',w:2});for(const k of [.12,.88])galon(c,[g.at(k,7),g.at(k+.04,0),g.at(k,-7)],1.3,.44)}
/* ses mains : celles du Veilleur (LB.mains), à sa peau. E le coude, H le poignet, il regarde à gauche. tient : la main proche sur son bâton, a l'angle de la hampe vers la crosse ; pend : refermée sur l'anneau de sa lanterne (f 1), posée sur lui (f .55) */
LB.mains.ton('argente',{bord:T('peau',.24),ombre:T('peau',.42),peau:T('peau',.66),jour:T('peau',.88)});
const dir=(E,H)=>{const x=H[0]-E[0],y=H[1]-E[1],l=Math.hypot(x,y)||1;return[x/l,y/l]},
  tient=(c,E,H,a,o)=>LB.mains.prise(c,H,a,dir(E,H),{ton:'argente',mir:1,...o}),pend=(c,E,H,f,o)=>LB.mains.libre(c,H,dir(E,H),f,{ton:'argente',mir:1,...o});
/* N : ses pièces neuves. Q : celles qu'il porte ; blessé (AV.porte), le manteau, le corps et la cape viennent des pièces déchirées */
const N=ARGENTE5.cuve({cape,corps:()=>corps(),mant,tete:()=>tete(),baton});let bl=0;
Object.defineProperties(Q,{tete:{get:()=>N.tete},baton:{get:()=>N.baton},mant:{get:()=>bl?AV.Q['mant'+bl]:N.mant},corps:{get:()=>bl?AV.Q['corps'+bl]:N.corps},cape:{get:()=>bl>1?AV.Q.cape2:N.cape},lin:{get:()=>bl?AV.lin:null},fele:{get:()=>bl>1}});
/* la cape cuite, recopiée par bandes : chaque bande suit la précédente avec retard */
function capeVive(c,t,f){f=f||1;const L=Q.cape,[x,y,w,h]=L._b,n=48,k=L.width/w;for(let i=0;i<n;i++){const u=(i+.5)/n,d=(Math.sin(t*1.25-u*2.3)*5*u*u+Math.sin(t*2.1-u*3.4)*1.5*u*u)*f;c.drawImage(L,0,Math.floor(i*L.height/n),L.width,Math.ceil(L.height/n)+1,x+d,y+i*h/n,w*(1+.02*u*Math.sin(t*1.25-1)),h/n+1/k+.35)}}
function paupiere(c,t){const u=((t+1)%4.7)/.16;if(u<1){c.fillStyle=T('peau',.4);c.beginPath();c.ellipse(-7.5,-23.9,3,2.1*Math.sin(Math.PI*u),-.06,0,TAU);c.fill()}}
/* la tête cuite, recopiée par bandes sous le menton : la barbe suit l'air et le souffle, le crâne ne bouge pas ; f : force */
function teteVive(c,t,f){const L=Q.tete,[x,y,w,h]=L._b,k=L.width/w,y0=-9,h0=y0-y;/* un peu de recouvrement, sinon une ligne se voit à la jonction */c.drawImage(L,0,0,L.width,h0*k+1.6,x,y,w,h0+1.6/k);const n=Math.ceil((h-h0)*k/2);for(let i=0;i<n;i++){const v=i*2/k,u=Math.min(1,v/27),d=(Math.sin(t*1.3-u*1.7)*2.1+Math.sin(t*2.7-u*2.6)*.7)*f*u*u;c.drawImage(L,0,h0*k+i*2,L.width,2.6,x+d,y0+v,w,2.6/k)}}
/* o.pr 0 à 1 : il sursaute et lève l'avant-bras devant son visage. o.lv 0 à 1 : il lève sa lanterne ; o.re : il se recule et se tasse ; o.tr : la tête tourne (phase II) */
/* assis sur une marche, la lanterne posée contre lui ; (x,y) : bord de la marche où il est assis */
function assis(c,x,y,t,o){o=o||{};const s=o.s||1,b=Math.sin(t*1.5)*1.5,pr=o.pr||0;c.save();c.translate(x,y);c.scale(s,s);
  c.save();c.translate(10,2);c.scale(.66,.4);capeVive(c,t*.8+pr*.8,1.8+1.4*pr);c.restore();
  /* une jambe : cuisse de laine posée sur la marche, genou, tibia, botte à revers, pied à plat. k le genou, f la cheville */
  const jb=(k,f,v,o)=>{const M=(p)=>p.map(n=>n.toFixed(1)).join(' '),sx=(f-k)/40;
    piece(c,`M${M([14,-25])}Q${M([k+22,-31,k+2,-27])}Q${M([k-11,-24,k-11,-12])}Q${M([k-9,-1,k+4,-1])}L${M([16,1])}Z`,[k-12,-31,30-k,33],v,{...o,r:'drap',w:2.4});
    piece(c,`M${M([k-11,-14])}Q${M([k-13+20*sx,6,f-8,22])}L${M([f+8,22])}Q${M([k+13+18*sx,4,k+8,-8])}Z`,[Math.min(k-13,f-9),-14,26+Math.abs(f-k),37],v-.04,{...o,r:'drap',w:2});
    /* botte : tige, pied, semelle */piece(c,`M${M([k-11+18*sx,4])}Q${M([f-10,18,f-9,30])}Q${M([f-18,32,f-23,37])}L${M([f-23,41])}L${M([f+9,41])}L${M([f+8,28])}Q${M([f+11,14,k+11+18*sx,2])}Z`,[f-24,2,36,40],v-.02,{...o,r:'cuir',w:2.2});
    const a=k+18*sx;piece(c,`M${M([a-13,1])}Q${M([a,-3,a+12,-1])}L${M([a+12.5,7])}Q${M([a,5,a-12.5,9])}Z`,[a-13,-3,26,12],v+.1,{...o,r:'cuir',w:1.6});
    poly(c,[[f-23.500,40],[f+9.500,40],[f+9.500,42.500],[f-23.500,42.500]],T('cuir',.06));for(const [y,d] of [[16,.4],[27,0]])ligne(c,[[f-9+d,y],[f,y+1.800],[f+8.500,y]],T('cuir',Math.max(0,v-.24),.8),1.100);
    /* plis au genou, derrière la botte */ligne(c,[[k-6,-20],[k+2,-15],[k+4,-8]],T('drap',Math.max(0,v-.2),.7),1.200);ligne(c,[[k+8,-24],[k+12,-15],[k+9,-6]],T('drap',Math.max(0,v-.16),.6),1.100)};
  K5.ombre(c,-44,43,44,5,.6);jb(-42,-58,.26,{far:1});
  c.save();c.translate(0,86);c.beginPath();c.rect(-60,-190,140,101);c.clip();pose(c,Q.corps);c.restore();jb(-27,-31,.5,{});
  /* pan de tabard sur les genoux */piece(c,'M14 -30Q-2 -36 -17 -30Q-24 -26 -23 -12Q-20 2 -21 14L-15 8L-10 19L-5 9L2 15L6 2Q15 -8 14 -30Z',[-24,-35,40,54],.5,{r:'lin',w:2.6});for(const [a,b] of [[-14,-13],[-5,-7],[3,-1]])ligne(c,[[a+4,-27],[a+1,-12],[b,5]],T('lin',.2,.55),1.2);
  const lv=o.lv||0,re=Math.max(o.re||0,.8*pr),LT=[lp(-6,-59,lv),lp(23,-30,lv)],ro=.09*re-.05*lv,/* la main lointaine tient l'anneau de sa lanterne : on part de la lanterne, dans le repère du buste */
    mL=(([X,Y])=>[X*Math.cos(ro)+Y*Math.sin(ro),Y*Math.cos(ro)-X*Math.sin(ro)-86])([LT[0]+2-3*re,LT[1]-34-2*re-b]),eL=[lp(-34,-78,lv),lp(-88,-114,lv)],an=part=>tient(c,eL,mL,Math.atan2(mL[1]-eL[1],mL[0]-eL[0])+Math.PI/2,{loin:1,part});c.save();c.translate(0,86+b);c.translate(3*re,2*re);if(re||lv){c.translate(0,-86);c.rotate(.09*re-.05*lv);c.translate(0,86)}bras(c,[-18,-134],eL,mL,.44,DZ.casse&&Q.lin?{lin:Q.lin}:{});an(1);const bd=()=>{const E=[lp(36,6,pr),lp(-106,-118,pr)],M=[lp(8,-27,pr),lp(-94,-152,pr)];bras(c,[28,-134],E,M,.48,{});pend(c,E,M,lp(.8,.5,pr))};if(pr<.3)bd();pose(c,Q.mant);
  c.save();c.translate(-4,-141);c.rotate(-.12+.05*Math.sin(t*.6)+(o.tr||0)+.2*pr);teteVive(c,t+pr*.7,1+pr);paupiere(c,t);c.restore();if(pr>=.3)/* le bras passe devant la barbe */bd();c.restore();
  lanterne(c,LT[0],LT[1],1.0,o.lant==null?1:o.lant,{t,a:0,halo:1,fele:!!(DZ.casse&&Q.fele)});c.translate(0,86+b);c.translate(3*re,2*re);c.translate(0,-86);c.rotate(ro);c.translate(0,86);an(2);c.restore()}
/* couché, tête à gauche, bras le long du corps ; (x,y) : pieds */
function couche(c,x,y,s){c.save();c.translate(x,y);c.rotate(-Math.PI/2);c.scale(-s*.8,s);pose(c,Q.corps);pose(c,Q.mant);c.save();c.translate(-3,-143);c.rotate(.12);pose(c,Q.tete);c.fillStyle=T('peau',.42);c.beginPath();c.ellipse(-7.5,-23.9,3,2,-.06,0,TAU);c.fill();c.restore();bras(c,[14,-134],[18,-104],[4,-78],.5,/* il garde ses blessures : la manche de lin à nu */DZ.casse&&Q.lin?{lin:Q.lin}:{});pend(c,[18,-104],[4,-78],.55);c.restore()}
/* debout : une seule référence, la pose articulée des planches de sorts (ag-vif.js), dès qu'elle est chargée */
function draw(c,x,y,t,o){o=o||{};if(!o.neuf){const k=(o.s||1)/AV.K;c.save();c.translate(x,y);c.scale(k,k);AV.draw(c,Object.assign({},AV.REPOS,{x:0,y:0,sol:1,lant:o.lant==null?1:o.lant}),t,{});c.restore();return}const s=o.s||1,b=Math.sin(t*1.7)*.9,L=[LA[0]+Math.sin(t*.8)*1.5,LA[1]+b*1.5];c.save();c.translate(x,y);c.scale(s,s);
  capeVive(c,t);
  /* bras du bâton, derrière */
  const pb=[50,-84];
  pose(c,Q.corps);
  /* bras levé : la lanterne pend à la main */
  c.save();c.translate(0,b);const S=[-20,-134],H=[L[0]+2,L[1]-2],E=[-56,-138];bras(c,S,E,H,.44,{});pend(c,E,H,1,{loin:1});c.restore();
  lanterne(c,L[0],L[1]+34,1.050,o.lant==null?1:o.lant,{t,a:Math.sin(t*1.3)*.06,halo:o.halo});
  c.save();c.translate(pb[0],0);c.rotate(.05);pose(c,Q.baton);c.restore();c.save();c.translate(0,b);bras(c,[28,-134],[44,-108],[pb[0]+3,pb[1]],.46,{});tient(c,[44,-108],[pb[0]+3,pb[1]],.05-Math.PI/2);
  pose(c,Q.mant);c.save();c.translate(-3,-143);c.rotate(-.03+.03*Math.sin(t*.7)-.07*DZ.tic(t,11,6,2.6));pose(c,Q.tete);paupiere(c,t);c.restore();c.restore();
  /* la lanterne mouille le visage et le bras : liseré argent, seulement côté lampe */
  c.restore()}
return{porte:n=>{bl=n||0},N,draw,assis,couche,LA,Q,corps,mant,cape,bras,tient,pend,paupiere}})();
