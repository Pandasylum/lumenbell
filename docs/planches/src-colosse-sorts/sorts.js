/* ===== sorts et contres propres au Chapitre I : seul le dessin change (instants, trajets, portée et impacts restent ceux du jeu).
   SRT.regle(vrai) met le nouveau dessin, SRT.regle(faux) rend celui du jeu. Demande contres.js (CN_ : rayon et corps du Veilleur communs). ===== */
const SRT=(()=>{
  const PI=Math.PI,TAU=PI*2,cl=v=>v<0?0:v>1?1:v,sm=u=>{u=cl(u);return u*u*(3-2*u)},eo=u=>1-Math.pow(1-cl(u),3),lp=(a,b,u)=>a+(b-a)*u,FX=LB.fx,HZ=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
  const FEU=['#8e2418','#d4501f','#ff9a35','#ffe08a'],OR=['#d9782c','#ffc85e','#ffe9a8','#fffdf0'];
  const B=new Float32Array(800);let n=0;const P=(x,y)=>{if(n<798){B[n++]=x;B[n++]=y}};
  function lisse(c,col){const m=n>>1;n=0;if(m<3)return;c.fillStyle=col;c.beginPath();c.moveTo((B[2*m-2]+B[0])/2,(B[2*m-1]+B[1])/2);for(let i=0;i<m;i++){const k=(i+1)%m;c.quadraticCurveTo(B[2*i],B[2*i+1],(B[2*i]+B[2*k])/2,(B[2*i+1]+B[2*k+1])/2)}c.closePath();c.fill()}
  const hor=()=>reduce?0:R?R.time:Q?Q.time:G.time;

  /* ---- le marteau (I) : la masse arrache une flamme à l'air. Bord d'attaque net sur la course de la tête, langues qui se couchent et se détachent derrière. S : [main x, y, tête x, y, instant] ---- */
  function marteau(c,S){let m=S.length;if(m<2)return;/* la course est lue en angle autour de la main : la flamme suit l'arc de la masse, elle ne la dépasse jamais en ligne droite */let an=null;S=S.map(q=>{const dx=q[2]-q[0],dy=q[3]-q[1];let a=Math.atan2(dy,dx);if(an!=null)a-=TAU*Math.round((a-an)/TAU);an=a;return[q[0],q[1],a,Math.hypot(dx,dy),q[4]]});{const a=S[m-2],b=S[m-1],k=G.time-b[4]<.05?.9:0;S=S.concat([[0,1,2,3].map(i=>b[i]+(i===3?0:i===2?Math.max(-.4,Math.min(.4,(b[i]-a[i])*k)):(b[i]-a[i])*k)).concat(b[4])]);m++}const t=hor(),N=26,at=v=>{const f=v*(m-1),i=Math.min(m-2,f|0),k=f-i,a=S[i],b=S[i+1],p=S[Math.max(0,i-1)],q=S[Math.min(m-1,i+2)],h=j=>{const k2=k*k,k3=k2*k;return .5*(2*a[j]+(b[j]-p[j])*k+(2*p[j]-5*a[j]+4*b[j]-q[j])*k2+(3*a[j]-p[j]-3*b[j]+q[j])*k3)};const x=h(0),y=h(1),an=h(2),l=h(3);return[x,y,x+Math.cos(an)*l,y+Math.sin(an)*l]};
    const A=c.globalAlpha,D=[];for(let i=0;i<=N;i++)D.push(at(i/N));
    const bord=(e,k)=>{const i=Math.min(N,Math.max(0,Math.round(e*N))),d=D[i];return[d[2]+(d[0]-d[2])*k,d[3]+(d[1]-d[3])*k]};
    for(let j=0;j<4;j++){const ep=[.46,.35,.23,.12][j],s0=[0,.16,.36,.6][j];c.globalAlpha=A*[.82,.92,.95,1][j];
      for(let i=0;i<=N;i++){const e=lp(s0,1,i/N),p=bord(e,-.1+.03*j+.12*(1-e));P(p[0],p[1])}
      for(let i=N;i>=0;i--){const e=lp(s0,1,i/N),w=Math.pow((e-s0)/(1-s0),.6),g=(i+j)%5,lo=[.5,.72,1.25,.8,.55][g]*(.75+.5*HZ((i+j)/5|0,j+3))*(1+.18*Math.sin(t*31+i*1.3+j)),p=bord(Math.max(0,e-[0,.05,.15,.06,0][g]*(1-s0)),-.1+.03*j+.12*(1-e)+ep*w*lo);P(p[0],p[1])}
      lisse(c,FEU[j])}
    c.globalAlpha=A;
    /* lambeaux qui se détachent et montent, braises semées sur la course */
    for(let i=0;i<9;i++){const e=.08+.84*HZ(i,2),a=G.time-S[Math.min(m-1,Math.round(e*(m-1)))][4],p=bord(e,.1+.34*HZ(i,4)),z=1-a/.22;if(z<=0)continue;FXN.lambeau(c,p[0]-8*a*60*.2,p[1]-60*a,9*z,52*z,14,t*13+i)}
    for(let i=0;i<14;i++){const e=HZ(i,6),a=G.time-S[Math.min(m-1,Math.round(e*(m-1)))][4],p=bord(e,-.05+.3*HZ(i,7)),z=3.4*(1-a/.3);if(z<=.3)continue;const x=p[0]+(HZ(i,8)-.5)*160*a,y=p[1]-20*a+260*a*a;c.fillStyle=FEU[2+i%2];c.beginPath();c.moveTo(x,y-z*2);c.lineTo(x+z*.8,y);c.lineTo(x,y+z*1.4);c.lineTo(x-z*.8,y);c.fill()}}

  /* ---- l'astre du Veilleur (I) : un petit soleil qui bout, deux anneaux de lumière qui tournent autour en volume, une chevelure d'or ---- */
  function anneau(c,x,y,r,inc,rot,w,dv,col){const M=18;for(let q=0;q<2;q++)for(let i=0;i<=M;i++){const v=(q?M-i:i)/M,a=(dv?0:PI)+v*PI,e=w*Math.sin(v*PI)*(q?-1:1),X=Math.cos(a)*(r+e),Y=Math.sin(a)*(r+e)*inc,C=Math.cos(rot),S_=Math.sin(rot);P(x+X*C-Y*S_,y+X*S_+Y*C)}lisse(c,col)}
  function astre(c,x,y,r,t){const A=c.globalAlpha;for(let k=0;k<2;k++)anneau(c,x,y,r*(1.75-.3*k),.34,t*(k?-1.7:1.3)+k*1.4,r*.17,0,k?'#d9782c':'#e59a35');
    for(let i=0;i<9;i++){const a=i*TAU/9+t*1.8+Math.sin(t*7+i)*.12,l=r*(1.35+.35*Math.sin(t*13+i*2.1)),w=.22,rx=Math.cos(a),ry=Math.sin(a);c.fillStyle=i%2?'#ffb23e':'#ffd97a';c.beginPath();c.moveTo(x+Math.cos(a-w)*r*.8,y+Math.sin(a-w)*r*.8);c.quadraticCurveTo(x+rx*r*1.1-ry*r*.12,y+ry*r*1.1+rx*r*.12,x+Math.cos(a-.28)*l,y+Math.sin(a-.28)*l);c.quadraticCurveTo(x+rx*r*1.1,y+ry*r*1.1,x+Math.cos(a+w)*r*.8,y+Math.sin(a+w)*r*.8);c.fill()}
    for(let j=0;j<4;j++){const q=r*[1,.82,.6,.34][j];for(let i=0;i<11;i++){const a=i*TAU/11+t*(j%2?-3:3.4),k=1+.1*Math.sin(i*2.6+t*15+j*1.3);P(x-j*r*.05+Math.cos(a)*q*k,y-j*r*.07+Math.sin(a)*q*k)}lisse(c,['#f0a03c','#ffc85e','#ffeaa6','#ffffff'][j])}
    for(let k=0;k<2;k++)anneau(c,x,y,r*(1.75-.3*k),.34,t*(k?-1.7:1.3)+k*1.4,r*.19,1,k?'#ffe9a8':'#fffbe2');c.globalAlpha=A}
  function orbe(){const p=G.pl;if(p.s!=='cast')return;const t=hor(),charge=p.t<T.cast,cr=charge||!RP.orbO?(WL||[PX+48,DECK-166]):RP.orbO;if(charge)RP.orbO=cr;
    if(charge){const k=p.t/T.cast,a=eo(k*1.4);
      /* la lumière est aspirée en spirale dans la lanterne, puis l'astre s'y forme */
      for(let i=0;i<13;i++){const v=(p.t*2.1+HZ(i,1))%1,an=HZ(i,2)*TAU+v*2.8,d=(1-v)*(46+58*HZ(i,3))+6;ctx.globalAlpha=a*Math.sin(PI*Math.min(1,v*1.2));FX.virgule(ctx,cr[0],cr[1],d,d*.86,an,an+.95-.35*v,2+4*v,i%3?'#ffd06a':'#fffbe2',.75)}ctx.globalAlpha=1;
      if(k>.12)astre(ctx,cr[0],cr[1],2+20*sm((k-.12)/.88)*(1+.06*Math.sin(t*40)),t*1.6);if(k>.8){const u=(k-.8)/.2;FX.etoile(ctx,cr[0],cr[1],70*Math.sin(PI*u),8,.2,'#fff3bf',.3)}return}
    const q=cl((p.t-T.cast)/T.orb),X=v=>lp(cr[0],ORB_T[0],sm(v)),Y=v=>lp(cr[1],ORB_T[1],sm(v))-70*Math.sin(PI*v),x=X(q),y=Y(q);
    /* chevelure : quatre tons, bord qui ondule, deux filets qui s'enroulent autour */
    const q0=Math.max(0,q-.46);for(let j=0;j<4;j++){const a0=lp(q0,q,[0,.14,.32,.55][j]),w=[25,18,11,5][j];for(let s=1;s>=-1;s-=2)for(let i=0;i<=11;i++){const e=(s>0?i:11-i)/11,v=lp(a0,q,e),dx=X(v+.01)-X(v-.01),dy=Y(v+.01)-Y(v-.01),L=Math.hypot(dx,dy)||1,h=w*Math.pow(e,.85)*(1+.2*Math.sin(e*13-t*34+j+s))*s;P(X(v)-dy/L*h,Y(v)+dx/L*h)}lisse(ctx,OR[j])}
    for(let k=0;k<2;k++){for(let s=1;s>=-1;s-=2)for(let i=0;i<=20;i++){const e=(s>0?i:20-i)/20,v=lp(q0,q,e),dx=X(v+.01)-X(v-.01),dy=Y(v+.01)-Y(v-.01),L=Math.hypot(dx,dy)||1,o=Math.sin(e*13-t*22+k*PI)*(k?17:25)*(.4+.6*e),h=o+s*3.4*Math.sin(PI*e);P(X(v)-dy/L*h,Y(v)+dx/L*h)}lisse(ctx,k?'#ffe9a8':'#ffc85e')}
    if(p.t-T.cast<.16){const u=(p.t-T.cast)/.16;FX.etoile(ctx,cr[0],cr[1],64*(1-u),9,.5,'#fff3bf',.35)}
    for(let i=0;i<12;i++){const v=q-.05-.5*HZ(i,5);if(v<=0)continue;const a=(q-v)*T.orb*1.1,z=4.4*(1-a/.4);if(z<=0)continue;const px=X(v)+(HZ(i,6)-.5)*70*a*3,py=Y(v)+(HZ(i,7)-.5)*26+190*a*a;ctx.fillStyle=i%2?'#ffe9a8':'#ffb23e';ctx.beginPath();ctx.moveTo(px,py-z*2);ctx.lineTo(px+z*.8,py);ctx.lineTo(px,py+z*1.6);ctx.lineTo(px-z*.8,py);ctx.fill()}
    astre(ctx,x,y,24,t*1.6)}

  /* ---- la tornade de feu (II et III) : un entonnoir de langues de feu. Chaque langue est une flamme couchée par la rotation, sombre derrière, claire devant ; le bord se déchire, le pied racle le sol ---- */
  function tornade(c,x,y,h,w,t,a,fume){if(h<6)return;a=a==null?1:a;if(a<=.01)return;w*=1.5;h*=1.12;const A=c.globalAlpha;c.globalAlpha=A*Math.min(1,a*1.6);w*=.35+.65*Math.min(1,a*1.3);
    const ax=u=>x+Math.sin(t*5.2-u*3.4)*w*.46*u+w*.12*u,rr=u=>w*(.17+.55*u*u+.42*u)*(1+.1*Math.sin(t*14-u*9)+.06*Math.sin(t*23-u*21));
    if(fume){for(let i=0;i<14;i++){const v=(t*.85+i/14)%1,u=.12+.86*((i*7)%14)/13;FXN.vol(ax(u)+rr(u)*.45+v*w*(1.5+.7*u),y-u*h*(.98+.1*v)-v*h*.14+Math.sin(t*3+i*2)*4,h*(.085+.075*u)*Math.sin(PI*Math.min(1,.22+v*.78)))}FXN.volutes(c,...FUME,Math.min(1,h/70)*.62)}
    /* langue : arc d'hélice, épais au milieu, pointu aux bouts, qui grimpe en tournant */
    const lg=(u,th,L,ep,mont,col)=>{const M=7;for(let q=0;q<2;q++)for(let i=0;i<=M;i++){const e=(q?M-i:i)/M,b=th-L*(1-e),v=cl(u+mont*(e-.5)),r=rr(v)*1.03,s=Math.sin(b),z=ep*Math.pow(Math.sin(PI*Math.pow(e,.62)),.85)*(q?.75:-1)*(.35+.65*Math.abs(s));P(ax(v)+Math.cos(b)*r,y-v*h+s*r*.26+z)}lisse(c,col)};
    const NL=30,tour=(dv)=>{for(let i=0;i<NL;i++){const cy=t*1.2+HZ(i,2),v=cy%1,k=Math.floor(cy),u=.03+.95*((i+.5)/NL)+.05*(v-.5),th=i*2.4+k*2.4+t*9.5-u*1.5,z=Math.sin(th-.55),en=Math.sin(PI*v);if((z>0)!==dv||en<.1)continue;const L=(1.6+.9*HZ(i,4))*(.6+.4*en),ep=h*(.03+.05*u+.02*HZ(i,5))*en;
        if(!dv){lg(u,th,L,ep*1.1,.07,'#7a1c18');lg(u,th-.1,L*.6,ep*.5,.04,'#c2431c')}else{lg(u,th,L,ep*1.25,.13,'#ea6a24');lg(u,th-.06,L*.86,ep*.86,.11,'#ffa63e');lg(u,th-.14,L*.62,ep*.46,.08,'#ffeaa6')}}};
    tour(false);
    /* corps : trois tons, bords en flammèches qui filent dans le sens de la rotation */
    for(let j=0;j<3;j++){const s=[1,.74,.42][j],H=[1,.93,.8][j],N=11;for(let i=0;i<=N;i++){const u=i/N*H,d=i%2?rr(u)*.24*(1+.4*Math.sin(t*19+i+j)):0;P(ax(u)-rr(u)*s*.86-d,y-u*h-(i%2?h*.05:0))}
      for(let i=0;i<4;i++){const e=(i+.5)/4,u=H,X=ax(u)+lp(-1,1,e)*rr(u)*s*.8;P(X-w*.06,y-u*h+h*.02);P(X+w*.12,y-u*h-h*(.13+.1*Math.sin(t*16+i*2.2+j))*s)}
      for(let i=N;i>=0;i--){const u=i/N*H,d=i%2?rr(u)*.2*(1+.4*Math.sin(t*17+i*1.7+j)):0;P(ax(u)+rr(u)*s*.86+d,y-u*h-(i%2?h*.075:0))}lisse(c,['#8e2418','#b3361a','#cf4a1c'][j])}
    tour(true);
    /* sommet : langues arrachées ; pied : feu qui racle et projette */
    for(let i=0;i<6;i++){const v=(t*1.5+i/6)%1,s=Math.cos(i*2.1+t*3),r=rr(1);FXN.flamme(c,ax(1)+s*r*(.7+.5*v),y-h*(1+.16*v)+6,w*.22*(1-v*.8),h*.32*(1-v),s*w*.9,t*15+i*2)}
    for(let i=0;i<7;i++){const v=(t*1.1+i/7)%1,u=.15+v*.8,sd=i%2?1:-1,z=Math.sin(PI*Math.min(1,v*1.1));FXN.lambeau(c,ax(u)+sd*rr(u)*(1.05+.25*v),y-u*h+h*.05,w*.12*z,h*(.12+.1*u)*z,sd*w*(.35+.35*u),t*11+i*2)}
    for(let i=0;i<5;i++)FXN.flamme(c,ax(0)+(i-2)*w*.24,y+2,w*.14,h*.17*(1+.35*Math.sin(t*17+i*2)),(i-2)*w*.3,t*16+i);
    for(let i=0;i<10;i++){const v=(t*1.6+HZ(i,8))%1,s=HZ(i,9)<.5?-1:1,X=ax(0)+s*w*(.2+1.7*v*(.5+HZ(i,10))),Y=y-h*.34*HZ(i,11)*Math.sin(PI*v)*1.6,z=4*(1-v);c.fillStyle=i%2?'#ffe08a':'#ff9a35';c.beginPath();c.moveTo(X+s*z*2,Y);c.lineTo(X,Y-z*.7);c.lineTo(X-s*z*1.6,Y+z*.3);c.lineTo(X,Y+z*.7);c.fill()}
    c.globalAlpha=A}
  const FUME=['#3a1f3c','#5b3350'];

  /* ---- la lame de lumière (contre des ailes, bague de la rage I) : croissant peint en quatre tons, tranchant clair, lambeaux de lumière qui s'en détachent derrière ---- */
  function croissant(c,x,y,a,R,col){if(col[0]!=='r')return;const A=c.globalAlpha;if(A<.25)return;const t=hor(),ca=Math.cos(a),sa=Math.sin(a),W=(u,v)=>[x+u*ca-v*sa,y+u*sa+v*ca],b=1.36;R*=1.06;
    for(let i=0;i<11;i++){const v=(t*3.1+HZ(i,1))%1,h=lp(-1.15,1.15,(i+.5)/11),L=R*(.55+1.1*HZ(i,2))*(1-.35*Math.abs(h)),e=R*.11*(1-v)*(1-.4*Math.abs(h)),u0=R*Math.cos(h)*.8-R*.9*v,p=W(u0,R*Math.sin(h)),q=W(u0-L,R*Math.sin(h)*(1+.16*v)),m=W(u0-L*.25,R*Math.sin(h)+e),k=W(u0-L*.25,R*Math.sin(h)-e);c.globalAlpha=A*(1-v)*.85;c.fillStyle=i%3?'#ffcf6e':'#fff3c4';c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(m[0],m[1],q[0],q[1]);c.quadraticCurveTo(k[0],k[1],p[0],p[1]);c.fill()}
    c.globalAlpha=A;for(let j=0;j<4;j++){const ep=[.36,.26,.16,.07][j],bb=b*[1,.94,.84,.7][j],M=12;for(let i=0;i<=M;i++){const h=lp(-bb,bb,i/M),r=R*(1-.012*j),p=W(Math.cos(h)*r,Math.sin(h)*r);P(p[0],p[1])}for(let i=M;i>=0;i--){const h=lp(-bb,bb,i/M),k=Math.pow(Math.cos(h/bb*PI/2),.9),d=i%2&&j<2?.16*Math.sin(t*27+i*1.9+j):0,r=R*(1-.012*j-(ep+d)*k),p=W(Math.cos(h)*r,Math.sin(h)*r);P(p[0],p[1])}lisse(c,['#e8963a','#ffc85e','#ffe9a8','#fffdf0'][j])}
    for(const s of[-1,1]){const p=W(R*Math.cos(b)*.96,s*R*Math.sin(b));FX.etoile(c,p[0],p[1],R*.2,4,t*6*s,'#fffbe2',.3)}}

  /* ---- le contre de la rage (I) : la lumière entre dans le pont, court dessous et le crève en lames de plus en plus hautes jusqu'au Colosse, puis jaillit sous lui et lui arrache ses flammes. Mêmes instants : 0 frappe, .55 arrivée ---- */
  function lameL(c,x,y,w,h,pen,al){c.globalAlpha=al;for(let j=0;j<3;j++){const k=[1,.62,.28][j];P(x-w*k,y+3);P(x-w*k*.8+pen*.2,y-h*.35*k);P(x+pen*.75,y-h*(.8-.06*j));P(x+pen,y-h*(1-.1*j));P(x+pen*.82+w*k*.25,y-h*(.74-.06*j));P(x+w*k*.9+pen*.25,y-h*.3*k);P(x+w*k,y+3);lisse(c,['#f0a03c','#ffd97a','#fffdf0'][j])}}
  function bague(){const r=G.ringFx;if(!r)return;const c=ctx,t=r.t,tm=hor(),x0=G.pl.x+34,xe=BX-80,Y=DECK+4,L=xe-x0,A=c.globalAlpha;c.save();
    /* frappe : la lumière s'écrase sur les dalles et s'étale à plat */
    if(t<.4){const u=t/.4,e=eo(u);for(let k=0;k<2;k++){const v=cl(u*1.2-k*.2);if(v>0&&v<1)FX.onde(c,x0,Y,(20+170*eo(v)),(5+26*eo(v)),v,13,['#ffc85e','#fff6cf'],k)}
      for(let i=0;i<11;i++){const a=-PI+(i+.5)*PI/11,l=(46+74*HZ(i,1))*e,w=7*(1-u);if(w>.4){c.fillStyle=i%2?'#ffe9a8':'#ffb23e';const X=x0+Math.cos(a)*l,Z=Y-6+Math.sin(a)*l*.85;c.beginPath();c.moveTo(x0+Math.cos(a)*l*.3-Math.sin(a)*w,Y-6+Math.sin(a)*l*.25+Math.cos(a)*w);c.lineTo(X+Math.cos(a)*26,Z+Math.sin(a)*26);c.lineTo(x0+Math.cos(a)*l*.3+Math.sin(a)*w,Y-6+Math.sin(a)*l*.25-Math.cos(a)*w);c.fill()}}
      FX.etoile(c,x0,Y-8,104*(1-u*.8),11,.2,'#ffc85e',.42);FX.etoile(c,x0,Y-8,64*(1-u),11,.5,'#fffdf0',.45);CN_.jet(c,x0,Y-8,t,18,-PI/2,2.4,420,OR,4,Y,.7)}
    /* sous les dalles : la fissure s'ouvre devant la crête et reste incandescente */
    const q=cl(t/.55),f=q*q*.45+q*.55,refroid=1-sm((t-.6)/.45);
    if(refroid>0){const pts=[];for(let i=0;i<=16;i++)pts.push([x0+L*i/16,Y-3+(i&&i<16?(HZ(i,3)-.5)*11:0)]);c.globalAlpha=refroid;FX.brisure(c,pts,f,13,'#e07a24',.1);FX.brisure(c,pts,f,7.5,'#ffd97a',.1);FX.brisure(c,pts,f,3,'#ffffff',.1);c.globalAlpha=1}
    /* les lames : chacune naît quand la crête passe, monte, se couche vers lui et s'éteint */
    const NB=15;for(let i=0;i<NB;i++){const e=(i+.6)/NB,ti=.55*(Math.sqrt(.55*.55+4*.45*e)-.55)/(.9),d=(t-ti)/.36;if(d<=0||d>=1)continue;const m=Math.sin(PI*Math.pow(d,.55)),h=(50+130*e)*(.5+.85*HZ(i,5))*m,x=x0+L*e+(HZ(i,11)-.5)*22;lameL(c,x,Y+(i%3)*3,(8+15*e)*(.7+.6*HZ(i,12))*(1-.4*d),h,(10+46*e)*(.4+d)*(.5+HZ(i,13)),1-d*d);
      c.globalAlpha=1;CN_.jet(c,x,Y-4,t-ti,3,-1.3,1.3,300+160*e,OR,20+i,Y,.55);
      if(i%2){const v=t-ti,a=HZ(i,6)*6+v*9,z=(6+6*HZ(i,7))*(1-d),X=x+(HZ(i,8)-.3)*150*v,Z=Y-8-330*v+760*v*v;if(Z<Y){c.fillStyle='#33203f';c.beginPath();c.moveTo(X+Math.cos(a)*z,Z+Math.sin(a)*z);c.lineTo(X-Math.sin(a)*z,Z+Math.cos(a)*z*.8);c.lineTo(X-Math.cos(a)*z,Z-Math.sin(a)*z);c.lineTo(X+Math.sin(a)*z*.7,Z-Math.cos(a)*z*.8);c.fill();c.fillStyle='#8386b4';c.beginPath();c.moveTo(X+Math.cos(a)*z,Z+Math.sin(a)*z);c.lineTo(X-Math.sin(a)*z,Z+Math.cos(a)*z*.8);c.lineTo(X,Z);c.fill()}}}
    /* sous lui : la lumière sort d'un coup, l'enveloppe, ses flammes s'enroulent autour d'elle et partent */
    if(t>=.55){const d=t-.55,g=eo(d/.12)*(1-sm((d-.3)/.4)),cy=DECK-120;
      if(g>.01){c.save();c.beginPath();c.rect(-200,-60,W+400,Y+64);c.clip();CN_.rayon(c,[xe,Y],[xe+10,-46],17*g,g,tm);c.restore();for(let i=0;i<8;i++){const k=(i-3.5)/3.5,h=(210-110*Math.abs(k))*g*(1+.14*Math.sin(tm*21+i*2));lameL(c,xe+k*96,Y,17*(1-.4*Math.abs(k)),h,k*52,g*.95)}c.globalAlpha=1}
      for(let i=0;i<14;i++){const v=cl((d-.02*i*.4)/.75);if(v<=0||v>=1)continue;const a=i*2.4+v*8,R_=(150-70*v)*(.75+.3*HZ(i,9)),X=xe+50+Math.cos(a)*R_,Z=Y-30-(60+430*v)*(.6+.5*HZ(i,10)),z=(1-v)*(Math.sin(a)>0?1:.65);FXN.lambeau(c,X,Z,17*z,96*z,-Math.sin(a)*40,tm*13+i)}
      CN_.coup(c,d,[xe,cy],1.5,9,-.5,Y);COLFX.eclats(c,xe,DECK-2,d,26,['#ffe58a','#654055','#ff9a35','#2c1534'],360,17,DECK+2,304)}
    c.restore();c.globalAlpha=A}

  /* ---- le rayon de la lanterne et tout ce qui en vient (contres des griffes, de la tête, des débris, du creuset) : celui des contres communs, dans la durée du jeu ---- */
  function rayon(c,f,to,u,w){if(u<=0||u>=1)return;const l=eo(u/.16),g=1-sm((u-.62)/.38);CN_.rayon(c,f,[lp(f[0],to[0],l),lp(f[1],to[1],l)],w*(Math.abs(to[0]-f[0])<30?.27:.42),g,hor())}
  function charge(c,L,u,t){if(u<=0||u>=1)return;const k=sm(u);for(let i=0;i<12;i++){const v=(u*2.4+i/12)%1,d=(1-v)*(44+44*HZ(i,3))+5,an=i*2.4+v*2.8;c.globalAlpha=Math.sin(PI*v)*Math.min(1,u*5);FX.virgule(c,L[0],L[1],d,d*.88,an,an+.9,1.8+3.4*v,i%3?'#ffd06a':'#fffbe2',.75)}c.globalAlpha=1;FX.etoile(c,L[0],L[1],10+26*k,8,t*3,'#ffc85e',.42);FX.etoile(c,L[0],L[1],6+14*k,8,-t*4,'#fffdf0',.5)}

  /* ---- l'impact d'un contre : le contact de la phase III, garde, et la lumière qui traverse et arrache la matière ---- */
  const DEP={head:[.1,.48,.85],stab:[0,.28,.62],beam:[0,.42,1.25]};
  function contres(){vieux.drawCnFx();const c=Q.cn;if(!c||QR.rg)return;if(c.k==='beam'&&c.t>=.2&&c.t<.62){const L=qSwordTip(),u=sm((c.t-.2)/.3);CN_.rayon(ctx,L,[L[0],lp(L[1],-30,u)],3.4,c.t<.5?1:1-(c.t-.5)/.12,hor())}const K={stab:.35,head:.55,beam:.75}[c.k];if(K==null)return;const to=qBeamTarget(c);if(c.t>=K&&c.t<K+1.1){const an=c.k==='beam'?PI/2:-.15;CN_.coup(ctx,c.t-K,to,c.k==='beam'?.95:.85,c.k==='stab'?4:7,an,null)}}

  /* ---- corps du Veilleur pendant les contres de la Fonderie ---- */
  function veilleur(c,x,y,pose,t,o){if(Q&&!R&&Q.cn&&pose==='counter'){const k=Q.cn,D=QR.rg?[.2,1.55,2.1]:DEP[k.k];if(D){o=Object.assign({},o);if(k.k==='beam'&&!QR.rg)o.anim=leve(k.t);else if(k.t>D[0]){o.anim=CN_.corpsTir((QR.rg?fdRef(k):k.t)-(QR.rg?.75+D[0]:D[0]),(QR.rg?2.55-.75:D[1])-D[0],(QR.rg?2.95-.75:D[2])-D[0])}if(o.anim){o.anim.bras*=.35;o.anim.bx*=.7;if(k.k==='stab'&&!QR.rg){o.anim.x*=.5;o.anim.cape=.95*sm((k.t-.2)/.12)*(1-sm((k.t-.75)/.5));o.anim.capeUp=0}}}}
    return vieux.veilleur(c,x,y,pose,t,o)}
  /* débris : il lève la lumière vers la voûte, puis l'abat */
  const N0=()=>CN_.corpsTir(-1,1,2);
  function leve(t){const K=[[0,{}],[.16,{iy:.86,q:.05,by:5,deux:1,flamme:1.6,cape:.05}],[.32,{iy:1.05,q:-.1,by:-14,bras:-.1,tete:-.2,deux:1,cape:.2,flamme:2.6,pv:-8}],[.48,{iy:1.05,q:-.11,by:-15,bras:-.12,tete:-.22,deux:1,cape:.25,flamme:2.6,pv:-8}],[.62,{iy:.84,q:.16,by:7,bx:8,bras:.2,tete:.1,deux:1,cape:.6,flamme:2,pr:12,pv:-12}],[.95,{iy:.88,q:.12,by:5,bx:5,bras:.14,tete:.06,deux:1,cape:.4,pr:12,pv:-12}],[1.45,{}]],o=N0();let i=0;while(i<K.length-1&&t>K[i+1][0])i++;const a=K[i],b=K[Math.min(K.length-1,i+1)],u=b[0]>a[0]?sm((t-a[0])/(b[0]-a[0])):1,z=N0();for(const k in z){if(typeof z[k]!=='number')continue;const p=a[1][k]==null?z[k]:a[1][k],q=b[1][k]==null?z[k]:b[1][k];o[k]=lp(p,q,u)}o.vent=1.1;return o}

  const vieux={trainee:FX.trainee,bague:drawRing,orbe:drawOrb,tornade:FXN.tornade,croissant:FXN.croissant,rayon:FXN.rayon,charge:FXN.charge,drawCnFx,veilleur:LB.drawWatcher};
  function regle(v){FX.trainee=v?marteau:vieux.trainee;drawOrb=v?orbe:vieux.orbe;drawRing=v?bague:vieux.bague;FXN.tornade=v?tornade:vieux.tornade;FXN.croissant=v?croissant:vieux.croissant;FXN.rayon=v?rayon:vieux.rayon;FXN.charge=v?charge:vieux.charge;drawCnFx=v?contres:vieux.drawCnFx;LB.drawWatcher=v?veilleur:vieux.veilleur}
  return{regle}})();
