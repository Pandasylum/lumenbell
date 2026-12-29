/* ---------- kit des cinématiques du Chapitre I (intro 80, outro 88 ; planche docs/planches/c1-fonds.html) ----------
   Calques par plan de profondeur, cuits au premier dessin du plan et rendus au plan suivant (ensemble mémoire c1-cines) ; maisons, falaises, forêts, fumée et poussière mates.
   XA, XB : bords peints, au-delà du cadre 960 x 540 (ailes du téléphone en paysage). */
const CK=(()=>{
  const {TAU,rnd,B,lg,rect,poly}=DK,{tr,ligne,sapin}=KT,{cam,cl,lp}=LB.da,XA=-190,XB=1150;
  let S={},cle='',vu=false;const TOUS={};   /* TOUS : les calques de chaque plan ; vu : le plan courant a été montré, pas seulement préparé (LB.prep) */
  LB.mem.set('c1-cines',{uses:['cine','intro'],legue:['p3'],free:()=>vide()});
  const rend=p=>{const s=TOUS[p];for(const k in s)LB.mem.zero(s[k].e||s[k]);delete TOUS[p]};
  function vide(){for(const p in TOUS)rend(p);S={};cle='';vu=false}
  /* plan(scène) : au changement de scène les calques de la précédente sont rendus ; ceux des plans préparés et pas encore montrés restent */
  const scene=k=>{LB.mem.use('c1-cines');const a=LB.prep.actif();if(cle!==k){if(vu&&!a)rend(cle);cle=k;vu=false;S=TOUS[k]||(TOUS[k]={})}if(!a)vu=true};
  /* calque : [x0,y0,x1,y1] zone utile, k finesse (en plus de LB.dpr) ; fn : un dessin, ou une liste de dessins posés l'un sur l'autre (LB.prep peut s'arrêter entre deux) */
  const cal=(n,z,fn,k)=>{const d=S[n];if(d&&!d.suite)return d;let l=d;
    if(!l){LB.prep.point();const L=[].concat(fn);let m=1;l=KT.bande(z[0],z[1],z[2],z[3],c=>{for(let i=0;i<m;i++)L[i](c)},LB.dpr*(k||1));l.suite=()=>{L[m++](l.e.getContext('2d'));LB.prep.peint(l.e);if(m>=L.length)l.suite=null};if(L.length<2)l.suite=null;S[n]=l}
    while(l.suite){LB.prep.point();l.suite()}return l};
  const put=(c,n,z,fn,k)=>KT.pose(c,cal(n,z,fn,k));
  const spr=(n,w,h,fn,k)=>S[n]||(LB.prep.point(),S[n]=LB.cacheLayer(w,h,fn,{k:k||LB.dpr}));
  /* un plan de profondeur : la caméra (zoom z, visée x, y) l'entraîne d'autant plus qu'il est proche (d = 0 loin, 1 = plan de référence) */
  const plan=(c,z,x,y,d,fn)=>{c.save();cam(c,1+(z-1)*d,480+(x-480)*d,270+(y-270)*d);fn(c);c.restore()};
  const etoiles=(c,n,sd,h,col)=>{const r=rnd(sd);for(let i=0;i<n;i++){c.fillStyle='rgba('+(col||'255,240,226')+','+(.15+r()*.65)+')';c.fillRect(XA+r()*(XB-XA),-60+r()*r()*h,r()<.9?1:2,1)}};
  const scint=(c,t,n,sd,h)=>{const r=rnd(sd);c.fillStyle='#fff0dc';for(let i=0;i<n;i++){const x=r()*960,y=-20+r()*r()*h,f=.7+r()*1.6;c.globalAlpha=.15+.65*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1};
  const brosse=(c,y0,h,froid,chaud)=>{B(c,null,[XA-60,y0,XB-XA+60,h*.45],34,froid,41,-.06,260,16);B(c,null,[XA-60,y0+h*.4,XB-XA+60,h*.6],40,chaud,43,-.05,240,12)};
  const voile=(c,y0,y1,rgb,a)=>{c.fillStyle=lg(c,0,y0,0,y1,[[0,'rgba('+rgb+',0)'],[1,'rgba('+rgb+','+a+')']]);c.fillRect(XA,y0,XB-XA,y1-y0+1)};
  /* colline : crête souple à trois tons (clair côté lune, demi-teinte, ombre), pointe au pinceau. o = {y:[x,y,...] ou base/amp, cols, sd, dir, li} */
  function crete(c,pts,cols,sd,dir,bas,li){const p=new Path2D();p.moveTo(pts[0][0],bas);p.lineTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];p.quadraticCurveTo(a[0]+(b[0]-a[0])*.5,a[1]+(b[1]-a[1])*(b[1]<a[1]?.2:.62),b[0],b[1])}p.lineTo(pts[pts.length-1][0],bas);p.closePath();
    let y0=1e9,y1=-1e9;pts.forEach(q=>{y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});const h=y1-y0+20,x0=pts[0][0],w=pts[pts.length-1][0]-x0;
    c.save();c.fillStyle=cols[0];c.fill(p);c.clip(p);[[.5,.3,1],[1.35,.95,2]].forEach(([u,v,i])=>{c.save();c.translate(-dir*h*u*.8,h*v*.42+2);c.fillStyle=cols[i];c.fill(p);c.restore()});
    B(c,null,[x0,y0,w,bas-y0],w*.13|0,cols[3]||'rgba(255,214,200,.07)',sd+1,dir>0?.4:2.7,46,4);B(c,null,[x0,y0+h*.4,w,bas-y0],w*.11|0,cols[4]||'rgba(16,8,36,.13)',sd+2,dir>0?.35:2.8,56,6);
    c.strokeStyle=li||'rgba(255,222,204,.6)';c.lineWidth=2.2;c.stroke(p);c.restore();return p}
  const onde=(sd,x0,x1,y,am,pas)=>{const r=rnd(sd),o=[];for(let x=x0;x<=x1+pas;x+=pas*(.6+r()*.8))o.push([x,y+(r()-.5)*2*am]);return o};
  /* ---- le village de la vallée (intro, outro) : maisons et lampadaire communs (LB.vol) ---- */
  const RV={pierre:['#160c24','#2f2042','#4c3558','#755470','#a47c8a','#d6aca4','#f6dcc8'],corne:['#1a0d1e','#38202e','#5c3a40','#8a5c54','#b98672','#e6bc9a'],etole:['#1a1030','#35244e','#5a4066','#866078','#bb8c94','#f0cab8'],ombre:['#0c0618','#1a0f28'],fer:['#120b1c','#2c2236','#544660','#8d7c92','#d8c8d0'],laiton:['#24140e','#5e3a1e','#9c6a2e','#d8a552','#ffe7ae'],lum:['#7a3416','#c8652a','#f5a848','#ffd98e','#fff4d2'],rouille:['#2a1210','#5a2a1c','#94502c','#c88450']},
    RN={...RV,pierre:['#17122e','#2f2a56','#4d4678','#756a9a','#a696b8','#d8c2d0','#f8e6e2'],corne:['#1a1230','#352848','#56405e','#80627a','#ae8c96','#e0c0b8'],etole:['#17122e','#2c2650','#4a4274','#726694','#a894b8','#e6ccd4']},
    TP=(R,r,v,a)=>LB.vol.css(LB.vol.ramp(R[r],v),a==null?1:a),TV=(r,v,a)=>TP(RV,r,v,a);
  /* la neige d'une maison : la couche du versant, son bord rongé et son épaisseur, la rive du pignon, le chapeau de la cheminée, le bourrelet au pied des murs. toit(z,u) : un point du versant, z le long du faîte, u du bas au faîte */
  function manteau(c,x0,y,w,h,sd,g,toit){const r=rnd(sd+90),e=w/60,a=w*.46,jo=g>0,N=jo?['#fff4ec','#f3dcdc','#cdb4cf','#9a8abc']:['#d9d2ec','#b9b0da','#9890c6','#6f68a8'],Q=(u,k,z)=>[g>0?x0+u+z*w*.6:x0+w-u-z*w*.6,y-k-z*w*.12];
    if(jo)poly(c,[Q(a,0,0),Q(a,0,1),Q(a,h,1),Q(a,h,0)],'rgba(255,196,170,.2)');
    const [bx,by]=toit(.62,.72),cw=5*e,ch=13*e;c.save();c.beginPath();c.rect(x0-w,y-w*2,w*3,w*3);[[-.6,2*e],[.5,3*e],[1.2,e],[1.2,-ch-e],[.5,-ch],[-.6,-ch]].forEach((q,i)=>c[i?'lineTo':'moveTo'](bx+cw*q[0]*g,by+q[1]));c.closePath();c.clip('evenodd');
    const n=14,B=[];for(let i=0;i<=n;i++)B.push([-.06+1.12*i/n,.05+.05*Math.sin(i*1.7+sd)+.1*r()*r()+(r()<.14?.16:0)]);
    const bas=B.map(q=>toit(...q)),ht=[toit(1.065,1.05),toit(-.065,1.05)];
    poly(c,[...bas.map(q=>[q[0],q[1]+2.6*e]),...ht],N[3]);poly(c,[...bas.map(q=>[q[0],q[1]+1.1*e]),...ht],N[2]);poly(c,[...bas.map(q=>[q[0],q[1]-.5*e]),...ht],N[1]);
    /* de larges plaques de jour, les creux des rangs d'ardoises */for(let i=0;i<7;i++){const z=-.04+.9*r(),u=.2+.62*r(),l=.12+.2*r(),d=.07+.09*r();poly(c,[toit(z,u),toit(z+l*.4,u+d),toit(z+l,u+d*.8),toit(z+l*1.1,u-.01),toit(z+l*.5,u-d*.4)],i%3?N[0]:N[2])}
    ligne(c,ht,'#fff6ee',1.6*e);c.restore();
    /* la rive du pignon : un boudin de neige sur chaque pente, plus épais au faîte */const o=-.055,b=3.4*e,so=Q(a/2,h+a*.62+1.5*e,o),dr=Q(a+b,h-b*1.1,o),ga=Q(-b,h-b*1.1,o),ri=(p,q,t0,t1,f)=>poly(c,[[p[0],p[1]-t0*e],[lp(p[0],q[0],.5),lp(p[1],q[1],.5)-t1*e*1.25],[q[0],q[1]-t1*e*.6],[q[0],q[1]+t1*e*.5],[lp(p[0],q[0],.45),lp(p[1],q[1],.45)+t1*e*.7],[p[0],p[1]+t0*e*.5]],f);
    ri(so,ga,2.6,2,N[3]);ri([so[0],so[1]-.7*e],[ga[0],ga[1]-.7*e],1.9,1.2,g>0?'#cfc4e2':'#fbe6e0');ri(so,dr,2.6,2,N[3]);ri([so[0],so[1]-.7*e],[dr[0],dr[1]-.7*e],1.9,1.2,N[0]);
    /* la cheminée */const C=(u,v)=>[bx+cw*u*g,by-ch+v*e];poly(c,[C(-.95,.6),C(-.85,-1.6),C(-.2,-2.9),C(.8,-3.2),C(1.5,-2),C(1.55,-.4),C(.5,.9)],N[2]);poly(c,[C(-.85,-.6),C(-.75,-1.7),C(-.2,-2.9),C(.8,-3.2),C(1.45,-2.1),C(.5,-1)],'#fbeae6');poly(c,[[bx-cw*1.2*g,by+3*e],[bx-cw*.5*g,by+.8*e],[bx+cw*.4*g,by+1.6*e],[bx+cw*1.5*g,by-.4*e],[bx+cw*1.9*g,by+2.4*e],[bx+cw*.3*g,by+4.6*e]],N[0]);
    /* le bourrelet soufflé contre les murs, coupé devant la porte */const pie=(p,q,m,s)=>{const H=[],K=[];for(let i=0;i<=m;i++){const u=i/m;H.push([lp(p[0],q[0],u),lp(p[1],q[1],u)-(1.4+2.6*r())*e*Math.sin(Math.PI*(.12+.8*u))]);K.unshift([lp(p[0],q[0],u),lp(p[1],q[1],u)+(1+1.2*Math.sin(Math.PI*u))*e*1.5])}poly(c,[...H,...K],s?'#e9d6e2':'#b6aad2');ligne(c,H,s?'#fff4ee':'#dccfe6',.8*e)};pie(Q(0,0,0),Q(a*.46,0,0),4,!jo);pie(Q(a*.9,0,0),Q(a,0,.98),8,jo)}
  /* une maison : x son bord gauche, y son pied, l sa largeur, g côté du long mur ; dessinée trois fois plus grand puis réduite ; ne : sous la neige, à l'aube. Rend ses fenêtres, sa cheminée et deux points de son toit pour la vie du village */
  function logis(c,x,y,l,sd,g,ne){const r=rnd(sd),k=1/3,s=l/49,w=l/k/1.06,x0=x/k,F=[],h0=w*(.43+.06*r()),TV=(q,v,a)=>TP(ne?RN:RV,q,v,a),toit=(z,u)=>{const a=w*.46,e=w/60,b=3.4*e,m=lp(a+b,a/2,u)+z*w*.6;return[g>0?x0+m:x0+w-m,y/k-lp(h0-b*1.1,h0+a*.62+1.5*e,u)-z*w*.12]};c.save();c.scale(k,k);const f=LB.vol.maison6(c,x0,y/k,w,h0,sd,.5,{d:g,R:ne?RN:RV}),e=w/60;if(ne)manteau(c,x0,y/k,w,h0,sd,g,toit);
    for(let i=0;i<2;i++){const a=(i?3.6:4.6)*e,h=(i?6:7)*e,[X,Y]=f[i],bi=i?-g*.2:0,q=(m,n)=>[X+m*a,Y+n*h+m*a*bi];/* encadrement de bois, tableau, carreaux, croisée, appui */
      poly(c,[q(-.72,-.66),q(.72,-.66),q(.72,.62),q(-.72,.62)],TV('corne',.12));poly(c,[q(-.5,-.5),q(.5,-.5),q(.5,.5),q(-.5,.5)],TV('lum',.45));poly(c,[q(-.5,-.1),q(.5,-.1),q(.5,.5),q(-.5,.5)],TV('lum',.72));ligne(c,[q(0,-.5),q(0,.5)],TV('corne',.16),1);ligne(c,[q(-.5,0),q(.5,0)],TV('corne',.16),1);poly(c,[q(-.86,.6),q(.86,.6),q(.86,.8),q(-.86,.8)],TV('pierre',.78));ligne(c,[q(-.7,-.68),q(.7,-.68)],TV('corne',.7),.9);
      F.push([(X-a/2)*k,(Y-h/2)*k,a*k,h*k])}
    c.restore();return{w:F,toit:[toit(.24,.46),toit(.85,.36)].map(q=>[q[0]*k,q[1]*k]),ch:[f.ch[0]*k,f.ch[1]*k],s,sol:[f[0][0]*k,y+4*e*k,17*e*k,5*e*k]}}
  /* la vie du village : les fenêtres vacillent ; une cheminée sur deux fume, un filet continu qui s'élargit, penche et se défait */
  function vie(c,V,t,fu){V.forEach((m,i)=>{const f=.5+.5*Math.sin(t*2.3+i*2.1)*Math.sin(t*1.1+i);c.globalAlpha=.4*f;for(const q of m.w)rect(c,...q,'#fff0c0');const a=m.nuit||0;if(a>0)for(const q of m.w){c.globalAlpha=a*.9;rect(c,...q,'#2b1a3a')}
      if(a<1){/* sa lueur au sol s'éteint avec elle */const [X,Y,U,V_]=m.sol,g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(255,190,110,.4)');g.addColorStop(1,'rgba(255,180,100,0)');c.save();c.globalAlpha=1-a;c.translate(X,Y);c.scale(U,V_);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}c.globalAlpha=1;if(i%2)return;
      const n=9,P=u=>[m.ch[0]+(u*u*19+Math.sin(t*.9+i-u*5)*2.6*u)*m.s,m.ch[1]-u*27*m.s,(1+5*Math.pow(u,.8))*m.s*(.86+.14*Math.sin(u*17-t*2+i))];
      for(const [col,d,q,al] of [[fu?fu[0]:'#5d3f62',0,1,.5],[fu?fu[1]:'#9a7288',-.32,.6,.42]])for(let j=0;j<n;j++){const a=P(j/n),b=P((j+1)/n);c.fillStyle=col;c.globalAlpha=al*Math.pow(1-j/n,1.2);poly(c,[[a[0]+(d-q)*a[2],a[1]],[b[0]+(d-q)*b[2],b[1]],[b[0]+(d+q)*b[2],b[1]],[a[0]+(d+q)*a[2],a[1]]],col)}c.globalAlpha=1})}
  const fanal=(()=>{let P=null;return(c,x,y,s,g)=>{if(!P)P=LB.vol.matieres6({T:TV,TAU,cl,lp,rn:LB.vol.rn,lg,poly,ligne,brise:ligne,piece:null,
      /* la cage de laiton, ses vitres et sa flamme */lanterne:(c,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);c.translate(0,31);poly(c,[[-14,-6],[-7,-17],[7,-17],[14,-6]],TV('laiton',.42));poly(c,[[-14,-6],[-7,-17],[-2,-17],[-5,-6]],TV('laiton',.7));poly(c,[[-10,-6],[10,-6],[8.6,12],[-8.6,12]],TV('lum',.62));poly(c,[[-5,-4],[5,-4],[4,11],[-4,11]],TV('lum',.95));for(const m of [-9.4,0,9.4])ligne(c,[[m,-6],[m*.9,12]],TV('laiton',.14),1.7);poly(c,[[-11,11],[11,11],[7,17],[-7,17]],TV('laiton',.34));c.restore()}}).poteau6;
    c.save();c.translate(x,y);c.scale(s*g,s);P(c,.8);c.restore();
    const X=x+40*s*g,Y=y-134*s;for(const [R,a] of [[34*s*3,.2],[34*s*1.3,.34]]){const q=c.createRadialGradient(X,Y,0,X,Y,R);q.addColorStop(0,'rgba(255,200,120,'+a+')');q.addColorStop(1,'rgba(255,180,100,0)');c.fillStyle=q;c.fillRect(X-R,Y-R,2*R,2*R)}
    c.save();c.translate(X,y+2);c.scale(150*s,34*s);const q=c.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(255,196,116,.5)');q.addColorStop(1,'rgba(255,184,104,0)');c.fillStyle=q;c.fillRect(-1,-1,2,2);c.restore()}})();
  const ROUTE=['rgba(38,20,48,.3)','#7d5668','#906677','#a27682','#9c717f','rgba(74,42,66,.42)','rgba(232,186,168,.3)','rgba(84,50,72,.34)','rgba(214,166,156,.34)','#3c274c','#cfa49c','rgba(190,136,142,.5)','rgba(44,24,56,.6)'],
    NEIGE=['rgba(52,42,98,.3)','#8f86b8','#a69cc8','#bdb0d4','#b4a8ce','rgba(74,64,124,.42)','rgba(255,238,232,.55)','rgba(92,82,142,.3)','rgba(255,240,236,.4)','#3b3464','#f6e6e6','rgba(170,150,190,.5)','rgba(48,40,86,.6)'];
  /* la route de terre : N ses points (départ, puis paires contrôle et arrivée), l0 et l1 sa largeur au départ et à l'arrivée ; deux ornières, une bosse d'herbe au milieu, des pierres et des touffes qui mordent les bords ; C ses tons (ROUTE, ou NEIGE : neige tassée) */
  function route(c,N,l0,l1,sd,C){C=C||ROUTE;const r=rnd(sd),P=[],n=(N.length-1)/2;for(let i=0;i<n;i++){const a=N[i*2],b=N[i*2+1],d=N[i*2+2];for(let j=i?1:0;j<=10;j++){const u=j/10,v=1-u;P.push([v*v*a[0]+2*u*v*b[0]+u*u*d[0],v*v*a[1]+2*u*v*b[1]+u*u*d[1]])}}
    const m=P.length-1,G=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(m,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,w=lp(l0,l1,i/m);return[-(b[1]-a[1])/l*w*.75,(b[0]-a[0])/l*w*.5+Math.abs(b[1]-a[1])/l*w*.1,w]}),q=(i,k)=>[P[i][0]+G[i][0]*k,P[i][1]+G[i][1]*k],at=(u,k)=>{const i=Math.min(m-1,u*m|0),f=u*m-i,a=q(i,k),b=q(i+1,k);return[lp(a[0],b[0],f),lp(a[1],b[1],f),lp(G[i][2],G[i+1][2],f)]},
      bande=(a,b,col,j,u0,u1)=>{const L=[],M=[];for(let i=Math.round((u0||0)*m);i<=Math.round((u1==null?1:u1)*m);i++){L.push(q(i,a+(r()-.5)*j));M.unshift(q(i,b+(r()-.5)*j))}poly(c,L.concat(M),col)};
    bande(-1.2,1.4,C[0],.12);bande(-1,1,C[1],.16);bande(-.9,.66,C[2],.12);bande(-.8,-.2,C[3],.1);bande(.1,.6,C[4],.1);
    /* les ornières, creusées : un bord d'ombre, un bord clair */for(const k of [-.56,.42]){bande(k-.12,k+.08,C[5],.05);bande(k+.08,k+.16,C[6],.05)}
    for(let i=0;i<m*2;i++){const [x,y,w]=at(r(),-.9+1.8*r()),l=w*(.1+.22*r());poly(c,[[x-l,y],[x-l*.2,y-l*.35],[x+l,y-l*.1],[x+l*.3,y+l*.3]],r()<.5?C[7]:C[8])}
    for(let i=0;i<m*3;i++){const g=r()<.5?1:-1,[x,y,w]=at(r(),g*(.95+.4*r())),l=w*(.09+.13*r());if(i%5<2){poly(c,[[x-l,y+l*.3],[x-l*.7,y-l*.6],[x+l*.2,y-l],[x+l,y-l*.1],[x+l*.8,y+l*.4]],C[9]);poly(c,[[x-l*.7,y-l*.6],[x+l*.2,y-l],[x+l*.5,y-l*.4],[x-l*.4,y-l*.15]],C[10])}
      else for(let j=0;j<4;j++){const a=(j-1.5)*.34+(r()-.5)*.2,h=w*(.16+.2*r());ligne(c,[[x+(j-1.5)*.5,y],[x+(j-1.5)*.5+Math.sin(a)*h,y-Math.cos(a)*h]],j%2?C[11]:C[12],.45)}}}
  /* falaise : prismes de roche côte à côte, chacun sa face et son flanc, gradins clairs. zone clippée p, boîte b */
  function falaise(c,p,b,sd,dir,C){const r=rnd(sd);c.save();c.clip(p);c.fillStyle=lg(c,0,b[1],0,b[1]+b[3],[[0,C[0]],[1,C[1]]]);c.fillRect(...b);
    for(let j=0;j<4;j++){const y=b[1]+b[3]*(j*.22-.05);for(let x=b[0]-20;x<b[0]+b[2]+20;){const w=18+r()*34,h=b[3]*(.3+r()*.35),q=y+r()*b[3]*.22,k=.32+r()*.2,xa=dir>0?x+w*(1-k):x+w*k;
        poly(c,dir>0?[[x,q+6],[xa,q],[xa+(r()-.5)*5,q+h],[x+(r()-.5)*6,q+h+14]]:[[xa,q],[x+w,q+6],[x+w,q+h+14],[xa,q+h]],r()<.5?C[2]:C[3]);
        poly(c,dir>0?[[xa,q],[x+w,q+7],[x+w-3,q+h*.8],[xa,q+h]]:[[x,q+7],[xa,q],[xa,q+h],[x+3,q+h*.8]],C[4]);
        if(j<1||r()<.22)poly(c,dir>0?[[x,q+6],[xa,q],[x+w,q+7],[xa-3,q+(j?7:10)]]:[[x,q+7],[xa,q],[x+w,q+6],[xa+3,q+(j?7:10)]],C[5]);x+=w*(.75+r()*.4)}}
    B(c,null,b,b[2]*b[3]/900|0,C[6]||'rgba(255,206,196,.08)',sd+3,1.4,34,4);B(c,null,b,b[2]*b[3]/900|0,'rgba(10,4,28,.16)',sd+4,1.7,44,6);c.restore()}
  /* cap de falaise : colonnes de roche qui suivent la crête (top = points), jusqu'au pied y1 ; face et flanc, dessus en pré ou neige */
  function cap(c,top,y1,sd,dir,C){const r=rnd(sd),f=x=>{for(let i=1;i<top.length;i++)if(x<=top[i][0]){const a=top[i-1],b=top[i],u=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*u}return top[top.length-1][1]},x0=top[0][0],x1=top[top.length-1][0];
    for(let x=x0;x<x1;){const w=Math.min(x1-x,14+r()*30),ya=f(x),yb=f(x+w),k=.3+r()*.25,xa=dir>0?x+w*(1-k):x+w*k,j=r()*5,n=r();poly(c,[[x,ya],[xa,f(xa)],[xa+(r()-.5)*4,y1+4],[x,y1+4]],dir>0?(n<.5?C[0]:C[1]):C[2]);poly(c,[[xa,f(xa)],[x+w,yb],[x+w,y1+4],[xa+(r()-.5)*3,y1+4]],dir>0?C[2]:(n<.5?C[0]:C[1]));
      const h=y1-ya;if(h>26)for(let q=0;q<2;q++){const y=ya+h*(.25+r()*.6);ligne(c,[[x+2,y],[xa-2,y+3+j],[xa-1,y+9+j]],'rgba(20,12,48,.35)',1.4);if(r()<.6)poly(c,dir>0?[[xa,y],[x+w-2,y+4],[x+w-3,y+h*.16],[xa,y+h*.2]]:[[x+2,y+4],[xa,y],[xa,y+h*.2],[x+3,y+h*.16]],C[3])}
      ligne(c,[[xa,f(xa)+3],[xa,y1]],'rgba(255,230,210,.28)',1);x+=w}
    const P2=tr([...top,[x1,y1+4],[x0,y1+4]]);c.save();c.clip(P2);let ym=1e9;top.forEach(q=>ym=Math.min(ym,q[1]));B(c,null,[x0,ym,x1-x0,y1-ym],(x1-x0)*(y1-ym)/700|0,'rgba(255,214,196,.08)',sd+3,1.45,30,4);c.fillStyle=lg(c,0,y1-46,0,y1,[[0,'rgba('+C[5]+',0)'],[1,'rgba('+C[5]+',.75)']]);c.fillRect(x0,y1-46,x1-x0,52);c.restore();
    const e=top.map(q=>[q[0],q[1]-5]),g=top.slice().reverse().map((q,i)=>[q[0],q[1]+4+(i%2?5:0)]);poly(c,[...e,...g],C[4]);ligne(c,e,C[6]||'rgba(255,244,230,.9)',2)}
  /* bouffée mate : boule de fumée à trois tons, éclairée d'un côté (d), ventre chaud (v) */
  const bouffee=(n,col,lit,om,ventre,d,sd)=>spr(n,160,140,c=>{const r=rnd(sd),L=[];for(let i=0;i<11;i++){const a=i/11*TAU,q=.55+r()*.45;L.push([80+Math.cos(a)*38*q,72+Math.sin(a)*26*q,20+r()*13])}L.push([80,70,34],[62,72,30],[98,72,30]);const p=new Path2D();L.forEach(([x,y,s])=>{p.moveTo(x+s,y);p.arc(x,y,s,0,TAU)});
      c.fillStyle=col;c.fill(p);c.save();c.clip(p);L.forEach(([x,y,s],i)=>{if(i%2)return;c.fillStyle=om;c.beginPath();c.arc(x-d*s*.25,y+s*.45,s*.9,0,TAU);c.fill()});L.forEach(([x,y,s])=>{c.fillStyle=lit;c.beginPath();c.arc(x+d*s*.42,y-s*.42,s*.5,0,TAU);c.fill()});if(ventre){c.fillStyle=ventre;c.beginPath();c.ellipse(80,126,70,30,0,0,TAU);c.fill()}c.restore()},LB.dpr*.8);
  /* poussière du choc : bouffées mates qui roulent au sol et se vident ; u avancement */
  function poussiere(c,x,y,u,n,sd,sp,noms){if(u<=0||u>=1)return;const r=rnd(sd),e=1-(1-u)*(1-u);for(let i=0;i<n;i++){const dir=i%2?1:-1,q=r(),d=(24+q*230)*sp*e,h=r()*r()*46*e*sp,s=(11+r()*25)*sp*(.45+e*.55)*(1-u*u*u);if(s<3)continue;const S_=S[noms[i%noms.length]];c.globalAlpha=Math.min(1,(1-u)*2.4);c.drawImage(S_.e||S_,x+dir*d-s*1.25,y-h-s*1.05,s*2.5,s*1.8)}c.globalAlpha=1}
  /* éclats de pierre à deux faces, qui tournent et retombent ; ceux qui touchent le sol (sol = y) y restent */
  function eclats(c,x,y,u,n,sd,K){if(u<=0)return;const r=rnd(sd);for(let i=0;i<n;i++){const vx=(r()-.5)*420*(K.v||1),vy=-(120+r()*320)*(K.v||1),s=3+r()*8,w=r()*9-4.5,ys=K.sol+r()*30,tf=(-vy+Math.sqrt(vy*vy+4*520*(ys-y)))/(1040),q=Math.min(u,tf);if(u>=tf&&K.vide)continue;const X=x+vx*q,Y=y+vy*q+520*q*q;c.save();c.translate(X,Y);c.rotate(u<tf?u*w:Math.round(tf*w));poly(c,[[-s*.6,s*.3],[-s*.4,-s*.4],[s*.35,-s*.5],[s*.65,s*.1],[s*.2,s*.45]],K.om||'#3a2440');poly(c,[[-s*.4,-s*.4],[s*.35,-s*.5],[s*.65,s*.1],[0,-s*.05]],K.cl||'#b27a7e');c.restore()}}
  /* téléphone en paysage : la légende est posée sur le bas de l'image (trois lignes : dès y = 413) ; les plans dont les pieds descendent plus bas se remontent */
  const legende=()=>document.documentElement.classList.contains('cine-land');
  const foret=(c,x0,x1,y,h,pas,sd,dir,col,lit,ne)=>{const r=rnd(sd);for(let x=x0;x<x1;x+=pas*(.5+r()))sapin(c,x,(typeof y==='function'?y(x):y)+r()*4,h*(.6+r()*.7),col,dir,sd+(x|0)+300,lit)};
  return{XA,XB,scene,cal,put,spr,plan,etoiles,scint,brosse,voile,crete,onde,logis,vie,fanal,route,NEIGE,falaise,cap,bouffee,poussiere,eclats,foret,legende,vide,S:()=>S}})();
/* ---------- le sommet du Clocher en plan fixe : tableau final de la phase III (49, de nuit) et outro 1 (88, à l'aube) ----------
   Mêmes pierres qu'en combat (BEL3.pieces), abîmées par l'ultime (DEGATS), terrasse au cadrage du combat, à l'échelle de la statue (combat) ; DT : de combien elle descend ; le fanal brûle.
   o = {fond(c) : ciel et lointain ; beff [x, y, s] : pivot de la cloche et échelle ; voileBeff, voileSol : teinte de l'heure, ombre de la statue ; robe : tons de la cloche ; main [x, y] : zone cuite plus fine pour le gros plan ; feu {vent, h} : le vent couche les flammes (0 à 1), h leur hauteur} */
const SOMMET=(()=>{
  const {rect,oiseaux}=DK,{XA,XB}=CK,DT=42,SOL=452,FX=150,CL=BEL3.pieces,XW=XB-XA;
  const au=(c,o,fn)=>{c.save();c.beginPath();c.rect(XA,-120,XW,760);c.clip();c.translate(o.beff[0],o.beff[1]);c.scale(o.beff[2],o.beff[2]);c.translate(-398,-108);fn(c);c.restore()};
  const beffroi=(c,o)=>{au(c,o,x=>DEGATS.avec(2,()=>CL.beffroi(x)));if(o.voileBeff){c.save();c.globalCompositeOperation='source-atop';o.voileBeff(c);c.restore()}};
  /* la poutre de façade, ses glaçons : devant la cloche, à la même heure */
  const poutre=(c,o)=>{au(c,o,CL.devant);if(o.voileBeff){c.save();c.globalCompositeOperation='source-atop';o.voileBeff(c);c.restore()}};
  /* o.stat [x, échelle] : où pose la statue. Le sol défoncé, la masse, les morceaux et les dalles dressées du combat y sont à leur place autour d'elle (FINV.reste, 49-p3-fin.js) */
  const combat=(c,o,fn)=>{const k=o.stat[1]/C3;c.save();c.translate(o.stat[0],SOL);c.scale(k,k);c.translate(-BX-C3X,-DECK);fn(c);c.restore()};
  const trou=c=>{const M=c.getTransform().inverse(),e=LB.da.mk(c.canvas.width,c.canvas.height);e.getContext('2d').drawImage(c.canvas,0,0);CASSE.sol(c,{...TRACES.m('e3'),src:x=>{x.save();x.transform(M.a,M.b,M.c,M.d,M.e,M.f);x.drawImage(e,0,0);x.restore()}});LB.mem.zero(e)};
  const teinte=(c,o)=>{if(o.voileSol){c.save();c.globalCompositeOperation='source-atop';o.voileSol(c);c.restore()}};
  /* la terrasse au cadrage du combat, prolongée à droite, où la statue l'a décalée */
  const sol=(c,o)=>{combat(c,o,c=>{DEGATS.avec(2,()=>CL.terrasseLarge(c,150));trou(c)});teinte(c,o)};
  /* la masse et les morceaux de son corps : à part, la lumière du fanal est posée sur le sol, dessous */
  const chute=(c,o)=>{combat(c,o,FINV.reste.derriere);teinte(c,o)};
  /* le beffroi : de près (z0, début du plan), à sa place du combat, pour que le fondu ne montre rien en double ; la caméra recule, il gagne sa place du tableau */
  const vers=(o,z)=>{const k=o.stat[1]/C3,q=LB.da.ez((z-1.04)/(o.z0-1.04)),l=LB.da.lp,B=[o.stat[0]+(BELL[0]-BX-C3X)*k,SOL+(BELL[1]-18-DECK)*k,DK.T.p3.recul.s*k];return o.beff.map((v,i)=>l(v,B[i],q))};
  /* z : zoom de la caméra (déjà posée) ; ang : angle de la cloche */
  function draw(c,t,z,ang,o){const S=CK.S();
    CK.put(c,'fond',[XA,-60,XB,430],o.fond);if(!reduce)oiseaux(c,DK.T.p3.birds,t,'rgba(50,40,86,.8)');
    const b=vers(o,z),B=o.beff,la=f=>{c.save();c.translate(b[0],b[1]);c.scale(b[2]/B[2],b[2]/B[2]);c.translate(-B[0],-B[1]);f();c.restore()},[u0,v0,u1,v1]=CL.DEVB;la(()=>CK.put(c,'beff',[XA,-60,B[0]+224*B[2],B[1]+322*B[2]],c=>beffroi(c,o)));
    {const r=R;R={time:t};au(c,{beff:b},c=>CL.vieBeff(c,t));c.save();c.translate(b[0],b[1]);c.scale(b[2],b[2]);c.translate(-BELL[0],-BELL[1]+18);CL.cloche(c,ang,1,S.clo||(S.clo=CL.spCloche(o.robe,0,1.5)));c.restore();R=r}
    la(()=>CK.put(c,'poutre',[B[0]+(u0-398)*B[2],B[1]+(v0-108)*B[2],B[0]+(u1-398)*B[2],B[1]+(v1-108)*B[2]],c=>poutre(c,o)));{const r=R;R={time:t};au(c,{beff:b},c=>CL.vieDevant(c,t));R=r}
    CK.put(c,'sol',[XA,300,XB,600],c=>sol(c,o));
    if(z>1.3){const [x,y]=o.main;c.save();c.globalAlpha=Math.min(1,(z-1.3)/.4);CK.put(c,'pres',[x-140,y-96,x+176,y+88],c=>sol(c,o),2.3);c.restore()}
    /* le fanal du Clocher, allumé : feu mat, lumière posée sur les dalles */
    const N=S.nap||(S.nap=LB.da.nappe(CL.dalles,FX+20,428,250,52,['rgba(255,176,96,.42)','rgba(246,140,88,.27)','rgba(224,112,104,.15)'],{y0:362,y1:454}));
    c.globalAlpha=reduce?.9:.86+.1*Math.sin(t*7)*Math.sin(t*4.3);c.drawImage(N.e,N.x,N.y+DT,N.w,N.h);c.globalAlpha=1;
    CK.put(c,'chute',[o.stat[0]-470,SOL-150,o.stat[0]+330,SOL+60],c=>chute(c,o),1.5);
    c.save();c.translate(FX-FANAL3[0],SOL-FANAL3[1]-6);KT.pose(c,CK.cal('fanal',[24,326,112,448],CL.fanal));c.restore();
    const y=SOL-90,{vent:V,h:FH}=o.feu||{vent:0,h:1};c.save();c.translate(FX,y);c.transform(1,0,-1.5*V-.12*V*Math.sin(t*31),1,0,0);c.translate(-FX,-y);[[0,20,58,2,0],[-11,11,34,-4,1.7],[12,11,38,5,3.1]].forEach(([dx,w,hh,l,ph])=>LB.fx.flamme(c,FX+dx,y+2,w*(1+.15*V),hh*FH*(1+(reduce?0:.08*Math.sin(t*9+ph))),l+(reduce?0:4*Math.sin(t*2.3+ph)),reduce?ph:t*9+ph));c.restore();if(!reduce)LB.fx.braises(c,{n:9,life:2.2,rise:120,spread:26},t,FX+46*V,y-30+12*V,.9,3,31);c.globalAlpha=1;
    rect(c,FX-28,y-1,56,5,'#4a3244');rect(c,FX-28,y-1,56,1.6,'#ffc48a')}
  /* les dalles dressées, devant la statue */
  const devant=(c,o)=>CK.put(c,'devant',[o.stat[0]-460,SOL-70,o.stat[0]+460,SOL+70],c=>{combat(c,o,FINV.reste.devant);teinte(c,o)},2);
  return{draw,devant,DT,SOL}})();
