"""Les bêtes déjà connues, prises dans leurs vrais dessins, repeintes dans la peau de l'Umbryn (Kevin, 27 déc. 2026 : « faut bien rappeler les 2 [...] connus : sans fond et grand blanc » ; tour VI : la gueule de l'ultime de Vharos).
Rien n'est redessiné : on lit les fichiers du C2, du C4 et du C6, on ne change que leurs tons. Rend un objet BT : fond (la Sans-Fond), blanc (le Grand Blanc), gueule (la bête de l'ultime, C6)."""
import re
C2='docs/planches/src-c2-phare-sans-fond/';C4='chapters/ch4-frostbound/src/js/';C6='chapters/ch6-the-breach/src/js/'
def un(s,x,y):
    assert s.count(x)==1,(s.count(x),x[:80]);return s.replace(x,y)
def entre(s,a,b):
    i=s.index(a);return s[i:s.index(b,i)]
def fond(rd):
    s=rd(C2+'sansfond.js');i=s.index("const PN={");j=s.index("},PF=",i)
    s=s[:i]+"const PN={encre:N_(.02),nuit:N_(.1),ombre:N_(.17),base:N_(.27),clair:N_(.37),vif:N_(.54),lis:N_(.86),tache:N_(.1),tacheC:N_(.4),doubl:N_(.12),doublC:N_(.34),doublV:N_(.66),levre:N_(.2),levreC:N_(.38),levreV:N_(.7),levreO:N_(.08),gorge:N_(.05),gorgeN:N_(0),os:N_(.9),osO:N_(.6),osB:N_(.02),CY:'111,240,230'"+s[j:]
    q=rd(C2+'tentacule.js');i=q.index("const CH=NV.CH={");j=q.index("};",i)
    q=q[:i]+"const CH=NV.CH={encre:N_(.02),nuit:N_(.13),ombre:N_(.2),base:N_(.31),clair:N_(.42),vif:N_(.58),lis:N_(.8),vent:N_(.45),ventO:N_(.04),ventL:N_(.7),os:N_(.9),osO:N_(.6),osB:N_(.02)"+q[j:]
    s=un(s,'regard(t,i),u>0','regard(t,i)*(Q.oe==null?1:Q.oe),u>0')
    return "const FO=(()=>{const window={},S={phase:0,bossFlash:-9,threats:[],form:0},SF={M:null};let gt=0,rt=0;\n"+rd(C2+'outils.js')+q+s+"\n/* r : rayon ; a : où pendent ses bras (PI/2 : vers le bas) ; o : la gueule ; clos : fermée */return{corps(c,x,y,r,t,a,o,Q){gt=rt=t;NV.corps(c,x,y,r,t,1,o,{...Q,rot:a-Math.PI/2})}}})();"
def blanc(rd):
    k=rd(C4+'08-matieres.js');o=rd(C4+'40-p3-outils.js');b=rd(C4+'44-p3-boss.js');r=rd('docs/planches/src-c4-spectacle/requin.js')
    b=b[:b.index('const quill=')]+b[b.index('/* la lune avalée, derrière'):]
    i=b.index('const shark=function');m=re.search(r'\n(?=const |/\* -)',b[i+10:]);b=b[:i+10+m.start()] if m else b
    b=b.replace("os:['#234a72','#5486a4','#94bcc8','#cfe4e2','#fbfdf2']});","os:[.2,.36,.55,.72,.84].map(N_)});Object.assign(K4.R,{encre:[.02,.14,.24,.34,.5,.8].map(N_),peau:[.08,.17,.28,.4,.54,.86].map(N_),papier:[.02,.08,.18,.3,.44,.8].map(N_)});for(let i=0;i<4;i++)K4.R['cuir'+i]=[.14,.3,.46].map(N_);")
    b=un(b,"if(tout||pt==='queue'){","if(!o.bras&&(tout||pt==='queue')){");b=un(b,"if(tout||pt==='petites')","if(!o.bras&&(tout||pt==='petites'))");b=un(b,"if(tout){const L=104*(1+.24*A),h=122*(1+.24*A);","if(tout){const L=104*(1+.24*A)*(.5+.5*(o.ail==null?1:o.ail)),h=122*(1+.24*A)*(o.ail==null?1:o.ail);")  # sa moitié avant seulement : l'arrière est le bras de l'Umbryn (greffe.js)
    return "const BL_=(()=>{\n"+k+"\nconst D=LB.da,TAU=Math.PI*2,W=960,H=540,cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},lp=(a,b,u)=>a+(b-a)*u,rn=D.rn,S1=(t,a,d)=>cl((t-a)/d),PAPER=[],leaf=()=>{},BLW={},V4={},W_={adv:0,oeil:null,sansNag:0};\n"+entre(o,'function cuve(','const cl=')+entre(o,'const BOSS_T={','const SL=')+"const SL=BOSS_T.shark.len;\n"+entre(o,'function hw(','function spine(')+"let AMP=1;const spine=(u,t)=>Math.sin(TAU*(u*.8-t*.34))*u*u*30*AMP+Math.sin(TAU*(u*1.7-t*.61)+1)*u*u*u*9+Math.sin(t*.8)*2;\n"+entre(r,'function ouies(','/* ses yeux')+"const NV={ouies};\n"+b+"\n/* le nez au bout : x, y ; a : où il regarde ; z : taille ; jaw : la gueule */return{SL,corps(c,x,y,a,z,t,o){AMP=o&&o.amp!=null?o.amp:1;W_.fouet=o&&o.fouet||0;c.save();c.translate(x,y);if(Math.cos(a)>0)c.scale(-1,1);const b=Math.cos(a)>0?-a:a-Math.PI;c.rotate(b);c.scale(z,z);c.translate(SL*.45+10,0);shark(c,0,0,{t,a:0,jaw:.1,bite:0,...o});c.restore()}}})();"
def gueule(rd):
    s=rd(C6+'17-pousse.js');a=entre(s,'const TB={};','/* le museau est arraché');b=entre(s,'const teteU=','/* le bras : des tentacules')
    p=rd('docs/planches/src-c6-sorts/p3.js');cr=entre(p,'const cristal=','\n')
    b=b.replace('br=cas!=null?arrache():null','br=null')
    return "const GU=(()=>{const {cale,pose,ligne,ruban}=K6,brise=K6.brise,N_=r=>r==='ombre'?'nuit':r,T=(r,v,a)=>K6.T(N_(r),v,a),poly=K6.poly,piece=(c,d,v,o)=>K6.piece(c,d,v,{...o,r:N_(o.r)}),tent=(c,x,y,a,l,w,o)=>K6.tent(c,x,y,a,l,w,{r:'nuit',...o}),cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},lp=(a,b,u)=>a+(b-a)*u,S01=(t,a,d)=>cl((t-a)/d),S=(t,a,b)=>ez((t-a)/(b-a)),TAU=Math.PI*2,PI=Math.PI,bz=(P,s)=>{const v=1-s;return P.length===3?[0,1].map(i=>v*v*P[0][i]+2*v*s*P[1][i]+s*s*P[2][i]):[0,1].map(i=>v*v*v*P[0][i]+3*v*v*s*P[1][i]+3*v*s*s*P[2][i]+s*s*s*P[3][i])},courbe=(L,n)=>Array.from({length:n+1},(_,i)=>bz(L,i/n));\n"+cr+"\nconst P3={cristal};let ok=0;\n"+a+b+"\n/* p : la jonction du cou ; a : l'angle (0 : elle regarde à gauche) ; k : taille ; ou : ouverture ; sg : la gorge qui luit ; f : ses yeux */return{tete(...x){if(!ok){ok=1;initTB()}teteU(...x)}}})();"
def betes(rd):return "const BT=(()=>{const N_=v=>{const c=LB.vol.css(LB.vol.ramp(FIN.NU,v)).match(/[\\d.]+/g);return'#'+c.slice(0,3).map(x=>(+x|0).toString(16).padStart(2,'0')).join('')};\n"+fond(rd)+'\n'+blanc(rd)+'\n'+gueule(rd)+'\nreturn{fond:FO,blanc:BL_,gueule:GU}})();\n'
