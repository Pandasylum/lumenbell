"""Les bras et les mains du Premier dans tout son combat (Kevin, 27 déc. 2026, « ça me semble bien ») : le squelette de src-c7-premier/bras7.js remplace les anciens bras sur la planche assemblée.
Main proche : toujours son dos ; main du fond : toujours sa paume. La place des mains au moment des coups, les temps et les portées ne changent pas."""
import pathlib
BRAS7=(pathlib.Path(__file__).resolve().parent.parent/'src-c7-premier/bras7.js').read_text(encoding='utf-8')
def un(s,x,y):
    assert s.count(x)==1,(s.count(x),x[:90]);return s.replace(x,y)
# son dessin (premier.js)
def corps(s):
    i=s.index("const PR=(()=>");s=s[:i]+BRAS7+s[i:]
    s=un(s,"os(c,Sl,El,9.500,10,9.500,'acier7',.26);if(AM)canon(c,El,m2(El,AM.W,.97),.3,1);pose(c,Q.el,Sl[0]-1,Sl[1]-2+hs,A+ec*.8-.22,.86);",
    "const Sq=[Sl[0],Sl[1]+hs];BR7.haut(c,Sq,El,BR7.LO,.3);if(AM){BR7.canon(c,El,AM.W,BR7.LO,.36);BR7.cubitiere(c,Sq,El,AM.W,BR7.LO,.36)}pose(c,Q.el,Sl[0]-1,Sl[1]-2+hs,A+ec*.8-.22+BR7.suit(Sq,El,1.9),.9);")
    s=un(s,"os(c,Sp,Ep,10.500,11,9,'nuit',.46);pose(c,Q.ep,...V(27+tw,-61+hs+rl),A+ec*.9+.14,1.060);","BR7.haut(c,Sp,Ep,BR7.PR,.46);pose(c,Q.ep,...V(27+tw,-61+hs+rl),A+ec*.9+.14+BR7.suit(Sp,Ep,1.75),1.100);")
    s=un(s,"else canon(c,Ep,m2(Ep,B2.W,.97),.52);o.arme.main2(c,B2)","else{BR7.canon(c,Ep,B2.W,BR7.PR,.5);BR7.cubitiere(c,Sp,Ep,B2.W,BR7.PR,.5)}o.arme.main2(c,B2)")
    s=un(s,"Ep=B2?B2.El:o.mn?[Sp[0]+9,Sp[1]+31]:coude(Sp,Hp,32,31,-1)","Fp=!B2&&!o.mn?BR7.libre(Sp,Hp,BR7.PR):null,Ep=B2?B2.El:Fp?Fp.El:[Sp[0]+9,Sp[1]+31]")
    i=s.index("else{poing(c,Hp[0]-Math.cos(ap)*8");z=s.index("canon(c,Ep,Hc,.52)}",i)+len("canon(c,Ep,Hc,.52)}")
    s=s[:i]+"else{const us=o.us>0;if(us)BR7.nu(c,Sp,Ep,Fp.W,BR7.PR,.5,t);else{BR7.canon(c,Ep,Fp.W,BR7.PR,.5);BR7.cubitiere(c,Sp,Ep,Fp.W,BR7.PR,.5)}c.save();c.translate(Hp[0],Hp[1]);c.rotate(Fp.a);BR7.poing(c,BR7.PR*.86,true,.68,0,()=>{},Fp.a,us);c.restore();if(!us)BR7.manchette(c,Ep,Fp.W,BR7.PR,.5)}"+s[z:]
    s=un(s,"if(o.us>0)US.bras(c,Ep,B2.W,t);else{BR7.canon","if(o.us>0){BR7.nu(c,Sp,Ep,B2.W,BR7.PR,.5,t);B2.nu=1}else{BR7.canon")
    # la main du fond, sans arme : le même poing, sa paume
    s=un(s,"coude([Sl[0],Sl[1]+hs],Hl,33,33,-1),al2=","(FL=o.ouverte?null:BR7.libre([Sl[0],Sl[1]+hs],Hl,BR7.LO))?FL.El:coude([Sl[0],Sl[1]+hs],Hl,33,33,-1),al2=")
    s=un(s,"AM=o.arme?o.arme.bras([Sl[0],Sl[1]+hs]):null,","AM=o.arme?o.arme.bras([Sl[0],Sl[1]+hs]):null,FL_=0,")
    s=un(s,"FL_=0,El=AM?","El=AM?");s=un(s,"/* bras lointain : derrière le buste */const tw=o.tw","/* bras lointain : derrière le buste */let FL=null;const tw=o.tw")
    s=un(s,"else{poing(c,Hl[0]-Math.cos(al2)*3,Hl[1]-Math.sin(al2)*3,al2,-1,{v:.64,k:.68,m:'peau7'});canon(c,El,m2(El,Hl,.93),.36,1)}","else{BR7.canon(c,El,FL.W,BR7.LO,.36);BR7.cubitiere(c,Sq,El,FL.W,BR7.LO,.36);c.save();c.translate(Hl[0],Hl[1]);c.rotate(FL.a);BR7.poing(c,BR7.LO*.84,false,.6,0,()=>{},FL.a);c.restore();BR7.manchette(c,El,FL.W,BR7.LO,.36)}")
    return s
# ses gestes en combat (armes.js, rages.js, entree.js…) ; tools/c7_premier.py les reprend tels quels pour la phase II
def gestes(s):
    # la main libre ne se tient pas contre l'épaule : armée derrière, le bras s'étend vers le bas ; ramenée devant, elle passe devant le buste
    i=s.index("function corps(F,t){if(F.lu)");z=s.index("return{p,A,Z,X,bx,a,vo,",i);s=s[:i]+s[i:z].replace("const p=F.P(t)","let p=F.P(t)")+"p=BR7.place(p,bx,a);"+s[z:]
    i=s.index("function corpsE(G,t){const p=G.P(t)");s=s[:i]+"function corpsE(G,t){const p=BR7.place(G.P(t),G.P(t).bx,G.P(t).a)"+s[i+len("function corpsE(G,t){const p=G.P(t)"):]
    s=un(s,"const GR=7.7*U;let dosL=null;\nfunction peint","const GR=7.7*U;let dosL=null;\n/* où est sa main libre */const libre=p=>{const q=p.q,h=[p.bx+q.hx-(p.S>.5?0:3),q.hy];if(p.S>.5)return h;const r=BR7.place({hx:h[0],hy:h[1],by:p.by+112,tw:q.tw,rl:q.rl,dm:q.dm,ec:q.ec},p.bx,p.a+.03);return[r.hx,r.hy]};\nfunction peint")
    s=un(s,"h:[p.bx+q.hx-(p.S>.5?0:3),q.hy],h2:AE","h:libre(p),h2:AE");s=un(s,"main:L(p.bx+q.hx-3,q.hy),lan","main:L(...libre(p)),lan")
    # la main quitte le genou : elle tourne sur elle-même, le pouce vers nous, du dos à la paume
    s=un(s,"MN.repos(c,b.W[0],b.W[1],a+.25,.72,-1,{v:.64,pl:e.bas});return}","{const u=sm(cl((.75-e.bas)/.63)),q=[b.W[0]+Cs(a)*1.5,b.W[1]+Sn(a)*1.5];const r7=lp(.5,PI,u);if(Cs(r7)<-.42){/* la paume : la même main que celle qui serre la hampe, ouverte */c.save();c.translate(b.W[0]+Cs(a)*16.5*BR7.LO,b.W[1]+Sn(a)*16.5*BR7.LO);c.rotate(a+PI);c.scale(1,-Cs(r7));BR7.poing(c,BR7.LO*.84,false,.6,1,()=>{},a+PI);c.restore()}else BR7.main(c,b.W,q,BR7.LO,.6,-1,{r:lp(.5,PI*.93,u),d:[lp(.1,.1,u),...[.5,.56,.62,.7].map((x,i)=>lp(x,.2+.05*i,u))],g:0,ec:.09});BR7.manchette(c,b.El,b.W,BR7.LO,.36)}return}")
    s=un(s,"W_=[e.h[0]-Cs(a)*10,e.h[1]-Sn(a)*10];","const r_=lp(10,16,sm(cl((.75-e.bas)/.63)));W_=[e.h[0]-Cs(a)*r_,e.h[1]-Sn(a)*r_];")
    # pendant le lancer, la chaîne passe derrière lui : ses premiers maillons sortent du poing, par-dessus le bras ; rien ne pend dessous : c'est la même chaîne, du poing à l'anneau de l'épaule
    s=un(s,"if(P&&!(u>2.24&&u<CH.tap-.01))fil(c,P,9.4,.52,GY);","if(P&&!(u>2.24&&u<CH.tap-.01))fil(c,P,9.4,.52,GY);else if(P){const M=P[0],B=P[Math.min(6,P.length-1)],l=Math.hypot(B[0]-M[0],B[1]-M[1])||1,e=[(B[0]-M[0])/l,(B[1]-M[1])/l],v=Math.min(1,l/40);if(v>.3)fil(c,[[M[0]+e[0]*8,M[1]-4+e[1]*8],[M[0]+e[0]*24,M[1]-2+e[1]*24],[M[0]+e[0]*60*v,M[1]+e[1]*60*v]],9.4,.52,GY)}")
    # une seule prise : elle approche ouverte, se referme, ne se rouvre plus
    s=un(s,"f=k=>cl(w(t,PRISE[0],PRISE[0]+.4)-w(t","f=k=>cl(1-w(t")
    # la prise : main du fond = droite, sa paume ; main proche = gauche, son dos ; toujours (bras7.js, tenue)
    s=un(s,"function bras(S,e,i){","function bras(S,e,i){if(e.bas==null){const pr=e.pr?BR7.PR:BR7.LO,ax_=(e.pc>0?e.an:e.an+PI)+PI2;return{...BR7.tenue(S,e.h,ax_,pr),ax:ax_,xs:1,k:.72,pr,d:0}}")
    s=un(s,"q={h,an:e.an,pc:-1,ou:Sn(PI*cl(e.dm*1.05))};","q={h,an:e.an,pc:-1,pr:1,ou:Sn(PI*cl(e.dm*1.05)),libre:m<.97};if(m<1){const ax=q.an+PI+PI2;return{e:q,...BR7.glisse(S,h,ax,BR7.PR,m),ax,xs:1,k:.72,pr:BR7.PR,d:0}}")
    s=un(s,"const main=(c,e,b)=>{if(e.bas!=null)",r"""const poing7=(c,e,b,pr)=>{const a=b.ax+b.inc;c.save();c.translate(e.h[0],e.h[1]);c.rotate(a);BR7.poing(c,b.pr*(pr?.86:.84),pr,pr?.68:.6,e.ou,c=>{if(e.libre)return;c.save();c.rotate(-b.inc);c.beginPath();c.rect(-9,-15,18,30);c.clip();c.save();c.rotate(-b.ax);c.translate(-e.h[0],-e.h[1]);pose(c,Q[e.i==null?2:e.i],e.g?e.g[0]:e.h[0],e.g?e.g[1]:e.h[1],e.an);c.restore();/* le contact : une ombre légère, seulement sur le bois */if(!e.ou||!(e.ou>.5))for(const [h,a] of [[13,.1],[11.4,.12],[10,.13]]){c.fillStyle=`rgba(34,18,40,${a})`;c.fillRect(-3.8,-h,7.6,h*2)}c.restore()},a,b.nu);c.restore();if(!b.nu)BR7.manchette(c,b.El,b.W,b.pr,pr?.5:.36)};
const main=(c,e,b)=>{if(e.bas!=null)""")
    a=s.index("c.save();c.translate(e.h[0],e.h[1]);c.rotate(b.ax);c.scale(b.xs,1);MN.hampe(c,0,0,0,b.k,1,{v:.64");z=s.index("};",a)
    s=s[:a]+"poing7(c,e,b,false)"+s[z:]
    a=s.index("main2=(c,b)=>{c.save()");z=s.index("};",a);s=s[:a]+"main2=(c,b)=>{poing7(c,b.e,b,true)"+s[z:]
    # le cuir de la poignée : brun, plus de bande noire sous les mains
    s=un(s,"${a} ${r}Z`,.42,{r:'nuit',w:1.6,n:4,t:.4});for(let x=a+3;x<b-1;x+=4.4)","${a} ${r}Z`,.3,{r:'brun',w:1.6,n:4,t:.4});for(let x=a+3;x<b-1;x+=4.4)")
    return s
def bras(s):return gestes(corps(s))
