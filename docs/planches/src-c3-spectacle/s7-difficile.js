/* ================= 7. La forêt en Difficile =================
   La forêt du point 6, avec de vrais arbres en plus : un au départ, puis un à chaque rage. Ils viennent sur les côtés et derrière la tour, jamais entre le Veilleur et le boss.
   Le premier (ARBRE_FEU) est celui que la rage 2 des Égarés abat en feu : il est là dès la première seconde, il en reste une souche noire jusqu'à la fin du chapitre. */
/* un arbre : pied, largeur, penche, plan (0 : bois, derrière la tour ; 1 : bord du chemin), graine, étape où il pousse */
const ARBRE_FEU={x:334,y:447,w:25,pen:.05,plan:1,sd:711,et:0,cime:-24};
const D7=[ARBRE_FEU,
 {x:128,y:445,w:24,pen:-.08,plan:1,sd:723,et:1,cime:-30},
 {x:52,y:450,w:33,pen:.1,plan:1,sd:737,et:3,cime:-40},
 {x:196,y:439,w:19,pen:.05,plan:0,sd:741,et:4,cime:-24},
 {x:376,y:438,w:19,pen:-.06,plan:0,sd:759,et:5,cime:-24},
 {x:842,y:438,w:21,pen:-.05,plan:0,sd:763,et:6,cime:-24},
 {x:546,y:438,w:19,pen:.05,plan:0,sd:777,et:7,cime:-24},
 {x:92,y:441,w:20,pen:.12,plan:0,sd:781,et:8,cime:-24}];
/* ses membres, du pied vers les bouts : [retard, points] ; même construction que l'arbre du hibou : fût qui s'évase, nœuds, trois racines, branches qui montent */
const membres7=A=>A.L||(A.L=(()=>{const {x,y,w,pen,sd,cime}=A,h=y-cime,L=[],F=[],cx=u=>x+pen*h*u*.35+Math.sin(u*5+sd)*w*.3;
  for(let i=0;i<=8;i++){const u=i/8;F.push([cx(u),y-h*u,w*(1.02-.3*u+(u<.14?Math.pow(1-u/.14,2)*.8:0))])}L.push([0,F,16,9,1.5]);
  for(let i=0;i<5;i++){const u=.4+.12*i+.05*hz(i,sd),s=(i+sd)%2?1:-1,l=w*(2.6+2.2*hz(i,sd+1))*(1-.25*(u-.4)),X=cx(u),Y=y-h*u;L.push([.25+u*.5,[[X,Y+w*.3,w*.42],[X+s*l*.42,Y-l*.1,w*.29],[X+s*l*.78,Y-l*.4,w*.17],[X+s*l,Y-l*.78,w*.05]],9,2,1]);L.push([.4+u*.5,[[X+s*l*.42,Y-l*.1,w*.18],[X+s*l*.66,Y-l*.06,w*.11],[X+s*l*.88,Y-l*.2,w*.03]],6,0,.8])}
  [[-1,1],[1,.95],[.35,.6]].forEach(([s,k],i)=>{const l=w*1.7*k;L.push([.02,[[x+s*w*.2,y-w*1.5*k,w*.36],[x+s*w*.55,y-w*.45*k,w*.36],[x+s*(w*.5+l*.55),y+2,w*.25],[x+s*(w*.45+l),y+5,w*.06]],8,2,1])});return L})());
const arbre7=(c,A,q,t,F,T,o)=>{if(q<=0)return;const k=A.plan?1:.7;c.save();if(o&&o.clip){c.beginPath();o.clip(c);c.clip()}
  membres7(A).forEach(([r,K,n,v,w],i)=>{const e=lis(fen(q,r*.7,Math.min(1,r*.7+(i?.3:.8))));if(e<=.01)return;const L=crois6(vent6(K,t,i?1.2:.5,A.sd+i),e);if(L)F.bois(c,L,n,T,{seed:A.sd+i,rim:(i?.45:.7)*k,vei:v*k,w})});
  c.restore()};
/* la souche noire : ce qui reste du fût cassé à hauteur d'homme, bord en dents, braise dans les fentes */
const COUP7={y:352,h:95};
const souche7=(c,A,d,t,F,T)=>{const N=T.map((v,i)=>F.mix(v,'#0b0909',i===2?.35:.62)),x=A.x+3,w=A.w*.98;arbre7(c,A,1,t,F,N,{clip:g=>{g.moveTo(x-140,560);g.lineTo(x-140,COUP7.y+40);g.lineTo(x-w*.62,COUP7.y+12);for(let i=0;i<=8;i++)g.lineTo(x-w*.6+w*1.2*i/8,COUP7.y-(i%2?16*hz(i,5)+5:-7*hz(i,6))+8*Math.abs(i/8-.35));g.lineTo(x+w*.62,COUP7.y+16);g.lineTo(x+140,COUP7.y+44);g.lineTo(x+140,560);g.closePath()}});
  const f=d>30?.42:.42+.58*Math.exp(-d*.5);c.save();c.lineCap='round';c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const X=x-w*.38+w*.76*hz(i,7),Y=COUP7.y+14+66*hz(i,8),l=7+15*hz(i,9),a=f*(.55+.45*Math.sin(t*2.1+i*2));for(const [z,co]of[[3.4,'255,92,24'],[1.3,'255,196,96']]){c.strokeStyle='rgba('+co+','+a*(z>2?.45:.85)+')';c.lineWidth=z;c.beginPath();c.moveTo(X,Y);c.lineTo(X+2.5*Math.sin(i*2),Y+l*.5);c.lineTo(X-1,Y+l);c.stroke()}}c.restore();
  halo(c,x,COUP7.y+34,46,'255,110,40',.28*f);for(let i=0;i<5;i++){const q=(t*.22+i/5)%1;c.fillStyle='rgba(120,132,124,'+.13*Math.sin(Math.PI*q)*(d>30?.6:1)+')';c.beginPath();c.ellipse(x+14*Math.sin(t*.5+i*2)*q+10*q,COUP7.y-8-80*q,6+15*q,5+12*q,0,0,TAU_);c.fill()}};
/* q(A) : où en est chaque arbre (0 à 1) ; feu : secondes depuis que le premier s'est abattu, ou null */
const difficile=(q,feu)=>plan=>(c,t)=>DV.pieces(S.ph,(C,F)=>{for(const A of D7){if(A.plan!==plan)continue;const T=plan?C.mid:C.wB;if(A===ARBRE_FEU&&feu!=null){souche7(c,A,feu,t,F,T);continue}const e=q(A);arbre7(c,A,e,t,F,T);
    /* la lanterne éclaire celui qui est au bord du chemin */if(A===ARBRE_FEU){c.save();c.beginPath();membres7(A)[0][1].forEach((p,i,L)=>i?c.lineTo(p[0]-p[2]/2,p[1]):c.moveTo(p[0]-p[2]/2,p[1]));membres7(A)[0][1].slice().reverse().forEach(p=>c.lineTo(p[0]+p[2]/2,p[1]));c.closePath();c.clip();const G=c.createRadialGradient(300,338,8,300,338,125);G.addColorStop(0,'rgba(255,186,96,.5)');G.addColorStop(.5,'rgba(255,176,92,.24)');G.addColorStop(1,'rgba(255,170,90,0)');c.fillStyle=G;c.fillRect(170,200,270,260);c.restore()}}});
/* la scène : chaque phase au départ, puis à chacune de ses rages */
const V7={r1:2.2,apres:5,p2:6.8,r3:7.9,r4:9.9,p3:11.8,r5:12.9,r6:14.8,sort:16.9,fin:20.9},NE7={1:V7.r1,4:V7.r3,5:V7.r4,7:V7.r5,8:V7.r6},DEB7={3:V7.p2,6:V7.p3};
const etat7=v=>({q:A=>NE7[A.et]!=null?vif(fen(v,NE7[A.et],NE7[A.et]+1.7)):v>=(DEB7[A.et]||0)?1:0,feu:v>=V7.p2?99:v>=V7.apres?v-V7.apres:null,ph:v<V7.p2?1:v<V7.p3?2:3});
const g7=v=>v<V7.p2?.35*lis(fen(v,V7.r1,V7.r1+1.6))+(v>=V7.apres?.17:0):v<V7.p3?.8+.2*lis(fen(v,V7.r3,V7.r3+1.6)):1.5+.5*lis(fen(v,V7.r5,V7.r6+1.7));
const CAM7=coupeCam([[0,V7.apres,[[0,1,480,270],[2.2,1.03,470,270],[3.2,1.1,430,275],[5,1.08,440,275]]],[V7.apres,V7.p2,[[5,1.45,390,330],[6.8,1.3,420,315]]],[V7.p2,V7.p3,[[6.8,1.1,480,250],[8.4,1.02,470,268],[11.8,1.05,480,265]]],[V7.p3,V7.sort,[[11.8,1.1,520,250],[13.4,1.02,490,268],[16.9,1,480,270]]],[V7.sort,99,[[16.9,1.03,480,268],[20.9,1,480,270]]]]);
const dur_=avant=>(c,v)=>{const ph=etat7(v).ph,N=[V7.r1,V7.r3,V7.r4,V7.r5,V7.r6];
  const fait=fn=>{FILM=avant?{sansNom:1}:{sansNom:1,cam:()=>CAM7(v),pose:x=>vise(x,CAM7(v),v,2.2*N.reduce((m,n)=>Math.max(m,bmp_(v-n,.3,1.4)),0)),apres:x=>{for(const n of N)poudre6(x,v,n)}};try{fn()}finally{FILM=null}};
  /* à la fin, un vrai sort au milieu de tout ça : le Brame */
  if(v>=V7.sort)fait(()=>vieux3(c,v-V7.sort+T3_.sort-.6));else fait(()=>repos6(ph,v,c));
  for(const t0 of[V7.apres,V7.p2,V7.p3,V7.sort]){const n=v<t0?fen(v,t0-.14,t0):1-fen(v,t0,t0+.2);if(n>0){c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(2,6,10,'+n+')';c.fillRect(0,0,c.canvas.width,c.canvas.height)}}};
