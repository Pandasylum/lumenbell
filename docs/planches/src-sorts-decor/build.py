# Planche « sorts de décor » (C2 et C3) : le vrai chapitre construit (site/chN/index.html = Avant) + cN.js (Après) + bar.js (comparateur).
# Usage : python3 build.py [dépôt] [dossier de sortie] [--cap]   (--cap : horloge pas à pas et __ev pour capturer, jamais dans la planche livrée)
import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).parent;O=pathlib.Path(a[1]) if len(a)>1 else H.parent
def page(n,reps,end,title,fns=()):
  s=(R/f'site/ch{n}/index.html').read_text(encoding='utf-8')
  for st,rr in fns:   # remplacements bornés à une fonction (du nom jusqu'à la fonction suivante)
    assert s.count('\n'+st)==1,(n,st);i=s.index('\n'+st);j=s.index('\nfunction ',i+5);f=s[i:j]
    for x,y in rr:
      assert f.count(x)>=1,(n,st,x);f=f.replace(x,y)
    s=s[:i]+f+s[j:]
  for x,y in reps:
    assert s.count(x)==1,(n,x,s.count(x));s=s.replace(x,y)
  add=(H/f'c{n}.js').read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
  assert s.count(end)==1,(n,'end');s=s.replace(end,add+end)
  if cap:s=s.replace('<script>','<script>(function(){const Q=[];window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};window.__tick=ts=>{const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
  s=s.replace('<title>','<title>Planche · '+title+' · ',1)
  o=O/(f'sorts-decor-c{n}'+('-cap' if cap else '')+'.html');o.write_text(s,encoding='utf-8');print(o,len(s))
# ---- C2, phase II (l'Ancien de Rouille) : planche, clous, éclats, chaîne ----
if '--c3' not in sys.argv:page(2,[  # --c3 : C3 seul (le C2 est codé en jeu depuis la PR 378, sa planche se construit sur le site d'avant)
 ("function plancheCale(x,y,a,L,al){","function plancheCale(x,y,a,L,al){if(VD.on)return VD.planche(x,y,a,L,al);"),
 ("function clouCale(x,y,a,lit){","function clouCale(x,y,a,lit){if(VD.on)return VD.clou(x,y,a,lit);"),
 ("function sparkM(x,y,k,n,d,col,seed){","function sparkM(x,y,k,n,d,col,seed){if(VD.on)return VD.copeaux(x,y,k,n,d,col,seed);"),
 ("if(u<FT&&!th.done){ctx.globalCompositeOperation='lighter';glow(x,y1,F.glowR","if(u<FT&&!th.done&&!VD.on){ctx.globalCompositeOperation='lighter';glow(x,y1,F.glowR"),
 ("ell(x,y1,F.endR+F.outPad,F.endR*1.4+F.outPad,FER.out);ell(x,y1,F.endR,F.endR*1.4,FER.mid);","if(VD.on)VD.manille(x,y1,th.done?0:clamp(u/(FT*F.enter),0,1));else{ell(x,y1,F.endR+F.outPad,F.endR*1.4+F.outPad,FER.out);ell(x,y1,F.endR,F.endR*1.4,FER.mid)}"),
 ("    if(dt<.1)plancheCale(q.x,q.y,an,L,1);","    if(VD.on)VD.trou(hp);if(dt<.1)plancheCale(q.x,q.y,an,L,VD.on?clamp((gt-hp.ti-.2)/VDT.entree,0,1):1);"),
 # comparateur : garde automatique, sort forcé (rien de cela ne va dans le jeu)
 ("else if(stops(th)){success(","else if((VD.garde&&VD.run)||stops(th)){success("),
 ("  if(rage){(rage>1?dwave:lame)();return fin()}","  if(VD.force){const F=VD.force;VD.force=null;({harpoon,surge,lame,dchain:G(()=>{T.push({k:'dchain',t0:t,ti:t+SP.glas.chain*f});t+=(SP.glas.chain+SP.glas.after)*f})})[F]();return fin()}\n  if(rage){(rage>1?dwave:lame)();return fin()}"),
],"S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);","Sorts de décor C2")
# ---- C3, phase I (les égarés) : écorce, épine, liane ----
page(3,[
 ("function slab(c,x,y,r,rot,gk){","function slab(c,x,y,r,rot,gk){if(VD.on)return VD.ecorce(c,x,y,r,rot,gk);"),
 ("function slabBits(c,x0,y0,d,seed,al){","function slabBits(c,x0,y0,d,seed,al){if(VD.on)return VD.miettes(c,x0,y0,d,seed,al);"),
 ("function thorn2(c,x,y,ang,s,al,amber){","function thorn2(c,x,y,ang,s,al,amber){if(VD.on)return VD.epine(c,x,y,ang,s,al,amber);"),
 ("function liana(c,pts,al,dry){","function liana(c,pts,al,dry){if(VD.on)return VD.liane(c,pts,al,dry);"),
 ("[[46,VE[0]],[32,VE[1]],[18,VE[2]],[7,VE[3]]].forEach(","(VD.on?VD.TRAINE:[[46,VE[0]],[32,VE[1]],[18,VE[2]],[7,VE[3]]]).forEach("),
 ("X.save();X.globalCompositeOperation='screen';gl(X,hp[0],hp[1],40+30*k,'185,207,90',.5*k);X.restore();","if(!VD.on){X.save();X.globalCompositeOperation='screen';gl(X,hp[0],hp[1],40+30*k,'185,207,90',.5*k);X.restore()}"),
 ("[[2.4-j*.5,'rgba(156,194,58,'+(.6-j*.15)+')']]","[[2.4-j*.5,'rgba('+(VD.on?VDT.filet:'156,194,58')+','+(.6-j*.15)+')']]"),
 ("[[3-j*.6,'rgba(185,207,90,'+(.6-j*.15)+')']]","[[3-j*.6,'rgba('+(VD.on?VDT.filet:'185,207,90')+','+(.6-j*.15)+')']]"),
 ("function vineS(P,w0,w1,front,burn,thorn){","function vineS(P,w0,w1,front,burn,thorn){if(VD.on)return VD.tige(P,w0,w1,front,burn,thorn);"),
 ("Pz([[0,0],[sd*10,-5],[sd*18,0],[sd*10,4]],burn?lerpC(VE[1],'#ffae2a',burn):VE[1]);Pz([[0,0],[sd*10,-5],[sd*18,0]],burn?'#ffd25e':VE[2])","Pz([[0,0],[sd*10,-5],[sd*18,0],[sd*10,4]],burn?lerpC(VE[1],'#ffae2a',burn):VD.on?VDT.feuille[1]:VE[1]);Pz([[0,0],[sd*10,-5],[sd*18,0]],burn?'#ffd25e':VD.on?VDT.feuille[2]:VE[2])"),
 ("rib(Q,11-i*.6,7,i%2?'#1f160d':'#2b2014','rgba(214,214,160,.3)');line(Q.filter((q,j)=>j%2===0),GREEN(.2+.5*rgm),1.2)","if(VD.on)VD.brin(Q,11-i*.6,7,{back:i%2,sap:.5*rgm});else{rib(Q,11-i*.6,7,i%2?'#1f160d':'#2b2014','rgba(214,214,160,.3)');line(Q.filter((q,j)=>j%2===0),GREEN(.2+.5*rgm),1.2)}"),
 # comparateur : garde automatique (rien de cela ne va dans le jeu)
 ("if(inwin)okTh(th,th.ti-p.at<=D.perfect);else missTh(th)}","if(inwin||(VD.garde&&VD.run))okTh(th,false);else missTh(th)}"),
],"applyLang();LB.loop.add(loop);","Sorts de décor C3",[
 ("function binds(",[("rib(Q,13-i*2,8-i*2,'#241a10','rgba(214,214,160,.35)');line(Q,GREEN((.25+.55*rg)*(.6+.4*beat(t-i*.1))),1.6);for(let j=2;j<Q.length;j+=3)","if(VD.on)return VD.brin(Q,13-i*2,8-i*2,{thorn:1,sap:.55*rg*(.6+.4*beat(t-i*.1))});rib(Q,13-i*2,8-i*2,'#241a10','rgba(214,214,160,.35)');line(Q,GREEN((.25+.55*rg)*(.6+.4*beat(t-i*.1))),1.6);for(let j=2;j<Q.length;j+=3)")]),
 ("function mound(",[("rib(Q,12-RN(i)*5,5,i%2?'#1f160d':'#2b2014','rgba(214,214,160,.2)');line(","if(VD.on){VD.brin(Q,12-RN(i)*5,5,{back:i%2,sap:.5*rg*(.5+.5*beat(t-i*.06))});continue}rib(Q,12-RN(i)*5,5,i%2?'#1f160d':'#2b2014','rgba(214,214,160,.2)');line(")]),
 ("function ronceJet(",[("rib(Q,14,7,'#241a10','rgba(214,214,160,.35)');line(Q,GREEN(.55),1.6);","if(VD.on)VD.brin(Q,14,7,{});else{rib(Q,14,7,'#241a10','rgba(214,214,160,.35)');line(Q,GREEN(.55),1.6)}"),("'#3a2b19'","(VD.on?VDT.os[1]:'#3a2b19')")]),
 ("function whip2(",[("rib(Q,12,5,'#241a10','rgba(214,214,160,.35)');line(Q,GREEN(.5),1.4);","if(VD.on)VD.brin(Q,12,5,{});else{rib(Q,12,5,'#241a10','rgba(214,214,160,.35)');line(Q,GREEN(.5),1.4)}"),("'#3a2b19'","(VD.on?VDT.os[1]:'#3a2b19')")]),
 ("function ballDraw(",[("rib(P,9-i*.6,3,i%2?'#2e2214':'#3a2b19','rgba(214,214,160,.35)')","(VD.on?VD.brin(P,9-i*.6,3,{back:i%2}):rib(P,9-i*.6,3,i%2?'#2e2214':'#3a2b19','rgba(214,214,160,.35)'))"),("]],'#3a2b19')","]],VD.on?VDT.os[1]:'#3a2b19')")]),
])
