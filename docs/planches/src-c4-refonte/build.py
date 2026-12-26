#!/usr/bin/env python3
"""Planches C4 à la nouvelle DA (avant / après). Usage : python3 build.py p1|p2|p3|cines [dépôt] [sortie]
Avant = planche validée, assemblée telle quelle avec le Veilleur actuel. Après = même déroulé, mêmes temps, rendu redessiné (kit4.js + fichiers de la partie).
Lit le dépôt, ne l'écrit pas. shared/js est repris tel quel : Veilleur, LB.fx, LB.foudre, LB.vol, vortex du C3."""
import os,sys,re,pathlib,json
part=sys.argv[1];R=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
P='docs/planches/'
SH=['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','24-cine.js','26-foudre.js','27-impact.js','33-volume.js']
CHARTE=lambda:"LB.mem=LB.mem||{onLost(){},watch(){},keep(){}};\n"+rd('shared/js/35-charte.js')
shared=''.join(rd('shared/js/'+f)+'\n' for f in SH)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=60;\n"
def sub(s,a,b,n=1):
    assert s.count(a)>=1,('introuvable',a[:90]);return s.replace(a,b) if n==0 else s.replace(a,b,n)
AILES=("c.fillRect(-60,-60,W+120,H+120)","c.fillRect(-240,-80,W+480,H+160)")   # voiles de la foudre : couvrent aussi les ailes du téléphone
def vortex():
    C3='chapters/ch3-hollow-roots/src/js/';fx=rd(C3+'26-fx.js').split('\n')
    def cut(a,b):
        i=next(k for k,l in enumerate(fx) if l.startswith(a));j=next(k for k,l in enumerate(fx) if k>i and l.startswith(b));return '\n'.join(fx[i:j])
    vt=next(l for l in rd(C3+'48-p3-fx.js').split('\n') if l.startswith('const VT='))
    return '\n'.join(["const DEC={RIM:a=>'rgba(214,240,246,'+a+')'};function flammeA(){}",next(l for l in fx if l.startswith('function rndS')),cut('const NOY=','function noyau('),cut('function noyau(','/* par-dessus'),cut('function noyauDessus(','function eclats('),vt])
def bundle(nom,*src): return f"const {nom}=(()=>{{'use strict';\nconst CANV=[];const document=PLX.doc(CANV);\n{shared}\n"+'\n'.join(src).replace('return{CANV,','return{eco(v){LB.lowMem=v},CANV,')+"\n})();\n"
def p1():
    m=rd(P+'src-c4-p1/main.js');a=m.index('/* ---------- scènes ---------- */');b=m.index('/* porte des archives et son mécanisme');c=m.index('/* ---------- lecture ---------- */')
    base=sub((m[:a]+m[b:c]).replace('const END=','let END='),"document.getElementById('cv')","document.createElement('canvas')")
    g=rd(P+'src-c4-p1-gameplay/gameplay.js');g=g[:g.index('/* ---------- lecture ---------- */')]
    dc=rd(P+'src-c4-p1/decor-c1.js')
    fin="\nreturn{CANV,W,H,CH,END:K.END,init(){build()},plans:CH.map((q,i)=>({lab:q.lab,dur:(CH[i+1]?CH[i+1].t:K.END)-q.t})),draw(c,i,u){scene(c,u==null?i:CH[i].t+u)},opt(h,p){SHOW_HUD=h;SHOW_PRESS=p}};"
    av=bundle('AV',base,dc,g,fin)
    ap=bundle('AP',base,dc,g,vortex(),own('kit4.js'),own('k4-givre.js'),own('p1-decor.js'),own('p1-freres.js'),own('p1-sorts.js'),own('p1-scene.js'))
    return av+ap.replace(*AILES)
def p2():
    base=rd(P+'src-c4-p2/sentinelle.js')+'\n'+rd(P+'src-c4-p2/decor-c1.js')
    g=rd(P+'src-c4-p2-sorts/sorts.js');g=g[:g.index('/* ---------- page : plans')]
    g=sub(g,"const cv=document.getElementById('cv'),CX=cv.getContext('2d');\nlet dpr=1;function fit(){dpr=Math.min(2,window.devicePixelRatio||1);cv.width=960*dpr;cv.height=540*dpr}fit();addEventListener('resize',fit);","")
    g+='''function cibles(){let bd=1e9;LAND.forEach((L,i)=>{const d=Math.abs(L.p.x-400)+(L.f.yl<GY?40:0);if(d<bd){bd=d;ECL=i}});for(let i=0;i<9;i++)SRC.push(Math.round((i+.5)/9*(LAND.length-1)))}
const SEGS=PLANS.map(p=>p.segs()),DUR=SEGS.map(s=>s.reduce((a,g)=>a+g.len,0));
function joue(c,i,T_){if(typeof i==='string')i=PLANS.findIndex(p=>p.id===i);let u=Math.min(T_,DUR[i]-.001),k=0;const S=SEGS[i];while(k<S.length-1&&u>=S[k].len){u-=S[k].len;k++}const g=S[k];if(g.th!=null&&u>g.th)u=Math.max(g.th,u-K.stop);render(c,g,u,T_)}
'''
    fin="\nreturn{CANV,plans:PLANS.map((p,i)=>({lab:p.label,dur:DUR[i]})),init(){init();if(!SRC.length)cibles()},draw:joue};"
    n=g
    a=n.index('function render(c,sg,t,TT){');b=n.index('/* un reflet de la ronde')
    r=n[a:b]
    for x,y in P2_SCENE: r=sub(r,x,y,0)
    return bundle('AV',base,vortex(),g,fin)+bundle('AP','const POSTS=[];let L;',base,vortex(),g,own('kit4.js'),own('k4-givre.js'),own('p1-decor.js'),own('p2-salle.js'),own('p2-sentinelle.js'),'const SOLY=GY;',own('k4-coups.js'),own('p2-sorts.js'),own('p2-scene.js'),r.replace('function render(c,sg,t,TT){','render=function(c,sg,t,TT){TTG=TT;'),fin).replace(*AILES)
def p3n():
    S4=next(d for d in (H.parent/'src-c4-p3-sorts',pathlib.Path('/mnt/project-files/planches/src-c4-p3-sorts')) if d.exists())
    t=(S4/'build.py').read_text(encoding='utf-8');a=t.index('# décor validé');b=t.index('js="(()=>{');sys.path.insert(0,str(S4))
    from grade import grade
    N=dict(re=re,pathlib=pathlib,R=R,H=S4,P=P,rd=rd,sub=sub,grade=grade);exec(t[a:b],N)
    own4=N['own'];N['own']=own4[:own4.index('/* ======================= page')];return N
def cines(sc=True,seul=False):
    """Avant = la planche c4-cines validée, telle quelle. Après = mêmes dix plans ; les deux portées (P1, P3) ne donnent que leurs pièces redessinées, les plans sont dans c4-cines.js."""
    q1=rd(P+'src-c4-p1/main.js');q1=q1[:q1.index('let cur=0,lt=0')].replace("document.getElementById('cv')","document.createElement('canvas')")+rd(P+'src-c4-p1/decor-c1.js')
    q1+="\nbuild();SHOW_HUD=false;\nreturn{decor,drawBros,drawBro,BROS,POSE,hero,mist,snow,moonClouds,L,C,VX,VY,BY,DECK_T,broLantern,tourP1};"
    m3=rd(P+'src-c4-p3/main.js');q3=rd(P+'src-c4-p3/decor.js')+'\n'+rd(P+'src-c4-p3/boss.js')+'\n'+m3[:m3.index('/* ======================= lecture')]
    q3+="\nreturn{vane,roomBack,roomFront,pupitre,scribe,breath,hero,ARCH,FRONT,VX,HY,GY,snow,leaf,PAPER,INK,COLD,WARM};"
    o=rd(P+'src-c4-cines/cines.js');tete=o[:o.index('/* ---------- lecture (planche)')]
    fin="""
const ORD=[['intro',0,i1],['intro',1,i2],['intro',2,i3],['intro',3,i4],['intro',4,i5],['outro',0,o1],['outro',1,o2],['outro',2,o3],['outro',3,o4],['outro',4,o5]];
const DU=ORD.map(q=>Math.max(LB.CINE_T.min,(typeof CINE4_N==='undefined'?CINE4_D:CINE4_N)[q[0]][q[1]]));
return{CANV,plans:ORD.map((q,i)=>({lab:(q[0]==='intro'?'Intro ':'Outro ')+(q[1]+1),g:q[0],dur:DU[i],cap:CAP4[q[0]][q[1]][1],col:q[0]==='outro'&&q[1]===4?CH5:''})),init(){if(typeof INIT4==='function')INIT4()},
 draw(c,i,u,nu){i=+i;const a=ORD[i],d=DU[i];u=Math.min(u,d-.001);let t=u;for(let k=0;k<i;k++)if(ORD[k][0]===a[0])t+=DU[k];a[2](cl(u/d),t,u,c);if(!nu){const al=Math.min(1,u/LB.CINE_T.fade,(d-u)/LB.CINE_T.fade);if(al<1){c.save();c.globalAlpha=1-cl(al);c.fillStyle='#000';c.fillRect(-240,-20,1440,580);c.restore()}}}};"""
    h=rd(P+'c4-cines.html').split('\n');i=next(k for k,l in enumerate(h) if l.startswith('const soft='));j=next(k for k,l in enumerate(h) if l.startswith('let R_={};const ridge='))   # crêtes de l'ancien kit, retirées depuis de shared/
    vieux=CHARTE()+'\nLB.da.ridge=(()=>{const {rn}=LB.da,WE=()=>0;'+'\n'.join(h[i:j+1])+'\nreturn ridge})();'
    av=bundle('AV',vieux,'const P1=(()=>{',q1,'})();const P3=(()=>{',q3,'})();',tete,fin)
    m=rd(P+'src-c4-p1/main.js');a=m.index('/* ---------- scènes ---------- */');b=m.index('/* porte des archives et son mécanisme');c=m.index('/* ---------- lecture ---------- */')
    b1=sub((m[:a]+m[b:c]).replace('const END=','let END='),"document.getElementById('cv')","document.createElement('canvas')")
    p1n='const P1=(()=>{'+'\n'.join([b1,rd(P+'src-c4-p1/decor-c1.js'),vortex()]+[own(f) for f in ('kit4.js','k4-givre.js','p1-decor.js','p1-freres.js')])+"\nSHOW_HUD=false;return{K4,G4,P1D,BR4,BROS,POSE,VX,VY,BY,posts(v){while(POSTS.length)POSTS.pop();POSTS.push(...v)}}})();"
    N=p3n()
    base=[N['dec'],N['br'],N['vortex'],N['da'],N['bo'],N['mn'],N['own']]
    p3v='const P3=(()=>{'+'\n'.join(p3ap(N,base,('kit4.js','k4-givre.js','k4-coups.js','p1-decor.js','p3-archives.js','p3-boss.js')+(('p3-scribe.js',) if sc else ())))+"\nconst lum0=lumRoom;return{K4,A4,SC4,S5:typeof S5==='undefined'?null:S5,G4,W_,VX,HY,GY,roomFront,scribe,pupitre,breath,vane,init(){P1D.pieces();G4.init();A4.init();SC4.init()},fond(c,t,l){lumRoom=l?lum0:()=>{};roomBack(c,t)}}})();"
    ap=bundle('AP',CHARTE(),p1n,p3v,tete,own('c4-cines.js'),fin).replace(*AILES)
    return ap if seul else av+ap
def p3(sc=True,seul=False):
    """Avant = la planche des sorts v2 (c4-p3-sorts), telle quelle, avec le Veilleur actuel. Son assemblage est repris de son build.py."""
    N=p3n()
    own4=N['own']
    fin="""
const SEGS=PLANS.map(p=>p.segs()),DUR=SEGS.map(s=>s.reduce((a,g)=>a+g.len,0));
function joue(c,i,T_){if(typeof i==='string')i=PLANS.findIndex(p=>p.id===i);let u=Math.min(T_,DUR[i]-.001),k=0;const S=SEGS[i];while(k<S.length-1&&u>=S[k].len){u-=S[k].len;k++}const g=S[k];if(g.th!=null&&u>g.th)u=Math.max(g.th,u-K.stop);render(c,g,u,T_+2)}
return{CANV,plans:PLANS.map((p,i)=>({lab:p.label,g:p.g,dur:DUR[i]})),init(){if(typeof INIT==='function')INIT()},draw:joue};"""
    base=[N['dec'],N['br'],N['vortex'],N['da'],N['bo'],N['mn'],own4]
    av=bundle('AV',*base,fin)
    ap=bundle('AP',*p3ap(N,base,P3F if sc else tuple(f for f in P3F if f!='p3-scribe.js')),fin).replace(*AILES)
    return ap if seul else av+ap
P3F=('kit4.js','k4-givre.js','k4-coups.js','p1-decor.js','p3-archives.js','p3-vide.js','p3-boss.js','p3-scribe.js','p3-sorts.js','p3-blessures.js','p3-tour.js','p3-scene.js')
def p3ap(N,base,fic=P3F):
    """Après : même déroulé, mêmes fonctions de scène ; les calques de la v2 ne sont pas cuits (layer rend un calque vide), chaque pièce est reprise par les fichiers neufs."""
    d,br,vx,da,bo,mn,o4=base
    d=sub(d,"const layer=(fn,w,h)=>{","const layer=()=>{const e=document.createElement('canvas');e.width=e.height=1;e._w=e._h=1;return e},layerA=(fn,w,h)=>{")
    d=sub(d,"const put=(c,L,x,y,w,h)=>","const put=(c,L,x,y,w,h)=>L._r?L._r(c,x||0,y||0):")
    da=sub(da,'const inIsle=','let inIsle=')
    mn=re.sub(r'(?m)^const gold=','let gold=',mn);o4=re.sub(r'(?m)^const gold=','let gold=',o4)
    k="c.strokeStyle=FROST((e>0?.5*(1-e):.5)*k);c.lineWidth=3.4;c.lineCap='round';const p0=fr?0:Math.PI,s0=((a0%Math.PI)+Math.PI)%Math.PI;c.beginPath();c.ellipse(VX+8,HY+4-v*250*k,R,R*.2,0,p0+s0*.6,p0+s0*.6+1.1);c.stroke()"
    o4=sub(o4,k,"const p0=fr?0:Math.PI,s0=((a0%Math.PI)+Math.PI)%Math.PI,g0=c.globalAlpha;c.globalAlpha=g0*(e>0?1-e:1)*k;for(const [w9,q9] of [[13,'#5f9cc0'],[6,'#e8f8f2']])LB.fx.virgule(c,VX+8,HY+4-v*250*k,R,R*.2,p0+s0*.5,p0+s0*.5+1.5,w9,q9);c.globalAlpha=g0")
    o4=sub(o4,"function render(c,sg,t,T){","function render(c,sg,t,T){TTG=LTT=T;BLT=t;")
    o4=sub(o4,"if(C&&C.k==='hamecon'&&t>Th&&t<Th+.9){}","if(typeof BLW!=='undefined')BLW.scene(c,sg,t,T);")
    mn=sub(mn,"const pal=(c,a)=>{if(a>0){c.fillStyle='rgba(6,10,16,'+a+')';c.fillRect(0,0,W,H)}}","const pal=(c,a)=>{if(a>0){c.fillStyle='rgba(3,12,40,'+a+')';c.fillRect(-240,-60,W+480,H+120)}}") if "const pal=(c,a)=>{if(a>0){c.fillStyle='rgba(6,10,16,'+a+')'" in mn else re.sub(r"const pal=.*",  "const pal=(c,a)=>{if(a>0){c.fillStyle='rgba(3,12,40,'+a+')';c.fillRect(-240,-60,W+480,H+120)}};",mn,count=1)
    k=[i for i,x in enumerate((mn,o4)) if "c.lineWidth=5.5;c.stroke(pa)" in x][0];x=(mn,o4)[k]
    x,n=re.subn(r"c\.strokeStyle=o\.gold\?('[^']*'):'[^']*';c\.lineWidth=5\.5;c\.stroke\(pa\)",r"c.strokeStyle='rgba(6,22,58,.62)';c.lineWidth=7.4;c.stroke(pa);c.strokeStyle=o.gold?\1:'rgba(134,207,224,.5)';c.lineWidth=5;c.stroke(pa)",x);assert n==1
    x=sub(x,"c.lineWidth=o.w||1.9","c.lineWidth=o.w||2.4")
    if k: o4=x
    else: mn=x
    wide=lambda x:x.replace("fillRect(-60,-60,W+120,","fillRect(-240,-60,W+480,").replace("fillRect(-60,286,W+120,","fillRect(-240,286,W+480,").replace("fillRect(-60,288,W+120,","fillRect(-240,288,W+480,")
    mn,o4=wide(mn),wide(o4)
    a=o4.index("fill(c,q,mixC(",o4.index("const q=PP([[-44,-52]"));b=o4.index("c.restore()}",a)
    o4=o4[:a]+"c.fillStyle=K4.T('papier',lp(.66,.98,w));c.fill(q);K4.poly(c,[[-44,-52],[-6,-55],[-18,53],[-40,46]],K4.T('papier',lp(.86,1,w)));K4.poly(c,[[46,44],[18,41],[43,14]],K4.T('papier',.5));c.fillStyle='rgba(12,30,64,'+(.7*(1-w))+')';for(let i=0;i<7;i++)c.fillRect(-28,-40+i*12,54-((i*5)%3)*9,2.2);K4.brise(c,[[-44,-52],[38,-58],[46,44]],'#ffffff',2);"+o4[b:]
    return ["const POSTS=[];let L;const SOLY=410;let TTG=0,BLT=0,SANS_=0,TOUR0_=0;",d,br,vx,da,bo,mn,o4]+[own(f) for f in fic]
def blesse():
    """Les blessures du Grand Blanc : Avant = planche P3 livrée (SANS_), Après = p3-blessures.js. Chaque plan commence quelques secondes avant le coup."""
    j=''
    for n,sa in (('AV',1),('AP',0)):
        j+=bundle(n,*p3ap(p3n(),P3BASE()),"""
SANS_=%d;const VUS=[['paliers',0,99,'Les cinq, l’une après l’autre'],['rage1',9.5,99,'Rage 1 · le museau'],['maree',10.3,99,'Rage en Difficile · la nageoire'],['ult1',21,99,'Ultime 1 · le dos'],['lune',5.8,99,'Il revient, lune avalée, toujours blessé'],['rage3',9.7,99,'Rage de la partie 3 · l’aileron'],['nuit',9.9,99,'Rage en Difficile · la queue'],['ult2',15.5,25,'Dernier coup']];
PLANS.push(PLAN_PALIERS);const PL=VUS.map(v=>PLANS.find(p=>p.id===v[0])),SEGS=PL.map(p=>p.segs()),DUR=SEGS.map((s,i)=>Math.min(VUS[i][2],s.reduce((a,g)=>a+g.len,0))-VUS[i][1]);
function joue(c,i,T_){if(typeof i==='string')i=VUS.findIndex(v=>v[0]===i);T_=Math.min(T_,DUR[i]-.001)+VUS[i][1];let u=T_,k=0;const S=SEGS[i];while(k<S.length-1&&u>=S[k].len){u-=S[k].len;k++}const g=S[k];if(g.th!=null&&u>g.th)u=Math.max(g.th,u-K.stop);render(c,g,u,T_+2)}
return{CANV,large:1,plans:VUS.map((v,i)=>({lab:v[3],g:'Blessures',dur:DUR[i]})),init(){if(typeof INIT==='function')INIT()},draw:joue};"""%sa).replace(*AILES)
    return j
def tour():
    """Le demi-tour du Grand Blanc : Avant = il s'écrase à plat (TOUR0_), Après = p3-tour.js."""
    j=''
    for n,sa in (('AV',1),('AP',0)):
        j+=bundle(n,*p3ap(p3n(),P3BASE()),"""
TOUR0_=%d;const VUS=[['tour',0,99,'De près, puis au ralenti'],['ult1',2.4,12.6,'Ultime · première et deuxième bouchées'],['ult1',19.4,24,'Ultime · dernière bouchée'],['machoire',2.4,99,'La mâchoire au sol'],['rage3',4.9,9.2,'Rage de la partie 3']];
PLANS.push(PLAN_TOUR);const PL=VUS.map(v=>PLANS.find(p=>p.id===v[0])),SEGS=PL.map(p=>p.segs()),DUR=SEGS.map((s,i)=>Math.min(VUS[i][2],s.reduce((a,g)=>a+g.len,0))-VUS[i][1]);
function joue(c,i,T_){i=+i;T_=Math.min(T_,DUR[i]-.001)+VUS[i][1];let u=T_,k=0;const S=SEGS[i];while(k<S.length-1&&u>=S[k].len){u-=S[k].len;k++}const g=S[k];if(g.th!=null&&u>g.th)u=Math.max(g.th,u-K.stop);render(c,g,u,T_+2)}
return{CANV,large:1,plans:VUS.map((v,i)=>({lab:v[3],g:'Demi-tour',dur:DUR[i]})),init(){if(typeof INIT==='function')INIT();TR.init()},draw:joue};"""%sa).replace(*AILES)
    return j
def P3BASE():
    N=p3n();return [N[k] for k in ('dec','br','vortex','da','bo','mn','own')]
def scribe():
    """Le Scribe seul : Avant = sa première version à la nouvelle DA, Après = p3-scribe.js. Ses cinq plans de la P3, de près puis en jeu, et le premier plan de l'outro."""
    j=''
    for n,sc in (('AV',False),('AP',True)):
        j+=p3(sc,True).replace('const AP=','const %s_3='%n,1)+cines(sc,True).replace('const AP=','const %s_C='%n,1)
        j+="""const %s=(()=>{const A=%s_3,C=%s_C,I=[0,1,2,3,4],P=A.plans;return{CANV:A.CANV,large:1,eco(v){A.eco(v)},init(){A.init();C.init()},plans:[{lab:'De près',dur:P[0].dur},...I.map(i=>P[i]),{...C.plans[5],lab:'Outro 1'}],
 draw(c,i,u){if(+i===6)return C.draw(c,5,u);if(+i>0)return A.draw(c,i-1,u);c.save();c.translate(480,270);c.scale(1.42,1.42);c.translate(-690,-268);A.draw(c,0,u);c.restore()}}})();\n"""%(n,n,n)
    return j
P2_SCENE=[
 ("c.drawImage(BG,0,0,W,H);","P2D.fond(c);"),
 ("banner(c,TT);drips(c,TT);","P2D.vie(c,TT);"),
 ("chandelier(c,TT);",""),
 ("sentShadow(c);","sentShadow(c);chaleur(c,PX+46+(v.opt.dx||0));"),
 ("c.drawImage(FGA,0,0,W,H);\n  foreP2(c,TT);","P2D.avant(c,TT);"),
 ("DA.mist(c,438,46,'150,182,206',.14,TT*10);",""),
 ("DA.vign(c,.55+.2*night)","c.globalAlpha=.8+.2*night;c.drawImage(P2D.Q.vig,-170,0,1300,540);c.globalAlpha=1"),
 ("for(let i=0;i<FL.length;i++){const f=FL[i],y=((f[1]+TT*f[2])%560)-10,x=f[0]+Math.sin(TT*.6+f[4])*10;c.fillStyle='rgba(206,224,236,'+(.35+.4*(i%3)/2)+')';c.fillRect(x,y,f[3],f[3])}","G4.neigeAir(c,TT*.6,0);"),
 ("if(moon>0)fillP(c,PP([[250,372],[550,372],[760,470],[60,470]]),'rgba(172,200,222,'+(.12*moon+.1*night)+')');","P2D.clair(c,.75*moon+.25*night);"),
 ("c.fillStyle='rgba(2,6,16,'+(.5*night)+')';c.fillRect(-40,-40,W+80,H+80);","c.fillStyle='rgba(3,12,40,'+(.5*night)+')';c.fillRect(-200,-40,W+400,H+80);"),
 ("fillP(c,PP([[300,372],[500,372],[700,H],[40,H]]),'rgba(190,216,236,'+(.1*night)+')')","P2D.clair(c,.6*night)"),
 ("c.rect(0,60,W,WB-60)","c.rect(-170,60,W+340,WB-60)"),
]
import base64
MUS='' if part!='cines' else 'const MUS={'+','.join("%s:'data:audio/mpeg;base64,%s'"%(k,base64.b64encode((R/('tools/son/ch4/jeu/musique-c4-%s.mp3'%k)).read_bytes()).decode()) for k in ('intro','outro'))+'};\n'
js={'p1':p1,'p2':p2,'p3':p3,'cines':cines,'scribe':scribe,'blesse':blesse,'tour':tour}[part]()
fonts=rd('build/fonts.css')
mf=H/'mesures.json';M=json.loads(mf.read_text()) if mf.exists() else {}
def tab():
    m=M.get(part);n1=lambda v:('%.1f'%v).replace('.',',')
    if not m: return ''
    L=''.join('<tr><td>%s</td><td>%s ms</td><td>%s ms</td><td>%s ms</td><td>%s Mo</td></tr>'%((n,)+tuple(n1(m[k][q]) for q in ('med','p95','eco','mo'))) for k,n in (('av','Avant'),('ap','Après')))
    return '<table><tr><th></th><th>Temps par image</th><th>Images les plus lentes (1 sur 20)</th><th>Mode économe</th><th>Mémoire des calques</th></tr>'+L+'</table><p>Mesuré sur un serveur sans carte graphique, en 1830 × 824 : comparer les deux lignes, pas les valeurs.</p>'
page=own('page.html').replace('Avant (planche validée)','Avant (première version)' if part=='scribe' else 'Avant (sans blessure)' if part=='blesse' else 'Avant (il s’écrase à plat)' if part=='tour' else 'Avant (planche validée)').replace('/*FONTS*/',fonts).replace('/*TITRE*/',{'p1':'Phase I · les Frères de givre','p2':'Phase II · la Sentinelle','p3':'Phase III · le Scribe et le Grand Blanc','cines':'Intro et outro','scribe':'le Scribe de givre, version 2','blesse':'les blessures du Grand Blanc','tour':'le demi-tour du Grand Blanc'}[part]).replace('/*INTRO*/',own(part+'.txt')).replace('/*MESURES*/',tab()).replace('/*JS*/',MUS+own('plx.js')+js+own('lecture.js'))
out=pathlib.Path(sys.argv[3]) if len(sys.argv)>3 else H.parent/f'c4-{part}-da.html'
out.write_text(page,encoding='utf-8');print(out,len(page.encode()))
