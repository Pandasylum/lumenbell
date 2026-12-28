#!/usr/bin/env python3
"""C7, les films : porte dans le jeu l'intro et l'entrée de la phase I animées (docs/planches/src-c7-films), sans les recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_films.py
Assemble le dessin (build.py --code), n'en garde que ce que les plans appellent (tools/c7_arbre.js) et écrit chapters/ch7-the-first-bell/src/js/62-films-dessin.js. Les vues du hall et les pièces de la brèche sont copiées dans images/ (film-*.webp).
C7F est une fonction : 80-cine.js la construit quand un film commence et la lâche quand il finit, avec tous ses calques.
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer."""
import sys,subprocess,pathlib,tempfile,re,shutil
from c7_attaches import attaches
R=pathlib.Path(__file__).resolve().parents[1];C7=R/'chapters/ch7-the-first-bell';S=R/'docs/planches/src-c7-films';T=pathlib.Path(tempfile.mkdtemp())
def un(s,x,y,n=1):
    assert s.count(x)==n,(s.count(x),x[:90]);return s.replace(x,y)
subprocess.run([sys.executable,S/'build.py',str(R),str(T/'code.js'),'--code'],check=True)
js=(T/'code.js').read_text(encoding='utf-8')
# le tableau du Colosse et ce qui passe devant lui : ceux de la montée, déjà dans la page (c7_montee.py, MOT.HALL)
js=un(js,"FA.toile(c,0,S1.CA,t,{la:1,lum:ev})","C7M.HALL.toile(c,t,ev)");js=un(js,"S1.devant(c)};\n if(zp<100)","C7M.HALL.devant(c)};\n if(zp<100)")
# les images : données par le jeu (IM : nom -> image), la dernière vue du hall est la salle 1 elle-même
i=js.index("async function pret(){if(VUES||");k=js.index("\n",i)
js=js[:i]+"async function pret(){C7M.HALL.prepare();for(const n in IM)if(n.startsWith('m6')&&!I6[n])I6[n]=PI6[n]?nuit6(IM[n],n):IM[n];VUES=CLE.map((_,i)=>IM['c'+String(i).padStart(2,'0')])}"+js[k:]
i=js.index("charge4=()=>Promise.all(");k=js.index("toile(m.width,m.height,1,c=>{",i);j=js.index("}):m;r()",k)
js=js[:i]+"nuit6=(m,k)=>"+js[k:j]+"})"+js[js.index(";",js.index("m.src=PIECES[k]",j)):]
js=un(js,"partager:[[F1.d,fin1],[F2.d,fin2],[F3.d,fin3],[F3B.d,fin3b],[F4.d,fin4],[F5.d,fin5],[F6.d,fin6]]","")
i=js.index("const PL=(window.FILM7");js=js[:i]+js[js.index("\n",i):]
i=js.index("return{loc:s=>eval(s),plans:PL,prepare,oublie,bati,CA,CLE,pret,get B(){return B}}})();");js=js[:i]+"return{films:FILMS,bati,pret,prepare,oublie}})();\nconst APPELS=()=>[I7.films,I7.bati,I7.pret,I7.prepare,I7.oublie];\n"
js=js.replace("const loc=s=>eval(s);","").replace("return{loc,image,margelle","return{image,margelle")
# le titre est écrit par le film du jeu (80-cine.js)
i=js.index(" LB.title(c,t,.7,{col:LB.CH_COL[7]");js=js[:i]+js[js.index("})",i)+2:]
# chaque calque est noté : le film fini, tous sont rendus
js=js.replace("LB.cacheLayer(","CAL(").replace("document.createElement('canvas')","NEUF()")
js="const LC=[],CAL=(...a)=>{const e=TARD(...a);LC.push(e);return e},NEUF=()=>{const e=document.createElement('canvas');LC.push(e);return e},rends=()=>{for(const e of LC)LB.mem.zero(e);LC.length=0};\n"+js
# de la salle du sommet, seulement sa colonne
js=un(js,"init(o){FERME=o&&o.ferme?1:0;S7.init();K6.R.nuit=NB;Q.sol=plein(solo);Q.bati=plein(bati);Q.cadre=plein(cadre,1.4);Q.r=RAIS.map(lame)}","init(){K6.R.nuit=NB}")
js=un(js,"async function pret(){C7M.HALL.prepare();","async function pret(){C7M.HALL.prepare();SL.init();")
# les planches apportent six chapitres : ne reste que ce que les films nomment, de proche en proche. SANS : nommés par des peintres qu'aucun plan n'appelle (Premier, Umbryn, personnages du Chapitre VI)
(T/'tout.js').write_text(js,encoding='utf-8')
subprocess.run(['node','-e','''const fs=require('fs'),acorn=require(process.env.ACORN||'acorn'),[E,O,A,S]=process.argv.slice(1),{N,noms}=require(A),X=new Set(S.split(',')),t=fs.readFileSync(E,'utf8'),U=[];
for(const s of acorn.parse(t,{ecmaVersion:2022}).body)if(s.type==='VariableDeclaration')for(const d of s.declarations)U.push({n:noms(d.id),x:N(d),t:s.kind+' '+t.slice(d.start,d.end)+';'});else U.push({n:s.id?[s.id.name]:[],x:N(s),t:t.slice(s.start,s.end)});
const g=new Set(),v=["I7","rends","APPELS"];while(v.length){const x=v.pop();if(X.has(x))continue;for(const u of U)if(!g.has(u)&&(u.n.includes(x)||x==='BL'&&!u.n.length&&u.t.includes('BL.fente='))){g.add(u);for(const y of u.x)if(y[0]!=='.')v.push(y)}}
fs.writeFileSync(O,U.filter(u=>g.has(u)).map(u=>u.t).join('\\n'))''',T/'tout.js',T/'brut.js',R/'tools/c6_arbre.js','PR,MN,VH,ET,UM'],check=True)
out=C7/'src/js/62-films-dessin.js'
subprocess.run(['node',R/'tools/c7_arbre.js','--objet','C7FI','--titre',"les films : l'intro, l'entrée de la phase I",'--source','tools/c7_films.py','--planche','docs/planches/src-c7-films',T/'brut.js',out,'I7,rends,APPELS'],check=True)
s=out.read_text(encoding='utf-8');s=un(s,"const C7FI=(()=>{'use strict';","const C7FI=IM=>{'use strict';");assert s.rstrip().endswith('})();');s=s.rstrip()[:-5]+'};\n';out.write_text(attaches(s),encoding='utf-8')
for p in sorted((S/'pieces').glob('*.webp')):
    if re.fullmatch(r'c(?!25)\d\d|m6\w+',p.stem):shutil.copyfile(p,C7/'images'/('film-'+p.name))
