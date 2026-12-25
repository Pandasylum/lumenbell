/* ===== 6. outro, les villages : les dernières braises du Colosse tombent avec la neige et s'éteignent sur les toits. Personne ne se réveille. Même texte, même durée ===== */
{const {S,ez,cl,lerp,sin,cos,rn,TAU}=SP,D=6.5,T0=9.5;
/* la caméra part du Clocher et descend avec les braises jusqu'aux toits */
const vcam=p=>{const u=ez(cl((p-.03)/.8));return[lerp(1.2,1.42,u)+.03*p,lerp(560,470,u),lerp(226,346,u)]};
/* une braise : chaude, puis rouge, puis cendre ; r rayon, k refroidissement 0 à 1, v sens de la chute */
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const p=hx(a),q=hx(b);return'rgb('+p.map((v,i)=>Math.round(lerp(v,q[i],u)))+')'};
const TON=['#fff1c4','#ffc566','#ff8a32','#d4501f','#8a2f2a','#574a68'],ton=k=>{const i=Math.min(4.999,cl(k)*5),j=i|0;return mix(TON[j],TON[j+1],i-j)};
const braise=(c,x,y,r,k,a,rot)=>{if(a<=0||r<=0)return;const g=1-cl(k*1.25);if(g>.05)colGlow(c,x,y,r*7,'255,140,60',.34*g*a);c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(rot);c.fillStyle=ton(k+.22);c.beginPath();c.moveTo(-r*1.25,r*.1);c.lineTo(-r*.3,-r*.8);c.lineTo(r*.9,-r*.45);c.lineTo(r*1.2,r*.3);c.lineTo(r*.1,r*.8);c.closePath();c.fill();c.fillStyle=ton(k);c.beginPath();c.moveTo(-r*.7,0);c.lineTo(-r*.1,-r*.5);c.lineTo(r*.7,-r*.1);c.lineTo(r*.1,r*.42);c.closePath();c.fill();c.restore()};
/* fil de fumée d'une braise éteinte dans la neige */
const fil=(c,x,y,u,s)=>{if(u<=0||u>=1)return;const h=(17+9*u)*s*ez(u*2.2),a=.42*(1-ez((u-.35)/.65));c.save();c.lineCap='round';for(const [w,col] of [[2.6,'rgba(206,190,220,'+.5*a+')'],[1.1,'rgba(240,230,244,'+a+')']]){c.strokeStyle=col;c.lineWidth=w*s*(1-.4*u);c.beginPath();for(let i=0;i<=9;i++){const v=i/9,X=x+sin(v*4.2+u*5)*4*s*v+v*v*7*s,Y=y-h*v;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()}c.restore()};
/* trou fondu dans la neige du toit */
const fondu=(c,x,y,s,a)=>{if(a<=0)return;c.fillStyle='rgba(86,72,124,'+.75*a+')';c.beginPath();c.ellipse(x,y+.6*s,4.6*s*a,1.7*s*a,-.04,0,TAU);c.fill();c.fillStyle='rgba(255,248,244,'+.7*a+')';c.beginPath();c.ellipse(x,y+1.9*s,4.8*s*a,.7*s,0,0,TAU);c.fill()};
/* trajet : part du Clocher, glisse sous le vent, se pose en (X,Y) */
const vol=(q,u)=>{const e=Math.pow(u,1.25);return[lerp(q.x0,q.x1,ez(u)*.6+u*.4)+sin(u*q.f+q.p)*q.a*(1-u*u),lerp(q.y0,q.y1,e)]};
const TOWER=[667,96];let POSE=null;
function pose(V){const q=rn(17),L=[];/* celles qui touchent un toit : maison, instant du départ, durée */[[9,.25,3.55,1.5],[7,.9,3.9,1],[11,.05,4.3,.95],[12,1.3,3.7,1],[4,.4,2.9,.7],[1,.8,2.9,.65],[8,1.9,3.6,.95]].forEach(([i,t0,d,r],j)=>{const m=V[i];if(!m)return;const x1=m.ch[0]-(10+4*(j%2))*m.s*(j%3?1:-.9),y1=m.ch[1]+(8.1)*m.s;L.push({x0:640+q()*60,y0:70+q()*70,x1,y1,t0,d,r:r*2.1,f:7+q()*4,p:q()*6,a:26+q()*20,s:m.s})});return L}
const AV_VAL=(c,p,t,z,x,y,V)=>{const s=p*D,pl=(d,f)=>CK.plan(c,z,x,y,d,f);if(!POSE&&V&&V.length)POSE=pose(V);
 /* loin : le sommet perd encore quelques braises, elles descendent le long de la montagne */
 pl(.8,c=>{const g=.5+.12*sin(t*3.1);colGlow(c,TOWER[0],TOWER[1],60,'255,160,80',.32*g*(1-ez((p-.5)/.4)));const q=rn(31);for(let i=0;i<40;i++){const w=2.6+q()*2.4,u=((s+q()*6)%w)/w,x0=652+q()*32,dx=-40-q()*170+(q()<.25?190:0),y0=86+q()*20,sp=130+q()*120,r=.8+q()*1.1;braise(c,x0+dx*Math.pow(u,1.2)+sin(u*8+i)*8,y0+sp*Math.pow(u,1.5),r*(1-.3*u),u*.95,Math.min(1,u*8)*(1-ez((u-.8)/.2)),t+i)}});
 /* sur le village : celles que l'on suit, jusqu'aux toits */
 pl(1,c=>{const q=rn(53);for(let i=0;i<34;i++){const w=3.4+q()*2,u=(s-q()*5+w)/w-.0,v=u%1,x0=700-q()*560,r=1+q()*1.5,y0=150+q()*40;if(u<0)continue;braise(c,x0-70*v+sin(v*9+i)*13,y0+280*Math.pow(v,1.15),r,.15+v*.85,Math.min(1,v*7)*(1-ez((v-.86)/.14)),t*1.4+i)}
  if(POSE)for(const o of POSE){const u=(s-o.t0)/o.d;if(u<0)continue;if(u<1){const[X,Y]=vol(o,u);/* la traîne */for(let j=3;j>0;j--){const w=vol(o,Math.max(0,u-j*.012));braise(c,w[0],w[1],o.r*(.75-.16*j),u*.55+.12*j,.5-.1*j,0)}braise(c,X,Y,o.r*(.75+.25*u),u*.5,Math.min(1,u*9),t*1.6+o.p);continue}
   const e=(s-o.t0-o.d);fondu(c,o.x1,o.y1,o.s,ez(e/.5));/* elle rougit une dernière fois, puis s'éteint */braise(c,o.x1,o.y1-.4*o.s,o.r*(1-.35*cl(e/1.1)),.5+.5*ez(e/1.05),1-.5*cl((e-1.1)/.6),.1);const h=1-ez(e/.9);if(h>0)colGlow(c,o.x1,o.y1,22*o.s,'255,150,70',.42*h);fil(c,o.x1,o.y1-o.r,(e-.12)/1.7,o.s)}});
 /* tout près de nous : trois braises floues et des flocons qui passent vite */
 pl(1.7,c=>{const q=rn(67);for(let i=0;i<7;i++){const w=1.9+q()*1.1,u=((s+q()*4)%w)/w,x0=200+q()*640,r=4+q()*4,a=.75*sin(Math.PI*u);if(i%3)  {c.globalAlpha=.55*a;c.fillStyle='#f2efff';c.beginPath();c.ellipse(x0-90*u,150+420*u,r*.8,r*.7,0,0,TAU);c.fill();c.globalAlpha=1}else{colGlow(c,x0-110*u,140+430*u,r*3.4,'255,140,60',.4*a*(1-.6*u));c.globalAlpha=.7*a;c.fillStyle=ton(.25+.5*u);c.beginPath();c.ellipse(x0-110*u,140+430*u,r*.8,r*.6,t+i,0,TAU);c.fill();c.globalAlpha=1}}})};
const dess=v=>{ctx.save();ctx.globalAlpha=1;OUTRO._[1](ctx,v/D,T0+v,v);ctx.restore();SP.voile(ctx,'#000',1-cl(Math.min(v/.8,(D-v)/.8)))};
S.villages={len:D,av(v){AV.vcam=AV.val=null;dess(v)},ap(v){if(v<.02)POSE=null;AV.vcam=vcam;AV.val=AV_VAL;dess(v)}};}
