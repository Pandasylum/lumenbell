/* ===== Clocher, les deux rages : l'esprit le prend à bras-le-corps. Rien ne bouge sans une main ou un choc qui le pousse. ===== */
{const {TAU,W,H,cl,sm,eo,w,lp,HZ,sec,bouffee,brume,braises,corps,nuit,coup}=LB.grands,PI=Math.PI,PIERRE=['#4a4478','#8d86b8','#e8e2f6'],ECL=['#2a2348','#4c4670','#8d86b8','#b9b2dd'];
/* une pose du corps libre (repère du Colosse) mêlée à celle du jeu : k = part */
const mele=(p,g,k)=>{if(k<=0)return;for(const f in g){const a=p[f],b=g[f];if(f==='k')continue;if(typeof b==='number')p[f]=lp(typeof a==='number'?a:0,b,k);else p[f]=b.map((x,i)=>lp(a&&a[i]!=null?a[i]:x*(i===2&&(f==='kf'||f==='kn')?0:1),x,k))}};
const vers=(u,x0)=>q=>[(q[0]-x0)/C3,(q[1]-DECK)/C3];
/* la poussière et les pierres d'un choc au sol en (x, DECK) */
const souffle=(c,u,h,x,F,sd)=>{const d=u-h;if(d<0||d>2.2)return;k3shards(c,x,DECK-4,d,Math.round(40*F),ECL,560*F,sd,DECK+6);braises(c,x,DECK-10,d,26,380*F,sd+3,-1.57,2.4,1,'#fff0c2');for(let i=0;i<Math.round(12*F);i++){const s=i%2?1:-1,vx=s*(50+290*HZ(i,sd+1)),vy=-(300+380*HZ(i,sd+2))*F,r=8+14*HZ(i,sd+4),T=-vy/620,q=Math.min(d,T),X=x+s*26+vx*q,y=d<T?DECK+vy*d+620*d*d:DECK+6-r*.3;c.save();c.globalAlpha*=1-w(d,1.7,2.2);CFK.dg.pierre2(c,X,y-r*.2,r/11,q*(4+7*HZ(i,sd+5))*s,i);c.restore()}
 brume(c,[x-420,DECK-200,x+420,DECK+110],g=>{for(let i=0;i<22;i++){const q=(d-.04*HZ(i,sd))/(1+1.1*HZ(i,sd+3));if(q<=0||q>=1)continue;const s=i%2?1:-1,D=(40+250*HZ(i,sd+5))*F*eo(q*1.4),y=DECK+6-(4+34*HZ(i,sd+7))*eo(q)*F,R=(16+24*HZ(i,sd+6))*F*(.5+eo(q));g.globalAlpha=.42*Math.min(1,q*16)*(1-sm(w(q,.3,1)));g.drawImage(bouffee(PIERRE,i%4),x+s*D-R*1.4,y-R*.8,2.8*R,1.6*R)}g.globalAlpha=1})};
/* ---------- rage 1 : la chaîne ----------
   La crosse de l'esprit accroche la chaîne qu'il porte en travers du torse. Il tire : le Colosse part la tête la première et s'écrase dans les dalles. Il le relève par la chaîne, et recommence. */
const T1={prend:.86,imp:1.2,leve:1.74,imp2:2.06,lache:2.5,fin:3.7};
const E1={K:2.2,sol:DECK+4,L:78,ne:[.04,.38],part:[2.5,3.1],cour:.1,cles:[[0,20,-104,-1.4,0,.3,1,190],[.32,8,-104,-2.1,-.14,.9,2,214],[.62,30,-108,-1.0,.1,1,3,340],[.86,48,-96,-.06,.26,1.6,3,412],[.96,40,-92,.02,.02,1,1,404],[1.2,16,-64,.52,-.2,1.8,-5,322,1],[1.42,18,-62,.5,-.16,.8,1.4,318],[1.74,26,-112,-.42,-.1,1,2,334],[1.82,26,-114,-.42,-.12,1,2,334],[2.06,20,-58,.56,.16,2,-5,312,1],[2.4,22,-60,.5,.12,.6,1.4,308],[2.8,28,-100,-1.2,0,.4,1,290],[9,28,-100,-1.4,0,.3,1,280]]};
const SOL1={hx:18,hy:34,b:-.62,v:-.5,a:-.56,te:.34,ja:16,F:[34,-44,-1],kf:[-24,-33,1],P:[122,-44,-1.02],kn:[56,-33,1],H:[-196,-26],ho:.8,N:[-96,-24],no:.8},
 HAUT={hx:14,hy:44,b:-.12,v:-.2,a:-.24,te:.5,ja:18,F:[30,-44,-1],kf:[-30,-33,1],P:[118,-44,-1.02],kn:[54,-33,1],H:[-120,-90],ho:1,N:[70,-110],no:1},
 VA={hx:-10,hy:26,b:-.34,v:-.36,a:-.42,te:.1,ja:15,H:[-170,-120],ho:1,N:[-30,-70],no:1};
const cles=(L,u)=>{let i=0;while(i<L.length-2&&u>=L[i+1][0])i++;const A=L[i],B=L[i+1],q=w(u,A[0],B[0]);return[A,B,B[2]==='i'?q*q*q:B[2]==='o'?eo(q):sm(q)]};
const pose=(L,u,p)=>{const[A,B,q]=cles(L,u),ka=A[1]?1:0,kb=B[1]?1:0;if(A[1]&&B[1]){const g={};for(const f in{...A[1],...B[1]}){const a=A[1][f]==null?p[f]:A[1][f],b=B[1][f]==null?p[f]:B[1][f];g[f]=typeof b==='number'?lp(a||0,b,q):b.map((x,i)=>lp(a?a[i]:x,x,q))}mele(p,g,1)}else mele(p,A[1]||B[1]||{},lp(ka,kb,q))};
const plus=(A,B)=>({...A,...B});
const P1=[[0,0],[T1.prend+.04,0],[T1.imp-.1,VA,'i'],[T1.imp,SOL1,'i'],[T1.imp+.07,plus(SOL1,{hy:28,te:.6,b:-.56}),'o'],[T1.imp+.2,SOL1],[1.46,SOL1],[T1.leve,HAUT],[1.84,plus(HAUT,{te:.2,a:-.1})],[T1.imp2,plus(SOL1,{te:.2,hy:38}),'i'],[T1.imp2+.07,plus(SOL1,{hy:30,te:.56,b:-.54}),'o'],[T1.imp2+.22,plus(SOL1,{hy:38})],[2.75,plus(SOL1,{hy:38,te:.44})],[3.3,plus(HAUT,{te:.24,H:[-130,-26],N:[60,-30],ja:10})],[4.3,0]];
CFK.plaies=()=>CFK.k==='masse2'?(CFK.uu>=T2.imp?[0,1,2,3]:[0,1,2]):CFK.k==='cloche'?(window.__DV||CFK.uu>=CFK.cloche.TB?[0,1,2,3]:[0,1,2]):CFK.uu>=T1.imp?[0,1,2]:[0,1];ESP.LW=900;
CFK.tire=q=>{if(CFK.k!=='masse')return null;const u=CFK.uu;if(u<T1.prend-.02||u>T1.lache)return null;const b=ESP.bout(E1,u,-4),x0=COL3.f.x0,t=[(b[0]-x0)/C3,(b[1]-DECK)/C3],k=1-sm(w(u,T1.lache-.14,T1.lache));return[lp(q[0],t[0],k),lp(q[1],t[1],k)]};
CFK.masse={T:T1,combat:v=>v<T1.imp?v/T1.imp:v-T1.imp+1,pose(u){const D=K3_DOS,V=CFK.uu,h=k3keys(Math.min(V,2),[[0,D],[.3,{...D,lean:-.06,tete:-.1,drop:4,jaw:7,yeux:1}],[.8,{...D,lean:.08,tete:.16,drop:8,plie:.3,off:[-30,-10],nn:[24,-20],jaw:9,yeux:1}],[2,{...D,jaw:9,yeux:1}]]),o=V<3.7?h:{...D};o.yeux=1;o.flash=0;o.fissure=.4+.4*cl(sec(V,[T1.imp,T1.imp2],1));{const k=sm(w(V,.9,1.1))*(1-sm(w(V,3,3.9)));o.ws=lp(o.ws==null?1:o.ws,.34,k);o.wa=lp(o.wa||0,-.5,k);o.flm=(o.flm||0)*(1-w(V,.7,1))}o.dx=Math.sin(V*74)*7*cl(sec(V,[T1.imp,T1.imp2],.5));return o},
 libre(p,u){pose(P1,u,p);if(u>T1.prend&&u<3.4){p.dosM=1}},
 corps(c,fn){const u=CFK.uu,e=cl(sec(u,[T1.imp,T1.imp2],1)),k=ESP.vie(E1,u);corps(c,fn,{sombre:.3*k*(1-.6*e),nuit:'10,8,34',bord:[-4,2,'#ffdc98',Math.max(e*.8,.5*k)],z:[330,-60,1110,DECK+60],dedans:()=>{}})},
 derriere(c){const u=CFK.uu;ESP.nuit(c,u,E1,.36);if(!(u>.72&&u<T1.lache))ESP.corps(c,u,E1)},
 /* devant le Colosse, derrière le Veilleur */milieu(c){const u=CFK.uu;if(u>.72&&u<T1.lache)ESP.corps(c,u,E1)},
 devant(c){const u=CFK.uu,b=ESP.bout(E1,u);
  /* la crosse passe devant lui quand elle tient la chaîne */
  [T1.prend].forEach(h=>{const d=u-h;if(d>=0&&d<.6){EL.traits(c,b,d,14,420,7,-.3,2,['#ffd27a','#fffdf0']);k3shards(c,b[0],b[1],d,10,['#cfd8ff','#8d86b8','#fff0c2'],260,19,DECK+5)}});
  const X=HX();souffle(c,u,T1.imp,X,1,31);souffle(c,u,T1.imp2,X-6,1.25,57);{const M=PLAIES.morceaux();if(M)PLAIES.vole(c,M[3],[X+20,DECK-30],[-210,-430],11,DECK+16,u-T1.imp,1.15)}[T1.imp,T1.imp2].forEach((h,n)=>{const d=u-h;if(d>=0&&d<.8)for(const g of[-1,1])EL.traits(c,[X+g*30,DECK-8],d,[26,34][n],[700,840][n],n*7+21+g,-1.57+g*.9,1.1,['#ffd27a','#fffdf0'])})},
 cam(c){const u=CFK.uu,e=cl(sec(u,[T1.imp,T1.imp2],1)),k=sm(w(u,.7,1.15))*(1-sm(w(u,2.6,3.6))),z=1+.1*k+.05*e;c.translate(480+Math.sin(u*83)*8*e,270+Math.cos(u*71)*9*e);c.scale(z,z);c.translate(-lp(480,Math.max(480/z,Math.min(960-480/z,540)),k),-lp(270,540-270/z,k))}};
const HX=()=>COL3.k?COL3.k.tete[0]:600;
/* ---------- rage 2 (Difficile) : la masse ----------
   La crosse de l'esprit passe derrière son épaule, accroche sa masse par le manche et la lui arrache du dos. Un grand tour de bras, et elle s'abat sur son épaule et la broie. Il s'écroule dessous ; elle reste là où elle est tombée, il la ramasse en se relevant. */
const T2={prend:.74,arr:.9,imp:1.46,lache:1.74,saisit:3,range:3.9};
const E2={K:2.2,sol:DECK+4,L:78,ne:[.04,.36],part:[1.95,2.5],cour:.1,cles:[[0,20,-104,-1.4,0,.3,1,190],[.4,30,-124,-1.7,-.04,1,2,380],[.74,50,-128,-.62,.3,1.6,3,500],[.9,34,-124,-1.0,.02,1,2,468],[1.14,2,-122,-2.7,-.2,1.6,3,396],[1.24,2,-122,-2.8,-.22,1.4,3,392],[1.46,44,-112,.08,.3,2,-5,378,1],[1.58,44,-78,.4,.42,1.6,-2,384],[1.75,44,-76,.42,.42,.8,1.4,384],[2.2,30,-100,-1.2,.02,.4,1,404],[9,30,-100,-1.4,0,.3,1,404]]};
const TO={hx:-30,hy:58,b:-.24,v:-.2,a:-.22,te:-.3,ja:17,F:[-104,-40,-.5],kf:[-86,-30,1],P:[104,-34,-.4],kn:[70,-58,.6],H:[-190,-26],ho:.7,N:[-50,-60],no:1},
 P2_=[[0,0],[T2.prend,0],[T2.arr,{hx:-6,hy:12,b:.02,v:.08,a:.1,te:.2,ja:14,N:[120,-250],no:1,H:[-150,-170],ho:1}],[1.3,{hx:4,hy:14,b:.02,v:.06,a:.06,te:.3,ja:12,N:[96,-150],no:1,H:[-130,-190],ho:1}],[T2.imp,{hx:0,hy:18,b:.02,v:.04,a:.02,te:.26,ja:12,H:[-130,-180],ho:1}],[T2.imp+.09,plus(TO,{hy:66,a:-.4,te:-.02}),'o'],[T2.imp+.3,TO],[2.8,plus(TO,{te:-.18})],[T2.saisit,plus(TO,{H:[-170,-34],ho:0,hy:84})],[4.5,0]];
const enMain=u=>u>=T2.saisit&&u<T2.range,DOS=()=>[COL3.k.enclume[0]-19*C3,COL3.k.enclume[1]-68*C3,-1.08];
const tenue_=u=>{const h=ESP.main(E2,u),b=ESP.bout(E2,u,-2);return[b[0],b[1],Math.atan2(b[1]-h[1],b[0]-h[0])]};
const dessous=u=>u<.85||u>3.62;
const MA_=u=>{/* où est la masse : au bout de la crosse, à terre, dans sa main */if(u<T2.lache){const b=tenue_(u),q=sm(w(u,T2.prend,T2.arr)),D=DOS();return[lp(D[0],b[0],q),lp(D[1],b[1],q),lp(D[2],b[2],q)]}const b=tenue_(T2.lache),S=[b[0],DECK-22,.1],f=w(u,T2.lache,T2.lache+.12);if(u<T2.saisit)return[lp(b[0],S[0],f),lp(b[1],S[1],f*f),lp(b[2],S[2],f)];const q=sm(w(u,T2.saisit,T2.range)),D=DOS();return[lp(S[0],D[0],q)-20*Math.sin(PI*q),lp(S[1],D[1],q)-150*Math.sin(PI*q)*q+76*sm(w(q,.1,.5))*(1-sm(w(q,.8,1))),lp(S[2],D[2]-0,q)]};
const masseDe=(c,u)=>{const m=MA_(u);c.save();c.translate(m[0],m[1]);c.rotate(m[2]);c.scale(C3,C3);COLOSSE.marteauSeul(c);c.restore()};
CFK.masse2={T:T2,tenue:u=>u>=T2.prend&&u<T2.range,combat:v=>v<T2.imp?v/T2.imp:v-T2.imp+1,
 pose(){const D=K3_DOS,V=CFK.uu,o=k3keys(Math.min(V,2),[[0,D],[.3,{...D,lean:-.06,tete:-.1,drop:4,jaw:7,yeux:1}],[.7,{...D,lean:.06,tete:-.3,drop:6,plie:.2,off:[-40,-40],nn:[24,-20],jaw:12,yeux:1}],[2,{...D,jaw:9,yeux:1}]]);o.yeux=1;o.flash=0;o.fissure=.4+.4*cl(sec(V,[T2.imp],1));o.dx=Math.sin(V*74)*7*cl(sec(V,[T2.arr-.1,T2.imp],.6));return o},
 libre(p,u){pose(P2_,u,p);if(this.tenue(u)){p.dosM=0;p.ham=null}if(u>T2.saisit-.35&&u<T2.range+.1){const k=sm(w(u,T2.saisit-.35,T2.saisit))*(1-sm(w(u,T2.range-.1,T2.range+.1))),m=MA_(u),x0=COL3.f.x0,l=u<T2.saisit?70:lp(70,96,w(u,T2.saisit,T2.range)),q=[(m[0]-Math.cos(m[2])*l-x0)/C3,(m[1]-Math.sin(m[2])*l-DECK)/C3];p.N=[lp(p.N[0],q[0],k),lp(p.N[1],q[1],k)];p.no=lp(p.no||.4,0,k);p.ng=lp(p.ng||0,1,k);/* il la relève : son poing se referme sur le manche, par-dessus */if(u>=T2.saisit&&u<T2.range){p.ham={x:(m[0]-x0)/C3,y:(m[1]-DECK)/C3,a:m[2]};p.hamDer=dessous(u);p.hamAv=!p.hamDer;p.nDev=!p.hamDer;p.ng=1}}},
 corps(c,fn){const u=CFK.uu,e=cl(sec(u,[T2.imp],1)),k=ESP.vie(E2,u);corps(c,fn,{sombre:.3*k*(1-.6*e),nuit:'10,8,34',bord:[-4,2,'#ffdc98',Math.max(e*.8,.5*k)],z:[330,-60,1110,DECK+60],dedans:()=>{}})},
 derriere(c){const u=CFK.uu;ESP.nuit(c,u,E2,.36);if(u<.5||u>=T2.lache)ESP.corps(c,u,E2);if(this.tenue(u)&&u<T2.saisit&&dessous(u))masseDe(c,u)},
 milieu(c){const u=CFK.uu;if(u>=.5&&u<T2.lache)ESP.corps(c,u,E2)},
 devant(c){const u=CFK.uu;
  if(this.tenue(u)&&u<T2.saisit&&!dessous(u)){for(let i=5;i>0;i--){const t=u-i*.012;if(t>1.24&&u<T2.imp+.04&&t<T2.imp){c.save();c.globalAlpha*=.1*(6-i)/2;masseDe(c,t);c.restore()}}masseDe(c,u);
   /* sa main se referme par-dessus le manche : c'est lui qui la tient */if(u>=T2.arr-.06&&u<T2.lache){const h=ESP.main(E2,u);c.save();c.beginPath();c.ellipse(h[0],h[1],26,24,0,0,TAU);c.clip();ESP.corps(c,u,E2);c.restore()}}
  {const d=u-T2.prend,D=MA_(T2.prend);if(d>=0&&d<1.2){EL.traits(c,D,d,20,520,11,-2.2,2,['#ffd27a','#fffdf0']);k3shards(c,D[0],D[1],d,16,['#2c1534','#6a3050','#cfd8ff'],360,17,DECK+5)}}
  const d=u-T2.imp,m=MA_(T2.imp),a=m[2],q=[m[0]+Math.cos(a)*10,m[1]+26];if(d>=0){k3shards(c,q[0],q[1],d,44,['#2a2348','#4c4670','#6a3050','#8d86b8'],620,71,DECK+6);braises(c,q[0],q[1],d,36,430,73,-.9,2.4,1.1,'#fff0c2');EL.traits(c,q,d,46,860,75,-1.4,3.4,['#ffd27a','#fffdf0']);const M=PLAIES.morceaux();if(M)PLAIES.vole(c,M[4],q,[-260,-360],-8,DECK+20,d,1.05);souffle(c,u,T2.imp+.1,q[0],.9,91)}},
 cam(c){const u=CFK.uu,e=Math.max(.5*cl(sec(u,[T2.prend],1)),cl(sec(u,[T2.imp],1))),k=sm(w(u,1.2,1.45))*(1-sm(w(u,2.4,3.4))),z=1+.09*k+.05*e;c.translate(480+Math.sin(u*83)*9*e,270+Math.cos(u*71)*10*e);c.scale(z,z);c.translate(-lp(480,Math.max(480/z,Math.min(960-480/z,560)),k),-lp(270,540-270/z,k))}};
/* le Veilleur guide */
CFK.masse.GU={E:E1,C:[T1.imp,T1.imp2]};CFK.masse2.GU={E:E2,C:[T2.imp]};
}
