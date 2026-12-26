/* ================= G3 : le Cerf pendant ses combos =================
   Vrai corps du Chapitre III (BN.drawStag). Une bête : elle rassemble son poids en arrière, puis tout part d'un coup.
   Champs : ceux de c3 (geants.js), et dX, dY le géant avancé, soulevé ; ar il arme (les yeux s'allument) ; gal, gp sa foulée ; ouv son poitrail ouvert, ete la lueur éteinte ; hn, hf ses postérieurs avancés. */
const G3=(()=>{const base={combo:1,x:0,pitch:0,neck:0,head:0,drop:0,jaw:0,eyes:.55,vein:.1,fnx:0,fny:0,ffx:0,ffy:0,hn:0,hf:0,dX:0,dY:0,ar:0,emb:0,gal:0,gp:0,ouv:0,ete:0};
const F0={fn:[-122,0],ff:[-80,-9],hn:[118,0],hf:[154,-9]};
function dessine(g,P,t){const {B3,BN}=BOSS.ch3,o=sm(P.ouv),ga=P.gal>.02?BN.foulee(P.gp,40,1,false):null,F={fn:[F0.fn[0]+P.fnx,F0.fn[1]+P.fny],ff:[F0.ff[0]+P.ffx,F0.ff[1]+P.ffy],hn:[F0.hn[0]+P.hn,F0.hn[1]],hf:[F0.hf[0]+P.hf,F0.hf[1]]};if(ga)for(const k in F)F[k]=[lp(F[k][0],ga[k][0],P.gal),lp(F[k][1],ga[k][1],P.gal)];
 const S=B3.stagPose({x:P.x+10,y:0,t,pitch:P.pitch,neck:P.neck+.012*Math.sin(t*1.1),head:P.head,drop:P.drop,jaw:P.jaw,eyes:P.eyes,vein:Math.max(P.vein,o*(1-P.ete)),open:o,lanternGone:true,feet:F,gal:P.gal,gp:P.gp}),m0=g.getTransform().invertSelf(),pt=(m,x,y)=>{const z=m0.multiply(m);return[z.a*x+z.c*y+z.e,z.b*x+z.d*y+z.f]};let q=null,C=null,M=null,R=null;
 S.trou=(c,p)=>{C=pt(c.getTransform(),p[0],p[1])};
 S.regard=(m,ea)=>{q=pt(m,-42,9);M=pt(m,-92,34);R=pt(m,30,-120);BN.oeil(g,-37,15,1,ea,false,0);g.globalAlpha=1;BN.oeil(g,-50,-1,.55,ea*.85,false,0);g.globalAlpha=1};BN.drawStag(g,S);
 q=q||[-190,-330];C=C||[-60,-190];const det=[[q[0],q[1],17,'180,220,90',.36+.6*P.ar,1]];if(o>.02)det.push([C[0],C[1],52*o,'206,238,120',o*(1-.85*P.ete),1]);return{det,pointe:[-250,-20],coeur:[-150,-290],tete:q,bouche:M||q,ramure:R||q,foyer:C}}
/* il se cabre : l'arrière planté, le poitrail offert */
const cabre={x:22,pitch:.32,neck:.22,head:.2,fnx:-42,fny:-168,ffx:-44,ffy:-138,hn:6,hf:4};
const ouvre=op=>[[op-.5,{...base,ar:.5,pitch:-.08,drop:14,neck:-.2}],[op-.14,{...cabre,pitch:.26,fny:-140,ffy:-112,ouv:.3,jaw:.5,eyes:1},'vif'],[op,{...cabre,ouv:1,jaw:.6,vein:1}],[op+.35,{fnx:-50,fny:-156,ffx:-36,ffy:-148}],[op+.7,{fnx:-40,fny:-170,ffx:-46,ffy:-136}],[op+2,{fnx:-46,fny:-162,ffx:-40,ffy:-142}]];
const perce=pt=>[[pt+.06,{...base,...cabre,ouv:1,jaw:.6,eyes:1,vein:1}],[pt+.17,{pitch:.42,neck:.42,head:.36,jaw:1,ete:1,vein:.2,fny:-186,ffy:-150},'out'],/* il retombe, les antérieurs plient */[pt+.62,{x:0,pitch:-.09,neck:-.55,head:-.3,drop:34,fnx:-30,fny:0,ffx:-26,ffy:0,jaw:.4,eyes:.4},'in'],[pt+1,{drop:26,neck:-.62,eyes:.3}],[pt+4,{drop:28,neck:-.66,eyes:.25}]];
const ferme=t=>[[t,{ouv:.4}],[t+.35,{...base,drop:16,neck:-.2},'in'],[t+.8,{...base}]];
/* sa chute : la faux a tranché sa ramure, qui tombe devant lui ; le corps se défait depuis le poitrail percé, feuille après feuille, et ce qu'il gardait de lumière s'envole en lucioles */
const chute=(c,O,u,h,o)=>{const D=CHU.D,I=o.I,T=I.tete,R=I.ramure,F=I.foyer,n=Math.hypot(R[0]-T[0],R[1]-T[1])||1,a=(R[0]-T[0])/n,b=(R[1]-T[1])/n,M=[lp(T[0],R[0],.4),lp(T[1],R[1],.4)],p=(x,y)=>[M[0]+a*y-b*x,M[1]+b*y+a*x],W=CHU.coupure(-120,0,150,0,10,5,41).map(q=>p(q[0],q[1])),haut=W.concat([p(330,420),p(-330,420)]);
 /* le corps, sans sa ramure */c.save();c.beginPath();c.rect(-2000,-2000,4000,4000);haut.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip('evenodd');const part=(x,y)=>.1+Math.hypot(x-F[0],y-F[1])/520;CHU.ronge(c,O,u,part,'#cfe88a');c.restore();
 /* la ramure : elle bascule, touche les dalles, puis part en feuilles à son tour */const v=w(u,.06,.6),y=(-R[1]-40)*v*v,an=-.9*v*v-.1*Math.sin(Math.PI*w(u,.6,.85)),fo=sm(w(u,.72,1.2));CHU.bout(c,O,haut,[-60*v,y,an,R[0],R[1]],1-fo);if(u<.45){c.save();c.translate(-60*v,y);CHU.fente(c,W,1-w(u,.08,.4));c.restore()}
 const P=CHU.points(O,170,o.cle);P.forEach((q,i)=>{const t0=part(q[0],q[1])+.06*HZ(i,42),z=u-t0;if(z<=0)return;const vi=.75+.5*HZ(i,43),g=z/vi;if(g>=1)return;if(i%4===0){/* une luciole : elle hésite, puis monte */A3.firefly(c,q[0]+26*Math.sin(z*5+i),q[1]-150*z*z-30*z,1-g,0,2.2);return}
  const x=q[0]-150*z*(.4+HZ(i,44))+22*Math.sin(z*7+i),Y=Math.min(-3,q[1]-70*z*HZ(i,45)+260*z*z);c.save();c.globalAlpha*=1-g*g*g;A3.leaf(c,x,Y,(15+9*HZ(i,46)),z*6+i,(i%3?A3.LEAFV:A3.LEAF)[i%A3.LEAFV.length],0);c.restore()});
 if(fo>0)for(let i=0;i<34;i++){const z=u-.74-.3*HZ(i,47);if(z<=0||z>.95)continue;c.save();c.globalAlpha*=1-z/.95;A3.leaf(c,R[0]-60+300*(HZ(i,48)-.5)-60*z,-14-90*HZ(i,49)-60*z+120*z*z,17,z*6+i,A3.LEAF[i%A3.LEAF.length],0);c.restore()}
 return u>=D};
return{dessine,chute,base,cabre,ouvre,perce,ferme,ton:'feuilles',encaisse:t=>[[t+.09,{neck:.34,head:.4,pitch:.12,x:12,jaw:.7,vein:.8,dX:16},'out'],[t+.45,{neck:-.1,head:-.08,pitch:-.03,drop:8,jaw:.1,dX:11}]],point:q=>ecr(q,q.R.I.foyer),
 /* la lueur de sève derrière l'écorce éclatée */ouvert(c,s,q){const P=GS.P,k=sm(w(P.ouv,.3,1))*(1-P.ete);if(k<=.02)return;const p=ecr(q,q.R.I.foyer),b=.5+.5*Math.sin(s*5);c.save();c.globalCompositeOperation='screen';LB.da.glow(c,p[0],p[1],110,'190,232,110',(.12+.14*b)*k);LB.da.glow(c,p[0],p[1],30+7*b,'250,255,214',(.35+.35*b)*k);c.restore()}}})();
GS.chute=G3.chute;
