/* ================= Le Colosse : le contre et la mort, d'un seul mouvement =================
   Gardien du pont, il tient jusqu'au bout. Notre esprit lui relève la gueule d'un coup de crosse, puis la lui abat sur le crâne, à deux mains. Il plie, plante ses poings dans les dalles et porte encore, comme la pile d'un pont ; tout son feu part par son dos et s'étale à la voûte.
   Le feu tarit, la pierre noircit, il ne bouge plus. L'esprit pèse une dernière fois : la pile cède d'un coup, droit vers le bas. Il reste un tas de pierres et des braises.
   u : secondes depuis le départ du contre ; les deux coups tombent à DM et DC, comme avant. */
const C6B=(()=>{const M=LB.matiere,PI=Math.PI;
const I={bas:DM,touche:DC,mains:2.36,porte:2.62,tarit:3.5,gel:3.72,cede:3.96,part:5,fin:6.7},r=t=>t-DC;
const TF={deborde:9,genou:9,cale:9,chute:9,cede:r(I.cede),part:r(I.part),fin:r(I.fin)};
/* ---- notre esprit ---- il ramasse, relève, prend la crosse à deux mains par-dessus la tête, abat, pèse, puis pousse la pile */
const E={K:2.55,sol:ZE,L:74,cour:.25,ne:[0,.42],part:[4.8,5.4],arme:{ne:[.2,.5],fn:c=>{}},
 cles:[[0,22,-104,-1.4,0,.3,1,250],[.3,-6,-92,-.5,-.1,.7,2,244],[.6,-30,-70,.86,-.22,1.2,2.6,262],[.82,14,-72,.66,.02,1.8,2,330],[I.bas,58,-96,-.62,.2,2.4,-6,372,1],[1.14,58,-108,-.86,.12,1.4,0,378],
  /* la crosse passe derrière la tête */[1.36,48,-146,-1.5,-.12,1.2,2,366],[1.66,36,-158,-2.3,-.3,1.2,2.4,360],[1.86,58,-150,-1.35,.04,2,0,376],[DC,72,-94,-.5,.34,2.6,-7,400,1],[2.2,72,-84,-.44,.38,1.6,-2,402],
  /* il pèse, le géant remonte sous lui */[I.porte,70,-92,-.54,.3,1.2,1,402],[3.1,71,-90,-.52,.32,1,1.4,402],[I.gel,70,-90,-.52,.3,.7,1,402],[3.84,66,-100,-.62,.2,.9,1.4,400],/* une dernière fois, tout son poids */[I.cede,74,-74,-.3,.44,2,-4,404,1],[4.2,66,-66,-.14,.4,1.6,-2,404],[4.7,26,-104,-1.3,.02,.6,1,396],[9,24,-104,-1.4,0,.3,1,396]],
 pas:{ar:[204,[.34,.62,206,7],[.66,.92,292,14],[1.5,1.74,276,7],[1.8,DC,306,8]],av:[304,[.1,.34,318,6],[.74,I.bas-.02,470,14],[1.2,1.44,424,8],[1.74,DC-.03,486,18]],
  plie:[[0,1],[.6,16],[.84,10],[I.bas,2],[1.42,1],[1.7,2],[DC,13],[2.2,15],[I.porte,10],[I.gel,11],[3.84,6],[I.cede,17],[4.2,16],[4.7,2]],deux:[[0,0],[.34,1],[1.06,1],[1.26,0],[1.9,0],[DC+.02,1],[4.3,1],[4.6,0]],recul:[[0,0],[1.4,0],[DC,3],[4.7,0]]}};
/* ---- le Colosse ---- */
const agonie=MOULE.piste([[r(I.bas)-.01,{}],
 /* la gueule relevée, il part en arrière, un bras au ciel */[r(I.bas)+.09,{X:30,hx:36,hy:22,b:.1,v:.15,a:.3,te:.46,ja:22,Hx:-176,Hy:-210,ho:1,foy:1,feu:1,yeux:1,ete:0,vide:0,ouv:0},'out'],[r(1.4),{X:40,hx:38,hy:34,b:.09,v:.12,a:.24,te:.34,ja:24,Hx:-190,Hy:-190}],
 /* il se jette, gueule ouverte : la crosse retombe dessus */[r(1.86),{X:16,hx:10,hy:18,b:-.02,v:0,a:0,te:.02,ja:24,Hx:-170,Hy:-236,feu:1.25}],[-.01,{X:12,hx:4,hy:18,b:-.05,a:-.04,te:-.04}],
 [.07,{X:8,hx:2,hy:70,b:-.26,v:-.2,a:-.34,te:-.46,ja:2,Hx:-150,Hy:-70,ca:.8,emb:.2,kf:.4,kn:.5},'out'],
 /* les deux poings dans les dalles */[r(I.mains),{X:6,hx:0,hy:76,b:-.25,v:-.17,a:-.3,te:-.34,ja:6,Hx:-150,Hy:-6,ho:0,kf:1,kn:1,hl:1,emb:.4,ca:1.1},'in'],
 /* et il porte */[r(I.porte),{X:4,hy:58,b:-.16,v:-.1,a:-.2,te:.22,ja:24,tr:.7,emb:.46,ca:1.3,foy:1,yeux:1},'out'],[r(2.95),{hy:62,a:-.22,te:.16,tr:1}],[r(3.24),{hy:56,a:-.18,te:.32,tr:.9}],[r(I.tarit),{hy:60,a:-.21,te:.2,ja:16,tr:.35,emb:.3,foy:.8}],
 [r(I.gel),{hy:62,a:-.22,te:.08,ja:9,tr:0,emb:.06,foy:.5,yeux:.12,feu:.1}],[r(I.cede)-.02,{hy:62,yeux:0,emb:0,foy:.3}],[r(I.cede)+.12,{hy:86,a:-.3,te:-.2,b:-.22},'in'],[99,{}]]);
/* ---- autour ---- */
const PIERRE=['#0d0716','#1d1129','#33203c','#4c3350','#6d4f69','#977590'],MARBRE=['#2c2740','#5a5274','#8c84a2','#bdb4c8','#e2d9e4','#fffaf2'],TON={n:'brune',dalle:MARBRE,voute:'255,196,140'},CR={RX:236,fond:['#160a14','#3a1a1c','#7a3a24'],quartiers:['#3a2430','#51333a','#271722'],tranche:'#33222e',arete:'rgba(255,214,176,.6)',ombre:'16,8,18',
 dedans(c,x,y,RX,RY){/* la braise dort au fond */const k=.6+.2*Math.sin(LX_t*3),L=[];for(let i=0;i<12;i++)L.push([x+(HZ(i,431)-.5)*RX*1.1,y+(HZ(i,432)-.5)*RY,8+10*HZ(i,433)]);c.save();c.globalAlpha*=k;F6.masse(c,L,'feu',.42);c.restore()}};
let FO=null,TE=null,GU=null,LX_t=0;
const apres=(c,cs,R,q,a)=>{const u=cs+DC,I_=R&&R.I,X=q.gx,G=ZG;LX_t=u;if(I_&&u<I.cede){FO=ecr(q,I_.foyer);TE=ecr(q,I_.tete);GU=ecr(q,I_.gueule)}if(!FO)return;
 /* les poings : les vraies dalles cèdent sous chacun */const v=u-I.mains;if(v>0){MOULE.poids(c,X-50,v,.62,TON)}const h=u-DC;if(h>0&&h<1.6)for(const d of [-1,1])M.poussiere(c,X-20+d*150,G+4,h,210,40,31+d,{n:'brune',dur:1.1,vx:d*80});
 /* tout son feu part par son dos, monte et s'étale sous la voûte */const k=sm(w(u,I.mains,I.porte+.16)),k0=sm(w(u,I.tarit-.36,I.tarit+.16));if(k>.01&&k0<.98){const g=[FO[0]+66,FO[1]-70],H=g[1]+30;/* la voûte est à y -30 */
   for(const d of [-1,1]){const z=sm(w(u,I.porte-.02,I.porte+.55));if(z>.02)M.souffle(c,q=>[g[0]+20+d*(20+430*z*q),-4+34*Math.pow(1-q,3)+9*Math.sin(q*9+a*6)+46*q*q],q=>(66-34*q)*(1-.3*k0),k0,.12+.88*z,a+d,'feu',{nl:13})}
   /* le feu sort par trois fentes du dos et se rejoint */for(const [dx,dy,h] of [[-74,-14,.5],[52,-26,.46]])M.souffle(c,q=>[g[0]+dx*(1-q*.8)+7*Math.sin(q*7+a*8+dx)*q,g[1]+dy-H*h*q],q=>(3+40*Math.pow(q,.6))*(.3+.7*k),k0,k,a+dx,'feu',{nl:9});
   M.souffle(c,q=>[g[0]+22*q+13*Math.sin(q*6-a*9)*q,g[1]-H*q],q=>(5+88*Math.pow(q,.55))*(.4+.6*k),k0,k,a,'feu',{nl:15});
   c.save();c.globalCompositeOperation='screen';const f=k*(1-k0)*(.85+.15*Math.sin(a*37));LB.da.glow(c,g[0]+10,30,430,'255,132,54',.42*f);LB.da.glow(c,g[0]+10,60,190,'255,196,110',.3*f);c.restore()}
 /* des braises en pluie retombent de la voûte */{const P=[];for(let i=0;i<90;i++){const z=(u-I.porte-.35-1.5*HZ(i,441))/(1+.5*HZ(i,442));if(z>0&&z<1)P.push([X-420+900*HZ(i,443)+18*Math.sin(z*7+i),8+(G-14)*z*z,(1.8+3*HZ(i,444))*(1-.4*z),i+u*5])}if(P.length)F6.grainsM(c,'feu',P,.7,.95)}
 /* la pile cède : droit vers le bas, tout son poids */const b=u-I.cede-.16;if(u>I.cede+.16)MOULE.cratere(c,X-20,b,1,CR);if(b>0&&b<3){MOULE.poids(c,X-20,b,1.05,TON);if(b<1.2)F6.boom(c,[X-10,G-34],b,120,29,{an:-PI/2,dur:.45});M.eclats(c,X-20,G-90,b,26,860,53,{n:PIERRE,an:-PI/2,ouv:3.2,sol:G+4,s:2,vie:1.8,g:1200})}
 /* ses braises vont à notre lanterne */{const P=[];for(let i=0;i<54;i++){const t0=I.cede+.5+1.7*HZ(i,91),z=(u-t0)/(1.1+.9*HZ(i,92));if(z>0&&z<1)P.push([X-200+360*HZ(i,93)+22*Math.sin(z*5+i),G-14-60*HZ(i,94)-300*Math.pow(z,1.25)*(.5+.5*HZ(i,95)),(2+3*HZ(i,96))*(1-z*z),i+u*5])}if(P.length)F6.grainsM(c,'feu',P,.66,.95)}CHU.vers(c,cs,C1.lan(),{t0:TF.part,x:X-20,w:180,h:80})};
const avant=(c,cs,q)=>{const u=cs+DC,X=q.gx,f=u-I.mains,b=u-I.cede-.16;if(f>0)S1.blessure(c,X-90,ZG+6,f,170,23,'255,140,60');if(b>0){S1.blessure(c,X-20,ZG+6,b,220,27,'255,140,60');MOULE.cratere(c,X-20,b,0,CR)}
 for(const [t,p,k] of [[DC,TE||[X,240],1.7],[I.mains,[X-50,ZG-20],1.5],[I.cede+.16,[X,ZG-90],1]]){const v=u-t;if(v>0&&v<1.4)VI.choc(c,p,v*k+.15,1)}};
const contre=(c,u,q)=>{if(u<0||u>E.part[1]+.1)return;if(q&&q.R&&q.R.I&&u<I.cede){FO=ecr(q,q.R.I.foyer);TE=ecr(q,q.R.I.tete);GU=ecr(q,q.R.I.gueule)}ESP.corps(c,u,E);MOULE.botte(c,470,u-I.bas+.02,150,51);MOULE.botte(c,486,u-DC+.03,220,53);MOULE.botte(c,470,u-I.cede,150,57);
 /* le premier coup lui crache le feu de la gueule */const v=u-DM;if(v>0&&v<1&&GU){F6.boom(c,[GU[0],GU[1]-10],v,100,41,{an:-1.2,dur:.5});M.eclats(c,GU[0],GU[1],v,18,760,43,{n:'rouille',an:-1.3,ouv:1.8,sol:ZG,s:1.3,vie:1.4})}};
return MOULE({I,E,TF,DL:2.6,t0:DM,EC:{fin:4.9},agonie,chute:GS.chute,apres,avant,contre,bascule:n=>GS.tf1(n?TF:null),nuit:u=>.56*(1-sm(w(u,I.cede+.1,I.cede+.4))),
 chocs:[[DM,9],[DC,15],[I.mains,12],[I.cede+.16,20],[I.cede+.44,6]],
 eclats:()=>[[DM,GU,2,-1.2,20],[DC,TE,2.8,-PI/2,30],[I.cede,TE,1.3,-PI/2,0]],
 cam:[[0,{z:1,x:560,y:300}],[.7,{z:1.03,x:480,y:340}],[DM,{z:1.04,x:640,y:220}],[1.7,{z:1.02,x:620,y:200}],[DC,{z:1.09,x:680,y:360},'vif'],[I.mains,{z:1.11,x:680,y:430}],[I.porte+.4,{z:1.02,x:660,y:200}],[I.tarit,{z:1.01,x:660,y:200}],[I.cede,{z:1.07,x:680,y:380}],[I.cede+.18,{z:1.11,x:680,y:440},'vif'],[5.4,{z:1}],[99,{}]],
 noms:[[0,I.bas,'Il lui relève la gueule'],[I.bas,I.touche,'Il arme à deux mains'],[I.touche,I.mains,'Il l’écrase'],[I.mains,I.tarit,'Il porte encore, son feu à la voûte'],[I.tarit,I.cede,'Il s’éteint'],[I.cede,I.part,'La pile cède'],[I.part,I.fin,'Ses braises viennent à nous']]})})();
