/* lecture commune : AV et AP rendent {CANV, init(), eco(v), plans:[{lab,dur}], draw(c,i,t)} */
(()=>{const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];window.AV=AV;window.AP=AP;const PL=AP.plans;let cur=0,t=0,mode='deux',fmt='tel',pause=false,lent=false,boucle=false,last=0;
/* les titres dessinés mesurent leurs lettres une fois : la police doit être là avant le premier dessin */
const POL=()=>Promise.all(['800 96px "Alegreya SC"','700 26px "Alegreya SC"','400 23px "Alegreya Sans"','700 23px "Alegreya Sans"'].map(f=>document.fonts.load(f,'LumenBell é'))).catch(()=>{});window.__pol=POL;
let avOk=false;const av=()=>{if(!avOk){avOk=true;AV.init()}};
const cv={av:$('#cav'),ap:$('#cap')};
function fit(){const [w,h]=fmt==='tel'?[1199,540]:[960,540];for(const k in cv){const c=cv[k];c.style.aspectRatio=w+'/'+h;const r=c.getBoundingClientRect().width,d=Math.min(2,devicePixelRatio||1);if(!r)continue;c.width=Math.round(r*d);c.height=Math.round(r*d*h/w)}}
function vue(A,c,i,u){const x=c.getContext('2d'),k=c.height/540,ox=(c.width/k-960)/2;x.setTransform(1,0,0,1,0,0);x.fillStyle='#050b18';x.fillRect(0,0,c.width,c.height);x.setTransform(k,0,0,k,ox*k,0);x.save();if(A===AV&&!A.large){x.beginPath();x.rect(0,0,960,540);x.clip()}A.draw(x,i,u);x.restore();const q=A.plans[i];if(q&&q.cap)legende(x,q,u,c.width/k/2-480)}
/* légende comme au téléphone : posée sur le bas de l'image, voile sombre dessous */
function legende(x,q,u,a){const g=Math.max(0,Math.min(1,Math.min(u-.5,q.dur-.5-u)/.6));if(!g)return;x.save();x.globalAlpha=g;const f=x.createLinearGradient(0,440,0,540);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(.6,'rgba(0,0,0,.72)');f.addColorStop(1,'rgba(0,0,0,.72)');x.fillStyle=f;x.fillRect(-a,440,960+2*a,100);x.fillStyle=q.col||'#f1e8dc';x.font='500 23px "Alegreya Sans",system-ui,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';
  const M=q.cap.split(' '),L=[];const W=960+2*a-330,w=x.measureText(q.cap).width,n=Math.max(1,Math.ceil(w/W)),cible=w/n;let s='';for(const m of M){const e=s?s+' '+m:m;if(s&&L.length<n-1&&x.measureText(e).width>cible*1.06){L.push(s);s=m}else s=e}L.push(s);L.forEach((s,i)=>x.fillText(s,480,520-(L.length-1-i)*30));x.restore()}
function rendu(){if(!window.iAP)return;if(mode!=='ap'){av();vue(AV,cv.av,cur,Math.min(t,(AV.plans[cur]||{dur:1e9}).dur))}if(mode!=='av')vue(AP,cv.ap,cur,t);$('#tl i').style.width=100*t/PL[cur].dur+'%'}
function mark(i){cur=i;$$('#plans button').forEach((b,j)=>b.classList.toggle('on',j===i))}
PL.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p.lab;b.onclick=()=>{t=0;mark(i)};$('#plans').appendChild(b)});
$$('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$('[data-m]').forEach(z=>z.classList.toggle('on',z===b));$('#vues').className=mode==='deux'?'deux':'';$('#fav').hidden=mode==='ap';$('#fap').hidden=mode==='av';fit();rendu()});
$$('[data-f]').forEach(b=>b.onclick=()=>{fmt=b.dataset.f;$$('[data-f]').forEach(z=>z.classList.toggle('on',z===b));fit();rendu()});
const bt=(q,f)=>$(q).onclick=e=>e.currentTarget.classList.toggle('on',f());bt('#pause',()=>pause=!pause);bt('#lent',()=>lent=!lent);bt('#boucle',()=>boucle=!boucle);
$('#tl').onclick=e=>{const r=$('#tl').getBoundingClientRect();t=PL[cur].dur*(e.clientX-r.left)/r.width;rendu()};
/* mesure : mêmes images, mêmes conditions, avant et après alternés ; médiane, 95e centile, calques */
window.__MESURE=(n,w)=>{av();const c=document.createElement('canvas');c.width=w||1830;c.height=Math.round(c.width*412/915);const R={av:[],ap:[]},N=n||90;
  for(let j=-6;j<N;j++)for(const [k,A] of [['av',AV],['ap',AP]]){const i=Math.floor(Math.max(0,j)/N*PL.length),u=((Math.max(0,j)*.37)%1)*Math.min(PL[i].dur,(A.plans[i]||PL[i]).dur),z=performance.now();vue(A,c,i,u);c.getContext('2d').getImageData(0,0,1,1);if(j>=0)R[k].push(performance.now()-z)}
  const o={};for(const [k,A] of [['av',AV],['ap',AP]]){const s=R[k].sort((a,b)=>a-b);o[k]={med:s[s.length>>1],p95:s[Math.floor(s.length*.95)],mo:PLX.mo(A.CANV)}}return o};
$('#mesure').onclick=()=>{$('#res').textContent='Mesure en cours…';setTimeout(()=>{const o=__MESURE(60),f=v=>v.toFixed(1).replace('.',',');$('#res').textContent=`Avant : ${f(o.av.med)} ms par image, ${f(o.av.mo)} Mo. Après : ${f(o.ap.med)} ms, ${f(o.ap.mo)} Mo.`},60)};
/* musique de la partie, calée sur le temps de la planche */
const son={on:false,a:{}};if(typeof MUS!=='undefined'){const b=document.createElement('button');b.textContent='Musique';b.onclick=()=>{son.on=!son.on;b.classList.toggle('on',son.on);if(!son.on)for(const k in son.a)son.a[k].pause()};$('#pause').before(b)}
function musique(){if(!son.on)return;const g=PL[cur].g,a=son.a[g]||(son.a[g]=new Audio(MUS[g]));for(const k in son.a)if(k!==g)son.a[k].pause();if(pause||lent){a.pause();return}let z=t;for(let i=0;i<cur;i++)if(PL[i].g===g)z+=PL[i].dur;if(Math.abs(a.currentTime-z)>.18)a.currentTime=z;if(a.paused)a.play().catch(()=>{})}
window.__shot=async(i,u)=>{await POL();if(!window.iAP){AP.init();window.iAP=1}fit();pause=true;mark(i);t=u;rendu()};
addEventListener('resize',()=>{fit();rendu()});mark(0);
function frame(ts){const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;if(!pause){t+=dt*(lent?.3:1);if(t>=PL[cur].dur){t=0;if(!boucle)mark((cur+1)%PL.length)}rendu()}musique();requestAnimationFrame(frame)}
POL().then(()=>{if(window.__banc)return;AP.init();window.iAP=1;fit();requestAnimationFrame(frame)})})();
