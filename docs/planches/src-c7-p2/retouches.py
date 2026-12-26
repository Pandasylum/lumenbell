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
def grand(s):  # son entrée : o.B bassin donné, jambes articulées à la cheville et au genou (o.jb), o.cape et o.dos peints par manteau.js
    s=un(s,"const Bs=m2(DB.b,AS.b,S),bx=Bs[0]","const Bs=o.B||m2(DB.b,AS.b,S),bx=Bs[0]")
    s=un(s,"kl=gen(fl,3-2*S,PL_[2]),kp=gen(fp,2-2*S,PP_[2]);","kl=o.jb?genou(hl,chev(PL_)):gen(fl,3-2*S,PL_[2]),kp=o.jb?genou(hp,chev(PP_)):gen(fp,2-2*S,PP_[2]);const jambe=(f,F,K)=>{if(!o.jb)return pose(c,f?Q.bl:Q.bp,F[0],F[1],F[2],1.18);const h=chev(F),a=Math.atan2(K[0]-h[0],h[1]-K[1]);pose(c,f?Q.pdl:Q.pdp,F[0],F[1],F[2],1.18);pose(c,f?Q.tbl:Q.tbp,h[0],h[1],a,1.18)};")
    s=un(s,"  /* l'intérieur, bleu de l'ordre, derrière les jambes */plis(","  if(o.cape){c.save();c.scale(1/E1,1/E1);c.translate(-x,-y);o.cape(c);c.restore()}else{\n  /* l'intérieur, bleu de l'ordre, derrière les jambes */plis(")
    s=un(s,"M-6 -25Q2 -25 4 -18Q0 -12 -6 -12Q-4 -18 -6 -25Z","M-8 -26Q2 -28 8 -20Q7 -13 1 -7Q2 -19 -8 -26Z");s=un(s,"T('peau7',.14,.6)","T('peau7',.3,.5)")  # la joue creuse : une ombre qui suit la pommette, plus une tache
    s=un(s,"[lp(m+16,kp[0]-2,S)+q(.9,.35),bas+3]]];","[lp(m+16,kp[0]-2,S)+q(.9,.35),bas+3]]];if(o.jb&&S>0){/* assis : le pan passe sur les cuisses, plie aux genoux et pend */const G=[[V(-17,2),[(hl[0]+kl[0])/2,Math.min(hl[1],kl[1])-13],[kl[0]-7,kl[1]-13],[kl[0]-5,kl[1]+30]],[V(12,3),[(hp[0]+kp[0])/2+2,Math.min(hp[1],kp[1])-9],[kp[0]-1,kp[1]-9],[kp[0]+5,kp[1]+33]]];for(const e of [0,1])for(let j=1;j<4;j++)L[e][j]=[lp(L[e][j][0],G[e][j][0],S),lp(L[e][j][1],G[e][j][1],S)]}")
    s=un(s,"  /* bras lointain : derrière le buste */","  }/* bras lointain : derrière le buste */")
    s=un(s,"pose(c,Q.bl,fl[0],fl[1],PL_[2],1.180);","jambe(1,PL_,kl);")
    s=un(s,"pose(c,Q.bp,fp[0],fp[1],PP_[2],1.180);","jambe(0,PP_,kp);")
    s=un(s,"if(!o.sansC)chaine(c,dos,","if(o.dos){c.save();c.scale(1/E1,1/E1);c.translate(-x,-y);o.dos(c);c.restore()}else if(!o.sansC)chaine(c,dos,")
    s=un(s,"if(!o.sansC&&tir>.03)","if(!o.sansC&&!o.dos&&tir>.03)")
    s=un(s,"function os(c,A,Z,","""/* la botte en deux : le pied, la jambière ; la cheville plie */
const chev=F=>[F[0]+14*Math.sin(F[2]),F[1]-14*Math.cos(F[2])];
const genou=(h,a)=>{const x=a[0]-h[0],y=a[1]-h[1],d=Math.min(97.5,Math.hypot(x,y)),u=(52*52-46*46+d*d)/(2*d),k=Math.sqrt(Math.max(0,52*52-u*u)),l=Math.hypot(x,y)||1;return[h[0]+x/l*u-y/l*k,h[1]+y/l*u+x/l*k]};
const piedB=f=>cale(60,40,34,30,c=>{const v=f?.24:.42;piece(c,'M-9 -17Q0 -21 10 -17L11 0L-24 0Q-26 -7 -14 -11Z',v,{r:'acier7',w:2.8,n:4});poly(c,[[-24,0],[11,0],[11,2],[-24,2]],T('acier7',.02));for(const Y of [-14,-9])ligne(c,[[-13,Y+1],[-3,Y-1],[9,Y]],T('acier7',.06,.8),1.2)},2.8);
const tibia=f=>cale(50,70,25,54,c=>{const v=f?.24:.42;piece(c,'M-9 -32Q0 -36 10 -32L9 1Q0 7 -9 1Z',v,{r:'acier7',w:2.8,n:5});piece(c,'M-11 -38Q0 -45 12 -38Q12 -28 1 -24Q-10 -28 -11 -38Z',v+.12,{r:'acier7',w:2});galon(c,[[-9,-21],[0,-19],[9.5,-21]],1.5,f?.3:.5,'or7')},2.8);
function os(c,A,Z,""")
    return un(s,"Q.bp=botte(0);Q.bl=botte(1)}","Q.bp=botte(0);Q.bl=botte(1);Q.pdp=piedB(0);Q.pdl=piedB(1);Q.tbp=tibia(0);Q.tbl=tibia(1)}")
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
    s=un(s,"return{BC,pj,","return{EC,BC,pj,");return un(s,"W1=[VX-412.300,-90.500]","W1=[VX-412.300+%g,-90.500]"%PLACE)
def marche(s):  # « il se lève », validé : ses pas du trône à sa place, repris de src-c7-premier/scene-premier.js
    i=s.index("const DEP=5.200");j=s.index("const D_=21;");return "const ez=K6.ez,lp=K6.lp,cl=K6.cl;\n"+s[i:j]
