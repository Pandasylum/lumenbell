// pilote : ouvre une page de planche en horloge pas à pas
const {chromium}=require('playwright');
exports.open=async(file,o={})=>{const b=await chromium.launch();const c=await b.newContext({viewport:o.vp||{width:1280,height:720},deviceScaleFactor:o.dpr||1,hasTouch:!!o.touch,isMobile:!!o.touch});const p=await c.newPage();
 p.on('pageerror',e=>console.log('ERR',(e.stack||e.message).slice(0,600)));p.on('console',m=>{if(!/ERR_FILE|AudioContext/.test(m.text()))console.log('C',m.text().slice(0,300))});
 await p.goto('file://'+file);await p.waitForTimeout(400);
 const ev=s=>p.evaluate(s=>window.__ev(s),s),tick=(n,d)=>p.evaluate(([n,d])=>window.__tick(n,d),[n,d]);
 const play=async()=>{await tick(3);await ev("S=fresh('normal');S.full=false;S.cineDone={};hideMenu();enterPhase(2,{first:true});endCine();beginPlay();S.nextAt=gt+1e9;0");await tick(5)};
 // rognage du canevas : x,y,w,h en unités de scène, z = zoom
 const shot=async(f,r,z=1)=>{const u=await p.evaluate(([r,z])=>window.__ev(`(()=>{const c=ctxMain.canvas,k=c.width/W,r=${JSON.stringify(r)};const o=document.createElement('canvas');o.width=r[2]*${z};o.height=r[3]*${z};o.getContext('2d').drawImage(c,r[0]*k,r[1]*k,r[2]*k,r[3]*k,0,0,o.width,o.height);return o.toDataURL('image/jpeg',.92)})()`),[r,z]);
  require('fs').writeFileSync(f,Buffer.from(u.split(',')[1],'base64'))};
 return{b,p,ev,tick,play,shot}};
