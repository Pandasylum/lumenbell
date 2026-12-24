# Planches des morts du chapitre II, phases I et II : le C2 construit (site/ch2/index.html) + le dessin Après + page.js (barre des temps).
# Usage : python3 build.py voix|ancien|voix-entree|phare-entree|phare-passage|intro|outro|voix-gestes|ancien-gestes|phare-gestes|fond-gestes|voix-contres|ancien-contres|phare-contres|fond-contres|voix-ronde [sortie]. Rien ici n'entre dans le jeu avant validation.
import sys,pathlib,re
H=pathlib.Path(__file__).parent;R=H.parents[2];Q=sys.argv[1]
import os
# C2_SITE : le jeu d'avant le codage de l'Ancien (git show 6879209:site/ch2/index.html), les prises ci-dessous le visent
s=pathlib.Path(os.environ.get('C2_SITE',R/'site/ch2/index.html')).read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:80],s.count(x));s=s.replace(x,y)
def lis(n):return(H/n).read_text(encoding='utf-8')
if Q in('voix','voix-entree'):
  TITRE='La mort de la Voix Creuse';AV="[[0,1.4,'Charge du Veilleur',1],[1.45,3.1,'Rayon',1],[3.1,3.5,'Explosion'],[3.5,4.8,'S’aplatit'],[4.8,6.5,'Coule, la trappe s’ouvre']]";PLA="{o:MV,phase:2,av:7.4,gestes:%s}"%AV
  rep("function cineBoss(){",lis('voix.js')+"function cineBoss(){")
  rep("  if(ph===2&&k==='out'){\n","  if(ph===2&&k==='out'&&MV.on){MV.mort(t);return}\n  if(ph===2&&k==='out'){\n")
  rep("if(ph===2&&k==='out')fadeAll(clamp((t-6.5)/.7,0,1));","if(ph===2&&k==='out')fadeAll(MV.on?MV.noir(t):clamp((t-6.5)/.7,0,1));")
  rep("if(S.cine&&S.cine.k==='out')sinkGlow(gt-S.cine.t0);","if(S.cine&&S.cine.k==='out'){if(MV.on)MV.sous(gt-S.cine.t0);else sinkGlow(gt-S.cine.t0)}")
  # caméra, et l'eau qui en tient compte (le reflet relit l'image)
  rep("  [bg1,bg2,bg3][ph-1]();\n  ctx.save();","  VUE.z=1;VUE.x=W/2;VUE.y=H/2;if(S.cine&&ph===2&&S.cine.k==='out'&&MV.on){Object.assign(VUE,MV.cam(gt-S.cine.t0));ctx.translate(W/2,H/2);ctx.scale(VUE.z,VUE.z);ctx.translate(-VUE.x,-VUE.y)}\n  [bg1,bg2,bg3][ph-1]();\n  ctx.save();")
  rep("let REF_=null;","const VUE={x:480,y:270,z:1};let REF_=null;")
  rep("x.drawImage(c,0,Math.round((GY-h)*sc),LB.ailes.rw(c),Math.round(h*sc),0,0,bw,bh);","x.drawImage(c,0,Math.round(((GY-h-VUE.y)*VUE.z+H/2)*sc),LB.ailes.rw(c),Math.round(h*VUE.z*sc),0,0,bw,bh);")
  rep("Math.ceil(bh/T.n),-E+dx-3,u*H2,W+2*E+6,H2/T.n+.5)","Math.ceil(bh/T.n),VUE.x-(W/2+E)/VUE.z+dx-3,u*H2,(W+2*E)/VUE.z+6,H2/T.n+.5)")
  rep("s.drawImage(cv,Math.round((x0+(LB.ailes.E||0))*sc),Math.round((GY-SRC)*sc),w,h,0,0,w,h)","s.drawImage(cv,Math.round(((x0-VUE.x)*VUE.z+W/2+(LB.ailes.E||0))*sc),Math.round(((GY-SRC-VUE.y)*VUE.z+H/2)*sc),w*VUE.z,h*VUE.z,0,0,w,h)")
  rep("ctx.drawImage(c,0,Math.round((GY-h)*sc),LB.ailes.rw(c),Math.round(h*sc),-E,-h,W+2*E,h)","ctx.drawImage(c,0,Math.round(((GY-h-VUE.y)*VUE.z+H/2)*sc),LB.ailes.rw(c),Math.round(h*VUE.z*sc),VUE.x-(W/2+E)/VUE.z,-h,(W+2*E)/VUE.z,h)")
  rep("ctx.drawImage(c,Math.round(L.x0*sc),Math.round((GY-h)*sc),Math.round(L.w*sc),Math.round(h*sc),L.x0,-h,L.w,h)","ctx.drawImage(c,Math.round(((L.x0-VUE.x)*VUE.z+W/2+E)*sc),Math.round(((GY-h-VUE.y)*VUE.z+H/2)*sc),Math.round(L.w*VUE.z*sc),Math.round(h*VUE.z*sc),L.x0,-h,L.w,h)")
  rep("function lagK(t){","function lagK(t){if(S.cine.k==='out')return MV.reflet(t);")
  rep("return{mix,pose,facePos,","return{lagSnap,mix,pose,facePos,")
  rep("  if(S.phase!==2)return;const Z=SP.pres","  if(S.phase!==2||S.cine&&MV.on)return;const Z=SP.pres")
  rep("const D=CINE_V.die,o=D.order.indexOf(si),m=sg(t,D.t+(o<0?si:o)*D.step,D.d)","const D=CINE_V.die,o=D.order.indexOf(si),m=sg(t,MV.on?MV.PRE+MV.VZ.miroirs[0]+(o<0?si:o)*MV.VZ.miroirs[1]:D.t+(o<0?si:o)*D.step,D.d)")
  rep("if(S.mode==='cine'&&S.cine&&gt-S.cine.t0>=CINE_LEN[S.phase][S.cine.k])endCine();","")
  # le corps du jeu, avec les prises de la scène
  rep("if(i===0&&S.vPose)P.defait=S.vPose.defait||0;","if(i===0&&S.vPose){if(MV.on)Object.assign(P,S.vPose);else P.defait=S.vPose.defait||0}")
  rep("P.chant=ch;return P}})();","if(!(i===0&&S.vPose&&MV.on))P.chant=ch;return P}})();")
  rep("q[1]=T_.y0+dx*150+T_.h*u*(1-dx*.6)+C*r*.13*u","if(P.eff>0){const e=P.eff,b=Math.sin(Math.PI*Math.min(1,u*1.02));q[0]+=S*r*e*(.95*b+.30*u)+e*b*9*Math.sin(u*10+th*3.1);}q[1]=(P.eff>0?lp(T_.y0,146,P.eff)+(lp(T_.h,40,P.eff))*u+P.eff*6*Math.sin(u*9+th*2.3)*Math.sin(Math.PI*u):T_.y0+dx*150+T_.h*u*(1-dx*.6))+C*r*.13*u")
  rep("function gorge(c,s,T,P,a,main){const g=s.sing,dx=(P.defait||0)**2,","function gorge(c,s,T,P,a,main){const g=s.sing,dx=P.eff!=null?Math.min(1,P.eff*1.25):(P.defait||0)**2,")
  rep("y0=-54+dx*150,y1=54+18*g","y0=-54+dx*(P.eff!=null?196:150),y1=54+18*g+(P.eff!=null?dx*100:0)")
  rep("S=sin(q),dx=(P.defait||0)**2;\n","S=sin(q),dx=P.eff!=null?P.eff**(i?1:1.6):(P.defait||0)**2;\n")
  rep("ey=B.e[1]+dx*140;","ey=B.e[1]+dx*(P.eff!=null?204:140);")
  rep("wy=lp(wy,ey+62,dx)}","wy=lp(wy,P.eff!=null?186:ey+62,dx)}{const Z=P.cible&&P.cible[i];if(Z&&Z[2]>0){wx=lp(wx,Z[0],Z[2]);wy=lp(wy,Z[1],Z[2])}}")
  rep("e=want-g[i];e-=TAU*Math.round(e/TAU);","e=(P.cible&&P.cible[i][2]>0?want+P.cible[i][2]*Math.atan2(Math.sin(P.cible[i][3]-want),Math.cos(P.cible[i][3]-want)):want)-g[i];e-=TAU*Math.round(e/TAU);")
  rep("l=Math.hypot(dx,dy)||1;ox/=ol","l=Math.hypot(dx,dy)||1;ox/=ol",0)
  rep("function mantelet(c,s,T,P,a){const dx=(P.defait||0)**2,oy=dx*128","function mantelet(c,s,T,P,a){const dx=P.eff!=null?P.eff:(P.defait||0)**2,oy=dx*(P.eff!=null?192:128)")
  rep("const a=c.globalAlpha,dx=(P.defait||0)**2;c.save();c.translate(0,40);","const a=c.globalAlpha,dx=P.eff!=null?P.eff:(P.defait||0)**2;c.save();c.translate(0,40);")
  rep("manche(c,s,A1,1,T,P);if(!P.mains)main_(c,s,A1,1,T,P,a);","if(!P.devant)manche(c,s,A1,1,T,P);if(!P.mains&&!P.devant)main_(c,s,A1,1,T,P,a);")
  rep("  manche(c,s,A0,0,T,P);mantelet(c,s,T,P,a);\n  c.save();c.translate(-6*dx,dx*128);c.translate(0,-52);c.rotate(P.tete+sin(T*1.1)*.05-dx*.5);c.translate(0,52);","  if(!P.devant)manche(c,s,A0,0,T,P);mantelet(c,s,T,P,a);\n  c.save();c.translate(-6*dx,dx*(P.eff!=null?212:128));c.translate(0,-52);{const e2=P.eff!=null?ez((P.eff-.45)/.55):0;c.rotate(P.tete+sin(T*1.1)*.05*(1-dx)-dx*.5-e2*.72);c.scale(1-.12*e2,1-.30*e2)}c.translate(0,52);")
  rep("else gl(c,o[0],o[1]+6,30,'120,80,200',.35*(1-dx));c.restore();\n","else gl(c,o[0],o[1]+6,30,P.eff!=null?'80,220,200':'120,80,200',(P.eff!=null?.7:.35)*(1-dx));c.restore();\n  if(P.devant){manche(c,s,A1,1,T,P);main_(c,s,A1,1,T,P,a);manche(c,s,A0,0,T,P)}\n")
  rep("c.drawImage(im,-36,-42,72,84);\n  c.save();c.clip(pFO);","const VIF=P.fac?MV.glace(c,im,P,pFO,pFA):pFO;if(!P.fac)c.drawImage(im,-36,-42,72,84);\n  c.save();c.clip(pFO);if(P.fac)c.clip(VIF);")
  rep("bl=(T%3.7)<.13?.12:1,R=1+ch*.6","bl=((T%3.7)<.13?.12:1)*(P.ferme!=null?P.ferme:1),R=1+ch*.6")
  rep("const lo=T%8.5,sac=ez((T%3.1-.2)/.16)-ez((T%3.1-1.5)/.18),ex=","const lo=P.voir?0:T%8.5,sac=P.voir?0:ez((T%3.1-.2)/.16)-ez((T%3.1-1.5)/.18),ex=(P.voir?P.voir[0]:0)")
  rep("ey=5+1.5*sin(T*1.1)-sac","ey=5+(P.voir?P.voir[1]:0)+1.5*sin(T*1.1)-sac")
  # l'eau garde l'image de la Veilleuse à part ; les rubans suivent la robe et se couchent
  rep("S.lagRef={img:snap,","S.lagRef={keep,img:snap,")
  rep("  s.drawImage(keep,0,0);\n  S.lagRef","  if(S.cine.k!=='out')s.drawImage(keep,0,0);\n  S.lagRef")
  rep("let x=R[0],y=R[1],an=R[2]+s.turn*.2;","const ef=P.eff||0;let x=R[0]+ef*(14+r*6),y=R[1]+ef*(174-R[1]-r*3),an=R[2]+s.turn*.2;")
  rep("x+=cos(aj)*l;y+=sin(aj)*l}\n    c.globalAlpha=a*(r>1","{const ch=ef>0?Math.sin(Math.PI*Math.min(1,ef))*.9*u:0,A2=ef>0?lp(aj,.05*Math.sin(j*1.3+r),ef*ef)+ch*(1-ef):aj,l2=l*(1-.45*ef);x+=cos(A2)*l2;y+=sin(A2)*l2;if(ef>0&&y>181-r*2)y=181-r*2}}\n    c.globalAlpha=a*(r>1")
  rep("q.fillStyle='rgba(150,240,215,.65)'","q.fillStyle=S.cine.k==='out'?'rgba(120,235,215,.30)':'rgba(150,240,215,.65)'")
  # les éclats en orbite tombent un à un quand elle renonce
  rep("sz=(9+k%3*3)*.8/22*(1+.22*z),b=q*1.5+rt*.5+k;\n    ctx.save();ctx.translate(X,Y);","sz=(9+k%3*3)*.8/22*(1+.22*z),b=q*1.5+rt*.5+k;const cu=P.cal?gt-S.cine.t0-MV.PRE-1.1-k*.62:0,cy=cu>0?430*cu*cu:0;if(Y+cy>GY+8)continue;\n    ctx.save();ctx.translate(X,Y+cy);")
if Q=='voix-entree':
  TITRE='L’entrée de la Voix Creuse';AV="[[0,.9,'Noir'],[.9,2.2,'Les éclats s’assemblent'],[2.2,3,'Elle grandit dans la glace'],[3,3.6,'Elle sort'],[3.6,4.8,'Son nom']]";PLA="{o:ME,phase:2,k:'in',av:4.8,gestes:%s}"%AV
  rep("function cineBoss(){",lis('voix-entree.js')+"function cineBoss(){")
  rep("  if(ph===2&&k==='in'){\n","  if(ph===2&&k==='in'&&ME.on){ME.entree(t);return}\n  if(ph===2&&k==='in'){\n")
  rep("if(S.cine&&ph===2&&S.cine.k==='out'&&MV.on){Object.assign(VUE,MV.cam(gt-S.cine.t0))","if(S.cine&&ph===2&&MV.on){Object.assign(VUE,(S.cine.k==='in'?ME:MV).cam(gt-S.cine.t0))")
  rep("function lagK(t){","function lagK(t){if(S.cine.k==='in'&&ME.on)return ME.reflet(t);")
  rep("if(c.k==='in'){const L=CINE_V.lit;","if(c.k==='in'&&ME.on)return ME.eclaire(si,t);if(c.k==='in'){const L=CINE_V.lit;")
  rep("function shardLit(s,st){const c=ctx,on=st.on,off=st.off;","function shardLit(s,st){const c=ctx,on=st.on,off=st.off;if(st.u!=null)ME.passante(s,st);")
  rep("if(S.cine&&S.cine.k==='in')CV.ripple(CV.tm(gt-S.cine.t0),voicePos(0))","if(S.cine&&S.cine.k==='in'){if(ME.on)ME.onde(gt-S.cine.t0);else CV.ripple(CV.tm(gt-S.cine.t0),voicePos(0))}")
  rep("if(ph===2&&k==='in')title(CV.tm(t),3.1,PH[2].eye(),PH[2].boss(),CH_COL[2]);","if(ph===2&&k==='in'){title(ME.on?t:CV.tm(t),ME.on?ME.EZ.titre:3.1,PH[2].eye(),PH[2].boss(),CH_COL[2]);if(ME.on)fadeAll(ME.noir(t))}")
  rep("if(S.cine.k!=='out')s.drawImage(keep,0,0);","if(S.cine.k!=='out'&&!ME.on)s.drawImage(keep,0,0);")
  rep("q.fillStyle=S.cine.k==='out'?","q.fillStyle=S.cine.k==='out'||ME.on?")
  rep("  if(S.heroPose){pose='raise';","  if(S.heroVit){pose='walk';o={vit:S.heroVit}}\n  if(S.heroPose){pose='raise';")
if Q=='ancien':
  TITRE='La mort de l’Ancien de Rouille';AV="[[0,.38,'Vaincu'],[.38,1.12,'L’ancre l’entraîne'],[1.12,1.95,'Une jambe lâche'],[1.95,2.42,'Le harpon glisse'],[2.42,4.15,'Il s’écroule'],[4.15,6.25,'Dernier glas']]";PLA="{o:MA,phase:1,av:7.4,gestes:%s}"%AV
  rep("function cineBoss(){",lis('ancien.js')+"function cineBoss(){")
  # la vue s'approche : pièces cuites plus fin (au codage : seulement si le téléphone le permet)
  rep("SPR.k=clamp(SC,1.25,2)","SPR.k=clamp(SC*1.6,1.25,3)")
  rep("function corpsMort(t,N,anc){const b=corps(t),om={};","function corpsMort(t,N,anc){const b=MA.pose(t,corps(t)),om={};")
  rep("if(t>M.toll)ANFX.glasFin(t-M.toll)}","if(t>M.toll)ANFX.glasFin(t-M.toll);if(MA.on)MA.plus(t)}")
  rep("else fadeAll(sm((t-(CINE_LEN[1].out-1.15))/.8))}","else fadeAll(MA.on?MA.noir(t):sm((t-(CINE_LEN[1].out-1.15))/.8))}")
  rep("  [bg1,bg2,bg3][ph-1]();\n  ctx.save();","  if(S.cine&&ph===1&&S.cine.k==='out'&&MA.on){const v=MA.cam(gt-S.cine.t0);ctx.translate(W/2,H/2);ctx.scale(v.z,v.z);ctx.translate(-v.x,-v.y)}\n  [bg1,bg2,bg3][ph-1]();\n  ctx.save();")
  rep("if(S.mode==='cine'&&S.cine&&gt-S.cine.t0>=CINE_LEN[S.phase][S.cine.k])endCine();","")
if Q=='phare-entree':
  TITRE='L’entrée du Phare Noyé';AV="[[0,1.9,'L’épave'],[1.9,3.5,'Elle tremble'],[3.5,4.9,'La Sans-Fond sort'],[4.9,9.2,'Les pièces se placent'],[9.2,10.1,'Elle rentre'],[10.1,11.7,'La lanterne s’allume'],[11.7,13.1,'Premier faisceau, le dôme',1]]";PLA="{o:MP,phase:3,k:'in',av:13.8,gestes:%s}"%AV
  rep("function entree(c,t,rt_){",lis('phare-entree.js')+"function entree(c,t,rt_){if(MP.on)return MP.entree(c,t,rt_);")
  rep("const DA3=","const MP={on:true,len:13.8,entree:()=>0,cam:t=>{DA3();return MP.cam(t)},heros(){},get gestes(){DA3();return MP.gestes},set gestes(v){Object.defineProperty(MP,'gestes',{value:v,writable:true})}};\nconst DA3=")
  rep("if(ph===3&&k==='in'){cineGuard(t);","if(ph===3&&k==='in'){if(MP.on)MP.heros(t);else{S.heroVit=0;S.heroDX=0;S.heroPose=S.heroAnim=null}cineGuard(t);")
  rep("if(S.cine&&ph===3&&S.cine.k==='in'){const C=CINE_P3","if(S.cine&&ph===3&&S.cine.k==='in'&&MP.on){const v=MP.cam(gt-S.cine.t0);ctx.translate(W/2,H/2);ctx.scale(v.z,v.z);ctx.translate(-v.x,-v.y)}else if(S.cine&&ph===3&&S.cine.k==='in'){const C=CINE_P3")
  rep("  if(S.heroPose){pose='raise';","  if(S.heroVit){pose='walk';o={vit:S.heroVit}}\n  if(S.heroPose){pose='raise';")
  rep("if(S.mode==='cine'&&S.cine&&gt-S.cine.t0>=CINE_LEN[S.phase][S.cine.k])endCine();","")
if Q=='phare-passage':
  TITRE='Le passage à la Sans-Fond';AV="[[.3,2.1,'Le Phare s’effondre'],[2.2,2.9,'La caisse tremble'],[3,4.05,'Elle se hisse'],[4.05,5.4,'Elle s’ouvre'],[4.85,12,'Son nom'],[5.6,9.6,'Les pièces volent à leur place']]";PLA="{o:MN,phase:3,k:'p2',av:12,gestes:%s}"%AV
  rep("function naissance(c,t,rt_,Z,tombees){",lis('phare-passage.js')+"function naissance(c,t,rt_,Z,tombees){if(MN.on)return MN.scene(c,t,rt_,tombees||[]);")
  rep("const DA4=(()=>{let L=null;","const MN={on:true,len:12,scene:()=>0,cam:t=>{DA4();return MN.cam(t)},heros(){},get gestes(){DA4();return MN.gestes},set gestes(v){Object.defineProperty(MN,'gestes',{value:v,writable:true})}};\nconst DA4=(()=>{let L=null;")
  rep("if(ph===3&&k==='p2'){pharNaissance(t);return}","if(ph===3&&k==='p2'){S.woundTs=[-99,-99];if(MN.on){DA4();MN.heros(t)}else{S.heroDX=0;S.heroPose=S.heroAnim=null}pharNaissance(t);return}")
  rep("if(once('pnGive')){","if(!MN.on&&once('pnGive')){")
  rep("title(t,CINE_PH.p2.open+.8,","title(t,MN.on?10:CINE_PH.p2.open+.8,")
  rep("if(S.cine&&ph===3&&S.cine.k==='in'){const C=CINE_P3","if(S.cine&&ph===3&&S.cine.k==='p2'&&MN.on){const v=MN.cam(gt-S.cine.t0);ctx.translate(W/2,H/2);ctx.scale(v.z,v.z);ctx.translate(-v.x,-v.y)}else if(S.cine&&ph===3&&S.cine.k==='in'){const C=CINE_P3")
  rep("if(S.mode==='cine'&&S.cine&&gt-S.cine.t0>=CINE_LEN[S.phase][S.cine.k])endCine();","")
if Q in('phare-entree','phare-passage'):
  # le corps validé et ses prises : les mêmes que la planche de la mort de la Sans-Fond
  import re as _re
  src=(H.parent/'src-c2-mort-sans-fond/build.py').read_text(encoding='utf-8')
  for l in src.splitlines():
    if l.startswith('rep(') and any(k in l for k in('NV.projD=D','q={def:Q.def','if(Q.bras)','q.def?[-2.5','!q.def&&COR','Q.vise?','Q.yeux','Q.face')):exec(l)
if Q=='intro':
  TITRE='L’intro du chapitre II';AV="[[0,6,'1 · La côte'],[6,13,'2 · Le Phare éteint'],[13,20,'3 · La plage'],[20,27,'4 · Le beffroi'],[27,33,'5 · Le Veilleur']]"
  PLA="{o:MI,av:33,gestes:%s,scene:t=>{t=Math.min(32.99,t);const i=PRO_SHOTS.filter(s=>t>=s).length-1,l=t-PRO_SHOTS[i],d=CINE_D.intro[i];drawPrologue(t);ctx.globalAlpha=1-Math.min(1,l/.8,(d-l)/.8);ctx.fillStyle='#000';ctx.fillRect(0,0,960,540);ctx.globalAlpha=1;return i<4?PCAP_TXT()[i]:''}}"%AV
  rep("const CDA=(()=>{","const MI={on:true,len:33,sans:0,gestes:[]};\nconst CDA=(()=>{")
  rep("  function still_(){return DK.still()}",lis('intro.js')+"  function still_(){return DK.still()}")
  rep("Q.barque(c,586,502,1.18,.24,BOC.map((h,i)=>mix(h,BO[i],.35)),LI2,1);","if(!MI.sans)Q.barque(c,586,502,1.18,.24,BOC.map((h,i)=>mix(h,BO[i],.35)),LI2,1);")
  rep("for(const d of['M424 446Q380 470 330 456Q300 448 282 462','M514 480Q470 508 420 498'])","for(const d of['M424 446Q380 470 330 456Q300 448 282 462','M514 480Q470 508 420 498'].slice(0,MI.sans?1:2))")
  rep("for(const d of['M424 445Q380 469 330 455Q300 447 282 461','M514 479Q470 507 420 497'])","for(const d of['M424 445Q380 469 330 455Q300 447 282 461','M514 479Q470 507 420 497'].slice(0,MI.sans?1:2))")
  rep("if(u<1){const q=rn(3+Math.floor(G.tm/5.2))","if(u<1&&!MI.on){const q=rn(3+Math.floor(G.tm/5.2))")
  # la rame, à part du reste des débris
  rep("debris:{z:1.1,y0:380,f:(c,m)=>{planche(","debris:{z:1.1,y0:380,f:(c,m)=>{if(MI.sans!==2){planche(")
  rep("690 449.4 724 435.4'));\n        c.fillStyle='rgba(2,8,14,.45)'","690 449.4 724 435.4'));\n        }if(MI.sans!==1){if(!MI.sans){c.fillStyle='rgba(2,8,14,.45)'")
  rep("c.ellipse(690,506,92,7,-.18,0,TAU);c.fill();line(","c.ellipse(690,506,92,7,-.18,0,TAU);c.fill()}line(")
  rep("c.stroke(P(d));\n        c.strokeStyle='rgba(10,26,32,.9)'","c.stroke(P(d));\n        }if(MI.sans===2)return;c.strokeStyle='rgba(10,26,32,.9)'")
  rep("c.fillStyle='rgba(2,6,10,.55)';c.beginPath();c.ellipse(318,505,50,7,0,0,TAU);c.fill();LB.drawWatcher(c,314,504,'idle',t,{dos:true,scale:1.16,glow:.8});","if(MI.on)MI.dos(c,t,G);else{c.fillStyle='rgba(2,6,10,.55)';c.beginPath();c.ellipse(318,505,50,7,0,0,TAU);c.fill();LB.drawWatcher(c,314,504,'idle',t,{dos:true,scale:1.16,glow:.8})}")
  # le Veilleur de dos : pas, vent, bâton qui se lève (à porter dans shared/ si c'est validé)
  rep("w=still()?0:Math.sin(t*1.9)*2.4,v=still()?0:Math.sin(t*1.9-1.1)*3,","vn=o.vent||0,w=still()?0:Math.sin(t*1.9)*2.4-vn*(9+5*Math.sin(t*5.3)),v=still()?0:Math.sin(t*1.9-1.1)*3-vn*(9+6*Math.sin(t*5.3-1.3)),")
  rep("c.save();c.translate(x,y);if(k!==1)c.scale(k,k);c.lineCap='round';c.lineJoin='round';\n    F('M-13 -20H-3V1H-15Q-15 -3 -12 -5ZM4 -20H14V-5Q17 -3 17 1H4Z',KP.cuir);\n    if(!ink){F('M-15 -1.4H-3V1.4H-15ZM4 -1.4H17V1.4H4Z','#150d18');tr(c,'M-12.4 -15.4H-3.4M4.4 -15.4H13.6',KP.laiton,1.6)}",
   "c.save();c.translate(x,y);if(k!==1)c.scale(k,k);c.lineCap='round';c.lineJoin='round';\n    if(o.pas&&!ink){[['M-13 -20H-3V1H-15Q-15 -3 -12 -5Z','M-15 -1.4H-3V1.4H-15Z','M-12.4 -15.4H-3.4'],['M4 -20H14V-5Q17 -3 17 1H4Z','M4 -1.4H17V1.4H4Z','M4.4 -15.4H13.6']].forEach((q,i)=>{c.save();c.translate(0,-7*o.pas[i]);F(q[0],KP.cuir);F(q[1],'#150d18');tr(c,q[2],KP.laiton,1.6);c.restore()});c.translate(0,o.houle||0);c.rotate(o.pench||0)}else{F('M-13 -20H-3V1H-15Q-15 -3 -12 -5ZM4 -20H14V-5Q17 -3 17 1H4Z',KP.cuir);\n    if(!ink){F('M-15 -1.4H-3V1.4H-15ZM4 -1.4H17V1.4H4Z','#150d18');tr(c,'M-12.4 -15.4H-3.4M4.4 -15.4H13.6',KP.laiton,1.6)}}")
  rep("const sb=[31,0-r*.6],st=[44,-139];","const sb=[31,0-r*.6+(o.bat||0)],st=[44,-139+(o.bat||0)];")
if Q=='outro':
  TITRE='L’outro du chapitre II';AV="[[0,7,'1 · Le matin'],[7,13,'2 · La cloche'],[13,19,'3 · La vallée'],[19,26,'4 · La forêt'],[26,33,'5 · Hollow Roots']]"
  PLA="{o:MO,av:33,gestes:%s,scene:t=>{t=Math.min(32.99,t);const S=[0,7,13,19,26],i=S.filter(s=>t>=s).length-1,l=t-S[i],d=CINE_D.outro[i];drawEpilogue(t);ctx.globalAlpha=1-Math.min(1,l/.8,(d-l)/.8);ctx.fillStyle='#000';ctx.fillRect(0,0,960,540);ctx.globalAlpha=1;return ECAP_TXT()[i]}}"%AV
  rep("const CDA=(()=>{","const MO={on:true,len:33,sans:0,gestes:[]};\nconst CDA=(()=>{")
  # les nouveaux gestes se posent à la fin des plans de l'outro
  k=s.index("Q.X().cerf(c,t,1)}})}};");k2=s.index("})();",k);s=s[:k2]+lis('outro.js')+s[k2:]
  # le vrai cerf du chapitre III : ses sources telles quelles ; seuls ses yeux sont relevés pour rester allumés par-dessus le contre-jour
  C3=R/'chapters/ch3-hollow-roots/src/js';k3=(C3/'45-p3-corps.js').read_text(encoding='utf-8');v="oeil(c,-37,15,1,ea,false,S.trail);c.globalAlpha=1;oeil(c,-50,-1,.55,ea*.85,false,S.trail*.6);";assert k3.count(v)==1 and k3.count('(SP.p3a)')==1
  k3=k3.replace(v,"YX=[c.getTransform(),ea];").replace('(SP.p3a)','({naiss:{}})')
  rep("const CDA=(()=>{","const CERF3=(()=>{let YX=null;"+(C3/'44-p3-boss.js').read_text(encoding='utf-8')+k3.replace("return{masque,","return{oeil,yeux:()=>YX,pose:B3.stagPose,masque,")+"return BN})();\n"+lis('cerf.js')+"\nconst CDA=(()=>{")
  # pièces qui s'animent à part : l'étoffe, la clochette, les tours proches
  rep("c.save();c.translate(-82,-3);c.fillStyle='rgba(16,10,28,.5)';c.beginPath();c.ellipse(478,","c.save();if(MO.sans)c.globalAlpha=0;c.translate(-82,-3);c.fillStyle='rgba(16,10,28,.5)';c.beginPath();c.ellipse(478,")
  rep("c.save();c.translate(863,GY-77);c.rotate(.1);","c.save();if(MO.sans)c.globalAlpha=0;c.translate(863,GY-77);c.rotate(.1);")
  rep("fleche(c,x,b-22,ty,'#38294e'","if(!MO.sans)fleche(c,x,b-22,ty,'#38294e'")
  # le cerf : place, tête baissée, tête qui tourne, paupières (o absent : le dessin du jeu)
  rep("function cerf(c,t,a){","function cerf(c,t,a,o){o=o||{};const yw=o.yw||0,oe=o.oe==null?1:o.oe,ba=o.ba||0;")
  rep("c.save();c.translate(480,362+Math.sin(t*.8)*2);c.globalAlpha=a;","c.save();c.translate(480+(o.x||0),362+Math.sin(t*.8)*2+(o.y||0));if(o.s)c.scale(o.s,o.s);c.rotate(o.r||0);c.globalAlpha=a;")
  rep("c.scale(m,1);\n    const d=m<0?0:1.7","c.scale(m*(1+m*yw*.20),1);c.save();c.translate(-m*yw*5,0);c.scale(1,1-.16*ba);\n    const d=m<0?0:1.7")
  rep("tr([8,-20,40,-16,38,14,22,34],4,mousse,.5);","c.restore();c.translate(m*yw*5,0);c.scale(1,1-.12*ba);tr([8,-20,40,-16,38,14,22,34],4,mousse,.5);c.translate(m*yw*7,0);")
  rep("c.ellipse(m*17,2,4,1.4,m*.45,0,7)","c.ellipse(m*17*(1-.12*Math.abs(yw))+yw*7,2,4*(1+m*yw*.18),Math.max(.12,1.4*oe),m*.45,0,7)")
if Q in('ancien','ancien-gestes','ancien-contres'):   # les épaules de l'Ancien : bras montés dans leurs cloches, tissu rivé sur la cloche, derrière la tête
  AP='MA.on' if Q=='ancien' else 'MG.on'
  rep("const ik=(ax,ay,bx,by,l1,l2,s)=>",lis('ancien-bras.js')+"const ik=(ax,ay,bx,by,l1,l2,s)=>")
  # face avant des deux cloches : la même, sans son creux
  for n,d,k in(('epN','EN','epNf'),('epL','EL','epLf')):
    a=s.index("  "+n+":[[-80");b=s.index("\n",a);l=s[a:b];assert l.count('cloche(c,'+d+')')==1
    s=s[:b]+"\n"+l.replace(n+':',k+':',1).replace('cloche(c,'+d+')','cloche(c,Object.assign({},'+d+',{creux:0}))').rstrip(',')+","+s[b:]
  # bras lointain
  rep("shF=B([SF[0]*cp-34*sin(ps),SF[1]-4*sin(ps)]);","RIG="+AP+",mF=RIG?suit('mF',st.om.ep0?0:1,7):0,shF=B([(SF[0]+(AXF[0]-SF[0])*mF)*cp-(34-8*mF)*sin(ps),SF[1]+(AXF[1]-SF[1])*mF-4*sin(ps)]),lF=FL1+(LF1-FL1)*mF;let aF=0;")
  rep("const K=ik(shF[0],shF[1],t[0],t[1],FL1,FL2,1);","const K=RIG?COUDE('F',shF,t,lF,FL2):ik(shF[0],shF[1],t[0],t[1],lF,FL2,1);if(RIG){aF=JEU('F',K.a1-PI/2);if(!st.om.ep0)EPAU(c,shF,aF,1.06,'epL')}")
  rep("c.rotate(K.a1-PI/2);note(c,'armUp');put2(c,'hautL',K.a1-PI/2);c.restore()}","c.rotate(K.a1-PI/2);c.translate(0,lF-FL1);note(c,'armUp');put2(c,'hautL',K.a1-PI/2);c.restore()}if(RIG&&!st.om.ep0)EPAU(c,shF,aF,1.06,'epLf');")
  # la plaque est rivée sur la cloche lointaine ; le tissu pend derrière le buste et la tête
  rep("if(!st.om.ep0){const p=B([-104*cp","if(RIG){if(!st.om.cape&&!q.cp.cape){const co=cos(aF),si=sin(aF),x=-4,y=EPAX-9,p=[shF[0]+x*co-y*si,shF[1]+x*si+y*co];if(S.cp)S.cp.N.cape={x:p[0],y:p[1]};etoffe(c,'e1',[p[0]+10,p[1]+3],14,8,12,-26-q.vx*.35,false);etoffe(c,'e0',[p[0],p[1]+2],17,11,17,-14-q.vx*.35,true);c.save();c.translate(p[0],p[1]);c.rotate(aF);put(c,'fibule');c.restore()}}else if(!st.om.ep0){const p=B([-104*cp")
  rep("if(!st.om.cape){let p=B([-120*cp","if(!st.om.cape&&(!RIG||q.cp.cape)){let p=B([-120*cp")
  # bras proche : chaque axe tourne, la main décrit un arc
  rep("cp=cos(ps),S=B([SN[0]*cp+30*sin(-ps),SN[1]+6*sin(ps)]);","cp=cos(ps),RIG="+AP+",mN=RIG?suit('mN',st.om.ep1?0:1,7):0,S=B([(SN[0]+(AXN[0]-SN[0])*mN)*cp-(30-6*mN)*sin(ps),SN[1]+(AXN[1]-SN[1])*mN+6*sin(ps)]),l1=L1+(LN1-L1)*mN;")
  rep("if(q.cp.hN){const g=q.cp.hN,w=q.cp.wN==null?1:q.cp.wN;H=[","const Hr=H;if(q.cp.hN){const g=q.cp.hN,w=q.cp.wN==null?1:q.cp.wN;H=[")
  rep("const K=ik(S[0],S[1],H[0],H[1],L1,L2,-1),r1=",("const K=RIG?COUDE('N',S,H,l1,L2):ik(S[0],S[1],H[0],H[1],l1,L2,-1)" if Q=='ancien' else "const K=RIG&&q.cp.hN&&!st.tient?AXES(S,ik(S[0],S[1],Hr[0],Hr[1],l1,L2,-1),COUDE('N',S,q.cp.hN,l1,L2),q.cp.wN==null?1:q.cp.wN,l1,L2):RIG?COUDE('N',S,H,l1,L2):ik(S[0],S[1],H[0],H[1],l1,L2,-1)")+",r1=")
  rep("c.save();c.translate(S[0],S[1]);c.rotate(r1);put2(c,'hautN',r1);c.restore();","const aN=RIG?JEU('N',r1):0;if(RIG&&!st.om.ep1)EPAU(c,S,aN,1.2,'epN');c.save();c.translate(S[0],S[1]);c.rotate(r1);c.translate(0,l1-L1);put2(c,'hautN',r1);c.restore();if(RIG&&!st.om.ep1)EPAU(c,S,aN,1.2,'epNf');")
  rep("const g=[K.ex+cos(K.a2)*(L2),K.ey+sin(K.a2)*(L2)];","const g=RIG?[K.hx,K.hy]:[K.ex+cos(K.a2)*(L2),K.ey+sin(K.a2)*(L2)];")
  rep("if(!st.om.ep1){const p=B([100*cp","if(!RIG&&!st.om.ep1){const p=B([100*cp")
  # le torse : une seule cloche porte la déchirure ; la tête a un cou et un collier
  rep("const ik=(ax,ay,bx,by,l1,l2,s)=>",lis('ancien-torse.js')+"const ik=(ax,ay,bx,by,l1,l2,s)=>")
  a=s.index("  buste:[[-110");b=s.index("\n  trou:",a);l=s[a:b];assert l.count(',CH))]')==1
  s=s[:b]+"\n"+l.replace('buste:','busteR:',1).replace(',CH))]',',CHR))]').rstrip(',')+",tailleR:[[-115,-210,230,110],c=>cloche(c,WAR)],"+s[b:]
  rep("tier('taille',WA,1,","const WA_=RIG?WAR:WA,CH_=RIG?CHR:CH,pt=RIG?ps*TORS:ps;tier(RIG?'tailleR':'taille',WA_,1,")
  for x in("pose(c,WA,a,.895","pose(c,WA,a+.2,.85","pose(c,WA,a,.72"):rep(x,x.replace('WA','WA_'))
  rep("put(c,'barre');put(c,'buste');","put(c,'barre');put(c,RIG?'busteR':'buste');")
  rep("const a=i/14*TAU-ps;pose(c,CH,a,.945","const a=i/14*TAU-pt;pose(c,CH_,a,.945")
  rep("pose(c,CH,a-ps,v,()=>put(c,k))","pose(c,CH_,a-pt,v,()=>put(c,k))");rep("pose(c,CH,a-ps,v,()=>put(c,'fuite'))","pose(c,CH_,a-pt,v,()=>put(c,'fuite'))")
  rep("{const nb=BLC.niv(),a=-.12-ps*.85","if(RIG)COEURB(c,q);else{const nb=BLC.niv(),a=-.12-ps*.85")
  rep("HOT=0;const h=q.B([-13,-192]);","HOT=0;const h=q.B("+AP+"?COEUR(q.ps):[-13,-192]);")
  rep("const n=B([-34-10*sin(ps),-256]);c.save();c.translate(n[0],n[1]);c.rotate(sp*.6+st.hr+q.tete);","const n=B(RIG?[-34*cp-26*sin(ps),-257]:[-34-10*sin(ps),-256]),rT=sp*.6+st.hr+q.tete*(RIG?.8:1);if(RIG)COU(c,q,n,rT,sp);c.save();c.translate(n[0],n[1]);c.rotate(rT);")
if Q in('ancien-gestes','ancien-contres'):
  # le buste : ressorts plus secs, il s'arrête net et vibre
  rep("const PS=res('ps',ps,S.cp?13:cine?9:15,.72),SPn=res('sp',sp,S.cp?13:cine?9:17,.62)","const mq=MG.on&&!cine&&!S.cp,PS=res('ps',ps,mq?30:S.cp?13:cine?9:15,mq?.55:.72),SPn=res('sp',sp,mq?32:S.cp?13:cine?9:17,mq?.48:.62)")
  # les rouages du corps tournent quand il arme
  rep("Z.vit=(Z.vit||0)+(G.roar||0)*DT*6;","Z.vit=(Z.vit||0)+(G.roar||0)*DT*6;if(mq)Z.vit+=.55*TOUR(PS,SPn);")
if Q=='ancien-gestes':
  TITRE='Les gestes de l’Ancien de Rouille';PLA="{o:MG,phase:1,combat:{len:19.5,phase:1,series:[{at:.6,sp:'wave',seed:77},{at:6.4,sp:'harpoon',seed:77},{at:12.6,sp:'final',seed:77}]},gestes:%s}"%("[[.6,1.6,'Coup d’ancre'],[1.56,1.68,'',1],[1.7,2.2,'Deuxième coup'],[2.16,2.28,'',1],[2.3,3.15,'Troisième coup'],[3.11,3.23,'',1],[3.67,4.05,'Il lève le pied'],[4.05,4.7,'Il l’abat, la vague part'],[4.66,4.78,'',1],[6.72,7.3,'Harpon : il arme'],[7.3,7.8,'Il lance de tout son corps'],[7.76,7.88,'',1],[8.4,9.3,'Il hale la chaîne'],[9.26,9.38,'',1],[9.4,9.8,'Second coup de reins'],[9.76,9.88,'',1],[10.2,11.1,'Il cueille le harpon'],[12.6,13.43,'Glas : il lève le poing'],[13.43,14.1,'Il frappe sa cloche'],[14.1,14.16,'',1],[14.6,14.68,'',1]]")
  rep("function cineBoss(){",lis('ancien.js')+lis('combat.js')+lis('crans.js')+lis('gestes-ancien.js')+"function cineBoss(){")
  rep("const cp=S.cp||{};ps+=cp.ps||0;","const cp=S.cp||MG.corps(st)||{};ps+=cp.ps||0;")
  rep("hx=res('hx',clamp(","hx=res('hx',(cp.hx||0)+clamp(")
  rep("const bb=bb0+min(12,","const bb=bb0+(cp.bb||0)+min(12,")
if Q in('phare-gestes','phare-rages'):
  TITRE='Les gestes du Phare';PLA="{o:MG,phase:3,combat:{len:19,phase:3,form:1,series:[{at:.6,sp:'bolt',seed:77},{at:5.5,sp:'chunk',seed:77},{at:11.5,sp:'spike',seed:77},{at:15.5,sp:'beam',seed:77}]},gestes:%s}"%("[[.9,1.7,'Foudre : elle pousse la lumière jusqu’à la lampe'],[1.7,2.5,'La lampe recule'],[1.79,1.91,'',1],[5.8,6.52,'Elle arrache un anneau'],[6.52,6.9,'Elle le lance'],[7.06,7.18,'',1],[7.35,7.95,'Elle le rattrape'],[7.95,8.12,'Second anneau, autre bras'],[8.11,8.23,'',1],[8.6,9.05,'Elle le remet'],[11.5,11.8,'Récifs : le poing se lève'],[11.8,12.5,'Il plante le harpon'],[12.54,12.66,'',1],[12.55,12.85,'Il recharge'],[12.85,13.6,'Deux coups serrés'],[13.59,13.71,'',1],[13.99,14.11,'',1],[15.8,16.8,'Faisceau : la tour se tord'],[16.8,18,'Elle accompagne le balayage'],[17.7,17.82,'',1]]")
  rep("function cineBoss(){",lis('combat.js')+lis('gestes-phare.js')+"function cineBoss(){")
  rep("const cf=cu>=0&&cu<.9?1-S01(cu,.25,.65):0;","MG.tour(c,s,pose,LQ);const cf=cu>=0&&cu<.9?1-S01(cu,.25,.65):0;")
  rep("NV.brasGauche(c,t,s,V);c.restore();etages(","if(!MG.gauche(c,t))NV.brasGauche(c,t,s,V);c.restore();etages(")
  rep("const R1=new Float32Array(NB*2),R2=","NV.reposG=poseRepos;const R1=new Float32Array(NB*2),R2=")
  rep("ep:f=>1+.09*Math.sin(lp(A,B,f)*1.5-t*1.7+2.4)})}","ep:f=>1+.09*Math.sin(lp(A,B,f)*1.5-t*1.7+2.4)+(MG.actif()?MG.renfle(lp(ua,ub,f)):0)})}")
  rep("{v:sg,rond:1,rond2:f1<.99})}};","{v:sg,rond:1,rond2:f1<.99,ep:MG.actif()&&NV.gorge?f=>1+MG.renfleL(lp(f0,f1,f),q):0})}};")
  rep("(pose.cage?pose.cage.y:0)*4],q.x-","(pose.cage?pose.cage.y:0)*4,MG.actif()&&NV.gorge?NV.gorge.p*200:0],q.x-")
  rep("  helice(c,t,true,dx);\n","  MG.monte(c,LQ);helice(c,t,true,dx);\n")
  # la chaîne nouée au poing le suit quand il lève le harpon
  rep("ceinture=(c,q)=>{poser(c,CE());","ceinture=(c,q)=>{const m=MG.actif()&&NV.poingD;if(m){chaine(c,[[500+m[0],G-58+m[1]],[526+m[0]*.6,G-8+m[1]*.45],[612,G-2],[683,G-19]],15,7);plaque(c,`M676 ${G-29}L696 ${G-29}L698 ${G-14}L674 ${G-14}Z`,LAI.base,[[`M676 ${G-29}L686 ${G-29}L685 ${G-14}L674 ${G-14}Z`,LAI.clair]],null,2)}else poser(c,CE());")
  # rages : la Nuit et le Morse
  rep("NV.leve=gk;","NV.leve=gk||G_PH.leve();")
  rep("const lv=.24*NV.leve;if(lv>0){for","const lv=.24*NV.leve;if(lv){for")
  rep("if(lv>0){c.save();c.translate(0,G);c.scale(1,1+lv)","if(lv){c.save();c.translate(0,G);c.scale(1,1+lv)")
  rep("if(hausse)c.restore();if(lv>0)c.restore();","if(hausse)c.restore();if(lv)c.restore();")
  rep("if(u>0&&u<1){D.sparks(ctx,D.TX,MG-10,u,30,170,'#dffcff',3);","G_PH.gerbeN(ctx,D);if(u>0&&u<1&&!G_PH.actif()){D.sparks(ctx,D.TX,MG-10,u,30,170,'#dffcff',3);")
  rep("if(dn<1){D.gl(ctx,px,py,70,","if(dn<1)G_PH.leurre(ctx,th,px,py,up,dn);if(dn<1){D.gl(ctx,px,py,70,")
  rep("else if(th.k==='beam'&&th.low){if(gt<","else if(th.k==='beam'&&th.low){G_PH.ras(ctx,th);if(gt<")
  rep("th.done?th.okT:null,nomPierre(th.ri));\n","th.done?th.okT:null,nomPierre(th.ri));G_PH.devant(ctx,th);\n")
if Q in('fond-gestes','fond-rages','fond-contres','fond-tenirs'):   # fond-tenirs se bâtit sur le jeu actuel (Phare et passage codés), sans C2_SITE
  TITRE='Les gestes de la Sans-Fond';PLA="{o:MG,phase:3,combat:{len:26.5,phase:3,form:2,series:[{at:.6,suite:'ring,moon,anch',seed:77},{at:9,suite:'trap,burst',seed:77},{at:16.5,suite:'lbeam,reform,disp',seed:77}]},gestes:%s}"%("[[.9,1.4,'Anneaux : elle se tend'],[1.4,2.5,'Une poussée par anneau'],[1.79,1.91,'',1],[2.13,2.25,'',1],[2.47,2.59,'',1],[2.93,3.83,'Ancre : elle se vrille en arrière'],[4.15,4.8,'Tout son corps part avec'],[4.56,4.74,'',1],[5.1,6,'Elle se redresse'],[6,6.6,'Elle s’abat'],[6.22,6.34,'',1],[9.3,10.1,'Cloches : elle les amène'],[10.2,10.6,'Elle recule les cloches'],[10.6,11.3,'Elle pousse à chaque coup'],[10.54,10.66,'',1],[11.86,13,'Éclat : elle se ramasse et tremble'],[13.06,13.9,'Elle s’ouvre d’un coup'],[13.0,13.12,'',1],[16.8,17.5,'Faisceaux : elle prend son élan'],[17.55,18.8,'Elle suit le balayage'],[18.28,18.46,'',1],[19.95,21.2,'Second faisceau'],[20.68,20.86,'',1],[21.9,22.9,'Elle referme la tour sur elle'],[23.15,24.6,'Le faisceau la repousse'],[24.04,24.22,'',1],[24.75,25.4,'Elle rejette tout'],[25.09,25.21,'',1]]")
  GF=lis('gestes-fond.js')
  if Q=='fond-contres':   # les gestes validables à part restent la base : le contre s'ajoute à la même posture
    GF=GF.replace('const MG=(','const GF=(',1).replace('const G_SF=MG;','const G_SF=GF;').replace('on=()=>X.on&&','on=()=>MG.on&&').replace('P.rot=l(P.rot,.13);return P','P.rot=l(P.rot,.13);MG.corps(P,t);return P').replace('k=cu>=0&&cu<1.3?','k=!MG.ici()&&cu>=0&&cu<1.3?')
    assert GF.count('MG.')==3,GF.count('MG.')
    GF=lis('contres-kit.js')+GF+lis('contres-fond.js')
  if Q=='fond-tenirs':
    GF=GF.replace('const MG=(','const G_SF=(',1).replace('const G_SF=MG;','').replace('on=()=>X.on&&','on=()=>')+lis('tenirs-fond.js')
  rep("function cineBoss(){",lis('combat.js')+GF+"function cineBoss(){")
  rep("}}s.med=m=>meds.forEach(f=>f(m));","}}meds.push(m=>G_SF.med(m));s.med=m=>meds.forEach(f=>f(m));")
  # rages : le Gouffre, la ronde de cloches, le Glas
  rep("IM_=()=>[MED.x,MED.y-27]","IM_=()=>G_SF.bou(MED.x,MED.y-27)")
  rep("an=-1.15+j*.55,L_=150+90*ouv+(j%2)*40,","an=-1.15+j*.55,L_=G_SF.actif()?(240+(j%2)*40)*ouv:150+90*ouv+(j%2)*40,")
  rep("[bx+sg*L_,by+Math.sin(an)*L_+onde],20-j*1.5,ouv)}","[bx+sg*L_,by+Math.sin(an)*L_+onde],20-j*1.5,G_SF.actif()?S01(ouv,.03,.09):ouv)}")
  rep("ouv=eio(S01(t,.4,1.1))*(1-S01(t,4.92,.09)),","ouv=eio(S01(t,.4,1.1))*(1-S01(t,4.92,G_SF.actif()?.24:.09)),")
  rep("gueule(c,rt_,R_,ouv);","gueule(c,rt_,R_,G_SF.actif()?(ouv>.14?Math.max(.85,ouv):0):ouv);")
  rep("D.ronde(c,T_,n,al,skip,1+2*wk);sonne.forEach(f=>f());","if(!G_SF.actif())D.ronde(c,T_,n,al,skip,1+2*wk);sonne.forEach(f=>f());if(G_SF.actif())G_SF.ronde(c,true);")
  rep("RB=BEACON_FX.rain.back,T_=RT(gt);\n","RB=BEACON_FX.rain.back,T_=RT(gt);G_SF.prep(D,T_,n,al,RD,wk);\n")
  rep("eclatee(c,pose,med,t,s.tent!=null?s.tent:.75,true);","G_SF.ronde(c,false);eclatee(c,pose,med,t,s.tent!=null?s.tent:.75,true);")
  rep("fxs.push(c=>{for(const th of KN){if(gt<th.t0||","fxs.push(c=>G_SF.tient(c,BX,BY,rock,fall));fxs.push(c=>{for(const th of KN){if(gt<th.t0||")
  # posture : penche, étire, ouvre la jupe ; tout passe par la déformation commune (manteau, jupe, yeux, racines des bras)
  if Q=='fond-tenirs':rep("*b,Y=y*h*lp(1,1.34,q.pli);if(q.def)","*b,Y=y*h*lp(1,1.34,q.pli);const g=q.r>=44?NV.G2:null;if(g)return[(X*(1-.55*g.et)*(1+Math.max(0,y+.35)*g.ev*1.15)-g.pen*(y-.14)*(1-.12*y))*q.r,(.14+(Y-.14)*(1+g.et)-Math.max(0,y)*g.ev*.35)*q.r];if(q.def)")
  else:rep("*b,Y=y*h*lp(1,1.34,q.pli);return[X*q.r,Y*q.r]}","*b,Y=y*h*lp(1,1.34,q.pli);const g=q.r>=44?NV.G2:null;if(g)return[(X*(1-.55*g.et)*(1+Math.max(0,y+.35)*g.ev*1.15)-g.pen*(y-.14)*(1-.12*y))*q.r,(.14+(Y-.14)*(1+g.et)-Math.max(0,y)*g.ev*.35)*q.r];return[X*q.r,Y*q.r]}")
  rep("a=PI/2-sg*(.15+.75*Math.abs(u)),en=","a=PI/2-sg*(.15+.75*Math.abs(u)+(NV.G2&&q.r>=44?NV.G2.ou*.9:0))+(NV.G2&&q.r>=44?NV.G2.tr:0),en=")
  if Q=='fond-tenirs':rep("...(q.def?[-2.5*r","...(q.def||NV.G2&&grand?[-2.5*r")
  else:rep("...(q.pli?[-1.62*r,","...(q.pli||NV.G2&&grand?[-1.85*r,-1.95*r,3.7*r,2.6*r]:q.pli?[-1.62*r,")
  rep("c.translate(.045*r*Math.sin(t*1.25-.9)*.7,0);","c.translate(.045*r*Math.sin(t*1.25-.9)*.7,0);if(NV.G2&&grand){const g=NV.G2;c.transform(1-.4*g.et,0,-g.pen,1+g.et,g.pen*.10*r,0)}")
  rep("g[1]-u[1]*120],g];ST.lunePts=P;","g[1]-u[1]*120],g];{const k=G_SF.cote(g[0]);if(k!=null){P[1]=[B[0]+50*k,B[1]+70+40*(1+k)];if(k>-.8)P[2][1]+=60*(k+.8);P.cote=k}}ST.lunePts=P;")
  rep("const sg=(Math.abs(p[1][0]-M.x)>4?Math.sign(p[1][0]-M.x):Math.sign(dx))||1,","const sg=p.cote??((Math.abs(p[1][0]-M.x)>4?Math.sign(p[1][0]-M.x):Math.sign(dx))||1),")
  rep("o.r=lp(o.r,aimR(px,py,IMP.x-30,IMP.y-6),v)+sw;","o.r=lp(o.r,aimR(px,py,IMP.x-30,IMP.y-6),v)+sw;{const g=G_SF.coup(t,h)*v*(i===1?.55:1);o.x+=(IMP.x-o.x)*.22*g;o.y+=(IMP.y-o.y)*.22*g}")
if Q=='phare-rages':
  TITRE='Les rages du Phare';PLA="{o:MG,phase:3,combat:{len:18.5,phase:3,form:1,series:[{at:.6,sp:'night',rage:1,seed:77},{at:13,sp:'morse',rage:2,seed:77}]},gestes:%s}"%("[[.90,2.0,'Nuit : elle plonge'],[2.0,2.85,'Lampe 1'],[2.45,2.52,'',1],[3.0,3.85,'Lampe 2'],[3.45,3.52,'',1],[4.0,4.85,'Lampe 3'],[4.45,4.52,'',1],[5.0,5.85,'Lampe 4'],[5.45,5.52,'',1],[6.30,8.20,'Balayage bas'],[7.75,7.96,'',1],[8.45,10.5,'Il remonte, mur d\u2019eau'],[10.02,10.27,'',1],[13.30,15.2,'Morse : coup long'],[14.46,14.62,'',1],[15.2,16.7,'Deux coups courts'],[15.90,16.12,'',1]]")
if Q=='fond-rages':
  TITRE='Les rages de la Sans-Fond';PLA="{o:MG,phase:3,combat:{len:31.7,phase:3,form:2,series:[{at:.6,sp:'rain',rage:1,seed:77},{at:12,sp:'bell',rage:2,seed:77},{at:24,sp:'final',fin:1,seed:77}]},gestes:%s}"%("[[.90,3.80,'Gouffre'],[2.30,3.50,'',1],[3.80,5.30,'Crachat 1'],[5.00,5.07,'',1],[5.30,7.10,'Crachat 2'],[6.50,6.57,'',1],[7.10,9.0,'Gros crachat'],[8.30,8.37,'',1],[12.35,16.5,'Ronde de cloches'],[13.50,13.57,'',1],[14.05,14.12,'',1],[14.60,14.67,'',1],[14.90,14.97,'',1],[15.70,15.77,'',1],[16.80,19.0,'Roue'],[17.80,18.70,'',1],[24.1,29.30,'Glas'],[25.02,25.09,'',1],[25.62,25.69,'',1],[26.31,26.38,'',1],[27.12,27.19,'',1],[28.06,28.13,'',1],[29.14,29.21,'',1],[29.34,31.7,'Elle aspire tout'],[31.04,31.64,'',1]]")
if Q=='voix-gestes':
  TITRE='Les gestes de la Voix Creuse';PLA="{o:MG,phase:2,combat:{len:25,phase:2,series:[{at:.6,sp:'volley',seed:77},{at:7.6,sp:'rain',seed:77},{at:14.6,sp:'echo',rage:2,seed:77}]},gestes:%s}"%("[[.6,1.35,'Salve : elle arme'],[1.35,2.05,'Deux illusions'],[2.07,2.52,'L’orbe mûrit dans le miroir'],[2.52,3.44,'Coup de tête'],[3.52,3.64,'',1],[3.48,4.22,'Lancer à pleine main'],[4.27,4.39,'',1],[6.9,7.76,'Pluie : elle griffe son miroir'],[7.76,8.6,'Elle l’arrache'],[8.7,9.45,'Éclats suspendus'],[9.45,11.6,'Un geste par éclat'],[9.92,10.04,'',1],[10.67,10.79,'',1],[11.42,11.54,'',1],[14.6,18.3,'Rage : elle et ses reflets lancent'],[17.78,17.9,'',1],[18.48,21.7,'Les reflets éclatent'],[22.08,24,'Dernière vague'],[23.82,23.94,'',1]]")
  rep("const VA=(()=>{",lis('combat.js')+lis('gestes-voix.js')+"const VA=(()=>{")
  # le geste neuf prend la main sur les orbes et la pluie ; tout le reste (plainte, cri, danse, coup reçu) passe comme avant
  rep("mains:false,choc:0,x:0,y:0},add=","mains:false,choc:0,x:0,y:0,fixe:0,tien:0,tirX:0,tirY:0,cib:[[0,0,0],[0,0,0]]},add=")
  rep("  for(const th of S.threats){if(!mine(th,i,ill))continue;\n    if(th.k==='cri')","  const neuve=MG.on&&!ill&&i<4;if(neuve){/* la main ou le miroir : tirés dans le même ordre qu'avant */for(const h of S.threats)if(h.k==='orb'&&h.vsi==null&&mine(h,i,ill)&&gt>=h.t0-.45&&gt<=h.tl+.7)parity(h);if(MG.pose(P,i,mine,gt,parity))found=true}\n  for(const th of S.threats){if(!mine(th,i,ill))continue;if(neuve&&(th.k==='orb'&&th.vsi==null||th.k==='shard'&&!th.dn))continue;\n    if(th.k==='cri')")
  rep("const tk=i?0:(P.tient||0);if(tk>0){wx=lp(wx,(-84-P.x)/.95+13,tk);wy=lp(wy,(-56-P.y)/.95+19,tk)}",
   "{const Z=MG.on&&P.cib&&P.cib[i];if(Z&&Z[2]>0){wx=lp(wx,Z[0],Z[2]);wy=lp(wy,Z[1],Z[2])}}const tk=i?0:(P.tient||0);if(tk>0){let hx=(-84-P.x+(P.tirX||0))/.95+13,hy=(-56-P.y+(P.tirY||0))/.95+19;if(MG.on){const b=-(P.buste+s.L[0]*-.0016),X=hx,Y=hy-40;hx=X*cos(b)-Y*sin(b);hy=40+X*sin(b)+Y*cos(b)}wx=lp(wx,hx,tk);wy=lp(wy,hy,tk)}")
  rep("(1-ez((gt-th.tl)/.1)));P.tient=k}","(1-ez((gt-th.tl)/.1)));P.tient=MG.on?P.tien:k}")
  rep("let e=want-g[i];e-=TAU*Math.round(e/TAU);","let e=want-g[i];{const Z=MG.on&&P.cib&&P.cib[i];if(Z&&Z[4]>0)e+=Z[4]*Math.atan2(Math.sin(Z[3]-want),Math.cos(Z[3]-want))}e-=TAU*Math.round(e/TAU);")
if Q.endswith('-contres') or Q=='voix-ronde':
  # commun aux quatre : le dessin du contre, le bras du Veilleur, ni voile blanc ni anneau
  rep("function drawCounter(){\n","function drawCounter(){\n  if(MG.on){MG.contre();return}\n")
  rep("S.armSet=1;\n","S.armSet=1;if(MG.on){S.heroPose=MG.bras(c,e,h);return}\n")
  rep("if(S.flashHit>0){ctx.fillStyle=","if(S.flashHit>0&&!MG.on){ctx.fillStyle=")
  rep("const p=bossCore();if(FM)FM.tint","const p=bossCore();if(MG.on);else if(FM)FM.tint")
  rep("MUSIC.fx(VH.fx);burst(","MUSIC.fx(VH.fx);MG.on||burst(")
  rep("if(S.rings)for(const r of S.rings){","if(S.rings&&!MG.on)for(const r of S.rings){")
if Q=='voix-ronde':
  TITRE='Les rondes de la Voix Creuse';PLA="{o:MG,phase:2,combat:{len:33,phase:2,series:[{at:.3,sp:'volley',seed:77},{at:6.2,sp:'cri',rage:1,seed:77},{at:20.6,sp:'echo',rage:2,seed:77,apres:T=>{const h=T.find(h=>h.k==='cwave');h.dbl=1}}]},gestes:%s}"%"[[.3,3.2,'Salve'],[3.26,3.38,'',1],[3.38,4.05,'L’orbe parée tourne autour de lui'],[4.06,4.18,'',1],[4.2,4.45,'Il les rassemble'],[4.45,5.2,'Il les lui rend'],[6.3,14.5,'Rage : le Cri'],[14.7,15.1,'Les éclats partent'],[15.1,15.6,'La ronde se ferme'],[15.6,16.2,'Elle tourne'],[16.2,16.46,'Elle se resserre'],[16.46,16.58,'',1],[16.58,17,'Paré, tout vire à l’ambre'],[20.6,28.3,'Rage : les Échos'],[28.5,29.4,'Difficile : deux rondes'],[29.4,30.15,'En sens inverse'],[30.15,30.27,'',1],[30.27,30.8,'Parées']]"
if Q in('voix-contres','voix-ronde'):
  if Q=='voix-contres':TITRE='Les contres de la Voix Creuse';PLA="{o:MG,phase:2,combat:{len:49,phase:2,series:[{at:.3,sp:'volley',seed:77},{at:6.6,sp:'rain',seed:77},{at:13,sp:'wail',seed:77},{at:21.4,sp:'cri',rage:1,seed:77},{at:35.4,sp:'echo',rage:2,seed:77}]},gestes:%s}"%("[[.3,4.03,'Salve'],[4.03,4.3,'Il rassemble ses orbes'],[4.3,4.58,'Il les lui rend'],[4.58,4.76,'',1],[4.76,5.4,'Elle porte la main au miroir'],[6.6,10.65,'Pluie'],[10.65,11,'Les éclats se recollent'],[11,11.2,'La lance part'],[11.2,11.38,'',1],[11.62,12.3,'La lance éclate'],[13,19.68,'Plainte'],[19.68,19.95,'Ses larmes s’amassent'],[19.95,20.23,'La vague repart'],[20.23,20.41,'',1],[20.41,21.2,'Elle est soulevée'],[21.4,31.72,'Rage : le Cri'],[31.72,32.15,'La cloche l’entoure'],[32.15,33.4,'Trois coups de cloche'],[33.45,33.72,'',1],[33.72,34.7,'La verrière tombe'],[35.4,45.03,'Rage : les Échos'],[45.03,45.4,'Trois reflets se lèvent'],[45.4,46.1,'Ils courent'],[46.15,46.25,'',1],[46.5,46.6,'',1],[46.75,47,'',1],[47,48.2,'Le dernier au miroir']]")
  rep("const VA=(()=>{",lis('combat.js')+"let MG={on:false};const VA=(()=>{")
  rep("const FLARE_T=[",lis('contres-kit.js')+lis('contres-voix.js').replace('const MG=','MG=')+lis('ronde-voix.js')+"const FLARE_T=[")
  # la ronde : une couche derrière le Veilleur, une devant ; la Voix la mène du geste
  rep("return{TON,rub,eclatNet,","return{TON,rub,esquille,eclatNet,")
  rep("  if(S.mode!=='dead'||gt-S.deadT<.6){ctx.save();ctx.translate(S.heroDX||0,S.heroDY||0);drawHero()","  if(ph===2&&MG.on){RO.passe(true);MG.perles(true)}\n  if(S.mode!=='dead'||gt-S.deadT<.6){ctx.save();ctx.translate(S.heroDX||0,S.heroDY||0);drawHero()")
  rep("else if(th.k==='cwave')drawEchoFinish(th);","else if(th.k==='cwave'){if(MG.on)RO.devant(th);else drawEchoFinish(th)}")
  rep("  if(cast&&!found){add('bg'","  if(MG.on&&i===0&&!ill&&RO.corps(P))found=true;\n  if(cast&&!found){add('bg'")
  rep("mains:false,choc:0,x:0,y:0},add=","mains:false,choc:0,x:0,y:0,cib:[[0,0,0],[0,0,0]]},add=")
  rep("const tk=i?0:(P.tient||0);if(tk>0){wx=","{const Z=MG.on&&P.cib&&P.cib[i];if(Z&&Z[2]>0){wx=lp(wx,Z[0],Z[2]);wy=lp(wy,Z[1],Z[2])}}const tk=i?0:(P.tient||0);if(tk>0){wx=")
  rep("let e=want-g[i];e-=TAU*Math.round(e/TAU);","let e=want-g[i];{const Z=MG.on&&P.cib&&P.cib[i];if(Z&&Z[4]>0)e+=Z[4]*Math.atan2(Math.sin(Z[3]-want),Math.cos(Z[3]-want))}e-=TAU*Math.round(e/TAU);")
  rep("  if(i===0&&!ill){const u=gt-S.bossFlash+.45;if(S.bossFlash","  if(MG.on&&i===0&&!ill&&MG.touche(P))return P;\n  if(!MG.on&&i===0&&!ill){const u=gt-S.bossFlash+.45;if(S.bossFlash")
  rep("if(hasFilter&&gt-S.bossFlash<.15)ctx.filter='brightness(1.8)';\n  drawVoice(0","if(!MG.on&&hasFilter&&gt-S.bossFlash<.15)ctx.filter='brightness(1.8)';\n  drawVoice(0")
  rep("if(!rc&&!hu||ph===3)","if(!rc&&!hu||ph===3||MG.on)")
  rep("else if(ph===2){body(drawBoss2)}","else if(ph===2){if(MG.on){MG.fond();if(typeof RO!=='undefined')RO.passe(true,true)}body(drawBoss2)}")
  rep("S.mode!=='play')return;const off=S.frzOff==null?1:clamp(1-(gt-S.frzOff)","S.mode!=='play'||MG.on&&L[0].kd==='p'&&(S.cnt||MG.perles()))return;const off=S.frzOff==null?1:clamp(1-(gt-S.frzOff)")
if Q=='ancien-contres':
  TITRE='Les contres de l’Ancien de Rouille';PLA="{o:MG,phase:1,combat:{len:43,phase:1,series:[{at:.3,sp:'sweep',seed:77},{at:6,sp:'wave',seed:77},{at:12,sp:'harpoon',seed:77},{at:19,sp:'lame',rage:1,seed:77},{at:31,sp:'dwave',rage:2,seed:77}]},gestes:%s}"%("[[.3,.62,'Ancre : tout le corps arme'],[.58,.66,'',1],[.7,2.88,'Il suit son coup'],[2.88,3.15,'La chaîne passe la poutre'],[3.15,3.43,'L’ancre revient'],[3.43,3.6,'',1],[3.6,4.4,'Sa cloche sonne'],[6,11.3,'Coup de pied'],[11.3,11.85,'Les planches repartent'],[11.85,12.02,'',1],[12.02,12.7,'Le pont lui lève le pied'],[12.9,15.43,'Harpon'],[15.43,15.74,'Il arme le sien'],[15.74,16.13,'Il le lance'],[16.13,16.3,'',1],[16.6,17.4,'Il le hale à son tour'],[19.5,28.42,'Rage : lame de fond'],[28.42,29.1,'La mer se retourne'],[29.1,30.1,'La vague l’emporte'],[30.15,30.42,'',1],[30.42,31,'Elle le balaie'],[31.2,39.73,'Rage : double vague'],[39.73,41.45,'Deux vagues se referment'],[41.45,41.72,'',1],[41.72,42.2,'Soulevé'],[42.2,43,'Il retombe']]")
  rep("const ANCIEN=(()=>{",lis('combat.js')+"let MG={on:false};const ANCIEN=(()=>{")
  rep("function cineBoss(){",lis('contres-kit.js')+lis('crans.js')+lis('contres-ancien.js').replace('const MG=','MG=')+"function cineBoss(){")
  rep("const cp=S.cp||{};ps+=cp.ps||0;","const cp=S.cp||MG.on&&MG.corps&&MG.corps(st)||{};ps+=cp.ps||0;")
  rep("hx=res('hx',clamp(","hx=res('hx',(cp.hx||0)+clamp(")
  rep("const bb=bb0+min(12,","const bb=bb0+(cp.bb||0)+min(12,")
  rep("ANCIEN.draw({X,hot:gt-S.bossFlash<.15?","ANCIEN.draw({X,hot:!MG.on&&gt-S.bossFlash<.15?")
  rep("if(!rc&&!hu||ph===3)","if(!rc&&!hu||ph===3||MG.on)")
  rep("ANFX.murSol();body(drawBoss1)","ANFX.murSol();if(MG.on)MG.fond();body(drawBoss1)")
  rep("  if(S.mode!=='dead'||gt-S.deadT<.6){ctx.save();ctx.translate(S.heroDX||0","  if(MG.on)MG.contre(1);\n  if(S.mode!=='dead'||gt-S.deadT<.6){ctx.save();ctx.translate(S.heroDX||0")
if Q=='phare-contres':
  TITRE='Les contres du Phare';PLA="{o:MG,phase:3,combat:{len:80.5,phase:3,form:1,series:[{at:.3,suite:'bolt',seed:77},{at:6,suite:'beam',seed:77},{at:13,suite:'chunk',seed:77},{at:19,suite:'spike',seed:77},{at:25,suite:'whip',seed:77},{at:30.5,suite:'kwave',seed:77},{at:36.5,suite:'kwave,spike',stage:1,seed:77},{at:44,sp:'night',rage:1,seed:77},{at:59,sp:'morse',rage:2,seed:77},{at:68,sp:'final',seed:77}]},gestes:%s}"%("[[.6,1.57,'Foudre'],[1.57,2.05,'Il boit la foudre'],[2.05,2.12,'Il la rend'],[2.12,2.3,'',1],[2.3,2.8,'Elle redescend la tour'],[6.3,8.28,'Faisceau'],[8.28,8.83,'Rayon rendu dans la lampe'],[8.83,9,'',1],[9,9.6,'Le Phare s’affole'],[13.3,15.67,'Anneaux'],[15.67,15.85,'Il cueille l’anneau'],[15.85,16.22,'Il le lui rejette'],[16.22,16.38,'',1],[16.38,17,'L’anneau dévale la tour'],[19.3,21.57,'Récifs'],[21.57,22.12,'La pierre repart'],[22.12,22.28,'',1],[22.28,22.9,'Son pied est soulevé'],[25.2,25.95,'Fouet : elle se tord'],[25.95,26.23,'La tour part avec'],[26.23,26.6,'Il prend le bras au lasso'],[26.6,26.78,'Il lâche'],[26.78,26.95,'',1],[31.3,31.85,'Vague : la tour s’abat'],[31.85,33.05,'La vague court'],[33.05,33.6,'L’eau tourne'],[33.6,33.77,'',1],[33.77,34.5,'Avalée, puis recrachée'],[36.8,40.53,'Marée'],[40.53,41.08,'Il lève une épave'],[41.08,41.25,'',1],[41.25,42.2,'Le mât casse'],[44.3,53.7,'Rage : la Nuit'],[53.7,54.25,'Il reprend les quatre lampes'],[54.25,55.4,'Il devient le phare'],[55.45,55.72,'',1],[55.72,56.6,'La nuit s’arrache'],[59.3,62.08,'Rage : Morse'],[62.08,62.9,'Il répond : un trait'],[62.95,63.1,'',1],[63.1,63.85,'Deux points'],[63.3,63.42,'',1],[63.85,64.1,'',1],[64.2,65,'Tout éclate'],[68.3,76.63,'Dernier assaut'],[76.63,77.05,'Il aspire la lumière'],[77.05,77.18,'Il la rend'],[77.18,77.45,'',1],[77.45,78.4,'Elle ressort par les fenêtres']]")
  rep("const P3DA=(()=>{",lis('combat.js')+"let MG={on:false};const P3DA=(()=>{")
  rep("  const MX0=686,MG=424,","  const MX0=686,")
  a=s.index("const P3DA=(()=>{");b=s.index("return{ok,decor,tour,fx,garde}})();",a);s=s[:a]+re.sub(r"\bMG\b","424",s[a:b])+s[b:]   # dans cette liaison, MG était la hauteur du sol
  rep("function cineBoss(){",lis('contres-kit.js')+lis('contres-phare.js').replace('const MG=','MG=')+"function cineBoss(){")
  rep("D.tour(ctx,rt,e);ctx.restore();","if(!(MG.on&&MG.plie(D,e)))D.tour(ctx,rt,e);ctx.restore();")
  rep("D.riposte(ctx,{sp:c.sp,tt,hitAt:c.hitAt,lamp,","if(!MG.on)D.riposte(ctx,{sp:c.sp,tt,hitAt:c.hitAt,lamp,")
  rep("const u=(tt-.5)/.6,q=u>0&&u<1?","const u=(tt-.5)/.6,q=!MG.on&&u>0&&u<1?")
  rep("D.lisiere(ctx,X(-60),X(LX-110),","(MG.on?(c,a,b,u,z)=>MG.levre(-60,LX-110,u,z):D.lisiere)(ctx,X(-60),X(LX-110),")
  rep("else if(th.k==='chunk'){D.pierre(","else if(th.k==='chunk'){if(!MG.on||!MG.prend(th))D.pierre(")
  rep("const cf=cu>=0&&cu<.9?1-S01(cu,.25,.65):0;NV.flash=cu>=0&&cu<.16?1-cu/.16:0;","if(MG.on)MG.tour(c,s,pose,LQ);const cf=cu>=0&&cu<.9?1-S01(cu,.25,.65):0;NV.flash=!MG.on&&cu>=0&&cu<.16?1-cu/.16:0;")
  rep("NV.brasGauche(c,t,s,V);c.restore();etages(","if(!(MG.on&&MG.gauche(c,t,s,V)))NV.brasGauche(c,t,s,V);c.restore();etages(")
  rep("const R1=new Float32Array(NB*2),R2=","NV.reposG=poseRepos;const R1=new Float32Array(NB*2),R2=")
  rep("eclat(c,X,G+y,20*k,'#fff6d2',.2+i)","MG.on||eclat(c,X,G+y,20*k,'#fff6d2',.2+i)")
  rep("eclat(c,TX+x,G+y+2,17*k,'#fff6d2',x)","MG.on||eclat(c,TX+x,G+y+2,17*k,'#fff6d2',x)")
  rep("body(D.tour);if(D.ok())D.fx()","if(MG.on)MG.fond();body(D.tour);if(D.ok()){if(MG.on)MG.sorts();D.fx();if(MG.on)MG.contre(1)}")
  rep("if(E_c&&E_c.sp==='chunk'){","if(!MG.on&&E_c&&E_c.sp==='chunk'){")
if Q=='fond-contres':
  TITRE='Les contres de la Sans-Fond';PLA="{o:MG,phase:3,combat:{len:90,phase:3,form:2,series:[{at:.3,suite:'lbeam,ring',seed:77},{at:10,suite:'ring,moon,anch',seed:77},{at:19,suite:'ring,trap',seed:77},{at:27,suite:'moon,anch,lbeam',seed:77},{at:38,suite:'ring,reform,disp',seed:77},{at:47,suite:'ring,burst',seed:77},{at:54,suite:'ring,sring,trap',stage:1,seed:77},{at:65,sp:'rain',rage:1,seed:77},{at:78,sp:'bell',rage:2,seed:77}]},gestes:%s}"%("[[5.00,7.33,'Anneaux'],[7.33,7.88,'Il cueille l’anneau et le lance'],[7.88,8.04,'',1],[8.04,8.45,'L’anneau la cercle, elle force'],[8.45,9.20,'Il saute'],[11.90,15.68,'Ancre de lune'],[15.68,16.23,'Il la lui renvoie'],[16.23,16.39,'',1],[16.39,16.80,'Il tire sur la corde'],[16.80,17.55,'Elle est arrachée, la corde casse'],[20.60,23.30,'Cloche piège'],[23.30,23.85,'La grande cloche repart'],[23.85,24.01,'',1],[24.01,24.50,'Prise dans sa cloche, trois coups'],[24.50,25.25,'Elle s’en arrache'],[31.30,35.27,'Faisceaux croisés'],[35.27,35.82,'Il retourne les projecteurs'],[35.82,35.98,'',1],[35.98,36.40,'Prise entre les deux feux'],[36.40,37.15,'Les verres éclatent'],[39.60,43.60,'Tour reformée'],[43.60,44.15,'Il la referme trop fort'],[44.15,44.31,'',1],[44.31,44.80,'La lumière fait tout sauter'],[44.80,45.55,'Les pièces reviennent'],[49.00,51.15,'Éclatement'],[51.15,51.70,'La lanterne avale le souffle'],[51.70,51.86,'',1],[51.86,52.30,'Retournée comme un parapluie'],[52.30,53.05,'Elle claque et se remet'],[56.00,61.68,'Tempête de cloches'],[61.68,62.23,'Il renvoie les deux cloches'],[62.23,62.39,'',1],[62.39,62.85,'Les cymbales se referment'],[62.85,63.60,'Elle rebondit'],[65.30,72.73,'Gouffre (rage)'],[72.73,73.98,'Il fait tourner la cloche'],[73.98,74.14,'',1],[74.14,74.70,'Elle sonne dans son ventre'],[74.70,75.45,'Elle la recrache'],[78.30,84.73,'Roue (rage)'],[84.73,85.98,'La roue patine, se dore, repart'],[85.98,86.14,'',1],[86.14,86.70,'La roue la scie'],[86.70,87.45,'Elle éclate en cloches']]")
  a=s.index("const P4DA=(()=>{");z=s.index("return{ok,tour,fx}})();",a);s=s[:a]+re.sub(r"\bMG\b","424",s[a:z]).replace("const MX0=686,424=424;","const MX0=686;")+s[z:]
  rep("return{piece1:","return{aimR,rot,frappe,gripPt,dessinLune,piece1:")
  rep("meds.push(m=>G_SF.med(m));s.med=m=>meds.forEach(f=>f(m));","meds.push(m=>G_SF.med(m));if(MG.on){meds.push(m=>MG.med(m));eds.push(p=>MG.pieces(p))}s.med=m=>meds.forEach(f=>f(m));")
  rep("G_SF.ronde(c,false);eclatee(","G_SF.ronde(c,false);if(MG.on)MG.fond(c);eclatee(")
  rep("NV.flash2=cu>=0&&cu<.16?1-cu/.16:0;const pose=POSE1","NV.flash2=!MG.on&&cu>=0&&cu<.16?1-cu/.16:0;const pose=POSE1")
  rep("  NV.coup2(med,pose,ko,","  if(!MG.on)NV.coup2(med,pose,ko,")
  rep("D.riposte(ctx,{sp:c.sp,rage:c.rage,tt,hitAt:c.hitAt});","if(!MG.on)D.riposte(ctx,{sp:c.sp,rage:c.rage,tt,hitAt:c.hitAt});")
  rep("eds.push(p=>{if(tau>.3&&tau<5.45)delete p.ancre});fxs.push(c=>D.luneFx(c,tau));","if(!(MG.on&&MG.tient('anchor'))){eds.push(p=>{if(tau>.3&&tau<5.45)delete p.ancre});fxs.push(c=>D.luneFx(c,tau))}")
  rep("if(gt<fin)eds.push(p=>{delete p[n]});\n        fxs.push(","if(!(MG.on&&MG.tient('ring',th))){if(gt<fin)eds.push(p=>{delete p[n]});\n        fxs.push(")
  rep("orb:g=>D.orbAbs(n,phase(g))}));","orb:g=>D.orbAbs(n,phase(g))}))}")
  rep("if(WH&&gt>=WH.t0&&gt<WH.tb+.5){","if(WH&&gt>=WH.t0&&gt<WH.tb+.5&&!(MG.on&&MG.tient('wheel'))){")
  rep("body(D.tour);if(D.ok())D.fx()","body(D.tour);if(D.ok()){D.fx();if(MG.on)MG.contre(1)}")
if Q=='fond-tenirs':
  TITRE='Les tenirs de la Sans-Fond'
  # à tenir : de l'instant où il faut tenir à la fin (or) ; le reste, ce qu'on voit
  AV_="[[3.47,4.22,'Tempête : les cloches arrivent'],[4.22,4.77,'Elles attendent 0,55 s'],[4.77,5.27,'Tenir 0,5 s',1],[5.97,6.72,'Cloche-piège : elles arrivent'],[6.72,7.27,'Elles attendent 0,55 s'],[7.27,7.92,'Tenir 0,66 s',1],[11.47,12.77,'Facile, tempête'],[12.77,13.27,'Tenir 0,5 s',1],[15.32,17.12,'Facile, éclat'],[17.12,17.72,'Tenir 0,6 s',1],[19.32,21.42,'Facile, Gouffre'],[21.42,22.62,'Tenir 1,2 s',1],[28.63,30.13,'Facile, faisceau géant du Phare'],[30.13,31.13,'Tenir 1 s',1]]"
  AP_="[[3.47,4.42,'Tempête : les cloches se referment'],[4.42,4.77,'Arrêt 0,35 s'],[4.77,5.27,'Tenir 0,5 s',1],[5.97,6.92,'Cloche-piège : elles se referment'],[6.92,7.27,'Arrêt 0,35 s'],[7.27,7.92,'Tenir 0,66 s',1],[11.47,12.77,'Facile, tempête'],[12.77,13.12,'Tenir 0,35 s',1],[15.32,17.12,'Facile, éclat'],[17.12,17.52,'Tenir 0,4 s',1],[19.32,21.42,'Facile, Gouffre'],[21.42,22.22,'Tenir 0,8 s',1],[28.63,30.13,'Facile, faisceau géant du Phare'],[30.13,30.83,'Tenir 0,7 s',1]]"
  PLA="{o:MG,phase:3,combat:{len:32,phase:3,form:2,series:[{at:.3,suite:'sring,trap',stage:1,seed:77},{at:9.3,suite:'sring,trap',stage:1,dk:'easy',seed:77},{at:15,suite:'burst',dk:'easy',seed:77},{at:19,sp:'rain',rage:1,dk:'easy',seed:77},{at:28.4,sp:'final',fin:1,form:1,dk:'easy',seed:77,apres:T=>{const g=T.find(h=>h.k==='giant'),d=g.t0-gt-.2;S.threats=S.threats.filter(h=>h.k!=='beam');g.t0-=d;g.ta-=d;g.tb-=d}}]},gestes:%s,apres:%s}"%(AV_,AP_)
  # la difficulté et la forme changent d'une série à l'autre ; en Facile, Après raccourcit les tenirs
  rep("const lance=o=>{hs=o.seed||77;","const lance=o=>{const dk=o.dk||'normal';if(S.dk!==dk){S.dk=dk;S.d=LB.diff.use(DIFFS[dk])}if((o.form||2)!==S.form){S.form=o.form||2;resetPhaseState()}G_TN.regle(dk);hs=o.seed||77;")
  # cloche-piège : l'élan puis la plongée, l'arrivée tombe sur le coup
  rep("const v=eio(S01(t,t0,.75))*(1-eio(S01(t,tOut,.75)));","const v0=eio(S01(t,t0,.75))*(1-eio(S01(t,tOut,.75)));")
  rep("PIEGE().forEach(([n,px,py,sz],i)=>{const o=p[n];if(!o)return;NV.allume(n,v);const h=hs[i%hs.length],u=t-(h-.4),","PIEGE().forEach(([n,px,py,sz],i)=>{const o=p[n];if(!o)return;const h=hs[i%hs.length],W=G_TN.on?G_TN.vol(t,t0,hs[0],tOut):[v0,0],v=W[0],E_=W[1];if(G_TN.on){px+=G_TN.VOL.ecart[i][0]*E_;py+=G_TN.VOL.ecart[i][1]*E_}NV.allume(n,v);const u=t-(G_TN.on?h:h-.4),")
  rep("T.push({x:o.x,y:o.y,h,v,m:bouche(o),","T.push({x:o.x,y:o.y,h,v,e:E_,m:bouche(o),")
  rep("const v=T[0].v;c.save();c.globalAlpha=v;c.strokeStyle='rgba(190,252,240,.9)'","const v=T[0].v;if(G_TN.on)G_TN.ombres(c,{HXM,G},T,t);else{c.save();c.globalAlpha=v;c.strokeStyle='rgba(190,252,240,.9)'")
  rep("c.ellipse(HXM(),G+4,126,12,0,0,TAU);c.stroke();c.restore();","c.ellipse(HXM(),G+4,126,12,0,0,TAU);c.stroke();c.restore()}")
  rep("const u=(t-q.h)/.3;if(u>0&&u<1)for(let j=0;j<3;j++){","const u=(t-q.h)/.3;if(G_TN.on){const w=(t-q.h)/.42;if(w>0&&w<1)G_TN.coup(c,{IMP},q,w)}else if(u>0&&u<1)for(let j=0;j<3;j++){")
  rep("if(u>0&&u<1)D.ring(c,D.HXM(),D.G-80,60+150*u","if(!G_TN.on&&u>0&&u<1)D.ring(c,D.HXM(),D.G-80,60+150*u")
  # Gouffre : l'eau ne tire vers lui qu'à l'approche du tenir
  rep("asp=S01(t,1.4,.6)*","asp=(G_TN.on?S01(t,1.5,.5):S01(t,1.4,.6))*")
page=lis('page.js').replace('/*PLA*/','const PLA=%s;'%PLA)
if Q.endswith(('gestes','rages','contres','ronde','tenirs')):page=page.replace("const neuf=()=>{","if(PLA.combat)CB.C=PLA.combat;\n"+"const neuf=()=>{if(PLA.combat){CB.neuf();return}").replace("const dessine=()=>{","const dessine=()=>{if(PLA.combat){CB.va(Math.min(t,LEN()-.02));fini();return}")
rep("LB.loop.add(loop);",page)
s=s.replace('<title>','<title>Planche · %s · '%TITRE,1)
o=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else H.parent/({'voix-entree':'c2-entree-voix.html','phare-entree':'c2-entree-phare.html','phare-passage':'c2-passage-sans-fond.html','intro':'c2-intro.html','outro':'c2-outro.html','voix-gestes':'c2-voix-gestes.html','ancien-gestes':'c2-ancien-gestes.html','phare-gestes':'c2-phare-gestes.html','fond-gestes':'c2-sans-fond-gestes.html','ancien-contres':'c2-ancien-contres.html','voix-contres':'c2-voix-contres.html','phare-contres':'c2-phare-contres.html','fond-contres':'c2-sans-fond-contres.html','voix-ronde':'c2-voix-rondes.html','phare-rages':'c2-phare-rages.html','fond-rages':'c2-sans-fond-rages.html','fond-tenirs':'c2-tenirs.html'}[Q] if '-' in Q or Q in('intro','outro') else 'c2-mort-%s.html'%Q));o.write_text(s,encoding='utf-8');print(o,len(s))
