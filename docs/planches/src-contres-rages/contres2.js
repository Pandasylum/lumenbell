/* ===== C2, les quatre ultimes : l'esprit entier. Ancien, le maillet du sonneur ; Voix, il sort de son miroir ; Phare, l'ancre ; Sans-Fond, il attrape la foudre et la plante ===== */
{const Z=LB.grands,{TAU,cl,sm,eo,w,lp,HZ,sec,braises,bois,coup,corps,brume,charge}=Z,PI=Math.PI,P2=s=>new Path2D(s);
const ROU=['#2a120e','#5a2a1e','#8f4a30','#d08a58'],VER=['#23405a','#6f9fb4','#bfe6ea','#ffffff'];
const jour=(c,x,y,e,r)=>{if(e<.02)return;const G=c.createRadialGradient(x,y,12,x,y,r||360);G.addColorStop(0,'rgba(255,232,170,'+.8*e+')');G.addColorStop(.35,'rgba(240,160,66,'+.35*e+')');G.addColorStop(1,'rgba(150,70,20,0)');c.fillStyle=G;c.fillRect(-150,-150,1260,860)};
const poudre=(c,x,y,u,k,sd,T)=>{if(u<=0||u>1.4)return;T=T||['214,196,170','150,132,112','70,62,60'];const q=u/1.4,l=300*k,h=200*k;brume(c,[x-l,y-h,x+l,y+70*k],g=>{for(let i=0;i<22;i++){const s=i%2?1:-1,v=HZ(i,sd+1),d=(10+200*v)*k*eo(q*1.6),R=(30+34*HZ(i,sd+2))*k*(.4+.8*eo(q*1.5))*(1.15-.55*v),a=.34*Math.min(1,u*9)*(1-sm(w(q,.12,1)))*(1-.4*v),X=x+s*d,Y=y-(6+(70-40*v)*HZ(i,sd+3))*k*eo(q*1.3),G=g.createRadialGradient(X-R*.2,Y-R*.3,R*.08,X,Y,R);G.addColorStop(0,'rgba('+T[0]+','+a+')');G.addColorStop(.55,'rgba('+T[1]+','+a*.8+')');G.addColorStop(1,'rgba('+T[2]+',0)');g.fillStyle=G;g.fillRect(X-R,Y-R,2*R,2*R)}})};
const plie=(E,C,P,o)=>(c,fn,u)=>{const v=ESP.vie(E,u),e=cl(sec(u,C,1));let pl=0,x=0,y=0;C.forEach((h,n)=>{const d=u-h;if(d<0)return;const s=P[n];pl-=s*Math.min(1,d/.04)*Math.exp(-d*3.4);y+=Math.abs(s)*60*Math.min(1,d/.04)*Math.exp(-d*4);x+=60*Math.abs(s)*Math.exp(-d*7)*Math.sin(d*80)});corps(c,g=>{g.save();g.transform(1,0,pl,1,-pl*430+x,y*(o&&o.y||0));fn(g);g.restore()},{sombre:.3*v,nuit:'10,10,14',bord:[6,-2,'#ffcf7a',Math.max(.8*v,e)]})};
/* une onde de cloche : croissants effilés qui s'écartent du coup */
const onde=(c,x,y,u,k,a)=>{if(u<0||u>.8)return;const A=c.globalAlpha;for(let j=0;j<3;j++){const q=(u-j*.07)/.62;if(q<=0||q>=1)continue;const R=(30+230*eo(q))*k,l=(11-3*j)*k*(1-q);for(const s of[0,PI]){c.save();c.translate(x,y);c.rotate(a+s);c.globalAlpha=A*(1-q)*(.9-.2*j);c.fillStyle=j?'#e2a040':'#ffe2a0';c.beginPath();const n=16;for(let i=0;i<=n;i++){const t=-.95+1.9*i/n;c.lineTo(Math.cos(t)*R,Math.sin(t)*R)}for(let i=n;i>=0;i--){const t=-.95+1.9*i/n;c.lineTo(Math.cos(t)*R-l*Math.cos(t/.95*PI/2),Math.sin(t)*R)}c.fill();c.restore()}}c.globalAlpha=A};

/* ---- l'éclair : une ligne brisée qui s'affine, cœur blanc, bord d'or, branches qui meurent en pointe ---- */
const brise=(A,B,am,sd,n)=>{let P=[A,B];for(let k=0;k<(n||6);k++){const Q=[P[0]];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,o=(HZ(i*7+k*31,sd)-.5)*am*l;Q.push([(a[0]+b[0])/2-dy/l*o,(a[1]+b[1])/2+dx/l*o],b)}P=Q}return P};
const ruban=(c,P,l0,l1,col)=>{const n=P.length-1,A=[],B=[];for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,l=lp(l0,l1,i/n)*(.8+.4*HZ(i,3));A.push([P[i][0]-dy/d*l,P[i][1]+dx/d*l]);B.unshift([P[i][0]+dy/d*l,P[i][1]-dx/d*l])}c.fillStyle=col;c.beginPath();A.concat(B).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill()};
const eclair=(c,A,B,l,sd,al,br,fi)=>{if(al<=.01)return;const g=c.globalAlpha,P=brise(A,B,.42,sd),L=[[P,l,fi==null?l*.8:fi]];for(let i=0;i<(br||0);i++){const j=Math.floor(P.length*(.12+.7*HZ(i,sd+1))),p=P[j],q=P[Math.min(P.length-1,j+3)],an=Math.atan2(q[1]-p[1],q[0]-p[0])+(i%2?1:-1)*(.45+.6*HZ(i,sd+2)),r=(60+150*HZ(i,sd+3))*(.6+l*.06),e=[p[0]+Math.cos(an)*r,p[1]+Math.sin(an)*r],R=brise(p,e,.5,sd+i*5+9,5);L.push([R,l*.42,.2]);if(HZ(i,sd+4)>.4){const m=R[R.length>>1],b=an+(i%2?-.7:.7);L.push([brise(m,[m[0]+Math.cos(b)*r*.45,m[1]+Math.sin(b)*r*.45],.5,sd+i*3+77,4),l*.24,.15])}}
 for(const[k,col,a]of[[3.6,'#c9601a',.16],[2.1,'#f09a34',.34],[1.25,'#ffcf6e',.95],[.62,'#fffbe8',1]]){c.globalAlpha=g*al*a;for(const[Q,x,y]of L)ruban(c,Q,x*k,y*k,col)}c.globalAlpha=g};
CFK.eclair=eclair;

/* ======== l'Ancien : quatre cloches dans son corps, l'esprit les sonne au maillet ======== */
{const C=[.6,1.4,2.2,3.65],I=[];
const M=P2('M-18 -46L48 -46L46 -33C38 -27 34 -20 33 -11L38 -9V9L33 11C34 20 38 27 46 33L48 46L-18 46L-16 33C-8 27 -4 20 -3 11L-8 9V-9L-3 -11C-4 -20 -8 -27 -16 -33Z'),MF=P2('M15 -46L48 -46L46 -33C38 -27 34 -20 33 -11L38 -9V9L33 11C34 20 38 27 46 33L48 46L15 46Z'),CER=[P2('M-16 -33C6 -29 26 -29 46 -33L45 -30C26 -25 6 -25 -14 -30Z'),P2('M-16 33C6 37 26 37 46 33L45 30C26 33 6 33 -14 30Z'),P2('M-8 -9L38 -9L38 -5.5L-8 -5.5Z'),P2('M-8 5.5L38 5.5L38 9L-8 9Z')];
const E={K:2.75,sol:432,L:84,ne:[.02,.36],part:[4.15,4.9],cour:.25,
 cles:[[0,22,-112,-1.7,-.06,.3,1,140],[.3,8,-124,-2.3,-.2,.5,1.6,140],[.44,6,-124,-2.4,-.22,.4,1.4,140],[.6,46,-104,-.42,.2,1.5,4.4,226,1],[.7,46,-103,-.38,.2,1,3,228],[1.12,12,-122,-2.1,-.12,.6,-1,220],[1.24,10,-122,-2.2,-.14,.4,1.2,220],[1.4,48,-98,-.2,.24,1.6,4.6,276,1],[1.5,48,-97,-.17,.24,1,3,278],[1.92,14,-118,-1.95,-.08,.6,-1,264],[2.04,12,-118,-2.05,-.1,.4,1.2,264],[2.2,50,-86,.06,.32,1.6,4.6,282,1],[2.32,50,-85,.08,.32,1,2.6,282],[2.9,8,-128,-2.3,-.2,.7,-1,240],[3.3,2,-134,-2.75,-.3,.5,1.4,226],[3.5,2,-134,-2.85,-.32,.4,1.2,226],[3.65,46,-112,-.36,.26,1.8,5.4,286,1],[3.72,50,-92,.02,.34,1.8,5,290],[3.95,50,-90,.06,.34,.6,2,290],[9,40,-96,-.1,.2,.3,1,286]],
 arme:{ne:[.2,.44],fn:c=>{c.scale(.86,.86);const A=c.globalAlpha;ESP.or(c,M,MF,[0,-46,0,46]);c.fillStyle='#a4571a';for(const p of CER)c.fill(p);c.strokeStyle='#ffe9a8';c.lineWidth=1.1;c.globalAlpha=A*.85;c.strokeStyle='#fffbe6';c.lineWidth=2;c.beginPath();c.moveTo(-15,-43);c.lineTo(45,-43);c.moveTo(-15,38);c.lineTo(10,38);c.stroke();c.globalAlpha=A}}},pt=ESP.pts(E,[14,39],[14,-6]);
C.forEach((h,n)=>I.push(pt(h+(n>2?.05:0))[0]));
CFK.anc={E,C,dev(c,u){C.forEach((h,n)=>ESP.sillage(c,u,E,h-.12,h+(n>2?.05:0),pt,.24));ESP.arme(c,u,E);C.forEach((h,n)=>{const d=u-h,p=I[n];if(d<0||d>1.6)return;const k=n>2?2.1:1+.12*n;coup(c,p,d,1.35*k,PI+.5,n+3);onde(c,p[0]+20,p[1],d,.8*k,-.2);bois(c,p[0],p[1],d,Math.round(18*k),420*k,n*17+3,-2,2.4,436,ROU);braises(c,p[0],p[1],d,Math.round(26*k),300*k,n*9+5,-2,3,1.2);if(n>1)poudre(c,p[0],436,d,n>2?1.6:.8,n+3)})},
 fond(c,u){ESP.nuit(c,u,E,.34);jour(c,700,250,.8*cl(sec(u,C,.9)));ESP.corps(c,u,E)},corps:plie(E,C,[.05,.07,.09,.17],{y:1.2}),sec:u=>C.reduce((a,h,n)=>u<h?a:a+(n>2?20:7)*Math.exp(-(u-h)*6),0),fin:5}}

/* ======== la Voix : il apparaît dans SON miroir, derrière elle, et la lame en sort ======== */
{const HX_=772,C=[1.2],E={K:2.9,sol:432,L:34,ne:[.18,.75],part:[2.3,3.1],cour:0,
 cles:[[0,14,-108,-1.6,0,.3,1,-22],[.5,12,-112,-1.7,-.06,.4,1.4,-22],[.86,2,-120,-2.3,-.14,.5,1.6,-30],[1.05,2,-120,-2.4,-.16,.4,1.4,-30],[1.2,30,-100,.1,.16,1.4,4.4,-16,1],[1.28,32,-92,.56,.2,1.2,3.6,-14],[2.1,32,-92,.6,.2,.5,1.6,-14],[9,26,-92,.2,.14,.3,1,-16]],
 arme:{ne:[.5,.85],fn:c=>{c.scale(.72,1);ESP.ARMES.lame(c)}}},pt=ESP.pts(E,[74,0],[46,0]);
const ARC=P2('M660 404V206C660 130 704 82 772 64C840 82 884 130 884 206V404Z');
const flip=(c,f)=>{c.save();c.translate(2*HX_-20,0);c.scale(-1,1);c.translate(HX_-60,0);f();c.restore()};
const G_=[[742,226],[640,300],[560,372]];
CFK.voix={E,C,fond(c,u){const v=ESP.vie(E,u);if(v<=0)return;Z.nuit(c,.4*v);c.save();c.clip(ARC);const G=c.createLinearGradient(0,60,0,404);G.addColorStop(0,'rgba(255,220,140,'+.5*v+')');G.addColorStop(1,'rgba(190,96,30,'+.35*v+')');c.fillStyle=G;c.fillRect(650,50,250,360);if(u<.92)flip(c,()=>ESP.corps(c,u,E));c.restore();if(u>=.92)flip(c,()=>ESP.corps(c,u,E));c.save();c.globalAlpha*=v;c.strokeStyle='rgba(255,226,150,.8)';c.lineWidth=2.5;c.stroke(ARC);c.restore()},
 dev(c,u){charge(c,[S.orbX||260,S.orbY||300],u,.2);
  /* la lumière du Veilleur entre dans le miroir */{const a=sm(w(u,.12,.3))*(1-sm(w(u,.75,1)));if(a>0){const A=[S.orbX||270,S.orbY||290];for(let i=0;i<26;i++){const q=(u*1.5+i/26)%1,e=sm(q),x=lp(A[0],772,e),y=lp(A[1],210,e)-90*Math.sin(PI*q)*(.4+.8*HZ(i,2)),r=(2+3*HZ(i,3))*Math.sin(PI*q);c.globalAlpha=a;c.fillStyle=i%3?'#ffcf6e':'#fff6d6';c.beginPath();c.moveTo(x,y-r*1.7);c.lineTo(x+r,y);c.lineTo(x,y+r*1.7);c.lineTo(x-r,y);c.fill()}c.globalAlpha=1}}
  flip(c,()=>{ESP.sillage(c,u,E,1.09,1.28,pt,.3);if(u>1.06)ESP.arme(c,u,E)});if(u<=1.06){c.save();if(u<.92)c.clip(ARC);flip(c,()=>{c.globalAlpha*=.8;ESP.arme(c,u,E)});c.restore()}
  const d=u-C[0];if(d>=0&&d<1.5){const p=[738,220];ESP.entaille(c,[[850,120],[770,190],[690,262],[600,330]],d,15);coup(c,p,d,2,PI*.85,5);bois(c,p[0],p[1],d,54,560,7,PI*.95,2.4,436,VER);braises(c,p[0],p[1],d,46,380,9,PI,2.4,1.2)}
  /* le verre vole avec la lame, puis tout le reste au moment où elle cède */const e=u-2.1;if(e>=0&&e<1.3)for(let i=0;i<3;i++)bois(c,700+i*72,120+HZ(i,2)*130,e-i*.03,34,520,31+i*9,-PI/2,5,436,VER)},
 corps:null,sec:u=>sec(u,C,15)+sec(u,[2.1],8),fin:3.6}}

/* ======== le Phare : l'ancre, deux tours au-dessus de lui, puis en plein dans la lanterne ======== */
{const C=[1.25],E={K:2.75,sol:436,L:88,ne:[.04,.45],part:[2.3,3.1],cour:.15,
 cles:[[0,22,-112,-1.7,-.06,.3,1,140],[.4,8,-126,-2.4,-.2,.5,1.6,140],[.82,0,-134,-2.9,-.3,.5,1.4,130],[1.06,0,-134,-3,-.32,.4,1.2,130],[1.25,44,-116,-.2,.2,1.8,5.4,352,1],[1.33,48,-104,.02,.28,1.6,4.6,366],[1.62,48,-103,.05,.28,1,2.4,366],[2.05,26,-112,-.5,-.1,.8,-2,250],[9,26,-112,-.6,-.06,.3,1,244]],
 arme:{ne:[.3,.7],fn:c=>{c.scale(.92,.92);ESP.ARMES.ancre(c)}}},pt=ESP.pts(E,[52,0],[-6,0]),p=[742,96];
CFK.phare={E,C,fond(c,u){ESP.nuit(c,u,E,.34);jour(c,p[0],p[1]+30,cl(sec(u,C,.95)));if(u<9)ESP.corps(c,u,E)},milieu(c,u){if(S.cine)ESP.corps(c,u,E)},corps:plie(E,C,[.13]),
 dev(c,u){charge(c,[S.orbX||260,S.orbY||300],u,.24);ESP.sillage(c,u,E,1.08,1.31,pt,.3);ESP.arme(c,u,E);const d=u-C[0];if(d>=0&&d<1.6){coup(c,p,d,2.7,PI*.95,5);onde(c,p[0],p[1]+10,d,1.5,-.2);bois(c,p[0],p[1],d,66,620,7,-1.2,3,436,ROU);bois(c,p[0],p[1],d,30,520,19,-1.2,3,436,VER);braises(c,p[0],p[1],d,60,460,9,-1.2,3,1.3)}},
 sec:u=>sec(u,C,20),fin:3.4}}

/* ======== la Sans-Fond : la foudre reste, l'esprit l'attrape, la garde, la plante ======== */
{const Zp=[.5,.72,.94,1.16,1.38,1.6,1.8],T=2.7,CI=[512,196],E={K:2.5,sol:432,L:70,ne:[.05,.5],part:[3.7,4.6],cour:.1,
 cles:[[0,24,-106,-1.5,-.04,.3,1,170],[.45,30,-108,-1.12,-.06,.5,1.6,170],[2.05,30,-110,-1.1,-.1,.9,2.6,176],[2.45,10,-118,-.62,-.24,.6,1.8,200],[2.6,6,-118,-.5,-.26,.5,1.6,202],[T,46,-98,.12,.24,1.8,5.4,196,1],[2.8,48,-92,.2,.3,1.8,5,200],[3.5,48,-92,.2,.28,.8,2.4,200],[4,28,-106,-1.3,0,.4,1.2,184],[9,28,-106,-1.4,0,.3,1,184]]};
const pointe=u=>ESP.bout(E,u,12),ener=u=>Zp.reduce((a,z)=>a+(u>=z?1/7:0),0)*(1-sm(w(u,T,T+.9)));
CFK.fond={E,C:[T],fond(c,u){const v=ESP.vie(E,u);ESP.nuit(c,u,E,.26);
  /* le ciel s'allume par en dessous à chaque éclair */const e=Math.max(...Zp.map(z=>u<z?0:Math.exp(-(u-z)*9)),u<T?0:1.2*Math.exp(-(u-T)*3.2));if(e>.02){const x=u<T?pointe(u)[0]:CI[0],G=c.createRadialGradient(x,-60,20,x,-60,460);G.addColorStop(0,'rgba(255,226,160,'+.6*e+')');G.addColorStop(.4,'rgba(226,150,70,'+.26*e+')');G.addColorStop(1,'rgba(160,90,40,0)');c.fillStyle=G;c.fillRect(-120,-160,1200,620)}},
 milieu(c,u){ESP.corps(c,u,E)},corps:null,
 dev(c,u){const p=pointe(u),v=ESP.vie(E,u),n=ener(u);
  /* le ciel descend dans sa lanterne, sept fois, de plus en plus gros ; chaque fois un fil saute sur la bête */
  Zp.forEach((z,i)=>{const d=u-z;if(d<0||d>.26)return;const a=(1-d/.26)*(d<.05||d>.09?1:.45),q=pointe(z);eclair(c,[q[0]+(HZ(i,3)-.5)*260,-120],q,3+i*.75,i*13+5+(d>.09?3:0),a,5+i,2.4);eclair(c,q,[CI[0]+(HZ(i,6)-.5)*110,CI[1]+10+(HZ(i,7)-.5)*60],1.7+i*.3,i*11+40+(d>.09?3:0),a*.9,2,.8);braises(c,CI[0]+(HZ(i,6)-.5)*110,CI[1]+10,d,12,190,i+60,-1.5,3,.8)});
  /* ce qu'il tient */if(n>0&&v>0){const R=26+74*n,x=p[0],y=p[1],G=c.createRadialGradient(x,y,2,x,y,R*1.6);G.addColorStop(0,'rgba(255,252,232,'+.95*v+')');G.addColorStop(.22,'rgba(255,220,130,'+.7*v+')');G.addColorStop(1,'rgba(240,150,50,0)');c.fillStyle=G;c.fillRect(x-R*1.6,y-R*1.6,R*3.2,R*3.2);if(u<T+.02){const f=Math.floor(u*16);for(let i=0;i<6;i++){const a=i*1.05+f*2.3,r=R*(.75+.6*HZ(i,f%9));eclair(c,[x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r],1.1+n,f+i*7,v*.9,1,.2)}
    /* la foudre devient une lance, dans l'axe du bâton */const k=sm(w(u,1.9,2.4));if(k>0){const m=ESP.main(E,u),a=p[2],l=150*k,A=[m[0]-Math.cos(a)*70*k,m[1]-Math.sin(a)*70*k],B=[p[0]+Math.cos(a)*l,p[1]+Math.sin(a)*l];eclair(c,A,B,5.5*k,f,v,4,.4)}}}
  /* le coup : la lance part de lui, le ciel tombe au même endroit */const d=u-T;if(d>=0&&d<1.25){const f=d<.06?0:d<.14?1:d<.3?2:d<.44?3:4,a=[1,.7,1,.6,1][f]*(1-sm(w(d,.42,1.2))),l=[17,12,15,8,7][f]*(1-.75*w(d,.4,1.2));
   for(let i=0;i<3;i++)eclair(c,[CI[0]+(i-1)*70+20,-130],[CI[0]+(i-1)*9,CI[1]-6],l*(i===1?1:.42),200+f*17+i*7,a*(i===1?1:.8),i===1?9:4,l*(i===1?.8:.3));eclair(c,[p[0]-120*Math.cos(p[2]),p[1]-120*Math.sin(p[2])],CI,l*.6,300+f*13,a,5,l*.5);
   /* elle court sur le manteau, puis dans l'eau */for(let i=0;i<9;i++){const an=.15+i*.34,r=70+110*eo(d*3),g=[CI[0]+Math.cos(an)*30,CI[1]+Math.sin(an)*20];eclair(c,g,[CI[0]+Math.cos(an)*r*1.3,CI[1]+Math.sin(an)*r],2.6,400+f*11+i*5,a*.85,1,.2)}
   const G=c.createRadialGradient(CI[0],CI[1],8,CI[0],CI[1],250);G.addColorStop(0,'rgba(255,250,226,'+.9*a+')');G.addColorStop(.18,'rgba(255,214,120,'+.55*a+')');G.addColorStop(1,'rgba(230,130,40,0)');c.fillStyle=G;c.fillRect(CI[0]-250,CI[1]-250,500,500);
   c.save();c.translate(CI[0]-30,440);c.scale(1,.13);const R=c.createRadialGradient(0,0,10,0,0,380);R.addColorStop(0,'rgba(255,224,150,'+.7*a+')');R.addColorStop(1,'rgba(230,140,60,0)');c.fillStyle=R;c.fillRect(-380,-380,760,760);c.restore()}
  if(d>=0&&d<1.6){braises(c,CI[0],CI[1],d,80,460,9,-1.5,5,1.5)}},
 sec:u=>sec(u,Zp,4)+sec(u,[T],20),fin:4.8}}
CFK.f=()=>{const F=CFK.on&&CFK[CFK.k];return F&&F.dev&&CFK.u<F.fin?F:null};
CFK.boite=(F,u,f)=>{if(!F.corps)return f();const o=ctx;F.corps(o,g=>{ctx=g;try{f()}finally{ctx=o}},u)};
}
