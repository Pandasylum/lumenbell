/* ===== les contres de rage et d'ultime du pont (planche docs/planches/contres-finaux-suite.html, validée le 25 décembre 2026) ; ceux de la Fonderie : 39-contre-fonte.js, ceux du Clocher : 49-contres-clocher.js.
   RIP : le contre en cours, pour les trois phases. S.rip = {k : son nom, u : secondes depuis son départ} vit dans le combat (G, R) ; à la Fonderie, c'est la riposte du jeu (Q.cn) ; u avance même pendant un arrêt sur image. Tout se dessine d'après u, sans mémoire.
   Une scène (RIP.scenes[k]) : E l'esprit (LB.esprit), C les chocs où le Veilleur cède, ou guide {E, C, geste, part} ; corps(R, u) la pose du Colosse ; cam, sous, sur : les plans.
   bras : rage 1, un pan du parapet sous le menton · levier : rage 2 (Difficile), la dalle qui bascule · geant : l'ultime, deux coups avant la chute du pont (29-p1-fin.js).
   Ce qui est cassé reste : brèche dans le calque du pont (MARQUES), trou, dalle et blocs (RIP.fond, RIP.devant) jusqu'à ce que le pont cède. ===== */
/* choc : le coup, le dégât · mur : la crosse arrache le parapet · bascule : la dalle part · pose : le Colosse a repris sa garde, il peut attaquer · fin : plus rien ne bouge (s depuis le départ du contre)
   geant : leve la lanterne, forme et part l'esprit, coups, chute sur le pont, fin de la pose */
const RIP_T={bras:{mur:.84,choc:1.05,pose:3.3,fin:4.4},levier:{bascule:.98,choc:1.74,pose:3.9,fin:4.4},geant:{leve:.3,forme:[.32,.98],coups:[1.3,1.97],chute:2.03,part:[2.75,3.55],fin:3.9}};
const RIP=(()=>{const T=RIP_T,G_=LB.grands,ESP=LB.esprit,{cl,sm,eo,lp,w,HZ,TAU}=G_,CX=BX-44,Y=DECK;
const TON=['#241430','#4a3050','#6d4a62','#8d6472','#b98c88'];
const poly=(c,P,col)=>{c.fillStyle=col;c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.fill()};
const trait=(c,P,l,col)=>{c.strokeStyle=col;c.lineWidth=l;c.lineCap=c.lineJoin='round';c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.stroke()};
/* un bloc taillé du pont : la pierre commune (LB.pierre.bloc) ; or : la lumière de l'esprit tient à son arête du dessous */
function bloc(c,x,y,l,h,r,sd,or){LB.pierre.bloc(c,sd,x,y,r,l,h,FXN.PT.pont);if(or>.02){c.save();c.translate(x,y);c.rotate(r);c.globalAlpha*=Math.min(1,or);const F=[[-l/2+2,h/2-1],[l/2-2,h/2-1]];trait(c,F,4.6,'#e2832a');trait(c,F,2,'#fff1c0');c.restore()}}
/* ce qui est tombé sur le tablier : la pierre du pont, dans l'ombre de ses dalles, son ombre serrée au contact et des miettes à son pied. (x, y) : le dessous du bloc */
const SOL_={pal:['#1d1029','#4f3650','#8b6272'],lis:'255,204,174',nuit:'8,3,18'},pose=(c,x,y,l,h,r,sd)=>{c.save();c.translate(x+l*.1,y-1);c.scale(1,.2);const R=l*.86,G=c.createRadialGradient(0,0,l*.2,0,0,R);G.addColorStop(0,'rgba(8,3,18,.86)');G.addColorStop(.55,'rgba(8,3,18,.62)');G.addColorStop(1,'rgba(8,3,18,0)');c.fillStyle=G;c.fillRect(-R,-R,2*R,2*R);c.restore();
  const L=Math.max(12,Math.round(l/6)*6),E=Math.max(6,Math.round(h/4)*4),b=((E+L*.5+12)*.46-6)*h/E;LB.pierre.bloc(c,sd,x,y-b,r,l,h,SOL_);const q=LB.da.rn(sd*31+7);for(let i=0;i<3+l*.07;i++)LB.pierre.gravat(c,q,x+(q()-.5)*l*1.7,y+1+4*q(),l*(.03+.05*q()),SOL_)},
 gravat=(c,x,y,s,sd)=>pose(c,x,y+2*s,20*s,11*s,(HZ(sd,3)-.5)*.2,sd);
/* un morceau de lui : la roche brute de son corps, dans ses rouges */const ROC={...FXN.PT.feu,brut:1},roc=(c,x,y,z,r,i)=>{const g=HZ(i,91),k=z*(.45+1.5*g*g*g+(i%7?0:.5));LB.pierre.bloc(c,i,x,y,r,k*(1.7+1.5*HZ(i,92)),k*(1.1+.9*HZ(i,93)),ROC)};
/* les étincelles que le coup arrache : des gouttes de feu communes, tête ronde et queue dans leur course ; u depuis le coup, n nombre, v vitesse, an sens, ou ouverture */
const etinc=(c,p,u,n,v,sd,an,ou)=>{if(u<0||u>1.1)return;for(let i=0;i<n;i++){const t=u/(.5+.6*HZ(i,sd));if(t>=1)continue;const a=an+(HZ(i,sd+1)-.5)*ou,s=v*(.4+.8*HZ(i,sd+2)),q=u*(1-.25*u),vx=Math.cos(a)*s*(1-.5*u),vy=Math.sin(a)*s*(1-.5*u)+1240*u;LB.matiere.flammeche(c,p[0]+Math.cos(a)*s*q,p[1]+Math.sin(a)*s*q+620*u*u,Math.atan2(vy,vx),(6+11*HZ(i,sd+3)*HZ(i,sd+4))*(1-t*t),i,u)}};
const eclat=(c,x,y,z,r,i)=>LB.pierre.vole(c,i,x,y,r,z*1.15,FXN.PT.pont);
/* une dalle partie laisse voir son lit de moellons, plus bas, dans l'ombre du bord du fond : jamais un aplat noir. L : son contour, dont chaque côté s'ébrèche */
const lit_=(c,L,sd)=>{const u=LB.da.rn(sd),O={pal:['#170b20','#3d2742','#70506a'],lis:'255,204,174',nuit:'8,3,18'},X=L.map(p=>p[0]),V=L.map(p=>p[1]),x0=Math.min(...X)-4,x1=Math.max(...X)+4,y0=Math.min(...V),y1=Math.max(...V);c.save();c.beginPath();
  L.forEach((a,i)=>{const b=L[(i+1)%L.length],N=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/9));for(let j=0;j<N;j++){const w=j/N;c.lineTo(a[0]+(b[0]-a[0])*w+(u()-.5)*3,a[1]+(b[1]-a[1])*w+(u()-.5)*(j?4:1))}});c.closePath();c.clip();c.fillStyle='#24132c';c.fillRect(x0,y0-4,x1-x0,y1-y0+8);
  for(let y=y0+3;y<y1+5;y+=4.5)for(let x=x0+4*u();x<x1;x+=6+6*u())LB.pierre.gravat(c,u,x,y+2*u(),3.4+3.2*u(),O);
  const G=c.createLinearGradient(0,y0,0,y1);G.addColorStop(0,'rgba(10,3,18,.9)');G.addColorStop(.35,'rgba(10,3,18,.48)');G.addColorStop(1,'rgba(10,3,18,.1)');c.fillStyle=G;c.fillRect(x0,y0-4,x1-x0,y1-y0+8);c.restore()};
/* un bloc qui retombe, rebondit de rien et reste ; f : secondes depuis sa chute ; trou(x, i) : de combien il descend quand le pont cède */
const tombe=(c,i,x0,y0,vx,vy,S,l,h,r0,f,trou)=>{const T_=(-vy+Math.sqrt(vy*vy+4*620*(S-y0)))/1240,t=Math.min(f,T_),r=Math.max(0,f-T_),X=x0+vx*t+vx*.12*(1-Math.exp(-r*6)),d=trou?trou(X,i):0,Z=y0+vy*t+620*t*t-12*Math.abs(Math.sin(r*11))*Math.exp(-r*7)+d;if(d>260)return;if(f>T_+.4&&!d)return pose(c,X,S+6,l,h,r0*.6,i+40);LB.pierre.bloc(c,i+40,X,Z-h*.42,f>T_?r0*.6+d*.008:t*(i%2?7:-6),l,h,SOL_)};
/* poussière de pierre, mauve comme la nuit du pont */
const poudre=(c,x,y,u,k,sd)=>{if(u<0||u>1.5)return;const A=c.globalAlpha,q=u/1.5,e=eo(q*1.3);for(let i=0;i<10;i++){const a=-Math.PI*(.02+.96*HZ(i,sd)),d=(26+120*HZ(i,sd+1))*k*e,R=(20+34*HZ(i,sd+2))*k*(.45+.9*e);c.globalAlpha=A*.62*(1-sm(q))*Math.min(1,u*22);c.drawImage(G_.bouffee(['#4b3450','#87667f','#c9a6a8'],i%4),x+Math.cos(a)*d-R,y+Math.sin(a)*d*.5-R,2*R,2*R)}c.globalAlpha=A};
/* le parapet du premier plan passe devant l'esprit : rien de lui ne descend sous l'arête y */
const sousBord=(c,y,f)=>{c.save();c.beginPath();c.rect(-400,-900,1800,900+y);c.clip();f();c.restore()};
const P_=()=>({...BRD.outils,XL:LB.ailes.XL,XR:LB.ailes.XR});
/* secousse d'un choc ; rien en mouvement réduit ou si le réglage la coupe */
const secoue=(u,L)=>reduce||!LB.access.get('shake')?0:G_.sec(u,L,1);
/* le pont a cédé depuis q secondes : ce qui est au-dessus du trou descend */
const sousLui=q=>q<=0?null:(x,i)=>x<HOLE_X-150||x>HOLE_X+230?0:620*Math.max(0,q-.05*(i%4))**2;
/* les deux morceaux de la mâchoire (27-plaies.js), v : secondes depuis le coup */
const machoire=(c,v,trou)=>[[0,[596,186],[-300,-330],-9,Y+15],[1,[590,170],[-150,-420],7,Y+8]].forEach(([i,p,z,r,S],n)=>{const d=trou?trou(p[0]+z[0]*.8,n):0;if(d<260){c.save();c.translate(0,d);PLAIES.vole(c,PLAIES.morceau(i),p,z,r,S,v,COL_S*1.05);c.restore()}});
let CX_=null,RS=null;const rend=()=>{for(const o of[CX_,RS])if(o)LB.mem.zero(o.o);CX_=RS=null};LB.mem.set('c1-contres',{uses:['p1'],free:rend});

/* ================= l'ultime : le Veilleur de lumière, entier =================
   Le Veilleur lève sa lanterne. Derrière lui sa propre lumière se dresse, aussi haute que le Colosse, et répète chacun de ses gestes : un coup de bas en haut sous le menton, un coup de haut en bas quand il retombe. */
const geant=(()=>{const TP=T.geant,K=2.75;
 const POSE=piste([[0,{lean:0,tete:0,plie:0,dx:0,dy:0,rot:0,nn:[0,0],ff:[0,0],pend:0}],[.95,{lean:-.03,tete:.12,plie:.1,dx:4,dy:0,rot:0,nn:[0,0],ff:[0,0]}],[TP.coups[0]-.01,{lean:.02,tete:.16,plie:.25,dx:10,dy:0,rot:0,pend:0,nn:[0,0],ff:[0,0]}],
  [TP.coups[0]+.07,{lean:.34,tete:.8,plie:0,dx:22,dy:-60,rot:.1,nn:[56,-92],ff:[26,-96],pend:1},'o'],[TP.coups[0]+.4,{lean:.3,tete:.66,dx:50,dy:-104,rot:.19,nn:[64,-104],ff:[30,-104],pend:1},'o'],[TP.coups[1],{lean:.2,tete:.3,dx:54,dy:-84,rot:.12,pend:1},'i'],
  [TP.chute,{lean:-.12,tete:-.2,plie:.5,dx:58,dy:0,rot:.03,nn:[30,-30],ff:[10,-20],pend:0},'i'],[TP.chute+.08,{lean:-.4,tete:-.48,plie:1.25,dx:58,dy:6,rot:0,nn:[-6,34],ff:[14,30]},'o'],[2.95,{lean:-.3,tete:-.26,plie:1,dx:54,dy:3,nn:[-10,26],ff:[16,24]}],[TP.fin,{lean:0,tete:0,plie:0,dx:0,dy:0,nn:[0,0],ff:[0,0]}]]);
 /* un seul geste pour les deux : le petit et le grand */
 const GE=piste([[0,{hx:28,hy:-94,sa:-1.5,le:0,ca:.2,ve:1,gl:.6}],[TP.leve,{hx:24,hy:-114,sa:-1.6,le:-.06,gl:1}],[.9,{hx:24,hy:-114,sa:-1.62,le:-.06,ca:.4,ve:1.8}],[1.12,{hx:2,hy:-76,sa:-3.68,le:.2,ca:.4,ve:1.4}],[1.121,{sa:-3.68+TAU}],[1.19,{hx:0,hy:-78,sa:2.5,le:.24}],[1.25,{hx:26,hy:-98,sa:1.42,le:.2,ca:1,ve:3},'i'],[TP.coups[0],{hx:44,hy:-100,sa:-.02,le:.2,ca:1.4,ve:4}],[TP.coups[0]+.05,{hx:44,hy:-104,sa:-.8,le:.12}],[1.46,{hx:34,hy:-116,sa:-1.7,le:-.08,ca:1,ve:3},'o'],[1.74,{hx:12,hy:-120,sa:-2.6,le:-.14,ca:.5,ve:1.6}],[1.86,{hx:10,hy:-120,sa:-2.7,le:-.12}],[TP.coups[1],{hx:44,hy:-96,sa:-.12,le:.3,ca:1.5,ve:4.4},'i'],[TP.chute+.03,{hx:46,hy:-78,sa:.34,le:.36}],[2.5,{hx:44,hy:-78,sa:.26,le:.28,ca:.4,ve:1.4}],[2.95,{hx:28,hy:-94,sa:-1.5,le:0,ca:.3,ve:1,gl:.7}],[3.4,{hx:40,hy:-76,sa:-1.45,ca:0,ve:.6,gl:.6}],[9,{gl:.6}]]);
 const XG=u=>lp(150,lp(320,300,w(u,2.3,2.9)),eo(w(u,1.16,1.34)))+22*sm(w(u,1.86,2))-0;
 /* où passe sa lanterne à l'instant u */
 const lant=u=>{const g=GE(u),q=Math.cos(g.sa),a=g.sa+(q>0||Math.sin(g.sa)<0?.35*q:-.1*q),l=[76+18*Math.max(0,q)];return[XG(u)+K*(g.hx+Math.cos(a)*l[0]),Y+K*(g.hy+Math.sin(a)*l[0])]};
 const E={pas:{ar:[123,[1.12,1.37,261,9],[1.86,2.07,305,5]],av:[186,[1.06,1.27,409,12],[1.8,1.94,457,7],[2.46,2.73,373,5]],plie:[[0,1],[.9,2],[1.12,8],[1.3,2],[1.7,2],[1.97,6],[2.05,11],[2.5,6],[2.9,1]]},K,sol:Y,L:76,ne:TP.forme,part:TP.part,geste:u=>({...GE(u),x:XG(u)})};
 function heros(c,u){if(u>=2.95)return 0;const g=GE(u);c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(PX,Y+2,34,5,0,0,TAU);c.fill();LB.drawWatcher(c,PX,Y,'idle',u,{id:42,sy:1,glow:g.gl,lit:true,breath:false,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:0,vent:g.ve}});return 1}
 function grand(c,u){const f=w(u,...TP.forme),z=w(u,...TP.part);if(f<=0||z>=1)return;sousBord(c,P_().NY,()=>ESP.corps(c,u,E));
  /* sa lanterne éclaire */const L=lant(u),k=f*(1-z),g=c.createRadialGradient(L[0],L[1],6,L[0],L[1],150);g.addColorStop(0,'rgba(255,244,200,'+.75*k+')');g.addColorStop(.35,'rgba(255,196,96,'+.28*k+')');g.addColorStop(1,'rgba(255,170,70,0)');c.fillStyle=g;c.fillRect(L[0]-150,L[1]-150,300,300)}
 /* la traînée de la lanterne pendant les deux coups */
 /* bout de la lanterne et milieu du bâton : la traînée se fond vers la main */
 const lame=u=>{const g=GE(u),q=Math.cos(g.sa),a=g.sa+(q>0||Math.sin(g.sa)<0?.35*q:-.1*q),l=76+18*Math.max(0,q),p=r=>[XG(u)+K*(g.hx+Math.cos(a)*r),Y+K*(g.hy+Math.sin(a)*r)];return[p(l+9),p(l-30)]};
 function sillage(c,u){sousBord(c,P_().NY,()=>{ESP.sillage(c,u,null,1.17,1.4,lame,.3);ESP.sillage(c,u,null,1.84,TP.chute+.02,lame,.3)});
  /* en remontant, elle racle le dallage */const v=u-1.24;if(v>0&&v<.7){G_.braises(c,XG(1.24)+30,Y+4,v,16,300,91,-.7,.8,1.2);for(let i=0;i<8;i++){const X=XG(1.24)+20+(120+220*HZ(i,3))*v,Z=Y-(120+230*HZ(i,4))*v+620*v*v;if(Z<Y+6)eclat(c,X,Z,3+4*HZ(i,5),v*9+i,i)}}}
 /* le tablier après sa chute : dalles enfoncées, joints ouverts */
 function enfonce(c,e){const P=P_(),img=MARQUES.image(),K_=LB.ailes.k(img),X=CX+58;c.save();c.beginPath();c.rect(P.XL,P.FY+3,P.XR-P.XL,P.NY-P.FY-3);c.clip();let i=0;P.dalles((q,m,y)=>{i++;const d=Math.hypot((m-X)/185,(y-412)/34)+.3*(HZ(i,2)-.5);if(d>1)return;const k=(1-d)*e,ro=(HZ(i,4)-.5)*.26*k,dy=(HZ(i,5)-.35)*9*k,z=1-.13*k;poly(c,[[q[0][0]-1,q[0][1]-1],[q[1][0]+1,q[1][1]-1],[q[2][0]+2,q[2][1]+1],[q[3][0]-2,q[3][1]+1]],'#150a1c');const rt=p=>{const a=(p[0]-m)*z,b=(p[1]-y)*z;return[m+a-b*ro*2,y+b+a*ro+dy]},Q=q.map(rt);poly(c,[Q[3],Q[2],[Q[2][0],Q[2][1]+3+3*k],[Q[3][0],Q[3][1]+3+3*k]],'#2a1833');
   c.save();c.beginPath();Q.forEach((p,j)=>c[j?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.clip();c.translate(m,y+dy);c.rotate(ro);c.scale(z,z);c.translate(-m,-y);{const x0=Math.min(q[0][0],q[3][0])-8,y0=q[0][1]-8,l=Math.max(q[1][0],q[2][0])+8-x0,h=q[2][1]+8-y0;c.drawImage(img,(x0-LB.ailes.XL)*K_,y0*K_,l*K_,h*K_,x0,y0,l,h)}c.restore();
   if(HZ(i,3)>.4)trait(c,[rt([lp(q[0][0],q[1][0],.3+.4*HZ(i,6)),q[0][1]]),rt([m+8*(HZ(i,7)-.5),y+2]),rt([lp(q[3][0],q[2][0],.25+.5*HZ(i,8)),q[2][1]])],1.6*Math.min(1,k*3),'#150a1c');trait(c,[Q[0],Q[1]],1,'rgba(255,226,198,.4)')});c.restore();}
 function creux(c,u){const v=u-TP.chute;if(v<0)return;if(v<.1)enfonce(c,eo(v/.1));else{if(!CX_){LB.mem.use('c1-contres');CX_=CASSE.calque(CX-192,CX+308,Y-10,Y+60,LB.ailes.k(pBridge()),x=>enfonce(x,1))}CASSE.pose(c,CX_)}
  const g=w(v,.5,1.2);if(g>0)[[498,381,.7],[534,384,.9],[588,379,.6],[848,386,.9],[884,390,.8]].forEach(([x,y,s],j)=>gravat(c,x,y,s*g,j))}
 /* l'heure de la scène du jeu (PONT) : il reste suspendu boule levée ; le premier coup le cueille, le second le met à genoux, puis tout reprend */
 const TPS=[[0,0],[.5,.5],[TP.coups[0],.53],[TP.coups[0]+.001,FP.coup-.005],[TP.coups[0]+.12,FP.coup+.1],[TP.coups[1],1.1],[TP.chute,FP.genou-.02],[TP.chute+.18,FP.genou+.13],[3,2.12]],DT=3-2.12;
 const temps=u=>{if(u>=3)return u-DT;let i=0;while(u>=TPS[i+1][0])i++;const A=TPS[i],B=TPS[i+1];return lp(A[1],B[1],w(u,A[0],B[0]))};
 /* il quitte le sol, tourne un peu, retombe ; ses jambes pendent. q : la pose de PONT, k : l'échelle du Colosse */
 const vol=(c,u,q,k)=>{const p=POSE(u);if(u>=TP.fin||u<.95)return;const z=u<TP.chute?1:1-sm(w(u,TP.chute,TP.chute+.12)),dx=u<TP.chute?p.dx-10:48*z;c.translate(dx/k,p.dy*.74*z/k);c.translate(40,-150);c.rotate(p.rot*z);c.translate(-40,150);const e=p.pend*z;if(e>0){const s=Math.sin(u*9)*5;q.F=[q.F[0]-14*e,q.F[1]+20*e+s*e,q.F[2]+.5*e];q.P=[q.P[0]-26*e,q.P[1]+26*e-s*e,q.P[2]+.62*e]}};
 /* le cadrage de PONT, repris une fois le Colosse à genoux */const camera=(C,u)=>{const k=sm(w(u,2.7,3.6));return t=>{const a=C(0),b=C(t);return{...b,z:lp(a.z,b.z,k),x:lp(a.x,b.x,k),y:lp(a.y,b.y,k)}}};
 /* la lumière du chapitre : or pâle au cœur, fumée mauve de la pierre autour. Jamais de feu : il vit dedans */
 const LUM=['#5a4064','#a5798a','#f2c08e','#ffe9b4','#fffdf0'],COUPS=[[TP.coups[0],.05],[TP.chute,.075]],vie=u=>eo(w(u,...TP.forme))*(1-sm(w(u,...TP.part)));

 /* il casse pour de vrai, une moitié par coup : le premier, sous le menton, ouvre le front et emporte une corne, une dent et la lanière ; le second ouvre l'épaule, le flanc et le ventre (GEANT_SON : bl.av, blesse, PLAIES).
    Ce qui part reste sur les dalles, jusqu'à ce que le pont cède sous lui */
 const VOL=[[TP.coups[0],L=>L.slice(4).map((m,i)=>i===1?m:[m[0],m[1],[m[2][0]*(i?.3:.12),m[2][1]],...m.slice(3)])],[TP.coups[1],L=>L.slice(0,4)]].map(([h,sel])=>({h,sel,bl:{s:h},T:{reste:99,efface:100,gerbe:.7,fond:.55}}));
 const chutes=(u,fn)=>VOL.forEach(o=>{if(u<o.h){delete o.bl._s;return}o.time=u;o.trou=sousLui(temps(u)-FP.frappe);fn(o)});
 const corps=(c,fn,u)=>{let g=null;const v=vie(u),e=u<TP.coups[0]?0:Math.max(Math.exp(-(u-TP.coups[0])*3.4),u<TP.coups[1]?0:Math.exp(-(u-TP.coups[1])*2));if(v<=0&&e<.02)return fn(c);G_.corps(c,x=>{g=fn(x)},{sombre:.34*v*(1-.7*e),nuit:'16,8,36',z:[-320,-440,340,70],bord:[-3.6,1.4,'#ffdc98',Math.max(.6*v,cl(e*1.3))],dedans:x=>{TP.coups.forEach((h,i)=>{const d=u-h;if(d<0)return;const m=[[-62,-235],[60,-190]][i],f=Math.exp(-d*2.4),G=x.createRadialGradient(m[0],m[1],4,m[0],m[1],150);G.addColorStop(0,'rgba(255,250,222,'+.9*f+')');G.addColorStop(.35,'rgba(255,214,130,'+.5*f+')');G.addColorStop(1,'rgba(255,190,110,0)');x.fillStyle=G;x.fillRect(-400,-500,800,700);})}});return g};
 /* les pierres du parapet proche sautent devant nous et tombent sous le pont */
 const pierres=(c,u)=>{const v=u-TP.chute;if(v<0||v>1.5)return;for(let i=0;i<15;i++){const X0=CX+58+(HZ(i,40)-.5)*330,vx=(X0-CX-40)*(1.1+HZ(i,41)),vy=-(240+330*HZ(i,42)),X=X0+vx*v,Z=Y+22+vy*v+760*v*v;if(Z>600)continue;bloc(c,X,Z,15+26*HZ(i,43),11+12*HZ(i,44),(i%2?1:-1)*v*(3+5*HZ(i,45)),i,Math.max(0,1-v*2.4))}};
 return{guide:{E:{part:[2.45,2.85]},C:[TP.coups[0],TP.chute],geste:GE},DT,temps,chutes,vol,camera,heros,corps,
  cam(c,u){const z=1+.05*sm(w(u,1.2,1.32))*(1-sm(w(u,1.32,1.5)))+.05*sm(w(u,1.85,1.97))+.1*sm(w(u,TP.coups[1]-.03,TP.chute+.04))-.15*sm(w(u,2.5,3.6)),k=secoue(u,[...TP.coups,TP.chute]),x=560,y=300-90*sm(w(u,TP.coups[0]-.02,1.5))*(1-sm(w(u,1.8,TP.chute))),a=Math.sin(u*83)*k*(u>TP.chute?15:9),b=Math.cos(u*71)*k*(u>TP.chute?17:9);const xx=Math.max(480/z,Math.min(960-480/z,x)),yy=Math.max(270/z,Math.min(540-270/z,y));c.translate(480+a*.5,270+b*.5);{const q=1+.02*(1-sm(w(u,2.7,3.6)));c.scale(z*q,z*q)};c.translate(-xx,-yy)},
  sous(c,u){G_.nuit(c,.42*sm(w(u,.25,.8))*(1-sm(w(u,2.4,3.3))));ESP.noir(c,u,[TP.coups[0],TP.coups[1]],[.75,1]);{const e=Math.max(u<TP.coups[0]?0:.75*Math.exp(-(u-TP.coups[0])*3),u<TP.chute?0:Math.exp(-(u-TP.chute)*1.7));ESP.jour(c,CX+20,Y-170,e,560,'255,240,196','214,150,110')}creux(c,u);if(u<TP.coups[0]-.06)grand(c,u)},
  sur(c,u){if(u>=TP.coups[0]-.06)grand(c,u);sillage(c,u);{const e=Math.max(.35*vie(u),u<TP.coups[0]?0:.8*Math.exp(-(u-TP.coups[0])*3),u<TP.chute?0:Math.exp(-(u-TP.chute)*1.8));ESP.lumiere(c,CX,Y-150,e,680,'255,216,140');ESP.lien(c,[PX+30,Y-(u<2?150:128)],u,E)}TP.coups.forEach((t,i)=>{const v=u-t,q=lant(t);if(v<0||v>1)return;ESP.eclat(c,q,v,i?2.8:2.3,i?1.2:-1,3+i,['#e8a24a','#ffe08a','#fffdf0']);/* la roche de son corps saute au point touché, dans le sens du coup */for(let j=0;j<(i?20:14);j++){const a=(i?1.1:-.7)+(HZ(j,50+i)-.5)*2.2,s=220+420*HZ(j,51+i),X=q[0]+Math.cos(a)*s*v*(1-.25*v),Z=q[1]+Math.sin(a)*s*v+520*v*v;if(Z<Y+8)roc(c,X,Z,(5+10*HZ(j,52+i))*Math.min(1,.5+v*6),v*(j%2?9:-8),j+i*20)}etinc(c,q,v,i?46:36,i?820:760,11+i,i?-1.2:-1,i?4.6:2.4);G_.braises(c,q[0],q[1],v,40,460,60+i,i?.6:-1,1.4,1.2)});
   const v=u-TP.chute;if(v>0){poudre(c,CX-50,Y+6,v,1.5,60);poudre(c,CX+140,Y+6,v,1.5,61);pierres(c,u);for(const s of[-1,1])ESP.boum(c,[CX+50+s*95,Y-6],v,.5,31+s,LUM,{d:.6,an:s>0?-.35:Math.PI+.35,ou:1.7});etinc(c,[CX+40,Y-10],v,60,880,17,-Math.PI/2,2.8);for(let j=0;j<18;j++){const a=-Math.PI*HZ(j,30),s=160+280*HZ(j,31),X=CX+40+(HZ(j,33)-.5)*200+Math.cos(a)*s*v,Z=Y+Math.sin(a)*s*v+560*v*v;if(Z<Y+6)eclat(c,X,Z,3+7*HZ(j,32),v*(j%2?10:-9),j)}}}}})();

/* ================= la rage : le parapet =================
   L'esprit prend son élan, sa lanterne rase le dallage, arrache un pan du parapet et l'envoie sous le menton du Colosse. Le pan est découpé dans le vrai décor ; la brèche reste. */
const bras=(()=>{const{choc:C,mur:D}=T.bras,Q_=[624,199],XA=252,XB=406,E={pas:{ar:[99,[.08,.25,53,5],[.7,.89,134,6],[1.32,1.57,142,4]],av:[148,[.58,.8,252,9],[1.04,1.27,203,5]],plie:[[0,1],[.58,5],[.84,10],[1.05,0],[1.3,3],[1.7,1]]},K:2.15,sol:Y+4,L:54,ne:[.04,.36],part:[1.7,2.3],cour:.1,
  cles:[[0,20,-104,-1.4,.0,.3,1,120],[.3,8,-92,-2.0,-.16,.9,2,104],[.58,-10,-70,-3.5,-.06,1,3,98],[.7,0,-66,-4.1,.12,1.2,3,112],[D,44,-64,-5.75,.4,2.2,-6,158,1],[C,46,-104,-6.7,.16,2,-4,172,1],[1.28,36,-116,-7.5,-.06,1,2,170],[1.7,30,-110,-7.68,0,.5,1.4,166],[9,22,-104,-7.7,0,.3,1,164]]};
 const POSE=piste([[0,{lean:0,tete:0,plie:0,dx:0,dy:0,rot:0,nn:[0,0],ff:[0,0]}],[C-.1,{lean:-.02,tete:.1,plie:.15,dx:3}],[C-.01,{lean:.01,tete:.12,plie:.2,dx:5}],[C+.07,{lean:.24,tete:.66,plie:0,dx:20,dy:-7,rot:.04,nn:[44,-74],ff:[22,-70]},'o'],[C+.42,{lean:.2,tete:.5,plie:.3,dx:54,dy:0,rot:.03,nn:[50,-70],ff:[26,-66]},'o'],[1.9,{lean:-.14,tete:-.2,plie:.8,dx:50,dy:2,rot:0,nn:[2,14],ff:[8,16]}],[2.5,{lean:-.12,tete:-.14,plie:.6,dx:40,dy:1,nn:[-4,12],ff:[8,12]}],[3.3,{lean:0,tete:0,plie:0,dx:0,dy:0,nn:[0,0],ff:[0,0]}]]);
/* les gros morceaux retombent sur les dalles et y restent */
 /* aucun bloc entre 515 et 630 : la dalle dressée de la rage 2 y est, les pierres passeraient au travers */const VX=[-190,-155,-260,-312,-163,-330,130,50],SOL=[4,12,9,16,18,14,8,22],LB_=[44,30,36,26,34,24,30,22],HB=[24,18,20,16,18,15,18,14],RB=[.06,-.12,.1,-.05,.16,-.1,.08,.02];
 const morceaux=(c,v,trou)=>{for(const i of[0,2,6,1,3,5,4,7])/* du fond vers nous */tombe(c,i,Q_[0]-20,Q_[1],VX[i],-60-190*HZ(i,31),Y+SOL[i],LB_[i],HB[i],RB[i],v,trou)};
 return{E,C:[C],
  corps(R,u){const p=POSE(u);R.lean=p.lean;R.tete=p.tete;R.plie=p.plie;R.dx=p.dx;R.nn=p.nn.slice();R.ff=p.ff.slice();R.dN=0;R.flash=0;R.eteint=.6*w(u,C,C+.1)*(1-w(u,2.2,3.2));R.fissure=Math.max(0,1-Math.abs(u-C-.2)/.5);return p},
  cam(c,u){const z=1+.05*sm(w(u,.86,1.08))*(1-sm(w(u,1.5,2.3))),k=secoue(u,[C]),x=560,y=290;c.translate(480+Math.sin(u*83)*k*5,270+Math.cos(u*71)*k*5);c.scale(z*(1+.012*k),z*(1+.012*k));c.translate(-Math.max(480/z,Math.min(960-480/z,x)),-Math.max(270/z,Math.min(540-270/z,y)))},
  /* la brèche : percée une fois dans le calque du pont abîmé (29-marques.js), elle y reste */
  perce(q){q.globalCompositeOperation='destination-out';q.beginPath();[[XA,330],[XA+3,346],[XA-6,352],[XA+7,358],[XA+4,364],[XA+20,368],[XA+44,366],[XA+70,370],[XA+104,367],[XB+4,370],[XB+4,330]].forEach((z,i)=>i?q.lineTo(...z):q.moveTo(...z));q.fill();q.globalCompositeOperation='source-over';for(const[x,y,z,r]of[[XA+16,369,.7,1],[XA+58,370,1,2],[XA+96,369,.6,3],[XA+130,371,.9,4]])gravat(q,x,y,z,r);trait(q,[[XA+3,346],[XA-6,352],[XA+7,358],[XA+4,364],[XA+20,368]],1.6,TON[4])},
  /* le pan : la pierre du parapet elle-même, avec son épaisseur */
  pan(c,x,y,r,k){const bg=pBridge(),K_=LB.ailes.k(bg),L=XB-XA,F=[[-L/2+5,-19],[-L/2+38,-18],[-L/2+60,-6],[L/2-46,-7],[L/2-30,-18],[L/2-6,-16],[L/2,2],[L/2-12,15],[L/2-52,12],[-20,17],[-L/2+26,13],[-L/2,16],[-L/2+8,0]];c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);for(let i=5;i>0;i--)poly(c,F.map(p=>[p[0]+i*1.7,p[1]+i*1.5]),i>3?TON[0]:TON[1]);c.save();c.beginPath();F.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.clip();c.fillStyle=TON[2];c.fillRect(-90,-30,180,60);c.drawImage(bg,(XA-LB.ailes.XL)*K_,334*K_,L*K_,36*K_,-L/2,-19,L,36);c.fillStyle='rgba(255,206,150,.16)';c.fillRect(-90,-30,180,60);c.restore();trait(c,[...F,F[0]],1.2,TON[4]);c.restore()},
  sous(c,u){ESP.nuit(c,u,E,.34);sousBord(c,P_().NY,()=>ESP.corps(c,u,E))},
  sur(c,u){const lan=ESP.lan,v0=ESP.vie(E,u);if(v0>0&&lan){const L=lan,v=v0,g=c.createRadialGradient(L[0],L[1],4,L[0],L[1],120);g.addColorStop(0,'rgba(255,244,200,'+.6*v+')');g.addColorStop(.35,'rgba(255,196,96,'+.26*v+')');g.addColorStop(1,'rgba(255,170,70,0)');c.fillStyle=g;c.fillRect(L[0]-120,L[1]-120,240,240)}
   const e=u-D,M=[(XA+XB)/2,353];
   /* le mur saute : mortier, moellons, poussière */if(e>=0){G_.coup(c,[M[0],M[1]+6],e,.9,-.7,5,['#ffb347','#ffdf8e','#fffbe6']);poudre(c,M[0],Y-34,e,.9,71);if(e<1.6)for(let i=0;i<16;i++){const a=-1.1+(HZ(i,23)-.5)*2.2,s=140+260*HZ(i,24),X=M[0]+(HZ(i,25)-.5)*130+Math.cos(a)*s*e,T=(-Math.sin(a)*s+Math.sqrt(Math.sin(a)**2*s*s+4*600*60))/1200,q=Math.min(e,T),X_=X-Math.cos(a)*s*(e-q),Z=M[1]+Math.sin(a)*s*q+600*q*q;c.save();c.globalAlpha*=1-w(e,1.2,1.6);eclat(c,X_,Z,4+7*HZ(i,26),q*(i%2?9:-8)+i,i);c.restore()}}
   const at=t=>{const q=w(t,D,C);return[lp(M[0],Q_[0]-34,q),lp(M[1],Q_[1]+30,q)-34*Math.sin(Math.PI*q),-.62*q-.1*Math.sin(Math.PI*q),lp(1,1.12,q)]};
   if(e>=0&&u<C){for(let j=4;j>0;j--){const t=u-j*.018;if(t<D)continue;c.save();c.globalAlpha*=.13*(5-j)/2;this.pan(c,...at(t));c.restore()}this.pan(c,...at(u))}
   const v=u-C,q=Q_;if(v>=0){/* il éclate sous le menton */if(v<1.2){G_.coup(c,q,v,1.5,-.9,3,['#ffb347','#ffdf8e','#fffbe6']);G_.braises(c,q[0],q[1],v,30,380,60,-1,1.4,1.2);for(let i=0;i<26;i++){const a=-1.3+(HZ(i,3)-.5)*3,s=180+320*HZ(i,4),X=q[0]+Math.cos(a)*s*v,Z=q[1]+Math.sin(a)*s*v+600*v*v;if(Z<Y+6)eclat(c,X,Z,3+7*HZ(i,5),v*(i%2?10:-9)+i,i)}}
    morceaux(c,v)}
   if(v>.05&&v<1.5){poudre(c,CX+20,Y+7,v-.05,.75,60);poudre(c,CX+150,Y+7,v-.1,.8,61)}},
  reste(c,trou){morceaux(c,99,trou);machoire(c,99,trou)}}})();
/* ================= la rage 2 (Difficile) : la dalle =================
   Le tablier est déjà fendu. L'esprit abat sa crosse sur le bout d'une grande dalle : elle bascule, le jette en l'air, et il retombe de tout son poids sur l'arête dressée. Elle lui ouvre le flanc, casse, et reste plantée. */
const levier=(()=>{const{bascule:C,choc:F}=T.levier,PV=[572,Y+6],GA=128,DR=212,AM=-.84,E={pas:{ar:[130,[.82,1,201,6],[1.4,1.67,199,4]],av:[177,[.72,.94,293,10]],plie:[[0,1],[.7,0],[.98,10],[1.2,8],[1.7,2]]},K:2.05,sol:Y+4,L:60,ne:[.04,.36],part:[1.75,2.35],cour:.1,
  cles:[[0,20,-104,-1.4,.0,.3,1,150],[.3,14,-112,-1.8,-.1,.8,2,168],[.7,4,-122,-2.2,-.2,1,2.4,176],[C,46,-74,.36,.4,2,-5,222,1],[1.2,46,-72,.42,.4,.8,1.4,224],[1.7,36,-94,-.7,.1,.5,1.4,214],[9,30,-100,-1.2,0,.3,1,208]]};
 const POSE=piste([[0,{lean:0,tete:0,plie:0,dx:0,dy:0,rot:0,nn:[0,0],ff:[0,0]}],[C-.12,{lean:-.02,tete:.08,plie:.2,dx:2}],[C,{lean:.02,tete:.1,plie:.45,dx:2,dy:0}],
  [C+.09,{lean:.16,tete:.4,plie:0,dx:0,dy:-56,rot:.08,nn:[40,-60],ff:[20,-60]},'o'],[C+.36,{lean:.1,tete:.2,plie:0,dx:-12,dy:-104,rot:.1,nn:[52,-88],ff:[34,-92]},'o'],[F,{lean:-.16,tete:-.14,plie:.35,dx:-26,dy:-14,rot:-.06,nn:[30,-50],ff:[20,-50]},'i'],
  [F+.07,{lean:-.36,tete:.3,plie:1.1,dx:-20,dy:6,rot:-.05,nn:[-2,20],ff:[-10,10]},'o'],[F+.5,{lean:-.3,tete:-.3,plie:1.25,dx:16,dy:5,rot:0,nn:[-20,26],ff:[4,30]}],[2.9,{lean:-.24,tete:-.2,plie:1,dx:22,dy:3,nn:[-14,22],ff:[8,20]}],[3.9,{lean:0,tete:0,plie:0,dx:0,dy:0,nn:[0,0],ff:[0,0]}]]);
 /* l'angle de la dalle : elle part d'un coup, dépasse, tremble, reste dressée ; elle plie encore quand il tombe dessus */
 const ang=u=>{const v=u-C;if(v<0)return 0;const k=v<.09?eo(v/.09):1+.1*Math.exp(-(v-.09)*7)*Math.sin((v-.09)*34),f=u-F;return AM*k+(f>0?.16*(1-Math.exp(-f*12)*Math.cos(f*30)):0)};
 const P3=(x,y,a)=>[PV[0]+x*Math.cos(a)-y*Math.sin(a),PV[1]+x*Math.sin(a)+y*Math.cos(a)],fin=[[0,0],[-9,5],[2,9],[-6,15],[3,21]];
 /* la dalle : dessus, chant épais, joints ; x0 à x1 depuis le pivot, bouts cassés */
 /* mêmes pavés que le tablier : tons bruns, rangs décalés, joints creusés ; dessous, le mortier et le blocage */
 const PV_=['#1c0f1c','#38232c','#4d3138','#654347','#8a6158','#b98a74'];
 const plaque=(c,a,x0,x1,ca,cb,al)=>{const B=[10,-19],g=fin.map(([p,q])=>[x0+(ca?p:0),q]),d=fin.map(([p,q])=>[x1+(cb?p*1.6:0),q]),h0=P3(g[0][0],0,a),h1=P3(d[0][0],0,a),L=x1-x0,S=(x,v)=>{const p=P3(x,0,a);return[p[0]+B[0]*v,p[1]+B[1]*v]};
  /* le dessus, deux rangs de pavés */poly(c,[h0,h1,[h1[0]+B[0],h1[1]+B[1]],[h0[0]+B[0],h0[1]+B[1]]],PV_[0]);for(let r=0;r<2;r++)for(let i=-1;i<9;i++){const l=44,A=Math.max(x0,-GA+i*l+(r?22:0)+1),Z=Math.min(x1,-GA+(i+1)*l+(r?22:0)-1);if(Z-A<4)continue;const v0=r*.5+.04,v1=r*.5+.47;poly(c,[S(A,v0),S(Z,v0),S(Z,v1),S(A,v1)],PV_[3+(HZ(i*3+r,8)>.6?1:0)]);trait(c,[S(A+2,v1),S(Z-2,v1)],.9,PV_[5])}
  if(cb){const e0=P3(d[4][0],21,a);poly(c,[...d.map(p=>P3(p[0],p[1],a)),[e0[0]+B[0],e0[1]+B[1]],[h1[0]+B[0],h1[1]+B[1]]],PV_[2])}
  /* la tranche : pavés, lit de mortier, blocage de pierres */poly(c,[...g,...d.slice().reverse()].map(p=>P3(p[0],p[1],a)),PV_[0]);for(let i=0;i<9;i++){const l=44,A=Math.max(x0+1,-GA+i*l+1),Z=Math.min(x1-1,-GA+(i+1)*l-1);if(Z-A<4)continue;poly(c,[P3(A,1,a),P3(Z,1,a),P3(Z-1,9,a),P3(A+1,9.5,a)],PV_[2+(HZ(i,9)>.5?1:0)])}
  for(let i=0;i<Math.round(L/13);i++){const x=x0+7+i*13+4*HZ(i,14),z=4+3*HZ(i,15),y=15+2.4*(HZ(i,16)-.5);if(x>x1-6)continue;poly(c,[P3(x-z,y+1,a),P3(x-z*.5,y-3.4,a),P3(x+z*.7,y-3,a),P3(x+z,y+.6,a),P3(x+z*.3,y+4,a),P3(x-z*.6,y+3.6,a)],PV_[1+i%3])}
  trait(c,[h0,h1],1.6,PV_[5])};
 /* le trou qu'elle laisse dans le tablier */
 const trou=c=>{if(!trou.e)trou.e=LB.cacheLayer(400,70,c=>{c.translate(150-PV[0],30-Y);const L=[[PV[0]-GA-6,Y+27],[PV[0]-GA-12,Y+16],[PV[0]-GA+2,Y+4],[PV[0]-GA+10,Y-13],[PV[0]-40,Y-15],[PV[0]+30,Y-12],[PV[0]+90,Y-15],[PV[0]+DR-6,Y-12],[PV[0]+DR+10,Y-2],[PV[0]+DR-2,Y+9],[PV[0]+DR+6,Y+26],[PV[0]+150,Y+23],[PV[0]+112,Y+29],[PV[0]+70,Y+25],[PV[0]+22,Y+30],[PV[0]-30,Y+24],[PV[0]-84,Y+28]];lit_(c,L,91);
   /* les pavés rompus du bord proche : leur chant, un par un, et ce qui en est tombé */
   const u=LB.da.rn(23);for(let i=10;i<L.length;i++){const p=L[i],q=L[(i+1)%L.length];for(let w=.04;w<.95;){const l=.16+.2*u(),A=[lp(p[0],q[0],w),lp(p[1],q[1],w)],Z=[lp(p[0],q[0],Math.min(1,w+l-.03)),lp(p[1],q[1],Math.min(1,w+l-.03))],h=2+2.2*u();poly(c,[A,Z,[Z[0],Z[1]+h*.6],[A[0],A[1]+h]],PV_[2+Math.round(u())]);if(u()>.45)trait(c,[A,[lp(A[0],Z[0],.7),lp(A[1],Z[1],.7)]],.9,PV_[4]);w+=l}}
   for(let i=0;i<16;i++)LB.pierre.gravat(c,u,PV[0]-GA+u()*(GA+DR-10),Y+24+9*u(),1.6+2.6*u(),SOL_);
   for(let i=0;i<9;i++){const x=PV[0]-140+HZ(i,4)*330;trait(c,[[x,Y+(i%2?28:-14)],[x+(HZ(i,5)-.5)*30,Y+(i%2?33:-20)],[x+(HZ(i,6)-.5)*60,Y+(i%2?38:-23)]],1.2,PV_[0])}},{k:2.5});c.drawImage(trou.e,PV[0]-150,Y-30,400,70)};
 const casse=78;
 const VX=[-35,60,95,150,5,210],SOL=[14,18,9,12,24,20],LL=[50,40,30,34,26,24],HL=[22,20,17,18,15,14],RL=[.06,-.12,.1,-.05,.16,-.1],BOUT=P3(DR-16,4,AM);
 const morceaux=(c,f,trou)=>{for(const i of[2,3,0,1,5,4])tombe(c,i,BOUT[0]-10,BOUT[1],VX[i],-90-160*HZ(i,31),Y+SOL[i],LL[i],HL[i],RL[i],f,trou)};
 const dalle=(c,u)=>{c.save();c.beginPath();c.rect(-300,-400,1600,Y+427);c.clip();plaque(c,ang(u),-GA,u<F?DR:casse,1,1);c.restore()};
 return{E,C:[C],trou,
  corps(R,u){const p=POSE(u);R.lean=p.lean;R.tete=p.tete;R.plie=p.plie;R.dx=p.dx;R.nn=p.nn.slice();R.ff=p.ff.slice();R.dN=0;R.flash=0;R.eteint=.6*w(u,C,C+.1)*(1-w(u,2.9,3.9));R.fissure=Math.max(0,1-Math.abs(u-F-.2)/.5);return{dy:0,rot:p.rot}},
  /* en l'air, ses jambes pendent et battent */
  vol(q,u){const y=POSE(u).dy,e=y<0?Math.min(1,-y/60):0;if(e>0){const z=Math.sin(u*10)*6;q.F=[q.F[0]-12*e,q.F[1]+18*e+z*e,q.F[2]+.45*e];q.P=[q.P[0]-22*e,q.P[1]+22*e-z*e,q.P[2]+.55*e]}return y},
  cam(c,u){const z=1+.05*sm(w(u,C-.1,C+.05))*(1-sm(w(u,2.2,3)))+.05*sm(w(u,F-.06,F+.05))*(1-sm(w(u,2.1,2.9))),k=Math.max(.6*secoue(u,[C]),1.4*secoue(u,[F])),x=580,y=290-34*sm(w(u,C,C+.3))*(1-sm(w(u,F-.2,F)));c.translate(480+Math.sin(u*83)*k*7,270+Math.cos(u*71)*k*8);c.scale(z,z);c.translate(-Math.max(480/z,Math.min(960-480/z,x)),-Math.max(270/z,Math.min(540-270/z,y)))},
  sous(c,u){ESP.nuit(c,u,E,.34);if(u>=C)trou(c);sousBord(c,P_().NY,()=>ESP.corps(c,u,E))},
  sur(c,u){const v=u-C,f=u-F;if(v<0)return;
   /* la dalle ; après sa chute, le bout est parti */const q=[PV[0]-GA+16,Y+2];
   dalle(c,u);
   if(v<1.2){G_.coup(c,q,v,.95,-1.3,5,['#ffb347','#ffdf8e','#fffbe6']);poudre(c,q[0],Y+10,v,.9,71);poudre(c,PV[0]+DR-20,Y+10,v,.9,74);for(let i=0;i<22;i++){const A=-1.57+(HZ(i,23)-.5)*1.6,s=170+330*HZ(i,24),X0=i%2?q[0]:PV[0]+DR-30,X=X0+(HZ(i,25)-.5)*110+Math.cos(A)*s*v,Z=Y+Math.sin(A)*s*v+640*v*v;if(Z<Y+16)eclat(c,X,Z,3+7*HZ(i,26),v*(i%2?9:-8)+i,i)}}
   if(f>=0){const p=BOUT;if(f<1.3){G_.coup(c,[p[0]+14,p[1]],f,1.5,-.5,3,['#ffb347','#ffdf8e','#fffbe6']);G_.braises(c,p[0]+16,p[1],f,34,400,60,-1.2,1.5,1.2);for(let i=0;i<26;i++){const A=-1.6+(HZ(i,3)-.5)*3,s=180+320*HZ(i,4),X=p[0]+Math.cos(A)*s*f,Z=p[1]+Math.sin(A)*s*f+600*f*f;if(Z<Y+16)eclat(c,X,Z,3+7*HZ(i,5),f*(i%2?10:-9)+i,i)}}
    morceaux(c,f);
    poudre(c,CX,Y+9,f-.03,1.2,60);poudre(c,CX+130,Y+9,f-.06,1.1,61)}},
  reste(c,trou){c.save();if(trou){const d=trou(PV[0],0);c.translate(PV[0],PV[1]+d);c.rotate(-d*.002);c.translate(-PV[0],-PV[1])}dalle(c,99);c.restore();morceaux(c,99,trou)}}})();
/* sa roche en fusion coule de la plaie, goutte sur les dalles et y refroidit */
const coule=(c,rig,toW,k,u)=>{for(let i=0;i<26;i++){const v=u-.12-i*.085-.05*HZ(i,91);if(v<0||v>1)continue;const p=k==='levier'?toW(rig.pt(56,-150)):toW(rig.hpt(-54,-186));if(i%2&&k==='levier')p[0]+=14;const X=p[0]+(HZ(i,92)-.5)*9,z=2.2+3*HZ(i,93),y=p[1]+450*v*v;if(y>=Y+6)continue;c.fillStyle='#c63d17';c.beginPath();c.ellipse(X,y,z*.8,z*(1.1+3*v),0,0,TAU);c.fill();c.fillStyle='#ffc25a';c.beginPath();c.ellipse(X-.4,y+1,z*.4,z*(.7+2*v),0,0,TAU);c.fill()}};
const scenes={bras,levier,geant};
/* le contre en cours, ou null ; ph : seulement s'il est de cette phase */
const cours=()=>{const S=R||Q||G;return Q&&!R?Q.cn&&Q.cn.rg?{k:'fonte',u:Q.cn.t}:null:R&&R.mode==='finale'?{k:'cloche',u:RIP.fin(R.fin.t)}:S&&S.rip||null},p1=()=>!R&&!Q&&G&&G.rip||null;
const lance=(S,k,u=0)=>{S.rip={k,u}};
/* chaque pas : u avance, ce que le contre fait entendre et change part à son heure (sons : {nom : [[u, fn]]}) */
const pas=(S,dt)=>{const r=S.rip;if(!r)return;const a=r.u;r.u+=dt;finPas(RIP_SON[r.k]||[],a,r.u);if(T[r.k]&&r.k!=='geant'&&r.u>=T[r.k].fin)S.rip=null};
ESP.guide(()=>{const r=cours(),s=r&&scenes[r.k];if(!s)return null;const g=s.guide||s;return r.u>(g.part||g.E.part)[1]+GUIDE_FIN?null:{E:g.E,C:g.C,geste:g.geste,part:g.part,u:r.u}});
/* ce qui reste au sol des contres passés : sous lui le trou, devant lui la dalle et les blocs, cuits ensemble ; q : secondes depuis que le pont cède */
const finis=()=>(G.restes||[]).filter(k=>!(G.rip&&G.rip.k===k)),fond=c=>{if(finis().includes('levier'))levier.trou(c)};
const devant=(c,q)=>{const L=finis();if(!L.length)return;if(q>0){if(q<1.2)L.forEach(k=>scenes[k].reste(c,sousLui(q)));return}const k=L.join();if(!RS||RS.k!==k||!RS.o.width){LB.mem.use('c1-contres');if(RS)LB.mem.zero(RS.o);RS=CASSE.calque(180,860,240,480,LB.ailes.k(pBridge()),x=>L.forEach(n=>scenes[n].reste(x)));RS.k=k}CASSE.pose(c,RS)};
/* en l'air, ses jambes pendent ; p : la pose du corps (27-gestes.js). Rend de combien il est levé */
const vol=p=>{const r=p1();return r&&r.k==='levier'?levier.vol(p,r.u):0},pieds=()=>{const r=p1();return r&&r.k==='levier'?1-w(r.u,.92,1.05):1};
return{scenes,cours,p1,lance,pas,fond,devant,coule,machoire,vol,pieds,secoue,sousBord,outils:{TON,poly,trait,bloc,gravat,lit:lit_,eclat,poudre,tombe}}})();
const GUIDE_FIN=.12;   /* le Veilleur a repris sa pose (s après la fin du départ de l'esprit) */
/* ce qu'on entend, et ce que chaque coup change. Les dégâts tombent au choc */
const RIP_SON={
 bras:[[.05,()=>snd('orbe',.8,{rate:.7})],[RIP_T.bras.mur-.2,()=>whoosh(.5,.08,true)],
  [RIP_T.bras.mur,()=>{snd('impact-lourd-c1',.9,{rate:.95});G.breche=1;MARQUES.perce()}],
  [RIP_T.bras.choc,()=>{ripHit();sRock();(G.restes||(G.restes=[])).push('bras')}]],
 levier:[[.05,()=>snd('orbe',.8,{rate:.7})],[RIP_T.levier.bascule-.2,()=>whoosh(.5,.08,true)],
  [RIP_T.levier.bascule,()=>{snd('pont-brise',.7,{rate:1.15});painCry(.7,.1)}],
  [RIP_T.levier.choc,()=>{ripHit();sRock();snd('impact-lourd-c1',1,{rate:.8,layer:true});(G.restes||(G.restes=[])).push('levier')}]],
 geant:[[.05,()=>snd('orbe',1,{rate:.55})],[RIP_T.geant.coups[0]-.16,()=>whoosh(.5,.08,true)],
  [RIP_T.geant.coups[0],()=>{if(G.bl.s==null)G.bl.av=1;blesse(G,'g');PLAIES.ouvre(G,0);snd('impact-lourd-c1',1,{rate:.95});boom(1.2,.22);painCry(1.2,.16)}],
  [RIP_T.geant.coups[1]-.16,()=>whoosh(.6,.08,true)],
  [RIP_T.geant.coups[1],()=>{G.bl.av=0;blesse(G,'s');PLAIES.ouvre(G,1);G.bhp=0;boom(1.6,.28);painCry(1.5,.2)}]]};
