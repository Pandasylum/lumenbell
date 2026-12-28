#!/usr/bin/env python3
"""Planche des contres finaux de la montée (C7, phase I). Usage : python3 build.py [sortie] [--muet]. Un géant par bouton, avant et après.
Reprend la page des combos (src-c7-montee-combos) telle quelle ; les crochets posés ici ne servent qu'à cette page."""
import sys,pathlib,importlib.util
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;CB=H.parent/'src-c7-montee-combos';RD=H.parents[2]
sys.path.insert(0,str(H));import crochets,page as PG
sys.argv+=['--salle','6']
sp=importlib.util.spec_from_file_location('combos',CB/'build.py');C=importlib.util.module_from_spec(sp);sp.loader.exec_module(C)
un=C.un;js=C.js
import salle as SAL
js=SAL.mort6(js,un)
js=crochets.pose(js,un)
i=js.index((CB/'suite6.js').read_text(encoding='utf-8').split('\n',1)[0]);js=js[:i]+(RD/'shared/js/33-chaine.js').read_text(encoding='utf-8')+'\n'+(H/'moule.js').read_text(encoding='utf-8')+(H/'contre6.js').read_text(encoding='utf-8')+js[i:]
js=un(js,"return{plans:PLANS,","return{version:n=>GS.version(n),noms:(I=>[[0,I.touche,'Il lance'],[I.touche,I.arme,'La chaîne le retient'],[I.arme,I.verre,'Il l’abat'],[I.verre,I.gel,'L’or le fend'],[I.gel,I.arrache,'Il se fige'],[I.arrache,I.part,'Il éclate'],[I.part,I.fin,'Ses lueurs viennent à nous']])(C6B.I),plans:PLANS,")
C.js=js
if __name__=='__main__':
    A=[a for a in sys.argv[1:] if a[0]!='-' and a!='6'];out=pathlib.Path(A[0]) if A else H.parent/'c7-contres-finaux.html'
    from salle import salle
    muet=['--muet'] if '--muet' in sys.argv else []
    F=PG.Pages()
    for nom,(C_,js_) in [('Dragon',(C,js)),('Colosse',salle(1,*muet)),('Ancien',salle(2,*muet)),('Cerf',salle(3,*muet)),('Scribe',salle(4,*muet)),('Désenchaînée',salle(5,*muet))]:
        F.scene(nom,C_.page(),un,{'/*FONTS*/':C_.M.rd('build/fonts.css'),'/*SONS*/null':C_.sons(),'/*CUITES*/':C_.cuites(),'/*JS*/':js_})
    out.write_text(F.page(),encoding='utf-8');print(out,out.stat().st_size)
