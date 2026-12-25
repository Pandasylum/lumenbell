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
