# Planche « L'Ancien de Rouille » (C2 phase II) : le vrai C2 construit (site/ch2/index.html) + patch.py (accroches) + apres.js (dessins Après) + bar.js (bandeau).
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : horloge pas à pas et __ev, jamais dans la planche livrée)
import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site/ch2/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x,s.count(x));s=s.replace(x,y)
exec((H/'patch.py').read_text(encoding='utf-8'))
# le décor de la cale est celui du fil « Refaire les fonds et cinés du C2 » (planches/src-c2-fonds, copié dans fonds/) : c'est lui qui dessine le mur et ses états
rep("function plafond(){const a=LB.ailes.X,","function plafond(){if(ANP.fix){ctx.save();ctx.translate(-DX,0);PL.CALE.plafond(ctx);ctx.restore();return}const a=LB.ailes.X,")
CALE='\n'.join((H/'fonds'/f).read_text(encoding='utf-8') for f in ['00-kit.js','10-phare.js','30-recifs.js','40-cale.js'])+"\n(()=>{for(const k of['fond','vie','haut','sol','avant','vieAvant']){const a=DEC.CALE[k];DEC.CALE[k]=function(...x){return ANP.fix?PL.CALE[k](...x):a.apply(DEC.CALE,x)}}})();\n"
add=CALE+'\n'.join((H/f).read_text(encoding='utf-8') for f in ['bar.js'])+'\n'+('window.__ev=s=>eval(s);' if cap else '')
end='S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);'
rep(end,add+end)
if cap:s=s.replace('<script>','<script>window.__cap=1;window.__now=performance.now.bind(performance);(function(){const Q=[];let N=0;window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};performance.now=()=>N;window.__tick=ts=>{N=ts;const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
s=s.replace('<title>','<title>Planche · L’Ancien de Rouille · ',1)
o=pathlib.Path(a[1] if len(a)>1 else H/'c2-ancien.html');o.write_text(s,encoding='utf-8');print(o,len(s))
