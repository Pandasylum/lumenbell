#!/usr/bin/env python3
"""Planche des esprits des anciens Veilleurs (final du C7). Usage : python3 build-esprits.py [sortie]. Même page que la partie 3 : build.py n'est pas touché."""
import sys,pathlib
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent
B={'__file__':str(H/'build.py'),'__name__':'p3'};exec(compile((H/'build.py').read_text(encoding='utf-8'),'p3','exec'),B)
un,own=B['un'],B['own']
def fantomes(js):  # le dessin nu du fantôme : la cape à part, sans sa flamme de portrait, et l'endroit exact de la tête et de l'arme
    js=un(js,"etoffe(c,[tomb(-40*L,-6,-52*L,0)","if(o.que!=='nu')etoffe(c,[tomb(-40*L,-6,-52*L,0)")
    js=un(js,"seed:31+i,v:u=>.36-.1*u,pt:0,f:.9});","seed:31+i,v:u=>.36-.1*u,pt:0,f:.9});if(o.que==='cape')return{};")
    js=un(js,"if(p.vifT)p.vifT(c,t,0);c.restore();","if(o.surT)o.surT(c);else if(p.vifT)p.vifT(c,t,0);c.restore();")
    js=un(js,"  rep(()=>{if(i===3){/* le col","  if(o.que==='bras'){const h=p.hp,bA=brasArme(i,P);rep(()=>{PO.manche(c,bA);if(o.surA)o.surA(c);p.hp=()=>[P.x,P.y,P.a];if(i===3)PO.plume(c,P.x-3*C(P.a),P.y+5,-1.12+P.a,66,7.5,.86);else p.arme(c,t,0);p.hp=h;PO.avant(c,bA)});return{}}\n  rep(()=>{if(i===3){/* le col")
    js=un(js,"const arme=()=>{const h=p.hp,","const arme=()=>{if(o.surA)o.surA(c);const h=p.hp,")
    return un(js,"return{fantome,sort,toile,K,SOL,N,init(){}}})();","return{fantome,sort,toile,dessin,G,Gk,K,SOL,N,init(){}}})();\nconst FA7=FA;")
def script():
    js=fantomes(B['script'](3));k=js.index("const PLANS=[{g:'1. La paume'");e=js.index("return{SONS:IMP_.SONS,plans:PLANS",k)
    # les toiles relues point par point restent en mémoire centrale : pas d'aller-retour avec la carte graphique
    js=un(js,"q.g=q.e.getContext('2d')}if(q.e.width<W","q.g=q.e.getContext('2d',n.startsWith('e7-')?{willReadFrequently:true}:undefined)}if(q.e.width<W")
    # l'aidant de l'attaque 1 : le corps du monstre laisse la place à l'esprit
    i=js.index(' const colosse=(c,t,a)=>{if(rate||t<b.t1-1.3)return;');z=js.index('\n',i);js=js[:i]+' const colosse=(c,t,a)=>{if(rate)return;E7.colosse(c,t-h,a,{libre:1})};'+js[z:];k=js.index("const PLANS=[{g:'1. La paume'");e=js.index("return{SONS:IMP_.SONS,plans:PLANS",k)
    return js[:k]+own('esprits7.js')+'\n'+own('esprits-plans.js')+'\n'+js[e:]
if __name__=='__main__':
    out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c7-esprits-final.html'
    js=script();page=(B['P2']/'page.html').read_text(encoding='utf-8').replace('Chapitre VII · Le Premier','Chapitre VII · Les esprits du final')
    js=un(js,'PR.init();ARM.init();','PO.init();PR.init();ARM.init();');page=page.replace('/*BRUITS*/','{}').replace('/*FONTS*/',B['rd']('build/fonts.css')).replace('/*VOIX*/','').replace('/*MUS*/','').replace('/*JS*/',js,1)
    out.write_text(page,encoding='utf-8');print(out,out.stat().st_size)
