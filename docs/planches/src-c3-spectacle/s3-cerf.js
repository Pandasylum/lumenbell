/* ================= 3. Le Cerf en combat =================
   v : secondes. Cinq secondes d'attente, le Brame (sa table, inchangée), le contre (ses temps, inchangés), puis l'attente reprend. Seul le corps change. */
const Q3=SP.p3b.brame.normal,C3_=SP.p3b.ctr.rafale,T3_={sort:5,tenir:5+SP.p3b.brameFrom.normal,rafale:5+Q3.w[0],relache:5+Q3.big};T3_.contre=T3_.relache+SP.p3b.lag.n;T3_.touche=T3_.contre+C3_.hit-SP.p3b.ctr.off;T3_.suite=T3_.touche+SP.p3b.ctr.tail;T3_.fin=T3_.suite+2.2;
const ser3={id:93,th:[],fail:false,perfect:true,cn:'rafale',rage:0,fin:false,b0:60+T3_.sort};
const th3=Object.assign({k:'p3',g:'rel',dt:Q3.big,lead:Q3.big,vtx:1,pa:1},{ti:60+T3_.relache,ser:ser3,sp:'brame',st:60+T3_.sort,src:0,t0:60+T3_.sort,hs:60+T3_.tenir});ser3.th.push(th3);
const vieux3=(c,v)=>{phase_(3);const t=60+v;S.dk='normal';S.ph=3;S.part=2;S.p2T=-99;S.wd={crown:1,armR:1};S.mode='play';S.koT=-99;S.th=[th3];S.sps=[{nm:'brame',st:60+T3_.sort,ser:ser3,cut:60+T3_.contre}];
  th3.res=v>=T3_.relache?'ok':null;th3.okT=60+T3_.relache;S.held=v>T3_.tenir-.05&&v<T3_.relache;S.pressT=S.held?60+T3_.tenir-.05:-99;const k=v>=T3_.contre;S.cnt=null;S.cfx=k?{t0:60+T3_.contre,kind:'rafale',ser:ser3,len:T3_.suite-T3_.contre}:null;S.roar=null;S.shake=0;S.hurtT=-99;S.fb=null;S.crush=null;S.nextAt=1e9;gt=t;drawScene(c,t)};
/* le souffle : il inspire vite, garde, expire longtemps ; les côtes s'ouvrent, l'encolure suit */
const souffle3=v=>{const q=(v/3.1%1+1)%1;return q<.34?lis(q/.34):q<.44?1:1-lis((q-.44)/.5)};
/* le sabot gratte : [instant, durée] de chaque raclée */
const GR3=[[1.55,.46],[2.3,.46],[3.05,.5]],SOL3={fn:[-122,0],ff:[-80,-9],hn:[118,0],hf:[154,-9]};
const gratte3=v=>{let x=-122,y=0,k=0;for(const [a,d]of GR3){const p=fen(v,a-.26,a),r=fen(v,a,a+d),b=fen(v,a+d,a+d+.2);if(v<a-.26)break;if(p<1){x=mel(-122,-172,lis(p));y=-34*Math.sin(p*Math.PI*.82)-4*(p>.9?0:1);k=p}else if(r<1){x=mel(-172,-104,vif(r));y=-1;k=1}else{x=mel(-104,-122,lis(b));y=-7*Math.sin(b*Math.PI);k=1-b}}return[x,y,k]};
/* l'encaissement, d secondes après le coup */
const env3=(d,a,b,e)=>d<=0||d>=e?0:d<a?vif(d/a):d<b?1:1-lis((d-b)/(e-b));
const pou3=q=>1-Math.pow(1-q,1.9),gliss3=d=>({hn:86*pou3(fen(d,0,.5))*(1-lis(fen(d,1.02,1.26))),hf:82*pou3(fen(d,.03,.54))*(1-lis(fen(d,1.24,1.48))),fn:104*pou3(fen(d,.01,.42))*(1-lis(fen(d,.92,1.14))),ff:98*pou3(fen(d,.04,.45))*(1-lis(fen(d,1.12,1.36)))});
const cerf3=v=>(S)=>{const o=Object.assign({},S,{feet:Object.assign({},S.feet)}),d=v-T3_.touche,calme=v<T3_.sort?1-lis(fen(v,T3_.sort-.35,T3_.sort)):lis(fen(d,1.5,2.1)),b=souffle3(v),g=gratte3(v);
  o.lie=1;o.sec=0;const P=k=>S.feet[k]?S.feet[k].slice():[SOL3[k][0]+(d>0?0:S.bx),SOL3[k][1]];for(const k in SOL3)o.feet[k]=P(k);
  /* au repos */if(calme>0){const poids=Math.sin(v*.9),geste=lis(fen(v,1.1,1.45))*(1-lis(fen(v,3.5,4)));
    o.br=mel(Math.sin(v*1.5),-1.2+5.2*b,calme);o.dos=calme*(5*b-2);o.bx+=calme*(7*poids*(1-geste)+15*geste);o.drop+=calme*(3-5*b+4*geste+2*Math.abs(poids));o.neck+=calme*(.055*b-.03-.2*geste);o.head+=calme*(.04*Math.sin(v*.83+1)-.05*b+.1*geste);o.pitch+=calme*(-.035*geste+.012*poids);
    if(g[2]>0){o.feet.fn=[mel(o.feet.fn[0],g[0],calme),g[1]];for(const [a,l]of GR3){const r=bmp_(v-a,.1,l);o.neck-=.05*r;o.bx-=7*r;o.drop+=4*r}}
    /* il s'ébroue : naseaux, oreilles, ramure */const e=env3(v-4.02,.08,.3,.62)*calme,q=(v-4.02)*21;o.head+=.17*e*Math.sin(q)-.08*e;o.neck+=.07*e*Math.sin(q-.7)+.08*e;o.pitch+=.012*e*Math.sin(q-1.2);o.jaw=Math.max(o.jaw,.45*e);o.ear=Math.max(o.ear,e,.75*bmp_(v-.7,.08,.3),.6*bmp_(v-3.2,.08,.25));
    o.eyes*=1-bmp_(v-2.95,.06,.1)}
  /* le Brame : il se gonfle de tout le coffre, puis se vide ; l'échine se creuse et se détend */
  else if(v<T3_.contre+.2){const i=lis(fen(v,T3_.sort,T3_.rafale-.75))*(1-lis(fen(v,T3_.rafale-.75,T3_.rafale-.3))),j=lis(fen(v,T3_.rafale-.1,T3_.relache-.8))*(1-lis(fen(v,T3_.relache-.72,T3_.relache-.35)));o.br=6*Math.max(i,j)-1;o.dos=11*Math.max(i,j)-9*env3(v-T3_.rafale+.75,.12,.3,.6)-14*env3(v-T3_.relache+.72,.12,.5,.95)}
  /* le contre : le coup le chasse en arrière, ses sabots labourent le sol, l'échine se cabre puis plie, il tombe sur un genou, se relève sabot après sabot */
  if(d>-.05&&d<2.2){const c=env3(d,.1,.16,.44),lv=bmp_(d,.15,.29),s=gliss3(d),ge=env3(d-.3,.2,.52,1.12),ac=env3(d-.02,.14,.42,1.1),re=env3(d-1.05,.16,.3,.75),q=(d-1.05)*22,m=(s.hn+s.fn)/2;
    for(const k in SOL3){let y=SOL3[k][1];const lev={hn:[1.02,1.26],hf:[1.24,1.48],fn:[.92,1.14],ff:[1.12,1.36]}[k],z=fen(d,...lev);y-=22*Math.sin(z*Math.PI);o.feet[k]=[SOL3[k][0]+s[k],y]}
    /* le choc lui arrache l'avant-main du sol ; elle retombe, et le genou de devant touche terre */o.feet.fn[1]-=78*lv;o.feet.ff[1]-=58*lv;o.feet.fn[0]-=22*lv;o.feet.fn[0]+=46*ge;
    o.bx=.86*m+12*c-6*ge;o.drop=S.drop*.4+10*ac+40*ge-12*c;o.pitch=S.pitch*.5+.2*c-.19*ge+.05*ac;o.neck=S.neck*.6+.34*c-.3*ge+.08*re*Math.sin(q);o.head=S.head*.6-.34*c+.26*ge+.2*re*Math.sin(q+.6);
    o.dos=26*env3(d,.07,.22,.6)-20*ge+8*re;o.br=5*env3(d-.5,.3,.5,1)-4*c;o.jaw=Math.max(S.jaw,.95*c,.5*ge);o.ear=Math.max(c,ge,re)}
  return o};
/* sillons, terre et poussière */
const sol3=(x,v)=>{const W=(k,p)=>[700+.84*p[0],498+.84*p[1]];const d=v-T3_.touche;
  /* les raclées du sabot restent marquées */const tr=(x0,x1,y,e)=>{if(Math.abs(x1-x0)<3)return;const L=[],R=[];for(let i=0;i<=8;i++){const q=i/8,X_=mel(x0,x1,q),h=e*Math.sin(Math.PI*(.06+.88*q))*(1+.5*(hz(i,x0|0)-.5));L.push([X_,y-h]);R.unshift([X_,y+h*.9])}x.fillStyle='#17140d';chemin(x,L.concat(R));x.fill();x.strokeStyle='rgba(150,140,98,.5)';x.lineWidth=1;x.beginPath();R.forEach((p,i)=>i?x.lineTo(p[0],p[1]+.6):x.moveTo(p[0],p[1]+.6));x.stroke()};
  GR3.forEach(([a,l],i)=>{const r=fen(v,a,a+l);if(r<=0)return;tr(700-.84*172+6,700-.84*mel(172,104,vif(r))-8,500+i*2.4,2.2+i*.5);const e=v-a-.04;if(e>0&&e<1)poud5(x,700-.84*110,498,e*1.1,.42,31+i);if(e>0&&e<.8)eclats(x,700-.84*118,498,e,7,['#2a1f13','#4a3c22','#5d6a3c'],150,610+i,503,640)});
  if(d>0){const s=gliss3(Math.min(d,.5));for(const [k,y]of[['hf',490],['hn',500]])tr(700+.84*SOL3[k][0]-4,700+.84*(SOL3[k][0]+s[k])-9,y,k[1]==='f'?2:3.2);
    if(d<1.5){for(const [k,q]of[['hn',.02],['hf',.1],['hn',.22],['fn',.44]])poud5(x,700+.84*(SOL3[k][0]+s[k]*.8),500,(d-q)>0?(d-q):0,.72,(q*100|0)+(k==='hn'?3:9));poud5(x,590+90,500,Math.max(0,d-.52),.8,77)}
    if(d<.9){for(const k of['hn','fn'])eclats(x,700+.84*(SOL3[k][0]+50),498,d,10,['#2a1f13','#4a3c22','#5d6a3c'],240,k==='hn'?640:660,504,680);eclats(x,640,300,d,12,['#5c4a30','#8f6d3c','#3f6d35'],260,690,500,560)}}
  /* la buée de ses naseaux, au rythme du souffle */if(v<T3_.sort||d>1.4)for(let n=-1;n<5;n++){const t0=n*3.1+3.1*.46,e=v-t0;if(e>0&&e<1.5)for(let i=0;i<6;i++){const q=c1((e-i*.07)/1.3);if(q<=0||q>=1)continue;const a=.2*Math.sin(Math.PI*Math.min(1,q*1.6))*(1-q*.5);x.globalAlpha=a;const R=8+30*vif(q);x.drawImage(bouf(['#9fb7b4','#c9d8d0','#ecf2e6'],i%3),nez3[0]-64*vif(q)-i*3-R,nez3[1]+12*q-7*Math.sin(i*2+q*3)-R*.8,2*R,1.6*R)}x.globalAlpha=1}
  {const e=v-4.06;if(e>0&&e<1.1){for(let i=0;i<8;i++){const q=c1(e/1.05);x.globalAlpha=.24*(1-q);const R=8+34*vif(q);x.drawImage(bouf(['#9fb7b4','#c9d8d0','#ecf2e6'],i%3),nez3[0]-(30+70*hz(i,3))*vif(q)-R,nez3[1]+(hz(i,4)-.3)*46*q-R*.8,2*R,1.6*R)}x.globalAlpha=1}
    for(let i=0;i<9;i++){const f=v-4.1-.05*i;if(f<=0||f>2.6)continue;const X_=590+150*hz(i,7)-26*f+14*Math.sin(f*3+i),Y=Math.min(500,190+70*hz(i,8)+70*f+40*f*f*.5);x.save();x.globalAlpha=1-lis(fen(f,2,2.6));x.translate(X_,Y);x.rotate(f*3+i);x.scale(1,.4+.6*Math.abs(Math.cos(f*4+i)));x.fillStyle=['#4b6b2f','#7d5f2a','#6d8a3c'][i%3];x.beginPath();x.ellipse(0,0,5.5,2.4,0,0,TAU_);x.fill();x.restore()}}};
let nez3=[560,270];
const CAM3=camera([[0,1.12,560,300],[1.2,1.22,590,320],[3.6,1.24,590,320],[4.4,1.12,560,290],[5,1,480,270],[T3_.contre+.2,1,480,270],[T3_.touche-.04,1.04,500,275],[T3_.touche+.12,1.14,570,300],[T3_.touche+.9,1.17,590,315],[T3_.suite+.2,1,480,270],[T3_.fin,1.12,560,300]]);
const cerf_=(c,v)=>{const P=cerf3(v);filme(c,v,{cam:()=>CAM3(v),pose:x=>vise(x,CAM3(v),v,chocs(v,[[T3_.touche,11],[T3_.touche+.44,8]])*(v>T3_.touche?1:0)),cerf:S=>{const o=P(S),e=oeilCerf(o);nez3=[e[0]-52*Math.cos(e[2]),e[1]+30];return o},apres:x=>sol3(x,v)},vieux3)};
