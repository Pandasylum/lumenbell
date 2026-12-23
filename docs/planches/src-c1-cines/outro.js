/* ===== outro du Chapitre I, animations refaites : mêmes six plans, mêmes textes, mêmes durées. Glissé dans OUTRO (88-cine-outro.js), dont il reprend décors et calques.
   La statue (ailes en lambeaux, sans marteau) et le plan 2 ne changent pas. ===== */
const NEUF2=(()=>{const PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=u=>u<0?0:u>1?1:u,X=LB.fx,choc=(t,a,d)=>t>=a&&t<a+d?1-(t-a)/d:0,E_=(t,a,d)=>ez((t-a)/d);
 const secoue=(c,t,s)=>{if(!reduce&&s>0)c.translate(sin(t*83)*s*.6,cos(t*71)*s)};
 /* pendant l'appel fn, les fonctions o de l'objet cible sont remplacées (le plan garde son dessin, on ne change que ce geste) */
 const avec=(O,o,fn)=>{const s={};for(const k in o){s[k]=O[k];O[k]=o[k]}try{fn()}finally{for(const k in o)O[k]=s[k]}};
 /* corbeau : posé (v = 0) ou en vol (battement w) ; m : sens */
 function corbeau(c,x,y,k,m,v,w,te){c.save();c.translate(x,y);c.scale(k*m,k);c.fillStyle='#120b22';
  if(v<.5){poly(c,[[-13,-5],[-24,1],[-22,4],[-9,-1]],'#120b22');c.beginPath();c.ellipse(-3,-7,11,6.4,-.42,0,TAU);c.fill();c.beginPath();c.ellipse(6+te*1.5,-14.5+te,4.8,4.4,0,0,TAU);c.fill();poly(c,[[9+te*1.5,-17+te],[17+te*2,-13+te*1.6],[9+te*1.5,-12+te]],'#2a2038');c.strokeStyle='#120b22';c.lineWidth=1.4;c.beginPath();c.moveTo(-3,-2);c.lineTo(-2,1);c.moveTo(1,-2);c.lineTo(2,1);c.stroke();c.strokeStyle='rgba(255,214,180,.55)';c.lineWidth=1.1;c.beginPath();c.moveTo(-12,-9);c.quadraticCurveTo(-2,-15,4,-17);c.stroke()}
  else{c.beginPath();c.ellipse(0,-6,12,4.6,-.12,0,TAU);c.fill();poly(c,[[-10,-6],[-22,-3],[-21,-9]],'#120b22');c.beginPath();c.ellipse(12,-8.5,4.4,3.8,0,0,TAU);c.fill();poly(c,[[15,-10],[22,-7.5],[15,-6.5]],'#2a2038');for(const [s,col] of [[-1,'#241a38'],[1,'#120b22']]){c.save();c.translate(1,-8);c.scale(1,-w*.9+(s<0?.12:0));c.fillStyle=col;c.beginPath();c.moveTo(7,0);c.quadraticCurveTo(4,16,-4,30);c.lineTo(-8,25);c.lineTo(-12,28);c.lineTo(-13,21);c.lineTo(-17,22);c.quadraticCurveTo(-12,8,-9,0);c.closePath();c.fill();c.restore()}}
  c.restore()}
 /* ---- 1 : la statue se refroidit, la neige s'y pose, un corbeau aussi ; le Veilleur vient allumer le fanal ---- */
 const M1={corb:4.05,pose:5,arrive:5.9,tend:6.35,feu:7,envol:7.12},FXF=150,FYF=SOMMET.SOL-90;let NAP=null;
 const G1=piste([[0,{hx:28,hy:-92,sa:-1.48,le:.02,te:0,gl:.8,ca:.2,ve:1.2}],[M1.arrive,{hx:28,hy:-92,sa:-1.48,le:.02,gl:.8}],[M1.tend-.1,{hx:24,hy:-88,sa:-1.62,le:-.03,te:.04}],[M1.feu-.08,{hx:37,hy:-94,sa:-.5,le:.12,te:.06,gl:1}],[M1.feu+.1,{hx:37,hy:-94,sa:-.5,le:.12}],[M1.feu+.4,{hx:30,hy:-94,sa:-1.3,le:-.07,te:-.08,ca:.7,ve:2.6},'o'],[M1.feu+1.1,{hx:28,hy:-93,sa:-1.46,le:.01,te:0,ca:.35,ve:1.4}],[9.5,{hx:28,hy:-93,sa:-1.47,le:.03,te:.1,gl:.8,ca:.25,ve:1.2}]]);
 function pierre(c,p,t,lt){CK.scene('o1');const S=statue(),h=S.rig.fa.W,HX=SX+h[0]*SS,HY=SY+h[1]*SS,u=ez((lt-1.7)/4.5),z=lp(3.3,1.04,u)-.04*ez((lt-6.4)/3),f=E_(lt,M1.feu,.5),pic_=1+.9*choc(lt,M1.feu+.05,.7);AUBE1.main=[HX,HY];
  c.save();cam(c,z,lp(HX+14,464,u),lp(HY-6,CK.legende()?340:292,u));
  /* le fanal est froid, puis il prend : flammes, braises et lumière au sol suivent le même feu */
  const fl=LB.fx.flamme,br=LB.fx.braises;avec(LB.fx,{flamme:(c,x,y,w,h,...r)=>{if(f>.02)fl(c,x,y,w*(.5+.5*f),h*f*pic_,...r)},braises:(c,o,t,x,y,a,...r)=>{if(f>.02)br(c,o,t,x,y,a*f,...r)}},()=>{const s=CK.S();let n=null;if(s.nap&&f<1){n=s.nap;NAP=NAP||document.createElement('canvas');NAP.width=n.e.width;NAP.height=n.e.height;const y=NAP.getContext('2d');y.globalAlpha=f;y.drawImage(n.e,0,0);s.nap={...n,e:NAP}}SOMMET.draw(c,t,z,reduce?0:BEL3.sway(t),AUBE1);if(n)s.nap=n});
  if(f>0)colGlow(c,FXF,FYF-24,150*pic_,'255,170,84',.34*f);
  drawStatue(c,SX,SY,SS);
  /* la chaleur du feu vient border la pierre */
  anneau(c,HX-4,HY+4,.9);
  coussin(c,SX-214,SX-150,SY-3,9,91,{cl:'#fbeef0',om:'#a593bd'});coussin(c,SX+96,SX+176,SY-1,10,97,{cl:'#fbeef0',om:'#a593bd'});coussin(c,SX-34,SX+16,SY-3,7,95,{cl:'#fbeef0',om:'#a593bd'});
  {const a=Math.max(0,sin(t*1.3))**4,q=(5+11*a);if(a>.05){c.fillStyle='rgba(255,248,222,'+a+')';c.beginPath();for(let i=0;i<8;i++){const g=i/8*TAU+.2,d=i%2?q*.16:q;c.lineTo(HX+8+cos(g)*d,HY-4+sin(g)*d)}c.fill()}}
  /* dernières braises entre ses doigts : elles pâlissent et s'éteignent, un filet de fumée les suit */
  {const k=1-E_(lt,.4,2.6);if(k>0){for(let i=0;i<5;i++){const x=HX-52+i*17,y=HY+30-(i%3)*7,a=k*(.65+.35*sin(t*3+i*1.7));colGlow(c,x,y,11,'255,120,50',.55*a);c.fillStyle='rgba(255,'+(150+i*12)+',70,'+a+')';c.strokeStyle=c.fillStyle;c.lineCap='round';c.lineWidth=1.3;c.beginPath();c.moveTo(x-6,y+2.4);c.lineTo(x-2,y+.4);c.lineTo(x+1,y+1);c.lineTo(x+6,y-2.6);c.stroke()}}
   if(!reduce)for(let i=0;i<3;i++){const P=[],a=.3*(1-E_(lt,2.4,2.6))*E_(lt,.1,.8);if(a<=.01)break;for(let j=0;j<=12;j++){const v=j/12;P.push([HX-44+i*28+sin(v*5-t*1.5+i*2)*11*v+v*16,HY+22-v*(80+i*14)])}c.lineCap='butt';for(let j=0;j<12;j++){c.strokeStyle='rgba(206,190,214,'+a*(1-j/12)+')';c.lineWidth=2+j*.45;c.beginPath();c.moveTo(...P[j]);c.lineTo(...P[j+1]);c.stroke()}}}
  /* le corbeau arrive, se pose sur la corne, regarde, puis s'envole quand le feu prend */
  {const X0=CORNE[0],Y0=CORNE[1];if(lt>M1.corb&&lt<M1.pose){const v=(lt-M1.corb)/(M1.pose-M1.corb),e=1-(1-v)*(1-v);corbeau(c,lp(X0+330,X0,e),lp(Y0-190,Y0,e)-26*sin(v*PI)*(1-v),.95,-1,1,sin(t*(17-5*v)))}
   else if(lt>=M1.pose&&lt<M1.envol)corbeau(c,X0,Y0+2*choc(lt,M1.pose,.25),.95,-1,0,0,lt%1.5>1.1?1:0);
   else if(lt>=M1.envol&&lt<M1.envol+2){const v=lt-M1.envol;corbeau(c,X0+40*v+190*v*v,Y0-150*v-40*v*v,.95,1,1,sin(t*19))}
   if(lt>M1.pose&&!reduce){const r=rnd(6);for(const t0 of [M1.pose,M1.envol])for(let i=0;i<12;i++){const u_=lt-t0-r()*.12,x=X0+(r()-.5)*26,k=1+r()*2;if(u_>0&&u_<1){c.fillStyle='rgba(255,240,240,'+(1-u_)+')';c.beginPath();c.arc(x+(r()-.5)*20*u_,Y0+6+150*u_*u_,k,0,TAU);c.fill()}}}}
  /* le Veilleur : il entre, tend sa lanterne vers la coupe ; le feu saute de l'une à l'autre */
  if(lt>3.6){const xv=lp(-120,FXF-92,cl((lt-3.6)/(M1.arrive-3.6))),y=SOMMET.SOL,m=lt<M1.arrive,g=G1(lt);c.fillStyle='rgba(26,18,62,.4)';c.beginPath();c.ellipse(xv,y+2,30,4.6,0,0,TAU);c.fill();
   const r=m?LB.drawWatcher(c,xv,y,'walk',t,{id:81,vit:178/(M1.arrive-3.6),glow:.8,lit:1}):LB.drawWatcher(c,xv,y,'idle',t,{id:81,glow:g.gl,lit:1,breath:true,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,tete:g.te,cape:g.ca,vent:g.ve}});
   const e=(lt-M1.feu+.3)/.42;if(e>0&&e<1&&!reduce)for(let i=0;i<14;i++){const v=cl(e*1.5-i*.035);if(v<=0||v>=1)continue;const x=lp(r.lx,FXF+(i%5-2)*7,v),y_=lp(r.ly,FYF-4,v*v)-14*sin(v*PI);c.fillStyle=i%3?'#ffb04a':'#fff0b8';c.beginPath();c.arc(x,y_,2.6*(1-v*.4),0,TAU);c.fill()}
   const q=lt-M1.feu;if(q>0&&q<1&&!reduce){const r=rnd(44);for(let i=0;i<30;i++){const a=-PI/2+(r()-.5)*1.5,v=90+170*r(),x=FXF+cos(a)*v*q,y_=FYF-10+sin(a)*v*q+150*q*q;c.fillStyle='rgba(255,'+(150+r()*90|0)+',70,'+(1-q)+')';c.beginPath();c.arc(x,y_,(1+2*r())*(1-q),0,TAU);c.fill()}}}
  c.restore();neige(c,t,.9);vign(c,.38)}
 const CORNE=[668,197];
 /* ---- 3 : chaque cloche secoue la neige de sa tour ; à la fin le tremblement décroche les pentes ---- */
 function fleches(c,p,t,lt){const d=9.5,sc=ez(p/.72)*1530,trem=ez((p-.68)/.08),sec=reduce?0:trem*(p<.97?3.5:0);oFleches.a=i=>{const u=(p-AT[i])*d;return reduce||u<-.1?0:.62*sin(u*7.5)*Math.exp(-Math.max(0,u)*.22)*E_(u,-.1,.2)};oFleches(c,p,t,lt,d);oFleches.a=null;if(reduce)return;
  c.save();c.beginPath();c.rect(XA,-20,XW,470);c.clip();c.translate(sin(t*61)*sec-sc,cos(t*53)*sec);
  SP.forEach(([x,top,w],i)=>{if(x-sc<XA-260||x-sc>XB+260)return;const Y=pied(top,w),s=sc3(top,w),by=Y-8*s,u=(p-AT[i])*d,r=rnd(700+i);
   /* la neige du toit part en poudre, puis tombe le long de la tour */
   if(u>0&&u<2.4)for(let k=0;k<34;k++){const sd=r()<.5?-1:1,q=r(),h=r(),v=u-h*.25;if(v<=0)continue;const y=by-(176-46*q)*s+150*v*v+20*v,X_=x+sd*(4+18*q)*s+sd*v*(14+34*h),g=(1.2+2.8*r())*(1-v/2.6);if(g<.2||y>Y+40)continue;c.fillStyle=k%4?'rgba(232,226,250,'+.9*(1-v/2.4)+')':'rgba(150,142,204,'+.9*(1-v/2.4)+')';c.beginPath();c.ellipse(X_,y,g*1.3,g,0,0,TAU);c.fill()}
   /* coulées : deux langues de neige descendent les flancs */
   const a=(p-.7)*d;if(a>0)for(const sd of [-1,1]){const l=E_(a,.2*(sd+1)*.5,1.5);for(let k=0;k<18;k++){const v=l*(.25+.75*k/17),j=sin(k*3.1+t*9)*3,X_=x+sd*(w*2.4+v*w*6.2)+j,y=Y+w*1.2+v*w*8.6+j*.6,g=(3+w*.42*r())*(.5+.7*v)*Math.min(1,l*3);c.fillStyle=k%3?'rgba(226,220,248,.86)':'rgba(140,132,196,.8)';c.beginPath();c.ellipse(X_,y,g*1.25,g*.8,0,0,TAU);c.fill()}}});
  c.restore()}
 /* ---- 4 : il appelle avec sa lanterne, le Phare répond, puis une ombre passe sous l'eau et l'éteint ---- */
 const M4={arrive:1.5,ombre:2.2,eteint:4.9};
 function phare(c,p,t,lt){const mer=mer4,w0=LB.drawWatcher;
  mer4=(c,t,...a)=>{mer(c,t,...a);const u=(lt-M4.ombre)/3.6;if(u<=0||u>1.5)return;const x=lp(1080,640,1-Math.pow(1-cl(u),1.8)),y=HZ+48-14*cl(u),k=Math.min(1,u*3)*(1-ez((u-1.05)/.4)),l=170+70*cl(u);
   /* l'ombre : un dos immense, sous la surface ; la houle se creuse au-dessus */
   c.save();c.globalAlpha=k;for(const [q,col] of [[1,'rgba(6,12,34,.34)'],[.78,'rgba(5,10,30,.42)'],[.5,'rgba(3,7,24,.5)']]){c.fillStyle=col;c.beginPath();for(let i=0;i<=30;i++){const a=i/30*TAU;c.lineTo(x+cos(a)*l*q*(1+.06*sin(a*3+t)),y+sin(a)*(15+8*cl(u))*q*(1+.1*sin(a*5-t*1.4)))}c.fill()}
   c.strokeStyle='rgba(196,216,244,.5)';c.lineCap='round';for(let i=0;i<5;i++){const a=(t*.35+i/5)%1;c.globalAlpha=k*(1-a)*.8;c.lineWidth=1.8*(1-a)+.4;c.beginPath();c.ellipse(x,y-4,l*(.7+.6*a),(14+16*a),0,PI*(.08+.1*(i%3)),PI*(.62+.1*(i%2)));c.stroke()}
   /* longs bras qui remontent vers l'écueil, à fleur d'eau */
   c.globalAlpha=k*.75;c.strokeStyle='#070d26';for(let i=0;i<3;i++){const e=ez((lt-3.7-i*.22)/1.1);if(e<=0)continue;c.lineWidth=5-i;c.beginPath();const x0=x+40+i*34;c.moveTo(x0+60,y+6+i*5);c.quadraticCurveTo(x0,y-10+i*6,lp(x0+40,638+i*22,e),lp(y+4,HZ+20+i*3,e)+3*sin(t*2+i));c.stroke()}c.restore()};
  LB.drawWatcher=(c,x,y,pose,t,o)=>{const m=lt<M4.arrive,e=cl(lt/M4.arrive),pas=m?Math.abs(sin(lt*7.6))*2.4:0,app=m?0:Math.max(0,sin((lt-M4.arrive)*4.2))*(lt<M4.arrive+2.2?1:0),bal=m?sin(lt*7.6)*.018:0,rec=ez((lt-M4.eteint-.2)/.5);c.save();c.translate(lp(x-190,x,e)-10*rec,y-pas);c.rotate(bal-.03*rec);const r=w0(c,0,0,pose,t,{...o,lamp:Math.min(1.35,(.72+.55*app)*(1-.25*rec)+.05*sin(t*3))});c.restore();
   if(app>.02)colGlow(c,x+52,y-150,70+60*app,'255,206,120',.42*app);return r};
  try{oPhare(c,p,t)}finally{mer4=mer;LB.drawWatcher=w0}}
 /* ---- 5 : il s'arrête à la borne, salue le large de sa lanterne, puis reprend sa route ---- */
 const M5={arret:2.35,part:4.05};
 const G5=piste([[M5.arret-.1,{hx:28,hy:-92,sa:-1.48,le:.03,te:0,gl:.45,ca:.4,ve:1.8}],[M5.arret+.25,{hx:26,hy:-90,sa:-1.55,le:-.02,te:-.03}],[M5.arret+.75,{hx:37,hy:-116,sa:-1.16,le:.09,te:-.1,gl:.95,ca:1,ve:3}],[M5.arret+1.2,{hx:37,hy:-115,sa:-1.18,le:.08,te:-.08,gl:.95,ca:.9,ve:3}],[M5.part-.04,{hx:28,hy:-92,sa:-1.47,le:.04,te:0,gl:.5,ca:.5,ve:2}]]);
 function aube(c,p,t,lt){const w0=LB.drawWatcher,s0=lt=>lt<M5.arret?.46*lt/M5.arret:lt<M5.part?.46:.46+.5*(lt-M5.part)/(6-M5.part);oAube.s=()=>s0(lt);
  LB.drawWatcher=(c,x,y,pose,t,o)=>{if(lt<M5.arret||lt>M5.part)return w0(c,x,y,'walk',t,{...o,id:85,vit:62});const g=G5(lt);return w0(c,x,y,'idle',t,{...o,id:85,breath:true,glow:g.gl,lit:g.gl>.6,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,tete:g.te,cape:g.ca,vent:g.ve}})};
  try{oAube(c,p,t)}finally{LB.drawWatcher=w0;oAube.s=null}
  if(reduce)return;const z=1.1-.1*ez(p);
  /* mouettes : elles passent devant le soleil ; graines et neige que le vent du large soulève */
  c.save();cam(c,z,480,290);const r=rnd(52);for(let i=0;i<7;i++){const a=r(),b=r(),u=lt*(34+20*a)+i*34,x=1010-u-60*a,y=150+b*95+sin(lt*1.3+i)*9,k=3.4+3*a,w=sin(t*(6+2*a)+i*1.9)*(sin(t*.9+i)>-.2?1:.2);c.strokeStyle='rgba(74,54,96,.85)';c.lineWidth=1.7;c.lineCap='round';c.beginPath();c.moveTo(x-k*2.1,y-w*k*.9);c.quadraticCurveTo(x-k*.8,y-k*.6,x,y);c.quadraticCurveTo(x+k*.8,y-k*.6,x+k*2.1,y-w*k*.9);c.stroke()}
  for(let i=0;i<34;i++){const a=r(),b=r(),q=r(),v=((lt*(.1+.12*a)+b)%1),x=1120-v*1300,y=360+q*150-46*sin(v*PI)*a+sin(t*2+i)*5;c.fillStyle='rgba(255,'+(226+a*20|0)+',210,'+.75*sin(v*PI)+')';c.beginPath();c.ellipse(x,y,1+1.6*a,.8+a,0,0,TAU);c.fill()}c.restore()}
 /* ---- 6 : la cloche touche le fond ; la vase se soulève, les poissons s'enfuient ---- */
 const M6={fond:4.55};
 function suite(c,p,t,lt){const e0=lt<M6.fond;oSuite.pose=[lt<M6.fond?lp(236,398,Math.pow(lt/M6.fond,1.25)):398+3*choc(lt,M6.fond,.3),lt<M6.fond?sin(t*.8)*.13:lp(.05,.2,ez((lt-M6.fond)/.7))+.05*sin((lt-M6.fond)*7)*Math.exp(-(lt-M6.fond)*3)];
  oSuite.apres=()=>{if(reduce)return;
   /* le banc : il tourne autour d'elle, puis se disperse au choc */
   const r=rnd(88),f=lt-M6.fond;for(let i=0;i<26;i++){const a0=r()*TAU,R=120+r()*110,h=r(),v=.55+.25*r(),a=a0+t*v,fu=f>0?1-Math.exp(-f*2.6):0,x=480+cos(a)*(R+fu*(260+200*h)),y=300+h*90+sin(a)*26-fu*60*h,dx=lp(-sin(a),cos(a),fu)>0?1:-1,k=(.7+.5*sin(a)*.5+.3)*(1-.3*h);c.save();c.globalAlpha=.75*(1-.6*fu);c.translate(x,y);c.scale(dx*k,k);const q=sin(t*(9+14*fu)+i*2)*2.4;c.fillStyle=i%3?'#2f8f8c':'#8fe6d8';c.beginPath();c.moveTo(9,0);c.quadraticCurveTo(2,-4.4,-6,-.4);c.lineTo(-12,-3.6+q);c.lineTo(-10.4,q*.6);c.lineTo(-12,3.8+q);c.lineTo(-6,.6);c.quadraticCurveTo(2,4.2,9,0);c.fill();c.restore()}
   if(f>0){/* vase : bouffées qui roulent au fond, puis retombent */const q=rnd(17),S_=CK.S(),P_=[S_.va||(S_.va=DK.puff('44,122,126')),S_.vb||(S_.vb=DK.puff('112,190,178'))];for(let i=0;i<30;i++){const d=q(),g=q(),sd=i%2?1:-1,u=cl(f/(1.9+1.6*g)),e=1-Math.pow(1-u,2.6),x=486+sd*(16+e*(40+210*d)),y=512-e*(10+46*g)*(1-.5*u),R=(8+24*g)*(.35+.9*e)*(1-u*u*.55);if(u>=1)continue;c.globalAlpha=.8*(1-u)*Math.min(1,u*8);c.drawImage(P_[i%3?0:1],x-R*2.3,y-R*1.3,R*4.6,R*2.6)}c.globalAlpha=1;
    for(let i=0;i<26;i++){const u=(f-q()*.5)/(1.6+q()),x=470+(q()-.5)*70,k=1.6+4*q();if(u<=0||u>=1)continue;const y=470-u*330,X_=x+sin(t*2+i)*9*u;c.globalAlpha=.85*(1-u);c.strokeStyle='#a8f0e2';c.lineWidth=1.2;c.beginPath();c.arc(X_,y,k*(.7+u*.6),0,TAU);c.stroke();c.fillStyle='#e6fff8';c.beginPath();c.arc(X_-k*.3,y-k*.3,k*.25,0,TAU);c.fill()}c.globalAlpha=1;
   }};
  try{oSuite(c,p,t,lt)}finally{oSuite.pose=oSuite.apres=null}}
 return[pierre,null,fleches,phare,aube,suite]})();
