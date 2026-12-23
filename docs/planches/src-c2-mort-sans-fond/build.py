# Planche « La mort de la Sans-Fond » (C2, fin de la phase III) : le C2 construit (site/ch2/index.html) + mort.js (le dessin Après) + page.js (barre des temps).
# Usage : python3 build.py [sortie]. Rien ici n'entre dans le jeu avant validation.
import sys,pathlib
H=pathlib.Path(__file__).parent;R=H.parents[2]
s=(R/'site/ch2/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:80],s.count(x));s=s.replace(x,y)
# le dessin Après se branche dans DA4 (il a besoin de ses pièces et de ses places), l'Avant reste celui du jeu
rep("function mort(c,t,rt_,ride){",(H/'mort.js').read_text(encoding='utf-8')+"\nfunction mort(c,t,rt_,ride){if(MSF.on)return MSF.mort(c,t,rt_);")
rep("const DA4=(()=>{let L=null;","const MSF={on:true,len:12.3,cam:()=>null,fond(){},devant(){},pose:()=>null};\nconst DA4=(()=>{let L=null;")
rep("const outMortLen=()=>12.3-CINE_PH.out.from;","const outMortLen=()=>MSF.on?MSF.len:12.3;")
rep("const up=eio(clamp(u/.4,0,1)),th=eout(clamp((u-1.95)/.2,0,1));S.heroPose=","const up=eio(clamp(u/.4,0,1)),th=eout(clamp((u-1.95)/.2,0,1));if(MSF.on)S.heroPose=MSF.pose(u);else S.heroPose=")
rep("  ctx.save();ctx.translate(0,ACT_DY[ph]);\n  cineNuit();","  if(MSF.on&&S.cine)MSF.fond(gt-S.cine.t0);\n  ctx.save();ctx.translate(0,ACT_DY[ph]);\n  cineNuit();")
rep("  drawCounter();\n","  if(MSF.on&&S.cine)MSF.devant();\n  drawCounter();\n")
rep("if(S.cine&&ph===3&&S.cine.k==='out'){const c=outCam(gt-S.cine.t0);","if(S.cine&&ph===3&&S.cine.k==='out'){const c=MSF.on?MSF.cam(gt-S.cine.t0)||outCam(gt-S.cine.t0):outCam(gt-S.cine.t0);")
# le corps validé, avec une prise : déformation commune, bras donnés, yeux, gueule et fissures (48-p3-meduse.js)
rep("return[X*q.r,Y*q.r]}","if(q.def){const p=q.def(X,Y);return[p[0]*q.r,p[1]*q.r]}return[X*q.r,Y*q.r]}\nNV.projD=D;")
rep("function corps(c,x,y,r,t,a,o,Q){teinte();const q={r,t,","function corps(c,x,y,r,t,a,o,Q){teinte();const q={def:Q.def,r,t,")
rep("  if(grand){for(let k=0;k<5;k++)filament(","  if(Q.bras)Q.bras(c,0);else if(grand){for(let k=0;k<5;k++)filament(")
rep("  if(grand)for(const[u,L,w,ph]of[[-.68,","  if(Q.bras)Q.bras(c,1);else if(grand)for(const[u,L,w,ph]of[[-.68,")
rep("NV.cale('manteau',c,...(q.pli?","NV.cale('manteau',c,...(q.def?[-2.5*r,-2.3*r,5*r,3.1*r]:q.pli?")
rep("if(grand&&COR&&COR.r===r){const J=jupeCalque","if(grand&&!q.def&&COR&&COR.r===r){const J=jupeCalque")
rep("const vx=-.72+.18*Math.sin(t*.7),vy=.5;","const vx=Q.vise?Q.vise[0]+.06*Math.sin(t*2.1):-.72+.18*Math.sin(t*.7),vy=Q.vise?Q.vise[1]:.5;")
rep("oeil(c,p[0],p[1],s*r,an,regard(t,i),u>0?vx*.8:vx,vy,u)}","if(Q.yeux){c.save();c.translate(p[0],p[1]);c.scale(1,Q.ys);c.translate(-p[0],-p[1]);oeil(c,p[0],p[1],s*r,an,Q.yeux[i],u>0?vx*.8:vx,vy,u);c.restore()}else oeil(c,p[0],p[1],s*r,an,regard(t,i),u>0?vx*.8:vx,vy,u)}")
rep("c.save();c.scale(lp(1,.62,q.pli),lp(1,1.2,q.pli));","if(Q.sur)Q.sur(c,q);c.save();if(Q.face)c.transform(...Q.face);else c.scale(lp(1,.62,q.pli),lp(1,1.2,q.pli));")
rep("tentacule(c,p,30,W,ew,{al,v:side,racine:.3});","if(NV.lienP&&!NV.lienP[n])NV.lienP[n]=[Float32Array.from(p.subarray(0,60)),W,ew,side];tentacule(c,p,30,W,ew,{al,v:side,racine:.3});")
rep("if(S.heroPose){pose='raise';","if(MSF.on&&MSF.w&&S.cine){pose=MSF.w.pose;o=MSF.w.o}\n  if(S.heroPose){pose='raise';")
rep("S.heroDX=D.CLOCHE[0]-420;S.heroPose=null}","S.heroDX=D.CLOCHE[0]-420;S.heroPose=null;MSF.w=null;if(MSF.on)MSF.reste(ctx)}")
rep("LB.loop.add(loop);",(H/'page.js').read_text(encoding='utf-8'))
# la fêlure redessinée, aussi dans le plan final (calque refait quand on bascule Avant / Après)
rep("brisure(x,1);CFX.fele(x,pose.tete,1);","brisure(x,1);if(MSF.on)MSF.anse(x,pose.tete);(MSF.on?MSF:CFX).fele(x,pose.tete,1);")
rep("if(!PF){const mk=","if(!PF||PF.on!==MSF.on){const mk=")
rep("PF={S0,D0,RIM","PF={on:MSF.on,S0,D0,RIM")
s=s.replace('<title>','<title>Planche · La mort de la Sans-Fond · ',1)
o=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else H.parent/'c2-mort-sans-fond.html');o.write_text(s,encoding='utf-8');print(o,len(s))
