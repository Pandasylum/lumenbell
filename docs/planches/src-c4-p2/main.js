/* ===== Planche C4 · P2 : déroulé (partie 1, passage, partie 2) ===== */
/* temps en secondes (planche) ; clés de pose : [t, pose, courbe (1 douce, 2 frappe), sens forcé de rotation de la lame] */
const T={
  p1:{len:9,keys:[[0,'rest'],[1.2,'rest'],[2.2,'thW',1],[2.42,'thE',2],[2.7,'thE'],[3.4,'rest',1],[3.6,'rest'],[4.6,'over',1],[4.8,'slam',2,-1],[5.1,'slam'],[6.0,'rest',1,1],[9,'rest']],
    sign:[1.2,1.0],hitR:2.42,shade:[3.6,1.0],hit:4.8,block:[4.5,5.45]},
  tr:{len:5.4,hold:1.6,keys:[[0,'rest'],[1.5,'rest'],[1.64,'recoil',2],[3.3,'recoil'],[4.6,'rest',1],[5.4,'rest']],
    raise:[0,2.4],run:1.2,hit:1.5,crack:[1.52,.3],shatter:1.85,moon:[1.9,1.4]},
  p2:{len:5.6,keys:[[0,'rest'],[.7,'rest'],[1.3,'over2',1],[1.48,'slam',2,-1],[1.7,'slam'],[2.1,'thW2',1],[2.5,'thW2'],[2.66,'thE2',2],[2.85,'thE2'],[3.5,'rest',1],[5.6,'rest']],
    signs:[[.7,.78,1.48],[2.1,.56,2.66]],blocks:[[1.38,1.95],[2.56,3.15]]},
  grav:1500,shadowLen:270
};
const PO={rest:{H:[-20,-190],A:1.57},over:{H:[-40,-350],A:-1.3,helm:.06},slam:{H:[-90,-186],A:2.73,helm:-.08},
  thW:{H:[8,-236],A:2.84,helm:-.04},thE:{H:[-96,-226],A:2.84,helm:-.08},recoil:{H:[-50,-206],A:1.9,helm:.14},
  over2:{H:[-44,-344],A:-1.1,helm:-.06},thW2:{H:[-10,-224],A:2.78,helm:-.04},thE2:{H:[-94,-200],A:2.78,helm:-.08}};
const lerpA=(a,b,u,dir)=>{let d=b-a;while(d>Math.PI)d-=TAU;while(d<=-Math.PI)d+=TAU;if(dir<0&&d>0)d-=TAU;if(dir>0&&d<0)d+=TAU;return a+d*u};
function pose(keys,t){let i=1;while(i<keys.length-1&&keys[i][0]<t)i++;const k0=keys[i-1],k1=keys[i],a=PO[k0[1]],b=PO[k1[1]];
  let u=cl((t-k0[0])/Math.max(1e-6,k1[0]-k0[0]));u=k1[2]===2?u*u:ez(u);const g=(o,n,d)=>o[n]==null?d:o[n];
  return{H:[lerp(a.H[0],b.H[0],u),lerp(a.H[1],b.H[1],u)],A:lerpA(a.A,b.A,u,k1[3]),helm:lerp(g(a,'helm',0),g(b,'helm',0),u)}}

const cv=document.getElementById('cv'),c=cv.getContext('2d');
let dpr=1;function fit(){dpr=Math.min(2,window.devicePixelRatio||1);cv.width=960*dpr;cv.height=540*dpr}fit();addEventListener('resize',fit);
let BG=null;
function init(){BG=LB.cacheLayer(W,H,drawBG,{k:2});initSent()}
const FOU=LB.foudre.make('255,232,170');
const FL=(()=>{const r=rn(23),a=[];for(let i=0;i<80;i++)a.push([r()*W,r()*560,8+r()*16,.8+r()*1.6,r()*TAU]);return a})();
const CHIPS=(()=>{const r=rn(31),a=[];for(let i=0;i<12;i++)a.push([(r()-.5)*260,-60-r()*220,(r()-.5)*8,3+r()*5]);return a})();

let mode='suite',t0=performance.now();
const NOTES={
  p1:"<b>Partie 1 · heaume entier.</b> La rosace de miroirs renvoie le Veilleur en couronne. <b>Coup sur un reflet</b> : signe unique, la vitre visée se fend et blanchit sous le reflet, puis l'estoc perce la glace ; le Veilleur n'est pas touché. <b>Vrai coup</b> : signe unique, l'ombre de la lame, portée par la lueur de la porte, s'allonge jusqu'aux pieds du Veilleur ; il bloque.",
  tr:"<b>Passage, sans carton.</b> Le Veilleur lève le sceptre ; la foudre du jeu part de sa lanterne et fend le heaume. Un éclat de la visière tombe : dedans, le vide. La rosace se brise, les reflets tombent en éclats et restent au sol ; le remplage reste, vide, et montre la lune. Sa lumière pose l'ombre du Veilleur au sol.",
  p2:"<b>Partie 2 · heaume fendu.</b> Plus de reflets : l'armure ne suit que l'ombre du Veilleur. Mêmes gestes, enchaînés plus vite. Signe unique : le givre gagne l'ombre du Veilleur depuis ses pieds, puis l'armure frappe. Murs fissurés, éclats restés au sol."};
let lastNote='';
function where(T_){if(mode==='p1')return['p1',T_%T.p1.len,(T_%T.p1.len)/T.p1.len];
  if(mode==='tr'){const L=T.tr.len+T.tr.hold,u=T_%L;return['tr',Math.min(u,T.tr.len),u/L]}
  if(mode==='p2')return['p2',T_%T.p2.len,(T_%T.p2.len)/T.p2.len];
  const tot=T.p1.len+T.tr.len;if(T_<T.p1.len)return['p1',T_,T_/(tot+T.p2.len)];if(T_<tot)return['tr',T_-T.p1.len,T_/(tot+T.p2.len)];
  const u=(T_-tot)%T.p2.len;return['p2',u,Math.min(1,(tot+u)/(tot+T.p2.len))]}

function frame(now){const T_=FZ!=null?FZ:(now-t0)/1000,[ph,t,prog]=where(T_);
  if(NOTES[ph]!==lastNote){lastNote=NOTES[ph];document.getElementById('note').innerHTML=lastNote}
  document.querySelector('#tl i').style.width=(prog*100).toFixed(1)+'%';
  c.setTransform(dpr,0,0,dpr,0,0);
  /* états dérivés de la phase et de l'instant */
  const split=ph==='p2'?1:ph==='tr'&&t>=T.tr.hit?1:0,chunkU=ph==='p2'?9:ph==='tr'?t-T.tr.hit:null,fx=ph==='tr'?1-S01(t,T.tr.hit,.5):0;
  const shU=ph==='p2'?99:ph==='tr'?t-T.tr.shatter:-1,moon=ph==='p2'?1:ph==='tr'?ez(S01(t,T.tr.moon[0],T.tr.moon[1])):0;
  const sp=pose(T[ph].keys,t);sp.split=split;sp.fx=fx;sp.chunkU=chunkU;
  let vp='idle',vk=1,blockT=-1,rB=null;
  if(ph==='p1'){const b=T.p1.block;if(t>b[0]&&t<b[1]){vp='block';vk=S01(t,b[0],.08);blockT=t-b[0]-.05}
    if(t>T.p1.hitR&&t<T.p1.hitR+.7){const k=1-S01(t,T.p1.hitR,.7);rB={p:'hurt',k,dx:-8*k}}}
  if(ph==='tr'&&t<T.tr.raise[1]){vp='raise';vk=S01(t,0,.4)}
  if(ph==='p2')for(const b of T.p2.blocks)if(t>b[0]&&t<b[1]){vp='block';vk=S01(t,b[0],.08);blockT=t-b[0]-.05}
  let shake=0;if(ph==='tr')shake=7*(1-S01(t,T.tr.hit,.5))*(t>T.tr.hit?1:0);
  if(ph==='p1'&&t>T.p1.hit)shake=3*(1-S01(t,T.p1.hit,.3));
  if(ph==='p2'){for(const s of T.p2.signs)if(t>s[2])shake=Math.max(shake,3*(1-S01(t,s[2],.3)))}
  c.save();if(shake>0)c.translate(Math.sin(T_*91)*shake,Math.cos(T_*73)*shake*.6);
  c.drawImage(BG,0,0,W,H);
  wallCracks(c,split);banner(c,T_);drips(c,T_);
  if(moon>0){fillP(c,PP([[250,372],[550,372],[760,470],[60,470]]),'rgba(172,200,222,'+(.12*moon)+')')}
  /* ombres au sol */
  sentShadow(c);watcherShadow(c,moon);
  if(ph==='p1'){const s=T.p1.shade;bladeShadow(c,S01(t,s[0],s[1]),1-S01(t,T.p1.hit,.3))}
  if(ph==='p2')for(const s of T.p2.signs){const p=S01(t,s[0],s[1]),a=1-S01(t,s[2]+.2,.35);if(p>0&&a>0){c.save();c.globalAlpha=a;frostShadow(c,p,S01(t,s[2],.06)*(1-S01(t,s[2]+.06,.3)));c.restore()}}
  /* rosace de miroirs : entière, puis en éclats (le remplage reste) */
  const front=[];
  if(shU<0){let tg=null;if(ph==='p1'){const k=S01(t,T.p1.sign[0],T.p1.sign[1]);tg={k:t<T.p1.hitR?k:1,a:t<T.p1.hitR?lerp(.35,1,k):1-.85*S01(t,T.p1.hitR,3)}}
    drawRose(c,vp,vk,T_,ph==='tr'?S01(t,T.tr.crack[0],T.tr.crack[1]):0,tg,rB?{dx:rB.dx}:null)}
  else for(const f of ROSE.sh){const p=shardAt(f,shU,T.grav);if(p.still||p.land&&f.yl<GY)drawShard(c,f,p);else front.push([f,p])}
  drawTracery(c);
  chandelier(c,T_);
  /* la Sentinelle, puis le Veilleur */
  const sr=drawSentinel(c,sp);
  const wo=LB.drawWatcher(c,PX,GY,vp,T_,{id:1,k:vk});
  if(blockT>0)LB.drawBlock(c,PX,GY,blockT,.9);
  for(const [f,p] of front)drawShard(c,f,p);
  /* éclats du coup sur le reflet (partie 1) */
  if(ph==='p1'){const u=t-T.p1.hitR;if(u>0&&u<.9){const tp=PANES[TARGET].c;for(const ch of CHIPS){const x=tp[0]+ch[0]*u,y=tp[1]+ch[1]*u+.5*T.grav*u*u;if(y>GY+6)continue;c.save();c.translate(x,y);c.rotate(ch[2]*u);fillP(c,PP([[-ch[3],0],[0,-ch[3]*.6],[ch[3],0],[0,ch[3]*.6]]),'rgba(206,230,244,'+(1-u/.9)+')');c.restore()}}}
  /* passage : la foudre part de la lanterne et tombe sur le heaume */
  if(ph==='tr'&&t<T.tr.hit+1.4){const L=wo&&wo.lx!=null?[wo.lx,wo.ly]:[PX+60,GY-140];FOU.charge(c,t,L,T.tr.run);FOU.foudre(c,t,T.tr.hit,sr.helmW,false,GY)}
  c.restore();
  /* air : neige, brume basse, vignette */
  for(let i=0;i<FL.length;i++){const f=FL[i],y=((f[1]+T_*f[2])%560)-10,x=f[0]+Math.sin(T_*.6+f[4])*10;c.fillStyle='rgba(206,224,236,'+(.35+.4*(i%3)/2)+')';c.fillRect(x,y,f[3],f[3])}
  foreP2(c,T_);
  DA.mist(c,438,46,'150,182,206',.14,T_*10);
  DA.vign(c,.55);
  requestAnimationFrame(frame)}
document.querySelectorAll('#plans button').forEach(b=>b.addEventListener('click',()=>{FZ=null;mode=b.dataset.m;t0=performance.now();lastNote='';
  document.querySelectorAll('#plans button').forEach(x=>x.classList.toggle('on',x===b))}));
const q=new URLSearchParams(location.search);if(q.get('m'))mode=q.get('m');
let FZ=null;window.__seek=(m,s)=>{mode=m;FZ=s};
(document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>{init();requestAnimationFrame(frame)});
