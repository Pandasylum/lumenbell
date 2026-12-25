/* ---------- CERF3 : le Cerf en combat, son souffle, ses gestes d'attente, le Brame, les coups reçus (planche docs/planches/src-c3-spectacle, scène 3, validée le 25 déc. 2026) ----------
   Dessin seul : aucun temps du combat n'est déplacé. L'attente va de la fin de la réaction à S.nextAt : selon la place qu'elle laisse, il gratte du sabot, s'ébroue, ou souffle seulement.
   Chaque contre d'un sort simple qui touche le chasse en arrière. Hors rages et ultime, qui ont leurs propres gestes (48-p3-fx.js). Instants : CERF_T. ---------- */
const CERF_T={souffle:3.1,entre:.6,sort:.35,          /* un souffle ; l'attente s'installe, puis se retire avant le sort suivant */
  libre:1.5,                                       /* secondes après le coup où il est de nouveau calme */
  gratte:{at:.45,pas:[0,.75,1.5],dur:[.46,.46,.5],place:2.3},   /* raclées du sabot, et la place qu'il leur faut */
  ebroue:{at:.3,place:1},
  sillon:[2.6,3.4]};                               /* les sillons du recul s'effacent */
const CERF3=(()=>{
const {HZ:hz,cl:c1,sm:lis,eo:vif,w:fen,lp:mel,bouffee:bouf}=LB.grands,{bmp_,chocs,camera,vise,chemin,oeilCerf,poud5}=OUT3,TAU_=Math.PI*2;
/* le souffle : il inspire vite, garde, expire longtemps ; les côtes s'ouvrent, l'encolure suit */
const souffle3=v=>{const q=(v/CERF_T.souffle%1+1)%1;return q<.34?lis(q/.34):q<.44?1:1-lis((q-.44)/.5)};
/* mémoire du combat en cours : début de l'attente, geste choisi, dernier coup reçu */
let Z={S:null},nez=[560,270];
const etat=t=>{if(Z.S!==S)Z={S,t0:t,hit:-99,n:0,geste:'',au:t};const c=S.cfx;
  if(c&&!c.ser.rage&&!c.ser.fin){const H=D3.ctrHits(c.kind,c.ser);if(H){const h=c.t0+H.hits[0][0]-H.off;if(t>=h&&h>Z.hit)Z.hit=h}}
  const d=t-Z.hit,calme=S.mode==='play'&&!S.ser&&!S.cnt&&!S.roar&&t<S.nextAt&&d>=CERF_T.libre;
  if(!calme){Z.t0=t;Z.geste='';return{d,k:0,v:0}}
  if(!Z.geste){const p=S.nextAt-Z.t0;Z.geste=p<CERF_T.ebroue.place?'souffle':p>=CERF_T.gratte.place&&Z.n%2===0?'gratte':'ebroue';if(Z.geste!=='souffle')Z.n++}
  return{d,v:t-Z.t0,k:lis(fen(t,Z.t0,Z.t0+CERF_T.entre))*(1-lis(fen(t,S.nextAt-CERF_T.sort,S.nextAt)))}};
/* le sabot gratte : les raclées qui tiennent avant le sort suivant */
const SOL3={fn:[-122,0],ff:[-80,-9],hn:[118,0],hf:[154,-9]},raclees=()=>{if(Z.geste!=='gratte')return[];const G=CERF_T.gratte,p=S.nextAt-Z.t0-CERF_T.sort;return G.pas.map((a,i)=>[G.at+a,G.dur[i]]).filter(([a,l])=>a+l+.2<p)};
const gratte=(v,R)=>{let x=-122,y=0,k=0;for(const [a,d]of R){const p=fen(v,a-.26,a),r=fen(v,a,a+d),b=fen(v,a+d,a+d+.2);if(v<a-.26)break;if(p<1){x=mel(-122,-172,lis(p));y=-34*Math.sin(p*Math.PI*.82)-4*(p>.9?0:1);k=p}else if(r<1){x=mel(-172,-104,vif(r));y=-1;k=1}else{x=mel(-104,-122,lis(b));y=-7*Math.sin(b*Math.PI);k=1-b}}return[x,y,k]};
/* l'encaissement, d secondes après le coup */
const env3=(d,a,b,e)=>d<=0||d>=e?0:d<a?vif(d/a):d<b?1:1-lis((d-b)/(e-b));
const pou3=q=>1-Math.pow(1-q,1.9),gliss3=d=>({hn:86*pou3(fen(d,0,.5))*(1-lis(fen(d,1.02,1.26))),hf:82*pou3(fen(d,.03,.54))*(1-lis(fen(d,1.24,1.48))),fn:104*pou3(fen(d,.01,.42))*(1-lis(fen(d,.92,1.14))),ff:98*pou3(fen(d,.04,.45))*(1-lis(fen(d,1.12,1.36)))});
/* le corps : sa pose du jeu, puis le souffle, l'attente, le Brame, le coup */
function pose(S0,t){const E=etat(t),{d,v,k:calme}=E,o=Object.assign({},S0,{feet:Object.assign({},S0.feet)}),b=souffle3(t);
  o.lie=1;o.sec=0;for(const k in SOL3)o.feet[k]=S0.feet[k]?S0.feet[k].slice():[SOL3[k][0]+(d>0&&d<2.2?0:S0.bx),SOL3[k][1]];
  if(calme>0){const R=raclees(),g=gratte(v,R),poids=Math.sin(t*.9),der=R.length?R[R.length-1]:null,geste=der?lis(fen(v,0,.35))*(1-lis(fen(v,der[0]+der[1],der[0]+der[1]+.5))):0;
    o.br=mel(Math.sin(t*1.5),-1.2+5.2*b,calme);o.dos=calme*(5*b-2);o.bx+=calme*(7*poids*(1-geste)+15*geste);o.drop+=calme*(3-5*b+4*geste+2*Math.abs(poids));o.neck+=calme*(.055*b-.03-.2*geste);o.head+=calme*(.04*Math.sin(t*.83+1)-.05*b+.1*geste);o.pitch+=calme*(-.035*geste+.012*poids);
    if(g[2]>0){o.feet.fn=[mel(o.feet.fn[0],g[0],calme),g[1]];for(const [a,l]of R){const r=bmp_(v-a,.1,l);o.neck-=.05*r;o.bx-=7*r;o.drop+=4*r}}
    /* il s'ébroue : naseaux, oreilles, ramure */
    if(Z.geste==='ebroue'){const z=v-CERF_T.ebroue.at,e=env3(z,.08,.3,.62)*calme,q=z*21;o.head+=.17*e*Math.sin(q)-.08*e;o.neck+=.07*e*Math.sin(q-.7)+.08*e;o.pitch+=.012*e*Math.sin(q-1.2);o.jaw=Math.max(o.jaw,.45*e);o.ear=Math.max(o.ear,e)}
    const n=t%CERF_T.souffle;o.ear=Math.max(o.ear,.6*bmp_(n-.7,.08,.3));o.eyes*=1-bmp_(n-2.2,.06,.1)}
  /* le Brame : il se gonfle de tout le coffre, puis se vide ; l'échine se creuse et se détend */
  const B=S.sps&&S.sps.find(x=>x.nm==='brame'),Q=B&&SP.p3b.brame[S.dk];
  if(B&&Q&&t<B.st+Q.big+.4&&!(d>-.05&&d<2.2)){const v=t-B.st,r=Q.w[0],z=Q.big,i=lis(fen(v,0,r-.75))*(1-lis(fen(v,r-.75,r-.3))),j=lis(fen(v,r-.1,z-.8))*(1-lis(fen(v,z-.72,z-.35)));o.br=6*Math.max(i,j)-1;o.dos=11*Math.max(i,j)-9*env3(v-r+.75,.12,.3,.6)-14*env3(v-z+.72,.12,.5,.95)}
  /* le contre : le coup le chasse en arrière, ses sabots labourent le sol, l'échine se cabre puis plie, il tombe sur un genou, se relève sabot après sabot */
  if(d>-.05&&d<2.2){const c=env3(d,.1,.16,.44),lv=bmp_(d,.15,.29),s=gliss3(d),ge=env3(d-.3,.2,.52,1.12),ac=env3(d-.02,.14,.42,1.1),re=env3(d-1.05,.16,.3,.75),q=(d-1.05)*22,m=(s.hn+s.fn)/2;
    for(const k in SOL3){let y=SOL3[k][1];const lev={hn:[1.02,1.26],hf:[1.24,1.48],fn:[.92,1.14],ff:[1.12,1.36]}[k],z=fen(d,...lev);y-=22*Math.sin(z*Math.PI);o.feet[k]=[SOL3[k][0]+s[k],y]}
    /* le choc lui arrache l'avant-main du sol ; elle retombe, et le genou de devant touche terre */o.feet.fn[1]-=78*lv;o.feet.ff[1]-=58*lv;o.feet.fn[0]-=22*lv;o.feet.fn[0]+=46*ge;
    o.bx=.86*m+12*c-6*ge;o.drop=S0.drop*.4+10*ac+40*ge-12*c;o.pitch=S0.pitch*.5+.2*c-.19*ge+.05*ac;o.neck=S0.neck*.6+.34*c-.3*ge+.08*re*Math.sin(q);o.head=S0.head*.6-.34*c+.26*ge+.2*re*Math.sin(q+.6);
    o.dos=26*env3(d,.07,.22,.6)-20*ge+8*re;o.br=5*env3(d-.5,.3,.5,1)-4*c;o.jaw=Math.max(S0.jaw,.95*c,.5*ge);o.ear=Math.max(c,ge,re)}
  const e=oeilCerf(o);nez=[e[0]-52*Math.cos(e[2]),e[1]+30];return o}
/* sillons, terre, poussière, buée */
const trace=(x,x0,x1,y,e)=>{if(Math.abs(x1-x0)<3)return;const L=[],R=[];for(let i=0;i<=8;i++){const q=i/8,X_=mel(x0,x1,q),h=e*Math.sin(Math.PI*(.06+.88*q))*(1+.5*(hz(i,x0|0)-.5));L.push([X_,y-h]);R.unshift([X_,y+h*.9])}x.fillStyle='#17140d';chemin(x,L.concat(R));x.fill();x.strokeStyle='rgba(150,140,98,.5)';x.lineWidth=1;x.beginPath();R.forEach((p,i)=>i?x.lineTo(p[0],p[1]+.6):x.moveTo(p[0],p[1]+.6));x.stroke()};
const TER=['#2a1f13','#4a3c22','#5d6a3c'],BUEE=['#9fb7b4','#c9d8d0','#ecf2e6'];
function sol(x,t){const {d,k,v}=etat(t);
  if(k>0){x.save();const a0=1-lis(fen(t,S.nextAt-CERF_T.sort,S.nextAt));raclees().forEach(([a,l],i)=>{const r=fen(v,a,a+l);if(r<=0)return;x.globalAlpha=a0;trace(x,700-.84*172+6,700-.84*mel(172,104,vif(r))-8,500+i*2.4,2.2+i*.5);x.globalAlpha=1;const e=v-a-.04;if(e>0&&e<1)poud5(x,700-.84*110,498,e*1.1,.42,31+i);if(e>0&&e<.8)eclats(x,700-.84*118,498,e,7,TER,150,610+i,503,640)});x.restore();
    /* la buée de ses naseaux, au rythme du souffle */const c=t%CERF_T.souffle-CERF_T.souffle*.46;for(const e of[c,c+CERF_T.souffle])if(e>0&&e<1.5)for(let i=0;i<6;i++){const q=c1((e-i*.07)/1.3);if(q<=0||q>=1)continue;x.globalAlpha=k*.2*Math.sin(Math.PI*Math.min(1,q*1.6))*(1-q*.5);const R=8+30*vif(q);x.drawImage(bouf(BUEE,i%3),nez[0]-64*vif(q)-i*3-R,nez[1]+12*q-7*Math.sin(i*2+q*3)-R*.8,2*R,1.6*R)}
    if(Z.geste==='ebroue'){const e=v-CERF_T.ebroue.at-.04;if(e>0&&e<1.1)for(let i=0;i<8;i++){const q=c1(e/1.05);x.globalAlpha=k*.24*(1-q);const R=8+34*vif(q);x.drawImage(bouf(BUEE,i%3),nez[0]-(30+70*hz(i,3))*vif(q)-R,nez[1]+(hz(i,4)-.3)*46*q-R*.8,2*R,1.6*R)}
      x.globalAlpha=1;for(let i=0;i<9;i++){const f=e-.04-.05*i;if(f<=0||f>2.6)continue;const X_=590+150*hz(i,7)-26*f+14*Math.sin(f*3+i),Y=Math.min(500,190+70*hz(i,8)+70*f+20*f*f);x.save();x.globalAlpha=k*(1-lis(fen(f,2,2.6)));x.translate(X_,Y);x.rotate(f*3+i);x.scale(1,.4+.6*Math.abs(Math.cos(f*4+i)));x.fillStyle=['#4b6b2f','#7d5f2a','#6d8a3c'][i%3];x.beginPath();x.ellipse(0,0,5.5,2.4,0,0,TAU_);x.fill();x.restore()}}
    x.globalAlpha=1}
  if(d>0&&d<CERF_T.sillon[1]){const s=gliss3(Math.min(d,.5));x.save();x.globalAlpha=1-lis(fen(d,...CERF_T.sillon));for(const [n,y]of[['hf',490],['hn',500]])trace(x,700+.84*SOL3[n][0]-4,700+.84*(SOL3[n][0]+s[n])-9,y,n==='hf'?2:3.2);x.restore();
    if(d<1.5){for(const [n,q]of[['hn',.02],['hf',.1],['hn',.22],['fn',.44]])if(d>q)poud5(x,700+.84*(SOL3[n][0]+s[n]*.8),500,d-q,.72,(q*100|0)+(n==='hn'?3:9));if(d>.52)poud5(x,680,500,d-.52,.8,77)}
    if(d<.9){for(const n of['hn','fn'])eclats(x,700+.84*(SOL3[n][0]+50),498,d,10,TER,240,n==='hn'?640:660,504,680);eclats(x,640,300,d,12,['#5c4a30','#8f6d3c','#3f6d35'],260,690,500,560)}}}
/* la caméra : un seul coup de zoom, sur le choc ; revenue avant le premier signe du sort suivant */
const CAM=camera([[-.04,1,480,270],[.12,1.14,570,300],[.9,1.17,590,315],[1.5,1,480,270]]);
const F={over:1,cerf:pose,apres:sol,pose:null},cadre=x=>{const d=Z.t-Z.hit;vise(x,CAM(d),d,d>0?chocs(d,[[0,11],[.44,8]]):0)};
return{vie:()=>({hit:Z.S===S?Z.hit:-99,geste:Z.S===S?Z.geste:'',t0:Z.t0,R:Z.geste?raclees():[]}),film:t=>{const d=etat(t).d;Z.t=t;F.pose=d>=-.04&&d<1.5?cadre:null;return F}}})();
