/* ================= Le poids du boss, l'assurance du Veilleur =================
   (Kevin, 25 déc., 13 h 57 : « Vharos, c'est l'avant-dernier boss, on doit sentir de la puissance du côté du boss et que l'on s'améliore vraiment »)
   Rien ici ne change un geste, un temps ou une composition : seulement ce que le coup déplace.
   1. le boss : du Doyen au Monstre, chaque coup bloqué repousse un peu plus le Veilleur, couche l'air autour de lui, chasse la poussière au ras de la dalle, fait sauter les gravats et tomber la poussière des murs ;
   2. le Veilleur : de phase en phase, ce qu'il renvoie est plus large et porte plus loin.
   Tout s'éteint avant le geste suivant ; aucun repère ne reste sur lui. */
const PU6=(()=>{
/* poids : force des coups du boss ; main : ampleur du Veilleur. Le corps en scène le dit (mêmes champs que CORPS) */
const NIV={doyen:{poids:.55,main:1},roi:{poids:.8,main:1.14},dragon:{poids:1.05,main:1.28},monstre:{poids:1.25,main:1.42}};
const REC={a:9,max:17,part:.09,b:.3,fin:.72},DUR=.95;
const qui=p=>{const b=p.base;return!b?NIV.doyen:'ca'in b?NIV.doyen:'rb'in b?NIV.roi:'ha'in b||'h2x'in b?NIV.dragon:NIV.monstre};
const poids=(p,b)=>qui(p).poids*Math.pow(b.f||1,.7);
/* il glisse sous le coup, puis reprend son terrain : le retour est plus sûr de phase en phase */
const recul=(p,t)=>{let g=0;const m=qui(p).main;for(const b of p.beats||[])if(b.k==='tap'&&!b.muet){const u=t-b.t;if(u>0&&u<REC.fin)g=Math.max(g,Math.min(REC.max,REC.a*poids(p,b))*ez(S01(u,0,REC.part))*(1-S(u,REC.b,REC.fin-.12*(m-1))))}return-g};
const plie=(p,t)=>{let r=0;for(const b of p.beats||[])if(b.k==='tap'&&!b.muet){const u=t-b.t;if(u>0&&u<.5)r=Math.max(r,.075*poids(p,b)*ez(S01(u,0,.07))*(1-S(u,.16,.5)))}return-r};
/* d'où tombe la poussière des murs, par lieu : [x, y, largeur] */
const MURS={1:[[690,96,250],[462,150,50],[852,150,50]],2:[[330,372,90],[590,372,120],[840,372,120]],3:[[110,262,110],[1010,170,70]]};
const chute=(c,t,p,b,d,w)=>{const L=MURS[LIEU6]||[],g0=c.globalAlpha,s=b.t*10|0;L.forEach(([x,y,l],j)=>{const n=Math.round(11*w);for(let i=0;i<n;i++){const z=H2(i+j*9,s),e=d-.06-.3*H2(i+j*9,s+1);if(e<=0||e>1.1)continue;const X=x+(z-.5)*l,Y=y+190*e*e+14*e,q=1-e/1.1;/* un voile fin qui s'étire en tombant */c.globalAlpha=g0*.42*q;filet(c,v=>[X+1.5*Math.sin(v*3+i),Y-(1-v)*(10+90*e*(.5+z))],0,1,[[1.2+1.5*z,T('poudre',.5),.8]],1);if(i%3===0&&w>.7){c.globalAlpha=g0*Math.min(1,q*2);morceau(c,X+5,Math.min(HYm-8,y+420*e*e),0,[4*w,3,3],[e*9+i,e*6,i],'pierre',.36,s+i)}}});c.globalAlpha=g0};
/* les gravats sautent de la dalle, d'autant plus tard qu'ils sont loin du choc */
const saute=(c,t,b,d,w,av)=>{const g0=c.globalAlpha,s=b.t*10|0,n=Math.round(20*w);for(let i=0;i<n;i++){const X=HX-150+780*H2(i,s+2),yy=H2(i,s+3),Y=lp(HYm-16,HYm+44,yy);if((Y>HYm+8)!==av)continue;const e=d-Math.abs(X-GARDE[0])/2600,D=.26+.16*H2(i,s+4);if(e<=0||e>D+.35)continue;const u=Math.min(1,e/D),h=(12+30*H2(i,s+5))*w*4*u*(1-u),z=(1.8+3*H2(i,s+6))*(.7+.6*yy);c.globalAlpha=g0*(1-S01(e,D+.05,.3))*S01(e,0,.03);morceau(c,X-14*u,Y-h,0,[z,z*.7,z*.65],[u*5+i,u*4+i*2,i],'pierre',.34,s+i)}c.globalAlpha=g0};
return{qui,recul,plie,
 /* derrière le Veilleur, puis devant lui */
 coup(c,t,p,av){for(const b of p.beats||[]){if(b.k!=='tap'||b.muet)continue;const d=t-b.t;if(d<=0||d>1.4)continue;const w=poids(p,b),s=(b.t*10|0)+5,G=b.p||GARDE;saute(c,t,b,d,w,av);
   if(av){CD.bouffee(c,HX+30,HYm+30,d,150*w,30*w,s+7,{vx:-90*w,dur:DUR,g:1});continue}
   chute(c,t,p,b,d,w);/* la nappe chassée derrière lui, et celle qui revient vers le boss */CD.bouffee(c,HX-70,HYm-2,d,150*w,40*w,s,{vx:-150*w,dur:DUR,g:1});CD.bouffee(c,G[0]+60,HYm-4,d,120*w,26*w,s+3,{vx:70*w,dur:DUR,g:1});}},
 /* l'air que le coup déplace : il se couche sur la garde et passe au-dessus et au ras du sol, jamais sur son visage */
 air(c,t,p){for(const b of p.beats||[]){if(b.k!=='tap'||b.muet)continue;const d=t-b.t,w=poids(p,b);if(d<=0||d>.42||w<.7)continue;debord(c,t,b.p||GARDE,.62*Math.min(1,w*.8)*S01(d,0,.04)*(1-S(d,.12,.42)),.6+.35*w)}},
 /* il repousse : une lame de lumière part de la garde et ouvre l'air devant lui */
 renvoi(c,t,p){const m=qui(p).main;for(const b of p.beats||[]){if(b.k!=='tap'||b.muet)continue;const d=t-b.t-.1;if(d<=0||d>.34)continue;const G=b.p||GARDE,u=d/.34,e=1-(1-u)*(1-u),f=1-u,x=G[0]-26+(26+74*(m-.6))*e,R=(40+44*e)*m;c.save();c.globalCompositeOperation='screen';lueur(c,x+20,G[1],R*1.5,.34*f,'255,190,100');for(const [k,w,a,C] of [[1,13,.5,'255,176,84'],[.97,7,.8,'255,216,146'],[.94,3,1,'255,248,226']]){c.globalAlpha=1;LB.fx.virgule(c,x-R*.5,G[1],R*.62*k,R*k,-1.15,1.15,w*m*f,`rgba(${C},${a*f})`)}c.restore()}},
 /* la lanterne répond quand il contre ou relâche : le sol autour de lui s'éclaire, plus loin à chaque phase */
 flambe(c,t,p,X){const m=qui(p).main,K=p.contre;let q=0;for(const b of p.beats||[])if(b.k==='tenir')q=Math.max(q,.8*S01(t,b.t,.06)*(1-S(t,b.t+.1,b.t+.7)));if(K&&!K.scene)q=Math.max(q,S01(t,K.t-.05,.15)*(1-S(t,K.hit+.1,K.hit+.8)));if(q<.03)return;c.save();c.globalCompositeOperation='screen';lueur(c,X.L[0],X.L[1],96*m,.5*q,'255,190,100');c.translate(HX+10,HYm);c.scale(1,.2);lueur(c,0,0,250*m,.6*q,'255,180,92');c.restore()},
 /* le tenir réussi : le dôme se rouvre en chassant la poussière tout autour */
 tenu(c,t,p){const m=qui(p).main;for(const b of p.beats||[])if(b.k==='tenir'){const d=t-b.t;if(d<=0||d>1)continue;CD.bouffee(c,HX-64,HYm+10,d,80*m,30*m,(b.t*10|0)+11,{vx:-90*m,dur:.9});CD.bouffee(c,HX+84,HYm+12,d,80*m,30*m,(b.t*10|0)+13,{vx:90*m,dur:.9})}}}
})();
/* l'éclat d'un choc : une lumière qui s'ouvre du côté d'où vient le coup, fondue à son bout, jamais une fleur découpée. an : sens (null : tout autour) */
const impact6=(c,x,y,d,k,seed,an)=>{const D=.36;if(d<0||d>D)return;const e=ez(cl(d/.1)),f=1-d/D,n=an==null?13:11,v=rgb6();c.save();c.globalCompositeOperation='screen';lueur(c,x,y,(58+66*e)*k,.72*f,v);c.globalCompositeOperation='source-over';
 for(let i=0;i<n;i++){const a=(an==null?i/n*TAU:an+((i+.5)/n-.5)*PI*1.6)+(H2(i,seed+31)-.5)*.42,s=an==null?.8:.3+.7*Math.pow(.5+.5*Math.cos(a-an),1.3),L=(40+82*Math.pow(H2(i,seed+32),1.5))*s*k*(.35+.65*e),r0=(3+46*(d/D))*k*s,P=[x+Math.cos(a)*r0,y+Math.sin(a)*r0],h=(4+7*H2(i,seed+33))*k*f;rai(c,P,a,L,h,h*.1,.9*f,v);rai(c,P,a,L*.55,h*.5,h*.1,f,'255,250,232')}
 c.globalCompositeOperation='screen';lueur(c,x,y,30*k*(.6+.4*e),f,'255,250,232');c.restore()};
/* la rue de la phase I, qui ne vivait que par sa porte : les bougies tremblent derrière les vitres, chacune à son rythme, des papillons de nuit tournent autour du réverbère. Rien n'est déplacé ; tout s'efface quand le Doyen éteint la rue */
{const f=D6.porte;D6.porte=function(c,t,o){f.apply(this,arguments);const k=1-cl(MU.nuit*4);if(k<=.02)return;c.save();c.globalCompositeOperation='screen';D6.FE.forEach(([x,y,s],i)=>{const b=.5+.28*Math.sin(t*5.3+i*2.1)+.22*Math.sin(t*11.7+i*4.3)*Math.sin(t*1.9+i);LB.da.glow(c,x+2*Math.sin(t*3+i),y,40*(s||1),'255,176,92',.3*b*k)});c.restore();
  const [X,Y]=D6.LA;for(let i=0;i<4;i++){const a=t*(1.9+.5*i)+i*1.7,x=X+Math.cos(a)*(15+6*i)+5*Math.sin(t*3.1+i),y=Y-2+Math.sin(a*1.3+i)*(11+3*i),z=1.5+2.2*Math.abs(Math.sin(t*17+i*2)),d=Math.sin(a)>0?1:.5;c.fillStyle=`rgba(226,204,250,${.8*k*d})`;c.beginPath();c.moveTo(x,y+1);c.lineTo(x-z,y-1.6);c.lineTo(x-z*.4,y+1.4);c.lineTo(x+z*.4,y+1.4);c.lineTo(x+z,y-1.6);c.fill()}}}
