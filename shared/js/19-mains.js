/* ---------- LB.mains : les mains du Veilleur (validées par Kevin le 27 décembre 2026, docs/decisions/2026-12-27-mains-veilleur.md) ----------
   Un squelette de main dans l'espace : x vers les doigts, y vers le pouce, z vers le dos. r, le tour de l'avant-bras, dit la face que l'on voit (0 le dos, ±PI la paume, ±PI/2 une tranche) ;
   la place du pouce s'en déduit, jamais réglée à la main. s : 1 la gauche, -1 la droite, pour une figure qui regarde à droite. d : le pli du pouce puis des quatre doigts (0 tendu, 1,5 fermé).
     prise(c, h, a, u, o)  la main refermée sur une hampe : h le point tenu, a l'angle de la hampe (du talon à la lanterne), u la direction de l'avant-bras ;
                           o.loin la main du fond ; o.part 1 la paume, derrière la hampe, 2 les doigts et le pouce, devant elle (rien : tout) ; o.mir il regarde à gauche ; o.kx largeur (demi-tour)
     libre(c, H, u, f, o)  la main au bout de l'avant-bras ; f : 0 ouverte, 1 fermée ; o.sol 0 à 1 : elle se pose à plat au sol, le dos en haut (défaite)
     porte(c, H, u, o)     la main ouverte sous une coupelle, la paume en haut : H le dessous de la coupelle ; o.part 1 la main, à peindre avant la coupelle, 2 le pouce, posé sur le bord, après elle
     ton(nom, {bord, ombre, peau, jour, plat})  la peau d'un autre personnage, choisie ensuite par o.ton (rien : celle du Veilleur) ; plat : sans trait, l'ombre seule sépare les doigts
     os3, tourne, coque    le squelette seul
   Chaque main est calculée une fois, puis gardée en tracés : une image ne fait que les repeindre. */
LB.mains=(()=>{
  const TONS={'':{bord:'#6f4438',ombre:'#a87a5c',peau:'#d9b08a',jour:'#f0cda4'}},K=.55,PI=Math.PI,cl=x=>x<0?0:x>1?1:x;
  const YD=[7.2,2.5,-2.6,-7.4],LD=[1,1.13,1.06,.86];
  /* quatre doigts à trois phalanges, et le pouce : ouvert, il s'écarte ; plié, il passe devant la paume */
  const os3=(d,ec)=>{const L=[];for(let i=0;i<4;i++){const q=d[i+1],l=9.4*LD[i],e=(1.5-i)*ec*(1-Math.min(1,Math.abs(q)*.7));let p=[16.2-.5*Math.abs(i-1.2),YD[i],.4];const P=[p];
      for(const [b,n] of[[.62,1],[1.45,.68],[2.05,.46]]){const a=q*b;p=[p[0]+l*n*Math.cos(a)*Math.cos(e),p[1]+l*n*Math.sin(e)*Math.abs(Math.cos(a)),p[2]-l*n*Math.sin(a)];P.push(p)}L.push(P)}
    const q=Math.max(-1,Math.min(1.3,d[0])),A=[3.8,7,-1.4],di=(u,l,P)=>{const n=Math.hypot(...u);return P.map((x,k)=>x+u[k]/n*l)},B=di([.66,.74-.36*q,-.22-.4*q],9.4,A);return{L,pouce:[A,B,di([.88-.1*q,.4-.6*q,-.12-.46*q],8.2,B)]}};
  const tourne=r=>{const C=Math.cos(r),S=Math.sin(r);return p=>[p[0],p[1]*C-p[2]*S,p[1]*S+p[2]*C]};
  /* enveloppe convexe : la paume vue sous n'importe quel angle */
  const coque=P=>{const L=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),x=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),m=Q=>{const R=[];for(const p of Q){while(R.length>1&&x(R[R.length-2],R[R.length-1],p)<=0)R.pop();R.push(p)}R.pop();return R};return m(L).concat(m(L.slice().reverse()))};
  /* une main -> sa suite de coups de pinceau : [tracé, couleur, largeur du trait (0 : aplat), opacité, dans la paume] */
  function peint(o,TON){const R=tourne(o.r),s=o.s,D=Math.cos(o.r),{L,pouce}=os3(o.d,o.ec),I=[],V=[],moy=P=>P.slice(1).reduce((q,p)=>q+p[2],0)/(P.length-1),pl=P=>P.map(R).map(p=>[p[0],p[1]*s,p[2]]);
    const T=f=>{const p=new Path2D();f(p);return p},doigt=(Q,w,z)=>{const l=(dx,dy)=>T(p=>Q.forEach((q,i)=>i?p.lineTo(q[0]+dx,q[1]+dy):p.moveTo(q[0]+dx,q[1]+dy))),a=l(0,0);V.push(TON.plat?[l(.4,1.3),TON.ombre,w*2-.2,1,0]:[a,TON.bord,w*2+1.5,1,0],[a,z<-13?TON.ombre:TON.peau,w*2-.2,1,0]);if(z>=-13)V.push([l(-.2,-w*.42),TON.jour,w*.75,1,0])};
    for(const P of L){const Q=pl(P),z=moy(Q);I.push({z,d:1,f:()=>doigt(Q,2.6,z)})}
    {const Q=pl(o.pouce||pouce),z=o.pz==null?moy(Q):o.pz;I.push({z,d:1,p:1,f:()=>doigt(Q,2.9,z)})}
    let paume=null;
    I.push({z:.9,d:0,f(){const h=coque([[-3,5.4],[6,8.4],[15,9.6],[18.4,6.4],[19,-1],[16.6,-8.6],[11,-9.6],[4,-7.8],[-3,-5.4]].flatMap(([x,y])=>[R([x,y,3]),R([x,y*.92,-3.2])])).map(p=>[p[0],p[1]*s]),n=h.length;
      paume=T(p=>{h.forEach((A,i)=>{const B=h[(i+1)%n],Z=h[(i+n-1)%n];if(!i)p.moveTo((Z[0]+A[0])/2,(Z[1]+A[1])/2);p.quadraticCurveTo(A[0],A[1],(A[0]+B[0])/2,(A[1]+B[1])/2)});p.closePath()});
      const om=new Path2D();om.addPath(paume,new DOMMatrix().translate(1.4,.5));V.push(TON.plat?[om,TON.ombre,0,1,0]:[paume,TON.bord,1.5,1,0],[paume,TON.peau,0,1,0],
        /* deux aplats : le dessous à l'ombre, le dessus à la lanterne */
        [new Path2D('M-6 13L22 13L20 4.6Q9 7.4 -6 2.6Z'),TON.ombre,0,1,1],[new Path2D('M-4 -13L21 -13L17.5 -5.6Q8 -7.4 -4 -3.4Z'),TON.jour,0,1,1]);
      if(D<-.3)V.push([new Path2D('M2 1Q9 1.4 12 -6'),TON.ombre,1.2,1,1]);
      /* les jointures, sur le dos seulement : un léger relief, rien de clair ; un seul tracé pour les quatre */
      if(D>.3)V.push([T(p=>{for(const P of L){const q=R([P[0][0]-1,P[0][1],3]),x=q[0]-1,y=q[1]*s;p.moveTo(x+2.1*Math.cos(-.7),y+2.1*Math.sin(-.7));p.arc(x,y,2.1,-.7,.9)}}),TON.ombre,.9,.55,0])}});
    I.sort((a,b)=>a.z-b.z).forEach(x=>{if(!o.part||(o.part===2)===(o.pouceSeul?!!x.p:x.d===1&&x.z>.9))x.f()});return{V,paume}}
  const GARDE=new Map(),garde=(k,f,t)=>{t=t||'';const q=t+k;let v=GARDE.get(q);if(!v)GARDE.set(q,v=peint(f(),TONS[t]));return v};
  function pose(c,M){c.lineCap='round';c.lineJoin='round';let clip=false;const A=c.globalAlpha;
    for(const [p,col,w,al,dans] of M.V){if(!!dans!==clip){clip=!!dans;if(clip){c.save();c.clip(M.paume)}else c.restore()}if(al!==1)c.globalAlpha=A*al;if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=col;c.fill(p)}if(al!==1)c.globalAlpha=A}
    if(clip)c.restore()}
  const PLI=[.6,1.42,1.5,1.56,1.62],
    /* le pouce se referme autour de la hampe : la base se voit, le bout se pose sur l'index */
    POING={s:1,r:PI-.2,d:PLI,ec:.05,pouce:[[4,6,-2],[11,9.6,-7],[16.6,11.2,-9]]},   /* sans bras donné (u) : le poing seul, celui du Chef du C3 */
    FOND={s:1,r:PI+.1,d:PLI,ec:.05,pouce:[[4,6,-2],[11,9.4,-7],[18.6,9.6,-9]]},DEVANT={s:-1,r:.18,d:PLI,ec:.05,pz:-1,pouce:[[5,5,-1],[11.6,9.6,-1],[17.6,9.4,-3],[21,6,-6]]};
  function prise(c,h,a,u,o){const O=o||0,loin=!!O.loin,part=O.part||0,m=O.mir?-1:1;if(m<0){a=PI-a;u=u&&[-u[0],u[1]]}
    const p=a+PI/2,f=u?Math.atan2(u[1],u[0]):p;let d=Math.atan2(Math.sin(f-p),Math.cos(f-p));d=Math.max(-.6,Math.min(.6,d*(loin?.1:.6)));   /* la main du fond reste d'équerre sur la hampe : c'est le poignet qui plie */
    c.save();c.translate(h[0],h[1]);if(m<0)c.scale(-1,1);if(O.kx)c.scale(O.kx,1);c.rotate(p+d);c.translate(-16.5*K*.86,0);c.scale(K*.86,K);pose(c,garde('p'+loin+part+(u?'':'s'),()=>Object.assign({part},loin?u?FOND:POING:DEVANT),O.ton));c.restore()}
  const CRAN=40;   /* pli des doigts : un dessin par quarantième, le pas est plus fin qu'un pixel */
  function libre(c,H,u,f,o){const O=o||0,loin=!!O.loin,m=O.mir?-1:1,ux=u[0]*m,sol=O.sol||0;c.save();c.translate(H[0]-u[0]*5,H[1]-u[1]*5);if(m<0)c.scale(-1,1);
    /* avant-bras vers le bas : la main détendue pend de son poids ; bras ballant, poing souple */
    const g=Math.atan2(u[1],ux),pe=cl((u[1]-.2)/.5)*(1-sol);let a=g+(PI/2-g)*.7*pe*cl(1.6-f);if(sol)a*=1-sol;c.rotate(a);f=Math.max(f,(loin?.85:.7)*pe);
    const n=Math.round(cl(f)*CRAN),F=n/CRAN,z=Math.round(sol*12),Z=z/12,q=i=>.12+.09*i+F*(1.5+.08*i);
    c.scale(K,K);pose(c,garde('l'+loin+n+'/'+z,()=>({s:loin?1:-1,r:loin?3.48-2.3*Z:.3,d:[loin?(.55+.6*F)*(1-Z):.05+1.1*F,q(0),q(1),q(2),q(3)],ec:.12}),O.ton));c.restore()}
  const PORTE={s:-1,r:PI/2-.42,d:[0,.1,.13,.17,.24],ec:.02,pouceSeul:1,pouce:[[9.6,6,2],[12,9,-5.6],[19.6,8.6,-9.8]]};
  function porte(c,H,u,o){const O=o||{},m=O.mir?-1:1,part=O.part||0;c.save();c.translate(H[0],H[1]);if(m<0)c.scale(-1,1);c.rotate(Math.atan2(u[1],u[0]*m));c.scale(K,K);c.translate(-15.5,6);pose(c,garde('c'+part,()=>Object.assign({part},PORTE),O.ton));c.restore()}
  return{ton:(n,t)=>{TONS[n]=t},os3,tourne,coque,prise,libre,porte}})();
