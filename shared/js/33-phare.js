/* ---------- LB.phare et LB.recif : le Phare de pierre et ses récifs, dessinés au Chapitre II (15-decor-kit, 15-decor-pieces), repris par la fin du Chapitre I ----------
   Phare : pied en (0,0), fût ±70 à ±46, galerie à -250, beffroi ouvert, toit, flèche à -412. o = {pal:[ombre, moyen, clair], rim, jo joint, lis (rvb) l'arête, s côté de la lumière (1 droite), toit, boisJ, fer, mousse}.
   Récif : milieu du pied (x, y), demi-largeur w, hauteur h. Tout se cuit dans un calque. */
{const {TAU,cl,lp,rn,lg}=LB.da,B=LB.da.brush,P=d=>new Path2D(d);
const pp=p=>{const t=new Path2D();p.forEach((q,i)=>i?t.lineTo(q[0],q[1]):t.moveTo(q[0],q[1]));t.closePath();return t};
const poly=(c,p,col)=>{c.fillStyle=col;c.fill(pp(p))},line=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<p.length;i++)i?c.lineTo(p[i][0],p[i][1]):c.moveTo(p[i][0],p[i][1]);c.stroke()},ton=LB.pierre.ton;
LB.phare=(c,o)=>{const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),r=rn(o.seed||12),s=o.s||1,pal=o.pal,TL=s*.95,
  w=y=>70+(46-70)*(-y/250),e=y=>10*(-y/250),X=(th,y,k)=>(k||1)*w(y)*Math.sin(th),Y=(th,y)=>y-e(y)*Math.cos(th);
  const lum=th=>cl(.5+.55*Math.cos(th-TL)-.12+(Math.abs(th)>1.25&&th*s<0?.1:0));
  c.save();c.lineCap='round';c.lineJoin='round';
  /* ---- fût : pierres une à une sur le cylindre ---- */
  const H0=250,N=17,fut=new Path2D();fut.moveTo(-70,0);fut.lineTo(-46,-H0);fut.quadraticCurveTo(0,-H0-20,46,-H0);fut.lineTo(70,0);fut.quadraticCurveTo(0,8,-70,0);
  c.fillStyle=o.jo;c.fill(fut);c.save();c.clip(fut);
  const lit=v=>'rgba('+o.lis+','+v+')',nuit=a=>'rgba(3,10,16,'+a+')',pierre=(F,l,h,k,q,g,T_)=>LB.pierre(c,F,l,h,k,q,g==null?s:g,{pal:T_||pal,lis:o.lis,nuit:'3,10,16'});
  /* le jour tourne sur le fût : plein côté lune, à l'ombre de l'autre, un reflet de mer au bord */
  const jourF=th=>cl(.1+.68*Math.pow(cl(.5+.52*Math.cos(th-TL)),2.1)+(th*s<-1.1?.07:0)),ombreG=y=>cl((y+H0+2)/52),qs=rn(77);
  for(let i=0;i<N;i++){const y0=-H0*i/N,y1=-H0*(i+1)/N;let th=-1.62-(i%2)*.22-r()*.1;while(th<1.6){const dt=.34+r()*.2,a=th+.012,b=th+dt-.012,m=(a+b)/2;th+=dt;if(b<-1.57||a>1.57)continue;const k=cl((jourF(m)+(r()-.5)*.17)*(.5+.5*ombreG((y0+y1)/2)));
      pierre((u,v)=>{const t=a+(b-a)*u,y=y0+(y1-y0)*v;return[X(t,y),Y(t,y)]},Math.max(5,w(y0)*(b-a)*Math.cos(m)),H0/N,k,qs)}}
  /* l'ombre portée de la galerie : elle épouse le rond, plus basse du côté de la nuit, et s'éteint par marches */
  for(let i=0;i<9;i++){const L=[],e=7+i*5.6;for(let k=0;k<=16;k++){const t=-1.57+3.14*k/16,y=-H0+e+3*Math.sin(t*5+i)*(i/9)-s*t*3.4;L.push([X(t,y),Y(t,y)])}poly(c,[[-60,-H0-30],[60,-H0-30],...L.reverse()],nuit(.115))}
  /* l'eau qui a coulé des corbeaux : des traînées qui s'effilent, bordées de sel */
  for(let i=0;i<11;i++){const t=-1.38+i*.276+(r()-.5)*.06,l=26+r()*74,y0=-H0+6,z=1.3+r()*2,q=(d,y)=>[X(t+(r()-.5)*.012,y)+d,Y(t,y)];poly(c,[q(-z,y0),q(z,y0),q(z*.8,y0+l*.4),q(z*.35,y0+l*.75),q(0,y0+l),q(-z*.5,y0+l*.7),q(-z*.7,y0+l*.35)],nuit(.2));if(t*s>-.2)line(c,[q(z+.6,y0+12),q(z*.7+.5,y0+l*.45),q(.5,y0+l*.85)],lit(.13),.7)}
  /* le sel des tempêtes : une laisse blanchie, irrégulière, et ses coulures */
  for(let i=0;i<46;i++){const t=-1.5+3*r(),y=-58-26*r()*r()-6*Math.sin(t*4),d=.03+.09*r(),A=(u,e)=>[X(t+u*d,y+e),Y(t+u*d,y+e)],a=(.05+.2*jourF(t))*(.6+.5*r());poly(c,[A(-1,0),A(-.3,-1.6-1.4*r()),A(.6,-1.2),A(1,.4),A(.3,1.8),A(-.5,1.4)],lit(a));if(r()<.5){const l=6+16*r();poly(c,[A(-.2,1),A(.15,1),A(0,l)],lit(a*.7))}}
  /* les algues : elles tiennent aux joints, montent en langues, puis pendent ; plus drues au ras de l'eau */
  {const M=o.mousse||'rgba(40,110,92,.3)',mc=M.match(/[\d.]+/g).slice(0,3).map(Number),al=(k,a)=>'rgba('+mc.map(v=>Math.round(v*k))+','+a+')';for(let i=0;i<120;i++){const u=r(),t=-1.54+3.08*r(),y=-3-58*Math.pow(u,1.7)*(.7+.3*Math.sin(t*5+1)),k=.28+1.05*jourF(t),z=(2.2+5*r())*(1-.45*u),cx=X(t,y),cy=Y(t,y),co=.35+.65*Math.cos(t),L=[];for(let n=0;n<9;n++){const g=n/9*TAU;L.push([cx+Math.cos(g)*z*co*(.7+.6*r()),cy+Math.sin(g)*z*.62*(.6+.7*r())])}poly(c,L,al(k*(.55+.6*r()),.5+.3*(1-u)));poly(c,L.map(([x,y],n)=>[cx+(x-cx)*.55+s*.8,cy+(y-cy)*.5-.8]),al(k*1.45,.5));
      if(r()<.55){const h=5+11*r()*(1-.4*u);for(let n=0;n<3;n++){const x=cx+(n-1)*z*.5*co;poly(c,[[x-.9,cy],[x+.9,cy],[x+.5+(r()-.5),cy+h*(.6+.4*r())]],al(k*(.5+.7*r()),.6))}}if(r()<.4)line(c,[[cx-z*co*.6,cy-z*.45],[cx,cy-z*.62],[cx+z*co*.5,cy-z*.4]],al(k*2.3,.8),.8)}}
  /* les pierres qui baignent restent noires */c.fillStyle=lg(c,0,-26,0,4,[[0,nuit(0)],[1,nuit(.55)]]);c.fillRect(-74,-26,148,34);
  c.restore();
  /* une ouverture creusée dans l'épaisseur du mur : a demi-largeur, ys départ de l'arc, bas ; claveaux et piédroits en pierres, le tableau vu en biais du côté du jour, le noir au fond */
  const baie=(a,ys,bas,ep,prof,nv,nj,sd)=>{const q=rn(sd),A=(R,t)=>[Math.cos(t)*R,ys-Math.sin(t)*R*1.08],PI=Math.PI,cont=(R,b)=>{const L=[[-R,b]];for(let i=0;i<=16;i++)L.push(A(R,PI*(1-i/16)));L.push([R,b]);return L},E=a+ep;
    /* l'ombre du cadre sur le mur, puis ses joints */for(const [e,al] of[[3.4,.16],[2,.26]])poly(c,cont(E,bas).map(([x,y])=>[x-s*e,y+e*.8]),nuit(al));poly(c,cont(E+.5,bas),o.jo);
    for(let i=0;i<nv;i++){const t0=PI*(1-i/nv)-.025,t1=PI*(1-(i+1)/nv)+.025,m=(t0+t1)/2,cle=i===(nv-1)/2,k=.3+.2*Math.cos(m)*s+.12*Math.sin(m)+(q()-.5)*.1;pierre((u,v)=>A(a+(E+(cle?2.2:0)-a)*v,t0+(t1-t0)*u),a*PI/nv+1,ep,k,q)}
    for(const g of[-1,1])for(let i=0;i<nj;i++){const y0=bas-(bas-ys)*i/nj,y1=bas-(bas-ys)*(i+1)/nj,l=i%2?2.4:0;pierre((u,v)=>{const x=a+(E+l-a)*u;return[g*(g>0?x:a+E+l-x),y0+(y1-y0)*v]},ep+l,(bas-ys)/nj,.36+.12*g*s+(q()-.5)*.1,q)}
    /* le tableau : la joue opposée à la lune la reçoit, l'autre est noire ; l'intrados tourne avec elle */
    const I=cont(a,bas),dx=s*prof,D_=I.map(([x,y])=>[x*.86+dx*.62,y===bas?bas:y+prof*.42]);poly(c,I,'#03070c');for(let i=0;i<I.length-1;i++){const m=(I[i][0]+I[i+1][0])/2,b=i===0||i===I.length-2,k=m*s<0?.72-.3*cl((i>8?16-i:i)/9):.07;const P4=[I[i],I[i+1],D_[i+1],D_[i]];poly(c,P4,ton(pal,cl(k)));if(b){const n=nj;for(let z=1;z<n;z++){const u=z/n,f=(A_,B_)=>[A_[0]+(B_[0]-A_[0])*u,A_[1]+(B_[1]-A_[1])*u];line(c,[f(I[i],I[i+1]),f(D_[i],D_[i+1])],nuit(.7),.9)}}else if(i%2)line(c,[I[i],D_[i]],nuit(.45),.7)}
    poly(c,D_,'#03070c');{const g=c.createLinearGradient(D_[0][0],0,D_[D_.length-1][0],0);g.addColorStop(s>0?0:1,'rgba(3,7,12,0)');g.addColorStop(s>0?.28:.72,'rgba(3,7,12,.55)');g.addColorStop(s>0?1:0,'rgba(3,7,12,.8)');c.fillStyle=g;c.fill(new Path2D('M'+I.map(e=>e.join(' ')).join('L')+'Z'))}
    /* l'arête du jour, par morceaux */{const L=s>0?I.slice(0,9):I.slice(-9);for(let i=0;i<L.length-1;i++)if(q()<.8)line(c,[L[i],L[i+1]],lit(.3+.4*q()),1)}return{I,D_}};
  [[-14,-186,1],[10,-116,1.12]].forEach(([x,y,k],n)=>{c.save();c.translate(x,y);c.scale(k,k);
    /* ce que l'appui a laissé couler */for(const [d,l] of[[-9,20],[-3,34],[5,25],[10,14]])poly(c,[[d-1.6,23],[d+1.4,23],[d+.2,23+l]],nuit(.26));
    baie(7.4,1,19,5.2,4.6,7,3,31+n);
    /* l'appui : une pierre qui dépasse, son ombre dessous */{const q=rn(9+n);poly(c,[[-14,24],[14,24],[12.5,28.4],[-13,28.4]],nuit(.5));pierre((u,v)=>[-14.4+28.8*u,24.6-5.2*v],28.8,5.2,.52,q);poly(c,[[-7.4,19.4],[7.4,19.4],[7.4+s*2,17],[-7.4+s*2.4,17]],ton(pal,.34))}
    c.restore()});
  c.strokeStyle=o.rim;c.lineWidth=1.5;c.globalAlpha=.8;for(let y=-3;y>-H0+22;){const l=7+22*r();if(r()<.85){c.beginPath();c.moveTo(s*(w(y)-1),y);c.lineTo(s*(w(y-l)-1),Math.max(-H0+20,y-l));c.stroke()}y-=l+1.5+2*r()}c.globalAlpha=1;
  /* porte : claveaux, piédroits, le tableau profond, le seuil usé et trois marches taillées */
  {baie(19,-42,3,9,9,9,4,51);const q=rn(61);/* le seuil dans l'ombre, puis les gonds d'une porte partie */poly(c,[[-19,3],[19,3],[17+s*5,-2.5],[-16+s*5,-2.5]],ton(pal,.26));for(const y of[-36,-12]){c.fillStyle='#0a1015';c.fillRect(-s*17-2.4,y,4.8,4.4);c.fillStyle='rgba(150,84,52,.9)';c.fillRect(-s*17-1.8,y,3.2,1.5)}
    for(let i=0;i<3;i++){const W=26+i*7,y=1+i*5,n=3+i,X0=-W;/* le dessus, creusé au milieu par les pas, puis le devant */poly(c,[[-W,y],[W,y],[W-3,y-2.6],[-W+3,y-2.6]],ton(pal,.62));poly(c,[[-11,y],[12,y],[8,y-2],[-8,y-2]],ton(pal,.44));poly(c,[[-W,y],[W,y],[W,y+5.4],[-W,y+5.4]],o.jo);let u=0;for(let k=0;k<n;k++){const z=k===n-1?(1-u):1/n*(.8+.4*q()),a=X0+2*W*u,b=a+2*W*z;u+=z;pierre((p,v)=>[a+.4+(b-a-.8)*p,y+5-5*v],b-a,5,.33+.12*s*(a+b)/2/W+(q()-.5)*.08,q)}}
    /* algues sur les marches */const mc=(o.mousse||'rgba(40,110,92,.3)').match(/[\d.]+/g).slice(0,3);for(let i=0;i<26;i++){const x=(q()<.5?-1:1)*(16+24*q()),y=4+11*q();c.fillStyle='rgba('+mc+','+(.25+.3*q())+')';c.beginPath();c.ellipse(x,y,2+3*q(),1+1.3*q(),0,0,TAU);c.fill()}}
  /* ---- galerie, vue d'en dessous : le fût s'évase, des corbeaux portent la dalle ronde, pierre par pierre ---- */
  const gy=-250,ch=th=>[47*Math.sin(th),gy+15-10*Math.cos(th)],ca=(th,h)=>[63*Math.sin(th),gy-4-(h||0)-9*Math.cos(th)],mi=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],arc=(f,a,b,n)=>{const L=[];for(let i=0;i<=n;i++)L.push(f(a+(b-a)*i/n));return L},PI=Math.PI;
  /* au contact, l'ombre est noire */for(const [e,a] of[[7,.2],[4,.3]])poly(c,[...arc(ch,-PI/2,PI/2,18),...arc(t=>[47.6*Math.sin(t),gy+15-10*Math.cos(t)+e],-PI/2,PI/2,18).reverse()],'rgba(3,9,16,'+a+')');
  poly(c,[...arc(ch,-PI/2,PI/2,18),...arc(t=>ca(t),-PI/2,PI/2,18).reverse()],ton(pal,.03));
  for(let i=0;i<11;i++){const th=-1.38+i*2.76/10,d=.058,k=.3*lum(th)+.62*jourF(th),t0=th-d,t1=th+d,g=(t,u,h)=>{const p=mi(ch(t),ca(t),u);return[p[0],p[1]+(h||0)]},z=th*s>0?-1:1,o_=z>0?t1:t0,oi=o_+z*.05;
    /* un corbeau : deux ressauts, sa joue, sa face, l'arête prise par la lune */
    for(const [u0,u1,h0,h1] of[[0,.55,0,-1],[.45,1,2.2,0]]){poly(c,[g(o_,u0,h0),g(oi,u0,h0-1),g(oi,u1,h1-1),g(o_,u1,h1)],ton(pal,cl(k*.45)));poly(c,[g(t0,u0,h0),g(t1,u0,h0),g(t1,u1,h1),g(t0,u1,h1)],ton(pal,cl(k*.8+(r()-.5)*.08+(u0?.05:-.03))));poly(c,[g(t0,u0,h0),g(t1,u0,h0),g(t1,u0+.12,h0-.4),g(t0,u0+.12,h0-.4)],ton(pal,cl(k*.52)))}
    const q=z>0?t0:t1;c.strokeStyle='rgba('+o.lis+','+(.1+.5*k*k)+')';c.lineWidth=.8;c.beginPath();c.moveTo(...g(q,.05));c.lineTo(...g(q,1));c.stroke()}
  /* la dalle : deux assises, joints creusés, une pierre partie */
  {const as=(h0,h1,n,dk,sd,R)=>{const q=rn(sd),F=(t,h)=>[R*Math.sin(t),gy-4-h-9*Math.cos(t)];poly(c,[...arc(t=>F(t,h0),-PI/2,PI/2,20),...arc(t=>F(t,h1),-PI/2,PI/2,20).reverse()],ton(pal,.02));let t=-PI/2;for(let i=0;i<n;i++){const b=i===n-1?PI/2:t+PI/n*(.8+.4*q()),a=t+.012,e=b-.012,md=(a+e)/2,k=cl(.35*lum(md)+.68*jourF(md)+dk+(q()-.5)*.16),ec=q()<.25?.9:0;t=b;if(b>PI/2+.05)break;poly(c,[F(a,h0+.3),F(md,h0+.3),F(e,h0+.3+ec),F(e,h1-.3),F(md,h1-.3),F(a,h1-.3)],ton(pal,k));poly(c,[F(a,h0+.3),F(md,h0+.3),F(e,h0+.3+ec),F(e,h0+1.5),F(md,h0+1.5),F(a,h0+1.5)],ton(pal,k*.62));c.strokeStyle='rgba('+o.lis+','+(.14+.62*k*k)+')';c.lineWidth=.95;c.beginPath();c.moveTo(...F(a,h1-.6));c.lineTo(...F(md,h1-.6));c.lineTo(...F(e,h1-.6));c.stroke();if(q()<.4){c.strokeStyle='rgba(3,10,16,.5)';c.lineWidth=.6;const x=a+(e-a)*q();c.beginPath();c.moveTo(...F(x,h1-1));c.lineTo(...F(x+.02,(h0+h1)/2));c.lineTo(...F(x-.01,h0+1.4));c.stroke()}}};
    as(-1,4,13,-.12,31,62);as(4,9.6,11,.04,37,65)}
  const by=gy-20;
  /* le dessous du toit, vu d'en bas : voliges et chevrons, dans la nuit */
  {const y=-330,E=new Path2D();E.ellipse(0,y,51,8,0,0,TAU);c.fillStyle='#070d12';c.fill(E);c.save();c.clip(E);const bs=o.boisJ?hx(o.boisJ):[76,58,48];for(let i=0;i<15;i++){const a=PI*(i+.5)/15,x=Math.cos(a),z=Math.sin(a),k=.22+.4*cl(.5+.5*x*s);c.fillStyle='rgb('+bs.map(v=>v*k|0)+')';poly(c,[[x*8-1,y+z*1],[x*8+1,y+z*1],[x*53+1.9,y+z*9],[x*53-1.9,y+z*9]],c.fillStyle);c.strokeStyle='rgba('+o.lis+','+(.05+.16*k)+')';c.lineWidth=.6;c.beginPath();c.moveTo(x*8-s*.8,y+z);c.lineTo(x*53+s*1.7,y+z*9);c.stroke()}c.restore()}
  /* une pile : assises taillées, deux faces (celle du dedans se voit, on regarde du milieu), socle et tête en ressaut */
  const pile=(x,y,w,h,k,sd)=>{const q=rn(sd),g=x<0?1:-1,wf=w*.66,ws=w-wf,xo=x-g*w/2,xi=xo+g*wf,xs=xi+g*ws,kf=k,ks=cl(g*s>0?k+.34:k*.42),R=(a,b,y0,y1,v)=>{c.fillStyle=ton(pal,cl(v));c.fillRect(Math.min(a,b),y0,Math.abs(b-a),y1-y0)};
    R(xo,xs,y-h,y,0);let Y=y-5,i=0;while(Y>y-h+5){const H_=Math.min(Y-(y-h+4.5),8.5+3.5*q()),t=Y-H_,v=(q()-.5)*.13;R(xo+g*.2,xi-g*.25,t+.5,Y-.35,kf+v);R(xi+g*.25,xs,t+.5,Y-.35,ks+v*.8);R(xo+g*.2,xi-g*.25,Y-1.5,Y-.35,(kf+v)*.6);
      /* arête du haut, puis l'angle vif, ébréché */c.fillStyle='rgba('+o.lis+','+(.1+.3*kf)+')';c.fillRect(Math.min(xo,xi)+.3,t+.5,wf-.6,.7);c.fillStyle='rgba('+o.lis+','+(.16+.5*Math.max(kf,ks))+')';c.fillRect(xi-.4,t+.9+q(),.8,H_-1.9-2*q());if(q()<.45)R(xo+g*wf*(.2+.4*q()),xo+g*wf*(.5+.4*q()),t+H_*.4,t+H_*.4+1.1,kf+v-.14);if(i%2&&w>9)R(xo+g*wf*.46,xo+g*(wf*.46+.6),t+.6,Y-.4,.03);Y=t;i++}
    for(const [y0,y1,e] of[[y-5,y,2],[y-h,y-h+4.5,1.8]]){R(xo-g*e,xi+g*e*.4,y0,y1,kf+.05);R(xi+g*e*.4,xs+g*e,y0,y1,ks+.05);R(xo-g*e,xs+g*e,y1-1.1,y1,kf*.35);c.fillStyle='rgba('+o.lis+','+(.22+.4*Math.max(kf,ks))+')';c.fillRect(Math.min(xo-g*e,xs+g*e),y0,w+2*e,.9)}};
  pile(-19,by-3,7.5,59,.12,3);pile(19,by-3,7.5,59,.16,5);pile(-33,by+2,13,65,.32,7);pile(33,by+2,13,65,.44,9);
  {/* le joug : une poutre équarrie qui entre dans les piles, sa face et son dessous ; les platines des ferrures y sont clouées */const J=hx(o.boisJ||'#4c3a30'),z=(k,t)=>'#'+J.map((a,i)=>Math.round(cl((a*(k>1?1:k)+(k>1?(t[i]-a)*(k-1):0))/255)*255).toString(16).padStart(2,'0')).join(''),L=o.lis.split(',').map(Number),W_=['.22','.5','.82'].map(v=>z(+v)).concat([z(1.12,L),z(1.42,L),z(1.85,L)]),K=LB.bois.de({bois:W_,fer:W_}),rp=LB.bois.rectP,b=29;
    /* les mortaises, taillées dans la joue des piles : le noir, puis la lèvre de pierre */for(const g of[-1,1]){c.fillStyle='#04080c';c.fillRect(g<0?-b-.7:b-.5,-324,1.2,17.6);c.fillStyle=ton(pal,g*s<0?.8:.4);c.fillRect(g<0?-b-1.2:b-2.4,-306.4,3.6,1.2)}
    K.planche(c,rp(-b,-311.5,2*b,4.5),90,8,.08,41,{noeud:0,net:1});K.planche(c,rp(-b,-323,2*b,11.6),90,20,.5,43,{noeud:2,cl:u=>(s>0?-.1+.14*u:.04-.14*u)-.34*Math.exp(-u*16)-.34*Math.exp(-(1-u)*16)});
    /* l'ombre du toit sur la poutre et sur la tête des piles */c.fillStyle=lg(c,0,-334,0,-313,[[0,'rgba(2,6,11,.82)'],[.5,'rgba(2,6,11,.5)'],[1,'rgba(2,6,11,0)']]);c.fillRect(-42,-334,84,21);
    /* celle des platines */for(const x of[-14,14])for(const [e,a] of[[7,.2],[5.6,.3]]){c.fillStyle='rgba(3,5,9,'+a+')';c.beginPath();c.ellipse(x-s*1.4,-307,e,e*1.05,0,0,TAU);c.fill()}
    {const K=LB.chaine.de('#6e4a38',o.fer||'#b88664'),P=[];for(let i=0;i<=12;i++)P.push([-14+Math.sin(i*.3)*.5,-303+i*2.5]);K.attache(c,-14,-303,4.6,.55);K.fil(c,P,5,.55);
      /* le crochet nu : même platine, même fer que la chaîne */const t=new Path2D('M14 -303L14 -297');K.attache(c,14,-303,4.6,.55);K.ferP(c,t,3.2,.55,-s*Math.PI/2,1);K.crochet(c,14,-298,4.6,.55)}}
  /* garde-corps : montants puis lisse courbe, une travée arrachée */
  /* fer forgé, celui des chaînes : barres minces, main courante d'une pièce, arrachée à la brèche ; la rouille part des joints et coule */
  const G=LB.chaine.de('#20343a',o.fer||'#86aca0'),barre=(d,w,a)=>G.ferP(c,new Path2D(d),w,.6,a,1,1),pt=th=>[61*Math.sin(th),gy-29-9*Math.cos(th)];
  for(let i=0;i<13;i++){const th=-1.45+i*2.9/12,x=61*Math.sin(th),y=gy-12-9*Math.cos(th);if(i===7)continue;const tx=x+(i===6?3:0);barre(i===6?`M${x} ${y}Q${x-1} ${y-10} ${tx+2} ${y-14}`:`M${x} ${y}L${x} ${y-17}`,1.9,-s*Math.PI/2);if(i!==6){G.rouiller(c,[[x,y-16],[x,y-1],[x,y-8]],3.4,23+i,.7);c.fillStyle='rgba(122,62,36,.55)';c.beginPath();c.moveTo(x-.8,y-15.5);c.lineTo(x+.8,y-15.5);c.lineTo(x+.15,y-15.500+4+(i*7%5));c.fill()}}
  const lisse=(a,b,bout)=>{let d='';const Q=[];for(let i=0;i<=16;i++){const q=pt(a+(b-a)*i/16);Q.push(q);d+=(i?'L':'M')+q[0]+' '+q[1]}barre(d,2.9,0);G.rouiller(c,Q,3.2,51+Q.length*bout,.4);
    /* le bout arraché : tordu, aminci, déchiré */const [x,y]=pt(bout>0?b:a),t=bout>0?`M${x} ${y}q4 0 5 3.500`:`M${x} ${y}q-4 -.5 -4.500 -4`;barre(t,2,0);G.rouiller(c,[[x,y],[x+bout*2,y+bout]],4,7,1)};
  lisse(-1.45,.02,1);lisse(.5,1.45,-1);
  /* ---- toit : cloche d'ardoises, rangs courbes ---- */
  const T=new Path2D('M-52 -330Q-26 -340 -9 -382L0 -398L9 -382Q26 -340 52 -330Q0 -345 -52 -330Z');
  c.fillStyle=o.toit[0];c.fill(T);c.save();c.clip(T);const tw=y=>{const u=cl((-330-y)/66);return 52*Math.pow(1-u,1.9)+7*(1-u)*u*2+1};
  for(let i=0;i<9;i++){const y0=-329-i*8,y1=y0-8.6;let th=-1.6-(i%2)*.15;while(th<1.6){const dt=.3,m=th+dt/2,k=lum(m)*.95+(r()-.5)*.2;c.fillStyle=ton(o.toit,k);const f=(q,y)=>[tw(y)*1.06*Math.sin(q),y-7*Math.cos(q)*(1-i/11)],b0=r()<.16?1.6*r():0,a_=th;pierre((u,v)=>f(a_+.012+(dt-.024)*u,y0+1.1-b0-(9.4-b0)*v),Math.max(4,tw(y0)*dt*Math.cos(m)),9,cl(k-.05),qs,s,o.toit);th+=dt}}
  {for(let i=0;i<9;i++){const y=-329-i*8,L=[],M=[];for(let a=-10;a<=10;a++){const q=a*.16;L.push([tw(y)*1.06*Math.sin(q),y-.4-7*Math.cos(q)*(1-i/11)]);M.push([tw(y)*1.06*Math.sin(q),y+1.5-7*Math.cos(q)*(1-i/11)])}poly(c,L.concat(M.reverse()),'rgba(3,10,16,.34)')}}
  c.restore();line(c,Array.from({length:13},(_,i)=>{const u=i/12,x=-52+104*u;return[x,-330-15*u*(1-u)*2]}),ton(o.toit,.95),1);c.strokeStyle=o.rim;c.globalAlpha=.85;c.lineWidth=1.7;c.stroke(P(s>0?'M1 -397L9 -382Q26 -340 52 -330':'M-1 -397L-9 -382Q-26 -340 -52 -330'));c.globalAlpha=1;
  c.strokeStyle='#0b151c';c.lineWidth=3;c.beginPath();c.moveTo(0,-396);c.lineTo(0,-414);c.stroke();c.strokeStyle=o.rim;c.lineWidth=1;c.beginPath();c.moveTo(s*.9,-396);c.lineTo(s*.9,-414);c.stroke();c.fillStyle='#0b151c';c.beginPath();c.arc(0,-400,3.4,0,TAU);c.fill();
  c.restore()};
LB.recif=(c,x,y,w,h,seed,pal,lis,s,sec,crete,petit)=>{const r=rn(seed*31+11),nb=petit?1:3+(w>50)+(w>110)+(w>180),BL=[],c0=.34+.3*r();
  for(let k=0;k<nb;k++){const d=k?((k%2?1:-1)*(k+1>>1)*(.62/nb)+(r()-.5)*.08):0;BL.push([cl(c0+d),(k?.5:.72)/Math.sqrt(nb)*(.75+.5*r()),k?(.86-.2*(k+1>>1))*(.72+.45*r()):1.06,.1+.3*r(),(r()-.5)*.5])}
  const I=u=>{const X=x-w+2*w*u;for(let i=1;i<crete.length;i++)if(X<=crete[i][0]){const a=crete[i-1],b=crete[i];return y-lp(a[1],b[1],(X-a[0])/(b[0]-a[0]||1))}return 0},
   top=u=>{if(crete)return Math.max(0,I(u));let m=0;for(const [k,l,q,a,p] of BL){const d=(u-k)/l,e=Math.abs(d);if(e<1)m=Math.max(m,q*(e<a?1-p*d*.6:(1-p*d*.6)*Math.pow(1-(e-a)/(1-a),.72)))}return h*m*Math.pow(Math.sin(Math.PI*cl(u)),.42)};
  const cel=Math.max(4.5,Math.min(17,4+h*.1+w*.035)),N=Math.max(5,Math.min(34,Math.round(2*w/cel))),M=Math.max(2,Math.min(9,Math.round(h/cel*.8))),G=[];
  for(let i=0;i<=N;i++){const u=i===0||i===N?i/N:(i+(r()-.5)*.62)/N,H=top(u)*(i===0||i===N?1:.93+.14*r()),Q=[];for(let j=0;j<=M;j++){const v=Math.pow(j/M,.86),J=j===0||j===M?0:1;Q.push([x-w+2*w*u+J*(r()-.5)*cel*.8,y-H*(1-v)+(j===M?1.5:0)+J*(r()-.5)*Math.min(cel*.7,H/M),v*h*.55+(r()-.5)*cel*1.25+Math.sin(u*nb*6.3+seed)*cel*.55])}G.push(Q)}
  c.save();const F=pp([...G.map(q=>q[0]),[x+w,y+1.5],[x-w,y+1.5]]);c.fillStyle=ton(pal,.2);c.fill(F);c.clip(F);
  const V=[s*.66,-.62,.42],T=(a,b,d)=>{const p=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],q=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];const l=Math.hypot(...n)||1,g=n[2]<0?-1/l:1/l,k=(n[0]*V[0]+n[1]*V[1]+n[2]*V[2])*g,b_=((a[1]+b[1]+d[1])/3-(y-h))/h,col=ton(pal,cl(.07+.86*Math.pow(cl(k*.62+.4),1.75)*(1-.42*cl(b_))+(r()-.5)*.07));c.fillStyle=c.strokeStyle=col;c.lineWidth=.7;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.closePath();c.fill();c.stroke()};
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=G[i][j],b=G[i+1][j],d=G[i+1][j+1],e=G[i][j+1];if(r()<.5){T(a,b,d);T(a,d,e)}else{T(a,b,e);T(b,d,e)}}
  /* la matière : touches dans le sens des blocs, strates usées, fêlures qui suivent les pans, éclats */
  const nuit=a=>'rgba(3,11,17,'+a+')',lit=a=>'rgba('+lis+','+a+')',ec=crete?.6:Math.max(.6,Math.min(1.2,h/60));
  if(!petit){B(c,null,[x-w,y-h,2*w,h],Math.round(w*.5),nuit(.2),seed+2,1.2*s,h*.16+3,2.2*ec);B(c,null,[x-w,y-h,2*w,h],Math.round(w*.34),lit(.09),seed+4,1.2*s,h*.13+3,1.6*ec);
   for(let k=0;k<w/14;k++){const i=1+r()*(N-3)|0,j=1+r()*(M-1)|0,n=Math.min(N,i+1+(r()*3|0)),A=[];for(let q=i;q<=n;q++)A.push([G[q][j][0],G[q][j][1]]);line(c,A,nuit(.5),1.1*ec);line(c,A.map(p=>[p[0]+.3,p[1]+1.1*ec]),lit(.2),.7*ec)}
   for(let k=0;k<w/22;k++){const i=1+r()*(N-1)|0,n=Math.min(M,2+(r()*M|0)),A=[];for(let q=0;q<=n;q++)A.push([G[i][q][0]+(q?(r()-.5)*2:0),G[i][q][1]]);line(c,A,nuit(.6),1.2*ec);line(c,A.map(p=>[p[0]+s*1.1*ec,p[1]]),lit(.2),.7*ec)}
   c.fillStyle=nuit(.32);for(let k=0;k<w*h/90;k++)c.fillRect(x-w+2*w*r(),y-h*r(),.8+r(),.7+.6*r());c.fillStyle=lit(.16);for(let k=0;k<w*h/150;k++)c.fillRect(x-w+2*w*r(),y-h*r(),.8+r(),.7)}
  if(!sec){/* le pied que la mer mouille : noir, puis des algues, puis la laisse de sel */const m=Math.min(h*.34,20);c.fillStyle=lg(c,0,y-m,0,y,[[0,'rgba(2,14,20,0)'],[.35,'rgba(2,14,20,.42)'],[1,'rgba(2,12,18,.72)']]);c.fillRect(x-w,y-m,2*w,m+2);if(!petit)for(let k=0;k<w*.5;k++){const X=x-w+2*w*r(),Y=y-m*(.1+.6*r());c.fillStyle='rgba(38,112,94,'+(.12+.24*r())+')';c.beginPath();c.ellipse(X,Y,1.5+3*r(),.8+1.3*r(),0,0,TAU);c.fill();if(k%3===0)line(c,[[X,Y-m*.5],[X+3+5*r(),Y-m*.5-r()]],lit(.12+.16*r()),.7)}}
  c.restore();
  /* le jour accroche l'arête par endroits seulement */for(let i=0;i<N;i++){const a=G[i][0],b=G[i+1][0],k=(b[1]-a[1])*s/(b[0]-a[0]);if(k>-.45&&r()<.72)line(c,[[a[0],a[1]+.5],[lp(a[0],b[0],.55+.45*r()),lp(a[1],b[1],.8)+.5]],lit(.28+.42*cl(k+.4)),(.7+.6*r())*ec)}
  if(!petit&&!crete&&w>24)for(let k=0;k<3+w/40;k++){const g=k%2?1:-1,q=(3+r()*.09*w)*(.7+.6*r()),X=x+g*w*(.72+.34*r());LB.recif(c,X,y+1+r()*2,q,q*(.7+.5*r()),seed*5+k,pal,lis,s,sec,null,1)}};}
