/* Nocthrys, dragon d'obsidienne. Il regarde à gauche, origine au sol sous le poitrail. Cou, queue et ailes sont vivants (chaînes de plaques), corps, pattes et tête sont cuits.
   La plaie, l'anneau et la chaîne sont ceux du Lié (indices, jamais dits). */
const NO=(()=>{const {T,piece,cale,pose,bz,lueur,tent,eclat,chaine,tic,cligne,main,coude,TAU,cl,ez,lp,rn,poly,B,ligne,brise}=K6;const Q={};
/* cuirasse d'écailles brisées : rangs d'éclats posés dans une forme ; dir sens des pointes, vf(x,y) clarté, luit : joints violets */
function plaques(c,S,b,q,dir,vf,seed,o){o=o||{};const r=rn(seed),p=new Path2D();S.forEach((z,i)=>i?p.lineTo(...z):p.moveTo(...z));p.closePath();c.save();c.clip(p);c.fillStyle=o.luit?T('lum',.16):T('obs',.02);c.fillRect(...b);const u=[Math.cos(dir),Math.sin(dir)],n=[-u[1],u[0]],cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,R=Math.hypot(b[2],b[3])/2+q,N=Math.ceil(R/q);
  for(let i=N;i>=-N;i--)for(let j=-N;j<=N;j++){const w=q*(.92+r()*.34),X=cx+u[0]*i*q*.86+n[0]*(j+(i&1)*.5)*q*1.02,Y=cy+u[1]*i*q*.86+n[1]*(j+(i&1)*.5)*q*1.02,g=(a,d)=>[X+u[0]*a*w+n[0]*d*w,Y+u[1]*a*w+n[1]*d*w],jt=()=>(r()-.5)*.16;if(X<b[0]-q||X>b[0]+b[2]+q||Y<b[1]-q||Y>b[1]+b[3]+q)continue;
    eclat(c,[g(-.55+jt(),-.42),g(.1+jt(),-.55),g(.82+jt(),-.08+jt()),g(.2+jt(),.52),g(-.5+jt(),.44)],g(.12+jt(),.02+jt()),vf(X,Y)+(r()-.5)*.1,{ar:.9,ref:0,ct:o.ct||.5})}
  c.restore();return p}
const arete=(c,L,w,a)=>{brise(c,L,T('obs',.98,a||.9),w||1.6)};
/* corne ou griffe : prisme cassé */
const corne=(c,x,y,a,l,w,k,v)=>{c.save();c.translate(x,y);c.rotate(a);const f=u=>[l*u,k*l*u*u],P=[],Z=[];for(const u of [0,.35,.68]){const q=f(u),z=w*(1-u*.72);P.push([q[0],q[1]-z]);Z.push([q[0],q[1]+z])}const e=f(1),m=[f(.12),f(.5),f(.8)];poly(c,[...P,e,...Z.slice().reverse()],T('obs',v-.12));
  const up=Math.cos(a)>=0?P:Z;poly(c,[up[0],up[1],m[1],m[0]],T('obs',v+.16));poly(c,[up[1],up[2],m[2],m[1]],T('obs',v+.34));poly(c,[up[2],e,m[2]],T('obs',v+.2));brise(c,[...up,e],T('obs',1,.9),1.200);c.restore()};
/* ---------- tête ---------- base du crâne à l'origine, museau vers -150 */
const tete=()=>cale(330,220,170,130,c=>{
  /* cornes couchées en arrière : trois paires */for(const q of [[-6,-26,-.52,96,8,.22,.22],[4,-6,-.1,70,7,.24,.18],[-26,-36,-.72,128,11,.3,.42],[-4,-18,-.2,92,9,.3,.38],[0,10,.2,60,7.5,.24,.34]])corne(c,...q);
  const F=[[[[-4,-36],[-38,-46],[-62,-31],[-34,-16],[2,-10]],[-26,-32],.42],[[[-62,-31],[-104,-19],[-146,-5],[-112,-1],[-66,-12]],[-100,-13],.6],
    [[[-34,-16],[-66,-12],[-62,20],[-22,32],[10,22],[2,-10]],[-26,6],.24],[[[-66,-12],[-112,-1],[-146,-5],[-154,8],[-142,18],[-98,15],[-62,20]],[-108,7],.34]];
  for(const [L,m,v] of F)eclat(c,L,m,v,{ar:1.700});
  for(const [L,m,v] of [[[[-34,-40],[-76,-37],[-58,-22],[-36,-24]],[-54,-31],.5],[[[-26,30],[-4,44],[6,24]],[-6,33],.3],[[[-50,20],[-36,38],[-28,28]],[-38,28],.36],[[[-128,-10],[-140,-20],[-146,-5]],[-137,-10],.6]])eclat(c,L,m,v,{ar:1.500});
  /* naseau, commissure */poly(c,[[-146,-1],[-138,0],[-142,6]],'#04030a');brise(c,[[-142,18],[-98,15],[-62,20],[-24,31]],T('obs',.02),2.400);
  for(let i=0;i<9;i++){const x=-140+i*9.6,l=i%3===0?15:8;poly(c,[[x-3.600,16+(i>6?2:0)],[x+3.600,16+(i>6?2:0)],[x-.8,16+l]],T('obs',.62));poly(c,[[x-3.600,16],[x-.6,16],[x-.8,16+l]],T('obs',.96))}
  /* orbite */poly(c,[[-68,-22],[-48,-21],[-40,-13],[-54,-9],[-66,-14]],'#05030b');
  for(const L of [[[-88,-14],[-80,-4],[-86,4],[-76,14]],[[-14,-28],[-18,-14],[-10,-4]]]){brise(c,L,T('lum',.2,.6),3.400);brise(c,L,T('lum',.62),1.200)}},2.4);
const mach=()=>cale(170,70,150,10,c=>{for(let i=0;i<8;i++){const x=-124+i*10,l=i%3===1?13:7;poly(c,[[x-3.200,8],[x+3.200,8],[x-.6,8-l]],T('obs',.7))}
  eclat(c,[[-4,4],[-60,6],[-128,8],[-140,14],[-126,24],[-96,27],[-38,32],[2,22]],[-66,16],.3,{ar:1.500});eclat(c,[[-118,24],[-108,40],[-92,26]],[-106,29],.4);eclat(c,[[-60,29],[-46,46],[-34,31]],[-46,34],.36);eclat(c,[[-92,27],[-80,41],[-66,29]],[-79,32],.38)},2.4);
/* ---------- corps ---------- */
const CO=[[-70,-206],[-24,-246],[50,-262],[130,-240],[214,-196],[272,-140],[262,-84],[196,-58],[96,-62],[18,-74],[-44,-104],[-82,-152]];
const corps=bl=>cale(400,280,110,275,c=>{plaques(c,CO,[-90,-270,380,220],27,.42,(x,y)=>.42-.0016*(x+20)-.0019*(y+190),41,{luit:1});
  /* ventre : lames larges */for(let i=0;i<8;i++){const u=i/7,x=lp(-72,150,u),y=lp(-140,-60,Math.pow(u,.6));eclat(c,[[x-16,y-26],[x+18,y-14],[x+20,y+12],[x-2,y+12],[x-20,y-4]],[x-2,y-6],.3-.08*u,{ar:1.200})}
  /* crête */for(let i=0;i<8;i++){if(i===1||i===2)continue;/* la place de la selle */const u=i/7,x=lp(-10,232,u),y=lp(-250,-186,Math.pow(u,1.5))-8*Math.sin(u*3.1);corne(c,x,y+6,-1.250+u*.5,52-24*Math.abs(u-.35),10,.2,.36-.1*u)}
  c.save();c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(0,-180,60,-50);g.addColorStop(0,'rgba(6,4,14,0)');g.addColorStop(1,'rgba(6,4,14,.72)');c.fillStyle=g;c.fillRect(-110,-275,400,280);c.restore();
  if(bl){/* blessure : plaques arrachées, chair violette */const L=[[-10,-196],[24,-214],[44,-190],[70,-196],[60,-160],[78,-138],[40,-134],[18,-150],[-8,-142],[4,-168]];poly(c,L,'#07040e');for(let i=0;i<6;i++)K6.ruban(c,K6.chaineT(lp(2,62,i/5),-138-i%2*6,-1.500+.1*i,46,{amp:0,curl:.4*(i%2?1:-1),n:8}),5,{v:.4,eff:.3,mou:1});brise(c,L.concat([L[0]]),T('obs',.9),1.800);for(const q of [[[-10,-196],[-34,-206],[-46,-190]],[[78,-138],[100,-128],[112,-140]],[[24,-214],[30,-236]]]){brise(c,q,T('lum',.2,.6),4);brise(c,q,T('lum',.7),1.500)}}},2);
/* plaie en forme de lame : l'épée du Doyen, un losange long et une garde */
const plaie=c=>{const L=[[0,-34],[6,-22],[5,8],[15,10],[15,16],[4,16],[2,27],[-3,27],[-4,16],[-14,15],[-14,9],[-5,8],[-5,-22]];poly(c,L.map(q=>[q[0]*1.350,q[1]*1.180]),T('obs',.02));poly(c,L,T('lum',.18));poly(c,L.map(q=>[q[0]*.5,q[1]*.8]),T('lum',.5));brise(c,L.concat([L[0]]),T('obs',.86,.8),1.300)};
/* patte avant : épaule, tibia, coude et pied séparés, pour plier sous le poids. Origine à l'épaule ; coude en KN, cheville en AN */
const KN=[-4,74],AN=[-14,166],PA=[
  (c,v,far)=>plaques(c,[[-34,-26],[30,-30],[44,20],[24,78],[-20,82],[-42,24]],[-46,-34,94,120],21,1.500,(x,y)=>v-.002*x,far?51:53),
  (c,v,far)=>plaques(c,[[-20,70],[22,66],[14,120],[4,170],[-32,172],[-34,120]],[-40,60,66,116],17,1.600,(x,y)=>v+.02-.003*x,far?55:57),
  (c,v)=>{eclat(c,[[-30,58],[4,50],[28,62],[22,88],[-10,96],[-34,82]],[-6,72],v+.1,{ar:1.500});corne(c,22,72,.3,44,9,.1,v)},
  (c,v)=>{for(const [x,l,w] of [[14,34,9],[-10,52,11],[-30,60,11],[-48,56,10]]){eclat(c,[[x+8,166],[x+4,184],[x-l*.55,190],[x-l*.5,176],[x-10,164]],[x-l*.15,175],v+.06,{ar:1.300});corne(c,x-l*.48,182,2.900,l*.72,6.500,-.34,v+.2)}eclat(c,[[-40,158],[10,156],[18,176],[-10,184],[-44,178]],[-14,168],v+.02,{ar:1.300})}];
const patte=far=>PA.map(f=>cale(210,250,120,40,c=>{f(c,far?.2:.38,far);if(far){c.save();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(10,7,20,.35)';c.fillRect(-130,-50,260,270);c.restore()}},2));
/* P les quatre morceaux ; S épaule, F cheville, ap angle du pied ; le coude part vers l'arrière */
function membre(c,P,S,F,ap){const k=.98,l1=Math.hypot(...KN)*k,l2=Math.hypot(AN[0]-KN[0],AN[1]-KN[1])*k,d=Math.hypot(F[0]-S[0],F[1]-S[1]),m=Math.min(1,(l1+l2-.3)/d),G=[S[0]+(F[0]-S[0])*m,S[1]+(F[1]-S[1])*m],A=coude(S,G,l1,l2,-1),Z=coude(S,G,l1,l2,1),E=A[0]>Z[0]?A:Z,an=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),r1=an(S,E)-an([0,0],KN),r2=an(E,G)-an(KN,AN),
    q=(L,p,o,a)=>{c.save();c.translate(...p);c.rotate(a);c.scale(k,k);c.translate(-o[0],-o[1]);pose(c,L);c.restore()};
  q(P[0],S,[0,0],r1);q(P[1],E,KN,r2);q(P[2],E,KN,(r1+r2)/2);q(P[3],G,AN,ap||0)}
const debP=(S,a)=>{const x=AN[0]*.98,y=AN[1]*.98;return[S[0]+x*Math.cos(a)-y*Math.sin(a),S[1]+x*Math.sin(a)+y*Math.cos(a)]};
const cuisse=()=>cale(210,210,90,130,c=>{plaques(c,[[-40,-60],[14,-86],[66,-50],[70,6],[26,42],[-30,30],[-54,-14]],[-60,-90,136,136],25,1.300,(x,y)=>.32-.0018*x-.0016*y,61);plaques(c,[[-24,20],[26,24],[10,58],[-14,72],[-44,62]],[-50,14,80,62],16,1.900,()=>.26,63);for(const x of [6,-18,-42]){eclat(c,[[x+10,60],[x+6,74],[x-24,76],[x-18,62]],[x-6,68],.32);corne(c,x-22,71,2.900,30,6,-.34,.5)}},2);
/* ---------- chaîne de plaques : cou, queue ---------- L Bézier ; w0 w1 demi-largeurs ; cr crête (-1 ou 1) */
function echine(c,L,n,w0,w1,o){const v=o.v==null?.36:o.v,cr=o.cr||-1,q=i=>{const u=i/n,p=bz(L,u),a=bz(L,Math.max(0,u-.02)),b=bz(L,Math.min(1,u+.02)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=[(b[0]-a[0])/l,(b[1]-a[1])/l],w=lp(w0,w1,Math.pow(u,.8));return{p,t,n:[-t[1],t[0]],w,at:(k,d)=>[p[0]+t[0]*k-t[1]*d,p[1]+t[1]*k+t[0]*d]}},l=Math.hypot(L[3][0]-L[0][0],L[3][1]-L[0][1])/n*1.250;
  for(let i=n;i>=0;i--){const z=q(i),w=z.w,h=l*1.500,s=cr;/* de la tête vers le corps : la plaque du bas coiffe */
    if(o.epi!==0){const e=(i%2?.8:1.150)*w;poly(c,[z.at(-h*.35,s*w*.7),z.at(h*.4,s*w*.7),z.at(-h*.25,s*(w+e))],T('obs',v-.1));poly(c,[z.at(h*.4,s*w*.7),z.at(-h*.25,s*(w+e)),z.at(0,s*w*.7)],T('obs',v+.24));brise(c,[z.at(h*.4,s*w*.7),z.at(-h*.25,s*(w+e))],T('obs',1,.8),1.100)}
    if(i%2===0&&o.luit!==0){const a=z.at(h*.5,s*w),b=z.at(h*.5,-s*w);ligne(c,[a,b],T('lum',.34,.8),2.200)}
    eclat(c,[z.at(-h*.5,s*w),z.at(h*.42,s*w*.96),z.at(h*.66,s*w*.1),z.at(h*.3,-s*w*.42),z.at(-h*.5,-s*w*.42)],z.at(h*.1,s*w*.36),v+(i%2)*.04,{ar:1.500});
    eclat(c,[z.at(-h*.4,-s*w*.34),z.at(h*.5,-s*w*.36),z.at(h*.55,-s*w*.8),z.at(h*.1,-s*w*1.060),z.at(-h*.45,-s*w)],z.at(h*.1,-s*w*.7),v-.08+(i%2)*.03,{ar:1.200})}}
/* ---------- aile ---------- S épaule, a angle du bras, ouv ouverture 0..1 ; quatre doigts, membrane tendue ; dech déchirures ; vn veines d'Umbryn */
function aile(c,S,o){const t=o.t||0,k=o.k||1,m=o.mir||1,ou=o.ouv==null?1:o.ouv,far=o.far,v=far?.2:.32,a=o.a,pt=(p,an,l)=>[p[0]+Math.cos(an)*l*m*k,p[1]+Math.sin(an)*l*k],E=pt(S,a,118),W=pt(E,a-.62-.1*ou+(o.pli||0),140),dg=[[-.1,238],[.42,262],[.86,250],[1.300,210]],T_=dg.map(([d,l],i)=>pt(W,a-.35+(d+.24)*(.35+.65*ou)*1.250+(o.tp||0)+.05*Math.sin(t*1.300-i*.5),l)).map((q,i)=>o.dgs?pt(W,o.dgs[i]+.02*Math.sin(t*1.300-i*.5),dg[i][1]*(o.dl||1)):q),B0=o.B||pt(S,1.350+(o.tb||0),92);
  const pans=[[W,T_[0],T_[1]],[W,T_[1],T_[2]],[W,T_[2],T_[3]],[W,T_[3],B0]],r=rn(far?71:73);
  pans.forEach(([w,A,Z],i)=>{const C=i===3?E:null,mx=[(A[0]+Z[0])/2,(A[1]+Z[1])/2],cr=[lp(mx[0],w[0],.24),lp(mx[1],w[1],.24)],p=new Path2D();p.moveTo(...w);p.lineTo(...A);
    /* bord : festons et déchirures */const N=5;for(let j=1;j<=N;j++){const u=j/N,q=[(1-u)*(1-u)*A[0]+2*u*(1-u)*cr[0]+u*u*Z[0],(1-u)*(1-u)*A[1]+2*u*(1-u)*cr[1]+u*u*Z[1]],g=o.dech&&r()<.75?.1+r()*.26*o.dech:.03+r()*.04;if(j<N){p.lineTo(lp(q[0],w[0],g),lp(q[1],w[1],g));p.lineTo(lp(q[0],lp(w[0],Z[0],.2),.015),lp(q[1],lp(w[1],Z[1],.2),.015))}else p.lineTo(...Z)}
    if(C){p.lineTo(...S);p.lineTo(...C)}p.closePath();
    const g=c.createLinearGradient(w[0],w[1],mx[0],mx[1]),bd=(i%2?.05:0);g.addColorStop(0,T('ombre',v-.06+bd));g.addColorStop(.55,T('ombre',v+.1+bd));g.addColorStop(1,T('ombre',v+.26+bd));c.fillStyle=g;c.fill(p);c.save();c.clip(p);
    /* moitié du pan à l'ombre du doigt, lumière par transparence */poly(c,[w,A,[lp(A[0],Z[0],.36),lp(A[1],Z[1],.36)]],T('ombre',.06,.5));
    /* veines */for(let j=0;j<4;j++){const u=.2+j*.2,e=[lp(A[0],Z[0],u),lp(A[1],Z[1],u)],L=[];for(let q=0;q<=6;q++){const z=q/6;L.push([lp(w[0],e[0],z)+Math.sin(z*9+j*2+i)*5*z,lp(w[1],e[1],z)+Math.cos(z*7+j+i)*5*z])}ligne(c,L,T('ombre',v+.44,.4),2.600*k);if(o.vn){c.globalAlpha=.35+.65*Math.pow(.5+.5*Math.sin(t*2.2-j-i*.8),2);ligne(c,L,T('lum',.5,.75),1.300*k);c.globalAlpha=1}}c.restore();
    c.strokeStyle=T('ombre',.9,.4);c.lineWidth=1.200;c.stroke(p)});
  /* os : prismes d'obsidienne */const os=(A,Z,w0,w1,vv)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1,n=[-(Z[1]-A[1])/l,(Z[0]-A[0])/l],M=[lp(A[0],Z[0],.42),lp(A[1],Z[1],.42)],q=(P,w)=>[P[0]+n[0]*w,P[1]+n[1]*w],up=n[1]<0?1:-1;poly(c,[q(A,w0),q(M,w0*1.050),q(Z,w1),q(Z,-w1),q(M,-w0*.9),q(A,-w0)],T('obs',vv-.1));poly(c,[q(A,up*w0),q(M,up*w0*1.050),q(Z,up*w1),Z,M,A],T('obs',vv+.2));brise(c,[q(A,up*w0),q(M,up*w0*1.050),q(Z,up*w1)],T('obs',1,far?.45:.9),1.300)},b=far?.22:.38;
  T_.forEach((z,i)=>os(W,z,(6.500-i*.7)*k,1.200,b-.02*i));os(S,E,17*k,12*k,b);os(E,W,13*k,9*k,b+.05);
  const ax=an=>m>0?an:Math.PI-an;corne(c,W[0],W[1],ax(a-1.350),46*k,8*k,.2*m,b+.12);eclat(c,[pt(E,a-2.200,19),pt(E,a-1.100,17),pt(E,a,17),pt(E,a+1.200,16),pt(E,a+2.400,17)],E,b+.06,{ar:1.300});eclat(c,[pt(W,a-2.200,14),pt(W,a-1.100,14),pt(W,a,13),pt(W,a+1.200,12),pt(W,a+2.400,13)],W,b+.1,{ar:1.300});return{E,W,T:T_}}
/* tête posée sur le cou ; g ouverture de gueule, oe œil (0 à 1) */
function face(c,p,a,s,t,o){c.save();c.translate(p[0],p[1]);c.rotate(a);c.scale(s,s);const g=o.g||0;
  pose(c,Q.mach,-6,20,-.34*g);if(g>.12){c.save();c.beginPath();c.moveTo(-14,24);c.lineTo(-138,18);c.lineTo(-130,20+46*g);c.lineTo(-20,30);c.fillStyle=T('lum',.08);c.fill();lueur(c,-50,26,60*g,.8*g);c.restore();pose(c,Q.mach,-6,20,-.34*g)}
  pose(c,Q.tete);const k=(o.oe==null?1:o.oe)*cligne(t,6.3,2);if(k>.1){lueur(c,-55,-15,26,.6*k);poly(c,[[-66,-19*k-0],[-50,-19*k],[-43,-13],[-54,-14+3.500*k],[-64,-14]],T('lum',.55));poly(c,[[-62,-17.500],[-52,-18*k],[-48,-14],[-55,-13]],T('lum',.86));c.fillStyle='#07030e';c.beginPath();c.ellipse(-55,-15.500,1.300,3.400*k,.1,0,TAU);c.fill()}
  c.restore()}
/* o : pose 'vol' (dressé) ou 'sol' (abattu) ; bl blessé ; cav(c) : cavalier dessiné entre le corps et l'aile proche */
function draw(c,x,y,t,o){o=o||{};let col;const s=o.s||1,sol=o.pose==='sol',b=Math.sin(t*1.050)*(sol?2.5:4),bt=Math.sin(t*1.400);c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='rgba(5,3,10,.55)';c.beginPath();c.ellipse(70,3,300,12,0,0,TAU);c.fill();
  if(!sol){
    aile(c,[34,-232+b],{t,a:-.8+.09*bt,mir:-1,k:.98,far:1,dech:o.bl?1:.3,vn:1,tp:-.1});
    /* queue */echine(c,[[236,-120+b],[330,-70],[400,-30+8*bt],[452+10*bt,-120+12*Math.sin(t*1.400-1)]],13,34,4,{v:.22,cr:-1});
    membre(c,Q.patte2,[-34,-184+b*.4],debP([-34,-184],.06));pose(c,o.bl?Q.corps1:Q.corps0,0,b);pose(c,Q.cuisse,196,-70+b*.3);
    /* aile proche, derrière le cavalier */aile(c,[104,-226+b],{t:t+.3,a:-.72+.1*Math.sin(t*1.400-.25),k:1.0,dech:o.bl?1.200:.35,vn:1,B:[222,-186+b]});
    if(o.cav)o.cav(c,b);
    const ve=o.vers||0,H=[-196+Math.sin(t*.7)*8*(1-ve)-6*ve,-286+Math.sin(t*1.050-.5)*7*(1-ve)+74*ve],L=[[-18,-186+b],[-108,-196+b],[-66,-352+b],[H[0]+18,H[1]+6]];
    membre(c,Q.patte,[38,-180+b*.4],debP([38,-180],-.03));echine(c,L,11,52,27,{v:.36,cr:1});c.save();c.translate(...bz(L,.2));c.rotate(.25);plaie(c);c.restore();
    /* collier du Lié : chaîne et anneau au cou */const q=bz(L,.52);col=[q[0]+38,q[1]+8];if(!o.sansA){for(const d of [1])chaine(c,[[q[0]-40,q[1]-8],[q[0]-26,q[1]+22],[q[0]+20,q[1]+30],[q[0]+42,q[1]+2]],8,9,.5);VH.anneau(c,q[0]-6,q[1]+40+Math.sin(t*1.050)*2,17,.1*bt)}
    const g=o.g==null?.12+.88*tic(t,7,2.500,2.800):o.g;if(o.dev)o.dev(c,b,col);/* vers : il baisse la tête vers la lanterne du Veilleur, comme s'il la reconnaissait */face(c,H,lp(-.12-.05*Math.sin(t*.7),-.46,ve)-.12*g*(1-ve),1.050,t,{g:g*(1-ve)+.04*ve,oe:o.oe})
  }else{
    /* abattu : corps couché, cou à terre, aile proche rabattue en rempart */
    c.save();c.translate(60,62);aile(c,[70,-226],{t:t*.5,a:-.35+.03*bt,k:.9,far:1,dech:1.300,vn:0,ouv:.7});echine(c,[[236,-120+b],[330,-90],[390,-66],[446,-72+4*bt]],13,34,4,{v:.2,cr:-1});membre(c,Q.patte2,[-34,-184+b*.4],[-124,-74]);pose(c,Q.corps1,0,b);pose(c,Q.cuisse,196,-112);membre(c,Q.patte,[38,-180+b*.4],[-62,-72]);c.restore();
    const H=[-236,-34+b*.3],L=[[34,-120+b],[-50,-176+b],[-130,-70],[H[0]+18,H[1]+4]];echine(c,L,11,50,26,{v:.32,cr:1});c.save();c.translate(...bz(L,.24));c.rotate(.5);plaie(c);c.restore();{const q=bz(L,.56);col=[q[0]-8,q[1]-14];chaine(c,[[q[0]-30,q[1]-38],[q[0]-12,q[1]-6],[q[0]+4,q[1]+20],[q[0]-14,q[1]+38]],8,8,.5);VH.anneau(c,q[0]-26,q[1]+42,17,.1)}
    face(c,H,.03+.01*bt,1.050,t,{g:.08+.05*bt,oe:o.oe==null?.55:o.oe});if(o.cav)o.cav(c,b);
    /* aile proche : son os reste à portée de main, cv la ramène devant celui qui s'abrite. dev reçoit le point à empoigner */const v=o.cv||0,m=(a,z)=>lp(a,z,v),A=aile(c,[176,-160+b],{t:t*.6,a:m(-2.300,-2.450)+.02*bt,k:.96,dech:1.300,vn:1,pli:m(.1,.3),dgs:[m(1.900,2.300),m(1.600,1.960),m(1.300,1.620),m(1,1.280)],dl:1.020,B:[206,-30]});if(o.dev)o.dev(c,b,A.W,col)
  }c.restore()}
/* ---------- la chute ---------- de 'vol' (X0, s .92) à 'sol' (X1, s .85), u en secondes. Il se cabre sous le coup, recule, ses pattes plient, le poitrail frappe le sol, puis le cou, puis l'aile.
   Pattes, tête et ombre sont placées dans le décor, pas dans le corps : rien ne glisse ni ne s'envole. cav(c,B,k) : cavalier, k = il s'abrite */
const kf=(u,K)=>{if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<=K[i][0]){const a=K[i-1],b=K[i],v=(u-a[0])/(b[0]-a[0]),e=b[2]==='g'?v*v:b[2]==='o'?1-(1-v)*(1-v):v*v*(3-2*v);return Array.isArray(a[1])?a[1].map((q,j)=>lp(q,b[1][j],e)):lp(a[1],b[1],e)}return K[K.length-1][1]};
const CH={cabre:.75,pose:1.5,plie:1.95,poitrail:2.55,tete:3.05,aile:3.5,fin:4.2};
function chute(c,t,u,G,o){const X0=570,X1=811,C=CH,s=kf(u,[[C.pose,.92],[C.fin,.85]]),b=Math.sin(t*1.050)*lp(4,2.5,cl(u/3)),bt=Math.sin(t*1.400),
    X=kf(u,[[0,X0],[C.cabre,622,'o'],[C.pose,700],[C.plie,742],[C.poitrail,800,'g'],[C.poitrail+.4,X1,'o']]),
    Y=G+kf(u,[[0,0],[C.cabre,-6],[C.pose,2,'g'],[C.pose+.16,9,'o'],[C.plie,5],[C.poitrail,54,'g'],[C.poitrail+.16,42,'o'],[C.poitrail+.36,48.7,'g']]),
    ro=kf(u,[[0,0],[C.cabre,.2,'o'],[C.pose,-.05,'g'],[C.plie,.02],[C.poitrail,-.07,'g'],[C.poitrail+.4,0]]),P=[196,-90],ca=Math.cos(ro),sa=Math.sin(ro),
    loc=(x,y)=>{const a=(x-X)/s-P[0],d=(y-Y)/s-P[1];return[P[0]+a*ca+d*sa,P[1]-a*sa+d*ca]};
  /* ombre : au sol, elle s'élargit quand il tombe */c.fillStyle=`rgba(5,3,10,${.55-.14*Math.sin(Math.PI*cl(u/C.pose))})`;c.beginPath();c.ellipse(X+kf(u,[[0,64],[C.fin,8.5]]),G+2.5-1.5*cl(u/C.fin),kf(u,[[0,276],[C.cabre,236],[C.pose,270],[C.fin,255]]),11,0,0,TAU);c.fill();
  c.save();c.translate(X,Y);c.scale(s,s);c.translate(...P);c.rotate(ro);c.translate(-P[0],-P[1]);
  const w=kf(u,[[0,0],[C.plie+.1,0],[C.aile,1]]),bat=kf(u,[[0,0],[.35,.34],[C.cabre,-.42,'o'],[1.15,.3],[C.pose,-.3],[C.plie,.1],[C.fin,0]]),wl=kf(u,[[C.pose+.2,0],[C.aile-.2,1]]);
  aile(c,[lp(34,70,wl),lp(-232,-226,wl)+b],{t:t*lp(1,.5,wl),a:lp(-.8+.09*bt,-.35+.03*bt,wl)+bat*(1-wl),mir:lp(-1,1,wl)||.01,k:lp(.98,.9,wl),far:1,dech:lp(1,1.300,wl),vn:wl<.5?1:0,tp:-.1*(1-wl),ouv:lp(1,.7,wl)-.35*Math.sin(Math.PI*wl)});
  /* queue : fouette en l'air au recul, retombe après le corps */{const q=kf(u,[[0,0],[C.poitrail,.15],[C.poitrail+.7,1,'g']]),f=kf(u,[[0,0],[C.cabre,-60,'o'],[C.pose,30],[C.poitrail,-80],[C.poitrail+.7,0,'g']]);echine(c,[[236,-120+b],[lp(330,330,q),lp(-70,-90,q)+f*.2],[lp(400,390,q),lp(-30,-66,q)+8*bt*(1-q)+f*.7],[lp(452,446,q)+10*bt*(1-q),lp(-120+12*Math.sin(t*1.400-1),-72+4*bt,q)+f]],13,34,4,{v:lp(.22,.2,q),cr:-1})}
  /* chevilles, dans le décor : elles battent l'air, retombent plus loin, puis glissent vers l'avant quand il s'affaisse */
  const f0=debP([-34,-184],.06),n0=debP([38,-180],-.03),yS=G-15.5,F=loc(...kf(u,[[0,[X0+.92*f0[0],G+.92*f0[1]]],[.22,[522,yS]],[C.cabre,[506,G-128],'o'],[C.cabre+.3,[540,G-116]],[C.pose-.06,[636,yS],'g'],[C.plie,[636,yS]],[C.poitrail+.1,[705.6,G-14.2]],[C.fin,[705.6,G-14.2]]])),
    N=loc(...kf(u,[[0,[X0+.92*n0[0],G+.92*n0[1]]],[.34,[592,yS]],[C.cabre+.08,[560,G-96],'o'],[C.cabre+.36,[610,G-84]],[C.pose+.06,[704,yS],'g'],[C.plie+.1,[704,yS]],[C.poitrail+.15,[758.3,G-12.5]],[C.fin,[758.3,G-12.5]]])),
    pend=kf(u,[[.2,0],[C.cabre,-.7],[C.pose,0]])-ro,q0=cl(u/.3);
  membre(c,Q.patte2,[-34,-184+b*.4],F,pend);pose(c,Q.corps1,0,b);
  /* cuisse : deux pas en arrière */{const xh=kf(u,[[0,750],[.4,750],[.8,800],[1.25,800],[C.pose+.1,890],[C.plie+.1,890],[C.poitrail+.3,X1+.85*196]]),lv=16*Math.sin(Math.PI*cl((u-.4)/.4))+16*Math.sin(Math.PI*cl((u-1.25)/.35)),h=loc(xh,G+kf(u,[[0,-64.4],[C.plie,-64.4],[C.poitrail,-46.5,'g']])-lv);pose(c,Q.cuisse,h[0],h[1]+b*.3*(1-cl(u/2)),-ro*.6)}
  const mu=(a,z)=>lp(a,z,w),da=[-.895,-.245,.305,.855],zf=[1.900,1.600,1.300,1],a1=mu(-.72+.1*Math.sin(t*1.400-.25),-2.300+.02*bt)+bat*(1-w)-.25*Math.sin(Math.PI*w),
    ailP=()=>aile(c,[mu(104,116),mu(-226,-222)+b],{t:t*mu(1,.6)+.3*(1-w),a:a1,k:mu(1,.96),dech:mu(1.200,1.300),vn:1,pli:mu(0,.1),dgs:da.map((q,i)=>mu(q+bat*1.150+.1*Math.sin(t*1.400-.25),zf[i])),dl:mu(1,1.020),B:[mu(222,146),mu(-186,-92)+b]}),dev=w>.2;
  if(!dev)ailP();
  membre(c,Q.patte,[38,-180+b*.4],N,pend*.9);
  /* cou et tête : rejetés en arrière, puis ils s'abattent en dernier */const hk=kf(u,[[C.plie,0],[C.tete,1,'g']]),H=loc(...kf(u,[[0,[X0-180.3+7*Math.sin(t*.7),G-263+6*Math.sin(t*1.050-.5)]],[.2,[404,G-250]],[C.cabre,[486,G-372],'o'],[C.pose,[494,G-262]],[C.plie,[520,G-296],'o'],[C.tete,[559.4,G-30],'g'],[C.tete+.14,[559.4,G-46],'o'],[C.tete+.32,[559.4,G-32.9],'g']])),
    L=[[lp(-18,-26,hk),lp(-186,-182,hk)+b],[lp(-108,-110,hk),lp(-196,-238,hk)+b],kf(u,[[0,[-66,-352+b]],[C.cabre,[-40,-330]],[C.pose,[-90,-350]],[C.plie,[-70,-360]],[C.tete,[-190,-132]]]),[H[0]+18,H[1]+lp(6,4,hk)]];
  echine(c,L,11,lp(52,50,hk),lp(27,26,hk),{v:lp(.36,.32,hk),cr:1});c.save();c.translate(...bz(L,lp(.2,.24,hk)));c.rotate(lp(.25,.5,hk));plaie(c);c.restore();
  const q=bz(L,lp(.52,.56,hk)),vl=[[-40,-8],[-26,22],[20,30],[42,2]],sl=[[-30,-38],[-12,-6],[4,20],[-14,38]];chaine(c,vl.map((z,i)=>[q[0]+lp(z[0],sl[i][0],hk),q[1]+lp(z[1],sl[i][1],hk)]),8,hk<.5?9:8,.5);VH.anneau(c,q[0]+lp(-6,-26,hk),q[1]+lp(40,42,hk),17,.1);
  const g=kf(u,[[0,.2],[.2,.3],[C.cabre,1,'o'],[C.pose,.7],[C.tete,.35],[C.tete+.3,.08]]);face(c,H,kf(u,[[0,-.12],[.2,-.3],[C.cabre,.42,'o'],[C.pose,-.1],[C.plie,.24],[C.tete-.1,-.34],[C.tete+.3,.03]])-ro*.5,1.050,t,{g,oe:kf(u,[[C.pose,1],[C.tete,1],[C.tete+.5,.55]])});
  if(o&&o.cav)o.cav(c,b,[q[0]+38,q[1]+8],w);if(dev)ailP();c.restore()}
function init(){Q.tete=tete();Q.mach=mach();Q.corps0=corps(0);Q.corps1=corps(1);Q.patte=patte(0);Q.patte2=patte(1);Q.cuisse=cuisse()}
return{Q,init,draw,chute,CH,aile,echine,corne,plaques,plaie,face}})();
