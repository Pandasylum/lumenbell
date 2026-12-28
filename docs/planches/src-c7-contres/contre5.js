/* ================= La Désenchaînée : le contre et la mort, d'un seul mouvement =================
   Debout, sans rien qui la retienne. L'ancre de notre esprit se prend dans la chaîne de son poignet et tire : elle casse. Il la relance dans celle de sa masse et tire de tout son poids : elle casse aussi, la masse lui échappe et défonce les dalles.
   À chaque chaîne, le jour entre un peu plus par la voûte. Libre, elle se redresse pour la première fois, ouvre les mains, lève le casque vers la lumière, et part en cendre, debout, vers le haut.
   u : secondes depuis le départ du contre ; l'ancre mord à DC, comme avant. */
const C6B=(()=>{const M=LB.matiere,PI=Math.PI;
const I={touche:DC,casse1:1.94,mord2:2.5,casse2:3.14,masse:3.5,debout:4.3,lumiere:4.75,cendre:5.05,part:5.9,fin:7.3},r=t=>t-DC,TR=[I.casse1,I.casse2];
const TF={cede:r(I.cendre),part:r(I.part),fin:r(I.fin),lueur:9};
/* ---- notre esprit ---- il lance l'ancre, tire, bascule en arrière, relance, tire encore, puis se redresse et la laisse à la lumière */
const E={K:2.55,sol:ZE,L:74,cour:0,ne:[0,.42],part:[5.3,5.9],arme:{ne:[.2,.5],fn:c=>ESP.ARMES.ancre(c)},
 cles:[[0,22,-104,-1.4,0,.3,1,250],[.34,-6,-80,-1.9,-.1,.7,2,240],[.66,-28,-80,-2.6,-.24,1.2,2.6,226],[.9,50,-150,-1.5,.04,2,2.4,262],[DC,72,-88,-.12,.34,2.5,-6,306,1],[1.3,71,-86,-.1,.32,1.4,0,306],
  /* il tire */[1.5,44,-88,-.1,-.06,1,2.4,280],[1.72,20,-88,-.1,-.28,.9,2,258],[I.casse1-.02,10,-88,-.12,-.36,1,2,246],/* elle casse : il part en arrière */[I.casse1+.12,2,-96,-.8,-.44,2.2,5,238,1],
  [2.2,46,-150,-1.7,-.2,1.6,2.6,250],[2.32,56,-150,-1.2,.06,2.2,1,282],[I.mord2,74,-90,-.2,.38,2.5,-6,326,1],[2.6,73,-88,-.18,.36,1.2,0,326],
  /* de tout son poids */[2.78,42,-88,-.2,-.1,1.2,2.6,298],[2.96,18,-88,-.24,-.36,1,2.2,272],[I.casse2-.02,8,-88,-.26,-.44,1,2.2,256],[I.casse2+.13,-4,-94,-.9,-.5,2.4,6,246,1],
  /* il se redresse et regarde */[3.6,34,-94,-1.2,-.1,1.2,2,244],[4.0,30,-100,-1.35,-.02,.5,1,244],[9,28,-102,-1.4,0,.3,1,244]],
 pas:{ar:[204,[.4,.62,184,6],[.86,1.06,224,12],[1.36,1.52,200,5],[1.76,1.9,168,5],[I.casse1,I.casse1+.16,126,12],[2.24,2.42,240,14],[2.66,2.8,214,5],[2.9,3.06,180,5],[I.casse2,I.casse2+.17,132,13],[3.44,3.66,190,7]],av:[304,[.72,DC-.03,390,16],[1.56,1.72,352,5],[I.casse1+.04,I.casse1+.24,296,8],[2.3,I.mord2-.03,410,16],[2.8,2.94,372,5],[I.casse2+.05,I.casse2+.26,308,9],[3.62,3.8,298,5]],
  plie:[[0,1],[.66,7],[.9,1],[DC,10],[1.5,12],[I.casse1-.02,15],[I.casse1+.12,7],[2.2,1],[I.mord2,11],[2.78,15],[I.casse2-.02,19],[I.casse2+.13,8],[3.7,2]],deux:[[0,0],[DC+.04,0],[DC+.2,1],[I.casse1,1],[I.casse1+.1,0],[I.mord2+.04,0],[I.mord2+.18,1],[I.casse2,1],[I.casse2+.12,0]],recul:[[0,0],[9,0]]}};
/* ---- elle ---- une main posée à [x, y] depuis ses pieds, quelle que soit la bascule du buste */
const main=(P,a,b)=>{const inv=([x,y])=>{const X=x-(P.x||0)/.9-6,Y=y-(P.dy||0)+186,c=Math.cos(P.rot||0),s=Math.sin(P.rot||0);return[6+(X*c+Y*s)/(P.ap||1),-186-X*s+Y*c]},n=inv(a),f=inv(b);return{...P,nx:n[0],ny:n[1],fx:f[0],fy:f[1]}},L0={nc:1,prise:0,n1:104,n2:104,f1:108,f2:112},t1=r(I.casse1),t2=r(I.mord2),t3=r(I.casse2),t4=r(I.masse);
const agonie=MOULE.piste([[-.01,{}],
 /* l'ancre mord : la chaîne du poignet la tire vers nous */[.08,{nc:1,rot:-.22,tr:-.3,dy:30,ty:10,oeil:1,ete:0,vrai:.1,dX:-6},'out'],[.34,{rot:.12,tr:.2,dy:44,ty:0,ec:26,fx:-214,fy:-150}],[.56,{rot:-.06,tr:.02,dy:52,dX:-8,oeil:1,fx:-236,fy:-190}],[t1-.02,{rot:-.16,tr:-.1,dy:60,dX:-6,ec:34,fx:-252,fy:-206}],
 /* libre d'un côté : elle part en arrière */[t1+.14,{rot:.28,tr:.36,dy:44,ty:-6,dX:8,oeil:1,vrai:.3,fx:-196,fy:-250},'out'],[t1+.36,{rot:.14,tr:.12,dy:46,ty:0,dX:4,fx:-168,fy:-130}],
 /* l'autre, celle de la masse */[t2+.08,{rot:-.2,tr:-.24,dy:52,ty:8,dX:-10},'out'],[t2+.3,{rot:.08,tr:.18,dy:52,dX:-6}],[t3-.02,{rot:-.2,tr:-.12,dy:66,dX:-8,ec:40}],
 [t3+.12,{...L0,ma:0,rot:.22,tr:.32,dy:50,ty:-4,dX:-4,vrai:.55,na:.3},'out'],[t4,{...main({...L0,ma:1,rot:.1,tr:.08,dy:52,dX:0,s:.88},[150,-190],[-176,-170]),vrai:.6},'in'],
 /* plus rien ne la courbe : elle se redresse */[t4+.24,{...main({...L0,ma:1,rot:-.04,tr:-.1,dy:50,ec:20,s:.85},[134,-140],[-150,-130])}],[r(I.debout),{...main({...L0,ma:1,rot:.03,tr:.14,dy:-2,ty:-6,ec:4,s:.75,dX:26,dY:6},[128,-128],[-138,-124]),vrai:.8,oeil:1},'inout'],
 /* le casque vers le jour, les mains ouvertes */[r(I.lumiere),{...main({...L0,ma:1,rot:.12,tr:.44,dy:-6,ty:-10,tx:4,ec:4,s:.74,dX:30,dY:7},[156,-186],[-176,-190]),vrai:1,oeil:1}],[r(I.cendre)+.5,{...main({...L0,ma:1,rot:.15,tr:.54,dy:-10,ty:-12,tx:6,ec:4,s:.74,dX:30,dY:7},[170,-220],[-190,-226]),vrai:1}],[99,{}]]);
/* ---- ses chaînes ---- la chaîne commune, à son fer */
const CA=[.56,.3];/* où chacune casse, de l'ancre vers elle */let CH_=null,AT=[],BR=[];const fer=(c,P,s,o)=>{CH_=CH_||LB.chaine(K6.T);CH_.fil(c,P,s,.62,{pres:1,...o})};
const croc=u=>{const b=ESP.bout(E,u);const C=Math.cos(b[2])*E.K,S=Math.sin(b[2])*E.K;/* au creux de la patte du bas */return[b[0]+42*C-24*S,b[1]+42*S+24*C]};
const arc=(A,B,mx,my,n,f)=>Array.from({length:n+1},(_,i)=>{const z=i/n,k=4*z*(1-z);return[lp(A[0],B[0],z)+mx*k+(f?f(z)*k:0),lp(A[1],B[1],z)+my*k]});
/* la chaîne i, pendue à elle : A son attache, droite vers le bas */
const pend=(l,u,n)=>{const [A,h]=l;return Array.from({length:n+1},(_,i)=>{const z=i/n,y=A[1]+h*z,s=Math.max(0,y-(ZG-2));return[A[0]+4*Math.sin(z*3+u*2)*z-s*.7,Math.min(ZG-2+(i%2)*3,y)]})};
const posees=(c,u,al)=>{if(al<=0)return;c.save();c.globalAlpha*=al;AT.forEach((l,i)=>{const m=i?I.mord2:DC,t0=TR[i],A=l[0],s=i?16:15;if(u<m-.02){fer(c,pend(l,u,14),s);return}
  if(u<t0){/* prise dans l'ancre : elle se tend d'un claquement, puis vibre */const K=croc(u),q=sm(w(u,m,m+.2)),vib=q>=1?3*Math.sin(u*90):0;fer(c,arc(A,K,0,lp(120,2,q),24,z=>vib*Math.sin(z*PI*2)),s);if(q>=1){c.save();c.globalCompositeOperation='screen';c.strokeStyle=`rgba(255,196,110,${.2+.5*w(u,m+.2,t0)})`;c.lineWidth=5;c.beginPath();c.moveTo(...A);c.lineTo(...K);c.stroke();c.restore()}BR[i]=[A,K];return}
  if(!BR[i])return;const z=u-t0,[A0,K0]=BR[i];/* elle casse en son milieu : le bout de l'ancre fouette et tombe devant nous, l'autre retombe à son flanc */
  {const n=12,L=[],x0=lp(K0[0],A0[0],.08),x1=lp(K0[0],A0[0],CA[i]);for(let j=0;j<=n;j++){const k=j/n,t=Math.max(0,z-.02*j),e=1-Math.exp(-t*7),fx=lp(x0,x1,k)-(170-110*k)*e,y0=lp(K0[1],A0[1],lp(.08,CA[i],k)),y=y0-150*k*Math.sin(Math.min(1,t*3.4)*PI)+1100*t*t*(1-.2*k),sol=ZF-6+7*Math.sin(j*2.1+i*3),so=y>=sol;L.push([fx+(so?10*Math.sin(j*1.9):0),so?sol:y])}fer(c,L,s,{sol:ZF})}
  {const n=6,L=[],h=l[1]*.42;for(let j=0;j<=n;j++){const k=j/n,a=1.9*Math.exp(-z*2.6)*Math.cos(z*8)*-.8;L.push([A[0]+Math.sin(a*k)*h*k,A[1]+Math.cos(a*k)*h*k])}if(u<I.cendre+.35)fer(c,L,s)}
  M.eclats(c,lp(K0[0],A0[0],CA[i]),lp(K0[1],A0[1],CA[i]),z,16,620,83+i,{n:'suie',s:1.1,vie:1.1,sol:ZG+6})});c.restore()};
/* ---- le jour ---- il entre par la voûte, un rai à chaque chaîne, puis tombe tout entier sur elle */
const jour=(c,u,X,a,k)=>{const r1=.5*sm(w(u,TR[0],TR[0]+.18)),r2=.65*sm(w(u,TR[1],TR[1]+.2)),t=sm(w(u,I.masse+.1,I.debout)),f=1-sm(w(u,I.part+.3,I.fin));c.save();c.globalCompositeOperation='screen';for(const [x0,x1,w0,w1,al,s] of [[X-70,X-190,9,46,r1,0],[X+130,X+230,8,40,r2,1],[X+16,X+2,lp(20,64,t),lp(60,226,t),.95*t,2]])if(al*f>.02)M.rayon(c,[x0,-70],[x1,ZG+16],w0,w1,al*f*k,a*.5+s,'or',{nl:7,ng:s>1?46:14});if(t*f>.02&&k>.5)M.tache(c,X,ZG+8,250,30,.7*t*f,'or');c.restore()};
/* ---- autour ---- */
const FERS=['#121019','#3a3640','#6d6670','#a9a2a4','#e4deda'],TON={n:'suie',dalle:['#1b1722','#3e3844','#6f6672','#a59a9e','#d8ccc8','#fff4e6'],voute:'240,220,196'},CR={RX:150,RY:15,fond:['#141019','#2c2530','#5a4c54'],quartiers:['#3a323c','#4e444c','#28222c'],tranche:'#322a34',arete:'rgba(255,238,214,.6)',ombre:'14,10,20'};
let FO=null,TE=null,MX=null;
const voir=q=>{if(q&&q.R&&q.R.I){const J=q.R.I;FO=ecr(q,J.coeur);TE=ecr(q,J.tete);if(J.base&&MX==null)MX=null;if(J.liens&&J.liens.length)J.liens.forEach((l,i)=>AT[i]=[ecr(q,l[0]),l[1]*EGT])}};
const apres=(c,cs,R,q,a)=>{const u=cs+DC,X=q.gx,G=ZG;voir({...q,R});
 posees(c,u,1-sm(w(u,I.part+.4,I.fin-.3)));
 /* sa masse lui échappe et défonce le palier */const b=u-I.masse,XM=X-120;if(b>0){MOULE.cratere(c,XM,b,1,CR);MOULE.poids(c,XM,b,.72,TON)}
 TR.forEach((t,i)=>{const z=u-t;if(z>0&&z<1&&BR[i])F6.ton('feu',()=>F6.boom(c,[lp(BR[i][1][0],BR[i][0][0],CA[i]),lp(BR[i][1][1],BR[i][0][1],CA[i])],z,64,70+i,{dur:.4}))});
 jour(c,u,X,a,.34);
 /* la lumière qu'elle gardait emplit le casque, en sort et vient à nous */if(TE){const v=sm(w(u,I.debout,I.lumiere))*(1-sm(w(u,I.part+.2,I.part+.9)));if(v>.01){c.save();c.globalCompositeOperation='screen';LB.da.glow(c,TE[0],TE[1],170,'255,196,104',.55*v);LB.da.glow(c,TE[0],TE[1],50,'255,244,214',.9*v);c.restore()}F6.ton('feu',()=>CHU.vers(c,cs,C1.lan(),{t0:TF.part-.1,x:TE[0],w:30,h:0,y:TE[1],n:240,d:1.1,haut:150,v:.86}))}};
const avant=(c,cs,q)=>{const u=cs+DC,X=q.gx,b=u-I.masse;jour(c,u,X,u,1);if(b>0){SA[SALLE].blessure(c,X-130,ZG+6,b,150,23,IMPACT[SALLE].G);MOULE.cratere(c,X-120,b,0,CR)}
 for(const [t,p,k] of [[TR[0],BR[0]&&BR[0][0],1.6],[TR[1],BR[1]&&BR[1][0],1.4],[I.masse,[X-120,ZG-30],1.2],[I.cendre,TE||[X,150],.75]]){const v=u-t;if(p&&v>0&&v<1.6)VI.choc(c,p,v*k+.12,1)}};
const contre=(c,u,q)=>{if(u<0){return}if(u<DC&&q)voir(q);if(u>E.part[1]+.1)return;ESP.arme(c,u,E);ESP.corps(c,u,E);
 for(const [x,t,l,s] of [[390,DC-.03,170,51],[200,1.36,130,52],[168,1.76,130,53],[410,I.mord2-.03,180,54],[214,2.66,140,55],[180,2.9,140,56],[132,I.casse2+.12,170,57]])MOULE.botte(c,x,u-t,l,s)};
/* sa fin : la cendre prend par les pieds et les mains, monte dans le jour ; le casque s'en va le dernier */
const chute=(c,O,u,h,o)=>{const B=O.B,T=o.I.tete,D=1.75,R=Math.hypot(B[2]-B[0],B[3]-B[1])*.46,part=(x,y)=>.02+1.12*(1-Math.min(1,Math.hypot((x-T[0])*.8,y-T[1])/R))+.05*Math.sin(y/17+x/31);
 CHU.ronge(c,O,u,part,'#fff0d2',2.6);
 const P=CHU.points(O,640,o.cle),V=[];for(let i=0;i<84;i++){const q=P[i*7],z=(u-part(q[0],q[1])+.03)/.8;if(z>0&&z<1)V.push([lp(q[0],T[0],.35*z)+20*Math.sin(i+z*4),q[1]-190*z*z-26*z,(13+20*HZ(i,48))*Math.sin(PI*Math.pow(z,.5))])}if(V.length)F6.ton('gravat',()=>F6.masse(c,V,'feu',.7,.42));
 c.save();P.forEach((q,i)=>{const z=(u-part(q[0],q[1])+.03-.08*HZ(i,42))/(.9+.8*HZ(i,43));if(z<=0||z>1)return;/* elle monte en tournant dans le rai */const an=z*5*(i%2?1:-1)+i,x=lp(q[0],T[0]+12,.6*z)+(18+50*z)*Math.sin(an)*Math.min(1,z*3),y=q[1]-60*z-420*z*z,e=(1+2.6*Math.pow(HZ(i,44),2.2)*1.5)*(1-.45*z),g=Math.cos(an);c.globalAlpha=(1-z*z)*Math.min(1,z*9);c.fillStyle=z>.35&&i%3?['#ffe9b8','#ffd084','#fff8e6'][i%3]:['#a39a96','#d6cdc6','#f6eee4','#6d6670'][i%4];const A_=i+z*7;c.beginPath();c.moveTo(x+Math.cos(A_)*e*1.7,y+Math.sin(A_)*e*1.1);c.lineTo(x-Math.sin(A_)*e*.8,y+g*e*.8);c.lineTo(x-Math.cos(A_)*e*1.3,y-Math.sin(A_)*e);c.lineTo(x+Math.sin(A_)*e*.7,y-g*e*.9);c.fill()});c.restore();return u>=D};
return MOULE({I,E,TF,DL:3.3,EC:{fin:5.6,p:46},agonie,chute,apres,avant,contre,noir:(c,u)=>{const v=Math.min(1,u*2.4)*(1-sm(w(u,I.part,I.fin-.3))),k=.6-.12*sm(w(u,I.masse,I.debout));c.fillStyle=`rgba(6,5,16,${k*v})`;c.fillRect(-170,-60,1400,660);const e=ESP.vie(E,u);if(e>0){c.save();c.globalCompositeOperation='screen';LB.da.glow(c,290,E.sol-210,460,'255,190,96',.24*e);c.restore()}},
 chocs:[[DC,7],[TR[0],10],[I.mord2,7],[TR[1],12],[I.masse,19],[I.masse+.24,5]],
 eclats:()=>[[DC,croc(DC),1.7,-.3,16],[TR[0],BR[0]&&BR[0][0],2.1,-.4,24],[I.mord2,croc(I.mord2),1.7,-.3,16],[TR[1],BR[1]&&BR[1][0],2.5,-.4,28]],
 cam:[[0,{z:1,x:560,y:120}],[DC,{z:1.03,x:560,y:80}],[I.casse1,{z:1.06,x:520,y:80}],[I.casse1+.12,{z:1.02,x:580,y:80},'out'],[I.mord2,{z:1.04,x:580,y:80}],[I.casse2,{z:1.08,x:540,y:90}],[I.casse2+.1,{z:1.03,x:600,y:90},'out'],[I.masse,{z:1.07,x:640,y:300},'vif'],[I.debout,{z:1.02,x:700,y:240}],[I.lumiere,{z:1.07,x:740,y:240}],[I.part,{z:1.05,x:720,y:200}],[7,{z:1}],[99,{}]],
 noms:[[0,I.touche,'Il lance l’ancre'],[I.touche,I.casse1,'La première chaîne casse'],[I.casse1,I.casse2,'La seconde aussi'],[I.casse2,I.masse,'Sa masse lui échappe'],[I.masse,I.lumiere,'Elle se redresse'],[I.lumiere,I.part,'Elle part en cendre, debout'],[I.part,I.fin,'Sa lumière vient à nous']]})})();
