/* ---------- scène du menu du Chapitre III (planche docs/planches/hub-menus.html), scène commune LB.menuScene (shared/js/34-menu-scene.js) ----------
   Même composition (Veilleur à gauche, lune à droite, ramure devant elle), forêt en volume.
   Source froide : la lune basse, derrière la ramure ; elle prend le flanc des troncs, la voie dallée et la brume. Source chaude : la lanterne. */
LB.menuScene('mScene',A=>{const {TAU,cl,ez,lp,rn,mk,lg,poly,B,mx,css,ramp,teinte,crete,lune,recif}=LB.vol;
const L=[742,184,118],GY3=432,HZ=372,VP=[560,HZ],NEAR=540,FAR=418;
const EC=['#060c0a','#0e1814','#1a2820','#30443a','#61786a','#b9cfb4'],FE=['#07100c','#0f1e16','#1b3324','#33553a','#6b8c55','#c4dba0'],DAL=['#0a120f','#17231d','#2a3a31','#475a4c','#7d927c','#d0dfbe'];
let ciel,bois=[],ram,sol,avant,br,chaud,vx=150,herbes=[],Mo=[];
const ff=y=>(y-HZ)/(NEAR-HZ),gx=(X,y)=>VP[0]+(X-VP[0])*ff(y);
/* tronc en volume : fût galbé, écorce en lanières, flanc pris par la lune, racines au pied. d = 0 loin, 1 près */
function tronc(c,x,w,y0,y1,d,seed,brume){const r=rn(seed),s=x<L[0]?1:-1,R=teinte(EC,'#3d6250',brume),N=18,pen=(r()-.5)*w*.9,wob=r()*9,cx=u=>x+pen*u*u+Math.sin(u*4+wob)*w*.09,hw=u=>w*(.36+.14*(1-u)+.55*Math.pow(Math.max(0,1-u*5.2),2.2));
  const G=[],D=[];for(let i=0;i<=N;i++){const u=i/N,y=lp(y1,y0,u);G.push([cx(u)-hw(u),y]);D.push([cx(u)+hw(u),y])}const S=new Path2D();G.forEach((p,i)=>i?S.lineTo(...p):S.moveTo(...p));for(let i=N;i>=0;i--)S.lineTo(...D[i]);S.closePath();
  c.fillStyle=css(ramp(R,.2));c.fill(S);c.save();c.clip(S);
  /* lanières d'écorce : tons selon la place sur le cylindre */
  const n=Math.max(5,Math.round(w/5));for(let j=0;j<n;j++){const a0=-1+2*j/n,a1=-1+2*(j+1)/n,m=(a0+a1)/2*s,v=.13+.09*(1-m*m)+.72*Math.pow(Math.max(0,(m-.3)/.7),1.7);let u=0;while(u<1){const l=.08+r()*.22,u1=Math.min(1,u+l),j0=r()*.06,P=[];for(let k=0;k<=3;k++){const q=lp(u,u1,k/3);P.push([cx(q)+hw(q)*(a0+j0),lp(y1,y0,q)])}for(let k=3;k>=0;k--){const q=lp(u,u1,k/3);P.push([cx(q)+hw(q)*(a1-.02/n),lp(y1,y0,q)-(k?0:2)])}poly(c,P,css(ramp(R,v+(r()-.5)*.09)));if(m>.35&&r()<.7){c.strokeStyle=css(ramp(R,v+.24),.7);c.lineWidth=Math.max(.7,w*.018);c.beginPath();c.moveTo(...P[s>0?7:0]);c.lineTo(...P[s>0?4:3]);c.stroke()}u=u1+.004}}
  B(c,null,[x-w,y0,w*2,y1-y0],Math.round(w*.7),css(ramp(R,0),.4),seed+5,1.5,w*1.1,Math.max(1,w*.04));
  if(w>26)for(let i=0;i<2;i++){const u=.3+r()*.45,X=cx(u)+(r()-.5)*w*.3,Y=lp(y1,y0,u);c.fillStyle=css(ramp(R,.02));c.beginPath();c.ellipse(X,Y,w*.09,w*.17,.1,0,TAU);c.fill();c.strokeStyle=css(ramp(R,.45));c.lineWidth=w*.03;c.beginPath();c.ellipse(X,Y,w*.12,w*.21,.1,s>0?-1.4:1.7,s>0?1.4:4.6);c.stroke()}
  if(d>.5){c.fillStyle=lg(c,0,y1-w*1.4,0,y1,[[0,css(FE[2],0)],[1,css(FE[2],.75)]]);c.fillRect(x-w*2,y1-w*1.4,w*4,w*1.5)}
  c.restore();c.strokeStyle=css(ramp(R,1),.4+.4*(1-brume));c.lineWidth=Math.max(1,w*.03);c.beginPath();(s>0?D:G).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();return{cx,hw,s,R}}
function branche(c,P,w,R,s){const N=14,q=(k,u)=>{const v=1-u;return v*v*P[0][k]+2*v*u*P[1][k]+u*u*P[2][k]},a=[],b=[];for(let i=0;i<=N;i++){const u=i/N,e=.01,dx=q(0,Math.min(1,u+e))-q(0,Math.max(0,u-e)),dy=q(1,Math.min(1,u+e))-q(1,Math.max(0,u-e)),l=Math.hypot(dx,dy)||1,h=w*(1-u*.86)*(1+.12*Math.sin(i*2.3));a.push([q(0,u)-dy/l*h,q(1,u)+dx/l*h]);b.push([q(0,u)+dy/l*h,q(1,u)-dx/l*h])}poly(c,a.concat(b.slice().reverse()),css(ramp(R,.15)));const lum=a[7][1]>b[7][1]?a:b;c.strokeStyle=css(ramp(R,.7),.8);c.lineWidth=Math.max(.8,w*.2);c.lineCap='round';c.beginPath();lum.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()}
/* houppier : masse de feuilles à lobes, dessous pris par la lune basse, feuilles au bord */
function houppe(c,x,y,rx,ry,seed,R,k){const r=rn(seed),S=new Path2D(),n=7+Math.round(rx/40),Q=[];for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,q=ry*(.5+r()*.45)*(1-.35*u*u);Q.push([x+u*rx,y+(r()-.4)*ry*.5,q*1.35,q])}for(const [a,b,p,q] of Q){S.moveTo(a+p,b);S.ellipse(a,b,p,q,0,0,TAU)}S.rect(x-rx,y-ry*3,rx*2,ry*3);
  const ux=(L[0]-x)/Math.hypot(L[0]-x,220);c.save();c.beginPath();c.rect(x-rx*2,-60,rx*4,y+ry*3+60);c.clip();c.fillStyle=css(ramp(R,.5*k+.1));c.fill(S);c.save();c.clip(S);c.save();c.translate(-ux*ry*.12,-ry*.14);c.fillStyle=css(ramp(R,.27*k+.05));c.fill(S);c.restore();c.save();c.translate(-ux*ry*.3,-ry*.42);c.fillStyle=css(ramp(R,.1));c.fill(S);c.restore();
  for(let i=0;i<rx*.5;i++){const a=x+(r()*2-1)*rx,b=y+(r()-.55)*ry*1.7,z=2+r()*4.5;c.fillStyle=css(ramp(R,(b>y?.22+r()*.3:.06+r()*.14)*k+.03),.85);c.beginPath();c.ellipse(a,b,z*1.5,z*.6,r()*3,0,TAU);c.fill()}c.restore();
  for(let i=0;i<rx*.32;i++){const q=Q[r()*Q.length|0],a=r()*Math.PI,X=q[0]+Math.cos(a)*q[2],Y=q[1]+Math.sin(a)*q[3],z=2.4+r()*3.6;c.fillStyle=css(ramp(R,(.24+r()*.42)*k));c.save();c.translate(X,Y);c.rotate(1.2+(r()-.5));c.beginPath();c.ellipse(z*.6,0,z*1.5,z*.55,0,0,TAU);c.fill();c.restore()}c.restore()}
/* rangées de dalles de la voie, en fuite vers les ruines */
const RG=[FAR,422,427.5,435,445.5,460,480,508,548],bV=(y,s)=>gx(s<0?250:650,y);
function dalles(cb){for(let j=0;j<RG.length-1;j++){const n=6;for(let i=-9;i<14;i++){const o=(j%2)*.5,a=(i+o)/n,b=(i+1+o)/n,X=u=>lp(250,650,u);cb([[gx(X(a),RG[j]),RG[j]],[gx(X(b),RG[j]),RG[j]],[gx(X(b),RG[j+1]),RG[j+1]],[gx(X(a),RG[j+1]),RG[j+1]]],a,j,i)}}}
function build(){const E=A.E;const kw=cl(E/120);vx=lp(168,22,kw);L[1]=184-44*kw;bois=[];const x0=-E-20,w=1000+2*E,xe=x0+w;
  ciel=A.calque(c=>{c.fillStyle=lg(c,0,0,0,430,[[0,'#071a26'],[.35,'#12363e'],[.68,'#38655a'],[1,'#7d9a76']]);c.fillRect(x0,0,w,440);B(c,null,[x0,0,w,200],40,'rgba(70,130,136,.07)',41,-.04,240,15);B(c,null,[x0,170,w,240],50,'rgba(190,210,160,.07)',43,.02,220,12);for(let j=0;j<3;j++)B(c,null,[L[0]-360+j*60,L[1]-150,720-j*120,320],20,'rgba(226,230,180,.06)',151+j,.01,210,15);
    const r=rn(5);for(let i=0;i<90;i++){const x=x0+r()*w,y=r()*r()*230;if(Math.hypot(x-L[0],y-L[1])<L[2]*1.1)continue;c.fillStyle='rgba(236,246,220,'+(.15+r()*.5)+')';c.beginPath();c.arc(x,y,r()<.88?.65:1.1,0,TAU);c.fill()}
    lune(c,...L,['#fbf6dc','#e3dcb4','#b3b087','#6b7657'],23);
    const bk=(x,y,w,h,s)=>LB.da.banc(c,x,y,w,h,s,'#3b6257','#a9bd8f','rgba(20,48,46,.5)',L);bk(300,210,330,38,11);bk(560,284,320,36,7);bk(900,262,300,36,19);
    crete(c,x0,xe,330,34,17,['#1c3a35','#274a41','#3a6353','#587f66','#8aa983','#dbe6bd'],L[0],440);
    c.fillStyle=lg(c,0,290,0,400,[[0,'rgba(148,176,138,0)'],[1,'rgba(148,176,138,.6)']]);c.fillRect(x0,290,w,150);
    /* le village, au loin : toits et fenêtres */
    for(const [x,y,s] of [[58,372,1],[96,364,.8],[132,374,1.1],[176,366,.85],[20,366,.8]]){const X=x-E*.45;poly(c,[[X-15*s,y+16*s],[X-15*s,y],[X+13*s,y],[X+13*s,y+16*s]],'#1d3b34');poly(c,[[X+4*s,y+16*s],[X+4*s,y],[X+13*s,y],[X+13*s,y+16*s]],'#34594b');poly(c,[[X-19*s,y+1],[X-9*s,y-14*s],[X+7*s,y-14*s],[X+17*s,y+1]],'#152c28');poly(c,[[X+7*s,y-14*s],[X+17*s,y+1],[X+4*s,y+1]],'#4b7460');c.fillStyle='#ffc874';c.fillRect(X-8*s,y+5*s,4*s,5*s)}
  {const g=c.createRadialGradient(0,0,.28,0,0,1);g.addColorStop(0,'rgba(6,24,28,.5)');g.addColorStop(1,'rgba(6,24,28,0)');c.save();c.translate(480,200);c.scale(300,170);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}   /* nuit douce derrière le titre, comme au Chapitre I */
  },{y0:0,y1:440});
  /* troncs lointains, puis moyens : chaque plan a sa brume */
  const plan=(T,d,br_)=>bois.push(A.calque(c=>{for(const [x,q,s] of T)tronc(c,x,q,-10,d>.4?430:414,d,s,br_)},{y1:440,k:1.25}));
  const T0=[[214,9,3],[276,12,5],[338,8,9],[420,10,11],[508,8,13],[566,11,17],[888,9,21],[846,7,23]],T1=[[238,25,31],[388,20,33],[592,17,35],[868,22,37],[-20,24,43]];if(E>30){T0.push([-60,10,25],[1010,10,27],[-100,8,29]);T1.push([1006,24,47],[-104,22,49])}
  plan(T0,.2,.5);plan(T1,.6,.22);
  /* ramure : bois de cerf en ombre, bordés de lune */
  {const S=A.S,X0=534,W0=420,H0=400,e=mk(W0*S,H0*S),q=e.getContext('2d');q.scale(S,S);q.translate(-X0,0);const X=L[0],Y=258-44*kw;q.lineCap='round';q.strokeStyle=q.fillStyle='#000';
    const bz=(a,m,b,n)=>{const P=[];for(let i=0;i<=n;i++){const u=i/n,v=1-u;P.push([v*v*a[0]+2*v*u*m[0]+u*u*b[0],v*v*a[1]+2*v*u*m[1]+u*u*b[1]])}return P},tr=(P,w0,w1)=>{const a=[],b=[];P.forEach((p,i)=>{const o=P[Math.max(0,i-1)],z=P[Math.min(P.length-1,i+1)],dx=z[0]-o[0],dy=z[1]-o[1],l=Math.hypot(dx,dy)||1,h=lp(w0,w1,Math.pow(i/(P.length-1),.8))*(1+.1*Math.sin(i*1.9));a.push([p[0]-dy/l*h,p[1]+dx/l*h]);b.push([p[0]+dy/l*h,p[1]-dx/l*h])});poly(q,a.concat(b.reverse()),'#000')};
    for(const s of[-1,1]){const b=bz([X+s*13,Y-10],[X+s*118,Y-66],[X+s*84,Y-198],24);tr(b,8,2.2);
      for(const [f,a,l,cv] of [[.1,1.25,40,-14],[.3,-.12,52,-10],[.47,.62,46,12],[.6,-.3,46,-9],[.76,.55,38,9],[.88,-.35,26,-5]]){const p=b[Math.round(f*24)],g=-Math.PI/2+s*a;tr(bz(p,[p[0]+Math.cos(g)*l*.5+s*cv,p[1]+Math.sin(g)*l*.35],[p[0]+Math.cos(g)*l*.82+s*cv*.4,p[1]+Math.sin(g)*l-6],10),lp(6,3.4,f),.7)}}
    /* tête : le haut du crâne seulement, la brume prend le reste */
    q.beginPath();q.moveTo(X-25,Y-2);q.quadraticCurveTo(X-28,Y+34,X-12,Y+80);q.lineTo(X+12,Y+80);q.quadraticCurveTo(X+28,Y+34,X+25,Y-2);q.quadraticCurveTo(X,Y-20,X-25,Y-2);q.fill();
    const o=A.lisere(e,'#0c1914','#f4eec4',1.4*S,-1.2*S,.7),z=o.getContext('2d');z.setTransform(S,0,0,S,-X0*S,0);z.globalCompositeOperation='source-atop';B(z,null,[X-150,60,300,280],90,'rgba(120,150,110,.24)',5,-1.1,24,2.4);B(z,null,[X-150,60,300,280],70,'rgba(2,8,6,.5)',9,-1.2,26,3);z.fillStyle=lg(z,0,Y+4,0,Y+62,[[0,'rgba(96,130,102,0)'],[1,'rgba(96,130,102,.9)']]);z.fillRect(X0,Y,W0,100);z.globalCompositeOperation='destination-in';z.fillStyle=lg(z,0,Y+26,0,Y+74,[[0,'#000'],[1,'rgba(0,0,0,0)']]);z.fillRect(X0,0,W0,H0);
    ram={e:o,x:X0,y:0,w:W0,h:H0,X,Y};
    /* mousse pendue aux andouillers, elle se balance */
    const r=rn(4);Mo=[];for(const s of[-1,1])for(const [f,l] of [[.34,24],[.5,34],[.63,22],[.8,28]]){const u=f,v=1-u;Mo.push([v*v*(X+s*13)+2*v*u*(X+s*118)+u*u*(X+s*84),v*v*(Y-10)+2*v*u*(Y-66)+u*u*(Y-198),l*(.8+r()*.4),r()*6])}}
  /* sol : sous-bois, voie dallée en fuite, murets */
  sol=A.calque(c=>{const r=rn(29);c.fillStyle=lg(c,0,404,0,548,[[0,'#39543f'],[.14,'#1d2f24'],[1,'#080f0c']]);c.fillRect(x0,408,w,150);B(c,null,[x0,410,w,130],150,css(FE[3],.32),61,.03,60,5);B(c,null,[x0,414,w,130],130,'rgba(4,10,8,.4)',67,.03,70,7);
    /* murets écroulés, de part et d'autre, face et dessus */
    const mur=(xa,xb,y,h,s)=>{const q=rn(s),n=Math.round((xb-xa)/15);for(let j=0;j<3;j++)for(let i=0;i<n;i++){const X=lp(xa,xb,(i+(j%2)*.5)/n),W1=(xb-xa)/n-1,Y=y-j*h/3,k=1-Math.min(1,Math.abs(X-L[0])/520);if(j===2&&q()<.45||j===1&&q()<.12)continue;c.fillStyle=css(ramp(DAL,.26+.24*k+(q()-.5)*.12));c.beginPath();c.roundRect(X,Y-h/3+.6,W1,h/3-1,2);c.fill();c.fillStyle=css(ramp(DAL,.62+.3*k),.8);c.fillRect(X+1,Y-h/3+.4,W1-2,1.2);if(q()<.3){c.fillStyle=css(FE[3],.8);c.beginPath();c.ellipse(X+W1*.5,Y-h/3+1,W1*.45,2,0,0,TAU);c.fill()}}};
    mur(x0,382,424,21,3);mur(672,xe,424,21,8);
    /* deux piles de porte, au bout de la voie */
    for(const X of [488,604]){const s=X<L[0]?1:-1;poly(c,[[X-15,424],[X-14,376],[X+14,376],[X+15,424]],css(ramp(DAL,.24)));poly(c,[[X+4,424],[X+4,376],[X+14,376],[X+15,424]],css(ramp(DAL,.5)));for(let y=386;y<424;y+=10){c.fillStyle='rgba(6,12,9,.55)';c.fillRect(X-15,y,30,1.1);c.fillRect(X-6+(y*7)%14,y-10,1,10)}poly(c,[[X-19,376],[X-16,369],[X+16,369],[X+19,376]],css(ramp(DAL,.66)));c.fillStyle=css(DAL[5],.7);c.fillRect(X-16,368.6,32,1.4);c.fillStyle=css(FE[3],.9);c.beginPath();c.ellipse(X-6,370,9,2.4,0,0,TAU);c.fill()}
    dalles((p,a,j,i)=>{const hors=a<-.02||a>.98;if(hors&&r()<.62)return;const xm=(p[0][0]+p[2][0])/2,ym=(p[0][1]+p[2][1])/2,ch=lp(L[0]-60,470,ff(ym)),k=1-Math.min(1,Math.abs(xm-ch)/(210+ff(ym)*230)),v=.29+.58*k*k*(1-ff(ym)*.35)+(r()-.5)*.14-(hors?.06:0),q=.6+j*.32,b=1-ff(ym)*.25;
      const u=[[p[0][0]+q,p[0][1]+q*.4],[p[1][0]-q,p[1][1]+q*.4],[p[2][0]-q*1.2,p[2][1]-q*.7],[p[3][0]+q*1.2,p[3][1]-q*.7]];if(r()<.25){const g=r()<.5?0:1;u[g]=[lp(u[g][0],u[1-g][0],.14),lp(u[g][1],u[3-g][1],.12)]}
      poly(c,u.map(z=>[z[0],z[1]+q*1.3]),'rgba(4,9,7,.85)');poly(c,u,css(ramp(DAL,v*b)));c.strokeStyle=css(ramp(DAL,v+.3),.8);c.lineWidth=.8+j*.16;c.beginPath();c.moveTo(...u[0]);c.lineTo(...u[1]);c.stroke();
      const P=new Path2D();u.forEach((z,n)=>n?P.lineTo(...z):P.moveTo(...z));P.closePath();B(c,P,[Math.min(u[0][0],u[3][0]),u[0][1],u[1][0]-u[0][0],u[2][1]-u[0][1]],3,css(ramp(DAL,v+.14),.4),Math.abs(i*31+j*7)+5,.02,14+j*8,1+j*.5);if(r()<.26){c.fillStyle=css(ramp(FE,.42+.2*k),.75);c.beginPath();c.ellipse(lp(u[0][0],u[1][0],r()),lp(u[0][1],u[2][1],r()),6+j*4,1.4+j*.9,0,0,TAU);c.fill()}});
    c.fillStyle=lg(c,0,466,0,548,[[0,'rgba(4,9,7,0)'],[1,'rgba(4,9,7,.7)']]);c.fillRect(x0,460,w,90)},{y0:360,y1:548});
  /* premier plan : gros troncs, racines, houppiers */
  avant=A.calque(c=>{const g=-E*1.22,d=E*1.02;branche(c,[[20+g,168],[120+g,128],[206+g,152]],9,EC,1);branche(c,[[116+g,138],[134+g,122],[158+g,116]],3.6,EC,1);branche(c,[[930+d,136],[840+d,96],[772+d,64]],10,EC,-1);branche(c,[[850+d,102],[830+d,120],[806+d,124]],4,EC,-1);branche(c,[[930+d,222],[868+d,214],[838+d,236]],7,EC,-1);tronc(c,34+g,82,-10,470,1,61,0);tronc(c,936+d,96,-10,476,1,67,0);
    /* racine qui traverse, à droite */
    for(const [P,w1] of [[[[980+d,452],[800+d*.6,462],[690+d*.4,500]],11],[[[980+d,470],[860+d*.6,500],[760+d*.4,536]],13],[[[-20+g,458],[90+g*.6,470],[150+g*.4,500]],10]]){c.save();c.translate(0,5);c.globalAlpha=.6;branche(c,P,w1*1.05,['#030605','#030605','#030605','#030605','#030605','#030605']);c.restore();branche(c,P,w1,EC,1)}
    /* champignons en étagère */
    for(const [x,y,s] of [[64+g,232,1],[66+g,262,.75],[66+g,330,1.1]]){c.fillStyle='#223026';c.beginPath();c.ellipse(x,y+2,15*s,4*s,0,0,TAU);c.fill();c.fillStyle='#9db58a';c.beginPath();c.ellipse(x,y,15*s,3.4*s,0,Math.PI,TAU);c.fill();c.fillStyle='#d6e4b6';c.fillRect(x-13*s,y-1,26*s,1)}
    houppe(c,60+g,14,200,52,71,FE,.8);houppe(c,330,-14,170,40,73,FE,.7);houppe(c,930+d,20,190,58,79,FE,1);if(E>30){houppe(c,-20,-8,190,40,83,FE,.7);houppe(c,900,-6,170,38,89,FE,.9)}},{y0:0,y1:548,k:1.25});
  {const r=rn(44);herbes=[];for(let i=0;i<46;i++){const u=Math.pow(r(),.8),y=426+u*106,s=r()<.5?-1:1,X=gx(s<0?250:650,y)+s*(r()*r()*340-10*ff(y));if(X<-E-10||X>970+E)continue;herbes.push([X,y,(7+u*20)*(.7+r()*.6),r()*6,r()<.3])}herbes.sort((a,b)=>a[1]-b[1])}
  {const x=vx+54,R=200,C=['rgba(255,208,128,.46)','rgba(240,176,104,.28)','rgba(200,142,88,.15)'];chaud=A.calque(c=>{dalles((p,a)=>{if(a<-.02||a>.98)return;for(let i=0;i<2;i++){const m=(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k)],u=[m(p[0],p[1],i/2),m(p[0],p[1],(i+1)/2),m(p[3],p[2],(i+1)/2),m(p[3],p[2],i/2)],d=Math.hypot(((u[0][0]+u[2][0])/2-x)/R,((p[0][1]+p[2][1])/2-440)/72);if(d<.95)poly(c,u,d<.36?C[0]:d<.66?C[1]:C[2])}});c.beginPath();c.moveTo(-500,FAR);c.lineTo(gx(250,FAR),FAR);c.lineTo(gx(250,548),548);c.lineTo(-500,548);c.closePath();c.clip();const r=rn(37);for(const [q,k,n] of [[.95,2,34],[.68,2,30],[.42,1,26]]){c.fillStyle=C[k];c.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU,z=q*(.88+r()*.16);c.lineTo(x+Math.cos(a)*R*z*.9,442+Math.sin(a)*42*z)}c.closePath();c.fill()}B(c,null,[x-150,FAR+4,300,56],60,'rgba(255,206,130,.16)',39,.02,34,2.6)},{x0:x-R-10,x1:x+R+10,y0:FAR,y1:540,k:1})}
  br=A.brume('196,212,168',3,420,66,14,.3)}
const YB=[[322,384,.5],[452,396,.42],[540,388,.45],[650,396,.5],[806,390,.5],[150,382,.4]];
function regard(c,x,y,s,e){if(e<=.01)return;for(const g of[-1,1]){c.save();c.translate(x+g*14*s,y);c.scale(g*s,s*(.25+.75*e));c.rotate(.16);c.globalAlpha=Math.min(1,e*1.2);for(const [k,col] of [[1.35,'#4b6a2a'],[1,'#b9cf5a'],[.55,'#f6ffce']]){c.fillStyle=col;c.beginPath();c.moveTo(-9*k,2*k);c.quadraticCurveTo(0,-7.4*k,10*k,-3*k);c.quadraticCurveTo(2*k,5*k,-9*k,2*k);c.fill()}c.restore()}c.globalAlpha=1}
function draw(c,t,R){const E=A.E,o=R?0:Math.sin(t*.13)*5,p=A.pose,e=R?1:A.oeil(t+1.5);
  p(ciel,o*.1);if(!R)DK3(c,t);p(bois[0],o*.28);A.file(br,t,316,6,3,.5,11);
  /* la bête : elle respire, tourne à peine la tête, une oreille frémit */
  {const a=R?0:Math.sin(t*.31)*.014+Math.sin(t*.11+1)*.01,re=R?0:Math.sin(t*.8)*1.5;c.save();c.translate(ram.X+o*.36,ram.Y+70);c.rotate(a);c.translate(-ram.X,-ram.Y-70+re);
    for(const s of[-1,1]){const fr=R?0:(Math.sin(t*.47+s)>.93?Math.sin(t*19)*.1:0)+Math.sin(t*.7+s*2)*.03;c.save();c.translate(ram.X+s*22,ram.Y+6);c.scale(s,1);c.rotate(fr);c.fillStyle='#0c1914';c.beginPath();c.moveTo(-4,-5);c.quadraticCurveTo(20,-19,46,-10);c.quadraticCurveTo(28,8,-4,10);c.fill();c.fillStyle='#33493a';c.beginPath();c.moveTo(6,-3);c.quadraticCurveTo(22,-12,38,-8);c.quadraticCurveTo(24,3,6,4);c.fill();c.strokeStyle='rgba(244,238,196,.7)';c.lineWidth=1.1;c.beginPath();c.moveTo(0,-7);c.quadraticCurveTo(20,-19,46,-10);c.stroke();c.restore()}
    c.drawImage(ram.e,ram.x,ram.y,ram.w,ram.h);
    c.lineCap='round';for(const [x,y,l,f] of Mo){const b=R?0:Math.sin(t*.9+f)*3.4;for(const [d,w,col] of [[0,2.2,'#13231a'],[1.6,1.1,'#4a6644']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x+d,y);c.quadraticCurveTo(x+d+b*.3,y+l*.5,x+d+b,y+l*(d?.8:1));c.stroke()}}
    regard(c,ram.X,ram.Y+26,1,e);c.restore()}
  A.file(br,t,308,-8,3,.62,17);p(bois[1],o*.45);
  YB.forEach((y,i)=>regard(c,y[0]+o*.4,y[1],y[2],.85*(R?1:A.oeil(t*.9+i*3.1+1.4))));
  A.file(br,t,352,10,4,.6,23);c.save();c.translate(o*.8,0);p(sol);
  c.globalAlpha=R?1:.93+.07*Math.sin(t*5.1)*Math.sin(t*3.3+1);p(chaud);c.globalAlpha=1;
  const brin=(q)=>{const [x,y,h,f,fl]=q,b=R?0:Math.sin(t*1.3+f+x*.012)*h*.16;for(let i=-2;i<=2;i++){const X=x+i*h*.17,H1=h*(1-Math.abs(i)*.16),d=i*h*.2+b;c.fillStyle=i>0?'#4d7142':i<0?'#182b1e':'#2c4a30';c.beginPath();c.moveTo(X-h*.06,y);c.quadraticCurveTo(X+d*.2,y-H1*.6,X+d,y-H1);c.quadraticCurveTo(X+d*.4+h*.05,y-H1*.5,X+h*.07,y);c.fill()}if(fl){c.fillStyle='#dfe9b8';c.beginPath();c.arc(x+b,y-h-1,h*.05+.7,0,TAU);c.fill()}};
  let i=0;for(;i<herbes.length&&herbes[i][1]<GY3+4;i++)brin(herbes[i]);
  c.fillStyle='rgba(3,9,7,.5)';c.beginPath();c.moveTo(vx-24,GY3);c.quadraticCurveTo(vx,GY3-5,vx+22,GY3);c.lineTo(vx-24,GY3+32);c.lineTo(vx-100,GY3+32);c.closePath();c.fill();c.beginPath();c.ellipse(vx-2,GY3+1,32,4.6,0,0,TAU);c.fill();
  LB.drawWatcher(c,vx,GY3,'idle',t,{glow:.45,breath:!R});for(;i<herbes.length;i++)brin(herbes[i]);c.restore();
  A.file(br,t,424,13,3,.34,37);p(avant,o*1.35);
  /* feuilles qui tombent, lucioles */
  if(!R){const r=rn(63);for(let j=0;j<9;j++){const v=((t/(11+r()*6)+r())%1),x=-E+r()*(960+2*E)+Math.sin(t*.8+j*2)*26+v*60,y=30+v*430,z=3.2+r()*2.6;c.save();c.translate(x,y);c.rotate(Math.sin(t*1.1+j)*1.1+j);c.scale(1,.35+.65*Math.abs(Math.sin(t*1.7+j*1.3)));c.globalAlpha=Math.min(1,v*8,(1-v)*6);c.fillStyle=j%3?'#5f7f45':'#a7a45a';c.beginPath();c.moveTo(-z*1.5,0);c.quadraticCurveTo(0,-z,z*1.5,0);c.quadraticCurveTo(0,z,-z*1.5,0);c.fill();c.restore()}
    for(let j=0;j<11;j++){const f=.3+r()*.5,x=-E+r()*(960+2*E)+Math.sin(t*f+j*3)*34,y=330+r()*170+Math.sin(t*f*1.4+j)*16,a=Math.max(0,Math.sin(t*(.6+f)+j*2.3));if(a<.02)continue;c.globalAlpha=a*.3;c.fillStyle='#c9df7a';c.beginPath();c.arc(x,y,4.4,0,TAU);c.fill();c.globalAlpha=a;c.fillStyle='#f2ffc0';c.beginPath();c.arc(x,y,1.5,0,TAU);c.fill()}c.globalAlpha=1}}
/* quelques oiseaux devant la lune, de temps en temps */
function DK3(c,t){const u=(t%23)/12;if(u>1)return;for(let i=0;i<5;i++){const x=lp(480,960,u)-i*14-(i%2)*6,y=140-Math.sin(u*Math.PI)*26+((i*7)%11-5)*1.6,z=4.6+(i%3)*.8,a=.55*Math.sin(t*8+i*1.7);c.fillStyle='rgba(12,24,20,.85)';c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.35,x,y);c.quadraticCurveTo(x+z*.4,y-z*.35,x+z,y-z*a);c.quadraticCurveTo(x+z*.35,y+z*.05,x,y+z*.32);c.quadraticCurveTo(x-z*.35,y+z*.05,x-z,y-z*a);c.fill()}}
const libere=()=>{ciel=ram=sol=avant=br=chaud=null;bois=[]};
return{build,libere,draw}});
