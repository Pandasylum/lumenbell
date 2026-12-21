// planche contact : node sheet.js page sortie "code de lancement" t0 pas n [x y w h] [z] [avant=1]
const D=require('./drv');(async()=>{const a=process.argv.slice(2),g=await D.open(require('path').resolve(a[0]),{dpr:2});await g.play();
 if(a[8]==='avant')await g.ev('VO_ON.v=false');
 await g.tick(20);await g.ev("Math.random=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();"+a[2]+";0");
 const r=(a[6]||'0,0,960,540').split(',').map(Number),z=+(a[7]||.5),n=+a[5],t0=+a[3],st=+a[4],cols=Math.min(n,Math.max(1,Math.floor(1900/(r[2]*z))));
 await g.tick(Math.round(t0*60));
 await g.p.evaluate(([w,h])=>{window.__sh=document.createElement('canvas');__sh.width=w;__sh.height=h},[cols*r[2]*z,Math.ceil(n/cols)*r[3]*z]);
 for(let i=0;i<n;i++){await g.ev(`(()=>{const c=ctxMain.canvas,k=c.width/W,q=__sh.getContext('2d');q.drawImage(c,${r[0]}*k,${r[1]}*k,${r[2]}*k,${r[3]}*k,${(i%cols)*r[2]*z},${Math.floor(i/cols)*r[3]*z},${r[2]*z},${r[3]*z});q.fillStyle='#fff';q.font='14px sans-serif';q.fillText('${(t0+i*st).toFixed(2)}',${(i%cols)*r[2]*z+6},${Math.floor(i/cols)*r[3]*z+16});return 0})()`);await g.tick(Math.round(st*60))}
 const u=await g.p.evaluate(()=>__sh.toDataURL('image/jpeg',.9));require('fs').writeFileSync(a[1],Buffer.from(u.split(',')[1],'base64'));await g.b.close()})()
