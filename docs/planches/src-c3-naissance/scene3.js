/* ---- la naissance animée : caméra, secousses, poussière, Veilleur (dessin de la bête : BN.naitre) ---- */
const NAI=(()=>{const N=BN.NB,w=(u,a,b)=>cl((u-a)/(b-a),0,1),mix=(a,b,k)=>a+(b-a)*k,bmp=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b),A={on:true},W_=['#594834','#28221b','#a77f50','#76694e'],TE=['#453d2d','#26241c','#817757'];
let PS=null;const poudre=(c,x,v,s,sd)=>{if(v<=0||v>=1.5)return;if(!PS){PS=document.createElement('canvas');PS.width=PS.height=64;const g=PS.getContext('2d'),h=g.createRadialGradient(32,32,2,32,32,32);h.addColorStop(0,'rgba(140,150,116,.62)');h.addColorStop(.5,'rgba(112,126,98,.34)');h.addColorStop(1,'rgba(90,106,84,0)');g.fillStyle=h;g.fillRect(0,0,64,64)}
  const r=rnd(sd),y=STY+8;c.save();for(let i=0;i<10;i++){const a=r(),b=r(),e=1-Math.pow(1-v/1.5,3),R=(14+44*e*(.6+.6*b))*s;c.globalAlpha=.8*(1-v/1.5)*Math.min(1,v/.06);c.drawImage(PS,x+(i%2?1:-1)*(20+150*a)*s*e-R*1.3,y-(8+46*b)*s*e*(1-.5*a)-R*.75,R*2.6,R*1.5)}c.restore()};
const HIT=[[N.bras,5],[N.bat[0],2],[N.bat[1],3],[N.bat[2],4],[N.fente[0],7],[N.fente[1],9],[N.fn[1],5],[N.ff[1],5],[N.saut[0]+.04,4],[N.saut[1],10],[N.cabre[4],11]];
A.secousse=u=>HIT.reduce((z,[t,f])=>z+f*bmp(u-t,.02,.34),0)+2.2*sm(w(u,N.cabre[2]-.1,N.cabre[2]))*(1-sm(w(u,N.cabre[3]-.1,N.cabre[3])));
const CAM=[[0,1,480,270],[.45,1,480,270],[1.3,1.2,610,318],[1.49,1.2,610,318],[1.57,1.27,632,322],[1.94,1.26,632,322],[2.02,1.35,655,325],[2.29,1.34,655,325],[2.37,1.44,680,328],[2.51,1.46,684,328],[2.6,1.36,670,322],[2.95,1.42,680,310],[3.1,1.32,668,312],[3.5,1.3,655,285],[4.1,1.2,630,256],[4.5,1.05,560,262],[4.9,1.05,560,262],[5.16,1.07,560,268],[5.34,1,500,270],[5.76,1,490,270],[5.84,1.05,530,276],[6.1,1.03,530,264],[6.65,1.03,530,266],[7.05,1,480,270],[1e9,1,480,270]];
A.cam=u=>{let n=1;while(n<CAM.length-1&&CAM[n][0]<u)n++;const a=CAM[n-1],b=CAM[n],q=sm(w(u,a[0],b[0])),z=mix(a[1],b[1],q);return z<1.002?null:[z,Math.max(480/z,Math.min(W-480/z,mix(a[2],b[2],q))),Math.max(270/z,Math.min(H-270/z,mix(a[3],b[3],q)))]};
A.bars=u=>.42*sm(w(u,.9,1.3))*(1-sm(w(u,4.3,5)));
/* le Veilleur baisse sa garde et s'approche ; un battement l'arrête, l'éclatement le repousse ; il tient bon, recule sous le bond, puis reprend sa place */
const RC=[[1.02,30,.42],[2.58,-48,.44],[5.84,-30,.42],[6.3,48,.75]];
A.hero=u=>{let dx=0;for(const [t,d,l]of RC){const q=w(u,t,t+l);if(q>0&&q<1)return{pose:'walk',o:{vit:d/l*6*q*(1-q)*(d>0?.8:1)},dx:dx+d*sm(q)};if(q>=1)dx+=d}
  const c=u<.9?ez(1-w(u,.1,.7)):0;if(c>.01)return{pose:'counter',o:{k:c},dx};
  const h=.3*bmp(u-1.53,.07,.3)+.3*bmp(u-3.06,.06,.3)+.6*bmp(u-N.saut[1]-.02,.04,.3)+.65*bmp(u-N.cabre[4]-.03,.07,.38);if(h>.02)return{pose:'hurt',o:{k:h},dx};
  const l=Math.max(.75*sm(w(u,1.96,2.3))*(1-sm(w(u,2.5,2.57))),.85*sm(w(u,3.4,3.8))*(1-sm(w(u,5.5,5.7))),.7*sm(w(u,7.08,7.25))*(1-sm(w(u,7.55,7.66))));return l>.01?{pose:'raise',o:{k:l,glow:1},dx}:{pose:'idle',o:{},dx}};
A.boss=(c,u,T,K)=>{
  {const v=u-N.bras;poudre(c,STX-310,v,.9,3);shards(c,STX-310,STY+4,v,12,TE,200,4)}
  N.bat.forEach((b,i)=>{for(const s of[-1,1])poudre(c,STX+s*170,u-b,.45+.2*i,11+i*2+s)});
  N.fente.forEach((b,i)=>{poudre(c,STX-60,u-b,.9+.3*i,21+i);poudre(c,STX+110,u-b,.9+.3*i,31+i)});
  BN.naitre(c,u,T,K);
  const sh=(x,y,t,n,col,v,sd)=>shards(c,x,y,u-t,n,col,v,sd);
  N.bat.forEach((b,i)=>{sh(STX-70,STY-185,b,7+i*4,W_,140+i*50,301+i);sh(STX+90,STY-175,b+.03,7+i*4,W_,140+i*50,311+i)});
  sh(STX+4,STY-205,N.fente[0],20,W_,330,321);sh(STX+4,STY-110,N.fente[0]+.03,12,W_,260,322);sh(STX+4,STY-190,N.fente[1],22,W_,380,323);sh(STX+4,STY-60,N.fente[1]+.03,14,W_,280,324);
  for(const [t,x,s]of[[N.fn[1],-102,.8],[N.ff[1],-67,.7]]){sh(STX+x,STY+16,t,12,TE,190,330+x);poudre(c,STX+x,(u-t)*1.1,s,41+x)}
  sh(STX-40,STY-120,N.saut[0]+.06,16,W_,360,341);sh(STX+90,STY-150,N.saut[0]+.2,26,W_,400,342);
  {const t=N.saut[1];poudre(c,STX-90,u-t,1.5,51);poudre(c,STX+110,u-t-.06,1.3,52);sh(STX-90,STY+18,t,18,TE,260,343);sh(STX+110,STY+18,t+.06,14,TE,230,344)}
  for(let i=0;i<4;i++)sh(CX-170+i*80,CY-310+i*20,N.ebr[0]+.05+i*.13,8,['#3f6d35','#71a749','#594834'],200,350+i);
  {const t=N.cabre[4],v=u-t;poudre(c,STX-100,v*1.85,1.7,61);poudre(c,STX-30,v*1.85,1.3,62);sh(STX-100,STY+18,t,24,TE,300,361);for(let k=0;k<7;k++){const z=v-.02-k*.04;if(z>0&&z<.55)SN.motte(c,560-k*42,STY-2,Math.sin(z/.55*Math.PI)*(1-k*.09),46,k+3)}}
  RAM.leafRain(c,700,120,u-N.fente[1],16,5);RAM.leafRain(c,620,90,u-N.cabre[2],24,7)};
return A})();
