#!/usr/bin/env python3
"""Planche des dessins communs du C7 : fantômes et leurs géants, esprit blanc du Premier, esprit du héros et ses sept couleurs. Usage : python3 build.py [sortie].
Lit shared/js, les boss des chapitres (geants.py), les kits et les portraits du C7, sans les recopier ni les modifier."""
import sys,pathlib
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];Q='docs/planches/';sys.path.insert(0,str(H));import geants
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
def un(s,x,y):
    assert s.count(x)==1,(s.count(x),x);return s.replace(x,y)
def esprit():  # shared/js/28-esprit.js : une teinte par fiche (E.teinte), sans rien changer quand elle manque. À porter dans shared au codage
    s=rd('shared/js/28-esprit.js')
    s=un(s,"pl('color','#ffb52e');pl('screen','#a8641a');\n","if(E.teinte)E.teinte(t,pl,[XX,YY,LW,HB],x,u);else{pl('color','#ffb52e');pl('screen','#a8641a');\n")
    s=un(s,"G.addColorStop(1,'rgba(240,140,40,.3)');pl('source-over',G);","G.addColorStop(1,'rgba(240,140,40,.3)');pl('source-over',G)}")
    s=un(s,"G.addColorStop(0,'rgba(255,214,120,'+.6*k+')');G.addColorStop(1,'rgba(255,170,70,0)');","G.addColorStop(0,'rgba('+(E.sols||'255,214,120')+','+.6*k+')');G.addColorStop(1,'rgba('+(E.sols||'255,170,70')+',0)');")
    s=un(s,"(.25+.75*Math.min(1,-ay/24))","((E.pied||.25)+(1-(E.pied||.25))*Math.min(1,-ay/24))")  # E.pied : ce qu'il reste de ses pieds au sol
    # la lanterne pend plus loin que le bout du bâton : sans cette marge, la boîte la tranche quand le bâton est à plat. À porter aussi dans shared
    s=un(s,"return[Math.floor(x0),Math.floor(y0),Math.ceil(x1),Math.ceil(y1)]","const ma=K*(E.marge==null?34:E.marge);return[Math.floor(x0-ma),Math.floor(y0-ma),Math.ceil(x1+ma),Math.ceil(y1+ma)]")
    # le Veilleur qui guide se penche depuis les hanches, bottes au sol, lui aussi
    s=un(s,"lean:de('lean',g.le*.8-.2*rec,0)","q:de('q',g.le*.8-.2*rec,0)")
    return s
def premier():  # l'esprit n'a pas d'ombre au sol ; le haut du bras à la lanterne se lit sur la nuit
    # la main ouverte, quand il donne sa lumière (o.ouverte)
    return un(un(un(rd(Q+'src-c7-premier/premier.js'),"else{poing(c,Hl[0]-Math.cos(al2)*3,","else if(o.ouverte){MN.repos(c,Hl[0]-Math.cos(al2)*9,Hl[1]-Math.sin(al2)*9,al2,.86,-1,{v:.64});canon(c,El,m2(El,Hl,.93),.36,1)}else{poing(c,Hl[0]-Math.cos(al2)*3,"),"os(c,Sl,El,9.500,10,8.500,'nuit',.3,1)","os(c,Sl,El,9.500,10,9.500,'acier7',.26)"),"c.fillStyle='rgba(8,9,24,.45)';c.beginPath();c.ellipse(lp(14,14,S)","c.fillStyle=o.sansO?'rgba(0,0,0,0)':'rgba(8,9,24,.45)';c.beginPath();c.ellipse(lp(14,14,S)")
def portraits():  # les figures seules, sans leur toile : les mêmes pièces, rendues au-dehors
    s=rd(Q+'src-c7-premier/portraits.js')
    s='const PO_L={v:null};\n'+un(s,"const L=vif===0?.6:","const L=PO_L.v!=null?PO_L.v:vif===0?.6:")
    a="c.save();c.translate(43,50);c.rotate(.13);";i=s.index(a);j=s.index("c.restore();avant(c,b[0]);",i);barre=s[i+len(a):j]
    a="c.save();c.translate(30,60);";i=s.index(a);j=s.index("c.restore();const L=tient(",i);epee=s[i+len(a):j]
    a="c.save();c.translate(-18,ly);";i=s.index(a);j=s.index("c.restore();\n  MN.sous(c,-20,ly+25",i);livre=s[i:j]+"c.restore();"
    return un(s,"return{init,portrait,LI,LW,LH,HA,F}})();","P5.hp=()=>[43,50,.13];P6.hp=()=>[30,60,0];P5.arme=(c,t,e)=>{const [X,Y,a]=P5.hp();c.save();c.translate(X,Y);c.rotate(a);"+barre+"c.restore()};P6.arme=(c,t,e)=>{const [X,Y,a]=P6.hp();c.save();c.translate(X,Y);c.rotate(a);c.translate(0,14);"+epee+"c.restore()};const livre=(c,ly,t)=>{"+livre+"};\nreturn{init,portrait,LI,LW,LH,HA,F,VC,bras,manche,avbras,avant,pat,met,tete_,oeil,plume,livre}})();")
C6=['src-c4-refonte/kit4.js','src-c6-persos/kit6.js','src-c6-persos/vharos.js','src-c6-scenes/bati6.js','src-c6-scenes/decors6.js']
def umb():  # le sommet validé a besoin de l'Umbryn et de son puits (même montage que src-c7-premier/build.py)
    u=rd(Q+'src-umbryn/umbryn.js')
    for x,y in (('140-60*(1-s.mar)','(140+UM_DH)-60*(1-s.mar)'),('lp(132+y-r*.4','lp(132+UM_DH+y-r*.4'),('fils,PUITS,','fils,doigts,paume,PUITS,')):u=un(u,x,y)
    return 'const UM_DH=-48,NB=K6.R.nuit;\n'+u+'\n'+un(rd(Q+'src-umbryn/lieu.js'),'BC=[214,110]','BC=[UM.X0,70]')+'\n'
js="const PL=(()=>{'use strict';\n"+''.join((esprit() if f=='28-esprit.js' else rd('shared/js/'+f))+'\n' for f in geants.SHARED)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.dpr=2;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n"+geants.js(rd)
js+='\n'.join(rd(Q+f) for f in C6)+'\n'+'\n'.join(rd(Q+'src-c7-premier/'+f) if f!='premier.js' else premier() for f in ['kit7.js','mains.js','premier.js','sommet.js'])+'\n'+umb()+rd(Q+'src-c7-premier/salle.js')+'\n'+portraits()+'\n'+'\n'.join(own(f) for f in ['ombre.js','geants.js','fantomes.js','blanc.js','notre.js','marche.js','palier.js','scenes.js'] if (H/f).exists())+"\n})();\n"
if __name__=='__main__':
    out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c7-fantomes-esprits.html'
    out.write_text(own('page.html').replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
