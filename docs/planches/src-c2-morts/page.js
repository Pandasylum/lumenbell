/* Planche : la barre des temps (même bandeau que c5-p1-sorts.html). Rien de ce fichier ne va dans le jeu. */
(()=>{
const css=document.createElement('style');css.textContent=`
body{margin:0!important;background:#121318!important;overflow:hidden!important}
body>*:not(#plb):not(.wrap):not(script){display:none!important}
.wrap{padding:0!important;margin:0!important;max-width:none!important;display:block!important}.wrap>*:not(.stage){display:none!important}
#stage{position:fixed!important;left:50%!important;top:0!important;transform:translateX(-50%);width:min(100vw,calc((100dvh - var(--pb,150px))*var(--rt,1.778)))!important;height:calc(100dvh - var(--pb,150px))!important;max-width:none!important;max-height:none!important;margin:0!important;border:0!important;border-radius:0!important;overflow:hidden;display:flex!important;align-items:center;justify-content:center}
#stage>*:not(#c){display:none!important}
#plb{position:fixed;left:0;right:0;bottom:0;z-index:99;background:#121318;color:#eeebe6;font:16px/1.3 "Alegreya Sans",system-ui,sans-serif;padding:0 14px 8px;max-height:60vh;overflow:auto}
#plb .r{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;align-items:center}
#plb button{background:#23262e;color:#eeebe6;border:1px solid #3b3f49;border-radius:4px;padding:6px 14px;font:inherit;min-height:40px;cursor:pointer}#plb button.on{background:#4a4f59;border-color:#c9ced3}#plb button:focus-visible{outline:2px solid #c9ced3;outline-offset:2px}
#ptl{height:24px;display:flex;align-items:center;cursor:pointer;touch-action:none}#ptl div{position:relative;height:6px;background:#23262e;width:100%}#ptl i{display:block;height:100%;background:#c9ced3;width:0}#ptl s{position:absolute;top:-3px;height:12px;min-width:3px;background:#7d828c}#ptl s.o{background:#ffd58a}
#pge span{border:1px solid #3b3f49;border-radius:14px;padding:3px 11px;color:#a9abb0;cursor:pointer}#pge span.on{background:#c9ced3;border-color:#c9ced3;color:#121318}#pge span.o{border-color:#7a6232;color:#ffd58a}#pge span.o.on{background:#ffd58a;color:#2a1c08}
#ptps{color:#a9abb0;margin-left:auto;font-variant-numeric:tabular-nums}
@media(max-height:520px){#plb{font-size:13px;padding:0 10px 4px}#pge span{padding:1px 8px}#plb button{min-height:36px;padding:3px 10px}#ptl{height:20px}}`;
document.head.appendChild(css);
document.documentElement.style.setProperty('--rt',((960+2*(LB.ailes.X||(LB.ailes.XR-960)||0))/540).toFixed(4));
const el=document.createElement('div');el.id='plb';el.innerHTML='<div id="ptl"><div><i></i></div></div><div class="r" id="pge"></div><div class="r"><button data-m="a">Avant</button><button data-m="b" class="on">Après</button><button data-m="p">Pause</button><button data-m="l">Ralenti</button><span id="ptps"></span></div>';document.body.appendChild(el);
const q=s=>el.querySelector(s);
/* gestes : [début, fin, nom, or (frappe du Veilleur)] */
/*PLA*/const O=PLA.o,AV=PLA.gestes;
/* PLA.scene : intro ou outro, sur une toile à part (16:9), légende dans le bandeau */
let cx2=null;if(PLA.scene){const k=document.createElement('canvas'),z=Math.min(2,devicePixelRatio||1)*(innerWidth<1000?1:1.25);k.id='io';k.width=960*z;k.height=540*z;k.style.cssText='width:100%;height:100%;display:block';$('stage').appendChild(k);$('c').style.display='none';const e=document.createElement('style');e.textContent='#stage>#io{display:block!important}#stage>#c{display:none!important}#pcap{color:#eeebe6;min-height:1.4em;margin-top:6px}';document.head.appendChild(e);cx2=k.getContext('2d');cx2.z=z;document.documentElement.style.setProperty('--rt','1.7778');const p=document.createElement('div');p.id='pcap';el.insertBefore(p,q('#pge'))}
let t=0,vit=1,stop=false,last=0,G=[],amb=20,sec=0;const LEN=()=>PLA.combat?PLA.combat.len:O.on?O.len:PLA.av;
const neuf=()=>{if(PLA.scene){S.cineDone=new Proxy({},{get:()=>1});return}S=fresh('normal');S.phase=PLA.phase;S.form=1;resetPhaseState();S.mode='cine';S.cine={k:PLA.k||'out',t0:0};S.cineDone={};S.flashT=-9;S.parts=[];S.dodgeT=S.hurtT=-9;for(let i=0;i<80;i++)S.cineDone['fx'+i]=1};
const fini=()=>{q('#ptl i').style.width=t/LEN()*100+'%';q('#ptps').textContent=t.toFixed(1).replace('.',',')+' s / '+LEN().toFixed(1).replace('.',',')+' s';G.forEach(g=>g[4].classList.toggle('on',t>=g[0]&&t<g[1]))};
const dessine=()=>{if(PLA.scene){gt=t;rt=amb;ctx=cx2;ctx.setTransform(cx2.z,0,0,cx2.z,0,0);ctx.globalAlpha=1;q('#pcap').textContent=PLA.scene(t)||'';ctx=ctxMain;fini();return}gt=t;rt=amb;S.cine.t0=0;S.shake=sec*.86;S.parts=[];ctx=ctxMain;SC=SCm;draw();sec=S.shake;fini()};
const bandeau=()=>{G=(PLA.combat?O.on&&PLA.apres||PLA.gestes:O.on?O.gestes||[]:AV).map(g=>[g[0],g[1],g[2],g[3]]);q('#pge').innerHTML='';const d=q('#ptl div');d.querySelectorAll('s').forEach(e=>e.remove());G.forEach(g=>{const s=document.createElement('span');s.textContent=g[2];if(g[3])s.className='o';s.onclick=()=>{t=g[0];dessine()};if(g[2])q('#pge').appendChild(s);g[4]=s;const m=document.createElement('s');if(g[3])m.className='o';m.style.left=g[0]/LEN()*100+'%';m.style.width=(g[1]-g[0])/LEN()*100-.15+'%';d.appendChild(m)});taille()};
const taille=()=>{document.documentElement.style.setProperty('--pb',el.offsetHeight+'px');requestAnimationFrame(()=>{dispatchEvent(new Event('resize'));try{fitMain()}catch(e){}dessine()})};
el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const m=b.dataset.m;if(m==='a'||m==='b'){O.on=m==='b';q('[data-m=a]').classList.toggle('on',!O.on);q('[data-m=b]').classList.toggle('on',O.on);t=0;neuf();bandeau()}
  else if(m==='p'){stop=!stop;b.classList.toggle('on',stop)}else if(m==='l'){vit=vit===1?.3:1;b.classList.toggle('on',vit!==1)}});
{const va=e=>{const r=q('#ptl').getBoundingClientRect();t=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*LEN();dessine()};let tir=false;q('#ptl').onpointerdown=e=>{tir=true;q('#ptl').setPointerCapture(e.pointerId);va(e)};q('#ptl').onpointermove=e=>{if(tir)va(e)};q('#ptl').onpointerup=q('#ptl').onpointercancel=()=>{tir=false}}
document.addEventListener('keydown',e=>{if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();q('[data-m=p]').click()}},true);
DA4();hideMenu();$('stage').style.visibility='visible';neuf();bandeau();addEventListener('load',taille);if(document.fonts)document.fonts.ready.then(taille);
let rz=0;addEventListener('resize',()=>{const h=el.offsetHeight;if(h!==rz){rz=h;taille()}});
window.__pl={cb:typeof CB==='undefined'?null:CB,va:(x,v)=>{if(v!=null&&v!==O.on){O.on=v;neuf()}t=x;amb=20+x;const a=performance.now();dessine();return performance.now()-a},len:LEN,stop:()=>{stop=true},S:()=>S,ev:s=>eval(s)};
LB.loop.add(now=>{const dt=Math.min(.05,(now-last)/1000||0);last=now;if(stop)return;t+=dt*vit;amb+=dt*vit;if(t>LEN())t=0;dessine()});
})();
