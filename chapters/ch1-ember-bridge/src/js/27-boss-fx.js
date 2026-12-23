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
  function flamme(c,x,y,w,h,l,ph,a){if(h<2||a===0)return;const A=c.globalAlpha;if(a!=null)c.globalAlpha=A*a;const pied=Math.min(w*.3,h*.08);
    for(let j=0;j<4;j++){const s=[1,.72,.44,.2][j],ww=w*s*1.04,hh=h*(.22+.78*[1,.8,.56,.36][j]),q=Math.sin(ph+j*.55)*w*.8*s,q2=Math.sin(ph*1.3+1.4+j*.5)*w*.3*s,tx=x+l*(.2+.8*s)+q,ty=y-hh;
      c.fillStyle=T4[j];c.beginPath();c.moveTo(x,y+pied*s);c.bezierCurveTo(x-ww*.8,y+pied*s,x-ww*1.25,y-hh*.2,x-ww*.72+q2*.5,y-hh*.42);c.bezierCurveTo(x-ww*.35+q2,y-hh*.62,x+l*.35*s+q2-ww*.3,y-hh*.72,tx,ty);
      c.bezierCurveTo(x+l*.4*s+ww*.42+q*.3,y-hh*.74,x+ww*.25-q2*.4,y-hh*.56,x+ww*.62+q2*.4,y-hh*.36);
      if(j<2&&w>7){c.quadraticCurveTo(x+ww*.95+q2*.6,y-hh*.46,x+ww*1.02+q2*1.4+l*.15,y-hh*.62);c.quadraticCurveTo(x+ww*1.3,y-hh*.34,x+ww*1.02,y-hh*.16)}
      c.quadraticCurveTo(x+ww*.9,y+pied*s,x,y+pied*s);c.fill()}
    c.globalAlpha=A}
  /* lambeau : flamme arrachée, effilée aux deux bouts, qui ondule en montant */
  function lambeau(c,x,y,w,h,l,ph){if(h<4||w<.6)return;const s=Math.sin(ph)*w*1.1,s2=Math.sin(ph+1.6)*w;for(let j=0;j<3;j++){const k=[1,.62,.3][j],ww=w*k,hh=h*(.5+.5*k),y0=y-(h-hh)*.34;c.fillStyle=T4[j+(j?1:0)];c.beginPath();c.moveTo(x-l*.3*k-s2*.7*k,y0+hh*.2);c.bezierCurveTo(x-ww*1.3-s2*.3,y0-hh*.06,x-ww*.7+s2*.5,y0-hh*.42,x+l*k+s*k,y0-hh);c.bezierCurveTo(x+ww*.55+s2*.6+l*.3,y0-hh*.52,x+ww*1.25-s2*.2,y0-hh*.2,x-l*.3*k-s2*.7*k,y0+hh*.2);c.fill()}}
  const etoile=LB.fx.etoile;
  /* éclats : pierres à deux faces qui tournent, et étincelles étirées par leur vitesse */
  function eclats(c,x,y,t,nb,col,v,seed,sol,g){if(t<0||t>.8)return;g=g==null?500:g;const r=rnd(seed),L=Array.isArray(col);
    for(let i=0;i<nb;i++){const a=-Math.PI*.5+(r()-.5)*4,s=v*(.4+r()),vx=Math.cos(a)*s,vy=Math.sin(a)*s,px=x+vx*t,y0=y+vy*t+g*t*t,bas=sol!=null&&y0>sol,py=bas?sol:y0,d=(3+r()*7)*(1-t/.8),q=bas?r()*6:r()*6+t*9;c.fillStyle=L?col[i%col.length]:col;
      if(i%3===0&&!bas){const wx=vx,wy=vy+2*g*t,m=Math.hypot(wx,wy)||1,ux=wx/m,uy=wy/m,l=d*(1.2+m*.0052),w=d*.34;c.beginPath();c.moveTo(px+ux*d,py+uy*d);c.quadraticCurveTo(px-uy*w,py+ux*w,px-ux*l,py-uy*l);c.quadraticCurveTo(px+uy*w,py-ux*w,px+ux*d,py+uy*d);c.fill();continue}
      const A=Math.cos(q)*d,B=Math.sin(q)*d;c.beginPath();c.moveTo(px+A,py+B);c.lineTo(px-B*.72,py+A*.72);c.lineTo(px-A*.9,py-B*.9);c.lineTo(px+B*.6,py-A*.6);c.closePath();c.fill();
      c.fillStyle='rgba(255,236,214,.34)';c.beginPath();c.moveTo(px+A,py+B);c.lineTo(px-B*.72,py+A*.72);c.lineTo(px-A*.9,py-B*.9);c.closePath();if(B<0||A<0)c.fill()}}
  /* flammes de rage : dans le dos et au ras du sol, elles suivent le vacillement de la couronne */
  const DOS=[[-92,-246,20,104,-34],[-54,-272,26,150,-40],[0,-280,30,176,-14],[52,-276,26,146,22],[96,-262,21,116,40],[130,-238,17,86,44],[-120,-214,15,72,-40]],SOL=[-170,-128,-92,88,124,170];
  function rageDerriere(c,t,f){if(!(f>.01))return;c.save();c.scale(.8,.8);DOS.forEach(([x,y,w,h,l],i)=>{const v=(t*1.15+i*.37)%1;flamme(c,x,y,w,h*f*(.86+.14*Math.sin(t*9+i*2)),l,t*11+i*1.7);lambeau(c,x+l*(.7+v*.9)+Math.sin(t*6+i)*6,y-h*f*(.8+v*.75),w*.34*(1-v),h*.24*(1-v)*f,l*.2,t*13+i)});c.restore()}
  function rageSol(c,t,f){if(!(f>.01))return;c.save();c.scale(.8,.8);if(typeof Q!=='undefined'&&Q&&!R){for(let i=0;i<8;i++){const v=(t*1.05+i*.125)%1,sd=i%2?1:-1;lambeau(c,sd*(52+(i%3)*24)+Math.sin(t*5+i)*7,-16-v*120,8*(1-v)*f,60*Math.sin(Math.PI*(v*.8+.14))*f,sd*12,t*8+i)}c.restore();return}SOL.forEach((x,i)=>flamme(c,x,2,11+(i%3)*3,(34+(i%3)*18)*f*(.8+.2*Math.sin(t*15+i)),x<0?-9:9,t*13+i));c.restore()}
  /* tornade : entonnoir lisse, cinq rubans de feu qui tournent autour (dos sombre, devant clair), langues arrachées au sommet, pied qui rabote le sol */
  function tornade(c,x,y,h,w,t,a,fume){if(h<6)return;a=a==null?1:a;if(a<=.01)return;w*=1.5;h*=1.12;const A=c.globalAlpha;c.globalAlpha=A*Math.min(1,a*1.6);w*=.35+.65*Math.min(1,a*1.3);
    const ax=u=>x+Math.sin(t*5.2-u*3.4)*w*.42*u,rr=u=>w*(.15+.62*u*u+.46*u)*(1+.09*Math.sin(t*14-u*9)+.05*Math.sin(t*23-u*21)),N=12;
    const ruban=(k,dv,ep,col)=>{const M=30;let on=0;const E=[];for(let i=0;i<=M;i++){const u=i/M*1.02,th=k*TAU/5+t*10.5-u*6.6,z=Math.sin(th)*(dv?1:-1);if(z>0){const r=rr(u)*(dv?1.05:.98),px=ax(u)+Math.cos(th)*r,py=y-u*h+Math.sin(th)*r*.24,e=ep*(.35+.9*u)*Math.pow(z,.7);E.push(px,py,e);on=1}
        if((z<=0||i===M)&&on){const m=E.length/3;if(m>1){for(let q=0;q<m;q++)p(E[q*3],E[q*3+1]-E[q*3+2]);for(let q=m-1;q>=0;q--)p(E[q*3],E[q*3+1]+E[q*3+2]*.6);lisse(c,col)}n=0;E.length=0;on=0}}};
    /* fumée : des volutes que la tornade laisse derrière elle (côté Colosse), sans contour ; le feu, plus clair, se détache dessus */
    if(fume){for(let i=0;i<16;i++){const v=(t*.85+i/16)%1,u=.12+.86*((i*7)%16)/15;vol(ax(u)+rr(u)*.45+v*w*(1.5+.7*u),y-u*h*(.98+.1*v)-v*h*.14+Math.sin(t*3+i*2)*4,h*(.085+.075*u)*Math.sin(Math.PI*Math.min(1,.22+v*.78)))}volutes(c,FUM[0],FUM[1],FUM[2]*Math.min(1,h/70))}
    for(let k=0;k<5;k++)ruban(k,0,h*.05,'#6e1a18');
    for(let j=0;j<2;j++){const s=[1,.62][j],H=[1,.9][j];for(let i=0;i<=N;i++){const u=i/N*H;p(ax(u)-rr(u)*s*.86,y-u*h)}for(let i=N;i>=0;i--){const u=i/N*H;p(ax(u)+rr(u)*s*.86,y-u*h+(i===N?-4:0))}lisse(c,fume?j?'#d4501f':'#7a1c18':j?'#c2431c':'#8e2418')}
    for(let k=0;k<5;k++){ruban(k,1,h*.058,fume?k%2?'#ffb84e':'#ff9a35':k%2?'#ff9a35':'#ea6a24');ruban(k+.13,1,h*(fume?.032:.022),fume?'#fff0b4':'#ffe08a')}
    for(let i=0;i<6;i++){const v=(t*1.5+i/6)%1,th=i*2.1+t*3,s=Math.cos(th),r=rr(1),bx=ax(1)+s*r*(.7+.5*v),by=y-h*(1+.16*v)+6;flamme(c,bx,by,w*.22*(1-v*.8),h*.3*(1-v),s*w*.9,t*15+i*2)}
    for(let i=0;i<8;i++){const v=(t*1.1+i*.125)%1,u=.12+v*.8,sd=i%2?1:-1,z=Math.sin(Math.PI*Math.min(1,v*1.1));lambeau(c,ax(u)+sd*rr(u)*.93,y-u*h+h*.05,w*.13*z,h*(.13+.1*u)*z,sd*w*(.28+.3*u),t*11+i*2)}
    for(let i=0;i<4;i++)flamme(c,ax(0)+(i-1.5)*w*.26,y+2,w*.13,h*.15*(1+.3*Math.sin(t*17+i*2)),(i-1.5)*w*.3,t*16+i);
    for(let i=0;i<9;i++){const u=(i*.13+t*.9)%1,q=t*9+i*1.9,r=rr(u)*(1.25+.25*u),px=ax(u)+Math.cos(q)*r,py=y-u*h+Math.sin(q)*r*.26,z=3.2*(1-u*.5),d=-Math.sin(q);c.fillStyle=i%2?'#ffe08a':'#ff9a35';c.beginPath();c.moveTo(px+d*z*2,py);c.quadraticCurveTo(px,py-z,px-d*z*2.6,py+z*.4);c.quadraticCurveTo(px,py+z,px+d*z*2,py);c.fill()}
    c.globalAlpha=A}
  /* geyser : la colonne jaillit, s'ouvre en couronne et retombe en langues ; pied brûlant sur les dalles */
  function geyser(c,x,u,t,Y0){if(u<0||u>1)return;const m=eo(u/.16),f=sm((u-.68)/.32),H=330*m*(1-f*.55),W=58*(1-f)*(1+.25*(1-m)),y=Y0;if(W<2||H<4)return;
    for(let j=0;j<5;j++){const w=W*[1,.77,.54,.3,.12][j],hk=H*[1,.95,.87,.76,.6][j],N=9,dx=i=>Math.sin(t*15-i*1.25+j*.4)*(3+i*.9);
      for(let i=0;i<=N;i++){const v=i/N,q=w*(1.3-1.25*v+1.05*v*v)*(1+.2*Math.sin(t*19-i*2.1+j));p(x-q+dx(i),y-v*hk)}
      const tp=w*1.1;p(x-tp*.62+dx(N),y-hk-26*m*(1+.3*Math.sin(t*21)));p(x-tp*.28+dx(N),y-hk-6);p(x+tp*.05+dx(N),y-hk-46*m*(1+.25*Math.sin(t*18+2)));p(x+tp*.38+dx(N),y-hk-4);p(x+tp*.7+dx(N),y-hk-22*m);
      for(let i=N;i>=0;i--){const v=i/N,q=w*(1.3-1.25*v+1.05*v*v)*(1+.2*Math.sin(t*19-i*2.1+j+2.4));p(x+q+dx(i),y-v*hk)}
      lisse(c,j<4?T4[j]:'#fff6d8')}
    /* langues qui retombent de la couronne */
    const ch=sm((u-.1)/.25)*(1-f);if(ch>.05)for(let i=0;i<10;i++){const v=(t*1.35+i*.1)%1,sd=i%2?1:-1,e=.6+((i*7)%5)*.16,px=x+sd*W*(.55+1.5*v*e),py=y-H*(.9+.34*v*e-1.05*v*v),z=ch*(1-v);lambeau(c,px,py,9*z*e+1,46*z*e,-sd*14*v,t*9+i)}
    for(let i=0;i<7;i++){const k=(i-3)/3;flamme(c,x+k*W*1.75,y+3,12,(66-Math.abs(k)*30)*m*(1-f)*(1+.22*Math.sin(t*17+i)),k*34,t*13+i)}
    const r=rnd(88);for(let i=0;i<18;i++){const v=(r()+t*1.9)%1,px=x+(r()-.5)*W*3.6*(.5+v),py=y-v*(H+70),z=4.4*(1-v*.7)*(1-f);c.fillStyle=i%2?'#ffe08a':'#ff9a35';c.beginPath();c.moveTo(px,py-z*2.2);c.quadraticCurveTo(px+z*1.1,py,px,py+z);c.quadraticCurveTo(px-z*1.1,py,px,py-z*2.2);c.fill()}}
  /* lame : croissant qui file le long d'un arc (P0, bombé, P1), la queue rattrape la tête */
  function lame(c,x0,y0,x1,y1,bo,k0,k1,w,tons){if(k1-k0<.03)return;const dx=x1-x0,dy=y1-y0,cx=(x0+x1)/2-dy*bo,cy=(y0+y1)/2+dx*bo,N=9;
    for(const [s,col] of tons){for(let q=0;q<2;q++)for(let i=0;i<=N;i++){const e=(q?N-i:i)/N,u=lp(k0,k1,e),v=1-u,px=v*v*x0+2*v*u*cx+u*u*x1,py=v*v*y0+2*v*u*cy+u*u*y1,tx=2*v*(cx-x0)+2*u*(x1-cx),ty=2*v*(cy-y0)+2*u*(y1-cy),L=Math.hypot(tx,ty)||1,ww=w*s*Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(e,1.5)*.94+.03)),.8)*(q?-.35:1);p(px-ty/L*ww,py+tx/L*ww)}lisse(c,col)}}
  const GRIF=[[1,'#8e2418'],[.74,'#d4501f'],[.46,'#ffb84a'],[.17,'#fff6d8']];
  /* trois lacérations : la patte passe, le feu reste un instant dans l'air et se referme */
  function trois(c,x,y,sens,u,L,w){if(u<=0||u>=1)return;const k1=eo(u*3.1),k0=sm((u-.3)/.62);
    for(let i=0;i<3;i++){const o=(i-1)*L*.18,e=1-Math.abs(i-1)*.12,xa=x+o+L*.52*sens*e,ya=y-L*.56*e+i*L*.05,xb=x+o-L*.44*sens*e,yb=y+L*.5*e+i*L*.05;lame(c,xa,ya,xb,yb,.26*sens,Math.min(k0+i*.03,1),cl(k1*1.05-i*.05),w*(1-.8*sm((u-.42)/.4)),GRIF)}
    const r=rnd(7);for(let i=0;i<9;i++){const v=cl((u-.1-r()*.2)/.7);if(v<=0||v>=1)continue;const e=r(),px=x+lp(.5,-.45,e)*L*sens+(r()-.5)*L*.4+sens*-26*v,py=y+lp(-.5,.5,e)*L+60*v*v,z=4*(1-v);c.fillStyle=i%2?'#ffe08a':'#ff9a35';c.beginPath();c.moveTo(px,py-z*1.8);c.quadraticCurveTo(px+z,py,px,py+z);c.quadraticCurveTo(px-z,py,px,py-z*1.8);c.fill()}}
  /* croissant de lumière à pointes fines */
  function croissant(c,x,y,a,R,col,ep){const b=1.32,A=Math.cos(a),B=Math.sin(a);c.fillStyle=col;if(col==='#ffe9a0')R/=.86;else if(col==='#fffbea')R/=.6;const d=R*(1.5-ep*.8);c.beginPath();c.arc(x,y,R,a-b,a+b);c.quadraticCurveTo(x+A*d,y+B*d,x+Math.cos(a-b)*R,y+Math.sin(a-b)*R);c.fill()}
  /* fuseau : trait de lumière ou de vitesse, courbe et effilé */
  function fuseau(c,x0,y0,x1,y1,w,col){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;c.fillStyle=col;c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(x0+dx*.25+nx*w*1.1,y0+dy*.25+ny*w*1.1,x0+dx*.55+nx*w*.8,y0+dy*.55+ny*w*.8,x1,y1);c.bezierCurveTo(x0+dx*.55-nx*w*.3,y0+dy*.55-ny*w*.3,x0+dx*.25-nx*w*.5,y0+dy*.25-ny*w*.5,x0,y0);c.fill()}
  /* volutes : une seule masse mate (aucune transparence qui se superpose), éclairée d'en haut, qui se défait en rapetissant */
  const VX=new Float32Array(192);let vn=0;const vol=(x,y,r)=>{if(!(r>.6)||vn>174)return;const h=(vn*1.7)%6.28;VX[vn++]=x;VX[vn++]=y;VX[vn++]=r;if(r<5)return;for(let i=0;i<2;i++){const a=h+i*2.3,k=.52+.16*i;VX[vn++]=x+Math.cos(a)*r*.82;VX[vn++]=y+Math.sin(a)*r*.5-r*.12;VX[vn++]=r*k}};
  function volutes(c,col,clair,a){if(!vn)return;const A=c.globalAlpha;c.globalAlpha=A*(a==null?.9:a);
    c.fillStyle=col;c.beginPath();for(let i=0;i<vn;i+=3){const r=VX[i+2];c.moveTo(VX[i]+r,VX[i+1]);c.ellipse(VX[i],VX[i+1],r,r*.82,0,0,TAU)}c.fill();
    c.fillStyle=clair;c.beginPath();for(let i=0;i<vn;i+=3){const r=VX[i+2]*.62;if(r<2)continue;const x=VX[i]-r*.34,y=VX[i+1]-r*.46;c.moveTo(x+r,y);c.ellipse(x,y,r,r*.74,0,0,TAU)}c.fill();c.globalAlpha=A;vn=0}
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
  /* rayon de lumière : naît fin à la lanterne, s'épanouit sur la cible, finit rond ; il se referme en s'amincissant */
  function rayon(c,f,to,u,w){if(u<=0||u>=1)return;const l=eo(u/.16),g=1-sm((u-.62)/.38),dx=(to[0]-f[0])*l,dy=(to[1]-f[1])*l,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
    for(const [s,col] of [[1,'#d9973a'],[.74,'#ffd66a'],[.5,'#ffefb4'],[.24,'#fffbea']]){const ww=w*s*g;for(let q=0;q<2;q++)for(let i=0;i<=8;i++){const v=(q?8-i:i)/8,h=ww*(.14+.86*Math.pow(v,.75))*(1+.07*Math.sin(v*11-u*40))*(q?-1:1);p(f[0]+dx*v+nx*h,f[1]+dy*v+ny*h);if(!q&&i===8)p(f[0]+dx+dx/L*ww*.9,f[1]+dy+dy/L*ww*.9)}lisse(c,col)}
    etoile(c,f[0],f[1],w*1.15*g,8,u*7,'#fffbea',.4)}
  /* la lanterne se charge : la lumière afflue en filets courbes, le cœur gonfle */
  function charge(c,L,u,t){if(u<=0||u>=1)return;const k=sm(u),f=1-sm((u-.9)/.1);for(let i=0;i<9;i++){const v=(u*2.2+i*.137)%1,a=i*2.4+v*1.5,d=(1-v)*(34+40*k)+6,a2=a-.5,d2=d+12+14*k;c.fillStyle=i%2?'#ffe9a0':'#f2b640';const x0=L[0]+Math.cos(a)*d,y0=L[1]+Math.sin(a)*d,x1=L[0]+Math.cos(a2)*d2,y1=L[1]+Math.sin(a2)*d2;fuseau(c,x0,y0,x1,y1,2.6*v+.6,c.fillStyle)}
    etoile(c,L[0],L[1],(12+30*k)*f,8,t*3,'#ffd66a',.5);etoile(c,L[0],L[1],(7+15*k)*f,8,-t*4,'#fffbea',.55)}
  /* boule de feu : cœur qui bout, chevelure qui traîne */
  function boule(c,s,e,u,t){const D=[];for(let i=0;i<=8;i++){const v=Math.max(0,u-i*.045);D.push([lp(s[0],e[0],v),lp(s[1],e[1],v)+Math.sin(v*14-t*3)*2.5*i*.4])}sillage(c,D,17);const q=D[0];for(let j=0;j<4;j++){const r=[19,15.5,11,6][j];for(let i=0;i<10;i++){const a=i*TAU/10+t*5*(j%2?-1:1);p(q[0]+Math.cos(a)*r*(1+.13*Math.sin(i*2.6+t*17+j)),q[1]+Math.sin(a)*r*(1+.13*Math.sin(i*2.6+t*17+j)))}lisse(c,T4[j])}}
  /* braise : le feu qui colle à un projectile, quatre tons, bord qui bout */
  function braise(c,x,y,R,t){for(let j=0;j<4;j++){const r=R*[1.16,1.07,.96,.86][j];for(let i=0;i<11;i++){const a=i*TAU/11+t*3*(j%2?-1:1),k=1+.12*Math.sin(i*2.6+t*17+j);p(x+Math.cos(a)*r*k,y+Math.sin(a)*r*k)}lisse(c,T4[j])}}
  /* onde de flammes : une crête qui déferle, penchée vers sa cible, et sa traîne basse */
  function vague(c,x,y,H,sg,t){const M=7,L=235;for(let j=0;j<4;j++){const k=[1,.77,.52,.3][j],l=L*[1,.9,.76,.56][j],b=j*7;p(x+sg*(16-b),y+4-j*2);p(x+sg*(30-b),y-H*k*.16);p(x+sg*(24-b),y-H*k*.44);
      for(let i=0;i<=M;i++){const v=i/M,r=((i*4+2)%5)/4,h=H*k*Math.pow(1-v*.93,1.15)*(i?.72+.3*r:1)*(1+.09*Math.sin(t*15+i*2.3+j*.5)),px=x-sg*(l*v+b),pe=h*(.3+.05*Math.sin(t*10+i));if(i){p(px+sg*l*.5/M+sg*h*.05,y-h*.36)}p(px+sg*(l*.035+pe*.55),y-h*.66);p(px+sg*pe*1.35,y-h*1.13);p(px+sg*(pe*.3-l*.035),y-h*.7)}
      p(x-sg*(l*1.02+b),y-3);for(let i=6;i>0;i--)p(x-sg*(l*i/6+b),y+4+(i%2?2:-2)-j*2);lisse(c,T4[j])}
    for(let i=0;i<7;i++){const v=(t*1.7+i/7)%1;lambeau(c,x+sg*(46-v*150)-sg*i*9,y-H*(1.02-v*.42)-24*v,8*(1-v),58*(1-v),-sg*22,t*9+i)}}
  /* brasier : un seul lit de feu continu, crêtes qui se croisent (x0 à x1, h(v) hauteur, m ampleur) */
  function brasier(c,x0,x1,y,H,m,t,seed){if(m<.02)return;const M=9,L=x1-x0;for(let j=0;j<4;j++){const k=[1,.78,.52,.3][j],b=L*[0,.025,.06,.11][j],a0=x0+b,l=L-2*b;p(a0-4,y+4-j*2);p(a0-10,y-6-j*2);
      for(let i=0;i<=M;i++){const v=i/M,r=((i*5+seed*3)%7)/7,h=H*m*k*(.42+.58*r)*Math.pow(Math.sin(Math.PI*(.08+.84*v)),.6)*(1+.16*Math.sin(t*13+i*2.4+j*.5)),sw=Math.sin(t*9+i*1.8+j*.4)*L*.028;if(i)p(a0+l*(v-.5/M),y-h*.22);p(a0+l*v+sw*.5-l*.018,y-h*.72);p(a0+l*v+sw*1.5,y-h*1.12);p(a0+l*v+sw*.4+l*.024,y-h*.6)}p(a0+l+10,y-6-j*2);p(a0+l+4,y+4-j*2);for(let i=5;i>0;i--)p(a0+l*i/6,y+4+(i%2?2:-3)-j*2.4);lisse(c,T4[j])}
    for(let i=0;i<5;i++){const v=(t*1.3+i*.2)%1,x=x0+L*((i*.37+seed*.21)%1);lambeau(c,x+Math.sin(t*5+i)*8*v,y-H*m*(.6+.8*v),L*.036*(1-v)*m,H*.34*(1-v)*m,0,t*9+i)}}
  /* rugissement : le feu sort de terre des deux côtés du corps et des lambeaux montent le long de lui */
  function rugi(c,env,u,t){if(env<.02)return;brasier(c,-300,-62,4,185,env,t,1);brasier(c,62,300,4,195,env,t+.7,4);for(let i=0;i<9;i++){const v=(u*1.25+i/9)%1,sd=i%2?1:-1,x=sd*(118+(i%3)*30-34*v)+Math.sin(u*7+i*2)*9,z=Math.sin(Math.PI*Math.min(1,v*1.15+.05));lambeau(c,x,-60-v*270,10*z*env,74*z*env,-sd*16,t*8+i*1.9)}}
  /* gerbe d'explosion : une masse de feu à langues courbes qui s'ouvre, se creuse et se défait en lambeaux */
  function gerbe(c,u,B,t){if(u>=1)return;const o=eo(u*2.2),f=1-sm((u-.3)/.66),M=13;for(let j=0;j<4;j++){const k=[1,.8,.56,.32][j]*(1-.35*u*Math.min(1,j));if(f<=.03)break;for(let i=0;i<M;i++){const a=-Math.PI+(i+.5)/M*TAU+Math.sin(i*5.3)*.16,up=.72+.38*Math.max(0,-Math.sin(a)),R=(46+72*((i*7)%5+1)/5)*B*o*k*up*(.55+.45*f),r=(26+20*f)*B*o*k*f,w=.5*TAU/M*(.25+.75*f),tw=.05+.1*Math.sin(t*11+i);
        p(Math.cos(a-w)*r,Math.sin(a-w)*r);p(Math.cos(a-w*.35+tw*.25)*R*.78,Math.sin(a-w*.35+tw*.25)*R*.78);p(Math.cos(a+tw)*R*1.16,Math.sin(a+tw)*R*1.16);p(Math.cos(a+w*.4+tw*.1)*R*.62,Math.sin(a+w*.4+tw*.1)*R*.62)}lisse(c,T4[j])}
    for(let i=0;i<8;i++){const a=-Math.PI*(.06+.88*i/7),v=cl((u-.12)/.8);if(v<=0||v>=1)continue;const d=(70+34*(i%3))*B*(.6+.8*eo(v)),z=1-v;lambeau(c,Math.cos(a)*d,Math.sin(a)*d-26*v,7*z*B,44*z*B,Math.cos(a)*16,t*9+i)}}
  return{lame,braise,lambeau,rugi,gerbe,flamme,etoile,eclats,rageDerriere,rageSol,tornade,geyser,trois,croissant,fuseau,fumee,poussiere,pierre,sillage,rayon,charge,boule,vague,volutes,vol};
})();

/* ===== COLFX : les aides de dessin que se partagent les trois phases (réaction, aplat, éclat d'impact, éclats, flammes, jet) =====
   Le contexte et les coordonnées viennent de l'appelant ; aucune image créée. Mouvement réduit : l'appelant ne lance pas les éclats et passe t = 0 aux flammes. */
const COLFX=(()=>{
  const TAU=6.283185307179586,choc=LB.watcherChoc;   /* la même réaction que le Veilleur (shared/js/20-watcher.js) : monte en 80 ms, tient, revient */
  function poly(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
  /* ondes de braise au sol à l'éclat du cri : u = secondes depuis le cri (deux anneaux décalés de .18 s, .8 s chacun) */
  const OND=['#d4501f','#ff9a35'];
  function ondes(c,u){for(let i=0;i<2;i++){const v=(u-i*.18)/.8,r=64+v*344;LB.fx.onde(c,0,2,r,r*.09,v,i?9:13,OND,i*1.7)}}
  return {choc,poly,ondes,jet:LB.fx.jet,etoile:FXN.etoile,eclats:FXN.eclats,flamme:FXN.flamme,rageDerriere:FXN.rageDerriere,rageSol:FXN.rageSol};
})();
/* ---------- blessures des rages : le choc et ce qui part en éclats (planche docs/planches/c1-blessures-2.html) ; le corps blessé est peint dans 26-boss-body.js ----------
   S.bl = instant (horloge de la phase) où chaque cran a cassé : g, s en phase I ; b, t en phase II. blesse(S,k) le note une seule fois.
   Les morceaux volent, touchent une fois, rebondissent, restent au sol, puis s'effacent ; dans la lave (phase II) ils s'enfoncent. */
const blesse=(S,k)=>{if(S.bl[k]==null)S.bl[k]=S.time};
const BLES={CRAN:{g:1,s:2,b:3,t:4},T:{reste:2.6,efface:3.4,gerbe:.7,fond:.55},G:820,COL:['#ffdc93','#ff8b35','#c63d17','#5e2f50','#3d1d42'],
  /* rig : repère du corps ; toW : vers l'écran ; s : échelle ; sol : hauteur de l'impact à l'écran */
  chute(c,S,rig,toW,s,sol,lave){const T=BLES.T,G=BLES.G;for(const k in BLES.CRAN){const a=S.bl[k],u=S.time-a;if(a==null||u<0||u>T.efface)continue;const n=BLES.CRAN[k],L=COLOSSE.eclats(n);
    const P=S.bl['_'+k]||(S.bl['_'+k]=L.map(m=>{const p=toW(m[1](rig));return[p[0]/s,(p[1]-sol)/s]}));
    c.save();c.translate(0,sol);c.scale(s,s);   /* repère du corps, sol à 0 : les vitesses sont celles de la planche */
    if(!reduce&&u<T.gerbe)P.forEach((p,i)=>{if(i<(n===3?10:4)&&i%2===0)COLFX.eclats(c,p[0],p[1],u,12,BLES.COL,230,17+i*5+n,0)});
    L.forEach(([b,,v,w,C=[0,0]],i)=>{const p=P[i],y0=(i*7)%13-4,al=u<T.reste?1:clamp01((T.efface-u)/(T.efface-T.reste));
      /* premier contact, un rebond, puis il reste posé */
      const h=y0-10-p[1],t1=(-v[1]+Math.sqrt(v[1]*v[1]+2*G*Math.max(1,h)))/G,vb=(v[1]+G*t1)*.28,t2=2*vb/G,z=u-t1;let x=p[0]+v[0]*Math.min(u,t1),y,r;
      if(z<0){y=p[1]+v[1]*u+.5*G*u*u;r=w*u}
      else if(lave){if(z>T.fond)return;y=y0-10+44*z;r=w*t1}
      else{const q=Math.min(z,t2),rep=w*t1,but=Math.round((rep+w*.3*t2)/Math.PI)*Math.PI+(i%2?.12:-.1);x+=v[0]*.35*q;y=y0-10-(vb*q-.5*G*q*q);r=rep+(but-rep)*q/t2}
      c.save();c.globalAlpha*=al;if(lave){c.beginPath();c.rect(-2000,-2000,4000,2000+y0);c.clip()}else if(z>=0){c.fillStyle='rgba(8,4,22,.38)';c.beginPath();c.ellipse(x,y0+2,17,3.4,0,0,6.2832);c.fill()}
      c.translate(x,y);c.rotate(r);c.translate(-C[0],-C[1]);c.drawImage(b.e,b.box[0],b.box[1],b.box[2],b.box[3]);c.restore();
      if(lave&&z>=0)LB.fx.eclabousse(c,x,y0-4,z/.5,26,24,41+i)});c.restore()}}};
