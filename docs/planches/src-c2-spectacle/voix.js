/* ================= 3. Le coup final de la Voix =================
   La lumière ne va plus droit au visage : elle court de miroir en miroir, fait le tour de la salle, et la prend de côté. L'instant où elle la touche (-.96 s) ne change pas.
   Au choc, les miroirs éclatent l'un après l'autre, du plus proche d'elle au plus loin ; il en reste des morceaux jusqu'à la fin de la scène. */
const JEU=(()=>{const RT=[10,2,12,3,5],T0=-1.74,TF=-.96,FIN=-.02,PAS=.12;
  const t_=()=>X2.on&&S.phase===2&&S.cine&&S.cine.k==='out'?gt-S.cine.t0-MV.PRE:null;
  const route=()=>RT.filter(i=>!(S.room&&S.room.k[i])),pos=i=>{const s=SHARDS[i];return[s.x+Math.sin(rt*.4+s.o)*12,s.y+Math.cos(rt*.5+s.o)*8]};
  /* instants d'arrivée sur chaque miroir : la lumière prend de la vitesse */
  const arr=n=>[...Array(n+1)].map((_,j)=>j===n?TF:T0+(TF-T0)*Math.pow((j+1)/(n+1),.86));
  const casse=(j,n)=>.02+(n-1-j)*PAS;
  const ruban=(a,b,q,al,t,g,k)=>{const c=ctx,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,N=Math.max(6,Math.ceil(L*q/14)),pl=.9+.1*Math.sin(t*23+k);
    for(const[w,col,o]of[[13,'255,176,84',.26],[7,'255,214,138',.72],[3.1,'255,250,232',1]]){const A=[],B=[];for(let i=0;i<=N;i++){const u=i/N*q,s=Math.sin(Math.PI*u)*2.6*Math.sin(u*9-t*15+k),ep=w*g*pl*(1+.16*Math.sin(u*17-t*31+k))*(q<1?1-.8*(i/N)**3:1),x=a[0]+dx*u+nx*s,y=a[1]+dy*u+ny*s;A.push([x+nx*ep,y+ny*ep]);B.push([x-nx*ep,y-ny*ep])}
      c.fillStyle=`rgba(${col},${o*al})`;c.beginPath();A.concat(B.reverse()).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
    c.save();for(let i=0;i<7;i++){const u=((t+9)*2.1+hz2(i,72+k))%1*q;c.globalAlpha=.9*al*Math.sin(Math.PI*u);c.fillStyle='#fff2cc';c.beginPath();c.arc(a[0]+dx*u+nx*(hz2(i,73)-.5)*30,a[1]+dy*u+ny*(hz2(i,73)-.5)*30,1+1.2*hz2(i,74),0,TAU2);c.fill()}c.restore()};
  X2.coup=(t,o)=>{if(t>1.6)return;const O=o.ORB(),R=route(),n=R.length,AR=arr(n),f=o.face(Math.min(t,-.001)),P=[[O.x,O.y],...R.map(pos),[f.x+7,f.y+1]],c=ctx;
    /* la lanterne se charge */const ch=ez2((t+2.1)/.3)*(1-ez2((t-T0-.05)/.3));if(ch>0){VO.gl(c,O.x,O.y,30+58*ch,'255,206,120',.8*ch);G2.charge(c,[O.x,O.y],t+2.1,.34)}
    /* les tronçons : chacun s'éteint quand son miroir éclate */
    for(let j=0;j<=n;j++){const a=j?AR[j-1]:T0,q=cl2((t-a)/(AR[j]-a)),fin=j===0?casse(0,n):casse(Math.min(j-1,n-1),n),z=(1-ez2((t-fin+.03)/.09));if(q<=0||z<=0)continue;const plein=ez2((t+.5)/.42);ruban(P[j],P[j+1],q,z,t,(.78+.6*plein)*(j===n?1.25:1)*z,j*7);if(q<1){const x=lp2(P[j][0],P[j+1][0],q),y=lp2(P[j][1],P[j+1][1],q);VO.gl(c,x,y,40,'255,226,160',.9)}}
    if(t>T0&&t<casse(0,n))VO.gl(c,O.x,O.y,46,'255,214,140',.8);
    /* son visage se remplit, la lumière sort par les fêlures */
    const k=ez2((t-TF)/.3)*(t<0?1:Math.exp(-t*4));if(k>.01){const g=ez2((t+.9)/.72);VO.gl(c,f.x,f.y,52+80*g,'255,204,122',(.34+.3*g)*k);c.save();c.globalCompositeOperation='screen';for(let i=0;i<5;i++){const an=[-2.35,-1.1,-.35,.55,1.75][i]+.05*Math.sin(t*3+i*2),l=(18+[40,66,30,54,36][i]*g)*(t<0?1:1+t*2),w=[2.2,3.4,1.8,3,2][i]*g+.4,X=Math.cos(an),Y=Math.sin(an);c.globalAlpha=.55*g*k;c.fillStyle=i%2?'#ffd790':'#fff1c8';c.beginPath();c.moveTo(f.x+X*27-Y*w,f.y+Y*27+X*w);c.lineTo(f.x+X*(27+l),f.y+Y*(27+l));c.lineTo(f.x+X*27+Y*w,f.y+Y*27-X*w);c.closePath();c.fill()}c.restore()}
    /* la rupture : du verre, et l'air qui part d'elle */
    if(t>FIN&&t<1.3)verre2(f.x,f.y,t-FIN,34,460,44,1)};
  /* ---- les miroirs du trajet ---- */
  /* fragments : un éventail autour du point frappé ; deux restent en l'air, les autres tombent */
  const C0=[.06,-.02],FR=MIR_FORME.flatMap((p,i)=>{const q=MIR_FORME[(i+1)%5],m=[(p[0]+q[0])/2+(hz2(i,5)-.5)*.1,(p[1]+q[1])/2+(hz2(i,6)-.5)*.1];return[[C0,p,m],[C0,m,q]]}),RESTE=[1,2,6];
  const frag=(c,T,s,al,or)=>{const pt=T.map(p=>[p[0]*s,p[1]*s]);c.globalAlpha=al;c.beginPath();pt.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle='rgba(104,160,172,.55)';c.fill();if(or>0){c.fillStyle=`rgba(255,206,120,${.8*or})`;c.fill()}c.beginPath();c.moveTo(pt[0][0],pt[0][1]);c.lineTo(pt[1][0],pt[1][1]);c.lineTo((pt[1][0]+pt[2][0])/2,(pt[1][1]+pt[2][1])/2);c.closePath();c.fillStyle='rgba(224,250,246,.42)';c.fill();c.strokeStyle='rgba(232,255,250,.75)';c.lineWidth=1.1;c.beginPath();c.moveTo(pt[0][0],pt[0][1]);c.lineTo(pt[1][0],pt[1][1]);c.lineTo(pt[2][0],pt[2][1]);c.stroke()};
  const angle=(j,P)=>{const a=P[j],b=P[j+1],d=P[j+2],u=(p,q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[(q[0]-p[0])/L,(q[1]-p[1])/L]},A=u(b,a),B=u(b,d);return Math.atan2(A[1]+B[1],A[0]+B[0])};
  const b2=bg2;bg2=function(){const t=t_();if(t==null)return b2();const R=route(),n=R.length,AR=arr(n),g0=S.shardGone;S.shardGone=Object.assign({},g0);R.forEach(i=>S.shardGone[i]=1e12);try{b2()}finally{S.shardGone=g0}
    const O=[S.orbX||HX+40,S.orbY||GY-170],P=[O,...R.map(pos),[VPOS[0].x,VPOS[0].y-90]];
    /* la salle s'assombrit un peu : c'est la lumière qui la dessine */
    const n0=.34*ez2((t+2)/.5)*(1-ez2((t-.1)/.9));if(n0>.01)src(c=>{c.fillStyle=`rgba(5,8,22,${n0})`;c.fillRect(-60,-60,W+120,H+120)});
    src(c=>R.forEach((i,j)=>{const s=SHARDS[i],p=pos(i),v=t-AR[j],z=t-casse(j,n),tour=ez2((t+2.1)/.32),an=angle(j,P),r0=s.r+rt*s.v,d=Math.atan2(Math.sin(an-r0),Math.cos(an-r0)),re=t<casse(j,n)?0:ez2((z-.2)/3)*.6,r=r0+d*tour*(1-re)+(v>0&&z<0?Math.sin(v*70)*.05*Math.exp(-v*3)+Math.sin(t*66+i)*.02:0),k=s.s*(1.05+.12*tour),or=v>0?Math.min(1,v/.05)*(z<0?1:Math.exp(-z*5)):0;
      if(or>0)glowC(p[0],p[1],k*3.1,'255,200,112',.55*or);
      if(z<0){c.save();c.translate(p[0],p[1]);c.rotate(r);const bk=v>0?5*Math.exp(-v*8):0;c.translate(-bk,0);const g=ctx;mirSalle(k);if(or>0){mirP(MIR_FORME,`rgba(255,202,112,${.78*or})`,k);mirP([MIR_FORME[0],MIR_FORME[4],MIR_FORME[3],[.02,.12]],`rgba(255,246,214,${.6*or})`,k);/* il se fêle sous la lumière */
            const q=cl2((t+.55)/.5);if(q>0){c.strokeStyle='#fffdf0';c.lineWidth=1.2;c.beginPath();for(const T of FR){c.moveTo(C0[0]*k,C0[1]*k);c.lineTo(lp2(C0[0],T[1][0],q)*k,lp2(C0[1],T[1][1],q)*k)}c.stroke()}}c.restore();return}
      FR.forEach((T,m)=>{const cx=(T[0][0]+T[1][0]+T[2][0])/3,cy=(T[0][1]+T[1][1]+T[2][1])/3,co=Math.cos(r),si=Math.sin(r),ux=cx*co-cy*si,uy=cx*si+cy*co,L=Math.hypot(ux,uy)||1;
        if(RESTE.includes(m)){const e=vf2(cl2(z/.5)),dr=.30*e;c.save();c.translate(p[0]+ux/L*k*dr+Math.sin(rt*.6+m*2)*2,p[1]+uy/L*k*dr+Math.sin(rt*.8+m+i)*2.5);c.rotate(r+(m%2?1:-1)*.22*e+Math.sin(rt*.5+m)*.05);frag(c,T,k,.92,or);c.restore()}
        else{const X=p[0]+ux/L*(8+150*(.5+hz2(m,i)))*z,vy=uy/L*120-70*hz2(m,i+3),Y=p[1]+vy*z+430*z*z,yf=GY+6+18*hz2(m,i+7);if(Y<yf&&z<3){c.save();c.translate(X,Y);c.rotate(r+(hz2(m,i+5)-.5)*13*z);c.scale(1,.35+.65*Math.abs(Math.cos(z*7+m)));frag(c,T,k,1,or);c.restore()}
          else if(z<3){/* il entre dans l'eau : la même ride que les larmes */const D=vy*vy+4*430*(yf-p[1]),tz=(-vy+Math.sqrt(Math.max(0,D)))/860,xz=p[0]+ux/L*(8+150*(.5+hz2(m,i)))*tz;(X2.rides||(X2.rides=[])).push([xz,z-tz,yf])}}});
      if(z<.9)verre2(p[0],p[1],z,14,300,91+i,1)}))};
  const sous=MV.sous;MV.sous=function(){const L=X2.rides;X2.rides=null;if(L&&t_()!=null)for(const[x,u,y]of L)if(u<1)MV.ride(x,u/1,44,.7,y);return sous.apply(this,arguments)};
  /* le Veilleur tire plus tôt : il lève son bâton, frappe l'air, puis tient le rayon à bout de bras */
  const A=[[-2.1,-1.42],[-1.93,-1.92],[-1.82,-1.95],[-1.72,-.50,1],[-.5,-.62],[-.05,-.56],[.35,-.70],[1.0,-1.42]],B=[[-2.1,0],[-1.93,-.11],[-1.82,-.12],[-1.72,.16,1],[-.5,.12],[-.05,.15],[1.0,.02]];
  const dh=drawHero;drawHero=function(){const t=t_();if(t!=null&&t<1)S.heroPose={staffA:cle2(t,A)+(t>-1.6&&t<0?.012*Math.sin(t*47):0),lean:cle2(t,B)};dh()};
  return{t:t_}})();
