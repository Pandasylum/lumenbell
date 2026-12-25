/* ---------- Sorts, contres et rage 1 du chef (C3, phase II) : fouet, racine jetée, boule, glands, matière des contres, bras-racines, vortex. Planche validée docs/planches/c3-chef-ramures.html.
   Mêmes trajets et mêmes instants qu'avant : ils viennent de 38-p2-render.js et de P2 (06-tables.js). Dessin seul. ---------- */
(()=>{
  const {bake,pi,st,spl,band,edge,grp,RM,TB,sm,cl}=RAM.kit,{rz,sv,av,sub,mx,R,RF,OS}=RAM.k2,GY=474,E3=ez,L2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  /* ---------- le fouet : une ronce de longueur tenue, elle pend du bâton, passe par-dessus et claque ---------- */
  RAM.lash=(c,top,L,t,rg)=>{const D=L.d||[0];if(S.cfx&&S.cfx.kind==='fouet'&&t>=S.cfx.t0)return;const N=34,r=L.r;if(r<.04)return;
    let d=1e9;for(const x of D)if(x>-.3&&x<.42)d=Math.abs(x)<Math.abs(d)||d>.42?x:d;const last=D[D.length-1],hold=last>=0&&S.mode==='play'&&!S.th.some(x=>x.k==='fouet'&&x.res==='miss');
    const mk=(d,z)=>{const q=d>.42?0:d<-.3?0:d<0?cl((d+.3)/.3):hold&&d===last?1:1-sm(d/.4),dir=d<0,tg=L.tgt,dx=tg[0]-top[0],dy=tg[1]-top[1],dist=Math.hypot(dx,dy),th=Math.atan2(dy,dx)-(dy>=0||dx<0?TAU*(Math.atan2(dy,dx)>0?1:0):0),P=[[top[0],top[1]]];
      const ln=mx(230*sm(r*1.1),dist*1.03,sm(q*1.25));let p=top.slice();
      for(let i=0;i<N;i++){const s=(i+.5)/N,rest=-.5+1.75*s+.16*Math.sin(t*2.6-s*5)*s+.9*s*s,hit=th+.55*(.5-s)+(dir?0:.35*Math.sin(d*38-s*7)*Math.exp(-Math.max(0,d)*7)*s),w=dir?sm(q*2-s):sm(q*1.5-(1-s)*.3),a=mx(rest,hit,w);p=[p[0]+Math.cos(a)*ln/N,p[1]+Math.sin(a)*ln/N];P.push(p)}
      const k=q>.7?sm((q-.7)/.3):0,ex=tg[0]-p[0],ey=tg[1]-p[1];if(k>0)for(let i=1;i<=N;i++){const s=i/N;P[i]=[P[i][0]+ex*s*k,P[i][1]+ey*s*k]}return P};
    if(d>-.14&&d<.05){for(const [e,a] of[[.045,.16],[.022,.3]]){const Q=mk(d-e);c.save();c.globalAlpha*=a;band(c,Q,u=>13-9*u,0,1,R[3]);c.restore()}}
    const Q=mk(d>1e8?-9:d);rz(c,Q,15,4,{epi:1,pas:4,de:3,le:12,sap:rg>.3?rg*.8:0});
    const e=Q[N],b=Q[N-2],an=Math.atan2(e[1]-b[1],e[0]-b[0]);c.save();c.translate(e[0],e[1]);c.rotate(an);c.fillStyle=OS[1];c.beginPath();c.moveTo(-6,-5);c.quadraticCurveTo(8,-5,20,0);c.quadraticCurveTo(8,4,-6,5);c.fill();c.fillStyle=OS[2];c.beginPath();c.moveTo(-5,-4);c.quadraticCurveTo(8,-4,20,0);c.lineTo(-4,0);c.fill();c.restore()};
  RAM.whip2=(c,Q,amb)=>{if(Q.length<2)return;const F=spl(Q,2);rz(c,F,15,4.5,{epi:1,pas:4,de:3,le:12,amb:amb>=1?Math.min(1,amb-1)>.5?1:0:0});
    if(amb>0&&amb<1){const n=F.length,i1=Math.round((n-1)*(1-amb));av(c,F.slice(i1),.85,6)}else if(amb>=1)av(c,F,Math.min(1,amb-1),4.5);
    const e=F[F.length-1],b=F[F.length-3]||F[0],an=Math.atan2(e[1]-b[1],e[0]-b[0]);c.save();c.translate(e[0],e[1]);c.rotate(an);c.fillStyle=amb>=1?'#ffe08a':OS[2];c.beginPath();c.moveTo(-6,-5);c.quadraticCurveTo(8,-5,20,0);c.quadraticCurveTo(8,4,-6,5);c.fill();c.restore()};
  /* ---------- la racine jetée par un égaré, et la gerbe sous la garde ---------- */
  /* ce que la racine arrache en sortant : poussière de terre, mottes, feuilles mortes et mousse. Tons du sol et de la brume du fond ; c'est ce souffle, derrière elle, qui la détache du tas */
  const TER=['#66745c','#94a07e'],MOT=['#2a1f13','#46513c','#5a4126'];
  const terre=(c,Q,d,seed,f)=>{const n=Q.length-1,r=rndS(seed*97+5);c.save();const a0=c.globalAlpha;
    for(let i=0;i<11;i++){const nt=-.72+i*.062,v=(d-nt)/.5,k=r(),k2=r();if(v<=0||v>=1)continue;const p=Q[Math.min(n,Math.round(n*(.25+.07*i)))],R=(9+12*k)*(.5+.8*v),x=p[0]+14+26*v*(.4+k),y=p[1]-4-16*v*k2+10*(k-.5);
      c.globalAlpha=a0*f*.72*Math.min(1,v*6)*(1-v);c.fillStyle=TER[0];c.beginPath();c.ellipse(x,y,R*1.35,R*.8,-.2,0,TAU);c.fill();c.fillStyle=TER[1];c.beginPath();c.ellipse(x+R*.3,y-R*.25,R*.75,R*.42,-.2,0,TAU);c.fill()}
    for(let i=0;i<12;i++){const nt=-.68+i*.05,v=(d-nt)/.62,k=r(),k2=r();if(v<=0||v>=1)continue;const p=Q[Math.min(n,Math.round(n*(.3+.06*i)))],x=p[0]+(10+46*k)*v,y=p[1]+(k2-.6)*46*v+92*v*v;c.globalAlpha=a0*f*(1-sm((v-.7)/.3));
      if(i%3===1)feuille(c,x,y,v*9+i,Math.cos(v*8+i),i);else{const s=1.8+2.6*k;c.fillStyle=MOT[i%3];c.beginPath();c.moveTo(x-s,y);c.lineTo(x,y-s);c.lineTo(x+s*1.1,y+s*.2);c.lineTo(x,y+s);c.fill()}}
    c.restore()};
  const feuille=(c,x,y,a,f,i)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(1.15,.4+.75*Math.abs(f));c.fillStyle=i%2?'#24331f':'#3a2b19';c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(-1,-6,9,0);c.quadraticCurveTo(-1,6,-8,0);c.fill();c.fillStyle=i%2?'#6a8748':'#8a6438';c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(-1,-6,9,0);c.closePath();c.fill();c.restore()};
  /* ce qu'un gland décroche de la ramure : feuilles et brins de mousse qui le suivent, plus lents que lui. vu(v) : son trajet, q : où il en est, s : durée du trajet */
  RAM.sillage=(c,vu,q,s,seed)=>{const r=rndS(seed*53+11);c.save();const a0=c.globalAlpha;for(let i=0;i<12;i++){const v0=.03+i*.075,k=r(),k2=r(),w=(q-v0)*s;if(w<=0||w>.42)continue;const p=vu(v0),x=p[0]+(k-.35)*52*w+Math.sin(w*9+i)*4,y=p[1]+(k2-.3)*30*w+110*w*w;c.globalAlpha=a0*Math.min(1,w*20)*(1-sm((w-.24)/.18));feuille(c,x,y,w*8+i*1.7,Math.cos(w*11+i),i)}c.restore()};
  RAM.ronceJet=(src,tgt,d,seed)=>{if(d<-1||d>.35)return;const c=X,u=cl((d+.75)/.75),e=u*(.55+.45*u),ret=d>0?sm(d/.3):0,mid=[lerp(src[0],tgt[0],.5),Math.min(src[1],tgt[1])-70];
    if(d<-.7){/* elle sort de la main, en boucles */const g=sm((d+1)/.3),Q=[];for(let j=0;j<=18;j++){const v=j/18*g,a=-1.2-v*8.5,r=26*v;Q.push([src[0]-4+Math.cos(a)*r,src[1]-8+Math.sin(a)*r*.8])}rz(c,Q,12*g+2,3,{epi:1,pas:4,le:9*g,vif:1});return}
    const Q=[],n=34;for(let j=0;j<=n;j++){const v=lerp(ret,1,j/n)*e,p=bz2(src,mid,tgt,v),k=j/n,w=Math.sin(k*13-d*30)*9*Math.sin(k*Math.PI)*(1-u*.65);Q.push([p[0]+w*.25,p[1]+w])}
    const w=k=>mx(18,9,k)*(1-ret*.6)*(k>.9?1.25:1);
    terre(c,Q,d,seed,1-ret);
    if(u<1){c.save();c.globalAlpha=.22;band(c,Q.slice(-12).map(p=>[p[0]+16,p[1]-6]),k=>12*k,0,1,R[3]);c.restore()}
    rz(c,Q,0,0,{w,epi:1,pas:4,de:3,le:13,vif:1});
    /* la tête : trois griffes qui s'ouvrent en vol et se ferment sur la garde */
    const h=Q[n],b=Q[n-2],an=Math.atan2(h[1]-b[1],h[0]-b[0]),op=.75*Math.sin(cl(u*1.02)*Math.PI*.8)+.18,s=1-ret*.7;c.save();c.translate(h[0],h[1]);c.rotate(an);c.scale(s,s);
    for(const k of[-1,1,0]){c.save();c.rotate(k*op);c.fillStyle=k?OS[1]:OS[2];c.beginPath();c.moveTo(-5,-4.5);c.quadraticCurveTo(14,-6+k*5,27,k*-7);c.quadraticCurveTo(13,4+k*3,-5,4.5);c.fill();c.restore()}c.restore()};
  /* pointe de racine : racine conique, vrillée, plantée dans une motte */
  RAM.spike2=(c,x,y,h,w,lean,amb)=>{if(h<2)return;const P=[];for(let j=0;j<=14;j++){const v=j/14;P.push([x+lean*h*v*v*1.3+Math.sin(v*5)*w*.16*(1-v),y+2-h*v])}
    const W=u=>w*2.1*Math.pow(1-u,.8)+.8;band(c,P,W,0,1,R[1]);band(c,P,W,.24,.7,R[2]);band(c,P,W,.5,.36,R[3]);band(c,P,W,.68,.12,R[4]);
    c.strokeStyle='rgba(6,4,2,.5)';c.lineWidth=1.4;for(let j=2;j<11;j+=3){const p=P[j],q=W(j/14)/2;c.beginPath();c.moveTo(p[0]-q*.9,p[1]+2);c.quadraticCurveTo(p[0],p[1]-5,p[0]+q*.8,p[1]-7);c.stroke()}
    edge(c,P,W,.5,1.3);if(amb>0)av(c,sub(P,amb),amb,3.4);const s=Math.min(1,h/30);for(const [k,r] of[[-1,.8],[1,.7],[-.3,.5]]){c.fillStyle=k<0?'#2e2a1c':'#1c1a10';c.beginPath();c.moveTo(x+k*w*1.5-7*r*s,y+4);c.lineTo(x+k*w*1.3-2,y-7*r*s);c.lineTo(x+k*w*1.3+8*r*s,y+4);c.fill()}};
  RAM.spike=(x,y,u,s,seed)=>{if(u<=0||u>=.34)return;const g=E3(u/.08)*(1-sm((u-.14)/.2)),c=X;el(x,y+3,34*s*g,6*s,'rgba(0,0,0,.4)');for(const [i,k,l] of[[0,-1.3,.62],[3,1.4,.55],[1,-.45,1.05],[2,.5,.92]])RAM.spike2(c,x+k*13*s,y+2,(66+RN(seed+i)*34)*l*g*s,7*s,k*.32+.04,0)};
  /* ses pieds : le sol se soulève et se retend avant un coup */
  RAM.tellRoots=(k,t)=>{if(k<=0)return;for(let i=0;i<5;i++){const x0=-196+i*64+(i>2?60:0),w=52+RN(i)*20,up=k*(20+RN(i+3)*18)*(.92+.08*Math.sin(t*34+i)),P=[];for(let j=0;j<=14;j++){const v=j/14;P.push([x0+v*w,4-Math.sin(v*Math.PI)*up])}rz(X,P,0,0,{w:u=>3+9*Math.sin(u*Math.PI),sap:.25+.55*k})}};

  /* échardes d'ambre : bois effilé allumé, qui tourne et se pointe vers lui avant de tomber */
  RAM.ecl=(c,p,an,len,d,al)=>{if(d._a==null)d._a=an;let e=an-d._a;while(e>Math.PI)e-=TAU;while(e<-Math.PI)e+=TAU;d._a+=e*.3;const s=d.sz,L=(len<5?12:len*1.25+5)*s,w=(len>15?2.6:3.6)*s;c.save();c.globalAlpha*=al;c.translate(p[0],p[1]);c.rotate(d._a);
    c.fillStyle='#c9701c';c.beginPath();c.moveTo(6*s,0);c.quadraticCurveTo(-L*.2,-w*1.5,-L*1.5,0);c.quadraticCurveTo(-L*.2,w*1.5,6*s,0);c.fill();c.fillStyle='#ffc45a';c.beginPath();c.moveTo(6*s,0);c.quadraticCurveTo(-L*.1,-w,-L,0);c.quadraticCurveTo(-L*.1,w*.8,6*s,0);c.fill();c.fillStyle='#fff7d8';c.beginPath();c.moveTo(6*s,0);c.quadraticCurveTo(0,-w*.7,-L*.5,-w*.1);c.quadraticCurveTo(0,w*.2,6*s,0);c.fill();c.restore()};

  /* ---------- la boule : une pelote de ronces pleine, qui roule ; la chaîne est une liane tressée ---------- */
  const TOUR=[];for(let i=0;i<11;i++){const a=i*2.4,b=.35+((i*.618)%1)*1.1;TOUR.push([a,b])}
  const ballArt=c=>{c.fillStyle='#0b0806';c.beginPath();c.arc(0,0,36,0,TAU);c.fill();
    /* brins : grands cercles d'une sphère, ceux de l'arrière d'abord */
    TOUR.forEach(([a,b],i)=>{const P=[];for(let j=0;j<=20;j++){const v=-1.45+2.9*j/20,x=Math.sin(v),y=Math.cos(v)*Math.cos(b),X1=x*34,Y1=y*34*(i%2?1:-1);P.push([X1*Math.cos(a)-Y1*Math.sin(a),X1*Math.sin(a)+Y1*Math.cos(a)])}
      grp(c,[{P,w:u=>4+8*Math.sin(u*Math.PI)}],i<4?RF:R,{hi:i<4?0:1})});
    for(let i=0;i<9;i++){const a=i*.698+Math.sin(i*2.7)*.2,r=32,x=Math.cos(a)*r,y=Math.sin(a)*r,L=8+(i*5%7)*1.7;c.save();c.translate(x,y);c.rotate(a+.5);c.fillStyle=OS[0];c.beginPath();c.moveTo(-3,-4.6);c.quadraticCurveTo(L*.5,-3.5,L,1);c.quadraticCurveTo(L*.4,4,-3,4.6);c.fill();c.fillStyle=OS[2];c.beginPath();c.moveTo(-3,-4.6);c.quadraticCurveTo(L*.5,-3.5,L,1);c.lineTo(-2,-.4);c.fill();c.restore()}
    for(let i=0;i<6;i++){const a=i*1.1+.4,r=13+(i%3)*7,x=Math.cos(a)*r,y=Math.sin(a)*r;c.fillStyle=OS[0];c.beginPath();c.moveTo(x-4,y+2);c.lineTo(x+2,y-8);c.lineTo(x+4,y+3);c.fill();c.fillStyle=OS[2];c.beginPath();c.moveTo(x-1,y);c.lineTo(x+2,y-8);c.lineTo(x+4,y+3);c.fill()}};
  RAM.ballDraw=(x,y,r,rot,t)=>{if(r<1)return;const c=X,k=r/36,yy=y-r;if(y>GY-90){c.fillStyle='rgba(0,0,0,.42)';c.beginPath();c.ellipse(x+5,GY+3,r*1.05,r*.2,0,0,TAU);c.fill()}
    c.save();c.translate(x,yy);c.save();c.rotate(rot);c.scale(k,k);bake(c,'ball',[-56,-56,112,112],ballArt);c.restore();
    /* la lumière ne tourne pas : ombre en bas à gauche, liseré de lune en haut à droite */
    c.beginPath();c.arc(0,0,r*1.02,0,TAU);c.clip();c.fillStyle='rgba(4,5,4,.5)';c.beginPath();c.arc(0,0,r*1.1,0,TAU);c.arc(r*.34,-r*.42,r*1.08,0,TAU,true);c.fill();c.restore();
    c.strokeStyle=RM(.7);c.lineWidth=2;c.beginPath();c.arc(x,yy,r*.99,-1.5,.15);c.stroke();sv(c,[[x-r*.3,yy-r*.1],[x-r*.05,yy+r*.12],[x+r*.16,yy-r*.14],[x+r*.4,yy+.02*r]],.45+.4*beat(t),2)};
  /* il la fait tourner au bout de sa liane avant de la lancer (l'élan revient à la tête du bâton quand elle part) */
  RAM.orb=(B,u)=>{const tm=P2.boule.pass[0][0]-.6;if(!B.air||u>=tm)return B;const k=sm(u/.7)*(1-sm((u-tm+.3)/.3)),a=1.2+u*u*3.4+u*2;return Object.assign({},B,{p:[B.p[0]+Math.cos(a)*78*k,B.p[1]+(74+Math.sin(a)*40)*k],tether:1})};
  /* chaîne : deux brins tressés, nœuds réguliers */
  RAM.chain=(c,Q,al,run)=>{const F=spl(Q,2),n=F.length-1;const tw=s=>F.map((p,i)=>{const a=F[Math.max(0,i-1)],b=F[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=Math.sin(i*1.15+(run||0))*3.4*s;return[p[0]-dy/l*w,p[1]+dx/l*w]});
    rz(c,tw(1),7.5,6,{back:1,nu:1});rz(c,tw(-1),7.5,6,{nu:1});if(al>.3)for(let i=6;i<n-2;i+=9)sv(c,F.slice(i,i+3),al*.8,1.4)};

  /* ---------- racines d'ambre qui le lient (rages, ultime) ---------- */
  RAM.bindRoots=(cxC,gy,ch,u,t0s,fade)=>{if(fade<=0)return;const c=X;t0s.forEach((b0,i)=>{const d=u-b0;if(d<0)return;const sd=i%2?1:-1,q=E3(clp(d/.34,0,1)),P=[],N=40;
      for(let j=0;j<=N;j++){const s=j/N,a=(sd<0?Math.PI:0)+sd*s*Math.PI*2.2,r=lerp(168-i*8,58,Math.pow(s,.8));P.push(s<.14?L2([cxC+sd*(196+i*10),gy+2],[cxC+Math.cos(a)*r,lerp(gy-6,ch[1]-70-i*16,s)+Math.sin(a)*r*.2],s/.14):[cxC+Math.cos(a)*r,lerp(gy-6,ch[1]-70-i*16,s)+Math.sin(a)*r*.2])}
      const Q=sub(P,q);c.save();c.globalAlpha*=fade;rz(c,Q,0,0,{w:k=>(15-9*k*q)*Math.min(1,(1-k)*7+.2),amb:1,epi:1,pas:5,le:9,nu:1});c.restore();
      if(d<.45){const b=P[0];hitStar(c,[b[0],b[1]-8],d,60);eclats(c,b[0],b[1]-4,d,12,[AMB[2],AMB[1],BK[2]],260,30+i,gy+4)}})};
  /* flamme de la bougie : langues courbes, quatre tons d'ambre, elle penche avec sa course */
  RAM.flame2=(c,x,y,h,an,al,t)=>{if(h<1||al<=0)return;const T=t==null?S.t0t||gt:t,l=((an==null?-Math.PI/2:an)+Math.PI/2);c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(l);
    for(const [k,col,o] of[[1,'#c9701c',0],[.74,'#ffae2a',.7],[.48,'#ffe08a',1.3],[.24,'#fffbea',2]]){const w=h*.34*k,H=h*(.35+.65*k),s=Math.sin(T*19+o)*w*.5,s2=Math.sin(T*13+o+1)*w*.3;c.fillStyle=col;c.beginPath();c.moveTo(-w*.55,0);c.bezierCurveTo(-w*1.25,-H*.28,-w*.5+s2,-H*.5,s,-H);c.bezierCurveTo(w*.5+s2,-H*.62,w*1.3,-H*.34,w*.55,0);c.quadraticCurveTo(0,w*.55,-w*.55,0);c.fill()}
    if(h>12){const v=(T*2.1)%1;c.fillStyle='rgba(255,174,42,'+(1-v)+')';c.beginPath();c.ellipse(Math.sin(T*7)*h*.2,-h*(1+v*.6),h*.06*(1-v)+.6,h*.12*(1-v)+.6,0,0,TAU);c.fill()}c.restore()};
  /* feuilles de la branche : deux tons, elles planent en tournant */
  RAM.leafRain=(c,x,y,d,n,seed)=>{if(d<0||d>1.6)return;const r=rndS(seed*131+7);for(let i=0;i<n;i++){const vx=(r()-.6)*90,tt=d-r()*.3,k=.5+r();if(tt<0)continue;const px=x+vx*tt+Math.sin(tt*5+i)*14,py=y+40*tt+150*tt*tt*k;if(py>GY+8)continue;const f=Math.cos(tt*7+i*2);
      c.save();c.globalAlpha*=1-pg(d,1.1,1.6);c.translate(px,py);c.rotate(Math.sin(tt*5+i)*.9+i);c.scale(1,.35+.65*Math.abs(f));c.fillStyle=i%3?'#24331f':'#3a2b19';c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(-1,-6,9,0);c.quadraticCurveTo(-1,6,-8,0);c.fill();c.fillStyle=i%3?(f>0?'#4f6b3a':'#3d5630'):'#5a4126';c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(-1,-6,9,0);c.closePath();c.fill();c.restore()}};

  /* gland de rage 2 : cupule d'écailles, coque lisse à trois tons, fente de sève */
  const acArt=c=>{pi(c,'M-15 -4C-16 14 -9 26 0 33C9 26 16 14 15 -4Z','#4a3420',[['M-15 -4C-16 14 -9 26 0 33C-3 22 -4 8 -2 -4Z','#2a1c10'],['M2 -4C4 8 5 18 2 28C10 20 13 8 12 -4Z','#7a5a34'],['M6 -3C8 6 8 12 6 20C10 14 11 6 10 -3Z','#b08a52']],TB);
    pi(c,'M-19 -3C-20 -15 -10 -21 0 -21C10 -21 20 -15 19 -3C10 3 -10 3 -19 -3Z',R[1],null);for(let j=0;j<3;j++)for(let i=-3+(j>1);i<=3-(j>1);i++){const x=i*5.6+(j%2?2.8:0)*(j>1?0:1),y=-3-j*6;if(Math.abs(x)>18)continue;pi(c,'M'+(x-3.6)+' '+(y-3)+'Q'+x+' '+(y-7)+' '+(x+3.6)+' '+(y-3)+'L'+x+' '+(y+4)+'Z',R[x>4?3:2],[['M'+(x-1)+' '+(y-5)+'L'+(x+3.6)+' '+(y-3)+'L'+x+' '+(y+1)+'Z',R[x>4?4:3]]])}
    st(c,'M0 -21C1 -26 4 -29 8 -31',R[2],4.4);st(c,'M1 -22C2 -26 5 -29 8 -31',R[4],1.2);st(c,'M12 -17C18 -13 20 -8 19 -3C17 10 11 22 2 31',RM(.6),1.5)};
  RAM.acornQ=(c,x,y,s,rot,sap)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s*.84,s*.84);bake(c,'acorn',[-28,-40,56,80],acArt);if(sap>.03)sv(c,[[-3,3],[3,10],[-2,16],[1,25]],sap,2);c.restore()};

  /* ---------- la chute : le bâton lui échappe, bascule et se couche devant lui (longueur gardée) ---------- */
})();
/* ================= RAGE 1 : LES BRAS-RACINES (v2) =================
   Un bras = un faisceau : un tronc noueux, deux grosses racines et deux fines qui s'enroulent autour, passent devant puis derrière,
   et s'ouvrent au bout en cinq griffes qui mordent le sol. Au départ, elles s'écartent et s'agrippent à la masse : pas d'anneau, pas de coupe.
   Mêmes trajets et mêmes instants que le jeu (S, C, E ; u). Planté et immobile, le bras est cuit en pavés ; il n'est tracé en entier que pendant sa pousse. */
(()=>{
  const GY=474,VX=HXF,L2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  const K=RAM.kit,{spl,band,edge,sm}=K,{av,mx}=RAM.k2;
  const T0=['#0c0907','#1d140e','#402c1b','#70512f','#94764a'],T1=['#0a0806','#17110c','#32241a','#553e26','#755d3a'],OSC=['#6a6143','#b3a578','#e2d9b2'],MS=['#141d10','#2b3d20','#4d6636','#7d9153'];
  RAM.acc(T0,0,.6);RAM.acc(T1,0,.7);
  const N=54,ARM=[{ph:.4,w:1,bo:[.27,.58],k:[[.13,15],[.36,-15],[.66,12]],ec:[-58,-30,-4,26,52]},{ph:2.1,w:.86,bo:[.34,.7],k:[[.18,-13],[.45,15],[.72,-10]],ec:[-46,-24,4,28,50]},{ph:3.6,w:1.06,bo:[.2,.49],k:[[.1,-14],[.3,16],[.56,-15]],ec:[-60,-34,2,24,46]},{ph:5.2,w:.9,bo:[.3,.62],k:[[.16,14],[.4,-14],[.7,13]],ec:[-44,-20,8,30,56]},{ph:1.2,w:.9,bo:[.3,.62],k:[[.16,14],[.4,-14],[.7,13]],ec:[-44,-20,8,30,56]}];
  const gau=(x,m,s)=>Math.exp(-(x-m)*(x-m)/(s*s));
  /* tronc et brins : [tour de départ, tours, rayon, largeurs base, milieu, bout, griffe] */
  const BR=[{f:0,o:0,r:0,w:[31,24,13],g:2},{f:.3,o:8.4,r:1,w:[19,14,8.5],g:0},{f:3.3,o:7.2,r:1.05,w:[17,12.5,8],g:4},{f:1.7,o:12.5,r:1.25,w:[8,6.5,5],g:1},{f:4.6,o:10.8,r:1.3,w:[8.5,6,5],g:3}];
  const wM=(A,k)=>A.w*mx(31,12.5,Math.pow(Math.max(0,k),.8))*(1+1.15*Math.pow(Math.min(1,Math.max(0,-k)/.3),1.7))*(1+.13*gau(k,A.bo[0],.035)*2.4+.11*gau(k,A.bo[1],.03)*2.2+.05*Math.sin(k*41+A.ph)+.045*Math.sin(k*23+A.ph*2));
  function geo(a,i){if(a._nv)return a._nv;const A=ARM[i%5],E=[VX+a.E,GY+2],P=[],D=[];
    for(let j=0;j<=N;j++){const k=j/N,p=bz2(a.S,a.C,E,k),q=bz2(a.S,a.C,E,Math.min(1,k+.01)),r=bz2(a.S,a.C,E,Math.max(0,k-.01)),dx=q[0]-r[0],dy=q[1]-r[1],l=Math.hypot(dx,dy)||1,n=[-dy/l,dx/l],env=Math.pow(Math.sin(Math.PI*Math.min(1,k*1.02)),.7);
      let o=0;for(const [m,h]of A.k){const d=Math.abs(k-m)/.13;o+=h*Math.max(0,1-d)*(1-.25*Math.max(0,1-d))}o+=5*Math.sin(k*15+A.ph);P.push([p[0]+n[0]*o*env,p[1]+n[1]*o*env])}
    for(let j=0;j<=N;j++){const p=P[Math.max(0,j-1)],q=P[Math.min(N,j+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;D.push([(q[0]-p[0])/l,(q[1]-p[1])/l])}
    const S0=P[0],d0=D[0],h=GY+3-S0[1],c0=[S0[0]-d0[0]/Math.abs(d0[1])*h*.52,S0[1]+h*.52],f0=[c0[0]+(c0[0]-S0[0])*.35,GY+3],LF=Math.hypot(f0[0]-S0[0],f0[1]-S0[1]);
    let LA=0;for(let j=1;j<=N;j++)LA+=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]);const M=Math.max(6,Math.round(N*LF/LA)),PP=[];for(let j=0;j<M;j++)PP.push(bz2(f0,c0,S0,j/M));P.unshift(...PP);D.length=0;
    for(let j=0;j<P.length;j++){const p=P[Math.max(0,j-1)],q=P[Math.min(P.length-1,j+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;D.push([(q[0]-p[0])/l,(q[1]-p[1])/l])}
    return a._nv={A,E,P,D,F:M/N,B:f0}}
  const lire=(L,m)=>{const i=Math.min(L.length-2,Math.max(0,Math.floor(m))),f=m-i;return[mx(L[i][0],L[i+1][0],f),mx(L[i][1],L[i+1][1],f)]};
  /* un brin b le long du bras, de 0 à u ; op : ouverture de la griffe (0 fermée, 1 ouverte), pl : plantée */
  function brin(G,b,u,op,pl){const {A,E,P,D,F}=G,U=u+F,B=BR[b],Q=[],Z=[],n=Math.max(8,Math.round(N*U)),K0=mx(.8,.885,pl),td=lire(D,N*U);
    for(let j=0;j<=n;j++){const v=j/n,k=v*U-F,p=lire(P,(k+F)*N),d=lire(D,(k+F)*N),nx=-d[1],ny=d[0],f=B.f+A.ph+k*B.o,R=B.r?(wM(A,k)*.5+3)*B.r*Math.min(1,Math.max(.62,.45+k*4)):0;let o=Math.sin(f)*R,x=p[0]+nx*o,y=p[1]+ny*o;
      /* au départ les brins s'écartent et vont s'agripper à la masse */
      {const z=GY+3-p[1];if(z<46&&k<0&&b){const e=Math.pow(1-z/46,1.6),s=[0,-1,1,-.6,.62][b];x+=s*44*e*A.w;y=Math.min(GY+6+Math.abs(s)*3,mx(y,p[1]+6*e,e))}}
      if(v>K0){/* la griffe : chaque brin devient un doigt */const s=(v-K0)/(1-K0),e=[0,-2,2,-1,1][b],an=Math.atan2(td[1],td[0]),L=62*A.w*Math.min(1,.4+U*1.6),a1=an+e*(.2+.34*op),a2=a1-e*(.55-.3*op)-(1-pl)*.5,h=lire(P,N*U*K0),q1=[h[0]+Math.cos(a1)*L*.62,h[1]+Math.sin(a1)*L*.62],q2=[q1[0]+Math.cos(a2)*L*.6,q1[1]+Math.sin(a2)*L*.6];let c1=q1,c2=q2;
        if(pl>0){const ex=A.ec[B.g],g1=[E[0]+ex*.62,GY-25+Math.abs(ex)*.14],g2=[E[0]+ex,GY+7];c1=L2(q1,g1,pl);c2=L2(q2,g2,pl)}
        const z=bz2(h,c1,c2,s),m=sm(s*1.6);x=mx(x,z[0],m);y=mx(y,z[1],m)}
      Q.push([x,y]);Z.push(Math.cos(f))}
    const w=v=>{const k=v*U-F,W=B.w,q=k<.5?mx(W[0],W[1],k*2):mx(W[1],W[2],(k-.5)*2);let g=b?A.w*q*(1+.09*Math.sin(k*37+b*2)+.06*Math.sin(k*61+b)):wM(A,k);
      if(k<0&&b){g*=1+.5*Math.min(1,-k/F);const z=(k+F)/F;if(z<.22)g*=.2+.8*Math.pow(z/.22,.7)}const s=(v-K0)/(1-K0);if(s>0)g=mx(g,[13,11.5,11,9,8.5][b]*A.w,Math.min(1,s*2))*(1-Math.pow(s,2.6)*.94);return g};
    return{Q,Z,w,n}}
  /* la matière d'un brin : quatre tons, écorce fendue en éclats effilés, liseré de lune */
  function bois(c,Q,w,T,o){band(c,Q,w,0,1,T[1]);band(c,Q,w,.26,.66,T[2]);band(c,Q,w,.56,.32,T[3]);
    if(!o.fin){const n=Q.length-1;const ecl=(z,a,b,col,lw)=>{const A=[],B=[];for(let j=a;j<=b;j++){const p=Q[j],q=Q[Math.min(n,j+1)],r=Q[Math.max(0,j-1)],l=Math.hypot(q[0]-r[0],q[1]-r[1])||1,nx=-(q[1]-r[1])/l,ny=(q[0]-r[0])/l,W=w(j/n)*z,h=lw*Math.sin((j-a)/(b-a)*Math.PI);A.push([p[0]+nx*(W-h),p[1]+ny*(W-h)]);B.push([p[0]+nx*(W+h),p[1]+ny*(W+h)])}
          c.fillStyle=col;c.beginPath();A.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let j=B.length-1;j>=0;j--)c.lineTo(B[j][0],B[j][1]);c.fill()};
      let s=o.sd*7+3;const r=()=>{s=(s*9301+49297)%233280;return s/233280};
      /* peu d'entailles, longues et effilées, dans le sens du bois */for(let j=2,z=.12;j<n-9;j+=7+Math.floor(r()*3)){const l=9+Math.floor(r()*5);ecl(z*(.8+r()*.5),j,Math.min(n-3,j+l),'rgba(8,5,3,.55)',1.5);z=-z}}
    edge(c,Q,w,o.rim==null?.5:o.rim,o.fin?1:1.5)}
  /* branche morte : un rameau fourchu, cassé net au bout */
  function rameau(c,p,an,L,w,g,T){if(g<=.02)return;L*=g;const e=[p[0]+Math.cos(an)*L,p[1]+Math.sin(an)*L],m=[p[0]+Math.cos(an+.3)*L*.5,p[1]+Math.sin(an+.3)*L*.5],Q=spl([[p[0]-Math.cos(an)*5,p[1]-Math.sin(an)*5],m,e],5),W=u=>w*(1-u*.78)*(.5+.5*g);bois(c,Q,W,T,{fin:1,rim:.45});
    const f=(k,a,l)=>{const h=lire(Q,k*10);bois(c,spl([h,[h[0]+Math.cos(a+.2)*l*.5,h[1]+Math.sin(a+.2)*l*.5],[h[0]+Math.cos(a)*l,h[1]+Math.sin(a)*l]],4),u=>w*.5*(1-u*.85),T,{fin:1,rim:.4})};f(.45,an-.8,L*.42);if(L>34)f(.68,an+.75,L*.34)}
  function epine(c,p,an,L){c.save();c.translate(p[0],p[1]);c.rotate(an);c.fillStyle=OSC[0];c.beginPath();c.moveTo(-3,-6);c.quadraticCurveTo(L*.5,-5,L,3);c.quadraticCurveTo(L*.4,4,-3,6);c.fill();c.fillStyle=OSC[2];c.beginPath();c.moveTo(-3,-6);c.quadraticCurveTo(L*.5,-5,L,3);c.quadraticCurveTo(L*.4,-1,-2,-1);c.fill();c.restore()}
  const sous=(B,a,b)=>({Q:B.Q.slice(a,b+1),w:v=>B.w((a+v*(b-a))/B.n)});
  /* le bras entier, de 0 à u */
  function bras(c,G,i,u,op,pl){const {A}=G,T=i%2?T1:T0,S=BR.map((_,b)=>brin(G,b,u,op,pl)),M=S[0],run=(B,s)=>{let a=0;for(let j=1;j<=B.n;j++){const v=B.Z[j]*s>0,q=B.Z[j-1]*s>0;if(v&&!q)a=j-1;if(q&&(!v||j===B.n)){if(j-a>1)s2(B,Math.max(0,a-1),Math.min(B.n,j+1),s)}}};
    let sid=0;const s2=(B,a,b,s)=>{const q=sous(B,a,b);if(s>0){/* ombre portée du brin de devant sur le tronc */band(c,q.Q.map(p=>[p[0]-2,p[1]+5]),v=>q.w(v)*1.12*Math.sin(Math.min(1,v*.9+.05)*Math.PI),0,1,'rgba(6,4,2,.5)')}bois(c,q.Q,q.w,T,{sd:i*9+(sid++),rim:s>0?.72:.25,fin:q.w(.5)<8})};
    const at=k=>k>=u?null:lire(M.Q,(k+G.F)/(u+G.F)*M.n),dir=k=>lire(G.D,(k+G.F)*N),pou=k=>sm((u-k)/.14);
    /* rameaux morts, sur le dos de l'arche */
    for(const [k,s,L,w]of[[.24,.75,44,8],[.41,1.15,58,9],[.55,.7,36,7],[.68,1,42,6.5]]){const p=at(k),d=dir(k);if(!p)continue;const h=wM(A,k)*.35;rameau(c,[p[0]+d[1]*h,p[1]-d[0]*h],Math.atan2(d[1],d[0])+s*.95,L*(.8+.3*((i*.37+k*3)%1)),w,pou(k),T)}
    for(let b=1;b<5;b++)run(S[b],-1);
    bois(c,M.Q,M.w,T,{sd:i+1,rim:.6});
    /* nœuds : œil du bois, lèvre claire */
    for(const m of A.bo){const p=at(m);if(!p||pou(m)<.5)continue;const d=dir(m),W=wM(A,m);c.save();c.translate(p[0],p[1]);c.rotate(Math.atan2(d[1],d[0]));for(const [rx,ry,col]of[[.52,.36,T[4]],[.46,.3,T[1]],[.3,.18,T[3]],[.2,.11,'#070503']]){c.fillStyle=col;c.beginPath();c.ellipse(col===T[4]?1.5:0,col===T[4]?-1.2:0,W*rx,W*ry,.12,0,TAU);c.fill()}c.restore()}
    for(let b=1;b<5;b++)run(S[b],1);
    /* épines : peu, grandes */
    for(const [k,s,L]of[[.2,-1,15],[.33,1,19],[.5,-1,17],[.62,1,18],[.74,1,14]]){const p=at(k),d=dir(k),g=pou(k);if(!p||g<.05)continue;const h=wM(A,k)*.44;epine(c,[p[0]+d[1]*h*s,p[1]-d[0]*h*s],Math.atan2(-d[0]*s,d[1]*s)+s*.6,L*g)}
    /* mousse : coussins sur le dessus */
    for(const [k,l]of[[.17,24],[.38,34],[.52,22]]){const p=at(k),d=dir(k),g=pou(k);if(!p||g<.1)continue;const h=wM(A,k)*.42;c.save();c.translate(p[0]+d[1]*h,p[1]-d[0]*h);c.rotate(Math.atan2(d[1],d[0])+Math.PI);c.scale(g,g);c.fillStyle=MS[1];c.beginPath();c.moveTo(-l*.6,-3);c.quadraticCurveTo(-l*.3,-9,0,-8);c.quadraticCurveTo(l*.35,-8,l*.6,-2);c.lineTo(l*.4,3);c.lineTo(l*.24,1);c.lineTo(l*.1,7);c.lineTo(-l*.06,2);c.lineTo(-l*.2,6);c.lineTo(-l*.34,1);c.closePath();c.fill();c.fillStyle=MS[2];c.beginPath();c.moveTo(-l*.42,-3);c.quadraticCurveTo(0,-9,l*.45,-4);c.quadraticCurveTo(0,-3,-l*.42,-3);c.fill();c.fillStyle=MS[3];c.beginPath();c.ellipse(l*.14,-5.6,l*.16,1.3,.1,0,TAU);c.fill();c.restore()}
    /* le départ reste dans l'ombre de la masse */
    const p0=G.P[0],p1=lire(G.P,N*(G.F+.06)),lg=c.createLinearGradient(p0[0],p0[1],p1[0],p1[1]);lg.addColorStop(0,'rgba(5,6,4,'+.6*cl((u+.2)/.5)+')');lg.addColorStop(1,'rgba(5,6,4,0)');for(const B of S){const m=Math.min(B.n,Math.ceil((G.F+.06)/(u+G.F)*B.n));if(m>1){const q=sous(B,0,m);band(c,q.Q,v=>q.w(v)+1.5,0,1,lg)}}
    return S}
  /* la vie : fentes de sève qui battent de la masse vers la pointe, radicelles et mousse qui pendent */
  const FENTE=[[-.16,-.03],[.05,.17],[.2,.31],[.35,.45],[.48,.62],[.66,.77]];
  function vie(c,G,i,u,sap,amb,t){const {A,D}=G,pt=(k,z)=>{const p=lire(G.P,(k+G.F)*N),d=lire(D,(k+G.F)*N),W=wM(A,k)*z;return[p[0]-d[1]*W,p[1]+d[0]*W]};
    c.lineCap='round';for(const [k,l]of[[.23,34],[.29,22],[.47,40],[.53,26],[.64,30]]){const g=sm((u-k)/.2);if(g<=0)continue;const p=pt(k,.4),L=l*g,s=Math.sin(t*1.7+k*20+i)*5+Math.sin(t*3.1+k*9)*2;c.strokeStyle=k*100%2<1?MS[1]:T1[2];c.lineWidth=2.6;c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[0]-2,p[1]+L*.5,p[0]+s,p[1]+L);c.moveTo(p[0]-1,p[1]+L*.35);c.quadraticCurveTo(p[0]+4,p[1]+L*.5,p[0]+6+s*.7,p[1]+L*.72);c.stroke()}
    const lig=(a,b)=>{const Q=[];for(let j=0;j<=8;j++){const k=mx(a,b,j/8);Q.push(pt(k,.15*Math.sin(k*30+i)+.05*Math.sin(k*71+i*2)))}return Q};
    FENTE.forEach(([a,b],n)=>{const um=u<.99?u*.8:1;if(um<=a+.03)return;const Q=lig(a,Math.min(b,um)),pu=Math.pow(.5+.5*Math.sin(t*5.2-a*9),2),s=sap*(.35+.65*pu);
      if(amb>0&&amb/.75>a){av(c,Q,Math.min(1,(amb/.75-a)*4),6);return}if(s>.03){const W=v=>(1.4+4.4*Math.sin(Math.min(1,v*.94+.05)*Math.PI));band(c,Q,W,0,1,'rgba(14,26,8,'+Math.min(1,sap*2)+')');band(c,Q,W,0,.6,'rgba(168,194,78,'+Math.min(1,.25+s)+')');if(s>.35)band(c,Q,W,0,.24,'rgba(246,255,206,'+Math.min(1,s*1.2)+')');
        if(n%2){const m=Q[4],d=lire(D,N*(a+b)/2);band(c,[m,[m[0]+d[1]*5+d[0]*6,m[1]-d[0]*5+d[1]*6],[m[0]+d[1]*7+d[0]*15,m[1]-d[0]*7+d[1]*15]],v=>2.6*(1-v)+.3,0,1,'rgba(168,194,78,'+s+')')}}});
    if(amb>.75){const q=(amb-.75)/.25,Q=lig(-G.F*.8,Math.min(.97,u));av(c,Q,q,8)}}
  /* planté : cuit une fois, posé en pavés pleins (rien du vide n'est composé) ; rendu à la mémoire dès la fin de la rage */
  const CU=new Map();let last=0;const vide=()=>{for(const s of CU.values())LB.mem.zero(s.e);CU.clear()};
  LB.mem.set('c3-bras',{uses:['p2'],free:vide});
  function cuit(c,G,i){const m=c.getTransform(),r=Math.min(LB.lowMem?1.5:2.5,Math.ceil(Math.hypot(m.a,m.b)*4-.02)/4),kk=i+'|'+r;let s=CU.get(kk);if(s)return s;LB.mem.use('c3-bras');
    let x0=1e9,y0=1e9,x1=-1e9;for(const p of G.P){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0])}x0-=78;y0-=88;x1+=96;const y1=GY+22,e=document.createElement('canvas');e.width=Math.ceil((x1-x0)*r);e.height=Math.ceil((y1-y0)*r);const q=e.getContext('2d',{willReadFrequently:true});q.setTransform(r,0,0,r,-x0*r,-y0*r);q.lineCap=q.lineJoin='round';bras(q,G,i,1,1,1);RAM.peint(q,'bras'+i,[x0,y0,x1-x0,y1-y0],9e4);terre(q,G,i,1);pied(q,G,i,1);
    const W=e.width,H=e.height,d=new Uint32Array(q.getImageData(0,0,W,H).data.buffer),C=Math.round(24*r),L=[];
    for(let y=0;y<H;y+=C){let a=-1;for(let x=0;x<=W;x+=C){let on=false;if(x<W)for(let v=y;v<Math.min(H,y+C)&&!on;v+=1)for(let z=x;z<Math.min(W,x+C);z++)if(d[v*W+z]>>>24){on=true;break}if(on&&a<0)a=x;if(!on&&a>=0){L.push([a,y,Math.min(W,x)-a,Math.min(H,y+C)-y]);a=-1}}}
    /* atlas serré : seules les bandes utiles sont gardées */
    L.sort((a,b)=>b[2]-a[2]);const AW=Math.max(L[0][2],Math.round(420*r));let ax=0,ay=0;for(const q of L){if(ax+q[2]>AW){ax=0;ay+=C}q.push(ax,ay);ax+=q[2]}
    const o=document.createElement('canvas');o.width=AW;o.height=ay+C;const g=o.getContext('2d');for(const [x,y,w,h,ux,uy]of L)g.drawImage(e,x,y,w,h,ux,uy,w,h);LB.mem.zero(e);s={e:o,L,x:x0,y:y0,r};CU.set(kk,s);return s}
  const pose=(c,s)=>{/* bords calés au pixel : pas de couture entre deux pavés */const m=c.getTransform(),al=Math.abs(m.b)<1e-6;if(al){c.save();c.setTransform(1,0,0,1,0,0)}for(const [x,y,w,h,ux,uy]of s.L){let X0=s.x+x/s.r,Y0=s.y+y/s.r,X1=s.x+(x+w)/s.r,Y1=s.y+(y+h)/s.r;if(al){X0=Math.round(X0*m.a+m.e);X1=Math.round(X1*m.a+m.e);Y0=Math.round(Y0*m.d+m.f);Y1=Math.round(Y1*m.d+m.f)}c.drawImage(s.e,ux,uy,w,h,X0,Y0,X1-X0,Y1-Y0)}if(al)c.restore()};
  /* la terre soulevée sous la griffe */
  function terre(c,G,i,k){const E=G.E,r=rndS(31+i*7);c.fillStyle='rgba(3,5,2,'+.55*k+')';c.beginPath();c.ellipse(E[0],GY+9,64,5,0,0,TAU);c.fill();for(let q=0;q<9;q++){const x=E[0]+(q-4)*14+(r()-.5)*9,y=GY+8+r()*4,s=(4+r()*6)*k;c.fillStyle=RACINE_FX.terre[1];c.beginPath();c.moveTo(x-s,y+2);c.lineTo(x-s*.4,y-s*.9);c.lineTo(x+s*.6,y-s*.6);c.lineTo(x+s,y+2);c.fill();c.fillStyle=RACINE_FX.terre[2];c.beginPath();c.moveTo(x-s*.4,y-s*.9);c.lineTo(x+s*.6,y-s*.6);c.lineTo(x+s*.2,y-s*.1);c.fill()}}
  function pied(c,G,i,k){const x0=G.B[0],r=rndS(77+i*5);c.fillStyle='rgba(3,5,2,'+.5*k+')';c.beginPath();c.ellipse(x0,GY+9,74*k,6,0,0,TAU);c.fill();for(let q=0;q<13;q++){const x=x0+((q-6)*10+(r()-.5)*10)*(.5+.5*k),y=GY+5+r()*7,s=(5+r()*8)*k,T=['#17150c','#3a331d','#5b5130'];c.fillStyle=T[0];c.beginPath();c.moveTo(x-s*1.1,y+3);c.lineTo(x-s*.5,y-s);c.lineTo(x+s*.6,y-s*.7);c.lineTo(x+s*1.1,y+3);c.fill();c.fillStyle=T[1];c.beginPath();c.moveTo(x-s*.9,y+2);c.lineTo(x-s*.4,y-s*.9);c.lineTo(x+s*.6,y-s*.6);c.lineTo(x+s*.9,y+2);c.fill();c.fillStyle=T[2];c.beginPath();c.moveTo(x-s*.4,y-s*.9);c.lineTo(x+s*.6,y-s*.6);c.lineTo(x+s*.2,y-s*.1);c.fill()}}
  const HT=[];
  RAM.brasPied=(a,i)=>geo(a,i);
  RAM.armQ=(c,a,i,u,sap,amb,fall,t)=>{if(u==null){HT[i]=null;return}const G=geo(a,i);last=t;
    if(fall>0){/* brisé au milieu : chaque moitié part de son côté, bois clair à la cassure */const al=1-sm((fall-.5)/.45);if(al<=0){if(CU.size)vide();return}const s=cuit(c,G,i),p=lire(G.P,N*(.5+G.F)),d=lire(G.D,N*(.5+G.F)),an=Math.atan2(d[1],d[0]),J=[-900,-40,-24,-12,0,12,24,40,900],Zg=[0,2,-9,8,-7,9,-6,3,0];
      for(const k of[0,1]){const sg=k?1:-1;c.save();c.globalAlpha*=al;if(k){c.translate(0,520*fall*fall);c.translate(p[0],p[1]);c.rotate(-(.6+i*.1)*fall)}else{c.translate(G.B[0],G.B[1]);c.rotate((.5+i*.08)*fall*fall);c.translate(p[0]-G.B[0],p[1]-G.B[1])}c.rotate(an);c.beginPath();J.forEach((y,j)=>j?c.lineTo(Zg[j],y):c.moveTo(Zg[j],y));c.lineTo(900*sg,900);c.lineTo(900*sg,-900);c.closePath();c.save();c.clip();c.rotate(-an);c.translate(-p[0],-p[1]);pose(c,s);c.restore();
        const h=wM(G.A,.5)*.62;for(let z=-3;z<=3;z++){const y=z/3*h*.85,l=(8+((z*z*5+k*3)%9));c.fillStyle=z%2?OSC[0]:OSC[1];c.beginPath();c.moveTo(4*sg,y-4);c.lineTo(-l*sg,y+z);c.lineTo(4*sg,y+4);c.fill();c.fillStyle=OSC[2];c.beginPath();c.moveTo(4*sg,y-4);c.lineTo(-l*sg,y+z);c.lineTo(4*sg,y-1);c.fill()}c.restore()}return}
    if(u>=1&&HT[i]==null)HT[i]=t;const d=u>=1?t-HT[i]:-1;
    if(u<1){HT[i]=null;const op=u<.72?.25+.3*sm((u-.3)/.4):mx(.55,1.15,sm((u-.72)/.16)),pl=sm((u-.9)/.1);if(pl>.4)terre(c,G,i,pl);bras(c,G,i,u,op,pl);pied(c,G,i,sm((u+G.F)/(G.F*.8)))}
    else if(d<.5&&d>=0){/* le choc remonte dans le bois : l'arche ploie puis se retend */const f=Math.sin(d*22)*Math.exp(-d*7)*.028,E=G.E;c.save();c.translate(E[0],E[1]);c.transform(1,0,f*.7,1-f,0,0);c.translate(-E[0],-E[1]);pose(c,cuit(c,G,i));vie(c,G,i,u,sap,amb,t);c.restore();return}
    else pose(c,cuit(c,G,i));
    vie(c,G,i,u,sap,amb,t)};
  RAM.armVide=t=>{if(CU.size&&t-last>1.5)vide();if(t<last-1)last=t};
})();
/* ================= LE VORTEX DE LA PHASE II (v2) : IL SE CHARGE =================
   La boule n'existe pas au départ : un grain naît avec la première fibre avalée, puis elle grossit à chaque élément absorbé (onze fibres, cinq longs brins), avec un petit coup de gonflement.
   Elle est pleine à l'instant où la fenêtre du relâcher s'ouvre (th.ti - act), jamais avant : la taille dit le temps. Mêmes données que le jeu (th.vy, th.vyEnd, th.res), dessin seul. */
(()=>{
  const {sm,cl,band}=RAM.kit,FT=[['#0e160e','#2f4229','#7d9160'],['#151d10','#3d5030','#94a566']],NC=11,NB=5,NT=NC+NB;
  /* instant d'absorption (0 à 1 de la charge) : régulier, un long brin toutes les trois fibres */
  const ORD=[];for(let i=0,c=0,b=0;i<NT;i++)ORD.push(i%3===2&&b<NB?{b:1,n:b++}:{b:0,n:c++});ORD.forEach((o,i)=>o.a=.2+.78*i/(NT-1));
  RAM.vortex=(th,t,m,nat)=>{if(th.vy==null)return;const D=dgv(),c=X,res=th.res,rT=res?resT(th):null,F=Math.max(.25,th.ti-D.act-th.vy),C=[CONTACT-34,HYF-122],sd=th.ti*100|0;
    const fin=res?Math.min(rT,t):th.vyEnd!=null?Math.min(th.vyEnd,t):t,k=(fin-th.vy)/F,full=k>=1&&!th.vyEnd;let al=1,def=0,d=-1;
    if(th.vyEnd!=null&&!res){def=sm((t-th.vyEnd)/.4);al=1-def;if(def>=1)return}else if(res){d=t-rT;if(d>.7)return;if(res!=='ok')al=1-cl(d/.3)}
    /* volume avalé et gonflement à chaque prise */
    let V=0,g=0;for(const o of ORD){const u=(k-o.a)*F;V+=sm(u/.1)*(o.b?1.8:1);if(u>0&&u<.22)g+=Math.sin(u/.22*Math.PI)*(o.b?1.7:.8)}V/=NC+NB*1.8;
    const rb=V>0?(MVR*Math.pow(V,.5)+g)*(1-.08*(full?sm((k-1)*F/.25):0))*(1-.7*def):0,ec=res==='ok'&&d>=0,sh=full?Math.sin(t*50)*1.2:0;
    /* l'appel d'air : trois arcs qui se resserrent, tant qu'il charge */
    if(!res&&k<1&&!def){c.lineCap='round';for(let i=0;i<3;i++){const u=((t-th.vy)*1.5+i/3)%1,r=mxv(58,rb+4,u),a=i*2.1-t*4.5-u*2.4;c.strokeStyle='rgba(148,165,102,'+.5*Math.sin(u*Math.PI)*Math.min(1,k*4)+')';c.lineWidth=1.6;c.beginPath();c.ellipse(C[0],C[1],r,r*.85,0,a,a+1.1);c.stroke()}}
    /* les éléments : chacun quitte le sort à son tour, s'enroule et disparaît DANS la boule */
    const chute=t-(th.vyEnd!=null?th.vyEnd:t);
    ORD.forEach((o,i)=>{const dur=o.b?.5:.42,q=(k-o.a)/dur+1;if(q<=0||q>=(o.b?1.5:1)||res)return;const s=nat((i*7)%MVN,fin),a0=i*2.4,R0=52-(i%4)*5;
      const at=v=>{v=cl(v);const r=mxv(R0,Math.max(2,rb*.55),sm((v-.45)/.55)),a=a0+v*7.5+t*.6,sx=C[0]+Math.cos(a)*r,sy=C[1]+Math.sin(a)*r*.85,e=sm(v/.62);return[mxv(s[0],sx,e),mxv(s[1],sy,e)-Math.sin(e*Math.PI)*16+chute*chute*300]};
      if(o.b){const h=cl(q),z=cl(q-.5)+0,P=[];if(h-z<.03)return;for(let j=0;j<=18;j++)P.push(at(z+(h-z)*j/18));const w=u=>.8+4.6*Math.sin(Math.min(1,u*.9+.08)*Math.PI),T=FT[o.n%2];c.save();c.globalAlpha*=al*Math.min(1,q*6);band(c,P,w,0,1.25,T[0]);band(c,P,w,.1,.8,T[1]);band(c,P,w,.45,.26,T[2]);c.restore()}
      else{const p=at(q),p2=at(q+.03),an=Math.atan2(p2[1]-p[1],p2[0]-p[0]);mvChip(m,i,p[0],p[1],(3.6+(i%3)*.5)*(q>.86?1-(q-.86)/.14*.6:1),an,al*Math.min(1,q*7))}});
    if(rb>1&&!ec){noyau(c,m,C[0]+sh,C[1],rb,{al,seed:sd,time:t,gy:HYF});c.save();c.globalAlpha*=al;
      /* ce qu'elle a mangé reste visible dessus, de plus en plus serré */
      const n=Math.round(V*9);for(let i=0;i<n;i++){const a=i*2.4+t*2.6,r=rb*(.3+.55*((i*.618)%1));mvChip(m,i,C[0]+sh+Math.cos(a)*r,C[1]+Math.sin(a)*r*.9,2.6,a+1.5,al)}
      noyauDessus(c,m,C[0]+sh,C[1],rb,full?cl((k-1)*F/.3):0,sd);c.restore()}
    if(ec){const r=rndS(sd);for(let i=0;i<MVN;i++){const a=r()*TAU,v=200+r()*220,x=C[0]+Math.cos(a)*(rb*.6+v*d),y=C[1]+Math.sin(a)*(rb*.6+v*d*.8)+300*d*d;mvChip(m,i,x,y,3.4,a+d*8,1-cl((d-.25)/.45))}eclats(c,C[0],C[1],d,12,NOY.t[m],260,sd,HYF+4)}};
  const mxv=(a,b,u)=>a+(b-a)*u;
})();
