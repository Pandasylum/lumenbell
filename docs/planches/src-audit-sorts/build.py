#!/usr/bin/env python3
"""Planches de l'audit des sorts, avant / après : la vraie page du chapitre (site/chN/index.html), rejouée pas à pas, avec la règle proposée glissée dedans. Rien n'entre dans le jeu avant validation.
Usage : python3 build.py c1-souffle [sortie]   (défaut : ../audit-<nom>.html)
Une planche codée ne se rebâtit que sur le site d'avant son lot : c1-souffle, commit a03c4ec."""
import sys,pathlib,re
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];Q=sys.argv[1]
rd=lambda f:(H/f).read_text(encoding='utf-8')
CH={'c1-souffle':'ch1','c4-pages':'ch4','c2-dessus':'ch2','c2-tenirs':'ch2','c4-tenirs':'ch4'}[Q]
s=(R/f'site/{CH}/index.html').read_text(encoding='utf-8')
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
if CH=='ch1':sub('LB.loop.add(frame);\n})();\n</script>',rd(Q+'.js')+'\nLB.loop.add(frame);\n})();\n</script>')
if CH=='ch4':sub('LB.menu.show(false);applyLang();\n\n})();',rd(Q+'.js')+'\n})();')
if CH=='ch2':sub('S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);\n\n})();','S.d=DIFFS.normal;S.phase=2;applyLang();\n'+rd('c2-joueur.js')+rd(Q+'.js')+'\n})();')
if 1:
    # cadre d'ordinateur, comme sur les autres planches
    sub("A.X=land&&sw>aw+4?Math.min(T.max,Math.ceil((sw-aw)/2*W/aw)+2):0}","A.X=120}")
    sub("ar=on?new DOMRect(s.left+(s.width-aw)/2,s.top,aw,s.height):null;E=A.E=on?Math.min(X,(s.width-aw)/2*W/aw):0}","ar=null;E=A.E=120}")
if Q=='c1-souffle':sub("{win:T.flwin+.03,grace:0}","window.__AP?null:{win:T.flwin+.03,grace:0}",2)
if Q=='c4-pages':
    sub('function drawPages(c,b,q,st,P,T,cam,ph){',rd('c4-pages-dessin.js')+'function drawPages(c,b,q,st,P,T,cam,ph){if(window.__AP&&q.long)return pagesTour(c,b,q,st,P,T,cam,ph);')
    # il s'arrête le temps du tenir, sous son dôme, au lieu du pas de côté gardé
    sub("else if(a.k==='tenir')h.side=","else if(a.k==='tenir'&&window.__AP){if(a.rel==null)h.tient=1}else if(a.k==='tenir')h.side=")
    sub("if(T-F.touche<.5)h.pose='hurt';","if(h.tient)h.pose='hold';if(T-F.touche<.5)h.pose='hurt';")
    sub("function pose(q,b,t){Object.assign(","function pose(q,b,t){if(window.__AP&&q.long){const th=t+q.r;if(!S.f.m.some(s=>s.t0===th+q.long)){allure(0,.35,th-.35);allure(1,.5,th+q.long)}}Object.assign(")
    sub("if(i){F.q.pop();q.dup=1}else L.push(q)","q.rg=i;q.nb=D.length;if(i){F.q.pop();q.dup=1}else L.push(q)")
if Q=='c2-dessus':
    sub('NV.cone=(c,s,tx,w0,w1',rd('c2-dessus-dessin.js')+'NV.cone=(c,s,tx,w0,w1')
    sub('if(full)return NV.cone(c,s,tx,13,52,al,rt);','if(full)return NV.D.rayon(c,s,tx,52,al,rt)||NV.cone(c,s,tx,13,52,al,rt);')
    sub('function vague(c,x,h,al,dir=1){if(al<=0||h<=1)return;',"function vague(c,x,h,al,dir=1){if(al<=0||h<=1)return;if(NV.D.vague(c,x,h,al,dir,o=>lameOn(o,G,x,h,al,gt,'sea')))return;")
    sub("function reflet(c,x,a,t,w=34,rgb='200,250,255'){","function reflet(c,x,a,t,w=34,rgb='200,250,255'){if(NV.D.sur(x))return;")
    sub('MG-u*26,3*(1-u)','MG-NV.D.H(bx+(i-4)*12)-u*26,3*(1-u)')
    sub('D.dot(ctx,bx-h*.3+u*h*.9,MG-h*(1-u*.5)+u*u*60','D.dot(ctx,bx-h*.3+u*h*.9,MG-NV.D.H(bx-h*.3+u*h*.9)-h*(1-u*.5)+u*u*60')
    sub('const dessinLune=t=>{const[g,sh]=etatLune(t),','const dessinLune=t=>{const[g0,sh]=etatLune(t),g=[g0[0],g0[1]-(t>1.5&&t<3?NV.D.leve(g0,sh,LUNE):0)],')
    sub('D.lp(P0[1],P1[1],D.eio(pre)):P1[1];','D.lp(P0[1],P1[1],D.eio(pre)):P1[1]-NV.D.roue(x,100);')
    sub('D.lp(P1[0],D.IMP.x-170,ro)','D.lp(P1[0],D.IMP.x-(window.__AP?290:170),ro)')
    # on tient pour de vrai, jusqu'à ce que le sort ait quitté le bord du dôme (136 au lieu de 88, 80 ou 70)
    sub("if(S.pl.s!=='act'){if(!th.safe)","if(S.pl.s!=='act'||window.__AP&&!S.held){if(!th.safe)")
    B='(window.__AP?136:%s)'
    sub('tb:ts+D*(940-HX+R)/1000','tb:ts+D*(940-HX+'+B%'R'+')/1000',2);sub('s1=(940-HX+R)/1000','s1=(940-HX+'+B%'R'+')/1000');sub('s1=(HX+R+60)/1000','s1=(HX+'+B%'R'+'+60)/1000')
    sub('tb:ts+D*((1000-(HX-70))/1080)','tb:ts+D*((1000-(HX-'+B%'70'+'))/1080)');sub('tb:ts+D*((940-HX+80)/1000)','tb:ts+D*((940-HX+'+B%'80'+')/1000)',2)
if Q=='c2-tenirs':
    sub('NV.cone=(c,s,tx,w0,w1',rd('c2-dessus-dessin.js')+'NV.cone=(c,s,tx,w0,w1')
    # le faisceau géant s'écrase sur le dôme et coule par-dessus, jamais dedans
    sub('const a=1-clamp((gt-th.tb)/.6,0,1),w=120;NV.cone(','const a=1-clamp((gt-th.tb)/.6,0,1),w=120;if(NV.D.geant(ctx,top,tx,w*(1+.03*Math.sin(gt*38)),rt,th)){if(gt<th.tb)S.shake=Math.max(S.shake,5);return}NV.cone(')
    sub('if(gt>=th.ta&&gt<=th.tb){if(S.pl.s',"if(window.__AP&&th.ts==null&&th.k!=='wheel'&&!th.held&&S.pl.s!=='act'&&gt<th.ta+.3)continue;if(gt>=th.ta&&gt<=th.tb){if(S.pl.s")
if Q=='c4-tenirs':
    A='window.__AP&&'
    # 0,3 s de grâce au début d'un tenir, phases I et II
    sub("q.res='tient';q.parf=true}else rate(q);continue}","q.res='tient';q.parf=true}else if("+A+"gt<q.th+.3)continue;else rate(q);continue}")
    sub('if(!q.res&&q.th>gt-.03&&',"if(!q.res&&q.th>gt-("+A+"q.g==='tenir'?.3:.03)&&")
    sub("b.res='tient';else rateP2(s,b)}","b.res='tient';else if("+A+"t<de+.3)continue;else rateP2(s,b)}")
    # relâcher de la phase III : fenêtre commune, trop tôt = le vortex se défait
    sub("t>=b.t-P3T.lacher.avance)","t>=b.t-(window.__AP?LB.hero.dur('dodge').act:P3T.lacher.avance))")
    sub("else{b.h0=null;G.act=G.act.filter(a=>a.k!=='charge')}}","else if(window.__AP){b.t=t+.2;b.tot=G.t0+b.t;b.h0=null;G.act=G.act.filter(a=>a.k!=='charge')}else{b.h0=null;G.act=G.act.filter(a=>a.k!=='charge')}}")
    # le dôme prévient aux trois quarts de la fatigue
    W="warn:window.__AP&&(S.held?S.amb=gt-S.pressT>.75*LB.HERO_T.release.fatigue[S.dk]:S.amb)"
    sub("{a:LB.domeAlpha(T-S.pressT),t:T}","{a:LB.domeAlpha(T-S.pressT),t:T,"+W+"}");sub("LB.drawDome(c,VX,VY,{a:v.dome,t:T})","LB.drawDome(c,VX,VY,{a:v.dome,t:T,"+W+"})");sub("warn:v.domeWarn",W)
    # tenu bien avant le sort : le dôme se voit quand même
    sub("const G=S.g3,sg=G.sg,t=temps3(),p=S.pl,Z=P3T.tenue;","const G=S.g3,sg=G.sg,t=temps3(),p=S.pl,Z=P3T.tenue;if("+A+"S.held&&gt-S.pressT>=LB.HERO_T.release.min&&!G.charge&&!G.act.some(a=>a.k==='tenir'&&a.rel==null)){const n=sg.beats.find(b=>!b.res||b.res==='tient');if(n&&GEST[n.k]==='tenir'){G.act.forEach(a=>{if(a.rel==null)a.rel=gt});G.act.push({k:'tenir',t0:gt,rel:null})}}")
    # un tenir réussi ne compte pas comme un parfait
    sub("arrete3(b,true,true)","arrete3(b,!window.__AP,true)",2)
    sub("S.suite=gt+P2T.debut","S.suite=gt+(window.__AP?1:P2T.debut)")
# les effets communs (parfait, contre) lisent l'heure réelle : ici elle avance avec le combat (__tic, un pas), donc la pause et le ralenti les suivent
pre="<script>window.__h=1000;performance.now=()=>window.__h;window.__tic=()=>{window.__h+=1000/60};window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);for(const t of ['keydown','keyup'])window.addEventListener(t,e=>{e.stopImmediatePropagation();if(window.__key)window.__key(e)},true);</script>"
i=s.index('<head>')+6;s=s[:i]+pre+s[i:]
i=s.rindex('</body>');s=s[:i]+rd('planche.html')+s[i:]
s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
T={'c1-souffle':'Le souffle de feu du Chapitre I','c4-pages':'Le long flot de pages du Chapitre IV','c2-dessus':'Rayons et vagues du Chapitre II','c2-tenirs':'Lever le dôme un peu tard, Chapitre II','c4-tenirs':'Tenir et relâcher au Chapitre IV'}[Q]
s=re.sub(r'<title>.*?</title>',f'<title>LumenBell · {T}, avant / après</title>',s,count=1)
o=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/f'audit-{Q}.html'
o.write_text(s,encoding='utf-8');print(o,len(s)//1024,'Ko')
