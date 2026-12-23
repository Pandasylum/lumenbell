/* ================= blessures du Chef, v2 =================
   Niveau N = o.brk (0, 1, 2). 1 : ramure brisée, masque fendu à la joue, dos du manteau arraché ; 2 : ramure arrachée, l'autre brisée, la moitié du masque tombée
   (dessous, un visage de racines), dos ouvert jusqu'aux côtes de bois, bras à nu. Rien de sanglant : du bois, de la sève. */
const CB=RAM.CB=(()=>{let N=0;const H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const dech=(P,g,am,pas)=>{const R=[P[0]];for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,m=Math.max(1,Math.round(l/pas/2.2));for(let j=1;j<=m;j++){const v=j/m,k=j<m?(H(i*7+j,g)-.5)*am*.7:0;R.push([mixn(A[0],B[0],v)-(B[1]-A[1])/l*k,mixn(A[1],B[1],v)+(B[0]-A[0])/l*k])}}return R};
const traj=(c,L)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))},pol=(c,L,col)=>{traj(c,L);c.closePath();c.fillStyle=col;c.fill()};
const sous=(c,B,fn)=>{const m=c.getTransform(),k=Math.hypot(m.a,m.b),e=document.createElement('canvas');e.width=Math.ceil(B[2]*k);e.height=Math.ceil(B[3]*k);const x=e.getContext('2d');x.setTransform(k,0,0,k,-B[0]*k,-B[1]*k);x.lineCap=x.lineJoin='round';fn(x);c.save();c.globalCompositeOperation='destination-over';c.drawImage(e,B[0],B[1],e.width/k,e.height/k);c.restore();e.width=e.height=0};
const BOIS=['#5a4122','#a9834a','#f3deaa'],PALE=['#4a3b22','#b09a63','#fff2cc'];
/* mord : enlève la matière entre le bord arraché B et le dehors F, peint dessous, puis l'épaisseur du bois frais et ses échardes */
const mord=(c,box,B,F,dessous,w,T)=>{T=T||BOIS;c.save();c.globalCompositeOperation='destination-out';pol(c,[...B,...F],'#000');c.restore();if(dessous)sous(c,box,c=>{dessous(c);
    /* ombre portée de la matière restée sur ce qui est dessous */
    c.globalCompositeOperation='source-atop';traj(c,B);c.lineJoin='round';c.strokeStyle='rgba(5,3,3,.5)';c.lineWidth=w*5;c.stroke()});
  const G=F.reduce((a,q)=>[a[0]+q[0]/F.length,a[1]+q[1]/F.length],[0,0]),n=B.length,dir=m=>{const x=G[0]-m[0],y=G[1]-m[1],d=Math.hypot(x,y)||1;return[x/d,y/d]};
  /* tranche de bois frais : large par endroits, nulle à d'autres */
  const I=B.map((m,i)=>{const d=dir(m),l=i&&i<n-1?w*(.5+2.3*H(i,w+2)*H(i,5)):0;return[m[0]-d[0]*l,m[1]-d[1]*l]});
  c.save();c.globalCompositeOperation='source-atop';c.lineCap=c.lineJoin='round';traj(c,I);c.strokeStyle='rgba(6,3,3,.8)';c.lineWidth=w*.9;c.stroke();pol(c,[...B,...I.slice().reverse()],T[1]);
  for(let i=1;i<n-1;i++){const a=B[i],b=I[i],k=B[i+1];pol(c,[a,b,[mixn(b[0],k[0],.5),mixn(b[1],k[1],.5)]],T[i%2?0:2])}traj(c,B);c.strokeStyle=T[2];c.globalAlpha=.55;c.lineWidth=.8;c.stroke();c.restore();
  for(let i=2;i<n-1;i+=3){const m=B[i],a=B[i-1],b=B[i+1],d=dir(m),l=w*(1+2.4*H(i,w)),p=[m[0]+d[0]*l,m[1]+d[1]*l];pol(c,[[mixn(m[0],a[0],.35),mixn(m[1],a[1],.35)],p,[mixn(m[0],b[0],.35),mixn(m[1],b[1],.35)]],T[1])}};
const cor=(P,w,n)=>({P:spl(P,n||7),w:u=>w*(.72+.4*Math.sin(Math.min(1,u*1.1)*3))}),pointe=(P,w)=>({P:spl(P,7),w:u=>w*(1-u*.86)});
const lueur=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,'rgba(236,255,180,'+a+')');g.addColorStop(.35,'rgba(185,207,90,'+a*.55+')');g.addColorStop(1,'rgba(120,150,50,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
const fente=(c,d,w)=>{st(c,d,'rgba(8,4,3,.95)',w||2.4);c.save();c.translate(-.9,.5);st(c,d,'rgba(255,240,200,.5)',.8);c.restore()};
/* ---- masque ---- */
const visage=c=>{pol(c,[[2,-34],[-10,-33],[-19,-26],[-22,-17],[-19,-12],[-25,-4],[-26,2],[-20,6],[-22,14],[-10,18],[4,14],[6,-20]],'#0a0504');
  grp(c,[cor([[0,-33],[-12,-29],[-18,-20],[-15,-15]],6),cor([[4,-30],[-6,-25],[-12,-17],[-7,-10]],6)],C.ec,{rim:.5,rw:1});
  grp(c,[cor([[-15,-16],[-20,-5],[-24,0],[-18,5]],6.5),cor([[-5,-12],[-9,-3],[-17,4],[-20,13]],6),cor([[2,-8],[-3,4],[-10,9],[-13,18]],6)],C.ec,{rim:.4,rw:1});
  c.fillStyle='#050303';c.beginPath();c.ellipse(-17,-10,6,5,-.2,0,TAU);c.fill();st(c,'M-22 -13C-19 -16 -14 -16 -11 -13',C.ec[4],1.3)};
const fibres=c=>{pol(c,[[24,-24],[24,14],[10,24],[-2,20],[-2,-24]],'#0c0705');grp(c,[cor([[16,-22],[20,-8],[14,6],[6,17]],6),cor([[8,-16],[13,-4],[8,8],[1,16]],5)],C.ec,{rim:.3,rw:1})};
const DM=[[2,-42],[-3,-31],[1,-25],[-9,-19],[-6,-11],[-12,-5],[-8,2],[-13,8],[-8,12],[-11,24]];
const joue=c=>mord(c,[-44,-50,76,84],[[25,-9],[17,-7],[15,0],[9,3],[8,10],[2,13],[3,22]],[[32,28],[32,-22]],fibres,1.8,PALE);
const masque1=c=>{mask(c);joue(c);fente(c,'M-7 -37L-2 -29L5 -26L11 -18',1.9)};
const masque2=c=>{mask(c);joue(c);mord(c,[-44,-50,76,84],DM,[[-42,24],[-42,-42]],visage,2,PALE);fente(c,'M6 -37L4 -29L10 -24',1.6)};
const jaw2=c=>{jawP(c);c.setTransform(c.getTransform());mord(c,[-50,-16,72,58].map((v,i)=>i<2?v+(i?11:10):v),dech([[-9,14],[-13,22],[-6,27],[-11,34],[-5,44]],2,2.4,3),[[-32,46],[-32,8]],c=>grp(c,[pointe([[-4,24],[-12,29],[-19,26]],6),pointe([[-4,30],[-11,34],[-16,37]],5)],C.ec,{rim:.3}),2.2,PALE)};
/* ---- manteau ---- */
const MB=[-66,-160,150,110];
const dos1=c=>{mantle(c);mord(c,MB,dech([[64,-122],[50,-117],[45,-104],[36,-98],[41,-86],[31,-79],[35,-66],[25,-58],[24,-48]],7,5,5),[[24,-40],[84,-40],[84,-122]],c=>{pol(c,[[20,-126],[46,-122],[54,-108],[56,-88],[48,-62],[24,-56]],'#0b0605');
    grp(c,[cor([[30,-126],[50,-116],[57,-96],[50,-66]],9),cor([[26,-112],[42,-104],[46,-86],[40,-60]],8)],C.ec,{rim:.6});grp(c,[cor([[56,-108],[42,-96],[26,-92]],6),cor([[54,-84],[42,-76],[26,-74]],6)],C.ec,{rim:.35})},4)};
const dos2=c=>{mantle(c);mord(c,MB,dech([[6,-150],[12,-137],[1,-126],[13,-114],[3,-103],[10,-90],[-2,-80],[4,-66],[-8,-56],[-6,-46]],9,6,5),[[-6,-36],[86,-36],[86,-162],[6,-162]],c=>{
    /* côtes de bois : des arceaux, on voit la nuit entre eux */
    grp(c,[cor([[-4,-128],[22,-141],[48,-128],[59,-100],[52,-70]],9),pointe([[-4,-118],[20,-126],[40,-114],[50,-93]],9),cor([[-6,-104],[18,-110],[36,-98],[44,-78],[40,-56]],8)],C.ec,{rim:.75});
    grp(c,[pointe([[56,-112],[44,-104],[30,-108]],7),cor([[57,-86],[42,-80],[24,-86],[4,-80]],6)],C.ec,{rim:.4});
    grp(c,[pointe([[56,-104],[66,-112],[70,-124]],6),pointe([[50,-126],[56,-138],[54,-148]],5)],C.ec,{rim:.6})},4.4)};
/* ---- buste ---- */
const TBX=[-62,-140,136,190];
const buste1=c=>{torso(c);mord(c,TBX,dech([[52,-86],[38,-80],[30,-68],[18,-62],[22,-50],[34,-44],[52,-40]],4,4,5),[[66,-40],[66,-86]],c=>{pol(c,[[14,-88],[46,-88],[46,-36],[16,-40]],'#080504');grp(c,[cor([[44,-86],[34,-72],[38,-56],[46,-42]],7),cor([[30,-82],[24,-66],[30,-48]],6)],C.ec,{rim:.35})},3.6);
  grp(c,[pointe([[40,-22],[54,-26],[64,-40]],10)],C.ec,{rim:.5})};
const buste2=c=>{torso(c);mord(c,TBX,dech([[8,-128],[2,-110],[11,-97],[3,-83],[12,-70],[2,-58],[11,-46],[4,-33],[18,-24],[34,-30],[54,-20]],6,5,5),[[68,-20],[68,-130],[8,-130]],c=>{pol(c,[[0,-122],[34,-120],[42,-100],[42,-62],[36,-36],[42,-14],[4,-16]],'#070404');lueur(c,20,-64,32,.5);
    c.fillStyle='#c6dc62';c.beginPath();c.ellipse(20,-64,3.6,8,.3,0,TAU);c.fill();grp(c,[cor([[6,-80],[22,-78],[30,-62],[22,-46]],4.4,8),cor([[8,-56],[16,-74],[32,-72]],3.6,8)],C.ec,{rim:.3,rw:.9});
    grp(c,[cor([[-2,-112],[22,-116],[42,-104],[44,-88]],8),cor([[-2,-92],[24,-96],[44,-84],[45,-66]],7),cor([[0,-44],[22,-38],[40,-46],[45,-62]],8),cor([[0,-26],[24,-20],[44,-28]],8)],C.ec,{rim:.55})},4);
  grp(c,[pointe([[36,-10],[54,-12],[66,-26]],11),pointe([[34,2],[52,10],[68,4]],9),pointe([[-24,-20],[-46,-18],[-58,-30]],9)],C.ec,{rim:.5})};
/* ---- bras ---- */
const nu=f=>c=>{const E=f?C.ecF:C.ec,r=f?.25:.5;grp(c,[cor([[-6,-5],[22,7],[50,-5],[77,4]],10)],E,{rim:r});grp(c,[cor([[-6,6],[20,-8],[48,7],[77,-3]],10),cor([[-4,0],[34,1],[77,0]],6)],E,{rim:r});
  /* ce qui reste du canon : un moignon d'écorce au coude, la corde au poignet, des fibres qui rebiquent */
  c.save();const q=document.createElement('canvas');q.width=q.height=1;c.restore();
  const D=dech([[14,-19],[9,-10],[16,-3],[8,5],[13,18]],3,4,4);pol(c,[[-8,-13],[4,-19],...D,[0,18],[-8,11]],E[2]);traj(c,D);c.strokeStyle='rgba(6,3,3,.9)';c.lineWidth=4.4;c.stroke();c.strokeStyle=f?'#5a4122':'#a9834a';c.lineWidth=3;c.stroke();if(!f){c.strokeStyle='#f3deaa';c.lineWidth=.9;c.stroke()}
  grp(c,[pointe([[24,-5],[32,-14],[44,-17]],5),pointe([[40,6],[50,14],[60,15]],5),pointe([[54,-5],[62,-11],[66,-18]],4)],E,{rim:r});
  for(let i=0;i<3;i++)st(c,'M'+(66+i*3.4)+' -8L'+(67+i*3.4)+' 8',i%2?C.oc[0]:C.oc[f?0:1],2.6)};
const avB=f=>c=>{foArm(f)(c);mord(c,[-22,-32,112,64],dech([[0,22],[6,9],[17,12],[22,1],[34,5],[38,-4],[50,1],[57,16]],5,3.4,4),[[57,28],[0,28]],c=>{pol(c,[[0,-6],[60,-6],[60,8],[0,13]],'#0b0605');grp(c,[cor([[-4,2],[20,10],[44,3],[64,6]],7),cor([[0,12],[24,3],[60,9]],6)],f?C.ecF:C.ec,{rim:.3})},3)};
const haut2=c=>{upArm(0)(c);mord(c,[-28,-32,124,66],dech([[6,-24],[12,-12],[26,-14],[32,-4],[44,-9],[52,-22]],8,4,4),[[52,-30],[6,-30]],c=>{pol(c,[[4,-12],[56,-10],[56,4],[4,4]],'#0b0605');grp(c,[cor([[0,-6],[24,-11],[56,-7]],7)],C.ec,{rim:.5})},3.4)};
const ep2=c=>{paul(c);mord(c,[-46,-66,96,122],dech([[-4,-52],[-2,-32],[8,-24],[4,-14],[15,-8],[12,2],[22,8],[20,20],[32,24]],6,4,4),[[48,24],[48,-60],[-4,-60]],c=>{pol(c,[[-6,-22],[14,-20],[24,-8],[24,16],[4,22]],'#0b0605');grp(c,[cor([[-6,-20],[12,-18],[23,-4],[22,16]],7),cor([[-6,-8],[8,-6],[14,8],[10,22]],6)],C.ec,{rim:.5})},3.4)};
/* ---- ce qui vole ---- */
const ecl=(c,L,E,w)=>{pol(c,L.map(p=>[p[0]+1.4,p[1]+2.4]),'rgba(5,3,3,.95)');pol(c,L,E[2]);c.save();traj(c,L);c.closePath();c.clip();const k=L.slice(0,Math.ceil(L.length/2));pol(c,[...k.map(p=>[p[0]*.96,p[1]*.96]),[0,0]],E[4]);pol(c,[...L.slice(Math.ceil(L.length/2)-1).map(p=>[p[0],p[1]]),[2,4]],E[1]);c.restore();traj(c,L);c.closePath();c.strokeStyle='rgba(8,4,3,.85)';c.lineWidth=1.4;c.stroke();traj(c,L.slice(w));c.strokeStyle='#d8b374';c.lineWidth=2.4;c.stroke()};
const brut=(c,L,ox,oy,fn,w)=>{c.save();c.translate(1.4,2.4);pol(c,L,'rgba(5,3,3,.95)');c.restore();c.save();traj(c,L);c.closePath();c.clip();c.save();c.translate(-ox,-oy);fn(c);c.restore();c.lineJoin='round';traj(c,L.slice(w));c.strokeStyle='#a9834a';c.lineWidth=5;c.stroke();c.strokeStyle='#5a4122';c.lineWidth=1.2;c.stroke();c.restore();traj(c,L);c.closePath();c.strokeStyle='rgba(8,4,3,.9)';c.lineWidth=1.5;c.stroke()};
const BIT={e1:c=>brut(c,[[-15,-28],[-3,-23],[5,-29],[14,-22],[17,-4],[12,14],[3,29],[-4,16],[-13,17],[-18,-2]],22,-100,mantle,5),e2:c=>brut(c,[[-19,-10],[-6,-15],[4,-11],[17,-14],[19,2],[9,5],[6,14],[-4,8],[-13,12],[-20,3]],-22,-92,torso,5),
  m1:c=>ecl(c,[[-9,-15],[5,-13],[10,0],[4,14],[-3,17],[0,6],[-6,2],[-3,-5]],C.os,3),
  m2:c=>{c.save();c.translate(16,8);mask(c);c.globalCompositeOperation='destination-out';pol(c,[...DM,[40,24],[40,-42]],'#000');c.restore()},
  af:c=>ANTL({base:[0,0],pts:[[12,-26],[20,-58]],w:[22,5],w0:17,deb:1,tines:[[.14,-2.7,40,8],[1,-1.0,32,5],[1,-2.0,28,4.5]]},false)(c)};
const bit=(c,k)=>bake(c,'bl_'+k,k==='af'?[-90,-130,170,170]:[-52,-52,104,104],BIT[k]);
const V={1:{mask:masque1,mantle:dos1,torso:buste1,faN:avB(0),faF:avB(1)},2:{mask:masque2,mantle:dos2,torso:buste2,faN:nu(0),faF:nu(1),uaN:haut2,paul:ep2,jaw:jaw2}};
/* pièce de l'état : clé, cadre, dessin */
const v=(k,box,fn)=>{const f=N&&(V[N][k]);return f?[k+'_b'+N,k==='torso'?TBX:box,f]:[k,box,fn]};
/* ---- posture ---- hanche, dos, tête, mains : il tient à son bâton */
const PO=[null,{hip:[3,4],lean:.12,hd:.12,eN:[6,10],hN:[8,6],eF:[2,10],hF:[-8,22],sa:-.05},{hip:[8,6],lean:.25,hd:.13,eN:[-4,-14],hN:[-6,-26],eF:[-6,16],hF:[-18,40],sa:-.12}];
let g1=1,tp=-1;
const pose=(P,t,n,u,occ)=>{if(!n)return P;const dt=Math.min(.05,Math.max(0,t-tp));tp=t;g1+=((occ?.4:1)-g1)*Math.min(1,dt*5);const e=u<0?1:sm((u-.35)/1.1),A=PO[n-1],B=PO[n],R=Object.assign({},P),tr=u<0||u>2?0:Math.exp(-u*3)*Math.sin(u*44);
  for(const k in B){const b=B[k],a=A?A[k]:null;R[k]=Array.isArray(b)?P[k].map((x,i)=>x+mixn(a?a[i]:0,b[i],e)*g1):P[k]+mixn(a||0,b,e)*g1}
  R.lean+=.03*tr+.012*Math.sin(t*2.3)*(n>1?1:0);R.hd+=.09*tr;R.eyes=(P.eyes==null?1:P.eyes)*(n>1&&Math.sin(t*1.9)+Math.sin(t*5.3)>1.75?.45:1);R.jaw=Math.min(1,(P.jaw||0)+.12*n);return R};
/* écailles qui pendent au bout d'un lien, dans le repère du buste */
const pend=(c,t,lean)=>{if(!N)return;const M=MEM;for(const [x,y,l,k,s,f] of N>1?[[4,-78,16,'e1',.72,0],[44,-60,10,'e2',.8,1.3]]:[[30,-74,9,'e1',.66,0]]){const a=lean+.09*Math.sin(t*1.7+f)-M.bd*.012-M.an*.8;c.save();c.translate(x,y);c.rotate(a);st(c,'M0 0L0 '+l,C.oc[0],2.4);st(c,'M0 0L0 '+l,C.oc[2],.9);c.translate(0,l+18*s);c.scale(s,s);bit(c,k);c.restore()}};
/* gouttes de sève : du masque et du flanc, lentes */
const goutte=(c,x,y,t,f,h)=>{const u=((t*.55+f)%1),r=u<.45?u/.45:1,yy=y+(u<.45?r*4:4+Math.pow((u-.45)/.55,2)*h),A=c.globalAlpha;c.globalAlpha=A*(u>.85?(1-u)/.15:1);c.fillStyle='#8fa63c';c.beginPath();c.moveTo(x,yy-5*r);c.quadraticCurveTo(x+2.6*r,yy+1,x,yy+2.6*r);c.quadraticCurveTo(x-2.6*r,yy+1,x,yy-5*r);c.fill();c.fillStyle='#f0ffc0';c.fillRect(x-.9,yy-.6,1,1.4);c.globalAlpha=A};
/* ---- le choc : à l'écran, devant la masse ---- [pièce, départ (tête ou dos), vitesse, tour, taille] */
const JET=[null,[['m1',[14,6],[70,-300],8,1.05],['e1',[58,40],[190,-330],-6,1],['e2',[62,58],[250,-210],9,1],['e1',[50,62],[120,-420],7,.8],['e2',[34,30],[-60,-380],-9,.8]],
  [['m2',[-10,4],[-170,-280],-5.4,1],['af',[34,-70],[190,-330],4.6,.82],['e1',[44,30],[230,-300],-7,1.05],['e1',[60,50],[130,-430],8,.9],['e2',[30,34],[-110,-420],-9,1],['e2',[66,70],[280,-190],10,.9],['e1',[24,60],[-210,-230],6,.75],['m1',[2,14],[-90,-360],9,.9]]];
let D0=null;
const choc=(c,t,n,u,tete,sol)=>{u-=n>1?.34:.26;if(!window.__AV||!n||u<0||u>4.6)return;const id=n+'|'+Math.round((t-u)*50);if(!D0||D0.id!==id)D0={id,p:tete.slice()};const G=950,A=c.globalAlpha;
  if(u<1.1)for(let i=0;i<34;i++){const a=H(i,3)*TAU,w=130+330*H(i,5),x=D0.p[0]+30+Math.cos(a)*w*u,y=D0.p[1]+20+(Math.sin(a)*w-150)*u+.5*G*u*u;if(y>sol+8)continue;const z=(2+3*H(i,7))*(1-u/1.3);c.save();c.globalAlpha=A*(1-cl((u-.7)/.4));c.translate(x,y);c.rotate(a+u*9);c.fillStyle=['#d8b374','#7b5334','#efe6bf','#b9cf5a','#4b2f1e'][i%5];c.beginPath();c.moveTo(-z*2.2,0);c.lineTo(0,-z*.7);c.lineTo(z*2.4,z*.2);c.lineTo(-z*.4,z*.8);c.fill();c.restore()}
  JET[n].forEach(([k,o,vv,r2,s],i)=>{s*=.86;const s0=sol+(i*7)%15,p=[D0.p[0]+o[0],D0.p[1]+o[1]],h=s0-9*s-p[1],t1=(-vv[1]+Math.sqrt(vv[1]*vv[1]+2*G*Math.max(1,h)))/G,vb=(vv[1]+G*t1)*.28,t2=2*vb/G,al=1-cl((u-3.6)/.9);if(al<=0)return;let x,y,a;
    if(u<t1){x=p[0]+vv[0]*u;y=p[1]+vv[1]*u+.5*G*u*u;a=r2*u}else{const z=Math.min(u-t1,t2),r=r2*t1,f=(Math.round(r/Math.PI-.5)+.5)*Math.PI+(i%2?.14:-.1);x=p[0]+vv[0]*t1+vv[0]*.35*z;y=s0-9*s-(vb*z-.5*G*z*z);a=mixn(r,f,sm(z/t2))}
    c.save();c.globalAlpha=A*al;if(u>=t1){c.fillStyle='rgba(1,4,6,.5)';c.beginPath();c.ellipse(x,s0+1,24*s,4,0,0,TAU);c.fill()}c.translate(x,y);c.rotate(a);c.scale(s,s);bit(c,k);c.restore()})};
return{set:n=>{N=window.__AV?Math.min(2,n|0):0},n:()=>N,v,pose:(P,t,n,u,o)=>window.__AV?pose(P,t,n,u,o):P,pend,goutte,choc}})();
