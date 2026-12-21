# Planche « hub et menus » : les vraies pages du jeu (site/), avec la proposition glissée à côté du dessin actuel (bascule avant / après).
# Usage : python3 build.py <dépôt> <dossier des pages> [planche.html]. Lit le dépôt, ne l'écrit pas.
import sys,re,pathlib,base64,gzip,json
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);O=pathlib.Path(sys.argv[2])
rd=lambda f:(H/f).read_text(encoding='utf-8')
def rep(s,a,b,k=1):
    assert s.count(a)==k,(s.count(a),a[:90]);return s.replace(a,b)
PRE='<script>'+rd('pre.js')+'</script>'
def page(p,f):
    s=(R/'site'/p).read_text(encoding='utf-8');s=f(s);s=s.replace('<script>',PRE+'<script>',1);d=O/p;d.parent.mkdir(parents=True,exist_ok=True);d.write_text(s,encoding='utf-8');return s
def hub(s):
    s=rep(s,'function draw(){const R=rm(),cen=geo.cen;','function draw(){if(PLN.apres)return HB.draw();const R=rm(),cen=geo.cen;')
    s=rep(s,'let drawnAt=0,wdAt=0;',rd('kit.js')+rd('hub.js')+'let drawnAt=0,wdAt=0;')
    s=rep(s,"function endSeen(n){return LB.store.get('lb-ch'+n+'-end','0')==='1'}","function endSeen(n){return n<=PLN.fini}")
    s=rep(s,"function readLit(){","function readLit(){return PLN.lit.slice();")
    s=rep(s,"LB.store.set(LIT,JSON.stringify(doneOf(now)));","PLN.lit=doneOf(now);")
    s=rep(s,"location.href=c.path+'?from='+LB.HUB.from","PLN.entre(c.n)")
    s=rep(s,"LB.hubStart=start;","LB.hubStart=start;PLN.hub={etat(k){PLN.fini=k;PLN.lit=[];for(let i=1;i<k;i++)PLN.lit.push(i);close(false);vfx.enter=null;leaving=false;$('hub').classList.remove('vfx-leave');$('hcard').classList.remove('vfx-out');if($('gate').hidden)celebrate()},retour(){vfx.enter=null;vfx.spark=null;leaving=false;$('hub').classList.remove('vfx-leave');$('hcard').classList.remove('vfx-out');close(false);amb.start()},HB,draw:()=>draw(),geo:()=>geo};")
    return s
def menu(n,js):
    def f(s):
        s=rep(s,"LB.fromHub=(()=>{","LB.fromHub=(()=>{return true;")
        i=s.index('const MSC'+str(n)) if n>1 else s.index('const MS_T=')
        a,b=s[:i],s[i:]
        # l'ancienne scène se tait quand la nouvelle est affichée
        m=re.search(r'const ouvert=!menu\.hidden&&!document\.hidden;',b);b=b[:m.start()]+'const ouvert=!menu.hidden&&!document.hidden&&!PLN.apres;'+b[m.end():]
        b=b.replace('return{maj};','PLN.majs.push(maj);'+('PLN.vieux={cv,image(t){if(cv.width!==CW){cv.width=CW;cv.height=CH}if(!far)decor();image(t,false)}};' if n==1 else '')+'return{maj};',1)
        e=b.index('})();',b.index('PLN.majs.push(maj)'))+5
        return a+b[:e]+'\n'+rd('kit.js')+rd('menu.js')+rd(js)+b[e:]
    return f
done={}
for p,f in [('index.html',hub)]+[(f'ch{n}/index.html',menu(n,f'm{n}.js')) for n in(1,2,3) if (H/f'm{n}.js').exists()]:done[p]=page(p,f);print(p,len(done[p]))
if len(sys.argv)>3:
    z={('hub' if p=='index.html' else p[:3]):base64.b64encode(gzip.compress(s.encode(),9)).decode() for p,s in done.items()}
    out=rep(rd('planche.html'),'/*PAGES*/','const PAGES='+json.dumps(z)+';');pathlib.Path(sys.argv[3]).write_text(out,encoding='utf-8');print(sys.argv[3],len(out))
