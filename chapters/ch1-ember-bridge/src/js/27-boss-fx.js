/* ===== sorts et contres du Colosse, même langage que le jeu (aplats mats, feu à quatre tons), en formes qui coulent : contours lisses, sortie du corps, extinction par la forme et non par transparence ===== */
const FXN=(()=>{
  const TAU=6.283185307179586,cl=v=>v<0?0:v>1?1:v,sm=u=>{u=cl(u);return u*u*(3-2*u)},lp=(a,b,u)=>a+(b-a)*u,eo=u=>1-Math.pow(1-cl(u),3);
  const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647,T4=['#8e2418','#d4501f','#ff9a35','#ffe08a'];
  const X=new Float32Array(96),Y=new Float32Array(96);let n=0;
  const p=(x,y)=>{X[n]=x;Y[n]=y;n++};
  /* contour lisse fermé par les milieux */
  function lisse(c,col){if(n<3){n=0;return}c.fillStyle=col;c.beginPath();c.moveTo((X[n-1]+X[0])/2,(Y[n-1]+Y[0])/2);for(let i=0;i<n;i++){const k=i+1<n?i+1:0;c.quadraticCurveTo(X[i],Y[i],(X[i]+X[k])/2,(Y[i]+Y[k])/2)}c.closePath();c.fill();n=0}
  /* Fonderie : fumée brune que le feu laisse derrière lui (ton, face claire, opacité) et feu plus clair, pour qu'il se détache de la lave sans contour */
  const FUM=['#4a2540','#6d3a50',.8],TC=['#a82c18','#ea6a24','#ffb84e','#fff0b4'];
  /* flamme : langue souple, pied arrondi, pointe qui fouette, une petite langue sur le côté */
  function flamme(c,x,y,w,h,l,ph,a){if(h<3||a===0)return;const A=c.globalAlpha,z=h<44?1.22:1;if(a!=null)c.globalAlpha=A*a;LB.matiere.foyer(c,x,y+1,w*1.25*z,h*1.12*z,ph/7,3+(Math.round(w)%5),l);c.globalAlpha=A}
  /* lambeau : flamme arrachée, effilée aux deux bouts, qui ondule en montant */
  function lambeau(c,x,y,w,h,l,ph){if(h<4||w<.6)return;LB.matiere.foyer(c,x,y,w*1.35,h,ph/7,7,l)}
  const etoile=LB.fx.etoile;
  /* éclats : pierres à deux faces qui tournent, et étincelles étirées par leur vitesse */
  function eclats(c,x,y,t,nb,col,v,seed,sol,g){if(t<0||t>.8)return;LB.matiere.eclats(c,x,y,t,nb,v*1.25,seed%90,{n:LB.matiere.rampe(col),sol,g:g==null?1000:g*2,vie:.8,s:.62})}
  /* flammes de rage : dans le dos et au ras du sol, elles suivent le vacillement de la couronne */
  const DOS=[[-92,-246,20,104,-34],[-54,-272,26,150,-40],[0,-280,30,176,-14],[52,-276,26,146,22],[96,-262,21,116,40],[130,-238,17,86,44],[-120,-214,15,72,-40]],SOL=[-170,-128,-92,88,124,170];
  function rageDerriere(c,t,f){if(!(f>.01))return;c.save();c.scale(.8,.8);DOS.forEach(([x,y,w,h,l],i)=>{const v=(t*1.15+i*.37)%1;flamme(c,x,y,w,h*f*(.86+.14*Math.sin(t*9+i*2)),l,t*11+i*1.7);lambeau(c,x+l*(.7+v*.9)+Math.sin(t*6+i)*6,y-h*f*(.8+v*.75),w*.34*(1-v),h*.24*(1-v)*f,l*.2,t*13+i)});c.restore()}
  function rageSol(c,t,f){if(!(f>.01))return;c.save();c.scale(.8,.8);if(typeof Q!=='undefined'&&Q&&!R){for(let i=0;i<8;i++){const v=(t*1.05+i*.125)%1,sd=i%2?1:-1;lambeau(c,sd*(52+(i%3)*24)+Math.sin(t*5+i)*7,-16-v*120,8*(1-v)*f,60*Math.sin(Math.PI*(v*.8+.14))*f,sd*12,t*8+i)}c.restore();return}SOL.forEach((x,i)=>flamme(c,x,2,11+(i%3)*3,(34+(i%3)*18)*f*(.8+.2*Math.sin(t*15+i)),x<0?-9:9,t*13+i));c.restore()}
  /* geyser : la colonne jaillit, s'ouvre en couronne et retombe en langues ; pied brûlant sur les dalles */
  function geyser(c,x,u,t,Y0){if(u<0||u>1)return;const M=LB.matiere,HZ=M.H,PI=Math.PI,m=1-Math.pow(1-cl(u/.16),2),f=sm((u-.68)/.32),H=330*m*(1-f*.55),W=58*(1-f)*(1+.25*(1-m)),y=Y0+3;if(W<2||H<8)return;
    const X_=v=>x+Math.sin(t*15-v*8)*(3+v*7),large=v=>1.3-1.25*v+1.05*v*v;
    /* une nappe : le fût s'évase, cinq pointes en haut ; j de 0 (dehors) à 3 (le cœur) */
    const nappe=j=>{const w=W*[1,.8,.58,.34][j],h=H*[1,.9,.77,.6][j],N=9,D=i=>Math.sin(t*15-i*1.25+j*.4)*(3+i*.9),d=D(N),tp=w*[1.1,1,.9,.8][j],pz=[1,1.2,1.5,1.9][j]*m,V=[.12,.4,.62,.92][j],bord=(i,s)=>{const v=i/N;p(x+s*w*large(v)*(1+.16*Math.sin(t*19-i*2.1+j+(s>0?2.4:0)))+D(i),y-v*h)};
      for(let i=0;i<=N;i++)bord(i,-1);
      p(x-tp*.72+d,y-h-34*pz*(1+.3*Math.sin(t*21)));p(x-tp*.34+d,y-h+8);p(x-tp*.02+d,y-h-56*pz*(1+.25*Math.sin(t*18+2)));p(x+tp*.34+d,y-h+10);p(x+tp*.74+d,y-h-30*pz*(1+.3*Math.sin(t*16+4)));
      for(let i=N;i>=0;i--)bord(i,1);
      const g=c.createLinearGradient(0,y,0,y-h-50*m);g.addColorStop(0,M.T('feu',V+.05,.96));g.addColorStop(.62,M.T('feu',V,.96));g.addColorStop(1,M.T('feu',V-.05,j?.8:.9));lisse(c,g)};
    /* les langues qui montent le long du fût, puis celles du haut */
    const cote=(nb,k,z,sd)=>{for(let i=0;i<nb;i++){const b=t*(1.5+.6*HZ(i,sd))+HZ(i,sd+1),v=b-Math.floor(b),q=i%2?1:-1;M.langue(c,X_(v)+q*W*large(v)*k,Y0-v*H*.93,-PI/2+q*(.32-.12*v),W*z*(.75+.7*HZ(i,sd+2))*Math.sin(PI*(.16+.8*v)),i+sd,t)}};
    for(let i=0;i<7;i++){const k=(i+.5)/7*2-1;M.langue(c,X_(1)+k*W*1.05,Y0-H*.9-12*HZ(i,61),-PI/2+k*.3+.1*Math.sin(t*11+i*2),H*.27*(1-.3*k*k)*(.75+.5*HZ(i,62))*(1+.12*Math.sin(t*17+i*2.3)),i+61,t*1.2)}
    nappe(0);cote(16,.86,1.35,71);nappe(1);cote(8,.5,1,91);nappe(2);nappe(3);
    /* le pied brûle sur les dalles */
    for(let i=0;i<7;i++){const k=(i-3)/3;M.foyer(c,x+k*W*1.75,y,17,(88-Math.abs(k)*34)*m*(1-f),t,i,k*30)}
    const G=[];for(let i=0;i<26;i++){const b=t*1.9+HZ(i,111),v=b-Math.floor(b);G.push([x+(HZ(i,112)-.5)*W*3.6*(.5+v),Y0-v*(H+70),(1.6+3*HZ(i,113))*(1-v*.7)*(1-f),i+t*8])}M.grains(c,'feu',G,.86,.95)}
  /* lame : croissant qui file le long d'un arc (P0, bombé, P1), la queue rattrape la tête */
  function lame(c,x0,y0,x1,y1,bo,k0,k1,w,tons){if(k1-k0<.03)return;const dx=x1-x0,dy=y1-y0,cx=(x0+x1)/2-dy*bo,cy=(y0+y1)/2+dx*bo,N=9;
    for(const [s,col] of tons){for(let q=0;q<2;q++)for(let i=0;i<=N;i++){const e=(q?N-i:i)/N,u=lp(k0,k1,e),v=1-u,px=v*v*x0+2*v*u*cx+u*u*x1,py=v*v*y0+2*v*u*cy+u*u*y1,tx=2*v*(cx-x0)+2*u*(x1-cx),ty=2*v*(cy-y0)+2*u*(y1-cy),L=Math.hypot(tx,ty)||1,ww=w*s*Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(e,1.5)*.94+.03)),.8)*(q?-.35:1);p(px-ty/L*ww,py+tx/L*ww)}lisse(c,col)}}
  const GRIF=[[1,'#8e2418'],[.74,'#d4501f'],[.46,'#ffb84a'],[.17,'#fff6d8']];
  /* trois lacérations : la patte passe, le feu reste un instant dans l'air et se referme */
  function trois(c,x,y,sens,u,L,w){if(u<=0||u>=1)return;const k1=eo(u*3.1),k0=sm((u-.3)/.62);
    for(let i=0;i<3;i++){const o=(i-1)*L*.18,e=1-Math.abs(i-1)*.12,xa=x+o+L*.52*sens*e,ya=y-L*.56*e+i*L*.05,xb=x+o-L*.44*sens*e,yb=y+L*.5*e+i*L*.05;lame(c,xa,ya,xb,yb,.26*sens,Math.min(k0+i*.03,1),cl(k1*1.05-i*.05),w*(1-.8*sm((u-.42)/.4)),GRIF)}
    const r=rnd(7);for(let i=0;i<9;i++){const v=cl((u-.1-r()*.2)/.7);if(v<=0||v>=1)continue;const e=r(),px=x+lp(.5,-.45,e)*L*sens+(r()-.5)*L*.4+sens*-26*v,py=y+lp(-.5,.5,e)*L+60*v*v,z=4*(1-v);c.fillStyle=i%2?'#ffe08a':'#ff9a35';c.beginPath();c.moveTo(px,py-z*1.8);c.quadraticCurveTo(px+z,py,px,py+z);c.quadraticCurveTo(px-z,py,px,py-z*1.8);c.fill()}}
  /* fuseau : trait de lumière ou de vitesse, courbe et effilé */
  function fuseau(c,x0,y0,x1,y1,w,col){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;c.fillStyle=col;c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(x0+dx*.25+nx*w*1.1,y0+dy*.25+ny*w*1.1,x0+dx*.55+nx*w*.8,y0+dy*.55+ny*w*.8,x1,y1);c.bezierCurveTo(x0+dx*.55-nx*w*.3,y0+dy*.55-ny*w*.3,x0+dx*.25-nx*w*.5,y0+dy*.25-ny*w*.5,x0,y0);c.fill()}
  /* volutes : une seule masse mate (aucune transparence qui se superpose), éclairée d'en haut, qui se défait en rapetissant */
  const VX=new Float32Array(192);let vn=0;const vol=(x,y,r)=>{if(!(r>.6)||vn>174)return;const h=(vn*1.7)%6.28;VX[vn++]=x;VX[vn++]=y;VX[vn++]=r;if(r<5)return;for(let i=0;i<2;i++){const a=h+i*2.3,k=.52+.16*i;VX[vn++]=x+Math.cos(a)*r*.82;VX[vn++]=y+Math.sin(a)*r*.5-r*.12;VX[vn++]=r*k}};
  function volutes(c,col,clair,a){if(!vn)return;const D=[];for(let i=0;i<vn;i+=3)if(VX[i+2]>2.5&&(i%9===0||VX[i+2]>9))D.push([VX[i],VX[i+1],VX[i+2]*1.25]);vn=0;LB.matiere.masse(c,LB.matiere.rampe([col,clair]),D,.46,a==null?.9:a)}
  const vie=v=>v<.28?sm(v/.28):1-sm((v-.42)/.58);
  /* fumée qui monte (mêmes départs que l'ancienne) */
  function fumee(c,x,y,u,nb,seed,o){if(u<0)return;const r=rnd(seed);for(let i=0;i<nb;i++){const v=(u-i*(o.pas||.07))/(o.dur||.95),q=r();if(v<=0||v>=1)continue;vol(x+(q-.5)*o.l+v*o.vent+Math.sin(v*5+i*2)*7,y-(1-Math.pow(1-v,1.6))*o.h,(o.r0+(o.r1-o.r0)*Math.sqrt(v))*vie(v)*(.75+q*.4))}volutes(c,o.c,o.k)}
  /* poussière qui roule au sol de part et d'autre */
  function poussiere(c,x,y,u,seed,nb,f,o){if(u<0||u>.95)return;const r=rnd(seed),v=u/.95,e=1-Math.pow(1-v,2.2);for(let i=0;i<nb;i++){const k=(i/(nb-1)-.5)*2,q=r(),d=Math.abs(k);vol(x+k*(24+e*150*f)+(q-.5)*34,y-q*9-(1-d*.6)*30*e*f*(.5+q)-3,(5+q*q*21)*f*(1+e*.8)*vie(v)*(1.1-d*.5))}volutes(c,o?o.c:'#5a5680',o?o.k:'#78749e',.8)}
  /* pierre à facettes : la lumière reste en place quand elle tourne */
  const PR=[[-1,-.3],[-.62,-.95],[.22,-1.06],[.95,-.5],[.92,.42],[.32,1],[-.62,.84],[-1.06,.22]];
  const PT={feu:['#6e4048','#4c2744','#331a3a','#1f0e2a'],nuit:['#a3a7cf','#6d6fa0','#454570','#29284a']};
  function pierre(c,x,y,r,rot,ton,braise,seed){const C=Math.cos(rot),S=Math.sin(rot),T=PT[ton],q=(a,b)=>[x+(a*C-b*S)*r,y+(a*S+b*C)*r],j=seed||0,P=PR.map((v,i)=>{const k=1+(((i*5+j*3)%7)/7-.5)*.22;return q(v[0]*k,v[1]*k)}),I=PR.map((v,i)=>{const k=.52+(((i*3+j)%5)/5)*.16;return q(v[0]*k+.05,v[1]*k-.04)});
    c.fillStyle='#120616';c.beginPath();P.forEach((v,i)=>{const X_=x+(v[0]-x)*1.09,Y_=y+(v[1]-y)*1.09;i?c.lineTo(X_,Y_):c.moveTo(X_,Y_)});c.closePath();c.fill();
    for(let i=0;i<8;i++){const a=P[i],b=P[(i+1)%8],d=I[(i+1)%8],e=I[i],mx=(a[0]+b[0])/2-x,my=(a[1]+b[1])/2-y,m=Math.hypot(mx,my)||1,l=(-mx*.62-my*.78)/m;c.fillStyle=T[l>.55?0:l>0?1:l>-.6?2:3];c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.lineTo(e[0],e[1]);c.closePath();c.fill();
      if(l>.5){c.strokeStyle=ton==='feu'?'rgba(255,190,150,.8)':'rgba(222,230,255,.85)';c.lineWidth=Math.max(1,r*.05);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}
    c.fillStyle=T[1];c.beginPath();I.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.closePath();c.fill();
    if(braise){const V=[[-.95,-.1],[-.4,-.12],[-.12,.2],[.34,.05],[.86,-.34]],W=[[-.12,.2],[-.2,.62],[.02,.95]],U=[[-.4,-.12],[-.3,-.62]];c.lineCap='round';c.lineJoin='round';for(const [w,col] of [[.24,'#5a1414'],[.15,'#e9561b'],[.06,'#ffd28a']]){c.strokeStyle=col;c.lineWidth=w*r*braise;c.beginPath();for(const L of [V,W,U])L.forEach((v,i)=>{const z=q(v[0],v[1]);i?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1])});c.stroke()}}}
  /* sillage de feu derrière un projectile : D = points du plus récent au plus ancien */
  const FIL=[];function sillage(c,D,r,fume){FIL.length=0;for(let i=D.length-1;i>=0;i--)FIL.push(D[i]);const nb=FIL.length;if(nb<3)return;
    /* fumée : elle sort du feu, monte et s'attarde derrière la traînée (point de départ A, sens de fuite dx, dy) */
    if(fume!=null){const A=FIL[nb-1],dx=(FIL[0][0]-A[0])*1.35,dy=(FIL[0][1]-A[1])*1.35;for(let i=0;i<13;i++){const v=(fume*1.1+i/13)%1,q=((i*5)%13)/12-.5;vol(A[0]+dx*v+q*r*.9,A[1]+dy*v+q*r*1.5-r*(.4+.8*v),r*(.78+.62*v)*Math.sin(Math.PI*Math.min(1,.25+v*.75)))}volutes(c,...FUM)}
    for(let j=0;j<4;j++){const k=[1,.74,.46,.2][j],s0=[0,.12,.3,.5][j]*(nb-1);for(let q=0;q<2;q++)for(let i=0;i<=8;i++){const e=(q?8-i:i)/8,f=lp(s0,nb-1,e),a=Math.floor(f),b=Math.min(nb-1,a+1),A=FIL[a],B=FIL[b],px=lp(A[0],B[0],f-a),py=lp(A[1],B[1],f-a),C=FIL[Math.max(0,b-1)],E=FIL[Math.min(nb-1,a+1)],dx=(E[0]-C[0])||(FIL[nb-1][0]-FIL[nb-2][0]),dy=(E[1]-C[1])||(FIL[nb-1][1]-FIL[nb-2][1]),L=Math.hypot(dx,dy)||1,w=r*k*Math.pow(e,.8)*(1+.16*Math.sin(e*9+px*.09+j));p(px-dy/L*w*(q?-1:1),py+dx/L*w*(q?-1:1))}lisse(c,(fume!=null?TC:T4)[j])}}
  /* boule de feu : cœur qui bout, chevelure qui traîne */
  function boule(c,s,e,u,t){const D=[];for(let i=0;i<=8;i++){const v=Math.max(0,u-i*.045);D.push([lp(s[0],e[0],v),lp(s[1],e[1],v)+Math.sin(v*14-t*3)*2.5*i*.4])}sillage(c,D,17);const q=D[0];for(let j=0;j<4;j++){const r=[19,15.5,11,6][j];for(let i=0;i<10;i++){const a=i*TAU/10+t*5*(j%2?-1:1);p(q[0]+Math.cos(a)*r*(1+.13*Math.sin(i*2.6+t*17+j)),q[1]+Math.sin(a)*r*(1+.13*Math.sin(i*2.6+t*17+j)))}lisse(c,T4[j])}}
  /* braise : le feu qui colle à un projectile, quatre tons, bord qui bout */
  function braise(c,x,y,R,t){const M=LB.matiere,L=[];for(let i=0;i<9;i++)L.push([x+Math.cos(i*2.4+t*4)*R*.5,y+Math.sin(i*2.4+t*4)*R*.5,R*.62]);M.masse(c,'feu',L,.5);M.nuage(c,'feu',[[x,y,R*.7]],.95,.95);for(let i=0;i<7;i++)M.langue(c,x+Math.cos(i*.9+t)*R*.6,y+Math.sin(i*.9+t)*R*.6,i*.9+t+.4,R*1.3,i,t)}
  /* onde de flammes : une crête qui déferle, penchée vers sa cible, et sa traîne basse */
  function vague(c,x,y,H,sg,t){const M=LB.matiere,P=[],haut=v=>H*Math.pow(1-v*.93,1.15);for(let i=0;i<16;i++){const v=i/15,h=haut(v)*(.78+.3*M.H(i,3));P.push([x-sg*235*v,y-h*.42,h*.34+4])}M.masse(c,'feu',P,.2,.95);
    for(let i=15;i>=0;i--){const v=i/15,h=haut(v)*(.72+.34*M.H(i,4));M.foyer(c,x-sg*235*v,y+4,20+h*.14,h*1.12,t,i+3,sg*h*.42)}}
  /* gerbe d'explosion : une masse de feu à langues courbes qui s'ouvre, se creuse et se défait en lambeaux */
  function gerbe(c,u,B,t){if(u<1)LB.matiere.boom(c,0,0,u*.9,112*B,{ton:'feu',dur:.9,seed:5})}
  return{lame,braise,lambeau,gerbe,flamme,etoile,eclats,rageDerriere,rageSol,geyser,trois,fuseau,fumee,poussiere,pierre,sillage,boule,vague,volutes,vol};
})();

/* ===== COLFX : les aides de dessin que se partagent les trois phases (réaction, aplat, éclat d'impact, éclats, flammes, jet) =====
   Le contexte et les coordonnées viennent de l'appelant ; aucune image créée. Mouvement réduit : l'appelant ne lance pas les éclats et passe t = 0 aux flammes. */
const COLFX=(()=>{
  const choc=LB.watcherChoc;   /* la même réaction que le Veilleur (shared/js/20-watcher.js) : monte en 80 ms, tient, revient */
  function poly(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
  /* ondes de braise au sol à l'éclat du cri : u = secondes depuis le cri (deux anneaux décalés de .18 s, .8 s chacun) */
  const OND=['#d4501f','#ff9a35'];
  function ondes(c,u){for(let i=0;i<2;i++){const v=(u-i*.18)/.8,r=64+v*344;LB.fx.onde(c,0,2,r,r*.09,v,i?9:13,OND,i*1.7)}}
  return {choc,poly,ondes,jet:LB.fx.jet,etoile:FXN.etoile,eclats:FXN.eclats,flamme:FXN.flamme,rageDerriere:FXN.rageDerriere,rageSol:FXN.rageSol};
})();
/* ---------- blessures des rages : le choc et ce qui part en éclats (planche docs/planches/c1-blessures-2.html) ; le corps blessé est peint dans 26-boss-body.js ----------
   S.bl = instant (horloge de la phase) où chaque cran a cassé : g, s en phase I ; b, t en phase II. blesse(S,k) le note une seule fois.
   S.T (temps), S.sel (L=>L, quels morceaux) et S.trou (x, i => de combien le sol est descendu) : facultatifs, pour une scène (29-contres-pont.js).
   Les morceaux volent, touchent une fois, rebondissent, restent au sol, puis s'effacent ; dans la lave (phase II) ils s'enfoncent. */
const blesse=(S,k)=>{if(S.bl[k]==null)S.bl[k]=S.time};
const BLES={CRAN:{g:1,s:2,b:3,t:4},T:{reste:2.6,efface:3.4,gerbe:.7,fond:.55},G:820,COL:['#ffdc93','#ff8b35','#c63d17','#5e2f50','#3d1d42'],
  /* rig : repère du corps ; toW : vers l'écran ; s : échelle ; sol : hauteur de l'impact à l'écran */
  chute(c,S,rig,toW,s,sol,lave){const T=S.T||BLES.T,G=BLES.G;for(const k in BLES.CRAN){const a=S.bl[k],u=S.time-a;if(a==null||u<0||u>T.efface)continue;const n=BLES.CRAN[k],L=S.sel?S.sel(COLOSSE.eclats(n)):COLOSSE.eclats(n);
    const P=S.bl['_'+k]||(S.bl['_'+k]=L.map(m=>{const p=toW(m[1](rig));return[p[0]/s,(p[1]-sol)/s]}));
    c.save();c.translate(0,sol);c.scale(s,s);   /* repère du corps, sol à 0 : les vitesses sont celles de la planche */
    if(!reduce&&u<T.gerbe)P.forEach((p,i)=>{if(i<(n===3?10:4)&&i%2===0)COLFX.eclats(c,p[0],p[1],u,12,BLES.COL,230,17+i*5+n,0)});
    L.forEach(([b,,v,w,C=[0,0]],i)=>{const p=P[i],y0=(i*7)%13-4,al=u<T.reste?1:clamp01((T.efface-u)/(T.efface-T.reste));
      /* premier contact, un rebond, puis il reste posé */
      const h=y0-10-p[1],t1=(-v[1]+Math.sqrt(v[1]*v[1]+2*G*Math.max(1,h)))/G,vb=(v[1]+G*t1)*.28,t2=2*vb/G,z=u-t1;let x=p[0]+v[0]*Math.min(u,t1),y,r;
      if(z<0){y=p[1]+v[1]*u+.5*G*u*u;r=w*u}
      else if(lave){if(z>T.fond)return;y=y0-10+44*z;r=w*t1}
      else{const q=Math.min(z,t2),rep=w*t1,but=Math.round((rep+w*.3*t2)/Math.PI)*Math.PI+(i%2?.12:-.1);x+=v[0]*.35*q;y=y0-10-(vb*q-.5*G*q*q);r=rep+(but-rep)*q/t2}
      c.save();c.globalAlpha*=al;if(lave){c.beginPath();c.rect(-2000,-2000,4000,2000+y0);c.clip()}else if(z>=0&&!(S.trou&&S.trou(x*s,i))){c.fillStyle='rgba(8,4,22,.38)';c.beginPath();c.ellipse(x,y0+2,17,3.4,0,0,6.2832);c.fill()}
      if(S.trou&&z>=0){const h=S.trou(x*s,i);y+=h/s;r+=h*.008}c.translate(x,y);c.rotate(r);c.translate(-C[0],-C[1]);c.drawImage(b.e,b.box[0],b.box[1],b.box[2],b.box[3]);c.restore();
      if(lave&&z>=0)LB.fx.eclabousse(c,x,y0-4,z/.5,26,24,41+i)});c.restore()}}};
