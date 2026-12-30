#!/usr/bin/env python3
"""C7, les films : porte dans le jeu l'intro, l'entrée de la phase I et les trois fins animées (docs/planches/src-c7-films), sans les recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_films.py
Assemble le dessin (build.py --code), n'en garde que ce que les plans appellent (tools/c7_arbre.js) et écrit chapters/ch7-the-first-bell/src/js/62-films-dessin.js. Les vues du hall et les pièces de la brèche sont copiées dans images/ (film-*.webp).
C7FI est une fonction : 80-cine.js la construit quand un film commence et la lâche quand il finit, avec tous ses calques.
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer."""
import sys,subprocess,pathlib,tempfile,re,shutil
from c7_attaches import attaches
from c7_commun import commun
R=pathlib.Path(__file__).resolve().parents[1];C7=R/'chapters/ch7-the-first-bell';S=R/'docs/planches/src-c7-films';T=pathlib.Path(tempfile.mkdtemp())
def un(s,x,y,n=1):
    assert s.count(x)==n,(s.count(x),x[:90]);return s.replace(x,y)
subprocess.run([sys.executable,S/'build.py',str(R),str(T/'code.js'),'--code'],check=True)
js=(T/'code.js').read_text(encoding='utf-8')
# le tableau du Colosse et ce qui passe devant lui : ceux de la montée, déjà dans la page (c7_montee.py, MOT.HALL)
js=un(js,"FA.toile(c,0,S1.CA,t,{la:1,lum:ev})","C7M.HALL.toile(c,t,ev)");js=un(js,"S1.devant(c)};\n if(zp<100)","C7M.HALL.devant(c)};\n if(zp<100)")
# les images : données par le jeu (IM : nom -> image), la dernière vue du hall est la salle 1 elle-même
i=js.index("async function pret(){if(VUES||");k=js.index("\n",i)
js=js[:i]+"async function pret(){C7M.HALL.prepare();for(const n in IM)if(n.startsWith('m6')&&!I6[n])I6[n]=PI6[n]?nuit6(IM[n],n):IM[n];else if(/^[fb]/.test(n))IMF[n]=IM[n];VUES=CLE.map((_,i)=>IM['c'+String(i).padStart(2,'0')])}"+js[k:]
i=js.index("charge4=()=>Promise.all(");k=js.index("toile(m.width,m.height,1,c=>{",i);j=js.index("}):m;r()",k)
js=js[:i]+"nuit6=(m,k)=>"+js[k:j]+"})"+js[js.index(";",js.index("m.src=PIECES[k]",j)):]
i=js.index("const PL=(window.FILM7");js=js[:i]+js[js.index("\n",i):]
i=js.index("return{loc:s=>eval(s),plans:PL,prepare,oublie,bati,CA,CLE,pret,get B(){return B}}})();");js=js[:i]+"/* les six beffrois des autres tours, un par étape */function*tetes(){for(const [n] of SIX){const T=B.tt||(B.tt={});if(!T[n]){T[n]=tete6(n);yield}}}\n/* ce que les trois fins partagent, une pièce par étape : le sommet (dalles, fût, colonnes), puis le village du C2 (maisons, sapins) */function*commun(){if(!B.so){const sol=dalF();yield;const fut=futF();yield;const col=[];for(const [i,[,h]] of COLS.entries()){col.push(colS(i+3,h));yield}B.so={sol,fut,col}}for(const [n,,,,g] of MAI2.slice(0,8)){faces(n,g);yield}if(!B.hiver){const s=[];for(const k of [417,81,233,59]){s.push(sapN(k));yield}B.hiver={s}}}\nreturn{films:FILMS,fins,batiP,tetes,commun,pret,prepare,oublie}})();\nconst APPELS=()=>[I7.films,I7.fins,I7.batiP,I7.pret,I7.prepare,I7.oublie];\n"
js=js.replace("const loc=s=>eval(s);","").replace("return{loc,image,margelle","return{image,margelle")
# grands calques presque vides (nuages, porche, beffrois) : ne garder que ce qui est peint (rogne7, 08-images.js), même image
js,n=re.subn(r"(toile=\(l,h,q,f\)=>\{.*?return e\})([;,])",lambda m:m[1]+",toileR=(...a)=>rogne7(toile(...a),LC)"+m[2],js,count=1,flags=re.S);assert n==1
js=un(js,"f(c);e.l=l;e.h=h;return e}","f(c);e.l=l;e.h=h;LB.prep.peint(e);return e}")
for x in ['nuage=(ton,jour,f)=>toile(', 'plein=(ton,jour,f)=>toile(', 'gros=(e,ton,jour,f,fin)=>toile(', 'porche=(k)=>toile(', 'av=toile(BF.l', 'ar=toile(BF.l']:js=un(js,x,x.replace("toile(","toileR("))
# le titre est écrit par le film du jeu (80-cine.js)
i=js.index(" LB.title(c,t,.7,{col:LB.CH_COL[7]");js=js[:i]+js[js.index("})",i)+2:]
# chaque calque est noté : le film fini, tous sont rendus
js=un(js,"draw(c);e.w=w;e.h=h;return veille(e)};","draw(c);e.w=w;e.h=h;LC.push(e);return veille(e)};")
js=js.replace("LB.cacheLayer(","CAL(").replace("document.createElement('canvas')","NEUF()")
js="const LC=[],CAL=(...a)=>{const e=TARD(...a);LC.push(e);return e},NEUF=()=>{const e=document.createElement('canvas');LC.push(e);return e},rends=()=>{for(const e of LC)LB.mem.zero(e);LC.length=0};\n"+js
# les teintes que les portraits de l'escalier donnent à tous (bois, feu, page…) : leurs peintres ne viennent pas, elles si
i=js.index("Object.assign(R,{",js.index("const PO=(()=>"));js=un(js,"const I7=(()=>{","const I7=(()=>{Object.assign(K6.R,{"+js[i+len("Object.assign(R,{"):js.index("});",i)]+"});")
# de la salle du sommet, seulement sa colonne : dans les fins, elle est faite d'images (b2*)
js=un(js,"init(o){FERME=o&&o.ferme?1:0;S7.init();K6.R.nuit=NB;Q.sol=plein(solo);Q.bati=plein(bati);Q.cadre=plein(cadre,1.4);Q.r=RAIS.map(lame)}","init(){K6.R.nuit=NB}")
# du portrait qui tombe (Porter), seulement sa toile, son vernis et son cadre
i=js.index("function init(){F.ciel=plein(ciel);");k=js.index("F.toile=fondToile();",i);js=js[:i]+"function init(){"+js[k:]
js=un(js,"async function pret(){C7M","let FB=0;/* les fins : le Premier et la montagne, une seule fois */function fins(){if(FB)return;FB=1;PR.init();S7.init();IMF.f1montE=mont1(0);IMF.f1mont=mont1(1);[71,29,53].forEach((q,i)=>IMF['f1pic'+i]=mont1(null,q))}\nasync function pret(){C7M")
js=un(js,"async function pret(){C7M.HALL.prepare();","async function pret(){C7M.HALL.prepare();SL.init();")
# les planches apportent six chapitres : ne reste que ce que les films nomment, de proche en proche. SANS : nommés par des peintres qu'aucun plan n'appelle (Umbryn, personnages du Chapitre VI, les boss et les cinq autres salles de la montée)
js=commun(js,'bras','coeur','coupe')  # les pièces partagées avec le Chapitre VI : lues dans shared/
(T/'tout.js').write_text(js,encoding='utf-8')
subprocess.run(['node','-e','''const fs=require('fs'),acorn=require(process.env.ACORN||'acorn'),[E,O,A,S]=process.argv.slice(1),{N,noms}=require(A),X=new Set(S.split(',')),t=fs.readFileSync(E,'utf8'),U=[];
for(const s of acorn.parse(t,{ecmaVersion:2022}).body)if(s.type==='VariableDeclaration')for(const d of s.declarations)U.push({n:noms(d.id),x:N(d),t:s.kind+' '+t.slice(d.start,d.end)+';'});else U.push({n:s.id?[s.id.name]:[],x:N(s),t:t.slice(s.start,s.end)});
const g=new Set(),v=["I7","rends","APPELS"];while(v.length){const x=v.pop();if(X.has(x))continue;for(const u of U)if(!g.has(u)&&(u.n.includes(x)||x==='BL'&&!u.n.length&&u.t.includes('BL.fente='))){g.add(u);for(const y of u.x)if(y[0]!=='.')v.push(y)}}
fs.writeFileSync(O,U.filter(u=>g.has(u)).map(u=>u.t).join('\\n'))''',T/'tout.js',T/'brut.js',R/'tools/c6_arbre.js','VH,ET,UM,VI,SA,PO,FA'],check=True)
out=C7/'src/js/62-films-dessin.js'
subprocess.run(['node',R/'tools/c7_arbre.js','--objet','C7FI','--titre',"les films : l'intro, l'entrée de la phase I, les trois fins",'--source','tools/c7_films.py','--planche','docs/planches/src-c7-films',T/'brut.js',out,'I7,rends,APPELS'],check=True)
s=out.read_text(encoding='utf-8');s=un(s,"const C7FI=(()=>{'use strict';","const C7FI=IM=>{'use strict';");assert s.rstrip().endswith('})();');s=s.rstrip()[:-5]+'};\n';out.write_text(attaches(s),encoding='utf-8')
for p in sorted((S/'pieces').glob('*.webp')):
    if re.fullmatch(r'c(?!25)\d\d|m6\w+|f2\w+|f4t4|b2\w+',p.stem):shutil.copyfile(p,C7/'images'/('film-'+p.name))
subprocess.run(['node',R/'tools/c7_doublons.js'],check=True)  # ce que les fichiers du chapitre répètent : une seule copie, dans 09-pieces7.js
