# le Veilleur jeune : greffé dans le dessin du Veilleur du hub (mêmes poses, mêmes courbes)
def une(a,b,apres=None):
    global s
    if apres is None:
        assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b);return
    i=s.index(a,s.index(apres));s=s[:i]+b+s[i+len(a):]
une("grad=(c,k,f)=>{let m=GC.get(c)","grad=(c,k,f)=>{if(JN)k+='J';let m=GC.get(c)")
une("  function veilleur(c,G,m,t,dt,wx,rim,mL,far,baton){",rd('jeune.js')+"  function veilleur(c,G,m,t,dt,wx,rim,mL,far,baton){")
une("LB.drawWatcher=(c,x,y,pose,t,opt)=>{","LB.drawWatcher=(c,x,y,pose,t,opt)=>{jeune(opt);")
une("tete(c,rim,G.clin,G.flamme);c.restore();\n    baton(G)","(JN?teteJ:tete)(c,rim,G.clin,G.flamme);c.restore();\n    baton(G)")
une("LC=hampe(c,G.sb,G.st,gl,col,G.lampe,lamp);","LC=(JN?hampeJ:hampe)(c,G.sb,G.st,gl,col,G.lampe,lamp);")
une("    mant();\n    loc(()=>{","    if(JN)loc(()=>mantJ(c,rim));else mant();\n    if(!JN)loc(()=>{")
une("{const m0=[(q0[0]","if(!JN){const m0=[(q0[0]")
une("    loc(()=>{\n      pc(c,'M-13.4 -8Q2 -3.6","    loc(()=>{if(JN)return cordeJ(c);\n      pc(c,'M-13.4 -8Q2 -3.6")
une("c.rotate(ta+(ea-ta)*.24);\n","c.rotate(ta+(ea-ta)*.24);if(JN){epJ(c,rim);c.restore();return}\n")
une("[.55,'#1a2156']","[.55,JN?'#33449c':'#1a2156']")
une("c.strokeStyle='rgba(214,172,96,.85)';c.lineWidth=2;c.beginPath();const u=","c.strokeStyle=JN?'rgba(226,206,170,.9)':'rgba(214,172,96,.85)';c.lineWidth=2;c.beginPath();const u=")
une("c.fillStyle=KP.cuir;c.fill();","c.fillStyle=JN?LIN:KP.cuir;c.fill();","function bras(c,S,H,l,z")
une("c.strokeStyle=KP.laiton;c.lineWidth=1.5;c.lineCap='butt';c.beginPath();for(const v of[.42,.9])","c.strokeStyle=JN?LINS:KP.laiton;c.lineWidth=JN?1.1:1.5;c.lineCap='butt';c.beginPath();for(const v of JN?[.4,.58,.76,.93]:[.42,.9])","function bras(c,S,H,l,z")
une("c.closePath();c.fillStyle=cu;c.fill();","c.closePath();c.fillStyle=JN?(loin?'#8d7464':LIN):cu;c.fill();","function jambe(c,h,f")
une("    c.save();c.translate(k[0],k[1]);c.rotate(Math.atan2(u[1],u[0])-PI/2);","    if(!JN){c.save();c.translate(k[0],k[1]);c.rotate(Math.atan2(u[1],u[0])-PI/2);")
une("KP.laiton,1);c.restore();\n    return k}","KP.laiton,1);c.restore()}\n    return k}","function jambe(c,h,f")
une("c.fill(Pd('M-5 -6L-6.2 3Q-7 6 -6 7.6L13.6 7.6Q15 3.4 8.6 1.6Q4.6 .4 4.4 -6Z'))","c.fill(Pd(JN?'M-5.4 -.6L-6.2 3Q-7 6 -6 7.6L13.6 7.6Q15 3.4 8.6 1.6Q4.8 .6 4.6 -2.4Q0 .6 -5.4 -.6Z':'M-5 -6L-6.2 3Q-7 6 -6 7.6L13.6 7.6Q15 3.4 8.6 1.6Q4.6 .4 4.4 -6Z'))","function jambe(c,h,f")
une("c.fillStyle=KP.laiton;c.globalAlpha*=loin?.55:.9;c.fill(","c.fillStyle=JN?cu:KP.laiton;c.globalAlpha*=loin?.55:.9;c.fill(","function jambe(c,h,f")

# la main libre peut porter quelque chose (le caillou de Percer) ; MAIN_VUE : où elle est à l'écran, pour les vérifications
une("BF.u,G.mf+(1-G.mf)*k2);","BF.u,G.mf+(1-G.mf)*k2);if(LB.DANSMAIN)LB.DANSMAIN(c,BF.H,BF.u);if(LB.MAIN_VUE){const q=c.getTransform();LB.MAIN_VUE=[q.a*BF.H[0]+q.c*BF.H[1]+q.e,q.b*BF.H[0]+q.d*BF.H[1]+q.f]}")

# dernier mot sur le corps, après la garde et le dôme communs (o.apres) : le novice qui résiste
une("LB.contre.corps(c,x,pose,o,A);","LB.contre.corps(c,x,pose,o,A);if(o.apres)o.apres(A);")

# la robe ne se dresse plus comme une planche quand il part d'un coup
une("res('jx',-G.q*14-vX*.03","res('jx',-G.q*14-(JN?Math.max(-130,Math.min(130,vX)):vX)*.03")
