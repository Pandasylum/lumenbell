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
return{dessine,base,cabre,ouvre,perce,ferme,ton:'feuilles',encaisse:t=>[[t+.09,{neck:.34,head:.4,pitch:.12,x:12,jaw:.7,vein:.8,dX:16},'out'],[t+.45,{neck:-.1,head:-.08,pitch:-.03,drop:8,jaw:.1,dX:11}]],point:q=>ecr(q,q.R.I.foyer),
 /* la lueur de sève derrière l'écorce éclatée */ouvert(c,s,q){const P=GS.P,k=sm(w(P.ouv,.3,1))*(1-P.ete);if(k<=.02)return;const p=ecr(q,q.R.I.foyer),b=.5+.5*Math.sin(s*5);c.save();c.globalCompositeOperation='screen';LB.da.glow(c,p[0],p[1],110,'190,232,110',(.12+.14*b)*k);LB.da.glow(c,p[0],p[1],30+7*b,'250,255,214',(.35+.35*b)*k);c.restore()}}})();
