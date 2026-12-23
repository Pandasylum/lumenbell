/* C3, phase II : la boule du chef. Relancée, elle ne roule plus droit sur le Veilleur : elle tourne autour de lui au bout de sa chaîne, avec les ronces et les feuilles qu'elle arrache ; tenue, elle finit son tour et se fige devant le dôme,
   grossie de tout ce qui tournait ; pleine, elle tremble : on relâche, elle repart dans la tête du chef. Glissé dans D2 (38-p2-render.js), avant ballAt. */
const TB=(()=>{const A={},W3=(u,a,b)=>clp((u-a)/((b-a)||1),0,1),sm=k=>k*k*(3-2*k),C=()=>window.__CER,T0=()=>P2.boule.contact[0]-P2.boule.fly,ARR=.34,FE=.66,E={R:DOME+4,h:46};
A.o=top=>{const b=P2.boule.contact[0],f0=T0()+ARR;return{key:'boule2',mat:'bark',N:70,seed:77,a:f0+.2,b,f0,fe:FE,fin:b-dgv().act-.12,src:i=>[top[0]+((i*.37)%1-.5)*30,top[1]+((i*.61)%1-.5)*30],M:12,W:13,nu:1,ar:'rgba(70,76,48,.4)',av:'rgba(168,172,120,.28)',fil:'rgba(226,226,180,.22)'}};
A.st=(bt,g)=>{if(!bt)return null;const z=x=>x==null?null:x-g.st;return{b:P2.boule.contact[0],ch:z(bt.vx),res:bt.tot!=null?'tot':bt.res==='ok'?'ok':bt.res?'none':null,rt:bt.tot!=null?z(bt.tot):bt.res==='ok'?z(bt.okT):bt.res?z(bt.mT):null}};
/* la boule de ronces : [x, y, z], angle fait, part rentrée au vortex (k) */
A.balle=(o,st,u,top)=>{const c=C(),R=E.R*(1-.1*W3(u,o.f0+FE,o.b))*(1-.6*(st&&st.ch!=null?0:E3(W3(u,o.b-.18,o.b+.05)))),ang=x=>c.ENT+c.tour(x-o.f0,o.fe),ch=st&&st.ch!=null?st.ch:1e9;
  if(u<o.f0){const q=W3(u,T0(),o.f0),e=c.orb(c.ENT,R,E.h),p=bz2(top,[lerp(top[0],e[0],.5),Math.max(top[1],e[1])+10],e,q*(.5+.5*q));return{p:[p[0],p[1],0],a:c.ENT,k:0}}
  if(u<=ch)return{p:c.orb(ang(u),R,E.h),a:ang(u),k:0};
  const a0=ang(ch),d=(Math.PI*18-a0)%(Math.PI*2),tc=ch+.03+Math.max(.22,o.b-dgv().act-ch-.16)*d/(Math.PI*2),B=c.vb(o,u);if(u<tc){const v=(u-ch)/(tc-ch);return{p:c.orb(a0+d*v,R,E.h),a:a0+d*v,k:0,fin:a0+d}}
  const k=sm(W3(u,tc,tc+.14)),e=c.orb(0,R,E.h);return{p:[lerp(e[0],B.C[0],k),lerp(e[1],B.C[1],k),.01],a:a0+d,k,fin:a0+d}};
/* la chaîne ne coupe jamais le dôme : elle file droit jusqu'au bord, puis l'épouse */
A.survol=(P,Z,al)=>{const c=[VX,VY],r=LB.DOME_FX.r+9,d=Math.hypot(P[0]-c[0],P[1]-c[1]),aP=Math.atan2(P[1]-c[1],P[0]-c[0]),aT=aP-Math.acos(Math.min(1,r/d)),aZ=Math.atan2(Z[1]-c[1],Z[0]-c[0]),z=aZ>0?aZ-Math.PI*2:aZ;if(z>=aT)return null;const Q=[];for(let i=0;i<=7;i++)Q.push([lerp(P[0],c[0]+Math.cos(aT)*r,i/7),lerp(P[1],c[1]+Math.sin(aT)*r,i/7)]);
  const zr=Math.hypot(Z[0]-c[0],Z[1]-c[1]);for(let i=1;i<=8;i++){const a=lerp(aT,z,i/8),q=lerp(r,Math.max(r,zr-BR*.7),Math.pow(i/8,2));Q.push([c[0]+Math.cos(a)*q,c[1]+Math.sin(a)*q])}return Q};
A.dessine=(g,t,top,dos)=>{const u=g.u,bt=g.list.find(x=>x.k==='ball');if(!bt)return;const c=C(),o=A.o(top),st=A.st(bt,g),raté=st&&st.res&&st.res!=='ok',f=raté?u-st.rt:-1,uu=raté?st.rt:u;if(st&&st.res==='ok'){if(S.cfx&&S.cfx.kind==='boule'&&t>=S.cfx.t0)return;st.res=st.rt=null}   /* relâchée à temps : elle garde tout ce qu'elle a pris jusqu'au contre, qui la renvoie */
  let B=A.balle(o,st,uu,top),p=B.p;const cent=(x,y)=>[x,y];
  /* la chaîne : du bâton au bord droit, puis derrière et devant lui, jusqu'à la boule ; tenue, sa boucle rentre avec elle */
  const deb=B.fin?B.fin*Math.pow(W3(B.a,0,B.fin),3):Math.max(0,B.a-Math.PI*2),al=raté?1-W3(f,0,.25):1;
  if(al>0){const e=c.orb(deb,E.R-14,E.h+4),L=[];for(let j=0;j<=10;j++)L.push(bz2(top,[(top[0]+e[0])/2,Math.max(top[1],e[1])+10],B.a>deb+.05?e:p,j/10));
    X.save();X.globalAlpha*=al;if(dos&&!(B.k>0))chain(X,L,.5,u*6);if(!dos&&B.k>0)chain(X,L,.5,u*6);
    const n=Math.ceil((B.a-deb)/.16);if(n>2){let run=[];const pose=()=>{if(run.length>2)chain(X,run,dos?0:.5,u*6);run=[]};for(let j=0;j<=n;j++){const a=lerp(deb,B.a,j/n),q=c.orb(a,E.R-14*(1-j/n),E.h+4*(1-j/n));if((q[2]<0)===!!dos)run.push(q);else{if(run.length)run.push(q);pose()}}pose()}X.restore()}
  c.pour(st,()=>{const L=window.__LEC;L.dos=dos?1:0;c.anneau(X,u,o);L.dos=0});
  if((p[2]<0)!==!!dos)return;let r=BR*(B.k>0?.86+.14*c.vk(o,st,u):.86)*c.prof(p[2]*.6),rot=-u*9;
  if(raté){const q=sm(clp(f/.24,0,1));p=[lerp(p[0],VX+18,q),lerp(p[1],VY-78,q)];if(f>.24){const w=f-.24;impactV(X,[VX+12,VY-74],w,[VE[3],'#c33',BK[2]],85);if(w>.5)return;p=[VX+18+110*w,VY-78-150*w+560*w*w];r*=1-W3(w,.3,.5)}}
  if(B.k>=1)rot=-6;
  ballDraw(p[0],p[1]+r,r,rot,t);if(B.k>0&&!raté){const v=c.vb(o,u);c.bord(X,p,r*.92,B.k,v.full?1:0,u)}};
return A})();
