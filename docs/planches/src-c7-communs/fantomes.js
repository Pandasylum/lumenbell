/* ================= FA : les six anciens Veilleurs, en fantômes =================
   Les figures des portraits (src-c7-premier/portraits.js), sorties de leur cadre : mêmes têtes, mantes, lanternes et armes. Pâles et bleutées, jamais blanches (le blanc est au Premier).
   FA.fantome(c, k, x, y, t, o) : k 0 à 5 ; x, y : ses pieds ; il regarde à gauche (o.mir -1 : à droite).
   o : {g secondes par rapport au coup (le même temps que GO.geant : il fait le geste, le géant frappe) ou null ; libre 0 à 1 : sa lanterne se rallume, ses couleurs reviennent un peu ; al 0 à 1 ; s taille ; ok 0 à 1 : une fois libre, il nous valide (il acquiesce, chacun à sa façon) ; plie 0 à 1 : le coup qui brise l'ombre le fait ployer ;
        vers [x, y] à l'écran et tend 0 à 1 : il tend la main libre vers ce point et la pose}
   FA.sort(c, k, C, t, u, o) : il sort du tableau (u de 0 à 1) ou y rentre (u de 1 à 0). C = {x, y, s} le cadre ; o.a = {x, y} où il se tient ; o comme plus haut.
   Rend {lan : sa lanterne à l'écran, main : sa main libre}. */
const FA=(()=>{const {cl,sm,lp,w,calque,pose,plein,garde,fin,lisere,vrai,fond,brume,meche,piste,TAU}=OM,{bz,etoffe,coude,lg,piece}=K6,S=Math.sin,C=Math.cos;
const N=['I','II','III','IV','V','VI'],K=.74,SOL=150,B=[-265,-255,330,170];
/* leur corps (Kevin, 27 déc. 2026 : « Pourquoi on dirait des gnomes ? », « Le colosse il fait nain de fantasy ça va ») : le buste du portrait sur des jambes d'adulte, environ six têtes de haut. Le Colosse garde sa carrure de nain.
   SB : où est le sol dans le repère du buste. TB : le corps entier est réduit, un peu plus grand à l'écran que l'ancien. Dehors rien ne change : le sol est à SOL, et le bassin, les pas, la main (P.dx, dy, fx, fy, gx, gy, o.vL) se donnent dans ce repère-là. HA_ : le talon de l'arme, au sol quand elle est droite */
const SB=[150,274,270,270,278,274],TB=i=>i?.78:1,HA_=[0,218,214,0,218,0],LJ=[1.2,1.14,.98,.95,1.46,1.08],dehors=(i,x,y)=>[x*TB(i),SOL+(y-SB[i])*TB(i)];
/* l'arme : [x, y, angle, lean] main et arme dans le repère du portrait. Le geste est celui du géant, à sa taille */
/* l'arme et son bras : [x, y] la main, a l'arme, l le buste, [ex, ey] le coude, n la tête qui s'incline. Le coude est donné, jamais calculé : il ne se retourne pas en route.
   r au repos ; arm levée, dehors et haut ; mi elle passe devant ; fr le coup ; ok le signe qu'il nous fait une fois libre */
const EP=[[50,8],[47,8],[40,8],[38,8],[56,14],[46,10]];
const Gk=[
 {r:{x:34,y:46,a:.2,l:0},arm:{x:80,y:-46,a:.75,l:.1},fr:{x:-50,y:40,a:-1.7,l:-.3,ex:2,ey:36},ok:{x:36,y:70,a:.42,l:-.1,n:0.27}},
 {r:{x:34,y:44,a:.13,l:0},arm:{x:78,y:-44,a:.6,l:.1},fr:{x:-26,y:28,a:-1.42,l:-.2},ok:{x:42,y:24,a:.02,l:.02,n:0.22}},
 {r:{x:34,y:44,a:.13,l:0},arm:{x:70,y:-46,a:.45,l:.09},fr:{x:-28,y:26,a:-1.3,l:-.24},ok:{x:26,y:52,a:-.02,l:-.2,n:0.30}},
 {r:{x:14,y:44,a:0,l:0},arm:{x:66,y:-46,a:.35,l:.08},fr:{x:-40,y:36,a:-1,l:-.17},ok:{x:2,y:30,a:-.1,l:-.07,n:0.27}},
 {r:{x:34,y:48,a:.1,l:0},arm:{x:88,y:-40,a:.6,l:.09},fr:{x:-22,y:34,a:-1.42,l:-.2},ok:{x:34,y:50,a:.1,l:.04,n:0.32}},
 {r:{x:32,y:44,a:0,l:0},arm:{x:74,y:-46,a:-.35,l:.1},fr:{x:-26,y:24,a:.7,l:-.2},ok:{x:28,y:58,a:0,l:-.13,n:0.23}}];
Gk.forEach((g,i)=>{const [A,B]=EP[i];Object.assign(g.r,{ex:A+16,ey:B+58,n:0,fx:0,fy:0,gx:0,gy:0,dx:0,dy:0,sx:0,sy:0});/* f : le pied avant, g : le pied arrière, d : le bassin. Il recule sur la jambe arrière, puis se fend */Object.assign(g.arm,{ex:g.arm.x+24,ey:4,fx:6,fy:0,dx:9,dy:11,gx:10});Object.assign(g.fr,{ex:g.fr.ex??26,ey:g.fr.ey??g.fr.y+10,n:.06,fx:-56,fy:0,dx:-26,dy:17,gx:12});Object.assign(g.ok,{ex:lp(A+16,g.ok.x+34,.5),ey:Math.max(B+50,g.ok.y+16)})});
const LO=[60,58,54,52,64,58],LA=[34,32,30,29,36,32];
/* le Colosse : l'épaule avance avec le coup, le bras se tend, la tête suit le marteau ; puis il se relève en appui sur le manche. sx, sy : l'épaule qui passe devant */
const COL=[[-1.25,{}],[-.66,{x:78,y:-44,a:.7,l:.12,ex:103,ey:6,fx:6,dx:8,dy:10,gx:10,n:-.03}],[-.36,{x:84,y:-46,a:.98,l:.2,ex:106,ey:8,dx:13,dy:19,n:-.07}],
 [-.17,{x:40,y:-68,a:.02,l:.05,ex:76,ey:-28,sx:-8,sy:-6,fx:-34,fy:-22,dx:-8,dy:3,n:0},'vif'],
 [-.075,{x:-52,y:-34,a:-.95,l:-.14,ex:-12,ey:-14,sx:-32,sy:-2,fx:-56,fy:-5,dx:-20,dy:9,gx:12,n:.12},'lin'],
 [0,{x:-90,y:44,a:-1.62,l:-.3,ex:-45,ey:26,sx:-48,sy:0,fx:-58,fy:0,dx:-28,dy:19,n:.3},'lin'],[.08,{dy:27,l:-.33},'out'],[.34,{dy:23,l:-.31}],
 [.62,{x:-78,y:42,a:-1.98,l:-.2,ex:-36,ey:36,sx:-42,dy:17,dx:-24,n:.22}],[.92,{x:-62,y:34,a:-2.3,l:-.07,ex:-22,ey:40,sx:-34,dy:5,dx:-16,n:.1}],
 [1.14,{x:-22,y:30,a:-1.1,l:0,ex:26,ey:44,sx:-16,dy:2,dx:-6,fx:-28,fy:-9,gx:5,n:.02}],[1.5,Gk[0].r]];
/* les cinq autres frappent du même corps : le même élan, porté à leur épaule et à la longueur de leur bras. aj : ce qui leur est propre, clé par clé */
const AJ={2:{o:{a:-.05}},3:{o:{dy:-2}},4:{o:{dy:2}},/* l'épée du VI pointe vers le bas au repos : elle monte par devant, tranche d'en haut */5:{o:{a:Math.PI},'0.92':{a:1},'1.14':{a:.45,ey:30}}};
const G=Gk.map((g,i)=>{if(!i)return piste(COL,g.r);const q=(LO[i]+LA[i])/94,A=EP[i],A0=EP[0],J=AJ[i]||{};return piste(COL.map(([t,o,e],n)=>{if(n===0||n===COL.length-1)return[t,n?g.r:{},e];const z={...o};for(const [k,b] of [['x',0],['ex',0],['y',1],['ey',1]])if(k in z)z[k]=A[b]+(z[k]-A0[b])*q;for(const k in J.o||{})if(k in z)z[k]+=J.o[k];return[t,{...z,...(J[t]||{})},e]}),g.r)});
/* il nous valide : il se redresse, incline la tête, garde, se relève. Chacun à sa façon : il abaisse son marteau, dresse sa lance, s'incline bas, porte la plume au cœur, un seul signe lourd, pose la pointe de l'épée */
const OKK=Gk.map((g,i)=>piste([[0,{}],[.2,{l:.03,n:-.05}],[i===4?.62:.5,g.ok],[i===2?.76:.68,{}],[1,g.r]],g.r));
/* il plante le talon de son arme : c'est de là que part l'ombre de son géant */const PLA=piste([[0,{}],[.22,{y:-24,l:.05,n:-.06}],[.34,{y:16,dy:9,l:-.05,n:.12},'in'],[.9,{y:14,dy:6,n:.1}],[1.6,{y:0,dy:0,l:0,n:0}]],{y:0,dy:0,l:0,n:0});
/* le bras de l'arme : épaule, coude plié, poignet dans l'axe de l'avant-bras */
const OP=[{k:1.1,v:.42,hw:4},{k:1.02,v:.46,hw:3.4},{k:.9,v:.42,r:'vert',p:'peauM',hw:3.8},{k:.86,v:.44},{k:1.14,v:.36,hw:6.8,p:'acier7',pv:.5},{k:1.02,v:.34,cv:.4,r:'obs',p:'obs',pv:.5,hw:3.6}],MK=[1.14,1.08,1,1,1.2,1.06];
function brasArme(i,P){const A=[EP[i][0]+(P.sx||0),EP[i][1]+(P.sy||0)],E=[P.ex,P.ey],f=Math.atan2(E[1]-P.y,E[0]-P.x);
  /* la main : entre la hampe et l'avant-bras */return PO.bras(A,E,i===3?'ecrit':'hampe',{x:P.x,y:P.y,k:MK[i],a:i===3?f*.85:lp(P.a,f,.5)},OP[i])}
/* le bras de la lanterne, ou la main libre qui se tend vers M */
const EL=[[-48,8],[-45,8],[-36,8],[-34,8],[-52,16],[-42,10]],OL=[{k:1.06,v:.42},{k:1,v:.44},{k:.92,v:.44,r:'vert',p:'peauM'},{k:.84,v:.42},{k:1.1,v:.4,p:'acier7',pv:.5},{k:1,v:.36,cv:.4,r:'obs',p:'obs',pv:.54}];
const LAN=[1.05,1.05,.98,.82,1.12,1.05];
/* la jambe d'adulte : la cuisse, la genouillère, le mollet, et la botte du Premier en deux morceaux, la tige dans l'axe du mollet, le pied à plat */
const jambeA=(c,h,X,Y,L,f,leve)=>{const l=(SB[1]-94)/2,F=[X,Y-10],d=Math.hypot(F[0]-h[0],F[1]-h[1]),z=Math.max(1,d/(2*l-1.5)),k=coude(h,F,l*z,l*z,1),a=Math.atan2(F[1]-k[1],F[0]-k[0])-Math.PI/2,v=f?.5:.44,q=1.02*L,botte=f?PR.Q.bl:PR.Q.bp;
  PR.os(c,k,F,13.5*q,14.5*q,9.5*q,'acier7',v-.1,0);PR.os(c,h,k,17.5*q,16.5*q,12.5*q,'acier7',v,0);
  const part=(y0,y1,r)=>{c.save();c.translate(F[0],F[1]);c.rotate(r);c.scale(1.24*q,1.3);c.beginPath();c.rect(-40,y0,70,y1-y0);c.clip();pose_(c,botte);c.restore()};
  c.save();c.translate(0,10);part(-34,-13,a);part(-17,6,leve*.012);c.restore();
  c.save();c.translate(...k);c.rotate(a*.5);piece(c,'M-14 -9Q0 -18 14 -9Q15 4 0 13Q-15 4 -14 -9Z',v+.16,{r:'acier7',w:2.6,n:5});c.restore()};
/* P.gl : la hampe file dans la main, vers sa pointe */const glisse=(P,h)=>[P.x+S(P.a)*(h||0)+S(P.a)*(P.gl||0),P.y-C(P.a)*(h||0)-C(P.a)*(P.gl||0)];
/* la hampe se prolonge jusqu'au sol, sous ce que montre le portrait */
const talon=(c,i,P)=>{if(!HA_[i])return;/* accroupi, il glisse dans la main : jamais sous le sol */const l=P.l||0,q=C(l+P.a),y=70+(P.dy||0)+P.x*S(l)+(P.y-70)*C(l),H=q>.2?Math.min(HA_[i],Math.max(100,(SB[i]+9-y)/q)):HA_[i];c.save();c.translate(P.x,P.y);c.rotate(P.a);const T=K6.T,b=i===1?86:76;
  if(i===4)PO.baton5(c,b,H,{talon:1});
  else{const x=i===2?2:0;for(const [w_,v,d] of i===2?[[8,.06,0],[6,.46,0],[1.6,.86,-2]]:[[7,.08,0],[5,.42,0],[1.4,.8,-1.4]])K6.ligne(c,[[x+d,b],[x*.4+d,H]],T('bois',v),w_);c.fillStyle=T('fer',.4);c.fillRect(x*.4-4.5,H-8,9,8)}c.restore()};
/* il pose le corps dans le repère du dehors, puis rend ce qu'il a trouvé dans ce même repère */
const mesure=(i,P)=>{const e=1/TB(i),Q={...P};if(e===1)return Q;for(const q of ['dx','dy','fx','fy','gx','gy'])Q[q]=(P[q]||0)*e;if(P.der)Q.der={...P.der,dx:(P.der.dx||0)*e};return Q};
function dessin(c,i,t,P,o,n){const z=TB(i);if(z===1)return corps(c,i,t,P,o,n);const Q=mesure(i,P);
  c.save();c.translate(0,SOL);c.scale(z,z);c.translate(0,-SB[i]);const r=corps(c,i,t,Q,o,n);c.restore();for(const q in r)if(r[q])r[q]=dehors(i,...r[q]);return r}
function corps(c,i,t,P,o,n){const SOL=SB[i],AD=i>0,DX=P.dx||0,DY=P.dy||0,SK=P.sk||0,TW=P.tw||1,Q_=P.der||P;const p=PO.LI[i],q=PO.VC[i],g=S(t*1.25+i),l=P.l,M=(x,y)=>{x=x*TW+(70-y)*SK;const a=l,X=x*C(a)-(y-70)*S(a),Y=70+x*S(a)+(y-70)*C(a);return[X+l*52+DX,Y+DY]};
  const rep=f=>{c.save();c.translate(l*52+DX,70+DY);c.rotate(l);c.transform(TW,0,-SK,1,0,0);c.translate(0,-70);c.scale(1,1+.004*g);f();c.restore()},pl=(u,k)=>S(t*1.15-u*2.4+k)*(3+3*n)*u,r=['nuit','nuit','vert','nuit','nuit','ombre'][i],L=[1.2,1.14,.98,.95,1.46,1.08][i],V=P.v||0;
  const tomb=(x0,y0,x1,k,bas=SOL-7)=>{const a=M(x0,y0);if(AD)x1*=1.28;/* un genou à terre : la cape retombe sur la jambe repliée et couvre sa botte */const ge=AD&&x0>0?sm(w(DY,45,95)):0,q0=x1+(Q_.dx||0)*.8,q=lp(q0,Math.max(q0,22*L+P.gx+(x0>30?44:6)),ge);return[a,[lp(a[0],q,.35),lp(a[1],bas,.33)],[lp(a[0],q,.72)+pl(.7,k)+V*10,lp(a[1],bas,.68)-V*8],[q+pl(1,k)+V*26+((Q_.dx||0)-DX)*1.1,bas-V*20-Math.abs((Q_.dx||0)-DX)*.35]]};
  /* la cape, de l'épaule au sol, derrière lui */etoffe(c,[tomb(-40*L,-6,-52*L,0),tomb(-10*L,-14,-14*L,.6),tomb(18*L,-14,24*L,1.1),tomb(44*L,-6,64*L+10,1.7)],8,{r,seed:31+i,v:u=>.36-.1*u,pt:0,f:.9});
  /* jambes et bottes : chaque botte a sa place au sol, le genou plie quand le bassin descend */const jambe=f=>{const h=M((f?-13:15)*L,82),X=(f?-22:22)*L+(f?P.fx:P.gx),Y=SOL+(f?P.fy:P.gy)-(f?0:5);if(AD)return jambeA(c,h,X,Y,L>1.3?1.2:L,f,f?P.fy:P.gy);const /* la cuisse va de la hanche au genou de la botte, entière : jamais une botte posée seule */kn=[X+(f?-2:3),Y-50];PR.os(c,h,kn,17*L*.85,15*L*.85,12,'acier7',f?.6:.56,0);c.save();c.translate(X,Y);c.rotate((f?P.fy:P.gy)*.012);c.scale(1.12*L*.9,1.05);pose_(c,f?PR.Q.bl:PR.Q.bp);c.restore()};jambe(0);jambe(1);
  /* le pan du tabard, long, ouvert sur les jambes */etoffe(c,[tomb(-29*L,60,-31*L,.2,SOL-(AD?90:34)),tomb(-3,64,-8,.7,SOL-(AD?80:28)),tomb(26*L,60,27*L,1.2,SOL-(AD?92:35))],6,{r:['ivoire','rouille','brun','page','nuit','obs'][i],seed:41+i,v:u=>.6-.2*u,pt:0,f:.7});
  rep(()=>{if(i===3){/* le col de feuillets */for(let j=0;j<8;j++){const u=j/7,a=lp(-2.75,-.35,u)+.02*S(t*1.2+j)+(u-.5)*.3*(P.ar||0),z=52+15*S(u*3.1);PO.plume(c,4,-12,a,z,8,.5+.3*(1-u)+(j%2)*.08)}}
    if(p.dosT){c.save();PO.tete_(c,p,t,0);p.dosT(c,t,.3);c.restore()}});
  const libre=o.tend!=null,bA=brasArme(i,P);let bL,pend,paume=null,mainL=null,lan=null;const eq=[-56,EL[i][1]+22+g*.8];
  if(libre){const v=o.vL,f=sm(o.tend),A=EL[i],R0=i===3||i===4?null:p.br(t,.0)[1].q,q0=R0?[R0.x,R0.y]:[-46,66],h=[lp(q0[0],v[0],f),lp(q0[1],v[1],f)-10*S(Math.PI*f)],l1=LO[i]*.98,l2=LA[i]*1.1,d=Math.hypot(h[0]-A[0],h[1]-A[1]),z=Math.max(1,d/(l1+l2-1)),E=coude(A,h,l1*z,l2*z,-1),a=Math.atan2(h[1]-E[1],h[0]-E[0]);bL={A,E,q:{n:'repos',x:h[0],y:h[1],a:a*1+0,k:1.08,s:-1},o:OL[i],W:h};mainL=h;paume=[h[0]+C(a)*21,h[1]+S(a)*21];/* la lanterne passe de la main à la ceinture */if(R0)pend=[lp(R0.x,-30,f),lp(R0.y+3,62-.6*Math.max(0,DY),f),lp(LAN[i],.86,f)]}
  else if(i===4){const A=EL[4],h=[-60,104+g*.8],E=[-68,68];bL=PO.bras(A,E,'leve',{x:h[0],y:h[1],k:1.1,a:Math.PI-.2},OL[4])}
  else if(i!==3)bL=p.br(t,.0)[1];
  else bL=PO.bras(EL[3],[-48,62],'sous',{x:-26,y:78+g*.6,k:1.04,a:.95},OL[3]);
  const arme=()=>{const h=p.hp,d=[P.x,P.y];p.hp=()=>[...glisse(P),P.a];if(i===3)PO.plume(c,...[P.x-3*C(P.a)-7*S(P.a)*0,P.y+5],-1.12+P.a,66,7.5,.86);else{talon(c,i,{...P,x:glisse(P)[0],y:glisse(P)[1]});p.arme(c,t,0)}p.hp=h};
    rep(()=>{c.save();c.beginPath();c.rect(-115,-145,230,219);c.clip();PO.met(c,q.corps);c.restore();});
  /* il enjambe : le genou et la botte passent devant */if(P.dev>0){const A_=c.globalAlpha;c.globalAlpha=A_*P.dev;jambe(1);c.globalAlpha=A_}
  rep(()=>{PO.manche(c,bA);PO.manche(c,bL);PO.met(c,q.mante);c.save();PO.tete_(c,p,t,0);c.rotate(-l*.35+cl(((Q_.l||0)-l)*.35+.12)-.12);if(P.n){c.translate(-P.n*16,P.n*26);c.rotate(-P.n)}PO.met(c,q.tete);if(p.ir)PO.oeil(c,t,p.n,o.eveil||0,p.n.length,p.ir);if(p.vifT)p.vifT(c,t,0);c.restore();
    const lant=(x,y,s,a)=>{const k=o.lum;K7.lanterne(c,x,y,s,k,p.n,{t,a:S(t*1.3)*.07-l*.8+(a||0),r:80,halo:0});lan=M(x,y+30*s)};
    /* la lanterne */if(i===3)lant(38,60,.82);else if(i===4)lant(-3,15,1.12);
    if(libre){if(i===3){const A_=c.globalAlpha;c.globalAlpha=A_*(1-sm(w(o.tend,.1,.5)));PO.livre(c,54+g*.6,t);c.globalAlpha=A_}if(i!==3&&i!==4)lant(...pend);MN.repos(c,...bL.W,bL.q.a,bL.q.k,bL.q.s,{...PO.pat(bL),pl:.12});PO.avbras(c,bL)}
    else if(i===3){const ly=54+g*.6;MN.sous(c,bL.q.x,bL.q.y,bL.q.a,bL.q.k,bL.q.s,{...PO.pat(bL),part:1});PO.avbras(c,bL);PO.livre(c,ly,t);MN.sous(c,-20,ly+25,-.12,1,1,{...PO.pat(bL),part:2})}
    else if(i===4){MN.leve(c,bL.q.x,bL.q.y,bL.q.a,bL.q.k,bL.q.s,PO.pat(bL));PO.avbras(c,bL)}
    else{const q=bL.q,z=PO.pat(bL);MN.leve(c,q.x,q.y,q.a,q.k,q.s,{...z,part:1});PO.avbras(c,bL);lant(q.x,q.y+3,LAN[i]);MN.leve(c,q.x,q.y,q.a,q.k,q.s,{...z,part:2})}
    arme();PO.avant(c,bA)});
  return{lan,main:mainL?M(...mainL):null,paume:paume?M(...paume):null,arme:M(P.x-S(-P.a)*-100,P.y)}}
/* un point du dehors, dans le repère du buste penché ; et l'inverse */const buste=(i,P,v)=>{const z=TB(i),a=-P.l,X=(v[0]-(P.dx||0))/z-P.l*52,Y=(v[1]-(P.dy||0)-SOL)/z+SB[i]-70;return[X*C(a)-Y*S(a),70+X*S(a)+Y*C(a)]},
 penche=(i,P,x,y)=>{const a=P.l,p=dehors(i,x*C(a)-(y-70)*S(a)+a*52,70+x*S(a)+(y-70)*C(a));return[p[0]+(P.dx||0),p[1]+(P.dy||0)]};
const pose_=(c,L)=>K6.pose(c,L);let VU=null;
function fantome(c,i,x,y,t,o){o=o||{};const s=K*(o.s||1),mir=o.mir||1,al=o.al==null?1:o.al,li=o.libre||0,pli=o.plie||0,g=o.g==null?-9:o.g;if(al<=.01)return{};
  const P={...(o.ok>0&&o.ok<1?OKK[i](o.ok):G[i](g))};P.der=g>-1.3&&g<1.65?G[i](g-.09):P;P.l+=.012*S(t*.9+i)-.2*pli;P.dy+=(P.dy?0:1.6*S(t*1.25+i))+15*pli;P.dx+=8*pli;if(o.add)for(const n in o.add)P[n]=(P[n]||0)+o.add[n];if(o.plante>0&&o.plante<1.6){const q=PLA(o.plante);P.y+=q.y;P.ey+=q.y*.7;P.dy+=q.dy;P.l+=q.l;P.n+=q.n}P.f=g>-.5&&g<.9?sm(w(g,-.5,-.1))*(1-sm(w(g,.4,.9))):0;P.v=(o.souffle||0)+(g<0?0:Math.exp(-g*4)*(g<1.3?1:0));
  if(o.vers)o.vL=[(o.vers[0]-x)/s*mir,(o.vers[1]-y)/s+SOL];
  /* sous la mante penchée, la main vise bien le point : on défait la bascule du buste */if(o.vL)o.vL=buste(i,P,o.vL);
  const pu=.62+.38*Math.pow(.5+.5*S(t*2.7),1.7),d=fin(c,s,B,4.5e5);let I;/* au repos, repeint une image sur deux, en décalé de son géant */const net=v=>!v||v>=1,calme=!(g>-1.3&&g<1.65)&&!o.add&&!(o.plante>0&&o.plante<1.6)&&!o.vers&&net(li)&&net(o.ok)&&net(pli),cle=calme?[i,d.toFixed(4),li>0,o.ok>0,pli>0,!!o.net,Math.floor(t*30+.5)].join():null;let O;if(cle&&VU&&VU.cle===cle){I=VU.I;O=VU.O}else{o.lum=0;const gl=LB.da.glow;LB.da.glow=()=>{};const F=calque('f-vrai',B,d,q=>{I=dessin(q,i,t,P,{...o,lum:li*pu,eveil:0},li)});LB.da.glow=gl;
  /* la matière du fantôme : pâle, bleutée, ses vraies couleurs presque parties ; libre, elles reviennent un peu */
  O=calque('f-spectre',B,d,q=>pose(q,F));plein(O,'color','#93afdc');O.g.globalAlpha=1;plein(O,'screen','#2c3a58');{const q=O.g.createLinearGradient(0,-110,0,SOL);q.addColorStop(0,'rgba(196,218,255,.3)');q.addColorStop(.6,'rgba(130,166,232,.24)');q.addColorStop(1,'rgba(70,104,190,.45)');plein(O,'source-over',q)}garde(O,F);
  if(li>0){O.g.globalAlpha=.34*li;pose(O.g,F);O.g.globalAlpha=1}
  O.g.globalAlpha=.8;pose(O.g,lisere('f-bord',F,1.8,1.4,'#e3eeff'));O.g.globalAlpha=1;
  if(li>0&&I.lan)pose(O.g,vrai('f-lan',F,[[I.lan[0],I.lan[1],46,li]]));
  fond(O,SOL-40,SOL+6,o.net?.9:.62);VU={cle,I,O}}const L=I.lan;
  /* sa pâleur au sol, et la brume dont il est fait */c.save();c.globalAlpha*=al;c.save();c.globalCompositeOperation='screen';c.translate(x,y);c.scale(1,.16);LB.da.glow(c,0,0,120*s,li>.5?K7.HA[N[i]]:'120,160,235',.3+.25*li);c.restore();
  /* chaque botte presse le sol : son ombre de contact, qui pâlit quand elle se lève */if(!o.air)for(const f of [0,1]){const X=x+((f?-24:20)*LJ[i]*TB(i)+(f?P.fx:P.gx))*s*mir,h=-(f?P.fy:P.gy);c.save();c.globalAlpha*=.75*Math.max(0,1-h/40);c.fillStyle='rgba(4,6,22,.8)';c.beginPath();c.ellipse(X,y+(f?1:-3)*s,(i?22:26)*s,4.2*s,0,0,TAU);c.fill();c.restore()}
  c.save();c.translate(x,y);c.scale(s*mir,s);c.translate(0,-SOL);c.globalAlpha*=.96;/* un voile derrière lui le détache du fond */c.save();c.globalCompositeOperation='screen';c.globalAlpha*=.5;LB.da.glow(c,0,20,150,'96,134,214',.4);c.restore();pose(c,O);c.restore();
  brume(c,x,y+3,t+i*3,150*s,60*s,5,'#a9c4f4',.24,20+i);
  const Q=p=>p?[x+p[0]*s*mir,y+(p[1]-SOL)*s]:null,l=Q(L);if(li>0&&l){c.save();c.globalCompositeOperation='screen';LB.da.glow(c,l[0],l[1],92*s*(.7+.5*pu),K7.HA[N[i]],.75*li*pu);LB.da.glow(c,l[0],l[1],26*s,'255,250,236',.5*li*pu);c.restore()}
  c.restore();return{lan:l,main:Q(I.main)}}
/* du tableau au palier : une main prend le montant, le buste passe, une botte se pose sur le bord, il s'y ramasse, saute, plie sous son poids et se redresse. À l'envers : il plie, bondit sur le bord, se glisse dans la toile */
const SO=(()=>{const k=(L,z)=>piste(L.map(([t,v,e])=>[t,{v},e]),{v:z});return{
 main:k([[.03,0],[.2,1],[.57,1],[.75,0]],0),l:k([[.1,0],[.3,-.13],[.46,-.24],[.58,-.3],[.65,-.03],[.78,.02],[.84,-.2],[1,0]],0),/* le buste */
 pa:k([[.2,0],[.31,1],[.38,1]],0),haut:k([[.24,0],[.32,1],[.38,0,'in']],0),/* la botte avant monte par-dessus le bord et s'y pose */
 mo:k([[.37,0],[.52,1]],0),pr:k([[.4,0],[.47,1],[.54,0]],0),/* il monte sur le bord, l'autre botte suit */
 dy:k([[.3,0],[.42,14],[.5,44],[.58,64],[.65,-6,'vif'],[.78,2],[.845,48,'out'],[.89,44],[1,0]],0)}})();
function sort(c,i,Cd,t,u,o){o=o||{};if(u<=0)return{};if(u>=1)return fantome(c,i,o.a.x,o.a.y,t,o);const a=o.a,os=o.s||1,V=n=>SO[n](u).v,q=w(u,.62,.8),air=u>.62&&u<.8,vo=S(Math.PI*q),k=lp(Cd.s/K/os/TB(i),1,sm(w(u,.3,.8))),z=k*os*K,bord=Cd.y+107*Cd.s,y0=Cd.y+SB[i]*Cd.s,x=lp(Cd.x,a.x,lp(q,q*q,.3))-8*Cd.s*sm(w(u,.25,.5))*(1-q),y=u<.62?lp(y0,bord,V('mo')):lp(bord,a.y,q*q)-7*S(Math.PI*Math.min(1,q*1.6));
  /* ses bottes : posées sur le bord pendant que le corps monte */const sil=(bord-y)/z,add={l:V('l'),dy:V('dy')*(i&&u<.65?1+.6*sm(w(u,.38,.5)):1)-10*vo,fy:u<.62?sil*V('pa')-34*V('haut'):-26*vo,gy:u<.62?sil*sm(w(u,.4,.47))-26*V('pr'):-8*vo,dev:sm(w(u,.24,.28))*(1-sm(w(u,.6,.66))),fx:u<.62?20*V('pa'):20*(1-w(q,0,.5))-10*vo,gx:u<.62?-6*V('pa'):16*vo,y:(i&&i!==3?-.75*Math.max(0,V('dy')):0)-20*vo+10*sm(w(u,.8,.85))*(1-w(u,.88,1)),ey:(i&&i!==3?-.4*Math.max(0,V('dy')):0)-14*vo,n:.1*V('mo')*(1-q)};
  if(u>.5&&u<.8){const e=w(u,.5,.8);c.save();c.globalAlpha*=.6*e;c.fillStyle='rgba(4,6,22,.8)';c.beginPath();c.ellipse(x,a.y,lp(70,44,e),lp(4,6,e),0,0,TAU);c.fill();c.restore()}
  /* derrière lui, la toile le retient encore un peu : quelques fils pâles */for(let j=0;j<7;j++){const L=[],f=(j/6-.5)*2;for(let m=0;m<=12;m++){const v=m/12;L.push([lp(Cd.x+f*46*Cd.s,x+f*24*z,v)+5*S(v*5+t*2+j),lp(Cd.y+(10+40*Math.abs(f))*Cd.s,y-(110+f*14)*z,v)])}meche(c,L,1.6+1.4*(j%3),'#9dbcf2',.34*S(Math.PI*w(u,.3,.9)))}
  c.save();if(u<(i?.62:.53)){/* il est encore derrière le bord : seuls passent le buste qui se penche, la main au montant, la botte posée */const m=140*sm(w(u,.12,.34));c.beginPath();c.rect(Cd.x-75*Cd.s-m,Cd.y-400*Cd.s,150*Cd.s+2*m,bord+2-Cd.y+400*Cd.s);c.clip()}
  const r=fantome(c,i,x,y,t,{...o,s:k*os,al:(o.al==null?1:o.al)*sm(w(u,0,.1)),add,net:1,souffle:.9*vo+(o.souffle||0),air:u<.8,...(V('main')>0?{vers:[Cd.x-70*Cd.s,Cd.y+(84-24*V('mo'))*Cd.s],tend:V('main')}:{})});c.restore();
  /* la poussière pâle qu'il chasse en touchant le sol */const e=w(u,.8,1);if(e>0&&e<1)for(let m=0;m<12;m++){const v=m/11-.5,L=[];for(let j=0;j<=7;j++){const n=j/7;L.push([x+v*(40+130*Math.sqrt(e))+Math.sign(v)*26*n*(1+e),a.y+2-(5+9*OM.HZ(m,3))*S(n*2.4)*(1-.4*e)])}meche(c,L,4.5*(1-e),'#a9c4f4',.55*(1-e))}return r}
/* le tableau dont il sort : C = {x, y, s}. la 1 il y est, 0 la toile est vide ; lum : sa lanterne peinte, 0 éteinte, 1 vivante */
function toile(c,i,Cd,t,o){o=o||{};const q=PO.VC[i],la=o.la==null?1:o.la,lum=o.lum||0,p=PO.LI[i];c.save();c.translate(Cd.x,Cd.y);c.scale(Cd.s,Cd.s);c.drawImage(q.fond,-75,-105,150,210);c.fillStyle='rgba(6,9,30,.34)';c.fillRect(-75,-105,150,210);
  if(la>0){c.save();c.globalAlpha*=la;PO_L.v=lp(-.11,.04+.96*Math.pow(.5+.5*S(t*2.7),1.5),lum);PO.portrait(c,i,t,{e:0,vif:lum>.5?1:0});PO_L.v=null;c.restore()}if(la<1){c.save();c.globalAlpha*=1;c.drawImage(q.cadre,-110,-160,220,300);c.restore()}
  if(lum<1&&la>0){c.fillStyle=`rgba(6,9,30,${.34*(1-lum)*la})`;c.fillRect(-75,-105,150,210)}c.restore();
  if(lum>0){const a=lum*(.5+.5*Math.pow(.5+.5*S(t*2.7),1.7))*la;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,Cd.x+p.L[0]*Cd.s,Cd.y+(p.L[1]+16)*Cd.s,190*Cd.s,K7.HA[N[i]],.5*a);c.restore()}}
return{fantome,sort,toile,K,SOL,N,init(){}}})();
