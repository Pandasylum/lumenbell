/* ---------- la bande des égarés dans la phase I (planche validée docs/planches/c3-egares.html) : corps entier des lanceurs, coup reçu, arrivée et transformation, chute, réseau de racines.
   Dessin seul : l'état vient de S (20-p1-logic.js), les gestes de bossOv (28-p1-render.js), les instants de SP.p1 ; les corps de EG et VI. ---------- */
const {mix:mixE,sm:smE,cl:clE,puls:pulsE}=EG;
const PIC=(t,a,b,c)=>t<=a||t>=c?0:t<b?smE((t-a)/(b-a)):1-smE((t-b)/(c-b));
/* départ des sorts : la vraie main du nouveau corps */
const handW=(i,o,t)=>EG.mainW(i,Object.assign({},EXT[i],o),t);
const EXT={},EKH=.9,EKX=15,hzE=Q=>Math.round((.09+clp((488-Q.y)/150,0,.9)*.5)*100)/100;
/* coup reçu : tout le corps encaisse. Recul du bassin, genoux qui cèdent, tête et bras en retard, un pied rattrape le poids */
const bossHurt=(o,u)=>{if(u<0||u>1)return;const a=PIC(u,-.02,.12,1),r=Math.sin(clE((u-.12)/.88)*Math.PI*2)*(1-u)*.25;
  o.hx=(o.hx||0)+(a+r)*24;o.bow=(o.bow||0)-.3*a-.1*r;o.tw=(o.tw||0)-1.1*a;o.crouch=(o.crouch||0)+9*a;o.nod=(o.nod||0)-.28*PIC(u,0,.2,1);o.raise=Math.max(o.raise||0,.34*PIC(u,.02,.2,.8));o.pasF=(o.pasF||0)+15*smE(u/.2)*(1-smE((u-.6)/.4));o.levF=(o.levF||0)+7*PIC(u,.02,.12,.24)+5*PIC(u,.6,.78,.98);o.rac=(o.rac||0)+.12*a;o.eyes=.3+.7*u;o.mouth=1-.7*u;o.ouv=.5*a;o.calme=0};
/* élan des lanceurs : corps entier, mêmes instants que le jeu (armer, lâcher, impact) */
function elan(t,ov){const mr=S.th.reduce((m,x)=>x.k!=='vill'&&x.k!=='hid'?m:Math.max(m,x.learn&&!x.res?1:smE((t-x.ti+P1.walk+.3)/.5)*(x.res?1-smE((t-(x.okT||x.mT||x.ti)-.6)/.6):1)),0);if(mr>0)for(const i of IDS){const p=ov[i]||(ov[i]={});if(p.calme==null)p.calme=1-mr;if(i===LD&&p.reach&&p.raise<.6){p.reach*=1-.6*mr;p.raise=(p.raise||0)+.3*mr*Math.min(1,p.reach*4)}}
  const add=(i,o)=>{const p=ov[i]||(ov[i]={});for(const k in o){if(!o[k]&&o[k]!==0)continue;if(k==='serre0')p.serre=o[k];else p[k]=(p[k]||0)+o[k]}};
  const jet=(i,L,arme,f,t)=>{const a=pulsE(t,L-arme,L-arme*.35,L-.14,L+.02),j=PIC(t,L-.1,L+.07,L+.62),pl=smE((t-L+.16)/.18)*(1-smE((t-L-.45)/.5));
      add(i,{tw:(-1.15*a+1.35*j)*f,bow:(-.13*a+.24*j)*f,hx:(9*a-17*j)*f,crouch:(7*a+5*j)*f,pas:-17*pl*f,lev:(9*PIC(t,L-.18,L-.06,L+.02)+5*PIC(t,L+.45,L+.7,L+.95))*f,nod:(-.1*a+.16*j)*f,rac:(-.06*a+.12*j)*f,serre:.55*a-.3*j,ouv:.7*j-.2*a})};
  for(const th of S.th){const A=th.ti,i=th.src;if(i==null)continue;
    if(th.k==='ecorce')jet(i,A-.42,.8,1,t);
    else if(th.k==='thorn'||th.k==='rose')jet(i,A-.55,.62,.8,Math.max(t,th.pause||0));
    else if(th.k==='liane'||th.k==='lianeB'){jet(i,A-.5,.5,.9,t);const w=pulsE(t,A-1.7,A-1.35,A-.75,A-.52),p=t*13;add(i,{tw:.35*Math.sin(p)*w,hx:4*Math.cos(p)*w,bow:.05*Math.sin(p+1)*w,crouch:3*w});
      if(th.res==='ok'){const y=PIC(t,A+.05,A+.2,A+1.1);add(i,{hx:-22*y,tw:.8*y,pas:-14*y,lev:6*PIC(t,A+.05,A+.12,A+.2)})}}
    else if(th.k==='lianeR'&&th.res!=='skip'){const p=pulsE(t,A-.75,A-.5,A-.45,A-.35),y=PIC(t,A-.47,A-.15,A+.5);add(i,{hx:-10*p+24*y,tw:.7*p-1.1*y,crouch:5*p+7*y,pasF:14*y,levF:7*PIC(t,A-.4,A-.28,A-.16),serre:.6*Math.max(p,y)})}
    else if(th.k==='bram'&&!th.seed&&!th.i){const A0=th.st+P1.rage1.coil.t0,a=PIC(t,A0-.5,A0-.16,A0),j=PIC(t,A0-.06,A0+.04,A0+.7);add(i,{tw:-.8*a+1*j,hx:8*a-14*j,crouch:-4*a+22*j,bow:-.14*a+.18*j,nod:.2*j,ouv:.6*j})}
    else if((th.k==='vill'||th.k==='hid')&&th.ser&&th.ser.rage){const s0=A-P1.walk,a=PIC(t,s0-.8,s0-.3,s0+.05),j=PIC(t,s0-.15,s0+.1,s0+.7);add(i,{tw:-.7*a+.9*j,hx:6*a-10*j,crouch:4*a+4*j,bow:.1*j,ouv:.6*j})}}
  /* cri de rage : ils se ramassent, puis se dressent et hurlent, l'un après l'autre */
  if(S.roar&&S.mode==='play'){const u=t-S.roar.t0;for(const i of IDS){const v=u-.05-Math.abs(SL[i].x-SL[LD].x)/900,a=PIC(v,0,.22,.42),j=pulsE(v,.26,.5,1.2,1.75);add(i,{crouch:15*a-7*j,bow:.2*a-.26*j,hx:-5*a+5*j,nod:.3*a-.42*j,rac:-.05*a+.13*j,gon:1.4*j,ouv:.8*j});const p=ov[i];p.mouth=Math.max(p.mouth||0,j>0?1:0)||undefined;p.raise=Math.max(p.raise==null?0:p.raise,.42*j)}}
  return ov}
/* la chute : le souffle du dôme les plie, les genoux cèdent, ils basculent ; les uns en arrière sur leurs racines qui les retiennent, les autres en avant, sur les mains */
function chute(i,p){if(p<=0)return null;const G=i%2===0,k=smE(p/.42),b=Math.pow(clE((p-(G?.28:.4))/(G?.62:.72)),2.1),r=p>.95?Math.sin((p-.95)*13)*Math.exp(-(p-.95)*6)*.035:0;
  return{G,k,b,a:(G?1.02:-1.36)*b+(G?-1:1)*r,o:{hx:G?20*k:14*PIC(p,0,.16,.5)-8*k,crouch:28*k,bow:G?-.3*PIC(p,0,.18,.9):.34*k-.3*PIC(p,0,.12,.3),tw:-.9*PIC(p,0,.16,.9),raise:(G?.42*k:.36*b)*(1-smE((p-1.05)/.7)),nod:G?-.34*k:.2*k,mouth:p<.6?1:.3,eyes:TRZ.eyeOut(p)*(p>1.5?1-smE((p-1.5)/.8):1),spk:mixE(1,.86,b),rac:G?-.16*b:.1*b,ouv:.5*k,lie:.6*k,calme:0,pas:G?-8*k:0,assis:G?clE(b-Math.abs(r)*2):0,couche:G?0:clE(b-Math.abs(r)*2)}}}
/* relais : au fond, dans la brume, un égaré qui ne fait que respirer est repeint une image sur deux (les uns aux images paires, les autres aux impaires) ; dès qu'il lance, crie ou encaisse, il est peint à chaque image */
const LY=[];let FR=0;const BX=[-185,-320,370,345];
LB.mem.set('c3-relais',{uses:['p1'],free:()=>{for(const l of LY)if(l)LB.mem.zero(l.cv);LY.length=0}});
function relais(i,oE,oc){LB.mem.use('c3-relais');const m=X.getTransform();if(m.b||m.c){EG.devant(oc);EG.egare(oE);return}
  const l=LY[i]||(LY[i]={cv:document.createElement('canvas'),f:-9}),key=m.a.toFixed(4)+'|'+HZ,ox=Math.floor(m.e+BX[0]*m.a),oy=Math.floor(m.f+BX[1]*m.d);
  if(l.key!==key||l.f<FR-1||(FR+i)%2===0){const w=Math.ceil(BX[2]*m.a)+1,h=Math.ceil(BX[3]*m.d)+1;if(l.cv.width!==w||l.cv.height!==h){l.cv.width=w;l.cv.height=h}const X0=X;X=l.cv.getContext('2d');X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,w,h);X.setTransform(m.a,0,0,m.d,m.e-ox,m.f-oy);
    EG.devant(oc.map(Q=>Q.map(p=>[p[0]-ox,p[1]-oy])));EG.egare(oE);X=X0;l.key=key;l.dx=ox-m.e;l.dy=oy-m.f}
  l.f=FR;X.save();X.setTransform(1,0,0,1,0,0);X.drawImage(l.cv,Math.round(m.e+l.dx),Math.round(m.f+l.dy));X.restore()}
function drawBoss(t,ov,acts){const Bt=beat(t),rgE=ov.rg||0,tellK=ov.tellK||0,RR=S.mode==='intro'?null:rageOf(t),nk=1-.85*(RR?Math.min(1,RR.vk):0),ko=S.mode==='ko'||S.mode==='card'&&S.fall.some(f=>f>-8);elan(t,ov);prepare(t);
  X.save();X.globalCompositeOperation='screen';let g=X.createRadialGradient(760,330,20,760,330,400);g.addColorStop(0,'rgba(190,230,130,'+(.16+.14*rgE)*nk+')');g.addColorStop(1,'rgba(190,230,130,0)');X.fillStyle=g;X.beginPath();X.arc(760,330,400,0,TAU);X.fill();X.restore();
  web(t,tellK,rgE,IDS.filter(i=>!arrivalOf(i,t)));
  const K=ctxMain.canvas.width/W,zc=S.mode==='intro'?1.25:1;
  const ord=IDS.map(i=>({y:SL[i].y,i})).concat(acts).sort((a,b)=>a.y-b.y);
  /* deux passes : les surfaces pleines des égarés de devant, puis le dessin (ce qu'elles cachent n'est pas peint) */
  FR++;const ids9=IDS.length,OCC=ord.map(()=>[]),un=(it,n,pre)=>{if(it.fn){if(!pre)it.fn();return}const i=it.i,Q=SL[i],o=ov[i]||{},a=arrivalOf(i,t);let gk=1;
    let gr=1;if(a){if(pre)return;gr=arriveE(i,a,t);if(gr<=0)return;gk=Math.max(.001,clE((gr-TF.t0)/(1-TF.t0)))}
    const f=ko?chute(i,t-S.fall[i]):null,e=f?Object.assign({},o,f.o):o,sz=Q.s*SZ[i]*EKH,sk=a?skA(gk):1,dA=a?dxA(gk):0,wu=a?gr/TF.w:1;EXT[i]=e;
    HZ=hzE(Q);const lie=f?f.b:0,sg=f&&f.G?1:-1;
    if(a)tombe(i,Q,sz,gk,t);
    if(!pre)el(Q.x-6+dA*.35*sz+(e.dx||0)*.0+lie*46*sg*sz+(o.dx||0),Q.y+3,(58+lie*48)*sz*sk*(wu<1?mixE(.6,1,smE(wu)):1),9.5*Q.s,'rgba(0,0,0,.55)');
    X.save();if(wu<1){lisiere(Q,wu,true);X.clip()}X.translate(Q.x+(EKX+dA)*sz+(o.dx||0),Q.y+(o.dy||0));X.scale(sz*sk,sz*sk);
    const IH=P1.intro.hum,raise=S.mode==='intro'?(i===LD?.8*PIC(t-S.cineT0,IH[0],IH[1],IH[2]):0):f?f.o.raise:o.raise!=null&&o.raise>.02?Math.max(o.raise,(.55*rgE)*(1-tellK*.2)):Math.max(0,tellK*(i===LD?.75:.3)+.55*rgE*(1-tellK*.2)+(e.raise||0));
    const oE=Object.assign({},e,{id:i,mo:a?TRZ.mo(gk):null,t,k:i,beat:Bt,mouth:e.mouth!=null?e.mouth:a?TRZ.mouth(gk,Bt):.25+.6*Bt*(i===LD?1:.6),rage:f?0:rgE,raise:Math.min(1,raise),reach:f?0:o.reach||0,spk:f?f.o.spk:a?TRZ.spk(gk):1,bow:(e.bow||0)+(a?TRZ.bow(gk):0),eyes:(e.eyes==null?1:e.eyes)*(a?TRZ.eyes(gk):1),res:K*sz*zc});if(a){oE.hk=hkA(i,sz,sk);if(wu<1)oE.hM={}}if(!pre){const oc=OCC.slice(n+1).flat();if(HZ>.13&&ids9>3&&!a&&!f&&tellK<.01&&S.mode==='play'&&!Object.keys(o).some(k=>k!=='calme'&&o[k]))relais(i,oE,oc);else{EG.devant(oc);EG.egare(oE)}}else if(!a&&!f&&!(e.pend||e.couche||e.assis))OCC[n]=EG.plein2(oE);
    EG.devant(null);X.restore();HZ=0;if(wu<1){HZ=hzE(Q);const hV={};X.save();lisiere(Q,wu,false);X.clip();VI.villageois(X,Q.x-4,Q.y,Q.s*1.25*.98,t,{id:'a'+i,k:i,drap:EG.N9[i].drap,ph:0,still:1,fl:0,noCandle:true,crouch:.6,hM:hV});X.restore();grimpe(Q,wu,i);
      /* un seul couvre-chef, qui passe d'une tête à l'autre sans saut */const A=hV.m,B=oE.hM.m;if(A){const m=B||A,q=smE(wu),n=['a','b','c','d','e','f'].map(z=>mixE(A[z],m[z],q));X.save();X.setTransform(...n);EG.ctx(X,Math.min(LB.lowMem?1.6:2.6,Math.ceil(Math.hypot(n[0],n[1])*1.3*2)/2));EG.coiffe(i,EG.N9[i].drap);X.restore()}HZ=0}};
  ord.forEach((it,n)=>un(it,n,true));ord.forEach((it,n)=>un(it,n,false));cassees(t)}
/* les morceaux de racines cassés par les rages : ils tombent, rebondissent, puis s'effacent */
function cassees(t){const Z=P1.casse;if(S.ph!==1||!S.ble)return;S.ble.forEach((a,n)=>{const u=t-a;if(a==null||u<0||u>Z.efface)return;
  for(const k in EG.CASSE){const Q=SL[k],s=Q.s*SZ[k]*EKH;EG.bouts(+k,n+1,a).forEach((p,j)=>{const x0=Q.x+(EKX+p[0])*s,y0=Q.y+p[1]*s,q=clE(u/Z.chute),v=u-Z.chute,sd=j%2?-1:1,x=x0+sd*(22+j*16)*q,sol=Q.y+6+j*5,y=y0+(sol-y0)*q*q-16*Math.sin(q*Math.PI)-(v>0&&v<Z.rebond?7*Math.sin(v/Z.rebond*Math.PI):0);
    X.save();X.globalAlpha*=1-clE((u-Z.reste)/(Z.efface-Z.reste));EG.ctx(X,Math.min(2.6,K1E()*s));EG.morceau(X,j,x,y,sd*(.3+1.2*q),s);X.restore();
    eclats(X,x0,y0,u,9,['#c0a266','#8a6b3c','#3f301e'],190,60+(+k)*7+j,Q.y+8,600)})}})}
const K1E=()=>ctxMain.canvas.width/W;
/* le passage : mêmes instants que le jeu. TF.w : part de la pousse où les racines montent le long du manteau (dessous l'égaré, dessus le villageois, jamais les deux) ; TF.t0 : le corps ne grandit qu'une fois couvert */
const TF={w:.24,t0:.17,dx:-33,fin:.5,chute:.36},skA=g=>TRZ.sk(g)*(1+.32*(1-smE(g/.5))),dxA=g=>TF.dx*(1-smE(g/TF.fin)),hkA=(i,sz,sk)=>SL[i].s*1.25*.98/(sz*sk);
const lisY=(Q,u,x)=>Q.y+14-(u*1.12)*168*Q.s+Math.sin(x*.21/Q.s+Q.x)*7*Q.s+Math.sin(x*.083/Q.s)*9*Q.s;
function lisiere(Q,u,bas){const x0=Q.x-150,x1=Q.x+150;X.beginPath();for(let x=x0;x<=x1;x+=5)x===x0?X.moveTo(x,lisY(Q,u,x-Q.x)):X.lineTo(x,lisY(Q,u,x-Q.x));X.lineTo(x1,bas?Q.y+60:-300);X.lineTo(x0,bas?Q.y+60:-300);X.closePath()}
/* racines qui grimpent autour de lui et portent la lisière */
function grimpe(Q,u,i){const s=Q.s,F=1-smE((u-.84)/.16);if(F<=0)return;for(let n=0;n<8;n++){const sd=i*7+n,x0=(-31+n*7.6+RN(sd)*5)*s,x1=(-20+n*4.6+(n%2?7:-7))*s,P=[],a=Math.max(0,u-.42),b=Math.min(1.02,u*1.02+.03+RN(sd+3)*.07);if(b-a<.04)continue;for(let j=0;j<=12;j++){const v=a+(b-a)*j/12;P.push([Q.x-6*s+mixE(x0,x1,v)+Math.sin(v*13+sd*2)*4.5*s,Q.y+4-v*146*s])}
    const w=(4.6+RN(sd+5)*1.6)*s*F;EG.membre(X,P,q=>{const z=w*(a>0?Math.min(1,q*4+.1):1)*Math.pow(1-q*.97,.7);return[z,z]},n%2?EG.BOISL:EG.BOIS,{r:1.1})}}
/* son chapeau glisse, tombe derrière lui et reste au sol */
function tombe(i,Q,sz,g,t){if(i%3!==2)return;const gR=EG.HT[1]*.92,mo=TRZ.mo(g);if(mo<EG.HT[1])return;const q=EG.sq(i,{mo:EG.HT[1],bow:TRZ.bow(gR),k:i},t),D=EG.N9[i],hr=-q.hr-D.lean*.5-TRZ.bow(gR)*.45,h=EG.hatM(q,i,EG.HT[1],hr),s0=skA(gR),x0=EKX+dxA(gR)+s0*h[0],y0=s0*h[1],u=clE((g-gR)/TF.chute),v=u*u,al=1-smE((g-.9)/.1);if(al<=0)return;
  const k=SL[i].s*1.25*.98,kz=k/sz,cx=x0+Math.sin(h[2])*28*kz,cy=y0-Math.cos(h[2])*28*kz;
  X.save();HZ=hzE(Q);X.globalAlpha*=al;X.translate(Q.x+(cx+74*u)*sz,Q.y+(cy*(1-v)-10*Math.sin(Math.PI*u)-8*kz*v)*sz);X.rotate(mixE(h[2],Math.PI*2+.06,u));X.scale(k,k);X.translate(0,28);EG.ctx(X,Math.min(LB.lowMem?1.6:2.6,Math.ceil(ctxMain.canvas.width/W*k*1.3*2)/2));EG.coiffe(i,D.drap);HZ=0;X.restore()}
/* arrivée : le villageois marche, s'arrête, sa bougie s'éteint, puis il devient l'égaré à vue (même corps, même vêtement) */
function arriveE(i,a,t){if(a.u<0)return 0;const Q=SL[i],vs=Q.s*1.25*.98,x0=Q.x-4,v1=a.u-a.wd-a.wt,v2=v1-a.r,g=clE(v2/a.g),D=EG.N9[i];HZ=hzE(Q);let r=0;
  if(v2<0){const q=clE(a.u/a.wd),e=1-(1-q)*(1-q)*(1+.0*q),x=x0+a.dx*(1-e),on=a.u<a.wd;r=on?0:smE(v1/a.r);VI.villageois(X,x,Q.y,vs,t,{id:'a'+i,k:i,drap:D.drap,ph:(a.dx*e)/(22*vs)*Math.PI,still:on?1-smE((1-q)*7):1,a:clE(a.u/.18),fl:1-smE(v1/Math.max(.1,a.r)),crouch:r*.6})}
  HZ=0;if(v2<0)return 0;puff(Q.x-20,Q.y,clE(g*1.3),Q.s*1.3);return Math.max(g,.001)}
/* le réseau : racines tendues entre eux, fil du bois, arête de lune ; il se soulève quand un sort part */
const RZ={};
LB.mem.set('c3-reseau',{uses:['p1'],free:()=>{if(RZ.cv)LB.mem.zero(RZ.cv);RZ.cv=null;RZ.key=RZ.vu=null}});
function web(t,tellK,rg,ids0){LB.mem.use('c3-reseau');const ids=ids0.slice().sort((a,b)=>SL[a].x-SL[b].x);
  const FA=new Map(),rac=(P,w0,w1,hz)=>{let g=FA.get(hz);if(!g)FA.set(hz,g=[]);g.push([P,u=>{const w=mixE(w0,w1,u)/2*(1+.1*Math.sin(u*19+w0));return[w,w]}])};
  for(let n=0;n<ids.length;n++)for(let m=n+1;m<ids.length;m++){const A=SL[ids[n]],B=SL[ids[m]],sd=ids[n]*7+ids[m];if(Math.hypot(A.x-B.x,(A.y-B.y)*2.4)>=190)continue;const P=[],up=tellK*(20+RN(sd)*16);
    for(let i=0;i<=12;i++){const u=i/12,ar=Math.sin(u*Math.PI);P.push([mixE(A.x-10,B.x-14,u)+Math.sin(u*8+sd)*5*ar,mixE(A.y,B.y,u)+3-ar*up*(.8+.2*Math.sin(t*6+sd+i*.4))-Math.abs(Math.sin(u*7+sd))*3+Math.sin(u*5+sd)*3*ar])}
    rac(P,11*(A.s+B.s)/2,4.5,Math.max(0,(488-Math.min(A.y,B.y))/150)*.5)}
  for(const i of ids){const Q=SL[i];if(Q.y>505)continue;const P=[];for(let j=0;j<=9;j++){const u=j/9;P.push([Q.x+10+u*92,Q.y+2+Math.sin(u*6+i)*3-Math.sin(u*3.1)*(4+tellK*12)])}rac(P,8,2,.35)}
  const peint=()=>{for(const [hz,L]of FA){HZ=hz;EG.faisceau(X,L,EG.BOIS,{r:1.3})}HZ=0};
  /* rien ne bouge dans le réseau tant qu'aucun sort ne part : une image à la taille exacte de l'écran, refaite si la vue ou la bande change */
  const m=X.getTransform(),key=[m.a,m.d,m.e,m.f,ids.join()].join('|');if(tellK||m.b||m.c||key!==RZ.vu){RZ.vu=key;peint()}else{if(RZ.key!==key){RZ.key=key;const x0=Math.max(0,Math.floor(400*m.a+m.e)),y0=Math.max(0,Math.floor(380*m.d+m.f)),x1=Math.min(X.canvas.width,Math.ceil(1000*m.a+m.e)),y1=Math.min(X.canvas.height,Math.ceil(530*m.d+m.f)),cv=RZ.cv||(RZ.cv=document.createElement('canvas'));cv.width=Math.max(1,x1-x0);cv.height=Math.max(1,y1-y0);RZ.x=x0;RZ.y=y0;const X0=X;X=cv.getContext('2d');X.setTransform(m.a,0,0,m.d,m.e-x0,m.f-y0);peint();X=X0}X.save();X.setTransform(1,0,0,1,0,0);X.drawImage(RZ.cv,RZ.x,RZ.y);X.restore()}
  if(rg>.05){X.save();X.globalAlpha*=rg*(.5+.4*beat(t));X.strokeStyle='#b9cf5a';X.lineWidth=1.6;X.lineCap='round';X.beginPath();for(const L of FA.values())for(const [P]of L)P.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();X.restore()}}
const puff=(x,y,u,s)=>{if(u<=0||u>=1)return;for(let i=0;i<7;i++){const a=i*.9+RN(i)*2,d=ez(u)*(26+RN(i+4)*34)*s,sg=Math.cos(a),r=(5+u*11)*s*(.7+RN(i+9)*.5);X.save();X.globalAlpha*=.5*(1-u)*(1-u*.3);X.fillStyle='#1d2a1c';X.beginPath();X.ellipse(x+sg*d,y-u*16*s-RN(i+2)*8*s,r*1.3,r,0,0,TAU);X.fill();X.fillStyle='#56683f';X.beginPath();X.ellipse(x+sg*d+r*.2,y-u*16*s-RN(i+2)*8*s-r*.3,r*.8,r*.55,0,0,TAU);X.fill();X.restore()}};
/* cuisson d'avance : pendant l'entrée, puis au début du combat, les pièces des neuf égarés, de leurs villageois et des sorts sont préparées une à une (PREP.ms par image, pour ne pas saccader) ;
   refaite si la taille de l'écran change ou si les calques ont été libérés */
const PREP={ms:5,k:0,n:0,plein:false};
function prepare(t){const K=ctxMain.canvas.width/W,G0=P1.groups[0],ordre=G0.concat([0,1,2,3,4,5,6,7,8].filter(i=>!G0.includes(i)));
  if(PREP.k!==K||PREP.plein&&!EG.M.size){PREP.k=K;PREP.n=0;PREP.plein=false}if(PREP.plein)return;
  const t1=performance.now()+PREP.ms;while(PREP.n<=ordre.length){const n=PREP.n,i=ordre[n],reste=t1-performance.now();if(reste<=0)return;
    if(!EG.amorce(reste,()=>{X.scale(K,K);if(i==null){SO.amorce();return}const Q=SL[i],r=K*Q.s*SZ[i]*EKH*(S.mode==='intro'&&n<G0.length?1.25:1);HZ=hzE(Q);
      for(const o of[{},{tw:.5,rage:1,mo:.99},{tw:.5,rage:1}])EG.egare(Object.assign({id:i,k:i,t,res:r},o));
      villageois(X,0,0,Q.s*1.25*.98,t,{id:'p'+i,k:i,drap:EG.N9[i].drap,still:1,ph:0})}))return;
    PREP.n++}
  PREP.plein=true}
