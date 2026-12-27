#!/usr/bin/env python3
"""Planche des deux ultimes du Colosse (C1, phases II et III). La vraie page du chapitre (site/ch1), les gestes du Veilleur et les pièces de feu des combos du C7, lus dans leurs sources, jamais recopiés.
Lit le dépôt, n'écrit que la sortie. Usage : python3 build.py [sortie.html] [--nu page.html]"""
import sys,re,base64,gzip
from pathlib import Path
H=Path(__file__).resolve().parent;PL=H.parent;R=H.parents[2]
rd=lambda f:(H/f).read_text(encoding='utf-8');c7=lambda f:(PL/f).read_text(encoding='utf-8')
def un(t,a,b):
    assert t.count(a)==1,(t.count(a),a[:100]);return t.replace(a,b)
def bout(t,a,b):i=t.index(a);return t[i:t.index(b,i)]
PRE="<script>/* horloge de la planche */window.__t=1e6;performance.now=()=>window.__t;window.requestAnimationFrame=()=>0;try{localStorage.setItem('lb-lang','fr')}catch(e){}for(const t of ['resize','orientationchange','keydown','keyup','pointerdown','touchstart','mousedown'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true)</script>"
F='LB.loop.add(frame);\n})();'
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
# le torse s'ouvre dans le corps, avant les bras, la bandoulière et la tête (mêmes crochets que les combos du C7)
s=un(s,"halo(c,...ap(A,-24,-200),44,.42*pul);","halo(c,...ap(A,-24,-200),44,.42*pul);if(p.trou&&!sil)p.trou(c,(x,y)=>ap(A,x,y));")
s=un(s,"m1=ap(A,40+cha*.5,-186)","m1=ap(A,40+cha*.5+40*(p.trouK||0),-186+26*(p.trouK||0))")
s=un(s,"m2=ap(V,cha,-140)","m2=ap(V,cha+44*(p.trouK||0),-140+46*(p.trouK||0))")
s=un(s,"return{outils:()=>({ouvreP,","return{outils:()=>({boulet,chaine,ouvreP,")
# la fin de la Fonderie part d'où l'ultime la laisse
s=un(s,"return{gerbeL,gouttes,rides,","return{gerbeL,gouttes,rides,CORPS,CAM,heros,ailesF:(t,o)=>ailes(CORPS,t,o),")
s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
i=s.index('<head>')+6;s=s[:i]+PRE+s[i:]
# ---- les gestes du Veilleur : jeu.js de la montée, avec les corrections des combos (ratés d'un tenir) ----
j=bout(c7('src-c7-montee/jeu.js'),'const NIV=','/* ---- la suite des coups')
for a,b in [("an=CN.corpsGarde(t0,d>=0?d:-1,g.pf);","an=CN.corpsGarde(t0,d>=0&&!g.vide?d:-1,g.pf);if(g.lourd&&d>=0){const r=(1-Math.pow(1-w(d,0,.11),2))*(1-sm(w(d,.38,.88)));an.x-=g.lourd*r;an.q-=.05*r}"),
 ("{ch:d>=0?d:-1,pf:g.pf,L:g.haut","{ch:d>=0&&!g.vide?d:-1,pf:g.pf,L:g.haut"),
 ("if(d>=0&&d<1)apres.push(()=>{const f=()=>CN.arret(","if(!g.vide&&d>=0&&d<1)apres.push(()=>{const f=()=>CN.arret("),
 ("if(g.k==='tenir'||g.k==='relâcher'){const D0=s-g.t,","if((g.k==='tenir'||g.k==='relâcher')&&!g.sans){const D0=s-(g.tp||g.t),"),
 ("sm(w(D0,NI().tient*.62,NI().tient))","sm(w(D0,NI().tient*LB.TENIR_T.ambre,NI().tient))"),
 ("(s-f)/LB.DOME_CRUSH,{bleu:1,","(s-f)/LB.DOME_CRUSH,{bleu:g.amb?0:1,"),
 ("if(arr)arr(r);for(const f of apres)f(r)});return","if(!o.sil){if(arr)arr(r);for(const f of apres)f(r)}});return")]:j=un(j,a,b)
# ---- les pièces de feu, la poitrine ouverte ----
m='src-c7-montee-combos/';jeu=un(c7(m+'jeu1.js'),"[HX+48,ZV-190]","[HX+42*KV,ZV-164*KV]")
co=c7(m+'combo1.js');co=un(co,"EGT=1.02*TG[0],",'');co=un(co,"const CB=[HX+132,330];","const CB=[HX+114*KV,ZV-126*KV];");co=un(co,"const RVX=44;","const RVX=30+10*KV;")
co=un(co,"const HAUTB=[700,-24],BEL=[712,352];","const HAUTB=A.haut,BEL=A.bel;");co=un(co,"{x:610,y:190}","{x:BEL[0]-90,y:BEL[1]-150}");co=un(co,"{x:742,y:26}","{x:HAUTB[0]+44,y:HAUTB[1]+46}");jeu=un(jeu,"P.push([p[0],Math.min(p[1],ZV+4),","P.push([p[0],Math.min(p[1],A.bas||ZV+4),");co=un(co,'/*JEU1*/',jeu)
gs=un(c7(m+'gestes1.js'),'const V={P:null,','const V={P:null,trouF:trou,');co+='\n'+c7(m+'combo2.js');kit=rd('kit.js')
for k,v in {'/*@OM*/':c7('src-c7-communs/ombre.js'),'/*@F6*/':c7(m+'matiere7.js'),'/*@GS*/':gs,'/*@JEU*/':j,'/*@COMBO*/':co}.items():kit=un(kit,k,v)
s=un(s,F,'\n{'+'\n'.join([rd('outils.js'),kit,rd('p2.js'),rd('p3.js'),rd('rages.js'),rd('p3a.js'),rd('page1.js')])+'\n}\n'+F)
A=[a for a in sys.argv[1:] if a[0]!='-']
if '--nu' in sys.argv:Path(A[-1]).write_text(s.replace("/*@essai*/","window.__ev=x=>eval(x);"),encoding='utf-8');sys.exit()
o=un(rd('planche.html'),'@@1@@',base64.b64encode(gzip.compress(s.encode(),9,mtime=0)).decode());out=Path(A[0]) if A else PL/'c1-ultimes.html';out.write_text(o,encoding='utf-8');print(out,len(o))
