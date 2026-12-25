/* ================= FA : les six anciens Veilleurs, en fantômes =================
   Les figures des portraits (src-c7-premier/portraits.js), sorties de leur cadre : mêmes têtes, mantes, lanternes et armes. Pâles et bleutées, jamais blanches (le blanc est au Premier).
   FA.fantome(c, k, x, y, t, o) : k 0 à 5 ; x, y : ses pieds ; il regarde à gauche (o.mir -1 : à droite).
   o : {g secondes par rapport au coup (le même temps que GO.geant : il fait le geste, le géant frappe) ou null ; libre 0 à 1 : sa lanterne se rallume, ses couleurs reviennent un peu ; al 0 à 1 ; s taille ; ok 0 à 1 : une fois libre, il nous valide (il acquiesce, chacun à sa façon) ; plie 0 à 1 : le coup qui brise l'ombre le fait ployer ;
        vers [x, y] à l'écran et tend 0 à 1 : il tend la main libre vers ce point et la pose}
   FA.sort(c, k, C, t, u, o) : il sort du tableau (u de 0 à 1) ou y rentre (u de 1 à 0). C = {x, y, s} le cadre ; o.a = {x, y} où il se tient ; o comme plus haut.
   Rend {lan : sa lanterne à l'écran, main : sa main libre}. */
const FA=(()=>{const {cl,sm,lp,w,calque,pose,plein,garde,fin,lisere,vrai,fond,brume,meche,piste,TAU}=OM,{bz,etoffe,coude,lg}=K6,S=Math.sin,C=Math.cos;
const N=['I','II','III','IV','V','VI'],K=.74,SOL=150,B=[-235,-255,235,168];
/* l'arme : [x, y, angle, lean] main et arme dans le repère du portrait. Le geste est celui du géant, à sa taille */
/* l'arme et son bras : [x, y] la main, a l'arme, l le buste, [ex, ey] le coude, n la tête qui s'incline. Le coude est donné, jamais calculé : il ne se retourne pas en route.
   r au repos ; arm levée, dehors et haut ; mi elle passe devant ; fr le coup ; ok le signe qu'il nous fait une fois libre */
const EP=[[50,8],[47,8],[40,8],[38,8],[56,14],[46,10]];
const Gk=[
 {r:{x:34,y:46,a:.2,l:0},arm:{x:80,y:-46,a:.75,l:.1},fr:{x:-26,y:30,a:-1.42,l:-.2},ok:{x:36,y:70,a:.42,l:-.1,n:0.27}},
 {r:{x:34,y:44,a:.13,l:0},arm:{x:78,y:-44,a:.6,l:.1},fr:{x:-26,y:28,a:-1.42,l:-.2},ok:{x:42,y:24,a:.02,l:.02,n:0.22}},
 {r:{x:34,y:44,a:.13,l:0},arm:{x:70,y:-46,a:.45,l:.09},fr:{x:-28,y:26,a:-1.3,l:-.24},ok:{x:26,y:52,a:-.02,l:-.2,n:0.30}},
 {r:{x:14,y:44,a:0,l:0},arm:{x:66,y:-46,a:.35,l:.08},fr:{x:-40,y:36,a:-1,l:-.17},ok:{x:2,y:30,a:-.1,l:-.07,n:0.27}},
 {r:{x:34,y:48,a:.1,l:0},arm:{x:88,y:-40,a:.6,l:.09},fr:{x:-22,y:34,a:-1.42,l:-.2},ok:{x:34,y:50,a:.1,l:.04,n:0.32}},
 {r:{x:32,y:44,a:0,l:0},arm:{x:74,y:-46,a:-.35,l:.1},fr:{x:-26,y:24,a:.7,l:-.2},ok:{x:28,y:58,a:0,l:-.13,n:0.23}}];
Gk.forEach((g,i)=>{const [A,B]=EP[i];Object.assign(g.r,{ex:A+16,ey:B+58,n:0});Object.assign(g.arm,{ex:g.arm.x+24,ey:4});Object.assign(g.fr,{ex:26,ey:g.fr.y+10,n:0});Object.assign(g.ok,{ex:lp(A+16,g.ok.x+34,.5),ey:Math.max(B+50,g.ok.y+16)})});
const G=Gk.map(g=>piste([[-1.25,{}],[-.42,g.arm],[-.18,{x:g.arm.x+3,y:g.arm.y-4,a:g.arm.a+.08}],[-.075,{x:40,y:-52,a:lp(g.arm.a,g.fr.a,.3),l:-.02,ex:78,ey:-6},'vif'],[0,g.fr],[.4,{y:g.fr.y+4,ey:g.fr.ey+4}],[1.3,g.r]],g.r));
/* il nous valide : il se redresse, incline la tête, garde, se relève. Chacun à sa façon : il abaisse son marteau, dresse sa lance, s'incline bas, porte la plume au cœur, un seul signe lourd, pose la pointe de l'épée */
const OKK=Gk.map((g,i)=>piste([[0,{}],[.2,{l:.03,n:-.05}],[i===4?.62:.5,g.ok],[i===2?.76:.68,{}],[1,g.r]],g.r));
/* le bras de l'arme : épaule, coude plié, poignet dans l'axe de l'avant-bras */
const LO=[60,58,54,52,64,58],LA=[34,32,30,29,36,32];
const OP=[{k:1.1,v:.42,hw:4},{k:1.02,v:.46,hw:3.4},{k:.9,v:.42,r:'vert',hw:3.8},{k:.86,v:.44},{k:1.14,v:.36,hw:6.8,p:'acier7',pv:.5},{k:1.02,v:.34,cv:.4,r:'obs',p:'obs',pv:.5,hw:3.6}],MK=[1.14,1.08,1,1,1.2,1.06];
function brasArme(i,P){const A=EP[i],E=[P.ex,P.ey],f=Math.atan2(E[1]-P.y,E[0]-P.x);
  /* la main : entre la hampe et l'avant-bras */return PO.bras(A,E,i===3?'ecrit':'hampe',{x:P.x,y:P.y,k:MK[i],a:i===3?f*.85:lp(P.a,f,.5)},OP[i])}
/* le bras de la lanterne, ou la main libre qui se tend vers M */
const EL=[[-48,8],[-45,8],[-36,8],[-34,8],[-52,16],[-42,10]],OL=[{k:1.06,v:.42},{k:1,v:.44},{k:.92,v:.44,r:'vert'},{k:.84,v:.42},{k:1.1,v:.4,p:'acier7',pv:.5},{k:1,v:.36,cv:.4,r:'obs',p:'obs',pv:.54}];
const LAN=[1.05,1.05,.98,.82,1.12,1.05];
function dessin(c,i,t,P,o,n){const p=PO.LI[i],q=PO.VC[i],g=S(t*1.25+i),l=P.l,M=(x,y)=>{const a=l,X=x*C(a)-(y-70)*S(a),Y=70+x*S(a)+(y-70)*C(a);return[X+l*52,Y]};
  const rep=f=>{c.save();c.translate(l*52,70);c.rotate(l);c.translate(0,-70);c.scale(1,1+.004*g);f();c.restore()},pl=(u,k)=>S(t*1.15-u*2.4+k)*(3+3*n)*u,r=['nuit','nuit','vert','nuit','nuit','ombre'][i],L=[1.2,1.14,.98,.95,1.46,1.08][i],V=P.v||0;
  const tomb=(x0,y0,x1,k)=>{const a=M(x0,y0);return[a,[lp(a[0],x1,.35),lp(a[1],SOL,.33)],[lp(a[0],x1,.72)+pl(.7,k)-V*8,lp(a[1],SOL,.68)],[x1+pl(1,k)-V*20,SOL+4]]};
  /* la cape, de l'épaule au sol, derrière lui */etoffe(c,[tomb(-40*L,-6,-52*L,0),tomb(-10*L,-14,-14*L,.6),tomb(18*L,-14,24*L,1.1),tomb(44*L,-6,64*L+10,1.7)],8,{r,seed:31+i,v:u=>.36-.1*u,pt:0,f:.9});
  /* bottes et jambes, un pas en avant */for(const [x,f] of [[-14,1],[16,0]]){const h=M(x*.8,96),X=x*L-(f?6*(1+V):-2),v=f?.24:.36;PR.os(c,h,[X+2,SOL-28],13*L*.8,11,9,'acier7',v,f);c.save();c.translate(X,SOL);c.scale(.98,.98);pose_(c,f?PR.Q.bl:PR.Q.bp);c.restore()}
  /* le pan du tabard, long, ouvert sur les jambes */etoffe(c,[tomb(-29*L,60,-30*L,.2),tomb(-3,64,-6,.7),tomb(26*L,60,27*L,1.2)],6,{r:['ivoire','rouille','brun','page','nuit','obs'][i],seed:41+i,v:u=>.6-.2*u,pt:0,f:.7});
  rep(()=>{if(i===3){/* le col de feuillets */for(let j=0;j<8;j++){const u=j/7,a=lp(-2.75,-.35,u)+.02*S(t*1.2+j)+(u-.5)*.3*(P.ar||0),z=52+15*S(u*3.1);PO.plume(c,4,-12,a,z,8,.5+.3*(1-u)+(j%2)*.08)}}
    if(p.dosT){c.save();PO.tete_(c,p,t,0);p.dosT(c,t,.3);c.restore()}});
  const libre=o.tend!=null,bA=brasArme(i,P);let bL,mainL=null,lan=null;const eq=[-56,EL[i][1]+22+g*.8];
  if(libre){const v=o.vL,f=sm(o.tend),A=EL[i],q0=[-46,66],h=[lp(q0[0],v[0],f),lp(q0[1],v[1],f)-10*S(Math.PI*f)],l1=LO[i]*.98,l2=LA[i]*1.1,d=Math.hypot(h[0]-A[0],h[1]-A[1]),z=Math.max(1,d/(l1+l2-1)),E=coude(A,h,l1*z,l2*z,-1),a=Math.atan2(h[1]-E[1],h[0]-E[0]);bL={A,E,q:{n:'repos',x:h[0],y:h[1],a:a*1+0,k:1.08,s:-1},o:OL[i],W:h};mainL=h}
  else if(i===4){const A=EL[4],h=[-60,104+g*.8],E=[-68,68];bL=PO.bras(A,E,'leve',{x:h[0],y:h[1],k:1.1,a:Math.PI-.2},OL[4])}
  else if(i!==3)bL=p.br(t,.0)[1];
  else bL=PO.bras(EL[3],[-48,62],'sous',{x:-26,y:78+g*.6,k:1.04,a:.95},OL[3]);
  const arme=()=>{const h=p.hp,d=[P.x,P.y];p.hp=()=>[P.x,P.y,P.a];if(i===3)PO.plume(c,...[P.x-3*C(P.a)-7*S(P.a)*0,P.y+5],-1.12+P.a,66,7.5,.86);else p.arme(c,t,0);p.hp=h};
    rep(()=>{c.save();c.beginPath();c.rect(-115,-145,230,219);c.clip();PO.met(c,q.corps);c.restore();});
  rep(()=>{PO.manche(c,bA);PO.manche(c,bL);PO.met(c,q.mante);c.save();PO.tete_(c,p,t,0);c.rotate(-l*.55);if(P.n){c.translate(-P.n*16,P.n*26);c.rotate(-P.n)}PO.met(c,q.tete);if(p.ir)PO.oeil(c,t,p.n,o.eveil||0,p.n.length,p.ir);if(p.vifT)p.vifT(c,t,0);c.restore();
    const lant=(x,y,s,a)=>{const k=o.lum;K7.lanterne(c,x,y,s,k,p.n,{t,a:S(t*1.3)*.07-l*.8+(a||0),r:80,halo:0});lan=M(x,y+30*s)};
    /* la lanterne */if(i===3)lant(38,60,.82);else if(i===4)lant(-3,15,1.12);
    if(libre){if(i!==3&&i!==4)lant(-30,62,.86);MN.repos(c,...bL.W,bL.q.a,bL.q.k,bL.q.s,{...PO.pat(bL),pl:.12});PO.avbras(c,bL)}
    else if(i===3){const ly=54+g*.6;MN.sous(c,bL.q.x,bL.q.y,bL.q.a,bL.q.k,bL.q.s,{...PO.pat(bL),part:1});PO.avbras(c,bL);PO.livre(c,ly,t);MN.sous(c,-20,ly+25,-.12,1,1,{...PO.pat(bL),part:2})}
    else if(i===4){MN.leve(c,bL.q.x,bL.q.y,bL.q.a,bL.q.k,bL.q.s,PO.pat(bL));PO.avbras(c,bL)}
    else{const q=bL.q,z=PO.pat(bL);MN.leve(c,q.x,q.y,q.a,q.k,q.s,{...z,part:1});PO.avbras(c,bL);lant(q.x,q.y+3,LAN[i]);MN.leve(c,q.x,q.y,q.a,q.k,q.s,{...z,part:2})}
    arme();PO.avant(c,bA)});
  return{lan,main:mainL?M(...mainL):null,arme:M(P.x-S(-P.a)*-100,P.y)}}
const pose_=(c,L)=>K6.pose(c,L);
function fantome(c,i,x,y,t,o){o=o||{};const s=K*(o.s||1),mir=o.mir||1,al=o.al==null?1:o.al,li=o.libre||0,pli=o.plie||0,g=o.g==null?-9:o.g;if(al<=.01)return{};
  const P={...(o.ok>0&&o.ok<1?OKK[i](o.ok):G[i](g))};P.l+=.012*S(t*.9+i)-.26*pli;P.y+=0;P.f=g>-.5&&g<.9?sm(w(g,-.5,-.1))*(1-sm(w(g,.4,.9))):0;P.v=g<0?0:Math.exp(-g*4)*(g<1.3?1:0);
  if(o.vers)o.vL=[(o.vers[0]-x)/s*mir,(o.vers[1]-y)/s+SOL];
  /* sous la mante penchée, la main vise bien le point : on défait la bascule du buste */if(o.vL){const a=-P.l,X=o.vL[0]-P.l*52,Y=o.vL[1]-70;o.vL=[X*C(a)-Y*S(a),70+X*S(a)+Y*C(a)]}
  const pu=.62+.38*Math.pow(.5+.5*S(t*2.7),1.7),d=fin(c,s,B,4.5e5);let I;o.lum=0;const gl=LB.da.glow;LB.da.glow=()=>{};const F=calque('f-vrai',B,d,q=>{I=dessin(q,i,t,P,{...o,lum:li*pu,eveil:0},li)});LB.da.glow=gl;
  /* la matière du fantôme : pâle, bleutée, ses vraies couleurs presque parties ; libre, elles reviennent un peu */
  const O=calque('f-spectre',B,d,q=>pose(q,F));plein(O,'color','#93afdc');O.g.globalAlpha=1;plein(O,'screen','#2c3a58');{const q=O.g.createLinearGradient(0,-110,0,SOL);q.addColorStop(0,'rgba(196,218,255,.3)');q.addColorStop(.6,'rgba(130,166,232,.24)');q.addColorStop(1,'rgba(70,104,190,.45)');plein(O,'source-over',q)}garde(O,F);
  if(li>0){O.g.globalAlpha=.34*li;pose(O.g,F);O.g.globalAlpha=1}
  O.g.globalAlpha=.8;pose(O.g,lisere('f-bord',F,1.8,1.4,'#e3eeff'));O.g.globalAlpha=1;
  const L=I.lan;if(li>0&&L)pose(O.g,vrai('f-lan',F,[[L[0],L[1],46,li]]));
  fond(O,72,SOL-4,0);
  /* sa pâleur au sol, et la brume dont il est fait */c.save();c.globalAlpha*=al;c.save();c.globalCompositeOperation='screen';c.translate(x,y);c.scale(1,.16);LB.da.glow(c,0,0,120*s,li>.5?K7.HA[N[i]]:'120,160,235',.3+.25*li);c.restore();
  c.save();c.translate(x,y);c.scale(s*mir,s);c.translate(0,-SOL);c.globalAlpha*=.96;/* un voile derrière lui le détache du fond */c.save();c.globalCompositeOperation='screen';c.globalAlpha*=.5;LB.da.glow(c,0,20,150,'96,134,214',.4);c.restore();pose(c,O);c.restore();
  brume(c,x,y+3,t+i*3,130*s,96*s,9,'#a9c4f4',.24,20+i);
  const Q=p=>p?[x+p[0]*s*mir,y+(p[1]-SOL)*s]:null,l=Q(L);if(li>0&&l){c.save();c.globalCompositeOperation='screen';LB.da.glow(c,l[0],l[1],92*s*(.7+.5*pu),K7.HA[N[i]],.75*li*pu);LB.da.glow(c,l[0],l[1],26*s,'255,250,236',.5*li*pu);c.restore()}
  c.restore();return{lan:l,main:Q(I.main)}}
/* du tableau au palier : la figure quitte la toile, grandit en venant vers nous et pose le pied au sol. Une traîne la relie au cadre */
function sort(c,i,Cd,t,u,o){o=o||{};if(u<=0)return{};const a=o.a,e=sm(u),z0=Cd.s/K,k=lp(z0,1,e),/* pieds : du bas de la toile au sol, en arc : il enjambe le cadre */x=lp(Cd.x,a.x,Math.pow(e,.85)),y0=Cd.y+SOL*Cd.s,y=lp(y0,a.y,Math.pow(e,1.6));
  if(u<1){const n=11;for(let j=0;j<n;j++){const L=[],f=(j/(n-1)-.5)*2;for(let m=0;m<=14;m++){const v=m/14;L.push([lp(Cd.x+f*50*Cd.s,x+f*26*k,v)+7*S(v*5+t*2+j),lp(Cd.y+(20+40*Math.abs(f))*Cd.s,y-(70+f*18)*k,v)-S(v*Math.PI)*(20+34*f)*(j%2?1:.5)])}meche(c,L,(2.4+2*(j%3))*k,'#9dbcf2',.4*S(Math.PI*cl(u)))}}
  /* tant qu'il est dans la toile, il ne dépasse pas le cadre par le bas ni les côtés ; une pointe de coiffe passe devant la moulure */const dans=1-Math.pow(w(u,.04,.55),1.6);c.save();if(dans>0){const m=(1-dans)*170;c.beginPath();c.rect(Cd.x-75*Cd.s-m,Cd.y-400*Cd.s,150*Cd.s+2*m,505*Cd.s+m*1.6);c.clip()}const r=fantome(c,i,x,y,t,{...o,s:k*(o.s||1),al:(o.al==null?1:o.al)*sm(w(u,0,.1)),plie:-.0+.35*S(Math.PI*cl(u))+(o.plie||0)});c.restore();return r}
/* le tableau dont il sort : C = {x, y, s}. la 1 il y est, 0 la toile est vide ; lum : sa lanterne peinte, 0 éteinte, 1 vivante */
function toile(c,i,Cd,t,o){o=o||{};const q=PO.VC[i],la=o.la==null?1:o.la,lum=o.lum||0,p=PO.LI[i];c.save();c.translate(Cd.x,Cd.y);c.scale(Cd.s,Cd.s);c.drawImage(q.fond,-75,-105,150,210);c.fillStyle='rgba(6,9,30,.34)';c.fillRect(-75,-105,150,210);
  if(la>0){c.save();c.globalAlpha*=la;PO_L.v=lp(-.11,.04+.96*Math.pow(.5+.5*S(t*2.7),1.5),lum);PO.portrait(c,i,t,{e:0,vif:lum>.5?1:0});PO_L.v=null;c.restore()}if(la<1){c.save();c.globalAlpha*=1;c.drawImage(q.cadre,-110,-160,220,300);c.restore()}
  if(lum<1&&la>0){c.fillStyle=`rgba(6,9,30,${.34*(1-lum)*la})`;c.fillRect(-75,-105,150,210)}c.restore();
  if(lum>0){const a=lum*(.5+.5*Math.pow(.5+.5*S(t*2.7),1.7))*la;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,Cd.x+p.L[0]*Cd.s,Cd.y+(p.L[1]+16)*Cd.s,190*Cd.s,K7.HA[N[i]],.5*a);c.restore()}}
return{fantome,sort,toile,K,SOL,N,init(){}}})();
