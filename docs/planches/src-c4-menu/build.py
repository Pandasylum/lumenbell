# Assemble la planche c4-menu.html (autonome) : menu du Chapitre IV (Frostbound) et aileron ajouté au plan 4 de l'intro, à valider avant tout code.
# Usage : python3 build.py [chemin du dépôt] [sortie]  (défaut /home/user/lumenbell). Lit le dépôt, ne l'écrit pas (sauf la sortie).
# Menu : vraie page de chapitre réduite au menu commun (LB.menu de shared/js/28-ui.js, page du C3 assemblée par build/assemble.py),
#   couleurs du C4 à la place de celles du C3, scène = scene.js (seul fichier neuf) sur le décor P1 et le Grand Blanc P3 des planches validées.
# Intro 4 : la planche validée c4-cines (src-c4-cines/build.py) avec l'aileron allumé (window.C4_FIN, éteint par défaut dans c4-cines.html).
import sys,pathlib,subprocess,html as H_
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell')
H=pathlib.Path(__file__).parent;P=R/'docs/planches'
sys.path.insert(0,str(R/'build'))
from assemble import parts
rd=lambda p:(R/p).read_text(encoding='utf-8')
# --- P1 et P3 dans leur portée (même découpe que src-c4-cines/build.py)
p1=(P/'src-c4-p1/main.js').read_text(encoding='utf-8')
p1=p1[:p1.index('let cur=0,lt=0')].replace("document.getElementById('cv')","document.createElement('canvas')")
p1+=(P/'src-c4-p1/decor-c1.js').read_text(encoding='utf-8')
p1+="\nbuild();SHOW_HUD=false;\nreturn{L,moonClouds,mist,midPlane,floorP,balVolume,POSTS,lampPost,gusts,hero,snow,VX,VY};"
p3m=(P/'src-c4-p3/main.js').read_text(encoding='utf-8');p3m=p3m[:p3m.index('/* ======================= lecture')]
p3=''.join((P/('src-c4-p3/'+f)).read_text(encoding='utf-8')+'\n' for f in ['decor.js','boss.js'])+p3m
p3+="\nreturn{shark,spine,BOSS_T};"
# --- palette du C4 pour les cadres « A · Estampe » (seules ces couleurs changent d'un chapitre à l'autre)
PAL4='--acc:#9fd2f0;--sky:#14283a;--night:#060b11;--matter:#1a2733;--lis:#cfe6f5;--ink:#0a1622;'
CH4="""const CHAPTER={n:4,id:'ch4',title:'Frostbound',color:'#9fd2f0',color2:'#d6ecf8',rgb:'159,210,240',
  menu:{bg:'#05080d',glowA:.3,titleA:.4,particles:'spray',t:{glowMin:.5}},
  trial:{name:()=>LB._('Trial by Frost','Épreuve du givre')},player:()=>LB._('The Watcher','Le Veilleur'),help:{},
  trialOpen:()=>true,endSeen:()=>false,best:()=>0,fmt:t=>t};
const W=960,H=540;
"""
P_=parts('ch3-hollow-roots')
keep=''.join(t for n,t in P_ if (n.startswith('chapters/ch3-hollow-roots/src/page/') and not n.endswith('end.html')) or n.startswith('shared/') or n.endswith('00-open.js'))
end=[t for n,t in P_ if n.endswith('end.html')][0]
keep=keep.replace('<title>LumenBell · Hollow Roots</title>','<title>LumenBell · Frostbound</title>').replace('<h1>Hollow Roots</h1>','<h1>Frostbound</h1>')
keep=keep.replace('--acc:#8fbf5a;--sky:#16301f;--night:#070d08;--matter:#1d2a1c;--lis:#cfe7a8;--ink:#0c1a0a;',PAL4).replace('--acc2:#e6f5c4;','--acc2:#e2f3fc;').replace('--teal:#8fbf5a;','--teal:#9fd2f0;')
assert PAL4 in keep
keep=keep.replace('<style>','<style>\n'+rd('build/fonts.css')+'\n',1)
js=CH4+"LB.lang.cur=LB.lang.cur||'fr';\nconst P1=(()=>{\n"+p1+"\n})();\nconst P3=(()=>{\n"+p3+"\n})();\n"+(H/'scene.js').read_text(encoding='utf-8')
js+="""LB.menu.mount(CHAPTER,{onDiff:()=>{},onIntro:()=>{},onOutro:()=>{},onResume:()=>{},onLang:()=>{}});LB.menu.show(false);
"""
menu=keep+js+'\n})();\n'+end
# --- intro 4 : la planche des cinés, aileron allumé
tmp=H/'_cines.html'
subprocess.run([sys.executable,str(P/'src-c4-cines/build.py'),str(R),str(tmp)],check=True,stdout=subprocess.DEVNULL)
cines=tmp.read_text(encoding='utf-8').replace('<script>','<script>window.C4_FIN=true;</script><script>',1);tmp.unlink()
page=(H/'page.html').read_text(encoding='utf-8').replace('/*MENU*/',H_.escape(menu,quote=True)).replace('/*CINES*/',H_.escape(cines,quote=True))
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else P/'c4-menu.html'
out.write_text(page,encoding='utf-8');print(out,len(page))
