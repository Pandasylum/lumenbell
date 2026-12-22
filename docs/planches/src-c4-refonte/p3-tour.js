/* ======================= Phase III · le demi-tour du Grand Blanc, en 2.5D dessinée =======================
   Il passe face à nous : la tête part la première, gueule ouverte, le corps se courbe derrière elle comme une page qu'on tourne, la queue claque en dernier.
   Trois dessins de la tête (profil, trois quarts, face) partagent les mêmes plaques : chaque plaque a sa place de profil et sa largeur de face (LARG), on peint les poses entre les deux.
   Mêmes instants, même place et mêmes repères que l'ancien retournement : S.fl reste la clé des sorts. */
const TOUR_T={retard:.36,persp:720,plonge:.2,gueule:.95,fouet:[.34,6.5,15]};   /* retard de la queue (part du geste) ; recul ; hauteur gagnée par la queue vers le fond ; ouverture de face ; claquement : ampleur, amorti, pulsation */
const TR=(()=>{const {T,poly,brise,ligne,forme,cristal,B}=K4,PV=124,N=30;let Q=null,buf=null;
const HAUT=[[-12,-1],[4,-14],[24,-28],[52,-42],[90,-55],[132,-65.5],[150,-66]],LEV=[[-12,1],[-8,4],[13,7],[30,14],[52,19],[72,23],[88,28],[112,52],[150,56]],
  /* largeur de face : arête du crâne, joue */
  ARETE=[[-12,1.5],[4,5],[24,9],[52,13],[90,15],[150,18]],LARG=[[-12,5],[4,11],[13,16],[30,24],[52,34],[72,42],[88,47],[112,55],[150,57]];
const lin=(L,x)=>{if(x<=L[0][0])return L[0][1];let i=1;while(i<L.length-1&&L[i][0]<x)i++;const a=L[i-1],b=L[i];return lp(a[1],b[1],cl((x-a[0])/(b[0]-a[0])))};
const larg=(x,y)=>{const h=lin(HAUT,x),m=lp(h,lin(LEV,x),.62);return lp(lin(ARETE,x),lin(LARG,x),Math.pow(cl((y-h)/(m-h)),.72))};
/* une tranche du corps vue de face : pages en éventail autour de l'échine, arête de lune en haut */
const tranche=()=>LB.cacheLayer(120,150,c=>{c.translate(60,75);const r=rn(77),E=(k,o)=>{const p=new Path2D();p.ellipse(0,o||0,56*k,70*k,0,0,TAU);return p};c.fillStyle=T('encre',.05);c.fill(E(1));
  for(let i=0;i<34;i++){const a=i/34*TAU+r()*.08,ca=Math.cos(a),sa=Math.sin(a),v=lp(.62,.16,cl((sa+1)/2))+(r()-.5)*.12,w=.12+r()*.05,R1=.985-r()*.05;poly(c,[[Math.cos(a-w)*56*.6,Math.sin(a-w)*70*.6],[Math.cos(a-w)*56*R1,Math.sin(a-w)*70*R1],[Math.cos(a+w*.8)*56*R1*.985,Math.sin(a+w*.8)*70*R1*.985],[Math.cos(a+w)*56*.6,Math.sin(a+w)*70*.6]],T('peau',v));brise(c,[[ca*33,sa*42],[ca*55*R1,sa*69*R1]],T('peau',Math.max(0,v-.26)),1.2)}
  c.lineCap='round';for(const [w,col,a0,a1] of [[3.2,T('peau',.1),0,Math.PI],[2.4,T('os',.96),Math.PI*1.12,Math.PI*1.88],[1.6,T('peau',.62),Math.PI*.12,Math.PI*.5]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(0,0,54.4,68.4,0,a0,a1);c.stroke()}},{k:1.6});
const init=()=>Q||(Q={tr:tranche()});
/* angles : 0 vers la gauche, PI vers la droite ; la tête mène, la queue suit */
const angle=(p,d,u)=>{const f=ez(cl((p-TOUR_T.retard*u)/(1-TOUR_T.retard)));return Math.PI*(d>0?f:1-f)};
/* le flanc, tel qu'il est peint de profil, sur une feuille à part */
function flanc(o){const k=Math.min(LB.dpr*1.1,1.6);if(buf&&buf._k===k&&buf._n<1&&Math.abs(o.t-buf._t)<.05){buf._n++;return buf}if(!buf||buf._k!==k){buf=document.createElement('canvas');buf.width=(SL+44)*k;buf.height=250*k;buf._k=k}buf._t=o.t;buf._n=0;const x=buf.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,buf.width,buf.height);x.setTransform(k,0,0,k,24*k,140*k);shark(x,SL*.45,0,Object.assign({},o,{a:0,part:'flanc'}));return buf}
const PLQ=[[[[-12,-1],[4,-14],[24,-28],[34,-11],[10,3]],.66],[[[24,-28],[52,-42],[64,-20],[34,-11]],.84],[[[52,-42],[90,-55],[98,-30],[64,-20]],.64],[[[90,-55],[140,-66],[140,-38],[98,-30]],.74],[[[-12,-1],[10,3],[34,-11],[64,-20],[60,5],[42,18],[13,8]],.52],[[[64,-20],[98,-30],[106,-2],[60,5]],.44],[[[98,-30],[140,-38],[132,12],[106,-2]],.5],[[[60,5],[106,-2],[132,12],[112,52],[88,30],[42,18]],.36]];
const FEL=[[[30,-22],[42,-14],[38,-6],[50,2]],[[84,-48],[92,-32],[86,-18],[98,-8],[94,4]],[[112,-52],[118,-40],[114,-30]]];
const MAC=[[8,-8],[-28,-3],[-64,-9],[-82,-6],[-77,6],[-54,18],[-18,27],[20,25],[24,2]],MF=[[[3,2,5,4],.72],[[2,1,6,5],.56],[[1,0,8,6],.4],[[8,7,6],.24]];
function draw(c,S,t){init();const {p,d}=S.tour,bl=W_.bl||{},A=W_.adv||0,dk=-.13*A,m=Math.sin(Math.PI*cl(p)),s0=S.sc||SC(),th=u=>angle(p,d,u);
  const jaw=Math.max(S.jaw||0,lp(S.jaw||0,TOUR_T.gueule,Math.pow(m,.8))),o={t,jaw,bite:S.bite,gash:S.gash,adv:A,eyesK:S.eyesK,tear:0,finEye:S.finEye,lan:(1-cl((S.X-SL*.45*s0-330)/250))*(1-S01(d>0?p:1-p,0,.25))};
  /* la courbe du corps, vue de dessus */
  const xs=[],zs=[],U=i=>i/N;{let x=0,z=0;xs.push(0);zs.push(0);for(let i=1;i<=N;i++){const a=th(U(i-.5));x+=Math.cos(a)*SL/N;z-=Math.sin(a)*SL/N;xs.push(x);zs.push(z)}const j=.45*N,i0=j|0,k=j-i0,x0=lp(xs[i0],xs[i0+1],k),z0=lp(zs[i0],zs[i0+1],k);for(let i=0;i<=N;i++){xs[i]-=x0;zs[i]-=z0}}
  const at=(L,u)=>{const j=cl(u)*N,i=Math.min(N-1,j|0);return lp(L[i],L[i+1],j-i)},px=u=>at(xs,u)*K(at(zs,u)),K=z=>1+z/TOUR_T.persp,py=(u,y)=>{const z=at(zs,u);return y*K(z)+z*TOUR_T.plonge},yAt=u=>spine(u,t);
  c.save();c.translate(S.X,S.Y);c.scale(s0,s0);c.rotate((S.a||0)*Math.cos(th(.45)));
  const im=flanc(o),ik=im._k,g0=c.globalAlpha;
  const part=(u,q)=>{const a=th(u),C=Math.cos(a),k=K(at(zs,u)),e=Math.abs(C)<.1?(C<0?-.1:.1):C;c.save();c.translate(px(u),py(u,0));c.transform(e*k,0,0,k,0,0);c.translate(-u*SL,0);shark(c,SL*.45,0,Object.assign({},o,{a:0,part:q}));c.restore()};
  const nag=cote=>{const u=.33,a=th(u),C=Math.cos(a),s=Math.sin(a),pres=cote*C>0,k=K(at(zs,u))*lp(.82,1,(1+cote*C)/2);let e=C+cote*s*.95;if(Math.abs(e)<.14)e=e<0?-.14:.14;const Z=cote>0&&bl.nag?BLW.nag(pres?0:1):pres?GB4.Q.n:GB4.Q.nf;c.save();c.translate(px(u)+cote*30*s*k,py(u,yAt(u)+hw(u)*.46));c.scale(e*k,k);c.rotate(.5+.22*s+Math.sin(t*1.3)*.12-.3*m*Math.sin(p*9));c.drawImage(Z,-14,-34,130,120);c.restore()};
  const Cn=Math.cos(th(.33)),pr=Cn>=0?1:-1;
  part(.95,'queue');nag(-pr);aileron();part(.77,'petites');
  /* le corps, de la queue vers la tête : la tranche, puis le flanc qu'on voit encore */
  const bande=(xa,xb,off,k,dy)=>{const e=(xb[0]-xa[0])/(xb[1]-xa[1]);if(Math.abs(e)<.02)return;const X=(xa[1]+24)*ik,w=Math.min(im.width-X,(xb[1]-xa[1]+.9)*ik);c.save();c.transform(e,0,0,k,xa[0]+off,dy);c.drawImage(im,X,0,w,im.height,0,-140,w/ik,250);c.restore()};
  const M=24;
  for(let i=M;i>0;i--){const ub=lp(.27,1,i/M),ua=lp(.27,1,(i-1)/M),um=(ua+ub)/2,a=th(um),C=Math.cos(a),s=Math.sin(a),z=at(zs,um),k=K(z),h=hw(um),w=h*.7,cote=C>=0?1:-1,ouv=bl.dos&&um>.48&&um<.71;
    if(um<.96&&s>.16){const y=yAt(um)*k+z*TOUR_T.plonge,ht=(ouv?.34:1)*h*k,bs=h*.84*k,rx=w*s*k;c.save();c.translate(px(um),y);{const H1=(h+h*.84)*k*75/70,y0=-h*k*75/70,f=Math.max(0,(-ht-y0)/H1),W0=Q.tr.width,H0=Q.tr.height;if(ouv)c.drawImage(Q.tr,0,H0*f,W0,H0*(1-f),-rx*60/56,y0+H1*f,rx*2*60/56,H1*(1-f));else c.drawImage(Q.tr,-rx*60/56,y0,rx*2*60/56,H1)}
      if(ouv){c.fillStyle=T('encre',.04);c.beginPath();c.ellipse(0,-ht,rx*.92,4,0,0,TAU);c.fill();if(A>0){c.fillStyle='rgba(200,238,236,'+.5*A+')';c.beginPath();c.ellipse(0,-ht,rx*.6,2.4,0,0,TAU);c.fill()}if(i%2)for(const q of [-1,1])BLW.cote(c,[[q*rx*.8,-ht+4],[q*rx*1.04,-h*k*.8],[q*rx*.66,-h*k*1.14]],2.6,0,T('os',.9),0)}
      c.restore()}
    bande([px(ua),ua*SL],[px(ub),ub*SL],cote*w*.62*s*k,k,z*TOUR_T.plonge)}
  if(Math.abs(Cn)<.72)nag(pr);tete();if(Math.abs(Cn)>=.72)nag(pr);
  if(bl.dos||bl.mus){const C=Math.cos(th(.5)),q=S01(Math.abs(C),.55,.4);if(q>0){c.save();c.globalAlpha=g0*q;c.translate(px(.5),py(.5,0));c.scale(C,1);c.translate(-.5*SL,0);BLW.suinte(c,t,Object.assign({},bl,{mus:0,nag:0,queue:0}),A,yAt,g0*q);c.restore()}}
  /* des feuillets arrachés suivent la queue */
  for(let i=0;i<9;i++){const e=p-.3-i*.035;if(e<0||p>=1)continue;const a=d*(-1)*(.4+i*.16),R=60+e*230,q=at(xs,.95);c.save();c.globalAlpha=g0*(1-S01(e,.35,.4));leaf(c,q+Math.cos(a)*R*(d>0?1:-1)*.7,py(.9,-30)+Math.sin(i*2.3)*46+e*40-20,e*9+i,.8+.3*(i%3)/2,PAPER[i%4],i%2);c.restore()}
  c.restore();
  /* l'aileron : la plume de flanc s'amincit, son rachis passe devant */
  function aileron(){const u=.36,a=th(u+.05),C=Math.cos(a),s=Math.sin(a),creux=6+34*Math.max(0,C*Math.cos(th(.62))),k=K(at(zs,u)),L=104*(1+.24*A),H=122*(1+.24*A),pen=.2*d*m;c.save();c.translate(px(u)-.03*SL*C,py(u,yAt(u)-hw(u)+6));c.transform(k,0,-pen*k,k,0,0);c.beginPath();c.rect(-300,-300,600,300+creux);c.clip();
    if(s>.45){const q=S01(s,.45,.3),hh=H*(bl.fin?.6:.99),w=9*s,tx=L*(bl.fin?.2:.5)*C,b=L*.05*C;c.globalAlpha=g0;const G=[[b-w,16],[b-w*.95,-hh*.3],[lp(b,tx,.55)-w*.6,-hh*.7],[tx-1.6,-hh],[tx+1.6,-hh],[lp(b,tx,.55)+w*.6,-hh*.7],[b+w*.95,-hh*.3],[b+w,16]];poly(c,G,T('encre',.14));for(let i=0;i<13;i++){const f=i/13,y=-hh*(.06+.86*f),X=lp(b,tx,Math.pow(f,1.5)),W1=w*(1-f*.72)*1.3;poly(c,[[X,y],[X-W1,y+9],[X-W1*.7,y+15],[X,y+8]],T('encre',.34+.05*(i%3)));poly(c,[[X,y],[X+W1,y+9],[X+W1*.7,y+15],[X,y+8]],T('encre',.2+.05*(i%2)))}
      const R=[[b,14],[lp(b,tx,.18),-hh*.4],[lp(b,tx,.55),-hh*.74],[tx,-hh]];ligne(c,R,T('encre',.02),6*s);ligne(c,R,T('os',.55),4*s);ligne(c,R.map(z=>[z[0]-.7,z[1]]),T('os',1),1.8*s);if(bl.fin)poly(c,[[tx-4,-hh+5],[tx-3,-hh-4],[tx-.4,-hh],[tx+1.6,-hh-6],[tx+4,-hh+5]],T('os',1))}
    if(Math.abs(C)>.06){c.scale(C,1);if(bl.fin)BLW.fin(c,L,H,{deep:40,eye:Math.abs(C)>.35?1:0});else vane(c,L,H,{deep:40,eye:Math.abs(C)>.35?1:0})}c.restore()}
  /* la tête : les mêmes plaques, de profil ou de face */
  function tete(){const a=th(.1),C=Math.cos(a),s=Math.sin(a),pr=C>=0?1:-1,xj=at(xs,PV/SL),zj=at(zs,PV/SL),yj=yAt(.12)*1,ab=Math.abs(C);
    const P=(x,y,q,l)=>{const dx=x-PV,z=zj-dx*s,k=K(z);return[xj*K(zj)+(dx*C+q*(l==null?larg(x,y):l)*s)*k,(y+yj)*k+z*TOUR_T.plonge]},kf=K(zj+100*s);
    const bM=bl.mus?BLW.bordM:null,haut=x=>bM&&x<80&&x>3?Math.max(lin(HAUT,x),lin(bM,x)):lin(HAUT,x),HX=[-12,-4,4,11,19,24,27,34,45,52,63,70,80,90,108,126,140],pli=(x,y)=>[x,Math.max(y,haut(x))];
    const sub=L=>{const R=[];L.forEach((q,i)=>{const n=L[(i+1)%L.length];R.push(pli(...q));if(Math.abs(q[1]-lin(HAUT,q[0]))<1.6&&Math.abs(n[1]-lin(HAUT,n[0]))<1.6)for(const x of HX)if(x>q[0]+1&&x<n[0]-1)R.push([x,haut(x)])});return R};
    const lum=q=>q*s<0?.07:-.05*s;   /* de face, la lune prend la joue gauche */
    const jo=jaw*.62,HGx=88,HGy=yAt(.2)-yAt(.12)+28,ca=Math.cos(jo),sa=Math.sin(jo),ML=x=>lin([[-82,8],[-64,19],[-28,31],[8,40],[24,42]],x),J=(i,q,f)=>{const [x,y]=typeof i==='number'?MAC[i]:i;return P(HGx+x*ca+y*sa,HGy-x*sa+y*ca,q,ML(x)*(f||(y>10?.8:1)))};
    /* gorge */
    const lev=[];for(let i=0;i<=12;i++)lev.push(lp(-9,96,i/12));const LV=q=>lev.map(x=>P(x,lin(LEV,x),q));
    {const G=[...LV(-pr).reverse(),...LV(pr),J(0,pr),J(1,pr),J(2,pr),J(3,pr),J(3,-pr),J(2,-pr),J(1,-pr),J(0,-pr)];c.fillStyle=T('encre',.01);c.fill(forme(G));c.save();c.clip(forme(G));const g=P(84,HGy+4+9*jaw,0,0),R=(30*jaw+9)*kf;for(let k=0;k<4;k++){const q=R*(1.3-k*.27);c.strokeStyle=T('encre',.3+.13*k,.9);c.lineWidth=3.2-k*.4;c.beginPath();c.ellipse(g[0],g[1]+k*2,q*lp(.6,1.15,s),q,0,Math.PI*.55*(1-s),lp(1.5*Math.PI,TAU,s));c.stroke()}
      if(A>0){c.fillStyle='rgba(150,206,226,'+.34*A*s+')';c.beginPath();c.ellipse(g[0],g[1]+6,R*.5,R*.42,0,0,TAU);c.fill()}c.fillStyle='#7cb8d0';c.beginPath();c.ellipse(g[0],g[1]+6,R*.17+1,R*.22+1,0,0,TAU);c.fill();c.fillStyle='#eaf8f2';c.beginPath();c.ellipse(g[0],g[1]+6,R*.09+.6,R*.13+.6,0,0,TAU);c.fill();
      /* langue de pages, muscles de la joue */
      for(const q of [-1,1])for(let k=0;k<3;k++)ligne(c,[P(92-k*7,lin(LEV,88)-2,q),P(90-k*7,HGy+8,q,40),J([4-k*9,-6],q)],T('encre',.26+.08*k),3.4-k*.7);c.restore()}
    const facette=(q,L,v,w)=>{const Z=L.map(z=>z.length===2&&typeof z[0]==='number'?P(z[0],z[1],q):z),mi=Z.reduce((r,z)=>[r[0]+z[0]/Z.length,r[1]+z[1]/Z.length],[0,0]),n=Z.length;poly(c,Z,T('peau',v));poly(c,[Z[0],Z[1],mi],T('peau',v+.16));if(n>3)poly(c,[Z[1],Z[2],mi],T('peau',v+.07));poly(c,[Z[n-1],Z[n-2],mi],T('peau',v-.12));brise(c,[...Z,Z[0]],T('peau',.04,.9),1.8);brise(c,Z.slice(0,w?Math.max(2,Z.length-2):3).map(z=>[z[0]+.5,z[1]+1.5]),T('os',1,.8),1.2)};
    const machoire=(q,loin)=>{const D=lum(q)+dk+(loin?-.16*ab:0);for(let k=0;k<8;k++){const u=k/8+.06,x=lp(-79,-6,u),y=u<.25?-8:lp(-9,-3,cl((u-.25)*1.3)),l=(12+((k*7)%8))*(k%2?1-S01(s,.5,.34):1),b=J([x,y+2],q),e=J([x+1,y+2-l],q);if(l>1.5)GB4.dent(c,b[0],b[1],e[0]-b[0],e[1]-b[1],3.7*kf,D+.02*(k%2))}
      for(const [I,v] of MF)facetteJ(I.map(i=>J(i,q)),v+D);ligne(c,[0,1,2,3].map(i=>J(i,q)),T('encre',.02),5);ligne(c,[0,1,2,3].map(i=>{const z=J(i,q);return[z[0],z[1]+2.2]}),T('os',.82+D,.85),1.2);if(!loin&&o.lan>.02){const g=c.globalAlpha;c.globalAlpha=g*o.lan;brise(c,[4,5,6].map(i=>J(i,q)),'#ffc27a',2.4);c.globalAlpha=g}};
    const facetteJ=(Z,v)=>{poly(c,Z,T('peau',v));poly(c,[Z[0],Z[1],[(Z[0][0]+Z[2][0])/2,(Z[0][1]+Z[2][1])/2]],T('peau',v+.14));brise(c,[...Z,Z[0]],T('peau',.04,.8),1.5)};
    const joue=(q,loin)=>{const D=lum(q)+dk*1.2+(loin?-.1*ab:0);for(const [L,v] of PLQ)facette(q,sub(L),v+D,L===PLQ[3][0]||L===PLQ[6][0]);for(const F of FEL){if(bM&&F===FEL[0])continue;const Z=F.map(z=>P(z[0],z[1],q));brise(c,Z,T('encre',.02),2.2);brise(c,Z.map(z=>[z[0]+1.1,z[1]+1]),T('os',.9,.6),.8)}};
    const crocs=q=>{ligne(c,LV(q).map(z=>[z[0],z[1]+.5]),T('encre',.02),6.4*kf);for(let k=0;k<11;k++){const x=lp(-4,86,k/11+.045),y=lin(LEV,x),l=(11+12*Math.sin(Math.PI*(k/11*.8+.12))+((k*5)%3)*2)*(k%2?1-S01(s,.5,.34):1+.15*s)*(bl.mus&&(k===2||k===3||k===6)?.3:1),b=P(x,y+1,q),e=P(x+1.5+k*.3,y+1+l,q,larg(x,y)*.97);if(l>1.5)GB4.dent(c,b[0],b[1],e[0]-b[0],e[1]-b[1],lp(3.9,4.8,s)*kf,lum(q)+.02*(k%3))}ligne(c,LV(q).map(z=>[z[0],z[1]-2.6]),T('os',.9,.8),1.3)};
    const loin=-pr;machoire(loin,1);joue(loin,1);crocs(loin);machoire(pr,0);
    /* menton, entre les deux branches */
    if(s>.15){const Z=[J(3,-1),J(3,1),J(4,1),J(5,1),J(5,-1),J(4,-1)];poly(c,[Z[0],Z[1],Z[2],Z[5]],T('peau',.72+dk));poly(c,[Z[5],Z[2],Z[3],Z[4]],T('peau',.46+dk));brise(c,[...Z,Z[0]],T('peau',.04,.8),1.6);brise(c,[Z[0],Z[1]],T('os',1),1.4);for(const x of [-.4,.4]){const b=J([-82,-6],x),e=J([-81,-19],x);GB4.dent(c,b[0],b[1],e[0]-b[0],e[1]-b[1],3.8*kf,dk)}}
    /* crête de glace, puis le dessus du museau entre les deux arêtes */
    if(A>0)for(const x of [136,118,100,84])if(!(bM&&x<76)){const z=P(x,haut(x)+5,0,0);cristal(c,z[0],z[1],(.34+(x%5)*.05)*C+(x%3-1)*.14*s,(24+(x%7)*3)*kf*A,5.6*kf,.06)}
    for(let i=HX.length-1;i>0;i--){const x1=HX[i],x0=HX[i-1],Z=[P(x0,haut(x0),-1),P(x1,haut(x1),-1),P(x1,haut(x1),1),P(x0,haut(x0),1)],pl=bM&&x0>=4&&x1<=80;poly(c,Z,pl?T('encre',i%2?.1:.2):T('peau',lp(.72,.9,i%2)+dk));if(!pl)poly(c,[Z[0],Z[1],Z[2]],T('peau',lp(.84,.98,i%2)+dk));else{const mi=[(Z[0][0]+Z[2][0])/2,(Z[0][1]+Z[2][1])/2+3*s];poly(c,[Z[0],Z[1],mi],T('peau',i%2?.34:.2));poly(c,[Z[2],Z[3],mi],T('peau',i%2?.12:.26));if(i%2)brise(c,[Z[1],mi,Z[2]],T('os',.55,.8),1)}if(pl)for(const q of [0,3])brise(c,[Z[q],Z[q?2:1]],T('os',1),1.8)}
    joue(pr,0);for(const q of [loin,pr])brise(c,HX.filter(x=>!bM||x>=80).map(x=>P(x,haut(x),q)),T('os',1,.95),1.4);
    /* bout du museau */
    {const Z=[P(-12,-1,-1),P(-12,-1,1),P(-8,5,1),P(-8,5,-1)];poly(c,Z,T('peau',.8+dk));brise(c,[Z[0],Z[1]],T('os',1),1.4);if(s>.3)for(const q of [-1,1]){const z=P(9,-5,q);c.fillStyle=T('encre',.02);c.beginPath();c.ellipse(z[0],z[1],2.6*s*kf,1.9*kf,q*.5,0,TAU);c.fill()}}
    /* yeux : chaque joue a les siens */
    for(const q of [loin,pr]){const vis=q===pr?ab*.85+s*.6:s*.6-ab*.85;if(vis<.08)continue;const vx=Math.min(1,vis);
      {const z=P(44,-13,q);c.save();c.translate(z[0],z[1]);c.scale(vx*(q*C>=0&&ab>.2?pr:q*-1),1);c.scale(kf,kf);c.fillStyle='#020612';c.beginPath();c.ellipse(0,0,12.6,9.8,-.2,0,TAU);c.fill();c.strokeStyle=T('os',.95,.9);c.lineWidth=1.5;c.beginPath();c.ellipse(0,0,12.4,9.6,-.2,Math.PI*1.05,Math.PI*1.9);c.stroke();c.fillStyle='#f4fcf2';c.beginPath();c.arc(-1,0,2,0,TAU);c.fill();c.restore()}
      (A>0?BOSS_T.shark.eyes.concat(EYES3.slice(0,Math.round(EYES3.length*A))):BOSS_T.shark.eyes).forEach(([u,dy,r0],i)=>{const x=u*SL,h=lin(HAUT,x);if(bl.mus&&BLW.creve(x,dy))return;const z=P(x,Math.max(dy,h+5),q);c.save();c.translate(z[0],z[1]);c.scale(vx*pr,1);oeil4(c,0,0,r0*.86*(1+.3*A)*kf,-.5+i*.23,(.8+.2*A)*(S.eyesK==null?1:S.eyesK));c.restore()})}
    /* de profil, la peinture du flanc revient par-dessus */
    const al=S01(ab,.86,.07);if(al>0){c.save();c.globalAlpha=g0*al;for(let i=0;i<16;i++){const xa=lp(-20,152,i/16),xb=lp(-20,152,(i+1)/16),y=lin(HAUT,xa)*.3,R=x=>{const f=S01(x,92,56),u=Math.max(0,x/SL),z=at(zs,u),zh=zj-(x-PV)*s,a2=th(u);return[lp(P(x,y,pr)[0],px(u)+pr*hw(u)*.434*Math.sin(a2)*K(z),f),lp(K(zh),K(z),f),lp(zh,z,f)*TOUR_T.plonge]},A1=R(xa),B1=R(xb);bande([A1[0],xa],[B1[0],xb],0,A1[1],A1[2])}c.restore()}
    crocs(pr)}
}
return{draw,init,angle}})();
/* où en est le demi-tour : lu dans les clés du requin, sans y toucher */
{const s0=sampleS;sampleS=function(keys,t,T){const S=s0(keys,t,T);W_.fouet=0;if(TOUR0_)return S;for(let i=1;i<keys.length;i++){const a=keys[i-1],b=keys[i],e=t-b[0];if(a[1].fl*b[1].fl>=0||b[4])continue;if(t>a[0]&&t<b[0]){S.tour={p:(t-a[0])/(b[0]-a[0]),d:a[1].fl>0?1:-1}}else if(e>=0&&e<.7){const [q,m,w]=TOUR_T.fouet;W_.fouet=q*Math.exp(-e*m)*Math.sin(e*w)}}return S}}
{const d0=drawShark;drawShark=function(c,S,T,al){if(!S||S.hide||!S.tour)return d0(c,S,T,al);W_.S=S;c.save();if(al!=null)c.globalAlpha=al;clipS(c,S);TR.draw(c,S,T);c.restore()}}
/* de près : à vitesse du jeu, puis lentement ; intact, blessé, puis lune avalée */
const PLAN_TOUR=(()=>{const V=[[0,[]],[0,['mus','nag']],[1,['mus','nag','dos','fin']]],D=9.4,k=(t,fl)=>[t,{X:480,Y:212,a:0,jaw:.35,bite:0,gash:-1,tear:0,eyesK:1,fl},1,{}],KEYS=[k(0,1),k(.7,1),k(1.38,-1),k(2,-1),k(2.68,1),k(3.4,1),k(5.9,-1),k(6.4,-1),k(8.9,1),k(D,1)];
 return{id:'tour',g:'Demi-tour',label:'De près',note:'',segs:()=>[{w:'void',beats:[],len:D*V.length,draw:(c,t,T)=>{const i=Math.min(V.length-1,t/D|0),[av,L]=V[i];W_.adv=av;W_.moon=1-av;W_.dark=.2*av;const b={};for(const q of L)b[q]=1;W_.bl=b;const S=sampleS(KEYS,t-i*D,T);S.sc=1.28;c.save();voidBack(c,T);put(c,ISLEL);chains(c,T);snow(c,T,.35);drawShark(c,S,T);c.restore();voidFront(c,T);LB.da.vign(c,.45)}}]}})();
