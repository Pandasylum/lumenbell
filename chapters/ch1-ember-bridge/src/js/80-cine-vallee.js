/* ---------- la vallée du Clocher, pièces de l'intro (80) reprises par la fin (88) : sapins de près, pré, falaise de colonnes, piton, Clocher, congère ----------
   Chaque pièce a les tons du soir (intro) par défaut ; la fin lui donne les siens. Tout est cuit dans les calques de CK. */
const VALLEE=(()=>{
  const {TAU,rnd,lg,rect,poly}=DK,{ligne}=KT,{cl,lp}=LB.da;
  const SAPIN=['#0f0820','#271739','#8f637a'],HERBE=['rgba(20,9,36,.12)','#3a2648','#b98a94','rgba(214,158,154,.34)','rgba(30,16,46,.42)'],
    SOIR={mur:['#22163a','#5f4668','#d8a8a6'],toit:['#1a1230','#4a3a5e','#c39fb0'],neige:['#8d7ba6','#cfb9cf','#fbeef0'],cong:['#8a76a4','#c8b0ca','#fbeef0']};
  /* un sapin de près : des étages de branches écartées, qui retombent puis relèvent le bout ; on voit le ciel entre deux étages, le côté de la lune prend un peu de jour */
  function pin(c,x,y,h,r,d,PA){PA=PA||SAPIN;const n=5+(h>60?2:h>34?1:0),pe=(r()-.5)*h*.03,X0=v=>x+pe*v;poly(c,[[x-h*.02,y+2],[x-h*.006,y-h*.9],[X0(1),y-h],[x+h*.006,y-h*.9],[x+h*.02,y+2]],PA[0]);
    for(let i=0;i<n;i++){const u=i/n,yy=y-h*(.1+.8*u),w=h*(.25*Math.pow(1-u,.8)+.012)*(.82+.4*r()),H=h*(.2-.06*u),cx=X0(u),m=Math.max(4,Math.round(8-4*u));
      poly(c,[[cx-w*.62,yy-h*.004],[cx-w*.3,yy-H*.42],[cx,yy-H],[cx+w*.3,yy-H*.42],[cx+w*.62,yy-h*.004],[cx+w*.2,yy-h*.02],[cx-w*.25,yy-h*.016]],PA[0]);
      for(let k=0;k<m;k++){const v=(k+.15+.7*r())/m*2-1,a=Math.abs(v),e=(.75+.4*r()),X=cx+v*w*e,Y=yy+h*.03*a*e-h*.004,k0=cl(.2+.32*v*d+.12*u+(r()-.5)*.26),g=Math.sign(v)||1,q=h*(.011+.008*r());
        poly(c,[[cx+v*w*.12,yy-H*(.62-.3*a)],[cx+v*w*.55,yy-H*.2+h*.01*a],[X-g*q*.8,Y-q*.9],[X,Y-q*1.3],[X-g*q*1.6,Y+q*.7],[cx+v*w*.5,yy+h*.012*a+q*.5],[cx+v*w*.2,yy-H*.12]],BRP.ton(PA,k0))}}
    poly(c,[[X0(1)-h*.012,y-h*.88],[X0(1),y-h*1.02],[X0(1)+h*.012,y-h*.88]],PA[1])}
  function pins(c,x0,x1,y,h,pas,sd,d,PA){const r=rnd(sd);for(let x=x0;x<x1;x+=pas*(.5+r()))pin(c,x,(typeof y==='function'?y(x):y)+r()*4,h*(.6+r()*.7),r,d,PA)}
  /* l'herbe et les cailloux d'une pente (P : son contour) : touffes en éventail, petites dans le fond, pierres au dos clair, creux sombres */
  function pre(c,P,z,n,sd,k,C){C=C||HERBE;const r=rnd(sd);c.save();c.clip(P);for(let i=0;i<n;i++){const v=Math.sqrt(r()),x=lp(z[0],z[2],r()),y=lp(z[1],z[3],v),s=k*(.5+v*.8);if(i%9===0){c.fillStyle=C[0];c.beginPath();c.ellipse(x,y,26*s*(1+r()),2.6*s,-.1,0,TAU);c.fill()}
      if(i%7===0){const w=(2+3*r())*s;poly(c,[[x-w,y],[x-w*.6,y-w*.7],[x+w*.2,y-w*.95],[x+w,y-w*.2],[x+w*.9,y+w*.15]],C[1]);poly(c,[[x-w*.6,y-w*.7],[x+w*.2,y-w*.95],[x+w*.35,y-w*.45],[x-w*.5,y-w*.3]],C[2])}
      else for(let j=0;j<5;j++){const a=(j-2)*.28+(r()-.5)*.2,l=(3+3*r())*s;ligne(c,[[x+(j-2)*.6*s,y],[x+(j-2)*.6*s+Math.sin(a)*l,y-Math.cos(a)*l]],j%2?C[3]:C[4],.7*s+.2)}}c.restore()}
  /* falaise de colonnes : chaque colonne a sa face au jour et son flanc à l'ombre, rompues en tambours ; les cassures ont une lèvre claire, des éclats manquent, des marches portent des gravats. d : côté de la lune */
  function colonnes(c,P,b,sd,d,pal){const r=rnd(sd),T=k=>BRP.ton(pal,cl(k));c.save();c.clip(P);rect(c,...b,T(.05));const bas=y=>.3*cl((y-b[1])/b[3]);
    for(let j=0;j<5;j++){for(let x=b[0]-16;x<b[0]+b[2]+16;){const w=13+r()*22,y0=b[1]+b[3]*(j*.19-.08)+r()*b[3]*.2,h=b[3]*(.34+r()*.3),k=.52+r()*.2,xa=d<0?x+w*k:x+w*(1-k),kc=.02*j+(r()-.5)*.1;
        for(const f of [0,1]){const jr=(f===0)===(d<0),xl=f?xa:x,xr=f?x+w:xa,pt=f?-1:1;let y=y0,m=jr?.5:.17;const by=X=>f?(X-xa)/(x+w-xa)*5:(1-(X-x)/(xa-x))*5;while(y<y0+h){const e=Math.min(y0+h,y+13+r()*30),kk=m+kc+(r()-.5)*.13-bas(y),i1=r()*1.2;
              poly(c,[[xl,y+by(xl)],[xr,y+by(xr)],[xr-i1*.4,e+by(xr)+.4],[xl+i1*.4,e+by(xl)+.4]],T(kk));
              /* méplats, coulure */for(let g=0;g<2;g++){const u=lp(xl,xr,.12+.5*r()),v=lp(y,e,.1+.5*r()),l=(xr-xl)*(.2+.25*r()),t=(e-y)*(.2+.3*r());poly(c,[[u,v+by(u)],[u+l,v+t*.2+by(u+l)],[u+l*.7,v+t+by(u)],[u+l*.1,v+t*.7+by(u)]],T(kk+(r()<.5?.06:-.06)))}
              if(e<y0+h&&r()<.8){ligne(c,[[xl,e+by(xl)],[lp(xl,xr,.5),e+by((xl+xr)/2)+(r()-.5)*1.4],[xr,e+by(xr)]],'rgba(12,5,26,.5)',.8);ligne(c,[[xl+1,e+1+by(xl)],[lp(xl,xr,.4+.5*r()),e+1+by((xl+xr)/2)]],T(kk+.2),.6);if(r()<.35)poly(c,[[xr,e+by(xr)-4],[xr,e+by(xr)+3],[xr-3-3*r(),e+by(xr)]],T(kk-.16))}y=e}}
        /* l'arête et le dessus */for(let y=y0+3,i=0;y<y0+h;y+=14+r()*12)ligne(c,[[xa,y],[xa,y+7+r()*9]],T(.8-bas(y)*1.3),.8);
        const dx=d<0?4:-4;poly(c,[[x,y0+5],[xa,y0],[x+w,y0+5],[xa+dx*.6,y0+(j?7:8)]],T(.86-bas(y0)));poly(c,[[x,y0+5],[xa+dx*.6,y0+(j?7:8)],[lp(x,xa,.6),y0+4.4]],T(.74-bas(y0)));if(r()<.5)poly(c,[[xa-2,y0+4],[xa-.6,y0+1.6],[xa+1.8,y0+2.4],[xa+2,y0+4.6]],T(.4));x+=w*(.72+r()*.34)}}
    c.fillStyle=lg(c,0,b[1]+b[3]*.55,0,b[1]+b[3],[[0,'rgba(22,11,38,0)'],[1,'rgba(22,11,38,.75)']]);c.fillRect(...b);c.restore()}
  /* le Clocher, but du voyage : fût rond bâti comme les tours du combat, corbeaux, grande baie ouverte où la cloche se devine à contre-jour, large toit d'ardoises enneigé. Dessiné trois fois plus grand que sa place, pied à (0, 0), lune à gauche */
  function clocher(c,C){C=C||SOIR;const q=rnd(932),O=BRP.O(...C.mur),TO=C.toit,NE=C.neige,P2=1.5708,jour=t=>cl(.14+.66*Math.pow(cl(.5+.52*Math.cos(t+1.0)),2)),B2=-262,HT=-346;
    const fut=(ya,yb,hw,h,cr)=>{const n=Math.ceil((yb-ya)/h),P=(t,y)=>[hw(y)*Math.sin(t),y+cr*Math.cos(t)],L=[];for(let i=0;i<=12;i++)L.push(P(-P2+Math.PI*i/12,yb));for(let i=12;i>=0;i--)L.push(P(-P2+Math.PI*i/12,ya));poly(c,L,BRP.ton(O.pal,.06));
      for(let i=0;i<n;i++){const a=ya+i*h,b=Math.min(yb,a+h);let t=-1.75-(i%2)*.24-q()*.1;while(t<P2){const d=.4+.24*q(),t0=t+.016,t1=t+d-.016;t+=d;if(t1<-P2||t0>P2)continue;const A=Math.max(-P2,t0),D=Math.min(P2,t1);if(D-A<.06)continue;LB.pierre(c,(u,v)=>P(lp(A,D,u),b-.7-(b-a-1.4)*v),Math.max(5,hw(a)*(Math.sin(D)-Math.sin(A))),b-a,cl(jour((A+D)/2)+(q()-.5)*.13),q,-1,O)}}};
    /* la lumière de la baie dans l'air du soir */{const g=c.createRadialGradient(0,-300,10,0,-300,150);g.addColorStop(0,'rgba(255,190,110,.34)');g.addColorStop(1,'rgba(255,170,90,0)');c.fillStyle=g;c.fillRect(-150,-450,300,300)}
    fut(-240,0,y=>50+6*(y+240)/240,17,6);
    /* l'ombre du couronnement, deux meurtrières */for(let i=0;i<5;i++)poly(c,[[-51,-242],[51,-242],[51,-226+i*6],[0,-214+i*6],[-51,-230+i*4]],'rgba(12,5,24,.12)');for(const [x,y] of [[-14,-168],[16,-92]]){rect(c,x-5,y-2,10,27,BRP.ton(O.pal,.62));rect(c,x-2.4,y,4.8,23,'#120a1e');rect(c,x-4.4,y,1.2,23,'rgba(255,220,196,.4)')}
    /* corbeaux, corniche */for(let i=0;i<9;i++){const t=-1.36+2.72*i/8,x=60*Math.sin(t),y=-244+5*Math.cos(t),l=2+4*Math.cos(t),k=jour(t);poly(c,[[x-l,y-8],[x+l,y-8],[x+l*.9,y+3],[x,y+12],[x-l*.8,y+6]],BRP.ton(O.pal,k*.8));poly(c,[[x-l,y-8],[x-l*.3,y-8],[x-l*.3,y+8],[x-l*.8,y+6]],BRP.ton(O.pal,cl(k+.2)))}
    fut(B2+2,-249,()=>64,11,6);poly(c,Array.from({length:25},(_,i)=>{const t=i/24*TAU;return[64*Math.cos(t),B2+2+6*Math.sin(t)]}),BRP.ton(O.pal,.86));
    /* la chambre de la cloche */fut(HT,B2+2,()=>49,14,5);
    const baie=(x,w,y0,y1)=>{const p=new Path2D();p.moveTo(x-w,y1);p.lineTo(x-w,y0+w*.95);p.quadraticCurveTo(x-w*.9,y0+w*.12,x,y0);p.quadraticCurveTo(x+w*.9,y0+w*.12,x+w,y0+w*.95);p.lineTo(x+w,y1);p.closePath();return p},feu=[[0,'#ffd98c'],[.55,'#ffb458'],[1,'#d9793a']];
    /* les baies des côtés, vues de biais */for(const s of [-1,1]){const p=baie(s*40,4.6,-326,B2);c.fillStyle='#1d1026';c.fill(baie(s*40,6.6,-330,B2));c.fillStyle=lg(c,0,-326,0,B2,feu);c.fill(p)}
    /* la grande : encadrement de claveaux, tableau éclairé, lumière au fond, cloche à contre-jour */c.fillStyle='#1a0e22';c.fill(baie(0,29,-342,B2+5));const Q=u=>{const t=Math.PI*(1-u);return[Math.cos(t),Math.sin(t)]};for(let i=0;i<9;i++){const a=(i+.05)/9,b=(i+.95)/9;LB.pierre(c,(u,v)=>{const [x,y]=Q(lp(a,b,u)),R=lp(21.5,29.5,v);return[x*R,-311-y*R*1.06]},9,8,.66-.3*(a+b)/2+(q()-.5)*.08,q,-1,O)}
    for(const s of [-1,1])for(let i=0;i<4;i++)LB.pierre(c,(u,v)=>[s<0?lp(-29.5-(i%2)*3,-21.5,u):lp(21.5,29.5+(i%2)*3,u),B2+4-12.6*i-12*v],9,12,s<0?.68:.38,q,-1,O);
    const G=baie(0,21,-333,B2+4);c.save();c.clip(G);c.fillStyle=lg(c,0,-333,0,B2+4,feu);c.fillRect(-24,-336,48,82);{const g=c.createRadialGradient(0,-288,2,0,-288,34);g.addColorStop(0,'rgba(255,246,208,.95)');g.addColorStop(1,'rgba(255,226,150,0)');c.fillStyle=g;c.fillRect(-30,-336,60,80)}
      poly(c,[[21,-340],[21,B2+5],[15,B2+1],[15,-314],[10,-326],[0,-331],[0,-340]],'#a8562f');for(let y=-320;y<B2;y+=12)ligne(c,[[15,y],[21,y+1]],'rgba(60,22,26,.6)',1);
      /* joug, cloche, battant */rect(c,-20,-323,36,5,'#4a2430');rect(c,-3.4,-319,6.4,5,'#4a2430');c.fillStyle='#54283a';c.beginPath();c.moveTo(-5,-314);c.quadraticCurveTo(0,-318,5,-314);c.quadraticCurveTo(8,-306,8.6,-296);c.quadraticCurveTo(9.4,-287,14.4,-281);c.lineTo(-14.4,-281);c.quadraticCurveTo(-9.4,-287,-8.6,-296);c.quadraticCurveTo(-8,-306,-5,-314);c.fill();c.fillStyle='#3a1a2c';c.beginPath();c.ellipse(0,-281,14.4,2.6,0,0,TAU);c.fill();c.beginPath();c.arc(0,-276.4,3.2,0,TAU);c.fill();
      ligne(c,[[-5.4,-312],[-8.2,-298],[-11.4,-285]],'rgba(255,206,130,.85)',1.4);ligne(c,[[-9.6,-290],[8.8,-290]],'rgba(255,190,110,.3)',.9);
      /* garde-corps */rect(c,-22,-268,44,2.4,'#3d1e2c');for(let x=-18;x<20;x+=6)rect(c,x,-268,1.8,14,'#3d1e2c');c.restore();
    /* l'ombre du toit sur les pierres */c.fillStyle=lg(c,0,HT,0,HT+16,[[0,'rgba(12,5,24,.6)'],[1,'rgba(12,5,24,0)']]);c.fillRect(-49,HT,98,17);
    /* le toit : rangs d'ardoises, la neige tenue sur le haut, en langues */const YB=HT+3,YH=-462,pr=v=>[v>.86?lp(60,74,(v-.86)/.14):60*Math.pow(v/.86,1.12),lp(YH,YB,v)],NR=17;c.fillStyle='#140b22';c.beginPath();c.ellipse(0,YB,74,8,0,0,TAU);c.fill();
    for(let j=NR-1;j>=0;j--){const A=pr((j+1.1)/(NR+.1)),D=pr(j/(NR+.1)),m=Math.max(3,Math.round(A[0]/3.1)),cu=A[0]*.1;for(let i=-1;i<m;i++){const o=j%2?.5:0,t0=Math.max(-P2,-P2+Math.PI*(i+o)/m),t1=Math.min(P2,-P2+Math.PI*(i+o+1)/m);if(t1<=t0)continue;const M=(t0+t1)/2,F=(t,b,z)=>[b[0]*Math.sin(t),b[1]+z*Math.cos(t)],a=F(t0,A,cu),b=F(t1,A,cu),d=F(t1,D,cu*.8),e=F(t0,D,cu*.8),mi=[(a[0]+b[0])/2,(a[1]+b[1])/2+1.6],nv=j/NR<.4+.16*Math.sin(M*5+1)+.1*Math.sin(M*11)+(q()-.5)*.05,k=cl(jour(M)*1.1+(q()-.5)*(nv?.08:.16));
        const co=BRP.ton(nv?NE:TO,k);poly(c,[a,mi,b,d,e],co);if(nv){c.strokeStyle=co;c.lineWidth=.9;c.stroke()}else{ligne(c,[a,mi,b],'rgba(12,5,24,.45)',1);if(M<0)ligne(c,[[a[0],a[1]-1.4],[mi[0],mi[1]-1.4]],'rgba(255,220,196,'+.4*k+')',.8)}}}
    {const L=[];for(let i=0;i<=8;i++){const t=-P2+1.9*i/8;L.push([74*Math.sin(t),YB+7.4*Math.cos(t)])}ligne(c,L,'rgba(255,226,206,.75)',1.6)}
    rect(c,-1.4,-486,2.8,26,'#2a1a38');rect(c,-1.4,-486,1,26,'#c9a6b8');c.fillStyle='#4a3458';c.beginPath();c.arc(0,-466,4,0,TAU);c.fill();c.fillStyle='#e6c0c0';c.beginPath();c.arc(-1.4,-467.4,1.4,0,TAU);c.fill()}
  /* la neige accrochée au pied du Clocher : une congère à facettes, creusée contre le mur, qui coule entre les colonnes de la falaise ; (0, 0) pied du mur */
  function congere(c,C){C=C||SOIR;const r=rnd(417),O=BRP.O(...C.cong),T=k=>BRP.ton(O.pal,cl(k)),H=[[-44,3],[-37,-.5],[-29,-3.6],[-20,-5.6],[-11,-4.4],[-3,-2.6],[6,-3.4],[15,-5.8],[24,-4.2],[33,-2.4],[42,1],[50,5]],B=H.map(([x,y],i)=>[x*1.04,6.5+2.6*Math.sin(i*1.9)+(i%3===1?4+3*r():0)]);
    c.fillStyle='rgba(30,14,46,.4)';poly(c,[...H.map(([x,y])=>[x,y+2]),...B.map(([x,y])=>[x+1,y+2.6]).reverse()],C.caillou?'rgba(10,14,48,.4)':'rgba(30,14,46,.4)');
    for(let i=0;i<H.length-1;i++){const a=H[i],b=H[i+1],d=B[i+1],e=B[i],u=.3+.2*r(),g=[lp(a[0],e[0],u)+1,lp(a[1],e[1],u)],h=[lp(b[0],d[0],u)+1,lp(b[1],d[1],u)],j=.98-.032*i,F=(L,k)=>{poly(c,L,T(k));c.strokeStyle=T(k);c.lineWidth=.35;c.stroke()};F([a,b,h,g],j+(r()-.5)*.1);const M=[lp(g[0],d[0],.5),lp(g[1],d[1],.55)];F([g,h,M],j-.2);F([h,d,M],j-.42);F([d,e,M],j-.52);F([e,g,M],j-.3)}
    ligne(c,H.slice(0,8),'rgba(255,248,240,.9)',.6);
    /* des pierres qui percent, des grains */for(const [x,y,l] of [[-33,3,2.6],[27,2.4,3],[9,4,2]]){poly(c,[[x-l,y+l*.4],[x-l*.6,y-l*.6],[x+l*.3,y-l*.8],[x+l,y+l*.3]],C.caillou?C.caillou[0]:'#3a2850');poly(c,[[x-l*.6,y-l*.6],[x+l*.3,y-l*.8],[x+l*.4,y-l*.3],[x-l*.4,y-l*.1]],C.caillou?C.caillou[1]:'#a98aa4')}
    /* l'ombre du fût, serrée au contact */for(let i=0;i<4;i++){c.fillStyle=C.caillou?'rgba(36,48,98,.14)':'rgba(52,30,74,.14)';c.beginPath();c.ellipse(3+i*1.6,0,19+i*2,2+i*.7,0,0,TAU);c.fill()}}
  /* un piton isolé de la même falaise : ses colonnes montent en gradins jusqu'au replat, la neige tient sur chaque marche. (x, y) milieu du replat, k sa taille, d côté du jour ; C : {roc, neige} trois tons chacun, brume (rvb) l'air où son pied se perd */
  function piton(c,x,y,k,sd,d,C){const r=rnd(sd*13+5),M=[],T=u=>BRP.ton(C.neige,cl(u));
    for(const s of [-1,1]){let X=36,Y=0;const N=[];while(Y<230){const dy=(9+24*r())*(1+Y/170),l=(7+9*r())*(1+Y/260);N.push([s*X,Y,s*(X+l),Y+dy]);X+=l;Y+=dy}M.push(N)}
    const P=new Path2D(),bord=N=>N.flatMap(([a,b,e,f])=>[[a,f+2],[e,f-1]]);const G=bord(M[0]),D=bord(M[1]);[[-36,0],...G,[G[G.length-1][0],420],[D[D.length-1][0],420],...D.slice().reverse(),[36,0]].forEach((q,i)=>i?P.lineTo(...q):P.moveTo(...q));P.closePath();
    c.save();c.translate(x,y);c.scale(k,k);colonnes(c,P,[-210,-14,420,330],sd,d,C.roc);
    c.fillStyle=lg(c,0,70,0,230,[[0,'rgba('+C.brume+',0)'],[1,'rgba('+C.brume+',.8)']]);c.fill(P);
    /* la neige des marches : un coussin à facettes, sa coulée entre deux colonnes */
    const neige=(a,b,yy,e)=>{const n=Math.max(3,Math.round((b-a)/7)),H=[],B=[];for(let i=0;i<=n;i++){const u=i/n;H.push([lp(a,b,u),yy-e*(.35+.9*Math.sin(Math.PI*(.1+.8*u)))-r()*e*.35]);B.push([lp(a,b,u),yy+e*(.35+.5*r())+(r()<.3?e*(1+1.6*r()):0)])}
      for(let i=0;i<n;i++){const u=d>0?(i+.5)/n:1-(i+.5)/n,m=[lp(H[i][0],H[i+1][0],.5),lp(H[i][1],B[i][1],.5)];poly(c,[H[i],H[i+1],B[i+1],B[i]],T(.3+.2*u));poly(c,[H[i],H[i+1],m],T(.74+.24*u));poly(c,[H[i+1],B[i+1],m],T((d>0?.5:.3)+.2*u))}};
    for(const N of M)for(const [a,,e,f] of N)if(f<240)neige(Math.min(a,e)-1.5,Math.max(a,e)+1.5,f,2.6+f*.012);
    neige(-39,39,0,4.4);c.restore()}
  return{pin,pins,pre,colonnes,clocher,congere,piton}})();
