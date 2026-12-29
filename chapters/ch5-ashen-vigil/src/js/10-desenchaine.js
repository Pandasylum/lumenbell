/* Le Désenchaîné, version 2 (la première, une masse de cendre, est refusée par Kevin : « moins WoW », « la tête rend mal »).
   Un chevalier de l'ordre devenu géant : armure sombre et brûlée, la même que celle du Veilleur (capuche, heaume en T, épaulières, tabard), cendre claire sur les arêtes,
   poitrine éventrée où pend sa lanterne vide, collier de fer, barre sur l'épaule, cape de cendre qui part en lambeaux.
   Repère : origine entre les pieds, il regarde à gauche. k = 0 le Désenchaîné, 1 = Cendre-Argent (même corps, plaques soulevées par le Lumen). */
const DZ=(()=>{const {T,piece,etoffe,nappe,depot,lanterne,chaine,oeillet,volume,bz,lp,cl,rn,lg,poly,B,ligne,brise,TAU}=K5,kM=m=>Math.min(LB.dpr,m||2),P2=d=>new Path2D(d),PI=Math.PI;
const seg=(A,Z,wa,wm,wz)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),u=[(Z[0]-A[0])/l,(Z[1]-A[1])/l],n=[-u[1],u[0]],at=(k,w)=>[A[0]+u[0]*l*k+n[0]*w,A[1]+u[1]*l*k+n[1]*w],f=q=>q[0].toFixed(1)+' '+q[1].toFixed(1);
  return{d:`M${f(at(0,wa))}Q${f(at(.4,wm*1.12))} ${f(at(1,wz))}L${f(at(1,-wz))}Q${f(at(.4,-wm*1.12))} ${f(at(0,-wa))}Z`,at,bb:[Math.min(A[0],Z[0])-wm,Math.min(A[1],Z[1])-wm,Math.abs(A[0]-Z[0])+2*wm,Math.abs(A[1]-Z[1])+2*wm]}};
/* DK : acier plus sombre quand le Lumen l'éclaire de l'intérieur ; gardé dans la recette de chaque calque */
let DK=0;const cale=(w,h,ox,oy,f,k)=>{const dk=DK,L=LB.cacheLayer(w,h,c=>{DK=dk;c.translate(ox,oy);f(c)},{k:kM(k)});L._b=[-ox,-oy,w,h];return L},/* sans son vide (LB.rogne) : pas pour une pièce découpée en lés selon sa hauteur (capes, têtes) */rogne=L=>{const R=LB.rogne(L);R._b=LB.place(R,L._b);return R},pose=(c,L)=>c.drawImage(L,...L._b);
/* plaque d'armure : acier brûlé ; bords rongés par la cendre */
const pl=(c,d,bb,v,o)=>piece(c,d,bb,v-DK,{r:'acier',w:Math.min(bb[2],bb[3])*.1,n:5,ar:1,...o});
const fen=(c,L,w)=>{ligne(c,L,T('acier',.01),w||2.2);ligne(c,L.map(q=>[q[0]-.5,q[1]+(w||2.2)*.8]),T('acier',.86,.75),1.1)};
/* rivets du même fer que la tôle, et filets de laiton : la pièce commune (shared/js/33-laiton.js). v : ton de la tôle, e : taille */
const {filet:galon,clous}=LB.laiton(T),clou=(c,L,v,e)=>clous(c,L,(v||.46)-DK+.1,2.4*(e||1),'acier');
/* fissure : creux noir ; ou Lumen qui passe */
const dans=(c,d,f)=>{c.save();c.clip(new Path2D(d));f();c.restore()};
/* une tôle fendue pour de vrai : la fente s'ouvre au milieu, meurt aux deux bouts, un éclat manque ; on voit la tranche de la lèvre basse, le creux derrière, et le métal qui rebique. k : le Lumen brûle derrière */
const fente=(c,L,k,w)=>{w=(w||2.4)*(k?1.3:1.15);const P=[],n=3,tt=L[L.length-1];/* une fêlure de métal file, elle ne fait pas de zigzag */{const m=L.length-1;L=L.map((q,i)=>{const u=i/m,k=i%2?.62:.45;return[lp(q[0],lp(L[0][0],tt[0],u),k),lp(q[1],lp(L[0][1],tt[1],u),k)]})}const sens=-(tt[1]-L[0][1])*.6+(tt[0]-L[0][0])*.8<0?-1:1;for(let i=0;i<L.length-1;i++)for(let j=0;j<n;j++){const u=j/n,[A,Z]=[L[i],L[i+1]],e=j?Math.sin(i*5.1+j*2.7)*w*.2:0,l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1;P.push([lp(A[0],Z[0],u)-(Z[1]-A[1])/l*e,lp(A[1],Z[1],u)+(Z[0]-A[0])/l*e])}P.push(L[L.length-1]);
  const m=P.length-1,G=[],D=[],ec0=Math.round(m*.42);let N=[];P.forEach((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(m,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;const nx=-(b[1]-a[1])/l*sens,ny=(b[0]-a[0])/l*sens;N.push([nx,ny]);const o=w*1.25*Math.pow(Math.sin(PI*(.06+.94*i/m)),.75)*(.9+.2*Math.sin(i*2.9))*(i===m||!i?.1:1),g=i===ec0?w*1.1:0;G.push([q[0]-nx*o*.5,q[1]-ny*o*.5]);D.push([q[0]+nx*(o*.55+g),q[1]+ny*(o*.55+g)])});
  const bande=(A,d,f)=>{c.fillStyle=f;c.beginPath();A.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let i=m;i>=0;i--){const z=d*Math.sin(PI*i/m);c.lineTo(A[i][0]+N[i][0]*z,A[i][1]+N[i][1]*z)}c.fill()};
  /* le métal s'enfonce vers la fente en haut, se relève en bas */bande(G,-w*2.6,T('acier',.0,k?.26:.3));bande(D,w*2.2,k?T('argent',.7,.22):T('acier',.8,.2));
  const tr=()=>{c.beginPath();G.concat(D.slice().reverse()).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};tr();c.fillStyle='#040407';c.fill();c.save();tr();c.clip();if(k){c.fillStyle=T('argent',.97);c.fill();bande(G,w*.55,T('fer',.04,.9))}
  /* tranche de la lèvre basse */const J=D.map((q,i)=>[q[0]-N[i][0]*w*.62-w*.12,q[1]-N[i][1]*w*.62]);for(let i=0;i<m;i++){const h=(N[i][0]*.5+N[i][1]*.85+1)/2;poly(c,[D[i],D[i+1],J[i+1],J[i]],T('acier',(k?.5:.3)+.5*h*(i%2?1:.8)))}c.restore();
  /* arête vive, seulement où la lèvre regarde le jour */for(let i=1;i<m-1;i++)if(N[i][1]>.25)ligne(c,[D[i],D[i+1]],T('acier',.95,.55+.35*(i%2)),.8)};
const fis=(c,L,k,w)=>{w=w||2.4;if(DZ.casse)return fente(c,L,k,w);if(k){brise(c,L,T('argent',.45,.38),w*2.8);brise(c,L,T('argent',.75),w*1.25);brise(c,L,'#ffffff',w*.5)}else{brise(c,L,T('acier',0),w);brise(c,L.map(q=>[q[0]-.8,q[1]+1.3]),T('cendre',.8,.6),.9)}};
/* croûte de cendre : écailles claires posées sur les arêtes hautes */
const ecailles=(c,L,s,seed)=>{const r=rn(seed);for(const [x0,y0,x1,y1,n] of L)for(let i=0;i<n;i++){const u=(i+r())/n,x=lp(x0,x1,u),y=lp(y0,y1,u)+(r()-.3)*s*1.5,z=s*(.5+r()*.8),a=Math.atan2(y1-y0,x1-x0)+(r()-.5)*.7;c.save();c.translate(x,y);c.rotate(a);poly(c,[[-z,z*.35],[-z*.8,-z*.4],[z*.1,-z*.6],[z,-z*.2],[z*.8,z*.45],[-z*.1,z*.6]],T('cendre',.32));poly(c,[[-z,z*.2],[-z*.8,-z*.45],[z*.1,-z*.65],[z,-z*.25],[z*.6,z*.1],[-z*.2,z*.2]],T('cendre',.6+.26*r()));c.restore()}};
/* geste rare : 0, monte à 1 puis revient, tous les P s à partir de d, pendant l s */
const tic=(t,P,d,l)=>{const u=((t-d)%P+P)%P/l;return u<1?Math.sin(Math.PI*u)**2:0};
const NB=[250,440,560,460],calc=f=>cale(NB[2],NB[3],NB[0],NB[1],f,1.9);
/* ---------- cubitière et genouillère ---------- une tôle forgée : le ton de la pièce, quatre passes vers le jour, une arête claire, une arête à l'ombre */
const tole=(c,d,v,o)=>{const p=new Path2D(d),f=o.far?.55:1,w=o.w||4;v-=DK;c.fillStyle=T('acier',v-.3*f);c.fill(p);c.save();c.clip(p);const n=o.n||4;for(let k=1;k<=n;k++){c.save();c.translate(-k*w,-k*w*.55);c.fillStyle=T('acier',v-.3*f+k/n*.38*f);c.fill(p);c.restore()}if(o.f)o.f(f);
  for(const [x,y,col] of [[1.7,1.2,T('acier',Math.min(1,v+.34*f),.85)],[-1.8,-1.4,T('acier',v-.36*f,.8)]]){const q=new Path2D();q.rect(-2000,-2000,4000,4000);q.addPath(p,new DOMMatrix().translate(x,y));c.fillStyle=col;c.fill(q,'evenodd')}c.restore()};
/* plusieurs filets d'un même ton en un seul tracé : un bras vivant se redessine à chaque image */const filets=(c,LL,col,w,dx,dy)=>{dx=dx||0;dy=dy||0;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();for(const L of LL){const n=L.length;c.moveTo(L[0][0]+dx,L[0][1]+dy);for(let i=1;i<n-1;i++){const q=L[i],z=i<n-2?[(q[0]+L[i+1][0])/2,(q[1]+L[i+1][1])/2]:L[n-1];c.quadraticCurveTo(q[0]+dx,q[1]+dy,z[0]+dx,z[1]+dy)}if(n<3)c.lineTo(L[1][0]+dx,L[1][1]+dy)}c.stroke()};
const trace=(g,L)=>L.map(q=>typeof q==='string'?q:g(...q).map(z=>z.toFixed(1)).join(' ')).join('');
/* la coque : bombée, une arête va de la pointe au pli, les deux pans tournent de part et d'autre ; la pointe est tirée de la tôle même. d : vers où elle pointe ; k : échelle */
const coque=(c,x,y,d,v,o,k)=>{k=k||1;const m=[-d[1],d[0]],g=(a,b)=>[x+(d[0]*a+m[0]*b)*k,y+(d[1]*a+m[1]*b)*k],far=o.far,jour=-(m[0]*.55+m[1]*.83),s=jour>=0?1:-1/* le pan qui regarde le jour */,
  D=trace(g,['M',[45,1],'Q',[31,3],' ',[23,11],'L',[13,24],'Q',[2,30],' ',[-9,27.500],'L',[-21,19],'Q',[-27.500,9],' ',[-27.500,0],'Q',[-27.500,-9],' ',[-21,-19],'L',[-9,-27.500],'Q',[2,-30],' ',[13,-24],'L',[23,-11],'Q',[31,-2],' ',[45,1],'Z']);
  tole(c,D,v+.05,{far,w:4.6*k,f:f=>{const P=(L,dv,a)=>{c.fillStyle=T('acier',v-DK+dv*f,a);c.fill(new Path2D(trace(g,L)))};
    /* pan à l'ombre, pan au jour, et le méplat du sommet */P(['M',[45,1],'Q',[22,-1*s],' ',[4,0],'Q',[-12,1*s],' ',[-30,0],'L',[-30,-34*s],'L',[30,-34*s],'Z'],-.24,.62);P(['M',[45,1],'Q',[22,-1*s],' ',[4,0],'L',[-7,14*s],'Q',[8,16*s],' ',[17,9*s],'Q',[27,3*s],' ',[45,1],'Z'],.26,.6);P(['M',[4,0],'Q',[-12,1*s],' ',[-30,0],'L',[-25,11*s],'Q',[-16,13*s],' ',[-7,14*s],'Z'],.12,.55);
    P(['M',[45,1],'Q',[27,-3*s],' ',[17,-9*s],'Q',[8,-16*s],' ',[-7,-14*s],'L',[4,0],'Z'],.02,.6);
    /* plis de forge : la tôle casse du sommet vers chaque coin */for(const z of [1,-1]){const j=z===s;P(['M',[4,0],'L',[13,24*z],'Q',[2,30*z],' ',[-9,28*z],'Z'],j?-.1:-.1,.5);P(['M',[4,0],'L',[-9,28*z],'L',[-21,19*z],'Z'],j?.07:.12,.5);}{const L=[1,-1].map(z=>[g(.5,12*z),g(-3,20*z),g(-8.500,26*z)]);filets(c,L,T('acier',v-DK-.26*f,.5),1.3*k);filets(c,L,T('acier',v-DK+.24*f,.6),.9*k,.8,1)}
    /* coups de marteau, dans la matière */if(!far)for(const [dv,M] of [[.15,[[9,18,7],[-15,17,6],[-1,-20,8],[-9,7,7],[-13,-6,6]]],[-.19,[[-3,21,6],[14,-13,6],[-14,-15,6]]]])filets(c,M.map(([a,b,l])=>[g(a,b),g(a-l*.5,b*1.05),g(a-l,b)]),T('acier',v-DK+dv,.3),2.2*k);
    /* bord roulé : une gorge le suit de près */{const L=[1,-1].map(z=>[g(24,6*z),g(18,11.500*z),g(9.500,21*z),g(1,24.500*z),g(-8,22.800*z),g(-17,16*z),g(-22.500,7*z),g(-22.800,1*z)]);filets(c,L,T('acier',v-DK-.34*f,.75),1.7*k);filets(c,L,T('acier',v-DK+.3*f,.5),.9*k,.9,1.2)}
    /* l'arête : vive par morceaux */ligne(c,[g(44,1),g(24,-.6*s),g(4,-.8*s),g(-24,-.6*s)],T('acier',v-DK-.36*f,.6),1.5*k);ligne(c,[g(40,1),g(27,.4*s),g(13,.4*s)],T('acier',v-DK+.46*f,.95),1.5*k);filets(c,[[g(8,.6*s),g(-5,.6*s)],[g(-14,.6*s),g(-20,.4*s)]],T('acier',v-DK+.38*f,.75),1.1*k)}});
  clou(c,[g(-12,17.500),g(-12,-17.500)],v+(far?-.02:.04),.9*k)};
/* une lame d'articulation : prise sur le bras (w : du coude vers l'autre bout), elle glisse sous la coque et tourne avec lui. q : côté de la pointe */
const lame=(c,x,y,w,q,v,o)=>{const g=(a,b)=>[x+w[0]*a+q[0]*b,y+w[1]*a+q[1]*b],far=o.far;ligne(c,[g(31,22),g(37,2),g(30,-19)],T('acier',0,.42),4);
  tole(c,trace(g,['M',[0,29],'Q',[17,32],' ',[30,27],'Q',[36.5,2],' ',[29,-24.500],'Q',[14,-27],' ',[0,-24],'Z']),v,{far,w:6,n:2,f:f=>{const L=[g(26.500,26),g(32.500,2),g(25.500,-24)];ligne(c,L,T('acier',v-DK-.34*f,.7),1.5);ligne(c,L.map(q=>[q[0]+.8,q[1]+1.1]),T('acier',v-DK+.3*f,.5),.9)}});clou(c,[g(20,far?-15:18)],v,.75)};
/* ---------- jambes ---------- p : 1 cuisse, 2 tibia et genou, 3 pied, rien : tout (les morceaux servent au géant qui bouge, src-c5-p1) */
function jambe(c,h,g,a,v,k,far,s,p){const o=far?{far:1}:{};let q=seg(h,g,31,35,24);if(!p||p===1){pl(c,q.d,q.bb,v-.04,{...o,croute:1,q:19,vide:.5,seed:s});dans(c,q.d,()=>{for(const u of [.34,.62])fen(c,[q.at(u,36),q.at(u+.07,0),q.at(u,-36)],2.4)})}
  if(!p||p===2){q=seg(g,[a[0],a[1]-6],25,33,18);pl(c,q.d,q.bb,v,{...o,croute:1,q:17,vide:.4,seed:s+3});ligne(c,[q.at(.12,4),q.at(.55,7),q.at(.94,3)],T('acier',far?.5:.95,.8),1.9);dans(c,q.d,()=>{for(const u of [.68,.88])galon(c,[q.at(u,32),q.at(u+.05,0),q.at(u,-32)],3,far?.26:.42)});fis(c,[q.at(.18,-14),q.at(.34,-4),q.at(.42,-15),q.at(.62,-8)],k,2.2);
  /* genouillère : la coque du coude, plus large */const [x,y]=g;coque(c,x-1,y-7,[-.92,-.39],v+.05,o,1.1)}
  /* soleret à griffes */const [e,f]=a,[x,y]=g;if(!p||p===3){pl(c,`M${e-20} ${f-22}L${e+24} ${f-24}Q${e+34} ${f-8} ${e+31} ${f+2}L${e-66} ${f+2}Q${e-58} ${f-14} ${e-20} ${f-22}Z`,[e-66,f-24,98,26],v+.02,{...o,w:4});for(const z of [-8,-24,-39])fen(c,[[e+z,f-19],[e+z-8,f+1]],2);for(const z of [-44,-57,-68])poly(c,[[e+z+8,f-8],[e+z+10,f+3],[e+z-9,f+4]],T('acier',far?.45:.76))}
  if(!p||p===2)nappe(c,[[x-26,y-24],[x-10,y-36],[x+10,y-35],[x+25,y-20]],5,s)}
/* nu : le bassin seul, sans jambes ni ombre */
const EMB2={l:LB.signe.de(2.3,3).l,w:3.9,pas:1.6,u:.5,y:-122,relief:.4,ton:l=>T('laiton',cl(.4+l*.65)),creux:'rgba(26,18,12,.85)'};
const bas=(k,nu)=>calc(c=>{if(!nu){K5.ombre(c,20,4,(176)*1.25,(11)*1.5,0.77)}
  if(!nu)jambe(c,[-26,-160],[-74,-98],[-72,0],.34,k,1,11);
  /* pans du fond */etoffe(c,[[[-50,-176],[-56,-140],[-66,-110],[-60,-66]],[[0,-172],[-2,-130],[4,-96],[0,-54]],[[56,-176],[72,-140],[84,-100],[96,-62]]],7,{r:'suie',seed:62,v:u=>.46-.1*u,pt:22,f:.5,ar:2});
  if(!nu)jambe(c,[46,-160],[84,-90],[106,0],.5,k,0,13);
  /* tassettes à trois lames */for(const [x,s,v,o] of [[-46,-1,.42,{}],[58,1,.5,{}]])for(let i=2;i>=0;i--){const y=-172+i*19,w=36-i*2;pl(c,`M${x-w} ${y}Q${x} ${y-8} ${x+w} ${y}L${x+w+s*5} ${y+27}Q${x} ${y+38} ${x-w+s*5} ${y+27}Z`,[x-w,y-6,2*w+5,42],v+.05-i*.05,{...o,w:4});galon(c,[[x-w+s*5,y+26],[x+s*3,y+33],[x+w+s*5,y+26]],2.4,.36)}
  /* tabard passé, déchiré en trois langues */
  const t='M-28 -178L28 -178L31 -118L24 -52L17 -78L8 -30L-2 -72L-11 -44L-18 -80L-28 -62L-31 -118Z';piece(c,t,[-31,-178,62,148],.5,{r:'lin',w:8,ar:.7});c.save();c.clip(P2(t));/* ses plis, et la lanterne de l'ordre tissée dedans */c.globalAlpha=.55;const S=etoffe(c,[[[-27,-180],[-28,-140],[-29,-100],[-29,-26]],[[27,-180],[28,-140],[27,-100],[24,-26]]],6,{r:'lin',seed:17,v:u=>.56-.16*u,f:.4,ar:1.6});c.globalAlpha=1;c.fillStyle=lg(c,0,-128,0,-34,[[0,T('suie',.2,0)],[1,T('suie',.2,.95)]]);c.fillRect(-34,-130,70,104);for(const x of [-15,10])ligne(c,[[x,-176],[x-2,-120],[x+2,-60]],T('lin',.05,.6),3.4);c.restore();
  LB.tisse.etoffe(c,EMB2,S,EMB2);
  /* ceinture, boucle, bout de chaîne */
  pl(c,'M-68 -186Q0 -172 78 -188L80 -166Q0 -150 -68 -164Z',[-68,-188,148,38],.4,{r:'suie',w:4});poly(c,[[-19,-187],[19,-187],[17,-155],[-17,-155]],T('laiton',.08));poly(c,[[-16,-184],[15,-184],[13,-158],[-14,-158]],T('laiton',.54));poly(c,[[-9,-177],[8,-177],[7,-165],[-8,-165]],T('laiton',.06));
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-100,0,4,[[0,T('cendre',.6,0)],[1,T('cendre',.5,k?.2:.36)]]);c.fillRect(-250,-100,560,110);c.restore();volume(c,-90,-180,150,0,1);
  if(!nu){depot(c,-150,-34,5,13,81);depot(c,30,150,5,14,83)}});
/* ---------- buste : cuirasse éventrée ---------- */
const TROU='M-52 -262L-36 -276L-24 -268L-6 -281L6 -268L25 -270L24 -250L37 -236L26 -220L30 -200L12 -203L-4 -190L-18 -204L-40 -202L-40 -222L-55 -234L-46 -248Z';
const buste=k=>calc(c=>{
  /* taille en lames */for(let i=2;i>=0;i--){const y=-200+i*10;pl(c,`M${-66+i*3} ${y-6}Q0 ${y+8} ${76-i*3} ${y-8}L${74-i*3} ${y+13}Q0 ${y+27} ${-64+i*3} ${y+14}Z`,[-66,y-8,142,34],.4+.03*i,{w:3})}
  pl(c,'M-94 -282Q-112 -240 -84 -206Q-58 -186 -8 -184Q44 -186 76 -208Q104 -240 92 -296Q40 -330 -40 -318Q-80 -306 -94 -282Z',[-112,-328,212,144],.5,{w:14,n:6,croute:1,q:24,vide:.5,seed:5});
  /* cannelures vers le trou, lèvre du métal arraché */for(const L of [[[-86,-284],[-72,-274],[-58,-262]],[[-94,-252],[-74,-246],[-60,-240]],[[-84,-216],[-66,-218],[-48,-216]],[[70,-306],[54,-292],[34,-276]],[[88,-262],[62,-254],[42,-244]],[[74,-216],[54,-214],[36,-210]],[[-10,-316],[-10,-300],[-8,-288]]])fen(c,L,2.8);
  const h=P2(TROU);c.save();c.translate(-2.5,-2);c.lineJoin='miter';c.strokeStyle=T('acier',.95);c.lineWidth=7;c.stroke(h);c.restore();c.strokeStyle=T('acier',.3);c.lineWidth=5;c.stroke(h);c.fillStyle='#040407';c.fill(h);
  c.save();c.clip(h);if(k){const g=c.createRadialGradient(-10,-232,6,-10,-232,56);g.addColorStop(0,'#ffffff');g.addColorStop(.5,T('argent',.7));g.addColorStop(1,T('argent',.2));c.fillStyle=g;c.fillRect(-70,-290,120,110)}
  /* côtes de fer derrière la lanterne */for(const y of [-262,-240,-218]){ligne(c,[[-58,y+8],[-12,y-4],[40,y+8]],T('fer',k?.05:.2),6);ligne(c,[[-58,y+6],[-12,y-6],[40,y+6]],T('fer',k?.5:.5),1.2)}c.restore();
  fis(c,[[-52,-262],[-68,-268],[-74,-288],[-88,-292]],k,2.6);fis(c,[[37,-236],[54,-232],[60,-216],[78,-214]],k,2.6);fis(c,[[25,-270],[38,-288],[34,-302],[48,-316]],k,2.6);fis(c,[[-40,-202],[-50,-192],[-46,-180],[-56,-172]],k,2.2);
  /* gorgerin, collier de fer de prisonnier */
  pl(c,'M-72 -302Q-30 -326 44 -318L50 -296Q-20 -308 -66 -280Z',[-72,-326,122,46],.44,{w:4});volume(c,-110,-320,100,-180,1.05);
  c.lineCap='round';for(const [w,v] of [[15,.02],[11,.3],[4,.62],[1.4,.95]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.ellipse(-18,-300-(w<5?3:0)-(w<2?2:0),50,16,-.06,.12,Math.PI-.05);c.stroke()}
  for(const q of [.5,1.25,2,2.7]){c.fillStyle=T('fer',.03);c.beginPath();c.arc(-18+50*Math.cos(q),-300+16*Math.sin(q),3.2,0,TAU);c.fill()}});
/* ses petites chaînes : la chaîne commune. Q : sa courbe (quatre points) */
const maillons=(c,Q,s,v)=>{const K=LB.chaine(T);K.fil(c,K.pts(Q,18),s*1.02,v)};
const col=k=>calc(c=>{etoffe(c,[[[-70,-306],[-92,-292],[-104,-272],[-104,-252]],[[-44,-300],[-52,-280],[-54,-276],[-50,-266]],[[10,-306],[14,-286],[15,-282],[14,-272]],[[50,-318],[74,-306],[88,-292],[92,-276]]],9,{r:'suie',seed:47,v:u=>.62-.24*u,pt:20,f:.7,ar:2});c.save();c.globalCompositeOperation='source-atop';volume(c,-90,-310,80,-250,.8);c.restore();nappe(c,[[-86,-296],[-66,-305],[-40,-300]],5,49);nappe(c,[[14,-306],[36,-314],[62,-310]],5,51)});
/* ---------- épaulières : trois lames, arêtes brisées en pointes ---------- */
const epaule=(k,far)=>cale(170,190,85,125,c=>{const v=far?.38:.54,o=far?{far:1}:{};for(let i=2;i>=1;i--){const y=i*21,w=60-i*6;pl(c,`M${-w} ${y-26}Q4 ${y-10} ${w+6} ${y-28}L${w+4} ${y+3}L${w*.6} ${y+17}L${w*.3} ${y+8}L2 ${y+24}L${-w*.4} ${y+9}L${-w*.7} ${y+18}Z`,[-w,y-28,2*w+6,52],v-.1+.03*(2-i),{...o,w:5});galon(c,[[-w+1,y-9],[2,y+5],[w+3,y-11]],2.8,far?.28:.42)}
  /* pointes du dos */for(const [x,y,h,a] of [[-30,-46,34,-.34],[2,-60,54,-.05],[34,-48,44,.42]]){if(!far&&!k&&x>30)continue;c.save();c.translate(x,y);c.rotate(a);pl(c,`M-13 14L-5 ${-h}L1 ${-h*.72}L7 ${-h*.9}L14 14Z`,[-13,-h,27,h+14],v+.04,{...o,w:4});c.restore()}
  pl(c,'M-64 -2Q-70 -46 -30 -64Q18 -78 52 -48Q72 -26 68 0Q30 20 -10 16Q-44 12 -64 -2Z',[-70,-76,142,94],v+.02,{...o,w:12,n:6,croute:1,q:22,vide:.5,seed:far?7:9});for(const L of [[[-50,-8],[-42,-36],[-20,-56]],[[-16,8],[-12,-30],[2,-62]],[[28,8],[30,-26],[34,-54]]])fen(c,L,2.4);galon(c,[[-63,-3],[-34,10],[4,15],[42,11],[67,-1]],4,far?.3:.5);clou(c,[[-44,0],[-16,8],[14,9],[46,2]]);
  fis(c,[[18,-66],[10,-46],[22,-34],[14,-16],[26,-2]],k,2.8);fis(c,[[22,-34],[38,-30],[46,-14]],k,2);
  nappe(c,[[-52,-46],[-30,-61],[0,-68],[30,-61],[50,-45]],8,far?21:23);ecailles(c,[[-62,-20,-40,-52,4],[40,-52,62,-14,5]],6,25)},2);
/* ---------- tête ---------- */
const HO='M-50 -66Q-46 -98 -12 -112Q26 -122 48 -138Q66 -150 92 -146Q74 -132 68 -112Q60 -92 64 -62Q68 -16 40 22Q12 46 -20 40Q-34 36 -42 26Q-14 28 6 4Q22 -22 18 -52Q8 -84 -22 -86Q-40 -84 -50 -66Z',
 HE='M-56 -58Q-46 -84 -18 -86Q12 -82 20 -50Q22 -18 6 8L-12 30L-30 34L-46 20L-57 -10Q-62 -38 -56 -58Z',
 VI='M-59 -45L-38 -33L-31 -33L14 -49L19 -36L-8 -24L-24 -18L-27 22L-38 20L-39 -18L-60 -28Z';
const tete=k=>cale(190,220,85,165,c=>{
  /* fond de la capuche */c.fillStyle='#050508';c.fill(P2('M-54 -60Q-44 -94 -10 -100Q28 -92 32 -48Q32 -4 6 26L-20 38L-44 26Z'));
  pl(c,HE,[-62,-86,84,120],.52,{w:8,n:6});c.save();c.clip(P2(HE));
  /* front : deux pans et arête ; joue dans l'ombre */poly(c,[[-36,-90],[24,-90],[24,-40],[-30,-34]],T('acier',.3,.6));poly(c,[[-60,-62],[-37,-88],[-34,-34],[-60,-46]],T('acier',.78));poly(c,[[-24,-18],[20,-36],[22,10],[-12,34],[-27,22]],T('acier',.26,.75));poly(c,[[-60,-28],[-39,-18],[-38,20],[-52,14]],T('acier',.72));
  /* ouïes en biais */for(let i=0;i<3;i++){poly(c,[[-18+i*3,-6+i*9],[8-i*2,-15+i*9],[7-i*2,-11+i*9],[-17+i*3,-1+i*9]],k?T('argent',.8):'#040407');ligne(c,[[-17+i*3,0+i*9],[7-i*2,-10+i*9]],T('acier',.75,.7),1)}for(let i=0;i<2;i++)poly(c,[[-56,-8+i*9],[-43,-4+i*9],[-43,-1+i*9],[-55,-4+i*9]],k?T('argent',.8):'#040407');c.restore();
  /* crête, sourcils de métal froncés */poly(c,[[-40,-91],[-31,-92],[-29,-33],[-38,-32]],T('acier',.3));poly(c,[[-40,-91],[-35,-92],[-34,-33],[-38,-32]],T('acier',1));
  poly(c,[[-62,-52],[-38,-39],[-31,-39],[17,-57],[17,-48],[-30,-31],[-39,-31],[-62,-43]],T('laiton',.1));poly(c,[[-61,-51],[-38,-38.5],[-31,-38.5],[16,-56],[16,-52],[-30,-34.5],[-39,-34.5],[-61,-47]],T('laiton',.6));
  c.fillStyle='#020204';c.fill(P2(VI));c.strokeStyle=T('acier',.8,.8);c.lineWidth=1.2;c.stroke(P2('M-8 -24L-24 -18L-27 22M-39 -18L-60 -28'));
  /* mâchoire : dents de fer */for(const [x,y] of [[-50,17],[-42,24],[-22,30],[-13,25],[-5,16]])poly(c,[[x-4,y-3],[x+5,y-2],[x,y+11]],T('acier',x<-30?.84:.44));
  c.save();c.clip(P2(HE));c.fillStyle=lg(c,16,-70,-40,-20,[[0,'rgba(5,4,7,.85)'],[1,'rgba(5,4,7,0)']]);c.fillRect(-64,-90,90,130);c.restore();
  /* balafre du heaume */fis(c,[[6,-80],[-4,-62],[5,-52]],k,2.4);fis(c,[[8,-28],[0,-14],[9,-2],[2,10]],k,2);
  /* capuche */piece(c,HO,[-50,-150,142,190],.36,{r:'suie',w:9,n:5});c.save();c.clip(P2(HO));for(const [L,w] of [[[[70,-136],[30,-104],[34,-60],[18,20]],7],[[[78,-132],[50,-96],[54,-46],[34,20]],6],[[[40,-128],[0,-108],[-24,-98],[-44,-74]],5]]){const P=[];for(let i=0;i<=14;i++)P.push(bz(L,i/14));ligne(c,P,T('suie',.02,.85),w);ligne(c,P.map(q=>[q[0]-w*.6,q[1]-1]),T('cendre',.66,.7),1.9)}c.restore();
  const g=[[-50,-66],[-38,-83],[-20,-87],[4,-78],[17,-54],[16,-26],[4,4],[-16,24],[-42,27]];galon(c,g,4.4,.5);
  nappe(c,[[-44,-84],[-24,-105],[6,-115],[36,-129],[62,-142]],7,121);ecailles(c,[[66,-112,64,-40,6]],6,127)},2.6);
/* ---------- bras et mains ----------
   Construction du Colosse (C1) : la main prolonge l'avant-bras, sa base est glissée SOUS les lames du poignet ; doigts en trois phalanges qui se recouvrent, la dernière en griffe.
   Repère d'une main : poignet à l'origine, x vers les doigts, y vers le petit doigt ou le pouce. s : côté du pouce (1 : main proche, la gauche ; -1 : main lointaine, la droite). On voit toujours le DOS de la main.
   Chaque plaque est posée dans le repère du corps (et non tournée) : la lumière vient du même côté partout. */
const tr=(d,x,y,a)=>{const p=new Path2D(),k=Math.cos(a),q=Math.sin(a);p.addPath(new Path2D(d),new DOMMatrix([k,q,-q,k,x,y]));return p};
const plq=(c,d,x,y,a,e,v,w,o)=>pl(c,tr(d,x,y,a),[x-e,y-e,2*e,2*e],v,{w,n:4,/* une phalange fait vingt pixels : deux lots de touches suffisent */lots:2,...o});
const loc=(x,y,a)=>{const k=Math.cos(a),q=Math.sin(a);return(u,w)=>[x+u*k-w*q,y+u*q+w*k]};
const phal=(l,w)=>`M-4 ${-w*.86}Q${l*.35} ${-w*1.16} ${l*.82} ${-w}Q${l+3.4} ${-w*.7} ${l+3.4} 0Q${l+3.4} ${w*.7} ${l*.82} ${w}Q${l*.35} ${w*1.1} -4 ${w*.86}Q-7 0 -4 ${-w*.86}Z`;
const ongle=(l,w,k)=>`M-4 ${-w*.9}C${l*.35} ${-w*1.2} ${l*.78} ${-w*(.72-.5*k)} ${l} ${k*w*1.1}C${l*.7} ${w*(.72+.5*k)} ${l*.35} ${w*1.1} -4 ${w*.9}Q-7 0 -4 ${-w*.9}Z`;
/* un doigt : dessiné de la griffe vers la jointure, chaque phalange coiffe la suivante */
function doigt(c,p,a,L,w,plis,v){const S=[[...p,a+plis[0]]];for(let i=0;i<2;i++){const q=S[i];S.push([q[0]+Math.cos(q[2])*L[i],q[1]+Math.sin(q[2])*L[i],q[2]+plis[i+1]])}const k=Math.sign(plis[2]||1);
  plq(c,ongle(L[2],w*.78,k),...S[2],L[2]+4,v+.16,1.5,{n:3});plq(c,phal(L[1],w*.9),...S[1],L[1]+8,v-.03,1.7,{n:3});plq(c,phal(L[0],w),...S[0],L[0]+8,v+.03,1.9,{n:3})}
/* dos de la main : une seule plaque, quatre bosses de jointures, cannelures entre les os */
const DOS='M-10 -14Q6 -18 24 -18.500Q33 -19.5 34.5 -13.6Q35 -10.6 33.5 -9Q39 -8.6 39 -4.4Q39 -.8 36.5 0Q39.500 .8 39 4.8Q38.4 8.8 34 9Q35.500 10.6 34.500 13.600Q32 18.500 24 17.500Q6 17 -10 14Z';
const osM=(c,x,y,a,v)=>{const g=loc(x,y,a);plq(c,DOS,x,y,a,42,v,3.6);for(const w of [-9.200,-.2,9])fen(c,[g(29,w),g(16,w*.92),g(3,w*.78)],1.6)};
/* deux lames de poignet : elles couvrent la base de la main, l'avant-bras les couvre à son tour */
const poignet=(c,x,y,a,v)=>{for(const [u,h] of [[4,15.500],[-4,17]])plq(c,`M-8 ${-h}Q2 ${-h-1} 6 ${-h+1.5}Q12 0 6 ${h-1.5}Q2 ${h+1} -8 ${h}Q-3 0 -8 ${-h}Z`,x+Math.cos(a)*u,y+Math.sin(a)*u,a,22,v,2.4)};
/* main libre ; f repli de 0 (ouverte) à 1 (fermée), e écart des doigts */
function mainLibre(c,x,y,a,s,v,o){o=o||{};const g=loc(x,y,a),t=o.t||0,f=o.f==null?.5:o.f,e=o.e==null?.5:o.e,D=[[31,13.200,.92,5],[35.500,4.500,1.04,5.300],[35.500,-4.500,1,5.200],[31,-12.800,.84,4.700]];
  /* pouce : part du flanc de la paume, sous la plaque du dos */
  {const b=a+s*(.62+.3*e);doigt(c,g(8,s*12.500),b,[17,13,17],5.900,[0,-s*.2*f,-s*(.25+.35*f)],v-.02)}
  for(const i of [3,2,1,0]){const [X,Y,l,w]=D[i],k=f+.06*Math.sin(t*1.15-i*.6),r=(1.5-i)*(.05+.16*e)*s;doigt(c,g(X,Y*s),a+r,[17*l,14*l,21*l],w,[s*.12*k,s*.5*k,s*.62*k],v-.02*i)}
  osM(c,x,y,a,v+.05);if(o.k)fis(c,[g(4,-5),g(13,3),g(20,-3),g(30,5)],1,1.8)}
/* main qui serre un manche : le manche passe SOUS la main, dans l'axe y ; on voit le dos, puis les doigts qui plongent autour du fer ; le pouce ferme la prise du côté de la lame */
const PRISE=29;
function mainPrise(c,x,y,a,v){const g=loc(x,y,a);
  /* premières phalanges : elles plongent par-dessus l'arête du manche et le ferment ; le bout des doigts est derrière */
  for(const [Y,w] of [[-12.800,4.900],[-4.500,5.300],[4.500,5.400],[13,5.200]]){const p=g(33,Y);plq(c,`M-5 ${-w}Q5 ${-w*1.12} 10 ${-w*.86}Q13.5 0 10 ${w*.86}Q5 ${w*1.12} -5 ${w}Z`,...p,a,18,v-.06,2.2,{n:4})}
  osM(c,x,y,a,v+.05);
  {const p=g(3,13),b=a+.62,q=[p[0]+Math.cos(b)*17,p[1]+Math.sin(b)*17];plq(c,phal(13,4.800),...q,a+.06,20,v+.12,1.7,{n:3});plq(c,phal(16,5.600),...p,b,24,v+.06,2,{n:3})}}
/* bras : le haut d'abord, puis (après la main) l'avant-bras et la cubitière, qui coiffe le coude */
function hautBras(c,A,E,v,far){const o=far?{far:1}:{},q=seg(A,E,26,30,23);pl(c,q.d,q.bb,v,o);dans(c,q.d,()=>{for(const u of [.45,.72])fen(c,[q.at(u,34),q.at(u+.07,0),q.at(u,-34)],2.2)});emmanchure(c,A,E,v,o)}
/* naissance du bras : une calotte ronde tourne dans l'épaulière, deux lames glissent dessous et suivent le bras. Quel que soit le geste, on ne voit jamais le bout coupé du bras */
function emmanchure(c,A,E,v,o){const a=Math.atan2(E[1]-A[1],E[0]-A[0]),l=Math.hypot(E[0]-A[0],E[1]-A[1]),k=Math.min(1,l/84),g=(x,y)=>{const C=Math.cos(a),S=Math.sin(a);return[A[0]+x*k*C-y*S,A[1]+x*k*S+y*C]},f=q=>q[0].toFixed(1)+' '+q[1].toFixed(1),far=o.far;
  const lame=(x0,x1,w0,w1,dv)=>{const d=`M${f(g(x0,w0))}Q${f(g((x0+x1)/2,w0*1.04))} ${f(g(x1,w1))}Q${f(g(x1+13,0))} ${f(g(x1,-w1))}Q${f(g((x0+x1)/2,-w0*1.04))} ${f(g(x0,-w0))}Q${f(g(x0-5,0))} ${f(g(x0,w0))}Z`;/* ombre portée sur la lame du dessous */ligne(c,[g(x1+3,w1-6),g(x1+11,0),g(x1+3,-w1+6)],T('acier',.0,.55),4.5);pl(c,d,[A[0]-46,A[1]-46,92,92],v+dv,o);const L=[g(x1-1,w1-1),g(x1+5.500,0),g(x1-1,-w1+1)];ligne(c,L,T('acier',far?.5:.8,.75),1.3)};
  lame(16,41,33,31,.0);lame(2,27,36,34,.04);
  /* la calotte */const R=36,P=`M${f(g(8,R))}Q${f(g(20,0))} ${f(g(8,-R))}Q${f(g(-16,-R-2))} ${f(g(-32,-19))}Q${f(g(-41,0))} ${f(g(-32,19))}Q${f(g(-16,R+2))} ${f(g(8,R))}Z`;ligne(c,[g(11,R-2),g(18,0),g(11,-R+2)],T('acier',.0,.55),4.5);pl(c,P,[A[0]-46,A[1]-46,92,92],v+.07,o);galon(c,[g(7,R-1),g(13.500,0),g(7,-R+1)],2.4,far?.34:.5);clou(c,[g(1,21),g(1,-21)])}
function avantBras(c,A,E,H,v,k,far,fer,nu){const o=far?{far:1}:{},q=seg(E,H,25,30,18.500);
  pl(c,q.d,q.bb,v+.03,o);ligne(c,[q.at(.3,-9),q.at(.6,-10),q.at(.92,-7)],T('acier',far?.55:.95,.8),1.8);
  dans(c,q.d,()=>{galon(c,[q.at(.93,24),q.at(.99,0),q.at(.93,-24)],2.600,far?.34:.48);const u=nu?.36:Math.max(.36,38/(Math.hypot(H[0]-E[0],H[1]-E[1])||1));/* le filet du coude reste au ras de la lame, jamais dessous */if(u<.5)galon(c,[q.at(u,34),q.at(u+.06,0),q.at(u,-34)],2.600,far?.3:.46)});
  if(fer){const a=Math.atan2(H[1]-E[1],H[0]-E[0]),p=q.at(.74,0);plq(c,'M-8 -25Q-1 0 -8 25L8 23.500Q14 0 8 -23.500Z',...p,a,30,far?.36:.56,3,{r:'fer'});clous(c,[-13,0,13].map(y=>loc(...p,a)(2.500-Math.abs(y)*.06,y)),.5,2.4,'fer');fis(c,[q.at(.4,11),q.at(.48,1),q.at(.55,9),q.at(.62,1)],k,2)}else fis(c,[q.at(.46,12),q.at(.56,2),q.at(.66,10),q.at(.8,1)],k,2.2);
  /* cubitière : une lame sur chaque bras, la coque par-dessus ; sa pointe sort du coude, à l'opposé du pli ; nu : elle a été arrachée */if(nu)return;
  const n=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]},u=n(A,E),w=n(H,E);let d=[u[0]+w[0],u[1]+w[1]],l=Math.hypot(...d);d=l<.05?[-u[1],u[0]]:[d[0]/l,d[1]/l];
  const cote=z=>(-z[1]*d[0]+z[0]*d[1])>=0?[-z[1],z[0]]:[z[1],-z[0]],hb=[-u[0],-u[1]],ab=[-w[0],-w[1]];lame(c,...E,hb,cote(hb),v+.02,o);lame(c,...E,ab,cote(ab),v+.05,o);coque(c,...E,d,v+.05,o)}
/* ---------- barre ---------- */
/* la barre arrachée au mur : un fer carré forgé à la main, vu sur l'angle, torsadé entre deux frettes ; la platine du mur au bout, et le moellon parti avec. Même silhouette, même longueur, même prise que la première */
const degr=(c,x0,x1,S)=>{const g=c.createLinearGradient(x0,0,x1,0);for(const [u,v] of S)g.addColorStop(u,T('fer',v));return g},demi=y=>8+cl((y+300)/308);
const rouille=(c,q,n,sd)=>{/* q : [x, y, w, h] ; plaques irrégulières et leur grain */const r=rn(sd);for(let i=0;i<n;i++){const X=q[0]+q[2]*r(),Y=q[1]+q[3]*r(),a=1.4+3.4*r(),b=1.6+5*r(),L=[];for(let k=0;k<8;k++){const g=k/8*TAU,z=.5+.7*r();L.push([X+Math.cos(g)*a*z,Y+Math.sin(g)*b*z])}poly(c,L,T('rouille',.22+.34*r(),.34+.24*r()));for(let k=0;k<4;k++){c.fillStyle=T('rouille',.4+.4*r(),.6);c.fillRect(X+(r()-.5)*a*2.6,Y+(r()-.5)*b*2.6,.7+.8*r(),.7+1*r())}}};
/* un morceau de la barre nue, de y0 (haut) à y1 */
function hampe(c,y0,y1,sd){const r=rn(sd||5),G=[],E=[];for(let y=y0;;y=Math.min(y1,y+7+9*r())){const w=demi(y);G.push([-w+(r()-.5)*.9,y]);E.push([w+(r()-.5)*.9,y]);if(y>=y1)break}
  const m=G.map(([x,y],i)=>[-1.6+(r()-.5)*.8,y]),h=E.map(([x,y])=>[x-2.3+(r()-.5)*.6,y]);
  poly(c,[...G,...E.slice().reverse()],T('fer',.12));poly(c,[...G,...m.slice().reverse()],degr(c,-9,-1,[[0,.56],[.35,.74],[1,.6]]));poly(c,[...m,...h.slice().reverse()],degr(c,-2,7,[[0,.3],[.5,.2],[1,.1]]));poly(c,[...h,...E.slice().reverse()],T('fer',.27));
  c.save();c.beginPath();[...G,...E.slice().reverse()].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();
  /* coups de marteau : des méplats sur chaque face */for(let y=y0+3;y<y1;y+=7+8*r()){const l=5+9*r(),d=r()<.5;poly(c,[[-8.6,y+1.5*r()],[-2.2,y-1],[-2-1.4*r(),y+l],[-8.6,y+l-2*r()]],T('fer',d?.86:.5,.26+.2*r()));if(r()<.75)poly(c,[[-.6,y+2],[5,y+3*r()],[4.6,y+l*.8],[-.4,y+l]],T('fer',r()<.5?.36:.06,.4))}
  rouille(c,[-7,y0,14,y1-y0],Math.round((y1-y0)/17),(sd||5)+40);
  /* piqûres et rayures */for(let i=0;i<(y1-y0)/6;i++){const x=(r()-.5)*15,y=lp(y0,y1,r());c.fillStyle=T('fer',.02,.6);c.fillRect(x,y,.8+.8*r(),.8+1.2*r());c.fillStyle=T('fer',.95,.4);c.fillRect(x+.4,y+1.3,.9,.6)}for(let i=0;i<(y1-y0)/26;i++){const y=lp(y0,y1,r()),x=-7+5*r();brise(c,[[x,y],[x+3.6,y+4+5*r()]],T('fer',.98,.6),.8)}c.restore();
  /* l'angle vers nous et le bord du jour, usés par longueurs inégales */for(const [L,v,w] of [[m,.98,1.3],[G.map(p=>[p[0]+.6,p[1]]),.92,1]])for(let i=0;i<L.length-1;i++)if(r()<.8)brise(c,[L[i],L[i+1]],T('fer',v-.2*r(),.55+.4*r()),w*(.6+.6*r()))}
/* le même fer, tordu à chaud : ses quatre arêtes tournent */
function torse(c,y0,y1,sd){const r=rn(sd),p=11.5,W=9;c.save();const n=Math.ceil((y1-y0)/p),B=[],D_=[];for(let i=0;i<=n*4;i++){const y=lp(y0,y1,i/(n*4)),b=.7*Math.cos((y-y0)/p*TAU);B.push([-W+.7+b*.8,y]);D_.push([W-.7+b*.8,y])}
  c.beginPath();[...B,...D_.reverse()].forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();c.fillStyle=T('fer',.14);c.fillRect(-W,y0,2*W,y1-y0);const cr=(y,k)=>{const L=[];for(let i=0;i<=8;i++){const u=i/8,a=(u-.5)*Math.PI;L.push([Math.sin(a)*W,y-(u-.5)*p*1.7+k])}return L};
  for(let i=-1;i<=n+1;i++){const y=y0+(i+.5)*p,A=cr(y,-p/2),Z=cr(y,p/2);poly(c,[...A,...Z.slice().reverse()],degr(c,-W,W,[[0,.44],[.22,.8-.1*r()],[.5,.42],[.8,.14],[1,.24]]));c.fillStyle=T('fer',.03,.5);/* le creux sous l'arête */poly(c,[...cr(y,p/2-3.6),...Z.slice().reverse()],T('fer',.02,.42));ligne(c,A.slice(1,4),T('fer',.96,.85),1.2);ligne(c,A.slice(3,6),T('fer',.72,.6),.8);brise(c,cr(y,-p/2-1.1),T('fer',.02,.75),1)}
  rouille(c,[-6,y0,12,y1-y0],5,sd+9);c.restore()}
/* une frette posée à chaud : un anneau plat, fermé par une clavette, son ombre sur la barre */
function frette(c,y,sd,o){o=o||{};const r=rn(sd),H=12,W=12.4,a=(Y,k,w)=>{const L=[];for(let i=0;i<=8;i++){const u=i/8*2-1;L.push([u*(w||W),Y+k*(1-u*u)])}return L};c.save();c.translate(0,y+H/2);c.rotate(o.a||0);c.translate(0,-H/2);
  for(const [e,al] of [[7,.2],[4.5,.3],[2.4,.4]])poly(c,[...a(H-1,2,9.4),...a(H+e,2.4,9.4).reverse()],T('fer',0,al));
  poly(c,[...a(0,1.8),...a(H,2.4).reverse()],degr(c,-W,W,[[0,.42],[.2,.84],[.42,.56],[.72,.2],[.92,.1],[1,.3]]));poly(c,[...a(0,1.8),...a(2.6,2).reverse()],degr(c,-W,W,[[0,.7],[.24,1],[.6,.62],[1,.34]]));brise(c,a(H-.9,2.3),T('fer',.02,.85),1.6);brise(c,a(H-2.4,2.2).slice(0,5),T('fer',.8,.6),.8);
  c.save();c.beginPath();c.rect(-W,1,2*W,H);c.clip();rouille(c,[-11,2,21,H-2],4,sd+3);for(let i=0;i<4;i++)poly(c,[[-10+6*r(),4],[-5+5*r(),4.4],[-5+4*r(),9],[-9+3*r(),9.4]],T('fer',r()<.5?.9:.4,.24));c.restore();
  /* la clavette, matée au marteau */poly(c,[[1.2,3.2],[7,2.8],[7.4,10.4],[1.6,11]],T('fer',.02,.8));poly(c,[[1.4,2.6],[6.2,2.2],[6.5,9],[1.8,9.4]],T('fer',.5));poly(c,[[1.4,2.6],[6.2,2.2],[5.6,3.8],[2.4,4.2]],T('fer',.95));if(o.fendue)brise(c,[[-7,.8],[-5.6,4.6],[-7.2,8],[-6,13.4]],T('fer',.01),1.5);c.restore()}
/* le bout, là où le fer a cédé : des feuilles arrachées, la cassure est vive */
const cassure=c=>{poly(c,[[-9,7],[9,7],[8.4,13],[5.6,12],[3.8,19],[1.4,28],[-.6,21],[-3,25],[-5,16],[-7.6,18]],T('fer',.16));poly(c,[[-9,7],[-1.4,7],[-1.8,17],[-3,25],[-5,16],[-7.6,18]],T('fer',.62));poly(c,[[-1.4,9],[3,10],[1.4,28],[-.6,21]],T('fer',.36));brise(c,[[-7.6,18],[-5,16],[-3,25],[-.6,21],[1.4,28],[3.8,19],[5.6,12],[8.4,13]],T('fer',.98,.85),1.1);for(const [x,a,b] of [[-6,8,14],[-3.4,9,20],[.4,10,22],[4.6,8,12]])brise(c,[[x,a],[x+.7,(a+b)/2],[x+.1,b]],T('fer',.03,.7),.9)};
/* le moellon : une face encore dressée au ciseau, les autres cassées ; le mortier tient à son pied */
function moellon(c){const A=[-22,-302],B_=[-28,-322],C=[-12,-342],D2=[5,-333],E=[22,-344],F=[29,-320],G=[22,-303],M=[-8,-323],N=[11,-316],P0=[-6,-301],P1=[9,-301],r=rn(77),S=(q,v,a)=>poly(c,q,T('pierre',v,a));
  const face=(q,v,n,sd)=>{const e=rn(sd);S(q,v);c.save();c.beginPath();q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();const X=q.map(p=>p[0]),Y=q.map(p=>p[1]),x0=Math.min(...X),w=Math.max(...X)-x0,y0=Math.min(...Y),h=Math.max(...Y)-y0;for(let i=0;i<n;i++){const x=x0+w*e(),y=y0+h*e(),z=2+4.5*e(),d=e()<.5;S([[x-z,y],[x-z*.2,y-z*.7],[x+z,y-z*.1],[x+z*.3,y+z*.6]],v+(d?.12:-.12),.5)}for(let i=0;i<n*4;i++){c.fillStyle=T('pierre',v+(e()<.6?-.3:.26),.55);c.fillRect(x0+w*e(),y0+h*e(),.7+.9*e(),.7+.7*e())}c.restore()};
  face([A,B_,M,P0],.46,7,1);face([M,D2,N,P1,P0],.62,9,2);face([D2,E,F,N],.34,8,3);face([N,F,G,P1],.17,6,4);face([B_,C,D2,M],.9,3,5);
  /* coups de ciseau sur la face dressée, en rangs */c.save();c.beginPath();[B_,C,D2,M].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();for(let i=0;i<11;i++){const x=-29+i*3.4+2*r(),u=.35*r(),z=.4+.4*r(),q=k=>[x+9*k+(r()-.5),-322-21*k];brise(c,[q(u),q(u+z*.5),q(Math.min(1,u+z))],T('pierre',.7,.3+.35*r()),.6+.5*r())}c.restore();
  /* arêtes : le jour, puis les creux */brise(c,[B_,C,D2],T('pierre',1),1.5);brise(c,[B_,M,D2],T('pierre',1,.8),1.1);brise(c,[M,P0],T('pierre',.86,.7),1);brise(c,[D2,N],T('pierre',.72,.7),1);brise(c,[D2,E],T('pierre',.8),1.2);brise(c,[N,F],T('pierre',.5,.7),.9);
  /* la fêlure qui l'ouvre */{const L=[[5,-333],[2.4,-327],[5,-320],[1.6,-313],[4,-307],[2.6,-301]];poly(c,[[3.6,-333.6],[7,-332.6],[5.6,-326],[7,-320],[3.6,-313],[5,-306],[3.6,-301],[1.6,-301],[2.8,-307],[.6,-313],[3.6,-320],[1.4,-327]],T('pierre',.02));brise(c,L.map(p=>[p[0]-2,p[1]]),T('pierre',.95,.7),.8)}
  /* éclats partis, sur les bords */for(const [x,y,z] of [[-25,-313,3.4],[25.6,-311,3.4],[14,-340,2.6]]){S([[x-z*.4,y-z],[x+z*.8,y-z*.4],[x+z*.3,y+z],[x-z*.7,y+z*.5]],x<0?.8:.5);brise(c,[[x-z*.4,y-z],[x+z*.1,y],[x+z*.3,y+z]],T('pierre',.1,.7),.8)}
  /* mortier */{const L=[[-23,-300]],n=12;for(let i=0;i<=n;i++){const u=i/n;L.push([lp(-23,23,u),lp(-305,-309,u)-1.6-2.8*r()])}L.push([23,-300]);poly(c,L,T('pierre',.56));brise(c,L.slice(1,8),T('pierre',.88,.8),1);for(let i=0;i<26;i++){c.fillStyle=T('pierre',r()<.5?.2:.9,.6);c.fillRect(-21+42*r(),-306+4*r(),.9,.9)}}}
/* la platine : une plaque épaisse, un boulon encore vissé, l'autre trou déchiré, là où passe la chaîne ; deux griffes tiennent la pierre */
function platine(c){const r=rn(23);/* collet : la barre s'évase pour s'y souder */poly(c,[[-8.4,-270],[8.4,-270],[9,-278],[13.4,-288],[-13.4,-286]],degr(c,-13,13,[[0,.5],[.3,.72],[.45,.34],[.8,.1],[1,.26]]));brise(c,[[-1.6,-270],[-2,-278],[-3,-286]],T('fer',.95,.8),1.2);for(const [e,al] of [[6,.22],[3.4,.4]])poly(c,[[-13,-288],[13,-291],[11,-288+e],[-11,-286+e]],T('fer',0,al));
  const O=[[-29,-303],[-26.5,-305],[25,-309.4],[27.6,-307.6],[29.4,-293],[27.4,-290.6],[-26,-285.8],[-28.4,-287.6]];poly(c,O,degr(c,-29,29,[[0,.5],[.2,.44],[.55,.28],[1,.14]]));c.save();c.beginPath();O.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();
  for(let i=0;i<22;i++){const x=-28+54*r(),y=-301+13*r(),z=2+4*r();poly(c,[[x-z,y],[x,y-z*.6],[x+z,y],[x,y+z*.6]],T('fer',r()<.5?.6-.006*(x+28):.08,.34))}rouille(c,[-26,-299,50,12],11,31);poly(c,[[-30,-289.4],[30,-294.6],[30,-289],[-30,-284]],T('fer',.05,.75));c.restore();
  /* le chant du dessus, vers le jour */poly(c,[[-29,-303],[-26.5,-305],[25,-309.4],[27.6,-307.6],[27.6,-304.6],[-28.8,-299.4]],degr(c,-29,29,[[0,.98],[.5,.9],[1,.6]]));for(const x of [-15,3,17])poly(c,[[x,-306.4-x*.08],[x+4,-306.8-x*.08],[x+2.6,-302.8-x*.08]],T('fer',.4));brise(c,[[-28.6,-302],[-28.2,-288],[-25.8,-286.2]],T('fer',.9,.8),1.2);
  /* le boulon et sa rondelle, à tête carrée */{const x=-18,y=-294;c.fillStyle=T('fer',.01,.75);c.beginPath();c.ellipse(x+1.2,y+1.6,6.4,6,0,0,TAU);c.fill();c.fillStyle=degr(c,x-6,x+6,[[0,.8],[.5,.5],[1,.2]]);c.beginPath();c.ellipse(x,y,5.6,5.3,0,0,TAU);c.fill();poly(c,[[x-3.6,y-2.4],[x+2.2,y-4],[x+3.9,y+2],[x-1.9,y+3.8]],T('fer',.34));poly(c,[[x-3.8,y-3.4],[x+1.8,y-4.8],[x+3,y+.6],[x-2.4,y+2.4]],T('fer',.86));brise(c,[[x-3.8,y-3.4],[x+1.8,y-4.8]],T('fer',1),.9)}
  /* le trou déchiré */{const x=19.5,y=-298;poly(c,[[x-4,y-1.6],[x-1,y-4.4],[x+3.4,y-3.4],[x+4.6,y+1],[x+3,y+4.6],[x+4.6,y+9],[x-1.6,y+9.6],[x-2.4,y+4.4],[x-4.6,y+2]],T('fer',0));brise(c,[[x-2.4,y+9.4],[x-2.6,y+4.4],[x-4.8,y+2],[x-4.2,y-1.6]],T('fer',.85,.8),1);brise(c,[[x+3.2,y+4.6],[x+4.9,y+9]],T('fer',.7,.8),1)}
  /* griffes */for(const q of [[[-25,-303],[-18,-304],[-18.6,-311],[-21.4,-317],[-24.4,-312]],[[16,-307],[23,-308],[23.4,-314],[19.8,-321],[17,-315]]]){poly(c,q.map(p=>[p[0]+1.6,p[1]+.8]),T('fer',0,.55));poly(c,q,T('fer',.3));poly(c,[q[0],[(q[0][0]+q[1][0])/2-.4,q[0][1]],q[3],q[4]],T('fer',.74));brise(c,[q[0],q[4],q[3]],T('fer',.98,.8),.9)}}
const barre=()=>cale(84,382,42,350,c=>{hampe(c,-172,8,5);torse(c,-238,-168,8);hampe(c,-272,-236,6);cassure(c);for(const [y,a,f] of [[-104,.03,0],[-172,-.03,1],[-238,.02,0]])frette(c,y,-y,{a,fendue:f});moellon(c);platine(c)},2);
/* ---------- cape de cendre : langues vivantes, qui s'effilochent ---------- */
const LANG=[[-40,-300,150,-24,40,.3,0],[4,-306,196,-74,44,.24,1.2],[38,-308,238,-140,40,.34,2.1],[60,-306,262,-206,34,.26,3.3],[66,-300,270,-262,24,.4,4.2],[20,-304,214,-20,52,.18,5],[56,-302,262,-96,36,.3,.6]];
/* G : autres langues (le géant qui se retourne, cape arrachée) */
function cape(c,t,k,G){G=G||LANG;for(const [x,y,X,Y,w,v,p] of G){const s=Math.sin(t*1.3+p),q=Math.sin(t*1.9+p*1.7),L=[[x,y],[lp(x,X,.45),lp(y,Y,.12)+s*6],[lp(x,X,.72)+q*6,lp(y,Y,.62)+s*12],[X+q*13,Y+s*15]],N=16,A=[],Z=[],M=[];
    for(let i=0;i<=N;i++){const u=i/N,a=bz(L,u),b=bz(L,Math.min(1,u+.02)),d=bz(L,Math.max(0,u-.02)),l=Math.hypot(b[0]-d[0],b[1]-d[1])||1,nx=-(b[1]-d[1])/l,ny=(b[0]-d[0])/l,W=w*(.7+.5*Math.sin(Math.PI*u))*Math.pow(1-u,.62),e=(i%3===1&&u>.25?-9*u:0);A.push([a[0]+nx*(W+e),a[1]+ny*(W+e)]);Z.push([a[0]-nx*(W+(i%4===2&&u>.3?-10*u:0)),a[1]-ny*(W+(i%4===2&&u>.3?-10*u:0))]);M.push([a[0]-nx*W*.35,a[1]-ny*W*.35])}
    const g=c.createLinearGradient(x,y,X,Y);g.addColorStop(0,T('suie',v));g.addColorStop(.6,k?T('argent',.12):T('cendre',v+.02));g.addColorStop(1,k?T('argent',.7):T('cendre',v+.26));c.fillStyle=g;c.beginPath();A.concat(Z.slice().reverse()).forEach((a,i)=>i?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1]));c.fill();
    c.fillStyle=k?T('argent',.55,.55):T('cendre',v+.3,.5);c.beginPath();Z.concat(M.slice().reverse()).forEach((a,i)=>i?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1]));c.fill();for(const f of [.1,-.05]){const P=M.map((m,i)=>[lp(m[0],A[i][0],.35+f*4),lp(m[1],A[i][1],.35+f*4)]).slice(1,13);ligne(c,P,T('suie',.05,.6),4);ligne(c,P.map(z=>[z[0]-2.4,z[1]-1]),k?T('argent',.8,.6):T('cendre',.62,.5),1.3)}brise(c,Z,k?T('argent',.96):T('cendre',.86,.75),k?2.2:1.5)}
  /* lambeaux qui se détachent */const r=rn(41);for(let i=0;i<34;i++){const q=G[i%G.length],u=(t*(.16+r()*.2)+r())%1,x=lp(lp(q[0],q[2],.7),q[2]+90,u)+Math.sin(t*2+i)*7,y=lp(lp(q[1],q[3],.75),q[3]-46,u)+Math.sin(t*1.5+i*2)*8,z=(1.5+r()*5)*(1-u*.7),a=t*2+i;c.globalAlpha=Math.sin(Math.PI*u);c.fillStyle=k&&i%2?T('argent',.9):T('cendre',.25+.5*r());c.beginPath();c.moveTo(x+Math.cos(a)*z,y+Math.sin(a)*z);c.lineTo(x-Math.sin(a)*z*.6,y+Math.cos(a)*z*.6);c.lineTo(x-Math.cos(a)*z*.8,y-Math.sin(a)*z);c.lineTo(x+Math.sin(a)*z*.7,y-Math.cos(a)*z*.5);c.fill()}c.globalAlpha=1}
/* ---------- assemblage ---------- */
const J={S:[84,-272],E:[146,-190],H:[70,-208],S2:[-84,-270],E2:[-142,-206],H2:[-184,-146]},BA0=.6;
/* une pièce cuite pendant un dessin garde le ton de cendre du géant (DK), et rend le sien au dessin en cours */
const ton=(k,f)=>{const d=DK;DK=k?.13:.05;try{return f()}finally{DK=d}},pieces=k=>GEANT5.cuve({bas:()=>bas(k),buste:()=>buste(k),ep:()=>epaule(k,0),ep2:()=>epaule(k,1),col:()=>col(k),tete:()=>tete(k)},{},f=>ton(k,f));
const Q=GEANT5.cuve({barre:()=>barre()},{0:pieces(0),1:pieces(1)},f=>ton(0,f)),prep=k=>Q[k];
/* o : k 0 ou 1 ; e écart des plaques (Lumen) ; lant 0 à 1 ; dos(c), lame(c) : dessins de Cendre-Argent */
function draw(c,x,y,t,o){o=o||{};const k=o.k||0,q=prep(k),e=o.e||0,br=Math.sin(t*1.15),b=br*2.6,px=Math.sin(t*.47)*2.2,D=(L,dx,dy,r)=>{c.save();c.translate(dx||0,dy||0);if(r)c.rotate(r);pose(c,L);c.restore()};
  /* o.tri (phase I) : 1 tout ce qui est derrière l'épaulière lointaine, sans le bras ; 2 elle seule ; 3 ce qui est devant */const cache=()=>{c.save();c.beginPath();c.rect(0,0,0,0);c.clip()};
  c.save();c.translate(x,y);{const z=o.s||.9;c.scale(z,z)}if(o.tri>1)cache();if(o.dos)o.dos(c);cape(c,t,k);
  const BA=o.ba==null?BA0:o.ba,H=o.h||J.H,E=o.e1||J.E,E2=o.e2||J.E2,H2=o.h2||J.H2,sw=Math.sin(t*.9),h=[H[0],H[1]+b],s=[J.S[0],J.S[1]+b],s2=[J.S2[0]-e,J.S2[1]+b],el=[E[0]+e,E[1]+b*.8],e2=[E2[0]-e,E2[1]+b*.7+sw*3],h2=[H2[0]-e*1.4+sw*3,H2[1]+b*.5+Math.sin(t*.9-.5)*6],
    arme=()=>{c.save();c.translate(h[0],h[1]);c.rotate(BA);c.translate(0,62);if(o.lame)o.lame(c);else pose(c,Q.barre);c.restore()};
  /* bras libre : main d'abord, lames du poignet, puis l'avant-bras par-dessus ; la chaîne pend au fer, à l'écart */
  D(q.bas);const A2=Math.atan2(h2[1]-e2[1],h2[0]-e2[0]),am=A2+(o.poignet==null?-.16:o.poignet);DK=k?.13:.05;
  if(o.tri)cache();hautBras(c,s2,e2,.36,1);mainLibre(c,h2[0]+Math.cos(A2)*8,h2[1]+Math.sin(A2)*8,am,-1,.5,{t,k,f:o.repli==null?.72:o.repli,e:o.ecart==null?.25:o.ecart});poignet(c,h2[0],h2[1],(A2+am)/2,.46);avantBras(c,s2,e2,h2,.4,k,1,1);
  {const w=Math.sin(t*1.2+1)*5,P=[lp(e2[0],h2[0],.74),lp(e2[1],h2[1],.74)],z=[-Math.sin(A2),Math.cos(A2)],g=z[1]>0?1:-1,a=[P[0]+z[0]*18*g,P[1]+z[1]*18*g+5],n=o.maillons||6,l=n*11.500;oeillet(c,a[0],a[1],7,.46);maillons(c,[a,[a[0]+1,a[1]+l*.32],[a[0]+w*.5,a[1]+l*.66],[a[0]-2+w,a[1]+l]],8,.46)}if(o.tri)c.restore();
  D(q.buste,px*.5,b);
  /* la lanterne pend au collier, dans la poitrine ouverte */
  {const a=Math.sin(t*1.05)*.07,X=-10,Y=-300+b;maillons(c,[[X,Y+4],[X,Y+10],[X-a*18,Y+20],[X-a*30,Y+30]],6,.6);lanterne(c,X-Math.sin(a)*72,Y+82,1.75,o.lant||0,{a,t,halo:k?1:0})}
  if(o.tri>1)c.restore();if(o.tri!==1&&o.tri!==3)D(q.ep2,-96-e*1.6,-290+b-e,-.16);if(o.tri&&o.tri<3)cache();
  D(q.col,0,b);
  c.save();c.translate(-56+px,-306+Math.sin(t*1.15-.35)*3.2-e*.8);c.rotate((o.dort?-.2:-.04)+.022*Math.sin(t*.8)-.05*tic(t,9.4,5.2,1.5));c.scale(.94,.94);pose(c,q.tete);
  /* regard : deux fentes pâles sous les sourcils de métal */
  const cg=o.dort?Math.max(o.oeil||0,.62*tic(t,9,3,2.6)):1-Math.max(0,1-Math.abs((t%5.5)-5)/.1),v=k?1:.9;for(const E of [[[-57,-37],[-42,-30],[-43,-26.5],[-56,-32]],[[-24,-29],[9,-40.5],[8,-36],[-17,-25.5]]]){const my=E.reduce((a,z)=>a+z[1],0)/4,R=E.map(z=>[z[0],my+(z[1]-my)*cg]);c.fillStyle='rgba(201,206,211,'+(k?.5:.28)*(cg<.05?0:1)+')';c.beginPath();R.forEach((z,i)=>i?c.lineTo(z[0]+(i>1?1:0),z[1]+(i>1?3:-3)):c.moveTo(z[0]-3,z[1]-3));c.fill();poly(c,R,T('argent',v))}
  if(k){c.fillStyle='#ffffff';c.fill(P2('M-37 -16L-28 -17L-29.500 19L-36 18Z'))}c.restore();
  /* bras armé : la main est perpendiculaire au manche, le poignet la relie à l'avant-bras */
  const aP=BA-Math.PI,W=[h[0]-Math.cos(aP)*PRISE,h[1]-Math.sin(aP)*PRISE],A1=Math.atan2(W[1]-el[1],W[0]-el[0]),sA=[s[0]+12,s[1]+18],mo=Math.atan2(Math.sin(A1)+Math.sin(aP),Math.cos(A1)+Math.cos(aP)),bout=[W[0]-Math.cos(mo)*5,W[1]-Math.sin(mo)*5];DK=k?.13:.05;
  if(!o.dort)hautBras(c,sA,el,.52,0);
  /* l'épaulière coiffe le haut du bras ; la barre s'appuie dessus, par-devant, avec son ombre */D(q.ep,96+e*1.6,-296+b-e,.12);
  if(!o.dort){if(!o.lame){const u=[Math.sin(BA),-Math.cos(BA)],n=[-u[1],u[0]],at=(l,w)=>[h[0]+u[0]*l+n[0]*w,h[1]+u[1]*l+n[1]*w],m=at(232,15),w=Math.sin(t*1.1)*8;
      c.save();c.beginPath();c.ellipse(98,-300+b,66,64,.12,0,TAU);c.clip();poly(c,[at(20,2),at(260,2),at(260,21),at(20,21)],'rgba(8,6,10,.5)');c.restore();
      arme();oeillet(c,m[0],m[1],10,.5);chaine(c,[m,[m[0]+2,m[1]+36],[m[0]+2+w*.5,m[1]+72],[m[0]+w,m[1]+108]],12.5,9,.5)}else arme();
    DK=k?.13:.05;mainPrise(c,W[0],W[1],aP,.56);poignet(c,W[0],W[1],mo,.52);avantBras(c,sA,el,bout,.54,k,0,0)}
  /* soupir : la cendre sort du heaume quand la poitrine retombe */
  if(!o.dort){const P=TAU/1.15,u=((t-1.5)%P+P)%P/2.6;if(u<1)for(let i=0;i<7;i++){const w=cl(u*1.35-i*.05);if(w<=0||w>=1)continue;const r=2+w*(9+i*1.3);const X=-104-w*(34+i*7),Y=-298+i*2.4-w*i*2+w*w*10,R=r*1.7,g=c.createRadialGradient(X,Y,0,X,Y,R),q=k?'238,242,245':'196,192,188';g.addColorStop(0,`rgba(${q},${.3*(1-w)*Math.min(1,w*6)})`);g.addColorStop(1,`rgba(${q},0)`);c.fillStyle=g;c.fillRect(X-R,Y-R,2*R,2*R)}c.globalAlpha=1;
  /* cendre qui coule des plaques, par filets */for(let i=0;i<4;i++){const g=tic(t,6.2+i*1.3,i*1.9,2.2);if(g<.02)continue;const X=[-138,48,148,-30][i],Y=[-262,-262,-176,-168][i]+b;c.fillStyle=k?T('argent',.86,.7*g):T('cendre',.7,.6*g);for(let j=0;j<9;j++){const w=((t*.9+j/9)%1);c.beginPath();c.arc(X+Math.sin(j*4+t)*2.4-w*5,Y+w*w*70,1.5*(1-w)+.4,0,TAU);c.fill()}}}
  if(o.tri&&o.tri<3)c.restore();c.restore()}
return{casse:0,maillons,fente,J,Q,PRISE,LANG,NB,prep,pl,fen,clou,ecailles,calc,jambe,coque,galon,bas,cape,mainPrise,mainLibre,poignet,hautBras,avantBras,barre:c=>pose(c,Q.barre),hampe,cassure,tic,ton,draw,seg,cale,rogne,pose,fis}})();
