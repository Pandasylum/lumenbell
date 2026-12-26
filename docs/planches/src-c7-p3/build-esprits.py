#!/usr/bin/env python3
"""Planche des esprits des anciens Veilleurs (final du C7). Usage : python3 build-esprits.py [sortie]. Même page que la partie 3 : build.py n'est pas touché."""
import sys,pathlib
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent
B={'__file__':str(H/'build.py'),'__name__':'p3'};exec(compile((H/'build.py').read_text(encoding='utf-8'),'p3','exec'),B)
un,own=B['un'],B['own']
AIDES=[("const al=s3(t,R-1.5,R-.5)*(1-s3(t,h+1.7,h+2.4));geantA(c,2,-6,GY-22,.92,al,t<R-.9?-1.25:t<R-.45?lp(-1.25,-.45,s3(t,R-.9,R-.45)):t<R?lp(-.45,-.2,w(t,R-.45,R)):Math.min((t-R)*1.3-.18,1.3),t,{te:.26})","E7.cerf(c,t-R,t,{chez:58,cible:E3()})"),
 ("const al=s3(t,g0-1.5,g0-.5)*(1-s3(t,h+1.6,h+2.3));geantA(c,3,-34,GY-26,.98,al,t<g0-.5?-1.25:t<g0?lp(-1.25,-.18,s3(t,g0-.5,g0)):t<h?lp(-.18,.02,w(t,g0,g0+.2)):Math.min(.02+(t-h),1.3),t,{pale:1,te:.3});","E7.scribe(c,t-g0,t,{chez:36,casse:h-g0});"),
 (" const DES=(c,t)=>{"," const DES=(c,t)=>{if(!rate)E7.desenchaine(c,t-h,t,{chez:44})};"),
 ("const chaine=(c,t,p)=>{","const chaine=(c,t,p)=>{if(!rate&&t<=hv)E7.enchaine(c,t-h,p,{chez:44})};"),
 (",DRA=(c,t)=>{",",DRA=(c,t)=>{if(!rate)E7.dragon(c,t-h+.12,t,{chez:44,pale:perdu?1:0})};"),
 ("A=[-60+250*L,GY-14-(perdu?200:240)*L]","A=E7.gueule(t-h+.12,{chez:44})"),
 # derrière nous et au rayon ultime : les esprits, plus les géants ; seul le Premier garde son dessin
 ("PL=[[5,56,-36,1.04],[2,160,-30,.68],[3,-140,-74,.92],[4,-18,-32,.68],[1,-134,-6,.44],[0,24,-8,.45],[6,-62,5,.58]]","PL=[[3,44,-72,.64],[4,-76,-60,.7],[5,-14,-84,.78],[1,164,-60,.56],[2,-134,-38,.74],[0,98,-48,.62],[6,-62,5,.58]]"),
 ("dessin(c,i,al,f,t){if(al<=0)return;const [k,x,y,s]=PL[i],","dessin(c,i,al,f,t){if(al<=0)return;if(PL[i][0]<6){const [k,x,y,s]=PL[i];E7.rang(c,k,HX+x,GY+y,s,al,f,t,[HX+60,GY-120]);return}const [k,x,y,s]=PL[i],"),
 (".4*(k===n?w(t,0,.9):1)","(k===n?w(t,0,.9):1)")]
def script():
    js=B['script'](3)
    # les aidants des attaques 2 à 6, en attendant que partie3.js les appelle elle-même : (début de la ligne à remplacer, ligne neuve)
    for a,n in AIDES:
        if js.count(a)!=1:print("aide absente :",a[:60],file=sys.stderr);continue
        if 1:i=js.index(a);js=js[:i]+n+js[js.index('\n',i) if a.endswith('{') else i+len(a):]
    k=js.index("const PLANS=[{g:'1. La paume'");e=js.index("return{SONS:IMP_.SONS,plans:PLANS",k)
    return js[:k]+own('esprits-plans.js')+'\n'+js[e:]
if __name__=='__main__':
    out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c7-esprits-final.html'
    js=script();page=(B['P2']/'page.html').read_text(encoding='utf-8').replace('Chapitre VII · Le Premier','Chapitre VII · Les esprits du final')
    page=page.replace('/*BRUITS*/','{}').replace('/*FONTS*/',B['rd']('build/fonts.css')).replace('/*VOIX*/','').replace('/*MUS*/','').replace('/*JS*/',js,1)
    out.write_text(page,encoding='utf-8');print(out,out.stat().st_size)
