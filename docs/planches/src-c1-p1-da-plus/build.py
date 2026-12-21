import pathlib,re,sys
H=pathlib.Path(__file__).parent
s=pathlib.Path('/home/user/lumenbell/site/ch1/index.html').read_text(encoding='utf-8')
def rep(x,y,k=1):
  global s
  assert s.count(x)==k,(x[:90],s.count(x));s=s.replace(x,y)
rd=lambda f:(H/f).read_text(encoding='utf-8')
exec(rd('patch.py'))
E='LB.loop.add(frame);\n})();\n</script>'
import json
COUT=(H/'cout.html').read_text(encoding='utf-8') if (H/'cout.html').exists() else ''
rep(E,E.replace('LB.loop.add(frame);','const PAGE='+json.dumps(rd('page.html').replace('COUT',COUT),ensure_ascii=False).replace('</','<\\/')+';\n'+rd('scene.js')))
s=re.sub(r'<title>[^<]*</title>','<title>LumenBell · P1 du C1 · avant et après</title>',s,count=1)
s=s.replace('</head>','<style>'+rd('page.css')+'</style></head>',1)
s=s.replace('<script>','<script>'+rd('pre.js')+'</script><script>',1)
pathlib.Path('/tmp/c1-p1-da-plus.html').write_text(s,encoding='utf-8');print(len(s))
