/* ================= Phase III · les récifs =================
   La lune, derrière la tour, éclaire tout : nuages, versants, épaves, pont planche par planche. Les grandes pièces sont dans l'eau (épave, mâts engloutis, récifs, Phare de pierre) ;
   le pont est celui de la cale, ouvert à la nuit (mêmes membrures, même bois). Repère A19 : horizon 382, bord du pont 424. */
DEC.T.recifs={lune:[700,238,150],
  nuages:[[92,330,4.6,1,0],[176,400,2.8,1,1],[262,300,1.7,.9,1]],                       /* y, largeur, vitesse (px/s), opacité, sprite */
  mer:{x0:DK.XL-12,x1:DK.XR+12,y0:382,y1:432,n:8,far:'#8fd2bf',mid:'#2f7f82',near:'#0c313d',amp:6.5,lam:[16,96],v:.42,cr:'rgba(190,246,228,.2)',lune:{x:700,w:[40,190],rgb:'226,255,240',a:.62,n:30}},
  mer2:{x0:DK.XL-12,x1:DK.XR+12,y0:401,y1:434,n:4,far:'#256d74',mid:'#175060',near:'#0a2a36',amp:7,lam:[52,110],v:.5,cr:'rgba(190,246,228,.26)',lune:{x:700,w:[110,210],rgb:'226,255,240',a:.6,n:10}},
  brume:[[384,420,5,.34],[394,340,-4,.24],[408,460,7,.2]],
  voile:{x:118,y:206,f:1.1,amp:5},cordes:[[30,150,120,6.3,.06],[934,118,150,7.1,.05]],
  coque:-44,                                                                         /* la coque proche, à gauche : décalée vers le bord, le Veilleur et son dôme ne la touchent plus ; avec des ailes, elle part au bord de l'écran */
  gerbe:{every:6.5,dur:1.7,n:16,xs:[318,598,770,150]},
  lan:{x:295,y:462,rx:210,ry:62,f:[5.1,3.3]}};
DEC.RECIFS=(()=>{const {TAU,cl,rn,lg,rect,B,P,XL,XR,XW,AX,still,pp,poly,line,ton,mix,put,bande,spr,brumes}=DK,K=DEC.T.recifs,lp=LB.da.lp,V=[480,382],HZ=382,PG=424,[MX,MY,MR]=K.lune,XG=Math.min(K.coque,XL),LIS='214,255,240';
  const BOIS=['#0a1820','#27414a','#8fb5aa'],BOISC=['#3a2417','#96643a','#ffd592'];
  const BP=LB.bois.de({bois:[0,.2,.42,.62,.82,1].map(v=>ton(BOIS,v)),fer:['#090d11','#1a2024','#343c3f','#58625f','#8f9c94','#d4e2d6'],chaud:['#1a110c','#33200f','#61401f','#8f5f36','#cc9257','#ffd699'],chaudFer:['#140d0b','#33241c','#5a4030','#8a6547','#c79a6c','#ffe0b0'],jour:(x,y)=>CH?1.3*chaud(x,y):0});let CH=0;   /* le bois de la cale, à la nuit ; CH : la lanterne l'éclaire */
  const lumD=(x,y)=>{const d=Math.abs(x-MX+10)/(150+(y-PG)*2.3);return cl(.13+.8*Math.pow(cl(1-d*.62),1.7)*(1-.36*(y-PG)/116))};
  const chaud=(x,y)=>{const L=K.lan,d=Math.hypot((x-L.x)/L.rx,(y-L.y)/L.ry);return d<1?.95*Math.pow(1-d,1.25):0};
  /* ---- ciel cuit : dégradé brossé, étoiles, lune, bancs de nuages, îlots ---- */
  function ciel(c){const r=rn(22);
    rect(c,XL-20,-80,XW+40,HZ+90,lg(c,0,0,0,HZ,[[0,'#08172e'],[.3,'#0f3350'],[.58,'#1f6a76'],[.82,'#62b3a3'],[1,'#c4ecd0']]));
    B(c,null,[XL-60,0,XW+60,130],34,'rgba(90,130,200,.06)',41,-.06,260,16);B(c,null,[XL-60,120,XW+60,130],36,'rgba(120,214,206,.07)',43,-.05,240,13);B(c,null,[XL-60,250,XW+60,120],34,'rgba(236,255,226,.11)',47,-.03,220,8);
    for(let i=0;i<170*XW/960;i++){const x=XL+r()*XW,y=r()*r()*250;if(Math.hypot(x-MX,y-MY)<MR+6)continue;c.fillStyle='rgba(226,250,255,'+(.14+r()*.6)+')';c.fillRect(x,y,r()<.9?1:1.9,1)}
    DK.lune(c,MX,MY,MR,['#eafbe8','#bfe6d2','#86c6b8','#3f8683'],{lueur:.34,rgb:'160,234,210'});
    const L=[MX,MY];DK.banc(c,250,300,440,62,11,'#2b6d78','#8fd0c0');DK.banc(c,905,286,330,70,23,'#2b6d78','#a6e0ca');if(AX)DK.banc(c,XL+60,268,260,54,31,'#266472','#7cc0b4');
    rect(c,XL,300,XW,HZ-300,lg(c,0,300,0,HZ,[[0,'rgba(196,240,214,0)'],[1,'rgba(206,244,218,.55)']]));
    DK.crete(c,XL-10,430,368,15,8,['#9fdcc6','#67aea6','rgba(58,130,134,.8)','rgba(236,255,240,.7)'],1,HZ+4);DK.crete(c,560,XR+20,372,11,14,['#9fdcc6','#6db3aa','rgba(58,130,134,.8)','rgba(236,255,240,.6)'],-1,HZ+4);
    DK.crete(c,XL-10,250,376,17,29,['#7cc4b4','#458f92','rgba(36,98,108,.8)','rgba(224,255,238,.6)'],1,HZ+4);
    rect(c,XL,HZ-16,XW,20,lg(c,0,HZ-16,0,HZ+2,[[0,'rgba(214,248,224,0)'],[1,'rgba(214,248,224,.75)']]))}
  /* mâts engloutis au loin : un espar rompu, sa vergue, sa voile, ses haubans */
  const mats=(c,x,y,L,pal)=>{const T3=[pal[0],mix(pal[0],pal[1],.45),pal[1]],G=DK.trousse(T3);for(const [dx,h,q,l] of L){c.save();c.translate(x+dx,y);c.rotate(q);for(const g of [-.4,-.3,.34,.26])line(c,[[g*h,4],[g*h*.44,-h*.52],[0,-h*.97]],pal[0],.7);DK.fut(G,c,u=>[Math.sin(u*2),6-(h+6)*u],2.7,1.4,.45,h+3|0,1);DK.esquilles(c,T3,0,-h,0,1.4,h|0,1,6);if(l){DK.voile(c,[-l*.92,-h*.72],[l*.9,-h*.75],[.62,.4,.7,.5,.34,.6,.42].map(k=>k*h*.5),T3,LIS,1,h|0);DK.fut(G,c,u=>[lp(-l,l,u),lp(-h*.72,-h*.75,u)],1.3,1,.55,h+5|0,1)}c.restore()}};
  const AIR='150,214,198';
  /* un objet cuit avec son air (la brume le recule) */
  const air=(c,x,y,w,h,k,a0,a1,fn)=>{const e=LB.cacheLayer(w,h,q=>{q.translate(-x,-y);fn(q);DK.air(q,x,y,w,h,AIR,a0,a1)},{k});c.drawImage(e,x,y,w,h);e.width=e.height=0};
  /* ---- ce qui est dans l'eau : Phare de pierre, grande épave, mâts, récifs ---- */
  function large(c){const k=Math.max(1.5,SC);
    mats(c,590,398,[[0,92,.1,17],[30,58,-.16,0]],['#3f8a8e','#b9ecd6']);
    if(!partie())air(c,290,140,310,270,k,.1,.34,q=>{q.save();q.translate(440,401);q.rotate(-.045);q.scale(.92,.92);DK.navire(q,{pal:['#12333f','#3c6a72','#a2cfc0'],lis:LIS,voile:['#1d4650','#48787c','#b4dccb'],s:1});q.restore()});
    DK.recif(c,618,402,40,30,12,['#164450','#3a7a7e','#a6dcc8'],LIS,1);DK.recif(c,300,402,34,44,9,['#133d49','#33717a','#9ad2c2'],LIS,1);
    air(c,790,100,170+AX,316,k,.05,.36,q=>{q.save();q.translate(876,404);q.scale(.72,.72);DK.phare(q,Object.assign({s:-1},DK.NUIT_P));q.restore()});
    DK.recif(c,838,406,56,40,21,['#0f333f','#2e6870','#96cfbf'],LIS,-1);DK.recif(c,946,408,64,78,27,['#0d2e3a','#285f69','#8cc6b8'],LIS,-1);
    DK.recif(c,206,406,60,62,8,['#0e303c','#2b636c','#90cabb'],LIS,1);DK.recif(c,60,408,92,96,3,['#0b2833','#235660','#7dbcaf'],LIS,1);if(AX){DK.recif(c,-90,408,80,70,33,['#0b2833','#235660','#7dbcaf'],LIS,1);DK.recif(c,1050,408,80,58,35,['#0b2833','#235660','#7dbcaf'],LIS,-1)}}
  const partie=()=>S.epave;   // la grande épave, abattue sur la Sans-Fond (33-contres-fond.js)
  /* tout le lointain : c'est aussi ce que montre la brèche de la cale (vivant) */
  const nua=()=>[DK.nuage('a',['#1b4a5c','#86c9bb','rgba(8,34,50,.4)'],3),DK.nuage('b',['#245c69','#a8dfca','rgba(8,40,54,.4)'],8)];
  function lointain(c,t,pre,va,vb){const tm=still()?0:t;put(c,(pre||'r')+'-ciel',ciel,0,HZ+4);
    {const r=rn(77);c.fillStyle='#f2fffb';for(let i=0;i<14;i++){const x=XL+r()*XW,y=r()*170,f=.6+r()*1.4;if(Math.hypot(x-MX,y-MY)<MR+8)continue;c.globalAlpha=.15+.75*Math.pow(.5+.5*Math.sin(tm*f+i*2),2);c.fillRect(x,y,1.9,1.9)}c.globalAlpha=1}
    if(!still()){const u=(tm%19)/.9;if(u<1){const n=Math.floor(tm/19),x=160+(n*197)%420,y=30+(n*53)%70;c.strokeStyle='rgba(240,255,250,'+(.8*Math.sin(Math.PI*u))+')';c.lineWidth=1.4;c.beginPath();c.moveTo(x+u*120,y+u*42);c.lineTo(x+u*120-34,y+u*42-12);c.stroke()}}
    const S=nua();K.nuages.forEach(([y,w,v,a,k],i)=>{const h=w/3,sp=XW+w*1.3,x=XL+sp-((i*sp*.41+sp*.2+tm*v)%sp)-w*1.15;c.globalAlpha=a;c.drawImage(S[k],x,y-h*.68,w,h)});c.globalAlpha=1;
    if(!still()){const tt=tm%23;if(tt<14){const u=tt/14,d=Math.floor(tm/23)%2?1:-1,bx=d>0?-40+u*(W+80):W+40-u*(W+80),by=150-40*Math.sin(u*Math.PI);c.strokeStyle='#0a2c3a';c.lineWidth=1.5;c.lineCap='round';for(let i=0;i<6;i++){const x=bx-d*(i*13+(i%2)*5),y=by+((i*7)%11-5)*1.6+Math.sin(tm*1.3+i)*2,z=4.6*(.8+(i%3)*.15),a=.25+.5*Math.sin(tm*7+i*1.7);c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}}}
    DK.houle(c,tm,K.mer,va,vb);put(c,(pre||'r')+'-large'+(partie()?'b':''),large,120,HZ+34);DK.houle(c,tm,K.mer2,va,vb);brumes(c,K.brume,'196,240,220',tm)}
  /* ---- le pont ---- */
  const FY=u=>PG+(H+14-PG)*(.42*u+.58*u*u),FX=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(H-V[1]);
  const solD=ch=>c=>{const r=rn(17),pas=62,n=Math.ceil((XW/2+60)*((H-V[1])/(PG-V[1]))/pas)+1;if(!ch)rect(c,XL-10,PG,XW+20,H+14-PG,'#040b10');CH=ch?1:0;
    /* chaque planche est taillée dans le bois de la cale ; elles se croisent, jamais deux joints alignés */
    for(let i=-n;i<=n;i++){const xb=V[0]+i*pas;let u=-(.1+.3*r());while(u<1){const w=.3+.34*r(),a=cl(u),b=cl(u+w),y0=FY(a),y1=FY(b),A=FX(xb,y0),Z=FX(xb+pas,y0),D=FX(xb+pas,y1),E=FX(xb,y1),g=r();u+=w;if(b-a<.02||Math.min(A,E)>XR+20||Math.max(Z,D)<XL-20)continue;const e=.5+(y0-V[1])*.006,P=LB.bois.pose([[A+e,y0+.5],[Z-e,y0+.5],[D-e,y1-.7],[E+e,y1-.7]]),o=P(.5,.5),m=lumD(o[0],o[1]);
        if(ch&&chaud(o[0],o[1])<.01&&chaud(P(0,.5)[0],P(0,.5)[1])<.01&&chaud(P(1,.5)[0],P(1,.5)[1])<.01)continue;
        BP.planche(c,P,Math.max(80,(y1-y0)*4),58,.1+.7*m+(g-.5)*.12,i*7+(a*40|0)+900,{j:o[0]<MX?1:0,bom:.6,cl:(u,z)=>{const p=P(u,z);return .62*(lumD(p[0],p[1])-m)+(ch?.3*chaud(p[0],p[1]):0)}});
        for(const q of[.05,.95])for(const z of[.22,.76]){const p=P(q,z);if(p[1]>PG+3)BP.clou(c,p[0],p[1],.55+(p[1]-PG)*.009,.1+.6*m,i+(z>.5?3:1),0)}}}
    CH=0;
    /* bois mouillé : la lune en lames plates */
    const r_=rn(31);for(let i=0;i<90;i++){const v=r_()*r_(),y=PG+5+v*104,x=MX-6+(r_()-.5)*(190+(y-PG)*2.2),l=8+r_()*34*(.5+v);c.fillStyle='rgba(224,255,242,'+(.1+r_()*.3*(1-v*.6))+')';c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-1.1-v,x+l,y);c.quadraticCurveTo(x,y+1.1+v,x-l,y);c.fill()}
    /* ombres des membrures proches et du bord, vers nous */
    c.save();c.globalCompositeOperation='source-atop';const pj=(x,y,x0)=>x0+(x0-MX)*(y-PG)/150;for(const [x,w] of[[14+XG,30],[74+XG,22],[120+XG,15]])poly(c,[[x-w/2,PG],[x+w/2,PG],[pj(0,H,x+w/2),H+10],[pj(0,H,x-w/2),H+10]],'rgba(3,10,16,.4)');rect(c,XL,PG,XW,5,'rgba(3,10,16,.42)');c.restore()};
  /* membrure à trois faces, dessinée en courbe : pied (x,y), hauteur h, épaisseur e, penchée de dx en haut, s côté éclairé ; le bois commun, chevillé, rompu en esquilles */
  function membrure(c,x,y,h,e,dx,s,seed,k){const n=14,A=[],D=[],G=[],b=k==null?1:k;
    for(let i=0;i<=n;i++){const u=i/n,cx=x+dx*u*u-s*Math.sin(u*Math.PI)*h*.03,w=e*(1-.36*u),yy=y-h*u;A.push([cx-w/2,yy]);D.push([cx+w/2,yy])}
    const F=s>0?D:A;for(let i=0;i<=n;i++)G.push([F[i][0]+s*e*.42*(1-.3*i/n),F[i][1]+4]);
    const sur=(P,Q)=>(u,z)=>{const q=u*n,j=Math.min(n-1,q|0),g=q-j,a=P[j],a1=P[j+1],d=Q[j],d1=Q[j+1];return[lp(lp(a[0],a1[0],g),lp(d[0],d1[0],g),z),lp(lp(a[1],a1[1],g),lp(d[1],d1[1],g),z)]},an=Math.atan2(A[n][0]-A[n-2][0],A[n-2][1]-A[n][1]);
    /* le bout : d'abord les échardes du fond, puis celles de la face */DK.esquilles(c,BOIS,(A[n][0]+D[n][0])/2+s*e*.2,A[n][1]+3,an,e*.36,seed+5,s,e*.9);
    BP.planche(c,sur(F,G),h,e*.5,.5*b+.1,seed*3+2,{net:1,noeud:0,bom:.6});BP.planche(c,sur(A,D),h,e*1.05,.27*b,seed*3+1,{net:1,noeud:h>200?3:2,bom:1.2,j:s>0?1:0,cl:(u,z)=>.1*((s>0?z:1-z)-.4)-.12*Math.pow(1-u,6)});
    DK.esquilles(c,BOIS,(A[n][0]+D[n][0])/2,A[n][1]+1,an,e*.33,seed,s,e*1.15);
    /* l'arête vive, usée, puis les chevilles */for(let i=0;i<n;i++)if((i*7+seed)%5){line(c,[F[i],F[i+1]],'rgba('+LIS+','+(.3+.3*((i*3+seed)%4)/3)*b+')',Math.max(.8,e*.05))}
    for(let i=1;i<n;i+=3)for(const g of [.3,.68])BP.clou(c,lp(A[i][0],D[i][0],g),A[i][1]+(g>.5?7:0),Math.max(1,e*.075),.34*b,seed+i,0);
    /* le pied verdi */c.save();c.clip(pp([...A,...D.slice().reverse()]));B(c,null,[x-e,y-h*.2,e*2,h*.2],14,'rgba(38,120,100,.24)',seed+3,1.5,h*.07,3);c.restore()}
  /* une cloche tombée : celle qui pend dans la cale, couchée sur le pont */
  function cloche(c,px,py,s,a,sd){c.save();c.translate(px,py);for(const [k,o] of[[1.16,.2],[1,.34]]){c.fillStyle='rgba(3,10,16,'+o+')';c.beginPath();c.ellipse(2*s,5*s,38*s*k,9*s*k,0,0,TAU);c.fill()}c.rotate(a);c.scale(s*1.08,s*1.08);c.translate(0,-22);DK.pendue(c,Math.cos(a)*(px<MX?1:-1)>=0?1:-1,sd);c.restore()}
  /* coins proches : bordé arraché, en volume */
  const coin=(c,E,sd)=>{const y=x=>{for(let i=1;i<E.length;i++)if(x<=E[i][0])return lp(E[i-1][1],E[i][1],cl((x-E[i-1][0])/(E[i][0]-E[i-1][0])));return E[E.length-1][1]},h=19,x1=E[E.length-1][0]+16,r=rn(sd);
    for(let i=5;i>=0;i--){/* chaque virure casse à sa longueur, sous la ligne du bord arraché */let x=-10,k=0;const y0=x=>456+i*h+x*.1;let fin=x1;for(let q=0;q<x1;q+=4)if(y0(q)+h*.6<y(q)){fin=q;break}fin=Math.max(18,fin+(r()-.5)*16);if(y0(fin)>H+24&&i>4)continue;
      while(x<fin-4){let w=70+r()*70;if(fin-x-w<26)w=fin-x;const a=x,b=x+w;poly(c,[[a,y0(a)+h],[b,y0(b)+h],[b,y0(b)+h+5],[a,y0(a)+h+5]],'rgba(2,7,11,.6)');BP.planche(c,LB.bois.pose([[a,y0(a)],[a,y0(a)+h],[b,y0(b)+h],[b,y0(b)]]),w,h,.29-.02*i+(r()-.5)*.08,sd*9+i*5+k++,{bom:1.2});for(const u of[a+6,b-7])for(const z of[.3,.72])BP.clou(c,u,y0(u)+h*z,1.6,.24,i+k,.0);x=b}
      DK.esquilles(c,BOIS,fin,y0(fin)+h/2,Math.PI/2+.1,h*.42,sd+i,1,11+16*r())}};
  function pont(c){const r=rn(17),Y0=PG+1;
    /* bord rompu : bouts de planches, tranche claire, écume prise dessous */
    {let x=XL-10;while(x<XR+10){const w=10+r()*20,h=r()<.22?0:3+r()*6;if(h){poly(c,[[x,Y0+3],[x+1,Y0-h],[x+w*.4,Y0-h-r()*3],[x+w-1.5,Y0-h+r()*2],[x+w-1,Y0+3]],ton(BOIS,lumD(x,PG)*.8+.1));line(c,[[x+1,Y0-h],[x+w*.4,Y0-h-1],[x+w-1.5,Y0-h+1]],'rgba('+LIS+','+(.25+.6*lumD(x,PG))+')',1.3)}x+=w}}
    /* membrures restées debout au bord loin, bordé entre elles : quatre virures à clins, chacune rompue à sa hauteur */
    const bord=(x0,x1,y0,y1,s)=>{const h=(Y0-Math.min(y0,y1))/4,g=y0<y1;for(let i=3;i>=0;i--){const y=Math.min(y0,y1)+i*h,l=(x1-x0)*[.36,.62,.84,1][i],a=g?x0:x1-l,b=g?x0+l:x1,m=.3+.2*lumD((a+b)/2,PG);BP.planche(c,LB.bois.rectP(a,y,b-a,h*1.12),(b-a)*1.5,17,m+.05*(i%2),s*7+i,{noeud:i%2,bom:1.2});DK.esquilles(c,BOIS,g?b:a,y+h*.55,g?Math.PI/2:-Math.PI/2,h*.42,s+i,1,10);for(const u of[a+5,b-7])for(const z of[.3,.7])BP.clou(c,u,y+h*z,.9,m,i+s,0)}};
    bord(74,152,376,398,5);bord(818,890,406,382,7);
    membrure(c,79,Y0+2,66,12,-7,1,39,.85);membrure(c,146,Y0+2,104,13,12,1,40,.95);membrure(c,316,Y0+2,50,11,6,1,41,.9);membrure(c,826,Y0+2,62,11,-8,-1,44,.9);membrure(c,890,Y0+2,120,14,-14,-1,45,.95);
    /* récif qui perce le pont, planches soulevées autour */
    [[462,5,1],[912,9,-1]].forEach(([px,s,q])=>{poly(c,[[px-52,464],[px+52,464],[px+52+(px-MX)*.16,482],[px-52+(px-MX)*.16,482]],'rgba(3,10,16,.42)');DK.recif(c,px,465,50,38,s,['#0e2a35','#2f626c','#a2dac8'],LIS,q);
      for(const d of[-1,1]){const x=px+d*50,q=(L,v,k)=>BP.planche(c,LB.bois.pose(L),60,13,v,s*3+k+d,{noeud:0});poly(c,[[x-d*2,472],[x+d*36,467],[x+d*30,473]],'rgba(2,7,11,.6)');q([[x-d*6,464],[x-d*2,472],[x+d*32,467],[x+d*36,461]],.4,1);q([[x-d*8,466],[x+d*2,469],[x+d*24,458],[x+d*17,451]],.52,4);DK.esquilles(c,BOIS,x+d*20,454.5,d*.95,4,s+d,1,9);DK.esquilles(c,BOIS,x+d*34,464,d*1.5,3.4,s+d+4,1,8)}});
    cloche(c,206,500,.92,-1.2,3);cloche(c,868,456,.64,1.35,8);
    /* glène de cordage : celle du jeu */
    DK.objets().glene(c,356,450,25,5.2,.5,7);
    /* plus loin, l'autre bout du même cordage */DK.objets().corde(c,[[380,455],[404,461],[424,462],[442,458]],4.2,.44,9);
    c.save();c.translate(AX,0);membrure(c,958,H+6,390,36,-38,-1,64,.7);
    BP.planche(c,LB.bois.pose([[866,441],[870,457],[974,428],[974,407]]),130,19,.2,91,{noeud:1});BP.planche(c,LB.bois.pose([[864,434],[866,441.6],[974,408],[974,400]]),130,9,.58,92,{noeud:0});DK.esquilles(c,BOIS,867,446,-1.85,8,33,1,15);for(const [x,y] of[[886,443],[930,428]])BP.clou(c,x,y,2,.3,x,1);c.restore();
    c.save();c.translate(XR,0);c.scale(-1,1);coin(c,[[-6,462],[36,488],[56,470],[74,516],[120,522],[172,534]],27);c.restore()}
  /* ---- premier plan, à gauche : la coque qui nous porte, plus près de nous que le Veilleur ; dans les ailes, elle part au bord de l'écran ---- */
  function coque(c){c.save();c.translate(XG,0);
  if(S.haub)RIP.haubR(c,LIS);else{/* le hauban : sept torons qui se rejoignent au cap-de-mouton, ses enfléchures nouées, qui pèsent */const A=[40,-6],D=[236,-6],Q=[98,226],O=DK.objets();for(let j=1;j<10;j++){const v=j/10,y=-6+(Q[1]+6)*v,a=A[0]+(Q[0]-8-A[0])*v,b=D[0]+(Q[0]+8-D[0])*v,L=[];if(j===6)continue;for(let i=0;i<=12;i++){const u=i/12;L.push([lp(a,b,u),y+3*Math.sin(Math.PI*u)+1.1*Math.abs(Math.sin(Math.PI*u*6))])}O.corde(c,L,1.7,.26,j+40)}
    for(let i=0;i<=6;i++){const u=i/6,x=A[0]+(D[0]-A[0])*u;O.corde(c,[[x,-8],[lp(x,Q[0]+(u-.5)*16,.5)+1.5*(i%2?1:-1),108],[Q[0]+(u-.5)*16,Q[1]]],2.6,.3+.05*(i%3),i+3)}for(let j=1;j<10;j++)if(j!==6)for(let i=0;i<=6;i++){const v=j/10,x=lp(A[0]+(D[0]-A[0])*i/6,Q[0]+(i/6-.5)*16,v),y=-6+(Q[1]+6)*v;c.fillStyle='#0a1418';c.beginPath();c.ellipse(x,y+1.6,2.5,2,0,0,TAU);c.fill();c.fillStyle='rgba(176,186,150,.5)';c.beginPath();c.ellipse(x+.6,y+.9,1.2,.8,-.5,0,TAU);c.fill()}
    BP.planche(c,LB.bois.pose([[86,224],[90,236],[108,236],[112,224]]),22,12,.36,57,{noeud:0})}
  membrure(c,120,472,206,19,16,1,63,.9);membrure(c,74,H+6,330,27,32,1,62,.8);membrure(c,14,H+6,424,36,46,1,61,.7);
  /* serre : longue pièce qui les lie */
  poly(c,[[-12,418],[136,440],[132,449],[-12,428]],'rgba(2,7,11,.5)');BP.planche(c,LB.bois.pose([[-12,396],[-12,418],[136,440],[138,424]]),190,21,.21,95,{noeud:2});BP.planche(c,LB.bois.pose([[-12,388],[-12,396.6],[138,424.6],[140,417]]),190,9,.56,96,{noeud:0});DK.esquilles(c,BOIS,137,430,1.75,9,35,1,15);for(const x of[20,84,122])BP.clou(c,x,408+x*.19,2.6,.32,x,1);
    c.restore();c.save();c.translate(XL,0);coin(c,[[-6,476],[30,480],[52,496],[70,474],[88,512],[150,520],[206,530]],21);c.restore();}
  const voile=()=>spr('voile3b',72,92,c=>DK.voile(c,[2,2],[66,11],[62,78,44,84,58,70,40,52],['#16323b','#3d6a70','#9cc7ba'],LIS,1,4),2);
  /* ombre portée de la tour ou de la bête, posée sur les planches (la lune est derrière) */
  function ombre(c){if(!(S.phase===3&&!S.cine&&S.mode!=='card'))return;c.fillStyle='rgba(2,9,15,.34)';c.beginPath();c.moveTo(LX-122,PG+16);c.quadraticCurveTo(LX,PG+4,LX+132,PG+16);c.lineTo(LX+150,PG+50);c.quadraticCurveTo(LX+196,PG+62,LX+214,H+8);c.lineTo(LX-150,H+8);c.quadraticCurveTo(LX-146,PG+66,LX-116,PG+52);c.closePath();c.fill()}
  /* une corde qui pend, son nœud au bout */
  const corde=(c,tm,[x0,y,l,per,am])=>{c.lineCap='round';const x=x0+(x0<W/2?XG:AX),a=Math.sin(tm*TAU/per+x0)*am,ex=x-Math.sin(a)*l,ey=y+Math.cos(a)*l;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-Math.sin(a)*l*.4,y+l*.55,ex,ey);c.strokeStyle='#11191a';c.lineWidth=4;c.stroke();c.strokeStyle='#565a48';c.lineWidth=2.6;c.stroke();c.setLineDash([1.6,2.4]);c.strokeStyle='rgba(206,206,170,.7)';c.lineWidth=1.5;c.stroke();c.setLineDash([]);const n=noeud();c.save();c.translate(ex,ey);c.rotate(-a);c.drawImage(n,-9,-6,18,26);c.restore()};
  const noeud=()=>spr('noeud',18,26,c=>{const O=DK.objets();for(let i=-2;i<=2;i++)O.corde(c,[[9+i*.8,11],[9+i*1.7,18],[9+i*2.2,23+(i%2?1:-1)]],1.5,.34+.05*i,i+9);O.corde(c,[[5,5],[9,3.4],[13,6],[9,8.6],[5,6.6]],3.6,.42,3);O.corde(c,[[6,9],[9,11],[12.4,9.4]],3.2,.36,5)},3);
  /* la coque, sa voile et sa corde : derrière tout au combat, devant le Veilleur quand il entre (il passe derrière elles) */
  const COQ=[XL,Math.ceil(XG+250)];
  function avant(c,t){const tm=still()?0:t;bande(c,'r-coque'+(S.haub?'h':''),coque,0,H+14,COQ[0],COQ[1]);
    {const L=K.voile,s=voile(),sw=Math.sin(tm*L.f)*L.amp,s2=Math.sin(tm*L.f*1.7+1)*L.amp*.4;c.save();c.translate(L.x+XG,L.y);c.transform(1,s2*.01,(sw+s2)/84,1,0,0);c.drawImage(s,0,0,72,92);c.restore()}
    corde(c,tm,K.cordes[0])}
  function vieAvant(c,t){const R=still(),tm=R?0:t;
    corde(c,tm,K.cordes[1]);
    /* la vague qui tape le bord : une lame claire se lève, se défait en gouttes */
    if(!R)RPR.quai(c,tm,K.gerbe,PG,H);}
  const LA=[70,PG,460,H+10];
  function lanterne(c,t,id){const dx=S.heroDX||0,a=cl(1-Math.abs(dx)/150)*(S.mode==='dead'?.4:1);if(a<=0)return;const L=K.lan,f=still()?1:.9+.1*Math.sin(t*L.f[0])*Math.sin(t*L.f[1]+1),o=c.globalAlpha;c.globalAlpha=o*a*f;bande(c,id,solD(true),LA[1],LA[3],LA[0],LA[2]+90);c.globalAlpha=o}
  /* Morse : la mer s'aplatit et noircit derrière le pont, jamais une bande par-dessus (k de 0 à 1, donné par 43-p3-da-game.js) */
  let NOIR=0;const noircir=k=>{NOIR=k};
  function merNoire(c){c.save();c.globalAlpha=NOIR;c.fillStyle=lg(c,0,379,0,426,[[0,'rgba(3,12,24,0)'],[.16,'rgba(3,12,24,.72)'],[1,'rgba(2,8,16,.94)']]);c.fillRect(XL-20,379,XW+40,47);
    /* la lune y dort encore : éclats plats, immobiles */
    const r=rn(61);c.fillStyle='rgba(176,232,222,.5)';c.beginPath();for(let i=0;i<16;i++){const u=r(),y=385+34*u*u,x=MX+(r()-.5)*(120+300*u),l=(10+34*r())*(.5+u);c.moveTo(x-l,y);c.quadraticCurveTo(x,y-.9-u*.6,x+l,y);c.quadraticCurveTo(x,y+.9+u*.6,x-l,y)}c.fill();c.restore()}
  function decor(c,t){lointain(c,t);if(NOIR>0)merNoire(c);put(c,'r-sol',solD(false),PG,H+14);
    lanterne(c,t,'r-lan');
    ombre(c);put(c,'r-pont',pont,0,H+14);if(!passe())avant(c,t);vieAvant(c,t)}
  /* entrée de la phase : la coque se dessine après le Veilleur (50-counters.js) */
  const passe=()=>!!(S.cine&&S.cine.k==='in'&&S.phase===3);
  return{decor,avant,passe,lointain,noircir}})();
