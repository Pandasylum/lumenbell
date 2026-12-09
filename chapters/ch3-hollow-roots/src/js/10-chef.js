/* ---------- Boss de la P2 : le chef aux ramures (planche validée c3-boss-p2, v2). De trois quarts, tourné vers le Veilleur (gauche). Origine : le sol sous ses pieds.
   Même pinceau que les égarés (08-boss.js : limb, qp, line, rib) : aplats 3 à 4 tons, liseré de lune côté ciel, touche chaude de la lanterne
   côté Veilleur, sève verte dans les veines. Les lueurs restent petites (yeux, bourgeons). ---------- */
const CH=(()=>{
  const BARK=['#0b0705','#170f09','#251a10','#3a2b19'],MOSS=['#1a2614','#28391f','#3a522c','#52703a'],FACE=['#2e291d','#4d4634','#6a624b','#8a7f61'];
  const RIM=a=>'rgba(214,214,160,'+a+')',SAPc=a=>'rgba(185,207,90,'+a+')',WRM=a=>'rgba(255,190,110,'+a+')';
  const L2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  const rot=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)];
  /* segment ployé entre deux articulations */
  const seg=(a,b,w0,w1,f,rim,bend)=>{const m=L2(a,b,.5),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,k=bend||0;limb(a,[m[0]-dy/l*k,m[1]+dx/l*k],b,w0,w1,f,rim)};
  /* ---------- ramures : deux merrains, andouillers aux jointures, mousse pendue. Repère de la tête. ---------- */
  /* merrain = une courbe lisse (rib) ; andouillers = membres de l'égaré. Coordonnées « debout » : le repère annule l'inclinaison de la tête. */
  const BN={base:[-12,-31],pts:[[-36,-50],[-74,-70],[-104,-98],[-116,-136]],w:[24,5],tines:[[.16,-2.85,46,12],[.42,-1.45,72,11],[.68,-1.6,60,9],[1,-2.2,36,6],[1,-1.25,30,5]]};
  const BF={base:[8,-32],pts:[[34,-52],[72,-72],[100,-100],[110,-138]],w:[22,5],tines:[[.18,-2.55,40,11],[.44,-1.75,70,10],[.7,-1.95,58,8],[1,-1.0,32,5],[1,-2.0,28,4.5]]};
  const smooth=(P,n)=>{const R=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
    for(let k=0;k<n;k++){const u=k/n,u2=u*u,u3=u2*u;R.push([0,1].map(d=>.5*((2*p1[d])+(-p0[d]+p2[d])*u+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*u2+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*u3)))}}R.push(P[P.length-1]);return R};
  function bud(p,t,n,rg){if(rg<=.02){dt(p[0],p[1],1.4,'rgba(185,207,90,.35)');return}const b=.6+.4*beat(t+n*.07);
    X.save();glw(p[0],p[1],7+5*rg,SAPc(.5*rg*b),SAPc(0));X.restore();dt(p[0],p[1],1.6+1.6*rg,'rgba(235,255,160,'+(.5+.5*rg)*b+')')}
  function antler(B,t,ph,rg,brk,front){
    const sw=Math.sin(t*.9+ph)*.03;X.save();X.translate(B.base[0],B.base[1]);X.rotate(.2+sw);X.scale(.9,.9);X.translate(-B.base[0],-B.base[1]);
    const P=smooth([B.base].concat(B.pts),5),N=P.length-1,at=u=>P[Math.round(u*N)];
    const mid=front?BARK[2]:BARK[1];
    B.tines.forEach(([u,ang,len,w],n)=>{if(front&&brk&&n===2)return;const a=at(u),e=[a[0]+Math.cos(ang)*len,a[1]+Math.sin(ang)*len],c=[a[0]+Math.cos(ang+.3)*len*.55,a[1]+Math.sin(ang+.3)*len*.55];
      limb(a,c,e,w,1.2,mid,RIM(front?.55:.32));if(rg>.02)line([bz(a,c,e,.25),bz(a,c,e,.9)],SAPc(rg*.8),1.2);bud(e,t,n+ph,rg)});
    rib(P,B.w[0],B.w[1],mid,RIM(front?.6:.35));
    el(B.base[0],B.base[1]+2,B.w[0]*.78,B.w[0]*.55,mid,-.3);line([[B.base[0]-B.w[0]*.6,B.base[1]-2],[B.base[0]+B.w[0]*.2,B.base[1]-B.w[0]*.5]],RIM(front?.5:.28),1.4);   /* nœud de racine : la ramure sort du capuchon, plus de coupe nue sur le front */
    if(rg>.02)line(P.filter((q,i)=>i%2===0),SAPc(rg*(.6+.4*beat(t))),1.6);
    bud(P[N],t,ph+7,rg);
    [[.3,46],[.55,34],[.7,26],[.88,20]].forEach(([u,len],n)=>{const a=at(u),s=Math.sin(t*1.3+n+ph)*4*(1+rg*2),pts=[];for(let q=0;q<=6;q++){const v=q/6;pts.push([a[0]+s*v*v+Math.sin(v*5+n)*1.5,a[1]+v*len*(1-rg*.35)])}
      line(pts,front?MOSS[1]:MOSS[0],3.2-n*.4);line(pts.slice(0,4),MOSS[2],1.1)});
    X.restore()}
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
  /* ---------- tête : longue, écorce pâle, orbites creuses, mâchoire qui s'ouvre (il fredonne, il rugit) ---------- */
  function head(o,t){const jaw=o.jaw||0,rg=o.rg||0,eyes=o.eyes==null?1:o.eyes;
    antler(BF,t,1.3,rg,0,false);
    el(6,-6,26,30,BARK[0]);qp([[-6,-30],[16,-34],[30,-14],[28,10],[12,22]],BARK[1]);
    line([[26,-18],[30,0],[24,16]],RIM(.5),2);
    for(let i=0;i<7;i++){const x0=-18+i*5,len=34+RN(i+20)*30+jaw*10,s=Math.sin(t*1.2+i)*3*(1+rg*2),pts=[];for(let q=0;q<=6;q++){const v=q/6;pts.push([x0+s*v*v-v*8,26+jaw*10+v*len])}
      line(pts,i%2?MOSS[0]:BARK[1],4-i*.3);if(i%3===0)line(pts.slice(1,5),MOSS[2],1)}
    const jy=jaw*14;
    qp([[-28,-16],[-20,-30],[-4,-34],[12,-26],[16,-6],[10,14],[-4,20],[-18,16],[-30,2]],FACE[1],BARK[0],2);
    qp([[-4,-34],[12,-26],[16,-6],[10,14],[-2,16],[2,-8]],FACE[0]);
    qp([[-28,-16],[-20,-30],[-8,-31],[-16,-12],[-26,4],[-30,2]],FACE[2]);
    line([[-28,-15],[-30,1]],WRM(.35),1.6);
    qp([[-26,4],[-14,12+jy*.4],[4,14],[8,22+jy],[-6,38+jy],[-20,34+jy],[-28,18+jy*.6]],FACE[1],BARK[0],2);
    qp([[4,14],[8,22+jy],[-6,38+jy],[-4,24+jy]],FACE[0]);
    X.fillStyle='#060302';X.beginPath();X.moveTo(-26,6);X.quadraticCurveTo(-14,10+jy*.6,-2,10);X.quadraticCurveTo(-12,16+jy*1.1,-26,12+jy*.7);X.closePath();X.fill();
    for(let i=0;i<4;i++){const x=-23+i*5;qp([[x,7+i*.5],[x+2.2,7+i*.5],[x+1,11+jy*.25]],FACE[3]);qp([[x+1,12+jy*.7],[x+3,12+jy*.7],[x+2,9+jy*.5]],FACE[2])}
    qp([[-30,-14],[-16,-20],[0,-18],[-2,-13],[-16,-13],[-28,-9]],BARK[2]);line([[-30,-14],[-16,-20],[0,-18]],RIM(.35),1.4);
    el(-19,-9,6.5,4.5,'#050302',-.12);el(-4,-9,4.5,3.8,'#050302',-.08);
    line([[-8,-30],[-11,-22],[-9,-15]],'rgba(207,224,176,.45)',1.2);line([[2,-24],[0,-14]],'rgba(207,224,176,.3)',1);line([[-24,16+jy*.6],[-18,28+jy]],'rgba(207,224,176,.35)',1.1);
    const eg=(.6+.4*rg)*eyes;
    if(eg>.02){X.save();glw(-19,-9,14+8*rg,SAPc(.55*eg),SAPc(0));glw(-4,-9,10+6*rg,SAPc(.4*eg),SAPc(0));X.restore();
      X.globalAlpha=Math.min(1,eg);el(-19,-9,3.6,2.2,EYE,-.12);el(-4,-9,2.6,1.9,EYE,-.08);dt(-20,-9.6,.9,'#fbffe0');X.globalAlpha=1}
    antler(BN,t,0,rg,o.brk,true)}
  /* ---------- le corps ---------- */
  function draw(c,o){X=c;HZ=0;const t=o.t,rg=o.rg||0,lean=o.lean,hip=o.hip,B=beat(t),br=Math.sin(t*1.6)*1.6*(1-(o.kneel||0)*.7);
    const toG=p=>{const r=rot(p,-lean);return[hip[0]+r[0],hip[1]+br+r[1]]};
    el(-6,2,120,13,'rgba(0,0,0,.5)');
    /* bras de derrière (griffes de racines) */
    const sF=toG([30,-108]),eF=toG(o.eF),hF=toG(o.hF);
    seg(sF,eF,36,27,BARK[0],null,-6);seg(eF,hF,27,19,BARK[1],RIM(.3),5);
    claws(hF,o.dF||[-.3,1],22,BARK[2],1.25);
    /* manteau de chef : écorce et mousse, il pend dans le dos jusqu'aux mollets */
    X.save();X.translate(hip[0],hip[1]+br);X.rotate(-lean);
    const hem=[];for(let i=0;i<=9;i++){const x=58-i*8.4,sw=Math.sin(t*1.1+i*.8)*3+(o.cape||0)*i*2;hem.push([x+sw,96+(i%2?16+RN(i+40)*14:-2)+Math.abs(sw)])}
    qp([[30,-118],[50,-96],[64,-30],[70,40]].concat(hem).concat([[-14,40],[-4,-60],[6,-118]]),MOSS[0],BARK[0],2);
    qp([[30,-118],[50,-96],[64,-30],[70,40],[58,98],[40,60],[34,-40]],BARK[1]);
    line([[50,-96],[64,-30],[70,40],[60,96]],RIM(.45),2.2);
    for(let i=0;i<5;i++)line([[20+i*9,-60+i*6],[24+i*10,30+i*9]],'rgba(0,0,0,.3)',2);
    X.restore();
    /* jambes : bois noueux, pieds en racines qui mordent le sol */
    const kn=o.kneel||0;
    [[[16,0],o.kF,o.fF,BARK[0],BARK[1]],[[-16,4],o.kN,o.fN,BARK[1],BARK[2]]].forEach(([j,k,f,c0,c1],n)=>{const hj=toG(j);seg(hj,k,42,32,c0,null,n?6:-4);seg(k,f,32,22,c1,n?RIM(.22):null,n?-5:4);
      el(k[0],k[1],18,16,c1);line([[k[0]-6,k[1]-8],[k[0]+2,k[1]-12]],RIM(.25),1.4);
      for(let r=0;r<4;r++){const s=r%2?1:-1,len=(26+r*9)*(1-kn*.5);limb([f[0],f[1]-4],[f[0]+s*(10+r*4),f[1]+1],[f[0]+s*len-(n?10:0),f[1]+3+r*1.5],11-r*1.6,1,n?BARK[2]:BARK[1])}
      if(rg>.02)line([L2(hj,k,.2),k,L2(k,f,.85)],SAPc(rg*(.4+.5*B)),1.6)});
    /* torse */
    X.save();X.translate(hip[0],hip[1]+br);X.rotate(-lean);
    const tun=[];for(let i=0;i<=8;i++)tun.push([-42+i*10.75,44+(i%2?14+RN(i+9)*10:0)]);
    qp([[-34,-108],[-48,-74],[-34,-24],[-40,10]].concat(tun).concat([[38,-16],[48,-72],[32,-114],[6,-124],[-16,-120]]),'#2a2318',BARK[0],2.2);
    qp([[10,-118],[32,-114],[48,-72],[38,-16],[44,30],[40,56],[16,44],[14,-40]],'#1b160f');
    qp([[-34,-108],[-48,-74],[-34,-24],[-42,40],[-30,46],[-22,-20],[-26,-74]],'#3d3424');
    line([[-48,-74],[-34,-24],[-42,40]],WRM(.28),1.6);line([[48,-72],[38,-16],[44,30]],RIM(.5),2);
    for(let i=0;i<4;i++){const y=-96+i*18;line([[-30,y],[-12,y+6+i],[2,y+16+i*2]],'rgba(207,224,176,'+(.42-i*.06)+')',1.8);line([[-12,y+6],[0,y+1]],'rgba(207,224,176,.3)',1.2)}
    if(rg>.02){const v=SAPc(rg*(.5+.5*B));line([[-6,-100],[-2,-60],[-10,-20],[-4,30]],v,2);line([[-2,-60],[18,-40],[20,0]],v,1.4);line([[-10,-20],[-26,4]],v,1.2)}
    /* ceinture de corde, bourse */
    line([[-40,6],[44,0]],'#120c07',6);line([[-40,4],[44,-2]],'#4a3b24',1.4);
    qp([[-30,8],[-16,8],[-14,26],[-28,28]],'#3a2b19','#120c07',1.4);line([[-29,10],[-28,26]],WRM(.25),1);   /* bourse de cuir */
    /* collet du manteau : plaques d'écorce, mousse */
    qp([[-36,-112],[-20,-130],[8,-134],[36,-122],[56,-98],[40,-86],[14,-104],[-14,-100],[-34,-94]],BARK[2],BARK[0],2);
    qp([[8,-134],[36,-122],[56,-98],[40,-86],[20,-110]],BARK[1]);
    line([[-20,-130],[8,-134],[36,-122],[56,-98]],RIM(.6),2.2);
    for(let i=0;i<6;i++){const x=-28+i*13,len=12+RN(i+3)*16;line([[x,-104+i*1.5],[x-2+Math.sin(t*1.4+i)*2,-104+len]],MOSS[2-(i%2)],3)}
    /* cou et tête */
    limb([-6,-118],[-18,-134],[-30,-146],30,22,BARK[1]);
    X.save();X.translate(-34,-156);X.rotate(-.22-(o.hd||0)+Math.sin(t*.8)*.02-B*.015);X.scale(1.12,1.12);head(o,t);X.restore();
    X.restore();
    /* bras de devant : il tient le fouet de racine */
    const sN=toG([-30,-104]),eN=toG(o.eN),hN=toG(o.hN);
    seg(sN,eN,38,28,BARK[2],WRM(.18),6);seg(eN,hN,28,20,BARK[2],WRM(.22),-5);
    el(sN[0]+2,sN[1]-4,25,20,BARK[2],-.3);line([[sN[0]-20,sN[1]-6],[sN[0]-6,sN[1]-20],[sN[0]+14,sN[1]-22]],RIM(.5),1.8);line([[sN[0]-12,sN[1]+8],[sN[0]+10,sN[1]+14]],'rgba(0,0,0,.3)',2);for(let i=0;i<3;i++)line([[sN[0]-14+i*10,sN[1]+8],[sN[0]-16+i*10+Math.sin(t*1.4+i)*2,sN[1]+22+i*3]],MOSS[2-(i%2)],3);   /* épaulière d'écorce : le bras s'attache au collet */
    line([L2(sN,eN,.2),L2(eN,hN,.85)],'rgba(207,224,176,.25)',1.3);
    if(rg>.02)line([sN,eN,hN],SAPc(rg*(.4+.5*B)),1.5);
    const St=o.staff;let top=null;
    if(St){const d=[Math.cos(St.a),Math.sin(St.a)],hp=St.free||hN,dn=St.dn==null?150:St.dn;top=[hp[0]+d[0]*St.up,hp[1]+d[1]*St.up];
      staff([hp[0]-d[0]*dn,hp[1]-d[1]*dn],top,t,rg,St.swing||0);
      const Lk=o.lash;if(Lk&&Lk.k>.02){const tip=L2([top[0]-30,top[1]+70],Lk.tgt,Lk.k);lash(top,{tip,mid:[(top[0]+tip[0])/2,Math.min(top[1],tip[1])-70*(1-Lk.k)-10],amp:4+10*(1-Lk.k),ph:Lk.ph||0},t,rg)}}
    if(St&&!St.free){el(hN[0],hN[1],13,12,BARK[3]);line([[hN[0]-9,hN[1]-4],[hN[0]-2,hN[1]-10]],WRM(.3),1.4)}
    else claws(hN,o.dN||[-.4,1],20,BARK[3],1.1);
    return{hN,hF,top}}
  /* fouet de racine qui jaillit de la tête du bâton : quadratique + onde qui court ; W.tip, W.mid, W.amp, W.ph */
  function lash(h,W,t,rg){const N=30,P=[];for(let i=0;i<=N;i++){const u=i/N,p=bz(h,W.mid,W.tip,u),n=nr(h,W.mid,W.tip,u),a=(W.amp||0)*Math.sin(u*9-(W.ph||0))*u*(1-u*.4);P.push([p[0]+n[0]*a,p[1]+n[1]*a])}
    rib(P,12,3,BARK[1],RIM(.45));
    for(let i=3;i<N-1;i+=3){const a=P[i],b=P[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,s=i%6?1:-1,w=7*(1-i/N)+2;qp([[a[0],a[1]],[a[0]-dy/l*s*w+dx/l*w*.6,a[1]+dx/l*s*w+dy/l*w*.6],[a[0]+dx/l*4,a[1]+dy/l*4]],BARK[3])}
    if(rg>.02)line(P.slice(2,-2),SAPc(rg*.7),1.3);
    const a=P[N-1],b=P[N],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;qp([[b[0]+dx/l*14,b[1]+dy/l*14],[b[0]-dy/l*5,b[1]+dx/l*5],[b[0]+dy/l*5,b[1]-dx/l*5]],BARK[3],BARK[0],1);
    return P}
  return{draw,brokenTine,staffDown,toG:(o,p)=>{const r=rot(p,-o.lean);return[o.hip[0]+r[0],o.hip[1]+r[1]]}};
})();
