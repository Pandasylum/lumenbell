#!/usr/bin/env python3
"""Planche animée : l'intro du C7 et l'entrée de la phase I. Usage : python3 build.py <dépôt> <sortie.html> [--dev]
Reprend sans les recopier : la montée (src-c7-montee : temple, salle 1, matières), la septième tour et les nuages du Hub (src-hub-septieme, site/src/js/09-hub-scene.js), la grande cloche (src-c7-p3/cloche7.js). Neuf : intro.js."""
import sys,pathlib,re,base64,runpy
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]).resolve();out=pathlib.Path(sys.argv[2]).resolve();dev='--dev' in sys.argv
P=R/'docs/planches';rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
av=sys.argv;sys.argv=['build.py'];M=runpy.run_path(str(P/'src-c7-montee/build.py'),run_name='m');sys.argv=av
js=M['js'];assert js.rstrip().endswith('})();');js=js.rstrip()
i=js.rindex('return{plans:PLANS');tete=js[:i];queue=js[i:]
def un(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:90]);return s.replace(a,b)
# l'œil du temple devient une caméra : TP.CAM {x, h, z, vx, vy}, neutre par défaut
tete=un(tete,"const P=(X,h,Z)=>{const s=F/(F+Z);return[VX+X*s,VY+(OE-h)*s,s]}","const CAM={x:0,h:0,z:0,vx:0,vy:0},P=(X,h,Z)=>{const s=F/(F+Z+CAM.z);return[VX+CAM.vx+(X-CAM.x)*s,VY+CAM.vy+(OE+CAM.h-h)*s,s]}")
tete=un(tete,"return{cuit,met,P,Q2,","return{CAM,cuit,met,P,Q2,")
# le temple et la salle 1 suivent la caméra : hauteur de l'œil et profondeur, partout où elles étaient écrites sans elle
i0=tete.index('const TP=(()=>');i1=tete.index('return{CAM,cuit,met,P,Q2,');tp=tete[i0:i1]
k=tp.index('const cuit') if 'const cuit' in tp else tp.index('cuit=(f,n)');tp=tp[:k]+re.sub(r'\bOE\b','(OE+CAM.h)',tp[k:])
tp=un(tp,"F*(1/s-1)-Z0]","F*(1/s-1)-CAM.z-Z0]");tete=tete[:i0]+tp+tete[i1:]
i0=tete.index('const S1=(()=>');i1=tete.index('return{image,margelle,outils',i0);s1=tete[i0:i1]
s1=un(s1,'q=2*F*(F+ZF_)','ZF=ZF_+TP.CAM.z,q=2*F*(F+ZF)');s1=un(s1,'C=(F+ZF_)*(F+ZF_)-RA*RA','C=(F+ZF)*(F+ZF)-RA*RA');s1=un(s1,'Z=F*k-F-ZF_;','Z=F*k-F-ZF;')
s1=re.sub(r'\*\.(366|36)\b',lambda m:'*KD(.%s)'%m.group(1),s1);s1=un(s1,'const S1=(()=>{','const S1=(()=>{const KD=k=>900/(900/k+TP.CAM.z);')
j=s1.index('function poseSol');j2=s1.index('\n',j);ps=re.sub(r'\bOE\b','(OE+TP.CAM.h)',s1[j:j2]).replace('Z=F*(1/s-1),Z2=F*(1/s2-1)','Z=F*(1/s-1)-TP.CAM.z,Z2=F*(1/s2-1)-TP.CAM.z');s1=s1[:j]+ps+s1[j2:]
s1=s1.replace("EZ]","EZN()]").replace("if(b<a)continue;","if(b<a||900+a+TP.CAM.z<60)continue;").replace("function poutre(","const EZN=()=>Math.max(EZ,60-900-TP.CAM.z);function poutre(")
tete=tete[:i0]+s1+(own('hall.js') if dev else '')+'const loc=s=>eval(s);'+tete[i1:]
i0=tete.index('const NCH=(()=>');i1=tete.index('return{creuse}',i0);nc=tete[i0:i1];j=nc.index('function creuse');nc=nc[:j]+re.sub(r'\bOE\b','(OE+TP.CAM.h)',nc[j:]).replace('F*k-F;','F*k-F-TP.CAM.z;').replace('F*q_-F;','F*q_-F-TP.CAM.z;').replace('(plan+F)/F','(plan+F+TP.CAM.z)/F').replace('Math.max(-125,','Math.max(-172,').replace('Math.min(1085,','Math.min(1132,')
tete=tete[:i0]+nc+tete[i1:];tete=tete.replace('return{image,margelle','return{loc,image,margelle',1)
# la colonne du sommet sert aussi hors de sa salle (mat.js)
tete=un(tete,'BC,pj,AC,TROU','colonne,BC,pj,AC,TROU')
# le Premier : ses deux mains de la même taille (Kevin, 27 déc.) ; ouverte:2, la main proche s'ouvre aussi
tete=un(tete,"al2,-1,{v:.64,k:.68,m:'peau7'}","al2,-1,{v:.64,k:.78,m:'peau7'}")
tete=un(tete,"else{poing(c,Hp[0]-Math.cos(ap)*8,","else if(o.ouverte===2){MN.repos(c,Hp[0]-Math.cos(ap)*9,Hp[1]-Math.sin(ap)*9,ap,.78,1,{v:.68});canon(c,Ep,m2(Ep,Hp,.93),.52)}else{poing(c,Hp[0]-Math.cos(ap)*8,")
tete=un(tete,'al2,.86,-1,{v:.64}','al2,.78,-1,{v:.64}')
# la grande cloche
S=rd('docs/planches/src-umbryn/sommet7.js').split('\n');sg='\n'.join(next(l for l in S if l.startswith(k)) for k in ('const PROF=','const GLY=','const RU='))
cl=un(rd('docs/planches/src-c7-p3/cloche7.js'),'/*SIGNES*/',sg)
# ses signes sont creusés dans le bronze : moins nombreux, plus grands, ils suivent la panse (gravures.js)
cl=un(cl,"for(let i=0;i<8;i++)rang(c,42+i*13.2,8,i+3,i===7);","noms7(c);")
i0=cl.index("for(let i=0;i<15;i++){const a=-1.12+i*.16,p=P(a,193)");i1=cl.index("c.restore()}",i0)+len("c.restore()}");cl=cl[:i0]+"frise7(c);"+cl[i1:]
cl=un(cl,"const cadre=f=>",own('gravures.js')+"const cadre=f=>")
# le Hub
hs=rd('site/src/js/09-hub-scene.js');h7=rd('docs/planches/src-hub-septieme/septieme.js')
hs=un(hs,"c.lineCap='round';for(let i=0;i<110;i++)","c.lineCap='round';for(let i=0;i<0;i++)")# plein cadre, ces traits du ciel ressemblaient à des traces de doigt
h7=un(h7,"c.drawImage(I.e,x+I.ox,y+I.oy,I.w,I.h);c.save();c.translate(x,y);c.scale(s,s);\n","c.drawImage(I.e,x+I.ox,y+I.oy,I.w,I.h);HUB7.pierre(c,x,y,s);c.save();c.translate(x,y);c.scale(s,s);\n")
h7=un(h7,"q.fillStyle=css(OR[3],.9);q.beginPath();q.arc(z[0],z[1],.75,0,TAU);q.fill()}","HUB7.clou(q,z[0],z[1],.85)}")
h7=un(h7,"poly(c,[[q[0]-l,q[1]],[q[0],q[1]-1.7],[q[0]+l,q[1]],[q[0],q[1]+1.7]],css(OR[2]))}","HUB7.pointe(c,q[0],q[1],l,1.75)}")
i0=h7.index("const q=pt(a,Y0,39),z=Math.sin(a)<0?-1:1,m=3.4;");i1=h7.index("c.fill()}",i0)+len("c.fill()}");h7=h7[:i0]+"const q=pt(a,Y0,39);HUB7.pinacle(c,q[0],q[1],a)}"+h7[i1:]
h7=un(h7,"  cloche7(c,cl(w));","  HUB7.cloche(c);");h7=un(h7,"  bannieres(c,eye);","  HUB7.bannieres(c,eye,T);")
fin='return{draw,cote,amas,bancN};' if 'return{draw,cote,amas,bancN};' in hs else 'return{draw,cote,amas,bancN}'
hs=un(hs,fin,h7+'\nreturn{amas,bancN,bandeN,dome,ciel,tour,tour7,dessine7,cloche7,bannieres,fanion,clocheD,masse,crete,lune,piton,MER2,MER,PIERRE,ROC,LOIN,THEME,A7,setT7(t){twr=[];twr[6]=t},sky:()=>sky}')
hb=rd('site/src/js/10-hub.js');a=hb.index('const HUB_T={');b=hb.index('\n};',a)+3;ht=hb[a:b]
hub="const HUB7=(()=>{let W=1300,H=731,D=1.6,T=0,geo=null,stale=false,face=1,card=0;const params=null,shown={1:'done',2:'done',3:'done',4:'done',5:'done',6:'done',7:'done'},ringAt={},lightAt={},vfx={react:{},wire:{}},VFX_T={el:{},fire:{}},rm=()=>false,vcl=v=>v<0?0:v>1?1:v,vsm=u=>{u=vcl(u);return u*u*(3-2*u)},vfxHold=()=>false,glow=(...a)=>LB.da.glow(...a),rgbOf=h=>LB.vol.rgb(h).join(),lp7=(a,b,k)=>a+(b-a)*k;const RV_T={leve:[0,1],bat:[0,0,0],cloche:0,onde:1,voile:[0,1,2,3]},RV={on:false,out:true,t:0,up:()=>1,blanc:()=>0,seg:()=>1,L:()=>1,nuit:()=>0,onde:()=>0,monte:()=>1};\n"+ht+"\n"+hs+"\nreturn{HB,ringAt,temps:()=>T,regle(o){if(o.W)W=o.W;if(o.H)H=o.H;if(o.D)D=o.D;if(o.geo)geo=o.geo;if(o.T!=null)T=o.T}}})();\n"
# --code sans fin : seulement ce que l'intro et l'entrée appellent
FINS=('m7.js','gens.js','f0.js','n0.js','f1.js','f2.js','f3.js','f4.js','f5.js','tour.js','f6.js','f7.js','f8.js','f9.js')
FILES=[f for f in ('pierre.js','mat.js','t7.js','p1.js','p2.js','p3.js','beffroi.js','p4.js','p4b.js','p5.js','p6.js','m7.js','gens.js','f0.js','n0.js','f1.js','f2.js','f3.js','f4.js','f5.js','tour.js','f6.js','f7.js','f8.js','f9.js','films.js') if '--code' not in sys.argv or f not in FINS]
corps=un(own('intro.js'),'/*PLANS*/',''.join(own(f)+chr(10) for f in FILES))
dv="window.__d=s=>eval(s);window.__i=s=>I7.loc(s);" if dev else ''
js=tete+'LB.prep=LB.prep||{actif:()=>false};'+rd('shared/js/35-charte.js')+rd('shared/js/40-cloches.js')+rd('shared/js/33-anneau.js')+(rd('shared/js/33-chaine.js') if (R/'shared/js/33-chaine.js').exists() else '')+cl+hub+corps+dv+('' if dev else own('lecteur.js'))+queue+('window.__pret=1;' if dev else '')
# --code : le dessin seul, pour le jeu (tools/c7_films.py) : sans le moteur commun, déjà dans la page du jeu
if '--code' in sys.argv:
    m="LB.dpr=2;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n";assert tete.count(m)==1
    out.write_text(tete[tete.index(m)+len(m):]+cl+hub+corps,encoding='utf-8');sys.exit()
A={p.stem:p for p in sorted((H/'pieces').glob('*.webp'))} if (H/'pieces').exists() else {}
im=('window.FILM7="tout";' if dev else ''.join(f'window.FILM7="{x[7:]}";' for x in sys.argv if x.startswith('--film=')))+'window.PIECES={'+','.join(f'"{k}":"data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode()+'"' for k,p in A.items())+'};'
sn='window.SONS={'+','.join(f'"{p.stem}":"data:audio/mpeg;base64,'+base64.b64encode(p.read_bytes()).decode()+'"' for p in sorted((H/'sons').glob('*.mp3')))+'};' if (H/'sons').exists() else 'window.SONS={};'
pg=own('page.html');s=pg.replace('/*FONTS*/',rd('build/fonts.css')).replace('/*PIECES*/',lambda m:'' ) if False else pg.replace('/*FONTS*/',rd('build/fonts.css')).replace('C7 : fin Partager','C7 : fin Briser' if '--film=briser' in sys.argv else 'C7 : fin Porter' if '--film=porter' in sys.argv else 'C7 : fin Partager').replace('/*PIECES*/',im+sn).replace('/*JS*/',js)
out.write_text(s,encoding='utf-8');print(out,out.stat().st_size//1024,'Ko')
