/* ---------- la fin des Frères (planche docs/planches/c4-defaites.html, décision docs/decisions/2026-12-23-c4-defaites.md) ----------
   Tout part de S.f.mort {b : le dernier Frère, t0 : le coup, c0, v0 : avance et vitesse de la terrasse à cet instant, r0, y0} ; instants dans P1T.fin. */
/* Le dernier Frère : sa lanterne tombe et se brise ; il chancelle, un genou puis l'autre. Il tend la main vers la flamme, le geste de l'entrée.
   Cette fois le Veilleur s'arrête et baisse la lanterne : le gel de ses épaules fond, son regard se réchauffe et s'éteint. La chaîne se tend, la porte s'ouvre. */
const FIN1=(()=>{const TF1=P1T.fin;
const pis=L=>t=>{if(t<=L[0][0])return L[0][1];const n=L.length;if(t>=L[n-1][0])return L[n-1][1];let i=1;while(L[i][0]<t)i++;const a=L[i-1],b=L[i],m=b[2];let u=(t-a[0])/(b[0]-a[0]);u=m==='a'?u*u:m==='d'?1-(1-u)*(1-u):m==='l'?u:u*u*(3-2*u);return a[1]+(b[1]-a[1])*u};
const am=(t,t0,A,w,k)=>t<t0?0:A*Math.sin((t-t0)*w)*Math.exp(-(t-t0)*k),S1=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),e3=v=>v*v*(3-2*v);
const P={dx:pis([[0,0],[.16,34,'d'],[.36,50],[.62,96],[.8,102],[1.02,94,'a'],[1.3,98],[1.62,90,'a']]),
 g:pis([[0,.001],[.2,.001],[.55,.1],[.8,.06],[1.02,.56,'a'],[1.12,.5,'d'],[1.3,.54],[1.62,1,'a'],[1.72,.96,'d'],[1.84,1]]),
 pen:pis([[0,0],[.14,.2,'d'],[.5,-.05],[.8,.1],[1.02,-.14,'a'],[1.3,-.04],[1.62,-.12,'a'],[1.95,0],[2.5,.05],[3.55,.03],[3.95,-.2,'a'],[4.1,-.17,'d']]),
 nx:pis([[0,-22],[.12,-50,'d'],[.45,-44],[.8,-30],[1.02,-46],[1.62,-44],[1.85,-40],[2.45,-66],[3.6,-65],[3.86,-34,'a'],[4.0,-36]]),
 ny:pis([[0,-62],[.12,-104,'d'],[.45,-60],[.8,-76],[1.02,-58,'a'],[1.62,-48,'a'],[1.85,-52],[2.45,-112],[3.6,-110],[3.86,-52,'a'],[3.98,-57,'d'],[4.1,-54]]),
 fx:pis([[0,-13],[.12,-30,'d'],[.5,-20],[1.62,-15]]),fy:pis([[0,-64],[.12,-88,'d'],[.5,-58],[1.62,-50],[3.6,-52],[4,-44]])};
/* la terrasse : il ralentit, s'arrête devant lui, puis reprend sa marche vers la porte */
const cam=(M,e)=>{const d=.5,a=e<d?M.v0*(e-e*e/2/d):M.v0*d/2,m=Math.max(0,e-TF1.marche),r=.7,W=TF1.pas;return M.c0+a+(m<r?W*m*m/2/r:W*(m-r/2))};
const vit=e=>e<.5?1-e/.5:e<TF1.marche?0:Math.min(1,(e-TF1.marche)/.7);
const F1={
 /* celui qui attendait son tour, hors de l'image, s'en va : personne devant la porte */
 commence(b,v){const F=S.f;F.mort={b,t0:gt,c0:F.cam,v0:v,r0:F.r.slice(),y0:b.y};b.yT=null;F.file=[];F.br=F.br.filter(q=>q===b||q.tc!=null||q.u-F.cam<W+P1D.E+40)},
 /* la terrasse et le Frère, à chaque pas de jeu ; en chancelant il recule vers la rambarde : le Veilleur pourra passer devant lui */
 avance(){const F=S.f,M=F.mort,e=gt-M.t0;M.b.y=M.y0-14*e3(S1(e,.2,.62));F.cam=cam(M,e);F.r=M.r0.map(v=>v*(1-e3(S1(e,.2,1.8))))},
 frere(b,T,o){const M=S.f.mort,e=M?T-M.t0:-1;if(e<0||b!==M.b)return;const trem=e>2.4&&e<3.6?1.1*Math.sin(T*19):0;o.br=0;o.w=0;o.marche=.8*Math.sin(Math.PI*S1(e,.2,.8));o.dx=P.dx(e);o.yaw=0;o.genou=P.g(e);o.pen=P.pen(e)+am(e,1.62,-.03,14,6);o.pose={hn:[P.nx(e),P.ny(e)+trem],hf:[P.fx(e),P.fy(e)],palm:e<.8?'up':e<1.75?'down':e<3.8?'up':'down'};
  o.tl=S1(e,...TF1.lanterne);o.fonte=e3(S1(e,...TF1.fonte))*.96;o.chaud=e3(S1(e,2.5,3.2));o.vie=(1-.35*e3(S1(e,.1,1.5))+.3*e3(S1(e,2.4,3)))*(1-e3(S1(e,...TF1.eteint)));o.bob=0;o.penche=.12*e3(S1(e,3.6,4))},
 gestes(T,h){const M=S.f.mort,e=M?T-M.t0:-1;if(e<0)return;h.k=1;h.sq=1;h.air=0;h.side=0;h.y=h.gy=VY;h.pose=vit(e)>.12?'walk':'idle';
  /* il baisse la lanterne à hauteur de la main tendue, puis la relève */
  const k=e3(S1(e,1.9,2.5))*(1-e3(S1(e,3.95,4.45))),q=am(e,2.5,.02,7,3)*k,mx=(a,b)=>a+(b-a)*k;if(k>0){h.pose='idle';h.o={hand:[mx(40,50),mx(-64,-50)],staff:[[mx(37,16),mx(0,-14)],[mx(43,90)+q*60,mx(-140,-98)]],glow:.25+.5*k,lit:k>.4?1:0,dx:4*k,anim:{lampe:-.6*k+am(e,2.45,.12,6,2.2)+.03*Math.sin(T*2.6)}}}else h.o={vit:TF1.pas*vit(e)};
  if(e<.35){h.glow=Math.max(h.glow,1-e/.35)}},
 apres(T){const M=S.f.mort;return M?e3(S1(T-M.t0,4,5.2)):0},
 zoom(T){const M=S.f.mort,e=M?T-M.t0:-1;return e<0?0:.3*e3(S1(e,1.2,2.6))*(1-e3(S1(e,4.0,5.6)))},
 effets(c,T,ST,out){const M=S.f.mort,e=M?T-M.t0:-1;if(e<0)return;const b=M.b,i=S.f.br.indexOf(b),s=ST[i];if(!s)return;const z=s.k*s.sc,X=s.x+s.o.dx,Y=s.y+b.dy,d1=e-TF1.lanterne[1];
  if(d1>=0&&d1<1){G4.bris(c,X-60*z,Y,d1,16,130,611,.8)}for(const [t,n] of [[TF1.genou1,40],[TF1.genou2,62]])G4.poudre(c,X-6,Y+2,e-t,n,16,612+n,1);
  /* l'eau du gel : gouttes qui prennent la couleur de la flamme, petite flaque qui reste */
  const f=S1(e,...TF1.fonte);if(f>0){c.fillStyle='rgba(20,52,84,.55)';c.beginPath();c.ellipse(X-4,Y+3,52*z*e3(S1(e,2.5,4)),6*z*e3(S1(e,2.5,4)),0,0,Math.PI*2);c.fill();c.fillStyle='rgba(255,205,140,.35)';c.beginPath();c.ellipse(X-24*z,Y+2,18*z*e3(S1(e,2.6,3.4))*(1-.75*S1(e,4,5)),1.6*z,0,0,Math.PI*2);c.fill();
   for(let j=0;j<15;j++){const t=TF1.fonte[0]+.12+j*.115,d=e-t,x=X+[-27,24,-20,-31,17,-12,28][j%7]*z,y0=Y-(j%3?64:78)*z;if(d<0||d>.62)continue;const pend=Math.min(1,d/.22),y=y0+(d>.22?.5*900*(d-.22)*(d-.22):0),r=1.9*pend;if(y>Y+3)continue;c.fillStyle=x<X?'#ffdca6':'#d6f2f4';c.beginPath();c.moveTo(x,y-r*2.4);c.quadraticCurveTo(x+r*1.3,y,x,y+r);c.quadraticCurveTo(x-r*1.3,y,x,y-r*2.4);c.fill()}}
  /* son dernier souffle, tiède, monte et se défait */const o=out[i];if(o&&o.mouth){const q=(e-3.45)/1.5;if(q>0&&q<1)G4.buee(c,[o.mouth[0]-10*q,o.mouth[1]-26*q],q*1.2,1)}}};
return F1})();
