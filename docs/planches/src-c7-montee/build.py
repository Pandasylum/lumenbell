#!/usr/bin/env python3
"""Planche de la phase I du C7 : la montée, palier par palier. Usage : python3 build.py [sortie] [--muet] [--cru]. Les salles vides sont peintes d'avance par cuire.js (cuites/*.webp) ; --cru les laisse se peindre dans la page.
Reprend tels quels les fantômes, géants et esprits de src-c7-communs (rien n'y est modifié), l'escalier de src-c7-premier, et les musiques validées (dossier du projet, --muet pour s'en passer)."""
import sys,pathlib,base64,importlib.util
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];Q='docs/planches/';CO=H.parent/'src-c7-communs';SON=pathlib.Path('/mnt/project-files/son/theme-c7/mp3/choeur')
sp=importlib.util.spec_from_file_location('communs',CO/'build.py');B=importlib.util.module_from_spec(sp);sp.loader.exec_module(B)
rd,un=B.rd,B.un;own=lambda f:(H/f).read_text(encoding='utf-8')
js=B.js
# le décor d'essai et les scènes des communs sont remplacés par ceux de la montée
i=js.index(B.own('palier.js'));js=js[:i]
SC=B.own('scenes.js')
def bout(a,b):  # un morceau de scenes.js, repris sans le recopier
    i=SC.index(a);return SC[i:SC.index(b,i)]
repris=bout("const FROID=","const choc=")+bout("const BRAISE=","/* ---- les fantômes ---- */")+bout("const nuit=","/* taille des géants")+bout("const TG=","\n")+"\n"+bout("const GX=","\n")+"\nGX[5]=816;/* le dragon recule d'un corps : il faut la place de son souffle */\n"
# l'ombre brisée d'un géant : en lumière ou en encre (o.fin), sans rien changer quand il n'est pas donné
js=un(js,"casse(c,O,mort,o.hit||I.coeur,{cle,sol:4,","casse(c,O,mort,o.hit||I.coeur,{cle,fin:o.fin,teinte:o.teinte,sol:4,")
js=un(js,"vl=Math.min(v,Math.sqrt(Math.max(0,sol-Math.sin(a)*s)/gc));","vl=Math.min(v,Math.sqrt(Math.max(0,sol-Math.sin(a)*s)/gc)),LU=o.fin==='lum'?sm(w(q,.18,.95)):0,EN_=o.fin==='encre'?sm(w(v-vl,0,.42)):0;")
js=un(js,"c.translate(p.c[0]+X,p.c[1]+Y);c.rotate((HZ(p.k,12)-.5)*4.4*vl);const k=1-.3*sm(w(q,.5,1));c.scale(k,k);","c.translate(p.c[0]+X,p.c[1]+Y-300*LU*LU);if(EN_>0)c.scale(1+.5*EN_,1-.86*EN_);c.rotate((HZ(p.k,12)-.5)*4.4*vl);const k=1-(LU?.75*LU:.3*sm(w(q,.5,1)));c.scale(k,k);if(LU>0&&VI.on)c.globalAlpha*=1-sm(w(LU,.15,.5));")
js=un(js,"c.globalAlpha*=.35;pose(c,M)}c.restore();","c.globalAlpha*=.35;pose(c,M)}if(LU>0){c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,LU*1.6)*(1-w(q,.75,1));for(let n=0;n<3;n++)pose(c,M);c.globalCompositeOperation='source-over'}c.restore();")
js=un(js,"o.col||'#1a2750',.75*","o.fin==='lum'?'#ffe2a0':o.fin==='encre'?'#050718':o.col||'#1a2750',.75*")
# les salles du temple : crochets de matière, actifs seulement quand VI.on (vif1.js) ; partout ailleurs le dessin commun reste tel quel
js=un(js,"  fond(O,SOL-40,SOL+6,o.net?.9:.62);VU=","  if(VI.on)VI.esprit(O,F,li,t,i);else fond(O,SOL-40,SOL+6,o.net?.9:.62);VU=")
js=un(js,"pose(O.g,lisere('g-bord',F,2.4,1.8,'#a9c8ff'));O.g.globalAlpha=1;","pose(O.g,lisere('g-bord',F,2.4,1.8,'#a9c8ff'));O.g.globalAlpha=1;if(VI.on)VI.modele(O,F,G.h);")
# l'ombre d'atterrissage avance sous lui depuis le pied de l'autel, au lieu de l'attendre au premier plan
js=un(js,"c.save();c.globalAlpha*=.6*e;c.fillStyle='rgba(4,6,22,.8)';c.beginPath();c.ellipse(x,a.y,lp(70,44,e),lp(4,6,e),0,0,TAU)","const py=VI.on?lp(418,a.y,q):a.y,pk=VI.on?(py-345)/(a.y-345):1;c.save();c.globalAlpha*=.6*(VI.on?sm(w(q,.12,.5)):e);c.fillStyle='rgba(4,6,22,.8)';c.beginPath();c.ellipse(x,py,lp(70,44,e)*pk,lp(4,6,e)*pk,0,0,TAU)")
# dans le temple, l'ombre d'un géant reste au sol sous lui, même en vol, floue et couchée sur les dalles ; plus de filet plat jusqu'aux pieds du fantôme
js=un(js,"c.save();c.translate(x,y+3);c.scale(1,.12);c.fillStyle=q;","c.save();c.translate(x,(VI.on?Math.max(y,446):y)+3);c.scale(1,.12);c.fillStyle=q;")
js=un(js,"c.quadraticCurveTo(lp(o.de,x,.5),y0-8,x-W*.3,y-W*.05);c.lineTo(x+W*.2,y+W*.09);","const ys=VI.on?Math.max(y,446):y;if(VI.on)c.globalAlpha*=1-.8*w(ys-y,0,50);c.quadraticCurveTo(lp(o.de,x,.5),y0-8,x-W*.3,ys-W*.05);c.lineTo(x+W*.2,ys+W*.09);")
js=un(js,"if(v<.35){c.globalAlpha*=1-v/.35;","if(v<.35&&!VI.on){c.globalAlpha*=1-v/.35;")
js=un(js,"c.globalAlpha*=.35;pose(c,M)}if(LU>0)","c.globalAlpha*=.35;pose(c,M)}if(LU>0)")
js=un(js,"if(LU>0){c.globalCompositeOperation='lighter';","if(LU>0&&VI.on){/* l'encre garde sa couleur, puis la lumière la remplace du bord vers le cœur */if(!M.l){const e=document.createElement('canvas');e.width=M.e.width;e.height=M.e.height;const g=e.getContext('2d');g.drawImage(M.e,0,0);g.globalCompositeOperation='source-in';const G=g.createLinearGradient(0,0,e.width,e.height);G.addColorStop(0,'#fff3cf');G.addColorStop(1,'#ffcf86');g.fillStyle=G;g.fillRect(0,0,e.width,e.height);M.l={...M,e}}const A_=c.globalAlpha,b_=sm(w(LU,.05,.45)),f_=1-sm(w(LU,.4,.95));c.globalAlpha=.85*b_*f_;pose(c,M.l);c.globalCompositeOperation='screen';c.globalAlpha=1;LB.da.glow(c,p.c[0],p.c[1],95,'255,206,124',.55*b_*(1-sm(w(LU,.6,1))));for(let n=0;n<4;n++){const h=HZ(p.k*7+n,41),r=(1.2+3.2*HZ(p.k*7+n,42)*HZ(p.k*7+n,44))*b_*(1-sm(w(LU,.55+.3*h,1)));if(r<.3)continue;c.fillStyle=n%3?'#ffd98c':'#fff6dc';c.beginPath();c.arc(p.c[0]+(h-.5)*130*(1+LU),p.c[1]+(HZ(p.k*7+n,43)-.5)*120*(1+LU),r,0,7);c.fill()}c.globalAlpha=A_;c.globalCompositeOperation='source-over'}else if(LU>0){c.globalCompositeOperation='lighter';")
# montée d'un escalier : la marche du jeu, phase liée à la distance et un niveau de sol par botte (mêmes trois lignes que src-c7-premier/build.py)
for x,y in (("const ph=s?s.wp:t/T,pas=Math.max(","const MO=LB._mo,ph=MO?MO.ph:s?s.wp:t/T,pas=MO?MO.pas:Math.max("),("o.vent=M.vent*.75;o.flamme=1.08;return o}","o.vent=M.vent*.75;o.flamme=1.08;if(MO){o.yr=MO.yr;o.yv=MO.yv;o.talon=[cs,o.talon[1]+MO.yv-MO.h];if(MO.h)o.q+=.035}return o}"),("fN=[RG.pied[0]+G.pr,1.6],fF=[RG.pied[1]+G.pv,0],hN","fN=[RG.pied[0]+G.pr,1.6+(G.yr||0)],fF=[RG.pied[1]+G.pv,G.yv||0],hN")):js=un(js,x,y)
# le vrai Grand Blanc du Chapitre IV : son corps et son aileron, avec l'état au repos dont il a besoin
nv='\n'.join(l for l in rd('chapters/ch4-frostbound/src/js/49-p3-requin.js').split('\n') if l.startswith(('O.spine=','function ouies(')))+'\n'
ra=rd('chapters/ch4-frostbound/src/js/41-p3-archives.js');ra=ra[ra.index('Object.assign(K4.R,{papier'):];ra=ra[:ra.index('});')+3]+next(l for l in rd('chapters/ch4-frostbound/src/js/31-p2-salle.js').split('\n') if l.startswith('Object.assign(K4.R,{acier'))+'\n'
f4=rd('chapters/ch4-frostbound/src/js/42-p3-vide.js');f4=f4[f4.index("const FEU={}"):f4.index("const V4=")]
js=un(js,"return{scribe,GE3,SC4,S5}})();",ra+f4+"const V4={Q:{lune:document.createElement('canvas')}},NV=(()=>{const O={pont:0,pe:99,amp:1};"+nv+"O.ouies=ouies;return O})(),W_={moon:1,bel:1,adv:0,bl:null,S:null},BLW={};return{scribe,GE3,SC4,S5,shark,finCut}})();")
js+=own('lieu.js')+'\n'+own('temple.js')+'\n'+own('niches.js')+'\n'+own('salle1.js')+'\n'+own('galbe.js')+'\n'+''.join(own(f'salle{n}.js')+'\n' for n in range(2,7) if (H/f'salle{n}.js').exists())+rd(Q+'src-c7-premier/escalier.js')+'\n'+own('volee.js')+'\n'+own('jeu.js')+'\n'+repris+'\n'.join(own(f) for f in ['vif1.js','sorts.js','contres.js','palier.js','pieges.js','tour.js','scenes.js'] if (H/f).exists())+"\n})();\n"
def sons():
    if '--muet' in sys.argv or not SON.exists():return 'null'
    return '['+','.join('"'+base64.b64encode((SON/f'c7-p1-{n}.mp3').read_bytes()).decode()+'"' for n in range(1,8))+']'
def cuites():
    F=sorted((H/'cuites').glob('*.webp'));F=F[:1] if '--salle1' in sys.argv else F
    return 'window.CUITES={'+','.join(f'{f.stem}:"data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode()+'"' for f in F)+'};'
if '--salle1' in sys.argv:  # la première salle seule, son arrêt complet
    js=un(js,"/*FILTRE*/","{const G=['l0','s0a','s0b','salle'],K=PLANS.filter(p=>G.includes(p.id)).sort((a,b)=>G.indexOf(a.id)-G.indexOf(b.id));PLANS.length=0;PLANS.push(...K);PLANS[0].lab='L’arrêt complet'}")
if __name__=='__main__':
    A=[a for a in sys.argv[1:] if a[0]!='-'];out=pathlib.Path(A[0]) if A else H.parent/'c7-montee.html'
    pg=own('page.html')
    if '--salle1' in sys.argv:pg=pg.replace('La montée</','La salle du Colosse</').replace('va(1);','va(0);');i=pg.index('<div class="bar" id="six">');pg=pg[:i]+pg[pg.index('<div id="vues">'):]
    out.write_text(pg.replace('/*FONTS*/',rd('build/fonts.css')).replace('/*SONS*/null',sons(),1).replace('/*CUITES*/','' if '--cru' in sys.argv else cuites(),1).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
