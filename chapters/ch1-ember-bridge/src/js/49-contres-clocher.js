/* ===== les contres de rage et d'ultime du Clocher (planche docs/planches/contres-finaux-suite.html, validée le 25 décembre 2026) : trois scènes de plus dans RIP (29-contres-pont.js).
   masse : la rage ; l'esprit le prend par la chaîne de son torse et l'écrase deux fois, la tête dans les dalles · masse2 : la rage 2 (Difficile) ; il lui arrache sa masse du dos et la lui abat sur l'épaule
   cloche : l'ultime ; la grande cloche sonne, l'esprit dresse une cloche de lumière qui tombe sur le Colosse et vibre trois fois ; elle continue dans la fin (49-p3-fin.js : u = le dernier coup + le temps de la fin).
   La dernière rage de sa première vie, celle qui le ramène à la vie (49-p3-vie.js), garde la foudre.
   Ce qui est cassé reste : plaies (27-plaies.js), sommet abîmé (DEGATS, 43-p3-degats.js), morceaux sur les dalles (RIP.auSol). ===== */
/* choc : le coup, le dégât · pose : le Colosse a repris sa garde, il peut attaquer · fin : plus rien ne bouge (s depuis le départ du contre)
   masse : prend la chaîne, choc et second coup choc2, leve, lache · masse2 : prend et arrache la masse, lache ; le Colosse la saisit et la range
   cloche : sonne, les deux volées ; trait de lumière ; recule, son élan ; prend, la cloche de lumière se forme ; tombe ; coups, ses trois vibrations ; part, l'esprit s'en va */
Object.assign(RIP_T,{masse:{prend:.86,choc:1.2,leve:1.74,choc2:2.06,lache:2.5,pose:4.3,fin:4.3},masse2:{prend:.74,arr:.9,choc:1.46,lache:1.74,saisit:3,range:3.9,pose:4.5,fin:4.5},
 cloche:{sonne:[.56,.95],trait:[.04,.32],recule:[.3,.46],prend:[1.1,1.7],tombe:2.05,coups:[2.5,3.06,3.62],choc:3.62,part:[4.12,4.77],fini:9}});
/* tenu : l'état « contre » après le coup (s) ; il enchaîne sur « touché », comme les autres contres */
for(const k of['masse','masse2','cloche'])R_CN[k]={hit:RIP_T[k].choc,end:RIP_T[k].choc+.9};
/* quel contre pour la rage du palier lv : la rage 2 du Difficile, l'ultime de sa seconde vie, ou la première rage */
const contreRage=lv=>lv===55?'masse2':lv===1?R.healed?'cloche':'bolt':'masse',cnRage=k=>k==='bolt'||!!RIP_T[k];
(()=>{const {cl,sm,eo,w,lp,HZ,TAU,sec,bouffee,brume,braises,nuit,coup}=LB.grands,FX=LB.fx,ESP=LB.esprit,PI=Math.PI,PIERRE=['#4a4478','#8d86b8','#e8e2f6'],ECL=['#2a2348','#4c4670','#8d86b8','#b9b2dd'];
/* un coup du chapitre : secousse coupée en mouvement réduit ou par le réglage */
const secoue=RIP.secoue;
/* le corps, assombri par la nuit de l'esprit et bordé d'or ; sans effet, dessiné tout droit */
const corpsR=(c,u,E,C,fn)=>{const e=cl(sec(u,C,1)),k=ESP.vie(E,u);if(k<=.01&&e<.03)return fn(c);LB.grands.corps(c,fn,{sombre:.3*k*(1-.6*e),nuit:'10,8,34',bord:[-4,2,'#ffdc98',Math.max(e*.8,.5*k)],z:[330,-60,1110,DECK+60]})};
/* une pose du corps libre (repère du Colosse) mêlée à celle du jeu : k = part */
const mele=(p,g,k)=>{if(k<=0)return;for(const f in g){const a=p[f],b=g[f];if(f==='k')continue;if(typeof b==='number')p[f]=lp(typeof a==='number'?a:0,b,k);else p[f]=b.map((x,i)=>lp(a&&a[i]!=null?a[i]:x*(i===2&&(f==='kf'||f==='kn')?0:1),x,k))}};
/* la poussière et les pierres d'un choc au sol en (x, DECK) */
const souffle=(c,u,h,x,F,sd)=>{const d=u-h;if(d<0||d>2.2)return;k3eclats(c,x,DECK-4,d,Math.round(40*F),ECL,560*F,sd,DECK+6);braises(c,x,DECK-10,d,26,380*F,sd+3,-1.57,2.4,1,'#fff0c2');for(let i=0;i<Math.round(12*F);i++){const s=i%2?1:-1,vx=s*(50+290*HZ(i,sd+1)),vy=-(300+380*HZ(i,sd+2))*F,r=8+14*HZ(i,sd+4),T=-vy/620,q=Math.min(d,T),X=x+s*26+vx*q,y=d<T?DECK+vy*d+620*d*d:DECK+6-r*.3;c.save();c.globalAlpha*=1-w(d,1.7,2.2);LB.pierre.vole(c,i+sd,X,y-r*.2,q*(4+7*HZ(i,sd+5))*s,r*.9);c.restore()}
 brume(c,[x-420,DECK-200,x+420,DECK+110],g=>{for(let i=0;i<22;i++){const q=(d-.04*HZ(i,sd))/(1+1.1*HZ(i,sd+3));if(q<=0||q>=1)continue;const s=i%2?1:-1,D=(40+250*HZ(i,sd+5))*F*eo(q*1.4),y=DECK+6-(4+34*HZ(i,sd+7))*eo(q)*F,R=(16+24*HZ(i,sd+6))*F*(.5+eo(q));g.globalAlpha=.42*Math.min(1,q*16)*(1-sm(w(q,.3,1)));g.drawImage(bouffee(PIERRE,i%4),x+s*D-R*1.4,y-R*.8,2.8*R,1.6*R)}g.globalAlpha=1})};
/* ---------- rage 1 : la chaîne ----------
   La crosse de l'esprit accroche la chaîne qu'il porte en travers du torse. Il tire : le Colosse part la tête la première et s'écrase dans les dalles. Il le relève par la chaîne, et recommence. */
const T1=RIP_T.masse;
const E1={pas:{ar:[168,[.22,.41,293,9],[.58,.77,389,8],[.96,1.14,254,6]],av:[219,[.36,.57,420,9],[.68,.84,490,7],[.96,1.15,359,5],[1.82,2.02,385,8],[2.38,2.65,325,5]],plie:[[0,1],[.3,4],[.6,2],[.86,5],[1.2,10],[1.5,6],[1.8,2],[2.06,10],[2.4,6],[2.8,1]]},K:2.2,sol:DECK+4,L:78,ne:[.04,.38],part:[2.5,3.1],cour:.1,cles:[[0,20,-104,-1.4,0,.3,1,190],[.32,8,-104,-2.1,-.14,.9,2,214],[.62,30,-108,-1.0,.1,1,3,340],[.86,48,-96,-.06,.26,1.6,3,412],[.96,40,-92,.02,.02,1,1,404],[1.2,16,-64,.52,-.2,1.8,-5,322,1],[1.42,18,-62,.5,-.16,.8,1.4,318],[1.74,26,-112,-.42,-.1,1,2,334],[1.82,26,-114,-.42,-.12,1,2,334],[2.06,20,-58,.56,.16,2,-5,312,1],[2.4,22,-60,.5,.12,.6,1.4,308],[2.8,28,-100,-1.2,0,.4,1,290],[9,28,-100,-1.4,0,.3,1,280]]};
const SOL1={hx:18,hy:34,b:-.62,v:-.5,a:-.56,te:.34,ja:16,F:[34,-44,-1],kf:[-24,-33,1],P:[122,-44,-1.02],kn:[56,-33,1],H:[-196,-26],ho:.8,N:[-96,-24],no:.8},
 HAUT={hx:14,hy:44,b:-.12,v:-.2,a:-.24,te:.5,ja:18,F:[30,-44,-1],kf:[-30,-33,1],P:[118,-44,-1.02],kn:[54,-33,1],H:[-120,-90],ho:1,N:[70,-110],no:1},
 VA={hx:-10,hy:26,b:-.34,v:-.36,a:-.42,te:.1,ja:15,H:[-170,-120],ho:1,N:[-30,-70],no:1};
const cles=(L,u)=>{let i=0;while(i<L.length-2&&u>=L[i+1][0])i++;const A=L[i],B=L[i+1],q=w(u,A[0],B[0]);return[A,B,B[2]==='i'?q*q*q:B[2]==='o'?eo(q):sm(q)]};
const pose=(L,u,p)=>{const[A,B,q]=cles(L,u),ka=A[1]?1:0,kb=B[1]?1:0;if(A[1]&&B[1]){const g={};for(const f in{...A[1],...B[1]}){const a=A[1][f]==null?p[f]:A[1][f],b=B[1][f]==null?p[f]:B[1][f];g[f]=typeof b==='number'?lp(a||0,b,q):b.map((x,i)=>lp(a?a[i]:x,x,q))}mele(p,g,1)}else mele(p,A[1]||B[1]||{},lp(ka,kb,q))};
/* arête du parapet enneigé du premier plan : rien de l'esprit ne passe devant */const BORD=452;
const plus=(A,B)=>({...A,...B});
const P1=[[0,0],[T1.prend+.04,0],[T1.choc-.1,VA,'i'],[T1.choc,SOL1,'i'],[T1.choc+.07,plus(SOL1,{hy:28,te:.6,b:-.56}),'o'],[T1.choc+.2,SOL1],[1.46,SOL1],[T1.leve,HAUT],[1.84,plus(HAUT,{te:.2,a:-.1})],[T1.choc2,plus(SOL1,{te:.2,hy:38}),'i'],[T1.choc2+.07,plus(SOL1,{hy:30,te:.56,b:-.54}),'o'],[T1.choc2+.22,plus(SOL1,{hy:38})],[2.75,plus(SOL1,{hy:38,te:.44})],[3.3,plus(HAUT,{te:.24,H:[-130,-26],N:[60,-30],ja:10})],[4.3,0]];
const masse={E:E1,C:[T1.choc,T1.choc2],
 /* la pose debout du jeu, sous le corps libre */
 pose(V){const D=K3_DOS,h=k3keys(Math.min(V,2),[[0,D],[.3,{...D,lean:-.06,tete:-.1,drop:4,jaw:7,yeux:1}],[.8,{...D,lean:.08,tete:.16,drop:8,plie:.3,off:[-30,-10],nn:[24,-20],jaw:9,yeux:1}],[2,{...D,jaw:9,yeux:1}]]),o=V<3.7?h:{...D};o.yeux=1;o.flash=0;o.fissure=.4+.4*cl(sec(V,[T1.choc,T1.choc2],1));{const k=sm(w(V,.9,1.1))*(1-sm(w(V,3,3.9)));o.ws=lp(o.ws==null?1:o.ws,.34,k);o.wa=lp(o.wa||0,-.5,k);o.flm=(o.flm||0)*(1-w(V,.7,1))}o.dx=(reduce?0:Math.sin(V*74)*7)*cl(sec(V,[T1.choc,T1.choc2],.5));return o},
 /* le corps libre (27-gestes.js), et la chaîne de son torse, tendue jusqu'à la crosse */
 libre(p,u,vers){pose(P1,u,p);if(u<T1.prend-.02||u>T1.lache)return;const t=vers(ESP.bout(E1,u,-4)),k=1-sm(w(u,T1.lache-.14,T1.lache));p.tire=q=>[lp(q[0],t[0],k),lp(q[1],t[1],k)]},
 corps:(c,fn,u)=>corpsR(c,u,E1,masse.C,fn),
 derriere(c,u){ESP.nuit(c,u,E1,.36);if(!(u>.72&&u<T1.lache))ESP.corps(c,u,E1)},
 /* devant le Colosse, derrière le Veilleur */milieu(c,u){if(u>.72&&u<T1.lache)RIP.sousBord(c,BORD,()=>ESP.corps(c,u,E1))},
 devant(c,u){const b=ESP.bout(E1,u);
  /* la crosse passe devant lui quand elle tient la chaîne */
  [T1.prend].forEach(h=>{const d=u-h;if(d>=0&&d<.6){ESP.traits(c,b,d,14,420,7,-.3,2,['#ffd27a','#fffdf0']);k3eclats(c,b[0],b[1],d,10,['#cfd8ff','#8d86b8','#fff0c2'],260,19,DECK+5)}});
  /* où sa tête a frappé, relevé à cette image */if(u<T1.choc)return;const r=R.rip;if(r.X==null)r.X=COL3.k?COL3.k.tete[0]:600;const X=r.X;souffle(c,u,T1.choc,X,1,31);souffle(c,u,T1.choc2,X-6,1.25,57);part(2,[X+20,DECK-30],[-210,-430],11,DECK+16,1.15);[T1.choc,T1.choc2].forEach((h,n)=>{const d=u-h;if(d>=0&&d<.8)for(const g of[-1,1])ESP.traits(c,[X+g*30,DECK-8],d,[26,34][n],[700,840][n],n*7+21+g,-1.57+g*.9,1.1,['#ffd27a','#fffdf0'])})},
 cam(c,u){const e=cl(secoue(u,masse.C)),k=sm(w(u,.7,1.15))*(1-sm(w(u,2.6,3.6))),z=1+.1*k+.05*e;c.translate(480+Math.sin(u*83)*8*e,270+Math.cos(u*71)*9*e);c.scale(z,z);c.translate(-lp(480,Math.max(480/z,Math.min(960-480/z,540)),k),-lp(270,540-270/z,k))}};
/* ---------- rage 2 (Difficile) : la masse ----------
   La crosse de l'esprit passe derrière son épaule, accroche sa masse par le manche et la lui arrache du dos. Un grand tour de bras, et elle s'abat sur son épaule et la broie. Il s'écroule dessous ; elle reste là où elle est tombée, il la ramasse en se relevant. */
const T2=RIP_T.masse2;
const E2={pas:{ar:[168,[.04,.2,298,9],[.26,.47,467,10],[.6,.77,481,7],[.88,1.09,345,6]],av:[219,[.1,.31,415,9],[.42,.69,582,10],[.78,.97,429,6],[1.28,1.42,465,8]],plie:[[0,2],[.4,3],[.74,4],[1.14,6],[1.3,4],[1.46,6],[1.58,10],[1.8,8],[2.2,2]]},K:2.2,sol:DECK+4,L:78,ne:[.04,.36],part:[1.95,2.5],cour:.1,cles:[[0,20,-104,-1.4,0,.3,1,190],[.4,30,-124,-1.7,-.04,1,2,380],[.74,50,-128,-.62,.3,1.6,3,500],[.9,34,-124,-1.0,.02,1,2,468],[1.14,2,-122,-2.7,-.2,1.6,3,396],[1.24,2,-122,-2.8,-.22,1.4,3,392],[1.46,44,-112,.08,.3,2,-5,378,1],[1.58,44,-78,.4,.42,1.6,-2,384],[1.75,44,-76,.42,.42,.8,1.4,384],[2.2,30,-100,-1.2,.02,.4,1,404],[9,30,-100,-1.4,0,.3,1,404]]};
const TO={hx:-30,hy:58,b:-.24,v:-.2,a:-.22,te:-.3,ja:17,F:[-104,-40,-.5],kf:[-86,-30,1],P:[104,-34,-.4],kn:[70,-58,.6],H:[-190,-26],ho:.7,N:[-50,-60],no:1},
 P2_=[[0,0],[T2.prend,0],[T2.arr,{hx:-6,hy:12,b:.02,v:.08,a:.1,te:.2,ja:14,N:[120,-250],no:1,H:[-150,-170],ho:1}],[1.3,{hx:4,hy:14,b:.02,v:.06,a:.06,te:.3,ja:12,N:[96,-150],no:1,H:[-130,-190],ho:1}],[T2.choc,{hx:0,hy:18,b:.02,v:.04,a:.02,te:.26,ja:12,H:[-130,-180],ho:1}],[T2.choc+.09,plus(TO,{hy:66,a:-.4,te:-.02}),'o'],[T2.choc+.3,TO],[2.8,plus(TO,{te:-.18})],[T2.saisit,plus(TO,{H:[-170,-34],ho:0,hy:84})],[4.5,0]];
const DOS=()=>[COL3.k.enclume[0]-19*C3,COL3.k.enclume[1]-68*C3,-1.08];
const tenue_=u=>{const h=ESP.main(E2,u),b=ESP.bout(E2,u,-2);return[b[0],b[1],Math.atan2(b[1]-h[1],b[0]-h[0])]};
const dessous=u=>u<.85||u>3.62;
const MA_=u=>{/* où est la masse : au bout de la crosse, à terre, dans sa main */if(u<T2.lache){const b=tenue_(u),q=sm(w(u,T2.prend,T2.arr)),D=DOS();return[lp(D[0],b[0],q),lp(D[1],b[1],q),lp(D[2],b[2],q)]}const b=tenue_(T2.lache),S=[b[0],DECK-22,.1],f=w(u,T2.lache,T2.lache+.12);if(u<T2.saisit)return[lp(b[0],S[0],f),lp(b[1],S[1],f*f),lp(b[2],S[2],f)];const q=sm(w(u,T2.saisit,T2.range)),D=DOS();return[lp(S[0],D[0],q)-20*Math.sin(PI*q),lp(S[1],D[1],q)-150*Math.sin(PI*q)*q+76*sm(w(q,.1,.5))*(1-sm(w(q,.8,1))),lp(S[2],D[2]-0,q)]};
const masseDe=(c,u)=>{const m=MA_(u);c.save();c.translate(m[0],m[1]);c.rotate(m[2]);c.scale(C3,C3);COLOSSE.marteauSeul(c);c.restore()};
const tenue=u=>u>=T2.prend&&u<T2.range;
const masse2={E:E2,C:[T2.choc],
 pose(V){const D=K3_DOS,o=k3keys(Math.min(V,2),[[0,D],[.3,{...D,lean:-.06,tete:-.1,drop:4,jaw:7,yeux:1}],[.7,{...D,lean:.06,tete:-.3,drop:6,plie:.2,off:[-40,-40],nn:[24,-20],jaw:12,yeux:1}],[2,{...D,jaw:9,yeux:1}]]);o.yeux=1;o.flash=0;o.fissure=.4+.4*cl(sec(V,[T2.choc],1));o.dx=(reduce?0:Math.sin(V*74)*7)*cl(sec(V,[T2.arr-.1,T2.choc],.6));return o},
 libre(p,u,vers){pose(P2_,u,p);if(tenue(u)){p.dosM=0;p.ham=null}if(u>T2.saisit-.35&&u<T2.range+.1){const k=sm(w(u,T2.saisit-.35,T2.saisit))*(1-sm(w(u,T2.range-.1,T2.range+.1))),m=MA_(u),l=u<T2.saisit?70:lp(70,96,w(u,T2.saisit,T2.range)),q=vers([m[0]-Math.cos(m[2])*l,m[1]-Math.sin(m[2])*l]);p.N=[lp(p.N[0],q[0],k),lp(p.N[1],q[1],k)];p.no=lp(p.no||.4,0,k);p.ng=lp(p.ng||0,1,k);/* il la relève : son poing se referme sur le manche, par-dessus */if(u>=T2.saisit&&u<T2.range){{const z=vers(m);p.ham={x:z[0],y:z[1],a:m[2]}};p.hamDer=dessous(u);p.hamAv=!p.hamDer;p.nDev=!p.hamDer;p.ng=1}}},
 corps:(c,fn,u)=>corpsR(c,u,E2,masse2.C,fn),
 derriere(c,u){ESP.nuit(c,u,E2,.36);if(u<.5||u>=T2.lache)ESP.corps(c,u,E2);if(tenue(u)&&u<T2.saisit&&dessous(u))masseDe(c,u)},
 milieu(c,u){if(u>=.5&&u<T2.lache)RIP.sousBord(c,BORD,()=>ESP.corps(c,u,E2))},
 devant(c,u){
  if(tenue(u)&&u<T2.saisit&&!dessous(u)){for(let i=5;i>0;i--){const t=u-i*.012;if(t>1.24&&u<T2.choc+.04&&t<T2.choc){c.save();c.globalAlpha*=.1*(6-i)/2;masseDe(c,t);c.restore()}}masseDe(c,u);
   /* sa main se referme par-dessus le manche : c'est lui qui la tient */if(u>=T2.arr-.06&&u<T2.lache){const h=ESP.main(E2,u);c.save();c.beginPath();c.ellipse(h[0],h[1],26,24,0,0,TAU);c.clip();ESP.corps(c,u,E2);c.restore()}}
  {const d=u-T2.prend,D=MA_(T2.prend);if(d>=0&&d<1.2){ESP.traits(c,D,d,20,520,11,-2.2,2,['#ffd27a','#fffdf0']);k3eclats(c,D[0],D[1],d,16,['#2c1534','#6a3050','#cfd8ff'],360,17,DECK+5)}}
  const d=u-T2.choc,m=MA_(T2.choc),a=m[2],q=[m[0]+Math.cos(a)*10,m[1]+26];if(d>=0){k3eclats(c,q[0],q[1],d,44,['#2a2348','#4c4670','#6a3050','#8d86b8'],620,71,DECK+6);braises(c,q[0],q[1],d,36,430,73,-.9,2.4,1.1,'#fff0c2');ESP.traits(c,q,d,46,860,75,-1.4,3.4,['#ffd27a','#fffdf0']);part(3,q,[-260,-360],-8,DECK+20,1.05);souffle(c,u,T2.choc+.1,q[0],.9,91)}},
 cam(c,u){const e=Math.max(.5*cl(secoue(u,[T2.prend])),cl(secoue(u,masse2.C))),k=sm(w(u,1.2,1.45))*(1-sm(w(u,2.4,3.4))),z=1+.09*k+.05*e;c.translate(480+Math.sin(u*83)*9*e,270+Math.cos(u*71)*10*e);c.scale(z,z);c.translate(-lp(480,Math.max(480/z,Math.min(960-480/z,560)),k),-lp(270,540-270/z,k))}};
/* ---------- l'ultime : la cloche de lumière ----------
   La grande cloche sonne, l'esprit se dresse et invoque une cloche de lumière ; elle tombe sur le Colosse, l'enferme et le paralyse ; elle vibre trois fois, chaque vibration lui casse un morceau, la dernière le met à genoux. Or pâle et neige mauve : de la lumière, jamais du feu. */
const TT=RIP_T.cloche,IMP=TT.choc,TB=TT.tombe,BC=[694,3.55];TT.tinte=TT.coups;
/* où chaque onde le frappe : épaule, poitrine, crâne */
const TOUCHE=[[716,176],[676,268],[628,196]];
/* l'esprit : deux élans, un par volée de cloche ; son geste tient d'une clé à l'autre */
const forme=u=>.52*eo(w(u,.56,.9))+.48*eo(w(u,.95,1.25)),GC=[[0,24,-114,-1.62,-.06,.3,1],[1,24,-114,-1.62,-.06,.5,2],[1.25,34,-128,-1.12,.02,.6,2],[1.5,34,-132,-1.05,.02,.5,1.6],[1.7,30,-134,-1.12,-.02,.6,1.8],[1.86,20,-134,-1.4,-.12,.4,1.4],[TB,46,-98,-.3,.26,1.5,4.6],[TB+.08,48,-92,-.2,.32,1.6,4.6],[IMP,46,-96,-.26,.28,.5,1.6],[9,45,-102,-.3,.24,.3,1]],
 xg=u=>lp(170,196,sm(w(u,1.05,1.4)))-14*sm(w(u,1.7,1.86))+66*eo(w(u,1.88,TB)),
 EC={pas:{ar:[133,[1.9,2.13,214,6]],av:[200,[1.9,2.09,359,10]],plie:[[0,1],[1.83,3],[2.12,8],[2.3,8],[3.2,5],[4.2,3]]},K:2.9,sol:DECK,L:76,ne:[.56,1.25],part:TT.part,forme,geste(v){let i=0;while(i<GC.length-2&&v>=GC[i+1][0])i++;const A=GC[i],B=GC[i+1],q=w(v,A[0],B[0]),g=A.map((a,j)=>lp(a,B[j],i===5?q*q*q:sm(q)));return{hx:g[1],hy:g[2],sa:g[3],le:g[4],ca:g[5],ve:g[6],x:xg(v)}}};
const cloche={
 nuit(c,u){nuit(c,.36*sm(w(u,.6,1.05))*(1-sm(w(u,IMP,IMP+1.1))))},
 /* ---- la cloche mène tout : la lumière la réveille, elle recule, puis se lance trois fois, battant contre la lèvre ---- */
 ang(u){const d=(u-TT.sonne[0])/(TT.sonne[1]-TT.sonne[0]);if(u<TT.recule[0])return null;if(d<0)return lp(0,.8,sm(w(u,...TT.recule)))*(u<TT.recule[1]?1:Math.cos(Math.PI*Math.pow(w(u,TT.recule[1],TT.sonne[0]),1.6)))-(u>TT.recule[1]?.18*w(u,TT.recule[1],TT.sonne[0]):0);return u>9?null:-.98*Math.cos(Math.PI*d)*(d<1?1:Math.exp(-(d-1)*.2))*(1-w(u,6.5,9))},
 lueur:u=>sm(w(u,TT.trait[1]-.04,TT.trait[1]+.1))*(1-sm(w(u,2.4,4.4))),
 /* derrière elle : rien que la nuit. La pierre et la baie gardent leur couleur, seule la cloche est chaude : une lueur serrée la suit dans sa volée */
 fondCloche(c,u){const k=this.lueur(u);if(k<=0)return;const e=cl(sec(u,TT.sonne,1)),a=this.ang(u)||0,x=PEND3.x-Math.sin(a)*62*PEND3.s,y=PEND3.y+Math.cos(a)*62*PEND3.s,G=c.createRadialGradient(x,y,14,x,y,72);G.addColorStop(0,'rgba(255,214,130,'+(.2+.3*e)*k+')');G.addColorStop(.55,'rgba(240,168,86,'+(.06+.12*e)*k+')');G.addColorStop(1,'rgba(200,110,60,0)');c.fillStyle=G;c.fillRect(x-72,y-72,144,144)},
 /* sur elle : le bronze prend feu, un éclat à chaque coup là où le battant touche */
 surCloche(c,u,a){const k=this.lueur(u);if(k<=0)return;const e=cl(sec(u,TT.sonne,1)),s=PEND3.s;c.save();c.translate(PEND3.x,PEND3.y);c.scale(s,s);c.rotate(a);const A=c.globalAlpha;c.globalAlpha=A*k*(.2+.4*e);c.fillStyle='#ffd98a';c.beginPath();c.moveTo(-15,12);c.bezierCurveTo(-34,22,-32,60,-46,82);c.quadraticCurveTo(-54,94,-63,103);c.lineTo(63,103);c.quadraticCurveTo(54,94,46,82);c.bezierCurveTo(32,60,34,22,15,12);c.fill();c.globalAlpha=A*k;c.strokeStyle='#fff4c8';c.lineWidth=3;c.beginPath();c.ellipse(0,103.5,61,7.4,0,0,Math.PI);c.stroke();c.restore();
  TT.sonne.forEach((h,n)=>{const d=u-h;if(d<0||d>.5)return;const g=n%2?1:-1,q=a+g*.0,l=(g>0?-1:1),B=104*PEND3.s,C=60*PEND3.s,X=PEND3.x-Math.sin(q)*B+l*Math.cos(q)*C,Y=PEND3.y+Math.cos(q)*B+l*Math.sin(q)*C;coup(c,[X,Y],d,.62,l>0?-.1:Math.PI+.1,n+4);braises(c,X,Y,d,22,130,n*5+2,l>0?-.3:Math.PI+.3,1.6,.6)})},
 /* la caméra monte à la cloche, le premier coup la rejette au large */
 cam(c,u){const k=sm(w(u,.06,.4))*(1-eo(w(u,TT.sonne[0]+.03,TT.sonne[0]+.34))),z=1+1.05*k;if(u>1.5&&u<IMP+1.4){const f=sm(w(u,1.88,TB))*(1-sm(w(u,IMP+.3,IMP+1.3))),h=[TB,...TT.tinte].reduce((a,t,i)=>{const d=u-t;return d>=0?a+[1,.6,.75,1][i]*Math.exp(-d*6.5):a},0),v=u-TB,S_=reduce||!LB.access.get('shake')?0:1,Q=1+.1*f+.045*h,y0=v>=0?20*S_*Math.exp(-v*8)*Math.cos(v*34):0;c.translate(560,90);c.scale(Q,Q);c.translate(-560+Math.sin(u*83)*9*h*S_,Math.min(-90/Q-1,-90+y0+Math.cos(u*71)*8*h*S_))}if(k<=0)return;c.translate(lp(480,480,k),lp(270,270,k));c.scale(z,z);c.translate(-lp(480,376,k),-lp(270,196,k))},
 /* la lumière du Veilleur monte à la cloche */
 trait(c,u,t,L){const k=w(u,...TT.trait);if(k<=0||u>TT.trait[1]+.05)return;const b=[BELL[0],BELL[1]+48],px=v=>lp(L[0],b[0],v)-26*Math.sin(Math.PI*v),py=v=>lp(L[1],b[1],v)-62*Math.sin(Math.PI*v),e=k*k*(1.7-.7*k);FX.ruban(c,px,py,Math.max(0,k<1?e-.6:.4+(u-TT.trait[1])*3.8),Math.min(.999,e),1.15,t,[[9,'#b4531f',1],[5.6,'#f09a38',.85],[2.6,'#fff8dc',.6]]);if(k<1){LB.grands.tete(c,px(e),py(e),8);braises(c,px(e),py(e),(u*3)%.4,8,40,5,1.6,4,.5)}},
/* ---- le géant : la lumière du Veilleur, que chaque coup de cloche dresse un peu plus ---- */
 /* ---- la cloche de lumière : l'esprit la dresse au-dessus de lui, elle tombe, l'enferme, et vibre ---- */
 grande(u){const a=TT.prend[0];if(u<a||u>=TT.part[1])return null;const k=sm(w(u,...TT.prend)),q=Math.pow(w(u,1.88,TB),2),v=u-TB,s=lp(lp(.5,1.75,k)-.1*sm(w(u,1.7,1.88)),BC[1],q),y0=6-18*sm(w(u,1.7,1.88)),y=lp(y0,DECK+8-104*BC[1],q);let vib=0,r=u<1.88?.12*Math.sin((u-a)*6)*(1-w(u,1.7,1.88)):0;
  if(v>=0){r=.035*Math.exp(-v*7)*Math.cos(v*30);TT.tinte.forEach((h,i)=>{const d=u-h;if(d>=0){const z=Math.exp(-d*(i>1?3.4:4.4));vib+=z*[1.3,1.7,2.3][i];r+=(i%2?-1:1)*.022*z*Math.cos(d*44)}})}
  return{x:BC[0],y,s:s*(v>=0?1+.05*Math.exp(-v*9)*Math.cos(v*40):1),r,vib,al:sm(w(u,a,a+.3))*(1-sm(w(u,...TT.part))),v}},
 profil(c,e){c.beginPath();c.moveTo(-15-e,10-e);c.bezierCurveTo(-36-e,20,-33-e,60,-47-e,82);c.quadraticCurveTo(-54-e,94,-64-e,104);c.quadraticCurveTo(0,118+e,64+e,104);c.quadraticCurveTo(54+e,94,47+e,82);c.bezierCurveTo(33+e,60,36+e,20,15+e,10-e);c.quadraticCurveTo(0,4-e,-15-e,10-e);c.closePath()},
 dessinCloche(c,b,u){c.save();c.translate(b.x,b.y);c.rotate(b.r);c.scale(b.s,b.s);const A=c.globalAlpha*b.al,e=Math.max(...TT.tinte.map(h=>u>=h?Math.exp(-(u-h)*7):0));
  c.save();c.globalAlpha=A*(.2+.24*e)*(b.v>=0?lp(1,.12+.2*e,w(b.v,.01,.1)):1);c.fillStyle='#ffc766';this.profil(c,8);c.fill();this.profil(c,3.5);c.fill();c.restore();
  /* anse */c.globalAlpha=A;c.lineWidth=7;c.strokeStyle='#c47a1e';c.beginPath();c.ellipse(0,8.5,11,12,0,Math.PI,TAU);c.stroke();c.lineWidth=3;c.strokeStyle='#ffe9a8';c.beginPath();c.ellipse(-.6,7.5,11,12,0,Math.PI,TAU);c.stroke();
  c.globalAlpha=A*(b.v>=0?lp(.85,.045+.1*e,w(b.v,.01,.1)):.92);const G=c.createLinearGradient(-60,0,60,0);G.addColorStop(0,'#d98420');G.addColorStop(.26,'#ffd36a');G.addColorStop(.4,'#fff2c0');G.addColorStop(.56,'#ffc850');G.addColorStop(1,'#b9641a');c.fillStyle=G;this.profil(c,0);c.fill();c.globalAlpha=A;
  c.save();this.profil(c,0);c.clip();for(const[y,l,col]of[[24,3,'#b4631f'],[27,1.4,'#fff2c0'],[70,2.4,'#b4631f'],[73,1.2,'#fff2c0'],[86,4,'#c47a1e'],[90,1.6,'#fff6d6']]){c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.moveTo(-70,y-6);c.quadraticCurveTo(0,y+9,70,y-6);c.stroke()}
  /* sa lanterne, gravée dans le bronze */if(b.v>=0)c.globalAlpha=A*lp(1,.22,w(b.v,.02,.14));c.strokeStyle='#b4631f';c.lineWidth=2.2;c.lineJoin='round';c.beginPath();c.moveTo(-8,40);c.lineTo(8,40);c.lineTo(6,58);c.lineTo(-6,58);c.closePath();c.moveTo(-10,40);c.lineTo(0,33);c.lineTo(10,40);c.stroke();c.fillStyle='#fffbe6';c.beginPath();c.ellipse(0,50,2.4,4.6,0,0,TAU);c.fill();
  if(e>.02){c.globalAlpha=A*.07*e;c.fillStyle='#fff0c0';c.fillRect(-80,-20,160,150)}c.restore();/* elle vibre : ses bords se dédoublent, de part et d'autre, et se resserrent */if(b.vib>.03)for(let i=1;i<5;i++)for(const s of[-1,1]){const o=s*i*(2.6+1.6*Math.sin(u*70+i))*b.vib;c.save();c.translate(o,0);c.scale(1+.012*i*b.vib,1);c.globalAlpha=A*.5*b.vib/i;c.strokeStyle=i%2?'#fff2c0':'#ffc04a';c.lineWidth=2.2/i+.5;this.profil(c,0);c.stroke();c.restore()}
  if(b.v>=0){c.globalAlpha=A*.55;c.strokeStyle='#ffd57a';c.lineWidth=1.6;this.profil(c,0);c.stroke()}c.strokeStyle='#fff6d6';c.lineWidth=2;c.globalAlpha=A;c.beginPath();c.moveTo(-64,104);c.quadraticCurveTo(0,118,64,104);c.stroke();c.lineWidth=1.4;c.beginPath();c.moveTo(-15,10);c.bezierCurveTo(-36,20,-33,60,-47,82);c.quadraticCurveTo(-54,94,-64,104);c.stroke();c.restore()},
 /* l'onde touche : la roche saute de lui à cet endroit, à cette image */
 touche(c,u){{const d=u-TB;if(d>=0&&d<1.4)for(const s of[-1,1])k3eclats(c,BC[0]+s*92,170,d,26,['#2a2348','#4c4670','#6a3050','#8d86b8'],520,171+s,DECK+5)}TOUCHE.forEach((p,n)=>{const d=u-TT.coups[n];if(d<0||d>1.5)return;ESP.traits(c,p,d,26+8*n,860,n+41,-.3,2.4,['#ffd27a','#fffdf0']);k3eclats(c,p[0],p[1],d,34+10*n,['#2a2348','#4c4670','#6a3050','#8d86b8'],560+70*n,n*13+83,DECK+5)})},
 /* le poids : son ombre grandit sous lui, puis les dalles et les pierres du parapet cèdent sous la lèvre et s'entassent autour (BRP.tas) ; chaque vibration en soulève un rang plus loin */
 ombre(c,u){const k=sm(w(u,1.35,TB))*(1-sm(w(u,TT.part[0],TT.part[1])));if(k<=0)return;c.save();c.translate(BC[0],DECK+8);c.scale(1,.15);const G=c.createRadialGradient(0,0,40,0,0,290);G.addColorStop(0,'rgba(6,3,20,'+.75*k+')');G.addColorStop(.75,'rgba(6,3,20,'+.55*k+')');G.addColorStop(1,'rgba(6,3,20,0)');c.fillStyle=G;c.fillRect(-300,-300,600,600);c.restore()},
 RG:null,
 rangs(){if(this.RG)return this.RG;const D=[];[[TB,232,17,1,30],[TT.tinte[0],290,5,.6,34],[TT.tinte[1],336,4,.5,38],[IMP,380,4,.44,42]].forEach(([t,rx,n,z,ry],g)=>{for(let i=0;i<n;i++){const f=(i+.5)/n,a=g?(i%2?1:-1)*(.1+.36*(i>>1)+.1*HZ(i,g+31))+(i%2?0:Math.PI):lp(-.12,Math.PI+.12,f)+.1*(HZ(i,31)-.5),b=g?(i%2?a:Math.PI-(a-Math.PI)*-1):a,q=g?(i%2?.12+.34*(i>>1):Math.PI-.12-.34*(i>>1)):b,X=BC[0]+Math.cos(q)*rx*(1+.05*HZ(i,g+3)),Y=DECK+7+Math.sin(q)*ry;const V=.45+.95*HZ(i*3+g,33);if(!g&&Math.abs(Math.cos(q))<.8&&HZ(i,37)<.3)continue;D.push({ti:(HZ(i,g+35)-.5)*.7,t:t+.012*HZ(i,g+5),x:X,y:Y,c:Math.cos(q),l:(15+20*HZ(i,g+7))*z*(1.15-.25*Math.abs(Math.cos(q))),h:(11+34*Math.pow(Math.abs(Math.cos(q)),1.5))*V*z,i:i+g*20})}});return this.RG=D.sort((a,b)=>a.y-b.y)},
 /* un tas, cuit une fois ; d'avance pendant que la cloche se forme, un par image (derriere) */
 cuit(o){const k=LB.dpr;if(o.s&&o.s.k===k)return o.s;const w=Math.ceil(o.l*1.6+22),h=Math.ceil(o.h*1.25+22);return o.s={k,w,h,e:LB.cacheLayer(w*2,h+16,c=>{c.translate(w,h);BRP.tas(c,o.l,o.h,o.c,o.i)},{k:k*1.25})}},
 dalles(c,u,brut){if(u<TB)return;this.rangs().forEach(o=>{const d=u-o.t;if(d<0)return;let k=1-Math.exp(-d*26)*Math.cos(d*30);const s=TT.tinte.reduce((a,t)=>{const e=u-t;return e>=0&&e<.6&&t>o.t+.05?a+Math.sin(e*50+o.i)*Math.exp(-e*7):a},0);k*=1+.12*s;c.save();c.translate(o.x,o.y);if(brut){BRP.tas(c,o.l,o.h,o.c,o.i);c.restore();return}
  /* le tas monte du sol d'un coup, tremble à chaque tintement ; c'est une image cuite (cuire) */const e=this.cuit(o),v=Math.min(1,k),A=c.globalAlpha;c.rotate(o.ti*.3*(1-v)+.05*s*o.ti);c.scale(.8+.2*v,k);c.drawImage(e.e,-e.w,-e.h,e.w*2,e.h+16);
  const g=Math.max(.35*Math.exp(-(u-IMP)*1.2*(u>IMP)),cl(sec(u,[TB,...TT.tinte],1)));if(g>.02){c.globalAlpha=A*Math.min(1,g)*.55;c.globalCompositeOperation='lighter';c.drawImage(e.e,-e.w,-e.h,e.w*2,e.h+16)}c.restore()});
},
 /* elle tombe : sa traînée ; elle touche : tout part du sol */
 frappe(c,u){if(u>TB){/* en Normal et en Facile, la lèvre de la cloche lui broie l'épaule en tombant */part(3,[BC[0]-120,DECK-190],[-250,-330],-8,DECK+20,1.05)}const b=this.grande(u);if(b){if(u>1.88&&u<TB+.08)for(let i=7;i>0;i--){const t=u-i*.011;if(t<1.88||t>TB)continue;const g=this.grande(t);if(g){g.al*=.1*(8-i)/4;this.dessinCloche(c,g,t)}}this.dessinCloche(c,b,u)}this.touche(c,u);
  const X=BC[0],Y=DECK+6;/* elle s'est posée : la lèvre mord les dalles, tout part de son bord */{const v=u-TB;if(v>=0&&v<2.2){for(const s of[-1,1]){ESP.traits(c,[X+s*222,Y-8],v,46,1050,s+9,s>0?-.8:-2.34,1.5,['#ffd27a','#fffdf0']);k3eclats(c,X+s*218,Y,v,44,['#2a2348','#4c4670','#8d86b8','#b9b2dd'],640,77+s,DECK+5);braises(c,X+s*218,Y-6,v,22,340,s+60,s>0?-.6:Math.PI+.6,1.5,1.1,'#ffe9b0')}}}
  /* chaque vibration fait sauter la poussière des dalles tout autour */TT.tinte.forEach((h,n)=>{const d=u-h;if(d<0||d>.9)return;for(let i=0;i<34;i++){const x=X+(HZ(i,n+3)-.5)*2*(230+120*HZ(i,n+4)),v0=60+150*HZ(i,n+5),y=Y+(HZ(i,n+6)-.3)*16-v0*d+330*d*d;if(d>.05&&y>Y+14)continue;const z=(1.6+2.6*HZ(i,n+7))*(1-d);c.fillStyle=i%3?'#b9b2dd':'#ffe0a0';c.beginPath();c.ellipse(x,y,z*1.2,z*.8,0,0,TAU);c.fill()}});this.dalles(c,u);this.onde(c,u)},
 derriere(c,u){if(u<TB){const o=this.rangs().find(o=>!o.s||o.s.k!==LB.dpr);if(o)this.cuit(o)}this.nuit(c,u);ESP.noir(c,u,[TB,IMP],[.8,.6]);DEGATS.eboulis(c,u-TB);this.jour(c,u);this.ombre(c,u);if(u<IMP)ESP.corps(c,u,EC)},
 jour(c,u){const X=700,Y=DECK-170;const e=cl(sec(u,[TB,...TT.tinte],.6));if(e<.02)return;const G=c.createRadialGradient(X,Y,20,X,Y,430);G.addColorStop(0,'rgba(255,240,200,'+.7*e+')');G.addColorStop(.4,'rgba(240,180,96,'+.28*e+')');G.addColorStop(1,'rgba(160,100,90,0)');c.fillStyle=G;c.fillRect(-150,-60,1260,660)},
 /* dans la fin : lui, puis la cloche, derrière le Veilleur */
 liens(c,u){if(u>=IMP){ESP.corps(c,u,EC);this.frappe(c,u);ESP.lumiere(c,700,DECK-150,.7*Math.exp(-(u-IMP)*1.3),720,'255,216,140')}},
 devant(c,u){const X=700;if(u<1.1){const L=lant3();LB.grands.charge(c,L,u,.14);this.trait(c,u,reduce?0:R.time,L)}if(u<IMP){this.frappe(c,u);if(u>=TB)ESP.lumiere(c,700,DECK-150,Math.max(.5*Math.exp(-(u-TB)*1.6),.32*cl(sec(u,TT.tinte,1))),720,'255,216,140')}
  if(u>TB&&u<TB+2.4)brume(c,[X-420,DECK-150,X+420,DECK+120],g=>{for(let i=0;i<26;i++){const q=(u-TB-.05*HZ(i,1))/(1+1.1*HZ(i,3));if(q<=0||q>=1)continue;const s=i%2?1:-1,R=(26+34*HZ(i,6))*(.5+eo(q)),x=X+s*(200+150*HZ(i,5)*eo(q*1.4));g.globalAlpha=.5*Math.min(1,q*14)*(1-sm(w(q,.2,1)));g.drawImage(bouffee(['#a89cc4','#d2c5e2','#f8f0fa'],i%4),x-R*1.4,DECK+10-56*HZ(i,7)*eo(q)-R*.8,2.8*R,1.6*R)}g.globalAlpha=1})},
 /* il la voit se former, se couvre ; elle tombe : il est pris, raide, bras contre lui. Il ne bouge plus, seules les vibrations le secouent */
 pose(u){const D=K3_DOS,h={...D,lean:-.08,tete:-.16,drop:4,off:[-20,8],nn:[16,-8],jaw:6,yeux:1},voit={...D,lean:-.2,tete:-.55,drop:12,plie:.5,off:[-78,-84],nn:[30,-120],jaw:12,yeux:1},cou={...voit,lean:-.1,tete:-.4,drop:20,plie:.8,off:[-70,-120],nn:[-10,-130],jaw:17},pris={...D,lean:.06,tete:-.3,drop:24,plie:.7,off:[-46,-30],nn:[-20,-60],jaw:19,yeux:1},o={...k3keys(Math.min(u,IMP),[[0,D],[.3,h],[.9,h],[1.2,voit],[1.8,voit],[1.92,cou],[TB,{...cou,drop:30}],[TB+.04,{...pris,lean:-.26,tete:.5,drop:78,plie:1,jaw:4,off:[-30,24],nn:[4,10]}],[TB+.2,{...pris,lean:-.2,tete:.3,drop:64,plie:1,jaw:12}],[TB+.42,{...pris,drop:40,plie:.9}],[2.5,{...pris,drop:40,plie:.9}],[2.54,{...pris,lean:.24,tete:-.75,drop:44,plie:.9,jaw:24,off:[-72,-90],nn:[-40,-110]}],[3.02,{...pris,lean:.1,drop:46,plie:1}],[3.1,{...pris,lean:-.28,tete:.45,drop:54,plie:1,jaw:24,off:[-86,-40],nn:[10,-20]}],[3.56,{...pris,lean:-.1,drop:56,plie:1}],[IMP,{...pris,lean:-.1,drop:56,plie:1}]])};
  const n=TT.tinte.reduce((a,t)=>u>=t?a+Math.exp(-(u-t)*5):a,0);if(!reduce)o.tete-=.13*n*Math.sin(u*58);o.fissure=Math.min(1.1,.4+.14*TT.tinte.filter(t=>u>=t).length+.5*Math.min(1,n)+.4*Math.max(0,1-Math.abs(u-TB-.1)*5));return o},
 /* dans la fin : la cloche le plie à genoux d'un coup (sa pose à genoux, avancée), chaque tintement le secoue */
 fin(p,g,k){for(const f in g){const a=p[f],b=g[f];if(f==='t')continue;if(typeof b==='number'&&typeof a==='number')p[f]=lp(a,b,k);else if(Array.isArray(b)&&Array.isArray(a)&&typeof b[0]==='number')p[f]=b.map((x,i)=>lp(a[i],x,k))}},
 secousse(u){let x=0;if(reduce)return 0;TT.tinte.forEach((h,i)=>{const d=u-h;if(d>=0&&d<1)x+=Math.sin(d*62)*[15,20,26][i]*Math.exp(-d*5)});return x}};
/* il est pris dans la lumière, tout doré, figé ; au dernier coup elle lui entre par le crâne et descend */
cloche.corps=(c,fn_,u)=>{const sx=cloche.secousse(u),fn=x=>{x.save();x.translate(sx,0);try{fn_(x)}finally{x.restore()}},e=cl(sec(u,TT.tinte,1)),k=sm(w(u,.6,1))*(1-sm(w(u,IMP+.4,IMP+1.2)));if(u>IMP+2.4||k<=0&&e<.02)return fn(c);
 LB.grands.corps(c,fn,{sombre:.36*k*(1-.6*w(u,TB,TB+.1)),nuit:'12,8,34',bord:[-3.8,2,'#ffdc98',Math.max(.8*k*forme(u),e)],z:[330,-60,1110,DECK+60],dedans:g=>{const p=w(u,TB,TB+.12)*(1-sm(w(u,...TT.part)));if(p>0){const G=g.createLinearGradient(0,DECK-330,0,DECK);G.addColorStop(0,'rgba(255,214,120,'+(.08+.3*e)*p+')');G.addColorStop(1,'rgba(214,130,50,'+(.05+.16*e)*p+')');g.fillStyle=G;g.fillRect(300,-200,900,900)}
  const d=u-IMP;if(d<0)return;const f=Math.exp(-d*1.6)*(1-w(d,1.6,2.4)),y=lp(DECK-330,DECK+20,eo(d/.35)),G=g.createLinearGradient(0,DECK-340,0,DECK+20),q=cl((y-DECK+340)/360);G.addColorStop(0,'rgba(255,250,222,'+.85*f+')');G.addColorStop(q*.97,'rgba(255,206,120,'+.42*f+')');G.addColorStop(Math.min(1,q*.97+.03),'rgba(255,190,110,0)');g.fillStyle=G;g.fillRect(300,-200,900,900)}})};
/* l'onde : l'air se tord sur son passage (l'image même est poussée), deux fronts d'or partent des flancs de la cloche, la poussière et les éclats du sol sont soufflés avec elle.
   La planche recopie douze anneaux et fond le front en quinze passes ; ici quatre et six, la même image pour le tiers du coût ; aucun anneau en mode économe */
const ONDE_={anneaux:4,passes:6};
cloche.onde=(c,u)=>[TB,...TT.tinte].forEach((h,n)=>{const d=u-h;if(d<0||d>.75)return;const F=[1,.75,.9,1.2][n],X=BC[0],Y=n?DECK-165:DECK-20,q=eo(d/.75),RA=190+820*q,A=c.globalAlpha,al=1-sm(w(d,.3,.75));
 if(!LB.lowMem&&!reduce){const M=c.getTransform(),x=M.a*X+M.e+(c.canvas.id==='c'?(LB.ailes.E||0)*c.canvas.width/W:0),y=M.d*Y+M.f,k=M.a,r=RA*k,b0=58*F*k*(1-.35*q),N=ONDE_.anneaux;if(r>b0)for(let j=0;j<N;j++){const b=b0*(1-j/N),z=1+.0384/N*F*al;c.save();LB.ailes.raw(c);c.beginPath();c.arc(x,y,r+b,0,TAU);c.arc(x,y,r-b,0,TAU,true);c.clip();c.translate(x,y);c.scale(z,z);c.translate(-x,-y);c.drawImage(c.canvas,0,0);c.restore()}}
 /* le front : une lame d'air chargée d'or, nette devant, fondue derrière ; il se perd dans la poussière du sol, et passe au-dessus du Veilleur */
 c.save();c.beginPath();c.rect(-300,-300,1700,DECK+318);c.clip();const P=ONDE_.passes,pa=1-Math.pow(1-.18,15/P),dm=15/P;for(let j=0;j<3;j++){const rr=RA-10-j*78;if(rr<200)continue;const l=Math.min(rr-20,(92-14*j)*F),G=c.createRadialGradient(X,Y,rr-l,X,Y,rr),a_=al*(.62-.17*j)*Math.min(1,d*20);G.addColorStop(0,'rgba(240,150,60,0)');G.addColorStop(.62,'rgba(246,170,74,'+.28*a_+')');G.addColorStop(.92,'rgba(255,212,120,'+.75*a_+')');G.addColorStop(.985,'rgba(255,248,216,'+a_+')');G.addColorStop(1,'rgba(255,248,216,0)');c.fillStyle=G;c.globalAlpha=A*pa;
  const bas=(yy,m)=>Math.asin(Math.max(-1,Math.min(1,(yy-Y)/rr)))-.045*m;for(const s of[-1,1]){const hx=s<0&&X-rr<330?sm(w(330-(X-rr),0,70)):0;for(let i_=0;i_<P;i_++){const m=(i_+.5)*dm-.5,o=.95-.045*m,b1=Math.min(o,.6,lp(bas(DECK+4,m),bas(DECK-150,m),hx)),r0=Math.max(1,rr-l-2);if(b1<=-o)continue;
   /* un secteur d'anneau, le dégradé est vide en dedans */c.beginPath();for(let i=0;i<=20;i++){const b=lp(-o,b1,i/20);c.lineTo(X+s*Math.cos(b)*(rr+2),Y+Math.sin(b)*(rr+2))}for(let i=20;i>=0;i--){const b=lp(-o,b1,i/20);c.lineTo(X+s*Math.cos(b)*r0,Y+Math.sin(b)*r0)}c.fill()}}}c.restore();c.globalAlpha=A;
 /* au ras du sol : cailloux et neige chassés vers les côtés */if(!reduce)for(let i=0;i<46;i++){const s=i%2?1:-1,t=d-.1*HZ(i,n+81);if(t<=0)continue;const v=(420+620*HZ(i,n+82))*F,x=X+s*(225+v*t*(1-.45*t)),y=DECK+10+14*(HZ(i,n+83)-.4)-(90+190*HZ(i,n+84))*F*t+620*t*t;if(y>DECK+22)continue;const z=(1.6+3.6*HZ(i,n+85))*F;c.save();c.translate(x,y);c.rotate(t*(8+9*HZ(i,n+86))*s);c.fillStyle=['#4c5078','#8d86b8','#d8d6f2','#2a2348'][i%4];c.beginPath();c.moveTo(-z*1.3,z*.3);c.lineTo(-z*.2,-z);c.lineTo(z*1.2,-z*.2);c.lineTo(z*.4,z*.8);c.fill();c.restore()}});
cloche.guide={E:EC,C:[TB]};
Object.assign(RIP.scenes,{masse,masse2,cloche});
/* ---------- les morceaux de son corps : ils partent au choc, rebondissent, restent sur les dalles jusqu'à sa mort (R.bl.vol). neuf : la plaie que ce coup vient d'ouvrir ---------- */
const ouvre=(i,p)=>{if(PLAIES.a(R,i))return;PLAIES.ouvre(R,i);if(p)R.bl.neuf=i};
function part(i,p,v,tour,S,s){if(R.bl.neuf===i){R.bl.neuf=null;(R.bl.vol||(R.bl.vol=[])).push({i,m:i===2?2:3,t:R.time,p:p.slice(),v,tour,S,s})}}
const POSE_AU_SOL=3,morceau=(c,o)=>PLAIES.vole(c,PLAIES.morceau(o.m),o.p,o.v,o.tour,o.S,R.time-o.t,o.s);
Object.assign(RIP,{
 /* le contre en cours au Clocher, en combat : {k, u, s} ou null */
 p3(){const r=R&&(R.mode==='play'||R.mode==='lost')&&R.rip;return r?{k:r.k,u:r.u,s:RIP.scenes[r.k]}:null},
 /* au sol, sous lui, une fois retombés ; en l'air, devant lui */
 auSol(c){if(R&&R.bl&&R.bl.vol)for(const o of R.bl.vol)if(R.time-o.t>=POSE_AU_SOL)morceau(c,o)},
 /* tous posés, comme à la fin du combat (statue, outro) ; sans combat avant (outro depuis le menu) : la joue et l'épaule */
 reste(c){const V=R&&R.bl&&R.bl.vol||[{m:2,p:[BX+C3X+20,DECK-30],v:[-210,-430],tour:11,S:DECK+16,s:1.15},{m:3,p:[BC[0]-120,DECK-190],v:[-250,-330],tour:-8,S:DECK+20,s:1.05}];for(const o of V)PLAIES.vole(c,PLAIES.morceau(o.m),o.p,o.v,o.tour,o.S,99,o.s)},
 enLair(c){if(R.bl.vol)for(const o of R.bl.vol)if(R.time-o.t<POSE_AU_SOL)morceau(c,o)},
 /* la grande cloche pendant l'ultime : son angle, sinon null ; sonne : le bronze qui chauffe autour de son dessin */
 cloche(){const r=R&&RIP.cours();return r&&r.k==='cloche'?cloche.ang(r.u):null},
 sonne(c,fn){const r=R&&RIP.cours(),u=r&&r.k==='cloche'?r.u:-1;if(u>=0)cloche.fondCloche(c,u);fn();if(u>=0)cloche.surCloche(c,u,bellAng())},
 /* la fin de l'ultime, dans la scène de sa mort : u au temps t de FIN */
 fin:t=>IMP+t-FIN.debut});
/* ce qu'on entend, et ce que chaque coup change */
const lourd=(v,r)=>snd('impact-lourd-c1',v,{rate:r,layer:true}),volee=(a,v,rate)=>{R.bellAt=R.time;R.bellA=a;snd('cloche-c1',v,{rate:rate||1,layer:true})};
Object.assign(RIP_SON,{
 masse:[[.05,()=>snd('orbe',.8,{rate:.7})],[TT.sonne[0],()=>volee(.7,.8)],[T1.prend,()=>{anvil();whoosh(.5,.08,true)}],
  [T1.choc,()=>{VIVANT.efface(R);ouvre(2,1);R.deg=Math.max(R.deg,1);thud(1.8);boom(1.2,.22);lourd(.9,.85);painCry(1.1,.16)}],[T1.leve-.24,()=>anvil()],
  [T1.choc2-.14,()=>whoosh(.5,.08,true)],[T1.choc2,()=>{thud(2);boom(1.4,.26);lourd(1,.75);painCry(1.3,.16)}],[T1.pose-.6,abime3]],
 masse2:[[.05,()=>snd('orbe',.8,{rate:.7})],[.56,()=>volee(.7,.8)],[T2.prend,()=>anvil()],[T2.choc-.2,()=>whoosh(.6,.08,true)],
  [T2.choc,()=>{ouvre(3,1);anvil();sRock();lourd(1,.8);boom(1.4,.26);painCry(1.4,.2)}],[T2.choc+.1,()=>thud(1.4)],[T2.lache+.12,()=>thud(.7)],[T2.saisit,()=>snd('impact-lourd-c1',.35,{rate:1.3})],[T2.range,()=>thud(.4)]],
 cloche:[[TT.trait[0],()=>snd('orbe',1,{rate:.85})],[TT.sonne[0],()=>volee(.9,1)],[TT.sonne[1],()=>snd('cloche-c1',1,{layer:true})],[TT.prend[0],()=>snd('orbe',1,{rate:.55})],[1.86,()=>whoosh(.7,.08,true)],
  [TB,()=>{VIVANT.efface(R);ouvre(3,1);R.deg=2;thud(2);boom(1.6,.28);lourd(1,.7);snd('cloche-c1',.9,{rate:.7,layer:true})}],
  ...TT.coups.map((t,i)=>[t,()=>{ouvre(4+i);snd('cloche-c1',1,{rate:[.84,.78,.66][i],layer:true});sRock();boom(.8+.3*i,.14+.05*i);painCry(1+.25*i,.16)}])]});
})();
