/* ---------- l'entrée et la fin de l'Ancien (planche v5, 21 déc. 2026) ----------
   Entrée : le Veilleur tombe porté par sa cape, touche, plie, se relève ; la vue recule et l'Ancien arrive à pas lourds, puis hisse son ancre (gestes CA.haul, décalés de SH).
   Fin : l'ancre l'entraîne, une jambe lâche, il se retient au harpon, le harpon glisse, il s'écroule sur sa cloche ; ce qui se détache tombe de sa vraie place, rebondit, reste au sol. */
const CN2=(()=>{
const PI=Math.PI,sin=Math.sin,cos=Math.cos,exp=Math.exp,min=Math.min,max=Math.max,c1=v=>v<0?0:v>1?1:v,sm=k=>{k=c1(k);return k*k*(3-2*k)},sg=(t,a,d)=>c1((t-a)/d),mix=(a,b,k)=>a+(b-a)*k;
/* suite de clés lissées [t, valeur] */
const cle=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const[a,x]=K[i-1],[b,y]=K[i];return x+(y-x)*sm((t-a)/(b-a))}return K[K.length-1][1]};
const SH=1.55,LEN={in:8.9+SH,out:7.4};
const E={leaf:[.05,.4,1.95,.5],fall:{t:.42,d:1.3,ramp:.4,h:470},cam:{t:2.0,d:1.7,z:1.75},pas:{t:1.95,n:5,d:.72,u:.7,x:330,av:26,fin:.5}};
const LAND=E.fall.t+E.fall.d;
const leaf=t=>sm(sg(t,E.leaf[0],E.leaf[1]))*(1-sm(sg(t,E.leaf[2],E.leaf[3])));
/* chute : la cape se gonfle, la vitesse monte puis reste constante (deux fois plus douce que l'ancienne à l'arrivée) */
function drop(t){const F=E.fall,u=t-F.t;if(u<=0)return-F.h;if(u>=F.d)return 0;const V=F.h/(F.d-F.ramp/2);return-F.h+(u<F.ramp?V*u*u/(2*F.ramp):V*(u-F.ramp/2))}
function cam(t){const C=E.cam,k=sg(t,C.t,C.d),e=k*k*k*(k*(k*6-15)+10),z=mix(C.z,1,e),hw=W/(2*z),hh=H/(2*z),u=t-LAND,
    y=GY-52+drop(t+.10)+(u>0?10*exp(-8*u)*sin(u*20):0);
  return{z,vx:clamp(mix(226,W/2,e),hw,W-hw),vy:clamp(mix(y,H/2,e),hh,H-hh)}}
/* le Veilleur : porté par la cape, jambes qui cherchent le sol, puis genoux pliés, le bâton touche avec les bottes, il se relève */
function veilleur(t){const u=t-LAND;S.heroDY=drop(t);
  if(u>1.7){S.heroAnim=null;S.heroPose=null;S.heroDX=0;return}
  if(u<0){const a=sm(sg(t,E.fall.t,.45)),b=sm(sg(u,-.3,.3)),w=sin(t*7);
    S.heroPose=u<-.1?{staffA:mix(-1.78,-1.5,b),lean:0}:null;S.heroDX=-9*sin(PI*sg(t,E.fall.t,E.fall.d))*a;
    S.heroAnim={q:-.10*a+.12*b,iy:1.03-.05*b,ix:.99,tete:.16*a,souffle:0,cape:.12*a+.16*w*a,capeUp:.36*a+.06*sin(t*9)*a,vent:2.4,lampe:.22*w*a,pr:mix(-3,-7,b),lr:mix(11,3,b),an:mix(.55,.1,b),pv:mix(5,9,b),lv:mix(4,0,b),av:mix(.4,-.12,b),deux:.8,flamme:1.1};return}
  const p=cle(u,[[0,0],[.13,1],[.34,.94],[1.05,0]]),r=exp(-3.2*u);
  S.heroPose=null;S.heroDX=0;
  S.heroAnim={iy:1.0-.20*p,ix:1+.05*p,q:.30*p-.03*sin(c1((u-.7)/.7)*PI),tete:.24*p-.10*sm(sg(u,.75,.4))*(1-sm(sg(u,1.35,.35))),by0:0,souffle:0,pr:-8*p,pv:9*p,lr:0,lv:0,an:0,av:0,deux:min(1,p*1.4),til:.05*p,
    cape:.12*exp(-6*u)+.10*p,capeUp:.36*exp(-9*u),vent:1+1.6*r,lampe:.34*sin(u*11)*r,flamme:1+.5*exp(-5*u)}}
/* pas de l'Ancien : les pieds restent plantés, le corps passe par-dessus ; dernier petit pas pour se mettre d'aplomb */
function marche(t){const P=E.pas,X=P.x,q=X/P.n,T=t-P.t,i=max(0,min(P.n-1,Math.floor(T/P.d))),f=c1(T/P.d-i),z=P.n*P.d;
  const dx=T<=0?X:T>=z?0:X-q*(i+mix(f,sm(f),.75));
  const w=[X,X],lv=[0,0],rr=[0,0];
  for(let s=0;s<P.n;s++){const j=s%2,g=c1((T/P.d-s-.06)/(P.u-.06)),but=s===P.n-1?0:X-q*(s+1)-P.av;if(T/P.d<s)break;const a=w[j];w[j]=mix(a,but,sm(g));if(g<1){lv[j]=20*sin(PI*Math.pow(g,.85));rr[j]=-.16*sin(PI*2*g)}}
  if(T>z){const j=1-(P.n-1)%2,g=c1((T-z-.05)/(P.fin-.1));w[j]=mix(w[j],0,sm(g));if(g<1)lv[j]=11*sin(PI*g)}
  /* temps depuis le dernier appui */
  let app=-9;for(let s=0;s<P.n;s++){const a=(s+P.u)*P.d;if(T>=a)app=a}if(T>=z+P.fin-.05)app=z+P.fin-.05;const d=T-app,on=T>0&&T<z?1:0,sens=i%2?1:-1;
  return{dx,legs:[0,1].map(j=>({dx:w[j]-dx,dy:lv[j],r:rr[j]})),bb:(d<1?13*exp(-7*d)*sin(min(1,d*9)*PI/2+d*6):0)-5*sin(PI*c1(f/P.u))*on,
    sp:(-.055+.05*sin(PI*2*f))*on*sm(T/.3),ps:.13*sens*cos(PI*f)*on*-1,vx:on?-X/z*.8:0,n:T<P.u*P.d?0:1+Math.floor(T/P.d-P.u),j:i%2}}
const poussiere=(n,big)=>{for(let i=0;i<n;i++)addPart({x:Math.random()*W,y:-4,vx:(Math.random()-.5)*.25,vy:.2+Math.random()*.4,g:.28,t0:gt,life:1.4+Math.random()*.9,c:Math.random()<.25?'#6a5a48':'#9a8a76',r:big&&Math.random()<.3?3.5:1.6+Math.random()*1.4})};
/* souffle au sol : deux bouffées basses qui filent de chaque côté */
function souffle(x,y,k,w,a){if(k<=0||k>=1)return;const c=ctx,e=1-Math.pow(1-k,3);c.save();for(const s of[-1,1])for(let i=0;i<7;i++){const q=i/6,px=x+s*w*e*(.35+.65*q),r=(5+11*q)*(.6+.8*k),py=y-r*.45-10*k*q;c.fillStyle=`rgba(158,178,164,${a*.17*(1-k)*(1-.4*q)})`;c.beginPath();c.ellipse(px,py,r*1.7,r*.75,0,0,PI*2);c.fill()}c.restore()}
function sons(){if(CSFX['1:in2'])return;const s=CINE_P2.slung+SH,a=[[0,'rumble'],[.05,'hatchGroan'],[.1,'bilge'],[E.fall.t+.1,'whoosh'],[LAND,'step'],[E.pas.t,'anchorDrag'],[4.5+SH,'heart'],[s+.05,'draw'],[s+.75,'whoosh'],[s+1,'slam'],[s+1,'plant'],[s+1.05,'bellBig'],[CINE_P2.title+SH,'sting']];
  for(let i=0;i<E.pas.n;i++){const u=E.pas.t+(i+E.pas.u)*E.pas.d;a.push([u,'step'],[u+.04,'chainStep'])}CSFX['1:in2']=a;
  CSFX['1:out2']=[[M.ancre,'chainSlip'],[M.ancre+M.dA,'plant'],[M.jambe,'crackRun'],[M.glisse,'chainSlip'],[M.choc,'slam'],[M.choc,'plant'],[M.choc+.03,'bellBig'],[M.choc+.1,'rumble'],[M.toll,'tollLast'],[M.toll+.9,'hush'],[M.toll+1.5,'lanternHum']];
  CSHAKE_KEYS['1:in2']=1}
function entree(t){sons();cineSfx(t,'1:in2');const C=CINE_P2,t1=t-SH;veilleur(t);
  if(t>=LAND&&once('land')){S.shake=max(S.shake,6);for(let i=0;i<8;i++){const s=i%2?1:-1;addPart({x:HX+s*(6+Math.random()*18),y:GY-2,vx:s*(1+Math.random()*2.6),vy:-.4-Math.random()*1.3,g:.09,t0:gt,life:.5+Math.random()*.4,c:i%3?'#7f7a66':'#a89a78',r:.8+Math.random()*1})}}
  souffle(HX,GY+5,sg(t,LAND,.9),92,1);
  const m=marche(t),hk=CA.haul(t1);S.noAnchor=t1<C.slung;S.cineBras=hk.bras;S.walkLegs=t<E.pas.t+E.pas.n*E.pas.d+E.pas.fin+.1?m.legs:null;S.bodyBob=m.bb+hk.br;
  /* l'ancre en place, il lève le pied et l'abat : c'est ce coup qui fait trembler la cale */
  const k1=t1-C.slung,pi=k1<C.slam?cle(k1,[[.3,0],[.78,1],[.88,1]])*(1-Math.pow(sg(k1,.88,C.slam-.88),2)):0,ap=k1>=C.slam?exp(-5*(k1-C.slam)):0;
  if(k1>.3&&k1<C.slam+.5)S.walkLegs=[{dx:-14*sm(sg(k1,.3,.5)),dy:48*pi,r:.22*pi},{dx:0,dy:0}];S.bodyBob+=-5*pi+15*ap*Math.abs(cos((k1-C.slam)*9));
  const im=S.impT?exp(-3.4*(gt-S.impT)):0;S.cp={N:{},sp:m.sp+hk.lean*1.7+.10*pi-.09*ap,ps:m.ps+.16*pi+(t1>C.haul-.3&&t1<C.slung?-.34*cle(t1,[[C.haul-.3,0],[C.lift,1],[C.lift+.7,-.5],[C.slung,0]]):0),vx:m.vx,tete:-.05*sm(sg(t1,C.slung+1.05,.3))};
  if(m.n&&once('pas'+m.n)){S.shake=max(S.shake,m.n<=3?9+m.n*2.5:17);poussiere(22,true);const j=(m.n-1)%2,x=700+(j?52:-50)+330*(1-m.n/E.pas.n)-E.pas.av;S.cinePas={x,t:gt};burst(x,GY,14,'#8a7a6a',3,.6,.25)}
  if(S.cinePas)souffle(S.cinePas.x,GY+6,(gt-S.cinePas.t)/.8,110,.9);
  const q=AN16.q,main=q&&q.hF&&S.cineVu?{x:700+S.cineVu+q.hF[0],y:GY+q.hF[1]}:CA.farHand(m.dx,S.bodyBob,hk.bras);S.cineVu=m.dx||1e-6;
  if(t1<C.slung)CA.anchor(t1,main,false);
  if(t1>=C.lift&&once('haul')){S.shake=8;poussiere(20,false);burst(ANCHOR_FLOOR.x-120,GY,20,'#8a7a6a',4,.8,.3);MUSIC.fx('chainSlip')}
  if(t1>=C.slung&&once('slam'))S.threats.push({k:'slam',t0:gt,ti:gt+1,real:true,done:true,ls:.25});
  ctx.save();ctx.translate(m.dx,0);drawBoss1();ctx.restore();
  if(t1<C.slung)CA.anchor(t1,main,true);
  if(t1>=C.slung+C.slam&&once('imp')){const x=636;S.impX=x;S.impT=gt;S.shake=22;poussiere(70,true);burst(x,GY-6,50,'#cfeee6',8,1,.35);burst(x,GY,26,'#8a7a6a',5,1,.3)}
  if(S.impT){const u=gt-S.impT;souffle(S.impX,GY+8,u/1.2,300,1.3);if(u<.9){const e=1-Math.pow(1-u/.9,3);ctx.save();ctx.strokeStyle=`rgba(200,236,220,${.6*(1-u/.9)})`;ctx.lineWidth=1+7*(1-u/.9);ctx.beginPath();ctx.ellipse(S.impX,GY+6,30+430*e,4+34*e,0,PI*.04,PI*.96);ctx.stroke();ctx.restore()}
    if(u<1.6)S.heroAnim={iy:1-.10*exp(-3*u),q:-.10*exp(-4*u)*c1(u*9),deux:1-sm(sg(u,.9,.6)),cape:.55*exp(-2.6*u)*c1(u*8),capeUp:.25*exp(-3*u),vent:1.2+3*exp(-2.4*u),lampe:-.3*cos(u*10)*exp(-2.6*u)*c1(u*8)};else S.heroAnim=null}
  fadeAll(.5*(1-c1(t/2.6)),'12,9,6')}
function voile(t,k){if(k==='in'){fadeAll(1-sm(t/.45),0);title(t,CINE_P2.title+SH,PH[1].eye(),PH[1].boss(),CH_COL[2])}else fadeAll(sm((t-(LEN.out-1.15))/.8))}
/* ---- la fin ---- */
const M={ancre:.38,dA:.62,jambe:1.12,tient:1.55,glisse:1.95,choc:2.42,toll:4.15};
/* pièces : instant où elle lâche, repos au sol [x, y, angle] (repère de l'Ancien), dessin, centre de la pièce */
const CH={ep1:{t:M.choc+.05,o:[204,34,1.72],p:'epN',A:[0,-20],s:1.2},ep0:{t:M.choc+.42,o:[-236,52,-1.66],p:'epL',A:[0,-20],s:1},harp:{t:M.glisse+.06,o:[-262,14,PI+.07],p:'harpon',A:[-20,0],s:1},
  armUp:{t:M.choc+.95,o:[-66,30,1.25],p:'hautL',A:[0,36],s:1},armLow:{t:M.choc+.98,o:[-132,60,1.75],p:'basL',A:[0,46],s:1,main:1}};
const ORD=['armUp','harp','ep0','armLow','ep1'],G=1900;
function piece(id,t,N){const f=CH[id],[x1,y1,r1]=f.o,u=t-f.t;let n=N&&N[id];if(!n){if(u<2)return null;n={x:x1-1,y:y1-1,r:r1,s:f.s}}
  const a=n.r,ca=cos(a)*n.s,sa=sin(a)*n.s,x0=n.x-700+f.A[0]*ca-f.A[1]*sa,y0=n.y-GY+f.A[0]*sa+f.A[1]*ca,h=max(20,y1-y0),T=max(.24,Math.sqrt(2*h/G)),dr=((r1-a+PI)%(2*PI)+2*PI)%(2*PI)-PI,k=c1(u/T),v=u-T;
  let x,y,r;if(v<0){x=x0+(x1-x0)*.86*k;y=y0+(y1-y0)*k*k;r=a+dr*(.25*k+.6*k*k)}
  else{const b=min(18,h*.075),B=2*Math.sqrt(2*b/G),z=v/B,b2=b*.22,B2=2*Math.sqrt(2*b2/G),z2=(v-B)/B2;x=x1-(x1-x0)*.14*exp(-6.5*v);y=y1-(z<1?4*b*z*(1-z):z2<1?4*b2*z2*(1-z2):0);r=r1-dr*.15*exp(-5.5*v)*cos(v*12)}
  return{x:700+x,y:GY+y,r,s:n.s,T,v}}
function poser(id,p){const f=CH[id],c=ctx;AN16.memo();if(p.v>-.2){const k=sm(1+p.v*5);c.save();c.globalAlpha*=.55*k;c.fillStyle='#01080c';c.beginPath();c.ellipse(p.x,GY+f.o[1]+(id==='harp'?6:24),id==='harp'?120:id==='armUp'?40:56,id==='harp'?5:9,0,0,PI*2);c.fill();c.restore()}
  c.save();c.translate(p.x,p.y);c.rotate(p.r);c.scale(p.s,p.s);c.translate(-f.A[0],-f.A[1]);AN16.put2(c,f.p,p.r);if(f.main){c.translate(0,89);c.rotate(PI/2);AN16.put2(c,'poingL',p.r+PI/2)}c.restore()}
/* pose du corps à l'instant t */
function corps(t){const m=M,ch=t-m.choc,re=ch>0?exp(-5*ch):0;
  const bb=t<m.glisse?cle(t,[[m.ancre,0],[m.ancre+.3,5],[m.jambe,3],[m.jambe+.3,36],[m.jambe+.45,32],[m.glisse,38]]):t<m.choc?38+42*Math.pow((t-m.glisse)/(m.choc-m.glisse),2):80-7*re*Math.abs(sin(ch*13));
  const tr=t>m.tient-.2&&t<m.glisse?sin(t*46)*.008:0;
  const sp=cle(t,[[0,.05],[.3,.09],[m.ancre+.35,.20],[m.jambe,-.02],[m.jambe+.32,-.15],[m.glisse,-.13],[m.choc,-.20],[m.choc+.25,-.05],[m.choc+.9,-.10],[m.toll-.2,-.16],[m.toll+.8,-.185]])+tr;
  const ps=cle(t,[[0,0],[m.ancre+.3,-.34],[m.jambe+.3,.30],[m.glisse,.26],[m.choc,-.12],[m.toll,-.06]]);
  const tete=cle(t,[[0,.05],[m.ancre+.35,.24],[m.jambe+.3,-.10],[m.glisse,-.06],[m.choc-.05,.10],[m.choc+.14,-.30],[m.choc+.5,-.06],[m.toll-.35,-.16],[m.toll,-.02],[m.toll+.5,-.26],[m.toll+1.4,-.30]]);
  const legs=[{dx:cle(t,[[m.ancre,0],[m.jambe-.02,0],[m.jambe+.3,-34],[m.glisse,-34],[m.choc,-52]]),dy:0,r:0},{dx:cle(t,[[m.ancre+.1,0],[m.ancre+.45,24],[m.glisse,24],[m.choc,52]]),dy:9*sin(PI*sg(t,m.ancre+.1,.35)),r:0}];
  /* main proche : elle s'ouvre, part en avant, puis se pose au sol et porte le poids */
  const hN=[cle(t,[[0,150],[m.ancre+.3,186],[m.jambe+.3,92],[m.glisse,104],[m.choc,176],[m.choc+.8,170],[m.toll+.9,178]]),cle(t,[[0,-80],[m.ancre+.3,-150],[m.jambe+.3,-96],[m.glisse,-84],[m.choc,-14],[m.toll+.9,-8]])];
  /* harpon planté : sa pointe tient, puis glisse vers le Veilleur */
  const an=cle(t,[[0,2.13],[m.ancre+.35,2.25],[m.jambe+.3,1.80],[m.glisse-.05,1.84],[m.glisse+.2,2.5]]),px=cle(t,[[0,-248],[m.glisse-.05,-248],[m.glisse+.2,-306]]),libre=t>=CH.harp.t;
  const hF=libre?[cle(t,[[CH.harp.t,-206],[m.choc,-168],[m.choc+.9,-162]]),cle(t,[[CH.harp.t,-96],[m.choc,-44],[m.choc+.9,-40]])]:[px-cos(an)*138,-6-sin(an)*138];
  return{bb,legs,p:{sp,ps,tete,hN,wN:sm(sg(t,.1,.5)),main:cle(t,[[0,.5],[m.ancre+.3,.05],[m.jambe+.3,.7],[m.glisse,.8],[m.choc-.1,.1],[m.toll,.22]]),hF,wF:sm(sg(t,0,.3)),hang:libre?mix(2.13,1.7,sg(t,CH.harp.t,.4)):an,
    eN:cle(t,[[m.ancre,0],[m.ancre+.3,-.2],[m.jambe+.3,.12],[m.choc,.34]]),eL:cle(t,[[m.jambe,0],[m.jambe+.3,.15],[m.choc,-.2],[m.choc+.4,-.45]]),
    batt:.9*sin((t-m.choc)*9)*re+(t>m.toll-.3?.75*sin((t-m.toll+.3)*7)*exp(-1.3*(t-m.toll+.3)):0),
    lampe:(1-.35*sm(sg(t,m.choc,.3)))*(t>m.choc&&t<m.choc+.5?.75+.25*sin(t*70):1)*(1-sm(sg(t,m.toll+.15,1.2))),sangle:t>m.ancre}}}
const CAPE={t:M.choc+.5,o:[-196,12]};
function corpsMort(t,N,anc){const b=corps(t),c=ctx,om={};for(const id of ORD)if(t>=CH[id].t)om[id]=1;
  b.p.N=N;b.p.M0=N.inv;
  if(t>=CAPE.t){const n=N.cape0||(N.cape0=N.cape||{x:CAPE.o[0],y:CAPE.o[1]}),k=c1((t-CAPE.t)/.95);b.p.cape=[mix(n.x,CAPE.o[0],sm(k))+sin(k*PI*2)*9*(1-k),mix(n.y,CAPE.o[1],k*k*(1.6-.6*k))]}
  S.cp=b.p;S.bodyBob=b.bb;S.walkLegs=b.legs;S.omit=om;S.noAnchor=t>=M.ancre;S.cineBras=0;
  if(anc)anc();drawBoss1();
  ORD.forEach((id,i)=>{if(t<CH[id].t)return;const p=piece(id,t,N);if(!p)return;poser(id,p);souffle(p.x,GY+CH[id].o[1]+24,p.v/.8,78,.8);
    if(p.v>=0&&t<20&&once('sol'+id)){S.shake=max(S.shake,id==='harp'?4:8);MUSIC.fx(id==='ep0'||id==='ep1'?'bellHit':'chunk');burst(p.x,GY+CH[id].o[1]+14,id==='harp'?6:12,'#8a6a52',2.6,.55,.28)}})}
function ancre(t,N){const k=c1((t-M.ancre)/M.dA),n=N.ancre||{x:800,y:GY-312,r:AN16.PHI},a0=n.r-AN16.PHI+BACK_DIR,v=t-M.ancre-M.dA,e=k*k;
  const a=k<1?mix(a0,1.93,e*.9+.1*k):1.95-.02*exp(-4*v)*cos(v*22);CA.planted({x:mix(n.x,880,.35*k+.65*e),y:mix(n.y,GY-150,e),a,f:e})}
function mort(t){sons();cineSfx(t,'1:out2');const N=S.finN&&t>.02&&S.finT===S.cine.t0?S.finN:(S.finT=S.cine.t0,S.finN={});N.inv=ctx.getTransform().inverse();
  S.heroDY=0;S.heroPose=null;
  corpsMort(t,N,()=>{if(t>=M.ancre)ancre(t,N)});
  if(t>=M.ancre+M.dA&&once('an')){S.shake=max(S.shake,12);burst(872,GY,24,'#cff7ef',6,.7,.4)}souffle(872,GY+6,sg(t,M.ancre+M.dA,.9),120,1);
  if(t>=M.jambe+.28&&once('genou')){S.shake=max(S.shake,8);poussiere(16,true)}
  if(t>=M.choc&&once('choc')){S.shake=20;poussiere(60,true);burst(700,GY-10,30,'#a5563a',5,.9,.3);burst(690,GY-190,16,'#d98a58',4,.8,.3)}
  souffle(700,GY+10,sg(t,M.choc,1.3),260,1.5);
  {const u=t-M.choc;S.heroAnim=u>0&&u<1.7?{iy:1-.07*exp(-3*u),q:-.07*exp(-4*u)*c1(u*9),cape:.4*exp(-2.6*u)*c1(u*8),capeUp:.18*exp(-3*u),vent:1.2+2.4*exp(-2.4*u)}:null}
  if(t>M.toll)FX2.glasFin(t-M.toll)}
/* jour de la trappe : un faisceau doux, sans bord net */
let FA=null;function faisceau(o){if(!FA){FA=document.createElement('canvas');FA.width=96;FA.height=128;const x=FA.getContext('2d'),I=x.createImageData(96,128);for(let j=0;j<128;j++)for(let i=0;i<96;i++){const v=j/127,d=Math.abs(i/95-.5)*2,l=.62+.36*v,h=1-sm((d-l*.55)/(l*.45)),k=(j*96+i)*4;I.data[k]=166;I.data[k+1]=227;I.data[k+2]=204;I.data[k+3]=255*.24*h*Math.pow(1-v,1.3)*sm(v/.05)}x.putImageData(I,0,0)}const c=ctx;c.save();c.globalCompositeOperation='screen';c.globalAlpha=o;c.drawImage(FA,126,56,296,GY-40);c.restore()}
/* image fixe derrière la carte de fin : même tableau, tout est au sol */
function fige(){bg1(true);const N={};N.inv=ctx.getTransform().inverse();const ci=S.cine;S.cine={k:'out',t0:gt-99};corpsMort(99,N,()=>CA.planted({x:880,y:GY-150,a:1.95,f:1}));S.cine=ci;S.omit=null;S.noAnchor=false;S.cp=null;S.walkLegs=null;S.bodyBob=0;
  ell(HX,GY+2,30,6,'rgba(0,0,0,.45)');heroShape(HX,GY,'idle',{},0)}
/* l'épave seule, sans décor ni Veilleur : l'entrée de la phase III part d'elle (planche du Phare) */
function epave(){const N={};N.inv=ctx.getTransform().inverse();const ci=S.cine,ph=S.phase,dy=S.heroDY,hp=S.heroPose;S.cine={k:'out',t0:gt-99};S.phase=1;try{corpsMort(99,N,()=>CA.planted({x:880,y:GY-150,a:1.95,f:1}))}finally{S.cine=ci;S.phase=ph;S.omit=null;S.noAnchor=false;S.cp=null;S.walkLegs=null;S.bodyBob=0;S.heroDY=dy;S.heroPose=hp}}
return{epave,SH,LEN,E,M,cam,leaf,faisceau,entree,mort,voile,fige}})();
