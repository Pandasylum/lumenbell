# Planche « Le hub en affiche » : le vrai hub du jeu (site/index.html) avec la proposition à côté du dessin actuel.
# Usage : python3 build.py <dépôt> <page du hub> [planche.html]. Lit le dépôt, ne l'écrit pas.
import sys,pathlib,base64,gzip
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1])
import subprocess;subprocess.run([sys.executable,'patch.py',str(R)],cwd=H,check=True)
rd=lambda f:(H/f).read_text(encoding='utf-8')
s=(R/'site/index.html').read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
rep("const $=id=>document.getElementById(id);\nconst CH=n","""/* composition d'affiche : écran large d'au moins minR (largeur / hauteur) et plus haut que lowH ; parts de la hauteur, sauf mention. L = largeur utile (part de la hauteur au plus) */
HUB_T.affiche={minR:1.3,L:2.12,lune:{x:.655,y:.325,r:.315},hz:.405,cen:{x:.655,y:.6},rx:.275,ry:.195,ang:[106,164,226,286,350,53],s:{lo:.42,k:1.3,p:1.6},hero:{x:.2,y:.872,s:1.32},nue:40,titre:.112};
const $=id=>document.getElementById(id);\nconst CH=n""")
rep("const backN=+params.get(LB.HUB.back)||0;","const backN=+params.get(LB.HUB.back)||(window.__fini!=null?1:0);")
rep("function measure(){","""function affiche(){const A=HUB_T.affiche,u=Math.min(W/960,H/540),L=Math.min(W,A.L*H),ox=(W-L)/2,cen={x:ox+L*A.cen.x,y:H*A.cen.y,u};
  const towers=A.ang.map((a,i)=>{const r=a*Math.PI/180,depth=(Math.sin(r)+1)/2,s=u*(A.s.lo+A.s.k*Math.pow(depth,A.s.p));return{n:i+1,x:cen.x+Math.cos(r)*L*A.rx,y:cen.y+Math.sin(r)*H*A.ry,s,depth,h:HUB_T.fig.h*s,w:HUB_T.fig.w*s}});
  return{aff:true,L,ox,towers,cen,ord:[[0,3],[0,2],[1,4],[-1,1],[2,5],[-1,0]],hz:H*A.hz,mx:ox+L*A.lune.x,my:H*A.lune.y,mr:Math.min(H*A.lune.r,L*.19),vp:{x:ox+L*A.hero.x,y:H*A.hero.y,s:A.hero.s*u}}}
const estAffiche=()=>PLN.apres&&W/H>=HUB_T.affiche.minR&&H>HUB_T.lowH;
function measure(){if(estAffiche())return affiche();""")
rep("return{towers,cen,hz:H*F.hz[o],","return{ord:[[0,2,3],[1,1,4],[2,0,5]],towers,cen,hz:H*F.hz[o],")
rep("let drawnAt=0,wdAt=0;",rd('scene.js')+"let drawnAt=0,wdAt=0;")
rep("try{HB.draw()}catch(e){}","try{(PLN.apres?HB2:HB).draw()}catch(e){if(!window.__e){window.__e=1;console.error(e.stack)}}")
rep("try{HB.draw()}catch(e){safely(","try{(PLN.apres?HB2:HB).draw()}catch(e){safely(")
rep("cv.height=Math.round(H*D);geo=measure()}","cv.height=Math.round(H*D);geo=measure();const R=document.documentElement;R.classList.toggle('affiche',!!geo.aff);{const b=$('featBtn'),f=$('tutoBtn');if(geo.aff){if(b.parentNode!==f.parentNode)f.before(b)}else if(b.parentNode===f.parentNode)$('setBtn').after(b)}if(geo.aff){R.style.setProperty('--affX',Math.round(geo.ox+geo.L*.045)+'px');R.style.setProperty('--affY',Math.round(H*.032)+'px');R.style.setProperty('--titleFs',Math.round(Math.min(H*HUB_T.affiche.titre,geo.L*.066))+'px')}}")
rep("document.documentElement.style.setProperty('--titleFs',low?HUB_T.title.low:HUB_T.title.fs);","if(!estAffiche()||w!==W||h!==H)document.documentElement.style.setProperty('--titleFs',low?HUB_T.title.low:HUB_T.title.fs);")
rep("function featTop(){","function featTop(){const h=$('hfeat'),q=$('brand').getBoundingClientRect(),cote=!!(geo&&geo.aff)&&q.right+820+48<=innerWidth;h.style.placeItems=cote?'start end':'';if(cote){h.style.setProperty('--ftop','72px');return}")
rep("function featFit(){const b=$('featBtn');b.classList.remove('ico');","function featFit(){const b=$('featBtn');b.classList.remove('ico');if(geo&&geo.aff)return;")
rep("</style>","html.affiche .hhead{left:var(--affX);right:auto;top:var(--affY);padding-top:0;text-align:left}html.affiche #featBtn{position:relative;top:auto;left:auto}html.affiche .brand{letter-spacing:.035em;padding-left:0}\n</style>")
rep("function endSeen(n){return LB.store.get('lb-ch'+n+'-end','0')==='1'}","function endSeen(n){return n<=PLN.fini}")
rep("function readLit(){","function readLit(){return PLN.lit.slice();")
rep("LB.store.set(LIT,JSON.stringify(doneOf(now)));","PLN.lit=doneOf(now);")
rep("location.href=c.path+'?from='+LB.HUB.from","PLN.hub.retour()")
rep("LB.hubStart=start;","""LB.hubStart=start;PLN.maj=()=>{close(false);geo=null;layout();setTimeout(featFit,80)};PLN.hub={etat(k){PLN.fini=k;PLN.lit=[];for(let i=1;i<k;i++)PLN.lit.push(i);PLN.hub.retour();celebrate()},retour(){vfx.enter=null;vfx.spark=null;leaving=false;$('hub').classList.remove('vfx-leave');$('hcard').classList.remove('vfx-out');close(false);amb.start()},ouvre:n=>open(n),dessine(t){T=t;(PLN.apres?HB2:HB).draw()},vu:()=>geo};""")
s=s.replace('<script>','<script>'+rd('pre.js')+'</script><script>',1)
pathlib.Path(sys.argv[2]).write_text(s,encoding='utf-8')
if len(sys.argv)>3:
    z=base64.b64encode(gzip.compress(s.encode(),9)).decode();p=rd('planche.html');assert p.count('/*PAGE*/')==1
    pathlib.Path(sys.argv[3]).write_text(p.replace('/*PAGE*/','const PAGE="'+z+'";'),encoding='utf-8')
