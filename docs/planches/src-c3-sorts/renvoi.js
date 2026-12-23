/* ---- la boule du vortex renvoyée dans la tête (Kevin, 23 déc. 2026, 14 h 19) : quand le dernier geste d'un sort est un relâcher, le contre lance la boule déjà pleine au lieu de ramasser le sort au sol.
   fronde : elle tournoie au-dessus du Veilleur, de plus en plus vite, puis file. Le coup touche à l'instant du contre d'aujourd'hui. ---- */
const RVT=(()=>{const A={},w=(u,a,b)=>cl((u-a)/((b-a)||1),0,1),TF=.36,TETE=[MOUTH[0]-12,MOUTH[1]-14];
const D={ronce:{mat:'thorn',N:26,seed:11},ronde:{mat:'leaf',N:40,seed:12},vesse:{mat:'spore',N:46,seed:13},essaim:{mat:'fly',N:30,seed:14},rafale:{mat:'gust',N:56,seed:16}},DEM={thorn:'ronce',leaf:'ronde',spore:'vesse',fly:'essaim',gust:'rafale'};
const Z=k=>CTA[k]||CTB[k],cible=k=>CTA[k]?FACE:TETE;
/* le dernier geste de la série, s'il est un relâcher à vortex réussi */
A.der=ser=>{const d=ser.th.reduce((a,b)=>b.ti>a.ti?b:a);return!ser.rage&&!ser.fin&&!ser.fail&&d.vtx&&d.g==='rel'&&d.res==='ok'?d:null};
A.kind=o=>!RAGESC&&THS.every(h=>h.b<=o.b+.01&&h.res!=='bad')?DEM[o.mat]:null;
/* où est la boule, x s après le relâcher (3e valeur : sa taille, plus grande quand elle passe devant) ; H = instant du coup */
const pos=(k,x,H)=>{const F=cible(k),s=H-TF;
  if(x>s){const v=w(x,s,H),z=.3*v+.7*Math.pow(v,2.4),S=pos(k,s,H),p=bzAt(S,[VX-20,GYW-400],F,z);return[p[0],p[1],lerp(S[2],1.05,v)]}
  const q=w(x,0,s);
  const n=H>1.6?5:3,a=n*Math.PI*(.42*q+.58*q*q),e=ez(w(x,0,.42)),R=88+14*q,E=[VX+6+Math.cos(a)*R,GYW-220+Math.sin(a)*R*.36];return[lerp(BALL[0],E[0],e),lerp(BALL[1],E[1],e),1+.16*Math.sin(a)*e]};
/* le Veilleur : lanterne levée tant que la boule tournoie, il la lance vers le boss au moment où elle part */
A.heros=t=>{const cf=GS().cfx;if(!cf||!D[cf.kind])return null;const l=A.der(cf.ser);if(!l)return null;const d=t-l.okT,H=cf.t0-l.okT+Z(cf.kind).hit-.25,s=H-TF;if(d<0||d>H+1)return null;
  return d<s-.03?{pose:'raise',o:{k:ez(w(d,0,.22))}}:{pose:'counter',o:{k:Math.sin(w(d,s-.03,s+.11)*Math.PI/2)*(1-sm(w(d,H+.45,H+1)))}}};
const mat=m=>SN.VM[m]?Object.assign({},VMAT[m],SN.VM[m]):VMAT[m];
const brin=(c,M,i,p,s,rot,al,am)=>{if(M.sh==='leaf'){c.save();c.globalAlpha*=al;leafA(c,p[0],p[1],s,rot,M.cols[i%4],am);c.restore()}else vchip(c,M,i,p[0],p[1],s,rot,al)};
A.boule=(c,k,x,H,T)=>{const o=D[k],M=mat(o.mat),N=o.N,F=cible(k),V=vset('rv'+k,{mat:o.mat,N,seed:o.seed}),sz=i=>V.sz[i]*1.35,s=H-TF;
  if(x<H){const P=pos(k,x,H),Q=pos(k,Math.max(0,x-.02),H),v=x>s?w(x,s,H):0,an=Math.atan2(P[1]-Q[1],P[0]-Q[0]),am=sm(w(x,.25,.75)),arm=sm(w(x,s-.3,s)),r=31*(1+.1*bump(x,0,.1,.3)-.06*arm+.06*v)*P[2],kx=1+.42*v,ky=1-.2*v,sp=(x*3.2+(x>s?(x-s)*14:0)+arm*1.2);
    const ca=Math.cos(an),sa=Math.sin(an),et=(a,R)=>{const u=Math.cos(a-an)*R*kx,h=Math.sin(a-an)*R*ky;return[P[0]+ca*u-sa*h,P[1]+sa*u+ca*h]};
    /* le sillage : des éléments arrachés à la boule, sur le chemin qu'elle vient de prendre */
    const vit=Math.hypot(P[0]-Q[0],P[1]-Q[1])/.02;if(vit>160&&x>.05){const g=Math.min(1,vit/900);for(let i=0;i<16;i++){const R=V.rr[i],lag=.02+.12*(i+R[0])/16,xx=x-lag;if(xx<0)continue;const p=pos(k,xx,H);brin(c,M,i,[p[0]+(R[1]-.5)*44*(.4+lag*6),p[1]+(R[2]-.5)*44*(.4+lag*6)],sz(i)*(1-lag*4),x*9+i,g*(1-lag/.15),am)}
      if(v>0){const tr=[];for(let i=0;i<9;i++)tr.push(pos(k,Math.max(s,x-i*.016),H));amber(c,tr,3,.75*sm(v*2))}}
    noyau(c,o.mat,P[0],P[1],r,{seed:o.seed,time:T,gy:GYW});
    for(let i=0;i<N;i++){const p=et(i*2.39996+sp,r*.92*Math.sqrt((i+.5)/N));brin(c,M,i,p,sz(i),i*2.4*2+i+sp,1,am)}
    noyauDessus(c,o.mat,P[0],P[1],r,.45+.55*am,o.seed);return}
  /* le coup : la boule éclate sur sa tête, ses éléments passent derrière lui et retombent */
  const d=x-H;if(k==='essaim'){for(let i=0;i<N;i++){const R=V.rr[i],tg=ANTP[i%ANTP.length],tp=.22+(i%ANTP.length)*.035,j=i>=ANTP.length;if(!j&&d>tp)continue;const e=ez(w(d,0,j?.6:tp)),a=R[0]*TAU,al=j?1-w(d,.35,.9):1;if(al<=0)continue;
      firefly(c,j?F[0]+Math.cos(a)*(60+190*R[1])*e:lerp(F[0],tg[0],e)+Math.cos(a)*50*Math.sin(e*Math.PI),j?F[1]+Math.sin(a)*(40+110*R[1])*e-30*e:lerp(F[1],tg[1],e)+Math.sin(a)*40*Math.sin(e*Math.PI),al,false,1.15)}
    ANTP.forEach((p,i)=>{const z=d-.22-i*.035;pop3(c,p[0],p[1],z,26);shards(c,p[0],p[1],z,5,['#c9bd94','#8a7f61',B3.AMB[2]],160,70+i)})}
  else if(k==='vesse'){sporesA(c,F[0]-6,F[1],d,90,125,5,true);VECHO.forEach((p,i)=>{const e=CTA.vesse.echo[i]-CTA.vesse.hit;if(d>e-.25&&d<e)vesseL(c,p[0],p[1],12*ez(w(d,e-.25,e)),0);sporesA(c,p[0],p[1],d-e,26,46,9+i,false)})}
  else if(d<1.7)for(let i=0;i<N;i++){const R=V.rr[i],a=-.5+(R[0]-.5)*3.6,vv=(k==='ronce'?230:190)+R[1]*330,f=1-Math.exp(-d*3.4),lo=k==='ronce'?560:150,p=[F[0]+Math.cos(a)*vv*f*.62+(k==='ronce'?0:Math.sin(d*5+i)*16*d),Math.min(GYW+6+R[2]*22,F[1]+Math.sin(a)*vv*f*.55+lo*d*d*(.35+.5*R[3]))],al=1-w(d,.9+R[2]*.4,1.25+R[2]*.4);if(al>0)brin(c,M,i,p,sz(i),i+d*(4+R[3]*7)*(i%2?1:-1),al,1-w(d,.2,.8))}
  shards(c,F[0],F[1],d,16,BARKC,290,60);pop3(c,F[0],F[1],d,72)};
/* avant le départ du contre : la scène du sort tient encore la boule */
A.sort=(c,k,d,T)=>A.boule(c,k,d,(CTA[k]?SP.p3a:SP.p3b).lag.n+Z(k).hit-.25,T);
A.contre=(cf,u,T)=>{const k=cf.kind,t=A.der(cf.ser),h=Z(k).hit,F={over:c=>{const d=T-t.okT,H=h-u+d;if(!dos(d,H))A.boule(c,k,d,H,T)}},dos=(d,H)=>{const s=H-TF,q=d/s;return d>.42&&q<1&&Math.sin((H>1.6?5:3)*Math.PI*(.42*q+.58*q*q))<0},B=c=>{const d=T-t.okT,H=h-u+d;if(dos(d,H))A.boule(c,k,d,H,T)};GES.hT=h;
  if(CTA[k])sceneS(u,T,h,Object.assign({mid:c=>{if(k==='vesse')DF(T3.ves).X.forEach(x=>puffball(c,x,GYW+6,1,0,.2));B(c)}},F),'c_balle');else sceneC(T,{},Object.assign({mid:B},F),k==='rafale'?k:'tete',u)};
A.hits=k=>{const h=Z(k).hit,F=cible(k);return k==='vesse'?[[h,F,1],[CTA.vesse.echo[0],VECHO[0],.4],[CTA.vesse.echo[1],VECHO[1],.4]]:[[h,F,1]]};
GES.heros=A.heros;return A})();
