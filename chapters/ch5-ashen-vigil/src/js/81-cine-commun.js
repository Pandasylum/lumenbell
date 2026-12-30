/* ---------- CINE5 : ce que les films partagent (planche docs/planches/c5-intro-outro.html) ----------
   piece(nom, recette) : une pièce cuite à son premier usage (Q.nom). garde(noms, suite) : au début d'un plan, rend les pièces qui ne servent plus, ni à lui ni aux plans suivants, et cuit celles qui lui manquent.
   tout(plans) : avant le film, sous un écran calme, les pièces de tous ses plans, une par yield (LB.prep) : rien ne se cuit pendant qu'il joue (docs/decisions/2026-12-30-premier-lancement.md).
   cad : cadrages d'un plan, clés [instant, agrandissement, x visé, y visé] ; cadrer les pose, jamais au-delà du décor. */
const CINE5=(()=>{const REC={},Q={};let C={};
  const rend=k=>{[].concat(C[k]).forEach(LB.mem.zero);delete C[k]};
  LB.mem.set('cine',{uses:['intro','outro'],free(){Object.keys(C).forEach(rend)}});
  const piece=(n,f)=>{REC[n]=f;Object.defineProperty(Q,n,{get(){LB.mem.use('cine');return C[n]||(C[n]=REC[n]())}})};
  const garde=(L,suite)=>{for(const k of Object.keys(C))if(!L.includes(k)&&!(suite&&suite.includes(k)))rend(k);for(const k of L)Q[k]},tout=function*(P){for(const k of P.flat()){if(C[k])continue;void Q[k];yield}};
  piece('vig',()=>LB.cacheLayer(1300,540,c=>{const g=c.createRadialGradient(650,250,260,650,270,760);g.addColorStop(0,'rgba(6,8,16,0)');g.addColorStop(1,'rgba(6,8,16,.62)');c.fillStyle=g;c.fillRect(0,0,1300,540)},{jet:true,k:.5}));
  /* deux taches de brume, cuites : la fine et la rase */
  for(const [n,L] of [['voile5',[[0,'148,144,150,.3'],[.55,'140,136,143,.15'],[1,'140,136,143,0']]],['rase5',[[0,'146,142,148,1'],[.5,'146,142,148,.45'],[1,'146,142,148,0']]]])
    piece(n,()=>LB.cacheLayer(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);for(const [u,v] of L)g.addColorStop(u,'rgba('+v+')');c.fillStyle=g;c.fillRect(0,0,128,128)},{k:1}));
  /* la cendre fine qu'un choc soulève : une nappe basse qui s'étale, sans contour (garder la pièce 'rase5') */
  const rase=(c,x,y,d,k,g,D)=>{const u=d/D;if(u<=0||u>=1)return;const v=1-Math.pow(1-u,2.4),al=c.globalAlpha;for(let j=0;j<6;j++){const X=x+(H2(j,g)-.5)*(30+130*v)*k,Y=y-2-(3+11*H2(j,g+3))*v*k,r=(9+17*H2(j,g+5))*(.5+v)*k;c.globalAlpha=al*.34*Math.sin(Math.PI*Math.pow(u,.6));c.drawImage(Q.rase5,X-1.7*r,Y-.6*r,3.4*r,1.2*r)}c.globalAlpha=al};
  const pas=(t,a,b)=>ez((t-a)/(b-a)),borne=(a,b,v)=>Math.min(b,Math.max(a,v));
  const cadrer=(c,K,t)=>{const q=LB.motion.reduced()?{z:1,x:480,y:270}:K(t),z=q.z;c.translate(480,270);c.scale(z,z);c.translate(-borne(-170+600/z,1130-600/z,q.x),-borne(270/z,540-270/z,q.y))};
  return{piece,Q,rase,garde,tout,pas,cadrer,cad:(...K)=>piste(K.map(([t,z,x,y])=>[t,{z,x,y}]),{}),vignette:c=>c.drawImage(Q.vig,-170,0,1300,540),
    /* le plan passe au noir */
    voile:(c,col,a)=>{if(a<=0)return;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=Math.min(1,a);c.fillStyle=col;c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()},
    /* une lanterne qui tremble */
    tremble:(t,k)=>k*(1-.16*(.5+.5*Math.sin(t*9.7)*Math.sin(t*4.1))-.1*Math.max(0,Math.sin(t*23)*Math.sin(t*2.3))),
    /* la terre bouge sous l'image : [instant, force] */
    heurt:(c,t,L)=>{if(!bouge5())return;let x=0,y=0;for(const [t0,k] of L){const d=t-t0;if(d>0&&d<.7){const a=k*Math.pow(1-d/.7,2);x+=a*Math.sin(d*62);y+=a*Math.cos(d*51)}}c.translate(x,y)}}})();
