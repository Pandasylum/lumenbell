/* ---------- particles ---------- */
/* ceiling on live particles: far above any fight (about 400 at the most: two big bursts plus dust), it only guards against a pile-up.
   The random draws are made before the check, so the sequence is unchanged. */
const PARTS_MAX=1500;
function addPart(o){if(S.parts.length<PARTS_MAX)S.parts.push(o)}
function burst(x,y,n,col,spd,life,g){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(.3+Math.random())*spd;addPart({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(g?spd*.4:0),g:g||0,t0:gt,life:life*(.6+Math.random()*.6),c:col,r:1.5+Math.random()*2.2})}}
/* no floating text on screen (no onomatopoeia, no announcement word), as in the Chapter I: feedback is sound, particles and shake only */

/* ---------- patterns ---------- */
function sched(list){const pat={ths:list,ok:true,perf:0,nReal:list.filter(t=>t.real!==false&&!t.hold).length};list.forEach(th=>{if(th.real===undefined)th.real=true;th.pat=pat;S.threats.push(th)});S.pat=pat;return pat}

