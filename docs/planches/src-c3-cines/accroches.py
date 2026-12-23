# le villageois des cinés sait plier la taille, s'agenouiller et porter ses mains où il faut (o.P = {lean, k, g, x}) ; sans o.P, dessin inchangé
i=s.index("function vill(c,x,y,s,t,o){o=o||{};const k=(o.k||0)%3,R=");e=s.index("\nfunction dos(c,k,R",i);V=s[i:e]
def rv(x,y,n=1):
    global V
    assert V.count(x)==n,(x[:80],V.count(x));V=V.replace(x,y)
ia=V.index("  f(c,[[9,-79],[17,-66,19,-46],[22,-24,25-sw*1.6,-11]");fin="tr(c,[[-15,-42.4],[-2,-38.6,13,-42.4]],'#c4a670',1);";ib=V.index(fin)+len(fin)
bas=V[ia:ib];V=V[:ia]+"@@"+V[ib:]
rv("@@","  if(Z_){c.save();c.beginPath();c.rect(-90,-170,180,136);c.clip();bas();c.restore()}else bas();")
rv("  c.translate(0,-bob);c.rotate(-.045-.1*rt-.35*pli);","  const Z_=o.P,ZL=Z_?Z_.lean||0:0,ZK=Z_?Z_.k||0:0,bas=()=>{"+bas+"};c.translate(0,-bob);if(Z_){c.save();c.translate(ZK*3,0);c.scale(1+.3*ZK,1-.52*ZK);c.beginPath();c.rect(-90,-41.5,180,60);c.clip();bas();c.restore();c.translate(0,-41+21.3*ZK);c.rotate(-ZL);c.translate(0,41)}else c.rotate(-.045-.1*rt-.35*pli);")
rv("const G=[-29+Math.sin(t*2.1+k)*.6-(o.leve||0)*2,-57-br*.6-(o.leve||0)*10];","const Zi=g=>{const x=g[0],y=g[1]+41-21.3*ZK,q=Math.cos(ZL),w=Math.sin(ZL);return[x*q-y*w,x*w+y*q-41]},G=Z_&&Z_.g?Zi(Z_.g):[-29+Math.sin(t*2.1+k)*.6-(o.leve||0)*2,-57-br*.6-(o.leve||0)*10];")
rv("const on=!o.out;c.save();c.translate(G[0],G[1]);","const on=!o.out;c.save();c.translate(G[0],G[1]);if(Z_)c.rotate(ZL+(Z_.r||0));if(!o.vide){")
rv("c.globalAlpha=1}c.restore();\n","c.globalAlpha=1}}c.restore();\n",1) if V.count("c.globalAlpha=1}c.restore();\n")==1 else None
rv("jambe(c,4,p2[0]+3,p2[1],p2[2],false);jambe(c,-1,p1[0]-1,p1[1],p1[2],true);","if(o.P&&o.P.k>.25){const q=o.P.k;jambe(c,6,3+18*q,0,-.9*q,false);jambe(c,-1,-6-6*q,0,0,true)}else{jambe(c,4,p2[0]+3,p2[1],p2[2],false);jambe(c,-1,p1[0]-1,p1[1],p1[2],true)}")
s=s[:i]+V+s[e:]
# le Sonneur penche, lève la tête et son bras
rep("c.save();c.rotate(ba*.016);","c.save();c.rotate(ba*.016+(o.lean||0));")
rep("c.rotate(.05+ba*.05-ch*.05);","c.rotate(.05+ba*.05-ch*.05+(o.tete||0));")
rep("H=[-27,-47-ch*3]","H=[-27+(o.leve||0)*5,-47-ch*3-(o.leve||0)*17]")
# o.perso : personnages du plan entre le muret et les bornes du chemin ; les bornes repassent devant eux
i=s.index("BORNES.slice().reverse().forEach(([xn,zz],i)=>{");fin="touffeHerbe(c,x+w*.5,y+2,.35+s*.9,830+i,5)});";e=s.index(fin,i)+len(fin);BO=s[i:e]
s=s[:i]+"paintBornes(c);"+s[e:]
rep("function paintDebout(c){","function paintBornes(c){"+BO+"}\nfunction paintDebout(c){")
rep("q=>{paintDebout(q);if(ph===3&&!o.calme)paintHeave(q)},F),F);","q=>{paintDebout(q);if(ph===3&&!o.calme)paintHeave(q)},F),F);\n  if(o.perso){o.perso(c,tr);pose(c,lay(c,'bor',320,380,590,500,paintBornes,F),F)}")
