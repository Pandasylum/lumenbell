/* ---- les gestes de la souche, sort par sort : le corps fait le sort. Aucun temps de jeu ici : tout est calé sur les coups de la table (SP.p3a). ----
   mains : écarts depuis la position de repos [instant, x, y, allure 0 douce / 1 chute / 2 élan, ouverture] ; deux sorts qui s'enchaînent se fondent en 0,35 s */
const GES=(()=>{const A_={on:true},w=(u,a,b)=>cl((u-a)/((b-a)||1),0,1),mix=(a,b,k)=>a+(b-a)*k,bmp=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b);
const EA=[sm,x=>x*x*x,x=>1-Math.pow(1-x,3)],su=(T,u)=>{let n=1;while(n<T.length-1&&T[n][0]<u)n++;const a=T[n-1],b=T[n],q=EA[b[3]||0](w(u,a[0],b[0]));return[1,2,4].map(i=>mix(a[i]==null?.5:a[i],b[i]==null?.5:b[i],q))};
const TE=['#453d2d','#26241c','#817757'];
/* chaque geste rend : L, R (x, y, ouverture), penche, tasse (écrasement), choc [instant, x, force], tremble, seve, enfonce (mains en terre) */
const G={
 semis(lt){const Q=DF(T3.semis),h=Q.h.map(q=>q[0]),[a,b]=Q.R,L=[[0,0,0],[.2,24,-96,2,.9],[.33,32,-132,0,1],[.45,0,2,1,.2],[.7,0,0]],R=[[0,0,0],[.23,-24,-96,2,.9],[.36,-32,-132,0,1],[.48,0,2,1,.2],[.66,0,0],[.8,-16,-74,2,.9],[.92,0,2,1,.2],[1.04,0,0]];
   h.forEach((t,i)=>{const M=i%2?R:L,s=i%2?-1:1;if(t-.4>M[M.length-1][0])M.push([t-.42,0,0]);M.push([t-.13,14*s,-58,2,1],[t-.05,14*s,-60,0,1],[t+.03,0,2,1,.15],[t+.2,0,0])});
   for(const [M,s]of[[L,1],[R,-1]]){const z=M[M.length-1][0];M.push([Math.max(z+.05,a-.35),0,0],[a+.25,18*s,-86,0,.8],[b-.2,30*s,-138,0,1],[b-.09,32*s,-142,0,1],[b+.02,0,2,1,.1],[b+.35,0,0],[99,0,0])}
   const c=[[.45,-264,1.2],[.48,268,1.2],[.92,268,.8]].concat(h.map((t,i)=>[t+.03,i%2?268:-264,.6]),[[b+.02,-264,1.1],[b+.02,268,1.1]]);
   return{L:su(L,lt),R:su(R,lt),penche:.035*bmp(lt-.05,.28,.12)-.05*bmp(lt-.42,.06,.35)+.022*Math.sin(lt*40)*bmp(lt-.45,.05,.5)+h.reduce((z,t,i)=>z+(i%2?.028:-.028)*bmp(lt-t+.04,.07,.28),0)+.045*sm(w(lt,a,b-.1))*(1-w(lt,b-.09,b+.02))-.06*bmp(lt-b+.03,.05,.32),
     tasse:.03*bmp(lt,.3,.12)-.045*bmp(lt-.43,.05,.25)+.03*sm(w(lt,a,b-.1))*(1-w(lt,b-.09,b+.02))-.04*bmp(lt-b+.02,.05,.3),choc:c,tremble:1.8*sm(w(lt,a+.2,b-.1))*(1-w(lt,b-.05,b+.05)),seve:.5*sm(w(lt,a,b-.1))*(1-sm(w(lt,b,b+.4)))}},
 ronde(lt){const Q=DF(T3.ronde),[a,b]=Q.H[0],z=Q.sw,to=(lt-.9)*6.2,k=sm(w(lt,.75,1))*(1-sm(w(lt,b-.32,b-.12))),sr=1-.45*w(lt,1,b);
   const L=[[0,0,0],[.28,34,-22,0,.6],[.85,-34,-176,2,1],[b-.34,-20,-168,0,1],[b-.06,64,-150,1,.05],[b+.1,-40,-196,2,1],[b+.24,-42,-190,0,1],[b+.52,0,2,1,.4],[b+.75,0,0],[99,0,0]],R=[[0,0,0],[.33,-34,-22,0,.6],[.9,34,-176,2,1],[b-.34,20,-168,0,1],[b-.06,-64,-150,1,.05],[b+.1,40,-196,2,1]].concat(z?[[z-.62,26,-214,0,1],[z-.5,30,-218,0,1],[z-.3,-86,-196,1,1],[z-.16,-96,-150,2,.8],[z+.14,0,2,1,.3],[z+.35,0,0],[99,0,0]]:[[b+.24,42,-190,0,1],[b+.55,0,2,1,.4],[b+.8,0,0],[99,0,0]]);
   const l=su(L,lt),r=su(R,lt);l[0]+=44*k*sr*Math.cos(to);l[1]+=40*k*sr*Math.sin(to);r[0]+=44*k*sr*Math.cos(to+.9);r[1]+=40*k*sr*Math.sin(to+.9);
   return{L:l,R:r,penche:.045*k*Math.sin(to)-.05*bmp(lt-b+.12,.07,.1)+.075*bmp(lt-b-.02,.07,.4)+(z?.05*bmp(lt-z+.75,.22,.12)-.075*bmp(lt-z+.4,.14,.4):0),tasse:.025*sm(w(lt,.3,.9))*(1-sm(w(lt,b,b+.5)))-.035*bmp(lt-b-.5,.05,.25),choc:[[b+.52,-264,1]].concat(z?[[z+.14,268,1]]:[[b+.55,268,1]]),tremble:1.2*bmp(lt-b,.03,.25),seve:.35*k}},
 ves(lt){const Q=DF(T3.ves),t=Q.o.map(o=>o[1]).concat(Q.G?[Q.G[2]]:[]),f=Math.max(...t)+.22,P=(s)=>{const o=s*7;return[[0,0,0],[.24+(s<0?.04:0),20*s,-112,2,1],[.3+(s<0?.04:0),22*s,-116,0,1],[.44+(s<0?.04:0),26*s,44,1,.15],[f,26*s,44,0,.15],[f+.22,20*s,-50,2,.9],[f+.42,0,2,1,.4],[f+.55,0,0],[99,0,0]]},l=su(P(1),lt),r=su(P(-1),lt);let pn=0,ta=0,sv=0;
   t.forEach((x,i)=>{const s=i%2?1:-1,p=bmp(lt-x+.36,.3,.08),q=bmp(lt-x,.05,.26);pn+=s*(.042*p-.05*q);ta+=-.035*p+.035*q;sv+=.5*p;(i%2?r:l)[1]+=14*p-10*q});
   return{L:l,R:r,penche:pn+.03*bmp(lt-.04,.25,.12),tasse:ta-.03*bmp(lt-.42,.05,.25),choc:[[.44,-238,1.3],[.48,242,1.3],[f+.1,-242,.9],[f+.1,246,.9]],tremble:1.2*t.reduce((z,x)=>z+bmp(lt-x+.3,.26,.06),0),seve:.25*sm(w(lt,.44,.7))*(1-sm(w(lt,f,f+.3)))+sv,dig:1}},
 ports(lt){const Q=DF(T3.ports).map(q=>q[0]),n=Q.length,L=[[0,0,0],[.12,16,-84,2,1],[.17,18,-88,0,1],[.3,26,40,1,.15]],R=[[0,0,0]];let pn=.03*bmp(lt,.14,.12),ta=0;
   Q.forEach((t,i)=>{const d=i?Q[i-1]+.42:.3;L.push([Math.max(d+.01,t-.02),26,48,0,.15],[t+.14,-22,-92,2,1],[t+.24,-24,-94,0,1],i<n-1?[t+.42,26,40,1,.15]:[t+.46,0,2,1,.4]);R.push([d+.2,0,0],[t-.02,-14,2,0,.2],[t+.12,16,-46,2,1],[t+.36,0,2,1,.3]);
     pn+=-.06*sm(w(lt,d,t-.05))*(1-sm(w(lt,t-.02,t+.1)))+.075*bmp(lt-t-.01,.1,.36)-.012*Math.sin((lt-d)*9)*sm(w(lt,d,d+.3))*(1-w(lt,t-.2,t));ta+=-.02*sm(w(lt,d,t-.05))*(1-sm(w(lt,t-.02,t+.1)))+.03*bmp(lt-t-.01,.08,.25)});
   L.push([99,0,0]);R.push([99,0,0]);return{L:su(L,lt),R:su(R,lt),penche:pn,tasse:ta,choc:[[.3,-238,1.2]].concat(Q.map((t,i)=>[i<n-1?t+.42:t+.46,i<n-1?-238:-264,1])),tremble:Q.reduce((z,t)=>z+1.4*bmp(lt-t+.5,.42,.08),0),seve:.3*Q.reduce((z,t)=>z+bmp(lt-t+1,.9,.2),0),dig:1}}};
const melange=(a,b,k)=>{const o={};for(const n of['L','R'])o[n]=a[n].map((v,i)=>mix(v,b[n][i],k));for(const n of['penche','tasse','tremble','seve'])o[n]=mix(a[n]||0,b[n]||0,k);o.dig=k<.5?a.dig:b.dig;o.choc=b.choc;return o};
A_.souche=(nm,lt,T,o)=>{let g=G[nm](lt);const k=sm(w(lt,0,.35));
  if(k<1){const st=T-lt,p=(GS().sps||[]).filter(s=>s.st<st-.05&&G[s.nm]&&T-s.st<SC[s.nm].d&&!(s.cut!=null&&T>s.cut)).pop();if(p)g=melange(G[p.nm](T-p.st),g,k)}
  const A=armsRest(T);for(const n of['L','R']){const a=A[n],q=g[n],s=n==='L'?-1:1,hv=cl(-q[1]/150,0,1);a.fi=[a.fi[0]+q[0],a.fi[1]+q[1]];a.el=[a.el[0]+q[0]*.5+s*26*hv,a.el[1]+q[1]*.62];a.open=q[2];a.dig=q[1]>8&&g.dig?1:0;a.dir=[mix(a.dir[0],s*.25,hv),mix(1,-1,sm(hv*1.6))]}
  const ch=g.choc.reduce((z,[t,,f])=>z+f*bmp(lt-t,.02,.24),0);
  return{A,S:{lean:g.penche*1.6,shake:(g.tremble||0)+1.6*ch,vein:g.seve,jaw:.6*Math.min(1,Math.abs(g.penche)*9)},fin:S=>{S.bs=[S.bs[0]*(1-g.tasse*1.05),S.bs[1]*(1+g.tasse*1.5)]},
    sol:c=>g.choc.forEach(([t,x,f],i)=>{const v=lt-t;if(v<0||v>.8)return;shards(c,STX+x,STY+8,v,Math.round(7*f),TE,130*f,i*7+3);SN.motte(c,STX+x,STY+10,Math.sin(Math.min(1,v/.4)*Math.PI)*.8*f,54,i+5)})}};
/* le cerf du Bois : il soulève la tête et la replante dans la terre à chaque racine ; il hisse la branche, puis l'abat */
A_.bois=(P,lt,taps,H,low)=>{let n=0,h=0,p=0,d=0;for(const t of taps){const a=bmp(lt-t+.5,.32,.12),b=bmp(lt-t+.1,.1,.36);n+=.2*a-.1*b;h+=.12*a-.08*b;p+=.04*a-.05*b;d+=-6*a+13*b;P.bx=(P.bx||0)+24*a*low}
  for(const [a,b]of H){const k=sm(w(lt,a-.2,a+.6))*(1-w(lt,b-.28,b-.03)),q=bmp(lt-b+.06,.08,.4);n+=.3*k-.12*q;h+=.18*k-.08*q;p+=.07*k-.05*q;d+=-6*k+15*q;P.bx=(P.bx||0)+46*k*low;P.jaw=Math.max(P.jaw||0,.5*k);P.vein=Math.max(P.vein,.8*k)}
  P.neck=(P.neck||0)+n*low;P.head=(P.head||0)+h*low;P.pitch=(P.pitch||0)+p*low;P.drop=(P.drop||0)+d*low;
  const g=lt-.12;if(g>0&&g<.9){const v=Math.max(0,Math.sin(g/.45*Math.PI*1)),u=(g%.45)/.45;P.feet.fn=[P.feet.fn[0]-18*Math.sin(u*Math.PI)+22*u,-30*Math.sin(u*Math.PI)]}
  const z=taps.concat(H.map(q=>q[1])).reduce((m,t)=>m+bmp(lt-t+.42,.2,.18),0);if(z>0&&g>=.9)P.feet.fn=[P.feet.fn[0]-6*z,-26*z]};
return A_})();
