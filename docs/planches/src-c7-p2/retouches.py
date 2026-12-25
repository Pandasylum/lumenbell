"""Retouches propres à la planche de la phase II : les blessures du Premier, les gestes neufs de l'esprit blanc, le décor cuit.
Rien n'est recopié ni modifié sur place ; à porter dans les dessins communs au codage."""
PLACE=46/.924  # il combat 46 px plus à droite que dans sa planche : le Veilleur a la place de son dôme
def un(s,x,y):
    assert s.count(x)==1,(s.count(x),x);return s.replace(x,y)
def premier(s):  # o.us : 1 la manche arrachée, 2 la cape ouverte dans le dos (US, dans kit2.js) ; o.sansQ : le bout libre de la chaîne est dans la scène
    s=un(s,"plis(c,[tb([V(8,-68)","const LC=[tb([V(8,-68)")
    s=un(s,"4,36,50,6),bord],6,{r:o.cr","4,36,50,6),bord];plis(c,LC,6,{r:o.cr")
    s=un(s,"pt:9,ar:2.200});","pt:9,ar:2.200});if(o.us>1)US.cape(c,LC,t);")
    s=un(s,"{v:.68,k:.78,m:'peau7'});canon(c,Ep,m2(Ep,[Hp[0]-Math.cos(ap)*8,Hp[1]-Math.sin(ap)*8],.96),.52)}","{v:.68,k:.78,m:'peau7'});const Hc=m2(Ep,[Hp[0]-Math.cos(ap)*8,Hp[1]-Math.sin(ap)*8],.96);if(o.us>0)US.bras(c,Ep,Hc,t);else canon(c,Ep,Hc,.52)}")
    s=un(s,"M([Sp[0]+3,Sp[1]-22]),M(Hp)]","M([Sp[0]+3,Sp[1]-22]),M(Hp),M(Ep),M(El)]")  # att 5 et 6 : ses coudes, pour l'ombre qui prend ses bras
    return un(s,"chaine(c,[[Hp[0],Hp[1]+6]","if(!o.sansQ)chaine(c,[[Hp[0],Hp[1]+6]")
def blanc(s):  # o.P : sa pose, donnée par la scène (champs de GE), l1 et l2 : ses pieds levés ; o.nu : ni épée ni lanterne, le poing
    s=un(s,"const P={...GE(g)},sa=lev_(g),","const P={...GE(g),...(o.P||{})},L1=o.P?P.l1||0:lev_(g),L2=o.P?P.l2||0:lev_(g)*.6,")
    s=un(s,"pl:[P.pl,lev_(g)-lq,0],pp:[P.pp,sa*.6-lr,0],sansC","pl:[P.pl,L1-lq,P.r1||0],pp:[P.pp,L2-lr,P.r2||0],sansQ:o.sansQ,sansC")
    s=un(s,"[[P.pl,lq-lev_(g)],[P.pp,lr-sa*.6]]","[[P.pl,lq-L1],[P.pp,lr-L2]]")
    s=un(s,"sansL:o.vers||lame>0?1:0","sansL:o.vers||o.nu||lame>0?1:0")
    return un(s,"return{esprit,homme,E1,IMP}","return{esprit,homme,E1,IMP,R0,LL}")
def salle(s):  # le décor fixe est peint une fois (SL.cuire) ; ce qui vit reste peint à chaque image. La place du combat est décalée
    s=un(s,"fond(c,t,s,o){","fond(c,t,s,o){if(SL.C&&SL.cuit!==1){c.drawImage(SL.C,-AI,-140,1300,680);c.save();c.beginPath();c.rect(-AI,-140,1300,680);c.clip();voiles(c,t);if(FERME)filets(c,t,.4*Math.sin(Math.PI*cl((tour(t)-.2)/.8)),o&&o.coup);c.restore();return}")
    s=un(s,"met(c,Q.bati);voiles(c,t);","met(c,Q.bati);if(SL.cuit!==1)voiles(c,t);")
    s=un(s,"if(FERME)filets(c,t,(o.sc","if(SL.cuit===1);else if(FERME)filets(c,t,(o.sc")
    s=un(s,"decor(c,t,o){o=o||{};","cuire(k){const e=document.createElement('canvas');e.width=Math.round(1300*k);e.height=Math.round(680*k);const g=e.getContext('2d');g.setTransform(k,0,0,k,170*k,140*k);SL.cuit=1;SL.C=null;SL.fond(g,3.1,{t:3.1},{sc:.5});SL.cuit=0;SL.C=e},\ndecor(c,t,o){o=o||{};")
    return un(s,"W1=[VX-412.300,-90.500]","W1=[VX-412.300+%g,-90.500]"%PLACE)
def marche(s):  # « il se lève », validé : ses pas du trône à sa place, repris de src-c7-premier/scene-premier.js
    i=s.index("const DEP=5.200");j=s.index("const D_=21;");return "const ez=K6.ez,lp=K6.lp,cl=K6.cl;\n"+s[i:j]
