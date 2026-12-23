/* ---- rages de la phase III : rugissement, coups portés de tout le corps, foudre reçue. Temps du jeu (SP.p3a / SP.p3b, CT) ---- */
{const env=(v,a,h,d)=>v<=0?0:v<a?1-Math.pow(1-v/a,3):v<h?1:1-sm(w(v,h,d)),Zr=(M)=>M.concat([[99,0,0]]);
A_.nm=null;A_.ca=999;
/* la souche rugit : elle se tasse, arrache ses deux poings du sol, les abat, et le cri part avec le choc */
const RUG=(u,D)=>{const c=.4*D,g=sm(w(u,0,.24*D))*(1-w(u,c-.05,c+.02)),e=env(u-c,.06,.5*D,.62*D),M=s=>Zr([[0,0,0],[.07*D,-10*s,2,0,.2],[.27*D,20*s,-104,2,1],[c-.07,24*s,-112,0,1],[c,0,2,1,.15],[c+.02,0,2]]);
  return{L:su(M(1),u),R:su(M(-1),u),penche:.05*g-.085*e+.02*Math.sin(u*27)*e,tasse:.035*g+.03*e-.06*bmp(u-c,.04,.2),choc:[[c,-264,1.5],[c,268,1.5]],tremble:1*g+4.2*e,seve:.3*g+.9*e,jaw:.2*g+e}};
/* un coup : elle se penche du côté opposé, puis tombe dedans */
const COUP=(lt,Q)=>{let p=0,t=0,z=0;for(const [h,s,f]of Q){const a=bmp(lt-h+.5,.36,.12),b=env(lt-h+.03,.06,.12,.46);p+=s*f*(.06*a-.1*b);t+=f*(.035*a-.05*b);z+=2.4*f*env(lt-h,.02,.05,.3)}return{p,t,z}};
/* la foudre : bras levés pour se couvrir, puis arrachés vers le ciel, second éclair, et ils retombent */
const FD=(u,s,one)=>{const h=CT.hit,H2=h+CT.b2,M=q=>Zr([[0,0,0],[h-.62,0,0],[h-.24,(q>0?92:-92),-196,2,.9],[h-.02,(q>0?104:-104),-214,0,1],[h+.08,-q*36,-236,2,1],[H2-.02,-q*26,-214,0,1],[H2+.08,-q*64,-250,2,1],[H2+.36,-q*56,-214,0,.7],[H2+.62+(q<0?.12:0),0,2,1,.1],[H2+.9,0,0]]);
  const e=env(u-h,.05,.26,.36),f=env(u-H2,.05,.24,.7),r=bmp(u-H2-.6,.16,.6);
  return{L:su(M(1),u),R:su(M(-1),u),penche:.05*sm(w(u,h-.6,h-.1))*(1-w(u,h-.02,h+.03))+s*(.12*e+.15*f)+.07*r,tasse:-.03*bmp(u-h+.5,.4,.12)+.06*e+.07*f-.075*bmp(u-H2-.6,.07,.4),choc:[[H2+.62,-264,1.5]].concat(one?[]:[[H2+.74,268,1.5]]),tremble:4.5*e+5*f,seve:0,jaw:.7*Math.max(e,f)+.2*r}};
const EV={rage1s:R=>[[R.fists[0],1,1.1],[R.fists[1],-1,1],[R.port[0]-.6,1,.5],[R.roots[0],-1,1],[R.roots[1],1,1]],
 rage2s:R=>R.slamL.map(t=>[t,1,1.1]).concat(R.slamR.map(t=>[t,-1,1.1]),[[R.port-.6,1,.5],[R.trap,-1,1.2]]),
 ults:R=>[[R.hold[0][1]-.25,1,1.5],[R.port-.75,1,1.4]].concat(R.roots.map((t,i)=>[t-.1,i%2?-1:1,.95]),[[R.hold[1][1],1,1.25]])};
/* dernier assaut : il ne lui reste qu'un bras, il s'en sert pour tout : il l'enfonce pour les racines, pousse le porteur, martèle le sol, puis balaie */
const BU=(lt,R)=>{const a=R.hold[0][0],b=R.hold[0][1],p=R.port-1,M=[[0,0,0],[.9,-14,-92,2,1],[1.15,-14,-98,0,1],[1.36,0,2,1,.1],[a,0,4],[b-.5,26,-126,2,1],[b-.2,30,-134,0,1],[b-.06,0,3,1,.1],[b+.3,0,0],[p-.45,0,0],[p-.05,48,-104,2,1],[p+.12,54,-108,0,1],[p+.26,-64,-34,1,.9],[p+.46,-68,-30,0,.8],[p+.8,0,0,0,.4],[99,0,0]];return su(M,lt)};
/* poing abattu au sol : il descend en arc par-dehors (tout droit, il passait contre l'épaule et le bras se retournait) */
const ARC={rage1s:R=>[[R.fists[1],'R'],[R.roots[0],'R'],[R.roots[1],'L']],rage2s:R=>R.slamR.concat([R.trap]).map(t=>[t,'R'])};
/* o : ce que la scène du jeu demande (bras déjà en mouvement) ; rend ce qu'attend sceneStump */
A_.souR=(lt,T,o,A)=>{const g=GS(),nm=A_.nm,fx=A_.ca<900?lt-A_.ca:-1;let q;
  if(EV[nm]){const R9=dk3(T3[nm]),c=COUP(lt,EV[nm](R9));q={L:nm==='ults'&&lt<R9.port+.2?BU(lt,R9):[0,0],R:[0,0],penche:c.p,tasse:c.t,tremble:c.z,seve:0,jaw:0,choc:nm==='ults'?[[1.36,-264,1.4],[R9.hold[0][1]-.06,-264,1.5]]:[]};
    if(nm!=='ults'&&fx>CT.hit-.7){const d=FD(fx,nm==='rage2s'?-1:1,nm==='rage2s');d.penche+=c.p;d.tasse+=c.t;d.t0=A_.ca;q=d}}
  else if(g.roar&&!nm){lt=T-g.roar.t0;q=RUG(lt,g.roar.t1-g.roar.t0)}else return null;
  if(ARC[nm])for(const [t,n]of ARC[nm](dk3(T3[nm]))){const a=A[n],d=w(lt,t-.65,t-.45),b=Math.sin(Math.PI*d*d)*(n==='L'?-1:1);if(a&&b){a.fi=[a.fi[0]+120*b,a.fi[1]];a.el=[a.el[0]+70*b,a.el[1]-30*Math.abs(b)]}}
  for(const n of['L','R']){const a=A[n];if(!a)continue;const m=q[n],s=n==='L'?-1:1,hv=cl(-m[1]/150,0,1);if(!m[0]&&!m[1])continue;a.fi=[a.fi[0]+m[0],a.fi[1]+m[1]];a.el=[a.el[0]+m[0]*.5+s*26*hv,a.el[1]+m[1]*.62];a.open=m[2]==null?a.open:mix(a.open,m[2],sm(w(hv,0,.2)));a.dir=[mix(a.dir[0],s*.25,hv),mix(a.dir[1],-1,sm(hv*1.6))]}
  const O=o.S||{},u=q.t0!=null?lt-q.t0:lt,vm=Math.max(O.vein||0,q.seve||0),S_={lean:(O.lean||0)*.4+q.penche*1.5,shake:(O.shake||0)+(q.tremble||0),jaw:Math.max(q.jaw||0,Math.min(.6,Math.abs(q.penche)*5))};if(vm)S_.vein=vm;if(q.jaw>.4)S_.trail=Math.max(O.trail||0,.5*q.jaw);
  return{A,S:S_,fin:S=>{S.bs=[S.bs[0]*(1-q.tasse*1.05),S.bs[1]*(1+q.tasse*1.5)]},sol:c=>q.choc.forEach(([t,x,f],i)=>{const v=u-t;if(v<0||v>.8)return;shards(c,STX+x,STY+8,v,Math.round(7*f),TE,130*f,i*7+3);SN.motte(c,STX+x,STY+10,Math.sin(Math.min(1,v/.4)*Math.PI)*.8*f,54,i+5)})}};
/* ---- le Cerf ---- */
const plus=(P,f)=>{P.feet=P.feet||{};for(const k in F0_){const b=P.feet[k]||[F0_[k][0]+(P.bx||0),F0_[k][1]];P.feet[k]=[b[0]+f[k][0]-F0_[k][0],b[1]+f[k][1]-F0_[k][1]]}},
 F0_={fn:[-122,0],ff:[-80,-9],hn:[118,0],hf:[154,-9]};
const ap=(u,Q)=>{const f={};for(const k in F0_){let x=0,y=0;for(const [t,d,X_,H]of Q[k]||[]){const q=w(u,t,t+d);if(q<=0)break;const a=x;x=mix(a,X_,sm(q));y=H*Math.sin(Math.PI*q)}f[k]=[F0_[k][0]+x,F0_[k][1]-y]}return f};
const ad=(P,o)=>{for(const k in o)P[k]=(P[k]||0)+o[k]};
/* il brame : tête basse, il gratte la terre, puis se dresse et le cri part vers le ciel */
A_.rugit=(P,T)=>{const r=GS().roar;if(!r)return P;const u=T-r.t0,D=r.t1-r.t0,c=.4*D,g=sm(w(u,0,.26*D))*(1-w(u,c-.1*D,c)),e=env(u-c+.02,.09,.46*D,.6*D),n=Math.sin(u*31)*e;
  ad(P,{neck:-.5*g+.3*e+.012*n,head:-.12*g-.5*e+.03*n,pitch:-.05*g+.09*e,drop:12*g-4*e,bx:16*g-8*e});P.jaw=.25*g+e;P.ear=Math.max(g,e);P.vein=.4*g+.8*e;
  plus(P,ap(u,{fn:[[.04*D,.13*D,-26,30],[.17*D,.1*D,10,3],[c-.06,.12*D,0,20]],hf:[[c-.04,.14*D,12,14],[.84*D,.12*D,0,8]]}));return P};
A_.cerR=(nm,P,lt,ca)=>{const R=dk3(T3[nm]),sweet=lt<ca+CT.hit;
  for(const t of R.raf||[]){const a=bmp(lt-t+.34,.2,.1),b=env(lt-t+.05,.06,.09,.3);ad(P,{bx:22*a-26*b,neck:.13*a-.1*b,head:.16*a-.12*b,pitch:.03*a-.045*b,drop:-4*a+9*b});P.jaw=Math.max(P.jaw||0,.5*b);P.ear=Math.max(P.ear||0,b);P.vein=Math.max(P.vein||0,.8*b)}
  for(const t of(R.stomps||[]).concat(R.stomp!=null?[R.stomp]:[])){const a=bmp(lt-t+.95,.34,.16),b=env(lt-t+.45,.06,.14,.5);ad(P,{bx:10*a-14*b,neck:.1*a-.16*b,head:-.08*a+.1*b,pitch:.085*a-.06*b,drop:-6*a+14*b});P.jaw=Math.max(P.jaw||0,.6*b)}
  if(nm!=='rage1c'){const k=bmp(lt-.55,.35,1.2);ad(P,{head:.1*Math.sin(lt*7)*k,neck:.05*Math.sin(lt*7+.7)*k});P.ear=Math.max(P.ear||0,k)}
  if(nm==='ultc')return P;const u=lt-ca,h=CT.hit,H2=h+CT.b2;if(u<h-.45)return P;
  /* la tornade monte sous lui : il piétine ; la foudre le dresse, le second éclair le secoue ; il s'écroule sur les genoux, puis se relève */
  const p=sm(w(u,h-.42,h-.12))*(1-w(u,h-.02,h+.04)),e=env(u-h,.06,.3,.42),f=env(u-H2,.05,.26,.56),l=env(u-H2-.4,.17,.5,1.15),z=Math.sin(u*64)*Math.max(e,f),v=u-h;
  const k0=v>0?1-sm(w(v,0,.12)):1;P.jaw=Math.max((P.jaw||0)*k0,e,f);
  ad(P,{neck:.14*p+.16*e+.24*f-.42*l,head:-.1*p-.36*e-.46*f+.2*l+.02*z,pitch:.02*p+.2*e+.13*f-.13*l,drop:-4*p-12*e-6*f+34*l,bx:8*p+24*e+30*f+16*l+2.5*z});P.ear=Math.max(p,e,f);P.eyes=v>0?1-.85*env(v,.05,1.1,1.75):1;
  plus(P,ap(u,{fn:[[h-.4,.14,8,24],[h-.2,.14,0,26],[h+.04,.2,30,64],[H2+.3,.16,-6,30],[H2+1.05,.24,0,24]],ff:[[h-.3,.14,8,20],[h+.02,.22,26,54],[H2+.34,.16,14,26],[H2+1.22,.24,0,20]],hn:[[h-.34,.14,8,14],[h+.1,.17,30,18],[H2+.9,.22,0,14]],hf:[[h-.24,.14,8,12],[h+.2,.17,30,16],[H2+1.08,.22,0,12]]}));return P}}
