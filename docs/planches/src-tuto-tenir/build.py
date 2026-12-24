# Planche « Tutoriel, tenir » : le vrai hub, scène « Tenir » d'avant (rayon du Phare) et proposée (vague de la Voix). Usage : python3 build.py <hub d'avant.html> <images d'avant> <dépôt> <sortie.html>
import base64,gzip,json,pathlib,re,sys
av,iav,R,out=map(pathlib.Path,sys.argv[1:]);b64=lambda p:base64.b64encode(p.read_bytes()).decode()
css=(R/'site/fonts.css').read_text(encoding='utf-8')
PRE="""<script>{const M={'lb-lang':'fr','lb-snd':'0','lb-tuto':'["block","hold"]'};for(const n of[1,2,3])for(const k of['intro','end','outro'])M['lb-ch'+n+'-'+k]='1';
const S={getItem:k=>k in M?M[k]:null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>{delete M[k]},key:i=>Object.keys(M)[i]||null,clear(){},get length(){return Object.keys(M).length}};try{Object.defineProperty(window,'localStorage',{configurable:true,value:S})}catch(e){}}
addEventListener('load',()=>{const $=s=>document.querySelector(s),go=()=>{const g=$('#gateBtn');if(g&&!$('#gate').hidden)g.click();setTimeout(()=>{$('#tutoBtn').click();setTimeout(()=>{const b=$('.tu-li [data-id=hold]');b.click();parent.postMessage('pret','*')},400)},700)};setTimeout(go,300)});</script>"""
def page(f,noms,ou):
    s=f.read_text(encoding='utf-8');a="i.src='img/'+n+'.webp'";assert s.count(a)==1
    s=s.replace(a,"i.src=TUTO_IMG[n]||''");im={n:'data:image/webp;base64,'+b64(d/(n+'.webp')) for n,d in zip(noms,ou)}
    s=re.sub(r'<link[^>]*fonts\.css[^>]*>',lambda m:'<style>'+css+'</style>',s);s=re.sub(r'<script[^>]*src="[^"]*sons\.js"[^>]*></script>','',s)
    return base64.b64encode(gzip.compress(s.replace('<script>',PRE+'<script>const TUTO_IMG='+json.dumps(im)+';</script><script>',1).encode(),9)).decode()
I=R/'site/src/img';P=[page(av,['recifs'],[iav]),page(R/'site/index.html',['miroirs','voix','vague'],[I]*3)]
h="""<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tutoriel, « Tenir » avec la Voix</title><style>
html{background:#0f0d18}body{margin:0;color:#ece5da;font:400 16px/1.5 system-ui,sans-serif}.b{display:flex;flex-wrap:wrap;gap:8px 18px;padding:8px 12px;background:#181426}.b div{display:flex;gap:4px}
button{font:600 14px/1 system-ui,sans-serif;color:#d3cbc0;background:#262038;border:1px solid #423a5c;border-radius:6px;min-height:44px;padding:0 14px;cursor:pointer}button[aria-pressed=true]{background:#f3b072;border-color:#f3b072;color:#23120a}
#v{position:relative;overflow:hidden;margin:0 auto;background:#07060c}iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0}#a{position:absolute;inset:0;display:grid;place-items:center;background:#07060c;z-index:1}#a[hidden]{display:none}main{max-width:900px;margin:0 auto;padding:16px}li{margin:0 0 6px}ul{padding-left:20px;margin:0}</style></head><body>
<div class="b"><div><button data-k="q" data-v="0">Avant</button><button data-k="q" data-v="1">Après</button></div><div><button data-k="t" data-v="915x412">Téléphone</button><button data-k="t" data-v="1366x768">PC</button></div></div><div id="v"><div id="a">Chargement…</div></div>
<main><ul><li>C'est le vrai Tutoriel du hub, sans le son.</li><li>La Voix et sa vague sont prises dans le vrai combat, à sa vitesse. La Voix est réduite pour tenir dans le cadre.</li><li>Les textes ne changent pas.</li></ul></main>
<script>const P=/*P*/,E={q:'1',t:innerWidth<900?'915x412':'1366x768'},v=document.getElementById('v'),a=document.getElementById('a');let f=null,n=0;
async function va(){const m=++n;a.hidden=false;document.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(E[b.dataset.k]===b.dataset.v)));if(f)f.remove();
 const s=await new Response(new Blob([Uint8Array.from(atob(P[+E.q]),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text();if(m!==n)return;f=document.createElement('iframe');f.srcdoc=s;f.title='Tutoriel';v.append(f);taille()}
function taille(){if(!f)return;const[w,h]=E.t.split('x').map(Number),k=Math.min(1,document.documentElement.clientWidth/w);f.width=w;f.height=h;f.style.transform='scale('+k+')';v.style.width=w*k+'px';v.style.height=h*k+'px'}
addEventListener('message',e=>{if(f&&e.source===f.contentWindow)a.hidden=true});addEventListener('resize',taille);document.querySelectorAll('button').forEach(b=>b.onclick=()=>{E[b.dataset.k]=b.dataset.v;va()});va()</script></body></html>"""
out.write_text(h.replace('/*P*/',json.dumps(P)),encoding='utf-8');print(out.stat().st_size//1024,'Ko')
