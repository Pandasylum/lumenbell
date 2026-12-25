"""Branche memoire6.js (blessures du Doyen gardées par le Roi) dans une planche du C6, sans toucher aux sources des boss. poser(js) : js assemblé, memoire6.js chargé après blessures.js."""
def poser(js):
    def r(a,b,n=1):
        nonlocal js
        # les scènes embarquent des planches de sorts déjà branchées : ne rien brancher deux fois
        if b:js=js.replace(b,'\0')
        k=js.count(a)+js.count('\0');assert k>=n,('memoire6',k,a[:80]);js=js.replace(a,b).replace('\0',b)
    # visage : sous la couronne, à la place des deux fêlures qui ne venaient de nulle part
    r("fis(c,[[-13,-56],[-9,-50],[-12,-45]],1.200,.9);fis(c,[[-6,-20],[-2,-24],[2,-20]],1,.7)","")
    r("if(o.cour)pose(c,o.bl?Q['cour'","if(st&&o.cour)BL.memoire.visage(c,t,st,+o.bl||0);if(o.cour)pose(c,o.bl?Q['cour'")
    # épaulière proche
    r("for(let i=2;i>=1;i--){const y=i*15,w=33-i*4;","for(let i=2;i>=1;i--){if(i>1&&!far){BL.memoire.lame(c,v);continue}const y=i*15,w=33-i*4;")
    # cape : la même dans vharos.js et dans roi.js
    r("Z.push([a[0]-nx*(W-e),a[1]-ny*(W-e)]);","{const m=BL.memoire.mord(x,u,W);Z.push([a[0]-nx*(W-e-m),a[1]-ny*(W-e-m)])}")
    # la bure qui pend sous l'épaulière demande un calque plus haut
    r("const epaule=(far,bl)=>cale(120,130,60,90,","const epaule=(far,bl)=>cale(120,170,60,90,")
    r("const epo=(far,bl)=>cale(170,170,80,120,","const epo=(far,bl)=>cale(170,230,80,120,")
    r("[44,-240,190,-168,22,.3,3.3]","[44,-240,146,-196,22,.3,3.3]")
    # bandage : en armure (vharos.js, roi.js), en selle (monstre.js)
    r("os(c,Q.osB,E,H);","BL.memoire.bandage(c,E,H,a,t,k);os(c,Q.osB,E,H);")
    r("VH.os(c,V.osB,E,H);","BL.memoire.bandage(c,E,H,a,t,k);VH.os(c,V.osB,E,H);",0)
    r("VH.os(c,q.osB,E,h);","BL.memoire.bandage(c,E,h,a,t,1);VH.os(c,q.osB,E,h);",0)
    return js
