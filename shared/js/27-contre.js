/* ---------- LB.contre : les contres communs (planche docs/planches/contres-communs.html, validée le 23 décembre 2026) ----------
   Garde, arrêt simple, arrêt parfait, éclats gardés, rayon de la lanterne, coup porté, dôme, dôme brisé, et le corps du Veilleur pendant la garde, le dôme et la grande foudre.
   Aplats peints de LB.fx : ni dégradé, ni contour au trait, ni halo. Bleu = garde ; or = lumière rendue ; ambre = fatigue (violet avec l'option daltonien).
   Les chapitres gardent leurs appels : LB.drawBlock, LB.drawDome, LB.domeCrush, LB.lanternBeam, LB.impact.draw, LB.parfait. Aucun état ni durée du jeu n'est touché.
   Suivi : LB.parfait.arret (tout arrêt réussi) appelle note() ; la garde ou le dôme en cours reçoit le coup, le corps suit (20-watcher.js), et LB.parfait.draw appelle finit(),
   qui replie la garde quand le chapitre cesse de la dessiner. Horloge réelle, comme LB.parfait : tout vit pendant l'arrêt sur image.
   À la main (opt.anim de LB.drawWatcher) : corpsTir(t, T, F), T instant où la lumière part, F où elle s'arrête. ---------- */
LB.contre=(()=>{
  const PI=Math.PI,TAU=PI*2,cl=v=>v<0?0:v>1?1:v,sm=u=>{u=cl(u);return u*u*(3-2*u)},lp=(a,b,u)=>a+(b-a)*u,eo=u=>1-Math.pow(1-cl(u),3),FX=LB.fx;
  const fixe=()=>LB.motion.reduced();
  const HZ=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
  const ress=(u,w,z)=>u<0?0:Math.exp(-z*u)*Math.cos(w*u);                       /* ressort qui part de 1 */
  const cloche=(u,a,b)=>u<=0||u>=b?0:u<a?sm(u/a):1-sm((u-a)/(b-a));
  /* contour lisse fermé, un seul tampon */
  const B=new Float32Array(600);let n=0;const P=(x,y)=>{if(n<598){B[n++]=x;B[n++]=y}};
  function lisse(c,col){const m=n>>1;n=0;if(m<3)return;if(col)c.fillStyle=col;c.beginPath();c.moveTo((B[2*m-2]+B[0])/2,(B[2*m-1]+B[1])/2);for(let i=0;i<m;i++){const k=(i+1)%m;c.quadraticCurveTo(B[2*i],B[2*i+1],(B[2*i]+B[2*k])/2,(B[2*i+1]+B[2*k+1])/2)}c.closePath();c.fill()}
  function poly(c,a,col){c.fillStyle=col;c.beginPath();for(let i=0;i<a.length;i+=2)i?c.lineTo(a[i],a[i+1]):c.moveTo(a[i],a[i+1]);c.closePath();c.fill()}
  /* étincelles jetées dans une direction : aiguilles qui ralentissent, tombent, rebondissent au sol et refroidissent. cols du plus chaud au plus froid */
  function jet(c,x,y,u,nb,ang,ouv,v,cols,seed,sol,vie){vie=vie||.7;if(fixe()||u<0||u>vie*1.4)return;for(let i=0;i<nb;i++){const L=vie*(.55+.8*HZ(i,seed)),k=u/L;if(k>=1)continue;const a=ang+(HZ(i,seed+1)-.5)*ouv,q=v*(.35+.9*HZ(i,seed+2)),fr=(1-Math.exp(-3.2*u))/3.2,dx=Math.cos(a)*q*fr,g=430*u*u;let X=x+dx,Y=y+Math.sin(a)*q*fr+g*.5;
      let vx=Math.cos(a)*q*Math.exp(-3.2*u),vy=Math.sin(a)*q*Math.exp(-3.2*u)+430*u;if(sol!=null&&Y>sol){Y=sol-(Y-sol)*.22;vy*=-.3;if(Y<sol-14)Y=sol-14}
      const w=Math.hypot(vx,vy)||1,l=Math.min(24,4+w*.045)*(1-k*.6),e=(1.3+1.7*HZ(i,seed+3))*(1-k*k),ux=vx/w,uy=vy/w;c.fillStyle=cols[Math.min(cols.length-1,k*cols.length|0)];c.beginPath();c.moveTo(X+ux*l*.4,Y+uy*l*.4);c.lineTo(X-uy*e,Y+ux*e);c.lineTo(X-ux*l,Y-uy*l);c.lineTo(X+uy*e,Y-ux*e);c.fill()}}
  /* contres d'un débutant (cour d'entraînement ; docs/planches/entrainement.html) : mêmes temps, mêmes gestes, mais plus petits, troués, hésitants.
     novice(true, {terre}) avant de dessiner la scène, novice(false) après : NO = 1 entre les deux ; terre = [sombre, claire], poussière du sol de la scène */
  const TERRE0=['#5d5882','#8d86ad'];let NO=0,TERRE=TERRE0;
  function novice(on,o){NO=on?1:0;TERRE=on&&o&&o.terre||TERRE0}
  /* poussière soulevée au ras du sol, d'un côté (sens) ou des deux (0) */
  function poudre(c,x,y,u,sens,f,seed){if(fixe()||u<0||u>.8)return;const v=u/.8,e=eo(v),A=c.globalAlpha;for(let q=0;q<2;q++){c.globalAlpha=A*(q?.55:.7)*(1-v);c.fillStyle=TERRE[q];for(let i=0;i<7;i++){const s=sens||(i%2?1:-1),d=(.2+.8*HZ(i,seed))*62*f*e,r=(4+8*HZ(i,seed+1))*f*(.5+.8*e)*(1-v*v),X=x+s*d,Y=y-r*.5-(10*HZ(i,seed+2)+8)*e*f;c.beginPath();c.ellipse(X-(q?r*.25:0),Y-(q?r*.3:0),r*(q?.7:1.25),r*(q?.5:.85),0,0,TAU);c.fill()}}c.globalAlpha=A}
  const OR=['#fffbe2','#ffe08a','#f7a83c','#b4531f'],GLACE=['#ffffff','#c9efff','#6fc6f2','#2f6ea8'];

  /* ---- 1. la garde : cinq pans de lumière se déploient en éventail depuis la lanterne, se recouvrent comme des écailles, plient sous le coup et le renvoient.
     (x, y) pieds ; t secondes depuis l'appui, act durée de la garde ; o : ch secondes depuis le coup arrêté (-1), hy sa hauteur, pf arrêt parfait, L [x, y] lanterne, tm horloge */
  const TB=1.36;
  function garde(c,x,y,t,act,o){o=o||{};const fin=.2,s=t-act;if(t<0||s>fin)return;const NP=NO?3:5,cx=x+80,cy=y-(NO?72:76),rx=38,ry=NO?64:96,ch=o.ch==null?-1:o.ch,hy=o.hy==null?cy:o.hy,tm=o.tm||0,pf=!!o.pf,A=c.globalAlpha;
    /* surface avant : arc bombé vers l'adversaire ; le coup y creuse une onde amortie, le parfait la fait claquer vers l'avant */
    const creux=h=>{if(ch<0)return 0;const d=(h-hy)/34,on=(Math.abs(h-hy)-ch*520)/24;return pf?26*Math.exp(-d*d*.5)*cloche(ch,.05,.3):-20*Math.exp(-d*d)*ress(ch,24,7)-6*Math.exp(-on*on)*Math.exp(-ch*5)};
    const S=(a,k)=>{const X=Math.cos(a),Y=Math.sin(a);return[cx-20+(rx+20)*X*k+creux(cy+ry*Y)*k,cy+ry*Y*(.86+.14*k)]};
    if(o.L&&t<.16){const L=o.L,q=t/.16;for(let i=0;i<3;i++){const e=S(-1.1+i*.95,.9);FX.ruban(c,v=>lp(L[0],e[0],v)+Math.sin(v*PI)*(14-i*10),v=>lp(L[1],e[1],v),Math.max(0,q*1.5-.7),Math.min(1,q*1.5),1-q*q,tm,[[5,'#f7a83c',1],[2.6,'#ffe9a8',.8]])}}
    for(let j=0;j<NP;j++){const m=-TB+(j+.5)*2*TB/NP,u=eo((t-(NO?.03*((j*2)%3):.012*j))/.085)*(NO?.93+.07*Math.sin(tm*17+j*2.1):1);if(u<=.02)continue;const z=cl((s-.012*(NP-1-j))/.15),ouv=u*(1-z*.35),a0=m-TB/NP*(NO?1.04-.06*(j%2):1.25)*ouv,a1=m+TB/NP*(NO?.97+.05*(j%2):1.12)*ouv;
      const h=cy+ry*Math.sin(m),ec=ch<0?0:Math.exp(-Math.pow((Math.abs(h-hy)-ch*620)/46,2))*Math.exp(-ch*3.5),dx=z*(16+6*j%9),dy=-z*(12+7*j),al=A*(1-z)*Math.min(1,.55+u)*(NO?.74+.2*Math.sin(tm*21+j*2.3)*Math.sin(tm*7.3+j):1);
      c.save();c.translate(dx,dy);const pan=(k0,k1,e0,e1)=>{for(let i=0;i<=7;i++){const v=i/7,p=S(lp(a0,a1,e0+(e1-e0)*v),k1*(1-.05*Math.abs(2*v-1)));P(p[0],p[1])}for(let i=7;i>=0;i--){const v=i/7,p=S(lp(a0,a1,e0+(e1-e0)*v),k0+(k1-k0)*Math.pow(Math.abs(2*v-1),3)*.8);P(p[0],p[1])}};
      const or=pf&&ch>=0?cloche(ch+.03,.03,.34):0;
      c.globalAlpha=al*.5;pan(.04,1,0,1);lisse(c,or>.5?'#e9b14e':'#3f8fd0');
      c.globalAlpha=al*(.42+.4*ec);pan(.5,1,.05,.95);lisse(c,or>.3?'#ffdf8a':'#86d4fb');
      c.globalAlpha=al*(.75+.25*ec);pan(.86-.1*ec,1.01,.04,.96);lisse(c,or>.2?'#fffbe2':'#e6f8ff');
      /* veine de lumière qui remonte le pan */
      const g=(tm*1.5+j*.37)%1;c.globalAlpha=al*.7*Math.sin(PI*g);const p0=S(lp(a0,a1,1-g),.62),p1=S(lp(a0,a1,Math.max(0,.72-g)),.7);FX.virgule(c,(p0[0]+p1[0])/2,(p0[1]+p1[1])/2,3,Math.abs(p1[1]-p0[1])/2+4,-1.4,1.4,3.4,'#f4fcff');
      c.restore()}
    if(s>0){c.globalAlpha=A*(1-s/fin);for(let i=0;i<9;i++){const a=-TB+HZ(i,3)*2*TB,p=S(a,.8),q=s/fin,r=2.6*(1-q);poly(c,[p[0]+20*q,p[1]-40*q*HZ(i,5)-r*1.7,p[0]+r+20*q,p[1]-40*q*HZ(i,5),p[0]+20*q,p[1]-40*q*HZ(i,5)+r*1.7,p[0]-r+20*q,p[1]-40*q*HZ(i,5)],GLACE[1])}}
    c.globalAlpha=A}

  /* ---- 2. l'arrêt : simple, il encaisse (le coup s'écrase et ricoche) ; parfait, il renvoie (la lumière claque vers l'avant). (x, y) point du coup ; u secondes ; sol y du sol */
  function arret(c,x,y,u,o){o=o||{};if(u<0||u>1)return;const A=c.globalAlpha,pf=!!o.pf,sol=o.sol,sd=o.seed||3;
    if(!pf){
      if(u<.24){const q=u/.24,f=1-q;FX.etoile(c,x+4,y,66*(1-q*.55),8,.35,'#f7b44a',.4);FX.etoile(c,x+4,y,44*(1-q*.8),8,.75,'#fff3bf',.42);
        /* le coup s'aplatit contre la garde : deux langues qui filent en haut et en bas */
        for(let s=-1;s<2;s+=2)FX.virgule(c,x-26,y,40+34*eo(q),54+64*eo(q),s*.18,s*(.5+.75*eo(q)),11*f,'#ffd27a')}
      if(u<.34){const q=u/.34;c.globalAlpha=A*(1-q);FX.virgule(c,x-10,y,20+70*eo(q),30+72*eo(q),-1.05,1.05,9*(1-q),'#dff5ff')}c.globalAlpha=A;
      jet(c,x+4,y,u,16,-.35,2.3,430,OR,sd,sol,.6);return}
    const q=u/.34;
    if(q<1){const f=1-q,g=eo(q*1.6);c.globalAlpha=A*Math.min(1,f*2.4);
      for(let i=0;i<9;i++){const a=(i-4)*.34+(HZ(i,sd)-.5)*.16,l=(58+118*g)*(.55+.6*HZ(i,sd+1))*Math.cos(a*.55),r0=12+l*.75*q*q,e=(5.5+3*HZ(i,sd+2))*f,C=Math.cos(a),S=Math.sin(a),m=r0+(l-r0)*.22;for(let j=0;j<2;j++){const w=e*(j?.45:1);poly(c,[x+C*r0,y+S*r0,x+C*m-S*w,y+S*m+C*w,x+C*l,y+S*l,x+C*m+S*w,y+S*m-C*w],j?'#fffdf0':'#ffc85e')}}
      FX.etoile(c,x,y,86*(1-.6*q),9,.2,'#ffb84a',.44);FX.etoile(c,x,y,64*(1-.65*q),9,.55,'#fffdf0',.46);
      /* trois croissants de lumière renvoyés vers l'adversaire */
      for(let i=0;i<3;i++){const v=(u-i*.045)/.3;if(v<=0||v>=1)continue;const e=eo(v);c.globalAlpha=A*(1-v*v);FX.virgule(c,x-34+e*(120+26*i),y-4*i,34+10*i,(66+20*i)*(.6+.4*e),-1.2,1.2,17*(1-v)*(1-i*.18),i?'#ffe39a':'#fffbe2')}}
    c.globalAlpha=A;
    jet(c,x,y,u,30,-.12,1.5,640,['#ffffff','#fff0b8','#ffc85e','#d9782c'],sd,sol,.85);jet(c,x,y,u,8,-1.6,2.6,330,OR,sd+9,sol,.8)}

  /* ---- 3. l'éclat gardé : un cristal de lumière à facettes, qui tourne vraiment sur lui-même. terne : la série est rompue */
  const CR=['#ffffff','#fff3c8','#ffdd8c','#f0a63e'],CT=['#b9ad93','#8d8068','#6b604f','#4a4336'];
  function cristal(c,x,y,r,rot,te,inc){if(NO)r*=.7;const T=te?CT:CR,C=Math.cos(inc||0),S=Math.sin(inc||0),p=(a,b)=>[x+a*C-b*S,y+a*S+b*C],N=5,H=1.5*r,q=.72*r,hb=p(0,-H),bb=p(0,H*.92);
    for(let f=0;f<2;f++)for(let j=0;j<N;j++){const a=rot+j*TAU/N,b=a+TAU/N,m=(a+b)/2,z=Math.sin(m);if((z>0)!==!!f)continue;const A=p(Math.cos(a)*q,Math.sin(a)*q*.24-r*.12),D=p(Math.cos(b)*q,Math.sin(b)*q*.24-r*.12),l=.5+.5*Math.cos(m+2.2),k=f?(l>.8?0:l>.5?1:l>.2?2:3):3;poly(c,[hb[0],hb[1],A[0],A[1],D[0],D[1]],T[k]);poly(c,[bb[0],bb[1],A[0],A[1],D[0],D[1]],T[Math.min(3,k+1)])}
    if(!te){const g=Math.pow(Math.max(0,Math.sin(rot*1.3)),14);if(g>.05)FX.etoile(c,hb[0]+r*.3,hb[1]+r*.7,r*1.5*g,4,.4,'#ffffff',.3)}}

  /* ---- 4. le rayon de la lanterne : une hampe de lumière qui enfle vers sa cible, deux rubans qui s'enroulent autour, des pulsations qui courent dedans. A, B points, w épaisseur du jeu, al 0 à 1, t horloge */
  const EX=new Float32Array(80);
  function rayon(c,A,Bp,w,al,t){if(al<=.01)return;const dx=Bp[0]-A[0],dy=Bp[1]-A[1],L=Math.hypot(dx,dy);if(L<6)return;const ux=dx/L,uy=dy/L,nx=-uy,ny=ux,G=c.globalAlpha,N=16,W0=w*2.5*(.35+.65*al);c.save();c.globalAlpha=G*Math.min(1,al*1.7);
    const spi=dv=>{for(let k=0;k<2;k++){let on=0;const M=26;const ferme=()=>{if(on>2){for(let i=on-1;i>=0;i--)P(EX[i*2],EX[i*2+1]);lisse(c,dv?(k?'#fff0b8':'#ffd27a'):'#c96a24')}else n=0;on=0};
      for(let i=0;i<=M;i++){const v=i/M,th=v*L*.034-t*17+k*PI,z=Math.sin(th);if((z>0)===!!dv){const R=W0*(1.05+.8*v)*(.55+.45*Math.min(1,v*5)),o=Math.cos(th)*R,e=(1.1+W0*.17)*Math.abs(z),X=A[0]+dx*v,Y=A[1]+dy*v;P(X+nx*(o+e),Y+ny*(o+e));EX[on*2]=X+nx*(o-e);EX[on*2+1]=Y+ny*(o-e);on++}else ferme()}ferme()}};
    spi(0);
    for(let j=0;j<4;j++){const k=[1,.72,.44,.2][j];for(let q=0;q<2;q++)for(let i=0;i<=N;i++){const v=(q?N-i:i)/N,pl=Math.pow(Math.max(0,Math.sin(v*9-t*26)),6),h=W0*k*(.42+.62*Math.pow(v,.7)+.38*pl)*(1+.1*Math.sin(v*31-t*40+j+q*2)),s=q?-1:1;P(A[0]+dx*v+nx*h*s,A[1]+dy*v+ny*h*s)}lisse(c,['rgba(240,146,48,.62)','#ffc45a','#ffeeb0','#ffffff'][j])}
    spi(1);
    FX.lames(c,A[0],A[1],3,W0*2.6,9,t*3,W0*.3,['#f7a83c','#ffe9a8','#ffffff']);
    /* au contact : la lumière s'écrase et revient en gerbe */
    const an=Math.atan2(-uy,-ux);for(let i=0;i<11;i++){const v=(t*3.4+i*.19)%1,a=an+(HZ(i,4)-.5)*2.9,r=W0*(1.2+5*v),l=W0*(1.5+1.6*HZ(i,6))*(1-v),e=W0*.3*(1-v),X=Bp[0]+Math.cos(a)*r,Y=Bp[1]+Math.sin(a)*r;poly(c,[X+Math.cos(a)*l,Y+Math.sin(a)*l,X-Math.sin(a)*e,Y+Math.cos(a)*e,X-Math.cos(a)*l*.6,Y-Math.sin(a)*l*.6,X+Math.sin(a)*e,Y-Math.cos(a)*e],i%3?'#ffd67a':'#fffbe2')}
    FX.etoile(c,Bp[0],Bp[1],W0*(3.1+.5*Math.sin(t*38)),9,t*5,'#ffc85e',.45);FX.etoile(c,Bp[0],Bp[1],W0*1.9,9,-t*6,'#fffdf0',.5);c.restore()}

  /* ---- 5. le coup porté : la lumière entre dans le corps (éclair serré), éclate, une onde passe, la matière du boss vole et retombe. d secondes, p point, k taille, an direction du coup, M tons de la matière */
  const MAT=['#7c4c58','#3f2440','#ff9a35'];
  function coup(c,d,p,k,seed,an,sol,M){if(d<0||d>1.1)return;k=k||1;M=M||MAT;an=an||0;const x=p[0],y=p[1],A=c.globalAlpha,ca=Math.cos(an),sa=Math.sin(an);
    if(d<.5){const q=d/.5,PO=[M[1],M[0],M[0]];/* sa poussière, aux tons de sa matière */c.globalAlpha=A*(1-q);for(let i=0;i<8;i++){const a=i*TAU/8+HZ(i,seed),r=(16+70*eo(q))*k*(.6+.6*HZ(i,seed+1)),z=(13+15*HZ(i,seed+2))*k*(1-q*.4);c.drawImage(LB.grands.bouffee(PO,i%4),x+Math.cos(a)*r-1.7*z,y+Math.sin(a)*r*.75-24*q-1.4*z,3.4*z,2.8*z)}c.globalAlpha=A}
    if(d<.34){const q=d/.34,g=.55+.45*eo(d/.06),f=1-Math.pow(q,1.6);FX.etoile(c,x+ca*14*q,y+sa*14*q,128*k*g*f,10,an+.12+seed,'#ee8a2c',.46);FX.etoile(c,x+ca*14*q,y+sa*14*q,104*k*g*f,10,an+.16+seed,'#ffd06a',.46);FX.etoile(c,x,y,66*k*g*(1-q),9,an+.6+seed,'#fff3bf',.5);FX.etoile(c,x,y,34*k*(1-q),7,.1,'#ffffff',.6)}
    /* la lame de lumière traverse : longue, dans le sens du coup */
    if(d<.2){const q=d/.2,l=(120+170*eo(q))*k,e=17*k*(1-q);for(let j=0;j<2;j++){const u=j?.5:1;poly(c,[x-ca*l*.55*u,y-sa*l*.55*u,x-sa*e*u,y+ca*e*u,x+ca*l*u,y+sa*l*u,x+sa*e*u,y-ca*e*u],j?'#ffffff':'#ffe08a')}}
    for(let i=0;i<3;i++){const v=(d-.02-i*.05)/.42;if(v<=0||v>=1)continue;const e=eo(v),s=[1,.72,-.62][i],a=an+(i===2?PI:(i?-.25:.12)),R=(30+150*Math.abs(s)*e)*k,z=(i===2?.7:1.02)*(1-.25*v);c.globalAlpha=A*Math.min(1,(1-v)*2);FX.virgule(c,x,y,R,R*.86,a-z,a+z,(20-4*i)*k*(1-v),'#f0a23c');FX.virgule(c,x,y,R*.985,R*.846,a-z*.8,a+z*.8,(9-2*i)*k*(1-v),'#fff3c0')}c.globalAlpha=A;
    /* débris : morceaux à deux facettes qui tournent, retombent, rebondissent */
    for(let i=0;i<13*k;i++){const a=an+(HZ(i,seed+3)-.5)*3.6-.35,v=(170+300*HZ(i,seed+4))*k,L=.75+.35*HZ(i,seed+5);if(d>L)continue;let X=x+Math.cos(a)*v*d,Y=y+Math.sin(a)*v*d+620*d*d;if(sol!=null&&Y>sol)Y=sol-Math.abs(Math.sin((Y-sol)*.05))*9;const z=(4+8*HZ(i,seed+6))*k*(1-Math.pow(d/L,3)),r=HZ(i,seed+7)*6+d*(8+9*HZ(i,seed+8))*(i%2?1:-1),C=Math.cos(r)*z,S=Math.sin(r)*z;
      poly(c,[X+C,Y+S,X-S*.8,Y+C*.8,X-C*.9,Y-S*.7,X+S*.6,Y-C*.9],M[1]);poly(c,[X+C,Y+S,X-S*.8,Y+C*.8,X-C*.1,Y-S*.1],i%4===0?M[2]:M[0])}
    jet(c,x,y,d,Math.round(26*k),an-.3,4.4,470*k,OR,seed+11,sol,.9)}

  /* ---- 6. le dôme : sept pétales de lumière montent du sol et se referment au-dessus de lui ; les coutures brillent, la lumière y grimpe. Un coup y fait courir une ride ; la fatigue le fend d'ambre.
     a 0 à 1 (LB.domeAlpha), r rayon, warn fatigue, t horloge ; o.ch secondes depuis le dernier coup, o.ca son angle sur le dôme */
  const MP=6;
  const AMBRE={sol:'#e79a3c',a:'#e8983c',b:'#ffd081',c:'#fff0c4',e:'#fff6dc',br:'#ffc766',on:'#ffb84a',f1:'#e07a24',f2:'#fff3c4',f3:'#ffd07a'},VIOLET={sol:'#8a5ad6',a:'#9a6be0',b:'#c9a8ff',c:'#f1e6ff',e:'#f6efff',br:'#c39bff',on:'#b48cff',f1:'#6a35c4',f2:'#f1e6ff',f3:'#d2b6ff'};
  function dome(c,x,y,o){const Z=o.dal?VIOLET:AMBRE;const a=o.a==null?1:o.a;if(a<=.01)return;const r=o.r||LB.DOME_FX.r,t=o.t||0,warn=o.warn?1:0,ch=o.ch==null?-1:o.ch,ca=o.ca==null?-.5:o.ca,A=c.globalAlpha*(NO?.84+.12*Math.sin(t*19)*Math.sin(t*6.1+1)-.2*Math.pow(Math.max(0,Math.sin(t*4.3+.6)),24):1),A0=c.globalAlpha,e=eo(a),jx=warn?Math.sin(t*70)*2.2:0,jy=warn?Math.cos(t*83)*1.2:0,ec=ch<0?0:ress(ch,26,8)*.05,sx=1+ec+NO*.014*Math.sin(t*5.2),sy=1-ec*1.3-NO*.02*Math.sin(t*6.7+1);
    c.save();c.translate(x+jx,y+jy);c.scale(sx,sy);const lm=e*PI/2,gl=t*(NO?.05:.16),MP=NO?5:6,pt=(f,l)=>[r*Math.sin(f)*Math.cos(l),-r*Math.sin(l)];
    /* sol éclairé */
    c.globalAlpha=A*e*.26;c.fillStyle=warn?Z.sol:'#7fd0f5';c.beginPath();c.ellipse(0,2,r*1.04,9,0,0,TAU);c.fill();
    const pas=PI/MP,ferm=.5+.5*e;
    /* pétales : chacun est peint en deux tons, avec un ourlet clair d'un seul côté ; ils se recouvrent et tournent lentement */
    for(let j=-1;j<=MP;j++){const f0=-PI/2+(j+(gl/pas)%1)*pas,g0=Math.max(-PI/2,f0),g1=Math.min(PI/2,f0+pas*(NO?[.94,1.06,.86][(j+3)%3]:1.22)),hN=NO?[.98,.66,.86][(j+3)%3]+.035*Math.sin(t*3.1+j*2):1;if(g1-g0<.03)continue;const mid=(g0+g1)/2,bord=Math.pow(Math.abs(mid)/(PI/2),2),pl=.5+.5*Math.sin(t*2.6+j*1.9),pan=(k0,k1,h0,h1)=>{for(let i=0;i<=8;i++){const v=i/8,l=lm*(h0+(h1-h0)*v),p=pt(lp(g0,g1,.5+(k0-.5)*(1-Math.pow(v,3)*ferm)),l*hN);P(p[0],p[1])}for(let i=8;i>=0;i--){const v=i/8,l=lm*(h0+(h1-h0)*v),p=pt(lp(g0,g1,.5+(k1-.5)*(1-Math.pow(v,3)*ferm)),l*hN);P(p[0],p[1])}};
      c.globalAlpha=A*(.13+.22*bord+.05*pl);pan(0,1,0,1);lisse(c,warn?Z.a:j%2?'#6fc4f5':'#4a97dc');
      c.globalAlpha=A*(.1+.2*bord+.08*pl);pan(.55,1,.02,.96);lisse(c,warn?Z.b:'#b5e8ff');
      c.globalAlpha=A*(.3+.35*bord);pan(.9,1,.01,.98);lisse(c,warn?Z.c:'#f0fbff');
      const q=(t*.6+j*.41)%1,p=pt(lp(g0,g1,.8),lm*q),z=5*Math.sin(PI*q);c.globalAlpha=A*.9*e;poly(c,[p[0],p[1]-z*2.4,p[0]+z*.75,p[1],p[0],p[1]+z*1.8,p[0]-z*.75,p[1]],warn?Z.e:'#ffffff')}
    /* bord : pinceau épais du côté du danger, qui s'affine vers le dos */
    c.globalAlpha=A*.95;const br=warn?Z.br:'#bfeaff';if(NO){const w=.05*Math.sin(t*3.3);FX.virgule(c,0,0,r,r,.02,-lm*.43+w,7,br);FX.virgule(c,0,0,r,r,-lm*.62+w,-lm*.97,4.5,br);FX.virgule(c,0,0,r,r,-PI-.02,-PI+lm*.34-w,5,br);FX.virgule(c,0,0,r,r,-PI+lm*.6-w,-PI+lm*.9,3.5,br);FX.virgule(c,0,0,r-2,r-2,-.14,-lm*.42,3,'#ffffff')}else{FX.virgule(c,0,0,r,r,.02,-lm-.25,13,br);FX.virgule(c,0,0,r,r,-PI-.02,-PI+lm+.1,8,br);FX.virgule(c,0,0,r-3,r-3,-.1,-lm*.85,5.5,'#ffffff')}
    if(a<1&&!NO){const q=1-a;for(let i=0;i<9;i++){const f=-PI/2+PI*(i+.5)/9,p=pt(f,lm);c.globalAlpha=A*q;const s=5*q+1;poly(c,[p[0],p[1]-s*3,p[0]+s*.7,p[1],p[0],p[1]+s,p[0]-s*.7,p[1]],'#ffffff')}}
    /* le coup : rides qui courent sur la courbure depuis le point touché */
    if(ch>=0&&ch<.6){const X=r*Math.cos(ca),Y=r*Math.sin(ca);c.save();c.beginPath();c.arc(0,0,r+3,PI,0);c.closePath();c.clip();for(let i=0;i<3;i++){const v=(ch-i*.07)/.45;if(v<=0||v>=1)continue;c.globalAlpha=A*(1-v);c.save();c.translate(X*(1-.3*v),Y*(1-.3*v));c.rotate(ca);FX.onde(c,0,0,8+70*v,14+150*v,v,12,[warn?Z.on:'#9fe0ff','#ffffff'],i);c.restore()}c.restore()}
    /* fatigue : les coutures cèdent */
    if(warn){const k=o.fend==null?.6:cl(o.fend),X=r*.94*Math.cos(ca),Y=r*.94*Math.sin(ca);for(let i=0;i<4;i++){const a0=PI+ca*.55+(i-1.5)*.62,q=[[X,Y]];let px=X,py=Y,an=a0;for(let m=0;m<5+i%2;m++){const l=11+15*HZ(m,i+2);an=a0+(m%2?.42:-.42)*(.5+HZ(m,i+20));px+=Math.cos(an)*l;py+=Math.sin(an)*l;if(Math.hypot(px,py)>r*.97||py>-3)break;q.push([px,py])}if(q.length<2)continue;const u=cl(k*1.9-i*.12);c.globalAlpha=A*.95;FX.brisure(c,q,u,4.6-i%2,Z.f1,.15);FX.brisure(c,q,u,1.9,Z.f2,.15);
      if(q.length>3){const g=q[2],b0=a0+(i%2?.9:-.9),z=[g,[g[0]+Math.cos(b0)*20,g[1]+Math.sin(b0)*20],[g[0]+Math.cos(b0+.5)*40,g[1]+Math.sin(b0+.5)*40]];if(z[2][1]<-3)FX.brisure(c,z,cl(u*1.6-.6),2.2,Z.f3,.1)}}}
    c.restore();c.globalAlpha=A0}

  /* ---- 7. le dôme brisé : il éclate en plaques bombées qui basculent, tombent et se brisent au sol. u 0 à 1 (LB.DOME_CRUSH) ; bleu : il se brise dans sa couleur, sinon en ambre (il prévenait de la fatigue) ;
     o.profil [x, y, e] : le même éclat pour le bouclier du marteler (39-marteler.js), couché de profil autour de ce point et aplati de e ; chaque plaque reprend la taille de celles du dôme en basculant */
  function brise(c,x,y,r,u,o){if(u<0||u>=1)return;o=o||{};const D=LB.DOME_CRUSH,K=o.dal?[VIOLET.f2,VIOLET.a,VIOLET.f1,VIOLET.b]:o.bleu?['#e6faff','#8fd6f2','#3f86b4','#c9efff']:['#fff3c4','#f2ab4a','#c9722c','#ffe2a0'],s=u*D,A=c.globalAlpha,ca=o.ca==null?-.5:o.ca,W=o.profil,IX=W?x+W[0]+r*W[2]:x+r*Math.cos(ca),IY=W?y+W[1]:y+r*Math.sin(ca);
    if(s<.16){const q=s/.16;const NE=NO?.55:1;FX.etoile(c,IX,IY,86*NE*(1-q*.6),10,.3,o.bleu?'#7fd0f5':'#ffb84a',.42);FX.etoile(c,IX,IY,52*NE*(1-q*.8),10,.7,'#fffbe2',.45)}
    const sm3=(j,m)=>[-PI/2+(j+(j>0&&j<6?(HZ(j*7+m,31)-.5)*.75:0))*PI/6,[0,.42,.9,1.5][m]+(m>0&&m<3?(HZ(j*5+m,33)-.5)*.3:0)];
    for(let j=0;j<6;j++)for(let m=0;m<3;m++)for(let h=0;h<2;h++){const i=(j*3+m)*2+h,S4=[sm3(j,m),sm3(j+1,m),sm3(j+1,m+1),sm3(j,m+1)],TR=h?[S4[0],S4[2],S4[3]]:[S4[0],S4[1],S4[2]],Q=TR.map(([f,l])=>{const a=r*Math.sin(f)*Math.cos(l),b=-r*Math.sin(l);return W?[W[0]-b*W[2],W[1]+a]:[a,b]}),X=(Q[0][0]+Q[1][0]+Q[2][0])/3,Y=(Q[0][1]+Q[1][1]+Q[2][1])/3,dist=Math.hypot(X-(IX-x),Y-(IY-y)),t0=dist/(r*26),v=s-t0;
      const pr=1-cl(dist/(r*1.7));let px=x+X,py=y+Y,C=1,k=1,rot=0;
      if(v>0){const vx=-Math.cos(ca)*(60+190*pr)+(W?X-W[0]:X)*.9+(HZ(i,2)-.5)*(W?270:150),vy=-50-150*HZ(i,3)-60*pr;px+=vx*(1-Math.exp(-2.2*v))/2.2;py+=vy*v+620*v*v;rot=(HZ(i,4)-.5)*11*v;C=Math.cos(v*(6+10*HZ(i,5)));k=1-.35*cl(v/.6);if(py>y-3){py=y-3-Math.abs(Math.sin((py-y)*.045))*10*(1-u);k*=.75}}
      const q=1-Math.pow(u,2.4),cr=Math.cos(rot),sr=Math.sin(rot),cc=v>0?(Math.abs(C)<.15?.15:C):1,G0=W?lp(1,LB.DOME_FX.r/r,cl(v/.2)):1,large=W?lp(1,1/W[2],cl(v/.2)):1,T=p=>{const a=(p[0]-X)*k*cc*large*G0,b=(p[1]-Y)*k*G0;return[px+a*cr-b*sr,py+a*sr+b*cr]},Z=Q.map(T),G=T([X,Y]),fl=v>0&&Math.abs(C)>.86;
      const sv=cl(v/.12);c.globalAlpha=A*q*(.3+sv*(fl?.6:.3));poly(c,[...Z[0],...Z[1],...Z[2]],fl?K[0]:C>0?K[1]:K[2]);c.globalAlpha=A*q*(.35+.45*sv);poly(c,[...Z[0],...Z[1],lp(G[0],(Z[0][0]+Z[1][0])/2,.45),lp(G[1],(Z[0][1]+Z[1][1])/2,.45)],K[3]);c.globalAlpha=A*q;const w=.09;poly(c,[...Z[1],...Z[2],lp(Z[2][0],G[0],w*2),lp(Z[2][1],G[1],w*2),lp(Z[1][0],G[0],w),lp(Z[1][1],G[1],w)],'#fffbe6')}
    c.globalAlpha=A;jet(c,IX,IY,s,24,ca+PI,2.6,420,o.bleu?GLACE:OR,5,y,.8);if(s>.3)poudre(c,x,y+3,s-.3,0,1.3,4)}

  /* ---- 8. le corps du Veilleur : ce qu'il fait de ses jambes, de son dos et de son bâton (réglages de LB.drawWatcher, opt.anim) ---- */
  const N0={x:0,y:0,q:0,ix:1,iy:1,bras:0,bx:0,by:0,tete:0,cape:0,capeUp:0,vent:1.2,lampe:0,flamme:1,deux:0,mx:0,my:0,mf:.85,til:0,lr:0,lv:0,pr:0,pv:0};
  const pose=(K,t)=>{let i=0;while(i<K.length-1&&t>K[i+1][0])i++;const a=K[i],b=K[Math.min(K.length-1,i+1)],u=b[0]>a[0]?cl((t-a[0])/(b[0]-a[0])):1,e=b[2]==='i'?u*u*u:b[2]==='o'?eo(u):sm(u),o=Object.assign({},N0);for(const k in N0){const p=a[1][k]==null?N0[k]:a[1][k],q=b[1][k]==null?N0[k]:b[1][k];o[k]=p+(q-p)*e}o.vent=Math.min(1.25,o.vent);return o};
  /* garde : t depuis l'appui, ch depuis le coup. Simple : le coup le plie et le pousse, ses bottes raclent, il revient. Parfait : il ne recule pas, il pousse la garde dans le coup */
  const LEVE={q:.1,ix:1.03,iy:.9,bx:5,by:1,bras:.06,tete:.1,deux:1,cape:.07,vent:2,flamme:1.6,pr:6,pv:-7};
  function corpsGarde(t,ch,pf){const o=corpsGarde0(t,ch,pf);if(NO&&ch>=0&&!pf){o.x*=1.35;o.q*=1.3;o.bx*=1.2}return o}
  function corpsGarde0(t,ch,pf){const r=Math.sin(t*8)*.004;if(!(ch>=0)){const o=pose([[0,{}],[.045,{iy:.93,q:-.05,by:4,bras:-.1,deux:.6}],[.13,LEVE,'o'],[9,LEVE]],t);o.q+=r;return o}
    return pf?pose([[0,LEVE],[.045,{...LEVE,q:.24,x:7,bx:15,by:-2,bras:.24,iy:.86,tete:.02,cape:.6,vent:3,flamme:2.6,pr:15,pv:-12,lampe:-.2},'o'],[.2,{...LEVE,q:.2,x:7,bx:12,bras:.18,iy:.88,cape:.45,vent:2.6,flamme:2.2,pr:15,pv:-12}],[.55,{q:.03,x:2,deux:.5,cape:.2,vent:1.8,flamme:1.2}],[.9,{}]],ch)
      :pose([[0,LEVE],[.05,{...LEVE,q:-.2,x:-9,bx:-9,by:5,bras:-.16,iy:.8,ix:1.06,tete:-.16,cape:.2,capeUp:.16,vent:4,flamme:2.2,lampe:.3,pr:8,pv:-15},'o'],[.2,{...LEVE,q:-.13,x:-16,bx:-7,by:4,bras:-.1,iy:.83,ix:1.04,tete:-.04,cape:.1,capeUp:.12,vent:3,lampe:-.14,pr:8,pv:-14},'o'],[.44,{q:.06,x:-11,iy:.95,deux:.6,lampe:.06,lr:3,pr:4}],[.66,{x:-2,q:.02,lv:2}],[.8,{}]],ch)}
  /* le tir : il ramène la lanterne contre lui, se ramasse, puis tout le corps la jette vers l'avant ; T instant où la lumière part, F où elle s'arrête */
  function corpsTir(t,T,F){return pose([[0,{}],[T*.55,{q:-.13,iy:.87,ix:1.04,bx:-11,by:3,bras:-.42,tete:-.12,deux:1,cape:.05,vent:1,flamme:1.8,pr:-2,pv:-12}],[T-.09,{q:-.16,iy:.84,ix:1.05,bx:-13,by:4,bras:-.5,tete:-.14,deux:1,cape:.12,vent:1,flamme:2.2,pr:-2,pv:-13}],[T+.05,{q:.2,iy:.9,x:5,bx:15,by:-2,bras:.42,tete:.06,deux:1,cape:.75,vent:1,flamme:2.8,lampe:-.3,pr:17,pv:-14}],[T+.2,{q:.19,iy:.9,x:4,bx:12,by:-1,bras:.39,tete:.05,deux:1,cape:.6,vent:1,flamme:2.5,pr:17,pv:-14}],[Math.max(F,T+.24),{q:.17,iy:.9,x:3,bx:9,bras:.36,tete:.05,deux:1,cape:.4,vent:1,flamme:2.2,pr:17,pv:-14}],[F+.4,{iy:.97,bras:.05,deux:.5,cape:.12,vent:1,flamme:1.2,pr:5,lr:3}],[F+.7,{}]],t)}
  /* la grande foudre : il se charge en pliant, se dresse sur la pointe quand la lumière est mûre, l'abat ; le souffle le fait reculer. R fin de la charge, H impact */
  function corpsFoudre(t,R,H){const v=Math.sin(t*58)*cl((t-R*.35)/(R*.5))*(t<H?1:0);const o=pose([[0,{}],[.22,{q:.05,iy:.88,by:6,bras:.1,deux:1,vent:.8,flamme:1.5}],[R*.6,{q:-.05,iy:.96,by:-10,bras:-.1,tete:-.16,deux:1,capeUp:.12,cape:.06,vent:2.6,flamme:2.2,pv:-8}],[R,{q:-.09,iy:1.05,by:-20,bras:-.16,tete:-.24,deux:1,capeUp:.22,cape:.1,vent:3.4,flamme:3,pv:-9}],[H-.09,{q:-.13,iy:1.06,by:-22,bras:-.24,tete:-.24,deux:1,capeUp:.24,cape:.08,vent:3.2,flamme:3,pv:-10}],[H+.02,{q:.24,iy:.8,ix:1.06,by:9,bx:9,bras:.3,tete:.16,deux:1,cape:.6,capeUp:.03,vent:3,flamme:2.6,pr:13,pv:-12},'i'],[H+.16,{q:-.08,x:-9,iy:.84,ix:1.05,by:8,bx:3,bras:.2,tete:-.04,deux:1,cape:.5,vent:3.4,flamme:2,pr:11,pv:-13},'o'],[H+.62,{q:.06,x:-7,iy:.86,by:6,bras:.12,tete:.12,deux:1,cape:.2,vent:1.8,flamme:1.3,pr:9,pv:-11}],[H+1.15,{}]],t);o.bx+=v*.9;o.by+=v*.6;return o}
  /* le dôme tenu : ancré sous la lumière qu'il porte ; chaque coup lui descend dans les genoux, la fatigue le fait trembler. c1 : coup le plus récent ; f fatigue 0 à 1 */
  function corpsDome(t,ch,f){if(NO)f=Math.max(f,.38);const o=pose([[0,{}],[.1,{iy:.9,by:5,q:.03,deux:.8}],[.28,{iy:.94,ix:1.02,by:-7,q:-.03,tete:-.1,deux:1,capeUp:.1,cape:.05,vent:2.2,flamme:1.8,pr:7,pv:-10},'o'],[9,{iy:.94,ix:1.02,by:-7,q:-.03,tete:-.1,deux:1,capeUp:.1,cape:.05,vent:2.2,flamme:1.8,pr:7,pv:-10}]],t);const h=ch>=0?cloche(ch,.05,.42):0;
    o.iy-=.13*h+.09*f;o.q-=.1*h-.05*f;o.by+=9*h+6*f;o.tete+=.16*h+.2*f;o.lampe=.24*h*Math.sin(ch*26);o.capeUp+=.04*h;o.x=-5*h;if(f>0){o.bx+=Math.sin(t*64)*1.3*f;o.by+=Math.cos(t*71)*f}return o}
  /* ---- 9. le suivi ---- */
  const now=()=>LB.heure(),TENUE=.42,FIN=.2,DUR=.8;   /* TENUE : durée de la garde après un coup, au plus ; FIN : elle se replie ; DUR : le corps revient */
  let BL=null,D=null,L=null,F_=null,H=null,vu=false,avant=false,rel=null,relache=-9;const AR=[],SU={};
  const frais=(q,d)=>!!q&&now()-q.w<(d||.25),loc=(x,y)=>rel?[(x-rel.e)/(rel.a||1),(y-rel.f)/(rel.d||1)]:[x,y];
  /* la lanterne du dernier Veilleur dessiné au même endroit que la garde */
  const lampe=(c,x)=>L&&L.c===c&&Math.abs(L.x-x)<40&&frais(L)?[L.lx,L.ly]:null;
  function bloc(c,x,y,t,act){const n=now(),neuf=!BL||t<BL.t-.01||n-BL.w>.25;if(neuf)H=null;BL={c,x,y,t,act,w:n,al:c.globalAlpha,M:c.getTransform()};vu=true;
    garde(c,x,y,t,Math.max(act,t),{ch:H?n-H.w:-1,hy:H?H.hy:null,pf:H&&H.pf,L:lampe(c,x),tm:n})}
  /* un arrêt réussi au point (x, y) du repère de LB.parfait.draw ; sans point (0, 0) : devant la garde */
  function note(x,y,sol,pf){const n=now(),dm=frais(D)&&(!frais(BL)||D.w>BL.w),gd=!dm&&frais(BL)&&(BL.t<BL.act+.1);if(!dm&&!gd&&!pf)return;
    if(dm){const a=x||y?Math.atan2(y-D.y,x-D.x):-.5,ca=Math.max(-2.7,Math.min(-.45,a));D.h=n;D.ca=ca;x=D.x+D.r*Math.cos(ca);y=D.y+D.r*Math.sin(ca);sol=D.y+4}
    else if(gd){if(!(x||y)){x=BL.x+114;y=BL.y-80;if(rel){x=x*rel.a+rel.e;y=y*rel.d+rel.f}sol=y+84}const l=loc(x,y);if(l[0]>BL.x){const d=(l[1]-BL.y+80)/90,fx=BL.x+114-30*Math.min(1,d*d);x=rel?fx*rel.a+rel.e:fx}H={w:n,pf,hy:l[1]}}   /* le coup est toujours sur la face de la garde, jamais entre elle et le Veilleur */
    AR.push({x,y,w:n,pf,sol,g:gd,dm,seed:3+AR.length*4,s:gd&&x<BL.x*(rel?rel.a:1)+(rel?rel.e:0)?-1:1});if(AR.length>6)AR.shift()}
  /* après les personnages : la garde que le chapitre ne dessine plus se replie, puis les arrêts */
  function finit(c){const n=now();
    if(BL&&vu){const m=c.getTransform();rel=BL.c===c&&m.a&&m.d?{a:BL.M.a/m.a,d:BL.M.d/m.d,e:(BL.M.e-m.e)/m.a,f:(BL.M.f-m.f)/m.d}:null}
    else if(BL&&BL.c===c&&BL.al>.3){const t=BL.t+n-BL.w,stop=H?Math.max(BL.t,Math.min(BL.act,TENUE)):BL.t;if(t<stop+FIN){c.save();if(rel){c.translate(rel.e,rel.f);c.scale(rel.a,rel.d)}c.globalAlpha*=BL.al;garde(c,BL.x,BL.y,t,stop,{ch:H?n-H.w:-1,hy:H?H.hy:null,pf:H&&H.pf,L:lampe(c,BL.x),tm:n});c.restore()}}
    avant=vu;vu=false;
    for(let i=AR.length-1;i>=0;i--){const a=AR[i],u=n-a.w;if(u>1.2){AR.splice(i,1);continue}if(a.dm&&Math.abs(a.w-relache)<.05)continue;   /* relâcher : le sort repoussé a son propre dessin */
      c.save();if(a.s<0){c.translate(2*a.x,0);c.scale(-1,1)}if(NO){c.translate(a.x,a.y);c.scale(.62,.62);c.translate(-a.x,-a.y)}arret(c,a.x,a.y,u,{pf:a.pf,sol:NO?a.y+(a.sol-a.y)/.62:a.sol,seed:a.seed});c.restore();if(a.g&&!a.pf)poudre(c,a.x-128*a.s,a.sol-2,u-.02,-1,.9,3)}}
  /* LB.drawDome : l'appel du jeu ; la fatigue garde un dôme entier, qui pâlit */
  function tenu(c,x,y,o){const n=now(),t=o.t||0,q=D&&n-D.w<.25&&t>=D.t-.01?D:{t0:t,h:-9,ca:-.5};q.w=n;q.t=t;q.c=c;q.x=x;q.y=y;q.r=o.r||LB.DOME_FX.r;q.f0=o.warn?(q.f0==null?t:q.f0):null;D=q;
    const a=o.a==null?1:o.a;c.save();if(o.warn&&a<1)c.globalAlpha*=Math.sqrt(a);dome(c,x,y,{a:o.warn&&a>0?1:a,r:o.r,t,warn:o.warn,ch:n-q.h<.6?n-q.h:-1,ca:q.ca,fend:q.f0==null?0:.35+(t-q.f0)*1.6,dal:o.warn&&LB.access.get('dalton')});c.restore()}
  /* la grande foudre (26-foudre.js) : charge et impact, lus à l'image d'avant */
  function orage(c,t,R,Hi){const n=now();if(!F_||n-F_.w>.25||t<F_.t-.01)F_={R:.9,H:1e3};F_.c=c;F_.w=n;F_.t=t;if(R!=null)F_.R=R;if(Hi!=null)F_.H=Hi}
  /* le Veilleur dessiné (20-watcher.js) : garde prolongée après le coup, puis le corps */
  const mien=(c,o)=>!(o&&(o.fx===false&&o.id!=null||o.anim===false||o.anim&&typeof o.anim==='object'||o.ink||o.dos||o.tour));
  function tient(c,x,ps,o){if(ps!=='idle'||!H||!BL||BL.c!==c||Math.abs(BL.x-x)>40||!mien(c,o))return null;const n=now();if(n-H.w>TENUE||BL.t+n-BL.w>Math.min(BL.act,TENUE)||o&&(o.dy||o.rot))return null;
    return Object.assign({},o,{k:1,hand:undefined,staff:undefined,sa:undefined,glow:1,breath:undefined})}
  /* ce que le corps ajoute, et sa part (0 à 1) ; un raccord court à chaque appui et à chaque coup */
  function voulu(c,x,ps){const n=now();
    if(F_&&F_.c===c&&frais(F_)&&(ps==='raise'||ps==='counter'||ps==='cast')&&F_.t<F_.H+1.15)return[corpsFoudre(F_.t,F_.R,F_.H),Math.min(1,F_.t/.15)*(1-sm((F_.t-F_.H-.85)/.3)),'f'];
    if(ps==='hold'&&D&&D.c===c&&frais(D)){const t=D.t;return[corpsDome(t-D.t0,n-D.h<.6?n-D.h:-1,D.f0==null?0:sm((t-D.f0)/.4)),1,'d']}
    if(!BL||BL.c!==c||Math.abs(BL.x-x)>40)return ps==='block'?[corpsGarde(0,-1),1,'b0']:null;
    if(ps==='block'&&!avant&&!vu&&!(H&&n-H.w<TENUE))return[corpsGarde(0,-1),1,'b0'];
    if(H&&n-H.w<DUR&&(ps==='block'||ps==='idle'))return[corpsGarde(.2,n-H.w,H.pf),1-sm((n-H.w-.5)/(DUR-.5)),'h'+H.w];
    return ps==='block'&&frais(BL)?[corpsGarde(BL.t,-1),1,'b0']:null}
  function corps(c,x,ps,o,A){if(!mien(c,o)||fixe())return;const v=voulu(c,x,ps),n=now(),q=SU.c===c&&n-SU.w<.2?SU:Object.assign(SU,{c,k:'',v:null,off:null}),but={};
    if(!v&&!q.off&&!q.k){q.w=n;return}
    for(const k in N0)but[k]=v?A[k]+(v[0][k]-A[k])*v[1]:A[k];
    const k=v?v[2]:'';if(k!==q.k){q.off=null;if(q.v&&(k||q.k!=='f')){q.off={};for(const j in N0)q.off[j]=q.v[j]-but[j]}q.k=k;q.t0=n}
    if(q.off){const e=1-sm((n-q.t0)/.09);if(e<=0)q.off=null;else for(const j in N0)but[j]+=q.off[j]*e}
    q.v=but;q.w=n;Object.assign(A,but)}
  const veilleur=(c,x,y,lx,ly,ps)=>{if(ps==='block'||ps==='idle'||ps==='hold')L={c,x,y,lx,ly,w:now()}};
  LB.drawBlock=bloc;LB.drawDome=tenu;
  LB.domeNu=dome;   /* le même dôme sans suivi de partie (aperçu des réglages) */
  /* flèche des rochers (C1 P2 et aperçu des réglages) : orange, puis rouge (violet en mode daltonien) quand il faut esquiver ; y = haut */
  LB.flecheRoche=(c,x,y,rouge,al)=>{c.save();c.fillStyle=rouge?(LB.access.get('dalton')?'rgba('+LB.access.T.violetRgb+','+al+')':'rgba(255,45,40,'+al+')'):'rgba(255,150,50,'+al+')';c.beginPath();c.moveTo(x-12,y);c.lineTo(x+12,y);c.lineTo(x,y+26);c.closePath();c.fill();c.restore()};
  LB.lanternBeam=(c,A,P,w,al)=>rayon(c,A,P,w,al,now()%60);
  LB.DOME_CRUSH=.8;   /* durée du dôme brisé (s) */
  LB.domeCrush=(c,x,y,r,u,o)=>brise(c,x,y,r,u,{bleu:o&&o.bleu,profil:o&&o.profil,ca:o&&o.ca!=null?o.ca:D?D.ca:-.5,dal:LB.access.get('dalton')});
  LB.impact.draw=(c,d,p,k,seed)=>coup(c,d,p,k,seed||0,.12,null,typeof LB.impact.T.mat==='function'?LB.impact.T.mat():LB.impact.T.mat);
  return{novice,garde,arret,cristal,rayon,coup,dome,brise,jet,poudre,corpsGarde,corpsTir,corpsFoudre,corpsDome,note,finit,orage,tient,corps,veilleur,relache(){relache=now()},reset(){BL=D=H=F_=null;AR.length=0}}})();
