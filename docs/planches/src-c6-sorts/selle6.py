"""En selle, l'aile proche passe devant la cape de Vharos (Kevin, 25 déc., 13 h 45). La cape devient une pièce à part, dessinée avant l'aile ; le cavalier reste dessiné après. poser(js) : js assemblé, sans toucher aux sources des boss."""
def poser(js):
    def r(a,b,n=1):
        nonlocal js
        # les scènes embarquent des planches de sorts déjà branchées : ne rien brancher deux fois
        js=js.replace(b,'\0');k=js.count(a)+js.count('\0');assert k>=n,('selle6',k,a[:80]);js=js.replace(a,b).replace('\0',b)
    cape="pose(c,bl?Q.capeSb:Q.capeS,14,-86+b,.05*Math.sin(t*1.400)+.03*Math.sin(t*2.300));"
    r("function lie(c,x,y,t,s,B,bl){","function capeLie(c,x,y,t,s,bl){const b=Math.sin(t*1.250)*1.600;c.save();c.translate(x,y);c.scale(s,s);pose(c,bl?Q.capeSb:Q.capeS,14,-86+b,.05*Math.sin(t*1.400)+.03*Math.sin(t*2.300)) ;c.restore()}\nfunction lie(c,x,y,t,s,B,bl,o){")
    r("\n  "+cape,"\n  if(!(o&&o.sansCape))"+cape)
    r("const enSelle=(t,bl)=>({dev:(c,b,B)=>lie(c,36,-262+b,t,.95,B,bl)});","const enSelle=(t,bl)=>({avant:(c,b)=>capeLie(c,36,-262+b,t,.95,bl),dev:(c,b,B)=>lie(c,36,-262+b,t,.95,B,bl,{sansCape:1})});")
    r("return{Q,init,enSelle,aTerre,derriere,lie,debout,monstre}","return{Q,init,enSelle,aTerre,derriere,lie,capeLie,debout,monstre}")
    # dragon debout, puis dragon qui s'écrase : avant(c, b, w) se dessine entre le corps et l'aile proche
    r("/* aile proche, derrière le cavalier */aile(","/* aile proche, devant la cape, derrière le cavalier */if(o.avant)o.avant(c,b);aile(")
    r("if(!dev)ailP();","if(!dev){if(o&&o.avant)o.avant(c,b,w);ailP()}")
    return js
