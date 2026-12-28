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
FIL=r"""/* sa chaîne : fer sombre patiné, bords fondus dans la nuit, un reflet rare ; maillons à pas fixe depuis P[0], pour qu'aucun ne saute. P : points [x,y,échelle], s : taille */
function filP(c,P,s,v,far){v=v==null?.27:v;const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])/(P[i][2]||1));const L=D[D.length-1],pas=s*1.5,at=d=>{let i=1;while(i<P.length-1&&D[i]<d)i++;const a=P[i-1],b=P[i],u=Math.max(0,Math.min(1,(d-D[i-1])/((D[i]-D[i-1])||1)));return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,(a[2]||1)+((b[2]||1)-(a[2]||1))*u]},n=Math.floor(L/pas+.5);
  /* le fer validé le 26 déc. 2026 (CH6, chapters/ch6-the-breach/src/js/11-chaine.js) : vieux fer forgé piqué de rouille, un maillon de face, un de champ, sans cerne */
  const M=[],V=Math.min(.62,v*1.75),pr=!far&&s>=8;for(let i=0;i<n;i++){const d=(i+.5)*pas,p=at(Math.min(L,d)),a=at(Math.max(0,d-pas*.5)),b=at(Math.min(L,d+pas*.5));M.push([p[0],p[1],Math.atan2(b[1]-a[1],b[0]-a[0]),p[2]])}
  const un=(m,f)=>{c.save();c.translate(m[0],m[1]);c.rotate(m[2]);c.scale(m[3],m[3]);f(m[2]);c.restore()},fer=pr?CH6.ferP:CH6.ferL,w=s*.34;
  M.forEach((m,i)=>{if(i%2)un(m,a=>fer(c,CH6.champ(s,-.84,.84),w*1.12,V*.84,a,1))});M.forEach((m,i)=>{if(!(i%2))un(m,a=>fer(c,CH6.face(s),w,V,a,1))});
  /* il ressort par-dessus son voisin : ils passent l'un dans l'autre */M.forEach((m,i)=>{if(i%2&&i<n-1)un(m,a=>fer(c,CH6.champ(s,.2,.62),w*1.12,V*.84,a,0))})}
const filB=(c,L,s,n,v)=>{const P=[];for(let i=0;i<=24;i++)P.push(K6.bz(L,i/24));filP(c,P,s,v>.5?.32:.27)};
"""
def courbe(s):  # une lisière simulée a plus de quatre points : on la suit telle quelle
    return un(s,"const bz=(r,k)=>{","const bz=(r,k)=>{if(r.length>4){const f=Math.max(0,Math.min(.99999,k))*(r.length-1),i=Math.floor(f),u=f-i;return[r[i][0]+(r[i+1][0]-r[i][0])*u,r[i][1]+(r[i+1][1]-r[i][1])*u]}")
def sommet(s):  # le souffle d'un coup et la brise couchent les drapeaux ; les nuages sortent du ciel cuit (vivant.js)
    s=un(s,"const X=(u,s)=>x+s*w/2+Math.sin(t*1.250+ph-u*3.400)*12*u*u+u*u*16","const vt=SL.vent||[0,0],ra=VIF.rafale(t/.8-ph*.5);t+=vt[1]*7;const X=(u,s)=>x+s*w/2*(1-.18*vt[0]*u)+Math.sin(t*1.250+ph-u*3.400)*(12+10*vt[0]+5*ra)*u*u+u*u*(16-62*vt[0]+20*ra)")
    s=un(s,"  for(const q of [[-60,150,","  if(!VIF)for(const q of [[-60,150,")
    s=un(s,"nue=(z,sd,b,h,larg)=>","nue=(z,sd,b,h,larg,lx)=>");s=un(s,"lx:LU[0]+270,","lx:lx||LU[0]+270,");s=un(s,"for(const [x,rgb,a] of [[120,","if(!lx)for(const [x,rgb,a] of [[120,")
    return un(s,"return{init,fond,avant,sonne,","return{nue,HN,CO,init,fond,avant,sonne,")
def chaines(s):  # la même chaîne partout où il est
    i=s.index('function premier(c,x,y,t,o){');h,b=s[:i],s[i:]
    for a in ('chaine(c,dos,','chaine(c,dev,','chaine(c,[[Hp[0]'):
        assert b.count(a)==1,(b.count(a),a);b=b.replace(a,'filB(c,'+a[9:])
    j=h.rindex('/* ---------- le corps');return h[:j]+"Object.assign(K6.R,{fer7:['#0c0d1f','#1c1f3b','#343956','#565c78','#868ba0','#bfc2cb','#efeee9']});\n"+FIL+h[j:]+b
def dos(s):  # o.ec : le dos plie, du bassin (0) aux épaules ; la tête, les bras et le manteau suivent
    s=un(s,"const V=(X,Y)=>[bx+X*ca-Y*sa,by+X*sa+Y*ca],repB=f=>{c.save();c.translate(bx,by);c.rotate(A);f();c.restore()};","const ec=o.ec||0,V=(X,Y)=>{if(!ec||Y>=0)return[bx+X*ca-Y*sa,by+X*sa+Y*ca];const h=-Y,q=A+ec*US.G(h)/h,z=A+ec*US.g(h);return[bx+h*Math.sin(q)+X*Math.cos(z),by-h*Math.cos(q)+X*Math.sin(z)]},repB=(f,Y)=>{const h=-(Y||0),p=V(0,-h);c.save();c.translate(p[0],p[1]);c.rotate(A+ec*US.g(h));c.translate((o.tw||0)*.28*US.g(h),h);f();c.restore()};")
    # les tassettes pendent à la ceinture : chacune se lève avec sa cuisse
    s=un(s,"/* tassettes */piece(c,'M8 0","/* tassettes */const TS=(h,k,X,Y,g)=>{const r=Math.max(-.25,Math.min(.95,(Math.atan2(h[0]-k[0],k[1]-h[1])-A)*.55));c.save();c.translate(X,Y);c.rotate(r);c.translate(-X,-Y);g();c.restore()};TS(hp,kp,19,-2,()=>{piece(c,'M8 0")
    s=un(s,"[31,22]],1.500,.5,'or7');piece(c,'M-24 0","[31,22]],1.500,.5,'or7')});TS(hl,kl,-18,1,()=>{piece(c,'M-24 0")
    s=un(s,"[-15,22]],1.500,.6,'or7');","[-15,22]],1.500,.6,'or7')});")
    s=un(s,"pose(c,Q.buste);\n","if(!ec)pose(c,Q.buste);});if(ec){for(let j=0;j<37;j++){const Y=4-1.28*j;repB(()=>{c.beginPath();c.rect(-60,j<36?Y-2.6:-140,120,j?j<36?4:Y+140.8:40);c.clip();pose(c,Q.buste)},Math.min(0,Y-.9))}}repB(()=>{\n")
    s=un(s,"pose(c,Q.cein);\n","c.rotate(ec*.24);pose(c,Q.cein)});US.tabard(c,V,ec,o.tw||0,plis,galon);repB(()=>{\n")
    s=un(s,"{r:o.cr||'ivoire',w:2.200})});","{r:o.cr||'ivoire',w:2.200})},-64);")
    s=un(s,"c.fillRect(X-1.400,Y-1.600,1.100,1.100)}});","c.fillRect(X-1.400,Y-1.600,1.100,1.100)}},-56);")
    s=un(s,"-A*.75-.06*lv","-(A+ec)*.75-.06*lv")
    s=un(s,"pose(c,Q.el,Sl[0]-1,Sl[1]-2+hs,A-.22,.86)","pose(c,Q.el,Sl[0]-1,Sl[1]-2+hs,A+ec*.8-.22,.86)")
    return un(s,"pose(c,Q.ep,...V(27,-61+hs),A+.14,1.060)","pose(c,Q.ep,...V(27,-61+hs),A+ec*.9+.14,1.060)")
def grand(s):  # son entrée : o.B bassin donné, jambes articulées à la cheville et au genou (o.jb), o.cape et o.dos peints par manteau.js
    s=un(s,"const Bs=m2(DB.b,AS.b,S),bx=Bs[0]","const Bs=o.B||m2(DB.b,AS.b,S),bx=Bs[0]")
    s=un(s,"kl=gen(fl,3-2*S,PL_[2]),kp=gen(fp,2-2*S,PP_[2]);","PL2=appui(cale_(hl,PL_,o.gl),o.gl),PP2=appui(cale_(hp,PP_,o.gp),o.gp),kl=o.jb?genou(hl,chev(PL2)):gen(fl,3-2*S,PL_[2]),kp=o.jb?genou(hp,chev(PP2)):gen(fp,2-2*S,PP_[2]);const jambe=(f,F,K)=>{if(!o.jb)return pose(c,f?Q.bl:Q.bp,F[0],F[1],F[2],1.18);F=f?PL2:PP2;const h=chev(F),a=Math.atan2(K[0]-h[0],h[1]-K[1]),n=Math.round((F[3]||0)*12),Z=f?Q.pdl:Q.pdp;pose(c,Z[n]||(Z[n]=piedB(f,n/12)),F[0],F[1],F[2],1.18);pose(c,f?Q.tbl:Q.tbp,h[0],h[1],a,1.18)};")
    s=un(s,"  /* l'intérieur, bleu de l'ordre, derrière les jambes */plis(","  if(o.cape){c.save();c.scale(1/E1,1/E1);c.translate(-x,-y);o.cape(c);c.restore()}else{\n  /* l'intérieur, bleu de l'ordre, derrière les jambes */plis(")
    s=un(s,"M-6 -25Q2 -25 4 -18Q0 -12 -6 -12Q-4 -18 -6 -25Z","M-8 -26Q2 -28 8 -20Q7 -13 1 -7Q2 -19 -8 -26Z");s=un(s,"T('peau7',.14,.6)","T('peau7',.3,.5)")  # la joue creuse : une ombre qui suit la pommette, plus une tache
    s=un(s,"[lp(m+16,kp[0]-2,S)+q(.9,.35),bas+3]]];","[lp(m+16,kp[0]-2,S)+q(.9,.35),bas+3]]];if(o.jb&&S>0){/* assis : le pan passe sur les cuisses, plie aux genoux et pend */const G=[[V(-17,2),[(hl[0]+kl[0])/2,Math.min(hl[1],kl[1])-13],[kl[0]-7,kl[1]-13],[kl[0]-5,kl[1]+30]],[V(12,3),[(hp[0]+kp[0])/2+2,Math.min(hp[1],kp[1])-9],[kp[0]-1,kp[1]-9],[kp[0]+5,kp[1]+33]]];for(const e of [0,1])for(let j=1;j<4;j++)L[e][j]=[lp(L[e][j][0],G[e][j][0],S),lp(L[e][j][1],G[e][j][1],S)]}/* le pan est une vraie étoffe, assis comme debout : posé sur les cuisses, il glisse des genoux et retombe (manteau.js) */if(o.pan){L[0]=o.pan[0];L[1]=o.pan[1]}")
    s=un(s,"  /* bras lointain : derrière le buste */","  }/* bras lointain : derrière le buste */")
    s=un(s,"pose(c,Q.bl,fl[0],fl[1],PL_[2],1.180);","jambe(1,PL_,kl);")
    s=un(s,"pose(c,Q.bp,fp[0],fp[1],PP_[2],1.180);","@J@");s=un(s,"@J@cuisse(c,hp,[kp[0],kp[1]-1],.44);","cuisse(c,hp,[kp[0],kp[1]-1],.44);jambe(0,PP_,kp);")  # la genouillère coiffe la cuisse
    # la cape arrachée ne cache plus ce pan : il s'arrête au genou et pend droit
    s=un(s,"[lp(hp[0],kp[0],.7)+4,lp(by,kp[1],.6)],[kp[0]+7+q(.5,.3),lp(-44,-30,S)]]","[lp(hp[0],kp[0],.7)+4,lp(by,kp[1],.6)],o.court?[lp(bx+12,kp[0]+8,.45)+q(.5,.3),by+44]:[kp[0]+7+q(.5,.3),lp(-44,-30,S)]]")
    s=un(s,"[kp[0]+20,lp(by,kp[1],.8)],[kp[0]+26+8*w2+q(1,.5),lp(-40,-26,S)]]","o.court?[bx+33,by+32]:[kp[0]+20,lp(by,kp[1],.8)],o.court?[bx+33+q(1,.5),by+47]:[kp[0]+26+8*w2+q(1,.5),lp(-40,-26,S)]]")
    s=un(s,"if(!o.sansC)chaine(c,dos,","if(o.dos){c.save();c.scale(1/E1,1/E1);c.translate(-x,-y);{const a=AN_();o.dos(c,[x+a[0]*E1,y+a[1]*E1])}c.restore()}else if(!o.sansC)chaine(c,dos,")
    s=un(s,"  const dos=[pt,","  /* où sa chaîne tient : un anneau rivé au dos de l'épaulière */const AN_=()=>V(35+tw,-70+hs+rl);const dos=[pt,")
    s=un(s,"if(!o.sansC&&tir>.03)","if(!o.sansC&&!o.dos&&tir>.03)")
    s=un(s,"function os(c,A,Z,","""/* la botte en deux : le pied, la jambière ; la cheville plie */
const chev=F=>[F[0]+14*Math.sin(F[2]),F[1]-14*Math.cos(F[2])];
const genou=(h,a)=>{const x=a[0]-h[0],y=a[1]-h[1],d=Math.min(97.5,Math.hypot(x,y)),u=(52*52-46*46+d*d)/(2*d),k=Math.sqrt(Math.max(0,52*52-u*u)),l=Math.hypot(x,y)||1;return[h[0]+x/l*u-y/l*k,h[1]+y/l*u+x/l*k]};
/* le pied se lit : talon, cambrure, semelle, bout qui plie. f : loin ; q : de combien les orteils restent à plat quand le talon monte */
const BALL=-13,piedB=(f,q)=>cale(76,76,40,40,c=>{const v=f?.24:.42;c.save();c.translate(BALL,0);c.rotate(q);piece(c,'M3 -10Q-7 -10 -12 -6Q-15 -3 -14 0L3 0Z',v+.04,{r:'acier7',w:2.2,n:4});poly(c,[[-14,-.4],[3,-.4],[3,2.4],[-13,2.4]],T('acier7',.02));ligne(c,[[-12,-5.4],[-7,-8.6],[0,-9.2]],T('acier7',v+.4,.7),1);c.restore();
 piece(c,'M-8 -17Q0 -21 9 -17L11 -6Q12 -2 11 0L-14 0Q-17 -5 -14 -9.5Q-9 -11 -8 -17Z',v,{r:'acier7',w:2.6,n:4});poly(c,[[-14,-.4],[1,-.4],[2,1],[11.4,1],[11.4,3.4],[3,3.4],[1,2.4],[-14,2.4]],T('acier7',.02));ligne(c,[[10.6,-6],[11.4,-1]],T('acier7',v+.34,.8),1.1);for(const [x,y] of [[-9,-13.4],[-12,-9.4]])ligne(c,[[x,y],[x+6,y+3],[x+7,y+9]],T('acier7',.05,.8),1.2)},2.8);
/* où poser le pied : talon levé, il s'appuie sur ses orteils à plat ; g, la hauteur du sol sous lui. En l'air, la pointe pend */
const appui=(F,g)=>{const th=F[2]||0;if(g==null||th>=0)return[F[0],F[1],th,0];const C=Math.cos(th),S=Math.sin(th),l=28.3,b=15.34,T_=[F[0]-l*C,F[1]-l*S],k=1-Math.max(0,Math.min(1,(g-T_[1]-1)/7));return[F[0]+k*((l-b)*(1-C)-0),F[1]+k*(g-T_[1]-(l-b)*S),th,-th*k]};
/* la cheville ne plie pas plus qu'une vraie : le tibia se couche, le talon se lève */
const cale_=(h,F,g)=>{if(g==null||(F[2]||0)>0||g-F[1]+28.3*Math.sin(F[2]||0)>6)return F;const at=th=>{const T_=[F[0]-28.3*Math.cos(F[2]||0),F[1]-28.3*Math.sin(F[2]||0)];return[T_[0]+28.3*Math.cos(th),T_[1]+28.3*Math.sin(th),th]};let th=Math.max(-.98,F[2]||0);for(let i=0;i<14;i++){const A=chev(appui(at(th),g)),K=genou(h,A),l=Math.atan2(A[0]-K[0],A[1]-K[1]),v=Math.min(F[2]||0,-Math.max(0,l-.72));th+=(Math.max(-.98,v)-th)*.45}return at(th)};
const tibia=f=>cale(50,70,25,54,c=>{const v=f?.24:.42;c.fillStyle=T('acier7',v-.16);c.beginPath();c.arc(0,0,6.6,0,6.3);c.fill();piece(c,'M-9 -33Q0 -37 10 -33Q14.500 -20 7.600 -1Q0 4 -7.600 -1Q-10 -17 -9 -33Z',v,{r:'acier7',w:2.6,n:5});ligne(c,[[-3.6,-24],[-4,-12],[-3,-2]],T('acier7',v+.4,.6),1.3);piece(c,'M-11 -38Q0 -45 12 -38Q12 -28 1 -24Q-10 -28 -11 -38Z',v+.12,{r:'acier7',w:2});galon(c,[[-9.500,-21],[0,-18.500],[11.500,-21]],1.5,f?.3:.5,'or7');galon(c,[[-7.800,-3],[0,-.5],[8,-3]],1.300,f?.24:.4,'or7')},2.8);
function os(c,A,Z,""")
    s=chaines(dos(s))
    # o.arme : ce qu'il tient à la place de la lanterne (armes.js) ; peinte derrière lui, la main par-dessus ; la lanterne passe à l'anneau de sa ceinture
    s=un(s,"El=o.mn?[Hl[0]+19,Hl[1]+30]:coude(","AM=o.arme?o.arme.bras([Sl[0],Sl[1]+hs]):null,El=AM?AM.El:o.mn?[Hl[0]+19,Hl[1]+30]:coude(")
    s=un(s,"  cuisse(c,hl,[kl[0],kl[1]-1],.26,1);","  const DV=AM&&o.arme.dm>.5;/* à deux mains, la hampe passe devant lui */if(AM&&!DV)o.arme.peint(c);cuisse(c,hl,[kl[0],kl[1]-1],.26,1);")
    s=un(s,"if(!o.sansL)lanterne(c,Hl[0]","if(!o.sansL&&!AM)lanterne(c,Hl[0]")
    s=un(s,"else{poing(c,Hl[0]-Math.cos(al2)*3","else if(AM){if(DV)o.arme.peint(c);o.arme.main(c,AM)}else{poing(c,Hl[0]-Math.cos(al2)*3")
    # ce bras est de l'autre côté de lui : le coude et l'avant-bras passent derrière son flanc, seule la main revient devant
    s=un(s,"pose(c,Q.el,Sl[0]-1,","if(AM)canon(c,El,m2(El,AM.W,.97),.3,1);pose(c,Q.el,Sl[0]-1,")
    s=un(s,"  /* tête */const N=","  if(AM){const z=V(26,13-34*(1-Math.max(0,Math.min(1,(-by-68)/18))));lanterne(c,z[0],z[1],.86,.25+.75*lt,'VII',{t,a:o.arme.bal,r:84})}/* tête */const N=")
    # o.tw : les épaules tournent à contretemps des hanches ; o.rl : elles basculent ; o.fil : une seule chaîne, de sa main au collier, peinte par la scène
    s=un(s,"const Sl=V(-20,-56),","const tw=o.tw||0,rl=o.rl||0,Sl=V(-20-tw,-56-rl),")
    s=un(s,"const Sp=V(24,-56+hs)","const Sp=V(24+tw,-56+hs+rl)")
    s=un(s,"pose(c,Q.ep,...V(27,-61+hs)","pose(c,Q.ep,...V(27+tw,-61+hs+rl)")
    s=un(s,"pt=V(29,-74+hs)","pt=V(29+tw,-74+hs+rl)")
    # il tient la hallebarde à deux mains : la chaîne pend alors sur sa poitrine
    s=un(s,"Ep=o.mn?[Sp[0]+9,Sp[1]+31]:coude(Sp,Hp,32,31,-1)","B2=o.arme&&o.arme.dm>.01?o.arme.bras2(Sp,Hp):null,Ep=B2?B2.El:o.mn?[Sp[0]+9,Sp[1]+31]:coude(Sp,Hp,32,31,-1)")
    s=un(s,"else{poing(c,Hp[0]-Math.cos(ap)*8","else if(B2){if(o.us>0)US.bras(c,Ep,B2.W,t);else canon(c,Ep,m2(Ep,B2.W,.97),.52);o.arme.main2(c,B2)}else{poing(c,Hp[0]-Math.cos(ap)*8")
    a=s.index("if(!o.sansC){filB(c,dev,")
    s=s[:a]+"if(o.fil){/* elle monte de son poing jusqu'à l'anneau de l'épaulière, d'où l'autre bout descend dans son dos : par-dessus l'épaule quand la main est devant, droit quand elle est derrière */const fd=B2?Math.min(1,o.arme.dm*1.3):0,Fr=[Ep[0],Ep[1]-4],Fh=[lp(Hp[0],Fr[0],fd),lp(Hp[1],Fr[1],fd)],kf=Math.max(0,Math.min(1,(V(20,-40)[0]-Fh[0])/20)),e3=AN_(),sm_=kf*kf*(3-2*kf),h1=V(20+tw,-83+hs+rl),h0=V(9+tw,-70+hs+rl),dr=k=>[Fh[0]+(e3[0]-Fh[0])*k+3*Math.sin(Math.PI*k),Fh[1]+(e3[1]-Fh[1])*k],d1=dr(.5),d2=dr(.8),D=[[Fh[0]+1,Fh[1]+4],m2(dr(.2),[Fh[0]+2,Fh[1]-14],sm_),m2(d1,h0,sm_),m2(d2,h1,sm_),e3],P=[[Fh[0]+1,Fh[1]+6]];for(let i=0;i<D.length-1;i++){const g=k=>D[Math.max(0,Math.min(D.length-1,k))],a=g(i-1),b=g(i),q=g(i+1),z=g(i+2);for(let j=0;j<4;j++){const u=j/4,f=d=>.5*(2*b[d]+(q[d]-a[d])*u+(2*a[d]-5*b[d]+4*q[d]-z[d])*u*u+(3*b[d]-a[d]-3*q[d]+z[d])*u*u*u);P.push([f(0),f(1)])}}P.push(e3);/* son ombre sur la tôle */c.save();c.lineCap=c.lineJoin='round';for(const [l,al] of [[7.5,.16],[4.5,.24]]){c.strokeStyle=`rgba(7,8,26,${al})`;c.lineWidth=l;c.beginPath();P.slice(9).forEach((p,i)=>i?c.lineTo(p[0]+1.2,p[1]+2.6):c.moveTo(p[0]+1.2,p[1]+2.6));c.stroke()}c.restore();/* la pièce commune, au ton de l'armure : les maillons du dos passent dessous, ceux de la main dessus, tous deux pris dans l'anneau */const anneau=()=>{c.save();c.translate(x+e3[0]*E1,y+e3[1]*E1);c.scale(E1,E1);c.rotate(A+ec*.9+.3);LB.chaine.de(T('acier7',.3),T('acier7',.88)).attache(c,0,1.2,5.2,.5);c.restore()};c.save();c.scale(1/E1,1/E1);c.translate(-x,-y);o.fil(c,P.map(p=>[x+p[0]*E1,y+p[1]*E1]),anneau);c.restore()}else "+s[a:]
    return un(s,"Q.bp=botte(0);Q.bl=botte(1)}","Q.bp=botte(0);Q.bl=botte(1);Q.pdp={};Q.pdl={};Q.tbp=tibia(0);Q.tbl=tibia(1)}")
def blanc(s):  # o.P : sa pose, donnée par la scène (champs de GE), l1 et l2 : ses pieds levés ; o.nu : ni épée ni lanterne, le poing
    s=un(s,"y1=lp(14,-150,sm(et))","y1=lp(150,-150,sm(et))")  # il s'éteint depuis l'ourlet : ses pieds ne disparaissent plus d'un coup
    s=un(s,"const P={...GE(g)},sa=lev_(g),","const P={...GE(g),...(o.P||{})},L1=o.P?P.l1||0:lev_(g),L2=o.P?P.l2||0:lev_(g)*.6,")
    s=un(s,"pl:[P.pl,lev_(g)-lq,0],pp:[P.pp,sa*.6-lr,0],sansC","pl:[P.pl,L1-lq,P.r1||0],pp:[P.pp,L2-lr,P.r2||0],sansQ:o.sansQ,sansC")
    s=un(s,"[[P.pl,lq-lev_(g)],[P.pp,lr-sa*.6]]","[[P.pl,lq-L1],[P.pp,lr-L2]]")
    s=un(s,"sansL:o.vers||lame>0?1:0","sansL:o.vers||o.nu||lame>0?1:0,cape:o.sansCape?()=>{}:null")  # o.sansCape : sa cape est partie, la scène la dessine
    # la hallebarde remplace l'épée : la même que la sienne, tenue par les mêmes mains (armes.js)
    i=s.index("/* l'épée du Premier : sa lanterne");s=s[:i]+s[s.index("/* o.al : sa présence",i):]
    s=un(s,"if(lame>0)epee(q,h2,P.la+.02*S(t*.9),lame);A=PR.premier(q,0,0,t,{s:1,h,h2,","if(lame>0){HB=US.ARM.esprit(P,h,h2,t);h=HB.h}A=PR.premier(q,0,0,t,{s:1,h,h2,arme:HB&&HB.arme,tw:P.tw||0,")
    # son bassin mène aussi, le buste suit par la taille (MA.taille)
    s=un(s,"{s:1,h,h2,arme:HB&&HB.arme,tw:P.tw||0,a,ra,","{s:1,h,h2,arme:HB&&HB.arme,tw:P.tw||0,a:TL[0],ec:TL[1],ra,")
    s=un(s,"const d=fin(c,s,B,8e5);let A;","const d=fin(c,s,B,8e5);const TL=US.taille(a,a+(P.av==null?0:P.av-P.a));let A,HB=null;")
    s=un(s,"[A.att[0][0]+C(P.la)*20,A.att[0][1]+S(P.la)*20]","[A.att[0][0]+C(P.la)*(66+HB.gl),A.att[0][1]+S(P.la)*(66+HB.gl)]")
    # o.arme 0 à 1 : l'encre prend toute l'arme, fer compris (vrai coup) ; o.image : une image de lui, qui ne pèse pas sur la dalle (feinte)
    s=un(s,"sm(w(nn,.38,.54)),15,41);","Math.max(sm(w(nn,.38,.54)),cl((o.arme||0)*2)),15,41);")
    s=un(s,"sm(w(nn,.78,.98)),15,47)","Math.max(sm(w(nn,.78,.98)),sm(cl((o.arme||0)*2-1))),o.arme?34:15,47)")
    s=un(s,"coule([L_(LL*.5),L_(LL+34)]","coule([L_(LL*.5),L_(LL+(o.arme?74:34))]")
    s=un(s,"if(vis>.05)for(const [p,l]","if(vis>.05&&!o.image)for(const [p,l]")
    return un(s,"return{esprit,homme,E1,IMP}","return{esprit,homme,E1,IMP,R0,LL}")
ACC=r'''const EC_=()=>DC/(DC-EC[1]);function accoudoir(c){const q=(a,b,h)=>tp(a,b,h),L=[q(-30,56,28),q(-30,56,126),q(-32,59,126),q(-32,59,134),q(-32,41,134),q(36,41,134),q(36,59,126),q(30,56,126),q(30,44,126),q(30,44,28),q(30,56,28)],b=q(33,50,139);c.save();c.beginPath();/* face, bout avant, tablette */for(const P of [[q(-30,56,28),q(-30,56,126),q(30,56,126),q(30,56,28)],[q(30,56,28),q(30,56,126),q(30,44,126),q(30,44,28)],[q(-32,59,126),q(-32,59,134),q(-32,41,134),q(36,41,134),q(36,41,126),q(36,59,126)]]){let s=0;P.forEach((p,i)=>{const n=P[(i+1)%P.length];s+=p[0]*n[1]-n[0]*p[1]});if(s<0)P.reverse();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()}c.moveTo(b[0]+8.4*b[2],b[1]);c.arc(b[0],b[1],8.4*b[2],0,TAU);c.clip();if(SL.C)c.drawImage(SL.C,-AI+glisse(EC_()),-140,1300,680);else met(c,Q.bati);c.restore()}'''
PLANS=r"""/* le mur plein entre deux baies : la colonne y est adossée. Sans lui on voyait le ciel entre le poteau et l'arche */
function piles(c){for(const i of COLS){if(Math.sin(AC(i))>.05||i===COLS[0])continue;const P0=PB(i-1),P1=PB(i);if(!(P0>0)||!(P1>0))continue;const a0=AC(i)-P0*(.5-geo(i-1).DW),a1=AC(i)+P1*(.5-geo(i).DW),q=rn(i*13+91),p=(u,h)=>pa(lp(a0,a1,u),R0,h),z=p(.5,100);if(z[0]<-260||z[0]>1280)continue;
  poly(c,[p(0,0),p(1,0),p(1,HS+4),p(0,HS+4)],M(.05));for(let r=0;r<11;r++){const h0=r*27.6,h1=h0+26.4,m=r%2?.4:.62;for(const [u,v] of [[0,m-.02],[m,1]]){const L=[p(u,h0),p(v,h0),p(v,h1),p(u,h1)];poly(c,L,M(.17+.07*q()+.05*r/11));brise(c,[L[3],L[2]],M(.46,.6),1)}}
  /* l'arête que la lune accroche */for(const u of [0,1])brise(c,[p(u,0),p(u,HS)],M(u===(Math.cos(AC(i))<0?1:0)?.92:.34,.85),1.5*z[2]);
  /* l'ombre de la colonne sur la pierre */const b=pj(VX+Math.cos(AC(i))*(R0-22),0,Math.sin(AC(i))*(R0-22)),r=25*b[2];c.save();c.beginPath();[p(0,0),p(1,0),p(1,HS),p(0,HS)].forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.clip();c.fillStyle='rgba(5,6,24,.34)';c.fillRect(b[0]-r*1.32,b[1]-320*b[2],r*2.64,320*b[2]);c.restore()}}
/* la distance du mur derrière chaque x de l'image, puis les bandes : le mur et ses poteaux par colonnes, le sol par rangées ; ils se rejoignent au pied des poteaux */
let MURS=null;const mur=x=>{if(!MURS){MURS=[];for(let i=0;i<=720;i++){const p=pa(-Math.PI+Math.PI*i/720,R0-22,0);MURS.push([p[0],p[2]])}}let i=1;while(i<720&&MURS[i][0]<x)i++;const a=MURS[i-1],b=MURS[i];return lp(a[1],b[1],cl((x-a[0])/((b[0]-a[0])||1)))};let COLX=null;
function plans(c){if(!VOY){c.drawImage(SL.C,-AI,-140,1300,680);return}const C=SL.C,k=C.width/1300,n=100,b=1300/n;if(!COLX){const v=VOY;VOY=0;COLX=[];for(let i=0;i<=n;i++)COLX.push(mur(-AI+i*b));VOY=v}
  for(let i=0;i<n;i++){const x0=-AI+i*b,a=x0+glisse(COLX[i]),e=x0+b+glisse(COLX[i+1]);c.drawImage(C,i*b*k,0,b*k,592*k,a,-140,e-a+.6,592)}
  for(let y=402;y<540;y+=2){const s=(y+1-HY)/132,o=glisse(s);let u=0,v=n;while(u<n&&COLX[u]>s)u++;while(v>u&&COLX[v]>s)v--;if(y>=450){u=0;v=n}if(v>u)c.drawImage(C,u*b*k,(y+140)*k,(v-u)*b*k,2*k,-AI+u*b+o,y,(v-u)*b,2.5)}}"""
def salle(s):  # le décor fixe est peint une fois, en deux calques (SL.cuire) : le ciel, puis le sol et le bâti. La place du combat est décalée
    # quand la caméra voyage (SL.voyage), chaque point glisse selon sa distance : la lune à peine, les poteaux du fond un peu, le sol rangée par rangée, le sceau reste le repère
    s=un(s,"const pj=(X,h,Z)=>{const s=DC/(DC-Z);return[VX+(X-VX)*s,","let VOY=0;const SCEAU=.932,glisse=s=>VOY*(1-s/SCEAU);\nconst pj=(X,h,Z)=>{const s=DC/(DC-Z);return[VX+(X-VX)*s+glisse(s),")
    s=un(s,"return[px+Math.cos(a)*rx*k,py+Math.sin(a)*ry*k+(d||0)]}","const y=py+Math.sin(a)*ry*k;return[px+Math.cos(a)*rx*k+glisse((y-HY)/132),y+(d||0)]}")
    s=un(s,"fond(c,t,s,o){c.fillStyle='#0a0e28';c.fillRect(-AI,-140,1300,680);c.save();","fond(c,t,s,o){if(SL.C&&!SL.cuit){c.save();c.beginPath();c.rect(-AI,-140,1300,680);c.clip();c.drawImage(SL.C0,-AI+glisse(0),-140,1300,680);c.save();c.translate(glisse(0),0);VIF.ciel(c,t,{v:SL.vent?SL.vent[0]:0,rep:cl((Math.abs(o&&o.ba||0)-.03)/.09)});lune(c,t,s);c.restore();plans(c);VIF.salle(c,t,glisse);voiles(c,t);if(FERME)filets(c,t,.4*Math.sin(Math.PI*cl((tour(t)-.2)/.8)),o&&o.coup);c.restore();return}if(SL.cuit!==2){c.fillStyle='#0a0e28';c.fillRect(-AI,-140,1300,680)}c.save();")
    s=un(s,"/* parallaxe : le lointain suit un peu la caméra */c.save();","if(SL.cuit!==2){c.save();")
    s=un(s,"S7.fond(c,t,o);lune(c,t,s);c.restore();met(c,Q.sol);const r0","S7.met(c,S7.F.ciel);c.restore()}if(SL.cuit===1){c.restore();return}met(c,Q.sol);const r0")
    s=un(s,"met(c,Q.bati);voiles(c,t);","met(c,Q.bati);if(!SL.cuit)voiles(c,t);")
    s=un(s,"if(FERME)filets(c,t,(o.sc","if(SL.cuit);else if(FERME)filets(c,t,(o.sc")
    s=un(s,"decor(c,t,o){o=o||{};","""voyage(v){VOY=v},glisse,cuire(k){const f=q=>{const e=document.createElement('canvas');e.width=Math.round(1300*k);e.height=Math.round(680*k);const g=e.getContext('2d');g.setTransform(k,0,0,k,170*k,140*k);SL.cuit=q;SL.fond(g,3.1,{t:3.1},{sc:.5});return e};VOY=0;SL.C=null;VIF.init();const a=f(1),b=f(2);SL.cuit=0;SL.C0=a;SL.C=b},
decor(c,t,o){o=o||{};""")
    s=un(s,"c.globalAlpha=(.82+.18*Math.sin(t*.45+q[5]))","c.globalAlpha=(.82+.18*Math.sin(t*.45+q[5]))*(1-.4*VIF.voile(t))")
    s=un(s,"breche(c);estrade(c);","breche(c);piles(c);estrade(c);")
    s=un(s,"function baie(c,i){",PLANS+"\nfunction baie(c,i){")
    s=un(s,"c.translate(-(SL.cx-480)*.3,0);met(c,Q.cadre)","const z=SL.zoom||1,q=1+(z-1)*1.7;c.translate(SL.cx,270);c.scale(q,q);c.translate(-SL.cx-(SL.cx-480)*.3,-270);met(c,Q.cadre)")
    a=s.index("function traine(");b=s.index("for(let i=0;i<n;i++){const a=pt(i/n)",a);e=s.index("/* le blanc y court",b)
    s=s[:b]+"{const L=[];for(let i=0;i<=48;i++){const p=pt(i/48);L.push([p[0],p[1],Math.min(1.05,p[2]*1.05)])}PR.filP(c,L,8.6)}\n    "+s[e:]
    # l'accoudoir proche et les pointes du bord lointain repassent devant lui ; la salle elle-même ne change pas
    s=un(s,"function baie(c,i){",ACC+"\nfunction baie(c,i){")
    s=un(s,"function filets(c,t,lum,coup){","function filets(c,t,lum,coup,loin){");s=un(s,"for(let i=0;i<13;i++){const a=i*TAU/13+.3,","for(let i=0;i<13;i++){const a=i*TAU/13+.3;if(loin&&Math.sin(a)>-.1)continue;const ")
    s=un(s,"return{BC,pj,","return{accoudoir,pointes(c,t){if(FERME)filets(c,t,.4*Math.sin(Math.PI*cl((tour(t)-.2)/.8)),0,1)},EC,BC,pj,");return un(s,"W1=[VX-412.300,-90.500]","W1=[VX-412.300+%g,-90.500]"%PLACE)
def marche(s):  # « il se lève », validé : ses pas du trône à sa place, repris de src-c7-premier/scene-premier.js
    i=s.index("const DEP=5.200");j=s.index("const D_=21;");return "const ez=K6.ez,lp=K6.lp,cl=K6.cl;\n"+s[i:j]
