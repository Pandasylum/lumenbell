/* ---------- les scènes du Grand Blanc (dans P3) : naissance, lune avalée ; mêmes durées, mêmes instants que celles du jeu ---------- */
/* ---------- TOU : l'aileron fait le tour de la lune (phase III, lune avalée, 3,35 à 4,95) ----------
   Un vrai trajet dans la mer de feuillets : X en travers, Z en profondeur. Taille, hauteur et ligne de mer en découlent ; il tourne au large du ponton et rapetisse peu à peu. */
const TOU=(()=>{const CAM=86.8,HOR=312,D0=3.35,D1=4.95,PASSE=[[350,2.36],[520,2.4],[700,2.24],[830,1.85],[890,1.4],[898,1],[884,.64],[858,.41],[830,.25],[807,.14],[782,.092],[740,.085]].map(p=>[p[0],Math.log(p[1])]),K=PASSE;
const cr=(a,b,c,d,u)=>.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u),L=[];for(let i=0;i<K.length-1;i++)for(let k=0;k<20;k++){const q=n=>K[Math.max(0,Math.min(K.length-1,n))],u=k/20;L.push([0,1].map(j=>cr(q(i-1)[j],q(i)[j],q(i+1)[j],q(i+2)[j],u)))}L.push(K[K.length-1]);
const A=[0];for(let i=1;i<L.length;i++)A.push(A[i-1]+Math.hypot((L[i][0]-L[i-1][0])/230,L[i][1]-L[i-1][1]));const TOT=A[A.length-1];
/* instant t : écran x, y (ligne de mer), taille s, cap a (0 : vers la droite, PI/2 : il s'éloigne) */
function ou(t){const u=Math.max(0,Math.min(1,(t-D0)/(D1-D0))),d=TOT*u;let i=1;while(i<A.length-1&&A[i]<d)i++;const v=(d-A[i-1])/(A[i]-A[i-1]||1),x=lerp(L[i-1][0],L[i][0],v),s=Math.exp(lerp(L[i-1][1],L[i][1],v)),m=k=>{const S=Math.exp(L[k][1]);return[(L[k][0]-480)/S,300/S]},P=m(i-1),Q=m(i);return{x,y:HOR+CAM*s,s,a:Math.atan2(L[i-1][1]-L[i][1],(L[i][0]-L[i-1][0])/110)}}
/* av : devant le ponton, ou derrière lui */
function peint(c,t,T,av,O5,eclaire){if(t<D0||t>D1+.6)return;const q=ou(t),dev=q.y>=444,sort=1-LUX.ez((t-D0)/.34);if(!av){/* il passe derrière la lune : elle le cache, elle et la mer où elle trempe */const R=W_.ms*128;c.save();c.beginPath();c.rect(-300,-300,1600,1200);c.moveTo(W_.mx+R,W_.my);c.arc(W_.mx,W_.my,R,0,Math.PI*2);c.clip('evenodd');c.beginPath();c.rect(-300,-300,1600,1200);c.rect(W_.mx-R,W_.my,2*R,322-W_.my);c.clip('evenodd')}
  const corps=(z,x,y,s)=>{z.save();z.translate(x-52*s,y+4);z.scale(s,s);W_.bl&&W_.bl.fin?BLW.fin(z,104,122,{eye:1}):vane(z,104,122,{eye:1});z.restore()};
  /* bosse de mer à l'échelle de la distance ; sillage : deux lignes de feuillets couchés qui s'écartent et retombent */
  const mer=(x,y,k,w,z,h)=>{c.save();c.translate(x,y);c.scale(z,z);O5.bosseMer(c,0,0,k,w,h);c.restore()};
  const trace=near=>{const g=c.globalAlpha;for(let j=15;j>0;j--){const n=Math.floor(t/.045)-j+1,e=n*.045;if(e<D0+.1||e>D1)continue;const p=ou(e);if((p.s>q.s)!==near||(p.y>=444)!==av)continue;const v=Math.min(1,(t-e)/.68),L=(16+46*v)*p.s;for(const m of [-1,1])for(let i=0;i<4;i++){const h=LB.grands.HZ(n*7+i+(m+1)*50,4),d=L*(.72+.4*h)*m;c.globalAlpha=g*(1-v)*.85;c.save();c.translate(p.x+d*Math.abs(Math.sin(p.a))+(h-.5)*40*p.s*Math.abs(Math.cos(p.a)),p.y+3*p.s+d*.24*Math.abs(Math.cos(p.a))+(LB.grands.HZ(n+i,9)-.5)*7*p.s);c.scale(p.s,p.s*.42);leaf(c,0,0,h*6.3,.45+.55*LB.grands.HZ(n*3+i,m+5),PAPER[(n+i)%4],false);c.restore()}}c.globalAlpha=g};
  trace(false);if(dev===av&&t<=D1){const {x,y,s}=q;/* il tourne sur un dixième de seconde, jamais d'un coup */let co=0,si=0;for(let i=-4;i<=4;i++){const a=ou(t+i*.028).a;co+=Math.cos(a)/9;si+=Math.sin(a)/9}const kx=(co>0?-1:1)*Math.max(.15,Math.abs(co)),w=150*s;mer(x,y+3*s,.5,64*(.55+.45*Math.abs(co)),s,T);
    eclaire(c,z=>{z.save();z.beginPath();z.moveTo(x-w*1.6,y-190*s);z.lineTo(x+w*1.6,y-190*s);for(let i=0;i<=24;i++){const X=x+w*1.6*(1-i/12);z.lineTo(X,y-1.5*s+2.6*s*Math.sin(X*.06/s+T*7))}z.closePath();z.clip();
        /* son épaisseur, quand il se tourne : le flanc à l'ombre, puis la plume */const ep=Math.max(0,si)*8*s;if(ep>.2){const tx=x+18*s*kx,h=y-118*s*(sort);z.fillStyle='#132449';z.beginPath();z.moveTo(tx,h-108*s);z.lineTo(x+ep*1.1,y+8*s);z.lineTo(x-ep*1.1,y+8*s);z.closePath();z.fill()}
        z.save();z.translate(x,0);z.scale(kx,1);z.translate(-x,0);corps(z,x,y+4*s+118*s*sort,s);z.restore();z.restore()},{om:lerp(.55,.9,Math.min(1,s/2)),re:1,w:1.2+.8*s,src:[W_.mx,W_.my],au:[x,y-90*s*.4],rc:'#f4faf0',col:'#030a20',z:[x-w*1.3,y-175*s,x+w*1.3,y+20*s]});
    /* la mer se referme devant lui : bourrelet, puis écume de feuillets de part et d'autre */
    mer(x,y+7*s,.34,58*(.6+.4*Math.abs(co)),s,T+2);if(s>.6)O5.gerbe(c,x-(co>0?1:-1)*26*s*Math.abs(co),y+5*s,((t-D0)*2.2)%1*.8,.17*s,200+((t-D0)*2.2|0),{n:60,h:110,d:.75})}
  trace(true);if(!av)c.restore()}
return{ou,peint}})();
const SC5=(()=>{const {pis,S01:S1,H:h2,eclaire,nuit,lueur,rayons,flash,secoue,cadre,cl,ez,lp}=LUX,PI=Math.PI,q01=(t,a,b)=>ez((t-a)/(b-a)),noir=(c,a)=>{if(a>0){c.fillStyle='rgba(1,4,14,'+cl(a)+')';c.fillRect(-900,-900,2800,2400)}};
const LANT=[VX+62,HY-140];
const veilleur=(c,T,o)=>{o=o||{};const d=o.dx||0;c.fillStyle='rgba(0,2,10,.45)';c.beginPath();c.ellipse(VX+d,HY+1,32,5,0,0,TAU);c.fill();LB.drawWatcher(c,VX+d,HY,o.pose||'idle',T,{lamp:o.lamp==null?1:o.lamp,glow:o.glow==null?.7:o.glow,k:o.k==null?1:o.k,id:1,rot:o.rot||0})};
/* le requin posé quelque part, avec la lumière du lieu */
const REQ=(c,T,o,L)=>{const S=Object.assign({bite:0,gash:.3,tear:0,eyesK:1,fl:1,jaw:.2,a:0},o),B0=W_.oeil;eclaire(c,z=>O5.nu(z,S,T),Object.assign({om:.72,re:1,w:3,src:[W_.mx,W_.my],au:[S.X,S.Y],col:'#030a22',rc:'#f2faf0'},L||{}));O5.yeux(c,S,T,1);W_.oeil=B0;W_.S=null;return S},O5=NV;
const nez=(x,y,a,sc,fl)=>({X:x+.45*SL*sc*Math.cos(a)*(fl||1),Y:y+.45*SL*sc*Math.sin(a),a,sc,fl:fl||1});
/* encre qui gagne le dallage depuis la pile : langues irrégulières, bord luisant */
function nappeEncre(c,k,T){if(k<=0)return;c.save();c.beginPath();c.rect(-240,378,W+480,200);c.clip();for(const [q,col] of [[1,'#0a1f42'],[.985,'#02060f']]){c.fillStyle=col;c.beginPath();for(let i=0;i<=72;i++){const a=i/72*TAU,r=(34+760*k*(.72+.5*h2(i%72,5)*(1-.4*k)+.1*Math.sin(i*.7+T)))*q,x=PILE[0]-6+Math.cos(a)*r,y=404+Math.sin(a)*r*.2;i?c.lineTo(x,y):c.moveTo(x,y)}c.fill()}
  c.globalAlpha=.5*k;for(let i=0;i<9;i++){const x=PILE[0]-300+i*76,y=408+((i*37)%60);c.fillStyle='#2c6590';c.beginPath();c.ellipse(x,y,30+i%3*14,1.6,0,0,TAU);c.fill()}c.restore()}
/* toutes les lettres de la salle quittent les rayonnages et tournent vers la pile */
function lettres(c,T,t,a,b,P){const al=q01(t,a,a+.5)*(1-q01(t,b-.35,b));if(al<=0)return;const n=260;for(let i=0;i<n;i++){const v=.42+.5*h2(i,1),u=((t-a)*v+h2(i,2))%1;if((t-a)*v+h2(i,2)<.0)continue;const e=Math.pow(u,1.9),x0=-60+h2(i,3)*1080,y0=20+h2(i,4)*330,R=Math.hypot(x0-P[0],y0-P[1])*(1-e),an=Math.atan2(y0-P[1],x0-P[0])+e*3.4,x=P[0]+Math.cos(an)*R*1.05,y=P[1]+Math.sin(an)*R*lp(1,.42,e),k=al*Math.sin(Math.min(1,u*4)*PI/2);
    glyph(c,x,y,lp(7,2.4,e)*(t<4.2?.62:1)*(1+.5*h2(i,6)),an+e*4,(i%4?'rgba(206,232,242,':'rgba(12,30,62,')+k+')',i)}}
const bloc=FS4.gravat;
/* planches et dalles arrachées par l'aileron : un sillon ouvert, des lames qui sautent */
function sillon(c,x,x0,T,t0f,k){if(k<=0)return;const l=x0,r=x;c.save();const P=[];const n=26;for(let i=0;i<=n;i++){const u=i/n,X=lp(l,r,u),w=(4+15*k*Math.sin(Math.min(1,(1-u)*5+.12)*PI/2)*(.65+.5*h2(i,11)));P.push([X,w])}c.fillStyle='#01030b';c.beginPath();P.forEach((p,i)=>{const y=424-p[1]*.55;i?c.lineTo(p[0],y):c.moveTo(p[0],y)});P.slice().reverse().forEach(p=>c.lineTo(p[0],424+p[1]));c.fill();c.strokeStyle='rgba(150,200,226,.65)';c.lineWidth=1.6;c.beginPath();P.forEach((p,i)=>{const y=424+p[1];i?c.lineTo(p[0],y):c.moveTo(p[0],y)});c.stroke();
  /* ce qui a sauté reste couché de part et d'autre */for(let i=0;i<34;i++){const u=h2(i,12),X=lp(l,r,u),e=t0f(X);if(e<0)continue;const d=i%2?1:-1,v=.24+.3*h2(i,13),h=(50+110*h2(i,14)),q=Math.min(1,e/v/1.6),yy=d>0?442+30*h2(i,15):408-6*h2(i,15),px=X+(h2(i,16)-.35)*90*q,py=lp(424,yy,q)-h*4*q*(1-q),w=7+13*h2(i,17);c.save();c.translate(px,py);if(q<1)c.rotate(i+q*9*(h2(i,18)-.5));bloc(c,0,0,w,w*.55,i,i+700,q<1);c.restore()}c.restore()}
const trait=(c,L,w0,w1,col)=>{for(let i=1;i<L.length;i++){const u=i/(L.length-1);c.strokeStyle=col(u);c.lineWidth=lp(w0,w1,u);c.lineCap='round';c.beginPath();c.moveTo(L[i-1][0],L[i-1][1]);c.lineTo(L[i][0],L[i][1]);c.stroke()}};
/* ================= la naissance ================= t : 0 à 12,9 (l'instant du jeu) ================= */
const VOL=pis([[.1,0],[1.2,.62],[1.9,1]]),volP=k=>{const s0=sheetPt(0),u=1-k;/* il file droit vers l'objectif, tourne, redescend sur la pile */const B=[[596,326],[520,120],[330,190],[s0[0],s0[1]]];return[u*u*u*B[0][0]+3*u*u*k*B[1][0]+3*u*k*k*B[2][0]+k*k*k*B[3][0],u*u*u*B[0][1]+3*u*u*k*B[1][1]+3*u*k*k*B[2][1]+k*k*k*B[3][1]]};
const NZ=pis([[0,1],[.35,1.5],[1.1,2.1],[1.9,2.9],[3.7,3.9],[3.95,3.9],[4.25,1.25,'d'],[5.2,1.08],[6.3,1.0],[7.0,1.12],[8.2,1.42],[8.35,1.42]]),NR=pis([[0,0],[.8,-.05],[1.9,.02],[3.7,.07],[4.2,0],[6.4,0],[8.2,-.035]]);
const FX_=pis([[6.3,PILE[0]-4],[6.75,PILE[0]+44],[7.55,470],[8.3,352,'a']]),FS=pis([[6.25,.06],[6.8,.95,'d'],[7.5,1.4],[8.1,2.25],[8.3,2.45],[8.44,.1,'a']]);
function naissance(c,t,T){if(t<8.98)salleN(c,t,T);else videN(c,t,T);vign4(c,.5+.14*q01(t,4.3,6.3)*(1-q01(t,9,11)))}
function salleN(c,t,T){const lt=t+1.1,lamp=t<3.9?1:lp(1,.5,q01(t,3.9,4.4)),fd=sg(lt,3,5),mg=q01(t,3.95,4.6),k=VOL(t),p=t<1.9?volP(k):sheetPt(fd),s0=[PILE[0]-24,PILE[1]-22];
  const cx=t<1.9?lp(480,p[0],q01(t,.05,.7)):lp(p[0],s0[0]+0,q01(t,1.9,2.6)),cy=t<1.9?lp(270,p[1]+10,q01(t,.05,.7)):lp(p[1],s0[1],q01(t,1.9,2.6)),w=q01(t,3.95,4.4),fx=FX_(t);
  let X=lp(cx,480,w),Y=lp(cy,270,w);if(t>6.6){const f=q01(t,6.6,8.0);X=lp(480,340,f);Y=lp(270,345,f)}
  const [sx,sy]=secoue(t,[[4.02,13,.9],[6.42,5,.5],[8.3,12,.6]]),gr=t>6.4&&t<8.35?(2+5*q01(t,7,8.2)):0;c.save();cadre(c,NZ(t),X,Y,NR(t));c.translate(sx+Math.sin(T*83)*gr*.5,sy+Math.cos(T*71)*gr*.4);
  roomBack(c,T);const ext=q01(t,3.95,4.7);
  const so={w:.46,slump:sg(lt,.8,2),quill:t<.12,warm:lamp*(1-ext*.7),vein:1-sg(lt,1,2),eye:sg(lt,.9,1.4)};
  pal(c,.3*ext);if(ext>0)rayons(c,480,150,[1.1,1.32,1.55,1.8,2.05],T,430,.3*ext,'150,206,232',.06);
  nappeEncre(c,Math.pow(S1(t,4.0,3.4),.7)*1,T);pupitre(c,lamp*(1-ext*.7));if(ext>0)eclaire(c,z=>scribe(z,T,so),{om:.62*ext,re:.8*ext,src:[480,120],au:[640,300],w:2.4,rc:'#a8d4ea'});else scribe(c,T,so);
  if(t<6.6)sheet(c,fd,mg,0);
  lettres(c,T,t,3.1,6.25,[PILE[0]-8,PILE[1]-14]);
  /* la plume : on la suit de près, elle laisse son encre dans l'air */
  if(t>=.12&&t<4.6){const sk=q01(t,3.85,4.1);if(t<2.5){const L=[];for(let i=0;i<=30;i++){const q=volP(VOL(Math.max(.12,t-.62*(1-i/30))));L.push([q[0]+Math.sin(i*.6+T*3)*3*(1-i/30),q[1]+Math.cos(i*.5+T*2)*3*(1-i/30)])}const al=1-q01(t,1.9,2.5);trait(c,L,.4,7.5,u=>'rgba(3,8,24,'+.92*u*al+')');trait(c,L.map(q=>[q[0],q[1]-1.6]),.1,1.2,u=>'rgba(168,216,236,'+.7*u*al+')');for(let i=0;i<16;i++){const q=L[(i*7)%30],d=(T*.9+h2(i,3))%1;c.fillStyle='rgba(3,8,24,'+al*(1-d)+')';c.beginPath();c.ellipse(q[0]+6*Math.sin(i),q[1]+d*46,1.6,2.6,0,0,TAU);c.fill()}}
    /* le trait qu'elle pose brûle de froid */
    if(t>1.9&&fd>.02){lueur(c,p[0],p[1],34,.5*(1-sk),'186,230,246')}
    if(sk<1){const q=volP(Math.max(0,k-.02)),hd=t<1.9?Math.atan2(p[1]-q[1],p[0]-q[0]):PI*.62+Math.sin(T*14)*.05;c.save();c.translate(p[0],p[1]+sk*16);c.scale(1-sk*.6,1-sk*.8);c.translate(-p[0],-p[1]);quillFly(c,p,hd,t<1.9?T:0,1,1-sk);c.restore()}}
  /* l'encre explose sous la pile */
  if(t>4.0&&t<5.6){const e=t-4.0;O5.gerbe(c,PILE[0]-6,PILE[1]+8,e,.95,141,{h:190,n:150,d:1.35});for(let i=0;i<46;i++){const a=-PI*(.08+.84*h2(i,21)),v=190+330*h2(i,22),x=PILE[0]-6+Math.cos(a)*v*e,y=PILE[1]+Math.sin(a)*v*e+430*e*e;if(y<470){c.fillStyle='#02060f';c.beginPath();c.ellipse(x,y,2+5*h2(i,23),3+7*h2(i,24),a,0,TAU);c.fill()}}}
  /* l'aileron : il sort de l'encre, prend son élan, fend la salle droit sur lui, et grandit */
  if(t>6.2&&t<8.46){const s=FS(t);sillon(c,fx+10,Math.max(fx+12,PILE[0]+58),T,X=>{/* instant où il est passé en X */let a=6.75,b=8.3;for(let i=0;i<12;i++){const m=(a+b)/2;FX_(m)>X?a=m:b=m}return t-a},q01(t,6.8,7.6));
    O5.bosseMer(c,fx+30*s,430,.62*q01(t,6.7,7.6)*(1-q01(t,8.3,8.44)),92*s*.72,T);eclaire(c,z=>{z.save();z.beginPath();z.rect(-240,-200,W+480,628);z.clip();finCut(z,fx+30*s,430,T,s);z.restore()},{om:.5,re:1,w:3.4,src:[480,60],au:[fx,330],rc:'#cfeaf6',ch:[LANT[0],LANT[1]+60,210,.8*q01(t,7.4,8.2)]});
    O5.gerbe(c,PILE[0],PILE[1]+10,t-6.3,.7,151,{n:90});for(let i=0;i<5;i++)O5.gerbe(c,FX_(6.95+i*.27)-20,436,t-(6.95+i*.27),.42+.12*i,160+i,{n:60,d:.8,h:120})}
  const rec=-20*q01(t,7.5,8.2);veilleur(c,T,{pose:t>7.35?'block':'idle',lamp,glow:lamp*.7,dx:rec,k:q01(t,7.35,7.7)||1});
  /* la salle s'éteint : il ne reste que sa lanterne, et la lame de lune qui coupe la fenêtre */
  const n=.9*q01(t,4.25,5.5)*(1-.25*q01(t,6.4,7.4));nuit(c,n,[[LANT[0]+rec,LANT[1]+34,250+8*Math.sin(T*9),.98],[480,150,190,.8],[PILE[0]-6,380,170,.75*(1-q01(t,5.2,6.2))+.6*q01(t,6.2,6.8)],[fx+20,330,230,.75*q01(t,6.4,7.2)]]);
  c.restore();
  /* la gueule crève le plancher et vient sur nous */
  if(t>8.28){const e=t-8.28,k=Math.pow(cl(e/.66),2.6),s=lp(.8,8.6,k),j=ez(e/.34)*1.12;c.save();const [a,b]=secoue(t,[[8.28,16,.8]]);c.translate(a,b);flash(c,.0);
    if(e<.6)O5.gerbe(c,440,470,e*1.25,2.2,171,{n:170,h:170,d:1.2});eclaire(c,z=>GU.gueule(z,lp(470,480,k),lp(420,268,ez(e/.5)),s,T,{j,a:lp(-.32,.04,ez(e/.5))}),{om:lp(.95,.1,k),tr:[480,lp(420,268,ez(e/.5)),lp(150,1500,k)],re:.9,w:3,src:[700,-80],au:[480,300],col:'#030a20'});
    O5.vol(c,T,1-k,-300,-900,18,4);nuit(c,.55*(1-k),[[470,330,420,1]]);noir(c,q01(t,8.84,8.97));c.restore()}
  if(rienTrou(t)){}c.save();c.globalAlpha=1-q01(t,4,5)*.55;if(t<8.3)roomFront(c,T);c.restore()}
const rienTrou=()=>false;
/* dehors : la lune, immense ; il passe devant */
const BX_=pis([[9.12,250],[10.35,1010,'l']]),BO=t=>{const u=S1(t,9.12,1.2);return{u,X:lp(150,850,u),Y:lp(740,560,u)-1500*u*(1-u)*1.12,a:lp(1.05,-1.0,ez(u*.95+.02))}};
function videN(c,t,T){W_.S=null;const saut=t<10.32,z=saut?lp(1.16,1.05,q01(t,9.1,10.3)):pis([[10.32,1.3],[10.9,1.16],[11.7,1]])(t);
  if(saut){W_.ms=2.05;W_.mx=505;W_.my=214}const [sx,sy]=secoue(t,[[9.7,6,.9],[10.34,15,.9]]);c.save();cadre(c,z,saut?480:lp(600,480,q01(t,10.6,11.7)),saut?270:lp(300,270,q01(t,10.6,11.7)),saut?-.02:0);c.translate(sx,sy);
  voidBack(c,T);if(saut){lueur(c,505,214,560,.3,'214,238,244');rayons(c,505,214,[.2,.9,1.6,2.3,3,3.7,4.4,5.1,5.8],T,760,.16,'226,242,240',.05)}
  if(saut){const S=BO(t),tm=S1(t,9.12,.1);O5.onde(c,215,430,t-9.12,.8);
    const j=lp(.25,1.45,q01(t,9.38,9.66))*(1-.7*q01(t,10,10.25))+.05*Math.sin(T*40)*(t>9.55&&t<10?1:0);REQ(c,T,{X:lp(330,770,S.u),Y:S.Y+0,a:-S.a*-1,sc:1.9,fl:-1,jaw:j,gash:.6},{om:.86,re:1,w:3.6,rc:'#fdfdf0'});O5.gerbe(c,222,420,t-9.1,2.5,181,{n:170,h:150});isle4(c,T);snow(c,T,.35);
    /* les pages qu'il arrache à la mer pleuvent dans la lumière */for(let i=0;i<110;i++){const d=t-9.15-h2(i,31)*.7;if(d<0)continue;const u=h2(i,31)*.7/1.2,x=lp(330,770,u)+(h2(i,32)-.5)*260-40*d,y=(BO(9.15+h2(i,31)*.7).Y)+(h2(i,33)-.3)*120+150*d*d;if(y<460)leaf(c,x,y,i+d*5*(h2(i,34)-.5)*2,.9+1.3*h2(i,35),i%3?DPAPER[i%4]:PAPER[i%4],false)}
    veilleur(c,T,{pose:'idle',lamp:1});}
  else{const e=t-10.34;O5.onde(c,820,428,e,1.1);
    /* il retombe derrière l'île, repasse dessous et se dresse à sa place */
    const Q=pis([[10.75,0],[11.25,1,'d']])(t),H0=HOV(),V={X:lp(H0.X+150,H0.X,q01(t,10.95,11.75)),Y:lp(700,H0.Y,Q)-26*Math.sin(PI*S1(t,11.1,.7)),a:lp(1.0,0,q01(t,10.85,11.6)),jaw:.32+.9*bossed(t,11.0,.35,.65),gash:.3,sc:SC()};
    if(t>10.75){const L=O5.lumiere(V,T);W_.S=null;if(t<11.3){c.save();c.beginPath();c.rect(-300,-300,1600,734);c.clip();REQ(c,T,V,Object.assign(L,{om:lp(.85,L.om,q01(t,11,11.7))}));c.restore();isle4(c,T)}else{isle4(c,T);REQ(c,T,V,L)}}else isle4(c,T);snow(c,T,.35);
    O5.gerbe(c,820,452,e,2.3,182,{n:170,h:140});O5.gerbe(c,770,456,t-10.8,1.9,183,{n:170,h:150});
    veilleur(c,T,{pose:t<11.7?'block':'idle',lamp:1,dx:-14*bossed(t,10.35,.1,.8)-10*bossed(t,11.05,.2,.6)});}
  O5.vol(c,T,saut?.75:.8*(1-q01(t,11,12.4))+.1,-520,saut?-200:120,16,3.4);
  if(t<9.3)noir(c,1-q01(t,9.08,9.2));c.restore();flash(c,.5*(1-S1(t,9.12,.22))*(t>9.12?1:0));voidFront(c,T)}
const bossed=(t,a,b,d)=>ez(S1(t,a,b))*(1-ez(S1(t,a+b,d)));
/* ================= la lune avalée ================= 15,5 s ================= */
const MOY=pis([[1.6,LM.y],[3.1,322,'a'],[3.24,352,'d'],[3.7,322],[4.4,330],[5.5,326],[6.4,318]]),MOX=pis([[.6,LM.x],[3.1,650]]),MOS=pis([[1.2,1.18],[3.1,1.24],[6.3,1.3]]),MOR_=pis([[.6,0],[3.1,-.62],[4,-.5],[5.5,-.56]]);
const LZ=pis([[0,1],[.55,1.55],[1.5,1.5],[2.5,1.34],[3.08,1.2],[3.35,1.06,'d'],[4.7,1.1],[5.15,1.0],[5.5,1.03],[5.72,1.1],[5.95,1]]),LX=pis([[0,480],[.55,690],[2.6,640],[3.3,520],[4.7,540],[5.15,560],[5.72,600],[6.2,480]]),LY=pis([[0,270],[.55,150],[1.7,160],[3.0,300],[4.7,280],[5.15,262],[5.72,240],[6.2,270]]);
/* le bond : tapi derrière elle, il se dresse par-dessus, l'engloutit par-derrière et sa gueule continue jusqu'à nous. BS taille, BY hauteur, BJ mâchoires */
const BS=t=>t<5.95?pis([[4.95,1.0],[5.3,1.12],[5.52,1.16],[5.95,2.05,'a']])(t):lp(2.05,9.2,Math.pow(q0(t,5.95,6.72),2.1)),BY=pis([[4.95,440],[5.3,152,'d'],[5.52,140],[5.95,318,'a'],[6.72,272]]),BX=pis([[5.95,650],[6.6,480]]),BJ=pis([[5.36,.02],[5.52,.12],[5.86,1.12],[6.3,1.2]]);
const q0=(t,a,b)=>cl((t-a)/(b-a));
function bond(c,t,T,dev){const s=BS(t),x=BX(t),y=BY(t),M=[W_.mx,W_.my],d=q01(t,5.95,6.2),X=lp(M[0],x,d),Y=lp(M[1],y,d),m=lp(W_.ms,.62,q0(t,5.95,6.8));c.save();c.beginPath();c.rect(-400,-600,1900,dev?lp(1016,1700,q01(t,5.98,6.1)):1000);c.clip();eclaire(c,z=>GU.gueule(z,x,y,s,T,{j:BJ(t),lan:0,a:.05*Math.sin(t*5)*(1-q01(t,5.8,6)),regard:q01(t,5.12,5.28),nag:t>5.3?1:0,dev:dev?z=>{z.save();z.scale(1/s,1/s);z.translate(-x,-y);lueur(z,X,Y,420*m/1.3+120,.95,'214,238,244');moonAt(z,X,Y,W_.mr,1,m);z.restore()}:null}),{om:dev?.62:lp(.6,.5,q01(t,5.4,5.9)),tr:dev?[X,Y,lp(560,760,q0(t,6,6.6))]:null,re:.95,w:3.4,src:dev?[x,y-400]:M,au:[x,dev?y:y-60],col:'#030a20',rc:'#e2f3f4'});c.restore()}
function fissures(c,T,t){/* la lumière fuit par les morsures */const k=q01(t,0,.5)*(1-q01(t,2.4,3));if(k<=0)return;for(let i=0;i<30;i++){const u=(T*.8+h2(i,41))%1,q=BITES[i%3],x=W_.mx+W_.ms*q[0]+(h2(i,42)-.5)*50,y=W_.my+W_.ms*q[1];chipsMini(c,x-20*u,y+190*u*u,i+u*8,(3+5*h2(i,43))*(1-u*.5),k*(1-u))}}
const chipsMini=(c,x,y,a,s,al)=>{const g=c.globalAlpha;c.globalAlpha=g*cl(al);c.save();c.translate(x,y);c.rotate(a);K4.poly(c,[[-s,-s*.5],[s*.6,-s],[s,s*.4],[-s*.3,s]],'#dfeef0');K4.poly(c,[[-s,-s*.5],[s*.6,-s],[0,0]],'#ffffff');K4.poly(c,[[-s*.3,s],[s,s*.4],[0,0]],'#86b4cc');c.restore();c.globalAlpha=g};
function lune(c,t,T){W_.adv=0;W_.bites=3;W_.crack=1;W_.S=null;if(t<7.08)chuteL(c,t,T);else ventreL(c,t,T);vign4(c,.6)}
function chuteL(c,t,T){const f=S1(t,1.6,1.5),bob=t>3.7?Math.sin(T*1.6)*4:0;W_.moon=1;W_.ms=MOS(t);W_.mx=MOX(t)+(t<1.6?Math.sin(T*47)*2.4*q01(t,.2,1.4):0);W_.my=MOY(t)+bob;W_.mr=MOR_(t);W_.dark=lp(.05,.34,q01(t,4,6));
  const [sx,sy]=secoue(t,[[1.62,7,.5],[3.1,20,1.1],[5.05,7,.5],[5.9,14,.6]]),gr=t>5.6?8*q01(t,5.6,6.4):0;c.save();cadre(c,LZ(t),LX(t),LY(t),.05*Math.sin(PI*S1(t,1.4,1.9)));c.translate(sx+Math.sin(T*83)*gr*.6,sy+Math.cos(T*71)*gr*.4);
  /* ce qui tourne derrière elle, ce qui monte sous elle */
  W_.under=c=>{if(t>3.1){lueur(c,W_.mx,W_.my,420,.34,'206,234,244');rayons(c,W_.mx,W_.my,[3.5,3.9,4.3,4.71,5.1,5.5,5.95],T,620,.2*q01(t,3.1,3.6),'220,240,242',.06)}
    if(t>1.7&&t<3.2){const L=[];for(let i=0;i<=20;i++){const q=t-.75*(1-i/20);L.push([MOX(q),MOY(q)])}trait(c,L,20,250,u=>'rgba(190,226,240,'+.022*u+')');for(let i=0;i<70;i++){const u=h2(i,51),q=t-u*.8;if(q<1.6)continue;chipsMini(c,MOX(q)+(h2(i,52)-.5)*230,MOY(q)-60-90*u,i+t*6,2+7*h2(i,53)*(1-u),1-u)}}};
  const tour=av=>TOU.peint(c,t,T,av,O5,eclaire);
  /* derrière elle : l'aileron, puis lui ; elle est redessinée par-dessus */
  const U0=W_.under;W_.under=c=>{U0(c,T);if(t>3.9&&t<5.95){if(t>=4.95){bond(c,t,T,false);for(let i=0;i<2;i++)O5.gerbe(c,480+i*340,384,t-5.02,1.7,196+i,{n:120,h:140,d:1.3})}moonAt(c,W_.mx,W_.my,W_.mr,1,W_.ms)}};
  voidBack(c,T);W_.under=null;fissures(c,T,t);
  if(t>3.1){const w=W_.ms*128*.93;/* elle flotte à demi : la mer passe devant elle, sa lumière coule dessus */c.save();c.beginPath();c.rect(-300,378,1600,90);c.clip();sea(c,T,DEC_T.sea);const g=c.createRadialGradient(W_.mx,392,10,W_.mx,392,260);g.addColorStop(0,'rgba(236,248,246,.62)');g.addColorStop(1,'rgba(160,210,232,0)');c.fillStyle=g;c.fillRect(300,370,800,70);for(let i=0;i<12;i++){const q=w*(1-.05*i)*(.7+.3*Math.sin(T*2+i*1.3));c.fillStyle='rgba(248,253,248,'+(.4-.025*i)+')';c.fillRect(W_.mx-q,386+i*5,q*2,2)}c.restore()}
  /* il plonge, énorme, au premier plan */
  if(t<2.0){const H0=HOV(),u=S1(t,.55,1.3),S={X:lp(H0.X,930,ez(u)),Y:lp(H0.Y,860,u*u)-60*Math.sin(PI*Math.min(1,u*1.5))*(u<.67?1:0),a:lp(.16,-1.15,ez(u*1.25)),jaw:.9*(1-u),gash:.4,eyesK:lp(.2,1,u),sc:SC()*(1+.3*u)};c.save();c.beginPath();c.rect(-300,-400,1700,838);c.clip();REQ(c,T,S,{om:.62});c.restore()}
  O5.gerbe(c,880,450,t-1.62,2,191,{h:150});
  if(t>3.1){const e=t-3.1;O5.onde(c,650,424,e,1.3);for(let i=0;i<3;i++)O5.gerbe(c,650+(i-1)*150,420,e-.03*Math.abs(i-1),i===1?3.4:2.4,192+i,{n:190,h:150,d:1.7})}
  /* il l'a dans la gueule et il arrive : d'abord derrière le ponton, puis par-dessus tout */
  tour(false);   /* au large : devant la mer, derrière le ponton */
  if(t>=5.95&&t<6.02)bond(c,t,T,true);const ger=()=>{if(t>5.6)for(let i=0;i<3;i++)O5.gerbe(c,470+i*180,424,t-5.72,2.2,196+i,{n:80,h:140,d:.75})};if(t<6.02)ger();
  isle4(c,T);snow(c,T,.35);
  veilleur(c,T,{pose:t>3.1&&t<4.2||t>5.4?'block':'idle',dx:-24*bossed(t,3.12,.1,1)-16*q01(t,5.4,5.9)});tour(true);if(t>=6.02){bond(c,t,T,true);const f=1-q01(t,6.02,6.2);if(f>0){c.save();c.globalAlpha*=f;ger();c.restore()}
    /* les feuillets sont aspirés avec elle */for(let i=0;i<46;i++){const d=1-(T*1.5+h2(i,61))%1,an=h2(i,62)*TAU,r=70+640*d*d,al=q01(t,6.02,6.25)*Math.min(1,(1-d)*5);c.save();c.globalAlpha*=al;leaf(c,BX(t)+Math.cos(an)*r,BY(t)+Math.sin(an)*r*.7,i+d*9,.4+3.4*d*d,(i%2?DPAPER:PAPER)[i%4],false);c.restore()}}
  c.restore();if(t<3.1&&t>1.6)O5.vol(c,T,.4,-200,-700,10,3);flash(c,.85*Math.exp(-Math.max(0,t-3.1)*7)*(t>=3.1?1:0));O5.vol(c,T,t>3.1?.9*bossed(t,3.1,.1,2)+.9*bossed(t,5.6,.3,.6):0,-420,-260,18,3.6);if(t<6.02)voidFront(c,T);
  /* ses dents se referment sur nous ; au fond, la lune descend */
  if(t>6.5){c.save();cadre(c,1.05,480+Math.sin(T*83)*5,270+Math.cos(T*71)*4,.03*Math.sin(t*9));GU.dedans(c,Math.pow(q0(t,6.5,7.04),1.9),T);c.restore();noir(c,q01(t,7.0,7.07))}}
/* dans le noir ; puis elle s'allume dans son ventre */
const COL=i=>10.3+i*.125;
const TETE={x:600,y:236,s:1.95};
function ventreL(c,t,T){const e=t-7.08,vb=q01(t,9.8,11),rr=q01(t,11.55,11.8)*(1-q01(t,12.7,13.3)),pl=q01(t,13.0,14.6);W_.moon=0;W_.adv=1;W_.dark=lp(.95,.22,q01(t,10.3,13.6));
  const Z=pis([[7.08,1.55],[8.3,1.42],[9.7,1.04],[10.35,1.3],[11.3,1.34],[11.55,1.06,'d'],[11.75,1.2,'d'],[12.7,1.14],[14.6,1]])(t),X=pis([[7.08,300],[8.3,310],[9.7,490],[10.35,600],[11.3,620],[11.55,490,'d'],[11.75,470],[14.6,480]])(t),Y=pis([[7.08,350],[8.3,345],[9.7,268],[10.35,236],[11.3,236],[11.55,262,'d'],[11.8,262],[14.6,270]])(t);
  const [sx,sy]=secoue(t,[[7.08,20,.6],[9.82,6,.5]]);O5.colle=i=>t>=COL(i)?ez(S1(t,COL(i),.15)):0;c.save();cadre(c,Z,X,Y,0);c.translate(sx+Math.sin(T*83)*7*rr,sy+Math.cos(T*71)*5*rr);
  voidBack(c,T);isle4(c,T);snow(c,T,.35*q01(t,8,9));
  const H0=HOV(),sc=lp(TETE.s,SC(),pl),S=Object.assign(nez(lp(392,H0.X-.45*SL*SC(),pl)+Math.sin(T*.7)*3,lp(214,H0.Y,pl)+Math.sin(T*.9)*5,.07*rr,sc),{jaw:.16+1.15*rr+.05*Math.sin(T*31)*rr,gash:.12+.76*vb,sc});
  const cor=q01(t,9.8,10.6);
  if(cor>0){const G=O5.ept(S,T,.5,0),L=[];for(let i=0;i<11;i++)L.push(-PI*.96+i*PI*.092+(i%2?.03:-.02));
    /* la lune passe entre ses côtes et projette ses rayons dans la nuit */
    rayons(c,G[0],G[1],L,T,760,.55*vb*(1-.75*pl),'214,238,246',.05);lueur(c,G[0],G[1],430*sc/1.9,.55*vb*(1-.7*pl),'196,230,244');
    eclaire(c,z=>O5.nu(z,S,T),{om:lp(1,.3,q01(t,9.9,12.4))*(1-pl)+O5.lumiere(S,T).om*pl,tr:[G[0],G[1],lp(40,430,vb)*lp(1,2,pl)],re:vb*.95,w:3,src:[700,-140],au:[S.X,S.Y],al:cor,rc:'#d6ecf4',ch:[LANT[0],LANT[1],lp(280,250,pl),.9*q01(t,11.5,12)*(1-pl*.6)]})}
  /* il se rafistole : les feuillets montent de la mer, s'étirent en bandes et claquent sur ses plaies, l'une après l'autre */
  if(t>10&&t<11.75)O5.BANDES.forEach((b,i)=>{const A=O5.ept(S,T,b[0]/SL,b[1]),B=O5.ept(S,T,b[2]/SL,b[3]),d=t-COL(i),u=S1(d,-.62,.62);if(u>0&&u<1){const v=u*u,x0=A[0]+(h2(i,81)-.5)*520,y0=470,x=lp(x0,A[0],v)+Math.sin(u*PI)*(i%2?90:-90),y=lp(y0,A[1],Math.pow(u,1.4)),r=(1-u)*7+i,l=lp(16,46,v);O5.bande(c,[x-Math.cos(r)*l*.5,y-Math.sin(r)*l*.5],[x+Math.cos(r)*l*.5,y+Math.sin(r)*l*.5],b[4]*1.7,1,i,T,true)}
    if(d>.1&&d<.55){const e=d-.1;for(let j=0;j<9;j++){const an=h2(i*9+j,83)*TAU,q=B[0]+Math.cos(an)*150*e*(1-e),w=B[1]+Math.sin(an)*110*e+160*e*e;chipsMini(c,q,w,j+e*9,3.4*(1-e/.45),1)}}});
  O5.colle=null;
  /* un œil, puis deux, puis tous : bien trop grands */
  {const N=BOSS_T.shark.eyes.concat(EYES3);const ap=N.map((_,i)=>lp(8.35,9.7,Math.pow(i/(N.length-1),.7)));let i=0;N.forEach(([u,dy,s0],i)=>{const o=ez(S1(t,ap[i],.16))*(.9+.1*Math.sin(T*2+i))*(t>9.72&&t<9.86?1-bossed(t,9.72,.05,.08):1);if(o<=0)return;const p=O5.ept(S,T,u,dy),r=s0*sc*.95*lp(1.75,1,cor),K=1;lueur(c,p[0],p[1],r*6,.42*o*(1-.5*pl),'176,226,240');c.save();c.translate(p[0],p[1]);c.rotate(-.5+i*.23+S.a);c.globalAlpha=1-pl*.999;c.fillStyle='#f0fbf7';c.beginPath();c.ellipse(0,0,r,r*.68*o,0,0,TAU);c.fill();c.fillStyle='#02060f';c.beginPath();c.ellipse(-r*.3,0,r*.17,r*.6*o,0,0,TAU);c.fill();c.restore()});if(pl>0)O5.yeux(c,S,T,pl*.6)}
  /* le cri : tout ce qui ne tient pas s'en va */
  if(rr>0){const m=O5.ept(S,T,.03,18);for(let i=0;i<70;i++){const u=(T*1.9+h2(i,71))%1,an=PI+(h2(i,72)-.5)*1.25,r=40+900*u;leaf(c,m[0]+Math.cos(an)*r,m[1]+40+Math.sin(an)*r*.8,i+u*8,.7+2.6*u,(i%2?DPAPER:PAPER)[i%4],false)}c.save();c.lineCap='round';for(let i=0;i<34;i++){const u=(T*2.6+h2(i,73))%1,an=PI+(h2(i,74)-.5)*1.1,r=60+760*u;c.strokeStyle='rgba(214,238,248,'+.5*rr*Math.sin(u*PI)+')';c.lineWidth=1.4+2.4*u;c.beginPath();c.moveTo(m[0]+Math.cos(an)*r,m[1]+40+Math.sin(an)*r*.8);c.lineTo(m[0]+Math.cos(an)*(r+90*u+20),m[1]+40+Math.sin(an)*(r+90*u+20)*.8);c.stroke()}c.restore()}
  const dx=-34*rr-0,fl=1-.55*rr*(.5+.5*Math.sin(T*37));veilleur(c,T,{pose:t<8.2||rr>.05?'block':'idle',dx,lamp:fl,glow:.7*fl,rot:-.06*rr});
  nuit(c,(1-q01(t,9.9,11.2))*.985,[[LANT[0]+dx,LANT[1]+40,205+9*Math.sin(T*8),.96]].concat(t>8.3?[[500,215,520,.62*q01(t,8.35,9.6)]]:[]),'#01040e');
  c.restore();O5.vol(c,T,.95*rr+.12*pl,-1300,60,20,3.6);voidFrontN(c,T,q01(t,10.3,12.5))}
const voidFrontN=(c,T,k)=>{if(k>.02){c.save();c.globalAlpha=k;voidFront(c,T);c.restore()}};
/* ================= sa mort ================= e : depuis le dernier contre ; mêmes poses, mêmes instants que dans le jeu ================= */
const FZ=pis([[0,1],[.06,1.16,'l'],[.9,1.06],[1.72,1.5],[1.8,1.5],[2.2,1.02,'d'],[2.8,1.0],[2.9,1.12,'l'],[3.5,1.1],[4.75,2.05],[5.5,2.12],[6.6,1.16],[7.6,1.0],[9.4,1]]),FCX=pis([[0,560],[.9,600],[1.72,700],[2.2,520],[2.84,540],[3.5,500],[4.75,404],[5.5,400],[6.6,520],[7.6,480]]),FCY=pis([[0,250],[.9,220],[1.72,190],[2.2,250],[2.84,280],[3.5,300],[4.75,352],[5.5,358],[6.6,260],[7.6,270]]);
const FMS=pis([[1.73,.27],[1.95,.62,'d'],[2.75,2.05],[3.7,2.0],[5.6,LM.s]]),FMK=pis([[1.78,0],[2.5,1]]);
function lunF(e){/* elle jaillit, énorme, puis remonte à sa place */if(e<1.73)return;W_.ms=FMS(e);const k=FMK(e),g=q01(e,3.7,5.6);W_.mx=lp(lp(W_.mx,690,k),LM.x,g);W_.my=lp(lp(W_.my,206,k),LM.y,g);W_.mr*=1-k}
const finL=(e,p)=>({om:.74*q01(e,.9,1.5)*(1-.62*q01(e,3.3,4.6)),re:lp(.2,1,q01(e,1.7,2)),w:3,src:[W_.mx,W_.my],au:[p[0],p[1]],col:'#030a22',rc:'#fbfcf0',ch:[LANT[0]+40,LANT[1]+110,330,.6*q01(e,3.9,4.7)*(1-q01(e,6.2,7))]});
/* la lune force sa peau : des lames de clarté par toutes les plaies */
function finAv(c,e,T,S,axe){if(e<3.6){lueur(c,W_.mx,W_.my,500,.42*bossed(e,1.76,.1,1.6),'226,242,246');rayons(c,W_.mx,W_.my,[.3,.9,1.5,2.2,2.8,3.5,4.1,4.8,5.5],T,820,.34*bossed(e,1.76,.12,1.4),'232,244,242',.045)}
  if(e>.95&&e<1.95){const k=q01(e,.95,1.72)*(1-q01(e,1.82,1.95));for(const [u,b] of [[.3,-1.9],[.44,-1.35],[.52,-1.7],[.58,-1.1],[.68,-1.55],[.5,1.5],[.6,1.9]]){const p=axe(S,u);rayons(c,p[0],p[1],[S.a+b,S.a+b+.16],T*3,260+420*k,.95*k,'240,250,246',.055)}}
  if(e>2.84){O5.onde(c,690,430,e-2.84,1.2);O5.gerbe(c,760,424,e-2.86,2.9,301,{n:190,h:150,d:1.7})}}
/* le ponton éclate sous lui ; ce qui retombe reste là */
const DEB=[];for(let i=0;i<22;i++)DEB.push({i,t0:i<9?2.66:2.84,y:438+13*h2(i,85)});DEB.sort((a,b)=>a.y-b.y);
function debris(c,e){if(e>2.66)for(const {i,t0,y:yy} of DEB){const d=e-t0;if(d<0)continue;const av=i%2?1:-1,v=.38+.42*h2(i,83),q=Math.min(1,d/v/1.7),hh=60+190*h2(i,84),x=(i<9?400+70*h2(i,81):410+300*h2(i,82))+(h2(i,86)-.5)*220*q,y=lp(436,yy,q)-hh*4*q*(1-q);if(q>=1&&x>PONT.bord(2)-20)continue;const w=(4+10*Math.pow(h2(i,87),1.6))*(.8+.5*(yy-438)/13);c.save();c.translate(x,y);if(q<1)c.rotate(i+q*8*(h2(i,88)-.5));bloc(c,0,0,w,w*(.5+.3*h2(i,89)),i,i+500,q<1);c.restore()}}
function finAp(c,e,T,S,axe){if(e>.95&&e<1.95){const k=q01(e,.95,1.72)*(1-q01(e,1.84,1.95)),p=axe(S,.55);c.save();c.globalCompositeOperation='lighter';lueur(c,p[0],p[1],60+170*k,.85*k,'210,236,246');for(const u of [.3,.36,.44,.66,.74]){const q=axe(S,u);lueur(c,q[0],q[1],20+46*k,.7*k,'226,244,248')}c.restore()}
  debris(c,e);
  if(e>2.66&&e<8){O5.gerbe(c,455,440,e-2.7,1.2,302,{n:100});O5.gerbe(c,600,446,e-2.86,1.6,303,{n:130})}
  /* les pages s'élèvent en colonne jusqu'à la lune : ce qu'il avait avalé lui est rendu */
  if(e>5.7&&e<9.6){const al=bossed(e,5.75,.8,1.9);const bx=lp(620,420,S1(e,5.75,2.2));rayons(c,W_.mx,W_.my,[Math.atan2(420-W_.my,bx-W_.mx)],T,470,.34*al,'236,246,240',.17);for(let i=0;i<330;i++){const t0=5.75+2*h2(i,91),d=(e-t0)/(1.3+.6*h2(i,92));if(d<0||d>1)continue;const u=Math.pow(d,1.5),x0=lp(640,360,S1(t0,5.75,2.1))+(h2(i,93)-.5)*90,R=(26+62*h2(i,94))*Math.sin(Math.min(1,d*2.2)*PI/2)*(1-u*.75),an=i*2.4+d*7,x=lp(x0,W_.mx,u)+Math.cos(an)*R,y=lp(424,W_.my,u)+Math.sin(an)*R*.35-20*Math.sin(d*PI);c.save();c.globalAlpha=Math.min(1,d*6)*(1-q01(d,.82,1));leaf(c,x,y,an,(1.5-.8*u)*(.7+.6*h2(i,95)),Math.sin(an)>0?PAPER[i%4]:DPAPER[i%4],i%2>0);c.restore()}lueur(c,W_.mx,W_.my,260,.3*al,'240,248,240')}}
const finFlash=(c,e)=>{flash(c,.9*Math.exp(-Math.max(0,e-1.77)*6)*(e>=1.77&&e<3?1:0));if(e<8.6)O5.vol(c,40+e,.9*bossed(e,1.77,.1,.9)+.8*bossed(e,2.84,.1,.9)+.45*bossed(e,5.9,.6,1.6),-420,e>5.6?-420:-160,16,3.6)};
/* le nom qu'il écrit : d : depuis P3T.fin.nom. Du bout du doigt, sur la page, la main avance avec le trait et reste à sa droite ; il se dessine SOUS la main */
const NOMT=(()=>{const L=[];for(let i=0;i<=80;i++){const u=i/80;L.push([lp(563,603,u),336.4-.37*(lp(563,603,u)-563)+Math.sin(u*34)*1.9*(1-.35*u)+Math.sin(u*13)*1.1-(i<6?5-i:0)*.5])}return L})();
const nomU=d=>S1(d,.6,2.2);
function mainNom(d){const u=nomU(d),p=NOMT[Math.round(u*80)],a=ez(S1(d,-.5,1)),z=ez(S1(d,2.95,.7));return[lp(604,p[0]+6,a)+7*z,lp(326,p[1]-5,a)-3*z-7*Math.sin(PI*S1(d,-.5,1))]}
function nom(c,d,T){const u=nomU(d);if(u<=0)return;const Q=NOMT.slice(0,Math.max(2,Math.ceil(u*80)+1)),p=Q[Q.length-1];lueur(c,p[0]-8,p[1],30,.4*(1-.5*S1(d,3,1.5)),'255,190,96');for(const [w,col] of [[2.4,'rgba(232,151,58,.42)'],[1.3,'#5b2d0c'],[.7,'#ffd27a']]){c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();Q.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}}
/* la salle garde le sillon que son aileron a ouvert à sa naissance */
let TS=null;function trace(c){TS=TS||PONT.dalles([[3,482],[4,345],[4,460]],[1,1.1,1.23,1.4,1.62,1.9,2.28].map(sy),540);PONT.trous(c,TS);for(const [x,y,w] of [[352,436,7],[442,438,5],[318,496,9],[352,503,13],[383,499,6],[446,505,8],[520,499,11],[545,504,6],[584,470,8]])bloc(c,x,y,w,w*.62,x,x)}
/* un morceau de l'aileron : le contour se déchire en dents jusque dans sa base ; il a une épaisseur, tranche claire en haut, sombre dessous, et une ombre quand il est posé. Cuit une fois par morceau */
const dents=(m,L,h)=>{const P=m.Pg.map(q=>[q[0]*L,Math.min(.045,q[1])*h]),o=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/8)),g=Math.atan2(b[1]-a[1],b[0]-a[0])+PI/2;for(let k=0;k<n;k++){const u=k/n,d=(k%2?1:-1)*(1.5+4*h2(i*9+k,777));o.push([lp(a[0],b[0],u)+Math.cos(g)*d,lp(a[1],b[1],u)+Math.sin(g)*d])}});return o};
const TK=2.2,IMS=[],TES=[],garde=I=>{IMS.push(I);return I};let PL=null;LB.mem.set('p3-morceaux',{uses:['p3','outro'],free(){for(const I of IMS.splice(0))Object.values(I).forEach(LB.mem.zero);for(const m of TES.splice(0))m.im=null;PL=null}});
const cuitT=(m,L,h)=>(LB.mem.use('p3-morceaux'),m.im)||(m.im=(()=>{const P=PP(dents(m,L,h)),mk=f=>LB.cacheLayer(180,220,x=>{x.translate(30,170);f(x)},{k:TK}),n=mk(x=>{x.clip(P);vane(x,L,h,{deep:40,eye:0})}),t=(col)=>mk(x=>{x.drawImage(n,-30,-170,180,220);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(-30,-170,180,220)});TES.push(m);return garde({n,o:t('#02060f'),c:t(K4.T('os',.5)),s:t(K4.T('encre',.16))})})());
function tesson(c,m,L,h,pose){const I=cuitT(m,L,h),M=c.getTransform(),z=c.canvas.width/960,A=c.globalAlpha,p=(im,dx,dy)=>{c.setTransform(new DOMMatrix([1,0,0,1,dx*z,dy*z]).multiply(M));c.drawImage(im,-30,-170,180,220)};if(pose){c.globalAlpha=A*.45;p(I.o,-7,6);c.globalAlpha=A}p(I.o,0,5);p(I.s,0,4.2);p(I.c,0,1.4);p(I.n,0,0);c.setTransform(M)}
/* la plume brisée, à terre : deux moitiés déchirées, couchées, avec leur épaisseur et leur ombre */
function plumeB(c,x,y,cut,b){LB.mem.use('p3-morceaux');PL=PL||[0,1].map(d=>{const T=[],mk=f=>LB.cacheLayer(200,170,z=>{z.translate(30,130);f(z)},{k:TK});for(let i=0;i<=16;i++)T.push([cut-x+(i%2?3.4:-3)+5*Math.sin(i*1.7),-128+i*11]);const n=mk(z=>{const P=new Path2D();P.moveTo(d?200:-60,-130);T.forEach(q=>P.lineTo(q[0],q[1]));P.lineTo(d?200:-60,60);P.closePath();z.clip(P);quill(z,0,0,.06,1,{eye:0})}),t=col=>mk(z=>{z.drawImage(n,-30,-130,200,170);z.globalCompositeOperation='source-in';z.fillStyle=col;z.fillRect(-30,-130,200,170)});return garde({n,o:t('#02060f'),s:t(K4.T('encre',.2)),c:t(K4.T('os',.5))})});
  PL.forEach((I,d)=>{const p=(im,dx,dy)=>{c.save();c.translate(x+dx+(d?10*b:0),y+dy+(d?4*b:0));c.scale(1,lp(1,.62,b));if(d){c.translate(cut-x,0);c.rotate(.3*b);c.translate(x-cut,0)}c.drawImage(im,-30,-130,200,170);c.restore()},A=c.globalAlpha;c.globalAlpha=A*.45*b;p(I.o,-9,7);c.globalAlpha=A;p(I.o,0,4.4);p(I.s,0,3.6);p(I.c,0,1.2);p(I.n,0,0)})}
return{plumeB,tesson,trace,debris,nom,mainNom,FZ,FCX,FCY,lunF,finL,finAv,finAp,finFlash,naissance,lune,REQ,veilleur,noir,trait,chipsMini,bossed,nez}})();
