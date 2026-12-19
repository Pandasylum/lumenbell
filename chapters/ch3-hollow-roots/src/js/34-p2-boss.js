/* ---------- Boss de la P2 : le chef aux ramures (planche validée c3-boss-p2, v2). De trois quarts, tourné vers le Veilleur (gauche). Origine : le sol sous ses pieds.
   Même pinceau que les égarés (24-p1-boss.js : limb, qp, line, rib) : aplats 3 à 4 tons, liseré de lune côté ciel, touche chaude de la lanterne
   côté Veilleur, sève verte dans les veines. Les lueurs restent petites (yeux, bourgeons). ---------- */
const CH=(()=>{
  const BARK=['#0b0705','#170f09','#251a10','#3a2b19'],MOSS=['#1a2614','#28391f','#3a522c','#52703a'];
  const RIM=a=>'rgba(214,214,160,'+a+')',SAPc=a=>'rgba(185,207,90,'+a+')',WRM=a=>'rgba(255,190,110,'+a+')';
  const rot=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)];
  /* ---------- ramures : deux merrains, andouillers aux jointures, mousse pendue. Repère de la tête. ---------- */
  /* merrain = une courbe lisse (rib) ; andouillers = membres de l'égaré. Coordonnées « debout » : le repère annule l'inclinaison de la tête. */
  const BN={base:[-10,-22],pts:[[-36,-50],[-74,-70],[-104,-98],[-116,-136]],w:[24,5],tines:[[.16,-2.85,46,12],[.42,-1.45,72,11],[.68,-1.6,60,9],[1,-2.2,36,6],[1,-1.25,30,5]]};
  const BF={base:[8,-24],pts:[[34,-52],[72,-72],[100,-100],[110,-138]],w:[22,5],tines:[[.18,-2.55,40,11],[.44,-1.75,70,10],[.7,-1.95,58,8],[1,-1.0,32,5],[1,-2.0,28,4.5]]};
  const smooth=(P,n)=>{const R=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
    for(let k=0;k<n;k++){const u=k/n,u2=u*u,u3=u2*u;R.push([0,1].map(d=>.5*((2*p1[d])+(-p0[d]+p2[d])*u+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*u2+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*u3)))}}R.push(P[P.length-1]);return R};
  function bud(p,t,n,rg){if(rg<=.02){dt(p[0],p[1],1.4,'rgba(185,207,90,.35)');return}const b=.6+.4*beat(t+n*.07);
    X.save();glw(p[0],p[1],7+5*rg,SAPc(.5*rg*b),SAPc(0));X.restore();dt(p[0],p[1],1.6+1.6*rg,'rgba(235,255,160,'+(.5+.5*rg)*b+')')}
  /* bâton de chef : bois noueux plus haut que lui, tête en nœud de racines, deux andouillers, la cloche du village fêlée pendue à une corde */
  function staff(b,tp,t,rg,sw){const dx=tp[0]-b[0],dy=tp[1]-b[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,P=[];
    for(let i=0;i<=12;i++){const u=i/12,k=Math.sin(u*Math.PI*2)*3;P.push([b[0]+dx*u+nx*k,b[1]+dy*u+ny*k])}
    rib(P,12,15,BARK[2],RIM(.5));line(P.slice(1,11).map(p=>[p[0]-nx*2,p[1]-ny*2]),WRM(.18),1.2);
    [.3,.55,.78].forEach(u=>{const p=[b[0]+dx*u,b[1]+dy*u];el(p[0],p[1],8,6,BARK[1],Math.atan2(dy,dx))});
    if(rg>.02)line(P.filter((q,i)=>i%2===0),SAPc(rg*.7),1.4);
    const ux=dx/l,uy=dy/l,H=(u,v)=>[tp[0]+ux*u+nx*v,tp[1]+uy*u+ny*v];
    /* nœud de racines */
    for(let i=0;i<5;i++){const a=H(-6,0),e=H(10+RN(i+50)*14,(i-2)*13),c2=H(26,(i-2)*4);limb(a,c2,e,9-i*.6,2,i%2?BARK[1]:BARK[2],RIM(.4))}
    el(tp[0],tp[1],13,11,BARK[1]);line([H(-10,-10),H(6,-12)],RIM(.5),1.6);
    limb(H(4,-4),H(30,-14),H(46,-34),7,1.2,BARK[2],RIM(.45));limb(H(4,4),H(34,10),H(52,26),6,1.2,BARK[2],RIM(.4));
    bud(H(46,-34),t,3,rg);bud(H(52,26),t,4,rg);
    /* cloche du village, fêlée, muette : elle se balance sous la tête */
    const g=Math.atan2(1,0)-Math.atan2(uy,ux),k0=H(-4,-14),sa=Math.sin(t*1.7)*.15+(sw||0);X.save();X.translate(k0[0],k0[1]);X.rotate(sa);
    line([[0,0],[0,16]],'#2a2016',2);X.translate(0,16);qp([[-11,28],[-8,12],[0,8],[8,12],[11,28],[14,32],[-14,32]],'#5e5536','#1a140a',1.5);
    qp([[0,8],[8,12],[11,28],[14,32],[3,32]],'#3d3622');line([[-8,13],[-11,28]],RIM(.45),1.3);line([[2,13],[4,22],[1,31]],'#1a140a',1.2);X.restore();
    for(let i=0;i<3;i++){const a=H(-14+i*3,8+i*5),s2=Math.sin(t*1.3+i)*3,pts=[];for(let q=0;q<=5;q++){const v=q/5;pts.push([a[0]+s2*v*v,a[1]+v*(26+i*8)])}line(pts,MOSS[1+i%2],2.6)}}
  /* bâton lâché, posé au sol (chute) */
  function staffDown(c,b,tp,t){X=c;staff(b,tp,t,0,0)}
  /* andouiller cassé (chute) : dessiné seul, posé au sol */
  function brokenTine(c,x,y,a,s){X=c;X.save();X.translate(x,y);X.rotate(a);X.scale(s,s);limb([0,0],[22,-12],[62,-6],8,1.2,BARK[2],RIM(.4));limb([30,-9],[40,-20],[46,-34],4,1,BARK[2]);
    line([[8,-2],[14,10],[16,22]],MOSS[1],2.4);X.restore()}
  /* ---------- le corps, la tête et les ramures : dessin de la finition (25-boss-fin.js) ; le bâton et le fouet restent ici ---------- */
  function draw(c,o){return FIN.chef(c,o,{staff,lash,smooth,BN,BF})}
  /* fouet de racine qui jaillit de la tête du bâton : quadratique + onde qui court ; W.tip, W.mid, W.amp, W.ph */
  function lash(h,W,t,rg){const N=30,P=[];for(let i=0;i<=N;i++){const u=i/N,p=bz(h,W.mid,W.tip,u),n=nr(h,W.mid,W.tip,u),a=(W.amp||0)*Math.sin(u*9-(W.ph||0))*u*(1-u*.4);P.push([p[0]+n[0]*a,p[1]+n[1]*a])}
    rib(P,12,3,BARK[1],RIM(.45));
    for(let i=3;i<N-1;i+=3){const a=P[i],b=P[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,s=i%6?1:-1,w=7*(1-i/N)+2;qp([[a[0],a[1]],[a[0]-dy/l*s*w+dx/l*w*.6,a[1]+dx/l*s*w+dy/l*w*.6],[a[0]+dx/l*4,a[1]+dy/l*4]],BARK[3])}
    if(rg>.02)line(P.slice(2,-2),SAPc(rg*.7),1.3);
    const a=P[N-1],b=P[N],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;qp([[b[0]+dx/l*14,b[1]+dy/l*14],[b[0]-dy/l*5,b[1]+dx/l*5],[b[0]+dy/l*5,b[1]-dx/l*5]],BARK[3],BARK[0],1);
    return P}
  return{draw,brokenTine,staffDown,toG:(o,p)=>{const r=rot(p,-o.lean);return[o.hip[0]+r[0],o.hip[1]+r[1]]}};
})();
