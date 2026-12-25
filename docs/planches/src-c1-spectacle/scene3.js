/* ===== 3. le Colosse en combat : il vit entre deux attaques, et chaque contre le fait reculer, plier, se rattraper. Les temps du combat ne bougent pas : des gestes posés sur sa garde ===== */
{const {S,X,ez,cl,lerp,choc,TAU,sin,cos,rn}=SP,{heurt,rouleau}=DEF,N0={rx:0,ry:0,hx:0,hy:0,b:0,v:0,a:0,te:0,ja:0,F:[0,0,0],P:[0,0,0],H:[0,0],N:[0,0],no:0,ho:0,q:[0,0,0,0,0,0],wL:0,wR:0,pL:0,pR:0,pl:0,pr:0,feu:0,foy:0,ca:0,yeux:0},P_=K=>piste([[0,N0],...K]);
/* au Clocher et sur le pont : il souffle, laboure les dalles, frappe du pied, montre les dents */
const VIE=6.8,V={gr:[1.5,2.02,2.62],pied:3.72,cou:[4.5,5.7]};
const repos=pont=>P_([
 [.5,{hx:5,hy:-5,b:.03,v:.05,a:.09,te:-.03,H:[8,-14],N:[8,-12],pl:.2,pr:-.18,wL:-.14,wR:-.12,foy:.35,feu:-.1,q:[0,-6,6,-10,10,-20]}],
 [.92,{hx:-6,hy:9,b:-.04,v:-.06,a:-.1,te:.1,ja:7,H:[-6,8],N:[6,6],pl:-.04,pr:.06,wL:.1,wR:.1,foy:-.1,feu:.25,ca:.2},'o'],[1.2,{hx:-4,hy:7,te:.05,ja:2,ca:0}],
 /* la griffe se plante, puis tire vers lui */
 ...(pont?[[1.32,{F:[0,0,0]}],[V.gr[0]-.06,{hx:12,hy:8,F:[-26,-20,.18],b:.03,a:.05,te:-.16}],[V.gr[0],{F:[-34,0,0],hy:14},'i'],[V.gr[1],{F:[26,0,.06],hx:4,hy:16,b:-.03,v:-.05,a:-.09,te:-.12,ja:5,N:[16,10],H:[-10,14],yeux:.5}],[V.gr[1]+.2,{F:[-22,-24,.2]}],[V.gr[1]+.3,{F:[-34,0,0]},'i'],[V.gr[2],{F:[22,0,.06],te:-.2,ja:9,feu:.3}],[V.gr[2]+.2,{F:[8,-14,.1]}],[V.gr[2]+.32,{F:[0,0,0]},'i'],[V.gr[2]+.3,{hx:4,hy:6,b:0,v:0,a:0,te:0,ja:0,N:[0,0],H:[0,0],yeux:0}]]
 :[[V.gr[0]-.12,{hx:-4,hy:20,b:-.1,v:-.11,a:-.17,te:.14,H:[-26,40],ho:.5}],[V.gr[0],{hx:-12,hy:28,b:-.13,v:-.14,a:-.21,te:.2,H:[-52,76],ho:.2,N:[26,-10],pl:.26,q:[4,-30,40,-50,36,-80]},'i'],[V.gr[1],{hx:-2,hy:27,b:-.1,v:-.12,a:-.18,te:.12,ja:6,H:[26,78],ho:-.2,yeux:.6,feu:.2}],[V.gr[1]+.16,{H:[-20,50],ho:.4}],[V.gr[1]+.28,{H:[-46,76],ho:.2},'i'],[V.gr[2],{hx:0,hy:26,H:[30,78],ho:-.3,te:.16,ja:10,feu:.35}],[V.gr[2]+.4,{hx:2,hy:4,b:0,v:0,a:0,te:0,ja:0,H:[0,0],ho:0,N:[0,0],pl:0,yeux:0,q:[0,0,0,0,0,0]}]]),
 /* le poids passe d'une jambe à l'autre : le pied proche frappe */
 [V.pied-.5,{P:[0,0,0]}],[V.pied-.4,{hx:-16,hy:2,b:.02,a:.05,te:-.05}],[V.pied-.16,{P:[8,-34,-.14],hx:-18,hy:-3,v:.05,a:.08,wL:-.1,wR:-.1,N:[10,-20]}],[V.pied,{P:[12,0,0]},'i'],[V.pied+.08,{hx:14,hy:20,b:-.03,v:-.05,a:-.09,te:.1,ja:5,pl:-.1,pr:.14,wL:.14,wR:.14,N:[4,14],H:[2,12]},'o'],[V.pied+.42,{hx:9,hy:6,b:0,v:0,a:0,te:0,ja:0,pl:0,pr:0,wL:0,wR:0,N:[0,0],H:[0,0]}],
 /* il roule la nuque, secoue ses ailes, montre les dents au Veilleur */
 [V.cou[0],{te:-.02}],[V.cou[0]+.22,{te:-.26,a:.05,pl:.24,H:[-4,-8]}],[V.cou[0]+.5,{te:.2,a:-.02,pl:0,pr:-.24,N:[6,-14]}],[V.cou[0]+.66,{wL:-.3,wR:-.26,pr:0}],[V.cou[0]+.74,{wL:.14,wR:.12}],[V.cou[0]+.82,{wL:-.22,wR:-.2}],[V.cou[0]+.9,{wL:.1,wR:.1}],
 [V.cou[1]-.3,{te:-.1,hx:-8,hy:8,b:-.05,v:-.05,a:-.08,ja:3}],[V.cou[1]-.12,{te:.02,ja:13,yeux:1,feu:.5,ca:.4,H:[-22,-24],ho:.5,N:[20,-26],no:.5,hx:-14,hy:12},'o'],[V.cou[1]+.3,{ja:10,te:.06,wL:0,wR:0}],
 [V.pied+1.9,{P:[12,0,0]}],[V.pied+2.04,{P:[6,-12,0]}],[V.pied+2.16,{P:[0,0,0]},'i'],[VIE,{...N0}]]);
/* à la Fonderie, porté par ses ailes : il pique, se rattrape, gratte l'air, crache un souffle */
const VOL=5.6,repos2=P_([[.4,{ry:-10,b:.03,v:.04,a:.07,wL:-.2,wR:-.18,H:[-6,-20],N:[8,-18],pl:.16,pr:-.14,foy:.3,F:[-8,-8,.1],P:[8,-6,.1]}],[.62,{wL:.34,wR:.32,ry:8,b:-.05,v:-.06,a:-.1,te:.12,ja:7,H:[-10,16],N:[10,10],F:[14,8,-.2],P:[16,8,-.2],feu:.3},'o'],[1.0,{ry:14,ja:1,te:0,wL:0,wR:0}],
 [1.5,{rx:-26,ry:22,b:-.08,v:-.08,a:-.12,te:.16,H:[-54,-10],ho:.6,N:[30,-20],F:[24,4,-.3],P:[26,2,-.3],q:[10,-20,40,-20,40,-60],wL:.16,wR:.2}],[1.72,{H:[-30,60],ho:-.2,ja:9,yeux:.8,feu:.4}],[1.9,{H:[24,40],ho:.1}],[2.1,{H:[-40,-34],ho:.6}],[2.28,{H:[10,56],ho:-.2,te:.1}],
 [2.55,{rx:-10,ry:26,wL:-.4,wR:-.36,b:.03,v:.04,a:.08,te:-.1,ja:2,H:[0,-20],N:[0,-20],yeux:.2}],[2.76,{wL:.44,wR:.4,ry:-22,rx:8,b:-.06,v:-.05,a:-.08,te:.2,ja:5,F:[26,12,-.4],P:[28,8,-.4],H:[-4,18],N:[16,8]},'o'],[3.2,{ry:-8,rx:4,wL:0,wR:0,te:0,ja:0,F:[4,2,0],P:[4,2,0]}],
 [3.7,{te:-.24,pl:.22,a:.06}],[3.95,{te:.2,pl:0,pr:-.22,a:0}],[4.25,{te:-.06,pr:0,ja:2,b:.03,a:.08,foy:.6}],[4.5,{te:.06,ja:14,b:-.05,v:-.05,a:-.1,yeux:1,feu:.6,ca:.4,H:[-24,-16],N:[26,-22],ho:.5,no:.5},'o'],[4.95,{te:.08,ja:10}],[VOL,{...N0}]]);
const R1=repos(1),R3=repos(0);let mode='',t0=0,TV=0;
const boucle=n=>{const u=TV%n;return u};
AV.net=()=>{mode='';AV.trace=null};
AV.geste=ph=>{if(mode==='repos'){if(ph===1&&G.boss.s==='idle')return[R1,boucle(VIE)];if(ph===2&&!Q.atk&&!Q.cn&&Q.boss.s==='idle')return[repos2,boucle(VOL)];if(ph===3&&!R.atk&&!R.cn&&R.boss.s==='idle')return[R3,boucle(VIE)]}return null};
const W_=q=>{const g=AV.rig;return[g.X+q[0]*g.s,g.Y+q[1]*g.s]};
/* sillons laissés dans les dalles par la griffe : ils restent */
AV.sol=ph=>{if(mode==='repos'&&AV.trace){const c=ctx;c.save();c.lineCap='round';for(const L of AV.trace){if(L.p.length<2)continue;for(const d of [-5,0,5])for(const [w,col,y] of [[2.6,'rgba(14,8,28,.8)',0],[.9,ph===3?'rgba(226,218,250,.6)':'rgba(255,196,150,.5)',1.6]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();L.p.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0]+d*.5,DECK+5+d+y));c.stroke()}}c.restore()}};
const souffle=(c,g,u,a)=>{/* fumée épaisse chassée par les naseaux */if(u<0||u>1.1)return;const q=rn(23);for(let i=0;i<16;i++){const v=(u-q()*.28)/(.55+.3*q()),sd=i%2?1:-1;if(v<=0||v>=1)continue;const e=1-Math.pow(1-v,2.2),x=g[0]-(18+78*e)*(sd>0?1:.72)+q()*8,y=g[1]+(10+30*e)*(sd>0?.6:1.1)-v*v*34,r=(3+13*Math.pow(v,.6))*(1-.3*q());FXN.vol(x,y,r*(1-ez((v-.6)/.4)))}FXN.volutes(c,'#4a3550','#8b6c86',.8*a);for(let i=0;i<7;i++){const v=(u-i*.02)/.5;if(v<=0||v>=1)continue;c.fillStyle='rgba(255,'+(150+i*10)+',70,'+(1-v)+')';c.beginPath();c.arc(g[0]-20-90*v*(.6+i*.08),g[1]+8+30*v*(i%3-.4),1.6,0,TAU);c.fill()}};
AV.apres=ph=>{const g=AV.rig,c=ctx;if(!g)return;
 if(mode==='repos'){const L=ph===2?VOL:VIE,u=TV%L,n=W_(g.r.T(-60,-212));souffle(c,n,u-.7,1);
  if(ph===2){souffle(c,n,u-4.46,1);const v=u-2.62;if(v>0&&v<.7)for(let i=0;i<3;i++)FXN.fumee(c,g.X-80+i*90,QLAKE-6,v,3,30+i,{l:40,vent:0,h:30,r0:5,r1:16,c:'#8a3a30',k:'#d9743c',pas:.04});return}
  const pt=ph===1?W_([g.p.F[0]-18,0]):W_([g.p.H[0]-6,g.p.H[1]]);const gr=(u>V.gr[0]&&u<V.gr[1])||(u>V.gr[1]+.3&&u<V.gr[2]);
  if(gr){const T=AV.trace||(AV.trace=[]),k=u<V.gr[1]?0:1,cy=Math.floor(TV/L);if(cy===0){let l=T[k];if(!l)l=T[k]={p:[]};if(!l.p.length||Math.abs(l.p[l.p.length-1][0]-pt[0])>2)l.p.push([pt[0]-4,0])}
   const q=rn(7+Math.floor(TV*30));for(let i=0;i<12;i++){const a=-.15-q()*1.1,d=6+q()*44;c.strokeStyle=q()>.4?'#ffd98a':'#ff9a35';c.lineWidth=1.2+q();const x=pt[0]-4+cos(a)*d*(q()>.75?-1:1),y=DECK+3+sin(a)*d;c.beginPath();c.moveTo(x,y);c.lineTo(x+cos(a)*(4+8*q()),y+sin(a)*(4+8*q()));c.stroke()}}
  heurt(c,DECK,pt[0],u-V.gr[0],.35,11,-1);
  const f=W_([g.p.P[0]+4,0]);heurt(c,DECK,f[0],u-V.pied,ph===3?1:.9,12);
  if(ph===3){/* le coup de pied fait tomber la neige du beffroi */const v=u-V.pied-.05,q=rn(5);if(v>0&&v<1.4)for(let i=0;i<26;i++){const x=270+q()*250,w=v-q()*.35,z=1.4+q()*2.4;if(w<0)continue;const y=104+24*w+300*w*w;if(y<DECK-60){c.fillStyle=i%4?'rgba(232,233,253,.9)':'#9a9fd0';c.beginPath();c.ellipse(x+sin(w*6+i)*4,y,z*1.3,z,0,0,TAU);c.fill()}}}
  const w=u-V.cou[0]-.64;if(w>0&&w<.7){const q=rn(9);for(let i=0;i<22;i++){const s=i%2?1:-1,a=W_(g.r.A(s*(70+q()*90),-250-q()*60)),v=w-q()*.15;if(v<0)continue;c.fillStyle=ph===3?'rgba(232,233,253,'+(1-w/.7)+')':i%3?'rgba(120,80,110,'+(1-w/.7)+')':'rgba(255,170,80,'+(1-w/.7)+')';c.beginPath();c.arc(a[0]+s*60*v,a[1]-20*v+220*v*v,1.2+q()*2,0,TAU);c.fill()}}
 }
 if(mode==='coup'&&ph===3){const s=R.time-t0;if(COL3.cs&&s>0){const tx=COL3.k.torse;souffle(c,COL3.k.gueule,s-.62,1);heurt(c,DECK,COL3.k.x0+116,s-.27,.95,21,1);const m=COL3.k.loin;if(s>.44&&s<.46||!AV.mx)AV.mx=m[0];heurt(c,DECK,m[0],s-.44,1.1,22);
   const v=s;if(v<.6){const q=rn(31);for(let i=0;i<20;i++){const a=-1+q()*2.2,d=(1-Math.pow(1-cl(v/.6),2))*(60+170*q());c.save();c.translate(tx[0]+cos(a)*d,tx[1]+sin(a)*d*.7+v*v*160);c.rotate(a+v*7);c.fillStyle=i%3?'#4a2a44':'#ff9a35';const z=(3+5*q())*(1-v/.7);c.fillRect(-z,-z*.6,z*2,z*1.2);c.restore()}}}}};
/* le coup encaissé au Clocher, compté depuis l'impact ; il reprend sa garde au même instant qu'aujourd'hui */
const ENCM=[BX+96,0],ENC=piste([[0,{dx:0,lean:0,tete:0,plie:0,drop:0,jaw:0,ox:0,oy:0,mx:0,my:0,nx:0,nl:0,fx:0,wa:0,g:0}],
 [.07,{dx:14,lean:.2,tete:.42,jaw:18,ox:-46,oy:-60,mx:60,my:-60,wa:-.4},'o'],[.1,{nx:0,nl:0}],[.18,{nx:34,nl:30}],[.27,{nx:58,nl:0},'i'],[.2,{lean:.24,tete:.2,dx:30,g:0}],
 [.44,{lean:-.3,tete:-.3,plie:1.1,drop:12,dx:30,g:1,jaw:9,ox:-20,oy:24,mx:-34,my:86,wa:.24},'i'],[.52,{plie:1.3,drop:14,tete:-.4,jaw:5},'o'],[.7,{tete:-.08,jaw:12,lean:-.27,plie:1.15}],[.84,{tete:.02,jaw:8,g:1}],
 [1.0,{lean:-.1,plie:.5,drop:4,mx:-10,my:20,nx:58,nl:0,ox:0,oy:0,g:.2}],[1.12,{nx:26,nl:16}],[1.24,{nx:0,nl:0},'i'],[1.28,{dx:0,lean:0,tete:0,plie:0,drop:0,jaw:0,mx:0,my:0,wa:0,g:0}]]);
AV.enc=o=>{const S_=COL3.cs;if(mode!=='coup'||!S_||S_.k!=='plant')return;const s=R.time-S_.t0-S_.T;t0=S_.t0+S_.T;if(s<=0||s>1.3)return;const e=ENC(s);o.dx=e.dx;o.lean=e.lean;o.tete=e.tete;o.plie=e.plie;o.drop=e.drop;o.jaw=e.jaw;o.off=[lerp(o.off[0]+e.ox*(1-e.g),-84,e.g),lerp(o.off[1]+e.oy*(1-e.g),192,e.g)];o.wF=(o.wF||0)*(1-cl(e.g*1.6));o.nx=(o.nx||0)+e.nx;o.nl=(o.nl||0)+e.nl;o.wa=(o.wa||0)+e.wa;o.flash=s<.07?.45:0;o.fissure=Math.max(o.fissure||0,choc(s,0,1.1,.35));o.yeux=s<.5?1:.4};
const fige=S_=>{S_.boss.wait=99;S_.boss.t=0};
const RP=(k,len,prep)=>{const ini=()=>{prep()};S[k]={len,av(v){mode='';SP.rejoue(k,v,ini,{garde:()=>fige(R||Q||G)})},ap(v){mode='repos';TV=v;SP.rejoue(k+'+',v,()=>{AV.trace=null;ini()},{garde:()=>{fige(R||Q||G);mode='repos'},suit:t=>TV=t})}}};
RP('repos3',VIE,()=>{SP.p3();R.boss.s='idle'});RP('repos1',VIE,()=>{SP.p1();G.boss.s='idle'});RP('repos2',VOL,()=>{SP.p2();Q.boss.s='idle'});
const coup=()=>{SP.p3();R.bhp=9;rLaunch('greatsword');for(let i=0;i<900&&!R.cn;i++){SP.pare();SP.avance(1/60);if(i%8===0)SP.image()}};
S.coup3={len:2.5,av(v){mode='';SP.rejoue('coup',v,coup,{garde:()=>{R.boss.wait=99}})},ap(v){mode='coup';SP.rejoue('coup+',v,coup,{garde:()=>{mode='coup';R.boss.wait=99}})}};}
