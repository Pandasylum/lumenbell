#!/usr/bin/env python3
"""Les images clés des cinq autres salles (cles.js). Usage : python3 build_cles.py salle sortie.html ; la page se fige à C6B.U après le départ du contre."""
import sys,pathlib,importlib.util
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;CB=H.parent/'src-c7-montee-combos';sys.path.insert(0,str(H));import crochets
N,OUT=sys.argv[1:3];sys.argv=[sys.argv[0],OUT,'--salle',N,'--muet']
sp=importlib.util.spec_from_file_location('combos',CB/'build.py');C=importlib.util.module_from_spec(sp);sp.loader.exec_module(C)
js=crochets.pose(C.js,C.un)
i=js.index((CB/'suite6.js').read_text(encoding='utf-8').split('\n',1)[0]);js=js[:i]+(H.parents[2]/'shared/js/33-chaine.js').read_text(encoding='utf-8')+'\n'+(H/'cles.js').read_text(encoding='utf-8')+js[i:]
js=C.un(js,"return{plans:PLANS,","return{version:()=>{},plans:PLANS,")
pathlib.Path(OUT).write_text(C.page().replace('/*FONTS*/',C.M.rd('build/fonts.css')).replace('/*SONS*/null','null',1).replace('/*CUITES*/',C.cuites(),1).replace('/*JS*/',js,1),encoding='utf-8')
