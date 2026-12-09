/* ---------- tenir raté : l'élément du sort s'abat sur le Veilleur pendant que le dôme casse (LB.domeCrush, 40-draw.js, heroFeedback) ----------
   Seulement sur un tenir raté (hurt, 30-p1.js : S.crush.kind tiré du sort). Phase III : un geste par sort, rendu C1 (masses mates, liseré clair, aucun halo).
   Phases I et II : le villageois saisit déjà le Veilleur (drawWalker), la Boule s'écrase (42-draw2.js). e = secondes depuis la casse. */
const CRUSH_KIND={semis:'cage',ronde:'ronde',ves:'spores',luc:'spores',ports:'cloche',bois:'bois',chg:'charge',brame:'rafale',rage1s:'cloche',rage2s:'cloche',ults:'cloche',rage1c:'bois',rage2c:'bois',ultc:'bois'};
const CRUSH_END=1.0;
/* tige de ronce épineuse : même dessin que les ronces qui ceinturent la masse (binds) ; r = tirage pour la longueur des piques */
function vineStem(Q,r){if(Q.length<2)return;rib(Q.map(q=>[q[0]-2,q[1]+5]),15,8,'rgba(0,0,0,.35)',null);rib(Q,14,7,'#241a10','rgba(214,214,160,.35)');line(Q,"rgba(185,207,90,.55)",1.6);
  for(let i=2;i<Q.length-1;i+=3){const p=Q[i],q=Q[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),s2=i%2?1:-1,nx=-Math.sin(an)*s2,ny=Math.cos(an)*s2,L=11+r()*4;
    qp([[p[0]-Math.cos(an)*3+nx*3,p[1]-Math.sin(an)*3+ny*3],[p[0]+nx*L+Math.cos(an)*4,p[1]+ny*L+Math.sin(an)*4],[p[0]+Math.cos(an)*3+nx*3,p[1]+Math.sin(an)*3+ny*3]],'#3a2b19')}}
function crushSort(e,C){if(!C.kind||e<0||e>CRUSH_END)return;const cx=HXF,gy=HYF+2,top=HYF-DOMER,r=rndS((C.t0*10|0)+11),al=1-clp((e-.8)/.2,0,1);
  X.save();X.globalAlpha=al;
  if(C.kind==='cage'){   /* Semis : la ronce à tenir referme ses tiges en cage sur le dôme et le serre */
    const g=ez(clp(e/.45,0,1)),k=ez(clp((e-.4)/.35,0,1));
    for(let i=0;i<6;i++){const bx=cx+(i-2.5)*52,ap=[cx+(i-2.5)*16,top-6+30*k],Q=[];for(let j=0;j<=16;j++){const v=j/16*g;Q.push(bz2([bx,gy],[bx*1.0+(i-2.5)*34,top-70],ap,v))}vineStem(Q,r)}}
  else if(C.kind==='ronde'){   /* Ronde : les égarés se rabattent en cercle, les mains posées sur le dôme, et pèsent */
    const g=ez(clp(e/.35,0,1)),pr=ez(clp((e-.3)/.35,0,1));
    for(let i=0;i<6;i++){const a=Math.PI+.28+i*(Math.PI-.56)/5,rr=DOMER-8+14*(1-pr),h=[cx+Math.cos(a)*rr*(.15+.85*g)+Math.cos(a)*(1-g)*170,HYF+Math.sin(a)*rr*(.15+.85*g)+Math.sin(a)*(1-g)*140],sh=[cx+Math.cos(a)*(DOMER+190),HYF+Math.sin(a)*(DOMER+150)*.9],Q=[];
      for(let j=0;j<=10;j++)Q.push(bz2(sh,[lerp(sh[0],h[0],.5),lerp(sh[1],h[1],.5)-26],h,j/10));
      rib(Q.map(q=>[q[0]-2,q[1]+4]),24,12,'rgba(0,0,0,.35)',null);rib(Q,22,11,'#2a2438','rgba(214,214,160,.3)');rib(Q.slice(6),13,10,SKIN[i%3],null);claws(h,[-Math.cos(a),-Math.sin(a)],22,SKIN[i%3],1.1)}}
  else if(C.kind==='spores'){   /* Veillées : le champignon éclate au contact, spores brunes et éclats de pied sur le dôme */
    for(let i=0;i<4;i++)puff(cx-60+i*40,top+14+(i%2)*18,clp((e-i*.05)/.9,0,1),1.6);
    for(let i=0;i<7;i++){const q=clp((e-.03*i)/.55,0,1),x=cx-110+i*37+Math.sin(i*5)*14,y=lerp(top-130,top+8+(i%3)*10,q*q)+(q>=1?(e-.55-.03*i)*60:0),w=15+(i%3)*5;
      X.save();X.translate(x,y);X.rotate(Math.sin(i*3)*.6+q*3);qp([[-w,0],[-w*.6,-w*.7],[0,-w*.95],[w*.6,-w*.7],[w,0]],i%2?VE[1]:BK[2],INK,1.6);qp([[-w*.3,0],[-w*.2,w*.9],[w*.2,w*.9],[w*.3,0]],'#cbbf9a');line([[-w*.7,-w*.35],[w*.5,-w*.55]],'rgba(185,207,90,.6)',1.2);X.restore()}
    eclats(X,cx,top+10,e,30,['#6a5434','#86ad3c',BK[2],VE[2]],260,(C.t0*10|0)+3,gy+2)}
  else if(C.kind==='cloche'){   /* Porteurs : la cloche portée tombe et écrase le dôme */
    const f=clp(e/.3,0,1),y=e<.3?lerp(top-300,top+4,f*f):top+4-Math.sin(clp((e-.3)/.25,0,1)*Math.PI)*10,sw=e<.3?0:Math.sin((e-.3)*22)*.12*(1-clp((e-.3)/.6,0,1));
    X.save();X.translate(cx+8,y);X.rotate(sw);qp([[-34,0],[-28,-30],[-14,-58],[14,-58],[28,-30],[34,0]],'#6d5226',INK,2);qp([[-28,-30],[-14,-58],[-6,-58],[-16,-30]],'#c9a050');el(0,0,34,7,'#3a2b19');line([[-30,-6],[30,-6]],'rgba(255,224,150,.4)',1.6);qp([[-3,-58],[0,-72],[3,-58]],'#3a2b19');X.restore();
    if(e>.3)eclats(X,cx+8,top+6,e-.3,14,['#c9a050','#6d5226','#3a2b19'],200,(C.t0*10|0)+7,gy+2)}
  else if(C.kind==='bois'){   /* Bois : la ramure (deux andouillers) s'abat de haut sur le dôme */
    const f=clp(e/.3,0,1),dy=e<.3?lerp(-360,0,f*f):-Math.sin(clp((e-.3)/.25,0,1)*Math.PI)*10;
    for(const sd of [-1,1]){const P0=[cx+sd*120,top-250+dy],P1=[cx+sd*10,top+4+dy*.2],M=[lerp(P0[0],P1[0],.5)+sd*30,lerp(P0[1],P1[1],.5)],pts=[];for(let j=0;j<=10;j++)pts.push(bz2(P0,M,P1,j/10));
      for(const [w,col] of [[30,INK],[22,BK[1]],[8,BK[2]],[2,'rgba(185,207,90,.7)']])strk(X,pts,[[w,col]]);
      for(let t=0;t<5;t++){const q=.2+t*.17,b=pts[Math.round(q*10)],tp=[b[0]-sd*(34+t*4),b[1]+40+t*6];for(const [w,col] of [[17,INK],[11,BK[1]],[2,'rgba(185,207,90,.7)']])strk(X,[b,[(b[0]+tp[0])/2-sd*8,(b[1]+tp[1])/2-10],tp],[[w,col]])}}
    if(e>.3)eclats(X,cx,top+8,e-.3,22,[BK[2],BK[3],VE[1]],240,(C.t0*10|0)+9,gy+2)}
  else if(C.kind==='charge'){   /* Charge : le cerf fonce, tête basse, et percute le dôme de plein front */
    const f=ez(clp(e/.3,0,1)),bk=ez(clp((e-.55)/.4,0,1)),x=lerp(cx+560,cx+DOMER+2,f)+bk*170;
    X.save();X.translate(x,HYF-84);X.scale(1.3,1.3);
    qp([[160,-46],[120,-52],[70,-52],[36,-46],[8,-30],[-14,-8],[-30,14],[-52,36],[-62,50],[-54,60],[-34,60],[-8,52],[18,56],[50,62],[100,70],[160,76]],BK[1],INK,2.4);   /* encolure et tête basse, museau */
    qp([[30,-44],[6,-28],[-14,-6],[-32,16],[-52,38],[-48,48],[-26,44],[-4,32],[22,14],[44,-14],[56,-38]],BK[2],INK,1.8);   /* ton clair du côté lumière */
    qp([[40,-48],[58,-86],[72,-52]],BK[1],INK,1.6);   /* oreille */
    line([[56,-50],[100,-52],[150,-50]],'rgba(214,214,160,.32)',1.8);line([[-12,-8],[-34,16],[-54,40]],'rgba(214,214,160,.3)',1.6);
    for(let k=0;k<7;k++){const mx=60+k*14;qp([[mx,-50],[mx+10,-30-(k%2)*8],[mx+20,-48]],BK[0]);}   /* crinière */
    el(-6,-4,4.2,3,'#b9cf5a');el(-6,-4,1.5,1.5,'#f4ffc4');
    for(const [w,col] of [[12,INK],[7,BK[2]],[2,'rgba(185,207,90,.7)']]){strk(X,[[30,-44],[48,-96],[96,-118],[140,-110]],[[w,col]]);strk(X,[[48,-96],[34,-140]],[[w*.8,col]]);strk(X,[[78,-110],[86,-150]],[[w*.8,col]]);strk(X,[[96,-118],[110,-160]],[[w*.8,col]])}
    X.restore();
    if(e<.7)for(let i=0;i<6;i++)puff(cx+DOMER+i*34,gy-4,clp(e/.7,0,1)*(1-i*.08),1.4)}
  else if(C.kind==='rafale'){   /* Brame : la grande rafale de feuilles et d'écorce s'abat d'un coup sur le dôme */
    const f=ez(clp(e/.45,0,1));
    for(let i=0;i<46;i++){const a=r()*Math.PI*.9+Math.PI*.05,v=r(),sx=cx+300+r()*260,sy=HYF-220+r()*200,tx=cx+Math.cos(Math.PI+a*.8)*DOMER*.95,ty=HYF-Math.sin(a*.9)*DOMER*.95,q=clp(f*(.7+v*.6),0,1),
        p=[lerp(sx,tx,q),lerp(sy,ty,q)+Math.max(0,e-.45)*80*v],an=Math.atan2(ty-sy,tx-sx);
      strk(X,[[p[0]+Math.cos(an)*-26*(1-q),p[1]+Math.sin(an)*-26*(1-q)],p],[[1.6,'rgba(185,207,90,'+.5*(1-q)+')']]);
      qp([[p[0]-6,p[1]],[p[0],p[1]-4],[p[0]+7,p[1]],[p[0],p[1]+3]],i%3?VE[1]:i%3===1?BK[2]:VE[2])}}
  X.restore()}
