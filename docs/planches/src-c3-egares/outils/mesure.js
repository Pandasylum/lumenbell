// temps synchrone d'une image entière (dessin + rastérisation), variantes tournées image par image ; plancher = moyenne des minimums par image. node mesure.js scen [n] [page]
const fs=require('fs'),{chromium}=require('playwright');(async()=>{const [,,scen,n=60,file='/tmp/w/p.html']=process.argv;const b=await chromium.launch();const x=await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2.625,hasTouch:true,isMobile:true});const p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+file);await p.waitForTimeout(500);const base=fs.readFileSync('/tmp/w/setup.js','utf8').replace(/;0\s*$/,';');
const S={repos3:["S.arr=S.arr.map((v,i)=>i>=3&&i<=5?-99:1e9);",0],repos9:["",0],rage9:["S.rgE=1;window.__each=()=>{S.rgE=1};",0],vortex9:["window.__each=()=>__bot();S.cortN=9;plan(['promeneur'],gt);",3.45],petales9:["window.__each=()=>__bot();S.cortN=9;plan(['promeneur'],gt);",4.35]}[scen];
console.log(scen,await p.evaluate('__ev('+JSON.stringify(base+S[0]+'__pas('+S[1]+`);window.__t0=gt;const fl=()=>ctxMain.getImageData(0,0,1,1);
const L={avant:[0,0],'apres':[1,0],'apres+fond':[1,1],'avant+fond':[0,1]},R={};for(const v in L)R[v]=Array(12).fill(1e9);const D={};for(const v in L)D[v]=[];
const go=(v,i)=>{AP=!!L[v][0];NV.on=!!L[v][1];gt=__t0+(i%12)/60;LB.mem.enter('p1');fl();const t=performance.now();drawScene(ctxMain,gt);fl();return performance.now()-t};
for(const v in L){go(v,0);go(v,1)}for(let i=0;i<${n};i++)for(const v in L){const d=go(v,i);D[v].push(d);R[v][i%12]=Math.min(R[v][i%12],d)}
const T=Object.keys(L).map(v=>v+' '+(R[v].reduce((a,b)=>a+b)/12).toFixed(1)+' (med '+D[v].sort((a,b)=>a-b)[D[v].length>>1].toFixed(1)+')').join(' | ');T+' | pieces '+(EG.oct()/1e6).toFixed(1)+' Mo'`)+')'));await b.close()})();
