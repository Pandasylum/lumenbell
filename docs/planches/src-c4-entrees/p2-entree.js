/* ---------- l'entrée de la Sentinelle ----------
   On remonte la lame prise dans la glace jusqu'au heaume, vide. Le gel craque, la tête se redresse par à-coups, le froid en coule. Elle arrache l'épée, salue, la pointe sur le Veilleur, puis se remet en garde, soudée au sol. */
const ENT2=(()=>{const pis=L=>t=>{if(t<=L[0][0])return L[0][1];const n=L.length;if(t>=L[n-1][0])return L[n-1][1];let i=1;while(L[i][0]<t)i++;const a=L[i-1],b=L[i],m=b[2];let u=(t-a[0])/(b[0]-a[0]);u=m==='a'?u*u:m==='d'?1-(1-u)*(1-u):m==='l'?u:u*u*(3-2*u);return lp(a[1],b[1],u)};
const am=(t,t0,A,w,k)=>t<t0?0:A*Math.sin((t-t0)*w)*Math.exp(-(t-t0)*k),S1=(t,a,d)=>cl((t-a)/d),PEL=[-10,-160],E2T={craque:[3.3,3.76],arrache:5.6,salut:[6.95,8.2],pointe:8.72,plante:10.5,titre:8.6,fin:11.7};
const P={c:pis([[0,.25],[3.3,.25],[3.42,.16,'d'],[3.72,.175],[3.86,.05,'d'],[4.1,.065],[4.55,-.07],[5.1,-.07],[5.5,.1],[5.74,-.2,'d'],[6.2,-.03],[6.9,.05],[8.15,.05],[8.72,-.13,'a'],[8.95,-.09],[10,-.09],[10.3,.04],[10.55,-.08,'a'],[11.2,0]]),
 r:pis([[4.5,0],[4.85,.035],[5.5,-.08],[5.72,.14,'d'],[6.1,.05],[6.5,-.05],[6.95,.02],[8.15,.02],[8.35,.05],[8.72,-.09,'a'],[8.95,-.055],[10,-.05],[10.28,.04],[10.5,-.05,'a'],[11.2,0]]),
 x:pis([[4.5,0],[5.5,-5],[5.72,11,'d'],[6.5,0],[8.35,4],[8.72,-9,'a'],[10,-6],[10.5,-2],[11.2,0]]),y:pis([[4.5,0],[4.85,-3],[5.5,9],[5.72,-6,'d'],[6.1,0],[10.28,-4],[10.5,7,'a'],[11.2,0]]),
 hx:pis([[4.8,-20],[5.5,-20],[5.72,-34,'d'],[6.0,-40],[6.45,-70],[6.95,-46],[8.15,-45],[8.35,-40],[8.72,-62,'a'],[8.95,-57],[10,-58],[10.28,-27],[10.5,-20,'a'],[11.2,-20]]),
 hy:pis([[4.8,-190],[5.5,-173],[5.72,-262,'d'],[6.0,-250],[6.45,-214],[6.95,-160],[8.15,-158],[8.35,-160],[8.72,-203,'a'],[8.95,-206],[10,-205],[10.28,-240],[10.5,-171,'a'],[10.7,-174],[11.2,-190]]),
 A:pis([[5.5,1.57],[5.72,1.66,'d'],[6.0,1.86],[6.8,4.62,'a'],[6.98,4.8,'d'],[7.2,4.71],[8.15,4.71],[8.35,4.86],[8.72,2.12,'a'],[8.86,2.28],[9.02,2.21],[10,2.22],[10.28,1.57],[11.2,1.57]])};
function etat(t){const eff=t>5&&t<5.6?1.3*Math.sin(t*70)*S1(t,5,.4):0,X=P.x(t)+eff,Y=P.y(t)+am(t,10.5,2,20,6),r=P.r(t),ca=Math.cos(r),sa=Math.sin(r),R=p=>{const x=p[0]-PEL[0],y=p[1]-PEL[1];return[PEL[0]+X+x*ca-y*sa,PEL[1]+Y+x*sa+y*ca]},H=[P.hx(t)+eff*.5,P.hy(t)+Math.sin(t*1.3)*1.2],A=P.A(t)+am(t,8.86,.02,24,4);return{X,Y,r,R,H,A,c:P.c(t)+r}}
const Zc=pis([[0,2.25],[.5,2.25],[2.95,2.05],[4.2,1.95],[5.05,1.2],[5.5,1.27],[5.74,1.16,'d'],[6.7,1],[8.4,1],[8.75,1.05,'a'],[9.6,1]]),X_=pis([[0,646],[2.95,642],[4.2,636],[5.05,470],[5.5,486],[6.9,468],[9.5,480]]),Y_=pis([[0,356],[.5,350],[2.95,140],[4.2,142],[5.05,262],[9.5,270]]);
/* sillage de la lame : le croissant entre deux instants */
function sillage(c,t,a,b){if(t<a||t>b+.12)return;for(let k=0;k<5;k++){const u=Math.max(a,t-.028*(k+1)),v=Math.max(a,t-.028*k),p=etat(u),q=etat(v),z=(s,l)=>[s.H[0]+Math.cos(s.A)*l,s.H[1]+Math.sin(s.A)*l],m=(p.A+q.A)/2,h=[(p.H[0]+q.H[0])/2,(p.H[1]+q.H[1])/2],l=l=>[h[0]+Math.cos(m)*l,h[1]+Math.sin(m)*l],A=z(p,236),B=z(q,236),C=z(q,184+k*9),D=z(p,184+(k+1)*9);if(Math.abs(q.A-p.A)<.01)continue;c.fillStyle='rgba(206,238,246,'+.3*(1-k/5)*(1-k/5)+')';c.beginPath();c.moveTo(...A);c.quadraticCurveTo(...l(236/Math.cos((q.A-p.A)/2)),...B);c.lineTo(...C);c.lineTo(...D);c.closePath();c.fill()}}
const eclair=(c,x,y,r,a)=>{if(a<=0)return;c.save();c.globalAlpha*=a;c.fillStyle='#fffbe8';c.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.16:r*(i%4?.6:1),h=i*Math.PI/4;c.lineTo(x+Math.cos(h)*q,y+Math.sin(h)*q)}c.fill();c.restore()};
const F2={on:false,E2T,
 cam(c,t){const z=LB.motion.reduced()?1:Zc(t);let s=0;if(LB.access.get('shake'))for(const [a,b] of [[3.32,1],[3.78,1.4],[5.6,8],[8.72,2.5],[10.5,5]])if(t>a&&t<a+.38)s+=b*(1-(t-a)/.38);const w=480/z,h=270/z;c.translate(480+Math.sin(t*71)*s,270+Math.cos(t*63)*s*.6);c.scale(z,z);c.translate(-Math.max(w,Math.min(960-w,X_(t))),-Math.max(h,Math.min(540-h,Y_(t))))},
 heros(v,T){const s=scene();if(!F2.on||!s||s.k!=='entree')return v;const t=heureP2(s),E=P2T.entree,o={id:1};
  if(t<3.2)return{...v,pose:'walk',x:lerp(E.x,VX,t/3.2),o:{}};const g=t>5.62&&t<6.5,r=es(S1(t,7.25,.45))*(1-es(S1(t,8.45,.3)));
  return{x:VX,pose:g?'block':t>7.25&&t<8.75?'raise':'idle',k:g?1:r||1,bloc:-1,dome:0,o:{...o,dx:-am(t,5.62,8,8,3)-9*es(S1(t,8.7,.18))*(1-es(S1(t,10.4,.6)))}}},
 ombre(c,t){SO4.ombreLame(c,S1(t,8.55,.22),1-S1(t,10,.35))},
 dessine(c,t,T){const S=etat(t),J=Q.jambes,hn=S.R([-44,-158]),hl=S.R([22,-158]),dans=f=>{c.save();c.translate(PEL[0]+S.X,PEL[1]+S.Y);c.rotate(S.r);c.translate(-PEL[0],-PEL[1]);f();c.restore()};
  c.save();c.translate(SX+S.X*.8,GY);c.transform(1,0,-S.r*.9,1,0,0);c.translate(-SX,-GY);cape(c,T+S.r*14);c.restore();
  c.save();c.translate(SX,GY);const dj=(a,co,n)=>{const d=t-5.6,v=d>0&&d<1.6?5*Math.sin(d*34)*Math.exp(-d*3.4):0;P1D.chaine(c,a,[co[0],co[1]+v],n-(t>5.4&&t<8.2?4*S1(t,5.4,.2):0),1)};dj([160,2],S.R([42,-156]),10);
  FIN2.membre2(c,hl,[25,-14],'l');FIN2.membre2(c,hn,[-42,-14],'n');
  dans(()=>c.drawImage(Q.buste,-SB.ox,-SB.oy,SB.w,SB.h));
  const ca=Math.cos(S.A),sa=Math.sin(S.A),Hl=[S.H[0]-ca*PRISE,S.H[1]-sa*PRISE],sF=S.R(SHF),sN=S.R(SHN),el=brasA(c,Q.loin,sF,Hl);
  dans(()=>autour(c,SHF,Math.max(-.35,Math.min(.2,(Math.atan2(el[1]-sF[1],el[0]-sF[0])-S.r-1.57)*.3)),()=>c.drawImage(Q.epl,PB.xl,PB.y,PB.w,PB.h)));
  const n=S.R(COU);c.save();c.translate(n[0],n[1]);c.rotate(S.c);c.scale(.95,.95);c.drawImage(Q.entier,-HM.ox,-HM.oy,HM.w,HM.h);c.restore();
  const ep=brasA(c,Q.pres,sN,S.H);let ua=Math.atan2(ep[1]-sN[1],ep[0]-sN[0]);if(ua<0)ua+=TAU;dans(()=>autour(c,SHN,Math.max(-.15,Math.min(.45,(ua-S.r-1.75)*.35)),()=>c.drawImage(Q.ep,PB.x,PB.y,PB.w,PB.h)));
  sillage(c,t,6.05,6.98);sillage(c,t,8.35,8.74);
  c.save();c.beginPath();c.rect(-600,-700,1200,697);c.clip();c.translate(S.H[0],S.H[1]);c.rotate(S.A);c.drawImage(Q.epee,-SW.ox,-SW.oy,SW.w,SW.h);c.restore();poing(c,Q.loin,Hl,S.A);poing(c,Q.pres,S.H,S.A);
  c.drawImage(Q.gel,-SB.ox,-SB.oy,SB.w,SB.h);dj([-150,2],S.R([-62,-170]),14);
  /* la glace remonte le long de la lame, puis éclate */
  if(t<5.62||t>10.5){const px=S.H[0]+ca*((-3-S.H[1])/sa);neige(c,px-20,px+20,2,9,7,-1);if(t<5.62)for(const [x,a,l,w,v] of [[-34,-.3,46,9,.02],[-6,.28,40,8,-.06],[-22,-.06,60,9,.08]])cristal(c,x+eps(t)*x*.02,2,a,l*(1+.06*S1(t,5.2,.4)),w,v)}
  if(sa>.99&&t>5&&t<5.62)for(let i=0;i<3;i++){const u=S1(t,5+i*.17,.4);if(u>0)LB.fx.brisure(c,[[-22,-8-i*12],[-34+i*22,-24-i*6],[-26+i*16,-44]],u,2.2,'#f4fffb',.4)}
  /* le froid coule du heaume dès qu'il bouge */
  const f=S1(t,3.35,.6);if(f>0)for(let k=0;k<5;k++){const u=((t-3.35)*.34+k/5)%1;if((t-3.35)*.34+k/5<1&&k&&t<4.4)continue;const g=c.globalAlpha;c.globalAlpha=g*.55*f*Math.sin(u*Math.PI);LB.fx.virgule(c,n[0]-32-u*30,n[1]-18+u*u*80,8+u*18,6+u*11,2+k,4.9+k,4,k%2?'#dff6f4':'#86cfe0');c.globalAlpha=g}
  /* le reflet court sur la lame levée ; la pointe luit quand elle vise */
  const q=S1(t,7.25,.75);if(q>0&&q<1){const l=30+205*q;eclair(c,S.H[0]+ca*l,S.H[1]+sa*l,26,Math.sin(q*Math.PI))}const g=S1(t,8.8,.5);if(g>0&&g<1)eclair(c,S.H[0]+ca*238,S.H[1]+sa*238,30,Math.sin(g*Math.PI));
  c.restore();
  const h=[SX+n[0],GY+n[1]];ENT1.paquets(c,h[0]-6,h[1]-60,t-3.32,60,820);G4.bris(c,h[0]-22,h[1]-10,t-3.34,12,80,821,.55);ENT1.paquets(c,h[0]+4,h[1]-62,t-3.78,64,822);ENT1.paquets(c,h[0]-30,h[1]+6,t-3.84,30,831);G4.bris(c,h[0]-14,h[1]-6,t-3.8,18,110,823,.6);for(const [x,g] of [[-78,824],[-50,832],[54,833]])ENT1.paquets(c,SX+x,GY-280,t-4.6-(g%3)*.06,56,g);
  SO4.eclats(c,P2G.motte[0],P2G.motte[1]-8,t-5.6,{n:44,v:470,s:14,seed:61,sol:VY+8,vie:1.3});for(const [x,y,s] of [[470,78,.12],[318,74,.2],[800,96,.16],[390,52,.3],[880,150,.26]])for(let k=0;k<2;k++)ENT1.paquets(c,x+k*22,y,t-5.6-s-k*.1,70,826+x+k);
  SO4.eclats(c,SX-20,GY-6,t-10.5,{n:22,v:300,s:10,seed:62,sol:VY+8,vie:1})}};
const eps=t=>t>5&&t<5.6?Math.sin(t*70):0;
return F2})();
