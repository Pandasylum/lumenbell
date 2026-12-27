/* ================= La grande cloche, face à l'Umbryn (CL7) =================
   La cloche du sommet, la même : son galbe, ses frises, ses sept noms et sa huitième ligne effacée (src-umbryn/sommet7.js, lus par build.py à la place de SIGNES).
   Ce qui manquait : ses frises se courbaient comme si on la voyait d'en haut, alors qu'on voit dans sa bouche ; la même lumière partout ; la lèvre sans épaisseur.
   Ici tout suit la perspective de la salle (horizon HY, SL) : on est dessous, chaque cercle se bombe vers le haut. Trois lumières peintes à part : la nuit, l'œil, la lanterne.
   Elle flotte : lente montée, petit balancement, battant en retard ; un grand choc la secoue. Elle ne passe jamais devant l'œil.
   CL7.scene(c,t,s) la pose dans la salle brisée ; SL.cloche la dessine, avec les mêmes arguments qu'avant. */
const CL7=(()=>{const {T,TAU,cl,lp,rn,lg,poly,ligne,brise,piece,cale,chaine,lueur}=K6,PI=Math.PI,Sn=Math.sin,Cs=Math.cos,sm=v=>{v=cl(v);return v*v*(3-2*v)},w=(x,a,b)=>cl((x-a)/(b-a)),F={};
/*SIGNES*/
const RO=y=>lp(.32,.23,y/214),RL_=121,RI=101,EL=RO(214),BY=214;/* aplatissement des cercles à la hauteur y ; lèvre, dehors et dedans */
/* le profil avec ses moulures : elles accrochent la lumière toutes seules */
const MOU=[[16,3.2,2.8],[30,2.2,2],[146,2.6,2.2],[170,4.2,3.4],[180,2.2,2],[207,4,4.6]],R1=y=>y<0?38*Math.sqrt(Math.max(0,1-(y/10)*(y/10))):PROF(Math.min(214,y))+MOU.reduce((m,[a,h,l])=>m+h*Math.exp(-((y-a)/l)*((y-a)/l)),0);
const P=(a,y,e)=>{const r=R1(y)+(e||0);return[Sn(a)*r,y-RO(y)*r*Cs(a)]};
const bruit=(x,y)=>{const h=(i,j)=>{const v=Sn(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)},i=Math.floor(x),j=Math.floor(y),u=sm(x-i),v=sm(y-j);return lp(lp(h(i,j),h(i+1,j),u),lp(h(i,j+1),h(i+1,j+1),u),v)};
/* des tons posés, fondus sur un petit bord : la touche d'un pinceau, pas un dégradé */
const pose_=(v,q)=>{const k=v/q,i=Math.floor(k);return(i+sm((k-i-.3)/.4))*q};
const ramp=(L,v)=>{v=cl(v)*(L.length-1);const i=Math.min(L.length-2,Math.floor(v)),k=v-i,h=(s,n)=>parseInt(s.substr(1+2*n,2),16);return`rgb(${[0,1,2].map(n=>Math.round(lp(h(L[i],n),h(L[i+1],n),k))).join()})`};
const BRONZE=['#0b0a1a','#1a1628','#30262f','#4f3b33','#7b5b3d','#b08a56','#ead2a4'],OEIL=['#000000','#1d1440','#4a3796','#8f7ae0','#d3c8ff','#ffffff'],LUNE=['#000000','#141830','#454e7c','#949ec4','#dfe1f0','#ffffff'],FEU=['#000000','#2a1408','#6b3a16','#b8702c','#f0b060'];
/* la robe : f(angle, hauteur, normale) rend une valeur, L la met en couleur */
const robe=(c,L,f)=>{const N=104,H=1.5;for(let y=-9;y<213.9;y+=H){const y1=Math.min(214,y+H+.7),pe=(R1(y+1)-R1(y-1))/2,l=Math.hypot(1,pe);for(let i=0;i<N;i++){const a=-PI/2+PI*i/N,b=a+PI/N+.012,m=(a+b)/2;poly(c,[P(a,y),P(Math.min(b,PI/2),y),P(Math.min(b,PI/2),y1),P(a,y1)],ramp(L,f(m,y,[Sn(m)/l,-pe/l,Cs(m)/l])))}}};
const dot=(n,x,y,z)=>Math.max(0,n[0]*x+n[1]*y+n[2]*z);
/* gravé dans la panse : le signe suit la courbe, son creux est sombre, son bord bas prend le jour */
const rang=(c,y,h,s,ef)=>{const r=rn(s*17+3),n=ef?10:8+Math.floor(r()*3);for(let i=0;i<n;i++){const a=-.72+1.44*(i+.5)/n,p=P(a,y+h/2);c.save();c.translate(p[0],p[1]);c.transform(Cs(a),RO(y)*Sn(a),0,1,0,0);RU(c,-1.1,1.5,h,s*20+i,T('or7',.98,ef?.14:.62),1.3);RU(c,0,0,h,s*20+i,ef?'rgba(8,8,22,.34)':'rgba(5,4,16,.94)',2);c.restore()}
 if(ef){const q=rn(77);for(let i=0;i<46;i++){const p=P(-.8+q()*1.6,y+h/2+(q()-.5)*h*1.3),l=5+q()*10,g=-.5+q()*.5;brise(c,[[p[0]-l*.5,p[1]-l*g*.5],[p[0]+l*.5,p[1]+l*g*.5]],q()<.5?T('or7',.74,.5):'rgba(6,6,18,.5)',.8+q()*1.3)}}};
const cadre=f=>cale(290,300,145,34,f,2.4);
const ovale=(c,rx,ry,y,a,b,r)=>c.ellipse(0,y,rx,ry,0,a==null?0:a,b==null?TAU:b,!!r);
function init(){if(F.nuit)return;
 F.nuit=cadre(c=>{/* les anses, dessous et derrière l'épaule */for(const x of [-19,19,0]){for(const [r,v,l] of [[10,.05,9],[10,.34,5.6],[11,.8,1.5]]){c.strokeStyle=T('or7',v);c.lineWidth=l;c.beginPath();c.arc(x,-12,r,l<2?PI*1.02:PI*.96,l<2?PI*1.55:TAU*1.02);c.stroke()}}
  /* jour froid du ciel, en haut à gauche ; l'ombre propre à droite et sous l'évasement */robe(c,BRONZE,(a,y,n)=>{const k=bruit(a*9+3,y/46),g=bruit(a*26,y/15);return pose_(.1+.66*Math.pow(dot(n,-.66,-.4,.64),3)+.07*Cs(a)+.13*(k-.5)+.06*(g-.5)-.12*w(y,150,204)*(1-w(y,204,212))+.1*(w(y,204,210)),.075)});
  /* vert-de-gris, coulé sous les moulures */const r=rn(41);for(let i=0;i<34;i++){const y=[33,33,149,183,20][i%5],a=-1.35+r()*2.7,l=8+r()*(y<40?44:18),e=.02+r()*.035;poly(c,[P(a-e,y),P(a+e,y),P(a+e*.7,y+l*.7),P(a,y+l),P(a-e*.6,y+l*.6)],`rgba(104,164,164,${.08+.12*r()})`)}
  /* coups de pinceau dans le sens du galbe */for(let i=0;i<70;i++){const a=-1.4+r()*2.8,y=34+r()*150,l=10+r()*26,v=r();brise(c,[P(a,y),P(a,y+l*.5),P(a,Math.min(210,y+l))],v<.5?T('or7',.72,.1):'rgba(10,8,24,.16)',1+r()*2.4)}
  for(let i=0;i<8;i++)rang(c,42+i*13.2,8,i+3,i===7);
  /* la Couronne : six points et un septième */for(let i=0;i<7;i++){const a=-.96+i*.32,p=P(a,23);c.save();c.translate(...p);c.scale(Cs(a),1);for(const [x,y,k,v] of [[.8,1,1.4,.02],[0,0,1,i===3?.95:.6]]){c.fillStyle=T('or7',v);c.beginPath();c.arc(x,y,(i===3?3.2:2.1)*k,0,TAU);c.fill()}c.restore()}
  for(let i=0;i<15;i++){const a=-1.12+i*.16,p=P(a,193);c.save();c.translate(...p);c.transform(Cs(a),EL*Sn(a),0,1,0,0);K7.embleme(c,0,2,.5,.62);c.restore()}});
 /* la bouche : le dessous de la lèvre a son épaisseur, puis la paroi du fond monte dans le noir */
 const bouche=(c,tr,fd,bl)=>{for(let i=0;i<120;i++){const a=i*TAU/120,b=a+TAU/120+.02,q=(r,z)=>[Cs(z)*r,BY+Sn(z)*r*EL];poly(c,[q(RL_,a),q(RL_,b),q(RI-2,b),q(RI-2,a)],tr((a+b)/2))}
  c.save();c.beginPath();ovale(c,RI,RI*EL,BY);c.clip();c.fillStyle=fd(0);c.fillRect(-RI,BY-40,2*RI,80);for(let i=0;i<=22;i++){const k=i/22,y=BY-64*k,r=RI-34*Math.pow(k,.7);c.fillStyle=fd(k);c.beginPath();ovale(c,r,r*lp(EL,RO(y),1),y);c.fill()}if(bl)bl(c);c.restore()};
 /* l'œil est derrière elle, plus bas : il prend la tranche droite, le dessous des moulures et le bord de la lèvre */
 for(const [n,R_,fil] of [['oeil',OEIL,'190,172,255'],['lune',LUNE,'214,220,246']]){F[n]=cadre(c=>robe(c,R_,(a,y,n)=>{const b=Math.pow(Math.max(0,Sn(a)),6.5)*(.6+.4*w(y,20,150)),g=.34*Math.pow(Math.max(0,-Sn(a)),12),d=dot(n,.5,.86,-.1);return pose_(.98*b+g+.8*Math.pow(d,1.1)+.34*w(y,206,214)*(.6+.4*Sn(a))+.04*bruit(a*20,y/12)-.03,.1)}));F[n+'B']=cadre(c=>bouche(c,a=>ramp(R_,pose_(.5+.42*Cs(a-.62),.12)),k=>ramp(R_,.24*Math.pow(1-k,5)),c=>{c.strokeStyle=`rgba(${fil},.6)`;c.lineWidth=1.6;c.beginPath();ovale(c,RI-1,(RI-1)*EL,BY,.1,1.5);c.stroke()}))}
 /* la lanterne, loin en bas à gauche : un peu d'or sur la lèvre */
 F.feu=cadre(c=>robe(c,FEU,(a,y,n)=>pose_(.75*Math.pow(dot(n,-.78,.36,.5),2.2)*w(y,70,214),.09)));
 F.bouche=cadre(c=>bouche(c,a=>ramp(BRONZE,pose_(.3+.16*Cs(a+2.4)+.05*Sn(a*7),.07)),k=>ramp(BRONZE,.17*Math.pow(1-k,2.6)),c=>{for(const [y,r,v] of [[205,96,.3],[196,91,.16]]){c.strokeStyle=T('or7',v);c.lineWidth=1.8;c.beginPath();ovale(c,r,r*EL,y,.12,PI-.12);c.stroke()}}));
 /* sa forme seule, pour l'ombre qu'elle jette : floue, cuite au quart */
 F.ombre=cale(420,430,210,100,c=>{c.filter='blur(16px)';c.fillStyle='#03020c';c.beginPath();for(let i=0;i<=20;i++)c.lineTo(R1(214*i/20),214*i/20);ovale(c,RL_,RL_*EL,BY,0,PI);for(let i=20;i>=0;i--)c.lineTo(-R1(214*i/20),214*i/20);c.fill()},.5)}
/* le battant : tige forgée, boule, bout ; b de -1 à 1, il touche la lèvre à chaque bout. L'œil l'éclaire par-dessous */
const battant=(c,b,o)=>{const X=b*(RI-21),Y=BY+7-Math.abs(b)*2,a=-b*.36;c.save();c.translate(X,Y);c.rotate(a);poly(c,[[-3.2,-90],[3.2,-90],[4.8,-10],[-4.8,-10]],lg(c,-5,0,5,0,[[0,T('fer',.5)],[.4,T('fer',.26)],[1,T('fer',.06)]]));piece(c,'M-15 0Q-15 -15 0 -16Q15 -15 15 0Q14 14 0 15Q-14 14 -15 0Z',.3,{r:'fer',w:4,n:6});piece(c,'M-5 13L5 13L5 19Q0 22 -5 19Z',.26,{r:'fer',w:1.6});
 if(o>0){c.globalCompositeOperation='lighter';c.globalAlpha*=o;for(const [l,z,k] of [[4.4,1.25,.3],[2,.95,.6]]){c.strokeStyle=`rgba(190,174,255,${k})`;c.lineWidth=l;c.beginPath();c.arc(0,0,14.6-l/2,.62-z,.62+z);c.stroke()}}c.restore()};
/* la cloche entière, sommet en 0, 0. L : { o : la lumière de l'œil, f : celle de la lanterne } */
function dessin(c,b,son,L){init();const add=(I,a)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=Math.min(1,a);c.drawImage(I,...I._b);c.restore()};
 c.drawImage(F.bouche,...F.bouche._b);add(L.lune?F.luneB:F.oeilB,L.o);if(son>0){c.save();c.beginPath();ovale(c,RI,RI*EL,BY);c.clip();c.fillStyle=`rgba(255,240,206,${.4*son})`;c.fillRect(-RI,BY-40,2*RI,80);c.restore()}
 battant(c,b,L.o);c.drawImage(F.nuit,...F.nuit._b);add(L.lune?F.lune:F.oeil,L.o);add(F.feu,L.f+.8*son);if(son>0)add(F.nuit,.5*son)}
/* ---------- elle flotte ---------- t : le temps qui ne s'arrête pas ; q : celui du sort ; sec : ses chocs [instant, force] */
const PIV=96,choc=(q,sec)=>{let a=0,y=0,x=0;for(const [h,k] of sec||[]){const d=q-h;if(d<=0||d>8)continue;const A=Math.min(1.2,k/8),e=sm(d/.09);a+=.13*A*e*Math.exp(-d*.55)*Sn(d*2.5);y-=15*A*Math.exp(-d*.9)*Sn(d*2.9);x+=2.4*A*Math.exp(-d*6)*Sn(d*52)}const mou=(v,m)=>m*Math.tanh(v/m);return[mou(a,.15),mou(y,15),x]};
const angle=(t,q,sec)=>.036*Sn(t*.62+.4)+.014*Sn(t*1.03+2)+choc(q,sec)[0];
/* l'œil : [x, y, grandeur]. partie3.js le déplace : build.py branche ici P3.oeilA */
const O={oeil:()=>[...CO.E,1]};
/* sa place : au-dessus de la salle, à gauche de l'œil, entière. Quand l'œil est clos (le choix), elle revient au-dessus du puits */
function place(t,q,s){const r=1-sm(w(s.ou,0,.5)),k=lp(.58,.8,r),[ex,ey,f]=O.oeil(),h=choc(q,s.sec),x=lp(584,800,r)+6*Sn(t*.43+1)+h[2];let y=lp(92,120,r)+7*Sn(t*.74)+2.5*Sn(t*1.31+1)+h[1];
 /* le visage vient à nous : il la pousse vers le haut, elle ne couvre jamais l'œil */const R=141*f*(1-r),d=Math.max(0,Math.abs(ex-x)-RL_*k);if(d<R){const m=y+7-(ey-Math.sqrt(R*R-d*d));y-=5*Math.log(1+Math.exp(Math.min(60,m/5)))}
 return{x,y,k,ex,ey,r}}
function scene(c,t,s){init();const q=s.c,p=place(t,q,s),a=angle(t,q,s.sec),ou=cl(s.ou),b=(a-.5*angle(t-.5,q-.5,s.sec))*4.6,k=p.k,L={ang:a,b,p,o:ou*(.86+.1*Sn(t*1.4)),f:.42+.06*Sn(t*2.4)};
 if(p.y<-110)return;const cx=p.x,cy=p.y-118*k,dx=cx-p.ex,dy=cy-p.ey,l=Math.hypot(dx,dy)||1;
 /* son ombre part à l'opposé de l'œil, sur la chair derrière elle ; entre les deux, de l'air */
 c.save();c.globalAlpha*=.5+.3*ou;c.translate(cx+dx/l*34,p.y+dy/l*30);c.rotate(a);c.scale(k*1.1,k*1.1);c.translate(0,-BY);c.drawImage(F.ombre,...F.ombre._b);c.restore();
 for(const [x,y,r,al] of [[16,10,150,.2],[-46,-40,110,.13],[60,54,92,.2]])voile(c,cx+x*k*1.4+8*Sn(t*.21+y),cy+y*k*1.4,r,.62,'124,112,196',al*(.35+.65*ou));
 bouts(c,t,q,s,p,a,-1);SL.cloche(c,t,s.son,q,null,null,L);bouts(c,t,q,s,p,a,1);
 /* une écharpe de brume passe devant, lentement */for(let i=0;i<3;i++){const u=((t*.035+i/3)%1+1)%1;voile(c,cx+lp(-190,190,u),p.y-lp(14,120,[.1,.62,.95][i])*k*1.2,84,.3,'150,142,206',.17*Sn(PI*u)*(.4+.6*ou))}
 /* poussière prise dans la lumière, qui monte vers sa bouche */if(ou>.05){const r=rn(63);for(let i=0;i<16;i++){const u=((t*(.05+.05*r())+r())%1+1)%1,x=lp(p.ex-60,cx,u)+(r()-.5)*110,y=lp(p.ey-150,p.y+8,u)+(r()-.5)*36,z=1+1.3*r();c.fillStyle=`rgba(226,218,255,${.6*ou*Sn(PI*u)})`;c.fillRect(x,y,z,z)}}}
const voile=(c,x,y,r,h,rgb,a)=>{if(a<.01)return;c.save();c.translate(x,y);c.scale(1,h);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.5,`rgba(${rgb},${a*.45})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
/* ses chaînes sont rompues : deux bouts courts pendent de ses anses, mous, en retard sur elle. Celui de droite passe derrière */
function bouts(c,t,q,s,p,a,g){const v=angle(t-.35,q-.35,s.sec),u=angle(t-.8,q-.8,s.sec);c.save();c.translate(p.x,p.y);c.scale(p.k,p.k);c.translate(0,PIV-BY);c.rotate(a);c.translate(0,-PIV);const G=-g,H=G<0?92:64;/* repère de la cloche, redressé par l'écart d'angle : ils tombent droit */const D=(a-v)*120,Z=(a-u)*230;chaine(c,[[G*19,-18],[G*56,-36],[G*76+D,14],[G*(76+4*Sn(t*.9+g))+Z,H]],7.4,G<0?14:11,.42);c.restore()}
/* la même entrée qu'avant. libre : posée par scene ; sinon pendue sous le dôme, à sa place, éclairée par la lune (parties 1 et 2) */
const cloche=(c,t,son,cy,ba,bt,libre)=>{const p=libre&&libre.p;c.save();
 if(p){/* son branle, demandé par l'attaque, s'ajoute au flottement : une masse pareille ne s'emballe pas */const e=.45*(ba||0);c.translate(p.x,p.y);c.scale(p.k,p.k);c.translate(0,PIV-BY);c.rotate(libre.ang+e);c.translate(0,-PIV);dessin(c,Math.max(-1,Math.min(1,libre.b+e*5)),son||0,libre)}
 else{const a=ba!=null?ba:(son||0)*Sn((cy-2)*PI/.95+1.57)*.1+.012*Sn(t*.7),ph=Cs((cy-2)*PI/.95);c.translate(785,-174);for(const g of [-1,1])chaine(c,[[g*120,-20],[g*60,-10],[g*40,0],[g*30,14]],7,8,.5);c.rotate(a);c.scale(1.18,1.18);dessin(c,Math.max(-1,Math.min(1,bt!=null?bt:son>0?-Math.min(1,son*1.1)*Math.asin(ph)*2/PI:a*7)),son||0,{o:.6,f:.35,lune:1})}c.restore()};
return Object.assign(O,{init,scene,cloche,dessin,place,F})})();
