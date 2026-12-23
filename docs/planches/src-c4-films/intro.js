/* ---------- intro, plans refaits : mêmes dessins, mêmes textes, mêmes durées (la musique ne bouge pas) ---------- */
const N4=(()=>{
/* ---- 1 : la route ; une lettre arrive, la neige la prend ; puis le pont, puis la tour ---- */
const A1={lettre:1.25,prise:[1.7,3.2],monte:[2.9,6.9]};
const Z1=pis([[0,2.05],[2.7,2.2],[4.6,1.95],[5.8,1.75],[7.6,1.06]]),X1=pis([[0,232],[2.7,226],[4.6,392],[5.8,470],[7.6,460]]),Y1=pis([[0,420],[2.7,424],[4.6,316],[5.8,170],[7.6,262]]);
const LX=pis([[0,-90],[.55,30,'l'],[1.0,96,'l'],[1.25,126,'d'],[1.55,121],[8,121]]),LY=pis([[0,330],[.35,392,'a'],[.75,372,'d'],[1.05,440,'a'],[1.25,441],[1.8,441],[2.7,458],[8,458]]),LR=pis([[0,-3.2],[1.05,1.4,'l'],[1.25,.34,'d'],[1.5,.2],[8,.2]]);
const lettre=(c,x,y,a,s)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.fillStyle='rgba(8,26,66,.4)';c.fillRect(-14,7.4,30,4);poly(c,[[-15,-10],[15,-10],[15,9],[-15,9]],PT(.95));poly(c,[[-15,9],[15,9],[3,-1],[-3,-1]],PT(.72));poly(c,[[-15,-10],[15,-10],[2,2],[-2,2]],PT(.99));brise(c,[[-15,-10],[0,2],[15,-10]],PT(.44),1.1);c.fillStyle=EN(.2);c.beginPath();c.arc(0,1.4,3.6,0,TAU);c.fill();c.fillStyle=EN(.75);c.beginPath();c.arc(-.8,.6,1.4,0,TAU);c.fill();c.restore()};
/* congère qui monte contre une borne : dos clair, creux d'ombre */
const congere=(c,x,y,w,h,k)=>{if(k<=.01)return;const H=h*k,W=w*(.72+.28*k),D0=[[x-W*1.5,y+4],[x-W*.95,y-H*.22],[x-W*.4,y-H*.78],[x+W*.05,y-H],[x+W*.42,y-H*.86],[x+W*.7,y-H*.42],[x+W*1.25,y-H*.06],[x+W*1.9,y+5]],P=()=>{c.beginPath();c.moveTo(...D0[0]);for(let i=1;i<7;i++){const q=D0[i],n=D0[i+1];c.quadraticCurveTo(q[0],q[1],(q[0]+n[0])/2,(q[1]+n[1])/2)}c.lineTo(...D0[7]);c.quadraticCurveTo(x,y+6+H*.16,...D0[0])};
  P();c.fillStyle=lg(c,x-W,y,x+W,y-H*.6,[[0,T('neige',.94)],[.5,T('neige',.98)],[.78,T('neige',.7)],[1,T('neige',.55)]]);c.fill();c.save();P();c.clip();c.fillStyle=T('neige',.5,.34);c.beginPath();c.moveTo(x+W*.3,y-H*1.1);c.quadraticCurveTo(x+W*.62,y-H*.5,x+W*.34,y+8);c.lineTo(x+W*2,y+8);c.lineTo(x+W*1.4,y-H);c.fill();c.fillStyle=T('neige',.72,.5);c.beginPath();c.moveTo(x-W*1.6,y+7);c.quadraticCurveTo(x-W*.3,y-H*.1,x+W*.5,y+7);c.fill();c.restore();c.beginPath();c.moveTo(x-W*.7,y-H*.5);c.quadraticCurveTo(x-W*.2,y-H*1.02,x+W*.3,y-H*.92);c.strokeStyle=T('neige',1);c.lineWidth=1.5;c.stroke()};
const n1=(p,t,lt,st,c)=>{c.save();cadre(c,Z1(lt),X1(lt),Y1(lt));planTour(c,t,0);
  c.drawImage(Q.t4z,CT4.i1.tw[0]-80,CT4.i1.tw[1]-392*.8,160,336);c.drawImage(Q.falz,-E,314,440,250);
  const k=e3(S1(lt,.2,4.4)),g=e3(S1(lt,A1.prise[0],1.5)),tr=lt>1.25&&lt<2.6?Math.sin(lt*31)*.05*(1-S1(lt,1.3,1.3)):0;
  /* les bornes, de loin en près : la neige monte, les dernières ne dépassent plus */
  congere(c,166,361,17,16,k);congere(c,160,409,22,26,k);congere(c,101,393,30,25,k*.95);
  if(lt<2.75)lettre(c,LX(lt),LY(lt),LR(lt)+tr,.92);
  congere(c,108,460,40,46,Math.max(k*.4,g));congere(c,14,434,46,38,k*.9);congere(c,62,516,70,58,k*.8);
  if(lt>1.2&&lt<1.7)paquets(c,122,436,lt-1.24,30,71);
  rafale(c,t,.9*(1-S1(lt,3.2,1.6))+.25,340,170,91);G4.neigeAir(c,t*1.1,0);c.restore();vig4(c)};
piece('t4z',()=>CI.tourFine(0),['i1']);piece('falz',()=>CI.falaiseFine(),['i1']);
/* ---- 2 : le registre d'abord, puis ceux qui le veillent ; l'un relève la tête, l'autre s'endort et sursaute ---- */
const Z2=pis([[0,2.5],[1.6,2.3],[3.2,1.8],[4.9,1.78],[7,1.4]]),X2=pis([[0,192],[1.6,214],[3.2,330],[4.9,424],[7,350]]),Y2=pis([[0,318],[1.6,322],[3.2,346],[7,342]]);
const F2=[
  {pen:pis([[0,.09],[3.1,.09],[3.55,-.03,'d'],[5.0,-.04],[5.6,.1],[7,.09]]),nod:pis([[0,.04],[3.0,.04],[3.45,-.16,'d'],[4.9,-.15],[5.5,.06],[7,.04]]),ecrit:t=>t<3.05||t>5.7,leve:pis([[3.05,0],[3.4,13,'d'],[5.2,12],[5.7,0]])},
  {pen:pis([[0,.09],[4,.1],[7,.09]]),nod:pis([[0,.03],[7,.05]]),ecrit:()=>true,leve:()=>0},
  {pen:pis([[0,.09],[2.2,.11],[4.2,.2],[4.36,.0,'d'],[4.8,.06],[5.4,.1],[7,.09]]),nod:pis([[0,.05],[2.2,.1],[3.0,.16],[3.3,.13],[4.2,.33],[4.34,-.14,'d'],[4.7,-.04],[5.4,.05],[7,.05]]),ecrit:t=>t<2.6||t>5.1,leve:pis([[4.2,0],[4.34,16,'d'],[4.9,5],[5.1,0]])}];
const coin=(c,t,lt)=>{/* une page se soulève au courant d'air, et retombe */const u=Math.max(0,bo(lt,.35,1.5))*.52+.05*Math.sin(t*5)*bo(lt,.35,1.5),x=88,y=300;if(u<.02)return;const X=x+58-58*u*1.25,Y=y-24-38*Math.sin(u*2.2);c.fillStyle=PT(.62);c.beginPath();c.moveTo(x-3,y-13);c.quadraticCurveTo(x+18,y-32-u*20,X,Y-14);c.lineTo(X+3,Y);c.quadraticCurveTo(x+22,y-18-u*18,x,y+1);c.fill();c.fillStyle=PT(.98);c.beginPath();c.moveTo(x-3,y-13);c.quadraticCurveTo(x+18,y-32-u*20,X,Y-14);c.lineTo(X+.8,Y-9);c.quadraticCurveTo(x+19,y-27-u*19,x-2,y-8);c.fill()};
const n2=(p,t,lt,st,c)=>{const A=CT4.i2,LU=P1D.LU,l0=LU[0];c.save();cadre(c,Z2(lt),X2(lt),Y2(lt));P3.SALLE.fond(c,t,{vx:-3e3,lan:0});c.drawImage(Q.regz,88-104,432-184,210,200);coin(c,t,lt);LU[0]=480;
  [[258,430,0,.94],[388,433,1,.98],[522,437,2,1.02]].forEach(([x,y,v,s],i)=>{const f=F2[i],w=f.ecrit(lt)?1:0,cy=((t*1.1+i*.7)%A.cyc)/A.cyc,wr=Math.sin(cy*TAU)*4*w,lift=(cy>.86?Math.sin((cy-.86)/.14*Math.PI)*6*w:0)+f.leve(lt)+(w?Math.abs(Math.sin(t*15+i))*.9:0),k=s*.92,tr=i===2&&lt>4.3&&lt<4.8?Math.sin(lt*46)*.9:0;
    const o=BR4.dessine(c,x,y,{v,s,dy:0,i},{pose:{hn:[-50+wr+tr,-64-lift],hf:[-15,-60],palm:'down'},penche:f.pen(lt)+.012*Math.sin(cy*TAU)*w,nod:f.nod(lt)+.01*Math.sin(t*1.7+i)},t);c.drawImage(Q.ecr,x-72*s-66*k,y+4-128*k,130*k,140*k);
    if(o.hand)plumette(c,o.hand[0]-7*s,o.hand[1]+7*s,.42+.05*Math.sin(cy*TAU*3)*w-.2*S1(f.leve(lt),0,12),s*.95);const b=i===0&&lt>3.4&&lt<5.2?(lt-3.55)/1.1*1.1:i===2&&lt>4.3&&lt<5.6?lt-4.36:(t+i*1.1)%3.1;if(o.mouth)G4.buee(c,o.mouth,b,1)});LU[0]=l0;
  paquets(c,512,330,lt-4.3,46,63);
  P3.SALLE.devant(c,t);c.restore();vig4(c)};
piece('regz',registre4,['i2']);
/* ---- 3 : trois jours ; la même page, l'encre qui pâlit, la lanterne qui gèle ---- */
/* jours : écriture [début, fin], lignes de départ et d'arrivée, puis la feuille part et une neuve vient */
const J3=[{e:[0,1.45],l:[11,16],pousse:1.6,vient:2.2,enc:0},{e:[2.95,4.1],l:[0,16],pousse:4.22,vient:4.72,enc:1},{e:[5.35,7.75],l:[0,5],enc:2}],ENC3=['#33587c','#7196ae','#b4c9d0'],F3=[610,360];
const rep3=(c,x,y,a)=>{c.translate(x,y);c.transform(1,0,-.3,.68,0,0);c.rotate(a)};
const vide3=()=>LB.cacheLayer(400,300,c=>{feuille4(c,200,150,0,250,330,.99,null,40,0)},{jet:true,k:kM(1.4)});
const encre3=i=>LB.cacheLayer(250,330,c=>{ecrit(c,20,28,208,16,18,ENC3[i],40,null,1.7)},{jet:true,k:kM(1.4)});
const feuille3=(c,x,y,a,jour,l)=>{/* la feuille, et ses lignes jusqu'à l */c.save();c.translate(x,y);c.transform(1,0,-.3,.68,0,0);c.rotate(a);c.transform(1,0,.3/.68,1/.68,0,0);c.drawImage(Q.vide3,-200,-150,400,300);c.restore();
  if(l<=0)return;c.save();rep3(c,x,y,a);const I=Q['enc3'][jour],n=Math.floor(l),f=l-n,k=I.height/330;c.save();c.beginPath();c.rect(-125,-165,250,28+n*18-11);if(f>0)c.rect(-125,-165+28+n*18-11,20+212*f,20);c.clip();c.drawImage(I,-125,-165,250,330);c.restore();c.restore()};
const HX3=pis([[1.45,700],[1.62,706],[1.7,706],[2.05,470,'a'],[2.12,470],[2.42,960],[2.5,960],[2.88,706,'d'],[2.95,560]]);
const n3=(p,t,lt,st,c)=>{let j=0;while(j<2&&lt>=J3[j].vient+.42)j++;const J=J3[j],ea=J.pousse!=null?S1(lt,J.pousse,.36):0,po=ea*ea*(3-2*ea);
  const z=pis([[0,1.12],[4.2,1.05],[5.3,1.1],[7.9,1.34]])(lt),fx=pis([[0,560],[4.4,520],[7.9,560]])(lt),fy=pis([[0,310],[4.4,300],[7.9,300]])(lt);
  /* le jour passe : la fenêtre s'éclaire et s'éteint, sa flaque traverse la table */
  const D0=[-1.1,2.35,4.9][j],D1=[2.35,4.9,9.4][j],dj=S1(lt,D0,D1-D0),jour=Math.pow(Math.sin(Math.PI*dj),.7),sx=lp(250,-330,dj);
  c.drawImage(Q.mur,-E,0,1300,270);c.fillStyle='rgba(3,10,34,'+(.42*(1-jour))+')';c.fillRect(-E,0,1300,270);
  c.save();cadre(c,z,fx,fy);c.drawImage(Q.tabn,-E,196,1300,380);
  c.save();c.beginPath();c.rect(-E,230,1300,360);c.clip();c.globalAlpha=.2*jour;for(let i=0;i<4;i++)poly(c,[[700+i*62+sx,206],[752+i*62+sx,204],[634+i*85+sx*1.25,590],[560+i*85+sx*1.25,590]],T('glace',.85));c.restore();
  /* la pile grandit d'une feuille par jour */
  feuille3(c,296,338,.07,0,16);
  for(let i=0;i<j;i++)feuille3(c,296+(i+1)*9,338-(i+1)*5,.05-.05*i,i,16);
  /* la feuille du jour : écrite, poussée sur la pile ; la neuve arrive tirée par la main */
  const l=J.l[0]+(J.l[1]-J.l[0])*(j===2?pis([[5.35,0],[6.1,.6],[7.75,1]])(lt):S1(lt,J.e[0],J.e[1]-J.e[0]));
  if(J.pousse==null||lt<J.pousse+.36){const X=lp(F3[0],296+(j+1)*9,po),Y=lp(F3[1],338-(j+1)*5,po);feuille3(c,X,Y,lp(.04,.05-.05*j,po)-.1*Math.sin(Math.PI*po),j,l)}else feuille3(c,296+(j+1)*9,338-(j+1)*5,.05-.05*j,j,16);
  const v=J.vient!=null?S1(lt,J.vient,.42):0,ve=1-Math.pow(1-v,2.4);if(v>0)feuille3(c,lp(990,F3[0],ve),lp(610,F3[1],ve),lp(-.34,.04,ve),0,0);
  /* la lanterne : le premier jour elle brûle ; le givre monte, la flamme se fige */
  const ge=e3(S1(lt,2.3,3.1)),fl=1-e3(S1(lt,2.6,2.3));
  c.save();c.translate(884,152);c.scale(1.55,1.55);c.drawImage(Q.fm3,-48,-34,96,150);
  if(fl>.02){const q=(.86+.1*Math.sin(t*11)+.05*Math.sin(t*23))*(.45+.55*fl);c.save();c.globalAlpha*=Math.min(1,fl*1.6);c.fillStyle='rgba(255,186,104,.32)';poly(c,[[-25,21],[25,21],[22,87],[-22,87]],c.fillStyle);c.translate(1,80);c.scale(q,q);for(const [d,col] of [['M0 0Q-17 -20 -6 -36Q-3 -42 1 -52Q3 -38 10 -30Q17 -16 0 0Z','#f08a34'],['M1 -2Q-9 -16 -2 -28Q1 -34 3 -42Q4 -32 8 -26Q12 -14 1 -2Z','#ffc45c'],['M2 -6Q-3 -14 2 -24Q7 -16 2 -6Z','#fff3c4']]){c.fillStyle=col;c.fill(new Path2D(d))}c.restore()}
  if(ge>0){const y=lp(108,-34,ge);c.save();c.beginPath();c.moveTo(-50,120);for(let i=0;i<=10;i++)c.lineTo(-50+i*10,y+(i%2?-7:5));c.lineTo(50,120);c.clip();c.drawImage(Q.fgel,-48,-34,96,150);c.restore();if(ge<.84)for(let i=0;i<5;i++)cristal(c,-24+i*12,y+4,(i-2)*.22,(7+5*Math.sin(t*6+i*2)),2,.1)}
  c.restore();
  if(fl>.02){c.save();c.globalAlpha=.3*fl*(.9+.1*Math.sin(t*11));poly(c,[[800,262],[958,256],[900,330],[720,342]],'rgba(255,176,92,.5)');poly(c,[[832,268],[930,264],[880,306],[780,314]],'rgba(255,206,130,.6)');c.restore()}
  /* la main : elle suit la ligne, pousse la feuille, tire la neuve */
  const ligneP=(u)=>{const n=Math.min(Math.floor(u),15),f=u-n,q=new DOMPoint(-105+206*f,-137+n*18).matrixTransform((()=>{c.save();c.setTransform(1,0,0,1,0,0);rep3(c,F3[0],F3[1],.04);const m=c.getTransform();c.restore();return m})());return[q.x,q.y]};
  let M;const bord=(x,y)=>[x+104,y+26];
  const ecr=lt>=J.e[0]&&lt<J.e[1];
  if(ecr){M=ligneP(l);const v3=j===2?.6+.9*S1(lt,6,1.5):1.2;M=[M[0]+Math.sin(t*(j===2?19:27))*v3,M[1]+Math.sin(t*(j===2?23:33))*v3-((l%1)<.05?5:0)]}
  else if(lt<J.e[0]){const u=e3(S1(lt,J.e[0]-.12,.12)),a=bord(F3[0],F3[1]),b=ligneP(J.l[0]);M=[lp(a[0],b[0],u),lp(a[1],b[1],u)]}
  else if(J.pousse==null){M=ligneP(l);M[1]-=0}
  else if(lt<J.pousse+.36){const a=ligneP(15.98),b=bord(F3[0],F3[1]),u=e3(S1(lt,J.e[1],J.pousse-J.e[1]));M=lt<J.pousse?[lp(a[0],b[0],u),lp(a[1],b[1],u)-14*Math.sin(Math.PI*u)]:bord(lp(F3[0],296+(j+1)*9,po),lp(F3[1],338-(j+1)*5,po))}
  else if(lt<J.vient){const u=e3(S1(lt,J.pousse+.36,J.vient-J.pousse-.36)),b=bord(296+(j+1)*9,338-(j+1)*5);M=[lp(b[0],1094,u),lp(b[1],636,u)-30*Math.sin(Math.PI*u)]}
  else M=bord(lp(990,F3[0],ve),lp(610,F3[1],ve));
  c.drawImage(Q.main,M[0]-40,M[1]-190,500,530);
  {const r=rn(8);c.fillStyle=T('neige',1,.8);c.beginPath();for(let i=0;i<26;i++){const k=(t*(.03+.05*r())+r())%1,x=520+r()*560-k*120+Math.sin(t*.8+i)*9,y=40+k*430,z9=(.8+r()*1.5)*Math.sin(k*Math.PI);c.moveTo(x+z9,y);c.arc(x,y,Math.max(.1,z9),0,TAU)}c.fill()}
  c.restore();vig4(c)};
piece('tabn',()=>table3(1),['i3']);piece('vide3',vide3,['i3']);piece('enc3',()=>[encre3(0),encre3(1),encre3(2)],['i3']);piece('fm3',()=>CI.fanal(0),['i3']);
/* ---- 4 : au ras de la glace, le premier pas dans la neige ; puis l'étendue, la tour, et lui qui lève sa lanterne ---- */
const Z4=pis([[0,2.3],[1.9,2.25],[4.5,1],[7,1]]),X4=pis([[0,232],[1.9,262],[4.5,480]]),Y4=pis([[0,392],[1.9,392],[4.5,270]]);
const VX4_=pis([[0,96],[5.05,560,'l']]),AIL=[3.7,4.4,6.0,6.8];
const n4=(p,t,lt,st,c)=>{const A=CT4.i4,q=Q,[tx,tby]=A.tw,ts=.3,x=VX4_(lt),va=lt<5.05;c.save();cadre(c,Z4(lt),X4(lt),Y4(lt));dehors(c,t);
  c.drawImage(q.m1,-E-60-((t*3)%50),tby-2,1560,120);c.drawImage(q.pit,tx-150*ts,tby-14*ts,300*ts,240*ts);c.drawImage(q.pit,tx-250,tby-6,120,110);pontVers(c,tx,tby,ts,600);c.drawImage(q.t4,tx-100*ts,tby-392*ts,200*ts,420*ts);c.drawImage(q.m1,-E-160+((t*2)%60),tby+18,1560,110);
  c.drawImage(q.loin,-E,338,1300,100);const F=CT4.i4fin,t0=F.t;F.t=AIL;aileron4(c,lt,t);F.t=t0;c.drawImage(q.ser,-E,126,440,300);c.drawImage(q.solz,-E,392,1300,150);
  let k=0;for(let fx=A.ice+20;fx<x-6;fx+=A.step,k++){const d=S1(x-6-fx,0,14);pasV(c,fx,A.y+(k%2?5:-1),d);const tf=(fx+6-96)/464*5.05;{const e=lt-tf;if(e>0&&e<.6){const q=rn(31+k);c.fillStyle=T('neige',1,.95*(1-e/.6));c.beginPath();for(let i=0;i<9;i++){const a=-Math.PI*(.12+.76*q()),v=16+q()*30,px=fx+4+Math.cos(a)*v*e*1.6,py=A.y+Math.min(3,Math.sin(a)*v*e*2+130*e*e),z=.9+q()*1.7;c.moveTo(px+z,py);c.arc(px,py,z,0,TAU)}c.fill()}}}
  chaud4(c,x+34,A.y+4,1);ombreV(c,x,A.y+1,A.s);c.save();c.translate(x,A.y);c.scale(A.s,A.s);const le=lt>5.45;LB.drawWatcher(c,0,0,va?'walk':le?'raise':'idle',t,{id:3,k:le?e3(S1(lt,5.45,.5)):1,vit:va?112:undefined});c.restore();
  if(!va)G4.buee(c,[x+18,A.y-62],(lt-5.15)%1.5,-1);
  rafale(c,t,.55+.35*bo(lt,3.4,2.6),420,120,93);G4.neigeAir(c,t*.8,0);c.restore();vig4(c)};
piece('solz',sol5,['i4']);
/* ---- 5 : il entre sur la terrasse ; les Frères parlent entre eux, deux par deux, sans le voir ---- */
const Z5=pis([[0,1.2],[1,1.17],[4.4,1]]),X5=pis([[0,400],[1,412],[4.4,480]]),Y5=pis([[0,338],[1.2,336],[4.4,270]]);
const n5=(p,t,lt,st,c)=>{const A=CT4.i5,u=cl(lt/A.walk),x=lp(A.from,VX,1-Math.pow(1-u,1.6)),y=VY,k=ez(cl(lt/1.4));
  c.fillStyle='#07102e';c.fillRect(-E,0,1300,A.bas+2);const LU=P1D.LU,l0=LU.slice();[LU[0],LU[1]]=A.lune;c.save();cadre(c,Z5(lt),X5(lt),Y5(lt));c.translate(0,A.bas);P1D.decor(c,t,0,{pull:0,open:0,lt:0,voute:Q.cielT,mats:A.mats},x+48,1e5);
  /* celui qui parle se penche et montre, l'autre écoute et hoche ; au bout de la phrase ils échangent */
  FRERES.forEach((b,i)=>{const pair=i%2===0,n=i>>1,cy=((t*.42+n*.37)%1),dit=pair?(cy<.5?Math.sin(cy*TAU):0):(cy>=.5?-Math.sin(cy*TAU):0),ec=pair?(cy>=.5?-Math.sin(cy*TAU):0):(cy<.5?Math.sin(cy*TAU):0),g=dit*(.7+.3*Math.sin(t*6.4+i)),R0=POSE.rest,w=.85*Math.pow(cl(1-Math.abs(b.wx-x-48)/190),1.2);
    const o=BR4.dessine(c,b.wx,BY,{v:b.v,s:b.s,dy:b.dy,i},{pose:{hn:[R0.hn[0]-16*g,R0.hn[1]-30*g],hf:R0.hf,palm:g>.3?'up':'hold'},yaw:pair?0:1,bob:g*1.4,penche:(pair?-1:1)*(-.05*dit)+(pair?-1:1)*.02*ec,nod:.09*Math.sin(t*7.4+i)*dit+.13*Math.max(0,Math.sin(t*5.2+i))*ec*(i%3?1:.5),warm:w},t);if(o.mouth)G4.buee(c,o.mouth,dit>.05?(cy%.5)*2.4:3,pair?-1:1)});
  ombreV(c,x,y+1,1);LB.drawWatcher(c,x,y,u<1?'walk':'idle',t,{id:5});rafale(c,t,.7*(1-S1(lt,2.6,2))+.15,400,90,95);G4.neigeAir(c,t,0);P1D.avant(c,t,0);c.restore();LU[0]=l0[0];LU[1]=l0[1];vig4(c);
  c.save();c.translate(480,128);c.scale(1.85,1);{const g=c.createRadialGradient(0,0,30,0,0,190);g.addColorStop(0,'rgba(3,12,40,'+.62*k+')');g.addColorStop(.6,'rgba(3,12,40,'+.44*k+')');g.addColorStop(1,'rgba(3,12,40,0)');c.fillStyle=g;c.fillRect(-200,-190,400,380)}c.restore();
  LB.title(c,lt,A.titre,{col:CHAPTER.color,sub:LB.chapterName(CHAPTER.n,CHAPTER.title)})};
return[n1,n2,n3,n4,n5]})();
