/* ================= MT : marteler, rejoué depuis le début =================
   LB.marteler avance pas à pas (bottes, bras de fer). La planche peut demander n'importe quel instant : on refait les mêmes pas, l'image est toujours la même. */
const MT=(()=>{const M=LB.marteler,PAS=1/60,AV=.35;
const etat=(g,s)=>{const fin=g.casse!=null?g.casse:g.t1,n=Math.max(0,Math.round((Math.min(s,fin+1.4)-g.f+AV)/PAS));let e=g.mt;if(!e||e.n>n)e=g.mt={n:0,V:M.arme({L:[]}),b:{},v:{o:{}},r:0,k:0};
 while(e.n<n){e.n++;const t=g.f-AV+e.n*PAS,V=e.V;V.L=g.tc.filter(q=>q<=t);const gagne=g.casse==null&&t>=g.t1;
  if(gagne){V.k+=(1-V.k)*.25;V.sp=null;V.fr=9}else if(t>=g.f&&t<fin){const L=V.L.length;e.r=t-(L?V.L[L-1]:g.f);M.bras(V,L,L/(g.nb||g.tc.length),e.r)}
  e.k=w(t,g.f-.12,g.f+.04)*(1-w(t,fin,fin+(g.casse!=null?.12:.4)));e.v=M.pose({dx:0,o:{}},t,e.b,V,e.k);V.dx=e.v.dx}
 return e};
/* le Veilleur : posture, recul, bouclier. op : ce que reçoit LB.drawWatcher */
const veille=(c,x,a,s,g,op,apres,arr,pose)=>{const fin=g.casse!=null?g.casse:g.t1;if(s<g.f-.3||s>fin+.9)return;const e=etat(g,s),T0=g.f-.25;
 if(s<fin+(g.casse!=null?.1:.4)){pose('hold');Object.assign(op,e.v.o,{dx:e.v.dx,rot:(-.035+.075*M.bat(g.tc,s))*e.k})}
 if(g.casse!=null&&s>=g.casse)apres.push(()=>{if(s-g.casse<LB.DOME_CRUSH)M.bouclier(c,x+e.v.dx,GY,s,{casse:s-g.casse})});
 else if(s>=T0)arr(()=>{const f=g.casse==null?sm(w(s,g.t1+.12,g.t1+.36)):0;if(f<1){c.save();c.globalAlpha*=1-f;M.bouclier(c,x+e.v.dx,GY,s,{u:s-T0,rep:s<g.f||s>=g.t1&&g.casse==null?null:e.r});c.restore()}})};
return{etat,veille}})();
/* ================= G6 : Nocthrys pendant ses combos =================
   Vrai corps du Chapitre VI (NR). Champs : ceux de NR (dx, alt, ro, hx, hy, ha, g, pattes, ailes a1 a2, queue q, vol) ; dX le géant avancé ; ar son œil s'allume ; ch le feu qui monte de la poitrine à la gueule ;
   ouv son poitrail ouvert, ete la braise éteinte ; qu sa queue seule, qui descend d'en haut (qx, qy le bout, qc sa courbe). */
const G6=(()=>{const base={combo:1,dx:0,alt:0,ro:0,hx:-180,hy:-263,ha:-.12,g:.12,nx:0,ny:0,fx:0,fy:0,kx:0,ky:0,a1:0,a2:0,q:0,vol:0,oe:.6,dX:0,dY:0,ar:0,emb:0,omb:1,ch:0,ouv:0,ete:0,qu:0,qx:-150,qy:-700,qc:0,vi:0};
const bz=(L,u)=>[0,1].map(k=>{const v=1-u;return v*v*v*L[0][k]+3*v*v*u*L[1][k]+3*v*u*u*L[2][k]+u*u*u*L[3][k]});
/* la plaie de son poitrail, faite comme celle de son flanc : la plaque saute, l'épaisseur, les côtes, la braise au fond */
let PO_=null;const plaieP=()=>PO_||(PO_=BOSS.ch6.BL.breche([190,190,95,95],[[-40,-30],[-30,-46],[-12,-42],[2,-52],[18,-40],[34,-34],[36,-12],[46,2],[36,20],[24,38],[8,34],[-6,46],[-20,30],[-28,12],[-42,-4]],{m:[2,0],ep:9,s:17,v:.36,R:78,fibres:3,vc:.26,
 cotes:[[[[-38,-34],[-26,2],[-14,38]],6],[[[-16,-50],[-10,-4],[6,46]],7.5],[[[14,-48],[24,-6],[28,38]],7]],coeur:[2,0,.95],
 fi:[[-38,-8,3.05,22,3.5],[0,-50,-1.7,30,3.5],[42,2,-.2,44,4],[8,40,1.7,24,3.5]],
 ecl:[[[[-52,-26],[-36,-46],[-24,-34],[-38,-16]],[-40,-32],.46],[[[8,-60],[26,-58],[30,-42],[14,-38]],[19,-51],.54],[[[36,-30],[54,-18],[50,0],[38,-10]],[46,-16],.42],[[[14,34],[36,28],[34,48],[16,52]],[25,40],.32]]}));
const FO=[-34,-116];
const poitrail=P=>(c,b)=>{const B=BOSS.ch6.BL,o=P.ouv;if(o<=.02)return;const k=.3+.7*o;c.save();c.translate(FO[0],FO[1]+b);c.rotate(.12);c.scale(k,k);c.globalAlpha*=Math.min(1,o*4);B.ouverte(c,plaieP(),P.t_);if(P.ete>0){/* percé : la braise est morte, il reste le creux */const G=c.createRadialGradient(0,0,4,0,0,46);G.addColorStop(0,`rgba(9,5,18,${.94*P.ete})`);G.addColorStop(.75,`rgba(9,5,18,${.8*P.ete})`);G.addColorStop(1,'rgba(9,5,18,0)');c.fillStyle=G;c.beginPath();c.ellipse(0,0,46,46,0,0,7);c.fill()}c.restore()};
const fo0=(P,t)=>{const N=BOSS.ch6.NR,q=N.geo({...N.REP,...P,x:650+P.dx},t).W(...FO);return[q[0]-690,q[1]-452]};
function dessine(g,P,t){const B=BOSS.ch6,N=B.NR,vi=P.vi*Math.sin(t*92);if(P.tu)t-=P.tu;const fy=P.fy||0,fr=P.fr||0,FC=Math.cos(fr),FS=Math.sin(fr);let PF=null;if(fr||fy){PF=fo0(P,t);g.translate(PF[0],PF[1]+fy);g.rotate(fr);g.translate(-PF[0],-PF[1])}g.translate(-690,-452);const p={...N.REP,...P,x:650+P.dx,hx:P.hx+2*vi,ha:P.ha+.02*vi};p.t_=t;p.poi=poitrail(p);p.ec=P.alt>300?1:null;
 const loin=P.alt>880,G=loin?N.geo(p,t):N.draw(g,p,t,{sansL:true}),L=Array.isArray(G.L)?G.L:null,S=q=>{const x=q[0]-690,y=q[1]-452;return PF?[PF[0]+(x-PF[0])*FC-(y-PF[1])*FS,PF[1]+fy+(x-PF[0])*FS+(y-PF[1])*FC]:[x,y]},rv='170,110,255',oe=S(G.oeil),gu=S(G.gueule),fo=S(G.W(...FO)),det=[[oe[0],oe[1],26,rv,loin?0:.34+.66*P.ar,1]];
 /* la charge : le feu monte de la poitrine à la gueule, entre les plaques, comme au Chapitre VI */
 if(P.ch>.02&&L){const v=P.ch;g.save();g.globalCompositeOperation='screen';for(let i=0;i<8;i++){const s=i/8;if(s>v)break;const q=bz(L,s);J6.lueur(g,q[0],q[1]+8,50-16*s,.75);const z=S(q);det.push([z[0],z[1]+8,34-8*s,rv,.85*Math.min(1,(v-s)*6),.35])}J6.lueur(g,G.gueule[0]+24,G.gueule[1],80*v,.8*v);g.restore();det.push([gu[0]+26,gu[1],44,rv,sm(w(v,.7,1)),.5])}
 if(P.ouv>.02)det.push([fo[0],fo[1],52,rv,Math.min(1,P.ouv*2)*(1-.55*P.ete),.5*(1-P.ete)]);
 /* sa queue seule : la même que sur son dos, plus longue parce qu'on n'en voit que le fouet */
 let bout=null;if(P.qu>.02){const T=[690+P.qx,452+P.qy],R0=[T[0]+330,-330],A=[R0,[R0[0]+40+P.qc*80,R0[1]+260],[T[0]+190+P.qc*110,T[1]-120],T];B.NO.echine(g,A,17,46,5,{v:.3,cr:-1});bout=S(T)}
 return{det,fr,gorge:P.u>1?(O,F)=>G6.verreO(O,{foyer:fo,fr},P.u):null,pointe:gu,coeur:[G.oeil[0]-650,G.oeil[1]-440],foyer:fo,tete:oe,gueule:[gu[0]+20,gu[1]],bout}}
/* où est un point du dragon à l'instant t du combo m, sans l'avoir dessiné : ce qui part de lui ou l'atteint se calcule à son heure */
const a=(m,t,nom)=>{const P=m.kp(t),N=BOSS.ch6.NR,G=N.geo({...N.REP,...P,x:650+P.dx},t),E=p=>[GX[5]+(P.dX+p[0]-690)*EGT,ZG+(p[1]-452)*EGT];return nom==='dos'?DOS6.map(q=>E(G.W(...q))):nom==='gueule'?E([G.gueule[0]+20,G.gueule[1]]):E(G[nom])};
const DOS6=[[-20,-250],[20,-258],[60,-262],[110,-250],[160,-240],[210,-225],[256,-200],[180,-160],[80,-170],[20,-190]];
/* hors de l'image, très haut */
const HAUT={alt:900,vol:1,hx:-150,hy:-1250,ro:.2,a1:-.5,a2:-.44,g:.3,ar:0,ch:0,nx:0,ny:0,fx:0,fy:0,kx:0,ky:0};
const PO={/* il s'arrache de la dalle, d'un grand coup d'ailes (pEnvol, Chapitre VI) */ramasse:{dx:16,ro:-.06,hx:-146,hy:-186,ha:.12,a1:-.62,a2:-.54,g:.5,q:26},arrache:{dx:22,ro:.3,hx:-112,hy:-392,ha:.46,g:1,a1:.75,a2:.66,q:-46,ny:60,fy:80},
 recule:{dx:26,ro:.13,hx:-112,hy:-352,ha:.42,g:.95,a1:-.3,a2:-.24,q:-40,ny:30,fy:0}};
const envol=(t,dX)=>[[t,{a1:-.75,a2:-.68}],[t+.16,{vol:1,alt:190,a1:.8,a2:.72,hy:-560,ro:.36,q:-50,dX},'vif'],[t+.32,{alt:430,hy:-820,a1:-.6,a2:-.54}],[t+.46,{...base,...HAUT,dX}]];
const ouvre=op=>[[op-.42,{...base,ar:.6,ro:.02,hx:-150,hy:-230,vi:.6}],/* il se cabre, la cuirasse du poitrail saute */[op-.12,{dx:30,ro:.2,hx:-104,hy:-352,ha:.44,g:1,a1:-.55,a2:-.5,q:-40,nx:40,ny:66,ouv:.35,vi:1},'vif'],[op,{ro:.23,hx:-96,hy:-362,ha:.5,ouv:1,nx:58,ny:84,vi:.5}],[op+.3,{ro:.22,vi:.12}],[op+2,{ro:.22}]];
const perce=pt=>[[pt+.06,{...base,dx:30,ro:.22,hx:-96,hy:-362,ha:.5,g:.9,a1:-.55,a2:-.5,q:-40,nx:58,ny:84,ouv:1}],[pt+.17,{dx:62,ro:.3,hx:-66,hy:-372,ha:.72,g:1,a1:-.8,a2:-.7,ete:1,vi:1},'out'],[pt+.6,{dx:40,ro:.02,hx:-150,hy:-190,ha:-.3,g:.5,a1:.3,a2:.24,q:20,nx:20,ny:0,vi:0}],[pt+.95,{ro:-.04,hx:-160,hy:-160,ha:-.34,g:.3,a1:.34,a2:.28}],/* il s'arrache de la dalle pour fuir : notre esprit le cueille au poitrail */[pt+1.3,{...PO.ramasse,ete:1,ouv:1}],[pt+1.6,{dx:20,ro:.14,vol:1,alt:84,hx:-130,hy:-312,ha:.3,g:1,a1:.45,a2:.4,q:-30,nx:20,ny:30}],[pt+1.7,{dx:30,ro:.17,hx:-120,ha:.46,vi:1},'out'],[pt+4,{vi:1}]];
/* ses lames de verre : fêlures en rayons depuis le poitrail percé, un seul découpage pour tout (le verre qui le gagne, puis la rupture ; fin6.js). Repère : le poitrail */
const RA=14,CE=[0,46,112,196,306,450,760];let LA_=null;
/* une fêlure ne file jamais droit : le même coude vu des deux côtés */const coude=P=>P.flatMap((p,i)=>{const n=P[(i+1)%P.length],l=Math.hypot(n[0]-p[0],n[1]-p[1]);if(l<26)return[p];const s=p[0]*7+p[1]>n[0]*7+n[1],A=s?n:p,B=s?p:n,k=Math.round(A[0]+B[0]*3),f=.36+.28*HZ(k,71),e=(HZ(k,72)-.5)*Math.min(30,l*.2);return[p,[lp(A[0],B[0],f)-(B[1]-A[1])/l*e,lp(A[1],B[1],f)+(B[0]-A[0])/l*e]]});
const lames=()=>{if(LA_)return LA_;const Z=[],V=(i,j)=>{i%=RA;const A=(i+(HZ(i*7+j,61)-.5)*.62)/RA*6.283,r=CE[j]*(j?1+(HZ(i*5+j*11,62)-.5)*.42:0);return[Math.cos(A)*r*1.12,Math.sin(A)*r]};
 for(const [a,b] of [[0,4],[4,6],[6,10],[10,14]])Z.push([[0,0],...Array.from({length:b-a+1},(_,i)=>V(a+i,1))].map(p=>p.slice()));
 for(let j=1;j<CE.length-1;j++)for(let i=0;i<RA;i++){const q=[V(i,j),V(i+1,j),V(i+1,j+1),V(i,j+1)],L=HZ(i*3+j,63)<.7?(HZ(i+j*9,64)<.5?[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]:[[q[0],q[1],q[3]],[q[1],q[2],q[3]]]):[q];
  Z.push(...L)}return LA_=Z.map((P,k)=>({k,P:coude(P),d:Math.hypot(...[0,1].map(i=>P.reduce((n,p)=>n+p[i],0)/P.length))}))};
/* les morceaux cuits : e son dessin, s sa tranche, f la lumière dans ses bords, o la même en or. O l'image figée, h le poitrail */
const VERRE=new Map(),verre=(O,h,cle)=>{const id=cle+'|'+h.map(Math.round);if(VERRE.has(id))return VERRE.get(id);const Z=[],d=O.d,ok=document.createElement('canvas');ok.width=ok.height=12;const og=ok.getContext('2d',{willReadFrequently:true});
 for(const {P:P0,k} of lames()){const P=P0.map(p=>[p[0]+h[0],p[1]+h[1]]),X=P.map(p=>p[0]),Y=P.map(p=>p[1]),B=[Math.max(O.B[0],Math.min(...X)),Math.max(O.B[1],Math.min(...Y)),Math.min(O.B[2],Math.max(...X)),Math.min(O.B[3],Math.max(...Y))],W=B[2]-B[0],H=B[3]-B[1];if(W<3||H<3)continue;
  const toile=f=>{const e=document.createElement('canvas');e.width=Math.ceil(W*d);e.height=Math.ceil(H*d);const g=e.getContext('2d');g.setTransform(d,0,0,d,-B[0]*d,-B[1]*d);f(g,()=>{g.beginPath();P.forEach((p,n)=>n?g.lineTo(...p):g.moveTo(...p));g.closePath()});return e},masque=(g,e)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(e,0,0)};
  const e=toile((g,ch)=>{ch();g.clip();OM.pose(g,O)});og.clearRect(0,0,12,12);og.drawImage(e,0,0,12,12);const D=og.getImageData(0,0,12,12).data;let n=0,sx=0,sy=0;for(let m=0;m<144;m++)if(D[m*4+3]>90){n++;sx+=m%12+.5;sy+=(m/12|0)+.5}if(n<7)continue;
  const bord=L=>toile((g,ch)=>{g.lineJoin='round';ch();for(const [l,a,co] of L){g.globalAlpha=a;g.lineWidth=l;g.strokeStyle=co;g.stroke()}masque(g,e)});
  const c=[B[0]+sx/n/12*W,B[1]+sy/n/12*H];Z.push({k,P,B,e,s:toile((g,ch)=>{ch();const G=g.createLinearGradient(B[0],B[1],B[2],B[3]);G.addColorStop(0,'#40367f');G.addColorStop(1,'#0e0926');g.fillStyle=G;g.fill();masque(g,e)}),f:bord([[13,.25,'#8a4af0'],[6,.55,'#b47cff'],[2,1,'#f6ecff']]),o:bord([[16,.4,'#ffb84e'],[7,.6,'#ffd48a'],[2.4,1,'#fff3cf']]),c,d:Math.hypot(c[0]-h[0],c[1]-h[1])})}
 if(VERRE.size>2)VERRE.delete(VERRE.keys().next().value);VERRE.set(id,Z);return Z};
const ferme=t=>[[t,{ouv:0,ete:0}],[t+.6,{...base}]];
return{dessine,a,base,PO,HAUT,envol,ouvre,perce,ferme,lames,verre,ton:'vent',encaisse:t=>[[t+.1,{...PO.recule,hx:-124,hy:-318,vi:1},'out'],[t+.5,{dx:14,ro:.02,hx:-150,hy:-230,ha:-.1,g:.4,a1:.1,a2:.06,ny:0,q:10,vi:0}]],point:q=>ecr(q,q.R.I.foyer),
 vit:P=>({...P,omb:1-w(P.alt,20,320),emb:Math.max(P.emb,1.33*w(P.alt,150,420))}),
 ouvert(c,s,q){const P=GS.P,k=sm(w(P.ouv,.3,1))*(1-P.ete);if(k<=.02)return;const p=ecr(q,q.R.I.foyer),b=.5+.5*Math.sin(s*6.5);c.save();c.globalCompositeOperation='screen';LB.da.glow(c,p[0]-14,p[1],120,'150,96,255',(.12+.16*b)*k);LB.da.glow(c,p[0],p[1],30+8*b,'222,200,255',(.18+.25*b)*k);c.restore()}}})();
