/* ---------- l'Ancien de Rouille : ses gestes de combat et ses contres (planches docs/planches/c2-ancien-gestes.html et c2-ancien-contres.html, décision docs/decisions/2026-12-23-ancien-animations.md) ---------- */
/* le mouvement de l'Ancien, commun à ses gestes et à ses contres */
const CRANS=(()=>{const sm=k=>k*k*(3-2*k),lourd=k=>k*k*k;
  /* c'est une machine : elle n'accélère pas en douceur. Elle arme cran par cran (un coup sec, un petit recul de cliquet, une tenue), lâche d'un bloc, et s'arrête net en vibrant */
  const PAS=.13,crans=(k,d)=>{if(d<.09)return sm(k);const n=Math.max(1,Math.round(d/PAS)),u=k*n,i=Math.min(n-1,Math.floor(u)),f=u-i,m=.52,v=f<m?(f/m)**2*(3-2*f/m):1+.10*Math.sin((f-m)/(1-m)*Math.PI*2)*(1-(f-m)/(1-m));return(i+v)/n},
    butee=(k,d)=>{const m=Math.min(.7,.075/Math.max(d,.01));return k<m?1-(1-k/m)**2:1+.07*Math.sin((k-m)*d*70)*Math.exp(-(k-m)*d*16)*(1-k)};
  /* clés : [temps, valeur, allure] ; allure : rien = par crans, 1 = départ sec et butée, 2 = de plus en plus vite */
  const cle=(t,l)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0]){const d=l[i][0]-l[i-1][0],k=(t-l[i-1][0])/d,a=l[i][2];return l[i-1][1]+(l[i][1]-l[i-1][1])*(a===1?butee(k,d):a===2?lourd(k):crans(k,d))}return l[l.length-1][1]};
  return cle})();
/* Contres de l'Ancien de Rouille : son poids, son fer et son eau se retournent contre lui. Départ c.t, impact c.t+hitAt (table R_CNT), rien d'autre ne change. */
const AG=(()=>{const{TAU,sin,cos,c1,sm,vif,lp,H,cle,poly}=CK;
  const coeur=()=>{const h=heartPos();return{x:h.x,y:h.y}},tete=()=>{const q=ANCIEN.q,X=heartPos().x+12;return q&&q.head?{x:X+q.head[0],y:GY+q.head[1]}:{x:664,y:GY-252}},lampe=()=>({x:S.orbX||HX+40,y:S.orbY||HY-40});
  const dans=(f)=>x=>{const c=ctx;ctx=x;try{f(x)}finally{ctx=c}};
  /* un objet de fer changé en lumière : son modelé reste, l'or vient d'en haut, le dessous garde son ombre, la braise court dans ses creux */
  const dore=(x,w,h)=>{const pose=(op,al,f)=>{x.save();x.globalCompositeOperation=op;x.globalAlpha=al;f();x.restore()},cp=()=>{const k=document.createElement('canvas');k.width=x.canvas.width;k.height=x.canvas.height;k.getContext('2d').drawImage(x.canvas,0,0);return k},M=LB.matiere,K0=cp();
    const g=x.createLinearGradient(0,0,w*.35,h);g.addColorStop(0,M.T('or',.95));g.addColorStop(.45,M.T('or',.72));g.addColorStop(1,M.T('or',.46));pose('source-atop',.72,()=>{x.fillStyle=g;x.fillRect(0,0,w,h)});
    pose('source-atop',.55,()=>{x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='overlay';x.drawImage(K0,0,0)});
    const m=document.createElement('canvas');m.width=K0.width;m.height=K0.height;const y=m.getContext('2d'),r=m.width/w;y.scale(r,r);for(let i=0;i<26;i++){const X=H(i,801)*w,Y=H(i,802)*h,a=.6+.7*H(i,803),l=w*(.05+.1*H(i,804)),P=[];for(let j=0;j<=6;j++){const u=j/6-.5;P.push([X+cos(a)*l*u*2+sin(u*9+i)*4,Y+sin(a)*l*u*2+cos(u*7+i)*4])}M.plein(y,P,1.4+2.6*H(i,805),M.T('or',.95,.8),M.fus)}
    y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='destination-in';y.drawImage(K0,0,0);pose('source-over',.75,()=>{x.setTransform(1,0,0,1,0,0);x.drawImage(m,0,0)});
    /* l'arête prend le jour, en haut à gauche */const e=cp(),z=e.getContext('2d');z.globalCompositeOperation='source-in';z.fillStyle='#fff4cf';z.fillRect(0,0,e.width,e.height);z.globalCompositeOperation='destination-out';z.drawImage(K0,2.2*r,2.6*r);pose('source-over',.85,()=>{x.setTransform(1,0,0,1,0,0);x.drawImage(e,0,0)})};
  /* le fer cogné : la tôle se fend, la rouille saute, des éclats de lumière suivent le coup */
  const choc=(x,y,v,o)=>{if(v<0)return;const f=o.f||1,d=o.dir||0;glowC(x,y,70*f,'255,186,92',.8*(1-c1(v,.04,.42)));for(let i=0;i<4;i++)CK.fente(x+(H(i,o.sd)-.5)*14,y+(H(i,o.sd+1)-.5)*14,d+[-1.9,-.5,.8,2.3][i],[34,46,40,28][i]*f,3*(1-c1(v,.3,.8)),v/.07,1,o.sd+i);
    CK.chasse(x,y,v,{dir:d+Math.PI,ev:1.2,R:120*f,n:6,e:11,sd:o.sd,d:.26});CK.bris(x,y,v,{n:Math.round(16*f),dir:d-1.3,ev:2.8,v:340*f,r:7.5,pal:'rouille',pal2:'or',sd:o.sd+3,lx:50*f,ly:50*f,sol:GY+6});CK.bris(x,y,v,{n:9,dir:d+Math.PI,ev:1.7,v:430*f,r:4,long:1,pal:'or',sd:o.sd+8,sol:GY+6,trait:1})};
  const chaine=(A,B,mou,al,n)=>{const d=Math.hypot(B[0]-A[0],B[1]-A[1]),N=n||Math.max(3,Math.round(d/13)),P=u=>[lp(A[0],B[0],u),lp(A[1],B[1],u)+mou*sin(Math.PI*u)];ctx.save();ctx.globalAlpha*=al;for(let i=0;i<N;i++){const a=P(i/N),b=P((i+1)/N),g=Math.atan2(b[1]-a[1],b[0]-a[0]),l=Math.hypot(b[0]-a[0],b[1]-a[1])*.68;ctx.save();ctx.translate((a[0]+b[0])/2,(a[1]+b[1])/2);ctx.rotate(g);if(i%2){ctx.fillStyle='#a85418';ctx.fillRect(-l,-2.2,l*2,4.4);ctx.fillStyle='#ffd67e';ctx.fillRect(-l,-1.6,l*2,1.6)}else{for(const[w,c]of[[4.4,'#a85418'],[2.2,'#ffc352']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(0,0,l,4.6,0,0,TAU);ctx.stroke()}}ctx.restore()}ctx.restore()};
  /* ---- l'ancre : la même, en lumière, pend à la poutre et revient par le chemin de son coup ---- */
  const PV=[470,-118],LG=372;
  const ancre=()=>CK.cuit('ancreOr',500,500,dans(x=>{x.save();x.translate(250,120);ANCIEN.held(0,0,Math.PI/2);x.restore();dore(x,500,500)}));
  const penduleA=(M,e)=>{const h=M.h,v=e-h;if(v<0){const u=c1(e,h*.30,h);return lp(-.80,.500,u*u*(1.9-.9*u))-.10*sin(Math.PI*c1(e,h*.05,h*.36))}return .500-.62*sin(Math.min(1,v/.62)*Math.PI*.5)};
  function sweep(M,e,v){const L=lampe(),A=penduleA(M,e),n=c1(e,0,M.h*.26),al=c1(n,0,.5)*(1-c1(v,.24,.52)),B=t=>{const a=penduleA(M,t);return[PV[0]+sin(a)*LG,PV[1]+cos(a)*LG]},C=B(e);
    /* la lanterne jette la chaîne par-dessus la poutre */
    if(n<1){const m=[(L.x+PV[0])/2-40,L.y-150],q=vif(n),f=z=>[(1-z)*(1-z)*L.x+2*(1-z)*z*m[0]+z*z*PV[0],(1-z)*(1-z)*L.y+2*(1-z)*z*m[1]+z*z*10];VS.rub(z=>f(z)[0],z=>f(z)[1],Math.max(0,q-.6),q,1-n*.3,VS.TON.or,1.5)}
    if(al>0){if(e>M.h*.34&&v<.12)LB.matiere.taille(ctx,(u,z)=>{const q=penduleA(M,Math.min(e,M.h)-(1-u)*.17),r=LG*(1.02-z);return[PV[0]+sin(q)*r,PV[1]+cos(q)*r]},gt,al*(1-c1(v,0,.12)),'or',{prof:.42});
      chaine([PV[0],PV[1]],[PV[0]+sin(A)*(LG-205),PV[1]+cos(A)*(LG-205)],0,al,16);glowC(C[0],C[1]-20,110,'255,178,72',.4*al);ctx.save();ctx.globalAlpha*=al;ctx.translate(PV[0]+sin(A)*(LG-205),PV[1]+cos(A)*(LG-205));ctx.rotate(-A);const s=.66*lp(.4,1,vif(n));ctx.scale(s,s);ctx.drawImage(ancre(),-250,-120,500,500);ctx.restore();CK.flaque(C[0],120,.55*al,GY+4)}
    if(v>=0){const T=tete();choc(T.x-34,T.y-8,v,{dir:.25,f:1.25,sd:21});/* la cloche de tête sonne : le son part sur les côtés */for(let i=0;i<3;i++){const u=c1(v,.05+i*.12,.42+i*.12);if(u>0&&u<1)for(const s of[-1,1]){ctx.save();ctx.globalAlpha*=1-u;ctx.translate(T.x+s*(30+46*u),T.y-16-10*u);ctx.scale(s,1);ctx.rotate(-.25);VS.onde(44+44*u,8*(1-u)+1,14);ctx.restore()}}
      if(v>.3)for(let i=0;i<12;i++){const u=c1(v,.26+i*.015,.85);if(u>0&&u<1){const x=C[0]-60+H(i,33)*120,y=C[1]-150*H(i,34);CK.morceau(x+18*sin(i+u*4),y+90*u*u,4.4*(1-u),i+u*6,CK.PAL.or,i,1-u*u,1)}}}}
  /* ---- le coup de pied : la vague de planches fait demi-tour, lame après lame, et lui soulève le pied ---- */
  const latte=(x,y,a,l,al,am)=>{plancheCale(x,y,a,l,al);if(am>0){ctx.save();ctx.globalAlpha*=al*am;ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgba(255,170,60,.42)';ctx.fillRect(-l*.48,-1,l*.96,8);ctx.fillStyle='rgba(255,236,176,.85)';ctx.fillRect(-l*.48,6,l*.96,2.4);ctx.restore()}};
  function wave(M,e,v){const N=9,x0=HX+66,x1=608,T=coeur();
    /* il frappe le pont du talon de son bâton : la lumière file dessous */
    const u0=c1(e,M.h*.16,M.h*.96),xf=lp(x0-30,x1+30,u0*u0*(1.35-.35*u0));if(e>M.h*.14&&v<.12){CK.chasse(HX+44,GY+2,e-M.h*.15,{dir:-.2,ev:.7,R:70,n:5,e:8,sd:4});VS.rub(z=>lp(Math.max(x0-30,xf-230),xf,z),z=>GY+7+sin(z*9)*1.2,0,1,1,VS.TON.or,1.1*(1-c1(v,0,.12)));CK.flaque(xf-40,150,.8*(1-c1(v,0,.12)),GY+8)}
    for(let i=0;i<N;i++){const x=lp(x0,x1,i/(N-1)),ti=M.h*(.16+.80*(()=>{/* inverse de la course */let a=0,b=1;const c=(x-x0+30)/(x1-x0+60);for(let k=0;k<12;k++){const m=(a+b)/2;m*m*(1.35-.35*m)<c?a=m:b=m}return a})()),d=e-ti;if(d<0||d>.62)continue;
      const g=.6+.4*i/(N-1),k=cle(d,[[0,0],[.10,1,1],[.17,.92],[.40,0]]),a=.72*g*k*(1+.04*sin(gt*50)),l=86,y=GY+6-(d>.36&&d<.5?2.5*sin((d-.36)/.14*Math.PI):0),px=x+l*.5,cx=px-cos(a)*l*.5,cy=y-sin(a)*l*.5-20*g*sin(Math.PI*c1(d,.02,.36));
      if(k>.03){const X=cx-cos(a)*l*.5,Y=cy-sin(a)*l*.5;LB.matiere.dard(ctx,lp(px,X,.45),GY+8,(cy-Y+26)*1.5*k+14,l*.34,-10*k,gt,'or',i)}
      latte(cx,cy,a,l,1,k);CK.bris(x,GY,d,{n:4,dir:-Math.PI/2,ev:1.6,v:210*g,r:3.6,long:1,pal:'bois',pal2:'or',sd:200+i*7,sol:GY+8,lx:50,ly:4})}
    if(v>=0){/* sous lui, le pont éclate */const X=T.x+16,D=[[-74,-1.05,104,300],[-26,-1.5,128,390],[30,-1.75,118,350],[78,-2.2,96,270]];glowC(X,GY-20,120,'255,178,80',.8*(1-c1(v,.05,.5)));
      for(const[dx,a,l,V]of D){const vx=cos(a)*V*.55,vy=sin(a)*V,g=1250,y=GY-10+vy*v+.5*g*v*v,x=X+dx+vx*v,r=a+Math.PI/2*.2+v*(dx>0?5:-5);if(v<.95)latte(x,Math.min(GY+2,y),y>GY+2?0:r,l*.8,1-c1(v,.75,.95),1-c1(v,.1,.5))}
      for(let i=0;i<7;i++){const s=(i-3)/3,b=1-c1(v,.14,.46),h=(150-40*Math.abs(s))*vif(c1(v,0,.09))*b;if(h>2)LB.matiere.dard(ctx,X+s*78,GY+8,h*1.12,15*b,s*20,gt,'or',i)}
      CK.bris(X,GY-6,v,{n:24,dir:-Math.PI/2,ev:2.2,v:430,r:6.5,long:1,pal:'bois',pal2:'or',sd:61,sol:GY+8,lx:160,ly:6,trait:1});CK.bris(X,GY-60,v,{n:10,dir:-Math.PI/2,ev:2.6,v:260,r:6,pal:'rouille',sd:66,sol:GY+8,lx:60,ly:60})}}
  /* ---- le harpon : le Veilleur lance le sien, relié à sa lanterne ; il se plante dans la cage, puis il hale à son tour ---- */
  const fer=()=>CK.cuit('harponOr',360,100,dans(x=>{x.save();x.translate(150,50);ANCIEN.put2(x,'harpon',0);x.restore();dore(x,360,100)}));
  const HT={arme:.44,tient:.30,tire:.12};
  function harpoon(M,e,v){const L=lampe(),T=coeur(),D=M.h*HT.arme,R=HT.tient;let x,y,a,al=1;const cib=[T.x-26,T.y+4];
    if(e<D){const u=c1(e,0,D);a=lp(-1.1,Math.atan2(cib[1]-(L.y-30),cib[0]-L.x),sm(u));x=L.x-40-26*sm(c1(u,.6,1));y=L.y-34;al=c1(u,.05,.4);M.dep=[x,y,a];for(let i=0;i<5;i++){const q=(u*1.5+i*.2)%1,r=80*(1-q);VS.rub(z=>x+cos(i*1.26+z*1.4)*r*z+cos(a)*40,z=>y+sin(i*1.26+z*1.4)*r*z+sin(a)*40,0,1-q*.4,sin(Math.PI*q),VS.TON.orfin,1.2)}}
    else if(v<R){const w=c1(e,D,M.h),u=w*w*(1.5-.5*w),P=M.dep||[L.x,L.y,0],B=z=>[lp(P[0],cib[0]-126,z),lp(P[1],cib[1]+14,z)-34*sin(Math.PI*z)];const p=B(u),b=B(Math.max(0,u-.02));x=p[0];y=p[1];a=w<.05?P[2]:w<1?Math.atan2(p[1]-b[1],p[0]-b[0]):.10;if(v>=0)a=.10+sin(v*88)*.05*Math.exp(-v*9);if(v<0)for(const s of[-9,0,9])VS.rub(z=>B(z)[0]-60,z=>B(z)[1]+s*(1.2-z),Math.max(0,u-.45),u,1,VS.TON.or,s?.7:1.2)}
    else{const z=v-R,u=c1(z,HT.tire,HT.tire+.26),q=c1(z,0,HT.tire);x=cib[0]-126-4*q+lp(0,-300,u*u);y=cib[1]+14-50*sin(Math.PI*u)+40*u;a=.10-.5*u;al=1-c1(u,.45,1)}
    /* la chaîne de lumière : molle au vol, tendue quand il hale */
    if(e>D&&al>0){const t0=[x-cos(a)*116,y-sin(a)*116],mou=v<0?34*sin(Math.PI*c1(e,D,M.h)*.9)+8:v<R?26*(1-c1(v,R-.12,R)):0;chaine([L.x,L.y],t0,mou,al)}
    ctx.save();ctx.globalAlpha*=al;if(v>=0&&v<R+HT.tire){/* la pointe est dans la cage : on ne voit que ce qui dépasse */ctx.beginPath();ctx.rect(0,-60,cib[0]+20,600);ctx.clip()}ctx.translate(x,y);ctx.rotate(a);glowC(20,0,70,'255,186,80',.45);ctx.drawImage(fer(),-150,-50,360,100);ctx.restore();if(v<0)CK.flaque(x+40,110,.5*al,GY+4);
    if(v>=0){glowC(T.x,T.y,96,'255,196,100',.7*(1-c1(v,.05,R+.2))+.25*(1-c1(v,R,R+.3)));choc(cib[0],cib[1],v,{dir:0,f:.95,sd:41});const z=v-R-HT.tire;if(z>0)choc(cib[0]-10,cib[1]+6,z,{dir:Math.PI,f:1.15,sd:52})}}
  /* ---- le bras du Veilleur ---- */
  const BR={rust:{a:[[0,-1.42],[.18,-2.0],[.44,-2.62],[.53,-2.72],[.65,-.10,1],[1.08,-.22],[1.45,-.5],[1.76,-1.42]],l:[[0,0],[.2,-.06],[.44,-.2],[.53,-.23],[.65,.26,1],[1.08,.2],[1.76,0]]},sweep:{a:[[0,-1.42],[.10,-2.35,1],[.30,-2.45],[.95,-.75],[1.25,-.55],[2,-.8],[2.6,-1.42]],l:[[0,0],[.12,-.13,1],[.35,-.14],[.95,.12],[1.5,.10],[2.6,0]]},wave:{a:[[0,-1.42],[.10,-1.52],[.17,-1.36,1],[1,-1.25],[2.4,-1.42]],l:[[0,0],[.10,-.10],[.17,.12,1],[1,.10],[2.4,0]]},harpoon:{a:[[0,-1.42],[.34,-2.35],[.43,-2.4],[.52,-.35,1],[1,-.40],[1.42,-.45],[1.60,-1.95,1],[1.9,-2.0],[2.4,-1.42]],l:[[0,0],[.34,-.15],[.52,.19,1],[1,.14],[1.42,.13],[1.60,-.19,1],[1.9,-.13],[2.4,0]]}};
  const bras=(c,e,h)=>{const B=BR[c.spell]||BR.sweep,u=e/h;return{staffA:cle(u,B.a),lean:cle(u,B.l),jet:cntJet(B)==null?null:B.jet*h}};
  /* ---- il encaisse : tout le corps, jamais le même endroit ---- */
  const mix=(P,n,w,x,y,k)=>{if(k<=0)return;P[n]=[x,y];P[w]=k};
  const TO={sweep(P,st,u){if(u<0)return;const k=cle(u,[[0,0],[.06,1,1],[.45,.6],[1.2,0]]),r=Math.exp(-u*2.4)*sin(u*17)*(u<1.3?1:0);P.tete=.62*k+.20*r;P.sp=.17*k;P.ps=.26*k;P.hx=22*k;P.bb=-6*k+5*r;P.eL=.35*k;P.eN=-.25*k+.1*r;P.batt=1.5*r+.5*k;mix(P,'hN','wN',66,-300,cle(u,[[.35,0],[.6,1],[.85,1],[1.2,0]]));P.main=.8},
   lame(P,st,u){if(u<0)return;const k=cle(u,[[0,0],[.10,1,1],[.55,.9],[1.4,0]]),o=sin(u*9)*k;P.sp=.20*k+.02*o;P.ps=.30*k;P.hx=40*k;P.bb=-8*k+5*o;P.tete=.34*k-.08*o;P.eL=.5*k;P.eN=-.45*k;P.batt=1.2*o+.5*k;P.main=.2;mix(P,'hN','wN',172,-286+10*o,k*.95);st.legs=[{dx:14*k,dy:0,r:0},{dx:24*k,dy:12*sin(Math.PI*c1(u,0,.3)),r:-.08*k}]},
   dwave(P,st,u){if(u<0)return;const k=cle(u,[[0,0],[.15,1,1],[.30,.95],[.46,0],[.6,0]]),c=cle(u,[[.44,0],[.52,1,1],[1.4,0]]),o=sin(gt*21)*k;st.legs=[{dx:-8*k,dy:44*k,r:.22*k},{dx:10*k,dy:58*k,r:-.28*k}];P.bb=-46*k+24*c;P.sp=.06*k-.16*c+.015*o;P.ps=.08*o-.12*c;P.hx=6*k-8*c;P.tete=-.28*k+.42*c+.05*o;P.eL=.55*k-.35*c;P.eN=-.6*k+.35*c;P.batt=.8*o-1.1*c;P.main=.2+.7*c;mix(P,'hN','wN',lp(190,120,c),lp(-300,-44,c),Math.max(k,c))},
   wave(P,st,u){if(u<0)return;const k=cle(u,[[0,0],[.11,1,1],[.30,.95],[.44,0,1],[.6,0]]),c=cle(u,[[.42,0],[.50,1,1],[1.3,0]]);st.legs=[{dx:0,dy:0,r:0},{dx:14*k,dy:62*k,r:-.42*k}];P.sp=.20*k-.12*c;P.ps=.12*k-.08*c;P.hx=26*k-6*c;P.bb=-9*k+18*c;P.tete=-.20*k+.32*c;P.eN=-.6*k+.2*c;P.eL=.35*k-.2*c;P.batt=.8*k-.9*c;P.main=.9;mix(P,'hN','wN',196,-292,k)},
   harpoon(P,st,u){if(u<0)return;const R=HT.tient+HT.tire,k=cle(u,[[0,0],[.07,1,1],[R-.10,.55],[R+.02,0]]),t=cle(u,[[R-.10,0],[R+.05,1,1],[R+.35,.6],[1.35,0]]),tr=u<R?sin(gt*60)*.012*k:0;P.sp=.17*k-.22*t+tr;P.ps=.24*k-.10*t;P.hx=20*k-30*t;P.bb=-5*k+12*t;P.tete=-.22*k+.38*t;P.eL=.3*k-.28*t;P.eN=-.2*k+.2*t;P.batt=.9*k-1.2*t;P.main=.95;mix(P,'hN','wN',30,-176,cle(u,[[.10,0],[.24,1],[R,1],[R+.12,0]]));if(t>.02)st.legs=[{dx:-22*t,dy:16*sin(Math.PI*c1(u,R-.05,R+.16)),r:-.10*t},{dx:0,dy:0,r:0}]}};
  /* ---- ses sorts : le poids passe d'un pied à l'autre, le torse arme, frappe et encaisse. Instants, points d'impact et harpon en vol : ceux du jeu ---- */
  const vers=(P,n,w,x,y,k)=>{if(k<=0)return;const o=P[n]||[x,y],a=P[w]||0,s=a+k*(1-a);P[n]=[lp(o[0],x,k/s),lp(o[1],y,k/s)];P[w]=s};
  /* le pied : tout le poids sur la jambe lointaine, appuyé sur le harpon planté ; puis il s'abat, genoux, épaules et cloche de tête compris */
  function pied(P,st,a,z){const t=gt,h=z-.17,re=z+1;if(t<a-.05||t>re)return;
    const K=v=>CRANS(t,[[a,0],[h-.10,v[0]],[h,v[0]*1.08],[z,v[1],2],[z+.09,v[2],1],[z+.34,v[3]],[re-.2,0]]);
    P.hx+=K([-15,3,5,2]);P.sp+=K([.13,-.10,-.15,.03]);P.ps+=K([.20,-.08,-.12,.03]);P.bb+=K([-9,9,17,-4]);P.tete+=K([-.16,.10,.30,-.08]);P.eN+=K([-.30,.05,.34,-.08]);P.eL+=K([.22,-.05,-.30,.06]);P.batt+=K([.2,-.2,-.6,.25]);
    const w=CRANS(t,[[a,0],[a+.14,1],[z+.5,1],[re,0]]);vers(P,'hF','wF',-178,-120,w);
    const l=CRANS(t,[[a,0],[h-.08,1],[h,1],[z,0,2]]),r=CRANS(t,[[z-.02,0],[z+.08,1,1],[z+.32,.35],[re,0]]);vers(P,'hN','wN',176,-168,l);vers(P,'hN','wN',142,-52,r*(1-l));P.main=l>.05||r>.05?.95:P.main;
    if(t<z){const u=CRANS(t,[[a,0],[h-.08,1],[h,1.05],[z,0,2]]);st.legs=[{dx:0,dy:0,r:0},{dx:-10*Math.sin(Math.PI*Math.min(1,u)),dy:60*u,r:-.30*u}]}}
  /* le harpon : il arme derrière lui, fait un pas, et tout le corps suit le fer ; la main ne le lâche qu'à bout de bras. Puis il hale la chaîne en deux coups de reins */
  function harponne(P,st,h){const t=gt,a=h.t0,w=h.ti-.38,fin=h.ret+.45;if(t<a-.02||t>fin)return;
    const K=(arme,jet,suite)=>CRANS(t,[[a,0],[w-.24,arme],[w-.12,arme*1.12],[w+.10,jet,1],[w+.30,jet*.86],[h.ti+.35,suite]]);
    P.sp+=K(.17,-.15,-.03);P.ps+=K(-.22,.52,.18);P.hx+=K(22,-24,-6);P.bb+=K(9,7,2);P.tete+=K(-.12,.10,0);P.eL+=K(-.34,.26,0);P.eN+=K(.26,-.30,0);P.batt+=K(-.3,.6,0);
    /* le pas : le pied de devant quitte le sol pendant qu'il arme, et tape au lâcher */
    if(t<h.ti+.5){const s=CRANS(t,[[a+.12,0],[w-.16,1],[w+.03,0,2]]),x=CRANS(t,[[a+.12,0],[w-.16,-6],[w+.03,-30],[h.ti,-30],[h.ti+.42,0]]),v=CRANS(t,[[h.ti,0],[h.ti+.2,1],[h.ti+.42,0]]);st.legs=[{dx:x,dy:26*s+9*v,r:-.16*s},{dx:0,dy:0,r:0}]}
    /* le bras proche se ramasse, poing fermé (jamais devant le cœur), puis part en arrière */
    vers(P,'hN','wN',140,-196,CRANS(t,[[a+.05,0],[w-.22,1],[w-.08,1],[w+.06,0]]));vers(P,'hN','wN',188,-150,CRANS(t,[[w-.06,0],[w+.12,1,1],[h.ti+.1,.8],[h.ti+.6,0]]));if(t<h.ti+.4)P.main=.9;
    /* main du harpon : derrière l'épaule, puis en avant ; elle passe au lâcher exactement là où le jeu fait partir le fer */
    if(t<w){const k=c1(t,a,w-.20),f=c1(t,w-.15,w),x=lp(lp(-175,-78,sm(k)),-150,f*f),y=lp(lp(-123,-268,sm(k))-18*Math.sin(Math.PI*k),-218,f*f)+(k>=1&&f<=0?Math.sin(t*46)*1.4:0);vers(P,'hF','wF',x,y,1);P.hang=CRANS(t,[[a,2.13],[a+(w-a)*.45,2.75],[w-.2,3.30],[w,3.121]])}
    else{const q=(st.thrown&&st.thrown.tip)||{x:-150,y:-218},d=Math.hypot(q.x+150,q.y+218),e=sm(Math.min(1,d/58));let x=lp(-150,-212,e),y=lp(-218,-206,e);
      if(t>w+.16&&t<h.rc-.2){const k=sm(c1(t,w+.2,h.ti+.3));x=lp(x,-172,k);y=lp(y,-196,k)}
      if(t>=h.rc-.2){/* deux tractions : il tend le bras, plante le talon, et arrache */
        const T=[[h.rc-.2,0],[h.rc-.04,-.25],[h.rc+.22,.80,1],[h.p1-.10,.95],[h.p1+.04,1.06,1],[h.p1+.17,.18],[h.p2-.14,.86,1],[h.p2+.05,1.12,1],[h.p2+.28,.55],[h.ret-.12,0]],u=CRANS(t,T),s=t<h.p2?Math.sin(t*52)*.6*c1(u,.5,.9):0,k=c1(t,h.p2+.15,h.ret-.08);
        x=lp(-172,-104,u)+s;y=lp(-196,-226,u)+s*.7;x=lp(x,-150,sm(k));y=lp(y,-218,sm(k));
        P.sp+=.21*u;P.ps+=.10-.10*u;P.hx+=24*u;P.bb+=10*Math.abs(u);P.tete+=-.16*u;P.eL+=-.20*u;P.batt+=.4*u;
        vers(P,'hN','wN',lp(138,226,c1(u,0,1)),lp(-72,-84,c1(u,0,1)),CRANS(t,[[h.rc-.15,0],[h.rc+.1,1],[h.p2+.2,1],[h.ret-.1,0]]));P.main=.95;
        if(t<h.ret){const b=CRANS(t,[[h.rc-.18,0],[h.rc-.05,1],[h.rc+.05,0,2],[h.p1+.10,0],[h.p1+.20,.7],[h.p1+.29,0,2],[h.p2+.35,0],[h.p2+.5,.6],[h.p2+.66,0]]),g=CRANS(t,[[h.rc-.18,0],[h.rc+.05,-20],[h.p2+.35,-20],[h.p2+.66,0]]);st.legs=[{dx:g,dy:16*b,r:-.18*b+.10*c1(-g,4,20)},{dx:0,dy:0,r:0}]}
        /* il revient : la main le cueille au vol et recule sous le choc */
        const c=CRANS(t,[[h.ret-.05,0],[h.ret+.05,1,1],[fin,0]]);P.sp+=.08*c;P.hx+=9*c;P.eL+=-.18*c;x+=20*c;y-=4*c}
      P.hang=t<h.ret?3.121:CRANS(t,[[h.ret,3.121],[fin,2.13]]);const o=CRANS(t,[[h.ret,1],[fin,0]]);vers(P,'hF','wF',x,y,o)}}
  /* le glas : il frappe sa propre cloche du poing ; tout le corps sonne */
  function glas(P,t0,tw,av){const t=gt,a=av==null?t0:av+.15;if(t<a||t>tw+1.1)return;const u=t-tw,L=CRANS(t,[[a,0],[tw-.16,1],[tw-.12,1.05],[tw,0,2]]),V=u>0?Math.exp(-u*3.2)*Math.sin(u*15):0;
    P.sp+=.12*L-.10*V;P.ps+=.16*L-.10*CRANS(u,[[-.02,0],[.05,1,1],[.5,0]]);P.hx+=12*L-9*V;P.bb+=-5*L+7*CRANS(u,[[-.02,0],[.05,1,1],[.4,0]]);P.eN+=-.45*L;P.eL+=.10*L+.22*V;P.batt+=-.4*L+1.1*V;P.tete+=.10*L-.24*CRANS(u,[[-.01,0],[.04,1,1],[.22,-.35],[.45,.15],[.7,0]]);
    vers(P,'hN','wN',206,-318,L);vers(P,'hN','wN',4,-282,CRANS(u,[[-.12,0],[0,1,2],[.05,1],[.16,.55],[.7,0]]));P.main=1}
  /* le coup d'ancre (sort) : l'ancre et ses instants restent ceux du jeu ; le corps, lui, l'arme et la suit de tout son poids */
  function ancrage(P,st){let ok=false;const L=S.threats.filter(h=>h.k==='sweep').sort((a,b)=>a.ti-b.ti);L.forEach((h,i)=>{const z=h.ti,p=i?L[i-1].ti:z-.62,a=Math.max(p+.14,z-.50),b=Math.max(a+.12,z-.15),t=gt;if(t<a||t>z+.55)return;ok=true;const K=(x,y)=>CRANS(t,[[a,0],[b,x],[z-.02,y*.8],[z+.07,y,1],[z+.20,y*.75],[z+.52,0]]);
      P.sp+=K(.13,-.17);P.ps+=K(.28,-.26);P.hx+=K(18,-28);P.bb+=K(-8,11);P.tete+=K(-.12,.16);P.eL+=K(.24,-.34);P.batt+=K(-.5,.9);const l=CRANS(t,[[a,0],[b,1],[z,0,1]]),d=CRANS(t,[[a,0],[b,-4],[z,-24],[z+.2,-24],[z+.52,0]]);if(i===0)st.legs=[{dx:d,dy:18*l+6*sin(Math.PI*c1(t,z+.2,z+.52)),r:-.14*l},{dx:0,dy:0,r:0}]});return ok}
  /* le corps, à chaque image : le contre qu'il encaisse, sinon ses sorts en cours. st.legs peut être remplacé */
  function corps(st){if(S.cine||S.phase!==1)return null;const P={ps:0,sp:0,hx:0,bb:0,tete:0,eL:0,eN:0,batt:0},R_=RIP.k==='ar1'||RIP.k==='ar2'?CK.cours():null,M=R_||joue(),u=M?gt-M.t-M.h:-1;   // les rages : le corps encaisse ici, la scène est dans 33-contres-ancien-rages.js
    
    if(u>=0&&u<=1.42){(TO[M.sp]||TO.sweep)(P,st,u);return P}
    let ok=ancrage(P,st);
    for(const h of S.threats){if(h.k==='wave'&&!h.anchor){pied(P,st,h.t0,h.tl);ok=true}else if(h.k==='hpOut'){harponne(P,st,h);ok=true}
      else if(h.k==='toll'){let av=null;for(const o of S.threats)if(o.k==='toll'&&o.gid===h.gid&&o.tw<h.tw&&(av==null||o.tw>av))av=o.tw;glas(P,h.t0,h.tw,av);ok=true}}
    return ok?P:null}
  const D={sweep,wave,harpoon};
  /* le contre en cours, sauf le coup final et l'ultime de rouille, qui gardent leur dessin (36-ancien-sorts.js) */
  const AUTRE={finish:1,rust:1,lame:1,dwave:1},joue=()=>{if(S.cine||S.phase!==1)return null;const M=CK.cours();return M&&M.k===1&&!AUTRE[M.sp]?M:null};
  function contre(){const M=joue();if(!M)return;const e=gt-M.t;ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;(D[M.sp]||sweep)(M,e,e-M.h);ctx.restore()}
  return{joue,contre,bras,corps}})();
