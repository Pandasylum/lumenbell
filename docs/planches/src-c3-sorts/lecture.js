/* ---- le geste que l'image donne envie de faire (Kevin, 23 déc. 2026) : la liane se tape, la charge et le brame se tiennent jusqu'au choc ; plus de boule, plus de relâcher ---- */
const LEC=(()=>{const A={},w=(u,a,b)=>cl((u-a)/((b-a)||1),0,1),bz=(P,n)=>{const R=[];for(let i=0;i<=22&&i<=n;i++)R.push(bzAt(P[0],P[1],P[2],i/22));if(n<22)R.push(bzAt(P[0],P[1],P[2],n/22));return R};
/* la liane : base, courbure, pointe. Elle sort droite, se cabre loin en arrière, claque sur le bouclier, rebondit et reste dressée */
const B=[CX-250,GYW+8],PO={pousse:[[448,250],[372,176]],arme:[[352,206],[548,128]],vol:[[404,40],[420,196]],coup:[[404,120],[SHIELD[0]+14,SHIELD[1]-4]],saut:[[440,60],[392,150]],repos:[[436,110],[352,196]]};
const mel=(a,b,k)=>[L2(a[0],b[0],k),L2(a[1],b[1],k)];
const apres=d=>{let p=mel(PO.coup,PO.saut,ez(w(d,.05,.24)));if(d>.24)p=mel(PO.saut,PO.repos,sm(w(d,.24,.62)));const z=Math.sin(d*22)*16*Math.exp(-d*4.5);return[p[0],[p[1][0]+z,p[1][1]+z*.4]]};
/* S = les instants des coups : chaque coup se lit pareil, elle se cabre en arrière puis claque */
A.pose=(lt,S,T)=>{let n=0;while(n<S.length&&lt>S[n])n++;const pr=n?S[n-1]:null,b=S[n],o=Math.sin(T*1.6)*5;let p=pr==null?mel(PO.pousse,PO.pousse,0):apres(lt-pr);
  if(b==null)return[B,p[0],[p[1][0]+(lt-pr<.05?0:o),p[1][1]]];
  const arm=ez(w(lt,Math.max(b-.5,pr==null?0:pr+.12),b-.16)),v=w(lt,b-.13,b);if(lt>=b-.13){const q=v*v;p=q<.5?mel(PO.arme,PO.vol,q*2):mel(PO.vol,PO.coup,q*2-1);return[B,p[0],p[1]]}
  p=mel(p,PO.arme,sm(arm));if(arm>=1)p=[p[0],[p[1][0]+Math.sin(lt*60)*2.5,p[1][1]]];return[B,p[0],[p[1][0]+o*(1-arm),p[1][1]]]};
A.repos=(T,n)=>bz([B,PO.repos[0],[PO.repos[1][0]+Math.sin(T*1.6)*5,PO.repos[1][1]]],22*n);
A.pointe=PO.repos[1];
A.liane=(c,lt,T,S,fin)=>{const g=ez(w(lt,S[0]-.95,S[0]-.5)),s=sm(w(lt,fin,fin+.5));if(g<=0||s>=1)return;const P=A.pose(lt,S,T);
  /* la traînée du claquement : trois positions passées, de plus en plus pâles */
  for(const b of S)if(lt-b>-.1&&lt-b<.06)for(let k=3;k>0;k--){const q=bz(A.pose(Math.min(lt,b)-k*.022,S,T),22);c.save();c.globalAlpha*=.13*(4-k);BN.rub(c,q,[12,10,7,4.5,1],BN.EO,{n:1,seed:52,li:.4});c.restore()}
  SN.rameau(c,bz(P,22*g*(1-s)),1,T,0);SN.motte(c,B[0],GYW+7,Math.min(1,g*4)*(1-s),70,17);
  S.forEach((b,j)=>{const d=lt-b;if(d>=0&&d<.7)for(let i=0;i<9;i++){const r=rnd(300+i+j*20),x=r(),y=r(),z=r();leaf(c,SHIELD[0]+14+(x-.35)*250*d,SHIELD[1]-10-y*170*d+330*d*d,8+z*4,z*6+d*9,LEAF[i%4])}})};
/* la charge : après le choc il reste contre le Veilleur, se cabre, puis abat ses bois ; c'est ce coup que l'on tape */
A.coup=(lt,Q,o)=>{const b=Q.C[0][1],f=Q.f[0];if(f==null||lt<b+.28)return o;const arm=ez(w(lt,b+.28,f-.2)),fr=Math.pow(w(lt,f-.14,f),2),le=arm*(1-fr),mo=sm(w(lt,f+.16,f+.7)),re=sm(w(lt,f+.35,f+1.5)),k=w(lt,b+.28,b+.42);
  const low=lt<f?Math.max(1-sm(w(lt,b+.28,b+.6)),fr):1-mo,x=lt<f?lerp(lerp(CX-34,CX+10,arm),CX-86,fr):lerp(CX-86,CX,re),hop=Math.sin(fr*Math.PI);let feet;
  if(lt<f+.35)feet={fn:[-122-30*le,-112*le],ff:[-80-34*le,-90*le],hn:[118-14*le,-20*hop],hf:[154-14*le,-9-14*hop]};else feet=re<1?BN.foulee(.1+Math.abs(x-(CX-170))/.84/72,22*Math.min(1,re*8,(1-re)*8),1,true):{};
  return Object.assign(o,{x:lerp(o.x,x,k),neck:lerp(o.neck,-.9*low+.3*le,k),head:lerp(o.head,-.45*low+.26*le,k),pitch:lerp(o.pitch,-.06*low+.3*le-.05*bump(lt,f-.02,f+.05,f+.4),k),jaw:.75*le,ear:le,feet,gal:0,run:false})};
/* ---- ce qui nous entoure tourne vraiment (Kevin, 23 déc., 15 h 55) : une orbite vue un peu d'en haut. z = -1 au plus loin (plus petit, plus sombre, peint AVANT le Veilleur), 1 au plus près (plus grand, peint APRÈS) ---- */
const AP=.3,orb=(a,R,h)=>{const z=Math.sin(a);return[VX+6+Math.cos(a)*R*(1+.07*z),GYW-h+z*R*AP,z]},prof=z=>1+.42*z;A.dos=0;
/* la fumée de la vesse géante : crachée d'un jet, elle fait le tour du Veilleur et roule en anneau, haute derrière lui, basse devant. Tenue : la boule avale ce qui passe à sa portée */
const TON=[[[0,'#5f5a47'],[.2,'#7d785c'],[.46,'#969175']],[[0,'#756e55'],[.18,'#a09a7d'],[.43,'#bcb797']],[[0,'#877f63'],[.16,'#b4ae90'],[.4,'#d6d1b0']]];
const banc=(c,L,ton)=>{if(!L.length)return;for(const [o,col]of ton){c.fillStyle=col;c.beginPath();for(const b of L){const q=b[2]*(1-o),X=b[0]+b[2]*o*.45,Y=b[1]-b[2]*o*.95;c.moveTo(X+q,Y);c.arc(X,Y,q,0,TAU)}c.fill()}};
const tour=u=>4.4*u+3.6*(1-Math.exp(-4.2*u));
A.fumee=(c,lt,x0,G1,ti,dos)=>{const st=vstOf(ti),ch=st&&st.ch!=null?st.ch:99;if(lt<G1||lt>=ti)return;const N_=132,G=[[],[],[]],sr=ch<99?0:sm(w(lt,G1+.85,ti));
  if(dos){const k=sm(w(lt,G1+.1,G1+.6))*(1-sm(w(lt,ch+.2,ch+.7)));if(k>0){c.fillStyle='rgba(6,10,14,'+.34*k+')';c.beginPath();c.ellipse(VX+6,GYW+7,DOME+52,(DOME+52)*AP,0,0,TAU);c.fill()}}
  /* un serpent de fumée qui sort de la vesse : la tête mène, le reste suit à distance fixe, l'anneau se ferme quand elle a fait le tour. Trois sortes de bouffées : le gros du banc, les bourrelets du dessus, les flocons qui s'échappent */
  const tete=tour(lt-G1);
  for(let i=0;i<N_;i++){const r=rnd(820+i*3),e=r(),q=r(),y=r(),m=i%6===5,g=i%3===0;let a=tete-TAU*i/N_,av=0;if(ch<99){const a0=tour(ch-G1)-TAU*i/N_;if(a0<=0)continue;const d=((TAU*8-a0)%TAU)/TAU,D=.1+.46*d,v=(lt-ch)/D;a=a0+d*TAU*Math.min(1,v);av=w(lt,ch+D-.03,ch+D+.13)}if(a<=0||av>=1)continue;const u=a/7;a+=(q-.5)*.16;const paq=.5+.5*Math.sin(TAU*i/N_*5+1.3),R=(m?DOME+46+e*34:DOME+22+e*32)*(1-.3*sr),z0=Math.sin(a),hh=((m?46+y*90:g?y*26:14+y*(44+62*paq))*lerp(.42,1.25,Math.pow((1-z0)/2,.8))+5*Math.sin(lt*2.6+i))*sm(w(u,0,.35)),O=orb(a,R,hh),s=sm(w(u,0,.2));
    let p=[lerp(x0,O[0],s),lerp(GYW-38,O[1],s)],rr=(m?3+q*6:g?15+q*7+7*paq:9+q*9+7*paq)*(1+.26*O[2])*(m||O[2]>0?1:1+.55*-O[2])*Math.min(1,u*7)*(1+.07*Math.sin(lt*3+i*1.7)),z=O[2];
    if(av>0){const k=ez(av);p=[lerp(p[0],BALL[0],k),lerp(p[1],BALL[1],k)];rr*=1-.8*k;z=1}
    if((z<0)!==!!dos||rr<1)continue;G[z<-.3?0:z<.3?1:2].push([p[0],p[1],rr])}
  if(dos){banc(c,G[0],TON[0]);banc(c,G[1],TON[1])}else{banc(c,G[1],TON[1]);banc(c,G[2],TON[2])}};
A.spore=(i,t,V,x0,G1,ti)=>{const R=V.rr[i],u=t-G1-.5*R[0];if(u<=0)return[x0,GYW-38,0,V.sz[i],0,1];const a=tour(u)*1.12+R[1],z0=Math.sin(a),O=orb(a,(DOME+34+R[2]*46)*(1-.3*sm(w(t,G1+.9,ti))),(12+R[3]*165)*sm(w(u,0,.4))*lerp(.3,1,(1-z0)/2)),s=sm(w(u,0,.2));return[lerp(x0,O[0],s),lerp(GYW-38,O[1],s),0,V.sz[i]*prof(O[2])*.9,.95*Math.min(1,u*6),O[2]]};
/* l'essaim : il quitte la ramure en ruban, passe devant le Veilleur, file derrière lui, et tourne sur trois étages ; il se resserre en accélérant */
const vol=(i,t,V,E0,E1)=>{const R=V.rr[i],b=i%3,n=Math.floor(i/3)/10,fe=sm(w(t,E0+.15,E1)),d=t-E0+1.05,a=-.15+(n+(R[2]-.5)*.05)*TAU+b*.7+3.5*d+1.1*Math.max(0,d-.9)*Math.max(0,d-.9);
  return orb(a,([140,128,106][b]+R[0]*20+Math.sin(t*3.1+i*2.3)*6)*(1-.34*fe),[24,82,142][b]+(R[1]-.5)*30+Math.sin(t*2.4+i)*6)};
const pris=(i,t,E0)=>{const n=((i*7)%30)/30;return sm(w(t,E0-1.05+n*.42,E0-.5+n*.42))};
A.essaim=(i,t,V,h,E0,E1)=>{const v=pris(i,t,E0),q=vol(i,t,V,E0,E1),m=Math.sin(v*Math.PI),z=v>.55?q[2]:1;
  return[lerp(h[0],q[0],v)-14*m,lerp(h[1],q[1],v)-46*m,0,lerp(4.3,8.6*prof(q[2]*.95),v),h[2]*(.85+.15*Math.sin(t*6+i))*lerp(1,.86+.14*q[2],v),z]};
/* la traînée de chaque luciole le long de son orbite : c'est elle qui fait lire le tour */
A.trainee=(c,lt,E0,E1,dos)=>{const V=vset('luc+',{mat:'fly',N:30,seed:14}),st=vstOf(E1),ch=st&&st.ch!=null?st.ch:99,f=1-sm(w(lt,ch,ch+.22));if(f<=0||lt<E0-.8||lt>=E1)return;c.lineCap='round';
  for(let i=0;i<30;i++){const v=pris(i,lt,E0);if(v<.9)continue;const P=[0,1,2,3].map(k=>vol(i,lt-k*.03,V,E0,E1)),z=P[0][2];if((z<0)!==!!dos)continue;const k=prof(z);
    for(let j=0;j<3;j++){c.strokeStyle='rgba(203,231,102,'+(.34-.1*j)*f*(z<0?.6:1)*(v-.9)*10+')';c.lineWidth=(2.6-.7*j)*k;c.beginPath();c.moveTo(P[j][0],P[j][1]);c.lineTo(P[j+1][0],P[j+1][1]);c.stroke()}}};
/* le vent qui porte les feuilles : de longs traits effilés couchés sur l'orbite */
A.vents=(c,lt,H,dos)=>{H.forEach(([a,b],w2)=>{const st=vstOf(b),ch=st&&st.ch!=null?st.ch:99,f=sm(w(lt,a-.55,a-.1))*(1-sm(w(lt,ch+.1,ch+.55)))*(1-w(lt,b-.05,b+.1));if(f<=0)return;
  for(let i=0;i<11;i++){const r=rnd(77+i*5+w2),e=r(),q=r(),y=r(),a0=i/11*TAU+e*.5+lt*(4.6+q),R=DOME+34+e*34,h=10+((i*4)%11)/11*160,L=.75+q*.5,n=9,up=[],dn=[];
    for(let k=0;k<=n;k++){const g=a0-L*k/n,O=orb(g,R,h+k*1.5);if((O[2]<0)!==!!dos){if(up.length)break;continue}const t=Math.sin(Math.PI*Math.min(1,k/n*1.15+.02))*(2+2.2*prof(O[2]));up.push([O[0],O[1]-t*.5]);dn.push([O[0],O[1]+t*.5])}
    if(up.length<2)continue;c.fillStyle='rgba('+(dos?'122,128,104,':'232,204,142,')+(dos?.42:.72)*f+')';c.beginPath();up.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));dn.reverse().forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fill()}})};
/* la ronde de feuilles : le grand cercle se referme en tourbillon autour de lui */
A.ronde=(i,t,V,w2,a,b)=>{const R=V.rr[i],lift=w(t,V.tb[i],V.tb[i]+.55),tg=ez(w(t,w2?a-.5:.55,a-.02)),an=i*2.39996+R[0]*.5+3.1*t+1.6*Math.max(0,t-a+.5),z=Math.sin(an),Q=lerp(300,DOME+30+R[3]*34,tg),h=(14+R[2]*165)*lerp(1,.86,tg),l=Math.min(1,lift*1.3),
  x=lerp(w2?VX+Math.cos(an)*360:STX-200+R[3]*300,VX+6+Math.cos(an)*Q,sm(l)),y=lerp(GYW+4,GYW-h+z*Q*lerp(.1,AP,tg),sm(l));return[x,y,an*2+i,V.sz[i]*1.5*lerp(1,prof(z),l*(.4+.6*tg)),1,l>.6?z:1]};
/* le vent sur le dôme : l'air vient de la gueule, s'écrase sur le dôme, glisse par-dessus et s'en va ; l de 0 (bas) à 1 (haut) ; v = .6 au contact */
const vent=(v,l,e)=>{const t0=-.16-1.42*l,R=DOME+7+e,C=t=>[VX+Math.cos(t)*R,GYW+Math.sin(t)*R],q=C(t0);if(v<.6){const u=v/.6;const M=CTN.gueule||MOUTH;return bzAt(M,[lerp(M[0],q[0],.5)-26-34*Math.sin(l*Math.PI),lerp(M[1],q[1],.5)-96+176*(1-l)],q,u)}
  const u=(v-.6)/.4,t=lerp(t0,-2.45,Math.min(1,u*1.05)),p=C(t),k=Math.max(0,u-.55)*150;return[p[0]-k,p[1]-k*.25]};
const veine=(c,v,l,e,L,W_,al)=>{const a=Math.max(0,v-L),b=Math.min(1,v);if(b-a<.03||al<=0)return;const Q=[],U=[],D=[];for(let i=0;i<=16;i++)Q.push(vent(a+(b-a)*i/16,l,e));Q.forEach((q,i)=>{const p=Q[Math.max(0,i-1)],n=Q[Math.min(16,i+1)],h=Math.hypot(n[0]-p[0],n[1]-p[1])||1,z=W_*Math.sin(i/16*Math.PI)*.5;U.push([q[0]-(n[1]-p[1])/h*z,q[1]+(n[0]-p[0])/h*z]);D.push([q[0]+(n[1]-p[1])/h*z,q[1]-(n[0]-p[0])/h*z])});
  c.fillStyle='rgba(222,230,208,'+al+')';c.beginPath();U.concat(D.reverse()).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill()};
A.souffle=(c,lt,Q,from)=>{const BG=Q.big,st=vstOf(BG),pris=st&&st.ch!=null&&!st.res&&lt>=st.ch,f0=from-.75,f1=BG-.05;
  /* le souffle ne s'arrête jamais entre deux rafales : c'est lui qui dit de tenir */
  for(let i=0;i<20;i++){const r=rnd(400+i),ph=r(),l=(i*.618)%1,e=r()*26,z=6+r()*4,sp=1.05+.3*r(),u=((lt*sp+ph)%1),tb=lt-u/sp;if(tb<f0||tb>f1)continue;let p=vent(u,l,e),f=1-w(u,.86,1);if(pris){const k=sm(w(u,.4,.8)),an=lt*VT.spin+i+k*5,R=(1-k)*70+14;p=[lerp(p[0],BALL[0]+Math.cos(an)*R,k),lerp(p[1],BALL[1]+Math.sin(an)*R*.8,k)];f=1-w(u,.72,.82)}leaf(c,p[0],p[1]+Math.sin(lt*8+i)*4,z*Math.min(1,u*6)*f,u*9+i,LEAF[i%4])}
  for(let k=0;k<4;k++){const u=((lt*1.2+k*.27)%1),tb=lt-u/1.2;if(tb<f0||tb>f1)continue;veine(c,u*1.2,.12+k*.26,4+k*5,.3,4.5,.2*(1-w(u,.8,1)))}
  /* les rafales, puis la grande */
  Q.w.concat([BG]).forEach((ti,j)=>{const big=ti===BG,d=lt-(ti-(big?1.05:.75)),v=d/.75*.6;if(d<0||d>1.35)return;for(let k=0;k<(big?7:4);k++)veine(c,v*1.02-.02*k,(k+.5)/(big?7:4),big?k*4:k*3,.42,big?15:9,(big?.5:.38)*(1-w(d,.95,1.3)));
    });
  /* le vortex : les feuilles des rafales y sont happées et la boule grossit tant qu'on tient  ; pleine, elle se fend : on relâche, elle éclate */
  const GU=Q.w.filter(t=>t>=from-1e-6).concat([BG]),ns=GU.length-1,gOf=i=>Math.min(ns,Math.floor(i/13)),lead=g=>g===ns?1.05:.75;
  vortex(c,lt,'brame+',{mat:'gust',N:13*ns+30,seed:16,a:from,b:BG,birth:i=>GU[gOf(i)]-lead(gOf(i))+((i*.37)%1)*(gOf(i)===ns?.5:.3),te:i=>gOf(i)<ns?GU[gOf(i)]+.3:99,
    nat(i,t,V){const R=V.rr[i],g=gOf(i),big=g===ns,t0=V.tb[i],q=(t-t0)/.75*.6,u=cl(q,0,1);if(q>=1)return[0,0,0,0,0];const p=vent(u,(i*.618+.3*g)%1,R[0]*R[1]*(big?70:34)),s=Math.sin(Math.min(1,u/.6)*Math.PI);
      return[p[0]+(R[2]-.5)*20,p[1]+(R[3]-.5)*(big?96:52)*s,q*13+i,V.sz[i]*Math.min(1,.15+q*9),1-w(q,.9,1)]}})};
/* la charge : les bois s'écrasent sur le dôme, toutes les fleurs sautent d'un coup ; elles roulent par-dessus le dôme ou retombent devant lui */
A.fleurs=(lt,b)=>1-.88*ez(w(lt,b,b+.1))*(1-sm(w(lt,b+1,b+2.5)));
A.choc=(c,lt,b)=>{const d=lt-b;if(d<0||d>1.5)return;const P=[VX+DOME+4,GYW-62];shards(c,P[0],P[1],d,16,['#c9bd94','#8a7f61','#5a4630'],300,31,-.5,2.6);if(d<.12){c.fillStyle='rgba(255,236,170,'+.5*(1-d/.12)+')';c.beginPath();c.arc(P[0],P[1],30,0,TAU);c.fill()}
  for(let i=0;i<46;i++){const r=rnd(600+i),a=r(),b1=r(),z=5.5+r()*3.5,t=r();let p,al=1-w(d,.95+.4*t,1.1+.4*t);if(al<=0)continue;
    if(i%2){const u=ez(w(d,0,.9+.4*t)),an=lerp(-.35-.3*a,-1.15-1.75*b1,u),R=DOME+8+a*34+10*Math.sin(d*7+i),h=Math.max(0,d-.45-.4*t);p=[VX+Math.cos(an)*R-60*h,GYW+Math.sin(an)*R+150*h*h+Math.sin(d*5+i)*8*h]}
    else{const an=-1.25+(a-.5)*2.2,v=130+b1*230;p=[P[0]+Math.cos(an)*v*Math.min(d,.5)*1.2+Math.sin(d*5+i)*10*d,Math.min(GYW+16+t*14,P[1]+Math.sin(an)*v*d+260*d*d)]}
    c.save();c.globalAlpha*=al;SN.petale(c,p[0],p[1],z,d*(4+t*5)+i,i);c.restore()}};
return A})();
