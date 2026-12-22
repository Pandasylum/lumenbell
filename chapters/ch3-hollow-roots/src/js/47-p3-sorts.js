/* ===================== SORTS3 : la matière des sorts et des contres de la phase III, faite avec les brins du boss (BN, 45-p3-corps.js) =====================
   Mêmes signatures, mêmes instants et mêmes places que les dessins d'origine : seul le trait change.
   Tout part de la terre ou du boss, pousse, frappe, puis se retire par où il est venu : rien n'apparaît ni ne s'efface sur place. */
const SORTS3=scene=>{const{LEAF,LEAFV,IVY,BRP,VX,GYW,DOME,MOUTH,STX,STY,CX,CY,RGp,RGe,bzAt,lueurB,eclair}=scene,{rnd,pg,sm,ez,cl}=B3;
const {rub,sp,spc,forme,fil,tr,mousse,mix,m2,EC,EO,CO,SEV,SEH}=BN;
const TIGE={s:'#1c2518',b:'#425331',l:'#748a4c',h:'#abbe89',k:'#0e150f'},RON={s:'#121211',b:'#3a2e22',l:'#6f583a',h:'#aa9a7b',k:'#0b0c0c'};
const LC=[['#7f5323','#b7833d','#cba166'],['#966628','#ba8945','#ecc070'],['#ad7e3a','#c7a264','#f6d592'],['#5c3f1c','#916832','#b3874a'],['#345a2c','#5c9445','#83ae65'],['#477736','#7ab05b','#9bc875'],['#5e8e47','#83ae65','#b5dd97'],['#c67c28','#ffb84a','#fff0b8']];
const LI={};LEAF.forEach((k,i)=>LI[k]=i);LEAFV.forEach((k,i)=>LI[k]=4+i);
/* sprites : feuilles (à plat, de trois quarts), glands, épine, luciole ; gardés avec ceux du boss (libérés avec lui) */
function K(){const S=BN.SP();if(S.sn)return S.sn;const spr=BN.spr,s={};
  const feu=(C,v)=>spr(-13,-9,13,9,c=>{const h=v?3:6,b=v?1.5:-1,up=sp([[-11,0],[-5,-h*.8+b],[2,-h+b],[8,-h*.45],[12,0]],5),lo=sp([[-11,0],[-5,h*.8+b],[2,h*.9+b],[8,h*.5],[12,0]],5),md=sp([[-12.4,.6],[-5,b*.6],[3,b*.5],[12,0]],5);
    fil(c,up.concat(lo.slice().reverse()),C[0]);fil(c,up.concat(md.slice().reverse()),C[1]);fil(c,up.concat(up.map((q,i)=>m2(q,md[Math.min(md.length-1,Math.round(i*md.length/up.length))],.42)).reverse()),C[2]);
    tr(c,md,C[0],1.1);for(const x of[-5,-.5,4])tr(c,[[x,b*.5],[x+3,-h*.55+b]],C[0],.6)},4);
  s.f=LC.map(C=>[feu(C,0),feu(C,1)]);
  s.gland=spr(-9,-11,9,12,c=>{forme(c,spc([[-5.4,-1],[-5,5],[0,10.6],[5,5],[5.4,-1]],5),'#a4753a',[[[[0,-4],[8,-4],[6,9],[0,11]],'#6b4822'],[[[-5,-1],[-2.6,-1],[-2.4,6],[-4.6,4]],'#c4a16c']],'#f0cd8c',1);forme(c,spc([[-7,0],[-6,-6],[0,-8.6],[6,-6],[7,0],[0,2]],5),'#433422',[[[[1,-9],[9,-7],[8,3],[1,3]],'#251e16']],'#977f55',1);tr(c,[[0,-8],[1.6,-10.8]],'#433422',2);fil(c,spc([[-2.6,2],[-1,1],[0,3],[-1.4,5.6]],3),'#afcf71')},5);
  s.ep=spr(-9,-6,11,6,c=>{const Q=sp([[-8,-4],[0,-3],[10,1]],5).concat(sp([[10,1],[-1,2.4],[-8,4]],5));fil(c,Q,'#96835a');fil(c,sp([[-8,-4],[0,-3],[10,1]],5).concat(sp([[10,1],[0,-.6],[-8,-.4]],5)),'#d2caa7');tr(c,sp([[-8,-4],[0,-3],[10,1]],5),'#f7efcc',.8)},4);
  s.lu=spr(-14,-14,14,14,c=>{const g=c.createRadialGradient(0,0,0,0,0,14);g.addColorStop(0,'rgba(200,228,98,.62)');g.addColorStop(.42,'rgba(185,207,90,.2)');g.addColorStop(1,'rgba(185,207,90,0)');c.fillStyle=g;c.fillRect(-14,-14,28,28)},3);
  s.pa=spr(-8,-6,8,6,c=>{const Q=spc([[-7,0],[-2,-4.6],[4,-4.4],[7,0],[4,4],[-2,3.8]],4);fil(c,Q,'#e08e2c');fil(c,Q.map(q=>[q[0]*.86,q[1]*.8-1]),'#ffc562');fil(c,sp([[-2,-2.6],[2,-3.8],[5.4,-1.4]],4).concat([[1,-1.6]]),'#fff0be')},4);
  S.sn=s;return s}
const im=(c,e)=>c.drawImage(e.e,e.x0,e.y0,e.w,e.h);
/* feuille : elle se retourne en volant (à plat, de tranche, de l'autre côté) */
function leaf(c,x,y,s,rot,col,am){const i=LI[col],k=K(),F=k.f[i==null?0:i],q=Math.cos(rot*1.35+x*.011),e=s/11.5;c.save();c.translate(x,y);c.rotate(rot);c.scale(e,e*(q<0?-1:1)*(.34+.66*Math.abs(q)));const v=Math.abs(q)<.6?1:0;im(c,F[v]);if(am>0){c.globalAlpha*=am;im(c,k.f[7][v])}c.restore()}
function petale(c,x,y,s,rot,i,w,am){const P=BN.SP().pet,n=BN.PETC.length,q=Math.cos(rot*1.2+i);c.save();c.translate(x,y);c.rotate(rot);c.scale(s/6,s/6*(q<0?-1:1)*(.4+.6*Math.abs(q)));im(c,P[w?n+i%BN.WILC.length:i%n]);if(am>0){c.globalAlpha*=am;im(c,K().pa)}c.restore()}
function blossom(c,x,y,s,a){if(a<=0)return;const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,a*1.6);BN.poser(c,x,y,s/7.2*(.55+.45*a),x*.3,Math.abs(Math.round(x*7))%3,a<.55);c.globalAlpha=g}
/* pétales : ils se détachent des fleurs de la ramure, là où elles sont, et suivent le vent */
function petals(c,T,a,b,from,wil){const r=rnd(77),F=BN.BM.list,on=F.length&&Math.abs(F[0].x-from[0])<340;for(let i=0;i<70;i++){const v=.9+r()*.5,ph=r(),h=r(),z=3.4+r()*2.6,u=(T*.45*v+ph)%1;if(u<a||u>b)continue;const o=on?F[i%F.length]:{x:from[0],y:from[1]},g=Math.min(1,(u-a)/.05)*(1-pg(u,Math.max(a,b-.08),b));
  petale(c,mix(o.x,-40,u)+Math.sin(T*2+i)*16*u,mix(o.y,GYW-90+h*80,Math.pow(u,.8))+Math.sin(T*3+i*1.7)*16*Math.min(1,u*4),z*(.3+.7*g),T*4*v+i,i,wil)}}
/* éclats : deux faces, une prend la lumière */
function shards(c,x,y,d,n,cols,v,seed,dir,spr_){if(d<0||d>.6)return;const r=rnd(seed),a0=dir==null?-Math.PI/2:dir,w=spr_==null?4:spr_;for(let i=0;i<n;i++){const a=a0+(r()-.5)*w,s=v*(.4+r()),px=x+Math.cos(a)*s*d,py=y+Math.sin(a)*s*d+420*d*d,z=(3+r()*6)*(1-d/.6),q=r()*6+d*9,cq=Math.cos(q),sq=Math.sin(q),col=cols[i%cols.length],P=(u,h)=>[px+(u*cq-h*sq)*z,py+(u*sq+h*cq)*z];
  if(LI[col]!=null){leaf(c,px,py,z*1.3,q,col);continue}
  fil(c,[P(-1.6,.1),P(-.5,-.42),P(1.7,-.12),P(.1,.42)],col);if(z>2.4)fil(c,[P(-1.6,.1),P(-.5,-.42),P(1.7,-.12),P(0,.02)],'rgba(246,232,190,.3)')}}
/* la terre qui se soulève au pied d'une racine : mottes, dalles qui basculent, poussière mate */
function motte(c,x,y,k,w,seed){if(k<=0)return;const r=rnd(seed);for(let i=0;i<5;i++){const v=i/4-.5,X=x+v*w*(.7+.3*k),h=(7+r()*7)*k*(1-Math.abs(v)*.8),W2=(9+r()*7)*(.6+.4*k),F=spc([[X-W2,y+5],[X-W2*.5,y-h],[X+W2*.3,y-h*1.15],[X+W2,y+5]],3);forme(c,F,i%2?'#20201b':'#302c21',[[F.map(p=>[p[0]+W2*.3,p[1]-h*.55]),'#504532']],'#8f855f',.9)}}
/* racine qui jaillit : trois brins qui se vrillent, sortis du même trou ; elle frémit à l'impact puis rentre sous terre */
function spike(c,x,d,h){if(d<-RGT.grow||d>.9)return;const y=GYW+8,g=d<0?Math.pow(1+d/RGT.grow,2):d<.55?1:1-sm((d-.55)/.35),H=h*g*(1+(d>=0?.07*Math.exp(-d*9)*Math.cos(d*34):0));if(H<=1)return;const S=x*7|0,tw=(d>=0?Math.exp(-d*7)*Math.sin(d*40)*5:0);
  c.save();c.beginPath();c.rect(x-90,y-h*1.4,180,h*1.4+4);c.clip();const off=h-H;
  for(const [dx,s,p,lean] of[[-15,.6,EO,-13],[15,.72,EO,15],[0,1,EC,4]]){const hh=h*s,P=[];for(let i=0;i<=16;i++){const v=i/16;P.push([x+dx+lean*v*v+Math.sin(v*7+dx)*4.5*(1-v)+tw*v*v,y+6-hh*v+off*s])}
    rub(c,P,[10*s+3,9*s+1,6.5*s,3.6*s,.4],p,{n:s===1?2:1,seed:S+dx,li:.72,rim:1.2,warm:dx<0?.3:0,sec:1});
    if(s===1){fil(c,[[P[16][0],P[16][1]-3],[P[13][0]-3.4,P[13][1]],[P[13][0]+3.4,P[13][1]+2]],CO.b);fil(c,[[P[16][0],P[16][1]-3],[P[13][0]+.4,P[13][1]+1],[P[13][0]+3.4,P[13][1]+2]],CO.l);tr(c,P.slice(3,13).map((q,i)=>[q[0]-1+Math.sin(i*.9)*1.6,q[1]]),SEV(.75*g),1.7);tr(c,P.slice(3,13).map((q,i)=>[q[0]-1+Math.sin(i*.9)*1.6,q[1]]),SEH(.5*g),.7)}}
  c.restore();motte(c,x,y,Math.min(1,g*2.2),62,S);shards(c,x,y,d,8,['#302c21','#594b34'],160,x|0)}
/* onde de racines : la terre se bombe, trois dos de racine la crèvent et replongent, les dalles basculent derrière */
function onde(c,x){const y=GYW+10,ph=x*.045;fil(c,spc([[x-78,y+7],[x-44,y-2],[x-8,y-21],[x+26,y-9],[x+80,y+6],[x,y+10]],5),'#121211');
  for(const [o,h,w,p] of[[30,17,6,EO],[-22,20,6.5,EO],[2,31,8.5,EC]])rub(c,sp([[x+o-32,y+6],[x+o-15,y-h*(.75+.1*Math.sin(ph+o))],[x+o+4,y-h],[x+o+21,y-h*.45],[x+o+31,y+7]],5),[w*.6,w,w*1.05,w*.8,w*.4],p,{n:1,seed:o+40,li:.75,warm:o<0?.35:0,sec:1});
  for(let i=0;i<4;i++){const u=i/3,X=x+34+u*44,a=.5*(1-u)*(i%2?-1:1),k=1-u;c.save();c.translate(X,y+1-7*k);c.rotate(a);fil(c,[[-12,-2],[11,-3],[13,3],[-11,4]],'#40524e');fil(c,[[-12,-2],[11,-3],[11,-.6],[-10,.4]],'#677c76');c.restore()}
  const r=rnd(Math.floor(x/14));for(let i=0;i<6;i++){c.fillStyle=i%2?'#594b34':'#302c21';const X=x-40+r()*70,Y=y-20-r()*22;c.fillRect(X,Y,2+r()*3,2+r()*2)}}
/* étau : deux troncs de racines tressées qui sortent de terre, se cambrent et se referment, doigts d'écorce au bout */
function etau(c,u,sq,T){if(u<=0)return;for(const s of[-1,1]){const b=[VX+s*100,GYW+10],top=[VX+s*(34-3*sq),GYW-150-14*sq],m=[VX+s*(150-10*sq),GYW-120],n=Math.max(3,Math.round(24*u)+1),t=Math.sin(T*40)*2*sq,A=[];for(let i=0;i<n;i++)A.push(bzAt(b,m,top,i/24*Math.min(1,u*24/(n-1))));const g=i=>1-i/26;
  for(const [o,w,p,f] of[[1,9,EO,0],[-1,11,EC,2.1]])rub(c,A.map((q,i)=>[q[0]+t+o*s*7*Math.cos(i*.42+f)*g(i),q[1]+Math.sin(i*.42+f)*3]),[w+5,w+3,w,w*.7,2],p,{n:2,seed:60+o,li:.7,rim:1.1,warm:s>0?.3:0,sec:1});
  for(let i=4;i<n-1;i+=3){const q=A[i],k=Math.min(1,(n-1-i)/4);rub(c,sp([[q[0]+t,q[1]],[q[0]-s*9*k,q[1]+1],[q[0]-s*19*k,q[1]+9]],3),[4.5*k,3*k,.3],EC,{li:.8})}
  const V=A.map((q,i)=>[q[0]+t+Math.sin(i*.9)*4,q[1]]);BN.flux(c,V,.35+.6*sq,T,s>0?.3:0,1.8);motte(c,b[0],b[1]-2,Math.min(1,u*3),80,s+5)}}
/* jeune pousse : elle sort de son gland, se déroule, ses feuilles s'ouvrent l'une après l'autre ; le fouet part du pied et claque au bout */
function sapling(c,x,gy,g,wh,T,seed,hh){if(g<=0)return;const H=(hh||190)*ez(g),P=[],B=(hh||190)>200?1.25:1,cu=(1-g)*1.5;let a=-Math.PI/2,X=x,Y=gy;const N=16;
  for(let i=0;i<=N;i++){const v=i/N;P.push([X,Y]);const lag=cl(wh*1.35-v*.35,0,1.4),bend=-lag*v*1.55-cu*v*v*1.9+Math.sin(T*2.6+v*3+seed)*.05*v;a=-Math.PI/2+bend;X+=Math.cos(a)*H/N;Y+=Math.sin(a)*H/N}
  motte(c,x,gy,Math.min(1,g*3),40,seed+3);
  rub(c,P,[7*B,5.6*B,4.4*B,3*B,.6],TIGE,{n:1,seed,li:.8,rim:1.3,warm:.3,sec:1});
  for(let i=4;i<N;i+=2){const o=cl((g*N-i*.82)/3.2,0,1);if(o<=0)continue;const q=P[i],p=P[i-1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),sd=i%4?1:-1,L=(15-i*.35)*B*o*(1+.22*Math.sin(o*Math.PI)),b=an+sd*(1.05-.35*o)+Math.sin(T*3+i)*.07-wh*.25*sd,e=[q[0]+Math.cos(b)*L*.55,q[1]+Math.sin(b)*L*.55];tr(c,[q,e],TIGE.b,1.8);leaf(c,e[0]+Math.cos(b)*L*.6,e[1]+Math.sin(b)*L*.6,L*.82,b,LEAFV[i/2%3|0])}
  /* le dard */const t=P[N],p=P[N-1],an=Math.atan2(t[1]-p[1],t[0]-p[0]);c.save();c.translate(t[0],t[1]);c.rotate(an);const z=B*(.5+.6*Math.min(1,g));c.scale(z,z);im(c,K().ep);c.restore()}
function acorn(c,x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot);c.scale(s/7,s/7);im(c,K().gland);c.restore()}
/* vesse-de-loup : la terre se fend, elle pousse, enfle et se tend ; sa peau craque, le pore s'ouvre ; crevée, il reste une collerette de peau */
const VE_={s:'#867b5b',b:'#a8a183',l:'#d1cba9',h:'#fbf4d2'};
function puffball(c,x,gy,g,sw,b){if(g<=0)return;const s=(24+sw*20)*ez(g),crev=b!=null&&b>=0;if(crev&&b>=.5)b=.5;
  if(crev){const k=ez(Math.min(1,b/.12)),f=1-pg(b,.3,.5);if(f<=0){return}c.save();c.globalAlpha*=Math.min(1,f*1.5);for(let i=0;i<7;i++){const a=-Math.PI*(.06+i*.147),L=s*(.9-.35*k),e=[x+Math.cos(a)*L*(1+.35*k),gy-4+Math.sin(a)*L*(1-.55*k)];fil(c,sp([[x+Math.cos(a-.2)*s*.5,gy+3],[x+Math.cos(a-.12)*L,gy-4+Math.sin(a)*L*.6],e],3).concat(sp([e,[x+Math.cos(a+.16)*L*.8,gy-2+Math.sin(a)*L*.4],[x+Math.cos(a+.24)*s*.5,gy+3]],3)),i%2?VE_.b:VE_.s);tr(c,[e,[x+Math.cos(a-.12)*L,gy-4+Math.sin(a)*L*.6]],VE_.h,1)}
    fil(c,spc([[x-s*.6,gy+2],[x,gy-7],[x+s*.6,gy+2],[x,gy+6]],4),'#322d20');c.restore();motte(c,x,gy,f,s*1.6,x|0);return}
  const cy=gy-s*.74,rx=s*(1+sw*.05),ry=s*(.8-sw*.02),F=spc([[x-rx*.42,gy+3],[x-rx*.78,cy+ry*.5],[x-rx,cy-ry*.1],[x-rx*.62,cy-ry*.82],[x,cy-ry*1.04],[x+rx*.62,cy-ry*.82],[x+rx,cy-ry*.1],[x+rx*.78,cy+ry*.5],[x+rx*.42,gy+3]],4);
  c.fillStyle='rgba(8,24,34,.45)';c.beginPath();c.ellipse(x+3,gy+3,rx*1.05,4,0,0,TAU);c.fill();
  forme(c,F,VE_.b,[[F.map(q=>[q[0]-rx*.3,q[1]+ry*.72]),VE_.s],[spc([[x-rx*.3,cy-ry*1.2],[x+rx*.9,cy-ry*1.1],[x+rx*1.1,cy],[x+rx*.62,cy+ry*.1],[x+rx*.1,cy-ry*.3]],4),VE_.l]],VE_.h,1.4);
  /* écailles de la peau, qui s'écartent quand elle se tend */
  const r=rnd((x|0)+3);for(let i=0;i<9;i++){const u=-.8+1.6*(i+.5)/9,v=-.7+r()*.9,X=x+u*rx*.86*(1+sw*.04),Y=cy+v*ry*.75*Math.sqrt(1-u*u*.6),z=(1.6+r()*1.6)*(1+sw*.35);fil(c,[[X-z*1.3,Y],[X,Y-z],[X+z*1.3,Y+.4],[X,Y+z*.8]],i%3?'#968a67':'#706446')}
  if(sw>.05){const w=Math.min(1.4,sw)*rx*.16;for(const q of[-1,0,1])tr(c,[[x+q*3,cy-ry*1.0],[x+q*rx*.13+1.5,cy-ry*.84],[x+q*rx*(.24+.06*sw),cy-ry*(.62+.1*Math.abs(q))]],'#5b5036',1+w*.12);fil(c,spc([[x-w,cy-ry*1.02],[x,cy-ry*1.13],[x+w,cy-ry*1.02],[x,cy-ry*.93]],4),'#3a3223');fil(c,spc([[x-w*.6,cy-ry*1.01],[x,cy-ry*1.06],[x+w*.6,cy-ry*1.01],[x,cy-ry*.97]],3),'#e1ddb8')}
  motte(c,x,gy+1,Math.min(1,g*1.6),s*1.9,x|0)}
/* nuage de spores : des bouffées mates qui gonflent et roulent vers le Veilleur, du grain dedans */
function spores(c,x,y,d,tx){if(d<0||d>.8)return;const r=rnd(x|0),v=d/.8,B=[];for(let i=0;i<11;i++){const a=r()*TAU,rr=(6+r()*26)*ez(Math.min(1,v*2.2)),k=Math.min(1,v*1.6)*(.45+r()*.55);B.push([mix(x,tx,k)+Math.cos(a)*rr,y-20+Math.sin(a)*rr*.55-v*18,(11+r()*11)*ez(Math.min(1,v*4))*(1-sm(pg(v,.5,1)))])}
  for(const [o,col] of[[0,'#877f63'],[.16,'#b4ae90'],[.4,'#cfcaa7']]){c.fillStyle=col;c.beginPath();for(const b of B)if(b[2]>.6){const q=b[2]*(1-o);const X=b[0]+b[2]*o*.45,Y=b[1]-b[2]*o*.95;c.moveTo(X+q,Y);c.arc(X,Y,q,0,TAU)}c.fill()}
  for(let i=0;i<22;i++){const a=r()*TAU,rr=(14+r()*52)*ez(Math.min(1,v*2)),X=mix(x,tx,Math.min(1,v*1.6)*(.5+r()*.5))+Math.cos(a)*rr,Y=y-20+Math.sin(a)*rr*.6-v*20,z=(1.2+r()*1.9)*(1-sm(pg(v,.55,1)));if(z>.2){c.fillStyle=i%3?'#dfdbb9':'#fdf8da';c.beginPath();c.arc(X,Y,z,0,TAU);c.fill()}}}
/* luciole : un insecte, pas un point : ailes qui vibrent, abdomen de sève, lueur courte */
function firefly(c,x,y,a,am,z){if(a<=0)return;if(z){c.save();c.translate(x,y);c.scale(z,z);firefly(c,0,0,a,am);c.restore();return}a=Math.min(1,a);const k=K(),g=c.globalAlpha;c.globalAlpha=g*a;c.drawImage(k.lu.e,x-12,y-12,24,24);const w=(Math.round(x*3+y*5)&1)?.75:.25;c.fillStyle='rgba(226,236,204,.3)';for(const s of[-1,1]){c.beginPath();c.ellipse(x+s*2.6,y-3.6,3.4,1.7,s*(-1.05+w),0,TAU);c.fill()}c.fillStyle='#30321f';c.beginPath();c.ellipse(x,y-2.1,1.2,1.7,0,0,TAU);c.fill();c.fillStyle=am?'#ffd873':'#cbe766';c.beginPath();c.ellipse(x,y+1.2,2.5,3.1,0,0,TAU);c.fill();c.fillStyle='#fdffe4';c.beginPath();c.ellipse(x-.2,y+1.5,1.3,1.8,0,0,TAU);c.fill();c.globalAlpha=g}
function epine(c,q,an,z){c.save();c.translate(q[0],q[1]);c.rotate(an);c.scale(z,z);c.translate(7,0);im(c,K().ep);c.restore()}
/* un brin de ronce : tige vrillée, épines crochues qui poussent derrière la pointe, petites feuilles */
function ronce(c,Q,w,T,o){o=o||{};const n=Q.length;if(n<2)return;const P=n<5?sp(Q,3):Q,m=P.length,G=rub(c,P,[w,w*1.05,w*.95,w*.8,.6],o.p||RON,{n:1,seed:o.seed||3,li:.8,rim:1.3,warm:o.warm==null?.35:o.warm,sec:1});if(!G)return;
  for(let i=2,j=0;i<m-1;i+=o.pas||2,j++){const a=P[i-1],b=P[i+1],an=Math.atan2(b[1]-a[1],b[0]-a[0]),sd=j%2?1:-1,z=Math.min(1,(m-1-i)/3)*w/6.4;if(z>.1){if(j%3===2&&!o.nu)leaf(c,P[i][0]+Math.cos(an+sd*1.2)*9*z,P[i][1]+Math.sin(an+sd*1.2)*9*z,7*z,an+sd*1.1,LEAFV[j%3]);else epine(c,P[i],an+sd*(1.95),.62*z)}}return G}
/* la ronce du dôme : ses deux brins montent, se courbent et se cherchent ; la pointe tâtonne */
function bramble(c,u,T,sq){if(u<=0)return;sq=sq||0;IVY.forEach((P,j)=>{const L=P.length-1,e=Math.max(1.2,L*u),n=Math.floor(e),f=1-.1*sq,at=i=>{const q=P[i];return i>=P.length*.45?[VX+(q[0]-VX)*f,GYW+(q[1]-GYW)*f]:[q[0],q[1]+Math.sin(i+j)*3]},Q=[];for(let i=0;i<=n;i++)Q.push(at(i));if(n<L)Q.push(m2(at(n),at(n+1),e-n));const k=Q.length;if(u<1&&k>3){const t=Q[k-1],a=Math.atan2(t[1]-Q[k-2][1],t[0]-Q[k-2][0])+(j?1:-1)*(.5+.4*Math.sin(T*9));Q.push([t[0]+Math.cos(a)*11,t[1]+Math.sin(a)*11])}
  ronce(c,Q,5.4+1.6*sq,T,{seed:21+j});if(k>16)ronce(c,Q.slice(4).map((q,i)=>[q[0]+Math.sin(i*.8+j)*7,q[1]-3+Math.cos(i*.8)*4]),2.6+sq,T,{seed:31+j,p:TIGE,pas:3,warm:0})})}
/* la branche maîtresse du sous-bois : elle sort de terre, se cambre, ses rameaux et ses feuilles poussent derrière la pointe */
const brP=(down,u)=>{const L=BRP.length-1,e=L*Math.min(1,u),n=Math.floor(e),q=i=>[BRP[i][0],BRP[i][1]+(down||0)*Math.pow(i/22,2)*40],R=[];for(let i=0;i<=n;i++)R.push(q(i));if(n<L)R.push(m2(q(n),q(n+1),e-n));return R};
function rameau(c,P,u,T,am){const n=P.length;if(n<3)return;const g=Math.min(1,n/8);
  rub(c,P.map((q,i)=>[q[0]+6*Math.cos(i*.5)*(1-i/26),q[1]+3]),[13,11,8,5,1].map(x=>x*g),EO,{n:1,seed:52,li:.6,sec:1});
  for(let i=4,j=0;i<n-1;i+=2,j++){const o=Math.min(1,(n-1-i)/4),q=P[i],sd=j%2?1:-1,a=Math.atan2(P[i+1][1]-P[i-1][1],P[i+1][0]-P[i-1][0])+sd*(.8+.12*Math.sin(T*1.7+i)),L=(24+(i*7%13))*o,e=[q[0]+Math.cos(a)*L,q[1]+Math.sin(a)*L+4*o];rub(c,sp([q,m2(q,e,.5).map((v,k)=>v+(k?-3:0)),e],4),[4.2*o,3*o,.6],sd>0?EC:EO,{li:.8});for(let k=0;k<3;k++)leaf(c,e[0]+(k-1)*6*o,e[1]+(k%2?-5:4)*o,(8.5-k)*o,a+(k-1)*.7+Math.sin(T*2+i+k)*.12,k===1&&j%3===0?LEAF[1]:LEAFV[(i+k)%3],am)}
  rub(c,P,[17,14.5,11,7.5,1.4].map(x=>x*g),EC,{n:3,seed:51,nl:1,li:.7,rim:1.3,warm:.45,sec:1});if(n>12)mousse(c,P[6][0]+4,P[6][1],26,8,9);if(am>0)tr(c,P.slice(1,-1).map(q=>[q[0]-3,q[1]]),'rgba(255,214,120,'+.85*am+')',2.2)}
function branchArc(c,u,T,down){if(u<=0)return;const P=brP(down,u);rameau(c,P,u,T,0);motte(c,BRP[0][0],GYW+7,Math.min(1,u*4),70,17)}
/* sève sous terre : la dalle se fend devant elle, la fente se referme derrière */
function seveSol(c,x0,x1,lt,t0,ti){const q=RGp(lt,t0,ti),f=1-RGp(lt,ti,ti+.35);if(q<=0||f<=0)return;const y=GYW+8,e=mix(x0,x1,RGe(q)),b=mix(x0,x1,Math.max(0,RGe(q)-.42)),N=14,P=[],dir=Math.sign(x1-x0);for(let i=0;i<=N;i++){const X=mix(b,e,i/N);P.push([X,y+Math.sin(X*.13)*2.6+Math.sin(X*.31)*1.6])}
  const L=(k,col)=>{const A=[],B=[];P.forEach((p,i)=>{const w=k*f*Math.sin(Math.min(1,(i+.6)/N*1.15)*Math.PI*.62);A.push([p[0],p[1]-w*.5]);B.push([p[0],p[1]+w*.5])});fil(c,A.concat(B.reverse()),col)};
  L(12,'#0a0f0d');for(let i=3;i<N;i+=3){const p=P[i],s=i%2?1:-1;tr(c,[p,[p[0]-dir*6,p[1]+s*4],[p[0]-dir*13,p[1]+s*5.5]],'rgba(6,10,4,'+f+')',2)}L(5.5,SEV(f));L(2.2,SEH(f));
  const h=P[N];for(let i=0;i<3;i++){const X=h[0]-dir*(4+i*13),k=(1-i/3)*f*(q<1?1:0);if(k>.05){c.save();c.translate(X,y-3-5*k);c.rotate((i%2?-.3:.35)*k*dir);fil(c,[[-9,-2],[8,-2.6],[9,2.4],[-8,3]],'#40524e');fil(c,[[-9,-2],[8,-2.6],[8,-.6],[-8,.2]],'#738984');c.restore()}}}
/* rafale : des nappes d'air qui filent en s'effilant, et les feuilles qu'elles portent */
function gust(c,d,big,seed,bare){if(d<0||d>.75)return;const v=d/.75,r=rnd(seed),n=bare?0:big?40:18;
  for(let k=0;k<(big?6:3);k++){const o=(k-(big?2.5:1))*(big?30:24),hd=ez(Math.min(1,v*1.15+.02*k)),tl=ez(Math.max(0,v*1.15-.5)),Q=[],N=12;if(hd-tl<.04)continue;for(let i=0;i<=N;i++){const u=mix(tl,hd,i/N);Q.push([mix(MOUTH[0]-6,VX+DOME*.3,u),mix(MOUTH[1],GYW-80+o,u)+Math.sin(u*7+k*1.3+d*6)*(9+u*9)])}
    const w=(big?10:6.5)*(1-.4*v),A=[],B=[];Q.forEach((q,i)=>{const z=w*Math.sin(i/N*Math.PI);A.push([q[0],q[1]-z*.5]);B.push([q[0],q[1]+z*.5])});fil(c,A.concat(B.reverse()),'rgba(222,230,208,'+(.42*(1-pg(v,.75,1)))+')');tr(c,Q.slice(3,-1),'rgba(246,250,232,'+(.6*(1-pg(v,.7,1)))+')',1.1)}
  for(let i=0;i<n;i++){const o=r(),a=r(),z=8+r()*6;leaf(c,mix(MOUTH[0],VX+DOME*.4,v)+(o-.5)*90,mix(MOUTH[1],GYW-80,v)+(a-.5)*(big?200:120)*Math.min(1,v*2.4),z*Math.min(1,v*6),v*8+i,LEAF[i%4])}}
/* la racine qui pousse le Porteur : elle rampe derrière lui, deux doigts d'écorce au creux de son dos */
function pousse(c,tip,b,rk,T){const m=[mix(b[0],tip[0],.5),GYW-2],N=20,e=N*rk,n=Math.floor(e),P=[];for(let i=0;i<=n;i++){const q=bzAt(b,m,tip,i/N);P.push([q[0],q[1]+Math.sin(i*.7+T*2)*3*Math.sin(i/N*Math.PI)])}if(n<N)P.push(bzAt(b,m,tip,rk));if(P.length<4)return;const t=P[P.length-1];
  rub(c,P.map((q,i)=>[q[0],q[1]+5+Math.sin(i*.8)*3]),[8,7,5,3.4,1],EO,{n:1,seed:71,li:.6,sec:1});rub(c,P,[12,10.5,8.4,6,4],EC,{n:2,seed:72,nl:1,li:.7,rim:1.2,warm:.4,sec:1});for(const s of[-1,1])rub(c,sp([t,[t[0]-7,t[1]+s*9],[t[0]-17,t[1]+s*7]],4),[4,3.2,.5],EC,{li:.8});BN.flux(c,P,.55,T,.2,1.4)}
/* nuées d'orage : des masses rondes à trois tons, le ventre éclairé quand la foudre gronde */
function storm(c,T,k){if(k<=.01)return;c.save();c.fillStyle='rgba(6,8,26,'+.55*k+')';c.fillRect(-60,-60,W+120,H+120);const x0=DEC.MOON[0],fl=Math.sin(T*31)>.75?1:0;
  for(let i=0;i<9;i++){const r=rnd(140+i),dep=i%3,x=x0-300+i*76+Math.cos(T*.9+i*.7)*(26+i*5)-(1-k)*(150+dep*50),y=6+dep*25-(1-k)*70+Math.sin(T*1.3+i)*5,w=120+r()*80,F=[];for(let j=0;j<=8;j++){const u=j/8;F.push([x-w+2*w*u,y+(10+r()*16+5*Math.sin(T*2+j+i))*Math.sin(u*Math.PI)+(j%2?9:0)])}const Q=spc(F.concat([[x+w*.8,y-40],[x,y-58],[x-w*.8,y-40]]),4),C=[['#171932','#272a4a','#4b4f7c'],['#1e2140','#31345a','#5b6090'],['#262a4c','#3d416c','#737aae']][dep];
    c.globalAlpha=.94*k;fil(c,Q,C[0]);fil(c,Q.map(q=>[q[0]+8,q[1]-13]),C[1]);if(fl){c.globalAlpha=.5*k;fil(c,Q.map(q=>[q[0]+4,q[1]-22]),C[2])}c.globalAlpha=.55*k;tr(c,Q.slice(2,30),C[2],1.4)}
  c.globalAlpha=1;if(fl)lueurB(c,x0,40,170,.35*k);c.restore()}
/* le sol s'ouvre avant la pousse : une fente de sève qui s'étire, la terre se bombe */
function fente(c,x,y,k){if(k<=0)return;const L=30*ez(k),P=[[x-L,y+2],[x-L*.45,y-1],[x-2,y+1.5],[x+L*.4,y-1.5],[x+L,y+1]],A=P.map((q,i)=>[q[0],q[1]-2.6*Math.sin(i/4*Math.PI)*k]),B=P.map((q,i)=>[q[0],q[1]+2.6*Math.sin(i/4*Math.PI)*k]);motte(c,x,y-1,k*.55,46,x|0);fil(c,A.map(q=>[q[0],q[1]-1.5]).concat(B.slice().reverse().map(q=>[q[0],q[1]+1.5])),'#0a0f0d');fil(c,A.concat(B.reverse()),SEV(.9));tr(c,P.slice(1,4),SEH(.9),1.1)}
/* la terre remuée au bord des moitiés de souche qui s'enfoncent */
function enfouir(c,k,a){if(k<=0||a<=0)return;c.save();c.globalAlpha*=a*Math.min(1,k*6);for(const [x,w,sd] of[[STX-150,175,3],[STX+160,175,8]]){const r=rnd(sd),F=[];for(let i=0;i<=10;i++){const u=i/10;F.push([x-w+2*w*u,STY+4-(5+r()*9)*Math.sin(u*Math.PI)])}for(let i=10;i>=0;i-=2)F.push([x-w+2*w*i/10,STY+9+(i%4)]);forme(c,spc(F,3),'#16201e',[[spc(F,3).map(q=>[q[0]+4,q[1]-7]),'#27352f']],'#495c4e',1)}c.restore()}
/* tornade de foudre : des nappes de vent qui s'enroulent l'une dans l'autre, le ventre sombre, l'arête claire ; elle monte du sol, aspire, puis se défait vers le ciel */
function tornado(c,x,gy,h,w,T,ch,al){if(h<=4||al<=0)return;c.save();c.globalAlpha*=al;c.lineCap='round';const N=15,sx=v=>x+Math.sin(v*3.2+T*1.7)*16*v+Math.sin(v*7-T*3)*5*v,rad=v=>mix(w*.15,w,Math.pow(v,.9))*(1+.07*Math.sin(v*9-T*6));
  const croi=(v,a0,len,ep,col)=>{const y=gy-v*h,R=rad(v),A=[],B=[];for(let i=0;i<=12;i++){const u=i/12,a=a0+len*u,e=Math.sin(u*Math.PI)*ep;A.push([sx(v)+Math.cos(a)*R,y+Math.sin(a)*R*.17-e*.5]);B.push([sx(v)+Math.cos(a)*R*.985,y+Math.sin(a)*R*.17+e*.5])}fil(c,A.concat(B.reverse()),col)};
  const cor=(k,col)=>{const A=[],B=[];for(let i=0;i<=22;i++){const v=i/22,q=1+.05*Math.sin(v*24-T*9);A.push([sx(v)-rad(v)*k*q,gy-v*h]);B.push([sx(v)+rad(v)*k*q*(k<1?.72:1),gy-v*h])}fil(c,A.concat(B.reverse()),col)};
  for(let i=0;i<N;i++){const v=(i+.5+(T*1.1)%1)/N;if(v<1)croi(v,Math.PI+.2+Math.sin(i*2.1+T*2)*.3,2.6,13+15*v,'rgba(18,20,40,.6)')}
  cor(1,'rgba(24,27,52,.6)');cor(.7,'rgba(44,49,84,.5)');cor(.34,'rgba(86,95,142,.4)');
  for(let i=0;i<N;i++){const v=(i+(T*1.1)%1)/N,f=Math.sin(Math.min(1,v)*Math.PI);croi(v,-.35+Math.sin(i*1.7+T*3)*.5,2.9,(15+17*v),i%2?'rgba(33,37,68,.8)':'rgba(66,73,116,.72)');if(i%3!==1){const b=(i*2.3+T*5)%2.6;croi(v+.012,-.3+b*.5,.7+1.3*Math.abs(Math.sin(i*2.7+T*2)),2+4*v,'rgba(206,216,255,'+(.3+.45*ch)*f+')')}}
  const r=rnd(41);for(let i=0;i<22;i++){const v=(r()+T*.7)%1,a=T*8+r()*TAU,q=rad(v)*(.8+r()*.45),X=sx(v)+Math.cos(a)*q,Y=gy-v*h+Math.sin(a)*q*.17,z=r();if(Math.sin(a)<-.2)continue;if(i%3)leaf(c,X,Y,6+z*4,a*2,LEAF[i%4]);else fil(c,[[X-5,Y-1],[X+1,Y-3],[X+6,Y+1],[X,Y+3]],'#323526')}
  for(let i=0;i<9;i++){const a=i/9*TAU+T*4,X=x+Math.cos(a)*w*.55,Y=gy+Math.sin(a)*9;c.fillStyle=i%2?'rgba(58,54,44,.75)':'rgba(34,34,34,.8)';c.beginPath();c.ellipse(X,Y-4,17+5*Math.sin(T*6+i),8,0,0,TAU);c.fill()}
  if(ch>0){const q=rnd(3+((T*18)|0)),n=1+Math.round(ch*5);for(let i=0;i<n;i++){const v1=.1+q()*.8,v2=Math.min(1,v1+.08+q()*.2),d=q()<.5?-1:1;eclair(c,[sx(v1)+d*rad(v1)*q(),gy-v1*h],[sx(v2)-d*rad(v2)*q(),gy-v2*h],(q()*900|0)+1,6,24,1+ch*1.3)}}
  c.restore()}
/* fleur d'ambre du contre : six pétales pleins, chacun s'ouvre à son tour */
function flowerA(c,x,y,r,rot,al){if(r<1||al<=0)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(rot);for(const [n,R,o,C] of[[6,1.1,.52,['#a3541d','#c97a26','#f0b45a']],[6,.78,0,['#d47e31','#f0a23c','#ffe9a6']]])for(let m=0;m<n;m++){c.save();c.rotate(o+m*TAU/n);const q=r*R;fil(c,spc([[q*.12,0],[q*.42,-q*.27],[q*.86,-q*.2],[q,0],[q*.86,q*.2],[q*.42,q*.27]],4),C[0]);fil(c,spc([[q*.14,-q*.02],[q*.42,-q*.25],[q*.84,-q*.18],[q*.97,-q*.02],[q*.6,q*.1]],4),C[1]);fil(c,spc([[q*.44,-q*.18],[q*.8,-q*.14],[q*.9,-q*.05],[q*.56,-q*.06]],4),C[2]);tr(c,[[q*.2,0],[q*.8,q*.02]],C[0],1.1);c.restore()}
  for(let i=0;i<9;i++){const a=i*.7,z=r*(.1+.13*(i%3)/2);c.fillStyle=i%2?'#fff6d0':'#ffc85a';c.beginPath();c.arc(Math.cos(a)*z,Math.sin(a)*z,r*.05,0,TAU);c.fill()}c.restore()}
/* la vesse d'ambre du contre */
function vesseL(c,x,y,r,rot){if(r<1)return;c.save();c.translate(x,y);c.rotate(rot);const F=spc([[-r,0],[-r*.7,-r*.62],[0,-r*.86],[r*.7,-r*.62],[r,0],[r*.66,r*.66],[0,r*.84],[-r*.66,r*.66]],4);forme(c,F,'#f0972a',[[F.map(q=>[q[0]+r*.36,q[1]+r*.42]),'#d47e31'],[spc([[-r*.7,-r*.2],[-r*.4,-r*.66],[r*.1,-r*.7],[-r*.1,-r*.3]],4),'#ffe08a']],'#fff8dc',1.6);for(let i=0;i<7;i++){const a=i*.9,q=r*(.3+.4*(i%3)/2);fil(c,[[Math.cos(a)*q-2,Math.sin(a)*q],[Math.cos(a)*q,Math.sin(a)*q-1.8],[Math.cos(a)*q+2,Math.sin(a)*q],[Math.cos(a)*q,Math.sin(a)*q+1.4]],'#a3541d')}c.restore()}
/* un débris du vortex : épine, spore, écorce, avec sa face claire */
function chip(c,sh,col,x,y,s,rot){if(sh==='dot'){c.fillStyle=col;c.beginPath();c.arc(x,y,s*.5,0,TAU);c.fill();c.fillStyle='rgba(255,252,226,.5)';c.beginPath();c.arc(x+s*.13,y-s*.16,s*.22,0,TAU);c.fill();return}
  if(col==='#c2bb9b'||col==='#a89f7f'){c.save();c.translate(x,y);c.rotate(rot);c.scale(s/8,s/8);im(c,K().ep);c.restore();return}
  const q=Math.cos(rot),w=Math.sin(rot),P=(u,h)=>[x+(u*q-h*w)*s,y+(u*w+h*q)*s];fil(c,[P(-1,-.35),P(.2,-.55),P(1.25,.05),P(.1,.5),P(-1,.4)],col);fil(c,[P(-1,-.35),P(.2,-.55),P(1.25,.05),P(0,-.05)],'rgba(236,220,170,.32)')}
/* les cerfs de la harde : dix images d'une vraie foulée, petites (ils sont loin) */
const GN=10,GK=.7,GB=[330,20,600,500];
/* clair : celui qui bondit ; même cerf, pris par la lune : corps pâle, liseré franc, sève aux yeux et dans la ramure */
/* chaque image de la foulée se cuit quand elle sert ; hardeVient en cuit une d'avance par image du jeu : les dix d'un coup arrêtaient la rage un sixième de seconde */
function hardeIm(clair,i){const S=BN.SP(),kk=clair?'hdC':'hd',L=S[kk]||(S[kk]=[]);if(L[i])return L[i];const ph=i/GN;return L[i]=BN.spr(GB[0],GB[1],GB[0]+GB[2],GB[1]+GB[3],g=>{const c0=document.createElement('canvas');c0.width=GB[2]*GK;c0.height=GB[3]*GK;const h=c0.getContext('2d');h.setTransform(GK,0,0,GK,-GB[0]*GK,-GB[1]*GK);h.lineJoin='round';BN.drawStag(h,Object.assign(B3.stagPose({t:0,x:CX,pal:2,feet:BN.foulee(ph,40,1,false),gal:1,gp:ph,neck:-.35,head:-.15,pitch:-.04,ghost:1}),{vole:clair}));h.setTransform(1,0,0,1,0,0);h.globalCompositeOperation='source-atop';h.fillStyle=clair?'rgba(116,138,104,.62)':'rgba(47,58,48,.86)';h.fillRect(0,0,c0.width,c0.height);
    const c1=document.createElement('canvas');c1.width=c0.width;c1.height=c0.height;const j=c1.getContext('2d');j.drawImage(c0,0,0);j.globalCompositeOperation='source-in';j.fillStyle=clair?'rgba(240,246,196,.95)':'rgba(214,214,160,.6)';j.fillRect(0,0,c1.width,c1.height);g.drawImage(c1,GB[0]+3,GB[1]-3,GB[2],GB[3]);g.drawImage(c0,GB[0],GB[1],GB[2],GB[3]);LB.mem.zero(c0);LB.mem.zero(c1)},GK)}
function hardeVient(){const S=BN.SP();for(const clair of[0,1])for(let i=0;i<GN;i++)if(!(S[clair?'hdC':'hd']||[])[i]){hardeIm(clair,i);return}}
function ghost(c,x,y,s,ph,al,clair){if(al<=0||s<=0)return;const f=hardeIm(clair,((Math.floor(ph*.62*GN)%GN)+GN)%GN);c.save();c.globalAlpha*=al;c.drawImage(f.e,x+(f.x0-CX)*s,y+(f.y0-CY)*s,f.w*s,f.h*s);c.restore()}
/* le vortex du tenir : trois bras de matière qui s'enroulent et portent les éléments jusqu'à la boule ; ils naissent avec la tenue et s'avalent quand elle est pleine */
const VM={bark:{cols:['#a78457','#7ca650','#bba17b','#6ea750']},petal:{cols:['#e5d1c7','#d9e0bb','#dcc8d2']},gust:{cols:['#c09453','#e0b45c','#c38a42','#cce1d3']},fly:{cols:['#dff08a']}};
function tourbillon(c,m,cols,C,r,k,on,lt,full,spin){const al=c.globalAlpha,a=on*(1-.55*full),R=96+34*(1-k);c.globalAlpha=al*Math.min(1,on*1.2)*(.45+.55*k);c.drawImage(BN.SP().nuit.e,C[0]-112,C[1]-104,224,208);
  c.lineCap='round';for(let j=0;j<3;j++){const a0=lt*spin+j*TAU/3,P=[];for(let i=0;i<=22;i++){const u=i/22,q=r*.9+(R-r*.9)*Math.pow(1-u,1.25),w=a0-(1-u)*2.5;P.push([C[0]+Math.cos(w)*q,C[1]+Math.sin(w)*q*.8])}
    for(const [i0,w,cc,al2] of[[0,11,'rgba(10,28,38,1)',.45],[2,6.5,cols[j%cols.length],.8],[7,2.4,'rgba(240,240,214,1)',.7]])for(let i=i0;i<22;i+=4){c.globalAlpha=al*a*al2*Math.min(1,(i+2)/22);tr(c,P.slice(i,i+5),cc,w*(.25+.75*i/22))}}
  c.globalAlpha=al*on;c.fillStyle='rgba(8,24,32,.8)';c.beginPath();for(let i=0;i<=14;i++){const w=lt*1.1+i/14*TAU,q=r*(1.12+.1*Math.sin(i*2.4))+2;i?c.lineTo(C[0]+Math.cos(w)*q,C[1]+Math.sin(w)*q):c.moveTo(C[0]+Math.cos(w)*q,C[1]+Math.sin(w)*q)}c.fill();c.globalAlpha=al}
/* le bord de la boule : un trait de lune tout autour ; pleine, il passe à l'ambre de la lanterne et la boule tremble : c'est le moment de relâcher */
function bord(c,C,r,on,full,lt){c.save();const al=c.globalAlpha*on,q=r*1.16;c.lineCap='round';
  for(let j=0;j<3;j++){const a0=lt*(full>0?1.2:3)+j*TAU/3;for(let i=0;i<6;i++){const a=a0+i*.255,z=Math.sin((i+.5)/6*Math.PI);c.globalAlpha=al*(.35+.6*z);c.strokeStyle=full>0?'#ffcf74':'#e1e6d2';c.lineWidth=(full>0?4.4:2.4)*z+.5;c.beginPath();c.arc(C[0],C[1],q+(j-1)*1.6,a,a+.275);c.stroke()}}
  if(full>0){c.strokeStyle='#ffe0a0';c.lineWidth=2.4;for(let i=0;i<9;i++){const a=i*TAU/9+.35*Math.sin(i*5),z=((lt*3.1+i*.37)%1),k=r*(1.28+.5*z);c.globalAlpha=al*(1-z);c.beginPath();c.moveTo(C[0]+Math.cos(a)*k,C[1]+Math.sin(a)*k);c.lineTo(C[0]+Math.cos(a)*(k+9*(1-z)+2),C[1]+Math.sin(a)*(k+9*(1-z)+2));c.stroke()}}c.restore()}
return{VM,tourbillon,bord,fente,enfouir,tornado,leaf,petale,blossom,petals,shards,spike,onde,etau,sapling,acorn,puffball,spores,firefly,bramble,ronce,branchArc,rameau,brP,seveSol,gust,pousse,storm,flowerA,vesseL,chip,ghost,hardeVient,motte,RON,pieces:K}};
