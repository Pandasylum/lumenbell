import pathlib,re,sys
R=pathlib.Path('/tmp/w/repo');S=pathlib.Path('/home/user/lumenbell')
def ed(f,*prs):
    s=(S/f).read_text(encoding='utf-8')
    for a,b in prs:
        assert s.count(a)==1,(f,s.count(a),a[:80]);s=s.replace(a,b)
    (R/f).write_text(s,encoding='utf-8')
NEW='window.__avant!==1'
ed('shared/js/00-lb.js',("LB.dpr=Math.min(LB.DPR_MAX,window.devicePixelRatio||1);","""/* type d'écran (LB.ECRAN_T) : pc = fenêtre large, tel = téléphone en paysage */
LB.ECRAN_T={pcMq:'(min-width:901px) and (min-height:521px) and (min-aspect-ratio:5/4)',telMq:'(max-height:520px) and (orientation:landscape)',
  pc:{side:14,padV:12,ward:136,net:1.5,feat:{b:3}},tel:{feat:{b:3}}};
LB.neuf="""+NEW+""";LB.pc=LB.neuf&&matchMedia(LB.ECRAN_T.pcMq).matches;
/* image nette au PC : un pixel dessiné par pixel affiché, par quarts, entre 1 et net */
LB.dpr=(()=>{const r=window.devicePixelRatio||1,P=LB.ECRAN_T.pc;if(!LB.pc||LB.coarse)return Math.min(LB.DPR_MAX,r);
  const aw=Math.min(innerWidth-2*P.side,(innerHeight-2*P.padV)*16/9),net=window.__net||P.net;return Math.min(LB.DPR_MAX,Math.max(1,r,Math.min(net,Math.ceil(aw*r/960*4-.2)/4)))})();"""))
ed('shared/js/28-ui.js',
 ("LB.LAND_CSS()+LB.CHARTE_CSS()}","LB.LAND_CSS()+LB.CHARTE_CSS()+(LB.neuf?LB.ECRAN_CSS():'')}"),
 ("LB.fromHub=(()=>{","LB.fromHub=!!window.__hub||(()=>{"),
 ("R.style.setProperty('--fit','1');","R.style.setProperty('--fit','1');if(LB.neuf&&matchMedia(LB.ECRAN_T.pcMq).matches)return;"),
 ("hr.insertBefore(b,mb);","if(LB.neuf&&document.getElementById('langs'))document.getElementById('langs').prepend(b);else hr.insertBefore(b,mb);"),
)
ed('shared/js/31-feats.js',("tEl.style.transform='translate(-50%,'+","tEl.style.transform='translate('+(LB.neuf&&LB.$('stage')&&(LB.pc||matchMedia(LB.ECRAN_T.telMq).matches)?'0':'-50%')+','+"))
ed('shared/js/32-ailes.js',
 ("const land=matchMedia('(max-height:'+T.low+'px) and (orientation:landscape)').matches;","const land=LB.pc||matchMedia('(max-height:'+T.low+'px) and (orientation:landscape)').matches;"),
 ("{const sw=innerWidth-2*T.side,sh=innerHeight-2*T.padV,","{const Q=LB.pc?LB.ECRAN_T.pc:T,sw=innerWidth-2*Q.side,sh=innerHeight-2*Q.padV,"))
ed('shared/js/24-cine.js',("const L=T.land,mm=matchMedia('(max-height:'+L.low+'px) and (orientation:landscape)').matches;","const L=T.land,mm=LB.pc||matchMedia('(max-height:'+L.low+'px) and (orientation:landscape)').matches;"))
ed('shared/js/34-menu-scene.js',("const T=LB.MENU_SCENE_T,S=T.S,","const T=LB.MENU_SCENE_T,S=LB.pc?Math.max(T.S,LB.dpr):T.S,"))
ed('shared/parts.txt',("js/35-charte.js","js/35-charte.js\njs/36-ecran.js"))
(R/'shared/js/36-ecran.js').write_text(pathlib.Path('/tmp/w/src/ecran.js').read_text())
import re as _r
for f in ['repo/shared/js/36-ecran.js']:
    p=pathlib.Path('/tmp/w/'+f);p.write_text(p.read_text()+"\nif(window.__pl)window.LB=LB;\n")
