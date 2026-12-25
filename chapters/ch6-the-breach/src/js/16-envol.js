/* ================= Le dragon qui revient de face =================
   (Kevin, 25 déc., 17 h 34 : « il monte en l'air, disparaît et réapparaît de loin en revenant de face au début de rage. Un truc vraiment beau et qui fait peur »)
   Une vraie vue de face, dessinée exprès : rien du profil n'y est tourné. Origine au milieu du poitrail, mêmes unités que NR.draw.
   Le raccourci : chaque pièce a sa profondeur. Plus il est près (pr de 0 à 1), plus la tête et les serres grossissent devant le corps, et plus la croupe et les ailes restent derrière.
   P = {x, y (écran), e taille, pr, g gueule, a battement (-1 ailes hautes, 1 ailes basses), ro roulis, hx hy (tête), s serres ouvertes, m main tendue [x, y, force] en écran} */
const FACE6=(()=>{const {cale,poly,eclat,lp,cl,T,lueur,coude}=K6,pose=K6.pose,Q={},TA=Math.PI*2;
const mi=L=>L.map(p=>[-p[0],p[1]]),deux=(c,L,m,v,o)=>{eclat(c,L,m,v+.07,o);eclat(c,mi(L),[-m[0],m[1]],v-.05,o)},cd=(c,x,y,a,l,w,k,v)=>{NO.corne(c,x,y,a,l,w,k,v-.06);NO.corne(c,-x,y,Math.PI-a,l,w,-k,v+.07)};
/* ---- la tête ---- origine entre les yeux. Front bas, arcades qui plongent vers le museau, joues larges, trois paires de cornes couchées en arrière */
const crane=()=>cale(400,300,200,190,c=>{cd(c,26,-34,-1.2,150,13,.0036,.34);cd(c,40,-26,-.78,116,11,.0036,.3);cd(c,56,-6,-.34,92,9.5,.0034,.26);cd(c,60,22,.12,62,8,-.004,.24);cd(c,52,46,.5,40,7,-.006,.22);
  /* joues et muscles de la mâchoire */deux(c,[[44,-20],[66,-24],[76,4],[68,34],[46,46],[32,20],[32,4]],[54,6],.24,{ar:1.4});deux(c,[[46,42],[68,32],[66,60],[50,74],[38,58]],[56,52],.17,{ar:1.3});
  /* nuque et front */deux(c,[[0,-60],[22,-58],[44,-44],[40,-30],[14,-34],[0,-40]],[20,-46],.42,{ar:1.4});eclat(c,[[0,-66],[15,-46],[12,-22],[0,-12],[-12,-22],[-15,-46]],[-2,-38],.56,{ar:1.6});
  for(const [y,l] of [[-54,26],[-34,18]])NO.corne(c,0,y,-Math.PI/2,l,7,0,.42)},3);
/* arcades et paupières : posées après l'œil, elles le coupent d'un trait méchant */
const arcade=()=>cale(180,90,90,55,c=>{deux(c,[[6,-2],[13,-24],[38,-42],[66,-40],[74,-28],[50,-20],[24,-6],[11,6]],[36,-28],.5,{ar:1.7});cd(c,60,-34,-.5,30,7,.004,.46);cd(c,40,-38,-.9,20,6,.004,.5);deux(c,[[16,12],[34,8],[52,-4],[54,8],[40,20],[22,20]],[36,11],.2,{ar:1.2})},3);
/* le museau vient vers nous : étroit entre les yeux, large au bout */
const mufle=()=>cale(130,110,65,25,c=>{deux(c,[[10,-6],[22,6],[34,30],[46,54],[36,60],[26,44],[17,26]],[27,30],.3,{ar:1.4});eclat(c,[[-11,-12],[0,-17],[11,-12],[18,18],[13,28],[-13,28],[-18,18]],[-3,4],.6,{ar:1.7});
  deux(c,[[0,24],[13,22],[28,32],[31,48],[20,59],[0,62]],[13,40],.46,{ar:1.5});deux(c,[[8,24],[15,20],[27,30],[20,33]],[17,27],.64,{ar:1.2});
  for(const s of [-1,1]){poly(c,[[s*8,41],[s*13,35],[s*22,38],[s*21,46],[s*13,48]],T('obs',.01));poly(c,[[s*10,44],[s*14,40],[s*19,42],[s*15,46]],T('lum',.2))}
  NO.corne(c,0,27,-Math.PI/2,18,6,0,.6)},3);
const crocsH=()=>cale(130,70,65,6,c=>{for(const [x,l,w] of [[43,15,4.4],[35,23,5],[24,38,6.4],[13,18,4.6],[4.6,13,3.8]])for(const s of [-1,1])NO.corne(c,s*x,s*x*s>20?-1:1,Math.PI/2+s*.06,l,w,s*-.004,s<0?.94:.8)},3);
const machoire=()=>cale(150,120,75,25,c=>{/* vue de face : un large U, la lèvre éclairée, le menton hérissé */cd(c,20,52,1.15,30,7,0,.24);cd(c,40,28,.7,28,6.5,0,.22);
  deux(c,[[50,-14],[58,-8],[52,20],[34,42],[22,38],[38,16]],[44,14],.26,{ar:1.4});deux(c,[[0,34],[22,30],[36,40],[24,58],[0,66]],[14,48],.34,{ar:1.4});NO.corne(c,0,58,Math.PI/2,30,8,0,.3)},3);
const crocsB=()=>cale(130,60,65,50,c=>{for(const [x,y,l,w] of [[42,-16,15,4.4],[34,-4,22,5],[23,1,32,6],[12,2,15,4.4],[4,3,11,3.6]])for(const s of [-1,1])NO.corne(c,s*x,y,-Math.PI/2-s*.05,l,w,s*.004,s<0?.9:.76)},3);
/* g : gueule ouverte 0 à 1 ; oe : l'œil */
function tete(c,g,t,oe){const h=62*g,yM=62+h;pose(c,Q.crane);
  /* le fond de la gueule : palais, gorge en feu, langue */const W=50-4*g,gu=()=>{c.beginPath();c.moveTo(-W,48);c.lineTo(-26,56);c.lineTo(0,58);c.lineTo(26,56);c.lineTo(W,48);c.lineTo(W+3,yM-14);c.lineTo(34,yM+20);c.lineTo(0,yM+30);c.lineTo(-34,yM+20);c.lineTo(-W-3,yM-14);c.closePath()};
  gu();c.fillStyle=T('obs',.01);c.fill();if(g>.06){c.save();c.clip();const y=58+h*.5,k=cl(g*1.3);
    /* la gorge : un puits. Des anneaux de chair qui s'enfoncent, de plus en plus petits, et le feu tout au fond */for(let i=0;i<5;i++){const u=i/4,w=lp(56,15,u),q=lp(48*g+12,11*g+3,Math.pow(u,.8)),yy=lp(58+h*.42,y,u),L=[];for(let j=0;j<16;j++){const a=j/16*TA,z=1+.07*Math.sin(j*5.1+i*2);L.push([Math.cos(a)*w*z,yy+Math.sin(a)*q*z])}poly(c,L,T('ombre',.03+.045*i*k+.02*Math.sin(t*9+i)));c.save();c.beginPath();L.forEach((p,j)=>j?c.lineTo(...p):c.moveTo(...p));c.clip();c.fillStyle=T('lum',.12+.13*i,.5*k);c.fillRect(-60,yy+q*.45,120,q);c.restore()}
    c.globalCompositeOperation='screen';lueur(c,0,y,54*g+14,.7*k,'176,104,255');c.globalCompositeOperation='source-over';
    /* langue : elle vient vers nous */const L=[[-9,y+8],[-17,yM+4],[-10,yM+22+3*Math.sin(t*7)],[0,yM+17],[10,yM+22+3*Math.sin(t*7+1)],[17,yM+4],[9,y+8]];poly(c,L,T('ombre',.16));poly(c,[[-6,y+10],[-12,yM+4],[0,yM+14],[0,y+10]],T('ombre',.34));for(let i=0;i<5;i++)langue(c,(i-2)*6*g,y+9*g+3,9+4*g,(20+16*H2(i,7)+7*Math.sin(t*13+i*2))*g,Math.sin(t*9+i)*5,t*8+i,.95*k);c.restore()}
  /* la peau tendue entre les mâchoires */if(g>.1)for(const s of [-1,1]){poly(c,[[s*44,46],[s*60,48],[s*(55-6*g),lp(50,yM,.5)],[s*58,yM-2],[s*47,yM-8],[s*(44-5*g),lp(54,yM,.5)]],T('ombre',s<0?.22:.13));for(let i=0;i<3;i++)K6.ligne(c,[[s*(48+4*i),50],[s*(45-5*g+3.4*i),lp(52,yM,.5)],[s*(49+3.4*i),yM-8]],T('ombre',.42,.7),1.6)}
  pose(c,Q.crocsH,0,56);pose(c,Q.mach,0,yM,0,1,lp(.8,1,g));pose(c,Q.crocsB,0,yM+16,0,1,lp(.55,1,cl(g*2)));
  /* l'œil : une lame de lumière sous l'arcade, la pupille en fente */if(oe>.02)for(const s of [-1,1]){poly(c,[[s*14,8],[s*24,-4],[s*46,-20],[s*50,-10],[s*38,6],[s*22,13]],T('obs',.01));poly(c,[[s*18,6],[s*27,-4],[s*45,-16],[s*46,-9],[s*36,3],[s*24,9]],T('lum',.5));poly(c,[[s*22,4],[s*29,-3],[s*43,-13],[s*42,-7],[s*34,2]],T('lum',.9));c.save();c.translate(s*33,-3);c.rotate(s*.25);c.fillStyle='#07030e';c.beginPath();c.ellipse(0,0,2,7.5,0,0,TA);c.fill();c.restore()}
  pose(c,Q.mufle);pose(c,Q.arcade);if(oe>.02){c.save();c.globalCompositeOperation='screen';for(const s of [-1,1])lueur(c,s*33,-4,40,.75*oe,'190,120,255');c.restore()}}
/* ---- le corps ---- */
const poitrail=()=>cale(250,280,125,130,c=>{NO.plaques(c,[[-64,-88],[-26,-106],[26,-106],[64,-88],[88,-38],[84,20],[60,74],[24,112],[-24,112],[-60,74],[-84,20],[-88,-38]],[-92,-110,184,226],26,.7,(x,y)=>.5-.0024*(y+90)-.0000032*Math.abs(x*x*x)-.0014*x,37,{luit:1});
  /* bréchet : lames larges, posées comme des tuiles, le bord du bas dans l'ombre */for(let i=6;i>=0;i--){const y=-78+i*28,w=38-3.6*i;eclat(c,[[-w,y-10],[0,y-18],[w,y-10],[w*.82,y+14],[0,y+30],[-w*.82,y+14]],[-3,y+1],.6-.066*i,{ar:1.5})}
  c.save();c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(0,-110,0,115);g.addColorStop(0,'rgba(150,120,230,.1)');g.addColorStop(.4,'rgba(6,4,14,0)');g.addColorStop(1,'rgba(6,4,14,.62)');c.fillStyle=g;c.fillRect(-125,-130,250,280);c.restore()},2.5);
const epaule=()=>cale(150,150,70,70,c=>NO.plaques(c,[[-46,-34],[-10,-58],[36,-44],[56,-4],[44,40],[4,56],[-38,38],[-54,2]],[-58,-62,118,122],23,1.2,(x,y)=>.54-.0036*(y+50)-.0016*x,71),2.5);
/* avant-bras couché (+x), de l'épaule au coude puis du coude au poignet */
const bras=()=>cale(130,80,25,40,c=>NO.plaques(c,[[-14,-24],[26,-28],[78,-16],[92,0],[78,17],[24,26],[-14,22]],[-18,-32,114,62],18,.2,(x,y)=>.36-.0056*y-.001*x,83),2.5);
/* la serre ouverte, paume vers nous : quatre doigts et le pouce, chacun fini par une griffe */
const serre=()=>cale(200,190,100,60,c=>{const D=[[-1.05,44,10],[-.42,58,11.5],[.12,60,12],[.66,50,11]];NO.corne(c,-24,2,2.75,58,9,-.004,.6);for(const [a,l,w] of D){const A=Math.PI/2-a*.95,ca=Math.cos(A),sa=Math.sin(A),p=(k,d)=>[ca*k-sa*d,14+sa*k+ca*d];NO.corne(c,...p(l*.82,0),A+.06,l*1.05,w*.8,a*.004,.62);eclat(c,[p(l*.5,-w),p(l*.94,-w*.8),p(l*1.02,w*.3),p(l*.9,w),p(l*.48,w*.9)],p(l*.72,-w*.2),.42,{ar:1.4});eclat(c,[p(8,-w),p(l*.52,-w*1.08),p(l*.62,w*.2),p(l*.5,w),p(8,w)],p(l*.3,-w*.2),.32,{ar:1.3})}
  eclat(c,[[-30,-14],[-8,-26],[24,-20],[34,6],[20,28],[-12,32],[-32,14]],[-4,-2],.36,{ar:1.5});eclat(c,[[-16,-6],[4,-12],[18,2],[8,18],[-12,16]],[0,2],.2,{ar:1.1})},2.5);
/* seule : la tête sans le corps (menu) */
function init(seule){if(!Q.crane)Object.assign(Q,{crane:crane(),arcade:arcade(),mufle:mufle(),crocsH:crocsH(),crocsB:crocsB(),mach:machoire()});if(seule||Q.poit)return;VOL6.init();DN.init();Object.assign(Q,{poit:poitrail(),ep:epaule(),bras:bras(),serre:serre()})}
/* l'aile bat de l'épaule : le bras part, la main suit un temps après */
const aileF=(c,m,P,t)=>{const a=P.a||0,b=P.a2==null?a:P.a2;NO.aile(c,[40*m,-58],{t:t+(m>0?.3:0),a:lp(-1.02,.06,(a+1)/2),mir:m,k:1.12,ou:1,dech:.3,vn:1,tp:lp(.34,-.3,(b+1)/2),pli:lp(.12,-.1,(b+1)/2),B:[58*m,46]});c.save();c.translate(44*m,-54);c.scale(m*.95,.95);c.rotate(lp(-.75,.1,(a+1)/2));pose(c,DN.Q.racine);c.restore()};
/* où sont l'épaule, le coude, la serre. Serre levée : le coude passe d'un côté à l'autre par le bras tendu vers nous, et la paume tourne avec lui, sans jamais basculer d'un coup */
const geoP=(m,P,main)=>{const E=[70*m,-8],s=P.s||0,H=main||[(60+34*s)*m,78+20*s-8*Math.abs(P.a||0)],l=92,dx=H[0]-E[0],dy=H[1]-E[1],lm=Math.max(l,Math.hypot(dx,dy)/2+1),A=coude(E,H,lm,lm,-m),an=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0]);
  if(!main)return{E,H,C:A,a1:an(E,A),a2:an(A,H),ah:-m*.2*(1-s),k1:lm/l,k2:lm/l*1.02,s};
  const B=coude(E,H,lm,lm,m),w=S(-dy,-l*.75,l*.75),C=[lp(A[0],B[0],w),lp(A[1],B[1],w)],h0=an(A,H)-Math.PI/2,h1=an(B,H)-Math.PI/2,tr=((h1-h0)*-m%TAU+TAU)%TAU;return{E,H,C,a1:an(E,C),a2:an(C,H),ah:h0-m*tr*w,k1:Math.max(.5,Math.hypot(C[0]-E[0],C[1]-E[1])/l),k2:Math.max(.5,Math.hypot(H[0]-C[0],H[1]-C[1])/l)*1.02,s}};
const patteF=(c,m,P,k,main)=>{const G=geoP(m,P,main),{E,H,C,s}=G;
  c.save();c.translate(...E);c.rotate(G.a1);c.scale(G.k1,1);pose(c,Q.bras);c.restore();pose(c,Q.ep,E[0],E[1],0,m,1);c.save();c.translate(...C);c.rotate(G.a2);c.scale(G.k2,lp(.9,1.15,s));pose(c,Q.bras);c.restore();c.save();c.translate(...H);c.rotate(G.ah);c.scale(m*k,k*lp(.62,1,s));pose(c,Q.serre);c.restore()};
/* la main tendue, de l'écran au repère du corps ; et les quatre pointes de griffe, du corps à l'écran : les traînées partent de là */
const mainF=P=>{if(!(P.m&&P.m[2]>0))return null;const k=.92*P.e,b=-9*(P.a||0),X=(P.m[0]-P.x)/k,Y=(P.m[1]-P.y)/k,ca=Math.cos(-(P.ro||0)),sa=Math.sin(-(P.ro||0)),z=[X*ca-Y*sa,X*sa+Y*ca-b],r=[-(60+34*(P.s||0)),78+20*(P.s||0)];return[lp(r[0],z[0],P.m[2]),lp(r[1],z[1],P.m[2])]};
const pointes=P=>{const main=mainF(P);if(!main)return null;const G=geoP(-1,P,main),k=.92*P.e,b=-9*(P.a||0),q=.86*lp(1,1.25,P.pr||0)*lp(1,1.3,P.m[2]),co=Math.cos(G.ah),si=Math.sin(G.ah),cr=Math.cos(P.ro||0),sr=Math.sin(P.ro||0);return[[-1.05,44],[-.42,58],[.12,60],[.66,50]].map(([a,l])=>{const A=Math.PI/2-a*.95,x=-Math.cos(A)*l*1.8*q,y=(14+Math.sin(A)*l*1.8)*q*lp(.62,1,G.s),X=G.H[0]+x*co-y*si,Y=G.H[1]+x*si+y*co+b;return[P.x+k*(X*cr-Y*sr),P.y+k*(X*sr+Y*cr)]})};
function peint(c,P,t){init();const pr=P.pr||0,a=P.a||0,b=-9*a,K=1+.5*pr,hx=(P.hx||0),hy=26+(P.hy||0)+30*pr+Math.sin(t*2.1)*3,k=.92*P.e,
    main=mainF(P);
  c.save();c.translate(P.x,P.y);c.scale(k,k);c.rotate(P.ro||0);
  /* la queue, loin derrière : elle fouette au-dessus de la croupe */{const q=Math.sin(t*2.4),r=Math.sin(t*2.4-1.1);NO.echine(c,[[0,30+b],[46+20*q,70+b],[120+26*q,10+30*r],[168+36*r,-34+46*q]],12,26,3,{v:.14,cr:-1})}
  c.translate(0,b);
  /* cuisses repliées sous lui */for(const m of [-1,1]){c.save();c.translate(52*m,62);c.scale(m*.8,.8);c.rotate(1.2);pose(c,DN.Q.cuisse);c.restore();c.save();c.translate(74*m,92);c.scale(m*.62,.62);pose(c,Q.serre,0,0,.3);c.restore()}
  aileF(c,-1,P,t);aileF(c,1,P,t);
  /* le cavalier, penché derrière le cou, sa cape ouverte par la vitesse */const V=VOL6.Q;c.save();c.translate(0,-66);c.rotate((P.ro||0)*-.35);c.save();c.translate(0,-70);c.scale(1.22+.12*Math.sin(t*5),.92+.05*Math.sin(t*6.3));c.translate(0,70);pose(c,V.cape);c.restore();c.scale(.94,.94);pose(c,V.buste);c.restore();
  pose(c,Q.poit,0,0,0,1.04);
  patteF(c,1,P,.86*lp(1,1.25,pr));if(!main)patteF(c,-1,P,.86*lp(1,1.25,pr));
  if(main)patteF(c,-1,P,.86*lp(1,1.25,pr)*lp(1,1.3,P.m[2]),main);
  /* le cou : des anneaux qui montent du poitrail, passent par-dessus et descendent vers la tête ; chacun plus proche, donc plus grand */const N=7;for(let i=0;i<N;i++){const u=i/(N-1),z=lp(.8,K*.96,u),x=hx*u*u,y=lp(-74,hy-30*K,u)-44*Math.sin(Math.PI*u)*(1-.25*pr),w=lp(50,44,u)*z,h=30*z;cd(c,x+w*.82,y+4,-.42,34*z,8*z,.004,.26);NO.corne(c,x,y-h*.55,-Math.PI/2,(i%2?34:46)*z,9*z,0,.38);eclat(c,[[x-w,y+h*.2],[x-w*.7,y-h*.62],[x,y-h*.86],[x+w*.7,y-h*.62],[x+w,y+h*.2],[x+w*.62,y+h*.8],[x,y+h],[x-w*.62,y+h*.8]],[x-w*.12,y-h*.12],lp(.2,.36,u)+(i%2)*.05,{ar:1.4})}
  /* la chaîne : elle part des mains de Vharos et prend le cou */for(const s of [-1,1])K6.chaine(c,[[s*27,-122],[s*46,-110],[s*52,-92],[lp(s*46,hx+s*40,.2),lp(-84,hy-60,.2)]],6,8,.5);
  c.save();c.translate(hx,hy);c.rotate(-(P.ro||0)*.6);c.scale(K,K);tete(c,P.g==null?.2:P.g,t,P.oe==null?1:P.oe);c.restore();
  c.restore();return{gueule:[P.x+k*hx,P.y+k*(hy+b+90*K)],k}}
/* voile de distance, feu de la gueule sur le poitrail, contre-jour de la brèche */
let tF=null;function draw(c,P,t){if(P.e<=0)return;const n=toile(tF,c);tF=n.canvas;const G=peint(n,P,t),v=cl(P.v==null?1-P.e*1.5:P.v);n.globalCompositeOperation='source-atop';if(v>0){n.fillStyle=`rgba(20,9,46,${.86*v})`;n.fillRect(-400,-400,1800,1400)}
  if(P.g>.2&&P.e>.12){const r=250*G.k*P.g,g=n.createRadialGradient(G.gueule[0],G.gueule[1],4,G.gueule[0],G.gueule[1],r);g.addColorStop(0,`rgba(190,120,255,${.2*P.g})`);g.addColorStop(1,'rgba(120,60,230,0)');n.fillStyle=g;n.fillRect(-400,-400,1800,1400)}
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=P.al==null?1:P.al;c.drawImage(tF,0,0);c.restore();return G}
return{draw,init,tete,pointes}})();
