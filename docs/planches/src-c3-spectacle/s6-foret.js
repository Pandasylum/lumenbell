/* ================= 6. La forêt se referme =================
   g : 0 = la clairière de la phase I, 1 = phase II, 2 = phase III. Tout pousse des bords vers le milieu ; la place des combattants et leur fond clair restent libres ; la lune est la dernière ouverture. */
/* une branche ou une racine qui pousse : les g premiers dixièmes de sa course, le bout toujours effilé */
const crois6=(K,g)=>{if(g>=1)return K;const n=(K.length-1)*g,i=Math.floor(n),f=n-i,R=K.slice(0,i+1).map(p=>p.slice());if(i<K.length-1){const a=K[i],b=K[i+1];R.push([mel(a[0],b[0],f),mel(a[1],b[1],f),0])}const m=R.length;return m<2?null:R.map((p,j)=>[p[0],p[1],Math.max(.8,p[2]*(.35+.65*g)*(j===m-1?.12:Math.min(1,.35+(m-1-j)*.4)))])};
/* le vent et le poids : le bout bouge, le pied non */
const vent6=(K,t,a,sd)=>K.map((p,i)=>{const q=i/(K.length-1);return[p[0]+a*q*q*Math.sin(t*.8+sd+q),p[1]+a*.6*q*q*Math.sin(t*1.1+sd*2),p[2]]});
/* [phase où ça pousse, retard, plan (0 brume, 1 bois, 2 proche), points x y largeur] */
const B6=[
 /* phase II : les bords s'inclinent */
 [1,0,2,[[-40,560,96],[-6,420,74],[4,270,62],[34,130,52],[104,30,40],[210,-30,26]]],
 [1,.18,2,[[18,210,34],[70,150,28],[150,118,20],[226,122,12],[286,146,3]]],
 [1,.3,2,[[60,96,26],[150,60,20],[250,58,13],[330,84,3]]],
 [1,.05,2,[[1010,570,104],[966,430,80],[958,280,66],[936,150,54],[880,52,42],[790,-20,28]]],
 [1,.22,2,[[950,240,36],[906,176,28],[850,150,18],[800,158,10],[764,182,2.5]]],
 [1,.34,2,[[900,86,28],[830,64,20],[740,70,13],[668,98,3]]],
 [1,.1,1,[[-30,470,30],[40,432,26],[96,392,22],[130,408,17],[150,446,13],[158,476,7]]],
 [1,.25,1,[[990,476,32],[946,424,27],[900,404,20],[868,428,14],[856,466,7]]],
 [1,.12,0,[[296,440,24],[300,330,20],[288,210,17],[310,90,14],[300,-20,11]]],
 [1,.2,0,[[600,440,20],[606,320,17],[596,200,14],[612,80,12],[604,-20,9]]],
 /* phase III : elles se rejoignent au-dessus, un anneau autour de la lune */
 [2,0,2,[[70,40,44],[190,4,38],[330,14,32],[460,50,26],[560,120,20],[588,200,14],[580,270,3]]],
 [2,.12,2,[[930,130,46],[916,40,38],[850,16,30],[740,22,24],[640,56,18],[580,110,10],[548,170,2.5]]],
 [2,.24,2,[[940,250,34],[884,300,28],[836,322,18],[790,318,10],[752,300,2.5]]],
 [2,.2,2,[[16,300,38],[82,252,30],[150,236,22],[216,250,14],[262,282,3]]],
 [2,.3,2,[[250,22,26],[300,80,20],[330,150,14],[322,214,8],[300,262,2.5]]],
 [2,.05,1,[[340,452,28],[352,380,24],[392,318,20],[448,284,17],[508,250,14],[540,196,10],[520,138,3]]],
 [2,.18,1,[[566,452,26],[556,392,22],[512,350,18],[452,336,15],[398,300,12],[374,240,8],[392,186,3]]],
 [2,.1,0,[[356,440,26],[362,320,22],[352,200,18],[372,80,15],[366,-20,12]]],
 [2,.15,0,[[542,440,20],[536,320,17],[548,200,14],[534,80,11],[540,-20,9]]],
 [2,.22,0,[[860,440,26],[868,320,22],[854,200,18],[872,80,15],[866,-20,12]]],
 [2,.28,0,[[232,440,22],[226,320,18],[240,200,15],[228,80,12],[234,-20,9]]],
 [2,.1,1,[[-20,500,34],[60,452,30],[150,446,24],[214,462,16],[262,474,4]]],
 [2,.2,1,[[1000,520,40],[930,470,32],[850,458,22],[780,466,13],[720,476,3]]]];
/* feuillages qui descendent : [phase, x, y, rx, ry, retard] */
const T6=[[1,-10,20,150,70,.4],[1,980,10,150,74,.45],[2,150,-6,170,66,.35],[2,330,-26,150,64,.45],[2,500,-20,140,70,.5],[2,930,40,130,96,.4],[2,20,90,110,90,.45],[2,846,-34,120,60,.55]];
/* troncs lointains de la trouée, au milieu : ceux-là sont tombés sous les coups, ils ne repoussent pas */
const ROMPU6=new Set([9,18,19]);
const IM6={};
const foret6=(c,ph,g,t,o)=>{o=o||{};if(g<=0)return;DV.pieces(ph,(C,F)=>{const T=[C.wB,C.mid,C.fg];
  /* de la brume entre les plans : ce qui ferme la clairière est loin, puis près */
  for(const pl of o.plans||[0,1,2]){if(o.cadre&&pl<2)continue;
    B6.forEach(([n,r,p,K],i)=>{if(p!==pl||ROMPU6.has(i)||o.cadre&&i>9&&i!==13)return;const q=lis(fen(g-n+1,r,Math.min(1,r+.62)));if(q<=.01)return;const L=crois6(vent6(K,t,[1.5,2.5,5][p],i),q);if(!L)return;c.save();if(!p)c.globalAlpha=Math.min(1,q*2)*.9;F.bois(c,L,p===2?18:14,T[p],{seed:300+i*7,rim:[.3,.45,.6][p],vei:[4,8,12][p],w:[1,1.2,1.6][p]});
      /* épines et rameaux morts sur les grosses */if(p&&q>.5&&K[0][2]>24)for(let k=1;k<L.length-1;k++){const s=(k+i)%2?1:-1,a=L[k],b=L[k+1],an=Math.atan2(b[1]-a[1],b[0]-a[0])+s*1.15,l=(14+22*hz(i,k))*fen(q,.5,1)*(p===2?1.2:.8);F.bois(c,[[a[0],a[1],a[2]*.34],[a[0]+Math.cos(an)*l*.6,a[1]+Math.sin(an)*l*.6,a[2]*.2],[a[0]+Math.cos(an+s*.3)*l*1.3,a[1]+Math.sin(an+s*.3)*l*1.3,1]],6,T[p],{seed:i*9+k,rim:.4,vei:0,w:1})}
      c.restore()});
    if(pl<2&&!o.cadre){const a=[.3,.22][pl]*Math.min(1,g);const G=c.createLinearGradient(0,250,0,450);G.addColorStop(0,'rgba('+C.brume+',0)');G.addColorStop(1,'rgba('+C.brume+','+a+')');c.fillStyle=G;c.fillRect(-300,250,1560,200)}}
  if(o.plans&&!o.plans.includes(2))return;
  T6.forEach(([n,x,y,rx,ry,r],i)=>{const q=lis(fen(g-n+1,r,1));if(q<=.01)return;const k=ph+'_'+i,m=IM6[k]||(IM6[k]=(()=>{const e=document.createElement('canvas'),z=1.6;e.width=(rx*2+80)*z;e.height=(ry*2+80)*z;const h=e.getContext('2d');h.scale(z,z);h.translate(rx+40-x,ry+40-y);F.touffe(h,x,y,rx,ry,500+i,C.lf,9,8,{c:.7});return e})()),w_=e=>e/1.6;c.save();c.translate(x+3*Math.sin(t*.7+i),y-(1-q)*(ry*2+60));c.rotate(.012*Math.sin(t*.9+i));c.drawImage(m,-w_(m.width)/2,-w_(m.height)/2,w_(m.width),w_(m.height));c.restore()});
  /* l'ombre du bois resserre l'image ; la lune reste l'ouverture */
  if(!o.cadre){const n=.42*lis(g-1)+.14*Math.min(1,g);const G=c.createRadialGradient(640,270,190,560,270,640);G.addColorStop(0,'rgba(3,12,20,0)');G.addColorStop(1,'rgba(3,12,20,'+n*1.5+')');c.fillStyle=G;c.fillRect(-300,-300,1560,1140)}})};
/* le jeu au repos, dans chaque phase */
const repos6=(ph,t,c)=>{phase_(ph);S.ph=ph;S.mode='play';S.koT=-99;S.th=[];S.sps=[];S.cfx=null;S.cnt=null;S.roar=null;S.shake=0;S.hurtT=-99;S.fb=null;S.crush=null;S.held=false;S.pressT=-99;S.nextAt=1e9;S.cineT0=-99;
  if(ph===1){S.arr=S.arr.map((a,i)=>i>2&&i<6?-99:1e9)}if(ph===3){S.part=2;S.p2T=-99;S.wd={}}gt=60+t;drawScene(c,gt)};
const V6={a:3,ab:4.4,b:8.2,bc:9.6,fin:14.5};
const g6=v=>v<V6.ab?.52*lis(fen(v,V6.a,V6.ab)):v<V6.b?.52+.48*vif(fen(v,V6.ab,V6.ab+1.7)):v<V6.bc?1+.5*lis(fen(v,V6.b,V6.bc)):1.5+.5*vif(fen(v,V6.bc,V6.bc+2));
const CAM6=coupeCam([[0,V6.ab,[[0,1,480,270],[3,1.03,480,266],[4.4,1.1,480,250]]],[V6.ab,V6.bc,[[4.4,1.16,480,250],[6.3,1,480,270],[8.2,1.02,480,268],[9.6,1.12,560,240]]],[V6.bc,99,[[9.6,1.3,640,215],[12,1,480,270],[14.5,1,480,270]]]]);
const poudre6=(x,v,t0)=>{for(let i=0;i<14;i++){const d=v-t0-.1*i;if(d>0&&d<1.3)poud5(x,[30,930,120,850,300,600,220][i%7]+30*hz(i,2),470,d,.55,600+i)}for(let i=0;i<40;i++){const d=v-t0-1.6*hz(i,4);if(d<=0||d>3)continue;const X_=960*hz(i,5)-30*d+16*Math.sin(d*2+i),Y=-10+190*d*(.6+.6*hz(i,6));if(Y>500)continue;x.save();x.translate(X_,Y);x.rotate(d*3+i);x.scale(1,.35+.65*Math.abs(Math.cos(d*4+i)));x.fillStyle=['#4b6b2f','#7d5f2a','#2f4a35'][i%3];x.beginPath();x.ellipse(0,0,6,2.6,0,0,TAU_);x.fill();x.restore()}};
const foret_=(avant)=>(c,v)=>{const ph=v<V6.ab?1:v<V6.bc?2:3,g=avant?0:g6(v);
  FILM=avant?{sansNom:1}:{sansNom:1,cam:()=>CAM6(v),pose:x=>vise(x,CAM6(v),v,2.4*(bmp_(v-V6.a,.4,1.8)+bmp_(v-V6.b,.4,1.9))),apres:x=>{poudre6(x,v,V6.a);poudre6(x,v,V6.b)}};try{repos6(ph,v,c)}finally{FILM=null}
  for(const t0 of[V6.ab,V6.bc]){const n=v<t0?fen(v,t0-.16,t0):1-fen(v,t0,t0+.22);if(n>0){c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(2,6,10,'+n+')';c.fillRect(0,0,c.canvas.width,c.canvas.height)}}};
