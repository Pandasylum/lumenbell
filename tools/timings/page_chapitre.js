/* Pour Node : la page d'un chapitre, prête à être rejouée. Rien n'entre dans le jeu : c'est une copie. */
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'../..'),rd=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const PRE="<script>window.__h=1000;performance.now=()=>window.__h;window.__tic=()=>{window.__h+=1000/60};window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;"+
  "try{localStorage.length}catch(e){const m={};Object.defineProperty(window,'localStorage',{value:{getItem:k=>k in m?m[k]:null,setItem:(k,v)=>{m[k]=String(v)},removeItem:k=>{delete m[k]},key:i=>Object.keys(m)[i]||null,get length(){return Object.keys(m).length},clear(){}}})}"+
  "for(const t of ['resize','orientationchange','keydown','keyup'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);</script>";
function chapitre(ch,suite){let s=fs.readFileSync(path.join(R,'site',ch,'index.html'),'utf8');
  const sub=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error(ch+' : '+n+' fois « '+a.slice(0,80)+' »');s=s.replace(a,()=>b)},J='\nwindow.__dedans=c=>eval(c);\n'+rd(ch+'.js')+rd('moteur.js')+(suite||'');
  const F=(h,v)=>`(window.__F!=null?${h}:${v})`;
  if(ch==='ch1'){sub('LB.loop.add(frame);\n})();\n</script>',J+'\n})();\n</script>');sub('const f=PONT_[b.s];return f?f(b):null}','const f=PONT_[b.s];return f?window.__PONT(f,b):null}')}
  if(ch==='ch2'){sub('S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);\n\n})();','S.d=DIFFS.normal;S.phase=2;applyLang();'+J+'\n})();');
    /* le sort imposé : à la place du tirage commun (LB.combo.suite), dans chacune des quatre phases */
    const tirage=(boss,phase2,av,liste,fin)=>sub(av+'LB.combo.suite(S.tir,Object.keys(M),'+boss+',S.rageN,'+phase2+(fin||'')+'.forEach(',av+F('['+liste+'].slice(window.__F,window.__F+1).map(fn=>(fn(),null)).filter(Boolean)','LB.combo.suite(S.tir,Object.keys(M),'+boss+',S.rageN,'+phase2+(fin||''))+'.forEach(');
    tirage('K','false','const M={volley,wail,rain};','volley,wail,rain',')');
    tirage('K','false','const M={harpoon,sweep,surge};','harpoon,sweep,surge,()=>{harpoon();sweep()}',')');
    tirage('vdk()','false','else ','()=>bolt(),()=>sweep(-1),spike,whip,chunk,()=>tide(),()=>kwave()',')');
    tirage('vdk()','true','','()=>ring(Q.ring[stage]),moon,trap,()=>cross(),burstOut,reform,storm,()=>cross(true)',',{va:(L,x)=>!(deux(x)&&L.some(deux))})')}
  if(ch==='ch3'){sub('LB.menu.show(false);\napplyLang();LB.loop.add(loop);\n\n})();','LB.menu.show(false);applyLang();LB.menu.hide();'+J+'\n})();');sub('function comboSeries(){','function comboSeries(){if(window.__F)return plan(window.__F,gt);')}
  if(ch==='ch4'){sub('LB.menu.show(false);applyLang();\n\n})();','LB.menu.show(false);applyLang();'+J+'\n})();');sub('return{NV,SALLE,render,seg,','window.__P3={LEAD,TAIL,K,GEST};return{NV,SALLE,render,seg,');
    sub("S.dk!=='easy'&&r%2?'|'+m:m","S.dk!=='easy'&&r%2&&!window.__seul?'|'+m:m")}   /* sort imposé : pas de dalle qui cède devant ce Frère */
  sub('A.X=land&&sw>aw+4?Math.min(T.max,Math.ceil((sw-aw)/2*W/aw)+2):0}','A.X=120}');sub('ar=on?new DOMRect(s.left+(s.width-aw)/2,s.top,aw,s.height):null;E=A.E=on?Math.min(X,(s.width-aw)/2*W/aw):0}','ar=null;E=A.E=120}');
  s=s.replace('<head>',()=>'<head>'+PRE).replace(/<link[^>]*href="\.\.\/fonts\.css"[^>]*>/,()=>'<!--POLICES-->').replace(/<script[^>]*src="\.\.\/sons\.js"[^>]*><\/script>/,'');return s}
module.exports={chapitre,R};
