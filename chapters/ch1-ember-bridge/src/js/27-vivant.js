/* ===== le Colosse entre deux attaques (planche docs/planches/c1-spectacle.html, validée le 24 décembre) : il souffle, laboure les dalles, frappe du pied, roule la nuque ; à la Fonderie il pique, se rattrape, gratte l'air, crache un souffle ;
   au Clocher, le contre du marteau le fait reculer, mettre une main au sol, puis reprendre sa garde. Ce sont des gestes posés sur sa garde (GST, 27-gestes.js) : aucun temps du combat ne change.
   geste(ph) : la piste de l'image, ou null ; sol(ph) : les sillons, sous lui ; apres(ph) : poussière, étincelles, fumée, sur lui ; encaisse(o) : le coup du marteau au Clocher. Mouvement réduit : garde immobile, comme avant. ===== */
const VIVANT=(()=>{const {ez,cl,lerp,choc,TAU,sin,cos,heurt}=DEF,rn=s=>k3rnd(s),N0={rx:0,ry:0,hx:0,hy:0,b:0,v:0,a:0,te:0,ja:0,F:[0,0,0],P:[0,0,0],H:[0,0],N:[0,0],no:0,ho:0,q:[0,0,0,0,0,0],wL:0,wR:0,pL:0,pR:0,pl:0,pr:0,feu:0,foy:0,ca:0,yeux:0};
 const P_=K=>piste([[0,N0],...K]);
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
 [V.pied+1.9,{P:[12,0,0]}],[V.pied+2.04,{P:[6,-12,0]}],[V.pied+2.16,{P:[0,0,0]},'i'],[VIE,N0]]);
/* à la Fonderie, porté par ses ailes : il pique, se rattrape, gratte l'air, crache un souffle */
const VOL=5.6,repos2=P_([[.4,{ry:-10,b:.03,v:.04,a:.07,wL:-.2,wR:-.18,H:[-6,-20],N:[8,-18],pl:.16,pr:-.14,foy:.3,F:[-8,-8,.1],P:[8,-6,.1]}],[.62,{wL:.34,wR:.32,ry:8,b:-.05,v:-.06,a:-.1,te:.12,ja:7,H:[-10,16],N:[10,10],F:[14,8,-.2],P:[16,8,-.2],feu:.3},'o'],[1.0,{ry:14,ja:1,te:0,wL:0,wR:0}],
 [1.5,{rx:-26,ry:22,b:-.08,v:-.08,a:-.12,te:.16,H:[-54,-10],ho:.6,N:[30,-20],F:[24,4,-.3],P:[26,2,-.3],q:[10,-20,40,-20,40,-60],wL:.16,wR:.2}],[1.72,{H:[-30,60],ho:-.2,ja:9,yeux:.8,feu:.4}],[1.9,{H:[24,40],ho:.1}],[2.1,{H:[-40,-34],ho:.6}],[2.28,{H:[10,56],ho:-.2,te:.1}],
 [2.55,{rx:-10,ry:26,wL:-.4,wR:-.36,b:.03,v:.04,a:.08,te:-.1,ja:2,H:[0,-20],N:[0,-20],yeux:.2}],[2.76,{wL:.44,wR:.4,ry:-22,rx:8,b:-.06,v:-.05,a:-.08,te:.2,ja:5,F:[26,12,-.4],P:[28,8,-.4],H:[-4,18],N:[16,8]},'o'],[3.2,{ry:-8,rx:4,wL:0,wR:0,te:0,ja:0,F:[4,2,0],P:[4,2,0]}],
 [3.7,{te:-.24,pl:.22,a:.06}],[3.95,{te:.2,pl:0,pr:-.22,a:0}],[4.25,{te:-.06,pr:0,ja:2,b:.03,a:.08,foy:.6}],[4.5,{te:.06,ja:14,b:-.05,v:-.05,a:-.1,yeux:1,feu:.6,ca:.4,H:[-24,-16],N:[26,-22],ho:.5,no:.5},'o'],[4.95,{te:.08,ja:10}],[VOL,N0]]);
 const PH={1:{K:repos(1),L:VIE,D:[0,1.25,3.2,4.4]},2:{K:repos2,L:VOL,D:[0,1.1,2.3,3.4]},3:{K:repos(0),L:VIE,D:[0,1.25,3.2,4.4]}};   /* D : là où un repos peut commencer (s de la piste) ; chacun reprend au suivant, on voit tout au fil du combat */
 const libre=ph=>ph===1?G.mode==='play'&&G.boss.s==='idle':ph===2?Q.mode==='play'&&!Q.atk&&!Q.cn&&Q.boss.s==='idle':R.mode==='play'&&!R.atk&&!R.cn&&R.boss.s==='idle'&&!COL3.occupe;
 /* E : le combat en cours, n : repos déjà joués, on : repos en cours, d : départ sur la piste, t0 : instant, u : où il en est, fin : où il s'est arrêté, pts : là où il a touché le sol, tr : ses sillons, son : dernier instant entendu */
 let E={};
 function geste(ph){const S=ph===1?G:ph===2?Q:R,t=S.time,P=PH[ph];if(E.S!==S)E={S,n:0,on:false,d:0,t0:-9,u:-1,fin:-1,pts:{},tr:[],son:0};
  if(reduce||!libre(ph)){if(E.on){E.on=false;E.fin=E.u}E.u=E.fin<0?-1:E.d+t-E.t0;return null}
  if(!E.on){E.on=true;E.d=P.D[E.n++%P.D.length];E.t0=t;E.fin=-1;E.pts={};E.son=E.d}
  E.u=E.d+t-E.t0;if(E.u>=P.L){E.t0+=P.L-E.d;E.d=0;E.u-=P.L;E.pts={};E.son=0}
  return[P.K,E.u]}
 /* temps écoulé depuis l'instant a de la piste, si ce repos l'a vraiment joué ; un effet parti finit même si une attaque commence */
 const dep=a=>E.u<0||a<E.d||a>(E.on?E.u:E.fin)?-1:E.u-a;
 const point=(n,f)=>E.pts[n]||(E.pts[n]=f());
 const W_=q=>{const g=GST.vue;return[g.X+q[0]*g.s,g.Y+q[1]*g.s]};
 const son=(a,f)=>{if(E.on&&E.son<=a&&E.u>a)f()};
 /* sillons laissés dans les dalles par la griffe : ils restent jusqu'à ce que le sol se brise */
 function sol(ph){const S=ph===1?G:R;if(E.S!==S||!E.tr.length)return;const c=ctx,T=ph===3?['#0b0923','#34336a','rgba(226,224,255,.45)']:['#150a1c','#4a2d45','rgba(255,214,186,.42)'],HZ=LB.grands.HZ;
  /* trois griffes, trois entailles : chacune mord à son endroit, creuse, dévie sur les joints et meurt en pointe ; la pierre arrachée reste au bout */
  E.tr.forEach((L,n)=>{if(!L||L.length<4)return;const x0=L[0],x1=L[L.length-1],s=x1<x0?-1:1,l=Math.abs(x1-x0);[[-8,7,.86],[-1,0,1],[7,11,.7]].forEach(([d,a,k],g)=>{const e=l*k-a;if(e<8)return;const N=Math.max(3,Math.round(e/9)),P=[];for(let i=0;i<=N;i++){const u=i/N;P.push([x0+s*(a+e*u),DECK+5+d*(.7+.5*a/11+.35*u*l/60)+(HZ(i+g*11,n*7+31)-.5)*3])}
    LB.fx.fente(c,P,(i,u)=>.5+(g===1?3.1:2.3)*Math.min(1,u*e/12)*Math.pow(1-u,.55)*(.72+.5*HZ(i,g+n*5+41)),T,n*9+g+5,.75)});
   const q=LB.da.rn(n*13+7);for(let i=0;i<6&&l>24;i++)LB.pierre.gravat(c,q,x1+s*(2+13*q()),DECK+1+13*q(),1.5+2.4*q(),ph===3?FXN.PT.nuit:FXN.PT.pont)})}
 const souffle=(c,g,u,a)=>{if(u<0||u>1.1)return;const q=rn(23);for(let i=0;i<16;i++){const v=(u-q()*.28)/(.55+.3*q()),sd=i%2?1:-1;if(v<=0||v>=1)continue;const e=1-Math.pow(1-v,2.2),x=g[0]-(18+78*e)*(sd>0?1:.72)+q()*8,y=g[1]+(10+30*e)*(sd>0?.6:1.1)-v*v*34,r=(3+13*Math.pow(v,.6))*(1-.3*q());FXN.vol(x,y,r*(1-ez((v-.6)/.4)))}FXN.volutes(c,'#4a3550','#8b6c86',.8*a);for(let i=0;i<7;i++){const v=(u-i*.02)/.5;if(v<=0||v>=1)continue;c.fillStyle='rgba(255,'+(150+i*10)+',70,'+(1-v)+')';c.beginPath();c.arc(g[0]-20-90*v*(.6+i*.08),g[1]+8+30*v*(i%3-.4),1.6,0,TAU);c.fill()}};
 function apres(ph){const g=GST.vue,c=ctx;if(!g)return;const u=E.u;
  if(ph===3)coupApres(c);
  if(u<0||E.S!==(ph===1?G:ph===2?Q:R)||!E.on&&u-E.fin>1.4){return}
  son(.7,()=>snd('souffle-c1',.22,{rate:1.5}));
  const nez=()=>W_(g.r.T(-60,-212));{const v=dep(.7);if(v>=0&&v<1.1)souffle(c,E.on?nez():point('nez',nez),v,1)}
  if(ph===2){const v=dep(4.46),w=dep(2.62);if(v>=0&&v<1.1)souffle(c,E.on?nez():point('nez2',nez),v,1);son(2.62,()=>snd('ailes',.35,{rate:.8}));if(w>0&&w<.7)for(let i=0;i<3;i++)FXN.fumee(c,g.X-80+i*90,QLAKE-6,w,3,30+i,{l:40,vent:0,h:30,r0:5,r1:16,c:'#8a3a30',k:'#d9743c',pas:.04});E.son=u;return}
  /* la griffe laboure : étincelles, et le sillon s'allonge */
  const pt=ph===1?W_([g.p.F[0]-18,0]):W_([g.p.H[0]-6,g.p.H[1]]),k=u<V.gr[1]?0:1;
  if(E.on&&u>E.d&&(u>V.gr[0]&&u<V.gr[1]||u>V.gr[1]+.3&&u<V.gr[2])){
   if(E.trace!==E.t0&&E.tr.length<2||E.trace===E.t0){if(E.trace!==E.t0){E.trace=E.t0;E.base=E.tr.length}const l=E.tr[E.base+k]||(E.tr[E.base+k]=[]);if(!l.length||Math.abs(l[l.length-1]-pt[0])>2)l.push(pt[0]-4)}
   const q=rn(7+Math.floor(E.S.time*30));for(let i=0;i<12;i++){const a=-.15-q()*1.1,d=6+q()*44;c.strokeStyle=q()>.4?'#ffd98a':'#ff9a35';c.lineWidth=1.2+q();const x=pt[0]-4+cos(a)*d*(q()>.75?-1:1),y=DECK+3+sin(a)*d;c.beginPath();c.moveTo(x,y);c.lineTo(x+cos(a)*(4+8*q()),y+sin(a)*(4+8*q()));c.stroke()}}
  for(const a of [V.gr[0],V.gr[1]+.3])son(a,()=>snd('roche-arrache',.25,{rate:1.3}));
  {const v=dep(V.gr[0]);if(v>=0)heurt(c,DECK,point('gr',()=>pt)[0],v,.35,11,-1)}
  son(V.pied,()=>snd('pas-colosse',.8,{rate:.9}));
  {const v=dep(V.pied);if(v>=0){heurt(c,DECK,point('pied',()=>W_([g.p.P[0]+4,0]))[0],v,ph===3?1:.9,12);
   if(ph===3&&v>.05&&v<1.45){/* le coup de pied fait tomber la neige du beffroi */const q=rn(5);for(let i=0;i<26;i++){const x=270+q()*250,w=v-.05-q()*.35,z=1.4+q()*2.4;if(w<0)continue;const y=104+24*w+300*w*w;if(y<DECK-60){c.fillStyle=i%4?'rgba(232,233,253,.9)':'#9a9fd0';c.beginPath();c.ellipse(x+sin(w*6+i)*4,y,z*1.3,z,0,0,TAU);c.fill()}}}}}
  /* il secoue ses ailes : neige ou cendre */
  {const w=dep(V.cou[0]+.64);if(w>0&&w<.7){const q=rn(9);for(let i=0;i<22;i++){const s=i%2?1:-1,a=W_(g.r.A(s*(70+q()*90),-250-q()*60)),v=w-q()*.15;if(v<0)continue;c.fillStyle=ph===3?'rgba(232,233,253,'+(1-w/.7)+')':i%3?'rgba(120,80,110,'+(1-w/.7)+')':'rgba(255,170,80,'+(1-w/.7)+')';c.beginPath();c.arc(a[0]+s*60*v,a[1]-20*v+220*v*v,1.2+q()*2,0,TAU);c.fill()}}}
  E.son=u}
/* le coup encaissé au Clocher, compté depuis l'impact ; il reprend sa garde au même instant qu'aujourd'hui */
const ENC=piste([[0,{dx:0,lean:0,tete:0,plie:0,drop:0,jaw:0,ox:0,oy:0,mx:0,my:0,nx:0,nl:0,fx:0,wa:0,g:0}],
 [.07,{dx:14,lean:.2,tete:.42,jaw:18,ox:-46,oy:-60,mx:60,my:-60,wa:-.4},'o'],[.1,{nx:0,nl:0}],[.18,{nx:34,nl:30}],[.27,{nx:58,nl:0},'i'],[.2,{lean:.24,tete:.2,dx:30,g:0}],
 [.44,{lean:-.3,tete:-.3,plie:1.1,drop:12,dx:30,g:1,jaw:9,ox:-20,oy:24,mx:-34,my:86,wa:.24},'i'],[.52,{plie:1.3,drop:14,tete:-.4,jaw:5},'o'],[.7,{tete:-.08,jaw:12,lean:-.27,plie:1.15}],[.84,{tete:.02,jaw:8,g:1}],
 [1.0,{lean:-.1,plie:.5,drop:4,mx:-10,my:20,nx:58,nl:0,ox:0,oy:0,g:.2}],[1.12,{nx:26,nl:16}],[1.24,{nx:0,nl:0},'i'],[1.28,{dx:0,lean:0,tete:0,plie:0,drop:0,jaw:0,mx:0,my:0,wa:0,g:0}]]);
 const marteau=S=>S&&S.k==='plant'&&S.kind!=='whip';
 function encaisse(o){const S=COL3.cs;if(!marteau(S)||!COL3.occupe)return;const s=R.time-S.t0-S.T;if(s<=0||s>1.3)return;const e=ENC(s);for(const k of ['dx','lean','tete','plie','drop','jaw'])o[k]=e[k];o.off=[lerp(o.off[0]+e.ox*(1-e.g),-84,e.g),lerp(o.off[1]+e.oy*(1-e.g),192,e.g)];o.wF=(o.wF||0)*(1-cl(e.g*1.6));o.nx=(o.nx||0)+e.nx;o.nl=(o.nl||0)+e.nl;o.wa=(o.wa||0)+e.wa;o.flash=s<.07?.45:0;o.fissure=Math.max(o.fissure||0,choc(s,0,1.1,.35));o.yeux=s<.5?1:.4}
 /* les éclats du torse, l'appui qui se rattrape, la main qui tombe sur la neige, son souffle */
 function coupApres(c){const S=COL3.cs,k=COL3.k;if(!marteau(S)||!k)return;const s=R.time-S.t0-S.T;if(s<=0||s>2)return;const tx=S.tx||(S.tx=k.torse.slice());souffle(c,k.gueule,s-.62,1);
  if(s>.27){heurt(c,DECK,(S.px||(S.px=k.x0+116)),s-.27,.95,21,1)}if(s>.44){if(!S.mx){S.mx=k.loin[0];snd('coup-sourd',.7)}heurt(c,DECK,S.mx,s-.44,1.1,22)}
  if(s<.6&&!reduce){const q=rn(31);for(let i=0;i<20;i++){const a=-1+q()*2.2,d=(1-Math.pow(1-cl(s/.6),2))*(60+170*q());c.save();c.translate(tx[0]+cos(a)*d,tx[1]+sin(a)*d*.7+s*s*160);c.rotate(a+s*7);c.fillStyle=i%3?'#4a2a44':'#ff9a35';const z=(3+5*q())*(1-s/.7);c.fillRect(-z,-z*.6,z*2,z*1.2);c.restore()}}}
 return{geste,sol,apres,encaisse,efface(S){if(E.S===S)E.tr=[]}}})();
