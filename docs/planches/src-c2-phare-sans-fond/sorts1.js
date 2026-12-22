/* Planche « Le Phare et la Sans-Fond » : la matière des sorts et des contres. Chaque fonction remplace une forme simple du jeu (trait, cercle, dégradé)
   par la même forme dessinée, aux mêmes points et aux mêmes instants : foudre qui pousse et fourche, faisceau en plans, rubans d'or, éclats, ondes effilées. */
(function(){
const{TAU,PI,cl,lp,S01,es,eo,G,TX,H1,ENC,BRZ,BRF,LAI,FER,lueur,ruban,eclat,cuire,poser,rev,filet,rivets,lisse,plaque}=NV;
const OR='255,214,120',FR='150,240,255';
/* onde : couronne effilée (épaisse devant, fine derrière), au lieu d'un cercle au trait */
NV.onde=(c,x,y,rx,ry,col,w)=>{if(rx<=0||ry<=0||w<=0)return;if(rx<13||w<1.6){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke();return}
  const g=w*.75,k=Math.min(1,ry/rx);c.fillStyle=col;c.beginPath();c.ellipse(x,y+g*.2*k,rx+g*.5,ry+g*.5*k+.3,0,0,TAU);const ix=Math.max(.1,rx-g*.45),iy=Math.max(.1,ry-g*.55*k-.3);c.ellipse(x,y-g*.36*k,ix,iy,0,TAU,0,true);c.fill('evenodd')};
/* éclats : aiguilles effilées et petits losanges qui retombent (un seul remplissage) */
NV.gerbe=(c,x,y,k,n,d,col,seed=1)=>{if(k<=0||k>=1)return;const e=eo(k),f=1-k;c.fillStyle=col;c.beginPath();for(let i=0;i<n;i++){const a=(i*2.399+seed)%TAU,r=d*e*(.4+.6*H1(i,seed)),ca=Math.cos(a),sa=Math.sin(a)*.8,px=x+ca*r,py=y+sa*r+k*k*30*(.6+H1(i,3));
    if(i%4===3){const s=(1.6+2.6*H1(i,5))*f+.3,q=a+k*9,u=Math.cos(q)*s,v=Math.sin(q)*s;c.moveTo(px+u,py+v);c.lineTo(px-v*.6,py+u*.6);c.lineTo(px-u,py-v);c.lineTo(px+v*.6,py-u*.6);c.closePath()}
    else{const l=(7+d*.13*(1+H1(i,7)))*f+1,w=(1.1+1.2*H1(i,9))*f+.25;c.moveTo(px+ca*l,py+sa*l);c.lineTo(px-sa*w,py+ca*w);c.lineTo(px-ca*l*.55,py-sa*l*.55);c.lineTo(px+sa*w,py-ca*w);c.closePath()}}c.fill()};
/* foudre : la ligne pousse de a vers b (k 0..1), se fend, s'amincit ; seed fixe le tracé, sauts nets */
const Z=new Float32Array(80);
function zigzag(a,b,seed,amp,n){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;for(let i=0;i<=n;i++){const u=i/n,j=i&&i<n?((H1(i,seed)-.5)*2*amp+(H1(i>>1,seed+4)-.5)*amp*1.3)*Math.sin(PI*Math.min(1,u*1.15)*.9+.15):0,v=u+(i&&i<n?(H1(i,seed+2)-.5)*.5/n:0);Z[i*2]=a[0]+dx*v+nx*j;Z[i*2+1]=a[1]+dy*v+ny*j}return n}
function trait(c,n,m,w,p1){/* polygone effilé le long de Z, jusqu'au point m (réel) */const N=Math.min(n,Math.floor(m)),f=m-N,ex=N<n?lp(Z[N*2],Z[N*2+2],f):Z[n*2],ey=N<n?lp(Z[N*2+1],Z[N*2+3],f):Z[n*2+1];const S=(i,s)=>{const q=Math.min(n-1,i),dx=Z[q*2+2]-Z[q*2],dy=Z[q*2+3]-Z[q*2+1],l=Math.hypot(dx,dy)||1,h=w*lp(1,p1,i/n)*s;return[Z[i*2]-dy/l*h,Z[i*2+1]+dx/l*h]};
  let q=S(0,1);c.moveTo(q[0],q[1]);for(let i=1;i<=N;i++){q=S(i,1);c.lineTo(q[0],q[1])}c.lineTo(ex,ey);for(let i=N;i>=0;i--){q=S(i,-1);c.lineTo(q[0],q[1])}c.closePath();return[ex,ey]}
NV.foudre=(c,a,b,o={})=>{const k=cl(o.k??1),al=cl(o.al??1);if(k<=0||al<=0)return b;const w=o.w||4,L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(4,Math.min(16,Math.round(L/24))),sd=o.seed||1,T=o.or?['rgba(255,176,60,.34)','#ffd066','#fffbe8']:['rgba(70,190,240,.34)','#8fefff','#f6ffff'],g=c.globalAlpha,amp=Math.min(26,L*.075)*(o.amp||1);c.globalAlpha=g*al;c.lineJoin='miter';
  let tip=b;for(let p=0;p<3;p++){c.fillStyle=T[p];c.beginPath();zigzag(a,b,sd,amp,n);const W=w*[2.5,1,.45][p];tip=trait(c,n,k*n,W,.55);const Zs=Z.slice(0,(n+1)*2);
    if(p<3)for(let r=0;r<(o.br??3);r++){const i=1+Math.floor((n-2)*(r+.6)/(o.br??3)),u=i/n;if(k<u)continue;const s=r%2?1:-1,dx=b[0]-a[0],dy=b[1]-a[1],an=Math.atan2(dy,dx)+s*(.5+.5*H1(r,sd)),l=L*(.13+.13*H1(r,sd+3))*cl((k-u)*3),A=[Zs[i*2],Zs[i*2+1]];if(l<6)continue;const m=zigzag(A,[A[0]+Math.cos(an)*l,A[1]+Math.sin(an)*l],sd+r*7+20,amp*.5,5);trait(c,m,m,W*.55,.1)}
    c.fill()}
  c.globalAlpha=g;lueur(c,tip[0],tip[1],w*7,o.or?OR:FR,.8*al);return tip};
/* faisceau : nappe extérieure, plan franc, cœur blanc, poussières qui dérivent, tache nette au sol. Même emprise que le jeu (w1 de chaque côté) */
NV.cone=(c,s,tx,w0,w1,al,t,sol=G+4)=>{if(al<=0)return;const[ox,oy]=s,P=(a,b)=>{c.beginPath();c.moveTo(ox,oy-w0*a);c.lineTo(tx-w1*b,sol);c.lineTo(tx+w1*b,sol);c.lineTo(ox,oy+w0*a);c.closePath()},dx=tx-ox,dy=sol-oy;c.save();c.globalAlpha*=al;c.globalCompositeOperation='screen';
  const f=(a0,a1,rgb)=>{const g=c.createLinearGradient(ox,oy,tx,sol);g.addColorStop(0,`rgba(${rgb},${a0})`);g.addColorStop(1,`rgba(${rgb},${a1})`);return g};
  P(1.15,1);c.fillStyle=f(.62,.24,'96,214,240');c.fill();P(.8,.68);c.fillStyle='rgba(150,240,255,.36)';c.fill();P(.42,.3);c.globalCompositeOperation='source-over';c.fillStyle='rgba(238,255,255,.82)';c.fill();
  /* lames de lumière qui glissent dans le cône */
  c.fillStyle='rgba(220,252,255,.20)';c.beginPath();for(let i=0;i<4;i++){const u=((i*.29+t*.35)%1)*2-1,v=u+.10;c.moveTo(ox,oy);c.lineTo(tx+w1*u*.95,sol);c.lineTo(tx+w1*Math.min(1,v)*.95,sol);c.closePath()}c.fill();
  c.fillStyle='#f4ffff';c.beginPath();for(let i=0;i<18;i++){const u=(H1(i,1)+t*(.10+.12*H1(i,2)))%1,q=(H1(i,3)*2-1)*.86,x=ox+dx*u+q*lp(w0,w1,u)*.9,y=oy+dy*u+Math.sin(t*2+i)*3,r=(.5+1.2*H1(i,4))*Math.sin(PI*u);c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)}c.fill();
  /* la tache au sol : ellipse nette, bord brillant, gouttes de lumière */
  c.fillStyle='rgba(150,240,255,.42)';c.beginPath();c.ellipse(tx,sol,w1,w1*.15+2,0,0,TAU);c.fill();c.fillStyle='rgba(242,255,255,.85)';c.beginPath();c.ellipse(tx,sol,w1*.5,w1*.07+1.4,0,0,TAU);c.fill();c.restore();
  c.save();c.globalAlpha*=al;c.fillStyle='#eaffff';c.beginPath();for(let i=0;i<9;i++){const u=(t*2.1+i/9)%1,x=tx+((i*.618)%1*2-1)*w1*.95,y=sol-u*(16+w1*.24)*(.5+H1(i,6)),r=(1-u)*2.3;c.moveTo(x+r,y);c.ellipse(x,y,r*.7,r*1.3,0,0,TAU)}c.fill();c.restore();
  lueur(c,ox,oy,w0*3.6+16,'200,250,255',.85*al)};
NV.faisceau=(c,s,tx,full,al)=>{if(al<=0)return;if(full)return NV.cone(c,s,tx,13,52,al,rt);
  /* annonce : un fil de lumière, de la lampe au sol, avec une perle qui le parcourt */
  const[ox,oy]=s,t=rt;c.save();c.globalAlpha*=cl(al);c.globalCompositeOperation='screen';c.fillStyle='rgba(120,226,246,.34)';c.beginPath();c.moveTo(ox,oy-2);c.lineTo(tx-7,G+4);c.lineTo(tx+7,G+4);c.lineTo(ox,oy+2);c.fill();c.fillStyle='rgba(236,255,255,.8)';c.beginPath();c.moveTo(ox,oy-.8);c.lineTo(tx-1.8,G+4);c.lineTo(tx+1.8,G+4);c.lineTo(ox,oy+.8);c.fill();c.restore();
  for(let j=0;j<2;j++){const u=(t*1.6+j*.5)%1;lueur(c,lp(ox,tx,u),lp(oy,G+4,u),9,FR,.9*al*Math.sin(PI*u))}lueur(c,ox,oy,30,'200,250,255',.7*al)};
NV.oeil=(c,x,y,al)=>{lueur(c,x,y,46,'170,246,255',.6*al)};
/* comète d'or : ruban effilé qui suit f(u), tête en étoile, braises qui tombent derrière */
const PTS=[];for(let i=0;i<24;i++)PTS.push([0,0]);
NV.comete=(c,f,k,w,q=.32,froid)=>{if(k<=0||k>=1+q)return;const k1=cl(k),k0=cl(k-q);for(let i=0;i<24;i++){const p=f(lp(k0,k1,i/23));PTS[i][0]=p[0];PTS[i][1]=p[1]}
  const T=froid?[[w*1.7,'rgba(70,190,226,.34)'],[w*.95,'#5fd3e6'],[w*.5,'#eaffff',.8]]:[[w*1.8,'rgba(255,150,40,.32)'],[w*1.05,'#ffb93f'],[w*.62,'#ffe699',.88],[w*.3,'#fffdf0',.7]];ruban(c,PTS,T,{t:rt,p:.75,v:.16});
  const h=PTS[23],vif=k<1?1:cl(1-(k-1)/q);c.fillStyle=froid?'#d8fbff':'#ffd98a';c.beginPath();for(let i=0;i<9;i++){const u=cl(k0+(k1-k0)*((i*.37+rt*1.4)%1)),p=f(u),z=1-(k1-u)/q,r=(1+1.5*H1(i,2))*cl(z),x=p[0]+(H1(i,3)-.5)*w*3.4,y=p[1]+(1-z)*16+(H1(i,4)-.5)*w*3;c.moveTo(x+r,y);c.lineTo(x,y+r*1.4);c.lineTo(x-r,y);c.lineTo(x,y-r*1.4);c.closePath()}c.fill();
  if(k<1.05){lueur(c,h[0],h[1],w*5.5+12,froid?FR:OR,.95*vif);eclat(c,h[0],h[1],w*2.6+4,froid?'#f4ffff':'#fffdf2',rt*3)}};
const bez=(a,m,b,k)=>[(1-k)*(1-k)*a[0]+2*(1-k)*k*m[0]+k*k*b[0],(1-k)*(1-k)*a[1]+2*(1-k)*k*m[1]+k*k*b[1]];NV.bez=bez;
NV.arcP=(c,a,m,b,k,w=7)=>NV.comete(c,u=>bez(a,m,b,u),k,w*.95,.28);
/* suit une ligne de points en l'arrondissant (Catmull-Rom), pour qu'aucun angle ne casse le trajet */
NV.suivre=(c,p,k,w=6)=>{const n=p.length-1,at=u=>{const i=Math.min(n-1,Math.floor(u*n)),f=u*n-i,a=p[Math.max(0,i-1)],b=p[i],d=p[i+1],e=p[Math.min(n,i+2)],g=j=>.5*(2*b[j]+(d[j]-a[j])*f+(2*a[j]-5*b[j]+4*d[j]-e[j])*f*f+(3*b[j]-a[j]-3*d[j]+e[j])*f*f*f);return[g(0),g(1)]};NV.comete(c,at,k,w,.32)};
/* rayon d'or : part de a, pousse jusqu'à b, bords effilés, éclats le long du trait */
NV.rayon=(c,a,b,k,w,al=1)=>{if(k<=0||al<=0||w<=0)return;const e=cl(k),x=lp(a[0],b[0],e),y=lp(a[1],b[1],e),dx=x-a[0],dy=y-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,g=c.globalAlpha;c.globalAlpha=g*cl(al);
  for(const[f,col]of[[1.15,'rgba(255,150,40,.32)'],[.62,'#ffbe4a'],[.34,'#ffeaa6'],[.15,'#fffef6']]){const h=w*f,on=1+.12*Math.sin(rt*40+f*9);c.fillStyle=col;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(a[0]+dx*.12+nx*h*on,a[1]+dy*.12+ny*h*on,a[0]+dx*.5+nx*h*.8,a[1]+dy*.5+ny*h*.8);c.lineTo(x+nx*h*.55,y+ny*h*.55);c.lineTo(x+dx/l*h,y+dy/l*h);c.lineTo(x-nx*h*.55,y-ny*h*.55);c.lineTo(a[0]+dx*.5-nx*h*.8,a[1]+dy*.5-ny*h*.8);c.quadraticCurveTo(a[0]+dx*.12-nx*h*on,a[1]+dy*.12-ny*h*on,a[0],a[1]);c.fill()}
  c.fillStyle='#fff3c4';c.beginPath();for(let i=0;i<10;i++){const u=(rt*2.6+i*.1)%1,s=(i%2?1:-1)*w*(.6+u*1.1),px=a[0]+dx*((i*.618)%1)+nx*s,py=a[1]+dy*((i*.618)%1)+ny*s,r=2.4*(1-u);c.moveTo(px+dx/l*r*3,py+dy/l*r*3);c.lineTo(px+nx*r*.6,py+ny*r*.6);c.lineTo(px-dx/l*r*2,py-dy/l*r*2);c.lineTo(px-nx*r*.6,py-ny*r*.6);c.closePath()}c.fill();
  lueur(c,x,y,w*2.4+20,OR,.9);eclat(c,x,y,w*1.3+8,'#fffdf2',rt*4);c.globalAlpha=g};
/* impact sur le boss : étoile franche, couronne effilée, éclats d'or et de fonte */
NV.impact=(c,u,p)=>{if(u<=0||u>=1)return;const f=1-u,e=eo(u);lueur(c,p[0],p[1],70+120*e,OR,.95*f);if(u<.45)eclat(c,p[0],p[1],(60+120*e)*(1-u/.45)+8,'#fffbe6',.3);NV.onde(c,p[0],p[1],20+130*e,14+90*e,`rgba(255,226,140,${f})`,13*f+1);NV.onde(c,p[0],p[1],10+80*e,8+56*e,`rgba(255,250,226,${f})`,8*f+1);NV.gerbe(c,p[0],p[1],u,20,140,'#ffe08a',9);NV.gerbe(c,p[0],p[1],u*.92,12,110,'#d0955c',4)};
/* charge d'un contre de rage : le ciel s'éteint, des rubans d'or s'enroulent jusque dans la lanterne */
NV.charge=(c,t,d,run,x,y,plein)=>{const k=S01(t,d,run-d),vo=S01(t,d,.3)*(1-S01(t,run+1.0,.5));if(vo<=0)return;c.fillStyle=`rgba(3,4,16,${.62*vo})`;c.fillRect(-60,-60,1080,660);lueur(c,x,y,170,OR,vo*.75);
  if(t<run+.1){for(let i=0;i<9;i++){const u=(k*1.7+i/9)%1,a0=i*2.399,P=[];for(let j=0;j<12;j++){const v=cl(u-.2+j/11*.2),r=(1-v)*(250+(i%3)*50),a=a0+v*4.2;P.push([x+Math.cos(a)*r,y+Math.sin(a)*r*.86])}c.globalAlpha=vo*Math.sin(PI*u);ruban(c,P,[[5,'rgba(255,160,50,.4)'],[2.8,'#ffcf6a'],[1.2,'#fffbe8']],{t,v:0});c.globalAlpha=1}
    for(let i=0;i<2;i++){const u=(k*2.2+i/2)%1;NV.onde(c,x,y,150*(1-u)+14,150*(1-u)+14,`rgba(255,226,140,${u*.8*vo})`,2+6*u)}lueur(c,x,y,30+70*k,'255,252,230',k);eclat(c,x,y,(14+46*k)*(1+.12*Math.sin(t*46)),'#fffdf0',t*2)}
  const u=(t-run)/.4;if(u>0&&u<1){NV.onde(c,x,y,40+760*eo(u),30+520*eo(u),`rgba(255,226,140,${1-u})`,34*(1-u)+2);lueur(c,x,y,300*(1-u)+40,'255,250,225',1-u)}};
/* aboutissement : colonne de lumière à bords francs, lames rayonnantes, trois couronnes, braises qui montent */
NV.apotheose=(c,u,x,y,rm)=>{if(u<0||u>1.5)return;const a=1-S01(u,.15,.75);if(a>0){const w=eo(S01(u,0,.12))*a;for(const[f,col]of[[150,'rgba(255,176,60,.28)'],[92,'rgba(255,206,104,.5)'],[46,'rgba(255,240,190,.85)'],[20,'#ffffff']]){const W=f*w;c.fillStyle=col;c.beginPath();c.moveTo(x-W*.7,-40);c.lineTo(x+W*.7,-40);c.quadraticCurveTo(x+W*.55,y,x+W*1.25,G+8);c.lineTo(x-W*1.25,G+8);c.quadraticCurveTo(x-W*.55,y,x-W*.7,-40);c.fill()}
    c.fillStyle=`rgba(255,232,150,${a})`;c.beginPath();for(let i=0;i<22;i++){const an=i*TAU/22+.13,r0=26+250*u,l=(i%3?80:190)*a,h=(i%3?.018:.034);c.moveTo(x+Math.cos(an-h)*r0,y+Math.sin(an-h)*r0);c.lineTo(x+Math.cos(an)*(r0+l),y+Math.sin(an)*(r0+l));c.lineTo(x+Math.cos(an+h)*r0,y+Math.sin(an+h)*r0);c.lineTo(x+Math.cos(an)*r0*.9,y+Math.sin(an)*r0*.9);c.closePath()}c.fill();
    c.fillStyle=`rgba(255,238,170,${a})`;c.beginPath();c.ellipse(x,G+5,260*eo(S01(u,0,.3)),10,0,0,TAU);c.fill()}
  for(let i=0;i<3;i++){const v=(u-i*.12)/.6;if(v>0&&v<1)NV.onde(c,x,y,30+420*eo(v),30+300*eo(v),`rgba(255,230,150,${1-v})`,26*(1-v)+1)}
  NV.gerbe(c,x,y,u/.9,54,340,'#ffe49a',17);const al=(1-S01(u,.8,.7))*S01(u,.1,.2);if(al>0){c.globalAlpha=al;c.fillStyle='#ffdf93';c.beginPath();for(let i=0;i<40;i++){const px=x+((i*97)%360-180)+Math.sin(u*5+i)*12,py=G-((i*53)%150)-u*(60+(i%5)*34),r=1.4+(i%3)*.9;c.moveTo(px+r,py);c.lineTo(px,py+r*1.6);c.lineTo(px-r,py);c.lineTo(px,py-r*1.6);c.closePath()}c.fill();c.globalAlpha=1}
  if(u<.3){c.fillStyle=`rgba(255,248,220,${.45*(1-u/.3)*rm})`;c.fillRect(-60,-60,1080,660)}};
/* aiguille de récif : trois facettes, arête claire, pied d'écume */
NV.dent=(c,x,h,or)=>{if(h<3)return;h*=1.18;const g=(P,col)=>{c.fillStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(x+p[0],G-h*p[1]+(p[2]||0)):c.moveTo(x+p[0],G-h*p[1]+(p[2]||0)));c.closePath();c.fill()},T=or?{o:'#3c2f37',b:'#a47c42',c:'#ffd98a',v:'#fffbe0',n:'#67533b'}:{o:ENC,b:'#1f6f7c',c:'#4fb5b2',v:'#dcfff4',n:'#0e3a4a'};
  const S=[[-23,0,8],[-15,.32],[-19,.52],[-9,.62],[-1,1],[7,.58],[16,.66],[14,.3],[25,0,8]];c.lineJoin='round';c.beginPath();S.forEach((p,i)=>i?c.lineTo(x+p[0],G-h*p[1]+(p[2]||0)):c.moveTo(x+p[0],G-h*p[1]+(p[2]||0)));c.closePath();c.strokeStyle=or?LAI.encre:'#0a2434';c.lineWidth=2.4;c.stroke();c.fillStyle=T.b;c.fill();
  g([[-23,0,8],[-15,.32],[-19,.52],[-13,.42],[-8,0,8]],T.c);g([[-9,.62],[-1,1],[-3,.4],[-6,0,8],[-12,0,8]],T.c);g([[-1,1],[7,.58],[6,.2],[8,0,8],[1,0,8],[1,.5]],T.n);g([[16,.66],[14,.3],[25,0,8],[13,0,8],[10,.4]],T.n);
  c.strokeStyle=T.v;c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(x-9,G-h*.62);c.lineTo(x-1,G-h);c.moveTo(x-1,G-h);c.lineTo(x-2,G-h*.55);c.moveTo(x-19,G-h*.52);c.lineTo(x-15,G-h*.32);c.stroke();
  c.fillStyle=or?'#fff0bd':'#e4fff6';c.beginPath();for(let i=0;i<6;i++){const u=i/5*2-1,r=3.4-Math.abs(u)*1.2;c.moveTo(x+u*25+r,G+7);c.ellipse(x+u*25,G+7,r*1.5,r*.8,0,0,TAU)}c.fill()};
NV.rebond=a=>{a=cl(a)-1;return 1+2.9*a*a*a+1.9*a*a};
/* éclats de roche : facettes nettes */
NV.roche=(c,s,i)=>{const T=i%2?['#2f8a92','#7fd6cc','#0e3a4a']:['#1b5c69','#4fb5b2','#0b2a38'],f=(P,col)=>{c.fillStyle=col;c.beginPath();P.forEach((p,j)=>j?c.lineTo(p[0]*s,p[1]*s):c.moveTo(p[0]*s,p[1]*s));c.closePath()};f([[-1,.5],[-.2,-1],[1,-.1],[.4,.8]],T[0]);c.lineJoin='round';c.strokeStyle=ENC;c.lineWidth=3.4;c.stroke();c.fill();f([[-1,.5],[-.2,-1],[0,0]],T[1]);c.fill();f([[1,-.1],[.4,.8],[0,0]],T[2]);c.fill();c.strokeStyle='#ffe3a0';c.lineWidth=1.1;c.beginPath();c.moveTo(-s,s*.5);c.lineTo(-s*.2,-s);c.lineTo(s,-s*.1);c.stroke()};
/* anneau de fonte en vol : creux, il bascule vraiment (on voit le dedans puis le dehors) ; r = 0 : exactement l'anneau posé */
NV.cerceau=(c,x,y,r,o)=>{const S=o?o.sx/2:.9,V=o?o.sy/.8:1,R=60*S,h=14*V,tl=-.12-r,e=Math.sin(tl),co=Math.abs(Math.cos(tl)),H=h*co,ro=r*.31,ri=R*.84;c.save();c.translate(x,y);c.rotate(ro);const sg=e<0?1:-1,near=sg*H/2,far=-near,ae=Math.max(.03,Math.abs(e));
  const corps=()=>{c.fillStyle=BRF.encre;c.beginPath();c.ellipse(0,near,R+1.1,R*ae+1.1,0,0,TAU);c.fill();c.fillStyle=BRF.nuit;c.beginPath();c.ellipse(0,near,ri,ri*ae,0,0,TAU);c.fill();
    c.save();c.beginPath();c.ellipse(0,near,ri,ri*ae,0,0,TAU);c.clip();c.fillStyle='#2b2731';c.fillRect(-R,-R*ae-h,2*R,2*R*ae+2*h);c.fillStyle='#543a33';c.fillRect(-R*.2,-R*ae-h,R*.6,2*R*ae+2*h);c.restore();
    rev(c,[[-H/2-.01,R],[H/2+.01,R]],e,{t:BRF,enc:2.2,sansLis:1});
    c.lineWidth=ri*.09+1;c.strokeStyle=LAI.base;c.beginPath();c.ellipse(0,near,R*.93,R*.93*ae,0,0,TAU);c.stroke();c.strokeStyle=LAI.vif;c.lineWidth=ri*.035+.4;c.beginPath();c.ellipse(0,near,R*.95,R*.95*ae,0,PI*.8,PI*1.6);c.stroke();
    if(H>3)rivets(c,0,R*.99,e,14,r*2+1,Math.min(2.9,H*.24));filet(c,sg<0?H/2:-H/2,R*.99,e,2.4)};
  if(ae>.3){for(let p=0;p<2;p++){c.save();c.beginPath();c.rect(-R*2,-R*2,R*4,R*4);c.ellipse(0,p?near:far,ri*.98,ri*.98*ae,0,0,TAU);c.clip('evenodd');corps();c.restore()}}else corps();c.restore()};
/* sillage froid ou chaud derrière une pièce en vol : f(retard s) -> position */
const SI=[];for(let i=0;i<14;i++)SI.push([0,0]);
NV.sillage=(c,f,w,or)=>{for(let i=0;i<14;i++){const p=f((13-i)*.014);SI[i][0]=p[0];SI[i][1]=p[1]}ruban(c,SI,or?[[w,'rgba(255,170,60,.34)'],[w*.55,'rgba(255,214,120,.6)'],[w*.2,'rgba(255,252,230,.9)']]:[[w,'rgba(90,200,220,.28)'],[w*.55,'rgba(150,236,244,.45)'],[w*.18,'rgba(236,255,255,.85)']],{t:rt,p:.9})};
/* clochette de bronze : même fonte que le Phare, battant vivant */
let CLO=null;const clo=()=>CLO||(CLO=cuire(-24,-28,48,50,c=>{c.strokeStyle=BRZ.encre;c.lineWidth=3.8;c.beginPath();c.arc(0,-19,4,0,TAU);c.stroke();c.strokeStyle=BRZ.vif;c.lineWidth=2.4;c.stroke();c.save();c.translate(0,15);NV.creux(c,18.5,-.22);c.restore();rev(c,[[-17,6],[-14.5,9],[-6,10.5],[3,12],[10,15],[15,18.5]],-.22,{enc:1.3,lw:.8});filet(c,-13.5,9.3,-.22,1.3);filet(c,1,11.7,-.22,1.2);filet(c,13.4,17.6,-.22,2.2)},6,{g:3,a:1.4}));
NV.bronze=(c,x,y,s,rot,a)=>{if(a<=0)return;c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(rot);c.scale(s,s);poser(c,clo());c.fillStyle=ENC;c.beginPath();c.arc(Math.sin(rot*3+rt*6)*4.5,17,4.1,0,TAU);c.fill();c.fillStyle=LAI.base;c.beginPath();c.arc(Math.sin(rot*3+rt*6)*4.5,17,3,0,TAU);c.fill();c.fillStyle=LAI.vif;c.beginPath();c.arc(Math.sin(rot*3+rt*6)*4.5-1,16,1.1,0,TAU);c.fill();c.restore()};
/* planche d'épave */
let PLK=null;NV.planche=(c,x,y,a,L)=>{if(!PLK)PLK=cuire(-52,-14,104,28,c=>plaque(c,'M-50 -7L-38 -9L44 -8L50 -2L41 1L49 8L-40 9L-46 3L-41 0Z','#6c4334',[['M-50 -7L-38 -9L44 -8L46 -4L-44 -4Z','#9b6242'],['M-46 3L49 4L49 9L-40 9Z','#332a33'],['M-30 -1L20 -.4L20 .8L-30 .6Z','#332a33']],'M-48 -6.5L-38 -8.4L42 -7.4',2),1.9,{g:9,a:.05,vert:.5});const s=L/95;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);poser(c,PLK);c.restore()};
/* filet d'aspiration à quatre points : effilé vers la gueule */
NV.souffle=(c,p,col,w)=>{const n=p.length;c.fillStyle=col;c.beginPath();for(let s=1;s>=-1;s-=2)for(let j=0;j<n;j++){const i=s>0?j:n-1-j,a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=w*.62*Math.sin(PI*(.12+.76*(1-i/(n-1))))*s;c.lineTo(p[i][0]-dy/l*h,p[i][1]+dx/l*h)}c.closePath();c.fill()};
/* leurre de la Nuit : une lampe pêcheuse, étoile froide */
NV.leurre=(c,x,y)=>{lueur(c,x,y,64,'150,240,255',.8);eclat(c,x,y,30+4*Math.sin(rt*30),'#f4ffff',rt);c.fillStyle='#fff';c.beginPath();c.arc(x,y,5.5,0,TAU);c.fill()};
/* colonne d'eau du Morse : fût d'eau à plans francs, couronne d'écume qui retombe */
NV.eau=(c,x,h,t,i)=>{if(h<=2)return;const w=y=>15+6*Math.pow(1-y,3)+Math.sin(t*9+y*7+i)*1.8+(y>.8?(y-.8)*34:0),F=(k0,k1,col)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<=8;j++){const y=j/8;c.lineTo(x+w(y)*k0+Math.sin(t*6+y*5)*2*y,G+4-h*y)}for(let j=8;j>=0;j--){const y=j/8;c.lineTo(x+w(y)*k1+Math.sin(t*6+y*5)*2*y,G+4-h*y)}c.closePath()};
  F(-1,1,'#1d7c86');c.lineJoin='round';c.strokeStyle='#07222c';c.lineWidth=3;c.stroke();c.fill();F(.35,1,'#10525f');c.fill();F(-.86,-.38,'#5cc4bf');c.fill();F(-.74,-.56,'#d8fff6');c.fill();
  c.fillStyle='#eafffa';c.beginPath();for(let j=0;j<9;j++){const a=(j/8*2-1),px=x+a*24+Math.sin(t*8+j)*2,py=G+4-h-7*Math.cos(a*1.4)+Math.abs(a)*9+Math.sin(t*11+j*2)*2,r=6.2-Math.abs(a)*2.2;c.moveTo(px+r,py);c.arc(px,py,r,0,TAU)}for(let j=0;j<8;j++){const u=(t*1.3+j/8)%1,sd=j%2?1:-1,px=x+sd*(18+26*u),py=G-h+u*u*Math.min(h,110),r=2.6*(1-u);c.moveTo(px+r,py);c.arc(px,py,r,0,TAU)}c.fill();c.fillStyle='rgba(234,255,250,.8)';c.beginPath();c.ellipse(x,G+5,34,5,0,0,TAU);c.fill()};
/* Morse : la mer se fige et noircit sous l'horizon, sans bord net ; la lune n'y laisse que des traits plats */
NV.merNoire=(c,t,x,w)=>{const m=NV.morse,g=c.createLinearGradient(0,379,0,426);g.addColorStop(0,'rgba(3,12,24,0)');g.addColorStop(.16,'rgba(3,12,24,.72)');g.addColorStop(1,'rgba(2,8,16,.94)');c.save();c.globalAlpha=m;c.fillStyle=g;c.fillRect(x-20,379,w+40,47);
  c.fillStyle='rgba(176,232,222,.5)';c.beginPath();for(let i=0;i<16;i++){const u=H1(i,61),y=385+34*u*u,xx=700+(H1(i,62)-.5)*(120+300*u)+Math.sin(t*.4+i)*3,l=(10+34*H1(i,63))*(.5+u);c.moveTo(xx-l,y);c.quadraticCurveTo(xx,y-.9-u*.6,xx+l,y);c.quadraticCurveTo(xx,y+.9+u*.6,xx-l,y)}c.fill();c.restore()};
/* sillon du faisceau : l'eau s'ouvre en deux lèvres d'écume effilées qui se referment derrière lui */
NV.sillon=(c,th,X)=>{const s=S01(gt,th.ts,th.D),x0=X(th.dir<0?940:-60),b=X(th.dir<0?940-1000*s:-60+1000*s),a=1-S01(gt,th.ts+th.D,.6),L=Math.min(Math.abs(b-x0),420),q=b-th.dir*L*(.35+.65*a);if(L<4||a<=0)return;const lame=(y,h,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(q,y);c.quadraticCurveTo((q+b)/2,y-h*.35,b,y-h);c.quadraticCurveTo(b+th.dir*h*1.6,y-h*.2,b,y+h*.5);c.quadraticCurveTo((q+b)/2,y+h*.35,q,y);c.fill()};
  c.save();c.globalAlpha*=a;lame(G+1,5,'rgba(6,26,38,.8)');lame(G-4,3,'rgba(150,236,226,.75)');lame(G+5,2.2,'rgba(210,255,246,.6)');c.fillStyle='#e6fffa';c.beginPath();if(s<1)for(let i=0;i<12;i++){const u=(gt*3.4+i/12)%1,x=b-th.dir*u*(26+18*H1(i,64)),y=G-5-Math.sin(PI*u)*(16+22*H1(i,65)),r=2.4*(1-u)+.4;c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)}c.fill();c.restore()};
})();
