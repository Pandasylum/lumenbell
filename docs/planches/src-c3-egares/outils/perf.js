// temps des taches par image (CDP), avant/apres entrelaces dans la meme page. node perf.js scen w h dpr touch
const {chromium}=require('playwright');(async()=>{const [,,scen,w,h,d,touch,eco='0']=process.argv;const b=await chromium.launch();
const x=await b.newContext({viewport:{width:+w,height:+h},deviceScaleFactor:+d,hasTouch:touch==='1',isMobile:touch==='1'});const p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(e=>{if(e==='1')localStorage.setItem('lb-lowmem','1');let s=7;Math.random=()=>(s=(s*16807)%2147483647)/2147483647},eco);
await p.goto('file:///tmp/w/p.html');await p.waitForTimeout(500);const base=require('fs').readFileSync('/tmp/w/setup.js','utf8').replace(/;0\s*$/,';');
const S={repos3:["S.arr=S.arr.map((v,i)=>i>=3&&i<=5?-99:1e9);",0],repos9:["",0],rage9:["S.rgE=1;window.__each=()=>{S.rgE=1};",0],vortex9:["window.__each=()=>__bot();S.cortN=9;plan(['promeneur'],gt);",3.45],ecorce9:["window.__each=()=>__bot();plan(['ecorce'],gt);",1.15],petales9:["window.__each=()=>__bot();S.cortN=9;plan(['promeneur'],gt);",4.35]}[scen];
await p.evaluate('__ev('+JSON.stringify(base+S[0]+'__pas('+S[1]+');window.__t0=gt;0')+')');
await p.evaluate('__ev("window.__run=(ap,n)=>new Promise(r=>{AP=ap;let i=0;const f=()=>{gt=__t0+(i%12)/60;LB.mem.enter(\'p1\');drawScene(ctxMain,gt);if(++i<n)requestAnimationFrame(f);else r()};requestAnimationFrame(f)});0")');
const c=await x.newCDPSession(p);await c.send('Performance.enable');const T=async()=>{const m=(await c.send('Performance.getMetrics')).metrics;return m.find(q=>q.name==='TaskDuration').value};
await p.evaluate(()=>window.__run(false,20));await p.evaluate(()=>window.__run(true,20));const R=[[],[]];const N=30;
for(let k=0;k<5;k++)for(const a of[0,1]){const t=await T();await p.evaluate(([a,n])=>window.__run(!!a,n),[a,N]);R[a].push((await T()-t)*1000/N)}
const med=a=>a.slice().sort((x,y)=>x-y)[2].toFixed(1);const o=await p.evaluate(()=>__ev('[ctxMain.canvas.width,EG.oct()/1e6,EG.M.size]'));
console.log(scen,w+'x'+h,'canvas',o[0],'avant',med(R[0]),'apres',med(R[1]),'ms | pieces',o[1].toFixed(1),'Mo',o[2]);await b.close()})();
