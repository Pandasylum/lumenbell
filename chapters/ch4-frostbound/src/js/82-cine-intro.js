/* ---------- FI : les cinq plans de l'intro (planche docs/planches/c4-films.html, bouton Après) ----------
   Un plan : (p, t, lt, st, c) => dessin ; p avancement, t temps du film, lt temps du plan. Tous les temps et les cadrages sont dans CT4. */
const FI=(()=>{
const {R,T,TAU,cl,ez,lp,rn,lg,poly,css,ramp,lisse,ligne,brise,forme,neige,cristal}=K4,{E,Q,piece,lampe4,kM,sg,PT,EN,ecrit,dehors,vig4,VG,planTour,pontVers,B4,D,cadre,rafale,coupe,bosse4}=CI,{PUP5,RX5,bureau5,derriere5,registre5,page5,tab5,TFOND,pose5,papier5,lignes5,PL5,PF5,LAN5,table5,lampe5,pan}=M4;
/* ---------- intro 1 : la route ; une lettre arrive, la neige la prend ; puis le pont, puis la tour ---------- */
const lettre=(c,x,y,a,s)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.fillStyle='rgba(8,26,66,.4)';c.fillRect(-14,7.4,30,4);poly(c,[[-15,-10],[15,-10],[15,9],[-15,9]],PT(.95));poly(c,[[-15,9],[15,9],[3,-1],[-3,-1]],PT(.72));poly(c,[[-15,-10],[15,-10],[2,2],[-2,2]],PT(.99));brise(c,[[-15,-10],[0,2],[15,-10]],PT(.44),1.1);c.fillStyle=EN(.2);c.beginPath();c.arc(0,1.4,3.6,0,TAU);c.fill();c.fillStyle=EN(.75);c.beginPath();c.arc(-.8,.6,1.4,0,TAU);c.fill();c.restore()};
/* congère qui monte contre une borne : dos clair, creux d'ombre */
const congere=(c,x,y,w,h,k)=>{if(k<=.01)return;const H=h*k,W=w*(.72+.28*k),D0=[[x-W*1.5,y+4],[x-W*.95,y-H*.22],[x-W*.4,y-H*.78],[x+W*.05,y-H],[x+W*.42,y-H*.86],[x+W*.7,y-H*.42],[x+W*1.25,y-H*.06],[x+W*1.9,y+5]],P=()=>{c.beginPath();c.moveTo(...D0[0]);for(let i=1;i<7;i++){const q=D0[i],n=D0[i+1];c.quadraticCurveTo(q[0],q[1],(q[0]+n[0])/2,(q[1]+n[1])/2)}c.lineTo(...D0[7]);c.quadraticCurveTo(x,y+6+H*.16,...D0[0])};
  P();c.fillStyle=lg(c,x-W,y,x+W,y-H*.6,[[0,T('neige',.62)],[.4,T('neige',.88)],[.68,T('neige',.7)],[1,T('neige',.54)]]);c.fill();c.save();P();c.clip();c.fillStyle=T('neige',.5,.34);c.beginPath();c.moveTo(x+W*.3,y-H*1.1);c.quadraticCurveTo(x+W*.62,y-H*.5,x+W*.34,y+8);c.lineTo(x+W*2,y+8);c.lineTo(x+W*1.4,y-H);c.fill();c.fillStyle=T('neige',.72,.5);c.beginPath();c.moveTo(x-W*1.6,y+7);c.quadraticCurveTo(x-W*.3,y-H*.1,x+W*.5,y+7);c.fill();c.restore();c.beginPath();c.moveTo(x-W*.7,y-H*.5);c.quadraticCurveTo(x-W*.2,y-H*1.02,x+W*.3,y-H*.92);c.strokeStyle=T('neige',1,.4);c.lineWidth=1.4;c.stroke();
  /* le pied se fond dans l'ombre, le vent strie le dos */c.save();P();c.clip();c.fillStyle=lg(c,0,y-H*.5,0,y+5,[[0,'rgba(40,86,140,0)'],[1,'rgba(40,86,140,.2)']]);c.fillRect(x-W*2,y-H,W*4,H+10);for(let i=0;i<7;i++){const h=P1D.HS(i,x|0),X=x-W*1.1+i*W*.34,Y=y-H*(.2+.6*h)*Math.max(.1,1-Math.abs(X-x)/W/1.3),l=W*(.16+.2*h);c.fillStyle=i%2?T('neige',1,.34):'rgba(54,104,158,.26)';c.beginPath();c.moveTo(X-l,Y+1.4);c.quadraticCurveTo(X-l*.1,Y-H*.05,X+l,Y);c.quadraticCurveTo(X,Y+H*.035,X-l,Y+1.4);c.fill()}c.restore()};
const i1=(p,t,lt,st,c)=>{const A=CT4.i1;c.save();cadre(c,A.cam,lt);planTour(c,t,0);
  const k=es(avancee(lt,...A.amas)),g=es(avancee(lt,...A.prise)),tr=lt>A.pose&&lt<A.pose+1.35?Math.sin(lt*31)*.05*(1-avancee(lt,A.pose+.05,1.3)):0;
  /* les bornes, de loin en près : la neige monte, les dernières ne dépassent plus */
  congere(c,166,361,17,16,k);congere(c,152,409,18,24,k);congere(c,101,393,30,25,k*.95);
  if(lt<A.sous)lettre(c,A.lettre.x(lt),A.lettre.y(lt),A.lettre.a(lt)+tr,.92);
  congere(c,105,460,29,44,Math.max(k*.4,g));congere(c,14,434,46,38,k*.9);congere(c,28,516,58,52,k*.8);
  G4.paquets(c,122,436,lt-A.pose+.01,30,71);
  rafale(c,t,.9*(1-avancee(lt,...A.vent))+.25,340,170,91);G4.neigeAir(c,t*1.1,0);c.restore();vig4(c)};
/* petite plume des novices, tenue par la main qui écrit */
const plumette=(c,x,y,a,s)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);brise(c,[[0,0],[0,-12]],PT(.5),1.3);c.fillStyle=PT(.62);c.fill(new Path2D('M0 -8Q-7 -20 1 -40Q3 -22 0 -8Z'));c.fillStyle=PT(.98);c.fill(new Path2D('M0 -8Q7 -20 1 -40Q-1 -22 0 -8Z'));c.restore()};
/* ---------- intro 2 : le registre d'abord, puis ceux qui le veillent ; l'un relève la tête, l'autre s'endort et sursaute ---------- */
const i2=(p,t,lt,st,c)=>{const A=CT4.i2,LU=P1D.LU,l0=LU[0];c.save();cadre(c,A.cam,lt);P3.SALLE.fond(c,t,{vx:-3e3,lan:0});c.drawImage(Q.reg,RX5-106,432-192,230,210);page5(c,t,lt);LU[0]=480;
  PUP5.forEach(([x,y,v,s],i)=>{const f=A.novices[i],w=f.ecrit(lt)?1:0,cy=((t*1.1+i*.7)%A.cyc)/A.cyc,wr=Math.sin(cy*TAU)*4*w,lift=(cy>.86?Math.sin((cy-.86)/.14*Math.PI)*6*w:0)+f.leve(lt)+(w?Math.abs(Math.sin(t*15+i))*.9:0),tr=i===2&&lt>A.sursaut&&lt<A.sursaut+.46?Math.sin(lt*46)*.9:0;
    c.save();c.translate(x,y);c.scale(s,s);c.drawImage(Q.bur[i],-150,-92,230,130);derriere5(c,x,s);c.scale(1/s,1/s);c.translate(-x,-y);
    const o=BR4.dessine(c,x,y,{v,s,dy:0,i},{pose:{hn:[-50+wr+tr,-64-lift],hf:[-6,-66],palm:'down',tient:q=>{const a=.42+.05*Math.sin(cy*TAU*3)*w-.2*avancee(f.leve(lt),0,12);plumette(q,-5*Math.sin(a),5*Math.cos(a),a,.95)}},penche:f.pen(lt)+.012*Math.sin(cy*TAU)*w,nod:f.nod(lt)+.01*Math.sin(t*1.7+i)},t);c.restore();
    const b=i===0&&lt>A.leve-.15&&lt<A.leve+1.65?lt-A.leve:i===2&&lt>A.sursaut&&lt<A.sursaut+1.26?lt-A.sursaut-.02:(t+i*1.1)%3.1;if(o.mouth)G4.buee(c,o.mouth,b,1)});LU[0]=l0;
  G4.paquets(c,512,330,lt-A.sursaut+.04,46,63);
  P3.SALLE.devant(c,t);c.restore();vig4(c)};
piece('reg',registre5,['i2']);piece('bur',()=>PUP5.map(q=>bureau5(q[0])),['i2']);
/* la main du novice, la plume et la manche ; la pointe de la plume est en (0, 0) */
const main3=()=>LB.cacheLayer(800,760,c=>{c.translate(40,190);const m=v=>T('main',v),rb=v=>T('robe',v);
  /* un doigt d'une seule venue : P les articulations, W les rayons ; il s'amincit, le jour suit son dessus, un pli à chaque articulation */
  const boyau=(P,W,e)=>{for(let i=0;i<P.length;i++){c.beginPath();c.arc(P[i][0],P[i][1],W[i]+e,0,TAU);c.fill();if(!i)continue;const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,u=W[i-1]+e,z=W[i]+e;c.beginPath();c.moveTo(a[0]+nx*u,a[1]+ny*u);c.lineTo(b[0]+nx*z,b[1]+ny*z);c.lineTo(b[0]-nx*z,b[1]-ny*z);c.lineTo(a[0]-nx*u,a[1]-ny*u);c.fill()}},
    doigt=(P,W,v)=>{c.fillStyle=m(.04);boyau(P,W,1.8);c.fillStyle=m(v-.14);boyau(P,W,0);c.fillStyle=m(v);boyau(P.map(([x,y],i)=>[x-W[i]*.16,y-W[i]*.2]),W.map(w=>w*.8),0);c.fillStyle=m(v+.26);boyau(P.map(([x,y],i)=>[x-W[i]*.26,y-W[i]*.42]),W.map(w=>w*.3),0);
      for(let i=1;i<P.length-1;i++){const a=P[i-1],b=P[i+1],an=Math.atan2(b[1]-a[1],b[0]-a[0]);c.strokeStyle=m(v-.3);c.lineWidth=1.3;c.lineCap='round';for(const d of [-1.5,1.7]){const x=P[i][0]+Math.cos(an)*d,y=P[i][1]+Math.sin(an)*d,n=W[i]*.62;c.beginPath();c.moveTo(x-Math.sin(an)*n,y+Math.cos(an)*n);c.quadraticCurveTo(x+Math.cos(an)*1.4,y+Math.sin(an)*1.4,x+Math.sin(an)*n*.3,y-Math.cos(an)*n*.3);c.stroke()}}};
  /* ombre sur la page */
  c.fillStyle='rgba(4,14,40,.34)';lisse(c,[[4,8],[26,2],[60,20],[190,150],[330,330],[230,330],[70,110],[20,52]],1);c.fill();
  /* manche : longue, elle sort du cadre où que soit la main ; grande nappe de plis qui descend vers la droite, embouchure sombre, bord givré */
  const M0=[[84,-46],[172,-36],[290,40],[430,170],[640,340],[820,500],[620,620],[400,440],[250,330],[140,150],[74,42]];lisse(c,M0,1);c.fillStyle=rb(.16);c.fill();c.save();lisse(c,M0,1);c.clip();
  for(const [a,b,z,v] of [[[90,-50],[470,250],40,.7],[[92,-26],[460,310],32,.5],[[88,-6],[420,350],28,.36],[[84,14],[370,380],26,.24],[[80,32],[310,400],22,.12]]){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;b[0]+=(b[0]-a[0])*.75;b[1]+=(b[1]-a[1])*.75;c.fillStyle=rb(v);c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2+nx*-14,(a[1]+b[1])/2+ny*-14,b[0],b[1]);c.lineTo(b[0]+nx*z*2,b[1]+ny*z*2);c.quadraticCurveTo((a[0]+b[0])/2+nx*z,(a[1]+b[1])/2+ny*z,a[0]+nx*z*.7,a[1]+ny*z*.7);c.fill();c.strokeStyle=rb(Math.min(1,v+.24));c.lineWidth=2.4;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2-nx*14,(a[1]+b[1])/2-ny*14,b[0],b[1]);c.stroke()}
  for(const [x,y,l] of [[130,-14,46],[168,34,60],[150,66,50],[214,90,70],[250,60,80],[300,150,90],[380,200,100],[460,300,110],[540,340,100]]){c.fillStyle=rb(.06);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.4,y+l*.5,x+l,y+l*.62);c.quadraticCurveTo(x+l*.5,y+l*.34,x,y);c.fill()}B4(c,null,[80,-60,680,620],150,rb(1).replace(',1)',',.14)'),7,.5,40,3);c.restore();
  c.save();c.translate(82,0);c.rotate(-.14);for(const [rx,ry,col,dx] of [[21,48,rb(.5),0],[18.6,45.6,rb(.96),1.6],[15,40,'#030a1e',2.6]]){c.fillStyle=col;c.beginPath();c.ellipse(dx,0,rx,ry,0,0,TAU);c.fill()}c.restore();
  /* poignet, trois doigts repliés contre la page, paume */
  doigt([[84,-2],[76,-3],[64,-6]],[12,11.4,12.6],.4);c.fillStyle='rgba(3,10,30,.5)';c.beginPath();c.ellipse(90,0,9,17,-.14,0,TAU);c.fill();
  for(let i=2;i>=0;i--){const b=[58-i*2,12+i*7],k=[32-i*1.5+i*4,20+i*7],e=[24+i*6,31+i*5.6];doigt([[b[0]+4,b[1]-6],k,[k[0]-7+i,k[1]+7],[e[0]+2,e[1]+3]],[8.6,7.2,6.2,4.8],.36-.05*i)}
  /* la paume, d'un seul tenant avec le poignet et la racine des doigts */
  const PA=[[40,-14],[50,-26],[66,-26],[82,-17],[84,3],[74,15],[56,17],[42,9]];c.fillStyle=m(.05);lisse(c,PA.map(([x,y])=>[62+(x-62)*1.1,-4+(y+4)*1.1]),1);c.fill();lisse(c,PA,1);c.fillStyle=m(.3);c.fill();c.save();lisse(c,PA,1);c.clip();c.fillStyle=m(.42);lisse(c,[[36,-20],[60,-34],[92,-20],[80,2],[60,9],[42,4]],1);c.fill();c.fillStyle=m(.66);lisse(c,[[42,-16],[58,-27],[80,-20],[74,-9],[56,-10]],1);c.fill();c.restore();
  /* la plume : hampe, vexille à deux tons, barbes fendues */
  const px=u=>[u*74-0,-u*172],nr=[.92,.39],V0=[],V1=[];for(let i=0;i<=10;i++){const u=.3+i*.07,w=15*Math.sin(Math.PI*Math.min(1,(i+.6)/11))*(1+.2*(i%2)),q=px(u);V0.push([q[0]-nr[0]*w*1.15-u*u*8,q[1]-nr[1]*w]);V1.push([q[0]+nr[0]*w*.8-u*u*8,q[1]+nr[1]*w*.8])}const q0=px(.27),q1=[px(1.04)[0]-10,px(1.04)[1]],ax=[];for(let i=0;i<=8;i++){const u=.27+i*.093,q=px(u);ax.push([q[0]-u*u*8,q[1]])}
  poly(c,[q0,...V0,q1,...ax.slice().reverse()],PT(.96));poly(c,[q0,...V1,q1,...ax.slice().reverse()],PT(.62));for(let i=1;i<9;i+=2)brise(c,[ax[Math.min(8,i)],[V0[i+1][0],V0[i+1][1]+5]],PT(.66),1.1);for(let i=2;i<9;i+=2)brise(c,[ax[Math.min(8,i)],[V1[i+1][0],V1[i+1][1]+4]],PT(.4),1.1);
  ligne(c,[[0,0],px(.14),px(.3),ax[4],q1],PT(.3),3.2);ligne(c,[[1,-1],px(.14),px(.3),ax[4],q1],PT(1),1.5);poly(c,[[0,0],[5,-14],[9,-13],[7,-6]],EN(.02));
  /* index et pouce sur la hampe ; articulations givrées */
  doigt([[56,-17],[34,-36],[24,-31],[15.5,-22]],[8.4,7.2,6.2,4.8],.54);doigt([[58,4],[33,-5],[24,-10],[16,-15.5]],[9,7.2,6.2,5],.48);
  /* leur racine se fond dans la paume : pas de trait entre les deux */c.fillStyle=m(.54);c.beginPath();c.ellipse(57,-17,9,7.4,.7,0,TAU);c.fill();c.fillStyle=m(.42);c.beginPath();c.ellipse(60,3,9.600,8.6,.2,0,TAU);c.fill();c.fillStyle=m(.7);lisse(c,[[46,-24],[58,-25],[74,-19],[66,-13],[52,-17]],1);c.fill();
  for(const [x,y] of [[17,-25],[17,-17]]){c.fillStyle=m(.98);c.beginPath();c.ellipse(x-1.6,y-1,2.6,2,.4,0,TAU);c.fill()}
  for(const [x,y,a,l] of [[34,-42,-.5,11],[56,-24,.1,13],[70,-22,.5,11],[29,-42,-.9,8]])cristal(c,x,y,a,l,2.6,.1);neige(c,50,78,-21,5,3,1);
  /* givre au bord de la manche */
  for(let i=0;i<7;i++){const a=.6+i*.32,x=82+Math.cos(a)*18,y=Math.sin(a)*46;poly(c,[[x-3,y],[x+3.4,y],[x+.4,y+9+((i*5)%4)*4]],T('glace',.86))}},{jet:true,k:kM(1.5)});
/* la salle derrière la table, dans l'ombre : rien n'y bouge, un calque suffit */
piece('mur',()=>LB.cacheLayer(1300,270,c=>{c.translate(E,0);c.save();D.cam(c,2.1,352,268);P3.SALLE.fond(c,0,{vx:-3e3,lan:0});c.restore();c.fillStyle='rgba(3,12,40,.5)';c.fillRect(-E,0,1300,270)},{jet:true,k:kM(1)}),['i3']);
/* ---------- intro 3 : trois jours ; la même page, l'encre qui pâlit, la lanterne qui gèle ---------- */
const ENC3=['#33587c','#7196ae','#b4c9d0'];
const encre3=v=>LB.cacheLayer(250,330,c=>{ecrit(c,20,28,208,16,18,v,40,null,1.7)},{jet:true,k:kM(1.4,1.35)});
const feuille5=(c,X,V,a,jour,l,h)=>{const M=pose5(X,V,a,h);papier5(c,M,.99);lignes5(c,M,jour,l);return M};
/* ---------- GT : le givre qui part de la lanterne et prend la table (intro, troisième plan ; dans FI) ----------
   Une nappe couchée dans le bois, en fougères à deux faces, sous les feuilles et la main ; elle avance par un front épais, puis elle reste. */
const GT=(()=>{const PI2=Math.PI*2,FW_=250,FH_=330,O_=[LAN5.X-4,LAN5.V-22],{HZ}=LB.grands,q=(x,v)=>tab5(x,Math.min(TFOND-1,v)),YF=tab5(0,TFOND)[1];
/* un cristal couché : deux faces, l'une vers la lune, l'autre à l'ombre */
const lame=(c,x,v,a,l,w,k)=>{const C=Math.cos(a),D=Math.sin(a),p=(d,n)=>q(x+C*d-D*n,v+D*d+C*n),B=p(0,0),M=p(l*.34,w),N=p(l*.34,-w),Z=p(l,0);poly(c,[[B[0]+1,B[1]+1.6],[M[0]+1,M[1]+1.6],[Z[0]+1,Z[1]+1.6],[N[0]+1,N[1]+1.6]],'rgba(3,12,32,.2)');poly(c,[B,M,Z],T('neige',.95-.12*k,.5));poly(c,[B,N,Z],T('glace',.64-.1*k,.42))};
function nappe(){return LB.cacheLayer(1300,380,c=>{c.translate(E,-196);const r=rn(77);
  /* une pellicule de glace sur tout le bois : on voit encore les planches dessous ; nuages de givre plus blancs par endroits */
  c.save();c.beginPath();c.rect(-E,YF+1,1300,400);c.clip();c.fillStyle=T('glace',.66,.44);c.fillRect(-E,YF,1300,400);
  for(let i=0;i<130;i++){const a=r()*PI2,d=Math.pow(r(),.8)*980,x=O_[0]+Math.cos(a)*d,v=O_[1]+Math.sin(a)*d*.8;if(v>TFOND-3||v<-260)continue;const w=60+r()*130,h=12+r()*26,L=[];for(let j=0;j<11;j++){const g=j/11*PI2,z=.65+.6*r();L.push(q(x+Math.cos(g)*w*z,v+Math.sin(g)*h*z))}lisse(c,L,1);c.fillStyle=T('neige',.7+.3*r(),.1+.13*(1-d/1000));c.fill()}c.restore();
  /* au bord du fond, vu en biais : une croûte continue, en petites lames */
  for(let i=0;i<120;i++){const x=-760+i*13+r()*9,v=TFOND-4-r()*16;lame(c,x,v,(r()<.5?0:Math.PI)+(r()-.5)*.9,26+r()*40,5+r()*5,.2+.5*r())}
  /* le givre s'épaissit dans les joints des planches : bourrelet, son ombre dessous */
  for(const V of [306,240,172,102,30,-44,-120,-200]){let x=-760;while(x<760){const l=60+r()*170,H=[],B=[];for(let j=0;j<=8;j++){const z=Math.sin(Math.PI*j/8);H.push(q(x+l*j/8,V+(4+5*r())*z));B.push(q(x+l*j/8,V-(3+4*r())*z))}const L=H.concat(B.reverse());poly(c,L.map(p=>[p[0],p[1]+2]),'rgba(3,14,36,.4)');lisse(c,L,1);c.fillStyle=T('neige',.93,.72);c.fill();x+=l+10+r()*70}}
  /* quelques grandes fougères de glace : une tige courbe, des barbes qui raccourcissent vers la pointe */
  const N=11;for(let i=0;i<N;i++){const a0=(i+.5)/N*PI2+(r()-.5)*.2,lg_=430+r()*470,cb=(r()-.5)*1.1;let x=O_[0]+Math.cos(a0)*46,v=O_[1]+Math.sin(a0)*36,a=a0,d=0;while(d<lg_){const k=d/lg_,st=36;if(v>TFOND-2||v<-250)break;const e=Math.sin(Math.PI*Math.min(1,.1+k*.95));for(const s of [-1,1]){const l=Math.min((40+110*e)*(.8+.35*r()),(46+d)*3.6/N);lame(c,x,v,a+s*(.86+.1*r()),l,4+l*.05,k);if(l>60)for(const z of [.42,.7])lame(c,x+Math.cos(a+s*.9)*l*z,v+Math.sin(a+s*.9)*l*z,a+s*.12,l*.34*(1.2-z*.6),2.6,k)}lame(c,x,v,a,st*1.6,4.6*(1-.5*k),k);x+=Math.cos(a)*st;v+=Math.sin(a)*st*.86;a+=cb*st/lg_*1.4;d+=st}}
  /* au pied de la lanterne : une croûte épaisse */
  for(let i=0;i<18;i++){const g=r()*PI2,d=18+r()*44;lame(c,O_[0]+Math.cos(g)*d*.5,O_[1]+Math.sin(g)*d*.4,g,20+r()*34,4+r()*4,0)}
 },{jet:true,k:kM(1.4,1.35)})}
const R=(g,k)=>30+k*1500*(.74+.2*Math.sin(g*3+1)+.16*Math.sin(g*7+2.4)+.1*Math.sin(g*17));
/* l'encrier et ses trois cristaux, au bord près */
const ENCRE=[[0,9.8],[-6,9.5],[-14.5,10.7],[-15.3,2],[-24,6],[-30.5,-9.5],[-31.3,-16.4],[-24.5,-12.5],[-21,-6],[-18.6,-27.5],[-16.5,-30.5],[-12,-32],[-11.8,-37],[-8,-40],[0,-40.8],[8,-40],[11.8,-37],[12,-32],[16.5,-30.5],[18.6,-27.5],[21,-6],[22,-3],[26.6,-8],[32,-11],[31,-4.5],[24.3,7.5],[18.6,1.6]];
/* u : 0 à 1, son avance ; peint sous les feuilles, autour de la pile et de l'encrier qui sont posés dessus */
function peint(c,u,t){if(u<=0)return;const M=pose5(PL5.X,PL5.V,.02,0),w=FW_/2+7,h=FH_/2+6,e=q(292,262);c.save();c.beginPath();c.rect(-E,YF+2,1300,400);
  const m=(L)=>{L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()};m([M(-w,-h),M(w,-h),M(w,h),M(-w,h)]);m(ENCRE.map(p=>[e[0]+p[0],e[1]+p[1]]));c.clip('evenodd');
  const n=150,B=[],O0=q(O_[0],O_[1]);for(let i=0;i<n;i++){const g=i/n*PI2,z=R(g,u)*(1+.07*(i%3-1)+.05*HZ(i,8));B.push([O0[0]+Math.cos(g)*z*.86,O0[1]-Math.sin(g)*z*.5])}
  const bas=()=>{c.beginPath();m(B);};
  if(u<1){/* le front : une lèvre de glace épaisse, son ombre sur le bois */c.save();c.translate(1.5,4);bas();c.fillStyle='rgba(2,8,24,.4)';c.fill();c.restore();bas();c.fillStyle=T('glace',.5,.5);c.fill()}
  c.save();if(u<1){bas();c.clip()}c.drawImage(Q.giv,-E,196,1300,380);c.restore();
  if(u<1)for(let i=0;i<n;i+=3){const p=B[i],a=i/n*PI2;if(p[1]<YF+8)continue;const s=(1-.35*u)*(.6+.8*HZ(i,9));cristal(c,p[0],p[1]+2,Math.cos(a)*.95+(HZ(i,10)-.5)*.5,(11+7*Math.sin(t*9+i))*s,3.6*s,.1)}
  c.restore()}
return{nappe,peint}})();piece('giv',GT.nappe,['i3']);
const i3=(p,t,lt,st,c)=>{const A=CT4.i3,J3=A.jours;let j=0;while(j<2&&lt>=J3[j].vient+A.vient)j++;const J=J3[j],ea=J.pousse!=null?avancee(lt,J.pousse,A.pousse):0,po=ea*ea*(3-2*ea);
  /* le jour passe : la fenêtre s'éclaire et s'éteint, sa flaque traverse la table */
  const dj=avancee(lt,A.lune[j],A.lune[j+1]-A.lune[j]),jour=Math.pow(Math.sin(Math.PI*dj),.7),sx=lp(250,-330,dj);
  c.drawImage(Q.mur,-E,0,1300,270);c.fillStyle='rgba(3,10,34,'+(.42*(1-jour))+')';c.fillRect(-E,0,1300,270);
  c.save();cadre(c,A.cam,lt);c.drawImage(Q.tab,-E,196,1300,380);
  /* la flaque de la fenêtre : quatre vitres, leurs plombs filent avec la table */
  c.globalAlpha=.2*jour;for(let i=0;i<4;i++){const X=60+i*92+sx*1.3;pan(c,[tab5(X+150,TFOND),tab5(X+226,TFOND),tab5(X-34,-150),tab5(X-110,-150)],T('glace',.85))}c.globalAlpha=1;
  /* la pile grandit d'une feuille par jour */
  GT.peint(c,Math.pow(cl((lt-2.7)/1.7),1.15),t);const pil=k=>[PL5.X+[2,-3,4,0][k],PL5.V+[0,3,-1,2][k],[.03,.045,.012,.03][k],13.6+k*1.8];
  feuille5(c,...pil(0).slice(0,3),0,16,pil(0)[3]);for(let i=0;i<j;i++){const q=pil(i+1);feuille5(c,q[0],q[1],q[2],i,16,q[3])}
  /* la feuille du jour : écrite, poussée sur la pile ; la neuve arrive tirée par la main */
  const l=J.l[0]+(J.l[1]-J.l[0])*(j===2?A.lent(lt):avancee(lt,J.e[0],J.e[1]-J.e[0])),PF=[PF5.X,PF5.V,-.03,0],W=pil(j+1),va=J.pousse!=null&&lt>=J.pousse,Mj=va?[lp(PF[0],W[0],po),lp(PF[1],W[1],po),lp(PF[2],W[2],po)+.09*Math.sin(Math.PI*po),W[3]*Math.min(1,po*1.6)+5*Math.sin(Math.PI*po)]:PF;
  const Mf=feuille5(c,Mj[0],Mj[1],Mj[2],j,l,Mj[3]);
  const v=J.vient!=null?avancee(lt,J.vient,A.vient):0,ve=1-Math.pow(1-v,2.4),Mn=v>0?feuille5(c,lp(560,PF[0],ve),lp(-150,PF[1],ve),lp(.34,PF[2],ve),0,0,0):null;
  /* la lanterne : le premier jour elle brûle ; le givre monte, la flamme se fige */
  const ge=es(avancee(lt,...A.givre)),fl=1-es(avancee(lt,...A.flamme));
  c.save();{const q=tab5(LAN5.X,LAN5.V);c.translate(q[0],q[1]-108*1.5)}c.scale(1.5,1.5);c.drawImage(Q.fvif,-55,-34,110,160);
  if(fl>.02){const q=(.86+.1*Math.sin(t*11)+.05*Math.sin(t*23))*(.45+.55*fl);c.save();c.globalAlpha*=Math.min(1,fl*1.6);c.fillStyle='rgba(255,186,104,.32)';poly(c,[[-25,21],[25,21],[22,87],[-22,87]],c.fillStyle);c.translate(1,80);c.scale(q,q);for(const [d,col] of [['M0 0Q-17 -20 -6 -36Q-3 -42 1 -52Q3 -38 10 -30Q17 -16 0 0Z','#f08a34'],['M1 -2Q-9 -16 -2 -28Q1 -34 3 -42Q4 -32 8 -26Q12 -14 1 -2Z','#ffc45c'],['M2 -6Q-3 -14 2 -24Q7 -16 2 -6Z','#fff3c4']]){c.fillStyle=col;c.fill(new Path2D(d))}c.restore()}
  if(ge>0){const y=lp(116,-34,ge);c.save();c.beginPath();c.moveTo(-50,120);for(let i=0;i<=10;i++)c.lineTo(-50+i*10,y+(i%2?-7:5));c.lineTo(50,120);c.clip();c.drawImage(Q.fgel,-55,-34,110,160);c.restore();if(ge<.84)for(let i=0;i<5;i++)cristal(c,-24+i*12,y+4,(i-2)*.22,(7+5*Math.sin(t*6+i*2)),2,.1)}
  c.restore();
  /* sa lueur, couchée sur la table autour du pied */
  if(fl>.02){const q=(X,V)=>tab5(LAN5.X+X,LAN5.V+V),f=fl*(.9+.1*Math.sin(t*11));c.save();c.globalAlpha=.26*f;for(const [a,b,col] of [[190,120,'rgba(255,170,88,.55)'],[128,82,'rgba(255,190,110,.6)'],[74,48,'rgba(255,214,146,.7)']]){const L=[];for(let i=0;i<14;i++){const g=i/14*TAU,z=1+.1*Math.sin(i*2.3);L.push(q(-24+Math.cos(g)*a*z,Math.min(TFOND-LAN5.V,-26+Math.sin(g)*b*z)))}lisse(c,L,1);c.fillStyle=col;c.fill()}c.restore()}
  /* la main : elle suit la ligne, pousse la feuille, tire la neuve */
  const F0=pose5(PF[0],PF[1],PF[2],0),ligneP=u=>{const n=Math.min(Math.floor(u),15),f=u-n;return F0(-105+206*f,-137+n*18)},prise=[112,56];
  let M;const ecr=lt>=J.e[0]&&lt<J.e[1];
  if(ecr){M=ligneP(l);const v3=j===2?.6+.9*avancee(lt,6,1.5):1.2;M=[M[0]+Math.sin(t*(j===2?19:27))*v3,M[1]+Math.sin(t*(j===2?23:33))*v3-((l%1)<.05?5:0)]}
  else if(lt<J.e[0]){const u=es(avancee(lt,J.e[0]-.12,.12)),a=F0(...prise),b=ligneP(J.l[0]);M=[lp(a[0],b[0],u),lp(a[1],b[1],u)]}
  else if(J.pousse==null)M=ligneP(l);
  else if(lt<J.pousse){const a=ligneP(15.98),b=F0(...prise),u=es(avancee(lt,J.e[1],J.pousse-J.e[1]));M=[lp(a[0],b[0],u),lp(a[1],b[1],u)-14*Math.sin(Math.PI*u)]}
  else if(lt<J.pousse+A.pousse)M=Mf(...prise);
  else if(lt<J.vient){const u=es(avancee(lt,J.pousse+A.pousse,J.vient-J.pousse-A.pousse)),b=Mf(...prise),d=pose5(560,-150,.34,0)(...prise);M=[lp(b[0],d[0],u),lp(b[1],d[1],u)-26*Math.sin(Math.PI*u)]}
  else M=Mn?Mn(...prise):F0(...prise);
  {const z=lp(.9,1.06,cl((M[1]-290)/200));c.drawImage(Q.main,M[0]-40*z,M[1]-190*z,800*z,760*z)}/* plus grande quand elle vient vers nous */
  {const r=rn(8);c.fillStyle=T('neige',1,.8);c.beginPath();for(let i=0;i<26;i++){const k=(t*(.03+.05*r())+r())%1,x=520+r()*560-k*120+Math.sin(t*.8+i)*9,y=40+k*430,z9=(.8+r()*1.5)*Math.sin(k*Math.PI);c.moveTo(x+z9,y);c.arc(x,y,Math.max(.1,z9),0,TAU)}c.fill()}
  c.restore();vig4(c)};
piece('tab',table5,['i3']);piece('fvif',()=>lampe5(0),['i3']);piece('fgel',()=>lampe5(1),['i3']);piece('enc3',()=>ENC3.map(encre3),['i3']);piece('main',main3,['i3']);
/* sérac : bloc de glacier à trois pans, dessus de neige, crevasses */
function serac(c,x,y,w,h,s,k){const r=rn(s*7+1),q=k||0,cz=(r()-.5)*.5,d=r()<.5?-1:1;c.save();c.transform(1,0,cz,1,-cz*y,0);const L=x-w/2,Z=x+w/2,m=x+w*(-.08+.3*r()),hg=h*(d<0?1.16:.78+.1*r()),hd=h*(d<0?.74+.1*r():1.1),S0=[[L,y-hg*.92],[L+w*.2,y-hg],[m,y-(hg+hd)*.5-h*.05],[Z-w*.14,y-hd],[Z,y-hd*.9]];
  const fd=(v,d)=>lg(c,0,y-h,0,y,[[0,T('glace',v+.12+q)],[.45,T('glace',v+q)],[1,T('glace',v-d+q)]]);poly(c,[[L,y],S0[0],S0[1],S0[2],[m-w*.05,y-h*.5],[m,y]],fd(.27,.1));poly(c,[[m,y],[m-w*.05,y-h*.5],S0[2],S0[3],S0[4],[Z+w*.05,y]],fd(.6,.2));poly(c,[[L,y],S0[0],[L+w*.12,y-hg*.8],[L+w*.18,y-h*.36],[L+w*.1,y]],T('glace',.12+q));poly(c,[[Z-w*.2,y-hd*.93],S0[4],[Z+w*.05,y],[Z-w*.12,y],[Z-w*.2,y-h*.4]],T('glace',.84+q));
  /* éclats en écharpe, crevasses obliques, veines claires */
  for(let i=0;i<4;i++){const u=.12+i*.2+r()*.08,yy=y-h*(1-u)*.9,a=w*(.2+.24*r());poly(c,[[m-a,yy+a*.5],[m-w*.02,yy],[m-a*.2,yy+a*.7]],T('glace',.4+q+.16*r()));poly(c,[[m,yy+4],[m+a*.9,yy-a*.35],[m+a*.55,yy+a*.4]],T('glace',.78+q+.14*r()))}
  /* les strates du glacier : chaque hiver a laissé un lit, plus clair dessous */for(let i=1,n=Math.max(3,Math.round(h/15));i<n;i++){const v=i/n+(r()-.5)*.05,yL=y-hg*.9*v,yM=y-(h*.98)*v,yR=y-hd*.88*v,a=.16+.2*r(),e=Math.max(.8,h*.012);poly(c,[[L+w*.01,yL],[m-w*.02,yM],[m-w*.02,yM+e*1.5],[L+w*.01,yL+e]],T('glace',i%2?.6:.1,a));poly(c,[[m-w*.02,yM],[Z+w*.01,yR],[Z+w*.01,yR+e],[m-w*.02,yM+e*1.5]],T('glace',i%2?.98:.36,a))}
  brise(c,[S0[2],[m-w*.05,y-h*.5],[m,y]],T('glace',1,.95),1.6);brise(c,[[L+w*.2,y-hg*.82],[m-w*.12,y-h*.52],[L+w*.3,y-h*.3],[m-w*.1,y-h*.08]],T('glace',.02,.3),.9);brise(c,[[Z-w*.12,y-h*.7],[m+w*.16,y-h*.44],[Z-w*.08,y-h*.2]],T('glace',.2,.4),.8);brise(c,[S0[4],[Z+w*.05,y]],T('neige',1),1.8);
  const N=[S0[0],[L+w*.2,y-hg-4],[m,S0[2][1]-5],[Z-w*.14,y-hd-5],S0[4],[Z-w*.2,y-hd*.93+4],[m+w*.06,S0[2][1]+h*.05],[L+w*.24,y-hg+h*.06]];poly(c,N,T('neige',.98));poly(c,[S0[0],[L+w*.24,y-hg+h*.06],[m+w*.06,S0[2][1]+h*.05],[m,S0[2][1]+h*.09],[L+w*.16,y-hg+h*.12]],T('neige',.5));c.restore()}
/* une ride de neige sculptée par le vent : dos au jour qui se fond, versant à l'ombre qui se fond aussi ; jamais un trait */
const ride=(c,x,y,w,h,v,a)=>{const S=[[x-w,y+h*.5],[x-w*.45,y-h*.2],[x+w*.1,y-h*.62],[x+w*.62,y-h*.3],[x+w,y+h*.3]],cr=()=>{c.moveTo(...S[0]);for(let i=1;i<4;i++)c.quadraticCurveTo(S[i][0],S[i][1],(S[i][0]+S[i+1][0])/2,(S[i][1]+S[i+1][1])/2);c.lineTo(...S[4])};
  c.beginPath();cr();c.quadraticCurveTo(x+w*.2,y+h*1.9,...S[0]);c.fillStyle=lg(c,0,y-h*.5,0,y+h*1.2,[[0,T('neige',v-.34,a)],[1,T('neige',v-.34,0)]]);c.fill();c.beginPath();c.moveTo(...S[0]);c.quadraticCurveTo(x-w*.3,y-h*1.5,x+w*.3,y-h*1.5);c.quadraticCurveTo(x+w*.8,y-h*1.2,...S[4]);for(let i=3;i>0;i--)c.quadraticCurveTo(S[i][0],S[i][1],(S[i][0]+S[i-1][0])/2,(S[i][1]+S[i-1][1])/2);c.closePath();c.fillStyle=lg(c,0,y-h*1.25,0,y,[[0,T('neige',v+.2,0)],[1,T('neige',v+.24,a)]]);c.fill()};
const dune4=(c,P,v0,v1,seed,n,z)=>{/* champ de neige : le corps, puis ses rides, serrées au loin, larges près de nous ; la crête accroche la lune et s'éteint de part en part */const p=new Path2D(),r=rn(seed);p.moveTo(-190,560);p.lineTo(-190,P[0][1]);P.forEach((q,i)=>{const m=P[i+1];m?p.quadraticCurveTo(q[0],q[1],(q[0]+m[0])/2,(q[1]+m[1])/2):p.lineTo(1150,q[1])});p.lineTo(1150,560);p.closePath();const y=Math.min(...P.map(q=>q[1]));z=z||1;
  c.fillStyle=lg(c,0,y,0,y+120,[[0,T('neige',v0)],[1,T('neige',v1)]]);c.fill(p);c.save();c.clip(p);c.save();c.translate(0,9*z);c.strokeStyle=lg(c,-190,0,1150,0,[[0,T('neige',v1-.16,.1)],[.45,T('neige',v1-.16,.3)],[1,T('neige',v1-.16,.12)]]);c.lineWidth=11*z;c.stroke(p);c.restore();
  B4(c,null,[-190,y,1340,150],50,T('neige',1,.07),seed,-.05,80,6);B4(c,null,[-190,y+10,1340,150],44,T('neige',0,.08),seed+3,-.06,70,7);
  const L=[];for(let i=0;i<(n||40);i++)L.push([-190+r()*1340,y+4+Math.pow(r(),1.5)*140,r()]);L.sort((a,b)=>a[1]-b[1]);for(const [X,Y,q] of L){const u=(Y-y)/140;ride(c,X,Y,(26+60*q)*(.5+1.5*u)*z,(2.2+4.4*q)*(.5+1.6*u)*z,lp(v0,v1,u),.34+.3*r())}
  c.restore();c.strokeStyle=lg(c,-190,0,1150,0,[[0,T('neige',1,.15)],[.3,T('neige',1,.7)],[.55,T('neige',1,.95)],[.8,T('neige',1,.6)],[1,T('neige',1,.2)]]);c.lineWidth=1.2;c.stroke(p)};
const loin4=()=>LB.cacheLayer(1300,100,c=>{c.translate(E,-338);dune4(c,[[-170,360],[60,346],[300,368],[430,356],[640,370],[860,346],[1010,368],[1130,358]],.78,.5,41,34,.42);dune4(c,[[-170,392],[120,372],[300,398],[600,378],[720,398],[980,380],[1130,396]],.7,.42,43,34,.62)},{jet:true,k:kM(1.3)});
const sol5=()=>LB.cacheLayer(1300,150,c=>{c.translate(E,-392);dune4(c,[[-170,416],[60,412],[300,414],[540,408],[800,414],[1130,408]],.86,.36,47,46,1);const r=rn(51);
  /* la glace, à gauche : plaque nue, facettes et crevasses ; son bord casse, la neige commence */
  const G=[[-170,408],[130,409],[196,414],[226,424],[212,440],[250,456],[232,476],[276,498],[254,520],[290,548],[-170,548]],p=forme(G);
  c.fillStyle=lg(c,0,408,0,548,[[0,T('glace',.56)],[.35,T('glace',.4)],[1,T('glace',.2)]]);c.fill(p);c.save();c.clip(p);
  /* dans l'épaisseur : des nappes plus claires et plus sombres, en biais, des bulles prises, un reflet de lune couché */
  for(let i=0;i<34;i++){const y=410+138*r()*r()+r()*20,k=(y-400)/140,x=-190+r()*470,w=(24+r()*60)*(.5+k),h=(2+r()*8)*(.5+k);poly(c,[[x,y],[x+w*.55,y-h],[x+w*1.1,y-h*.5],[x+w*.7,y+h*.7],[x+w*.2,y+h]],T('glace',r()<.5?.62:.16,.2+.16*r()))}
  for(let i=0;i<60;i++){const y=414+r()*130,z=(.5+1.5*r())*(.5+(y-408)/140);c.fillStyle=T('glace',.95,.25+.4*r());c.beginPath();c.ellipse(-165+r()*440,y,z*1.3,z*.7,0,0,TAU);c.fill()}
  c.fillStyle=lg(c,-60,0,230,0,[[0,'rgba(226,246,246,0)'],[.6,'rgba(226,246,246,.3)'],[1,'rgba(226,246,246,.05)']]);c.beginPath();c.moveTo(40,409);c.lineTo(210,412);c.lineTo(196,548);c.lineTo(-40,548);c.fill();
  /* quelques fentes gelées, fines, qui s'éteignent : un voile clair d'un côté, dans l'épaisseur */
  for(let i=0;i<8;i++){let x=-150+r()*330,y=416+r()*110,a=(r()-.5)*.7;const P=[[x,y]],n=4+r()*3|0,k=.5+(y-408)/140;for(let j=0;j<n;j++){a+=(r()-.5)*.9;x+=Math.cos(a)*(12+18*r())*k;y+=Math.sin(a)*(7+6*r())*k;P.push([x,y])}for(let j=0;j<n;j++){const u=1-j/n,q=[P[j],P[j+1]],h=(3+5*r())*k*u;poly(c,[q[0],q[1],[q[1][0]+2,q[1][1]+h],[q[0][0]+2,q[0][1]+h]],T('glace',.86,.22*u+.06));brise(c,q,T('glace',1,.75*u+.15),1.1*u+.4)}}
  /* l'ombre du bord de neige sur la glace */c.save();c.translate(-7,2);c.strokeStyle='rgba(4,22,62,.34)';c.lineWidth=13;c.lineJoin='round';c.stroke(p);c.restore();c.restore();
  /* la neige finit en lèvre, épaisse, mangée par le vent : elle recouvre le bord cassé */
  const bd=G.slice(1,10),H1=[],B1=[];for(let i=0;i<bd.length-1;i++)for(let j=0;j<4;j++){const u=j/4,X=lp(bd[i][0],bd[i+1][0],u),Y=lp(bd[i][1],bd[i+1][1],u),k=.5+(Y-408)/140,e=(3+7*r())*k;H1.push([X-e,Y+1.5*k]);B1.push([X+(16+14*r())*k,Y-1])}
  const L=[...H1,[290,548],[330,548],...B1.reverse()];c.save();c.translate(-1.6,3.4);lisse(c,L,1);c.fillStyle=T('neige',.34);c.fill();c.restore();lisse(c,L,1);c.fillStyle=lg(c,120,0,330,0,[[0,T('neige',.92)],[.6,T('neige',.84)],[1,T('neige',.7,0)]]);c.fill()},{jet:true,k:kM(1.4)});
const seracs=()=>LB.cacheLayer(440,300,c=>{c.translate(E,-126);for(const [x,w,h,s,k] of [[-150,90,240,1,-.1],[-84,74,206,2,-.08],[6,60,150,3,-.06],[70,52,112,4,-.05],[-120,100,170,5,0],[-40,84,134,6,0],[40,66,96,7,.02],[106,50,66,8,.03],[156,40,42,9,.04],[194,28,22,10,.05],[-150,80,86,11,.03],[-64,70,60,12,.05],[14,54,40,13,.05],[84,44,26,14,.05]])serac(c,x,414,w,h,s,k);neige(c,-176,214,416,10,57,1)},{jet:true,k:kM(1.3)});
/* chaleur de la lanterne sur la neige : touches couchées, à leur place dans le sol (elles ne glissent pas avec lui) */
function chaud4(c,x,y,f){for(let j=0;j<5;j++)for(let i=Math.floor((x-130)/26);i<(x+150)/26;i++){const h=P1D.HS(i,j+3),px=i*26+h*18,py=y-13+j*9+h*5,q=Math.hypot((px-x)/132,(py-y-4)/27);if(q>=1)continue;const w=(11+10*h)*(1-.3*q);c.fillStyle='rgba(255,164,82,'+(f*.8*(1-q))+')';c.beginPath();c.moveTo(px-w,py+1);c.quadraticCurveTo(px-w*.2,py-3.4,px+w,py);c.quadraticCurveTo(px+w*.1,py+3,px-w,py+1);c.fill()}}
const pasV=(c,x,y,k)=>{c.fillStyle=T('neige',.06,.7*k);c.beginPath();c.ellipse(x,y,7.4,2.7,.04,0,TAU);c.fill();c.strokeStyle=T('neige',1,.95*k);c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.ellipse(x+.6,y+1,7.8,3,.04,-.3,2.3);c.stroke();c.fillStyle=T('neige',.9,.8*k);c.beginPath();c.ellipse(x-9,y+1.6,2.8,1.1,0,0,TAU);c.fill()};
const ombreV=(c,x,y,s)=>{c.fillStyle='rgba(14,46,96,.42)';c.beginPath();c.moveTo(x-17*s,y);c.quadraticCurveTo(x,y-5*s,x+17*s,y);c.lineTo(x-20*s,y+38*s);c.quadraticCurveTo(x-42*s,y+45*s,x-58*s,y+38*s);c.closePath();c.fill()};
/* l'aileron, au loin : la plume du Grand Blanc, petite et sombre ; il fend la neige, le sillon se referme */
function aileron4(c,lt,t){const F=CT4.i4fin,[a,b,d,e]=F.t;if(lt<a||lt>e)return;const u=sg(lt,a,e),x=lp(F.x[0],F.x[1],u),up=sg(lt,a,b)*(1-sg(lt,d,e)),H=30*up,y=F.y,x0=Math.min(F.x[0]+6,x+F.sillon);
  if(x0>x+4){for(const [w,col,dy] of [[4.6,T('neige',.12,.75),0],[2,T('neige',1,.95),-2.6]]){c.fillStyle=col;c.beginPath();c.moveTo(x,y+dy-w*.4);c.quadraticCurveTo((x+x0)/2,y+dy-w,x0,y+dy);c.quadraticCurveTo((x+x0)/2,y+dy+w*.7,x,y+dy+w*.5);c.fill()}}
  if(H>1){c.save();c.beginPath();c.rect(x-30,y-60,80,61);c.clip();c.translate(x,y+30-H);const g=v=>css(ramp(R.encre,v));c.fillStyle=g(.28);c.fill(new Path2D('M-9 2C-7 -12 -2 -24 11 -32C10 -22 11 -12 17 2Z'));c.fillStyle=g(.7);c.fill(new Path2D('M4 2C3 -12 5 -24 11 -32C10 -22 11 -12 17 2Z'));c.strokeStyle=T('neige',.95);c.lineWidth=1;c.stroke(new Path2D('M11 -32C10 -22 11 -12 17 2'));c.restore()}
  if(up>.05){const r=rn(31);c.fillStyle=T('neige',1,.95);c.beginPath();for(let i=0;i<12;i++){const k=(t*1.6+r())%1,px=x+4+k*24*(r()<.3?-.5:1),py=y-Math.sin(k*Math.PI)*(5+r()*8)*up,z=(1.6-k)*.9*up;c.moveTo(px+z,py);c.arc(px,py,z,0,TAU)}c.fill()}}
/* ---------- intro 4 : au ras de la glace, le premier pas dans la neige ; puis l'étendue, la tour, et lui qui lève sa lanterne ---------- */
const i4=(p,t,lt,st,c)=>{const A=CT4.i4,q=Q,[tx,tby]=A.tw,ts=.3,x=A.marche(lt),va=lt<A.arret;c.save();cadre(c,A.cam,lt);dehors(c,t);
  coupe(c,q.m1,-E-60-((t*3)%50),tby-2,1560,120);c.drawImage(q.pit,tx-150*ts,tby-14*ts,300*ts,240*ts);c.drawImage(q.pit,tx-250,tby-6,120,110);pontVers(c,tx,tby,ts,600);c.drawImage(q.t4,tx-100*ts,tby-392*ts,200*ts,420*ts);coupe(c,q.m1,-E-160+((t*2)%60),tby+18,1560,110);
  coupe(c,q.loin,-E,338,1300,100);aileron4(c,lt,t);c.drawImage(q.ser,-E,126,440,300);coupe(c,q.sol,-E,392,1300,150);if(A.dessous)A.dessous(c,lt,t);
  let k=0;for(let fx=A.ice+20;fx<x-6;fx+=A.step,k++){const d=avancee(x-6-fx,0,14);pasV(c,fx,A.y+(k%2?5:-1),d);const e=lt-(fx+6-A.de)/(A.a-A.de)*A.arret;{if(e>0&&e<.6){const q=rn(31+k);c.fillStyle=T('neige',1,.95*(1-e/.6));c.beginPath();for(let i=0;i<9;i++){const a=-Math.PI*(.12+.76*q()),v=16+q()*30,px=fx+4+Math.cos(a)*v*e*1.6,py=A.y+Math.min(3,Math.sin(a)*v*e*2+130*e*e),z=.9+q()*1.7;c.moveTo(px+z,py);c.arc(px,py,z,0,TAU)}c.fill()}}}
  chaud4(c,x+34,A.y+4,1);ombreV(c,x,A.y+1,A.s);c.save();c.translate(x,A.y);c.scale(A.s,A.s);const le=lt>A.leve;LB.drawWatcher(c,0,0,va?'walk':le?'raise':'idle',t,{id:3,k:le?es(avancee(lt,A.leve,.5)):1,vit:va?A.vit:undefined});c.restore();
  if(!va)G4.buee(c,[x+18,A.y-62],(lt-A.arret-.1)%1.5,-1);
  rafale(c,t,.55+.35*bosse4(lt,3.4,2.6),420,120,93);G4.neigeAir(c,t*.8,0);c.restore();vig4(c)};
piece('loin',loin4,['i4']);piece('sol',sol5,['i4']);piece('ser',seracs,['i4']);
const FRERES=Array.from({length:6},(_,i)=>({wx:470+i*120,v:i%3,s:[1,.96,1.03][i%3],dy:[0,-6,3][i%3]}));   /* les Frères, deux par deux */
/* ---------- intro 5 : il entre sur la terrasse ; les Frères parlent entre eux, deux par deux, sans le voir ---------- */
const i5=(p,t,lt,st,c)=>{const A=CT4.i5,u=cl(lt/A.walk),x=lp(A.from,VX,1-Math.pow(1-u,1.6)),y=VY,k=ez(cl(lt/1.4));
  c.fillStyle='#07102e';c.fillRect(-E,0,1300,A.bas+2);const LU=P1D.LU,l0=LU.slice();[LU[0],LU[1]]=A.lune;c.save();cadre(c,A.cam,lt);c.translate(0,A.bas);P1D.decor(c,t,0,{pull:0,open:0,lt:0,voute:Q.cielT,mats:A.mats},x+48,1e5);
  /* celui qui parle se penche et montre, l'autre écoute et hoche ; au bout de la phrase ils échangent */
  FRERES.forEach((b,i)=>{const pair=i%2===0,n=i>>1,cy=((t*.42+n*.37)%1),dit=pair?(cy<.5?Math.sin(cy*TAU):0):(cy>=.5?-Math.sin(cy*TAU):0),ec=pair?(cy>=.5?-Math.sin(cy*TAU):0):(cy<.5?Math.sin(cy*TAU):0),g=dit*(.7+.3*Math.sin(t*6.4+i)),R0=POSE.rest,w=.85*Math.pow(cl(1-Math.abs(b.wx-x-48)/190),1.2);
    const o=BR4.dessine(c,b.wx,BY,{v:b.v,s:b.s,dy:b.dy,i},{pose:{hn:[R0.hn[0]-16*g,R0.hn[1]-30*g],hf:R0.hf,palm:g>.3?'up':'hold'},yaw:pair?0:1,bob:g*1.4,penche:(pair?-1:1)*(-.05*dit)+(pair?-1:1)*.02*ec,nod:.09*Math.sin(t*7.4+i)*dit+.13*Math.max(0,Math.sin(t*5.2+i))*ec*(i%3?1:.5),warm:w},t);if(o.mouth)G4.buee(c,o.mouth,dit>.05?(cy%.5)*2.4:3,pair?-1:1)});
  ombreV(c,x,y+1,1);LB.drawWatcher(c,x,y,u<1?'walk':'idle',t,{id:5});rafale(c,t,.7*(1-avancee(lt,...A.vent))+.15,400,90,95);G4.neigeAir(c,t,0);P1D.avant(c,t,0);c.restore();LU[0]=l0[0];LU[1]=l0[1];vig4(c);
  c.save();c.translate(480,128);c.scale(1.85,1);{const g=c.createRadialGradient(0,0,30,0,0,190);g.addColorStop(0,'rgba(3,12,40,'+.62*k+')');g.addColorStop(.6,'rgba(3,12,40,'+.44*k+')');g.addColorStop(1,'rgba(3,12,40,0)');c.fillStyle=g;c.fillRect(-200,-190,400,380)}c.restore();
  LB.title(c,lt,A.titre,{col:CHAPTER.color,sub:LB.chapterName(CHAPTER.n,CHAPTER.title)})};
/* le ciel de ce plan : celui de la terrasse, lune à droite */
piece('cielT',()=>{const L=P1D.LU,l=L.slice();[L[0],L[1]]=CT4.i5.lune;const q=P1D.ciel();[L[0],L[1]]=l;return q},['i5']);
/* ---------- intro, version spectacle (dans FI) : mêmes plans, mêmes durées, mêmes légendes, mêmes gestes ---------- */
const NF=(()=>{const {glacons}=K4,{pis,S01:S1,H:h2,eclaire,nuit,lueur,rayons,flash,secoue,objectif}=LUX,PI=Math.PI,q01=(t,a,b)=>LUX.ez((t-a)/(b-a)),bo=(t,a,b,d)=>LUX.ez(S1(t,a,b))*(1-LUX.ez(S1(t,a+b,d)));
const avec=(o,k,v,f)=>{const a=o[k];o[k]=v;try{f()}finally{o[k]=a}};
piece('luneP',()=>LB.cacheLayer(280,280,c=>{c.translate(140,140);LB.vol.lune(c,0,0,128,['#fdfae8','#e4efea','#aacfdb','#5f93b6'],9)},{jet:true,k:3}),['i1','i2','i3','i4','i5','o1','o2','o3','o4','o5']);const lune4=(c,x,y,r)=>{const s=r/128;c.drawImage(Q.luneP,x-140*s,y-140*s,280*s,280*s)};
/* un mur de neige passe devant nous : il change le plan sans fondu */
piece('murP',()=>LB.cacheLayer(1640,620,c=>{const r=rn(17),bl=(x,y,R0,v,a)=>{const g=c.createRadialGradient(x,y,0,x,y,R0);g.addColorStop(0,T('neige',v,a));g.addColorStop(.55,T('neige',v,a*.6));g.addColorStop(1,T('neige',v,0));c.fillStyle=g;c.fillRect(x-R0,y-R0,2*R0,2*R0)};
  /* une bourrasque : la poudre roule, dense au milieu, effilochée devant et derrière ; des volutes à l'ombre lui donnent son épaisseur */
  c.fillStyle=lg(c,150,0,1490,0,[[0,T('neige',.8,0)],[.13,T('neige',.86,.96)],[.2,T('neige',.9)],[.8,T('neige',.9)],[.87,T('neige',.86,.96)],[1,T('neige',.8,0)]]);c.fillRect(0,0,1640,620);
  for(let i=0;i<150;i++){const m=r()<.5,d=r(),x=m?90+d*330:1550-d*330;bl(x,r()*620,(26+70*r())*(.6+.7*d),.62+.36*r(),.22+.5*d)}
  for(let i=0;i<110;i++){const x=230+r()*1180,y=r()*620,q=46+90*r();bl(x+q*.25,y+q*.4,q,.42,.3);bl(x-q*.12,y-q*.16,q*.9,1,.6)}
  for(let i=0;i<150;i++){const x=40+r()*1560,y=r()*620,l=30+r()*120,w=.8+r()*2.4;c.fillStyle=T('neige',i%3?1:.5,.2+.4*r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.4,y-w*2,x+l,y-l*.12);c.quadraticCurveTo(x+l*.4,y+w,x,y);c.fill()}},{jet:true,k:.7}),['i1']);
const mur=(c,u)=>{if(u<=0||u>=1)return;c.save();c.setTransform(c.canvas.width/960,0,0,c.canvas.width/960,0,0);coupe(c,Q.murP,lp(1360,-1640,u),-40,1640,620);c.restore()};
/* ---- la tour à contre-jour, la lune énorme derrière ; o : z, x, y, rime 0-1, onde 0-1 (le blanc qui gagne le pays) ---- */
const TX=520,TB=486,TS=1.12;
piece('lampP',()=>LB.cacheLayer(220,470,c=>{c.translate(150,20);lampe4(c)},{jet:true,k:kM(1.5)}),['i1']);
/* le garde-corps, au ras du cadre : main courante épaisse, balustres tournés */
piece('parP',()=>LB.cacheLayer(1900,152,c=>{const S=(v,a)=>T('pierre',v,a);c.fillStyle=S(.03);c.fillRect(0,34,1900,118);const g=lg(c,0,34,0,152,[[0,'rgba(1,4,16,.9)'],[1,'rgba(1,4,16,0)']]);
  /* quatre balustres tournés dans la pierre, en tambours, posés à tour de rôle */const PR=[[152,7],[110,7],[105,5],[92,9],[76,12],[58,9.4],[45,5],[40,7],[34,7]],BA=[0,1,2,3].map(n=>LB.cacheLayer(30,122,b=>{b.translate(15,-32);const q=K4.rn(701+n*13),F=K4.rond(b,1,.62,q,60);for(let i=0;i<PR.length-1;i++)F.assise(PR[i][0],PR[i+1][0],PR[i][1],PR[i+1][1],i?2:3,(i*.37+n*.21)%1,0);for(let i=0;i<PR.length-1;i++)F.ro(PR[i][0],PR[i+1][0],PR[i][1],PR[i+1][1])},{k:1.5}));
  for(let x=8,n=0;x<1900;x+=45,n++)c.drawImage(BA[(n*3+(n>>2))%4],x-15,32,30,122);BA.forEach(LB.mem.zero);c.fillStyle=g;c.fillRect(0,34,1900,118);
  K4.rangs(c,null,[0,13,1900,17.6],17.6,96,()=>.19,707,{joint:.02});K4.rangs(c,null,[0,30.6,1900,7],7,120,()=>.1,709,{joint:.02});neige(c,0,1900,15,17,5,1);glacons(c,0,1900,36,16,6,44)},{jet:true,k:kM(1)}),['i1']);
function tourContre(c,t,o){const q=Q,z=o.z,lx=590-(o.x-480)*.72,ly=o.ly==null?214:o.ly,w=c.canvas.width/960,P=(k,f)=>{/* plan de profondeur k : 1 = la tour ; plus loin il bouge moins */c.save();const Z=1+(z-1)*k;c.translate(480,270);c.scale(Z,Z);c.translate(-480-(o.x-480)*k,-270-(o.y-270)*k);f();c.restore()},bl=o.onde||0;
  P(.18,()=>{dehorsS(c,t);c.fillStyle='rgba(3,12,40,.34)';c.fillRect(-300,-200,1600,1000);lueur(c,590,ly+30,640,.62,'206,232,242');lune4(c,590,ly+30,238);rayons(c,590,ly+30,[.1,.6,1.2,1.9,2.6,3.2,3.8,4.4,5,5.6],t,860,.2,'224,242,242',.055)});
  P(.42,()=>{const C=P1D.Q.cimes;c.drawImage(C,-E-60,232,1420,260);if(bl>0){c.save();c.globalAlpha=bl*.2;c.globalCompositeOperation='lighter';c.drawImage(C,-E-60,232,1420,260);c.restore()}coupe(c,q.m1,-E-140-((t*7)%90),386,1700,190)});
  P(.8,()=>{c.drawImage(q.pit,TX-150*TS,TB-16*TS,300*TS,240*TS)});
  P(1,()=>{const L={om:.2*(1-.6*(o.rime||0)),re:1,w:3.2,src:[590,200],au:[TX,300],col:'#061236',rc:'#f6fbf2',z:[-900,-900,TX+114*TS,1500]};eclaire(c,c=>{pontVers(c,TX,TB,TS,cl(((TX-o.x+480/z)/TS+12)/640)*640/* le bout hors de l'écran n'est pas copié */,q.pontC);c.drawImage(q.t4c,TX-100*TS,TB-392*TS,200*TS,420*TS)},L);
    if(o.rime>0){const y=lp(TB+24,TB-400*TS,o.rime),F=[];/* le bord du gel : des coulées inégales qui grimpent, jamais une dent de scie */for(let i=0;i<=52;i++){const u=i/52*2-1;F.push([TX+u*104,y+Math.abs(u)*24-9*Math.sin(u*9+1.3)-6*Math.sin(u*23+t*2)-7*h2(i,26)-3*Math.sin(t*7+i*1.9)])}c.save();c.beginPath();c.moveTo(TX-120,TB+40);F.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(TX+120,TB+40);c.clip();eclaire(c,c=>c.drawImage(q.t4g,TX-100*TS,TB-392*TS,200*TS,420*TS),{om:.2,re:1,w:3,src:[590,200],au:[TX,300],col:'#0c3264',rc:'#ffffff',z:[TX-104*TS,TB-396*TS,TX+104*TS,TB+32*TS]});c.restore();
      if(o.rime<.99){/* le front éclate : lances de glace, copeaux, poudre */const W=o.rime<.42?44:o.rime<.72?34:lp(38,6,(o.rime-.72)/.28);lueur(c,TX,y,150,.75,'206,240,250');/* chaque touffe a sa place sur le fût : elle jaillit quand le gel passe, puis la neige la prend. Celles du bord dépassent, celles de face sont vues de haut */
        const M=LB.matiere,L=[];for(let i=0;i<46;i++){const ys=TB+16-i*10.4-6*h2(i,16),d=ys-y;if(d<-4||d>104)continue;const g=1-Math.pow(1-cl((d+4)/26),2),f=q01(d,52,104),b=(i*2.4+h2(i,17))%TAU,s=Math.sin(b),av=Math.cos(b);L.push([av,TX+s*(W+(d>30?(d-30)*.05:0)),ys+Math.abs(s)*7,s*1.15+(h2(i,18)-.5)*.5,(20+34*h2(i,19)*h2(i,20)+12*Math.abs(s))*(av>0?.72:1),g*(1-f),i])}
        L.sort((p,q)=>p[0]-q[0]);for(const[,x,ys,a,l,g,i]of L)M.touffe(c,x,ys,a,l*(.5+.5*W/44),g,i,.14);
        /* la poudre qui roule au front, et les éclats qu'il fait sauter */M.nuage(c,'glacee',Array.from({length:9},(_,i)=>{const b=(t*1.7+h2(i,23))%1,u=i/8*2-1;return[TX+u*W*(1+.25*b)+6*Math.sin(t*3+i),y+4+Math.abs(u)*10-14*b,(8+9*h2(i,24))*Math.sin(PI*Math.min(1,.15+b*.85)),i+Math.floor(t*1.7+h2(i,23))*3]}),.74,.7);
        const G=[];for(let i=0;i<34;i++){const b=t*1.35+h2(i,11),d=b%1,m=i+Math.floor(b)*37,an=-PI/2+(h2(m,12)-.5)*3.4,v=60+190*h2(m,13),x=TX+(h2(m,14)-.5)*W*1.6+Math.cos(an)*v*d,yy=y+Math.sin(an)*v*d+210*d*d;if(i%5<2)M.eclat(c,'givre',m%8,x,yy,m+d*9,(.1+.3*Math.pow(h2(m,15),2))*(1-d*d),M.culbute(i,d,h2(m,16)));else G.push([x,yy,(1+2.4*h2(m,15))*(1-d),m+d*9])}M.grains(c,'givre',G,.97,.95)}}
    /* la neige arrachée à la flèche file dans le vent */c.fillStyle='rgba(250,254,250,.75)';for(const [x,y,l,k] of [[0,-346,210,1],[30,-262,130,.6],[33,-172,120,.6]]){for(let i=0;i<26;i++){const u=(t*(.7+.3*h2(i,21))+h2(i,22))%1,X=TX+x*TS+u*l*1.4,Y=TB+y*TS+Math.sin(u*7+i)*9*u+20*u*u*k,r=(3.4-2.2*u)*k*(1-u);c.globalAlpha=(1-u)*.8;c.beginPath();c.ellipse(X,Y,r*3.4,r,.06,0,TAU);c.fill()}}c.globalAlpha=1});
  if(o.apres)P(1,()=>o.apres(c));
  P(1.35,()=>{coupe(c,q.m2,-E-90+Math.sin(t*.06)*40-(t*9%60),TB+22,1660,220);if(bl>0){c.save();c.globalAlpha=bl*.6*LB.access.voile();c.fillStyle='#f6fcfa';c.fillRect(-400,TB+90,1900,400);c.restore()}});
  /* les réverbères de la route passent tout près de nous */if(o.pres!=null&&o.pres<1){c.save();c.setTransform(w,0,0,w,0,0);const X=lp(1250,-1250,o.pres),k=Q.parP.width/1900,x0=Math.max(0,300-X),x1=Math.min(1900,1262-X);/* seulement ce que l'écran montre */if(x1>x0)c.drawImage(Q.parP,x0*k,0,(x1-x0)*k,Q.parP.height,X-300+x0,418,x1-x0,152);for(const d of [0,560,1120])if(X+d<1112&&X+d>-72)c.drawImage(Q.lampP,X+d-150,-20,220,470);c.restore()}}
piece('cielS',()=>{const L=P1D.LU,l=L.slice();[L[0],L[1]]=[-2000,-2000];const i=P1D.ciel();[L[0],L[1]]=l;return i},['i2','o1','o3']);const dehorsS=(c,t)=>{coupe(c,Q.cielS,-260,-40,1500,520);const r=rn(77);c.fillStyle='#f4fbf0';for(let i=0;i<40;i++){const x=-E+r()*1300,y=r()*260,f=.5+r()*1.3;c.globalAlpha=.15+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1};
/* ---- 1 : la tempête prend la lettre ; un mur de neige ; la tour se dresse devant la lune ---- */
const C1=cam4([[0,2.35],[1.2,2.25],[2.7,3.1],[3.3,3.3]],[[0,206],[1.2,196],[2.7,150],[3.3,140]],[[0,418],[2.7,446],[3.3,446]]),Z1=pis([[2.9,1.95],[5.4,1.45],[8,1.02]]),X1=pis([[2.9,540],[5.4,520],[8,486]]),Y1=pis([[2.9,430],[4.2,380],[5.6,215],[8,262]]);
const n1=(p,t,lt,st,c)=>{if(lt<3.05){avec(CT4.i1,'cam',C1,()=>i1(p,t,lt,st,c));c.fillStyle='rgba(6,20,56,.26)';c.fillRect(-300,-100,1600,800);rafale(c,t*1.5,.95,40,500,191);rafale(c,t*2.1,.8,250,300,193)}
  else tourContre(c,t,{z:Z1(lt),x:X1(lt),y:Y1(lt),pres:S1(lt,3.0,2.5)});
  vig4(c);mur(c,S1(lt,2.55,1.0));rafale(c,t*1.6,.35+.4*(1-q01(lt,4,7)),60,460,195);objectif(c,t,.85-.45*q01(lt,4,7),-420,150,28)};
/* ---- 2 : du registre aux novices ---- */
const C2=cam4([[0,2.9],[1.7,2.5],[3.3,1.7],[4.8,1.24],[7,1.06]],[[0,186],[1.7,214],[3.3,370],[4.8,490],[7,480]],[[0,330],[1.7,336],[3.3,320],[4.8,280],[7,270]]);
const n2=(p,t,lt,st,c)=>{
  avec(CT4.i2,'cam',C2,()=>avec(VG,'tu',true,()=>i2(p,t,lt,st,c)));
  c.save();cadre(c,C2,lt);rayons(c,480,70,[1.05,1.3,1.55,1.85,2.1],t,620,.5,'176,220,240',.07);
  /* poussière de givre dans les rais */for(let i=0;i<50;i++){const u=(t*(.05+.05*h2(i,31))+h2(i,32))%1,x=240+h2(i,33)*560+Math.sin(t+i)*14,y=60+u*400;c.globalAlpha=.7*Math.sin(u*PI);c.fillStyle='#eefaf8';c.beginPath();c.arc(x,y,.8+1.4*h2(i,34),0,TAU);c.fill()}c.globalAlpha=1;
  nuit(c,.72,[[480,190,300,.85],[190,330,210,.95-.4*q01(lt,2.5,4)],[430,330,300,.75]],'#020a22',P1D.Q.vig);c.restore();
  /* dos de livres tout près : ils glissent, et la salle s'ouvre derrière */{const k=q01(lt,0,4.4);c.save();c.translate(lp(-60,-620,k),0);for(let i=0;i<7;i++){const w=54+((i*7)%4)*16,x=-120+i*64,h=430+((i*5)%4)*46;const y0=560-h,G=c.createLinearGradient(x,0,x+w,0),K=[['#030a1e','#122a56','#0a1a3c'],['#050b20','#26294e','#121734'],['#030d20','#0f3350','#08203a']][i%3];/* dos bombé, nerfs, pièce de titre : de vrais livres, à contre-jour */G.addColorStop(0,K[0]);G.addColorStop(.62,K[2]);G.addColorStop(.86,K[1]);G.addColorStop(1,K[2]);c.fillStyle=G;c.fillRect(x,y0,w,h);
      for(const q of [.1,.24,.5,.64,.86]){const Y=y0+h*q;c.fillStyle='rgba(1,5,18,.6)';c.fillRect(x,Y+7,w,4);c.fillStyle=G;c.fillRect(x-1,Y,w+3,8);c.fillStyle='rgba(150,206,232,.2)';c.fillRect(x+w*.4,Y,w*.6+2,2)}
      c.fillStyle='rgba(1,5,18,.42)';c.fillRect(x+w*.14,y0+h*.3,w*.72,h*.15);c.strokeStyle='rgba(164,150,120,.42)';c.lineWidth=1.6;c.strokeRect(x+w*.2,y0+h*.315,w*.6,h*.12);for(let j=0;j<3;j++){c.fillStyle='rgba(164,150,120,.36)';c.fillRect(x+w*(.3+.04*j),y0+h*(.34+.028*j),w*(.4-.08*j),2.4)}
      c.fillStyle='rgba(150,206,232,.34)';c.fillRect(x+w-3,y0,3,h);neige(c,x,x+w,560-h,9,i+3,1)}c.restore()}
  const e=lt-4.34;if(e>0&&e<.5){c.save();c.translate(Math.sin(t*90)*3*(1-e*2),0);c.restore()}};
/* ---- 3 : trois jours ; quand la flamme gèle, le froid part d'elle et prend la table ---- */
const C3=cam4([[0,1.5],[2.3,1.22],[3.4,1.62],[4.3,1.55],[5.3,1.12],[7.9,1.62]],[[0,560],[2.3,540],[3.4,690],[4.3,690],[5.3,540],[7.9,560]],[[0,330],[2.3,300],[3.4,250],[4.3,250],[5.3,290],[7.9,318]]);
const n3=(p,t,lt,st,c)=>{avec(CT4.i3,'cam',C3,()=>avec(VG,'tu',true,()=>i3(p,t,lt,st,c)));const g=q01(lt,2.6,4.9),fl=1-g,Lq=tab5(LAN5.X,LAN5.V),lx=Lq[0],ly=Lq[1]-60;c.save();cadre(c,C3,lt);
  /* la chaleur bat tant qu'elle vit */lueur(c,lx,ly,300+16*Math.sin(t*11),.5*fl,'255,176,92');
  lueur(c,lx,ly,260,.7*bo(lt,2.7,.3,1.2),'190,232,248');
  const pulse=.5+.5*Math.sin(t*1.7);nuit(c,lp(.5,.74,g),[[lx,ly+20,340,.95*fl+.45*g],[430,330,420,lp(.75,.9,g)]],'#020a22',P1D.Q.vig);c.restore();
  /* le givre gagne l'objectif, depuis les vrais bords de l'image (ailes comprises) */{const k=q01(lt,3.2,7.6),wg=LB.cine.wing();if(k>0){c.save();c.globalAlpha=.85;/* il part des coins et suit le bord en tournant, en touffes serrées qui s'espacent ; rien au milieu des côtés */for(let i=0;i<120;i++){const sx=i%2?1:-1,sy=i%4<2?1:-1,z=Math.pow(h2(i,48),1.5),cote=h2(i,49)<.55,m=(1-z)*(1-z),X0=480+sx*(cote?494+wg:(494+wg)*(1-.62*z)),Y0=270+sy*(cote?284*(1-.8*z):284),vx=480-X0,vy=270-Y0,a=Math.atan2(vx*(cote?1:.5),-vy*(cote?.6:1))+(h2(i,46)-.5)*1.1,l=(26+130*m+34*h2(i,45))*Math.max(0,Math.min(1,k*1.7-z*.7));if(l>4)cristal(c,X0,Y0,a,l,(4+6*h2(i,47))*(1+.7*m),.06)}c.restore()}}};
/* ---- 4 : au ras de la glace ; sous ses pas, quelque chose d'énorme passe ; puis l'étendue, et sa lumière ---- */
const C4=cam4([[0,1.95],[2.0,2.0],[4.6,1.06],[7,1.0]],[[0,246],[2.0,290],[4.6,500]],[[0,64],[2,70],[4.6,176]]);{const A=CT4.i4,pi_=C4.y,z=C4.z;C4.y=t=>A.y-pi_(t)/z(t)}
/* l'ombre du Grand Blanc, vue à travers la glace : dos, nageoires, queue ; ses yeux s'allument un instant */
function dessousGlace(c,lt,t){const u=S1(lt,.05,2.15);if(u<=0||u>=1)return;const x=lp(-250,520,u),y=492,al=Math.min(1,u*5)*(1-q01(u,.8,1));c.save();c.beginPath();c.moveTo(-170,408);for(const q of [[130,409],[196,414],[226,424],[212,440],[250,456],[232,476],[276,498],[254,520],[290,548]])c.lineTo(q[0],q[1]);c.lineTo(-170,548);c.closePath();c.clip();c.globalAlpha=.8*al;c.translate(x,y);c.scale(1.05,.46);c.rotate(.03*Math.sin(t*2));const b=Math.sin(t*3.2)*14,g=c.createLinearGradient(-260,0,190,0);g.addColorStop(0,'rgba(2,10,36,.55)');g.addColorStop(1,'rgba(1,5,20,.98)');c.fillStyle=g;c.beginPath();c.moveTo(196,0);c.quadraticCurveTo(120,-74,0,-62);c.quadraticCurveTo(-140,-40,-250,b);c.lineTo(-330,b-70);c.lineTo(-296,b+2);c.lineTo(-330,b+74);c.lineTo(-250,b+8);c.quadraticCurveTo(-140,46,0,62);c.quadraticCurveTo(120,74,196,0);c.fill();for(const s of [-1,1]){c.beginPath();c.moveTo(70,s*50);c.quadraticCurveTo(-10,s*96,-70,s*168);c.quadraticCurveTo(-62,s*100,-30,s*54);c.fill()}
  for(const [dx,dy,r] of [[150,-26,10],[124,-40,7],[150,26,10],[122,38,7],[106,-20,4],[108,22,4]]){lueur(c,dx,dy,r*6,.55,'186,232,246');c.fillStyle='#eefbf6';c.beginPath();c.ellipse(dx,dy,r,r*.8,0,0,TAU);c.fill()}c.restore();}
/* ---------- GF : la glace cède au-dessus du Grand Blanc (intro, quatrième plan ; dans NF) ----------
   Son dos la bombe en passant : trois cassures s'ouvrent l'une après l'autre, fixes dans la plaque ; les morceaux se décalent, et la trace reste sous les pas du Veilleur. */
const GF=(()=>{const {HZ}=LB.grands,TAU_=Math.PI*2,EC=.4,PLAQUE=[[-170,408],[130,409],[196,414],[226,424],[212,440],[250,456],[232,476],[276,498],[254,520],[290,548],[-170,548]];
const tr=X=>.05+2.15*(X+250)/770,C=[[28,474,92,7,1],[112,508,104,8,2],[186,468,84,7,3]].map(([x,y,l,n,s])=>{const A=[];for(let i=0;i<n;i++){const a=(i+.55*(HZ(i,s)-.5))/n*TAU_+s,L=l*(.62+.6*HZ(i,s+4)),P=[[x,y]];let b=a;for(let k=1;k<=4;k++){b+=(HZ(i*5+k,s+6)-.5)*.75;const d=L/4*(.8+.4*HZ(i*5+k,s+7)),q=P[k-1];P.push([q[0]+Math.cos(b)*d,q[1]+Math.sin(b)*d*EC])}A.push(P)}
  /* d'un bras à l'autre : la plaque se découpe */
  const R=[];A.forEach((P,i)=>{const Q_=A[(i+1)%n],k=HZ(i,s+9)<.5?2:1;R.push([P[k],[(P[k][0]+Q_[k][0])/2+(HZ(i,s+10)-.5)*9,(P[k][1]+Q_[k][1])/2+(HZ(i,s+11)-.5)*4],Q_[k]])});
  return{x,y,s,t:tr(x),l,A:A.map((P,i)=>LB.fx.casse(P,9,2.2,s*20+i)),R:R.map((P,i)=>LB.fx.casse(P,8,1.8,s*30+i)),B:A,k:R}});
const clip=c=>{c.beginPath();PLAQUE.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip()};
function peint(c,lt){if(lt<C[0].t-.1)return;c.save();clip(c);const V=[T('glace',.05),T('glace',.44),T('glace',.99)];
  for(const z of C){const u=lt-z.t;if(u<=0)continue;const q=1-Math.pow(1-Math.min(1,u/.34),3),h=1+.55*Math.exp(-u*3);
    /* les morceaux du milieu se décalent : une face prend la lune, l'autre s'assombrit ; la cassure descend dans l'épaisseur, blanche et trouble */
    z.B.forEach((P,i)=>{const N=z.B[(i+1)%z.B.length],R=z.k[i],k=es((u-.1)/.25),dy=-2.6*h*k*HZ(i,z.s+12);poly(c,[[z.x,z.y+dy],[P[1][0],P[1][1]+dy],R[0],R[1],R[2],[N[1][0],N[1][1]+dy]],T('glace',[.7,.3,.56,.2,.64,.36][i%6],.42*k));
      const w=11*k;poly(c,[P[0],P[1],P[2],[P[2][0]+2,P[2][1]+w*.5],[P[1][0]+3,P[1][1]+w],[P[0][0]+3,P[0][1]+w]],'rgba(206,238,248,'+.2*k+')')});
    z.A.forEach((P,i)=>{const n=Math.max(2,Math.ceil(P.length*q));LB.fx.fente(c,P.slice(0,n),(j,v)=>3.1*h*q*Math.pow(1-v,.7),V,z.s*7+i,.5)});
    if(u>.12){const g=Math.min(1,(u-.12)/.2);z.R.forEach((P,i)=>LB.fx.fente(c,P.slice(0,Math.max(2,Math.ceil(P.length*g))),(j,v)=>1.7*g*(.35+.65*Math.sin(Math.PI*(.15+.7*v))),V,z.s*9+i,.5))}
    /* copeaux et poudre soufflés par la fente : ils retombent autour, et y restent */
    for(let i=0;i<16;i++){const a=HZ(i,z.s+20)*TAU_,v=26+54*HZ(i,z.s+21),vz=70+90*HZ(i,z.s+22),tf=vz/210,d=Math.min(u,tf),s=(1+2.2*HZ(i,z.s+23)),X=z.x+Math.cos(a)*v*d,Y=z.y+Math.sin(a)*v*d*EC,H=vz*d-210*d*d;if(H>.5){c.fillStyle='rgba(2,12,34,.3)';c.beginPath();c.ellipse(X,Y,s*1.2,s*.5,0,0,TAU_);c.fill()}poly(c,[[X-s,Y-H],[X-s*.2,Y-H-s*1.1],[X+s,Y-H-s*.2],[X+s*.3,Y-H+s*.5]],T('glace',.98));poly(c,[[X-s,Y-H],[X+s*.3,Y-H+s*.5],[X+s,Y-H-s*.2]],T('glace',.5))}}
  c.restore()}
return{peint}})();
const sousLui=(c,lt,t)=>{dessousGlace(c,lt,t);GF.peint(c,lt)};
const n4=(p,t,lt,st,c)=>{const A=CT4.i4,x=A.marche(lt),lv=es(avancee(lt,A.leve,.45)),px=x+36,py=A.y-104-22*lv;
  /* l'aileron, plus grand et plus proche, laisse un vrai sillage */
  avec(CT4,'i4fin',{t:[3.5,4.2,6.2,6.9],x:[960,650],y:396,sillon:190},()=>avec(A,'dessous',sousLui,()=>avec(A,'cam',C4,()=>avec(VG,'tu',true,()=>i4(p,t,lt,st,c)))));
  c.save();cadre(c,C4,lt);
  {const fx=lp(960,650,sg(lt,3.5,6.9)),up=sg(lt,3.5,4.2)*(1-sg(lt,6.2,6.9));if(up>0){eclaire(c,z=>{z.save();z.beginPath();z.rect(fx-90,280,260,118);z.clip();z.translate(fx,396+40-40*up);z.scale(2.3,2.3);z.fillStyle='#071433';z.fill(new Path2D('M-9 2C-7 -12 -2 -24 11 -32C10 -22 11 -12 17 2Z'));z.fillStyle='#17396a';z.fill(new Path2D('M4 2C3 -12 5 -24 11 -32C10 -22 11 -12 17 2Z'));z.restore()},{om:.3,re:1,w:2,src:[680,160],au:[fx,370],rc:'#f4fbf4',z:[fx-92,278,fx+172,400]});/* la neige qu'il soulève : une gerbe de poudre qui suit son dos, pas des boules */const N=[],G=[];for(let i=0;i<16;i++){const b=t*1.5+h2(i,61),u=b%1,m=i+Math.floor(b)*17;N.push([fx+6+u*92*(h2(m,62)<.2?-.35:1),396-Math.sin(u*PI)*(6+20*h2(m,63))*up,(5+9*h2(m,64))*Math.sin(PI*Math.min(1,.2+u*.8))*up,m%60])}for(let i=0;i<22;i++){const b=t*1.7+h2(i,65),u=b%1,m=i+Math.floor(b)*23;G.push([fx+8+u*110*(h2(m,66)<.25?-.4:1),395-Math.sin(u*PI)*(12+34*h2(m,67))*up,(.8+1.4*h2(m,68))*(1-u*.6)*up,m+u*6])}LB.matiere.nuage(c,'glacee',N,.86,.85*up);LB.matiere.grains(c,'glacee',G,.98,.95*up)}}
  /* le pays s'assombrit ; sa lanterne seule le tient, puis elle l'ouvre d'un coup */
  const R0=170+10*Math.sin(t*8),R=lp(R0,620,Math.pow(lv,.7));nuit(c,lp(.42,.62,q01(lt,3.6,5.2))*(1-.35*lv),[[px,py+50,R,.98],[690,170,330,.85]],'#030d2c',P1D.Q.vig);
  if(lv>0){lueur(c,px,py,lp(80,360,lv),.26*lv,'255,196,116');/* elle éclaire vraiment la neige à ses pieds ; ses rayons restent courts et s'y perdent */LB.matiere.eclaire(c,px-14,A.y-6,300,.55*lv);rayons(c,px,py,[-.35,.15,.6,1.1,1.7,2.3,2.8,3.3,3.9,4.5,5.1],t,300,.3*lv*(1+.6*Math.exp(-Math.max(0,lt-A.leve-.4)*4)),'255,206,132',.05);const e=lt-A.leve-.25;if(e>0&&e<1.1){LB.matiere.cercle(c,px-20,A.y+4,30+620*e,(30+620*e)*.13,e/1.1,9,'or',.9)}}
  c.restore();rafale(c,t*1.4,.5,330,200,197);objectif(c,t,.6,-360,70,22)};
/* ---- 5 : la terrasse ; des dos givrés passent devant nous, il entre dans la lumière ---- */
const C5=cam4([[0,1.75],[1.6,1.55],[4.6,1]],[[0,330],[1.6,380],[4.6,480]],[[0,352],[1.6,344],[4.6,270]]);
const n5=(p,t,lt,st,c)=>{const A=CT4.i5,T0=LB.title;let titre=null;
  avec(LB,'title',(...a)=>{titre=a},()=>avec(A,'cam',C5,()=>avec(VG,'tu',true,()=>i5(p,t,lt,st,c))));
  const u=cl(lt/A.walk),x=lp(A.from,VX,1-Math.pow(1-u,1.6)),[lx,ly]=A.lune;c.save();cadre(c,C5,lt);c.translate(0,A.bas);lueur(c,lx,ly,520,.4,'210,236,244');rayons(c,lx,ly,[1.7,1.95,2.2,2.45,2.7,2.95],t,1150,.34,'206,234,244',.045);nuit(c,.5,[[x+44,VY-90,270,.98],[lx,ly,460,1],[620,330,300,.45]],'#030b28',P1D.Q.vig);c.restore();
  /* deux Frères tout près de nous, de dos, à contre-jour : la caméra passe entre eux */
  {const k=q01(lt,.0,3.4);for(const [x0,x1,s,i] of [[180,-420,2.9,1],[760,1340,3.2,2]]){const X=lp(x0,x1,k);if(X<-400||X>1320)continue;eclaire(c,z=>BR4.dessine(z,X,860,{v:i,s,dy:0,i},{pose:{hn:POSE.rest.hn,hf:POSE.rest.hf,palm:'hold'},yaw:i===1?1:0,bob:Math.sin(t*1.3+i)*2,nod:.05*Math.sin(t*1.7+i)},t),{om:.9,re:1,w:4,src:[640,60],au:[480,400],col:'#020817',rc:'#bfe2f0',z:[X-150*s,-400,X+150*s,900]})}}
  objectif(c,t,.7*(1-q01(lt,3,5))+.25,-460,90,26);
  if(titre){/* le titre prend dans un souffle de givre */const e=lt-.3;if(e>0&&e<2.4){for(let i=0;i<90;i++){const d=(e-h2(i,71)*.9)/1.3;if(d<0||d>1)continue;const X=250+460*(h2(i,71))+(h2(i,72)-.5)*90+60*d,Y=88+(h2(i,73)-.5)*70+(h2(i,74)-.3)*120*d;c.globalAlpha=(1-d)*.95;c.save();c.translate(X,Y);c.rotate(i+d*4);const s=(2+6*h2(i,75))*(1-.6*d);poly(c,[[-s,-s*.4],[s*1.4,0],[-s*.6,s*.6]],i%3?'#f6fffd':'#93d2e8');c.restore()}c.globalAlpha=1;lueur(c,lp(240,720,S1(e,0,1.1)),92,150,.6*(1-S1(e,.9,1)),'206,240,250')}c.save();c.globalAlpha=1;LB.title(...titre);c.restore()}};
return{L:[n1,n2,n3,n4,n5],tourContre,avec,bo,q01,mur,lune4}})();

return Object.assign(NF.L,{NF})})();
