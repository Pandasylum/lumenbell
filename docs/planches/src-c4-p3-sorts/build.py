#!/usr/bin/env python3
"""Planche C4 · P3 · sorts et contres du Scribe et du Grand Blanc : assemble ../c4-p3-sorts.html.
Lit le dépôt, ne l'écrit pas. Réutilise sans copie : ../src-c4-p3 (décors, plume, Scribe, Grand Blanc, naissance, fin : planche validée),
les pinceaux de coups de src-c4-p2-sorts, le vortex officiel du jeu (C3) et le Veilleur éclairé de la planche c1-p1-da-plus (veil2.js).
Neufs : da.js (lumière et matière), grade.py (étalonnage), kit.js, contres.js, sorts.js.
Usage : python3 build.py [dépôt] [sortie]"""
import sys,re,pathlib
from grade import grade
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
rd=lambda p:(R/p).read_text(encoding='utf-8')
P='docs/planches/'
shared=''.join(rd('shared/js/'+f)+'\n' for f in ['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','26-foudre.js','27-impact.js'])
def sub(s,a,b,n=1):
    assert s.count(a)>=1,('introuvable',a[:80]);return s.replace(a,b) if n==0 else s.replace(a,b,n)
# Veilleur éclairé par sa lanterne : plans de la planche c1-p1-da-plus, posés dans ses formes
V=next(p for p in [H.parent/'c1-p1-da-plus/src/veil2.js',pathlib.Path('/mnt/project-files/planches/c1-p1-da-plus/src/veil2.js')] if p.exists()).read_text(encoding='utf-8')
shared=sub(shared,"c.fill(CP[2]);c.fillStyle=P.lit;c.fill(Pd(capeLit2));c.restore()}","c.fill(CP[2]);c.fillStyle=P.lit;c.fill(Pd(capeLit2));if(!Wh)cape2(c,o.cw||0,o.cv||0,rim);c.restore()}")
shared=sub(shared,"    pc(c,B9.belt,P.belt,[B9.beltHi,P.beltHi]);","    if(!Wh)robe2(c,rim);\n    pc(c,B9.belt,P.belt,[B9.beltHi,P.beltHi]);")
shared=sub(shared,"tr(c,B9.trim,P.trim,3);","if(P===PAL.n)cap2(c);tr(c,B9.trim,P.trim,3);if(P===PAL.n)trim2(c);")
shared=sub(shared,"  const RIM=[1.3,-.9];",V+"  const RIM=[1.3,-.9];")
shared=sub(shared,"    c.strokeStyle=P.armLit;c.lineWidth=1.6*k;path(0,-3.4*k);c.stroke();","    c.strokeStyle=P.armLit;c.lineWidth=1.6*k;path(0,-3.4*k);c.stroke();if(P===PAL.n){c.strokeStyle='rgba(8,6,30,.4)';c.lineWidth=2.6*k;path(-.4*k,3*k);c.stroke();c.strokeStyle='rgba(255,206,130,'+(.3+.5*rim)+')';c.lineWidth=1.5*k;path(.6*k,-4.2*k);c.stroke()}")
# décor validé, étalonné ; le ciel, la lune et la mer du vide sont repris dans da.js (même nom de fonction : la dernière gagne)
dec=rd(P+'src-c4-p3/decor.js')
# reliures : quelques cuirs et toiles parmi les bleus, tassés pour rester derrière
dec=sub(dec,"['#24323f','#2b3947','#313e4a','#37383b','#283038']","['#24323f','#2b3947','#313e4a','#4a3a3c','#283038','#22404c','#54453c','#3a4a5a']")
dec=grade(dec)
dec=sub(dec,"x=800+Math.cos(a)*R*1.25,y=128+","x=704+Math.cos(a)*R*1.25,y=152+")
dec=sub(dec,"VOID=layer(paintVoid),","")
# Grand Blanc : même dessin, avec des prises pour les sorts (flanc, larme, yeux, aileron) et la forme avancée (o.adv, 0 à 1)
bo=rd(P+'src-c4-p3/boss.js')
bo=sub(bo,"  /* ouïes : fentes","  lumShark(c,body,top,o,A);\n  /* ouïes : fentes")
bo=sub(bo,"rim(c,[nearJ[4],nearJ[5],nearJ[6]],WARM(.3*warm),1.4)","rim(c,[nearJ[4],nearJ[5],nearJ[6]],WARM(.3*warm+.6*(o.lan||0)),1.4+1.2*(o.lan||0))")
bo=sub(bo,"const t=o.t,jaw=o.jaw||0,","const A=o.adv||0,ek=o.eyesK==null?1:o.eyesK,t=o.t,jaw=o.jaw||0,")
bo=sub(bo,"vane(c,104,122,{deep:40,eye:1});\n","if(o.fin!==0)vane(c,104*(1+.24*A),122*(1+.24*A),{deep:40,eye:o.finEye==null?1:o.finEye});if(o.finFx)o.finFx(c,104*(1+.24*A),122*(1+.24*A));if(o.fin!==0)\n")
bo=sub(bo,"c.rotate(-1.02+fl);vane(c,124,34,{})","c.rotate(-1.02+fl);vane(c,124*(1+.3*A),34*(1+.3*A),{})")
bo=sub(bo,"vane(c,78,24,{})","vane(c,78*(1+.3*A),24*(1+.3*A),{})")
for a,b in [("fill(c,body,'#4b667e')","fill(c,body,mixC('#4b667e','#3a5166',A))"),("'#263849');","mixC('#263849','#15212d',A));"),("'#8099ab');  ","mixC('#8099ab','#5d778b',A));  "),("'#a3b8c6');\n","mixC('#a3b8c6','#87a0b2',A));\n")]: bo=sub(bo,a,b)
bo=sub(bo,"const op=.22+.78*ez(Math.sin(t*.55)*.5+.5),[U0,U1]=K.gash","const op=o.gash!=null?o.gash:A>0?lp(.4,.86+.08*Math.sin(t*.9),A):.22+.78*ez(Math.sin(t*.55)*.5+.5),[U0,U1]=[lp(K.gash[0],.34,A),lp(K.gash[1],.79,A)]")
bo=sub(bo,"q*hw(u)*.5*op","q*hw(u)*(.5+.34*A)*op");bo=sub(bo,"q*hw(u)*.46*op","q*hw(u)*(.46+.3*A)*op")
bo=sub(bo,"const lx=.55*SL,ly=yAt(.55)+4;","if(A>0)bellyMoon(c,.5*SL,yAt(.5)+2,A,t);const lx=.55*SL,ly=yAt(.55)+4;if(A<.5){")
bo=sub(bo,"c.ellipse(lx,ly,5,3.4,0,0,TAU);c.fill();c.restore();","c.ellipse(lx,ly,5,3.4,0,0,TAU);c.fill()}c.restore();")
bo=sub(bo,"  rim(c,top.slice(1,N-2),COLD(.55),2);","  if(A>0)crest(c,yAt,A);\n  rim(c,top.slice(1,N-2),'rgba(240,251,255,.95)',2.4);")
bo=sub(bo,"K.eyes.forEach(([u,dy,s0],i)=>{const s=s0*.82,","(A>0?K.eyes.concat(EYES3.slice(0,Math.round(EYES3.length*A))):K.eyes).forEach(([u,dy,s0],i)=>{const s=s0*.82*(1+.3*A),")
bo=sub(bo,"c.ellipse(x,y,s,s*.5,an,0,TAU)","c.ellipse(x,y,s,Math.max(.2,s*(.5+.22*A)*ek),an,0,TAU)")
bo=sub(bo,"c.fillRect(-.7,-s*.5,1.4,s);c.restore()","c.fillRect(-.7,-s*.5*ek,1.4,s*ek);c.restore()")
bo=sub(bo,"  /* encre qui goutte de la gueule */","  if(o.tear>0)pearl(c,SL*.1,y0-12+o.tear*10,15*o.tear,t);\n  /* encre qui goutte de la gueule */")
# une seule rangée de dents, nette (Kevin, 21 déc.) : ni couronnes dans la gorge, ni seconde mâchoire, ni dents dehors
bo=sub(bo,"if(bite>.02){const gx=SL*.16,","if(false){const gx=SL*.16,")
bo=sub(bo,"for(let i=0;i<n;i++){const an=i/n*TAU+t*.5*sens;","for(let i=0;i<0;i++){const an=i/n*TAU+t*.5*sens;")
bo=sub(bo,"fill(c,PP(farJ),'#3c5367');for(let k=0;k<8;k++)","fill(c,PP(farJ),'#3c5367');for(let k=0;k<0;k++)")
bo=sub(bo,"for(let k=0;k<6;k++){const u=k/6+.08,p=[lp(nearJ[4][0]","for(let k=0;k<0;k++){const u=k/6+.08,p=[lp(nearJ[4][0]")
bo=sub(bo,"if(k%2)tooth(c,x+3,y+1,1,l*.6,1.8,'#5f798c');tooth(c,x,y+1,((k*7)%5)-2,l,2.4,","tooth(c,x,y+1,((k*7)%5)-2,l,3.3,")
bo=sub(bo,"for(let k=0;k<12;k++){const u=k/12+.03,v=1-u,","for(let k=0;k<11;k++){const u=k/11+.03,v=1-u,")
bo=sub(bo,"for(let k=0;k<10;k++){const u=k/10+.05,","for(let k=0;k<8;k++){const u=k/8+.05,");bo=sub(bo,"((k*3)%5)-2,-l,2.3,","((k*3)%5)-2,-l,3.2,")
bo=sub(bo,"[[2,2],[5,4],[8,7],[10,9]]","[[2,1],[5,4],[8,6]]")
bo=sub(bo,"tooth(c,a[0],a[1]-1,3,gap*.86,2.6,","tooth(c,a[0],a[1]-1,3,gap*(.86-.52*A),2.6,");bo=sub(bo,"tooth(c,b[0],b[1]+1,-3,-gap*.86,2.6,","tooth(c,b[0],b[1]+1,-3,-gap*(.86-.52*A),2.6,")
# le Scribe : liseré de fenêtre à gauche, chaleur de la lanterne sur sa robe
bo=sub(bo,"  D.brush(c,ROBE,[740,200,90,140],22,","  D.brush(c,ROBE,[596,300,110,130],44,'rgba(255,190,104,.17)',411,1.25,20,3);D.brush(c,ROBE,[690,200,130,220],46,'rgba(150,210,236,.17)',412,1.25,24,3.4);\n  D.brush(c,ROBE,[740,200,90,140],22,")
bo=sub(bo,"  rim(c,[[598,396],[604,360],[622,336],[646,316]],WARM(.3*warm),1.6);","  rim(c,[[598,396],[604,360],[622,336],[646,316]],WARM(.75*warm),2);rim(c,[[664,296],[680,272],[700,246],[726,222],[756,206]],ICY(.6),1.8);")
bo=sub(bo,"[716,178],[734,196],[738,222]],COLD(.58),1.8)","[716,178],[734,196],[738,222]],ICY(.9),2.2)")
bo=sub(bo,"COLD(.38),1.6);rim(c,[[546,330],[562,348]],WARM(.35*warm),1.6)","ICY(.8),1.8);rim(c,[[546,330],[562,348]],WARM(.8*warm),2)")
bo=grade(bo)
# le Grand Blanc se détache sur la lune : corps plus profond, ventre bleu glacier
for x,y in [("mixC('#4b667e','#3a5166',A)","mixC('#2b5f8c','#214b74',A)"),("mixC('#263849','#15212d',A)","mixC('#12305a','#0c2147',A)"),("mixC('#8099ab','#5d778b',A)","mixC('#4f8fb4','#3a7199',A)"),("mixC('#a3b8c6','#87a0b2',A)","mixC('#8cc3d6','#6ba6c0',A)")]:
    bo=sub(bo,grade(x),y)
for x,y in [("['#6b879c','#5a768c','#647f95','#7b95a8']","['#7fb3cb','#4d86a8','#5f9ab8','#8fc2d5']"),("['#2f4356','#374c60','#2a3d4f']","['#163c68','#1c4675','#13335b']"),("['#4f6a82','#587389','#476178']","['#2f6a96','#3a77a2','#275d88']"),("['#7f98aa','#8aa2b3','#748da0']","['#69a6c4','#7ab4ce','#5b98b8']")]:
    bo=sub(bo,grade(x),y)
# plans validés de naissance et de fin : repris tels quels, premier plan sorti de la caméra (règle de Kevin, 21 déc.)
mn=rd(P+'src-c4-p3/main.js');mn=mn[:mn.index("/* ======================= lecture")]
mn=sub(mn,"const PLANS=[","const PLV=[")
mn=sub(mn,"function voidBack(c,T){put(c,VOID);lifeVoid(c,T)}","")
mn=sub(mn,"lifeArchive(c,T);snow(c,T,.5)","lifeArchive(c,T);lumRoom(c,T);snow(c,T,.5)");mn=sub(mn,"sea(c,T,DEC_T.seaN,.55)","sea(c,T,DEC_T.seaN,1)")
mn=sub(mn,"   if(rv>0){c.save();c.clip(rifts(rv));voidFront(c,T);c.restore()}\n   if(rv<1){c.save();c.globalAlpha=1-rv;roomFront(c,T);c.restore()}\n   c.restore();D.vign(c,.5+.1*sg(lt,5.4,7.4))",
          "   c.restore();if(rv>0){c.save();c.clip(rifts(rv));voidFront(c,T);c.restore()}\n   if(rv<1){c.save();c.globalAlpha=1-rv;roomFront(c,T);c.restore()}\n   D.vign(c,.5+.1*sg(lt,5.4,7.4))")
mn=sub(mn,"shark(c,624,206+Math.sin(T*.9)*6+dis*30,{t:T,a:.12*dis,jaw:.9,warm:.8})","sharkDie(c,T,dis)")
# pinceaux de coups de la planche P2, pris par nom
p2=grade(rd(P+'src-c4-p2-sorts/sorts.js')).split('\n')
def fn(name):
    k=next(k for k,l in enumerate(p2) if re.match(r'(function |const )'+name+r'\b',l));e=k+1
    while e<len(p2) and p2[e].startswith((' ','\t')): e+=1
    return '\n'.join(p2[k:e])
br='\n'.join(["const S01=(t,a,d)=>cl((t-a)/d),lerp=lp,fillP=fill,line=rim,ICE={l:'#a9c6d8',b:'#7194ac',d:'#47647b'};"]+[fn(n) for n in ['AMB','ice','chips','spike','ring','hitFx','clash','lance','orb','beam']])
C3='chapters/ch3-hollow-roots/src/js/';fx=rd(C3+'26-fx.js').split('\n')
def cut(a,b):
    i=next(k for k,l in enumerate(fx) if l.startswith(a));j=next(k for k,l in enumerate(fx) if k>i and l.startswith(b));return '\n'.join(fx[i:j])
vt=next(l for l in rd(C3+'48-p3-fx.js').split('\n') if l.startswith('const VT='))
vortex='\n'.join(["const DEC={RIM:a=>'rgba(214,234,248,'+a+')'};function flammeA(){}",next(l for l in fx if l.startswith('function rndS')),cut('const NOY=','function noyau('),cut('function noyau(','/* par-dessus'),cut('function noyauDessus(','function eclats('),vt])
lit=lambda f:(H/f).read_text(encoding='utf-8')
own='\n'.join(grade(lit(f)) for f in ['kit.js','contres.js','sorts.js']);da=lit('da.js')
mn,own=[z.replace("put(c,ISLEL);chains(c,T)","isle4(c,T)").replace("D.vign(","vign4(") for z in (mn,own)]
js="(()=>{'use strict';\n"+shared+"\nLB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=40;\n"+'\n'.join([dec,br,vortex,da,bo,mn,own])+"\n})();"
page=(H/'page.html').read_text(encoding='utf-8').replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js)
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/'c4-p3-sorts.html'
out.write_text(page,encoding='utf-8');print(out,len(page.encode()))
