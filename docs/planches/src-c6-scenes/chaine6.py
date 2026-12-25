"""Branche chaine6.js dans une planche du C6, sans toucher aux sources des boss. poser(js) : js assemblé, chaine6.js déjà chargé après kit6.js."""
def poser(js):
    def r(a,b,mini=1):
        nonlocal js;n=js.count(a);assert n>=mini,('chaine6',n,a[:70]);js=js.replace(a,b)
    r('function anneau(c,x,y,q,a){c.save();','function anneau(c,x,y,q,a){return CH6.anneau(c,x,y,q,a);c.save();')
    # bras proche de Vharos : le fer scellé remplace les trois tours posés
    r("for(let i=0;i<3;i++){const u=.5+i*.16,X=lp(E[0],H[0],u),Y=lp(E[1],H[1],u),n=[-Math.sin(a),Math.cos(a)];chaine(c,[[X-n[0]*15,Y-n[1]*15],[X-n[0]*6+Math.cos(a)*5,Y-n[1]*6+Math.sin(a)*5],[X+n[0]*6+Math.cos(a)*5,Y+n[1]*6+Math.sin(a)*5],[X+n[0]*15,Y+n[1]*15]],5,5,.5)}",'CH6.bras(c,E,H,a);')
    # l'anneau au sol est couché
    r('anneau(c,cx-64+w,fy-4,13,.12*Math.sin(t*1.100))','CH6.anneau(c,cx-64+w,fy+1,13,.04*Math.sin(t*1.100),{k:.36})',0)
    # crochet : ce qui passe entre la cuirasse et ses mains
    r('if(o.dev)brasL();/* bras proche','if(o.av)o.av(c,H2,E2);if(o.dev)brasL();/* bras proche',0)
    # planches de sorts : leurs maillons passent par le même tracé
    r('function maillons(c,P,s,v,o){','function maillons(c,P,s,v,o){return CH6.fil(c,P,s*.92,v,o);',0)
    # ultime du Roi : le fer entoure le poignet au lieu d'un rond posé sur la main
    r("X.G.B(-20,-150):X.G[n];","X.G.B(-20,-150):CH6.poignet(X.G,n,coudeB);",0)
    a="c.save();c.translate(...Z);c.strokeStyle=T('fer',.06);c.lineWidth=9;c.beginPath();c.ellipse(0,0,n==='cou'?27:14,n==='cou'?11:14,0,0,TAU);c.stroke();c.strokeStyle=q>.3?OR3[1]:T('fer',.7);c.lineWidth=4.4;c.stroke();c.restore()"
    r(a,"if(n==='cou')CH6.menotte(c,Z[0],Z[1],PI/2,26,q);else CH6.menotte(c,Z[0],Z[1],Z[2],13.5,q)",0)
    return js
