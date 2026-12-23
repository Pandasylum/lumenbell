/* ================= blessures de la Sans-Fond, v2 (dans NV) =================
   Niveau n = 0, 1, 2. 1 : le manteau est arraché depuis l'ourlet, on voit la doublure et l'abysse ; deux bras tranchés, des crocs cassés, un œil gonflé.
   2 : le dôme a cédé, tout un quart manque ; quatre bras tranchés, un œil fermé, l'ourlet en lanières. Rien de sanglant : chair d'eau, lumière volée qui s'échappe. */
const FB=NV.FB=(()=>{const H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const n=()=>{if(!window.__AV||S.phase!==3||S.form!==2)return 0;return Math.min(2,(S.woundTs||[]).filter(a=>gt>=a).length)};
const dep=()=>{const W=S.woundTs||[],k=n();return k?gt-W[k-1]:9};
/* bords arrachés, en rayons ; F : le dehors */
const T1=[[[-1.42,-.27],[-1.2,-.2],[-1.1,-.26],[-1.0,-.12],[-.88,-.2],[-.76,-.04],[-.66,-.13],[-.6,.03],[-.5,-.02],[-.52,.14],[-.4,.2],[-.44,.4]],[[-.5,.6],[-1.7,.6],[-1.7,-.27]]],
 T2=[[[-.12,-1.46],[-.02,-1.15],[.08,-1.17],[.13,-.95],[.27,-.97],[.33,-.77],[.45,-.82],[.55,-.68],[.68,-.76],[.84,-.67],[.98,-.74],[1.12,-.6],[1.42,-.64]],[[1.6,-1.7],[-.12,-1.7]]],
 T3=[[[.62,.46],[.68,.2],[.77,.1],[.84,.17],[.93,.02],[1.02,.08],[1.13,-.04],[1.4,-.02]],[[1.6,.7],[.6,.7]]];
const TR=k=>k?k>1?[T1,T2,T3]:[T1]:[];
const lisse=(c,q,L,suite)=>{L.forEach((p,i)=>{const a=D(q,p[0],p[1]);if(!i)return suite?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1]);if(i===L.length-1)return c.lineTo(a[0],a[1]);const b=L[i+1],m=D(q,(p[0]+b[0])/2,(p[1]+b[1])/2);c.quadraticCurveTo(a[0],a[1],m[0],m[1])})};
const trou=(c,q,[B,F])=>{c.beginPath();lisse(c,q,B);for(const p of F){const a=D(q,p[0],p[1]);c.lineTo(a[0],a[1])}c.closePath()};
/* ce qu'il y a sous le manteau : une poche de chair mauve à lamelles, puis l'abysse piqué de lumières volées */
const dedans=(c,q,z=.86)=>{const r=q.r;c.save();c.beginPath();dome(c,q,z,.03,.02);C2(c,q,.8,.36,-.8,.36,-1.06,.14);c.closePath();c.strokeStyle=P.encre;c.lineWidth=r*.03;c.stroke();c.fillStyle=P.doubl;c.fill();c.clip();
  c.fillStyle='#38183a';c.beginPath();M2(c,q,-1.3,.2);C2(c,q,-.9,-.9,.6,-1.3,1.2,-.3);L2(c,q,1.3,.5);L2(c,q,-1.3,.5);c.fill();
  /* lamelles : du sommet vers l'ourlet, une arête claire du côté de la lune */
  c.lineCap='round';for(let i=0;i<13;i++){const u=-1.12+i*.19,o=.02*Math.sin(q.t*2-i*.7);for(const[w,col,d]of[[.075,P.encre,.012],[.05,P.levreC,0],[.016,P.doublV,-.014]]){c.strokeStyle=col;c.lineWidth=r*w;c.beginPath();M2(c,q,u*.34+.04+d,-1.05);C2(c,q,u*.8+d,-.85,u*1.0+o+d,-.4,u*.94+o*2+d,.3);c.stroke()}}
  /* l'abysse */const g=D(q,.2,-.42);c.fillStyle='#07060f';c.beginPath();c.ellipse(g[0],g[1],r*.66,r*.42,-.2,0,TAU);c.fill();c.fillStyle='#8ff5ea';c.beginPath();for(const[x,y,s]of ET){const p=D(q,x*.9,-.45+y*.75);c.moveTo(p[0]+r*.015*s,p[1]);c.arc(p[0],p[1],r*.015*s,0,TAU)}c.fill();c.restore()};
/* le dedans est cuit une fois par état (rayon 80) : seul le bord arraché vit */
const PO_={},poche=z=>{const k=z+P.base;let e=PO_[k];if(!e){e=PO_[k]=NV.toile(512,416);const x=e.getContext('2d');x.setTransform(2,0,0,2,256,304);dedans(x,{r:80,t:0,pli:0,lum:1},z)}return e};
/* mord : la matière part, le dedans paraît, la tranche de chair est épaisse et mouillée */
const mord=(c,q,T,z)=>{const r=q.r;c.save();c.globalCompositeOperation='destination-out';trou(c,q,T);c.fillStyle='#000';c.fill();c.restore();
  if(z!==0){c.save();c.globalCompositeOperation='destination-over';trou(c,q,T);c.clip();
    const e=poche(T===T2?.95:.86),k=r/80;c.drawImage(e,-128*k,-152*k,256*k,208*k);
    /* l'ombre du manteau sur ce qu'il découvre */c.globalCompositeOperation='source-atop';c.beginPath();lisse(c,q,T[0]);c.strokeStyle='rgba(6,4,16,.55)';c.lineWidth=r*.17;c.lineJoin='round';c.stroke();c.restore()}
  c.save();c.lineJoin=c.lineCap='round';for(const[w,col,o]of[[.12,P.encre,0],[.085,P.levre,0],[.055,P.levreC,-.006],[.02,P.doublV,-.02]]){c.globalCompositeOperation='source-atop';c.strokeStyle=col;c.lineWidth=r*w;c.beginPath();lisse(c,q,T[0].map((p,i)=>[p[0]+o*.6,p[1]+o]));c.stroke()}c.restore()};
const manteau=(c,q)=>{const k=n();if(!k||q.pli)return;const m=c.getTransform(),z=Math.min(3,Math.hypot(m.a,m.b));for(const T of TR(k))mord(c,q,T,z)};
const jupeT=(c,q)=>{const k=n();if(!k||q.pli)return;const m=c.getTransform(),z=Math.min(3,Math.hypot(m.a,m.b));for(const T of TR(k))if(T!==T2)mord(c,q,T,0)};
/* lanières qui pendent des bords, et bras tranchés : un moignon rond, la chair claire au bout */
const laniere=(c,q,x,y,L,w,ph)=>{const p0=D(q,x,y),N=14,p=pousse(p0[0],p0[1],PI/2+.2*Math.sin(q.t*1.1+ph),L*q.r,N,u=>1.5*Math.sin(q.t*1.6-u*4+ph)*(.4+u));tentacule(c,p,N,w*q.r,1.2,{sansVent:1,enc:.8,t2:{...NV.CH,base:P.levre,ombre:P.levreO,clair:P.levreC,vif:P.doublV,nuit:P.levreO}})};
const pendent=(c,q)=>{const k=n();if(!k||q.pli)return;for(const[x,y,L,w,ph]of k>1?[[-1.08,-.2,.62,.09,0],[-.74,-.06,.8,.1,1.7],[-.48,.06,.55,.08,3],[.8,.13,.5,.08,2.2],[1.05,.03,.66,.09,4.4]]:[[-1.08,-.2,.5,.08,0],[-.74,-.06,.62,.09,1.7]])laniere(c,q,x,y,L,w,ph)};
const CO={'-0.68':[1,.5],'-0.95':[1,.42],'0.3':[2,.46],'0.95':[2,.4]};
/* bras tranché : longueur gardée, bout rond, tranche ouverte, un filet de lumière */
const coupe=u=>{const z=CO[String(u)];return z&&n()>=z[0]?z[1]:0};
const moignon=(c,q,u,L,w,ph,v)=>{const sg=Math.sign(u)||1,p0=D(q,u,.2),N=18,tr=dep()<2?Math.exp(-dep()*2.4)*Math.sin(dep()*30):0,p=pousse(p0[0],p0[1],PI/2-sg*(.15+.75*Math.abs(u)),L*v*q.r,N,x=>sg*.8*Math.sin(x*2.4)+(.4+1.1*x)*Math.sin(q.t*2.1-x*3+ph)+tr*3),w1=w*q.r*.66;tentacule(c,p,N,w*q.r,w1,{v:sg>0?1:-1,pw:.9,racine:.25});
  const e=[p[N*2-2],p[N*2-1]],a=Math.atan2(e[1]-p[N*2-5],e[0]-p[N*2-6]),R=w1*.5;c.save();c.translate(e[0],e[1]);c.rotate(a);
  c.beginPath();c.ellipse(0,0,R*.62,R*1.12,0,0,TAU);c.fillStyle=P.encre;c.fill();c.beginPath();c.ellipse(0,0,R*.5,R,0,0,TAU);c.fillStyle=P.levreC;c.fill();c.beginPath();c.ellipse(R*.06,0,R*.36,R*.74,0,0,TAU);c.fillStyle=P.levreO;c.fill();c.beginPath();c.ellipse(R*.1,0,R*.18,R*.36,0,0,TAU);c.fillStyle='#8ff5ea';c.fill();
  c.strokeStyle=P.doublV;c.lineWidth=R*.12;c.beginPath();c.ellipse(0,0,R*.46,R*.94,0,2.2,4.4);c.stroke();c.restore();
  goutte(c,e[0]+Math.cos(a)*R*.4,e[1]+Math.sin(a)*R*.4,q.t,ph,60,R*.3)};
const goutte=(c,x,y,t,f,h,s)=>{const u=(t*.5+f*.31)%1,g=u<.4?u/.4:1,yy=y+(u<.4?0:Math.pow((u-.4)/.6,2)*h),A=c.globalAlpha;c.globalAlpha=A*(u>.8?(1-u)/.2:1);c.fillStyle='#4fc4bb';c.beginPath();c.moveTo(x,yy-s*1.8*g);c.quadraticCurveTo(x+s*g,yy+s*.3,x,yy+s*g);c.quadraticCurveTo(x-s*g,yy+s*.3,x,yy-s*1.8*g);c.fill();c.fillStyle='#e6fffa';c.fillRect(x-s*.3,yy-s*.2,s*.35,s*.5);c.globalAlpha=A};
/* la lumière volée s'échappe des plaies et monte : des points fixes de ton, qui s'éloignent */
const fuite=(c,q)=>{const k=n();if(!k||q.pli)return;const A=c.globalAlpha;for(const[x,y,m]of k>1?[[-.85,0,7],[.6,-.95,12]]:[[-.85,0,8]])for(let i=0;i<m;i++){const v=(q.t*.16+H(i,m))%1,b=D(q,x+(H(i,3)-.5)*.6,y+(H(i,7)-.5)*.25),X_=b[0]+Math.sin(v*6+i)*q.r*.13*v,Y_=b[1]-v*q.r*1.25,s=q.r*(.011+.016*H(i,5));c.globalAlpha=A*Math.min(1,v*8)*(1-v)*.95;lueur(c,X_,Y_,s*4.5,P.CY,.5);c.fillStyle='#d8fff8';c.beginPath();c.arc(X_,Y_,s,0,TAU);c.fill()}c.globalAlpha=A};
/* visage : œil gonflé puis fermé ; l'œil emporté avec le dôme n'est plus dessiné */
const oeilN=(i,o)=>{const k=n();if(i===0)return k>1?0:k?o*.42:o;if(i===2&&k>1)return o*.55;return o},sansOeil=i=>i===3&&n()>1;
/* crocs cassés : part gardée */
const CR=[null,{'0.27-1':.36,'0.44-1':.5,'0.611':.4},{'0.27-1':.36,'0.44-1':.3,'0.611':.4,'0.44-0':0,'0.441':.42,'0.76-1':.3,'0.271':.34}];
const croc=(sg,u,l)=>{const k=n();return k?l*(CR[k][u+''+(sg<0?-1:1)]??1):l};
/* ---- posture : elle penche du côté ouvert, s'affaisse sur la tour, respire par à-coups ; ce qu'elle tient descend avec elle ---- */
const PO=[[0,0,0,1],[-.1,-7,9,.985],[.13,5,20,.965]];
const pose=(med,p,fixe)=>{const k=n();if(!k)return;const u=dep(),e=es((u-.25)/1.2),A=PO[k-1],B=PO[k],g=i=>lp(A[i],B[i],e),t=gt,tr=u<2?Math.exp(-u*2.6)*Math.sin(u*24):0,sp=Math.pow(Math.max(0,Math.sin(t*1.05)),12)*Math.sin(t*22)*(k>1?1:.5);
  med.rot=(med.rot||0)+g(0)+.03*Math.sin(t*.9)+.06*tr;med.x+=g(1)+sp*1.6;med.y+=g(2)+5*Math.sin(t*1.3)*(k-.4)*.5;med.r*=g(3)*(1+.012*sp);let i=0;for(const m in p){if(fixe(m))continue;i++;const z=p[m],s=z.x<med.x?-1:1,bas=(k===1?(s<0?13:4):(s<0?15:24))*(k===1?e:lp(.6,1,e));z.y+=bas+3*Math.sin(t*1.7+i);z.x-=s*bas*.3;z.r=(z.r||0)+s*.1*(k===1?e:1)+.05*tr*(i%2?1:-1)}};
/* ---- le choc : lambeaux du manteau, bouts de bras qui se tordent, crocs ---- */
const lamb=(c,s,g,t)=>{const L=[[-1,-.2],[-.72,-.62],[-.2,-.7],[.3,-.86],[.86,-.5],[1,.1],[.66,.34],[.5,.76],[.12,.46],[-.2,.8],[-.5,.4],[-.86,.44]].map(([x,y],i)=>[x*s*(1+.1*H(i,g)),y*s*(.8+.25*H(i,g+2))+2.4*Math.sin(t*9+i*1.3)]),tr=(k,o)=>{c.beginPath();const m=(a,b)=>[(a[0]+b[0])/2*k+o,(a[1]+b[1])/2*k+o],z=m(L[L.length-1],L[0]);c.moveTo(z[0],z[1]);L.forEach((p,i)=>{const w=m(p,L[(i+1)%L.length]);c.quadraticCurveTo(p[0]*k+o,p[1]*k+o,w[0],w[1])});c.closePath()};
  tr(1.08,0);c.fillStyle=P.encre;c.fill();tr(1,0);c.fillStyle=P.levreC;c.fill();c.save();tr(1,0);c.clip();tr(.93,-s*.1);c.fillStyle=P.ombre;c.fill();tr(.88,-s*.14);c.fillStyle=P.base;c.fill();tr(.5,-s*.34);c.fillStyle=P.clair;c.fill();c.fillStyle=P.tacheC;for(const[x,y,q]of[[-.3,-.1,.13],[.25,-.3,.1],[.1,.1,.08]]){c.beginPath();c.ellipse(x*s,y*s,q*s,q*s*.7,.4,0,TAU);c.fill()}c.restore()};
const bout=(c,s,g,t,v)=>{const N=18,p=pousse(-s*.5,0,-.2,s*1.5,N,u=>(2.2+3.4*u)*(g%2?1:-1)+2.6*v*Math.sin(t*9-u*5+g));tentacule(c,p,N,s*.34,1.2,{v:g%2?1:-1,crocs:1,rond:1});c.beginPath();c.ellipse(-s*.5,0,s*.09,s*.155,-.2,0,TAU);c.fillStyle=P.levreC;c.fill();c.beginPath();c.ellipse(-s*.5,0,s*.05,s*.09,-.2,0,TAU);c.fillStyle=P.levreO;c.fill()};
const dent=(c,s)=>{c.beginPath();c.moveTo(-s,-s*.42);c.quadraticCurveTo(s*.4,-s*.4,s*1.3,s*.25);c.quadraticCurveTo(s*.1,s*.3,-s,s*.4);c.closePath();c.strokeStyle=P.osB;c.lineWidth=2.4;c.stroke();c.fillStyle=P.os;c.fill();c.beginPath();c.moveTo(-s,0);c.lineTo(s*1.3,s*.25);c.lineTo(-s,s*.4);c.fillStyle=P.osO;c.fill()};
const JET=[[['l',-.95,.15,-190,-260,-5,26],['l',-.6,.2,-90,-330,6,17],['b',-.9,.7,-230,-180,4,44],['b',-.6,.8,-120,-240,-5,38],['d',-.1,-.3,-160,-300,11,9],['d',.05,-.2,-60,-360,-12,7]],
 [['l',.5,-1.1,210,-330,5,34],['l',.2,-1.2,-120,-400,-6,20],['l',.9,-.8,260,-220,7,22],['b',.4,.8,90,-230,5,42],['b',1,.7,230,-200,-4,44],['d',-.1,-.3,-190,-280,11,9],['d',.1,-.4,-90,-380,-12,8],['d',.1,-.2,120,-320,10,7]]];
let D0={};
const choc=(c,sol)=>{if(!window.__AV||S.phase!==3||S.form!==2)return;const g=950;teinte();(S.woundTs||[]).forEach((a,k)=>{const u=gt-a;if(k>1||u<0||u>4.6)return;const id=k+'|'+a;if(!D0[id]){if(!SF.M)return;D0={[id]:{...SF.M}}}const M=D0[id],A=c.globalAlpha;
  if(u<1)for(let i=0;i<30;i++){const an=H(i,k+3)*TAU,v=120+330*H(i,5),x=M.x+(k?.5:-.8)*M.r+Math.cos(an)*v*u,y=M.y+(k?-.9:0)*M.r+(Math.sin(an)*v-130)*u+.5*g*u*u;if(y>sol)continue;const s=(2+4*H(i,8))*(1-u*.8);c.globalAlpha=A*(1-u);c.fillStyle=['#8ff5ea','#4fc4bb',P.levreC,'#d8fff8'][i%4];c.beginPath();c.ellipse(x,y,s,s*.7,an,0,TAU);c.fill()}
  JET[k].forEach(([ty,ox,oy,vx,vy,w,s],i)=>{const x0=M.x+ox*M.r,y0=M.y+oy*M.r,pl=ty==='l'?s*.35:ty==='b'?s*.2:s*.4,s0=sol+4+(i*7)%16,h=s0-pl-y0,t1=(-vy+Math.sqrt(vy*vy+2*g*Math.max(1,h)))/g,al=1-cl((u-3.6)/.9),mou=ty==='d'?.3:.14,vb=(vy+g*t1)*mou,t2=2*vb/g;let x,y,an,ec=1;
    if(u<t1){x=x0+vx*u;y=y0+vy*u+.5*g*u*u;an=w*u}else{const z=Math.min(u-t1,t2),f=Math.round(w*t1/PI)*PI;x=x0+vx*t1+vx*.25*z;y=s0-pl-(vb*z-.5*g*z*z);an=lp(w*t1,f,es(z/t2));ec=ty==='l'?1-.42*es((u-t1)/.25):1}
    c.save();c.globalAlpha=A*al;if(u>=t1){c.fillStyle='rgba(1,6,12,.5)';c.beginPath();c.ellipse(x,s0+1,s*1.1,4,0,0,TAU);c.fill()}c.translate(x,y+(1-ec)*pl*2);c.scale(1/Math.sqrt(ec),ec);c.rotate(an);if(ty==='l')lamb(c,s,i+k*3,u<t1?gt:t1);else if(ty==='b')bout(c,s,i,gt,Math.max(.12,1-u/2.6));else dent(c,s);c.restore()});c.globalAlpha=A})};
return{n,manteau,jupeT,pendent,coupe,moignon,fuite,oeilN,sansOeil,croc,pose,choc}})();
