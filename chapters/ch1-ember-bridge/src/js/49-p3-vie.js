/* ===== sa seconde vie (Clocher ; planche docs/planches/c1-spectacle.html, validée le 24 décembre) : la foudre l'éteint, silence, son cœur rebat, le feu remonte veine par veine, il se déploie devant la lune.
   Tout est une fonction du temps t ; la foudre tombe à VT.hit, l'état « heal » (40-p3-logic.js) commence là : t = VT.hit + R.boss.t. barre : la vie remonte avec le feu ; chrono : part comptée en Épreuve (s d'état) ===== */
const VT={hit:.45,eteint:1.05,genou:1.12,main:1.95,bat:[2.45,3.05,3.45,3.72,3.92,4.06],veine:3.08,oeil:4.2,eclat:4.72,cri:5.05,fin:6.75,barre:[3.05,4.7],chrono:3.4};
const VIE3=(()=>{const {X,ez,cl,lerp,choc,TAU,sin,cos,jaillit,rouleau,heurt,ailes}=DEF,{calque,vers,colle,cam,borne,eclair}=SCN,rn=k3rnd,B=BEL3.plan;
const D=DECK,CS=C3,T=VT;
const CORPS=piste([
 [T.hit,{hx:0,hy:34,b:.07,v:.12,a:.15,te:.55,ja:16,el:1,F:[-56,-35.5,0],P:[66,-25,0],kf:[0,0,0],kn:[50,-33,0],H:[-100,-176],ho:.6,hg:0,hs:-1,N:[-46,-182],no:.6,ng:0,pl:.1,pr:-.1,q:[130,-56,120,18,196,-30],feu:1.1,foy:1,ca:1,ra:1,rl:.6,yeux:1,clos:0,froid:0,sou:1,wL:-.3,wR:-.2,pL:0,pR:0}],
 [T.hit+.14,{hx:6,hy:20,b:.1,v:.16,a:.22,te:.74,ja:19,H:[-112,-238],ho:1,N:[78,-262],no:1,wL:-.62,wR:-.5,q:[150,-130,230,-120,250,-230]},'o'],
 [T.hit+.4,{hx:14,hy:26,b:.08,v:.12,a:.14,te:.5,ja:14,feu:.7,yeux:.8,ca:.7,ra:.4,rl:.1}],
 [T.genou-.24,{P:[66,-25,0],F:[-56,-35.5,0]}],[T.genou-.1,{F:[-76,-48,-.12]}],[T.genou-.02,{F:[-88,-35.5,0]},'i'],
 [T.genou,{hx:4,hy:62,b:-.1,v:-.08,a:-.08,te:.1,ja:9,P:[92,-44,-1.02],kn:[50,-33,1],H:[-138,-50],N:[128,-70],no:.4,pl:0,pr:0,wL:.1,wR:.1,feu:.32,foy:.45,ca:.3,ra:0,rl:0,yeux:.3},'i'],
 [T.genou+.12,{hy:68,b:-.14,v:-.17,a:-.24,te:-.26,ja:12,H:[-134,-24],N:[112,-40],pl:-.12,pr:.14,q:[130,-50,130,14,232,-12],wL:.34,wR:.3},'o'],
 [1.5,{hx:0,hy:67,b:-.14,v:-.16,a:-.2,te:-.12,ja:5,pl:0,pr:0,feu:.08,foy:.12,yeux:.05,ca:.12,froid:.5,sou:.6}],
 /* tout lâche : la tête tombe, la main lointaine se pose, les ailes s'affaissent */
 [1.62,{te:-.12,H:[-136,-24],ho:.4}],[1.95,{hx:-2,hy:72,b:-.17,v:-.2,a:-.27,te:-.34,ja:2,H:[-142,-13],ho:.35,N:[92,-26],no:.3,feu:0,foy:0,yeux:0,clos:1,ca:0,froid:.92,sou:0,wL:.62,wR:.56,pL:.42,pR:.4,q:[124,-40,150,10,244,-6]},'i'],
 [2.06,{te:-.27,ja:4},'o'],[2.2,{te:-.34,ja:2}],
 /* chaque battement le soulève un peu plus */
 [T.bat[0],{hy:72,b:-.17,v:-.2,a:-.27,te:-.34}],[T.bat[0]+.09,{hy:69.5,v:-.17,a:-.22,te:-.3},'o'],[T.bat[1]-.05,{hy:72,b:-.17,v:-.2,a:-.27,te:-.34,ja:2}],
 [T.bat[1]+.09,{hy:67,v:-.14,a:-.17,te:-.26,ja:1,foy:.35},'o'],[T.bat[2]-.03,{hy:69,v:-.17,a:-.2,te:-.29}],[T.bat[2]+.08,{hy:64,b:-.14,v:-.11,a:-.12,te:-.22,foy:.6,ho:.7},'o'],[T.bat[3]+.07,{hy:62,b:-.12,v:-.1,a:-.11,te:-.2,ho:.2,H:[-142,-15]},'o'],[T.bat[4]+.06,{hy:60,a:-.09,te:-.18,foy:.9}],
 [T.oeil,{froid:.5,clos:1,yeux:0,te:-.16}],[T.oeil+.09,{clos:0,yeux:1,te:-.13},'o'],[T.oeil+.4,{yeux:1,te:-.1,froid:.12,ja:1}],
 /* il se ramasse, puis tout part */
 [T.oeil+.1,{hx:-2,hy:60,b:-.12,v:-.1,a:-.1,wL:.5,wR:.46,pL:.5,pR:.5,N:[80,-40]}],[T.eclat-.06,{hx:-4,hy:74,b:-.16,v:-.2,a:-.26,te:-.3,ja:0,H:[-120,-60],N:[40,-70],no:0,ho:0,wL:.72,wR:.66,pL:.8,pR:.8,feu:.2,ca:.4,ra:.3,pl:-.1,pr:.1}],
 [T.eclat,{P:[92,-44,-1.02],kn:[50,-33,1]}],[T.eclat+.09,{P:[82,-46,-.4],kn:[50,-33,.3]}],[T.eclat+.17,{P:[88,-25,0],kn:[70,-60,0]},'i'],
 [T.eclat+.17,{hx:-6,hy:14,b:.05,v:.1,a:.16,te:.36,ja:12,H:[-196,-196],N:[204,-214],no:1,ho:1,wL:.34,wR:-.42,pL:-.05,pR:-.05,pl:.36,pr:-.34,feu:1.5,foy:1.2,ca:1,ra:1,rl:.9,froid:0,q:[156,-110,214,-130,262,-226]},'o'],
 [T.cri,{hx:4,hy:12,b:.06,v:.1,a:.16,te:.14,ja:8,wL:.5,wR:-.1,H:[-184,-176],N:[190,-190]}],
 [T.cri+.12,{hx:-14,hy:26,b:-.08,v:-.08,a:-.1,te:.36,ja:20,H:[-198,-168],N:[198,-190],feu:1.8,ra:1,rl:1,wL:-.2,wR:-.28},'o'],
 [T.cri+.42,{te:.44,hx:-15,hy:28,b:-.1,wL:-.02,wR:-.1}],[T.cri+.72,{te:.34,ja:18,wL:-.14,wR:-.2,H:[-188,-160],N:[186,-172],feu:1.5,rl:.8}],
 /* les ailes rongées par le feu retombent ; il reprend sa garde */
 [T.cri+1.1,{te:.1,ja:6,hx:-6,hy:14,b:-.04,v:-.04,a:-.05,wL:.1,wR:.1,pL:.2,pR:.2,ra:.6,rl:.3}],[T.fin-.42,{F:[-88,-35.5,0]}],[T.fin-.3,{F:[-72,-50,-.1]}],[T.fin-.18,{F:[-56,-35.5,0]},'i'],[T.fin-.3,{P:[88,-25,0]}],[T.fin-.16,{P:[76,-34,.05]}],[T.fin-.04,{P:[66,-25,0]},'i'],
 [T.fin,{hx:0,hy:2,b:0,v:-.01,a:-.01,te:0,ja:0,H:[-133,-114],ho:.42,N:[118,-99],no:.36,pl:0,pr:0,feu:1.05,foy:.85,ca:1,ra:.35,rl:0,yeux:.3,wL:.62,wR:.5,pL:.42,pR:.42,q:[125,-56,104,18,196,-26]}]]);
const pose=t=>{const p=CORPS(t);p.t=t;p.enclume=1;p.brise=0;p.dosM=1;p.nAv=1;if(t>T.genou+.2&&t<T.eclat){p.sou=cl((t-3.1)/.9)}if(t>T.eclat-.35&&t<T.eclat){const k=(t-T.eclat+.35)/.35*2.4;p.hx+=sin(t*97)*k;p.te+=sin(t*83)*.012*k}if(t>T.cri+.1&&t<T.cri+.9)p.te+=sin(t*47)*.014;return p};
const X3=()=>R.bx+C3X,Wd=q=>[X3()+q[0]*CS,D+q[1]*CS];
/* trajets des veines : du cœur vers chaque bout du corps */
function veines(o,p){const h=o.coeur,sc=o.A(-10,-232),ha=o.B(0,-112),el=(a,b,k)=>[(a[0]+b[0])/2+k,(a[1]+b[1])/2-6];return[[h,sc,o.T(-45,-215),o.tete,o.T(-20,-300)],[h,o.A(-70,-226),el(o.far,p.H,-26),p.H],[h,sc,o.A(70,-226),el(o.near,p.N,30),p.N],[h,o.A(20,-140),ha,o.genN,p.P],[h,o.A(-20,-140),ha,o.genF,p.F]]}
const long=L=>{let s=0;const A=[0];for(let i=1;i<L.length;i++)A.push(s+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));return A};
const point=(L,A,d)=>{let i=1;while(i<L.length-1&&A[i]<d)i++;const u=cl((d-A[i-1])/(A[i]-A[i-1]||1));return[lerp(L[i-1][0],L[i][0],u),lerp(L[i-1][1],L[i][1],u)]};
/* avancée du feu, par à-coups : chaque battement le pousse */
const monte=t=>{let k=0;const P=[0,.16,.34,.56,.78,1];T.bat.forEach((b,i)=>{if(i)k+=(P[i]-P[i-1])*ez((t-b)/(i<3?.3:.2))});return k};
const CAM=piste([[0,{z:1,x:480,y:270,m:1,o:0}],[T.hit+.2,{z:1.02,x:484,y:268}],[T.genou+.1,{z:1.14,x:560,y:290}],[1.7,{z:1.24,x:590,y:300}],[T.bat[0]-.1,{z:2.3,x:656,y:262}],[T.bat[1],{z:2.6,x:652,y:256}],[T.bat[2],{z:2.5,x:640,y:240,o:0}],[T.oeil-.04,{z:3.5,o:1}],[T.eclat-.1,{z:3.9,x:640,y:240,o:1,m:1}],[T.eclat+.1,{z:1.24,x:590,y:226,m:1.5,o:0},'o'],[T.cri,{z:1.2,x:584,y:226}],[T.cri+.8,{z:1.27,x:584,y:222,m:1.56}],[T.fin,{z:1,x:480,y:270,m:1}]]);
/* o : la caméra se cale sur son œil, où qu'il soit */
const vise=(k,o)=>{const e=Wd(o.T(-46,-236)),z=k.z,x=lerp(k.x,e[0],k.o),y=lerp(k.y,e[1],k.o);return{...borne(z,x,y),m:reduce?1:k.m}};
const SEC=[[T.hit,18,.45],[T.genou,12,.3],[1.96,3,.2],[T.bat[0],2,.18],[T.bat[1],3,.18],[T.bat[2],4,.18],[T.bat[3],4,.16],[T.bat[4],5,.16],[T.eclat+.02,20,.5],[T.cri+.05,11,.8]];
/* le Clocher, la lune rapprochée (m) comme au téléobjectif */
function fond(c,tm,m){const L=B.L,Q=B.K.recul;c.save();c.translate(700,175);c.scale(m,m);c.translate(-700,-175);B.pose(c,L.ciel);B.sky(c,tm);c.restore();B.pose(c,L.loin);B.mer(c,tm);c.save();c.translate(Q.o[0]+Q.dx,Q.o[1]);c.scale(Q.s,Q.s);c.translate(-Q.o[0],-Q.o[1]);B.pose(c,L.beff);B.vieBeff(c,tm);c.restore();BEL3.pieces.cloche(c,bellAng(),Q.s,L.clo);B.pose(c,L.sol);const b=R.boss,x=R.bx;R.boss=null;R.bx=4000;B.lum(c,tm);R.boss=b;R.bx=x;B.front(c,tm)}
/* la neige se pose sur lui pendant le silence, puis part d'un coup */
function neigeSur(c,o,t){const k=ez((t-1.7)/1.4)*(1-cl((t-T.eclat)/.05));if(k<=.01)return;const cap=(p,w,h,a)=>{c.save();c.translate(p[0],p[1]);c.rotate(a);c.fillStyle='#8f93c6';c.beginPath();c.moveTo(-w,2);c.quadraticCurveTo(-w*.6,-h*.7*k,-w*.1,-h*k);c.quadraticCurveTo(w*.6,-h*.9*k,w,1.5);c.quadraticCurveTo(w*.3,4,-w,2);c.fill();c.fillStyle='#e8e9fd';c.beginPath();c.moveTo(-w*.8,0);c.quadraticCurveTo(-w*.4,-h*.9*k,w*.1,-h*k);c.quadraticCurveTo(w*.7,-h*.8*k,w*.96,0);c.quadraticCurveTo(w*.2,-h*.25*k,-w*.8,0);c.fill();c.restore()};
 cap(o.A(-86,-262),30,9,o.ang-.1);cap(o.A(92,-262),32,10,o.ang+.12);cap(o.A(20,-262),22,6,o.ang)}
const GEST=piste([[0,{hx:28,hy:-126,sa:-1.6,le:0,gl:1,ca:.2,ve:1,ro:0,x:0}],[T.hit+.5,{hx:28,hy:-94,sa:-1.5,ca:.9,ve:2.2,gl:.8}],[1.8,{hx:28,hy:-88,sa:-1.35,le:.08,gl:.6,ca:.2,ve:1}],[T.eclat-.05,{hx:28,hy:-88,sa:-1.35,le:.1}],[T.eclat+.16,{hx:18,hy:-86,sa:-1.75,le:.24,ca:1.6,ve:5.4,x:-14,gl:1},'o'],[T.cri+.9,{hx:20,hy:-88,sa:-1.65,le:.2,ca:1.3,ve:4.6,x:-18}],[T.fin,{hx:LB.WATCHER_REST.hand[0],hy:LB.WATCHER_REST.hand[1],sa:LB.WATCHER_REST.sa,le:0,ca:.2,ve:1,x:0}]]);
function heros(c,t){const g=GEST(t),x=PX+g.x;c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(x,D+3,32,5,0,0,TAU);c.fill();LB.drawWatcher(c,x,D,'idle',t,{sy:1,rot:0,glow:g.gl,breath:true,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:0,vent:g.ve}})}
const eteint=(c,p,k)=>{if(k<=.01)return corps(c,p);const x=calque('a',c),y=calque('b',c,false);const g=corps(x,p);y.drawImage(x.canvas,0,0);y.globalCompositeOperation='multiply';y.fillStyle='#6a66a4';y.fillRect(0,0,y.canvas.width,y.canvas.height);y.globalCompositeOperation='destination-in';y.drawImage(x.canvas,0,0);colle(c,x);colle(c,y,k);return g};
const corps=(x,p)=>{x.save();x.translate(X3(),D);x.scale(CS,CS);const g=COLOSSE.vif(x,p);x.restore();return g};
function scene(c,t){const p=pose(t),o=COLOSSE.os(p),k=vise(CAM(t),o),tm=reduce?0:R.time;c.save();cam(c,k,SEC,t);
 const co=Wd(o.coeur),nuit=.5*ez((t-1.2)/.8)*(1-ez((t-T.bat[3])/.8)),bt=T.bat.reduce((s,b,i)=>Math.max(s,choc(t,b,.34,.05)*(i<2?.8:1)),0);
 fond(c,tm,k.m);if(nuit>0){c.fillStyle='rgba(10,7,34,'+nuit+')';c.fillRect(-300,-200,1560,900)}
 /* tuiles de neige du toit et onde sur les dalles */
 const ue=t-T.eclat-.04;if(ue>0){const e=1-Math.pow(1-cl(ue/.7),2.4),a=1-cl(ue/.9);if(a>0){c.save();c.beginPath();c.rect(-300,364,1600,110);c.clip();c.translate(X3(),D);c.scale(1,.17);const g=c.createRadialGradient(0,0,Math.max(1,560*e-120),0,0,560*e+20);g.addColorStop(0,'rgba(255,160,70,0)');g.addColorStop(.7,'rgba(255,170,80,'+.75*a+')');g.addColorStop(.9,'rgba(255,236,190,'+.8*a+')');g.addColorStop(1,'rgba(255,236,190,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,560*e+20,0,TAU);c.fill();c.restore()}}
 {const om=(x,rx,a,ry)=>{c.fillStyle='rgba(8,5,26,'+a+')';c.beginPath();c.ellipse(x,D+4,rx,ry,0,0,TAU);c.fill()};om(X3()+p.hx,150,.4,14);[p.F,p.P].forEach(q=>om(Wd(q)[0]-8,52,.45*cl(1-(-q[1]-46)/60),6));[p.H,p.N].forEach(q=>om(Wd(q)[0],28,.5*Math.pow(cl(1+q[1]/90),2),5))}
 /* contre-jour : la lune déborde derrière lui, puis son propre feu */
 const feu=ez((t-T.eclat)/.12)*(1-.7*ez((t-T.cri-.9)/.8));if(feu>0)colGlow(c,X3(),D-210,330,'255,130,50',.5*feu);
 p.dos=ailes(CORPS,t,{x:34,y:-238,k:t>T.eclat-.1?lerp(.7,1.12,ez((t-T.eclat)/.16)*(1-ez((t-T.cri-.9)/.7))):.67,ronge:t>T.cri+.6?1:0});
 const mt=monte(t);let g;
 if(mt<=0||t>=T.eclat)g=eteint(c,p,t<T.eclat?p.froid||0:0);
 else{/* le corps froid, puis le même corps en feu, là où les veines sont déjà passées */
  g=eteint(c,{...p,feu:0,foy:0,ca:0,ra:0,rl:0,froid:p.froid*.6},1);const q={...p,froid:0,feu:p.feu+.6*cl((mt-.6)/.3),foy:1,ca:1,ra:1,rl:1,dos:null},x=calque('a',c),y=calque('b',c);corps(x,q);
  y.translate(X3(),D);y.scale(CS,CS);const V=veines(o,p),bouts=[];V.forEach((L,i)=>{const A=long(L),d=A[A.length-1]*cl(mt*1.12);for(let s=0;s<=d;s+=9){const q=point(L,A,s),r=(17+14*cl((d-s)/90))*(1+.28*sin(s*.37+i*2))*(i?1:1.25),gr=y.createRadialGradient(q[0],q[1],r*.25,q[0],q[1],r);gr.addColorStop(0,'rgba(0,0,0,.95)');gr.addColorStop(.6,'rgba(0,0,0,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');y.fillStyle=gr;y.beginPath();y.arc(q[0],q[1],r,0,TAU);y.fill()}if(d<A[A.length-1])bouts.push(point(L,A,d))});
  x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';x.drawImage(y.canvas,0,0);x.restore();colle(c,x);
  bouts.forEach((b,i)=>{const w=Wd(b);colGlow(c,w[0],w[1],30+16*bt,'255,170,80',.75);colGlow(c,w[0],w[1],9+5*bt,'255,244,206',.95)})}
 neigeSurW(c,o,t);
 /* le cœur */
 const kc=t<T.eclat?Math.max(bt,.35*ez((t-T.bat[1])/.6)):0;if(kc>0){colGlow(c,co[0],co[1],(26+74*kc),'255,140,60',.85*kc);colGlow(c,co[0],co[1],8+18*kc,'255,236,190',.95);T.bat.forEach((b,i)=>{const u=(t-b)/.55;if(u>0&&u<1){const r=20+130*Math.sqrt(u),g=c.createRadialGradient(co[0],co[1],r*.45,co[0],co[1],r);g.addColorStop(0,'rgba(255,170,90,0)');g.addColorStop(.75,'rgba(255,170,90,'+.2*(1-u)+')');g.addColorStop(1,'rgba(255,190,120,0)');c.fillStyle=g;c.beginPath();c.arc(co[0],co[1],r,0,TAU);c.fill()}})}
 /* son souffle éteint : un filet de fumée, puis la première haleine chaude */
 {const te=Wd(g.gueule);if(t>1.2&&t<3)for(let i=0;i<4;i++)k3fumee(c,...Wd(g.A([-60,70,0,-20][i],[-262,-262,-250,-190][i])),t-1.2-i*.12,3,61+i);if(t>T.oeil-.05&&t<T.eclat)for(let i=0;i<7;i++){const u=((t-T.oeil)*1.9+i/7)%1;if((t-T.oeil)<u/1.9)continue;c.fillStyle=i%2?'rgba(120,104,150,'+.4*(1-u)+')':'rgba(255,170,90,'+.35*(1-u)+')';c.beginPath();c.arc(te[0]-10-u*46,te[1]-4+sin(i*2+u*3)*5-u*6,2+9*u,0,TAU);c.fill()}}
 if(t<T.hit+2){const h=t-T.hit,tt=Wd(g.tete);k3ondesCloche(c,h+R_CN.bolt.hit-R_CN.bolt.ring,tt,1.35);k3solFendu(c,X3(),h,1-ez((h-1.1)/.9));k3foudre(c,h,tt);k3foudre(c,h-.2,co);k3arcs(c,[tt,co,Wd(g.A(-60,-120)),Wd(g.A(70,-215)),Wd(g.A(-70,-215)),Wd(g.B(0,-100))],h>0?1-ez((h-.4)/.5):0,t);if(h>0)k3eclats(c,co[0],co[1],h,30,['#cfd8ff','#6a3050','#2c1534','#ff9a35'],420,71,D+5)}
 heurt(c,D,X3()+50*CS,t-T.genou,1.15,95);heurt(c,D,X3()-88*CS,t-T.genou+.02,.8,96);
 heros(c,t);BEL3.fanal(c);
 /* il éclate : le feu sort de chaque plaie, la neige du sommet est soufflée */
 if(ue>-.05&&ue<2.2){[[[-84,-250],-.8],[[84,-250],.8],[[56,-170],1.1]].forEach(([q,a],i)=>jaillit(c,Wd(g.A(...q)),a,ue-i*.02,150,22,200+i,t,D+6));rouleau(c,D,X3(),ue,2.1,410,0,1.4,['#6b6699','#c9c6ea']);k3eclats(c,X3(),D-160,ue,46,['#e8e9fd','#c9cdf2','#ffb45a','#6a3050'],620,77,D+5);
  const q=rn(55);for(let i=0;i<90;i++){const a=-Math.PI*(.02+.96*q()),v=380+q()*620,u=(ue-q()*.05)/(.5+.5*q()),z=1.4+q()*3;if(u<=0||u>=1)continue;const d=v*(1-Math.pow(1-u,2))*.7,x=X3()+cos(a)*d*1.25,y=D-120+sin(a)*d*.6+u*u*70;c.save();c.translate(x,y);c.rotate(Math.atan2(sin(a)*.6,cos(a)));c.fillStyle=i%5?'rgba(236,238,255,'+(1-u)*.9+')':'rgba(255,176,90,'+(1-u)+')';c.beginPath();c.ellipse(0,0,z*(2.6-1.8*u),z*.6,0,0,TAU);c.fill();c.restore()}
  const u2=ue;for(let i=0;i<46;i++){const x=250+q()*300,d=.06+q()*.35,w=u2-d,z=2+q()*4;if(w<0||w>1.3)continue;const y=88+Math.abs(x-398)*.35+210*w*w*1.5+20*w;if(y>D+4)continue;c.fillStyle=i%3?'rgba(232,233,253,.92)':'#9a9fd0';c.beginPath();c.ellipse(x-70*w,y,z*1.4,z,w*3+i,0,TAU);c.fill()}}
 if(t>T.cri+.08){const gu=Wd(g.gueule),u=t-T.cri-.08,m=ez(u/.1)*(1-ez((u-.7)/.35));colGlow(c,gu[0],gu[1],120*m,'255,160,70',.5*m);c.save();c.globalAlpha=.55;for(let i=0;i<2;i++)X.onde(c,gu[0]-8,gu[1],14+(u-i*.16)*520,14+(u-i*.16)*400,(u-i*.16)/.75,13,['#ff9a35','#ffe9a8'],.4+i);c.restore();const q=rn(41);for(let i=0;i<46;i++){const t0=q()*.7,w=q(),e=q(),v=(u-t0)/(.45+.3*w);if(v<=0||v>=1)continue;const an=Math.PI+(e-.42)*1.2,d=v*(330+260*w),x=gu[0]+cos(an)*d,y=gu[1]-sin(an)*d*.55+v*v*50,l=(16+30*w)*(1-v);c.fillStyle=i%3?'rgba(222,216,246,'+.7*(1-v)+')':'rgba(255,170,80,'+(1-v)+')';c.save();c.translate(x,y);c.rotate(Math.atan2(-sin(an)*.55,cos(an)));c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-2,l*.4,0);c.quadraticCurveTo(0,2,-l,0);c.fill();c.restore()}}
 /* braises qui montent avec lui */
 if(t>T.bat[2]){const q=rn(33),k=cl((t-T.bat[2])/.8);for(let i=0;i<36;i++){const f=.5+q(),u=((t*f*.55)+q())%1,x=X3()-150+q()*300,z=1+q()*1.8;c.fillStyle='rgba(255,'+(150+i*2)+',70,'+k*sin(Math.PI*u)*.9+')';c.beginPath();c.arc(x+sin(t*2+i)*9,D-u*330,z,0,TAU);c.fill()}}
 c.restore();
 /* neige : elle tombe droit pendant le silence, plus près de nous */
 BEL3.neige(c,tm);BEL3.vig(c);
 if(nuit>0){const g=c.createRadialGradient(480,270,150,480,270,560);g.addColorStop(0,'rgba(5,3,20,0)');g.addColorStop(1,'rgba(5,3,20,'+1.5*nuit+')');c.fillStyle=g;c.fillRect(0,0,W,H)}
 const f=t>T.hit&&t<T.hit+.07?.3:0;if(f)eclair(c,'#e4eaff',f);{const u=t-T.eclat-.02;if(u>0&&u<.12)eclair(c,'#ffd9a0',.42*(1-u/.12))}}
const neigeSurW=(c,o,t)=>{c.save();c.translate(X3(),D);c.scale(CS,CS);neigeSur(c,o,t);c.restore()};
return{render(c,t){c.setTransform(dpr,0,0,dpr,0,0);c.save();scene(c,t);c.restore();RACCORD.pose(c,t-T.hit)}}})();
/* ce qu'on entend pendant sa seconde vie */
const VIE_SON=[[VT.genou,()=>{snd('impact-lourd-c1',.9,{rate:.7});boom(.7,.14)}],[VT.main,()=>snd('coup-sourd',.5,{rate:.7})],...VT.bat.map((t,i)=>[t,()=>snd('coup-sourd',.75+.08*i,{rate:.6+.03*i})]),[VT.veine,()=>snd('feu-preparation',.6)],
 [VT.oeil,()=>snd('tintement-c1',.45,{rate:.8})],[VT.eclat,()=>{boom(1.2,.2);snd('feu-jet',1,{rate:.8});snd('ailes',1,{rate:.7})}],[VT.cri,()=>{roar(true);boom(.8,.14)}],[VT.fin-.18,()=>footfall(true)],[VT.fin-.04,()=>footfall(true)]];
