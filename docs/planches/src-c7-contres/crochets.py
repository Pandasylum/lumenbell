"""Les crochets que la page du Dragon et les images clés ont en commun : la caméra, notre esprit devant le fantôme, le choc commun qui laisse la place au nôtre."""
def pose(js,un):
    # la caméra, les secousses
    js=un(js,"c.save();c.translate(0,sec);(SA[k]?","c.save();if(GS.B&&u>=0){const z=C6B.cam(u);c.translate(z.x,z.y);c.scale(z.z,z.z);c.translate(-z.x,-z.y);c.translate(.5*C6B.secs(u+.02),C6B.secs(u))}else c.translate(0,sec);(SA[k]?")
    # le choc commun laisse la place aux siens
    js=un(js,"if(SA[k]&&cs>=0){VI.choc(c,frappe(k),cs,1);GS.avant","if(SA[k]&&GS.B&&u>=0)C6B.nuitB(c,u);if(SA[k]&&cs>=0){if(!GS.B)VI.choc(c,frappe(k),cs,1);GS.avant")
    js=un(js,"if(cs>=0)VI.choc(c,frappe(k),cs,1)});","if(GS.B){if(u>=0)C6B.eclair(c,u)}else if(cs>=0)VI.choc(c,frappe(k),cs,1)});")
    js=un(js,"if(u>=0&&u<=E.part[1]+.1)nuit(c,u,E,","if(!GS.B&&u>=0&&u<=E.part[1]+.1)nuit(c,u,E,")
    # le fantôme est derrière notre esprit, et s'écarte avant le lancer
    js=un(js,"if(u>=0)contre(c,k,u,a);","if(u>=0&&!GS.B)contre(c,k,u,a);")
    js=un(js,"/* le Veilleur */const E=EK[k];","if(GS.B&&u>=0)C6B.contre(c,u,q);/* le Veilleur */const E=EK[k];")
    js=un(js,"a:{x:FXk(k)+(cs>0&&Q.valide?","a:{x:FXk(k)+((cs>0||GS.B&&u>0)&&Q.valide?")
    js=un(js,"...(cs>0&&Q.valide?GS.pas(","...((cs>0||GS.B&&u>0)&&Q.valide?GS.pas(")
    js=un(js,"VI.fils(c,FXk(k),ZF","VI.fils(c,FXk(k)+(GS.B&&u>0&&Q.valide?GS.ecart(cs,Q.valide[0]-Q.choc).x:0),ZF")
    # il encaisse le souffle du coup sans se pencher : notre esprit est devant lui
    js=un(js,"...VI.reagit(u),...((cs>0||","...(GS.B?GS.sobre(VI.reagit(u)):VI.reagit(u)),...((cs>0||")
    # la caméra bouge à chaque image : ni les dalles cassées ni le géant figé ne se recuisent pour un zoom qui change à peine
    js=un(js,"z=Math.max(1,Math.min(2.5,m.a));let i=0;while(i<3&&u>=ETA","z=Math.max(1,Math.min(2.5,Math.ceil(m.a*4-.01)/4));let i=0;while(i<3&&u>=ETA")
    js=un(js,"function geant(c,k,x,y,t,o){","let FIGE=null;const fige=(k,m,f)=>{if(m==null)return f();if(!FIGE||FIGE.k!==k||m<FIGE.m)FIGE={k,d:f()};FIGE.m=m;return FIGE.d};\nfunction geant(c,k,x,y,t,o){")
    js=un(js,"d=fin(c,s,G.B,o.px||5.4e5);","d=fige(k,mort,()=>fin(c,s,G.B,o.px||5.4e5));")
    return js
def tot(js,un):
    # le corps du géant peut jouer avant le dernier coup (GS.T0, négatif) : il se fige à la pose où le premier l'a pris
    js=un(js,"GS.P=(q=>cs>0&&q?GS.agonie(cs,q):q)(S.corps&&m&&s>=0?","GS.P=(q=>cs>(GS.T0||0)&&q?GS.agonie(cs,q):q)(S.corps&&m&&s>=0?")
    return un(js,"Math.min(s,Q.choc-p.t):s,m):null),gF=","Math.min(s,Q.choc-p.t+(GS.T0||0)):s,m):null),gF=")
