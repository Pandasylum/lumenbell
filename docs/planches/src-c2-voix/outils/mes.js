// temps par image (dessin + tramage forcé par lecture d'un pixel), Avant et Après entrelacés image par image dans la même page ; mémoire des calques, pages séparées
const {chromium}=require('playwright');const mode=process.argv[2]||'t',low=process.argv.includes('low');
const open=async b=>{const c=await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2,hasTouch:true,isMobile:true});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300)));
 await p.addInitScript(low=>{window.__rn=performance.now.bind(performance);const ce=document.createElement.bind(document),L=window.__cv=new Set();document.createElement=function(t){const e=ce.apply(document,arguments);if(String(t).toLowerCase()==='canvas')L.add(new WeakRef(e));return e};
  window.__mb=()=>{let s=0;for(const r of L){const c=r.deref();if(c)s+=c.width*c.height*4/1048576}return s};if(low)Object.defineProperty(navigator,'deviceMemory',{get:()=>2})},low);
 await p.goto('file:///tmp/voix/cap.html');await p.waitForTimeout(700);return p};
const E=(p,s)=>p.evaluate(s=>window.__ev(s),s),T=(p,n)=>p.evaluate(n=>window.__tick(n),n);
const SC=[['repos',0,60],['volley',0,90],['cri',0,150],['echo',0,150],['echo',1,20],['cri',1,20]];
(async()=>{const b=await chromium.launch();
 if(mode==='t'){const p=await open(b);console.log('lowMem',await E(p,'!!LB.lowMem'));
  for(const[s,c,w]of SC){await E(p,`Math.random=(()=>{let s=9;return()=>(s=(s*16807)%2147483647)/2147483647})();__vo.scene('${s}',${c?`'${s}'`:'null'});0`);await T(p,w);
   const r=await p.evaluate(()=>{const A=[],B=[];const med=a=>{a=a.slice().sort((x,y)=>x-y);return[a[a.length>>1],a[Math.floor(a.length*.95)]].map(v=>+v.toFixed(1))};
    for(let i=0;i<124;i++){const v=(i>>0)%2;window.__ev('VO_ON.v='+(v?'true':'false'));window.__ev('ctxMain.getImageData(0,0,1,1);0');const t=window.__rn();window.__tick(1);window.__ev('ctxMain.getImageData(0,0,1,1);0');const d=window.__rn()-t;if(i>23)(v?B:A).push(d)}
    return{avant:med(A),apres:med(B)}});console.log((c?'contre ':'')+s,JSON.stringify(r))}}
 else for(const v of[false,true]){const p=await open(b),o=[];await E(p,'VO_ON.v='+v);
  for(const[s,c]of SC){await E(p,`VO_ON.v=${v};__vo.scene('${s}',${c?`'${s}'`:'null'});0`);await T(p,60);await T(p,c?70:170);o.push((c?'contre ':'')+s+' '+(await p.evaluate(()=>{window.gc&&gc();return window.__mb().toFixed(1)})))}console.log(v?'apres':'avant',o.join(' | '))}
 await b.close()})()
