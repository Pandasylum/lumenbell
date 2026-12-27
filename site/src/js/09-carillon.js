/* ---------- CARILLON : la page des hauts faits (planche docs/planches/succes.html, validée le 22 déc. 2026) ----------
   Une page par groupe de LB.FEATS (compétences, un chapitre par tour ouverte, longue haleine, veillées). Une baie de clocher ouverte sur le pays du chapitre,
   ses cloches (LB.cloches) pendues aux poutres, le texte centré sur l'appui, les pages en bas. Le fond est cuit une fois par page et par taille (lieu) ;
   rien ne se redessine tant qu'aucune cloche ne se balance. Chaque cloche porte un bouton transparent : souris, doigt, clavier, manette, lecteur d'écran.
   carillon(box) : box = #hfeat. Renvoie {open, close, layout, texts}. */
const carillon=(()=>{const {TAU,cl,lp,rn,lg,poly,B,mx,css,ramp,teinte,recif,crete,lune,nuee}=LB.vol,{PG,sprite,pose:cloche}=LB.cloches,F=LB.feats;
const T_={swing:{dur:2.2,amp:.26,speed:7.4},entree:{pas:.05,amp:.11},retard:.16};   /* balancement (s, rad, rad/s) ; ouverture d'une page : écart entre cloches (s), élan ; retard du battant (s) */
/* le pays derrière la baie : ciel, crêtes et nuées (R, 6 tons), lune (lu), pierre (P, 6 tons), sol */
const N1=['#0b1024','#16203f','#2c3a63','#53648f','#93a4cb','#dfe7fa'];
const LIEU={
 k:{ciel:[[0,'#0a1026'],[.5,'#1d2a55'],[.85,'#51659b'],[1,'#8fa0cc']],R:N1,lu:['#fdfbf3','#dfe3ef','#aab4d2','#6f7ca6'],P:['#0b0f20','#161d36','#28314f','#434f76','#7784ad','#cdd7f2'],sol:'tours'},
 1:{num:1,ciel:[[0,'#120c2a'],[.45,'#3d2a5c'],[.8,'#96587c'],[1,'#e0977f']],R:['#160f2c','#2c1f48','#54396e','#8a5f8c','#c795a4','#ffe0cc'],lu:['#fbeae6','#e6c5cc','#b98fae','#7e5d8c'],P:['#140c1e','#251833','#40294c','#644468','#98708a','#efc9bd'],sol:'pont'},
 2:{num:1,ciel:[[0,'#061a26'],[.5,'#124049'],[.85,'#3d8383'],[1,'#8cc2b2']],R:['#06181f','#0f2f38','#235358','#4b8783','#94c4b6','#e6faef'],lu:['#f3fbf2','#cfe7dc','#93bdb6','#548a8c'],P:['#07161c','#11282f','#214248','#3b6568','#74a09c','#d2efe4'],sol:'recifs'},
 3:{num:1,ciel:[[0,'#0a1712'],[.5,'#1d3a2b'],[.85,'#5a7d55'],[1,'#a9bd85']],R:['#0a1611','#172c20','#315039','#5f8158','#a4bd86','#f0f7d2'],lu:['#fbfae6','#e2e6bf','#aebb8d','#71875f'],P:['#0c140f','#1a271c','#2f402e','#4c6146','#84977a','#dbe6c4'],sol:'bois'},
 4:{num:1,ciel:[[0,'#071634'],[.5,'#15376b'],[.85,'#4a82bb'],[1,'#a9d0ea']],R:['#0a1a3a','#173463','#33619a','#6b9dcb','#b3d7ef','#ffffff'],lu:['#ffffff','#e6eff8','#b1c9e2','#6f93bd'],P:['#0b1730','#172a50','#2c4677','#4d6da3','#8db0d8','#eaf6ff'],sol:'glace',neige:1},
 5:{num:1,ciel:[[0,'#14161c'],[.45,'#353941'],[.8,'#7b7f86'],[1,'#b5b6b7']],R:['#15171c','#2a2d34','#4b4f57','#7d8188','#b4b6b8','#f0efec'],lu:['#fbfaf6','#dfdfdd','#b3b5b8','#7c8087'],P:['#101217','#1f2127','#373a42','#5b5f68','#92959c','#e2e2e0'],sol:'cendre'},
 6:{num:1,ciel:[[0,'#0d0820'],[.45,'#2b1c50'],[.8,'#6a4c9a'],[1,'#b08ed0']],R:['#0e0922','#20163f','#40306c','#6e559f','#ab91d0','#eee2fb'],lu:['#f8f1fd','#dccdee','#a98fd0','#6b529b'],P:['#0f0a1e','#1d1534','#352957','#594782','#8d78b8','#dfd0f4'],sol:'rempart'}};
/* VII : l'aube blanche au-dessus des tours */
LIEU[7]={num:1,ciel:[[0,'#1a1830'],[.45,'#4d4568'],[.8,'#b7a08c'],[1,'#f3e2bb']],R:['#1b1729','#2f2a40','#544a5e','#8c7a78','#c9b58f','#fff3d3'],lu:['#ffffff','#fff5da','#e8d3a0','#b39a70'],P:['#15121f','#231e30','#383042','#564a58','#8c7b78','#f1e2c0'],sol:'tours'};
LIEU.L=LIEU.V=LIEU.k;
/* ---------- le lieu : une baie de clocher ouverte sur le pays du chapitre ---------- */
function pierres(c,x,y,w,h,R,o){const r=rn(o.seed);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=css(R[0]);c.fillRect(x,y,w,h);
  for(let j=0,Y=y;Y<y+h;j++){const H=o.h*(.85+r()*.3);for(let X=x-r()*o.w;X<x+w;){const L=o.w*(.6+r()*.8),u=cl((X+L/2-x)/w),v=o.lum(u,(Y-y)/h)+(r()-.5)*.09,e=o.h*.05+.4;
      poly(c,[[X+e,Y+e+r()],[X+L-e,Y+e+r()],[X+L-e,Y+H-e],[X+e,Y+H-e-r()]],css(ramp(R,v)));c.fillStyle=css(ramp(R,v+.2),.55);c.fillRect(X+e,Y+e,L-2*e,Math.max(1,o.h*.045));
      c.fillStyle=css(ramp(R,o.s>0?v+.26:v-.08),.5);c.fillRect(o.s>0?X+L-e*2:X+e,Y+e,Math.max(1,o.h*.05),H-2*e);
      if(r()<.3){c.strokeStyle=css(ramp(R,v+(r()<.5?.14:-.12)),.5);c.lineWidth=o.h*.05;c.beginPath();const a=X+L*(.2+r()*.4),b=Y+H*(.3+r()*.5);c.moveTo(a,b);c.quadraticCurveTo(a+L*.12,b-2,a+L*.25,b+1);c.stroke()}X+=L}Y+=H}
  B(c,null,[x,y,w,h],Math.round(w*h/(o.h*o.h*2)),css(R[0],.2),o.seed+3,.1,o.h*1.6,o.h*.16);c.restore()}
function neigeSur(c,x0,x1,y,e,seed){const r=rn(seed),p=[[x0,y+e*.4]],n=Math.max(4,Math.round((x1-x0)/(e*2.4)));for(let i=0;i<=n;i++)p.push([lp(x0,x1,i/n),y-e*(.5+r()*.6)*(i&&i<n?1:.3)]);for(let i=n;i>=0;i--)p.push([lp(x0,x1,i/n),y+e*(.15+r()*.55)]);
  poly(c,p,'#a9c9e6');c.save();c.translate(0,-e*.22);poly(c,p.map(q=>[q[0],q[1]>y?y+(q[1]-y)*.35:q[1]]),'#f4fbff');c.restore()}
function lieu(c,G){const {W,H,g,u,bx0,bx1,yB}=G,P=LIEU[g],hz=yB*.78,mR=Math.min(yB*.34,W*.2),Mx=W*.5+Math.min(W*.24,yB*.55),My=yB*.36,w=bx1-bx0;
  c.fillStyle=lg(c,0,0,0,hz,P.ciel);c.fillRect(0,0,W,H);const r=rn(11);for(let i=0;i<110;i++){c.fillStyle='rgba(240,240,255,'+(.15+r()*.6)+')';c.fillRect(r()*W,r()*r()*hz*.8,r()<.88?1.2:2.2,1.2)}
  B(c,null,[0,hz*.1,W,hz*.6],34,css(P.R[4],.05),41,-.05,W*.18,yB*.03);
  lune(c,Mx,My,mR,P.lu,9);
  const banc=(x,y,w,h,s,k)=>{const e=LB.cacheLayer(w,h,q=>{nuee(q,{w,h,z:h*.3,R:P.R,seed:s,b:k,lx:Mx-x,larg:W*.4,dos:1});q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,h*.42,0,h*.86,[[0,'rgba(0,0,0,0)'],[1,'#000']]);q.fillRect(-2,-2,w+4,h+4);q.fillStyle=lg(q,0,0,w,0,[[0,'#000'],[.04,'#000'],[.28,'rgba(0,0,0,0)'],[.72,'rgba(0,0,0,0)'],[.96,'#000'],[1,'#000']]);q.fillRect(-2,-2,w+4,h+4)},{jet:1});c.drawImage(e,x,y,w,h);e.width=0};
  banc(bx0-w*.1,yB*.34,w*.62,yB*.17,5,.42);banc(Mx-mR*.3,yB*.43,w*.5,yB*.14,8,.46);
  const L2=teinte(P.R,P.ciel[2][1],.45),L3=teinte(P.R,P.ciel[2][1],.2);
  if(P.sol!=='recifs'){crete(c,0,W,hz*.86,yB*.13,P.num?23+g:11,L2,Mx,hz*1.2);crete(c,0,W,hz*.97,yB*.09,29,L3,Mx,hz*1.25)}
  c.fillStyle=lg(c,0,hz*.7,0,hz*1.05,[[0,css(P.ciel[2][1],0)],[1,css(P.ciel[2][1],.75)]]);c.fillRect(0,hz*.7,W,H);
  const tr=(x,h,v)=>LB.da.fleche(c,x,hz*1.08,hz*1.08-h,css(ramp(P.R,v)),css(P.R[0])),mer=(y,z,s,b)=>{c.save();c.translate(0,y);nuee(c,{w:W,h:H-y,z,R:P.R,seed:s,b,lx:Mx,larg:W*.42,dos:2});c.restore()};
  if(P.sol==='tours'){[[.2,.5,.3],[.34,.36,.4],[.43,.27,.48],[.8,.42,.36]].forEach(([x,h,v])=>tr(bx0+w*x,yB*h,v));mer(hz*.93,yB*.05,5,.3);mer(hz*1.06,yB*.07,17,.2)}
  else if(P.sol==='pont'){tr(bx0+w*.17,yB*.52,.22);mer(hz*.95,yB*.05,5,.32);
    const y=hz*.97,a=w*.115,R3=P.R;c.fillStyle=css(R3[1]);c.fillRect(0,y,W,yB*.052);c.beginPath();for(let x=bx0+w*.04;x<W+a;x+=a){c.moveTo(x-a*.5,y);c.lineTo(x-a*.5,H);c.lineTo(x-a*.38,H);c.lineTo(x-a*.38,y+yB*.2);c.quadraticCurveTo(x-a*.36,y+yB*.05,x,y+yB*.05);c.quadraticCurveTo(x+a*.36,y+yB*.05,x+a*.38,y+yB*.2);c.lineTo(x+a*.38,H);c.lineTo(x+a*.5,H);c.lineTo(x+a*.5,y)}c.fill();
    c.fillStyle=css(R3[4],.8);c.fillRect(0,y,W,Math.max(1.2,yB*.006));for(let x=bx0+w*.04;x<W+a;x+=a){c.fillStyle=css(R3[3],.7);c.fillRect(x+(x<Mx?a*.47:-a*.5),y+yB*.05,a*.03,H);c.strokeStyle=css(R3[3],.7);c.lineWidth=yB*.006;c.beginPath();c.moveTo(x-a*.38,y+yB*.2);c.quadraticCurveTo(x-a*.36,y+yB*.05,x,y+yB*.05);c.stroke()}mer(hz*1.16,yB*.06,17,.2)}
  else if(P.sol==='recifs'){tr(bx0+w*.2,yB*.5,.3);c.fillStyle=lg(c,0,hz,0,H,[[0,css(P.R[3])],[.3,css(P.R[2])],[1,css(P.R[0])]]);c.fillRect(0,hz,W,H);const q=rn(7);for(let i=0;i<90;i++){const y=hz+q()*q()*(H-hz),k=1-Math.min(1,Math.abs(Mx-0)/W),d=(y-hz)/(H-hz)+.12,x=Mx+(q()-.5)*W*(.25+d*1.6);c.fillStyle=css(P.R[q()<.4+k*.2?5:4],.5-.25*d);c.fillRect(x,y,W*.03*(.4+d*2)*(.4+q()),Math.max(1.2,yB*.007*d*2))}
    recif(c,bx0+w*.2,hz*1.1,w*.1,yB*.13,5,1,P.R,P.R[2]);recif(c,bx0+w*.86,hz*1.12,w*.12,yB*.24,12,-1,P.R,P.R[2]);recif(c,bx0+w*.52,hz*1.2,w*.08,yB*.09,19,1,P.R,P.R[1])}
  else if(P.sol==='bois'){tr(bx0+w*.36,yB*.4,.42);mer(hz*.98,yB*.045,5,.3);
    [[.07,.9,.17],[.25,.55,.3],[.6,.5,.32],[.93,1,.14],[.79,.62,.26]].forEach(([x,k,v],i)=>{const X=bx0+w*x,q=w*.022*k*1.5,s=X<Mx?1:-1,q2=rn(60+i),top=-10,bot=hz*1.12+yB*.1*k,T0=css(ramp(P.R,v)),S=new Path2D();S.moveTo(X-q*2.4,bot);S.quadraticCurveTo(X-q*.9,bot-yB*.12*k,X-q*.8,hz*.6);S.lineTo(X-q*.55,top);S.lineTo(X+q*.55,top);S.lineTo(X+q*.8,hz*.6);S.quadraticCurveTo(X+q*.9,bot-yB*.12*k,X+q*2.6,bot);S.closePath();c.fillStyle=T0;c.fill(S);
      c.save();c.clip(S);c.fillStyle=css(ramp(P.R,v+.22));c.fill(S);c.save();c.translate(-s*q*.42,-q*.2);c.fillStyle=T0;c.fill(S);c.restore();B(c,S,[X-q*2,0,q*4,bot],26,css(P.R[0],.4),70+i,1.55,yB*.12,q*.14);c.restore();
      c.strokeStyle=T0;c.lineCap='round';for(let j=0;j<3;j++){const y=yB*(.12+j*.15+q2()*.06),d=j%2?1:-1,l=w*(.05+q2()*.05)*k;c.lineWidth=q*(.55-j*.1);c.beginPath();c.moveTo(X,y+q);c.quadraticCurveTo(X+d*l*.5,y,X+d*l,y-yB*.09);c.stroke();c.lineWidth=q*.22;c.beginPath();c.moveTo(X+d*l*.5,y+q*.2);c.quadraticCurveTo(X+d*l*.7,y+yB*.01,X+d*l*1.2,y-yB*.01);c.stroke()}});mer(hz*1.14,yB*.05,17,.18)}
  else if(P.sol==='cendre'){/* le hameau au pied de la tour, sous la cendre : une seule pente, chaque maison posée dessus et enfouie au même niveau */
    tr(bx0+w*.2,yB*.52,.34);const q=rn(5),K={pierre:P.R,etole:['#5b5f67','#9a9da1','#c3c4c5','#dededc','#f2f1ee','#ffffff'],corne:P.R.slice(0,4),ombre:P.R.slice(0,3)},pente=(y,a,v,s)=>{const S=new Path2D(),n=8;S.moveTo(0,H);S.lineTo(0,y);for(let i=0;i<n;i++)S.quadraticCurveTo(W*(i+.5)/n,y-a*(.5+q()),W*(i+1)/n,y+a*(q()-.5)*.6);S.lineTo(W,H);S.closePath();c.fillStyle=lg(c,0,y-a,0,y+a*5,[[0,css(ramp(P.R,v+.2))],[.35,css(ramp(P.R,v))],[1,css(ramp(P.R,v*.4))]]);c.fill(S);B(c,S,[0,y-a,W,a*6],40,css(P.R[5],.1),s,.03,W*.1,yB*.008)};
    pente(hz*.98,yB*.02,.56,61);
    for(const [x,y,l,s] of[[.34,1.015,.05,2],[.45,1.03,.056,5],[.66,1.02,.05,9],[.76,1.035,.058,12]])LB.vol.maison6(c,bx0+w*x,hz*y,w*l,w*l*.42,s,.42,{R:K,d:bx0+w*x<Mx?1:-1});
    pente(hz*1.022,yB*.016,.5,71);
    for(const [x,y,l,s] of[[.04,1.13,.1,3],[.24,1.115,.085,7],[.56,1.12,.09,11],[.86,1.13,.1,14]])LB.vol.maison6(c,bx0+w*x,hz*y,w*l,w*l*.42,s,.34,{R:K,d:bx0+w*x<Mx?1:-1});
    pente(hz*1.105,yB*.024,.4,81);
    for(let i=0;i<150;i++){c.globalAlpha=.2+q()*.5;c.fillStyle=q()<.6?'#d9d9d6':'#8b8e94';c.beginPath();c.ellipse(q()*W,q()*yB,(.8+q()*q()*2.6)*Math.max(.8,u),(.6+q()*1.2)*Math.max(.8,u),q()*3,0,TAU);c.fill()}c.globalAlpha=1}
  else if(P.sol==='rempart'){/* la tour de la porte et son rempart : ceux des Chapitres V et VI (33-bati.js), une seule échelle */
    const K={pierre:P.R,lum:['#3a1f6a','#7b4fd0','#b98bff','#ecd8ff','#ffffff'],corne:P.R.slice(0,5),etole:P.R,ombre:P.R.slice(0,4),fer:P.P,rouille:P.P,laiton:P.P,toit:['#130b20','#2b1a45','#4b3170','#7253a0','#9f83c8','#cdbbe6','#f1eafa']},k=yB/430,X=Math.max(bx0+w*.27,W-675*k);/* sur un écran large et bas, le rempart va jusqu'au bord */
    c.save();c.translate(X,hz*1.08);c.scale(k,k);c.translate(-480,-440);LB.vol.terres6(c,480,440,.98,{k:1,R:K});c.restore();mer(hz*1.17,yB*.05,17,.2)}
  else{tr(bx0+w*.22,yB*.48,.42);const q=rn(4);[[.05,.24,.1],[.16,.13,.07],[.36,.1,.06],[.62,.12,.08],[.78,.2,.09],[.94,.3,.11]].forEach(([x,h,l],i)=>recif(c,bx0+w*x,hz*1.08,w*l,yB*h*1.3,30+i,bx0+w*x<Mx?1:-1,P.R,P.R[3]));
    for(let j=0;j<3;j++){const y=hz*(1.03+j*.09),S=new Path2D();S.moveTo(0,H);S.lineTo(0,y);for(let x=0;x<=W;x+=W/9)S.quadraticCurveTo(x+W/18,y-yB*(.02+q()*.04),x+W/9,y+yB*(q()-.5)*.02);S.lineTo(W,H);S.closePath();c.fillStyle=css(ramp(P.R,.72-j*.2));c.fill(S);c.save();c.clip(S);c.translate(0,yB*.022);c.fillStyle=css(ramp(P.R,.56-j*.18));c.fill(S);c.restore();B(c,S,[0,y,W,yB*.2],26,css(P.R[4],.16),80+j,.04,W*.08,yB*.01)}
    for(let i=0;i<130;i++){c.globalAlpha=.25+q()*.6;c.fillStyle='#fff';c.beginPath();c.arc(q()*W,q()*yB,(.7+q()*q()*2.4)*Math.max(.8,u),0,TAU);c.fill()}c.globalAlpha=1}
  c.fillStyle=lg(c,0,0,0,yB*.5,[[0,css(P.R[0],.62)],[1,css(P.R[0],0)]]);c.fillRect(0,0,W,yB*.5)
  c.fillStyle=css(P.R[0],.2);c.fillRect(0,0,W,H);
  /* piliers : face à l'ombre, tranche intérieure éclairée par la lune */
  const e=G.ep;for(const s of[1,-1]){const x=s>0?0:bx1+e,wd=s>0?bx0-e:W-bx1-e,xi=s>0?bx0-e:bx1;
    pierres(c,x,0,wd,H,P.P,{seed:s>0?31:67,h:30*u,w:62*u,s,lum:(a)=>.2+.13*(s>0?a:1-a)});pierres(c,xi,0,e,H,P.P,{seed:s>0?41:43,h:30*u,w:e*2.2,s,lum:()=>s>0?.62:.3});
    c.fillStyle=css(P.P[5],s>0?.6:.22);c.fillRect(s>0?bx0-1.6:bx1,0,1.6,H);c.fillStyle=css(P.P[0],.7);c.fillRect(s>0?xi:bx1+e-2,0,2,H)}
  /* appui de la baie : le texte se pose dessus */
  const a=G.ap;poly(c,[[bx0-e,yB+a],[bx1+e,yB+a],[bx1,yB],[bx0,yB]],css(P.P[3]));{const q=rn(9),n=11;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n-.003;poly(c,[[lp(bx0,bx1,t0),yB],[lp(bx0,bx1,t1),yB],[lp(bx0-e,bx1+e,t1),yB+a],[lp(bx0-e,bx1+e,t0),yB+a]],css(ramp(P.P,.62+.2*(1-Math.min(1,Math.abs(lp(bx0,bx1,t0)-Mx)/(w*.5)))+(q()-.5)*.08)))}}
  B(c,null,[bx0,yB,w,a],30,css(P.P[5],.2),77,0,w*.05,a*.1);c.fillStyle=css(P.P[5],.85);c.fillRect(bx0-e,yB+a-1,w+2*e,Math.max(1.4,2*u));
  pierres(c,0,yB+a,W,H-yB-a,P.P,{seed:91,h:38*u,w:90*u,s:1,lum:(x,y)=>.17-.1*y});
  c.fillStyle=lg(c,0,yB+a,0,H,[[0,css(P.P[0],.35)],[.3,css(P.P[0],.66)],[1,css(P.P[0],.86)]]);c.fillRect(0,yB+a,W,H);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,yB+a,W,5*u);
  if(P.neige)neigeSur(c,bx0-e,bx1+e,yB+a*.35,a*.6,5);
  /* poutres : dessous à l'ombre, face, dessus éclairé ; étriers */
  G.rows.forEach((R,j)=>{const y=R.y,h=G.po,x0=bx0-e*.5,x1=bx1+e*.5,W_=['#1c1524','#2e2434','#463747','#66505a','#94787a','#dcbfb0'].map(k=>mx(k,P.P[2],.32));
    c.fillStyle='rgba(0,0,0,.28)';c.fillRect(bx0,y+h*.42,w,h*.34);
    poly(c,[[x0,y-h*.5],[x1,y-h*.5],[x1,y+h*.5],[x0,y+h*.5]],css(W_[2]));poly(c,[[x0,y-h*.5],[x1,y-h*.5],[x1,y-h*.2],[x0,y-h*.2]],css(W_[4]));poly(c,[[x0,y+h*.3],[x1,y+h*.3],[x1,y+h*.5],[x0,y+h*.5]],css(W_[0]));
    c.save();c.beginPath();c.rect(x0,y-h*.5,x1-x0,h);c.clip();B(c,null,[x0,y-h*.2,w,h*.55],70,css(W_[0],.5),5+j,.01,w*.07,h*.06);B(c,null,[x0,y-h*.2,w,h*.5],44,css(W_[4],.3),15+j,.01,w*.05,h*.05);B(c,null,[x0,y-h*.5,w,h*.28],40,css(W_[5],.4),25+j,.01,w*.05,h*.05);c.restore();
    c.fillStyle=css(W_[5],.8);c.fillRect(x0,y-h*.5,x1-x0,Math.max(1,h*.06));
    for(const s of[1,-1]){const x=s>0?bx0:bx1;poly(c,[[x,y+h*.5],[x+s*h*2.1,y+h*.5],[x,y+h*2.6]],css(W_[1]));poly(c,[[x+s*h*2.1,y+h*.5],[x+s*h*1.6,y+h*.5],[x,y+h*2.1],[x,y+h*2.6]],css(W_[s>0?3:2]))}
    if(P.neige)neigeSur(c,x0,x1,y-h*.5,h*.42,40+j);
    R.x.forEach(x=>{const q=G.s;poly(c,[[x-12*q,y-h*.62],[x+12*q,y-h*.62],[x+12*q,y+h*.62],[x-12*q,y+h*.62]],css(mx('#171a2b',P.P[1],.3)));poly(c,[[x+7*q,y-h*.62],[x+12*q,y-h*.62],[x+12*q,y+h*.62],[x+7*q,y+h*.62]],css(P.P[4],.55));c.fillStyle=css(P.P[5],.7);for(const d of[-.3,.3]){c.beginPath();c.arc(x-1*q,y+h*d,1.9*q,0,TAU);c.fill()}})})}
const tr=o=>LB._(o.en,o.fr),fmt=n=>LB.lang.cur==='fr'?String(n).replace(/\B(?=(\d{3})+$)/g,'\u202f'):n.toLocaleString('en-US');
const ICO={k:'<path d="M9 6h6M6.5 10h11l-1.8 10H8.300zM12 3v3M12 12.500q3 3.500 0 5q-3-1.500 0-5"/>',L:'<path d="M2 21h20M4 21L7 9l3 12M9.500 21L13 3l3.500 18M15.500 21l3-10 3 10"/>',V:'<path d="M15.500 3.500a9 9 0 1 0 5 12.500a7.500 7.500 0 0 1-5-12.500"/>'};
const de=g=>F.liste().filter(f=>String(f.grp)===g);
return box=>{const $q=s=>box.querySelector(s),cv=$q('#hfCv'),cx=cv.getContext('2d'),info=$q('#hfInfo'),onglets=$q('.ft'),lieuDit=$q('.fh small'),B_=$q('.fb');
  let g='k',sel=null,on=false,raf=0,G=null,fond=null,cle='',sw={};const mem={};
  const page=()=>de(g),P=()=>PG[g],calme=()=>LB.motion.reduced();
  const groupes=()=>Object.keys(PG).sort((a,b)=>'k1234567LV'.indexOf(a)-'k1234567LV'.indexOf(b)).filter(x=>de(x).length);
  /* mesures selon l'écran (px à l'échelle S) : h0 bandeau du titre ; f0 à f4 corps (titre, nom, phrase, condition, onglets) ; gi, wi bloc de texte ; w4, h4, g4, b0 onglets ;
     bas : hauteur sous la baie ; ap appui, po poutre, ep épaisseur du mur ; mx pilier (part de la largeur) ; r poutres au plus ; dy texte sous l'appui */
  const MES={tel:{h0:36,f0:23,f1:21,f2:15.5,f3:14.5,gi:1,wi:880,f4:18,w4:96,h4:44,g4:7,b0:5,bas:133,ap:11,po:13,ep:22,mx:.055,min:44,r:3,dy:5},
    pc:{h0:92,f0:46,f1:46,f2:27,f3:23,gi:8,wi:1300,f4:30,w4:168,h4:72,g4:16,b0:30,bas:330,ap:34,po:30,ep:56,mx:.085,min:0,r:3,dy:20},
    droit:{h0:66,f0:24,f1:23,f2:16.5,f3:15,gi:4,wi:380,f4:17,w4:86,h4:46,g4:7,b0:14,bas:268,ap:12,po:13,ep:12,mx:.03,min:0,r:6,dy:10}};
  const PLANCHER={f2:14,f3:14,h4:44};   /* corps lisible, cible tactile (px) */
  function geom(){const W=innerWidth,H=innerHeight,droit=H>W,low=!droit&&H<=520,V=MES[droit?'droit':low?'tel':'pc'],S=droit?Math.min(W/412,H/740):low?H/412:Math.min(W/1920,H/1080),L=page(),n=L.length;
    const v=k=>Math.max(PLANCHER[k]||0,V[k]*S),plus=(k,q)=>(v(k)-V[k]*S)*q;box.classList.toggle('droit',droit);
    for(const k of['h0','f0','f1','f2','f3','gi','wi','f4','w4','h4','g4','b0'])box.style.setProperty('--'+k,v(k)+'px');
    /* une rangée d'onglets tient toujours dans l'écran */if(!droit){const m=groupes().length,z=Math.min(1,(W-12-(m-1)*v('g4'))/m/v('w4'));if(z<1){box.style.setProperty('--w4',v('w4')*z+'px');box.style.setProperty('--f4',v('f4')*z+'px')}}
    const yB=H-V.bas*S-plus('f2',1.25)-plus('f3',1.3)-plus('h4',1),ap=V.ap*S,u=low||droit?.62*S:S*1.25,ep=V.ep*S,bx0=Math.max(W*V.mx,V.min)+ep,bx1=W-bx0,po=V.po*S;
    box.style.setProperty('--lp',Math.max(56,bx0-ep)+'px');box.style.setProperty('--yi',(yB+ap+V.dy*S)+'px');
    /* autant de poutres qu'il en faut pour les plus grandes cloches */
    let best=null;for(let r=1;r<=V.r;r++){const co=Math.ceil(n/r),y0=V.h0*S+po*.5,hh=(yB-y0-3*S)/r,s=Math.min((bx1-bx0-ep*.4)/co/142,(hh-po*.7)/123,low||droit?1:1.55*S);if(!best||s>best.s*1.04)best={s,r,co,y0,hh}}
    const {s,r,y0}=best,hh=Math.min(best.hh,(s*123+po*.7)*1.45),rows=[];let i=0;const base=Math.floor(n/r),ex=n%r,pas=Math.min((bx1-bx0-ep*.4)/best.co,s*205);
    for(let j=0;j<r;j++){const m=base+(j<ex?1:0),y=y0+j*hh+(best.hh-hh)*r*.35;rows.push({y,x:Array.from({length:m},(_,k)=>W/2+(k-(m-1)/2)*pas),it:L.slice(i,i+m)});i+=m}
    return{W,H,g,u,bx0,bx1,yB,ap,ep,po,s,rows}}
  function libere(){if(G&&G.b)for(const b of G.b)b.sp.e.width=0}
  function pose(){if(!on)return;libere();G=geom();const d=LB.dpr,k=[g,G.W,G.H,d].join();cv.width=Math.round(G.W*d);cv.height=Math.round(G.H*d);
    if(cle!==k||!fond){if(fond)fond.width=0;fond=LB.cacheLayer(G.W,G.H,c=>lieu(c,G),{k:d,jet:1});cle=k}
    const vieux=document.activeElement&&document.activeElement.dataset.f;G.b=[];B_.textContent='';
    G.rows.forEach(R=>R.x.forEach((x,i)=>{const f=R.it[i],o=F.lit(f),y=R.y+G.po*.5;
      G.b.push({f,x,y,sp:sprite(f,{on:o,nue:f.s&&!o,pal:f.tiers?[F.paliers(f),F.rang(f)]:null,neige:LIEU[g].neige,k:d*G.s*1.06,jet:1})});
      const b=document.createElement('button'),w=Math.max(48,136*G.s);b.type='button';b.dataset.f=f.id;b.style.cssText='left:'+(x-w/2)+'px;top:'+(y-G.po)+'px;width:'+w+'px;height:'+(122*G.s+G.po)+'px';B_.append(b)}));
    if(vieux){const b=[...B_.children].find(b=>b.dataset.f===vieux);if(b)b.focus({preventScroll:true})}
    dessine(performance.now())}
  const angle=(f,now,lag)=>{const w=sw[f.id];if(!w)return 0;const t=(now-w.t)/1000-(lag||0),S=T_.swing;return t<0||t>S.dur?0:w.a*Math.sin(t*S.speed)*Math.pow(1-t/S.dur,2)};
  function dessine(now){raf=0;if(!on||!G)return;const d=LB.dpr,c=cx;c.setTransform(d,0,0,d,0,0);c.drawImage(fond,0,0,G.W,G.H);let bouge=false;
    for(const b of G.b){const w=sw[b.f.id];if(w){if((now-w.t)/1000>T_.swing.dur+T_.retard)delete sw[b.f.id];else bouge=true}const S=sel===b.f.id,a=angle(b.f,now);
      cloche(c,b.sp,b.x,b.y,G.s*(S?1.06:1),a,.9*(angle(b.f,now,T_.retard)-a));
      if(S){const y=b.y-G.po*.5,l=(q,k)=>poly(c,[[b.x,y-q],[b.x+q,y],[b.x,y+q],[b.x-q,y]],k);l(G.po*.46,css(LIEU[g].P[0],.8));l(G.po*.31,P().lis)}}   /* repère de la cloche choisie, sur son étrier */
    if(bouge)raf=requestAnimationFrame(dessine)}
  const lance=()=>{if(!raf&&on)raf=requestAnimationFrame(dessine)};
  function choisit(id,sonne){const f=page().find(f=>f.id===id);if(!f)return;sel=mem[g]=id;if(sonne){if(!calme())sw[id]={t:performance.now(),a:T_.swing.amp};F.sonne(F.lit(f))}texts();lance()}
  function ouvre(x){g=x;const L=page(),f=L.find(f=>f.id===mem[g])||L.find(f=>F.lit(f))||L[0];sel=mem[g]=f.id;sw={};
    if(!calme())L.forEach((f,i)=>{sw[f.id]={t:performance.now()+i*T_.entree.pas*1000,a:T_.entree.amp}});pose();texts();lance()}
  /* nom du bouton d'une cloche : titre, puis gagné ou non */
  function texts(){if(!on||!sel)return;const f=page().find(f=>f.id===sel),o=F.lit(f),cache=f.s&&!o;box.style.setProperty('--mc',P().lis);lieuDit.textContent=tr(P().n);info.classList.toggle('off',!o);
    info.querySelector('h3').textContent=F.titre(f);info.querySelector('p').textContent=cache?tr(P().n):tr(f.h);const co=info.querySelector('.co');co.textContent='';
    if(!cache){const s=document.createElement('span');s.textContent=tr(f.c);co.append(document.createElement('i'),s);
      if(f.q){const v=F.avance(f),n=F.paliers(f),r=F.rang(f),m=f.q[Math.min(n-1,r)],b=document.createElement('b');b.textContent=r>=n?fmt(v):fmt(Math.min(v,m))+' / '+fmt(m);co.append(b)}}
    for(const b of B_.children){const f=page().find(f=>f.id===b.dataset.f);b.setAttribute('aria-label',F.titre(f)+(F.lit(f)?LB._(', earned',', gagné'):LB._(', not earned yet',', pas encore gagné')));b.setAttribute('aria-pressed',String(b.dataset.f===sel))}
    for(const b of onglets.children){const L=de(b.dataset.g),n=L.filter(f=>F.lit(f)).length,Q=PG[b.dataset.g],nm=tr(Q.n);b.setAttribute('aria-pressed',String(b.dataset.g===g));b.style.setProperty('--mc',Q.lis);b.querySelector('small').textContent=n+' / '+L.length;b.title=nm;b.setAttribute('aria-label',nm+', '+n+' / '+L.length)}}
  function monte(){onglets.textContent='';for(const x of groupes()){const b=document.createElement('button');b.type='button';b.className='mbtn';b.dataset.g=x;b.innerHTML='<span>'+(PG[x].num||'<svg viewBox="0 0 24 24" aria-hidden="true">'+ICO[x]+'</svg>')+'</span><small></small>';onglets.append(b)}}
  B_.addEventListener('click',e=>{const b=e.target.closest('button');if(b)choisit(b.dataset.f,true)});
  B_.addEventListener('focusin',e=>{const id=e.target.dataset.f;if(id&&id!==sel)choisit(id,false)});
  onglets.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.g!==g)ouvre(b.dataset.g)});
  addEventListener('lb-feat',()=>{if(on){pose();texts()}});
  LB.mem.onLost(()=>{fond=null;if(on)pose()});   /* calques vidés par le navigateur : refaits */
  return{open(){on=true;monte();ouvre(g)},close(){on=false;cancelAnimationFrame(raf);raf=0;libere();G=null;if(fond)fond.width=0;fond=null;cle='';sw={};B_.textContent='';cv.width=cv.height=1},layout:pose,texts,
    /* flèches du clavier : cloche voisine */
    fleche(d){const L=page(),i=L.findIndex(f=>f.id===sel);choisit(L[(i+d+L.length)%L.length].id,true)}}}})();
