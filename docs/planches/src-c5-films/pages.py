#!/usr/bin/env python3
"""Pages à filmer du C5. Usage : python3 pages.py dossier. Écrit cines.html et intro.html : les mêmes dessins que c5-cines.html et c5-intro-outro.html, avec des calques plus fins (trop lourds pour un téléphone), sous la forme attendue par src-c6-scenes/filmer.js (PL.films, PL.draw(c, i, t, {lang}))."""
import sys,re,pathlib,subprocess
P=pathlib.Path(__file__).resolve().parent.parent;out=pathlib.Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
FIN="LB.finDecor=3;LB.dpr=3;";a_="LB.DA_T.max=80;";m_="kM=m=>Math.min(LB.dpr,m||2)"
for nom,src,suite in [('cines','src-c5-cines',"const window_PL={films:PF.liste.map((S,i)=>({g:S.g,lab:S.lab,d:PF.len(i),fr:NOTES[S.id][0],en:'',note:NOTES[S.id][1],son:S.son||[]})),draw:(c,i,t)=>PF.draw(c,i,t)};"),
 ('intro','src-c5-intro',"const window_PL={films:PF.films.map(({g,lab,d,fr,en,note})=>({g,lab,d,fr,en,note})),draw:(c,i,t,o)=>PF.draw(c,i,t,o)};")]:
    f=out/(nom+'.html');subprocess.check_call([sys.executable,str(P/src/'build.py'),str(f),'--sans-son'],stdout=subprocess.DEVNULL);s=f.read_text(encoding='utf-8')
    for x in (a_,m_): assert s.count(x)>=1,(nom,x)
    s=s.replace(a_,a_+FIN).replace(m_,"kM=m=>(m||2)*1.5")
    x="const PL=(()=>{'use strict';";assert s.count(x)==1;s=s.replace(x,x.replace('PL','PF',1))
    # la page de lecture est remplacée : il ne reste que le dessin
    i=s.index('(async()=>{const $=q=>document.querySelector(q)');j=s.index('</script>',i)
    s=s[:i]+"(async()=>{await Promise.all(['600','700','800'].map(w=>document.fonts.load(w+' 40px \"Alegreya SC\"'))).catch(()=>{});PF.init();"+suite+"window.PL=window_PL;window.etat=1})();\n"+s[j:]
    f.write_text(s,encoding='utf-8')
