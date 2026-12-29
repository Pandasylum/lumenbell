#!/usr/bin/env python3
"""C7, menu : porte dans le jeu le sommet vide validé (docs/planches/menus-c5-c7.html, sources src-menus-c5-c7), sans le recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_menu.py [--cuire]
Assemble la page du menu (build.py --menus), n'en garde que ce que la scène appelle (tools/c7_arbre.js) et écrit chapters/ch7-the-first-bell/src/js/60-menu-dessin.js. --cuire repeint aussi images/menu.webp (la salle) et menu-loin.webp (ciel, tours, nuages).
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer."""
import sys,subprocess,pathlib,tempfile
R=pathlib.Path(__file__).resolve().parents[1];C7=R/'chapters/ch7-the-first-bell';T=pathlib.Path(tempfile.mkdtemp())
def un(s,x,y,n=1):
    assert s.count(x)==n,(s.count(x),x[:90]);return s.replace(x,y)
subprocess.run([sys.executable,R/'docs/planches/src-menus-c5-c7/build.py',str(R),'--menus',str(T),'7'],check=True)
page=(T/'menu7.html').read_text(encoding='utf-8')
if '--cuire' in sys.argv:
    fin="document.head.insertAdjacentHTML('beforeend','<style>body #menu"
    (T/'cuire.html').write_text(un(page,fin,"window.PL={S7,SL,LB};"+fin),encoding='utf-8')
    subprocess.run(['node',R/'tools/c7_menu_cuire.js',T/'cuire.html',C7/'images'],check=True)
i=page.index("fmt:t=>t};\n",page.index("const CHAPTER={n:7"))+len("fmt:t=>t};\n");js=page[i:page.index("LB.menuScene('mScene',A=>{const {cl,ez,lp}=MENU7")]
# le décor est peint d'avance : ses peintres ne servent plus
i=js.index("function init(){F.ciel=plein(ciel);");k=js.index("return{init,fond,avant,",i);js=js[:i]+js[k:].replace("return{init,","return{",1)
js=un(js,"init(o){FERME=o&&o.ferme?1:0;S7.init();K6.R.nuit=NB;Q.sol=plein(solo);Q.bati=plein(bati);Q.cadre=plein(cadre,1.4);Q.r=RAIS.map(lame)}",
  "init(I){K6.R.nuit=NB;Object.assign(S7.F,I);Q.salle=I.salle;Q.r=RAIS.map(lame)},rends(){for(const e of Q.r||[])LB.mem.zero(e);Q.r=null;Q.salle=null;for(const n in S7.F){LB.mem.zero(S7.F[n]);delete S7.F[n]}}")
i=js.index("fond(c,t,s,o){c.fillStyle='#0a0e28'");k=js.index("/* le sommet avant l'Umbryn, prêt",i)
js=js[:i]+"fond(c,t){c.save();c.translate((SL.cx-480)*.16,0);S7.fond(c,t);lune(c,t);c.restore();c.drawImage(Q.salle,-AI,48,1300,542);logements(c,t,()=>0);voiles(c,t)},\n"+js[k:]
js=un(js,"o=o||{};met(c,F.ciel);","c.drawImage(F.ciel,-AI,40,1300,370);o=o||{};")
for n,y,h in (('n0','284-HN',164),('n1','322-HN',126),('n2','362-HN',86)):
    a=js.index("c.drawImage(F.%s,"%n);b=js.index(')',js.index("1500,",a));js=js[:a]+js[a:b].split("1500,")[0]+"1500,%d"%h+js[b:]
js=un(js,"met(c,F.tours)","c.drawImage(F.tours,-AI,236,1300,170)")
js=un(js,"if(FERME)devantTrou(c,t,SL.tir);","").replace("if(!pres)SL.cadre(c);","")   # le collier est dans la salle peinte, rien n'y bouge
# du Chapitre VI, seulement ses oiseaux et sa brume : le reste de ses décors ne suit pas
i=js.index("const vols=(c,t,x,y,n,s)=>");vols=js[i:js.index("};\n",i)+3]
js=js.replace("const SL=(()=>",vols+"const SL=(()=>",1).replace("D6.vols(","VOLS(").replace("D6.brume(","BRUME(").replace("const vols=(c,t,x,y,n,s)=>","const VOLS=(c,t,x,y,n,s)=>",2)
js=un(js,"const S7=(()=>","const BRUME=(c,y,h,a,off,rgb,s)=>LB.da.mist(c,y,h,rgb,a,off,s);const S7=(()=>")
# personnages et décors du Chapitre VI, Premier, Umbryn : ils arrivent avec la planche, rien au menu ne s'en sert
def ote(js,a,b):
    i=js.index(a);return js[:i]+js[js.index(b,i):]
for a,b in (('const BL=(()=>','/* ================= C7 · kit des planches'),('const MN=(()=>','/* ================= C7 · le sommet de la tour'),('const UM=(()=>','/* ================= C7 · la salle du sommet')):js=ote(js,a,b)
# la hampe des bannières : la dorure commune, dans le fer (sans effet quand le kit du C6 l'emploie déjà)
g=js.find("const galon=(c,L,w,v,r)=>{r=r||'laiton'")
if g>=0:js=js[:g]+"let LA_;const galon=(c,L,w,v,r)=>(LA_||(LA_=LB.laiton(T))).filet(c,L,w,v,r);"+js[js.index("\n",g):]
js+="\nconst APPELS=()=>[SL.init,SL.rends,SL.fond,SL.rais,SL.avant,SL.pj,MENU7.nuit,MENU7.veilleur,MENU7.place];\n"
(T/'brut.js').write_text(js,encoding='utf-8')
subprocess.run(['node',R/'tools/c7_arbre.js','--objet','C7N','--titre','le menu : le sommet vide sous la lune','--source','tools/c7_menu.py','--planche','docs/planches/src-menus-c5-c7',T/'brut.js',C7/'src/js/60-menu-dessin.js','SL,MENU7,APPELS'],check=True)
subprocess.run(['node',R/'tools/c7_doublons.js'],check=True)  # ce que les fichiers du chapitre répètent : une seule copie, dans 09-pieces7.js
