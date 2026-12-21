const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage();await pg.goto('file:///tmp/w/'+(process.argv[2]||'mainev.html'));await pg.waitForTimeout(1200);
console.log(await pg.evaluate(()=>__ev(`(()=>{const out=[];const rl=.15;
for(const dk of ['easy','normal','hard'])for(const part of [1,2]){S=fresh(dk,3);S.part=part;const D=dgv(),F=FAT(),pool=PHs().pool,mx=Math.max(...PHs().combo[dk].flat());const R={};
 const seqs=[];const rec=(q)=>{if(q.length)seqs.push(q);if(q.length<Math.min(2,mx))for(const n of pool)if(!q.includes(n))rec(q.concat(n))};rec([]);
 const rg=part===2?['rage1c','rage2c','ultc']:['rage1s','rage2s','ults'];rg.forEach(r=>seqs.push([r]));
 for(const q of seqs){S.th=[];S.sps=[];S.g0=0;const ser=plan(q,0,rg.includes(q[0])?{rage:1}:{});const T=ser.th.slice().sort((a,b)=>a.ti-b.ti);
  for(const th of T){if(th.g!=='rel')continue;const ps=T.find(x=>x.g==='pass'&&x.sp===th.sp);const prev=T.filter(x=>x.ti<th.ti-1e-6&&x!==ps).pop();const p0=prev?prev.ti:-9;
   const haut=ps?ps.ti-ps.w+P2.boule.slack:th.ti-REL.min,bas=Math.max(p0+(prev?.1:0),th.ti-rl-F),vx=th.vtx?th.ti-Math.max(p0+(prev?.25:0)+REL.min,th.hs,bas+REL.min):null;
   const k=th.sp+' '+(th.ti-th.st).toFixed(2);const e=R[k]=R[k]||{ap:9,vx:9,ecart:9,g:''};if(haut-bas<e.ap)e.ap=haut-bas;if(vx!=null&&vx<e.vx){e.vx=vx;e.g=q.join('+')}if(prev&&th.ti-p0<e.ecart)e.ecart=th.ti-p0;e.vt=th.vtx;e.appel=haut-th.hs}}
 for(const k in R){const e=R[k];out.push([dk,part,k,'marge appui '+e.ap.toFixed(2),'coup precedent->relacher '+e.ecart.toFixed(2),e.vt?'vortex visible '+e.vx.toFixed(2)+' ('+e.g+')':'(porteur)','apres le signal '+e.appel.toFixed(2)].join(' | '))}}
return out.join('\\n')})()`)).catch(e=>e.message));await b.close()})()
