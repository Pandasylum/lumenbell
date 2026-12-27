"""La page : le Dragon avant et après, du percer à « Il nous valide », la barre des temps sous l'image ; puis les cinq autres, une idée et une image clé chacun."""
import base64,pathlib
H=pathlib.Path(__file__).resolve().parent
IDEES=[('Colosse','Gardien du pont, il tient jusqu’au bout','Notre esprit lui abat sa crosse sur le crâne, à deux mains. Il plie, plante ses mains dans les dalles et porte encore, comme la pile d’un pont, pendant que tout son feu part à la voûte. Puis la pile cède et il s’effondre en braises.'),
('Ancien','La mer le reprend','La hache ouvre l’eau en deux, et lui avec. Deux murs d’eau montent des deux côtés, puis se referment : il coule debout. Sa cloche sonne une dernière fois sous la surface, et l’eau redevient lisse.'),
('Cerf','Sa ramure redevient un arbre','La faux passe d’un seul grand tour et emporte toutes les feuilles de la salle. Son corps s’ouvre en feuillage et en lucioles. Sa ramure tombe, prend racine entre les dalles et grandit.'),
('Scribe','Rayé d’un trait','L’épée le barre comme une ligne fausse. Il se déchire de haut en bas, ses pages volent dans toute la salle. Son encre court jusqu’au grand livre, qui se referme d’un coup.'),
('Désenchaînée','Debout, sans rien qui la retienne','L’ancre se prend dans ses chaînes et tire. Elles cassent une à une et le jour tombe de la voûte. Pour la première fois elle se redresse, lève le casque vers la lumière, et part en cendre debout.')]
CSS='''.idee{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:18px;align-items:center;margin:0 0 22px}.idee img{width:100%;display:block;border:1px solid var(--line)}.idee h3{font:600 20px/1.3 "Alegreya SC",serif;color:var(--acc);margin:0 0 6px}.idee p,.note{margin:0;max-width:62ch}h2{font:600 22px/1.3 "Alegreya SC",serif;margin:30px 0 12px}.note{color:var(--mut)}
@media(max-width:700px){.idee{grid-template-columns:minmax(0,1fr);gap:8px}}
'''
def page(p,un,note):
    T='Chapitre VII · Phase I · Les contres finaux'
    assert p.count('Chapitre VII · Phase I · Les combos du Dragon')==2;p=p.replace('Chapitre VII · Phase I · Les combos du Dragon',T)
    p=un(p,'</style>',CSS+'</style>')
    i=p.index('<div class="bar" id="niv">');j=p.index('<div id="vues"></div>',i)
    p=p[:i]+'<div class="bar" id="ver"><b>Dragon</b><button data-v="0">Avant</button><button data-v="1">Après</button></div><p class="note">'+note+'</p><h2>Les cinq autres, à animer sur ce modèle</h2>'+''.join(f'<section class="idee"><img alt="{n}, image clé du contre" src="data:image/jpeg;base64,{base64.b64encode((H/"cles"/f"{k+1}.jpg").read_bytes()).decode()}"><div><h3>{n} : {t[0].lower()+t[1:]}</h3><p>{d}</p></div></section>' for k,(n,t,d) in enumerate(IDEES))+'<div id="vues" hidden></div><div id="res" hidden></div>'+p[j+len('<div id="vues"></div>'):]
    # la scène ne garde que la fin : du percer à l'accord du fantôme
    p=un(p,"let cur=0,t=0,","let cur=0,VER=1,T0=0,t=0,")
    p=un(p,"$('#tl i').style.width=t/d*100+'%'","$('#tl i').style.width=(t-T0)/(d-T0)*100+'%'")
    p=un(p,"if(!garde)t=0;","PL.version(VER);G=gestes();T0=Math.max(0,G[0][0]-.9);if(!garde)t=T0;")
    p=un(p,"map(q=>q*d);","map(q=>T0+q*(d-T0));")
    p=un(p,"G=p.ge().map(g=>[g[0],g[1],g[2],g[3]]);","")
    p=un(p,"m.style.left=g[0]/d*100+'%';m.style.width=(g[1]-g[0])/d*100+'%'","m.style.left=(g[0]-T0)/(d-T0)*100+'%';m.style.width=(g[1]-g[0])/(d-T0)*100+'%'")
    p=un(p,"saute((e.clientX-r.left)/r.width*PL.plans[cur].duree)","saute(T0+(e.clientX-r.left)/r.width*(PL.plans[cur].duree-T0))")
    p=un(p,"if(t>PL.plans[cur].duree)t=0;","if(t>PL.plans[cur].duree)t=T0;")
    p=un(p,"const va=(i,garde)=>{","""const gestes=()=>{const L=PL.plans[cur].ge(),c=L.find(g=>g[2]==='Contre')[0],I=PL.instants,P=L.filter(g=>g[2]==='Percer').pop(),V=L[L.length-1],n=(a,b,l)=>[c+a+.02,c+b-.03,l];
return[[...P],...(VER?[n(0,I.touche,'Il lance'),n(I.touche,I.arme,'La chaîne le retient'),n(I.arme,I.verre,'Il l’abat'),n(I.verre,I.gel,'L’or le fend'),n(I.gel,I.arrache,'Il se fige'),n(I.arrache,I.part,'Il éclate'),n(I.part,I.fin,'Ses lueurs viennent à nous')]:L.filter(g=>g[0]>=c&&g!==V).map(g=>[...g])),[...V]]};
$$('[data-v]').forEach(b=>b.onclick=()=>{VER=+b.dataset.v;va(cur)});
const va=(i,garde)=>{$$('[data-v]').forEach(b=>b.classList.toggle('on',+b.dataset.v===VER));""")
    return p
