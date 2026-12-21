/* ================= RAGE 1 : LES BRAS-RACINES (v2) =================
   Entre dans D2 après d2.js. Un bras = un faisceau : un tronc noueux, deux grosses racines et deux fines qui s'enroulent autour, passent devant puis derrière,
   et s'ouvrent au bout en cinq griffes qui mordent le sol. Au départ, elles s'écartent et s'agrippent à la masse : pas d'anneau, pas de coupe.
   Mêmes trajets et mêmes instants que le jeu (S, C, E ; u). Planté et immobile, le bras est cuit en pavés ; il n'est tracé en entier que pendant sa pousse. */
(()=>{
  const K=NV.kit,{spl,band,edge,RM,sm,cl}=K,{sv,av,mx}=NV.k2;
  const T0=['#0c0907','#1d140e','#402c1b','#70512f','#94764a'],T1=['#0a0806','#17110c','#32241a','#553e26','#755d3a'],EC=['#060403','#a88a58'],OSC=['#6a6143','#b3a578','#e2d9b2'],MS=['#141d10','#2b3d20','#4d6636','#7d9153'];
  NV.acc(T0,0,.6);NV.acc(T1,0,.7);
  const N=54,ARM=[{ph:.4,w:1,bo:[.27,.58],k:[[.13,15],[.36,-15],[.66,12]],ec:[-58,-30,-4,26,52]},{ph:2.1,w:.86,bo:[.34,.7],k:[[.18,-13],[.45,15],[.72,-10]],ec:[-46,-24,4,28,50]},{ph:3.6,w:1.06,bo:[.2,.49],k:[[.1,-14],[.3,16],[.56,-15]],ec:[-60,-34,2,24,46]},{ph:5.2,w:.9,bo:[.3,.62],k:[[.16,14],[.4,-14],[.7,13]],ec:[-44,-20,8,30,56]},{ph:1.2,w:.9,bo:[.3,.62],k:[[.16,14],[.4,-14],[.7,13]],ec:[-44,-20,8,30,56]}];
  const gau=(x,m,s)=>Math.exp(-(x-m)*(x-m)/(s*s));
  /* tronc et brins : [tour de départ, tours, rayon, largeurs base, milieu, bout, griffe] */
  const BR=[{f:0,o:0,r:0,w:[31,24,13],g:2},{f:.3,o:8.4,r:1,w:[19,14,8.5],g:0},{f:3.3,o:7.2,r:1.05,w:[17,12.5,8],g:4},{f:1.7,o:12.5,r:1.25,w:[8,6.5,5],g:1},{f:4.6,o:10.8,r:1.3,w:[8.5,6,5],g:3}];
  const wM=(A,k)=>A.w*mx(31,12.5,Math.pow(k,.8))*(1+.13*gau(k,A.bo[0],.035)*2.4+.11*gau(k,A.bo[1],.03)*2.2+.05*Math.sin(k*41+A.ph)+.045*Math.sin(k*23+A.ph*2));
  function geo(a,i){if(a._nv)return a._nv;const A=ARM[i%5],E=[VX+a.E,GY+2],P=[],D=[];
    for(let j=0;j<=N;j++){const k=j/N,p=bz2(a.S,a.C,E,k),q=bz2(a.S,a.C,E,Math.min(1,k+.01)),r=bz2(a.S,a.C,E,Math.max(0,k-.01)),dx=q[0]-r[0],dy=q[1]-r[1],l=Math.hypot(dx,dy)||1,n=[-dy/l,dx/l],env=Math.pow(Math.sin(Math.PI*Math.min(1,k*1.02)),.7);
      let o=0;for(const [m,h]of A.k){const d=Math.abs(k-m)/.13;o+=h*Math.max(0,1-d)*(1-.25*Math.max(0,1-d))}o+=5*Math.sin(k*15+A.ph);P.push([p[0]+n[0]*o*env,p[1]+n[1]*o*env])}
    for(let j=0;j<=N;j++){const p=P[Math.max(0,j-1)],q=P[Math.min(N,j+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;D.push([(q[0]-p[0])/l,(q[1]-p[1])/l])}
    return a._nv={A,E,P,D}}
  const lire=(L,m)=>{const i=Math.min(L.length-2,Math.max(0,Math.floor(m))),f=m-i;return[mx(L[i][0],L[i+1][0],f),mx(L[i][1],L[i+1][1],f)]};
  /* un brin b le long du bras, de 0 à u ; op : ouverture de la griffe (0 fermée, 1 ouverte), pl : plantée */
  function brin(G,b,u,op,pl){const {A,E,P,D}=G,B=BR[b],Q=[],Z=[],n=Math.max(8,Math.round(N*u)),K0=mx(.8,.885,pl),tip=lire(P,N*u),td=lire(D,N*u);
    for(let j=0;j<=n;j++){const v=j/n,k=v*u,p=lire(P,k*N),d=lire(D,k*N),nx=-d[1],ny=d[0],f=B.f+A.ph+k*B.o,R=B.r?(wM(A,k)*.5+3)*B.r*Math.min(1,.45+k*4):0;let o=Math.sin(f)*R,x=p[0]+nx*o,y=p[1]+ny*o;
      /* au départ les brins s'écartent et vont s'agripper à la masse */
      if(k<.17&&b){const e=Math.pow(1-k/.17,1.5),s=[0,-1,1,-.55,.6][b];x+=nx*s*46*e-d[0]*-10*e;y+=ny*s*46*e+Math.abs(s)*16*e*e}
      if(v>K0){/* la griffe : chaque brin devient un doigt */const s=(v-K0)/(1-K0),e=[0,-2,2,-1,1][b],an=Math.atan2(td[1],td[0]),L=62*A.w*Math.min(1,.35+u*2),a1=an+e*(.2+.34*op),a2=a1-e*(.55-.3*op)-(1-pl)*.5,h=lire(P,N*u*K0),q1=[h[0]+Math.cos(a1)*L*.62,h[1]+Math.sin(a1)*L*.62],q2=[q1[0]+Math.cos(a2)*L*.6,q1[1]+Math.sin(a2)*L*.6];let c1=q1,c2=q2;
        if(pl>0){const ex=A.ec[B.g],g1=[E[0]+ex*.62,GY-25+Math.abs(ex)*.14],g2=[E[0]+ex,GY+7];c1=L2(q1,g1,pl);c2=L2(q2,g2,pl)}
        const z=bz2(h,c1,c2,s),m=sm(s*1.6);x=mx(x,z[0],m);y=mx(y,z[1],m)}
      Q.push([x,y]);Z.push(Math.cos(f))}
    const w=v=>{const k=v*u,W=B.w,q=k<.5?mx(W[0],W[1],k*2):mx(W[1],W[2],(k-.5)*2);let g=b?A.w*q*(1+.09*Math.sin(k*37+b*2)+.06*Math.sin(k*61+b)):wM(A,k);
      if(b&&k<.1)g*=.12+.88*Math.pow(k/.1,.7);if(!b&&k<.07)g*=.4+.6*k/.07;const s=(v-K0)/(1-K0);if(s>0)g=mx(g,[13,11.5,11,9,8.5][b]*A.w,Math.min(1,s*2))*(1-Math.pow(s,2.6)*.94);return g};
    return{Q,Z,w,n}}
  /* la matière d'un brin : quatre tons, écorce fendue en éclats effilés, liseré de lune */
  function bois(c,Q,w,T,o){band(c,Q,w,0,1,T[1]);band(c,Q,w,.26,.66,T[2]);band(c,Q,w,.56,.32,T[3]);
    if(!o.fin){const n=Q.length-1;const ecl=(z,a,b,col,lw)=>{const A=[],B=[];for(let j=a;j<=b;j++){const p=Q[j],q=Q[Math.min(n,j+1)],r=Q[Math.max(0,j-1)],l=Math.hypot(q[0]-r[0],q[1]-r[1])||1,nx=-(q[1]-r[1])/l,ny=(q[0]-r[0])/l,W=w(j/n)*z,h=lw*Math.sin((j-a)/(b-a)*Math.PI);A.push([p[0]+nx*(W-h),p[1]+ny*(W-h)]);B.push([p[0]+nx*(W+h),p[1]+ny*(W+h)])}
          c.fillStyle=col;c.beginPath();A.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let j=B.length-1;j>=0;j--)c.lineTo(B[j][0],B[j][1]);c.fill()};
      let s=o.sd*7+3;const r=()=>{s=(s*9301+49297)%233280;return s/233280};
      /* peu d'entailles, longues et effilées, dans le sens du bois */for(let j=2,z=.12;j<n-9;j+=7+Math.floor(r()*3)){const l=9+Math.floor(r()*5);ecl(z*(.8+r()*.5),j,Math.min(n-3,j+l),'rgba(8,5,3,.55)',1.5);z=-z}}
    edge(c,Q,w,o.rim==null?.5:o.rim,o.fin?1:1.5)}
  /* branche morte : un rameau fourchu, cassé net au bout */
  function rameau(c,p,an,L,w,g,T){if(g<=.02)return;L*=g;const e=[p[0]+Math.cos(an)*L,p[1]+Math.sin(an)*L],m=[p[0]+Math.cos(an+.3)*L*.5,p[1]+Math.sin(an+.3)*L*.5],Q=spl([[p[0]-Math.cos(an)*5,p[1]-Math.sin(an)*5],m,e],5),W=u=>w*(1-u*.78)*(.5+.5*g);bois(c,Q,W,T,{fin:1,rim:.45});
    const f=(k,a,l)=>{const h=lire(Q,k*10);bois(c,spl([h,[h[0]+Math.cos(a+.2)*l*.5,h[1]+Math.sin(a+.2)*l*.5],[h[0]+Math.cos(a)*l,h[1]+Math.sin(a)*l]],4),u=>w*.5*(1-u*.85),T,{fin:1,rim:.4})};f(.45,an-.8,L*.42);if(L>34)f(.68,an+.75,L*.34)}
  function epine(c,p,an,L){c.save();c.translate(p[0],p[1]);c.rotate(an);c.fillStyle=OSC[0];c.beginPath();c.moveTo(-3,-6);c.quadraticCurveTo(L*.5,-5,L,3);c.quadraticCurveTo(L*.4,4,-3,6);c.fill();c.fillStyle=OSC[2];c.beginPath();c.moveTo(-3,-6);c.quadraticCurveTo(L*.5,-5,L,3);c.quadraticCurveTo(L*.4,-1,-2,-1);c.fill();c.restore()}
  const sous=(B,a,b)=>({Q:B.Q.slice(a,b+1),w:v=>B.w((a+v*(b-a))/B.n)});
  /* le bras entier, de 0 à u */
  function bras(c,G,i,u,op,pl){const {A}=G,T=i%2?T1:T0,S=BR.map((_,b)=>brin(G,b,u,op,pl)),M=S[0],run=(B,s)=>{let a=0;for(let j=1;j<=B.n;j++){const v=B.Z[j]*s>0,q=B.Z[j-1]*s>0;if(v&&!q)a=j-1;if(q&&(!v||j===B.n)){if(j-a>1)s2(B,Math.max(0,a-1),Math.min(B.n,j+1),s)}}};
    let sid=0;const s2=(B,a,b,s)=>{const q=sous(B,a,b);if(s>0){/* ombre portée du brin de devant sur le tronc */band(c,q.Q.map(p=>[p[0]-2,p[1]+5]),v=>q.w(v)*1.12*Math.sin(Math.min(1,v*.9+.05)*Math.PI),0,1,'rgba(6,4,2,.5)')}bois(c,q.Q,q.w,T,{sd:i*9+(sid++),rim:s>0?.72:.25,fin:q.w(.5)<8})};
    const at=k=>k>=u?null:lire(M.Q,k/u*M.n),dir=k=>lire(G.D,k*N),pou=k=>sm((u-k)/.14);
    /* rameaux morts, sur le dos de l'arche */
    for(const [k,s,L,w]of[[.24,.75,44,8],[.41,1.15,58,9],[.55,.7,36,7],[.68,1,42,6.5]]){const p=at(k),d=dir(k);if(!p)continue;const h=wM(A,k)*.35;rameau(c,[p[0]+d[1]*h,p[1]-d[0]*h],Math.atan2(d[1],d[0])+s*.95,L*(.8+.3*((i*.37+k*3)%1)),w,pou(k),T)}
    for(let b=1;b<5;b++)run(S[b],-1);
    bois(c,M.Q,M.w,T,{sd:i+1,rim:.6});
    /* nœuds : œil du bois, lèvre claire */
    for(const m of A.bo){const p=at(m);if(!p||pou(m)<.5)continue;const d=dir(m),W=wM(A,m);c.save();c.translate(p[0],p[1]);c.rotate(Math.atan2(d[1],d[0]));for(const [rx,ry,col]of[[.52,.36,T[4]],[.46,.3,T[1]],[.3,.18,T[3]],[.2,.11,'#070503']]){c.fillStyle=col;c.beginPath();c.ellipse(col===T[4]?1.5:0,col===T[4]?-1.2:0,W*rx,W*ry,.12,0,TAU);c.fill()}c.restore()}
    for(let b=1;b<5;b++)run(S[b],1);
    /* épines : peu, grandes */
    for(const [k,s,L]of[[.2,-1,15],[.33,1,19],[.5,-1,17],[.62,1,18],[.74,1,14]]){const p=at(k),d=dir(k),g=pou(k);if(!p||g<.05)continue;const h=wM(A,k)*.44;epine(c,[p[0]+d[1]*h*s,p[1]-d[0]*h*s],Math.atan2(-d[0]*s,d[1]*s)+s*.6,L*g)}
    /* mousse : coussins sur le dessus */
    for(const [k,l]of[[.17,24],[.38,34],[.52,22]]){const p=at(k),d=dir(k),g=pou(k);if(!p||g<.1)continue;const h=wM(A,k)*.42;c.save();c.translate(p[0]+d[1]*h,p[1]-d[0]*h);c.rotate(Math.atan2(d[1],d[0])+Math.PI);c.scale(g,g);c.fillStyle=MS[1];c.beginPath();c.moveTo(-l*.6,-3);c.quadraticCurveTo(-l*.3,-9,0,-8);c.quadraticCurveTo(l*.35,-8,l*.6,-2);c.lineTo(l*.4,3);c.lineTo(l*.24,1);c.lineTo(l*.1,7);c.lineTo(-l*.06,2);c.lineTo(-l*.2,6);c.lineTo(-l*.34,1);c.closePath();c.fill();c.fillStyle=MS[2];c.beginPath();c.moveTo(-l*.42,-3);c.quadraticCurveTo(0,-9,l*.45,-4);c.quadraticCurveTo(0,-3,-l*.42,-3);c.fill();c.fillStyle=MS[3];c.beginPath();c.ellipse(l*.14,-5.6,l*.16,1.3,.1,0,TAU);c.fill();c.restore()}
    /* le départ reste dans l'ombre de la masse */
    const p0=G.P[0],p1=lire(G.P,N*.2),lg=c.createLinearGradient(p0[0],p0[1],p1[0],p1[1]);lg.addColorStop(0,'rgba(5,6,4,.72)');lg.addColorStop(1,'rgba(5,6,4,0)');for(const B of S){const m=Math.min(B.n,Math.ceil(.2/u*B.n));if(m>1){const q=sous(B,0,m);band(c,q.Q,v=>q.w(v)+1.5,0,1,lg)}}
    return S}
  /* la vie : fentes de sève qui battent de la masse vers la pointe, radicelles et mousse qui pendent */
  const FENTE=[[.07,.17],[.2,.31],[.35,.45],[.48,.62],[.66,.77]];
  function vie(c,G,i,u,sap,amb,t){const {A,D}=G,pt=(k,z)=>{const p=lire(G.P,k*N),d=lire(D,k*N),W=wM(A,k)*z;return[p[0]-d[1]*W,p[1]+d[0]*W]};
    c.lineCap='round';for(const [k,l]of[[.23,34],[.29,22],[.47,40],[.53,26],[.64,30]]){const g=sm((u-k)/.2);if(g<=0)continue;const p=pt(k,.4),L=l*g,s=Math.sin(t*1.7+k*20+i)*5+Math.sin(t*3.1+k*9)*2;c.strokeStyle=k*100%2<1?MS[1]:T1[2];c.lineWidth=2.6;c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[0]-2,p[1]+L*.5,p[0]+s,p[1]+L);c.moveTo(p[0]-1,p[1]+L*.35);c.quadraticCurveTo(p[0]+4,p[1]+L*.5,p[0]+6+s*.7,p[1]+L*.72);c.stroke()}
    const lig=(a,b)=>{const Q=[];for(let j=0;j<=8;j++){const k=mx(a,b,j/8);Q.push(pt(k,.15*Math.sin(k*30+i)+.05*Math.sin(k*71+i*2)))}return Q};
    FENTE.forEach(([a,b],n)=>{const um=u<.99?u*.8:1;if(um<=a+.03)return;const Q=lig(a,Math.min(b,um)),pu=Math.pow(.5+.5*Math.sin(t*5.2-a*9),2),s=sap*(.35+.65*pu);
      if(amb>0&&amb/.75>a){av(c,Q,Math.min(1,(amb/.75-a)*4),6);return}if(s>.03){const W=v=>(1.4+4.4*Math.sin(Math.min(1,v*.94+.05)*Math.PI));band(c,Q,W,0,1,'rgba(14,26,8,'+Math.min(1,sap*2)+')');band(c,Q,W,0,.6,'rgba(168,194,78,'+Math.min(1,.25+s)+')');if(s>.35)band(c,Q,W,0,.24,'rgba(246,255,206,'+Math.min(1,s*1.2)+')');
        if(n%2){const m=Q[4],d=lire(D,N*(a+b)/2);band(c,[m,[m[0]+d[1]*5+d[0]*6,m[1]-d[0]*5+d[1]*6],[m[0]+d[1]*7+d[0]*15,m[1]-d[0]*7+d[1]*15]],v=>2.6*(1-v)+.3,0,1,'rgba(168,194,78,'+s+')')}}});
    if(amb>.75){const q=(amb-.75)/.25,Q=lig(.02,Math.min(.97,u));av(c,Q,q,8)}}
  /* planté : cuit une fois, posé en pavés pleins (rien du vide n'est composé) ; rendu à la mémoire dès la fin de la rage */
  const CU=new Map();let last=0;const vide=()=>{for(const s of CU.values())LB.mem.zero(s.e);CU.clear()};
  LB.mem.set('c3-bras',{uses:['p2'],free:vide});
  function cuit(c,G,i){const m=c.getTransform(),r=Math.min(LB.lowMem?1.5:2.5,Math.ceil(Math.hypot(m.a,m.b)*4-.02)/4),kk=i+'|'+r;let s=CU.get(kk);if(s)return s;LB.mem.use('c3-bras');
    let x0=1e9,y0=1e9,x1=-1e9;for(const p of G.P){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0])}x0-=78;y0-=88;x1+=70;const y1=GY+22,e=document.createElement('canvas');e.width=Math.ceil((x1-x0)*r);e.height=Math.ceil((y1-y0)*r);const q=e.getContext('2d',{willReadFrequently:true});q.setTransform(r,0,0,r,-x0*r,-y0*r);q.lineCap=q.lineJoin='round';bras(q,G,i,1,1,1);NV.peint(q,'bras'+i,[x0,y0,x1-x0,y1-y0],9e4);terre(q,G,i,1);
    const W=e.width,H=e.height,d=new Uint32Array(q.getImageData(0,0,W,H).data.buffer),C=Math.round(24*r),L=[];
    for(let y=0;y<H;y+=C){let a=-1;for(let x=0;x<=W;x+=C){let on=false;if(x<W)for(let v=y;v<Math.min(H,y+C)&&!on;v+=1)for(let z=x;z<Math.min(W,x+C);z++)if(d[v*W+z]>>>24){on=true;break}if(on&&a<0)a=x;if(!on&&a>=0){L.push([a,y,Math.min(W,x)-a,Math.min(H,y+C)-y]);a=-1}}}
    /* atlas serré : seules les bandes utiles sont gardées */
    L.sort((a,b)=>b[2]-a[2]);const AW=Math.max(L[0][2],Math.round(420*r));let ax=0,ay=0;for(const q of L){if(ax+q[2]>AW){ax=0;ay+=C}q.push(ax,ay);ax+=q[2]}
    const o=document.createElement('canvas');o.width=AW;o.height=ay+C;const g=o.getContext('2d');for(const [x,y,w,h,ux,uy]of L)g.drawImage(e,x,y,w,h,ux,uy,w,h);e.width=e.height=1;s={e:o,L,x:x0,y:y0,r};CU.set(kk,s);return s}
  const pose=(c,s)=>{/* bords calés au pixel : pas de couture entre deux pavés */const m=c.getTransform(),al=Math.abs(m.b)<1e-6;if(al){c.save();c.setTransform(1,0,0,1,0,0)}for(const [x,y,w,h,ux,uy]of s.L){let X0=s.x+x/s.r,Y0=s.y+y/s.r,X1=s.x+(x+w)/s.r,Y1=s.y+(y+h)/s.r;if(al){X0=Math.round(X0*m.a+m.e);X1=Math.round(X1*m.a+m.e);Y0=Math.round(Y0*m.d+m.f);Y1=Math.round(Y1*m.d+m.f)}c.drawImage(s.e,ux,uy,w,h,X0,Y0,X1-X0,Y1-Y0)}if(al)c.restore()};
  /* la terre soulevée sous la griffe */
  function terre(c,G,i,k){const E=G.E,r=rndS(31+i*7);c.fillStyle='rgba(3,5,2,'+.55*k+')';c.beginPath();c.ellipse(E[0],GY+9,64,5,0,0,TAU);c.fill();for(let q=0;q<9;q++){const x=E[0]+(q-4)*14+(r()-.5)*9,y=GY+8+r()*4,s=(4+r()*6)*k;c.fillStyle=RACINE_FX.terre[1];c.beginPath();c.moveTo(x-s,y+2);c.lineTo(x-s*.4,y-s*.9);c.lineTo(x+s*.6,y-s*.6);c.lineTo(x+s,y+2);c.fill();c.fillStyle=RACINE_FX.terre[2];c.beginPath();c.moveTo(x-s*.4,y-s*.9);c.lineTo(x+s*.6,y-s*.6);c.lineTo(x+s*.2,y-s*.1);c.fill()}}
  const HT=[];
  NV.armQ=(c,a,i,u,sap,amb,fall,t)=>{if(u<=0){HT[i]=null;return}const G=geo(a,i);last=t;
    if(fall>0){/* brisé au milieu : chaque moitié part de son côté, bois clair à la cassure */const al=1-sm((fall-.5)/.45);if(al<=0){if(CU.size)vide();return}const s=cuit(c,G,i),p=lire(G.P,N*.5),d=lire(G.D,N*.5),an=Math.atan2(d[1],d[0]),J=[-900,-40,-24,-12,0,12,24,40,900],Zg=[0,2,-9,8,-7,9,-6,3,0];
      for(const k of[0,1]){const sg=k?1:-1;c.save();c.globalAlpha*=al;c.translate(0,520*fall*fall*(k?1:.7));c.translate(p[0],p[1]);c.rotate((k?-1:1)*(.6+i*.1)*fall);c.rotate(an);c.beginPath();J.forEach((y,j)=>j?c.lineTo(Zg[j],y):c.moveTo(Zg[j],y));c.lineTo(900*sg,900);c.lineTo(900*sg,-900);c.closePath();c.save();c.clip();c.rotate(-an);c.translate(-p[0],-p[1]);pose(c,s);c.restore();
        const h=wM(G.A,.5)*.62;for(let z=-3;z<=3;z++){const y=z/3*h*.85,l=(8+((z*z*5+k*3)%9));c.fillStyle=z%2?OSC[0]:OSC[1];c.beginPath();c.moveTo(4*sg,y-4);c.lineTo(-l*sg,y+z);c.lineTo(4*sg,y+4);c.fill();c.fillStyle=OSC[2];c.beginPath();c.moveTo(4*sg,y-4);c.lineTo(-l*sg,y+z);c.lineTo(4*sg,y-1);c.fill()}c.restore()}return}
    if(u>=1&&HT[i]==null)HT[i]=t;const d=u>=1?t-HT[i]:-1;
    if(u<1){HT[i]=null;const op=u<.72?.25+.3*sm((u-.3)/.4):mx(.55,1.15,sm((u-.72)/.16)),pl=sm((u-.9)/.1);if(pl>.4)terre(c,G,i,pl);bras(c,G,i,u,op,pl)}
    else if(d<.5&&d>=0){/* le choc remonte dans le bois : l'arche ploie puis se retend */const f=Math.sin(d*22)*Math.exp(-d*7)*.028,E=G.E;c.save();c.translate(E[0],E[1]);c.transform(1,0,f*.7,1-f,0,0);c.translate(-E[0],-E[1]);pose(c,cuit(c,G,i));vie(c,G,i,u,sap,amb,t);c.restore();return}
    else pose(c,cuit(c,G,i));
    vie(c,G,i,u,sap,amb,t)};
  NV.armVide=t=>{if(CU.size&&t-last>1.5)vide();if(t<last-1)last=t};
})();
