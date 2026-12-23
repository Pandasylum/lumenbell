/* ================= Le Doyen vivant : les pièces cuites de VH, articulées =================
   Pose (repère du boss, pieds à l'origine, il regarde à gauche) : x place ; rot penché du buste (négatif : vers le Veilleur) ; dy genoux ; hx hy main lointaine, celle de la lanterne ; nx ny na nf main proche ; tete ; clos ; lum yeux ; lant lumière.
   np : 0 main, 1 poing. doigt : l'index levé devant les lèvres. lib : la lanterne a quitté sa main (chaîne ca angle, cr longueur). bl 0, 1, 2 : étoffes réellement ouvertes. */
const VD=(()=>{const Q={},K=1.12,{coude,seg}=K6;
/* un pli de la robe : u de l'avant (0) à l'arrière (1), y du haut (-76) au bas (0) */
const pli=(u,y)=>{const k=(y+76)/76;return lp(lp(-28,-37,k),lp(50,74,k),u)};
/* déchirure le long d'un pli : elle s'ouvre vers le bas, ses bords se répondent */
const fente=(u,w,y0,y1,seed,o)=>{const r=rn(seed),A=[],Z=[],n=Math.max(4,Math.round((y1-y0)/6)),ferme=o&&o.ferme;for(let i=0;i<=n;i++){const k=i/n,y=lp(y0,y1,k),x=pli(u,y)+Math.sin(k*5+seed)*1.4,l=w*(ferme?Math.sin(PI*Math.pow(k,.7)):Math.pow(k,.75))*.5,j=(r()-.5)*2.2;A.push([x-l+j*k,y]);Z.push([x+l+j*k+(r()<.25?-2.6*k:r()*1.4*k),y+(r()-.5)*3])}return[...A,...Z.reverse()]};
/* ourlet mangé : des langues d'étoffe de longueurs inégales */
const ourletM=(h,seed)=>{const r=rn(seed),O=[[-60,14]];for(let i=0;i<=26;i++){const u=i/26;O.push([pli(u,0)+(r()-.5)*2,(i%2?-h*(.35+.65*r()):2+r()*3)])}O.push([96,14]);return O};
/* une pièce cuite, ouverte pour de vrai : dessous dans l'ombre, étoffe percée, bords roussis, un seul côté pris par la lumière */
const ouvrir=(L,trous,dessous,o)=>{const b=L._b,B_=[b[2],b[3],-b[0],-b[1]],tr=(c,q)=>{c.beginPath();q.forEach((z,i)=>i?c.lineTo(...z):c.moveTo(...z));c.closePath()};
  const haut=cale(...B_,c=>{pose(c,L);c.globalCompositeOperation='destination-out';for(const q of trous){tr(c,q);c.fillStyle='#000';c.fill()}c.globalCompositeOperation='source-atop';c.lineJoin='round';for(const q of trous){for(const [w,v] of [[13,.16],[7,.2],[3,.3]]){c.strokeStyle=T('ombre',.03,v);c.lineWidth=w;tr(c,q);c.stroke()}
      for(let i=0;i<q.length-1;i++)if(q[i+1][1]<q[i][1]-1)ligne(c,[[q[i][0]+.7,q[i][1]],[q[i+1][0]+.7,q[i+1][1]]],T(o&&o.r||'bure',.86,.75),1)}},3);
  return cale(...B_,c=>{if(dessous){dessous(c);/* l'étoffe du dessus porte son ombre */c.globalCompositeOperation='source-atop';for(const q of trous){c.save();tr(c,q);c.clip();for(const [w,v] of [[12,.22],[6,.3]]){c.strokeStyle=T('ombre',.02,v);c.lineWidth=w;tr(c,q);c.stroke()}c.restore()}c.globalCompositeOperation='source-over'}
    pose(c,haut);if(o&&o.apres)o.apres(c)},3)};
/* sous la robe : l'autre pan, dans l'ombre, la tunique de lin, deux jambes bandées */
const dessousR=c=>{K6.etoffe(c,[[[-14,-96],[-22,-60],[-24,-30],[-29,-7]],[[4,-96],[2,-60],[4,-30],[4,-5]],[[24,-96],[34,-60],[40,-30],[52,-5]]],13,{r:'bure',seed:9,v:u=>.24-.12*u,f:.5,pt:4,ar:1});
  for(const [x,d] of [[-14,1],[26,-1]]){piece(c,`M${x-7} -40L${x+7} -40L${x+6} -8L${x-6} -8Z`,.3,{r:'lin',w:1.6});for(let y=-36;y<-8;y+=6)ligne(c,[[x-7,y+2*d],[x+7,y-2*d+2]],T('lin',.12,.8),1.1);piece(c,`M${x-13} 1Q${x-12} -7 ${x-4} -10L${x+7} -10L${x+8} 1Z`,.24,{r:'corne',w:1.6})}};
/* un lambeau qui pend encore : deux tons, bout effiloché */
const pend=(c,x,y,l,w,a,r,seed)=>{const q=rn(seed);c.save();c.translate(x,y);c.rotate(a);const L=[[-w*.5,0],[w*.5,-1],[w*.62,l*.55],[w*.35,l*.9],[w*.1,l*.78],[-w*.12,l],[-w*.3,l*.8],[-w*.56,l*.86],[-w*.42,l*.4]];poly(c,L.map(z=>[z[0]+1.6,z[1]+1.8]),T('ombre',.03,.5));poly(c,L,T(r,.34));poly(c,[L[0],[0,0],[w*.1,l*.45],[-w*.12,l*.96],[-w*.3,l*.8],[-w*.5,l*.8],L[8]],T(r,.56));ligne(c,[L[0],L[8],[-w*.5,l*.82]],T(r,.9,.8),.9);for(let i=0;i<4;i++)ligne(c,[[-w*.4+i*w*.26,l*.8],[-w*.45+i*w*.28+q()*2,l*(.98+q()*.2)]],T(r,.6,.8),.7);c.restore()};
function init(){
  Q.r0=cale(190,170,90,155,c=>{pose(c,VH.Q.dRobe);c.clearRect(-62,-13,25,16)},3);Q.m0=VH.Q.dMant;
  const suie=(c,h,k)=>{c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-h,0,2,[[0,T('ombre',.03,0)],[1,T('ombre',.03,k)]]);c.fillRect(-90,-h,190,h+10);c.globalCompositeOperation='source-over'};
  /* après la rage 1 : deux plis fendus, l'ourlet brûlé, un pan du mantelet arraché dans le dos */
  Q.r1=ouvrir(Q.r0,[fente(.62,15,-52,8,3),fente(.24,7,-30,8,8),fente(.88,9,-34,8,5),ourletM(9,4)],dessousR,{apres(c){suie(c,26,.5);pend(c,pli(.72,-34),-34,20,8,.12,'bure',4)}});
  Q.m1=ouvrir(Q.m0,[[[22,-80],[25,-92],[23,-101],[29,-108],[34,-104],[36,-96],[42,-99],[45,-92],[52,-90],[58,-78]]],null,{apres(c){pend(c,27,-103,20,8,-.1,'bure',6);pend(c,40,-97,13,6,-.2,'bure',9)}});
  /* après la rage 2 : le mantelet ne tient plus que d'une épaule, l'étole est tranchée, la robe est en lanières */
  Q.r2=ouvrir(cale(190,170,90,155,c=>{pose(c,Q.r0);/* sous l'étole tranchée, la bure qu'elle cachait */c.save();c.beginPath();c.moveTo(-8,-50);c.lineTo(-2,-46);c.lineTo(3,-51);c.lineTo(8,-45);c.lineTo(13,-49);c.lineTo(14,-6);c.lineTo(-8,-6);c.closePath();c.clip();K6.etoffe(c,[[[-8,-60],[-8,-40],[-9,-20],[-10,0]],[[4,-60],[4,-40],[4,-20],[4,0]],[[15,-60],[15,-40],[16,-20],[17,0]]],4,{r:'bure',seed:3,v:()=>.44,f:.7,ar:1.3});c.fillStyle=T('ombre',.03,.4);c.fillRect(-10,-52,26,8);c.restore();ligne(c,[[-6,-51],[-2,-47],[3,-52],[8,-46],[11,-49]],T('etole',.9),1.1);for(let i=0;i<5;i++)ligne(c,[[-5+i*3.6,-49],[-6+i*3.8,-43+i%2*3]],T('etole',.5),.8)},3),[fente(.6,20,-64,8,3),fente(.2,12,-44,8,8),fente(.86,15,-54,8,5),fente(.42,8,-30,8,14),ourletM(15,7)],dessousR,{apres(c){suie(c,38,.6);pend(c,pli(.7,-46),-46,24,9,.14,'bure',4);pend(c,pli(.1,-30),-30,16,6,-.05,'bure',12)}});
  Q.m2=ouvrir(Q.m0,[[[4,-78],[7,-92],[2,-101],[9,-110],[13,-121],[22,-119],[27,-127],[36,-132],[44,-140],[70,-128],[70,-78]]],null,{apres(c){pend(c,8,-107,26,9,.02,'bure',6);pend(c,24,-122,17,7,-.35,'etole',8)}})}
/* coupure : la chair ouverte, un filet qui a séché */
const coupure=(c,L,f)=>{ligne(c,L,'#2a0f1c',2.4);ligne(c,L.map(z=>[z[0]+.5,z[1]+.7]),'#8a3346',1.1);if(f)ligne(c,f,'#6b2438',1.3)};
const REP={x:560,rot:0,dy:0,hx:-58,hy:-98,nx:6,ny:-97,na:-2.85,nf:.5,np:0,tete:0,clos:0,lum:0,lant:1,lib:0,ca:PI/2,cr:44,doigt:0,bal:0,cle:0};
/* repères utiles dans la scène */
const geo=P=>{const d=P.dy+Math.abs(Math.sin(P.x*.12))*1.6,co=Math.cos(P.rot),si=Math.sin(P.rot),w=70*si,sc=(x,y)=>[P.x+x*K,GY+y*K],B=(x,y)=>{const a=x,b=y+70;return sc(w+a*co-b*si,-70+d+a*si+b*co)},inv=(x,y)=>{const a=x-w,b=y+70-d;return[a*co+b*si,-70-a*si+b*co]};
  const bras=(S,h,a,b)=>{const q=inv(...h),D=Math.hypot(q[0]-S[0],q[1]-S[1]),m=Math.min(1,(a+b-1)/D);return[lp(S[0],q[0],m),lp(S[1],q[1],m)]},H=bras([-14,-109],[P.hx,P.hy],30,34),N=bras([24,-110],[P.nx,P.ny],32,34),wr=B(...H),h=[wr[0]-9*K,wr[1]+3*K],u=[Math.cos(P.ca),Math.sin(P.ca)];
  return{d,w,co,si,B,sc,H,N,main:h,pr:B(...N),coeur:B(-8,-86),bouche:B(-34,-131),lant:P.lib?[h[0]+u[0]*P.cr,h[1]+u[1]*P.cr]:[h[0],h[1]+36],pied:[P.x,GY],ourlet:i=>sc((i?4:-25)+(i?17:20)*si*.0,-19+d*.5)}};
function draw(c,P,t,o){o=o||{};const G=geo(P),bl=o.bl||0,b=Math.sin(t*1.3)*1.2,v=o.v||0;c.save();c.translate(P.x,GY);c.scale(K,K);
  /* pieds : chacun reste posé pendant que l'autre passe */if(Math.abs(v)>6||o.pieds)for(const [i,x0] of [[0,-26],[1,8]]){const f=((P.x/58+i*.5)%1+1)%1,st=f<.5?lp(-13,13,f*2):lp(13,-13,(f-.5)*2),lv=f<.5?0:Math.sin((f-.5)*TAU)*5;const X=x0+st;piece(c,`M${X-19} ${1-lv}Q${X-18} ${-7-lv} ${X-4} ${-10-lv}L${X+9} ${-10-lv}L${X+10} ${1-lv}Z`,.26,{r:'corne',w:2})}
  /* robe : elle suit le buste, l'ourlet traîne derrière la marche */c.save();c.transform(1,0,-G.si,1,0,0);c.transform(1,0,Math.max(-.12,Math.min(.12,v*.0006))*-1,1,0,0);c.scale(1+.0025*Math.abs(G.d)+.006*Math.sin(P.x*.12),1-(G.d)/120);if(o.brule)o.brule(c);pose(c,Q['r'+bl]);c.restore();
  c.translate(G.w,G.d);c.translate(0,-70);c.rotate(P.rot);c.translate(0,70);
  /* bras lointain, lanterne */const H=[G.H[0],G.H[1]],E=coude([-14,-108],H,30,34,-1);VH.manche(c,[-14,-109+b],E,H,.4,t,1);
  if(!P.lib&&!o.sansL){c.save();c.translate(H[0]-9,H[1]+4);c.rotate(-P.rot+P.bal+Math.sin(t*1.2)*.05);K6.lanterne(c,0,0,1.05,P.lant,{t});c.restore()}
  poing(c,H[0],H[1],Math.atan2(H[1]-E[1],H[0]-E[0])*.45+PI*.55*Math.sign(H[1]-E[1]||1)*(H[0]<E[0]?1:.3),-1,{v:.6,k:.68});
  pose(c,Q['m'+bl],0,b);
  const tx=-17,ty=-121+b;c.save();c.translate(tx,ty);c.rotate(-.05+P.tete-P.rot*.55+.02*Math.sin(t*.7));c.scale(.8,.8);VH.visage(c,t,{st:0,mu:0,lum:P.lum,clos:P.clos>.02?P.clos:null,lb:bl>1?.58:bl?.86:1});if(bl){coupure(c,[[-3,-57],[-7,-51],[-6,-46]],bl>1?[[-6,-46],[-8,-43],[-5,-38],[-6,-31]]:null);VH.meche(c,[[8,-47],[14,-40],[12,-28],[17,-12]],2.2,.5)}if(bl>1){coupure(c,[[-1,-24],[4,-21],[8,-22]]);c.fillStyle='rgba(58,20,48,.42)';c.beginPath();c.ellipse(-9,-31,8,4,-.1,0,TAU);c.fill();VH.meche(c,[[4,-52],[-8,-56],[-16,-50],[-19,-38]],1.7,.7)}c.restore();
  if(P.lant>.1&&!P.lib){c.save();c.globalCompositeOperation='screen';lueur(c,H[0]+6,H[1]-28,38,.24*P.lant);c.restore()}
  /* bras proche */const h=G.N,e=coude([24,-110+b],h,32,34,-1);VH.manche(c,[24,-110+b],e,h,.5,t+2,0);const A=P.na-P.rot;
  if(P.doigt>.5){/* le poing devant la barbe, l'index dressé sur les lèvres */poing(c,h[0],h[1],-2.3-P.rot,1,{v:.62,k:.64});const a=-1.72-P.rot,x=h[0]-6,y=h[1]-7;seg(c,x,y,a,8.5,2.5,2.2,'peau',.62);seg(c,x+Math.cos(a)*8,y+Math.sin(a)*8,a+.06,7,2.2,1.9,'peau',.66);seg(c,x+Math.cos(a)*14.5,y+Math.sin(a)*14.5,a+.1,5,1.9,1.5,'peau',.7)}
  else if(P.np>.5){if(P.cle>0){c.save();c.translate(h[0],h[1]);c.rotate(A);c.translate(12,1);c.rotate(P.cr_||0);clef(c,0,0,P.ck==null?.1:P.ck,.62);c.restore()}poing(c,h[0],h[1],A,1,{v:.62,k:.68})}else main(c,h[0],h[1],A,1,{v:.62,k:.62,f:P.nf,e:.25,t});
  c.restore();return G}
/* grande clé de fer : l'anneau porte la lanterne de l'ordre ; x vers le panneton ; rl : retournée sur son axe (1 à -1) */
function clef(c,x,y,a,s,rl,v){v=v||.46;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const f=rl==null?1:rl;c.lineJoin='round';
  for(const [w,z,d] of [[8,.03,0],[5.4,v,0],[1.7,v+.42,-1.5]]){c.strokeStyle=T('fer',z);c.lineWidth=w;c.beginPath();c.moveTo(0,d);c.lineTo(-4,-9+d);c.lineTo(-14,-14+d);c.lineTo(-25,-8+d);c.lineTo(-29,d);c.lineTo(-25,8+d);c.lineTo(-14,14+d);c.lineTo(-4,9+d);c.closePath();c.stroke()}
  c.fillStyle=T('lum',.5);c.beginPath();c.ellipse(-15,0,4.6,3.2,0,0,TAU);c.fill();c.fillStyle=T('lum',.85);c.beginPath();c.ellipse(-16,-.8,2.2,1.5,0,0,TAU);c.fill();
  piece(c,'M-1 -4.6L7 -4.6L7 4.6L-1 4.6Z',v+.06,{r:'laiton',w:2});piece(c,'M7 -2.9L62 -2.4L64 0L62 2.4L7 2.9Z',v,{r:'fer',w:1.3,t:.4});
  c.save();c.scale(1,f||.02);piece(c,'M40 1L60 1L60 17L54 17L54 11L50 11L50 19L44 19L44 10L40 10Z',v+.04,{r:'fer',w:2,t:.4});c.restore();c.restore()}
return{K,Q,init,REP,geo,draw,clef}})();
