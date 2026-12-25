# Assemble la planche menus-c5-c7.html (autonome) : menus des Chapitres V, VI, VII et éléments des tours du Hub. À valider avant tout code.
# Usage : python3 build.py [dépôt] [sortie] ; [dépôt] --menus <dossier> écrit les trois menus seuls, [dépôt] --hub <page> le Hub seul (contrôles). Musiques validées : son/ (mono 64 kb/s).
# Menu : vraie page du C4 (build/assemble.py) réduite au menu commun (LB.menu), couleurs du chapitre ; scène = scene5/6/7.js sur les décors et personnages des planches validées.
import sys,pathlib,base64,gzip,subprocess,tempfile
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else H.parents[2]);P=R/'docs/planches'
sys.path.insert(0,str(R/'build'))
from assemble import parts
rd=lambda p:(R/p).read_text(encoding='utf-8')
CH={5:dict(id='ch5',t='Ashen Vigil',src=('src-c5-decors/build.py',),fin='const {GY}=D5,F={};',grain=('224,228,232','#e4e8ea'),col='#c9ced3',col2='#f0f3f5',rgb='201,206,211',bg='#07080a',
      pal='--acc:#c9ced3;--sky:#23282e;--night:#08090b;--matter:#23272c;--lis:#eef1f3;--ink:#14171a;',acc2='#f0f3f5',trial=('Trial by Ash','Épreuve de la cendre')),
    6:dict(id='ch6',t='The Breach',src=('src-c6-scenes/build.py','decors'),fin='const {GY}=D6;const veil=',grain=('187,139,255','#dcc2ff'),col='#bb8bff',col2='#e6d2ff',rgb='187,139,255',bg='#08050f',
      pal='--acc:#bb8bff;--sky:#24163f;--night:#0a0614;--matter:#241a38;--lis:#e6d2ff;--ink:#150a26;',acc2='#eadcff',trial=('Trial by Shadow',"Épreuve de l'ombre")),
    7:dict(id='ch7',t='The First Bell',src=('src-c7-premier/build.py','sommet'),fin='const {cl,ez,lp,rn}=K6,GY=452,S_=1.180;',grain=('255,244,220','#fff6e2'),col='#ffffff',col2='#fff3dc',rgb='255,255,255',bg='#080a18',
      pal='--acc:#f4eee2;--sky:#1c2550;--night:#090c1e;--matter:#1c2344;--lis:#fffaf0;--ink:#12162e;',acc2='#ffffff',trial=('Trial by Light','Épreuve de la lumière'))}
def biblio(c):
    """Dessins validés du chapitre, repris de sa planche : tout ce qui suit la partie commune et précède ses vues."""
    with tempfile.TemporaryDirectory() as d:
        o=pathlib.Path(d)/'p.html';subprocess.run([sys.executable,str(P/c['src'][0]),*c['src'][1:],str(o)],check=True,stdout=subprocess.DEVNULL);s=o.read_text(encoding='utf-8')
    a=s.index("LB.lang.cur='fr';LB.motion=") if "LB.lang.cur='fr';LB.motion=" in s else s.index("LB.prep={actif:()=>false};LB.lang.cur='fr'")
    s=s[s.index('\n',a)+1:];assert s.count(c['fin'])==1;s=s[:s.index(c['fin'])]
    return s[:s.rindex('\n')+1] if not s.endswith('\n') else s
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:90]);return s.replace(a,b)
def menu(n):
    c=CH[n];Q=parts('ch4-frostbound');k=''.join(t for m,t in Q if ('/src/page/' in m and not m.endswith('end.html')) or m.startswith('shared/') or m.endswith('00-open.js'));fin=[t for m,t in Q if m.endswith('end.html')][0]
    k=k.replace('Frostbound',c['t']);k=rep(k,'--acc:#9fd2f0;--sky:#14283a;--night:#060b11;--matter:#1a2733;--lis:#cfe6f5;--ink:#0a1622;',c['pal']);k=rep(k,'--acc2:#e2f3fc;','--acc2:%s;'%c['acc2']);k=rep(k,'--teal:#9fd2f0;','--teal:%s;'%c['col'])
    k=k.replace('<style>','<style>\n'+rd('build/fonts.css')+'\n',1);L=biblio(c)
    # le décor remonte de 44 pour que le Veilleur du menu (pieds à 412) soit posé sur la dalle comme en jeu (pieds à 452) : le sol est peint 60 plus bas
    if n in (5,6):L=rep(L,'W=960,H=540,GY=452,AI=170;K4.R.pc5' if n==5 else 'W=960,H=540,GY=452,AI=170,F={}',('W=960,H=600,GY=452,AI=170;K4.R.pc5' if n==5 else 'W=960,H=600,GY=452,AI=170,F={}'))
    if n==5:L=rep(L,'[-104,540],[-AI,540]],.0)','[-104,600],[-AI,600]],.0)')
    if n==6:L=rep(L,'[[x,545],[x,540-h],[x+w,540-h],[x+w,545]]','[[x,600],[x,584-h],[x+w,584-h],[x+w,600]]');L=L.replace('lg(c,0,470,0,540,','lg(c,0,470,0,590,').replace('fillRect(-AI,470,1300,70)','fillRect(-AI,470,1300,130)')
    if n==7:
        L=rep(L,"plein=(f,k)=>LB.cacheLayer(960+2*AI,680,c=>{c.translate(AI,140);f(c)},{jet:true,k:Math.min(LB.dpr,k||1.7)}),met=(c,L)=>c.drawImage(L,-AI,-140,960+2*AI,680)","plein=(f,k)=>LB.cacheLayer(960+2*AI,740,c=>{c.translate(AI,140);f(c)},{jet:true,k:Math.min(LB.dpr,k||1.7)}),met=(c,L)=>c.drawImage(L,-AI,-140,960+2*AI,740)")
        L=rep(L,"c.fillRect(-AI,404,1300,140);const q=rn(17)","c.fillRect(-AI,404,1300,200);const q=rn(17)");L=rep(L,"c.rect(-AI,-140,1300,680);c.clip();/* parallaxe","c.rect(-AI,-140,1300,740);c.clip();/* parallaxe")
        L=rep(L,"lg(c,0,488,0,540,","lg(c,0,488,0,590,");L=rep(L,"c.fillRect(-AI,488,1300,54)","c.fillRect(-AI,488,1300,112)")
        for a,b in (("{const A=og(9,8);","if(0){const A=og(9,8);"),("for(const [e,a] of [[7,.22],[4,.3],[0,.4]])","for(const [e,a] of [])"),("{const a=[npt(P7X-S+8,","if(0){const a=[npt(P7X-S+8,"),("bo=(x0,x1,h0,h1,p,v)=>{","bo=(x0,x1,h0,h1,p,v)=>{return;")):L=rep(L,a,b)   # menu : l'alcôve reste un mur nu, sans la place du septième portrait
        L=rep(L,"if(FERME)filets(c,t,","if(o&&o.vide);else if(FERME)filets(c,t,")   # menu : aucun fil ne dépasse de la dalle
        L=rep(L,"g.addColorStop(1,'rgba(8,7,22,.55)');c.fillStyle=g;c.fillRect(-AI,-140,1300,680)},","g.addColorStop(1,'rgba(8,7,22,.55)');c.fillStyle=g;c.fillRect(-AI,-140,1300,740)},")
    if n==6:
        e=(P/'src-c6-sorts/envol6.js').read_text(encoding='utf-8');e=e[e.index('const FACE6='):e.index('/* ---- le corps ---- */')]   # la tête de Nocthrys vue de face, sans le corps
        L+=e+"return{tete,init(){Q.crane||Object.assign(Q,{crane:crane(),arcade:arcade(),mufle:mufle(),crocsH:crocsH(),crocsB:crocsB(),mach:machoire()})}}})();\n"
    return k+"""LB.lang.cur='fr';LB.CH_COL[6]='#bb8bff';LB.CH_COL[7]='#ffffff';LB.DA_T.max=60;LB.dpr=%s;
const CHAPTER={n:%d,id:'%s',title:'%s',lieux:n=>'',color:'%s',color2:'%s',rgb:'%s',menu:{bg:'%s',glowA:.3,titleA:.4,particles:'spray',t:{glowMin:.5,spray:Object.assign({},LB.MENU_T.spray,{col:'%s',glow:'0 0 6px 1px rgba(%s,.5)'})}},trial:{name:()=>LB._('%s',"%s")},player:()=>LB._('The Watcher','Le Veilleur'),help:{},trialOpen:()=>true,endSeen:()=>false,best:()=>0,fmt:t=>t};
"""%('Math.max(2,LB.dpr||1)' if n==7 else 'LB.dpr',n,c['id'],c['t'],c['col'],c['col2'],c['rgb'],c['bg'],c['grain'][1],c['grain'][0],*c['trial'])+L+(H/'commun.js').read_text(encoding='utf-8')+(H/('scene%d.js'%n)).read_text(encoding='utf-8')+"document.head.insertAdjacentHTML('beforeend','<style>body #menu.ov.menu #mphM#mphM{grid-template-columns:1fr 1fr 1fr 1.7fr}body #menu.ov.menu #mphM#mphM [data-diff=trial]{padding-inline:clamp(12px,1.5vw,22px)}</style>');\nLB.menu.mount(CHAPTER,{onDiff:()=>{},onIntro:()=>{},onOutro:()=>{},onResume:()=>{},onLang:()=>{}});LB.menu.show(false);\n})();\n"+fin
if len(sys.argv)>3 and sys.argv[2]=='--menus':
    o=pathlib.Path(sys.argv[3])
    for n in ([int(x) for x in sys.argv[4]] if len(sys.argv)>4 else CH):(o/('menu%d.html'%n)).write_text(menu(n),encoding='utf-8')
    sys.exit()

def hub():
    """Le vrai Hub (site/index.html), avec la septième tour de sa planche validée (src-hub-septieme) et les éléments des tours IV à VII (elements.js)."""
    with tempfile.TemporaryDirectory() as d:
        o=pathlib.Path(d)/'hub.html';subprocess.run([sys.executable,str(P/'src-hub-septieme/build.py'),str(R),str(o)],check=True,stdout=subprocess.DEVNULL);s=o.read_text(encoding='utf-8')
    s=rep(s,"function vfxBase(){",(H/'elements.js').read_text(encoding='utf-8')+"function vfxBase(){")
    s=rep(s,"else if(el==='ronce'&&f>.01){","else if(EL_FN[el]&&f>.01){const q=t0.x;t0.x=x;try{EL_FN[el](c,t0,f,{porte:new Path2D(PORTE),cloche:()=>clocheD(c,0,0,1,n,on)})}finally{t0.x=q}}else if(el==='ronce'&&f>.01){")
    # tour III, défaut du Hub en ligne : deux cloches l'une sur l'autre et une fausse fenêtre allumée (repères d'avant le nouveau dessin des tours). Corrigé ici, à reporter dans le jeu
    a=s.index("function elRonce(c,t,f){");b=s.index("function elGivre(c,t,f,B_)");q=s[a:b].replace("function elRonce(c,t,f){","function elRonce(c,t,f,B_){",1).replace("P.win","B_.porte");q=rep(q,"c.globalAlpha=.5*k;c.fillStyle='#b9cf5a';c.fill(P.slit);c.globalAlpha=1;","");q=rep(q,"elBell(c,n,'#0d120a');","B_.cloche();");s=s[:a]+q+s[b:]
    s=rep(s,"try{elRonce(c,t0,f)}finally","try{elRonce(c,t0,f,{porte:new Path2D(PORTE),cloche:()=>clocheD(c,0,0,1,n,on)})}finally")
    s=rep(s,"if(i===6){septieme(c,par(geo.towers[6]));continue}","if(i===6){const t7=geo.towers[6],f7=RV.out&&!RV.on?vfxF(7,shown[7]):0,q=t7.x;if(f7>.01){t7.x=q+par(t7);elLumiere(c,t7,f7,0);t7.x=q}septieme(c,par(t7));if(f7>.01){t7.x=q+par(t7);elLumiere(c,t7,f7,1);t7.x=q}continue}")
    s=rep(s,"ajoute([x-44*s,y-222*s,x+44*s,y-70*s])","ajoute(n===7?[x-120*s,y-420*s,x+120*s,y-150*s]:n>3?[x-84*s,y-246*s,x+84*s,y+22*s]:[x-44*s,y-222*s,x+44*s,y-70*s])")   # les éléments neufs débordent plus : zone repeinte à leur taille
    s=rep(s,"PLN.ouvre=n=>open(n);","PLN.ouvre=n=>open(n);PLN.souffre=(n,plein)=>{$('gate').hidden=true;PLN.fini=n-1;for(const o of [vfx.react,vfx.wire,vfx.wireDone,vfx.fAt])for(const q in o)delete o[q];vfx.spark=null;vfx.enter=null;RV.poser(n===7);vfx.idle=T-(plein?40:0);vfx.next=plein?3:0;PLN.n=n};PLN.tour=n=>{const t=geo.towers[n-1];return{x:t.x,y:t.y,s:t.s,W,H}};PLN.fige=t=>{T=t;HB.draw()};")
    return s
if len(sys.argv)>3 and sys.argv[2]=='--hub':pathlib.Path(sys.argv[3]).write_text(hub(),encoding='utf-8');sys.exit()
gz=lambda t:base64.b64encode(gzip.compress(t.encode(),9,mtime=0)).decode();b64=lambda f:base64.b64encode(f.read_bytes()).decode()
page=(H/'page.html').read_text(encoding='utf-8')
donnees='const PAGES={%s};const SONS={%s};'%(','.join(['%s:"%s"'%(n,gz(menu(n))) for n in CH]+['hub:"%s"'%gz(hub())]),','.join('%d:"%s"'%(n,b64(H/('son/c%d-menu.mp3'%n))) for n in CH))
page=rep(page,'/*DONNEES*/',donnees)
for k in ('c1','c4'):page=rep(page,'/*IMG-%s*/'%k,'data:image/jpeg;base64,'+b64(H/('images/%s.jpg'%k)))
o=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else P/'menus-c5-c7.html';o.write_text(page,encoding='utf-8');print(o,len(page))
