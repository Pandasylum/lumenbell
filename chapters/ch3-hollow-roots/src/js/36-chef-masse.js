/* ---------- La masse du chef (C3, phase II) : la souche-trône, les ronces qui tiennent les égarés, et l'entrée où il les hisse. Planche validée docs/planches/c3-chef-ramures.html.
   Une seule matière, la ronce (RAM.rz). Les égarés sont ceux de la phase I (EG). Les instants viennent de 38-p2-render.js. ---------- */
(()=>{
  const GY=474,E3=ez;
  const K=RAM.kit,{C,pi,st,spl,band,edge,grp,bake,TB,sm,cl}=K;
  const R=['#0b0806','#1c130d','#3a291b','#6a4e30','#8a7049'],RF=['#080705','#120e0a','#211a12','#352a1c','#544530'],AM=['#3a1c08','#8a4a12','#d9831f','#ffc45a','#fff3c4'];
  RAM.acc(R,0,.6);RAM.acc(RF,0,.7);
  const OS=['#5a5338','#a89a70','#d9cfa6'];
  const VIF=['#0b0806','#281b11','#523a24','#86663f','#a58a5e'];   /* la racine qui frappe : la même écorce que le tas, un ton plus près de la lune */
  const mx=(a,b,u)=>a+(b-a)*u;
  /* épines : crochets en deux tons, posés de part et d'autre, couchés vers la pointe */
  function epi(c,Q,w,o){const n=Q.length-1,st0=o.pas||4,A=o.amb>.5?['#d9831f','#fff3c4']:o.back?[OS[0],OS[0]]:[OS[1],OS[2]];
    for(let i=o.de||2,z=0;i<n-1;i+=st0,z++){const p=Q[i],a=Q[i-1],b=Q[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,cx=dx/l,cy=dy/l,s=z%2?1:-1,nx=-cy*s,ny=cx*s,W=w(i/n)*.42,L=(o.le||12)*(.75+.35*((z*.618)%1)),
        x=p[0]+nx*W,y=p[1]+ny*W,tx=x+nx*L+cx*L*.75,ty=y+ny*L+cy*L*.75;
      c.fillStyle=A[0];c.beginPath();c.moveTo(x-cx*4.4,y-cy*4.4);c.quadraticCurveTo(x+nx*L*.62-cx*1.2,y+ny*L*.62-cy*1.2,tx,ty);c.quadraticCurveTo(x+nx*L*.4+cx*4,y+ny*L*.4+cy*4,x+cx*4.4,y+cy*4.4);c.fill();
      c.fillStyle=A[1];c.beginPath();c.moveTo(x-cx*3,y-cy*3);c.quadraticCurveTo(x+nx*L*.62-cx*1,y+ny*L*.62-cy*1,tx,ty);c.quadraticCurveTo(x+nx*L*.44+cx*1,y+ny*L*.44+cy*1,x+cx*.6,y+cy*.6);c.fill()}}
  /* la ronce : quatre tons selon la lumière, sillon, liseré de lune, épines, sève (o.sap), ambre du Veilleur (o.amb 0..1) */
  function rz(c,Q,w0,w1,o){o=o||{};if(Q.length<2)return;const pal=o.amb>.02?AM:o.vif?VIF:o.back?RF:R,w=o.w||(u=>mx(w0,w1,Math.pow(u,o.p||.85))*(1+.05*Math.sin(u*17+(o.sd||0))));
    if(o.epi)epi(c,Q,w,o);
    band(c,Q,w,0,1,pal[1]);band(c,Q,w,.3,.62,pal[2]);band(c,Q,w,.56,.3,pal[3]);
    edge(c,Q,w,o.back?.16:.55,o.back?1:1.4);
    if(o.sap>.03)sv(c,Q,o.sap,o.sw||1.6)}
  const pl=(c,Q)=>{c.beginPath();Q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]))};
  const sv=(c,Q,a,w)=>{c.lineCap=c.lineJoin='round';pl(c,Q);c.strokeStyle='rgba(16,30,8,'+Math.min(1,a*1.2)+')';c.lineWidth=w+2.2;c.stroke();c.strokeStyle='rgba(185,207,90,'+Math.min(1,a)+')';c.lineWidth=w;c.stroke();if(a>.4){c.strokeStyle='rgba(243,255,200,'+(a-.4)*1.4+')';c.lineWidth=w*.4;c.stroke()}};
  /* l'ambre qui parcourt une ronce : trait plein, cœur clair, sans halo */
  const av=(c,Q,a,w)=>{if(a<=.02||Q.length<2)return;LB.matiere.coule(c,Q,u=>w*(.95-.45*u),a,gt,'or')};
  const sub=(P,k)=>{if(k>=1)return P;const n=P.length-1,m=Math.max(0,k*n),i=Math.floor(m),r=P.slice(0,i+1);if(i<n)r.push([mx(P[i][0],P[i+1][0],m-i),mx(P[i][1],P[i+1][1],m-i)]);return r};
  RAM.HANDPOS={};   /* la main de chaque égaré qui lance une ronce, relevée au dessin */
  RAM.rz=rz;RAM.k2={rz,sv,av,sub,mx,epi,R,RF,OS};

  /* ---------- la souche-trône : les racines sortent sous lui, plongent et s'évasent au sol ; les égarés sont pris entre deux rangs ---------- */
  const cx=715,TOP=272,G=GY+6;
  const strand=(a,e,y1,b,w0,w1)=>({P:spl([[cx+a*.55,TOP+4],[cx+a*1.12+b,TOP+62],[cx+mx(a*1.3,e,.36)+b*.6,TOP+122],[cx+mx(a,e,.74),y1-22],[cx+e,y1-3],[cx+e*1.13,y1+3]],7),w:u=>mx(w0,w1,Math.pow(u,1.3))*(1+.06*Math.sin(u*13+a))});
  /* rang du fond, du bord vers le milieu (le milieu est devant) */
  const BACK=[[-88,-216,G,-4,30,6],[90,218,G,5,30,6],[-70,-178,G+3,-10,32,7],[74,182,G+3,9,32,7],[-52,-128,G+5,6,34,8],[56,136,G+5,-6,34,8],[-30,-74,G+7,-6,36,10],[34,84,G+7,8,36,10],[-8,-22,G+8,5,38,11],[14,34,G+8,-7,34,10]].map(a=>strand(...a));
  const SKIRT=K.Pd('M'+(cx-60)+' 280C'+(cx-122)+' 350 '+(cx-150)+' 420 '+(cx-226)+' '+(G+2)+'C'+(cx-120)+' '+(G+14)+' '+(cx+120)+' '+(G+14)+' '+(cx+228)+' '+(G+2)+'C'+(cx+156)+' 420 '+(cx+126)+' 350 '+(cx+64)+' 280Z');
  const backArt=c=>{c.fillStyle='rgba(0,0,0,.42)';c.beginPath();c.ellipse(cx,G+5,248,13,0,0,TAU);c.fill();c.fillStyle='#0c0906';c.fill(SKIRT);
    /* creux entre les racines : deux tons de fond, pour que la masse ait un dedans */
    for(const [a,b] of[[-60,-150],[66,160],[-20,-50],[24,60]]){c.fillStyle='#15100a';c.beginPath();c.moveTo(cx+a-8,300);c.quadraticCurveTo(cx+a*1.4,390,cx+b-14,G);c.lineTo(cx+b+18,G);c.quadraticCurveTo(cx+a*1.5+12,390,cx+a+10,300);c.fill()}
    BACK.forEach((b,i)=>{grp(c,[b],i<4?RF:R,{rim:i<4?.22:.5,rw:1.5,hi:0});
      if(i>3){const n=b.P.length;band(c,b.P.slice(2,n-5).map((p,j)=>{const q=b.P[j+3],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,w=b.w((j+2)/n)*-.1;return[p[0]-dy/l*w,p[1]+dx/l*w]}),v=>.4+3.4*Math.sin(v*3.1),0,1,'rgba(6,4,2,.6)')}});
    /* mousse et nœuds au départ des racines */
    BACK.slice(4).forEach((b,i)=>{const p=b.P[6+i*2%5];c.save();c.translate(p[0],p[1]);c.rotate(.3*(i%2?1:-1));pi(c,'M-12 -4C-8 -11 8 -11 12 -4C14 5 5 11 -4 10C-12 8 -15 2 -12 -4Z',R[2],[['M-11 -5C-6 -11 8 -10 11 -4L2 0L-10 2Z',R[4]]],TB);c.restore()})};
  /* ombrage d'un bloc : celui de TRZ, sans bord droit au-dessus du tas */
  RAM.volShade=(X,GY,k)=>{const cx=715,cy=GY-84;if(k<=0)return;X.save();X.globalCompositeOperation='source-atop';const cr=(dx,dy,rx,ry,col)=>{X.beginPath();X.rect(300,GY-330,860,360);X.ellipse(cx+dx,cy+dy,rx,ry,0,0,TAU);X.fillStyle=col;X.fill('evenodd')};
    cr(-40,-86,262,262,'rgba(5,10,9,'+.34*k+')');cr(-78,-132,282,280,'rgba(4,8,7,'+.28*k+')');const g=X.createLinearGradient(0,GY-40,0,GY+12);g.addColorStop(0,'rgba(3,6,4,0)');g.addColorStop(1,'rgba(3,6,4,'+.6*k+')');X.fillStyle=g;X.fillRect(380,GY-40,680,56);X.restore()};
  RAM.mound=(k,t,rg)=>{if(k<=0)return;const c=X;
    if(k>.995)bake(c,'mound',[cx-300,TOP-26,600,260],backArt);
    else{/* elles poussent du sol vers lui, les plus lointaines d'abord */c.fillStyle='rgba(0,0,0,'+.42*k+')';c.beginPath();c.ellipse(cx,G+5,248*k,13*k,0,0,TAU);c.fill();c.save();c.translate(cx,G+12);c.scale(.55+.45*sm(k),Math.max(.01,sm(k*1.25-.25)));c.translate(-cx,-G-12);c.fillStyle='#0c0906';c.fill(SKIRT);c.restore();
      BACK.forEach((b,i)=>{const g=sm(k*1.7-i*.045);if(g<=.02)return;const P=sub(b.P.slice().reverse(),g);grp(c,[{P,w:u=>b.w(1-u*g)*Math.min(1,(1-u)*4+.06+.94*Math.pow(g,8))}],i<4?RF:R,{rim:i<4?.22:.5,rw:1.5,hi:0})})}
    if(rg>.04)BACK.slice(4).forEach((b,i)=>sv(c,b.P.slice(6,-6),rg*(.3+.5*beat(t-i*.07)),1.6))};
  /* rang de devant : il passe sur les corps et les tient */
  const FR=[[[-58,286],[-104,352],[-92,404],[-150,452],[-196,480],[-236,484]],[[40,288],[70,340],[52,398],[104,446],[150,482],[196,487]],[[-6,290],[-22,344],[8,396],[-24,446],[-62,484],[-104,490]],[[76,286],[128,344],[120,400],[176,446],[214,478],[250,481]]].map((P,i)=>({P:spl(P.map(p=>[cx+p[0],p[1]]),8),w0:[23,24,26,22][i],i}));
  const frW=(b,u)=>mx(b.w0,5,Math.pow(u,1.2))*(1+.06*Math.sin(u*15+b.i));
  const frontArt=c=>FR.forEach(b=>rz(c,b.P,0,0,{w:u=>frW(b,u),epi:1,pas:7,de:5,le:10}));
  RAM.front=(k,t,rg)=>{const c=X;if(k<=.5)return;if(k>.995)bake(c,'front',[cx-300,TOP-20,600,262],frontArt);else FR.forEach((b,i)=>{const g=sm((k-.5)*2.2-i*.06);if(g>.03){const P=sub(b.P,g);rz(c,P,0,0,{w:u=>frW(b,u*g)*Math.min(1,(1-u)*5+.15*g),epi:1,pas:7,de:5,le:10})}});
    if(rg>.04)FR.forEach((b,i)=>sv(c,b.P.slice(4,-5),rg*(.35+.6*beat(t-i*.08)),1.8))};
  /* la greffe : les racines du tronc montent lui prendre la taille, se croisent sur la ceinture ; deux passent en travers */
  const GF0=[[-46,254,-120,346,17],[50,256,124,344,17],[-37,258,-86,352,20],[43,260,92,352,20],[-22,262,-50,360,22],[29,264,58,360,22],[4,263,2,366,24]].map(([a,y,b,z,w],i)=>({P:spl([[cx+a,y],[cx+a*1.06,y+20],[cx+mx(a,b,.5)+(i%2?3:-3),mx(y,z,.55)],[cx+b,z],[cx+b*1.18,z+26]],7),w:u=>w*(.42+.75*Math.sin(Math.min(1,u*1.05+.12)*Math.PI*.86))*Math.min(1,.06+(1-u)*3.2),i}));
  const GFX=[[[-60,300],[-30,302],[10,290],[44,270],[52,256]],[[66,308],[34,312],[-8,302],[-44,280],[-50,262]],[[-92,330],[-50,336],[0,330],[52,334],[96,322]]].map((P,i)=>({P:spl(P.map(p=>[cx+p[0],p[1]]),8),w:u=>[13,14,17][i]*(.3+.8*Math.sin(Math.min(1,u*.96+.1)*Math.PI*.92))*Math.min(1,.12+u*8,.12+(1-u)*8)}));
  const horn=[[[-88,330],[-122,316],[-134,276],15],[[-70,318],[-96,300],[-100,270],10],[[90,328],[126,316],[142,282],15],[[74,318],[98,304],[106,280],10]];
  const nestArt=c=>{c.fillStyle='#0b0805';c.beginPath();c.moveTo(cx-44,270);c.quadraticCurveTo(cx-62,310,cx-104,344);c.quadraticCurveTo(cx,316,cx+108,344);c.quadraticCurveTo(cx+70,320,cx+48,270);c.fill();
    for(const [a,b,e,w] of horn)rz(c,spl([[cx+a[0],a[1]],[cx+b[0],b[1]],[cx+e[0],e[1]]],9),w,1.2,{});
    GF0.forEach((b,i)=>rz(c,b.P,0,0,{w:b.w,sd:i,back:i<2}));GFX.forEach((b,i)=>rz(c,b.P,0,0,{w:b.w,sd:i+3}));
    for(const [x,y,l] of[[-74,336,15],[-62,339,22],[-50,340,13],[18,336,16],[30,337,24],[44,337,14],[80,330,12]]){st(c,'M'+(cx+x)+' '+(y-3)+'q3 '+l*.6+' -1 '+l,C.ma[2],4);st(c,'M'+(cx+x-1)+' '+(y-3)+'q2 '+l*.4+' 0 '+l*.7,C.ma[3],1.4)}};
  RAM.collar=(k,t,rg)=>{const c=X;if(k>=.995)bake(c,'nest',[cx-190,232,380,170],nestArt);else{/* elles montent du tas, puis se croisent */GF0.forEach((b,i)=>{const g=sm(k*1.4-i*.05);if(g>.03)rz(c,sub(b.P.slice().reverse(),g),0,0,{w:u=>b.w(1-u*g)*Math.min(1,(1-u)*5+.12),back:i<2})});GFX.forEach((b,i)=>{const g=sm((k-.45)*2-i*.1);if(g>.03)rz(c,sub(b.P,g),0,0,{w:u=>b.w(u*g)*Math.min(1,(1-u)*5+.12)})});for(const [a,b,e,w] of horn){const g=sm((k-.4)*1.8);if(g>.05)rz(c,sub(spl([[cx+a[0],a[1]],[cx+b[0],b[1]],[cx+e[0],e[1]]],9),g),w*g,1.2,{})}}
    if(rg>.04)GF0.slice(2).forEach((b,i)=>sv(c,b.P.slice(3,-3),rg*(.3+.55*beat(t-i*.1)),1.6))};
  /* ---------- les trois ronces qui ceinturent la masse ---------- */
  const BDS=[[[492,462],[580,474],[690,456],[800,420],[872,402],[926,384]],[[520,380],[596,398],[690,436],[790,462],[868,466],[930,450]],[[566,344],[632,380],[712,392],[784,380],[832,352],[860,322]]].map(P=>{const Q=spl(P,8),n=Q.length-1;return Array.from({length:17},(_,j)=>{const m=j/16*n,i=Math.min(n-1,Math.floor(m)),f=m-i;return[mx(Q[i][0],Q[i+1][0],f),mx(Q[i][1],Q[i+1][1],f)]})});
  RAM.bindPts=i=>BDS[i].map(p=>p.slice());
  const fin=Q=>spl(Q,3),bw=(i)=>u=>(16.5-i*1.6)*(.45+.6*Math.sin(Math.min(1,Math.max(0,u))*Math.PI*.94+.1))*Math.min(1,.14+u*9,.14+(1-u)*9)*(1+.06*Math.sin(u*21));
  /* une seconde tige, plus fine, s'enroule autour de la première */
  const vr=(Q,i)=>Q.map((p,j)=>[p[0],p[1]+Math.sin(j*.34+i*2)*11]);
  const bindArt=(Q,i,w)=>c=>{const F=fin(Q);rz(c,vr(F,i),0,0,{w:u=>w(u)*.42,back:1});rz(c,F,0,0,{w,epi:1,pas:5,le:15,sd:i})};
  RAM.binds=(g,t,rg,Bs)=>{if(g<=0)return;const c=X;BDS.forEach((Q0,i)=>{const s=Bs?Bs(i):{},cut=s.cut||0,gr=(s.grow==null?1:s.grow)*g,w=bw(i);
      if(cut<=0){if(gr>=.999){bake(c,'bind'+i,[470,310-i*0,490,190],bindArt(Q0,i,w));if(rg>.04)sv(c,fin(Q0).slice(3,-3),rg*(.35+.55*beat(t-i*.1)),1.8)}
        else if(gr>.03){const F=sub(fin(Q0),gr),wg=u=>w(u*gr)*Math.min(1,(1-u)*6+.12);rz(c,vr(F,i),0,0,{w:u=>wg(u)*.42,back:1});rz(c,F,0,0,{w:wg,epi:1,pas:5,le:15,sd:i})}}
      else{/* rompue : chaque bout part en arrière, s'enroule et retombe */const e=E3(cut);for(const sd of[0,1]){const H=(sd?Q0.slice(8).reverse():Q0.slice(0,9)),L=[];let p=H[0].slice();L.push(p.slice());const dir=sd?-1:1;
            for(let j=1;j<H.length;j++){const u=j/8,dx=H[j][0]-H[j-1][0],dy=H[j][1]-H[j-1][1],l=Math.hypot(dx,dy),a0=Math.atan2(dy,dx),b=dir*(-1.9*Math.sin(Math.min(1,cut*1.6)*Math.PI)*u*u+e*(.5+1.5*u)*.62+Math.sin(cut*16-u*4)*(1-cut)*.5*u);p=[p[0]+Math.cos(a0+b)*l,Math.min(G+4,p[1]+Math.sin(a0+b)*l)];L.push(p.slice())}
            const F=fin(L);rz(c,F,0,0,{w:u=>w(sd?1-u/2:u/2),epi:1,pas:5,le:15});const z=F[F.length-1],y=F[F.length-3],an=Math.atan2(z[1]-y[1],z[0]-y[0]);c.save();c.translate(z[0],z[1]);c.rotate(an);for(const [q,m] of[[-5,9],[0,14],[5,8]]){c.fillStyle=q?OS[1]:OS[2];c.beginPath();c.moveTo(-3,q-3);c.lineTo(m,q*1.3);c.lineTo(-3,q+3);c.fill()}c.restore()}}
      if(s.amb>0&&cut<.25){const F=fin(Q0),n=Math.min(1,s.amb),f=1-cl((s.amb-1)/.6);av(c,sub(F,n),Math.max(f,cut>0?0:.75),8-i);if(n<1){const h=sub(F,n).pop();RAM.flame2(c,h[0],h[1]+4,24,-Math.PI/2+.35,1,t)}}})};
  /* ---------- le tas en deux calques à sa taille (derrière le chef, devant lui) : peint à part, ombré d'un bloc, puis posé d'un coup.
     En combat, sans coup ni geste d'égaré (calme), un calque sur deux est repeint à chaque image ; au-delà de TAS.lent secondes par image, les deux le sont.
     Les calques gardent un peu de marge (TAS.marge) : la caméra qui se resserre change la taille à chaque image, le canvas n'est refait que s'il manque de place ou s'il est bien trop grand (TAS.trop). ---------- */
  const TAS={box:[380,196,690,352],entree:[256,196,836,352],lent:.028,marge:1.07,trop:1.2},LAY=[{},{}];let im=0,t0=0,dt=0;
  LB.mem.set('c3-tas',{uses:['p2'],free:()=>LAY.forEach(L=>{if(L.e)LB.mem.zero(L.e);L.e=null})});LB.mem.onLost(()=>LAY.forEach(L=>L.ok=0));
  RAM.tasImage=t=>{if(LB.prep.actif())return;im++;dt=Math.abs(t-t0);t0=t};   /* une fois par image */
  RAM.tas=(n,calme,monte,paint)=>{if(LB.prep.actif()){paint();return}   /* préparation : les pièces seulement */
    LB.mem.use('c3-tas');const c=X,L=LAY[n],[bx,by,bw,bh]=monte?TAS.entree:TAS.box;c.save();const m=c.getTransform();LB.ailes.raw(c);const off=-c.getTransform().e,r=m.a,e=m.e+off,f=m.f,w=Math.ceil(bw*r)+2,h=Math.ceil(bh*r)+2;
    if(!L.e){L.e=document.createElement('canvas');L.e.width=L.e.height=1;L.ok=0}
    if(L.e.width<w||L.e.height<h||L.e.width>w*TAS.trop||L.e.height>h*TAS.trop){L.e.width=Math.ceil(w*TAS.marge);L.e.height=Math.ceil(h*TAS.marge);L.ok=0}
    if(!calme||!L.ok||L.r!==r||dt>TAS.lent||(im+n)%2===0){const x=L.e.getContext('2d'),x0=Math.floor(bx*r+e),y0=Math.floor(by*r+f);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,L.e.width,L.e.height);x.setTransform(r,0,0,r,e-x0,f-y0);x.save();X=x;try{paint()}finally{X=c;x.restore()}Object.assign(L,{ok:1,r,w,h,ex:e,fy:f,x0,y0})}
    c.drawImage(L.e,0,0,L.w,L.h,L.x0+Math.round(e-L.ex),L.y0+Math.round(f-L.fy),L.w,L.h);c.restore()};
})();
/* ================= L'ENTRÉE (v2) : LES ÉGARÉS HISSÉS =================
   Un seul mouvement pour tous : une racine sort du pied du chef, prend l'égaré par la ceinture, dans le dos, et le ramène vers le tronc qui monte.
   Ceux de gauche viennent vers la droite, ceux de droite vers la gauche, du plus proche au plus loin ; personne ne croise personne, personne n'est tourné comme une image.
   Corps : EG, les égarés de la phase I ; poses couche, assis, pend. Tout est tenu par la ceinture, bras et jambes suivent avec du retard. */
(()=>{
  const GY=474,HANDPOS=RAM.HANDPOS;
  const {sm,cl,spl}=RAM.kit,{rz,sub,mx}=RAM.k2,cx=715;
  /* d : au sol [x,y,taille,pose] ; a : dans la masse [x,y,taille] et pose tenue ; m : tourné vers la droite */
  RAM.EGT=[
    {k:0,m:0,d:[452,500,.9,'couche'],a:[540,494,.84],p:{pend:.8,pit:1.2}},
    {k:3,m:1,d:[962,498,.9,'couche'],a:[898,494,.82],p:{pend:.8,pit:1.2}},
    {k:1,m:0,d:[540,484,.9,'assis'],a:[592,480,.84],p:{bow:.3,reach:.35}},
    {k:4,m:1,d:[868,486,.9,'couche'],a:[836,480,.82],p:{bow:.22,reach:.3}},
    {k:6,m:0,d:[640,486,.88,'couche'],a:[688,482,.86],p:{bow:.26,reach:.2}},
    {k:2,m:0,d:[498,468,.76,'couche'],a:[646,418,.72],p:{pend:.55,pit:.95}},
    {k:5,m:1,d:[914,468,.76,'assis'],a:[798,420,.74],p:{pend:.55,pit:.9}},
    {k:7,m:1,d:[806,470,.7,'couche'],a:[762,372,.6],p:{pend:.62,pit:1}},
    {k:8,m:0,d:[596,470,.7,'couche'],a:[666,376,.6],p:{pend:.62,pit:1}}];
  const RG=(()=>{const o=RAM.EGT.map((E,i)=>[Math.abs(E.d[0]-cx),i]).sort((a,b)=>a[0]-b[0]),r=[];o.forEach(([,i],n)=>r[i]=n/8);return r})();
  RAM.EGK={part:1.95,pas:1.35,dur:2.15,prise:[1.0,.08,.75]};   /* premier départ, écart du premier au dernier, durée d'un trajet, course des racines (départ, écart, durée) */
  const avance=(fu,i)=>cl((fu-RAM.EGK.part-RG[i]*RAM.EGK.pas)/RAM.EGK.dur),ST=[],POS=[];
  /* la pose à l'instant v (0 au sol, 1 dans la masse) */
  function posture(E,v){const lev=sm(v/.3),ar=sm((v-.68)/.32),o={couche:0,assis:0,pend:0,bow:0,reach:0};o[E.d[3]]=1-lev;for(const z in E.p)o[z]=(o[z]||0)+E.p[z]*ar;o.pend=Math.min(1,o.pend+lev*(1-ar));o.pit=mx(1.12,E.p.pit||1.12,ar);return o}
  function place(i,v){const E=RAM.EGT[i],[x0,y0,s0]=E.d,[x1,y1,s1]=E.a,s=mx(s0,s1,sm(v)),K=EG,b0=E._b0||(E._b0=K.ceinture(Object.assign({k:E.k,mir:E.m,t:0,calme:0},posture(E,0)))),b1=E._b1||(E._b1=K.ceinture(Object.assign({k:E.k,mir:E.m,t:0,calme:0},posture(E,1)))),
      A=[x0+b0[0]*s0,y0+b0[1]*s0],B=[x1+b1[0]*s1,y1+b1[1]*s1],u=sm((v-.08)/.92),e=u*u*(3-2*u)*.35+u*.65,h=sm(v/.34)*(1-sm((v-.6)/.4));
      /* hauteur : le sol sous lui, plus celle de la ceinture dans la pose du moment ; les pieds ne passent donc jamais sous terre */
      const by=v<=0?b0[1]:v>=1?b1[1]:K.ceinture(Object.assign({k:E.k,mir:E.m,t:0,calme:0},posture(E,v)))[1];
      return{s,x:mx(A[0],B[0],e),y:mx(y0,y1,Math.pow(e,1.15))+by*s-h*20,sol:mx(y0,Math.max(y1,y0-14),e),E}}
  /* balancement : un pendule tiré par la ceinture, bras et jambes chacun à leur rythme */
  function pendule(i,p,t){let s=ST[i];if(!s||t<s.t-.001||t-s.t>.3){s=ST[i]={t,x:p.x,y:p.y,a:0,va:0,b:0,vb:0,c:0,vc:0,v:0};return s}const dt=t-s.t;if(dt<=0)return s;const n=Math.ceil(dt/.012),h=dt/n,v=(p.x-s.x)/dt*(p.E.m?-1:1),T=cl(v/330,-.6,.95);s.x=p.x;s.y=p.y;s.t=t;s.v=v;
    for(let j=0;j<n;j++){s.va+=((T-s.a)*46-s.va*6.4)*h;s.a+=s.va*h;s.vb+=((T*1.25-s.b)*30-s.vb*4.2)*h;s.b+=s.vb*h;s.vc+=((T*.9-s.c)*38-s.vc*4.6)*h;s.c+=s.vc*h}return s}
  /* cuisson d'avance : pendant qu'il arrive, les pièces de la montée sont préparées une image sur deux, deux au plus à la fois ; rien ne se cuit pendant la montée */
  let CH={n:0,z:0,c:0};const VC=[0,.1,.16,.22,.3,.6,.78,.88,1],petit=document.createElement('canvas');petit.width=petit.height=2;const pc=petit.getContext('2d');
  function chauffe(t){if(LB.prep.actif())return;if(CH.t!=null&&t<CH.t)CH={n:0,z:0,c:0};CH.t=t;if(CH.z^=1)return;if(CH.n>=9*VC.length){if(CH.c!==true){const m=X.getTransform();pc.setTransform(m.a*.82,0,0,m.d*.82,0,0);CH.c=RAM.CB.chauffe(pc,CH.c|0)||(CH.c|0)+1}return}const X0=X;for(let j=0;j<3&&CH.n<9*VC.length;j++){const i=CH.n%9,v=VC[Math.floor(CH.n/9)],E=RAM.EGT[i],m0=EG.M.size,m=X0.getTransform();X=pc;pc.setTransform(m.a*.86,0,0,m.d*.86,0,0);HZ=E.h||0;EG.egare(Object.assign({id:'c'+i,k:E.k,mir:E.m,anc:1,t:t+(j+1)*1e-4,calme:0,spk:mx(.5,.62,sm(v)),eyes:1,swing:.35},posture(E,v)));HZ=0;X=X0;if(EG.M.size===m0)CH.n++;else break}}
  RAM.BOUCHE=[];RAM.eg=(i,q)=>{if(i===0&&q.arr)chauffe(q.t);const E=RAM.EGT[i],{t,f,fu,gather,split,rgm,Bt,eyes,rz:lv}=q,c=X,v=q.arr?0:f?avance(fu,i):gather>0?1:0,p=place(i,v);if(q.arr||f&&v<.05){p.y-=D2.ENT2.saut(i,t-S.cineT0)}const s=pendule(i,p,t),po=posture(E,v),prise=f?sm((fu-RAM.EGK.prise[0]-RAM.EGK.prise[1]*RG[i]*8-RAM.EGK.prise[2]+.1)/.25):v;
    const o=Object.assign({id:'c'+i,k:E.k,mir:E.m,anc:1,t,beat:Bt,mouth:Math.max(BRU.bouche(i,t),v>0&&v<1?.9*Math.sin(Math.min(1,v*1.3)*Math.PI):0,Bt*(1-split)*(v>=1?1:.15)),rage:rgm,spk:mx(.5,.62,sm(v)),eyes:Math.max(.12,v>0&&v<1?.45:0,v>=1||!f?eyes*(1-split*.8):eyes*.5),swing:s.a,swB:s.b,swJ:s.c,calme:v>=1?1:0},po);
    if(v>=1){o.pend=Math.max(0,(o.pend||0)-lv*.5);o.raise=lv;o.reach=((o.reach||0)*(.85+.15*Math.sin(t*2+i))+rgm*.25)*(1-lv)*(1-split*.7);o.swB=(.1+.07*Math.sin(t*1.5+i*1.7))+rgm*.12*Math.sin(t*7+i);o.swJ=.06*Math.sin(t*1.2+i)}
    /* l'à-coup de la prise : le dos se creuse quand la racine se tend */
    else if(prise>0&&v<.2)o.gon=3*Math.sin(prise*Math.PI);
    if(i===0)RAM.EGT.forEach((Z,n)=>{/* ombres au sol, toutes avant les corps : larges quand ils sont posés, courtes et pâles en l'air */const vn=q.arr?0:f?avance(fu,n):v,z=n?place(n,vn):p,u=cl((z.sol-z.y)/150);if(Z.a[1]<460&&vn>=1)return;HZ=0;el(z.x+(Z.m?12:-12)*(1-u),z.sol+3,(74-34*u)*z.s,(9-3*u)*z.s,'rgba(3,5,2,'+(.5-.28*u)*(1-split)+')')});
    if(v>=1)o.sv=1;HZ=E.h==null?E.h=Math.round(cl((.86-E.a[2])/.26)*15)/100:E.h;   /* brume fixe : elle fait partie de la cuisson, la faire glisser recuirait tout à chaque image */
    if(v>=1&&!split&&i>1&&i<7)o.sj=1;   /* dans la masse : la jambe du fond est cachée par les ronces, elle n'est pas tracée */
    c.save();c.translate(p.x,p.y);c.scale(p.s,p.s);const Q=EG.egare(o);HZ=0;
    /* la racine qui le tient : deux tours à la ceinture */
    if(prise>.02){const D=EG.N9[E.k],W=30.5*D.w,an=Q.an;c.save();if(E.m)c.scale(-1,1);c.rotate(an);c.translate(-25*D.w,2);c.lineCap='round';for(const [y,w,z]of[[-3,6.2,0],[4,5,.25]]){const g=sm((prise-z)/.75),a0=.05,a1=.05+g*3.05;if(g<=0)continue;for(const [col,lw,dy]of[['#17110c',w+2.4,1],['#4a3722',w,0],['#8d7248',w*.3,-w*.24]]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.ellipse(1.5*D.w,y+dy-3,W,6,.06,a0,a1);c.stroke()}}c.restore()}
    if(v>=1){const m=c.getTransform(),b=EG.ceinture(o),P=new DOMPoint((E.m?-1:1)*(Q.H[0]-15)-b[0],Q.H[1]+9-b[1]).matrixTransform(m),z=q.B0.inverse().transformPoint({x:P.x,y:P.y});RAM.BOUCHE[i]=[z.x,z.y,E.m?1:-1,p.s]}
    if(lv>.05&&v>=1){const m=c.getTransform(),b=EG.ceinture(o),h=Q.hn,d=EG.dirM(Q.en,Q.hn),P=new DOMPoint((E.m?-1:1)*(h[0]+d[0]*16)-b[0],h[1]+d[1]*16-b[1]).matrixTransform(m);POS[i]=q.B0.inverse().transformPoint({x:P.x,y:P.y});HANDPOS[i]=[POS[i].x,POS[i].y]}
    c.restore()};
  /* les racines : elles courent au sol du bâton vers chacun, les prennent, puis se retirent dans le tronc en les tirant */
  RAM.cordes=(fu,t,feetY)=>{const c=X,K=RAM.EGK;for(let n=8;n>=0;n--){const i=RG.indexOf(n/8),v=avance(fu,i),g=sm((fu-K.prise[0]-K.prise[1]*n)/K.prise[2]);if(g<=0||v>=1)continue;const p=place(i,v),sd=p.x<cx?-1:1,h0=mx(GY+1,Math.min(GY-20,p.y+16),sm(v*1.4)),S=[cx+sd*mx(sd<0?52:20,26,sm(v*2)),h0],e=[p.x-sd*4*p.s,p.y],T=sm(v/.14),L=Math.hypot(e[0]-S[0],e[1]-S[1]);
      const sag=mx(10,2,T),Q=spl([S,[mx(S[0],e[0],.3),mx(S[1],GY+2,1-T)+(1-T)*2-T*sag],[mx(S[0],e[0],.68),mx(mx(S[1],e[1],.68),GY+1,1-T)+Math.sin(t*3+i)*1.5*(1-T)],[mx(S[0],e[0],.93),mx(e[1],GY-6,(1-T)*.6)],e],8);
      if(L<14)continue;rz(c,sub(Q,g),0,0,{w:u=>mx(15,8,u)*(g<1?Math.min(1,(1-u)*6+.1):1),epi:g>=1?0:1,pas:7,le:7,sd:i,sap:.5*(1-v)});
      if(g<1){const z=sub(Q,g).pop();if(z)for(const [dx,s]of[[-7,5],[4,7],[11,4]]){c.fillStyle='#3a2c1a';c.beginPath();c.moveTo(z[0]+dx-s,GY+5);c.lineTo(z[0]+dx,GY+4-s*1.4);c.lineTo(z[0]+dx+s,GY+5);c.fill()}}}}
})();
