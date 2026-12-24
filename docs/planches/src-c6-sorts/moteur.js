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
function dessContre(c,t,k,X,corps){const L=X.L,P=k.im||(k.P?k.P(X):X.coeur||[600,340]);if(k.gros){const e=t-k.t;if(e>0&&(k.scene||e<3.2))large(c,()=>{if(!k.scene)FD.charge(c,e,L,k.hit-k.t);else if(k.scene.geste){const q=S01(e,0,.4)*(1-S01(t,k.hit-.1,.5));c.save();c.globalCompositeOperation='screen';lueur(c,L[0],L[1],90,.9*q,'255,196,110');c.restore()}else charge6(c,e,k.hit-k.t,L);if(corps)corps();if(k.scene)k.scene.dev(c,t-k.hit,X);else FD.foudre(c,e,k.hit-k.t,P,!!k.ult,HY+4)})}else if(!k.sansT)trait(c,t,k.t,k.hit,k.A?k.A(X):L,P,k.h==null?26:k.h);if(!k.scene)eclatC(c,P,t-k.hit,k.gros||k.fort?1.7:1)}
/* morceaux d'étoffe ou de fer arrachés : ils tournent, tombent et restent au sol */
function lambeaux(c,x,y,d,n,seed,r,o){if(d<0)return;r=r||'bure';o=o||{};for(let i=0;i<n;i++){const a=H2(i,seed),b=H2(i,seed+2),vx=(o.vx||30)+120*a*(o.d||1),vy=-(150+150*b),Ts=lp(.9,1.5,b),u=Math.min(d,Ts),sol=HY-2+b*16,X=x+vx*u*(1-.18*u)+Math.sin(u*6+i)*6,yy=y+vy*u+(sol-y-vy*Ts)*(u/Ts)*(u/Ts),q=u*(5+4*a)+i,pl=d>=Ts?.3:.35+.65*Math.abs(Math.cos(q*.8)),z=(o.z||6)+9*b;c.save();c.translate(X,yy);c.rotate(d>=Ts?.1*(i%3-1):q*.6);c.scale(1,pl);if(o.fer){/* vraies faces, qui tournent */c.scale(1,1/pl);c.rotate(-(d>=Ts?.1*(i%3-1):q*.6));const w=d>=Ts?1:0;morceau(c,0,-z*.2*w,0,[z*.95,z*.62,z*.55],w?[.35+.2*i,i,.1*(i%3-1)]:[q*.7+i,q*.5+i*2,q*.4],r,r==='obs'?.4:.36,seed+i)}else{/* une bande d'étoffe : elle ondule en volant, montre son revers sombre, finit effilochée */c.scale(1,1/pl);const L=z*(2.1+1.5*b),w=z*(.42+.3*a),po=d>=Ts?0:1,N=7,A=[],Z=[];for(let j=0;j<=N;j++){const v=j/N,x0=(v-.5)*L,y0=Math.sin(v*4.4-d*9+i*2)*z*.42*po*(.4+v)+(po?0:-1),e=w*(1-.35*v)*(po?.55+.45*Math.cos(v*3-d*6+i):.4);A.push([x0,y0-e]);Z.push([x0-(j===N?z*.3:0),y0+e])}const n=N>>1,k=i%3?.4:.52;poly(c,[...A,[L*.5+z*.35,(A[N][1]+Z[N][1])/2-1],...Z.slice().reverse()],T(r,k-.2));poly(c,[...A.slice(0,n+2),...A.slice(0,n+2).map((p,j)=>[p[0]+1,lp(p[1],Z[j][1],.62-.3*j/n)]).reverse()],T(r,k+.1));ligne(c,A.slice(0,n+3),T(r,k+.34,.85),.9)}c.restore()}}
/* ---- Veilleur ---- */
const SAUT=[.27,.36,66];
/* marteler : L = instants des appuis. puls : force de l'appui en cours (0 à 1) */
const puls=(L,t)=>{let q=0;for(const a of L)if(t>a-.05&&t<a+.24)q=Math.max(q,t<a?(t-a+.05)/.05:1-ez((t-a)/.24));return q};

function veilleur(t,p){const v={pose:'idle',k:1,o:{},bl:-1,dome:0,saut:0},K=p.contre;
  for(const b of p.beats||[]){const Tt=b.t;if(b.k==='tap'&&t>Tt-.13&&t<Tt+.36){v.pose='block';v.k=S01(t,Tt-.13,.08);v.bl=t-(Tt-.13);v.ba=1-ez(S01(t,Tt+.16,.2))}
    if(b.k==='saut'){const u=(t-(Tt-SAUT[0]))/(SAUT[0]+SAUT[1]);if(u>0&&u<1){v.saut=SAUT[2]*Math.sin(PI*Math.pow(u,.92));v.o.rot=-.06*Math.sin(TAU*u);v.o.dy=-v.saut}}
    if(b.k==='tenir'&&t>b.from&&t<Tt+.2){v.pose='hold';v.dome=ez(S01(t,b.from,.18))*(1-S01(t,Tt,.2));v.relache=b.rel;v.tenu=1}
    if(b.k==='tenir'&&b.rel&&t>=Tt&&t<Tt+.55){v.pose='cast';v.k=1-ez(S01(t,Tt+.3,.25))}}
  for(const b of p.beats||[])if(b.k==='mart'&&t>b.from-.1&&t<b.t+.14){const q=puls(b.L,t),r=S01(t,b.from-.1,.12);v.pose=b.pose||'hold';v.k=1;v.dome=b.sansG?0:r*(.4+.6*q)*(1-S01(t,b.t+.04,.1));v.o.rot=r*((b.tire?-.13:-.035)+(b.tire?-.07:.075)*q)}
  /* ouverture : l'appui part aussitôt */for(const b of p.beats||[])if(b.k==='ouv'&&!b.manque&&t>b.t-.03&&t<b.t+.8){v.pose='counter';v.k=ez(S01(t,b.t-.03,.11))*(1-ez(S01(t,b.t+.42,.36)))}
  if(p.mal&&t>p.mal&&t<p.mal+.75){v.pose='hurt';v.k=1-S01(t,p.mal+.1,.6);v.dome=0;v.o={}}
  if(K&&K.boule){const s=K.hit-FR.vol;if(t>=K.t&&t<s-.03){v.pose='raise';v.k=ez(S01(t,K.t,.2))}else if(t>=s-.03&&t<K.hit+.6){v.pose='counter';v.k=ez(S01(t,s-.03,.14))*(1-ez(S01(t,K.hit+.2,.36)))}return v}
  if(K&&!K.muet){if(!K.gros&&t>K.hit-.24&&t<K.hit+.55){v.pose='counter';v.k=ez(S01(t,K.hit-.24,.14))*(1-ez(S01(t,K.hit+.2,.33)))}
    if(K.gros&&t>K.t&&t<K.hit+.8){v.pose='raise';v.k=ez(S01(t,K.t,.25))*(1-ez(S01(t,K.hit+.4,.4)))}
    /* un esprit frappe avec lui : même geste, même instant */if(K.scene&&K.scene.geste&&t>K.t&&t<K.hit+K.scene.fin){v.pose='idle';v.k=1;v.o=optE(K.scene.geste(t-K.hit),1)}}
  return v}
function dessVeilleur(c,t,p,X){const v=veilleur(t,p),gl=p.gl?p.gl(t):0;c.save();c.translate(gl,0);c.fillStyle='rgba(5,4,12,'+(.44-.2*v.saut/70)+')';c.beginPath();c.ellipse(HX,HY+1,42-12*v.saut/70,5,0,0,TAU);c.fill();
  const w=LB.drawWatcher(c,HX,HY,v.pose,t,Object.assign({id:'p1',lanternCol:'#ffe066',k:v.k},v.o));if(w&&w.lx!=null)X.L=[w.lx+gl,w.ly];
  if(v.bl>0){c.save();c.globalAlpha*=v.ba;LB.drawBlock(c,HX,HY,v.bl,.9);c.restore()}if(v.dome>0&&v.tenu&&p.dome)LB.drawDome(c,HX,HY,{a:v.dome,t});else if(v.dome>0&&!v.relache){c.save();c.globalAlpha*=v.dome;LB.drawBlock(c,HX,HY,.07,1e3);c.restore()}c.restore();return v}
/* secousse d'écran : L = [[instant, force]] */
const secoue=(t,L)=>{let x=0,y=0;for(const [a,k] of L||[]){const d=t-a;if(d<0||d>.5)continue;const f=k*Math.pow(1-d/.5,2);x+=Math.sin(d*70)*f;y+=Math.cos(d*83)*f*.6}return[x,y]};
const voileN=(c,a,col)=>{if(a>0){c.fillStyle=col||`rgba(6,4,20,${a})`;c.fillRect(-200,-40,1400,640)}};
/* où était la tête à l'instant du coup : l'éclat reste là, le boss recule */const tete0=(p,K,amb)=>{if(!p.geo)return null;const X={t:K.hit,amb,P:p.f(K.hit),L:[HX+48,HY-142],p,Pt:s=>p.f(s)};p.geo(K.hit,X);return K.P(X)};
function rendre(c,p,t,amb){if(!p.f&&p.K){const f0=piste(p.K,p.base||{}),K=p.contre;p.corps=CORPS(p.base);p.f=K&&p.corps?s=>secouP(p,f0(s),s-K.hit):f0}const P=p.f?p.f(t):{},X={t,amb,P,L:[HX+48,HY-142],p,Pt:s=>p.f(s)};const SC=p.contre&&p.contre.scene,ds=SC?t-p.contre.hit:0,[sx,sy]=secoue(t,p.contre?[...(p.sec||[]),...coupsDe(p).map(a=>[p.contre.hit+a,(a?7:5)*force(p)]),...(SC&&SC.chute?[[p.contre.hit+SC.chute,16]]:[])]:p.sec);
  const CA=camera(p,t);c.save();c.translate(sx,sy);c.translate(CA.x,CA.y);c.scale(CA.z,CA.z);c.translate(-CA.x,-CA.y);if(SC&&SC.avant&&ds>-1.6)SC.avant();parallaxe(c,CA,()=>p.decor(c,t,amb,X));if(SC&&SC.apres&&ds>-1.6)SC.apres();for(const R of p.restes||[])R.marque(c,12,X);if(SC&&SC.marque&&ds>0)SC.marque(c,ds,X);if(p.nuit)voileN(c,p.nuit(t));if(p.sol)p.sol(c,t,X);if(p.geo)p.geo(t,X);if(SC&&t>p.contre.t-.3&&SC.fond)SC.fond(c,ds,X);if(p.dos)p.dos(c,t,X);if(SC&&t>p.contre.t-.3&&SC.dos)SC.dos(c,ds,X);const K=p.contre;if(K&&K.boule){K.im=t>=K.hit?tete0(p,K,amb):null;eclatB(c,t,K,X,false)}if(K)casse(c,p,t,X,false);if(p.boss)p.boss(c,t,X);if(K&&!K.gros)encaisse(c,p,t,X);if(p.mil)p.mil(c,t,X);if(K)boule(c,t,K,X,false);for(const o of p.ondes||[])onde(c,o[1],t-o[0],o[2]);if(!p.sansV)dessVeilleur(c,t,p,X);
  for(const b of p.beats||[])if(b.k==='tap'&&!b.muet){const z=b.p||GARDE;CD.choc(c,z[0],z[1],t-b.t,b.f||1,b.t|0)}
  if(p.dev)p.dev(c,t,X);for(const o of p.ondes||[])onde(c,o[1],t-o[0],o[2],1);if(K){boule(c,t,K,X,true);eclatB(c,t,K,X,true)}if(K)casse(c,p,t,X,true);if(p.contre)dessContre(c,t,p.contre,X,()=>encaisse(c,p,t,X));D6.poussiere(c,amb,24);D6.vign(c,.5);if(p.fin)p.fin(c,t,X);c.restore()}
/* gestes affichés sous l'image */
const NOM={tap:'Bloquer',saut:'Sauter',tenir:'Tenir',rel:'Relâcher',rien:'Ne rien faire',mart:'Marteler',ouv:'Frapper'};
const gestes=p=>{const L=[];for(const b of p.beats||[]){if(b.k==='rien')L.push([b.from,b.t,NOM.rien,2]);else if(b.k==='ouv')L.push([b.from,b.fin||b.t+.12,b.manque?'Rien : ouverture manquée':NOM.ouv,3,null,b.manque?[]:[b.t]]);else if(b.k==='mart')L.push([b.from,b.t+.12,NOM.mart,3,null,b.L,b.n]);else if(b.k==='tenir'){L.push([b.from,b.t,NOM.tenir]);if(b.rel)L.push([b.t,b.t+.35,NOM.rel])}else L.push([b.t-(b.k==='saut'?.27:.13),b.t+.25,NOM[b.k]])}if(p.contre)L.push([p.contre.t,p.contre.hit+.5,'Contre',1]);return L.sort((a,b)=>a[0]-b[0])};
const planche=(PLANS,NOTES,init,o)=>({init(){VH.init();D6.init();init&&init()},plans:PLANS.map(f=>{const p=Object.assign(f(),o),Sc=p.contre&&p.contre.scene;if(Sc&&Sc.porte)porter(p,p.contre.hit,Sc.porte.bind(Sc));souple(p);p.gestes=gestes(p);if(p.t0){p.gestes=p.gestes.filter(g=>g[1]>p.t0).map(g=>{const q=g.slice();q[0]=Math.max(0,q[0]-p.t0);q[1]-=p.t0;if(q[5])q[5]=q[5].filter(a=>a>p.t0).map(a=>a-p.t0);return q});p.len-=p.t0}p.note=NOTES[p.id]||'';return p}),draw(c,i,t,amb){rendre(c,this.plans[i],t+(this.plans[i].t0||0),amb==null?t+3:amb)}});
/* boule de lumière rendue : elle part de A vers B entre ts et hit */
const rendue=(c,t,ts,hit,A,B,mat,R)=>{if(t<ts||t>=hit)return;const u=(t-ts)/(hit-ts),k=u*u*.6+u*.4,f=s=>[lp(A[0],B[0],s),lp(A[1],B[1],s)-34*Math.sin(PI*s)],p=f(k);LB.fx.ruban(c,v=>f(v)[0],v=>f(v)[1],Math.max(0,k-.4),k,1.5,t,RUBO);VO.noyau(c,mat,p[0],p[1],(R||15)*.9,{seed:3,time:t*3});LB.fx.lames(c,p[0],p[1],(R||15)*.7,(R||15)*1.7,9,t*5,4,OR3)};
/* ---- la boule du vortex renvoyée dans la tête : même geste qu'au C3 (src-c3-cerf-gestes/renvoi.js). Elle tournoie au-dessus du Veilleur, derrière lui petite et sombre, devant lui plus grande, puis file.
   b = { C départ, mat, R, puce élément du sort, v vitesse de retombée } ; k = contre { t relâcher, hit, P tête } ---- */
const FR={vol:.34,demi:3,rx:78,ry:30,h:206};
const boulePos=(k,X,t)=>{const s=k.hit-k.t-FR.vol,x=t-k.t;if(x>s+1e-6){const v=S01(x,s,FR.vol),z=.3*v+.7*Math.pow(v,2.4),A=boulePos(k,X,k.t+s),B=k.P(X),M=[HX+30,HY-FR.h-120],w=1-z;return[w*w*A[0]+2*w*z*M[0]+z*z*B[0],w*w*A[1]+2*w*z*M[1]+z*z*B[1],lp(A[2],1,v),1]}
  const q=cl(x/s),a=FR.demi*PI*(.42*q+.58*q*q),e=ez(S01(x,0,.4)),m=Math.sin(a);return[lp(k.boule.C[0],HX+6+Math.cos(a)*FR.rx,e),lp(k.boule.C[1],HY-FR.h+m*FR.ry,e),1+.24*m*e,m]};
/* av : devant le Veilleur (true) ou derrière lui (false) */
const boule=(c,t,k,X,av)=>{const b=k.boule;if(!b||t<k.t||t>=k.hit)return;const p=boulePos(k,X,t);if((p[3]>=0)!==av)return;const g0=c.globalAlpha,x=t-k.t,r=b.R*.82*p[2],q=boulePos(k,X,Math.max(k.t,t-.02)),vit=Math.hypot(p[0]-q[0],p[1]-q[1])/.02,L=[];
  for(let i=0;i<=8;i++){const z=boulePos(k,X,Math.max(k.t,t-i*.016));L.push(z)}const f=v=>{const m=v*8,i=Math.min(7,m|0);return[lp(L[i][0],L[i+1][0],m-i),lp(L[i][1],L[i+1][1],m-i)]};
  if(vit>120)LB.fx.ruban(c,v=>f(1-v)[0],v=>f(1-v)[1],0,1,(b.R/24)*p[2],t,av?RUBO:RUBV);
  /* des éléments arrachés à la boule, sur le chemin qu'elle vient de prendre */if(vit>160)for(let i=0;i<9;i++){const l=.03+.11*(i+H2(i,61))/9;if(x-l<0)continue;const z=boulePos(k,X,t-l);c.globalAlpha=g0*(1-l/.16)*(av?1:.6);b.puce(c,z[0]+(H2(i,62)-.5)*40,z[1]+(H2(i,63)-.5)*40,x*9+i,.34*(1-l*4)*p[2])}
  c.globalAlpha=g0;VO.noyau(c,b.mat,p[0],p[1],r,{seed:3,time:t*3});if(av)LB.fx.lames(c,p[0],p[1],r*.8,r*1.75,9,t*5,3.4,OR3);else{c.save();c.globalAlpha=g0*.42;c.fillStyle=T('ombre',.05);c.beginPath();c.arc(p[0],p[1],r*1.04,0,TAU);c.fill();c.restore()}};
/* ---- la ronde, puis la boule ---- (Kevin, 23 déc., 17 h 50) ce qui tourne autour du Veilleur dit « tiens », la boule qui se remplit dit « relâche ».
   o = {e0 le boss lance, t0 la ronde se ferme (le tenir s'ouvre), tp tout est dans la boule, tr relâchée, C, R, mat, puce(c,x,y,angle,taille), src(i,X) départ, k taille, ry profondeur, sil couleur du sillage}.
   libre : pas de boule, un simple « tenir » ; à tr la ronde se défait et les éléments sont jetés au loin.
   Les éléments entrent par la droite, passent devant lui bas et grands, derrière lui petits et sombres ; ils quittent la ronde par derrière, un à un, pour se ranger dans la boule. */
const RD={n:16,rx:90,ry:22,h:62,w:4.6,entre:.55,serre:.35,trajet:.34};
const ronde=o=>{const RX=o.rx||RD.rx,RY=o.ry||RD.ry;if(o.libre)o.C=[HX,HY];const N=o.n||RD.n,k0=o.k||1,TD=o.t0+RD.serre,fin=o.tp-RD.trajet-.04,CX=HX+4,CY=HY-RD.h,mod=a=>((a%TAU)+TAU)%TAU,E=[],
 dep=i=>o.e0+(o.t0-.3-o.e0)*((i*7)%N)/N,phi=t=>RD.w*(t-o.e0);
 for(let i=0;i<N;i++)E.push({i,d:dep(i),th:i/N*TAU});
 [...E].sort((a,b)=>mod(b.th+phi(TD))-mod(a.th+phi(TD))).forEach((q,r)=>{q.b=o.libre?1e9:lp(TD,fin,r/(N-1))});
 const pt=(q,t,X)=>{const u=S01(t,q.d,RD.entre),e=ez(u),fi=mod(q.th+phi(q.d+RD.entre)),a=t<q.d+RD.entre?fi*e:fi+RD.w*(t-q.d-RD.entre),m=Math.sin(a),s=u<1?o.src(q.i,X):null,v=S01(u,0,.5),O=[CX+Math.cos(a)*RX,CY+m*RY+(q.i%3-1)*(o.et||13)];
  let x=s?lp(s[0],O[0],ez(v)):O[0],y=s?lp(s[1],O[1],ez(v)):O[1],k=k0*(.86+.3*m)*lp(.5,1,ez(S01(u,0,.4))),av=m>=0||v<1;const an=Math.atan2(Math.cos(a)*RY,-m*RX),z=S01(t,q.b,RD.trajet);if(o.libre&&t>o.tr){const d=t-o.tr;x+=Math.cos(a)*420*d;y+=-60*d+420*d*d}
  if(z>0){const g=ez(z),r=o.R*.82*plein(t),b=q.i*2.4+t*5.2;x=lp(x,o.C[0]+Math.cos(b)*r,g);y=lp(y,o.C[1]+Math.sin(b)*r*.8,g);k=lp(k,.42*(o.kb||1),g);if(z>.55)av=Math.sin(b)>0;return{x,y,k,av,a,an:z<1?an+PI*0:b+PI/2,z,m:lp(m,1,g),u}}
  return{x,y,k,av,a,an,z:0,m,u}},
 plein=t=>.2+.8*ez(S01(t,TD+.12,o.tp-TD-.12));
 const el=(c,t,X,av)=>{const ga=c.globalAlpha,g0=ga*(o.libre?1-S01(t,o.tr+.1,.35):1);for(const q of E){if(t<q.d)continue;const p=pt(q,t,X);if(p.av!==av)continue;c.globalAlpha=g0*(p.z>=1?1:lp(.6,1,cl(p.m*1.4+.7)))*S01(t,q.d,.08);
   if(p.u>=1&&p.z<.3)LB.fx.virgule(c,CX,CY+(q.i%3-1)*13,RX,RY,p.a-.55,p.a-.06,(1.5+.9*p.m)*(1-p.z*3),o.sil||T('lum',.5,.6));
   o.puce(c,p.x,p.y,p.z>=1?p.an:p.an+(o.queue&&p.z<=0?PI:0),p.k)}c.globalAlpha=ga};
 const act=t=>t>=o.e0&&t<o.tr+(o.libre?.45:0);
 return{mil(c,t,X){if(act(t))el(c,t,X,false)},
 dev(c,t,X){if(!act(t))return;const pl=t>=o.tp,B=[o.C[0]+(pl?Math.sin(t*70)*2:0),o.C[1]+(pl?Math.cos(t*83)*1.6:0)],r=o.R*plein(t)*S01(t,TD+.1,.15)*(o.libre?0:1);if(r>1)VO.noyau(c,o.mat,B[0],B[1],r,{seed:9,time:t});el(c,t,X,true);if(r>1)VO.noyauDessus(c,o.mat,B[0],B[1],r,pl?S01(t,o.tp,.3):0,9)}}};
/* ---- le cri qui explose autour de lui ---- (Kevin, 23 déc., 17 h 51 : « un souffle qui explose tout autour du veilleur, genre le cri du cerf ») même lecture que le brame du C3 :
   le souffle ne s'arrête pas, s'écrase sur la garde et passe tout autour (par-dessus, derrière, au ras du sol devant ; jamais sur le visage) : on tient. Puis la boule l'avale : on relâche.
   o = {e0 départ, t0 il touche, tc la boule commence à prendre, tp pleine, tr relâchée, C, R, mat, puce, src(X)} */
const CRI={r:92,ry:94,h:60,vit:1.9,part:.42,psi:[-1.75,-1.5,-1.3,-1.05,-.8,-.5,-.2,.1,-2.3,-2.8,1.95,2.2,2.5,2.8,-1.62,3.05]};
/* une lame de souffle : effilée aux deux bouts, trois tons mats, sans contour */
const lame=(c,f,a,b,W,ton)=>{const n=18,Q=[],N_=[];for(let i=0;i<=n;i++)Q.push(f(a+(b-a)*i/n));for(let i=0;i<=n;i++){const p=Q[Math.max(0,i-1)],q=Q[Math.min(n,i+1)],h=Math.hypot(q[0]-p[0],q[1]-p[1])||1;N_.push([-(q[1]-p[1])/h,(q[0]-p[0])/h])}
 for(const [k,d,v] of [[1,0,.3],[.62,-.1,.52],[.26,-.16,.86]]){c.fillStyle=T(ton||'lum',v);c.beginPath();const e=i=>W*.5*Math.pow(Math.sin(PI*i/n),.8)*(.6+.5*i/n);for(let i=0;i<=n;i++){const z=e(i)*(k+d);c.lineTo(Q[i][0]+N_[i][0]*z,Q[i][1]+N_[i][1]*z)}for(let i=n;i>=0;i--){const z=e(i)*(k-d);c.lineTo(Q[i][0]-N_[i][0]*z,Q[i][1]-N_[i][1]*z)}c.fill()}};
/* libre : le souffle n'est pas avalé, il ne fait que peser et rejaillir : un simple « tenir ». ton : gamme des lames. src(X,j) : départ de la lame j */
const cri=o=>{if(o.libre)o.C=[HX,HY];const O=[HX+4,HY-CRI.h],ca=Math.cos(.42),sa=Math.sin(.42),
 /* ψ : -π/2 par-dessus, 0 à -π/2 et au-delà derrière selon le signe de la profondeur, π/2 au ras du sol */
 sph=(ps,th,r)=>{const z=Math.sin(th)*Math.cos(ps),h=Math.sin(th)*Math.sin(ps),d=Math.cos(th);return[O[0]+r*CRI.r*(d*ca-h*sa*.5),Math.min(HY+5+12*Math.abs(z),O[1]+r*CRI.ry*(-d*sa+h)+0*z)]},
 av=j=>CRI.psi[j]>1.2||j===0||j===14,
 pris=t=>o.libre?0:S(t,o.tc,o.tc+.4),plein=t=>.2+.8*ez(S01(t,o.tc+.05,o.tp-o.tc-.05)),
 pt=(j,v,t,A)=>{const ps=CRI.psi[j],P=CRI.part,q=sph(ps,.35,1);let p;if(v<P){const u=v/P,M=[lp(A[0],q[0],.5),lp(A[1],q[1],.5)+Math.sin(ps)*46-14],w=1-u;p=[w*w*A[0]+2*u*w*M[0]+u*u*q[0],w*w*A[1]+2*u*w*M[1]+u*u*q[1]]}
  else{const u=(v-P)/(1-P);p=sph(ps,.35+2.25*u,1+.85*Math.pow(S01(u,.45,.55),2)+.05*Math.sin(j*3+t*9))}
  const k=pris(t)*S(v,P*.55,.8);if(k>0){const an=j*1.7+v*2.6+t*5.2,R=o.R*.8*plein(t)+(1-S(v,P,1))*40;p=[lp(p[0],o.C[0]+Math.cos(an)*R,k),lp(p[1],o.C[1]+Math.sin(an)*R*.8,k)]}return p},
 trace=(c,t,X,dev)=>{const g0=c.globalAlpha,fin=o.tp-.12;CRI.psi.forEach((ps,j)=>{if(av(j)!==dev&&!(pris(t)>.5&&dev&&j%2))return;if(pris(t)>.5&&!dev&&j%2)return;const A=o.src(X,j),a=[A[0],A[1]+22*(H2(j,3)-.5)];
   for(let m=0;m<9;m++){const te=o.e0+(m?m*.19+((j*.618)%1)*.17-.08:H2(j,12)*.05);if(te>fin-.2||t<te)continue;const L=m?.46:.6,h=(t-te)*CRI.vit,b1=Math.min(1-.2*pris(t),h),b0=Math.max(0,h-L);if(b1-b0<.05)continue;
    const al=(dev?1:.62)*(1-S01(b0,.5,.45))*(1-pris(t)*S01(b1,.8,.2)*.6);if(al<=.02)continue;c.globalAlpha=g0*al;lame(c,v=>pt(j,v,t,a),b0,b1,(dev?15:12)*(o.W||1)*(.55+.75*H2(j+m*3,8)),o.ton)}});
  /* lambeaux de lumière portés par le cri */for(let i=0;i<26;i++){const tb=o.e0+(fin-.3-o.e0)*(i+H2(i,5))/26,j=(i*5)%CRI.psi.length;if(av(j)!==dev)continue;const v=(t-tb)*CRI.vit*(.8+.3*H2(i,6));if(v<=0||v>=1)continue;const A=o.src(X,j),a=[A[0],A[1]+30*(H2(i,4)-.5)],p=pt(j,v,t,a),q=pt(j,Math.max(0,v-.03),t,a);c.globalAlpha=g0*(dev?1:.7)*(1-S01(v,.82,.18));o.puce(c,p[0],p[1],Math.atan2(p[1]-q[1],p[0]-q[0])+PI,(.32+.3*H2(i,7))*S01(v,0,.12))}c.globalAlpha=g0},
 act=t=>t>=o.e0&&t<o.tr+(o.libre?.35:0);
 return{mil(c,t,X){if(act(t))trace(c,t,X,false)},
 dev(c,t,X){if(!act(t))return;const d=t-o.t0;if(d>0&&d<1.1){CD.bouffee(c,HX-70,GY+6,d,90,44,31,{dur:1.1});CD.bouffee(c,HX+84,GY+6,d,90,44,37,{dur:1.1})}
  /* il éclate sur la garde : des lames partent tout autour ; un souffle libre rejaillit ainsi tant qu'on tient */for(let n=0;n<(o.libre?5:1);n++){const d=t-o.t0-n*.24;if(d<=.06||d>=.75||n&&o.t0+n*.24>o.tr-.25)continue;const g0=c.globalAlpha;for(let i=0;i<17;i++){const an=-3.35+i*.225+(H2(i+n*17,81)-.5)*.16,z=S01(d,.06+.07*H2(i,82),.55),e=1-(1-z)*(1-z)*(1-z),r0=lp(1.12,1.75+.6*H2(i+n*17,83),e),l=Math.min(r0-1.02,(.4+.5*H2(i,84))*(1-z*.6));if(z<=0||z>=1)continue;c.globalAlpha=g0*(1-S01(z,.6,.4));lame(c,v=>{const q=r0-l+l*v;return[HX+4+Math.cos(an+.12*v)*CRI.r*q,HY-CRI.h+Math.sin(an+.12*v)*CRI.ry*q]},0,1,(o.libre?19:13)*(1-z*.5),o.ton)}c.globalAlpha=g0}
  const pl=t>=o.tp,B=[o.C[0]+(pl?Math.sin(t*70)*2:0),o.C[1]+(pl?Math.cos(t*83)*1.6:0)],r=o.R*(o.libre?0:plein(t)*S01(t,o.tc+.05,.15));if(r>1)VO.noyau(c,o.mat,B[0],B[1],r,{seed:21,time:t});trace(c,t,X,true);
  if(r>1){const N=Math.round(14*plein(t));for(let i=0;i<N;i++){const b=i*2.4+t*5.2;o.puce(c,B[0]+Math.cos(b)*r*.82,B[1]+Math.sin(b)*r*.66,b+PI/2,.4)}VO.noyauDessus(c,o.mat,B[0],B[1],r,pl?S01(t,o.tp,.3):0,21)}}}};
/* le coup : la boule éclate sur la tête ; une part de ses éléments passe derrière lui, tout retombe */
const eclatB=(c,t,k,X,av)=>{const b=k.boule,d=t-k.hit;if(!b||d<0||d>1.3)return;if(!k.im)k.im=k.P(X);const F=k.im,g0=c.globalAlpha;for(let i=0;i<22;i++){if((i%5<2)===av)continue;const a=-.55+(H2(i,71)-.5)*3.8,v=190+330*H2(i,72),f=1-Math.exp(-d*3.4),x=F[0]+Math.cos(a)*v*f*.62+Math.sin(d*5+i)*8*d,y=Math.min(HY+4+16*H2(i,73),F[1]+Math.sin(a)*v*f*.55+(b.v||230)*d*d*(.6+.6*H2(i,74))),al=1-S01(d,.7+.4*H2(i,75),.25);if(al<=0)continue;c.globalAlpha=g0*al;b.puce(c,x,y,i+d*(4+5*H2(i,76))*(i%2?1:-1),(.4+.35*H2(i,77))*(1-.4*d))}c.globalAlpha=g0};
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
