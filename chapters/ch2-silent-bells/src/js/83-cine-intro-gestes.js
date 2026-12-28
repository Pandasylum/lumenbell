/* ================= Intro : ce qui arrive dans chaque plan =================
   Planche validée par Kevin (docs/planches/c2-intro.html ; décision docs/decisions/2026-12-23-c2-intro-outro.md). Les décors sont dans 83-cine-plans-intro.js ; ici, les gestes, glissés entre leurs calques.
   1 : un pêcheur tire sa barque, la brume avale le Phare. 2 : la lune se voile, le Phare devient noir, les oiseaux fuient. 3 : la mer monte et reprend la rame.
   4 : une lumière traverse le beffroi derrière les piles. 5 : le Veilleur arrive, plante son bâton, le vent se lève. Temps en secondes depuis le début du plan. */
(()=>{const {TAU,cl,lp,lg,rect,mix,puff}=DK,Q=CDA,{seg,ez,alea,piste,envol}=Q,I=Q.PLANS.intro,{LI2,BO,BOC,LB_,LD,S4,HYD}=Q.KI;
  /* dev : dessins glissés avant un calque du décor, ap : après (« fin » : par-dessus tout) */
  const V=(i,dev,ap)=>{const f=I[i].f;I[i].f=(c,t,G)=>{const g=Object.create(G);g.L=(id,a,dx,dy)=>{if(dev[id])dev[id](c,t,G);G.L(id,a,dx,dy);if(ap[id])ap[id](c,t,G)};f(c,t,g);if(ap.fin)ap.fin(c,t,G)}};
  /* embruns : gouttes qui montent et retombent, souffle de brume ; ni pointe, ni nappe */
  const embruns=(c,x,y,u,h,w,seed)=>{if(u<=0||u>=1)return;const o=c.globalAlpha;for(let i=0;i<5;i++){const k=.6+.5*alea(i,seed),s=w*(.4+u*.9)*k;c.globalAlpha=o*.3*Math.sin(Math.PI*Math.min(1,u*1.25+.12))*(1-u);c.drawImage(puff('214,250,240'),x+(alea(i,seed+1)-.5)*w*.8-s/2,y-h*.75*Math.sin(Math.PI*Math.min(1,u*.9))*k-s*.35,s,s*.8)}
    for(let i=0;i<64;i++){const d=.10*alea(i,seed+6),v=u*1.35-d;if(v<=0)continue;const a=(alea(i,seed+2)-.5)*1.5,q=.55+.6*alea(i,seed+3),X=x+Math.sin(a)*w*.95*v*q+(alea(i,seed+4)-.5)*w*.35,Y=y-h*q*(4*v*(1-v))*Math.cos(a*.7);if(Y>y+3)continue;c.globalAlpha=o*(1-u*.55)*(.5+.5*alea(i,seed+5));c.fillStyle=i%3?'#dff8ee':'#9fdccd';const s=(1+2.1*alea(i,seed+7)**2)*(1-.35*u);c.beginPath();c.ellipse(X,Y,s*.75,s*(1+.8*Math.abs(1-2*v)),Math.sin(a)*.6,0,TAU);c.fill()}c.globalAlpha=o};
  /* ---------- 1 : le pêcheur ---------- */
  const TIR=piste([[0,54],[.45,54],[1.05,33],[1.35,31],[1.75,31],[2.4,11],[2.7,9],[3.0,9],[3.5,0]]),EFF=t=>Math.max(...[[.35,1.15],[1.65,2.5],[2.9,3.55]].map(([a,b])=>ez((t-a)/.25)*(1-ez((t-b)/.3))));
  const OS=['#081620','#17313c','#3f6b70','#bfe9dc'];
  function pecheur(c,t){const s=TIR(t),e=EFF(t),bx=586+s*.93,by=502+s*.39,bow=[bx-68,by-41],tourne=ez((t-3.95)/.5),x=lp(bow[0]-49-9*e,486,tourne),y=lp(by-7,493,tourne),d=lp(-1,1,tourne),av=.42*e+.16*(1-tourne),k=1.06;
    /* sillon de la quille, corde */
    c.save();c.lineCap='round';c.strokeStyle='rgba(4,14,20,.5)';c.lineWidth=7;c.beginPath();c.moveTo(646,532);c.quadraticCurveTo(620,524,bx+34,by+14);c.stroke();c.strokeStyle='rgba('+LI2+',.24)';c.lineWidth=1.2;c.beginPath();c.moveTo(648,528);c.quadraticCurveTo(622,520,bx+36,by+10);c.stroke();
    Q.barque(c,bx,by,1.18,.24+.022*e*Math.sin(t*31),BOC.map((h,i)=>mix(h,BO[i],.35)),LI2,1);
    c.translate(x,y);c.fillStyle='rgba(2,8,14,.5)';c.beginPath();c.ellipse(-6,1,20,3.4,0,0,TAU);c.fill();c.scale(k,k);const f=Math.abs(d)<.12?(d<0?-.12:.12):d;
    const hip=[f*-3+f*6*e,-31+3*e],nk=[hip[0]+f*Math.sin(av)*23,hip[1]-Math.cos(av)*23],pas=(Math.min(54,54-s))/9.2;
    const jambe=(ph,loin)=>{const q=Math.sin(pas*1.55+ph),fx=hip[0]+f*(e>.05||t<3.5?-7+9*q:loin?-5:5),fy=e>.02?-Math.max(0,Math.cos(pas*1.55+ph))*3*e:0,dx=fx-hip[0],dy=fy-hip[1],l=Math.min(31.5,Math.hypot(dx,dy)),a=Math.atan2(dy,dx),b=Math.acos(Math.min(1,l/32)),kx=hip[0]+Math.cos(a-b*f)*16,ky=hip[1]+Math.sin(a-b*f)*16;
      c.strokeStyle=loin?OS[0]:OS[1];c.lineWidth=7;c.lineJoin='round';c.beginPath();c.moveTo(hip[0],hip[1]);c.lineTo(kx,ky);c.lineTo(fx,fy-3);c.stroke();c.fillStyle=OS[0];c.beginPath();c.moveTo(fx-4*f,fy-8);c.lineTo(fx+3*f,fy-8);c.lineTo(fx+8*f,fy-1.5);c.lineTo(fx+8*f,fy+.6);c.lineTo(fx-4.4*f,fy+.6);c.closePath();c.fill();if(!loin){c.strokeStyle='rgba('+LI2+',.5)';c.lineWidth=1;c.beginPath();c.moveTo(kx+3.4,ky);c.lineTo(fx+3.6,fy-6);c.stroke()}};
    const co=1-tourne,ep=[nk[0]+f*-.5,nk[1]+3],bras=(hx,hy,col,cw)=>{const dx=hx-ep[0],dy=hy-ep[1],l=Math.min(21.5,Math.hypot(dx,dy)),a=Math.atan2(dy,dx),b=Math.acos(l/22)*cw,ex=ep[0]+Math.cos(a+b)*11,ey=ep[1]+Math.sin(a+b)*11,wx=ep[0]+Math.cos(a)*l,wy=ep[1]+Math.sin(a)*l;c.strokeStyle=col;c.lineWidth=5.6;c.lineJoin='round';c.beginPath();c.moveTo(ep[0],ep[1]);c.lineTo(ex,ey);c.lineTo(wx,wy);c.stroke();c.fillStyle='#8a6a52';c.beginPath();c.arc(wx,wy,2.5,0,TAU);c.fill();return[wx,wy]};
    jambe(Math.PI,1);const viz=ez((t-4.55)/.45),hB=[lp(ep[0]+f*12,ep[0]+f*3,tourne),lp(ep[1]+7,ep[1]+20,tourne)];bras(hB[0],hB[1],OS[0],f);
    /* la corde passe sur l'épaule, tendue quand il tire ; puis elle tombe */
    {const B0=[(bow[0]-x)/k,(bow[1]-y)/k],mou=lp(13,1.5,e),A=[lp(ep[0]-f*1,B0[0]-26,tourne),lp(ep[1]-2.5,3,tourne)],P2=[lp(ep[0]+f*13,A[0]-30,tourne),lp(ep[1]+8,2,tourne)];for(const[co_,l]of[['#0c1a22',3],['rgba(206,200,160,.85)',1.3]]){c.strokeStyle=co_;c.lineWidth=l;c.beginPath();c.moveTo(B0[0],B0[1]);c.quadraticCurveTo((B0[0]+A[0])/2,Math.min(3,(B0[1]+A[1])/2+mou*(1+tourne)),A[0],A[1]);c.quadraticCurveTo(A[0]+f*5*co,A[1]-1,P2[0],P2[1]);c.stroke()}}
    jambe(0,0);
    /* ciré : dos rond, pan qui bat ; la lune est dans son dos, puis de face */
    const vt=Math.sin(t*3.1)*1.5+2*e;c.beginPath();c.moveTo(nk[0]-7,nk[1]+1);c.quadraticCurveTo(nk[0],nk[1]-3,nk[0]+7,nk[1]+1);c.quadraticCurveTo((nk[0]+hip[0])/2+9.4,(nk[1]+hip[1])/2,hip[0]+9+vt*.6,hip[1]+13);c.quadraticCurveTo(hip[0],hip[1]+16,hip[0]-9+vt*.4,hip[1]+13);c.quadraticCurveTo((nk[0]+hip[0])/2-9.4,(nk[1]+hip[1])/2,nk[0]-7,nk[1]+1);c.closePath();c.fillStyle=OS[1];c.fill();c.save();c.clip();c.fillStyle=OS[2];c.beginPath();c.moveTo(nk[0]+3,nk[1]-3);c.lineTo(nk[0]+14,nk[1]-3);c.lineTo(hip[0]+16,hip[1]+18);c.lineTo(hip[0]+4,hip[1]+18);c.fill();c.strokeStyle='rgba(4,12,18,.55)';c.lineWidth=1.4;c.beginPath();c.moveTo(nk[0]-1,nk[1]+4);c.quadraticCurveTo(hip[0]-1,hip[1]-6,hip[0]-1,hip[1]+16);c.moveTo(hip[0]-10,hip[1]-1);c.quadraticCurveTo(hip[0],hip[1]+2,hip[0]+10,hip[1]-1);c.stroke();c.restore();
    c.strokeStyle='rgba('+LI2+',.85)';c.lineWidth=1.2;c.beginPath();c.moveTo(nk[0]+6.6,nk[1]+1);c.quadraticCurveTo((nk[0]+hip[0])/2+9,(nk[1]+hip[1])/2,hip[0]+8.6+vt*.6,hip[1]+12);c.stroke();
    /* tête, chapeau de marin */
    const hx=nk[0]+f*(3+2*e),hy=nk[1]-6.5;c.save();c.translate(hx,hy);c.rotate(f*(.16*e+.04)-.05*tourne);c.fillStyle='#5d4538';c.beginPath();c.ellipse(f*1,1,5,5.6,0,0,TAU);c.fill();c.fillStyle='#c9b9a0';c.beginPath();c.ellipse(f*3.2,4.4,2.6,3,0,0,TAU);c.fill();c.fillStyle=OS[1];c.beginPath();c.moveTo(-f*9.4,3.4);c.quadraticCurveTo(-f*6,-2,-f*5.4,-3);c.quadraticCurveTo(-f*4,-9,f*.6,-9);c.quadraticCurveTo(f*5,-8.6,f*5.4,-3.4);c.lineTo(f*8.8,-1.6);c.quadraticCurveTo(0,-1,-f*9.4,3.4);c.closePath();c.fill();c.strokeStyle='rgba('+LI2+',.85)';c.lineWidth=1.1;c.beginPath();if(f>0){c.moveTo(1,-9);c.quadraticCurveTo(5,-8.6,5.4,-3.4);c.lineTo(8.8,-1.6)}else{c.moveTo(0,-9);c.quadraticCurveTo(4.4,-8.6,5.4,-3);c.quadraticCurveTo(6,-2,9.4,3.4)}c.stroke();c.restore();
    /* main proche : la corde, puis en visière */
    bras(lp(ep[0]+f*9,lp(ep[0]+f*4,hx+f*7,viz),tourne),lp(ep[1]+4,lp(ep[1]+20,hy-1,viz),tourne),OS[2],f);c.restore();
    for(const h of[.5,1.8,3.05]){const u=(t-h)/.8;if(u>0&&u<1){c.globalAlpha=.4*(1-u);c.drawImage(puff('150,176,170'),bx-60-20*u,by-8-12*u,70+50*u,22+14*u);c.globalAlpha=1}}}
  /* la nappe de brume : elle vient du large, avale le Phare, puis la grève */
  const nappe=(c,t,x0,y,n,w,h,a,seed,rgb)=>{const s=puff(rgb||'186,230,216');for(let z=0;z<3;z++)for(let i=0;i<n;i++){const X=x0+i*w*.42+z*37+12*Math.sin(t*.5+i*1.7),k=ez(i/1.6+.12);c.globalAlpha=a*k*(.8+.2*Math.sin(t*.7+i*2+seed));c.drawImage(s,X,y-h*(.5+.14*alea(i,seed))+5*Math.sin(t*.6+i*1.3),w,h*(.85+.4*alea(i,seed+1)))}c.globalAlpha=1};
  /* le banc a un front dessiné, comme les nuages du jeu : on le voit arriver */
  /* deux vrais nuages, bas sur la mer : ils frôlent la lune sans la couvrir ; c'est la brume, plus basse, qui avale le Phare */
  for(const[id,L]of[['banc1',[[846,356,330,46,101],[1150,352,360,58,105]]],['banc2',[[930,316,300,62,107],[1220,300,340,76,111]]]])I[0].L[id]={dep:.62,k:.8,b:[600,190,1480,440],f:c=>{for(const [x,y,w,h,g]of L)DK.banc(c,x,y,w,h,g,'#2f7480','#b4e6d4',1)}};
  V(0,{avant:(c,t,G)=>G.dep(1,()=>nappe(c,t,lp(1080,470,ez((t-1.6)/4.6)),478,9,300,120,.72,3))},{phare:(c,t,G)=>{const a=ez((t-.5)/1.2);G.L('banc2',.96*a,lp(330,-30,ez((t-.3)/4.9)));G.dep(.62,()=>nappe(c,t,lp(1000,560,ez((t-.6)/4.2)),318,8,270,150,.5,1,'186,230,216'));G.L('banc1',.96*a,lp(420,-10,ez((t-.6)/5)))},cote:(c,t,G)=>G.dep(1,()=>pecheur(c,t))});
  /* ---------- 2 : la lune se voile, le Phare devient noir ; la cloche fêlée au loin, les oiseaux fuient ---------- */
  const NU=t=>ez((t-2.3)/1.7);
  Object.assign(I[1].L,{nue:{z:1.36,dep:.4,k:.8,b:[330,60,1180,420],f:c=>{/* deux nuages épais : l'un passe au pied de la lune, l'autre frôle son bord */CDA.nuee(c,790,196,330,84,91,LB_);CDA.nuee(c,560,334,360,70,87,LB_);CDA.nuee(c,980,300,300,60,83,LB_)}},
    epaveN:{z:1.36,b:[631,250,861,510],f:(c,m,g)=>{const o=g('epave');c.drawImage(o.e,o.x,o.y,o.w,o.h);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(4,17,28,.76)';c.fillRect(620,240,250,280)}},
    phareN:{z:1.36,y0:40,b:[300,20,820,500],f:(c,m,g)=>{const o=g('phare');c.drawImage(o.e,o.x,o.y,o.w,o.h);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(4,17,28,.76)';c.fillRect(300,20,520,480)}},
    devantN:Object.assign({},I[1].L.devant,{f:(c,m,g)=>{const o=g('devant');c.drawImage(o.e,o.x,o.y,o.w,o.h);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(4,17,28,.6)';c.fillRect(-m-60,380,W+2*m+120,220)}})});
  /* la voile de l'épave claque */
  V(1,{},{ciel:(c,t,G)=>{const k=NU(t);G.L('nue',ez((t-.6)/1.4),lp(430,-20,ez((t-.8)/5.2)),0);if(k>0){/* la nuit tombe autour de la lune, qui reste entière et claire derrière le Phare noir */const g=c.createRadialGradient(LB_[0],LB_[1],LB_[2]*.98,LB_[0],LB_[1],LB_[2]*2.6);g.addColorStop(0,'rgba(4,18,31,0)');g.addColorStop(.05,'rgba(4,18,31,.14)');g.addColorStop(1,'rgba(4,18,31,.4)');c.save();c.globalAlpha=k;c.fillStyle=g;c.fillRect(-400,-100,1760,760);c.restore()}},
    phare:(c,t,G)=>{const k=NU(t);if(k>0)G.L('phareN',k);G.dep(1,()=>{envol(c,t,560,184,13,1.5,'#0a2431')})},
    devant:(c,t,G)=>{const k=NU(t);if(k>0)G.L('devantN',k);G.dep(1.12,()=>{embruns(c,330,482,(t-1.15)/1.7,92,130,3);embruns(c,436,488,(t-1.32)/1.5,54,90,5);embruns(c,812,484,(t-3.0)/1.6,70,110,7);embruns(c,322,484,(t-4.5)/1.8,112,150,9);embruns(c,448,490,(t-4.7)/1.5,58,96,11)});if(k>0){/* la lune garde son éclat */const g=c.createRadialGradient(LB_[0],LB_[1],LB_[2]*.98,LB_[0],LB_[1],LB_[2]*1.7);g.addColorStop(0,'rgba(4,18,31,.02)');g.addColorStop(1,'rgba(4,18,31,.22)');c.save();c.globalAlpha=k;c.fillStyle=g;c.fillRect(-400,-100,1760,760);c.restore()}}});
  /* ---------- 3 : la mer garde ce qu'elle prend : une lame monte, prend la rame et la remporte ---------- */
  const LAME=piste([[1.5,0],[2.3,34],[3.05,112],[3.4,122],[3.75,112],[4.7,30],[5.4,0]]),RX=piste([[3.0,0],[3.4,-6],[3.75,-2],[4.5,26],[5.3,58],[7,92]]),RY=piste([[3.0,0],[3.35,-5],[3.75,-12],[4.4,-62],[5.0,-108],[5.8,-126],[7,-138]]),RR=piste([[3.0,0],[3.4,.10],[3.8,.02],[4.5,-.32],[5.4,-.12],[6.2,-.30],[7,-.18]]),RS_=piste([[3.7,1],[4.6,.86],[5.6,.70],[7,.62]]);
  /* bord de l'eau, montée de a */
  const BORD=(x,a,tm)=>392-10*Math.sin((x+80)/1120*TAU*.98+.2)+a*(.62+.38*Math.exp(-(((x-610)/330)**2)))+Math.sin(x*.026+1)*4+Math.sin(x*.011-tm*.3)*4;
  V(2,{debris:(c,t,G)=>G.dep(1,()=>{const m=G.m,tm=G.tm,l=LAME(t);
      /* le sable garde la marque de la lame */
      const mo=t<3.4?l:122,al=t<1.5?0:t<4?1:1-.55*seg(t,4,3),y=(x,a)=>BORD(x,a,tm);
      if(t>1.5){c.fillStyle='rgba(6,32,44,'+.34*al+')';c.beginPath();c.moveTo(-m,372);for(let x=-m;x<=W+m;x+=16)c.lineTo(x,y(x,mo+6));c.lineTo(W+m,372);c.fill();
        /* la rame a laissé son sillon */
        const s=ez((t-3.8)/1);if(s>0){const N=16,Pt=v=>{const w=1-v;return[w*w*664+2*w*v*lp(664,690,s)+v*v*lp(664,716,s),w*w*496+2*w*v*lp(496,456,s)+v*v*lp(496,404,s)]},rive=(d,e)=>{c.beginPath();for(let k=0;k<2;k++)for(let q=0;q<=N;q++){const n=k?N-q:q,v=n/N,p=Pt(v),l=e*Math.pow(Math.sin(Math.PI*Math.min(1,.04+v*.96)),.6)*(1.1-.5*v)*(.6+.8*alea(n,k+61));c.lineTo(p[0]+d+(k?l:-l),p[1])}c.closePath();c.fill()};
          /* le sable creusé, ses bourrelets mous, des mottes poussées sur les bords : jamais un trait droit */c.fillStyle='rgba(4,18,26,'+.2*s+')';rive(0,6.5);c.fillStyle='rgba(4,18,26,'+.26*s+')';rive(-.4,3);c.fillStyle='rgba('+LI2+','+.2*s+')';c.beginPath();for(let q=0;q<22;q++){const v=alea(q,63),p=Pt(v),z=1+2.6*alea(q,64),X=p[0]+(alea(q,65)<.72?1:-1)*(4+3.5*alea(q,66));c.moveTo(X-z,p[1]);c.quadraticCurveTo(X,p[1]-z*.9,X+z,p[1])}c.fill()}
        if(l>.5){const g=lg(c,0,372,0,520,[[0,'rgba(58,146,150,.78)'],[1,'rgba(112,196,186,.5)']]);c.fillStyle=g;c.beginPath();c.moveTo(-m,372);for(let x=-m;x<=W+m;x+=12)c.lineTo(x,y(x,l));c.lineTo(W+m,372);c.fill();
          /* veines d'écume qui filent dans le sens de l'eau, dentelle au bord */
          c.strokeStyle='rgba(226,252,242,.5)';c.lineWidth=1.3;for(let i=0;i<34;i++){const x=-m+(i+.5)*(W+2*m)/34+18*Math.sin(i*2.1),v=(.2+.7*alea(i,4)),yy=lp(384,y(x,l),v),w=16+22*alea(i,5);if(yy<388)continue;c.globalAlpha=.3+.6*alea(i,6);c.beginPath();c.moveTo(x-w,yy);c.quadraticCurveTo(x-w*.3,yy-4-3*Math.sin(tm*2+i),x+w*.2,yy+1);c.quadraticCurveTo(x+w*.6,yy+4,x+w,yy);c.stroke()}c.globalAlpha=1;
          c.fillStyle='rgba(238,255,249,.95)';c.beginPath();for(let x=-m;x<=W+m;x+=7){const q=y(x,l)+1.5*Math.sin(x*.21+tm*2);x===-m?c.moveTo(x,q):c.lineTo(x,q)}for(let x=W+m;x>=-m;x-=7)c.lineTo(x,y(x,l)-3-4.5*Math.abs(Math.sin(x*.043+tm*.8))*(.5+.5*Math.sin(x*.013+2)));c.fill()}}})},
    {debris:(c,t,G)=>{const x=RX(t),yy=RY(t),r=RR(t)+.03*Math.sin(G.tm*2.4)*seg(t,3,.5),s=RS_(t),fl=ez((t-4.6)/.8);G.dep(1,()=>{c.save();c.translate(694+x,494+yy+2.5*Math.sin(G.tm*2.1)*ez((t-3)/.6));c.rotate(r);c.scale(s,s);c.translate(-694,-494);const o=Q.cuit('intro',2,'rame');
        if(fl>0){c.beginPath();c.rect(560,430,280,64+14*(1-fl)+2*Math.sin(G.tm*2));c.clip()}c.drawImage(o.e,o.x,o.y,o.w,o.h);c.restore();
        if(t>2.9){const k=ez((t-2.9)/.4);c.strokeStyle='rgba(236,255,248,'+.75*k+')';c.lineWidth=1.4;for(let i=0;i<3;i++){const X=694+x+(i-1)*34*s,Y=494+yy+(7-8*fl)*s+(1-i)*8*s*(1-fl),l=(20+4*Math.sin(G.tm*3+i))*s;c.beginPath();c.moveTo(X-l,Y-1.5*s);c.quadraticCurveTo(X,Y+4*s,X+l,Y-2.5*s);c.stroke()}}
        /* l'écume s'accroche aux débris pendant que la lame est là */
        const l=LAME(t);if(l>60){const k=ez((l-60)/40);c.fillStyle='rgba(236,255,248,'+.8*k+')';for(const[px,py,w,a]of[[214,452,84,-.13],[300,482,60,.2],[520,480,96,0],[786,470,56,.34]]){
          /* un ourlet d'écume d'une seule venue, seulement où l'eau est arrivée */
          const A=[],D=[];for(let i=0;i<=16;i++){const u=i/8-1,X=px+u*w*Math.cos(a),Y=py+u*w*Math.sin(a)+2*Math.sin(G.tm*2.2+i*.7+px),e=cl((BORD(X,l,G.tm)-Y+4)/10)*Math.sqrt(1-u*u)*(1.5+.9*Math.sin(G.tm*3+i*1.3+px));A.push([X,Y-e]);D.push([X,Y+e*.7])}
          c.beginPath();[...A,...D.reverse()].forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.fill()}}})}});
  /* ---------- 4 : une lumière marche dans le beffroi, derrière les piles ; elle s'arrête, regarde, s'éteint ---------- */
  for(const[id,px]of[['ecG',-96],['ecD',104]])I[3].L[id]={b:[250,20,710,600],f:(c,m,g)=>{const o=g('tour');c.drawImage(o.e,o.x,o.y,o.w,o.h);c.globalCompositeOperation='color-dodge';const X=480+px,q=c.createRadialGradient(X,HYD,6,X,HYD,210);q.addColorStop(0,'rgba(74,176,166,.95)');q.addColorStop(.4,'rgba(34,112,112,.75)');q.addColorStop(1,'rgba(0,0,0,0)');rect(c,240,0,480,1030-262*S4,q);c.globalCompositeOperation='destination-in';c.drawImage(o.e,o.x,o.y,o.w,o.h)}};
  const LX_=piste([[1.7,-128],[2.5,-74],[3.0,-46],[3.6,8],[4.1,34],[4.6,38],[5.4,38],[6.0,46]]),LU=t=>ez((t-1.7)/.7)*(1-ez((t-5.5)/.9));
  I[3].f=(c,t,G)=>{const lu=LU(t),tm=G.tm,x=LX_(t),X=480+x,yb=HYD+3*Math.sin(t*6.2)*(1-ez((t-4.1)/.5))*lu;
    G.L('ciel');G.dep(.4,()=>{Q.cielVivant(G,LD,[[150,420,5,.9,0],[300,560,3.2,.9,1]]);Q.brumes(G,[[430,700,8,.32]])});G.dep(1,()=>Q.ombreSN(G,3,t,480,330,330));
    if(lu>0)G.dep(1,()=>{c.globalAlpha=lu*.55;c.drawImage(puff('84,226,216'),X-280,yb-140,560,280);
      /* la lumière portée : elle passe derrière les piles et le joug, le garde-corps la découpe */
      c.globalAlpha=lu;c.drawImage(puff('150,246,236'),X-84,yb-62,168,124);c.drawImage(puff('240,255,252'),X-24,yb-24,48,48);c.fillStyle='#f4fffc';c.beginPath();c.ellipse(X,yb,4.4,6.6+.5*Math.sin(tm*5),0,0,TAU);c.fill();c.globalAlpha=1});
    G.L('tour');if(lu>0){const a=cl((60-x)/120);if(a>0)G.L('ecG',lu*a);if(a<1)G.L('ecD',lu*(1-a));
      G.dep(1,()=>{c.fillStyle='#c8fff6';for(let i=0;i<9;i++){const u=(tm*.35+i*.37)%1;c.globalAlpha=lu*Math.sin(Math.PI*u)*.8;c.fillRect(X+Math.sin(i*2.4+tm)*30*(1-u*.4),yb+24-u*80,2,2)}c.globalAlpha=1})}
    G.dep(1,()=>{envol(c,t,470,HYD+34,7,1.95,'#0c2a38');Q.mouettes(G,2,480,150,250,60,8,'#0c2a38');Q.brume(G,[[480,700,110,10,.5],[524,820,130,-7,.7]],'140,208,200')});G.dep(1.3,()=>Q.brume(G,[[540,900,120,16,.5]],'150,214,204'))};
  /* ---------- 5 : le Veilleur arrive, plante son bâton ; le vent se lève quand l'ombre monte ---------- */
  const PX=piste([[0,232],[.35,262],[.6,270],[.85,290],[1.1,297],[1.4,314],[6,314]]),PY=piste([[0,526],[.35,518],[.85,510],[1.4,504],[6,504]]);
  Q.gestesI={arrive:(c,t,G)=>{const x=PX(t),y=PY(t),m=1-ez((t-1.2)/.3),ph=t<.35?0:t<.85?1:2,u=t<.35?(t+.15)/.5:t<.85?(t-.35)/.5:cl((t-.85)/.5),leve=Math.sin(Math.PI*cl(u))*m,vent=.5*ez((t-1.8)/2)+1.25*ez((t-3)/1.4)*(1-.35*ez((t-5)/1));
    c.fillStyle='rgba(2,8,14,.42)';for(const[a,q]of[[.35,-10,0],[.85,9,0],[-.1,8,1]])if(t>a+.12){const X=PX(Math.max(0,a))+q,Y=PY(Math.max(0,a))+1;c.beginPath();c.ellipse(X,Y,7,2.4,-.2,0,TAU);c.fill()}
    c.fillStyle='rgba(2,6,10,.55)';c.beginPath();c.ellipse(x+4,y+1,50,7,0,0,TAU);c.fill();
    LB.drawWatcher(c,x,y,'idle',t,{dos:true,scale:lp(1.24,1.16,ez(t/1.4)),glow:.8,pas:[ph%2?0:leve,ph%2?leve:0],bat:-9*leve,houle:-2.2*leve,pench:(ph%2?1:-1)*.022*leve-.02*vent*.5,vent});
    for(const[a,q,k]of[[.35,-10,.7],[.85,9,.7],[1.4,36,1.1]]){const v=(t-a)/.7;if(v>0&&v<1){c.globalAlpha=.5*k*(1-v);c.drawImage(puff('190,190,160'),PX(a)+q-24*(1+v)*k,PY(a)-9-10*v,48*(1+v)*k,20*(1+.6*v));c.globalAlpha=1}}
    /* le sable file au ras du sol avec le vent */
    if(vent>.3){c.lineCap='round';for(let i=0;i<22;i++){const v=(G.tm*(.5+.4*alea(i,1))+alea(i,2))%1,X=lp(860,-60,v),Y=474+60*alea(i,3)+3*Math.sin(v*9+i);c.strokeStyle='rgba(206,236,216,'+.34*Math.min(1,vent-.3)*Math.sin(Math.PI*v)+')';c.lineWidth=1+alea(i,4);c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+14,Y-2,X+26+20*alea(i,5),Y);c.stroke()}}}};
})();
