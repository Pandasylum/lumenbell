/* ================= 2. La fin des Égarés =================
   v : secondes depuis le coup final. La chute de chacun est celle du jeu ; le bûcheron, le dernier, tend la main vers la lanterne ; ses yeux s'éteignent ; la cloche sonne sur tous les corps, et leur sève s'en va sous la terre. */
const F2={regard:5.3,main:[5.9,7.0],eteint:[8.1,9.0],lache:9.0,large:10.0,glas:10.35,ecart:1.15,fin:14.2};
const vieux2=(c,v)=>{phase_(1);P1.end.glas=FILM?F2.glas:7.5;const t0=60;S.ph=1;S.mode='ko';S.koT=t0;S.bossHp=0;S.th=[];S.sps=[];S.cfx={t0,kind:'fin',ser:{fin:true}};S.cnt={t0,cn:'fin',ser:{fin:true},hit:true,hitAt:.9,dur:3};S.arr=S.arr.map(()=>-99);S.ga=3;S.held=false;S.shake=0;S.hurtT=-99;S.fb=null;S.crush=null;S.roar=null;gt=t0+v;drawScene(c,gt)};
const CAM2=coupeCam([[0,F2.regard-.2,[[0,1,480,270],[2.05,1.05,440,290],[2.2,1,480,270],[3.2,1.08,600,300],[5.1,1.3,560,330]]],
 [F2.regard-.2,F2.large,[[5.1,1.3,560,330],[6.1,2.1,390,372],[7.2,2.35,362,372],[8.6,2.5,364,368],[9.2,2.45,374,376],[10,2.35,386,392]]],
 [F2.large,99,[[F2.large,1.0,480,270],[14.2,1.09,520,280]]]]);
const M2=[[5.2,{}],[5.75,{n:-.3,b:.02,e:.75,m:.25,co:0,g:1,h:-4,a:.12,r:.05,tw:.2}],[6.35,{n:-.26,b:.1,e:.9,m:.35,co:0,g:1,h:-10,a:.4,r:.3,tw:.45}],[7.0,{n:-.3,b:.16,e:.95,m:.2,co:0,g:1,h:-14,a:.5,r:.42,tw:.55}],[8.1,{n:-.32,b:.18,e:.8,m:.3,co:0,g:1,h:-15,a:.52,r:.44,tw:.55}],[9.0,{n:-.02,b:.2,e:0,m:.12,co:0,g:1,h:-13,a:.44,r:.36,tw:.4}],[9.35,{n:.3,b:.24,e:0,m:.1,co:0,g:1,h:-10,a:.2,r:0,tw:.1}],[9.95,{n:.34,b:.3,e:0,m:.1,co:1,g:1,h:-8,a:0,r:0,tw:0}],[99,{n:.34,b:.3,e:0,m:.1,co:1,g:1,h:-8,a:0,r:0,tw:0}]];
const MN2=[101,-62];
const geste2=(i,u,o)=>{if(i!==0||u<5.2)return;let n=1;while(M2[n][0]<u)n++;const A=M2[n-1],B=M2[n],q0=c1((u-A[0])/(B[0]-A[0])),q=B[0]===9.95||B[0]===9.35?q0*q0:lis(q0);const a0=n===1?o:A[1];for(const k in B[1])o[k]=mel(a0[k],B[1][k],q);const tr=lis(fen(u,6.4,7))*(1-lis(fen(u,8.7,9)));o.r+=.02*Math.sin(u*23)*tr;o.a+=.02*Math.sin(u*17)*tr;o.n+=.012*Math.sin(u*5)*tr;const mn=lis(fen(u,6.15,7.35))*(1-lis(fen(u,8.9,9.5)));o.mN=[MN2[0]*mn,MN2[1]*mn]};
const hero2=t=>{const u=t-60;if(u<3)return null;if(u<4.2)return{pose:'raise',o:{k:1-lis(fen(u,3,4.1))},dx:0};const q=fen(u,5.5,6.7),dx=-52*lis(q);if(q>0&&q<1)return{pose:'walk',o:{vit:-52/1.2*6*q*(1-q)},dx};const k=.62*lis(fen(u,6.7,7.4))*(1-lis(fen(u,9.0,9.9)));return k>.01?{pose:'counter',o:{k},dx}:{pose:'idle',o:{lamp:1},dx}};
const egares=(c,v)=>{let L=[300,330];const gros=lis(fen(v,5.3,6.3))*(v<F2.large?1:0),lar=v>=F2.large?1:0,T=v+60;
  filme(c,v,{cam:()=>CAM2(v),geste:geste2,hero:hero2,heroDerriere:()=>v>2.6&&v<F2.large,apres:(x,t)=>{
    /* gros plan : la forêt se tait, il ne reste que la lanterne, un visage, une main */
    const h=hero2(60+v)||{dx:0};L=[HXF+(h.dx||0)+62+26*lis(fen(v,6.7,7.4))*(1-lis(fen(v,9,9.9))),HYF-104];const el=1-lis(fen(v,...F2.eteint));
    if(gros>0){noir(x,.7*gros,[[L[0],L[1],270+6*Math.sin(v*8),1],[500,372,150,.75*(.35+.65*el)]],'#04101a');halo(x,L[0],L[1],210,'255,190,96',.36*gros*(.94+.06*Math.sin(v*11)));
      for(let i=0;i<18;i++){const q=(v*.16+hz(i,1))%1,X_=L[0]-20+230*hz(i,2)+10*Math.sin(v+i),Y=L[1]+70-150*q;x.fillStyle='rgba(255,214,140,'+.7*gros*Math.sin(Math.PI*q)+')';x.beginPath();x.arc(X_,Y,1+hz(i,3),0,TAU_);x.fill()}}
    if(lar){/* plan large : la nuit tombe sur eux, la lune seule les éclaire */const d=v-F2.large;noir(x,.52*lis(fen(d,-.2,.3)),[[708,182,330,.9],[L[0],L[1],190,.95],[451,136,130+90*glas2(v),.9],[640,470,330,.42]],'#04101a');halo(x,451,140,170,'255,214,140',.5*glas2(v));
      seve2(x,v)}}},vieux2);
  if(v<F2.large&&v>F2.large-.12||v>=F2.large&&v<F2.large+.25){c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(2,6,10,'+(v<F2.large?fen(v,F2.large-.12,F2.large):1-fen(v,F2.large,F2.large+.25))+')';c.fillRect(0,0,c.canvas.width,c.canvas.height)}
  bandes(c,lis(fen(v,4.6,5.6)))};
const glas2=v=>{let k=0;for(let i=0;i<3;i++){const d=v-F2.glas-i*F2.ecart;if(d>0)k=Math.max(k,Math.exp(-d*2.4))}return k};
/* à chaque coup de cloche, ce qui les tenait les quitte : une goutte de sève monte de chaque corps, retombe, et file sous la terre vers le fond du bois */
const seve2=(c,v)=>{IDS.forEach((i,n)=>{const Q=SL[i],x0=Q.x-10,y0=Q.y-34,d=v-F2.glas-(n%3)*F2.ecart*.8-Math.abs(Q.x-451)/900;if(d<=0)return;
    const up=c1(d/.75),x=x0+6*Math.sin(d*5+n),y=y0-62*Math.sin(Math.PI*.5*vif(up))+(d>.75?Math.min(1,(d-.75)/.42)**2*(Q.y+6-(y0-62)):0);
    if(d<1.17){halo(c,x,y,34,'170,230,90',.7*Math.min(1,d*5));c.fillStyle='#e8ffb4';c.beginPath();c.ellipse(x,y,3.4,4.6,0,0,TAU_);c.fill();for(let k=1;k<5;k++){c.fillStyle='rgba(180,232,96,'+.5*(1-k/5)+')';c.beginPath();c.arc(x+Math.sin(d*5+n-k*.3)*3,y+(d<.75?1:-1)*k*7,2.4-k*.35,0,TAU_);c.fill()}}
    else{const s=d-1.17,X1=x0+620*s,a=1-c1(s/1.5);if(a<=0)return;const Y=k=>Q.y+8+Math.sin(k*.045+n)*4;c.save();for(const [w_,col]of[[6,'rgba(96,150,40,'+.55*a+')'],[2.4,'rgba(206,246,130,'+a+')']]){c.strokeStyle=col;c.lineWidth=w_;c.lineCap='round';c.beginPath();for(let k=0;k<=12;k++){const xx=Math.max(x0,X1-170)+(X1-Math.max(x0,X1-170))*k/12;k?c.lineTo(xx,Y(xx)):c.moveTo(xx,Y(xx))}c.stroke()}c.restore();halo(c,X1,Y(X1),40,'170,230,90',.6*a)}});
  /* au fond du bois, quelque chose la reçoit */const k=lis(fen(v,F2.glas+2.1,F2.glas+3));if(k>0){const cl=1-bmp_(v-F2.glas-3.1,.07,.1);for(const s of[-1,1])yeux1(c,905+s*13,262,-s,.72*k*cl,v,0)}};
