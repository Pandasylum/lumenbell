/* ---- rages des phases I et II : la grande foudre les prend de plein fouet. Dessin seul, instants du jeu (P1.riposte.hitRage, P2.big, P2.branch.whack). ---- */
/* la bande : ils voient la lumière monter et se couvrent ; la foudre les tend, bras en l'air ; ils tombent à genoux l'un après l'autre, puis se relèvent lourdement */
A.foudre1=(ov,u)=>{const HR=P1.riposte.hitRage,L0=SL[LD];for(const i of IDS){const Q=SL[i],D=Math.hypot(Q.x-L0.x,(Q.y-L0.y)*2),v=u-HR-D/2600,z=v-D/900,s=Q.x<L0.x?-1:1,
    p=sm(w(u,.7+D/3000,1.12+D/3000))*(1-w(v,0,.05)),e=env(v,.05,.34+D/1500,.6+D/1500),b=env(z-.4,.2,.62,1.25),r=bos(z-1.3,.18,.3),k=e*(1-w(v,.2,.55)),o={};
  o.raise=.62*p+.95*e;o.reach=.1*p+.3*b;o.nod=-.3*p-.5*e+.42*b-.1*r;o.bow=.1*p-.34*e+.44*b;o.crouch=9*p-10*e+36*b;o.tw=-.35*p+Math.sin(v*46+i*2.1)*.24*e+.2*s*b;o.hx=-7*p+Math.sin(v*71+i)*5*e+12*s*k-5*b;
  o.ouv=.7*p+e;o.lev=9*k+6*r;o.levF=9*k;o.pas=-10*b;o.pasF=14*b;o.rac=.2*e+.05*b;addO(ov,i,yeux(o,v))}};
/* le chef : la poigne des racines d'ambre le secoue, il tire pour se libérer, la foudre le jette en arrière, la branche l'assomme, il s'affaisse puis se hisse sur son bâton */
A.foudre2=(P,bd,B,W_,D)=>{const lp=D.lp,PO=D.PO,Z=(o,q)=>lp(P,Object.assign({},P,o),q),h=bd-B.hit,b0=Math.min(...B.bind),
    TIRE={hip:[16,-150],lean:-.12,eN:[-84,-92],hN:[-58,-150],eF:[74,-92],hF:[94,-132],hd:-.18,jaw:.8,cape:.6,sa:-1.2,pl:0},
    CASSE={hip:[10,-104],lean:.6,kN:[-52,-50],fN:[-42,0],eN:[-98,-56],hN:[-108,-4],eF:[30,-44],hF:[6,22],hd:.42,jaw:.5,cape:.4,sa:-1.72,pl:1};
  let t=0;B.bind.forEach((x,i)=>{t+=(i%2?1:-1)*env(bd-x,.05,.08,.3)});const g=sm(w(bd,b0,b0+.25))*(1-w(h,-.02,.03));
  P=lp(P,Object.assign({},TIRE,{hip:[TIRE.hip[0]+Math.sin(bd*31)*3,-150]}),.85*g);P.lean+=.09*t;P.hd=(P.hd||0)-.12*t;
  const e=env(h,.05,Math.max(.12,W_-.04),W_+.12);P=lp(P,Object.assign({},PO.stagger,{lean:-.36,hd:-.8,hip:[22,-152],jaw:1}),e);if(e>0)P.hip=[P.hip[0]+Math.sin(h*70)*3.5*e,P.hip[1]];
  const c=env(h-W_,.07,.66,1.5);P=lp(P,CASSE,.97*c);P.hd+=.14*Math.sin((h-W_)*13)*env(h-W_-.1,.1,.4,1.1);
  if(h>0)P.eyes=Math.min(P.eyes==null?1:P.eyes,mix(.12,1,sm(w(h,W_+.6,W_+1.5))));return P};
/* « L'étreinte » : chaque bras-racine part de son geste : il arme bâton haut, puis l'abat de tout son poids ; « Les glands » : il renverse la tête, puis la jette en avant */
A.arme=(P,u,H,D)=>{for(const h of H){const a=bos(u-h+.98,.34,.16),j=env(u-h+.5,.13,.34,.72);if(a>0)P=D.lp(P,Object.assign({},D.PO.raise,{lean:-.14,hip:[8,-154],hN:[-62,-204],hd:-.2,jaw:.8}),a*.95);if(j>0)P=D.lp(P,Object.assign({},D.PO.plant,{hip:[-14,-150],lean:.2,hd:.06,jaw:1}),j*.95)}return P};
A.jette=(P,u,H,J,D)=>{for(const h of H){const a=bos(u-h+J[1]+.34,.24,.1),j=env(u-h+J[1]+.02,.09,.14,.42);P.lean+=-.13*a+.2*j;P.hd=(P.hd||0)-.34*a+.4*j;P.hip=[P.hip[0]+9*a-12*j,P.hip[1]-5*a+8*j];P.jaw=Math.max(P.jaw||0,.9*j);if(P.eF&&P.hF){P.hF=[P.hF[0]+16*a-10*j,P.hF[1]-30*a+10*j]}}return P};

/* rage 1 : la ronce pend de la voûte, entre le Veilleur et l'égaré, devant tout le monde ; elle s'allonge en vrille aux mêmes instants que l'ancienne (coil), chaque tir la fait reculer d'un coup */
A.PEND={x:404,y:-26,h:226,lean:44};
A.recul=t=>{let k=0;for(const th of S.th)if((th.k==='bram'||th.k==='brose')&&!th.seed){const v=t-((th.ti0||th.ti)-P1.rage1.fly);k+=.35*bos(v+.24,.2,.05)-(v>0&&v<.6?Math.sin(v*13)*Math.exp(-v*6):0)}return k};
A.pend=(g,t,j)=>{const C=P1.rage1.coil,Z=A.PEND,H=Z.h*g,n=Math.max(4,Math.round(48*g)),P=[],q=A.recul(t);for(let k=0;k<=n;k++){const s=k/n,a=s*C.turns*TAU+j*Math.PI+t*.25,rr=C.r*.92*Math.pow(1-s,.7)*(.55+.45*Math.min(1,g*1.6))*(1+.18*Math.sin(s*11+j*2)),z=s*s;P.push([Z.x+Math.sin(a)*rr+Math.sin(t*1.3-s*1.4)*6*z-Z.lean*z*g+22*q*z,Z.y+s*H-12*q*z,Math.cos(a),s])}return P};
/* là où elle s'accroche : des ronces mortes qui se rejoignent dans le feuillage */
A.voute=(t,k,burn)=>{for(const [dx,dy,w_] of[[-96,-6,13],[88,-10,14],[-44,-20,10],[40,-22,11]])vineS([[A.PEND.x,A.PEND.y+26+12*k],[A.PEND.x+dx*.5,A.PEND.y+22+(dy+20)*.4*k],[A.PEND.x+dx,A.PEND.y+dy]],w_*k,4*k,true,burn,false)};
/* les feuilles qu'elle décroche en perçant la voûte, puis à chaque tir */
A.pluieF=u=>{if(u<0||u>3.2)return;const r=rndS(91);for(let i=0;i<16;i++){const x0=(r()-.5)*150,d=u-r()*.35,vy=70+r()*60,s=.7+r()*.6,ph=r()*6;if(d<0)continue;const y=14+vy*d*(1-.12*d)+18*d*d,x=A.PEND.x+x0*(1+.2*d)+Math.sin(d*3+ph)*16;if(y>HYF+6)continue;X.save();X.globalAlpha*=1-w(d,1.6,2.3);X.translate(x,y);X.rotate(Math.sin(d*4+ph)*1.2);X.scale(s,s*(.35+.65*Math.abs(Math.cos(d*3+ph))));Pz([[-9,0],[-2,-4.5],[9,0],[-2,4.5]],RONCE_FX.feuille[1]);Pz([[-9,0],[-2,-4.5],[9,0]],RONCE_FX.feuille[2]);X.restore()}};
/* l'égaré : il se ramasse, puis se dresse, tête renversée et bras au ciel, et tire la ronce de la voûte vers lui */
A.appelle=(add,i,u)=>{const a=bos(u+.5,.3,.18),j=env(u+.12,.16,.62,1.25),s=bos(u-.18,.16,.4);add(i,{crouch:18*a-9*j+10*s,bow:.16*a-.2*j+.1*s,nod:.2*a-.55*j+.2*s,tw:-.3*a+.35*j,hx:6*a-4*j,raise:Math.max(.15*a,1*j),ouv:.9*j,rac:.12*j,lev:7*j*(1-w(u,.1,.4))})};
A.charge=([a,b])=>({k:'p3',g:'pass',dt:b,w:b-a,lead:b});
/* la mèche : de la lanterne à la pointe de la ronce, puis le long d'elle jusqu'à la voûte */
A.meche=L=>{const P=A.pend(1,TN,0),n=P.length-1,B=P[n],a=[L[0]+8,L[1]-4],m=[(a[0]+B[0])/2+10,Math.max(a[1],B[1])+14];return v=>{if(v<.34)return bz2(a,m,[B[0],B[1]],v/.34);const q=(1-(v-.34)/.66)*n,i=Math.floor(q),p=P[i],z=P[Math.min(n,i+1)];return[lerp(p[0],z[0],q-i),lerp(p[1],z[1],q-i)]}};
