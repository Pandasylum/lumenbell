/* Fonderie (phase II) : le fond fixe, cuit dans le calque FD.back par fdBuild (38-p2-render.js). Planche validée le 19 décembre : docs/planches/c1-fonderie-fond.html.
   Méthode des décors du C1 (docs/decisions/2026-12-18-decors-c1-vivants.md) : un point de fuite (celui du rebord), chaque masse a trois faces
   (face, flanc tourné vers le point de fuite, dessous ou dessus selon la hauteur de l'œil), pierre en assises à pierres une à une,
   plans séparés par la brume de chaleur (lointain pâle, proche sombre), une seule lumière chaude : la lave et la gueule du four.
   Repère : « monde » de la maquette (1230 x 692, lave à y = 600), celui de fdCalque. Réglages : DK.T.p2.fond.
   Ce qui bouge (roue, chaînes, wagonnet, gouttes, creuset, braises) se pose par-dessus, aux mêmes endroits qu'avant. */
const FDN=(()=>{const {TAU,rnd,P,B,lg,rect,poly}=DK,T=DK.T.p2.fond,VP=T.vp,LV=T.lave;
  const rec=(x,y,d)=>[x+(VP[0]-x)*d,y+(VP[1]-y)*d];
  const ogive=(x,w,y,fl,bas)=>P('M'+x+' '+bas+'V'+y+'Q'+x+' '+(y-fl*.72)+' '+(x+w/2)+' '+(y-fl)+'Q'+(x+w)+' '+(y-fl*.72)+' '+(x+w)+' '+y+'V'+bas+'Z');
  /* ailes (LB.ailes, paysage sur téléphone) : marge en unités de ce repère ; 0 ailleurs, dessin inchangé */
  const AX=()=>Math.ceil(LB.ailes.X/FD.ZW);
  const qb=(a,b,d,u)=>{const v=1-u;return[v*v*a[0]+2*v*u*b[0]+u*u*d[0],v*v*a[1]+2*v*u*b[1]+u*u*d[1]]};
  const rgba=(k,a)=>'rgba('+k+','+a+')';
  /* assises : pierres une à une (claires, sombres ou nues), joints décalés, arête basse éclairée par la lave */
  function assises(c,x0,y0,x1,y1,h,w0,w1,r,o){o=o||{};const cl=o.cl||'255,170,140',fo=o.fo||'14,4,18',a=o.a==null?.12:o.a,j=o.j==null?.5:o.j;
    for(let y=y0;y<y1;y+=h){let x=x0-r()*w1;while(x<x1){const w=w0+r()*(w1-w0),k=r();
        if(k<.3){c.fillStyle=rgba(cl,a*(.5+r()*.6));c.fillRect(x+1.2,y+1.4,w-2.2,h-2.4)}else if(k<.62){c.fillStyle=rgba(fo,a*1.5*(.5+r()*.6));c.fillRect(x+1.2,y+1.4,w-2.2,h-2.4)}
        c.fillStyle=rgba(fo,j);c.fillRect(x,y,1.2,h);x+=w}
      c.fillStyle=rgba(fo,j);c.fillRect(x0,y,x1-x0,1.3);c.fillStyle=rgba(cl,a*1.3);c.fillRect(x0,y-.9,x1-x0,.9)}}
  /* claveaux d'un arc brisé : pierres en coin une à une, clef plus claire */
  function claveaux(c,x,w,y,fl,ep,n,c0,c1,clef,r){const cx=x+w/2;
    [[[x,y],[x,y-fl*.72],[cx,y-fl],-1],[[x+w,y],[x+w,y-fl*.72],[cx,y-fl],1]].forEach(([a,b,d,s])=>{
      const pt=u=>{const p=qb(a,b,d,u),e=qb(a,b,d,Math.min(1,u+.01)),f=qb(a,b,d,Math.max(0,u-.01)),dx=e[0]-f[0],dy=e[1]-f[1],l=Math.hypot(dx,dy)||1,nx=s<0?dy/l:-dy/l,ny=s<0?-dx/l:dx/l;return[p,[p[0]+nx*ep,p[1]+ny*ep]]};
      for(let i=0;i<n;i++){const q0=pt(i/n),q1=pt((i+1)/n);poly(c,[q0[0],q1[0],q1[1],q0[1]],(i+(s>0?1:0))%2?c0:c1);
        c.strokeStyle='rgba(14,4,18,.55)';c.lineWidth=1.1;c.beginPath();c.moveTo(q0[0][0],q0[0][1]);c.lineTo(q0[1][0],q0[1][1]);c.stroke();
        if(r()<.4)poly(c,[q0[0],q1[0],[(q1[0][0]+q1[1][0])/2,(q1[0][1]+q1[1][1])/2],[(q0[0][0]+q0[1][0])/2,(q0[0][1]+q0[1][1])/2]],'rgba(255,180,140,.1)')}});
    const k=ep*.42;poly(c,[[cx-k,y-fl+k*.8],[cx+k,y-fl+k*.8],[cx+k*1.5,y-fl-ep-3],[cx-k*1.5,y-fl-ep-3]],clef);poly(c,[[cx-k,y-fl+k*.8],[cx+k,y-fl+k*.8],[cx+k*1.08,y-fl-1],[cx-k*1.08,y-fl-1]],'rgba(255,190,150,.22)')}
  /* bloc à trois faces : face, flanc vers le point de fuite, dessus si l'œil est plus haut (sinon dessous) ; d = profondeur */
  function bloc(c,x0,y0,x1,y1,d,face,flanc,plat){
    const g=x0+x1>VP[0]*2?x0:x1,a=rec(g,y0,d),b=rec(g,y1,d);poly(c,[[g,y0],a,b,[g,y1]],flanc);
    if(plat){const h=y0>VP[1]?y0:y1<VP[1]?y1:null;if(h!=null)poly(c,[[x0,h],[x1,h],rec(x1,h,d),rec(x0,h,d)],plat)}
    rect(c,x0,y0,x1-x0,y1-y0,face)}
  const riv=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};

  /* ---------- lointain : la roche de la montagne, ses strates, la nef vue par le grand portail ---------- */
  function roche(c){const r=rnd(7),ax=AX();
    c.fillStyle=lg(c,0,-20,0,LV,[[0,'#1c1032'],[.4,'#3b2048'],[.72,'#6a3352'],[1,'#b0584c']]);c.fillRect(-10-ax,-30,1250+2*ax,760);
    /* strates : bancs de roche en surplomb, dessous éclairé par la lave, dessus dans l'ombre */
    [[150,26],[214,20],[272,30],[330,18],[404,24],[452,16]].forEach(([y0,ep],k)=>{const haut=[],bas=[];let x=-20-ax,y=y0+(r()-.5)*10;
      while(x<1260+ax){const st=36+r()*84;y=y0+(r()-.5)*16+Math.sin(x*.004+k)*10;haut.push([x,y]);bas.push([x+st*.3,y+ep*(.6+r()*.7)]);x+=st}
      haut.push([1260+ax,y]);poly(c,haut.concat(bas.slice().reverse()),k%2?'rgba(20,8,34,.3)':'rgba(24,10,38,.22)');
      c.strokeStyle='rgba(255,150,120,'+(.1+k*.022)+')';c.lineWidth=1.6;c.beginPath();bas.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
      for(let i=0;i<bas.length-1;i+=2){const p=bas[i],q=bas[i+1];poly(c,[p,q,[q[0]-8,q[1]+10+r()*14],[p[0]+10,p[1]+8+r()*10]],'rgba(200,104,112,'+(.05+k*.012)+')')}});
    /* failles et pans de roche */
    for(let i=0;i<26;i++){const x=r()*(1230+2*ax)-ax,y=70+r()*380,h=30+r()*70;c.strokeStyle='rgba(18,6,30,.25)';c.lineWidth=1+r()*1.4;c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*14,y+h*.5);c.lineTo(x+(r()-.5)*22,y+h);c.stroke()}
    B(c,null,[-ax,80,1230+2*ax,400],70,'rgba(255,150,120,.05)',11,1.45,46,5);B(c,null,[-ax,60,1230+2*ax,420],60,'rgba(14,4,26,.07)',12,1.6,52,6)}
  function nef(c){const Pt=T.portail,cx=Pt.x+Pt.w/2,pa=ogive(Pt.x,Pt.w,Pt.y,Pt.fl,LV),sol0=VP[1]+216*T.mur.s,r=rnd(91);c.save();c.clip(pa);
    const N=T.nef.concat().reverse(),geo=q=>({hw:Pt.w/2*q,sol:VP[1]+(sol0-VP[1])*q,y:VP[1]+(Pt.y-VP[1])*q,fl:Pt.fl*q});
    /* tout au fond : la clarté de la lave, une silhouette de four lointain */
    c.fillStyle=lg(c,0,330,0,440,[[0,'#d08a7c'],[.6,'#f0b890'],[1,'#ffd8a4']]);c.fillRect(Pt.x,200,Pt.w,400);
    {const g=geo(N[0]);poly(c,[[cx-9,g.sol],[cx-7,g.sol-16],[cx-3,g.sol-22],[cx-3,g.sol-34],[cx+3,g.sol-34],[cx+3,g.sol-22],[cx+7,g.sol-16],[cx+9,g.sol]],'#c88478');rect(c,cx-2,g.sol-7,4,7,'#ffe8b4')}
    /* travées, du fond vers nous : entre deux doubleaux on voit les murs, la voûte et le canal de lave ; plus c'est loin, plus c'est pâle */
    N.forEach((q,i)=>{const g=geo(q),n=geo(i<N.length-1?N[i+1]:1),k=i/(N.length-1),mix=(a,b)=>Math.round(a+(b-a)*k);
      const m=new Path2D();m.rect(Pt.x-10,180,Pt.w+20,440);m.addPath(ogive(cx-g.hw,2*g.hw,g.y,g.fl,g.sol));
      c.fillStyle=lg(c,0,n.y-n.fl,0,n.sol,[[0,'rgb('+mix(150,58)+','+mix(92,28)+','+mix(110,62)+')'],[.62,'rgb('+mix(176,96)+','+mix(106,46)+','+mix(112,72)+')'],[1,'rgb('+mix(226,178)+','+mix(140,84)+','+mix(110,70)+')']]);c.fill(m,'evenodd');
      /* canal de lave et ses deux quais, en fuite */
      poly(c,[[cx-g.hw,g.sol],[cx+g.hw,g.sol],[cx+n.hw,n.sol],[cx-n.hw,n.sol]],'rgb('+mix(255,236)+','+mix(214,128)+','+mix(160,74)+')');
      [-1,1].forEach(sg=>{poly(c,[[cx+sg*g.hw,g.sol],[cx+sg*g.hw*.72,g.sol],[cx+sg*n.hw*.72,n.sol],[cx+sg*n.hw,n.sol]],'rgb('+mix(200,120)+','+mix(124,60)+','+mix(116,76)+')');
        poly(c,[[cx+sg*g.hw*.72,g.sol],[cx+sg*g.hw*.72,g.sol],[cx+sg*n.hw*.72,n.sol],[cx+sg*(n.hw*.72-1.6*n.hw/101),n.sol]],'rgba(255,236,190,.7)')});
      /* doubleau : arc en saillie, intrados éclairé par la lave, pilastres à imposte */
      const ep=Math.max(1.5,9*q);c.save();{const z=new Path2D();z.addPath(ogive(cx-g.hw-ep,2*(g.hw+ep),g.y,g.fl+ep,g.sol));z.addPath(ogive(cx-g.hw,2*g.hw,g.y,g.fl,g.sol));c.fillStyle='rgb('+mix(132,52)+','+mix(80,26)+','+mix(100,56)+')';c.fill(z,'evenodd')}
      c.strokeStyle='rgba(255,206,160,'+(.3+.3*k)+')';c.lineWidth=Math.max(.8,1.6*q);c.stroke(ogive(cx-g.hw,2*g.hw,g.y,g.fl,g.sol+4));
      [-1,1].forEach(sg=>{rect(c,cx+sg*(g.hw+ep*1.3)-(sg>0?0:0),g.y-2*q,-sg*ep*1.6,Math.max(1,3*q),'rgba(255,214,170,'+(.3+.3*k)+')')});c.restore();});
    /* brume de chaleur au ras de la lave */
    c.fillStyle=lg(c,0,470,0,556,[[0,'rgba(244,170,124,0)'],[1,'rgba(248,184,132,.42)']]);c.fillRect(Pt.x,470,Pt.w,90);
    c.restore()}

  /* ---------- le mur du fond : roche taillée, arcades des galeries, quai, grand portail, ateliers, escalier ---------- */
  function murFond(c){const r=rnd(23),Pt=T.portail,ax=AX(),n62=Math.ceil(ax/62);
    /* socle maçonné des galeries (quai du fond) : arcades, pilastres, corniche */
    const y0=468,y1=552;
    c.save();{const m=new Path2D();m.rect(-10-ax,y0,1250+2*ax,y1-y0);m.addPath(ogive(Pt.x,Pt.w,Pt.y,Pt.fl,LV));c.clip(m,'evenodd')}
    c.fillStyle=lg(c,0,y0,0,y1,[[0,'#5a2c4c'],[1,'#7a3c52']]);c.fillRect(-10-ax,y0,1250+2*ax,y1-y0);assises(c,-10-ax,y0+8,1240+ax,y1,12,18,40,r,{a:.1,j:.32});
    for(let x=20-62*n62,i=2*n62;x<1230+ax;x+=62,i++){const w=30,yy=y0+18;if((x>Pt.x-40&&x<Pt.x+Pt.w+10)||T.ateliers.some(([ax,aw])=>x>ax-44&&x<ax+aw+14))continue;
      c.fillStyle='#2a1434';c.fill(ogive(x,w,yy+16,16,y1-6));poly(c,[[x,yy+16],[x+4,yy+18],[x+4,y1-6],[x,y1-6]],x<VP[0]?'rgba(255,170,130,.3)':'rgba(10,2,16,.4)');
      if(x>VP[0])poly(c,[[x+w,yy+16],[x+w-4,yy+18],[x+w-4,y1-6],[x+w,y1-6]],'rgba(255,170,130,.3)');
      if(i%3===1){c.fillStyle='#c8603c';c.fill(ogive(x+w*.28,w*.44,y1-16,9,y1-6));c.fillStyle='#f0a05a';c.fill(ogive(x+w*.38,w*.24,y1-12,5,y1-6))}
      rect(c,x-12,y0+8,7,y1-y0-8,'rgba(255,170,130,.1)');rect(c,x-5,y0+8,1.5,y1-y0-8,'rgba(12,4,18,.4)')}
    rect(c,-10-ax,y0,1250+2*ax,7,'#8a4a62');rect(c,-10-ax,y0,1250+2*ax,1.6,'rgba(255,196,160,.5)');rect(c,-10-ax,y0+7,1250+2*ax,3,'rgba(14,4,20,.5)');
    for(let x=4-26*Math.ceil(ax/26);x<1230+ax;x+=26)rect(c,x,y0-7,13,7,'#6a3654'),rect(c,x,y0-7,13,1.2,'rgba(255,190,150,.35)');
    c.restore();
    /* quai : dalle en avancée (dessus vu d'en haut, face), marches vers la lave, bittes */
    c.save();{const m=new Path2D();m.rect(-10-ax,540,1250+2*ax,30);m.addPath(ogive(Pt.x+8,Pt.w-16,Pt.y,Pt.fl,LV));c.clip(m,'evenodd')}
    rect(c,-10-ax,y1-4,1250+2*ax,6,'#a25a62');rect(c,-10-ax,y1-4,1250+2*ax,1.4,'rgba(255,214,176,.6)');rect(c,-10-ax,y1+2,1250+2*ax,7,'#44203c');assises(c,-10-ax,y1+2,1240+ax,y1+9,7,16,30,r,{a:.14,j:.4});
    for(let x=60-148*Math.ceil(ax/148);x<1230+ax;x+=148){rect(c,x,y1-11,5,8,'#34183a');rect(c,x-1,y1-12,7,2.4,'#5a2c4c')}
    c.restore();
    /* triforium : rangée de petites baies taillées dans la roche au-dessus de la passerelle, bandeau, quelques-unes éclairées de loin */
    {const ty=306,x0=186,x1=548;rect(c,x0-8,ty+3,x1-x0+16,5,'#6a3456');rect(c,x0-8,ty+3,x1-x0+16,1.3,'rgba(255,190,150,.4)');rect(c,x0-8,ty+8,x1-x0+16,2,'rgba(14,4,20,.4)');
      for(let x=x0,i=0;x<x1-16;x+=30,i++){c.fillStyle='#2a1438';c.fill(ogive(x,17,ty-22,11,ty+3));poly(c,[[x,ty-22],[x+3,ty-20],[x+3,ty+3],[x,ty+3]],'rgba(255,170,130,.28)');if(i%4===2){c.fillStyle='#b8604a';c.fill(ogive(x+5,8,ty-8,5,ty+3))}
        rect(c,x+21,ty-30,5,33,'rgba(255,170,130,.07)');rect(c,x+26,ty-30,1.3,33,'rgba(14,4,20,.3)')}
      rect(c,x0-8,ty-36,x1-x0+16,4,'#5a2c50');rect(c,x0-8,ty-32,x1-x0+16,1.6,'rgba(255,170,130,.3)')}
    /* escalier taillé dans la roche, du quai à la passerelle (derrière elle) */
    {const x0=548,yb=y0-7,n=11,pw=9.5,ph=9.6;const p=[[x0,yb]];for(let i=0;i<n;i++){p.push([x0-i*pw,yb-(i+1)*ph]);p.push([x0-(i+1)*pw,yb-(i+1)*ph])}p.push([x0-n*pw,yb]);
      /* niche de l'escalier (ombre), marches à nez clair */
      poly(c,[[x0+12,yb],[x0+12,yb-22],[x0-n*pw+6,yb-n*ph-26],[x0-n*pw-10,yb-n*ph-26],[x0-n*pw-10,yb]],'rgba(20,8,32,.42)');poly(c,p,'#6a3654');
      for(let i=0;i<n;i++){rect(c,x0-(i+1)*pw,yb-(i+1)*ph,pw,1.4,'rgba(255,200,160,.55)');rect(c,x0-(i+1)*pw,yb-(i+1)*ph+1.4,1.3,ph-1.4,'rgba(255,150,120,.2)')}
      rect(c,x0-n*pw-34,yb-n*ph,36,4,'#7a4058');rect(c,x0-n*pw-34,yb-n*ph,36,1.2,'rgba(255,200,160,.5)');c.fillStyle='#24102e';c.fill(ogive(x0-n*pw-30,18,yb-n*ph-22,9,yb-n*ph))}
    /* le grand portail : piédroits à harpes, claveaux un à un, clef */
    {const {x,w,y,fl}=Pt,ep=20;
      /* flanc intérieur gauche (le point de fuite est à droite du portail) */
      c.save();c.clip(ogive(x,w,y,fl,LV));const d=.09,a=rec(x,y-fl*.4,d),b=rec(x,y1+2,d);poly(c,[[x-1,y-fl*.5],[a[0],a[1]],[b[0],b[1]],[x-1,y1+2]],'#8a4458');
      for(let yy=y-20;yy<y1;yy+=17)poly(c,[[x,yy],[rec(x,yy,d)[0],rec(x,yy,d)[1]],[rec(x,yy,d)[0],rec(x,yy,d)[1]+1.2],[x,yy+1.2]],'rgba(20,6,24,.45)');
      rect(c,a[0]-1.2,a[1],1.6,b[1]-a[1],'rgba(255,214,176,.55)');c.restore();
      claveaux(c,x,w,y,fl,ep,9,'#70384f','#5c2c48','#9a5462',r);
      for(let yy=y,i=0;yy<y1-4;yy+=19,i++){[[x-ep,-1],[x+w,1]].forEach(([px,sg])=>{const ww=ep+(i%2?9:0);rect(c,sg<0?x-ww:px,yy,ww,19,i%2?'#70384f':'#5c2c48');rect(c,sg<0?x-ww:px,yy,ww,1.3,'rgba(14,4,18,.5)');rect(c,sg<0?x-ww:px,yy+17.6,ww,1.4,'rgba(255,176,140,.2)')})}
      rect(c,x-ep-6,y1-10,ep+6,10,'#84465a');rect(c,x+w,y1-10,ep+6,10,'#84465a');rect(c,x-ep-6,y1-10,ep+6,1.4,'rgba(255,206,170,.5)');rect(c,x+w,y1-10,ep+6,1.4,'rgba(255,206,170,.5)')}
  }
  /* passerelle : viaduc de fer en treillis, palées à pied posé sur le quai, garde-corps ; dessous éclairé par la lave */
  function passerelle(c){const ax=AX(),y=356,col='#5a2e52',cl='rgba(255,176,140,.5)';
    for(let x=30-112*Math.ceil(ax/112);x<1230+ax;x+=112){/* palée : deux montants évasés, croix de contreventement, semelle de pierre */
      poly(c,[[x+1,y+16],[x+4,y+16],[x-5,548],[x-9,548]],col);poly(c,[[x+5,y+16],[x+8,y+16],[x+18,548],[x+14,548]],col);
      c.strokeStyle=col;c.lineWidth=1.6;for(let yy=y+30;yy<530;yy+=44){const k0=(yy-y-16)/176,k1=(yy+44-y-16)/176;c.beginPath();c.moveTo(x+2-8*k0,yy);c.lineTo(x+7+9*k1,Math.min(546,yy+44));c.moveTo(x+7+9*k0,yy);c.lineTo(x+2-8*k1,Math.min(546,yy+44));c.stroke();rect(c,x+1-8*k0,yy-1,7+17*k0,2,col)}
      poly(c,[[x+5,y+16],[x+6.4,y+16],[x+16.4,548],[x+15,548]],'rgba(255,170,130,.3)');
      rect(c,x-13,546,35,7,'#6e3852');rect(c,x-13,546,35,1.4,'rgba(255,206,170,.5)');poly(c,[[x-13,546],[x+22,546],[x+19,543],[x-10,543]],'#9a5462')}
    /* tablier : membrure haute, treillis en croix, membrure basse, dessous éclairé */
    rect(c,-ax,y,1230+2*ax,4,'#6e3a5a');rect(c,-ax,y+14,1230+2*ax,3,col);c.strokeStyle=col;c.lineWidth=1.5;c.beginPath();for(let x=-10-14*Math.ceil(ax/14);x<1230+ax;x+=14){c.moveTo(x,y+4);c.lineTo(x+14,y+14);c.moveTo(x+14,y+4);c.lineTo(x,y+14)}c.stroke();
    rect(c,-ax,y+17,1230+2*ax,2,cl);rect(c,-ax,y,1230+2*ax,1.2,'rgba(255,200,170,.3)');
    /* garde-corps */
    rect(c,-ax,y-18,1230+2*ax,2,'#6e3a5a');rect(c,-ax,y-9,1230+2*ax,1,'#6e3a5a');for(let x=8-22*Math.ceil(ax/22);x<1230+ax;x+=22)rect(c,x,y-18,1.6,18,'#6e3a5a')}
  /* ateliers taillés dans le mur : façade en avancée, claveaux, embrasure profonde, forge et outils en silhouette, perron vers la lave */
  function ateliers(c){const r=rnd(31);
    T.ateliers.forEach(([x,w],i)=>{const y=452,fl=72,g=x+w/2<VP[0],d=.07,ep=11;
      /* façade en avancée : face maçonnée, flanc vers le point de fuite, larmier */
      const fx0=x-22,fx1=x+w+22,ft=356;
      {const s=g?fx1:fx0,a=rec(s,ft,.05),b=rec(s,556,.05);poly(c,[[s,ft],a,b,[s,556]],'#a05a60');for(let yy=ft+14;yy<556;yy+=14)poly(c,[[s,yy],rec(s,yy,.05),[rec(s,yy,.05)[0],rec(s,yy,.05)[1]+1],[s,yy+1]],'rgba(20,6,24,.35)')}
      rect(c,fx0,ft,fx1-fx0,556-ft,'#6e3650');c.save();c.beginPath();c.rect(fx0,ft,fx1-fx0,556-ft);c.clip();assises(c,fx0,ft+8,fx1,556,14,20,42,r,{a:.13,j:.42});B(c,null,[fx0,ft,fx1-fx0,556-ft],16,'rgba(255,160,130,.06)',40+i,1.5,30,4);c.restore();
      rect(c,fx0-4,ft-6,fx1-fx0+8,7,'#8c4a5e');rect(c,fx0-4,ft-6,fx1-fx0+8,1.5,'rgba(255,206,170,.55)');rect(c,fx0-4,ft+1,fx1-fx0+8,2.4,'rgba(12,4,18,.5)');
      rect(c,g?fx0:fx1-5,ft+1,5,556-ft,'rgba(10,2,16,.26)');
      rect(c,fx0-4,ft-24,fx1-fx0+8,2,'#6e3a5a');rect(c,fx0-4,ft-15,fx1-fx0+8,1,'#6e3a5a');for(let xx=fx0;xx<fx1+4;xx+=22)rect(c,xx,ft-24,1.6,18,'#6e3a5a');
      /* embrasure : fond sombre, flanc intérieur visible du côté opposé au point de fuite, sol */
      const ouv=ogive(x,w,y,fl,558);c.fillStyle='#2b1436';c.fill(ouv);c.save();c.clip(ouv);
      c.fillStyle=lg(c,0,y-fl,0,558,[[0,'#241030'],[.7,'#3a1a3c'],[1,'#6a2c40']]);c.fillRect(x,y-fl,w,170);
      const s=g?x:x+w,dw=(VP[0]-s)*d;poly(c,[[s,y-fl],[s+dw,y-fl+8],[s+dw,558],[s,558]],g?'#7c3e54':'#6a3450');for(let yy=y-40;yy<558;yy+=15)rect(c,Math.min(s,s+dw),yy,Math.abs(dw),1,'rgba(14,4,18,.45)');rect(c,s+dw-(g?1.4:0),y-fl,1.4,170,'rgba(255,190,150,.4)');
      /* la forge au fond : hotte, foyer mat, enclume sur son billot, pinces pendues */
      const fx=x+w*(g?.6:.42);poly(c,[[fx-17,548],[fx-17,512],[fx-10,486],[fx+10,486],[fx+17,512],[fx+17,548]],'#1c0a26');rect(c,fx-6,y-fl,12,486-(y-fl),'#1c0a26');
      c.fillStyle='#b8482c';c.fill(ogive(fx-11,22,534,14,548));c.fillStyle='#f08a40';c.fill(ogive(fx-7,14,538,9,548));c.fillStyle='#ffd08a';c.fill(ogive(fx-3.5,7,542,5,548));
      rect(c,fx-17,512,34,1.4,'rgba(255,150,100,.5)');
      const ex=x+w*(g?.26:.76);poly(c,[[ex-9,548],[ex-7,536],[ex+7,536],[ex+9,548]],'#160820');poly(c,[[ex-13,536],[ex-13,531],[ex+6,531],[ex+15,528],[ex+15,533],[ex+7,536]],'#160820');rect(c,ex-13,531,19,1.2,'rgba(255,160,110,.55)');
      c.strokeStyle='#160820';c.lineWidth=1.4;[[.14,30],[.22,38],[.86,34]].forEach(([k,l])=>{const px=x+w*k;c.beginPath();c.moveTo(px,y-fl*.2);c.lineTo(px,y-fl*.2+l);c.stroke();c.beginPath();c.moveTo(px-2,y-fl*.2+l);c.lineTo(px+2.5,y-fl*.2+l+9);c.moveTo(px+2,y-fl*.2+l);c.lineTo(px-2.5,y-fl*.2+l+9);c.stroke()});
      rect(c,x,550,w,8,'#7a3a4c');rect(c,x,550,w,1.3,'rgba(255,206,170,.5)');c.restore();
      claveaux(c,x,w,y,fl,ep,7,'#8a4a5e','#74384f','#b06a6c',r);
      /* piédroits, impostes */
      [[x-ep,1],[x+w,-1]].forEach(([px])=>{rect(c,px,y,ep,104,'#804458');for(let yy=y+13;yy<556;yy+=13)rect(c,px,yy,ep,1.2,'rgba(14,4,18,.5)');rect(c,px-2,y-4,ep+4,5,'#a8626a');rect(c,px-2,y-4,ep+4,1.2,'rgba(255,214,176,.6)')});
      /* perron : trois marches vues de dessus qui descendent dans la lave */
      [[0,556,5],[5,561,6],[11,567,7]].forEach(([e,yy,h],k)=>{rect(c,fx0+6-e,yy,fx1-fx0-12+2*e,h,['#b0666a','#a05a62','#8c4c5a'][k]);rect(c,fx0+6-e,yy,fx1-fx0-12+2*e,1.3,'rgba(255,220,184,.6)');rect(c,fx0+6-e,yy+h-1.6,fx1-fx0-12+2*e,1.6,'rgba(40,10,24,.5)')});
      /* lanterne de façade, éteinte (potence) */
      const lx=g?fx1-10:fx0+10;c.strokeStyle='#2a1230';c.lineWidth=2;c.beginPath();c.moveTo(lx,ft+16);c.lineTo(lx+(g?-14:14),ft+16);c.stroke();rect(c,lx+(g?-17:11),ft+18,6,9,'#2a1230');rect(c,lx+(g?-17:11),ft+18,6,1,'rgba(255,170,130,.5)')})}
  /* le lac qui s'enfonce : bandes de plus en plus fines et pâles, reflet mat de la gueule du four, îlots de laitier */
  function lac(c){const r=rnd(47),ax=AX();
    [[548,'#eaa474'],[556,'#e5875a'],[568,'#e07040'],[584,'#e4622c']].forEach(([y,col],j)=>{const p=[[-ax,LV+20]];for(let x=-30*Math.ceil(ax/30);x<=1260+ax;x+=30)p.push([x,y+Math.sin(x*.07+j*2)*(1+j)]);p.push([1230+ax,LV+20]);poly(c,p,col)});
    [[470,566,30],[612,572,22],[226,574,26],[1188,570,30],[352,584,34]].forEach(([x,y,w])=>{poly(c,[[x-w,y],[x-w*.5,y-5],[x+w*.2,y-7],[x+w,y-1],[x+w*.5,y+4],[x-w*.5,y+4]],'#4a1c2c');poly(c,[[x-w,y],[x-w*.5,y-5],[x+w*.2,y-7],[x+w,y-1]],'#7a3440');rect(c,x-w*.8,y+4,w*1.5,1.2,'rgba(255,224,160,.6)')});
    for(let i=0;i<9;i++){const x=846+r()*200,y=562+r()*34;rect(c,x,y,14+r()*30,1.6,'rgba(255,226,160,.5)')}}

  /* ---------- plan moyen : le haut fourneau ---------- */
  function four(c){const F=T.four,cx=F.cx,[ys,yb]=F.socle,r=rnd(53),E=VP[1];
    const hw=y=>{const u=Math.max(0,Math.min(1,(ys-y)/(ys-F.gorge)));return F.ventre-(F.ventre-F.haut)*(u*.72+u*u*.28)};
    const sag=y=>(y-E)*hw(y)/1180;                                     /* cercle vu sous l'œil : il plonge ; au-dessus : il remonte */
    const pt=(y,th)=>[cx+hw(y)*Math.sin(th),y+sag(y)*Math.cos(th)];
    /* cheminée de tôle : cylindre à viroles, rivets, collerette ; derrière la cuve */
    {const w=54,y0=-30,y1=F.gorge+8,p=P('M'+(cx-w)+' '+y0+'H'+(cx+w)+'V'+y1+'H'+(cx-w)+'Z');c.fillStyle=lg(c,cx-w,0,cx+w,0,[[0,'#6a3450'],[.14,'#54284a'],[.5,'#42203e'],[1,'#22102c']]);c.fill(p);c.save();c.clip(p);
      for(let y=4;y<y1;y+=30){const s=(y-E)*w/2360;c.strokeStyle='rgba(14,4,20,.55)';c.lineWidth=1.6;c.beginPath();c.moveTo(cx-w,y);c.quadraticCurveTo(cx,y+s*2,cx+w,y);c.stroke();c.strokeStyle='rgba(255,160,120,.2)';c.lineWidth=1;c.beginPath();c.moveTo(cx-w,y+1.6);c.quadraticCurveTo(cx,y+s*2+1.6,cx+w,y+1.6);c.stroke();
        for(let k=-4;k<=4;k++){const th=k*.36,x=cx+w*Math.sin(th);riv(c,x,y+6+s*Math.cos(th),1.5,'rgba(255,170,130,.45)')}}
      for(let k=-2;k<=2;k++)rect(c,cx+w*Math.sin(k*.55+.2),0,1.2,y1,'rgba(14,4,20,.35)');rect(c,cx-w,0,2,y1,'rgba(255,170,130,.4)');c.restore();
      [22,84].forEach(y=>{const ww=w+7,s=(y-E)*ww/2360;c.fillStyle='#2a1432';c.beginPath();c.moveTo(cx-ww,y);c.quadraticCurveTo(cx,y+s*2,cx+ww,y);c.lineTo(cx+ww,y+13);c.quadraticCurveTo(cx,y+13+s*2,cx-ww,y+13);c.closePath();c.fill();
        c.strokeStyle='rgba(255,170,130,.55)';c.lineWidth=1.6;c.beginPath();c.moveTo(cx-ww,y+13);c.quadraticCurveTo(cx,y+13+s*2,cx+ww,y+13);c.stroke();for(let k=-4;k<=4;k++){const th=k*.36;riv(c,cx+ww*Math.sin(th),y+6+s*Math.cos(th),2,'#b06a68')}})}
    /* conduit du vent : gros tuyau de tôle qui part de la cuve vers la droite */
    {const y=214;c.fillStyle=lg(c,0,y-15,0,y+15,[[0,'#2a1434'],[.55,'#4a2444'],[1,'#8a4656']]);c.fillRect(cx+60,y-15,330,30);rect(c,cx+60,y+12.5,330,2.5,'rgba(255,170,130,.5)');
      for(let x=cx+130;x<1240;x+=62){rect(c,x,y-19,9,38,'#2a1432');rect(c,x,y+16,9,3,'rgba(255,170,130,.5)');riv(c,x+4.5,y-11,1.6,'#b06a68');riv(c,x+4.5,y+9,1.6,'#b06a68')}}
    /* cuve : tronc de cône en pierre, assises courbes, pierres une à une resserrées vers les bords */
    const prof=[];for(let y=F.gorge;y<=ys;y+=6)prof.push([cx-hw(y),y]);for(let y=ys;y>=F.gorge;y-=6)prof.push([cx+hw(y),y]);
    const cuve=new Path2D();prof.forEach((p,i)=>i?cuve.lineTo(p[0],p[1]):cuve.moveTo(p[0],p[1]));cuve.closePath();
    c.fillStyle='#6a3048';c.fill(cuve);c.save();c.clip(cuve);
    const H0=18;for(let y=F.gorge,j=0;y<ys+10;y+=H0,j++){const n=13,off=(j%2)*.5;
      for(let k=-1;k<n;k++){const t0=-1.5708+(k+off)*Math.PI/n,t1=t0+Math.PI/n;if(t1<-1.57||t0>1.57)continue;const a0=Math.max(-1.5708,t0),a1=Math.min(1.5708,t1),q=r();
        const p=[pt(y,a0),pt(y,a1),pt(y+H0,a1),pt(y+H0,a0)];if(q<.3)poly(c,p,'rgba(255,170,140,'+(.05+r()*.09)+')');else if(q<.62)poly(c,p,'rgba(14,4,18,'+(.08+r()*.14)+')');
        c.strokeStyle='rgba(14,4,18,.5)';c.lineWidth=1.1;c.beginPath();c.moveTo(p[0][0],p[0][1]);c.lineTo(p[3][0],p[3][1]);c.stroke()}
      c.strokeStyle='rgba(14,4,18,.55)';c.lineWidth=1.3;c.beginPath();for(let k=0;k<=16;k++){const q=pt(y,-1.5708+k*Math.PI/16);k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.stroke();
      c.strokeStyle='rgba(255,170,140,.13)';c.lineWidth=.9;c.beginPath();for(let k=0;k<=16;k++){const q=pt(y,-1.5708+k*Math.PI/16);k?c.lineTo(q[0],q[1]-1.2):c.moveTo(q[0],q[1]-1.2)}c.stroke()}
    /* modelé du cylindre : flanc gauche éclairé par la lave, flanc droit dans l'ombre, chaleur qui monte du pied */
    c.fillStyle=lg(c,cx-F.ventre,0,cx+F.ventre,0,[[0,'rgba(255,170,120,.34)'],[.16,'rgba(255,150,110,.14)'],[.4,'rgba(255,150,110,0)'],[.62,'rgba(14,4,22,0)'],[1,'rgba(14,4,22,.6)']]);c.fillRect(cx-170,F.gorge-10,340,ys-F.gorge+20);
    c.fillStyle=lg(c,0,F.gorge,0,ys,[[0,'rgba(20,8,34,.3)'],[.5,'rgba(20,8,34,0)'],[1,'rgba(255,130,80,.16)']]);c.fillRect(cx-170,F.gorge-10,340,ys-F.gorge+20);
    B(c,null,[cx-150,F.gorge,300,ys-F.gorge],34,'rgba(255,160,130,.06)',57,1.5,34,5);B(c,null,[cx,F.gorge,150,ys-F.gorge],22,'rgba(10,2,16,.08)',58,1.6,40,6);
    /* coulures de suie sous la gorge */
    for(let i=0;i<7;i++){const th=-1.2+i*.4+r()*.2,a=pt(F.gorge+4,th),h=30+r()*50;poly(c,[[a[0]-4,a[1]],[a[0]+4,a[1]],[a[0]+1.5,a[1]+h],[a[0]-1,a[1]+h*.8]],'rgba(14,4,20,.28)')}
    c.restore();
    /* liseré du flanc éclairé */
    c.strokeStyle='rgba(255,196,150,.55)';c.lineWidth=1.6;c.beginPath();for(let y=F.gorge;y<=ys;y+=6)y===F.gorge?c.moveTo(cx-hw(y)+.8,y):c.lineTo(cx-hw(y)+.8,y);c.stroke();
    /* cercles de fer : frettes rivetées qui suivent la courbe */
    const frette=(y,h,ex,col)=>{const w=hw(y)+ex,s0=sag(y),s1=sag(y+h);c.fillStyle=col;c.beginPath();for(let k=0;k<=18;k++){const th=-1.5708+k*Math.PI/18;k?c.lineTo(cx+w*Math.sin(th),y+s0*Math.cos(th)):c.moveTo(cx+w*Math.sin(th),y+s0*Math.cos(th))}
      for(let k=18;k>=0;k--){const th=-1.5708+k*Math.PI/18;c.lineTo(cx+w*Math.sin(th),y+h+s1*Math.cos(th))}c.closePath();c.fill();
      c.strokeStyle='rgba(255,170,130,.6)';c.lineWidth=1.5;c.beginPath();for(let k=0;k<=13;k++){const th=-1.5708+k*Math.PI/18;const yy=(s1<0?y+h:y+h)+s1*Math.cos(th);k?c.lineTo(cx+w*Math.sin(th),yy):c.moveTo(cx+w*Math.sin(th),yy)}c.stroke();
      c.fillStyle='rgba(8,2,14,.3)';c.beginPath();for(let k=12;k<=18;k++){const th=-1.5708+k*Math.PI/18;k===12?c.moveTo(cx+w*Math.sin(th),y+s0*Math.cos(th)):c.lineTo(cx+w*Math.sin(th),y+s0*Math.cos(th))}for(let k=18;k>=12;k--){const th=-1.5708+k*Math.PI/18;c.lineTo(cx+w*Math.sin(th),y+h+s1*Math.cos(th))}c.fill();
      for(let k=-5;k<=5;k++){const th=k*.27;riv(c,cx+w*Math.sin(th),y+h/2+(s0+s1)/2*Math.cos(th),2.2,'#c0766a')}};
    F.cercles.forEach(y=>frette(y,13,3,'#2c1532'));
    /* gueulard : plate-forme de chargement en fer, vue par-dessous (dessous éclairé par la lave, consoles), rive rivetée, garde-corps */
    {const y=F.gorge+2,h0=hw(y),w=h0+18,s=sag(y),sw=s*w/h0,U=x=>y+sw*Math.sqrt(Math.max(0,1-x*x/(w*w))),Lw=x=>Math.abs(x)<h0?y+s*Math.sqrt(1-x*x/(h0*h0)):y,N=28;
      const up=[],lo=[];for(let k=0;k<=N;k++){const x=-w+2*w*k/N;up.push([cx+x,U(x)]);lo.push([cx+x,Lw(x)])}
      poly(c,up.concat(lo.slice().reverse()),'#7a3e54');c.save();c.beginPath();up.concat(lo.slice().reverse()).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.clip();
      c.fillStyle=lg(c,cx-w,0,cx+w,0,[[0,'rgba(255,170,130,.3)'],[.5,'rgba(0,0,0,0)'],[1,'rgba(14,4,22,.5)']]);c.fillRect(cx-w,y-60,2*w,70);
      for(let k=-5;k<=5;k++){const th=k*.25,xa=h0*Math.sin(th),xb=w*Math.sin(th);c.strokeStyle='rgba(20,6,26,.6)';c.lineWidth=2.4;c.beginPath();c.moveTo(cx+xa,Lw(xa)+1);c.lineTo(cx+xb,U(xb));c.stroke()}c.restore();
      const rive=up.map(q=>[q[0],q[1]-9]);poly(c,up.concat(rive.slice().reverse()),'#2c1532');c.strokeStyle='rgba(255,176,136,.6)';c.lineWidth=1.5;c.beginPath();up.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
      for(let k=-5;k<=5;k++){const x=w*Math.sin(k*.27);riv(c,cx+x,U(x)-4.5,1.8,'#c0766a')}
      c.strokeStyle='#3a1c40';c.lineWidth=1.6;for(let k=-6;k<=6;k++){const x=w*Math.sin(k*.24);c.beginPath();c.moveTo(cx+x,U(x)-9);c.lineTo(cx+x,U(x)-30);c.stroke()}
      c.lineWidth=2.2;c.beginPath();rive.forEach((q,i)=>i?c.lineTo(q[0],q[1]-21):c.moveTo(q[0],q[1]-21));c.stroke();c.lineWidth=1;c.beginPath();rive.forEach((q,i)=>i?c.lineTo(q[0],q[1]-11):c.moveTo(q[0],q[1]-11));c.stroke()}
    /* socle carré à fruit : flanc vers le point de fuite (éclairé par le lac), corniche, face en gros appareil, chaînes d'angle */
    const x0=cx-148,x1=cx+148,b0=cx-160,b1=cx+160,d=.085;
    {const a=rec(x0,ys,d),b=rec(b0,yb,d);poly(c,[[x0,ys],a,[b[0],yb],[b0,yb]],'#a85a58');c.save();c.beginPath();c.moveTo(x0,ys);c.lineTo(a[0],a[1]);c.lineTo(b[0],yb);c.lineTo(b0,yb);c.clip();
      for(let y=ys+24;y<yb;y+=24){const k=(y-ys)/(yb-ys),xa=x0+(b0-x0)*k,q=rec(xa,y,d);poly(c,[[xa,y],q,[q[0],q[1]+1.4],[xa,y+1.4]],'rgba(30,8,24,.5)')}
      c.fillStyle=lg(c,0,ys,0,yb,[[0,'rgba(40,12,40,.35)'],[1,'rgba(255,150,90,.3)']]);c.fillRect(b0-30,ys,60,yb-ys);c.restore();poly(c,[a,[a[0]+1.5,a[1]],[b[0]+1.5,yb],[b[0],yb]],'rgba(255,220,180,.5)')}
    const face=P('M'+x0+' '+ys+'H'+x1+'L'+b1+' '+yb+'H'+b0+'Z');c.fillStyle=lg(c,0,ys,0,yb,[[0,'#5c2a46'],[.6,'#6e3048'],[1,'#8a3c44']]);c.fill(face);c.save();c.clip(face);
    assises(c,b0,ys+12,b1,yb,24,38,78,r,{a:.12,j:.55});B(c,null,[b0,ys,320,250],30,'rgba(255,160,130,.06)',61,1.5,40,6);
    c.fillStyle=lg(c,b0,0,b1,0,[[0,'rgba(255,160,120,.12)'],[.3,'rgba(0,0,0,0)'],[.7,'rgba(14,4,22,0)'],[1,'rgba(14,4,22,.5)']]);c.fillRect(b0,ys,320,250);c.restore();
    /* chaîne d'angle : harpes alternées à l'arête gauche */
    for(let y=ys+12,i=0;y<yb;y+=24,i++){const k=(y-ys)/(yb-ys),xa=x0+(b0-x0)*k,w=i%2?40:26;rect(c,xa,y,w,24,i%2?'#84445a':'#743a52');rect(c,xa,y,w,1.3,'rgba(14,4,18,.55)');rect(c,xa+w-1.2,y,1.2,24,'rgba(14,4,18,.4)');rect(c,xa,y,1.6,24,'rgba(255,214,176,.5)')}
    /* corniche : bandeau en saillie, dessous éclairé */
    poly(c,[[x0-10,ys-4],[x1+10,ys-4],[x1+6,ys+10],[x0-6,ys+10]],'#3a1a38');rect(c,x0-10,ys-10,x1-x0+20,7,'#7a3e56');rect(c,x0-10,ys-10,x1-x0+20,1.4,'rgba(255,200,160,.35)');rect(c,x0-6,ys+8.4,x1-x0+12,1.8,'rgba(255,176,130,.6)');
    {const a=rec(x0-10,ys-10,.05);poly(c,[[x0-10,ys-10],a,[a[0],a[1]+13],[x0-6,ys+10],[x0-10,ys-3]],'#b0646a')}
    /* contreforts à glacis de part et d'autre de la gueule : face, glacis vu de dessus, flanc (celui de droite prend le feu de la gueule) */
    [[cx-140,40,0],[cx+100,40,1]].forEach(([x,w,dr])=>{const y0=436,a=rec(x,y0+20,.1),b=rec(x,yb,.1);
      poly(c,[[x,y0+20],a,[b[0],yb],[x,yb]],dr?'#e0764a':'#a65a5a');for(let y=y0+44;y<yb;y+=22){const q=rec(x,y,.1);poly(c,[[x,y],q,[q[0],q[1]+1.3],[x,y+1.3]],'rgba(40,8,20,.45)')}
      rect(c,x,y0+20,w,yb-y0-20,'#5a2844');c.save();c.beginPath();c.rect(x,y0+20,w,yb-y0-20);c.clip();assises(c,x,y0+20,x+w,yb,22,20,30,r,{a:.14,j:.55});c.restore();
      poly(c,[[x,y0+20],[x+w,y0+20],[x+w-3,y0],[x+3,y0]],'#8e4c5c');poly(c,[[x,y0+20],[x+w,y0+20],[x+w,y0+18.4],[x,y0+18.4]],'rgba(255,214,176,.55)');poly(c,[[x+3,y0],a,[a[0],a[1]],[x,y0+20]],dr?'#e88a54':'#b0646a');
      rect(c,x+w-6,y0+20,6,yb-y0-20,'rgba(10,2,16,.3)')});
    /* gueule : embrasure profonde, feu mat au fond, herse relevée, claveaux, seuil et coulée */
    {const x=cx-84,w=168,y=474,fl=88,ouv=ogive(x,w,y,fl,LV);c.fillStyle='#2a1030';c.fill(ouv);c.save();c.clip(ouv);
      const dx=(VP[0]-cx)*.07,dy=-6;                               /* le fond de l'embrasure glisse vers le point de fuite */
      c.fillStyle='#8e3426';c.fill(ogive(x+dx,w,y+dy,fl,LV));c.fillStyle='#c4502a';c.fill(ogive(x+dx+12,w-24,y+dy+8,fl-12,LV));c.fillStyle='#f07a30';c.fill(ogive(x+dx+28,w-56,y+dy+18,fl-26,LV));c.fillStyle='#ffae48';c.fill(ogive(x+dx+48,w-96,y+dy+36,fl-46,LV));c.fillStyle='#ffe09a';c.fill(ogive(x+dx+66,w-132,y+dy+62,fl-64,LV));
      /* flanc intérieur droit, éclairé par le feu ; assises */
      poly(c,[[x+w,y-fl],[x+w+dx,y-fl+dy],[x+w+dx,LV],[x+w,LV]],'#d86a3c');for(let yy=y-30;yy<LV;yy+=20)rect(c,x+w+dx,yy,-dx,1.3,'rgba(60,12,20,.5)');rect(c,x+w+dx-1.4,y-70,1.6,LV-y+70,'rgba(255,230,170,.7)');
      /* herse relevée : barreaux à pointe, traverses */
      for(let i=0;i<7;i++){const bx=x+16+i*22.6,h=96-Math.abs(i-3)*7;poly(c,[[bx-3.5,y-fl-4],[bx+3.5,y-fl-4],[bx+3.5,y-fl+h],[bx,y-fl+h+13],[bx-3.5,y-fl+h]],'#1a0820');rect(c,bx-3.5,y-fl-4,1.4,h+4,'rgba(255,150,90,.55)')}
      [0,34].forEach(k=>{rect(c,x,y-fl+40+k,w,7,'#1a0820');rect(c,x,y-fl+46+k,w,1.4,'rgba(255,150,90,.5)')});
      c.restore();
      claveaux(c,x,w,y,fl,22,8,'#7c3c52','#5e2a44','#b0646a',r);
      /* piédroits à harpes */
      for(let yy=y,i=0;yy<LV-14;yy+=22,i++)[[x-22,-1],[x+w,1]].forEach(([px,sg])=>{const ww=22+(i%2?8:0),xx=sg<0?x-ww:px;rect(c,xx,yy,ww,22,i%2?'#7c3c52':'#662e48');rect(c,xx,yy,ww,1.3,'rgba(14,4,18,.55)');rect(c,xx,yy+20.6,ww,1.4,'rgba(255,170,120,.25)')});
      /* seuil : dalle en avancée (dessus, face), bec de coulée, laitier qui tombe au lac */
      poly(c,[[x-14,LV-14],[x+w+14,LV-14],[x+w+10,LV-22],[x-10,LV-22]],'#c07060');rect(c,x-14,LV-14,w+28,16,'#3c1830');rect(c,x-14,LV-14,w+28,1.6,'rgba(255,226,180,.7)');
      poly(c,[[cx-16,LV-22],[cx+16,LV-22],[cx+12,LV-12],[cx-12,LV-12]],'#ffb050');poly(c,[[cx-9,LV-22],[cx+9,LV-22],[cx+7,LV+4],[cx-7,LV+4]],'#ff9a35');poly(c,[[cx-4,LV-22],[cx+4,LV-22],[cx+3,LV+4],[cx-3,LV+4]],'#ffe09a')}
    /* échelle de fer de la corniche à la plate-forme, sur le flanc éclairé */
    {const xa=cx-118;c.strokeStyle='#2a1230';c.lineWidth=2;c.beginPath();c.moveTo(xa,ys-10);c.lineTo(xa+34,F.gorge+8);c.moveTo(xa+10,ys-10);c.lineTo(xa+44,F.gorge+8);c.stroke();c.lineWidth=1.3;for(let k=0;k<16;k++){const u=k/16,x=xa+34*u,y=ys-10+(F.gorge+18-ys)*u;c.beginPath();c.moveTo(x,y);c.lineTo(x+10,y);c.stroke()}}
  }

  /* ---------- le pont roulant : poutre de rail (dessous visible), piliers de fer en treillis sur socle de pierre ---------- */
  function pont(c){const [rx0,rx1,ry0,ry1]=T.rail,d=.05;
    /* piliers */
    T.piliers.forEach(([x,w],i)=>{const g=x+w/2<VP[0],s=g?x+w:x,dw=(VP[0]-s)*.04,r=rnd(70+i);
      /* flanc vers le point de fuite : âme pleine éclairée par le lac */
      c.fillStyle=lg(c,0,ry0,0,LV,[[0,'#4a2448'],[.6,'#7c3e52'],[1,'#c0664e']]);c.fillRect(Math.min(s,s+dw),ry1,Math.abs(dw),LV-ry1-34);for(let y=176;y<LV-40;y+=46)rect(c,Math.min(s,s+dw),y,Math.abs(dw),1.4,'rgba(20,6,24,.5)');
      /* face : deux montants, croix de Saint-André, goussets rivetés */
      rect(c,x,ry1,w,LV-ry1-34,'#1e0e2a');rect(c,x,ry1,8,LV-ry1-34,'#3a1c40');rect(c,x+w-8,ry1,8,LV-ry1-34,'#3a1c40');
      c.strokeStyle='#44204a';c.lineWidth=4;for(let y=160;y<LV-60;y+=46){c.beginPath();c.moveTo(x+6,y);c.lineTo(x+w-6,y+46);c.moveTo(x+w-6,y);c.lineTo(x+6,y+46);c.stroke()}
      for(let y=160;y<LV-40;y+=46){rect(c,x,y-4,w,8,'#3a1c40');rect(c,x,y+3,w,1.3,'rgba(255,160,120,.45)');riv(c,x+4,y,1.6,'#b06a68');riv(c,x+w-4,y,1.6,'#b06a68');riv(c,x+w/2,y+23,2.4,'#a8606a')}
      rect(c,g?x+w-2.4:x,ry1,2.4,LV-ry1-34,'rgba(255,170,130,.6)');rect(c,g?x:x+w-5,ry1,5,LV-ry1-34,'rgba(8,2,14,.35)');
      /* console : gousset triangulaire sous la poutre */
      poly(c,[[x-22,ry1+7],[x,ry1+7],[x,ry1+46]],'#2c1536');poly(c,[[x+w,ry1+7],[x+w+22,ry1+7],[x+w,ry1+46]],'#2c1536');c.strokeStyle='rgba(255,160,120,.4)';c.lineWidth=1.3;c.beginPath();c.moveTo(x-22,ry1+8);c.lineTo(x,ry1+46);c.moveTo(x+w+22,ry1+8);c.lineTo(x+w,ry1+46);c.stroke();
      /* socle de pierre à trois faces, le pied dans la lave */
      const sx0=x-12,sx1=x+w+12,sy=LV-34,f=g?sx1:sx0,a=rec(f,sy,.06),b=rec(f,LV+2,.06);
      poly(c,[[f,sy],a,[b[0],LV+2],[f,LV+2]],'#c06a54');poly(c,[[sx0,sy],[sx1,sy],rec(sx1,sy,.06),rec(sx0,sy,.06)],'#9a5460');
      rect(c,sx0,sy,sx1-sx0,36,'#4a2240');c.save();c.beginPath();c.rect(sx0,sy,sx1-sx0,36);c.clip();assises(c,sx0,sy,sx1,LV+2,12,16,28,r,{a:.16,j:.55});c.restore();rect(c,sx0,sy,sx1-sx0,1.5,'rgba(255,220,180,.6)');rect(c,sx0,LV-4,sx1-sx0,6,'rgba(255,140,70,.4)')});
    /* poutre : dessous (semelle basse vue par-dessous), face en treillis, semelles, rivets */
    {const a=rec(rx0,ry1+3,d),b=rec(rx1,ry1+3,d);poly(c,[[rx0,ry1+3],[rx1,ry1+3],b,a],'#8a4a56');rect(c,a[0],a[1]-1.2,b[0]-a[0],1.4,'rgba(255,190,150,.5)')}
    rect(c,rx0,ry0,rx1-rx0,ry1-ry0+3,'#1a0c24');
    c.strokeStyle='#3a1c40';c.lineWidth=5;c.beginPath();for(let x=rx0+10;x<rx1-30;x+=38){c.moveTo(x,ry0+26);c.lineTo(x+19,ry1-6);c.lineTo(x+38,ry0+26)}c.stroke();
    c.strokeStyle='rgba(255,150,110,.25)';c.lineWidth=1.2;c.beginPath();for(let x=rx0+10;x<rx1-30;x+=38){c.moveTo(x+2.6,ry0+26);c.lineTo(x+21.6,ry1-6)}c.stroke();
    rect(c,rx0,ry0,rx1-rx0,26,'#3a1c40');rect(c,rx0,ry0,rx1-rx0,5,'rgba(255,160,110,.5)');rect(c,rx0,ry0+22,rx1-rx0,4,'#1c0c24');for(let x=rx0+16;x<rx1-8;x+=38)riv(c,x,ry0+13,3.2,'#b06a68');
    rect(c,rx0,ry1-6,rx1-rx0,9,'#2c1536');rect(c,rx0,ry1+1.6,rx1-rx0,1.6,'rgba(255,170,130,.55)');for(let x=rx0+10;x<rx1-8;x+=19)riv(c,x,ry1-1.6,1.5,'#a8606a');
    /* butoir au bout du rail, côté four */
    rect(c,rx1-8,ry0-14,10,16,'#2c1536');rect(c,rx1-8,ry0-14,10,2,'rgba(255,160,110,.5)')}

  /* ---------- voûte : roche en surplomb sur deux plans, stalactites à facettes ---------- */
  function voute(c){let r=rnd(19);const ax=AX();
    /* arrière-voûte, plus pâle (prise dans la brume) */
    {const v=[[-10-ax,-30],[1240+ax,-30]];for(let x=1240+52*Math.ceil(ax/52);x>=-10-ax-(ax?52:0);x-=52)v.push([x,78+r()*34+(x>840&&x<1060?-50:0)]);poly(c,v,'#2c1640');
      for(let i=0;i<16;i++){const x=30-ax+r()*(1180+2*ax),w=9+r()*14,h=30+r()*60;if(x>820&&x<1080)continue;poly(c,[[x-w,84],[x+w,84],[x+w*.2,104+h*.5],[x,104+h],[x-w*.5,100+h*.3]],'#2c1640');poly(c,[[x-w*.5,100+h*.3],[x,104+h],[x-w*.05,92]],'rgba(255,150,120,.16)')}}
    r=rnd(19);const v=[[-10-ax,-30],[1240+ax,-30]],bas=[];for(let x=1240+44*Math.ceil(ax/44);x>=-10-ax-(ax?44:0);x-=44){const y=48+r()*30+(x>840&&x<1060?-34:0);v.push([x,y]);bas.push([x,y])}poly(c,v,'#160b26');
    /* pans de roche : dessous éclairé par la lave, par touches */
    c.save();c.beginPath();v.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.clip();
    for(let i=0;i<bas.length-1;i++){const p=bas[i],q=bas[i+1];if(i%2)poly(c,[p,q,[q[0]+8,q[1]-16-r()*10],[p[0]-6,p[1]-12-r()*12]],'rgba(120,56,84,.3)');poly(c,[p,q,[q[0],q[1]-3.4],[p[0],p[1]-3.4]],'rgba(255,150,110,.2)')}
    B(c,null,[-ax,0,1230+2*ax,70],40,'rgba(120,60,90,.1)',21,.2,50,5);c.restore();
    for(let i=0;i<22;i++){const x=20-ax+r()*(1190+2*ax),w=14+r()*22,h=24+r()*52;if(x>830&&x<1070)continue;poly(c,[[x-w,40],[x+w,40],[x+w*.3,66+h*.4],[x,66+h],[x-w*.4,64+h*.3]],'#160b26');poly(c,[[x-w*.4,64+h*.3],[x,66+h],[x-w*.1,60]],'rgba(255,150,110,.24)');poly(c,[[x+w*.3,66+h*.4],[x,66+h],[x+w*.05,58]],'rgba(6,2,12,.4)')}}

  /* ---------- le mur où l'homme était enchaîné : pan de maçonnerie jusqu'à la voûte, flanc vers la lave, contrefort, plaque de scellement ---------- */
  function murGauche(c){const r=rnd(83),ax=AX(),x1=150,y0=30,y1=592;
    /* flanc tourné vers le point de fuite : éclairé par le lac, assises qui fuient */
    {const d=.055,a=rec(x1,y0,d),b=rec(x1,y1,d);poly(c,[[x1,y0],a,b,[x1,y1]],'#8e4a54');c.save();c.beginPath();c.moveTo(x1,y0);c.lineTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(x1,y1);c.clip();
      for(let y=y0+20;y<y1;y+=35){const q=rec(x1,y,d);poly(c,[[x1,y],q,[q[0],q[1]+1.5],[x1,y+1.5]],'rgba(24,6,22,.5)')}c.fillStyle=lg(c,0,200,0,y1,[[0,'rgba(30,10,40,.5)'],[1,'rgba(255,150,90,.28)']]);c.fillRect(x1,y0,40,y1-y0);c.restore();
      poly(c,[a,[a[0]+1.6,a[1]],[b[0]+1.6,b[1]],b],'rgba(255,214,176,.5)')}
    c.fillStyle=lg(c,0,y0,0,y1,[[0,'#24122e'],[.5,'#3a1a30'],[1,'#4a2234']]);c.fillRect(-10-ax,y0,x1+10+ax,y1-y0);
    c.save();c.beginPath();c.rect(-10-ax,y0,x1+10+ax,y1-y0);c.clip();assises(c,-10-ax,y0+6,x1,y1,35,44,76,r,{a:.13,j:.6});B(c,null,[-10-ax,200,160+ax,400],22,'rgba(255,150,120,.06)',85,1.5,36,5);B(c,null,[-10-ax,200,160+ax,400],16,'rgba(8,2,14,.1)',86,1.6,40,6);
    rect(c,x1-9,y0,9,y1-y0,'rgba(255,160,120,.1)');rect(c,-10-ax,y0,54,y1-y0,'rgba(7,0,18,.28)');c.restore();rect(c,x1-1.6,y0,1.6,y1-y0,'rgba(255,196,160,.45)');
    /* bandeau de pierre et corbeaux (au-dessus de l'œil : on voit leur dessous) */
    rect(c,-10-ax,246,x1+16+ax,12,'#5c2c40');rect(c,-10-ax,256.4,x1+16+ax,1.8,'rgba(255,180,140,.5)');rect(c,-10-ax,246,x1+16+ax,1.3,'rgba(14,4,18,.5)');poly(c,[[x1+6,246],rec(x1+6,246,.05),rec(x1+6,258,.05),[x1+6,258]],'#a05a5e');
    [22,74,126].concat(ax?[-30,-82,-134,-186].filter(x=>x>-ax):[]).forEach(x=>{poly(c,[[x-8,258],[x+8,258],[x+6,272],[x-6,272]],'#42203a');poly(c,[[x-6,272],[x+6,272],[x+5,275],[x-5,275]],'rgba(255,176,136,.5)')});
    /* équerres de fer, plaque de scellement rivetée, pierre fendue */
    [[10,300],[122,300]].forEach(([x,y])=>{rect(c,x,y,16,62,'#1d0b18');rect(c,x+2,y+6,12,6,'#7a4250');rect(c,x+2,y+48,12,6,'#7a4250');rect(c,x,y+60.4,16,1.6,'rgba(255,170,130,.45)')});
    poly(c,[[46,310],[102,310],[114,326],[114,368],[102,382],[46,382],[34,368],[34,326]],'#1a0914');poly(c,[[50,316],[98,316],[108,329],[108,365],[98,376],[50,376],[40,365],[40,329]],'#3a1a2c');poly(c,[[46,382],[102,382],[114,368],[108,365],[98,376],[50,376],[40,365],[34,368]],'#8a4a52');
    [[50,330],[98,330],[50,364],[98,364]].forEach(([x,y])=>{riv(c,x,y,4.5,'#b06a60');riv(c,x-.8,y+.8,2,'rgba(255,214,176,.5)')});
    c.strokeStyle='#14060f';c.lineWidth=2.5;c.beginPath();c.moveTo(34,326);c.lineTo(18,312);c.lineTo(22,296);c.moveTo(114,368);c.lineTo(132,384);c.lineTo(128,404);c.moveTo(60,382);c.lineTo(52,400);c.moveTo(128,404);c.lineTo(140,430);c.stroke();
    c.strokeStyle='rgba(255,170,130,.3)';c.lineWidth=1;c.beginPath();c.moveTo(133,385);c.lineTo(129,405);c.lineTo(141,431);c.stroke();
    /* pied du mur : plinthe et ombre de contact sur les dalles */
    rect(c,-10-ax,y1-16,x1+14+ax,16,'#4c2238');rect(c,-10-ax,y1-16,x1+14+ax,1.5,'rgba(255,200,160,.4)');rect(c,-10-ax,y1-1,x1+30+ax,3,'rgba(8,2,12,.5)')}

  /* ---------- rebord et appui du Veilleur (repère de l'écran). Dessus dallé en fuite, flanc éclairé par la lave, face maçonnée.
     Le Veilleur se tient sur un tronçon du pont de la phase I : tablier dallé, bandeau, départ d'arche à claveaux, cassure en harpe, éboulis qui le relie au sol, dalles fendues sous lui,
     pierre prise dans la lumière de la lave (flanc éclairé, face réchauffée par le bas). Planche validée le 19 décembre. ---------- */
  function reb(){const E=QEDGE,F=QFLOOR,L=QLAKE,N0=F+40,V=[520,300],x0=QH[0]-52,x1=QH[0]+64,ty=QH[1]+44;
    const LW=LB.ailes.X,L0=-6-LW,fx=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(N0-V[1]);
    return LB.ailes.layer(W,H,c=>{const r=rnd(61);
      const top=P('M'+L0+' '+F+'H'+(E-4)+'L'+(E-22)+' '+N0+'H'+L0+'Z');c.fillStyle=lg(c,0,F,0,N0,[[0,'#6a3446'],[.3,'#4e2638'],[1,'#371a2a']]);c.fill(top);c.save();c.clip(top);
      const rg=[F,F+7,F+16,F+27,N0];for(let j=0;j<4;j++){const y0=rg[j],y1=rg[j+1],pas=50+j*9;for(let x=-((j*31)%pas)-pas*(4+Math.ceil(LW*2/pas));x<E+pas*3;x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1);
          poly(c,[[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],['rgba(255,170,130,.08)','rgba(16,4,18,.2)','rgba(150,80,100,.1)','rgba(16,4,18,.06)'][r()*4|0]);c.strokeStyle='rgba(18,6,20,.6)';c.lineWidth=1+j*.25;c.beginPath();c.moveTo(a,y0);c.lineTo(e,y1);c.stroke()}
        rect(c,L0,y1-1,E+20+LW,1+j*.25,'rgba(18,6,20,.6)');rect(c,L0,y1+j*.25,E+20+LW,1,'rgba(255,160,120,.14)')}
      c.fillStyle=lg(c,90,0,E,0,[[0,'rgba(255,120,60,0)'],[1,'rgba(255,120,60,.26)']]);c.fillRect(90,F,E,N0-F);rect(c,L0,F,E+LW,5,'rgba(10,2,14,.42)');
      /* dalles fendues par la chute du tronçon */
      c.strokeStyle='rgba(10,2,14,.7)';c.lineWidth=1.4;c.lineJoin='round';[[[x0+30,F+18],[x0-8,F+24],[x0-40,F+20],[x0-78,F+30]],[[x1-20,F+22],[x1+14,F+28],[x1+30,F+38]],[[x0+60,F+24],[x0+52,F+34],[x0+70,F+40]],[[x0-40,F+20],[x0-52,F+10],[x0-70,F+8]]].forEach(l=>{c.beginPath();l.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()});
      c.strokeStyle='rgba(255,170,130,.22)';c.lineWidth=.8;c.beginPath();c.moveTo(x0+30,F+19.4);c.lineTo(x0-8,F+25.4);c.lineTo(x0-40,F+21.4);c.stroke();c.restore();
      poly(c,[[E-22,N0],[E-4,F],[E-2,L+3],[E-16,H+6],[E-22,H+6]],'#9a4430');poly(c,[[E-22,N0],[E-4,F],[E-3,F+5],[E-20,N0+5]],'rgba(255,190,130,.6)');
      rect(c,L0,N0,E-16+LW,H+6-N0,'#24101e');let y=N0+5;for(let row=0;row<4;row++){let x=-LW-r()*40;const h=11+r()*3;while(x<E-24){const w=Math.min(34+r()*40,E-22-x);c.fillStyle='rgba('+(r()<.5?'120,60,84':'8,2,12')+','+(.14+r()*.22)+')';c.beginPath();c.roundRect(x+1.5,y+1.5,w-3,h-3,3);c.fill();x+=w}y+=h}
      rect(c,L0,N0,E-16+LW,4,'#c06e6e');rect(c,L0,N0,E-16+LW,1.5,'rgba(255,206,170,.6)');rect(c,L0,N0+4,E-16+LW,2,'rgba(10,2,14,.55)');
      c.fillStyle=lg(c,0,N0+6,0,H,[[0,'rgba(8,2,12,0)'],[1,'rgba(8,2,12,.6)']]);c.fillRect(L0,N0+6,E-16+LW,H-N0);
      /* ---- le tronçon du pont ---- */
      const by=F+20,t0=ty-10,t1=ty+10,q=rnd(77);
      c.fillStyle='rgba(10,2,14,.42)';c.beginPath();c.ellipse((x0+x1)/2-10,F+23,104,10,0,0,TAU);c.fill();
      /* pierre tombée : bloc à facettes, dessus et côté lave éclairés */
      const caillou=(x,yy,w,h,sd)=>{const k=rnd(sd),p=[[x-w,yy],[x-w*(.7+k()*.2),yy-h*(.5+k()*.3)],[x-w*.2,yy-h*(.9+k()*.2)],[x+w*(.4+k()*.3),yy-h*(.8+k()*.2)],[x+w,yy-h*(.2+k()*.3)],[x+w*.9,yy]];
        poly(c,p,'#3c2036');poly(c,[p[1],p[2],p[3],[x+w*.1,yy-h*.45]],'#7e4a5a');poly(c,[p[3],p[4],p[5],[x+w*.1,yy-h*.45]],'#a3523e');poly(c,[p[0],p[1],[x+w*.1,yy-h*.45],p[5]],'#2c1428');c.strokeStyle='rgba(255,206,170,.45)';c.lineWidth=1;c.beginPath();c.moveTo(p[1][0],p[1][1]);c.lineTo(p[2][0],p[2][1]);c.lineTo(p[3][0],p[3][1]);c.stroke()};
      /* éboulis derrière le tronçon (plus loin : plus petit, plus pâle) */
      [[x0-30,F+8,13,12,3],[x1+26,F+9,10,9,4],[x0-58,F+7,8,7,5]].forEach(a=>caillou(...a));
      /* flanc tourné vers la lave : c'est lui qui prend la lumière */
      const fl=[[x1,t1],[x1+11,t0+1],[x1+12,by-14],[x1+2,by]];poly(c,fl,'#8e4238');c.save();c.beginPath();fl.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.clip();
      c.fillStyle=lg(c,0,t0,0,by,[[0,'rgba(60,20,50,.45)'],[.5,'rgba(0,0,0,0)'],[1,'rgba(255,150,80,.45)']]);c.fillRect(x1,t0,14,by-t0);for(let yy=t1+30;yy<by-6;yy+=20)poly(c,[[x1,yy],[x1+11.5,yy-15],[x1+11.5,yy-13.5],[x1,yy+1.5]],'rgba(30,8,20,.5)');c.restore();rect(c,x1+10.6,t0+1,1.5,by-14-t0,'rgba(255,214,160,.6)');
      /* face : cassure en harpe à gauche, départ d'arche (intrados) en bas à gauche */
      const A0=[x0-6,t1+52],A1=[x0+44,t1+58],A2=[x0+48,by],arc=u=>qb(A0,A1,A2,u);
      const face=new Path2D();face.moveTo(x1+2,by);face.lineTo(x1,t1);face.lineTo(x0,t1);[[x0-2,t1+12],[x0+7,t1+12],[x0+7,t1+32],[x0-6,t1+32]].forEach(p=>face.lineTo(p[0],p[1]));face.lineTo(A0[0],A0[1]);face.quadraticCurveTo(A1[0],A1[1],A2[0],A2[1]);face.closePath();
      c.fillStyle=lg(c,0,t1,0,by,[[0,'#4a2a44'],[.55,'#42223a'],[1,'#532634']]);c.fill(face);c.save();c.clip(face);
      assises(c,x0-8,t1+12,x1+3,by,20,24,46,q,{cl:'255,176,150',a:.11,j:.6});B(c,null,[x0,t1,x1-x0,by-t1],16,'rgba(255,160,130,.07)',19,1.5,40,5);
      /* claveaux du départ d'arche, un à un */
      for(let i=0;i<5;i++){const u0=i/5,u1=(i+1)/5,pt=u=>{const p=arc(u),e=arc(Math.min(1,u+.02)),f=arc(Math.max(0,u-.02)),dx=e[0]-f[0],dy=e[1]-f[1],l=Math.hypot(dx,dy)||1;return[p,[p[0]+dy/l*15,p[1]-dx/l*15]]},a=pt(u0),b=pt(u1);
        poly(c,[a[0],b[0],b[1],a[1]],i%2?'#6a3c54':'#583048');c.strokeStyle='rgba(12,4,14,.65)';c.lineWidth=1.2;c.beginPath();c.moveTo(a[0][0],a[0][1]);c.lineTo(a[1][0],a[1][1]);c.lineTo(b[1][0],b[1][1]);c.stroke()}
      /* la lumière de la lave monte sur la face, l'ombre reste côté mur */
      c.fillStyle=lg(c,x0,0,x1,0,[[0,'rgba(7,0,18,.34)'],[.45,'rgba(7,0,18,0)'],[1,'rgba(255,130,70,.14)']]);c.fillRect(x0-10,t1,x1-x0+14,by-t1);
      c.fillStyle=lg(c,0,by-60,0,by,[[0,'rgba(255,120,60,0)'],[1,'rgba(255,120,60,.2)']]);c.fillRect(x0-10,by-60,x1-x0+14,60);
      /* fissure qui descend du tablier */
      c.strokeStyle='#1d0c18';c.lineWidth=2;c.beginPath();c.moveTo(x1-29,t1);c.lineTo(x1-33,t1+18);c.lineTo(x1-25,t1+36);c.lineTo(x1-30,t1+58);c.stroke();c.strokeStyle='rgba(255,170,130,.25)';c.lineWidth=.8;c.beginPath();c.moveTo(x1-27.4,t1);c.lineTo(x1-31.4,t1+18);c.lineTo(x1-23.4,t1+36);c.stroke();
      c.restore();
      /* intrados de l'arche : liseré de braise comme sous le pont */
      c.strokeStyle='rgba(255,150,90,.5)';c.lineWidth=1.5;c.beginPath();c.moveTo(A0[0],A0[1]);c.quadraticCurveTo(A1[0],A1[1],A2[0],A2[1]);c.stroke();
      /* bandeau du pont sous le tablier (le rebord proche du pont de la phase I), cassé à gauche */
      poly(c,[[x0-1,t1+2],[x1+2,t1+2],[x1+2,t1+11],[x0+3,t1+11],[x0+1,t1+7]],'#6a3e56');rect(c,x0+3,t1+11,x1-x0-1,2,'rgba(10,2,14,.5)');poly(c,[[x1+2,t1+2],[x1+13,t0+3],[x1+13,t0+12],[x1+2,t1+11]],'#b06050');
      /* tablier : dalles du pont en fuite, lèvre claire ; le Veilleur s'y tient au milieu */
      const dessus=[[x0,t1],[x0+9,t0],[x1+11,t0+1],[x1,t1]];poly(c,dessus,'#8a5260');c.save();c.beginPath();dessus.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.clip();
      for(let i=1;i<4;i++){const xa=x0+i*29,xb=x0+9+i*29.6;c.strokeStyle='rgba(18,8,26,.55)';c.lineWidth=1.1;c.beginPath();c.moveTo(xa,t1);c.lineTo(xb,t0);c.stroke();if(i%2)poly(c,[[xa+1,t1],[xa+28,t1],[xb+28.6,t0],[xb+1,t0]],'rgba(255,196,180,.1)')}
      rect(c,x0,t0+9,x1-x0+12,1,'rgba(18,8,26,.45)');c.fillStyle=lg(c,x0,0,x1,0,[[0,'rgba(7,0,18,.3)'],[1,'rgba(255,140,80,.16)']]);c.fillRect(x0,t0,x1-x0+12,20);c.restore();
      poly(c,[[x0,t1],[x1,t1],[x1,t1-1.6],[x0+1,t1-1.6]],'rgba(255,214,180,.6)');poly(c,[[x1-40,t0+2],[x1-30,t0+2],[x1-34,t1-3]],'rgba(20,6,16,.35)');
      /* éboulis sous l'arche et au pied : il relie le tronçon au sol */
      [[x0+2,by-6,20,30,21],[x0+30,by-4,18,26,22],[x0-22,by+1,17,18,23]].forEach(a=>caillou(...a));
      [[x0+20,by+4,15,16,11],[x0-4,by+7,13,13,12],[x0+46,by+6,10,10,13],[x0-40,by+8,11,9,14],[x0+18,by+9,8,6,15],[x1+16,by+3,7,6,16],[x1-8,by+7,6,5,17],[x0-58,by+8,6,5,18],[x1+34,by+10,5,4,19]].forEach(a=>caillou(...a));
      /* poussière de pierre au pied */
      c.fillStyle='rgba(150,96,110,.16)';c.beginPath();c.ellipse(x0+20,by+10,58,5,0,0,TAU);c.fill();
    },LAYER)}
  function build(){const [e,c]=fdCalque();
    roche(c);nef(c);murFond(c);
    /* brume de chaleur entre le mur du fond et le reste : le lointain pâlit */
    c.fillStyle=lg(c,0,190,0,556,[[0,'rgba(150,84,124,.08)'],[.7,'rgba(184,100,118,.3)'],[1,'rgba(232,140,104,.42)']]);c.fillRect(-AX(),0,1230+2*AX(),556);
    passerelle(c);ateliers(c);
    c.fillStyle=lg(c,0,300,0,560,[[0,'rgba(170,92,120,0)'],[1,'rgba(236,146,108,.3)']]);c.fillRect(-AX(),300,1230+2*AX(),260);
    lac(c);four(c);pont(c);voute(c);murGauche(c);return e}
  return{build,reb}})();
