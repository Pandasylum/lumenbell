/* ================= MASSE, SORTS ET CONTRES DU CHEF (refonte du 21 déc. 2026) =================
   Entre dans D2 (38-p2-render.js) : mêmes instants, mêmes trajets, mêmes signatures ; seule la matière change. Une seule matière : la ronce d'écorce (NV.rz). */
(()=>{
  const K=NV.kit,{C,pi,st,spl,band,edge,grp,wf,bake,RM,WR,TB,sm,cl,Pd}=K;
  const R=['#0b0806','#1c130d','#3a291b','#6a4e30','#8a7049'],RF=['#080705','#120e0a','#211a12','#352a1c','#544530'],AM=['#3a1c08','#8a4a12','#d9831f','#ffc45a','#fff3c4'];
  NV.acc(R,0,.6);NV.acc(RF,0,.7);
  const OS=['#5a5338','#a89a70','#d9cfa6'];
  const mx=(a,b,u)=>a+(b-a)*u;
  /* épines : crochets en deux tons, posés de part et d'autre, couchés vers la pointe */
  function epi(c,Q,w,o){const n=Q.length-1,st0=o.pas||4,A=o.amb>.5?['#d9831f','#fff3c4']:o.back?[OS[0],OS[0]]:[OS[1],OS[2]];
    for(let i=o.de||2,z=0;i<n-1;i+=st0,z++){const p=Q[i],a=Q[i-1],b=Q[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,cx=dx/l,cy=dy/l,s=z%2?1:-1,nx=-cy*s,ny=cx*s,W=w(i/n)*.42,L=(o.le||12)*(.75+.35*((z*.618)%1)),
        x=p[0]+nx*W,y=p[1]+ny*W,tx=x+nx*L+cx*L*.75,ty=y+ny*L+cy*L*.75;
      c.fillStyle=A[0];c.beginPath();c.moveTo(x-cx*4.4,y-cy*4.4);c.quadraticCurveTo(x+nx*L*.62-cx*1.2,y+ny*L*.62-cy*1.2,tx,ty);c.quadraticCurveTo(x+nx*L*.4+cx*4,y+ny*L*.4+cy*4,x+cx*4.4,y+cy*4.4);c.fill();
      c.fillStyle=A[1];c.beginPath();c.moveTo(x-cx*3,y-cy*3);c.quadraticCurveTo(x+nx*L*.62-cx*1,y+ny*L*.62-cy*1,tx,ty);c.quadraticCurveTo(x+nx*L*.44+cx*1,y+ny*L*.44+cy*1,x+cx*.6,y+cy*.6);c.fill()}}
  /* la ronce : quatre tons selon la lumière, sillon, liseré de lune, épines, sève (o.sap), ambre du Veilleur (o.amb 0..1) */
  function rz(c,Q,w0,w1,o){o=o||{};if(Q.length<2)return;const pal=o.amb>.02?AM:o.back?RF:R,w=o.w||(u=>mx(w0,w1,Math.pow(u,o.p||.85))*(1+.05*Math.sin(u*17+(o.sd||0))));
    if(o.epi)epi(c,Q,w,o);
    band(c,Q,w,0,1,pal[1]);band(c,Q,w,.3,.62,pal[2]);band(c,Q,w,.56,.3,pal[3]);
    edge(c,Q,w,o.back?.16:.55,o.back?1:1.4);
    if(o.sap>.03)sv(c,Q,o.sap,o.sw||1.6)}
  const pl=(c,Q)=>{c.beginPath();Q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]))};
  const sv=(c,Q,a,w)=>{c.lineCap=c.lineJoin='round';pl(c,Q);c.strokeStyle='rgba(16,30,8,'+Math.min(1,a*1.2)+')';c.lineWidth=w+2.2;c.stroke();c.strokeStyle='rgba(185,207,90,'+Math.min(1,a)+')';c.lineWidth=w;c.stroke();if(a>.4){c.strokeStyle='rgba(243,255,200,'+(a-.4)*1.4+')';c.lineWidth=w*.4;c.stroke()}};
  /* l'ambre qui parcourt une ronce : trait plein, cœur clair, sans halo */
  const av=(c,Q,a,w)=>{if(a<=.02||Q.length<2)return;c.lineCap=c.lineJoin='round';pl(c,Q);c.strokeStyle='rgba(217,131,31,'+a+')';c.lineWidth=w;c.stroke();c.strokeStyle='rgba(255,196,90,'+a+')';c.lineWidth=w*.62;c.stroke();c.strokeStyle='rgba(255,247,216,'+a+')';c.lineWidth=w*.26;c.stroke()};
  const sub=(P,k)=>{if(k>=1)return P;const n=P.length-1,m=Math.max(0,k*n),i=Math.floor(m),r=P.slice(0,i+1);if(i<n)r.push([mx(P[i][0],P[i+1][0],m-i),mx(P[i][1],P[i+1][1],m-i)]);return r};
  NV.rz=rz;NV.k2={rz,sv,av,sub,mx,epi,R,RF,OS};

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
  const vs=(X,GY,k)=>{const cx=715,cy=GY-84;if(k<=0)return;X.save();X.globalCompositeOperation='source-atop';const cr=(dx,dy,rx,ry,col)=>{X.beginPath();X.rect(300,GY-330,860,360);X.ellipse(cx+dx,cy+dy,rx,ry,0,0,TAU);X.fillStyle=col;X.fill('evenodd')};
    cr(-40,-86,262,262,'rgba(5,10,9,'+.34*k+')');cr(-78,-132,282,280,'rgba(4,8,7,'+.28*k+')');const g=X.createLinearGradient(0,GY-40,0,GY+12);g.addColorStop(0,'rgba(3,6,4,0)');g.addColorStop(1,'rgba(3,6,4,'+.6*k+')');X.fillStyle=g;X.fillRect(380,GY-40,680,56);X.restore()};
  NV.mound=(k,t,rg)=>{if(!NV._v){NV._v=1;const v0=TRZ.volShade;TRZ.volShade=(X,G,k)=>NV.on?vs(X,G,k):v0(X,G,k)}if(k<=0)return;const c=X;
    if(k>.995)bake(c,'mound',[cx-300,TOP-26,600,260],backArt);
    else{/* elles poussent du sol vers lui, les plus lointaines d'abord */c.fillStyle='rgba(0,0,0,'+.42*k+')';c.beginPath();c.ellipse(cx,G+5,248*k,13*k,0,0,TAU);c.fill();c.save();c.translate(cx,G+12);c.scale(.55+.45*sm(k),Math.max(.01,sm(k*1.25-.25)));c.translate(-cx,-G-12);c.fillStyle='#0c0906';c.fill(SKIRT);c.restore();
      BACK.forEach((b,i)=>{const g=sm(k*1.7-i*.045);if(g<=.02)return;const L=b.P.length-1,P=sub(b.P.slice().reverse(),g);grp(c,[{P,w:u=>b.w(1-u*g)*Math.min(1,(1-u)*4+.06+.94*Math.pow(g,8))}],i<4?RF:R,{rim:i<4?.22:.5,rw:1.5,hi:0})})}
    if(rg>.04)BACK.slice(4).forEach((b,i)=>sv(c,b.P.slice(6,-6),rg*(.3+.5*beat(t-i*.07)),1.6))};
  /* rang de devant : il passe sur les corps et les tient */
  const FR=[[[-58,286],[-104,352],[-92,404],[-150,452],[-196,480],[-236,484]],[[40,288],[70,340],[52,398],[104,446],[150,482],[196,487]],[[-6,290],[-22,344],[8,396],[-24,446],[-62,484],[-104,490]],[[76,286],[128,344],[120,400],[176,446],[214,478],[250,481]]].map((P,i)=>({P:spl(P.map(p=>[cx+p[0],p[1]]),8),w0:[23,24,26,22][i],i}));
  const frW=(b,u)=>mx(b.w0,5,Math.pow(u,1.2))*(1+.06*Math.sin(u*15+b.i));
  const frontArt=c=>FR.forEach(b=>rz(c,b.P,0,0,{w:u=>frW(b,u),epi:1,pas:7,de:5,le:10}));
  NV.front=(k,t,rg)=>{const c=X;if(k<=.5)return;if(k>.995)bake(c,'front',[cx-300,TOP-20,600,262],frontArt);else FR.forEach((b,i)=>{const g=sm((k-.5)*2.2-i*.06);if(g>.03){const P=sub(b.P,g);rz(c,P,0,0,{w:u=>frW(b,u*g)*Math.min(1,(1-u)*5+.15*g),epi:1,pas:7,de:5,le:10})}});
    if(rg>.04)FR.forEach((b,i)=>sv(c,b.P.slice(4,-5),rg*(.35+.6*beat(t-i*.08)),1.8))};
  /* la greffe : les racines du tronc montent lui prendre la taille, se croisent sur la ceinture ; deux passent en travers */
  const GF0=[[-46,254,-120,346,17],[50,256,124,344,17],[-37,258,-86,352,20],[43,260,92,352,20],[-22,262,-50,360,22],[29,264,58,360,22],[4,263,2,366,24]].map(([a,y,b,z,w],i)=>({P:spl([[cx+a,y],[cx+a*1.06,y+20],[cx+mx(a,b,.5)+(i%2?3:-3),mx(y,z,.55)],[cx+b,z],[cx+b*1.18,z+26]],7),w:u=>w*(.42+.75*Math.sin(Math.min(1,u*1.05+.12)*Math.PI*.86))*Math.min(1,.06+(1-u)*3.2),i}));
  const GFX=[[[-60,300],[-30,302],[10,290],[44,270],[52,256]],[[66,308],[34,312],[-8,302],[-44,280],[-50,262]],[[-92,330],[-50,336],[0,330],[52,334],[96,322]]].map((P,i)=>({P:spl(P.map(p=>[cx+p[0],p[1]]),8),w:u=>[13,14,17][i]*(.3+.8*Math.sin(Math.min(1,u*.96+.1)*Math.PI*.92))*Math.min(1,.12+u*8,.12+(1-u)*8)}));
  const horn=[[[-88,330],[-122,316],[-134,276],15],[[-70,318],[-96,300],[-100,270],10],[[90,328],[126,316],[142,282],15],[[74,318],[98,304],[106,280],10]];
  const nestArt=c=>{c.fillStyle='#0b0805';c.beginPath();c.moveTo(cx-44,270);c.quadraticCurveTo(cx-62,310,cx-104,344);c.quadraticCurveTo(cx,316,cx+108,344);c.quadraticCurveTo(cx+70,320,cx+48,270);c.fill();
    for(const [a,b,e,w] of horn)rz(c,spl([[cx+a[0],a[1]],[cx+b[0],b[1]],[cx+e[0],e[1]]],9),w,1.2,{});
    GF0.forEach((b,i)=>rz(c,b.P,0,0,{w:b.w,sd:i,back:i<2}));GFX.forEach((b,i)=>rz(c,b.P,0,0,{w:b.w,sd:i+3}));
    for(const [x,y,l] of[[-74,336,15],[-62,339,22],[-50,340,13],[18,336,16],[30,337,24],[44,337,14],[80,330,12]]){st(c,'M'+(cx+x)+' '+(y-3)+'q3 '+l*.6+' -1 '+l,C.ma[2],4);st(c,'M'+(cx+x-1)+' '+(y-3)+'q2 '+l*.4+' 0 '+l*.7,C.ma[3],1.4)}};
  NV.collar=(k,t,rg)=>{const c=X;if(k>=.995)bake(c,'nest',[cx-190,232,380,170],nestArt);else{/* elles montent du tas, puis se croisent */GF0.forEach((b,i)=>{const g=sm(k*1.4-i*.05);if(g>.03)rz(c,sub(b.P.slice().reverse(),g),0,0,{w:u=>b.w(1-u*g)*Math.min(1,(1-u)*5+.12),back:i<2})});GFX.forEach((b,i)=>{const g=sm((k-.45)*2-i*.1);if(g>.03)rz(c,sub(b.P,g),0,0,{w:u=>b.w(u*g)*Math.min(1,(1-u)*5+.12)})});for(const [a,b,e,w] of horn){const g=sm((k-.4)*1.8);if(g>.05)rz(c,sub(spl([[cx+a[0],a[1]],[cx+b[0],b[1]],[cx+e[0],e[1]]],9),g),w*g,1.2,{})}}
    if(rg>.04)GF0.slice(2).forEach((b,i)=>sv(c,b.P.slice(3,-3),rg*(.3+.55*beat(t-i*.1)),1.6))};
  /* ---------- les trois ronces qui ceinturent la masse ---------- */
  const BDS=[[[492,462],[580,474],[690,456],[800,420],[872,402],[926,384]],[[520,380],[596,398],[690,436],[790,462],[868,466],[930,450]],[[566,344],[632,380],[712,392],[784,380],[832,352],[860,322]]].map(P=>{const Q=spl(P,8),n=Q.length-1;return Array.from({length:17},(_,j)=>{const m=j/16*n,i=Math.min(n-1,Math.floor(m)),f=m-i;return[mx(Q[i][0],Q[i+1][0],f),mx(Q[i][1],Q[i+1][1],f)]})});
  NV.bindPts=i=>BDS[i].map(p=>p.slice());
  const fin=Q=>spl(Q,3),bw=(i)=>u=>(16.5-i*1.6)*(.45+.6*Math.sin(Math.min(1,Math.max(0,u))*Math.PI*.94+.1))*Math.min(1,.14+u*9,.14+(1-u)*9)*(1+.06*Math.sin(u*21));
  /* une seconde tige, plus fine, s'enroule autour de la première */
  const vr=(Q,i)=>Q.map((p,j)=>[p[0],p[1]+Math.sin(j*.34+i*2)*11]);
  const bindArt=(Q,i,w)=>c=>{const F=fin(Q);rz(c,vr(F,i),0,0,{w:u=>w(u)*.42,back:1});rz(c,F,0,0,{w,epi:1,pas:5,le:15,sd:i})};
  NV.binds=(g,t,rg,Bs)=>{if(g<=0)return;const c=X;BDS.forEach((Q0,i)=>{const s=Bs?Bs(i):{},cut=s.cut||0,gr=(s.grow==null?1:s.grow)*g,w=bw(i);
      if(cut<=0){if(gr>=.999){bake(c,'bind'+i,[470,310-i*0,490,190],bindArt(Q0,i,w));if(rg>.04)sv(c,fin(Q0).slice(3,-3),rg*(.35+.55*beat(t-i*.1)),1.8)}
        else if(gr>.03){const F=sub(fin(Q0),gr),wg=u=>w(u*gr)*Math.min(1,(1-u)*6+.12);rz(c,vr(F,i),0,0,{w:u=>wg(u)*.42,back:1});rz(c,F,0,0,{w:wg,epi:1,pas:5,le:15,sd:i})}}
      else{/* rompue : chaque bout part en arrière, s'enroule et retombe */const e=E3(cut),al=1;for(const sd of[0,1]){const H=(sd?Q0.slice(8).reverse():Q0.slice(0,9)),L=[];let a=null,p=H[0].slice();L.push(p.slice());const dir=sd?-1:1;
            for(let j=1;j<H.length;j++){const u=j/8,dx=H[j][0]-H[j-1][0],dy=H[j][1]-H[j-1][1],l=Math.hypot(dx,dy),a0=Math.atan2(dy,dx),b=dir*(-1.9*Math.sin(Math.min(1,cut*1.6)*Math.PI)*u*u+e*(.5+1.5*u)*.62+Math.sin(cut*16-u*4)*(1-cut)*.5*u);p=[p[0]+Math.cos(a0+b)*l,Math.min(G+4,p[1]+Math.sin(a0+b)*l)];L.push(p.slice())}
            const F=fin(L);rz(c,F,0,0,{w:u=>w(sd?1-u/2:u/2),epi:1,pas:5,le:15});const z=F[F.length-1],y=F[F.length-3],an=Math.atan2(z[1]-y[1],z[0]-y[0]);c.save();c.translate(z[0],z[1]);c.rotate(an);for(const [q,m] of[[-5,9],[0,14],[5,8]]){c.fillStyle=q?OS[1]:OS[2];c.beginPath();c.moveTo(-3,q-3);c.lineTo(m,q*1.3);c.lineTo(-3,q+3);c.fill()}c.restore()}}
      if(s.amb>0&&cut<.25){const F=fin(Q0),n=Math.min(1,s.amb),f=1-cl((s.amb-1)/.6);av(c,sub(F,n),Math.max(f,cut>0?0:.75),8-i);if(n<1){const h=sub(F,n).pop();NV.flame2(c,h[0],h[1]+4,24,-Math.PI/2+.35,1,t)}}})};

  /* ---------- le fouet : une ronce de longueur tenue, elle pend du bâton, passe par-dessus et claque ---------- */
  NV.lash=(c,top,L,t,rg)=>{const D=L.d||[0];if(S.cfx&&S.cfx.kind==='fouet'&&t>=S.cfx.t0)return;const N=34,r=L.r;if(r<.04)return;
    let d=1e9;for(const x of D)if(x>-.3&&x<.42)d=Math.abs(x)<Math.abs(d)||d>.42?x:d;const last=D[D.length-1],hold=last>=0&&S.mode==='play'&&!S.th.some(x=>x.k==='fouet'&&x.res==='miss');
    const mk=(d,z)=>{const q=d>.42?0:d<-.3?0:d<0?cl((d+.3)/.3):hold&&d===last?1:1-sm(d/.4),dir=d<0,tg=L.tgt,dx=tg[0]-top[0],dy=tg[1]-top[1],dist=Math.hypot(dx,dy),th=Math.atan2(dy,dx)-(dy>=0||dx<0?TAU*(Math.atan2(dy,dx)>0?1:0):0),P=[[top[0],top[1]]],A=[];
      const ln=mx(230*sm(r*1.1),dist*1.03,sm(q*1.25));let p=top.slice();
      for(let i=0;i<N;i++){const s=(i+.5)/N,rest=-.5+1.75*s+.16*Math.sin(t*2.6-s*5)*s+.9*s*s,hit=th+.55*(.5-s)+(dir?0:.35*Math.sin(d*38-s*7)*Math.exp(-Math.max(0,d)*7)*s),w=dir?sm(q*2-s):sm(q*1.5-(1-s)*.3),a=mx(rest,hit,w);p=[p[0]+Math.cos(a)*ln/N,p[1]+Math.sin(a)*ln/N];P.push(p)}
      const k=q>.7?sm((q-.7)/.3):0,ex=tg[0]-p[0],ey=tg[1]-p[1];if(k>0)for(let i=1;i<=N;i++){const s=i/N;P[i]=[P[i][0]+ex*s*k,P[i][1]+ey*s*k]}return P};
    if(d>-.14&&d<.05){for(const [e,a] of[[.045,.16],[.022,.3]]){const Q=mk(d-e);c.save();c.globalAlpha*=a;band(c,Q,u=>13-9*u,0,1,R[3]);c.restore()}}
    const Q=mk(d>1e8?-9:d);rz(c,Q,15,4,{epi:1,pas:4,de:3,le:12,sap:rg>.3?rg*.8:0});
    const e=Q[N],b=Q[N-2],an=Math.atan2(e[1]-b[1],e[0]-b[0]);c.save();c.translate(e[0],e[1]);c.rotate(an);c.fillStyle=OS[1];c.beginPath();c.moveTo(-6,-5);c.quadraticCurveTo(8,-5,20,0);c.quadraticCurveTo(8,4,-6,5);c.fill();c.fillStyle=OS[2];c.beginPath();c.moveTo(-5,-4);c.quadraticCurveTo(8,-4,20,0);c.lineTo(-4,0);c.fill();c.restore()};
  NV.whip2=(c,Q,amb)=>{if(Q.length<2)return;const F=spl(Q,2);rz(c,F,15,4.5,{epi:1,pas:4,de:3,le:12,amb:amb>=1?Math.min(1,amb-1)>.5?1:0:0});
    if(amb>0&&amb<1){const n=F.length,i1=Math.round((n-1)*(1-amb));av(c,F.slice(i1),.85,6)}else if(amb>=1)av(c,F,Math.min(1,amb-1),4.5);
    const e=F[F.length-1],b=F[F.length-3]||F[0],an=Math.atan2(e[1]-b[1],e[0]-b[0]);c.save();c.translate(e[0],e[1]);c.rotate(an);c.fillStyle=amb>=1?'#ffe08a':OS[2];c.beginPath();c.moveTo(-6,-5);c.quadraticCurveTo(8,-5,20,0);c.quadraticCurveTo(8,4,-6,5);c.fill();c.restore()};
  /* « Le fouet rendu » : la ronce reste celle du bâton ; prise dans la garde, l'ambre la remonte, elle s'arrache et lui claque au visage */
  {const r0=CTR2.fouet.rope;CTR2.fouet.rope=u=>{if(!NV.on||!NV.CR)return r0(u);const Z=CT2.fouet,B=NV.CR.top,H0=[VX+92,VY-60],F=[NV.CR.head[0]-6,NV.CR.head[1]-26];let e,m;
      if(u<Z.up[0]){const tr=Math.sin(u*70)*2*pg(u,Z.amb[0],Z.up[0]);e=[H0[0]+tr,H0[1]];m=[(B[0]+H0[0])/2+30,(B[1]+H0[1])/2+80]}
      else if(u<Z.hit){const q=Math.pow(pg(u,Z.up[0],Z.hit),1.7);e=bz2(H0,[210,40],F,q);m=L2([(B[0]+H0[0])/2+30,(B[1]+H0[1])/2+80],[B[0]-190,B[1]-70],Math.min(1,q*1.3))}
      else{const q=ez(pg(u,Z.hit,Z.fall[1]));e=L2(F,[B[0]-46,B[1]+190],q);m=L2([B[0]-150,B[1]+10],[B[0]-60,B[1]+60],q)}
      const Q=[];for(let j=0;j<=22;j++)Q.push(bz2(B,m,e,j/22));const ret=pg(u,Z.fall[1],Z.fall[1]+.5);return sub(Q,1-ret).length<2?Q.slice(0,2):sub(Q,Math.max(.06,1-ret))}}

  /* ---------- la racine jetée par un égaré, et la gerbe sous la garde ---------- */
  NV.ronceJet=(src,tgt,d,seed)=>{if(d<-1||d>.35)return;const c=X,u=cl((d+.75)/.75),e=u*(.55+.45*u),ret=d>0?sm(d/.3):0,mid=[lerp(src[0],tgt[0],.5),Math.min(src[1],tgt[1])-70];
    if(d<-.7){/* elle sort de la main, en boucles */const g=sm((d+1)/.3),Q=[];for(let j=0;j<=18;j++){const v=j/18*g,a=-1.2-v*8.5,r=26*v;Q.push([src[0]-4+Math.cos(a)*r,src[1]-8+Math.sin(a)*r*.8])}rz(c,Q,11*g+2,2,{epi:1,pas:4,le:8*g});return}
    const Q=[],n=34;for(let j=0;j<=n;j++){const v=lerp(ret,1,j/n)*e,p=bz2(src,mid,tgt,v),k=j/n,w=Math.sin(k*13-d*30)*9*Math.sin(k*Math.PI)*(1-u*.65);Q.push([p[0]+w*.25,p[1]+w])}
    const w=k=>mx(17,7,k)*(1-ret*.6)*(k>.9?1.25:1);
    if(u<1){c.save();c.globalAlpha=.22;band(c,Q.slice(-12).map(p=>[p[0]+16,p[1]-6]),k=>12*k,0,1,R[3]);c.restore()}
    rz(c,Q,0,0,{w,epi:1,pas:4,de:3,le:13});
    /* la tête : trois griffes qui s'ouvrent en vol et se ferment sur la garde */
    const h=Q[n],b=Q[n-2],an=Math.atan2(h[1]-b[1],h[0]-b[0]),op=.75*Math.sin(cl(u*1.02)*Math.PI*.8)+.18,s=1-ret*.7;c.save();c.translate(h[0],h[1]);c.rotate(an);c.scale(s,s);
    for(const k of[-1,1,0]){c.save();c.rotate(k*op);c.fillStyle=k?OS[1]:OS[2];c.beginPath();c.moveTo(-5,-4.5);c.quadraticCurveTo(14,-6+k*5,27,k*-7);c.quadraticCurveTo(13,4+k*3,-5,4.5);c.fill();c.restore()}c.restore()};
  /* pointe de racine : racine conique, vrillée, plantée dans une motte */
  NV.spike2=(c,x,y,h,w,lean,amb)=>{if(h<2)return;const P=[];for(let j=0;j<=14;j++){const v=j/14;P.push([x+lean*h*v*v*1.3+Math.sin(v*5)*w*.16*(1-v),y+2-h*v])}
    const W=u=>w*2.1*Math.pow(1-u,.8)+.8;band(c,P,W,0,1,R[1]);band(c,P,W,.24,.7,R[2]);band(c,P,W,.5,.36,R[3]);band(c,P,W,.68,.12,R[4]);
    c.strokeStyle='rgba(6,4,2,.5)';c.lineWidth=1.4;for(let j=2;j<11;j+=3){const p=P[j],q=W(j/14)/2;c.beginPath();c.moveTo(p[0]-q*.9,p[1]+2);c.quadraticCurveTo(p[0],p[1]-5,p[0]+q*.8,p[1]-7);c.stroke()}
    edge(c,P,W,.5,1.3);if(amb>0)av(c,sub(P,amb),amb,3.4);const s=Math.min(1,h/30);for(const [k,r] of[[-1,.8],[1,.7],[-.3,.5]]){c.fillStyle=k<0?'#2e2a1c':'#1c1a10';c.beginPath();c.moveTo(x+k*w*1.5-7*r*s,y+4);c.lineTo(x+k*w*1.3-2,y-7*r*s);c.lineTo(x+k*w*1.3+8*r*s,y+4);c.fill()}};
  NV.spike=(x,y,u,s,seed)=>{if(u<=0||u>=.34)return;const g=E3(u/.08)*(1-sm((u-.14)/.2)),c=X;el(x,y+3,34*s*g,6*s,'rgba(0,0,0,.4)');for(const [i,k,l] of[[0,-1.3,.62],[3,1.4,.55],[1,-.45,1.05],[2,.5,.92]])NV.spike2(c,x+k*13*s,y+2,(66+RN(seed+i)*34)*l*g*s,7*s,k*.32+.04,0)};
  /* ses pieds : le sol se soulève et se retend avant un coup */
  NV.tellRoots=(k,t)=>{if(k<=0)return;for(let i=0;i<5;i++){const x0=-196+i*64+(i>2?60:0),w=52+RN(i)*20,up=k*(20+RN(i+3)*18)*(.92+.08*Math.sin(t*34+i)),P=[];for(let j=0;j<=14;j++){const v=j/14;P.push([x0+v*w,4-Math.sin(v*Math.PI)*up])}rz(X,P,0,0,{w:u=>3+9*Math.sin(u*Math.PI),sap:.25+.55*k})}};

  /* échardes d'ambre : bois effilé allumé, qui tourne et se pointe vers lui avant de tomber */
  NV.ecl=(c,p,an,len,d,al)=>{if(d._a==null)d._a=an;let e=an-d._a;while(e>Math.PI)e-=TAU;while(e<-Math.PI)e+=TAU;d._a+=e*.3;const s=d.sz,L=(len<5?12:len*1.25+5)*s,w=(len>15?2.6:3.6)*s;c.save();c.globalAlpha*=al;c.translate(p[0],p[1]);c.rotate(d._a);
    c.fillStyle='#c9701c';c.beginPath();c.moveTo(6*s,0);c.quadraticCurveTo(-L*.2,-w*1.5,-L*1.5,0);c.quadraticCurveTo(-L*.2,w*1.5,6*s,0);c.fill();c.fillStyle='#ffc45a';c.beginPath();c.moveTo(6*s,0);c.quadraticCurveTo(-L*.1,-w,-L,0);c.quadraticCurveTo(-L*.1,w*.8,6*s,0);c.fill();c.fillStyle='#fff7d8';c.beginPath();c.moveTo(6*s,0);c.quadraticCurveTo(0,-w*.7,-L*.5,-w*.1);c.quadraticCurveTo(0,w*.2,6*s,0);c.fill();c.restore()};

  /* ---------- la boule : une pelote de ronces pleine, qui roule ; la chaîne est une liane tressée ---------- */
  const TOUR=[];for(let i=0;i<11;i++){const a=i*2.4,b=.35+((i*.618)%1)*1.1;TOUR.push([a,b])}
  const ballArt=c=>{c.fillStyle='#0b0806';c.beginPath();c.arc(0,0,36,0,TAU);c.fill();
    /* brins : grands cercles d'une sphère, ceux de l'arrière d'abord */
    TOUR.forEach(([a,b],i)=>{const P=[];for(let j=0;j<=20;j++){const v=-1.45+2.9*j/20,x=Math.sin(v),y=Math.cos(v)*Math.cos(b),X1=x*34,Y1=y*34*(i%2?1:-1);P.push([X1*Math.cos(a)-Y1*Math.sin(a),X1*Math.sin(a)+Y1*Math.cos(a)])}
      grp(c,[{P,w:u=>4+8*Math.sin(u*Math.PI)}],i<4?RF:R,{hi:i<4?0:1})});
    for(let i=0;i<9;i++){const a=i*.698+Math.sin(i*2.7)*.2,r=32,x=Math.cos(a)*r,y=Math.sin(a)*r,L=8+(i*5%7)*1.7;c.save();c.translate(x,y);c.rotate(a+.5);c.fillStyle=OS[0];c.beginPath();c.moveTo(-3,-4.6);c.quadraticCurveTo(L*.5,-3.5,L,1);c.quadraticCurveTo(L*.4,4,-3,4.6);c.fill();c.fillStyle=OS[2];c.beginPath();c.moveTo(-3,-4.6);c.quadraticCurveTo(L*.5,-3.5,L,1);c.lineTo(-2,-.4);c.fill();c.restore()}
    for(let i=0;i<6;i++){const a=i*1.1+.4,r=13+(i%3)*7,x=Math.cos(a)*r,y=Math.sin(a)*r;c.fillStyle=OS[0];c.beginPath();c.moveTo(x-4,y+2);c.lineTo(x+2,y-8);c.lineTo(x+4,y+3);c.fill();c.fillStyle=OS[2];c.beginPath();c.moveTo(x-1,y);c.lineTo(x+2,y-8);c.lineTo(x+4,y+3);c.fill()}};
  NV.ballDraw=(x,y,r,rot,t)=>{if(r<1)return;const c=X,k=r/36,yy=y-r;if(y>GY-90){c.fillStyle='rgba(0,0,0,.42)';c.beginPath();c.ellipse(x+5,GY+3,r*1.05,r*.2,0,0,TAU);c.fill()}
    c.save();c.translate(x,yy);c.save();c.rotate(rot);c.scale(k,k);bake(c,'ball',[-56,-56,112,112],ballArt);c.restore();
    /* la lumière ne tourne pas : ombre en bas à gauche, liseré de lune en haut à droite */
    c.beginPath();c.arc(0,0,r*1.02,0,TAU);c.clip();c.fillStyle='rgba(4,5,4,.5)';c.beginPath();c.arc(0,0,r*1.1,0,TAU);c.arc(r*.34,-r*.42,r*1.08,0,TAU,true);c.fill();c.restore();
    c.strokeStyle=RM(.7);c.lineWidth=2;c.beginPath();c.arc(x,yy,r*.99,-1.5,.15);c.stroke();sv(c,[[x-r*.3,yy-r*.1],[x-r*.05,yy+r*.12],[x+r*.16,yy-r*.14],[x+r*.4,yy+.02*r]],.45+.4*beat(t),2)};
  /* il la fait tourner au bout de sa liane avant de la lancer (l'élan revient à la tête du bâton quand elle part) */
  NV.orb=(B,u)=>{const tm=P2.boule.pass[0][0]-.6;if(!B.air||u>=tm)return B;const k=sm(u/.7)*(1-sm((u-tm+.3)/.3)),a=1.2+u*u*3.4+u*2;return Object.assign({},B,{p:[B.p[0]+Math.cos(a)*78*k,B.p[1]+(74+Math.sin(a)*40)*k],tether:1})};
  IDLE.gd=0;for(const k in PO)PO[k].gd=0;
  NV.PO={raise:Object.assign({},PO.raise,{eN:[-108,-112],hN:[-92,-176],sa:-.92,gd:1,hd:-.02}),twirl:Object.assign({},PO.twirl,{eN:[-104,-104],hN:[-92,-160],sa:-2.05,gd:1}),lift:Object.assign({},PO.lift,{gd:1})};
  /* chaîne : deux brins tressés, nœuds réguliers */
  NV.chain=(c,Q,al,run)=>{const F=spl(Q,2),n=F.length-1;const tw=s=>F.map((p,i)=>{const a=F[Math.max(0,i-1)],b=F[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=Math.sin(i*1.15+(run||0))*3.4*s;return[p[0]-dy/l*w,p[1]+dx/l*w]});
    rz(c,tw(1),7.5,6,{back:1,nu:1});rz(c,tw(-1),7.5,6,{nu:1});if(al>.3)for(let i=6;i<n-2;i+=9)sv(c,F.slice(i,i+3),al*.8,1.4)};

  /* ---------- racines d'ambre qui le lient (rages, ultime) ---------- */
  NV.bindRoots=(cxC,gy,ch,u,t0s,fade)=>{if(fade<=0)return;const c=X;t0s.forEach((b0,i)=>{const d=u-b0;if(d<0)return;const sd=i%2?1:-1,q=E3(clp(d/.34,0,1)),P=[],N=40;
      for(let j=0;j<=N;j++){const s=j/N,a=(sd<0?Math.PI:0)+sd*s*Math.PI*2.2,r=lerp(168-i*8,58,Math.pow(s,.8));P.push(s<.14?L2([cxC+sd*(196+i*10),gy+2],[cxC+Math.cos(a)*r,lerp(gy-6,ch[1]-70-i*16,s)+Math.sin(a)*r*.2],s/.14):[cxC+Math.cos(a)*r,lerp(gy-6,ch[1]-70-i*16,s)+Math.sin(a)*r*.2])}
      const Q=sub(P,q);c.save();c.globalAlpha*=fade;rz(c,Q,0,0,{w:k=>(15-9*k*q)*Math.min(1,(1-k)*7+.2),amb:1,epi:1,pas:5,le:9,nu:1});c.restore();
      if(d<.45){const b=P[0];hitStar(c,[b[0],b[1]-8],d,60);eclats(c,b[0],b[1]-4,d,12,[AMB[2],AMB[1],BK[2]],260,30+i,gy+4)}})};
  /* flamme de la bougie : langues courbes, quatre tons d'ambre, elle penche avec sa course */
  NV.flame2=(c,x,y,h,an,al,t)=>{if(h<1||al<=0)return;const T=t==null?S.t0t||gt:t,l=((an==null?-Math.PI/2:an)+Math.PI/2);c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(l);
    for(const [k,col,o] of[[1,'#c9701c',0],[.74,'#ffae2a',.7],[.48,'#ffe08a',1.3],[.24,'#fffbea',2]]){const w=h*.34*k,H=h*(.35+.65*k),s=Math.sin(T*19+o)*w*.5,s2=Math.sin(T*13+o+1)*w*.3;c.fillStyle=col;c.beginPath();c.moveTo(-w*.55,0);c.bezierCurveTo(-w*1.25,-H*.28,-w*.5+s2,-H*.5,s,-H);c.bezierCurveTo(w*.5+s2,-H*.62,w*1.3,-H*.34,w*.55,0);c.quadraticCurveTo(0,w*.55,-w*.55,0);c.fill()}
    if(h>12){const v=(T*2.1)%1;c.fillStyle='rgba(255,174,42,'+(1-v)+')';c.beginPath();c.ellipse(Math.sin(T*7)*h*.2,-h*(1+v*.6),h*.06*(1-v)+.6,h*.12*(1-v)+.6,0,0,TAU);c.fill()}c.restore()};
  /* feuilles de la branche : deux tons, elles planent en tournant */
  NV.leafRain=(c,x,y,d,n,seed)=>{if(d<0||d>1.6)return;const r=rndS(seed*131+7);for(let i=0;i<n;i++){const vx=(r()-.6)*90,tt=d-r()*.3,k=.5+r();if(tt<0)continue;const px=x+vx*tt+Math.sin(tt*5+i)*14,py=y+40*tt+150*tt*tt*k;if(py>GY+8)continue;const f=Math.cos(tt*7+i*2);
      c.save();c.globalAlpha*=1-pg(d,1.1,1.6);c.translate(px,py);c.rotate(Math.sin(tt*5+i)*.9+i);c.scale(1,.35+.65*Math.abs(f));c.fillStyle=i%3?'#24331f':'#3a2b19';c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(-1,-6,9,0);c.quadraticCurveTo(-1,6,-8,0);c.fill();c.fillStyle=i%3?(f>0?'#4f6b3a':'#3d5630'):'#5a4126';c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(-1,-6,9,0);c.closePath();c.fill();c.restore()}};

  /* ---------- rage 1 : les quatre bras-racines ---------- */
  NV.armQ=(c,a,i,u,sap,amb,fall,t)=>{if(u<=0)return;const E=[VX+a.E,GY+2],back=i%2===1,N=30,full=[];for(let j=0;j<=N;j++)full.push(bz2(a.S,a.C,E,j/N));
    const W=k=>mx(46,15,Math.pow(k,.9))*(1+.05*Math.sin(k*19+i*2));
    if(fall>0){const al=1-RGp(fall,.5,.95);if(al<=0)return;c.save();c.globalAlpha*=al;[full.slice(0,16),full.slice(15)].forEach((H,k)=>{const p0=H[k?0:H.length-1];c.save();c.translate(0,520*fall*fall*(k?1:.7));c.translate(p0[0],p0[1]);c.rotate((k?-1:1)*(.6+i*.1)*fall);c.translate(-p0[0],-p0[1]);rz(c,H,0,0,{w:v=>W(k?.5+v/2:v/2),back,epi:1,pas:3,le:15,amb:amb>.6?1:0});
          for(const [z,m] of[[-8,12],[0,20],[8,11],[14,7],[-14,8]]){const h=H[k?1:H.length-2],an=Math.atan2(p0[1]-h[1],p0[0]-h[0]);c.save();c.translate(p0[0],p0[1]);c.rotate(an);c.fillStyle=z%16?'#8f8662':'#d9cfa6';c.beginPath();c.moveTo(-4,z-4);c.lineTo(m,z);c.lineTo(-4,z+4);c.fill();c.restore()}c.restore()});c.restore();return}
    const tr=Math.sin(t*30+i)*1.1*(u>=1?1:0);let Q=sub(full,u).map((q,j,A)=>[q[0]+tr*j/A.length,q[1]]);if(u<.98){/* en l'air, la pointe se recourbe comme un doigt qui vise */const n=Q.length-1,h=Q[n],b=Q[Math.max(0,n-2)],an=Math.atan2(h[1]-b[1],h[0]-b[0]),cu=(1-u)*1.5;Q=Q.concat([1,2,3].map(z=>[h[0]+Math.cos(an+cu*z*.4)*11*z,h[1]+Math.sin(an+cu*z*.4)*11*z]))}
    if(u>=.98)el(E[0],GY+4,50,7,'rgba(3,5,2,.55)');
    /* il sort du tas : un creux, la racine y plonge, trois autres la serrent au départ */
    const dx=full[3][0]-full[0][0],dy=full[3][1]-full[0][1],dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl;Q=[[full[0][0]-ux*34+uy*6,full[0][1]-uy*34-ux*6],[full[0][0]-ux*17+uy*2,full[0][1]-uy*17-ux*2]].concat(Q);
    c.save();c.translate(full[0][0]-ux*6,full[0][1]-uy*6);c.rotate(Math.atan2(uy,ux)+Math.PI/2);c.fillStyle='rgba(5,4,2,.8)';c.beginPath();c.ellipse(0,0,34,17,0,0,TAU);c.fill();c.restore();
    rz(c,Q,0,0,{w:k=>(u>=.98?W(k):W(k*u)*Math.min(1,(1-k)*5+.08))*Math.min(1,.12+k*11*Math.max(.35,u)),back,epi:1,pas:4,de:6,le:15,amb:amb>.75?1:0,sap:0});
    for(let z=0;z<3;z++){const o=[4,17,-9][z],s=z%2?1:-1,b=[full[0][0]+ux*o,full[0][1]+uy*o],nx=-uy,ny=ux,g=Math.min(1,u*3),h=25-z*3;rz(c,spl([[b[0]-nx*s*h-ux*20,b[1]-ny*s*h-uy*20],[b[0]-nx*s*h*.8,b[1]-ny*s*h*.8],[b[0]+ux*7,b[1]+uy*7],[b[0]+nx*s*h*.8*g,b[1]+ny*s*h*.8*g],[b[0]+nx*s*h*g-ux*16,b[1]+ny*s*h*g-uy*16]],5),0,0,{w:k=>3+9*Math.sin(Math.min(1,k*.9+.08)*Math.PI),back,nu:1})}
    if(sap>.03){const F=Q.slice(4).map((q,j)=>[q[0]+Math.sin(j*1.9)*3,q[1]+Math.cos(j*1.4)*3]);sv(c,sub(F,u<.72?.25+u*.8:.85+.15*(u-.72)/.28).slice(1),sap,3)}
    if(amb>0&&amb<=.75)av(c,sub(Q,amb/.75),amb,9);
    if(u>=.98){const e=[E[0]+tr,E[1]];for(const k of[-1.2,1.2,-.4,.6])rz(c,spl([[e[0]+k*3,e[1]-10],[e[0]+k*22,e[1]-9],[e[0]+k*36,e[1]+1],[e[0]+k*46,e[1]+8]],5),13,2.4,{back,nu:1,amb:amb>.75?1:0});
      const r=rndS(31+i*7);for(let k=0;k<6;k++){const x=e[0]+(k-2.5)*15+(r()-.5)*8,y=GY+6+r()*3,s=4+r()*5;P(c,[[x-s,y+2],[x-s*.3,y-s*.9],[x+s*.7,y-s*.5],[x+s,y+2]],RACINE_FX.terre[1]);P(c,[[x-s*.3,y-s*.9],[x+s*.7,y-s*.5],[x+s*.2,y-s*.1]],RACINE_FX.terre[2])}}};
  /* gland de rage 2 : cupule d'écailles, coque lisse à trois tons, fente de sève */
  const acArt=c=>{pi(c,'M-15 -4C-16 14 -9 26 0 33C9 26 16 14 15 -4Z','#4a3420',[['M-15 -4C-16 14 -9 26 0 33C-3 22 -4 8 -2 -4Z','#2a1c10'],['M2 -4C4 8 5 18 2 28C10 20 13 8 12 -4Z','#7a5a34'],['M6 -3C8 6 8 12 6 20C10 14 11 6 10 -3Z','#b08a52']],TB);
    pi(c,'M-19 -3C-20 -15 -10 -21 0 -21C10 -21 20 -15 19 -3C10 3 -10 3 -19 -3Z',R[1],null);for(let j=0;j<3;j++)for(let i=-3+(j>1);i<=3-(j>1);i++){const x=i*5.6+(j%2?2.8:0)*(j>1?0:1),y=-3-j*6;if(Math.abs(x)>18)continue;pi(c,'M'+(x-3.6)+' '+(y-3)+'Q'+x+' '+(y-7)+' '+(x+3.6)+' '+(y-3)+'L'+x+' '+(y+4)+'Z',R[x>4?3:2],[['M'+(x-1)+' '+(y-5)+'L'+(x+3.6)+' '+(y-3)+'L'+x+' '+(y+1)+'Z',R[x>4?4:3]]])}
    st(c,'M0 -21C1 -26 4 -29 8 -31',R[2],4.4);st(c,'M1 -22C2 -26 5 -29 8 -31',R[4],1.2);st(c,'M12 -17C18 -13 20 -8 19 -3C17 10 11 22 2 31',RM(.6),1.5)};
  NV.acornQ=(c,x,y,s,rot,sap)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s*.84,s*.84);bake(c,'acorn',[-28,-40,56,80],acArt);if(sap>.03)sv(c,[[-3,3],[3,10],[-2,16],[1,25]],sap,2);c.restore()};

  /* ---------- la chute : le bâton lui échappe, bascule et se couche devant lui (longueur gardée) ; l'andouiller brisé ---------- */
  NV.staffFall=(c,h,q,t)=>{const e=q*q,a=lerp(-1.9,-Math.PI+.02,e),b=[h[0]+10+118*sm(q),mx(h[1]+100,-7,sm(q*1.5))];b[1]=Math.min(-7,b[1]);NV.staff(c,b,a,t,0,q<1?.5*Math.sin(q*9):0,0)};
  const tineArt=c=>{grp(c,[{P:spl([[0,0],[24,-12],[62,-6]],8),w:wf(17,1.4,.8)},{P:spl([[26,-10],[40,-18],[47,-36]],7),w:wf(9,1.2,.8)}],C.os,{rim:.6});for(const [a,b,d] of[[0,-6,8],[0,0,11],[0,6,7]]){c.fillStyle='#f4ecc8';c.beginPath();c.moveTo(3,b-3);c.lineTo(-d,b);c.lineTo(3,b+3);c.fill()}st(c,'M10 -2C14 8 13 14 15 22',C.ma[2],3.4)};
  NV.tine=(c,x,y,a,s)=>{X=c;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);bake(c,'tine',[-16,-46,92,76],tineArt);c.restore()};
})();
