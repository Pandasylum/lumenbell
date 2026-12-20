/* Planche « sorts restants » · C3 (le Bois-Sourd). Glissé dans l'IIFE du vrai Chapitre III : Avant = jeu actuel, Après = ces fonctions.
   Les deux derniers sorts encore dessinés à l'ancienne passent au rendu des ronces validé le 18 déc. (RONCE_FX, 26-fx.js) et au volume des décors du C1 :
   - les bras-racines de la rage de la masse (phase II) : plus de ruban brun plat à filet vert. Une racine en volume (dessous dans l'ombre, flanc, dessus tourné vers la lune, liseré de lune),
     nœuds et écorce, grandes épines pâles ; les bras de l'arrière sont plus sombres (profondeur) ; la sève ne court plus en néon sur toute la longueur : une fissure à cœur clair
     qui s'ouvre de la masse vers la pointe et arrive à la pointe au moment du coup ; plantée, la main à trois doigts soulève la terre (mottes, ombre de contact) ; brisée, elle montre son bois clair ;
   - la ronce du Semis (phase I, aussi le bourgeon de la ronce jetée) : tige sombre à trois tons, liseré de lune, crochets pâles à deux tons, goutte de sève aux pointes (le danger),
     terre fendue et mottes au pied ; plus de brun cerné de noir ni de vert fluo.
   L'annonce au sol (poche de sève) n'est pas touchée. Aucune durée, aucune position, aucune fenêtre ne change. Réglages dans VDT. */
const VDT={ombre:'#0c0b06',terre:['#0a0c07','#1c2114','#2e3520'],clair:['#8f8662','#c9bd94'],
  bras:{w:[40,12],dessus:.3,flanc:.72,noeud:5,epine:[3,13],doigt:[11,2.5],seve:[.1,.04]},      /* bandes (part de la largeur), pas des nœuds et des épines, fissure de sève (part de la largeur) */
  ronce:{flanc:.62,liseré:.55,goutte:3.2,mottes:5}};
const VD={on:true,garde:true};
/* ruban en volume : o.back (arrière, plus sombre), o.seve 0..1 (alpha), o.sq 0..1 (jusqu'où la fissure est ouverte), o.amb (ambre du contre), o.epines, o.noeuds */
VD.ruban=function(c,Q,w0,w1,o){o=o||{};const T=RONCE_FX,Z=VDT.bras,L=Q.length;if(L<2)return;const A=[],B=[];let sa=0,sb=0;
  for(let i=0;i<L;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(L-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(L-1))/2;A.push([Q[i][0]-dy/l*w,Q[i][1]+dx/l*w]);B.push([Q[i][0]+dy/l*w,Q[i][1]-dx/l*w]);sa+=A[i][1]-A[i][0]*.4;sb+=B[i][1]-B[i][0]*.4}
  const U=sb<sa?B:A,D=sb<sa?A:B,mix=(k)=>U.map((p,i)=>[lerp(p[0],D[i][0],k),lerp(p[1],D[i][1],k)]),tn=o.back?[VDT.ombre,T.tige[0],T.tige[1]]:[T.tige[0],T.tige[1],T.tige[2]];
  P(c,U.concat(D.slice().reverse()),tn[0]);P(c,U.concat(mix(Z.flanc).reverse()),tn[1]);P(c,U.concat(mix(Z.dessus).reverse()),tn[2]);
  if(o.noeuds)for(let i=Z.noeud-2;i<L-2;i+=Z.noeud){const m=mix(.5)[i],d=D[i],u=U[i],q=Q[i+1],ax=q[0]-Q[i][0],ay=q[1]-Q[i][1],al=Math.hypot(ax,ay)||1,e=2.2+(w0+(w1-w0)*i/(L-1))*.05;
    P(c,[[u[0],u[1]],[m[0]+ax/al*e,m[1]+ay/al*e],[d[0],d[1]],[m[0]-ax/al*e*.4,m[1]-ay/al*e*.4]],'rgba(5,5,2,.5)');                       /* anneau d'écorce */
    if(!o.back&&i%2)strk(c,[[lerp(u[0],d[0],.12)+ax/al*e*1.6,lerp(u[1],d[1],.12)+ay/al*e*1.6],[lerp(u[0],d[0],.3)+ax/al*e*2.4,lerp(u[1],d[1],.3)+ay/al*e*2.4]],[[1.2,DEC.RIM(.3)]])}
  strk(c,U,[[o.back?1:1.7,DEC.RIM(o.back?.18:.55)]]);
  if(o.epines)for(let j=2;j<L-1;j+=Z.epine[0]){const p=Q[j],q=Q[j+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),cx=Math.cos(an),cy=Math.sin(an),sd=j%2?U:D,u=sd[j],nx=u[0]-p[0],ny=u[1]-p[1],nl=Math.hypot(nx,ny)||1,
      Le=Z.epine[1]*(.6+.4*(w0+(w1-w0)*j/(L-1))/w0),tp=[u[0]+nx/nl*Le+cx*Le*.55,u[1]+ny/nl*Le+cy*Le*.55],b0=[u[0]-cx*4.5,u[1]-cy*4.5],b1=[u[0]+cx*4.5,u[1]+cy*4.5];
    P(c,[b0,tp,b1],o.back?T.os[0]:T.os[1]);if(!o.back)P(c,[b0,tp,[u[0],u[1]]],T.os[2])}
  if(o.seve>0&&o.sq>0){const n=Math.max(2,Math.round((L-1)*Math.min(1,o.sq))),F=[];for(let i=1;i<=n&&i<L;i++){const m=mix(.5+.16*Math.sin(i*1.9)),w=(w0+(w1-w0)*i/(L-1));F.push([m[i][0],m[i][1],w])}
    if(F.length>1){const a=Math.min(1,o.seve),wm=w0*Z.seve[0];c.save();c.globalAlpha*=a;strk(c,F,[[wm+2,'#0a0c05'],[wm,VE[1]],[Math.max(1,w0*Z.seve[1]),VE[3]]]);
      const h=F[F.length-1],e=wm*.9;if(o.sq<1)P(c,[[h[0],h[1]-e],[h[0]+e,h[1]],[h[0],h[1]+e],[h[0]-e,h[1]]],VE[3]);c.restore()}}                        /* la tête de la fissure avance vers la pointe */
  if(o.amb>0){c.lineCap='round';c.lineJoin='round';for(const [k,cc] of[[1,'rgba(255,190,80,'+.35*o.amb+')'],[.45,'rgba(255,214,120,'+o.amb+')'],[.18,'rgba(255,251,234,'+o.amb+')']]){c.strokeStyle=cc;c.lineWidth=Math.max(1.2,w0*k);c.beginPath();Q.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}}};
/* un bras-racine de la rage de la masse : même tracé, mêmes temps que armQ */
VD.bras=function(c,a,i,u,sap,amb,fall,t,E){const Z=VDT.bras,pts=u2=>{const Pp=[],n=26;for(let j=0;j<=n*u2+1e-6;j++)Pp.push(bz2(a.S,a.C,E,Math.min(u2,j/n)));if(Pp.length<2)Pp.push(bz2(a.S,a.C,E,u2));return Pp};
  let Q=pts(u);const tr=Math.sin(t*30+i)*1.2*(u>=1?1:0);Q=Q.map((q,j)=>[q[0]+tr*j/Q.length,q[1]]);const back=i%2===1;
  if(fall>0){const al=1-RGp(fall,.5,.95);if(al<=0)return;c.save();c.globalAlpha*=al;const half=Math.floor(Q.length/2);[Q.slice(0,half+1),Q.slice(half)].forEach((H,k)=>{const p0=H[k?0:H.length-1];c.save();c.translate(0,520*fall*fall*(k?1:.7));c.translate(p0[0],p0[1]);c.rotate((k?-1:1)*(.6+i*.1)*fall);c.translate(-p0[0],-p0[1]);
    VD.ruban(c,H,k?22:38,k?10:22,{back:true,epines:1,noeuds:1,amb:amb*.5});
    for(let m=-1;m<=1;m++)P(c,[[p0[0]-5+m*6,p0[1]],[p0[0]+m*8,p0[1]+(k?-1:1)*(9+3*Math.abs(m))],[p0[0]+5+m*6,p0[1]]],VDT.clair[m?0:1]);c.restore()});c.restore();return}   /* bois clair de la cassure */
  if(u>=.98){const e=Q[Q.length-1];P(c,[[e[0]-44,e[1]+3],[e[0]-20,e[1]-2],[e[0]+22,e[1]-2],[e[0]+46,e[1]+3],[e[0]+20,e[1]+7],[e[0]-22,e[1]+7]],'rgba(3,5,2,.55)');}                          /* ombre de contact */
  VD.ruban(c,Q,Z.w[0],Z.w[1],{back,epines:1,noeuds:1,seve:sap,sq:u<.72?u/.72*.8:.8+.2*(u-.72)/.28,amb});
  if(u>=.98){const e=Q[Q.length-1],r=rndS(31+i*7);for(let k=-1;k<=1;k++)VD.ruban(c,[[e[0]+k*3,e[1]-6],[e[0]+k*17,e[1]-3],[e[0]+k*30,e[1]+3],[e[0]+k*38,e[1]+9]],Z.doigt[0],Z.doigt[1],{back,amb});
    for(let k=0;k<5;k++){const x=e[0]+(k-2)*15+(r()-.5)*8,y=e[1]+4+r()*3,s=4+r()*4;P(c,[[x-s,y+2],[x-s*.3,y-s*.8],[x+s*.7,y-s*.5],[x+s,y+2]],VDT.terre[1]);P(c,[[x-s*.3,y-s*.8],[x+s*.7,y-s*.5],[x+s*.2,y-s*.1]],VDT.terre[2])}}};   /* mottes soulevées */
/* ronce du Semis : mêmes trois tiges, mêmes hauteurs que ronce() */
VD.ronce=function(c,x,y,h,ph,seed,burn){if(h<=0)return;const r=rndS(seed),T=RONCE_FX,Z=VDT.ronce;c.save();c.translate(x,y);
  P(c,[[-32,1],[-14,-3],[8,-2],[30,1],[16,5],[-12,5]],VDT.terre[0]);
  for(let k=0;k<Z.mottes;k++){const mx=(k-(Z.mottes-1)/2)*13,s=(4+(k*37%5))*Math.min(1,h*2.5);P(c,[[mx-s,3],[mx-s*.4,2-s],[mx+s*.6,3-s*.6],[mx+s,4]],VDT.terre[1]);P(c,[[mx-s*.4,2-s],[mx+s*.6,3-s*.6],[mx,2.5-s*.3]],VDT.terre[2])}
  for(let k=0;k<3;k++){const sd=k-1,H=(118+r()*34)*(1-Math.abs(sd)*.22)*h,bend=(sd*26-10+(r()-.5)*10)*(.6+.4*h),cur=sd>0?1:-1,
   a=[sd*9,2],m=[sd*14+bend*.2-14,-H*.5],e=[bend+Math.sin(ph+k)*3,-H],tip=[e[0]+cur*22*h,e[1]+18*h];
   const P3=[];for(let i=0;i<=10;i++){const u=i/10;P3.push(i<10?bz2(a,m,e,u):e)}P3.push(tip);
   const w0=24-Math.abs(sd)*5,A=[],B=[];for(let i=0;i<P3.length;i++){const p=P3[i],q=P3[Math.min(P3.length-1,i+1)],o=P3[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,w=w0*(1-i/P3.length)*.5+.6;A.push([p[0]-dy/l*w,p[1]+dx/l*w]);B.push([p[0]+dy/l*w,p[1]-dx/l*w])}
   const mid=A.map((p,i)=>[lerp(B[i][0],p[0],Z.flanc),lerp(B[i][1],p[1],Z.flanc)]),bk=k===1?0:1,t0=bk?VDT.ombre:T.tige[0],t1=bk?T.tige[0]:T.tige[1],t2=bk?T.tige[1]:T.tige[2];
   P(c,A.concat(B.slice().reverse()),burn?lerpC(t0,'#c9701c',Math.min(1,burn)):t0);P(c,B.concat(mid.slice().reverse()),burn?lerpC(t1,'#ffae2a',Math.min(1,burn)):t1);P(c,B.concat(P3.slice().reverse()),burn?lerpC(t2,'#ffe08a',Math.min(1,burn)):t2);
   if(!burn)for(let i=2;i<P3.length-2;i+=2){const p=P3[i],q=mid[i];strk(c,[[p[0],p[1]],[q[0],q[1]+2.5]],[[1.1,'rgba(5,5,2,.5)']])}                       /* écorce */
   strk(c,B,[[bk?1.1:1.6,burn?'rgba(255,240,200,'+(.5+.5*Math.min(1,burn))+')':DEC.RIM(bk?.3:Z.liseré)]]);
   for(let i=2;i<P3.length-2;i+=2){const p=P3[i],q=P3[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),s2=i%4?1:-1,nx=-Math.sin(an)*s2,ny=Math.cos(an)*s2,L=12*h,cx=Math.cos(an),cy=Math.sin(an),tp=[p[0]+nx*(w0*.4+L)+cx*7,p[1]+ny*(w0*.4+L)+cy*7];
    P(c,[[p[0]+cx*3.5,p[1]+cy*3.5],tp,[p[0]-cx*3.5,p[1]-cy*3.5]],burn?'#ffd25e':T.os[1]);P(c,[[p[0]+cx*3.5,p[1]+cy*3.5],tp,[p[0],p[1]]],burn?'#fffbea':T.os[2])}
   if(!burn&&h>.5){const g=Z.goutte*Math.min(1,(h-.5)*2.4),d=cur;P(c,[[tip[0]-d*g*1.6,tip[1]-g*1.4],[tip[0]+d*g*.8,tip[1]+g*.4],[tip[0],tip[1]+g*1.9],[tip[0]-d*g*.9,tip[1]+g*.5]],VE[2]);P(c,[[tip[0]-d*g*.6,tip[1]],[tip[0]+d*g*.3,tip[1]+g*.5],[tip[0],tip[1]+g*1.5]],VE[3])}}   /* goutte de sève à la pointe */
 c.restore()};
window.__vd=VD;
/* comparateur (planche seule) : sorts forcés, phase par sort */
{const f=(n,o)=>()=>plan([n],gt,o);
VD.cfg={titre:'C3',phases:{1:'Phase I · les égarés',2:'Phase II · la masse'},
  pret:p=>S.mode==='play'&&S.ph===p&&!S.paused,
  pas:p=>{if(S.mode==='menu')startRun('normal',true);else if(S.ph!==p)enterPhase(p,{first:true});else if(S.mode==='intro')endIntro();else if(S.mode==='card')beginPlay();else if(S.paused)S.paused=false},
  calme:()=>!S.ser&&!S.cnt&&!S.roar,
  soin:()=>{S.hp=S.hpMax;S.bossHp=S.bossMax},
  tenir:()=>{S.nextAt=gt+99},reprise:()=>{S.nextAt=gt+1.2},
  sorts:[['semis','Ronces du Semis',()=>{plan(['roses'],gt);const ser=S.ser,T0=Math.max(...ser.th.map(x=>x.ti));[0,1].forEach(k=>{const ti=T0+1.2+k*.9,g={k:'bram',g:'tap',ti,t0:ti-1,ser,sp:'semis',res:null,seed:true,px:hx+70+k*40,src:0};ser.th.push(g);S.th.push(g)})},,1],['etreinte','Rage · étreinte',f('etreinte',{rage:1}),,2]]}}
