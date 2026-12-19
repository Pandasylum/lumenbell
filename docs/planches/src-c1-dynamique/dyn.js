/* Planche « C1 plus dynamique » (19 déc. 2026) : l'Après. Trois pistes, chacune avec son interrupteur (DYN.set).
   1 Pauses habitées (dessin seul) : entre deux attaques le Colosse fait quelque chose de son arme ou de son corps, et tout s'éteint en glissant dès qu'il attaque.
     Pont : la boule de la chaîne se balance de plus en plus fort. Fonderie : il plane en louvoyant et s'approche. Clocher : il se ramasse, ailes ouvertes, yeux qui montent.
   2 Reprises plus courtes : la pause du pont (Facile, Normal) prend celle de la Fonderie et du Clocher. Fenêtres, annonces, dégâts : rien ne change.
   3 Temps forts (dessin seul) : la caméra se resserre d'un coup sec quand le Colosse est touché, lentement pendant un cri de rage ; une gerbe de braises jaillit de lui au contre.
   Tables : DYN.T (durées en secondes, distances en pixels du monde). */
const DYN=(()=>{
  const T={
    wait:{1:[.8,1.4]},                                                   /* pause du pont, comme rand(.8,1.4) des phases II et III */
    chaine:{a0:.1,a1:.5,monte:1.1,f:3.4,lisse:.16},                       /* balancement (rad) du début à la fin de la pause, pulsation, lissage */
    vol:{dx:42,dy:14,f:1.3,approche:-30,monte:.9,lean:.05,lisse:.16},     /* louvoiement, approche vers le Veilleur, inclinaison dans le virage */
    garde:{drop:9,plie:.2,lean:-.06,ws:.08,wa:-.1,yeux:.4,monte:1.0,lisse:.18},
    cam:{coup:{z:.055,att:.05,dec:.5},rage:{z:.045,att:.45,tenue:.9,dec:.8},vers:.7,haut:130},
    gerbe:{n:36,vie:[.55,1.2],v:[150,420],g:560}
  };
  const on={0:true,1:true,2:true,3:true},a=n=>on[0]&&on[n];
  const c01=x=>x<0?0:x>1?1:x,sm=x=>{x=c01(x);return x*x*(3-2*x)};
  const suit=(o,k,cible,dt,l)=>{o[k]+=(cible-o[k])*(1-Math.exp(-dt/l))};
  const pas=(o,S)=>{if(o.S!==S||S.time<o.lt){o.S=S;o.lt=S.time;o.k=0;o.u=0;return 0}const dt=Math.min(.05,S.time-o.lt);o.lt=S.time;return dt};
  /* Pont : la boule tourne autour du poing ; l'amplitude monte pendant la pause et retombe en glissant dès l'annonce */
  const CH={S:null,lt:0,k:0,ph:0};
  function chaine(pz,b,G){
    const C=T.chaine,dt=pas(CH,G),idle=b.s==='idle'&&G.mode==='play'&&a(1)&&!reduce;
    suit(CH,'k',idle?C.a0+(C.a1-C.a0)*sm(b.t/C.monte):0,dt,C.lisse);CH.ph+=dt*C.f;
    if(CH.k<.002||b.s==='dead')return pz;
    const an=CH.k*Math.sin(CH.ph),co=Math.cos(an),si=Math.sin(an),x=pz.tip[0]-pz.hand[0],y=pz.tip[1]-pz.hand[1];
    pz.tip=[pz.hand[0]+x*co-y*si,pz.hand[1]+x*si+y*co];return pz}
  /* Fonderie : il plane en louvoyant et vient vers le Veilleur ; il reprend sa place en glissant quand il attaque */
  const VO={S:null,lt:0,k:0,u:0};
  function vol(P,b,Q){
    const V=T.vol,dt=pas(VO,Q),idle=b.s==='idle'&&Q.mode==='play'&&a(1)&&!reduce;
    suit(VO,'k',idle?1:0,dt,V.lisse);suit(VO,'u',idle?sm(b.t/V.monte):0,dt,V.lisse);
    if(VO.k<.002)return P;
    const t=Q.time*V.f,k=VO.k;
    P.dx+=k*V.dx*Math.sin(t)+V.approche*VO.u;P.dy+=k*V.dy*Math.sin(2*t+.6);P.lean-=k*V.lean*Math.cos(t);P.flap+=.5*k;return P}
  /* Clocher : il se ramasse pendant la pause (genoux, buste, ailes, yeux), sans que ses pieds glissent */
  const GA={S:null,lt:0,k:0,u:0};
  function garde(o,R){
    const K=T.garde,b=R.boss,dt=pas(GA,R),idle=!R.atk&&b.s==='idle'&&R.mode==='play'&&a(1)&&!reduce;
    suit(GA,'k',idle?sm(b.t/K.monte):0,dt,K.lisse);
    const k=GA.k;if(k<.002||o.ported)return o;
    o.drop+=K.drop*k;o.plie+=K.plie*k;o.lean+=K.lean*k;o.ws*=1+K.ws*k;o.wa+=K.wa*k;o.yeux=Math.min(1,o.yeux+K.yeux*k);return o}
  /* Temps forts : resserrement de la caméra et gerbe de braises (heure réelle : ils vivent pendant l'arrêt sur image) */
  const CA={S:null,hp:0,coup:-9,rage:-9,rg:false,f:[480,280],lt:0},P=[];
  const now=()=>performance.now()/1000;
  function cam(ctx,S,ph){
    const n=now(),bx=ph===1?BX+(S.ix||0):S.bx,by=ph===2?S.by+60:DECK-T.cam.haut,hx=ph===2?S.hx:PX;
    if(CA.S!==S){CA.S=S;CA.hp=S.bhp;CA.coup=CA.rage=-9;CA.rg=false;P.length=0}
    if(S.bhp<CA.hp&&a(3)){CA.coup=n;gerbe(bx-30,by-20)}CA.hp=S.bhp;
    const rg=ph===1?S.boss.s==='fy_roar':ph===2?S.boss.s==='rage':!!(S.atk&&S.atk.hits.some(h=>h.pre)&&S.atk.t<.6);
    if(rg&&!CA.rg)CA.rage=n;CA.rg=rg;
    if(!a(3)||reduce)return;
    const c=T.cam.coup,r=T.cam.rage,e=n-CA.coup,q=n-CA.rage;
    const z=1+c.z*(e<0?0:e<c.att?e/c.att:Math.exp(-(e-c.att)/c.dec*3.2))+r.z*(q<0?0:sm(q/r.att)*(1-sm((q-r.att-r.tenue)/r.dec)));
    if(z<1.0005)return;
    const fx=hx+(bx-hx)*T.cam.vers,fy=ph===2?(S.by+S.hy)/2:DECK-T.cam.haut;
    ctx.translate(fx,fy);ctx.scale(z,z);ctx.translate(-fx,-fy)}
  function gerbe(x,y){
    if(reduce)return;const g=T.gerbe,n=now();
    for(let i=0;i<g.n;i++){const an=-Math.PI*(.12+.76*Math.random()),v=g.v[0]+(g.v[1]-g.v[0])*Math.random();
      P.push({x:x+(Math.random()-.5)*50,y:y+(Math.random()-.5)*60,vx:Math.cos(an)*v-90,vy:Math.sin(an)*v,t0:n,vie:g.vie[0]+(g.vie[1]-g.vie[0])*Math.random(),s:1.8+2.4*Math.random(),c:140+(i%5)*18})}}
  function fx(ctx){
    if(!P.length)return;const n=now(),g=T.gerbe;
    for(let i=P.length-1;i>=0;i--){const p=P[i],e=n-p.t0;if(e>p.vie){P.splice(i,1);continue}
      const u=e/p.vie,x=p.x+p.vx*e*(1-.35*u),y=p.y+p.vy*e+.5*g.g*e*e*.55;
      ctx.fillStyle='rgba(255,'+p.c+',60,'+(1-u*u)+')';ctx.beginPath();ctx.arc(x,y,p.s*(1-.5*u),0,6.283);ctx.fill()}}
  return{T,chaine,vol,garde,cam,fx,wait:(ph,d)=>a(2)&&T.wait[ph]||d,set:(n,v)=>{on[n]=v},get:n=>on[n]};
})();
