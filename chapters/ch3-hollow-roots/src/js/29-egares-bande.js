/* ---------- la bande des égarés dans la phase I (planche validée docs/planches/c3-egares.html) : corps entier des lanceurs, coup reçu, arrivée et transformation, chute, réseau de racines.
   Dessin seul : l'état vient de S (20-p1-logic.js), les gestes de bossOv (28-p1-render.js), les instants de SP.p1 ; les corps de EG et VI. ---------- */
const {mix:mixE,sm:smE,cl:clE,puls:pulsE}=EG;
const PIC=(t,a,b,c)=>t<=a||t>=c?0:t<b?smE((t-a)/(b-a)):1-smE((t-b)/(c-b));
/* départ des sorts : la vraie main du nouveau corps */
const handW=(i,o,t)=>EG.mainW(i,Object.assign({},EXT[i],o),t);
const EXT={},EKH=.9,EKX=15,hzE=Q=>Math.round((.09+clp((488-Q.y)/150,0,.9)*.5)*100)/100;
/* coup reçu : tout le corps encaisse. Recul du bassin, genoux qui cèdent, tête et bras en retard, un pied rattrape le poids */
const bossHurt=(o,u)=>{if(u<0||u>1)return;const a=PIC(u,-.02,.12,1),r=Math.sin(clE((u-.12)/.88)*Math.PI*2)*(1-u)*.25;
  o.hx=(o.hx||0)+(a+r)*24;o.bow=(o.bow||0)-.3*a-.1*r;o.tw=(o.tw||0)-1.1*a;o.crouch=(o.crouch||0)+9*a;o.nod=(o.nod||0)-.28*PIC(u,0,.2,1);o.raise=Math.max(o.raise||0,.34*PIC(u,.02,.2,.8));o.pasF=(o.pasF||0)+15*smE(u/.2)*(1-smE((u-.6)/.4));o.levF=(o.levF||0)+7*PIC(u,.02,.12,.24)+5*PIC(u,.6,.78,.98);o.rac=(o.rac||0)+.12*a;o.eyes=.3+.7*u;o.mouth=1-.7*u;o.ouv=.5*a;o.calme=0};
/* élan des lanceurs : corps entier, mêmes instants que le jeu (armer, lâcher, impact) */
function elan(t,ov){const mr=S.th.reduce((m,x)=>x.k!=='vill'&&x.k!=='hid'?m:Math.max(m,x.learn&&!x.res?1:smE((t-x.ti+P1.walk+.3)/.5)*(x.res?1-smE((t-(x.okT||x.mT||x.ti)-.6)/.6):1)),0);if(mr>0)for(const i of IDS){const p=ov[i]||(ov[i]={});if(p.calme==null)p.calme=1-mr;if(i===LD&&p.reach&&p.raise<.6){p.reach*=1-.6*mr;p.raise=(p.raise||0)+.3*mr*Math.min(1,p.reach*4)}}
  const add=(i,o)=>{const p=ov[i]||(ov[i]={});for(const k in o){if(!o[k]&&o[k]!==0)continue;if(k==='serre0')p.serre=o[k];else p[k]=(p[k]||0)+o[k]}};
  const jet=(i,L,arme,f,t)=>{const a=pulsE(t,L-arme,L-arme*.35,L-.14,L+.02),j=PIC(t,L-.1,L+.07,L+.62),pl=smE((t-L+.16)/.18)*(1-smE((t-L-.45)/.5));
      add(i,{tw:(-1.15*a+1.35*j)*f,bow:(-.13*a+.24*j)*f,hx:(9*a-17*j)*f,crouch:(7*a+5*j)*f,pas:-17*pl*f,lev:(9*PIC(t,L-.18,L-.06,L+.02)+5*PIC(t,L+.45,L+.7,L+.95))*f,nod:(-.1*a+.16*j)*f,rac:(-.06*a+.12*j)*f,serre:.55*a-.3*j,ouv:.7*j-.2*a})};
  for(const th of S.th){const A=th.ti,i=th.src;if(i==null)continue;
    if(th.k==='ecorce')jet(i,A-P1.ecorce.vol,.8,1,t);
    else if(th.k==='thorn'||th.k==='rose')jet(i,A-.55,.62,.8,Math.max(t,th.pause||0));
    else if(th.k==='liane'||th.k==='lianeB'){jet(i,A-.5,.5,.9,t);const w=pulsE(t,A-1.7,A-1.35,A-.75,A-.52),p=t*13;add(i,{tw:.35*Math.sin(p)*w,hx:4*Math.cos(p)*w,bow:.05*Math.sin(p+1)*w,crouch:3*w});
      if(th.res==='ok'){const y=PIC(t,A+.05,A+.2,A+1.1);add(i,{hx:-22*y,tw:.8*y,pas:-14*y,lev:6*PIC(t,A+.05,A+.12,A+.2)})}}
    else if(th.k==='lianeR'&&th.res!=='skip'){const p=pulsE(t,A-.75,A-.5,A-.45,A-.35),y=PIC(t,A-.47,A-.15,A+.5);add(i,{hx:-10*p+24*y,tw:.7*p-1.1*y,crouch:5*p+7*y,pasF:14*y,levF:7*PIC(t,A-.4,A-.28,A-.16),serre:.6*Math.max(p,y)})}
    else if(th.k==='bram'&&!th.seed&&!th.i){const A0=th.st+P1.rage1.coil.t0;CTN.appelle(add,i,t-A0);}
    else if((th.k==='vill'||th.k==='hid')&&th.ser&&th.ser.rage){const s0=A-P1.walk,a=PIC(t,s0-.8,s0-.3,s0+.05),j=PIC(t,s0-.15,s0+.1,s0+.7);add(i,{tw:-.7*a+.9*j,hx:6*a-10*j,crouch:4*a+4*j,bow:.1*j,ouv:.6*j})}}
  FL.gestes(t,ov);
  /* cri de rage : ils se ramassent, puis se dressent et hurlent, l'un après l'autre */
  if(S.roar&&S.mode==='play'){const u=t-S.roar.t0;for(const i of IDS){const v=u-.05-Math.abs(SL[i].x-SL[LD].x)/900,a=PIC(v,0,.22,.42),j=pulsE(v,.26,.5,1.2,1.75);add(i,{crouch:15*a-7*j,bow:.2*a-.26*j,hx:-5*a+5*j,nod:.3*a-.42*j,rac:-.05*a+.13*j,gon:1.4*j,ouv:.8*j});const p=ov[i];p.mouth=Math.max(p.mouth||0,j>0?1:0)||undefined;p.raise=Math.max(p.raise==null?0:p.raise,.42*j)}}
  return ov}
/* relais : au fond, dans la brume, un égaré qui ne fait que respirer est repeint une image sur deux (les uns aux images paires, les autres aux impaires) ; dès qu'il lance, crie ou encaisse, il est peint à chaque image */
const LY=[];let FR=0;const BX=[-185,-320,370,345];
LB.mem.set('c3-relais',{uses:['p1'],free:()=>{for(const l of LY)if(l)LB.mem.zero(l.cv);LY.length=0}});
function relais(i,oE,oc){LB.mem.use('c3-relais');const m=X.getTransform();if(m.b||m.c){EG.devant(oc);EG.egare(oE);return}
  const l=LY[i]||(LY[i]={cv:document.createElement('canvas'),f:-9}),key=m.a.toFixed(4)+'|'+HZ,ox=Math.floor(m.e+BX[0]*m.a),oy=Math.floor(m.f+BX[1]*m.d);
  if(l.key!==key||l.f<FR-1||(FR+i)%2===0){const w=Math.ceil(BX[2]*m.a)+1,h=Math.ceil(BX[3]*m.d)+1;if(l.cv.width!==w||l.cv.height!==h){l.cv.width=w;l.cv.height=h}const X0=X;X=l.cv.getContext('2d');X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,w,h);X.setTransform(m.a,0,0,m.d,m.e-ox,m.f-oy);
    EG.devant(oc.map(Q=>Q.map(p=>[p[0]-ox,p[1]-oy])));EG.egare(oE);X=X0;l.key=key;l.dx=ox-m.e;l.dy=oy-m.f}
  l.f=FR;X.save();X.setTransform(1,0,0,1,0,0);X.drawImage(l.cv,Math.round(m.e+l.dx),Math.round(m.f+l.dy));X.restore()}
/* ---------- l'entrée des Égarés (phase I). Vit à côté de la bande (29-egares-bande). Même histoire : trois villageois à la bougie, leurs racines jaillissent, ils deviennent les Égarés.
   Chacun se transforme à sa façon ; tout est une fonction de u, temps depuis le début de l'entrée. ---------- */
const ENT1=(()=>{
const {mix,sm,cl}=EG,A=P1.intro,w=(u,a,b)=>cl((u-a)/(b-a)),ein=x=>{x=cl(x);return x*x},sec=x=>1-Math.pow(1-cl(x),2.6);
const EA=[sm,ein,sec],suite=(K,z0)=>{let p=Object.assign({},z0);const S=[[-99,p,0]];for(const [t,o,e]of K){p=Object.assign({},p,o);S.push([t,p,e||0])}return S},
  lit=(S,u)=>{let n=1;while(n<S.length&&S[n][0]<u)n++;if(n>=S.length)return S[S.length-1][1];const a=S[n-1],b=S[n],q=EA[b[2]]((u-a[0])/(b[0]-a[0])),o={};for(const z in a[1])o[z]=mix(a[1][z],b[1][z],q);return o};
/* bougies : e éteinte, l lâchée ; p les racines percent ; g la pousse ; vi marche (départ, durée) */
const Q0={3:{vi:[1.35,2.05],e:4.0,l:4.42,p:5.12,dx:34},4:{vi:[1.95,2.1],e:4.22,l:5.42,p:6.1,dx:14},5:{vi:[2.5,2.05],e:4.4,l:6.35,p:6.92,dx:10}};
const PG={3:[[5.6,0],[5.98,.25],[6.3,.44],[6.5,.47],[6.86,.74],[7.08,.77],[7.6,1]],4:[[6.28,0],[6.68,.25],[7.02,.42],[7.3,.45],[7.75,.8],[7.95,.83],[8.35,1]],5:[[7.05,0],[7.42,.25],[8.0,.72],[8.2,.75],[8.62,1]]};
const gA=(i,u)=>{const K=PG[i];if(u<=K[0][0])return 0;let n=1;while(n<K.length-1&&K[n][0]<u)n++;const a=K[n-1],b=K[n];return mix(a[1],b[1],sm(w(u,a[0],b[0])))};
/* le villageois. le buste penché (+ vers l'avant), cr genoux, tt tête (+ levée), x glissé ; nx ny nk main de devant et son poids, fx fy fk main du fond ; tr tremblement */
const V0={le:0,cr:0,tt:0,x:0,nx:-23,ny:-9,nk:0,fx:-19,fy:-6,fk:0,tr:0,ro:0};
const PV={
 3:[[3.4,{}],[3.75,{nx:-25,ny:-19,nk:1,fx:-22,fy:-15,fk:1,tt:-.12}],[4.0,{tr:.4}],[4.12,{le:-.1,tt:.12,tr:.8},2],[4.36,{tr:.5}],[4.5,{le:.52,cr:1.35,tt:-.3,nx:-9,ny:-19,fx:-5,fy:-14,tr:1.2,x:-3},2],[4.72,{le:.4,cr:1.1}],[4.9,{le:.78,cr:2,tt:-.5,nx:-7,ny:-15,tr:1.8}],[5.06,{le:.84,cr:2.15}],[5.18,{le:-.52,cr:.25,tt:.62,nx:-31,ny:-46,fx:27,fy:-40,tr:.6,ro:1,x:6},2],[5.34,{le:-.56,tr:1.2}],[5.6,{le:.62,cr:1.5,tt:-.3,nx:-27,ny:-2,fx:-19,fy:2,x:0},1],[5.7,{le:.54,cr:1.3}],[6.0,{le:.6}]],
 4:[[4.2,{}],[4.45,{tt:.12,nx:-24,ny:-13,nk:1,fx:-20,fy:-9,fk:1}],[4.75,{tt:.05,tr:.5}],[5.1,{le:-.06,tr:.6}],[5.2,{le:-.2,x:7,tt:.2},2],[5.42,{le:-.16}],[5.55,{le:.3,cr:.9,nx:-13,ny:-40,fx:-6,fy:-42,tt:-.35,tr:1.4},2],[5.82,{le:.5,cr:1.7,tr:1.8}],[6.0,{le:.62,cr:2.5,x:-2},1],[6.06,{}],[6.18,{le:.95,cr:2.55,nx:-32,ny:-2,fx:-26,fy:0,tt:-.2,ro:1},2],[6.6,{le:.9,tr:1.6}],[6.8,{}]],
 5:[[4.6,{}],[4.8,{tt:.14,nx:-23,ny:-12,nk:1,fx:-19,fy:-9,fk:1}],[5.12,{}],[5.22,{x:8,le:-.18,tt:.22,tr:.5},2],[5.9,{x:12,le:-.1,tr:.7}],[6.14,{x:16,le:-.22,tt:.05,tr:1}],[6.38,{le:.36,cr:1.1,nx:-8,ny:-16,fx:-4,fy:-12,tt:-.35,tr:1.8},2],[6.75,{le:.55,cr:1.7,tt:-.5}],[6.88,{le:.6,cr:1.85}],[7.0,{le:-.45,cr:0,tt:.66,nx:-37,ny:-54,fx:29,fy:-57,ro:1,tr:.8},2],[7.4,{le:-.5}],[7.6,{}]]};
const SV={},SE={};for(const i in PV)SV[i]=suite(PV[i],V0);
/* l'égaré : mêmes lettres que la défaite. g genou, r bras levé, a bras tendu, b buste, n tête, h bassin, tw épaules, l lf pieds levés, m bouche, w racines, sp racines dressées */
const E0={g:0,r:0,a:0,b:0,n:0,h:0,tw:0,l:0,lf:0,m:0,e:0,w:0,ou:0,x:0,tr:0};
const PE={
 /* le meneur : plié en deux, il se déplie par à-coups, lance le bras au ciel et l'abat au sol, puis se dresse */
 3:[[5.6,{b:.5,g:.35,n:.1}],[6.3,{b:.66,g:.5,h:-6,tw:.5,tr:.6}],[6.5,{b:.72,g:.56,tr:1.4}],[6.86,{b:-.34,g:.08,h:14,r:.5,n:-.1,tw:-1.2,m:.7,w:.2,ou:.8,tr:.4,e:.7},2],[7.08,{b:-.4,r:.58,h:17,m:1,e:1,tr:1}],[7.22,{b:.62,g:.55,h:-14,r:0,a:.3,tw:1.2,m:.5,w:-.2,tr:0},1],[7.34,{b:.7,g:.62}],[7.6,{b:.6,g:.5,tw:.8,n:-.1,m:.2}],[8.1,{b:.06,g:.06,h:4,a:0,tw:0,n:0,ou:0,w:0}],[8.55,{b:-.05,h:9,x:0}]],
 /* le tordu : à quatre pattes, il se relève en poussant sur sa massue, un genou après l'autre */
 4:[[6.28,{b:.75,g:.6,a:.1}],[7.02,{b:.72,g:.62,tr:1.2,h:-8}],[7.3,{b:.8,g:.7,tr:1.6}],[7.75,{b:.2,g:.4,h:10,tw:1.3,r:.15,m:.8,w:.2,e:.6,lf:0},2],[7.95,{b:.24,g:.36,tr:.8,e:1}],[8.2,{b:-.18,g:.02,h:12,tw:-.6,l:12,m:.5,tr:0}],[8.36,{b:.2,h:-4,l:0,tw:.2,g:.16},1],[8.7,{b:-.02,h:7,g:0,m:.2,w:0,tw:0,r:0}]],
 /* la vieille : elle pousse d'un trait vers le ciel, bras levés, puis tout retombe */
 5:[[7.05,{b:-.4,r:.5,g:0,h:10}],[8.0,{b:-.36,r:.6,h:12,n:-.1,m:1,w:.25,ou:1,tr:1,e:.6}],[8.2,{b:-.42,e:1,tr:1.6}],[8.42,{b:.42,r:.05,g:.4,h:-8,tw:.8,m:.4,w:-.15,tr:0},1],[8.75,{b:.02,g:.04,h:8,tw:0,m:.2,n:0,w:0,ou:0}]]};
/* tous ensemble : le meneur fait un pas qui ébranle le sol, puis ils grondent */
const FINS=(i,d)=>[...(i===3?[[8.68,{b:-.14,h:12,l:3,n:-.06}],[8.84,{b:-.2,h:15,l:26,tw:-.6}],[A.step,{b:.24,h:-8,l:0,g:.24,tw:.4},1],[9.1,{g:.3,b:.28}]]:[[8.98,{}],[9.1,{g:.1,b:.1}]]),
  [A.cri[0]+d,{b:-.22,h:13,g:0,tw:-.7,r:.12,n:-.12,m:.1,w:-.15}],[A.cri[0]+.14+d,{b:-.26}],[A.cri[1]+d,{b:.34,h:-12,g:.22,tw:.9,r:.42,a:.1,n:.02,m:1,w:.34,ou:1,tr:1.5},2],[A.cri[2]-.35+d,{b:.26,h:-9,r:.36,tr:1.1}],[A.cri[2]+.45+d,{b:0,h:0,g:0,tw:0,r:0,a:0,n:0,m:.25,w:0,ou:0,tr:0}]];
[3,4,5].forEach((i,n)=>{SE[i]=suite(PE[i].concat(FINS(i,[0,.16,.09][n])),Object.assign({},E0))});
const GEN=i=>-EG.N9[i].hip-37,vib=(u,i)=>Math.sin(u*47+i*2);
function pose(i,u){const o=lit(SE[i],u),t=o.tr*vib(u,i),r=sm(w(u,A.cri[2]+.2,A.dur));
  return{hx:o.h+t*1.5,crouch:GEN(i)*o.g,bow:o.b+t*.008,tw:o.tw,raise:o.r,reach:o.a,nod:o.n,pas:44*o.g,pasF:12*o.g,lev:o.l,levF:o.lf,mouth:o.m,mr:r,vrac:1,eyes:o.e,ouv:o.ou,rac:o.w+t*.02,calme:r,sol:1}}
const dxE=(i,u)=>{const d=Q0[i].dx,t=i===3?A.step:A.cri[1]+(i===4?.16:.09);return d*(1-sm(w(u,t-.24,t)))},ov=t=>{const u=t-S.cineT0,v={tellK:.5*sm(w(u,A.cri[0],A.cri[1]))*(1-sm(w(u,A.cri[2]-.3,A.cri[2]+.5)))+.55*choc(u),rg:.75*sm(w(u,A.cri[1]-.1,A.cri[1]+.1))*(1-sm(w(u,A.cri[2]-.2,A.cri[2]+.7)))};for(const i of[3,4,5])v[i]={dx:dxE(i,u)};return v};
/* le réseau court du poing du meneur vers les deux autres */
const reseau=t=>sm(w(t-S.cineT0,7.24,8.9)),relie=t=>t-S.cineT0>7.24?[3,4,5]:[];
/* chocs : [temps, force, x] */
const CH=[[5.14,.5,612],[6.12,.4,850],[6.94,.35,720],[7.22,1,575],[8.36,.55,840],[8.42,.35,715],[A.step,1.25,600]];
const choc=u=>{let k=0;for(const [t,f]of CH){const v=u-t;if(v>0&&v<.6)k=Math.max(k,Math.min(1,f)*Math.sin(Math.min(1,v/.08)*1.57)*(1-v/.6))}return k};
const secousse=u=>{let x=0,y=0;for(const [t,f]of CH){const v=u-t;if(v>=0&&v<.5){const k=f*Math.exp(-v*9);x+=Math.sin(v*70)*3.4*k;y+=Math.cos(v*62)*5*k}}const c=sm(w(u,A.cri[1]-.05,A.cri[1]+.1))*(1-sm(w(u,A.cri[2]-.6,A.cri[2]))) ;return[x+Math.sin(u*61)*1.5*c,y+Math.sin(u*73)*1.3*c]};
/* arrivée : null dès que l'égaré est entier */
const arr=(i,t)=>{const u=t-S.cineT0;return gA(i,u)>=1?null:{u}};
function villageois(i,u,t,hM,c){const Q=SL[i],z=Q0[i],vs=Q.s*1.25*.98,D=EG.N9[i],[a,d]=z.vi,q=cl((u-a)/d),e=1-Math.pow(1-q,1.7),L=300,o=lit(SV[i],u),t2=o.tr*vib(u,i),on=1-sm((q-.86)/.14),
    x=Q.x-4+z.dx+L*(1-e)+(o.x+t2*.7)*vs,vent=[1,sm(w(u,z.e-.5,z.e-.1))],fl=(1-sm(w(u,z.e-.12,z.e)))*(1-.35*vent[1]*(.5+.5*Math.sin(u*23+i)));
  return VI.villageois(c||X,x,Q.y,vs,t,{id:(c?'z':'a')+i,k:i,drap:D.drap,ph:(L*e)/(22*vs)*Math.PI,still:1-on,a:cl((u-a)/.25),fl,pen:[11*vent[1],6*vent[1]],noCandle:u>=z.l,crouch:o.cr,roots:o.ro*sec(w(u,z.p,z.p+.22)),lp:o.le+t2*.012,tt:o.tt+t2*.02,mN:[o.nx+t2*.5,o.ny,o.nk],mF:[o.fx-t2*.5,o.fy,o.fk],hM})}
function vill(i,a,t){const Q=SL[i],u=a.u,g=gA(i,u);HZ=hzE(Q);if(g<=0&&u>=Q0[i].vi[0])villageois(i,u,t);HZ=0;return g>0?Math.max(g,.001):0}
/* la bougie lâchée : elle tombe, rebondit, roule, puis le bois ou le pied la recouvre */
const BO={},depart=i=>{if(!BO[i]){const c=document.createElement('canvas');c.width=c.height=2;const H0=HZ,p=villageois(i,Q0[i].l-.001,S.cineT0+Q0[i].l-.001,null,c.getContext('2d')).b;HZ=H0;BO[i]=p}return BO[i]};
function bougies(u,t){for(const i of[3,4,5]){const z=Q0[i],v=u-z.l,Q=SL[i];if(v<0||u<z.vi[0])continue;const fin=i===3?7.22:z.p+1.2;if(u>fin+.1)continue;const p=depart(i),s=Q.s*1.2,sol=Q.y+5,T=Math.sqrt(2*Math.max(1,sol-p[1])/760),q=v/T,b=v-T;let y,x=p[0]-26*Math.min(v,T),r=-1.5*Math.min(1,q)*q;if(q<1)y=p[1]+(sol-p[1])*q*q;else{const B=.22;y=sol-(b<B?9*Math.sin(b/B*Math.PI):0);x-=30*sec(b/.8);r=-1.5-.5*Math.sin(Math.min(1,b/.8)*3.1)*(1-cl(b/.8))}
  HZ=hzE(Q);X.save();X.translate(x,y);X.rotate(r);X.globalAlpha*=1-w(u,fin,fin+.1);VI.bougie(X,0,0,t,0,0,i,null,s*1.02);X.restore();HZ=0}}
/* le couvre-chef de la vieille : il part du crâne au moment du cri et vole derrière elle */
function chapeau(i,Q,sz,t){if(i%3!==2)return;const u=t-S.cineT0,K=PG[i];let tl=chapeau.tl;if(!tl){let a=K[0][0],b=K[K.length-1][0];for(let n=0;n<30;n++){const m=(a+b)/2;TRZ.mo(Math.max(.001,clE((gA(i,m)-TF.t0)/(1-TF.t0))))<EG.HT[1]?a=m:b=m}tl=chapeau.tl=b}
  const v=u-tl;if(v<0||v>2.6)return;const gk=clE((gA(i,tl)-TF.t0)/(1-TF.t0)),o=pose(i,tl),oE=Object.assign({},o,{mo:EG.HT[1],k:i}),q=EG.sq(i,oE,S.cineT0+tl),D=EG.N9[i],hr=-q.hr-D.lean*.5-(o.bow||0)*.45,h=EG.hatM(q,i,EG.HT[1],hr),s0=skA(gk),k=SL[i].s*1.25*.98,x0=Q.x+(EKX+dxA(gk)+s0*h[0])*sz+dxE(i,tl),y0=Q.y+s0*h[1]*sz,cx=x0+Math.sin(h[2])*28*k,cy=y0-Math.cos(h[2])*28*k,
   vy=-150,G=430,sol=Q.y-7,T=(-vy+Math.sqrt(vy*vy+2*G*(sol-cy)))/G,vv=Math.min(v,T),b=v-T,x=cx+62*vv+(b>0?16*sec(b/.5):0),y=v<T?cy+vy*v+.5*G*v*v:sol-(b<.24?7*Math.sin(b/.24*Math.PI):0),a=mix(h[2],Math.PI*2+.06,sm(vv/T))+(b>0&&b<.5?.14*Math.sin(b*19)*(1-b*2):0),al=1-sm(w(v,2,2.6));if(al<=0)return;
  X.save();HZ=hzE(Q);X.globalAlpha*=al;X.translate(x,y);X.rotate(a);X.scale(k,k);X.translate(0,28);EG.ctx(X,Math.min(2.6,Math.ceil(ctxMain.canvas.width/W*k*1.3*2)/2));EG.coiffe(i,D.drap);HZ=0;X.restore()}
/* éclats de bois et de laine, terre, poussière, feuilles */
const ECO=['#c0a266','#8a6b3c','#3f301e'],TER=['#5b4a33','#3b2f20','#7c6847'],LAI=['#6b5940','#473a29','#2c2319'];
const FE=Array.from({length:54},(_,i)=>({x:120+RN(i+3)*860,h:RN(i+41),v:RN(i+9),p:RN(i+77)*6.3,n:i%3}));
const feuille=(x,y,z,r,c)=>{X.save();X.translate(x,y);X.rotate(r);X.fillStyle=c;X.beginPath();X.moveTo(-z*1.7,0);X.quadraticCurveTo(0,-z,z*1.7,0);X.quadraticCurveTo(0,z*.8,-z*1.7,0);X.fill();X.restore()};
const CF=['#8a6a2e','#5f4a22','#6f6a30'];
function devant(u){
  /* le sol répond aux coups */
  const E=[[5.14,612,494,-92,14,ECO,1.1],[6.12,858,500,-62,12,ECO,1],[6.94,726,474,-88,12,ECO,.9]];
  for(const [t,x,y,h,n,c,s]of E){const v=u-t;if(v>0&&v<.8){eclats(X,x+14*s,y+h*s,v,n,c,260,t*10|0,y+8,620);eclats(X,x+6*s,y+(h+16)*s,v,6,LAI,150,(t*10|0)+3,y+8,520)}}
  for(const [t,f,x]of CH){const v=u-t,big=f>.9,y=t>8.9||big?500:t===8.36?505:480;if(v>0&&v<.8&&t!==5.14&&t!==6.12&&t!==6.94)for(let j=0;j<(big?3:2);j++)eclats(X,x+(j-1)*26*f,y,v,Math.round(7*f),TER,120+130*f,(t*10|0)+20+j,y+7,640);if(v>0)poudre(x,y+4,v*(big?1:1.3),.4+.6*f,x)}
  /* feuilles jetées par le pas, en allant vers le Veilleur */
  for(let i=0;i<FE.length;i++){const f=FE[i],y=468+f.h*66,t0=A.step+Math.abs(f.x-600)/1150,v=u-t0,T=1.3+f.v;if(v>0&&v<T){const q=v/T,up=Math.sin(Math.PI*Math.pow(q,.45));feuille(f.x+(f.x<600?-1:1)*46*sec(q)+Math.sin(v*3+f.p)*12*up,y-(26+f.v*62)*up,2.6+f.h*2.2,f.p+v*4*(1-q),CF[f.n])}}
  /* et celles qui se détachent des branches */
  for(let i=0;i<34;i++){const f=FE[i],t0=(i%3===0?5.2:i%3===1?7.2:9.05)+f.h*.7,v=u-t0;if(v<0||v>5)continue;const y=90+f.v*110+v*(62+f.h*40),sol=476+f.h*50;if(y>sol+30)continue;const yy=Math.min(sol,y);feuille(f.x+Math.sin(v*2.1+f.p)*22*(y<sol?1:0),yy,2.4+f.v*2,Math.sin(v*2.1+f.p)*.9+f.p*.2,CF[f.n]);}}
/* Veilleur : il avance vers les bougies, lève sa lanterne quand la première s'éteint, recule au pas du meneur */
const AV=46;
function hero(u){const D=2.9,L=280+AV;if(u<D){const q=u/D,f=.45;return{pose:'walk',o:{vit:L/D*(1+f*(1-2*q))},dx:AV-L*(1-q-f*(q-q*q))}}
  const r0=A.step+.3,r1=r0+.5;if(u<r0)return{pose:u<4.05?'idle':'raise',o:u<4.05?{}:{k:.75*sm(w(u,4.05,4.9))+.25*sm(w(u,5.14,5.3)),glow:1},dx:AV-10*sm(w(u,5.14,5.4))};
  if(u<r1){const q=w(u,r0,r1);return{pose:'hurt',o:{k:.55*Math.sin(Math.min(1,q*1.4)*Math.PI)},dx:(AV-10)*(1-sec(q))}}
  return{pose:'raise',o:{k:.8*sm(w(u,r1,r1+.3))*(1-sm(w(u,10.7,11.5))),glow:1},dx:0}}
const CAM=[[0,1.6,60,400],[2.0,1.45,260,400],[3.7,1.22,565,400],[4.4,1.27,560,400],[5.06,1.42,570,400],[5.2,1.3,560,400],[6.1,1.36,590,400],[6.9,1.3,590,400],[7.2,1.25,570,400],[8.5,1.2,560,400],[8.9,1.24,540,400],[A.step+.16,1.15,510,322],[A.cri[1]-.05,1.17,500,322],[A.cri[1]+.2,1.06,480,286],[11.2,1,480,270]];
function cam(u){let n=1;while(n<CAM.length-1&&CAM[n][0]<u)n++;const a=CAM[n-1],b=CAM[n],q=sm(w(u,a[0],b[0])),s=LB.access.get('shake')?secousse(u):[0,0];return[mix(a[1],b[1],q),mix(a[2],b[2],q)+s[0],mix(a[3],b[3],q)+s[1]]}
/* poussière douce, dans la lumière de la lune */
function poudre(x,y,v,k,seed){LB.matiere.poussiere(X,x,y+3,v,(k||1)*140,(k||1)*56,(seed|0)%50,{dur:1.5,v:.55,g:14})}
/* bandes fines, et l'image qui s'ouvre */
const bandes=u=>{const k=1-ez(w(u,A.bandes[0],A.bandes[0]+A.bandes[1]));if(k>0){X.fillStyle='#000';X.fillRect(0,0,W,26*k);X.fillRect(0,H-26*k,W,26*k)}if(u<.6){X.fillStyle='rgba(0,0,0,'+(1-u/.6)+')';X.fillRect(0,0,W,H)}};
const PENTE={3:[.52,.72],4:[.55,.55],5:[-.42,.95]};
return{PENTE,Q0,CH,bandes,on:()=>S.mode==='intro'&&S.ph===1,arr,vill,villageois,pose,ov,reseau,relie,bougies,chapeau,devant,hero,cam}})();
const LI1={},LI1R={raise:0,reach:0,bow:0,nod:0,crouch:0,hx:0,tw:0,lung:0,rac:0,mouth:0};   /* d'un geste au suivant, chacun glisse (LB.lie) */
function drawBoss(t,ov,acts){const Bt=beat(t),rgE=ov.rg||0,tellK=ov.tellK||0,RR=S.mode==='intro'?null:rageOf(t),nk=1-.85*(RR?Math.min(1,RR.vk):0),ko=enFin(1);elan(t,ov);prepare(t);const F1=enFin(1);EG.entier(F1);if(F1){FIN1.amorce(PREP.ms,ctxMain.canvas.width/W);FIN1.image();acts=acts.concat(FIN1.pieces(t))}
  X.save();X.globalCompositeOperation='screen';let g=X.createRadialGradient(760,330,20,760,330,400);g.addColorStop(0,'rgba(190,230,130,'+(.16+.14*rgE)*nk+')');g.addColorStop(1,'rgba(190,230,130,0)');X.fillStyle=g;X.beginPath();X.arc(760,330,400,0,TAU);X.fill();X.restore();
  const E1=ENT1.on(),EU=t-S.cineT0;web(t,tellK,rgE,E1?ENT1.relie(t):IDS.filter(i=>!arrivalOf(i,t)));if(E1)ENT1.bougies(EU,t);
  const K=ctxMain.canvas.width/W,zc=S.mode==='intro'?1.25:1;
  const ord=IDS.map(i=>({y:SL[i].y,i})).concat(acts,[3,4,5].map(k=>({y:SL[k].y+21,fn:()=>cassees(t,k)})),(S.th||[]).filter(h=>h.k==='ecorce').map(h=>({y:SO.ecY(h,t),fn:()=>SO.drawEcorce(h,t,ov,1)})),FL.bougies(t,ov)).sort((a,b)=>a.y-b.y);
  /* deux passes : les surfaces pleines des égarés de devant, puis le dessin (ce qu'elles cachent n'est pas peint) */
  FR++;const ids9=IDS.length,OCC=ord.map(()=>[]),un=(it,n,pre)=>{if(it.fn){if(!pre)it.fn();return}const i=it.i,Q=SL[i],o=ko?ov[i]||{}:EG.EB.PB(ov[i]||{},i,t),a=arrivalOf(i,t);let gk=1;
    let gr=1;if(a){if(pre)return;gr=arriveE(i,a,t);if(gr<=0)return;gk=Math.max(.001,clE((gr-TF.t0)/(1-TF.t0)))}
    const f=ko?FIN1.chute(i,t):null,V1=E1?ENT1.pose(i,EU):null,e=f?EG.EB.PB(Object.assign({},o,f.o),i,t):V1?Object.assign({},o,V1):o,sz=Q.s*SZ[i]*EKH,sk=a?skA(gk):1,dA=a?dxA(gk):0,wu=a?gr/TF.w:1;EXT[i]=e;
    HZ=hzE(Q);const lie=f?f.b:0,sg=f&&f.G?1:-1;
    if(E1){if(!pre)ENT1.chapeau(i,Q,sz,t)}else if(a)tombe(i,Q,sz,gk,t);
    if(!pre){X.save();X.translate(Q.x-6+dA*.35*sz+lie*46*sg*sz+(o.dx||0),Q.y+3);X.scale((58*Math.max(1,EG.N9[i].larg*.95)+lie*48)*sz*sk*(wu<1?mixE(.6,1,smE(wu)):1)/30,9.5*Q.s/5);LB.watcherShadow(X,0,-1,.55);X.restore()}
    X.save();if(wu<1){lisiere(Q,wu,true);X.clip()}X.translate(Q.x+(EKX+dA)*sz+(o.dx||0),Q.y+(o.dy||0));X.scale(sz*sk,sz*sk);
    const raise=E1?V1.raise:f?f.o.raise:o.raise!=null&&o.raise>.02?Math.max(o.raise,(.16*rgE)*(1-tellK*.2)):Math.max(0,tellK*(i===LD?.75:0)+.16*rgE*(1-tellK*.2)+(e.raise||0));
    const oE=Object.assign({},e,{id:i,mo:a?TRZ.mo(gk):null,t,k:i,beat:Bt,mouth:V1?mixE(V1.mouth,.25+.6*Bt*(i===LD?1:.6),V1.mr):e.mouth!=null?e.mouth:a?TRZ.mouth(gk,Bt):.25+.6*Bt*(i===LD?1:.6),rage:f?0:rgE,raise:Math.min(1,raise),reach:f?f.o.reach:V1?V1.reach:o.reach||0,spk:f?f.o.spk:a?TRZ.spk(gk):1,bow:(e.bow||0)+(a&&!E1?TRZ.bow(gk):0),eyes:(e.eyes==null?1:e.eyes)*(a?TRZ.eyes(gk):1),res:K*sz*zc});if(S.mode==='play'&&!a&&!f)LB.lie(LI1[i]||(LI1[i]={}),oE,S.roar||S.ser||0,t,LI1R);if(a){oE.hk=hkA(i,sz,sk);if(wu<1)oE.hM={}}if(!pre){const oc=OCC.slice(n+1).flat();if(HZ>.13&&ids9>3&&!a&&!f&&tellK<.01&&S.mode==='play'&&!Object.keys(o).some(k=>k!=='calme'&&o[k]))relais(i,oE,oc);else if(!f||!FIN1.dormeur(i,t,sz,()=>{EG.devant(null);EG.egare(oE)})){EG.devant(oc);EG.egare(oE)}}else if(!a&&!(e.pend||e.couche||e.assis))OCC[n]=EG.plein2(oE);
    EG.devant(null);X.restore();HZ=0;if(wu<1){HZ=hzE(Q);const hV={};X.save();lisiere(Q,wu,false);X.clip();if(E1)ENT1.villageois(i,EU,t,hV);else VI.villageois(X,Q.x-4,Q.y,Q.s*1.25*.98,t,{id:'a'+i,k:i,drap:EG.N9[i].drap,ph:0,still:1,fl:0,noCandle:true,crouch:.6,hM:hV});X.restore();{X.save();X.translate(o.dx||0,0);if(E1){const k=ENT1.PENTE[i];X.transform(1,0,k[0],k[1],-k[0]*Q.y,Q.y*(1-k[1]))}grimpe(Q,wu,i);X.restore()}
      /* un seul couvre-chef, qui passe d'une tête à l'autre sans saut */const A=hV.m,B=oE.hM.m;if(A){const m=B||A,q=smE(wu),n=['a','b','c','d','e','f'].map(z=>mixE(A[z],m[z],q));X.save();X.setTransform(...n);EG.ctx(X,Math.min(LB.lowMem?1.6:2.6,Math.ceil(Math.hypot(n[0],n[1])*1.3*2)/2));EG.coiffe(i,EG.N9[i].drap);X.restore()}HZ=0}};
  if(F1)FIN1.feuilles(t-S.koT,false);ord.forEach((it,n)=>un(it,n,true));ord.forEach((it,n)=>un(it,n,false));if(E1)ENT1.devant(EU);if(F1)FIN1.apres(t-S.koT);EG.entier(false)}
/* le choc d'une rage : écorce, racines et bois volent, retombent, puis s'effacent ; ils tombent à la place de leur propriétaire, derrière ceux de devant (EB.choc, 25-egares-corps.js) */
function cassees(t,i){EG.EB.choc(t,(k,a)=>{const Q=SL[k],s=Q.s*SZ[k]*EKH;return[Q.x+EKX*s,Q.y,s,EG.sq(k,{k},a)]},[i])}
const K1E=()=>ctxMain.canvas.width/W;
/* le passage : mêmes instants que le jeu. TF.w : part de la pousse où les racines montent le long du manteau (dessous l'égaré, dessus le villageois, jamais les deux) ; TF.t0 : le corps ne grandit qu'une fois couvert */
const TF={w:.24,t0:.17,dx:-33,fin:.5,chute:.36},skA=g=>TRZ.sk(g)*(1+.32*(1-smE(g/.5))),dxA=g=>TF.dx*(1-smE(g/TF.fin)),hkA=(i,sz,sk)=>SL[i].s*1.25*.98/(sz*sk);
const lisY=(Q,u,x)=>Q.y+14-(u*1.12)*168*Q.s+Math.sin(x*.21/Q.s+Q.x)*7*Q.s+Math.sin(x*.083/Q.s)*9*Q.s;
function lisiere(Q,u,bas){const x0=Q.x-150,x1=Q.x+150;X.beginPath();for(let x=x0;x<=x1;x+=5)x===x0?X.moveTo(x,lisY(Q,u,x-Q.x)):X.lineTo(x,lisY(Q,u,x-Q.x));X.lineTo(x1,bas?Q.y+60:-300);X.lineTo(x0,bas?Q.y+60:-300);X.closePath()}
/* racines qui grimpent autour de lui et portent la lisière */
function grimpe(Q,u,i){const s=Q.s,F=1-smE((u-.84)/.16);if(F<=0)return;for(let n=0;n<8;n++){const sd=i*7+n,x0=(-31+n*7.6+RN(sd)*5)*s,x1=(-20+n*4.6+(n%2?7:-7))*s,P=[],a=Math.max(0,u-.42),b=Math.min(1.02,u*1.02+.03+RN(sd+3)*.07);if(b-a<.04)continue;for(let j=0;j<=12;j++){const v=a+(b-a)*j/12;P.push([Q.x-6*s+mixE(x0,x1,v)+Math.sin(v*13+sd*2)*4.5*s,Q.y+4-v*146*s])}
    const w=(4.6+RN(sd+5)*1.6)*s*F;EG.membre(X,P,q=>{const z=w*(a>0?Math.min(1,q*4+.1):1)*Math.pow(1-q*.97,.7);return[z,z]},n%2?EG.BOISL:EG.BOIS,{r:1.1})}}
/* son chapeau glisse, tombe derrière lui et reste au sol */
function tombe(i,Q,sz,g,t){if(i%3!==2)return;const gR=EG.HT[1]*.92,mo=TRZ.mo(g);if(mo<EG.HT[1])return;const q=EG.sq(i,{mo:EG.HT[1],bow:TRZ.bow(gR),k:i},t),D=EG.N9[i],hr=-q.hr-D.lean*.5-TRZ.bow(gR)*.45,h=EG.hatM(q,i,EG.HT[1],hr),s0=skA(gR),x0=EKX+dxA(gR)+s0*h[0],y0=s0*h[1],u=clE((g-gR)/TF.chute),v=u*u,al=1-smE((g-.9)/.1);if(al<=0)return;
  const k=SL[i].s*1.25*.98,kz=k/sz,cx=x0+Math.sin(h[2])*28*kz,cy=y0-Math.cos(h[2])*28*kz;
  X.save();HZ=hzE(Q);X.globalAlpha*=al;X.translate(Q.x+(cx+74*u)*sz,Q.y+(cy*(1-v)-10*Math.sin(Math.PI*u)-8*kz*v)*sz);X.rotate(mixE(h[2],Math.PI*2+.06,u));X.scale(k,k);X.translate(0,28);EG.ctx(X,Math.min(LB.lowMem?1.6:2.6,Math.ceil(ctxMain.canvas.width/W*k*1.3*2)/2));EG.coiffe(i,D.drap);HZ=0;X.restore()}
/* arrivée : le villageois marche, s'arrête, sa bougie s'éteint, puis il devient l'égaré à vue (même corps, même vêtement) */
function arriveE(i,a,t){if(ENT1.on())return ENT1.vill(i,a,t);if(a.u<0)return 0;const Q=SL[i],vs=Q.s*1.25*.98,x0=Q.x-4,v1=a.u-a.wd,v2=v1-a.r,g=clE(v2/a.g),D=EG.N9[i];HZ=hzE(Q);let r=0;
  if(v2<0){const q=clE(a.u/a.wd),e=1-(1-q)*(1-q)*(1+.0*q),x=x0+a.dx*(1-e),on=a.u<a.wd;r=on?0:smE(v1/a.r);VI.villageois(X,x,Q.y,vs,t,{id:'a'+i,k:i,drap:D.drap,ph:(a.dx*e)/(22*vs)*Math.PI,still:on?1-smE((1-q)*7):1,a:clE(a.u/.18),fl:1-smE(v1/Math.max(.1,a.r)),crouch:r*.6})}
  HZ=0;if(v2<0)return 0;puff(Q.x-20,Q.y,clE(g*1.3),Q.s*1.3);return Math.max(g,.001)}
/* le réseau : racines tendues entre eux, fil du bois, arête de lune ; il se soulève quand un sort part */
const RZ={};
LB.mem.set('c3-reseau',{uses:['p1'],free:()=>{if(RZ.cv)LB.mem.zero(RZ.cv);RZ.cv=null;RZ.key=RZ.vu=null}});
function web(t,tellK,rg,ids0){LB.mem.use('c3-reseau');const ids=ids0.slice().sort((a,b)=>SL[a].x-SL[b].x);
  const FA=new Map(),wk=enFin(1)?FIN1.reseau(t):ENT1.on()?ENT1.reseau(t):1,rac=(P,w0,w1,hz)=>{if(wk<1){P=P.slice(0,Math.ceil(P.length*wk));if(P.length<3)return;const w=.35+.65*wk;w0*=w;w1*=w}let g=FA.get(hz);if(!g)FA.set(hz,g=[]);g.push([P,u=>{const w=mixE(w0,w1,u)/2*(1+.1*Math.sin(u*19+w0));return[w,w]}])};
  for(let n=0;n<ids.length;n++)for(let m=n+1;m<ids.length;m++){const A=SL[ids[n]],B=SL[ids[m]],sd=ids[n]*7+ids[m];if(Math.hypot(A.x-B.x,(A.y-B.y)*2.4)>=190)continue;const P=[],up=tellK*(20+RN(sd)*16);
    for(let i=0;i<=12;i++){const u=i/12,ar=Math.sin(u*Math.PI);P.push([mixE(A.x-10,B.x-14,u)+Math.sin(u*8+sd)*5*ar,mixE(A.y,B.y,u)+3-ar*up*(.8+.2*Math.sin(t*6+sd+i*.4))-Math.abs(Math.sin(u*7+sd))*3+Math.sin(u*5+sd)*3*ar])}
    rac(P,11*(A.s+B.s)/2,4.5,Math.max(0,(488-Math.min(A.y,B.y))/150)*.5)}
  for(const i of ids){const Q=SL[i];if(Q.y>505)continue;const P=[];for(let j=0;j<=9;j++){const u=j/9;P.push([Q.x+10+u*92,Q.y+2+Math.sin(u*6+i)*3-Math.sin(u*3.1)*(4+tellK*12)])}rac(P,8,2,.35)}
  const peint=()=>{for(const [hz,L]of FA){HZ=hz;EG.faisceau(X,L,EG.BOIS,{r:1.3})}HZ=0};
  /* rien ne bouge dans le réseau tant qu'aucun sort ne part : une image à la taille exacte de l'écran, refaite si la vue ou la bande change */
  const m=X.getTransform(),key=[m.a,m.d,m.e,m.f,ids.join()].join('|');if(wk<=0)return;if(wk<1||tellK||m.b||m.c||key!==RZ.vu){RZ.vu=key;peint()}else{if(RZ.key!==key){RZ.key=key;const x0=Math.max(0,Math.floor(400*m.a+m.e)),y0=Math.max(0,Math.floor(380*m.d+m.f)),x1=Math.min(X.canvas.width,Math.ceil(1000*m.a+m.e)),y1=Math.min(X.canvas.height,Math.ceil(530*m.d+m.f)),cv=RZ.cv||(RZ.cv=document.createElement('canvas'));cv.width=Math.max(1,x1-x0);cv.height=Math.max(1,y1-y0);RZ.x=x0;RZ.y=y0;const X0=X;X=cv.getContext('2d');X.setTransform(m.a,0,0,m.d,m.e-x0,m.f-y0);peint();X=X0}X.save();X.setTransform(1,0,0,1,0,0);X.drawImage(RZ.cv,RZ.x,RZ.y);X.restore()}
  if(rg>.05){X.save();X.globalAlpha*=rg*(.5+.4*beat(t));X.strokeStyle='#b9cf5a';X.lineWidth=1.6;X.lineCap='round';X.beginPath();for(const L of FA.values())for(const [P]of L)P.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();X.restore()}}
const puff=(x,y,u,s)=>{if(u<=0||u>=1)return;for(let i=0;i<7;i++){const a=i*.9+RN(i)*2,d=ez(u)*(26+RN(i+4)*34)*s,sg=Math.cos(a),r=(5+u*11)*s*(.7+RN(i+9)*.5);X.save();X.globalAlpha*=.5*(1-u)*(1-u*.3);X.fillStyle='#1d2a1c';X.beginPath();X.ellipse(x+sg*d,y-u*16*s-RN(i+2)*8*s,r*1.3,r,0,0,TAU);X.fill();X.fillStyle='#56683f';X.beginPath();X.ellipse(x+sg*d+r*.2,y-u*16*s-RN(i+2)*8*s-r*.3,r*.8,r*.55,0,0,TAU);X.fill();X.restore()}};
/* sous le texte de la phase (LB.prep) : toutes les pièces d'avance, l'entrée n'a plus rien à cuire */
const egaresPrets=function*(){for(let i=0;i<2000&&!(PREP.plein&&EG.M.size);i++){const m=S.mode;S.mode='intro';try{prepare(gt)}finally{S.mode=m}yield}};
/* cuisson d'avance : pendant l'entrée, puis au début du combat, les pièces des neuf égarés, de leurs villageois et des sorts sont préparées une à une (PREP.ms par image, pour ne pas saccader) ;
   refaite si la taille de l'écran change ou si les calques ont été libérés */
const PREP={ms:5,k:0,n:0,plein:false};
function prepare(t){const K=ctxMain.canvas.width/W,G0=P1.groups[0],ordre=G0.concat([0,1,2,3,4,5,6,7,8].filter(i=>!G0.includes(i)));
  if(PREP.k!==K||PREP.plein&&!EG.M.size){PREP.k=K;PREP.n=0;PREP.plein=false}if(PREP.plein)return;
  const t1=performance.now()+PREP.ms;while(PREP.n<=ordre.length){const n=PREP.n,i=ordre[n],reste=t1-performance.now();if(reste<=0)return;
    if(!EG.amorce(reste,()=>{X.scale(K,K);if(i==null){SO.amorce();return}const Q=SL[i],r=K*Q.s*SZ[i]*EKH*(S.mode==='intro'&&n<G0.length?1.25:1);HZ=hzE(Q);
      for(const o of[{},{tw:.5,rage:1,mo:.99},{tw:.5,rage:1}])EG.egare(Object.assign({id:i,k:i,t,res:r},o));
      if(i>2&&i<6){for(const nb of[1,2])for(const o of[{},{tw:.5,rage:1}])EG.egare(Object.assign({id:i,k:i,t,res:r,nb},o));const z=HZ;HZ=0;EG.EB.cuire(i,Q.s*SZ[i]*EKH);HZ=z}
      villageois(X,0,0,Q.s*1.25*.98,t,{id:'p'+i,k:i,drap:EG.N9[i].drap,still:1,ph:0})}))return;
    PREP.n++}
  PREP.plein=true}
