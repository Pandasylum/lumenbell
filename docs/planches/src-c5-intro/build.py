#!/usr/bin/env python3
"""Planche C5, intro et outro. Usage : python3 build.py [sortie] [--sans-son].
Reprend tout ce que lit src-c5-cines (personnages, décors, fins), le dernier plan de l'outro du C4 (code du jeu) et la tour VI des films du C6, chacun dans sa boîte, sans rien recopier. Textes : docs/decisions/2026-12-22-lore-c5.md, mot pour mot."""
import sys,pathlib,base64,re
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];C=H.parent/'src-c5-cines'
rd=lambda p:pathlib.Path(p).read_text(encoding='utf-8')
arg=[a for a in sys.argv[1:] if not a.startswith('--')]
# même base que les cinématiques de phase : on reprend sa liste de fichiers
src=rd(C/'build.py');g={'__file__':str(C/'build.py')};exec(src[:src.index("son='{}'")],g);js=g['js'];js=js[:js.rindex('return{init')]
c4=R/'chapters/ch4-frostbound/src/js'
# le dernier plan du C4 tel que validé ici, sans l'habillage ajouté depuis dans le jeu (il demande toute l'intro du C4)
fin4=rd(c4/'83-cine-outro.js').split('/* ---------- outro, version spectacle')[0]+'return[0,0,0,o4]})();'
boite4="LB.ailes=LB.ailes||{X:160,Y:0};const C4=(()=>{const P1D={Q:{vig:VIG}},SFX={};"+'\n'.join(rd(c4/f) for f in ['05-outils.js','08-matieres.js','09-givre.js','80-cine-tables.js','81-cine-tour.js'])+'\n'+fin4+"\nreturn{plan:FO[3],T:CT4.o4,piste}})();\n"
P6=H.parent/'src-c6-persos';S6=H.parent/'src-c6-scenes'
boite6=rd(R/'shared/js/33-laiton.js')+"\nconst C6=(()=>{"+'\n'.join(rd(P6/f) for f in ('kit6.js','blessures.js','etoffes.js','vharos.js','nocthrys.js','monstre.js'))+'\n'+rd(S6/'bati6.js')+'\n'+rd(S6/'decors6.js')+'\n'+rd(S6/'films.js').split('function initFilms()')[0]+"\nreturn{D6,VH,loin,loinAv,phare,feux,lueur,plein,TX,TY,porte:D6.porte,ogive:B6.ogive,init(){VH.init();D6.init()}}})();\n"
js+="const VIG=LB.cacheLayer(1300,540,c=>{const g=c.createRadialGradient(650,250,260,650,270,760);g.addColorStop(0,'rgba(6,8,16,0)');g.addColorStop(1,'rgba(6,8,16,.62)');c.fillStyle=g;c.fillRect(0,0,1300,540)},{jet:true,k:.5});LB.CH_COL[6]='#bb8bff';\n"+boite4+boite6+rd(H/'exterieur.js')+'\n'+rd(H/'films5.js')+"\n})();\n"
son='{}'
if '--sans-son' not in sys.argv:
    son='{'+','.join('"%s":"data:audio/mpeg;base64,%s"'%(f.stem,base64.b64encode(f.read_bytes()).decode()) for f in sorted((H/'son').glob('*.mp3')))+'}'
out=pathlib.Path(arg[0]) if arg else H.parent/'c5-intro-outro.html'
out.write_text(rd(H/'page.html').replace('/*FONTS*/',rd(R/'build/fonts.css')).replace('/*JS*/',js,1).replace('/*SON*/{}',son,1),encoding='utf-8');print(out,out.stat().st_size)
