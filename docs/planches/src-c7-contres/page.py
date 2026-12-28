"""La page : un géant par bouton, avant et après, du percer à « Il nous valide », la barre des temps sous l'image ; puis ceux qui restent à animer, une idée et une image clé chacun.
Chaque géant est une scène entière, dans son cadre ; ce que les scènes ont en commun (polices, sons, code) n'est rangé qu'une fois, compressé."""
import base64,gzip,json,pathlib,re
H=pathlib.Path(__file__).resolve().parent
IDEES=[('Colosse','Gardien du pont, il tient jusqu’au bout','Notre esprit lui abat sa crosse sur le crâne, à deux mains. Il plie, plante ses mains dans les dalles et porte encore, comme la pile d’un pont, pendant que tout son feu part à la voûte. Puis la pile cède et il s’effondre en braises.'),
('Ancien','La mer le reprend','La hache ouvre l’eau en deux, et lui avec. Deux murs d’eau montent des deux côtés, puis se referment : il coule debout. Sa cloche sonne une dernière fois sous la surface, et l’eau redevient lisse.'),
('Cerf','Sa ramure redevient un arbre','La faux passe d’un seul grand tour et emporte toutes les feuilles de la salle. Son corps s’ouvre en feuillage et en lucioles. Sa ramure tombe, prend racine entre les dalles et grandit.'),
('Scribe','Rayé d’un trait','L’épée le barre comme une ligne fausse. Il se déchire de haut en bas, ses pages volent dans toute la salle. Son encre court jusqu’au grand livre, qui se referme d’un coup.'),
('Désenchaînée','Debout, sans rien qui la retienne','L’ancre se prend dans ses chaînes et tire. Elles cassent une à une et le jour tombe de la voûte. Pour la première fois elle se redresse, lève le casque vers la lumière, et part en cendre debout.')]
CSS='''.idee{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:18px;align-items:center;margin:0 0 22px}.idee img{width:100%;display:block;border:1px solid var(--line)}.idee h3{font:600 20px/1.3 "Alegreya SC",serif;color:var(--acc);margin:0 0 6px}.idee p,.note{margin:0;max-width:62ch}h2{font:600 22px/1.3 "Alegreya SC",serif;margin:30px 0 12px}.note{color:var(--mut)}
@media(max-width:700px){.idee{grid-template-columns:minmax(0,1fr);gap:8px}}
'''
def scene(p,un):
    p,n=re.subn('Chapitre VII · Phase I · Les combos d[^<]*','Les contres finaux',p);assert n==2
    p=un(p,'</style>','h1{display:none}body{padding:0;max-width:none}canvas{max-height:none!important}#sc{position:static}</style>')
    i=p.index('<div class="bar" id="niv">');j=p.index('<div id="vues"></div>',i)
    p=p[:i]+'<div class="bar" id="ver"><b>Version</b><button data-v="0">Avant</button><button data-v="1">Après</button></div><div id="vues" hidden></div><div id="res" hidden></div>'+p[j+len('<div id="vues"></div>'):]
    # la scène ne garde que la fin : du percer à l'accord du fantôme
    p=un(p,"let cur=0,t=0,","let cur=0,VER=1,T0=0,t=0,")
    p=un(p,"$('#tl i').style.width=t/d*100+'%'","$('#tl i').style.width=(t-T0)/(d-T0)*100+'%'")
    p=un(p,"if(!garde)t=0;","PL.version(VER);G=gestes();T0=Math.max(0,G[0][0]-.9);if(!garde)t=T0;")
    p=un(p,"map(q=>q*d);","map(q=>T0+q*(d-T0));")
    p=un(p,"G=p.ge().map(g=>[g[0],g[1],g[2],g[3]]);","")
    p=un(p,"m.style.left=g[0]/d*100+'%';m.style.width=(g[1]-g[0])/d*100+'%'","m.style.left=(g[0]-T0)/(d-T0)*100+'%';m.style.width=(g[1]-g[0])/(d-T0)*100+'%'")
    p=un(p,"saute((e.clientX-r.left)/r.width*PL.plans[cur].duree)","saute(T0+(e.clientX-r.left)/r.width*(PL.plans[cur].duree-T0))")
    p=un(p,"if(t>PL.plans[cur].duree)t=0;","if(t>PL.plans[cur].duree)t=T0;")
    p=un(p,"const va=(i,garde)=>{","""const gestes=()=>{const L=PL.plans[cur].ge(),c=L.find(g=>g[2]==='Contre')[0],P=L.filter(g=>g[2]==='Percer').pop(),V=L[L.length-1];
return[[...P],...(VER?PL.noms.map(([a,b,l])=>[c+a+.02,c+b-.03,l]):L.filter(g=>g[0]>=c&&g!==V).map(g=>[...g])),[...V]]};
$$('[data-v]').forEach(b=>b.onclick=()=>{VER=+b.dataset.v;va(cur)});new ResizeObserver(()=>parent.postMessage({haut:document.body.offsetHeight},'*')).observe(document.body);
const va=(i,garde)=>{$$('[data-v]').forEach(b=>b.classList.toggle('on',+b.dataset.v===VER));""")
    return p
OUVRE="""const B=JSON.parse(document.getElementById('bouts').textContent),PG_=JSON.parse(document.getElementById('scenes').textContent),TX={},f=document.querySelector('iframe'),bo=[...document.querySelectorAll('[data-g]')];
const lit=async k=>TX[k]||(TX[k]=await new Response(new Blob([Uint8Array.from(atob(B[k]),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
const montre=async n=>{bo.forEach(b=>b.classList.toggle('on',b.dataset.g===n));const T=await Promise.all(PG_[n].map(lit));f.srcdoc=T.join('')};
addEventListener('message',e=>{if(e.source===f.contentWindow&&e.data&&e.data.haut)f.style.height=e.data.haut+'px'});bo.forEach(b=>b.onclick=()=>montre(b.dataset.g));montre(bo[0].dataset.g)"""
class Pages:
    def __init__(s):s.bouts=[];s.scenes={}
    def range(s,t):
        if t not in s.bouts:s.bouts.append(t)
        return s.bouts.index(t)
    def scene(s,nom,p,un,M):
        """M : ce qui remplace chaque repère ; la page est coupée là, chaque bout rangé une fois"""
        p=scene(p,un);L=[]
        while True:
            k=min((x for x in M if x in p),key=p.index,default=None)
            if k is None:L.append(p);break
            i=p.index(k);L+=[p[:i],*re.split('(?m)^(?=/\\* (?:=====|-----))',M[k])];p=p[i+len(k):]
        s.scenes[nom]=[s.range(t) for t in L]
    def page(s):
        T='Chapitre VII · Phase I · Les contres finaux';css=re.search('(?s)<style>(.*?)</style>',s.bouts[s.scenes['Dragon'][0]]+''.join(s.bouts[i] for i in s.scenes['Dragon'][1:3])).group(1);reste=[(k,I) for k,I in enumerate(IDEES) if I[0] not in s.scenes]
        z=[base64.b64encode(gzip.compress(t.encode(),9,mtime=0)).decode() for t in s.bouts]
        return ('<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+T+'</title><style>'+css.replace('h1{display:none}body{padding:0;max-width:none}','')+CSS+'iframe{display:block;border:0;width:min(100%,125vh);height:70vh;margin:0 auto}</style></head><body><h1>'+T+'</h1><div class="bar">'
        +''.join(f'<button data-g="{n}">{n}</button>' for n in s.scenes)+'</div><iframe title="La scène" allow="autoplay"></iframe>'
        +('<h2>À animer sur ce modèle</h2>' if reste else '')+''.join(f'<section class="idee"><img alt="{n}, image clé du contre" src="data:image/jpeg;base64,{base64.b64encode((H/"cles"/f"{k+1}.jpg").read_bytes()).decode()}"><div><h3>{n} : {t[0].lower()+t[1:]}</h3><p>{d}</p></div></section>' for k,(n,t,d) in reste)
        +'<script type="application/json" id="bouts">'+json.dumps(z)+'</script><script type="application/json" id="scenes">'+json.dumps(s.scenes,ensure_ascii=False)+'</script><script>'+OUVRE+'</script></body></html>')
