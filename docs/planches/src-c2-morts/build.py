# Planches des morts du chapitre II, phases I et II : le C2 construit (site/ch2/index.html) + le dessin Après + page.js (barre des temps).
# Usage : python3 build.py voix|ancien|voix-entree|phare-entree|phare-passage [sortie]. Rien ici n'entre dans le jeu avant validation.
import sys,pathlib
H=pathlib.Path(__file__).parent;R=H.parents[2];Q=sys.argv[1]
s=(R/'site/ch2/index.html').read_text(encoding='utf-8')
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
  # le cœur : roues et barreaux solidaires de l'ouverture (ni glissement ni parallaxe), axes portés par une traverse rivée, lueur centrée dessus
  rep("c.translate(-2-ps*9,2);c.save();c.rotate(q.roue);put(c,'roue');c.restore();c.translate(24,-26);c.rotate(-q.roue*1.6);c.scale(.6,.6);put(c,'roue');c.restore();","if(MA.on)MA.traverse(c);c.translate(MA.on?-2-ps:-2-ps*9,2);c.save();c.rotate(q.roue);put(c,'roue');c.restore();if(MA.on)MA.moyeu(c,0,0,1);c.translate(24,-26);if(MA.on)c.save();c.rotate(-q.roue*1.6);c.scale(.6,.6);put(c,'roue');if(MA.on){c.restore();MA.moyeu(c,0,0,.7)}c.restore();")
  rep("c.translate(ps*4,0);put(c,nb>1?'barB':'barreaux');c.restore()}","if(MA.on)MA.pattes(c);c.translate(MA.on?0:ps*4,0);if(MA.on)c.scale(1,.88);put(c,nb>1?'barB':'barreaux');c.restore()}")
  rep("HOT=0;const h=q.B([-13,-192]);","HOT=0;const h=q.B(MA.on?[CH.R*.9*sin(-.12-q.ps*.85)-5*sin(q.ps),-192]:[-13,-192]);")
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
page=lis('page.js').replace('/*PLA*/','const PLA=%s;'%PLA)
rep("LB.loop.add(loop);",page)
s=s.replace('<title>','<title>Planche · %s · '%TITRE,1)
o=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else H.parent/({'voix-entree':'c2-entree-voix.html','phare-entree':'c2-entree-phare.html','phare-passage':'c2-passage-sans-fond.html'}[Q] if '-' in Q else 'c2-mort-%s.html'%Q));o.write_text(s,encoding='utf-8');print(o,len(s))
