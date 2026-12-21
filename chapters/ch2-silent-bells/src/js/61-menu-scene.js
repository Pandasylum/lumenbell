/* ---------- scène du menu du Chapitre II (planche docs/planches/hub-menus.html), scène commune LB.menuScene (shared/js/34-menu-scene.js) ----------
   Même composition (épaves à gauche, titre au centre, le Phare en ombre devant la lune à droite), en volume et en perspective.
   Une source froide (la lune, derrière le Phare) qui trace son chemin sur la mer ; une chaude (la lanterne) sur les planches du ponton. */
LB.menuScene('mScene',A=>{const {TAU,cl,ez,lp,rn,mk,lg,poly,B,mx,css,ramp,teinte,nuee,crete,lune,piton}=LB.vol;
const HZ=384,L=[742,222,150],PH=[812,428,.92],VPX=640;
const NU=['#0a2e38','#124650','#226a70','#4a9c97','#93d0c0','#e6fbee'],MER=['#041d28','#08303c','#114f59','#2b7d80','#74bfb2','#e2fff0'],BOIS=['#0a0d13','#141a21','#242e35','#3e4c50','#6d8580','#bfe3d2'],ROC=['#04161d','#0a2730','#143f48','#2b6467','#69a99f','#cdf3e2'];
let ciel,mer=[],ponton,epave,phare,recif,br,cu,chaud,vx=124,VG=[];
const PX1=u=>lp(585,742,u);                                       /* bord droit du ponton : du bout (loin) au premier plan */
const FAR=412,NEAR=540,fy=y=>(y-HZ)/(NEAR-HZ),fx=(X,y)=>VPX+(X-VPX)*fy(y);   /* X donné au bas de l'image */
function planches(cb){const Y=[FAR,414.6,417.6,421,425,429.8,435.4,442,450,459.5,471,485,502,522,548];for(let j=0;j<Y.length-1;j++)cb(Y[j],Y[j+1],j)}
const bordD=y=>fx(716,y),bordG=-400;
function build(){const E=A.E;vx=lp(124,22,cl(E/120));mer=[];
  ciel=A.calque(c=>{const x0=-E-18,w=996+2*E;c.fillStyle=lg(c,0,0,0,HZ,[[0,'#052430'],[.4,'#0f4a54'],[.75,'#2c8080'],[1,'#7cc3b3']]);c.fillRect(x0,0,w,HZ+6);
    B(c,null,[x0,0,w,190],46,'rgba(70,150,156,.07)',41,-.05,250,14);B(c,null,[x0,160,w,220],50,'rgba(170,230,208,.075)',43,.02,220,11);
    for(let j=0;j<3;j++)B(c,null,[L[0]-420+j*60,L[1]-190,840-j*120,360],22,'rgba(200,246,226,.06)',151+j,.01,240,16);
    const r=rn(5);for(let i=0;i<120;i++){const x=x0+r()*w,y=r()*r()*250;if(Math.hypot(x-L[0],y-L[1])<L[2]*1.08)continue;c.fillStyle='rgba(226,255,242,'+(.15+r()*.55)+')';c.beginPath();c.arc(x,y,r()<.88?.65:1.1,0,TAU);c.fill()}
    lune(c,...L,['#f6fff4','#cfeedd','#8cc8b8','#3f8683'],14);
    const bk=(x,y,w,h,s)=>LB.da.banc(c,x,y,w,h,s,'#1c5f66','#8ecdbd','rgba(8,48,58,.55)',L);bk(250,150,330,46,11);bk(480,262,380,44,23);bk(930,120,300,44,31);bk(120,300,360,40,7);bk(900,318,340,40,19);if(E>30)bk(-E+30,210,220,40,5);
    crete(c,x0,960+E+18,HZ-16,40,23,teinte(NU,'#5aa79c',.3),L[0],HZ+4);c.fillStyle=lg(c,0,HZ-60,0,HZ,[[0,'rgba(150,220,200,0)'],[1,'rgba(150,220,200,.5)']]);c.fillRect(x0,HZ-60,w,66);
    /* mâts engloutis au loin */
    c.strokeStyle='#1b5a60';c.lineCap='round';for(const [x,h,a,v] of [[238,92,-.2,1],[268,60,-.3,0],[520,74,.22,1],[560,44,.05,0]]){c.save();c.translate(x,HZ+4);c.rotate(a);c.lineWidth=2.6;c.beginPath();c.moveTo(0,0);c.lineTo(0,-h);c.stroke();c.lineWidth=1.5;c.beginPath();c.moveTo(-h*.2,-h*.62);c.lineTo(h*.2,-h*.66);c.moveTo(-h*.13,-h*.84);c.lineTo(h*.13,-h*.86);c.stroke();c.lineWidth=.6;c.beginPath();c.moveTo(0,-h);c.lineTo(-h*.3,0);c.moveTo(0,-h);c.lineTo(h*.3,0);c.stroke();if(v){c.fillStyle='rgba(22,78,82,.9)';c.fill(new Path2D('M1 '+-h*.82+'Q'+h*.2+' '+-h*.74+' '+h*.13+' '+-h*.58+'L'+h*.05+' '+-h*.62+'L1 '+-h*.52+'Z'))}c.restore()}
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
  {const S=A.S,x0=660,w=320,h=470,e=mk(w*S,h*S),x=e.getContext('2d');x.scale(S,S);x.translate(-x0,0);x.drawImage(DA3().phare(PH[0],PH[1],PH[2],{}),0,0,W,H);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#000';x.fillRect(0,0,w*S,h*S);
    const o=A.lisere(e,'#0b323d','#d2f7e4',-2.2*S,-.7*S,.95),q=o.getContext('2d');q.setTransform(S,0,0,S,-x0*S,0);q.globalCompositeOperation='source-atop';
    /* le fût tourne : ombre au milieu, clarté rasante sur les deux bords */
    q.fillStyle=lg(q,PH[0]-66,0,PH[0]+66,0,[[0,'rgba(126,206,190,.42)'],[.2,'rgba(60,140,140,.2)'],[.5,'rgba(2,18,26,.42)'],[.82,'rgba(2,18,26,.3)'],[1,'rgba(96,176,168,.3)']]);q.fillRect(x0,150,w,320);
    const r=rn(12);for(let y=212,j=0;y<430;y+=13,j++)for(let i=0;i<9;i++){const a=-1.5+(i+(j%2)*.5)*.36,hw=lp(42,66,(y-198)/230);q.fillStyle=r()<.5?'rgba(150,220,204,'+(.05+r()*.09)+')':'rgba(0,12,18,'+(.06+r()*.14)+')';const X=PH[0]+Math.sin(a)*hw,X2=PH[0]+Math.sin(a+.32)*hw,s=(y-300)*.05;poly(q,[[X,y+Math.cos(a)*s],[X2,y+Math.cos(a+.32)*s],[X2,y+11.5+Math.cos(a+.32)*s],[X,y+11.5+Math.cos(a)*s]],q.fillStyle)}
    q.fillStyle=lg(q,0,250,0,425,[[0,'rgba(74,156,150,0)'],[1,'rgba(74,156,150,.78)']]);q.fillRect(x0,250,w,220);phare={e:o,x:x0,y:0,w,h}}
  recif=A.calque(c=>{const f=LB.vol.recif;f(c,330,402,46,30,31,1,ROC,'#2b7d80');f(c,612,398,20,15,12,1,ROC,'#4a9c97');f(c,PH[0]-20,432,92,36,5,-1,ROC,'#2b7d80');f(c,PH[0]+66,440,64,58,8,-1,ROC,'#1c5f66');f(c,950+E*.5,446,60,128,27,-1,ROC,'#10444e');if(E>30)f(c,40-E,410,60,52,41,1,ROC,'#1c5f66')},{x0:-E-10,y0:300,y1:470});
  /* ponton : planches en travers, posées en fuite, bord droit sur l'eau, pieux */
  const bois=(c,p,v,r)=>{poly(c,p,css(ramp(BOIS,v)))};
  ponton=A.calque(c=>{const r=rn(19),x0=-E-20;c.save();const cl0=new Path2D();cl0.moveTo(x0,FAR);cl0.lineTo(bordD(FAR),FAR);cl0.lineTo(bordD(548),548);cl0.lineTo(x0,548);cl0.closePath();
    /* tranche côté eau, puis pieux derrière */
    for(const y of [FAR+3,436,476,530]){const x=bordD(y),k=fy(y),w=13*k,h=60*k;poly(c,[[x-w*.4,y],[x+w,y],[x+w,y+h*2.4],[x-w*.4,y+h*2.4]],css(ramp(BOIS,.16)));poly(c,[[x+w*.55,y],[x+w,y],[x+w,y+h*2.4],[x+w*.55,y+h*2.4]],css(ramp(BOIS,.5)))}
    poly(c,[[bordD(FAR),FAR],[bordD(548),548],[bordD(548)+4,566],[bordD(FAR)+1,FAR+5]],css(ramp(BOIS,.42)));
    c.clip(cl0);c.fillStyle=css(BOIS[0]);c.fillRect(x0,FAR,900,140);
    planches((ya,yb,j)=>{const pas=720;for(let X=-1700+((j*263)%pas);X<1100;X+=pas*(.75+r()*.5)){const w=pas*1.2,p=[[fx(X,ya+.4),ya+.4],[fx(X+w,ya+.4),ya+.4],[fx(X+w,yb-1),yb-1],[fx(X,yb-1),yb-1]],xm=(p[0][0]+p[1][0])/2,k=1-Math.min(1,Math.abs(xm-L[0]+40)/760),v=.22+.36*k*k+(r()-.5)*.12;bois(c,p,v,r);
        const P=new Path2D();p.forEach((q,i)=>i?P.lineTo(...q):P.moveTo(...q));P.closePath();const h=yb-ya;B(c,P,[Math.max(x0,p[0][0]),ya,Math.min(1000,p[1][0]-p[0][0]),h],7+j,css(ramp(BOIS,v+.2),.3),j*31+(X|0)%97+200,0,60+j*10,Math.max(.7,h*.1));B(c,P,[Math.max(x0,p[0][0]),ya,Math.min(1000,p[1][0]-p[0][0]),h],6+j,css(ramp(BOIS,0),.34),j*37+(X|0)%89+300,0,60+j*10,Math.max(.7,h*.1));
        c.strokeStyle=css(ramp(BOIS,v+.34),.85);c.lineWidth=.7+j*.07;c.beginPath();c.moveTo(p[0][0],ya+.6);c.lineTo(p[1][0],ya+.6);c.stroke();c.strokeStyle='rgba(2,6,10,.8)';c.beginPath();c.moveTo(...p[0]);c.lineTo(...p[3]);c.stroke();
        for(const u of[.04,.96]){const nx=lp(p[0][0],p[1][0],u),ny=lp(ya,yb,.5);c.fillStyle='rgba(2,6,10,.8)';c.beginPath();c.ellipse(nx,ny,1+j*.12,.6+j*.08,0,0,TAU);c.fill()}}});
    c.fillStyle=lg(c,0,470,0,548,[[0,'rgba(3,9,14,0)'],[1,'rgba(3,9,14,.72)']]);c.fillRect(x0,460,900,90);
    /* flaques de lune sur les planches mouillées */
    for(const [x,y,w] of [[470,428,46],[560,452,54],[330,470,70],[600,506,70]]){c.fillStyle='rgba(116,191,178,.3)';c.beginPath();c.ellipse(x,y,w,w*.07,0,0,TAU);c.fill();c.fillStyle='rgba(222,255,240,.42)';c.beginPath();c.ellipse(x+w*.24,y-w*.012,w*.5,w*.026,0,0,TAU);c.fill()}
    c.restore();
    /* bittes d'amarrage au bord, cordage */
    const bit=(y)=>{const k=fy(y),x=bordD(y)-14*k,w=11*k,h=46*k;c.fillStyle='rgba(2,6,10,.55)';c.beginPath();c.ellipse(x-w*.9,y+1,w*2.1,w*.36,0,0,TAU);c.fill();c.fillStyle=lg(c,x-w,0,x+w,0,[[0,css(BOIS[0])],[.55,css(BOIS[2])],[.8,css(BOIS[3])],[1,css(BOIS[4])]]);c.fillRect(x-w,y-h,w*2,h);c.fillStyle=css(BOIS[4]);c.beginPath();c.ellipse(x,y-h,w,w*.32,0,0,TAU);c.fill();c.fillStyle=css(BOIS[2]);c.beginPath();c.ellipse(x-w*.1,y-h,w*.6,w*.18,0,0,TAU);c.fill();c.fillStyle='#6a5a40';for(let i=0;i<3;i++)c.fillRect(x-w*1.12,y-h*.62+i*4.2*k,w*2.24,3*k);c.fillStyle='rgba(216,236,200,.5)';c.fillRect(x+w*.5,y-h*.62,w*.6,11*k);return[x,y-h*.52]};
    const p=[424,452,506].map(bit);c.lineCap='round';for(let i=0;i<2;i++){const a=p[i],b=p[i+1],sag=26+i*22;for(const [w,col] of [[4.2+i*1.6,'#12181a'],[2.6+i,'#5c5240'],[1,'rgba(206,232,206,.6)']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2-6,(a[1]+b[1])/2+sag,b[0],b[1]-(w<2?1:0));c.stroke()}}
  },{x0:-E-20,x1:800,y0:360,y1:548});
  /* épave : couples de coque en volume, du plus loin au plus près, algues */
  const couple=(c,P,w0,w1,s,v)=>{const N=16,bz=(k,u)=>{const q=1-u;return q*q*q*P[0][k]+3*q*q*u*P[1][k]+3*q*u*u*P[2][k]+u*u*u*P[3][k]},G=[],D=[];for(let i=0;i<=N;i++){const u=i/N,x=bz(0,u),y=bz(1,u),w=lp(w0,w1,u)*(1+.06*Math.sin(i*2.7+s));G.push([x-w,y]);D.push([x+w,y])}
    const S=new Path2D();G.forEach((p,i)=>i?S.lineTo(...p):S.moveTo(...p));const t=D[N],g=G[N];S.lineTo(lp(g[0],t[0],.3),g[1]-w1*1.1);S.lineTo(lp(g[0],t[0],.55),g[1]-w1*.2);S.lineTo(lp(g[0],t[0],.8),g[1]-w1*1.5);for(let i=N;i>=0;i--)S.lineTo(...D[i]);S.closePath();c.fillStyle=css(ramp(BOIS,v));c.fill(S);c.save();c.clip(S);
    /* flanc droit, tourné vers la lune */
    const F=new Path2D();D.forEach((p,i)=>i?F.lineTo(p[0]+2,p[1]):F.moveTo(p[0]+2,p[1]));for(let i=N;i>=0;i--)F.lineTo(lp(G[i][0],D[i][0],.62),D[i][1]);F.closePath();c.fillStyle=css(ramp(BOIS,v+.24));c.fill(F);
    for(let j=0;j<7;j++){const u0=.12+j*.12;c.strokeStyle=css(ramp(BOIS,j%2?v+.2:v-.12),.5);c.lineWidth=w0*.09;c.beginPath();for(let i=0;i<=N;i++){const x=lp(G[i][0],D[i][0],u0+.03*Math.sin(i+j));i?c.lineTo(x,G[i][1]):c.moveTo(x,G[i][1])}c.stroke()}
    for(let i=2;i<N;i+=4){c.fillStyle='rgba(2,6,10,.7)';c.beginPath();c.arc(lp(G[i][0],D[i][0],.35),G[i][1],w0*.1,0,TAU);c.fill()}c.restore();
    c.strokeStyle=css(ramp(BOIS,.98),.8);c.lineWidth=1.3;c.beginPath();D.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
  epave=A.calque(c=>{const o=-E*.86;c.save();c.translate(o,0);couple(c,[[168,424],[180,380],[176,330],[150,296]],7,4,3,.24);couple(c,[[120,430],[138,360],[130,270],[92,206]],11,6,5,.18);couple(c,[[60,440],[84,340],[72,220],[14,128]],16,9,8,.13);
      poly(c,[[-40,402],[196,410],[194,418],[-40,416]],css(BOIS[1]));poly(c,[[-40,402],[196,410],[196,412],[-40,404.5]],css(BOIS[4],.7));c.restore();
      const d=E*.9;couple(c,[[950+d,560],[912+d,440],[918+d,320],[966+d,236]],15,8,11,.14)},{x0:-E-20,x1:960+E+20,y0:110,y1:548,k:1.25});
  /* lanterne : planches éclairées en trois tons */
  {const x=vx+54,R=205,C=['rgba(255,206,126,.5)','rgba(242,172,104,.3)','rgba(206,140,92,.16)'];chaud=A.calque(c=>{planches((ya,yb,j)=>{const w=64+j*9;for(let X=x-R-((j*37)%60);X<x+R;X+=w){const o=(yb-ya)*.4*((X-VPX)/300),p=[[X,ya+1],[X+w-1,ya+1],[X+w-1+o*.4,yb-1],[X+o*.4,yb-1]],d=Math.hypot((X+w/2-x)/R,((ya+yb)/2-440)/74);if(d<.96)poly(c,p,d<.36?C[0]:d<.66?C[1]:C[2])}})},{x0:x-R-20,x1:x+R+30,y0:FAR,y1:540,k:1})}
  br=A.brume('176,232,212',3,420,60,14,.3);
  cu=[3,8].map(s=>A.calque(q=>{LB.da.cumulus(q,170,76,290,64,s,'#19575f','#8ccbbb','rgba(6,40,50,.4)',[400,-60]);q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,40,0,76,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,40,340,80)},{x0:0,x1:340,y0:0,y1:90}))}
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
