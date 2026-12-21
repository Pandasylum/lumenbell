// node film.js out.jpg 'extra js' "t1,t2.." cols cellW [x,y,w,h] [ap]
const {chromium}=require('playwright');(async()=>{const [,,out,extra,ts,cols=3,cw=640,crop='0,0,960,540',ap='1']=process.argv;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:1.5});
p.on('console',m=>{if(/PL|rror|cadre/.test(m.text()))console.log(m.text())});p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await p.addInitScript(()=>{window.__lbTest={};let s=7;Math.random=()=>(s=(s*16807)%2147483647)/2147483647});
await p.goto('file:///tmp/w/p.html');await p.waitForTimeout(500);
const base=require('fs').readFileSync('/tmp/w/setup.js','utf8').replace(/;0\s*$/,';');
const go=`window.__cap=(T,cols,cw,cr)=>{const [x,y,w,h]=cr,k=ctxMain.canvas.width/960,ch=Math.round(cw*h/w),m=document.createElement('canvas');m.width=cols*cw;m.height=Math.ceil(T.length/cols)*ch;const c=m.getContext('2d');let f=0;
T.forEach((t,i)=>{while(gt<__T0+t-1e-6){gt+=1/60;update(1/60);if(window.__each)window.__each(gt-__T0);LB.mem.enter('p1');if(gt>__T0+t-1.2&&(f++%2))drawScene(ctxMain,gt)}drawScene(ctxMain,gt);c.drawImage(ctxMain.canvas,x*k,y*k,w*k,h*k,(i%cols)*cw,(i/cols|0)*ch,cw,ch);c.fillStyle='#fff';c.font='14px sans-serif';c.fillText(t.toFixed(2),(i%cols)*cw+6,(i/cols|0)*ch+16)});return m.toDataURL('image/jpeg',.88)};`;
await p.evaluate('__ev('+JSON.stringify(base+'AP='+(ap==='1')+';'+go+extra+';0')+')');
const r=await p.evaluate(([T,c,w,cr])=>window.__cap(T,c,w,cr),[ts.split(',').map(Number),+cols,+cw,crop.split(',').map(Number)]);
require('fs').writeFileSync(out,Buffer.from(r.split(',')[1],'base64'));await b.close()})();
