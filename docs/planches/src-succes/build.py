# Planche « succès » : le vrai hub (site/index.html) avec la proposition injectée. python3 build.py [dépôt] [sortie]
import pathlib,base64,gzip,sys,json,subprocess
H=pathlib.Path(__file__).resolve().parent;D=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2])
s=(D/'site/index.html').read_text(encoding='utf-8')
import re
m=re.search(r'<link[^>]*fonts\.css[^>]*>',s)
assert m
s=s.replace(m.group(0),'<style>'+(D/'build/fonts.css').read_text(encoding='utf-8')+'</style>')
a='function drawBell(c,x,y,s,lit,ang,tint,g,sel,tiers){';assert s.count(a)==1;s=s.replace(a,'window.__glyph=glyph;\n'+a)
a='const HB=(()=>{';assert s.count(a)==1
proto='window.LB=LB;\nif(!window.__avant){const GLYPH=window.__glyph;\n'+(H/'textes.js').read_text(encoding='utf-8').split("if(typeof module")[0]+(H/'proto.js').read_text(encoding='utf-8')+'}\n'
s=s.replace(a,proto+a)
(out.parent/'hub-proto.html').write_text(s.replace('<script>','<script>'+(H/'pre.js').read_text(encoding='utf-8')+'</script><script>',1),encoding='utf-8')
p=(H/'planche.html')
if p.exists():
    t=p.read_text(encoding='utf-8');tab=subprocess.run(['node',str(H/'tableau.js')],capture_output=True,text=True,check=True).stdout
    t=t.replace('<!--TABLEAU-->',tab).replace('/*PAGES*/','const PAGE='+json.dumps(base64.b64encode(gzip.compress(s.encode(),9)).decode())+';\nconst PRE='+json.dumps((H/'pre.js').read_text(encoding='utf-8')).replace('</','<\\/')+';')
    for n in ('combat-pc','combat-tel'):
        q=H/(n+'.jpg')
        if q.exists():t=t.replace('<!--'+n+'-->','data:image/jpeg;base64,'+base64.b64encode(q.read_bytes()).decode())
    out.write_text(t,encoding='utf-8');print(len(t)//1024,'Ko')
