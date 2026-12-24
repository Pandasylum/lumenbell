#!/usr/bin/env python3
"""Planches de l'audit des sorts, avant / après : la vraie page du chapitre (site/chN/index.html), rejouée pas à pas, avec la règle proposée glissée dedans. Rien n'entre dans le jeu avant validation.
Usage : python3 build.py c1-souffle [sortie]   (défaut : ../audit-<nom>.html)
Une planche codée ne se rebâtit que sur le site d'avant son lot : c1-souffle, commit a03c4ec ; c1-souffle-rapide, commit ae068f8."""
import sys,pathlib,re
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];Q=sys.argv[1]
rd=lambda f:(H/f).read_text(encoding='utf-8')
CH={'c1-souffle':'ch1','c1-souffle-rapide':'ch1','c4-pages':'ch4','c2-dessus':'ch2','c2-tenirs':'ch2','c4-tenirs':'ch4','c4-vortex':'ch4','c3-casse':'ch3','c3-tenirs':'ch3','c2-tenir-tot':'ch2'}[Q]
s=(R/f'site/{CH}/index.html').read_text(encoding='utf-8')
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
if CH=='ch1':sub('LB.loop.add(frame);\n})();\n</script>',rd(Q+'.js')+'\nLB.loop.add(frame);\n})();\n</script>')
if CH=='ch4':sub('LB.menu.show(false);applyLang();\n\n})();',(rd('flot-commun.js')+rd('c4-vortex-dessin.js')+rd('c4-tenirs.js') if Q in('c4-tenirs','c4-vortex') else '')+(rd(Q+'.js') if Q!='c4-tenirs' else '')+'\n})();')
if CH=='ch2':sub('S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);\n\n})();','S.d=DIFFS.normal;S.phase=2;applyLang();\n'+rd('c2-joueur.js')+rd(Q+'.js')+'\n})();')
if CH=='ch3':
    sub('LB.menu.show(false);\napplyLang();LB.loop.add(loop);\n\n})();','LB.menu.show(false);applyLang();LB.menu.hide();\n'+rd(Q+'.js')+'\n})();')
    # raté sous un dôme : il se brise tout de suite (vortex relâché trop tôt compris), le coup est compté quand le sort l'atteint
    sub('function hurt(th){S.hp=',"function hurt(th){if(window.__AP&&th.g==='pass'&&!th.vu)th.choc=1;if(window.__AP&&!th.choc&&(th.tot!=null||th.g==='pass')){th.choc=1;S.crush={t0:gt,ser:th.ser,bleu:1};S.choc={t:gt+(th.tot!=null?.24:.14),th};return}S.hp=")
    sub("S.hurtT=gt;if((th.g==='rel'","S.hurtT=gt;if(!th.choc)if((th.g==='rel'")
    sub("LB.hero.step(S.pl,dt,{gesture:'block'});","LB.hero.step(S.pl,dt,{gesture:'block'});if(S.choc&&gt>=S.choc.t){const q=S.choc.th;S.choc=null;hurt(q);if(S.mode!=='play')return}")
    # trop tard : le vortex ne naît pas, le sort garde sa course et touche ; l'appui lève un dôme qui éclate aussitôt
    sub('function passStep(th){','function passStep(th){if(S.held&&gt>th.ti-th.w)th.vu=1;')
    sub("if(!LB.hero.press(S.pl,'block',gt))return;","if(window.__AP&&S.ph>1&&!S.th.some(h=>!h.res&&h.g==='tap'&&h.ti>gt&&h.ti-gt<.35)){const h=S.th.find(h=>gt<h.ti&&(h.g==='pass'?h.res==='miss'&&!h.vu:!h.res&&h.vtx&&h.vx==null&&gt>h.hs+TENIR.grace));if(h){if(!h.tard){h.tard=gt;S.crush={t0:gt,ser:h.ser,bleu:1}}return}}if(!LB.hero.press(S.pl,'block',gt))return;")
    sub('{seed:(Cr.t0*10|0)+5}','{seed:(Cr.t0*10|0)+5,bleu:Cr.bleu}')
if Q=='c3-tenirs':
    A='window.__AP?%s:%s'
    sub('const chgBloom=',rd('flot-commun.js')+rd('c3-tenirs-dessin.js')+'window.__LEC=LEC;const chgBloom=')
    sub('function vposA(o,V,st,i,t){','function vposA(o,V,st,i,t){if(o.cer)return t<V.tb[i]?null:o.cer(i,t,V,st);')
    # brame, rage 1, dernier assaut du cerf : la passe de derrière ; l'onde du sol et le villageois posé sur la boule s'en vont
    sub('over:c=>LEC.souffle(c,lt,Q,H_[0][0])','mid:c=>CER.dos(()=>LEC.souffle(c,lt,Q,H_[0][0])),over:c=>LEC.souffle(c,lt,Q,H_[0][0])')
    sub('if(lt>e1-.45&&lt<e1)onde(c,','CER.dos(()=>{LEC.souffle(c,lt,{big:e1},R.hold[0][0]);CER.tempete(c,lt,R.hold[1],1)});if(!window.__AP&&lt>e1-.45&&lt<e1)onde(c,')
    sub("porteur(c,u,T,H_[0][1],{crown:1,k:0})","if(!window.__AP)porteur(c,u,T,H_[0][1],{crown:1,k:0});CER.dos(()=>{LEC.souffle(c,u,{big:H_[0][1]},H_[0][0]);CER.tempete(c,u,H_[1])})")
    sub("releaseFx(c,lt,H_.slice(1),'dust')","releaseFx(c,lt,H_.slice(1),window.__AP?1:'dust');CER.tempete(c,lt,R.hold[1],1)");sub("releaseFx(c,u,H_.slice(1),'dust')","releaseFx(c,u,H_.slice(1),window.__AP?1:'dust');CER.tempete(c,u,H_[1])")
    # rage 2 du cerf
    sub("porteur(c,lt,T,H_[0][1],{crown:1,k:1})","if(!window.__AP)porteur(c,lt,T,H_[0][1],{crown:1,k:1});CER.dos(()=>CER.petales(c,lt,H_[0]))")
    sub('petalVortex(c,lt,H_);if(lt>.6&&lt<2.3)','if(window.__AP)CER.petales(c,lt,H_[0]);else petalVortex(c,lt,H_);if(!window.__AP&&lt>.6&&lt<2.3)')
    # dernier assaut de la souche
    sub('sweepL(A.L,lt,R.hold[1][1]);','window.__AP?CER.bras(A.L,lt,R.hold[1]):sweepL(A.L,lt,R.hold[1][1]);')
    sub('chunks(c,CLODS,lt+2);etau(c,u,sq,T)','chunks(c,CLODS,lt+2);if(window.__AP)CER.etau(c,lt,T,e1);else etau(c,u,sq,T)')
    sub('porteur(c,lt,T,R.port,{root:1,k:1});RT.forEach((ti,i)=>groundTell','CER.dos(()=>CER.debris(c,lt,H_[2],CER.main(A.L)));porteur(c,lt,T,R.port,{root:1,k:1});RT.forEach((ti,i)=>groundTell')
    sub("hitFx(c,lt,taps,101);releaseFx(c,lt,H_,'bark')","hitFx(c,lt,taps,101);if(window.__AP){CER.serres(c,lt,H_[0]);releaseFx(c,lt,[H_[1]],1);CER.debris(c,lt,H_[2],CER.main(A.L))}else releaseFx(c,lt,H_,'bark')")
    # le souffle passe et touche : sans dôme au contact, il est touché tout de suite (aucune marge, comme les rayons du C2)
    sub('th:[rl3(Q.big,from)]','th:[Object.assign(rl3(Q.big,from),{pa:window.__AP})]')
    for n in('rage1c(){const R=SP.p3b.rage1c;return{th:[','ultc(){const R=dk3(SP.p3b.ultc);return{th:['):sub(n+'rl3(R.hold[0][1],R.hold[0][0])',n+'Object.assign(rl3(R.hold[0][1],R.hold[0][0]),{pa:window.__AP})')
    sub('gt>h.hs+TENIR.grace','gt>h.hs+(h.pa?PASSE3:TENIR.grace)');sub("h.res==='miss'&&!h.vu:!h.res&&h.vtx","h.res==='miss'&&!h.vu:h.pa&&h.res==='miss'?h.vx==null:!h.res&&h.vtx");sub('S.pressT<=v.hs+TENIR.grace','S.pressT<=v.hs+(v.pa?PASSE3:TENIR.grace)')
    sub("if(th.g==='rel'){if(gt>th.ti+dgv().win-dgv().act)missTh(th)}","if(th.g==='rel'){if(gt>th.ti+dgv().win-dgv().act||th.pa&&th.vx==null&&gt>th.hs+PASSE3&&!(S.held&&S.pressT<=th.hs+PASSE3))missTh(th)}")
    sub('function update(dt){','const PASSE3=.1;function update(dt){')
    sub("if(d<.12){c.fillStyle='rgba(255,236,170,'+.5*(1-d/.12)+')';c.beginPath();c.arc(P[0],P[1],30","if(d<.12&&!(window.__AP&&S.hurtT!=null&&gt-S.hurtT<.3)){c.fillStyle='rgba(255,236,170,'+.5*(1-d/.12)+')';c.beginPath();c.arc(P[0],P[1],30")
    # la charge
    sub('over:c=>{{const hv=VXS.reduce','mid:c=>CER.dos(()=>CER.tempete(c,lt,H_[0])),over:c=>{CER.tempete(c,lt,H_[0]);if(!window.__AP){const hv=VXS.reduce')
    sub('x0=j?CX-120:CX+58,XB=CX-72,XR=CX-26','x0=j?CX-120:CX+58+(window.__AP?CER.recul:0),XB=CX-72+(window.__AP?CHX_[0]:0),XR=XB+(window.__AP?66:46)')
    sub('X0=lerp(CX,CX+58,','X0=lerp(CX,CX+58+(window.__AP?CER.recul:0),');sub('XB=xb,XR=XB+46','XB=xb+(window.__AP?CHX_[o.charge[4]?2:1]:0),XR=XB+46')
    sub('const D3=(()=>{','window.CHX_=[46,42,-40];const D3=(()=>{')
    sub('lerp(lerp(CX-34,CX+10,arm),CX-86,fr)','lerp(window.__AP?lerp(CX+36,CX+44,arm):lerp(CX-34,CX+10,arm),CX-86,fr)')
    # charge ratée : le coup arrive avec les bois ; garde prise trop tard, le dôme cède au choc
    sub("if(!S.held||S.pressT>lim){th.res='miss'","if(window.__AP&&S.ph===3&&(th.fi||!S.held||S.pressT>lim)){if(!th.fi){th.fi=gt;if(th.vu&&!S.held)S.crush={t0:gt,ser:th.ser,bleu:1}}if(gt<th.ti)return;if(S.held){S.held=false;$('ward').classList.remove('down');S.crush={t0:gt,ser:th.ser,bleu:1}}th.res='miss';th.mT=gt;th.choc=1;hurt(th);return}if(!S.held||S.pressT>lim){th.res='miss'")
    # la boule du chef : même règle et même vortex que la phase III
    sub('function ballAt(u,top,hold){',rd('c3-tenirs-boule.js')+'function ballAt(u,top,hold){')
    sub("if(gr&&gr.sp==='boule'&&!(","const tb_=window.__AP&&gr&&gr.sp==='boule'&&gr.u>=P2.boule.contact[0]-P2.boule.fly;if(tb_)TB.dessine(gr,t,CR.top,1);else if(gr&&gr.sp==='boule'&&!(")
    sub('const L=drawHero(t);\n  if(play){drawGesture(t)}',"const L=drawHero(t);\n  if(play&&gr&&window.__AP&&gr.sp==='boule'&&gr.u>=P2.boule.contact[0]-P2.boule.fly)TB.dessine(gr,t,CR.top,0);if(play){drawGesture(t)}")
    sub('Q.push(bz2(CR.top,m2,[B.p[0],B.p[1]-B.r],j/16));chain(X,Q,','Q.push(bz2(CR.top,m2,[B.p[0],B.p[1]-B.r],j/16));chain(X,window.__AP&&B.p[0]<VX+40&&TB.survol(CR.top,[B.p[0],B.p[1]-B.r])||Q,')
    sub('A=[VX+DOME,VY-BR*.4]','A=window.__AP?[window.__CER.ball()[0],window.__CER.ball()[1]+BR*.7]:[VX+DOME,VY-BR*.4]')
    sub("const relT=noBall=>{let r=-9;for(const th of S.th)if(th.g==='rel'&&","const relT=noBall=>{let r=-9;for(const th of S.th)if(th.g==='rel'&&!(window.__AP&&th.k==='ball')&&")
    sub("o.push({k:'ball',g:'rel',dt:t,lead:t,j})","o.push(window.__AP?{k:'ball',g:'rel',dt:t,lead:t,j,vtx:1,from:t-(dk==='easy'?.9:1.05),sig:TENIR.sig}:{k:'ball',g:'rel',dt:t,lead:t,j})")
    sub('if(S.ph===3)th.hs=x.g','if(S.ph===3||window.__AP&&x.vtx)th.hs=x.g');sub('if(S.ph===3&&!best)','if((S.ph===3||window.__AP)&&!best)');sub('if(S.ph===3&&S.held&&!S.tired&&gt-S.pressT>=REL.min){const','if((S.ph===3||window.__AP)&&S.held&&!S.tired&&gt-S.pressT>=REL.min){const')
if 1:
    # cadre d'ordinateur, comme sur les autres planches
    sub("A.X=land&&sw>aw+4?Math.min(T.max,Math.ceil((sw-aw)/2*W/aw)+2):0}","A.X=120}")
    sub("ar=on?new DOMRect(s.left+(s.width-aw)/2,s.top,aw,s.height):null;E=A.E=on?Math.min(X,(s.width-aw)/2*W/aw):0}","ar=null;E=A.E=120}")
if Q=='c1-souffle':sub("{win:T.flwin+.03,grace:0}","window.__AP?null:{win:T.flwin+.03,grace:0}",2)
if Q=='c1-souffle-rapide':
    # le geste du Colosse est dessiné sur 0,85 s (pont) et étiré jusqu'au coup ; au Clocher il suit déjà le coup, en Facile aussi
    sub("fl_in:b=>[SOUFFLE,b.t],fl_out:b=>[SOUFFLE,T.fli+b.t],fl_stab:b=>[SOUFFLE,T.fli+T.flo+b.t],fl_rec:b=>[SOUFFLE_R,T.fli+T.flo+b.t]","fl_in:b=>[SOUFFLE,b.t*.6/T.fli],fl_out:b=>[SOUFFLE,.6+b.t],fl_stab:b=>[SOUFFLE,.85+b.t],fl_rec:b=>[SOUFFLE_R,.85+b.t]")
    sub("[SOUFFLE,T.fli+T.flo+T.dash+T.coup+b.t]","[SOUFFLE,.85+T.dash+T.coup+b.t]")
    sub('function drawBarrier(){','function drawBarrier(){__BRISE();');sub("if(p.s==='act')LB.drawBlock(ctx,PX,DECK,p.t,","__BRISE();if(p.s==='act')LB.drawBlock(ctx,PX,DECK,p.t,")
    # bouclier baissé = plus de protection : aucune grâce après lui
    sub("stopsPf(p);sSpell('breath')","stopsPf(p,window.__AP?{grace:0}:null);sSpell('breath')");sub("function resolveFlame(){\n  const b=G.boss,p=G.pl;\n  const warded=stopsPf(p);","function resolveFlame(){\n  const b=G.boss,p=G.pl;\n  const warded=stopsPf(p,window.__AP?{grace:0}:null);");sub("const ok=stopsPf(p);\n  h.ok=ok","const ok=stopsPf(p,window.__AP&&h.k==='breath'?{grace:0}:null);\n  h.ok=ok")
    sub("get hq(){return !DIFF.easy},cn:'bat'","get hq(){return true},cn:'bat'")
if CH=='ch4':
    # trop tard : touché, puis l'appui lève un dôme qui éclate aussitôt
    sub("function appuie(){if(S.mode!=='play'||S.paused)return;","function appuie(){if(S.mode!=='play'||S.paused||window.__AP&&tard4())return;")
    sub("function rate(q){","function rate(q){if(q.long)S.rt4={e:q.th+q.long};");sub("function rateP2(s,b){","function rateP2(s,b){if(b.long)S.rt4={e:b.k==='taille'?gt+.3:s.t0+b.t};")
    sub("function rate3(b){","function rate3(b){if(b.from!=null)S.rt4={e:b.k==='feuillet'?gt+.3:S.g3.t0+b.t};")
    # raté sous un dôme levé : il se brise, le sort se referme sur le Veilleur, puis le touche ; les trois phases
    sub('function juger(){const F=S.f,p=S.pl;',rd('c4-casse.js')+'function juger(){const F=S.f,p=S.pl;')
    X='window.__AP?(%s.br!=null||!S.held&&%s):'
    sub("if(q.res==='tient'){if(!S.held&&gt<q.th+q.long-.12)rate(q);","if(q.res==='tient'){if("+X%('q','gt<q.th+q.long-.12')+"!S.held&&gt<q.th+q.long-.12){if(!window.__AP||br4(q))rate(q)}")
    sub("if(b.res==='tient'){if(!S.held&&t<b.t-.12)rateP2(s,b);","if(b.res==='tient'){if("+X%('b','t<b.t-.12')+"!S.held&&t<b.t-.12){if(!window.__AP||br4(b))rateP2(s,b)}")
    sub("if(b.res==='tient'){if(!S.held&&t<b.t-Z.fin)rate3(b);","if(b.res==='tient'){if("+X%('b','t<b.t-Z.fin')+"!S.held&&t<b.t-Z.fin){if(!window.__AP||br4(b))rate3(b)}")
    sub("if(h.pose==='hold')LB.drawDome(c,VX,VY,{a:LB.domeAlpha(T-S.pressT)","brise4(c,VX,VY);if(h.pose==='hold')LB.drawDome(c,VX,VY,{a:dome4(LB.domeAlpha(T-S.pressT))")
    sub("if(v.dome>0)LB.drawDome(c,VX,VY,{a:v.dome","brise4(c,VX,VY);if(v.dome>0)LB.drawDome(c,VX,VY,{a:dome4(v.dome)");sub("if(v.dome>0)LB.drawDome(c,VX,HY,{a:v.dome","brise4(c,VX,HY);if(v.dome>0)LB.drawDome(c,VX,HY,{a:dome4(v.dome)")
    sub("function rondeR(s,t){const R=P2T.r1","const rondeR=(s,t)=>rondeR0(s,t)*pince4();function rondeR0(s,t){const R=P2T.r1")
    sub("r0=LB.DOME_FX.r+8,cx=","r0=(LB.DOME_FX.r+8)*colle4(R,T),cx=")
if Q=='c4-pages':
    sub('function drawPages(c,b,q,st,P,T,cam,ph){',rd('c4-pages-dessin.js')+'function drawPages(c,b,q,st,P,T,cam,ph){if(window.__AP&&q.long)return pagesTour(c,b,q,st,P,T,cam,ph);')
    # il s'arrête le temps du tenir, sous son dôme, au lieu du pas de côté gardé
    sub("else if(a.k==='tenir')h.side=","else if(a.k==='tenir'&&window.__AP){if(a.rel==null)h.tient=1}else if(a.k==='tenir')h.side=")
    sub("if(T-F.touche<.5)h.pose='hurt';","if(h.tient)h.pose='hold';if(T-F.touche<.5)h.pose='hurt';")
    sub("function pose(q,b,t){Object.assign(","function pose(q,b,t){if(window.__AP&&q.long){const th=t+q.r;if(!S.f.m.some(s=>s.t0===th+q.long)){allure(0,.35,th-.35);allure(1,.5,th+q.long)}}Object.assign(")
    sub("if(i){F.q.pop();q.dup=1}else L.push(q)","q.rg=i;q.nb=D.length;if(i){F.q.pop();q.dup=1}else L.push(q)")
if CH!='ch1':   # le dôme se brise dans sa couleur : bleu, ou ambre s'il prévenait de la fatigue
    sub("LB.domeCrush=(c,x,y,r,u,o)=>brise(c,x,y,r,u,{","LB.domeCrush=(c,x,y,r,u,o)=>brise(c,x,y,r,u,{bleu:o&&o.bleu,")
    sub("K=o.dal?[VIOLET.f2,VIOLET.a,VIOLET.f1,VIOLET.b]:","K=o.dal?[VIOLET.f2,VIOLET.a,VIOLET.f1,VIOLET.b]:o.bleu?['#e6faff','#8fd6f2','#3f86b4','#c9efff']:")
    sub("10,.3,'#ffb84a',.42)","10,.3,o.bleu?'#7fd0f5':'#ffb84a',.42)");sub("ca+PI,2.6,420,OR,5,y,.8)","ca+PI,2.6,420,o.bleu?GLACE:OR,5,y,.8)")
if Q in('c2-dessus','c2-tenirs','c2-tenir-tot'):
    # la lumière chevauche le dôme ; raté, il se brise d'où pesait le sort, qui tombe sur lui, puis le touche
    sub('LB.drawDome(ctx,x,y,{a:da,warn:domeWarn(),t:gt});','LB.drawDome(ctx,x,y,{a:da,warn:domeWarn(),t:gt});if(window.__AP&&ph===3)NV.D.avant();')
    sub('(gt-S.domeBurst)/LB.DOME_CRUSH)','(gt-S.domeBurst)/LB.DOME_CRUSH,window.__AP&&S.brise?{ca:-S.brise.h,bleu:S.brise.bleu}:0)')
    sub('if(gt>=th.ta&&gt<=th.tb){if(S.pl.s',"const br=window.__AP?NV.D.rate(th):0;if(br===1)continue;if(gt>=th.ta&&(gt<=th.tb||br)){if(br===2||S.pl.s")
    # trop tard : le sort l'a déjà touché, le dôme éclate à l'appui, rien ne se tient
    sub('if(LB.hero.press(S.pl,gest(),gt)){S.guardT=gt;',"if(window.__AP&&NV.D.tard())return;if(LB.hero.press(S.pl,gest(),gt)){S.guardT=gt;")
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
    sub("if(br===2||S.pl.s!=='act'){if(!th.safe)","if(br===2||S.pl.s!=='act'||window.__AP&&!S.held){if(!th.safe)")
    B='(window.__AP?136:%s)'
    sub('tb:ts+D*(940-HX+R)/1000','tb:ts+D*(940-HX+'+B%'R'+')/1000',2);sub('s1=(940-HX+R)/1000','s1=(940-HX+'+B%'R'+')/1000');sub('s1=(HX+R+60)/1000','s1=(HX+'+B%'R'+'+60)/1000')
    sub('tb:ts+D*((1000-(HX-70))/1080)','tb:ts+D*((1000-(HX-'+B%'70'+'))/1080)');sub('tb:ts+D*((940-HX+80)/1000)','tb:ts+D*((940-HX+'+B%'80'+')/1000)',2)
if Q=='c2-tenirs':
    sub('NV.cone=(c,s,tx,w0,w1',rd('c2-dessus-dessin.js')+'NV.cone=(c,s,tx,w0,w1')
    # le faisceau géant s'écrase sur le dôme et coule par-dessus, jamais dedans
    sub('const a=1-clamp((gt-th.tb)/.6,0,1),w=120;NV.cone(','const a=1-clamp((gt-th.tb)/.6,0,1),w=120;if(NV.D.geant(ctx,top,tx,w*(1+.03*Math.sin(gt*38)),rt,th)){if(gt<th.tb)S.shake=Math.max(S.shake,5);return}NV.cone(')
if Q=='c2-tenir-tot':
    sub('NV.cone=(c,s,tx,w0,w1',rd('c2-dessus-dessin.js')+rd('c2-tenir-tot-dessin.js')+'NV.cone=(c,s,tx,w0,w1')
    # le bouton lève un dôme quand le prochain coup est une vague ; esquive (Voix) ou garde (Ancien) le reste du temps
    sub('const gest=()=>GESTURE[S.phase];',"const gest=()=>S.tenir?'hold':GESTURE[S.phase];")
    sub("if(LB.hero.press(S.pl,gest(),gt)){S.guardT=gt;if(S.phase===2)S.dodgeT=gt;if(S.phase===3)play('shield')}","if(S.pl.s==='ready')S.tenir=window.__AP&&S.phase<3&&NV.D.vise();if(LB.hero.press(S.pl,gest(),gt)){S.guardT=gt;if(S.phase===2&&!S.tenir)S.dodgeT=gt;if(S.phase===3||S.tenir)play('shield')}")
    sub("const p=S.pl,f3=S.phase===3;","const p=S.pl,f3=S.phase===3||S.tenir;");sub("S.holding=S.phase===3&&p.s==='act';","S.holding=f3&&p.s==='act';")
    sub("const domeWarn=()=>S.phase===3&&","const domeWarn=()=>(S.phase===3||S.tenir)&&");sub("return S.phase===3&&S.holding&&S.domeT0","return S.holding&&S.domeT0")
    sub("if(br===2||S.pl.s!=='act'){if(!th.safe)","if(br===2||S.pl.s!=='act'||window.__AP&&!S.held){if(!th.safe)")
    sub("if(ph===1&&p.s==='act'&&play){pose","if(ph===1&&!S.tenir&&p.s==='act'&&play){pose");sub("const tap3=ph===3&&play","const tap3=(ph===3||S.tenir)&&play");sub("if(ph===3&&S.holding){if(tap3)","if(S.holding){if(tap3)")
    sub("if(ph===1&&p.s==='act'&&play||tap3)","if(ph===1&&!S.tenir&&p.s==='act'&&play||tap3)");sub("if(ph===3&&play&&S.learn&&S.learn.th","if(play&&S.learn&&S.learn.th");sub("if(ph===3&&play&&S.domeBurst","if(play&&S.domeBurst")
    # la leçon : la première vague de la Voix attend le dôme ; plus rien en phase III
    sub("!!S.learn&&S.phase===3&&S.form===1&&","!!S.learn&&(window.__AP?S.phase===2:S.phase===3&&S.form===1)&&");sub("o.k==='beam'&&o.hold&&!o.done","o.k===(window.__AP?'wail':'beam')&&o.hold&&!o.done")
    sub("gt<th.ta-BEACON_LEARN.lead","gt<th.ta-(window.__AP?NV.D.TV.attend:BEACON_LEARN.lead)");sub("const LEARN_KEYS=['t0',","const LEARN_KEYS=['t0','tl',")
    # les trois dessins de vague
    sub("else if(th.k==='wail'&&gt<th.tl)drawTears(th);","else if(th.k==='wail'&&th.hold&&gt>=th.tl){drawTears(th);NV.D.larmes(th)}else if(th.k==='wail'&&gt<th.tl)drawTears(th);")
    sub("if(th.k==='wave'&&gt>=th.tl){const big","if(th.k==='wave'&&th.hold&&gt>=th.tl)NV.D.rouille(th);else if(th.k==='wave'&&gt>=th.tl){const big")
    sub("const b=gt-th.ti;if(b>=0&&b<.95){const ok","const b=th.hold?th.res==='hit'?gt-th.okT:-1:gt-th.ti;if(b>=0&&b<.95){const ok")
    sub("if(brise>0)vague(c,front","const fo=NV.D.fond(c,L,gd?1:0,w,h,front,gr);if(!fo&&brise>0)vague(c,front");sub("if(w>h&&w<h+1){const q=w-h;","if(w>h&&w<h+1&&fo!==1){const q=w-h;")
    sub("plank(c,u,5.5,6.8,5.75,","plank(c,NV.D.retard(L,u),5.5,6.8,5.75,");sub("for(const w of L.p1?[t-4.2,u-7.8]:[u-7.8])","for(const w of L.p1?[t-4.2,NV.D.retard(L,u)-7.8]:[NV.D.retard(L,u)-7.8])")
if Q in('c4-tenirs','c4-vortex'):
    A='window.__AP&&'
    # ce qui l'entoure (ronde, pages) laisse 0,3 s pour lever le dôme ; ce qui le frappe (souffle, grande taille, grand feuillet) n'en laisse pas
    sub("if(t<b.from+Z.grace)break;","if(t<b.from+("+A+"b.k==='feuillet'?0:Z.grace))break;")
    sub("q.res='tient';q.parf=true}else rate(q);continue}","q.res='tient';q.parf=true}else if("+A+"q.k!=='souffle'&&gt<q.th+.3)continue;else rate(q);continue}")
    sub('if(!q.res&&q.th>gt-.03&&',"if(!q.res&&q.th>gt-("+A+"q.g==='tenir'&&q.k!=='souffle'?.3:.03)&&")
    sub("b.res='tient';else rateP2(s,b)}","b.res='tient';else if("+A+"b.k==='ronde'&&t<de+.3){if(t>=de+.3-CASSE.chute&&b.se==null){b.se=1;S.serre=gt}continue}else rateP2(s,b)}")
    # relâcher de la phase III : fenêtre commune, trop tôt = le vortex se défait
    sub("t>=b.t-P3T.lacher.avance)","t>=b.t-(window.__AP?LB.hero.dur('dodge').act:P3T.lacher.avance))")
    sub("else{b.h0=null;G.act=G.act.filter(a=>a.k!=='charge')}}","else if(window.__AP){b.t=t+.2;b.tot=G.t0+b.t;b.h0=null;G.act=G.act.filter(a=>a.k!=='charge')}else{b.h0=null;G.act=G.act.filter(a=>a.k!=='charge')}}")
    # le dôme prévient aux trois quarts de la fatigue
    W="warn:window.__AP&&(S.held?S.amb=gt-S.pressT>.75*LB.HERO_T.release.fatigue[S.dk]:S.amb)"
    sub("{a:dome4(LB.domeAlpha(T-S.pressT)),t:T}","{a:dome4(LB.domeAlpha(T-S.pressT)),t:T,"+W+"}");sub("LB.drawDome(c,VX,VY,{a:dome4(v.dome),t:T})","LB.drawDome(c,VX,VY,{a:dome4(v.dome),t:T,"+W+"})");sub("warn:v.domeWarn",W)
    # tenu bien avant le sort : le dôme se voit quand même
    sub("const G=S.g3,sg=G.sg,t=temps3(),p=S.pl,Z=P3T.tenue;","const G=S.g3,sg=G.sg,t=temps3(),p=S.pl,Z=P3T.tenue;if("+A+"S.held&&gt-S.pressT>=LB.HERO_T.release.min&&!G.charge&&!G.act.some(a=>a.k==='tenir'&&a.rel==null)){const n=sg.beats.find(b=>!b.res||b.res==='tient');if(n&&GEST[n.k]==='tenir'){G.act.forEach(a=>{if(a.rel==null)a.rel=gt});G.act.push({k:'tenir',t0:gt,rel:null})}}")
    # un tenir réussi ne compte pas comme un parfait
    sub("arrete3(b,true,true)","arrete3(b,!window.__AP,true)",2)
    sub("S.suite=gt+P2T.debut","S.suite=gt+(window.__AP?1:P2T.debut)")
    # vortex : le sort l'entoure, le dôme se lève, la boule se remplit, elle repart dans la tête du boss
    U="{morceau,star8,pearl,sPt,eclabousse:NS3.eclabousse,m:'%s'}"
    sub("larme(c,b,t,X){const T=b.t0||b.t,","larme(c,b,t,X){if(window.__AP)return VTX4.p3(c,b,t,X,"+U%'encre'+");const T=b.t0||b.t,");sub("etoile(c,b,t,X){const T=b.t0||b.t,","etoile(c,b,t,X){if(window.__AP)return VTX4.p3(c,b,t,X,"+U%'etoile'+");const T=b.t0||b.t,")
    # l'encre passe : sans dôme au contact, il est touché tout de suite
    sub("    if(t<b.t)break;\n    if(g==='libre')","    if(window.__AP&&b.k==='larme'&&!b.tot&&b.h0==null&&t<b.t&&t>=b.t-VTX4.TV.encre.ferme+VTX4.EN.passe){S.rt4={e:G.t0+b.t};rate3(b);if(S.mode!=='play')return;continue}\n    if(t<b.t)break;\n    if(g==='libre')")
    sub("if(k==='larme'){hold(T-2.6);add(T-1.75,","if(k==='larme'){hold(T-2.6);if(window.__AP){add(T-2.38,{X:586,Y:196,a:.06,tear:1,jaw:.2});add(T-2.34,{X:586,Y:196,a:.05,tear:0,jaw:.2});add(T-1.5,{X:600,Y:188,a:.12,jaw:.15});add(T-1.34,{X:578,Y:202,a:-.07,jaw:.75});add(T-.55,{X:582,Y:200,a:-.05,jaw:.6});add(T-.2,{X:606,Y:196,a:0})}else add(T-1.75,")
    sub("b.h0=temps3();G.act.push({k:'charge'","b.h0=b.h1=temps3();b.T0=b.t;G.act.push({k:'charge'")
    sub("else if(window.__AP){b.t=t+.2;b.tot=G.t0+b.t;","else if(window.__AP){b.t=t+.2;b.tot=G.t0+b.t;S.brise={t:gt,bleu:true};")
    sub("if(a.k==='charge'&&r<.1)v.pose='hold';","if(a.k==='charge'&&r<.1)v.pose='hold';if(window.__AP&&a.k==='charge'&&r<.22)v.dome=Math.max(v.dome,LB.domeAlpha(e)*(r<0?1:1-S01(r,0,.22)));")
    sub("if(vr>0)anneau(70,true);for(const q of ronde)","for(const f of VTX4.DOS.splice(0))f();if(vr>0)anneau(70,true);for(const q of ronde)")
    sub("GE3.requin(Rq,sg,t);","GE3.requin(Rq,sg,t);VTX4.secoue(Rq,sg,t);")
    sub("if(a.k==='tenir')v.dome=Math.max(v.dome,LB.domeAlpha(d)","if(a.k==='tenir'||window.__AP&&a.k==='boule')v.dome=Math.max(v.dome,LB.domeAlpha(d)")
    sub("if(k==='ombre'){const act=","if(k==='ombre'&&window.__AP)VTX4.p2(c,b,s,t,dev);else if(k==='ombre'){const act=")
    sub("for(const a of G.act)if(a.k==='boule'&&T>=a.t0+.06)","for(const a of G.act)if(!window.__AP&&a.k==='boule'&&T>=a.t0+.06)")
    sub("if(LB.hero.judgeRelease(d,S.dk)!=='ok'){if(a)a.rel=gt;return}","if(window.__AP&&!c.b.res&&heureP2(scene())<c.b.t-LB.hero.dur('dodge').act){if(a)a.rel=gt;c.b.tot=gt+.2;S.brise={t:gt,bleu:true};son('eclat');return}if(LB.hero.judgeRelease(d,S.dk)!=='ok'){if(a)a.rel=gt;return}")
    sub("for(const b of s.b.slice()){if(finiP2(b))continue;","for(const b of s.b.slice()){if(finiP2(b))continue;if(b.tot){if(gt>=b.tot)rateP2(s,b);continue}")
    sub("if(!b.res&&b.t>t-.03&&de-t<P2T.vue[b.g]","if(!b.res&&!b.tot&&b.t>t-.03&&de-t<P2T.vue[b.g]")
# les effets communs (parfait, contre) lisent l'heure réelle : ici elle avance avec le combat (__tic, un pas), donc la pause et le ralenti les suivent
pre="<script>window.__h=1000;performance.now=()=>window.__h;window.__tic=()=>{window.__h+=1000/60};window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);for(const t of ['keydown','keyup'])window.addEventListener(t,e=>{e.stopImmediatePropagation();if(window.__key)window.__key(e)},true);</script>"
i=s.index('<head>')+6;s=s[:i]+pre+s[i:]
i=s.rindex('</body>');s=s[:i]+rd('planche.html')+s[i:]
s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
T={'c1-souffle':'Le souffle de feu du Chapitre I','c1-souffle-rapide':'Le souffle de feu, sort rapide','c4-pages':'Le long flot de pages du Chapitre IV','c2-dessus':'Rayons et vagues du Chapitre II','c2-tenirs':'Tenir trop tard, Chapitre II','c4-tenirs':'Tenir et relâcher au Chapitre IV','c4-vortex':'Les vortex du Chapitre IV','c3-casse':'Tenir raté au Chapitre III','c3-tenirs':'Les tenirs du Chapitre III','c2-tenir-tot':"Tenir dès la Voix et l'Ancien, Chapitre II"}[Q]
s=re.sub(r'<title>.*?</title>',f'<title>LumenBell · {T}, avant / après</title>',s,count=1)
o=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/f'audit-{Q}.html'
o.write_text(s,encoding='utf-8');print(o,len(s)//1024,'Ko')
