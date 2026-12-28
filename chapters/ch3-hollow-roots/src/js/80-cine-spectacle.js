/* ---------- FILMS3 : deux plans du film refaits (planche docs/planches/src-c3-spectacle, scène 5, validée le 25 déc. 2026) ----------
   perdu (intro, plan D) : les racines le prennent, le traînent dans le noir du bois ; un silence ; des yeux s'ouvrent. tour (outro, plan 3) : la lumière monte, éclate au clocher et balaie toute la forêt.
   Durées et légendes inchangées (CINE3_D). K5 : les outils du film (80-cine.js), qui appelle ces deux plans. Instants : CT.d et CT.o3 (80-cine.js), lus aussi par les sons. ---------- */
const FILMS3=(K5,T5,V5)=>{
const {HZ:hz,sm:lis,eo:vif,w:fen,lp:mel,rais:rais_}=LB.grands,{TAU_,bmp_,chocs,camera,vise,geo,plein,voile,noir,halo,crete,poud5,yeux1}=OUT3;
/* le perdu, jusqu'au craquement : le vent souffle sa bougie, il tombe à genoux */
const PD0=[[0,{lean:.06,k:0,g:[-28,-58],r:0}],[1.1,{lean:-.04,k:0,g:[-26,-64],r:0}],[T5.souffle,{lean:.2,k:0,g:[-20,-56],r:-.2},2],[1.75,{lean:.3,k:.1,g:[-17,-52],r:-.1}],[2.02,{lean:.12,k:.15,g:[-19,-54],r:0}],[T5.tombe,{lean:.55,k:1,g:[-26,-22],r:-.7},1],[2.55,{lean:.72,k:1,g:[-24,-12],r:-.9}],[2.9,{lean:.8,k:1,g:[-22,-10],r:-1}]];
const PD5=PD0.concat([[T5.perce+.12,{lean:-.5,k:.8,g:[-34,-62],r:-1},2],[3.3,{lean:-.36,k:.9,g:[-36,-54],r:-1}],[3.5,{lean:.92,k:1,g:[-46,-10],r:-1},1],[99,{lean:.98,k:1,g:[-48,-7],r:-1}]]);
const CAM5a=camera([[0,1.85,500,392],[1.3,2.1,512,400],[2.2,2.25,520,408],[2.9,2.4,526,410],[3.1,2.2,530,398],[3.4,2.1,540,402],[4.35,1.75,700,392],[5.0,1.42,640,372],[7,1.6,650,362]]);
/* une racine qui sort de terre, passe derrière lui, s'enroule et tire : de la base (dans le bois) à la prise */
const RACP=['#0d0a07','#271c12','#4a3521','#765a38','#a98a5a','#dcc794'];
const bras5=(c,A,B,h,w_,q,sd,t)=>{if(q<=.02)return;const P=[],n=34;for(let i=0;i<=n;i++){const u=i/n*q,x=mel(A[0],B[0],u),y=mel(A[1],B[1],u)-h*Math.sin(Math.PI*Math.min(1,u*1.02))+5*Math.sin(u*9+t*5+sd)*Math.sin(Math.PI*u);P.push([x,y])}LB.matiere.ronce(c,P,w_*.62,{w1:w_*.2,ton:RACP,seed:sd,pas:5,nu2:1,t})};
const perdu=(c,v,t)=>{const D=T5,b=K5.bmp;c.save();
  const q=Math.pow(fen(v,...D.tire),1.7),pr=vif(fen(v,D.perce,D.perce+.22)),fond=lis(fen(v,3.7,4.6)),x0=528,x=mel(x0,900,q),y=mel(468,448,fond),s=K5.pv(468)*1.18*mel(1,.72,fond),se=chocs(v,[[D.tombe,4],[D.perce,9],[D.tire[0],6]])+(v>2.45&&v<D.perce?1.6*fen(v,2.45,2.9):0);
  vise(c,CAM5a(v),v,se);
  const deux=c=>[{k:1,x:404,y:452,d:0},{k:2,x:458,y:449,d:.16}].forEach((V,i)=>{const s=K5.pv(V.y)*1.1,a=D.perce+.12+V.d,r1=lis(fen(v,a+.1,a+.9)),r2=lis(fen(v,D.yeux+.2+V.d,D.yeux+1.1+V.d)),rec=26*r1+34*r2,mv=(v>a+.1&&v<a+.9)||(v>D.yeux+.2+V.d&&v<D.yeux+1.1+V.d),P=K5.suite([[0,{lean:.08,k:0,g:[-28,-60],r:0}],[1.2+V.d,{lean:.02,k:0,g:[-29,-68],r:0}],[1.7+V.d,{lean:.16,k:0,g:[-24,-58],r:0}],[a-.1,{lean:.12,k:0,g:[-28,-60],r:0}],[a+.14,{lean:-.28,k:.16,g:[-22,-66],r:.1},2],[a+.7,{lean:-.1,k:.05,g:[-30,-68],r:0}],[D.yeux+.1,{lean:.1,k:0,g:[-33,-68],r:0}],[D.yeux+.45,{lean:-.26,k:.14,g:[-22,-64],r:0},2],[1e3,{lean:-.2,k:.12,g:[-22,-62],r:0}]],v);
    P.g[1]+=v>a?Math.sin(v*31+i)*.8:0;K5.mur(c,V.x-rec,V.y,s,t,{k:V.k,still:!mv,ph:-K5.foulee(rec,s),tete:-.05,peur:lis(fen(v,a,a+.2)),out:i===0&&v>D.mort-.2||i===1&&v>D.mort,fume:v>D.mort-.2?1:0,P},true)});
  K5.scene(c,t,{cov:.95,luc:0,perso:deux});
  /* le sol se fend autour de lui avant que ça sorte */
  const f5=lis(fen(v,2.45,2.95));if(f5>0)for(const [dx,dy,w_]of[[44,3,34],[-40,7,26],[86,9,24]])CHEF3.fente(c,x0+dx,470+dy,w_*f5,1);
  /* sillons de ses doigts sur les dalles, le long du chemin */
  if(q>0){for(let i=0;i<4;i++){const y1=472+i*2.6,xa=x0-38+i*3,xb=x-52*s+i*2;if(xb>xa){c.strokeStyle='rgba(22,17,10,.75)';c.lineWidth=1.5;c.beginPath();c.moveTo(xa,y1);for(let j=1;j<=8;j++)c.lineTo(mel(xa,xb,j/8),mel(y1,y+4+i*2,j/8)+Math.sin(j*2+i)*.8);c.stroke()}}}
  const P=K5.suite(PD5,v),tb=v>2.5&&v<2.95?Math.sin(v*70)*1.2:q>0&&q<1?Math.sin(v*60)*1.3:0,out=v>D.souffle+.05,vide=v>D.tombe-.02;P.lean+=.02*Math.sin(t*2.1);
  const bois=[880,440],ta=[x+4,y-34*s],pi=[x+12*s,y-7];
  if(v<4.75){bras5(c,[bois[0]+20,452],[ta[0]-8*s,ta[1]-6],78*(1-.75*fen(v,3.3,3.5)),12,pr,3,t);bras5(c,[bois[0]-10,470],pi,42*(1-.7*fen(v,3.3,3.5)),9,pr,8,t);
    PERSO.vill(c,x+tb,y,s,t,{k:0,still:true,out,vide,fume:v>D.souffle+.1&&!vide?1:0,roots:0,tete:.25*b(v-1.45,.2,.5)-.35*lis(fen(v,3.35,3.6)),peur:pr,P});
    /* devant lui : la ceinture, l'épaule, le poignet */if(pr>.4){const g=fen(v,D.perce+.05,D.perce+.4);for(const [yy,r_,sd]of[[-36,15,11],[-52,13,14]]){const Q=[];for(let i=0;i<=10;i++){const a=-.35+(Math.PI+.7)*i/10*g;Q.push([x+tb+3*s+Math.cos(a)*r_*s*1.15-(P.lean)*(-yy)*.55*s,y+yy*s*(1-.35*Math.max(0,P.lean))+Math.sin(a)*6*s])}LB.matiere.ronce(c,Q,2.5*s,{w1:1.3*s,ton:RACP,seed:sd,nu:1,nu2:1,t})}
      bras5(c,[x0+30+(x-x0),476],[x+P.g[0]*s*.7,y+P.g[1]*s+9],9*s,5.5,pr*(1-.0*q),17,t)}}
  K5.bougieSol(c,x0-24,471,K5.pv(468)*1.18,v-D.tombe,t);
  K5.eclat(c,x0+10,464,v-D.perce,18,['#7a3f31','#5a4128','#a08455','#3a2c1a'],190,83,474);poud5(c,x0+20,470,v-D.perce,.7,84);K5.poudre(c,x0,470,(v-D.tombe)*1.2,.5,81);
  for(let i=0;i<9;i++){const tt=mel(D.tire[0]+.1,D.tire[1],i/9),xx=mel(x0,900,Math.pow(fen(tt,...D.tire),1.7));poud5(c,xx,470,v-tt,.34,90+i);if(v>tt&&v-tt<.6)eclats(c,xx-10,468,v-tt,3,['#2a1f13','#4a3c22'],110,120+i,473,600)}
  K5.vent(c,v-D.souffle+.4,1.6,20,35,350,470,620);
  /* le noir : d'abord son recoin, puis tout le bois ; il ne reste que deux bougies */
  const n0=.25*lis(fen(v,1.3,2.2)),n1=lis(fen(v,...D.noir)),n=Math.max(n0,mel(n0,.965,n1)),c1_=1-lis(fen(v,D.mort-.2,D.mort-.12)),c2_=1-lis(fen(v,D.mort,D.mort+.08));
  noir(c,n,[[404-60,412,175,.55*c1_],[458-60,412,175,.55*c2_],[x,440,190*(1-n1)+2,.9*(1-n1)]],'#02060a');
  if(n1<1){const k=lis(fen(v,3.6,4.5));if(k>0){const g=c.createRadialGradient(872,410,10,872,410,270);g.addColorStop(0,'rgba(2,6,10,'+k+')');g.addColorStop(.3,'rgba(2,6,10,'+.9*k+')');g.addColorStop(.6,'rgba(2,6,10,'+.45*k+')');g.addColorStop(1,'rgba(2,6,10,0)');c.fillStyle=g;c.fillRect(600,140,560,560)}}
  /* il est toujours là : deux yeux, plus hauts que lui, puis tous les autres */
  const ap=lis(fen(v,6.2,7)),e1=lis(fen(v,D.yeux,D.yeux+.3))*(1-.95*bmp_(v-5.62,.05,.07));yeux1(c,772-12*ap-15*(1+.35*ap),352+8*ap,1,.95*e1*(1+.35*ap),v,0);yeux1(c,772-12*ap+15*(1+.35*ap),352+8*ap,-1,.95*e1*(1+.35*ap),v,0);
  [[672,398,.62],[862,384,.8],[628,340,.46],[906,318,.55],[716,300,.4],[826,292,.48],[584,388,.42]].forEach(([X_,Y,z],i)=>{const e=lis(fen(v,D.autres+i*.09,D.autres+.2+i*.09))*(1-.9*bmp_(v-6.3-hz(i,3)*.5,.05,.06));if(e>.03){c.save();c.translate(X_,Y);c.scale(z,z);for(const m of[1,-1])yeux1(c,-m*15,0,m,e,v+i,-.4);c.restore()}});
  c.restore();const fi=fen(v,6.86,7);if(fi>0){voile(c,'rgba(2,5,8,'+fi+')')}};
/* ---------- la tour rallumée ---------- */
const BEL=[DEC.TX,136];
const CAM5b=camera([[0,1.95,DEC.TX+10,392],[.5,1.95,DEC.TX+6,388],[2.3,2.1,DEC.TX,172],[2.7,2.55,DEC.TX,150],[2.8,1.9,DEC.TX,160],[3.4,1.08,470,280],[3.6,1.05,474,276],[6,.89,466,302]]);
/* rayon de l'onde de lumière dans la clairière */
const R5=v=>1250*Math.pow(fen(v,V5.eclat,V5.plaine+.1),1.15);
/* seconde du plan (v) et temps de la montée (u) : la lumière monte, puis l'onde allume les bougies en passant */
const plan=v=>v<V5.eclat?mel(V5.u[0],V5.u[1],fen(v,...V5.monte)):mel(V5.u[1],V5.u[2],fen(v,V5.eclat+V5.bougies[0],V5.eclat+V5.bougies[1]));
/* écran élargi : en reculant, le cadre garde la largeur du bois (le décor s'arrête au bord des ailes) */
const CAMT=(c,v)=>{const [z,x,y]=CAM5b(v),G=geo(c),E=Math.max(0,G.w/G.k-960)/2;return[z*mel(1,(480+E)/(480+.2*E),lis(fen(v,V5.eclat,V5.recul+.3))),x,y]};
const tour=(c,v,dessin)=>{const rec=lis(fen(v,V5.recul,V5.fin)),K=CAMT(c,v),el_=K[0]/CAM5b(v)[0];
  plein(c,G=>{c.fillStyle='#0d241f';c.fillRect(0,0,G.w,G.h)});c.save();const se=chocs(v,[[V5.eclat,7]]);vise(c,K,v,se);const up=dessin(plan(v));c.restore();K5.nuit(c,.1*(1-up));DEC.front(c);
  c.save();vise(c,K,v,se);const d=v-V5.eclat,r=R5(v),ret=lis(fen(v,1.9,V5.retient))*(1-fen(v,V5.eclat,V5.eclat+.05));
  /* on recule dans le bois : le sol du premier plan, puis les troncs et les ronces par lesquels on est venu passent de chaque côté, et la lumière les prend à leur tour */
  if(rec>0){crete(c,mel(640,534,lis(fen(v,3.5,4.35))),'#17301f',5,v);crete(c,mel(690,566,rec),'#0c1c17',9,v);c.restore();c.save();const zz=mel(2.4,.94,vif(fen(v,3.4,5)))*el_;c.translate(451,240);c.scale(zz,zz);c.translate(-451,-240);FORET.cadre(c,1,v);c.restore();c.save();vise(c,K,v,se)}
  /* la nuit couvre encore la forêt ; juste avant l'éclat, tout retient son souffle */
  const L=[[BEL[0],420,120+60*fen(v,...V5.monte),.7*(1-ret)],[BEL[0],mel(400,150,fen(v,...V5.monte)),150,.9]];if(d>0)L.push([BEL[0],BEL[1],r,1],[BEL[0],BEL[1]+40,r*1.25,1]);
  noir(c,mel(.5,.72,ret)*(d>0?1-lis(fen(v,V5.eclat+.75,V5.plaine)):1),L,'#041019');
  halo(c,BEL[0],BEL[1],40+50*ret,'255,214,130',.9*Math.max(ret,.0));
  if(d>0){/* derrière l'onde, la forêt prend l'or ; les troncs jettent leur ombre au loin */
    c.save();c.globalCompositeOperation='overlay';const G=c.createRadialGradient(BEL[0],BEL[1]+30,0,BEL[0],BEL[1]+30,Math.max(1,r));G.addColorStop(0,'rgba(255,200,96,.85)');G.addColorStop(.7,'rgba(255,186,84,.6)');G.addColorStop(.93,'rgba(255,224,150,.75)');G.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=G;c.fillRect(-500,-300,1960,1140);c.restore();
    const R_={r:Math.max(10,r),a:[]};for(let i=0;i<20;i++)R_.a.push([i*TAU_/20+.24*hz(i,5),.02+.06*hz(i,3),.7+.3*hz(i,6)]);rais_(c,BEL[0],BEL[1],R_,.5*Math.exp(-d*.7),'255,222,150');
    halo(c,BEL[0],BEL[1],330,'255,214,130',.85*Math.exp(-d*.8)+.12);halo(c,BEL[0],BEL[1],70,'255,250,226',.9);
    /* feuilles et poussière d'or emportées par le front */for(let i=0;i<90;i++){const an=hz(i,201)*TAU_,q=r*(.72+.3*hz(i,202)),x=BEL[0]+Math.cos(an)*q,y=BEL[1]+Math.sin(an)*q*.8+20*hz(i,203);if(y>520||q<30)continue;c.save();c.translate(x,y);c.rotate(an+d*6*(hz(i,204)-.5));c.globalAlpha=.9;c.fillStyle=['#ffe6a8','#e0a04c','#8d9a4a'][i%3];const z=1.6+3.4*hz(i,205);c.beginPath();c.moveTo(-z*1.6,0);c.quadraticCurveTo(0,-z,z*1.6,0);c.quadraticCurveTo(0,z,-z*1.6,0);c.fill();c.restore()}
    }
  c.restore()};
return{perdu,tour,plan}};
