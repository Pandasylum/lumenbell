/* ---------- scène du menu du Chapitre II (planche docs/planches/hub-menus.html), scène commune LB.menuScene (shared/js/34-menu-scene.js) ----------
   Même composition (épaves à gauche, titre au centre, le Phare en ombre devant la lune à droite), en volume et en perspective.
   Une source froide (la lune, derrière le Phare) qui trace son chemin sur la mer ; une chaude (la lanterne) sur les planches du ponton. */
LB.menuScene('mScene',A=>{const {TAU,cl,lp,rn,mk,lg,poly,B,css,ramp,lune}=LB.vol;
const HZ=384,L=[742,222,150],PH=[812,428,.92],VPX=640;
const NU=['#0a2e38','#124650','#226a70','#4a9c97','#93d0c0','#e6fbee'],MER=['#041d28','#08303c','#114f59','#2b7d80','#74bfb2','#e2fff0'],BOIS=['#0a0d13','#141a21','#242e35','#3e4c50','#6d8580','#bfe3d2'],ROC=['#04161d','#0a2730','#143f48','#2b6467','#69a99f','#cdf3e2'];
const KB=LB.bois.de({bois:['#0a0d13','#161c23','#2a343a','#4b5b5d','#7f9a93','#cfeadb'],fer:['#0a0c11','#1a2024','#343c3f','#58625f','#8f9c94','#d4e2d6']}),B3=['#10161c','#36454a','#a9cdbf'];   /* le bois du ponton et de l'épave : le bois commun */
let ciel,mer=[],ponton,epave,phare,recif,br,cu,chaud,vx=124,VG=[];
/* bord droit du ponton : du bout (loin) au premier plan */
const FAR=412,NEAR=540,fy=y=>(y-HZ)/(NEAR-HZ),fx=(X,y)=>VPX+(X-VPX)*fy(y);   /* X donné au bas de l'image */
function planches(cb){const Y=[FAR,414.6,417.6,421,425,429.8,435.4,442,450,459.5,471,485,502,522,548];for(let j=0;j<Y.length-1;j++)cb(Y[j],Y[j+1],j)}
const bordD=y=>fx(716,y);
/* les planches du ponton, d'un bord à l'autre ; K : le bois froid, ou le même sous la lanterne */
function bordage(c,K,xa,xb){const r=rn(19);planches((ya,yb,j)=>{const pas=720,h=yb-ya;for(let X=-1700+((j*263)%pas);X<1100;X+=pas*(.75+r()*.5)){const w=pas*1.2,p=[[fx(X,ya+.4),ya+.4],[fx(X,yb-1),yb-1],[fx(X+w,yb-1),yb-1],[fx(X+w,ya+.4),ya+.4]],xm=(p[0][0]+p[3][0])/2,k=1-Math.min(1,Math.abs(xm-L[0]+40)/760),v=.22+.36*k*k+(r()-.5)*.12;if(p[3][0]<xa||p[0][0]>xb)continue;
  K.planche(c,LB.bois.pose(p),Math.max((p[3][0]-p[0][0])*.62,90),Math.max(9,h*1.25),v,j*31+(X|0)%97+200,{bom:.7});c.strokeStyle='rgba(2,6,10,.8)';c.lineWidth=.7+j*.07;c.beginPath();c.moveTo(...p[0]);c.lineTo(...p[1]);c.stroke();
  for(const u of[.03,.97])for(const z of j>5?[.3,.72]:[.5])K.clou(c,lp(p[0][0],p[3][0],u),lp(ya,yb,z),.7+j*.12,v,j*7+(u*10|0),0)}})}
function build(){const E=A.E;vx=lp(124,22,cl(E/120));mer=[];
  ciel=A.calque(c=>{const x0=-E-18,w=996+2*E;c.fillStyle=lg(c,0,0,0,HZ,[[0,'#052430'],[.4,'#0f4a54'],[.75,'#2c8080'],[1,'#7cc3b3']]);c.fillRect(x0,0,w,HZ+6);
    B(c,null,[x0,0,w,190],46,'rgba(70,150,156,.07)',41,-.05,250,14);B(c,null,[x0,160,w,220],50,'rgba(170,230,208,.075)',43,.02,220,11);
    for(let j=0;j<3;j++)B(c,null,[L[0]-420+j*60,L[1]-190,840-j*120,360],22,'rgba(200,246,226,.06)',151+j,.01,240,16);
    const r=rn(5);for(let i=0;i<120;i++){const x=x0+r()*w,y=r()*r()*250;if(Math.hypot(x-L[0],y-L[1])<L[2]*1.08)continue;c.fillStyle='rgba(226,255,242,'+(.15+r()*.55)+')';c.beginPath();c.arc(x,y,r()<.88?.65:1.1,0,TAU);c.fill()}
    lune(c,...L,['#f6fff4','#cfeedd','#8cc8b8','#3f8683'],14);
    for(const [x,y,w,h,s] of [[250,150,330,46,11],[480,262,380,44,23],[930,120,300,44,31],[120,300,360,40,7],[900,318,340,40,19]].concat(E>30?[[-E+30,210,220,40,5]]:[]))DK.banc(c,x,y,w,h*1.2,s,'#1c5f66','#8ecdbd');
    DK.crete(c,x0,960+E+18,HZ-14,34,23,['#5aa79c','#3f8a88','rgba(28,98,104,.8)','rgba(214,250,232,.6)'],1,HZ+4);c.fillStyle=lg(c,0,HZ-60,0,HZ,[[0,'rgba(150,220,200,0)'],[1,'rgba(150,220,200,.5)']]);c.fillRect(x0,HZ-60,w,66);
    /* mâts engloutis au loin */
    {const T3=['#134a52','#2a7376','#7cc0b2'],G=DK.trousse(T3);for(const [x,h,a,v] of [[238,92,-.2,1],[268,60,-.3,0],[520,74,.22,1],[560,44,.05,0]]){c.save();c.translate(x,HZ+4);c.rotate(a);for(const g of [-.34,-.26,.3,.22]){c.strokeStyle='rgba(19,74,82,.85)';c.lineWidth=.7;c.beginPath();c.moveTo(g*h,0);c.lineTo(0,-h*.97);c.stroke()}
      DK.fut(G,c,u=>[Math.sin(u*2),2-(h+2)*u],2.2,1.1,.42,h,1);DK.esquilles(c,T3,0,-h,0,1.1,h,1,5);if(v)DK.voile(c,[-h*.19,-h*.62],[h*.19,-h*.66],[.3,.2,.34,.16,.26].map(k=>k*h),T3,'214,250,232',1,h);DK.fut(G,c,u=>[lp(-h*.21,h*.21,u),-h*(.62+.04*u)],1.1,.9,.5,h+1,1);DK.fut(G,c,u=>[lp(-h*.13,h*.13,u),-h*(.84+.02*u)],.9,.7,.5,h+2,1);c.restore()}}
  {const g=c.createRadialGradient(0,0,.28,0,0,1);g.addColorStop(0,'rgba(4,34,44,.5)');g.addColorStop(1,'rgba(4,34,44,0)');c.save();c.translate(480,200);c.scale(300,170);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}   /* nuit douce derrière le titre, comme au Chapitre I */
  },{y0:0,y1:HZ+6});
  /* mer : cinq bandes en fuite ; vagues en lentilles, dos sombre, crête prise par la lune sur son chemin */
  const Y=[HZ,391,402,420,450,494,548];for(let j=0;j<6;j++){const y0=Y[j],y1=Y[j+1],z=(y0-HZ)*.16+1.7,mg=30+j*8;mer.push(Object.assign(A.calque(c=>{const r=rn(70+j),x0=-E-mg,w=960+2*(E+mg),h=y1-y0+z*3;
      const g=c.createLinearGradient(L[0]-560,0,L[0]+560,0),f=j/5;for(let i=0;i<=8;i++){const u=Math.abs(i/4-1),k=Math.pow(1-u,2);g.addColorStop(i/8,css(ramp(MER,.38-.2*f+.5*k*(1-.45*f))))}c.fillStyle=g;c.fillRect(x0,y0+(j?z:0),w,h);
      const n=Math.round(w/z*.75);for(let i=0;i<n;i++){const x=x0+r()*w,y=y0+z*.7+r()*(h-z*1.2)*.95,l=z*(3.2+r()*6),ch=L[0]+(y-HZ)*-.05,k=Math.pow(1-Math.min(1,Math.abs(x-ch)/(120+(y-HZ)*2.2)),1.4),a=z*(.32+r()*.3);
        c.fillStyle=css(ramp(MER,.08+.1*r()),.62);c.beginPath();c.moveTo(x-l,y+a*.5);c.quadraticCurveTo(x,y+a*2.4,x+l,y+a*.5);c.quadraticCurveTo(x,y-a*.4,x-l,y+a*.5);c.fill();
        c.fillStyle=css(ramp(MER,.34-.1*f+.62*k+r()*.08),.55+.45*k);c.beginPath();c.moveTo(x-l*.86,y);c.quadraticCurveTo(x-l*.1,y-a*1.7,x+l*.8,y-a*.1);c.quadraticCurveTo(x,y+a*.35,x-l*.86,y);c.fill()}
    },{m:mg,y0:y0,y1:Math.min(548,y1+z*3),k:j>3?1.25:1.5}),{z,j}))}
  /* reflets vivants du chemin de lune */
  {const r=rn(91);VG=[];for(let i=0;i<64;i++){const u=Math.pow(r(),1.5),y=HZ+2+u*150;VG.push([L[0]+(r()+r()-1)*(46+u*230),y,(3+u*24)*(.6+r()*.8),.7+u*2.4,r()*9,.8+r()*1.5])}}
  /* le Phare : ombre bordée de lune, son récif */
  {const S=A.S,x0=660,w=320,h=470,e=mk(w*S,h*S),x=e.getContext('2d');x.scale(S,S);x.translate(-x0,0);/* le Phare de pierre du chapitre, bloc par bloc, dans son ombre */x.translate(PH[0],PH[1]);x.scale(PH[2],PH[2]);DK.phare(x,{s:-1,nu:1,pal:['#051d26','#12434c','#4d948d'],rim:'#d2f7e4',jo:'#03141b',lis:'190,240,222',toit:['#041a22','#0e3a44','#3f827e'],bois:['#04141b','#0f333b','#336f6e']});x.setTransform(S,0,0,S,-x0*S,0);x.globalCompositeOperation='source-atop';
    x.fillStyle=lg(x,0,40,0,300,[[0,'rgba(5,34,44,.62)'],[1,'rgba(5,34,44,.36)']]);x.fillRect(x0,0,w,h);x.fillStyle=lg(x,0,250,0,425,[[0,'rgba(74,156,150,0)'],[1,'rgba(74,156,150,.62)']]);x.fillRect(x0,250,w,220);phare={e,x:x0,y:0,w,h}}
  recif=A.calque(c=>{const f=(c,x,y,w,h,s,g,p)=>DK.recif(c,x,y,w,h,s,[p[1],p[3],p[5]],'205,243,226',g);f(c,330,402,46,30,31,1,ROC,'#2b7d80');f(c,612,398,20,15,12,1,ROC,'#4a9c97');f(c,PH[0]-20,432,92,36,5,-1,ROC,'#2b7d80');f(c,PH[0]+66,440,64,58,8,-1,ROC,'#1c5f66');f(c,950+E*.5,446,60,128,27,-1,ROC,'#10444e');if(E>30)f(c,40-E,410,60,52,41,1,ROC,'#1c5f66')},{x0:-E-10,y0:300,y1:470});
  /* ponton : planches en travers, posées en fuite, bord droit sur l'eau, pieux */
    ponton=A.calque(c=>{const r=rn(19),x0=-E-20;c.save();const cl0=new Path2D();cl0.moveTo(x0,FAR);cl0.lineTo(bordD(FAR),FAR);cl0.lineTo(bordD(548),548);cl0.lineTo(x0,548);cl0.closePath();
    /* tranche côté eau, puis pieux derrière */
    for(const y of [FAR+3,436,476,530]){const x=bordD(y),k=fy(y),w=13*k,h=60*k;poly(c,[[x-w*.4,y],[x+w,y],[x+w,y+h*2.4],[x-w*.4,y+h*2.4]],css(ramp(BOIS,.16)));DK.fut(KB,c,u=>[x+w*.3,y+h*2.4*u],w*.7,w*.7,.3,y,1,{noeud:1})}
    poly(c,[[bordD(FAR),FAR],[bordD(548),548],[bordD(548)+4,566],[bordD(FAR)+1,FAR+5]],css(ramp(BOIS,.42)));
    c.clip(cl0);c.fillStyle=css(BOIS[0]);c.fillRect(x0,FAR,900,140);
    bordage(c,KB,x0,1000);
    c.fillStyle=lg(c,0,470,0,548,[[0,'rgba(3,9,14,0)'],[1,'rgba(3,9,14,.72)']]);c.fillRect(x0,460,900,90);
    /* flaques de lune sur les planches mouillées */
    for(const [x,y,w] of [[470,428,46],[560,452,54],[330,470,70],[600,506,70]]){c.fillStyle='rgba(116,191,178,.3)';c.beginPath();c.ellipse(x,y,w,w*.07,0,0,TAU);c.fill();c.fillStyle='rgba(222,255,240,.42)';c.beginPath();c.ellipse(x+w*.24,y-w*.012,w*.5,w*.026,0,0,TAU);c.fill()}
    c.restore();
    /* bittes d'amarrage au bord, cordage */
    const bit=(y)=>{const k=fy(y),x=bordD(y)-14*k,w=11*k,h=46*k;c.fillStyle='rgba(2,6,10,.55)';c.beginPath();c.ellipse(x-w*.9,y+1,w*2.1,w*.36,0,0,TAU);c.fill();DK.fut(KB,c,u=>[x,y-h*u],w,w*.94,.34,y,1,{noeud:1});c.save();c.beginPath();c.ellipse(x,y-h,w,w*.34,0,0,TAU);c.clip();KB.bout(c,LB.bois.pose([[x-w,y-h-w*.4],[x-w,y-h+w*.4],[x+w,y-h+w*.4],[x+w,y-h-w*.4]]),.6,y);c.restore();for(let i=0;i<4;i++){const Y=y-h*.62+i*3.6*k,A=[];for(let q=0;q<=10;q++){const g=Math.PI*q/10;A.push([x-Math.cos(g)*w*1.14,Y+Math.sin(g)*w*.3])}DK.objets().corde(c,A,3.9*k,.5,i+y)}return[x,y-h*.52]};
    const p=[424,452,506].map(bit);for(let i=0;i<2;i++){const a=p[i],b=p[i+1],Q=DK.q2(a,[(a[0]+b[0])/2-6,(a[1]+b[1])/2+26+i*22],b),A=[];for(let q=0;q<=16;q++)A.push(Q(q/16));DK.objets().corde(c,A,2.4+i*1.6,.52,i+3)}
  },{x0:-E-20,x1:800,y0:360,y1:548});
  /* épave : couples de coque en volume, du plus loin au plus près, algues */
  const couple=(c,P,w0,w1,s,v)=>{const N=16,bz=(k,u)=>{const q=1-u;return q*q*q*P[0][k]+3*q*q*u*P[1][k]+3*q*u*u*P[2][k]+u*u*u*P[3][k]},G=[],D=[];for(let i=0;i<=N;i++){const u=i/N,x=bz(0,u),y=bz(1,u),w=lp(w0,w1,u)*(1+.06*Math.sin(i*2.7+s));G.push([x-w,y]);D.push([x+w,y])}
    const sur=(f0,f1)=>(u,z)=>{const q=u*N,k=Math.min(N-1,q|0),e=q-k,g=lp(G[k][0],G[k+1][0],e),d=lp(D[k][0],D[k+1][0],e);return[lp(g,d,lp(f0,f1,z)),lp(G[k][1],G[k+1][1],e)]},l=G[0][1]-G[N][1],an=Math.atan2(G[N][0]-G[N-2][0],G[N-2][1]-G[N][1]);
    /* deux faces : l'une dans la nuit, l'autre tournée vers la lune ; chevilles, bout rompu */DK.esquilles(c,B3,(G[N][0]+D[N][0])/2,G[N][1]+1.5,an,w1*.9,s,1,w1*3.4);
    KB.planche(c,sur(0,.68),l,w0*1.5,v+.02,s*3,{net:1,noeud:2,bom:.7,cl:(u,z)=>.08*z});KB.planche(c,sur(.66,1),l,w0*.8,v+.3,s*3+1,{net:1,noeud:0,bom:.6});
    for(let i=1;i<N;i+=3)for(const g of [.2,.5])KB.clou(c,lp(G[i][0],D[i][0],g),G[i][1]+(g>.3?6:0),w0*.12,v+.14,s+i,0);
    c.strokeStyle=css(ramp(BOIS,.98),.55);c.lineWidth=1;for(let i=0;i<N;i++)if((i*5+s)%7>1){c.beginPath();c.moveTo(...D[i]);c.lineTo(...D[i+1]);c.stroke()}};
  epave=A.calque(c=>{const o=-E*.86;c.save();c.translate(o,0);couple(c,[[168,424],[180,380],[176,330],[150,296]],7,4,3,.24);couple(c,[[120,430],[138,360],[130,270],[92,206]],11,6,5,.18);couple(c,[[60,440],[84,340],[72,220],[14,128]],16,9,8,.13);
      KB.planche(c,LB.bois.pose([[-40,403],[-40,417],[194,419],[196,411]]),240,14,.2,71,{noeud:1});KB.planche(c,LB.bois.pose([[-40,400.5],[-40,404],[196,412],[196,409.5]]),240,7,.5,72,{net:1,noeud:0});c.restore();
      const d=E*.9;couple(c,[[950+d,560],[912+d,440],[918+d,320],[966+d,236]],15,8,11,.14)},{x0:-E-20,x1:960+E+20,y0:110,y1:548,k:1.25});
  /* lanterne : planches éclairées en trois tons */
  {const x=vx+54,R=240,KC=LB.bois.de({bois:['#1c100c','#5a3820','#94622f','#c28844','#eebb74','#ffe6b0'],fer:['#130c0b','#33211a','#66442c','#a27248','#dcac74','#ffe6b6']});chaud=A.calque(c=>{bordage(c,KC,x-R-20,x+R+30);c.globalCompositeOperation='destination-in';c.save();c.translate(x-8,446);c.scale(R,84);const g=c.createRadialGradient(0,0,0,0,0,1);for(const [u,a] of [[0,1],[.35,.92],[.62,.6],[.84,.2],[1,0]])g.addColorStop(u,'rgba(0,0,0,'+a+')');c.fillStyle=g;c.fillRect(-9,-9,18,18);c.restore()},{x0:x-R-20,x1:x+R+30,y0:FAR,y1:540,k:1.25})}
  br=A.brume('176,232,212',3,420,60,14,.3);
  cu=[3,8].map(s=>A.calque(q=>{LB.vol.nues(q,46,34,248,46,s,'74,148,144','25,87,95',1,1)},{x0:0,x1:340,y0:0,y1:90}))}
/* lumière volée du beffroi : elle bat au rythme des yeux ; faisceau en deux aplats qui balaie la mer, filaments effilés */
function volee(c,t,e,R){const x=PH[0],y=192*0+PH[1]-292*PH[2]+34*0,k=.2+.8*e;
  const a=R?.2:.62*Math.sin(t*.16)-.1,bx=x-150+a*300,by=470;if(e>.02){const g=(w,al)=>{c.fillStyle=lg(c,x,y,bx,by,[[0,'rgba(210,250,240,'+al*e+')'],[.75,'rgba(170,236,222,'+al*.45*e+')'],[1,'rgba(170,236,222,0)']]);c.beginPath();c.moveTo(x-3,y);c.lineTo(bx-w,by);c.lineTo(bx+w,by);c.lineTo(x+3,y);c.closePath();c.fill()};g(92,.2);g(46,.26)}
  /* filaments : ils pendent du beffroi et ondulent, un indice de ce qui dort dessous */
  for(let i=0;i<6;i++){const s=i%2?1:-1,q=1+(i>>1),x0=x+s*(20+q*4),l=70+q*34,N=12;c.beginPath();const P=[];for(let j=0;j<=N;j++){const u=j/N,w=Math.sin(t*(.7+q*.12)-u*3.4+i*1.7)*(3+u*13);P.push([x0+s*(34*Math.sin(u*2.2)*(.6+q*.25))+w*(R?.3:1),y+18-24*Math.sin(Math.min(1,u*3)*Math.PI)*.7+u*l])}
    for(let j=0;j<=N;j++)c.lineTo(P[j][0]-1.9*(1-j/N)-.2,P[j][1]);for(let j=N;j>=0;j--)c.lineTo(P[j][0]+1.9*(1-j/N)+.2,P[j][1]);c.closePath();c.fillStyle='rgba(170,240,232,'+(.2+.5*e)*(1-q*.14)+')';c.fill();const h=P[N];c.fillStyle='rgba(226,255,248,'+(.25+.65*e)+')';c.beginPath();c.arc(h[0],h[1],1.7,0,TAU);c.fill()}
  LB.da.glow(c,x,y,56,'150,236,236',.5*k);for(const [q,col] of [[12,'rgba(70,176,186,'+.7*k+')'],[8.4,'rgba(150,236,232,'+.9*k+')'],[4.6,'rgba(246,255,250,'+k+')']]){c.fillStyle=col;c.beginPath();c.ellipse(x,y,q*(.62+.38*e)*1.25,q*(.62+.38*e),0,0,TAU);c.fill()}
  return[bx,e]}
function draw(c,t,R){const E=A.E,o=R?0:Math.sin(t*.13)*5,e=R?1:A.oeil(t+1.5),p=A.pose;
  p(ciel,o*.12);[[70,300,4,0],[176,250,2.8,1]].forEach(([y,w,v,k],i)=>{const sp=960+2*E+w*1.4,x=-E+sp-((i*sp*.5+sp*.75+t*v)%sp)-w*1.15;c.drawImage(cu[k].e,x,y-30,w,w*90/340)});
  p(mer[0]);p(mer[1],R?0:Math.sin(t*.31)*5);
  c.save();c.translate(o*.3,0);p(phare);volee(c,t,e,R);c.restore();A.file(br,t,372,7,3,.5,11);p(mer[2],R?0:Math.sin(t*.27+1)*8+o*.3,R?0:Math.sin(t*.7)*.5);p(recif,o*.34);
  /* écume au pied des récifs */
  for(const [x,y,w] of [[PH[0]-6,433,96],[PH[0]+72,437,52],[936+E*.5,441,96],[612,409,26],[330,405,54]])for(let i=0;i<3;i++){const u=R?.4:((t*.22+i/3+x*.01)%1),a=Math.sin(u*Math.PI);c.strokeStyle='rgba(222,255,242,'+.6*a+')';c.lineWidth=1.5*(1-u*.5);c.beginPath();c.ellipse(x+o*.34,y-1+u*2,w*(.72+.36*u),2.2+u*5,0,.15,Math.PI-.15);c.stroke()}
  for(let j=3;j<6;j++)p(mer[j],R?0:Math.sin(t*(.25+j*.03)+j*1.9)*(6+j*3)+o*(.2+j*.12),R?0:Math.sin(t*(.8-j*.05)+j)*(.4+j*.35));
  for(const [x,y,l,h,ph,f] of VG){const a=R?.6:Math.sin(t*f+ph);if(a<=0)continue;c.fillStyle='rgba(236,255,244,'+.85*a+')';const X=x+o*.4+(R?0:Math.sin(t*.6+ph)*4),w=l*(.4+.6*a);c.beginPath();c.moveTo(X-w,y);c.quadraticCurveTo(X,y-h*1.1,X+w,y);c.quadraticCurveTo(X,y+h*.7,X-w,y);c.fill()}
  A.file(br,t,392,-10,3,.36,23);
  c.save();c.translate(o*.8,0);p(ponton);p(epave);c.globalAlpha=R?1:.93+.07*Math.sin(t*5.1)*Math.sin(t*3.3+1);p(chaud);c.globalAlpha=1;
  c.fillStyle='rgba(2,8,14,.5)';c.beginPath();c.moveTo(vx-24,GY);c.quadraticCurveTo(vx,GY-5,vx+22,GY);c.lineTo(vx-24,GY+34);c.lineTo(vx-104,GY+34);c.closePath();c.fill();c.beginPath();c.ellipse(vx-2,GY+1,32,4.6,0,0,TAU);c.fill();
  LB.drawWatcher(c,vx,GY,'idle',t,{glow:.45,breath:!R});c.restore();
  A.file(br,t,430,15,2,.26,37)}
const libere=()=>{ciel=ponton=epave=phare=recif=br=cu=chaud=null;mer=[]};
return{build,libere,draw}});
