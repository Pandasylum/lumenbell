/* ================= La fin du Colosse =================
   Son vrai corps du Chapitre I, vivant jusqu'au bout : le bâton lui enfonce le crâne, le feu qui couvait déborde par la plaie et par toutes ses fentes, il tombe à genoux, lâche son marteau, s'abat, et sa pierre se défait en braise.
   u : secondes depuis le choc. TF : ses instants ; les poses partent toujours de celle où le choc l'a pris. */
{const TF={deborde:.34,genou:1.02,cale:1.12,chute:1.86,cede:2.55,part:3.7,fin:4.7};
let FP_={cle:null};const agonie=(u,P0)=>{const cle=[P0.hx,P0.hy,P0.a,P0.te,P0.ma].map(v=>v.toFixed(3)).join();if(FP_.cle!==cle)FP_={cle,p:GS.piste([
 [0,{}],[.07,{hx:26,hy:66,b:-.2,v:-.16,a:-.26,te:-.42,ja:3,Hx:-96,Hy:-60,yeux:1,vide:0,ete:0,ca:.8,foy:.9,feu:.5},'out'],[.17,{hy:68,a:-.28}],
 /* le feu le redresse, gueule au ciel */[.5,{hx:34,X:26,hy:40,b:.08,v:.12,a:.2,te:.3,ja:24,Hx:-176,Hy:-196,ho:1,emb:1,ca:1,foy:1,feu:1.35,tr:1,mx:150,my:-150,ma:84},'out'],[.8,{hx:38,X:58,hy:44,b:.09,v:.11,a:.21,te:.36,ja:23,Hx:-168,Hy:-206,feu:1.2}],
 /* les genoux */[TF.genou,{X:84,hx:10,hy:62,b:-.08,v:-.04,a:-.02,te:.24,ja:12,Hx:-120,Hy:-96,kf:1,kn:1,hl:.5,emb:.85,tr:.2,feu:.7},'in'],[TF.cale,{hx:8,hy:68,b:-.15,v:-.16,a:-.22,te:-.22,ja:16,Hx:-104,Hy:-44,hl:.75},'out'],[1.36,{hx:6,hy:61,b:-.08,v:-.06,a:-.08,te:.2,ja:8,Hx:-110,Hy:-62,ho:.6,hl:1,tr:0,emb:.7,feu:.45,yeux:.7,lan:.8}],
 [1.58,{hx:0,hy:60,b:-.12,v:-.08,a:-.1,te:.06,ja:6}],
 /* il s'abat, face contre dalles */[TF.chute,{hx:-26,hy:73,b:-.74,v:-.38,a:-.36,te:.42,ja:4,el:.76,Hx:-226,Hy:-26,ho:.9,lib:1,yeux:.4,feu:.2,lan:.45},'in'],[TF.chute+.09,{hy:78,a:-.4,te:.5,ja:9},'out'],[TF.chute+.28,{hy:74,te:.74,a:-.37,ja:3}],[TF.cede,{hy:75,te:.78,ja:2,yeux:0,emb:.2,foy:.5,feu:0,ca:1,lan:0}],[9,{}]],{kf:0,kn:0,hl:0,lib:0,lan:1,...P0})};return FP_.p(u)};
/* ce qui en reste : un tas de vraies pierres de lui, le feu entre elles, puis la braise les mange du bord et les emporte */
const chuteC=(c,O,u,h,o)=>{const B=O.B,F=o.I.foyer,D=TF.fin-TF.cede,S=OM.morceaux(B,13,11,7),
 T_=OM.calque('tas1',[B[0],B[1],B[2],B[3]],O.d,g=>{for(const p of S){const z=HZ(p.k,21),t0=.03+.26*z+.0007*Math.hypot(p.c[0]-F[0],p.c[1]-F[1]),v=Math.max(0,u-t0),bas=Math.max(0,-p.c[1]-10-Math.max(8,74-.36*Math.abs(p.c[0]-F[0]))*z),y=Math.min(bas,60*v+900*v*v),q=bas>0?y/bas:sm(w(v,0,.3)),re=bas>30&&y>=bas?7*Math.max(0,Math.sin(Math.PI*w(v,Math.sqrt(bas/900),Math.sqrt(bas/900)+.2))):0;CHU.bout(g,O,p.P,[-(p.c[0]-F[0])*.16*q+(z-.5)*16*q,y-re,(HZ(p.k,24)-.5)*2*q,p.c[0],p.c[1],1+.12*q,1+.12*q],1)}
  /* le feu couve dessous et se voit dans tous les jours */g.globalCompositeOperation='destination-over';const L=[];for(let i=0;i<17;i++){const x=F[0]-168+20*i,k=1-Math.abs(x-F[0])/215;L.push([x,-9-44*k*HZ(i,31),(17+16*HZ(i,32))*k*sm(w(u,.05,.4))])}F6.masse(g,L,'feu',.62+.08*Math.sin(u*9));const s_=1-sm(w(u,.06,.32));if(s_>0){g.globalAlpha=s_;OM.pose(g,O)}});
 const fini=CHU.ronge(c,T_,u,(x,y)=>1.76-.002*Math.abs(x-F[0])+.12*Math.sin(x*.061+y*.05)+.09*Math.sin(x*.12-y*.1+2)+.007*y,'#ffbe58',2.2);return fini||u>=D};
/* autour de lui, au repère de la salle : R son tracé de l'instant, q celui des combos */
const apres=(c,u,R,q,a)=>{const I=R&&R.I,G=ZG,X=q.gx,fo=I?ecr(q,I.foyer):[X,G-120];
 /* 1. la plaie crache : le feu part de dedans */if(u<1.5&&I){F6.boom(c,fo,u-TF.deborde+.18,150,61,{an:null,dur:.62});LB.matiere.eclats(c,fo[0],fo[1],u-TF.deborde+.16,22,620,71,{n:'rouille',sol:G,s:1.7,vie:1.3})}
 /* 2. et par la gueule, vers la voûte */const k=sm(w(u,TF.deborde-.06,.5)),k0=.98*sm(w(u,.72,1.08));if(k>.02&&k0<.95&&I){const g=ecr(q,I.gueule),A=[-150,-250];LB.matiere.souffle(c,v=>[g[0]+A[0]*v-26*Math.sin(v*2.6),g[1]+A[1]*v*(1-.12*v)],v=>(13+44*Math.pow(v,.8))*k*(1-.5*k0),k0,.35+.65*k,a,'feu',{nl:12})}
 /* 3. ses genoux, son marteau, puis tout son poids */const pou=(x,t,l,h,s,o)=>LB.matiere.poussiere(c,x,G+4,u-t,l,h,s,o||{});pou(X-40,TF.genou,250,58,3);pou(X+190,1.3,150,38,5);pou(X-60,TF.chute,520,120,7,{dur:1.5,dense:1});for(const [x,an] of [[-190,-2.5],[-60,-1.9],[90,-.9]])LB.matiere.eclats(c,X+x,G-6,u-TF.chute-.02,8,360,81+x,{n:'rouille',sol:G,an,ouv:1,s:1.3});
 /* 4. la braise monte de lui, de plus en plus haut */const P=[];for(let i=0;i<150;i++){const t0=i<50?TF.chute+1.6*HZ(i,91):TF.part-.3+1*HZ(i,91),v=(u-t0)/(1.1+.9*HZ(i,92));if(v<=0||v>=1)continue;P.push([X-190+330*HZ(i,93)+22*Math.sin(v*5+i),G-14-60*HZ(i,94)-330*Math.pow(v,1.25)*(.5+.5*HZ(i,95)),(2.2+3.6*HZ(i,96))*(1-v*v),i+u*5])}if(P.length)F6.grainsM(c,'feu',P,.62,.95)};
/* la salle reçoit sa lumière quand il se défait */
const avant=(c,u,q)=>{const v=u-TF.cede-.55;if(v>0)VI.choc(c,[q.gx-30,ZG-90],v*.75,1)};
const secousse=u=>[[TF.genou,4],[1.3,2],[TF.chute,8]].reduce((n,[t,f])=>u>=t&&u<t+.7?n+f*Math.exp(-(u-t)*7)*Math.sin((u-t)*58):n,0);
GS.agonie=agonie;GS.TF=TF;GS.brise=u=>u<TF.cede?null:u-TF.cede;GS.chute=chuteC;GS.apres=apres;GS.avant=avant;GS.sec=secousse;}
