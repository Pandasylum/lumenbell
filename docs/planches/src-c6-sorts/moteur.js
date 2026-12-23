/* ================= Le jeu des planches de sorts du C6 : horloge, gestes du Veilleur, contres =================
   Un plan = { len, K : clés de pose du boss, beats : gestes à leur instant d'impact, contre, decor / boss / sol / dos / mil / dev : dessins du fond vers l'avant }. Tout est fonction du temps : on peut s'arrêter et revenir. */
const {T,TAU,cl,ez,lp,rn,lg,poly,brise,lisse,ligne,piece,cale,pose,bz,lueur,tent,ruban,chaineT,eclat,chaine,tic,main,poing,seg,accroc,fis}=K6,{H2}=CD,{GY}=D6,PI=Math.PI,HX=185,HY=GY,GARDE=[269,376],ALL={};
const S01=(t,a,d)=>cl((t-a)/d),S=(t,a,b)=>ez((t-a)/(b-a)),cloche=(t,a,m,b)=>t<a||t>b?0:t<m?ez((t-a)/(m-a)):1-ez((t-m)/(b-m)),E4=(o,...k)=>Object.assign({},o,...k);
/* piste : clés [t, {champs}, allure] ; un champ absent garde sa valeur. allure : 'in' part doucement et frappe, 'vif', 'out' part vite et se pose, 'lin' ; sans allure, la pose traverse la clé sans s'arrêter */
function piste(K,base){const F=[];let P=Object.assign({},base||{});for(const [t,o,e] of K){const Q=P;P=Object.assign({},P,o);F.push([t,P,e])}/* sans allure nommée, la pose traverse la clé sans s'arrêter (Hermite monotone) : le geste coule, et ne dépasse jamais une clé */
  const n=F.length,M=F.map((f,i)=>{const m={};if(i&&i<n-1&&!f[2]&&!F[i+1][2]){const a=F[i-1],z=F[i+1],h0=f[0]-a[0],h1=z[0]-f[0];for(const k in f[1]){const d0=(f[1][k]-a[1][k])/h0,d1=(z[1][k]-f[1][k])/h1;if(d0*d1>0)m[k]=(h0+h1)*3/((2*h1+h0)/d0+(h1+2*h0)/d1)}}return m});
  return t=>{if(t<=F[0][0])return F[0][1];for(let i=0;i<n-1;i++){const [a,A]=F[i],[b,Z,e]=F[i+1];if(t<b){const h=b-a,u=(t-a)/h,R={},k=e==='in'?u*u*u:e==='vif'?u*u:e==='out'?1-(1-u)*(1-u)*(1-u):e==='lin'?u:-1;for(const n in Z){const q=A[n],w=Z[n];if(typeof w!=='number'||typeof q!=='number')R[n]=w;else if(k>=0)R[n]=lp(q,w,k);else{const v=u*u*(3-2*u);R[n]=q+(w-q)*v+h*u*(1-u)*((M[i][n]||0)*(1-u)-(M[i+1][n]||0)*u)}}return R}}return F[n-1][1]}}
const OR3=['#c97a2a','#ffcf7a','#fffaf0'],RUBO=[[12,'#b4632a',.9],[8.5,'#f2a43a',.75],[4.4,'#ffe6a8',.55]],RUBV=[[11,T('lum',.16),.95],[7.6,T('lum',.44),.75],[3.8,T('lum',.8),.5]],FD=LB.foudre.make('255,232,170');
/* langue de feu violette, trois tons mats, qui ondule */
const langue=(c,x,y,w,h,l,ph,a)=>{const g=c.globalAlpha;c.globalAlpha=g*(a==null?1:a);[[1,.2],[.7,.46],[.36,.82]].forEach(([k,v],i)=>{const W=w*k,Hh=h*(1-.2*i),s=Math.sin(ph+i)*w*.3+(l||0);c.fillStyle=T('lum',v);c.beginPath();c.moveTo(x-W*.5,y-W*.35);c.quadraticCurveTo(x-W*.66,y-Hh*.34,x+s*.4-W*.1,y-Hh*.56);c.quadraticCurveTo(x+s*.9,y-Hh*.8,x+s,y-Hh);c.quadraticCurveTo(x+s*.7+W*.34,y-Hh*.6,x+W*.52,y-Hh*.34);c.quadraticCurveTo(x+W*.72,y-W*.3,x+W*.3,y+W*.12);c.quadraticCurveTo(x,y+W*.26,x-W*.5,y-W*.35);c.fill()});c.globalAlpha=g};
const VO=LB.vortex.make({rim:a=>'rgba(238,226,250,'+a+')',flamme:langue});Object.assign(VO.NOY.t,{flamme6:[T('lum',.02),T('lum',.3),T('lum',.55),T('lum',.85)],fil6:[T('ombre',.1),T('lum',.2),T('lum',.45),T('lum',.85)],obs6:['#0b0a16','#25263f','#4a5080','#dfe5ff'],ame6:[T('ombre',.02),T('ombre',.3),T('ombre',.52),T('lum',.8)]});Object.assign(VO.NOY.sh,{flamme6:'flame',fil6:'fibre',obs6:'leaf',ame6:'fibre'});
const arc=(A,B,h)=>{const M=[(A[0]+B[0])/2,Math.min(A[1],B[1])-h];return u=>{const v=1-u;return[v*v*A[0]+2*u*v*M[0]+u*u*B[0],v*v*A[1]+2*u*v*M[1]+u*u*B[1]]}};
/* la foudre commune voile un écran de 960 : la planche montre plus large */
const large=(c,f)=>{const r=c.fillRect;c.fillRect=function(x,y,w,h){return x===-60&&w===1080?r.call(c,-190,y,1340,h):r.call(c,x,y,w,h)};f();delete c.fillRect};
/* trait de lumière du Veilleur : de A à B, h hauteur de l'arc, entre ts et hit */
const trait=(c,t,ts,hit,A,B,h,k)=>{const a=S01(t,ts,hit-ts),b=S01(t,ts+.12,hit-ts+.1);if(a<=0||b>=1)return;const q=arc(A,B,h);LB.fx.ruban(c,v=>q(v)[0],v=>q(v)[1],b*.98,a,(k||1)*1.25,t,RUBO);if(a<1){const p=q(a);LB.fx.etoile(c,p[0],p[1],17*(k||1),6,t*8,'#fffaf0',.34)}};
/* une lumière d'ambre qui court sur un trajet de points (une chaîne, un ruban, des joints) ; u tête 0 à 1 */
const court=(c,P,u,t,k)=>{if(u<=0||u>1.25)return;const n=P.length-1,at=v=>{const m=cl(v)*n,i=Math.min(n-1,m|0);return[lp(P[i][0],P[i+1][0],m-i),lp(P[i][1],P[i+1][1],m-i)]};LB.fx.ruban(c,v=>at(v)[0],v=>at(v)[1],cl(u-.45),cl(u),(k||1)*(u>1?1-(u-1)/.25:1),t,RUBO);if(u<1){const p=at(u);LB.fx.foyer(c,p[0],p[1],11*(k||1),t*3,OR3)}};
/* l'éclat du contre sur lui, et ce qui saute de son manteau */
const eclatC=(c,P,d,k)=>{if(d<0||d>1.4)return;if(d<.34){LB.fx.lames(c,P[0],P[1],6+34*cl(d/.3),(34+92*ez(cl(d/.1)))*k,14,.5,13*(1-d/.34),OR3);LB.fx.etoile(c,P[0],P[1],34*k*(1-d/.34),6,.4,'#fffaf0',.34)}LB.fx.gerbe(c,P[0],P[1],cl(d/.95),Math.round(24*k),150*k,'#ffd58a',11)};
function dessContre(c,t,k,X){const L=X.L,P=k.P?k.P(X):X.coeur||[600,340];if(k.gros){const e=t-k.t;if(e>0&&e<3.2)large(c,()=>{FD.charge(c,e,L,k.hit-k.t);FD.foudre(c,e,k.hit-k.t,P,!!k.ult,HY+4)})}else if(!k.sansT)trait(c,t,k.t,k.hit,k.A?k.A(X):L,P,k.h==null?26:k.h);eclatC(c,P,t-k.hit,k.gros?1.7:1)}
/* morceaux d'étoffe ou de fer arrachés : ils tournent, tombent et restent au sol */
function lambeaux(c,x,y,d,n,seed,r,o){if(d<0)return;r=r||'bure';o=o||{};for(let i=0;i<n;i++){const a=H2(i,seed),b=H2(i,seed+2),vx=(o.vx||30)+120*a*(o.d||1),vy=-(150+150*b),Ts=lp(.9,1.5,b),u=Math.min(d,Ts),sol=HY-2+b*16,X=x+vx*u*(1-.18*u)+Math.sin(u*6+i)*6,yy=y+vy*u+(sol-y-vy*Ts)*(u/Ts)*(u/Ts),q=u*(5+4*a)+i,pl=d>=Ts?.3:.35+.65*Math.abs(Math.cos(q*.8)),z=(o.z||6)+9*b;c.save();c.translate(X,yy);c.rotate(d>=Ts?.1*(i%3-1):q*.6);c.scale(1,pl);if(o.fer)eclat(c,[[-z,-z*.5],[z*.3,-z],[z,-z*.1],[z*.5,z*.8],[-z*.7,z*.6]],[0,0],.42,{r,ar:1.2});else{poly(c,[[-z,-z*.7],[-z*.2,-z],[z*.4,-z*.5],[z,-z*.7],[z*.7,z*.2],[z*.2,z*.9],[-z*.3,z*.4],[-z*.9,z*.6]],T(r,.24));poly(c,[[-z,-z*.7],[-z*.2,-z],[z*.4,-z*.5],[z,-z*.7],[z*.6,-.1*z],[-z*.8,.1*z]],T(r,i%3?.56:.42))}c.restore()}}
/* ---- Veilleur ---- */
const SAUT=[.27,.36,66];
function veilleur(t,p){const v={pose:'idle',k:1,o:{},bl:-1,dome:0,saut:0},K=p.contre;
  for(const b of p.beats||[]){const Tt=b.t;if(b.k==='tap'&&t>Tt-.13&&t<Tt+.36){v.pose='block';v.k=S01(t,Tt-.13,.08);v.bl=t-(Tt-.13);v.ba=1-ez(S01(t,Tt+.16,.2))}
    if(b.k==='saut'){const u=(t-(Tt-SAUT[0]))/(SAUT[0]+SAUT[1]);if(u>0&&u<1){v.saut=SAUT[2]*Math.sin(PI*Math.pow(u,.92));v.o.rot=-.06*Math.sin(TAU*u);v.o.dy=-v.saut}}
    if(b.k==='tenir'&&t>b.from&&t<Tt+.2){v.pose='hold';v.dome=ez(S01(t,b.from,.18))*(1-S01(t,Tt,.2));v.relache=b.rel}
    if(b.k==='tenir'&&b.rel&&t>=Tt&&t<Tt+.55){v.pose='cast';v.k=1-ez(S01(t,Tt+.3,.25))}}
  if(K&&!K.muet){if(!K.gros&&t>K.hit-.24&&t<K.hit+.55){v.pose='counter';v.k=ez(S01(t,K.hit-.24,.14))*(1-ez(S01(t,K.hit+.2,.33)))}
    if(K.gros&&t>K.t&&t<K.hit+.8){v.pose='raise';v.k=ez(S01(t,K.t,.25))*(1-ez(S01(t,K.hit+.4,.4)))}}
  return v}
function dessVeilleur(c,t,p,X){const v=veilleur(t,p);c.fillStyle='rgba(5,4,12,'+(.44-.2*v.saut/70)+')';c.beginPath();c.ellipse(HX,HY+1,42-12*v.saut/70,5,0,0,TAU);c.fill();
  const w=LB.drawWatcher(c,HX,HY,v.pose,t,Object.assign({id:'p1',lanternCol:'#ffe066',k:v.k},v.o));if(w&&w.lx!=null)X.L=[w.lx,w.ly];
  if(v.bl>0){c.save();c.globalAlpha*=v.ba;LB.drawBlock(c,HX,HY,v.bl,.9);c.restore()}if(v.dome>0&&!v.relache){c.save();c.globalAlpha*=v.dome;LB.drawBlock(c,HX,HY,.07,1e3);c.restore()}return v}
/* secousse d'écran : L = [[instant, force]] */
const secoue=(t,L)=>{let x=0,y=0;for(const [a,k] of L||[]){const d=t-a;if(d<0||d>.5)continue;const f=k*Math.pow(1-d/.5,2);x+=Math.sin(d*70)*f;y+=Math.cos(d*83)*f*.6}return[x,y]};
const voileN=(c,a,col)=>{if(a>0){c.fillStyle=col||`rgba(6,4,20,${a})`;c.fillRect(-200,-40,1400,640)}};
function rendre(c,p,t,amb){if(!p.f&&p.K)p.f=piste(p.K,p.base||{});const P=p.f?p.f(t):{},X={t,amb,P,L:[HX+48,HY-142],p,Pt:s=>p.f(s)};const [sx,sy]=secoue(t,p.sec);
  c.save();c.translate(sx,sy);p.decor(c,t,amb,X);if(p.nuit)voileN(c,p.nuit(t));if(p.sol)p.sol(c,t,X);if(p.geo)p.geo(t,X);if(p.dos)p.dos(c,t,X);if(p.boss)p.boss(c,t,X);if(p.mil)p.mil(c,t,X);if(!p.sansV)dessVeilleur(c,t,p,X);
  for(const b of p.beats||[])if(b.k==='tap'&&!b.muet){const z=b.p||GARDE;CD.choc(c,z[0],z[1],t-b.t,b.f||1,b.t|0)}
  if(p.dev)p.dev(c,t,X);if(p.contre)dessContre(c,t,p.contre,X);D6.poussiere(c,amb,24);D6.vign(c,.5);if(p.fin)p.fin(c,t,X);c.restore()}
/* gestes affichés sous l'image */
const NOM={tap:'Bloquer',saut:'Sauter',tenir:'Tenir',rel:'Relâcher',rien:'Ne rien faire'};
const gestes=p=>{const L=[];for(const b of p.beats||[]){if(b.k==='rien')L.push([b.from,b.t,NOM.rien,2]);else if(b.k==='tenir'){L.push([b.from,b.t,NOM.tenir]);if(b.rel)L.push([b.t,b.t+.35,NOM.rel])}else L.push([b.t-(b.k==='saut'?.27:.13),b.t+.25,NOM[b.k]])}if(p.contre)L.push([p.contre.t,p.contre.hit+.5,'Contre',1]);return L.sort((a,b)=>a[0]-b[0])};
const planche=(PLANS,NOTES,init)=>({init(){VH.init();D6.init();init&&init()},plans:PLANS.map(f=>{const p=f();p.gestes=gestes(p);p.note=NOTES[p.id]||'';return p}),draw(c,i,t,amb){rendre(c,this.plans[i],t,amb==null?t+3:amb)}});
/* boule de lumière rendue : elle part de A vers B entre ts et hit */
const rendue=(c,t,ts,hit,A,B,mat,R)=>{if(t<ts||t>=hit)return;const u=(t-ts)/(hit-ts),k=u*u*.6+u*.4,f=s=>[lp(A[0],B[0],s),lp(A[1],B[1],s)-34*Math.sin(PI*s)],p=f(k);LB.fx.ruban(c,v=>f(v)[0],v=>f(v)[1],Math.max(0,k-.4),k,1.5,t,RUBO);VO.noyau(c,mat,p[0],p[1],(R||15)*.9,{seed:3,time:t*3});LB.fx.lames(c,p[0],p[1],(R||15)*.7,(R||15)*1.7,9,t*5,4,OR3)};
/* chemin de points : longueurs égales, pour poser une chaîne ou un ruban */
const courbe=(L,n)=>{const P=[];for(let i=0;i<=n;i++)P.push(bz(L,i/n));return P};
const enRuban=P=>P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];return[p[0],p[1],Math.atan2(b[1]-a[1],b[0]-a[0])]});
/* ---- communs aux phases II et III : griffure, gravats, bras de l'Umbryn, silence, nuit, faisceau ---- */
const vx=(X,t)=>(X.P.x-X.Pt(t-.05).x)/.05;
const griffure=(c,t,h,C,k)=>{const u=S01(t,h-.12,.3);if(u<=0||u>=1)return;for(let i=0;i<4;i++){const r=(70+i*19)*(k||1),a=-1.9+2.1*ez(cl(u*1.5)),l=1.5*(1-u);LB.fx.virgule(c,C[0]+90,C[1]-6+i*4,r*1.35,r,-PI-a*.6-l,-PI-a*.6+.1,(9-1.2*i)*(1-u),T('lum',[.2,.45,.8,.45][i]))}};
const eclatsB=(c,x,y,d,n,seed,k)=>{lambeaux(c,x,y,d,n,seed,'pierre',{fer:1,vx:50,z:6*(k||1)});CD.bouffee(c,x+10,y+30,d,70*(k||1),70*(k||1),seed+1,{vx:60,dur:1})};
const brasS=(c,P,w,o)=>{const Q=[];for(let i=0;i<=34;i++){const p=bz(P,i/34);Q.push(p)}ruban(c,enRuban(Q),w,{v:.44,suc:o&&o.suc||1,lueS:.6,eff:o&&o.eff||.62})};
const calmeR=(c,k)=>{if(k<=0)return;c.save();c.globalCompositeOperation='saturation';c.fillStyle=`rgba(90,88,100,${.72*k})`;c.fillRect(-200,-20,1400,600);c.restore();voileN(c,.34*k)};
const nuitR=(a,b,k)=>t=>k*ez(S01(t,a,.6))*(1-ez(S01(t,b,.9)));
const faisceau=(c,A,B,u,w,t)=>{if(u<=0)return;{const p=[lp(A[0],B[0],u),lp(A[1],B[1],u)],q=[A[0],A[1]],an=Math.atan2(p[1]-q[1],p[0]-q[0]);for(const [r,v] of RUBV){const l=r*w*1.25;c.fillStyle=v;c.beginPath();c.moveTo(p[0]-Math.sin(an)*l,p[1]+Math.cos(an)*l);c.quadraticCurveTo(p[0]+Math.cos(an)*l*.9,p[1]+Math.sin(an)*l*.9,p[0]+Math.cos(an)*l*2.2,p[1]+Math.sin(an)*l*2.2);c.quadraticCurveTo(p[0]+Math.cos(an)*l*.9,p[1]+Math.sin(an)*l*.9,p[0]+Math.sin(an)*l,p[1]-Math.cos(an)*l);c.fill()}}const f=v=>[lp(A[0],B[0],v),lp(A[1],B[1],v)+Math.sin(v*11-t*26)*4*Math.sin(PI*v)];for(let i=0;i<3;i++)LB.fx.ruban(c,v=>f(v)[0]+(i-1)*3,v=>f(v)[1]+(i-1)*w*4*Math.sin(v*7-t*19+i*2),0,u,w*[.7,1.2,.7][i],t+i,RUBV)};
/* filet : une lanière le long de f(v), de v0 à v1, lisse, effilée aux deux bouts ; tons [[demi-largeur, couleur, part]] */
const filet=(c,f,v0,v1,tons,k)=>{if(v1-v0<.01)return;const N=26,P=[];for(let i=-1;i<=N+1;i++)P.push(f(lp(v0,v1,i/N)));for(const [w,col,l] of tons){const A=[],Z=[];for(let i=0;i<=N;i++){const u=i/N;if(u<1-(l||1))continue;const a=P[i],b=P[i+2],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,z=w*(k||1)*Math.pow(Math.sin(PI*Math.pow((u-1+(l||1))/(l||1),.8)),.7),p=P[i+1];A.push([p[0]-(b[1]-a[1])/d*z,p[1]+(b[0]-a[0])/d*z]);Z.push([p[0]+(b[1]-a[1])/d*z,p[1]-(b[0]-a[0])/d*z])}if(A.length>2)poly(c,A.concat(Z.reverse()),col)}};
