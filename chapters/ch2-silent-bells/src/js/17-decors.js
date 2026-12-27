/* ---------- Décors du Chapitre II (DEC) : salle des miroirs ici, récifs dans 19-decor-recifs.js, cale dans 20-decor-cale.js ----------
   Refonte validée par Kevin le 21 décembre 2026 (planche docs/planches/c2-fonds.html, décision docs/decisions/2026-12-21-fonds-c2.md) ; aides communes : DK (15-decor-kit.js).
   Un point de fuite par scène, toute masse à trois faces, pierre et bois pièce par pièce, pieds posés, tout le fixe cuit en calques (libérés quand on quitte la phase),
   vie = peu de pièces froides et lentes. Rien ici ne touche au combat : mêmes places, mêmes repères (GY, trappe, treuil, brèche, tour), mêmes effets d'eau.
   DEC.T : tous les réglages (périodes en s, amplitudes en px). Mouvement réduit : horloge à 0, chutes et vols coupés. */
const DEC=(()=>{
const {TAU,B,P,XL,XR,XW,AX,still,lg,rect,pp,poly,line,put,bande,spr,brumes}=DK,rnd=LB.fx.rnd,T={};
/* point de fuite : met un point du plan de référence (k = 1) à la profondeur k (k > 1 : plus près de nous) */
const vp=V=>(x,y,k)=>[V[0]+(x-V[0])*k,V[1]+(y-V[1])*k];
/* chaîne pendue qui balance : maillons alternés, sombre + filet */
/* une chaîne qui pend : la commune, scellée en haut ; rend son bout */
function chaineP(c,x,y,len,ang,col,hi,s){const K=LB.chaine.de('#2a222c',hi),r=s*1.45,m=r*2+4,e=DK.spr('ch'+[len,hi,s],2*m,len+2*m,q=>{const P=[];for(let i=0;i<=24;i++)P.push([m,m+len*i/24]);K.fil(q,P,r,.5)},SC),a=DK.spr('at'+[hi,s],4*m,4*m,q=>K.attache(q,2*m,2*m,r,.5),SC);   /* cuite une fois : elle ne fait que tourner sur son scellement */
  c.save();c.translate(x,y);c.rotate(ang);c.drawImage(e,-m,-m,2*m,len+2*m);c.restore();c.drawImage(a,x-2*m,y-2*m,4*m,4*m);return[x-Math.sin(ang)*len,y+Math.cos(ang)*len]}
/* ===== Salle des miroirs : outils (injectés dans la portée de DEC, 17-decors.js) =====
   Lumière posée surface par surface (pierre, planche, dalle), jamais en halo : chaque pièce prend son ton selon la source froide et la source chaude. Tout est cuit dans les calques. */
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mel=(a,b,k)=>{k=k<0?0:k>1?1:k;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]},
  rg=(a,o)=>'rgba('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+','+(o==null?1:o)+')';
const borne=v=>v<0?0:v>1?1:v;
/* ton d'une surface : ombre -> froid (kf) -> chaud (kc), avec une variation v propre à la pièce */
const ton=(M,kf,kc,v)=>{const b=mel(mel(M.o,M.f,kf),M.c,kc),k=1+(v||0);return[Math.min(255,b[0]*k),Math.min(255,b[1]*k),Math.min(255,b[2]*k)]};
/* pierres : assises irrégulières, chacune peinte d'un ton (lum(x,y) -> [froid, chaud]) ; arête claire seulement là où la lumière passe, joint noyé dans l'ombre */
function pierres(c,clip,box,seed,o){const r=rnd(seed),[x0,y0,w,h]=box;c.save();if(clip)c.clip(clip);let y=y0;
  while(y<y0+h){const hh=o.h*(.86+r()*.3);let x=x0-r()*o.w[1];
    while(x<x0+w){const sw=o.w[0]+r()*(o.w[1]-o.w[0]),mx=x+sw/2,my=y+hh/2,L=o.lum(mx,my),v=(r()-.5)*(o.v==null?.24:o.v),t=ton(o.M,L[0],L[1],v),k=Math.max(L[0],L[1]);
      c.fillStyle=rg(ton(o.M,L[0]*(o.j||.6),L[1]*(o.j||.6)*.85,-.2));c.fillRect(x,y,sw+1,hh+1);
      const e=1.1+r()*1.1,q=()=>r()*2.2;c.fillStyle=rg(t);c.beginPath();c.moveTo(x+e+q(),y+e);c.lineTo(x+sw-e-q(),y+e);c.lineTo(x+sw-e,y+e+q());c.lineTo(x+sw-e,y+hh-e-q());c.lineTo(x+sw-e-q(),y+hh-e);c.lineTo(x+e+q(),y+hh-e);c.lineTo(x+e,y+hh-e-q());c.lineTo(x+e,y+e+q());c.closePath();c.fill();
      /* deux touches dans la pierre, ombre au pied, accroche en tête */
      const a=ton(o.M,L[0]*1.35+.05,L[1]*1.3,.14+v),n=ton(o.M,L[0]*.5,L[1]*.5,-.14);
      c.lineCap='round';c.strokeStyle=rg(a,.5);c.lineWidth=hh*.2;c.beginPath();c.moveTo(x+sw*(.16+r()*.2),y+hh*(.28+r()*.1));c.lineTo(x+sw*(.5+r()*.3),y+hh*(.3+r()*.1));c.stroke();
      c.strokeStyle=rg(n,.55);c.lineWidth=hh*.18;c.beginPath();c.moveTo(x+sw*(.2+r()*.3),y+hh*.8);c.lineTo(x+sw*(.7+r()*.2),y+hh*(.76+r()*.08));c.stroke();
      if(k>.16){c.fillStyle=rg(ton(o.M,L[0]*1.5+.12,L[1]*1.5,.4),Math.min(.85,k*1.3));c.fillRect(x+3,y+e,sw-6,1.2)}
      if(r()<.07){c.strokeStyle=rg(n,.8);c.lineWidth=1.1;c.beginPath();c.moveTo(x+sw*.3,y+e);c.lineTo(x+sw*.42,y+hh*.45);c.lineTo(x+sw*.36,y+hh*.7);c.stroke()}
      x+=sw}
    y+=hh}
  c.restore()}
/* bordé : longues planches (mêmes règles que pierres), fil du bois, abouts cloués ; cour(x,y) -> y : courbure de la coque */
function bordes(c,clip,box,seed,o){const r=rnd(seed),[x0,y0,w,h]=box,cb=o.cour||((x,y)=>y);c.save();if(clip)c.clip(clip);c.lineCap='butt';
  for(let y=y0;y<y0+h;y+=o.h){let x=x0-r()*o.w[1];
    while(x<x0+w){const sw=o.w[0]+r()*(o.w[1]-o.w[0]),v=(r()-.5)*(o.v==null?.26:o.v),n=Math.max(1,Math.round(sw/26));
      for(let i=0;i<n;i++){const xa=x+sw*i/n,xb=x+sw*(i+1)/n,L=o.lum((xa+xb)/2,y+o.h/2),t=ton(o.M,L[0],L[1],v),ya=cb(xa,y),yb=cb(xb,y),za=cb(xa,y+o.h),zb=cb(xb,y+o.h);
        c.fillStyle=rg(t);c.beginPath();c.moveTo(xa,ya);c.lineTo(xb+.6,yb);c.lineTo(xb+.6,zb);c.lineTo(xa,za);c.closePath();c.fill();
        c.strokeStyle=rg(ton(o.M,L[0]*.4,L[1]*.4,-.45),.9);c.lineWidth=1.8;c.beginPath();c.moveTo(xa,za-.6);c.lineTo(xb+.6,zb-.6);c.stroke();
        const k=Math.max(L[0],L[1]);if(k>.1){c.strokeStyle=rg(ton(o.M,L[0]*1.4+.1,L[1]*1.4,.35),Math.min(.8,k*1.1));c.lineWidth=1.1;c.beginPath();c.moveTo(xa,ya+.8);c.lineTo(xb+.6,yb+.8);c.stroke()}
        c.strokeStyle=rg(ton(o.M,L[0]*.6,L[1]*.6,-.22),.5);c.lineWidth=.9+r();for(let j=0;j<2;j++){const u=.2+r()*.6;c.beginPath();c.moveTo(xa+r()*6,ya+(za-ya)*u);c.lineTo(xb-r()*8,yb+(zb-yb)*(u+(r()-.5)*.08));c.stroke()}}
      const L=o.lum(x,y+o.h/2),d=rg(ton(o.M,L[0]*.3,L[1]*.3,-.5),.95);c.fillStyle=d;const yy=cb(x,y);c.fillRect(x-.8,yy,1.7,o.h);c.fillRect(x+3,yy+o.h*.24,1.9,1.9);c.fillRect(x+3,yy+o.h*.66,1.9,1.9);c.fillRect(x-6,yy+o.h*.24,1.9,1.9);c.fillRect(x-6,yy+o.h*.66,1.9,1.9);
      x+=sw}}
  c.restore()}
/* sol en fuite vers V : rangées ys (croissantes), pas p en bas d'écran ; dalle(c, quad, x, y, rang, hasard) peint chaque pièce */
function solFuite(V,ys,p,seed,cb,dec){const r=rnd(seed),bas=ys[ys.length-1],X=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(bas-V[1]);
  for(let j=0;j<ys.length-1;j++){const a=ys[j],b=ys[j+1],s=dec?((j*.37)%1)*p:0,n=Math.ceil((W/2+AX+60)/p*(bas-V[1])/(a-V[1]))+1;
    for(let i=-n;i<=n;i++){const x=V[0]+i*p+s;cb([[X(x,a),a],[X(x+p,a),a],[X(x+p,b),b],[X(x,b),b]],(X(x,a)+X(x+p,a)+X(x,b)+X(x+p,b))/4,(a+b)/2,j,r,i)}}}
/* dalle peinte : fond d'ombre, face au ton, accroche du bord loin, une touche */
function dallePeinte(c,q,M,L,r,e){const v=(r()-.5)*.26,m=[(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,(q[0][1]+q[2][1])/2],s=1-(e||.03);
  poly(c,q,rg(ton(M,L[0]*.4,L[1]*.35,-.4)));const g=q.map(p=>[m[0]+(p[0]-m[0])*s,p[1]+(p[1]<m[1]?.8:-.9)]);poly(c,g,rg(ton(M,L[0],L[1],v)));
  const k=Math.max(L[0],L[1]);if(k>.08)line(c,[g[0],g[1]],rg(ton(M,L[0]*1.4+.1,L[1]*1.4,.35),Math.min(.9,k*1.2)),1.1);
  const w=g[1][0]-g[0][0],h=g[2][1]-g[1][1],y=g[0][1]+h*(.35+r()*.3),x=g[0][0]+w*(.15+r()*.3);c.lineCap='round';line(c,[[x,y],[x+w*(.25+r()*.3),y]],rg(ton(M,L[0]*(r()<.5?1.3:.6),L[1]*(r()<.5?1.3:.7),v),.6),Math.max(1,h*.16))}
/* pièce à trois tons : la même forme décalée à l'opposé de la lumière laisse un bord clair, puis un ventre sombre */
function relief(c,p,lit,mid,sh,dx,dy,k){c.save();c.clip(p);c.fillStyle=lit;c.fill(p);c.translate(dx,dy);c.fillStyle=mid;c.fill(p);if(sh){c.translate(dx*(k||3),dy*(k||3));c.fillStyle=sh;c.fill(p)}c.restore()}
/* ===== Phase I · la salle des miroirs =====
   Même salle, même composition, même lanterne. La lumière raconte : le grand miroir éclaire la pierre et projette son ogive sur les dalles noyées ; la lanterne réchauffe l'escalier, pierre par pierre. */
T.salle={V:[470,262],Q0:402,Q1:414,LAN:[292,306],MIR:[735,226],
  reflets:[[62,98,52,82,9,0],[142,92,52,88,13,3.1],[222,98,52,82,11,6.4],[249,216,62,180,15,9]],reflet:{dur:2.4,a:.2},
  grains:{n:26,v:6,a:.6},chaines:[[150,190,54,6.1,.05],[884,70,120,7.4,.04],[918,64,74,5.3,.05]],tenture:[[300,189,26,72,.9,3],[196,189,20,46,1.1,2.4]],
  lueur:{n:7,v:.5,a:.34},brume:[[404,300,5,.16],[412,380,-4,.12]],onde:{n:14,a:.3}};
const SALLE=(()=>{const K=T.salle,V=K.V,Q0=K.Q0,Q1=K.Q1,f=vp(V),KS=1.12,KP=1.07,G_=GY;
  const M={o:hx('#0a1a24'),f:hx('#4f9a98'),c:hx('#c98a4c')},LIS='rgba(206,246,228,',OR='rgba(255,212,146,';
  const ogive=(x0,x1,s,a,b)=>{const m=(x0+x1)/2;return P(`M${x0} ${b}V${s}Q${x0} ${(s+a)/2} ${m} ${a}Q${x1} ${(s+a)/2} ${x1} ${s}V${b}Z`)};
  /* lumière reçue par le mur du fond : [miroir, lanterne] ; le pilier de droite porte son ombre vers la gauche, celui de gauche vers la droite */
  const lum=(x,y)=>{const dm=Math.hypot((x-K.MIR[0])*.9,(y-K.MIR[1])*.8),dl=Math.hypot((x-K.LAN[0])*.86,y-K.LAN[1]);
    let m=dm<150?.8:.8*Math.exp(-(dm-150)/150),l=Math.max(0,1-dl/285);l=l*l*1.05+(l>0?.04:0);
    if(x>364&&x<580)m*=.55;if(x>362)l*=.42;
    return[.1+m*.8*(.55+.45*borne(1-(y-120)/420)),l]};
  /* miroir : cadre de bronze épais, verre en facettes de tons différents (les fêlures sont leurs bords), un reflet de la salle dedans */
  function miroir(c,x0,x1,y0,y1,seed,ch,o){o=o||{};const r=rnd(seed),w=x1-x0,h=y1-y0,s=y0+w*.8,F=ogive(x0,x1,s,y0,y1),e=o.e||7,ext=ogive(x0-e,x1+e,s-2,y0-e*1.5,y1+1);
    c.save();c.translate(3,4);c.fillStyle='rgba(2,8,14,.5)';c.fill(ext);c.restore();
    relief(c,ext,ch?'#d9a560':'#5f9c94',ch?'#6d4a2c':'#24484c',ch?'rgba(30,18,16,.75)':'rgba(6,18,26,.7)',ch?-1.6:1.2,1.6,2.4);
    const G1=ch?[hx('#3a2a26'),hx('#a8713e'),hx('#f0c47c')]:[hx('#0a2029'),hx('#1f4e55'),hx('#5fa39c')];
    c.fillStyle=lg(c,x0,y1,x1,y0,[[0,rg(G1[0])],[.55,rg(mel(G1[0],G1[1],.8))],[1,rg(G1[1])]]);c.fill(F);c.save();c.clip(F);
    /* la salle dans le verre : une ogive, un sol */
    c.fillStyle=rg(G1[2],.22);c.fill(ogive(x0+w*.3,x1-w*.18,s+h*.12,y0+h*.2,y1));c.fillStyle=rg(G1[0],.7);c.fill(ogive(x0+w*.38,x1-w*.28,s+h*.18,y0+h*.3,y1));poly(c,[[x0,y1-h*.12],[x1,y1-h*.17],[x1,y1],[x0,y1]],rg(G1[1],.6));
    const ox=x0+w*(.35+r()*.3),oy=y0+h*(.38+r()*.24),n=o.n||7,R=w+h,A=[];for(let i=0;i<n;i++)A.push(i/n*TAU+r()*.6);
    const pt=(a,i)=>{const L=[[ox,oy]];let px=ox,py=oy;const q=rnd(seed*7+i*13+1);for(let j=0;j<4;j++){const l=R*(.08+q()*.12)*(j+1)*.7;px+=Math.cos(a+(q()-.5)*.5)*l;py+=Math.sin(a+(q()-.5)*.5)*l*1.2;L.push([px,py])}return L},E=A.map(pt);
    for(let i=0;i<n;i++){const a=E[i],b=E[(i+1)%n],v=r();poly(c,[...a,...b.slice().reverse()],v<.36?rg(G1[2],.1+r()*.22):v<.7?rg(G1[0],.12+r()*.26):'rgba(0,0,0,0)')}
    c.lineJoin='round';E.forEach(a=>{line(c,a,rg(G1[0],.95),1.7);c.save();c.translate(1,-.7);line(c,a,rg(G1[2],.55),.8);c.restore()});
    poly(c,[[x0+w*.06,y1],[x0+w*.52,y0],[x0+w*.7,y0],[x0+w*.24,y1]],rg(G1[2],.13));
    c.strokeStyle='rgba(2,8,14,.55)';c.lineWidth=5;c.stroke(F);c.restore();
    c.strokeStyle=ch?OR+'.75)':LIS+'.42)';c.lineWidth=1.1;c.stroke(F);
    /* appui */
    poly(c,[[x0-e-4,y1],[x1+e+4,y1],[x1+e+1,y1+6],[x0-e-1,y1+6]],ch?'#5a3d28':'#1a3a40');rect(c,x0-e-4,y1-.4,w+2*e+8,1.5,ch?OR+'.8)':LIS+'.5)')}
  /* pilier : fût à trois faces, tambours, bagues ; lf / ld : lumière [froid, chaud] de la face et du flanc visible */
  function pilier(c,x,lf,ld,seed){const hw=15,r=rnd(seed),Y1=386,sd=x<V[0]?1:-1,a=f(x-hw,96,KP),b=f(x+hw,96,KP),d=f(x-hw,Y1,KP),e=f(x+hw,Y1,KP),xf=sd>0?x+hw:x-hw,F0=sd>0?b:a,F1=sd>0?e:d;
    for(let y=a[1],i=0;y<d[1]-2;i++){const h=Math.min(d[1]-y,38+r()*10),v=(r()-.5)*.2,u=(y-a[1])/(d[1]-a[1]),g=.75+.4*u;
      /* flanc fuyant */const yb0=V[1]+(y-V[1])/KP,yb1=V[1]+(y+h-V[1])/KP;poly(c,[[F0[0],y],[xf,yb0],[xf,yb1],[F0[0],y+h]],rg(ton(M,ld[0],ld[1]*g,v)));line(c,[[F0[0],y+h],[xf,yb1]],rg(ton(M,ld[0]*.3,ld[1]*.3,-.4)),1.5);
      const T=k=>rg(ton(M,lf[0]*k,lf[1]*k*g,v));poly(c,[[a[0],y],[b[0],y],[b[0],y+h],[a[0],y+h]],T(1));
      const wd=b[0]-a[0],on=sd>0?0:1;rect(c,a[0]+(on?0:wd*.62),y,wd*.38,h,rg(ton(M,lf[0]*.35,lf[1]*.35,v-.15),.75));rect(c,a[0]+(on?wd*.66:0),y,wd*.3,h,T(1.45));
      rect(c,a[0],y+h-1.8,wd,1.8,rg(ton(M,0,0,-.35)));rect(c,a[0]+1,y,wd-2,1.2,rg(ton(M,lf[0]*1.6+.1,lf[1]*1.7,.3),.8));y+=h}
    c.save();c.beginPath();c.rect(a[0],a[1],b[0]-a[0],d[1]-a[1]);c.clip();B(c,null,[a[0],a[1],30,300],34,rg(ton(M,lf[0]*1.5,lf[1]*1.5,.1),.24),seed,1.5,34,4);B(c,null,[a[0],d[1]-90,30,90],22,'rgba(60,140,104,.32)',seed+2,1.5,18,3.4);c.restore();
    line(c,[F0,F1],sd>0?LIS+'.7)':LIS+'.28)',1.5);
    const mo=(y0,y1,g0,g1,k)=>{/* bague : tronc évasé */const A=f(x-hw-g0,y0,KP),Bq=f(x+hw+g0,y0,KP),D=f(x-hw-g1,y1,KP),E=f(x+hw+g1,y1,KP);
      poly(c,sd>0?[Bq,E,[xf+g1*.4,V[1]+(E[1]-V[1])/KP],[xf+g0*.4,V[1]+(Bq[1]-V[1])/KP]]:[A,D,[xf-g1*.4,V[1]+(D[1]-V[1])/KP],[xf-g0*.4,V[1]+(A[1]-V[1])/KP]],rg(ton(M,ld[0]*1.05,ld[1],0)));
      poly(c,[A,Bq,E,D],rg(ton(M,lf[0]*k,lf[1]*k,0)));line(c,[A,Bq],rg(ton(M,lf[0]*1.6+.2,lf[1]*1.7,.35)),1.6);line(c,[D,E],'rgba(4,10,18,.6)',1.6)};
    mo(98,86,0,9,.7);mo(86,78,11,11,1.3);mo(78,72,14,13,1);mo(374,382,3,6,1.1);mo(382,390,7,8,.9);mo(390,Q0,11,11,1.25);
    c.fillStyle='rgba(3,8,14,.5)';c.beginPath();c.ellipse(x-sd*6,f(0,Q0,KP)[1]+1,hw+24,3.4,0,0,TAU);c.fill()}
  /* le fer, le bois et les objets de la salle : la lanterne à gauche, le miroir à droite */
  const lp=LB.da.lp,BF_=LB.bois.de({bois:['#0d0b0e','#2b1f1c','#57402f','#87694a','#b39a78','#e6e8cc'],chaud:['#170d0b','#3d2519','#75492a','#b0763f','#e2ab69','#ffe4b0'],fer:['#0a0b10','#1c1c22','#3a3435','#6a5850','#a59488','#e2e4d2'],chaudFer:['#130c0b','#35211a','#6a4229','#a87345','#deac72','#ffe6b6'],jour:(x,y)=>1.5*lum(x,y)[1]}),OS=LB.objets({bois:BF_,metal:BF_,lum:[.6,-.6]});
  /* la marche qui porte le panneau : quatre dalles, leur nez usé, leur face mouillée */
  const socle=c=>bande(c,'s-socle',g=>{const h=HATCH,T=hatchTop(),x0=h.x-h.w/2-14,x1=h.x+h.w/2+14,r=rnd(71),n=4,J=[0,.27,.52,.76,1],y1=T.y1,X=u=>x0+(x1-x0)*u,L=u=>[.3+.35*u,.2*(1-u)];
    for(const [d,a] of[[9,.2],[5,.35]])poly(g,[[x0-d,G_],[x0,T.y0],[x1+d*.4,T.y0],[x1+d,G_]],'rgba(3,9,14,'+a+')');
    for(let i=0;i<n;i++){const u=J[i],w=J[i+1],a=X(u)+.7,b=X(w)-.7,k=L((u+w)/2),v=(r()-.5)*.2,e=(x)=>V[0]+(x-V[0])*.965;poly(g,[[e(a),T.y0-1],[e(b),T.y0-1],[b,y1],[a,y1]],rg(ton(M,k[0]*1.15,k[1]*1.2,v)));
      const F=pp([[a,y1],[b,y1],[b,G_-1-r()*1.4],[b-3,G_],[a+2+r()*3,G_],[a,G_-1.6]]);g.fillStyle=rg(ton(M,k[0]*.62,k[1]*.7,v));g.fill(F);g.save();g.clip(F);rect(g,a,y1+9,b-a,9,'rgba(3,12,18,.42)');rect(g,a,y1+1.6,(b-a)*.96,3,rg(ton(M,k[0]*.95,k[1],v+.1),.7));B(g,null,[a,y1,b-a,16],7,rg(ton(M,k[0]*.3,k[1]*.3,-.2),.5),i+3,.05,22,2);B(g,null,[a,y1+6,b-a,11],6,'rgba(62,140,108,.32)',i+13,1.5,7,2.6);g.restore();
      line(g,[[a+.5,y1+.3],[b-4-r()*10,y1+.3]],rg(ton(M,k[0]*1.7+.2,k[1]*1.7,.35),.85),1.4);line(g,[[a,y1+2],[a,G_-2]],rg(ton(M,k[0]*1.2,k[1]*1.2,.2),.5),.9);
      if(i%2)poly(g,[[b-9,y1-.4],[b,y1-.4],[b,y1+4.5],[b-4,y1+3]],rg(ton(M,k[0]*.3,k[1]*.3,-.3)))}
  },GY-46,GY+2,HATCH.x-HATCH.w/2-30,HATCH.x+HATCH.w/2+30);
  function voute(c){
    /* voûtains : la pierre vient vers nous au-dessus des chapiteaux, entre les nervures */
    const nerv=(d,w,l,dx)=>{const p=P(d);c.lineCap='butt';c.strokeStyle='#081722';c.lineWidth=w+5;c.save();c.translate(2,3);c.stroke(p);c.restore();c.strokeStyle=rg(ton(M,l[0],l[1],0));c.lineWidth=w;c.stroke(p);c.strokeStyle=rg(ton(M,l[0]*.4,l[1]*.4,-.2));c.lineWidth=w*.4;c.save();c.translate(-dx*w*.28,w*.2);c.stroke(p);c.restore();c.strokeStyle=rg(ton(M,l[0]*1.7+.2,l[1]*1.8,.4),.8);c.lineWidth=1.3;c.save();c.translate(dx*w*.46,0);c.stroke(p);c.restore()};
    nerv('M344 80Q300 34 188 -14',11,[.2,.34],-1);nerv('M351 78Q350 30 330 -14',10,[.26,.24],1);nerv('M358 80Q396 38 452 -14',11,[.34,.1],1);
    nerv('M592 80Q640 26 742 -16',12,[.95,0],1);nerv('M585 78Q588 30 606 -14',10,[.8,0],1);nerv('M578 80Q546 38 494 -14',11,[.4,0],1);
    nerv('M896 92Q858 26 768 -16',12,[.7,0],-1);poly(c,[[884,88],[910,84],[908,98],[900,112],[894,118]],'#2f666a');poly(c,[[880,82],[912,78],[912,86],[882,91]],'#5fa09a');line(c,[[880,82],[912,78]],LIS+'.8)',1.4)}
  function fond(c){
    /* ---- mur du fond, pierre par pierre ---- */
    rect(c,XL,0,XW,Q0+4,'#0a1a24');
    pierres(c,null,[XL-20,0,XW+40,Q0],22,{h:27,w:[46,100],j:.68,M,lum});
    B(c,null,[XL,0,XW,Q0],150,'rgba(30,74,92,.16)',5,.05,90,14);B(c,null,[XL,290,XW,112],120,'rgba(56,128,96,.2)',7,1.5,22,5);
    c.fillStyle=lg(c,0,0,0,128,[[0,'rgba(5,14,26,.9)'],[1,'rgba(5,14,26,0)']]);c.fillRect(XL,0,XW,128);
    /* ---- le grand miroir : la nef recule dans le verre en plans de plus en plus clairs ---- */
    c.save();c.translate(MIR_DX,MIR_DY);{const MX=MIR_MX,G0=424,O=OUV_P;
      c.save();c.translate(-7,5);c.strokeStyle='rgba(3,10,18,.55)';c.lineWidth=46;c.stroke(O);c.restore();
      c.save();c.clip(O);
      c.fillStyle=lg(c,0,30,0,G0,[[0,'#2f8286'],[.45,'#8fd2c0'],[1,'#4f9f98']]);c.fillRect(500,0,360,G0);
      const A=(k)=>{const w=256*k,top=214-178*k,b=232+172*k,sp=232-26*k;return P(`M${MX-w/2} ${b}V${sp}Q${MX-w/2} ${top+w*.3} ${MX} ${top}Q${MX+w/2} ${top+w*.3} ${MX+w/2} ${sp}V${b}Z`)};
      [['#3f9291',.92],['#57a8a2',.8],['#7cc3b6',.69],['#9ed8c6',.58],['#cdf2e0',.47],['#f0fff4',.35]].forEach(([col,k],i)=>{const p=A(k);
        c.save();c.translate(-5*k,0);c.fillStyle=rg(mel(hx(col),hx('#12454f'),.55));c.fill(p);c.restore();   /* ébrasement de chaque arc */
        c.fillStyle=col;c.fill(p);c.strokeStyle='rgba(236,255,246,'+(.5-i*.05)+')';c.lineWidth=1.4*k;c.stroke(p)});
      /* le sol de la nef : dalles claires, un seuil par arc */
      for(let i=0;i<6;i++){const k0=[1,.92,.8,.69,.58,.47][i],k1=[.92,.8,.69,.58,.47,.35][i],y0=232+172*k0,y1=232+172*k1;poly(c,[[MX-128*k0,y0],[MX+128*k0,y0],[MX+128*k1,y1],[MX-128*k1,y1]],i%2?'rgba(24,92,98,.5)':'rgba(214,250,236,.42)');line(c,[[MX-128*k1,y1],[MX+128*k1,y1]],'rgba(240,255,248,.5)',1)}
      B(c,null,[546,40,262,370],110,'rgba(240,255,248,.12)',9,-.5,80,12);B(c,null,[546,60,262,350],80,'rgba(16,84,92,.14)',19,-.5,70,10);
      /* facettes : le verre est fendu en plans, chacun renvoie un ton un peu différent */
      [['M722 120L700 164L742 150L762 112L804 96V30H700Z','rgba(10,70,80,.2)'],['M710 200L752 222L804 214V96L762 112L742 150L700 164Z','rgba(240,255,248,.14)'],['M710 200L682 238L690 292L736 318L750 360L792 402H804V214L752 222Z','rgba(10,70,80,.16)'],['M700 164L654 142L626 150L596 124L548 118V318L612 300L636 256L682 238L710 200Z','rgba(240,255,248,.1)'],['M682 238L636 256L612 300L548 318V402H672L668 330L690 292Z','rgba(10,70,80,.13)']].forEach(([d,col])=>{c.fillStyle=col;c.fill(P(d))});
      for(const d of ['M722 120L700 164L710 200L682 238L690 292L668 330L672 402','M700 164L654 142L626 150L596 124L548 118','M710 200L752 222L804 214','M682 238L636 256L612 300L548 318','M690 292L736 318L750 360L792 402','M700 164L742 150L762 112L804 96']){const p=P(d);c.lineJoin='round';c.strokeStyle='rgba(12,62,72,.85)';c.lineWidth=2.6;c.stroke(p);c.save();c.translate(1.6,-1.1);c.strokeStyle='rgba(250,255,252,.85)';c.lineWidth=1.1;c.stroke(p);c.restore()}
      /* ébrasement : l'épaisseur du mur, prise de plein fouet à droite, dans l'ombre à gauche */
      c.strokeStyle='#1d5a60';c.lineWidth=26;c.save();c.translate(9,0);c.stroke(O);c.restore();c.strokeStyle='#0c303b';c.lineWidth=12;c.save();c.translate(-3,0);c.beginPath();c.moveTo(548,G0);c.lineTo(548,218);c.quadraticCurveTo(550,126,610,76);c.stroke();c.restore();
      c.restore();
      /* claveaux posés un à un, clairs vers l'intérieur */
      {const pts=[];const add=(fn,n)=>{for(let i=0;i<n;i++)pts.push(fn(i/n))},bz3=(a,b,d,e)=>u=>{const v=1-u;return[v*v*v*a[0]+3*v*v*u*b[0]+3*v*u*u*d[0]+u*u*u*e[0],v*v*v*a[1]+3*v*v*u*b[1]+3*v*u*u*d[1]+u*u*u*e[1]]};
        add(u=>[548,G0-22-(G0-240)*u],7);add(bz3([548,218],[550,134],[604,70],[676,38]),8);add(bz3([676,38],[748,70],[802,134],[804,218]),8);add(u=>[804,218+(G0-240)*u],7);pts.push([804,G0-22]);
        const q=rnd(5);for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=dy/l,ny=-dx/l,e=24+(i%2)*4,v=(q()-.5)*.2,g=.06,A0=[a[0]+dx*g,a[1]+dy*g],B0=[b[0]-dx*g,b[1]-dy*g],O1=[-1,1][nx*(a[0]-676)+ny*(a[1]-230)>0?1:0];
          const P1=[A0[0]+nx*e*O1,A0[1]+ny*e*O1],P2=[B0[0]+nx*e*O1,B0[1]+ny*e*O1];poly(c,[a,b,[b[0]+nx*e*O1,b[1]+ny*e*O1],[a[0]+nx*e*O1,a[1]+ny*e*O1]],'#0a1c26');
          poly(c,[A0,B0,P2,P1],rg(ton(M,.5,0,v)));poly(c,[A0,B0,[B0[0]+nx*e*O1*.4,B0[1]+ny*e*O1*.4],[A0[0]+nx*e*O1*.4,A0[1]+ny*e*O1*.4]],rg(ton(M,.95,0,v)));line(c,[A0,B0],'rgba(232,255,244,.9)',1.8);line(c,[P1,P2],LIS+'.22)',1)}}
      /* clef de l'arc */
      poly(c,[[MX-14,8],[MX+14,8],[MX+10,48],[MX-10,48]],'#3f7f80');poly(c,[[MX-14,8],[MX-4,8],[MX-3,48],[MX-10,48]],'#6bb0a8');poly(c,[[MX+14,8],[MX+18,11],[MX+13,47],[MX+10,48]],'#0c2a34');line(c,[[MX-14,8],[MX+14,8]],LIS+'.8)',1.6);
      /* seuil : marche de pierre qui prend toute la lumière */
      poly(c,[[522,G0-20],[536,G0-32],[816,G0-32],[830,G0-20]],'#8fcfc0');poly(c,[[522,G0-20],[830,G0-20],[830,G0-12],[522,G0-12]],'#3a7c7e');line(c,[[522,G0-20],[830,G0-20]],'rgba(236,255,246,.9)',1.6)}
    c.restore();
    /* ---- la travée du treuil : berceau en profondeur ; le jambage gauche reçoit le miroir ---- */
    {const x0=370,x1=568,s=132,a=36,kb=.8,AL=ogive(x0,x1,s,a,Q0),pf=(x,y)=>f(x,y,kb),A2=pf(x0,Q0),B2=pf(x1,Q0),s2=pf(0,s)[1],a2=pf(V[0],a)[1],AB=ogive(A2[0],B2[0],s2,a2,A2[1]);
      c.save();c.clip(AL);rect(c,x0,0,x1-x0,Q0,'#0b1d28');
      /* jambages et berceau : rangées de pierres qui fuient */
      const q=rnd(77),N=15;for(const sd of[0,1])for(let i=0;i<N;i++){const Y=u=>{const y=Q0-(Q0-a)*u;return u<.6?[sd?x1:x0,y]:[sd?x1-(x1-V[0]-1)*Math.pow((u-.6)/.4,1.8):x0+(V[0]+1-x0)*Math.pow((u-.6)/.4,1.8),y]},p=Y(i/N),p2=Y((i+1)/N),n=3;
          for(let j=0;j<n;j++){const g=k=>1-(1-kb)*k,ka=g(j/n),kc=g((j+1)/n),L=sd?[.06,.02]:[.78*(1-j*.16)*(i>10?.6:1),.05];poly(c,[f(p[0],p[1],ka),f(p[0],p[1],kc),f(p2[0],p2[1],kc),f(p2[0],p2[1],ka)],rg(ton(M,L[0],L[1],(q()-.5)*.22)));line(c,[f(p[0],p[1],ka),f(p[0],p[1],kc)],'rgba(5,14,22,.75)',1.3);if((i+j)%2)line(c,[f(p[0],p[1],ka),f(p2[0],p2[1],ka)],'rgba(5,14,22,.6)',1.1)}}
      /* mur du fond de la travée */
      c.save();c.clip(AB);pierres(c,null,[A2[0]-8,a2-6,B2[0]-A2[0]+16,A2[1]-a2+6],31,{h:23,w:[40,74],v:.14,j:.8,M,lum:(x,y)=>[.12+.2*borne((x-A2[0])/160)*borne((y-90)/200),.09*borne(1-(x-A2[0])/120)]});
      {const n0=436,n1=504,Nn=ogive(n0,n1,232,188,A2[1]);relief(c,ogive(n0-9,n1+9,230,176,A2[1]),'#5d9a94','#1d3e45','rgba(5,14,22,.7)',-1.6,1.6,2);c.fillStyle='#050f17';c.fill(Nn);c.save();c.clip(Nn);poly(c,[[n0,232],[n0+9,240],[n0+9,A2[1]],[n0,A2[1]]],'#0e2a33');
        [[442,322,16,34],[486,246,14,32],[458,206,18,18],[480,336,18,20]].forEach(([x,y,w,h])=>{poly(c,[[x,y+h],[x+w*.3,y],[x+w,y+h*.6]],'#5fa29a');poly(c,[[x,y+h],[x+w*.3,y],[x+w*.42,y+h*.8]],'#a8dccb')});c.restore()}
      rect(c,A2[0],A2[1]-70,B2[0]-A2[0],70,lg(c,0,A2[1]-70,0,A2[1],[[0,'rgba(120,196,180,0)'],[1,'rgba(120,196,180,.16)']]));c.restore();
      c.strokeStyle='rgba(4,12,20,.8)';c.lineWidth=3;c.stroke(AB);
      /* sol de la travée */
      {const n=7,m=3,q2=rnd(9);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const g=u=>1-(1-kb)*u,X=u=>x0+(x1-x0)*u,qd=[f(X(i/n),Q0,g((j+1)/m)),f(X((i+1)/n),Q0,g((j+1)/m)),f(X((i+1)/n),Q0,g(j/m)),f(X(i/n),Q0,g(j/m))];dallePeinte(c,qd,M,[.2+.45*i/n,.12*(1-i/n)],q2)}}
      c.restore();
      c.save();c.translate(3,2);c.strokeStyle='rgba(3,9,16,.6)';c.lineWidth=17;c.stroke(AL);c.restore();c.strokeStyle='#0c212b';c.lineWidth=16;c.stroke(AL);c.strokeStyle='#28545a';c.lineWidth=12;c.setLineDash([24,2.4]);c.stroke(AL);c.setLineDash([]);
      c.save();c.beginPath();c.rect(V[0]-10,0,200,Q0);c.clip();c.strokeStyle='#417b7c';c.lineWidth=5;c.save();c.translate(3,0);c.stroke(AL);c.restore();c.restore();c.strokeStyle=LIS+'.6)';c.lineWidth=1.4;c.stroke(AL)}
    /* ---- à gauche : l'arc formeret, les miroirs de la galerie, la porte du palier ---- */
    {const FO=ogive(2,336,100,20,Q0);c.save();c.translate(2,4);c.strokeStyle='rgba(3,9,16,.55)';c.lineWidth=20;c.stroke(FO);c.restore();c.strokeStyle='#0e222c';c.lineWidth=18;c.stroke(FO);c.strokeStyle='#24464e';c.lineWidth=13;c.setLineDash([28,2.6]);c.stroke(FO);c.setLineDash([]);c.strokeStyle=OR+'.34)';c.lineWidth=1.4;c.stroke(ogive(9,329,102,28,Q0))}
    miroir(c,62,114,96,178,51,0,{n:6});miroir(c,142,194,88,178,52,1,{n:7});miroir(c,222,274,96,178,53,1,{n:6});
    {const D=ogive(4,40,224,200,274);relief(c,ogive(-4,48,222,190,275),'#c0874e','#4a3526','rgba(14,12,16,.7)',-1.6,1.6,2);c.fillStyle='#070d13';c.fill(D);/* le vantail, entrouvert vers le dedans : trois planches, deux pentures */{const po=LB.bois.pose,A=(u,z)=>[25+15*u,lp(207+14*u,274,z)];c.save();c.clip(pp([[25,206],[40,221],[40,275],[25,275]]));for(let i=0;i<3;i++)BF_.planche(c,po([A(i/3,0),A((i+1)/3,0),A((i+1)/3,1),A(i/3,1)]),68,9,.34-.05*i,i+61,{noeud:i===1?1:0});for(const z of[.36,.78])BF_.bande(c,po([A(1,z),A(1,z+.075),A(0,z+.075),A(0,z)]),20,5,.42,z*90|0,{clous:[.2,.55,.85],q:1.1,ep:[.3,.9]});c.restore();line(c,[[25,274],[25,208]],OR+'.5)',1)}}
    miroir(c,249,311,216,394,41,1,{n:8,e:9});
    /* ---- galerie : dalle épaisse vue par dessous, corbeaux ; second vol ---- */
    {const GA=180,x0=186,x1=338,lm=x=>[.12,.62*Math.exp(-Math.pow((x-285)/110,2))+.1];
      for(let x=200;x<x1-6;x+=33){const L=lm(x),g=P(`M${f(x,GA+8,KS)[0]} ${f(x,GA+8,KS)[1]}h12v7q-2 10 -9 13l-3 0z`);poly(c,[f(x,GA+8,KS),[x+4,GA+10],[x+4,GA+26],f(x,GA+24,KS)],'#101c24');c.fillStyle=rg(ton(M,L[0],L[1],0));c.fill(g)}
      const a=f(x0,GA,KS),b=f(x1,GA,KS),d=f(x0,GA+10,KS),e=f(x1,GA+10,KS);poly(c,[d,e,[x1,GA+12],[x0,GA+12]],'#0b1820');
      const q=rnd(17);for(let x=a[0];x<b[0];){const w=Math.min(b[0]-x,24+q()*16),L=lm(x);rect(c,x,a[1],w,d[1]-a[1],rg(ton(M,L[0],L[1]*1.1,(q()-.5)*.2)));rect(c,x+w-1.2,a[1],1.4,d[1]-a[1],'rgba(6,10,16,.75)');x+=w}line(c,[a,b],OR+'.85)',1.7);line(c,[d,e],'rgba(4,8,14,.7)',1.4);
      c.fillStyle=lg(c,0,GA+12,0,GA+44,[[0,'rgba(5,9,16,.6)'],[1,'rgba(5,9,16,0)']]);c.fillRect(x0,GA+12,x1-x0,32)}
    const M2={o:hx('#1a1618'),f:hx('#3c5c62'),c:hx('#d0935a')};
    {const n=7,xa=38,ya=274,xb=188,yb=180,dx=(xb-xa)/n,dy=(ya-yb)/n,pr=[];for(let i=0;i<n;i++){const x=xa+i*dx,y=ya-(i+1)*dy;pr.push(f(x,y,KS),f(x+dx,y,KS))}
      const lo=[f(xb,yb+24,KS),f(xa,ya+17,KS)],F=pp([f(xa,ya,KS),...pr,...lo]);poly(c,[lo[0],lo[1],[xa+2,ya+19],[xb+1,yb+27]],'#18161a');/* le dessous de la volée, pierre par pierre, vu d'en bas */{const lp=LB.da.lp,mi=(p,q,u)=>[lp(p[0],q[0],u),lp(p[1],q[1],u)],B0=[xa+2,ya+19],B1=[xb+1,yb+27],r=rnd(29);for(let i=0;i<9;i++)for(let j=0;j<2;j++){const o=j*.045,u=Math.max(0,i/9-o)+.004,w=Math.min(1,(i+1)/9-(i<8?o:0))-.004,p=k=>mi(mi(lo[1],lo[0],k),mi(B0,B1,k),j/2+.02),q=k=>mi(mi(lo[1],lo[0],k),mi(B0,B1,k),j/2+.47),L=[.05,.1+.2*i/9-.05*j];poly(c,[p(u),p(w),q(w),q(u)],rg(ton(M2,L[0],L[1],(r()-.5)*.24)));line(c,[p(u),p(w)],rg(ton(M2,L[0]*1.4,L[1]*1.6,.2),.7),1)}}
      pierres(c,F,[0,150,200,150],63,{h:15,w:[20,38],M:M2,lum:(x,y)=>[.12,borne(.2+(x-20)/330)]});
      for(let i=0;i<n;i++){const p=pr[i*2],q=pr[i*2+1];rect(c,p[0],p[1],q[0]-p[0],2,OR+(.4+.06*i)+')')}
      for(const[z,a]of[[40,.05],[35,.05],[30,.06],[25,.07],[20,.08],[15,.09],[10,.1],[5,.14]])poly(c,[lo[1],lo[0],[lo[0][0]-z*.3,lo[0][1]+z],[lo[1][0]-z*.3,lo[1][1]+z]],'rgba(6,10,18,'+a+')')}
    /* ---- premier vol : massif maçonné, marches larges ---- */
    {const n=8,xr=214,run=21.5,rise=16,yT=i=>Q0-rise*(i+1),q=rnd(12),face=[f(xr,Q0,KS)];for(let i=0;i<n;i++)face.push(f(xr-run*i,yT(i),KS),f(xr-run*(i+1),yT(i),KS));face.push(f(XL-40,yT(n-1),KS),f(XL-40,Q0,KS));
      const lx=x=>borne(.18+(x+20)/250);
      for(let i=n-1;i>=0;i--){const x0=xr-run*(i+1),x1=xr-run*i,y=yT(i),k=lx(x1),a=[x0,y],b=[x1,y],a2=f(x0,y,KS),b2=f(x1,y,KS);poly(c,[a,b,b2,a2],rg(ton(M2,.2,k*1.15,(q()-.5)*.14)));poly(c,[[a[0],a[1]],[a[0]+8,a[1]],f(x0+8,y,KS),a2],'rgba(14,10,14,.45)');line(c,[a2,b2],OR+(.35+.6*k)+')',1.5);
        const yl=i?yT(i-1):Q0,d=[x1,yl],d2=f(x1,yl,KS);poly(c,[b,b2,d2,d],rg(ton(M2,.1,k*1.3+.05,(q()-.5)*.1)));line(c,[b,b2],OR+(.4+.6*k)+')',1.7)}
      poly(c,[[XL-40,yT(n-1)],[xr-run*n,yT(n-1)],f(xr-run*n,yT(n-1),KS),f(XL-40,yT(n-1),KS)],'#4a372a');
      const F=pp(face);pierres(c,F,[XL-50,250,290-XL,200],61,{h:17,w:[26,54],M:M2,lum:(x,y)=>[.1,lx(x)*.8*(1-.35*borne((y-340)/80))]});
      B(c,F,[XL,340,230-XL,90],44,'rgba(66,136,96,.26)',19,1.5,16,3.4);
      {const A=ogive(50,106,368,344,424);relief(c,ogive(42,114,366,334,424),'#d99e62','#5a3f2c','rgba(16,12,16,.65)',-1.8,1.8,2);c.fillStyle='#0a0c12';c.fill(A);c.save();c.clip(A);poly(c,[[96,424],[96,360],[110,350],[110,424]],'#2c2019');
        OS.tonneau(c,75,419,14,36,.3,7,.2);c.restore()}
      for(let i=0;i<n;i++){const p=f(xr-run*(i+1),yT(i),KS),z=f(xr-run*i,yT(i),KS),k=lx(xr-run*i);rect(c,p[0],p[1],z[0]-p[0],2,OR+(.35+.6*k)+')');rect(c,z[0]-1.2,z[1],1.8,rise*KS,OR+(.2+.45*k)+')')}
      c.fillStyle='rgba(4,8,14,.55)';c.beginPath();c.ellipse(110,f(0,Q0,KS)[1],136,4,0,0,TAU);c.fill();
      /* rampe de fer forgé, tordue, rompue par endroits */
      const tops=[];c.lineCap='round';const post=(x,y,le)=>{const p=f(x,y,KS),t=[p[0]+le,p[1]-32];BF_.tige(c,[p,[lp(p[0],t[0],.4)+le*.12,lp(p[1],t[1],.4)],t],3,.42);BF_.tige(c,[[p[0]-2.6,p[1]],[p[0]+2.6,p[1]]],2.6,.36);BF_.tige(c,[[lp(p[0],t[0],.5)-1.6,lp(p[1],t[1],.5)],[lp(p[0],t[0],.5)+1.6,lp(p[1],t[1],.5)]],3.2,.5);BF_.clou(c,t[0],t[1]-1.4,2.9,.52,Math.round(x)+400,0);return t};
      for(let i=0;i<n;i+=2)tops.push(post(xr-run*i-5,yT(i),i===4?7:0));tops.push(post(32,274,0));for(let i=1;i<6;i+=2)tops.push(post(38+i*21.4+10,274-(i+1)*13.4,i===3?-7:0));for(const x of[196,236,276,322])tops.push(post(x,180,x===276?5:0));
      const ro=[1,6,9];for(let i=0;i<tops.length-1;i++){const a=tops[i],b=tops[i+1];const m=ro.includes(i)?[a[0]+(i<4?-10:10),a[1]-1]:[(a[0]+b[0])/2,(a[1]+b[1])/2+3+q()*3],z=ro.includes(i)?[a[0]+(i<4?-12:13),a[1]+9]:b,L=[];for(let k=0;k<=12;k++){const u=k/12,v=1-u;L.push([v*v*a[0]+2*u*v*m[0]+u*u*z[0],v*v*a[1]+2*u*v*m[1]+u*u*z[1]])}BF_.tige(c,L,3,.48)}}
    miroir(c,900,944,206,298,43,0,{n:6});
    /* l'air chaud autour de la lanterne, fixe, comme avant : il lie l'escalier, la galerie et les pierres */
    {c.save();c.beginPath();c.rect(XL,0,XW,Q1);c.clip();c.globalCompositeOperation='screen';c.translate(K.LAN[0],K.LAN[1]);c.scale(1,.86);const h=c.createRadialGradient(0,0,0,0,0,300);h.addColorStop(0,'rgba(255,186,96,.42)');h.addColorStop(.38,'rgba(226,140,66,.2)');h.addColorStop(1,'rgba(200,120,60,0)');c.fillStyle=h;c.fillRect(-300,-330,600,660);c.restore()}
    /* ---- piliers ---- */
    voute(c);pilier(c,351,[.34,.5],[.5,.04],3);pilier(c,585,[.42,.02],[.1,.02],4);
    /* arête du pilier de droite, frappée par le miroir */
    {const b=f(600,96,KP),e=f(600,386,KP);rect(c,b[0]-5,b[1],5,e[1]-b[1],'rgba(178,232,214,.6)');rect(c,b[0]-1.4,b[1],1.6,e[1]-b[1],'rgba(236,255,246,.85)')}
    /* ---- poutre et montants du treuil (la roue vit en direct) ---- */
    {const x0=348,x1=590,y0=104,y1=119,Z=WINCH,a=f(x0,y0,KP),b=f(x1,y0,KP),d=f(x0,y1,KP),h=d[1]-a[1],po=LB.bois.pose,rp=LB.bois.rectP,X=b[0]-a[0],BB=BOIS_S;
      /* les jambes de force, prises dans la poutre ; l'axe de fer les traverse */for(const g of[-1,1]){const sx=Z.x+g*42,yb=Z.y+MIR_DY+13,q=sx<V[0]?1:-1;BB.planche(c,po([[sx+q*6,d[1]],[sx+q*11,d[1]],[sx+q*11,yb-3],[sx+q*6,yb]].slice(0)),yb-d[1],9,.12,g+31,{noeud:0,j:0});BB.planche(c,rp(sx-6,d[1]-1,12.5,yb-d[1]+1),yb-d[1],15,.46,g+41,{noeud:g>0?1:0,j:sx<V[0]?0:1});poly(c,[[sx-6,yb],[sx+6.5,yb],[sx+6.5+q*4,yb-3],[sx-6+q*4,yb-3]],'rgba(4,4,8,.6)')}
      BB.tige(c,[[Z.x-44,Z.y+MIR_DY],[Z.x+44,Z.y+MIR_DY]],6,.4);for(const g of[-1,1])BB.bande(c,rp(Z.x+g*42-8,Z.y+MIR_DY-6,16.5,12),16,12,.42,g+51,{clous:[.16,.84],q:1.5,ep:[.8,1.4]});
      /* la poutre : un seul tronc équarri, son dessous à l'ombre, son ombre sur le berceau */
      poly(c,[[a[0],d[1]+7],[b[0],d[1]+7],[x1,y1+9],[x0,y1+9]],'rgba(3,6,10,.45)');BB.planche(c,po([d,[x0,y1+2],[x1,y1+2],[b[0],d[1]]]),X,14,.1,17,{net:1,noeud:0});
      BB.planche(c,po([a,d,[b[0],d[1]],b]),X,24,.5,23,{noeud:3,cl:u=>-.1+.22*borne((u*X+a[0]-430)/190)});
      /* quatre frettes de fer qui l'enserrent, face et dessous */for(const sx of[x0+20,Z.x-52,Z.x+52,x1-20]){const p=f(sx,y0,KP);BB.planche(c,rp(p[0]-7,d[1]-.5,14,4),14,4,.02,5,{net:1,noeud:0});BB.bande(c,po([[p[0]-5.5,p[1]-1.5],[p[0]+5.5,p[1]-1.5],[p[0]+5.5,d[1]+2.4],[p[0]-5.5,d[1]+2.4]]),h+4,11,.4,Math.round(sx),{clous:[.24,.74],q:2,ep:[1.1,1.1]})}}
    /* ---- le quai : dessus dallé, la lumière du miroir s'y pose dalle par dalle ; sa face ---- */
    {const Lq=(x)=>[.16+.84*Math.exp(-Math.pow((x-735)/150,2)),.85*Math.exp(-Math.pow((x-275)/120,2))];
      solFuite(V,[Q0,Q0+4.6,Q1],54,14,(q,x,y,j,rr)=>{if(x>XL-60&&x<XR+60)dallePeinte(c,q,M,Lq(x),rr,.02)},1);
      rect(c,XL,Q0-1,XW,2,'rgba(4,10,16,.5)');
      const F=new Path2D();F.rect(XL,Q1,XW,G_-Q1+3);pierres(c,F,[XL-20,Q1,XW+40,17],9,{h:9,w:[34,64],M,lum:x=>{const L=Lq(x);return[L[0]*.4,L[1]*.45]}});B(c,F,[XL,Q1+4,XW,13],110,'rgba(56,140,104,.28)',13,1.57,9,3);
      rect(c,XL,G_-5,XW,7,'rgba(3,10,16,.55)');{const g=c.createLinearGradient(XL,0,XR,0),u=x=>borne((x-XL)/XW);[[60,'rgba(255,214,150,.3)'],[275,'rgba(255,220,160,.95)'],[440,'rgba(206,246,228,.35)'],[735,'rgba(240,255,248,1)'],[930,'rgba(206,246,228,.4)']].forEach(([x,k])=>g.addColorStop(u(x),k));c.fillStyle=g;c.fillRect(XL,Q1-.8,XW,1.9)}
      /* les organeaux du quai */for(const x of[168,640,872])OS.organeau(c,x,Q1+4,5.4,x<400?.42:.5,x)
      for(const[x,s,w]of[[322,5,1],[628,7,0],[892,9,0],[936,5,0],[20,7,1]]){const y=Q0+8;c.fillStyle='rgba(3,8,14,.5)';c.beginPath();c.ellipse(x-3,y+s*.4,s*2.6,2,0,0,TAU);c.fill();poly(c,[[x-s*2,y+s*.4],[x-s*1.4,y-s],[x+s*.4,y-s*1.2],[x+s*1.8,y+s*.4]],w?'#8a6040':'#3d7274');poly(c,[[x+s*.4,y-s*1.2],[x+s*1.8,y+s*.4],[x+s*.2,y+s*.4]],w?'#3a2a22':'#143038');line(c,[[x-s*1.4,y-s],[x+s*.4,y-s*1.2]],w?OR+'.9)':LIS+'.9)',1.4)}}
  }
  /* le sol noyé : l'ogive du miroir s'y projette, la lanterne fait sa tache, dalle par dalle */
  function sol(c){const MS={o:hx('#07161f'),f:hx('#7cc8b8'),c:hx('#d69a58')};rect(c,XL,G_,XW,H-G_,'#07161f');
    const ys=[G_,G_+7,G_+17,G_+31,G_+50,G_+76,H+4],og=(x,y)=>{const u=(y-G_)/(H-G_),w=(150+110*u)*(u<.45?1:Math.sqrt(Math.max(0,1-Math.pow((u-.45)/.75,2)))),d=Math.abs(x-735+20*u)/w;return d<1?(1-u*.45)*(d<.8?1:.6):Math.max(0,.2*(1-(d-1)*1.6))};
    solFuite(V,ys,104,31,(q,x,y,j,rr)=>{const N=2;for(let i=0;i<N;i++){const m=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]],z=[m(q[0],q[1],i/N),m(q[0],q[1],(i+1)/N),m(q[3],q[2],(i+1)/N),m(q[3],q[2],i/N)],X=(z[0][0]+z[2][0])/2;if(X<XL-60||X>XR+60)continue;
        const l=Math.hypot((X-275)/165,(y-G_-14)/52);dallePeinte(c,z,MS,[.1+.9*og(X,y),l<1?.8*(l<.45?1:l<.75?.62:.3):0],rr,.02)}},1);
    /* éclats de miroir au fond */
    const r=rnd(17);for(let i=0;i<18;i++){const y=G_+14+r()*88,x=XL+r()*XW,s=(5+r()*9)*(.6+(y-G_)/110),k=og(x,y);poly(c,[[x,y],[x+s,y-s*.24],[x+s*.7,y+s*.3],[x-s*.2,y+s*.26]],'rgba(200,244,230,'+(.16+.5*k)+')');line(c,[[x,y],[x+s,y-s*.24]],'rgba(240,255,250,'+(.3+.5*k)+')',1)}
    c.fillStyle=lg(c,0,G_,0,H,[[0,'rgba(6,30,40,.1)'],[1,'rgba(3,12,20,.5)']]);c.fillRect(XL,G_,XW,H-G_);rect(c,XL,G_,XW,1.6,'rgba(214,252,238,.6)')}
  /* premier plan : l'arche proche d'où l'on regarde (deux piles dans les coins, un arc qui passe au-dessus), tambour tombé, cadre couché */
  function avant(c){
    const ar=(dy)=>`M${XL-10} ${150+dy}Q${XL+6} ${70+dy} ${XL+110} ${34+dy}Q${XL+250} ${2+dy} 480 ${-8+dy}Q${XR-250} ${2+dy} ${XR-110} ${34+dy}Q${XR-6} ${70+dy} ${XR+10} ${150+dy}`;
    const A=P(ar(0)+'V-30H'+(XL-10)+'Z');c.fillStyle='#071019';c.fill(A);c.save();c.clip(A);
    {for(let i=0;i<30;i++){const u=i/30,x=XL-10+(XW+20)*u,cx=480,cy=520,a=Math.atan2(80-cy,x-cx);line(c,[[x,170*Math.pow(Math.abs(u-.5)*2,3)-10],[x+Math.cos(a)*70,170*Math.pow(Math.abs(u-.5)*2,3)-10+Math.sin(a)*70]],'rgba(2,6,12,.8)',1.8)}}
    c.lineWidth=9;c.strokeStyle='rgba(74,128,134,.4)';c.stroke(P(ar(-3)));c.restore();c.lineWidth=1.6;c.strokeStyle=LIS+'.34)';c.stroke(P(ar(0)));
    const pile=(s)=>{c.save();if(s<0){c.translate(960,0);c.scale(-1,1)}c.translate(XL,0);poly(c,[[-12,120],[16,130],[16,H+10],[-12,H+10]],'#071019');poly(c,[[16,130],[25,140],[25,H+10],[16,H+10]],s<0?'#2a5a60':'#3a2a22');for(let y=168;y<H;y+=52){rect(c,-12,y,28,2,'rgba(0,3,8,.8)');rect(c,16,y,9,1.6,'rgba(0,3,8,.6)')}rect(c,24,140,1.6,H,s<0?LIS+'.6)':OR+'.5)');
      poly(c,[[-12,H-30],[28,H-26],[36,H-18],[36,H+10],[-12,H+10]],'#09141d');line(c,[[-12,H-30],[28,H-26],[36,H-18]],s<0?LIS+'.5)':OR+'.4)',1.4);c.restore()};pile(1);pile(-1);
    /* tambour de colonne */
    {const x=XL+92,y=508;c.fillStyle='rgba(2,7,12,.55)';c.beginPath();c.ellipse(x,y+27,66,8,0,0,TAU);c.fill();const F=pp([[x-50,y-10],[x+34,y-20],[x+40,y+22],[x-46,y+30]]);c.fillStyle='#122833';c.fill(F);c.save();c.clip(F);poly(c,[[x-50,y-10],[x+34,y-20],[x+35,y-8],[x-49,y+2]],'#5d4a3a');B(c,null,[x-50,y-10,90,40],16,'rgba(4,10,18,.5)',3,-.1,30,5);for(const u of[.32,.66])line(c,[[x-50+84*u,y-10-10*u],[x-46+86*u,y+30-8*u]],'rgba(2,7,12,.8)',1.8);c.restore();
      c.fillStyle='#24505a';c.beginPath();c.ellipse(x+37,y+1,12,21,-.1,0,TAU);c.fill();c.fillStyle='#17353f';c.beginPath();c.ellipse(x+39,y+2,8,16,-.1,0,TAU);c.fill();c.strokeStyle=LIS+'.6)';c.lineWidth=1.5;c.beginPath();c.ellipse(x+37,y+1,12,21,-.1,-1.9,.6);c.stroke();line(c,[[x-50,y-10],[x+34,y-20]],OR+'.7)',1.5)}
    /* cadre de miroir couché, à droite : il renvoie encore la lumière du grand */
    {c.save();c.translate(XR-74,508);c.rotate(-.14);c.fillStyle='rgba(2,7,12,.55)';c.beginPath();c.ellipse(-4,24,76,8,0,0,TAU);c.fill();const F=P('M-62 20L-54 -20Q-22 -46 16 -33L56 -9L64 22Z');relief(c,F,'#8fc8ba','#22464c','rgba(4,12,20,.7)',1.4,2,2.4);const I=P('M-49 16L-43 -14Q-19 -33 12 -23L43 -4L49 17Z');c.fillStyle='#2f7a7e';c.fill(I);c.save();c.clip(I);poly(c,[[-43,20],[-30,-24],[-4,-34],[-14,20]],'#a9e0cd');poly(c,[[-14,20],[-4,-34],[14,-28],[4,20]],'#57a39c');poly(c,[[20,20],[30,-14],[60,0],[50,24]],'#16464f');for(const l of[[[-14,20],[-4,-34]],[[4,20],[14,-28]],[[20,20],[26,-16]]])line(c,l,'rgba(5,26,34,.9)',1.6);c.restore();c.restore()}
  }
  /* ---- vie ---- */
  /* l'ancre des tentures, tissée : elle se brise un peu à chaque pli et prend son ton (LB.tisse) ; LES, les bords des trois lés qu'elle traverse */
  const LES=[8,14,20,28],ANCRE={l:[[Array.from({length:13},(_,i)=>[15+2.8*Math.cos(i*Math.PI/6),15+2.8*Math.sin(i*Math.PI/6)]),1],[[[15,18],[15,41]],0],[[[10,22],[20,22]],0],[Array.from({length:13},(_,i)=>{const a=Math.PI*(.04+.92*i/12);return[15+8.5*Math.cos(a),31+10.5*Math.sin(a)]}),0],[[[21,35],[23.5,31.5],[24,36.5]],0],[[[9,35],[6.5,31.5],[6,36.5]],0]]},
    FIL={w:1.7,pas:1,creux:'rgba(8,34,44,.5)',ton:l=>{const k=Math.max(0,Math.min(1,.62+l));return'rgb('+[[112,244],[92,206],[66,146]].map(([a,b])=>Math.round(a+(b-a)*k))+')'}};
  const tent=()=>spr('tenture',30,76,c=>{const F=P('M2 0H28V56L22 70L17 54L12 74L7 58L2 67Z');c.fillStyle='#235a66';c.fill(F);c.save();c.clip(F);rect(c,2,0,7,76,'#17424f');rect(c,9,0,5,76,'#2f6f78');rect(c,20,0,8,76,'#143a48');B(c,null,[0,0,30,76],12,'rgba(220,250,230,.16)',4,1.5,24,2.4);LB.tisse(c,ANCRE,(x,y)=>{let i=0;while(i<2&&x>LES[i+1])i++;const [d,r]=LB.tisse.pli((x-LES[i])/(LES[i+1]-LES[i]));return[x,y-r*.45,[.2,-.04,-.42][i]+d]},FIL);c.restore();rect(c,0,0,30,3,'#5a3c26')});
  function vie(c,t){const R=still(),tm=R?0:t;
    /* un reflet pâle traverse les miroirs, l'un après l'autre */
    if(!R)for(const[x,y,w,h,per,off]of K.reflets){const u=((tm+off)%per)/K.reflet.dur;if(u>=1)continue;const X=x-w*.6+u*w*2.2;c.save();c.beginPath();c.rect(x,y+w*.4,w,h-w*.4);c.clip();c.globalAlpha=K.reflet.a*Math.sin(Math.PI*u);c.fillStyle='#e4fff4';c.beginPath();c.moveTo(X,y+h);c.lineTo(X+h*.35,y);c.lineTo(X+h*.35+w*.26,y);c.lineTo(X+w*.26,y+h);c.fill();c.restore()}
    /* la lumière respire dans la nef du grand miroir : des pans clairs glissent très lentement dans le verre */
    {c.save();c.beginPath();c.rect(612,150,246,250);c.clip();c.fillStyle='#f0fff8';for(let i=0;i<3;i++){const u=((tm*.03+i/3)%1),X=560+u*330;c.globalAlpha=.13*Math.sin(Math.PI*u);c.beginPath();c.moveTo(X,402);c.lineTo(X+90,150);c.lineTo(X+90+26+i*12,150);c.lineTo(X+26+i*12,402);c.fill()}c.restore();c.globalAlpha=1}
    /* poussière dans la lumière */
    if(!R){const g=K.grains,r=rnd(8);c.fillStyle='#effff8';for(let i=0;i<g.n;i++){const x0=520+r()*330,s=g.v*(.5+r()),y=90+((r()*400+tm*s)%320),z=1+r()*1.4;c.globalAlpha=g.a*(.25+.75*Math.abs(Math.sin(tm*.6+i)));c.fillRect(x0+Math.sin(tm*.4+i)*9-(y-90)*.16,y,z,z)}c.globalAlpha=1}
    for(const[x,y,l,per,am]of K.chaines)chaineP(c,x,y,l,Math.sin(tm*TAU/per+x)*am,'#0b0b10','rgba(226,170,112,.55)',2.8);
    for(const[x,y,w,h,fq,am]of K.tenture){const s=tent(),sw=Math.sin(tm*fq+x)*am;c.save();c.translate(x,y);c.transform(1,0,sw/h,1,0,0);c.drawImage(s,0,0,w+4,h+4);c.restore()}
    brumes(c,K.brume,'150,216,200',tm)}
  function vieAvant(c,t){const tm=still()?0:t,O=K.onde;
    /* rides de lumière sur l'eau : larges et froides sous le miroir, chaudes sous la lanterne */
    c.lineCap='round';for(let i=0;i<O.n;i++){const u=(i+.5)/O.n,y=G_+4+u*u*92,s=Math.sin(tm*(.7+u*.3)+i*1.9),w=(34+u*96)*(.7+.3*s),x=735-24*u+Math.sin(tm*.35+i*2.6)*(26+u*46);c.strokeStyle='rgba(228,255,244,'+O.a*(.5+.5*Math.sin(tm*.9+i*2.3))+')';c.lineWidth=1+u*1.8;c.beginPath();c.moveTo(x-w/2,y);c.quadraticCurveTo(x,y+1.5*s,x+w/2,y);c.stroke();
      if(i<8){const wy=G_+4+u*u*150,ww=(20+u*60)*(.7+.3*s),wx=278+Math.sin(tm*.4+i*2.1)*18;c.strokeStyle='rgba(255,214,146,'+O.a*(.45+.45*Math.sin(tm*1.1+i*1.7))+')';c.beginPath();c.moveTo(wx-ww/2,wy);c.lineTo(wx+ww/2,wy);c.stroke()}}}
  return{socle,fond:c=>put(c,'s-fond',fond,0,GY+2),sol:c=>put(c,'s-sol',sol,GY-2,H),avant:c=>{put(c,'s-avH',avant,0,152);put(c,'s-avG',avant,120,H+6,0,150);put(c,'s-avD',avant,120,H+6,810,W)},vie,vieAvant}})();
return{T,SALLE};
})();
